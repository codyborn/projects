import { Vector2 } from 'three';
import { C, Kit, TEX, TOP, animal, awayFrom, bead, bisonBody, bisonHead, block, blobOutline, box, car, crowd, cyl, fir, flat, geyser, hash, kenney, leafy, ico, lobe, massif, mover, path, person, puck, river, road, rockGeo, scaleOutline, scatter, smoke, v, waterSurface, xf } from '../kit';
import { deer, lake, logHouse, railFence, woodpile } from './denver';

/**
 * Montana and Yellowstone: snowy peaks with a waterfall, the river winding
 * down past a cabin and the bison, Old Faithful with its boardwalk, Grand
 * Prismatic, a crystal dig, and a treasure chest hidden in the pines.
 */
export function montana(k: Kit) {
  puck(k, { radius: 0.97, top: '#94c255', side: '#d08a48', sideDark: '#a8683a' });
  const at = (x: number, z: number, y = 0) => v(x, TOP + y, z);

  const height = massif(k, {
    ridges: [
      [[-0.84, -0.22, 0.1], [-0.68, -0.42, 0.36], [-0.5, -0.56, 0.76], [-0.3, -0.62, 0.5], [-0.12, -0.6, 0.3]],
      [[0.12, -0.6, 0.3], [0.3, -0.62, 0.58], [0.46, -0.58, 0.42], [0.62, -0.5, 0.68], [0.78, -0.34, 0.26], [0.86, -0.18, 0.08]],
      [[-0.3, -0.7, 0.4], [0, -0.74, 0.3], [0.3, -0.7, 0.44]],
      [[-0.5, -0.56, 0.6], [-0.44, -0.36, 0.22]],
      [[0.62, -0.5, 0.54], [0.56, -0.32, 0.18]],
    ],
    bounds: [-0.97, 0.97, -0.95, 0], slope: 1.85, foot: 0.08, rim: 3, snow: 0.36, grass: 0.19,
    rock: ['#8f8b93', '#a09aa0', '#807b85'], grassPaint: ['#5f9a40', '#6dab48', '#86b84e'],
  });
  const up = (x: number, z: number) => Math.max(0, height(x, z));

  // --- The falls and the river
  const fy = 0.012;
  const flow = [at(0.0, -0.4, fy), at(-0.05, -0.24, fy), at(0.03, -0.06, fy), at(-0.03, 0.14, fy), at(0.04, 0.36, fy), at(-0.04, 0.6, fy), at(0.0, 0.95, fy)];
  river(k, flow, 0.1, C.river, 1.2, '#a89878', 'tail');
  lake(k, lobe(k, 0, -0.42, 0.1, 0.06, 3), C.river, '#9c9488', 1.2);
  k.textured(TEX.rock, () => {
    for (let i = 0; i < 34; i++) {
      const a = i % 2 ? 1 : -1, t = hash(i, 1), x = a * (0.045 + t * 0.13), h = 0.17 * (1 - t * 0.75) * (0.55 + hash(i, 2) * 0.55), z = -0.5 + t * 0.07 + hash(i, 3) * 0.03;
      k.add(ico(0), ['#928c94', '#a39da3', '#837d88'][i % 3], xf(x, TOP + h * 0.5, z, [0.03 + hash(i, 4) * 0.02, h * 0.62, 0.032], [0, i, 0]));
    }
    for (let i = 0; i < 9; i++) k.add(ico(0), i % 2 ? '#8a848e' : '#98929a', xf(-0.06 + i * 0.015, TOP + 0.09, -0.525 + (i % 3) * 0.012, [0.032, 0.1, 0.035], [0, i, 0]));
  });
  river(k, [at(0, -0.49, 0.185), at(0, -0.462, 0.182), at(0, -0.447, 0.1), at(0, -0.44, 0.012)], 0.06, '#bfe6f5', 2, null, false);
  smoke(k, at(0, -0.42, 0.02), { count: 5, height: 0.07, size: 0.018, spread: 0.05, steam: true });

  // --- The road through the park, with a timber bridge
  const track = [at(-0.96, 0.2, 0.006), at(-0.6, 0.17, 0.006), at(-0.3, 0.14, 0.006), at(-0.13, 0.13, 0.006)];
  const east = [at(0.09, 0.13, 0.006), at(0.3, 0.15, 0.006), at(0.62, 0.1, 0.006), at(0.96, 0.02, 0.006)];
  road(k, track, 0.075, { reach: 0.12 });
  road(k, east, 0.075, { reach: 0.12 });
  k.footprint('structure', () => {
    k.add(block(0.27, 0.016, 0.092, 0.003), '#a87848', xf(-0.02, TOP + 0.018, 0.13));
    for (let i = 0; i < 16; i++) k.add(box(), i % 2 ? '#c08c58' : '#b07c4a', xf(-0.146 + i * 0.0168, TOP + 0.0268, 0.13, [0.015, 0.002, 0.09]));
    for (const s of [-1, 1]) {
      for (const h of [0.045, 0.06]) k.add(box(), '#8a5c36', xf(-0.02, TOP + h, 0.13 + s * 0.044, [0.27, 0.005, 0.005]));
      for (let i = 0; i < 6; i++) k.add(box(), '#7a4e2c', xf(-0.15 + i * 0.052, TOP + 0.04, 0.13 + s * 0.044, [0.007, 0.055, 0.007]));
    }
  });
  const lane = (o: number) => [at(-0.8, 0.185 + o, 0.009), at(-0.6, 0.17 + o, 0.009), at(-0.3, 0.14 + o, 0.009), at(-0.17, 0.13 + o, 0.012), at(-0.13, 0.13 + o, 0.028), at(0.09, 0.13 + o, 0.028), at(0.13, 0.13 + o, 0.012), at(0.3, 0.15 + o, 0.009), at(0.62, 0.1 + o, 0.009), at(0.8, 0.06 + o, 0.009)];
  mover(k, Kit.model((m) => m.group(xf(0, 0, 0, 1.1), () => { car(m, '#3f7fa8', { kind: 'pickup' }); m.add(block(0.03, 0.01, 0.026, 0.003), '#b07440', xf(-0.026, 0.03, 0)); })), lane(0), { speed: 0.08 });

  // --- West: the cabin on the edge of the pines, the herd on the grass
  const smokeAt = logHouse(k, -0.36, TOP, -0.12, { w: 0.19, d: 0.13, h: 0.085, ry: 0.2, roof: '#9a4a34' });
  smoke(k, smokeAt, { count: 6, height: 0.24, size: 0.016 });
  woodpile(k, -0.2, TOP, -0.11, 0.3);
  k.group(xf(-0.19, TOP, -0.035, 1), () => {
    k.add(cyl(1, 1, 8), '#c08a55', xf(0, 0.009, 0, [0.013, 0.018, 0.013]));
    k.add(box(), '#8a5a34', xf(0.006, 0.03, 0, [0.0025, 0.034, 0.0025], [0, 0, 0.5]));
    k.add(box(), '#b9c2c8', xf(-0.002, 0.018, 0, [0.011, 0.007, 0.003], [0, 0, 0.5]));
  });
  crowd(k, TOP, [[-0.155, -0.03, 3.1, '#c4322a']], 1.2);
  path(k, [at(-0.33, -0.01, 0.0055), at(-0.31, 0.06, 0.0055), at(-0.31, 0.12, 0.0055)], 0.036, '#c9b48a', { fit: false });
  for (const [x, z, ry, s] of [[-0.6, 0.36, 0.3, 0.1], [-0.42, 0.33, 2.7, 0.1], [-0.5, 0.47, 0.1, 0.11], [-0.3, 0.42, 0.7, 0.09], [-0.68, 0.48, -0.4, 0.075], [-0.36, 0.55, 2.4, 0.07]]) {
    // "low_poly_bison" by enteraya (Sketchfab, CC BY 4.0); the handmade one if it didn't load.
    if (!kenney(k, 'sketchfab/bison.glb', x, TOP, z, s, ry, { footprint: false })) animal(k, bisonBody, bisonHead, v(0.08, 0.1, 0), x, TOP, z, { ry, s: s * 7, dip: 0.55 });
  }
  railFence(k, [at(-0.84, 0.29), at(-0.6, 0.255), at(-0.34, 0.225), at(-0.16, 0.215)]);
  for (const [x, z, ry] of [[-0.62, -0.02, 0.4], [-0.69, 0.02, 2.4], [-0.56, 0.05, 1.2]]) k.group(xf(x, TOP, z, 1.05, [0, ry, 0]), () => deer(k, x < -0.65, '#d39a5c'));

  // The crystal dig: a pit of pale clay, a pick, buckets, and what came out of it.
  k.group(xf(-0.3, TOP, 0.74), () => {
    k.textured(TEX.earth, () => {
      k.add(cyl(0.8, 1, 14), '#c49a62', xf(0, 0.007, 0, [0.085, 0.016, 0.062]));
      k.add(cyl(1, 1, 14), '#8a5f38', xf(0, 0.0155, 0, [0.055, 0.002, 0.038]));
      for (const [x, z, s] of [[-0.09, -0.02, 0.03], [0.095, 0.02, 0.026]]) k.add(rockGeo(), '#d3a970', xf(x, 0.008, z, [s, s * 0.7, s]));
    });
    for (let i = 0; i < 8; i++) k.add(cyl(0.2, 1, 6), ['#f2fbff', '#d9c8f4', '#cfe8f6', '#8d8792'][i % 4], xf(0.075 + (hash(i, 1) - 0.5) * 0.05, 0.02, 0.028 + hash(i, 2) * 0.03, [0.0055, 0.026, 0.0055], [(hash(i, 3) - 0.5), 0, (hash(i, 4) - 0.5) * 1.4]), i % 4 === 3 ? 'solid' : 'glass');
    crowd(k, 0.014, [[-0.03, 0.004, 0.3, '#2b78c4'], [0.03, -0.012, 2.8, '#e2542c']], 1.2);
    k.add(box(), '#8a5a34', xf(-0.012, 0.045, 0.004, [0.0025, 0.036, 0.0025], [0, 0, -0.8]));
    k.add(box(), '#6b747c', xf(0.002, 0.058, 0.004, [0.024, 0.003, 0.003], [0, 0, -0.8]));
  });

  // --- East: Old Faithful and its ring of boardwalk
  const gx = 0.4, gz = -0.13;
  k.add(flat(scaleOutline(blobOutline(k.rand, 0.15, 0.08, 28, [1.15, 0.8]), 1, gx, gz), TOP + 0.003), '#e6dcc4');
  k.add(flat(scaleOutline(blobOutline(k.rand, 0.105, 0.08, 28, [1.15, 0.8]), 1, gx, gz), TOP + 0.0045), '#d6c7a4');
  k.group(xf(gx, TOP, gz, 0.62), () => geyser(k, 0, 0, 0, 0.85));
  boards(k, Array.from({ length: 13 }, (_, i) => { const a = -0.15 + (i / 12) * 3.45; return at(gx + Math.cos(a) * 0.215, gz + Math.sin(a) * 0.17); }));
  crowd(k, TOP + 0.017, Array.from({ length: 11 }, (_, i) => { const a = 0.2 + i * 0.27; return [gx + Math.cos(a) * 0.215, gz + Math.sin(a) * 0.17, Math.PI + a, ['#e2345f', '#ffd23f', '#2b78c4', '#ffffff', '#3cc9b7', '#f05a3c'][i % 6]] as [number, number, number, string]; }), 1.15);

  // Grand Prismatic: rust, orange, gold and green round a deep blue eye.
  const sx = 0.45, sz = 0.48;
  const ring = (r: number, seed: number) => Array.from({ length: 64 }, (_, i) => {
    const a = (i / 64) * Math.PI * 2, ray = 1 + 0.05 * Math.sin(a * 3 + 1) + (r > 0.12 ? 0.075 * Math.sin(a * 13 + seed) * Math.sin(a * 5 + seed) : 0.015 * Math.sin(a * 7));
    return new Vector2(sx + Math.cos(a) * r * 1.28 * ray, sz + Math.sin(a) * r * 0.86 * ray);
  });
  ([[0.262, '#e9dcc0', 1], [0.24, '#b5532a', 2], [0.215, '#ee7b2c', 2.4], [0.186, '#ffb733', 3], [0.158, '#f3e04e', 3.6], [0.138, '#6fc66a', 4], [0.12, '#35b9b4', 5]] as const).forEach(([r, c, s], i) => k.add(flat(ring(r, s), TOP + 0.003 + i * 0.0013), c));
  k.add(waterSurface(ring(0.103, 6), TOP + 0.0135), '#1f78d1', undefined, 'water');
  smoke(k, at(sx, sz, 0.02), { count: 7, height: 0.17, size: 0.026, period: 4.5, spread: 0.12, steam: true });
  boards(k, [at(0.14, 0.62), at(0.22, 0.73), at(0.38, 0.775), at(0.55, 0.76), at(0.68, 0.66)]);
  crowd(k, TOP + 0.017, [[0.25, 0.745, -1.5, '#e2345f'], [0.36, 0.775, -1.5, '#2b78c4'], [0.39, 0.775, -1.7, '#ffd23f'], [0.54, 0.762, -1.9, '#ffffff'], [0.62, 0.71, -2.2, '#3cc9b7']], 1.15);
  // Parked by the geyser.
  for (const [x, z, ry, c, kind] of [[0.27, 0.225, 1.4, '#e8e2d4', 'van'], [0.35, 0.228, 1.5, '#e2542c', 'hatch']] as const) k.group(xf(x, TOP + 0.002, z, 1, [0, ry, 0]), () => car(k, c, { kind }));

  // The chest, in a ring of pines, with someone very nearly on top of it.
  k.group(xf(0.76, TOP, 0.24, 1), () => {
    if (!kenney(k, 'pirate/chest.glb', 0, 0, 0, 0.042, -0.4, { footprint: false })) k.add(block(0.05, 0.034, 0.034, 0.004), '#9a5a2c', xf(0, 0.017, 0));
    for (let i = 0; i < 5; i++) k.add(bead(), '#ffcf3a', xf(0.02 + i * 0.006, 0.004, 0.026 + (i % 2) * 0.007, [0.005, 0.0025, 0.005]), 'glass');
  });
  k.group(xf(0.67, TOP, 0.25, 1.2, [0, 1.2, 0]), () => person(k, { jacket: '#c9803a', hat: '#d8b25a', pack: 'pack' }));

  // --- Woods and boulders
  const keepers = [awayFrom(flow, 0.09), awayFrom(track, 0.07), awayFrom(east, 0.07)];
  const keep = (x: number, z: number) => keepers.every((f) => f(x, z)) && Math.hypot((x - gx) / 1.2, z - gz) > 0.215 && !(Math.hypot((x - sx) / 1.25, z - sz) < 0.27) && !(z > 0.58 && x > 0.1 && x < 0.72) && !(x > -0.76 && x < -0.2 && z > 0.2 && z < 0.62) && Math.hypot(x + 0.3, z - 0.74) > 0.13 && Math.hypot(x - 0.72, z - 0.27) > 0.13 && Math.hypot(x + 0.62, z - 0.02) > 0.12 && Math.hypot(x + 0.3, z + 0.02) > 0.12;
  scatter(k, 430, [-0.92, 0.92, -0.42, 0.88], (x, z, i) => {
    const h = up(x, z);
    if (h > 0.22) return;
    if (z > 0.2 && i % 5 === 0) leafy(k, x, TOP + h, z, 0.115, i, ['#d8c23c', '#a9c24a', '#7dbb4c']);
    else fir(k, x, TOP + h - 0.006, z, 0.11 + hash(i, 8) * 0.085, i, false, i % 3 ? '#3f7f42' : '#4d8a44');
  }, { seed: 4, gap: 0.058, clear: 0.02, coast: 0.055, clump: 0.38, keep });
  for (const [x, z, s] of [[-0.12, 0.3, 0.02], [0.13, 0.32, 0.024], [-0.13, 0.62, 0.022], [0.11, 0.02, 0.02], [-0.14, -0.2, 0.024], [0.07, -0.26, 0.022]]) k.textured(TEX.rock, () => k.add(rockGeo(), '#a59d98', xf(x, TOP + s * 0.3, z, s, [0, x * 30, 0])));
}

/** A boardwalk with its planks showing. */
function boards(k: Kit, pts: ReturnType<typeof v>[]) {
  for (let i = 0; i < pts.length - 1; i++) {
    const a = pts[i], b = pts[i + 1], len = a.distanceTo(b), n = Math.max(1, Math.round(len / 0.017)), ry = -Math.atan2(b.z - a.z, b.x - a.x);
    for (let j = 0; j < n; j++) {
      const p = a.clone().lerp(b, (j + 0.5) / n);
      k.add(box(), ['#b98f62', '#a87f54', '#c49c6e'][j % 3], xf(p.x, p.y + 0.0135, p.z, [len / n - 0.001, 0.006, 0.042], [0, ry, 0]));
    }
    k.add(box(), '#6e4e34', xf((a.x + b.x) / 2, a.y + 0.006, (a.z + b.z) / 2, [len, 0.01, 0.03], [0, ry, 0]));
  }
}
