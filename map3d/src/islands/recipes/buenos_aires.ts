import { C, Kit, TOP, arcade, awayFrom, bead, bench, block, box, bus, car, cone, coastAt, crowd, cupola, cyl, ellipseOutline, blobOutline, hash, hemisphere, house, lamp, leafy, along, mover, paving, pennant, pond, puck, rectOutline, road, rowboat, bob, scaleOutline, scatter, stall, step, stringLights, towerBlock, v, xf, type Paint } from '../kit';

/** A square block narrowing to `t` of its width at the top, unit size, centred. */
const frustum = (t: number) => cyl(t, 1, 4).clone().rotateY(Math.PI / 4);

/**
 * Buenos Aires: the Obelisco on 9 de Julio with the traffic going round it,
 * the Cabildo and the pink palace on the plaza, the Congress dome, the
 * docks with the swing bridge, and La Boca's painted houses with a tango
 * outside. Jacarandas everywhere, and one ceibo.
 */
export function buenos_aires(k: Kit) {
  // Puerto Madero: a dock of real sea cut into the right-hand coast.
  const DOCK = 0.12;
  const outline = blobOutline(k.rand, 0.98, 0.045, 110).map((p) => {
    const a = Math.atan2(p.y, p.x), d = Math.abs(a - DOCK);
    const w = d < 0.4 ? Math.min(1, (0.4 - d) / 0.2) : 0;
    return p.clone().multiplyScalar(1 - 0.25 * w * w * (3 - 2 * w));
  });
  puck(k, { outline, top: '#94c65a', side: '#c79a62' });
  const Y = TOP + 0.008;

  // --- Streets: 9 de Julio front to back, Avenida de Mayo across
  const julio = [v(-0.08, Y, -0.98), v(-0.08, Y, -0.3), v(-0.08, Y, 0.2), v(-0.06, Y, 0.98)];
  const mayo = [v(-0.98, Y - 0.001, 0.02), v(-0.5, Y - 0.001, 0.03), v(0.1, Y - 0.001, 0.03), v(0.56, Y - 0.001, -0.03)];
  paving(k, rectOutline(-0.36, -0.42, 0.46, 0.66), TOP, '#cfc8b8', 0.004);
  paving(k, rectOutline(0.27, -0.42, 0.5, 0.62), TOP, '#cfc8b8', 0.004);
  paving(k, rectOutline(0.28, 0.18, 0.44, 0.24), TOP, '#e6d8b8', 0.005);
  road(k, mayo, 0.075);
  road(k, julio, 0.15);
  for (const s of [-1, 1]) for (let i = 0; i < 24; i++) k.add(box(), '#f3e6b8', xf(-0.078 + s * 0.037, Y + 0.0022, -0.86 + i * 0.075, [0.003, 0.001, 0.03]));
  // The Obelisco in its oval, with the BA hedge letters.
  k.add(cyl(1, 1, 28), '#d9d2c0', xf(-0.08, Y + 0.002, 0.03, [0.115, 0.008, 0.115]));
  k.add(cyl(1, 1, 28), '#7dbb4c', xf(-0.08, Y + 0.006, 0.03, [0.1, 0.008, 0.1]));
  k.footprint('structure', () => {
    k.add(block(0.075, 0.014, 0.075, 0.002), '#e8e2d2', xf(-0.08, Y + 0.014, 0.03));
    k.add(cyl(0.74, 1, 4), '#f6f1e4', xf(-0.08, Y + 0.4, 0.03, [0.045, 0.77, 0.045], [0, Math.PI / 4, 0]));
    k.add(cone(4), '#f6f1e4', xf(-0.08, Y + 0.785, 0.03, [0.0335, 0.07, 0.0335], [0, Math.PI / 4, 0]));
    k.add(box(), '#5a4a3c', xf(-0.08, Y + 0.04, 0.0625, [0.014, 0.04, 0.002]));
    for (const s of [-1, 1]) k.add(box(), '#fff1c0', xf(-0.08 + s * 0.05, Y + 0.013, 0.08, [0.012, 0.006, 0.008]), 'glass');
  });
  const letter = (x: number, cells: string[]) => cells.forEach((row, j) => [...row].forEach((c, i) => c === '#' && k.add(box(), '#4f9a3a', xf(x + i * 0.0085, Y + 0.044 - j * 0.0085, 0.118, [0.0088, 0.0088, 0.012]))));
  letter(-0.12, ['## ', '# #', '## ', '# #', '## ']);
  letter(-0.078, [' # ', '# #', '###', '# #', '# #']);

  // --- Blocks either side: French roofs, plane walls
  const french = (x: number, z: number, w: number, d: number, floors: number, wall: Paint, ry = 0) => {
    const h = floors * 0.05;
    house(k, x, TOP, z, { w, d, floors, h, bays: Math.round(w / 0.045), kind: 'flat', wall, roof: '#fff8e8', door: '#3a5a4a', ry, shop: true });
    k.group(xf(x, TOP + h, z, 1, [0, ry, 0]), () => {
      k.add(frustum(0.8), '#6a7480', xf(0, 0.028, 0, [w * 0.67, 0.045, d * 0.67]));
      for (let i = 0; i < 4; i++) k.add(box(), '#ffe9a8', xf(-w * 0.33 + (i * w * 0.66) / 3, 0.026, d * 0.44, [0.013, 0.018, 0.012]), 'glass');
      for (let f = 1; f < floors; f += 1) k.add(box(), '#4a4f58', xf(0, -h + f * 0.05 + 0.006, d / 2 + 0.007, [w * 0.9, 0.006, 0.008]));
    });
  };
  french(-0.25, -0.24, 0.13, 0.12, 4, '#f3e6cc'); french(-0.4, -0.24, 0.13, 0.12, 5, '#ead2ac'); french(-0.35, -0.08, 0.13, 0.1, 3, '#f7efdf');
  french(0.09, -0.24, 0.13, 0.12, 5, '#f6ead2'); french(0.24, -0.24, 0.13, 0.12, 4, '#e6cba0');
  for (const [x, z, w, h, wall, skin, top] of [
    [-0.26, -0.44, 0.11, 0.5, '#e9e2d2', 'bands', 'tank'], [-0.42, -0.45, 0.11, 0.36, '#c98a6a', 'bands', 'garden'], [-0.27, -0.63, 0.1, 0.4, '#d8dde2', 'curtain', 'plant'], [0.1, -0.44, 0.11, 0.42, '#f1e9d8', 'grid', 'plant'],
    [0.26, -0.45, 0.11, 0.56, '#dfe6ea', 'curtain', 'pad'], [0.12, -0.64, 0.1, 0.3, '#d9b48c', 'bands', 'tank'], [0.42, -0.42, 0.1, 0.4, '#eceff0', 'bands', 'garden'], [0.3, -0.63, 0.1, 0.36, '#b8604a', 'bands', 'plant'], [0.55, -0.32, 0.09, 0.48, '#cfe0ea', 'curtain', 'pad'],
  ] as const) towerBlock(k, x, TOP, z, { w, d: w * 0.9, h, wall, skin, top });

  // --- The Congress: green dome at the head of the avenue
  k.footprint('structure', () => k.group(xf(-0.7, TOP, -0.2, 1, [0, 0.35, 0]), () => {
    step(k, rectOutline(0, 0.02, 0.32, 0.2), 0, 0.016, '#ece4d2', '#d8ceb8');
    for (const s of [-1, 1]) arcade(k, s * 0.1, 0.016, 0, { w: 0.11, h: 0.1, d: 0.13, n: 4, wall: '#f4ecda', dark: C.windowBlue, lit: true });
    k.add(block(0.11, 0.13, 0.15, 0.003), '#f8f1e0', xf(0, 0.081, 0));
    for (let i = 0; i < 6; i++) k.add(cyl(1, 1, 8), '#fffaf0', xf(-0.045 + i * 0.018, 0.066, 0.086, [0.005, 0.1, 0.005]));
    k.add(block(0.12, 0.014, 0.03, 0.002), '#fffaf0', xf(0, 0.122, 0.085));
    cupola(k, 0, 0.146, 0, 0.062, '#5fa88a', { drum: '#f8f1e0', drumH: 0.07, tall: 1.35 });
  }));

  // --- Plaza de Mayo: the Cabildo, the pink palace, the May Pyramid
  k.footprint('structure', () => k.group(xf(0.13, TOP, 0.13, 1.05), () => {
    const white = '#fffaf0';
    arcade(k, 0, 0, -0.01, { w: 0.2, h: 0.055, d: 0.08, n: 7, wall: white, dark: '#6b4a3a' });
    arcade(k, 0, 0.057, -0.014, { w: 0.2, h: 0.05, d: 0.07, n: 7, wall: white, dark: '#3f8f6a' });
    for (const s of [-1, 1]) k.add(block(0.21, 0.006, 0.05, 0.002), '#c4603c', xf(0, 0.121, -0.014 + s * 0.021, 1, [s * 0.5, 0, 0]));
    k.add(block(0.046, 0.18, 0.046, 0.002), white, xf(0, 0.09, 0.008));
    k.add(cyl(1, 1, 12), '#2a2420', xf(0, 0.15, 0.032, [0.012, 0.002, 0.012], [Math.PI / 2, 0, 0]));
    k.add(cyl(1, 1, 12), '#fff6d8', xf(0, 0.15, 0.0328, [0.01, 0.002, 0.01], [Math.PI / 2, 0, 0]), 'glass');
    k.add(block(0.034, 0.045, 0.034, 0.002), white, xf(0, 0.202, 0.008));
    k.add(box(), '#6b4a3a', xf(0, 0.2, 0.0255, [0.012, 0.026, 0.002]));
    k.add(hemisphere(), '#e07038', xf(0, 0.224, 0.008, [0.022, 0.03, 0.022]));
    k.add(cone(6), '#e8b83a', xf(0, 0.252, 0.008, [0.005, 0.03, 0.005]));
  }));
  k.footprint('structure', () => k.group(xf(0.41, TOP, 0.13, 1.05, [0, -0.25, 0]), () => {
    const rosa = '#f09a9a';
    for (const s of [-1, 1]) {
      house(k, s * 0.075, 0, 0, { w: 0.09, d: 0.1, floors: 3, h: 0.13, bays: 3, kind: 'flat', wall: rosa, roof: '#fff0ea', trim: '#fffaf6', door: '#5a7a6a' });
      k.add(frustum(0.8), '#8a94a0', xf(s * 0.075, 0.148, 0, [0.055, 0.03, 0.06]));
    }
    k.add(block(0.064, 0.15, 0.08, 0.002), '#f3a8a4', xf(0, 0.075, 0));
    k.add(box(), '#7a3a3a', xf(0, 0.045, 0.041, [0.032, 0.09, 0.003]));
    k.add(cyl(1, 1, 14), '#7a3a3a', xf(0, 0.09, 0.041, [0.016, 0.003, 0.016], [Math.PI / 2, 0, 0]));
    k.add(box(), '#fffaf6', xf(0, 0.122, 0.043, [0.066, 0.006, 0.01]));
    pennant(k, 0, 0.15, 0, ['#74acdf', '#ffffff', '#74acdf'], 0.09, 0.05, true);
  }));
  k.footprint('structure', () => { k.add(block(0.022, 0.014, 0.022, 0.002), '#fffaf0', xf(0.27, TOP + 0.012, 0.235)); k.add(cone(4), '#fffaf0', xf(0.27, TOP + 0.018, 0.235, [0.012, 0.07, 0.012], [0, Math.PI / 4, 0])); k.add(bead(), '#fffaf0', xf(0.27, TOP + 0.093, 0.235, [0.005, 0.009, 0.005])); });
  crowd(k, TOP + 0.005, [[0.2, 0.24, 1, '#74acdf'], [0.24, 0.26, 2, '#ffffff'], [0.31, 0.24, 0.4, '#e2345f'], [0.33, 0.26, 3, '#74acdf'], [0.12, 0.25, 1.5, '#ffd23f'], [0.4, 0.25, 1.8, '#2b78c4']], 1.2);

  // --- La Boca: corrugated iron in every colour, and the tango
  const boca = ['#2f86c8', '#f2c12e', '#d8402f', '#3fa65c', '#ee7a2e', '#8a56b0', '#36b0a8', '#e85a8a'];
  ([[0.13, 0.5, 0.1], [0.24, 0.5, 0.05], [0.35, 0.495, 0], [0.46, 0.48, -0.08], [0.57, 0.46, -0.15], [0.64, 0.58, -1.3]] as const).forEach(([x, z, ry], i) => {
    const w = 0.105, floors = 2 + (i % 3 === 1 ? 1 : 0), h = floors * 0.058;
    house(k, x, TOP, z, { w, d: 0.09, floors, h, bays: 3, ry, kind: i % 2 ? 'flat' : 'gable', pitch: 0.3, wall: boca[i], roof: boca[(i + 3) % 8], shutters: boca[(i + 1) % 8], trim: boca[(i + 5) % 8], door: boca[(i + 2) % 8], boxes: i % 2 === 0 });
    k.group(xf(x, TOP, z, 1, [0, ry, 0]), () => {
      for (let q = 0; q < 6; q++) for (const s of [-1, 1]) k.add(box(), boca[i], xf(s * (w / 2 + 0.001), h / 2, -0.038 + q * 0.015, [0.003, h, 0.005]));
      k.add(box(), boca[(i + 4) % 8], xf(0, 0.0605, 0.058, [w, 0.004, 0.028]));
      k.add(box(), boca[(i + 6) % 8], xf(0, 0.075, 0.071, [w, 0.003, 0.002]));
      for (let q = 0; q < 8; q++) k.add(box(), boca[(i + 6) % 8], xf(-w * 0.47 + (q * w * 0.94) / 7, 0.068, 0.071, [0.002, 0.014, 0.002]));
      if (i % 2) crowd(k, 0.063, [[0.02, 0.06, -1.57, boca[(i + 5) % 8]]], 1.1);
    });
  });
  paving(k, rectOutline(0.36, 0.63, 0.5, 0.13, -0.04), TOP, '#d9c8a4');
  for (const [x, z] of [[0.13, 0.6], [0.36, 0.7], [0.58, 0.64]]) k.add(cyl(1, 1, 5), '#4a4038', xf(x, TOP + 0.06, z, [0.0028, 0.12, 0.0028]));
  stringLights(k, v(0.13, TOP + 0.12, 0.6), v(0.36, TOP + 0.12, 0.7), { n: 12, colors: ['#ffe39a', '#ff7aa8', '#7fe0ff'] });
  stringLights(k, v(0.36, TOP + 0.12, 0.7), v(0.58, TOP + 0.12, 0.64), { n: 12, colors: ['#ffe39a', '#ff7aa8', '#7fe0ff'] });
  for (const [x, z, sp, dress] of [[0.27, 0.62, 0.9, '#d8202f'], [0.42, 0.615, -0.8, '#26262b']] as const) {
    k.part(() => {
      const object = Kit.model((m) => {
        crowd(m, 0, [[-0.0125, 0, 0, '#1f1f26'], [0.0125, 0, 3.14, dress]], 1.6);
        m.add(cone(10), dress, xf(0.014, 0, 0, [0.017, 0.038, 0.017]));
      });
      return { object, update: (t) => { object.rotation.y = t * sp + Math.sin(t * 2) * 0.5; object.rotation.z = Math.sin(t * 1.3) * 0.12; } };
    }, xf(x, TOP + 0.007, z));
  }
  crowd(k, TOP + 0.006, [[0.18, 0.66, -0.2, '#3fa65c'], [0.33, 0.69, -1.6, '#ffffff'], [0.48, 0.67, -2.3, '#f2c12e'], [0.35, 0.58, 1.6, '#2b78c4'], [0.52, 0.6, 2.8, '#e85a8a']], 1.2);
  stall(k, 0.21, TOP, 0.76, '#d8402f', { ry: 0.1 }); stall(k, 0.31, TOP, 0.79, '#2f86c8', { ry: 0 });

  // --- The dock: quay walls, brick warehouses, the white swing bridge
  const n = coastAt(outline, DOCK - 0.41, 0.12), s = coastAt(outline, DOCK + 0.41, 0.1);
  const [bx, b0, b1] = [(n.x + s.x) / 2 - 0.02, n.y, s.y];
  // Set across the dock at a slant, so the camera sees its length and not its end.
  const slant = xf(bx, 0, (b0 + b1) / 2, 1, [0, -0.6, 0]).multiply(xf(-bx, 0, -(b0 + b1) / 2));
  k.footprint('structure', () => k.group(slant, () => {
    const mid = (b0 + b1) / 2, dy = TOP + 0.022;
    k.add(block(0.05, 0.01, b1 - b0 + 0.06, 0.002), '#f4f6f8', xf(bx, dy, mid));
    for (const q of [-1, 1]) for (let i = 0; i < 14; i++) k.add(box(), '#ffffff', xf(bx + q * 0.024, dy + 0.013, b0 + (i * (b1 - b0)) / 13, [0.002, 0.018, 0.002]));
    for (const q of [-1, 1]) k.add(box(), '#ffffff', xf(bx + q * 0.024, dy + 0.023, mid, [0.0025, 0.0025, b1 - b0 + 0.04]));
    k.add(cyl(1, 1, 10), '#dfe3e6', xf(bx, TOP / 2 - 0.03, mid + 0.04, [0.024, TOP + 0.08, 0.024]));
    const base = v(bx, dy, mid + 0.05), tip = v(bx, dy + 0.27, mid - 0.13);
    k.add(cyl(0.2, 1, 6), '#ffffff', along(base, tip, 0.012));
    for (let i = 0; i < 9; i++) k.add(cyl(1, 1, 3), '#e6eaee', along(base.clone().lerp(tip, 0.25 + i * 0.09), v(bx, dy, mid + 0.02 - i * 0.022), 0.0011));
  }));
  k.group(slant, () => crowd(k, TOP + 0.028, [[bx, b0 + 0.05, 1.5, '#e2345f'], [bx - 0.01, b1 - 0.06, -1.5, '#ffd23f']], 1.1));
  bob(k, Kit.model((m) => rowboat(m, '#f4f6f8')), 0.95, 0, 0.2, { ry: 0.3, amp: 0.003, roll: 0.03, s: 1.2, sea: true });
  bob(k, Kit.model((m) => rowboat(m, '#d8402f')), 0.86, 0, 0.08, { ry: 2.9, amp: 0.003, roll: 0.03, s: 1.1, sea: true });
  for (const [x, z, ry] of [[0.74, -0.34, 0.35], [0.6, -0.2, 0.3]] as const) house(k, x, TOP, z, { w: 0.13, d: 0.07, floors: 3, h: 0.12, bays: 5, ry, kind: 'gable', pitch: 0.3, wall: '#b4553c', roof: '#6a4a44', trim: '#efdcc0', door: '#3a5a4a' });

  // --- Palermo's park on the left: rose garden, the ceibo, the football pitch
  k.add(block(0.27, 0.006, 0.17, 0.002), '#6fb544', xf(-0.55, TOP + 0.003, 0.29, 1, [0, 0.12, 0]));
  k.group(xf(-0.55, TOP + 0.007, 0.29, 1, [0, 0.12, 0]), () => {
    for (let i = 0; i < 4; i++) k.add(box(), '#82c552', xf(-0.1 + i * 0.066, 0, 0, [0.033, 0.001, 0.165]));
    for (const [x, z, w, d] of [[0, -0.075, 0.24, 0.0025], [0, 0.075, 0.24, 0.0025], [-0.12, 0, 0.0025, 0.15], [0.12, 0, 0.0025, 0.15], [0, 0, 0.0025, 0.15]]) k.add(box(), '#ffffff', xf(x, 0.001, z, [w, 0.001, d]));
    for (const g of [-1, 1]) { for (const p of [-1, 1]) k.add(box(), '#ffffff', xf(g * 0.12, 0.013, p * 0.022, [0.0025, 0.026, 0.0025])); k.add(box(), '#ffffff', xf(g * 0.12, 0.026, 0, [0.0025, 0.0025, 0.046])); }
    crowd(k, 0, [[-0.07, 0.03, 0, '#74acdf'], [-0.03, -0.03, 0.4, '#74acdf'], [0.02, 0.045, -0.4, '#74acdf'], [0.05, -0.01, 3.1, '#d8202f'], [0.085, 0.035, 2.8, '#d8202f'], [-0.105, 0, 0, '#ffd23f'], [0.03, -0.055, 2.5, '#d8202f']], 1.15);
  });
  k.part(() => {
    const object = Kit.model((m) => m.add(bead(), '#ffffff', xf(0, 0, 0, 0.0055)));
    return { object, update: (t) => object.position.set(-0.55 + Math.sin(t * 0.7) * 0.08, TOP + 0.013 + Math.abs(Math.sin(t * 2.1)) * 0.03, 0.29 + Math.sin(t * 1.1) * 0.045) };
  });
  const ceibo = (x: number, z: number, h: number, i: number) => leafy(k, x, TOP, z, h, i, ['#d8302f', '#e8483a', '#c4242c']);
  ceibo(-0.3, 0.24, 0.24, 1);
  bench(k, -0.3, TOP, 0.33, 0); bench(k, -0.42, TOP, 0.44, 0.1);
  // A pond with roses round it.
  pond(k, scaleOutline(ellipseOutline(0.1, 0.066), 1, -0.4, 0.62), TOP, '#4fb0c0', { paint: '#e6dcc4', width: 0.02 });
  for (let i = 0; i < 26; i++) { const a = (i / 26) * Math.PI * 2; k.add(bead(), ['#ff6f91', '#ffffff', '#e2345f', '#ffb3c6'][i % 4], xf(-0.4 + Math.cos(a) * 0.125, TOP + 0.01, 0.62 + Math.sin(a) * 0.09, 0.0125)); }
  crowd(k, TOP, [[-0.24, 0.62, 3, '#ffffff'], [-0.33, 0.74, -1.4, '#8a56b0'], [-0.3, 0.29, 1.57, '#f2c12e']], 1.2);
  french(-0.62, 0.53, 0.12, 0.1, 3, '#f6ead2', 0.3); french(-0.75, 0.42, 0.1, 0.1, 2, '#ecc9a0', 0.6);

  // --- Traffic
  const round = (sgn: number) => [v(-0.078 + sgn * 0.055, Y + 0.002, -0.84), v(-0.08 + sgn * 0.055, Y + 0.002, -0.2), v(-0.08 + sgn * 0.13, Y + 0.002, 0.03), v(-0.08 + sgn * 0.055, Y + 0.002, 0.26), v(-0.066 + sgn * 0.055, Y + 0.002, 0.84)];
  mover(k, Kit.model((m) => bus(m, '#d8302f', 1)), round(-1), { speed: 0.1 });
  mover(k, Kit.model((m) => { m.group(xf(0, 0, 0), () => car(m, '#26262b', { kind: 'taxi' })); m.add(box(), '#ffd23f', xf(-0.006, 0.043, 0, [0.036, 0.003, 0.029])); }), round(1).reverse(), { speed: 0.13 });
  for (const [x, z, c] of [[-0.12, -0.45, '#2b78c4'], [-0.045, -0.62, '#ffffff'], [-0.11, 0.5, '#ffd23f'], [-0.03, 0.62, '#26262b']] as const) k.group(xf(x, Y, z, 1, [0, Math.PI / 2, 0]), () => car(k, c));
  for (const z of [-0.7, -0.35, 0.3, 0.55, 0.78]) for (const q of [-1, 1]) lamp(k, -0.075 + q * 0.088, TOP, z, 0.1);

  // --- Jacarandas down the avenues and through the parks
  const violet = ['#a67ad8', '#b98ae4', '#9468cc'];
  const clear = [awayFrom(julio, 0.115), awayFrom(mayo, 0.06)];
  const free = (x: number, z: number) => clear.every((f) => f(x, z)) && Math.hypot(x + 0.08, z - 0.03) > 0.15 && Math.hypot((x + 0.4) / 1.5, z - 0.62) > 0.13 && !(Math.abs(x + 0.55) < 0.17 && Math.abs(z - 0.29) < 0.11) && !(x > 0.05 && z > 0.05 && z < 0.7);
  for (let i = 0; i < 9; i++) for (const q of [-1, 1]) { const z = 0.24 + i * 0.075; if (q > 0 && z > 0.4 && z < 0.7) continue; leafy(k, -0.07 + q * 0.112, TOP, z, 0.11, i + q, violet); }
  scatter(k, 260, [-0.92, 0.92, -0.92, 0.94], (x, z, i) => leafy(k, x, TOP, z, 0.085 + hash(i, 2) * 0.035, i, i % 3 === 0 ? violet : undefined), { seed: 4, gap: 0.09, clear: 0.02, keep: free });
}
