import Phaser from 'phaser';
import type { LoopName } from '../audio/tracker';
import { Audio, type AmbienceName } from '../audio/synth';
import { PAL } from '../core/palette';
import { GAME_W, GAME_H, type MinigameLaunch, type MinigameResult } from '../core/types';
import { txt as uiTxt, setLabelSize, setLabelWrap, fitLabel, labelHeight, labelWidth, drawFrame, PAD, type Label } from '../ui/theme';
import { Button } from '../ui/Button';
import { buildPixelFont } from '../art/font';

export const W = GAME_W, H = GAME_H;
export const clamp = (v: number, a: number, b: number) => Math.max(a, Math.min(b, v));

/** Fill defaults so a scene started with partial/no data still runs (dev harness, integrator stubs). */
export function normalizeLaunch(data: any): MinigameLaunch {
  const d = data || {};
  return {
    energy: typeof d.energy === 'number' ? clamp(d.energy, 0, 100) : 100,
    difficulty: typeof d.difficulty === 'number' ? clamp(d.difficulty, 0, 1) : 0.5,
    payload: d.payload,
    extraLives: typeof d.extraLives === 'number' ? Math.max(0, Math.floor(d.extraLives)) : 0,
    onDone: typeof d.onDone === 'function' ? d.onDone : () => {},
    preview: typeof d.preview === 'function' ? d.preview : undefined,
    cancellable: d.cancellable,
  };
}

/** Dialog-box panel in the shared GBA chrome (dark outer line, light inner line `light`, notched corners, rivets).
 *  `dark` is kept for old callers (the outer line is always ink). Tagged with __rect for the text-fit audit. */
export function panel(scene: Phaser.Scene, x: number, y: number, w: number, h: number, fill: number = PAL.night2, light: number = PAL.gray1, _dark: number = PAL.ink, title = 0) {
  const g = scene.add.graphics(); drawFrame(g, x, y, w, h, { fill, border: light, title: title || undefined, rivets: w >= 60 && h >= 40 });
  (g as any).__rect = { x, y, w, h };   /* layout audit reads this to check its contents fit */
  return g;
}

/** Text for mini-games, in the shared bitmap pixel font ('pix7'/'pix' at integer scale, see ui/theme txt).
 *  Same signature as before; origin is (align, 0.5). Typed as Phaser Text for old callers: setColor / setFill / setFontSize /
 *  setWordWrapWidth / setAlign / setStyle are shimmed onto the bitmap label. Unless a caller sets its own wrap, the label wraps
 *  at word boundaries so it can never run off the 360 px screen. */
export function txt(scene: Phaser.Scene, x: number, y: number, s: string, size = 12, color: number = PAL.white, align: 'left' | 'center' | 'right' = 'center'): Phaser.GameObjects.Text {
  buildPixelFont(scene);
  const room = align === 'center' ? 2 * Math.min(x, W - x) - 2 * PAD : align === 'left' ? W - x - PAD : x - PAD;
  const t = uiTxt(scene, x, y, s, size, color, { align, wrap: room >= 48 ? Math.floor(room) : W - 2 * PAD });
  t.setOrigin(align === 'center' ? 0.5 : align === 'left' ? 0 : 1, 0.5);
  return textShim(t) as unknown as Phaser.GameObjects.Text;
}
/** CSS color ('#rrggbb', '#rgb', 'rgb(a)(...)') or number -> 0xrrggbb. */
function parseColor(c: unknown): number | undefined {
  if (typeof c === 'number') return c; if (typeof c !== 'string') return undefined; const v = c.trim();
  let m = /^#([0-9a-f]{6})/i.exec(v); if (m) return parseInt(m[1], 16);
  m = /^#([0-9a-f])([0-9a-f])([0-9a-f])$/i.exec(v); if (m) return parseInt(m[1] + m[1] + m[2] + m[2] + m[3] + m[3], 16);
  m = /^rgba?\(([^)]+)\)/i.exec(v); if (m) { const [r, g, b] = m[1].split(',').map(x => Math.round(parseFloat(x))); return ((r & 255) << 16) | ((g & 255) << 8) | (b & 255); }
  return undefined;
}
/** Give a bitmap label the Text methods mini-games call on it. No-op for a real Text (font not built yet). */
function textShim(l: Label) {
  const t = l as any; if (t.type !== 'BitmapText') return l;
  t.setColor = (c: unknown) => { const n = parseColor(c); if (n !== undefined) t.setTint(n); return t; };
  t.setFill = t.setColor;
  t.setFontSize = (n: number | string) => { setLabelSize(t, typeof n === 'string' ? parseFloat(n) : n); return t; };
  t.setWordWrapWidth = (w: number | null) => { setLabelWrap(t, w || 0); return t; };
  t.setAlign = (a: string) => { if (a === 'center') t.setCenterAlign(); else if (a === 'right') t.setRightAlign(); else t.setLeftAlign(); return t; };
  t.setStyle = (st: any = {}) => { if (st.color ?? st.fill) t.setColor(st.color ?? st.fill); if (st.fontSize) t.setFontSize(st.fontSize); if (st.align) t.setAlign(st.align); if (st.wordWrap?.width) t.setWordWrapWidth(st.wordWrap.width); return t; };
  for (const k of ['setStroke', 'setShadow', 'setPadding', 'setFontStyle', 'setFontFamily', 'setResolution', 'setBackgroundColor', 'setFixedSize']) t[k] = () => t;
  return l;
}

/** A sprite for the hero slot of a READY card: a texture key (and frame) drawn at an integer scale (default 3). */
export interface CardHero { key: string; frame?: string | number; scale?: number }
export interface CardOpts { extra?: (s: Phaser.Scene, add: (o: Phaser.GameObjects.GameObject) => void) => void; height?: number; title?: string; hero?: CardHero }

/** Simple horizontal meter. */
export class Meter {
  g: Phaser.GameObjects.Graphics;
  constructor(public scene: Phaser.Scene, public x: number, public y: number, public w: number, public h: number, public color: number = PAL.neon) {
    this.g = scene.add.graphics(); this.set(1);
  }
  set(frac: number, color: number = this.color, band?: [number, number], bandColor: number = PAL.grass1) {
    const g = this.g; g.clear();
    g.fillStyle(PAL.ink).fillRect(this.x - 1, this.y - 1, this.w + 2, this.h + 2);
    g.fillStyle(PAL.night1).fillRect(this.x, this.y, this.w, this.h);
    if (band) g.fillStyle(bandColor, 0.5).fillRect(this.x + band[0] * this.w, this.y, (band[1] - band[0]) * this.w, this.h);
    g.fillStyle(color).fillRect(this.x, this.y, Math.round(clamp(frac, 0, 1) * this.w), this.h);
  }
  marker(frac: number, color: number = PAL.white) { this.g.fillStyle(color).fillRect(this.x + Math.round(clamp(frac, 0, 1) * this.w) - 1, this.y - 2, 2, this.h + 4); }
  destroy() { this.g.destroy(); }
}

/**
 * Common frame for every mini-game: READY intro, HUD strip, energy-based difficulty, low-energy wobble,
 * result card and a once-only onDone + scene.stop().
 */
export class MinigameFrame {
  finished = false;
  private hudTitle?: Phaser.GameObjects.Text; private hudProg?: Phaser.GameObjects.Text; private hudTimer?: Phaser.GameObjects.Text;
  private introObjs: Phaser.GameObjects.GameObject[] = [];
  private wobbleT = 0;
  /** 0..1, how tired: energy < 50 ramps this up */
  readonly hard: number;
  /** which music slot plays during this game: 'action' by default, 'outdoor' for the open-air workouts */
  musicLoop: LoopName = 'action';
  /** an optional looping bed under this game (the wind on the ridge and over the water) */
  ambience: AmbienceName = 'none';
  /** extra fields a game wants on its MinigameResult (the casino sets { money: net }) */
  resultExtra?: Partial<MinigameResult>;
  /** multiplier for timing windows / target sizes (1 = generous, ~0.4 = tight) */
  readonly window: number;
  /** input lag in ms when tired (max ~140ms) */
  readonly lag: number;
  /** speed multiplier for moving things (difficulty raises it) */
  readonly speed: number;
  private tapHandlers: Array<(p?: Phaser.Input.Pointer) => void> = [];
  private tapListenerInstalled = false;
  active = false;
  /** Hard cap on play time (seconds, after the READY card). Every game auto-finishes at the cap with scoreNow(). Default keeps
   *  total play under 40 s (the result card then holds until CONTINUE). Games may override before intro(): Carry-On uses 60. */
  capSec = 36;
  /** Current score 0..100 if the game were to end right now; games set this so the cap can finish them fairly. */
  scoreNow: () => number = () => 50;
  private capTimer?: Phaser.Time.TimerEvent;
  private playStart = 0;
  private pausedAt = 0; private pausedTotal = 0;
  /** seconds of play so far (0 during the intro; paused stretches do not count) */
  get elapsed() { if (!this.playStart) return 0; const now = this.pausedAt ? this.pausedAt : this.scene.time.now; return Math.max(0, (now - this.playStart - this.pausedTotal) / 1000); }
  /** Stop the play clock (e.g. while an instruction card is up): the cap will not fire until resumeCap(). */
  pauseCap() { if (!this.playStart || this.pausedAt) return; this.pausedAt = this.scene.time.now; this.capTimer?.remove(); this.capTimer = undefined; }
  /** Restart the play clock; the remaining cap time is re-armed. */
  resumeCap() { if (!this.pausedAt) return; this.pausedTotal += this.scene.time.now - this.pausedAt; this.pausedAt = 0; if (this.finished) return; this.capTimer = this.scene.time.delayedCall(Math.max(50, this.remaining * 1000), () => { if (!this.finished) this.finish(this.scoreNow()); }); }
  /** seconds left before the cap */
  get remaining() { return Math.max(0, this.capSec - this.elapsed); }

  constructor(public scene: Phaser.Scene, public launch: MinigameLaunch, public title: string) {
    const e = clamp(launch.energy, 0, 100);
    this.hard = e < 50 ? (50 - e) / 50 : 0;
    this.window = clamp(1 - 0.35 * this.hard - 0.3 * launch.difficulty, 0.35, 1);
    this.lag = Math.round(this.hard * 140);
    this.speed = 0.85 + 0.5 * launch.difficulty + 0.15 * this.hard;
    scene.events.once(Phaser.Scenes.Events.SHUTDOWN, () => { this.tapHandlers = []; this.active = false; this.capTimer?.remove(); });
  }

  /** Instruction card: title, instruction, optional extra content, and a READY button. Waits for the tap (SPACE/ENTER too); the play
   *  clock and cap start on READY. Games with their own full card pass { auto: true } to get the old 1 s READY flash instead. */
  intro(instruction: string, cb: () => void, opts: CardOpts & { auto?: boolean } = {}) {
    const s = this.scene; const add = (o: Phaser.GameObjects.GameObject) => { this.introObjs.push(o); return o; };
    let starting = false;
    const start = () => {
      if (this.active || this.finished || starting) return; starting = true; Audio.playSfx('confirm'); Audio.playLoop(this.musicLoop); if (this.ambience !== 'none') { Audio.playAmbience(this.ambience); s.events.once(Phaser.Scenes.Events.SHUTDOWN, () => Audio.playAmbience('none')); }
      this.introObjs.forEach(o => o.destroy()); this.introObjs = [];
      /* the READY tap must not leak into play: wait for the finger to lift, then a short beat, before the game goes live */
      const begin = () => s.time.delayedCall(200, () => {
        if (this.finished) return;
        this.active = true; this.playStart = s.time.now;
        this.capTimer = s.time.delayedCall(this.capSec * 1000, () => { if (!this.finished) this.finish(this.scoreNow()); });
        cb();
      });
      if (s.input.activePointer.isDown) s.input.once('pointerup', begin); else begin();
    };
    add(s.add.rectangle(W / 2, H / 2, W, H, PAL.night0, 0.86).setDepth(900));
    if (opts.auto) {
      /* the 1 s READY flash: title strip, wrapped instruction, READY, all measured and centred */
      const PX = 24, PW = W - 48, IW = PW - 32; const g = add(s.add.graphics().setDepth(901)) as Phaser.GameObjects.Graphics;
      const t1 = add(txt(s, W / 2, 0, this.title.toUpperCase(), 18, PAL.sun2).setDepth(902)) as unknown as Label; t1.setOrigin(0.5, 0); fitLabel(t1, IW, 28);
      const t2 = add(txt(s, W / 2, 0, instruction, 10, PAL.white).setDepth(902)) as unknown as Label; t2.setOrigin(0.5, 0); setLabelWrap(t2, IW); (t2 as any).setCenterAlign?.();
      const t3 = add(txt(s, W / 2, 0, 'READY', 24, PAL.neon).setDepth(902)) as unknown as Label;
      const strip = Math.ceil(labelHeight(t1)) + 10, h2 = instruction ? Math.ceil(labelHeight(t2)) + 12 : 0, h3 = Math.ceil(labelHeight(t3));
      const ph = 3 + strip + 2 + 14 + h2 + h3 + 18, top = Math.round(H / 2 - ph / 2);
      drawFrame(g, PX, top, PW, ph, { fill: PAL.night2, border: PAL.gray2, title: strip }); (g as any).__rect = { x: PX, y: top, w: PW, h: ph };
      t1.setPosition(W / 2, top + 3 + 5); t2.setPosition(W / 2, top + 3 + strip + 2 + 14); t3.setPosition(W / 2, top + 3 + strip + 2 + 14 + h2 + h3 / 2);
      s.tweens.add({ targets: t3, scale: { from: 1.3, to: 1 }, duration: 300, ease: 'Back.Out' });
      this.readyHandler = start; s.time.delayedCall(1000, start); return;
    }
    this.buildCard(instruction, start, opts);
  }
  /** The READY card body shared by intro() and card(), laid out top-down by MEASURING each block (no fixed slots):
   *  title strip (wraps, steps down one size if needed) -> optional hero sprite (opts.hero, integer scale) -> wrapped instruction
   *  -> the caller's extra objects -> low-energy note -> BACK / READY. Extra objects are drawn by the caller at positions relative
   *  to top = H/2 - opts.height/2 (the old contract); the card moves them down if the text above would run into them, or up to
   *  close a big gap, then sizes the panel to its content and centres the whole card. (An add() of something with no `y` - a
   *  placeholder for an object the caller positions itself - pins the extras where they are and the card is not re-centred.) */
  private buildCard(instruction: string, start: () => void, opts: CardOpts) {
    const s = this.scene; const add = (o: Phaser.GameObjects.GameObject) => { this.introObjs.push(o); return o; };
    if (!this.introObjs.some(o => (o as any).depth === 900)) add(s.add.rectangle(W / 2, H / 2, W, H, PAL.night0, 0.86).setDepth(900));
    const PX = 20, PW = W - 40, IW = PW - 2 * 14; const top0 = Math.round(H / 2 - (opts.height ?? 340) / 2);
    const own: any[] = [];   /* objects the card positions itself (moved by the final centring shift) */
    const g = add(s.add.graphics().setDepth(901)) as Phaser.GameObjects.Graphics;
    const title = add(txt(s, W / 2, 0, (opts.title ?? this.title).toUpperCase(), 18, PAL.sun2).setDepth(902)) as unknown as Label; title.setOrigin(0.5, 0); fitLabel(title, IW, 28); own.push(title);
    const strip = Math.ceil(labelHeight(title)) + 10; title.setPosition(W / 2, top0 + 3 + 5);
    let y = top0 + 3 + strip + 2 + 12;
    if (opts.hero && s.textures.exists(opts.hero.key)) {
      const hero = add(s.add.image(W / 2, y, opts.hero.key, opts.hero.frame).setOrigin(0.5, 0).setDepth(902)) as Phaser.GameObjects.Image;
      let sc = Math.max(1, Math.round(opts.hero.scale ?? 3)); while (sc > 1 && hero.width * sc > IW) sc--; hero.setScale(sc); own.push(hero); y += hero.displayHeight + 10;
    }
    if (instruction) {
      const t2 = add(txt(s, W / 2, y, instruction, 10, PAL.white).setDepth(902)) as unknown as Label; t2.setOrigin(0.5, 0); setLabelWrap(t2, IW); (t2 as any).setCenterAlign?.(); own.push(t2);
      y += Math.ceil(labelHeight(t2)) + 8;
    }
    /* the caller's extras: measure, then slide them to sit just under the text */
    const extras: any[] = []; let pinned = false;
    const inL = PX + 10, inR = PX + PW - 10;   /* the caller's labels wrap inside the card, not just the screen */
    const clampWrap = (o: any) => { if (!o || o.type !== 'BitmapText' || typeof o.x !== 'number') return; const ox = o.originX ?? 0.5;
      const room = Math.floor(ox <= 0.01 ? inR - o.x : ox >= 0.99 ? o.x - inL : 2 * Math.min(o.x - inL, inR - o.x)); if (room >= 40 && (!o.__wrapW || o.__wrapW > room)) setLabelWrap(o, room); };
    if (opts.extra) opts.extra(s, o => { (o as any).setDepth?.(902); add(o); extras.push(o); clampWrap(o); if (typeof (o as any).y !== 'number') pinned = true; });
    const boxes = extras.filter(o => o.type !== 'Graphics' && typeof o.getBounds === 'function' && o.visible !== false).map(o => o.getBounds() as Phaser.Geom.Rectangle);
    if (boxes.length) {
      const eTop = Math.min(...boxes.map(b => b.y)), eBot = Math.max(...boxes.map(b => b.y + b.height));
      let d = Math.round(y + 2 - eTop); if (d < 0 && (pinned || d > -14)) d = 0;
      if (d) extras.forEach(o => { if (typeof o.y === 'number') o.y += d; });
      y = Math.max(y, eBot + d + 10);
    }
    if (pinned) y = Math.max(y, top0 + (opts.height ?? 340) - 8 - 46 - 14);   /* something the caller placed itself (the workout athlete) keeps the old card height */
    if (this.hard > 0.3) { const lo = add(txt(s, W / 2, y, 'low energy: everything feels slower', 8, PAL.pink).setDepth(902)) as unknown as Label; lo.setOrigin(0.5, 0); setLabelWrap(lo, IW); (lo as any).setCenterAlign?.(); own.push(lo); y += Math.ceil(labelHeight(lo)) + 6; }
    /* changed your mind: BACK cancels the activity; the city restores the state from before the tap */
    /* BACK and READY are one centred group: widths + gap, then split either side of the card's midline */
    const canBack = this.launch.cancellable !== false;
    const backW = 80, readyW = 170, gap = 14;
    const groupW = canBack ? backW + gap + readyW : readyW;
    const left = W / 2 - groupW / 2;
    const backX = left + backW / 2, readyX = canBack ? left + backW + gap + readyW / 2 : W / 2;
    const btnY = y + 8 + 23; const ph = btnY + 24 + 14 - top0;
    /* centre the finished card (unless the caller pinned its extras), keeping it on screen */
    const top = pinned ? top0 : Math.round(Math.max(30, Math.min(H - ph - 8, H / 2 - ph / 2))); const sh = top - top0;
    if (sh) { own.forEach(o => (o.y += sh)); extras.forEach(o => { if (typeof o.y === 'number') o.y += sh; }); }
    drawFrame(g, PX, top, PW, ph, { fill: PAL.night2, border: PAL.gray2, title: strip }); (g as any).__rect = { x: PX, y: top, w: PW, h: ph };
    if (canBack) {
      const back = new Button(s, backX, btnY + sh, 'BACK', () => { if (this.active || this.finished) return; Audio.playSfx('back'); this.finished = true; this.readyHandler = undefined; this.introObjs.forEach(o => o.destroy()); this.introObjs = []; try { this.launch.onDone({ score: 0, perfect: false, failed: false, cancelled: true }); } finally { s.scene.stop(); } },
        { w: backW, h: 46, size: 10, fill: PAL.night3, textColor: PAL.gray2, sfx: null }).setDepth(902);
      add(back);
    }
    let fired = false; const go = () => { if (fired) return; fired = true; this.readyHandler = undefined; start(); };
    const btn = new Button(s, readyX, btnY + sh, 'READY', go, { w: readyW, h: 46, size: 18, fill: PAL.sun0, trigger: 'down', sfx: null }).setDepth(902); add(btn);
    /* a GBA menu cursor nudging at READY */
    const cur = add(s.add.graphics().setDepth(903)) as Phaser.GameObjects.Graphics; const cx = readyX - readyW / 2 + 12, cy = btnY + sh - 2;
    cur.fillStyle(PAL.ink).fillTriangle(cx - 1, cy - 6, cx - 1, cy + 6, cx + 6, cy); cur.fillStyle(PAL.sun3).fillTriangle(cx, cy - 4, cx, cy + 4, cx + 4, cy);
    s.tweens.add({ targets: cur, x: 3, yoyo: true, repeat: -1, duration: 380, ease: 'Stepped', easeParams: [2] });
    const kb = s.input.keyboard; kb?.once('keydown-SPACE', go); kb?.once('keydown-ENTER', go);
    this.readyHandler = go;
  }
  /** A READY card in the middle of play (between the games of a workout session): the play clock pauses and `active` drops to false
   *  until READY, then the clock resumes and cb runs. Same look and harness hook (ready()) as intro(). */
  card(instruction: string, cb: () => void, opts: CardOpts = {}) {
    if (this.finished) return; this.pauseCap(); this.active = false;
    this.buildCard(instruction, () => { if (this.finished) return; this.introObjs.forEach(o => o.destroy()); this.introObjs = []; this.active = true; this.resumeCap(); cb(); }, opts);
  }
  /** Rename the game mid-run (a workout session shows each micro-game's own name). */
  setTitle(t: string) { this.title = t; this.hudTitle?.setText(t.toUpperCase()); this.layoutHud(); }
  /** Harness: press READY programmatically (or CONTINUE when a result card is the only thing up). */
  ready() { if (this.readyHandler) this.readyHandler(); else this.continueHandler?.(); }
  /** Games that draw their own card (Airport, Kite, CarryOn) call this when their READY/START is pressed: starts the play clock and cap. */
  /** Start play. Games that draw their own start card (the console shell) come in here directly, so this path
   *  must do everything the READY card's handler does, music included, or they keep the previous scene's track. */
  beginPlay() {
    if (this.readyHandler) { this.readyHandler(); return; }
    if (this.active || this.finished) return;
    this.introObjs.forEach(o => o.destroy()); this.introObjs = [];
    this.active = true; this.playStart = this.scene.time.now;
    Audio.playLoop(this.musicLoop);
    this.capTimer = this.scene.time.delayedCall(this.capSec * 1000, () => { if (!this.finished) this.finish(this.scoreNow()); });
  }
  private readyHandler?: () => void;

  /** Top HUD strip (26 px): title left, progress right, timer / hint centre. layoutHud() keeps the three apart: the centre
   *  slides into the gap between the others, then the title steps aside for a long hint, then the strip grows a second row. */
  hud() {
    const s = this.scene;
    this.hudG = panel(s, -2, -3, W + 4, 29, PAL.night1, PAL.night3).setDepth(800);
    this.hudTitle = txt(s, 8, 13, this.title.toUpperCase(), 10, PAL.sun2, 'left').setDepth(801);
    this.hudTimer = txt(s, W / 2, 13, '', 10, PAL.gray2).setDepth(801);
    this.hudProg = txt(s, W - 8, 13, '', 10, PAL.neon, 'right').setDepth(801);
    for (const l of [this.hudTitle, this.hudTimer, this.hudProg]) setLabelWrap(l as unknown as Label, 0);
    this.layoutHud();
  }
  private hudG?: Phaser.GameObjects.Graphics; private hudRows = 1;
  private layoutHud() {
    const T = this.hudTitle as unknown as Label | undefined, C = this.hudTimer as unknown as Label | undefined, P = this.hudProg as unknown as Label | undefined; if (!T || !C || !P) return;
    const tw = T.text ? labelWidth(T) : 0, cw = C.text ? labelWidth(C) : 0, pw = P.text ? labelWidth(P) : 0, g = 10;
    const lo = 8 + (tw ? tw + g : 0), hi = W - 8 - (pw ? pw + g : 0);
    T.setVisible(true); setLabelWrap(C, 0); let rows = 1; let cx = W / 2;
    if (cw && (W / 2 - cw / 2 < lo || W / 2 + cw / 2 > hi)) {
      if (hi - lo >= cw) cx = Math.round((lo + hi) / 2);                                    // slide into the gap
      else { T.setVisible(false); const lo2 = 8, room = hi - lo2;                           // the hint outranks the title during play
        if (room >= cw) cx = Math.round((lo2 + hi) / 2); else { setLabelWrap(C, room); cx = Math.round((lo2 + hi) / 2); rows = 2; } }
    }
    C.setPosition(cx, rows === 2 ? 13 + 7 : 13);
    if (rows !== this.hudRows) { this.hudRows = rows; this.hudG?.destroy(); this.hudG = panel(this.scene, -2, -3, W + 4, rows === 2 ? 43 : 29, PAL.night1, PAL.night3).setDepth(800); }
  }
  setProgress(t: string) { this.hudProg?.setText(t); this.layoutHud(); }
  setTimer(t: string) { this.hudTimer?.setText(t); this.layoutHud(); }
  /** A one-line control hint in the HUD strip's centre slot for the whole game (hold-type micros); layoutHud keeps it clear of the progress text. */
  setHint(t: string) { this.hudTimer?.setText(t); this.layoutHud(); }
  shake(ms = 120, intensity = 0.004) { this.scene.cameras.main.shake(ms, intensity); }
  /** Whites out the whole screen. Round 103: this is for TAKING DAMAGE only — Cody found it on every ring, coin and
   *  correct answer and it was exhausting. Anything good uses pulse(). */
  flash(color: number = PAL.red, ms = 80) { this.scene.cameras.main.flash(ms, (color >> 16) & 255, (color >> 8) & 255, color & 255); }
  /** The good-news cue: a quick glow around the edge of the play area. It reads at a glance and leaves the picture
   *  alone, so it can fire as often as the game likes. */
  pulse(color: number = PAL.neon, ms = 220) {
    const s = this.scene, g = s.add.graphics().setDepth(899).setScrollFactor(0);
    const draw = (a: number) => { g.clear(); for (let i = 0; i < 5; i++) { g.lineStyle(2, color, a * (1 - i / 5) * 0.55); g.strokeRect(1 + i * 2, 27 + i * 2, W - 2 - i * 4, H - 29 - i * 4); } };
    draw(1); s.tweens.addCounter({ from: 1, to: 0, duration: ms, ease: 'Quad.Out', onUpdate: t => draw(t.getValue() as number), onComplete: () => g.destroy() });
  }

  /** Call every frame: subtle camera wobble when tired. */
  update(dt: number) {
    if (this.hard <= 0) return;
    this.wobbleT += dt / 1000;
    const cam = this.scene.cameras.main;
    cam.setRotation(Math.sin(this.wobbleT * 1.7) * 0.012 * this.hard);
    cam.setZoom(1 + Math.sin(this.wobbleT * 0.9) * 0.008 * this.hard);
  }

  /** Drop all tap handlers (between mini-game phases). */
  clearTaps() { this.tapHandlers = []; }

  /** Register a tap handler (pointerdown anywhere + SPACE/ENTER). Applies fatigue lag. */
  onTap(fn: (p?: Phaser.Input.Pointer) => void) {
    this.tapHandlers.push(fn);
    if (this.tapListenerInstalled) return;
    this.tapListenerInstalled = true;
    const fire = (p?: Phaser.Input.Pointer) => {
      if (!this.active || this.finished) return;
      const run = () => this.tapHandlers.forEach(h => h(p));
      if (this.lag > 0) this.scene.time.delayedCall(this.lag, run); else run();
    };
    this.scene.input.on('pointerdown', (p: Phaser.Input.Pointer) => fire(p));
    const kb = this.scene.input.keyboard;
    if (kb) { kb.on('keydown-SPACE', () => fire()); kb.on('keydown-ENTER', () => fire()); }
  }

  /** Result card: label + score, held until CONTINUE (a 200×48 button, also SPACE/ENTER); onContinue fires once. Returns the card's objects.
   *  opts.y centres the panel (cooking puts it low so the big dish reveal stays visible above it); opts.keep lifts scene objects above the overlay. */
  private resultCard(label: string, color: number, lines: string[], onContinue: () => void, opts: { y?: number; keep?: Phaser.GameObjects.GameObject[] } = {}) {
    const s = this.scene; const cy = opts.y ?? H / 2; const objs: Phaser.GameObjects.GameObject[] = [];
    const PW = W - 72, PX = (W - PW) / 2, IW = PW - 2 * 16;
    objs.push(s.add.rectangle(W / 2, H / 2, W, H, PAL.night0, 0.75).setDepth(950));
    const g = s.add.graphics().setDepth(951); objs.push(g);
    /* measure: the big verdict, then each line wrapped to the card (the first, the score, one size up), then CONTINUE */
    const l = txt(s, W / 2, 0, label, 24, color).setDepth(952) as unknown as Label; fitLabel(l, IW, 42); objs.push(l as any);
    const ls = lines.filter(Boolean).map((ln, i) => { const t = txt(s, W / 2, 0, ln, i === 0 ? 14 : 10, i === 0 ? PAL.white : PAL.gray2).setDepth(952) as unknown as Label; t.setOrigin(0.5, 0); fitLabel(t, IW, i === 0 ? 28 : 999); (t as any).setCenterAlign?.(); objs.push(t as any); return t; });
    const lh = Math.ceil(labelHeight(l)), bh = 48;
    const body = ls.reduce((a, t, i) => a + Math.ceil(labelHeight(t)) + (i ? 4 : 0), 0);
    const ph = 3 + 16 + lh + 10 + body + (ls.length ? 18 : 6) + bh + 2 + 16;
    const top = Math.round(Math.max(30, Math.min(H - ph - 8, cy - ph / 2)));
    drawFrame(g, PX, top, PW, ph, { fill: PAL.night2, border: color }); (g as any).__rect = { x: PX, y: top, w: PW, h: ph };
    let y = top + 3 + 16; l.setPosition(W / 2, y + lh / 2); y += lh + 10;
    ls.forEach((t, i) => { t.setPosition(W / 2, y + (i ? 4 : 0)); y += Math.ceil(labelHeight(t)) + (i ? 4 : 0); });
    y += ls.length ? 18 : 6;
    let fired = false; const kb = s.input.keyboard;
    const go = () => { if (fired) return; fired = true; this.continueHandler = undefined; kb?.off('keydown-SPACE', go); kb?.off('keydown-ENTER', go); onContinue(); };
    const btn = new Button(s, W / 2, y + bh / 2, 'CONTINUE', go, { w: 200, h: bh, size: 16, fill: PAL.sun0, sfx: null }).setDepth(952); objs.push(btn);   /* pointerup: the finger has already lifted when the scene below appears */
    s.tweens.add({ targets: l, scale: { from: 1.6, to: 1 }, duration: 250, ease: 'Back.Out' });
    opts.keep?.forEach(o => (o as any).setDepth?.(954));
    s.time.delayedCall(150, () => { if (!fired) { kb?.once('keydown-SPACE', go); kb?.once('keydown-ENTER', go); } });   // ignore the key that ended the game
    this.continueHandler = go; return objs;
  }
  private continueHandler?: () => void;
  /** Harness: press CONTINUE on the result card. */
  proceed() { this.continueHandler?.(); }

  /** A result card between the games of a session: the play clock pauses and `active` drops until CONTINUE, then cb runs (the next READY card). */
  interlude(label: string, color: number, lines: string[], cb: () => void) {
    if (this.finished) return; this.pauseCap(); this.active = false;
    const objs = this.resultCard(label, color, lines, () => { objs.forEach(o => o.destroy()); if (this.finished) return; this.active = true; this.resumeCap(); cb(); });
  }

  /** Show the result card (label + score) and hold it until CONTINUE; onDone fires once, then the scene stops. Never auto-advances. */
  finish(score: number, forceFail = false, opts: { y?: number; keep?: Phaser.GameObjects.GameObject[] } = {}) {
    if (this.finished) return; this.finished = true; this.active = false; this.capTimer?.remove();
    score = Math.round(clamp(Number.isFinite(score) ? score : 0, 0, 100));
    const failed = forceFail || score < 50, perfect = !failed && score >= 95;
    const label = perfect ? 'PERFECT' : failed ? 'FAILED' : 'NICE';
    const color = perfect ? PAL.sun2 : failed ? PAL.red : PAL.neon;
    const s = this.scene;
    s.cameras.main.setRotation(0).setZoom(1);
    if (perfect) this.shake(150, 0.003);
    const result: MinigameResult = { score, perfect, failed, ...(this.resultExtra ?? {}) };
    Audio.playSfx(perfect ? 'perfect' : failed ? 'fail' : 'win');   /* e.g. the casino's net money */
    let lines: string[] = []; try { lines = this.launch.preview?.(result) ?? []; } catch { lines = []; }   // what the run gets out of this: +5 health, a day passes ...
    this.resultCard(label, color, [`SCORE ${score}`, ...lines.slice(0, 2)], () => { try { this.launch.onDone(result); } finally { s.scene.stop(); } }, opts);
  }
}

/** Small pixel sprite helpers: build a texture from a string map (rows of chars -> palette colors). */
export function pixTexture(scene: Phaser.Scene, key: string, rows: string[], map: Record<string, number>, scale = 1) {
  if (scene.textures.exists(key)) return key;
  const h = rows.length, w = Math.max(...rows.map(r => r.length));
  const g = scene.add.graphics();
  rows.forEach((r, y) => [...r].forEach((c, x) => { if (c !== '.' && map[c] !== undefined) g.fillStyle(map[c]).fillRect(x * scale, y * scale, scale, scale); }));
  g.generateTexture(key, w * scale, h * scale); g.destroy();
  return key;
}

export function pointerInLeftThird(p: Phaser.Input.Pointer) { return p.x < W / 3; }
export function pointerInRightThird(p: Phaser.Input.Pointer) { return p.x > (2 * W) / 3; }

/** mm:ss.s or ss.s */
export function fmtTime(sec: number) { return `${Math.max(0, sec).toFixed(1)}s`; }
