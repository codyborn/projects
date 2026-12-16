// The trail-run micro-game (the hike pace meter was removed in round 10).
import { PAL } from '../../core/palette';
import { W, clamp } from '../_shared';
import { Micro } from './micro';
import { META } from './pools';

/** RUNNER: tap (< 150 ms) to jump rocks; press and HOLD to duck under branches for as long as held; letting go after a hold jumps. 13 s.
 *  The athlete uses its side-on run cycle: four frames at a cadence tied to the scroll speed, held on the jump frame while airborne and
 *  the duck frame while held down, back to the cycle on landing or release. */
export class Runner extends Micro {
  readonly id = 'runner'; readonly word = META.runner.word; readonly instr = META.runner.instr; readonly durationSec = META.runner.durationSec;
  private hits = 0; private cleared = 0; private y = 0; private vy = 0; private ducking = false; private downAt = -1;
  private obs: { x: number; w: number; h: number; high: boolean; hit: boolean; passed: boolean }[] = []; private groundY = 470; private cyc = 0;
  /** harness: the animation frame showing right now (0-3 run cycle, 4 jump, 5 duck) */
  animFrame() { return this.y < this.groundY ? 4 : this.ducking ? 5 : Math.floor(this.cyc) % 4; }
  /** harness: the nearest obstacle ahead of the runner and the runner's state */
  hint() { const o = this.obs.filter(o => !o.passed && o.x + o.w > 68).sort((a, b) => a.x - b.x)[0]; return { next: o ? { x: o.x, high: o.high, w: o.w } : undefined, onGround: this.y >= this.groundY, ducking: this.ducking, cleared: this.cleared, hits: this.hits }; }
  press() { if (this.downAt < 0) this.downAt = this.t; }
  release() {
    if (this.downAt < 0) return; const dur = this.t - this.downAt; this.downAt = -1;
    if (this.ducking) { this.ducking = false; this.jump(); }          // releasing after a hold = jump
    else if (dur < 0.15) this.jump();                                  // a quick press = jump
  }
  private jump() { if (this.y >= this.groundY) { this.vy = -460; this.ctx.athlete.runFrame(4); } }
  protected begin() {
    const groundY = this.groundY; let next = 0.4, dist = 0; const spd = 200 * this.ctx.speed; this.y = groundY; this.obs = [];
    const ath = this.ctx.athlete.at(80, groundY - 40).runFrame(0).show(true);   // 12 x 20 box scaled 4x: feet on the ground line
    this.on('pointerdown', () => this.press()); this.on('pointerup', () => this.release());
    this.key('keydown-SPACE', () => this.press()); this.key('keyup-SPACE', () => this.release());
    this.key('keydown-DOWN', () => { if (this.y >= groundY) { this.ducking = true; this.downAt = this.t - 1; } }); this.key('keyup-DOWN', () => { if (this.ducking) { this.ducking = false; this.downAt = -1; } });
    this.key('keydown-UP', () => this.jump());
    this.loop(dt => { dist += spd * dt; const obs = this.obs;
      if (this.t > next) { const high = this.ctx.rng() < 0.4; obs.push({ x: W + 20, w: high ? 40 : 18 + this.ctx.rng() * 10, h: high ? 12 : 16 + this.ctx.rng() * 12, high, hit: false, passed: false }); next = this.t + (0.75 + this.ctx.rng() * 0.6) / this.ctx.speed; }
      if (this.downAt >= 0 && !this.ducking && this.t - this.downAt >= 0.15 && this.y >= groundY) this.ducking = true;   // held long enough: duck
      this.vy += 1200 * dt; this.y += this.vy * dt; if (this.y >= groundY) { this.y = groundY; this.vy = 0; }
      // the run cycle: cadence follows the scroll speed (one stride per ~26 px of trail); the jump and duck frames hold instead
      const airborne = this.y < groundY; if (!airborne && !this.ducking) this.cyc += (spd / 26) * dt;
      const fr = airborne ? 4 : this.ducking ? 5 : Math.floor(this.cyc) % 4; ath.runFrame(fr);
      const bob = airborne || this.ducking ? 0 : (Math.floor(this.cyc) % 2 === 1 ? -3 : 0);
      ath.at(80, this.y - 40 + bob);   // the duck frame draws itself low in the box, so the sprite centre never moves
      const g = this.g; g.clear();
      /* banded dusk-to-day sky (hard bands, no gradient), two parallax ranges with lit left faces and snow caps, a dirt trail with pebbles */
      [PAL.sky0, PAL.sky1, PAL.sky1, PAL.sky2, PAL.sky2, PAL.sky3].forEach((c, k) => g.fillStyle(c).fillRect(0, 26 + k * 74, W, 74)); for (let k = 1; k < 6; k++) for (let x = (k % 2) * 4; x < W; x += 8) g.fillStyle(k < 3 ? PAL.sky0 : k < 5 ? PAL.sky1 : PAL.sky2).fillRect(x, 26 + k * 74, 4, 2);
      for (const [par, base, hgt, far] of [[0.15, groundY - 40, 150, true], [0.3, groundY, 120, false]] as const) { const MW = far ? 180 : 140, period = W + MW;
        for (let i = 0; i < 5; i++) { const mx = ((i * (far ? 130 : 100) - dist * par) % period + period) % period - MW, pk = mx + MW / 2, ph = base - hgt - ((i * 37) % 3) * 12;
          g.fillStyle(PAL.ink).fillTriangle(mx - 2, base, pk, ph - 2, mx + MW + 2, base); g.fillStyle(far ? PAL.night3 : PAL.night2).fillTriangle(mx, base, pk, ph, mx + MW, base); g.fillStyle(far ? PAL.gray0 : PAL.night3).fillTriangle(mx, base, pk, ph, pk, base);
          g.fillStyle(PAL.white).fillTriangle(pk, ph, pk - 16, ph + 22, pk + 16, ph + 22); g.fillStyle(PAL.gray2).fillTriangle(pk, ph, pk, ph + 22, pk + 16, ph + 22); } }
      g.fillStyle(PAL.grass0).fillRect(0, groundY - 46, W, 46); for (let x = 0; x < W; x += 6) g.fillStyle(PAL.grass1).fillRect(((x - dist * 0.6) % W + W) % W, groundY - 46, 3, 2);   // the meadow behind the trail
      g.fillStyle(PAL.ink).fillRect(0, groundY - 1, W, 2); g.fillStyle(PAL.earth2).fillRect(0, groundY + 1, W, 22); g.fillStyle(PAL.earth3).fillRect(0, groundY + 1, W, 2); g.fillStyle(PAL.earth1).fillRect(0, groundY + 21, W, 2);
      for (let i = 0; i < 14; i++) { const px = ((i * 53 - dist) % W + W) % W; g.fillStyle(PAL.earth1).fillRect(px, groundY + 8 + (i * 7) % 10, 4, 2); g.fillStyle(PAL.earth3).fillRect(px, groundY + 7 + (i * 7) % 10, 2, 1); }
      g.fillStyle(PAL.grass0).fillRect(0, groundY + 23, W, 170 - 23); for (let i = 0; i < 30; i++) { const px = ((i * 29 - dist) % W + W) % W; g.fillStyle(PAL.grass1).fillRect(px, groundY + 30 + (i * 13) % 100, 2, 4); }
      for (const o of obs) { o.x -= spd * dt; const top = o.high ? groundY - 70 : groundY - o.h; const oh = o.high ? 10 : o.h; g.fillStyle(PAL.ink).fillRect(o.x - 1, top - 1, o.w + 2, oh + 2); g.fillStyle(o.hit ? PAL.red : o.high ? PAL.earth1 : PAL.gray1).fillRect(o.x, top, o.w, oh); g.fillStyle(o.hit ? PAL.pink : o.high ? PAL.earth2 : PAL.gray2).fillRect(o.x, top, o.w, 2).fillRect(o.x, top, 2, oh); g.fillStyle(o.high ? PAL.earth0 : PAL.gray0).fillRect(o.x + 2, top + oh - 2, o.w - 2, 2);
        if (o.high) { g.fillStyle(PAL.ink).fillRect(o.x + o.w - 2, 26, 4, top - 26); g.fillStyle(PAL.earth1).fillRect(o.x + o.w - 1, 26, 2, top - 26); for (const lx of [4, 16, 28]) { g.fillStyle(PAL.ink).fillRect(o.x + lx - 1, top - 7, 10, 8); g.fillStyle(PAL.grass1).fillRect(o.x + lx, top - 6, 8, 6); g.fillStyle(PAL.grass2).fillRect(o.x + lx, top - 6, 4, 2); } }
        // the boxes match the art: standing the head top is 80 px up, ducking it drops to 40 px (the branch underside sits 60 px up, so standing = hit, ducked = a 20 px miss)
        const athTop = this.y - 80 + (this.ducking ? 40 : 0), athBottom = this.y; const overlap = o.x < 92 && o.x + o.w > 68;
        if (!o.hit && !o.passed && overlap) { const collide = o.high ? athTop < groundY - 60 : athBottom > top + 4; if (collide) { o.hit = true; this.hits++; this.ctx.frame.shake(120, 0.005); this.pop(80, 380, o.high ? 'BRANCH' : 'ROCK', PAL.red); } }
        if (!o.passed && o.x + o.w < 68) { o.passed = true; if (!o.hit) this.cleared++; } }
      if (this.downAt >= 0 && this.ducking) { g.fillStyle(PAL.ink).fillRect(59, groundY + 13, 42, 6); g.fillStyle(PAL.neon).fillRect(60, groundY + 14, 40, 4); }   // duck indicator under the runner
      this.ctx.frame.setProgress(`${this.cleared} clear · ${this.hits} hit`); if (this.t >= this.durationSec) this.finish(this.scoreNow()); });
  }
  protected scoreNow() { return clamp((this.cleared - this.hits) / Math.max(6, this.cleared + this.hits), 0, 1); }
}
