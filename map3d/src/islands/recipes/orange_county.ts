import { Vector3 } from 'three';
import { C, Kit, TEX, bead, blobOutline, block, bob, box, coastAt, cone, crowd, cyl, fanPalm, flames, hash, house, kenney, lamp, traffic, noise, parasol, path, plateau, puck, road, rockGeo, sailboat, scaleOutline, slab, smoke, v, xf } from '../kit';

/**
 * Orange County: tile-roofed houses on the bluff, Coast Highway under the
 * palms, and the beach below, with its pier, lifeguard tower, volleyball,
 * bonfires and surfers out past the break.
 */
export function orange_county(k: Kit) {
  const BEACH = 0.14;
  const HIGH = 0.38;
  puck(k, { radius: 0.97, top: '#f4dca2', side: '#e0b868', sideDark: C.sandDark, topY: BEACH });
  const land = scaleOutline(blobOutline(k.rand, 0.82, 0.07, 56, [1.08, 0.78]), 1, 0, -0.27);
  // Sandstone bluff, scalloped by the weather, with a green top.
  k.textured(TEX.rock, () => k.add(slab(scaleOutline(land, 1.015, 0, 0), BEACH - 0.02, HIGH - 0.05, 0.02, -0.05), '#d9a868'));
  plateau(k, land, BEACH, HIGH, '#8fca52', '#d9a868');
  for (let i = 0; i < 34; i++) {
    const p = coastAt(land, Math.PI * (0.02 + (i / 33) * 0.96));
    const s = 0.03 + hash(i, 1) * 0.028;
    k.textured(TEX.rock, () => k.add(rockGeo(), ['#dfae6e', '#cf9c5c', '#e8bc80'][i % 3], xf(p.x * 1.03, BEACH + 0.03 + hash(i, 2) * 0.08, p.y + 0.02, [s, s * (1.5 + hash(i, 3)), s * 0.7], [0, i, 0])));
    // Ice plant spilling over the edge.
    if (i % 3 === 0) k.add(bead(), i % 2 ? '#e0559a' : '#6fae45', xf(p.x, HIGH - 0.012, p.y + 0.005, [0.036, 0.02, 0.022]));
  }

  // --- The neighbourhood
  const roofs = ['#d2633a', '#c65630', '#dc7446'];
  const walls = ['#fbf3e2', '#f6e2bd', '#ffffff', '#f3d3b0', '#eef1ea'];
  const homes: [number, number, number, number, number, 'gable' | 'hip' | 'front'][] = [
    [-0.62, -0.62, 0.17, 2, 0.2, 'hip'], [-0.36, -0.72, 0.17, 2, 0.1, 'gable'], [-0.1, -0.76, 0.18, 1, 0, 'hip'], [0.18, -0.75, 0.17, 2, -0.05, 'gable'], [0.45, -0.68, 0.17, 2, -0.15, 'hip'], [0.68, -0.52, 0.15, 1, -0.3, 'gable'],
    [-0.72, -0.36, 0.15, 1, 0.15, 'gable'], [-0.46, -0.41, 0.17, 2, 0.08, 'hip'], [0.42, -0.4, 0.17, 1, -0.08, 'hip'], [0.68, -0.29, 0.15, 2, -0.12, 'gable'],
  ];
  homes.forEach(([x, z, w, floors, ry, kind], i) => {
    house(k, x, HIGH, z, { w, d: 0.12, floors, ry, bays: 3, h: floors * 0.062, kind, pitch: 0.36, wall: walls[i % 5], roof: roofs[i % 3], shutters: i % 2 ? '#4f8fb0' : undefined, boxes: i % 3 === 0, door: ['#2f86b8', '#c4532c', '#3f8f6a'][i % 3] });
    // A garage wing beside each house and a pool or hedge in front.
    k.group(xf(x, HIGH, z, 1, [0, ry, 0]), () => {
      k.add(block(0.07, 0.05, 0.08, 0.003), walls[(i + 1) % 5], xf(w / 2 + 0.034, 0.025, 0.022));
      k.add(box(), roofs[i % 3], xf(w / 2 + 0.034, 0.053, 0.022, [0.082, 0.007, 0.092]));
      k.add(box(), '#e9e2d2', xf(w / 2 + 0.034, 0.02, 0.0625, [0.052, 0.036, 0.003]));
      for (let q = 0; q < 3; q++) k.add(box(), '#cfc6b2', xf(w / 2 + 0.034, 0.011 + q * 0.01, 0.0645, [0.052, 0.0014, 0.002]));
      k.add(box(), '#dcd4c2', xf(w / 2 + 0.034, 0.002, 0.09, [0.05, 0.003, 0.052]));
      if (i % 2) {
        k.add(block(0.082, 0.008, 0.048, 0.003), '#f7f3ea', xf(-w * 0.2, 0.002, 0.108));
        k.add(box(), C.pool, xf(-w * 0.2, 0.0075, 0.108, [0.07, 0.001, 0.036]), 'water');
      } else for (let q = 0; q < 5; q++) k.add(bead(), ['#4f9a3a', '#e0559a', '#5cab42'][q % 3], xf(-w * 0.45 + q * 0.022, 0.009, 0.09, 0.0125));
    });
  });
  // The mission: white bell wall with its arches, right in the middle.
  k.footprint('structure', () => k.group(xf(-0.03, HIGH, -0.45), () => {
    k.add(block(0.2, 0.1, 0.13, 0.003), '#fbf6ea', xf(0.02, 0.05, -0.03));
    k.group(xf(0.02, 0.1, -0.03), () => {
      for (const s of [-1, 1]) k.add(block(0.21, 0.007, 0.082, 0.002), '#cf5f36', xf(0, 0.017, s * 0.036, 1, [s * 0.45, 0, 0]));
      k.add(box(), '#a8492a', xf(0, 0.036, 0, [0.212, 0.006, 0.008]));
    });
    k.add(block(0.075, 0.2, 0.05, 0.003), '#fffaf0', xf(-0.09, 0.1, 0.02));
    k.add(block(0.05, 0.035, 0.05, 0.003), '#fffaf0', xf(-0.09, 0.215, 0.02));
    k.add(cone(4), '#cf5f36', xf(-0.09, 0.232, 0.02, [0.045, 0.035, 0.045], [0, Math.PI / 4, 0]));
    k.add(box(), '#5a4a3c', xf(-0.09, 0.283, 0.02, [0.003, 0.034, 0.003]));
    k.add(box(), '#5a4a3c', xf(-0.09, 0.288, 0.02, [0.017, 0.003, 0.003]));
    for (const y of [0.13, 0.17]) {
      k.add(box(), '#3a2c28', xf(-0.09, y, 0.046, [0.02, 0.024, 0.002]));
      k.add(bead(), '#c98a2e', xf(-0.09, y, 0.048, [0.007, 0.008, 0.004]));
    }
    for (let i = 0; i < 5; i++) {
      const x = -0.034 + i * 0.033;
      k.add(box(), '#6b5a4c', xf(x, 0.024, 0.0355, [0.021, 0.048, 0.003]));
      k.add(cyl(1, 1, 12), '#6b5a4c', xf(x, 0.048, 0.0355, [0.0105, 0.003, 0.0105], [Math.PI / 2, 0, 0]));
    }
  }));

  // --- Coast Highway along the bluff, a woody and a camper van on it
  const pch = [v(-0.9, HIGH + 0.008, -0.09), v(-0.6, HIGH + 0.008, 0.02), v(-0.25, HIGH + 0.008, 0.13), v(0.2, HIGH + 0.008, 0.15), v(0.58, HIGH + 0.008, 0.06), v(0.92, HIGH + 0.008, -0.08)];
  const shore = k.shore;
  k.shore = land;
  road(k, pch, 0.1, { dash: null });
  for (let i = 0; i < 17; i++) {
    const x = -0.74 + i * 0.092;
    const z = zOn(pch, x), dz = (zOn(pch, x + 0.02) - zOn(pch, x - 0.02)) / 0.04;
    k.add(box(), '#ffe07a', xf(x, HIGH + 0.0105, z, [0.04, 0.001, 0.004], [0, -Math.atan(dz), 0]));
  }
  path(k, [v(-0.27, HIGH + 0.0075, 0.09), v(-0.25, HIGH + 0.0075, -0.3), v(-0.26, HIGH + 0.0075, -0.58)], 0.045, '#d8cfba', { fit: false });
  path(k, [v(0.27, HIGH + 0.0075, 0.11), v(0.22, HIGH + 0.0075, -0.3), v(0.31, HIGH + 0.0075, -0.55)], 0.045, '#d8cfba', { fit: false });
  k.shore = shore;
  const van = (body: string, top: string, boards: string[]) =>
    Kit.model((m) => {
      m.add(block(0.092, 0.024, 0.04, 0.006), body, xf(0, 0.022, 0));
      m.add(block(0.086, 0.022, 0.037, 0.007), top, xf(-0.002, 0.043, 0));
      m.add(box(), '#cfe8f4', xf(-0.002, 0.043, 0, [0.07, 0.011, 0.038]), 'glass');
      m.add(box(), '#cfe8f4', xf(0.0415, 0.043, 0, [0.002, 0.012, 0.028]), 'glass');
      for (const x of [-0.028, 0.028]) m.add(cyl(1, 1, 10), '#26262b', xf(x, 0.0095, 0, [0.0095, 0.041, 0.0095], [Math.PI / 2, 0, 0]));
      for (const s of [-1, 1]) m.add(bead(), '#fff6d2', xf(0.046, 0.024, s * 0.013, [0.002, 0.004, 0.004]), 'glass');
      boards.forEach((c, i) => m.add(bead(), c, xf(0, 0.0575 + i * 0.004, (i - 0.5) * 0.01, [0.045, 0.002, 0.007])));
    });
  const lane = (o: number) => pch.map((p) => p.clone().add(new Vector3(0, 0.002, o)));
  traffic(k, van('#3cc0c9', '#fffaf0', ['#ffd23f', '#f05a3c']), lane(0.024), { speed: 0.075 });
  traffic(k, van('#f0803c', '#fffaf0', ['#ffffff']), lane(-0.022).reverse(), { speed: 0.06 });
  for (let i = 0; i < 13; i++) {
    const x = -0.78 + i * 0.13;
    for (const s of [-1, 1]) {
      const z = zOn(pch, x) + s * 0.073;
      if (s < 0 && (Math.abs(x + 0.26) < 0.05 || Math.abs(x - 0.26) < 0.05)) continue;
      if (s > 0 || i % 2) fanPalm(k, x + s * 0.03, HIGH, z, 0.27 + hash(i, s + 3) * 0.1, i + s);
    }
  }
  for (const x of [-0.5, -0.05, 0.4]) lamp(k, x, HIGH, zOn(pch, x) + 0.068, 0.1);

  // A clifftop walk outside the road: benches, a taco truck, people looking at the sea.
  for (const [x, ry] of [[-0.42, 0.2], [0.02, 0], [0.46, -0.2]]) {
    k.group(xf(x, HIGH + 0.004, zOn(pch, x) + 0.105, 1, [0, ry, 0]), () => {
      k.add(box(), '#b98a5a', xf(0, 0.014, 0, [0.05, 0.004, 0.015]));
      k.add(box(), '#b98a5a', xf(0, 0.023, -0.008, [0.05, 0.012, 0.003]));
      for (const s of [-1, 1]) k.add(box(), '#4a4a50', xf(s * 0.02, 0.006, 0, [0.003, 0.014, 0.012]));
    });
  }
  k.footprint('structure', () => k.group(xf(0.2, HIGH + 0.004, 0.265, 1.1, [0, 0.05, 0]), () => {
    k.add(block(0.1, 0.05, 0.045, 0.005), '#3cc0c9', xf(0, 0.034, 0));
    k.add(block(0.026, 0.034, 0.043, 0.005), '#fffaf0', xf(0.062, 0.027, 0));
    k.add(box(), '#cfe8f4', xf(0.075, 0.034, 0, [0.002, 0.014, 0.034]), 'glass');
    k.add(box(), '#fff1c0', xf(-0.01, 0.042, 0.0225, [0.058, 0.019, 0.002]), 'glass');
    for (let i = 0; i < 6; i++) k.add(box(), i % 2 ? '#fffaf0' : '#e2542c', xf(-0.035 + i * 0.01, 0.059, 0.034, [0.01, 0.003, 0.025], [0.35, 0, 0]));
    for (const x of [-0.028, 0.052]) k.add(cyl(1, 1, 10), '#26262b', xf(x, 0.0095, 0, [0.0095, 0.047, 0.0095], [Math.PI / 2, 0, 0]));
  }));
  crowd(k, HIGH + 0.004, [[0.17, 0.33, -1.57, '#e2345f'], [0.2, 0.335, -1.3, '#ffd23f'], [0.235, 0.34, -1.8, '#2b78c4'], [-0.36, 0.2, 1.57, '#ffffff'], [-0.1, 0.27, 1.4, '#3cc9b7'], [-0.075, 0.275, 1.7, '#f05a3c']], 1.2);

  // --- Stairs down the bluff
  for (let i = 0; i < 11; i++) k.add(block(0.06, 0.012, 0.024, 0.002), '#c98f55', xf(-0.4 - i * 0.0, HIGH - 0.006 - i * 0.0225, 0.235 + i * 0.0215));

  // --- The beach
  // Damp sand along the waterline.
  k.add(slab(scaleOutline(k.shore!, 0.985), BEACH - 0.02, BEACH + 0.001, 0.002), '#e9cc8c');
  k.add(slab(scaleOutline(k.shore!, 0.9), BEACH - 0.02, BEACH + 0.0025, 0.002), '#f6e0ab');
  // The pier, striding out to sea with a red-roofed diner on the end.
  k.footprint('structure', () => {
    const px = 0.3, z0 = 0.18, z1 = 1.1, y = 0.3;
    for (let i = 0; i < 40; i++) k.add(box(), ['#b98a5a', '#a87a4c', '#c49767'][i % 3], xf(px, y, z0 + ((i + 0.5) * (z1 - z0)) / 40, [0.085, 0.011, (z1 - z0) / 40 - 0.002]));
    k.add(block(0.18, 0.012, 0.17, 0.002), '#b98a5a', xf(px, y, z1 + 0.04));
    for (const s of [-1, 1]) {
      k.add(box(), '#f4efe2', xf(px + s * 0.041, y + 0.03, (z0 + z1) / 2 - 0.03, [0.003, 0.003, z1 - z0 - 0.06]));
      for (let i = 0; i < 20; i++) k.add(box(), '#f4efe2', xf(px + s * 0.041, y + 0.018, z0 + (i * (z1 - z0)) / 20, [0.003, 0.025, 0.003]));
      for (let i = 0; i < 9; i++) k.add(cyl(1, 1, 6), '#7a5638', xf(px + s * 0.033, 0.1, 0.42 + i * 0.085, [0.0065, 0.4, 0.0065]));
    }
    for (const [x, z] of [[-0.08, -0.03], [0.08, -0.03], [-0.08, 0.11], [0.08, 0.11]]) k.add(cyl(1, 1, 6), '#7a5638', xf(px + x, 0.1, z1 + z, [0.0075, 0.4, 0.0075]));
    k.add(cyl(1, 1, 8), '#fffaf0', xf(px, y + 0.035, z1 + 0.05, [0.055, 0.06, 0.055]));
    for (let i = 0; i < 8; i++) {
      const a = (i / 8) * Math.PI * 2 + Math.PI / 16;
      k.add(box(), C.windowBlue, xf(px + Math.cos(a) * 0.0525, y + 0.038, z1 + 0.05 + Math.sin(a) * 0.0525, [0.004, 0.026, 0.024], [0, -a, 0]), 'glass');
    }
    k.add(cone(8), '#d8432c', xf(px, y + 0.064, z1 + 0.05, [0.074, 0.048, 0.074]));
    k.add(cyl(1, 1, 6), '#fffaf0', xf(px, y + 0.12, z1 + 0.05, [0.0025, 0.03, 0.0025]));
    for (const z of [0.45, 0.64, 0.83, 1.0]) for (const s of [-1, 1]) lamp(k, px + s * 0.038, y, z, 0.075, '#f4efe2');
  });
  crowd(k, 0.306, [[0.29, 0.6, 1.5, '#e2345f'], [0.315, 0.63, 1.5, '#2b78c4'], [0.285, 0.92, -1.5, '#ffd23f'], [0.33, 1.02, 0.2, '#3cc9b7']], 1.2);

  // Lifeguard tower: blue box on stilts, ramp, red buoy.
  k.footprint('structure', () => k.group(xf(-0.08, BEACH, 0.56, 1.15, [0, 0.1, 0]), () => {
    for (const x of [-0.032, 0.032]) for (const z of [-0.026, 0.03]) k.add(cyl(1, 1, 5), '#f4efe2', xf(x, 0.028, z, [0.0035, 0.056, 0.0035]));
    k.add(box(), '#f4efe2', xf(0, 0.057, 0.004, [0.092, 0.006, 0.086]));
    k.add(block(0.066, 0.046, 0.05, 0.003), '#5fb8dc', xf(0, 0.083, -0.01));
    k.add(box(), '#1f3f5c', xf(0, 0.087, 0.0155, [0.05, 0.02, 0.002]), 'glass');
    k.add(block(0.09, 0.006, 0.08, 0.002), '#fffaf0', xf(0, 0.11, 0, 1, [0.08, 0, 0]));
    k.add(box(), '#5fb8dc', xf(0, 0.078, 0.045, [0.092, 0.003, 0.003]));
    k.add(box(), '#d8432c', xf(0.038, 0.075, 0.043, [0.008, 0.02, 0.006]));
    for (let i = 0; i < 8; i++) k.add(box(), '#e4dac4', xf(-0.055 - i * 0.0095, 0.052 - i * 0.0068, 0.01, [0.01, 0.004, 0.028]));
    k.add(cyl(1, 1, 5), '#f4efe2', xf(0.03, 0.14, -0.02, [0.0018, 0.06, 0.0018]));
    k.add(box(), '#ffd23f', xf(0.046, 0.16, -0.02, [0.03, 0.018, 0.002]));
  }));
  // Volleyball.
  k.group(xf(-0.46, BEACH + 0.003, 0.6, 1, [0, 0.28, 0]), () => {
    for (const s of [-1, 1]) {
      k.add(box(), '#2b78c4', xf(0, 0, s * 0.062, [0.21, 0.002, 0.003]));
      k.add(box(), '#2b78c4', xf(s * 0.105, 0, 0, [0.003, 0.002, 0.127]));
      k.add(cyl(1, 1, 5), '#b98a5a', xf(0, 0.034, s * 0.074, [0.003, 0.07, 0.003]));
    }
    for (let i = 0; i < 5; i++) k.add(box(), '#ffffff', xf(0, 0.042 + i * 0.006, 0, [0.0012, 0.0012, 0.148]));
    for (let i = 0; i < 13; i++) k.add(box(), '#ffffff', xf(0, 0.054, -0.074 + i * 0.0123, [0.0012, 0.026, 0.0012]));
    crowd(k, 0, [[-0.06, 0.02, 0, '#f05a3c'], [-0.075, -0.03, 0, '#ffd23f'], [0.055, 0.025, 3.14, '#3cc9b7'], [0.07, -0.025, 3.14, '#e2345f']], 1.3);
  });
  k.part(() => {
    const g = Kit.model((m) => m.add(bead(), '#fff3c0', xf(0, 0, 0, 0.0085)));
    return { object: g, update: (t) => {
      const u = (t * 0.55) % 2, d = u < 1 ? u : 2 - u, p = u % 1;
      g.position.set(-0.46 + (d - 0.5) * 0.13, BEACH + 0.05 + Math.sin(p * Math.PI) * 0.075, 0.6 - (d - 0.5) * 0.04);
    } };
  });
  // Bonfire rings, parasols and towels.
  for (const [x, z] of [[0.55, 0.44], [0.7, 0.33]]) {
    k.group(xf(x, BEACH, z, 0.62), () => {
      for (let i = 0; i < 10; i++) k.add(rockGeo(), '#b9b2a6', xf(Math.cos(i * 0.628) * 0.05, 0.01, Math.sin(i * 0.628) * 0.05, 0.016));
      flames(k, 0, 0.004, 0);
    });
    for (let i = 0; i < 4; i++) crowd(k, BEACH, [[x + Math.cos(i * 1.4 + 0.4) * 0.062, z + Math.sin(i * 1.4 + 0.4) * 0.055, -(i * 1.4 + 0.4) + Math.PI, ['#2b78c4', '#e2345f', '#ffffff', '#4fa83a'][i]]], 1.15);
  }
  smoke(k, v(0.55, BEACH + 0.05, 0.44), { height: 0.2, size: 0.01, count: 5 });
  for (const [x, z, c] of [[-0.24, 0.72, '#e2542c'], [-0.09, 0.79, '#2f86b8'], [0.06, 0.66, '#f0b02c'], [0.09, 0.82, '#e2345f'], [0.47, 0.66, '#3cc9b7'], [-0.3, 0.48, '#f0b02c'], [0.56, 0.6, '#e2542c']] as const) {
    parasol(k, x, BEACH, z, c, 1.25);
    k.add(box(), ['#ff9ab8', '#8fd8ee', '#fff1c0'][Math.round(Math.abs(x) * 100) % 3], xf(x + 0.055, BEACH + 0.005, z + 0.02, [0.026, 0.003, 0.058], [0, x * 3, 0]));
  }
  // Boards stuck in the sand by the stairs.
  ['#f05a3c', '#fffaf0', '#3cc0c9', '#ffd23f'].forEach((c, i) => {
    k.add(bead(), c, xf(-0.62 + i * 0.03, BEACH + 0.045, 0.42 + i * 0.012, [0.0125, 0.056, 0.004], [-0.12, 0.2, 0]));
    k.add(box(), i % 2 ? '#d8432c' : '#ffffff', xf(-0.62 + i * 0.03, BEACH + 0.045, 0.4225 + i * 0.012, [0.0022, 0.1, 0.005], [-0.12, 0.2, 0]));
  });

  // --- Out in the water: a peeling wave, surfers, a sailboat off the point
  const surfer = (board: string, suit: string) => Kit.model((m) => {
    m.add(bead(), board, xf(0, 0.004, 0, [0.05, 0.004, 0.0125]));
    m.add(bead(), suit, xf(-0.004, 0.032, 0, [0.0095, 0.018, 0.0085], [0, 0, -0.25]));
    for (const s of [-1, 1]) {
      m.add(cyl(1, 1, 5), suit, xf(s * 0.011, 0.013, 0, [0.0042, 0.022, 0.0042], [0, 0, s * 0.35]));
      m.add(cyl(1, 1, 5), '#d9a27a', xf(0.004, 0.04, s * 0.015, [0.003, 0.024, 0.003], [s * 1.25, 0, 0]));
    }
    m.add(bead(), '#d9a27a', xf(0.004, 0.056, 0, 0.0085));
    m.add(bead(), '#e8c26a', xf(0.002, 0.0605, 0, [0.009, 0.006, 0.009]));
  });
  ([[-0.36, 1.06, 0.3, '#ffd23f', '#24313f'], [-0.02, 1.12, 0.1, '#f05a3c', '#24313f'], [-0.68, 0.94, 0.6, '#fffaf0', '#7a2440']] as const).forEach(([x, z, ry, a, b]) => {
    const s = surfer(a, b);
    s.scale.setScalar(1.35);
    k.part(() => {
      const object = s.clone();
      const phase = x * 9;
      return { object, update: (t) => {
        const run = Math.sin(t * 0.35 + phase) * 0.09;
        object.position.set(x + run, 0.05 + Math.sin(t * 1.4 + phase) * 0.012, z);
        object.rotation.set(Math.sin(t * 0.9 + phase) * 0.12, ry + (Math.cos(t * 0.35 + phase) < 0 ? Math.PI : 0), 0);
      } };
    });
  });
  const dinghy = Kit.model((m) => sailboat(m));
  bob(k, dinghy, 0.98, 0, 0.62, { ry: 0.5, amp: 0.004, roll: 0.03, s: 1.25, sea: true });

  // Greenery between the houses.
  for (let i = 0; i < 60; i++) {
    const x = -0.85 + hash(i, 11) * 1.7, z = -0.88 + hash(i, 12) * 0.74;
    if (homes.some(([a, b, w]) => Math.abs(a - x) < w * 0.95 && z - b > -0.09 && z - b < 0.15) || (Math.abs(x) < 0.16 && z > -0.57 && z < -0.35)) continue;
    if (Math.abs(x + 0.25) < 0.05 || Math.abs(x - 0.25) < 0.06 || Math.hypot(x / 1.08, (z + 0.27) / 0.78) > 0.72 || z > zOn(pch, x) - 0.1) continue;
    if (noise(i, 3) > 0.45) kenney(k, i % 2 ? 'nature/tree_default.glb' : 'nature/tree_fat.glb', x, HIGH, z, 0.1 + hash(i, 5) * 0.05, i, { footprint: false });
    else k.add(bead(), i % 3 ? '#5cab42' : '#e0559a', xf(x, HIGH + 0.012, z, 0.018));
  }
}

/** z of a west-to-east road at `x`. */
function zOn(pts: Vector3[], x: number) {
  for (let i = 0; i < pts.length - 1; i++) if (x <= pts[i + 1].x) {
    const t = Math.max(0, (x - pts[i].x) / (pts[i + 1].x - pts[i].x)), u = t * t * (3 - 2 * t);
    return pts[i].z + (pts[i + 1].z - pts[i].z) * (0.5 * t + 0.5 * u);
  }
  return pts[pts.length - 1].z;
}
