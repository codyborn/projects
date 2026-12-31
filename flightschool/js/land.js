// Noise, and the shape and forest of the home valley. x east, z south, heights in metres above the valley floor.
import { clamp, smooth } from './glider.js';

export const SIZE = 6400, CELL = 12.5, GN = SIZE / CELL + 1, ASL = 520;

function hash(x, z) { let h = Math.imul(x, 374761393) + Math.imul(z, 668265263); h = Math.imul(h ^ (h >>> 13), 1274126177); return ((h ^ (h >>> 16)) >>> 0) / 4294967296; }
export function noise2(x, z) {
  const i = Math.floor(x), j = Math.floor(z), f = x - i, g = z - j, u = f * f * (3 - 2 * f), v = g * g * (3 - 2 * g);
  const a = hash(i, j), b = hash(i + 1, j), c = hash(i, j + 1), d = hash(i + 1, j + 1);
  return (a + (b - a) * u + (c - a) * v + (a - b - c + d) * u * v) * 2 - 1;
}
export const fbm = (x, z, n = 4) => { let s = 0, a = 0.5; for (let i = 0; i < n; i++) { s += a * noise2(x, z); x = x * 2.03 + 17.1; z = z * 2.03 - 9.7; a *= 0.5; } return s; };

export const riverX = z => -2050 + 130 * Math.sin(z / 420) + 60 * Math.sin(z / 170 + 1);
export const roadX = z => -1330 + 45 * Math.sin(z / 520 + 2);

// Places used by the lessons.
export const FIELD = { x: -1050, z: 60, r: 95 };             // main landing field, west of the ridge
export const HILL = { x: -1500, z: -1500, h: 48 };           // training hill, in the open valley
export const HILL_LZ = { x: -1905, z: -1500, r: 80 };
export const FLAT = { x: -1560, z: 900 };                    // open field for wing handling

export function rawHeight(x, z) {
  const spur = 70 * Math.sin(z / 330) + 40 * Math.sin(z / 137 + 2) + 90 * fbm(z / 700 + 3, 5.5, 2);
  const launchZone = Math.exp(-((z - 0) ** 2) / (2 * 190 ** 2));
  const xs = x + spur * (1 - launchZone);
  const crest = 430 + 70 * fbm(z / 900 + 1.3, 2.2, 2) * (1 - launchZone);
  // Main ridge: long west face, shorter lee side, then a higher range.
  const west = clamp((xs + 640) / 1080, 0, 1), up = west * west * (3 - 2 * west);
  let h = crest * (0.72 * up + 0.28 * Math.pow(west, 1.6));
  h -= smooth(520, 1250, xs) * (crest - 170);
  h += smooth(1500, 3000, x + 160 * fbm(z / 500, 9, 3)) * (560 + 380 * fbm(x / 800, z / 800 + 4, 3));
  h += smooth(-2550, -3300, x) * (260 + 170 * fbm(x / 600 + 8, z / 600, 3));
  const rough = smooth(-620, -200, x) * (1 - 0.92 * launchZone * smooth(-150, 60, x)) + smooth(-2600, -2900, x);
  h += rough * (34 * fbm(x / 210, z / 210, 4) + 9 * fbm(x / 60, z / 60, 3) * smooth(-500, -200, x));
  h += (1 - smooth(-900, -500, x)) * 3 * fbm(x / 260, z / 260, 2);
  const d = Math.hypot((x - HILL.x) / (x < HILL.x ? 1 : 1.25), (z - HILL.z) / 1.5);
  h += HILL.h * (1 - smooth(18, 205, d));
  h -= 5 * Math.exp(-(((x - riverX(z)) / 32) ** 2));
  return h;
}

// 0 = open ground. Used for trees and for ground colour.
export function forest(t, x, z) {
  const h = t.height(x, z), L = t.launch;
  if (Math.hypot(x - FIELD.x, (z - FIELD.z) / 1.3) < 230) return 0;
  if (Math.hypot(x - HILL.x, z - HILL.z) < 340 || Math.hypot(x - FLAT.x, z - FLAT.z) < 260) return 0;
  if (Math.abs(z - L.z) < 95 + Math.max(0, L.x - x) * 0.12 && x < L.x + 130 && x > L.x - 330) return 0;
  if (Math.abs(x - riverX(z)) < 45 || Math.abs(x - roadX(z)) < 25) return 0;
  const patch = fbm(x / 240 + 40, z / 240, 3);
  if (h < 14) return smooth(0.22, 0.34, patch) * 0.8;
  if (h > 720) return 0;
  return smooth(-0.16, 0.12, patch + (x < 420 ? 0.05 : 0.12) - smooth(330, 470, h) * smooth(300, 520, x) * (x < 700 ? 0.5 : 0));
}
