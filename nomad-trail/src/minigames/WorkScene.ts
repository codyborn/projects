import Phaser from 'phaser';
import { PAL } from '../core/palette';
import { MINIGAME_KEYS, type MinigameLaunch, type Puzzle } from '../core/types';
import { MinigameFrame, W, H, normalizeLaunch, panel } from './_shared';
import { txt, drawFrame, tagRect, labelHeight, labelSize, pixMetrics, type Label } from '../ui/theme';
/** Cap height of a label's last line plus the lines above it: caps are 9 rows in 'pix7', 7 in 'pix' (the cell below is descender room). */
const inkH = (l: any) => { const m = pixMetrics(labelSize(l)), n = Math.max(1, Math.round(labelHeight(l) / m.lineH)); return (n - 1) * m.lineH + (m.key === 'pix7' ? 9 : 7) * m.scale; };
/** Centre a label's capitals on cy (top origin), so text sits mid-plate instead of riding high on its line gap. */
const vmid = <T,>(l: T, cy: number): T => { const o = l as any; o.setOrigin(o.originX, 0); o.y = Math.round(cy - inkH(o) / 2); return l; };
import { Button } from '../ui/Button';
import { drawPuzzleArt, buildWorkHero } from './work/puzzleArt';
import { SAMPLE_PUZZLE } from './work/sample';

/** A work day is a puzzle (Professor Layton style, themed to a software engineer at Uniswap): read, think, answer.
 *  Payload { puzzle: Puzzle; pay: number; day: number }. No timer. Score 100 = solved first try without the hint (PERFECT),
 *  60 = solved with the hint or on the second try, 0 = wrong twice (FAILED). The explain card holds until a tap, then the
 *  frame's result card holds until CONTINUE.
 *  Harness hooks: answer(indexOrValue), hint(), tapExplain(), frame.ready() / frame.proceed(). */
export class WorkScene extends Phaser.Scene {
  private frame!: MinigameFrame; private launch!: MinigameLaunch; private puzzle!: Puzzle;
  private hinted = false; private wrong = 0; private solved = false; private ended = false;
  private hintObjs: Phaser.GameObjects.GameObject[] = []; private explainTap?: () => void;
  private entry = ''; private display?: Label; private promptLabel?: Label; private scrollY = 0; private scrollMax = 0; private dragY?: number; private dragStart = 0;
  private choiceBtns: { btn: Button; idx: number; mark?: Phaser.GameObjects.Graphics }[] = []; private hintBtn?: Button;
  constructor() { super(MINIGAME_KEYS.work); }
  init(data: any) {
    this.launch = normalizeLaunch(data); const p = this.launch.payload || {};
    this.puzzle = p.puzzle && p.puzzle.prompt ? p.puzzle : SAMPLE_PUZZLE;
    this.hinted = false; this.wrong = 0; this.solved = false; this.ended = false; this.hintObjs = []; this.explainTap = undefined; this.entry = ''; this.scrollY = 0; this.scrollMax = 0; this.dragY = undefined; this.choiceBtns = [];
  }
  create() {
    this.frame = new MinigameFrame(this, this.launch, 'Work week'); this.cameras.main.setBackgroundColor(PAL.night1);
    this.frame.capSec = 100000;   // no clock: a puzzle is for thinking
    this.frame.scoreNow = () => (this.solved ? (this.hinted || this.wrong ? 60 : 100) : 0);
    this.buildPage(); this.frame.hud();
    const pay = Number(this.launch.payload?.pay) || 0;
    const days = Number(this.launch.payload?.days) || 0;
    buildWorkHero(this); this.frame.intro('The team needs your help with this one.', () => { /* the page is already up under the card */ }, { height: 330, hero: { key: 'wk_hero', scale: 3 }, extra: (s, add) => {
      const top = H / 2 - 165; const lines = [pay ? `Base pay $${pay} a day${days ? ` for ${days} day${days > 1 ? 's' : ''}` : ''}` : '', 'Solve it clean: +$100 a day', 'Need the hint: +$25 a day', 'Wrong twice: -$75 a day'].filter(Boolean);
      lines.forEach((ln, i) => add(txt(s, W / 2, top + 100 + i * 20, ln, 10, i === 0 ? PAL.white : i === 3 ? PAL.pink : PAL.neon, { align: 'center' }).setOrigin(0.5)));
    } });
    this.events.once(Phaser.Scenes.Events.SHUTDOWN, () => { this.hintObjs = []; this.choiceBtns = []; });
  }
  update(_t: number, dt: number) { this.frame.update(dt); }

  // ---------- page ----------
  private static readonly PY = 166; private static readonly PH = 176;
  private buildPage() {
    const pz = this.puzzle;
    // illustration in a framed window, then the title on its own strip
    const fg = this.add.graphics().setDepth(1); drawFrame(fg, 18, 30, W - 36, 104, { fill: PAL.night0, border: PAL.gray1 }); drawPuzzleArt(this, 22, 34, W - 44, 96, pz.art).setDepth(2);
    txt(this, W / 2, 149, pz.title.toUpperCase(), 12, PAL.sun2, { align: 'center', wrap: W - 48 }).setOrigin(0.5).setDepth(3);
    // parchment prompt panel with a masked, draggable text (a footer strip holds the drag hint, clear of the text)
    const py = WorkScene.PY, ph = WorkScene.PH; panel(this, 20, py, W - 40, ph, PAL.earth3, PAL.sun3, PAL.earth1).setDepth(1);
    const lbl = txt(this, 32, py + 10, pz.prompt, 10, PAL.ink, { align: 'left', wrap: W - 64 }).setOrigin(0, 0).setDepth(3); this.promptLabel = lbl;
    const fits = lbl.height <= ph - 20; const viewH = fits ? ph - 8 : ph - 26;
    const maskShape = this.make.graphics({}).fillStyle(0xffffff).fillRect(22, py + 4, W - 44, viewH); (lbl as any).setMask?.(maskShape.createGeometryMask());
    this.scrollMax = Math.max(0, lbl.height - (viewH - 10));
    if (this.scrollMax > 0) { const fy = py + ph - 13; const dg = this.add.graphics().setDepth(3); dg.fillStyle(PAL.earth2).fillRect(26, fy - 9, W - 52, 1); dg.fillStyle(PAL.earth1).fillTriangle(W - 40, fy - 3, W - 32, fy - 3, W - 36, fy + 3);   /* the down arrow is drawn: the font has no glyph for it */
      txt(this, W - 46, fy, 'drag ↓'.replace('↓', '').trim(), 8, PAL.earth1, { align: 'right' }).setOrigin(1, 0.5).setDepth(3); }
    const zone = this.add.zone(W / 2, py + ph / 2, W - 40, ph).setInteractive().setDepth(4);
    zone.on('pointerdown', (p: Phaser.Input.Pointer) => { this.dragY = p.y; this.dragStart = this.scrollY; });
    this.input.on('pointermove', (p: Phaser.Input.Pointer) => { if (this.dragY === undefined || !p.isDown) return; this.scrollTo(this.dragStart + (this.dragY - p.y)); });
    this.input.on('pointerup', () => { this.dragY = undefined; });
    // answers
    if (pz.kind === 'number') this.buildKeypad(); else this.buildChoices();
    // hint (one per puzzle)
    this.hintBtn = new Button(this, pz.kind === 'number' ? 98 : W / 2, 606, 'HINT', () => this.hint(), { w: pz.kind === 'number' ? 156 : 200, h: 44, size: 12, fill: PAL.dusk0, textColor: PAL.sun3 }).setDepth(3);
  }
  private scrollTo(v: number) { this.scrollY = Phaser.Math.Clamp(v, 0, this.scrollMax); if (this.promptLabel) this.promptLabel.y = WorkScene.PY + 10 - this.scrollY; }
  private buildChoices() {
    const ch = this.puzzle.choices ?? []; const top = 352, gap = 56;   // 50 px buttons: a long choice wraps inside the face
    ch.slice(0, 4).forEach((c, i) => {
      const y = top + i * gap + 25;
      const b = new Button(this, W / 2, y, `${'ABCD'[i]}.  ${c}`, () => this.answer(i), { w: W - 40, h: 50, size: 10, fill: PAL.night3 }).setDepth(3);
      this.choiceBtns.push({ btn: b, idx: i });
    });
  }
  private buildKeypad() {
    const dg = this.add.graphics().setDepth(3); drawFrame(dg, 20, 350, W - 40, 36, { fill: PAL.night0, border: PAL.gray0, rivets: false }); tagRect(dg, 20, 350, W - 40, 36);
    dg.fillStyle(PAL.night1); for (let x = 26; x < W - 26; x += 4) dg.fillRect(x, 380, 2, 1);   // an LCD underline
    this.display = txt(this, W - 32, 368, '_', 14, PAL.neon, { align: 'right' }).setOrigin(1, 0.5).setDepth(4);
    const keys = ['1', '2', '3', '4', '5', '6', '7', '8', '9', '.', '0', 'DEL']; const kw = 100, kh = 44, x0 = 70, y0 = 414;
    keys.forEach((k, i) => {
      const x = x0 + (i % 3) * (kw + 10), y = y0 + Math.floor(i / 3) * (kh + 4);
      new Button(this, x, y, k, () => this.key(k), { w: kw, h: kh, size: k === 'DEL' ? 10 : 14, fill: k === 'DEL' ? PAL.dusk0 : PAL.night3, textColor: k === 'DEL' ? PAL.sun1 : PAL.white, trigger: 'down' }).setDepth(3);
    });
    new Button(this, 262, 606, 'ENTER', () => this.submitNumber(), { w: 156, h: 44, size: 12, fill: PAL.sun0 }).setDepth(3);
    this.input.keyboard?.on('keydown', (e: KeyboardEvent) => { if (!this.frame.active || this.ended) return; if (/^[0-9.]$/.test(e.key)) this.key(e.key); else if (e.key === 'Backspace') this.key('DEL'); else if (e.key === 'Enter') this.submitNumber(); });
  }
  private key(k: string) {
    if (!this.frame.active || this.ended) return;
    if (k === 'DEL') this.entry = this.entry.slice(0, -1); else if (this.entry.length < 12 && !(k === '.' && this.entry.includes('.'))) this.entry += k;
    this.display?.setText(this.entry || '_');
  }
  private submitNumber() { if (!this.frame.active || this.ended || !this.entry) return; this.answer(Number(this.entry)); }

  // ---------- play ----------
  /** Show the one hint in a speech bubble; marks the attempt as hinted (max score 60). */
  hint() {
    if (!this.frame.active || this.ended || this.hinted) return; this.hinted = true;
    this.hintBtn?.setDisabled(true);
    const objs: Phaser.GameObjects.GameObject[] = [];
    objs.push(this.add.rectangle(W / 2, H / 2, W, H, PAL.night0, 0.55).setDepth(20).setInteractive());
    /* a speech bubble sized to the hint: HINT tag, the text wrapped inside, the close note, a tail toward the button */
    const g = this.add.graphics().setDepth(21); objs.push(g);
    const head = txt(this, 44, 0, 'HINT', 9, PAL.dusk2, { align: 'left' }).setOrigin(0, 0).setDepth(22); const body = txt(this, 44, 0, this.puzzle.hint, 10, PAL.ink, { align: 'left', wrap: W - 88 }).setOrigin(0, 0).setDepth(22);
    const close = txt(this, W / 2, 0, 'tap to close', 8, PAL.gray1, { align: 'center' }).setOrigin(0.5, 0).setDepth(22); objs.push(head, body, close);
    const ph = Math.max(12 + labelHeight(head) + 8 + labelHeight(body) + 14 + labelHeight(close) + 12, WorkScene.PH + 8), top = Math.round(WorkScene.PY + WorkScene.PH / 2 - ph / 2);   // at least as tall as the question card, centred on it: it hides the whole prompt
    drawFrame(g, 30, top, W - 60, ph, { fill: PAL.white, border: PAL.gray2, rivets: false }); tagRect(g, 30, top, W - 60, ph);
    g.fillStyle(PAL.ink).fillTriangle(58, top + ph - 1, 86, top + ph - 1, 60, top + ph + 18); g.fillStyle(PAL.white).fillTriangle(61, top + ph - 3, 82, top + ph - 3, 62, top + ph + 13);
    head.setPosition(44, top + 12); body.setPosition(44, top + 12 + labelHeight(head) + 8); close.setPosition(W / 2, top + ph - 12 - labelHeight(close));
    this.hintObjs = objs; const shut = () => { objs.forEach(o => o.destroy()); this.hintObjs = []; };
    (objs[0] as Phaser.GameObjects.Rectangle).once('pointerdown', shut);
  }
  /** Submit an answer: the choice index (kind 'choice') or the number (kind 'number'). */
  answer(v: number) {
    if (!this.frame.active || this.ended || this.hintObjs.length) return;
    const pz = this.puzzle; const ok = pz.kind === 'number' ? Math.round(v * 100) === Math.round(pz.answer * 100) : v === pz.answer;
    if (ok) { this.solved = true; this.frame.pulse(PAL.neon, 260); this.choiceBtns.forEach(b => { if (b.idx === v) this.markChoice(b, PAL.neon); }); this.time.delayedCall(350, () => this.explain(true)); return; }
    this.wrong += 1; this.frame.shake(160, 0.006);
    if (pz.kind === 'choice') { const b = this.choiceBtns.find(c => c.idx === v); if (b) { b.btn.setDisabled(true); b.btn.disableInteractive(); } }
    else { this.entry = ''; this.display?.setText('_'); }
    if (this.wrong >= 2) { this.time.delayedCall(400, () => this.explain(false)); return; }
    const t = txt(this, W / 2, 0, 'Not quite. One more try.', 10, PAL.pink, { align: 'center', wrap: W - 60 }).setOrigin(0.5, 0).setDepth(31); const tw = Math.ceil(t.width) + 24, th = Math.ceil(inkH(t)) + 16, cy = 82;   // over the illustration window, clear of the question card and the answers
    const tg = this.add.graphics().setDepth(30); drawFrame(tg, W / 2 - tw / 2, cy - th / 2, tw, th, { fill: PAL.night0, border: PAL.pink, rivets: false }); tagRect(tg, W / 2 - tw / 2, cy - th / 2, tw, th); (t as any).setX(W / 2); vmid(t, cy);
    this.tweens.add({ targets: [t, tg], alpha: 0, delay: 1300, duration: 400, onComplete: () => { t.destroy(); tg.destroy(); } });
  }
  /** The explanation card (SOLVED / NOT TODAY), held until a tap; then the frame's result card. */
  private explain(solved: boolean) {
    if (this.ended) return; this.ended = true; this.frame.pauseCap();
    const score = solved ? (this.hinted || this.wrong ? 60 : 100) : 0;
    const objs: Phaser.GameObjects.GameObject[] = [];
    const bg = this.add.rectangle(W / 2, H / 2, W, H, PAL.night0, 0.8).setDepth(40).setInteractive(); objs.push(bg);
    // size the card to its text: heading + score line (+ answer line when failed) + explanation + the tap hint
    const pg = this.add.graphics().setDepth(41); objs.push(pg);
    const body = txt(this, 40, 0, this.puzzle.explain, 10, PAL.ink, { align: 'left', wrap: W - 80 }).setOrigin(0, 0).setDepth(42); objs.push(body);
    const bodyTop = solved ? 76 : 96; const ph = Math.min(H - 60, bodyTop + labelHeight(body) + 48); const top = Math.round(H / 2 - ph / 2);
    body.setPosition(40, top + bodyTop);
    drawFrame(pg, 24, top, W - 48, ph, { fill: PAL.earth3, border: PAL.sun3 }); tagRect(pg, 24, top, W - 48, ph);
    const head = txt(this, W / 2, top + 28, solved ? 'SOLVED' : 'NOT TODAY', 18, solved ? PAL.grass0 : PAL.red, { align: 'center' }).setOrigin(0.5).setDepth(42); objs.push(head);
    this.tweens.add({ targets: head, scale: { from: 1.5, to: 1 }, duration: 260, ease: 'Back.Out' });
    objs.push(txt(this, W / 2, top + 52, solved ? (this.hinted ? 'solved with the hint' : this.wrong ? 'solved on the second try' : 'solved first try') : 'the answer was waiting for you', 9, PAL.earth1, { align: 'center' }).setOrigin(0.5).setDepth(42));
    if (!solved) { const pz = this.puzzle; objs.push(txt(this, W / 2, top + 72, `Answer: ${pz.kind === 'number' ? pz.answer : (pz.choices ?? [])[pz.answer] ?? ''}`, 10, PAL.dusk1, { align: 'center', wrap: W - 80 }).setOrigin(0.5).setDepth(42)); }
    const tap = txt(this, W / 2, top + ph - 22, 'tap to continue', 9, PAL.earth1, { align: 'center' }).setOrigin(0.5).setDepth(42); objs.push(tap);
    this.tweens.add({ targets: tap, alpha: 0.3, yoyo: true, repeat: -1, duration: 600 });
    let fired = false; const go = () => { if (fired) return; fired = true; this.explainTap = undefined; objs.forEach(o => o.destroy()); this.frame.finish(score, !solved); };
    this.explainTap = go; this.time.delayedCall(250, () => { if (!fired) { bg.once('pointerdown', go); this.input.keyboard?.once('keydown-SPACE', go); this.input.keyboard?.once('keydown-ENTER', go); } });
  }
  /** A right answer: a lit frame around the chosen button. */
  private markChoice(b: { btn: Button; mark?: Phaser.GameObjects.Graphics }, c: number) { const g = b.mark ?? this.add.graphics().setDepth(4); b.mark = g; g.lineStyle(2, c, 1).strokeRect(b.btn.x - (W - 40) / 2 - 3, b.btn.y - 28, W - 34, 56); }
  /** Harness: dismiss the explain card. */
  tapExplain() { this.explainTap?.(); }
}
