import { ExtrudeGeometry, Path, Shape, Vector3 } from 'three';
import { along, xf, type Kit, type Paint } from './core';
import { box, cone, cyl, hemisphere, plate, prism, pyramid, rbox, sphere, tube } from './shapes';
import { C } from './colors';
import { pullInside, shoreDistance } from './terrain';
import { hasKenney, kenney, type KenneyFile } from './kenney';

/** Suburban houses used wherever a recipe asks for a cabin. */
const HOUSES: KenneyFile[] = [
  'city-suburban/building-type-a.glb',
  'city-suburban/building-type-c.glb',
  'city-suburban/building-type-e.glb',
  'city-suburban/building-type-k.glb',
];

/**
 * Buildings are placed by their footprint center on the ground (x, y, z) and
 * face +z (toward the camera) unless turned with `ry`.
 */

export type RoofKind = 'flat' | 'hip' | 'gable' | 'gableX' | 'dome' | 'cone' | 'none';

export interface RoofOptions {
  kind: RoofKind;
  paint?: Paint;
  height?: number;
  overhang?: number;
}

export interface WindowOptions {
  rows: number;
  cols: number;
  paint?: Paint;
  /** Window size as a fraction of the cell. */
  fill?: [number, number];
  /** Rounded (arched) tops, as in the NY tower. */
  rounded?: boolean;
  faces?: ('front' | 'right' | 'left' | 'back')[];
  /** Leave the bottom row clear (for a door or shopfront). */
  skipGround?: boolean;
  /** Vertical band of the wall the grid occupies, as fractions of height. */
  band?: [number, number];
}

export interface BuildingOptions {
  w: number;
  h: number;
  d: number;
  paint: Paint;
  ry?: number;
  roof?: RoofOptions;
  windows?: WindowOptions;
  door?: Paint | false;
  /** A band around the top of the walls. */
  trim?: Paint;
  /** Corner radius of the walls. */
  soft?: number;
}

export function windowGrid(k: Kit, w: number, h: number, d: number, o: WindowOptions) {
  const faces = o.faces ?? ['front', 'right'];
  const [fx, fy] = o.fill ?? [0.5, 0.55];
  const [b0, b1] = o.band ?? [0.08, 0.92];
  for (const face of faces) {
    const across = face === 'front' || face === 'back' ? w : d;
    const cellW = across / o.cols;
    const cellH = (h * (b1 - b0)) / o.rows;
    const ww = cellW * fx;
    const wh = cellH * fy;
    for (let r = o.skipGround ? 1 : 0; r < o.rows; r++) {
      for (let c = 0; c < o.cols; c++) {
        const u = -across / 2 + cellW * (c + 0.5);
        const y = h * b0 + cellH * (r + 0.5);
        const geo = plate(ww, wh, o.rounded ? ww / 2 : Math.min(ww, wh) * 0.15, 0.016);
        const paint = o.paint ?? C.windowBlue;
        if (face === 'front') k.add(geo, paint, xf(u, y, d / 2 + 0.002), 'glass');
        else if (face === 'back') k.add(geo, paint, xf(-u, y, -d / 2 - 0.002), 'glass');
        else if (face === 'right') k.add(geo, paint, xf(w / 2 + 0.002, y, -u, 1, [0, Math.PI / 2, 0]), 'glass');
        else k.add(geo, paint, xf(-w / 2 - 0.002, y, u, 1, [0, Math.PI / 2, 0]), 'glass');
      }
    }
  }
}

export function roof(k: Kit, w: number, d: number, y: number, o: RoofOptions) {
  const paint = o.paint ?? C.terracotta;
  const ov = o.overhang ?? 0.03;
  const rh = o.height ?? Math.min(w, d) * 0.45;
  switch (o.kind) {
    case 'hip':
      k.add(pyramid(), paint, xf(0, y, 0, [w + ov * 2, rh, d + ov * 2]));
      break;
    case 'gable':
      k.add(prism(), paint, xf(0, y, 0, [w + ov * 2, rh, d + ov * 2]));
      break;
    case 'gableX':
      k.add(prism(), paint, xf(0, y, 0, [d + ov * 2, rh, w + ov * 2], [0, Math.PI / 2, 0]));
      break;
    case 'flat':
      k.add(rbox(w + ov * 2, 0.03, d + ov * 2, 0.01), paint, xf(0, y + 0.015, 0));
      break;
    case 'dome':
      k.add(hemisphere(), paint, xf(0, y, 0, [w * 0.48, rh, d * 0.48]));
      break;
    case 'cone':
      k.add(cone(10), paint, xf(0, y, 0, [Math.max(w, d) * 0.62, rh, Math.max(w, d) * 0.62]));
      break;
    case 'none':
      break;
  }
}

export function building(k: Kit, x: number, y: number, z: number, o: BuildingOptions) {
  return k.footprint('structure', () => {
  k.group(xf(x, y, z, 1, [0, o.ry ?? 0, 0]), () => {
    k.add(rbox(o.w, o.h, o.d, o.soft ?? 0.015), o.paint, xf(0, o.h / 2, 0));
    if (o.trim) k.add(rbox(o.w + 0.02, 0.03, o.d + 0.02, 0.01), o.trim, xf(0, o.h - 0.01, 0));
    if (o.windows) windowGrid(k, o.w, o.h, o.d, o.windows);
    if (o.door !== false) {
      const dh = Math.min(0.12, o.h * 0.4);
      k.add(rbox(Math.min(0.07, o.w * 0.3), dh, 0.02, 0.008), o.door ?? C.woodDark, xf(0, dh / 2, o.d / 2 + 0.002));
    }
    if (o.roof) roof(k, o.w, o.d, o.h, o.roof);
  });
});
}

/** Battlements along the top edge of a w×d block at height y. */
export function crenellations(k: Kit, w: number, d: number, y: number, paint: Paint, size = 0.045) {
  const ring = (len: number, fixed: number, alongX: boolean) => {
    const n = Math.max(2, Math.round(len / (size * 2)));
    for (let i = 0; i < n; i++) {
      const u = -len / 2 + (len / n) * (i + 0.5);
      const p = alongX ? xf(u, y + size / 2, fixed) : xf(fixed, y + size / 2, u);
      k.add(rbox(size, size, size, 0.008), paint, p);
    }
  };
  ring(w, d / 2 - size / 2, true);
  ring(w, -d / 2 + size / 2, true);
  ring(d - size * 2, w / 2 - size / 2, false);
  ring(d - size * 2, -w / 2 + size / 2, false);
}

export interface TowerOptions {
  w: number;
  h: number;
  paint: Paint;
  d?: number;
  crenellated?: boolean;
  roof?: RoofOptions;
  windows?: WindowOptions;
  ry?: number;
  door?: Paint | false;
}

export function tower(k: Kit, x: number, y: number, z: number, o: TowerOptions) {
  return k.footprint('structure', () => {
  const d = o.d ?? o.w;
  building(k, x, y, z, { w: o.w, h: o.h, d, paint: o.paint, ry: o.ry, windows: o.windows, roof: o.roof, door: o.door ?? false });
  if (o.crenellated) k.group(xf(x, y, z, 1, [0, o.ry ?? 0, 0]), () => crenellations(k, o.w + 0.02, d + 0.02, o.h, o.paint));
});
}

/** A straight wall between two ground points, optionally with battlements. */
export function wall(k: Kit, from: Vector3, to: Vector3, h: number, paint: Paint, thick = 0.06, crenellated = true) {
  const dir = to.clone().sub(from);
  const len = dir.length();
  const mid = from.clone().add(to).multiplyScalar(0.5);
  const ry = -Math.atan2(dir.z, dir.x);
  k.group(xf(mid.x, mid.y, mid.z, 1, [0, ry, 0]), () => {
    k.add(rbox(len, h, thick, 0.01), paint, xf(0, h / 2, 0));
    if (crenellated) {
      const n = Math.max(2, Math.round(len / 0.09));
      for (let i = 0; i < n; i++) k.add(rbox(0.045, 0.045, thick, 0.008), paint, xf(-len / 2 + (len / n) * (i + 0.5), h + 0.022, 0));
    }
  });
}

export interface CabinOptions {
  w: number;
  d: number;
  h: number;
  ry?: number;
  roof?: Paint;
  snow?: boolean;
  /** Returns the chimney top so smoke can be attached. */
}

/** Log cabin: stacked logs, a gable roof (optionally snowed on), a chimney. Returns the chimney top. */
export function cabin(k: Kit, x: number, y: number, z: number, o: CabinOptions): Vector3 {
  return k.footprint('structure', () => {
  const houses = HOUSES.filter((file) => hasKenney(file));
  if (houses.length) {
    const pick = houses[Math.abs(Math.round(x * 17 + z * 11)) % houses.length];
    // These houses are a bit wider than they are tall, so width tracks the footprint asked for.
    const height = Math.max(0.22, o.w / 1.3);
    kenney(k, pick, x, y, z, height, o.ry ?? 0);
    return new Vector3(x, y + height * 0.92, z);
  }
  const chimney = new Vector3();
  k.group(xf(x, y, z, 1, [0, o.ry ?? 0, 0]), () => {
    const logs = Math.max(3, Math.round(o.h / 0.035));
    const r = o.h / logs / 2;
    for (let i = 0; i < logs; i++) {
      const ly = r + i * r * 2;
      const paint = i % 2 ? C.log : C.wood;
      k.add(cyl(1, 1, 7), paint, xf(0, ly, o.d / 2 - r, [r, o.w + 0.03, r], [0, 0, Math.PI / 2]));
      k.add(cyl(1, 1, 7), paint, xf(0, ly, -o.d / 2 + r, [r, o.w + 0.03, r], [0, 0, Math.PI / 2]));
      k.add(cyl(1, 1, 7), paint, xf(o.w / 2 - r, ly, 0, [r, o.d, r], [Math.PI / 2, 0, 0]));
      k.add(cyl(1, 1, 7), paint, xf(-o.w / 2 + r, ly, 0, [r, o.d, r], [Math.PI / 2, 0, 0]));
    }
    k.add(box(), C.log, xf(0, o.h / 2, 0, [o.w - r * 3, o.h, o.d - r * 3]));
    k.add(rbox(0.06, o.h * 0.6, 0.02, 0.006), C.woodDark, xf(-o.w * 0.18, o.h * 0.3, o.d / 2 + 0.005));
    k.add(rbox(0.07, 0.06, 0.02, 0.006), C.windowBlue, xf(o.w * 0.2, o.h * 0.55, o.d / 2 + 0.005), 'glass');
    const rh = o.d * 0.45;
    k.add(prism(), o.roof ?? C.roofRed, xf(0, o.h, 0, [o.d + 0.08, rh, o.w + 0.08], [0, Math.PI / 2, 0]));
    if (o.snow) {
      k.add(prism(), C.snow, xf(0, o.h + 0.025, 0, [o.d + 0.06, rh * 0.95, o.w + 0.1], [0, Math.PI / 2, 0]));
    }
    const cx = o.w * 0.25;
    const cz = -o.d * 0.12;
    const ch = o.h + rh * 0.95;
    k.add(rbox(0.05, ch - o.h * 0.6, 0.05, 0.008), C.rockDark, xf(cx, o.h * 0.6 + (ch - o.h * 0.6) / 2, cz));
    chimney.set(cx, ch, cz).applyMatrix4(k.top);
  });
  return chimney;
});
}

/** Tapered stone obelisk with a pyramid cap. */
export function obelisk(k: Kit, x: number, y: number, z: number, h = 0.8, w = 0.1, paint: Paint = C.cream) {
  k.add(cyl(0.72, 1, 4), paint, xf(x, y + h * 0.45, z, [w * 0.7, h * 0.9, w * 0.7], [0, Math.PI / 4, 0]));
  k.add(pyramid(), paint, xf(x, y + h * 0.9, z, [w * 0.72, h * 0.1, w * 0.72]));
}

/** A dome on a drum, with a little lantern on top. */
export function dome(k: Kit, x: number, y: number, z: number, r: number, paint: Paint, drum: Paint = C.white) {
  k.add(cyl(1, 1, 16), drum, xf(x, y + r * 0.25, z, [r * 0.9, r * 0.5, r * 0.9]));
  k.add(hemisphere(), paint, xf(x, y + r * 0.5, z, r));
  k.add(cyl(1, 1, 8), drum, xf(x, y + r * 1.55, z, [r * 0.16, r * 0.24, r * 0.16]));
  k.add(sphere(), paint, xf(x, y + r * 1.72, z, r * 0.12));
}

/** Little round finials along a roofline (Madrid's palace). */
export function finials(k: Kit, from: Vector3, to: Vector3, n: number, paint: Paint = C.white, s = 0.022) {
  for (let i = 0; i < n; i++) {
    const p = from.clone().lerp(to, n === 1 ? 0.5 : i / (n - 1));
    k.add(cyl(1, 1, 6), paint, xf(p.x, p.y + s * 0.6, p.z, [s * 0.5, s * 1.2, s * 0.5]));
    k.add(sphere('low'), paint, xf(p.x, p.y + s * 1.5, p.z, s * 0.75));
  }
}

/** Figure on a plinth with one arm raised (Santiago's Virgin). */
export function statue(k: Kit, x: number, y: number, z: number, h = 0.16, paint: Paint = '#8a8f4a') {
  k.add(rbox(h * 0.4, h * 0.25, h * 0.4, 0.01), C.cream, xf(x, y + h * 0.125, z));
  k.add(cyl(0.6, 1, 8), paint, xf(x, y + h * 0.5, z, [h * 0.14, h * 0.55, h * 0.14]));
  k.add(sphere(), paint, xf(x, y + h * 0.85, z, h * 0.09));
  k.add(cyl(1, 1, 5), paint, along(new Vector3(x + h * 0.08, y + h * 0.65, z), new Vector3(x + h * 0.3, y + h * 0.9, z), h * 0.03));
}

/** Stone footbridge with an arched opening, spanning from `a` to `b`. */
export function archBridge(k: Kit, a: Vector3, b: Vector3, width = 0.14, rise = 0.1, paint: Paint = C.cream) {
  const dir = b.clone().sub(a);
  const span = dir.length();
  const s = new Shape();
  s.moveTo(-span / 2, 0);
  s.quadraticCurveTo(0, rise * 2.2, span / 2, 0);
  s.lineTo(span / 2, -0.05);
  s.lineTo(-span / 2, -0.05);
  s.closePath();
  const hole = new Path();
  hole.absarc(0, -0.05, span * 0.28, 0, Math.PI, false);
  s.holes.push(hole);
  const g = new ExtrudeGeometry(s, { depth: width, bevelEnabled: true, bevelSize: 0.01, bevelThickness: 0.01, bevelSegments: 1, curveSegments: 10 });
  g.translate(0, 0, -width / 2);
  const mid = a.clone().add(b).multiplyScalar(0.5);
  k.add(g, paint, xf(mid.x, mid.y, mid.z, 1, [0, -Math.atan2(dir.z, dir.x), 0]));
}

/** Red suspension bridge: deck, two towers, main cables and hangers. */
export function suspensionBridge(k: Kit, a: Vector3, b: Vector3, o: { deckY: number; towerH: number; width?: number; paint?: Paint }) {
  const paint = o.paint ?? '#d9532b';
  const width = o.width ?? 0.1;
  const dir = b.clone().sub(a);
  const span = dir.length();
  const mid = a.clone().add(b).multiplyScalar(0.5);
  k.group(xf(mid.x, 0, mid.z, 1, [0, -Math.atan2(dir.z, dir.x), 0]), () => {
    k.add(rbox(span, 0.03, width, 0.006), paint, xf(0, o.deckY, 0));
    const towers = [-span * 0.27, span * 0.27];
    for (const tx of towers) {
      for (const side of [-1, 1]) k.add(rbox(0.03, o.towerH, 0.03, 0.006), paint, xf(tx, o.towerH / 2, side * width * 0.45));
      k.add(rbox(0.03, 0.025, width, 0.006), paint, xf(tx, o.towerH * 0.92, 0));
      k.add(rbox(0.03, 0.025, width, 0.006), paint, xf(tx, o.deckY - 0.04, 0));
      k.add(cyl(1, 1, 8), C.rockDark, xf(tx, (o.deckY - 0.05) / 2 - 0.1, 0, [0.04, o.deckY + 0.1, 0.04]));
    }
    for (const side of [-1, 1]) {
      const z = side * width * 0.45;
      const sag = (x: number) => {
        // Main span between towers sags to just above the deck; side spans run down to the anchors.
        const t0 = towers[0];
        const t1 = towers[1];
        if (x < t0) return o.deckY + ((x + span / 2) / (t0 + span / 2)) * (o.towerH * 0.92 - o.deckY);
        if (x > t1) return o.deckY + ((span / 2 - x) / (span / 2 - t1)) * (o.towerH * 0.92 - o.deckY);
        const u = (x - t0) / (t1 - t0);
        return o.deckY + 0.03 + (o.towerH * 0.92 - o.deckY - 0.03) * Math.pow(2 * u - 1, 2);
      };
      const pts: Vector3[] = [];
      for (let i = 0; i <= 16; i++) {
        const x = -span / 2 + (span * i) / 16;
        pts.push(new Vector3(x, sag(x), z));
      }
      k.add(tube(pts, 0.007, 4), paint);
      for (let i = 1; i < 16; i++) {
        const x = -span / 2 + (span * i) / 16;
        const top = sag(x);
        if (top - o.deckY > 0.02) k.add(cyl(1, 1, 3), paint, xf(x, (top + o.deckY) / 2, z, [0.003, top - o.deckY, 0.003]));
      }
    }
  });
}

export function fence(k: Kit, points: Vector3[], paint: Paint = C.white, h = 0.07) {
  for (let i = 0; i < points.length - 1; i++) {
    const a = points[i];
    const b = points[i + 1];
    const len = a.distanceTo(b);
    const n = Math.max(2, Math.round(len / 0.035));
    for (let j = 0; j <= n; j++) {
      const p = a.clone().lerp(b, j / n);
      k.add(rbox(0.014, h, 0.01, 0.004), paint, xf(p.x, p.y + h / 2, p.z, 1, [0, -Math.atan2(b.z - a.z, b.x - a.x), 0]));
    }
    for (const ry of [0.35, 0.75]) k.add(cyl(1, 1, 4), paint, along(a.clone().setY(a.y + h * ry), b.clone().setY(b.y + h * ry), 0.006));
  }
}

/** A swimming pool set into the ground. */
export function pool(k: Kit, x: number, y: number, z: number, w: number, d: number, rim: Paint = C.white, water: Paint = C.pool, ry = 0) {
  return k.footprint('structure', () => {
  k.group(xf(x, y, z, 1, [0, ry, 0]), () => {
    k.add(rbox(w + 0.06, 0.03, d + 0.06, 0.012), rim, xf(0, 0.005, 0));
    k.add(box(), water, xf(0, 0.022, 0, [w, 0.002, d]), 'water');
  });
});
}

/**
 * A jetty from the land out over water: it starts a little way back from the
 * waterline found along `land` → `toward`, and runs `out` past it. `water`
 * says whether a point is water (inside a pond, or off the island's coast).
 * Posts reach down to `floor` (the pond bed, or the sea).
 */
export function jetty(
  k: Kit,
  water: (x: number, z: number) => boolean,
  land: Vector3,
  toward: Vector3,
  out: number,
  o: { width?: number; floor?: number; paint?: Paint } = {},
) {
  const dir = toward.clone().sub(land).setY(0).normalize();
  let edge = land.clone();
  for (let t = 0; t < 2; t += 0.005) {
    const p = land.clone().addScaledVector(dir, t);
    if (water(p.x, p.z)) {
      edge = p;
      break;
    }
  }
  const a = edge.clone().addScaledVector(dir, -0.07);
  const b = edge.clone().addScaledVector(dir, out);
  return dock(k, a, b, o.width ?? 0.1, o.paint ?? C.wood, o.floor);
}

/** A plank dock running from `a` out to `b`, standing on posts down to `floor`. */
export function dock(k: Kit, a: Vector3, b: Vector3, width = 0.12, paint: Paint = C.wood, floor?: number) {
  return k.footprint('structure', () => {
  const dir = b.clone().sub(a);
  const len = dir.length();
  const ry = -Math.atan2(dir.z, dir.x);
  const n = Math.max(3, Math.round(len / 0.04));
  for (let i = 0; i < n; i++) {
    const p = a.clone().lerp(b, (i + 0.5) / n);
    k.add(rbox(len / n - 0.006, 0.018, width, 0.004), i % 2 ? paint : C.wood, xf(p.x, p.y, p.z, 1, [0, ry, 0]));
  }
  const side = new Vector3(-dir.z, 0, dir.x).normalize().multiplyScalar(width / 2 - 0.01);
  for (const t of [0.25, 0.65, 1]) {
    const p = a.clone().lerp(b, t);
    const bottom = floor ?? p.y - 0.15;
    const h = p.y + 0.01 - bottom;
    for (const s of [-1, 1]) {
      const q = p.clone().addScaledVector(side, s);
      k.add(cyl(1, 1, 6), C.woodDark, xf(q.x, bottom + h / 2, q.z, [0.012, h, 0.012]));
    }
  }
});
}

export function lounger(k: Kit, x: number, y: number, z: number, ry = 0, paint: Paint = C.white) {
  k.group(xf(x, y, z, 1, [0, ry, 0]), () => {
    k.add(rbox(0.06, 0.012, 0.15, 0.004), paint, xf(0, 0.03, 0.02));
    k.add(rbox(0.06, 0.012, 0.07, 0.004), paint, xf(0, 0.06, -0.075, 1, [0.7, 0, 0]));
    for (const s of [-1, 1]) for (const t of [-0.04, 0.07]) k.add(box(), C.woodDark, xf(s * 0.025, 0.012, t, [0.008, 0.025, 0.008]));
  });
}

/** Adirondack-style chair. */
export function chair(k: Kit, x: number, y: number, z: number, ry = 0, paint: Paint = C.ochre) {
  k.group(xf(x, y, z, 1, [0, ry, 0]), () => {
    k.add(rbox(0.06, 0.012, 0.06, 0.004), paint, xf(0, 0.03, 0));
    k.add(rbox(0.06, 0.07, 0.012, 0.004), paint, xf(0, 0.065, -0.03, 1, [-0.3, 0, 0]));
    for (const s of [-1, 1]) k.add(rbox(0.01, 0.03, 0.06, 0.003), paint, xf(s * 0.032, 0.015, 0));
  });
}

/** Ring of stones and crossed logs; pair with `flames` from animated.ts. */
export function firePit(k: Kit, x: number, y: number, z: number) {
  if (kenney(k, 'nature/campfire_logs.glb', x, y, z, 0.045)) return;
  for (let i = 0; i < 8; i++) {
    const a = (i / 8) * 6.28;
    k.add(sphere('low'), C.rockDark, xf(x + Math.cos(a) * 0.05, y + 0.01, z + Math.sin(a) * 0.05, [0.018, 0.014, 0.018]));
  }
  for (let i = 0; i < 3; i++) k.add(cyl(1, 1, 5), C.woodDark, xf(x, y + 0.015, z, [0.01, 0.08, 0.01], [Math.PI / 2, (i / 3) * Math.PI, 0]));
}

/** Bouldering wall with colored holds (Granada). */
export function climbingWall(k: Kit, x: number, y: number, z: number, ry = 0) {
  const holds = [C.red, C.yellow, C.teal, C.pink, '#7d5cff'];
  k.group(xf(x, y, z, 1, [0, ry, 0]), () => {
    k.add(rbox(0.16, 0.24, 0.04, 0.01), C.stucco, xf(0, 0.12, 0, 1, [-0.12, 0, 0]));
    for (let i = 0; i < 9; i++) {
      k.add(sphere('low'), holds[i % holds.length], xf(k.range(-0.06, 0.06), k.range(0.03, 0.22), 0.025 - i * 0.0005, 0.011));
    }
  });
}

/** Two rails with sleepers along a path. */
export function rails(k: Kit, points: Vector3[], gauge = 0.05) {
  const shore = k.shore;
  const line = shore ? points.map((p) => (shoreDistance(shore, p.x, p.z) < 0.04 ? pullInside(shore, p, 0.05) : p)) : points;
  for (let i = 0; i < line.length - 1; i++) {
    const a = line[i];
    const b = line[i + 1];
    const dir = b.clone().sub(a);
    const side = new Vector3(-dir.z, 0, dir.x).normalize().multiplyScalar(gauge / 2);
    for (const s of [-1, 1]) k.add(cyl(1, 1, 4), C.metal, along(a.clone().addScaledVector(side, s).setY(a.y + 0.006), b.clone().addScaledVector(side, s).setY(b.y + 0.006), 0.004));
    const n = Math.max(1, Math.round(dir.length() / 0.03));
    for (let j = 0; j < n; j++) {
      const p = a.clone().lerp(b, (j + 0.5) / n);
      k.add(box(), C.woodDark, xf(p.x, p.y + 0.002, p.z, [gauge * 1.5, 0.006, 0.01], [0, -Math.atan2(dir.z, dir.x) + Math.PI / 2, 0]));
    }
  }
}

/** Awning over a doorway. */
export function awning(k: Kit, x: number, y: number, z: number, w: number, paint: Paint = C.roofOrange, ry = 0) {
  k.add(rbox(w, 0.015, 0.06, 0.005), paint, xf(x, y, z, 1, [0.35, ry, 0]));
}
