import { BufferGeometry, CatmullRomCurve3, CircleGeometry, Color, Float32BufferAttribute, Vector2, Vector3 } from 'three';
import { TEX, xf, type Kit, type Paint } from './core';
import { blobOutline, jaggedPeak, prism, pyramid, ribbon, slab, sphere, waterSurface } from './shapes';
import { C } from './colors';
import { foam } from './animated';

/** Height of a standard island's top surface; recipes stand things on it. */
export const TOP = 0.36;

export function scaleOutline(points: Vector2[], s: number, dx = 0, dz = 0): Vector2[] {
  return points.map((p) => new Vector2(p.x * s + dx, p.y * s + dz));
}

export interface PuckOptions {
  top?: Paint;
  side?: Paint;
  sideDark?: Paint;
  radius?: number;
  wobble?: number;
  /** Stretch the outline along x and z. */
  stretch?: [number, number];
  outline?: Vector2[];
  topY?: number;
  /** Paved (a city on a sea wall): plain surfaces, no grass patches or earth strata. */
  paved?: boolean;
}

/**
 * The island body from the art: a thick rounded slab with a colored top
 * (grass, sand, snow, cobbles) over two bands of earth that reach below the
 * waterline. Returns the outline so recipes can follow the coast.
 */
export function puck(k: Kit, o: PuckOptions = {}): Vector2[] {
  const topY = o.topY ?? TOP;
  const outline = o.outline ?? blobOutline(k.rand, o.radius ?? 0.95, o.wobble ?? 0.05, 56, o.stretch ?? [1, 1]);
  // The grass cap is a hair larger than the outline rivers and paths measure against.
  k.shore = scaleOutline(outline, 1.015);
  k.ground = o.top ?? C.grass;
  k.topY = topY;
  k.textured(o.paved ? TEX.plain : TEX.earth, () => {
    k.add(slab(scaleOutline(outline, 0.97), -0.5, topY - 0.2, 0.03, 0.14), o.sideDark ?? C.dirtDark);
    k.add(slab(outline, topY - 0.24, topY - 0.06, 0.035), o.side ?? C.dirt);
  });
  k.textured(o.paved ? TEX.plain : TEX.ground, () => k.add(slab(scaleOutline(outline, 1.015), topY - 0.1, topY, 0.045), o.top ?? C.grass));
  return outline;
}

/**
 * A raised layer of land with its own earth sides, standing on a lower island
 * top: a grassy plateau behind a beach, a terrace above a plaza.
 */
export function plateau(k: Kit, outline: Vector2[], bottom: number, top: number, paint: Paint = C.grass, side: Paint = C.dirt) {
  k.textured(TEX.earth, () => k.add(slab(scaleOutline(outline, 0.985), bottom, top - 0.05, 0.03), side));
  k.textured(TEX.ground, () => k.add(slab(outline, top - 0.08, top, 0.04), paint));
}

/** A lower shelf hugging part of the coast, e.g. a beach in front of a grass top. */
export function shelf(k: Kit, outline: Vector2[], bottom: number, top: number, paint: Paint, bevel = 0.04) {
  k.textured(TEX.ground, () => k.add(slab(outline, bottom, top, bevel), paint));
}

/** A rounded rise in the ground; half of it is buried below `y`. */
export function hill(k: Kit, x: number, z: number, sx: number, sy: number, sz: number, paint: Paint = C.grassDark, y = TOP - 0.02) {
  [x, z] = onIsland(k, x, z, Math.max(sx, sz) * 0.9);
  k.peaks.push({ x, z, rx: sx, rz: sz, y, h: sy, round: true });
  k.textured(TEX.ground, () => k.add(sphere(), paint, xf(x, y, z, [sx, sy, sz])));
}

export interface Hump {
  x: number;
  z: number;
  sx: number;
  sz: number;
  h: number;
}

/** Whether (x, z) lies inside an outline in the x/z plane. */
export function insideOutline(outline: Vector2[], x: number, z: number) {
  let inside = false;
  for (let i = 0, j = outline.length - 1; i < outline.length; j = i++) {
    const yi = outline[i].y, yj = outline[j].y;
    const xi = outline[i].x, xj = outline[j].x;
    if ((yi > z) !== (yj > z) && x < ((xj - xi) * (z - yi)) / (yj - yi) + xi) inside = !inside;
  }
  return inside;
}

/**
 * Overlapping mounds as one smooth heightfield. Each bump falls off with a
 * cubic (zero slope at the rim), and they add rather than crease where they
 * meet. Returns the height function so recipes can sit things on top.
 * Pass the island outline as `clip` so a bump can't grow a rectangular pad
 * past the coast.
 */
export function humps(k: Kit, bumps: Hump[], paint: Paint, y0 = TOP, clip?: Vector2[]): (x: number, z: number) => number {
  const height = (x: number, z: number) => {
    if (clip && !insideOutline(clip, x, z)) return y0;
    let y = 0;
    for (const b of bumps) {
      const u = (x - b.x) / b.sx;
      const w = (z - b.z) / b.sz;
      const r2 = u * u + w * w;
      if (r2 < 1) {
        // Raised cosine: full height in the middle, zero slope at the rim.
        y += b.h * 0.5 * (1 + Math.cos(Math.PI * Math.sqrt(r2)));
      }
    }
    return y0 + y;
  };
  let minX = Infinity, maxX = -Infinity, minZ = Infinity, maxZ = -Infinity;
  for (const b of bumps) {
    minX = Math.min(minX, b.x - b.sx);
    maxX = Math.max(maxX, b.x + b.sx);
    minZ = Math.min(minZ, b.z - b.sz);
    maxZ = Math.max(maxZ, b.z + b.sz);
  }
  const NU = 28;
  const NV = 28;
  const pos: number[] = [];
  const index: number[] = [];
  for (let j = 0; j <= NV; j++) {
    const zv = minZ + (j / NV) * (maxZ - minZ);
    for (let i = 0; i <= NU; i++) {
      const xv = minX + (i / NU) * (maxX - minX);
      pos.push(xv, height(xv, zv), zv);
    }
  }
  const yAt = (i: number, j: number) => pos[(j * (NU + 1) + i) * 3 + 1];
  const floor = y0 + 0.008;
  for (let j = 0; j < NV; j++) {
    for (let i = 0; i < NU; i++) {
      // Skip the unused rectangular domain: quads that never leave the island top
      // would otherwise show up as a hard-edged pad around the mounds.
      if (yAt(i, j) <= floor && yAt(i + 1, j) <= floor && yAt(i + 1, j + 1) <= floor && yAt(i, j + 1) <= floor) continue;
      const a = j * (NU + 1) + i;
      const b = a + 1;
      const d = a + NU + 1;
      const c = d + 1;
      // CCW from above so the field faces +y.
      index.push(a, d, b, b, d, c);
    }
  }
  const g = new BufferGeometry();
  g.setAttribute('position', new Float32BufferAttribute(pos, 3));
  g.setIndex(index);
  g.computeVertexNormals();
  k.textured(TEX.ground, () => k.add(g, paint));
  return height;
}

export interface DuneOptions {
  length: number;
  width: number;
  height: number;
  /** Yaw; the ridge runs along local x, the slip face is on local -z (away from the camera). */
  ry?: number;
  paint?: Paint;
  /** The steep slip face, usually a shade darker. */
  shade?: Paint;
  y?: number;
}

/**
 * Sand dune: a ridge whose sharp crest snakes along its length, with a long
 * gentle windward slope and a short concave slip face, tapering to points.
 * The two slopes are separate surfaces so the crest stays crisp.
 */
export function dune(k: Kit, x: number, z: number, o: DuneOptions) {
  const seg = 20;
  const rows = 6;
  const phase = k.range(0, 6.28);
  const bend = k.range(0.22, 0.36);
  const taper = (u: number) => Math.pow(Math.max(0, 1 - u * u), 0.7);
  const crest = (u: number) => 0.15 + bend * Math.sin(u * 2.6 + phase);
  const peak = (u: number) => o.height * taper(u) * (0.75 + 0.25 * Math.sin(u * 4.2 + phase));
  const halfWidth = (u: number) => (o.width / 2) * (0.5 + 0.5 * taper(u));

  const surface = (slip: boolean) => {
    const pos: number[] = [];
    for (let i = 0; i <= seg; i++) {
      const u = (i / seg) * 2 - 1;
      const c = crest(u);
      const h = peak(u);
      for (let j = 0; j <= rows; j++) {
        const t = j / rows;
        const across = slip ? c + (1 - c) * t : -1 + (c + 1) * t;
        const y = slip ? h * Math.pow(1 - t, 1.15) : h * (1 - Math.pow(1 - t, 1.25));
        pos.push((u * o.length) / 2, y, across * halfWidth(u));
      }
    }
    const index: number[] = [];
    for (let i = 0; i < seg; i++) {
      for (let j = 0; j < rows; j++) {
        const a = i * (rows + 1) + j;
        const b = a + rows + 1;
        index.push(a, a + 1, b, b, a + 1, b + 1);
      }
    }
    const g = new BufferGeometry();
    g.setAttribute('position', new Float32BufferAttribute(pos, 3));
    g.setIndex(index);
    g.computeVertexNormals();
    return g;
  };
  // Built with the slip face on +z, then turned half around so it faces away.
  const m = xf(x, o.y ?? TOP - 0.02, z, 1, [0, (o.ry ?? 0) + Math.PI, 0]);
  k.textured(TEX.ground, () => {
    k.add(surface(false), o.paint ?? C.sand, m);
    k.add(surface(true), o.shade ?? C.sandDark, m);
  });
}

/**
 * Where a peak with base radius `r` stands: at (x, z), or scooted in just far
 * enough that its base stays on the island instead of hanging off the coast.
 */
function onIsland(k: Kit, x: number, z: number, r: number): [number, number] {
  if (!k.shore) return [x, z];
  const p = pullInside(k.shore, new Vector3(x, 0, z), r);
  return [p.x, p.z];
}

/** A ridged peak, optionally snow-capped down its top 40%. */
export function mountain(k: Kit, x: number, z: number, r: number, h: number, paint: Paint = C.mountain, snow?: Paint, y = TOP - 0.04) {
  [x, z] = onIsland(k, x, z, r * 0.95);
  k.peaks.push({ x, z, rx: r, rz: r * 0.9, y, h, round: false });
  const spin = k.rand() * 6.28;
  const shape = jaggedPeak(k.rand);
  k.textured(TEX.rock, () => k.add(shape(), paint, xf(x, y, z, [r, h, r * 0.9], [0, spin, 0])));
  if (snow) {
    // The cap is the mountain's own top, pushed out a little, so it sits on
    // every ridge instead of a rescaled copy whose ridges don't line up.
    const cap = 0.4;
    k.textured(TEX.ground, () =>
      k.add(shape(1 - cap, 1.06), snow, xf(x, y + h * (1 - cap), z, [r, h * cap + 0.006, r * 0.9], [0, spin, 0])),
    );
  }
}

/** A rugged rock outcrop: clustered columns of rounded lumps, tallest in the middle. */
export function crag(k: Kit, x: number, z: number, r: number, h: number, paint: Paint = C.redRock, dark: Paint = C.redRockDark, y = TOP - 0.04) {
  [x, z] = onIsland(k, x, z, r * 0.95);
  k.peaks.push({ x, z, rx: r, rz: r * 0.8, y, h, round: true });
  const columns = 5;
  for (let c = 0; c < columns; c++) {
    const center = c === 0;
    const a = (c / (columns - 1)) * 6.28 + k.range(-0.3, 0.3);
    const off = center ? 0 : r * k.range(0.45, 0.65);
    const cx = x + Math.cos(a) * off;
    const cz = z + Math.sin(a) * off * 0.8;
    const ch = h * (center ? 1 : k.range(0.45, 0.7));
    const lumps = center ? 5 : 3;
    for (let i = 0; i < lumps; i++) {
      const t = i / lumps;
      const lr = r * (center ? 0.55 : 0.42) * (1 - t * 0.55);
      const m = xf(cx + k.range(-0.02, 0.02), y + ch * (t * 0.85 + 0.1), cz, [lr, (ch / lumps) * 0.85, lr * 0.9], [0, k.rand() * 6, k.range(-0.15, 0.15)]);
      k.textured(TEX.rock, () => k.add(sphere(), (i + c) % 2 ? paint : dark, m));
    }
  }
}

/**
 * A horn like the Matterhorn: one four-sided peak, two shoulders, and a snow
 * cap that follows the same ridges instead of a round cone.
 */
export function horn(k: Kit, x: number, z: number, r: number, h: number, paint: Paint = C.mountainGrey, snow: Paint = C.snow, y = TOP - 0.04) {
  [x, z] = onIsland(k, x, z, r * 0.9);
  k.peaks.push({ x, z, rx: r, rz: r * 0.78, y, h, round: false });
  const spin = 0.45;
  k.textured(TEX.rock, () => {
    k.add(pyramid(), paint, xf(x, y, z, [r, h, r * 0.78], [0, spin, 0]));
    k.add(pyramid(), paint, xf(x - r * 0.42, y, z + r * 0.1, [r * 0.48, h * 0.5, r * 0.4], [0, spin + 0.5, 0]));
    k.add(pyramid(), paint, xf(x + r * 0.36, y, z - r * 0.08, [r * 0.4, h * 0.44, r * 0.34], [0, spin - 0.4, 0]));
  });
  // Snow on the top 45%: the summit pyramid's own top, pushed out 6% so no rock shows through.
  const cap = 0.45;
  const grow = cap * 1.06;
  k.textured(TEX.ground, () => k.add(pyramid(), snow, xf(x, y + h * (1 - cap), z, [r * grow, h * cap + 0.008, r * 0.78 * grow], [0, spin, 0])));
}

/** One sandstone slab leaning back from the camera, with a little talus at the foot. */
export function flatiron(k: Kit, x: number, z: number, w: number, h: number, paint: Paint = C.redRock, y = TOP) {
  const lean = 0.7;
  k.textured(TEX.rock, () => {
    k.add(prism(), paint, xf(x, y + 0.05, z, [w, h, Math.max(0.08, w * 0.34)], [lean, 0.08, 0]));
    k.add(sphere(), paint, xf(x, y + 0.02, z + w * 0.22, [w * 0.3, 0.04, w * 0.18]));
  });
}

/** A cluster of peaks along a ridge, tallest in the middle. */
export function range(k: Kit, from: Vector3, to: Vector3, peaks: number, r: number, h: number, paint: Paint, snow?: Paint) {
  for (let i = 0; i < peaks; i++) {
    const t = peaks === 1 ? 0.5 : i / (peaks - 1);
    const p = from.clone().lerp(to, t);
    const tall = 1 - Math.abs(t - 0.5) * 0.7;
    mountain(k, p.x + k.range(-0.04, 0.04), p.z + k.range(-0.04, 0.04), r * k.range(0.85, 1.1), h * tall * k.range(0.85, 1.1), paint, snow, p.y);
  }
}

/** Water lying on top of the ground, with an optional rim (sand, stone, ice). */
export function pond(k: Kit, outline: Vector2[], y = TOP, paint: Paint = C.water, rim?: { paint: Paint; width: number }) {
  if (rim) k.add(slab(scaleOutline(outline, 1 + rim.width), y - 0.02, y + 0.006, 0.006), rim.paint);
  k.add(waterSurface(outline, y + 0.008), paint, undefined, 'water');
}

/** `paint` mixed toward `toward` by `t`, as a hex string. */
export function blend(paint: Paint, toward: Paint, t: number): string {
  return new Color(paint).lerp(new Color(toward), t).getStyle();
}

/** Radius of the rounded rim on an island top (the cap slab's bevel). */
const RIM = 0.045;

/**
 * Where a line leaving the island from `end` along `dir` crosses the coast,
 * and the outward normal there. Null when it doesn't reach the coast nearby.
 */
function coastCrossing(outline: Vector2[], end: Vector3, dir: Vector3, within: number): { at: Vector3; out: Vector3 } | null {
  const d = dir.clone().setY(0);
  if (d.lengthSq() < 1e-8) return null;
  d.normalize();
  const start = shoreDistance(outline, end.x, end.z);
  if (start > within) return null;
  let at = end.clone();
  if (start > 0) {
    for (let t = 0; t < within + 0.3; t += 0.004) {
      const p = end.clone().addScaledVector(d, t);
      if (shoreDistance(outline, p.x, p.z) <= 0) {
        at = p;
        break;
      }
    }
  } else {
    // Overhanging: walk back onto the coast.
    for (let t = 0; t < 0.6; t += 0.004) {
      const p = end.clone().addScaledVector(d, -t);
      if (shoreDistance(outline, p.x, p.z) >= 0) {
        at = p;
        break;
      }
    }
  }
  // Leave square to the coast, so the fall hangs flat against the island's
  // side instead of slicing into it at the strip's heading.
  return { at, out: coastNormal(outline, at.x, at.z) };
}

/** The outward normal of the coast nearest (x, z), level. */
export function coastNormal(outline: Vector2[], x: number, z: number): Vector3 {
  let best = Infinity;
  const out = new Vector3();
  let cx = 0;
  let cz = 0;
  for (const p of outline) {
    cx += p.x / outline.length;
    cz += p.y / outline.length;
  }
  for (let i = 0, j = outline.length - 1; i < outline.length; j = i++) {
    const a = outline[j];
    const b = outline[i];
    const dx = b.x - a.x;
    const dz = b.y - a.y;
    const len2 = dx * dx + dz * dz || 1;
    const t = Math.max(0, Math.min(1, ((x - a.x) * dx + (z - a.y) * dz) / len2));
    const d = Math.hypot(a.x + dx * t - x, a.y + dz * t - z);
    if (d < best) {
      best = d;
      out.set(dz, 0, -dx);
      // Point it away from the middle of the island.
      if (out.x * (a.x + dx * t - cx) + out.z * (a.y + dz * t - cz) < 0) out.negate();
    }
  }
  return out.normalize();
}

/**
 * Points carrying a strip from inside the coast over the island's rounded rim:
 * flat to the coast, round the bevel, then down the side to `bottom`.
 * `lift` keeps the strip a hair above the surface it drapes over.
 */
function overRim(crossing: { at: Vector3; out: Vector3 }, y: number, top: number, bottom: number, lift: number, side = RIM + 0.004): Vector3[] {
  const { at, out } = crossing;
  const pts: Vector3[] = [];
  for (const back of [0.05, 0.02]) pts.push(at.clone().addScaledVector(out, -back).setY(y));
  for (const t of [0, 0.25, 0.5, 0.75, 1]) {
    const a = (t * Math.PI) / 2;
    const o = Math.sin(a) * RIM;
    const h = top - RIM + Math.cos(a) * RIM;
    // Normal of the rounded rim at this point, to lift the strip off it.
    pts.push(at.clone().addScaledVector(out, o + Math.sin(a) * lift).setY(Math.max(h + Math.cos(a) * lift, h)));
  }
  if (bottom < top - RIM - 0.005) {
    for (const t of [0.35, 1]) pts.push(at.clone().addScaledVector(out, side).setY(top - RIM + (bottom - (top - RIM)) * t));
  }
  return pts;
}

/** The guide with points near the coast trimmed off its two ends (the rim points take over there). */
function trimEnds(outline: Vector2[] | null, guide: Vector3[], trimHead: boolean, trimTail: boolean): Vector3[] {
  if (!outline) return guide;
  let a = 0;
  let b = guide.length;
  const near = (p: Vector3) => shoreDistance(outline, p.x, p.z) <= 0.06;
  if (trimHead) while (a < b - 2 && near(guide[a])) a++;
  if (trimTail) while (b > a + 2 && near(guide[b - 1])) b--;
  return guide.slice(a, b);
}

/**
 * Flowing water along a path, banked in damp earth that blends into the
 * island top. Ends are walked out to the coast so the river meets the shore
 * instead of stopping in the grass, and pours over the rim into the sea.
 * Pass `fit = false` for a stream that is meant to leave the island on its
 * own terms, such as a waterfall lip; pass `bank = null` for no bank.
 */
export function river(k: Kit, points: Vector3[], width: number, paint: Paint = C.river, speed = 1, bank?: Paint | null, fit: boolean | 'tail' = true) {
  // 'tail': the stream rises inland (out of a lake) and only its far end runs to the sea.
  const guide = fit && k.shore ? layOnShore(k.shore, points, width, true, 0.16, fit === 'tail') : points;
  const outline = fit ? k.shore : null;
  const n = guide.length;
  const y = guide[0].y;
  const top = k.topY;
  const spill = (end: Vector3, prev: Vector3) => {
    const c = outline ? coastCrossing(outline, end, end.clone().sub(prev), width / 2 + 0.08) : null;
    return c ? { c, fall: overRim(c, y, top, 0.0, 0.004, RIM + 0.012) } : null;
  };
  const head = n > 1 && fit !== 'tail' ? spill(guide[0], guide[1]) : null;
  const tail = n > 1 ? spill(guide[n - 1], guide[n - 2]) : null;
  // Trim the guide back from the lip; the rim points take over from there.
  const inside = trimEnds(outline, guide, !!head, !!tail);
  const full = [...(head ? head.fall.slice().reverse() : []), ...inside, ...(tail ? tail.fall : [])];
  const bankPaint = bank === null ? null : (bank ?? blend(blend(k.ground, '#8a7350', 0.45), '#000000', 0.06));
  if (bankPaint) {
    // Banks run to the coast and stop at the rim; the fall pours past them.
    const rimTop = (fall: Vector3[]) => fall.slice(0, 3);
    // A stream rising out of a lake gets no bank across the lake's own shore.
    let source = inside;
    if (fit === 'tail') {
      let run = 0;
      let i = 1;
      for (; i < inside.length - 2 && run < 0.12; i++) run += inside[i].distanceTo(inside[i - 1]);
      source = inside.slice(i - 1);
    }
    const banked = [...(head ? rimTop(head.fall).reverse() : []), ...source, ...(tail ? rimTop(tail.fall) : [])];
    k.add(ribbon(banked.map((p) => p.clone().setY(p.y - 0.003)), width + 0.08, { samples: banked.length * 2, tight: true }), bankPaint);
    // A thin lip of wet ground right at the water.
    k.add(ribbon(banked.map((p) => p.clone().setY(p.y - 0.0015)), width + 0.03, { samples: banked.length * 2, tight: true }), blend(bankPaint, '#3a3428', 0.35));
  }
  k.add(ribbon(full, width, { speed, samples: full.length * 2, tight: true, fromMiddle: !!head && !!tail }), paint, undefined, 'water');
  for (const end of [head, tail]) {
    if (!end) continue;
    const { at, out } = end.c;
    const base = at.clone().addScaledVector(out, RIM + 0.03);
    // Foam blobs line up along local x; turn that across the fall.
    k.group(xf(base.x, 0.02, base.z, 1, [0, Math.atan2(-out.x, -out.z), 0]), () => foam(k, 0, 0, 0, width * 0.9));
  }
}

/** A point carried on from `p` along `dir` until it is `past` beyond the coast. */
function pastCoast(outline: Vector2[], p: Vector3, dir: Vector3, past: number): Vector3 {
  const d = dir.clone().setY(0).normalize();
  let q = p.clone();
  for (let t = 0; t < 1; t += 0.005) {
    q = p.clone().addScaledVector(d, t);
    if (shoreDistance(outline, q.x, q.z) < -past) break;
  }
  return q;
}

/**
 * A flat road or footpath, edged in a soft verge that blends into the ground.
 * An end within `reach` of the coast runs out to it and is cut along the
 * coastline, flush with the edge of the island top; an end inland gets a
 * rounded tip.
 */
export function path(k: Kit, points: Vector3[], width: number, paint: Paint, o: { reach?: number; verge?: boolean; /** False to leave both ends exactly where given (meeting a bridge). */ fit?: boolean } = {}) {
  const reach = o.reach ?? 0.3;
  const fit = o.fit ?? true;
  const shore = fit ? k.shore : null;
  const guide = shore ? layOnShore(shore, points, width, false, reach) : points;
  const n = guide.length;
  const atCoast = (p: Vector3) => !!shore && shoreDistance(shore, p.x, p.z) < width / 2 + 0.06;
  const headOut = n > 1 && atCoast(guide[0]);
  const tailOut = n > 1 && atCoast(guide[n - 1]);
  let line = guide;
  if (shore && headOut) line = [pastCoast(shore, line[0], line[0].clone().sub(line[1]), 0.08), ...line];
  if (shore && tailOut) line = [...line, pastCoast(shore, line[line.length - 1], line[line.length - 1].clone().sub(line[line.length - 2]), 0.08)];
  // Cut a hair inside the coast, where the island top is still flat.
  const clip = shore ? (x: number, z: number) => shoreDistance(shore, x, z) - 0.008 : undefined;
  const strip = (w: number, dy: number, color: Paint) => {
    const pts = line.map((p) => p.clone().setY(p.y + dy));
    k.add(ribbon(pts, w, { samples: Math.max(pts.length * 3, 24), clip }), color);
    // Rounded tips where the path stops inland.
    for (const [out, at] of [
      [headOut, pts[0]],
      [tailOut, pts[pts.length - 1]],
    ] as const) {
      if (!out) k.add(new CircleGeometry(w / 2, 16).rotateX(-Math.PI / 2), color, xf(at.x, at.y, at.z));
    }
  };
  if (o.verge ?? true) strip(width + 0.04, -0.002, blend(paint, k.ground, 0.55));
  strip(width, 0, paint);
}

/** The centreline `path` would draw for these points, stopping `inset` short of the coast. */
export function laidLine(k: Kit, points: Vector3[], width: number, o: { reach?: number; fit?: boolean; inset?: number } = {}): Vector3[] {
  const shore = k.shore, fitted = shore && (o.fit ?? true) ? layOnShore(shore, points, width, false, o.reach ?? 0.3) : points;
  const curve = new CatmullRomCurve3(fitted, false, 'catmullrom', 0.5);
  const line = curve.getSpacedPoints(Math.max(8, Math.round(curve.getLength() * 25)));
  return shore ? line.filter((p) => shoreDistance(shore, p.x, p.z) > (o.inset ?? 0.06)) : line;
}

/** Signed distance to a coast polygon in the x/z plane. Negative outside. */
export function shoreDistance(outline: Vector2[], x: number, z: number): number {
  let min = Infinity;
  for (let i = 0, j = outline.length - 1; i < outline.length; j = i++) {
    const ax = outline[j].x;
    const az = outline[j].y;
    const bx = outline[i].x;
    const bz = outline[i].y;
    const dx = bx - ax;
    const dz = bz - az;
    const len2 = dx * dx + dz * dz || 1;
    const t = Math.max(0, Math.min(1, ((x - ax) * dx + (z - az) * dz) / len2));
    const d = Math.hypot(ax + dx * t - x, az + dz * t - z);
    if (d < min) min = d;
  }
  return insideOutline(outline, x, z) ? min : -min;
}

/** Walk `p` inland until it sits at least `minDist` inside the coast. */
export function pullInside(outline: Vector2[], p: Vector3, minDist: number): Vector3 {
  let x = p.x;
  let z = p.z;
  for (let i = 0; i < 24; i++) {
    const d = shoreDistance(outline, x, z);
    if (d >= minDist) break;
    const e = 0.015;
    const gx = shoreDistance(outline, x + e, z) - d;
    const gz = shoreDistance(outline, x, z + e) - d;
    const len = Math.hypot(gx, gz) || 1;
    const step = Math.max(0.012, minDist - d);
    x += (gx / len) * step;
    z += (gz / len) * step;
  }
  return new Vector3(x, p.y, z);
}

/**
 * Resample a guide so its ends meet the coast. `reach` walks a short or
 * overhanging end to the mouth; otherwise only ends already near the water move.
 */
function layOnShore(outline: Vector2[], points: Vector3[], width: number, reach: boolean, within = 0.16, keepHead = false): Vector3[] {
  if (points.length < 2) return points;
  const mouth = width / 2 + 0.025;
  const place = (p: Vector3, dir: Vector3) => {
    const d = shoreDistance(outline, p.x, p.z);
    if (!reach && d >= mouth + within) return p;
    return marchToMouth(outline, p, dir, mouth);
  };
  const startDir = points[0].clone().sub(points[1]);
  const endDir = points[points.length - 1].clone().sub(points[points.length - 2]);
  const fitted = [
    keepHead ? points[0] : place(points[0], startDir),
    ...points.slice(1, -1).map((p) => pullInside(outline, p, mouth * 0.35)),
    place(points[points.length - 1], endDir),
  ];
  // Low tension so the curve doesn't bow back off the coast between the ends.
  const curve = new CatmullRomCurve3(fitted, false, 'catmullrom', 0.15);
  const n = Math.max(10, Math.round(curve.getLength() * 14));
  return curve.getSpacedPoints(n).map((p) => pullInside(outline, p, 0.02));
}

/** Step along `dir` until the point sits `target` inside the coast. */
function marchToMouth(outline: Vector2[], origin: Vector3, dir: Vector3, target: number): Vector3 {
  const d = dir.clone();
  d.y = 0;
  if (d.lengthSq() < 1e-8) return pullInside(outline, origin, target);
  d.normalize();
  const start = shoreDistance(outline, origin.x, origin.z);
  const sign = start < target ? -1 : 1;
  let best = origin.clone();
  for (let t = 0.012; t < 1.8; t += 0.012) {
    const p = origin.clone().addScaledVector(d, sign * t);
    const dist = shoreDistance(outline, p.x, p.z);
    if (sign < 0 ? dist >= target : dist <= target) return p.setY(origin.y);
    if (dist > 0) best = p;
  }
  return best.setY(origin.y);
}

/** Points on the coast at a given angle (0 = +x, π/2 = +z toward the camera). */
export function coastAt(outline: Vector2[], angle: number, inset = 0): Vector2 {
  let best = outline[0];
  let bestD = Infinity;
  for (const p of outline) {
    const d = Math.abs(Math.atan2(Math.sin(Math.atan2(p.y, p.x) - angle), Math.cos(Math.atan2(p.y, p.x) - angle)));
    if (d < bestD) {
      bestD = d;
      best = p;
    }
  }
  const len = best.length();
  return best.clone().multiplyScalar((len - inset) / len);
}
