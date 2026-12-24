import { CatmullRomCurve3, CylinderGeometry, Group, Mesh, MeshStandardMaterial, SphereGeometry, TorusGeometry, Vector2, Vector3 } from 'three';
import { along, xf, type Kit, type Paint } from './core';
import { box, cyl, rbox, slab } from './shapes';
import { C } from './colors';
import { TOP } from './terrain';
import { mover } from './animated';

/**
 * Fairground rides and other machinery that turns: Ferris wheels (the
 * Oktoberfest Riesenrad, the London Eye, the High Roller), a chain swing ride,
 * and a cable car riding its cable. Static frames bake into the island; the
 * moving parts are per-instance `Part`s.
 */

const mats = new Map<string, MeshStandardMaterial>();
/** Shared plain materials for moving parts, one per colour. */
function mat(color: string, roughness = 0.6): MeshStandardMaterial {
  const key = `${color}|${roughness}`;
  let m = mats.get(key);
  if (!m) mats.set(key, (m = new MeshStandardMaterial({ color, roughness })));
  return m;
}

export interface FerrisOptions {
  /** Wheel yaw; 0 faces +z (the camera). */
  ry?: number;
  rim?: string;
  /** Gondola colours, cycled round the wheel. */
  gondolas?: string[];
  /** Pod style: open tubs (fairground) or glass capsules on the rim (London Eye, High Roller). */
  pods?: 'tub' | 'capsule';
  count?: number;
  /** Radians per second. */
  speed?: number;
  /** Frame on one side only, cantilevered (the London Eye's A-frame leans from the back). */
  frame?: 'both' | 'back';
  /** Ground height under the wheel. */
  y?: number;
  /** Paint of the static frame and base. */
  frameColor?: Paint;
}

const FAIRGROUND = ['#e94b3c', '#f5c542', '#2f74c8', '#3fae5f', '#f08bb4', '#ff8c3a'];

/** A Ferris wheel on an A-frame, turning slowly, gondolas hanging level. */
export function ferrisWheel(k: Kit, x: number, z: number, radius: number, o: FerrisOptions = {}) {
  const y0 = o.y ?? TOP;
  const hub = y0 + radius + 0.06;
  const ry = o.ry ?? 0;
  const depth = 0.03;
  const frameColor = o.frameColor ?? '#c8ccd4';
  k.footprint('structure', () => {
    k.group(xf(x, y0, z, 1, [0, ry, 0]), () => {
      const sides = o.frame === 'back' ? [-1] : [-1, 1];
      for (const s of sides) {
        for (const lx of [-1, 1]) {
          const foot = new Vector3(lx * radius * 0.55, 0, s * (depth + 0.015) + (o.frame === 'back' ? -0.08 : 0));
          const top = new Vector3(0, hub - y0, s * (depth + 0.015));
          k.add(cyl(1, 1, 6), frameColor, along(foot, top, 0.008));
        }
      }
      k.add(rbox(radius * 1.3, 0.03, 0.14, 0.008), '#7d6a58', xf(0, 0.015, 0));
    });
  });
  const n = o.count ?? 12;
  const colors = o.gondolas ?? FAIRGROUND;
  const capsule = o.pods === 'capsule';
  const rim = mat(o.rim ?? '#f4f6fa', 0.5);
  k.part(() => {
    const root = new Group();
    const wheel = new Group();
    root.add(wheel);
    for (const s of [-1, 1]) {
      const ring = new Mesh(new TorusGeometry(radius, 0.006, 5, 48), rim);
      ring.position.z = s * depth;
      wheel.add(ring);
    }
    const spoke = new CylinderGeometry(0.0025, 0.0025, radius, 4).translate(0, radius / 2, 0);
    const pods: Mesh[] = [];
    const podGeo = capsule ? new SphereGeometry(0.02, 10, 8).scale(1.5, 1, 1) : new CylinderGeometry(0.022, 0.018, 0.03, 8);
    for (let i = 0; i < n; i++) {
      const a = (i / n) * Math.PI * 2;
      for (const s of [-1, 1]) {
        const m = new Mesh(spoke, rim);
        m.rotation.z = a;
        m.position.z = s * depth;
        wheel.add(m);
      }
      const pod = new Mesh(podGeo, mat(colors[i % colors.length], capsule ? 0.25 : 0.7));
      root.add(pod);
      pods.push(pod);
    }
    root.add(new Mesh(new CylinderGeometry(0.018, 0.018, 0.1, 10).rotateX(Math.PI / 2), rim));
    const speed = o.speed ?? 0.25;
    return {
      object: root,
      update(t) {
        const spin = t * speed;
        wheel.rotation.z = spin;
        // Pods ride the rim but stay level. Capsules sit on the rim; tubs hang below it.
        pods.forEach((pod, i) => {
          const a = spin + (i / n) * Math.PI * 2 + Math.PI / 2;
          pod.position.set(Math.cos(a) * radius, Math.sin(a) * radius - (capsule ? 0 : 0.02), 0);
        });
      },
    };
  }, xf(x, hub, z, 1, [0, ry, 0]));
}

/** A chain swing ride (Kettenkarussell): seats fly outward as the crown spins. */
export function swingRide(k: Kit, x: number, z: number, h: number, canopy: [string, string] = ['#e94b3c', '#f4f6fa']) {
  k.footprint('structure', () => {
    k.add(cyl(1, 1, 16), '#7d6a58', xf(x, TOP + 0.01, z, [0.12, 0.02, 0.12]));
    k.add(cyl(1, 1, 8), '#c8ccd4', xf(x, TOP + h / 2, z, [0.012, h, 0.012]));
  });
  const seats = 10;
  const arm = 0.09;
  k.part(() => {
    const crown = new Group();
    for (let i = 0; i < seats; i++) {
      const piece = new Mesh(new CylinderGeometry(0.004, 0.11, 0.05, 2, 1, true, (i / seats) * Math.PI * 2, (Math.PI * 2) / seats), mat(canopy[i % 2]));
      piece.position.y = 0.03;
      crown.add(piece);
    }
    const chain = new CylinderGeometry(0.0015, 0.0015, 0.1, 3).translate(0, -0.05, 0);
    const seat = new CylinderGeometry(0.012, 0.012, 0.008, 6).translate(0, -0.1, 0);
    for (let i = 0; i < seats; i++) {
      const swing = new Group();
      const a = (i / seats) * Math.PI * 2;
      swing.position.set(Math.cos(a) * arm, 0, Math.sin(a) * arm);
      swing.rotation.y = -a;
      // Centrifugal lean: the seats fly out from the post.
      swing.rotation.z = 0.75;
      swing.add(new Mesh(chain, mat('#f4f6fa')), new Mesh(seat, mat('#f5c542')));
      crown.add(swing);
    }
    return {
      object: crown,
      update(t) {
        crown.rotation.y = -t * 1.4;
      },
    };
  }, xf(x, TOP + h, z));
}

/**
 * A cabin riding a sagging cable from `a` to `b` and back, hanging level,
 * pausing at each station.
 */
export function cableCar(k: Kit, a: Vector3, b: Vector3, sag: number, paint: string = C.red, speed = 0.08) {
  const length = a.distanceTo(b);
  const run = length / speed;
  const dwell = 1.5;
  k.part(() => {
    const cabin = new Group();
    const hanger = new Mesh(new CylinderGeometry(0.002, 0.002, 0.04, 3).translate(0, -0.02, 0), mat('#5b6270'));
    const body = new Mesh(new CylinderGeometry(0.03, 0.03, 0.04, 6).translate(0, -0.06, 0), mat(paint, 0.4));
    const glass = new Mesh(new CylinderGeometry(0.031, 0.031, 0.016, 6).translate(0, -0.055, 0), mat('#6fa8d6', 0.2));
    cabin.add(hanger, body, glass);
    const p = new Vector3();
    const offset = Math.random() * 10;
    return {
      object: cabin,
      update(t) {
        const leg = run + dwell;
        const c = (t + offset) % (leg * 2);
        const u = c < leg ? Math.min(1, c / run) : 1 - Math.min(1, (c - leg) / run);
        // Ease in and out of the stations.
        const s = u * u * (3 - 2 * u);
        p.copy(a).lerp(b, s);
        p.y -= Math.sin(s * Math.PI) * sag;
        cabin.position.copy(p);
      },
    };
  });
}

/**
 * Something shuttling back and forth along the middle of a route (a boat on a
 * river, a bus on a road): the stretch between `from` and `to`, as fractions
 * of the route's length, so it never runs off the island's edge. `model`
 * noses toward +x, like `yacht` and the vehicles.
 */
export function shuttle(k: Kit, route: Vector3[], model: Group, o: { from?: number; to?: number; speed?: number; y?: number } = {}) {
  const curve = new CatmullRomCurve3(route);
  const from = o.from ?? 0.2;
  const to = o.to ?? 0.8;
  const pts: Vector3[] = [];
  for (let i = 0; i <= 12; i++) {
    const p = curve.getPoint(from + ((to - from) * i) / 12);
    pts.push(p.setY(o.y ?? p.y + 0.004));
  }
  mover(k, model, pts, { speed: o.speed ?? 0.07, pingPong: true, dwell: 1.2 });
}

/**
 * A Hong Kong junk (the Duk Ling): a dark wooden hull with a raised stern,
 * three masts and red battened sails. Nose +x.
 */
export function junk(k: Kit) {
  const wood = '#6b3f22';
  const hull = [new Vector2(0.22, 0), new Vector2(0.14, 0.05), new Vector2(-0.13, 0.06), new Vector2(-0.18, 0.05), new Vector2(-0.18, -0.05), new Vector2(-0.13, -0.06), new Vector2(0.14, -0.05)];
  k.add(slab(hull, -0.02, 0.045, 0.008, 0.2), wood);
  k.add(slab(hull.map((p) => p.clone().multiplyScalar(0.92)), 0.04, 0.05, 0.003), '#a0703f');
  // Raised stern deck and a low bow rise.
  k.add(rbox(0.07, 0.04, 0.11, 0.008), wood, xf(-0.145, 0.06, 0));
  k.add(rbox(0.05, 0.012, 0.115, 0.003), '#4a2a16', xf(-0.145, 0.085, 0));
  k.add(rbox(0.05, 0.02, 0.07, 0.006), wood, xf(0.17, 0.05, 0, 1, [0, 0, 0.25]));
  // Masts and sails, the main sail tallest amidships.
  const sails: [number, number][] = [
    [0.02, 1],
    [0.13, 0.72],
    [-0.12, 0.55],
  ];
  const outline = [new Vector2(0.03, 0), new Vector2(0.04, 0.12), new Vector2(0.02, 0.22), new Vector2(-0.03, 0.27), new Vector2(-0.13, 0.25), new Vector2(-0.12, 0.12), new Vector2(-0.09, 0)];
  for (const [mx, s] of sails) {
    const base = mx < -0.1 ? 0.08 : 0.06;
    k.add(cyl(1, 1, 5), '#3a2414', xf(mx, base + 0.15 * s, 0, [0.004, 0.3 * s + 0.02, 0.004]));
    // The outline is drawn in (x, height); turning it up puts its thickness across the beam.
    k.add(slab(outline.map((p) => p.clone().multiplyScalar(s)), -0.003, 0.003, 0.001), '#c0392b', xf(mx, base + 0.01, 0.008, 1, [-Math.PI / 2, 0, 0]));
    for (let i = 1; i <= 4; i++) {
      k.add(box(), '#4a2216', xf(mx - 0.045 * s, base + 0.01 + 0.055 * i * s, 0.012, [0.17 * s, 0.004, 0.003]));
    }
  }
}

/** A Thai long-tail boat: a slim wooden hull, a bright canopy, the long propeller shaft astern. Nose +x. */
export function longTail(k: Kit) {
  k.add(rbox(0.34, 0.035, 0.07, 0.016), '#8a5a36', xf(0, 0.018, 0));
  k.add(rbox(0.06, 0.05, 0.05, 0.012), '#8a5a36', xf(0.17, 0.035, 0, 1, [0, 0, 0.5]));
  for (const sx of [-0.08, 0.06]) for (const sz of [-1, 1]) k.add(cyl(1, 1, 4), '#5a3a22', xf(sx, 0.06, sz * 0.026, [0.003, 0.05, 0.003]));
  k.add(rbox(0.2, 0.008, 0.08, 0.003), '#e94b6c', xf(-0.01, 0.086, 0));
  k.add(cyl(1, 1, 4), C.metal, along(new Vector3(-0.16, 0.04, 0), new Vector3(-0.3, 0.0, 0), 0.004));
  k.add(rbox(0.04, 0.03, 0.03, 0.006), '#4a4f58', xf(-0.17, 0.05, 0));
}
