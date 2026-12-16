import Phaser from 'phaser';
import { PAL, txt, drawFrame, labelWidth, labelHeight, PAD } from './theme';
/** Bottom toast: a small dialog box (bordered in the message color) that slides up, holds, fades. Stacks by delaying.
 *  The message wraps inside the box (max 300 px wide); the box grows to fit it. */
let queue = 0;
export function toast(scene: Phaser.Scene, message: string, color: number = PAL.white, hold = 1600) {
  const delay = queue * 400; queue++;
  scene.time.delayedCall(delay, () => {
    const c = scene.add.container(180, 640).setDepth(1000);
    const t = txt(scene, 0, 0, message, 10, color, { align: 'center', wrap: 300 - 2 * (PAD + 8) }).setOrigin(0.5);
    const w = Math.max(120, Math.ceil(labelWidth(t)) + 2 * (PAD + 8)), h = Math.max(34, Math.ceil(labelHeight(t)) + 2 * (PAD + 6));
    const g = scene.add.graphics(); drawFrame(g, -w / 2, -h / 2, w, h, { fill: PAL.night0, border: color, alpha: 0.96, rivets: w >= 160 });
    t.setPosition(0, 1); c.add([g, t as any]); (c as any).__rect = { x: -w / 2, y: -h / 2, w, h };
    const y = Math.min(560, 640 - 18 - h / 2 - 4);
    scene.tweens.add({ targets: c, y, duration: 220, ease: 'Back.Out' });
    scene.tweens.add({ targets: c, alpha: 0, y: y - 20, delay: 220 + hold, duration: 300, onComplete: () => { c.destroy(); queue = Math.max(0, queue - 1); } });
  });
}
