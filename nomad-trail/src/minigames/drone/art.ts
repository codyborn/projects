import Phaser from 'phaser';
import { PAL } from '../../core/palette';
import { px, P, outline, RAMPS } from '../../art/pixel';

/** Drone-flight pixel art: the drone (two rotor frames), the birds (two wing frames each), all char maps with a 1px ink
 *  outline; plus crisp helpers for the sky and the photo rings (no anti-aliased paths, palette only). */
function olTex(scene: Phaser.Scene, key: string, rows: string[], map: Record<string, number>) {
  if (scene.textures.exists(key)) return key; const w = Math.max(...rows.map(r => r.length)) + 2, h = rows.length + 2;
  return px(scene, key, w, h, ctx => { rows.forEach((r, y) => [...r].forEach((c, x) => { if (map[c] !== undefined) P(ctx, x + 1, y + 1, map[c]); })); outline(ctx, w, h, PAL.ink); });
}
/** A char map tilted by column shear (each column stepped up or down whole pixels, `t` px at the tips): a crisp stand-in
 *  for rotating the texture, which would smear the pixel grid. */
function tiltRows(rows: string[], t: number) {
  const w = Math.max(...rows.map(r => r.length)), cx = (w - 1) / 2, m = Math.abs(t), out = Array.from({ length: rows.length + 2 * m }, () => Array(w).fill('.'));
  rows.forEach((r, y) => [...r].forEach((c, x) => { if (c !== '.') out[y + m + Math.round(t * (x - cx) / cx)][x] = c; })); return out.map(r => r.join(''));
}
/** Texture key of the drone, rotor frame f, tilt -1..1 (negative = nose up). */
export const droneKey = (f: number, t: number) => `dr_drone${f}${t ? (t < 0 ? 'm' : 'p') + Math.abs(t) : ''}`;
export function buildDroneArt(scene: Phaser.Scene) {
  const D = { p: PAL.gray2, P: PAL.white, G: PAL.gray1, W: PAL.white, w: PAL.gray2, g: PAL.gray1, x: PAL.gray0, R: PAL.red, L: PAL.sky2, k: PAL.ink, s: PAL.sun2 };
  const body = ['....G.........G....', '..xGGGGGGGGGGGGGx..', '..WWWWWWWWWWWWWWw..', '..wwwwwwwwRwwwwwg..', '...gggggggggggggg..', '.......xxkLLk......', '....x...xkkk....x..', '...xx...........xx.'];
  [['PPpppp......PPpppp.', ...body], ['..Ppp..........Ppp.', ...body]].forEach((rows, f) => { for (let t = -1; t <= 1; t++) olTex(scene, droneKey(f, t), t ? tiltRows(rows, t) : rows, D); });
  const B = { B: PAL.gray2, b: PAL.gray1, W: PAL.white, Y: PAL.sun2, E: PAL.earth0, e: PAL.earth1, w: PAL.earth3, K: PAL.ink, k: PAL.night2, O: PAL.sun1, o: PAL.sun0, r: PAL.red };
  olTex(scene, 'dr_gull0', ['B.........B..', 'BB.......BB..', '.BBb...bBB...', '..BbWWWbB.....', '...WWWWWWYY...', '....bbWW......'], B);
  olTex(scene, 'dr_gull1', ['.............', '...WWWWWW.....', 'bBBBWWWWWWYY..', 'B..bbWWbBBBB..', '.......b...B..'], B);
  olTex(scene, 'dr_eagle0', ['EE..........EE..', 'eEEE......EEEe..', '.eeEEEwwwEEEe...', '...EEEwwwwWYY...', '.....EEEEE.YY...', '......ee.ee.....'], B);
  olTex(scene, 'dr_eagle1', ['................', '.....EEwwwwWYY..', 'eEEEEEEwwwwEYY..', 'EeeeeEEEEEeeeE..', 'e.....ee.ee...e.'], B);
  olTex(scene, 'dr_toucan0', ['......KK.......', '....KKKKKK.....', 'OOOOoKWKKKK....', '.ooooKKKKKKK...', '......KkkKKK...', '.......Wk..KK..', '........r......'], B);
  olTex(scene, 'dr_toucan1', ['...............', '....KKKKKK.....', 'OOOOoKWKKKKKK..', '.ooooKKKKKKKKK.', '......KkkKK....', '.......Wk......', '........r......'], B);
}
/** A banded sky from `top` to `bottom` along their palette ramp (when they share one), with 8 px ordered-dither seams. Drawn once. */
export function skyBands(g: Phaser.GameObjects.Graphics, top: number, bottom: number, y0: number, y1: number, w: number) {
  let stops = [top, bottom];
  for (const r of Object.values(RAMPS)) { const a = r.indexOf(top), b = r.indexOf(bottom); if (a >= 0 && b >= 0 && a !== b) { stops = a < b ? r.slice(a, b + 1) : r.slice(b, a + 1).reverse(); break; } }
  const n = stops.length, bh = (y1 - y0) / n;
  stops.forEach((c, i) => g.fillStyle(c).fillRect(0, Math.round(y0 + i * bh), w, Math.ceil(bh) + 1));
  for (let i = 1; i < n; i++) { const ys = Math.round(y0 + i * bh); g.fillStyle(stops[i - 1]);   // the band above bleeds into the one below: 75 %, 50 %, 25 % of 2 px cells
    for (let k = 0; k < 4; k++) for (let x = 0; x < w; x += 2) { const cell = (x / 2 + k) % 4; if ((k === 0 && cell !== 3) || (k === 1 && cell % 2 === 0) || (k === 2 && cell === 0) || (k === 3 && cell === 0 && x % 8 === 0)) g.fillRect(x, ys + k * 2, 2, 2); } }
}
/** A crisp 1px (or t px) line in the current fill colour: one square per step, no smoothed stroke. */
export function pixLine(g: Phaser.GameObjects.Graphics, x0: number, y0: number, x1: number, y1: number, t = 1) {
  const n = Math.max(1, Math.round(Math.max(Math.abs(x1 - x0), Math.abs(y1 - y0)))); for (let i = 0; i <= n; i++) g.fillRect(Math.round(x0 + (x1 - x0) * i / n), Math.round(y0 + (y1 - y0) * i / n), t, t); return g;
}
/** A crisp ring of thickness t (pixel squares along the circle). */
export function crispRing(g: Phaser.GameObjects.Graphics, cx: number, cy: number, r: number, t = 3) {
  const n = Math.max(16, Math.round(r * Math.PI * 2 / Math.min(1.5, t * 0.7)));   /* thin rings step finer so they stay unbroken */ for (let i = 0; i < n; i++) { const a = (i / n) * Math.PI * 2; g.fillRect(Math.round(cx + Math.cos(a) * r - t / 2), Math.round(cy + Math.sin(a) * r - t / 2), t, t); }
}
