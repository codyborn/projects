import Phaser from 'phaser';
import type { Label } from './theme';
/** Reveal text character by character; tap-to-skip via the returned skip(). Resolves when done.
 *  A wrapped label is laid out for the FULL text first, so words never jump to the next line mid-type. */
export function typewrite(scene: Phaser.Scene, label: Label, full: string, cps = 45): { done: Promise<void>; skip: () => void } {
  let i = 0, finished = false; let resolve!: () => void; const done = new Promise<void>(r => (resolve = r));
  label.setText(full); const wrapped: string = ((label as any)._maxWidth > 0 && (label as any).getTextBounds?.()?.wrappedText) || full;
  const shown = wrapped.length >= full.length ? wrapped : full;   /* same characters, with the wrap's line breaks in place of spaces */
  label.setText('');
  const ev = scene.time.addEvent({ delay: 1000 / cps, loop: true, callback: () => {
    i++; label.setText(shown.slice(0, i)); if (i >= shown.length) { ev.remove(); finished = true; label.setText(full); resolve(); } } });
  const skip = () => { if (finished) return; ev.remove(); label.setText(full); finished = true; resolve(); };
  return { done, skip };
}
