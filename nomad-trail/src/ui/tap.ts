import Phaser from 'phaser';

/** Fire `fn` on pointerup only when the same press also started on `obj`. Without this a finger that went down
 *  elsewhere (dragging the city list, say) and lifted over a button would press it. Each press has its own
 *  downTime, so a stale record from an earlier press can never match. */
export function onTap(obj: Phaser.GameObjects.GameObject, fn: (ptr: Phaser.Input.Pointer) => void) {
  let down = -1;
  obj.on('pointerdown', (ptr: Phaser.Input.Pointer) => { down = ptr.downTime; });
  obj.on('pointerup', (ptr: Phaser.Input.Pointer) => { const ok = down === ptr.downTime; down = -1; if (ok) fn(ptr); });
}
/** True when this pointerup belongs to a press that began on the object (for handlers that do more than tap). */
export function pressedHere(obj: Phaser.GameObjects.GameObject) {
  const o = obj as any; if (!o.__tapWatch) { o.__tapWatch = true; obj.on('pointerdown', (p: Phaser.Input.Pointer) => { o.__down = p.downTime; }); }
  return (ptr: Phaser.Input.Pointer) => { const ok = o.__down === ptr.downTime; o.__down = -1; return ok; };
}
