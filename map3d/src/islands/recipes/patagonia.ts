import { C, Kit, TEX, TOP, awayFrom, bead, block, box, car, cone, crowd, cyl, fir, hash, house, ico, jaggedCone, leafy, lobe, massif, mover, person, prism, puck, river, road, rockGeo, scatter, smoke, v, xf, bob, type Paint } from '../kit';
import { grow, lake, railFence, tent } from './denver';
import { pony } from './iceland';

/**
 * Patagonia: the granite needles of Fitz Roy over an ice field, Perito Moreno
 * calving into a milky-blue lake with a boat nosing up to it, the walkway
 * opposite the face, and an estancia with its gauchos and guanacos.
 */
export function patagonia(k: Kit) {
  puck(k, { radius: 0.97, top: '#b9b25a', side: '#b98a52', sideDark: '#8a6238' });
  const at = (x: number, z: number, y = 0) => v(x, TOP + y, z);

  const height = massif(k, {
    ridges: [
      [[-0.84, -0.2, 0.08], [-0.7, -0.4, 0.3], [-0.52, -0.54, 0.42], [-0.3, -0.62, 0.46], [-0.08, -0.62, 0.5], [0.14, -0.62, 0.44], [0.36, -0.66, 0.36], [0.56, -0.56, 0.44], [0.74, -0.38, 0.28], [0.86, -0.18, 0.07]],
      [[-0.52, -0.54, 0.4], [-0.44, -0.34, 0.2]],
      [[0.56, -0.56, 0.42], [0.66, -0.3, 0.2]],
    ],
    ice: [[0.24, -0.7, 0.34, 0.1], [0.2, -0.54, 0.25, 0.14], [0.14, -0.36, 0.14, 0.19], [0.1, -0.2, 0.1, 0.27]],
    bounds: [-0.97, 0.97, -0.95, 0.06], slope: 1.75, foot: 0.08, rim: 3, snow: 0.24, grass: 0.17,
    rock: ['#8c8078', '#9c8f86', '#7c716b'], grassPaint: ['#7f9a48', '#93a850', '#6f8f44'], drifts: ['#c9793a', '#d8a04a', '#b85a34'],
  });
  const up = (x: number, z: number) => Math.max(0, height(x, z));

  // --- Fitz Roy and its needles: sheer pink granite, snow at their feet
  for (const [x, z, r, h, lean] of [[-0.2, -0.6, 0.15, 0.76, 0.03], [-0.35, -0.58, 0.095, 0.48, 0.04], [-0.46, -0.55, 0.07, 0.34, 0.02], [-0.06, -0.6, 0.095, 0.54, -0.04], [0.03, -0.62, 0.05, 0.36, -0.03], [0.6, -0.55, 0.075, 0.38, 0.02], [0.7, -0.46, 0.05, 0.24, -0.02]]) {
    const y = TOP + up(x, z) - 0.14;
    k.textured(TEX.rock, () => {
      k.add(jaggedCone(k.rand, 9, 8, 0.4), '#b89a88', xf(x, y, z, [r, h, r * 0.78], [0, k.rand() * 6, lean]));
      for (let i = 0; i < 5; i++) {
        const a = 0.2 + i * 0.7, t = 0.35 + hash(i, h) * 0.4;
        k.add(jaggedCone(k.rand, 6, 5, 0.35), i % 2 ? '#a98a7a' : '#c4a694', xf(x + Math.cos(a) * r * 0.55, y, z + Math.sin(a) * r * 0.42, [r * 0.42, h * t, r * 0.34], [0, i, lean]));
      }
    });
  }

  // --- The lake and the calving face
  const shore = lobe(k, 0.12, 0.16, 0.43, 0.2, 5, 52);
  lake(k, shore, '#3fb4cc', '#c9b98c', 1.07);
  for (let row = 0; row < 3; row++) for (let i = 0; i < 40; i++) {
    const t = i / 39 - 0.5, h = (0.115 - t * t * 0.2) * (1 - row * 0.02) + hash(i, row) * 0.034;
    const x = 0.1 + t * 0.56, z = 0.062 - row * 0.03 - t * t * 0.34 + hash(row, i) * 0.012;
    k.add(cyl(0.55 + hash(i, 9) * 0.35, 1, 5), ['#8fd0ec', '#d3eefa', '#b2e0f3', '#eef9fd', '#6fbfe4'][Math.floor(hash(i, row + 4) * 5)], xf(x, TOP + h / 2, z, [0.0115, h, 0.013], [0.04, i, (hash(i, 3) - 0.5) * 0.14]));
  }
  const berg = (s: number) => Kit.model((m) => {
    m.add(ico(0), '#e9f7fc', xf(0, s * 0.3, 0, [s, s * 0.75, s * 0.8], [0.2, 0.4, 0.1]));
    m.add(ico(0), '#8fd0ec', xf(s * 0.6, s * 0.16, s * 0.3, [s * 0.6, s * 0.42, s * 0.5], [0.3, 1, 0]));
  });
  for (const [x, z, s] of [[-0.14, 0.12, 0.028], [-0.02, 0.13, 0.02], [0.3, 0.12, 0.03], [0.4, 0.18, 0.02], [0.18, 0.11, 0.017], [-0.22, 0.2, 0.018], [0.34, 0.24, 0.015]]) bob(k, berg(s), x, TOP + 0.009, z, { amp: 0.003, roll: 0.03, spin: 0.05, ry: x * 9 });
  // A slab breaks off the face now and then.
  k.part(() => {
    const object = Kit.model((m) => { m.add(cyl(0.7, 1, 5), '#8fd0ec', xf(0, 0.05, 0, [0.016, 0.1, 0.014])); m.add(cyl(0.7, 1, 5), '#e9f7fc', xf(0.016, 0.04, 0.003, [0.013, 0.08, 0.012])); });
    return { object, update: (t) => {
      const u = (t % 14) / 14, fall = Math.max(0, Math.min(1, (u - 0.45) * 9)), gone = Math.max(0, Math.min(1, (u - 0.6) * 4));
      object.position.set(0.08, TOP + 0.004 - gone * 0.12, 0.075 + fall * 0.03);
      object.rotation.x = fall * fall * 1.3;
    } };
  });
  const boat = Kit.model((m) => m.group(xf(0, 0, 0, 0.95), () => {
    m.add(block(0.1, 0.018, 0.036, 0.004), '#f8f6f0', xf(0, 0.009, 0));
    m.add(cone(4), '#f8f6f0', xf(0.05, 0.009, 0, [0.013, 0.026, 0.018], [0, 0, -Math.PI / 2]));
    m.add(box(), '#d8432c', xf(0, 0.012, 0, [0.102, 0.004, 0.037]));
    m.add(block(0.06, 0.018, 0.03, 0.003), '#f8f6f0', xf(-0.008, 0.026, 0));
    m.add(box(), '#2f5f8a', xf(-0.008, 0.028, 0, [0.061, 0.009, 0.031]), 'glass');
    for (let i = 0; i < 5; i++) m.group(xf(-0.03 + i * 0.011, 0.035, (i % 2) * 0.012 - 0.006, 0.8), () => person(m, { jacket: ['#e2345f', '#ffd23f', '#f05a3c'][i % 3] }));
  }));
  mover(k, boat, [at(-0.18, 0.26, 0.01), at(0.02, 0.215, 0.01), at(0.2, 0.2, 0.01), at(0.38, 0.27, 0.01)], { speed: 0.04, pingPong: true, dwell: 3 });

  // --- The river out, the gravel road beside it
  const flow = [at(-0.18, 0.325, 0.0085), at(-0.26, 0.46, 0.0085), at(-0.16, 0.62, 0.0085), at(-0.22, 0.95, 0.0085)];
  river(k, flow, 0.08, '#4fbdd2', 1.2, '#b7a67c', 'tail');
  const ruta = [at(-0.96, 0.3, 0.006), at(-0.7, 0.4, 0.006), at(-0.5, 0.54, 0.006), at(-0.33, 0.62, 0.006)];
  const east = [at(-0.05, 0.63, 0.006), at(0.18, 0.56, 0.006), at(0.45, 0.56, 0.006), at(0.95, 0.38, 0.006)];
  for (const r of [ruta, east]) road(k, r, 0.07, { paint: '#c9b48a', dash: null, reach: 0.12 });
  k.footprint('structure', () => k.group(xf(-0.19, TOP, 0.63, 1, [0, -0.03, 0]), () => {
    k.add(block(0.25, 0.013, 0.076, 0.002), '#9a7048', xf(0, 0.0185, 0));
    for (let i = 0; i < 15; i++) k.add(box(), i % 2 ? '#b98a5a' : '#a87848', xf(-0.117 + i * 0.0167, 0.0256, 0, [0.015, 0.002, 0.076]));
    for (const s of [-1, 1]) { k.add(box(), '#8a5c36', xf(0, 0.048, s * 0.037, [0.25, 0.004, 0.004])); for (let i = 0; i < 6; i++) k.add(box(), '#8a5c36', xf(-0.12 + i * 0.048, 0.036, s * 0.037, [0.005, 0.026, 0.005])); }
  }));
  mover(k, Kit.model((m) => m.group(xf(0, 0, 0, 1.1), () => { car(m, '#4f8f6a', { kind: 'pickup' }); m.add(block(0.026, 0.012, 0.026, 0.003), '#d8b25a', xf(-0.026, 0.032, 0)); })),
    [at(-0.82, 0.355, 0.009), at(-0.7, 0.4, 0.009), at(-0.5, 0.54, 0.009), at(-0.34, 0.615, 0.011), at(-0.3, 0.627, 0.026), at(-0.08, 0.633, 0.026), at(-0.04, 0.63, 0.011), at(0.18, 0.56, 0.009), at(0.45, 0.56, 0.009), at(0.78, 0.45, 0.009)], { speed: 0.07 });

  // --- The walkway opposite the ice, on stilts, full of people waiting for a crack
  const deck = [at(0.02, 0.45), at(0.14, 0.425), at(0.28, 0.43), at(0.42, 0.4), at(0.54, 0.33)];
  for (let i = 0; i < deck.length - 1; i++) {
    const a = deck[i], b = deck[i + 1], len = a.distanceTo(b), ry = -Math.atan2(b.z - a.z, b.x - a.x), n = Math.round(len / 0.014);
    for (let j = 0; j < n; j++) { const p = a.clone().lerp(b, (j + 0.5) / n); k.add(box(), ['#b98f62', '#a87f54', '#c49c6e'][j % 3], xf(p.x, p.y + 0.03, p.z, [len / n - 0.001, 0.005, 0.045], [0, ry, 0])); if (j % 4 === 0) for (const s of [-1, 1]) k.add(box(), '#7a5638', xf(p.x + Math.sin(ry) * s * 0.02, p.y + 0.028, p.z + Math.cos(ry) * s * 0.02, [0.004, 0.056, 0.004])); }
    const m = a.clone().lerp(b, 0.5);
    for (const s of [-1, 1]) k.add(box(), '#8a6240', xf(m.x + Math.sin(ry) * s * 0.021, m.y + 0.055, m.z + Math.cos(ry) * s * 0.021, [len, 0.003, 0.003], [0, ry, 0]));
    crowd(k, TOP + 0.032, [0.25, 0.6, 0.85].map((t, q) => { const p = a.clone().lerp(b, t); return [p.x, p.z, 1.6 + q * 0.3, ['#e2345f', '#ffd23f', '#2b78c4', '#f05a3c', '#3cc9b7'][(i * 3 + q) % 5]] as [number, number, number, string]; }), 1.15);
  }

  // --- The estancia: red-roofed house, barn, poplar windbreak, horses, a parrilla smoking
  house(k, -0.66, TOP, 0.13, { w: 0.18, d: 0.1, h: 0.066, floors: 1, bays: 4, ry: 0.2, wall: '#fbf6ea', roof: '#c8402e', kind: 'hip', pitch: 0.62, shutters: '#3f7f6a', chimney: true, door: '#3f7f6a' });
  k.footprint('structure', () => k.group(xf(-0.47, TOP, 0.16, 1, [0, -0.15, 0]), () => {
    k.add(block(0.08, 0.055, 0.1, 0.002), '#a8442e', xf(0, 0.0275, 0));
    k.add(prism(), '#a8442e', xf(0, 0.055, 0, [0.08, 0.042, 0.1]));
    for (const s of [-1, 1]) k.add(block(0.062, 0.005, 0.114, 0.001), '#8f979d', xf(s * 0.024, 0.077, 0, 1, [0, 0, -s * 0.81]));
    k.add(box(), '#fbf6ea', xf(0, 0.021, 0.051, [0.038, 0.042, 0.002]));
    k.add(box(), '#6b3a2a', xf(0, 0.02, 0.052, [0.032, 0.038, 0.002]));
    k.add(box(), C.windowBlue, xf(0, 0.066, 0.051, [0.014, 0.012, 0.003]), 'glass');
  }));
  for (let i = 0; i < 8; i++) poplar(k, -0.84 + i * 0.062, TOP + up(-0.84 + i * 0.062, 0.02 - i * 0.004), 0.02 - i * 0.004, 0.17 + hash(i, 2) * 0.04, i % 3 ? '#e0b83c' : '#c9a030');
  railFence(k, [at(-0.78, 0.25), at(-0.6, 0.28), at(-0.42, 0.28), at(-0.36, 0.36), at(-0.42, 0.45)]);
  for (const [x, z, ry, c, m] of [[-0.52, 0.34, 0.4, '#8a5232', '#3a2a22'], [-0.44, 0.38, 2.5, '#d8c4a0', '#f4ead6']] as const) k.group(xf(x, TOP, z, 1.25, [0, ry, 0]), () => pony(k, c, m));
  // A gaucho in a poncho, riding the fence line.
  const gaucho = Kit.model((m) => m.group(xf(0, 0, 0, 1.3), () => {
    pony(m, '#5a3826', '#2a1c16');
    m.add(cone(8), '#b8342c', xf(-0.002, 0.036, 0, [0.013, 0.026, 0.013]));
    m.add(bead(), '#c98f66', xf(-0.002, 0.066, 0, 0.0062));
    m.add(cyl(1, 1, 10), '#2a2420', xf(-0.002, 0.0705, 0, [0.0115, 0.0018, 0.0115]));
    m.add(cyl(1, 1, 8), '#2a2420', xf(-0.002, 0.0735, 0, [0.0055, 0.005, 0.0055]));
  }));
  mover(k, gaucho, [at(-0.82, 0.47), at(-0.68, 0.56), at(-0.54, 0.68), at(-0.42, 0.73)], { speed: 0.04, pingPong: true, dwell: 2 });
  k.group(xf(-0.57, TOP, 0.245, 1), () => { k.add(block(0.04, 0.016, 0.022, 0.002), '#9a8f86', xf(0, 0.008, 0)); k.add(box(), '#ff7a2c', xf(0, 0.0165, 0, [0.032, 0.002, 0.015]), 'glass'); });
  smoke(k, at(-0.57, 0.245, 0.02), { count: 5, height: 0.14, size: 0.009 });
  crowd(k, TOP, [[-0.6, 0.26, 0.1, '#ffffff'], [-0.53, 0.255, 3, '#3f7f9a']], 1.2);

  // --- Camp and trekkers, guanacos on the steppe
  for (const [x, z, ry, c] of [[0.66, 0.16, 0.4, '#f08a3c'], [0.76, 0.22, -0.3, '#ffd23f'], [0.72, 0.06, 0.8, '#3cc9b7']] as const) k.footprint('structure', () => k.group(xf(0, 0, 0), () => tent(k, x, z, ry, c)));
  [[0.64, 0.27], [0.68, 0.285], [0.72, 0.295]].forEach(([x, z], i) => k.group(xf(x, TOP, z, 1.2, [0, 0.2, 0]), () => person(k, { jacket: ['#e2345f', '#2b78c4', '#f05a3c'][i], pack: 'big', pole: true, hat: '#26324a' })));
  for (const [x, z, ry] of [[0.2, 0.7, 0.4], [0.29, 0.74, 2.8], [0.36, 0.68, 0.1], [0.12, 0.76, 1.2], [0.5, 0.68, -0.4], [0.44, 0.75, 3]]) k.group(xf(x, TOP, z, 1.35, [0, ry, 0]), () => guanaco(k));

  // --- Lenga beech in autumn red, tussock, calafate
  const keep = [awayFrom(flow, 0.085), awayFrom(ruta, 0.06), awayFrom(east, 0.06), awayFrom(deck, 0.07)], ring = grow(shore, 1.1);
  const wet = (x: number, z: number) => ring.some((p) => Math.hypot(p.x - x, p.y - z) < 0.05) || Math.hypot((x - 0.12) / 0.47, (z - 0.16) / 0.23) < 1;
  scatter(k, 520, [-0.92, 0.92, -0.35, 0.88], (x, z, i) => {
    const h = up(x, z);
    if (h > 0.2 || (z < 0.06 && Math.abs(x - 0.1) < 0.36)) return;
    const wood = z < 0.12 || x > 0.55;
    if (wood && i % 4) leafy(k, x, TOP + h - 0.004, z, 0.1 + hash(i, 4) * 0.04, i, ['#c9562c', '#d8842c', '#a8402a', '#8f9a3c']);
    else if (wood) fir(k, x, TOP + h - 0.004, z, 0.13, i, false, '#4d7f3c');
    else if (i % 5 === 0) for (let q = 0; q < 4; q++) k.add(bead(), ['#5f8f3c', '#7aa045', '#4d7f38', '#e8c23c'][q], xf(x + (hash(q, i) - 0.5) * 0.03, TOP + 0.007, z + (hash(i, q) - 0.5) * 0.024, q === 3 ? 0.006 : 0.013));
    else for (let q = 0; q < 5; q++) k.add(cone(3), q % 2 ? '#e0c868' : '#cdb04e', xf(x + (q - 2) * 0.0045, TOP, z + (q % 2) * 0.006, [0.004, 0.024, 0.004], [(q % 2) * 0.25, 0, (2 - q) * 0.2]));
  }, { seed: 5, gap: 0.05, clear: 0.02, coast: 0.055, clump: 0.34, keep: (x, z) => keep.every((f) => f(x, z)) && !wet(x, z) && !(x > 0.6 && x < 0.8 && z > 0.02 && z < 0.32) && !(x > -0.6 && x < -0.38 && z > 0.2 && z < 0.44) });
  for (const [x, z, s] of [[0.6, 0.62, 0.026], [0.65, 0.6, 0.018], [-0.36, 0.78, 0.024], [-0.05, 0.5, 0.02], [-0.4, 0.03, 0.028], [0.05, 0.8, 0.02]]) k.textured(TEX.rock, () => k.add(rockGeo(), '#a59a8c', xf(x, TOP + s * 0.3, z, s, [0, x * 30, 0])));
}

function poplar(k: Kit, x: number, y: number, z: number, h: number, paint: Paint) {
  k.add(cyl(1, 1, 5), '#7a5a40', xf(x, y + h * 0.08, z, [h * 0.03, h * 0.18, h * 0.03]));
  k.add(bead(), paint, xf(x, y + h * 0.55, z, [h * 0.13, h * 0.45, h * 0.13]));
  k.add(cone(7), paint, xf(x, y + h * 0.62, z, [h * 0.105, h * 0.42, h * 0.105]));
}

/** A guanaco, facing +x. */
function guanaco(k: Kit) {
  for (const x of [-0.011, 0.011]) for (const z of [-0.004, 0.004]) k.add(cyl(1, 1, 4), '#f0e2c8', xf(x, 0.013, z, [0.0019, 0.026, 0.0019]));
  k.add(bead(), '#c98a50', xf(0, 0.032, 0, [0.0185, 0.0105, 0.009]));
  k.add(bead(), '#f7ecd8', xf(0, 0.0275, 0, [0.0165, 0.0085, 0.0082]));
  k.add(cyl(0.7, 1, 5), '#c98a50', xf(0.0185, 0.048, 0, [0.0036, 0.032, 0.0036], [0, 0, -0.22]));
  k.add(bead(), '#8a6a54', xf(0.0245, 0.0655, 0, [0.0072, 0.0044, 0.004]));
  for (const s of [-1, 1]) k.add(cone(3), '#8a6a54', xf(0.0205, 0.068, s * 0.0022, [0.0013, 0.008, 0.0013]));
}
