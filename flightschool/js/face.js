// Finds a face in a 128 x 128 picture.
import { OPS, OUT, WEIGHTS } from './face-model.js';
import { network } from './net.js';
const N = 128, run = network(OPS, WEIGHTS, N);

// rgba: 128 x 128 x 4 bytes. Returns every face as { x, y, w, h, score }, centre and size from 0 to 1, tilt of the eye line in radians, most certain first.
export function findFaces(rgba, least = 0.5) {
  const T = run(rgba, -1, 1), hits = [];
  for (const [si, bi] of [[0, 2], [1, 3]]) {
    const sc = T[OUT[si]], bx = T[OUT[bi]].d, [h, w, k] = sc.s;
    for (let n = 0; n < sc.d.length; n++) { const score = 1 / (1 + Math.exp(-sc.d[n])); if (score < least) continue; const cell = Math.floor(n / k), at = n * 16; hits.push({ x: (cell % w + 0.5) / w + bx[at] / N, y: (Math.floor(cell / w) + 0.5) / h + bx[at + 1] / N, w: bx[at + 2] / N, h: bx[at + 3] / N, tilt: Math.atan2(bx[at + 7] - bx[at + 5], bx[at + 6] - bx[at + 4]), score }); }
  }
  hits.sort((a, b) => b.score - a.score); const faces = [];
  while (hits.length) {   // blend the guesses that overlap the best one: steadier than the best guess alone
    const a = hits[0], sum = { x: 0, y: 0, w: 0, h: 0 }; let t = 0;
    for (let i = hits.length - 1; i >= 0; i--) { const b = hits[i], ox = Math.min(a.x + a.w / 2, b.x + b.w / 2) - Math.max(a.x - a.w / 2, b.x - b.w / 2), oy = Math.min(a.y + a.h / 2, b.y + b.h / 2) - Math.max(a.y - a.h / 2, b.y - b.h / 2), over = ox > 0 && oy > 0 ? ox * oy : 0; if (b !== a && over / (a.w * a.h + b.w * b.h - over) < 0.3) continue; for (const k in sum) sum[k] += b[k] * b.score; t += b.score; hits.splice(i, 1); }
    faces.push({ x: sum.x / t, y: sum.y / t, w: sum.w / t, h: sum.h / t, tilt: a.tilt, score: a.score });
  }
  return faces;
}
