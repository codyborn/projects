import { Color, Vector2, Vector3, type Group } from 'three';
import { mover } from './animated';
import { TEX, v, xf, Kit, type Paint } from './core';
import { box, cone, cyl, hemisphere, slab, tube } from './shapes';
import { C } from './colors';
import { insideOutline, laidLine, path, shoreDistance } from './terrain';
import { bead, block, hash, noise } from './sculpt';

/**
 * Set dressing shared by the detailed islands: city blocks, traffic, boats,
 * stalls, benches, and trees scattered clear of the buildings.
 */

/** Corners as [x, z], for `slab`, `step` and `pond`. */
export const poly = (pts: [number, number][]) => pts.map(([x, z]) => new Vector2(x, z));
/** A rectangle outline centred at (x, z). */
export const rectOutline = (x: number, z: number, w: number, d: number, ry = 0) =>
  poly(([[-w / 2, d / 2], [w / 2, d / 2], [w / 2, -d / 2], [-w / 2, -d / 2]] as [number, number][]).map(([a, b]) => [x + a * Math.cos(ry) + b * Math.sin(ry), z - a * Math.sin(ry) + b * Math.cos(ry)]));

/** Paving laid flush on the ground at `y`: a square, a car park, a quay. */
export function paving(k: Kit, outline: Vector2[], y: number, paint: Paint, lift = 0.006) {
  k.add(slab(outline, y - 0.012, y + lift, 0.002), paint);
}

export interface TowerBlockOptions {
  w?: number;
  d?: number;
  h?: number;
  ry?: number;
  wall?: Paint;
  glass?: Paint;
  /** 'grid' punches windows, 'bands' runs ribbon windows, 'curtain' is all glass with mullions. */
  skin?: 'grid' | 'bands' | 'curtain';
  /** Narrower tiers on top, as [height, width factor]. */
  tiers?: [number, number][];
  /** Rooftop: plant room, helipad ring, water tank, garden. */
  top?: 'plant' | 'pad' | 'tank' | 'garden' | 'none';
  /** Balcony slabs across the front, in this paint. */
  balconies?: Paint;
}

/** An office or apartment block facing +z before `ry`. Returns the roof height. */
export function towerBlock(k: Kit, x: number, y: number, z: number, o: TowerBlockOptions = {}): number {
  const wall = o.wall ?? '#e6e2d8', glass = o.glass ?? '#5f9cc4', skin = o.skin ?? 'grid';
  let top = 0;
  k.footprint('structure', () => k.group(xf(x, y, z, 1, [0, o.ry ?? 0, 0]), () => {
    const w0 = o.w ?? 0.11, d0 = o.d ?? 0.1;
    const tiers: [number, number][] = [[o.h ?? 0.4, 1], ...(o.tiers ?? [])];
    k.add(block(w0 + 0.012, 0.014, d0 + 0.012, 0.002), '#a9a59c', xf(0, 0.007, 0));
    tiers.forEach(([h, f], ti) => {
      const w = w0 * f, d = d0 * f;
      k.add(block(w, h, d, 0.003), skin === 'curtain' ? glass : wall, xf(0, top + h / 2, 0), skin === 'curtain' ? 'glass' : 'solid');
      const floors = Math.max(1, Math.round(h / 0.032)), fh = h / floors;
      for (const [fw, dist, ry] of [[w, d / 2, 0], [d, w / 2, Math.PI / 2], [w, d / 2, Math.PI], [d, w / 2, -Math.PI / 2]]) {
        k.group(xf(0, top, 0, 1, [0, ry, 0]), () => {
          const cols = Math.max(2, Math.round(fw / 0.024)), cw = fw / cols;
          if (skin === 'curtain') {
            for (let i = 0; i <= cols; i++) k.add(box(), wall, xf(-fw / 2 + i * cw, h / 2, dist, [0.0022, h, 0.004]));
            for (let f2 = 1; f2 <= floors; f2++) k.add(box(), wall, xf(0, f2 * fh - 0.001, dist, [fw, 0.003, 0.005]));
            return;
          }
          for (let f2 = 0; f2 < floors; f2++) {
            const wy = (f2 + 0.55) * fh;
            if (skin === 'bands') k.add(box(), glass, xf(0, wy, dist, [fw * 0.94, fh * 0.52, 0.004]), 'glass');
            else for (let i = 0; i < cols; i++) k.add(box(), glass, xf(-fw / 2 + (i + 0.5) * cw, wy, dist, [cw * 0.6, fh * 0.6, 0.004]), 'glass');
            if (o.balconies && ry === 0 && f2) k.add(box(), o.balconies, xf(0, f2 * fh, dist + 0.008, [fw * 0.96, 0.006, 0.018]));
          }
        });
      }
      top += h;
      const rim = new Color(wall).multiplyScalar(0.93);
      for (const s of [-1, 1]) {
        k.add(box(), rim, xf(0, top + 0.004, (s * d) / 2, [w + 0.004, 0.01, 0.005]));
        k.add(box(), rim, xf((s * w) / 2, top + 0.004, 0, [0.005, 0.01, d]));
      }
      if (ti < tiers.length - 1) return;
      const kind = o.top ?? 'plant';
      if (kind === 'plant') {
        k.add(block(w * 0.42, 0.022, d * 0.4, 0.002), '#b8bcc0', xf(-w * 0.12, top + 0.011, -d * 0.1));
        k.add(box(), '#8e959b', xf(w * 0.25, top + 0.007, d * 0.18, [w * 0.2, 0.014, d * 0.2]));
      } else if (kind === 'pad') {
        k.add(cyl(1, 1, 16), '#7f868c', xf(0, top + 0.005, 0, [w * 0.36, 0.01, w * 0.36]));
        k.add(cyl(1, 1, 16), '#f3f3ee', xf(0, top + 0.0105, 0, [w * 0.25, 0.002, w * 0.25]));
        k.add(cyl(1, 1, 16), '#7f868c', xf(0, top + 0.011, 0, [w * 0.2, 0.0024, w * 0.2]));
      } else if (kind === 'tank') {
        for (const [a, b] of [[-1, -1], [1, -1], [-1, 1], [1, 1]]) k.add(box(), '#5a4636', xf(a * 0.009, top + 0.01, b * 0.009, [0.0025, 0.02, 0.0025]));
        k.add(cyl(1, 1, 10), '#8a5f40', xf(0, top + 0.033, 0, [0.0155, 0.028, 0.0155]));
        k.add(cone(10), '#5a4030', xf(0, top + 0.047, 0, [0.0175, 0.013, 0.0175]));
      } else if (kind === 'garden') for (let i = 0; i < 6; i++) k.add(bead(), i % 2 ? '#5cab42' : '#78c052', xf((hash(i, 3) - 0.5) * w * 0.7, top + 0.008, (hash(i, 7) - 0.5) * d * 0.7, 0.013));
    });
  }));
  return y + top;
}

/** A small car, nose toward +x, about 0.08 long. Add in place, or bake with `Kit.model` for `mover`. */
export function car(k: Kit, paint: Paint = C.red, o: { kind?: 'hatch' | 'van' | 'taxi' | 'pickup' | 'sport' } = {}) {
  const kind = o.kind ?? 'hatch', low = kind === 'sport' ? 0.8 : 1;
  k.add(block(0.082, 0.018 * low, 0.036, 0.005), paint, xf(0, 0.0165 * low + 0.002, 0));
  if (kind === 'van') {
    k.add(block(0.07, 0.026, 0.035, 0.004), paint, xf(-0.005, 0.036, 0));
    k.add(box(), '#bfe0f0', xf(0.0305, 0.038, 0, [0.002, 0.013, 0.028]), 'glass');
    k.add(box(), '#bfe0f0', xf(0.016, 0.039, 0, [0.022, 0.011, 0.036]), 'glass');
  } else {
    const cx = kind === 'pickup' ? 0.008 : -0.006, l = kind === 'pickup' ? 0.026 : 0.044;
    k.add(block(l, 0.015 * low, 0.031, 0.005), '#26384a', xf(cx, 0.0325 * low, 0), 'glass');
    k.add(block(l * 0.8, 0.004, 0.029, 0.002), paint, xf(cx - 0.001, 0.0405 * low, 0));
  }
  if (kind === 'taxi') k.add(box(), '#fff3c0', xf(-0.006, 0.0455, 0, [0.006, 0.006, 0.016]), 'glass');
  for (const x of [-0.025, 0.026]) k.add(cyl(1, 1, 10), '#26262b', xf(x, 0.0085, 0, [0.0085, 0.038, 0.0085], [Math.PI / 2, 0, 0]));
  for (const s of [-1, 1]) {
    k.add(box(), '#fff6d2', xf(0.041, 0.019 * low, s * 0.012, [0.002, 0.005, 0.007]), 'glass');
    k.add(box(), '#d8342c', xf(-0.041, 0.019 * low, s * 0.012, [0.002, 0.004, 0.007]), 'glass');
  }
}

/** A city bus or coach, nose toward +x, about 0.15 long. */
export function bus(k: Kit, paint: Paint = '#2f74c8', decks = 1, stripe: Paint = '#f6f3ea') {
  const h = 0.036 * decks + 0.008;
  k.add(block(0.15, h, 0.042, 0.005), paint, xf(0, 0.01 + h / 2, 0));
  for (let q = 0; q < decks; q++) {
    k.add(box(), '#a9d2e8', xf(0.002, 0.034 + q * 0.036, 0, [0.136, 0.014, 0.0435]), 'glass');
    for (let i = 0; i < 6; i++) k.add(box(), paint, xf(-0.055 + i * 0.0225, 0.034 + q * 0.036, 0, [0.003, 0.014, 0.0445]));
    k.add(box(), '#a9d2e8', xf(0.0745, 0.034 + q * 0.036, 0, [0.002, 0.016, 0.034]), 'glass');
  }
  k.add(box(), stripe, xf(0, 0.0215, 0, [0.151, 0.003, 0.0432]));
  for (const x of [-0.045, 0.046]) k.add(cyl(1, 1, 10), '#26262b', xf(x, 0.0095, 0, [0.0095, 0.044, 0.0095], [Math.PI / 2, 0, 0]));
}

/** A paved road with a dashed centre line. Same rules as `path`; `y` of the points should sit about 0.006 above the ground. */
export function road(k: Kit, pts: Vector3[], width = 0.09, o: { paint?: Paint; dash?: Paint | null; fit?: boolean; reach?: number } = {}) {
  path(k, pts, width, o.paint ?? '#5f646d', { fit: o.fit, reach: o.reach });
  k.roads.push({ line: laidLine(k, pts, width, { reach: o.reach, fit: o.fit }), width });
  if (o.dash === null) return;
  const shore = k.shore;
  for (let i = 0; i < pts.length - 1; i++) {
    const a = pts[i], b = pts[i + 1], n = Math.max(1, Math.round(a.distanceTo(b) / 0.07));
    for (let j = 0; j < n; j++) {
      // The road is a spline; stay close to it on gentle bends.
      const p = spline(pts, i, (j + 0.5) / n), q = spline(pts, i, (j + 0.6) / n);
      if (shore && shoreDistance(shore, p.x, p.z) < 0.03) continue;
      k.add(box(), o.dash ?? '#f3e6b8', xf(p.x, p.y + 0.0022, p.z, [0.03, 0.001, 0.0035], [0, -Math.atan2(q.z - p.z, q.x - p.x), 0]));
    }
  }
}
function spline(pts: Vector3[], i: number, t: number) {
  const g = (n: number) => pts[Math.max(0, Math.min(pts.length - 1, n))];
  const [a, b, c, d] = [g(i - 1), g(i), g(i + 1), g(i + 2)];
  const f = (p: number, q: number, r: number, s: number) => q + 0.5 * t * (r - p + t * (2 * p - 5 * q + 4 * r - s + t * (3 * (q - r) + s - p)));
  return v(f(a.x, b.x, c.x, d.x), f(a.y, b.y, c.y, d.y), f(a.z, b.z, c.z, d.z));
}

/**
 * Drive `model` one way along whichever road `lane` runs beside, keeping its
 * side of the road, and vanish at the end. `lane` only says which road, which
 * side and which direction; the line driven is the road as drawn.
 */
export function traffic(k: Kit, model: Group, lane: Vector3[], o: { speed?: number } = {}) {
  const core = lane.length > 2 ? lane.slice(1, -1) : lane;
  const nearest = (line: Vector3[], p: Vector3) => {
    let best = 0, d = Infinity;
    line.forEach((q, i) => { const e = Math.hypot(q.x - p.x, q.z - p.z); if (e < d) [d, best] = [e, i]; });
    return { i: best, d };
  };
  const side = (line: Vector3[], i: number) => {
    const a = line[Math.max(0, i - 1)], b = line[Math.min(line.length - 1, i + 1)], l = Math.hypot(b.x - a.x, b.z - a.z) || 1;
    return { x: -(b.z - a.z) / l, z: (b.x - a.x) / l };
  };
  const score = (line: Vector3[]) => core.reduce((s, p) => s + nearest(line, p).d, 0) / core.length;
  const found = k.roads.filter((r) => r.line.length > 3).sort((a, b) => score(a.line) - score(b.line))[0];
  if (!found || score(found.line) > found.width) return mover(k, model, lane, { speed: o.speed });
  const { line, width } = found;
  let off = 0;
  for (const p of core) {
    const { i } = nearest(line, p), n = side(line, i);
    off += ((p.x - line[i].x) * n.x + (p.z - line[i].z) * n.z) / core.length;
  }
  off = Math.max(-width * 0.34, Math.min(width * 0.34, off));
  const pts = line.map((p, i) => { const n = side(line, i); return v(p.x + n.x * off, p.y + 0.002, p.z + n.z * off); });
  if (nearest(line, lane[0]).i > nearest(line, lane[lane.length - 1]).i) pts.reverse();
  mover(k, model, pts, { speed: o.speed });
}

const triangle = (p: number[]) => slab([new Vector2(p[0], -p[1]), new Vector2(p[2], -p[3]), new Vector2(p[4], -p[5])], -0.0008, 0.0008, 0).rotateX(Math.PI / 2);

/** A sailing boat, bow toward +x, about 0.15 long; sits with its waterline at y = 0. For `bob` or `mover`. */
export function sailboat(k: Kit, hull: Paint = '#fffaf0', main: Paint = '#ffffff', jib: Paint = '#f05a3c') {
  k.add(slab(poly([[0.078, 0], [0.034, 0.022], [-0.058, 0.02], [-0.058, -0.02], [0.034, -0.022]]), -0.02, 0.022, 0.004, 0.2), hull);
  k.add(box(), '#b98a5a', xf(-0.012, 0.0225, 0, [0.07, 0.002, 0.026]));
  k.add(cyl(1, 1, 5), '#dfe3e6', xf(0.01, 0.11, 0, [0.002, 0.18, 0.002]));
  k.add(triangle([0.006, 0.035, -0.055, 0.035, 0.008, 0.198]), main);
  k.add(triangle([0.016, 0.032, 0.073, 0.027, 0.012, 0.175]), jib);
}

/** An open boat (rowing boat, panga, gondola-ish), bow toward +x, about 0.11 long. */
export function rowboat(k: Kit, hull: Paint = '#2f86b8', inside: Paint = '#c9955c') {
  const o = poly([[0.06, 0], [0.03, 0.018], [-0.045, 0.017], [-0.052, 0], [-0.045, -0.017], [0.03, -0.018]]);
  k.add(slab(o, -0.012, 0.016, 0.003, 0.25), hull);
  k.add(slab(o.map((p) => p.clone().multiplyScalar(0.84)), 0.012, 0.0168, 0), inside);
  for (const x of [-0.022, 0.012]) k.add(box(), '#8a5a36', xf(x, 0.019, 0, [0.008, 0.003, 0.031]));
}

/** A market stall facing +z before `ry`, with a striped awning and something on the counter. */
export function stall(k: Kit, x: number, y: number, z: number, awning: Paint = '#e2542c', o: { ry?: number; goods?: Paint[]; s?: number } = {}) {
  const goods = o.goods ?? ['#e0412f', '#ffd23f', '#7cc04a', '#f47a2c'];
  k.footprint('prop', () => k.group(xf(x, y, z, o.s ?? 1, [0, o.ry ?? 0, 0]), () => {
    k.add(block(0.07, 0.022, 0.03, 0.002), '#b07440', xf(0, 0.014, 0));
    for (let i = 0; i < 6; i++) k.add(bead(), goods[i % goods.length], xf(-0.027 + i * 0.011, 0.028, 0.002, 0.0058));
    for (const s of [-1, 1]) k.add(cyl(1, 1, 4), '#e4dfd4', xf(s * 0.033, 0.035, -0.012, [0.0016, 0.07, 0.0016]));
    for (let i = 0; i < 6; i++) k.add(box(), i % 2 ? '#fff8ec' : awning, xf(-0.03 + i * 0.0122, 0.066, 0.002, [0.0122, 0.003, 0.046], [0.3, 0, 0]));
  }));
}

/** A slatted bench facing +z before `ry`. */
export function bench(k: Kit, x: number, y: number, z: number, ry = 0, paint: Paint = '#b98a5a') {
  k.group(xf(x, y, z, 1, [0, ry, 0]), () => {
    k.add(box(), paint, xf(0, 0.014, 0, [0.05, 0.004, 0.015]));
    k.add(box(), paint, xf(0, 0.023, -0.008, [0.05, 0.012, 0.003]));
    for (const s of [-1, 1]) k.add(box(), '#4a4a50', xf(s * 0.02, 0.006, 0, [0.003, 0.014, 0.012]));
  });
}

/** A light broadleaf tree: trunk and four puffs of leaf. */
export function leafy(k: Kit, x: number, y: number, z: number, h = 0.12, i = 0, paints: Paint[] = ['#6aa842', '#7dbb4c', '#5b9a3a']) {
  k.add(cyl(0.7, 1, 5), '#8a6242', xf(x, y + h * 0.25, z, [h * 0.05, h * 0.5, h * 0.05]));
  const a = i * 1.7;
  for (const [dx, dy, dz, r] of [[0, 0.76, 0, 0.27], [0.17, 0.62, 0.08, 0.21], [-0.16, 0.64, -0.05, 0.21], [0.01, 0.6, -0.17, 0.19]])
    k.add(bead(), paints[(i + (dy > 0.7 ? 0 : 1)) % paints.length], xf(x + (dx * Math.cos(a) + dz * Math.sin(a)) * h, y + dy * h, z + (dz * Math.cos(a) - dx * Math.sin(a)) * h, r * h, [0, a, 0]));
}

/** A light conifer: three or four tiers of cone, with snow on them if asked. */
export function fir(k: Kit, x: number, y: number, z: number, h = 0.14, i = 0, snow = false, paint: Paint = '#3f7f42') {
  k.add(cyl(1, 1, 5), '#6e4a30', xf(x, y + h * 0.09, z, [h * 0.045, h * 0.18, h * 0.045]));
  const c = new Color(paint).multiplyScalar(0.9 + hash(i, 5) * 0.25);
  for (let t = 0; t < 4; t++) {
    const r = h * (0.27 - t * 0.058), at = y + h * (0.14 + t * 0.2);
    k.add(cone(7), c, xf(x, at, z, [r, h * 0.32, r], [0, i + t, 0]));
    if (snow) k.add(cone(7), '#f8fbff', xf(x, at + h * 0.085, z, [r * 0.78, h * 0.25, r * 0.78], [0, i + t, 0]));
  }
}

/** A slim Mediterranean cypress. */
export function slimCypress(k: Kit, x: number, y: number, z: number, h = 0.16, paint: Paint = '#3f7a3a') {
  k.add(cyl(1, 1, 5), '#6e4a30', xf(x, y + h * 0.05, z, [h * 0.03, h * 0.1, h * 0.03]));
  k.add(bead(), paint, xf(x, y + h * 0.52, z, [h * 0.115, h * 0.48, h * 0.115]));
  k.add(cone(7), paint, xf(x, y + h * 0.6, z, [h * 0.095, h * 0.42, h * 0.095]));
}

/** An umbrella pine. */
export function stonePine(k: Kit, x: number, y: number, z: number, h = 0.17) {
  k.add(cyl(0.7, 1, 6), '#8a5a38', xf(x, y + h * 0.38, z, [h * 0.045, h * 0.78, h * 0.045]));
  k.add(bead(), '#4d8f3c', xf(x, y + h * 0.84, z, [h * 0.42, h * 0.17, h * 0.4]));
  k.add(bead(), '#5da346', xf(x + 0.01, y + h * 0.92, z + 0.01, [h * 0.28, h * 0.12, h * 0.26]));
}

/**
 * Scatter things over the ground, keeping clear of the coast and of every
 * building laid down so far (call it last). `plant(x, z, i)` draws one;
 * `keep` can rule out more places (roads, plazas, water).
 */
export function scatter(
  k: Kit,
  n: number,
  bounds: [number, number, number, number],
  plant: (x: number, z: number, i: number) => void,
  o: { seed?: number; gap?: number; clear?: number; coast?: number; clump?: number; keep?: (x: number, z: number) => boolean } = {},
) {
  const seed = o.seed ?? 1, gap = o.gap ?? 0.05, clear = o.clear ?? 0.03;
  const solid = k.footprints.filter((f) => f.kind === 'structure');
  const placed: [number, number][] = [];
  for (let i = 0; i < n; i++) {
    const x = bounds[0] + hash(i, seed) * (bounds[1] - bounds[0]), z = bounds[2] + hash(i, seed + 31) * (bounds[3] - bounds[2]);
    if (k.shore && shoreDistance(k.shore, x, z) < (o.coast ?? 0.07)) continue;
    if (o.clump && noise(x * 5 + seed, z * 5) < o.clump) continue;
    if (solid.some((f) => x > f.minX - clear && x < f.maxX + clear && z > f.minZ - clear && z < f.maxZ + clear)) continue;
    if (o.keep && !o.keep(x, z)) continue;
    if (placed.some(([a, b]) => Math.hypot(a - x, b - z) < gap)) continue;
    placed.push([x, z]);
    plant(x, z, i);
  }
}

/** True when (x, z) is farther than `d` from a line of points: for keeping roads and rivers clear in `scatter`. */
export const awayFrom = (pts: Vector3[], d: number) => (x: number, z: number) => {
  for (let i = 0; i < pts.length - 1; i++) {
    const a = pts[i], b = pts[i + 1], dx = b.x - a.x, dz = b.z - a.z;
    const t = Math.max(0, Math.min(1, ((x - a.x) * dx + (z - a.z) * dz) / (dx * dx + dz * dz || 1)));
    if (Math.hypot(x - a.x - dx * t, z - a.z - dz * t) < d) return false;
  }
  return true;
};
export const outside = (outline: Vector2[], margin = 0.03) => (x: number, z: number) => !insideOutline(outline, x, z) && shoreDistance(outline, x, z) < -margin;

/** A row of round arches on a wall facing +z before `ry`: openings, piers and a cornice, `h` tall. */
export function arcade(k: Kit, x: number, y: number, z: number, o: { w: number; h: number; d?: number; n: number; ry?: number; wall?: Paint; dark?: Paint; lit?: boolean }) {
  const d = o.d ?? 0.04, p = o.w / o.n, r = p * 0.33, wall = o.wall ?? C.cream;
  k.group(xf(x, y, z, 1, [0, o.ry ?? 0, 0]), () => {
    k.add(block(o.w, o.h, d, 0.003), wall, xf(0, o.h / 2, 0));
    k.add(box(), new Color(wall).lerp(new Color('#ffffff'), 0.3), xf(0, o.h + 0.002, 0, [o.w + 0.008, 0.007, d + 0.01]));
    for (let i = 0; i < o.n; i++) {
      const ax = -o.w / 2 + (i + 0.5) * p, ah = o.h * 0.78 - r, bucket = o.lit ? 'glass' : 'solid';
      k.add(box(), o.dark ?? '#5a4638', xf(ax, ah / 2, d / 2, [r * 2, ah, 0.004]), bucket);
      k.add(cyl(1, 1, 12), o.dark ?? '#5a4638', xf(ax, ah, d / 2, [r, 0.004, r], [Math.PI / 2, 0, 0]), bucket);
    }
  });
}

/** A ribbed dome on a windowed drum, with a lantern and finial. `r` is the dome's radius; returns the top. */
export function cupola(k: Kit, x: number, y: number, z: number, r: number, paint: Paint, o: { drum?: Paint; drumH?: number; tall?: number; finial?: Paint } = {}): number {
  const dh = o.drumH ?? r * 0.7, tall = o.tall ?? 1, drum = o.drum ?? C.cream;
  k.add(cyl(1, 1, 20), drum, xf(x, y + dh / 2, z, [r * 0.94, dh, r * 0.94]));
  for (let i = 0; i < 10; i++) {
    const a = (i / 10) * Math.PI * 2 + 0.31;
    k.add(box(), C.windowBlue, xf(x + Math.cos(a) * r * 0.94, y + dh * 0.5, z + Math.sin(a) * r * 0.94, [0.003, dh * 0.6, r * 0.2], [0, -a, 0]), 'glass');
  }
  k.add(cyl(1, 1, 20), drum, xf(x, y + dh, z, [r * 1.05, r * 0.08, r * 1.05]));
  k.add(hemisphere(), paint, xf(x, y + dh, z, [r, r * tall, r]));
  const rib = new Color(paint).multiplyScalar(0.82);
  for (let i = 0; i < 8; i++) {
    const a = (i / 8) * Math.PI * 2;
    const pts = Array.from({ length: 6 }, (_, j) => { const b = (j / 5) * 1.45; return new Vector3(Math.cos(a) * Math.cos(b) * r * 1.005, Math.sin(b) * r * tall * 1.005, Math.sin(a) * Math.cos(b) * r * 1.005); });
    k.add(tube(pts, r * 0.025, 4), rib, xf(x, y + dh, z));
  }
  const ty = y + dh + r * tall;
  k.add(cyl(1, 1, 8), drum, xf(x, ty + r * 0.1, z, [r * 0.17, r * 0.28, r * 0.17]));
  k.add(cone(8), paint, xf(x, ty + r * 0.24, z, [r * 0.2, r * 0.24, r * 0.2]));
  k.add(cyl(1, 1, 4), o.finial ?? '#e8b83a', xf(x, ty + r * 0.55, z, [r * 0.02, r * 0.24, r * 0.02]));
  return ty + r * 0.67;
}

/** Bake rough ground texture under a one-off shape: shorthand for `k.textured(TEX.rock, ...)`. */
export const rocky = (k: Kit, fn: () => void) => k.textured(TEX.rock, fn);
