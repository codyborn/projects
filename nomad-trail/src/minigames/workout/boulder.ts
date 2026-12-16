// BOULDER BETA: memorise the lit sequence of holds, then reproduce it while your grip drains. Plus a dyno catch.
import { PAL } from '../../core/palette';
import { W, clamp } from '../_shared';
import { Micro } from './micro';
import { gymWallTex } from './art';
import { META } from './pools';

export class BoulderBeta extends Micro {
  readonly id = 'boulderbeta'; readonly word = META.boulderbeta.word; readonly instr = META.boulderbeta.instr; readonly durationSec = META.boulderbeta.durationSec;
  private holds: { x: number; y: number }[] = []; private seq: number[] = []; private showing = true; private showIdx = -1; private input: number[] = []; private grip = 1; private rounds = 0; private need = 4;   /* four problems, not two: it was over before it started */ private correct = 0; private dyno = false; private ph = 0; private caught = false;
  protected begin() {
    const cols = [70, 140, 210, 280], rows = [140, 230, 320, 410]; this.holds = []; for (const y of rows) for (const x of cols) this.holds.push({ x: x + (this.ctx.rng() * 20 - 10), y });
    this.ctx.athlete.show(true).pose(2); this.add(this.ctx.scene.add.image(W / 2, 320, gymWallTex(this.ctx.scene)).setDepth(1));
    const startRound = () => { const len = 3 + this.rounds; this.seq = []; while (this.seq.length < len) { const k = Math.floor(this.ctx.rng() * this.holds.length); if (!this.seq.includes(k)) this.seq.push(k); } this.input = []; this.showing = true; this.showIdx = -1; let k = 0;
      const show = () => { this.showIdx = k; k++; if (k <= this.seq.length) this.after(520 / this.ctx.speed, show); else this.after(300, () => { this.showing = false; this.showIdx = -1; this.grip = 1; }); }; this.after(300, show); };
    const tapHold = (i: number) => { if (this.showing || this.dyno) return; this.input.push(i); const pos = this.input.length - 1; if (this.seq[pos] !== i) { this.pop(this.holds[i].x, this.holds[i].y - 30, 'WRONG', PAL.red); this.ctx.frame.shake(120, 0.005); this.rounds++; this.ctx.frame.setProgress(`${this.correct}/${this.need}`); if (this.rounds >= this.need) this.after(300, () => this.finish(this.scoreNow())); else startRound(); return; }
      this.ctx.athlete.at(this.holds[i].x, this.holds[i].y + 40); this.pop(this.holds[i].x, this.holds[i].y - 30, 'OK');
      if (this.input.length === this.seq.length) { this.correct++; this.rounds++; this.ctx.frame.setProgress(`${this.correct}/${this.need}`); if (this.rounds >= this.need) this.after(400, () => this.finish(this.scoreNow())); else startRound(); } };   /* no dyno finale: this is the memory problem, start to finish */
    this.on('pointerdown', (p: any) => { if (this.dyno) { if (this.caught) return; this.caught = true; const up = Math.sin(this.ph); const ok = up > 1 - (0.3 * this.ctx.window + 0.1); this.pop(W / 2, 100, ok ? 'DYNO!' : 'SLIP', ok ? PAL.neon : PAL.red); if (ok) this.correct += 0.5; this.after(400, () => this.finish(this.scoreNow())); return; }
      let best = -1, bd = 1e9; this.holds.forEach((h, i) => { const d = (h.x - p.x) ** 2 + (h.y - p.y) ** 2; if (d < bd) { bd = d; best = i; } }); if (bd < 40 * 40) tapHold(best); });
    startRound();
    this.loop(dt => { if (!this.showing && !this.dyno) { this.grip -= dt * (0.13 + 0.035 * this.rounds) * this.ctx.speed;   /* the old ramp made the fourth problem unplayable */ if (this.grip <= 0) { this.pop(W / 2, 480, 'PUMPED OUT', PAL.red); this.rounds++; if (this.rounds >= this.need) { this.after(300, () => this.finish(this.scoreNow())); return; } startRound(); } }
      if (this.dyno) this.ph += 2.6 * this.ctx.speed * dt;
      this.g.clear();
      this.holds.forEach((h, i) => { const lit = this.showing && this.seq[this.showIdx] === i; const done = !this.showing && this.input.includes(i); this.drawHold(h.x, h.y, i % 4, lit ? PAL.sun2 : done ? PAL.grass1 : PAL.night3, lit ? PAL.sun1 : done ? PAL.grass0 : PAL.night2); });
      this.g.fillStyle(PAL.ink).fillRect(38, 498, W - 76, 14); this.g.fillStyle(PAL.night1).fillRect(40, 500, W - 80, 10); this.g.fillStyle(this.grip > 0.3 ? PAL.neon : PAL.red).fillRect(40, 500, (W - 80) * clamp(this.grip, 0, 1), 10); this.g.fillStyle(PAL.white, 0.5).fillRect(40, 500, (W - 80) * clamp(this.grip, 0, 1), 2);   // the grip bar
      if (this.dyno) { const s = Math.sin(this.ph); this.g.fillStyle(PAL.sun2).fillRect(W / 2 - 16, 60, 32, 10); this.ctx.athlete.at(W / 2 + Math.cos(this.ph) * 50, 200 - Math.max(0, s) * 90); this.g.fillStyle(s > 0.7 ? PAL.neon : PAL.gray2, 0.3).fillRect(W / 2 - 60, 100, 120, 8); }
      this.ctx.frame.setTimer(this.showing ? 'WATCH' : this.dyno ? 'TAP AT THE TOP' : 'YOUR TURN'); });
  }
  /** Climbing holds in one dark tone so the lit one pops: 0 jug (fat blob with a lip), 1 crimp (thin edge), 2 sloper (half dome), 3 pinch (tall lump). Shaded underside, a bolt dot. */
  private drawHold(x: number, y: number, kind: number, body: number, shade: number) {
    const g = this.g; g.fillStyle(PAL.ink, 0.35).fillEllipse(x + 4, y + 6, kind === 3 ? 22 : 40, kind === 3 ? 34 : 24); g.fillStyle(PAL.ink);   /* a drop shadow on the wall, light from the top-left */
    if (kind === 0) { g.fillEllipse(x, y, 40, 28); g.fillStyle(body).fillEllipse(x, y - 1, 36, 24); g.fillStyle(shade).fillEllipse(x + 2, y + 5, 28, 10); g.fillStyle(body).fillEllipse(x - 4, y - 5, 18, 8); }
    else if (kind === 1) { g.fillRect(x - 18, y - 6, 36, 12); g.fillStyle(body).fillRect(x - 16, y - 4, 32, 8); g.fillStyle(shade).fillRect(x - 16, y + 1, 32, 3); g.fillStyle(body).fillRect(x - 12, y - 4, 20, 2); }
    else if (kind === 2) { g.fillEllipse(x, y + 4, 42, 24); g.fillRect(x - 21, y + 4, 42, 8); g.fillStyle(body).fillEllipse(x, y + 4, 38, 20); g.fillRect(x - 19, y + 4, 38, 6); g.fillStyle(shade).fillRect(x - 19, y + 7, 38, 3); g.fillStyle(body).fillEllipse(x - 5, y - 1, 16, 6); }
    else { g.fillEllipse(x, y, 22, 34); g.fillStyle(body).fillEllipse(x, y, 18, 30); g.fillStyle(shade).fillEllipse(x + 2, y + 8, 12, 12); g.fillStyle(body).fillEllipse(x - 3, y - 8, 8, 10); }
    g.fillStyle(PAL.white, 0.55).fillRect(x - (kind === 3 ? 5 : 10), y - (kind === 3 ? 12 : 6), kind === 1 ? 10 : 4, 2);   // a glint on the lit edge
    g.fillStyle(PAL.ink).fillCircle(x, y + (kind === 2 ? 4 : 0), 3); g.fillStyle(PAL.gray2).fillCircle(x, y + (kind === 2 ? 4 : 0), 2);   // the bolt
  }
  protected scoreNow() { return clamp(this.correct / (this.need + 0.5), 0, 1); }
}
