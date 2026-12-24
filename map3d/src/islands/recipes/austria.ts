import { C, Kit, TOP, along, awayFrom, bead, bench, block, bob, box, cableCar, cone, crowd, cupola, cyl, ellipseOutline, fir, hash, house, insideOutline, jetty, lamp, leafy, massif, outside, parasol, path, pennant, person, pinnacle, pond, puck, river, rowboat, scaleOutline, scatter, shuttle, smoke, stringLights, v, xf } from '../kit';

const RED = '#c8102e';

/**
 * Austria, Innsbruck and the Salzkammergut on one island. On the left the
 * Nordkette rises behind the painted houses on the Inn, with the cable car
 * running up it; on the right a lake under the Dachstein, wooden houses on its
 * shore, and the Sky Ladder with climbers queuing on it.
 */
export function austria(k: Kit) {
  puck(k, { radius: 0.98, top: '#86c64c' });
  const height = massif(k, {
    ridges: [
      [[-0.86, -0.3, 0.2], [-0.66, -0.5, 0.46], [-0.42, -0.58, 0.74], [-0.2, -0.62, 0.5], [0.02, -0.62, 0.36], [0.24, -0.62, 0.52], [0.46, -0.56, 0.86], [0.66, -0.46, 0.5], [0.84, -0.26, 0.22]],
      [[-0.42, -0.58, 0.74], [-0.38, -0.36, 0.42], [-0.3, -0.2, 0.16]],
      [[0.46, -0.56, 0.86], [0.5, -0.36, 0.5], [0.44, -0.22, 0.2]],
      [[0.24, -0.62, 0.52], [0.18, -0.42, 0.26]],
    ],
    bounds: [-0.98, 0.98, -0.96, 0.06], slope: 1.75, foot: 0.09, snow: 0.44, grass: 0.24, rough: [0.12, 0.06],
    rock: ['#a9a6a4', '#97959a', '#b7b1aa'], grassPaint: ['#5f9f3c', '#74b044', '#83bd4c'],
  });
  const ground = (x: number, z: number) => TOP + Math.max(0, height(x, z));

  // --- Innsbruck: the Inn, and the painted row along it
  const y = TOP + 0.012;
  const inn = [v(-0.98, y, 0.38), v(-0.62, y, 0.45), v(-0.22, y, 0.5), v(-0.05, y, 0.7), v(-0.04, y, 0.98)];
  river(k, inn, 0.13, '#5cc0b4', 0.9, '#b9ad98');
  const paints = ['#f2a7a0', '#f6cf6a', '#8fc9a8', '#f5ead2', '#e88a5c', '#9cc3e0', '#e9b7cf'];
  for (let i = 0; i < 7; i++) {
    const x = -0.82 + i * 0.099;
    const z = 0.255 + i * 0.0155;
    house(k, x, TOP, z, { w: 0.096, d: 0.1, floors: i % 3 === 1 ? 3 : 2, h: (i % 3 === 1 ? 0.14 : 0.105) + hash(i, 2) * 0.015, bays: 3, ry: -0.15, kind: i % 2 ? 'front' : 'gable', pitch: 0.75, wall: paints[i], roof: ['#a8523a', '#7c4a3a', '#b8603f'][i % 3], shutters: i % 2 ? '#4a7a5a' : undefined, boxes: i % 2 === 0, door: '#5a3a28' });
  }
  // The Golden Roof on its little square behind, and the cathedral's twin green domes.
  house(k, -0.38, TOP, 0.06, { w: 0.15, d: 0.1, floors: 3, h: 0.17, bays: 4, wall: '#f7efe0', roof: '#9a4a34', pitch: 0.7, door: '#5a3a28' });
  k.group(xf(-0.38, TOP, 0.125), () => {
    k.add(block(0.052, 0.13, 0.026, 0.002), '#efe0c0', xf(0, 0.065, 0));
    for (const q of [0.05, 0.1]) k.add(box(), C.windowBlue, xf(0, q, 0.0135, [0.038, 0.022, 0.002]), 'glass');
    k.add(box(), '#f5b921', xf(0, 0.143, 0.002, [0.066, 0.006, 0.05], [0.7, 0, 0]), 'glass');
    for (let i = 0; i < 4; i++) k.add(box(), '#c98a1e', xf(0, 0.1295 + i * 0.0095, 0.0185 - i * 0.0112, [0.066, 0.002, 0.002], [0.7, 0, 0]));
  });
  k.footprint('structure', () => {
    const [cx, cz] = [-0.64, 0.05];
    k.add(block(0.13, 0.1, 0.13, 0.003), '#f4e8cc', xf(cx, TOP + 0.05, cz - 0.02));
    cupola(k, cx, TOP + 0.1, cz - 0.03, 0.05, '#5fa58a', { drum: '#f4e8cc' });
    for (const s of [-1, 1]) {
      k.add(block(0.042, 0.19, 0.042, 0.002), '#f8eed6', xf(cx + s * 0.05, TOP + 0.095, cz + 0.05, [1, 1.25, 1]));
      for (const h of [0.07, 0.15]) k.add(box(), h > 0.1 ? '#3a2c28' : C.windowBlue, xf(cx + s * 0.05, TOP + h, cz + 0.072, [0.015, 0.03, 0.002]), h > 0.1 ? 'solid' : 'glass');
      k.add(bead(), '#5fa58a', xf(cx + s * 0.05, TOP + 0.225, cz + 0.05, [0.025, 0.028, 0.025]));
      k.add(cone(8), '#5fa58a', xf(cx + s * 0.05, TOP + 0.247, cz + 0.05, [0.01, 0.034, 0.01]));
    }
    k.add(box(), '#5a3a28', xf(cx, TOP + 0.025, cz + 0.046, [0.024, 0.05, 0.004]));
  });
  // The cable car: valley station by the square, summit station on the ridge.
  const [sx, sz] = [-0.4, -0.42];
  const sy = ground(sx, sz);
  const lowA = v(-0.2, TOP + 0.09, 0.03), topB = v(sx + 0.03, sy + 0.075, sz + 0.02);
  for (const [x, yy, z] of [[-0.2, TOP, 0.03], [sx, sy - 0.03, sz]]) k.footprint('structure', () => {
    k.add(block(0.09, 0.09, 0.07, 0.006), '#eef2f4', xf(x, yy + 0.045, z));
    k.add(box(), C.windowBlue, xf(x, yy + 0.055, z + 0.034, [0.074, 0.032, 0.006]), 'glass');
    k.add(block(0.106, 0.012, 0.09, 0.004), '#dfe8ee', xf(x, yy + 0.095, z, 1, [0.08, 0, 0.06]));
  });
  const sag = 0.03;
  const on = (t: number) => lowA.clone().lerp(topB, t).add(v(0, -Math.sin(Math.PI * t) * sag, 0));
  for (let i = 0; i < 10; i++) k.add(cyl(1, 1, 4), '#4a4f58', along(on(i / 10), on((i + 1) / 10), 0.0022));
  cableCar(k, lowA, topB, sag, RED);
  // Bridge over the Inn, and the old town's cafe tables.
  k.footprint('structure', () => k.group(xf(-0.3, TOP, 0.49, 1, [0, 0.0, 0]), () => {
    k.add(block(0.055, 0.012, 0.21, 0.002), '#8d7a66', xf(0, 0.035, 0));
    for (const s of [-1, 1]) {
      k.add(box(), '#2f7a5a', xf(s * 0.026, 0.056, 0, [0.003, 0.003, 0.21]));
      for (let i = 0; i < 9; i++) k.add(box(), '#2f7a5a', xf(s * 0.026, 0.047, -0.1 + i * 0.025, [0.0025, 0.02, 0.0025]));
    }
    for (const s of [-1, 1]) k.add(block(0.055, 0.03, 0.02, 0.002), '#b9ad98', xf(0, 0.015, s * 0.095));
  }));
  crowd(k, TOP + 0.04, [[-0.3, 0.46, 1.5, '#e2345f'], [-0.31, 0.53, -1.5, '#ffd23f']], 1.15);
  const lane = [v(-0.3, TOP + 0.006, 0.61), v(-0.34, TOP + 0.006, 0.7), v(-0.52, TOP + 0.006, 0.74), v(-0.7, TOP + 0.006, 0.62)];
  path(k, lane, 0.045, '#d3bd92', { reach: 0.02 });
  const alpine = (x: number, z: number, ry: number, w = 0.13) => {
    house(k, x, TOP, z, { w, d: 0.12, floors: 2, h: 0.1, bays: 3, ry, kind: 'front', pitch: 0.42, wall: '#a8703f', trim: '#fff4dc', roof: '#6e4a34', boxes: true, stone: false, door: '#5a3420', chimney: true });
    k.group(xf(x, TOP, z, 1, [0, ry, 0]), () => {
      k.add(block(w + 0.008, 0.045, 0.126, 0.002), '#fbf5e8', xf(0, 0.0225, 0));
      k.add(box(), '#7c4e2c', xf(0, 0.057, 0.072, [w * 0.92, 0.005, 0.02]));
      for (let i = 0; i < 9; i++) k.add(bead(), i % 2 ? '#e2345f' : '#ff7a9a', xf(-w * 0.42 + (i * w * 0.84) / 8, 0.066, 0.081, 0.0065));
      for (const s of [-1, 1]) k.add(box(), C.windowBlue, xf(s * w * 0.28, 0.025, 0.064, [0.02, 0.022, 0.003]), 'glass');
      k.add(box(), '#5a3420', xf(0, 0.019, 0.064, [0.02, 0.036, 0.003]));
    });
  };
  alpine(-0.62, 0.7 - 0.06 + 0.02, 0.25, 0.12);
  alpine(-0.44, 0.83, 0.1, 0.12);

  // --- Salzkammergut: the lake with its village on the steep shore
  const lake = scaleOutline(ellipseOutline(0.31, 0.185, 40), 1, 0.45, 0.4).map((p, i) => p.multiplyScalar(1 + Math.sin(i * 0.9) * 0.018));
  pond(k, lake, TOP, '#3fa9b8', { paint: '#cdbf9a', width: 0.045 });
  const village: [number, number, number, number, string][] = [
    [0.24, 0.11, 0.09, 0.2, '#a8703f'], [0.345, 0.085, 0.085, 0.1, '#f6e2a8'], [0.62, 0.09, 0.085, -0.1, '#f2c6b0'], [0.72, 0.14, 0.085, -0.4, '#a8703f'],
    [0.3, -0.02, 0.08, 0.1, '#f5ead2'], [0.6, -0.02, 0.08, -0.1, '#8f5f38'], [0.7, 0.02, 0.075, -0.25, '#cfe0c4'],
  ];
  village.forEach(([x, z, w, ry, wall], i) => {
    const gy = ground(x, z);
    k.add(block(w + 0.02, gy - TOP + 0.03, 0.11, 0.003), '#a39a8c', xf(x, TOP + (gy - TOP) / 2 - 0.013, z, 1, [0, ry, 0]));
    house(k, x, gy, z, { w, d: 0.09, floors: 2 + (i % 2), h: 0.1 + (i % 2) * 0.03, bays: 2, ry, kind: 'front', pitch: 0.85, wall, roof: ['#5a4238', '#7a4a38'][i % 2], boxes: true, shutters: i % 3 ? undefined : '#3f7f5a', door: '#4a3020', chimney: i % 2 === 0 });
  });
  smoke(k, v(0.33, TOP + 0.24, 0.05), { height: 0.18, size: 0.014, count: 5 });
  // The lakeside church with its needle spire.
  k.footprint('structure', () => k.group(xf(0.485, TOP, 0.1), () => {
    k.add(block(0.07, 0.07, 0.11, 0.003), '#f6f1e4', xf(0, 0.035, -0.03));
    for (const s of [-1, 1]) k.add(block(0.052, 0.006, 0.12, 0.002), '#5a4a48', xf(s * 0.02, 0.09, -0.03, 1, [0, 0, -s * 0.86]));
    k.add(block(0.04, 0.14, 0.04, 0.002), '#fbf7ec', xf(0, 0.07, 0.036));
    for (const s of [-1, 1]) k.add(box(), '#3a2c28', xf(s * 0.008, 0.118, 0.057, [0.007, 0.02, 0.002]));
    k.add(cyl(1, 1, 12), '#fffaf0', xf(0, 0.09, 0.057, [0.011, 0.003, 0.011], [Math.PI / 2, 0, 0]));
    k.add(box(), '#2a2420', xf(0, 0.093, 0.0592, [0.0016, 0.009, 0.001]));
    k.add(cone(4), '#4f5a55', xf(0, 0.14, 0.036, [0.031, 0.045, 0.031], [0, Math.PI / 4, 0]));
    k.add(cone(8), '#4f5a55', xf(0, 0.16, 0.036, [0.012, 0.12, 0.012]));
    k.add(box(), '#5a3420', xf(0, 0.018, 0.057, [0.014, 0.034, 0.002]));
  }));
  jetty(k, (x, z) => insideOutline(lake, x, z), v(0.42, TOP + 0.022, 0.66), v(0.43, TOP + 0.022, 0.44), 0.1, { width: 0.045, floor: TOP - 0.03 });
  bob(k, Kit.model((m) => rowboat(m, '#c8102e')), 0.5, TOP + 0.016, 0.5, { ry: 1.3, amp: 0.002, roll: 0.03 });
  bob(k, Kit.model((m) => rowboat(m, '#8a5a36')), 0.36, TOP + 0.016, 0.47, { ry: 1.8, amp: 0.002, roll: 0.03 });
  const ferry = Kit.model((m) => {
    m.group(xf(0, 0, 0, 1.15), () => rowboat(m, '#fffaf0'));
    m.add(block(0.055, 0.02, 0.026, 0.002), '#cfe4ee', xf(-0.004, 0.03, 0), 'glass');
    m.add(block(0.07, 0.004, 0.034, 0.002), RED, xf(-0.004, 0.042, 0));
  });
  shuttle(k, [v(0.2, TOP + 0.016, 0.38), v(0.45, TOP + 0.016, 0.32), v(0.7, TOP + 0.016, 0.38)], ferry, { from: 0.1, to: 0.9, speed: 0.035, y: TOP + 0.016 });
  // Swans.
  for (const [x, z, ry] of [[0.6, 0.46, 0.4], [0.64, 0.44, 0.9]]) k.group(xf(x, TOP + 0.013, z, 1, [0, ry, 0]), () => {
    k.add(bead(), '#ffffff', xf(0, 0.004, 0, [0.012, 0.007, 0.008]));
    k.add(cyl(1, 1, 5), '#ffffff', xf(0.011, 0.014, 0, [0.002, 0.018, 0.002], [0, 0, -0.2]));
    k.add(bead(), '#ffffff', xf(0.0145, 0.0235, 0, 0.0035));
  });

  // --- The Sky Ladder, from a crag up to the ridge, with the queue on it
  const lx0 = 0.19, lx1 = 0.4, lz = -0.34;
  pinnacle(k, lx0 - 0.03, ground(lx0 - 0.03, lz) - 0.05, lz, 0.075, 0.27, '#a39f9c');
  const la = v(lx0 - 0.01, ground(lx0 - 0.03, lz) + 0.2, lz), lb = v(lx1 + 0.03, Math.max(ground(lx1 + 0.03, lz) + 0.02, ground(lx0, lz) + 0.36), lz);
  for (const s of [-1, 1]) k.add(cyl(1, 1, 4), '#d8433a', along(la.clone().add(v(0, 0, s * 0.011)), lb.clone().add(v(0, 0, s * 0.011)), 0.002));
  for (let i = 0; i <= 22; i++) { const p = la.clone().lerp(lb, i / 22); k.add(box(), '#eef0f2', xf(p.x, p.y, p.z, [0.0025, 0.0025, 0.024])); }
  for (let i = 0; i < 5; i++) {
    const p = la.clone().lerp(lb, 0.1 + i * 0.19);
    k.group(xf(p.x, p.y, p.z, 1, [0, 0, -0.45]), () => person(k, { jacket: ['#ffd23f', '#e2345f', '#2b78c4', '#f47a2c', '#3cc9b7'][i], hat: ['#ffffff', '#f47a2c', '#ffd23f'][i % 3], pack: 'pack' }));
  }

  // --- Alpine meadow in front: hikers with full packs, cows, flags
  const trail = [v(0.08, TOP + 0.006, 0.93), v(0.1, TOP + 0.006, 0.66), v(0.08, TOP + 0.006, 0.4), v(-0.02, TOP + 0.006, 0.2), v(0.06, TOP + 0.006, 0.02)];
  path(k, trail, 0.045, '#d3bd92');
  [[0.1, 0.62, 1.57, '#f47a2c'], [0.09, 0.54, 1.6, '#2b78c4']].forEach(([x, z, ry, j], i) =>
    k.group(xf(x as number, TOP + 0.006, z as number, 1.5, [0, ry as number, 0]), () => person(k, { jacket: j as string, pack: 'big', packPaint: i ? '#3f8f4a' : '#c8102e', pole: true })));
  const cow = (x: number, z: number, ry: number, c: string) => k.group(xf(x, TOP, z, 1.1, [0, ry, 0]), () => {
    k.add(block(0.05, 0.024, 0.022, 0.006), c, xf(0, 0.028, 0));
    k.add(block(0.018, 0.016, 0.014, 0.003), c, xf(0.033, 0.036, 0));
    k.add(box(), '#f3e4d6', xf(0.043, 0.033, 0, [0.004, 0.009, 0.012]));
    k.add(bead(), '#e8b83a', xf(0.028, 0.021, 0, 0.004));
    for (const a of [-1, 1]) {
      k.add(box(), '#f3ead0', xf(0.031, 0.047, a * 0.008, [0.003, 0.008, 0.002], [a * 0.5, 0, 0]));
      for (const b of [-1, 1]) k.add(box(), c, xf(b * 0.018, 0.009, a * 0.007, [0.005, 0.018, 0.005]));
    }
  });
  cow(0.26, 0.76, 0.5, '#9a6a44'); cow(0.36, 0.83, 2.7, '#b98a62'); cow(0.2, 0.86, -0.4, '#8a5a3a'); cow(-0.2, 0.84, 0.2, '#a8764c');
  // A hut terrace by the trail.
  alpine(0.6, 0.72, -0.35, 0.14);
  for (const [x, z, c] of [[0.47, 0.75, RED], [0.52, 0.82, '#ffffff'], [-0.18, 0.21, RED], [-0.12, 0.27, '#f0b02c']] as const) parasol(k, x, TOP, z, c, 1);
  crowd(k, TOP, [[0.45, 0.8, 1, '#3cc9b7'], [0.56, 0.84, 2, '#ffd23f'], [-0.16, 0.26, 0, '#2b78c4'], [-0.36, 0.22, 1.6, '#ffffff'], [-0.3, 0.2, 2.5, '#e2345f'], [0.02, 0.3, -1, '#8a4fc0']], 1.2);
  pennant(k, 0.02, TOP, 0.12, [RED, '#ffffff', RED], 0.18, 0.075, true);
  pennant(k, 0.7, TOP, 0.77, [RED, '#ffffff', RED], 0.14, 0.055, true);
  for (const [x, z] of [[-0.02, 0.52], [0.04, 0.82], [0.14, 0.44], [-0.1, 0.38]]) lamp(k, x, TOP, z, 0.085);
  stringLights(k, v(-0.45, TOP + 0.13, 0.17), v(-0.2, TOP + 0.1, 0.08), { n: 10 });
  bench(k, 0.32, TOP, 0.66, 0.2);

  // Forest up the skirts of both ranges, and round the shore.
  scatter(k, 330, [-0.92, 0.92, -0.62, 0.1], (x, z, i) => fir(k, x, ground(x, z) - 0.012, z, 0.075 + hash(i, 8) * 0.05, i), { gap: 0.042, clear: 0.015, keep: (x, z) => height(x, z) < 0.24 && height(x, z) > 0.012 && !(Math.abs(x + 0.28) < 0.05 && z > -0.3) });
  const clear = [awayFrom(trail, 0.06), awayFrom(inn, 0.11), awayFrom(lane, 0.055), outside(lake, 0.05)];
  scatter(k, 240, [-0.92, 0.92, -0.16, 0.92], (x, z, i) => (i % 3 ? fir(k, x, TOP, z, 0.08 + hash(i, 4) * 0.04, i) : leafy(k, x, TOP, z, 0.085, i)), { seed: 5, gap: 0.05, clump: 0.3, clear: 0.02, keep: (x, z) => clear.every((f) => f(x, z)) && !(x > 0.14 && x < 0.56 && z > 0.6 && z < 0.9) && height(x, z) < 0.01 });
}
