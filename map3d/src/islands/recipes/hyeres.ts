import { Vector2, Vector3 } from 'three';
import { C, Kit, TEX, animal, awayFrom, bead, blobOutline, block, bob, box, car, coastAt, cone, crowd, cyl, fanPalm, flamingoBody, flamingoHead, hash, house, kitesurfer, lamp, leafy, massif, traffic, parasol, path, plateau, puck, road, sailboat, scaleOutline, scatter, slab, slimCypress, stonePine, v, xf } from '../kit';

/**
 * Hyères: the whale's tail. The old town climbs to its castle on the mainland,
 * two sandbars run out to the pine-covered Giens peninsula, and between them
 * lie the salt pans, with flamingos. Kites off the beach.
 */
export function hyeres(k: Kit) {
  const SAND = 0.15, HIGH = 0.33;
  // Pinched in the middle, where the double tombolo is.
  const outline = blobOutline(k.rand, 0.98, 0.03, 72).map((p) => new Vector2(p.x * (1 - 0.3 * Math.exp(-(((p.y - 0.24) / 0.2) ** 2))), p.y));
  puck(k, { outline, top: '#f6dfa6', side: '#e2be78', sideDark: C.sandDark, topY: SAND });
  const shore = k.shore!;
  k.add(slab(scaleOutline(shore, 0.985), SAND - 0.02, SAND + 0.001, 0.002), '#e6cd90');
  k.add(slab(scaleOutline(shore, 0.93), SAND - 0.02, SAND + 0.0025, 0.002), '#f9e8bb');

  const main = scaleOutline(blobOutline(k.rand, 0.8, 0.05, 56, [1.0, 0.56]), 1, 0, -0.46);
  const giens = scaleOutline(blobOutline(k.rand, 0.5, 0.07, 50, [1.2, 0.27]), 1, 0, 0.72);
  plateau(k, main, SAND - 0.02, HIGH, '#93c955', '#c98d5c');
  plateau(k, giens, SAND - 0.02, SAND + 0.07, '#86bd4d', '#d8a86c');
  const G = SAND + 0.07;
  // Red rocks along Giens.
  for (let i = 0; i < 26; i++) {
    const p = coastAt(giens, (i / 26) * Math.PI * 2);
    if (Math.abs(p.x) > 0.36 && p.y < 0.74) continue;
    const s = 0.018 + hash(i, 1) * 0.02;
    k.textured(TEX.rock, () => k.add(bead(), ['#c9764a', '#d98b5c', '#b9683f'][i % 3], xf(p.x * 1.02, SAND + 0.014, 0.72 + (p.y - 0.72) * 1.06, [s, s * 1.2, s], [0, i, 0])));
  }

  // --- The castle hill
  k.shore = main;
  k.topY = HIGH;
  const height = massif(k, {
    ridges: [[[-0.44, -0.66, 0.12], [-0.12, -0.64, 0.32], [0.08, -0.62, 0.34], [0.26, -0.66, 0.16]], [[0.5, -0.62, 0.2], [0.68, -0.56, 0.1]]],
    bounds: [-0.88, 0.88, -0.92, -0.1], slope: 1.05, foot: 0.14, grass: 0.24, rough: [0.05, 0.04], rim: 3,
    grassPaint: ['#7fb04a', '#8dbb52', '#6fa343'], rock: ['#c98660', '#d89a70', '#b9744e'],
  });
  k.topY = SAND;
  const gy = (x: number, z: number) => HIGH + Math.max(0, height(x, z)) - 0.008;
  // Its ruined castle.
  k.footprint('structure', () => {
    const cx = 0, cz = -0.63, cy = gy(cx, cz) - 0.01, stone = '#dcc095';
    k.textured(TEX.rock, () => {
      k.add(block(0.05, 0.13, 0.05, 0.002), stone, xf(cx - 0.05, cy + 0.06, cz));
      k.add(cyl(0.95, 1, 10), stone, xf(cx + 0.07, cy + 0.045, cz, [0.027, 0.1, 0.027]));
      k.add(block(0.09, 0.06, 0.014, 0.002), stone, xf(cx + 0.01, cy + 0.025, cz + 0.012));
      k.add(block(0.014, 0.05, 0.07, 0.002), stone, xf(cx - 0.05, cy + 0.02, cz + 0.045));
      k.add(cyl(0.95, 1, 10), stone, xf(cx - 0.05, cy + 0.02, cz + 0.085, [0.018, 0.075, 0.018]));
      k.add(block(0.12, 0.045, 0.012, 0.002), stone, xf(cx + 0.012, cy + 0.0, cz + 0.082));
    });
    for (const [a, b, y] of [[-0.067, -0.017, 0.13], [-0.033, -0.017, 0.13], [-0.067, 0.017, 0.13], [-0.033, 0.017, 0.13], [-0.005, 0.012, 0.06], [0.02, 0.012, 0.06], [0.045, 0.012, 0.06]]) k.add(box(), '#ead3ab', xf(cx + a, cy + y, cz + b, [0.013, 0.014, 0.013]));
    k.add(box(), '#5a4638', xf(cx - 0.05, cy + 0.08, cz + 0.026, [0.009, 0.026, 0.002]));
  });

  // --- The old town, in rows below it
  const walls = ['#f6d9a4', '#f2b98c', '#fbeccb', '#eec07a', '#f4c9ae'];
  const roofs = ['#cf6a3e', '#c05a34', '#d97a4a'];
  const shutters = ['#7fa8b8', '#8fb07a', '#a0b8c8'];
  const homes: [number, number, number, number][] = [
    [-0.27, -0.5, 2, 0.12], [-0.14, -0.47, 3, 0.05], [0.0, -0.46, 2, 0], [0.13, -0.47, 3, -0.05], [0.26, -0.5, 2, -0.12],
    [-0.36, -0.385, 3, 0.1], [-0.23, -0.365, 2, 0.05], [-0.1, -0.355, 3, 0.02], [0.17, -0.36, 2, -0.04], [0.3, -0.385, 3, -0.1],
    [-0.48, -0.27, 2, 0.12], [-0.34, -0.255, 3, 0.05], [0.4, -0.27, 2, -0.1],
  ];
  homes.forEach(([x, z, floors, ry], i) => house(k, x, gy(x, z) - 0.012, z, { w: 0.115, d: 0.088, floors, ry, h: floors * 0.048 + 0.012, bays: 2, kind: i % 4 === 1 ? 'front' : 'gable', pitch: 0.38, wall: walls[i % 5], roof: roofs[i % 3], shutters: i % 2 ? shutters[i % 3] : undefined, boxes: i % 5 === 0, chimney: i % 3 === 0 }));
  // The collegiate church and its bell tower.
  k.footprint('structure', () => k.group(xf(0.035, gy(0.035, -0.34) - 0.008, -0.34), () => {
    k.add(block(0.1, 0.085, 0.09, 0.003), '#ecd5a8', xf(0, 0.042, 0));
    for (const s of [-1, 1]) k.add(block(0.062, 0.007, 0.1, 0.002), '#c86238', xf(s * 0.026, 0.098, 0, 1, [0, 0, -s * 0.5]));
    k.add(cone(4), '#ecd5a8', xf(0, 0.083, 0.044, [0.068, 0.03, 0.004], [0, Math.PI / 4, 0]));
    k.add(block(0.036, 0.17, 0.036, 0.002), '#e4c894', xf(-0.056, 0.085, 0.022));
    k.add(cone(4), '#c86238', xf(-0.056, 0.17, 0.022, [0.03, 0.034, 0.03], [0, Math.PI / 4, 0]));
    k.add(box(), '#4a3a30', xf(-0.056, 0.145, 0.0405, [0.013, 0.026, 0.002]));
    k.add(cyl(1, 1, 12), C.windowBlue, xf(0.008, 0.066, 0.046, [0.013, 0.003, 0.013], [Math.PI / 2, 0, 0]), 'glass');
    k.add(box(), '#6b4428', xf(0.008, 0.02, 0.0455, [0.022, 0.04, 0.003]));
  }));
  // The square and its bakery, baguettes in the window.
  const sq = (x: number, z: number) => v(x, HIGH + 0.0065, z);
  path(k, [sq(-0.3, -0.18), sq(-0.05, -0.165), sq(0.25, -0.18)], 0.1, '#ead6ac', { fit: false });
  house(k, -0.15, HIGH, -0.235, { w: 0.13, d: 0.085, floors: 2, h: 0.11, wall: '#fff1d2', roof: '#cf6a3e', pitch: 0.38, shop: true, awning: '#c8743a', shutters: '#7fa8b8', boxes: true });
  for (let i = 0; i < 5; i++) k.add(bead(), '#d9964a', xf(-0.185 + i * 0.008, HIGH + 0.028, -0.17, [0.0035, 0.016, 0.0035], [0.2, 0, (i - 2) * 0.12]));
  k.add(block(0.045, 0.018, 0.016, 0.002), '#a8703c', xf(-0.17, HIGH + 0.012, -0.168));
  for (const [x, z, c] of [[0.02, -0.19, '#e2542c'], [0.1, -0.155, '#2f86b8'], [0.19, -0.19, '#f0b02c']] as const) parasol(k, x, HIGH + 0.006, z, c, 1);
  crowd(k, HIGH + 0.007, [[-0.2, -0.135, 1.57, '#ffffff'], [-0.11, -0.14, 2, '#2b78c4'], [0.05, -0.15, 1, '#e2345f'], [0.14, -0.18, 3, '#ffd23f'], [-0.27, -0.16, 0, '#3cc9b7']], 1.2);
  for (const x of [-0.26, -0.04, 0.24]) lamp(k, x, HIGH, -0.122, 0.085);
  // The coast road under the palms, along the front of town.
  const front = [sq(-0.54, -0.18), sq(-0.32, -0.095), sq(0, -0.06), sq(0.32, -0.095), sq(0.54, -0.18)];
  road(k, front, 0.055, { fit: false });
  traffic(k, Kit.model((m) => m.group(xf(0, 0, 0, 0.8), () => car(m, '#2b78c4'))), front.map((p) => p.clone().add(new Vector3(0, 0.002, 0.01))), { speed: 0.06 });
  for (let i = 0; i < 7; i++) fanPalm(k, -0.45 + i * 0.15, HIGH, -0.012 - ((i - 3) * 0.15) ** 2 * 0.25, 0.15 + hash(i, 2) * 0.04, i);
  // Vines on the flats.
  for (let r = 0; r < 5; r++) for (let i = 0; i < 9; i++) k.add(bead(), i % 2 ? '#5f9a3a' : '#74ae48', xf(0.49 + i * 0.026 + r * 0.004, HIGH + 0.01, -0.43 + r * 0.036, [0.0125, 0.012, 0.008]));
  scatter(k, 105, [-0.86, 0.86, -0.92, -0.03], (x, z, i) => {
    const y = gy(x, z);
    if (i % 4 === 0) slimCypress(k, x, y, z, 0.12 + hash(i, 7) * 0.05);
    else if (i % 4 === 1) stonePine(k, x, y, z, 0.12 + hash(i, 8) * 0.04);
    else if (i % 4 === 2 && z > -0.3) fanPalm(k, x, y, z, 0.15 + hash(i, 9) * 0.06, i);
    else leafy(k, x, y - 0.003, z, 0.075, i, ['#7da04a', '#8fb055', '#6d9440']);
  }, { gap: 0.08, clear: 0.012, coast: 0.045, keep: (x, z) => !(x > 0.46 && x < 0.77 && z > -0.47 && z < -0.24) && !(Math.abs(x) < 0.33 && z > -0.24 && z < -0.1) && !(Math.hypot(x, z + 0.6) < 0.13) && awayFrom(front, 0.05)(x, z) && !(Math.abs(x) < 0.5 && z > -0.09) });
  k.shore = shore;

  // --- The salt pans between the sandbars
  const pan = (x0: number, x1: number, z0: number, z1: number, c: string) => {
    k.add(slab([[x0, z1], [x1, z1], [x1, z0], [x0, z0]].map(([a, b]) => new Vector2(a * (1 - 0.12 * Math.sin(((b - 0.1) / 0.36) * Math.PI)), b)), SAND - 0.01, SAND + 0.006, 0.002), c);
  };
  const tints = ['#63cfd6', '#f2a7a4', '#8fdcd8', '#f7c3b0', '#58c2d2', '#f09a9e', '#a8e2da', '#6fd0d4', '#f4b4a8'];
  for (let r = 0; r < 3; r++) for (let c = 0; c < 3; c++) {
    const z0 = 0.06 + r * 0.125, x0 = -0.39 + c * 0.26, z1 = z0 + 0.112, x1 = x0 + 0.248;
    pan(x0, x1, z0, z1, '#fffaf0');
    k.add(slab([[x0 + 0.009, z1 - 0.009], [x1 - 0.009, z1 - 0.009], [x1 - 0.009, z0 + 0.009], [x0 + 0.009, z0 + 0.009]].map(([a, b]) => new Vector2(a * (1 - 0.12 * Math.sin(((b - 0.1) / 0.36) * Math.PI)), b)), SAND, SAND + 0.0085, 0.0005), tints[r * 3 + c]);
  }
  for (const [x, z, s] of [[-0.43, 0.13, 0.028], [-0.425, 0.19, 0.02], [0.43, 0.14, 0.024]]) k.add(cone(9), '#ffffff', xf(x, SAND, z, [s, s * 1.1, s]));
  const neck = v(0.04, 0.16, 0);
  ([[-0.24, 0.16, 0.4], [-0.16, 0.11, 2.6], [0.04, 0.26, -0.5], [0.2, 0.36, 0.3], [-0.1, 0.37, 0.1], [-0.2, 0.33, 2.2]] as const).forEach(([x, z, ry], i) => animal(k, flamingoBody, flamingoHead, neck, x, SAND + 0.006, z, { ry, s: 0.62 + (i % 3) * 0.06, dip: 1.1 }));

  // --- The highway down the eastern bar, from the town to Giens
  const y = SAND + 0.0085;
  const run = [v(0.62, y, -0.2), v(0.6, y, -0.02), v(0.5, y, 0.14), v(0.47, y, 0.27), v(0.5, y, 0.4), v(0.54, y, 0.62)];
  road(k, run, 0.055, { fit: false });
  traffic(k, Kit.model((m) => m.group(xf(0, 0, 0, 0.85), () => car(m, '#ffffff', { kind: 'van' }))), run.map((p) => p.clone().add(new Vector3(0, 0.002, 0))), { speed: 0.05 });
  // A track on the western bar, with parked vans and kites laid out.
  path(k, [v(-0.62, y, -0.2), v(-0.6, y, 0.0), v(-0.49, y, 0.16), v(-0.46, y, 0.27), v(-0.5, y, 0.42), v(-0.54, y, 0.62)], 0.035, '#dcbf88', { fit: false });

  // --- Giens: pines, villas, the little port
  const villas: [number, number, number][] = [[-0.32, 0.71, 0.2], [-0.06, 0.7, 0], [0.2, 0.71, -0.1], [0.4, 0.7, -0.2]];
  villas.forEach(([x, z, ry], i) => house(k, x, G, z, { w: 0.1, d: 0.075, floors: i % 2 ? 2 : 1, h: i % 2 ? 0.092 : 0.055, ry, wall: walls[(i + 2) % 5], roof: roofs[i % 3], pitch: 0.36 }));
  k.shore = giens;
  scatter(k, 170, [-0.66, 0.66, 0.56, 0.88], (x, z, i) => stonePine(k, x, G, z, 0.1 + hash(i, 3) * 0.05), { seed: 5, gap: 0.078, clear: 0.02, coast: 0.03 });
  k.shore = shore;
  for (const [x, z, c] of [[-0.2, 0.9, '#e2542c'], [-0.06, 0.925, '#2f86b8'], [0.08, 0.925, '#f0b02c'], [0.22, 0.9, '#3cc9b7']] as const) {
    parasol(k, x, SAND, z, c, 1.05);
    k.add(box(), '#ffffff', xf(x + 0.045, SAND + 0.004, z, [0.018, 0.004, 0.045]));
  }
  crowd(k, SAND, [[-0.13, 0.93, 1, '#ff7aa8'], [0.15, 0.935, 2, '#ffffff'], [-0.56, 0.2, 2.6, '#26313c'], [-0.6, 0.12, 2.8, '#f47a2c'], [0.6, 0.2, 0, '#26313c']], 1.2);
  // Kites resting on the sand at the spots either side.
  for (const [x, z, ry, a, b] of [[-0.66, 0.06, 0.5, '#e2345f', '#ffffff'], [0.63, 0.13, -0.6, '#ffd23f', '#2b78c4'], [-0.62, 0.42, 0.1, '#3cc9b7', '#ffd23f']] as const) kite(k, x, SAND + 0.004, z, ry, a, b);

  bob(k, Kit.model((m) => m.group(xf(0, 0.016, 0), () => sailboat(m, '#ffffff', '#ffffff', '#2b78c4'))), -1.0, 0, 0.42, { ry: 0.7, amp: 0.004, roll: 0.03, s: 1.1, sea: true });
  kitesurfer(k, 1.36, 0.35, 0.2);
}

/** An inflatable kite lying nose to the wind, its canopy arched. */
export function kite(k: Kit, x: number, y: number, z: number, ry: number, a: string, b: string, s = 1) {
  k.group(xf(x, y, z, s, [0, ry, 0]), () => {
    for (let i = 0; i < 7; i++) {
      const t = (i - 3) / 3, up = 0.026 * (1 - t * t), c = i % 2 ? b : a;
      k.add(box(), c, xf(t * 0.06, up + 0.004, -t * t * 0.018, [0.021, 0.003, 0.04 * (1 - 0.45 * t * t)], [0, 0, -t * 0.72]));
      k.add(bead(), '#26313c', xf(t * 0.06, up + 0.005, 0.02 * (1 - 0.45 * t * t) - t * t * 0.018, [0.0115, 0.0045, 0.0045], [0, 0, -t * 0.72]));
    }
  });
}
