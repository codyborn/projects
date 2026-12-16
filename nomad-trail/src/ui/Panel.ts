import Phaser from 'phaser';
import { PAL, txt, drawFrame, fitLabel, labelHeight, PAD, type Label, type FrameOpts } from './theme';
export interface PanelOpts { fill?: number; border?: number; alpha?: number; title?: string; titleColor?: number; strip?: number; shadow?: boolean; rivets?: boolean }
/** GBA dialog-box panel: drop shadow, dark outer line with notched corners, light inner line, corner rivets, and an
 *  optional darker title strip (opts.title) whose label wraps to the panel width. `inner` is the content box (local
 *  coords) below the strip; lay children out inside it with PAD to spare. */
export class Panel extends Phaser.GameObjects.Container {
  g: Phaser.GameObjects.Graphics; readonly w: number; readonly h: number; titleLabel?: Label; inner: { x: number; y: number; w: number; h: number };
  private fo: FrameOpts;
  constructor(scene: Phaser.Scene, x: number, y: number, w: number, h: number, opts: PanelOpts = {}) {
    super(scene, x, y); this.w = w; this.h = h; this.g = scene.add.graphics(); this.add(this.g);
    this.fo = { fill: opts.fill ?? PAL.night1, border: opts.border ?? PAL.gray1, alpha: opts.alpha, shadow: opts.shadow, rivets: opts.rivets, strip: opts.strip };
    let strip = 0;
    if (opts.title) {
      const t = txt(scene, w / 2, 0, opts.title, 8, opts.titleColor ?? PAL.sun2, { align: 'center' }).setOrigin(0.5, 0);
      fitLabel(t, w - 16 - 2 * PAD, 28); strip = Math.ceil(labelHeight(t)) + 6; t.setPosition(Math.round(w / 2), 3 + 4); this.titleLabel = t; this.add(t as any);
    }
    this.inner = drawFrame(this.g, 0, 0, w, h, { ...this.fo, title: strip || undefined });
    (this as any).__rect = { x: 0, y: 0, w, h };   /* layout audit reads this to check its contents fit */
    scene.add.existing(this);
  }
}
/** Full-screen dim layer that swallows input beneath a modal. */
export function dimmer(scene: Phaser.Scene, alpha = 0.6) {
  const r = scene.add.rectangle(0, 0, 360, 640, PAL.night0, alpha).setOrigin(0).setInteractive(); return r;
}
