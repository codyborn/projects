import Phaser from 'phaser';
import { PAL, txt, type Label, statColor, lighter, darker, notchRect } from './theme';
/** Segmented stat bar (10 pips in an ink tray with notched corners) with a small label; color follows the value.
 *  Lit pips get a light top row and a dark base, empty pips read as recessed slots. */
export class Bar extends Phaser.GameObjects.Container {
  private g: Phaser.GameObjects.Graphics; private lbl: Label; private val: Label; private bw: number; private bh: number; private color?: number; private max: number;
  constructor(scene: Phaser.Scene, x: number, y: number, label: string, w = 100, h = 8, opts: { color?: number; max?: number } = {}) {
    super(scene, x, y); this.bw = w; this.bh = h; this.color = opts.color; this.max = opts.max ?? 100;
    this.lbl = txt(scene, 0, -2, label, 8, PAL.gray2); this.add(this.lbl as any);
    this.val = txt(scene, w, -2, '', 8, PAL.white).setOrigin(1, 0); this.add(this.val as any);
    this.g = scene.add.graphics(); this.add(this.g); scene.add.existing(this);
  }
  set(v: number, showValue = true) {
    const g = this.g; g.clear(); const y = 10; const pips = 10; const gap = 1; const filled = Math.round((v / this.max) * pips); const c = this.color ?? statColor(v);
    notchRect(g, -2, y - 2, this.bw + 4, this.bh + 4, PAL.ink, 1, 1); g.fillStyle(PAL.night0, 1).fillRect(-1, y - 1, this.bw + 2, this.bh + 2);
    for (let i = 0; i < pips; i++) {
      const x0 = Math.round((i * (this.bw + gap)) / pips), x1 = Math.round(((i + 1) * (this.bw + gap)) / pips) - gap, pw = x1 - x0;
      if (i < filled) { g.fillStyle(c, 1).fillRect(x0, y, pw, this.bh); g.fillStyle(lighter(c), 1).fillRect(x0, y, pw, 1); g.fillStyle(darker(c), 1).fillRect(x0, y + this.bh - 2, pw, 2); g.fillStyle(PAL.white, 1).fillRect(x0, y, 1, 1); }
      else { g.fillStyle(PAL.night2, 1).fillRect(x0, y, pw, this.bh); g.fillStyle(PAL.night1, 1).fillRect(x0, y, pw, 2); }
    }
    this.val.setText(showValue ? `${Math.round(v)}` : ''); this.val.setTint?.(filled <= 3 ? PAL.red : PAL.white);
    return this;
  }
}
