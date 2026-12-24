import { Vector3 } from 'three';
import { C, Kit, awayFrom, bead, bench, blobOutline, block, bob, box, bus, car, coastAt, cone, crowd, cyl, fanPalm, hash, kitesurfer, lamp, leafy, traffic, parasol, path, paving, plateau, puck, rectOutline, road, scaleOutline, scatter, slab, towerBlock, v, xf, type Paint } from '../kit';
import { cocoPalm } from './roatan';

/**
 * Miami: pastel art-deco hotels and their neon along Ocean Drive, the
 * balconied skyline behind, palms and lifeguard towers on the sand, a dive
 * boat over the reef, and a red 911 making too much noise.
 */
export function miami(k: Kit) {
  const BEACH = 0.17, HIGH = 0.36;
  puck(k, { radius: 0.98, top: '#f8e8c4', side: '#e6c787', sideDark: C.sandDark, topY: BEACH });
  const land = scaleOutline(blobOutline(k.rand, 0.84, 0.05, 56, [1.08, 0.74]), 1, 0, -0.3);
  plateau(k, land, BEACH - 0.02, HIGH, '#8fcf5a', '#e2c892');
  const shore = k.shore!;
  k.shore = land;
  const at = (x: number, z: number, y = 0.006) => v(x, HIGH + y, z);

  // --- Streets
  const drive = [at(-0.95, -0.02), at(-0.5, 0.07), at(0, 0.1), at(0.5, 0.06), at(0.95, -0.05)];
  const back = [at(-0.95, -0.42), at(-0.4, -0.38), at(0.1, -0.37), at(0.5, -0.4), at(0.95, -0.45)];
  // Sidewalk under the hotels.
  for (let i = 0; i < 15; i++) {
    const x = -0.7 + i * 0.1, z = zOn(drive, x);
    paving(k, rectOutline(x, z - 0.085, 0.104, 0.075, -(zOn(drive, x + 0.05) - zOn(drive, x - 0.05)) * 10 * 0.99), HIGH, i % 2 ? '#f3d9cf' : '#efe0d2', 0.004);
  }
  road(k, back, 0.075);
  road(k, drive, 0.095);
  path(k, [-0.5, -0.25, 0, 0.25, 0.48].map((x) => at(x, zOn(drive, x) + 0.158)), 0.034, '#f3d9cf', { fit: false });
  const cross = [at(0.2, 0.08), at(0.2, -0.38)];
  road(k, cross, 0.06, { fit: false, dash: null });

  // --- Ocean Drive
  const deco: [number, number, Paint, Paint, Paint, number][] = [
    [-0.65, 3, '#ffd3dc', '#f0769a', '#ff5fa2', 0], [-0.46, 4, '#bfeae2', '#3fb8ac', '#4ff0e0', 1], [-0.25, 3, '#fff3c9', '#f2b33c', '#ffb03b', 2], [-0.03, 4, '#ffffff', '#6fb3e6', '#5fc8ff', 0],
    [0.4, 4, '#ffc9b0', '#f0764a', '#ff7a4a', 1], [0.6, 3, '#d8ccf5', '#9a78d8', '#c58cff', 2],
  ];
  deco.forEach(([x, floors, wall, trim, neon, kind]) => decoHotel(k, x, HIGH, zOn(drive, x) - 0.19, floors, wall, trim, neon, kind));
  // Pavement cafes.
  deco.forEach(([x, , , , , kind], i) => {
    for (const s of [-0.05, 0.05]) parasol(k, x + s, HIGH + 0.004, zOn(drive, x) - 0.085, ['#e2542c', '#3cc9b7', '#f0b02c'][(kind + i) % 3], 0.85);
  });

  // --- The skyline
  const pool = '#dff2f4';
  towerBlock(k, -0.62, HIGH, -0.58, { w: 0.13, d: 0.1, h: 0.4, skin: 'bands', wall: '#fbf7ee', glass: C.windowTeal, balconies: '#ffffff', top: 'garden' });
  towerBlock(k, -0.42, HIGH, -0.68, { w: 0.12, d: 0.11, h: 0.62, skin: 'curtain', wall: '#eaf6f8', glass: '#6fc0d4', tiers: [[0.07, 0.72]], top: 'pad' });
  // The one with the teal crown.
  const crown = towerBlock(k, -0.17, HIGH, -0.6, { w: 0.17, d: 0.13, h: 0.8, skin: 'bands', wall: C.cream, glass: C.windowTeal, balconies: C.teal, tiers: [[0.08, 0.72], [0.05, 0.45]], top: 'none' });
  k.add(cone(4), C.teal, xf(-0.17, crown, -0.6, [0.05, 0.06, 0.04], [0, Math.PI / 4, 0]));
  k.add(cyl(1, 1, 5), C.metal, xf(-0.17, crown + 0.1, -0.6, [0.002, 0.1, 0.002]));
  k.add(bead(), '#ff5f5f', xf(-0.17, crown + 0.15, -0.6, 0.006), 'glass');
  towerBlock(k, 0.08, HIGH, -0.7, { w: 0.12, d: 0.1, h: 0.52, skin: 'curtain', wall: '#ffffff', glass: '#4f9fc8', top: 'plant' });
  // Twin curved condos.
  for (const [x, z, h] of [[0.3, -0.63, 0.66], [0.47, -0.66, 0.54]]) roundTower(k, x, HIGH, z, h);
  towerBlock(k, 0.66, HIGH, -0.56, { w: 0.12, d: 0.1, h: 0.36, skin: 'bands', wall: '#ffe9de', glass: '#5f9cc4', balconies: '#ffffff', top: 'garden' });
  // Plazas under the towers.
  for (const [x, z, w, d] of [[-0.17, -0.5, 0.22, 0.09], [0.385, -0.55, 0.26, 0.08], [0.08, -0.62, 0.16, 0.08], [-0.62, -0.5, 0.15, 0.07], [0.66, -0.49, 0.14, 0.06]]) paving(k, rectOutline(x, z, w, d), HIGH, '#efe3d6', 0.005);
  // Pool deck between the towers and the street behind.
  k.footprint('structure', () => {
    paving(k, rectOutline(-0.4, -0.5, 0.2, 0.1), HIGH, pool, 0.008);
    k.add(box(), C.pool, xf(-0.4, HIGH + 0.0095, -0.5, [0.13, 0.002, 0.05]), 'water');
    for (let i = 0; i < 5; i++) k.add(box(), '#ffffff', xf(-0.45 + i * 0.026, HIGH + 0.013, -0.46, [0.012, 0.004, 0.024]));
  });

  // --- Traffic
  const lane = (pts: Vector3[], o: number) => pts.map((p) => p.clone().add(new Vector3(0, 0.003, o)));
  // The 911, flat out as usual.
  traffic(k, Kit.model((m) => m.group(xf(0, 0, 0, 1.25), () => car(m, '#e0201c', { kind: 'sport' })), 'miami-911'), lane([-0.66, -0.33, 0, 0.33, 0.66].map((x) => at(x, zOn(drive, x))), 0.024), { speed: 0.26 });
  traffic(k, Kit.model((m) => m.group(xf(0, 0, 0, 1.1), () => car(m, '#3cc9b7', { kind: 'pickup' }))), lane([-0.66, -0.33, 0, 0.33, 0.66].map((x) => at(x, zOn(drive, x))), -0.022).reverse(), { speed: 0.08 });
  traffic(k, Kit.model((m) => bus(m, '#ffffff', 1, '#3cc9b7')), lane(back, 0.018), { speed: 0.07 });
  k.group(xf(-0.13, HIGH + 0.006, zOn(drive, -0.13) + 0.062, 1.1, [0, -0.06, 0]), () => car(k, '#ffd23f'));
  k.group(xf(0.33, HIGH + 0.006, zOn(drive, 0.33) + 0.062, 1.1, [0, 0.1, 0]), () => car(k, '#f49ac1', { kind: 'pickup' }));

  // --- Lummus Park: palms, a winding walk, benches
  for (let i = 0; i < 16; i++) {
    const x = -0.72 + i * 0.096, z = zOn(drive, x);
    if (i % 3) fanPalm(k, x, HIGH, z + 0.082, 0.24 + hash(i, 2) * 0.1, i);
    else cocoPalm(k, x, HIGH, z + 0.12, 0.2, i);
    if (i % 4 === 1) lamp(k, x + 0.04, HIGH, z + 0.066, 0.09, '#f4efe2');
    if (i % 5 === 2) bench(k, x + 0.045, HIGH, z + 0.115);
  }
  crowd(k, HIGH, [[-0.58, 0.13, 0, '#ff7aa8'], [-0.36, 0.19, 3.1, '#ffffff'], [-0.34, 0.2, 3.1, '#3cc9b7'], [0.06, 0.21, 0.2, '#ffd23f'], [0.44, 0.16, 3, '#2b78c4'], [-0.2, 0.0, 1, '#e2345f'], [0.13, 0.01, 2, '#ffffff'], [0.5, -0.02, 0, '#f47a2c']], 1.2);
  scatter(k, 260, [-0.9, 0.9, -0.92, 0.0], (x, z, i) => (i % 3 ? leafy(k, x, HIGH, z, 0.075 + hash(i, 8) * 0.03, i) : fanPalm(k, x, HIGH, z, 0.15 + hash(i, 9) * 0.07, i)), { gap: 0.065, clear: 0.012, coast: 0.05, keep: (x, z) => awayFrom(drive, 0.125)(x, z) && awayFrom(back, 0.062)(x, z) && awayFrom(cross, 0.05)(x, z) });
  k.shore = shore;

  // --- The beach
  k.add(slab(scaleOutline(shore, 0.985), BEACH - 0.02, BEACH + 0.001, 0.002), '#ead5a4');
  k.add(slab(scaleOutline(shore, 0.91), BEACH - 0.02, BEACH + 0.0025, 0.002), '#faecca');
  // Dune grass along the foot of the park, and boardwalk ramps through it.
  for (let i = 0; i < 40; i++) {
    const p = coastAt(land, Math.PI * (0.05 + (i / 39) * 0.9));
    k.add(cone(5), i % 2 ? '#9fbf5a' : '#86ad4c', xf(p.x * 1.03, BEACH, p.y + 0.028 + hash(i, 6) * 0.02, [0.018, 0.035 + hash(i, 7) * 0.02, 0.018]));
  }
  for (const x of [-0.42, 0.24]) for (let i = 0; i < 9; i++) k.add(block(0.07, 0.012, 0.03, 0.002), '#d9b888', xf(x, HIGH - 0.012 - i * 0.021, edgeZ(land, x) - 0.02 + i * 0.027));
  lifeguard(k, -0.18, BEACH, 0.52, '#ff8fb8', '#ffe14d', '#3cc9d9');
  lifeguard(k, 0.52, BEACH, 0.44, '#4fd0c4', '#ff8a4c', '#ffffff');
  const shades = ['#ff7aa8', '#3cc9b7', '#ffd23f', '#f47a2c'];
  for (let r = 0; r < 2; r++) for (let i = 0; i < 9; i++) {
    const x = -0.6 + i * 0.15 + r * 0.05, z = 0.62 + r * 0.12 - x * x * 0.32;
    if (Math.hypot(x + 0.18, z - 0.52) < 0.1 || Math.hypot(x - 0.52, z - 0.44) < 0.1) continue;
    k.group(xf(x, BEACH, z), () => {
      k.add(cyl(1, 1, 5), '#f4ead6', xf(0, 0.04, 0, [0.0025, 0.08, 0.0025]));
      k.add(cyl(0.06, 1, 8), shades[(i + r) % 4], xf(0, 0.08, 0, [0.042, 0.02, 0.042]));
      for (const s of [-1, 1]) k.add(box(), '#ffffff', xf(s * 0.026, 0.008, 0.012, [0.018, 0.005, 0.05]));
    });
  }
  // Volleyball down by the water.
  k.group(xf(-0.12, BEACH + 0.003, 0.855, 1, [0, 0.12, 0]), () => {
    for (const s of [-1, 1]) {
      k.add(box(), '#ff5fa2', xf(0, 0, s * 0.055, [0.21, 0.002, 0.003]));
      k.add(box(), '#ff5fa2', xf(s * 0.105, 0, 0, [0.003, 0.002, 0.113]));
      k.add(cyl(1, 1, 5), '#ffffff', xf(0, 0.034, s * 0.064, [0.003, 0.07, 0.003]));
    }
    for (let i = 0; i < 5; i++) k.add(box(), '#ffffff', xf(0, 0.042 + i * 0.006, 0, [0.0012, 0.0012, 0.128]));
    for (let i = 0; i < 11; i++) k.add(box(), '#ffffff', xf(0, 0.054, -0.064 + i * 0.0128, [0.0012, 0.026, 0.0012]));
    crowd(k, 0, [[-0.06, 0.02, 0, '#f05a3c'], [-0.075, -0.03, 0, '#ffd23f'], [0.055, 0.025, 3.14, '#3cc9b7'], [0.07, -0.025, 3.14, '#e2345f']], 1.3);
  });
  crowd(k, BEACH, [[-0.5, 0.66, 1, '#e2345f'], [-0.32, 0.72, 2, '#f1c29a'], [0.12, 0.84, 1.6, '#3cc9b7'], [0.15, 0.85, 1.4, '#ffd23f'], [0.32, 0.78, 1, '#ff7aa8'], [0.68, 0.5, 2, '#2b78c4'], [-0.72, 0.42, 1, '#ffffff'], [0.4, 0.55, 0, '#f1c29a']], 1.2);

  // --- Out on the water: the dive boat with its flag up, and someone on a kite
  const dive = Kit.model((m) => m.group(xf(0, 0.024, 0), () => {
    m.add(slab([[0.1, 0], [0.05, 0.034], [-0.09, 0.034], [-0.09, -0.034], [0.05, -0.034]].map(([a, b]) => v(a, 0, b)).map((p) => coastPoint(p)), -0.02, 0.028, 0.004, 0.2), '#ffffff');
    m.add(box(), '#3cc9d9', xf(-0.01, 0.014, 0, [0.16, 0.005, 0.0705]));
    m.add(block(0.045, 0.035, 0.046, 0.004), '#ffffff', xf(0.02, 0.046, 0));
    m.add(box(), '#1d2c3c', xf(0.02, 0.05, 0, [0.046, 0.013, 0.047]), 'glass');
    m.add(box(), '#ffffff', xf(-0.02, 0.074, 0, [0.12, 0.004, 0.056]));
    for (const s of [-1, 1]) {
      m.add(cyl(1, 1, 4), '#c8ccd4', xf(-0.07, 0.05, s * 0.024, [0.0016, 0.046, 0.0016]));
      for (let i = 0; i < 3; i++) m.add(cyl(1, 1, 6), '#f0b02c', xf(-0.03 - i * 0.016, 0.037, s * 0.026, [0.0045, 0.022, 0.0045]));
    }
    m.add(cyl(1, 1, 4), '#c8ccd4', xf(-0.03, 0.1, 0, [0.0015, 0.055, 0.0015]));
    m.add(box(), '#e0302c', xf(-0.049, 0.115, 0, [0.038, 0.025, 0.002]));
    m.add(box(), '#ffffff', xf(-0.049, 0.115, 0, [0.0455, 0.005, 0.0026], [0, 0, -0.58]));
    crowd(m, 0.028, [[-0.06, 0.004, 0, '#26313c'], [0.07, 0, 0, '#26313c']], 1);
  }));
  bob(k, dive, -0.94, 0.0, 0.72, { ry: 0.35, amp: 0.004, roll: 0.03, s: 1.25, sea: true });
  kitesurfer(k, 1.36, 0.35, 0.2);
}

const coastPoint = (p: Vector3) => rectOutline(p.x, p.z, 0, 0)[0];

/** z of a west-to-east line at `x`. */
function zOn(pts: Vector3[], x: number) {
  for (let i = 0; i < pts.length - 1; i++) if (x <= pts[i + 1].x) {
    const t = Math.max(0, (x - pts[i].x) / (pts[i + 1].x - pts[i].x)), u = t * t * (3 - 2 * t);
    return pts[i].z + (pts[i + 1].z - pts[i].z) * (0.5 * t + 0.5 * u);
  }
  return pts[pts.length - 1].z;
}

/** Front edge of an outline at `x`. */
function edgeZ(o: { x: number; y: number }[], x: number) {
  let best = -9;
  for (let i = 0; i < o.length; i++) {
    const a = o[i], b = o[(i + 1) % o.length];
    if ((a.x - x) * (b.x - x) > 0 || a.x === b.x) continue;
    best = Math.max(best, a.y + ((x - a.x) / (b.x - a.x)) * (b.y - a.y));
  }
  return best;
}

/** An Ocean Drive hotel: rounded eyebrows over the windows, a stepped centre fin, neon. */
function decoHotel(k: Kit, x: number, y: number, z: number, floors: number, wall: Paint, trim: Paint, neon: Paint, kind: number) {
  const w = 0.17, d = 0.13, fh = 0.05, h = floors * fh + 0.012;
  k.footprint('structure', () => k.group(xf(x, y, z), () => {
    k.add(block(w, h, d, 0.008), wall, xf(0, h / 2, 0));
    k.add(block(w + 0.01, 0.01, d + 0.01, 0.002), '#ffffff', xf(0, 0.005, 0));
    for (let f = 0; f < floors; f++) {
      const wy = f * fh + 0.03;
      for (const s of [-1, 1]) {
        if (f === 0) {
          k.add(box(), C.windowBlue, xf(s * 0.053, 0.026, d / 2, [0.048, 0.03, 0.004]), 'glass');
          continue;
        }
        for (const q of [0.036, 0.066]) k.add(box(), C.windowBlue, xf(s * q, wy, d / 2, [0.02, 0.024, 0.004]), 'glass');
        // Corner windows, and the eyebrow that wraps round them.
        k.add(box(), C.windowBlue, xf((s * w) / 2, wy, d / 2 - 0.022, [0.004, 0.024, 0.03]), 'glass');
        k.add(box(), C.windowBlue, xf((s * w) / 2, wy, -0.02, [0.004, 0.024, 0.03]), 'glass');
        k.add(box(), trim, xf(s * 0.055, wy + 0.016, d / 2 + 0.004, [0.066, 0.004, 0.014]));
        k.add(box(), trim, xf((s * w) / 2 + s * 0.003, wy + 0.016, 0.02, [0.012, 0.004, d - 0.03]));
      }
    }
    // Centre fin, stepped or rounded, with its neon.
    const fw = 0.036, up = kind === 1 ? 0.075 : 0.05;
    k.add(block(fw, h + up, 0.03, 0.004), trim, xf(0, (h + up) / 2, d / 2 - 0.004));
    if (kind === 0) for (const s of [-1, 1]) k.add(block(0.016, h + up * 0.55, 0.024, 0.003), '#ffffff', xf(s * 0.026, (h + up * 0.55) / 2, d / 2 - 0.004));
    if (kind === 1) {
      k.add(cyl(1, 1, 14), '#ffffff', xf(0, h + up, d / 2 - 0.004, [0.018, 0.034, 0.018]));
      k.add(cone(14), trim, xf(0, h + up + 0.017, d / 2 - 0.004, [0.019, 0.022, 0.019]));
    }
    if (kind === 2) k.add(cyl(1, 1, 16), trim, xf(0, h + up, d / 2 - 0.004, [0.018, 0.03, 0.018], [Math.PI / 2, 0, 0]));
    for (const s of [-1, 0, 1]) k.add(box(), neon, xf(s * 0.01, h * 0.66 + up / 2, d / 2 + 0.012, [0.003, h * 0.62 + up * 0.6, 0.003]), 'glass');
    for (const s of [-1, 1]) k.add(box(), neon, xf(s * 0.052, h - 0.006, d / 2 + 0.003, [0.06, 0.003, 0.004]), 'glass');
    // Canopy and door.
    k.add(box(), '#26384a', xf(0, 0.02, d / 2 + 0.012, [0.024, 0.034, 0.003]), 'glass');
    k.add(block(w * 0.94, 0.007, 0.038, 0.003), trim, xf(0, 0.048, d / 2 + 0.018));
    k.add(box(), neon, xf(0, 0.048, d / 2 + 0.038, [w * 0.9, 0.003, 0.002]), 'glass');
    // Roof: parapet, plant, a sun deck.
    for (const s of [-1, 1]) {
      k.add(box(), '#ffffff', xf(0, h + 0.004, (s * d) / 2 * 0.97, [w * 0.95, 0.01, 0.005]));
      k.add(box(), '#ffffff', xf((s * w) / 2 * 0.97, h + 0.004, 0, [0.005, 0.01, d * 0.95]));
    }
    k.add(block(0.04, 0.02, 0.035, 0.002), '#d9dcdc', xf(-0.045, h + 0.01, -0.03));
    k.add(box(), kind === 2 ? C.pool : '#e9d3b0', xf(0.04, h + 0.001, -0.015, [0.06, 0.003, 0.05]), kind === 2 ? 'water' : 'solid');
  }));
}

/** A round condo tower ringed with white balconies. */
function roundTower(k: Kit, x: number, y: number, z: number, h: number) {
  k.footprint('structure', () => {
    const n = Math.round(h / 0.034), fh = h / n;
    k.add(cyl(1, 1, 18), '#5fb0c8', xf(x, y + h / 2, z, [0.056, h, 0.05]), 'glass');
    for (let i = 0; i <= n; i++) k.add(cyl(1, 1, 18), '#ffffff', xf(x, y + i * fh, z, [0.064 + (i % 2) * 0.002, 0.008, 0.058]));
    k.add(cyl(1, 1, 14), '#e8edef', xf(x, y + h + 0.018, z, [0.03, 0.03, 0.028]));
    k.add(cyl(1, 1, 5), C.metal, xf(x, y + h + 0.06, z, [0.0015, 0.06, 0.0015]));
  });
}

/** A candy-coloured lifeguard tower on stilts. */
function lifeguard(k: Kit, x: number, y: number, z: number, wall: Paint, roof: Paint, trim: Paint) {
  k.footprint('structure', () => k.group(xf(x, y, z, 1.3), () => {
    for (const a of [-0.032, 0.032]) for (const b of [-0.026, 0.03]) k.add(cyl(1, 1, 5), '#ffffff', xf(a, 0.02, b, [0.0035, 0.04, 0.0035]));
    k.add(box(), '#ffffff', xf(0, 0.041, 0.004, [0.092, 0.005, 0.086]));
    k.add(cyl(1, 1, 8), wall, xf(0, 0.068, -0.008, [0.036, 0.05, 0.034], [0, Math.PI / 8, 0]));
    k.add(cyl(1, 1, 8), trim, xf(0, 0.052, -0.008, [0.037, 0.006, 0.035], [0, Math.PI / 8, 0]));
    k.add(box(), '#1f3f5c', xf(0, 0.074, 0.0235, [0.024, 0.018, 0.002]), 'glass');
    k.add(cone(8), roof, xf(0, 0.093, -0.008, [0.052, 0.03, 0.05], [0, Math.PI / 8, 0]));
    k.add(cyl(1, 1, 4), '#ffffff', xf(0, 0.135, -0.008, [0.0015, 0.035, 0.0015]));
    k.add(box(), '#e0302c', xf(0.011, 0.146, -0.008, [0.022, 0.013, 0.002]));
    k.add(box(), trim, xf(0, 0.056, 0.046, [0.092, 0.003, 0.003]));
    for (let i = 0; i < 6; i++) k.add(box(), '#ffffff', xf(0.052 + i * 0.01, 0.036 - i * 0.0066, 0.01, [0.011, 0.004, 0.026]));
  }));
}
