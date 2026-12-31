// Shared by the scene files: places and movements. A scene is a place and a list of steps. A step has a short text, a camera
// [angle, height angle, distance, target, field of view], labels [target, text, kind], and act(o, t, S), which poses the pilot at time t.
// Positions are [right, up, forward] of the place, in metres. Angles in act are radians, right is positive. bad: the replay of what goes wrong.
import { clamp, smooth } from './glider.js';
import { FIELD, FLAT, riverX } from './land.js';
import { SITES } from './sites.js';

export const PLACES = {
  flat: { site: 'valley', at: () => FLAT }, hill: { site: 'valley', at: t => t.hillLaunch }, ridge: { site: 'valley', at: t => t.launch }, crest: { site: 'valley', at: t => ({ x: t.launch.x + 190, z: 0 }) }, field: { site: 'valley', at: () => FIELD },
  river: { site: 'valley', at: () => ({ x: riverX(60) + 6, z: 60 }) }, sea: { site: 'coast', at: () => ({ x: SITES.coast.foot(-560) - 160, z: -560 }) },
  coast: { site: 'coast', at: t => t.launch }, cliff: { site: 'coast', at: () => ({ x: SITES.coast.foot(-560) + 62, z: -560 }) }, top: { site: 'coast', at: () => SITES.coast.field },
  desert: { site: 'desert', at: t => t.launch }, lake: { site: 'desert', at: () => SITES.desert.field }, alpine: { site: 'alpine', at: t => t.launch }, alpfield: { site: 'alpine', at: () => SITES.alpine.field },
};
export const V = 10.5, SINK = 1.15, PI = Math.PI, sin = Math.sin, cos = Math.cos, mix = (a, b, k) => a + (b - a) * k, up01 = smooth;
export const set = (o, x) => Object.assign(o, x);
export const other = (o, k, x) => { o.more[k] = { col: [0, 0], gnd: false, stand: 0, ...x }; return o.more[k]; };
// ---- Movements ----
export const walk = (o, d, v = 1.4) => set(o, { stride: d * 2.3, speed: clamp(v / 4.5, 0, 1) });
export const lay = o => set(o, { laid: true, psi: -1.5, bl: 0, br: 0 });
export const fly = (o, t, { v = V, s = SINK, from = [0, 40, 40], h = 0 } = {}) => set(o, { gnd: false, stand: 0, h, p: [from[0] + sin(h) * v * t, from[1] - s * t, from[2] + cos(h) * v * t] });
// Circles about c. dir 1 turns right.
export const circle = (o, t, { c, R = 22, v = V, dir = 1, climb = 0, a0 = 0 }) => { const a = a0 + dir * v / R * t; return set(o, { gnd: false, stand: 0, h: a, bank: dir * Math.atan(v * v / 9.81 / R), p: [c[0] - dir * R * cos(a), c[1] + climb * t, c[2] + dir * R * sin(a)] }); };
// Follows points at a steady speed and points the nose along the way, or along `crab` radians off it.
export function follow(o, t, pts, v = V, crab = 0) {
  let d = v * t, i = 0; const len = k => Math.hypot(pts[k + 1][0] - pts[k][0], pts[k + 1][2] - pts[k][2]); while (i < pts.length - 2 && d > len(i)) d -= len(i++);
  const k = Math.min(1, d / len(i)), a = pts[i], b = pts[i + 1], hd = j => Math.atan2(pts[j + 1][0] - pts[j][0], pts[j + 1][2] - pts[j][2]), D = (x, y) => Math.atan2(sin(y - x), cos(y - x)); let h = hd(i), bank = 0;
  const e = 12 / len(i); if (k > 1 - e && i < pts.length - 2) { const w = D(h, hd(i + 1)), q = (k - 1 + e) / e; h += w * q / 2; bank = clamp(w, -1, 1) * 0.45 * q; } else if (k < e && i > 0) { const w = D(hd(i - 1), h), q = 1 - k / e; h -= w * q / 2; bank = clamp(w, -1, 1) * 0.45 * q; }
  return set(o, { gnd: false, stand: 0, h: h + crab, bank, p: a.map((x, j) => mix(x, b[j], k)) });
}
// A run down the slope and off it. Times in seconds.
export function launch(o, t, S, { off = 3.4, v = 5, sink = 0.9, vf = 8.5 } = {}) {
  const run = q => v * q * q / (2 * 1.6) * (q < 1.6 ? 1 : 0) + (q >= 1.6 ? v * (q - 0.8) : 0), d = run(Math.min(t, off));
  if (t < off) return walk(set(o, { p: [0, 0, d], lean: -0.22 * smooth(0, 1, t), bl: 0.12, br: 0.12 }), d, Math.min(5, t * 3));
  const q = t - off, f = d + v * q + (vf - v) * (q < 2 ? q * q / 4 : q - 1); return set(o, { gnd: false, stand: 1 - smooth(2, 4, q), stride: d * 2.3 + q * 4, speed: 1 - smooth(0.6, 1.6, q), p: [0, S.ground(0, d) + 0.95 - sink * q + 0.3 * smooth(0, 1, q), f] });
}
// The last seconds of a landing on flat ground. flare: height of the feet when the brakes go down. null: never.
export function landing(o, t, { flare = 1.2, v = 9, from = 7, f0 = -26, deep = 1 } = {}) {
  const s = 1.3, tf = flare === null ? 1e9 : (from - flare) / s, g0 = 0.9;
  if (t < tf && from - s * t > 0) return set(o, { gnd: false, stand: smooth(from, 2, from - s * t), p: [0, g0 + from - s * t, f0 + v * t], bl: 0, br: 0, phase: 'glide' });
  if (flare === null) { const th = from / s; return set(o, { p: [0, 0, f0 + v * th], q: t - th, phase: 'hit' }); }
  const q = t - tf, x = f0 + v * tf, slow = 1.6, d = q < slow ? v * q - (v - 1.5) * q * q / (2 * slow) : v * slow - (v - 1.5) * slow / 2, b = Math.min(1, q / 1.1) * deep, h = flare - s * (q < slow ? q - q * q * 0.36 / slow : slow * 0.64);
  return set(o, { gnd: h <= 0, stand: 1, p: [0, g0 + h, x + d + (q > slow ? 1.2 * (1 - Math.exp(-(q - slow))) : 0)], bl: b, br: b, h0: h, q, phase: h <= 0 ? 'down' : 'flare', ...(h <= 0 && q < slow + 1.2 ? { stride: q * 8, speed: 0.5 * (1 - smooth(slow, slow + 1.2, q)) } : {}) });
}
// The wind sock beside the ridge launch.
export const SOCK = S => [24, S.ground(24, 14) + 5, 14.5];
export const wind = (S, at, len = 3, w = 0.07, c = 'blue') => S.arrow([at[0], at[1], at[2] + len], at, c, w);
// Arrows that keep rising inside a column.
export function rising(S, t, { at, h = 60, r = 6, n = 7, len = 5, lean = 0, c = 'orange', w = 0.25, sp = 0.12 }) { for (let i = 0; i < n; i++) { const u = (i / n + t * sp) % 1, a = i * 2.4, y = u * h, q = [at[0] + cos(a) * r, at[1] + y, at[2] + sin(a) * r - lean * y]; S.arrow(q, [q[0], q[1] + len, q[2] - lean * len], c, w); } }
export const s = (name, text, cam, x = {}) => ({ name, text, cam, ...x });
export const upright = o => set(o, { bl: 0.12, br: 0.12 });

export const fixed = v => v.toFixed(0);
// Falls forward after a hard touch: q seconds since the hit.
export const tumble = (o, q) => set(o, { gnd: false, stand: 1, lean: -1.35 * smooth(0, 0.7, q), bl: 0.2, br: 0.2, psi: 1.2 * smooth(0.1, 1.4, q), inflate: 1 - 0.7 * smooth(0.6, 1.8, q), p: [o.p[0], 0.95 - 0.62 * smooth(0, 0.6, q), o.p[2]] });
