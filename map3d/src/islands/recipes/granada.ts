import { Vector2 } from 'three';
import { C, Kit, TEX, TOP, arcade, archBridge, bead, bench, block, box, climbingWall, crowd, cyl, fountain, hash, hipRoof, house, lamp, leafy, lobe, massif, mover, car, parapet, parasol, path, paving, person, puck, rectOutline, river, rockGeo, scatter, shoreDistance, slab, slimCypress, step, stringLights, v, xf, awayFrom, type Paint } from '../kit';

const RED = '#d99a62';
const TILE = '#b8583a';

/**
 * Granada: the Alhambra's red walls on their wooded hill with the snow of the
 * Sierra Nevada behind, the white Albaicín stepping down to the Darro, and a
 * climbing wall in the square.
 */
export function granada(k: Kit) {
  puck(k, { radius: 0.97, top: '#a3c75a', side: C.ochre, sideDark: C.sandDark });
  const y = TOP;

  // --- Sierra Nevada
  massif(k, {
    ridges: [[[-0.66, -0.6, 0.2], [-0.4, -0.72, 0.42], [-0.12, -0.74, 0.5], [0.14, -0.72, 0.58], [0.4, -0.68, 0.42], [0.64, -0.56, 0.22]]],
    bounds: [-0.95, 0.95, -0.98, -0.2], slope: 1.75, snow: 0.27, grass: 0.1, foot: 0.08, rough: [0.12, 0.05], cell: 0.034,
    rock: ['#a48a74', '#94796a', '#b39a82'], grassPaint: ['#8fb552', '#7fa84a', '#9cbc5c'],
  });

  // --- The Sabika hill in two steps, with woods on its flank
  const low = lobe(k, -0.02, -0.26, 0.72, 0.34, 1.1, 60);
  const top = lobe(k, 0.0, -0.31, 0.62, 0.25, 2.4, 60);
  const MID = y + 0.075, H = y + 0.15;
  step(k, low, y, MID, '#7fae49', '#b98a5c', true);
  step(k, top, MID, H, '#c9b27a', '#b07c4e', true);
  for (let i = 0; i < 44; i++) {
    const a = Math.PI * (0.02 + (i / 43) * 0.96);
    const p = v(Math.cos(a) * 0.69, 0, -0.26 + Math.sin(a) * 0.325);
    const s = 0.022 + hash(i, 1) * 0.018;
    if (Math.abs(p.x - 0.28) < 0.06) continue;
    k.textured(TEX.rock, () => k.add(rockGeo(), i % 2 ? '#c4915f' : '#b27f50', xf(p.x, y + 0.02 + hash(i, 2) * 0.025, p.z, [s, s * 1.3, s], [0, i, 0])));
  }

  // --- The fortress: a curtain wall with square towers
  const rim = [[-0.57, -0.33], [-0.5, -0.2], [-0.3, -0.115], [0, -0.09], [0.2, -0.1]].map(([x, z]) => v(x, H, z));
  k.footprint('structure', () => parapet(k, rim, 0.05, 0.022, RED, true));
  keep(k, -0.55, H, -0.31, 0.07, 0.17);
  keep(k, -0.47, H, -0.18, 0.055, 0.12);
  keep(k, -0.42, H, -0.33, 0.09, 0.27, true); // the Vela, flag flying
  keep(k, -0.3, H, -0.1, 0.05, 0.11);
  keep(k, 0.21, H, -0.1, 0.05, 0.12);
  // Comares: the great square tower, with its hall and pool court.
  keep(k, -0.05, H, -0.4, 0.12, 0.27);
  k.footprint('structure', () => {
    paving(k, rectOutline(-0.05, -0.245, 0.17, 0.2), H, '#efe3c6');
    k.add(box(), C.pool, xf(-0.05, H + 0.0085, -0.245, [0.04, 0.002, 0.14]), 'water');
    for (const s of [-1, 1]) k.add(box(), '#3f8a3a', xf(-0.05 + s * 0.031, H + 0.012, -0.245, [0.01, 0.013, 0.14]));
    wing(k, -0.155, -0.24, 0.05, 0.22, 0.065);
    wing(k, 0.055, -0.24, 0.05, 0.22, 0.065);
    arcade(k, -0.05, H, -0.332, { w: 0.16, h: 0.068, d: 0.02, n: 7, wall: '#f3e0b8', dark: '#6b4a34' });
    arcade(k, -0.05, H, -0.148, { w: 0.16, h: 0.04, d: 0.016, n: 5, wall: '#f3e0b8', dark: '#6b4a34' });
  });
  // The Court of the Lions, open to the sky.
  k.footprint('structure', () => {
    paving(k, rectOutline(0.17, -0.27, 0.17, 0.17), H, '#f3ead2');
    arcade(k, 0.17, H, -0.35, { w: 0.18, h: 0.058, d: 0.02, n: 8, wall: '#f6e6c2', dark: '#7a563c' });
    for (const s of [-1, 1]) arcade(k, 0.17 + s * 0.085, H, -0.268, { w: 0.15, h: 0.055, d: 0.018, n: 7, ry: -s * Math.PI / 2, wall: '#f6e6c2', dark: '#7a563c' });
    for (const s of [-1, 1]) k.add(hipRoof(0.055, 0.17, 0.02), TILE, xf(0.17 + s * 0.108, H + 0.058, -0.268));
    k.add(hipRoof(0.25, 0.055, 0.028), TILE, xf(0.17, H + 0.06, -0.372));
    for (let i = 0; i < 8; i++) { const a = i * 0.785; k.add(bead(), '#fffaf0', xf(0.17 + Math.cos(a) * 0.026, H + 0.012, -0.265 + Math.sin(a) * 0.026, 0.0065)); }
  });
  fountain(k, 0.17, H + 0.006, -0.265, 0.024, '#fffaf0');
  // Charles V's palace: a square block round a circular court.
  k.footprint('structure', () => {
    const cx = -0.24, cz = -0.255, r = 0.05;
    const hole = Array.from({ length: 24 }, (_, i) => new Vector2(cx + Math.cos(-(i / 24) * Math.PI * 2) * r, cz + Math.sin(-(i / 24) * Math.PI * 2) * r));
    k.add(slab(rectOutline(cx, cz, 0.15, 0.15), H, H + 0.085, 0.002, 0, [hole]), '#e0b780');
    k.add(cyl(1, 1, 24), '#f0e0bc', xf(cx, H + 0.004, cz, [r, 0.008, r]));
    for (let i = 0; i < 16; i++) { const a = (i / 16) * Math.PI * 2; k.add(cyl(1, 1, 5), '#fffaf0', xf(cx + Math.cos(a) * (r - 0.006), H + 0.04, cz + Math.sin(a) * (r - 0.006), [0.003, 0.08, 0.003])); }
    for (let i = 0; i < 7; i++) for (const h of [0.026, 0.062]) k.add(box(), h > 0.05 ? C.windowBlue : '#6b4a34', xf(cx - 0.062 + i * 0.0207, H + h, cz + 0.0755, [0.01, 0.02, 0.002]), h > 0.05 ? 'glass' : 'solid');
    k.add(box(), '#f0d3a0', xf(cx, H + 0.044, cz + 0.0755, [0.152, 0.004, 0.004]));
  });
  // The Generalife: a long pool between flower beds, a white pavilion at its head.
  k.footprint('structure', () => {
    const gx = 0.41;
    paving(k, rectOutline(gx, -0.25, 0.17, 0.2), H, '#dcc99a');
    k.add(box(), C.pool, xf(gx, H + 0.008, -0.24, [0.022, 0.003, 0.17]), 'water');
    for (const s of [-1, 1]) for (let i = 0; i < 9; i++) {
      k.add(bead(), ['#e2345f', '#ffd23f', '#ff9ec4', '#b98cff'][i % 4], xf(gx + s * 0.028, H + 0.012, -0.315 + i * 0.019, 0.0085));
      k.add(bead(), '#4f9a3a', xf(gx + s * 0.043, H + 0.012, -0.315 + i * 0.019, [0.009, 0.012, 0.01]));
      if (i % 2) k.add(bead(), '#e8f7ff', xf(gx + s * 0.008, H + 0.02, -0.315 + i * 0.019, [0.0022, 0.009, 0.0022]));
    }
    arcade(k, gx, H, -0.37, { w: 0.15, h: 0.07, d: 0.045, n: 5, wall: '#fffaf0', dark: '#6b4a34' });
    k.add(hipRoof(0.17, 0.065, 0.026), TILE, xf(gx, H + 0.073, -0.37));
  });
  for (const x of [0.335, 0.485]) for (let i = 0; i < 4; i++) slimCypress(k, x, H, -0.32 + i * 0.055, 0.13);
  crowd(k, H + 0.006, [[-0.085, -0.2, 0.4, '#e2345f'], [0.14, -0.22, 0.8, '#ffffff'], [0.21, -0.23, 2.4, '#3cc9b7'], [0.38, -0.16, 1.4, '#ffd23f'], [-0.13, -0.13, -1.4, '#2b78c4']], 1.1);

  // --- The way up from the river
  const gate = [v(0.3, y + 0.006, 0.17), v(0.29, y + 0.006, 0.1)];
  path(k, gate, 0.05, '#e0cda0', { fit: false });
  for (let i = 0; i < 16; i++) k.add(block(0.052, 0.012, 0.018, 0.002), '#d8c08e', xf(0.285, y + 0.004 + i * 0.0094, 0.105 - i * 0.0142));

  // --- The Darro, with its stone bridge
  const darro = [v(-0.98, y + 0.006, 0.17), v(-0.5, y + 0.006, 0.2), v(0.1, y + 0.006, 0.23), v(0.55, y + 0.006, 0.2), v(0.98, y + 0.006, 0.13)];
  river(k, darro, 0.085, C.river, 1, '#c9a878');
  archBridge(k, v(0.29, y + 0.01, 0.14), v(0.29, y + 0.01, 0.31), 0.06, 0.035, '#d8b98a');
  archBridge(k, v(-0.36, y + 0.01, 0.12), v(-0.36, y + 0.01, 0.3), 0.055, 0.035, '#d8b98a');

  // --- The Albaicín: white houses on terraces, courtyards and cypresses
  const T1 = y + 0.035, T2 = y + 0.07;
  step(k, lobe(k, -0.5, 0.5, 0.33, 0.19, 0.4, 40), y, T1, '#e2d2a8', '#cdb48a');
  step(k, lobe(k, -0.55, 0.42, 0.22, 0.1, 1.9, 36), T1, T2, '#e2d2a8', '#cdb48a');
  const white = ['#ffffff', '#fbf4e6', '#fffaf0', '#f6ead4'];
  const homes: [number, number, number, number, number, number, 'gable' | 'hip'][] = [
    [-0.7, T2, 0.39, 0.12, 2, 0.15, 'gable'], [-0.56, T2, 0.38, 0.12, 3, 0.05, 'hip'], [-0.42, T2, 0.41, 0.11, 2, -0.05, 'gable'],
    [-0.68, T1, 0.54, 0.11, 2, 0.2, 'hip'], [-0.53, T1, 0.555, 0.12, 1, 0.05, 'gable'], [-0.385, T1, 0.54, 0.12, 2, -0.1, 'gable'], [-0.24, T1, 0.47, 0.1, 2, -0.15, 'hip'],
  ];
  homes.forEach(([x, hy, z, w, f, ry, kind], i) => house(k, x, hy, z, { w, d: 0.09, floors: f, h: f * 0.056, ry, kind, pitch: 0.42, wall: white[i % 4], roof: ['#c4623c', '#b8583a', '#d07048'][i % 3], boxes: i % 2 === 0, shutters: i % 3 ? undefined : '#4f7a5a', door: ['#3a6a9a', '#6b4a34', '#3f7a5a'][i % 3] }));
  // San Nicolás' tower.
  k.footprint('structure', () => k.group(xf(-0.3, T2 - 0.035, 0.35), () => {
    k.add(block(0.045, 0.17, 0.045, 0.002), '#e8c08a', xf(0, 0.085, 0));
    for (const [px, pz, r] of [[0, 0.023, 0], [0.023, 0, 1.57]]) k.add(box(), '#5a4638', xf(px, 0.142, pz, [0.017, 0.028, 0.002], [0, r, 0]));
    k.add(hipRoof(0.056, 0.056, 0.03), TILE, xf(0, 0.17, 0));
  }));
  for (const [x, hy, z] of [[-0.63, T2, 0.45], [-0.49, T2, 0.46], [-0.61, T1, 0.6], [-0.45, T1, 0.61], [-0.31, T1, 0.55]]) slimCypress(k, x, hy, z, 0.12);
  // Bougainvillea over the terrace walls.
  for (let i = 0; i < 13; i++) { const a = 0.35 + (i / 12) * 2.4; k.add(bead(), i % 3 ? '#e0559a' : '#5cab42', xf(-0.5 + Math.cos(a) * 0.33, T1 - 0.003, 0.5 + Math.sin(a) * 0.19, [0.022, 0.014, 0.014])); }

  // --- The square: climbing wall, café, guitar and dancers under the lights
  paving(k, lobe(k, 0.33, 0.52, 0.36, 0.2, 2.9, 50), y, '#ead9b2');
  climbingWall(k, 0.55, y + 0.004, 0.42, -0.25);
  k.group(xf(0.535, y + 0.006, 0.5, 1, [0, -0.25, 0]), () => {
    for (const s of [-1, 1]) k.add(block(0.11, 0.013, 0.07, 0.004), s > 0 ? '#2b78c4' : '#e2542c', xf(s * 0.058, 0.007, 0));
  });
  k.part(() => {
    const object = Kit.model((m) => m.group(xf(0, 0, 0, 1.3, [0, 1.57, 0]), () => person(m, { jacket: '#ffd23f', hat: '#e2345f' })));
    return { object, update: (t) => { const u = (Math.sin(t * 0.35) + 1) / 2; object.position.set(0.52 + Math.sin(t * 0.7) * 0.03, y + 0.04 + u * 0.16, 0.468); object.rotation.set(-0.05, -0.25, Math.sin(t * 2.2) * 0.12); } };
  });
  crowd(k, y + 0.006, [[0.42, 0.56, 0.6, '#e2345f'], [0.62, 0.58, 1.9, '#2b78c4'], [0.66, 0.54, 2.2, '#ffffff']], 1.25);
  k.add(cyl(1, 1, 20), '#a8703f', xf(0.13, y + 0.012, 0.5, [0.075, 0.014, 0.06]));
  for (const [i, x, c] of [[0, 0.1, '#e0412f'], [1, 0.155, '#ffffff']] as const) k.part(() => {
    const object = Kit.model((m) => { m.add(cyl(0.25, 1, 10), c, xf(0, 0.014, 0, [0.016, 0.028, 0.016])); m.add(bead(), i ? '#e0412f' : '#26262b', xf(0, 0.034, 0, [0.008, 0.012, 0.007])); m.add(bead(), '#c98f66', xf(0, 0.052, 0, 0.0075)); m.add(bead(), '#2a2018', xf(-0.002, 0.056, 0, 0.0075)); for (const s of [-1, 1]) m.add(cyl(1, 1, 4), '#c98f66', xf(0, 0.052, s * 0.012, [0.0022, 0.024, 0.0022], [s * 0.5, 0, 0])); });
    return { object, update: (t) => { object.position.set(x, y + 0.019, 0.5); object.rotation.y = t * 1.6 * (i ? -1 : 1); } };
  });
  crowd(k, y + 0.006, [[0.04, 0.44, 0, '#26262b'], [0.06, 0.58, 1.2, '#ffd23f'], [0.12, 0.6, 1.5, '#3cc9b7'], [0.18, 0.595, 1.8, '#f47a2c'], [0.23, 0.55, 2.4, '#8a4fc0']], 1.25);
  const posts: [number, number][] = [[0.02, 0.4], [0.24, 0.4], [0.3, 0.62], [0.06, 0.68]];
  for (const [x, z] of posts) k.add(cyl(1, 1, 5), '#5a4638', xf(x, y + 0.075, z, [0.003, 0.15, 0.003]));
  posts.forEach(([x, z], i) => { const [a, b] = posts[(i + 1) % 4]; stringLights(k, v(x, y + 0.15, z), v(a, y + 0.15, b), { n: 10, sag: 0.025 }); });
  for (const [x, z, c] of [[0.36, 0.63, '#c4322a'], [0.45, 0.66, '#fffaf0'], [0.4, 0.44, '#c4322a']] as const) parasol(k, x, y + 0.005, z, c, 1.1);
  bench(k, 0.24, y + 0.005, 0.69, 0.1);
  for (const [x, z] of [[-0.06, 0.34], [0.36, 0.34], [-0.12, 0.62]]) lamp(k, x, y, z, 0.1);
  // The red minibus along the river road.
  const lane = [v(-0.1, y + 0.007, 0.325), v(0.2, y + 0.007, 0.335), v(0.5, y + 0.007, 0.31), v(0.84, y + 0.007, 0.25)];
  path(k, lane, 0.05, '#c2ae88', { fit: false });
  mover(k, Kit.model((m) => m.group(xf(0, 0, 0, 0.85), () => car(m, '#c4322a', { kind: 'van' }))), lane.map((p) => p.clone().setY(p.y + 0.002)), { speed: 0.06 });

  // --- Woods on the flanks of the hill, orange trees below
  const dry = awayFrom(darro, 0.075), clearRoad = awayFrom(lane, 0.05);
  scatter(k, 500, [-0.72, 0.72, -0.2, 0.09], (x, z, i) => {
    const d = Math.hypot((x + 0.02) / 0.72, (z + 0.26) / 0.34);
    const ground = d < 0.93 ? MID : y;
    if (i % 4 === 0) slimCypress(k, x, ground, z, 0.12 + hash(i, 3) * 0.03);
    else leafy(k, x, ground, z, 0.085 + hash(i, 3) * 0.03, i, ['#4f8f3c', '#5f9f42', '#6fae48']);
  }, { gap: 0.055, clear: 0.012, keep: (x, z) => { const d = Math.hypot((x + 0.02) / 0.72, (z + 0.26) / 0.34); const u = Math.hypot(x / 0.62, (z + 0.31) / 0.25); return u > 1.13 && (d < 0.92 || d > 1.09) && Math.abs(x - 0.285) > 0.05 && dry(x, z); } });
  // Olive groves in rows either side of the hill.
  for (let i = 0; i < 9; i++) for (let j = 0; j < 9; j++) for (const s of [-1, 1]) {
    const x = s * (0.72 + i * 0.062) + 0.02, z = -0.42 + j * 0.062 + i * 0.02;
    if (Math.hypot((x + 0.02) / 0.78, (z + 0.26) / 0.4) < 1 || shoreDistance(k.shore!, x, z) < 0.06 || !dry(x, z)) continue;
    k.add(cyl(1, 1, 5), '#7a6248', xf(x, y + 0.012, z, [0.004, 0.024, 0.004]));
    k.add(bead(), (i + j) % 2 ? '#8ea567' : '#9bb074', xf(x, y + 0.036, z, [0.022, 0.019, 0.022], [0, i + j, 0]));
  }
  scatter(k, 160, [-0.9, 0.92, 0.25, 0.85], (x, z, i) => {
    leafy(k, x, y, z, 0.09, i);
    for (let q = 0; q < 5; q++) k.add(bead(), '#f7931a', xf(x + Math.cos(q * 2.4) * 0.024, y + 0.058 + hash(q, i) * 0.02, z + Math.sin(q * 2.4) * 0.024, 0.0045));
  }, { gap: 0.08, clear: 0.02, keep: (x, z) => dry(x, z) && clearRoad(x, z) && Math.hypot((x + 0.5) / 0.37, (z - 0.5) / 0.23) > 1 && Math.hypot((x - 0.33) / 0.38, (z - 0.52) / 0.22) > 1 });
}

/** A square crenellated tower of the Alhambra. */
function keep(k: Kit, x: number, y: number, z: number, w: number, h: number, flagged = false) {
  k.footprint('structure', () => k.group(xf(x, y, z), () => {
    k.textured(TEX.rock, () => k.add(block(w, h, w, 0.002), RED, xf(0, h / 2, 0)));
    const n = Math.max(3, Math.round(w / 0.021));
    for (let i = 0; i < n; i++) for (const s of [-1, 1]) {
      const a = -w / 2 + ((i + 0.5) * w) / n;
      k.add(box(), '#e6b07a', xf(a, h + 0.008, s * (w / 2 - 0.004), [(w / n) * 0.6, 0.018, 0.008]));
      k.add(box(), '#e6b07a', xf(s * (w / 2 - 0.004), h + 0.008, a, [0.008, 0.018, (w / n) * 0.6]));
    }
    const cols = w > 0.08 ? 3 : 1;
    for (const ry of [0, Math.PI / 2, -Math.PI / 2]) k.group(xf(0, 0, 0, 1, [0, ry, 0]), () => {
      for (let i = 0; i < cols; i++) for (const f of w > 0.08 ? [0.45, 0.72] : [0.62]) {
        const wx = (i - (cols - 1) / 2) * w * 0.28;
        k.add(box(), '#ffcf7a', xf(wx, h * f, w / 2, [0.011, 0.02, 0.003]), 'glass');
        k.add(cyl(1, 1, 10), '#ffcf7a', xf(wx, h * f + 0.01, w / 2, [0.0055, 0.003, 0.0055], [Math.PI / 2, 0, 0]), 'glass');
      }
    });
    if (flagged) {
      k.add(cyl(1, 1, 5), '#e4dfd4', xf(0, h + 0.05, 0, [0.002, 0.1, 0.002]));
      (['#d8342c', '#ffd23f', '#d8342c'] as Paint[]).forEach((c, i) => k.add(box(), c, xf(0.027, h + 0.094 - i * 0.011, 0, [0.052, 0.011, 0.002])));
    }
  }));
}

/** A low tiled palace wing. */
function wing(k: Kit, x: number, z: number, w: number, d: number, h: number) {
  const y = TOP + 0.15;
  k.add(block(w, h, d, 0.002), '#e6b880', xf(x, y + h / 2, z));
  k.group(xf(x, y + h, z, 1, [0, Math.PI / 2, 0]), () => k.add(hipRoof(d + 0.014, w + 0.014, 0.024), TILE));
}
