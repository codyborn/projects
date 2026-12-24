import { CatmullRomCurve3, Group, Vector3 } from 'three';
import { along as coreAlong, xf, type Kit } from './core';
import { box, cyl } from './shapes';
import { kenney, kenneyNativeMesh, kenneySize, type KenneyFile } from './kenney';

/**
 * Higher-level Kenney placement for recipes: runs of fencing, scattered
 * clusters, and lines of street furniture. Everything bakes into the island.
 */

export const pickFrom = <T>(k: Kit, list: readonly T[]): T => list[Math.floor(k.rand() * list.length)];

/**
 * Tiles a fence (or hedge, wall, rail) model from `a` to `b`, `height` tall.
 * The model's long axis is assumed to be x, which Kenney fence pieces use.
 */
export function fenceRun(k: Kit, a: Vector3, b: Vector3, height: number, file: KenneyFile = 'nature/fence_simple.glb') {
  const size = kenneySize(file);
  if (!size) return;
  const span = Math.max(size.halfX, size.halfZ) * 2 * height;
  const alongX = size.halfX >= size.halfZ;
  const dir = b.clone().sub(a);
  const len = Math.hypot(dir.x, dir.z);
  const n = Math.max(1, Math.round(len / span));
  // Stretch slightly so the run closes exactly on `b`.
  const stretch = len / (n * span);
  const ry = -Math.atan2(dir.z, dir.x) + (alongX ? 0 : Math.PI / 2);
  for (let i = 0; i < n; i++) {
    const t = (i + 0.5) / n;
    const p = a.clone().lerp(b, t);
    const s: [number, number, number] = alongX ? [stretch, 1, 1] : [1, 1, stretch];
    kenney(k, file, p.x, p.y, p.z, height, ry, { footprint: false, stretch: s });
  }
}

/** A closed fence around the polygon `corners` (one run per edge). */
export function fenceLoop(k: Kit, corners: Vector3[], height: number, file?: KenneyFile, skip: number[] = []) {
  for (let i = 0; i < corners.length; i++) {
    if (skip.includes(i)) continue;
    fenceRun(k, corners[i], corners[(i + 1) % corners.length], height, file);
  }
}

export interface ClusterOptions {
  /** Height range for each piece. */
  h: [number, number];
  /** Keep this far from the center (a ring rather than a disc). */
  inner?: number;
  footprint?: 'prop' | false;
}

/** `n` random picks from `files` scattered in a disc of radius `r` around (x, z). */
export function cluster(k: Kit, files: readonly KenneyFile[], x: number, y: number, z: number, r: number, n: number, o: ClusterOptions) {
  for (let i = 0; i < n; i++) {
    const a = k.range(0, Math.PI * 2);
    const d = (o.inner ?? 0) + Math.sqrt(k.rand()) * (r - (o.inner ?? 0));
    kenney(k, pickFrom(k, files), x + Math.cos(a) * d, y, z + Math.sin(a) * d, k.range(o.h[0], o.h[1]), k.range(0, 6.28), {
      footprint: o.footprint ?? false,
    });
  }
}

/** Evenly spaced pieces along a polyline (street lamps along a path, posts along a quay). */
export function alongPath(k: Kit, file: KenneyFile, points: Vector3[], spacing: number, height: number, ry = 0) {
  let carry = spacing / 2;
  for (let i = 0; i < points.length - 1; i++) {
    const a = points[i];
    const b = points[i + 1];
    const len = a.distanceTo(b);
    while (carry <= len) {
      const p = a.clone().lerp(b, carry / len);
      kenney(k, file, p.x, p.y, p.z, height, ry, { footprint: false });
      carry += spacing;
    }
    carry -= len;
  }
}

export interface LogCabinOptions {
  /** World size of one modular cell (the kit's walls are 1 unit square). */
  unit?: number;
  /** Cells along x (the gable faces ±z). */
  w?: number;
  /** Cells along z. */
  d?: number;
  ry?: number;
  snow?: boolean;
  chimney?: boolean;
}

/**
 * A log cabin assembled from the Holiday Kit's modular pieces: corner posts,
 * a door and windows on the front, a pitched (optionally snowy) roof with
 * gable ends. Faces +z before `ry`. Returns the world-space chimney top.
 */
export function logCabin(k: Kit, x: number, y: number, z: number, o: LogCabinOptions = {}): Vector3 {
  const unit = o.unit ?? 0.14;
  const W = o.w ?? 2;
  const D = o.d ?? 2;
  const snow = o.snow ?? false;
  const roof: KenneyFile = snow ? 'holiday/cabin-roof-snow.glb' : 'holiday/cabin-roof.glb';
  const roofChimney: KenneyFile = snow ? 'holiday/cabin-roof-snow-chimney.glb' : 'holiday/cabin-roof-chimney.glb';
  const windows: KenneyFile[] = ['holiday/cabin-window-a.glb', 'holiday/cabin-window-b.glb', 'holiday/cabin-window-c.glb'];
  const piece = (file: KenneyFile, cx: number, cy: number, cz: number, ry: number, mirror = false) =>
    kenney(k, file, cx, cy, cz, 1, ry, { native: true, footprint: false, stretch: mirror ? [-1, 1, 1] : undefined });
  const chimneyTop = new Vector3();
  k.footprint('structure', () => {
    k.group(xf(x, y, z, unit, [0, o.ry ?? 0, 0]), () => {
      const cx = (i: number) => i - (W - 1) / 2;
      const cz = (j: number) => j - (D - 1) / 2;
      const door = Math.floor((W - 1) / 2);
      for (let i = 0; i < W; i++) {
        piece(i === door ? 'holiday/cabin-doorway.glb' : windows[i % windows.length], cx(i), 0, cz(D - 1), 0);
        piece(i % 2 ? 'holiday/cabin-wall.glb' : windows[(i + 1) % windows.length], cx(i), 0, cz(0), Math.PI);
      }
      for (let j = 0; j < D; j++) {
        piece(j % 2 ? windows[2] : 'holiday/cabin-wall.glb', cx(W - 1), 0, cz(j), Math.PI / 2);
        piece(j % 2 ? 'holiday/cabin-wall.glb' : windows[0], cx(0), 0, cz(j), -Math.PI / 2);
      }
      piece('holiday/cabin-corner.glb', cx(0), 0, cz(D - 1), 0);
      piece('holiday/cabin-corner.glb', cx(W - 1), 0, cz(D - 1), Math.PI / 2);
      piece('holiday/cabin-corner.glb', cx(W - 1), 0, cz(0), Math.PI);
      piece('holiday/cabin-corner.glb', cx(0), 0, cz(0), -Math.PI / 2);
      // Roof: each piece is one slope over one cell, ridge on its -x edge.
      for (let j = 0; j < D; j++) {
        for (let i = 0; i < W; i++) {
          const right = cx(i) > 0;
          const file = o.chimney !== false && j === 0 && i === W - 1 ? roofChimney : roof;
          piece(file, cx(i), 1, cz(j), right ? 0 : Math.PI);
        }
      }
      for (let i = 0; i < W; i++) {
        const right = cx(i) > 0;
        piece('holiday/cabin-wall-roof.glb', cx(i), 1, cz(D - 1), 0, !right);
        piece('holiday/cabin-wall-roof.glb', cx(i), 1, cz(0), Math.PI, right);
      }
    });
  });
  const m = xf(x, y, z, unit, [0, o.ry ?? 0, 0]);
  chimneyTop.set((W - 1) / 2 + 0.2, 2.1, -(D - 1) / 2).applyMatrix4(m);
  return chimneyTop;
}

/** Lungta order: sky, air, fire, water, earth. */
const PRAYER = ['#2f6fd6', '#ffffff', '#e0352b', '#2fa84f', '#f5c518'];

/**
 * A string of Tibetan prayer flags sagging between two posts: small squares
 * in the five lungta colours, repeating. `a` and `b` are the post bases.
 */
export function prayerFlags(
  k: Kit,
  a: Vector3,
  b: Vector3,
  o: { post?: number; sag?: number; flag?: number; /** `a` / `b` are already tie-off points (a spire, a summit), with no post. */ tiedA?: boolean; tiedB?: boolean; /** Repeating flag colours (bunting); defaults to the lungta five. */ colors?: string[] } = {},
) {
  const post = o.post ?? 0.22;
  const sag = o.sag ?? 0.06;
  const size = o.flag ?? 0.03;
  const posts = [...(o.tiedA ? [] : [a]), ...(o.tiedB ? [] : [b])];
  for (const p of posts) k.add(cyl(1, 1, 6), '#6b4a32', xf(p.x, p.y + post / 2, p.z, [0.007, post, 0.007]));
  const ta = o.tiedA ? a.clone() : a.clone().add(new Vector3(0, post - 0.01, 0));
  const tb = o.tiedB ? b.clone() : b.clone().add(new Vector3(0, post - 0.01, 0));
  const top = (t: number) => ta.clone().lerp(tb, t).add(new Vector3(0, -Math.sin(Math.PI * t) * sag, 0));
  const len = Math.hypot(b.x - a.x, b.z - a.z);
  const ry = -Math.atan2(b.z - a.z, b.x - a.x);
  const segs = 12;
  for (let i = 0; i < segs; i++) {
    const p0 = top(i / segs);
    const p1 = top((i + 1) / segs);
    k.add(cyl(1, 1, 4), '#d8cfc0', coreAlong(p0, p1, 0.0025));
  }
  const n = Math.max(3, Math.floor(len / (size * 1.25)));
  for (let i = 1; i < n; i++) {
    const t = i / n;
    const p = top(t);
    const colors = o.colors ?? PRAYER;
    k.add(box(), colors[i % colors.length], xf(p.x, p.y - size * 0.55, p.z, [size, size * 1.05, 0.002], [0, ry, (k.rand() - 0.5) * 0.25]));
  }
}

/**
 * Places a Kenney model scaled so its footprint is `width` across (its wider
 * side), rather than by height. `tall` stretches it vertically on top of that.
 * Returns the resulting height (0 if the model isn't loaded).
 */
export function kenneyFit(k: Kit, file: KenneyFile, x: number, y: number, z: number, width: number, ry = 0, tall = 1, footprint: 'prop' | 'structure' | false = 'structure'): number {
  const size = kenneySize(file);
  if (!size) return 0;
  const h = width / (2 * Math.max(size.halfX, size.halfZ));
  kenney(k, file, x, y, z, h, ry, { stretch: tall === 1 ? undefined : [1, tall, 1], footprint });
  return h * tall;
}

export interface TrainCar {
  file: KenneyFile;
  /** Turn the car round (a tail car that is the nose model facing back). */
  reversed?: boolean;
}

/**
 * A train of Kenney cars running round a closed loop of `points` (rail-top
 * height), each car following the track. Cars are scaled by `scale` from the
 * kit's own units; their long axis is z.
 */
export function train(k: Kit, points: Vector3[], cars: TrainCar[], o: { scale: number; speed?: number; gap?: number }) {
  const curve = new CatmullRomCurve3(points, true, 'centripetal');
  const length = curve.getLength();
  const speed = o.speed ?? 0.25;
  const gap = o.gap ?? 0.006;
  k.part(() => {
    const root = new Group();
    const placed: { object: Group; back: number }[] = [];
    let back = 0;
    for (const car of cars) {
      const m = kenneyNativeMesh(car.file);
      if (!m) continue;
      const len = (m.max.z - m.min.z) * o.scale;
      const mount = new Group();
      const body = m.object;
      body.scale.setScalar(o.scale);
      // Wheels on the rails, centred on the mount.
      body.position.set(0, -m.min.y * o.scale, -((m.min.z + m.max.z) / 2) * o.scale);
      if (car.reversed) {
        body.rotation.y = Math.PI;
        body.position.z *= -1;
      }
      mount.add(body);
      root.add(mount);
      placed.push({ object: mount, back: back + len / 2 });
      back += len + gap;
    }
    const tangent = new Vector3();
    return {
      object: root,
      update(t) {
        const head = ((t * speed) / length) % 1;
        for (const car of placed) {
          let u = head - car.back / length;
          u -= Math.floor(u);
          curve.getPointAt(u, car.object.position);
          curve.getTangentAt(u, tangent);
          car.object.rotation.y = Math.atan2(tangent.x, tangent.z);
        }
      },
    };
  });
}
