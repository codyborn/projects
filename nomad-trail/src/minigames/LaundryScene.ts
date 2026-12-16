import Phaser from 'phaser';
import { Audio } from '../audio/synth';
import { PAL } from '../core/palette';
import { MINIGAME_KEYS, type MinigameLaunch } from '../core/types';
import { MinigameFrame, Meter, W, H, clamp, normalizeLaunch, panel, txt } from './_shared';
import { drawFrame, tagRect } from '../ui/theme';
import { px, P, R, outline, lighter, darker, shadeRect, circle } from '../art/pixel';

/** Clothes and baskets: char-map pixel sprites with an ink outline, lit from the top left, drawn at 2x. */
const SHAPES = [
  /* t-shirt */ ['......dddddd......', '..LLLLd....dLLLL..', '.LLLLLLddddLLLLLL.', 'LLLLLLLLLLLLLLLLlL', 'LLLLlllllllllllllL', '.Ll.llllllllllll.d', '....Llllllllllll..', '....Llllllllllll..', '....Llllllllllll..', '....Lllllllllllld..', '....llllllllllldd.', '....dddddddddddd..'],
  /* pants */   ['dddddddddddd', 'LLLLLlLLLLLl', 'LLlllllllldl', 'Llllllllllld', 'Llllll.lllld', 'Lllll..lllld', 'Lllll..lllld', 'Lllll..lllld', 'Lllll..lllld', 'Lllll..lllld', 'Lllll..lllld', 'Lllld..Lllld', 'ddddd..ddddd'],
  /* sock */    ['LLLL..', 'dddd..', 'Llll..', 'Llll..', 'Llll..', 'Lllld.', 'Llllll', 'Lllllld', '.ddddd'],
];
function clothTex(scene: Phaser.Scene, shape: number, base: number) {
  const key = `ld_${shape}_${base.toString(16)}`; if (scene.textures.exists(key)) return key;
  const rows = SHAPES[shape], w = Math.max(...rows.map(r => r.length)) + 2, h = rows.length + 2; const white = base === PAL.white;
  const map: Record<string, number> = { L: white ? PAL.white : lighter(base), l: white ? PAL.white : base, d: white ? PAL.gray2 : darker(base) };
  if (white) map.l = PAL.white;
  return px(scene, key, w, h, ctx => { rows.forEach((r, y) => [...r].forEach((c, x) => { if (map[c] !== undefined) P(ctx, x + 1, y + 1, white && c === 'L' && (x + y) % 5 === 0 ? PAL.sky3 : map[c]); })); outline(ctx, w, h, PAL.ink); });
}
/** A wicker laundry basket (66 x 48) with a cloth liner draped over the rim. */
function basketTex(scene: Phaser.Scene, key: string, liner: number) {
  if (scene.textures.exists(key)) return key; const w = 68, h = 50;
  return px(scene, key, w, h, ctx => {
    for (let y = 8; y < 48; y++) { const ins = Math.floor((y - 8) / 9); for (let x = 1 + ins; x < 67 - ins; x++) { const weave = ((x >> 2) + (y >> 2)) & 1; P(ctx, x, y, y % 4 === 0 ? PAL.earth1 : weave ? PAL.earth3 : PAL.earth2); } }
    for (let y = 9; y < 47; y++) { const ins = Math.floor((y - 8) / 9); P(ctx, 1 + ins, y, PAL.earth3); P(ctx, 66 - ins, y, PAL.earth1); }   // lit left side, shaded right side
    R(ctx, 3, 44, 62, 3, PAL.earth1);
    R(ctx, 2, 5, 64, 5, PAL.earth1); R(ctx, 2, 5, 64, 1, PAL.earth2);   // the rim
    R(ctx, 6, 1, 56, 7, liner); R(ctx, 6, 1, 56, 1, lighter(liner)); for (let x = 8; x < 60; x += 9) { R(ctx, x, 8, 5, 3 + (x % 3), liner); R(ctx, x + 4, 8, 1, 3, darker(liner)); }   // liner folds over the front
    R(ctx, 10, 2, 48, 2, darker(liner));
    R(ctx, 8, 16, 8, 3, PAL.earth0); R(ctx, 52, 16, 8, 3, PAL.earth0);   // handle slots
    outline(ctx, w, h, PAL.ink);
  });
}

/** Sort falling clothes: whites LEFT, colours RIGHT. Swipe/drag or arrow keys. 20s. One wrong sort = pink laundry.
 *  Speeds up with success: speed = 1 + 0.9 × successRate × min(1, streak/8); a miss resets the streak. */
export class LaundryScene extends Phaser.Scene {
  private frame!: MinigameFrame; private launch!: MinigameLaunch; private g!: Phaser.GameObjects.Graphics; private meter!: Meter;
  private items: { x: number; y: number; vx: number; white: boolean; color: number; shape: number; done: boolean; result?: boolean; spr: Phaser.GameObjects.Image }[] = []; private right = 0; private wrong = 0; private total = 0; private elapsed = 0; private tick?: Phaser.Time.TimerEvent; private downX = 0; private pinkTint = false; private ended = false; private bag: boolean[] = []; private streak = 0; private dur = 20;
  constructor() { super(MINIGAME_KEYS.laundry); }
  init(data: any) { this.launch = normalizeLaunch(data); this.items = []; this.right = 0; this.wrong = 0; this.total = 0; this.elapsed = 0; this.pinkTint = false; this.ended = false; this.bag = []; this.streak = 0; }
  create() {
    this.frame = new MinigameFrame(this, this.launch, 'Laundry day'); this.cameras.main.setBackgroundColor(PAL.night1);
    this.drawRoom();
    this.g = this.add.graphics().setDepth(3); this.meter = new Meter(this, 40, 612, W - 80, 8);
    basketTex(this, 'ld_basket_w', PAL.white); basketTex(this, 'ld_basket_c', PAL.dusk3);
    this.add.image(85, 548, 'ld_basket_w').setOrigin(0.5, 1).setScale(2).setDepth(2); this.add.image(W - 85, 548, 'ld_basket_c').setOrigin(0.5, 1).setScale(2).setDepth(2);
    for (const [x, label, rim] of [[85, 'WHITES', PAL.gray2], [W - 85, 'COLOURS', PAL.pink]] as [number, string, number][]) {   /* name plates under the baskets */
      const pg = this.add.graphics().setDepth(4); drawFrame(pg, x - 58, 560, 116, 28, { fill: PAL.night0, border: rim, rivets: false }); tagRect(pg, x - 58, 560, 116, 28);
      txt(this, x, 574, label, 10, rim).setDepth(5);
    }
    this.frame.hud();
    this.input.on('pointerdown', (p: Phaser.Input.Pointer) => { this.downX = p.x; });
    this.input.on('pointerup', (p: Phaser.Input.Pointer) => { const dx = p.x - this.downX; if (Math.abs(dx) > 25) this.fling(dx < 0 ? -1 : 1); else this.fling(p.x < W / 2 ? -1 : 1); });
    this.input.keyboard?.on('keydown-LEFT', () => this.fling(-1)); this.input.keyboard?.on('keydown-RIGHT', () => this.fling(1));
    this.dur = this.launch.payload?.kit ? 7 : 10; this.frame.capSec = this.dur + 2;   // round 10: half the old 20 / 13 s, same socks per second this.frame.scoreNow = () => { const base = this.total > 1 ? (this.right / (this.total - 1)) * 100 : 0; return this.pinkTint ? Math.min(base, 60) : base; };
    this.frame.intro((this.launch.payload?.kit ? 'Sink wash with the laundry kit: a short sort, no day lost. ' : '') + 'Whites to the LEFT basket, colours to the RIGHT. Swipe or tap a side. Sort a sock wrong and the laundry comes back pink.', () => { this.tick = this.time.addEvent({ delay: 16, loop: true, callback: () => this.step(0.016) }); this.spawn(); });
    this.events.once(Phaser.Scenes.Events.SHUTDOWN, () => this.tick?.remove());
  }
  update(_t: number, dt: number) { this.frame.update(dt); }
  /** True 50/50: a shuffled bag of 6 (3 whites, 3 colours), refilled when empty. */
  private nextWhite() { if (!this.bag.length) this.bag = Phaser.Utils.Array.Shuffle([true, true, true, false, false, false]); return this.bag.pop()!; }
  private spawn() { const white = this.nextWhite(); const colors = [PAL.red, PAL.sky0, PAL.grass1, PAL.sun0, PAL.dusk2, PAL.sea1]; const color = white ? PAL.white : Phaser.Utils.Array.GetRandom(colors), shape = Phaser.Math.Between(0, 2);
    this.items.push({ x: W / 2, y: 60, vx: 0, white, color, shape, done: false, spr: this.add.image(W / 2, 60, clothTex(this, shape, color)).setScale(shape === 2 ? 3 : 2).setDepth(3) }); this.total++; }
  /** The laundromat: tiled wall, two washers, the drop chute the clothes fall from, a checker floor. Drawn once. */
  private drawRoom() {
    const g = this.add.graphics().setDepth(0);
    g.fillStyle(PAL.night2).fillRect(0, 26, W, 410); for (let y = 42; y < 436; y += 16) g.fillStyle(PAL.night1).fillRect(0, y, W, 1); for (let y = 26; y < 436; y += 16) for (let x = (y / 16) % 2 ? 0 : 12; x < W; x += 24) g.fillStyle(PAL.night1).fillRect(x, y, 1, 16);
    g.fillStyle(PAL.night3).fillRect(0, 300, W, 2);   // a dado rail
    for (let y = 436; y < H; y += 16) for (let x = 0; x < W; x += 16) g.fillStyle(((x + y) / 16) % 2 ? PAL.gray0 : PAL.night3).fillRect(x, y, 16, 16);
    g.fillStyle(PAL.ink).fillRect(0, 434, W, 3); g.fillStyle(PAL.gray1).fillRect(0, 437, W, 1);
    const washer = px(this, 'ld_washer', 40, 50, ctx => { shadeRect(ctx, 0, 0, 40, 50, PAL.gray2); R(ctx, 2, 2, 36, 9, PAL.gray1); R(ctx, 4, 4, 10, 5, PAL.night0); R(ctx, 5, 5, 4, 3, PAL.neon); P(ctx, 28, 5, PAL.red, 3, 3); P(ctx, 33, 5, PAL.sun2, 3, 3);
      circle(ctx, 20, 30, 14, PAL.gray1); circle(ctx, 20, 30, 12, PAL.ink); circle(ctx, 20, 30, 10, PAL.sea0); for (let y = 31; y <= 40; y++) { const hw = Math.floor(Math.sqrt(100 - (y - 30) ** 2)); R(ctx, 20 - hw, y, 2 * hw + 1, 1, y < 33 ? PAL.sea2 : PAL.sea1); } R(ctx, 16, 34, 5, 3, PAL.dusk2); R(ctx, 22, 35, 4, 2, PAL.white); P(ctx, 14, 24, PAL.sky3, 3, 2); P(ctx, 13, 26, PAL.sky3, 1, 2); R(ctx, 2, 47, 36, 1, PAL.gray1); });
    for (const x of [16, W - 96]) this.add.image(x, 340, washer).setOrigin(0, 1).setScale(2).setDepth(1);
    /* the chute */
    g.fillStyle(PAL.ink).fillRect(W / 2 - 34, 26, 68, 22); g.fillStyle(PAL.gray1).fillRect(W / 2 - 32, 26, 64, 18); g.fillStyle(PAL.gray2).fillRect(W / 2 - 32, 26, 64, 3); g.fillStyle(PAL.night0).fillRect(W / 2 - 26, 38, 52, 6);
  }
  /** 1.0 at the start, up to 1.9 once you are sorting well and on a streak. */
  private speedMul() { const rate = this.total > 1 ? this.right / (this.total - 1) : 0; return 1 + 0.9 * rate * Math.min(1, this.streak / 8); }
  private fling(dir: number) { if (!this.frame.active || this.ended) return; const it = this.items.find(i => !i.done && i.vx === 0); if (!it) return; it.vx = dir * 340; const ok = (dir < 0) === it.white; it.result = ok; it.done = true; Audio.playSfx(ok ? 'whoosh' : 'cancel', 50); if (ok) { this.right++; this.streak++; this.frame.pulse(PAL.neon, 180); } else { this.wrong++; this.streak = 0; this.pinkTint = true; this.frame.shake(120, 0.005); this.basketFlash(dir); } this.time.delayedCall(Math.round(190 / this.speedMul()), () => { if (this.frame.active && !this.ended) this.spawn(); }); }
  /** Wrong sort: the basket it landed in flashes red for a beat. Nothing else changes colour. */
  private basketFlash(dir: number) {
    const r = this.add.rectangle(dir < 0 ? 85 : W - 85, 500, 132, 92, PAL.red, 0.55).setDepth(3);
    this.tweens.add({ targets: r, alpha: 0, duration: 260, onComplete: () => r.destroy() });
  }
  private step(dt: number) {
    if (!this.frame.active || this.ended) return; this.elapsed += dt; const fall = 95 * this.frame.speed * (1 + 0.3 * this.frame.hard) * this.speedMul();
    for (const it of this.items) { if (it.vx) { it.x += it.vx * dt; it.y += 160 * dt; } else if (!it.done) { it.y += fall * dt; if (it.y > 420) { it.done = true; it.result = false; it.vx = 1; it.y = 470; this.wrong++; this.streak = 0; this.pinkTint = true; this.frame.shake(100, 0.004); this.time.delayedCall(200, () => { if (this.frame.active && !this.ended) this.spawn(); }); } } }
    this.items = this.items.filter(i => { const keep = i.y < 620 && Math.abs(i.x - W / 2) < W; if (!keep) i.spr.destroy(); return keep; });
    for (const it of this.items) it.spr.setPosition(Math.round(it.x), Math.round(it.y));   // flung flat: a rotated texture would smear the pixel grid
    this.meter.set(this.elapsed / this.dur, PAL.sun2); this.frame.setTimer(`${Math.max(0, Math.ceil(this.dur - this.elapsed))}s  x${this.speedMul().toFixed(1)}`); this.frame.setProgress(`${this.right} sorted${this.wrong ? ` · ${this.wrong} wrong` : ''}`);
    if (this.elapsed >= this.dur) { this.ended = true; const base = this.total > 1 ? (this.right / (this.total - 1)) * 100 : 0; this.frame.finish(this.pinkTint ? Math.min(base, 60) : base); }
  }
}
