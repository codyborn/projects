import { Vector3 } from 'three';
import { C, Kit, TEX, awayFrom, bead, bench, blobOutline, block, bob, box, car, coastAt, cone, crowd, cyl, flames, hash, house, kitesurfer, massif, mover, traffic, parasol, path, pennant, plateau, puck, road, rockGeo, rowboat, scaleOutline, scatter, slab, stall, stringLights, v, xf, type Paint } from '../kit';
import { cocoPalm, palapa } from './roatan';
import { kite } from './hyeres';
import { rider } from './dakhla';

/**
 * La Ventana: the Sierra behind, cardón cactus on the flats, a dirt road of
 * casitas and camper vans, and a beach covered in kites waiting for the
 * afternoon wind.
 */
export function la_ventana(k: Kit) {
  const BEACH = 0.17, HIGH = 0.33;
  puck(k, { radius: 1, top: '#fbe7bd', side: '#e3bd7c', sideDark: C.sandDark, topY: BEACH });
  const shore = k.shore!;
  k.add(slab(scaleOutline(shore, 0.985), BEACH - 0.02, BEACH + 0.001, 0.002), '#e9cd95');
  k.add(slab(scaleOutline(shore, 0.92), BEACH - 0.02, BEACH + 0.0025, 0.002), '#fcecc8');
  const land = scaleOutline(blobOutline(k.rand, 0.85, 0.06, 56, [1.08, 0.72]), 1, 0, -0.32);
  plateau(k, land, BEACH - 0.02, HIGH, '#e8c07c', '#c98f58');
  k.shore = land;
  k.topY = HIGH;
  const height = massif(k, {
    ridges: [
      [[-0.78, -0.36, 0.14], [-0.6, -0.52, 0.36], [-0.36, -0.66, 0.6], [-0.1, -0.7, 0.44], [0.14, -0.74, 0.54], [0.4, -0.7, 0.3], [0.66, -0.58, 0.12]],
      [[-0.36, -0.66, 0.58], [-0.34, -0.42, 0.2]], [[0.14, -0.74, 0.5], [0.1, -0.5, 0.18]], [[-0.6, -0.52, 0.32], [-0.6, -0.34, 0.1]],
    ],
    bounds: [-0.94, 0.94, -1.0, -0.12], slope: 1.55, foot: 0.1, grass: 0.2, rough: [0.12, 0.06], rim: 3.4,
    rock: ['#cf8a55', '#db9a62', '#c07a48', '#e2a870'], grassPaint: ['#c9ae66', '#b9a75c', '#d6b56e'],
  });
  k.topY = BEACH;
  const gy = (x: number, z: number) => HIGH + Math.max(0, height(x, z)) - 0.005;
  const at = (x: number, z: number, y = 0.0065) => v(x, HIGH + y, z);

  // --- The road through town, and a bike trail winding up toward the hills
  const main = [at(-0.8, 0.0), at(-0.4, 0.04), at(0.0, 0.02), at(0.4, 0.03), at(0.8, -0.06)];
  road(k, main, 0.075, { paint: '#cda06a', dash: null });
  const trail = [at(0.42, 0.0), at(0.5, -0.14), at(0.38, -0.24), at(0.52, -0.33), at(0.44, -0.42)];
  path(k, trail, 0.024, '#d9b07a', { fit: false });
  traffic(k, Kit.model((m) => { car(m, '#3cc0c9', { kind: 'van' }); m.add(bead(), '#ffd23f', xf(-0.005, 0.053, 0, [0.036, 0.0025, 0.009])); }), main.map((p) => p.clone().add(new Vector3(0, 0.002, 0.014))), { speed: 0.05 });
  const bike = Kit.model((m) => {
    for (const x of [-0.012, 0.012]) m.add(cyl(1, 1, 10), '#26262b', xf(x, 0.0085, 0, [0.0085, 0.002, 0.0085], [Math.PI / 2, 0, 0]));
    m.add(box(), '#e2542c', xf(0, 0.015, 0, [0.022, 0.002, 0.002]));
    m.add(bead(), '#3cc9b7', xf(-0.001, 0.03, 0, [0.008, 0.0125, 0.0075], [0, 0, -0.5]));
    m.add(bead(), '#c98f66', xf(0.007, 0.045, 0, 0.0065));
    m.add(bead(), '#ffffff', xf(0.007, 0.049, 0, [0.0078, 0.0045, 0.0072]));
  });
  mover(k, bike, trail.map((p) => p.clone().setY(gy(p.x, p.z) + 0.012)), { speed: 0.05 });

  // --- Casitas
  const roofs = ['#cc6238', '#d9744a', '#bd5530'];
  const homes: [number, number, number, number, Paint, 'flat' | 'gable' | 'hip', Paint][] = [
    [-0.62, -0.1, 0.14, 1, '#ffffff', 'flat', '#2f86b8'], [-0.42, -0.085, 0.13, 2, '#ffd9b8', 'flat', '#e2542c'], [-0.22, -0.1, 0.14, 1, '#ffffff', 'gable', '#3cc9b7'], [-0.02, -0.11, 0.14, 2, '#fff3dc', 'hip', '#c4432c'],
    [0.2, -0.1, 0.13, 1, '#f7b8a0', 'flat', '#2b78c4'], [0.64, -0.16, 0.14, 2, '#ffffff', 'gable', '#2f8f6a'], [0.26, -0.27, 0.13, 1, '#ffffff', 'hip', '#2f86b8'],
  ];
  homes.forEach(([x, z, w, floors, wall, kind, door], i) => {
    house(k, x, HIGH, z, { w, d: 0.1, floors, h: floors * 0.058, bays: 3, kind, pitch: 0.36, wall, roof: kind === 'flat' ? wall : roofs[i % 3], trim: '#ffffff', door, ry: (hash(i, 1) - 0.5) * 0.14 });
    // A shady porch with a hammock.
    k.group(xf(x, HIGH, z + 0.066), () => {
      for (const s of [-1, 1]) k.add(cyl(1, 1, 5), '#8a5f3c', xf(s * w * 0.42, 0.024, 0.02, [0.0028, 0.048, 0.0028]));
      k.add(box(), '#d8ae66', xf(0, 0.05, 0.004, [w * 0.94, 0.005, 0.044], [0.12, 0, 0]));
      if (i % 2 === 0) k.add(bead(), ['#e2345f', '#3cc9b7', '#ffd23f'][i % 3], xf(w * 0.18, 0.017, 0.02, [0.022, 0.005, 0.008]));
    });
  });

  // --- Campers under the palms on the bluff, boards on the roof
  const camper = (x: number, z: number, ry: number, c: Paint, awn: Paint) => k.footprint('structure', () => k.group(xf(x, HIGH, z, 1.1, [0, ry, 0]), () => {
    car(k, c, { kind: 'van' });
    k.add(bead(), awn, xf(-0.005, 0.053, 0.006, [0.036, 0.0025, 0.008]));
    k.add(box(), awn, xf(-0.004, 0.047, 0.037, [0.066, 0.002, 0.038], [0.12, 0, 0]));
    for (const s of [-1, 1]) k.add(cyl(1, 1, 4), '#dfe3e6', xf(-0.004 + s * 0.031, 0.022, 0.055, [0.0011, 0.044, 0.0011]));
    for (const s of [-1, 1]) k.add(block(0.011, 0.012, 0.011, 0.002), '#e2542c', xf(s * 0.016, 0.006, 0.052));
  }));
  camper(-0.66, 0.1, 0.12, '#ffffff', '#ffd23f');
  camper(-0.5, 0.135, 0.06, '#f0803c', '#fffaf0');
  camper(-0.34, 0.15, 0, '#7fc46a', '#fffaf0');
  camper(0.62, 0.075, -0.2, '#e8e2d2', '#3cc9b7');

  // --- The palapa restaurant and a taco stand, lights strung between
  palapa(k, 0.06, HIGH, 0.155, 0.095, { bar: true });
  for (const [x, z, c] of [[0.2, 0.13, '#e2542c'], [0.28, 0.17, '#3cc9b7'], [-0.09, 0.17, '#f0b02c']] as const) parasol(k, x, HIGH, z, c, 1.05);
  stall(k, 0.4, HIGH, 0.12, '#2f8f6a', { s: 1.1, goods: ['#ffd23f', '#e2542c', '#7cc04a'] });
  for (const x of [-0.12, 0.34]) k.add(cyl(1, 1, 5), '#8a5f3c', xf(x, HIGH + 0.055, 0.2, [0.0028, 0.11, 0.0028]));
  stringLights(k, v(-0.12, HIGH + 0.11, 0.2), v(0.34, HIGH + 0.11, 0.2), { n: 16, sag: 0.03, colors: ['#ffe39a', '#ff7aa8', '#7fe0ff'], size: 0.006 });
  pennant(k, 0.5, HIGH, 0.12, ['#2f8f4a', '#ffffff', '#d8342c'], 0.17, 0.065);
  // The fire pit.
  k.group(xf(-0.2, HIGH, 0.16, 0.6), () => {
    for (let i = 0; i < 9; i++) k.add(rockGeo(), '#b9a890', xf(Math.cos(i * 0.7) * 0.05, 0.01, Math.sin(i * 0.7) * 0.05, 0.016));
    flames(k, 0, 0.004, 0);
  });
  bench(k, -0.2, HIGH, 0.1);
  crowd(k, HIGH, [[-0.15, 0.17, 3, '#e2345f'], [-0.245, 0.155, 0, '#2b78c4'], [0.02, 0.255, 1.57, '#ffffff'], [0.1, 0.255, 1.57, '#f47a2c'], [0.4, 0.16, 1.57, '#3cc9b7'], [0.45, 0.155, 2, '#ffd23f'], [-0.5, 0.18, 1, '#26313c'], [-0.3, 0.035, 0, '#ffffff'], [0.52, 0.0, 2, '#e2542c']], 1.2);

  // --- Cardón and scrub over the flats and up the first slopes
  scatter(k, 420, [-0.92, 0.92, -0.62, 0.2], (x, z, i) => {
    const y = gy(x, z);
    if (y > HIGH + 0.2) return;
    if (i % 3 === 0) cardon(k, x, y, z, 0.09 + hash(i, 7) * 0.08, i);
    else if (i % 3 === 1) for (let q = 0; q < 4; q++) k.add(bead(), ['#8a9a4a', '#a3a854', '#76893f'][(i + q) % 3], xf(x + Math.cos(q * 1.6) * 0.011, y + 0.007, z + Math.sin(q * 1.6) * 0.011, 0.0095 + hash(i, q) * 0.005));
    else for (let q = 0; q < 7; q++) k.add(cone(4), '#7a9a68', xf(x, y, z, [0.0045, 0.034, 0.0025], [0.7, q * 0.9, 0]));
  }, { gap: 0.066, clear: 0.02, coast: 0.045, keep: (x, z) => awayFrom(main, 0.055)(x, z) && awayFrom(trail, 0.03)(x, z) && !(z > 0.04 && x < 0.55 && x > -0.75) && !homes.some(([a, b]) => Math.abs(a - x) < 0.1 && z > b && z < b + 0.14) });
  [[-0.74, 0.04, 0.2], [-0.42, 0.2, 0.2], [-0.26, 0.21, 0.17], [0.32, -0.03, 0.19], [0.72, 0.0, 0.22], [-0.12, -0.03, 0.18], [0.55, 0.15, 0.18]].forEach(([x, z, h], i) => cocoPalm(k, x, HIGH, z, h, i + 1));
  k.shore = shore;

  // --- The beach: every kite in Baja
  for (let i = 0; i < 30; i++) {
    const p = coastAt(land, Math.PI * (0.03 + (i / 29) * 0.94)), s = 0.02 + hash(i, 1) * 0.024;
    k.textured(TEX.rock, () => k.add(rockGeo(), ['#c98f58', '#d9a26a', '#b87e4c'][i % 3], xf(p.x * 1.025, BEACH + 0.012 + hash(i, 2) * 0.05, p.y + 0.012, [s, s * 1.5, s * 0.8], [0, i, 0])));
  }
  for (let i = 0; i < 8; i++) k.add(block(0.06, 0.012, 0.026, 0.002), '#b98a5a', xf(-0.06, HIGH - 0.012 - i * 0.02, 0.285 + i * 0.022));
  const paints: [string, string][] = [['#e2345f', '#ffffff'], ['#ffd23f', '#2b78c4'], ['#3cc9b7', '#ff7aa8'], ['#f47a2c', '#ffffff'], ['#8a4fc0', '#ffd23f'], ['#2b78c4', '#ffffff'], ['#7cc04a', '#26313c']];
  [[-0.62, 0.42], [-0.44, 0.47], [-0.26, 0.53], [-0.56, 0.56], [-0.36, 0.63], [-0.18, 0.7], [0.12, 0.54], [0.28, 0.6], [0.44, 0.52], [0.18, 0.7], [0.36, 0.72], [0.56, 0.62], [0.6, 0.42]].forEach(([x, z], i) => kite(k, x, BEACH + 0.002, z, 0.15 + (hash(i, 3) - 0.5) * 0.35, ...paints[i % 7], 1.05));
  crowd(k, BEACH, [[-0.52, 0.51, 1, '#26313c'], [-0.3, 0.58, 0, '#26313c'], [-0.08, 0.66, 1.2, '#f47a2c'], [0.02, 0.6, 2, '#26313c'], [0.22, 0.65, 2.6, '#3cc9b7'], [0.5, 0.58, 1, '#26313c'], [0.05, 0.8, 1.5, '#e2345f'], [0.3, 0.8, 1.6, '#26313c'], [-0.66, 0.48, 0, '#ffd23f']], 1.2);
  // The windsock everyone is watching.
  k.add(cyl(1, 1, 5), '#f4efe2', xf(-0.02, BEACH + 0.09, 0.5, [0.003, 0.18, 0.003]));
  for (let i = 0; i < 4; i++) k.add(cyl(0.85, 1, 8), i % 2 ? '#ffffff' : '#f05a3c', xf(0.01 + i * 0.019, BEACH + 0.172 - i * 0.002, 0.5, [0.0125 - i * 0.0017, 0.019, 0.0125 - i * 0.0017], [0, 0, -Math.PI / 2 - 0.1]));
  // Pangas pulled up on the sand.
  for (const [x, z, ry, c] of [[0.72, 0.3, -0.5, '#2f86b8'], [0.8, 0.18, -0.4, '#e2542c'], [-0.8, 0.26, 2.2, '#3cc9b7']] as const) k.group(xf(x, BEACH + 0.012, z, 1.2, [0, ry, 0]), () => rowboat(k, '#ffffff', c));

  // --- On the water
  rider(k, v(-0.62, 0.05, 1.12), 0.18, 0.05, ['#ffd23f', '#2b78c4'], 1, 1.25);
  rider(k, v(0.3, 0.05, 1.25), 0.24, 0.05, ['#e2345f', '#ffffff'], 3.4, 1.25);
  kitesurfer(k, 1.36, 0.3, 0.2);
  const panga = Kit.model((m) => m.group(xf(0, 0.014, 0), () => { rowboat(m, '#ffffff', '#3cc9b7'); m.add(block(0.012, 0.02, 0.01, 0.002), '#3a3f48', xf(-0.055, 0.016, 0)); crowd(m, 0.012, [[-0.034, 0, 0, '#f0b02c'], [0.02, 0, 0, '#ffffff']], 0.9); }));
  bob(k, panga, -1.05, 0, 0.55, { ry: 0.8, amp: 0.004, roll: 0.03, s: 1.3, sea: true });
}

/** A cardón: the giant many-armed cactus of Baja. */
function cardon(k: Kit, x: number, y: number, z: number, h: number, i: number) {
  const g = ['#5f9a4c', '#6ba854', '#548a44'][i % 3], r = 0.0075 + h * 0.02;
  k.add(cyl(0.9, 1, 7), g, xf(x, y + h / 2, z, [r, h, r]));
  k.add(bead(), g, xf(x, y + h, z, [r * 0.92, r, r * 0.92]));
  const arms = 2 + (i % 3);
  for (let q = 0; q < arms; q++) {
    const a = i + (q / arms) * Math.PI * 2, d = r * 2.3, ah = h * (0.38 + hash(i, q) * 0.25), ay = y + h * (0.28 + hash(q, i) * 0.16);
    k.add(cyl(1, 1, 5), g, xf(x + Math.cos(a) * d * 0.5, ay, z + Math.sin(a) * d * 0.5, [r * 0.62, d, r * 0.62], [0, -a, Math.PI / 2]));
    k.add(cyl(0.9, 1, 6), g, xf(x + Math.cos(a) * d, ay + ah / 2 - r * 0.4, z + Math.sin(a) * d, [r * 0.68, ah, r * 0.68]));
    k.add(bead(), g, xf(x + Math.cos(a) * d, ay + ah - r * 0.4, z + Math.sin(a) * d, r * 0.64));
  }
}
