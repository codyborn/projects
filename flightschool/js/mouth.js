// Measures how open a mouth is, in a 256 x 256 picture of one upright face.
import { OPS, OUT, WEIGHTS } from './mouth-model.js';
import { network } from './net.js';
const run = network(OPS, WEIGHTS, 256);
// The gap between the lips as a part of the mouth's width: near 0 when shut, over 0.5 when wide open. Null when no face is clear enough.
export function mouthOpen(rgba) {
  const T = run(rgba, 0, 1), p = T[OUT[0]].d, sure = 1 / (1 + Math.exp(-T[OUT[1]].d[0])), gap = (a, b) => Math.hypot(p[3 * a] - p[3 * b], p[3 * a + 1] - p[3 * b + 1]);
  return sure < 0.5 ? null : gap(0, 1) / gap(2, 3);
}
