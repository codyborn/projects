import { Vector2 } from 'three';
import { C, Kit, TEX, along, bead, blobOutline, block, bob, box, cone, crowd, cyl, fanPalm, fountain, hash, hipRoof, house, lamp, lobe, parasol, path, plateau, pond, puck, rockGeo, scaleOutline, slab, sphere, step, stringLights, v, xf, yacht, parapet, pennant, coastAt } from '../kit';

/**
 * Antibes on Fête de la Musique: Fort Carré on its rise, the old town and the
 * Grimaldi towers behind the sea wall, sailing boats in Port Vauban, and a
 * sound system in the square with the whole town dancing.
 */
export function antibes(k: Kit) {
  const BEACH = 0.17;
  const HIGH = 0.36;
  puck(k, { radius: 0.97, top: '#f0d596', side: '#d9b36a', sideDark: C.sandDark, topY: BEACH });
  const land = scaleOutline(blobOutline(k.rand, 0.84, 0.05, 56), 1, -0.02, -0.12);
  plateau(k, land, BEACH - 0.05, HIGH, '#e6d6b4', '#c9ab77');
  const wallStone = '#e2c48c';
  // The ramparts: dressed stone all round the front, bastions at the corners.
  const front = Array.from({ length: 25 }, (_, i) => coastAt(land, Math.PI * (1.04 - (i / 24) * 1.12), 0));
  k.textured(TEX.rock, () => k.add(slab(scaleOutline(land, 1.012), BEACH - 0.02, HIGH - 0.016, 0.004, -0.02), wallStone));
  parapet(k, front.map((p) => v(p.x * 0.985, HIGH - 0.004, p.y * 0.985)), 0.024, 0.02, '#ecd3a0');
  for (const i of [3, 12, 21]) {
    const p = front[i];
    k.textured(TEX.rock, () => k.add(cyl(0.9, 1, 16), '#d9ba80', xf(p.x, (BEACH + HIGH) / 2 + 0.01, p.y, [0.062, HIGH - BEACH + 0.05, 0.062])));
    k.add(cyl(1, 1, 16), '#f0dcae', xf(p.x, HIGH + 0.036, p.y, [0.06, 0.01, 0.06]));
    for (let q = 0; q < 10; q++) k.add(box(), '#f0dcae', xf(p.x + Math.cos(q * 0.628) * 0.054, HIGH + 0.048, p.y + Math.sin(q * 0.628) * 0.054, [0.01, 0.016, 0.018], [0, -q * 0.628, 0]));
  }

  // --- Fort Carré: a four-pointed star round a drum, up on a green rise
  const fx = 0.44, fz = -0.4;
  const rise = lobe(k, fx, fz, 0.38, 0.32, 2, 48);
  step(k, rise, HIGH, HIGH + 0.05, '#8cc04c', '#b99f6c', true);
  const rise2 = lobe(k, fx, fz, 0.31, 0.26, 2.6, 48);
  step(k, rise2, HIGH + 0.05, HIGH + 0.1, '#7fb544', '#b99f6c', true);
  const fy = HIGH + 0.1;
  const star = (r: number, waist: number) => Array.from({ length: 8 }, (_, i) => {
    const a = (i / 8) * Math.PI * 2 + 0.25;
    const q = i % 2 ? waist : r;
    return new Vector2(fx + Math.cos(a) * q, fz + Math.sin(a) * q);
  });
  k.textured(TEX.rock, () => k.add(slab(star(0.25, 0.115), fy - 0.01, fy + 0.13, 0.004, -0.12), wallStone));
  k.add(slab(star(0.256, 0.118), fy + 0.122, fy + 0.132, 0.002), '#f0dcae');
  k.textured(TEX.rock, () => k.add(cyl(0.94, 1, 24), '#ecd29c', xf(fx, fy + 0.19, fz, [0.098, 0.15, 0.098])));
  k.add(cyl(1, 1, 24), '#f6e4ba', xf(fx, fy + 0.27, fz, [0.1, 0.014, 0.1]));
  for (let i = 0; i < 16; i++) {
    const a = (i / 16) * Math.PI * 2;
    k.add(box(), '#f0dcae', xf(fx + Math.cos(a) * 0.092, fy + 0.284, fz + Math.sin(a) * 0.092, [0.012, 0.016, 0.016], [0, -a, 0]));
    if (i % 2) k.add(box(), C.windowBlue, xf(fx + Math.cos(a) * 0.096, fy + 0.215, fz + Math.sin(a) * 0.096, [0.006, 0.022, 0.011], [0, -a, 0]), 'glass');
  }
  pennant(k, fx, fy + 0.27, fz, ['#2f4fb5', '#ffffff', '#e23a3a'], 0.17, 0.085);

  // --- The old town, packed behind the ramparts, with the Grimaldi towers
  const walls = ['#f3c98b', '#eeb07a', '#f6e0b0', '#e99f7c', '#f7ecd2', '#edc26f'];
  const shutters = ['#4f8fb0', '#6ea58a', '#7d9cc4', '#a8563e', '#3f7f86'];
  const rows: [number, number, number, number, number][] = [
    [-0.72, -0.38, 0.13, 2, 0.5], [-0.58, -0.5, 0.13, 3, 0.25], [-0.43, -0.56, 0.12, 3, 0.1], [-0.12, -0.63, 0.12, 3, -0.05], [0.02, -0.62, 0.12, 2, -0.1],
    [-0.75, -0.2, 0.12, 3, 0.35], [-0.61, -0.3, 0.12, 2, 0.2], [-0.13, -0.46, 0.13, 2, -0.1], [0.02, -0.44, 0.11, 3, 0],
    [-0.77, -0.02, 0.12, 2, 0.3], [-0.63, -0.09, 0.12, 3, 0.15], [-0.49, -0.14, 0.12, 2, 0.05], [-0.09, -0.28, 0.11, 3, -0.1],
  ];
  rows.forEach(([x, z, w, floors, ry], i) =>
    house(k, x, HIGH, z, {
      w, d: 0.1, floors, ry, bays: 3, h: floors * 0.058,
      wall: walls[i % walls.length], roof: ['#d9663c', '#cf5a35', '#e07a48'][i % 3], shutters: shutters[i % shutters.length],
      pitch: 0.38, chimney: i % 3 === 0, boxes: i > 8, awning: i > 8 ? ['#e2542c', '#2f86b8', '#f0b02c'][i % 3] : undefined, shop: i > 8,
    }),
  );
  const tower = (x: number, z: number, w: number, h: number) => {
    k.textured(TEX.rock, () => k.add(block(w, h, w, 0.004), '#d9b880', xf(x, HIGH + h / 2, z)));
    k.add(block(w + 0.012, 0.014, w + 0.012, 0.002), '#ead09c', xf(x, HIGH + h, z));
    for (let i = 0; i < 4; i++) for (const s of [-1, 1]) {
      const o = -w / 2 + ((i + 0.5) * w) / 4;
      k.add(box(), '#ead09c', xf(x + o, HIGH + h + 0.014, z + s * (w / 2), [w / 7, 0.018, 0.01]));
      k.add(box(), '#ead09c', xf(x + s * (w / 2), HIGH + h + 0.014, z + o, [0.01, 0.018, w / 7]));
    }
    for (const u of [0.35, 0.62, 0.85]) {
      k.add(box(), '#f7e8c4', xf(x, HIGH + h * u, z + w / 2, [0.019, 0.033, 0.004]));
      k.add(box(), C.windowBlue, xf(x, HIGH + h * u, z + w / 2 + 0.001, [0.013, 0.027, 0.005]), 'glass');
    }
  };
  k.footprint('structure', () => tower(-0.34, -0.38, 0.1, 0.46));
  k.footprint('structure', () => tower(-0.28, -0.6, 0.085, 0.36));
  // The cathedral's ochre front beside the first tower.
  k.footprint('structure', () => {
    k.add(block(0.13, 0.17, 0.16, 0.004), '#e8a55c', xf(-0.45, HIGH + 0.085, -0.33));
    k.group(xf(-0.45, HIGH + 0.17, -0.33, 1, [0, Math.PI / 2, 0]), () => k.add(hipRoof(0.17, 0.14, 0.05), '#cf5a35'));
    k.add(cyl(1, 1, 16), '#fff0cf', xf(-0.45, HIGH + 0.13, -0.249, [0.02, 0.006, 0.02], [Math.PI / 2, 0, 0]));
    k.add(cyl(1, 1, 16), C.windowBlue, xf(-0.45, HIGH + 0.13, -0.247, [0.015, 0.006, 0.015], [Math.PI / 2, 0, 0]), 'glass');
    k.add(box(), '#7a4626', xf(-0.45, HIGH + 0.035, -0.249, [0.032, 0.07, 0.005]));
    for (const s of [-1, 1]) k.add(box(), '#fbe2b4', xf(-0.45 + s * 0.052, HIGH + 0.085, -0.249, [0.014, 0.17, 0.008]));
  });

  // --- Port Vauban: a stone basin with sailing boats on their moorings
  const basin = lobe(k, 0.5, 0.16, 0.31, 0.19, 0.6, 48);
  k.add(slab(scaleOutline(basin, 1), HIGH - 0.01, HIGH + 0.014, 0.004), '#cbb894');
  pond(k, lobe(k, 0.5, 0.16, 0.285, 0.165, 0.6, 48), HIGH + 0.011, '#2b9fc9');
  for (const [x, ry, s] of [[0.33, 0.2, 1], [0.46, 0.05, 1.15], [0.59, -0.05, 1], [0.7, -0.25, 0.9]]) {
    const boat = Kit.model((m) => {
      const hull = [[0.075, 0], [0.04, 0.02], [-0.055, 0.019], [-0.06, 0], [-0.055, -0.019], [0.04, -0.02]].map(([a, b]) => new Vector2(a, b));
      m.add(slab(hull, -0.004, 0.022, 0.004, 0.25), '#fbfaf4');
      m.add(slab(scaleOutline(hull, 1.01), 0.01, 0.014, 0.001), s > 1 ? '#1f4f8f' : '#c4322a');
      m.add(slab(scaleOutline(hull, 0.86), 0.02, 0.024, 0.001), '#c98f55');
      m.add(block(0.045, 0.012, 0.018, 0.004), '#fbfaf4', xf(-0.004, 0.028, 0));
      m.add(cyl(1, 1, 5), '#dfe3e6', xf(0.012, 0.115, 0, [0.0018, 0.19, 0.0018]));
      m.add(cyl(1, 1, 6), '#2a5a9a', xf(-0.02, 0.044, 0, [0.0045, 0.062, 0.0045], [0, 0, Math.PI / 2]));
      for (const x1 of [0.074, -0.058]) m.add(cyl(1, 1, 3), '#aab0b5', along(v(x1, 0.022, 0), v(0.012, 0.205, 0), 0.0008));
    });
    boat.scale.setScalar(s);
    bob(k, boat, x, HIGH + 0.014, 0.12, { ry: Math.PI / 2 + ry, amp: 0.0015, roll: 0.025 });
  }
  // Pontoons between the berths, and a lighthouse at the harbour mouth.
  for (const x of [0.395, 0.525, 0.645]) k.add(box(), '#b98a5a', xf(x, HIGH + 0.018, 0.07, [0.014, 0.006, 0.14]));
  k.footprint('structure', () => {
    k.add(cyl(0.72, 1, 14), '#fbfaf4', xf(0.78, HIGH + 0.09, 0.24, [0.024, 0.18, 0.024]));
    k.add(cyl(0.9, 1, 14), '#d8432c', xf(0.78, HIGH + 0.11, 0.24, [0.0225, 0.035, 0.0225]));
    k.add(cyl(1, 1, 14), '#3a3f48', xf(0.78, HIGH + 0.182, 0.24, [0.026, 0.005, 0.026]));
    k.add(cyl(1, 1, 10), '#ffe39a', xf(0.78, HIGH + 0.198, 0.24, [0.013, 0.028, 0.013]), 'glass');
    k.add(cone(12), '#d8432c', xf(0.78, HIGH + 0.212, 0.24, [0.018, 0.02, 0.018]));
  });

  // --- The square: a DJ, far too much bass, and everyone out dancing
  const sx = -0.32, sz = 0.24;
  const y = HIGH;
  k.add(slab(lobe(k, sx, sz + 0.12, 0.36, 0.24, 1.4, 44), y - 0.01, y + 0.0095, 0.002), '#d8c49c');
  k.group(xf(sx, y + 0.002, sz, 1, [0, 0.05, 0]), () => {
    k.add(block(0.27, 0.03, 0.12, 0.003), '#4a4452', xf(0, 0.015, 0));
    for (const s of [-1, 1]) for (const d of [-1, 1]) k.add(cyl(1, 1, 6), '#9aa0a8', xf(s * 0.13, 0.1, d * 0.055, [0.004, 0.17, 0.004]));
    k.add(block(0.29, 0.008, 0.14, 0.002), '#7d3fb0', xf(0, 0.188, 0));
    for (let i = 0; i < 9; i++) k.add(box(), i % 2 ? '#ffffff' : '#c23f8f', xf(-0.128 + i * 0.032, 0.18, 0.07, [0.032, 0.016, 0.003]));
    k.add(box(), '#2d2838', xf(0, 0.105, -0.056, [0.25, 0.15, 0.003]));
    for (let i = 0; i < 6; i++) k.add(box(), ['#ff4fa3', '#ffd23f', '#3cc9b7'][i % 3], xf(-0.09 + i * 0.036, 0.105, -0.053, [0.012, 0.03 + (i % 3) * 0.024, 0.003]), 'glass');
    // Four big stacks, cones and all.
    for (const x of [-0.108, -0.066, 0.066, 0.108]) for (let j = 0; j < 2; j++) {
      k.add(block(0.037, 0.05, 0.034, 0.003), '#24222a', xf(x, 0.056 + j * 0.052, 0.036));
      k.add(cyl(1, 1, 12), '#6a40c0', xf(x, 0.05 + j * 0.052, 0.0545, [0.0125, 0.003, 0.0125], [Math.PI / 2, 0, 0]));
      k.add(cyl(1, 1, 10), '#e8e4f0', xf(x, 0.05 + j * 0.052, 0.0565, [0.005, 0.003, 0.005], [Math.PI / 2, 0, 0]));
      k.add(cyl(1, 1, 8), '#ffb13b', xf(x, 0.072 + j * 0.052, 0.0545, [0.005, 0.003, 0.005], [Math.PI / 2, 0, 0]));
    }
    k.add(block(0.07, 0.034, 0.03, 0.003), '#f0f0f4', xf(0, 0.047, 0.03));
    for (const s of [-1, 1]) k.add(cyl(1, 1, 12), '#24222a', xf(s * 0.018, 0.066, 0.03, [0.012, 0.004, 0.012]));
  });
  crowd(k, y + 0.03, [[sx, sz - 0.004, -1.57, '#ffd23f']], 1.3);
  const dancers: [number, number, number, string][] = [];
  const jackets = ['#e2345f', '#2b78c4', '#ffd23f', '#3cc9b7', '#f47a2c', '#ffffff', '#8a4fc0', '#4fa83a'];
  for (let i = 0; i < 38; i++) {
    const a = hash(i, 4) * Math.PI * 2, r = Math.sqrt(hash(i, 5));
    dancers.push([sx + Math.cos(a) * r * 0.25, sz + 0.185 + Math.sin(a) * r * 0.085, 1.57 + (hash(i, 6) - 0.5) * 1.4, jackets[i % 8]]);
  }
  // They bounce: two halves of the crowd, half a beat apart.
  for (const half of [0, 1]) {
    const people = Kit.model((m) => crowd(m, 0, dancers.filter((_, i) => i % 2 === half), 1.2));
    k.part(() => {
      const object = people.clone();
      return { object, update: (t) => void (object.position.y = y + 0.004 + Math.abs(Math.sin(t * 6.5 + half * 1.57)) * 0.012) };
    });
  }
  const posts = [[-0.68, 0.16], [-0.62, 0.46], [-0.3, 0.6], [0.0, 0.5], [0.02, 0.2]];
  for (const [x, z] of posts) k.add(cyl(1, 1, 6), '#5a4a3c', xf(x, y + 0.075, z, [0.0035, 0.15, 0.0035]));
  posts.forEach(([x, z], i) => {
    const [u, w] = posts[(i + 1) % posts.length];
    if (i < 4) stringLights(k, v(x, y + 0.15, z), v(u, y + 0.15, w), { n: 14, sag: 0.03, colors: ['#ffe39a', '#ff7aa8', '#7fe0ff', '#ffe39a'], size: 0.0075 });
  });
  for (const [x, z, c] of [[-0.02, 0.0, '#e2542c'], [0.08, -0.06, '#2f86b8'], [0.09, 0.05, '#f0b02c'], [0.1, 0.22, '#e2542c'], [0.12, 0.33, '#2f86b8'], [0.24, 0.46, '#f0b02c']] as const) parasol(k, x, y, z, c, 1.1);

  // --- Below the ramparts: the beach, bathers, a yacht at anchor
  for (const [x, z, c] of [[-0.5, 0.79, '#e2542c'], [-0.34, 0.85, '#ffffff'], [-0.18, 0.88, '#2f86b8'], [0.0, 0.88, '#f0b02c'], [0.17, 0.87, '#e2542c'], [0.33, 0.83, '#3cc9b7']] as const) {
    k.group(xf(x, BEACH, z), () => {
      k.add(cyl(1, 1, 5), '#f4ead6', xf(0, 0.045, 0, [0.0025, 0.09, 0.0025]));
      k.add(cyl(0.06, 1, 8), c, xf(0, 0.09, 0, [0.046, 0.022, 0.046]));
      k.add(box(), i2(x), xf(0.045, 0.003, 0.012, [0.022, 0.004, 0.056]));
    });
  }
  crowd(k, BEACH, [[-0.42, 0.83, 1, '#f1c29a'], [-0.08, 0.91, 1.8, '#e2345f'], [0.09, 0.9, 1.2, '#2b78c4'], [0.25, 0.88, 2, '#ffd23f']], 1.2);
  for (const [x, z, s] of [[0.52, 0.72, 0.035], [0.6, 0.66, 0.045], [0.67, 0.58, 0.035], [-0.66, 0.66, 0.036], [-0.74, 0.56, 0.044]]) k.textured(TEX.rock, () => k.add(rockGeo(), '#cdb58a', xf(x, BEACH + s * 0.3, z, s, [0, x * 9, 0])));
  bob(k, Kit.model(yacht, 'antibes-yacht'), 0.98, 0, 0.78, { ry: 0.5, amp: 0.004, roll: 0.02, s: 0.95, sea: true });

  path(k, [v(0.12, y + 0.009, -0.34), v(0.13, y + 0.009, -0.1), v(0.12, y + 0.009, 0.2), v(0.2, y + 0.009, 0.44)], 0.06, '#cdb88e', { fit: false });
  // Place Nationale: a fountain under the plane trees, market stalls either side.
  fountain(k, -0.2, y + 0.006, 0.02, 0.055, '#efe0bc');
  for (const [x, z] of [[-0.34, 0.03], [-0.29, -0.09], [-0.12, -0.09], [-0.07, 0.04]]) {
    k.add(cyl(0.7, 1, 6), '#b9a88a', xf(x, y + 0.045, z, [0.006, 0.09, 0.006]));
    for (const [a, b, c, r] of [[0, 0.105, 0, 0.036], [0.022, 0.09, 0.012, 0.026], [-0.022, 0.092, -0.008, 0.027], [0, 0.092, -0.024, 0.024]]) k.add(bead(), a > 0 ? '#7dbb4c' : '#6aa842', xf(x + a, y + b, z + c, r));
  }
  for (const [x, z, c] of [[-0.5, 0.08, '#2f86b8'], [-0.6, 0.1, '#e2542c'], [-0.42, -0.02, '#f0b02c'], [0.0, -0.12, '#3ca06a']] as const) {
    k.group(xf(x, y + 0.004, z), () => {
      k.add(block(0.07, 0.022, 0.03, 0.002), '#b07440', xf(0, 0.014, 0));
      for (let i = 0; i < 6; i++) k.add(bead(), ['#e0412f', '#ffd23f', '#7cc04a', '#f47a2c'][i % 4], xf(-0.027 + i * 0.011, 0.028, 0.002, 0.0058));
      for (const s of [-1, 1]) k.add(cyl(1, 1, 4), '#e4dfd4', xf(s * 0.033, 0.035, -0.012, [0.0016, 0.07, 0.0016]));
      for (let i = 0; i < 6; i++) k.add(box(), i % 2 ? '#fff8ec' : c, xf(-0.03 + i * 0.0122, 0.066, 0.002, [0.0122, 0.003, 0.046], [0.3, 0, 0]));
    });
  }
  crowd(k, y + 0.004, [[-0.47, 0.13, -1.5, '#ffffff'], [-0.58, 0.15, -1.7, '#e2345f'], [-0.16, 0.09, 2.8, '#2b78c4'], [-0.25, -0.04, 0.4, '#ffd23f'], [0.02, -0.06, -1.6, '#4fa83a'], [0.06, 0.12, 1.2, '#f47a2c']], 1.2);
  for (const [x, z] of [[0.17, -0.2], [0.17, 0.02], [0.18, 0.3], [0.32, 0.42], [0.5, 0.42]]) lamp(k, x, y, z, 0.1);
  for (const [x, z, h] of [[0.2, -0.12, 0.27], [0.19, 0.1, 0.24], [0.38, 0.46, 0.22], [0.5, 0.45, 0.25], [0.62, 0.38, 0.2], [0.27, 0.36, 0.21]]) fanPalm(k, x, y, z, h, x * 15);
  // Umbrella pines and cypresses round the fort.
  for (const [x, z, h] of [[0.74, -0.24, 0.17], [0.7, -0.38, 0.16], [0.2, -0.42, 0.15], [0.3, -0.18, 0.13], [0.62, -0.16, 0.13]]) {
    k.add(cyl(0.7, 1, 6), '#8a5a38', xf(x, HIGH + 0.04 + h * 0.35, z, [0.007, h * 0.8, 0.007]));
    k.add(sphere(), '#4d8f3c', xf(x, HIGH + 0.04 + h * 0.85, z, [h * 0.42, h * 0.17, h * 0.4]));
    k.add(sphere(), '#5da346', xf(x + 0.01, HIGH + 0.045 + h * 0.93, z + 0.01, [h * 0.28, h * 0.12, h * 0.26]));
  }
}

const i2 = (x: number) => ['#ff7aa8', '#7fd0e8', '#fff1c0'][Math.abs(Math.round(x * 20)) % 3];
