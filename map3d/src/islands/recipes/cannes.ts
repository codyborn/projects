import { Vector3 } from 'three';
import { C, Kit, awayFrom, bead, bench, blobOutline, block, bob, box, car, coastAt, cone, crowd, cupola, cyl, fanPalm, hash, house, lamp, leafy, lobe, traffic, parasol, path, pennant, person, plateau, puck, road, rowboat, scaleOutline, scatter, slab, step, stonePine, towerBlock, v, xf, yacht } from '../kit';

/**
 * Cannes: festival night on the Croisette. Le Suquet's clock tower over its
 * lanes, the red carpet up the steps of the Palais, the grand hotel with its
 * twin domes, beach clubs and jetties, and yachts at anchor.
 */
export function cannes(k: Kit) {
  const BEACH = 0.16, HIGH = 0.35;
  puck(k, { radius: 0.97, top: '#f8e3b4', side: '#e4c284', sideDark: C.sandDark, topY: BEACH });
  const shore = k.shore!;
  const land = scaleOutline(blobOutline(k.rand, 0.83, 0.05, 56, [1.08, 0.78]), 1, 0, -0.27);
  plateau(k, land, BEACH - 0.02, HIGH, '#8cc653', '#dcc08c');
  k.shore = land;
  const at = (x: number, z: number, y = 0.0065) => v(x, HIGH + y, z);
  const zc = (x: number) => 0.13 - x * x * 0.24;
  const croisette = Array.from({ length: 11 }, (_, i) => at(-0.75 + i * 0.15, zc(-0.75 + i * 0.15)));
  const rear = [at(-0.12, 0.12), at(-0.2, -0.2), at(-0.18, -0.52), at(0.15, -0.6), at(0.55, -0.56), at(0.76, -0.47)];
  road(k, rear, 0.06, { dash: null, fit: false });
  road(k, croisette, 0.1);

  // --- Le Suquet, on its own stepped hill
  step(k, lobe(k, -0.55, -0.34, 0.32, 0.31, 1), HIGH - 0.02, HIGH + 0.07, '#d8c79a', '#d9b27c', true);
  step(k, lobe(k, -0.56, -0.43, 0.23, 0.21, 2), HIGH + 0.05, HIGH + 0.145, '#dccb9f', '#d0a872', true);
  const walls = ['#f8dfa8', '#f3c08e', '#fdf0d0', '#f0a98a', '#eecb84'], roofs = ['#cc6238', '#bd5530', '#d87546'], sh = ['#7fa8b8', '#6f9a7a', '#a8bfc8'];
  const homes: [number, number, number, number, number][] = [
    [-0.77, -0.24, 0.07, 2, 0.5], [-0.66, -0.15, 0.07, 3, 0.25], [-0.53, -0.115, 0.07, 2, 0.05], [-0.4, -0.15, 0.07, 3, -0.2], [-0.315, -0.25, 0.07, 2, -0.5],
    [-0.7, -0.38, 0.145, 2, 0.3], [-0.6, -0.31, 0.145, 2, 0.1], [-0.45, -0.32, 0.145, 2, -0.15], [-0.7, -0.52, 0.145, 2, 0.3],
    [-0.62, 0.0, 0, 2, 0.25], [-0.47, 0.03, 0, 3, 0.15], [-0.76, -0.07, 0, 3, 0.35], [-0.33, 0.04, 0, 2, 0.05],
  ];
  homes.forEach(([x, z, up, floors, ry], i) => house(k, x, HIGH + up - 0.003, z, { w: 0.105, d: 0.08, floors, ry, h: floors * 0.047 + 0.01, kind: i % 4 === 2 ? 'front' : 'gable', pitch: 0.38, wall: walls[i % 5], roof: roofs[i % 3], shutters: sh[i % 3], boxes: i % 2 === 1, shop: up === 0, awning: up === 0 ? ['#e2542c', '#2f86b8', '#3ca06a'][i % 3] : undefined }));
  // The church and the square clock tower.
  k.footprint('structure', () => k.group(xf(-0.53, HIGH + 0.142, -0.46), () => {
    const st = '#e6c48c';
    k.add(block(0.15, 0.085, 0.075, 0.003), st, xf(0.02, 0.042, -0.02));
    for (const s of [-1, 1]) k.add(block(0.16, 0.007, 0.05, 0.002), '#c65c34', xf(0.02, 0.095, -0.02 + s * 0.021, 1, [s * 0.45, 0, 0]));
    for (let i = 0; i < 4; i++) k.add(box(), C.windowBlue, xf(0.0 + i * 0.028, 0.048, 0.018, [0.01, 0.034, 0.003]), 'glass');
    k.add(block(0.062, 0.27, 0.062, 0.003), '#eccf9c', xf(-0.085, 0.135, 0.012));
    for (const y of [0.09, 0.175, 0.262]) k.add(block(0.069, 0.007, 0.069, 0.002), '#f7e6c0', xf(-0.085, y, 0.012));
    for (const [ry, dx, dz] of [[0, 0, 0.032], [Math.PI / 2, 0.032, 0], [-Math.PI / 2, -0.032, 0]]) k.group(xf(-0.085 + dx, 0, 0.012 + dz, 1, [0, ry, 0]), () => {
      k.add(cyl(1, 1, 16), '#9a6a34', xf(0, 0.205, 0, [0.0225, 0.003, 0.0225], [Math.PI / 2, 0, 0]));
      k.add(cyl(1, 1, 16), '#fff6dc', xf(0, 0.205, 0.001, [0.019, 0.004, 0.019], [Math.PI / 2, 0, 0]), 'glass');
      k.add(box(), '#3a2c28', xf(0, 0.211, 0.004, [0.002, 0.013, 0.001]));
      k.add(box(), '#3a2c28', xf(0.005, 0.205, 0.004, [0.011, 0.002, 0.001]));
      k.add(box(), '#5a4638', xf(0, 0.245, 0, [0.014, 0.022, 0.003]));
      k.add(box(), '#5a4638', xf(0, 0.13, 0, [0.009, 0.026, 0.003]));
    });
    for (const a of [-1, 1]) for (const b of [-1, 1]) k.add(box(), '#f7e6c0', xf(-0.085 + a * 0.027, 0.272, 0.012 + b * 0.027, [0.012, 0.014, 0.012]));
    pennant(k, -0.085, 0.265, 0.012, ['#2b5fb4', '#ffffff', '#e0302c'], 0.09, 0.045);
  }));

  // --- The grand hotel
  k.footprint('structure', () => k.group(xf(0.5, HIGH, -0.17, 1, [0, -0.2, 0]), () => {
    const w = 0.4, d = 0.12, h = 0.24, white = '#fffaf0';
    k.add(block(w, h, d, 0.004), white, xf(0, h / 2, 0));
    for (let f = 0; f < 5; f++) {
      const y = f * 0.046 + 0.028;
      for (const s of [-1, 1]) for (let i = 0; i < 13; i++) k.add(box(), f === 0 ? '#ffe9b8' : '#8fb6cc', xf(-w / 2 + 0.032 + i * 0.028, y, (s * d) / 2, [0.0125, 0.027, 0.004]), 'glass');
      if (f) {
        k.add(box(), '#efe0bc', xf(0, y - 0.018, d / 2 + 0.005, [w * 0.93, 0.004, 0.012]));
        for (let i = 0; i < 13; i += 2) k.add(box(), '#5f7f90', xf(-w / 2 + 0.032 + i * 0.028, y - 0.011, d / 2 + 0.01, [0.02, 0.009, 0.0015]));
      }
      for (const s of [-1, 1]) for (const q of [-0.03, 0, 0.03]) k.add(box(), '#8fb6cc', xf((s * w) / 2, y, q, [0.004, 0.027, 0.012]), 'glass');
    }
    // Slate mansard, then the domed corner towers.
    k.add(cyl(0.9, 1, 4), '#7d8c98', xf(0, h + 0.016, 0, [w * 0.69, 0.032, d * 0.7], [0, 0, 0]).multiply(xf(0, 0, 0, 1, [0, Math.PI / 4, 0])));
    for (const s of [-1, 1]) {
      k.add(cyl(1, 1, 16), white, xf(s * w * 0.5, h / 2 + 0.01, d / 2 - 0.012, [0.036, h + 0.02, 0.036]));
      for (let f = 0; f < 5; f++) for (let q = 0; q < 5; q++) {
        const a = Math.PI / 2 + (q - 2) * 0.62 - s * 0.3;
        k.add(box(), '#8fb6cc', xf(s * w * 0.5 + Math.cos(a) * 0.036, f * 0.046 + 0.028, d / 2 - 0.012 + Math.sin(a) * 0.036, [0.003, 0.027, 0.0105], [0, -a, 0]), 'glass');
      }
      cupola(k, s * w * 0.5, h + 0.02, d / 2 - 0.012, 0.034, '#6f7f8c', { drum: white, tall: 1.35 });
    }
    k.add(block(0.09, 0.03, 0.03, 0.002), white, xf(0, h + 0.03, d / 2 - 0.02));
    for (let i = 0; i < 7; i++) k.add(bead(), '#ffcf5a', xf(-0.034 + i * 0.0113, h + 0.032, d / 2 - 0.0035, 0.0042), 'glass');
    // Terrace, awning, flags.
    k.add(block(w * 1.02, 0.012, 0.07, 0.002), '#efe3c8', xf(0, 0.006, d / 2 + 0.035));
    for (let i = 0; i < 9; i++) k.add(box(), i % 2 ? '#ffffff' : '#2f86b8', xf(-0.04 + i * 0.01, 0.052, d / 2 + 0.03, [0.01, 0.004, 0.05], [0.3, 0, 0]));
    for (const x of [-0.15, -0.1, 0.1, 0.15]) parasol(k, x, 0.012, d / 2 + 0.045, '#ffffff', 0.85);
    ['#2b5fb4', '#ffffff', '#e0302c', '#ffd23f'].forEach((c, i) => pennant(k, -0.135 + i * 0.09, h + 0.03, 0, i % 2 ? [c] : ['#2b5fb4', '#ffffff', '#e0302c'], 0.06, 0.03));
  }));

  // --- The Palais and its steps
  k.add(block(0.4, 0.008, 0.3, 0.003), '#e9dcc4', xf(0.09, HIGH + 0.001, -0.17, 1, [0, 0.04, 0]));
  k.footprint('structure', () => k.group(xf(0.09, HIGH, -0.24, 1, [0, 0.04, 0]), () => {
    const cream = '#f4ead8', glass = '#7fb6cc';
    k.add(block(0.32, 0.1, 0.2, 0.004), cream, xf(0, 0.05, -0.04));
    k.add(block(0.27, 0.07, 0.17, 0.004), cream, xf(0, 0.135, -0.05));
    k.add(block(0.18, 0.05, 0.12, 0.004), '#e8dcc4', xf(0.01, 0.195, -0.07));
    k.add(box(), glass, xf(0, 0.065, 0.0605, [0.3, 0.052, 0.003]), 'glass');
    k.add(box(), glass, xf(0, 0.138, 0.0355, [0.25, 0.042, 0.003]), 'glass');
    for (let i = 0; i < 12; i++) k.add(box(), cream, xf(-0.148 + i * 0.027, 0.065, 0.062, [0.003, 0.054, 0.003]));
    for (const s of [-1, 1]) for (const q of [0.05, 0.135]) k.add(box(), glass, xf(s * (q < 0.1 ? 0.16 : 0.135), q, -0.04, [0.003, 0.036, 0.14]), 'glass');
    // Steps, with the carpet running down them and out to the kerb.
    for (let i = 0; i < 10; i++) {
      k.add(box(), '#e9dfcb', xf(0, 0.048 - i * 0.005, 0.066 + i * 0.0095, [0.16, 0.096 - i * 0.01, 0.0098]));
      k.add(box(), '#d3202e', xf(0, 0.0968 - i * 0.01, 0.066 + i * 0.0095, [0.088, 0.0022, 0.0099]));
      k.add(box(), '#b81826', xf(0, 0.092 - i * 0.01, 0.0712 + i * 0.0095, [0.088, 0.0095, 0.0008]));
    }
    k.add(box(), '#d3202e', xf(0, 0.0075, 0.21, [0.088, 0.004, 0.115]));
    for (const s of [-1, 1]) for (let i = 0; i < 6; i++) {
      k.add(cyl(1, 1, 6), '#e8b83a', xf(s * 0.05, 0.02, 0.165 + i * 0.02, [0.0016, 0.026, 0.0016]));
      if (i < 5) k.add(box(), '#7a1420', xf(s * 0.05, 0.028, 0.175 + i * 0.02, [0.0018, 0.002, 0.018]));
    }
    // The festival banner with its palm, lit after dark.
    k.add(block(0.17, 0.06, 0.006, 0.002), '#1f3f6c', xf(0, 0.14, 0.041));
    k.add(cyl(1, 1, 5), '#ffd75a', xf(0, 0.132, 0.0455, [0.0016, 0.034, 0.0016]), 'glass');
    for (let i = 0; i < 7; i++) k.add(bead(), '#ffd75a', xf(Math.sin((i - 3) * 0.5) * 0.013, 0.149 + Math.cos((i - 3) * 0.5) * 0.009, 0.0455, [0.0024, 0.011, 0.0012], [0, 0, -(i - 3) * 0.5]), 'glass');
    for (const s of [-1, 1]) for (let i = 0; i < 4; i++) k.add(box(), '#fff6dc', xf(s * (0.03 + i * 0.012), 0.14, 0.0455, [0.0075, 0.004, 0.001]), 'glass');
    // Stars going up, photographers either side.
    const gowns = ['#ffd23f', '#26262b', '#3cc9b7', '#26262b'];
    gowns.forEach((c, i) => k.group(xf((i % 2 ? 1 : -1) * 0.014, i < 2 ? 0.048 : 0.01, i < 2 ? 0.112 : 0.215, 1.2, [0, 1.9, 0]), () => {
      if (i % 2 === 0) k.add(cone(9), c, xf(0, 0, 0, [0.0125, 0.03, 0.0125]));
      person(k, { jacket: c, legs: '#26262b', hat: i % 2 ? '#2a2018' : '#d8a45a' });
    }));
    for (const s of [-1, 1]) for (let i = 0; i < 6; i++) k.group(xf(s * (0.066 + (i % 2) * 0.013), 0.004, 0.16 + i * 0.02, 1.15, [0, s > 0 ? Math.PI : 0, 0]), () => {
      person(k, { jacket: ['#3a4152', '#26262b', '#5a4a3c'][i % 3], hat: '#2a2018' });
      k.add(box(), '#17181c', xf(0.012, 0.037, 0, [0.008, 0.007, 0.01]));
      if (i % 3 === 0) k.add(bead(), '#ffffff', xf(0.018, 0.041, 0, 0.0035), 'glass');
    });
  }));
  // Searchlights either side, sweeping only by eye: two bright drums on stands.
  for (const x of [-0.1, 0.28]) k.group(xf(x, HIGH, -0.12), () => {
    k.add(cyl(1, 1, 6), '#3a3f48', xf(0, 0.012, 0, [0.005, 0.024, 0.005]));
    k.add(cyl(1, 1, 10), '#3a3f48', xf(0, 0.032, 0, [0.013, 0.022, 0.013], [-0.5, 0, 0]));
    k.add(cyl(1, 1, 10), '#fff6dc', xf(0, 0.0425, -0.0055, [0.0115, 0.003, 0.0115], [-0.5, 0, 0]), 'glass');
  });

  // --- Behind: apartment blocks in the pines
  for (const [x, z, w, h, c, b] of [[0.02, -0.72, 0.15, 0.2, '#fbf3e2', '#ffffff'], [0.24, -0.76, 0.14, 0.26, '#f6e2c4', '#ffffff'], [0.46, -0.7, 0.15, 0.19, '#ffffff', '#efe0bc'], [0.64, -0.6, 0.12, 0.23, '#fbeedd', '#ffffff'], [0.36, -0.45, 0.13, 0.17, '#f8e6cc', '#ffffff'], [0.72, -0.36, 0.11, 0.17, '#ffffff', '#efe0bc']] as const) towerBlock(k, x, HIGH, z, { w, d: 0.09, h, skin: 'bands', wall: c, glass: '#7fa8bc', balconies: b, top: 'garden', ry: -x * 0.2 });

  path(k, Array.from({ length: 9 }, (_, i) => at(-0.56 + i * 0.14, zc(-0.56 + i * 0.14) + 0.165 - Math.abs(i - 4) * 0.012)), 0.045, '#ecd9b4', { fit: false });
  // --- The Croisette: palms down both sides, open-topped cars
  for (let i = 0; i < 17; i++) {
    const x = -0.76 + i * 0.095;
    if (Math.abs(x - 0.09) > 0.09) fanPalm(k, x, HIGH, zc(x) + 0.072, 0.19 + hash(i, 3) * 0.06, i);
    if (Math.abs(x - 0.09) > 0.1 && x > -0.25 && i % 2) fanPalm(k, x + 0.03, HIGH, zc(x) - 0.068, 0.17 + hash(i, 4) * 0.05, i + 3);
    if (i % 4 === 1) lamp(k, x + 0.045, HIGH, zc(x) + 0.066, 0.09, '#2f4f6a');
    if (i % 4 === 3) bench(k, x + 0.045, HIGH, zc(x) + 0.1, 0, '#2f86b8');
  }
  for (let i = 0; i < 24; i++) k.add(bead(), ['#e2345f', '#ffd23f', '#ff7aa8'][i % 3], xf(-0.66 + i * 0.056, HIGH + 0.006, zc(-0.66 + i * 0.056) + 0.128, [0.017, 0.009, 0.01]));
  const lane = (o: number) => croisette.map((p) => p.clone().add(new Vector3(0, 0.002, o)));
  traffic(k, Kit.model((m) => car(m, '#17181c')), lane(0.024), { speed: 0.06 });
  traffic(k, Kit.model((m) => car(m, '#d8342c', { kind: 'sport' })), lane(-0.022).reverse(), { speed: 0.1 });
  k.group(xf(0.2, HIGH + 0.007, zc(0.2) - 0.03, 1, [0, 0.06, 0]), () => car(k, '#17181c'));
  crowd(k, HIGH, [[-0.5, zc(-0.5) + 0.09, 0, '#ffffff'], [-0.2, zc(-0.2) + 0.1, 3, '#e2345f'], [-0.17, zc(-0.17) + 0.1, 3, '#2b78c4'], [0.34, zc(0.34) + 0.1, 0, '#ffd23f'], [0.58, zc(0.58) + 0.09, 0, '#3cc9b7'], [-0.39, 0.1, 1, '#f47a2c'], [0.3, 0.02, 1, '#ffffff']], 1.2);
  scatter(k, 260, [-0.9, 0.9, -0.92, 0.0], (x, z, i) => (i % 3 ? leafy(k, x, HIGH, z, 0.075 + hash(i, 5) * 0.025, i) : stonePine(k, x, HIGH, z, 0.13)), { gap: 0.066, clear: 0.014, coast: 0.05, keep: (x, z) => awayFrom(rear, 0.05)(x, z) && z < zc(x) - 0.1 && !(x < -0.2 && Math.hypot((x + 0.55) / 0.36, (z + 0.34) / 0.35) < 1) });
  k.shore = shore;

  // --- Beach clubs and their jetties
  k.add(slab(scaleOutline(shore, 0.985), BEACH - 0.02, BEACH + 0.001, 0.002), '#ead09a');
  k.add(slab(scaleOutline(shore, 0.92), BEACH - 0.02, BEACH + 0.0025, 0.002), '#fbeac4');
  const clubs = ['#2f86b8', '#e2542c', '#f0b02c', '#3ca06a'];
  clubs.forEach((c, q) => {
    const cx = -0.48 + q * 0.32;
    k.add(block(0.24, 0.008, 0.075, 0.002), '#d9b484', xf(cx, BEACH + 0.004, 0.47 - Math.abs(cx) * 0.1));
    k.footprint('structure', () => k.group(xf(cx, BEACH + 0.008, 0.46 - Math.abs(cx) * 0.1), () => {
      k.add(block(0.09, 0.036, 0.04, 0.002), '#fffaf0', xf(0, 0.018, 0));
      for (let i = 0; i < 8; i++) k.add(box(), i % 2 ? '#ffffff' : c, xf(-0.042 + i * 0.012, 0.041, 0.008, [0.012, 0.003, 0.066], [0.14, 0, 0]));
      k.add(box(), '#ffe9b8', xf(0, 0.022, 0.0205, [0.07, 0.014, 0.002]), 'glass');
    }));
    for (let r = 0; r < 3; r++) for (let i = 0; i < 4; i++) {
      const x = cx - 0.099 + i * 0.066, z = 0.57 + r * 0.082 - Math.abs(cx) * 0.18;
      if (Math.hypot(x, z) > 0.8 || (Math.abs(x - 0.0) < 0.035 && r > 0)) continue;
      k.group(xf(x, BEACH, z), () => {
        k.add(cyl(1, 1, 4), '#f4ead6', xf(0, 0.03, 0, [0.002, 0.06, 0.002]));
        k.add(cyl(0.06, 1, 8), (i + r) % 2 ? '#ffffff' : c, xf(0, 0.06, 0, [0.028, 0.014, 0.028]));
        for (const s of [-1, 1]) k.add(box(), '#ffffff', xf(s * 0.014, 0.006, 0.012, [0.0125, 0.005, 0.036]));
      });
    }
  });
  k.footprint('structure', () => {
    for (let i = 0; i < 22; i++) k.add(box(), ['#c49767', '#b98a5a', '#d2a878'][i % 3], xf(0, BEACH + 0.014, 0.64 + i * 0.022, [0.06, 0.009, 0.02]));
    for (let i = 0; i < 6; i++) for (const s of [-1, 1]) k.add(cyl(1, 1, 5), '#7a5638', xf(s * 0.026, 0.06, 0.65 + i * 0.09, [0.005, 0.24, 0.005]));
    k.add(block(0.16, 0.009, 0.08, 0.002), '#c49767', xf(0, BEACH + 0.0145, 1.12));
    for (const s of [-1, 1]) for (const z of [1.09, 1.15]) k.add(cyl(1, 1, 5), '#7a5638', xf(s * 0.07, 0.06, z, [0.005, 0.24, 0.005]));
  });
  for (const s of [-1, 1]) parasol(k, s * 0.045, BEACH + 0.019, 1.12, '#ffffff', 1);
  crowd(k, BEACH + 0.019, [[0.0, 0.95, 1.5, '#ffffff'], [0.01, 1.02, -1.5, '#e2345f']], 1.2);
  crowd(k, BEACH, [[-0.62, 0.6, 1, '#f1c29a'], [-0.3, 0.78, 2, '#3cc9b7'], [0.24, 0.8, 1, '#ff7aa8'], [0.48, 0.7, 1.4, '#ffd23f'], [0.1, 0.86, 2, '#f1c29a']], 1.2);
  for (const [x, a] of [[-0.42, 1], [0.24, 2]]) for (let i = 0; i < 8; i++) k.add(block(0.06, 0.012, 0.028, 0.002), a > 1 ? '#efe3c8' : '#e9dcc0', xf(x, HIGH - 0.012 - i * 0.022, coastAt(land, Math.atan2(0.3, x)).y - 0.02 + i * 0.022));

  bob(k, Kit.model((m) => m.group(xf(0, 0.01, 0), () => yacht(m))), 0.78, 0, 0.98, { ry: -0.35, amp: 0.004, roll: 0.02, s: 1.15, sea: true });
  bob(k, Kit.model((m) => m.group(xf(0, 0.01, 0), () => yacht(m))), -0.82, 0, 0.9, { ry: 0.5, amp: 0.004, roll: 0.02, s: 0.7, sea: true });
  bob(k, Kit.model((m) => m.group(xf(0, 0.012, 0), () => { rowboat(m, '#d8342c'); crowd(m, 0.012, [[-0.02, 0, 0, '#ffffff']], 0.9); })), 0.26, 0, 1.16, { ry: 0.2, amp: 0.003, roll: 0.03, s: 1.1, sea: true });
}

