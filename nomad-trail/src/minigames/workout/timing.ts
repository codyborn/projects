import { Audio } from '../../audio/synth';
// Timing micro-games: tap at the right instant.
import { PAL } from '../../core/palette';
import { W, clamp } from '../_shared';
import { Micro } from './micro';
import { gymWallTex } from './art';
import { META } from './pools';

/** PUSH-UP: a ring shrinks onto the athlete; tap when it matches the target ring. */
export class PushUp extends Micro {
  readonly id = 'pushup'; readonly word = META.pushup.word; readonly instr = META.pushup.instr; readonly durationSec = META.pushup.durationSec;
  private reps = 0; private hits = 0; private total = 5; private r = 1; private live = false; private results: number[] = [];
  protected begin() {
    const cx = W / 2, cy = 330; this.ctx.athlete.at(cx, cy).pose(1).show(true); this.total = 4 + Math.round(this.ctx.rng() * 2);
    const win = 0.09 * this.ctx.window + 0.03; let shrink = 0.9 * this.ctx.speed; let target = 60;
    const rep = () => { this.r = 1; this.live = true; };
    this.onTap(() => { if (!this.live) return; this.live = false; const err = Math.abs(this.r * 160 - target) / target; const ok = err < win * 3;
      this.results.push(ok ? clamp(1 - err / (win * 3), 0.5, 1) : 0); if (ok) { this.hits++; Audio.playSfx('blip', 40); this.pop(cx, 250, err < win ? 'PERFECT' : 'GOOD'); this.ctx.athlete.pose(2); this.ctx.athlete.bump(); } else { this.pop(cx, 250, 'EARLY', PAL.red); }
      this.reps++; this.ctx.frame.setProgress(`${this.hits}/${this.total}`); if (this.reps >= this.total) this.after(300, () => this.finish(this.scoreNow())); else { shrink *= 1.12; this.after(350, () => { this.ctx.athlete.pose(1); rep(); }); } });
    this.after(200, rep);
    this.loop(dt => { if (this.live) { this.r -= shrink * dt; if (this.r * 160 < target * 0.55) { this.live = false; this.results.push(0); this.reps++; this.pop(cx, 250, 'LATE', PAL.red); this.ctx.frame.setProgress(`${this.hits}/${this.total}`); if (this.reps >= this.total) this.after(300, () => this.finish(this.scoreNow())); else { shrink *= 1.12; this.after(350, rep); } } }
      this.g.clear(); this.backdrop(380, 420); this.g.lineStyle(3, PAL.gray1).strokeCircle(cx, cy, target); if (this.live) { const rr = this.r * 160; this.g.lineStyle(3, Math.abs(rr - target) < target * win * 3 ? PAL.neon : PAL.sun2).strokeCircle(cx, cy, rr); } });
  }
  protected scoreNow() { return this.results.length ? (this.results.reduce((a, b) => a + b, 0) / this.total) : 0; }
}

/** JUMP ROPE: the rope sweeps a circle; tap when it passes under the feet (bottom). It speeds up. A mistimed tap trips. */

/** DYNO: a climber swings on a hold; tap at the apex to catch the next one. 3 catches. */
export class Dyno extends Micro {
  readonly id = 'dyno'; readonly word = META.dyno.word; readonly instr = META.dyno.instr; readonly durationSec = META.dyno.durationSec;
  private ph = 0; private catches = 0; private misses = 0; private need = 3; private y = 440; private locked = false;
  protected begin() {
    const cx = W / 2; let omega = 2.6 * this.ctx.speed; const win = 0.28 * this.ctx.window + 0.1; this.ctx.athlete.show(true).pose(2); this.add(this.ctx.scene.add.image(W / 2, 320, gymWallTex(this.ctx.scene)).setDepth(1));
    this.onTap(() => { if (this.locked) return; this.locked = true; const up = Math.sin(this.ph); const ok = up > 1 - win; if (ok) { this.catches++; this.pop(cx, this.y - 120, 'CAUGHT'); this.y -= 90; omega *= 1.15; } else { this.misses++; this.pop(cx, this.y - 100, 'SLIP', PAL.red); this.ctx.frame.shake(140, 0.006); }
      this.ctx.frame.setProgress(`${this.catches}/${this.need}`); if (this.catches >= this.need || this.misses >= 2) this.after(300, () => this.finish(this.scoreNow())); else this.after(250, () => { this.locked = false; }); });
    this.loop(dt => { this.ph += omega * dt; const s = Math.sin(this.ph); const ax = cx + Math.cos(this.ph) * 50, ay = this.y - 40 - Math.max(0, s) * 70;
      this.g.clear();
      for (let k = 0; k <= this.need; k++) { const hy = 440 - k * 90 - 60, hx = cx - 14 + (k % 2) * 28 - 14, c = k <= this.catches ? PAL.sun2 : PAL.earth2; this.g.fillStyle(PAL.ink, 0.35).fillRect(hx + 3, hy + 4, 28, 10); this.g.fillStyle(PAL.ink).fillRect(hx - 1, hy - 1, 30, 12); this.g.fillStyle(c).fillRect(hx, hy, 28, 10); this.g.fillStyle(k <= this.catches ? PAL.sun3 : PAL.earth3).fillRect(hx, hy, 28, 2); this.g.fillStyle(k <= this.catches ? PAL.sun1 : PAL.earth1).fillRect(hx, hy + 7, 28, 3); }
      this.g.fillStyle(s > 1 - win ? PAL.neon : PAL.gray2, 0.35).fillRect(cx - 60, this.y - 40 - 70 - 6, 120, 8);
      this.ctx.athlete.at(ax, ay + 30); });
  }
  protected scoreNow() { return clamp(this.catches / this.need - this.misses * 0.15, 0, 1); }
}

/** RIVER STONES: stones bob; tap to jump when the next one lights up. 5 stones. */
export class RiverStones extends Micro {
  readonly id = 'riverstones'; readonly word = META.riverstones.word; readonly instr = META.riverstones.instr; readonly durationSec = META.riverstones.durationSec;
  private idx = 0; private wet = 0; private phases: number[] = []; private jumping = false;
  protected begin() {
    const n = 5; this.phases = Array.from({ length: n + 1 }, () => this.ctx.rng() * Math.PI * 2); let omega = 2.2 * this.ctx.speed; const win = 0.3 * this.ctx.window + 0.12;
    const sx = (i: number) => 40 + i * 56, sy = (i: number) => 380 + Math.sin(this.phases[i]) * 14; this.ctx.athlete.show(true).pose(0);
    this.onTap(() => { if (this.jumping || this.idx >= n) return; const next = this.idx + 1; const up = Math.sin(this.phases[next]); const ok = up > 1 - win; this.jumping = true;
      if (ok) { this.pop(sx(next), 300, up > 1 - win * 0.35 ? 'CLEAN' : 'HOP'); } else { this.wet++; this.pop(sx(next), 300, 'SPLASH', PAL.red); this.ctx.frame.shake(140, 0.006); }
      this.ctx.scene.tweens.add({ targets: this.ctx.athlete.sprite, x: sx(next), y: sy(next) - 60, duration: 220, ease: 'Quad.Out', onComplete: () => { this.idx = next; this.jumping = false; omega *= 1.1; this.ctx.frame.setProgress(`${this.idx}/${n}`); if (this.idx >= n || this.wet >= 3) this.after(250, () => this.finish(this.scoreNow())); } }); });
    this.loop(dt => { for (let i = 0; i < this.phases.length; i++) this.phases[i] += omega * dt * (1 + (i % 3) * 0.2);
      this.g.clear(); this.g.fillStyle(PAL.sea0).fillRect(0, 26, W, 640); for (let i = 0; i < 14; i++) this.g.fillStyle(PAL.sea2, 0.35).fillRect((i * 47 + this.t * 60) % W, 60 + (i * 41) % 560, 18, 2);
      for (let i = 0; i <= n; i++) { const up = Math.sin(this.phases[i]); const hi = i === this.idx + 1 && up > 1 - win; this.g.fillStyle(PAL.sea1).fillEllipse(sx(i), sy(i) + 6, 56, 18); this.g.fillStyle(PAL.ink).fillEllipse(sx(i), sy(i) + 2, 44, 20); this.g.fillStyle(hi ? PAL.sea2 : PAL.gray0).fillEllipse(sx(i), sy(i) + 3, 40, 14); this.g.fillStyle(hi ? PAL.neon : PAL.gray1).fillEllipse(sx(i), sy(i) - 1, 38, 12); this.g.fillStyle(hi ? PAL.sea3 : PAL.gray2).fillRect(sx(i) - 12, sy(i) - 5, 10, 2); }   // wet foot, shaded stone, lit top
      if (!this.jumping) this.ctx.athlete.at(sx(this.idx), sy(this.idx) - 34); });
  }
  protected scoreNow() { return clamp(this.idx / 5 - this.wet * 0.2, 0, 1); }
}
