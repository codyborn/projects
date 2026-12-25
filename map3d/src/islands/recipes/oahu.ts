import { BufferAttribute, BufferGeometry, DoubleSide, Group, Mesh, MeshStandardMaterial, RingGeometry, Vector3 } from 'three';
import { C, Kit, TEX, awayFrom, bead, bench, blobOutline, block, bob, box, bus, car, coastAt, cone, crowd, cyl, flames, hash, house, jaggedCone, lamp, leafy, massif, parasol, paving, person, plateau, poly, puck, rectOutline, ribbon, road, rockGeo, scaleOutline, scatter, slab, stall, towerBlock, traffic, v, xf } from '../kit';
import { cocoPalm } from './roatan';

/**
 * Oahu: the fluted green wall of the Ko'olau with its waterfalls and a
 * rainbow, the Pali road running into its tunnel, pineapple rows and taro
 * ponds below, Waikiki's hotels around the pink one, Diamond Head on the
 * point, and a North Shore barrel breaking out front.
 */
export function oahu(k: Kit) {
  const BEACH = 0.16, HIGH = 0.33;
  puck(k, { radius: 0.98, top: '#f9e8c0', side: '#e6c787', sideDark: C.sandDark, topY: BEACH });
  const shore = k.shore!;
  const land = scaleOutline(blobOutline(k.rand, 0.84, 0.05, 56, [1.09, 0.75]), 1, 0, -0.27);
  plateau(k, land, BEACH - 0.02, HIGH, '#74c04a', '#a8683c');
  k.shore = land;
  k.topY = HIGH;
  const at = (x: number, z: number, y = 0.006) => v(x, HIGH + y, z);

  // --- The Ko'olau: one long crest, with a sharp spur every few steps
  const crest: [number, number, number][] = [[-0.88, -0.42, 0.14], [-0.7, -0.55, 0.42], [-0.52, -0.6, 0.6], [-0.36, -0.62, 0.5], [-0.2, -0.64, 0.68], [-0.04, -0.63, 0.58], [0.12, -0.64, 0.78], [0.26, -0.62, 0.6], [0.42, -0.6, 0.66], [0.58, -0.56, 0.46], [0.74, -0.48, 0.34], [0.88, -0.36, 0.12]];
  const crestAt = (x: number) => {
    const i = Math.max(0, Math.min(crest.length - 2, crest.findIndex((p) => p[0] > x) - 1)), a = crest[i], b = crest[i + 1], t = (x - a[0]) / (b[0] - a[0]);
    return { z: a[1] + (b[1] - a[1]) * t, h: a[2] + (b[2] - a[2]) * t };
  };
  const spurs = [-0.72, -0.6, -0.48, -0.37, -0.25, -0.12, 0.01, 0.12, 0.24, 0.35, 0.46, 0.58, 0.7];
  const height = massif(k, {
    ridges: [crest, ...spurs.map((x, i): [number, number, number][] => {
      const c = crestAt(x), long = 0.2 + hash(i, 3) * 0.07, dx = (hash(i, 5) - 0.5) * 0.04;
      return [[x, c.z, c.h], [x + dx * 0.4, c.z + long * 0.4, c.h * 0.7], [x + dx, c.z + long, c.h * 0.27], [x + dx * 1.4, c.z + long + 0.08, 0.05]];
    })],
    bounds: [-0.96, 0.96, -0.95, -0.12], slope: 3.6, foot: 0.05, grass: 3, rough: [0.035, 0.012], rim: 4, cell: 0.016, smooth: true,
    grassPaint: ['#46a044', '#54b04c', '#66bf54'], rock: ['#37883e', '#419545', '#4a9a48'],
  });
  const gy = (x: number, z: number) => HIGH + Math.max(0, height(x, z)) - 0.005;
  // Waterfalls down the hollows between the spurs, each to a pool.
  for (const [x, z0, z1] of [[-0.43, -0.54, -0.34], [0.18, -0.56, -0.35], [0.4, -0.53, -0.33]] as const) {
    const fall = Array.from({ length: 12 }, (_, i) => { const z = z0 + ((z1 - z0) * i) / 11; return v(x, Math.max(gy(x - 0.007, z), gy(x, z), gy(x + 0.007, z)) + 0.011, z); });
    k.add(ribbon(fall, 0.024, { speed: 1.6, samples: 30 }), '#d8f3fb', undefined, 'water');
    for (const s of [-1, 0.6]) k.add(ribbon(fall.map((p, i) => v(p.x + s * 0.005 + Math.sin(i * 1.3 + s) * 0.002, p.y + 0.003, p.z + 0.002)), 0.005, { samples: 24 }), '#ffffff');
    k.add(cyl(1, 1, 14), '#8d8b7c', xf(x, HIGH + 0.003, z1 + 0.025, [0.042, 0.008, 0.03]));
    k.add(cyl(1, 1, 14), '#4fc4d6', xf(x, HIGH + 0.0065, z1 + 0.025, [0.035, 0.004, 0.024]), 'water');
    for (let i = 0; i < 4; i++) k.add(bead(), '#ffffff', xf(x + (i - 1.5) * 0.008, HIGH + 0.011, z1 + 0.008, 0.007));
  }
  rainbow(k);

  // --- Roads: the coast road, and the Pali up to its tunnel
  const main = [at(-0.95, -0.17), at(-0.5, -0.07), at(-0.1, -0.03), at(0.3, -0.07), at(0.6, -0.11), at(0.95, -0.15)];
  road(k, main, 0.075);
  const pali = [at(-0.12, -0.05), at(-0.15, -0.16), at(-0.11, -0.27), at(-0.12, -0.42)];
  road(k, pali, 0.06, { fit: false, dash: null });
  k.footprint('structure', () => k.group(xf(-0.12, HIGH, -0.365), () => {
    k.textured(TEX.rock, () => k.add(block(0.15, 0.1, 0.05, 0.004), '#b7ad98', xf(0, 0.05, 0)));
    k.add(box(), '#d8cfba', xf(0, 0.103, 0.002, [0.162, 0.009, 0.058]));
    k.add(box(), '#26282c', xf(0, 0.028, 0.0255, [0.064, 0.056, 0.003]));
    k.add(cyl(1, 1, 16), '#26282c', xf(0, 0.055, 0.0255, [0.032, 0.003, 0.032], [Math.PI / 2, 0, 0]));
    for (const s of [-1, 1]) k.add(bead(), '#ffe9a8', xf(s * 0.045, 0.07, 0.027, 0.005), 'glass');
  }));
  const lane = (pts: Vector3[], dx: number, dz: number) => pts.map((p) => p.clone().add(v(dx, 0.003, dz)));
  traffic(k, Kit.model((m) => bus(m, '#fffaf0', 1, '#f0a83c')), lane(main, 0, 0.017), { speed: 0.06 });
  traffic(k, Kit.model((m) => { car(m, '#e2542c', { kind: 'pickup' }); for (const [i, c] of ['#ffd23f', '#3cc9b7'].entries()) m.add(bead(), c, xf(-0.022, 0.034 + i * 0.005, (i - 0.5) * 0.012, [0.036, 0.0025, 0.008], [0, 0, 0.12])); }), lane(main, 0, -0.017).reverse(), { speed: 0.085 });
  traffic(k, Kit.model((m) => car(m, '#3cc0c9')), lane(pali, 0.014, 0), { speed: 0.055 });

  // --- Below the cliffs: pineapples in red dirt on one side, taro ponds on the other
  const fx = 0.73, fz = -0.03;
  const field = rectOutline(fx, fz, 0.25, 0.1, 0.06);
  paving(k, field, HIGH, '#b5552e', 0.014);
  for (let r = 0; r < 4; r++) for (let c = 0; c < 10; c++) {
    const a = -0.108 + c * 0.024, b = -0.036 + r * 0.024, x = fx + a + b * 0.06, z = fz - a * 0.06 + b;
    k.add(bead(), '#e8a02c', xf(x, HIGH + 0.021, z, [0.0055, 0.008, 0.0055]));
    k.add(cone(5), '#5f9a4c', xf(x, HIGH + 0.027, z, [0.005, 0.011, 0.005]));
    for (let q = 0; q < 4; q++) k.add(cone(3), '#7fae5a', xf(x, HIGH + 0.013, z, [0.003, 0.015, 0.002], [1.0, q * 1.57 + r, 0]));
  }
  for (const [x, z] of [[0.08, -0.2], [0.19, -0.205], [0.3, -0.21], [0.12, -0.135], [0.225, -0.14]]) {
    paving(k, rectOutline(x, z, 0.1, 0.055), HIGH, '#7a5a38', 0.007);
    k.add(box(), '#5fb0b8', xf(x, HIGH + 0.0078, z, [0.088, 0.001, 0.043]), 'water');
    for (let i = 0; i < 12; i++) k.add(bead(), i % 3 ? '#4fa348' : '#77c050', xf(x - 0.036 + (i % 6) * 0.0145, HIGH + 0.015, z + (i < 6 ? -0.011 : 0.011), [0.0065, 0.003, 0.0055], [0.4, i, 0]));
  }
  // Plantation cottages under the windward end, and the garlic shrimp truck.
  ([[0.47, -0.235, '#8fd3c8', '#c8553a'], [0.64, -0.24, '#ffe08a', '#e4e8ea'], [0.8, -0.225, '#ffffff', '#3f86b0'], [-0.78, -0.08, '#ffb8a0', '#4f8f6a']] as const).forEach(([x, z, wall, roof], i) => {
    house(k, x, HIGH, z, { w: 0.12, d: 0.085, floors: 1, h: 0.055, wall, roof, kind: 'hip', pitch: 0.42, trim: '#ffffff', door: '#7a4626', boxes: i % 2 === 0 });
    k.group(xf(x, HIGH, z + 0.055), () => {
      k.add(box(), '#c49767', xf(0, 0.006, 0, [0.11, 0.005, 0.028]));
      for (const s of [-1, 0, 1]) k.add(box(), '#ffffff', xf(s * 0.05, 0.028, 0.012, [0.003, 0.045, 0.003]));
      k.add(box(), roof, xf(0, 0.052, 0.002, [0.122, 0.004, 0.034], [0.22, 0, 0]));
    });
  });

  // --- Waikiki
  const promenade = [-0.7, -0.5, -0.3, -0.1, 0.1, 0.2].map((x) => at(x, edgeZ(land, x) - 0.045));
  k.add(ribbon(promenade, 0.05, { samples: 40 }), '#efd9bd');
  towerBlock(k, -0.63, HIGH, 0.0, { w: 0.13, d: 0.08, h: 0.24, ry: 0.12, skin: 'bands', wall: '#ffffff', glass: '#5fa8c8', balconies: '#ffffff', top: 'garden' });
  towerBlock(k, -0.45, HIGH, 0.055, { w: 0.13, d: 0.09, h: 0.35, ry: 0.08, skin: 'bands', wall: '#fbf3e2', glass: '#4f9fc8', balconies: '#ffffff', top: 'plant' });
  // The tower with a rainbow up its side.
  const ry = 0.05, rx = -0.29, rz = 0.08;
  const top = towerBlock(k, rx, HIGH, rz, { w: 0.11, d: 0.09, h: 0.31, ry, skin: 'grid', wall: '#f7efe0', glass: '#5f9cc4', top: 'pad' });
  ['#e2453c', '#f49a3c', '#ffd84a', '#5cb858', '#3f8fd0', '#8a5fc0'].forEach((c, i) => k.add(box(), c, xf(rx + 0.0575, (HIGH + top) / 2, rz - 0.028 + i * 0.011, [0.004, top - HIGH - 0.02, 0.011], [0, ry, 0])));
  pinkHotel(k, -0.06, HIGH, 0.115);
  towerBlock(k, 0.16, HIGH, 0.09, { w: 0.09, d: 0.09, h: 0.2, skin: 'bands', wall: '#ffffff', glass: '#58b0b8', balconies: '#d8f0ee', top: 'garden' });
  for (const [x, c] of [[-0.56, '#e2542c'], [-0.42, '#3cc9b7'], [-0.35, '#f0b02c'], [0.13, '#ff7aa8']] as const) parasol(k, x, HIGH + 0.004, edgeZ(land, x) - 0.085, c, 0.85);
  // The Duke, arms open, board behind him, always wearing leis.
  k.group(xf(-0.23, HIGH, edgeZ(land, -0.23) - 0.03, 1.5), () => {
    k.add(block(0.026, 0.012, 0.022, 0.002), '#8d8b7c', xf(0, 0.006, 0));
    k.add(bead(), '#5a4a34', xf(0, 0.052, -0.009, [0.0085, 0.042, 0.0025]));
    for (const s of [-1, 1]) {
      k.add(cyl(1, 1, 5), '#7a6242', xf(s * 0.004, 0.022, 0, [0.003, 0.022, 0.003]));
      k.add(cyl(1, 1, 5), '#7a6242', xf(s * 0.014, 0.043, 0.002, [0.0024, 0.021, 0.0024], [0, 0, s * 1.25]));
    }
    k.add(bead(), '#7a6242', xf(0, 0.038, 0, [0.0075, 0.012, 0.006]));
    k.add(bead(), '#7a6242', xf(0, 0.055, 0, 0.0065));
    k.add(bead(), '#ff5f8f', xf(0, 0.045, 0.002, [0.0085, 0.0035, 0.007]));
    k.add(bead(), '#ffd23f', xf(0, 0.041, 0.003, [0.007, 0.003, 0.0065]));
  });
  for (let i = 0; i < 11; i++) { const x = -0.76 + i * 0.094; if (Math.abs(x + 0.23) > 0.035 && Math.abs(x + 0.06) > 0.1) cocoPalm(k, x, HIGH, edgeZ(land, x) - 0.022, 0.17 + hash(i, 2) * 0.07, i); }
  for (const x of [-0.6, -0.36, -0.13, 0.08]) lamp(k, x, HIGH, edgeZ(land, x) - 0.07, 0.08, '#4a4038');
  bench(k, -0.48, HIGH, edgeZ(land, -0.48) - 0.05);
  crowd(k, HIGH + 0.006, [-0.64, -0.53, -0.4, -0.2, -0.17, 0.03, 0.05].map((x, i) => [x, edgeZ(land, x) - 0.05, i * 2, ['#ff7aa8', '#ffffff', '#3cc9b7', '#ffd23f', '#e2542c', '#2b78c4', '#ffffff'][i]]), 1.2);

  // --- Diamond Head: a tuff ring rising off the beach, highest on the seaward side
  const cx = 0.5, cz = 0.27, R = 0.2;
  k.shore = null;
  k.topY = BEACH;
  const rimAt = (i: number): [number, number, number] => {
    const a = (i / 18) * Math.PI * 2, peak = Math.max(0, Math.cos(a - 0.75));
    return [cx + Math.cos(a) * R * 1.12, cz + Math.sin(a) * R * 0.92, 0.29 + peak ** 3 * 0.19 + (hash(i % 18, 8) - 0.5) * 0.035];
  };
  const ribs = Array.from({ length: 18 }, (_, i): [number, number, number][] => { const p = rimAt(i), d = 1.42; return [p, [cx + (p[0] - cx) * d, cz + (p[1] - cz) * d, 0.13]]; });
  const crater = massif(k, {
    ridges: [Array.from({ length: 19 }, (_, i) => rimAt(i)), ...ribs],
    bounds: [cx - 0.42, cx + 0.42, cz - 0.36, cz + 0.38], slope: 2.3, foot: 0.02, grass: 0.17, rough: [0.03, 0.03], cell: 0.019,
    grassPaint: ['#8fa650', '#a3ae58', '#7d9a48'], rock: ['#b59a62', '#a88c56', '#c2a86e', '#97904e'],
  });
  k.textured(TEX.ground, () => k.add(cyl(1, 1, 28), '#9fb556', xf(cx, HIGH - 0.02, cz, [R * 0.97, 0.09, R * 0.82])));
  for (let i = 0; i < 16; i++) k.add(bead(), i % 2 ? '#6f9440' : '#86a84c', xf(cx + (hash(i, 1) - 0.5) * 0.2, HIGH + 0.03, cz + (hash(i, 2) - 0.5) * 0.15, 0.011));
  // Hikers and the lookout on the summit.
  const sum = rimAt(2);
  k.add(block(0.034, 0.022, 0.026, 0.002), '#cfc8b4', xf(sum[0], BEACH + crater(sum[0], sum[1]) + 0.008, sum[1]));
  k.group(xf(sum[0], BEACH + crater(sum[0], sum[1]) + 0.018, sum[1]), () => crowd(k, 0, [[-0.008, 0, 1, '#e2345f'], [0.009, 0.003, 2, '#ffd23f']], 0.9));
  // The lighthouse on its foot.
  k.footprint('structure', () => k.group(xf(0.4, BEACH, 0.685, 1.25), () => {
    k.textured(TEX.rock, () => k.add(cyl(0.85, 1, 9), '#8d7a58', xf(0, 0.012, 0, [0.06, 0.03, 0.045])));
    k.add(cyl(0.72, 1, 12), '#ffffff', xf(0, 0.075, 0, [0.017, 0.1, 0.017]));
    k.add(cyl(1, 1, 12), '#ffffff', xf(0, 0.127, 0, [0.018, 0.005, 0.018]));
    k.add(cyl(1, 1, 10), '#ffe9a8', xf(0, 0.137, 0, [0.01, 0.016, 0.01]), 'glass');
    k.add(cone(10), '#d8342c', xf(0, 0.145, 0, [0.0145, 0.015, 0.0145]));
    k.add(block(0.036, 0.022, 0.028, 0.002), '#ffffff', xf(-0.032, 0.036, 0.004));
    k.add(box(), '#d8342c', xf(-0.032, 0.049, 0.004, [0.042, 0.005, 0.034]));
  }));

  // --- Trees over whatever is left
  k.shore = land;
  k.topY = HIGH;
  scatter(k, 800, [-0.92, 0.92, -0.5, 0.2], (x, z, i) => {
    const y = gy(x, z);
    if (y > HIGH + 0.12) return;
    if (i % 4 === 0) cocoPalm(k, x, y, z, 0.12 + hash(i, 6) * 0.06, i, 6);
    else if (i % 9 === 1) leafy(k, x, y - 0.003, z, 0.075, i, ['#ff9ab0', '#ffd9a0', '#ff7f6a']);
    else leafy(k, x, y - 0.004, z, 0.065 + hash(i, 7) * 0.04, i, ['#3f8f3a', '#5cab42', '#2f7a34']);
  }, { gap: 0.056, clear: 0.012, coast: 0.05, keep: (x, z) => awayFrom(main, 0.055)(x, z) && awayFrom(pali, 0.045)(x, z) && awayFrom(promenade, 0.04)(x, z) && Math.hypot((x - cx) / 1.12, z - cz) > 0.32 && !(x > 0.01 && x < 0.37 && z > -0.26 && z < -0.09) && !(Math.abs(x - fx) < 0.15 && Math.abs(z - fz) < 0.075) && !(x > -0.24 && x < 0.1 && z > 0.02) && ![-0.43, 0.18, 0.4].some((a) => Math.hypot(a - x, z + 0.32) < 0.06) });
  k.shore = shore;
  k.topY = BEACH;

  // --- The beach
  k.add(slab(scaleOutline(shore, 0.985), BEACH - 0.02, BEACH + 0.001, 0.002), '#ead3a0');
  k.add(slab(scaleOutline(shore, 0.92), BEACH - 0.02, BEACH + 0.0025, 0.002), '#fbedca');
  for (const x of [-0.5, 0.02]) for (let i = 0; i < 8; i++) k.add(block(0.07, 0.012, 0.028, 0.002), '#d9b888', xf(x, HIGH - 0.012 - i * 0.02, edgeZ(land, x) - 0.012 + i * 0.025));
  // Lava rock along the point and the east shore.
  for (let i = 0; i < 26; i++) {
    const p = coastAt(shore, -0.35 + (i / 25) * 1.35, 0.03), s = 0.02 + hash(i, 1) * 0.024;
    k.textured(TEX.rock, () => k.add(rockGeo(), ['#4f4a4c', '#5f5856', '#423e42'][i % 3], xf(p.x, BEACH + 0.004, p.y, [s, s * 0.8, s * 0.85], [0, i, 0])));
  }
  const shades = ['#ff7aa8', '#ffd23f', '#3cc9b7', '#f47a2c'];
  for (const [i, [x, z]] of ([[-0.7, 0.44], [-0.56, 0.5], [-0.42, 0.56], [-0.62, 0.6], [-0.46, 0.68], [-0.3, 0.6], [-0.3, 0.75]] as const).entries()) {
    parasol(k, x, BEACH, z, shades[i % 4], 1.2);
    k.add(box(), ['#fff1c0', '#8fd8ee', '#ff9ab8'][i % 3], xf(x + 0.05, BEACH + 0.005, z + 0.015, [0.024, 0.003, 0.054], [0, 0.2, 0]));
  }
  // Surfboard rack and the shave ice stand.
  k.group(xf(-0.72, BEACH, 0.3, 1.1, [0, 0.35, 0]), () => {
    for (const y of [0.028, 0.058]) k.add(box(), '#8a5f3c', xf(0, y, -0.006, [0.17, 0.004, 0.004]));
    for (let i = 0; i < 7; i++) k.add(bead(), ['#ffd23f', '#e2345f', '#fffaf0', '#3cc9b7', '#f47a2c', '#2b78c4', '#ffb8d0'][i], xf(-0.072 + i * 0.024, 0.05, 0.002, [0.0105, 0.052, 0.0035], [-0.15, 0, 0]));
  });
  stall(k, -0.34, BEACH, 0.42, '#3f9fe0', { s: 1.3, goods: ['#ff4f6a', '#ffd23f', '#4fb0ff', '#7cd858'] });
  // Three scoops of sign: a shave ice in its paper cone.
  k.group(xf(-0.34, BEACH + 0.125, 0.415, 1.4), () => {
    k.add(cone(10), '#fffaf0', xf(0, 0, 0, [0.014, 0.03, 0.014], [Math.PI, 0, 0]));
    ['#ff4f6a', '#ffd23f', '#4fb0ff'].forEach((c, i) => k.add(bead(), c, xf((i - 1) * 0.007, 0.007, 0, [0.0095, 0.013, 0.013])));
  });
  // Hula by torchlight.
  k.footprint('structure', () => {
    k.add(cyl(1, 1, 24), '#a8703f', xf(0.03, BEACH + 0.008, 0.62, [0.13, 0.016, 0.085]));
    k.add(cyl(1, 1, 24), '#c98f55', xf(0.03, BEACH + 0.0165, 0.62, [0.122, 0.003, 0.078]));
  });
  for (const [i, x] of [-0.05, 0.03, 0.11].entries()) hula(k, x, BEACH + 0.018, 0.63 - (i === 1 ? 0.015 : 0), i);
  for (const [x, z] of [[-0.12, 0.6], [0.18, 0.6], [-0.09, 0.73], [0.15, 0.73]]) {
    k.add(cyl(1, 0.7, 5), '#8a5f3c', xf(x, BEACH + 0.05, z, [0.004, 0.1, 0.004]));
    k.add(cyl(1, 0.6, 7), '#6b4428', xf(x, BEACH + 0.103, z, [0.008, 0.014, 0.008]));
    k.group(xf(x, BEACH + 0.105, z, 0.28), () => flames(k, 0, 0, 0));
  }
  crowd(k, BEACH, [[-0.06, 0.8, 1.4, '#ffd23f'], [0.0, 0.82, 1.5, '#e2345f'], [0.05, 0.81, 1.7, '#ffffff'], [-0.33, 0.51, 1.57, '#3cc9b7'], [-0.29, 0.5, 1.8, '#ff7aa8'], [-0.52, 0.4, 2, '#2b78c4'], [-0.2, 0.68, 0, '#f47a2c'], [-0.72, 0.53, 1, '#ffffff'], [-0.55, 0.74, 2.2, '#e2345f']], 1.2);
  [[-0.82, 0.22, 0.2], [-0.76, 0.42, 0.22], [-0.16, 0.46, 0.19], [0.2, 0.47, 0.2], [0.24, 0.78, 0.21], [-0.68, 0.66, 0.18]].forEach(([x, z, h], i) => cocoPalm(k, x, BEACH, z, h, i + 5, 9));
  // A honu hauled out to sleep, with the rope line round it.
  k.group(xf(-0.16, BEACH + 0.003, 0.88, 1.15, [0, 0.7, 0]), () => turtle(k));
  for (let i = 0; i < 7; i++) { const a = Math.PI * (1.0 + i / 6); k.add(cyl(1, 1, 4), '#e2542c', xf(-0.16 + Math.cos(a) * 0.075, BEACH + 0.014, 0.875 + Math.sin(a) * 0.05, [0.002, 0.028, 0.002])); }

  // --- Offshore
  barrel(k, -0.8, 0.95);
  for (const [x, z, r, p] of [[0.32, 1.12, 0.1, 0], [0.62, 1.02, 0.07, 2.4]] as const) {
    const honu = Kit.model((m) => turtle(m));
    k.part(() => {
      const object = honu.clone();
      return { object, update: (t) => { const a = t * 0.25 + p; object.position.set(x + Math.cos(a) * r, 0.045 + Math.sin(t * 0.8 + p) * 0.006, z + Math.sin(a) * r * 0.6); object.rotation.set(0, -Math.atan2(Math.cos(a) * 0.6, -Math.sin(a)), Math.sin(t * 0.8 + p) * 0.08); } };
    });
  }
  // Outrigger canoe, four paddling.
  const wa = Kit.model((m) => m.group(xf(0, 0.012, 0), () => {
    m.add(slab(poly([[0.11, 0], [0.07, 0.011], [-0.08, 0.011], [-0.1, 0], [-0.08, -0.011], [0.07, -0.011]]), -0.01, 0.014, 0.003, 0.3), '#c8432c');
    m.add(slab(poly([[0.09, 0], [0.06, 0.007], [-0.075, 0.007], [-0.075, -0.007], [0.06, -0.007]]), 0.012, 0.0148, 0), '#e8c898');
    m.add(bead(), '#f0b02c', xf(0, 0.009, 0.052, [0.07, 0.006, 0.006]));
    for (const x of [-0.036, 0.036]) m.add(cyl(1, 1, 5), '#8a5f3c', xf(x, 0.014, 0.026, [0.002, 0.056, 0.002], [Math.PI / 2, 0, 0]));
    for (let i = 0; i < 4; i++) {
      const x = 0.055 - i * 0.038;
      m.group(xf(x, 0.004, 0), () => person(m, { jacket: ['#ffd23f', '#3cc9b7', '#ffffff', '#ff7aa8'][i], skin: '#b07a50', hat: '#2a2018' }));
      m.add(cyl(1, 1, 4), '#b98a5a', xf(x + 0.012, 0.018, i % 2 ? 0.014 : -0.014, [0.0014, 0.044, 0.0014], [i % 2 ? -0.3 : 0.3, 0, -0.3]));
    }
  }));
  bob(k, wa, 1.0, 0, 0.72, { ry: 0.55, amp: 0.004, roll: 0.03, s: 1.3, sea: true });
  // Mokoli'i, the little hat of an islet off the windward side.
  k.textured(TEX.rock, () => k.add(cyl(0.9, 1, 12), '#5f5650', xf(1.14, 0.0, -0.1, [0.15, 0.12, 0.11])));
  k.textured(TEX.ground, () => k.add(jaggedCone(k.rand, 14, 7, 0.55), '#5a9a48', xf(1.14, 0.04, -0.1, [0.14, 0.26, 0.105])));
  for (let i = 0; i < 9; i++) k.add(bead(), ['#3f8f3a', '#5cab42'][i % 2], xf(1.14 + Math.cos(i * 0.7) * 0.115, 0.07, -0.1 + Math.sin(i * 0.7) * 0.085, [0.024, 0.017, 0.02]));
}

/** Front edge of an outline at `x`. */
function edgeZ(o: { x: number; y: number }[], x: number) {
  let best = -9;
  for (let i = 0; i < o.length; i++) {
    const a = o[i], b = o[(i + 1) % o.length];
    if ((a.x - x) * (b.x - x) > 0 || a.x === b.x) continue;
    best = Math.max(best, a.y + ((x - a.x) / (b.x - a.x)) * (b.y - a.y));
  }
  return best;
}

/** The Royal Hawaiian: long pink wings, arches, a bell tower in the middle. */
function pinkHotel(k: Kit, x: number, y: number, z: number) {
  const pink = '#ff9db4', deep = '#f27f9c';
  k.footprint('structure', () => k.group(xf(x, y, z), () => {
    const wing = (wx: number, wz: number, w: number, h: number, d: number) => {
      k.add(block(w, h, d, 0.003), pink, xf(wx, h / 2, wz));
      k.add(box(), '#ffd0da', xf(wx, h + 0.002, wz, [w + 0.006, 0.007, d + 0.006]));
      const n = Math.round(w / 0.026), floors = Math.round(h / 0.032);
      for (let f = 0; f < floors; f++) for (let i = 0; i < n; i++) {
        const px = wx - w / 2 + ((i + 0.5) * w) / n, py = 0.018 + f * 0.032;
        k.add(box(), f ? '#4f86a8' : '#7a4450', xf(px, py, wz + d / 2, [0.012, f ? 0.017 : 0.024, 0.003]), 'glass');
        if (f === 0) k.add(cyl(1, 1, 10), '#7a4450', xf(px, py + 0.011, wz + d / 2, [0.006, 0.003, 0.006], [Math.PI / 2, 0, 0]), 'glass');
        else k.add(box(), '#fff0f3', xf(px, py - 0.011, wz + d / 2 + 0.003, [0.016, 0.003, 0.007]));
      }
    };
    wing(0, -0.01, 0.23, 0.13, 0.06);
    wing(-0.088, 0.03, 0.054, 0.1, 0.05);
    wing(0.088, 0.03, 0.054, 0.1, 0.05);
    wing(0, 0.0, 0.07, 0.165, 0.06);
    k.add(block(0.034, 0.045, 0.034, 0.002), pink, xf(0, 0.19, 0));
    k.add(box(), '#7a4450', xf(0, 0.192, 0.0175, [0.013, 0.024, 0.002]), 'glass');
    k.add(cone(4), deep, xf(0, 0.212, 0, [0.03, 0.022, 0.03], [0, Math.PI / 4, 0]));
    k.add(cyl(1, 1, 4), '#ffffff', xf(0, 0.25, 0, [0.0014, 0.036, 0.0014]));
    k.add(box(), deep, xf(0.012, 0.261, 0, [0.022, 0.013, 0.0016]));
  }));
}

/** A dancer swaying from the hips: leaf skirt, lei, flowers in the hair. */
function hula(k: Kit, x: number, y: number, z: number, i: number) {
  const skin = '#b07a50';
  const body = Kit.model((m) => {
    m.add(cone(10), '#6fae45', xf(0, 0.004, 0, [0.0125, 0.03, 0.0125]));
    for (let q = 0; q < 9; q++) m.add(cone(3), q % 2 ? '#8cc455' : '#4f9238', xf(Math.cos(q * 0.7) * 0.0085, 0.002, Math.sin(q * 0.7) * 0.0085, [0.003, 0.025, 0.003]));
    m.add(bead(), skin, xf(0, 0.034, 0, [0.0065, 0.011, 0.0055]));
    m.add(bead(), '#e2345f', xf(0, 0.037, 0.001, [0.0072, 0.004, 0.0062]));
    m.add(bead(), '#fff3c0', xf(0, 0.043, 0.001, [0.0075, 0.0025, 0.0065]));
    m.add(bead(), skin, xf(0, 0.051, 0, 0.0065));
    m.add(bead(), '#2a1c14', xf(0, 0.052, -0.003, [0.0074, 0.0085, 0.006]));
    m.add(bead(), '#ff5f8f', xf(0.006, 0.055, 0.002, 0.0028));
    for (const s of [0, 1]) m.add(cyl(1, 1, 5), skin, xf(0.0105, 0.041 + s * 0.003, s * 0.006, [0.0016, 0.018, 0.0016], [0, 0, -1.45 + s * 0.2]));
  });
  body.scale.setScalar(1.45);
  k.part(() => {
    const object = body.clone();
    return { object, update: (t) => { const a = t * 1.7 + i * 0.35; object.position.set(x + Math.sin(a) * 0.009, y, z); object.rotation.set(0, Math.sin(a * 0.5) > 0 ? 0 : Math.PI * 0.9, Math.sin(a) * 0.12); } };
  });
}

/** A green sea turtle, nose toward +x, about 0.08 long. */
function turtle(k: Kit) {
  const skin = '#8fa05a';
  k.add(bead(), '#6b5a34', xf(0, 0.01, 0, [0.029, 0.013, 0.023]));
  for (let i = 0; i < 6; i++) k.add(bead(), i % 2 ? '#8a7440' : '#54662f', xf(Math.cos(i * 1.05) * 0.014, 0.0165, Math.sin(i * 1.05) * 0.011, [0.0075, 0.005, 0.0065]));
  k.add(bead(), '#8a7440', xf(0, 0.0195, 0, [0.009, 0.005, 0.007]));
  k.add(bead(), skin, xf(0.036, 0.009, 0, [0.01, 0.0075, 0.0075]));
  for (const s of [-1, 1]) {
    k.add(bead(), '#1c1c1c', xf(0.04, 0.0125, s * 0.0055, 0.0017));
    k.add(bead(), skin, xf(0.014, 0.005, s * 0.029, [0.0075, 0.0025, 0.018], [0, s * 0.6, 0]));
    k.add(bead(), skin, xf(-0.025, 0.004, s * 0.017, [0.006, 0.0025, 0.0095], [0, s * -0.7, 0]));
  }
}

/** The rainbow over the pali: thin see-through bands behind the crest. */
function rainbow(k: Kit) {
  const mats = ['#ff4f4f', '#ff9f3f', '#ffe14f', '#5fd860', '#4fa8ff', '#9a6fe0'].map((color) => new MeshStandardMaterial({ color, emissive: color, emissiveIntensity: 0.18, roughness: 1, transparent: true, opacity: 0.55, side: DoubleSide, depthWrite: false }));
  k.part(() => {
    const object = new Group();
    mats.forEach((m, i) => object.add(new Mesh(new RingGeometry(0.79 - i * 0.019, 0.809 - i * 0.019, 64, 1, 0, Math.PI), m)));
    return { object, update: () => {} };
  }, xf(0.06, -0.02, -0.82, [1.06, 1.5, 1]));
}

/** A North Shore barrel peeling along the reef, somebody tucked inside it. */
function barrel(k: Kit, x: number, z: number) {
  const N = 40, full = [[-0.13, -0.02], [-0.075, 0.035], [-0.035, 0.085], [0.0, 0.122], [0.035, 0.137], [0.068, 0.127], [0.088, 0.098], [0.092, 0.066]];
  const low = [[-0.13, -0.02], [-0.08, 0.012], [-0.04, 0.03], [0.0, 0.038], [0.04, 0.026], [0.075, 0.006], [0.1, -0.012], [0.12, -0.02]];
  const face = [[0.0, -0.02], [-0.03, 0.02], [-0.03, 0.06], [-0.005, 0.1], [0.03, 0.124], [0.062, 0.117], [0.082, 0.094], [0.092, 0.066]];
  const flat = [[0.12, -0.02], [0.1, -0.018], [0.08, -0.004], [0.05, 0.014], [0.03, 0.022], [0.04, 0.02], [0.08, 0.0], [0.12, -0.02]];
  const pos: number[] = [], col: number[] = [], idx: number[] = [];
  const paint = (r: number, g: number, b: number) => col.push(r, g, b);
  [[full, low], [face, flat]].forEach(([hi, lo], sheet) => {
    const base = pos.length / 3;
    for (let i = 0; i <= N; i++) {
      const u = i / N, c = Math.min(1, u / 0.22) * Math.min(1, (1 - u) / 0.55), e = c * c * (3 - 2 * c);
      hi.forEach((h, j) => {
        pos.push((u - 0.5) * 0.85, lo[j][1] * Math.min(1, e * 3) + (h[1] - lo[j][1]) * e - 0.05 * (1 - e) ** 2, lo[j][0] + (h[0] - lo[j][0]) * e);
        const lip = j >= 6 || (sheet === 0 && j >= 5 && i % 3 === 0) || u < 0.2;
        if (lip) paint(0.93, 0.98, 1);
        else if (sheet) paint(0.06 + j * 0.03, 0.5 + j * 0.05, 0.6 + j * 0.04);
        else paint(0.03 + j * 0.015, 0.33 + j * 0.045, 0.5 + j * 0.035);
      });
    }
    for (let i = 0; i < N; i++) for (let j = 0; j < 7; j++) {
      const a = base + i * 8 + j, b = a + 8;
      idx.push(a, a + 1, b, a + 1, b + 1, b);
    }
  });
  const g = new BufferGeometry();
  g.setAttribute('position', new BufferAttribute(new Float32Array(pos), 3));
  g.setAttribute('color', new BufferAttribute(new Float32Array(col), 3));
  g.setIndex(idx);
  g.computeVertexNormals();
  const water = new MeshStandardMaterial({ vertexColors: true, roughness: 0.25, side: DoubleSide });
  const foam = Kit.model((m) => {
    for (let i = 0; i < 46; i++) m.add(bead(), i % 4 ? '#ffffff' : '#dff3fa', xf(-0.45 + hash(i, 1) * 0.2, 0.004 + hash(i, 2) * 0.035, -0.03 + hash(i, 3) * 0.17, 0.014 + hash(i, 4) * 0.016));
    for (let i = 0; i < 30; i++) m.add(bead(), '#ffffff', xf(-0.3 + i * 0.013, 0.006, 0.1 + hash(i, 5) * 0.03, 0.007 + hash(i, 6) * 0.008));
  });
  const surfer = Kit.model((m) => {
    m.add(bead(), '#ffd23f', xf(0, 0.003, 0, [0.036, 0.003, 0.009]));
    m.group(xf(0, 0.004, 0, 1.25, [0, 0, -0.25]), () => person(m, { jacket: '#c98f66', legs: '#e2345f', hat: '#e8c26a' }));
    for (const s of [-1, 1]) m.add(cyl(1, 1, 4), '#c98f66', xf(s * 0.012 + 0.006, 0.034, 0, [0.002, 0.02, 0.002], [0, 0, s * 1.3]));
  });
  k.part(() => {
    const object = new Group(), wave = new Mesh(g.clone(), water), spray = foam.clone(), s = surfer.clone();
    object.add(wave, spray, s);
    return { object, update: (t) => {
      // It rises and settles as it peels.
      const q = 0.93 + Math.sin(t * 0.9) * 0.07;
      wave.scale.set(1, q, 1);
      spray.scale.set(1, 0.9 + Math.sin(t * 2.3) * 0.12, 1);
      spray.position.x = Math.sin(t * 0.9) * 0.012;
      s.position.set(0.17 + Math.sin(t * 0.55) * 0.05, 0.045 + Math.sin(t * 1.7) * 0.006, 0.105);
      s.rotation.x = -0.18 + Math.sin(t * 1.3) * 0.08;
    } };
  }, xf(x, 0.0, z, 0.95, [0, -0.62, 0]));
}
