import Phaser from 'phaser';
import { onTap } from '../ui/tap';
import { buildIcons } from '../art/icons';
import { Audio } from '../audio/synth';
import STRINGS from '../data/strings.json';
import { PAL, txt, rect, GAME_W, GAME_H, measureText, labelHeight, tagRect, drawFrame, PAD } from '../ui/theme';
import { Button } from '../ui/Button';
import { Panel, dimmer } from '../ui/Panel';
import { Sim, getSettings, putSettings, putRun } from '../ui/simBridge';
import { px, R, P, rng, outline, checker, type Ctx } from '../art/pixel';
import { G7 } from '../art/font7';
import type { RunState } from '../core/types';

/** Draw a word in the 7x11 pixel font into a canvas, every font pixel a `s` x `s` block (bold = each pixel also fills its right neighbour). */
export function glyphWord(ctx: Ctx, s: string, x: number, y: number, scale: number, color: (row: number) => number, bold = false) {
  let cx = x;
  for (const ch of s) {
    const g = G7[ch] ?? G7['?']; const gw = bold ? 8 : 7;
    g.forEach((row, ry) => { for (let rx = 0; rx < gw; rx++) { const on = row[rx] === '#' || (bold && rx > 0 && row[rx - 1] === '#'); if (on) R(ctx, cx + rx * scale, y + ry * scale, scale, scale, color(ry)); } });
    cx += (gw + 1) * scale;
  }
  return cx - x - scale;
}
const wordW = (s: string, scale: number, bold = false) => s.length * ((bold ? 8 : 7) + 1) * scale - scale;

/** The logo: THE on a ribbon, NOMAD / TRAIL in bold banded letters with a dusk extrusion and an ink outline. */
function buildLogo(scene: Phaser.Scene) {
  const S = 3, W = wordW('NOMAD', S, true) + 12, cap = 9 * S, H = 17 + cap * 2 + 5 + 6;
  return px(scene, 'title_logo', W, H, ctx => {
    const band = (r: number) => r < 2 ? PAL.sun3 : r < 4 ? PAL.sun2 : r < 7 ? PAL.sun1 : PAL.sun0;
    const words = [['NOMAD', 17], ['TRAIL', 17 + cap + 5]] as const;
    for (const [w, y] of words) { const x = Math.round((W - wordW(w, S, true)) / 2); for (let k = 3; k >= 1; k--) glyphWord(ctx, w, x, y + k, S, () => k > 1 ? PAL.dusk0 : PAL.dusk1, true); }
    for (const [w, y] of words) { const x = Math.round((W - wordW(w, S, true)) / 2); glyphWord(ctx, w, x, y, S, band, true); }
    // a 1px shine on the top edge of every letter stroke
    const img = ctx.getImageData(0, 0, W, H); const d = img.data; const sun3 = [0xff, 0xf2, 0xb0];
    for (let y = 1; y < H; y++) for (let x = 0; x < W; x++) { const i = (y * W + x) * 4, j = ((y - 1) * W + x) * 4; if (d[i + 3] && !d[j + 3] && d[i] === sun3[0] && d[i + 1] === sun3[1] && d[i + 2] === sun3[2]) { R(ctx, x, y, 1, 1, PAL.white); } }
    // THE on a little ribbon
    const tw = wordW('THE', 1) + 10, tx = Math.round((W - tw) / 2);
    R(ctx, tx - 5, 4, 5, 9, PAL.dusk1); R(ctx, tx + tw, 4, 5, 9, PAL.dusk1); R(ctx, tx - 2, 6, 2, 5, PAL.dusk0); R(ctx, tx + tw, 6, 2, 5, PAL.dusk0);
    R(ctx, tx, 1, tw, 13, PAL.dusk2); R(ctx, tx, 1, tw, 1, PAL.dusk3); R(ctx, tx, 13, tw, 1, PAL.dusk1);
    glyphWord(ctx, 'THE', tx + 5, 3, 1, r => r < 3 ? PAL.white : PAL.sun3);
    outline(ctx, W, H, PAL.ink);
  });
}

/** Twilight backdrop at half resolution (shown at 2x), split into parallax layers that each tile seamlessly across
 *  their 180 px width: the static sky (banded dusk, stars, a striped setting sun), a far ridge, a near ridge, a lit
 *  skyline and the road the nomad walks. Returns the texture keys, back to front. */
const WALK_PX_S = 32;
const BG_W = 180, BG_H = 198, ROAD_Y = 184;
function buildBackdrop(scene: Phaser.Scene) {
  const W = BG_W, H = BG_H;
  const sky = px(scene, 'title_bg', W, H, ctx => {
    const r = rng(1408); const top = 14, sky = [PAL.night0, PAL.night1, PAL.night2, PAL.dusk0, PAL.dusk1, PAL.dusk2, PAL.dusk3, PAL.sun0, PAL.sun1];
    R(ctx, 0, 0, W, H, PAL.night0);
    const bh = 19; sky.forEach((c, i) => R(ctx, 0, top + i * bh, W, bh, c));
    sky.forEach((c, i) => { if (i) checker(ctx, 0, top + i * bh - 2, W, 2, c, i & 1); });   // a 2-row 50% seam between bands
    for (let i = 0; i < 70; i++) { const x = r.int(0, W - 1), y = r.int(top + 1, top + 50); P(ctx, x, y, r.chance(0.2) ? PAL.white : r.chance(0.5) ? PAL.sky2 : PAL.gray1); }
    for (const [x, y] of [[14, 40], [166, 52], [150, 22]]) { P(ctx, x, y, PAL.white); P(ctx, x - 1, y, PAL.sky2); P(ctx, x + 1, y, PAL.sky2); P(ctx, x, y - 1, PAL.sky2); P(ctx, x, y + 1, PAL.sky2); }
    // setting sun: banded disc with the classic cut stripes in its lower half
    const sx = 90, sy = 160, sr = 28;
    for (let y = -sr; y <= 0; y++) { const half = Math.floor(Math.sqrt(sr * sr - y * y)); const c = y < -22 ? PAL.sun3 : y < -14 ? PAL.sun2 : y < -6 ? PAL.sun1 : PAL.sun0; const cut = y > -12 && ((y + 12) % 4 === 3); if (!cut) R(ctx, sx - half, sy + y, half * 2 + 1, 1, c); }
  });
  // ridges, each lit on its left slopes; heights wrap around so the layer tiles (W is a multiple of both steps)
  const ridge = (key: string, base: number, amp: number, step: number, fill: number, lit: number, seed: number) => px(scene, key, W, H, ctx => {
    const rr = rng(seed); let h = amp / 2; const hs: number[] = [];
    for (let x = 0; x < W; x++) { if (x % step === 0) h = Phaser.Math.Clamp(h + rr.int(-amp / 3, amp / 3), 2, amp); hs.push(h); }
    const top = (x: number) => { const i = ((x % W) + W) % W; return Math.round(base - (hs[i] + (hs[(i + step) % W] - hs[i]) * ((i % step) / step))); };
    for (let x = 0; x < W; x++) { const y0 = top(x); R(ctx, x, y0, 1, H - y0, fill); if (y0 < top(x - 1)) R(ctx, x, y0, 1, 2, lit); }
  });
  const far = ridge('title_far', 166, 26, 9, PAL.dusk1, PAL.dusk2, 7), near = ridge('title_near', 174, 16, 6, PAL.dusk0, PAL.dusk1, 11);
  // skyline: blocks with lit left edges, roof details and window grids; the last block stops short of the seam
  const city = px(scene, 'title_city', W, H, ctx => {
    const r = rng(1409); let x = 2; const base = ROAD_Y;
    while (x < W - 6) {
      const w = Math.min(r.int(9, 20), W - x), h = r.int(12, 38); const y = base - h; const tall = h > 30;
      R(ctx, x, y, w, h, PAL.night1); R(ctx, x, y, 1, h, PAL.night2); R(ctx, x, y, w, 1, PAL.night2);
      if (tall && r.chance(0.6)) { R(ctx, x + Math.floor(w / 2), y - 6, 1, 6, PAL.night1); P(ctx, x + Math.floor(w / 2), y - 7, PAL.red); }
      else if (r.chance(0.4) && w >= 8) { R(ctx, x + 2, y - 3, 5, 3, PAL.night1); R(ctx, x + 3, y - 4, 3, 1, PAL.night2); }
      for (let wy = y + 3; wy < base - 3; wy += 4) for (let wx = x + 2; wx < x + w - 2; wx += 3) if (r.chance(0.32)) R(ctx, wx, wy, 1, 2, r.chance(0.8) ? PAL.sun2 : PAL.sky2);
      x += w + r.int(1, 3);
    }
  });
  // the road: kerb, asphalt with dashes (period 10 divides W), verge
  const road = px(scene, 'title_road', W, H, ctx => {
    const base = ROAD_Y;
    R(ctx, 0, base, W, 1, PAL.night2); R(ctx, 0, base + 1, W, 10, PAL.night1); for (let dx = 2; dx < W; dx += 10) R(ctx, dx, base + 6, 5, 1, PAL.gray1);
    R(ctx, 0, base + 11, W, 1, PAL.night2); R(ctx, 0, base + 12, W, H - base - 12, PAL.night0); checker(ctx, 0, base + 12, W, 2, PAL.night1);
  });
  return { sky, layers: [far, near, city, road] };
}
/** A small pixel cloud: lit top, dusk body, warm underside. */
function buildCloud(scene: Phaser.Scene, key: string, w: number, seed: number) {
  return px(scene, key, w, 12, ctx => {
    const r = rng(seed); const puffs = Math.max(2, Math.floor(w / 9));
    for (let i = 0; i < puffs; i++) { const cx = 4 + Math.round((i + 0.5) * (w - 8) / puffs), rad = r.int(3, 5); for (let y = -rad; y <= rad; y++) { const half = Math.floor(Math.sqrt(rad * rad - y * y)); R(ctx, cx - half, 7 + y - (i % 2), half * 2 + 1, 1, PAL.dusk2); } }
    R(ctx, 2, 8, w - 4, 3, PAL.dusk2);
    const img = ctx.getImageData(0, 0, w, 12).data;
    for (let y = 0; y < 12; y++) for (let x = 0; x < w; x++) { const a = img[(y * w + x) * 4 + 3]; const up = y ? img[((y - 1) * w + x) * 4 + 3] : 0; const dn = y < 11 ? img[((y + 1) * w + x) * 4 + 3] : 0; if (a && !up) P(ctx, x, y, PAL.sun1); else if (a && !dn) P(ctx, x, y, PAL.dusk1); }
  });
}

/** Title: twilight backdrop, pixel logo, the nomad on the road, New Run / Continue / Passport / Recipes, mute. */
export class TitleScene extends Phaser.Scene {
  static KEY = 'Title';
  private clouds: Phaser.GameObjects.Image[] = []; private logo?: Phaser.GameObjects.Image; private walker?: Phaser.GameObjects.Sprite; private stars: Phaser.GameObjects.Rectangle[] = []; private t0 = 0; private para: { ts: Phaser.GameObjects.TileSprite; spd: number; off: number }[] = [];
  constructor() { super(TitleScene.KEY); }
  create() {
    this.clouds = []; this.stars = []; this.para = []; this.t0 = this.time.now;
    rect(this, 0, 0, GAME_W, GAME_H, PAL.night0);
    const bg = buildBackdrop(this); this.add.image(0, 0, bg.sky).setOrigin(0).setScale(2);
    /* parallax, in screen px per second: the road moves exactly as fast as the nomad's planted foot travels back
     * (4 texture px per half stride: 2 frames at 8 fps, shown at 2x = 32 px/s), the rest slower with distance */
    bg.layers.forEach((key, i) => this.para.push({ ts: this.add.tileSprite(0, 0, BG_W, BG_H, key).setOrigin(0).setScale(2), spd: [2, 5, 10, WALK_PX_S][i], off: 0 }));
    const rr = rng(77);
    for (let i = 0; i < 9; i++) { const s = this.add.rectangle(rr.int(4, 176) * 2, rr.int(16, 60) * 2, 2, 2, PAL.white).setOrigin(0); (s as any).ph = rr.next() * 6; this.stars.push(s); }
    for (let i = 0; i < 5; i++) { const w = 16 + (i % 3) * 8; const key = buildCloud(this, 'title_cloud' + i, w, 31 + i); const y = [270, 280, 288, 274, 284][i];   /* low cloud over the sun, under the plate */
      const c = this.add.image(rr.int(0, 180) * 2, y, key).setOrigin(0, 0.5).setScale(2).setAlpha(0.85); (c as any).spd = 3 + i * 2; (c as any).fx = c.x; this.clouds.push(c); }
    const hook = (window as any).__nomadArt?.titleArt; if (hook) { try { hook(this); } catch {} }
    // the nomad and the suitcase, walking the road home
    if (this.textures.exists('nomad_suitcase')) { this.walker = this.add.sprite(150, 383, 'nomad_suitcase').setOrigin(0.5, 1).setScale(2).setDepth(3); if (this.anims.exists('nomad_suitcase_walk')) this.walker.play('nomad_suitcase_walk'); }
    this.logo = this.add.image(180, 30, buildLogo(this)).setOrigin(0.5, 0).setScale(2).setDepth(4);
    // the tagline sits on its own plate: the sky behind it has clouds drifting through
    { const tagW = 296, m = measureText(STRINGS.ui.tagline, 8, tagW - 2 * (PAD + 6)); const ph = m.h + 2 * PAD + 10, py = 200;
      const g = this.add.graphics().setDepth(4); const inner = drawFrame(g, 180 - tagW / 2, py, tagW, ph, { fill: PAL.night1, border: PAL.dusk2, alpha: 0.94 }); tagRect(g, 180 - tagW / 2, py, tagW, ph);
      txt(this, 180, inner.y + Math.round((inner.h - m.h) / 2) + 2, STRINGS.ui.tagline, 8, PAL.sun3, { align: 'center', wrap: inner.w - 2 * PAD - 6 }).setOrigin(0.5, 0).setDepth(5); }
    const saved = Sim.load(); const settings = getSettings(this);
    const played = !!saved || (settings.runs ?? 0) > 0;
    const nBtn = 1 + (saved && saved.phase !== 'ended' ? 1 : 0) + (played && this.scene.get('Passport') ? 1 : 0) + (played && this.scene.get('Recipes') ? 1 : 0);
    /* the menu hangs from the road (which ends at y 396) with a steady gap: 6 px with all four buttons, at most 24 with one */
    const step = nBtn >= 4 ? 49 : 54, stackH = (nBtn - 1) * step + 46, gap = Math.max(6, Math.min(24, Math.floor((596 - 396 - stackH) / 2)));
    let y = 396 + gap + 22;
    if (saved && saved.phase !== 'ended') { new Button(this, 180, y, `CONTINUE · DAY ${saved.day}`, () => this.resume(saved), { w: 240, size: 12, fill: PAL.dusk1 }); y += step; }
    new Button(this, 180, y, 'NEW RUN', () => this.newRun(!!saved), { w: 240, fill: PAL.sea1 }); y += step;
    /* both are records of play, so they stay off the first-ever title screen: nothing to show and two dead buttons */
    if (played && this.scene.get('Passport')) { new Button(this, 180, y, 'PASSPORT', () => { if (saved) this.registry.set('run', saved); this.scene.start('Passport', { back: 'Title' }); }, { w: 240 }); y += step; }
    if (played && this.scene.get('Recipes')) { new Button(this, 180, y, 'RECIPES', () => this.scene.start('Recipes', { back: 'Title' }), { w: 240 }); y += step; }
    buildIcons(this); const spk = this.add.image(34, 612, Audio.muted ? 'ico_sound_off' : 'ico_sound_on').setScale(3).setDepth(5).setInteractive({ useHandCursor: true });
    spk.input!.hitArea.setTo(-4, -6, spk.width + 8, spk.height + 12);   /* 44 px of finger around a 36 px icon */
    /* browsers block audio until a gesture, so the title screen asks for one: the first tap anywhere starts the music
       rather than toggling, otherwise tapping the speaker to get sound would mute it instead */
    const hint = txt(this, GAME_W / 2, 10, Audio.muted ? 'sound is off' : 'tap for sound', 8, PAL.sun2).setOrigin(0.5, 0).setDepth(5);
    this.tweens.add({ targets: hint, alpha: 0.35, yoyo: true, repeat: -1, duration: 900 });
    const sync = () => { spk.setTexture(Audio.muted ? 'ico_sound_off' : 'ico_sound_on'); this.sound.mute = Audio.muted; hint.setVisible(!Audio.unlocked || Audio.muted); hint.setText(Audio.muted ? 'sound is off' : 'tap for sound'); };
    /* main.ts unlocks audio on the first canvas pointerdown, which is the same tap as this pointerup, so a tap that
       merely woke the sound must not also mute it */
    onTap(spk, () => {
      Audio.init();
      if (performance.now() - Audio.unlockedAt < 700) { Audio.playLoop('title'); Audio.playSfx('tap'); sync(); return; }
      const m = Audio.toggleMuted(); settings.muted = m; putSettings(this, settings); sync(); if (!m) { Audio.playLoop('title'); Audio.playSfx('tap'); }
    });
    this.syncAudio = sync; this.audioWas = '';
    this.sound.mute = Audio.muted; Audio.playLoop('title'); this.time.delayedCall(60, sync);
    txt(this, 196, 600, STRINGS.ui.basedOn, 8, PAL.gray1, { align: 'center', wrap: 296 }).setOrigin(0.5, 0);
    txt(this, 196, 618, settings.runs ? `Runs ${settings.runs} · Best ${settings.bestScore}` : STRINGS.ui.production, 8, PAL.gray0, { align: 'center', wrap: 296 }).setOrigin(0.5, 0);
  }
  private audioWas = ''; private syncAudio?: () => void;
  update(t: number, dt: number) {
    for (const c of this.clouds) { (c as any).fx += (c as any).spd * dt / 1000; if ((c as any).fx > GAME_W) (c as any).fx = -c.displayWidth; c.x = Math.round((c as any).fx / 2) * 2; }
    const k = (t - this.t0) / 1000;
    if (this.logo) this.logo.y = 30 + Math.round(Math.sin(k * 1.7)) * 2;   /* bobs in whole 2 px steps, so the pixels never smear */
    for (const s of this.stars) s.setAlpha(Math.sin(k * 2 + (s as any).ph) > 0.3 ? 1 : 0.25);
    for (const l of this.para) { l.off = (l.off + l.spd * dt / 1000) % (BG_W * 2); l.ts.tilePositionX = Math.floor(l.off / 2); }   // whole texture px: crisp pixels
    const now = `${Audio.unlocked}/${Audio.muted}`; if (now !== this.audioWas) { this.audioWas = now; this.syncAudio?.(); }   /* whoever unlocked the sound, the icon and hint follow */
  }
  private resume(saved: RunState) {
    putRun(this, saved);
    const next = saved.phase === 'pack' ? 'Pack' : saved.phase === 'city' ? 'City' : saved.phase === 'ended' ? 'End' : 'Route';
    this.scene.start(next, { resumed: true });
  }
  /** The NEW RUN modal: a titled dialog box laid out top-down from measured text, sized to it and centred. */
  private newRun(hasSave: boolean) {
    const PW = 320, IW = PW - 6 - 2 * (PAD + 8);
    const lines: [string, number, number][] = [
      [hasSave ? 'This replaces your saved run.' : 'A new year begins.', 8, PAL.sun2],
      ['Start and finish: Orange County', 8, PAL.gray2],
      ['East or west? The first city you fly to decides.', 8, PAL.white],
      [`Circle the planet, touch ${Sim.HOME_MIN_CONTINENTS} of the 5 continents, and make it back inside the year.`, 8, PAL.gray2],
    ];
    const gaps = [6, 14, 10]; const textH = lines.reduce((s, [t, sz], i) => s + measureText(t, sz, IW).h + (gaps[i] ?? 0), 0);
    const strip = 26, PH = strip + 5 + 12 + textH + 14 + 44 + 8 + 44 + 14; const top = Math.round((GAME_H - PH) / 2);
    const dim = dimmer(this, 0.7).setDepth(20); const p = new Panel(this, 20, top, PW, PH, { fill: PAL.night1, border: PAL.sun1, title: 'NEW RUN', titleColor: PAL.sun2 }).setDepth(21);
    const items: Phaser.GameObjects.GameObject[] = [dim, p];
    let y = top + p.inner.y + 12;
    lines.forEach(([t, sz, c], i) => { const l = txt(this, 180, y, t, sz, c, { align: 'center', wrap: IW }).setOrigin(0.5, 0).setDepth(22); items.push(l as any); y += Math.ceil(labelHeight(l)) + (gaps[i] ?? 0); });
    y += 14 + 22;
    const start = 'orangecounty';
    items.push(new Button(this, 180, y, 'START PACKING', () => { const s = Sim.createRun(Date.now() % 1e9, start, 'east'); putRun(this, s); this.scene.start('Pack'); }, { w: 240, fill: PAL.sun0 }).setDepth(22)); y += 52;
    items.push(new Button(this, 180, y, 'back', () => items.forEach(i => i.destroy()), { w: 140, h: 44, size: 10, fill: PAL.night2 }).setDepth(22));
  }
}
export default TitleScene;
