import Phaser from 'phaser';
import { Audio } from '../../audio/synth';
// Gesture micro-games: swipes, chains, rhythm, pose matching.
import { PAL } from '../../core/palette';
import { W, clamp } from '../_shared';
import { spr, seaTex, swimTex } from './art';
import { Micro } from './micro';
import { META } from './pools';

/** CURLS: an arrow appears on the left or right; swipe UP on that side before it fades. Sequences get faster. */
export class Curls extends Micro {
  readonly id = 'curls'; readonly word = META.curls.word; readonly instr = META.curls.instr; readonly durationSec = META.curls.durationSec;
  private side: -1 | 1 | 0 = 0; private life = 0; private need = 6; private hits = 0; private misses = 0; private ttl = 1.2;
  protected begin() {
    const cx = W / 2; this.ctx.athlete.at(cx, 330).pose(0).show(true); this.ttl = (1.25 * this.ctx.window + 0.45) / this.ctx.speed;
    const spawn = () => { this.side = this.ctx.rng() < 0.5 ? -1 : 1; this.life = this.ttl; };
    const resolve = (ok: boolean) => { Audio.playSfx(ok ? 'blip' : 'cancel', 60); if (ok) { this.hits++; this.pop(cx + this.side * 90, 250, 'CURL'); this.ctx.athlete.pose(2); } else { this.misses++; this.pop(cx, 250, 'MISS', PAL.red); this.ctx.frame.shake(100, 0.004); }
      this.side = 0; this.ttl *= 0.9; this.ctx.frame.setProgress(`${this.hits}/${this.need}`); if (this.hits + this.misses >= this.need) this.after(300, () => this.finish(this.scoreNow())); else this.after(280, () => { this.ctx.athlete.pose(0); spawn(); }); };
    this.onSwipe((dir, p) => { if (this.side === 0 || dir !== 'up') return; const s = p.x < W / 2 ? -1 : 1; resolve(s === this.side); });
    this.key('keydown-LEFT', () => { if (this.side) resolve(this.side === -1); }); this.key('keydown-RIGHT', () => { if (this.side) resolve(this.side === 1); });
    this.after(300, spawn);
    this.loop(dt => { if (this.side) { this.life -= dt; if (this.life <= 0) resolve(false); }
      this.g.clear(); this.backdrop(380, 400); this.g.lineStyle(1, PAL.night3).lineBetween(cx, 40, cx, 620);
      if (this.side) { const a = clamp(this.life / this.ttl, 0, 1); const x = cx + this.side * 90; this.g.fillStyle(PAL.sun2, a).fillTriangle(x, 200, x - 26, 240, x + 26, 240); this.g.fillStyle(PAL.sun2, a).fillRect(x - 8, 240, 16, 30); this.g.fillStyle(PAL.ink).fillRect(x - 30, 285, 60, 4); this.g.fillStyle(PAL.neon).fillRect(x - 30, 285, 60 * a, 4); } });
  }
  protected scoreNow() { return clamp(this.hits / this.need, 0, 1); }
}

/** BURPEES: five repeats of DROP (swipe down) -> PLANK (hold 0.6 s) -> JUMP (swipe up); each phase is cued by the big card and the HUD hint line.
 *  Score = clean phases / 15. The athlete strikes each phase's pose. */
export class Burpee extends Micro {
  readonly id = 'burpee'; readonly word = META.burpee.word; readonly instr = META.burpee.instr; readonly durationSec = META.burpee.durationSec;
  private chain: ('down' | 'hold' | 'up')[] = []; private i = 0; private life = 0; private ttl = 1.0; private hits = 0; private holdT = 0; private holding = false; private consumed = false;
  private downAt = 0; private downX = 0; private downY = 0;
  /** harness: what to do now */
  hint() { return { i: this.i, move: this.chain[this.i], life: this.life, hits: this.hits, done: this.i >= this.chain.length, rep: Math.floor(this.i / 3) + 1 }; }
  press(x: number, y: number) { this.downAt = this.t; this.downX = x; this.downY = y; this.holding = true; this.consumed = false; this.holdT = 0; }
  release(x: number, y: number) {
    if (!this.holding) return; this.holding = false; const dx = x - this.downX, dy = y - this.downY;
    if (this.i >= this.chain.length || this.consumed) return; const cur = this.chain[this.i];
    if (Math.abs(dy) > 22 && Math.abs(dy) > Math.abs(dx)) this.step(cur === (dy < 0 ? 'up' : 'down'));
    else this.step(false);   // a tap, a long press, or a plank let go too early: not the cued move
  }
  private cue() { const cur = this.chain[this.i]; const poses: Record<string, 0 | 1 | 2 | 3> = { down: 1, hold: 3, up: 2 }; if (cur) { this.ctx.athlete.pose(poses[cur]); const rep = this.hint().rep; this.ctx.frame.setHint(cur === 'down' ? `${rep}/5 DROP: swipe DOWN` : cur === 'hold' ? `${rep}/5 PLANK: hold 0.6 s` : `${rep}/5 JUMP: swipe UP`); } }
  private step(ok: boolean) {
    const cx = W / 2;
    Audio.playSfx(ok ? 'blip' : 'cancel', 60); if (ok) { this.hits++; this.pop(cx, 440, 'YES'); this.ctx.athlete.bump(); } else { this.pop(cx, 440, 'NOPE', PAL.red);   /* under the mat, clear of the cue plate and the timer bar */ this.ctx.frame.shake(100, 0.004); }
    this.i++; this.consumed = true; this.life = this.ttl; this.holdT = 0; this.ctx.frame.setProgress(`${this.hits}/15 clean`);
    if (this.i >= this.chain.length) this.after(300, () => this.finish(this.scoreNow())); else this.cue();
  }
  protected begin() {
    const cx = W / 2; this.chain = Array.from({ length: 5 }, () => ['down', 'hold', 'up'] as const).flat(); this.ttl = (1.0 * (0.8 + 0.2 * this.ctx.window)) / this.ctx.speed;
    this.ctx.athlete.at(cx, 330).pose(1).show(true); this.cue();
    this.on('pointerdown', (p: Phaser.Input.Pointer) => this.press(p.x, p.y)); this.on('pointerup', (p: Phaser.Input.Pointer) => this.release(p.x, p.y));
    this.key('keydown-SPACE', () => this.press(cx, 300)); this.key('keyup-SPACE', () => this.release(cx, 300));
    this.key('keydown-UP', () => { this.press(cx, 300); this.release(cx, 260); }); this.key('keydown-DOWN', () => { this.press(cx, 300); this.release(cx, 340); });
    this.life = this.ttl;
    const icon = (x: number, y: number, kd: string, r: number, col: number) => { this.g.fillStyle(col); if (kd === 'up') this.g.fillTriangle(x, y - r * 0.8, x - r * 0.7, y + r * 0.6, x + r * 0.7, y + r * 0.6); else if (kd === 'down') this.g.fillTriangle(x, y + r * 0.8, x - r * 0.7, y - r * 0.6, x + r * 0.7, y - r * 0.6); else this.g.fillRect(x - r * 0.75, y - r * 0.3, r * 1.5, r * 0.6); };
    const LABEL: Record<string, string> = { down: 'DROP', hold: 'PLANK', up: 'JUMP' };
    this.loop(dt => {
      if (this.i < this.chain.length) { this.life -= dt; const cur = this.chain[this.i];
        if (this.holding && !this.consumed && cur === 'hold') { this.holdT += dt; if (this.holdT >= 0.6) this.step(true); }
        if (this.life <= 0 && this.i < this.chain.length) this.step(false); }
      this.g.clear(); this.backdrop(380, 400);
      const a = clamp(this.life / this.ttl, 0, 1); this.g.fillStyle(PAL.ink).fillRect(60, 256, W - 120, 6); this.g.fillStyle(a > 0.3 ? PAL.neon : PAL.red).fillRect(60, 256, (W - 120) * a, 6);
      this.labels.forEach(l => l.destroy()); this.labels = [];
      if (this.i < this.chain.length) {
        const cur = this.chain[this.i]; this.g.fillStyle(PAL.ink).fillRect(cx - 40, 110, 80, 80); this.g.fillStyle(PAL.sun2).fillRect(cx - 36, 114, 72, 72); icon(cx, 150, cur, 26, PAL.ink);
        this.labels.push(this.label(cx, 216, LABEL[cur], 14, PAL.sun2));
        if (cur === 'hold' && this.holding) { this.g.fillStyle(PAL.neon).fillRect(cx - 36, 186, 72 * clamp(this.holdT / 0.6, 0, 1), 4); }
        const nxt = this.chain[this.i + 1]; if (nxt) { this.g.fillStyle(PAL.night3).fillRect(cx + 78, 128, 44, 44); icon(cx + 100, 150, nxt, 14, PAL.gray2); this.labels.push(this.label(cx + 100, 186, 'next', 8, PAL.gray1)); }
        this.labels.push(this.label(cx - 100, 150, `${Math.floor(this.i / 3) + 1}/5`, 16, PAL.white));
      }
      for (let k = 0; k < this.chain.length; k++) this.g.fillStyle(k < this.i ? PAL.grass1 : k === this.i ? PAL.sun2 : PAL.night3).fillRect(cx - 90 + k * 12 + Math.floor(k / 3) * 4, 470, 9, 8);   // 15 pips in five groups
    });
  }
  private labels: Phaser.GameObjects.Text[] = [];
  protected scoreNow() { return this.chain.length ? this.hits / this.chain.length : 0; }
}

/** SWIM BREATH: alternate LEFT/RIGHT taps in rhythm; when the breath bubble shows, do NOT tap for that beat. */
export class SwimBreath extends Micro {
  readonly id = 'swimbreath'; readonly word = META.swimbreath.word; readonly instr = META.swimbreath.instr; readonly durationSec = META.swimbreath.durationSec;
  private beat = 0; private period = 0.6; private expect: 'L' | 'R' | 'B' = 'L'; private got = false; private good = 0; private bad = 0; private beats = 12; private idx = 0; private drift = 0;
  protected begin() {
    const cx = W / 2; this.ctx.athlete.at(cx, 330).pose(3).show(true); this.add(this.ctx.scene.add.image(W / 2, 320, seaTex(this.ctx.scene)).setDepth(1)); const sw = swimTex(this.ctx.scene); this.ctx.athlete.sprite.setTexture(sw[0]); this.period = 0.62 / this.ctx.speed; const seq: ('L' | 'R' | 'B')[] = []; let s: 'L' | 'R' = 'L'; for (let k = 0; k < this.beats; k++) { if (k > 1 && this.ctx.rng() < 0.25 && seq[k - 1] !== 'B') seq.push('B'); else { seq.push(s); s = s === 'L' ? 'R' : 'L'; } } this.expect = seq[0];
    const tap = (side: 'L' | 'R') => { if (this.idx >= this.beats) return; if (this.expect === 'B') { this.bad++; this.got = true; this.pop(cx, 220, 'GULP', PAL.red); this.ctx.frame.shake(120, 0.005); } else if (!this.got) { this.got = true; if (side === this.expect) { this.good++; this.drift += side === 'L' ? -3 : 3; this.ctx.athlete.sprite.setTexture(sw[side === 'L' ? 0 : 1]).angle = side === 'L' ? -6 : 6; } else { this.bad++; this.pop(cx, 220, 'WRONG ARM', PAL.red); } } };
    this.onTap(p => { if (!p) return; tap(p.x < W / 2 ? 'L' : 'R'); }); this.key('keydown-LEFT', () => tap('L')); this.key('keydown-RIGHT', () => tap('R'));
    this.loop(dt => { this.beat += dt; if (this.beat >= this.period) { this.beat -= this.period; if (this.expect !== 'B' && !this.got) this.bad++; else if (this.expect === 'B' && !this.got) this.good++; this.idx++; this.got = false; this.expect = seq[this.idx] ?? 'L'; this.ctx.frame.setProgress(`${this.idx}/${this.beats}`); if (this.idx >= this.beats) { this.after(200, () => this.finish(this.scoreNow())); return; } }
      this.drift *= 0.97; this.ctx.athlete.at(cx + this.drift, 330);
      this.g.clear(); for (let i = 0; i < 12; i++) this.g.fillStyle(PAL.sea2, 0.35).fillRect((i * 37 + this.t * 80) % W, 60 + ((i * 53) % 520), 20, 2);
      const f = this.beat / this.period; this.g.fillStyle(PAL.ink).fillRect(40, 200, W - 80, 8); this.g.fillStyle(PAL.sea3).fillRect(40, 200, (W - 80) * (1 - f), 8);
      if (this.expect === 'B') { this.g.fillStyle(PAL.sky3, 0.9).fillCircle(cx, 150, 24); this.g.fillStyle(PAL.white).fillCircle(cx - 8, 142, 5); } else { const x = this.expect === 'L' ? cx - 90 : cx + 90; this.g.fillStyle(this.got ? PAL.grass1 : PAL.sun2).fillTriangle(x, 130, x - 22, 170, x + 22, 170); } });
  }
  protected scoreNow() { return clamp((this.good - this.bad * 0.5) / this.beats, 0, 1); }
  destroy() { this.ctx.athlete.sprite.angle = 0; this.ctx.athlete.pose(0); super.destroy(); }
}

/** POSE MATCH: drag up/down to rotate; the figure SNAPS to the nearest of three yoga poses by angle band
 *  (Downward Dog = backslash, Cobra = slash, Warrior II = horizontal). Match the shadow's pose and hold it 0.5 s. */
const POSE_NAMES = ['DOWNWARD DOG', 'COBRA', 'WARRIOR II', 'PLANK'];
export class PoseMatch extends Micro {
  readonly id = 'pose'; readonly word = META.pose.word; readonly instr = META.pose.instr; readonly durationSec = META.pose.durationSec;
  /** the wheel position, 0..3 continuous; the nearest integer is the pose the figure shows */
  pos = 3; private snapped = -1; target = 0; private hold = 0; private matched = 0; private need = 6; private dragging = false;
  /** poses settled on that were not the one asked for, and when the round started: a slow, scattergun run should not score 100 */
  private wrong = 0; private roundAt = 0; private times: number[] = [];
  private figure!: Phaser.GameObjects.Image; private shadow!: Phaser.GameObjects.Image; private nameLbl!: Phaser.GameObjects.Text; private keys: string[] = []; private icons: Phaser.GameObjects.Image[] = [];
  private buildPoses() {
    const sc = this.ctx.scene; const map = { o: PAL.earth3, h: PAL.earth0, s: PAL.sun0, p: PAL.night3, k: PAL.sky1 };
    const P = (rows: string[], key: string) => spr(sc, key, rows, map, 4, { shade: true });
    this.keys = [
      // Downward Dog: hips high on the right, arms down to the left, legs down right (torso reads as a backslash)
      P(['..................pp..', '.................ppp..', '................pppp..', '...............pppp...', '..............spp.pp..', '.............sss..pp..', '............sss...pp..', '...........sss....pp..', '..........sss.....pp..', '.........sss......pp..', '........sss.......pp..', '.......ooo........pp..', '......ooo.........pp..', 'hhhh.oo...........pp..', 'oooooo............pp..', 'oooo..............kkk.'], 'yoga_dog'),
      // Cobra: legs flat along the ground on the left, chest and head rising on the right (a forward slash)
      P(['..................hhhh', '..................oooo', '.................ssooo', '................sss...', '...............sss....', '..............sss.....', '.............ssso.....', '............ssss.o....', '...........ssss...o...', '..........ssss....o...', '.........ssss.....o...', 'pppppppppssss.....o...', 'pppppppppsss......o...', 'kkk.ppppppp.......oo..', '......................', '......................'], 'yoga_cobra'),
      // Warrior II: wide stance, both arms horizontal
      P(['..........hhhh........', '..........oooo........', '..........oooo........', '...........oo.........', 'oooosssssssssssssssoooo', '.....sssssssssssss....', '.......sssssss........', '.......sssssss........', '.......pppppppp.......', '......ppp....ppp......', '.....ppp......ppp.....', '....ppp........ppp....', '...ppp..........ppp...', '..ppp............ppp..', '.ppp..............ppp.', 'kkkk..............kkkk'], 'yoga_warrior'),
      // Plank: head left, a straight horizontal body on straight arms, feet on the mat at the right, low to the ground
      P(['......................', '......................', '......................', '......................', '......................', '......................', '......................', '..hhhh................', '..oooo................', '..oooossssssssssppppp.', '....sssssssssssssspppp', '.....oo..........pp...', '.....oo..........pp...', '.....oo..........pp...', '.....oo..........kkk..', '......................'], 'yoga_plank'),
    ];
  }
  protected begin() {
    this.buildPoses(); const sc = this.ctx.scene; const cx = 120, cy = 330; this.ctx.athlete.show(false);
    // left: the target silhouette and its name; the live figure stands on the mat beside it
    this.shadow = this.add(sc.add.image(cx, cy - 10, this.keys[0]).setDepth(3).setTint(PAL.night3).setAlpha(0.6).setScale(1.15)); (this.shadow as any).tintFill = true;   // a dim single-colour silhouette behind the figure: the shape to fill
    this.figure = this.add(sc.add.image(cx, cy - 10, this.keys[3]).setDepth(5));
    this.nameLbl = this.label(cx, 150, '', 12, PAL.gray2); this.label(W - 58, 150, 'WHEEL', 9, PAL.gray1); this.label(W - 58, 470, 'drag up / down', 8, PAL.gray1);
    // right: the vertical wheel of the four poses, a window in the middle shows the current one
    this.icons = this.keys.map(k => this.add(sc.add.image(W - 58, cy, k).setDepth(6).setScale(0.45)));
    const nextT = () => { let t = Math.floor(this.ctx.rng() * 4); if (t === this.target && this.matched > 0) t = (t + 1) % 4; this.target = t; this.hold = 0; this.roundAt = this.t; this.shadow.setTexture(this.keys[t]); this.nameLbl.setText(POSE_NAMES[t]); };
    let ly = 0; this.on('pointerdown', (p: any) => { ly = p.y; this.dragging = true; }); this.on('pointermove', (p: any) => { if (!p.isDown || !this.dragging) return; this.pos = clamp(this.pos - (p.y - ly) / 70, 0, 3); ly = p.y; }   /* drag down, the strip comes down with the finger */);   // drag down = scroll the strip down = next pose
    this.on('pointerup', () => { this.dragging = false; });
    this.key('keydown-UP', () => { this.pos = clamp(Math.round(this.pos) + 1, 0, 3); }); this.key('keydown-DOWN', () => { this.pos = clamp(Math.round(this.pos) - 1, 0, 3); });
    (this as any).setPose = (i: number) => { this.pos = clamp(i, 0, 3); this.dragging = false; };
    nextT();
    this.loop(dt => {
      if (!this.dragging) { const sn = Math.round(this.pos); this.pos += (sn - this.pos) * Math.min(1, dt * 14); }   // snap with a settle
      const sn = Math.round(this.pos);
      if (sn !== this.snapped) { if (this.snapped >= 0 && sn !== this.target) this.wrong++; this.snapped = sn; this.figure.setTexture(this.keys[sn]); sc.tweens.add({ targets: this.figure, scaleX: { from: 0.85, to: 1 }, scaleY: { from: 1.15, to: 1 }, duration: 120, ease: 'Back.Out' }); }
      const ok = sn === this.target && Math.abs(this.pos - sn) < 0.25;
      if (ok) { this.hold += dt; if (this.hold > 0.5) { this.matched++; this.times.push(this.t - this.roundAt); this.roundAt = this.t; this.pop(cx, 200, 'MATCH'); this.ctx.frame.setProgress(`${this.matched}/${this.need}`); if (this.matched >= this.need) { this.after(250, () => this.finish(this.scoreNow())); return; } nextT(); } } else this.hold = 0;
      this.shadow.setTint(ok ? PAL.grass0 : PAL.night3).setAlpha(ok ? 0.75 : 0.6); (this.shadow as any).tintFill = true;
      this.g.clear(); this.backdrop(390, 410); this.g.fillStyle(PAL.earth0).fillRect(0, 392, W - 110, 4);   // the mat
      // the wheel: a strip with the four icons stacked, scrolled by pos; the middle window is the current pose
      const wx = W - 58, wy = cy, pitch = 58; this.g.fillStyle(PAL.gray0).fillRect(wx - 30, 170, 60, 300); this.g.fillStyle(PAL.ink).fillRect(wx - 30, 170, 60, 2).fillRect(wx - 30, 468, 60, 2);
      this.g.fillStyle(ok ? PAL.grass0 : PAL.night3).fillRect(wx - 30, wy - pitch / 2, 60, pitch); this.g.lineStyle(2, ok ? PAL.neon : PAL.sun2).strokeRect(wx - 29, wy - pitch / 2 + 1, 58, pitch - 2);
      this.icons.forEach((ic, i) => { const y = wy + (i - this.pos) * pitch; const vis = y > 176 && y < 464; ic.setVisible(vis).setPosition(wx, y).setAlpha(i === sn ? 1 : 0.55).setScale(i === sn ? 0.5 : 0.4); });
      this.g.fillStyle(PAL.gray2).fillTriangle(wx, 178, wx - 6, 186, wx + 6, 186).fillTriangle(wx, 462, wx - 6, 454, wx + 6, 454);
      this.g.fillStyle(PAL.ink).fillRect(cx - 40, 480, 80, 6); this.g.fillStyle(PAL.neon).fillRect(cx - 40, 480, 80 * clamp(this.hold / 0.5, 0, 1), 6); });
  }
  /** Getting there eventually is not the same as flowing through it: the share of poses matched, docked for every
   *  pose you stopped on by mistake and for dawdling past about four seconds a pose. */
  protected scoreNow() {
    const got = this.matched / this.need;
    const avg = this.times.length ? this.times.reduce((a, b) => a + b, 0) / this.times.length : this.t;
    const pace = clamp(1 - Math.max(0, avg - 4) / 8, 0.6, 1);
    return clamp(got * pace - this.wrong * 0.04, 0, 1);
  }
  destroy() { this.ctx.athlete.show(true); super.destroy(); }
}
