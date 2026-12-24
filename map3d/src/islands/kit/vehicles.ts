import { Vector2 } from 'three';
import { xf, type Kit, type Paint } from './core';
import { box, cyl, profile, rbox, slab, sphere } from './shapes';
import { C } from './colors';
import { kenney } from './kenney';

/**
 * Vehicles are built around their own origin (ground contact at y = 0),
 * nose toward +x. Add them in place with `k.group(xf(...), () => sportsCar(k))`,
 * or bake them with `Kit.model` when they need to move.
 */

function wheels(k: Kit, xs: number[], z: number, r: number, w: number) {
  for (const x of xs) {
    for (const s of [-1, 1]) {
      k.add(cyl(1, 1, 12), C.black, xf(x, r, s * z, [r, w, r], [Math.PI / 2, 0, 0]));
      k.add(cyl(1, 1, 8), '#d8dde3', xf(x, r, s * (z + w * 0.5 + 0.001), [r * 0.55, 0.004, r * 0.55], [Math.PI / 2, 0, 0]));
    }
  }
}

const p2 = (pts: number[][]) => pts.map(([x, y]) => new Vector2(x, y));

/** 911 side silhouette below the beltline: low nose, short hood, rear deck. */
const CAR_BODY = p2([
  [-0.24, 0.035], [0.24, 0.035], [0.252, 0.06], [0.244, 0.08], [0.2, 0.092],
  [0.09, 0.104], [-0.2, 0.106], [-0.243, 0.086], [-0.252, 0.06],
]);
/** The greenhouse, all glass; the roof shell below covers its top and rear. */
const CAR_CABIN = p2([[0.095, 0.1], [0.022, 0.152], [-0.05, 0.158], [-0.12, 0.144], [-0.205, 0.1]]);
/** Roof and long fastback panel. */
const CAR_ROOF = p2([
  [0.03, 0.15], [-0.05, 0.162], [-0.122, 0.148], [-0.212, 0.101], [-0.15, 0.1], [-0.11, 0.132], [-0.05, 0.146], [0.03, 0.142],
]);

/** A red 911: low nose, frog-eye headlights, sloping fastback and rear spoiler lip. */
export function sportsCar(k: Kit, paint: Paint = C.red) {
  return k.footprint('prop', () => {
  // Kit cars face +z; the handmade ones nose toward +x, and callers yaw for that.
  if (kenney(k, 'car/sedan-sports.glb', 0, 0, 0, 0.2, Math.PI / 2)) return;
  const W = 0.2;
  k.add(profile(CAR_BODY, W, 0.012), paint);
  k.add(profile(CAR_CABIN, W * 0.74, 0.01), '#1d2c3c', undefined, 'glass');
  k.add(profile(CAR_ROOF, W * 0.78, 0.008), paint);
  // Fenders: front ones carry the round headlights, rear ones are wide hips.
  for (const s of [-1, 1]) {
    k.add(sphere(), paint, xf(0.16, 0.085, s * 0.07, [0.085, 0.038, 0.04]));
    k.add(sphere(), paint, xf(-0.15, 0.09, s * 0.078, [0.1, 0.045, 0.036]));
    k.add(sphere(), '#fff6d2', xf(0.232, 0.092, s * 0.066, [0.014, 0.02, 0.022]), 'glass');
  }
  k.add(rbox(0.006, 0.014, W * 0.8, 0.003), '#9b1016', xf(-0.257, 0.082, 0), 'glass');
  k.add(rbox(0.04, 0.008, W * 0.82, 0.003), paint, xf(-0.235, 0.104, 0, 1, [0, 0, 0.25]));
  k.add(rbox(0.008, 0.016, W * 0.55, 0.004), C.black, xf(0.258, 0.05, 0));
  wheels(k, [0.16, -0.155], W / 2 + 0.002, 0.042, 0.032);
});
}

export function suv(k: Kit, paint: Paint = C.red) {
  return k.footprint('prop', () => {
  if (kenney(k, 'car/suv.glb', 0, 0, 0, 0.26, Math.PI / 2)) return;
  const L = 0.46;
  k.add(rbox(L, 0.11, 0.22, 0.03), paint, xf(0, 0.1, 0));
  k.add(rbox(L * 0.62, 0.085, 0.2, 0.025), paint, xf(-L * 0.08, 0.19, 0));
  k.add(rbox(L * 0.58, 0.06, 0.205, 0.02), '#1d2c3c', xf(-L * 0.08, 0.19, 0), 'glass');
  k.add(rbox(L * 0.66, 0.012, 0.18, 0.004), C.black, xf(-L * 0.08, 0.238, 0));
  for (const s of [-1, 1]) k.add(sphere(), '#fff6d2', xf(L * 0.49, 0.12, s * 0.07, 0.016), 'glass');
  wheels(k, [L * 0.3, -L * 0.3], 0.1, 0.05, 0.04);
});
}

/** London bus, nose toward +x: two decks, a cream stripe, and a row of windows. */
export function doubleDecker(k: Kit, paint: Paint = C.red) {
  return k.footprint('prop', () => {
  const L = 0.32;
  k.add(rbox(L, 0.07, 0.13, 0.016), paint, xf(0, 0.065, 0));
  k.add(rbox(L * 0.96, 0.065, 0.13, 0.016), paint, xf(0, 0.13, 0));
  k.add(rbox(L * 0.62, 0.016, 0.12, 0.004), C.cream, xf(0.01, 0.1, 0));
  for (const wy of [0.07, 0.135]) {
    for (let i = 0; i < 4; i++) {
      for (const s of [-1, 1]) k.add(rbox(0.042, 0.03, 0.006, 0.003), C.windowBlue, xf(-0.1 + i * 0.065, wy, s * 0.066), 'glass');
    }
  }
  k.add(rbox(0.012, 0.045, 0.07, 0.004), C.windowBlue, xf(L / 2 + 0.002, 0.08, 0), 'glass');
  wheels(k, [-0.09, 0.09], 0.068, 0.028, 0.018);
});
}

/** A tram: a coloured lower body, a lighter upper band, trolley pole. Lisbon's yellow eléctrico by default. */
export function tram(k: Kit, o: { body?: Paint; upper?: Paint } = {}) {
  return k.footprint('prop', () => {
  const L = 0.34;
  k.add(rbox(L, 0.09, 0.15, 0.02), o.body ?? C.yellow, xf(0, 0.075, 0));
  k.add(rbox(L, 0.075, 0.152, 0.02), o.upper ?? C.cream, xf(0, 0.155, 0));
  k.add(rbox(L + 0.01, 0.02, 0.16, 0.008), C.white, xf(0, 0.2, 0));
  for (let i = 0; i < 5; i++) {
    const x = -L / 2 + (L / 5) * (i + 0.5);
    for (const s of [-1, 1]) k.add(rbox(0.045, 0.05, 0.004, 0.006), C.windowBlue, xf(x, 0.155, s * 0.077), 'glass');
  }
  for (const s of [-1, 1]) k.add(rbox(0.004, 0.05, 0.1, 0.006), C.windowBlue, xf(s * (L / 2 + 0.001), 0.155, 0), 'glass');
  k.add(box(), C.metal, xf(0, 0.25, 0, [0.008, 0.1, 0.008], [0, 0, 0.6]));
  k.add(rbox(L * 0.9, 0.02, 0.12, 0.006), C.black, xf(0, 0.025, 0));
});
}

/** A small motor yacht, white with a teal stripe and dark windows. */
export function yacht(k: Kit) {
  const hull = [
    new Vector2(0.24, 0),
    new Vector2(0.12, 0.075),
    new Vector2(-0.2, 0.075),
    new Vector2(-0.22, 0),
    new Vector2(-0.2, -0.075),
    new Vector2(0.12, -0.075),
  ];
  k.add(slab(hull, -0.03, 0.05, 0.015, 0.25), C.white);
  k.add(slab(hull.map((p) => p.clone().multiplyScalar(1.02)), 0.0, 0.02, 0.004), C.tealDark);
  k.add(rbox(0.2, 0.05, 0.11, 0.02), C.cream, xf(-0.04, 0.075, 0));
  k.add(rbox(0.14, 0.03, 0.115, 0.012), '#1d2c3c', xf(-0.02, 0.08, 0), 'glass');
  k.add(rbox(0.12, 0.035, 0.09, 0.015), C.white, xf(-0.06, 0.115, 0));
}

/**
 * A Mumbai auto-rickshaw, nose toward +x: black body, yellow canopy, one
 * wheel in front and two behind.
 */
export function tukTuk(k: Kit, body: Paint = C.black, top: Paint = C.yellow) {
  // Floor and the rear passenger tub.
  k.add(rbox(0.17, 0.035, 0.1, 0.012), body, xf(-0.01, 0.042, 0));
  k.add(rbox(0.07, 0.05, 0.11, 0.014), body, xf(-0.06, 0.075, 0));
  // Nose cowl tapering over the front wheel, with a headlight.
  k.add(rbox(0.05, 0.075, 0.075, 0.016), body, xf(0.07, 0.07, 0, 1, [0, 0, -0.18]));
  k.add(sphere(), '#fff6d2', xf(0.098, 0.085, 0, 0.012), 'glass');
  k.add(rbox(0.006, 0.05, 0.07, 0.003), '#1d2c3c', xf(0.075, 0.13, 0, 1, [0, 0, -0.25]), 'glass');
  // Bench seat inside, and the canopy on four posts.
  k.add(rbox(0.05, 0.02, 0.09, 0.006), '#6b3a2a', xf(-0.045, 0.105, 0));
  for (const [x, z] of [[0.06, 0.045], [0.06, -0.045], [-0.085, 0.05], [-0.085, -0.05]]) {
    k.add(cyl(1, 1, 5), C.metal, xf(x, 0.13, z, [0.004, 0.08, 0.004]));
  }
  k.add(rbox(0.17, 0.016, 0.115, 0.007), top, xf(-0.01, 0.175, 0));
  k.add(rbox(0.014, 0.09, 0.115, 0.006), top, xf(-0.09, 0.13, 0));
  wheels(k, [-0.06], 0.055, 0.022, 0.018);
  k.add(cyl(1, 1, 12), C.black, xf(0.075, 0.022, 0, [0.022, 0.018, 0.022], [Math.PI / 2, 0, 0]));
}
