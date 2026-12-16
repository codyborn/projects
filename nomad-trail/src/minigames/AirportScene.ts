import Phaser from 'phaser';
import { Audio } from '../audio/synth';
import { PAL } from '../core/palette';
import { MINIGAME_KEYS, type MinigameLaunch } from '../core/types';
import { MinigameFrame, Meter, W, H, clamp, normalizeLaunch, panel, txt } from './_shared';
import { genFork, genDoors } from './gateForks';
import { txt as uiTxt, drawFrame, labelHeight, labelWidth, fitLabel, setLabelWrap, tagRect, labelSize, pixMetrics, type Label } from '../ui/theme';
/** Glyph cell height of a label (its trailing line gap left out). */
const glyphH = (l: any) => labelHeight(l) - pixMetrics(labelSize(l)).gap;
/** Cap height of a label's last line plus the lines above it: caps are 9 rows in 'pix7', 7 in 'pix' (the cell below is descender room). */
const inkH = (l: any) => { const m = pixMetrics(labelSize(l)), n = Math.max(1, Math.round(labelHeight(l) / m.lineH)); return (n - 1) * m.lineH + (m.key === 'pix7' ? 9 : 7) * m.scale; };
/** Centre a label's capitals on cy (top origin), so text sits mid-plate instead of riding high on its line gap. */
const vmid = <T,>(l: T, cy: number): T => { const o = l as any; o.setOrigin(o.originX, 0); o.y = Math.round(cy - inkH(o) / 2); return l; };
import { Button } from '../ui/Button';
import { px, P, outline, lighter, darker } from '../art/pixel';

/** A pixel sprite from a char map with a 1px ink outline added around the silhouette (1px margin each side). */
function olTex(scene: Phaser.Scene, key: string, rows: string[], map: Record<string, number>, line: number = PAL.ink) {
  if (scene.textures.exists(key)) return key; const w = Math.max(...rows.map(r => r.length)) + 2, h = rows.length + 2;
  return px(scene, key, w, h, ctx => { rows.forEach((r, y) => [...r].forEach((c, x) => { if (map[c] !== undefined) P(ctx, x + 1, y + 1, map[c]); })); outline(ctx, w, h, line); });
}
/** the font has no en dash: gate ranges read A-C */
const dash = (s: string) => s.replace(/\u2013/g, '-');

/**
 * GATE DASH: the taxi died on the way to the airport; run to your gate. Temple-Run down a terminal corridor.
 * An instruction card (gate, the three controls, the fork rule) stays up until READY is tapped; the boarding clock starts then.
 * Swipe left/right (or tap the left/right third) to change lane, swipe up (or tap the middle) to jump. Arrows on desktop.
 * Every so often the corridor ends at a T-junction wall far ahead with two gate-range signs (always disjoint and complementary, exactly
 * one holds your gate: see gateForks.ts); it holds at the horizon then approaches at a fixed pace (≥ 5 s of reading, text 12 → 16 px).
 * Be in the left or right lane when you reach it and you TURN that way (a 0.9 s transition: the side opening wipes over the screen,
 * the new corridor fades in, no obstacles for 1.5 s); the
 * middle lane runs into the wall (PICK A SIDE). A wrong side turns into a dead end: WRONG WAY, U-turn, 3 s lost, the fork repeats.
 * Five forks narrow the gate down (letters → letter → numbers → numbers → the door itself across the three lanes).
 * Payload: { gate?: string } like 'B56'. Boarding closes 87 s after READY. Score: 100 − 8 per wrong turn − 1 per collision (−4 each beyond two).
 */
type ObKind = 'traveller' | 'bag' | 'rope' | 'cart' | 'walkway';
interface Ob { kind: ObKind; lane: number; z: number; hit?: boolean; used?: boolean; /** elapsed at spawn; reached = passed the runner's depth (pop-in metric) */ spawnAt: number; reached?: boolean; }
interface Fork { z: number; hold: number; left: string; right: string; correct: number; doors?: string[]; resolved?: boolean; }
const HORIZON = 210, FLOOR = 560, VX = W / 2;
const LANE_NEAR = 96, LANE_FAR = 12;
const BOARDING_SEC = 87, FORK_HOLD = 2.0, FORK_APPROACH = 0.3, FORK_GAP = 5.2, FIRST_FORK = 3.0, TURN_SEC = 0.9, CLEAR_AFTER_TURN = 1.5;   // round 10: ~45% longer course (5.2 s of corridor between walls) with the deadline scaled to match, so difficulty per second is unchanged
const BASE_SPEED = 0.375;   // corridor depth per second (25% slower than round 9)

export class AirportScene extends Phaser.Scene {
  private frame!: MinigameFrame; private launch!: MinigameLaunch; private g!: Phaser.GameObjects.Graphics; private meter!: Meter;
  private gateLetter = 'B'; private gateNum = 56;
  lane = 1; private laneX = 0; private jumpT = -1; private slideT = -1; private speed = 0.5; private boost = 0; private dist = 0; private elapsed = 0;
  private obstacles: Ob[] = []; private fork?: Fork; private stage = 0; private nextForkAt = FIRST_FORK; private nextObAt = 1.0;
  /** harness: the shortest time any obstacle took from spawning to reaching the runner (pop-in check, should stay ≥ 1.4 s) */ popMin = Infinity;
  private wrong = 0; private collisions = 0; private penalty = 0; private stunned = 0; private iframes = 0; private ended = false; private uturn = 0;
  /** waiting = instruction card up; turning = the 90° sweep; deadEnd = the wall after a wrong turn (z), -1 when none */
  waiting = true; private turning?: { dir: number; t: number; ok: boolean; wall?: Fork; swapped?: boolean }; private deadEnd = -1; private ox = 0;
  private runner!: Phaser.GameObjects.Sprite; private signL!: Phaser.GameObjects.Text; private signR!: Phaser.GameObjects.Text; private signM!: Phaser.GameObjects.Text;
  private banner?: Phaser.GameObjects.Text; private bannerG?: Phaser.GameObjects.Graphics; private runT = 0; private pool: Phaser.GameObjects.Image[] = []; private card: Phaser.GameObjects.GameObject[] = [];
  private sx = 0; private sy = 0; private swiped = false;

  constructor() { super(MINIGAME_KEYS.airport); }
  init(data: any) {
    this.launch = normalizeLaunch(data);
    const gate = String(this.launch.payload?.gate ?? 'B56').toUpperCase(); const m = /^([A-F])(\d{1,2})$/.exec(gate);
    this.gateLetter = m ? m[1] : 'B'; this.gateNum = m ? clamp(parseInt(m[2], 10), 1, 99) : 56;
    this.lane = 1; this.jumpT = -1; this.slideT = -1; this.dist = 0; this.elapsed = 0; this.obstacles = []; this.fork = undefined; this.stage = 0; this.nextForkAt = FIRST_FORK; this.nextObAt = 1.0;
    this.wrong = 0; this.collisions = 0; this.penalty = 0; this.stunned = 0; this.iframes = 0; this.ended = false; this.uturn = 0; this.boost = 0; this.runT = 0;
    this.waiting = true; this.turning = undefined; this.deadEnd = -1; this.ox = 0; this.card = []; this.popMin = Infinity; this.pool = [];
  }
  get gate() { return `${this.gateLetter}${this.gateNum}`; }

  create() {
    this.frame = new MinigameFrame(this, this.launch, 'Gate dash'); this.frame.capSec = BOARDING_SEC + 6;
    this.cameras.main.setBackgroundColor(PAL.night2);
    this.speed = BASE_SPEED * this.frame.speed;
    this.g = this.add.graphics().setDepth(3);
    this.buildRunner(); this.buildObstacles(); this.runner = this.add.sprite(VX, FLOOR - 6, 'gd_run0').setOrigin(0.5, 1).setDepth(10).setScale(3);
    this.laneX = this.laneScreenX(1, 0);
    this.frame.hud();
    /* the departures board hanging from the ceiling: gate, the boarding bar, the rule */
    const bg = this.add.graphics().setDepth(800); bg.fillStyle(PAL.gray0).fillRect(60, 26, 2, 6).fillRect(W - 62, 26, 2, 6);
    const bi = drawFrame(bg, 16, 31, W - 32, 66, { fill: PAL.night0, border: PAL.gray1 }); tagRect(bg, 16, 31, W - 32, 66);
    this.meter = new Meter(this, bi.x + 10, bi.y + 50, bi.w - 20, 6, PAL.sun2); this.meter.g.setDepth(801);
    const gl = txt(this, W / 2, 0, `GATE ${this.gate}`, 22, PAL.sun2).setDepth(801).setOrigin(0.5, 0); gl.y = bi.y + 5;   // glyph tops 5px under the inner line
    const sl = txt(this, W / 2, 0, 'boarding closes when the bar runs out', 8, PAL.gray2).setDepth(801).setOrigin(0.5, 0); sl.y = Math.round(bi.y + 5 + glyphH(gl) + 2);
    this.signL = txt(this, 0, 0, '', 16, PAL.sun2).setDepth(20).setVisible(false); this.signR = txt(this, 0, 0, '', 16, PAL.sun2).setDepth(20).setVisible(false); this.signM = txt(this, 0, 0, '', 16, PAL.sun2).setDepth(20).setVisible(false);   // 16 px at the wall, scaled to 12 px far away
    for (const l of [this.signL, this.signR, this.signM]) setLabelWrap(l as unknown as Label, 0);
    this.frame.scoreNow = () => this.partialScore();
    this.frame.setProgress('fork 0/5'); this.meter.set(1);
    this.frame.intro('The taxi died on the highway. Read the card, then run.', () => { this.frame.pauseCap(); this.showCard(); }, { auto: true });
  }

  // ---------- instruction card ----------
  /** A boarding-pass card, laid out top-down by measuring: gate plate, story, three control rows, the fork rule, the deadline, READY. */
  private showCard() {
    const s = this; const add = <T extends Phaser.GameObjects.GameObject>(o: T) => { this.card.push(o); return o; };
    const PX = 14, PW = W - 28, IL = PX + 16, IW = PW - 32;
    add(s.add.rectangle(W / 2, H / 2, W, H, PAL.night0, 0.9).setDepth(900));
    const g = add(s.add.graphics().setDepth(901)); const ic = add(s.add.graphics().setDepth(902));
    const L = (str: string, size: number, color: number, x: number, w: number, align: 'left' | 'center' = 'center') => { const l = add(uiTxt(s, x, 0, str, size, color, { align, wrap: w }).setDepth(903) as unknown as Phaser.GameObjects.GameObject) as unknown as Label; l.setOrigin(align === 'center' ? 0.5 : 0, 0); return l; };
    const head = L('YOUR GATE', 8, PAL.gray2, W / 2, IW), gate = L(this.gate, 32, PAL.sun2, W / 2, IW), story = L('The taxi died on the highway. Run.', 10, PAL.white, W / 2, IW);
    (story as any).setCenterAlign?.();
    const TX = IL + 52, TW = PX + PW - 16 - TX;   // control rows: a 44 px icon tile, then the text wrapped to the rest of the card
    const rows = ([
      ['SWIPE LEFT / RIGHT\nchange lane, dodge people', y => { ic.fillStyle(PAL.neon).fillTriangle(IL + 6, y, IL + 16, y - 9, IL + 16, y + 9).fillTriangle(IL + 38, y, IL + 28, y - 9, IL + 28, y + 9).fillRect(IL + 16, y - 2, 12, 4); }],
      ['SWIPE UP to jump bags and ropes\nSWIPE DOWN to slide under a rope', y => { ic.fillStyle(PAL.neon).fillTriangle(IL + 22, y - 17, IL + 13, y - 7, IL + 31, y - 7).fillRect(IL + 20, y - 7, 4, 6); ic.fillStyle(PAL.sun2).fillRect(IL + 20, y + 1, 4, 6).fillTriangle(IL + 22, y + 17, IL + 13, y + 7, IL + 31, y + 7); }],
      ['AT A WALL: READ THE SIGNS\nleft or right lane = you turn\nmiddle = you hit the wall', y => { ic.fillStyle(PAL.ink).fillRect(IL + 5, y - 12, 15, 10).fillRect(IL + 24, y - 12, 15, 10); ic.fillStyle(PAL.sun2).fillRect(IL + 6, y - 11, 13, 8).fillRect(IL + 25, y - 11, 13, 8); ic.fillStyle(PAL.night0).fillRect(IL + 8, y - 9, 9, 4).fillRect(IL + 27, y - 9, 9, 4); ic.fillStyle(PAL.gray2).fillRect(IL + 21, y - 4, 2, 18); }],
    ] as [string, (y: number) => void][]);
    const rowLbls = rows.map(([t]) => L(t, 8, PAL.white, TX, TW, 'left'));
    const rule = L(dash(`Follow the ranges that contain ${this.gate}.\nA\u2013C or D\u2013F, then the letter, then the numbers.`), 8, PAL.gray2, W / 2, IW); (rule as any).setCenterAlign?.();
    const close = L(`Boarding closes in ${BOARDING_SEC} seconds of running.`, 8, PAL.sun1, W / 2, IW); (close as any).setCenterAlign?.();
    /* measure top-down */
    const hh = (l: Label) => Math.ceil(labelHeight(l)); const strip = hh(head) + 10, plateH = hh(gate) + 14;
    const rowH = rowLbls.map(l => Math.max(44, hh(l) + 8));
    const ph = 3 + strip + 2 + 12 + plateH + 10 + hh(story) + 12 + rowH.reduce((a, b) => a + b + 6, 0) + 6 + hh(rule) + 10 + hh(close) + 16 + 48 + 18;
    const top = Math.round(Math.max(8, (H - ph) / 2));
    drawFrame(g, PX, top, PW, ph, { fill: PAL.night2, border: PAL.gray2, title: strip }); tagRect(g, PX, top, PW, ph);
    let y = top + 3 + 5; head.setPosition(W / 2, y); y = top + 3 + strip + 2 + 12;
    /* the gate on a little departures plate */
    const pw = Math.max(120, Math.ceil(labelWidth(gate)) + 32); drawFrame(g, W / 2 - pw / 2, y, pw, plateH, { fill: PAL.night0, border: PAL.sun1, rivets: false }); tagRect(ic, W / 2 - pw / 2, y, pw, plateH);
    gate.setPosition(W / 2, y + 8); y += plateH + 10;
    story.setPosition(W / 2, y); y += hh(story) + 12;
    rowLbls.forEach((l, i) => { const rh = rowH[i]; const cy = y + rh / 2; drawFrame(g, IL, Math.round(cy - 22), 44, 44, { fill: PAL.night3, border: PAL.gray1, shadow: false, rivets: false }); rows[i][1](Math.round(cy)); l.setPosition(TX, Math.round(cy - hh(l) / 2)); y += rh + 6; });
    y += 6; rule.setPosition(W / 2, y); y += hh(rule) + 10; close.setPosition(W / 2, y); y += hh(close) + 16;
    let fired = false; const go = () => { if (fired) return; fired = true; this.startRun(); };
    add(new Button(s, W / 2, y + 24, 'READY', go, { w: 200, h: 48, size: 18, fill: PAL.sun0, trigger: 'down', sfx: null }).setDepth(903));
    const kb = this.input.keyboard; kb?.once('keydown-SPACE', go); kb?.once('keydown-ENTER', go);
  }
  /** Dismiss the card and start the boarding clock (also called by the harness). */
  startRun() {
    if (!this.waiting) return; this.waiting = false; this.card.forEach(o => o.destroy()); this.card = [];
    this.frame.resumeCap(); this.setupInput(); this.frame.pulse(PAL.neon, 260); Audio.playSfx('boarding');
  }

  // ---------- input ----------
  private setupInput() {
    this.input.on('pointerdown', (p: Phaser.Input.Pointer) => { this.sx = p.x; this.sy = p.y; this.swiped = false; });
    this.input.on('pointermove', (p: Phaser.Input.Pointer) => { if (!p.isDown || this.swiped) return; const dx = p.x - this.sx, dy = p.y - this.sy; if (Math.abs(dx) > 28 && Math.abs(dx) > Math.abs(dy)) { this.swiped = true; this.move(dx > 0 ? 1 : -1); } else if (dy > 28) { this.swiped = true; this.slide(); } else if (dy < -28) { this.swiped = true; this.jump(); } });
    this.input.on('pointerup', (p: Phaser.Input.Pointer) => { if (this.swiped) return; const dx = p.x - this.sx, dy = p.y - this.sy; if (Math.abs(dx) > 28 && Math.abs(dx) > Math.abs(dy)) return this.move(dx > 0 ? 1 : -1); if (dy > 28) return this.slide(); if (dy < -28) return this.jump(); if (p.x < W / 3) this.move(-1); else if (p.x > (2 * W) / 3) this.move(1); else this.jump(); });
    const kb = this.input.keyboard; kb?.on('keydown-LEFT', () => this.move(-1)); kb?.on('keydown-RIGHT', () => this.move(1)); kb?.on('keydown-UP', () => this.jump()); kb?.on('keydown-SPACE', () => this.jump()); kb?.on('keydown-DOWN', () => this.slide());
  }
  private busy() { return this.waiting || !this.frame.active || this.ended || this.uturn > 0 || !!this.turning || this.deadEnd >= 0; }
  private act(fn: () => void) { if (this.busy()) return; if (this.frame.lag > 0) this.time.delayedCall(this.frame.lag, fn); else fn(); }
  move(dir: number) { this.act(() => { this.lane = clamp(this.lane + dir, 0, 2); }); }
  jump() { this.act(() => { if (this.jumpT < 0 && this.slideT < 0) this.jumpT = 0; }); }
  /** Slide under a rope barrier (0.5 s). */
  slide() { this.act(() => { if (this.jumpT < 0 && this.slideT < 0) this.slideT = 0; }); }
  /** Harness hint: the lane to be in and whether to jump right now, for a scripted perfect run. */
  hint(): { lane: number; jump: boolean } {
    const f = this.fork; const live = this.obstacles.filter(o => !o.hit && !o.used && o.z < 0.34);
    const blocker = (ln: number) => live.filter(o => o.lane === ln && (o.kind === 'traveller' || o.kind === 'cart')).sort((a, b) => a.z - b.z)[0];
    const target = f ? f.correct : this.lane; let lane = target;
    if (blocker(target) && (!f || f.z > 0.22)) {   // the lane we want has a person or a cart coming: sidestep to the neighbour whose own blocker is farthest, come back for the wall
      const room = (l: number) => { const b = blocker(l); return b ? b.z : Infinity; };
      const alts = [target - 1, target + 1].filter(l => l >= 0 && l <= 2).sort((a, b) => room(b) - room(a) || (a === this.lane ? -1 : b === this.lane ? 1 : 0));
      if (alts.length && room(alts[0]) > room(target)) lane = alts[0]; }
    const near = live.filter(o => o.lane === this.lane).sort((a, b) => a.z - b.z)[0];
    const jump = !!near && lane === this.lane && (near.kind === 'bag' || near.kind === 'rope') && near.z < 0.14 && this.jumpT < 0;
    return { lane, jump };
  }

  // ---------- geometry ----------
  private laneScreenX(lane: number, z: number) { const off = LANE_NEAR + (LANE_FAR - LANE_NEAR) * z; return VX + this.ox + (lane - 1) * off; }
  private screenY(z: number) { return HORIZON + (FLOOR - HORIZON) * Math.pow(1 - z, 1.6); }
  private ceilY(z: number) { return 26 + (HORIZON - 30) * Math.pow(1 - z, 1.8); }
  private halfW(z: number) { return (LANE_NEAR * 1.5 + 10) * (1 - z) + (LANE_FAR * 1.5 + 4) * z; }
  private scaleAt(z: number) { return 0.12 + 0.88 * Math.pow(1 - z, 1.6); }

  // ---------- forks ----------
  private makeFork(): Fork {
    const L = this.gateLetter, N = this.gateNum;
    if (this.stage < 4) { const f = genFork(this.stage as 0 | 1 | 2 | 3, L, N, Math.random); return { z: 1, hold: FORK_HOLD, left: f.left.label, right: f.right.label, correct: f.correct }; }
    const d = genDoors(L, N, Math.random); return { z: 1, hold: FORK_HOLD, left: d.doors[0], right: d.doors[2], doors: d.doors, correct: d.correct };   // the doors: three gates across the lanes, one is yours
  }
  /** Reached the wall. Doors: the lane picks the gate. Otherwise the side lane turns (right or wrong), the middle lane hits the wall. */
  private reachFork(f: Fork) {
    f.resolved = true;
    if (f.doors) { if (this.lane === f.correct) this.forkPassed(); else this.wrongWay(false); return; }
    if (this.lane === 1) { this.wrongWay(false, 'PICK A SIDE'); return; }
    const ok = this.lane === f.correct; this.turning = { dir: this.lane === 0 ? -1 : 1, t: 0, ok, wall: f }; this.obstacles = []; this.fork = undefined; this.runner.setTexture('gd_run0'); this.jumpT = -1; this.slideT = -1;
  }
  private forkPassed() {
    this.stage++; this.frame.setProgress(`fork ${Math.min(this.stage, 5)}/5`); this.frame.pulse(PAL.neon, 200); Audio.playSfx('confirm');
    if (this.stage >= 5) { this.boarding(); return; }
    this.fork = undefined; this.nextForkAt = this.elapsed + FORK_GAP; this.nextObAt = Math.max(this.nextObAt, this.elapsed + 0.8);   // 0.8 s clear window after a wall
  }
  private wrongWay(afterTurn: boolean, label = 'WRONG WAY') {
    this.wrong++; this.penalty += 3; this.uturn = 1.3; Audio.playSfx('cancel'); this.frame.shake(160, 0.006); this.frame.flash(PAL.red, 120); this.say(label, PAL.red);
    this.fork = undefined; this.deadEnd = -1; this.obstacles = []; this.nextForkAt = this.elapsed + (afterTurn ? 1.2 : 1.6); this.nextObAt = this.elapsed + this.uturn + 0.8;
  }
  /** A shout over the corridor, on its own little plate so it never sits on busy art. */
  private say(s: string, color: number) {
    this.banner?.destroy(); this.bannerG?.destroy(); const t = txt(this, W / 2, 0, s, 20, color).setDepth(31) as unknown as Label; t.setOrigin(0.5, 0);
    const ih = Math.ceil(inkH(t)), w = Math.ceil(labelWidth(t)) + 20, h = ih + 20; const g = this.add.graphics().setDepth(30); drawFrame(g, -w / 2, -h / 2, w, h, { fill: PAL.night0, border: color, rivets: false }); tagRect(g, -w / 2, -h / 2, w, h);   // caps centred, 10px above and below (the descender room stays inside)
    g.setPosition(W / 2, 312); t.setPosition(W / 2, 0); vmid(t, 312); this.banner = t as unknown as Phaser.GameObjects.Text; this.bannerG = g;   // under the fork signs (they end about y 268), drifting up a little
    this.tweens.add({ targets: [t, g], alpha: 0, y: '-=16', duration: 900, delay: 300, onComplete: () => { if (this.banner === (t as any)) { this.banner?.destroy(); this.bannerG?.destroy(); this.banner = undefined; this.bannerG = undefined; } else { t.destroy(); g.destroy(); } } });
  }
  private boarding() {
    this.ended = true; this.say('BOARDING', PAL.neon);
    const stamp = this.add.container(W / 2, 372).setDepth(31).setScale(2).setAlpha(0); const sg = this.add.graphics(); drawFrame(sg, -70, -30, 140, 60, { fill: PAL.night0, border: PAL.sun2 }); tagRect(sg, -70, -30, 140, 60); const st = txt(this, 0, 0, this.gate, 32, PAL.sun3) as unknown as Label; st.setOrigin(0.5, 0.5); stamp.add([sg, st as any]); this.tweens.add({ targets: stamp, scale: 1, alpha: 1, duration: 260, ease: 'Back.Out' });
    const beyond = Math.max(0, this.collisions - 2); const score = clamp(100 - 8 * this.wrong - Math.min(2, this.collisions) - 4 * beyond, 40, 100);
    this.time.delayedCall(900, () => this.frame.finish(score));
  }
  private partialScore() { const f = this.fork; const within = f ? clamp(1 - f.z, 0, 1) : 0; return clamp((this.stage / 5) * 60 + within * 8 - this.wrong * 3, 0, 45); }

  // ---------- update ----------
  update(_t: number, dtMs: number) {
    this.frame.update(dtMs); if (!this.frame.active || this.ended) return;
    if (this.waiting) { this.draw(); return; }
    const dt = Math.min(0.05, dtMs / 1000); this.elapsed += dt;
    const left = BOARDING_SEC - this.elapsed - this.penalty; this.meter.set(left / BOARDING_SEC, left < 8 ? PAL.red : PAL.sun2); this.frame.setTimer(`${Math.max(0, left).toFixed(1)}s`);
    if (left <= 0) { this.ended = true; this.say('BOARDING CLOSED', PAL.red); this.time.delayedCall(700, () => this.frame.finish(this.partialScore(), true)); return; }
    // the 90° turn (0.9 s): the runner holds still; first half = the side opening wipes across the screen, second half = the new corridor fades in
    if (this.turning) {
      const tr = this.turning; tr.t += dt / TURN_SEC; const p = clamp(tr.t, 0, 1); const sw = Math.sin(p * Math.PI);
      this.runner.setAngle(-tr.dir * 14 * sw); this.ox = p < 0.5 ? -tr.dir * (p / 0.5) * 40 : 0;
      if (p >= 0.5 && !tr.swapped) { tr.swapped = true; tr.wall = undefined; this.lane = 1; this.laneX = this.laneScreenX(1, 0); this.runner.setPosition(this.laneX, FLOOR - 6); this.nextObAt = this.elapsed + CLEAR_AFTER_TURN + TURN_SEC / 2; }
      if (p >= 0.5) this.dist += this.speed * 0.6 * dt;
      if (p >= 1) { this.ox = 0; this.runner.setAngle(0); this.turning = undefined; if (tr.ok) this.forkPassed(); else this.deadEnd = 0.62; }
      this.draw(); return;
    }
    if (this.uturn > 0) { this.uturn -= dt; this.runner.setFlipX(true).setAlpha(0.7); this.draw(); return; } else { this.runner.setFlipX(false).setAlpha(1); }
    // motion
    this.stunned = Math.max(0, this.stunned - dt); this.iframes = Math.max(0, this.iframes - dt); this.boost = Math.max(0, this.boost - dt);
    const ramp = 1 + 0.006 * this.elapsed + 0.25 * this.frame.hard; const v = this.speed * ramp * (this.stunned > 0 ? 0.45 : 1) * (this.boost > 0 ? 1.5 : 1);
    this.dist += v * dt; if (v > 0 && this.frame.active) Audio.playSfx('step', 520);
    if (this.deadEnd >= 0) { this.deadEnd -= v * 1.4 * dt; if (this.deadEnd <= 0.04) this.wrongWay(true); this.draw(); return; }
    if (this.jumpT >= 0) { this.jumpT += dt / 0.6; if (this.jumpT >= 1) this.jumpT = -1; }
    if (this.slideT >= 0) { this.slideT += dt / 0.5; if (this.slideT >= 1) this.slideT = -1; }
    // spawn: a fork wall appears far ahead and holds at the horizon so the signs can be read, then approaches
    if (!this.fork && this.elapsed >= this.nextForkAt && this.stage < 5) this.fork = this.makeFork();
    // obstacles always spawn at the horizon (never mid-corridor, never behind an approaching wall), drawn at 30% size so they are visible from the first frame.
    // Fairness rules: (a) nothing spawns that would reach the runner inside the last 1.2 s before a wall arrives; (b) in any 0.6 s slice of corridor at
    // most two lanes are blocked (a walkway never blocks); (c) 0.35 depth between obstacles in one lane; 1.5x round-9 density otherwise.
    const vPlan = this.speed * ramp;
    if (this.elapsed >= this.nextObAt && (!this.fork || this.fork.z >= 0.97)) {
      const z0 = 1; const reach = z0 / vPlan; const wallT = this.fork ? this.fork.hold + this.fork.z / FORK_APPROACH : Infinity;
      if (reach <= wallT - 1.2) {
        const kinds: ObKind[] = ['traveller', 'traveller', 'bag', 'bag', 'rope', 'cart', 'walkway']; const kind = Phaser.Utils.Array.GetRandom(kinds);
        const blocked = new Set(this.obstacles.filter(o => o.kind !== 'walkway' && !o.hit && Math.abs(o.z - z0) < 0.6 * vPlan).map(o => o.lane));
        const lanes = Phaser.Utils.Array.Shuffle([0, 1, 2]).filter(l => (kind === 'walkway' || new Set([...blocked, l]).size <= 2) && !this.obstacles.some(o => o.lane === l && Math.abs(o.z - z0) < 0.35));
        if (lanes.length) { this.obstacles.push({ kind, lane: lanes[0], z: z0, spawnAt: this.elapsed }); this.nextObAt = this.elapsed + clamp(0.87 / (ramp * this.frame.speed), 0.47, 1.07); }
        else this.nextObAt = this.elapsed + 0.15;   // every lane busy at this depth: try again shortly
      } else this.nextObAt = this.elapsed + 0.15;
    }
    // advance (a walkway boost speeds the floor 1.5x but obstacles only 1.2x, so nothing arrives faster than the eye can track)
    const vObs = this.speed * ramp * (this.stunned > 0 ? 0.45 : 1) * (this.boost > 0 ? 1.2 : 1);
    for (const o of this.obstacles) { o.z -= vObs * dt; if (!o.reached && o.z <= 0.03) { o.reached = true; this.popMin = Math.min(this.popMin, this.elapsed - o.spawnAt); } }
    if (this.fork) { if (this.fork.hold > 0) this.fork.hold -= dt; else this.fork.z -= FORK_APPROACH * dt; }   // fixed approach: 2 s hold + 3.3 s of travel = 5+ s of reading
    const airborne = this.jumpT > 0.2 && this.jumpT < 0.8;
    for (const o of this.obstacles) {
      if (o.z < 0.07 && o.z > -0.02 && o.lane === this.lane && !o.hit && !o.used) {
        if (o.kind === 'walkway') { o.used = true; this.boost = 1.8; this.frame.pulse(PAL.neon, 180); Audio.playSfx('powerup'); this.say('MOVING WALKWAY', PAL.neon); }
        else if ((o.kind === 'bag' || o.kind === 'rope') && airborne) { /* jumped */ }
        else if (o.kind === 'rope' && this.slideT >= 0.1 && this.slideT < 0.85) { /* slid under the tape */ }
        else if (this.iframes <= 0) { o.hit = true; this.collisions++; this.penalty += 1.5; this.stunned = 0.7; this.iframes = 1; Audio.playSfx('hurt'); this.frame.shake(120, 0.005); this.say(o.kind === 'traveller' ? 'SORRY!' : o.kind === 'cart' ? 'CLEANING CART' : 'OOF', PAL.sun1); }
      }
    }
    this.obstacles = this.obstacles.filter(o => o.z > -0.15);
    if (this.fork && !this.fork.resolved && this.fork.z <= 0.03) this.reachFork(this.fork);
    // runner
    // the run cycle: four frames of alternating legs and a swinging arm, cadence tied to the corridor speed (faster on a walkway boost, slower when stunned);
    // it holds on the jump frame while airborne and the slide frame while sliding, and picks up again on landing.
    const cadence = 7.5 * (v / this.speed) * (this.stunned > 0 ? 0.55 : 1); this.runT += dt * cadence;
    const cyc = Math.floor(this.runT) % 4; const fr = this.jumpT >= 0 ? 4 : this.slideT >= 0 ? 5 : cyc; this.runner.setTexture(`gd_run${fr}`);
    const tx = this.laneScreenX(this.lane, 0); this.laneX += (tx - this.laneX) * Math.min(1, dt * 14);
    const bob = this.jumpT >= 0 || this.slideT >= 0 ? 0 : (cyc % 2 === 1 ? -3 : 0);   // a slight vertical bob on the passing frames
    const jy = this.jumpT >= 0 ? -Math.sin(this.jumpT * Math.PI) * 64 : 0; this.runner.setPosition(this.laneX, FLOOR - 6 + jy + bob);
    this.draw();
  }

  // ---------- drawing ----------
  private draw() {
    const g = this.g; g.clear(); const vx = VX + this.ox;
    // ceiling: plain, with a trim where it meets the walls (the light streaks were removed in round 10)
    g.fillStyle(PAL.night1).fillRect(0, 26, W, HORIZON - 26); g.fillStyle(PAL.night0).fillRect(0, HORIZON - 4, W, 4); g.fillStyle(PAL.night3).fillRect(0, HORIZON - 1, W, 1);
    // floor: corridor trapezoid, banded tiles scrolling toward the player, lane seams, a lit skirting edge
    const xl0 = vx - this.halfW(0), xl1 = vx - this.halfW(1), xr1 = vx + this.halfW(1), xr0 = vx + this.halfW(0);
    g.fillStyle(PAL.gray0).fillRect(0, HORIZON, W, FLOOR - HORIZON + 80);
    g.fillStyle(PAL.gray1).beginPath(); g.moveTo(xl0, FLOOR + 80); g.lineTo(xl1, HORIZON); g.lineTo(xr1, HORIZON); g.lineTo(xr0, FLOOR + 80); g.closePath(); g.fillPath();
    const ph = (this.dist * 9) % 2; for (let i = -1; i < 18; i += 2) { const z0 = clamp((i + ph) / 18, 0, 1), z1 = clamp((i + 1 + ph) / 18, 0, 1); if (z1 <= z0) continue; const y0 = this.screenY(z0), y1 = this.screenY(z1); const w0 = this.halfW(z0), w1 = this.halfW(z1);   /* darker alternate tile rows */
      const ya = Math.round(y1), yb = Math.round(y0); for (let y = ya; y < yb; y++) { const k = (y - ya) / Math.max(1, yb - ya), hw = Math.round(w1 + (w0 - w1) * k); g.fillStyle(y === ya ? PAL.gray2 : PAL.gray0).fillRect(Math.round(vx) - hw, y, hw * 2, 1); } }   /* solid scanlines: a lit seam, then the dark tile row */
    for (const lane of [-0.5, 0.5]) { const xn = vx + lane * 2 * LANE_NEAR, xf = vx + lane * 2 * LANE_FAR, y0 = FLOOR + 80; g.fillStyle(PAL.gray2); for (let y = HORIZON; y < Math.min(H, y0); y++) { const k = (y - HORIZON) / (y0 - HORIZON); g.fillRect(Math.round(xf + (xn - xf) * k), y, k > 0.45 ? 2 : 1, 1); } }   /* lane seams, one solid pixel run per scanline */
    // walls, with a skirting board along the floor
    for (const side of [-1, 1]) {
      g.fillStyle(PAL.night3).beginPath(); g.moveTo(vx + side * 400, 26); g.lineTo(vx + side * this.halfW(1), HORIZON - 3); g.lineTo(vx + side * this.halfW(0), FLOOR + 80); g.lineTo(vx + side * 400, FLOOR + 80); g.closePath(); g.fillPath();
      g.lineStyle(3, PAL.night2, 1); g.beginPath(); g.moveTo(vx + side * this.halfW(1), HORIZON - 1); g.lineTo(vx + side * this.halfW(0), FLOOR + 80); g.strokePath();
    }
    // terminal windows on both walls (sky, a far runway, a parked tail fin), approaching with the corridor
    for (let i = 0; i < 5; i++) { const z = ((i / 5) - (this.dist * 0.7) % (1 / 5) + 1) % 1; const s = this.scaleAt(z); const y = Math.round(this.screenY(z) - 92 * s);
      for (const side of [-1, 1]) { const ww = Math.max(4, Math.round(26 * s)), wh = Math.max(6, Math.round(38 * s)); const x = side < 0 ? Math.round(vx - this.halfW(z) - 6 - ww) : Math.round(vx + this.halfW(z) + 6);
        g.fillStyle(PAL.ink).fillRect(x - 1, y - 1, ww + 2, wh + 2); g.fillStyle(PAL.sky1).fillRect(x, y, ww, Math.round(wh * 0.45)); g.fillStyle(PAL.sky0).fillRect(x, y + Math.round(wh * 0.45), ww, Math.round(wh * 0.3)); g.fillStyle(PAL.gray0).fillRect(x, y + Math.round(wh * 0.75), ww, wh - Math.round(wh * 0.75));
        if (s > 0.35) { g.fillStyle(PAL.sky3, 0.8).fillRect(x + 2, y + 2, Math.max(1, Math.round(ww * 0.15)), Math.round(wh * 0.3)); if ((i + (side > 0 ? 1 : 0)) % 2) { g.fillStyle(PAL.white).fillTriangle(x + ww * 0.55, y + wh * 0.75, x + ww * 0.8, y + wh * 0.75, x + ww * 0.8, y + wh * 0.5); g.fillStyle(PAL.red).fillRect(x + ww * 0.72, y + wh * 0.55, Math.max(1, ww * 0.08), wh * 0.08); } }
        g.fillStyle(PAL.night2).fillRect(x + Math.round(ww / 2), y, 1, wh); g.fillStyle(PAL.gray1).fillRect(x - 1, y + wh + 1, ww + 2, Math.max(1, Math.round(2 * s))); } }
    // the junction wall (fork) or the dead-end wall
    this.signL.setVisible(false); this.signR.setVisible(false); this.signM.setVisible(false);
    const f = this.fork ?? this.turning?.wall;
    if (f && f.z > -0.02) this.drawWall(f);
    else if (this.deadEnd >= 0) this.drawDeadEnd(clamp(this.deadEnd, 0, 1));
    // obstacles far -> near (nothing beyond a wall): pixel sprites stepped up in half-scale steps, the old sprite-scaler look
    for (const im of this.pool) im.setVisible(false); let pi = 0;
    const img = (key: string, x: number, y: number, sc: number, a: number, d: number) => { let im = this.pool[pi]; if (!im) { im = this.add.image(0, 0, key).setOrigin(0.5, 1); this.pool.push(im); } pi++; return im.setTexture(key).setPosition(Math.round(x), Math.round(y)).setScale(sc).setAlpha(a).setDepth(d).setVisible(true); };
    const obs = [...this.obstacles].filter(o => !f || o.z < f.z).sort((a, b) => b.z - a.z);
    for (const o of obs) {
      if (o.z < -0.02) continue; const z = clamp(o.z, 0, 1), s = 0.3 + 0.7 * Math.pow(1 - z, 1.4), x = this.laneScreenX(o.lane, z), y = this.screenY(z); const a = o.hit ? 0.35 : 1;   // obstacles: 30% at the horizon so they never pop in
      const sc = Math.max(1, Math.round(s * 3 * 2) / 2), d = 4 + (1 - z) * 4;
      g.fillStyle(PAL.ink, 0.3 * a).fillEllipse(x, y, 30 * s * (o.kind === 'cart' ? 2 : 1.4), 6 * s);   // contact shadow
      switch (o.kind) {
        case 'traveller': img(o.lane % 2 ? 'gd_trav1' : 'gd_trav0', x, y, sc, a, d); break;
        case 'bag': img('gd_bag', x, y, sc, a, d); break;
        case 'rope': { const hw = 44 * s; img('gd_post', x - hw, y, sc, a, d); img('gd_post', x + hw, y, sc, a, d); const by = Math.round(y - 11 * sc); g.fillStyle(PAL.ink, a).fillRect(x - hw, by - 1, hw * 2, Math.max(2, sc * 2) + 2); g.fillStyle(PAL.red, a).fillRect(x - hw, by, hw * 2, Math.max(1, sc * 2)); g.fillStyle(PAL.sun0, a).fillRect(x - hw, by, hw * 2, Math.max(1, Math.floor(sc / 2))); break; }
        case 'cart': img('gd_cart', x, y, sc, a, d); break;
        case 'walkway': { const hw = 30 * s, h = Math.max(3, 7 * s); g.fillStyle(PAL.ink, 0.9).fillRect(x - hw - 1, y - h - 1, hw * 2 + 2, h + 2); g.fillStyle(o.used ? PAL.night3 : PAL.sea1).fillRect(x - hw, y - h, hw * 2, h); if (!o.used) { g.fillStyle(PAL.sea2).fillRect(x - hw, y - h, hw * 2, Math.max(1, h * 0.3)); for (let k = -1; k <= 1; k++) g.fillStyle(PAL.neon).fillTriangle(x + k * hw * 0.6 - 5 * s, y - h * 0.8, x + k * hw * 0.6 + 5 * s, y - h * 0.8, x + k * hw * 0.6, y - h * 0.15); } break; }
      }
    }
    g.fillStyle(PAL.ink, 0.35).fillEllipse(this.laneX + this.ox, FLOOR - 4, 40, 8);
    if (this.turning) this.drawTurn(this.turning);
  }
  /** The turn transition: the chosen side opening (a dark slot at the wall's edge) grows until it covers the screen, then the new corridor fades in. */
  private drawTurn(tr: { dir: number; t: number; wall?: Fork }) {
    const g = this.g; const p = clamp(tr.t, 0, 1);
    if (p < 0.5) {
      const q = Math.pow(p / 0.5, 1.6); const vx = VX + this.ox; const z = clamp(tr.wall?.z ?? 0, 0, 1); const s = Math.max(0.16, this.scaleAt(z)); const yF = this.screenY(z), yC = this.ceilY(z); const hw = this.halfW(z) + 2;
      const slotL = tr.dir > 0 ? vx + hw - 6 * s : vx - hw, slotR = slotL + 6 * s, slotT = yC + (yF - yC) * 0.3;   // the opening at the wall's edge
      const l = slotL + (0 - slotL) * q, r = slotR + (W - slotR) * q, t = slotT + (26 - slotT) * q, b = yF + (H - yF) * q;
      g.fillStyle(PAL.night0).fillRect(l, t, r - l, b - t);
      g.fillStyle(PAL.sky3, 0.35 * q).fillRect(l + (r - l) * 0.45, t + (b - t) * 0.3, (r - l) * 0.1, (b - t) * 0.02);   // a hint of the far lights down the new corridor
      this.signL.setVisible(false); this.signR.setVisible(false); this.signM.setVisible(false);
    } else { g.fillStyle(PAL.night0, 1 - (p - 0.5) / 0.5).fillRect(0, 26, W, H - 26); }
  }
  /** The T-junction: an end wall across the corridor at the fork's depth with two sign boards (or three gate doors). */
  private drawWall(f: Fork) {
    const g = this.g; const vx = VX + this.ox; const z = clamp(f.z, 0, 1); const s = Math.max(0.16, this.scaleAt(z)); const yF = this.screenY(z), yC = this.ceilY(z); const hw = this.halfW(z) + 2;
    g.fillStyle(PAL.night1).fillRect(vx - hw, yC, hw * 2, yF - yC); g.fillStyle(PAL.night3).fillRect(vx - hw, yF - 3 * s, hw * 2, 3 * s);   // the wall and its skirting
    // side openings: darker slots at the wall's edges hint that the corridor continues left and right
    g.fillStyle(PAL.night0).fillRect(vx - hw, yC + (yF - yC) * 0.3, 6 * s, (yF - yC) * 0.7); g.fillStyle(PAL.night0).fillRect(vx + hw - 6 * s, yC + (yF - yC) * 0.3, 6 * s, (yF - yC) * 0.7);
    const near = z < 0.45; let sz = near ? 16 : 12;   // sign text: the 12 px tier when the wall appears, the 16 px tier close up (integer tiers, never scaled)
    const sign = (l: Phaser.GameObjects.Text, t: string, color: number) => { const lb = l as unknown as Label; if ((lb as any).__size !== sz) l.setFontSize(sz); l.setText(dash(t)).setScale(1).setColor('#' + color.toString(16).padStart(6, '0')); return Math.ceil(labelWidth(lb)); };
    const board = (bx: number, by: number, bw: number, bh: number, fill: number, rim: number) => { bx = Math.round(bx); by = Math.round(by); g.fillStyle(PAL.ink).fillRect(bx - 2, by - 2, bw + 4, bh + 4); g.fillStyle(rim).fillRect(bx - 1, by - 1, bw + 2, bh + 2); g.fillStyle(fill).fillRect(bx, by, bw, bh); g.fillStyle(lighter(fill), 0.6).fillRect(bx, by, bw, 1); g.fillStyle(PAL.gray0).fillRect(bx + 8, by - 10, 2, 8).fillRect(bx + bw - 10, by - 10, 2, 8); };
    if (f.doors) {
      f.doors.forEach((d, lane) => { const x = this.laneScreenX(lane, z); const w = 44 * s, h = 70 * s; g.fillStyle(PAL.ink).fillRect(x - w / 2 - 2, yF - h - 2, w + 4, h + 2); g.fillStyle(PAL.night0).fillRect(x - w / 2, yF - h, w, h); g.fillStyle(PAL.gray1).fillRect(x - w / 2 + 2 * s, yF - h + 2 * s, w / 2 - 3 * s, h - 2 * s).fillRect(x + 1 * s, yF - h + 2 * s, w / 2 - 3 * s, h - 2 * s); g.fillStyle(PAL.gray2).fillRect(x - w / 2 + 2 * s, yF - h + 2 * s, 2 * s, h - 2 * s); g.fillStyle(PAL.sun2).fillRect(x - w / 2, yF - h - 12 * s, w, 10 * s); void d; });
      if (near) {   // near: a label over each door, on the door's own lit header
        [this.signL, this.signM, this.signR].forEach((l, lane) => { sign(l, f.doors![lane], PAL.ink); l.setPosition(this.laneScreenX(lane, z), yF - 76 * s).setVisible(true); });
      } else {      // far: one board listing the three doors, so the text never overlaps
        const tw = sign(this.signM, f.doors.join('   '), PAL.sun2); const bw = tw + 28, bh = 30; const bx = vx - bw / 2, by = Math.max(110, yC + (yF - yC) * 0.32 - bh / 2);
        board(bx, by, bw, bh, PAL.night0, PAL.gray1); this.signM.setPosition(vx, Math.round(by) + bh / 2).setVisible(true);
      }
    } else {
      let twL = sign(this.signL, f.left, PAL.sun2), twR = sign(this.signR, f.right, PAL.sun2);
      if (sz === 16 && twL + twR + 68 + 16 > W - 12) { sz = 12; twL = sign(this.signL, f.left, PAL.sun2); twR = sign(this.signR, f.right, PAL.sun2); }   // both boards must fit on screen
      const bwL = twL + 34, bwR = twR + 34, bh = near ? 34 : 28; const by = Math.max(110, Math.min(yC + (yF - yC) * 0.32 - bh / 2, yF - bh - 12));   // never over the departures board
      const gap = Math.max(hw * 0.5, Math.max(bwL, bwR) / 2 + 4); const xl = Math.max(8, vx - gap - bwL / 2), xr = Math.min(W - 8 - bwR, vx + gap - bwR / 2);   /* boards stay on screen */   // boards keep their readable size and never overlap (they may overhang the wall when it is far)
      for (const [bx, bw, arrowLeft] of [[xl, bwL, true], [xr, bwR, false]] as [number, number, boolean][]) {
        board(bx, by, bw, bh, PAL.night0, PAL.gray1);
        const ax = Math.round(arrowLeft ? bx + 5 : bx + bw - 5); const dir = arrowLeft ? 1 : -1; const cy = Math.round(by + bh / 2); g.fillStyle(PAL.sun2).fillTriangle(ax, cy, ax + dir * 10, cy - 8, ax + dir * 10, cy + 8);
      }
      this.signL.setPosition(Math.round(xl + bwL / 2 + 6), Math.round(by + bh / 2)).setVisible(true); this.signR.setPosition(Math.round(xr + bwR / 2 - 6), Math.round(by + bh / 2)).setVisible(true);
    }
  }
  /** After a wrong turn: a blank end wall rushing up with a NO EXIT board. */
  private drawDeadEnd(z: number) {
    const g = this.g; const vx = VX + this.ox; const s = Math.max(0.16, this.scaleAt(z)); const yF = this.screenY(z), yC = this.ceilY(z); const hw = this.halfW(z) + 2;
    g.fillStyle(PAL.night1).fillRect(vx - hw, yC, hw * 2, yF - yC); g.fillStyle(PAL.red, 0.9).fillRect(vx - hw, yF - 8 * s, hw * 2, 4 * s);
    const bw = Math.max(110, 120 * s), bh = 34, bx = Math.round(vx - bw / 2), by = Math.round(Math.max(110, yC + (yF - yC) * 0.35)); g.fillStyle(PAL.ink).fillRect(bx - 2, by - 2, bw + 4, bh + 4); g.fillStyle(PAL.sun0).fillRect(bx - 1, by - 1, bw + 2, bh + 2); g.fillStyle(PAL.red).fillRect(bx, by, bw, bh);
    if ((this.signM as any).__size !== 16) this.signM.setFontSize(16); this.signM.setText('NO EXIT').setPosition(vx, by + bh / 2).setScale(1).setColor('#f4f1ea').setVisible(true);
  }
  /** The runner seen from behind, dragging a teal carry-on: four run frames (legs alternating, the free arm swinging), a jump and a slide.
   *  18 x 19 char maps, lit from the top left, outlined in ink, drawn at 3x. Textures gd_run0..5. */
  private buildRunner() {
    const M: Record<string, number> = { H: PAL.earth0, h: PAL.earth1, s: PAL.earth3, S: PAL.earth2, O: PAL.sun1, o: PAL.sun0, d: PAL.dusk2, b: PAL.night3, B: PAL.night2, l: PAL.gray1, k: PAL.ink, t: PAL.sea1, T: PAL.sea2, q: PAL.sea0, g: PAL.gray2, G: PAL.gray1, y: PAL.sun2 };
    const HEAD = ['.....HHHH..', '....HhhHHH.', '....HhHHHH.', '....sHHHHs.', '.....SssS..'];
    const ARM = { fwd: ['...OOooooo.', '..OOoooood.', '..Oo.ooood.', '..s..oooodd', '.....bbbbB.'], mid: ['...OOooooo.', '..OOoooood.', '..Oo.ooood.', '..Oo.oooodd', '..s..bbbbB.'], back: ['...OOooooo.', '...Ooooood.', '...o.ooood.', '..Oo.oooodd', '.Os..bbbbB.'] };
    const LEGS: Record<string, string[]> = {
      splitL: ['....bbbbbB.', '...bbbb.bB.', '...bbb..bB.', '..bbb...bB.', '..kk....bB.', '........bB.', '........kk.', '...........', '...........'],
      pass:   ['....bbbbbB.', '....bbbBbB.', '....bbb.bB.', '....bbb.bB.', '....bb..bB.', '....bb..bB.', '....kk..kk.', '...........', '...........'],
      splitR: ['....bbbbbB.', '....bbb.bbB', '....bbb..bB', '....bbb...k', '....bbb....', '....bbb....', '....kkk....', '...........', '...........'],
      pass2:  ['....bbbbbB.', '....bbbBbB.', '....bb.bbB.', '....bb.bbB.', '....bb..bB.', '....bb..bB.', '....kk..kk.', '...........', '...........'],
    };
    /* the carry-on (cols 11..17): handle from the right hand, the case, a luggage tag, two wheels */
    const BAG = ['.......', '.......', '.......', 's......', 'gG.....', 'gG.....', 'gG.....', 'TTTTTt.', 'Tttttq.', 'Tyytttq', 'Tttttq.', 'tqqqqq.', '.k..k..', '.......'];
    const frame = (arm: keyof typeof ARM, legs: string) => [...HEAD, ...ARM[arm], ...LEGS[legs]].map((r, i) => r + (i >= 5 ? BAG[i - 5] : '.......'));
    const J = ['.O...HHHH...O..', '.Oo.HhhHHH.oO..', '..oOHhHHHHOo...', '...OsHHHHso....', '...OOSssSOO....', '....ooooood....', '....ooooood....', '.....bbbbB..s..', '....bbbbbbB.gG.', '...bbb...bB.gG.', '...kk.....kTTTt', '...........Tytq', '...........tqqq', '...........k.k.'];
    const S = ['...............', '...............', '...............', '...............', '...............', '.....HHHH......', '....HhhHHH.....', '....sHHHHs.....', '...OOSssSOO....', '..Ooooooooods..', '.s.oooooood.gG.', '...bbbbbbbBTTTt', '.bbbbbbbbbBTytq', 'kkb......bBtqqq', 'kk........kk.k.'];   // slide: tucked low, legs forward
    const frames = [frame('fwd', 'splitL'), frame('mid', 'pass'), frame('back', 'splitR'), frame('mid', 'pass2'), J, S];
    frames.forEach((rows, i) => { const w = 18, out = rows.map(r => r.padEnd(w, '.')); while (out.length < 19) out.unshift('.'.repeat(w)); olTex(this, `gd_run${i}`, out, M); });
  }
  /** Obstacle sprites, drawn at 1x and stepped up in half-scale steps with depth (the old sprite-scaler look). */
  private buildObstacles() {
    const M: Record<string, number> = { k: PAL.ink, H: PAL.earth0, s: PAL.earth3, S: PAL.earth2, a: PAL.dusk2, A: PAL.dusk3, c: PAL.sky0, C: PAL.sky1, n: PAL.night3, N: PAL.night2, g: PAL.gray2, G: PAL.gray1, x: PAL.gray0, r: PAL.red, R: PAL.sun0, y: PAL.sun2, Y: PAL.sun3, w: PAL.white, e: PAL.grass1, E: PAL.grass2, D: PAL.dusk1 };
    /* a traveller seen from behind (two outfits), a backpack strap and a small roller bag beside them; 14 x 24 */
    const trav = (shirt: string, light: string) => ['....HHH.......', '...HHHHH......', '...sHHHs......', '....SsS.......', '..LLLssLL.....', '.LLlllllll....', '.Ll.lllll.l...', '.Ll.lllll.l...', '.s..lllll.s...', '....lllll.gG..', '....nnnNn.gG..', '....nnnNn.gG..', '....nn.Nn.gG..', '....nn.Nn.xxxx', '....nn.Nn.xGGx', '....nn.Nn.xGGx', '....nn.Nn.xxxx', '....kk.kk.k..k'].map(r => r.replace(/L/g, light).replace(/l/g, shirt));
    olTex(this, 'gd_trav0', trav('a', 'A'), M); olTex(this, 'gd_trav1', trav('c', 'C'), M);
    /* a red hard-shell suitcase lying across the lane, handle up; 22 x 12 */
    olTex(this, 'gd_bag', ['........ggg...........', '........g.g...........', 'RRRRRRRRRRRRRRRRRRRRRR', 'RrrrrrrrrrrrrrrrrrrrrD', 'RrYYrrrrrrrrrrrrrrrrrD', 'RrYYrrrrrrrrrrrrrrrrrD', 'RrrrrrrrrrrrrrrrrrrrrD', 'rDDDDDDDDDDDDDDDDDDDDD', '.kk................kk.'], M);
    /* a stanchion post (the belt between two posts is drawn as a band); 4 x 16 */
    olTex(this, 'gd_post', ['gwg', 'gGg', '.g.', '.g.', '.g.', '.g.', '.G.', '.g.', '.g.', '.g.', '.G.', 'gGg', 'xxx'], M);
    /* a cleaning cart: bin, mop, bottles, caster wheels; 24 x 26 */
    olTex(this, 'gd_cart', ['..........w.............', '..........G.............', '..........G..ee.........', '..........G..Ee..rr.....', '..........G..ee..Rr.....', 'yyyyyyyyyyyyyyyyyyyyyyyy', 'YyyyyyyyyyyyyyyyyyyyyyyR', 'YyyyyyyyyyyyyyyyyyyyyyyR', 'Yyyyyyxxxxxxxxxxyyyyyyy', 'YyyyyyxGGGGGGGGxyyyyyyyR', 'YyyyyyxGGGGGGGGxyyyyyyyR', 'YyyyyyxxxxxxxxxxyyyyyyyR', 'YyyyyyyyyyyyyyyyyyyyyyyR', 'RRRRRRRRRRRRRRRRRRRRRRRR', '.x....................x.', '.x....................x.', 'kkk..................kkk'], M);
  }
}
