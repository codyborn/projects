import {
  CanvasTexture,
  CatmullRomCurve3,
  DoubleSide,
  Group,
  Mesh,
  MeshStandardMaterial,
  PlaneGeometry,
  SRGBColorSpace,
  Vector3,
  type BufferAttribute,
  type Object3D,
  type Texture,
} from 'three';
import { Kit, xf, type Paint, type Part, type PartFactory } from './core';
import { cone, cyl, sphere } from './shapes';
import { C } from './colors';
import { waterHeight } from '../../scene/waves';

/**
 * Moving pieces. Each helper registers a part on the kit (placed with the
 * kit's current transform) and returns nothing, so recipes read like the
 * static helpers. Anything shared between instances (geometry, textures) is
 * created once when the recipe runs; per-instance state lives in the factory.
 */

export const puffMaterial = new MeshStandardMaterial({ color: '#f4f1ea', roughness: 1, transparent: true, opacity: 0.9 });
export const steamMaterial = new MeshStandardMaterial({ color: '#ffffff', roughness: 1, transparent: true, opacity: 0.75 });
const flameMaterial = new MeshStandardMaterial({ color: '#ffb13b', emissive: '#ff7a1a', emissiveIntensity: 1.4 });

function stripes(colors: string[], vertical = true): Texture {
  const c = document.createElement('canvas');
  c.width = 96;
  c.height = 64;
  const g = c.getContext('2d')!;
  colors.forEach((color, i) => {
    g.fillStyle = color;
    if (vertical) g.fillRect((c.width / colors.length) * i, 0, c.width / colors.length + 1, c.height);
    else g.fillRect(0, (c.height / colors.length) * i, c.width, c.height / colors.length + 1);
  });
  const tex = new CanvasTexture(c);
  tex.colorSpace = SRGBColorSpace;
  return tex;
}

export interface FlagOptions {
  poleHeight?: number;
  width?: number;
  height?: number;
  /** Solid stripes (left to right), or a texture such as a logo crop. */
  stripes?: string[];
  /** Stripes run across (top to bottom) instead of left to right. */
  horizontal?: boolean;
  texture?: Texture;
  pole?: Paint;
}

/** Pole (static) plus a cloth that ripples in the wind. */
export function flag(k: Kit, x: number, y: number, z: number, o: FlagOptions = {}) {
  const ph = o.poleHeight ?? 0.35;
  const w = o.width ?? 0.16;
  const h = o.height ?? 0.11;
  k.add(cyl(1, 1, 6), o.pole ?? C.wood, xf(x, y + ph / 2, z, [0.008, ph, 0.008]));
  k.add(sphere('low'), o.pole ?? C.ochre, xf(x, y + ph + 0.008, z, 0.014));
  const material = new MeshStandardMaterial({
    map: o.texture ?? stripes(o.stripes ?? ['#e2552d'], !o.horizontal),
    side: DoubleSide,
    roughness: 0.9,
  });
  k.part(() => {
    const geometry = new PlaneGeometry(w, h, 10, 4).translate(w / 2, -h / 2, 0);
    const mesh = new Mesh(geometry, material);
    const pos = geometry.attributes.position as BufferAttribute;
    const base = Float32Array.from(pos.array as Float32Array);
    const phase = Math.random() * 6;
    return {
      object: mesh,
      update(t) {
        for (let i = 0; i < pos.count; i++) {
          const u = base[i * 3] / w;
          pos.setZ(i, Math.sin(u * 5 - t * 4 + phase) * 0.018 * u);
          pos.setY(i, base[i * 3 + 1] - u * u * 0.01);
        }
        pos.needsUpdate = true;
        geometry.computeVertexNormals();
      },
    };
  }, xf(x + 0.006, y + ph, z));
}

export interface PuffOptions {
  count?: number;
  height?: number;
  size?: number;
  /** Seconds for one puff to rise and vanish. */
  period?: number;
  spread?: number;
  steam?: boolean;
}

/** Rising puffs: chimney smoke, steam vents. */
export function smoke(k: Kit, at: Vector3, o: PuffOptions = {}) {
  const count = o.count ?? 6;
  const height = o.height ?? 0.35;
  const size = o.size ?? 0.035;
  const period = o.period ?? 3.5;
  const spread = o.spread ?? 0.06;
  k.part(() => {
    const group = new Group();
    const puffs = Array.from({ length: count }, () => group.add(new Mesh(sphere('low'), o.steam ? steamMaterial : puffMaterial)).children.at(-1)!);
    const seed = Math.random() * 10;
    return {
      object: group,
      update(t) {
        puffs.forEach((p, i) => {
          const u = (t / period + i / count + seed) % 1;
          p.position.set(Math.sin(u * 4 + i) * spread * u + u * spread, u * height, Math.cos(u * 3 + i) * spread * 0.5 * u);
          p.scale.setScalar(size * (0.6 + u * 1.6) * (1 - Math.pow(u, 4)));
        });
      },
    };
  }, xf(at.x, at.y, at.z));
}

/** Old Faithful: a stone cone that erupts on a cycle, steaming in between. */
export function geyser(k: Kit, x: number, y: number, z: number, height = 0.9) {
  k.add(cyl(0.55, 1, 12), C.cobbleDark, xf(x, y + 0.02, z, [0.16, 0.04, 0.14]));
  k.add(cyl(0.6, 1, 10), C.cobble, xf(x, y + 0.06, z, [0.08, 0.06, 0.07]));
  k.part(() => {
    const group = new Group();
    const column = new Mesh(cyl(0.6, 1, 10), steamMaterial);
    group.add(column);
    const puffs: Object3D[] = [];
    for (let i = 0; i < 14; i++) {
      const p = new Mesh(sphere(), puffMaterial);
      group.add(p);
      puffs.push(p);
    }
    const cycle = 10;
    const offset = Math.random() * cycle;
    return {
      object: group,
      update(t) {
        const c = ((t + offset) % cycle) / cycle;
        // Builds quickly, holds, then dies away; nothing at all between eruptions.
        const erupt = Math.max(0, Math.min(1, c * 8) * Math.min(1, (0.55 - c) * 6));
        group.visible = erupt > 0.002;
        if (!group.visible) return;
        const plume = erupt * height;
        column.scale.set(0.03 + erupt * 0.02, plume * 0.85, 0.03 + erupt * 0.02);
        column.position.y = (plume * 0.85) / 2;
        puffs.forEach((p, i) => {
          const u = (t * (0.35 + erupt * 0.5) + i / puffs.length) % 1;
          const r = 0.03 + u * (0.04 + erupt * 0.07);
          p.position.set(Math.sin(i * 2.3 + t) * 0.03 * u, plume * (0.55 + u * 0.5), Math.cos(i * 1.7) * 0.03 * u);
          p.scale.setScalar(r * (1 - Math.pow(u, 3)) * Math.min(1, erupt * 3));
        });
      },
    };
  }, xf(x, y + 0.08, z));
}

const sprayMaterial = new MeshStandardMaterial({ color: '#d9f6ff', roughness: 0.3, transparent: true, opacity: 0.85 });

/** Round stone basin with a center jet whose droplets arc out and fall back in. */
export function fountain(k: Kit, x: number, y: number, z: number, r = 0.12, stone: Paint = C.cream) {
  k.add(cyl(1, 1, 18), stone, xf(x, y + 0.02, z, [r, 0.04, r]));
  k.add(cyl(1, 1, 18), C.pool, xf(x, y + 0.041, z, [r * 0.84, 0.002, r * 0.84]), 'water');
  k.add(cyl(0.7, 1, 10), stone, xf(x, y + 0.07, z, [r * 0.18, 0.06, r * 0.18]));
  k.add(cyl(1, 0.4, 12), stone, xf(x, y + 0.11, z, [r * 0.42, 0.02, r * 0.42]));
  k.part(() => {
    const group = new Group();
    const n = 16;
    const drops = Array.from({ length: n }, () => group.add(new Mesh(sphere('low'), sprayMaterial)).children.at(-1)!);
    return {
      object: group,
      update(t) {
        drops.forEach((d, i) => {
          const u = (t * 0.9 + i / n) % 1;
          const a = i * 2.39996;
          const out = u * r * 0.62;
          d.position.set(Math.cos(a) * out, 4 * u * (1 - u) * r * 0.9, Math.sin(a) * out);
          d.scale.setScalar(r * 0.07 * (1 - u * 0.4));
        });
      },
    };
  }, xf(x, y + 0.12, z));
}

/** White water churning where a waterfall lands. */
export function foam(k: Kit, x: number, y: number, z: number, width = 0.15) {
  k.part(() => {
    const group = new Group();
    const blobs = Array.from({ length: 6 }, (_, i) => {
      const m = new Mesh(sphere('low'), steamMaterial);
      m.position.x = (i / 5 - 0.5) * width;
      group.add(m);
      return m;
    });
    return {
      object: group,
      update(t) {
        blobs.forEach((b, i) => {
          const s = 0.022 + Math.sin(t * 5 + i * 1.9) * 0.008;
          b.scale.set(s * 1.3, s * 0.8, s);
          b.position.y = Math.abs(Math.sin(t * 3 + i)) * 0.01;
        });
      },
    };
  }, xf(x, y, z));
}

/** Campfire flames that flicker. */
export function flames(k: Kit, x: number, y: number, z: number) {
  k.part(() => {
    const group = new Group();
    const tongues = Array.from({ length: 4 }, (_, i) => {
      const m = new Mesh(cone(6), flameMaterial);
      m.position.set(Math.cos(i * 1.6) * 0.012, 0, Math.sin(i * 1.6) * 0.012);
      group.add(m);
      return m;
    });
    return {
      object: group,
      update(t) {
        tongues.forEach((m, i) => {
          const f = 0.8 + Math.sin(t * 13 + i * 2.1) * 0.2 + Math.sin(t * 7.3 + i) * 0.1;
          m.scale.set(0.02, 0.07 * f, 0.02);
        });
      },
    };
  }, xf(x, y, z));
}

export interface MoverOptions {
  /** Units per second along the path. */
  speed?: number;
  /** Ride back and forth instead of looping. */
  pingPong?: boolean;
  /** Seconds to wait at each end of a ping-pong run. */
  dwell?: number;
}

/** Drives a baked model along a path, facing its direction of travel (+x forward). */
export function mover(k: Kit, model: Group, points: Vector3[], o: MoverOptions = {}) {
  const curve = new CatmullRomCurve3(points);
  const length = curve.getLength();
  const speed = o.speed ?? 0.12;
  const dwell = o.dwell ?? 1.5;
  // A one-way run that isn't a loop: shrink away at the far end and grow in at the start, rather than jump.
  const open = !o.pingPong && points[0].distanceTo(points[points.length - 1]) > 0.08;
  k.part(() => {
    const obj = model.clone();
    const tangent = new Vector3();
    const offset = Math.random() * 10;
    return {
      object: obj,
      update(t, dt) {
        let u: number;
        let forward = true;
        if (o.pingPong) {
          const run = length / speed;
          const leg = run + dwell;
          const c = (t + offset) % (leg * 2);
          if (c < leg) u = Math.min(1, c / run);
          else {
            u = 1 - Math.min(1, (c - leg) / run);
            forward = false;
          }
        } else {
          u = (((t + offset) * speed) / length) % 1;
        }
        if (open) {
          const near = Math.min(1, (Math.min(u, 1 - u) * length) / 0.05);
          obj.visible = near > 0.02;
          obj.scale.setScalar(Math.max(near, 0.02));
        }
        curve.getPointAt(u, obj.position);
        curve.getTangentAt(u, tangent);
        if (!forward) tangent.negate();
        // Yaw in XZ, then pitch so a climb lifts the nose (+x). Ease the pitch
        // so a kink in the path doesn't throw the vehicle over.
        const yaw = -Math.atan2(tangent.z, tangent.x);
        const pitch = Math.atan2(tangent.y, Math.hypot(tangent.x, tangent.z));
        const follow = 1 - Math.exp(-(dt ?? 1 / 30) * 5);
        obj.rotation.order = 'YZX';
        obj.rotation.y = yaw;
        obj.rotation.z += (pitch - obj.rotation.z) * follow;
        obj.rotation.x = 0;
      },
    };
  });
}

export interface ConvoyOptions {
  speed?: number;
  /** The points make a ring; otherwise the cars vanish one by one at the end and come in again at the start. */
  closed?: boolean;
  /** Up and back along an open line instead (a rack railway). */
  pingPong?: boolean;
  dwell?: number;
  /** Is this stretch of track out of sight? Cars wholly inside are not drawn, and no smoke comes out. */
  hidden?: (p: Vector3) => boolean;
  /** Steam from the first car: how far ahead of its middle the funnel is, and how high. */
  funnel?: { x: number; y: number; size?: number; rise?: number };
}

/**
 * A train: separate car models (nose toward +x, centered on x = 0), each
 * riding on its own two bogies, so it bends with the track. The smoke is left
 * hanging where the engine puffed it.
 */
export function convoy(k: Kit, cars: { model: Group; length: number }[], points: Vector3[], o: ConvoyOptions = {}) {
  const curve = new CatmullRomCurve3(points, !!o.closed, 'centripetal');
  curve.arcLengthDivisions = 600;
  const length = curve.getLength();
  const speed = o.speed ?? 0.08;
  const dwell = o.dwell ?? 2;
  const wrap = (s: number) => (o.closed ? (((s / length) % 1) + 1) % 1 : Math.min(1, Math.max(0, s / length)));
  const backs: number[] = [];
  let total = 0;
  for (const c of cars) {
    backs.push(total + c.length / 2);
    total += c.length;
  }
  k.part(() => {
    const root = new Group();
    const objs = cars.map((c) => root.add(c.model.clone()).children.at(-1)!);
    const f = o.funnel;
    const COUNT = 14, PERIOD = 3.2;
    const puffs = f ? Array.from({ length: COUNT }, () => root.add(new Mesh(sphere('low'), puffMaterial)).children.at(-1)!) : [];
    const offset = Math.random() * 60;
    const a = new Vector3(), b = new Vector3();
    /** Where the nose is at time t, as a distance along the line. */
    const head = (t: number) => {
      if (o.pingPong) {
        const run = (length - total) / speed, c = t % ((run + dwell) * 2);
        return total + speed * (c < run + dwell ? Math.min(run, c) : Math.max(0, run - (c - run - dwell)));
      }
      return o.closed ? t * speed : (t * speed) % (length + total);
    };
    return {
      object: root,
      update(time) {
        const t = time + offset, h = head(t);
        objs.forEach((obj, i) => {
          const s = h - backs[i], reach = cars[i].length * 0.32;
          const near = o.closed || o.pingPong ? 1 : Math.min(1, Math.min(s, length - s) / 0.05);
          curve.getPointAt(wrap(s + reach), a);
          curve.getPointAt(wrap(s - reach), b);
          obj.visible = near > 0.02 && !(o.hidden?.(a) && o.hidden(b));
          if (!obj.visible) return;
          obj.scale.copy(cars[i].model.scale).multiplyScalar(near);
          obj.position.copy(a).add(b).multiplyScalar(0.5);
          a.sub(b);
          obj.rotation.set(0, -Math.atan2(a.z, a.x), Math.atan2(a.y, Math.hypot(a.x, a.z)), 'YZX');
        });
        puffs.forEach((p, i) => {
          const age = (t + (i * PERIOD) / COUNT) % PERIOD, u = age / PERIOD;
          curve.getPointAt(wrap(head(t - age) - backs[0] + f!.x), a);
          p.visible = !o.hidden?.(a);
          // Each puff wanders its own way, so the plume isn't a string of beads.
          const n = Math.floor((t + (i * PERIOD) / COUNT) / PERIOD) * COUNT + i, w = Math.sin(n * 12.9), w2 = Math.sin(n * 7.3);
          p.position.set(a.x + u * (0.04 + w * 0.03), a.y + f!.y + (f!.rise ?? 0.14) * Math.pow(u, 0.65) * (1 + w2 * 0.25), a.z + u * w * 0.025);
          p.scale.setScalar((f!.size ?? 0.021) * (0.4 + u * 1.3) * (1 + w2 * 0.3) * (1 - Math.pow(u, 3)));
        });
      },
    };
  });
}

/** Hulls ride this much above the sampled swell, so the shallow ones aren't swamped. */
const SEA_LIFT = 0.012;

/** Rocks a baked model gently, as if afloat. */
/**
 * Something afloat. With `sea`, it rides the open ocean's swell (sampled from
 * the same wave model the ocean draws) instead of bobbing in place, so the
 * waves can't wash over it; use that for anything moored off the shore.
 */
export function bob(
  k: Kit,
  model: Group,
  x: number,
  y: number,
  z: number,
  o: { amp?: number; roll?: number; spin?: number; ry?: number; s?: number; sea?: boolean } = {},
) {
  const at = new Vector3();
  k.part(() => {
    const obj = model.clone();
    const phase = Math.random() * 6;
    obj.rotation.y = o.ry ?? 0;
    return {
      object: obj,
      update(t) {
        obj.position.y = Math.sin(t * 1.3 + phase) * (o.amp ?? 0.01);
        obj.rotation.z = Math.sin(t * 1.1 + phase) * (o.roll ?? 0.05);
        obj.rotation.x = Math.sin(t * 0.9 + phase * 2) * (o.roll ?? 0.05) * 0.6;
        if (o.spin) obj.rotation.y = (o.ry ?? 0) + t * o.spin;
        const parent = obj.parent;
        if (o.sea && parent) {
          parent.getWorldPosition(at);
          const { x: wx, z: wz } = at;
          const h = waterHeight(wx, wz, t);
          const e = 0.25;
          obj.position.y += parent.worldToLocal(at.set(wx, h, wz)).y + SEA_LIFT;
          obj.rotation.z += Math.atan((waterHeight(wx + e, wz, t) - h) / e);
          obj.rotation.x -= Math.atan((waterHeight(wx, wz + e, t) - h) / e);
        }
      },
    };
  }, xf(x, y, z, o.s ?? 1));
}

/**
 * An animal whose head moves on its own: `body` is static, `head` pivots at
 * `neck` and dips by `dip` radians every few seconds.
 */
export function animal(
  k: Kit,
  body: (k: Kit) => void,
  head: (k: Kit) => void,
  neck: Vector3,
  x: number,
  y: number,
  z: number,
  o: { ry?: number; s?: number; dip?: number } = {},
) {
  const ry = o.ry ?? 0;
  const s = o.s ?? 1;
  const dip = o.dip ?? 0.6;
  k.group(xf(x, y, z, s, [0, ry, 0]), () => body(k));
  const headModel = Kit.model(head);
  k.part(() => {
    const obj = headModel.clone();
    const phase = Math.random() * 20;
    return {
      object: obj,
      update(t) {
        const c = ((t + phase) % 7) / 7;
        const down = Math.max(0, Math.min(1, (c - 0.55) * 8) * Math.min(1, (0.95 - c) * 8));
        obj.rotation.z = -down * dip;
      },
    };
  }, xf(x, y, z, s, [0, ry, 0]).multiply(xf(neck.x, neck.y, neck.z)));
}

/** A kitesurfer looping offshore under a curved kite (La Ventana, Dakhla). */
export function kitesurfer(k: Kit, cx: number, cz: number, radius = 0.35) {
  const rider = Kit.model((m) => {
    m.add(cyl(1, 1, 8), C.white, xf(0, 0.004, 0, [0.06, 0.008, 0.02], [0, 0, 0]));
    m.add(cyl(0.8, 1, 6), C.black, xf(0, 0.04, 0, [0.012, 0.06, 0.012], [0, 0, 0.25]));
    m.add(sphere('low'), '#f1c29a', xf(-0.012, 0.08, 0, 0.012));
  });
  const kite = Kit.model((m) => {
    for (let i = 0; i < 5; i++) {
      const a = -0.9 + (i / 4) * 1.8;
      m.add(sphere('low'), i % 2 ? C.pink : C.yellow, xf(0, Math.cos(a) * 0.12, Math.sin(a) * 0.12, [0.03, 0.012, 0.03], [a, 0, 0]));
    }
  });
  k.part((): Part => {
    const group = new Group();
    const r = rider.clone();
    const kt = kite.clone();
    group.add(r, kt);
    const lineMat = new MeshStandardMaterial({ color: '#333' });
    const line = new Mesh(cyl(1, 1, 3), lineMat);
    group.add(line);
    const phase = Math.random() * 6;
    const a = new Vector3();
    const b = new Vector3();
    return {
      object: group,
      update(t) {
        const ang = t * 0.35 + phase;
        // Ride a little high so wave crests don't swallow the rider.
        r.position.set(Math.cos(ang) * radius, 0.05, Math.sin(ang) * radius * 0.45);
        r.rotation.y = -ang - Math.PI / 2;
        kt.position.set(r.position.x - Math.cos(ang + 1.2) * 0.12, 0.38 + Math.sin(t * 1.7) * 0.03, r.position.z - Math.sin(ang + 1.2) * 0.06);
        kt.rotation.y = r.rotation.y;
        a.copy(r.position).setY(0.06);
        b.copy(kt.position);
        line.position.copy(a).add(b).multiplyScalar(0.5);
        line.scale.set(0.002, a.distanceTo(b), 0.002);
        line.quaternion.setFromUnitVectors(new Vector3(0, 1, 0), b.sub(a).normalize());
      },
    };
  }, xf(cx, 0.0, cz));
}

/** Slowly turning, bobbing cluster: the mystery island's clouds. */
export function drift(k: Kit, model: Group, x: number, y: number, z: number, speed = 0.15): void {
  const factory: PartFactory = () => {
    const obj = model.clone();
    const phase = Math.random() * 6;
    return {
      object: obj,
      update(t) {
        obj.rotation.y = t * speed + phase;
        obj.position.y = Math.sin(t * 0.8 + phase) * 0.02;
      },
    };
  };
  k.part(factory, xf(x, y, z));
}
