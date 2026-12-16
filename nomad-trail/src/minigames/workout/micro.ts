// WarioWare-style fitness micro-games: shared base, context, athlete sprite and input helpers.
import Phaser from 'phaser';
import { PAL } from '../../core/palette';
import { W, H, clamp, txt, type MinigameFrame } from '../_shared';
import { spr, ATH_MAP, ATH_POSES, roomTex } from './art';

export interface MicroCtx {
  scene: Phaser.Scene; frame: MinigameFrame;
  /** speed multiplier for this micro-game (x1.0 → x1.3 → x1.6) */ speed: number;
  /** timing window scalar from the frame (1 generous .. 0.35 tight) */ window: number;
  hard: number; rng: () => number; athlete: Athlete;
  /** city id, for city-flavoured games (a tram in Lisbon's City Run) */ city?: string;
}
export type MicroDone = (score01: number) => void;

/** Base class: bookkeeping for inputs, loops and objects so a micro-game can be torn down cleanly. */
export abstract class Micro {
  abstract readonly id: string; abstract readonly word: string; abstract readonly instr: string; abstract readonly durationSec: number;
  /** the game draws its own intro (shot + scrolling text) and then asks the frame for the READY card itself; WorkoutScene skips its first card */
  readonly selfIntro?: boolean;
  protected ctx!: MicroCtx; protected done!: MicroDone; private finished = false;
  private objs: Phaser.GameObjects.GameObject[] = []; private timers: Phaser.Time.TimerEvent[] = []; private listeners: { ev: string; fn: (...a: any[]) => void; kb?: boolean }[] = [];
  protected g!: Phaser.GameObjects.Graphics; protected t = 0;
  start(ctx: MicroCtx, done: MicroDone) { this.ctx = ctx; this.done = done; this.finished = false; this.t = 0; this.g = this.add(ctx.scene.add.graphics().setDepth(3)); this.begin(); }
  protected abstract begin(): void;
  /** The orchestrator's clock ran out: report the current score. */
  timeUp() { this.finish(this.scoreNow()); }
  protected abstract scoreNow(): number;
  /** set by the orchestrator: on finish only halt() (input and timers stop, the art stays frozen on screen under the result /
   *  life-lost moment instead of a blank frame); the orchestrator calls destroy() once the next card covers it */
  holdArt = false;
  protected finish(score01: number) { if (this.finished) return; this.finished = true; const d = this.done; if (this.holdArt) this.halt(); else this.destroy(); d(clamp(score01, 0, 1)); }
  /** Stop every timer and input listener (idempotent); the display objects stay. */
  halt() { this.timers.forEach(t => t.remove()); this.timers = []; for (const l of this.listeners) { if (l.kb) this.ctx.scene.input.keyboard?.off(l.ev, l.fn); else this.ctx.scene.input.off(l.ev, l.fn); } this.listeners = []; this.ctx.frame.clearTaps(); }
  destroy() { this.halt(); this.objs.forEach(o => o.destroy()); this.objs = []; }
  // ---- helpers
  protected add<T extends Phaser.GameObjects.GameObject>(o: T): T { this.objs.push(o); return o; }
  protected loop(cb: (dt: number) => void) { const ev = this.ctx.scene.time.addEvent({ delay: 16, loop: true, callback: () => { if (this.finished || !this.ctx.frame.active) return; this.t += 0.016; cb(0.016); } }); this.timers.push(ev); return ev; }
  protected after(ms: number, cb: () => void) { const ev = this.ctx.scene.time.delayedCall(ms, () => { if (!this.finished) cb(); }); this.timers.push(ev); return ev; }
  protected on(ev: string, fn: (...a: any[]) => void) { this.ctx.scene.input.on(ev, fn); this.listeners.push({ ev, fn }); }
  protected key(ev: string, fn: (...a: any[]) => void) { const kb = this.ctx.scene.input.keyboard; if (!kb) return; kb.on(ev, fn); this.listeners.push({ ev, fn, kb: true }); }
  /** tap anywhere (+ SPACE/ENTER), through the frame so fatigue lag applies */
  protected onTap(fn: (p?: Phaser.Input.Pointer) => void) { this.ctx.frame.onTap(p => { if (!this.finished) fn(p); }); }
  /** swipe detection: fn(dir 'up'|'down'|'left'|'right', startPointer) */
  protected onSwipe(fn: (dir: 'up' | 'down' | 'left' | 'right', p: Phaser.Input.Pointer) => void, minDist = 24) {
    let sx = 0, sy = 0, st = 0;
    this.on('pointerdown', (p: Phaser.Input.Pointer) => { sx = p.x; sy = p.y; st = this.ctx.scene.time.now; });
    this.on('pointerup', (p: Phaser.Input.Pointer) => { const dx = p.x - sx, dy = p.y - sy; if (this.ctx.scene.time.now - st > 700) return; if (Math.abs(dx) < minDist && Math.abs(dy) < minDist) return; fn(Math.abs(dx) > Math.abs(dy) ? (dx > 0 ? 'right' : 'left') : (dy > 0 ? 'down' : 'up'), p); });
    this.key('keydown-UP', () => fn('up', this.ctx.scene.input.activePointer)); this.key('keydown-DOWN', () => fn('down', this.ctx.scene.input.activePointer));
    this.key('keydown-LEFT', () => fn('left', this.ctx.scene.input.activePointer)); this.key('keydown-RIGHT', () => fn('right', this.ctx.scene.input.activePointer));
  }
  /** hold detection: down/up anywhere (+ SPACE) */
  protected onHold(down: () => void, up: () => void) { this.on('pointerdown', down); this.on('pointerup', up); this.key('keydown-SPACE', down); this.key('keyup-SPACE', up); }
  /** A label on its own small dialog plate (so cues never sit bare on the backdrop art); the plate follows setText and moves with the label. */
  protected label(x: number, y: number, s: string, size = 11, color: number = PAL.gray2) {
    const sc = this.ctx.scene, t = this.add(txt(sc, x, y, s, size, color).setDepth(6)), g = sc.add.graphics().setDepth(5.9).setPosition(x, y);
    const redraw = () => { g.clear(); g.setPosition(t.x, t.y); if (!t.text.trim()) { (g as any).__rect = undefined; return; } const b = t.getBounds(), rx = Math.floor(b.x - t.x) - 6, ry = Math.floor(b.y - t.y) - 4, rw = Math.ceil(b.width) + 12, rh = Math.ceil(b.height) + 8;
      g.fillStyle(PAL.ink).fillRect(rx, ry, rw, rh); g.fillStyle(PAL.night1).fillRect(rx + 1, ry + 1, rw - 2, rh - 2); g.fillStyle(PAL.night3).fillRect(rx + 1, ry + 1, rw - 2, 1); (g as any).__rect = { x: rx, y: ry, w: rw, h: rh }; };
    const st = t.setText.bind(t); (t as any).setText = (v: string | string[]) => { st(v); redraw(); return t; };
    redraw(); t.once('destroy', () => g.destroy()); (t as any).__plate = g; return t;
  }
  protected pop(x: number, y: number, s: string, color: number = PAL.neon) { const t = this.label(x, y, s, 14, color); this.ctx.scene.tweens.add({ targets: [t, (t as any).__plate], y: y - 26, alpha: 0, duration: 500, onComplete: () => t.destroy() }); }
  /** The hotel-room backdrop (a static image under the game's graphics, floor from `top`) and an exercise mat from top to bottom. */
  private bgImg?: Phaser.GameObjects.Image;
  protected backdrop(top: number, bottom: number) {
    if (!this.bgImg) this.bgImg = this.add(this.ctx.scene.add.image(W / 2, H / 2, roomTex(this.ctx.scene, top)).setDepth(1));
    const g = this.g, x0 = 52, x1 = W - 52; g.fillStyle(PAL.ink).fillRect(x0 - 1, top + 1, x1 - x0 + 2, bottom - top + 2); g.fillStyle(PAL.dusk1).fillRect(x0, top + 2, x1 - x0, bottom - top);
    g.fillStyle(PAL.dusk2).fillRect(x0, top + 2, x1 - x0, 2); g.fillStyle(PAL.dusk0).fillRect(x0, bottom, x1 - x0, 2); for (let x = x0 + 8; x < x1 - 4; x += 16) g.fillStyle(PAL.dusk0).fillRect(x, top + 6, 8, 1);
  }
}

/** The athlete: a 12x16 hand-shaded figure (light from the top-left) with an ink outline, 4 poses (stand, crouch, arms-up, lunge), scaled 4x. */
export class Athlete {
  sprite: Phaser.GameObjects.Image; private poses: string[];
  constructor(public scene: Phaser.Scene, x: number, y: number) {
    const keys = ['ath_stand', 'ath_crouch', 'ath_up', 'ath_lunge']; this.poses = ATH_POSES.map((rows, i) => spr(scene, keys[i], rows, ATH_MAP, 4));   /* 14 x 18 with the outline, 56 x 72 on screen */
    this.sprite = scene.add.image(x, y, this.poses[0]).setDepth(5);
  }
  /** Side-on run cycle for the trail runner, built on first use. A taller 12 x 20 box than the front-facing poses (which stay 12 x 16 so
   *  no other game shifts), scaled 4x = 48 x 80 px: standing, the head and shoulders sit well inside the branch line. Every frame fills
   *  the box with the feet on the bottom row, so the figure never jumps vertically between states. 0-3 = the run cycle (alternating legs,
   *  opposite arm swing, a hair flick), 4 = jump (tucked, arms up), 5 = duck (head dropped to half height, body stretched forward).
   *  Jeans are sky0, not the night3 of the poses, so the legs read against the night3 mountains behind the trail. */
  private runs?: string[];
  runFrame(i: number) {
    if (!this.runs) {
      const map = { o: PAL.earth3, h: PAL.earth0, s: PAL.sun0, p: PAL.sky0, k: PAL.sky1 };
      const pad = (r: string) => (r + '............').slice(0, 12);
      const B = '............';
      const HEAD = (flick: boolean) => [flick ? '...hhhhh....' : '..hhhhh.....', '..hhoooo....', '..hhoooo....', '...hoooo....', '....oo......'];
      const ARMS: Record<string, string[]> = {
        fwd:  ['o.sssss.oo..', '.osssss.oo..', '..sssss.o...'],
        mid:  ['.osssss.o...', '.osssss.o...', '..sssss.....'],
        back: ['..sssss.o...', '.osssss.oo..', 'o.sssss.oo..'],
      };
      const LEGS: Record<string, string[]> = {
        splitA: ['..pp..pp....', '..pp..ppp...', '.pp....pp...', '.pp.....pp..', 'pp......pp..', 'pp.......pp.', 'pp.......pp.', 'kk.......kk.'],
        pass:   ['..pppppp....', '...pppp.....', '...pppp.....', '...pp.pp....', '...pp..pp...', '...pp..pp...', '...pp..pp...', '...kk...kk..'],
        splitB: ['..pp..pp....', '..ppp..pp...', '..pp....pp..', '.pp.....pp..', '.pp......pp.', 'pp.......pp.', 'pp.......pp.', '.kk......kk.'],
        pass2:  ['..pppppp....', '...pppp.....', '..pppp......', '..pp.pp.....', '..pp..pp....', '..pp..pp....', '..pp..pp....', '..kk..kk....'],
      };
      // 5 head + 1 shoulders + 3 arms + 1 chest + 2 hips + 8 legs = 20
      const frame = (flick: boolean, arm: string, legs: string) => [...HEAD(flick), '..sssss.....', ...ARMS[arm], '..sssss.....', '..pppppp....', '..pppppp....', ...LEGS[legs]].map(pad);
      const JUMP = [B, '...hhhhh....', '..hhoooo....', '..hhoooo....', '...hoooo....', 'o...oo...o..', 'o.sssss..o..', '.osssss.oo..', '..sssss.o...', '..sssss.....', '..pppppp....', '..pppppp....', '..pp..pp....', '.pp....pp...', '.pp....pp...', '.kk....kk...', B, B, B, B].map(pad);
      const DUCK = [B, B, B, B, B, B, B, B, B, B, '....hhhhh...', '...hhoooo.o.', '..ssssssoo..', '.osssssss...', '..pppppp....', '.pppp.ppp...', 'pp....ppp...', 'pp.....pp...', 'kk......kk..', B].map(pad);
      const P = (rows: string[], key: string) => spr(this.scene, key, rows, map, 4, { shade: true });
      this.runs = [P(frame(false, 'fwd', 'splitA'), 'ath_run0'), P(frame(true, 'mid', 'pass'), 'ath_run1'), P(frame(false, 'back', 'splitB'), 'ath_run2'), P(frame(true, 'mid', 'pass2'), 'ath_run3'), P(JUMP, 'ath_run_jump'), P(DUCK, 'ath_run_duck')];
    }
    if (this.sprite.scene && this.sprite.active) this.sprite.setTexture(this.runs[clamp(i, 0, 5) | 0]);
    return this;
  }
  pose(i: 0 | 1 | 2 | 3) { if (this.sprite.scene && this.sprite.active) this.sprite.setTexture(this.poses[i]); return this; }   // no-op once the sprite is destroyed (scene shutdown)
  at(x: number, y: number) { this.sprite.setPosition(x, y); return this; }
  show(v: boolean) { this.sprite.setVisible(v); return this; }
  bump() { this.scene.tweens.add({ targets: this.sprite, scaleY: 0.9, yoyo: true, duration: 80 }); }
}
