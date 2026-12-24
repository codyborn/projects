import { Vector2 } from 'three';
import { C, Kit, TEX, TOP, aurora, awayFrom, bead, block, bob, box, car, cone, crowd, cyl, geyser, hash, house, ico, lamp, lobe, massif, mover, person, prism, puck, river, road, rockGeo, scatter, slab, smoke, tube, v, xf, type Paint } from '../kit';
import { grow, lake, railFence } from './denver';

/**
 * Iceland: a volcano with lava running down it, a glacier feeding a lagoon of
 * icebergs, a broad waterfall, the stepped church over painted tin houses,
 * Strokkur, the ring road, horses, sheep, a black beach, and northern lights.
 */
export function iceland(k: Kit) {
  puck(k, { radius: 0.97, top: '#7f9a58', side: '#5f5a58', sideDark: '#3f3c3e' });
  const at = (x: number, z: number, y = 0) => v(x, TOP + y, z);

  const vx = -0.44, vz = -0.5;
  const height = massif(k, {
    ridges: [
      [[-0.84, -0.22, 0.08], [-0.66, -0.42, 0.24], [vx, vz, 0.6], [-0.2, -0.6, 0.3]],
      [[-0.2, -0.6, 0.3], [0.02, -0.64, 0.42], [0.22, -0.64, 0.6], [0.42, -0.62, 0.56], [0.62, -0.5, 0.48], [0.78, -0.32, 0.24], [0.86, -0.16, 0.06]],
      [[0.22, -0.64, 0.58], [0.16, -0.42, 0.2]],
    ],
    ice: [[0.33, -0.68, 0.6, 0.1], [0.38, -0.5, 0.4, 0.12], [0.42, -0.32, 0.2, 0.15], [0.42, -0.16, 0.08, 0.19]],
    bounds: [-0.97, 0.97, -0.95, 0.06], slope: 1.55, foot: 0.09, rim: 3, snow: 0.27, grass: 0.16,
    rock: ['#4d494e', '#5a555a', '#434046'], grassPaint: ['#6f8c48', '#7f9a50', '#5f7f44'], drifts: ['#8a9a4a', '#5a5a4c'],
  });
  const up = (x: number, z: number) => Math.max(0, height(x, z));

  // --- The volcano: a glowing crater, lava down the front, smoke
  const cy = TOP + up(vx, vz);
  k.textured(TEX.rock, () => {
    for (let i = 0; i < 16; i++) { const a = (i / 16) * Math.PI * 2; k.add(ico(0), i % 2 ? '#454146' : '#524d52', xf(vx + Math.cos(a) * 0.062, cy - 0.012, vz + Math.sin(a) * 0.056, [0.028, 0.04, 0.026], [i, i, 0])); }
  });
  k.add(cyl(1, 1, 14), '#ff7a1c', xf(vx, cy - 0.004, vz, [0.054, 0.016, 0.048]), 'glass');
  const flow = (pts: [number, number][], w: number) => {
    const fine: ReturnType<typeof v>[] = [];
    for (let i = 0; i < pts.length - 1; i++) for (let j = 0; j < 7; j++) {
      const t = j / 7, x = pts[i][0] + (pts[i + 1][0] - pts[i][0]) * t, z = pts[i][1] + (pts[i + 1][1] - pts[i][1]) * t;
      fine.push(at(x, z, up(x, z) + 0.004));
    }
    k.add(tube(fine, w * 1.7, 6), '#3a3034');
    k.add(tube(fine.map((p) => p.clone().add(v(0, w * 0.95, w * 0.5))), w, 6), '#ff6a1a', undefined, 'glass');
  };
  flow([[vx, vz + 0.05], [-0.42, -0.4], [-0.48, -0.3], [-0.44, -0.2], [-0.5, -0.1]], 0.011);
  flow([[-0.48, -0.3], [-0.56, -0.22], [-0.6, -0.14]], 0.007);
  smoke(k, v(vx, cy + 0.02, vz), { count: 8, height: 0.42, size: 0.035, period: 6, spread: 0.12 });

  // --- The falls: a wide curtain over a basalt step, and the river to the sea
  const fx = -0.12, fz = -0.2;
  k.textured(TEX.rock, () => {
    for (let i = 0; i < 46; i++) {
      const t = i / 45, x = fx - 0.2 + t * 0.4, mid = Math.abs(x - fx) < 0.062;
      const h = (mid ? 0.145 : 0.165) * Math.min(1, Math.min(t, 1 - t) * 5 + 0.25) + hash(i, 2) * 0.016;
      k.add(cyl(1, 1, 6), ['#4b474c', '#5c575c', '#403d42'][i % 3], xf(x, TOP + h / 2, fz - 0.03 + (mid ? 0 : 0.03) + hash(i, 3) * 0.02 - Math.pow(t - 0.5, 2) * 0.2, [0.013, h, 0.013]));
    }
    k.add(slab(lobe(k, fx, fz - 0.1, 0.17, 0.085, 2, 28), TOP, TOP + 0.152, 0.02), '#6f8c48');
  });
  for (let i = 0; i < 20; i++) if (i < 5 || i > 13) k.add(bead(), i % 2 ? '#7f9a50' : '#6f8c48', xf(fx - 0.17 + i * 0.018, TOP + 0.155 * Math.min(1, Math.min(i, 19 - i) * 0.25 + 0.3), fz - 0.04, [0.022, 0.012, 0.03]));
  river(k, [at(fx + 0.02, fz - 0.17, 0.166), at(fx, fz - 0.09, 0.166), at(fx, fz - 0.02, 0.165), at(fx, fz + 0.018, 0.152), at(fx, fz + 0.024, 0.08), at(fx, fz + 0.026, 0.01)], 0.105, '#d5f0f8', 2.2, null, false);
  const stream = [at(fx, fz + 0.03, 0.0085), at(-0.14, 0.0, 0.0085), at(-0.05, 0.2, 0.0085), at(-0.12, 0.45, 0.0085), at(-0.04, 0.68, 0.0085), at(-0.06, 0.95, 0.0085)];
  river(k, stream, 0.085, '#4aa9d0', 1.3, '#4a4a48', 'tail');
  lake(k, lobe(k, fx, fz + 0.045, 0.1, 0.05, 2), '#4aa9d0', '#4a4a48', 1.18);
  smoke(k, at(fx, fz + 0.02, 0.01), { count: 7, height: 0.08, size: 0.022, spread: 0.09, steam: true });

  // --- The glacier lagoon
  const lagoon = lobe(k, 0.44, 0.09, 0.26, 0.14, 4, 44);
  lake(k, lagoon, '#58b7d6', '#55534f', 1.1);
  // The calving front.
  for (let i = 0; i < 26; i++) {
    const t = i / 25 - 0.5, h = 0.05 + hash(i, 1) * 0.035 - t * t * 0.09;
    k.add(cyl(0.8, 1, 5), ['#bfe6f5', '#e8f6fc', '#93d0ea'][i % 3], xf(0.42 + t * 0.36, TOP + h / 2, -0.055 + t * t * 0.12 + hash(i, 6) * 0.018, [0.017, h, 0.02], [0.05, i, hash(i, 5) * 0.2 - 0.1]));
  }
  const berg = (s: number) => Kit.model((m) => {
    m.add(ico(0), '#e6f5fb', xf(0, s * 0.3, 0, [s, s * 0.75, s * 0.8], [0.2, 0.4, 0.1]));
    m.add(ico(0), '#9fd6ec', xf(s * 0.6, s * 0.16, s * 0.3, [s * 0.6, s * 0.42, s * 0.5], [0.3, 1, 0]));
  });
  for (const [x, z, s] of [[0.3, 0.08, 0.026], [0.4, 0.14, 0.034], [0.52, 0.06, 0.03], [0.6, 0.12, 0.022], [0.48, 0.19, 0.02], [0.35, 0.02, 0.018]]) bob(k, berg(s), x, TOP + 0.008, z, { amp: 0.003, roll: 0.03, spin: 0.05, ry: x * 9 });
  crowd(k, TOP, [[0.24, 0.22, -1.2, '#f05a3c'], [0.29, 0.245, -1.4, '#ffd23f']], 1.2);

  // --- The ring road and a camper going round it
  const west = [at(-0.95, 0.1, 0.006), at(-0.65, 0.12, 0.006), at(-0.38, 0.2, 0.006), at(-0.17, 0.3, 0.006)];
  const east = [at(0.0, 0.33, 0.006), at(0.24, 0.35, 0.006), at(0.55, 0.32, 0.006), at(0.95, 0.18, 0.006)];
  road(k, west, 0.07, { paint: '#53565c', reach: 0.12 });
  road(k, east, 0.07, { paint: '#53565c', reach: 0.12 });
  k.footprint('structure', () => k.group(xf(-0.085, TOP, 0.32, 1, [0, -0.17, 0]), () => {
    k.add(block(0.21, 0.012, 0.074, 0.002), '#8f9296', xf(0, 0.017, 0));
    for (const s of [-1, 1]) { k.add(box(), '#e9c23c', xf(0, 0.036, s * 0.035, [0.21, 0.004, 0.003])); for (let i = 0; i < 7; i++) k.add(box(), '#e9c23c', xf(-0.09 + i * 0.03, 0.028, s * 0.035, [0.003, 0.018, 0.003])); }
  }));
  const camper = Kit.model((m) => m.group(xf(0, 0, 0, 1.15), () => { car(m, '#f6f3ea', { kind: 'van' }); m.add(block(0.05, 0.012, 0.032, 0.003), '#5aa8c8', xf(-0.012, 0.055, 0)); }));
  mover(k, camper, [at(-0.8, 0.11, 0.009), at(-0.65, 0.12, 0.009), at(-0.38, 0.2, 0.009), at(-0.2, 0.285, 0.012), at(-0.16, 0.305, 0.024), at(-0.01, 0.333, 0.024), at(0.03, 0.34, 0.012), at(0.24, 0.35, 0.009), at(0.55, 0.32, 0.009), at(0.78, 0.24, 0.009)], { speed: 0.08 });

  // --- Reykjavik: the church on its rise, painted tin houses down the street
  church(k, -0.56, 0.36);
  const tin: [number, number, number, Paint, Paint][] = [
    [-0.8, 0.27, 0.35, '#d8483c', '#e9e6de'], [-0.78, 0.4, 0.3, '#f2c34a', '#3f5a70'], [-0.71, 0.53, 0.25, '#3f86b8', '#d8483c'], [-0.58, 0.63, 0.12, '#f4f1e8', '#3f7f5a'], [-0.44, 0.69, 0.05, '#4fa38a', '#4a4f58'], [-0.36, 0.42, -0.2, '#e8884a', '#3f4a58'], [-0.31, 0.56, -0.15, '#8f6fb0', '#e9e6de'], [-0.28, 0.72, -0.1, '#d8483c', '#4a4f58'],
  ];
  tin.forEach(([x, z, ry, wall, roof], i) => {
    house(k, x, TOP, z, { w: 0.09, d: 0.085, h: 0.075, floors: 2, bays: 2, ry, kind: i % 3 ? 'front' : 'gable', pitch: 0.72, wall, roof, trim: '#ffffff', door: '#3a4450', chimney: i % 2 === 0 });
  });
  for (const [x, z] of [[-0.66, 0.44], [-0.45, 0.5], [-0.4, 0.62], [-0.68, 0.3]]) lamp(k, x, TOP, z, 0.085);
  crowd(k, TOP + 0.004, [[-0.55, 0.52, 1.5, '#f05a3c'], [-0.52, 0.53, -1.6, '#ffd23f'], [-0.6, 0.54, 0.4, '#2b78c4'], [-0.38, 0.52, 2.4, '#ffffff'], [-0.48, 0.61, 0.6, '#e2345f']], 1.2);

  // --- Strokkur, with a ring of people keeping their distance
  const gx = 0.22, gz = 0.62;
  k.add(slab(lobe(k, gx, gz, 0.115, 0.085, 3), TOP - 0.01, TOP + 0.004, 0.002), '#b98a62');
  k.add(slab(lobe(k, gx, gz, 0.08, 0.058, 5), TOP - 0.01, TOP + 0.0055, 0.002), '#d9b28c');
  k.group(xf(gx, TOP + 0.002, gz, 0.5), () => geyser(k, 0, 0, 0, 0.9));
  crowd(k, TOP, Array.from({ length: 7 }, (_, i) => { const a = 0.2 + i * 0.42; return [gx + Math.cos(a) * 0.15, gz + Math.sin(a) * 0.125, Math.PI - a, ['#e2345f', '#ffd23f', '#2b78c4', '#f05a3c', '#3cc9b7'][i % 5]] as [number, number, number, string]; }), 1.2);
  for (const [x, z, r] of [[0.06, 0.54, 0.028], [0.08, 0.74, 0.022]]) {
    k.add(slab(lobe(k, x, z, r * 1.3, r, 1, 20), TOP - 0.01, TOP + 0.004, 0.001), '#c9a27a');
    k.add(slab(lobe(k, x, z, r, r * 0.75, 1, 20), TOP - 0.01, TOP + 0.0055, 0.001), '#59c4d8', undefined, 'water');
    smoke(k, at(x, z, 0.01), { count: 3, height: 0.09, size: 0.011, steam: true });
  }

  // --- Pasture: horses with their fringes, sheep, a turf-roofed farm, the black beach
  for (const [x, z, ry, c, m] of [[0.5, 0.46, 0.3, '#8a5232', '#e8d0a0'], [0.58, 0.51, 2.7, '#e8dcc8', '#c9b08a'], [0.45, 0.55, -0.5, '#3f3230', '#2a2224']] as const) k.group(xf(x, TOP, z, 1.2, [0, ry, 0]), () => pony(k, c, m));
  railFence(k, [at(0.4, 0.42), at(0.6, 0.405), at(0.74, 0.36)]);
  for (const [x, z, ry] of [[-0.75, 0.0, 0.4], [-0.68, 0.04, 2.6], [-0.8, 0.05, 1.4], [0.75, 0.0, 2], [0.8, 0.06, 0.4], [-0.32, 0.08, 0.6], [-0.27, 0.13, 3]]) k.group(xf(x, TOP + up(x, z), z, 0.55, [0, ry, 0]), () => ewe(k));
  k.footprint('structure', () => k.group(xf(0.73, TOP, 0.45, 1, [0, -0.5, 0]), () => {
    for (const x of [-0.05, 0, 0.05]) {
      k.add(box(), '#f4f1e8', xf(x, 0.022, 0, [0.044, 0.044, 0.07]));
      k.add(prism(), '#f4f1e8', xf(x, 0.044, 0, [0.044, 0.032, 0.07]));
      k.add(prism(), '#6f9a44', xf(x, 0.049, -0.004, [0.058, 0.038, 0.072]));
      k.add(box(), x ? C.windowBlue : '#c4322a', xf(x, x ? 0.026 : 0.018, 0.0355, [0.016, x ? 0.016 : 0.034, 0.002]), x ? 'glass' : 'solid');
    }
    k.textured(TEX.rock, () => { for (const s of [-1, 1]) k.add(block(0.018, 0.05, 0.08, 0.004), '#6a6660', xf(s * 0.082, 0.025, -0.004)); });
  }));
  // Black sand and basalt along the front right, sea stacks off it.
  const beach = lobe(k, 0.52, 0.72, 0.17, 0.085, 1);
  k.textured(TEX.ground, () => k.add(slab(beach, TOP - 0.02, TOP + 0.004, 0.002), '#3e3c40'));
  k.textured(TEX.rock, () => {
    for (let i = 0; i < 34; i++) {
      const a = hash(i, 1) * 6.28, r = Math.sqrt(hash(i, 2)) * 0.055, h = 0.03 + (1 - r / 0.055) * 0.1;
      k.add(cyl(1, 1, 6), ['#4a464b', '#59545a', '#3d3a3f'][i % 3], xf(0.62 + Math.cos(a) * r, TOP + h / 2, 0.66 + Math.sin(a) * r * 0.8, [0.0105, h, 0.0105]));
    }
    for (const [x, z, r, h] of [[0.86, 0.86, 0.05, 0.42], [0.98, 0.78, 0.035, 0.28], [0.76, 0.96, 0.03, 0.2]]) {
      for (let i = 0; i < 9; i++) {
        const a = i * 0.9, q = i ? r * 0.55 : 0, tall = h * (i ? 0.45 + hash(i, x * 9) * 0.4 : 1);
        k.add(cyl(0.5, 1, 6), ['#454147', '#56515a', '#38353a'][i % 3], xf(x + Math.cos(a) * q, tall / 2 - 0.05, z + Math.sin(a) * q, [r * 0.55, tall, r * 0.5], [0, i, 0]));
      }
    }
  });
  crowd(k, TOP + 0.004, [[0.47, 0.72, 0.5, '#ffd23f'], [0.5, 0.735, 0.7, '#e2345f']], 1.2);

  // Lava rock, moss cushions and lupins instead of trees.
  const keep = [awayFrom(west, 0.055), awayFrom(east, 0.055), awayFrom(stream, 0.075)];
  const off = grow(lagoon, 1.15);
  scatter(k, 420, [-0.92, 0.92, -0.2, 0.88], (x, z, i) => {
    const y = TOP + up(x, z), kind = i % 3;
    if (kind === 0) k.textured(TEX.rock, () => k.add(rockGeo(), i % 2 ? '#4f4b50' : '#645f62', xf(x, y + 0.004, z, [0.018, 0.014, 0.016], [0, i, 0])));
    else if (kind === 1) for (let q = 0; q < 3; q++) k.add(bead(), ['#93ad55', '#6f8f45', '#a4b65c'][q], xf(x + (q - 1) * 0.013, y + 0.001, z + (q % 2) * 0.01, [0.016, 0.0095, 0.014]));
    else for (let q = 0; q < 6; q++) k.add(cone(4), ['#7a5fc4', '#9a82dc', '#5f8f45'][q % 3], xf(x + (hash(i, q) - 0.5) * 0.035, y, z + (hash(q, i) - 0.5) * 0.028, [0.0032, 0.021, 0.0032]));
  }, { seed: 3, gap: 0.06, clear: 0.02, coast: 0.06, clump: 0.42, keep: (x, z) => keep.every((f) => f(x, z)) && !inBox(off, x, z) && Math.hypot(x - gx, z - gz) > 0.17 && !(x > 0.38 && x < 0.66 && z > 0.42 && z < 0.8) });

  aurora(k, TOP + 0.55, 0.8);
}

const inBox = (o: Vector2[], x: number, z: number) => x > Math.min(...o.map((p) => p.x)) && x < Math.max(...o.map((p) => p.x)) && z > Math.min(...o.map((p) => p.y)) - 0.08 && z < Math.max(...o.map((p) => p.y));

/** Hallgrímskirkja: basalt-like columns stepping up to the tower either side, a plain nave behind. */
function church(k: Kit, x: number, z: number) {
  const c = '#e9e6dd', shade = '#d2cec4';
  k.footprint('structure', () => k.group(xf(x, TOP, z, 1.05, [0, 0.12, 0]), () => {
    k.add(slab(Array.from({ length: 24 }, (_, i) => new Vector2(Math.cos((i / 24) * 6.283) * 0.12, 0.03 + Math.sin((i / 24) * 6.283) * 0.13)), -0.01, 0.005, 0.002), '#b9b6ae');
    k.add(block(0.075, 0.09, 0.15, 0.003), c, xf(0, 0.045, -0.075));
    k.add(prism(), '#8f959b', xf(0, 0.09, -0.075, [0.085, 0.05, 0.152]));
    for (const s of [-1, 1]) for (let i = 0; i < 5; i++) {
      k.add(box(), C.windowBlue, xf(s * 0.038, 0.05, -0.13 + i * 0.027, [0.003, 0.055, 0.008]), 'glass');
      k.add(box(), shade, xf(s * 0.04, 0.045, -0.117 + i * 0.027, [0.008, 0.09, 0.005]));
    }
    // The wings: columns falling away in a curve from the tower.
    for (const s of [-1, 1]) for (let i = 0; i < 9; i++) {
      const h = 0.25 * Math.pow(1 - i / 9.6, 1.9) + 0.02;
      k.add(box(), i % 2 ? c : shade, xf(s * (0.027 + i * 0.0088), h / 2, 0.012 - i * 0.0012, [0.0085, h, 0.026 - i * 0.001]));
    }
    k.add(block(0.048, 0.31, 0.044, 0.002), c, xf(0, 0.155, 0.01));
    for (const s of [-1, 0, 1]) k.add(box(), shade, xf(s * 0.0165, 0.16, 0.034, [0.006, 0.3 - Math.abs(s) * 0.03, 0.006]));
    for (const s of [-1, 1]) for (let i = 0; i < 3; i++) k.add(box(), C.windowBlue, xf(s * 0.0085, 0.13 + i * 0.055, 0.0325, [0.006, 0.036, 0.003]), 'glass');
    k.add(box(), C.windowBlue, xf(0, 0.275, 0.034, [0.03, 0.02, 0.003]), 'glass');
    k.add(cone(4), c, xf(0, 0.308, 0.01, [0.034, 0.085, 0.031], [0, Math.PI / 4, 0]));
    k.add(box(), '#6b7076', xf(0, 0.4, 0.01, [0.002, 0.026, 0.002]));
    k.add(box(), '#6b7076', xf(0, 0.404, 0.01, [0.012, 0.002, 0.002]));
    k.add(box(), '#5a4638', xf(0, 0.02, 0.034, [0.018, 0.04, 0.005]));
    // Leif Erikson out front.
    k.add(block(0.018, 0.022, 0.018, 0.002), '#a59f94', xf(0, 0.012, 0.12));
    k.group(xf(0, 0.022, 0.12, 0.85, [0, -1.57, 0]), () => person(k, { jacket: '#5f7f72', legs: '#4f6f62', skin: '#6a8a7c' }));
  }));
}

/** An Icelandic horse, facing +x. */
export function pony(k: Kit, coat: Paint, mane: Paint) {
  for (const x of [-0.015, 0.014]) for (const z of [-0.005, 0.005]) k.add(cyl(1, 1, 5), coat, xf(x, 0.012, z, [0.0028, 0.024, 0.0028]));
  k.add(bead(), coat, xf(0, 0.031, 0, [0.0245, 0.0125, 0.011]));
  k.add(cyl(0.75, 1, 6), coat, xf(0.023, 0.042, 0, [0.0065, 0.024, 0.006], [0, 0, -0.65]));
  k.add(bead(), coat, xf(0.035, 0.049, 0, [0.0115, 0.0062, 0.0056], [0, 0, -0.45]));
  k.add(bead(), mane, xf(0.019, 0.047, 0, [0.0065, 0.0125, 0.0045], [0, 0, -0.65]));
  k.add(bead(), mane, xf(0.029, 0.055, 0, [0.0055, 0.004, 0.0045]));
  k.add(bead(), mane, xf(-0.025, 0.027, 0, [0.0042, 0.014, 0.0042], [0, 0, -0.2]));
}

function ewe(k: Kit) {
  for (const x of [-0.016, 0.016]) for (const z of [-0.008, 0.008]) k.add(cyl(1, 1, 4), '#3a3432', xf(x, 0.012, z, [0.004, 0.024, 0.004]));
  k.add(bead(), '#fbf7ee', xf(0, 0.034, 0, [0.036, 0.024, 0.024]));
  k.add(bead(), '#fffdf6', xf(-0.008, 0.044, 0, [0.024, 0.018, 0.019]));
  k.add(bead(), '#3a3432', xf(0.036, 0.042, 0, [0.013, 0.01, 0.009]));
}
