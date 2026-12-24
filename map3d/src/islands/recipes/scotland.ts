import { CatmullRomCurve3, Vector2, Vector3 } from 'three';
import { C, Kit, TEX, TOP, along, archBridge, bob, block, box, cone, convoy, crowd, cyl, hash, hipRoof, house, kenney, lobe, massif, noise, parapet, path, pond, puck, rails, river, rockGeo, scaleOutline, pinnacle, sheep, slab, smoke, sphere, step, v, xf } from '../kit';

/**
 * The Highlands: Storr's pinnacles and Glencoe's corries over heather moor, a
 * steam train on a curved viaduct, and a castle on its own islet in the loch.
 */
export function scotland(k: Kit) {
  puck(k, { radius: 0.98, top: '#86b84a' });
  const at = (x: number, z: number, y = 0) => v(x, TOP + y, z);

  const height = massif(k, {
    ridges: [
      [[-0.88, -0.2, 0.16], [-0.7, -0.4, 0.46], [-0.5, -0.56, 0.72], [-0.32, -0.6, 0.58], [-0.12, -0.6, 0.6]],
      [[-0.12, -0.6, 0.6], [0.1, -0.62, 0.62], [0.24, -0.6, 0.92], [0.4, -0.58, 0.66], [0.62, -0.5, 0.62], [0.82, -0.32, 0.18]],
      [[-0.5, -0.56, 0.72], [-0.48, -0.42, 0.56], [-0.5, -0.32, 0.52]],
      [[0.24, -0.6, 0.92], [0.2, -0.44, 0.44], [0.12, -0.34, 0.18]],
      [[0.62, -0.5, 0.62], [0.65, -0.34, 0.54]],
    ],
    bounds: [-0.97, 0.95, -0.95, 0.12],
    slope: 1.6,
    rim: 2.6,
    foot: 0.16,
    snow: 0.78,
    grass: 0.42,
    rock: ['#7d7a72', '#8c887d', '#6e6b66'],
    grassPaint: ['#6f9a3c', '#7da343', '#8bb04c'],
    drifts: ['#8d6699', '#a27bab', '#7b6a58'],
  });
  // The Old Man of Storr and its stacks, on the shoulder of the left-hand hill.
  for (const [x, z, h, r, lean] of [
    [-0.47, -0.27, 0.36, 0.05, 0.06],
    [-0.38, -0.3, 0.22, 0.042, -0.1],
    [-0.57, -0.28, 0.18, 0.04, 0.12],
    [-0.31, -0.25, 0.12, 0.034, -0.05],
  ]) {
    pinnacle(k, x, TOP + Math.max(0, height(x, z)) - 0.05, z, r * 1.25, h * 1.12, x < -0.5 ? '#6b665f' : '#757067', lean);
  }

  // --- The loch, its castle and the burn that drains it
  const loch = lobe(k, 0.14, 0.36, 0.46, 0.24, 1.2, 56);
  river(k, [at(0.36, 0.5, 0.012), at(0.42, 0.66, 0.008), at(0.46, 0.9, 0.008)], 0.1, '#3f8fb5', 1.2, '#7c6a4a', 'tail');
  pond(k, loch, TOP + 0.002, '#2f7fa8', { paint: '#b5a67c', width: 0.09 });
  const islet = lobe(k, 0.17, 0.36, 0.16, 0.105, 3, 36);
  step(k, islet, TOP, TOP + 0.03, '#7fae48', '#7d776c', true);
  const cy = TOP + 0.03;
  const stone = '#a89d8b';
  const keep = (x: number, z: number, w: number, d: number, h: number, roof: number) => {
    k.textured(TEX.rock, () => k.add(block(w, h, d, 0.004), stone, xf(x, cy + h / 2, z)));
    for (let i = 0; i < 4; i++) for (const s of [-1, 1]) k.add(box(), '#b8ad9b', xf(x - w / 2 + ((i + 0.5) * w) / 4, cy + h + 0.004, z + s * (d / 2 - 0.003), [w / 7, 0.012, 0.006]));
    if (roof) k.add(hipRoof(w * 0.82, d * 0.82, roof), '#565a63', xf(x, cy + h, z));
    for (const [wx, wy] of [[-0.25, 0.4], [0.25, 0.4], [-0.25, 0.75], [0.25, 0.75]]) k.add(box(), C.windowBlue, xf(x + wx * w, cy + h * wy, z + d / 2 + 0.001, [0.009, 0.015, 0.004]), 'glass');
  };
  keep(0.19, 0.325, 0.1, 0.075, 0.17, 0.05);
  keep(0.1, 0.35, 0.075, 0.06, 0.09, 0.04);
  keep(0.27, 0.35, 0.055, 0.055, 0.075, 0);
  for (const [x, z, h] of [[0.142, 0.365, 0.2], [0.238, 0.29, 0.21]]) {
    k.textured(TEX.rock, () => k.add(cyl(1, 1, 12), stone, xf(x, cy + h / 2, z, [0.016, h, 0.016])));
    k.add(cone(12), '#565a63', xf(x, cy + h, z, [0.021, 0.04, 0.021]));
  }
  k.textured(TEX.rock, () => k.add(slab(scaleOutline(lobe(k, 0.18, 0.365, 0.13, 0.075, 3, 28), 1), cy - 0.005, cy + 0.028, 0.002, 0, [lobe(k, 0.18, 0.365, 0.122, 0.067, 3, 28).reverse()]), '#978c7b'));
  // Saltire on the keep.
  k.add(cyl(1, 1, 5), '#d8d2c4', xf(0.19, cy + 0.255, 0.325, [0.002, 0.09, 0.002]));
  k.add(box(), '#1f5fb0', xf(0.217, cy + 0.283, 0.325, [0.05, 0.03, 0.002]));
  for (const s of [-1, 1]) k.add(box(), '#ffffff', xf(0.217, cy + 0.283, 0.3265, [0.056, 0.005, 0.002], [0, 0, s * 0.54]));
  // Three-arched causeway out to the castle.
  for (let i = 0; i < 5; i++) archBridge(k, v(-0.345 + i * 0.08, cy + 0.008, 0.43 - i * 0.012), v(-0.265 + i * 0.08, cy + 0.008, 0.418 - i * 0.012), 0.034, 0.012, '#a0957f');
  for (const s of [-1, 1]) parapet(k, [v(-0.345, cy + 0.014, 0.43 + s * 0.017), v(0.055, cy + 0.014, 0.37 + s * 0.017)], 0.012, 0.005, '#b0a58f');
  path(k, [at(-0.34, 0.43, 0.004), at(-0.44, 0.44, 0.004), at(-0.5, 0.41, 0.004)], 0.035, '#c9b48a', { fit: false });
  path(k, [at(-0.44, 0.44, 0.004), at(-0.36, 0.22, 0.004), at(-0.3, 0.13, 0.004), at(-0.36, 0.0, 0.004)], 0.026, '#c9b48a', { fit: false });
  path(k, [at(-0.44, 0.44, 0.0045), at(-0.34, 0.66, 0.004), at(-0.14, 0.72, 0.004), at(0.02, 0.95, 0.004)], 0.03, '#c9b48a', { reach: 0.06 });

  // --- Glenfinnan's viaduct curving round the foot of the hills
  // The line is a ring: out over the viaduct, back through a tunnel under the tops.
  const DECK = 0.17;
  const ring = (a: number) => new Vector2(0.09 + Math.cos(a) * 0.62, -0.26 + Math.sin(a) * (Math.sin(a) > 0 ? 0.25 : 0.32));
  const under = (a: number, by: number) => { const p = ring(a); return height(p.x, p.y) > DECK + by; };
  // From the middle of the viaduct, walk each way until the hillside takes the track.
  const mouth = (dir: number, by: number) => { let a = Math.PI / 2; while (Math.abs(a - Math.PI / 2) < 2.4 && !under(a, by)) a += dir * 0.01; return a; };
  const west = mouth(1, 0.035), east = mouth(-1, 0.035);
  const fine = Array.from({ length: 121 }, (_, i) => ring(west + ((east - west) * i) / 120));
  const run = new CatmullRomCurve3(fine.map((p) => v(p.x, 0, p.y)));
  const arc = run.getSpacedPoints(Math.round(run.getLength() / 0.095)).map((p) => new Vector2(p.x, p.z));
  for (let i = 0; i < arc.length - 1; i++) {
    const a = arc[i], b = arc[i + 1];
    const len = a.distanceTo(b), ry = -Math.atan2(b.y - a.y, b.x - a.x);
    const span = new Vector2((a.x + b.x) / 2, (a.y + b.y) / 2);
    k.group(xf(span.x, TOP, span.y, 1, [0, ry, 0]), () => {
      k.add(block(len + 0.012, 0.018, 0.054, 0.002), '#b9b2a2', xf(0, DECK, 0));
      for (const s of [-1, 1]) k.add(box(), '#c6bfae', xf(0, DECK + 0.014, s * 0.026, [len + (s > 0 ? 0.012 : 0), 0.012, 0.004]));
      // The arch: a ring of stones under the deck.
      for (let q = 0; q <= 8; q++) {
        const t = (q / 8) * Math.PI;
        k.add(box(), '#a69f8f', xf(Math.cos(t) * len * 0.42, DECK - 0.045 + Math.sin(t) * 0.032, 0, [0.013, 0.013, 0.044], [0, 0, t]));
      }
    });
    if (i) k.textured(TEX.rock, () => k.add(block(0.018, DECK, 0.044, 0.002), '#aaa292', xf(a.x, TOP + DECK / 2, a.y, 1, [0, ry, 0])));
  }
  // Tunnel mouths: a dressed stone front with a dark arch, roofed until the hill closes over.
  for (const [dir, a0] of [[1, west], [-1, east]]) {
    const p = ring(a0), q = ring(a0 - dir * 0.03);
    const ry = -Math.atan2(q.y - p.y, q.x - p.x);
    k.group(xf(p.x, TOP + DECK, p.y, 1, [0, ry, 0]), () => {
      k.textured(TEX.rock, () => k.add(block(0.024, 0.15, 0.13, 0.003), '#a89f8e', xf(0, 0.03, 0)));
      k.add(block(0.032, 0.012, 0.142, 0.003), '#c6bfae', xf(0, 0.109, 0));
      k.add(box(), '#17171b', xf(0.0125, 0.034, 0, [0.002, 0.05, 0.052]));
      k.add(cyl(1, 1, 20), '#17171b', xf(0.0125, 0.059, 0, [0.026, 0.002, 0.026], [0, 0, Math.PI / 2]));
      for (let i = 0; i <= 8; i++) {
        const t = (i / 8) * Math.PI;
        k.add(box(), i === 4 ? '#ded6c4' : '#c6bfae', xf(0.014, 0.059 + Math.sin(t) * 0.031, Math.cos(t) * 0.031, [0.006, 0.011, 0.011], [Math.PI / 2 - t, 0, 0]));
      }
    });
    for (let a = a0 + dir * 0.04; Math.abs(a - a0) < 0.7 && !under(a, 0.1); a += dir * 0.05) {
      const c = ring(a), d = ring(a + dir * 0.05);
      k.textured(TEX.ground, () => k.add(block(c.distanceTo(d) + 0.03, 0.2, 0.09, 0.02), '#7da343', xf(c.x, TOP + DECK - 0.01, c.y, 1, [0, -Math.atan2(d.y - c.y, d.x - c.x), 0])));
    }
  }
  const shore = k.shore;
  k.shore = null;
  rails(k, fine.filter((_, i) => i % 3 === 0).map((p) => at(p.x, p.y, DECK + 0.01)), 0.022);
  k.shore = shore;
  const wheels = (m: Kit, xs: number[]) => { for (const x of xs) for (const s of [-1, 1]) m.add(cyl(1, 1, 8), '#1c1c20', xf(x, 0.005, s * 0.011, [0.005, 0.003, 0.005], [Math.PI / 2, 0, 0])); };
  const engine = Kit.model((m) => {
    m.add(cyl(1, 1, 12), '#26262b', xf(0.012, 0.024, 0, [0.0115, 0.052, 0.0115], [0, 0, Math.PI / 2]));
    m.add(block(0.026, 0.034, 0.026, 0.003), '#26262b', xf(-0.025, 0.026, 0));
    m.add(box(), '#c4322a', xf(-0.001, 0.009, 0, [0.08, 0.006, 0.024]));
    m.add(cyl(1.2, 1, 8), '#26262b', xf(0.029, 0.041, 0, [0.004, 0.014, 0.004]));
    m.add(sphere('low'), '#d8a83a', xf(0.012, 0.036, 0, 0.005));
    wheels(m, [-0.03, -0.01, 0.01, 0.03]);
  });
  const coach = Kit.model((m) => {
    m.add(block(0.056, 0.026, 0.024, 0.004), '#7a1f2c', xf(0, 0.024, 0));
    m.add(block(0.057, 0.007, 0.025, 0.003), '#e8dcc0', xf(0, 0.039, 0));
    for (let w = 0; w < 5; w++) m.add(box(), '#ffe9b0', xf(-0.022 + w * 0.011, 0.028, 0, [0.006, 0.008, 0.025]), 'glass');
    m.add(box(), '#26262b', xf(0, 0.012, 0, [0.066, 0.004, 0.006]));
    wheels(m, [-0.018, 0.018]);
  });
  for (const m of [engine, coach]) m.scale.setScalar(1.25);
  // Inside the hill: past either mouth, on the far side of the ring.
  const inHill = (p: Vector3) => { let a = Math.atan2((p.z + 0.26) / (p.z > -0.26 ? 0.25 : 0.32), (p.x - 0.09) / 0.62); if (a < -Math.PI / 2) a += Math.PI * 2; return a > west + 0.02 || a < east - 0.02; };
  convoy(k, [{ model: engine, length: 0.105 }, ...Array.from({ length: 4 }, () => ({ model: coach, length: 0.08 }))],
    Array.from({ length: 72 }, (_, i) => { const p = ring((-i / 72) * Math.PI * 2); return at(p.x, p.y, DECK + 0.013); }),
    { closed: true, speed: 0.085, hidden: inHill, funnel: { x: 0.036, y: 0.062 } });

  // --- A crofter's cottage, drystone walls and the animals
  house(k, -0.56, TOP, 0.34, { w: 0.17, d: 0.085, floors: 1, h: 0.062, bays: 3, ry: 0.35, wall: '#fbf8ef', roof: '#5b5f68', door: '#b03326', chimney: true, trim: '#e8e2d2' });
  smoke(k, at(-0.51, 0.31, 0.15), { height: 0.16, size: 0.011, count: 5 });
  house(k, -0.73, TOP, 0.2, { w: 0.1, d: 0.075, floors: 1, h: 0.05, bays: 2, ry: 0.7, stone: true, wall: '#9d9484', roof: '#6a5a48' });
  const wall = (pts: [number, number][]) => {
    for (let i = 0; i < pts.length - 1; i++) {
      const a = at(...pts[i]), b = at(...pts[i + 1]);
      const n = Math.round(a.distanceTo(b) / 0.022);
      for (let j = 0; j < n; j++) {
        const p = a.clone().lerp(b, (j + 0.5) / n), s = 0.011 + hash(p.x * 9, p.z * 7) * 0.005;
        k.add(rockGeo(), ['#8d8778', '#a09a8a', '#777264'][Math.floor(hash(j, i) * 3)], xf(p.x, p.y + 0.009, p.z, [s * 1.1, 0.013, s * 0.8], [0, j, 0]));
      }
    }
  };
  wall([[-0.82, 0.32], [-0.72, 0.52], [-0.56, 0.68], [-0.4, 0.68]]);
  for (const [x, z, ry] of [[-0.48, 0.52, 0.4], [-0.6, 0.48, 2.4], [-0.4, 0.55, -0.6]]) k.group(xf(x, TOP, z, 0.62), () => sheep(k, 0, 0, 0, ry));
  // Highland cows: shaggy, ginger, all fringe and horns.
  const coo = (x: number, z: number, ry: number, c: string) =>
    k.group(xf(x, TOP, z, 1.35, [0, ry, 0]), () => {
      k.add(rockGeo(), c, xf(0, 0.034, 0, [0.034, 0.019, 0.018]));
      k.add(block(0.056, 0.022, 0.03, 0.006), c, xf(0, 0.022, 0));
      for (const a of [-0.02, 0.02]) for (const b of [-0.01, 0.01]) k.add(box(), '#6e3416', xf(a, 0.008, b, [0.007, 0.016, 0.007]));
      k.add(rockGeo(), c, xf(0.04, 0.043, 0, [0.014, 0.014, 0.012]));
      k.add(box(), '#e8a566', xf(0.049, 0.046, 0, [0.006, 0.014, 0.015]));
      k.add(box(), '#e6c8b0', xf(0.052, 0.036, 0, [0.006, 0.007, 0.01]));
      for (const s of [-1, 1]) {
        k.add(cyl(0.7, 1, 5), '#efe6d2', along(v(0.038, 0.052, s * 0.008), v(0.04, 0.053, s * 0.028), 0.0026));
        k.add(cyl(0.3, 1, 5), '#efe6d2', along(v(0.04, 0.053, s * 0.028), v(0.043, 0.067, s * 0.034), 0.0022));
      }
    });
  coo(-0.2, 0.84, 0.3, '#b8652a');
  coo(0.14, 0.8, 2.7, '#a4521f');
  coo(0.68, 0.36, -2.4, '#c4752f');

  // Hikers on the path up to the Storr, a rowing boat, heather and Scots pines.
  crowd(k, TOP, [[-0.32, 0.12, 2.4, '#d8432c'], [-0.29, 0.15, 2.4, '#2b78c4']], 1.25);
  bob(k, Kit.model((m) => void kenney(m, 'pirate/boat-row-small.glb', 0, 0, 0, 0.035, Math.PI / 2, { footprint: false })), 0.42, TOP + 0.01, 0.34, { amp: 0.002, roll: 0.03, ry: 0.5 });
  // Heather grows in drifts.
  for (let i = 0; i < 260; i++) {
    const x = -0.85 + hash(i, 1) * 1.7, z = 0.05 + hash(i, 2) * 0.85;
    if (noise(x * 5 + 4, z * 5) < 0.56) continue;
    const inLoch = ((x - 0.14) / 0.56) ** 2 + ((z - 0.36) / 0.34) ** 2 < 1;
    if (inLoch || Math.hypot(x, z) > 0.84 || (x < -0.3 && z > 0.18 && z < 0.62) || (Math.abs(x - 0.42) < 0.13 && z > 0.4)) continue;
    const s = 0.009 + hash(i, 3) * 0.01;
    k.add(rockGeo(), ['#9a5fa8', '#b474bd', '#7f4b92', '#8a9a48'][i % 4], xf(x, TOP + s * 0.35, z, [s * 1.5, s * 0.75, s * 1.2], [0, i, 0]));
  }
  for (const [x, z, h] of [[0.74, 0.12, 0.22], [0.82, 0.02, 0.17], [0.66, 0.0, 0.18], [-0.84, 0.05, 0.2], [-0.76, 0.0, 0.16], [0.66, 0.56, 0.2], [0.58, 0.66, 0.15], [-0.18, 0.02, 0.13], [-0.08, 0.05, 0.1]])
    kenney(k, h > 0.17 ? 'nature/tree_pineTallA.glb' : 'nature/tree_pineRoundA.glb', x, TOP, z, h, x * 20, { footprint: false });
}
