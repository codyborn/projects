import { Vector2 } from 'three';
import { C, Kit, TOP, bead, bench, block, bob, box, car, cone, crowd, cupola, cyl, fountain, hash, hipRoof, house, lamp, leafy, lobe, mover, traffic, outside, parasol, path, paving, person, pond, prism, puck, rectOutline, road, rowboat, scatter, slab, slimCypress, stall, step, v, xf, awayFrom, type Paint } from '../kit';

const WHITE = '#f7f2e6';
const SLATE = '#5b7aa6';

/**
 * Madrid: the Royal Palace round its parade court, the formal gardens below,
 * taxis on the avenue, then the Metropolis, the Puerta de Alcalá and the
 * boating lake in the Retiro.
 */
export function madrid(k: Kit) {
  puck(k, { stretch: [1.08, 0.96], top: '#93cb55' });
  const y = TOP;

  // --- The palace: a long main range, two wings, corner pavilions
  const pz = -0.52;
  const court = rectOutline(0, -0.34, 0.5, 0.3);
  step(k, rectOutline(0, -0.4, 1.02, 0.54), y, y + 0.03, '#e6dcc4', '#c9bc9e');
  const g = y + 0.03;
  palaceRange(k, 0, g, pz, 0.62, 0.17, 0.19, 15);
  for (const s of [-1, 1]) {
    palaceRange(k, s * 0.35, g, -0.37, 0.15, 0.38, 0.17, 3);
    palaceRange(k, s * 0.35, g, -0.2, 0.18, 0.12, 0.21, 3);
    palaceRange(k, s * 0.4, g, pz, 0.17, 0.19, 0.22, 3);
  }
  // Portico: six columns, a pediment, and the blue dome above.
  k.footprint('structure', () => {
    k.add(block(0.22, 0.2, 0.05, 0.003), WHITE, xf(0, g + 0.1, pz + 0.095));
    for (let i = 0; i < 6; i++) k.add(cyl(0.85, 1, 8), '#ffffff', xf(-0.09 + i * 0.036, g + 0.12, pz + 0.128, [0.0065, 0.13, 0.0065]));
    k.add(box(), '#efe5cc', xf(0, g + 0.05, pz + 0.125, [0.23, 0.012, 0.03]));
    k.add(box(), '#efe5cc', xf(0, g + 0.19, pz + 0.125, [0.23, 0.012, 0.034]));
    k.add(prism(), WHITE, xf(0, g + 0.215, pz + 0.118, [0.24, 0.045, 0.045]));
    for (const x of [-0.072, -0.036, 0, 0.036, 0.072]) k.add(box(), C.windowBlue, xf(x, g + 0.12, pz + 0.1215, [0.016, 0.05, 0.002]), 'glass');
    for (const x of [-0.036, 0, 0.036]) {
      k.add(box(), '#5a4638', xf(x, g + 0.018, pz + 0.1215, [0.02, 0.036, 0.002]));
      k.add(cyl(1, 1, 10), '#5a4638', xf(x, g + 0.034, pz + 0.1215, [0.01, 0.002, 0.01], [Math.PI / 2, 0, 0]));
    }
    cupola(k, 0, g + 0.2, pz, 0.075, SLATE, { drum: WHITE, drumH: 0.055, tall: 1.05 });
  });
  // The parade court, its railings, and the guard marching.
  paving(k, court, g, '#d8ccb0');
  for (let i = 0; i < 6; i++) k.add(box(), '#c5b795', xf(0, g + 0.0068, -0.45 + i * 0.05, [0.5, 0.001, 0.003]));
  for (let i = 0; i < 27; i++) {
    const x = -0.26 + i * 0.02;
    if (Math.abs(x) < 0.035) continue;
    k.add(box(), '#2f3a48', xf(x, g + 0.02, -0.165, [0.002, 0.04, 0.002]));
    if (i % 5 === 0) k.add(box(), WHITE, xf(x, g + 0.024, -0.165, [0.013, 0.048, 0.013]));
    if (i % 5 === 0) k.add(bead(), '#ffe9a8', xf(x, g + 0.054, -0.165, 0.007), 'glass');
  }
  for (const s of [-1, 1]) k.add(box(), '#2f3a48', xf(s * 0.147, g + 0.035, -0.165, [0.225, 0.002, 0.002]));
  const guard = Kit.model((m) => {
    for (let i = 0; i < 4; i++) for (const s of [-1, 1]) m.group(xf(-i * 0.03, 0, s * 0.012, 1.15), () => person(m, { jacket: '#23366e', legs: '#c4322a', hat: '#1d2330', pole: true }));
  });
  mover(k, guard, [v(-0.17, g + 0.007, -0.3), v(0, g + 0.007, -0.33), v(0.2, g + 0.007, -0.3)], { speed: 0.035, pingPong: true });
  crowd(k, g + 0.006, [[-0.15, -0.2, 1.4, '#ffd23f'], [-0.12, -0.2, 1.7, '#e2345f'], [0.1, -0.2, 1.5, '#ffffff'], [0.14, -0.21, 1.8, '#3cc9b7']], 1.15);

  // --- Plaza de Oriente: clipped hedges, flower beds, a fountain in the middle
  paving(k, rectOutline(0, 0.015, 0.84, 0.24), y, '#e8dcbc');
  for (const s of [-1, 1]) for (const [x, w] of [[0.17, 0.13], [0.33, 0.13]]) for (const z of [-0.042, 0.072]) parterre(k, s * x, y + 0.006, z, w, 0.088, Math.round(x * 100) + (z > 0 ? 1 : 0));
  fountain(k, 0, y + 0.004, 0.015, 0.07, '#efe5cc');
  // Stone kings on their plinths.
  for (let i = 0; i < 8; i++) {
    const x = -0.42 + i * 0.12;
    if (Math.abs(x) < 0.05) continue;
    k.add(block(0.014, 0.024, 0.014, 0.002), '#d9ceb4', xf(x, y + 0.016, 0.128));
    k.group(xf(x, y + 0.028, 0.128, 0.75, [0, -1.57, 0]), () => person(k, { jacket: WHITE, legs: WHITE, skin: WHITE }));
  }

  // --- The avenue
  const avenue = [v(-0.98, y + 0.007, 0.14), v(-0.62, y + 0.007, 0.21), v(0, y + 0.007, 0.245), v(0.6, y + 0.007, 0.2), v(0.98, y + 0.007, 0.1)];
  road(k, avenue, 0.105);
  const lane = (o: number) => avenue.map((p) => p.clone().add(v(0, 0.002, o)));
  const taxi = Kit.model((m) => {
    m.group(xf(0, 0, 0, 0.95), () => car(m, '#ffffff', { kind: 'taxi' }));
    for (const s of [-1, 1]) m.add(box(), '#d8342c', xf(0.004, 0.017, s * 0.0174, [0.012, 0.014, 0.001], [0, 0, -0.5]));
  });
  traffic(k, taxi, lane(0.025), { speed: 0.085 });
  traffic(k, Kit.model((m) => car(m, '#2b78c4')), lane(-0.025).reverse(), { speed: 0.07 });
  for (const x of [-0.5, -0.17, 0.17, 0.5]) lamp(k, x, y, x * x * -0.12 + 0.317, 0.1);

  // --- Puerta de Alcalá in its flower beds
  const ax = 0.02, az = 0.55;
  paving(k, lobe(k, ax, az, 0.23, 0.17, 0.5, 48), y, '#dccfae');
  k.add(cyl(1, 1, 40), '#7fbf4a', xf(ax, y + 0.007, az, [0.18, 0.008, 0.115]));
  for (let i = 0; i < 40; i++) {
    const a = (i / 40) * Math.PI * 2;
    k.add(bead(), ['#e2345f', '#ffd23f', '#ffffff', '#f47a2c'][Math.floor(i / 5) % 4], xf(ax + Math.cos(a) * 0.165, y + 0.014, az + Math.sin(a) * 0.101, 0.009));
  }
  alcala(k, ax, y + 0.01, az - 0.01);
  for (const s of [-1, 1]) crowd(k, y + 0.006, [[ax + s * 0.2, az + 0.07, 1 + s, s > 0 ? '#e2345f' : '#2b78c4'], [ax + s * 0.21, az - 0.06, 2, '#ffffff']], 1.2);

  // --- Gran Vía: the Metropolis on its corner, neighbours and terraces
  paving(k, lobe(k, -0.52, 0.5, 0.3, 0.19, 2.2, 44), y, '#d9ccb0');
  metropolis(k, -0.46, y + 0.004, 0.44);
  house(k, -0.655, y, 0.375, { w: 0.13, d: 0.12, h: 0.22, floors: 4, bays: 3, kind: 'flat', wall: '#e7c08c', roof: '#d8ab72', shutters: '#4f7a5a', shop: true, awning: '#c4322a', ry: 0.2 });
  house(k, -0.79, y, 0.32, { w: 0.12, d: 0.11, h: 0.165, floors: 3, bays: 3, wall: '#f0d3b0', ry: 0.3, shop: true, awning: '#3c7a5a' });
  for (const [x, z, c] of [[-0.68, 0.53, '#c4322a'], [-0.6, 0.6, '#ffffff'], [-0.5, 0.64, '#f0b02c'], [-0.38, 0.62, '#c4322a']] as const) parasol(k, x, y + 0.004, z, c, 1.05);
  crowd(k, y + 0.005, [[-0.64, 0.57, 0.6, '#3cc9b7'], [-0.55, 0.56, -1.4, '#e2345f'], [-0.44, 0.58, 2.6, '#ffd23f'], [-0.34, 0.55, -0.4, '#2b78c4'], [-0.72, 0.46, 0.3, '#ffffff']], 1.2);
  // The bear and the strawberry tree.
  k.group(xf(-0.27, y + 0.004, 0.71, 1.1), () => {
    k.add(block(0.07, 0.03, 0.045, 0.003), '#b9ac92', xf(0, 0.015, 0));
    k.add(bead(), '#5c4a3a', xf(-0.012, 0.055, 0, [0.0135, 0.025, 0.0125], [0, 0, -0.3]));
    k.add(bead(), '#5c4a3a', xf(-0.003, 0.083, 0, [0.012, 0.0095, 0.0095]));
    k.add(cyl(1, 1, 5), '#5c4a3a', xf(0.005, 0.066, 0, [0.004, 0.026, 0.004], [0, 0, -1.1]));
    leafy(k, 0.02, 0.028, 0, 0.1, 2);
    for (let i = 0; i < 7; i++) k.add(bead(), '#e0412f', xf(0.02 + Math.cos(i * 2.4) * 0.022, 0.09 + hash(i, 2) * 0.022, Math.sin(i * 2.4) * 0.022 + 0.008, 0.0048));
  });

  // --- The Retiro: a boating lake with its colonnade
  const lake = lobe(k, 0.58, 0.5, 0.2, 0.12, 1.3, 40);
  pond(k, lake, y, C.water, { paint: '#e2d6b6', width: 0.03 });
  k.footprint('structure', () => {
    const cx = 0.6, cz = 0.44;
    for (let i = 0; i < 13; i++) {
      const a = Math.PI + (i / 12) * Math.PI, x = cx + Math.cos(a) * 0.15, z = cz + Math.sin(a) * 0.105;
      k.add(cyl(0.9, 1, 7), WHITE, xf(x, y + 0.035, z, [0.0052, 0.065, 0.0052]));
      if (i < 12) {
        const b = Math.PI + ((i + 0.5) / 12) * Math.PI;
        k.add(box(), '#efe5cc', xf(cx + Math.cos(b) * 0.15, y + 0.071, cz + Math.sin(b) * 0.105, [0.045, 0.009, 0.014], [0, -Math.atan2(Math.cos(b) * 0.105, -Math.sin(b) * 0.15), 0]));
      }
    }
    k.add(block(0.05, 0.08, 0.05, 0.003), WHITE, xf(cx, y + 0.04, cz - 0.09));
    k.add(cyl(0.8, 1, 10), WHITE, xf(cx, y + 0.12, cz - 0.09, [0.012, 0.09, 0.012]));
    k.add(bead(), '#6f8f5a', xf(cx, y + 0.175, cz - 0.09, [0.02, 0.01, 0.007]));
    k.add(bead(), '#6f8f5a', xf(cx + 0.002, y + 0.19, cz - 0.09, [0.005, 0.012, 0.005]));
  });
  ([[0.5, 0.52, '#2f86b8', 0.4], [0.64, 0.55, '#d8432c', 2.4], [0.6, 0.47, '#ffffff', -0.5]] as const).forEach(([x, z, c, ry]) =>
    bob(k, Kit.model((m) => { m.group(xf(0, 0, 0, 0.62), () => rowboat(m, c)); m.group(xf(-0.006, 0.006, 0, 0.75), () => person(m, { jacket: c === '#ffffff' ? '#e2345f' : '#ffd23f' })); }), x, y + 0.012, z, { ry, amp: 0.0015, roll: 0.02, spin: 0.05 }));
  bench(k, 0.42, y, 0.66, 0.2);
  bench(k, 0.6, y, 0.69, -0.2);
  crowd(k, y, [[0.46, 0.69, -0.8, '#8a4fc0'], [0.53, 0.68, 1.5, '#f47a2c']], 1.2);
  stall(k, 0.36, y, 0.66, '#c4322a', { ry: 0.1 });

  // --- Old streets either side of the palace, and the park behind
  house(k, -0.71, y, -0.32, { w: 0.14, floors: 3, h: 0.16, wall: '#f0c9a0', shutters: '#5a7a4c', boxes: true, ry: 0.15 });
  house(k, -0.79, y, -0.12, { w: 0.13, floors: 2, h: 0.125, wall: '#fbf0d8', shutters: '#8a4a3a', ry: 0.25, chimney: true });
  house(k, -0.62, y, -0.04, { w: 0.13, floors: 3, h: 0.17, wall: '#e8a888', shutters: '#fff6e4', ry: 0.1, shop: true, awning: '#3c6a9a' });
  house(k, 0.63, y, -0.05, { w: 0.14, floors: 3, h: 0.165, wall: '#f3d9a6', shutters: '#5a7a4c', ry: -0.12, boxes: true });
  house(k, 0.79, y, -0.12, { w: 0.13, floors: 2, h: 0.125, wall: '#f0bfa4', ry: -0.25, chimney: true });
  for (const s of [-1, 1]) for (let i = 0; i < 4; i++) slimCypress(k, s * 0.55, y, -0.6 + i * 0.12, 0.15);
  // A promenade linking the three squares along the front.
  const walk = [v(-0.42, y + 0.004, 0.62), v(-0.2, y + 0.004, 0.76), v(0.08, y + 0.004, 0.79), v(0.36, y + 0.004, 0.73), v(0.6, y + 0.004, 0.68)];
  path(k, walk, 0.045, '#dccfae', { fit: false });
  const offWalk = awayFrom(walk, 0.05);
  const off = awayFrom(avenue, 0.1), dry = outside(lake, 0.045);
  scatter(k, 900, [-0.95, 0.95, -0.85, 0.85], (x, z, i) => leafy(k, x, y, z, 0.1 + hash(i, 8) * 0.045, i), {
    gap: 0.082, clump: 0.27, clear: 0.045, coast: 0.09,
    keep: (x, z) => off(x, z) && offWalk(x, z) && dry(x, z) && Math.hypot((x - ax) / 0.28, (z - az) / 0.24) > 1 && Math.hypot((x + 0.5) / 0.37, (z - 0.5) / 0.26) > 1 && !(Math.abs(x) < 0.56 && z > -0.68 && z < 0.16) && !(Math.abs(x - 0.45) < 0.2 && z > 0.62),
  });
}

/** Part of the palace: three stories, cornice, balustrade with statues, and a low slate roof. */
function palaceRange(k: Kit, x: number, y: number, z: number, w: number, d: number, h: number, bays: number) {
  house(k, x, y, z, { w, d, h, floors: 3, bays, kind: 'flat', wall: WHITE, roof: '#e9dfc8', trim: '#d8c9a4', door: '#6b5a4c' });
  k.add(hipRoof(w - 0.025, d - 0.025, Math.min(w, d) * 0.28), SLATE, xf(x, y + h + 0.002, z, 1, [0, 0, 0]));
  k.add(box(), '#e2d5b4', xf(x, y + h / 3, z, [w + 0.006, 0.005, d + 0.006]));
  const n = Math.max(1, Math.round(w / 0.055));
  for (let i = 0; i <= n; i++) k.add(cone(5), WHITE, xf(x - w / 2 + (i / n) * w, y + h + 0.012, z + d / 2, [0.0055, 0.026, 0.0055]));
}

/** A clipped box-hedge bed with flowers and topiary. */
function parterre(k: Kit, x: number, y: number, z: number, w: number, d: number, i: number) {
  k.add(box(), '#8fcb58', xf(x, y + 0.002, z, [w, 0.004, d]));
  const hedge = (a: number, b: number, p: number, q: number) => k.add(box(), '#3f8a3a', xf(x + a, y + 0.007, z + b, [p, 0.014, q]));
  for (const s of [-1, 1]) { hedge(0, (s * d) / 2, w + 0.008, 0.008); hedge((s * w) / 2, 0, 0.008, d); }
  hedge(0, 0, w * 0.6, 0.006);
  hedge(0, 0, 0.006, d * 0.7);
  const c = ['#e2345f', '#ffd23f', '#ff9ec4', '#ffffff'];
  for (const a of [-1, 1]) for (const b of [-1, 1]) {
    for (let q = 0; q < 3; q++) k.add(bead(), c[(i + (a + 1) / 2) % 4], xf(x + a * w * (0.16 + q * 0.08), y + 0.007, z + b * d * 0.24, 0.0068));
    k.add(cone(7), '#357a36', xf(x + (a * w) / 2, y + 0.01, z + (b * d) / 2, [0.0085, 0.032, 0.0085]));
  }
}

/** The five-arched gate, statues along the attic. */
function alcala(k: Kit, x: number, y: number, z: number) {
  const stone = '#e9dfca', dark = '#8d8069';
  k.footprint('structure', () => k.group(xf(x, y, z, 1.15), () => {
    const opening = (cx: number, r: number, h: number) => Array.from({ length: 11 }, (_, i) => new Vector2(cx + Math.cos((i / 10) * Math.PI) * r, -(h + Math.sin((i / 10) * Math.PI) * r))).concat([new Vector2(cx - r, -0.001), new Vector2(cx + r, -0.001)]);
    const wall = [[-0.125, 0], [0.125, 0], [0.125, 0.088], [-0.125, 0.088]].map(([a, b]) => new Vector2(a, -b));
    k.add(slab(wall, -0.02, 0.02, 0, 0, [opening(0, 0.0155, 0.05), opening(-0.05, 0.0145, 0.048), opening(0.05, 0.0145, 0.048)]).rotateX(Math.PI / 2), stone);
    for (const s of [-1, 1]) k.add(box(), dark, xf(s * 0.098, 0.022, 0.0205, [0.017, 0.044, 0.001]));
    for (const px of [-0.119, -0.076, -0.025, 0.025, 0.076, 0.119]) for (const s of [-1, 1]) k.add(cyl(0.9, 1, 8), '#fffaf0', xf(px, 0.043, s * 0.024, [0.005, 0.082, 0.005]));
    k.add(box(), '#fffaf0', xf(0, 0.09, 0, [0.262, 0.009, 0.056]));
    k.add(block(0.085, 0.036, 0.036, 0.002), stone, xf(0, 0.112, 0));
    k.add(prism(), '#fffaf0', xf(0, 0.139, 0, [0.095, 0.02, 0.04]));
    for (const s of [-1, 1]) for (const px of [0.06, 0.09, 0.118]) k.add(cone(6), '#fffaf0', xf(s * px, 0.094, 0.006, [0.007, 0.026, 0.007]));
    k.add(bead(), '#fffaf0', xf(0, 0.158, 0, [0.013, 0.011, 0.006]));
  }));
}

/** The Metropolis: a rounded corner under a slate dome picked out in gold, with a winged figure. */
function metropolis(k: Kit, x: number, y: number, z: number) {
  const wall = '#f6ecd4', gold = '#e8b83a';
  for (const s of [-1, 1]) house(k, x + s * 0.082, y, z - 0.035, { w: 0.12, d: 0.09, h: 0.2, floors: 4, bays: 3, kind: 'flat', wall, roof: '#e9dcba', ry: s * 0.45, trim: '#fffaf0', shop: true });
  k.footprint('structure', () => k.group(xf(x, y, z), () => {
    k.add(cyl(1, 1, 24), wall, xf(0, 0.115, 0, [0.055, 0.23, 0.055]));
    for (const h of [0.055, 0.105, 0.155, 0.205]) for (let i = 0; i < 7; i++) {
      const a = (i / 6) * Math.PI * 0.9 + 0.157;
      k.add(box(), C.windowBlue, xf(Math.cos(a) * 0.055, h - 0.02, Math.sin(a) * 0.055, [0.003, 0.03, 0.013], [0, -a, 0]), 'glass');
    }
    for (let i = 0; i < 6; i++) {
      const a = ((i + 0.5) / 6) * Math.PI * 0.9 + 0.157;
      k.add(cyl(1, 1, 6), '#fffaf0', xf(Math.cos(a) * 0.0585, 0.155, Math.sin(a) * 0.0585, [0.0042, 0.11, 0.0042]));
    }
    for (const h of [0.095, 0.213, 0.232]) k.add(cyl(1, 1, 24), '#fffaf0', xf(0, h, 0, [0.063, 0.007, 0.063]));
    const top = cupola(k, 0, 0.234, 0, 0.05, '#3a4352', { drum: wall, drumH: 0.03, tall: 1.15, finial: gold });
    for (let i = 0; i < 10; i++) { const a = (i / 10) * Math.PI * 2; k.add(bead(), gold, xf(Math.cos(a) * 0.044, 0.288, Math.sin(a) * 0.044, 0.006)); }
    k.add(bead(), gold, xf(0, top + 0.008, 0, [0.006, 0.014, 0.006]));
    for (const s of [-1, 1]) k.add(bead(), gold as Paint, xf(s * 0.011, top + 0.015, 0, [0.012, 0.004, 0.003], [0, 0, s * 0.6]));
  }));
}
