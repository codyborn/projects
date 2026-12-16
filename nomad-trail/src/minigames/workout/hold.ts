// Hold / release / reaction micro-games.
import { PAL } from '../../core/palette';
import { W, H, clamp } from '../_shared';
import { spr } from './art';
import { Micro } from './micro';
import { META } from './pools';

/** PLANK, seen from above: head at the top, straight body, forearms and hands out front, feet at the bottom, on a mat. Hold a finger down;
 *  the balance wobble tilts the body left/right; micro-drag left/right to keep it (and the bar marker) in the band. */
export class Plank extends Micro {
  readonly id = 'plank'; readonly word = META.plank.word; readonly instr = META.plank.instr; readonly durationSec = META.plank.durationSec;
  private holding = false; private px = 0; private m = 0; private v = 0; private inBand = 0; private total = 0; private meter = 1;
  protected begin() {
    const cx = W / 2, cy = 380; const band = 0.16 * this.ctx.window + 0.06; this.ctx.frame.setHint('HOLD · drag left/right');
    const map = { o: PAL.earth3, h: PAL.earth0, s: PAL.sun0, p: PAL.night3, k: PAL.ink };
    const key = spr(this.ctx.scene, 'ath_plank_top', [
      '.oo......oo.', '.oo......oo.', '.ss.hhhh.ss.', '.ss.hhhhhhss.'.slice(0, 12), '.sshhhhhhss.', '.sshhhhhhss.', '.ss.hhhh.ss.', '.sssssssss..', '..ssssssss..', '..ssssssss..', '..ssssssss..', '..ssssssss..', '..ssssssss..',
      '...pppppp...', '...pppppp...', '...pp..pp...', '...pp..pp...', '...pp..pp...', '...pp..pp...', '...oo..oo...', '...kk..kk...', '...kk..kk...'], { ...map, k: PAL.sky1 }, 4, { shade: true });
    this.ctx.athlete.at(cx, cy).show(true); this.ctx.athlete.sprite.setTexture(key);
    this.on('pointerdown', (p: any) => { this.holding = true; this.px = p.x; }); this.on('pointerup', () => { this.holding = false; });
    this.on('pointermove', (p: any) => { if (!this.holding) return; const dx = p.x - this.px; this.px = p.x; this.m = clamp(this.m + dx / 180, -1, 1); });
    this.key('keydown-SPACE', () => { this.holding = true; }); this.key('keyup-SPACE', () => { this.holding = false; }); this.key('keydown-LEFT', () => { this.m -= 0.12; }); this.key('keydown-RIGHT', () => { this.m += 0.12; });
    this.loop(dt => { this.total += dt; const wob = 0.6 + this.t * 0.35 * this.ctx.speed; this.v += (Math.sin(this.t * 3.1) * 0.9 + Math.sin(this.t * 7.3) * 0.5) * wob * dt; this.v *= 0.96; this.m = clamp(this.m + this.v * dt * 2, -1, 1);
      const ok = this.holding && Math.abs(this.m) < band; if (ok) this.inBand += dt; else this.meter = clamp(this.meter - dt * 0.35, 0, 1);
      this.g.clear(); this.g.fillStyle(PAL.night2).fillRect(0, 26, W, 614); this.g.fillStyle(PAL.night1).fillRect(0, 26, W, 614);   // the floor, looking down
      for (let i = 0; i < 12; i++) this.g.fillStyle(PAL.night2, 0.6).fillRect(0, 40 + i * 50, W, 2);                                       // floorboards
      this.g.fillStyle(PAL.ink).fillRoundedRect(cx - 52, cy - 82, 104, 168, 10); this.g.fillStyle(PAL.dusk1).fillRoundedRect(cx - 48, cy - 78, 96, 160, 8); this.g.fillStyle(PAL.dusk2, 0.5).fillRoundedRect(cx - 40, cy - 70, 80, 144, 6);   // the mat
      this.g.fillStyle(PAL.ink, 0.35).fillEllipse(cx + this.m * 6, cy + 4, 60, 96);                                                          // body shadow on the mat
      this.g.fillStyle(PAL.ink).fillRect(40, 240, W - 80, 14); this.g.fillStyle(PAL.grass1, 0.6).fillRect(cx - band * (W / 2 - 40), 240, band * (W - 80), 14); this.g.fillStyle(ok ? PAL.neon : PAL.red).fillRect(cx + this.m * (W / 2 - 40) - 3, 234, 6, 26);   // balance readout
      this.g.fillStyle(PAL.ink).fillRect(40, 560, W - 80, 10); this.g.fillStyle(this.meter > 0.4 ? PAL.sun2 : PAL.red).fillRect(40, 560, (W - 80) * this.meter, 10);   // plank meter
      this.ctx.athlete.sprite.setAngle(this.m * 14).setPosition(cx + this.m * 4, cy); this.ctx.frame.setProgress(this.holding ? `${Math.round(this.inBand * 10) / 10}s` : 'HOLD');
      if (this.meter <= 0) this.finish(this.scoreNow()); });
  }
  protected scoreNow() { return clamp(this.inBand / (this.durationSec * 0.75), 0, 1) * (0.5 + 0.5 * this.meter); }
  destroy() { this.ctx.athlete.sprite.setAngle(0); this.ctx.athlete.pose(0); super.destroy(); }
}

/** SQUAT DEPTH: hold to lower; release inside the green depth band. 4 reps, band narrows. */
export class Squat extends Micro {
  readonly id = 'squat'; readonly word = META.squat.word; readonly instr = META.squat.instr; readonly durationSec = META.squat.durationSec;
  private depth = 0; private holding = false; private reps = 0; private need = 4; private scores: number[] = []; private bandW = 0.22;
  protected begin() {
    const cx = W / 2; this.ctx.athlete.at(cx, 330).pose(0).show(true); this.bandW = 0.2 * this.ctx.window + 0.08; const bandC = 0.7; this.ctx.frame.setHint('HOLD · let go in the green');
    const release = () => { if (!this.holding) return; this.holding = false; const err = Math.abs(this.depth - bandC); const ok = err < this.bandW / 2; this.scores.push(ok ? clamp(1 - err / (this.bandW / 2), 0.5, 1) : 0);
      this.pop(cx, 220, ok ? (err < this.bandW / 6 ? 'DEEP' : 'GOOD') : this.depth < bandC ? 'SHALLOW' : 'TOO DEEP', ok ? PAL.neon : PAL.red); this.reps++; this.bandW *= 0.8; this.ctx.frame.setProgress(`${this.scores.filter(s => s > 0).length}/${this.need}`);
      if (this.reps >= this.need) this.after(400, () => this.finish(this.scoreNow())); };
    this.onHold(() => { if (this.reps < this.need) this.holding = true; }, release);
    this.loop(dt => { this.depth = clamp(this.depth + (this.holding ? 1.1 * this.ctx.speed : -2.5) * dt, 0, 1); if (this.holding && this.depth >= 1) { release(); }
      this.ctx.athlete.pose(this.depth > 0.5 ? 1 : 0); this.ctx.athlete.sprite.y = 330 + this.depth * 30;
      this.g.clear(); this.backdrop(380, 400); const x0 = 40, w = W - 80; this.g.fillStyle(PAL.ink).fillRect(x0, 200, w, 16); this.g.fillStyle(PAL.grass1, 0.7).fillRect(x0 + (bandC - this.bandW / 2) * w, 200, this.bandW * w, 16); this.g.fillStyle(PAL.sun2).fillRect(x0 + this.depth * w - 3, 194, 6, 28); });
  }
  protected scoreNow() { return this.scores.length ? this.scores.reduce((a, b) => a + b, 0) / this.need : 0; }
}

/** STRETCH: drag a slider end to end smoothly; exceeding the speed limit turns the speedometer red and fails the pass. */
export class Stretch extends Micro {
  readonly id = 'stretch'; readonly word = META.stretch.word; readonly instr = META.stretch.instr; readonly durationSec = META.stretch.durationSec;
  private pos = 0; private last = 0; private jerks = 0; private passes = 0; private need = 2; private dir = 1; private speed = 0; private holding = false;
  /** harness: where the slider is and which way the pass goes */
  hint() { return { pos: this.pos, dir: this.dir, passes: this.passes, jerks: this.jerks, holding: this.holding }; }
  press(x: number) { this.holding = true; this.last = x; }
  release() { this.holding = false; }
  move(x: number) {
    if (!this.holding) return; const dx = x - this.last; this.last = x; this.speed = Math.abs(dx) / 0.016;
    if (this.speed > this.limit) { this.jerks++; this.pop(W / 2, 200, 'TOO FAST', PAL.red); this.ctx.frame.shake(100, 0.004); this.pos = clamp(this.pos - this.dir * 0.2, 0, 1); return; }   // a jerk costs 20% of the pass, not the whole slider
    this.pos = clamp(this.pos + dx / (W - 80), 0, 1);
    if ((this.dir > 0 && this.pos >= 1) || (this.dir < 0 && this.pos <= 0)) { this.passes++; this.dir *= -1; this.pop(W / 2, 200, 'AHH'); this.ctx.frame.setProgress(`${this.passes}/${this.need}`); if (this.passes >= this.need) this.after(300, () => this.finish(this.scoreNow())); }
  }
  private limit = 260;   /* px a second before it counts as a jerk: 160 tripped on an ordinary drag */
  protected begin() {
    const y = 250; this.ctx.athlete.at(W / 2, 380).pose(3).show(true); this.limit = 260 * (0.75 + 0.25 * this.ctx.window) * (1 / this.ctx.speed); this.ctx.frame.setHint('DRAG slowly · lifting pauses');
    this.on('pointerdown', (p: any) => this.press(p.x)); this.on('pointerup', () => this.release()); this.on('pointermove', (p: any) => this.move(p.x));
    this.key('keydown-RIGHT', () => { this.pos = clamp(this.pos + 0.08, 0, 1); }); this.key('keydown-LEFT', () => { this.pos = clamp(this.pos - 0.08, 0, 1); });
    this.loop(dt => { this.speed *= 0.8;
      // lifting the finger does NOT reset the stretch: the slider slips back toward the start of this pass at 25%/s until you press again
      if (!this.holding && this.passes < this.need) { const start = this.dir > 0 ? 0 : 1; this.pos = start + (this.pos - start) * Math.max(0, 1 - 0.15 * dt); }
      this.g.clear(); this.backdrop(430, 450); const x0 = 40, w = W - 80; this.g.fillStyle(PAL.ink).fillRect(x0, y, w, 12); this.g.fillStyle(this.holding ? PAL.sea2 : PAL.sea1).fillRect(x0, y, this.pos * w, 12); this.g.fillStyle(PAL.white).fillRect(x0 + this.pos * w - 5, y - 6, 10, 24);
      this.g.fillStyle(PAL.gray2).fillTriangle(this.dir > 0 ? W - 30 : 30, y + 6, this.dir > 0 ? W - 44 : 44, y - 2, this.dir > 0 ? W - 44 : 44, y + 14);
      const f = clamp(this.speed / this.limit, 0, 1); this.g.fillStyle(PAL.ink).fillRect(x0, 300, w, 8); this.g.fillStyle(f > 0.85 ? PAL.red : f > 0.6 ? PAL.sun1 : PAL.neon).fillRect(x0, 300, w * f, 8); this.ctx.athlete.sprite.scaleX = 1 + this.pos * 0.25;
      if (!this.holding) this.ctx.frame.setProgress(`${this.passes}/${this.need} · paused`); else this.ctx.frame.setProgress(`${this.passes}/${this.need}`); });
  }
  protected scoreNow() { return clamp(this.passes / this.need - this.jerks * 0.15, 0, 1); }
  destroy() { this.ctx.athlete.sprite.scaleX = 1; super.destroy(); }
}

/** BALANCE BOARD: a ball on a board; hold left/right to counter gusts shown as streaks. Stay centred. */
export class BalanceBoard extends Micro {
  readonly id = 'balance'; readonly word = META.balance.word; readonly instr = META.balance.instr; readonly durationSec = META.balance.durationSec;
  private x = 0; private v = 0; private gust = 0; private gustT = 0; private nextG = 0.6; private off = 0; private total = 0; private hL = false; private hR = false;
  protected begin() {
    this.ctx.frame.setHint('HOLD left/right vs gusts');
    const cx = W / 2, cy = 330; this.ctx.athlete.at(cx, cy + 4).pose(0).show(true);   /* feet on the board top (y 370) */
    this.on('pointerdown', (p: any) => { this.hL = p.x < W / 2; this.hR = !this.hL; }); this.on('pointermove', (p: any) => { if (p.isDown) { this.hL = p.x < W / 2; this.hR = !this.hL; } }); this.on('pointerup', () => { this.hL = this.hR = false; });
    this.key('keydown-LEFT', () => { this.hL = true; }); this.key('keyup-LEFT', () => { this.hL = false; }); this.key('keydown-RIGHT', () => { this.hR = true; }); this.key('keyup-RIGHT', () => { this.hR = false; });
    this.loop(dt => { this.total += dt; if (this.t > this.nextG) { this.gust = (this.ctx.rng() < 0.5 ? -1 : 1) * (115 + this.ctx.rng() * 115) * this.ctx.speed; this.gustT = 0.45 + this.ctx.rng() * 0.45; this.nextG = this.t + 0.95 + this.ctx.rng() * 0.85;   /* harder gusts, closer together */ }
      if (this.gustT > 0) this.gustT -= dt; const wind = this.gustT > 0 ? this.gust : 0; const lean = (this.hL ? -1 : 0) + (this.hR ? 1 : 0); this.v += (wind + lean * 190 + this.x * 1.6) * dt; this.v *= 0.94; this.x = clamp(this.x + this.v * dt, -110, 110);
      const okB = Math.abs(this.x) < 34;   /* round 103: 46 px of 220 was most of the board; 34 still forgives a gust but asks you to work */ if (!okB) this.off += dt; if (Math.abs(this.x) >= 110) { this.finish(this.scoreNow() * 0.5); return; }
      this.g.clear(); this.backdrop(400, 420); const g = this.g, rx = cx + this.x * 0.5, tip = Math.round(this.x * 0.06);
      /* a bongo board: the roller under it slides with the lean (green steady, red off-centre), the plank tips a little toward the lean */
      g.fillStyle(PAL.ink).fillCircle(rx, cy + 59, 13); g.fillStyle(okB ? PAL.grass1 : PAL.dusk2).fillCircle(rx, cy + 59, 11); g.fillStyle(okB ? PAL.neon : PAL.red).fillCircle(rx - 2, cy + 57, 8); g.fillStyle(PAL.white).fillRect(rx - 6, cy + 52, 3, 3);
      for (let k = 0; k < 20; k++) { const bx = cx - 100 + k * 10, by = cy + 40 + Math.round(((k - 9.5) / 9.5) * tip); g.fillStyle(PAL.ink).fillRect(bx, by - 1, 10, 10); g.fillStyle(PAL.earth2).fillRect(bx, by, 10, 7); g.fillStyle(PAL.earth3).fillRect(bx, by, 10, 2); g.fillStyle(PAL.earth1).fillRect(bx, by + 6, 10, 1); }
      g.fillStyle(PAL.ink).fillRect(cx - 104, cy + 39 - tip, 6, 12).fillRect(cx + 98, cy + 39 + tip, 6, 12);   // the end stops
      this.ctx.athlete.at(cx + this.x, cy + 4 + Math.round((this.x / 100) * tip)); this.ctx.athlete.sprite.angle = this.x * 0.15;
      if (this.gustT > 0) { this.g.lineStyle(1, PAL.sky3, 0.8); for (let k = 0; k < 7; k++) { const yy = 60 + ((k * 61 + this.t * 300) % 500); const xx = ((k * 97 + this.t * 600 * Math.sign(wind)) % W + W) % W; this.g.lineBetween(xx, yy, xx + 24 * Math.sign(wind), yy); } }
      this.ctx.frame.setProgress(okB ? 'STEADY' : 'LEAN!'); });
  }
  protected scoreNow() { return clamp(1 - this.off / Math.max(0.5, this.total) * 1.15, 0, 1) * clamp(this.total / (this.durationSec * 0.7), 0, 1); }
  destroy() { this.ctx.athlete.sprite.angle = 0; super.destroy(); }
}

/** SPRINT & STOP: mash-tap to run; when the whistle flashes, stop tapping within 250 ms. 2 to 3 rounds. */
export class SprintStop extends Micro {
  readonly id = 'sprint'; readonly word = META.sprint.word; readonly instr = META.sprint.instr; readonly durationSec = META.sprint.durationSec;
  private round = 0; private rounds = 3; private taps = 0; private state: 'run' | 'stop' | 'gap' = 'gap'; private stopAt = 0; private results: number[] = []; private runFor = 0; private dist = 0;
  protected begin() {
    const cx = W / 2; this.ctx.athlete.at(cx, 330).pose(0).show(true); const react = 0.25 * (0.7 + 0.3 * this.ctx.window) * (1 / this.ctx.speed) + 0.05;
    const next = () => { if (this.round >= this.rounds) { this.finish(this.scoreNow()); return; } this.round++; this.taps = 0; this.state = 'run'; this.runFor = 1.2 + this.ctx.rng() * 1.3; this.stopAt = this.t + this.runFor; };
    this.onTap(() => { if (this.state === 'run') { this.taps++; this.dist += 6; this.ctx.athlete.pose(this.taps % 2 ? 3 : 0); } else if (this.state === 'stop') { const late = this.t - this.stopAt; if (late > react) { this.results.push(0); this.pop(cx, 250, 'FALSE START', PAL.red); this.ctx.frame.shake(120, 0.005); this.state = 'gap'; this.after(500, next); } } });
    this.after(300, next);
    this.loop(dt => { void dt; if (this.state === 'run' && this.t >= this.stopAt) { this.state = 'stop'; this.after(react * 1000 + 350, () => { if (this.state === 'stop') { const pace = clamp(this.taps / (this.runFor * 6), 0, 1); this.results.push(0.5 + 0.5 * pace); this.pop(cx, 250, pace > 0.8 ? 'FAST + STOPPED' : 'STOPPED'); this.state = 'gap'; this.after(450, next); } }); }
      this.g.clear(); this.backdrop(380, 400); const g = this.g, stop = this.state === 'stop', run = this.state === 'run';
      for (let i = 0; i < 8; i++) { const bx = 52 + ((i * 36 - this.dist * 4) % 256 + 256) % 256; if (bx < W - 60) g.fillStyle(PAL.dusk2).fillRect(bx, 392, 8, 2); }   // belt stripes
      g.fillStyle(PAL.ink).fillRect(cx - 28, 92, 56, 108); g.fillStyle(PAL.gray0).fillRect(cx - 26, 94, 52, 104); g.fillStyle(PAL.gray1).fillRect(cx - 26, 94, 52, 2).fillRect(cx - 26, 94, 2, 104); g.fillStyle(PAL.ink).fillRect(cx - 2, 200, 4, 16);   // the stop light
      for (const [ly, on, c, c2] of [[122, stop, PAL.red, PAL.pink], [170, run, PAL.grass1, PAL.neon]] as const) { g.fillStyle(PAL.ink).fillCircle(cx, ly, 19); g.fillStyle(on ? c : PAL.night1).fillCircle(cx, ly, 17); if (on) { g.fillStyle(c2).fillCircle(cx - 3, ly - 3, 10); g.fillStyle(PAL.white).fillRect(cx - 9, ly - 10, 4, 4); } }
      if (stop) { g.fillStyle(PAL.red).fillRect(0, 62, W, 6).fillRect(0, H - 6, W, 6).fillRect(0, 62, 6, H - 62).fillRect(W - 6, 62, 6, H - 62); }   // a red frame under the HUD plates
      this.ctx.frame.setProgress(this.state === 'run' ? `RUN ${this.round}/${this.rounds}` : this.state === 'stop' ? 'STOP!' : ''); });
  }
  protected scoreNow() { return this.results.length ? this.results.reduce((a, b) => a + b, 0) / this.rounds : 0; }
}
