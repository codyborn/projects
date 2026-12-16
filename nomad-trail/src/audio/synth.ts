/* The game's audio: jsfxr 8-bit effects (sfx.ts) and a four-channel chiptune tracker or a public-domain track (tracker.ts,
 * public/audio). Which candidate plays for each slot comes from selection.json (the Sound Lab on the review hub exports it).
 * No autoplay: Audio.init() must run inside a user gesture; main.ts wires that to the first pointerdown. */
import { SETTINGS_KEY } from '../core/types';
import { SfxBank, sfxCandidateById, type SfxName } from './sfx';
import { Tracker, musicById, type LoopName, type Stinger, type MusicCandidate } from './tracker';
import selectionJson from './selection.json';

/** Looping ambience beds, played under the music at a low level. */
export type AmbienceName = 'wind' | 'none';
export const AMBIENCE: Record<'wind', { file: string; gain: number; label: string; title: string; author: string; url: string; licence: string }> = {
  wind: { file: 'audio/wind-loop.mp3', gain: 1, label: 'wind bed · InspectorJ', title: 'Wind Loop', author: 'AntumDeluge (from InspectorJ)', url: 'https://opengameart.org/content/wind-loop', licence: 'CC-BY 3.0' },
};
export type { SfxName } from './sfx';
export type { LoopName } from './tracker';

export interface Selection { sfx: Record<string, string>; music: Record<string, string>; gain: { sfx: number; music: number } }
export const SELECTION = selectionJson as Selection;
const MASTER = 0.6;
export const MUSIC_RATE_MIN = 0.8, MUSIC_RATE_MAX = 1.8;
const BASE_URL: string = (import.meta as any).env?.BASE_URL ?? '/';

/** Plays a decoded file through the music gain, looping or once; fades like the tracker loops. */
/** Encoded bytes for every audio file, shared by all players. ~350 KB a track, so prefetching the whole
 *  soundtrack costs a few MB; decoded PCM is ~8 MB a minute, so that stays on demand and bounded. */
const BYTES = new Map<string, Promise<ArrayBuffer>>();
export function prefetchAudio(file: string): Promise<ArrayBuffer> {
  let p = BYTES.get(file);
  if (!p) { p = fetch(BASE_URL + file).then(r => r.arrayBuffer()); BYTES.set(file, p.catch(() => { BYTES.delete(file); throw new Error('fetch failed'); })); }
  return p;
}
class FilePlayer {
  private src?: AudioBufferSourceNode; private cache = new Map<string, Promise<AudioBuffer>>(); private order: string[] = []; private token = 0; private rate = 1;
  constructor(private ctx: AudioContext, private out: AudioNode) {}
  private load(file: string) {
    let p = this.cache.get(file);
    if (!p) {
      p = prefetchAudio(file).then(b => this.ctx.decodeAudioData(b.slice(0)));   /* slice: decodeAudioData detaches the buffer */
      this.cache.set(file, p); this.order.push(file);
      while (this.order.length > 6) { const drop = this.order.shift()!; if (drop !== file) this.cache.delete(drop); }   /* decoded PCM is heavy, but 3 was thrashing on a route that hops continents */
    }
    return p;
  }
  async play(file: string, loop: boolean, onEnd?: () => void) {
    this.stop(); const tok = ++this.token;   /* stop() bumps the token too, so claim ours after it or the guard below always fires */
    try { const buf = await this.load(file); if (tok !== this.token) return; const s = this.ctx.createBufferSource(); s.buffer = buf; s.loop = loop; s.playbackRate.value = this.rate; s.connect(this.out); s.onended = () => { if (this.src === s) this.src = undefined; if (!loop) onEnd?.(); }; s.start(); this.src = s; }
    catch { onEnd?.(); }
  }
  stop() { this.token++; try { this.src?.stop(); } catch { /* already stopped */ } this.src = undefined; }
  /** A file has no tempo of its own, so speed is playbackRate; pitch rises with it, which is the retro effect we want. */
  setRate(rate: number, glideMs = 300) {
    this.rate = rate;
    if (!this.src) return; const t = this.ctx.currentTime;
    this.src.playbackRate.cancelScheduledValues(t);
    if (glideMs <= 0) this.src.playbackRate.setValueAtTime(rate, t); else this.src.playbackRate.linearRampToValueAtTime(rate, t + glideMs / 1000);
  }
  get playbackRate() { return this.src?.playbackRate.value ?? this.rate; }
  get playing() { return !!this.src; }
}

class AudioEngine {
  ctx?: AudioContext; master?: GainNode; musicGain?: GainNode; sfxGain?: GainNode; muted = false; ready = false;
  /** true once a gesture has created the context (the browser's autoplay gate is passed) */
  get unlocked() { return this.ready; }
  /** performance.now() of the unlocking gesture, so UI can tell 'this tap unlocked audio' from 'this tap means mute' */
  unlockedAt = 0;
  /** true when sound can actually be heard right now */
  get live() { return this.ready && this.ctx?.state !== 'suspended' && !this.muted; }
  private bank?: SfxBank; private tracker?: Tracker; private files?: FilePlayer; private loop: LoopName = 'none'; private timer?: number; private ducked = false;
  private ambGain?: GainNode; private ambPlayer?: FilePlayer; private amb: AmbienceName = 'none'; private clips = new Map<string, Promise<AudioBuffer>>();
  private last: Partial<Record<string, number>> = {}; selection: Selection = SELECTION; private rate = 1;
  constructor() { try { const s = JSON.parse(localStorage.getItem(SETTINGS_KEY) || '{}'); this.muted = !!s.muted; } catch { /* ignore */ } }
  get musicLevel() { return this.selection.gain?.music ?? 0.18; }
  get sfxLevel() { return this.selection.gain?.sfx ?? 0.35; }
  /** Create or resume the context. Safe to call on every gesture. */
  init() {
    if (this.ready) { if (this.ctx?.state === 'suspended' && !this.inBackground) this.wake().then(() => { if (this.inBackground) return; if (this.loop !== 'none') this.startCandidate(this.candidateFor(this.loop)); }).catch(() => {}); return; }
    const AC = (window as any).AudioContext || (window as any).webkitAudioContext; if (!AC) return;
    this.ctx = new AC(); this.master = this.ctx!.createGain(); this.master.gain.value = this.muted ? 0 : MASTER; this.master.connect(this.ctx!.destination);
    this.musicGain = this.ctx!.createGain(); this.musicGain.gain.value = this.musicLevel; this.musicGain.connect(this.master);
    this.sfxGain = this.ctx!.createGain(); this.sfxGain.gain.value = this.sfxLevel; this.sfxGain.connect(this.master);
    this.bank = new SfxBank(this.ctx!); this.tracker = new Tracker(this.ctx!, this.musicGain); this.files = new FilePlayer(this.ctx!, this.musicGain);
    this.ambGain = this.ctx!.createGain(); this.ambGain.gain.value = 0; this.ambGain.connect(this.master); this.ambPlayer = new FilePlayer(this.ctx!, this.ambGain); this.ready = true; this.unlockedAt = performance.now();
    for (const id of Object.values(this.selection.sfx)) { const c = sfxCandidateById(id); if (c?.file) void this.clip(c.file); }   /* a recorded effect must be ready before its first play */
    this.timer = window.setInterval(() => this.tracker?.tick(), 60);
    /* Leaving the app (home, app switch, lock, closing the tab or PWA) must silence it: the browser keeps a running
       AudioContext playing in the background, so freeze the whole graph (music, ambience, effects, scheduled tracker
       notes) and pick up where it left off on return. visibilitychange covers Android Chrome and iOS 13+ PWAs;
       pagehide / freeze catch bfcache and lifecycle freezes. */
    const hide = () => this.background(true), show = () => this.background(false);
    document.addEventListener('visibilitychange', () => this.background(document.visibilityState === 'hidden'));
    window.addEventListener('pagehide', hide); document.addEventListener('freeze', hide);
    window.addEventListener('pageshow', () => { if (document.visibilityState === 'visible') show(); }); document.addEventListener('resume', () => { if (document.visibilityState === 'visible') show(); });
    if (this.loop !== 'none') this.startCandidate(this.candidateFor(this.loop));
    if (this.amb !== 'none') this.playAmbience(this.amb, true);
    this.warm();
  }
  /** Suspend the context while the page is hidden; on return resume it only if sound is on (a muted player's context
   *  stays asleep until unmuted or the next tap). Exposed for tests as `inBackground`. */
  inBackground = false;
  private background(hidden: boolean) {
    this.inBackground = hidden; const ctx = this.ctx; if (!ctx || ctx.state === 'closed') return;
    /* Always suspend, even if the state still reads 'suspended': a resume from a quick return (or a tap) may still be
       pending, and would otherwise finish and play on while hidden. Suspending a suspended context is a no-op. */
    if (hidden) { ctx.suspend().catch(() => {}); return; }
    if (!this.muted && ctx.state !== 'running') this.wake().catch(() => {});
  }
  /** Resume the context, then put it straight back to sleep if the page went hidden while the resume was pending. */
  private wake(): Promise<void> {
    const ctx = this.ctx!; return ctx.resume().then(() => { if (this.inBackground && ctx.state !== 'closed') return ctx.suspend(); });
  }
  /** Pull the rest of the soundtrack down in the background so a scene change never waits on the network.
   *  Fetching needs no AudioContext, so this starts at load rather than at the unlocking tap; two at a time, and
   *  skipped on a metered or slow connection. */
  private warmed = false; private queue: string[] = []; private inFlight = 0; private foreground = 0;
  /** A track somebody is waiting to hear: straight out, no queue, and background warming stands aside until it lands
   *  so the two are not fighting over the same few hundred kbit. */
  private fetchNow(file: string) {
    this.foreground++;
    prefetchAudio(file).catch(() => {}).finally(() => { this.foreground--; this.pump(); });
  }
  private pump() {
    if (this.foreground > 0) return;
    const conn = (navigator as unknown as { connection?: { saveData?: boolean; effectiveType?: string } }).connection;
    if (conn?.saveData || /^(slow-)?2g$/.test(conn?.effectiveType ?? '')) return;
    while (this.inFlight < 2) {
      const f = this.queue.shift(); if (!f) return;
      this.inFlight++;
      prefetchAudio(f).catch(() => {}).finally(() => { this.inFlight--; this.pump(); });
    }
  }
  /** The loops these cities would play. The route screen knows the short list of places the player can go next, so
   *  those tracks are fetched at the same priority as the one playing — reordering the background queue was not
   *  enough: measured at 450 kbps it made no difference at all, because two generic warms already had the pipe. */
  preloadLoops(names: string[]) {
    const files = [...new Set(names.map(n => this.candidateFor(n)).filter(c => c?.kind === 'file').map(c => (c as { file: string }).file))];
    for (const f of files.slice(0, 3)) { this.queue = this.queue.filter(q => q !== f); this.fetchNow(f); }
  }
  warm() {
    if (this.warmed) return; this.warmed = true;
    const cur = this.candidateFor(this.loop); const curFile = cur?.kind === 'file' ? cur.file : undefined;
    for (const id of Object.values(this.selection.sfx)) { const c = sfxCandidateById(id); if (c?.file) this.queue.push(c.file); }
    for (const id of Object.values(this.selection.music)) { const c = musicById(id); if (c?.kind === 'file' && c.file !== curFile) this.queue.push(c.file); }
    this.pump();
  }
  /** Fetch + decode a clip once (recorded effects, ambience beds). */
  private clip(file: string) {
    let p = this.clips.get(file);
    if (!p) { p = fetch(BASE_URL + file).then(r => r.arrayBuffer()).then(b => this.ctx!.decodeAudioData(b)); this.clips.set(file, p); }
    return p;
  }
  setMuted(m: boolean) {
    this.muted = m; if (this.master && this.ctx) this.master.gain.setTargetAtTime(m ? 0 : MASTER, this.ctx.currentTime, 0.05);
    if (!m && this.ctx && this.ctx.state !== 'running' && this.ctx.state !== 'closed' && !this.inBackground) this.wake().catch(() => {});   /* asleep since a hidden spell while muted */
    try { const s = JSON.parse(localStorage.getItem(SETTINGS_KEY) || '{}'); s.muted = m; localStorage.setItem(SETTINGS_KEY, JSON.stringify(s)); } catch { /* ignore */ }
  }
  toggleMuted() { this.setMuted(!this.muted); return this.muted; }
  /** Play an effect by slot; `minGap` (ms) rate-limits the same slot for sounds fired from frequent handlers. */
  playSfx(name: SfxName, minGap = 0) {
    if (!this.ready || !this.ctx || !this.bank || this.muted) return;
    const now = performance.now(); if (minGap && this.last[name] && now - this.last[name]! < minGap) return; this.last[name] = now;
    const id = this.selection.sfx[name] ?? `${name}.current`; const cand = sfxCandidateById(id);
    try {
      if (cand?.file) { const g = this.ctx.createGain(); g.gain.value = cand.gain ?? 1; g.connect(this.sfxGain!); this.clip(cand.file).then(buf => { const src = this.ctx!.createBufferSource(); src.buffer = buf; src.connect(g); src.start(); }).catch(() => {}); return; }
      const s = this.ctx.createBufferSource(); s.buffer = this.bank.get(id); s.connect(this.sfxGain!); s.start();
    } catch { /* a bad preset must never break the game */ }
  }
  private candidateFor(slot: string): MusicCandidate | undefined { return musicById(this.selection.music[slot] ?? `${slot}.tracker.calm`); }
  private startCandidate(c: MusicCandidate | undefined, once = false, onEnd?: () => void) {
    if (!this.tracker || !this.files) return;
    this.setMusicRate(1, 0);   /* a new loop always starts at normal speed */
    this.tracker.play(null); this.files.stop();
    if (!c) { onEnd?.(); return; }
    if (c.kind === 'tracker') this.tracker.play(c.loop, once, onEnd, c.gain ?? 1); else this.files.play(c.file, !once, onEnd);
  }
  /** Crossfade to a loop ('none' fades out). Idempotent. */
  playLoop(name: LoopName) {
    if (name === this.loop) return; this.loop = name;
    /* Kick the download off NOW rather than when the fade-out ends. Measured on a throttled 1.6 Mbps connection, a
       cold track took 4.2-4.7 s to become audible and a pre-fetched one 0.67 s; 600 ms of that was this method
       sitting on its hands before it even knew which file it wanted. Safe before the audio context exists. */
    const want = name === 'none' ? undefined : this.candidateFor(name);
    if (want?.kind === 'file') this.fetchNow(want.file);
    if (!this.ready || !this.ctx) return;
    const g = this.musicGain!, t = this.ctx.currentTime; g.gain.cancelScheduledValues(t); g.gain.setTargetAtTime(0, t, 0.11);
    /* 600 ms was the whole cost of switching to an already-loaded track. 260 still reads as a crossfade. */
    window.setTimeout(() => { if (!this.ctx || this.loop !== name) return; this.startCandidate(name === 'none' ? undefined : this.candidateFor(name)); g.gain.setTargetAtTime(this.ducked ? this.musicLevel * 0.3 : this.musicLevel, this.ctx.currentTime, 0.5); if (this.amb !== 'none' && this.ambGain) this.ambGain.gain.setTargetAtTime(this.ambLevel, this.ctx.currentTime, 0.5); }, 260);
  }
  stopLoop() { this.playLoop('none'); }
  /** Play a short stinger once, then return to `then`. */
  playStinger(name: Stinger, then: LoopName = 'none') {
    if (!this.ready || !this.ctx) { this.loop = then; return; }
    this.loop = 'none'; const g = this.musicGain!; g.gain.cancelScheduledValues(this.ctx.currentTime); g.gain.setTargetAtTime(this.musicLevel, this.ctx.currentTime, 0.05);
    this.startCandidate(this.candidateFor(name), true, () => { this.loop = 'none'; this.playLoop(then); });
  }
  /** Speed the music up or down without restarting it: the tracker stretches its step clock, a file changes playbackRate.
   *  Clamped to MUSIC_RATE range; 1 is normal. Resets to 1 whenever a different loop starts. */
  setMusicRate(rate: number, glideMs = 300) {
    const r = Math.min(MUSIC_RATE_MAX, Math.max(MUSIC_RATE_MIN, Number.isFinite(rate) ? rate : 1));
    this.rate = r; this.tracker?.setRate(r, glideMs); this.files?.setRate(r, glideMs);
  }
  get musicRate() { return this.rate; }
  /** What the tempo hook is actually doing, for tests: the request, the tracker's live rate and step, the file rate. */
  rateInfo() { return { requested: this.rate, trackerRate: this.tracker?.currentRate ?? 1, trackerStepMs: (this.tracker?.stepDur ?? 0) * 1000, filePlaybackRate: this.files?.playbackRate ?? 1 }; }
  /** A quiet looping bed under some games (wind on the ridge and over the water). 'none' fades it out. */
  playAmbience(name: AmbienceName, force = false) {
    if (name === this.amb && !force) return; this.amb = name;
    if (!this.ready || !this.ctx || !this.ambPlayer || !this.ambGain) return;
    if (name === 'none') { this.ambGain.gain.setTargetAtTime(0, this.ctx.currentTime, 0.3); window.setTimeout(() => { if (this.amb === 'none') this.ambPlayer?.stop(); }, 700); return; }
    this.ambPlayer.play(AMBIENCE[name].file, true); this.ambGain.gain.setTargetAtTime(this.ambLevel, this.ctx.currentTime, 0.4);
  }
  /** Quieter while music is playing so the bed never competes with it. */
  private get ambLevel() { return (this.loop === 'none' ? 0.25 : 0.12) * (AMBIENCE[this.amb === 'none' ? 'wind' : this.amb]?.gain ?? 1); }
  /** Lower the music while a card is open (event, dialogue). */
  duck(on: boolean) { this.ducked = on; if (this.musicGain && this.ctx) this.musicGain.gain.setTargetAtTime(on ? this.musicLevel * 0.3 : this.musicLevel, this.ctx.currentTime, 0.2); }
}
/** Shown on the credits roll. CC-BY works must be credited where they are used; the rest are here because the authors earned it. */
export const AUDIO_CREDITS: string[] = [
  'Jet takeoff by dklon · CC-BY 3.0',
  'Wind loop by AntumDeluge / InspectorJ · CC-BY 3.0',
  'Chiptune music by DJARTMUSIC, moodmode, Monume, NiKneT_Art, kissan4 (Pixabay)',
  'and Wolfgang_, Spring Spring, RandomMind, Fupi, Zane Little Music,',
  'Centurion_of_war, TAD, Locomule, pmiller, Jonathan So, iamoneabe,',
  'megupets, bertsz, congusbongus, SubspaceAudio (OpenGameArt, CC0)',
  'Sound effects generated with jsfxr · public domain',
  'Korobeiniki arranged for this game · melody public domain',
];
export const Audio = new AudioEngine();
/* Downloads need no gesture, so the soundtrack starts arriving while the player is still reading the title screen. */
if (typeof window !== 'undefined') window.setTimeout(() => Audio.warm(), 1200);
export const REGION_LOOP: Record<string, LoopName> = { northamerica: 'americas', mexico: 'mexico', southamerica: 'latam', europe: 'europe', alps: 'alps', africa: 'africa', asia: 'asia', himalaya: 'himalaya' };
/** Cities that earned their own track. */
/* Roatán is Honduran, not Mexican: the island sounds like the rest of Latin America, which is where its loop comes from. */
export const CITY_LOOP: Record<string, LoopName> = { miami: 'miami', roatan: 'latam' };
/** The loop a city plays: its own if it has one, otherwise its region's. */
export const cityLoop = (cityId?: string, region?: string): LoopName => (cityId && CITY_LOOP[cityId]) || REGION_LOOP[region ?? ''] || 'americas';
