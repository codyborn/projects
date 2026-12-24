import { C, Kit, TOP, awayFrom, bead, block, box, cone, crowd, cyl, ferrisWheel, flag, flat, hash, house, lamp, leafy, insideOutline, path, person, prayerFlags, prism, puck, rbox, rectOutline, river, scatter, scaleOutline, stall, step, stringLights, swingRide, v, xf } from '../kit';

/** Bavarian blue and white. */
const BLUE = '#2f74c8';
const WHITE = '#f4f6fa';
const GRAVEL = '#d9ccb0';

/**
 * Munich at Oktoberfest: the striped tents and rides on the Wiesn, the
 * Frauenkirche and the town hall on Marienplatz behind, and a surfer on the
 * Eisbach wave.
 */
export function munich(k: Kit) {
  const outline = puck(k, { radius: 0.98 });
  // The festival grounds: packed gravel, its edge following the coast.
  const clip = scaleOutline(outline, 0.83).map((p) => { p.y = Math.max(p.y, -0.265); return p; });
  k.add(flat(clip, TOP + 0.002), GRAVEL);

  // --- Marienplatz and the old town along the back
  step(k, rectOutline(-0.05, -0.36, 0.86, 0.2), TOP - 0.02, TOP + 0.008, '#cfc6b4', '#a89c88');
  frauenkirche(k, -0.5, -0.56);
  townHall(k, 0.06, -0.52);
  const walls = ['#f6cf6a', '#f2a78a', '#a8c8a0', '#f5ead2', '#9cbcd8', '#efb8a8', '#f0d8a0'];
  ([[-0.8, -0.3, 0.7], [-0.72, -0.43, 0.6], [0.4, -0.58, -0.15], [0.52, -0.55, -0.25], [0.635, -0.49, -0.4], [0.735, -0.41, -0.55], [-0.25, -0.62, 0], [0.31, -0.7, 0]] as const).forEach(([x, z, ry], i) =>
    house(k, x, TOP, z, { w: 0.108, d: 0.1, floors: 3, h: 0.16 + hash(i, 1) * 0.03, bays: 2, ry, kind: i % 2 ? 'front' : 'gable', pitch: 0.85, wall: walls[i % 7], roof: ['#b5583a', '#a04a34', '#c0643f'][i % 3], boxes: i % 2 === 0, shutters: i % 3 === 0 ? '#4a7a5a' : undefined, shop: true, door: '#5a3a28' }));
  // The golden Virgin on her column.
  k.footprint('prop', () => {
    k.add(block(0.032, 0.02, 0.032, 0.002), '#d9d0ba', xf(0.06, TOP + 0.018, -0.33));
    k.add(cyl(0.8, 1, 8), '#c98a78', xf(0.06, TOP + 0.075, -0.33, [0.007, 0.1, 0.007]));
    k.add(cone(8), '#f0b92c', xf(0.06, TOP + 0.125, -0.33, [0.008, 0.026, 0.008])); k.add(bead(), '#f0b92c', xf(0.06, TOP + 0.151, -0.33, 0.005));
  });
  crowd(k, TOP + 0.008, [[-0.08, -0.35, 0.5, '#2b78c4'], [-0.05, -0.33, 2.8, '#ffd23f'], [0.13, -0.36, 2, '#e2345f'], [0.18, -0.32, 1, '#ffffff'], [0.25, -0.35, 3, '#3cc9b7'], [-0.2, -0.37, 0, '#f47a2c'], [-0.3, -0.33, 1.4, '#8a4fc0']], 1.2);
  for (const x of [-0.36, -0.14, 0.2, 0.34]) lamp(k, x, TOP + 0.008, -0.285, 0.09);

  // --- The tents, their long roofs side by side
  festTent(k, -0.52, -0.05, 0.4, 0.23, 0.12);
  festTent(k, -0.06, -0.08, 0.38, 0.22, 0);
  ferrisWheel(k, 0.52, -0.14, 0.26);
  swingRide(k, 0.44, 0.22, 0.24);
  carousel(k, 0.67, 0.12);

  // --- The square: maypole, long tables, stalls, bunting
  maypole(k, -0.12, 0.27, 0.6);
  tables(k, -0.5, 0.26, 3, 2);
  for (const [x, z, c, ry, g] of [[0.08, 0.17, '#e2542c', -0.1, ['#8a4a2a', '#e2345f']], [0.2, 0.2, '#2f74c8', -0.2, ['#f2c12e', '#c98a4a']], [0.3, 0.36, '#e8b923', -0.7, ['#e2345f', '#ffffff']], [-0.74, 0.3, '#e2542c', 1.0, ['#c98a4a', '#8a4a2a']], [-0.7, 0.42, '#2f74c8', 0.9, ['#ff7aa8', '#ffffff']]] as [number, number, string, number, string[]][]) stall(k, x, TOP, z, c, { ry, goods: g, s: 1.35 });
  // Gingerbread hearts hung along a stall front.
  k.group(xf(0.08, TOP, 0.17, 1.35, [0, -0.1, 0]), () => { for (let i = 0; i < 6; i++) { k.add(bead(), '#8a4a26', xf(-0.028 + i * 0.011, 0.05, 0.022, [0.0052, 0.0052, 0.002])); k.add(bead(), i % 2 ? '#ffffff' : '#e2345f', xf(-0.028 + i * 0.011, 0.05, 0.0236, [0.0026, 0.0026, 0.001])); } });
  const bunting = { sag: 0.04, flag: 0.022, post: 0.2, colors: [BLUE, WHITE] };
  prayerFlags(k, v(-0.7, TOP, 0.2), v(-0.28, TOP, 0.15), bunting);
  prayerFlags(k, v(-0.28, TOP, 0.15), v(0.16, TOP, 0.11), bunting);
  for (const [a, b] of [[[-0.12, 0.27], [-0.7, 0.2]], [[-0.12, 0.27], [0.26, 0.5]], [[-0.12, 0.27], [-0.42, 0.6]]] as const) {
    k.add(cyl(1, 1, 5), '#5a4a3c', xf(b[0], TOP + 0.08, b[1], [0.003, 0.16, 0.003]));
    stringLights(k, v(a[0], TOP + 0.2, a[1]), v(b[0], TOP + 0.16, b[1]), { n: 18, sag: 0.035, size: 0.0065 });
  }
  const milling: [number, number, number, string][] = [];
  const jackets = ['#e2345f', '#2b78c4', '#ffffff', '#4fa83a', '#f47a2c', '#8a5a36', '#3cc9b7', '#ffd23f'];
  for (let i = 0; i < 30; i++) {
    const x = -0.3 + hash(i, 1) * 0.66, z = 0.1 + hash(i, 2) * 0.42;
    if (Math.hypot(x + 0.12, z - 0.27) < 0.04 || (x > 0.3 && z < 0.34) || (x > 0.0 && z > 0.12 && z < 0.24)) continue;
    milling.push([x, z, hash(i, 3) * 6.28, jackets[i % 8]]);
  }
  crowd(k, TOP + 0.002, milling, 1.25);
  // A brass band on a little stand, swaying.
  k.footprint('structure', () => { k.add(cyl(1, 1, 8), '#8a5a36', xf(-0.06, TOP + 0.012, 0.46, [0.075, 0.024, 0.075])); for (let i = 0; i < 6; i++) { const a = (i / 6) * 6.283 + 0.52; k.add(cyl(1, 1, 5), WHITE, xf(-0.06 + Math.cos(a) * 0.066, TOP + 0.075, 0.46 + Math.sin(a) * 0.066, [0.003, 0.11, 0.003])); } });
  for (let i = 0; i < 8; i++) { const a = (i / 8) * Math.PI * 2; k.group(xf(-0.06, TOP + 0.128, 0.46, 1, [0, a, 0]), () => k.add(prism(), i % 2 ? BLUE : WHITE, xf(0, 0, 0.04, [0.062, 0.004, 0.08], [0.35, 0, 0]))); }
  k.add(cone(8), BLUE, xf(-0.06, TOP + 0.13, 0.46, [0.05, 0.045, 0.05]));
  k.part(() => {
    const object = Kit.model((m) => [[-0.03, 0.01], [0, 0.03], [0.03, 0.01], [0, -0.02]].forEach(([x, z], i) => m.group(xf(x, 0, z, 1.25, [0, -1.57, 0]), () => {
      person(m, { jacket: '#c4322a', legs: '#6b4a30', hat: '#3f7a3a' });
      m.add(cone(8), '#f0b92c', xf(0.022, 0.032 + (i % 2) * 0.006, 0, [0.008, 0.02, 0.008], [0, 0, 1.2]));
    })));
    return { object, update: (t) => { object.position.y = Math.abs(Math.sin(t * 3)) * 0.004; object.rotation.z = Math.sin(t * 3) * 0.04; } };
  }, xf(-0.06, TOP + 0.024, 0.46));
  flag(k, -0.3, TOP, 0.1, { poleHeight: 0.24, width: 0.1, height: 0.065, stripes: [WHITE, BLUE], horizontal: true });
  flag(k, 0.2, TOP, 0.04, { poleHeight: 0.24, width: 0.1, height: 0.065, stripes: [WHITE, BLUE], horizontal: true });

  // --- The Eisbach: a stone-walled stream across the front, a standing wave, a surfer
  const y = TOP + 0.012;
  const bach = [v(0.98, y, 0.4), v(0.6, y, 0.56), v(0.2, y, 0.69), v(-0.2, y, 0.72), v(-0.42, y, 0.98)];
  river(k, bach, 0.12, '#4fb3a6', 1.4, '#b0a692');
  const wx = 0.4, wz = 0.625, wr = -0.3;
  k.group(xf(wx, y, wz, 1, [0, -wr, 0]), () => {
    k.add(cyl(1, 1, 10), '#79d0c4', xf(0, -0.012, 0, [0.022, 0.105, 0.022], [Math.PI / 2, 0, 0]));
    for (let i = 0; i < 16; i++) k.add(bead(), '#ffffff', xf(-0.016 - hash(i, 1) * 0.026, 0.004 + hash(i, 2) * 0.006, -0.05 + i * 0.0066, 0.006 + hash(i, 3) * 0.004));
  });
  k.part(() => {
    const object = Kit.model((m) => {
      m.add(bead(), '#ffd23f', xf(0, 0.004, 0, [0.038, 0.003, 0.0105]));
      m.group(xf(0, 0.005, 0, 1.3), () => person(m, { jacket: '#24313f', legs: '#24313f', hat: '#e8c26a' }));
      for (const s of [-1, 1]) m.add(cyl(1, 1, 5), '#24313f', xf(0, 0.043, s * 0.017, [0.003, 0.024, 0.003], [s * 1.2, 0, 0]));
    });
    return { object, update: (t) => { const u = Math.sin(t * 0.9); object.position.set(wx + u * 0.012, y + 0.012 + Math.sin(t * 4) * 0.002, wz + u * 0.034); object.rotation.set(Math.cos(t * 0.9) * -0.3, Math.cos(t * 0.9) * 0.5, 0); } };
  });
  crowd(k, TOP, [[0.34, 0.545, -1.2, '#e2345f'], [0.38, 0.535, -1.4, '#2b78c4'], [0.43, 0.52, -1.6, '#ffffff'], [0.45, 0.72, 1.6, '#24313f'], [0.39, 0.74, 1.4, '#24313f']], 1.25);
  k.group(xf(0.485, TOP, 0.715, 1, [0, 0.4, 0]), () => k.add(bead(), '#f05a3c', xf(0, 0.034, 0, [0.0095, 0.038, 0.003], [-0.1, 0, 0.1])));
  // A stone footbridge from the grounds to the English Garden.
  k.footprint('structure', () => k.group(xf(0.02, TOP, 0.715), () => {
    for (let i = 0; i < 7; i++) { const t = i / 6; k.add(block(0.06, 0.014, 0.032, 0.002), '#cfc4ae', xf(0, 0.012 + Math.sin(t * Math.PI) * 0.026, -0.095 + t * 0.19, 1, [-Math.cos(t * Math.PI) * 0.35, 0, 0])); }
    for (const s of [-1, 1]) for (let i = 0; i < 7; i++) { const t = i / 6; k.add(box(), '#b5a98f', xf(s * 0.028, 0.026 + Math.sin(t * Math.PI) * 0.026, -0.095 + t * 0.19, [0.006, 0.02, 0.033], [-Math.cos(t * Math.PI) * 0.35, 0, 0])); }
  }));
  const park = [v(0.02, TOP + 0.006, 0.82), v(0.12, TOP + 0.006, 0.86), v(0.36, TOP + 0.006, 0.8)];
  path(k, park, 0.035, '#d8c49c', { reach: 0.02 });
  for (const [x, z] of [[-0.44, 0.56], [-0.2, 0.6], [0.14, 0.58], [0.56, 0.44], [0.74, 0.24]]) lamp(k, x, TOP, z, 0.1);

  // Chestnuts turning gold round the grounds.
  const gold = ['#e0a83a', '#c98a2e', '#8fae48'];
  const clear = [awayFrom(bach, 0.09), awayFrom(park, 0.035)];
  scatter(k, 420, [-0.94, 0.94, -0.92, 0.94], (x, z, i) => leafy(k, x, TOP, z, 0.095 + hash(i, 4) * 0.04, i, i % 3 === 0 ? gold : undefined), { seed: 3, gap: 0.085, clear: 0.018, keep: (x, z) => clear.every((f) => f(x, z)) && !insideOutline(clip, x, z) && !(z < -0.2 && z > -0.47 && x > -0.5 && x < 0.42) && !(x > 0.3 && z > 0.44 && z < 0.78) });
}

/** The Frauenkirche: a long brick nave under a steep tiled roof, two towers with green onion caps. */
function frauenkirche(k: Kit, x: number, z: number) {
  const brick = '#b86a4c';
  k.footprint('structure', () => k.group(xf(x, TOP, z, 1.1, [0, 0.12, 0]), () => {
    k.add(block(0.15, 0.13, 0.2, 0.003), brick, xf(0, 0.065, -0.06));
    k.add(prism(), '#c4603c', xf(0, 0.13, -0.06, [0.16, 0.12, 0.205]));
    for (const s of [-1, 1]) for (let i = 0; i < 5; i++) k.add(box(), C.windowBlue, xf(s * 0.0755, 0.07, -0.14 + i * 0.038, [0.002, 0.07, 0.012]), 'glass');
    for (const s of [-1, 1]) {
      const tx = s * 0.052;
      k.add(block(0.058, 0.36, 0.058, 0.002), brick, xf(tx, 0.18, 0.06));
      for (let q = 1; q < 6; q++) k.add(box(), '#d9a488', xf(tx, q * 0.06, 0.06, [0.0605, 0.004, 0.0605]));
      for (const q of [0.09, 0.15, 0.21, 0.27]) k.add(box(), C.windowBlue, xf(tx, q, 0.0895, [0.012, 0.034, 0.002]), 'glass');
      k.add(cyl(1, 1, 16), '#fff6dc', xf(tx, 0.328, 0.09, [0.017, 0.002, 0.017], [Math.PI / 2, 0, 0]), 'glass');
      k.add(box(), '#2a2420', xf(tx, 0.333, 0.0915, [0.002, 0.013, 0.001]));
      k.add(cyl(1, 1, 8), '#c98066', xf(tx, 0.375, 0.06, [0.026, 0.034, 0.026]));
      k.add(bead(), '#5a9a7c', xf(tx, 0.402, 0.06, [0.031, 0.03, 0.031]));
      k.add(cone(10), '#5a9a7c', xf(tx, 0.424, 0.06, [0.014, 0.03, 0.014]));
      k.add(cyl(1, 1, 4), '#e8b83a', xf(tx, 0.462, 0.06, [0.0015, 0.024, 0.0015]));
    }
    k.add(block(0.05, 0.15, 0.03, 0.002), brick, xf(0, 0.075, 0.066));
    k.add(box(), '#5a3a28', xf(0, 0.03, 0.0815, [0.022, 0.06, 0.002]));
    k.add(box(), C.windowBlue, xf(0, 0.105, 0.0815, [0.018, 0.05, 0.002]), 'glass');
  }));
}

/** The New Town Hall: a pinnacled gothic front with the glockenspiel tower; its little figures turn. */
function townHall(k: Kit, x: number, z: number) {
  const st = '#d8c49a', dark = '#a8946c';
  k.footprint('structure', () => k.group(xf(x, TOP + 0.008, z), () => {
    k.add(block(0.46, 0.17, 0.11, 0.003), st, xf(0, 0.085, 0));
    k.add(prism(), '#8a5a48', xf(0, 0.17, 0, [0.115, 0.07, 0.46], [0, Math.PI / 2, 0]));
    for (let i = 0; i < 13; i++) {
      const px = -0.21 + i * 0.035;
      if (Math.abs(px) < 0.045) continue;
      k.add(box(), '#5a4638', xf(px, 0.024, 0.056, [0.022, 0.044, 0.003]));
      for (const q of [0.078, 0.128]) { k.add(box(), '#efe2c2', xf(px, q, 0.0555, [0.02, 0.036, 0.002])); k.add(box(), C.windowBlue, xf(px, q, 0.0565, [0.014, 0.03, 0.002]), 'glass'); }
      k.add(cone(4), dark, xf(px + 0.0175, 0.17, 0.05, [0.005, 0.04, 0.005]));
      k.add(box(), dark, xf(px + 0.0175, 0.085, 0.0575, [0.004, 0.17, 0.005]));
      if (i % 3 === 1) { k.add(prism(), st, xf(px, 0.17, 0.046, [0.04, 0.05, 0.02])); k.add(bead(), '#e2345f', xf(px, 0.105, 0.0605, [0.012, 0.004, 0.004])); }
    }
    for (const s of [-1, 1]) { k.add(block(0.045, 0.21, 0.05, 0.002), st, xf(s * 0.225, 0.105, 0.036)); k.add(cone(4), '#5f8a78', xf(s * 0.225, 0.21, 0.036, [0.034, 0.085, 0.034], [0, Math.PI / 4, 0])); k.add(box(), C.windowBlue, xf(s * 0.225, 0.13, 0.062, [0.014, 0.04, 0.002]), 'glass'); }
    k.add(block(0.07, 0.32, 0.07, 0.003), st, xf(0, 0.16, 0.035));
    k.add(box(), '#5a4638', xf(0, 0.035, 0.071, [0.03, 0.07, 0.002]));
    k.add(box(), C.windowBlue, xf(0, 0.115, 0.071, [0.036, 0.04, 0.002]), 'glass');
    k.add(box(), '#3a4a58', xf(0, 0.19, 0.071, [0.048, 0.052, 0.002]));
    k.add(box(), '#e8b83a', xf(0, 0.162, 0.078, [0.056, 0.005, 0.016]));
    for (let i = 0; i < 4; i++) k.group(xf(0, 0.285, 0.035, 1, [0, (i * Math.PI) / 2, 0]), () => { k.add(cyl(1, 1, 16), '#fff6dc', xf(0, 0, 0.0355, [0.024, 0.002, 0.024], [Math.PI / 2, 0, 0]), 'glass'); k.add(box(), '#2a2420', xf(0, 0.007, 0.037, [0.002, 0.018, 0.001])); });
    for (const a of [-1, 1]) for (const b of [-1, 1]) k.add(cone(4), dark, xf(a * 0.031, 0.32, 0.035 + b * 0.031, [0.007, 0.05, 0.007]));
    k.add(cyl(0.8, 1, 8), st, xf(0, 0.35, 0.035, [0.027, 0.06, 0.027]));
    k.add(cone(8), '#5f8a78', xf(0, 0.38, 0.035, [0.025, 0.12, 0.025]));
    k.add(bead(), '#e8b83a', xf(0, 0.503, 0.035, 0.005));
  }));
  k.part(() => {
    const object = Kit.model((m) => { for (let i = 0; i < 6; i++) { const a = (i / 6) * Math.PI * 2; m.group(xf(Math.cos(a) * 0.015, 0, Math.sin(a) * 0.006, 0.55, [0, -a, 0]), () => person(m, { jacket: ['#e2345f', '#2f74c8', '#e8b923'][i % 3], legs: '#ffffff' })); } });
    return { object, update: (t) => void (object.rotation.y = t * 0.6) };
  }, xf(x, TOP + 0.173, z + 0.08));
}

/** A small carousel: striped top, painted horses going round and up and down. */
function carousel(k: Kit, x: number, z: number) {
  k.footprint('structure', () => { k.add(cyl(1, 1, 20), '#a8603c', xf(x, TOP + 0.008, z, [0.085, 0.016, 0.085])); k.add(cyl(1, 1, 10), '#f0d28a', xf(x, TOP + 0.06, z, [0.018, 0.1, 0.018]), 'glass'); });
  k.part(() => {
    const object = Kit.model((m) => {
      for (let i = 0; i < 12; i++) { const a = (i / 12) * Math.PI * 2; m.group(xf(0, 0.1, 0, 1, [0, a, 0]), () => m.add(prism(), i % 2 ? '#e2345f' : '#fff6e0', xf(0, 0.012, 0.043, [0.046, 0.004, 0.09], [0.32, 0, 0]))); m.add(bead(), '#ffe39a', xf(Math.cos(a) * 0.086, 0.098, Math.sin(a) * 0.086, 0.005), 'glass'); }
      m.add(cone(10), '#e2345f', xf(0, 0.115, 0, [0.03, 0.035, 0.03])); m.add(bead(), '#e8b83a', xf(0, 0.153, 0, 0.007));
      for (let i = 0; i < 7; i++) {
        const a = (i / 7) * Math.PI * 2;
        m.group(xf(Math.cos(a) * 0.058, 0.03 + (i % 2) * 0.012, Math.sin(a) * 0.058, 1, [0, -a + Math.PI / 2, 0]), () => {
          const c = ['#ffffff', '#8a5a36', '#f2c6d0', '#c8b898'][i % 4];
          m.add(cyl(1, 1, 4), '#e8b83a', xf(0, 0.02, 0, [0.0015, 0.1, 0.0015]));
          m.add(bead(), c, xf(0, 0.004, 0, [0.017, 0.008, 0.007])); m.add(bead(), c, xf(-0.016, 0.014, 0, [0.006, 0.0095, 0.0045], [0, 0, 0.5]));
          for (const s of [-1, 1]) m.add(box(), c, xf(s * 0.011, -0.008, 0, [0.004, 0.014, 0.006], [0, 0, s * 0.4]));
          m.add(bead(), ['#e2345f', '#2f74c8', '#e8b923'][i % 3], xf(0.001, 0.0125, 0, [0.006, 0.003, 0.0072]));
        });
      }
    });
    return { object, update: (t) => void (object.rotation.y = t * 0.5) };
  }, xf(x, TOP + 0.016, z));
}

/** Long tables with a bench either side, people on them, pretzels out. */
function tables(k: Kit, x: number, z: number, rows: number, cols: number) {
  for (let r = 0; r < rows; r++) for (let c = 0; c < cols; c++) {
    const tx = x + (c - (cols - 1) / 2) * 0.17, tz = z + r * 0.105;
    k.add(rbox(0.13, 0.008, 0.035, 0.003), '#d9a05c', xf(tx, TOP + 0.028, tz));
    for (const s of [-1, 1]) {
      k.add(box(), C.woodDark, xf(tx + s * 0.05, TOP + 0.013, tz, [0.004, 0.026, 0.026]));
      k.add(box(), C.woodDark, xf(tx, TOP + 0.017, tz + s * 0.03, [0.12, 0.005, 0.014]));
    }
    for (const q of [-0.04, 0, 0.038]) k.add(bead(), '#a8602a', xf(tx + q, TOP + 0.034, tz, [0.0075, 0.003, 0.006]));
    for (let q = 0; q < 5; q++) if (hash(q + r * 7, c + 2) > 0.3) { const s = q % 2 ? 1 : -1; crowd(k, TOP + 0.004, [[tx - 0.05 + q * 0.025, tz + s * 0.03, s * 1.57, ['#e2345f', '#2b78c4', '#ffffff', '#4fa83a', '#f47a2c'][(q + r) % 5]]], 1.1); }
  }
}

/**
 * A festival tent: cream walls with a timber band, a long pitched roof
 * in blue and white stripes, and pennants along the ridge. Faces +z.
 */
function festTent(k: Kit, x: number, z: number, w: number, d: number, ry = 0) {
  k.footprint('structure', () => {
    k.group(xf(x, TOP, z, 1, [0, ry, 0]), () => {
      const wall = 0.1;
      k.add(rbox(w, wall, d, 0.006), '#f3ead6', xf(0, wall / 2, 0));
      k.add(rbox(w + 0.004, 0.012, d + 0.004, 0.003), '#8a5a36', xf(0, wall - 0.006, 0));
      // Big doorway and windows along the front.
      k.add(rbox(w * 0.22, wall * 0.75, 0.01, 0.004), '#5a3a22', xf(0, wall * 0.375, d / 2 + 0.002));
      for (const sx of [-0.34, -0.2, 0.2, 0.34]) k.add(rbox(w * 0.08, wall * 0.3, 0.008, 0.003), C.windowBlue, xf(sx * w, wall * 0.58, d / 2 + 0.002), 'glass');
      // Roof stripes run the length of the tent; the ridge is along x.
      const stripes = 11;
      const roofH = d * 0.42;
      for (let i = 0; i < stripes; i++) {
        const sx = -w / 2 + (w / stripes) * (i + 0.5);
        k.add(prism(), i % 2 ? WHITE : BLUE, xf(sx, wall, 0, [d * 1.08, roofH, (w / stripes) * 1.001], [0, Math.PI / 2, 0]));
      }
      // Gable ends a touch proud of the stripes.
      for (const s of [-1, 1]) k.add(prism(), WHITE, xf((s * w) / 2, wall, 0, [d * 1.1, roofH * 1.02, 0.006], [0, Math.PI / 2, 0]));
      // A gabled porch over the door, garlands along the eaves.
      k.add(prism(), WHITE, xf(0, wall * 0.86, d / 2 + 0.018, [w * 0.34, 0.05, 0.04]));
      k.add(prism(), BLUE, xf(0, wall * 0.86 + 0.004, d / 2 + 0.0385, [w * 0.24, 0.034, 0.003]));
      for (let i = 0; i < 16; i++) if (Math.abs(i - 7.5) > 2.6) k.add(bead(), i % 4 ? '#4f9a3a' : '#ffe39a', xf(-w / 2 + ((i + 0.5) * w) / 16, wall - 0.004 - (i % 2) * 0.004, d / 2 + 0.012, 0.0085), i % 4 ? 'solid' : 'glass');
      // Pennants on the ridge.
      for (const px of [-0.3, 0, 0.3]) {
        k.add(cyl(1, 1, 5), C.woodDark, xf(px * w, wall + roofH + 0.03, 0, [0.004, 0.06, 0.004]));
        k.add(box(), px === 0 ? BLUE : '#e8b923', xf(px * w + 0.016, wall + roofH + 0.05, 0, [0.03, 0.018, 0.002]));
      }
    });
  });
}

/** A maypole (Maibaum): blue and white spiral bands, guild boards on the arms, a wreath near the top. */
function maypole(k: Kit, x: number, z: number, h: number) {
  k.footprint('prop', () => {
    const bands = 14;
    for (let i = 0; i < bands; i++) {
      k.add(cyl(1, 1, 8), i % 2 ? BLUE : WHITE, xf(x, TOP + (h / bands) * (i + 0.5), z, [0.011, h / bands, 0.011]));
    }
    for (let i = 0; i < 3; i++) {
      const y = TOP + h * (0.45 + i * 0.14);
      k.add(box(), C.woodDark, xf(x, y, z, [0.1, 0.004, 0.004], [0, i * 0.9, 0]));
      for (const s of [-1, 1]) {
        const a = i * 0.9;
        k.add(rbox(0.024, 0.02, 0.003, 0.002), WHITE, xf(x + Math.cos(a) * s * 0.045, y - 0.014, z - Math.sin(a) * s * 0.045, 1, [0, a, 0]));
      }
    }
    k.add(cyl(1, 1, 12), '#3f8a3a', xf(x, TOP + h * 0.9, z, [0.035, 0.012, 0.035]));
    k.add(cone(8), '#3f8a3a', xf(x, TOP + h, z, [0.018, 0.05, 0.018]));
  });
}
