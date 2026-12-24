import { BufferAttribute, BufferGeometry, Color, Vector2, Vector3 } from 'three';
import { TEX, along, xf, type Kit, type Paint } from './core';
import { box, cone, cyl, ico, jaggedCone, rbox, slab } from './shapes';
import { C } from './colors';
import { pullInside, scaleOutline, shoreDistance } from './terrain';

/**
 * Finer building blocks than the first islands used: sculpted ranges, stepped
 * terraces, small houses and people. Everything still bakes into the island's
 * one vertex-coloured mesh.
 */

/** Repeatable noise in [0, 1): the same place always gets the same value. */
export const hash = (x: number, y: number) => {
  const s = Math.sin(x * 127.1 + y * 311.7) * 43758.5453;
  return s - Math.floor(s);
};
export const noise = (x: number, y: number) => {
  const i = Math.floor(x), j = Math.floor(y);
  const f = x - i, g = y - j;
  const u = f * f * (3 - 2 * f), w = g * g * (3 - 2 * g);
  return (hash(i, j) * (1 - u) + hash(i + 1, j) * u) * (1 - w) + (hash(i, j + 1) * (1 - u) + hash(i + 1, j + 1) * u) * w;
};

/** A small round thing (a head, a flower, a bulb), far lighter than `sphere`. */
export const bead = () => ico(1);

/** A box that skips its rounded edges when they'd be too small to see. */
export const block = (w: number, h: number, d: number, r = 0.003): BufferGeometry =>
  Math.min(w, h, d) < 0.022 || Math.max(w, h, d) < 0.06 ? box().clone().scale(w, h, d) : rbox(w, h, d, r);

/** A lumpy ellipse kept inside the coast; the same `seed` always gives the same one. */
export function lobe(k: Kit, cx: number, cz: number, rx: number, rz: number, seed: number, n = 40): Vector2[] {
  return Array.from({ length: n }, (_, i) => {
    const a = (i / n) * Math.PI * 2;
    const s = 1 + 0.07 * Math.sin(a * 3 + seed) + 0.04 * Math.sin(a * 5 + seed * 2);
    const p = new Vector3(cx + Math.cos(a) * rx * s, 0, cz + Math.sin(a) * rz * s);
    const q = k.shore ? pullInside(k.shore, p, 0.05) : p;
    return new Vector2(q.x, q.z);
  });
}

/** Distance from (x, z) to segment a-b, and how far along it. */
function toSegment(x: number, z: number, a: readonly number[], b: readonly number[]) {
  const dx = b[0] - a[0], dz = b[1] - a[1];
  const t = Math.max(0, Math.min(1, ((x - a[0]) * dx + (z - a[1]) * dz) / (dx * dx + dz * dz || 1)));
  return { t, d: Math.hypot(x - a[0] - dx * t, z - a[1] - dz * t) };
}

export interface MassifOptions {
  /** Ridgelines as [x, z, height above the island top]; the ground falls away either side. */
  ridges: [number, number, number][][];
  /** Area covered, [x0, x1, z0, z1]. */
  bounds: [number, number, number, number];
  /** How steeply the flanks fall. */
  slope?: number;
  /** How far the feet spread out as they meet the ground. */
  foot?: number;
  /** Big and small bumps in the surface. */
  rough?: [number, number];
  /** Triangle size. */
  cell?: number;
  /** Height above which gentle faces hold snow. Leave out for none. */
  snow?: number;
  /** Height below which gentle faces are grass. */
  grass?: number;
  rock?: string[];
  grassPaint?: string[];
  /** Drifts of another colour through the grass: heather, gorse, bracken. */
  drifts?: string[];
  /** A glacier's centreline as [x, z, height, half-width], carved into the flank. */
  ice?: [number, number, number, number][];
  /** How abruptly the ground drops at the coast. */
  rim?: number;
  /** Smooth, rolling shading instead of facets (moors, dunes, downs). */
  smooth?: boolean;
}

/**
 * A range as one heightfield raised from its ridgelines, painted by height and
 * steepness: snow on the ledges, bare rock on the faces, grass on the skirts.
 * Returns the height above the island top at (x, z), to stand things on it.
 */
export function massif(k: Kit, o: MassifOptions): (x: number, z: number) => number {
  const slope = o.slope ?? 1.95;
  const foot = o.foot ?? 0.07;
  const [big, small] = o.rough ?? [0.13, 0.05];
  const N = o.cell ?? 0.027;
  const [x0, x1, z0, z1] = o.bounds;
  const ice = o.ice ?? [];
  const inside = (x: number, z: number) => (k.shore ? shoreDistance(k.shore, x, z) : 1);
  const onIce = (x: number, z: number) => {
    let best = { r: Infinity, h: 0, s: 0 };
    for (let i = 0; i < ice.length - 1; i++) {
      const a = ice[i], b = ice[i + 1];
      const { t, d } = toSegment(x, z, a, b);
      const w = a[3] + (b[3] - a[3]) * t;
      if (d / w < best.r) best = { r: d / w, h: a[2] + (b[2] - a[2]) * t, s: i + t };
    }
    return best;
  };
  const height = (x: number, z: number) => {
    let h = -0.05;
    for (const r of o.ridges) {
      if (r.length === 1) h = Math.max(h, r[0][2] - slope * Math.hypot(x - r[0][0], z - r[0][1]));
      for (let i = 0; i < r.length - 1; i++) {
        const { t, d } = toSegment(x, z, r[i], r[i + 1]);
        h = Math.max(h, r[i][2] + (r[i + 1][2] - r[i][2]) * t - slope * d);
      }
    }
    if (h > 0) h = (h * h) / (h + foot);
    const rise = Math.min(1, Math.max(0, h) * 3);
    h += (noise(x * 15 + 3, z * 15) - 0.5) * big * rise + (noise(x * 34, z * 34 + 9) - 0.5) * small * rise;
    const g = onIce(x, z);
    if (g.r < 1.5) {
      let u = Math.min(1, Math.max(0, (1.6 - g.r) / 0.6));
      u = u * u * (3 - 2 * u);
      h = h * (1 - u) + (g.h + 0.012 - 0.03 * g.r * g.r) * u;
    }
    return Math.min(h, (inside(x, z) - 0.035) * (o.rim ?? 7));
  };

  const cols = Math.round((x1 - x0) / N), rows = Math.round((z1 - z0) / N);
  const pts: [number, number, number][] = [];
  const jitter = o.smooth ? 0 : 0.55;
  for (let j = 0; j <= rows; j++) {
    for (let i = 0; i <= cols; i++) {
      const x = x0 + i * N + (hash(i, j) - 0.5) * N * jitter;
      const z = z0 + j * N + (hash(j + 50, i) - 0.5) * N * jitter;
      pts.push([x, height(x, z), z]);
    }
  }
  const rockPaint = o.rock ?? ['#8d8791', '#9b959c', '#7f7a86'];
  const grassPaint = o.grassPaint ?? ['#5aa83a', '#66b540', '#74bf48'];
  const grassLine = o.grass ?? 0.2;
  const layers = {
    rock: { pos: [] as number[], col: [] as number[], tex: TEX.rock },
    snow: { pos: [] as number[], col: [] as number[], tex: TEX.plain },
    grass: { pos: [] as number[], col: [] as number[], tex: TEX.ground },
  };
  const color = new Color();
  const tri = (a: number[], b: number[], c: number[]) => {
    if (Math.max(a[1], b[1], c[1]) <= 0) return;
    const ux = b[0] - a[0], uy = b[1] - a[1], uz = b[2] - a[2];
    const vx = c[0] - a[0], vy = c[1] - a[1], vz = c[2] - a[2];
    const nx = uy * vz - uz * vy, ny = uz * vx - ux * vz, nz = ux * vy - uy * vx;
    const up = Math.abs(ny) / Math.hypot(nx, ny, nz);
    const x = (a[0] + b[0] + c[0]) / 3, h = (a[1] + b[1] + c[1]) / 3, z = (a[2] + b[2] + c[2]) / 3;
    const n = noise(x * 11 + 5, z * 11), r = hash(x * 91, z * 77), g = onIce(x, z);
    let kind: keyof typeof layers;
    let paint: string;
    if (g.r < 1.02) {
      kind = 'snow';
      const crack = (g.s * 4.5 + g.r * g.r * 0.4) % 1 < 0.24;
      paint = crack ? '#a3d7ec' : g.s > ice.length - 1.5 ? '#cbe8f2' : '#eaf6fc';
    } else if (o.snow !== undefined && h > o.snow + n * 0.22 && up > 0.31 - Math.max(0, h - o.snow - 0.15) * 0.45) {
      kind = 'snow';
      paint = r < 0.3 ? '#e6eff8' : '#f8fbff';
    } else if (h < grassLine + n * 0.13 && up > 0.3) {
      kind = 'grass';
      if (o.drifts && noise(x * 7 + 20, z * 9) * 0.8 + r * 0.2 > 0.6) paint = o.drifts[Math.floor(r * o.drifts.length)];
      else paint = r < 0.5 ? grassPaint[0] : r < 0.8 ? grassPaint[1] : grassPaint[2];
    } else {
      kind = 'rock';
      paint = rockPaint[Math.floor(r * rockPaint.length)];
    }
    color.set(paint);
    for (const q of [a, b, c]) {
      layers[kind].pos.push(q[0], k.topY + q[1], q[2]);
      layers[kind].col.push(color.r, color.g, color.b);
    }
  };
  for (let j = 0; j < rows; j++) {
    for (let i = 0; i < cols; i++) {
      const a = pts[j * (cols + 1) + i], b = pts[j * (cols + 1) + i + 1];
      const c = pts[(j + 1) * (cols + 1) + i], d = pts[(j + 1) * (cols + 1) + i + 1];
      if ((i + j) % 2) (tri(a, c, b), tri(b, c, d));
      else (tri(a, c, d), tri(a, d, b));
    }
  }
  const e = N * 0.5;
  for (const m of Object.values(layers)) {
    if (!m.pos.length) continue;
    const g = new BufferGeometry();
    g.setAttribute('position', new BufferAttribute(new Float32Array(m.pos), 3));
    g.setAttribute('color', new BufferAttribute(new Float32Array(m.col), 3));
    if (o.smooth) {
      const normals: number[] = [];
      const n = new Vector3();
      for (let i = 0; i < m.pos.length; i += 3) {
        const x = m.pos[i], z = m.pos[i + 2];
        n.set(height(x - e, z) - height(x + e, z), 2 * e, height(x, z - e) - height(x, z + e)).normalize();
        normals.push(n.x, n.y, n.z);
      }
      g.setAttribute('normal', new BufferAttribute(new Float32Array(normals), 3));
    } else g.computeVertexNormals();
    k.textured(m.tex, () => k.bake(g));
  }
  return height;
}

/** A flat-topped step of ground with its own wall, e.g. a terrace, a quay, a knoll. */
export function step(k: Kit, outline: Vector2[], y0: number, y1: number, top: Paint, wall: Paint = '#9a8c78', ground = false) {
  k.textured(TEX.rock, () => k.add(slab(outline, y0 - 0.01, y1 - 0.012, 0.004), wall));
  k.textured(ground ? TEX.ground : TEX.plain, () => k.add(slab(scaleOutline(outline, 1), y1 - 0.014, y1, 0.004), top));
}

export interface HouseOptions {
  w?: number;
  d?: number;
  /** Wall height. */
  h?: number;
  floors?: number;
  /** Windows across the front. */
  bays?: number;
  ry?: number;
  wall?: Paint;
  roof?: Paint;
  /** 'gable' has its ridge along the front, 'front' shows its gable to the street, 'flat' has a parapet. */
  kind?: 'gable' | 'front' | 'flat' | 'hip';
  pitch?: number;
  trim?: Paint;
  shutters?: Paint;
  door?: Paint;
  /** Flower boxes under the windows. */
  boxes?: boolean;
  chimney?: boolean;
  /** Exposed stone rather than plaster. */
  stone?: boolean;
  /** Snow lying on the roof. */
  snow?: boolean;
  /** Awning over the ground floor. */
  awning?: Paint;
  /** Shop front: one wide window beside the door. */
  shop?: boolean;
}

/** A small detailed house facing +z before `ry`: framed windows, sills, shutters, tiled roof. */
export function house(k: Kit, x: number, y: number, z: number, o: HouseOptions = {}) {
  const floors = o.floors ?? 2;
  const w = o.w ?? 0.14, d = o.d ?? 0.11, h = o.h ?? floors * 0.062;
  const bays = o.bays ?? Math.max(2, Math.round(w / 0.045));
  const wall = o.wall ?? C.cream, trim = o.trim ?? '#fff8e8', roofPaint = o.roof ?? C.terracotta;
  const fh = h / floors;
  k.footprint('structure', () => k.group(xf(x, y, z, 1, [0, o.ry ?? 0, 0]), () => {
    k.textured(o.stone ? TEX.rock : TEX.plain, () => k.add(block(w, h, d, 0.004), wall, xf(0, h / 2, 0)));
    k.add(block(w + 0.006, 0.008, d + 0.006, 0.002), '#9a8c7c', xf(0, 0.004, 0));
    const face = (width: number, m: ReturnType<typeof xf>, front: boolean) => k.group(m, () => {
      const n = front ? bays : Math.max(1, Math.round((d / w) * bays));
      const pitch = width / n;
      const ww = Math.min(0.021, pitch * 0.5), wh = Math.min(0.032, fh * 0.52);
      const doorAt = front ? Math.floor(n / 2) : -1;
      for (let f = 0; f < floors; f++) {
        for (let i = 0; i < n; i++) {
          const wx = (i - (n - 1) / 2) * pitch;
          if (f === 0 && i === doorAt) {
            const dh = Math.min(0.046, fh * 0.8);
            k.add(box(), trim, xf(wx, dh / 2 + 0.002, 0.001, [ww + 0.012, dh + 0.004, 0.006]));
            k.add(box(), o.door ?? C.woodDark, xf(wx, dh / 2, 0.0025, [ww + 0.004, dh, 0.006]));
            continue;
          }
          if (front && o.shop && f === 0) {
            k.add(box(), trim, xf(wx, fh * 0.42, 0.001, [pitch * 0.86, fh * 0.62, 0.005]));
            k.add(box(), C.windowBlue, xf(wx, fh * 0.42, 0.002, [pitch * 0.74, fh * 0.5, 0.006]), 'glass');
            continue;
          }
          const wy = f * fh + fh * 0.56;
          k.add(box(), trim, xf(wx, wy, 0.001, [ww + 0.007, wh + 0.007, 0.005]));
          k.add(box(), C.windowBlue, xf(wx, wy, 0.002, [ww, wh, 0.006]), 'glass');
          k.add(box(), trim, xf(wx, wy, 0.0035, [0.0022, wh, 0.005]));
          if (o.shutters) for (const s of [-1, 1]) k.add(box(), o.shutters, xf(wx + s * (ww * 0.5 + 0.0075), wy, 0.002, [0.008, wh + 0.004, 0.005]));
          if (o.boxes && front) {
            k.add(box(), '#8a5530', xf(wx, wy - wh / 2 - 0.006, 0.006, [ww + 0.008, 0.007, 0.009]));
            for (let q = 0; q < 3; q++) k.add(bead(), ['#e2345f', '#ff7aa8', '#f05a3c'][(q + i) % 3], xf(wx + (q - 1) * ww * 0.42, wy - wh / 2 - 0.001, 0.008, 0.005));
          }
        }
      }
    });
    face(w, xf(0, 0, d / 2), true);
    face(w, xf(0, 0, -d / 2, 1, [0, Math.PI, 0]), false);
    face(d, xf(w / 2, 0, 0, 1, [0, Math.PI / 2, 0]), false);
    face(d, xf(-w / 2, 0, 0, 1, [0, -Math.PI / 2, 0]), false);
    if (o.awning) {
      for (let i = 0; i < 8; i++) k.add(box(), i % 2 ? '#fff8ec' : o.awning, xf(-w / 2 + (w * (i + 0.5)) / 8, fh * 0.86, d / 2 + 0.016, [w / 8, 0.004, 0.036], [0.45, 0, 0]));
    }
    const kind = o.kind ?? 'gable';
    if (kind === 'flat') {
      for (const [px, pz, pw, pd] of [[0, d / 2, w + 0.008, 0.008], [0, -d / 2, w + 0.008, 0.008], [w / 2, 0, 0.008, d], [-w / 2, 0, 0.008, d]]) k.add(box(), roofPaint, xf(px, h + 0.006, pz, [pw, 0.014, pd]));
      return;
    }
    const a = o.pitch ?? 0.6;
    const turned = kind === 'front';
    k.group(xf(0, h, 0, 1, [0, turned ? Math.PI / 2 : 0, 0]), () => {
      const rw = turned ? d : w, rd = turned ? w : d;
      const rise = Math.tan(a) * (rd / 2);
      const eave = 0.014, l = (rd / 2 + eave) / Math.cos(a);
      if (kind === 'hip') {
        const g = hipRoof(rw + 0.024, rd + 0.024, rise);
        k.add(g, roofPaint, xf(0, -0.002, 0));
        return;
      }
      const gable = new BufferGeometry();
      const t = [-rd / 2, 0, rd / 2, 0, 0, rise];
      const pos: number[] = [];
      for (const s of [-1, 1]) for (let i = 0; i < 6; i += 2) pos.push(s * (rw / 2 - 0.0005), t[i + 1], t[i]);
      gable.setAttribute('position', new BufferAttribute(new Float32Array(pos), 3));
      gable.computeVertexNormals();
      k.textured(o.stone ? TEX.rock : TEX.plain, () => k.add(gable, wall));
      for (const s of [-1, 1]) {
        const at = (up: number) => xf(0, Math.tan(a) * (rd / 4 - eave / 2) + up, s * (rd / 4 + eave / 2), 1, [s * a, 0, 0]);
        k.add(block(rw + 0.026, 0.008, l, 0.002), roofPaint, at(0.004));
        if (o.snow) k.add(block(rw + 0.022, 0.012, l * 0.94, 0.005), '#f8fbff', at(0.012));
        else {
          // Courses of tiles, a shade darker.
          const dark = new Color(roofPaint).multiplyScalar(0.82);
          for (let i = 0; i < 4; i++) k.add(box(), dark, at(0.0085).multiply(xf(0, 0, l * (i / 4 - 0.36), [rw + 0.027, 0.002, 0.0035])));
        }
      }
      if (!o.snow) k.add(box(), new Color(roofPaint).multiplyScalar(0.72), xf(0, rise + 0.012, 0, [rw + 0.028, 0.006, 0.008]));
    });
    if (o.chimney) {
      const rise = Math.tan(a) * (d / 2);
      k.add(box(), '#a8614a', xf(w * 0.28, h + rise * 0.8 + 0.012, -d * 0.12, [0.018, 0.04, 0.018]));
      k.add(box(), o.snow ? '#f8fbff' : '#7c4a3a', xf(w * 0.28, h + rise * 0.8 + 0.034, -d * 0.12, [0.024, 0.006, 0.024]));
    }
  }));
}

/** A hipped roof with its ridge along x, base at y = 0. */
export function hipRoof(w: number, d: number, h: number): BufferGeometry {
  const r = Math.max(0, w / 2 - d / 2);
  const A = [-w / 2, 0, d / 2], B = [w / 2, 0, d / 2], D = [w / 2, 0, -d / 2], E = [-w / 2, 0, -d / 2], P = [-r, h, 0], Q = [r, h, 0];
  const g = new BufferGeometry();
  g.setAttribute('position', new BufferAttribute(new Float32Array([A, B, Q, A, Q, P, B, D, Q, D, E, P, D, P, Q, E, A, P].flat()), 3));
  g.computeVertexNormals();
  return g;
}

export interface PersonOptions {
  jacket?: Paint;
  legs?: Paint;
  skin?: Paint;
  hat?: Paint;
  /** 'pack' is a daypack, 'big' an expedition pack with a mat on top. */
  pack?: 'pack' | 'big';
  packPaint?: Paint;
  pole?: boolean;
}

/** A tiny figure standing at the origin, about 0.055 tall, facing +x. */
export function person(k: Kit, o: PersonOptions = {}) {
  for (const s of [-1, 1]) k.add(cyl(1, 1, 6), o.legs ?? '#3a4152', xf(s * 0.004, 0.009, s * 0.003, [0.0033, 0.018, 0.0033]));
  k.add(bead(), o.jacket ?? C.red, xf(0, 0.026, 0, [0.0085, 0.012, 0.0075]));
  k.add(bead(), o.skin ?? '#c98f66', xf(0, 0.043, 0, 0.0068));
  if (o.hat) k.add(bead(), o.hat, xf(0, 0.0472, 0, [0.0074, 0.0045, 0.0074]));
  if (o.pack === 'big') {
    k.add(block(0.017, 0.03, 0.015, 0.004), o.packPaint ?? '#1f6fc4', xf(-0.0135, 0.031, 0));
    k.add(cyl(1, 1, 8), '#e8642c', xf(-0.0135, 0.0495, 0, [0.005, 0.02, 0.005], [Math.PI / 2, 0, 0]));
  } else if (o.pack) k.add(block(0.012, 0.017, 0.009, 0.003), o.packPaint ?? '#3f8f4a', xf(-0.0105, 0.028, 0));
  if (o.pole) k.add(cyl(1, 1, 4), '#444a55', xf(0.013, 0.016, 0.009, [0.001, 0.032, 0.001], [0, 0, -0.18]));
}

/** People standing about: [x, z, facing, jacket]. */
export function crowd(k: Kit, y: number, list: [number, number, number, Paint][], s = 1.3) {
  list.forEach(([x, z, ry, jacket], i) =>
    k.group(xf(x, y, z, s, [0, ry, 0]), () => person(k, { jacket, legs: ['#3a4152', '#5a4a3c', '#2d3a55'][i % 3], hat: ['#4a2f20', '#2a2018', '#d8b25a', '#7a4a28'][i % 4] })),
  );
}

/** Lamp posts that glow at night. */
export function lamp(k: Kit, x: number, y: number, z: number, h = 0.09, paint: Paint = '#3a3f48') {
  k.add(cyl(1, 1, 6), paint, xf(x, y + h / 2, z, [0.0028, h, 0.0028]));
  k.add(cyl(1, 1, 8), paint, xf(x, y + 0.004, z, [0.007, 0.008, 0.007]));
  k.add(bead(), '#ffe9a8', xf(x, y + h, z, [0.009, 0.01, 0.009]), 'glass');
  k.add(cone(8), paint, xf(x, y + h + 0.007, z, [0.009, 0.008, 0.009]));
}

/** A ship's-eye parasol table: striped umbrella over a round table. */
export function parasol(k: Kit, x: number, y: number, z: number, paint: Paint = C.red, s = 1) {
  k.group(xf(x, y, z, s), () => {
    k.add(cyl(1, 1, 6), '#d8c8a8', xf(0, 0.035, 0, [0.002, 0.07, 0.002]));
    k.add(cyl(1, 1, 12), '#f4ead6', xf(0, 0.024, 0, [0.016, 0.003, 0.016]));
    k.add(cyl(0.08, 1, 8), paint, xf(0, 0.07, 0, [0.036, 0.018, 0.036]));
    for (let i = 0; i < 3; i++) k.add(cyl(1, 1, 8), C.woodDark, xf(Math.cos(i * 2.1) * 0.026, 0.007, Math.sin(i * 2.1) * 0.026, [0.006, 0.014, 0.006]));
  });
}

/**
 * An East Asian hipped roof: concave slopes, with the eaves sweeping up at the
 * corners. Base at y = 0, `h` tall, ridge along x.
 */
export function sweptRoof(w: number, d: number, h: number, curl = 0.02): BufferGeometry {
  const NX = 28, NZ = 16;
  const pos: number[] = [];
  const idx: number[] = [];
  for (let j = 0; j <= NZ; j++) {
    for (let i = 0; i <= NX; i++) {
      const u = (i / NX) * 2 - 1, t = (j / NZ) * 2 - 1;
      const up = Math.min(1, Math.min(1 - Math.abs(t), ((1 - Math.abs(u)) * w) / d));
      pos.push((u * w) / 2, h * Math.pow(up, 1.35) + curl * Math.pow(Math.abs(u), 6) * Math.pow(Math.abs(t), 4), (t * d) / 2);
    }
  }
  for (let j = 0; j < NZ; j++) {
    for (let i = 0; i < NX; i++) {
      const a = j * (NX + 1) + i;
      idx.push(a, a + NX + 1, a + 1, a + 1, a + NX + 1, a + NX + 2);
    }
  }
  const g = new BufferGeometry();
  g.setAttribute('position', new BufferAttribute(new Float32Array(pos), 3));
  g.setIndex(idx);
  g.computeVertexNormals();
  return g;
}

/** String of round lights between two points; they glow after dark. */
export function stringLights(k: Kit, a: Vector3, b: Vector3, o: { sag?: number; n?: number; colors?: string[]; size?: number } = {}) {
  const sag = o.sag ?? 0.03, n = o.n ?? 9, colors = o.colors ?? ['#ffe39a'];
  const on = (t: number) => a.clone().lerp(b, t).add(new Vector3(0, -Math.sin(Math.PI * t) * sag, 0));
  for (let i = 0; i < n; i++) k.add(cyl(1, 1, 4), '#4a4038', along(on(i / n), on((i + 1) / n), 0.0013));
  for (let i = 1; i < n; i++) {
    const p = on(i / n);
    k.add(bead(), colors[i % colors.length], xf(p.x, p.y - 0.006, p.z, o.size ?? 0.006), 'glass');
  }
}

/** A weathered rock pinnacle: a ridged spike with a couple of blocks at its foot. */
export function pinnacle(k: Kit, x: number, y: number, z: number, r: number, h: number, paint: Paint, lean = 0) {
  k.textured(TEX.rock, () => {
    k.add(jaggedCone(k.rand, 9, 6, 0.55), paint, xf(x, y, z, [r, h, r * 0.8], [0, k.rand() * 6, lean]));
    k.add(jaggedCone(k.rand, 7, 4, 0.5), paint, xf(x + r * 0.55, y, z + r * 0.2, [r * 0.6, h * 0.55, r * 0.5], [0, k.rand() * 6, -lean]));
    k.add(jaggedCone(k.rand, 7, 4, 0.5), paint, xf(x - r * 0.6, y, z + r * 0.25, [r * 0.55, h * 0.32, r * 0.5], [0, k.rand() * 6, lean]));
  });
}

/** A flag on a slim pole, for island-scale buildings. Stripes run down the pole side to the fly. */
export function pennant(k: Kit, x: number, y: number, z: number, stripes: string[], h = 0.12, w = 0.05, across = false) {
  const fh = w * 0.62, n = stripes.length;
  k.add(cyl(1, 1, 6), '#e4dfd4', xf(x, y + h / 2, z, [0.0022, h, 0.0022]));
  k.add(bead(), '#e8b83a', xf(x, y + h + 0.002, z, 0.0045));
  stripes.forEach((c, i) =>
    k.add(box(), c, across ? xf(x + w / 2, y + h - ((i + 0.5) * fh) / n, z, [w, fh / n, 0.002]) : xf(x + ((i + 0.5) * w) / n, y + h - fh / 2, z, [w / n, fh, 0.002])),
  );
}

/** A stone parapet along a line of points, with merlons if `teeth`. */
export function parapet(k: Kit, pts: Vector3[], h: number, thick: number, paint: Paint, teeth = false) {
  for (let i = 0; i < pts.length - 1; i++) {
    const a = pts[i], b = pts[i + 1];
    const len = a.distanceTo(b), ry = -Math.atan2(b.z - a.z, b.x - a.x);
    const m = a.clone().add(b).multiplyScalar(0.5);
    k.textured(TEX.rock, () => k.add(box(), paint, xf(m.x, m.y + h / 2, m.z, [len + thick * 0.5, h, thick], [0, ry, 0])));
    if (!teeth) continue;
    const n = Math.max(1, Math.round(len / 0.032));
    for (let j = 0; j < n; j++) {
      const p = a.clone().lerp(b, (j + 0.5) / n);
      k.add(box(), new Color(paint).lerp(new Color('#ffffff'), 0.18), xf(p.x, p.y + h + 0.007, p.z, [(len / n) * 0.55, 0.015, thick], [0, ry, 0]));
    }
  }
}

/** A fan palm: a skinny trunk with a small shaggy head. */
export function fanPalm(k: Kit, x: number, y: number, z: number, h: number, i = 0) {
  const lean = (hash(i, 9) - 0.5) * 0.12;
  k.add(cyl(0.65, 1, 6), '#a07850', xf(x + lean * h * 0.5, y + h / 2, z, [0.0064, h, 0.0064], [0, 0, -lean]));
  const tx = x + lean * h, ty = y + h;
  k.add(bead(), '#b08a58', xf(tx, ty - 0.014, z, [0.0135, 0.022, 0.0135]));
  for (let q = 0; q < 16; q++) {
    const up = [0.55, 0.05, -0.45][q % 3];
    k.add(cone(3), ['#6cc04c', '#55a844', '#468f3a'][q % 3], xf(tx, ty, z, [0.017, 0.07, 0.005], [Math.PI / 2 - up, q * 0.98 + i, 0]));
  }
}
