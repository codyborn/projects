import { Vector3 } from 'three';
import { C, Kit, TEX, TOP, along, awayFrom, bead, block, box, cactus, car, cone, crowd, cyl, flames, hash, lobe, lounger, mover, traffic, path, person, puck, road, rockGeo, scatter, slab, smoke, sphere, stringLights, tube, v, xf } from '../kit';
import { adirondack } from './denver';

/**
 * Joshua Tree: rounded granite piled up behind, with an arch and climbers on
 * it, a glass house with its plunge pool, Joshua trees, a silver trailer, a
 * wind pump, and an old convertible on the road through.
 */
export function joshua_tree(k: Kit) {
  puck(k, { radius: 0.97, top: '#ecd3a0', side: C.ochre, sideDark: C.sandDark });
  const at = (x: number, z: number, y = 0) => v(x, TOP + y, z);
  const stone = ['#d8a878', '#e2b686', '#cc9a6c', '#ecc496'];

  // --- The rock piles: big domes split by joints, smaller blocks heaped on and round them
  const rock = (x: number, y: number, z: number, sx: number, sy: number, sz: number, i: number, r = 0) =>
    k.textured(TEX.rock, () => k.add(rockGeo(), stone[Math.floor(hash(i, 3) * 4)], xf(x, TOP + y, z, [sx, sy, sz], [r, hash(i, 1) * 6, (hash(i, 2) - 0.5) * 0.35])));
  const pile = (cx: number, cz: number, w: number, d: number, h: number, seed: number) => k.footprint('structure', () => {
    for (let i = 0; i < 46; i++) {
      const a = hash(i, seed) * Math.PI * 2, q = Math.sqrt(hash(i, seed + 5)), top = h * Math.pow(1 - q, 0.75);
      const y = top * hash(i, seed + 9), s = 0.045 + hash(i, seed + 2) * 0.055 + (1 - q) * 0.025;
      rock(cx + Math.cos(a) * q * w, y + s * 0.35, cz + Math.sin(a) * q * d, s * 1.15, s, s, i + seed);
    }
    for (let i = 0; i < 14; i++) { const t = i / 13; rock(cx + (hash(i, seed + 7) - 0.5) * w * 0.7 * (1 - t), t * h * 0.68, cz - 0.03 + (hash(i, seed + 8) - 0.5) * d * 0.5, 0.125 - t * 0.04, 0.105 - t * 0.03, 0.105 - t * 0.03, i + seed * 3); }
  });
  pile(-0.36, -0.56, 0.3, 0.2, 0.5, 1);
  pile(0.18, -0.68, 0.24, 0.15, 0.36, 20);
  pile(0.6, -0.44, 0.17, 0.15, 0.3, 40);
  // A balanced boulder on the highest pile.
  rock(-0.42, 0.45, -0.56, 0.085, 0.055, 0.07, 77);
  // Arch Rock.
  k.footprint('structure', () => k.textured(TEX.rock, () => {
    const pts = [[-0.1, -0.02], [-0.095, 0.07], [-0.055, 0.135], [0.01, 0.155], [0.07, 0.12], [0.1, 0.05], [0.11, -0.02]].map(([a, b]) => at(0.2 + a * 1.25, -0.37 - a * 0.2, b * 1.25));
    k.add(tube(pts, 0.034, 9), '#dcae7e');
    for (let i = 0; i < 9; i++) { const p = pts[Math.floor(i * 0.75)]; k.add(rockGeo(), stone[i % 4], xf(p.x, p.y, p.z, [0.044, 0.038, 0.042], [i, i * 2, 0])); }
  }));
  // Climbers: one on the wall with a rope, one belaying, one on top.
  const wall = at(-0.31, -0.355, 0.17);
  k.group(xf(wall.x, wall.y, wall.z + 0.02, 1.25, [0, 1.57, 0.25]), () => person(k, { jacket: '#e2345f', hat: '#ffd23f' }));
  k.add(cyl(1, 1, 4), '#3cc9b7', along(at(-0.32, -0.42, 0.42), wall.clone().add(v(0, 0.03, 0.025)), 0.0016));
  k.add(cyl(1, 1, 4), '#3cc9b7', along(wall.clone().add(v(0, 0.03, 0.025)), at(-0.27, -0.26, 0.03), 0.0016));
  crowd(k, TOP, [[-0.27, -0.255, 1.7, '#2b78c4'], [-0.22, -0.25, 2.2, '#f0b02c']], 1.25);

  // --- The house: long, low, all glass on this side, a deep roof over the deck
  const hx = -0.12, hz = -0.03;
  k.footprint('structure', () => k.group(xf(hx, TOP, hz), () => {
    const w = 0.5, d = 0.17, h = 0.092;
    k.add(block(w + 0.09, 0.016, d + 0.16, 0.003), '#d9d3c8', xf(0.01, 0.006, 0.05));
    k.add(block(w, h, 0.012, 0.002), '#f7f3ea', xf(0, 0.014 + h / 2, -d / 2));
    k.add(block(0.014, h, d, 0.002), '#b98a5a', xf(-w / 2, 0.014 + h / 2, 0));
    k.add(block(0.012, h, d, 0.002), '#f7f3ea', xf(w * 0.18, 0.014 + h / 2, 0));
    k.add(block(w * 0.98, h - 0.004, d * 0.9, 0.001), '#4f8fb4', xf(0, 0.014 + h / 2, -0.004), 'glass');
    for (let i = 0; i <= 11; i++) k.add(box(), '#3a3f48', xf(-w / 2 + (i * w) / 11, 0.014 + h / 2, d * 0.45, [0.004, h, 0.006]));
    k.add(box(), '#3a3f48', xf(0, 0.014 + h * 0.72, d * 0.45, [w, 0.003, 0.006]));
    // Rusted steel end wing and the flat roof, with panels and a skylight.
    k.add(block(0.1, h * 1.35, d * 0.8, 0.002), '#a8573a', xf(w / 2 + 0.035, 0.014 + h * 0.675, -0.015));
    for (let i = 0; i < 6; i++) k.add(box(), '#8a452e', xf(w / 2 - 0.008 + i * 0.017, 0.014 + h * 0.675, d * 0.4 - 0.0145, [0.002, h * 1.33, 0.003]));
    k.add(box(), '#4f8fb4', xf(w / 2 + 0.035, 0.014 + h * 0.75, d * 0.4 - 0.0135, [0.045, 0.034, 0.004]), 'glass');
    k.add(block(w + 0.05, 0.013, d + 0.075, 0.002), '#8a5c3a', xf(-0.012, 0.02 + h, 0.02));
    k.add(block(w + 0.044, 0.006, d + 0.069, 0.002), '#f2ede2', xf(-0.012, 0.029 + h, 0.02));
    for (let i = 0; i < 6; i++) k.add(box(), '#26385a', xf(-0.2 + i * 0.044, 0.041 + h, -0.03, [0.039, 0.003, 0.06], [0.32, 0, 0]));
    k.add(block(0.05, 0.012, 0.04, 0.002), '#4f8fb4', xf(0.14, 0.036 + h, 0), 'glass');
    for (const x of [-w / 2 + 0.01, -0.06, w * 0.28]) k.add(box(), '#3a3f48', xf(x, 0.014 + h / 2, d / 2 + 0.043, [0.005, h, 0.005]));
    // The deck and an outdoor table.
    for (let i = 0; i < 9; i++) k.add(box(), i % 2 ? '#b07c4c' : '#a06e42', xf(0, 0.0148, d / 2 + 0.006 + i * 0.0078, [w, 0.002, 0.007]));
    k.add(block(0.06, 0.004, 0.024, 0.001), '#8a5c3a', xf(-0.13, 0.035, d / 2 + 0.032));
    for (const s of [-1, 1]) { k.add(box(), '#3a3f48', xf(-0.13 + s * 0.024, 0.025, d / 2 + 0.032, [0.003, 0.02, 0.018])); k.add(box(), '#c49c6e', xf(-0.13, 0.024, d / 2 + 0.032 + s * 0.022, [0.056, 0.004, 0.009])); }
  }));
  crowd(k, TOP + 0.016, [[hx - 0.02, hz + 0.125, -1.2, '#ffffff'], [hx + 0.05, hz + 0.12, 2.6, '#e2542c']], 1.2);
  // The plunge pool, stock-tank hot tub, loungers.
  k.footprint('structure', () => {
    k.add(block(0.27, 0.014, 0.15, 0.003), '#f0ebdf', xf(0.0, TOP + 0.006, 0.235));
    k.add(box(), '#38b9d0', xf(0.0, TOP + 0.0135, 0.235, [0.22, 0.002, 0.1]), 'water');
  });
  k.group(xf(0.03, TOP - 0.018, 0.225, 1.1, [0, 0.5, 0]), () => person(k, { jacket: '#c98f66' }));
  k.add(cyl(1, 1, 18), '#aab4ba', xf(0.21, TOP + 0.016, 0.21, [0.038, 0.034, 0.038]));
  k.add(cyl(1, 1, 18), '#38b9d0', xf(0.21, TOP + 0.034, 0.21, [0.034, 0.002, 0.034]), 'water');
  smoke(k, at(0.21, 0.21, 0.035), { count: 4, height: 0.07, size: 0.009, steam: true });
  for (const [x, ry] of [[-0.19, 0.2], [-0.25, 0.3]]) k.group(xf(x, TOP, 0.25, 0.68, [0, ry, 0]), () => lounger(k, 0, 0, 0, 0, '#f7f3ea'));
  k.group(xf(-0.25, TOP + 0.024, 0.255, 1, [0, 0.3, 0]), () => k.add(bead(), '#e2345f', xf(0, 0.004, 0.005, [0.0085, 0.006, 0.022])));

  // --- The fire circle, under lights strung between posts
  const fx = -0.52, fz = 0.27;
  k.textured(TEX.ground, () => k.add(slab(lobe(k, fx, fz, 0.135, 0.115, 2), TOP - 0.01, TOP + 0.003, 0.001), '#dcbc84'));
  for (let i = 0; i < 10; i++) k.add(rockGeo(), stone[i % 4], xf(fx + Math.cos(i * 0.628) * 0.032, TOP + 0.007, fz + Math.sin(i * 0.628) * 0.032, 0.0115));
  k.group(xf(fx, TOP + 0.005, fz, 0.6), () => flames(k, 0, 0, 0));
  [0.3, 1.5, 2.7, 3.9, 5.1].forEach((a, i) => {
    const x = fx + Math.cos(a) * 0.09, z = fz + Math.sin(a) * 0.08;
    k.group(xf(x, TOP + 0.003, z, 0.6, [0, Math.PI * 1.5 - a, 0]), () => adirondack(k, ['#e2654a', '#3cc0b0', '#f0b44c'][i % 3]));
    if (i % 2 === 0) crowd(k, TOP + 0.01, [[x, z, Math.PI - a, ['#2b78c4', '#ffd23f', '#8a4fc0'][i / 2]]], 1.15);
  });
  const posts = [at(-0.68, 0.2, 0.12), at(-0.62, 0.39, 0.12), at(-0.41, 0.38, 0.12), at(-0.4, 0.17, 0.12)];
  posts.forEach((p, i) => {
    k.add(cyl(1, 1, 5), '#7a5638', xf(p.x, p.y - 0.06, p.z, [0.003, 0.12, 0.003]));
    stringLights(k, p, posts[(i + 1) % 4], { n: 10, sag: 0.025, colors: ['#ffe39a'], size: 0.0065 });
  });
  // A telescope for the Milky Way.
  k.group(xf(-0.35, TOP, 0.33, 1.1, [0, 0.7, 0]), () => {
    for (let i = 0; i < 3; i++) k.add(cyl(1, 1, 4), '#4a4f58', along(new Vector3(0, 0.036, 0), new Vector3(Math.cos(i * 2.1) * 0.016, 0, Math.sin(i * 2.1) * 0.016), 0.0014));
    k.add(cyl(1, 1, 10), '#f7f3ea', xf(0.004, 0.046, 0, [0.006, 0.044, 0.006], [0, 0, -0.7]));
  });
  crowd(k, TOP, [[-0.375, 0.345, 0.7, '#3f4f8a']], 1.2);

  // --- The road through, an old convertible on it; the drive and a mailbox
  const main = [at(-0.95, 0.5, 0.006), at(-0.55, 0.53, 0.006), at(-0.1, 0.47, 0.006), at(0.35, 0.5, 0.006), at(0.95, 0.36, 0.006)];
  road(k, main, 0.085, { paint: '#74706e', dash: '#ffd76a', reach: 0.12 });
  const drive = [at(0.32, 0.48, 0.005), at(0.33, 0.32, 0.005), at(0.27, 0.12, 0.005)];
  path(k, drive, 0.06, '#d8b680', { fit: false });
  const convertible = Kit.model((m) => m.group(xf(0, 0, 0, 1.2), () => {
    m.add(block(0.1, 0.015, 0.038, 0.005), '#3cc0b0', xf(0, 0.017, 0));
    m.add(box(), '#fffaf0', xf(0, 0.013, 0, [0.101, 0.003, 0.0385]));
    m.add(box(), '#7a3a2c', xf(-0.008, 0.0252, 0, [0.036, 0.002, 0.029]));
    m.add(box(), '#cfe8f4', xf(0.014, 0.031, 0, [0.002, 0.012, 0.031], [0, 0, 0.35]), 'glass');
    for (const s of [-1, 1]) { m.add(box(), '#3cc0b0', xf(-0.044, 0.0275, s * 0.016, [0.022, 0.008, 0.002])); m.add(bead(), '#fff6d2', xf(0.05, 0.019, s * 0.013, 0.0035), 'glass'); m.add(bead(), '#d8342c', xf(-0.051, 0.021, s * 0.014, 0.003), 'glass'); m.group(xf(-0.008, 0.004, s * 0.008, 0.85), () => person(m, { jacket: s > 0 ? '#e2345f' : '#fffaf0', hat: s > 0 ? '#d8b25a' : '#4a2f20' })); }
    for (const x of [-0.031, 0.032]) m.add(cyl(1, 1, 10), '#26262b', xf(x, 0.009, 0, [0.009, 0.04, 0.009], [Math.PI / 2, 0, 0]));
  }));
  traffic(k, convertible, main.map((p, i) => p.clone().add(v(i === 0 ? 0.14 : i === 4 ? -0.14 : 0, 0.004, i === 4 ? 0.06 : 0.017))), { speed: 0.09 });
  k.group(xf(0.34, TOP + 0.006, 0.24, 1.1, [0, 1.6, 0]), () => car(k, '#e8dcc0', { kind: 'pickup' }));

  // The silver trailer with its awning out.
  k.footprint('structure', () => k.group(xf(0.62, TOP, 0.13, 1.1, [0, -0.35, 0]), () => {
    k.add(sphere(), '#cfd6da', xf(0, 0.05, 0, [0.088, 0.036, 0.036]));
    k.add(block(0.12, 0.05, 0.066, 0.016), '#dce2e6', xf(0, 0.046, 0));
    for (const x of [-0.035, 0.036]) k.add(box(), C.windowBlue, xf(x, 0.055, 0.0335, [0.024, 0.016, 0.003]), 'glass');
    k.add(box(), '#a9b3b9', xf(0.002, 0.044, 0.0335, [0.02, 0.042, 0.003]));
    k.add(box(), '#e2654a', xf(0, 0.031, 0.0332, [0.12, 0.003, 0.003]));
    for (const s of [-1, 1]) k.add(cyl(1, 1, 10), '#26262b', xf(s * 0.012, 0.0115, 0.028, [0.0115, 0.01, 0.0115], [Math.PI / 2, 0, 0]));
    for (let i = 0; i < 8; i++) k.add(box(), i % 2 ? '#fffaf0' : '#e2654a', xf(-0.044 + i * 0.0126, 0.07, 0.064, [0.0126, 0.002, 0.062], [0.22, 0, 0]));
    for (const s of [-1, 1]) k.add(cyl(1, 1, 4), '#8d949a', xf(s * 0.046, 0.031, 0.091, [0.0014, 0.062, 0.0014]));
  }));
  crowd(k, TOP, [[0.62, 0.235, 0.3, '#3cc9b7'], [0.67, 0.25, 2.9, '#f0b02c']], 1.2);

  // The wind pump and its tank, turning.
  const wx = 0.75, wz = -0.12, wh = 0.27;
  k.footprint('structure', () => {
    for (const a of [-1, 1]) for (const b of [-1, 1]) k.add(cyl(1, 1, 4), '#8a6a50', along(at(wx + a * 0.032, wz + b * 0.032), at(wx + a * 0.006, wz + b * 0.006, wh), 0.0028));
    for (const t of [0.25, 0.5, 0.75]) for (const [a, b, ry] of [[0, 1, 0], [0, -1, 0], [1, 0, 1.57], [-1, 0, 1.57]]) { const q = 0.032 - 0.026 * t; k.add(box(), '#8a6a50', xf(wx + a * q, TOP + wh * t, wz + b * q, [q * 2, 0.0025, 0.0025], [0, ry, 0])); }
    k.add(cyl(1, 1, 14), '#9a8f84', xf(wx - 0.08, TOP + 0.022, wz + 0.02, [0.034, 0.044, 0.034]));
    k.add(cyl(1, 1, 14), '#38a9c0', xf(wx - 0.08, TOP + 0.0445, wz + 0.02, [0.031, 0.002, 0.031]), 'water');
    k.add(box(), '#e2654a', xf(wx, TOP + wh + 0.006, wz - 0.045, [0.002, 0.026, 0.034]));
    k.add(box(), '#8d949a', xf(wx, TOP + wh + 0.006, wz - 0.014, [0.003, 0.003, 0.05]));
  });
  const fan = Kit.model((m) => {
    for (let i = 0; i < 14; i++) m.group(xf(0, 0, 0, 1, [0, 0, (i / 14) * Math.PI * 2]), () => m.add(box(), i % 2 ? '#dfe4e6' : '#c4ccd0', xf(0, 0.031, 0, [0.0095, 0.036, 0.0015], [0, 0.5, 0])));
    m.add(cyl(1, 1, 8), '#6b7278', xf(0, 0, 0, [0.007, 0.012, 0.007], [Math.PI / 2, 0, 0]));
  });
  k.part(() => { const object = fan.clone(); return { object, update: (t) => void (object.rotation.z = t * 0.9) }; }, xf(wx, TOP + wh + 0.006, wz + 0.016));

  // --- Plants: Joshua trees first, then cholla, ocotillo, yucca, scrub and stones
  for (const [x, z, h, i] of [[-0.76, -0.12, 0.34, 1], [0.44, -0.2, 0.36, 2], [-0.66, 0.68, 0.3, 3], [0.55, 0.62, 0.33, 4], [-0.45, -0.17, 0.26, 5], [0.76, 0.5, 0.24, 6], [0.12, 0.66, 0.27, 7], [-0.82, 0.32, 0.25, 8], [0.45, 0.02, 0.22, 9], [-0.3, 0.72, 0.2, 10], [0.83, 0.15, 0.22, 11]]) joshua(k, x, z, h, i);
  for (const [x, z, h] of [[-0.66, 0.0, 0.17], [0.3, 0.72, 0.16], [-0.12, 0.62, 0.13], [0.67, 0.35, 0.14]]) cactus(k, x, TOP, z, h);
  const clear = [awayFrom(main, 0.07), awayFrom(drive, 0.05)];
  scatter(k, 420, [-0.92, 0.92, -0.5, 0.88], (x, z, i) => {
    const kind = i % 6;
    if (kind === 0) for (let q = 0; q < 7; q++) k.add(cone(4), q % 2 ? '#8fae5a' : '#7a9a4c', xf(x, TOP, z, [0.0035, 0.038, 0.0035], [Math.cos(q) * 0.7, 0, Math.sin(q) * 0.7]));
    else if (kind === 1) { for (let q = 0; q < 5; q++) k.add(bead(), q % 2 ? '#f0e6a4' : '#d8cf84', xf(x + (hash(q, i) - 0.5) * 0.028, TOP + 0.012 + q * 0.006, z + (hash(i, q) - 0.5) * 0.02, [0.0068, 0.0125, 0.0068], [0, 0, (hash(q, i) - 0.5) * 1.2])); }
    else if (kind === 2) for (let q = 0; q < 7; q++) { const a = q * 0.9, e = at(x + Math.cos(a) * 0.026, z + Math.sin(a) * 0.022, 0.085); k.add(cyl(1, 1, 3), '#7f8a50', along(at(x, z), e, 0.0016)); k.add(bead(), '#e2442c', xf(e.x, e.y, e.z, [0.003, 0.008, 0.003])); }
    else if (kind === 3) { const s = 0.012 + hash(i, 4) * 0.022; k.textured(TEX.rock, () => { k.add(rockGeo(), stone[i % 4], xf(x, TOP + s * 0.4, z, s, [0, i, 0])); k.add(rockGeo(), stone[(i + 1) % 4], xf(x + s * 1.2, TOP + s * 0.2, z + s * 0.4, s * 0.6, [0, i, 0])); }); }
    else for (let q = 0; q < 4; q++) k.add(bead(), ['#a9b06a', '#8f9a58', '#bdbb78', '#e8c84c'][kind === 5 ? q : q % 3], xf(x + (hash(q, i) - 0.5) * 0.034, TOP + 0.007, z + (hash(i, q) - 0.5) * 0.028, q === 3 ? 0.006 : [0.013, 0.011, 0.013]));
  }, { seed: 6, gap: 0.062, clear: 0.03, coast: 0.055, clump: 0.32, keep: (x, z) => clear.every((f) => f(x, z)) && Math.hypot(x - fx, z - fz) > 0.17 && !(x > -0.36 && x < 0.27 && z > 0.05 && z < 0.34) && !(x > 0.5 && x < 0.76 && z > 0.02 && z < 0.29) });
  // A coyote trotting past.
  const coyote = Kit.model((m) => m.group(xf(0, 0, 0, 1.2), () => {
    for (const x of [-0.011, 0.011]) for (const z of [-0.003, 0.003]) m.add(cyl(1, 1, 4), '#b08a5c', xf(x, 0.007, z, [0.0015, 0.014, 0.0015]));
    m.add(bead(), '#c49a68', xf(0, 0.018, 0, [0.0165, 0.0068, 0.0058]));
    m.add(bead(), '#c49a68', xf(0.0185, 0.0255, 0, [0.007, 0.0048, 0.0044]));
    m.add(cone(4), '#8a6844', xf(0.024, 0.0245, 0, [0.0024, 0.008, 0.0024], [0, 0, -1.6]));
    for (const s of [-1, 1]) m.add(cone(3), '#8a6844', xf(0.0165, 0.0285, s * 0.0025, [0.0017, 0.007, 0.0017]));
    m.add(bead(), '#a87f52', xf(-0.02, 0.0165, 0, [0.0095, 0.003, 0.003], [0, 0, 0.5]));
  }));
  mover(k, coyote, [at(-0.4, 0.63), at(-0.18, 0.72), at(0.02, 0.76), at(0.22, 0.6), at(0.42, 0.7), at(0.6, 0.54)], { speed: 0.06, pingPong: true, dwell: 3 });
}

/** A Joshua tree: a shaggy trunk that forks and forks again, each arm ending in a ball of spikes. */
function joshua(k: Kit, x: number, z: number, h: number, seed: number) {
  k.footprint('prop', () => {
    const tuft = (p: Vector3, s: number, i: number) => {
      k.add(bead(), '#7f9a44', xf(p.x, p.y, p.z, s * 0.55));
      for (let q = 0; q < 14; q++) {
        const y = 1 - (q / 13) * 1.55, r = Math.sqrt(Math.max(0, 1 - y * y)), a = q * 2.4 + i, d = v(Math.cos(a) * r, y, Math.sin(a) * r);
        k.add(cyl(0, 1, 3), ['#8fb24c', '#a4c25a', '#6f9040'][q % 3], along(p, p.clone().addScaledVector(d, s), s * 0.16));
      }
    };
    const grow = (from: Vector3, dir: Vector3, len: number, r: number, depth: number, id: number) => {
      const to = from.clone().addScaledVector(dir, len);
      k.add(cyl(0.8, 1, 6), depth ? '#a07a54' : '#8f6a48', along(from, to, r));
      if (depth === 2) return tuft(to, h * 0.125, id);
      const n = depth ? 2 : 3;
      for (let i = 0; i < n; i++) {
        const a = (i / n) * Math.PI * 2 + hash(id + i, seed) * 2 + seed;
        const d = v(dir.x * 0.3 + Math.cos(a) * 0.8, 0.75 + hash(i, id + seed) * 0.35, dir.z * 0.3 + Math.sin(a) * 0.8).normalize();
        grow(to, d, h * (depth ? 0.17 : 0.24), r * 0.75, depth + 1, id * 3 + i + 1);
      }
    };
    grow(at0(x, z), v((hash(seed, 1) - 0.5) * 0.2, 1, 0).normalize(), h * 0.42, h * 0.05, 0, seed);
  });
}
const at0 = (x: number, z: number) => v(x, TOP - 0.004, z);
