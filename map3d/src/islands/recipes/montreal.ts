import { C, Kit, TEX, TOP, along, awayFrom, bead, bench, block, box, bus, car, coastAt, cone, crowd, cyl, hash, hemisphere, house, ico, lamp, leafy, massif, mover, traffic, path, paving, pennant, puck, rectOutline, road, sailboat, bob, scatter, slab, smoke, stall, step, stringLights, towerBlock, v, xf } from '../kit';
import { Vector2 } from 'three';

/** A square block narrowing to `t` of its width at the top, unit size, centred. */
const frustum = (t: number) => cyl(t, 1, 4).clone().rotateY(Math.PI / 4);

/**
 * Montréal in October: Mount Royal in full colour under its cross, downtown
 * below it, Notre-Dame's twin towers, the Plateau's painted walk-ups with
 * their outside stairs, the Biosphère, the Olympic tower leaning over its
 * stadium, and the clock tower on the old port.
 */
export function montreal(k: Kit) {
  puck(k, { radius: 0.98, top: '#93c255' });
  const FALL = ['#d8402c', '#e8742c', '#f0b030', '#c4302c', '#ee8f34'];

  // --- Mount Royal, in the leaves, the cross on top
  const height = massif(k, {
    ridges: [[[-0.7, -0.4, 0.14], [-0.48, -0.56, 0.32], [-0.2, -0.6, 0.42], [0.06, -0.62, 0.3], [0.3, -0.62, 0.16]]],
    bounds: [-0.97, 0.66, -0.96, 0.04], slope: 0.95, foot: 0.18, grass: 2, rough: [0.05, 0.03],
    grassPaint: ['#8fae48', '#a8b04a', '#b8a848'],
  });
  const ground = (x: number, z: number) => TOP + Math.max(0, height(x, z));
  const [mx, mz] = [-0.2, -0.56], my = ground(mx, mz);
  k.footprint('structure', () => {
    for (const s of [-1, 1]) k.add(cyl(1, 1, 4), '#e8ecf0', along(v(mx + s * 0.02, my - 0.02, mz), v(mx + s * 0.009, my + 0.3, mz), 0.004));
    for (let i = 0; i < 11; i++) k.add(cyl(1, 1, 3), '#e8ecf0', along(v(mx - 0.018 + i * 0.0008, my + i * 0.026, mz), v(mx + 0.018 - i * 0.0008, my + 0.026 + i * 0.026, mz), 0.002));
    k.add(box(), '#e8ecf0', xf(mx, my + 0.225, mz, [0.15, 0.018, 0.014]));
    k.add(box(), '#e8ecf0', xf(mx, my + 0.3, mz, [0.022, 0.012, 0.014]));
    for (let i = 0; i < 12; i++) k.add(bead(), '#fffbe8', xf(mx, my + 0.03 + i * 0.024, mz + 0.011, 0.0055), 'glass');
    for (let i = 0; i < 9; i++) k.add(bead(), '#fffbe8', xf(mx - 0.068 + i * 0.017, my + 0.225, mz + 0.011, 0.0055), 'glass');
  });
  // The belvedere: a stone terrace over the city, with its chalet.
  const [bx, bz] = [-0.36, -0.36], by = ground(bx, bz) + 0.015;
  k.footprint('structure', () => {
    k.textured(TEX.rock, () => k.add(cyl(1, 1.1, 20), '#cfc4ae', xf(bx, by - 0.035, bz, [0.1, 0.075, 0.075])));
    for (let i = 0; i < 12; i++) { const a = (i / 11) * Math.PI; k.add(box(), '#e6dcc8', xf(bx + Math.cos(a) * 0.095, by + 0.011, bz + Math.sin(a) * 0.07, [0.005, 0.018, 0.005])); }
  });
  house(k, bx, by, bz - 0.03, { w: 0.12, d: 0.05, floors: 1, h: 0.05, bays: 5, wall: '#d8c8a8', roof: '#4f7a6a', pitch: 0.7, stone: true });
  crowd(k, by + 0.002, [[bx - 0.04, bz + 0.045, -1.57, '#2b78c4'], [bx + 0.03, bz + 0.05, -1.4, '#ffd23f']], 1.15);

  // --- Streets
  const Y = TOP + 0.008;
  const sherbrooke = [v(-0.98, Y, 0.02), v(-0.5, Y, 0.06), v(0, Y, 0.06), v(0.5, Y, -0.02), v(0.98, Y, -0.12)];
  const main = [v(-0.12, Y - 0.001, 0.07), v(-0.14, Y - 0.001, 0.4), v(-0.1, Y - 0.001, 0.98)];
  const commune = [v(-0.12, Y - 0.001, 0.62), v(0.3, Y - 0.001, 0.63), v(0.7, Y - 0.001, 0.5)];
  paving(k, rectOutline(0.2, -0.15, 0.62, 0.22, 0.08), TOP, '#c8c4bc', 0.004);
  paving(k, rectOutline(0.14, 0.44, 0.34, 0.2), TOP, '#d8ccb4', 0.005);
  path(k, commune, 0.06, '#c4b8a4');
  road(k, main, 0.06); road(k, sherbrooke, 0.075);

  // --- Downtown, all below the mountain's top as the bylaw says
  for (const [x, z, w, h, wall, skin, top, ry] of [
    [-0.02, -0.14, 0.1, 0.34, '#dfe5ea', 'curtain', 'plant', 0.05], [0.1, -0.2, 0.1, 0.42, '#8f9aa6', 'bands', 'pad', 0.05], [0.22, -0.13, 0.1, 0.3, '#e8dcc4', 'grid', 'tank', 0.05],
    [0.33, -0.21, 0.1, 0.37, '#c9d8e2', 'curtain', 'plant', 0.1], [0.44, -0.14, 0.1, 0.26, '#b7604a', 'grid', 'garden', 0.12],
  ] as const) towerBlock(k, x, TOP, z, { w, d: 0.09, h, wall, skin, top, ry });
  // Place Ville Marie: a cross-shaped slab, its searchlight turning at night.
  k.group(xf(0.22, TOP, -0.3), () => { towerBlock(k, 0, 0, 0, { w: 0.13, d: 0.05, h: 0.46, wall: '#dfe3e6', skin: 'bands', top: 'none' }); towerBlock(k, 0, 0, 0, { w: 0.05, d: 0.13, h: 0.462, wall: '#dfe3e6', skin: 'bands', top: 'none' }); });

  // --- Notre-Dame on Place d'Armes
  k.footprint('structure', () => k.group(xf(0.14, TOP, 0.29, 1.12), () => {
    const st = '#d9cdb2';
    k.add(block(0.15, 0.11, 0.17, 0.003), st, xf(0, 0.055, -0.045));
    for (const s of [-1, 1]) k.add(block(0.092, 0.006, 0.175, 0.002), '#5f7f78', xf(s * 0.037, 0.134, -0.045, 1, [0, 0, -s * 0.6]));
    for (const s of [-1, 1]) {
      k.add(block(0.05, 0.24, 0.05, 0.002), st, xf(s * 0.062, 0.12, 0.05));
      for (const e of [0.075, 0.14, 0.2]) { k.add(box(), e > 0.18 ? '#4a4038' : C.windowBlue, xf(s * 0.062, e, 0.0755, [0.016, 0.036, 0.002]), e > 0.18 ? 'solid' : 'glass'); k.add(box(), '#efe6d0', xf(s * 0.062, e - 0.028, 0.076, [0.052, 0.004, 0.003])); }
      for (const a of [-1, 1]) for (const b of [-1, 1]) k.add(cone(4), '#efe6d0', xf(s * 0.062 + a * 0.021, 0.24, 0.05 + b * 0.021, [0.006, 0.026, 0.006]));
    }
    k.add(block(0.078, 0.15, 0.03, 0.002), st, xf(0, 0.075, 0.052));
    for (let i = 0; i < 3; i++) { const x = (i - 1) * 0.025; k.add(box(), '#4a3a30', xf(x, 0.022, 0.068, [0.016, 0.044, 0.002])); k.add(cone(3), '#4a3a30', xf(x, 0.044, 0.068, [0.0092, 0.014, 0.001])); k.add(box(), '#5f8fd0', xf(x, 0.09, 0.068, [0.013, 0.036, 0.002]), 'glass'); }
    for (let i = 0; i < 6; i++) k.add(cone(4), '#efe6d0', xf(-0.032 + i * 0.0128, 0.15, 0.052, [0.005, 0.014, 0.005]));
    for (let i = 0; i < 5; i++) for (const s of [-1, 1]) k.add(box(), '#5f8fd0', xf(s * 0.0755, 0.06, -0.115 + i * 0.032, [0.002, 0.05, 0.012]), 'glass');
  }));
  k.add(cyl(1, 1, 14), '#c4b89c', xf(0.14, TOP + 0.01, 0.48, [0.028, 0.012, 0.028]));
  k.add(cyl(0.7, 1, 8), '#d9d0ba', xf(0.14, TOP + 0.04, 0.48, [0.012, 0.055, 0.012]));
  k.add(bead(), '#5f8a78', xf(0.14, TOP + 0.078, 0.48, [0.007, 0.015, 0.007]));
  // Caleche, stalls and strollers on the square.
  crowd(k, TOP + 0.005, [[0.05, 0.46, 0, '#e2345f'], [0.07, 0.5, 1.2, '#ffd23f'], [0.21, 0.46, 3, '#2b78c4'], [0.24, 0.5, 2, '#ffffff'], [0.17, 0.52, 1.6, '#3cc9b7'], [0.1, 0.425, -1.5, '#8a4fc0'], [0.02, 0.51, -0.5, '#f47a2c']], 1.2);
  stall(k, 0.02, TOP + 0.005, 0.42, '#c4302c', { goods: ['#e8742c', '#f0b030', '#e8742c'], ry: 0.3 });
  stall(k, 0.27, TOP + 0.005, 0.42, '#2f6fb0', { goods: ['#c4302c', '#7cc04a'], ry: -0.3 });

  // --- The Plateau: painted walk-ups, each with its iron stair to the second floor
  const paint = ['#c4513c', '#5f8fb8', '#e0b04a', '#6f9f6a', '#b7604a', '#8a6aa8', '#e8d8b8', '#d87a5a'];
  const rowhouse = (x: number, z: number, i: number, ry: number) => {
    house(k, x, TOP, z, { w: 0.098, d: 0.095, floors: 3, h: 0.15, bays: 2, ry, kind: 'flat', wall: paint[i % 8], roof: '#4a4f58', trim: '#fff8e8', door: paint[(i + 3) % 8] });
    k.group(xf(x, TOP, z, 1, [0, ry, 0]), () => {
      // A mansard false front in slate or tin.
      k.add(frustum(0.8), ['#5f7f78', '#4a5568', '#7a4a4a'][i % 3], xf(0, 0.168, 0.022, [0.066, 0.036, 0.034]));
      k.add(box(), '#fff8e8', xf(0, 0.0505, 0.058, [0.096, 0.004, 0.024]));
      k.add(box(), '#2f343c', xf(0, 0.068, 0.0695, [0.096, 0.002, 0.002]));
      for (let q = 0; q < 7; q++) k.add(box(), '#2f343c', xf(-0.045 + q * 0.015, 0.06, 0.0695, [0.0015, 0.016, 0.0015]));
      const s = i % 2 ? 1 : -1;
      for (let q = 0; q < 8; q++) k.add(box(), '#5a616b', xf(s * (0.034 - q * 0.0035), 0.0465 - q * 0.0062, 0.074 + q * 0.0062, [0.02, 0.002, 0.007], [0, s * 0.5, 0]));
      for (const e of [-1, 1]) k.add(cyl(1, 1, 3), '#2f343c', along(v(s * 0.034 + e * 0.011, 0.066, 0.072), v(s * 0.0095 + e * 0.011, 0.02, 0.119), 0.0013));
    });
  };
  for (let i = 0; i < 6; i++) rowhouse(-0.8 + i * 0.1, 0.185 + Math.sin(i * 0.5) * 0.004, i, 0);
  for (let i = 0; i < 5; i++) rowhouse(-0.72 + i * 0.1, 0.44, i + 3, 0);
  for (const [x, z] of [[-0.7, 0.33], [-0.5, 0.325], [-0.32, 0.33], [-0.64, 0.585], [-0.44, 0.585], [-0.26, 0.58]]) leafy(k, x, TOP, z, 0.11, Math.round(x * 50) + 60, FALL);
  crowd(k, TOP, [[-0.6, 0.33, 0, '#ffd23f'], [-0.42, 0.34, 3, '#2b78c4'], [-0.54, 0.6, 0.3, '#e2345f'], [-0.35, 0.61, 2.4, '#ffffff']], 1.2);
  path(k, [v(-0.86, Y - 0.002, 0.3), v(-0.5, Y - 0.002, 0.305), v(-0.15, Y - 0.002, 0.305)], 0.032, '#d4c8b0', { reach: 0.1 });
  // Yard with pumpkins, and a bagel shop with its wood oven going.
  for (let i = 0; i < 12; i++) k.add(bead(), i % 3 ? '#ee7a22' : '#f29a3a', xf(-0.5 + hash(i, 1) * 0.2, TOP + 0.007, 0.68 + hash(i, 2) * 0.09, [0.011, 0.0085, 0.011]));
  house(k, -0.27, TOP, 0.7, { w: 0.11, d: 0.09, floors: 1, h: 0.062, bays: 3, wall: '#b7503c', roof: '#5a4a48', pitch: 0.6, awning: '#f0b030', shop: true, chimney: true, ry: 0.1 });
  smoke(k, v(-0.24, TOP + 0.13, 0.69), { height: 0.18, size: 0.012, count: 5 });

  // --- Old port: the clock tower on its quay, a jetty out to sea
  const p = coastAt(k.shore!, 1.02, 0.13);
  k.footprint('structure', () => k.group(xf(p.x, TOP, p.y, 1), () => {
    const w = '#f6f1e6';
    step(k, rectOutline(0, 0, 0.12, 0.1), 0, 0.014, '#ddd2be', '#a89c88');
    k.add(block(0.056, 0.3, 0.056, 0.003), w, xf(0, 0.16, 0));
    for (let i = 0; i < 4; i++) k.add(box(), C.windowBlue, xf(0, 0.06 + i * 0.05, 0.0285, [0.012, 0.026, 0.002]), 'glass');
    k.add(block(0.068, 0.056, 0.068, 0.003), w, xf(0, 0.335, 0));
    for (let i = 0; i < 4; i++) k.group(xf(0, 0.335, 0, 1, [0, (i * Math.PI) / 2, 0]), () => {
      k.add(cyl(1, 1, 16), '#3d4a63', xf(0, 0, 0.0345, [0.025, 0.002, 0.025], [Math.PI / 2, 0, 0]));
      k.add(cyl(1, 1, 16), '#fffbe8', xf(0, 0, 0.0355, [0.022, 0.002, 0.022], [Math.PI / 2, 0, 0]), 'glass');
      k.add(box(), '#26262b', xf(0, 0.007, 0.0372, [0.002, 0.016, 0.001])); k.add(box(), '#26262b', xf(0.005, 0, 0.0372, [0.011, 0.002, 0.001]));
    });
    k.add(cyl(0.7, 1, 12), w, xf(0, 0.378, 0, [0.026, 0.034, 0.026])); k.add(hemisphere(), '#5f8a78', xf(0, 0.394, 0, [0.02, 0.024, 0.02])); k.add(cone(6), '#5f8a78', xf(0, 0.414, 0, [0.004, 0.04, 0.004]));
  }));
  bob(k, Kit.model((m) => sailboat(m, '#ffffff', '#ffffff', '#2f74c8')), 0.5, 0, 1.08, { ry: 0.3, amp: 0.004, roll: 0.03, s: 1.2, sea: true });
  for (const [x, z, w, c] of [[0.0, 0.73, 0.12, '#b9b0a0'], [0.14, 0.735, 0.12, '#c8b898'], [0.32, 0.72, 0.11, '#a8a090']] as const) house(k, x, TOP, z, { w, d: 0.08, floors: 3, h: 0.12, bays: 4, wall: c, stone: true, roof: '#4a5568', pitch: 0.75, chimney: true, shop: true, awning: x > 0.1 && x < 0.2 ? '#2f6fb0' : undefined, trim: '#efe8d8' });
  stringLights(k, v(-0.05, TOP + 0.11, 0.66), v(0.2, TOP + 0.11, 0.665), { n: 12 });
  stringLights(k, v(0.2, TOP + 0.11, 0.665), v(0.4, TOP + 0.11, 0.63), { n: 10 });

  // --- The Biosphère, a geodesic ball in its trees
  const [gx, gz, gr] = [0.52, 0.27, 0.125];
  k.footprint('structure', () => {
    const g = ico(2), pos = g.attributes.position, seen = new Set<string>();
    const key = (a: number, b: number) => [a, b].map((q) => [pos.getX(q), pos.getY(q), pos.getZ(q)].map((c) => c.toFixed(2)).join()).sort().join('|');
    for (let i = 0; i < pos.count; i += 3) for (const [a, b] of [[i, i + 1], [i + 1, i + 2], [i + 2, i]]) {
      const id = key(a, b);
      if (seen.has(id)) continue;
      seen.add(id);
      const A = v(pos.getX(a), pos.getY(a), pos.getZ(a)), B = v(pos.getX(b), pos.getY(b), pos.getZ(b));
      if (A.y < -0.62 && B.y < -0.62) continue;
      for (const q of [A, B]) q.multiplyScalar(gr / q.length()).add(v(gx, TOP + gr * 0.66, gz));
      k.add(cyl(1, 1, 3), '#eef2f4', along(A, B, 0.0021));
    }
    k.add(block(0.09, 0.07, 0.09, 0.003), '#8fb8d0', xf(gx, TOP + 0.045, gz), 'glass');
    k.add(block(0.06, 0.05, 0.12, 0.003), '#dfe6ea', xf(gx, TOP + 0.1, gz));
    k.add(cyl(1, 1, 24), '#c8bfac', xf(gx, TOP + 0.004, gz, [0.11, 0.008, 0.11]));
  });

  // --- The Olympic stadium and its leaning tower
  const [ox, oz] = [0.7, 0.02 - 0.02];
  k.footprint('structure', () => k.group(xf(ox + 0.02, TOP, oz - 0.32, 1), () => {
    k.add(cyl(0.72, 1, 32), '#e8e6e0', xf(0, 0.035, 0, [0.17, 0.07, 0.125]));
    for (let i = 0; i < 24; i++) { const a = (i / 24) * Math.PI * 2; k.add(cyl(1, 1, 4), '#cfcdc6', along(v(Math.cos(a) * 0.172, 0, Math.sin(a) * 0.127), v(Math.cos(a) * 0.118, 0.077, Math.sin(a) * 0.087), 0.0045)); }
    k.add(cyl(1, 1, 32), '#f8f8f4', xf(0, 0.07, 0, [0.118, 0.01, 0.086]));
    // The tower: a curved back leaning out over the roof, cables down to it.
    const tip = v(-0.03, 0.34, 0), foot = v(0.19, 0, 0);
    const o: Vector2[] = [];
    for (let i = 0; i <= 10; i++) { const t = i / 10; o.push(new Vector2(foot.x + 0.035 - t * t * 0.21, -t * 0.345)); }
    for (let i = 10; i >= 0; i--) { const t = i / 10; o.push(new Vector2(foot.x - 0.04 - t * 0.02 - t * t * 0.17, -t * 0.32)); }
    k.add(slab(o, -0.022, 0.022, 0.004).rotateX(Math.PI / 2), '#f3f1ea');
    k.add(box(), C.windowBlue, xf(0.012, 0.315, 0, [0.05, 0.016, 0.05], [0, 0, -0.7]), 'glass');
    for (let i = 0; i < 9; i++) { const a = Math.PI * 0.55 + (i / 8) * Math.PI * 0.9; k.add(cyl(1, 1, 3), '#d8dade', along(v(tip.x + 0.02, tip.y - 0.03, 0), v(Math.cos(a) * 0.075, 0.076, Math.sin(a) * 0.055), 0.0012)); }
  }));

  // --- Traffic, cyclists, lamps
  traffic(k, Kit.model((m) => bus(m, '#2f74c8')), sherbrooke.map((q) => v(q.x * 0.9, Y + 0.002, q.z + 0.018)), { speed: 0.09 });
  traffic(k, Kit.model((m) => car(m, '#d8402c')), sherbrooke.map((q) => v(q.x * 0.88, Y + 0.002, q.z - 0.018)).reverse(), { speed: 0.12 });
  const bike = (c: string) => Kit.model((m) => {
    for (const x of [-0.013, 0.013]) m.add(cyl(1, 1, 10), '#26262b', xf(x, 0.009, 0, [0.009, 0.0022, 0.009], [Math.PI / 2, 0, 0]));
    m.add(box(), c, xf(0, 0.017, 0, [0.026, 0.003, 0.003])); m.add(bead(), c, xf(-0.002, 0.036, 0, [0.0085, 0.013, 0.008], [0, 0, -0.3]));
    m.add(bead(), '#d9a27a', xf(0.004, 0.054, 0, 0.007)); m.add(bead(), '#ffffff', xf(0.003, 0.058, 0, [0.008, 0.005, 0.008]));
    m.add(cyl(1, 1, 4), '#3a4152', xf(0.001, 0.02, 0, [0.003, 0.02, 0.006]));
  });
  mover(k, bike('#f0b030'), [v(-0.14, Y, 0.14), v(-0.158, Y, 0.4), v(-0.12, Y, 0.86)], { speed: 0.09 });
  mover(k, bike('#3cc9b7'), [v(-0.08, Y, 0.63), v(0.3, Y, 0.64), v(0.6, Y, 0.55)], { speed: 0.07 });
  for (const [x, z] of [[-0.19, 0.12], [-0.08, 0.2], [-0.2, 0.52], [-0.06, 0.58], [0.3, 0.58], [0.46, 0.54], [0.03, 0.14], [0.35, 0.1], [-0.4, 0.12]]) lamp(k, x, TOP, z, 0.09);
  bench(k, 0.42, TOP, 0.42, -0.3); bench(k, 0.6, TOP, 0.43, 0.2);
  pennant(k, 0.33, TOP, 0.35, ['#d8202f', '#ffffff', '#ffffff', '#d8202f'], 0.17, 0.075);
  k.add(bead(), '#d8202f', xf(0.3675, TOP + 0.147, 0.352, [0.01, 0.011, 0.002]));

  // --- Leaves: thick on the mountain, dotted through town
  const puff = (x: number, z: number, i: number) => {
    const y = ground(x, z) - 0.006, c = i % 7 === 0 ? '#6f9f45' : FALL[(i + Math.floor(x * 6 + 9)) % 5], h = 0.075 + hash(i, 3) * 0.035;
    k.add(cyl(1, 1, 4), '#7a5638', xf(x, y + h * 0.25, z, [0.0035, h * 0.5, 0.0035]));
    k.add(bead(), c, xf(x, y + h * 0.68, z, [h * 0.32, h * 0.36, h * 0.32], [0, i, 0]));
    k.add(bead(), c, xf(x + h * 0.16, y + h * 0.52, z + h * 0.12, h * 0.22));
  };
  scatter(k, 700, [-0.94, 0.5, -0.92, 0.0], puff, { gap: 0.052, clear: 0.012, keep: (x, z) => height(x, z) > 0.012 });
  const clear = [awayFrom(sherbrooke, 0.065), awayFrom(main, 0.055), awayFrom(commune, 0.05)];
  scatter(k, 260, [-0.92, 0.94, -0.6, 0.94], (x, z, i) => leafy(k, x, TOP, z, 0.085 + hash(i, 5) * 0.03, i, i % 4 ? FALL : undefined), { seed: 6, gap: 0.082, clear: 0.02, keep: (x, z) => clear.every((f) => f(x, z)) && height(x, z) < 0.01 && !(x > -0.04 && x < 0.34 && z > 0.36 && z < 0.56) && !(x > -0.52 && x < -0.18 && z > 0.6 && z < 0.8) && !(x < -0.12 && z > 0.24 && z < 0.4) });
}
