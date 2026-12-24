import {
  BoxGeometry,
  BufferAttribute,
  BufferGeometry,
  CatmullRomCurve3,
  ConeGeometry,
  CylinderGeometry,
  ExtrudeGeometry,
  IcosahedronGeometry,
  LatheGeometry,
  Path,
  Shape,
  ShapeGeometry,
  SphereGeometry,
  TorusGeometry,
  TubeGeometry,
  Vector2,
  Vector3,
} from 'three';
import { RoundedBoxGeometry } from 'three/examples/jsm/geometries/RoundedBoxGeometry.js';
import { mergeVertices } from 'three/examples/jsm/utils/BufferGeometryUtils.js';
import { isTouch } from '../../config';

/**
 * Geometry helpers. Unit primitives are shared and placed with a matrix;
 * anything whose proportions matter (rounded corners, extrusions) is cached
 * by its parameters so repeated pieces don't rebuild.
 */

/** Curve resolution multiplier; phones get a little less. */
const Q = isTouch ? 1.5 : 2;
/**
 * Segment count for a round thing. Three- and four-sided pieces (prisms,
 * square posts, agave blades) are shapes in their own right and stay as asked.
 */
export const seg = (n: number) => (n < 5 ? n : Math.round(n * Q));

const cache = new Map<string, BufferGeometry>();
function cached(key: string, make: () => BufferGeometry): BufferGeometry {
  let g = cache.get(key);
  if (!g) {
    g = make();
    cache.set(key, g);
  }
  return g;
}

/** Unit cube centered on the origin. */
export const box = () => cached('box', () => new BoxGeometry(1, 1, 1));
/** Box with soft edges; corners keep their radius at any size. */
export const rbox = (w: number, h: number, d: number, r = 0.02) =>
  cached(`rbox|${w}|${h}|${d}|${r}`, () => new RoundedBoxGeometry(w, h, d, 3, Math.min(r, w / 2, h / 2, d / 2)));
/** Thin rounded-rectangle plate facing +z (windows, doors, signs); `r` up to min(w, h) / 2 makes a pill. */
export const plate = (w: number, h: number, r: number, depth = 0.01) =>
  cached(`plate|${w}|${h}|${r}|${depth}`, () => {
    const rr = Math.min(r, w / 2, h / 2) * 0.999;
    const s = new Shape();
    s.moveTo(-w / 2 + rr, -h / 2);
    s.lineTo(w / 2 - rr, -h / 2);
    s.absarc(w / 2 - rr, -h / 2 + rr, rr, -Math.PI / 2, 0, false);
    s.lineTo(w / 2, h / 2 - rr);
    s.absarc(w / 2 - rr, h / 2 - rr, rr, 0, Math.PI / 2, false);
    s.lineTo(-w / 2 + rr, h / 2);
    s.absarc(-w / 2 + rr, h / 2 - rr, rr, Math.PI / 2, Math.PI, false);
    s.lineTo(-w / 2, -h / 2 + rr);
    s.absarc(-w / 2 + rr, -h / 2 + rr, rr, Math.PI, Math.PI * 1.5, false);
    return new ExtrudeGeometry(s, { depth, bevelEnabled: false, curveSegments: 8 }).translate(0, 0, -depth / 2);
  });

/**
 * Side profile (x, y) pushed out to `width` along z and centered, with rounded
 * edges: car bodies, hulls, arches.
 */
export function profile(points: Vector2[], width: number, round = 0.02) {
  const r = Math.min(round, width * 0.45);
  const geo = new ExtrudeGeometry(new Shape(points), {
    depth: Math.max(width - 2 * r, 0.001),
    bevelEnabled: r > 0,
    bevelThickness: r,
    bevelSize: r * 0.8,
    bevelSegments: 5,
    curveSegments: 12,
  });
  return geo.translate(0, 0, -(width - 2 * r) / 2);
}

/**
 * Unit cone (base radius 1 at y = 0, apex at y = 1) with ridges and gullies:
 * the radius wobbles with a few angular harmonics that drift with height.
 * Not cached; each call is a different mountain.
 */
export function jaggedCone(rand: () => number, around = 16, rings = 6, rough = 0.2): BufferGeometry {
  return jaggedPeak(rand, around, rings, rough)();
}

/**
 * A jagged cone's shape, as a builder. `make(from, grow)` returns the part of
 * the cone above height `from`, stretched back to height 1, with its radius
 * grown by `grow`: placed over the top of the full cone (`make()`) it follows
 * the same ridges exactly, so a snow cap never lets the rock poke through.
 */
export function jaggedPeak(rand: () => number, around = 16, rings = 6, rough = 0.2) {
  const p = [rand() * 6.28, rand() * 6.28, rand() * 6.28];
  return (from = 0, grow = 1): BufferGeometry => {
    const g = new ConeGeometry(1, 1, seg(around), seg(rings), true).translate(0, 0.5, 0);
    const pos = g.attributes.position as BufferAttribute;
    for (let i = 0; i < pos.count; i++) {
      const x = pos.getX(i);
      const local = pos.getY(i);
      const z = pos.getZ(i);
      const y = from + local * (1 - from);
      const a = Math.atan2(z, x);
      const ridge = local > 0.999 ? 0 : Math.sin(a * 3 + p[0] + y * 2) * 0.5 + Math.sin(a * 5 + p[1] + y * 5) * 0.3 + Math.sin(a * 9 + p[2] + y * 9) * 0.2;
      // ConeGeometry's radius at `local` is 1 - local; the full cone's at y is 1 - y.
      const s = (local > 0.999 ? 1 : ((1 - y) / (1 - local)) * (1 + ridge * rough * (0.4 + y * 0.6))) * grow;
      pos.setXYZ(i, x * s, local, z * s);
    }
    g.computeVertexNormals();
    return g;
  };
}

/** Unit sphere; smooth enough for bushes and domes at island scale. */
export const sphere = (detail: 'low' | 'mid' = 'mid') =>
  cached(`sphere|${detail}`, () => (detail === 'low' ? new SphereGeometry(1, seg(8), seg(6)) : new SphereGeometry(1, seg(14), seg(10))));
export const hemisphere = () => cached('hemi', () => new SphereGeometry(1, seg(14), seg(7), 0, Math.PI * 2, 0, Math.PI / 2));
export const ico = (detail = 0) => cached(`ico|${detail}`, () => new IcosahedronGeometry(1, detail));
/** A smooth, lumpy stone: a subdivided icosahedron pushed in and out by a fixed pattern. */
export const rockGeo = () =>
  cached('rock', () => {
    const g = mergeVertices(new IcosahedronGeometry(1, isTouch ? 1 : 2));
    const pos = g.attributes.position as BufferAttribute;
    for (let i = 0; i < pos.count; i++) {
      const x = pos.getX(i), y = pos.getY(i), z = pos.getZ(i);
      const s = 1 + 0.16 * Math.sin(x * 3.1 + 1.3) * Math.cos(z * 2.7 - 0.4) + 0.1 * Math.sin(y * 4.3 + x * 1.7) - 0.12 * Math.max(0, -y);
      pos.setXYZ(i, x * s, y * s, z * s);
    }
    g.computeVertexNormals();
    return g;
  });
/** Cylinder of height 1 centered on the origin. */
export const cyl = (top = 1, bottom = 1, sides = 10) =>
  cached(`cyl|${top}|${bottom}|${sides}`, () => new CylinderGeometry(top, bottom, 1, seg(sides), 1));
/** Cone of height 1 with its base at y = 0. */
export const cone = (sides = 8) =>
  cached(`cone|${sides}`, () => new ConeGeometry(1, 1, seg(sides), 1).translate(0, 0.5, 0));
/** Four-sided pyramid of height 1, base 1×1 at y = 0, edges aligned to the axes. */
export const pyramid = () =>
  cached('pyramid', () => new ConeGeometry(Math.SQRT1_2, 1, 4, 1).rotateY(Math.PI / 4).translate(0, 0.5, 0));
export const torus = (tube = 0.25, arc = Math.PI * 2) =>
  cached(`torus|${tube}|${arc}`, () => new TorusGeometry(1, tube, seg(6), seg(16), arc));

/** Triangular prism for gable roofs: 1 wide (x), 1 tall, 1 deep (z), ridge along z. */
export const prism = () =>
  cached('prism', () => {
    const s = new Shape();
    s.moveTo(-0.5, 0);
    s.lineTo(0.5, 0);
    s.lineTo(0, 1);
    s.closePath();
    return new ExtrudeGeometry(s, { depth: 1, bevelEnabled: false }).translate(0, 0, -0.5);
  });

/** A wobbly closed outline in the XZ plane (as Shape coordinates x, -z). */
export function blobOutline(rand: () => number, radius: number, wobble = 0.06, steps = 28, stretch: [number, number] = [1, 1]): Vector2[] {
  const a = rand() * 6.28;
  const b = rand() * 6.28;
  const pts: Vector2[] = [];
  const n = seg(steps);
  for (let i = 0; i < n; i++) {
    const t = (i / n) * Math.PI * 2;
    const r = radius * (1 + wobble * Math.sin(3 * t + a) + wobble * 0.6 * Math.sin(5 * t + b));
    pts.push(new Vector2(Math.cos(t) * r * stretch[0], Math.sin(t) * r * stretch[1]));
  }
  return pts;
}

export function ellipseOutline(rx: number, rz: number, steps = 24): Vector2[] {
  const n = seg(steps);
  return Array.from({ length: n }, (_, i) => {
    const t = (i / n) * Math.PI * 2;
    return new Vector2(Math.cos(t) * rx, Math.sin(t) * rz);
  });
}

function shapeOf(points: Vector2[], holes: Vector2[][] = []): Shape {
  const s = new Shape(points);
  for (const h of holes) s.holes.push(new Path(h));
  return s;
}

/**
 * Extrudes an XZ outline upward from `bottom` to `top`. Outline points are
 * (x, z) pairs. `taper` narrows the underside (0 = straight walls).
 */
export function slab(points: Vector2[], bottom: number, top: number, bevel = 0.03, taper = 0, holes: Vector2[][] = []): BufferGeometry {
  const depth = Math.max(0.005, top - bottom - bevel * 2);
  // Shape y maps to -z after the rotation below, so flip it to keep outlines in (x, z).
  const flip = (pts: Vector2[]) => pts.map((p) => new Vector2(p.x, -p.y));
  const g = new ExtrudeGeometry(shapeOf(flip(points), holes.map(flip)), {
    depth,
    bevelEnabled: bevel > 0,
    bevelThickness: bevel,
    bevelSize: bevel,
    bevelSegments: 3,
    curveSegments: 8,
  });
  g.rotateX(-Math.PI / 2);
  g.translate(0, bottom + bevel, 0);
  if (taper) {
    const pos = g.attributes.position as BufferAttribute;
    for (let i = 0; i < pos.count; i++) {
      const k = 1 - taper * Math.min(1, Math.max(0, (top - pos.getY(i)) / (top - bottom)));
      pos.setX(i, pos.getX(i) * k);
      pos.setZ(i, pos.getZ(i) * k);
    }
    g.computeVertexNormals();
  }
  return g;
}

/** A flat, upward-facing polygon at height y (ponds, paths, decals). */
export function flat(points: Vector2[], y: number, holes: Vector2[][] = []): BufferGeometry {
  const flip = (pts: Vector2[]) => pts.map((p) => new Vector2(p.x, -p.y));
  const g = new ShapeGeometry(shapeOf(flip(points), holes.map(flip)), seg(6));
  g.rotateX(-Math.PI / 2);
  g.translate(0, y, 0);
  return g;
}

/**
 * A flat strip following a path (rivers, roads, rails). For water, `aWater`
 * carries (distance along the path, flow speed, edge), where edge runs from 0
 * at either bank to 1 mid-stream so the water shader can shade depth and foam.
 */
export function ribbon(
  points: Vector3[],
  width: number,
  opts: { speed?: number; samples?: number; closed?: boolean; halfAt?: (x: number, z: number) => number; /** No overshoot at sharp turns (a fall's lip). */ tight?: boolean; /** Flow runs out from the middle toward both ends (a river spilling off both coasts). */ fromMiddle?: boolean; /** Signed distance to a coast (negative outside); vertices past it slide back along the strip onto it. */ clip?: (x: number, z: number) => number } = {},
): BufferGeometry {
  const curve = new CatmullRomCurve3(points, opts.closed ?? false, opts.tight ? 'centripetal' : 'catmullrom', 0.5);
  const n = opts.samples ?? Math.max(8, Math.ceil(curve.getLength() * 24 * Q));
  /** Columns across the strip: banks, quarter lines and the middle. */
  const ACROSS = [-1, -0.5, 0, 0.5, 1];
  const cols = ACROSS.length;
  const pos: number[] = [];
  const water: number[] = [];
  const idx: number[] = [];
  const up = new Vector3(0, 1, 0);
  const half = opts.fromMiddle ? curve.getLength() / 2 : 0;
  let dist = 0;
  let prev = curve.getPoint(0);
  const lastSide = new Vector3(1, 0, 0);
  for (let i = 0; i <= n; i++) {
    const t = i / n;
    const p = curve.getPoint(t);
    dist += p.distanceTo(prev);
    prev = p;
    const tangent = curve.getTangent(t);
    const side = new Vector3().crossVectors(tangent, up);
    // Vertical runs (waterfalls) have no horizontal side; keep the last one.
    // Steep runs keep the side from before the drop, so the strip doesn't twist.
    if (Math.abs(tangent.y) > 0.6 || side.lengthSq() < 1e-4) side.copy(lastSide);
    else lastSide.copy(side).normalize();
    side.normalize().multiplyScalar(opts.halfAt ? opts.halfAt(p.x, p.z) : width / 2);
    for (const u of ACROSS) {
      let qx = p.x + side.x * u;
      let qz = p.z + side.z * u;
      if (opts.clip && opts.clip(qx, qz) < 0.002) {
        // Slide back along the strip (toward its middle) until on the island.
        const dirX = t < 0.5 ? tangent.x : -tangent.x;
        const dirZ = t < 0.5 ? tangent.z : -tangent.z;
        const len = Math.hypot(dirX, dirZ) || 1;
        for (let step = 0; step < 200 && opts.clip(qx, qz) < 0.002; step++) {
          qx += (dirX / len) * 0.003;
          qz += (dirZ / len) * 0.003;
        }
      }
      pos.push(qx, p.y + side.y * u, qz);
      water.push(opts.fromMiddle ? Math.abs(dist - half) : dist, opts.speed ?? 0, 1 - Math.abs(u));
    }
    if (i < n) {
      for (let c = 0; c < cols - 1; c++) {
        const a = i * cols + c;
        const b = a + cols;
        idx.push(a, a + 1, b, a + 1, b + 1, b);
      }
    }
  }
  const g = new BufferGeometry();
  g.setAttribute('position', new BufferAttribute(new Float32Array(pos), 3));
  g.setAttribute('aWater', new BufferAttribute(new Float32Array(water), 3));
  g.setIndex(idx);
  g.computeVertexNormals();
  return g;
}

/**
 * Still water filling `points` at height `y`, built as concentric rings so
 * `aWater.z` (edge) runs from 0 at the shore to 1 in the middle.
 */
export function waterSurface(points: Vector2[], y: number): BufferGeometry {
  let cx = 0;
  let cz = 0;
  for (const p of points) {
    cx += p.x;
    cz += p.y;
  }
  cx /= points.length;
  cz /= points.length;
  const RINGS = [1, 0.9, 0.75, 0.55, 0.3];
  const EDGE = [0, 0.35, 0.6, 0.82, 0.95];
  const n = points.length;
  const pos: number[] = [];
  const water: number[] = [];
  for (let r = 0; r < RINGS.length; r++) {
    for (const p of points) {
      pos.push(cx + (p.x - cx) * RINGS[r], y, cz + (p.y - cz) * RINGS[r]);
      water.push(0, 0, EDGE[r]);
    }
  }
  const center = pos.length / 3;
  pos.push(cx, y, cz);
  water.push(0, 0, 1);
  const idx: number[] = [];
  for (let r = 0; r < RINGS.length - 1; r++) {
    for (let i = 0; i < n; i++) {
      const a = r * n + i;
      const b = r * n + ((i + 1) % n);
      const c = a + n;
      const d = b + n;
      idx.push(a, c, b, b, c, d);
    }
  }
  const last = (RINGS.length - 1) * n;
  for (let i = 0; i < n; i++) idx.push(last + i, center, last + ((i + 1) % n));
  const g = new BufferGeometry();
  g.setAttribute('position', new BufferAttribute(new Float32Array(pos), 3));
  g.setAttribute('aWater', new BufferAttribute(new Float32Array(water), 3));
  g.setIndex(idx);
  g.computeVertexNormals();
  // Outlines may wind either way; the surface must face up.
  const ny = g.attributes.normal.getY(center);
  if (ny < 0) {
    const arr = g.index!.array as Uint32Array | Uint16Array;
    for (let i = 0; i < arr.length; i += 3) [arr[i + 1], arr[i + 2]] = [arr[i + 2], arr[i + 1]];
    g.computeVertexNormals();
  }
  return g;
}

/** Surface of revolution from (radius, y) pairs. */
export function lathe(profile: [number, number][], sides = 14): BufferGeometry {
  return new LatheGeometry(
    profile.map(([r, y]) => new Vector2(r, y)),
    seg(sides),
  );
}

/** A tube through points, for cables, rails and trunks with a curve. */
export function tube(points: Vector3[], radius: number, radial = 5): BufferGeometry {
  const curve = new CatmullRomCurve3(points);
  return new TubeGeometry(curve, Math.max(6, Math.ceil(curve.getLength() * 20 * Q)), radius, seg(radial), false);
}
