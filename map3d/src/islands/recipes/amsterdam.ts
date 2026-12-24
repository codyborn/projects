import { Group, Vector2 } from 'three';
import { C, Kit, TOP, archBridge, bead, block, box, cone, crowd, cyl, hash, lamp, leafy, lobe, mover, parasol, path, paving, person, puck, river, scatter, sheep, slab, stall, step, v, xf, awayFrom, type Paint } from '../kit';

/**
 * Amsterdam: a crooked row of gabled houses on the canal, boats slipping
 * under the bridges, bikes everywhere, and behind it all the polder with its
 * windmill and stripes of tulips.
 */
export function amsterdam(k: Kit) {
  puck(k, { radius: 0.97, top: '#8ccb55' });
  const y = TOP;

  // --- The canal between brick quays
  const canal = [v(-0.98, y + 0.006, 0.3), v(-0.45, y + 0.006, 0.31), v(0.1, y + 0.006, 0.33), v(0.55, y + 0.006, 0.3), v(0.98, y + 0.006, 0.2)];
  river(k, canal, 0.17, '#4a93b4', 0.7, '#a07866');
  const north = [v(-0.96, y + 0.007, 0.135), v(-0.45, y + 0.007, 0.15), v(0.1, y + 0.007, 0.165), v(0.55, y + 0.007, 0.13), v(0.96, y + 0.007, 0.03)];
  const south = [v(-0.92, y + 0.007, 0.46), v(-0.45, y + 0.007, 0.475), v(0.1, y + 0.007, 0.495), v(0.55, y + 0.007, 0.465), v(0.9, y + 0.007, 0.38)];
  path(k, north, 0.09, '#b0705c');
  path(k, south, 0.075, '#b0705c');
  const at = (pts: typeof north, x: number) => {
    let i = 0;
    while (i < pts.length - 2 && x > pts[i + 1].x) i++;
    return pts[i].z + ((x - pts[i].x) / (pts[i + 1].x - pts[i].x)) * (pts[i + 1].z - pts[i].z);
  };

  // --- The canal houses, each with its own gable, leaning on its neighbours
  const brick = ['#8a4a3a', '#3f3a3c', '#b86a4c', '#e8d9bc', '#6a3a34', '#4c5a5e', '#c98a5a', '#9a5444', '#d9c4a0', '#54403c', '#b4583f'];
  let x = -0.72;
  for (let i = 0; i < 15 && x < 0.72; i++) {
    const w = 0.076 + hash(i, 3) * 0.022;
    const cx = x + w / 2;
    x += w + 0.0015;
    // A gap for the church and its square.
    if (cx > 0.13 && cx < 0.3) continue;
    canalHouse(k, cx, y, at(north, cx) - 0.105, w, 0.175 + hash(i, 6) * 0.06, i, brick[i % brick.length], -0.02 + (hash(i, 8) - 0.5) * 0.02);
  }
  westerkerk(k, 0.215, y, -0.06);
  paving(k, lobe(k, 0.215, 0.055, 0.075, 0.06, 1, 24), y, '#cbbfa8');

  // --- Bridges, with bikes chained along the rails
  for (const bx of [-0.36, 0.42]) {
    const cz = at(canal, bx);
    archBridge(k, v(bx, y + 0.01, cz - 0.14), v(bx, y + 0.01, cz + 0.14), 0.085, 0.045, '#a87058');
    for (const s of [-1, 1]) {
      for (let i = 0; i < 9; i++) {
        const t = i / 8, h = y + 0.012 + Math.sin(t * Math.PI) * 0.047;
        k.add(cyl(1, 1, 4), '#f4f1ea', xf(bx + s * 0.039, h + 0.02, cz - 0.13 + t * 0.26, [0.0018, 0.03, 0.0018]));
      }
      for (let i = 0; i < 8; i++) {
        const t = (i + 0.5) / 8, h = (q: number) => Math.sin(q * Math.PI) * 0.047;
        k.add(box(), '#f4f1ea', xf(bx + s * 0.039, y + 0.046 + h(t), cz - 0.13 + t * 0.26, [0.003, 0.003, 0.034], [-Math.atan2(h(t + 0.06) - h(t - 0.06), 0.031), 0, 0]));
      }
      for (let i = 0; i < 7; i++) k.add(bead(), '#ffe39a', xf(bx + s * 0.0445, y + 0.012 + Math.sin(((i + 0.5) / 7) * Math.PI) * 0.045, cz - 0.09 + i * 0.03, 0.0038), 'glass');
    }
  }
  const bikes: [number, number, number, Paint][] = [];
  for (let i = 0; i < 9; i++) bikes.push([-0.68 + i * 0.024, at(north, -0.6) + 0.052, 1.35 + hash(i, 1) * 0.3, ['#26262b', '#d8342c', '#2b78c4', '#f4c542', '#3a8a5a'][i % 5]]);
  for (let i = 0; i < 8; i++) bikes.push([0.0 + i * 0.024, at(north, 0.1) + 0.052, 1.4 + hash(i, 2) * 0.3, ['#3a8a5a', '#26262b', '#e8803c', '#26262b', '#8a4fc0'][i % 5]]);
  for (const [bx, bz, ry, c] of bikes) k.group(xf(bx, y + 0.007, bz, 1, [0, ry, 0]), () => bike(k, c));

  // Riders on both quays.
  const rider = (frame: Paint, jacket: Paint, cargo = false) => Kit.model((m) => m.group(xf(0, 0, 0, 1.25), () => {
    bike(m, frame, true);
    m.group(xf(-0.004, 0.013, 0, 0.92, [0, 0, -0.1]), () => person(m, { jacket }));
    if (cargo) { m.add(block(0.024, 0.014, 0.016, 0.002), '#c98a4a', xf(0.034, 0.014, 0)); m.add(bead(), '#ffe08a', xf(0.034, 0.026, 0, 0.0065)); }
  }));
  mover(k, rider('#26262b', '#e2345f'), north.map((p) => p.clone().setZ(p.z + 0.016)).slice(0, 5), { speed: 0.075 });
  mover(k, rider('#2b78c4', '#ffd23f', true), south.map((p) => p.clone()).reverse(), { speed: 0.06 });
  for (let i = 0; i < 7; i++) {
    const lx = -0.66 + i * 0.22;
    if (Math.abs(lx + 0.36) > 0.07 && Math.abs(lx - 0.42) > 0.07) lamp(k, lx, y, at(south, lx) - 0.043, 0.085);
  }

  // --- On the water: a glass-roofed tour boat, houseboats, a swan or two
  const tour = Kit.model((m) => {
    m.add(slab(boat(0.105, 0.029), -0.004, 0.014, 0.003, 0.15), '#23405c');
    m.add(slab(boat(0.103, 0.0275), 0.014, 0.0175, 0.001), '#fffaf0');
    m.add(block(0.135, 0.018, 0.043, 0.006), '#bfe0f0', xf(-0.012, 0.026, 0), 'glass');
    for (let i = 0; i < 6; i++) m.add(box(), '#fffaf0', xf(-0.074 + i * 0.0245, 0.026, 0, [0.0025, 0.0195, 0.0445]));
    m.add(box(), '#fffaf0', xf(-0.012, 0.036, 0, [0.132, 0.0025, 0.02]));
  });
  const run = canal.map((p) => p.clone().setY(y + 0.008).setZ(p.z - 0.022));
  mover(k, tour, [run[0].clone().lerp(run[1], 0.35), run[1], run[2], run[3], run[3].clone().lerp(run[4], 0.6)], { speed: 0.045, pingPong: true, dwell: 1.5 });
  for (const [bx, c, roof] of [[-0.62, '#2f5a4a', '#e8d9bc'], [-0.08, '#7a3a34', '#fffaf0'], [0.68, '#2b4a6a', '#d8a45a']] as const) {
    const z = at(canal, bx), side = bx > 0.5 ? 0.052 : 0.054;
    k.footprint('structure', () => k.group(xf(bx, y + 0.008, z + side, 1, [0, bx > 0.5 ? 0.18 : -0.03, 0]), () => {
      k.add(slab(boat(0.085, 0.021), -0.004, 0.012, 0.002, 0.1), c);
      k.add(block(0.1, 0.022, 0.03, 0.003), roof, xf(-0.01, 0.022, 0));
      k.add(box(), c, xf(-0.01, 0.0345, 0, [0.106, 0.004, 0.035]));
      for (let i = 0; i < 4; i++) k.add(box(), '#ffd98a', xf(-0.046 + i * 0.024, 0.023, 0.0152, [0.012, 0.01, 0.002]), 'glass');
      for (let i = 0; i < 5; i++) k.add(bead(), ['#e2345f', '#ffd23f', '#5cab42'][i % 3], xf(-0.045 + i * 0.017, 0.039, 0.008, 0.006));
      k.add(cyl(1, 1, 6), '#3a3f48', xf(0.02, 0.043, -0.005, [0.003, 0.02, 0.003]));
    }));
  }

  // --- South bank: flower market, café, and a barrel organ
  paving(k, lobe(k, -0.34, 0.625, 0.36, 0.095, 0.7, 44), y, '#cbbfa8');
  const blooms: Paint[][] = [['#e2345f', '#ff7aa8', '#ffd23f'], ['#ffd23f', '#f47a2c', '#ffffff'], ['#b05ac8', '#ff9ec4', '#e2345f'], ['#ffffff', '#ffd23f', '#e2345f']];
  ['#3a8a5a', '#d8342c', '#2f6a9a', '#f0b02c'].forEach((c, i) => {
    const sx = -0.62 + i * 0.1;
    stall(k, sx, y + 0.005, 0.585, c, { goods: blooms[i], s: 1.2 });
    for (let q = 0; q < 6; q++) {
      const bx = sx - 0.032 + (q % 3) * 0.031, bz = 0.622 + Math.floor(q / 3) * 0.021;
      k.add(cyl(1, 0.75, 6), '#8f979d', xf(bx, y + 0.013, bz, [0.0095, 0.016, 0.0095]));
      k.add(bead(), blooms[i][(q + i) % 3], xf(bx, y + 0.026, bz, [0.011, 0.008, 0.011]));
    }
  });
  for (const [px, pz, c] of [[-0.19, 0.59, '#e8803c'], [-0.11, 0.63, '#fffaf0'], [-0.2, 0.67, '#e8803c']] as const) parasol(k, px, y + 0.005, pz, c, 1.05);
  crowd(k, y + 0.006, [[-0.57, 0.675, 1.4, '#2b78c4'], [-0.47, 0.68, 1.7, '#ffd23f'], [-0.36, 0.67, 1.2, '#e2345f'], [-0.27, 0.62, 0.2, '#ffffff'], [-0.15, 0.61, 2.8, '#3cc9b7'], [-0.14, 0.68, 0.7, '#8a4fc0']], 1.25);
  crowd(k, y + 0.008, [[-0.2, at(north, -0.2), 0.3, '#f47a2c'], [0.2, 0.06, -1.4, '#2b78c4'], [0.25, 0.07, -1.7, '#ffd23f'], [0.62, at(north, 0.62), 3, '#ffffff'], [0.2, at(south, 0.2), 0.1, '#e2345f']], 1.25);

  // --- Tulips: ruler-straight stripes, each one colour
  const stripes = ['#e2342c', '#ffd23f', '#ff7aa8', '#f47a2c', '#9a4fc0', '#ffffff'];
  tulips(k, 0.42, 0.665, 0.44, 0.026, 8, 0.024, -0.12, stripes);
  tulips(k, 0.42, -0.4, 0.5, 0.032, 11, 0.032, 0.1, [...stripes].reverse());
  crowd(k, y, [[0.16, 0.62, 0, '#2b78c4'], [0.13, -0.32, 0.2, '#ffffff'], [0.15, -0.29, 0.6, '#e2345f']], 1.25);

  // --- The polder: the mill on its mound, ditches, sheep
  const mx = -0.3, mz = -0.42;
  const ditch = [v(-0.98, y + 0.006, -0.17), v(-0.5, y + 0.006, -0.19), v(-0.02, y + 0.006, -0.23), v(0.06, y + 0.006, -0.5), v(0.05, y + 0.006, -0.96)];
  river(k, ditch, 0.045, '#5aa8c4', 0.5, '#7fb84c');
  step(k, lobe(k, mx, mz, 0.17, 0.14, 1.2, 36), y, y + 0.025, '#9ad45f', '#7aa84a', true);
  windmill(k, mx, y + 0.025, mz);
  path(k, [v(mx, y + 0.006, mz + 0.16), v(mx + 0.02, y + 0.006, mz + 0.22)], 0.035, '#d9c49a', { fit: false });
  for (const [sx, sz, ry] of [[-0.64, -0.36, 0.4], [-0.56, -0.44, 2.6], [-0.7, -0.27, 1.2], [-0.1, -0.62, 0.2], [-0.07, -0.42, 3]] as const) k.group(xf(sx, y, sz, 0.55, [0, ry, 0]), () => sheep(k, 0, 0, 0));

  // Elms along the quays, poplars at the back.
  const water = [awayFrom(canal, 0.1), awayFrom(ditch, 0.045), awayFrom(north, 0.03), awayFrom(south, 0.055)];
  for (const tx of [-0.5, -0.24, -0.13, 0.31, 0.53, 0.76]) leafy(k, tx, y + 0.004, at(north, tx) + 0.045, 0.115, Math.round((tx + 1) * 40), ['#7dbb4c', '#8fca58', '#6aa842']);
  scatter(k, 520, [-0.95, 0.95, -0.92, 0.88], (tx, tz, i) => leafy(k, tx, y, tz, 0.095 + hash(i, 8) * 0.045, i), {
    gap: 0.1, clear: 0.05, clump: 0.3,
    keep: (a, b) => water.every((f) => f(a, b)) && Math.hypot((a - mx) / 0.24, (b - mz) / 0.22) > 1 && !(Math.abs(a - 0.42) < 0.3 && b < -0.2 && b > -0.62) && !(Math.abs(a - 0.42) < 0.27 && b > 0.52 && b < 0.82) && Math.hypot((a + 0.34) / 0.39, (b - 0.625) / 0.12) > 1 && !(b > -0.17 && b < 0.2) && !(a < -0.02 && b < -0.2 && b > -0.55 && a > -0.76),
  });
}

/** A pointed hull outline, bow toward +x. */
const boat = (l: number, w: number) => [[l, 0], [l * 0.72, w * 0.75], [l * 0.4, w], [-l * 0.85, w], [-l, w * 0.6], [-l, -w * 0.6], [-l * 0.85, -w], [l * 0.4, -w], [l * 0.72, -w * 0.75]].map(([a, b]) => new Vector2(a, b));

/** A bicycle nosing toward +x. */
function bike(k: Kit, c: Paint, thin = false) {
  for (const s of [-1, 1]) {
    k.add(cyl(1, 1, 7), '#26262b', xf(s * 0.0125, 0.0095, 0, [0.0095, 0.0018, 0.0095], [Math.PI / 2, 0, 0]));
    k.add(cyl(1, 1, 6), '#cfd4d8', xf(s * 0.0125, 0.0095, 0, [0.0065, 0.0021, 0.0065], [Math.PI / 2, 0, 0]));
  }
  k.add(box(), c, xf(0, 0.0175, 0, [0.019, 0.0022, 0.0024], [0, 0, 0.15]));
  k.add(box(), c, xf(-0.003, 0.013, 0, [0.0022, 0.014, 0.0022], [0, 0, 0.35]));
  k.add(box(), c, xf(0.0095, 0.0195, 0, [0.0022, 0.02, 0.0022], [0, 0, 0.25]));
  k.add(box(), '#3a3f48', xf(0.0075, 0.0295, 0, [0.002, 0.002, thin ? 0.012 : 0.015]));
  k.add(box(), '#5a3a22', xf(-0.0065, 0.0225, 0, [0.008, 0.0025, 0.005]));
}

/** Tall narrow house: rows of white-framed windows and a step, neck, bell or spout gable. */
function canalHouse(k: Kit, x: number, y: number, z: number, w: number, h: number, i: number, wall: Paint, ry: number) {
  k.footprint('structure', () => k.group(xf(x, y, z, 1, [0, ry, 0]), () => {
    const d = 0.105, floors = Math.round(h / 0.05), fh = h / floors, trim = '#fffaf0';
    k.add(block(w, h, d, 0.002), wall, xf(0, h / 2, 0));
    k.add(box(), '#6b625a', xf(0, 0.005, 0.002, [w + 0.002, 0.01, d + 0.004]));
    for (let f = 0; f < floors; f++) for (let c = 0; c < 3; c++) {
      const wx = (c - 1) * w * 0.3, wy = f * fh + fh * 0.55, tall = fh * (f === 0 ? 0.68 : 0.6 - f * 0.035), door = f === 0 && c === i % 3;
      k.add(box(), trim, xf(wx, wy, d / 2 + 0.001, [w * 0.235, tall + 0.005, 0.004]));
      k.add(box(), door ? ['#2f5a4a', '#23405c', '#8a2a2a'][i % 3] : C.windowBlue, xf(wx, wy - (door ? 0.002 : 0), d / 2 + 0.002, [w * 0.17, tall, 0.004]), door ? 'solid' : 'glass');
      if (!door) k.add(box(), trim, xf(wx, wy + tall * 0.12, d / 2 + 0.003, [w * 0.17, 0.0016, 0.004]));
    }
    for (let f = 0; f < 2; f++) k.add(box(), '#8f877c', xf(((i % 3) - 1) * w * 0.3, 0.004 - f * 0.002, d / 2 + 0.006 + f * 0.005, [w * 0.3, 0.008 - f * 0.003, 0.006]));
    const a = w / 2, gables = [
      [[a, 0], [a, 0.011], [a * 0.75, 0.011], [a * 0.75, 0.024], [a * 0.5, 0.024], [a * 0.5, 0.037], [a * 0.25, 0.037], [a * 0.25, 0.052]],
      [[a, 0], [a * 0.85, 0.006], [a * 0.5, 0.014], [a * 0.46, 0.045], [a * 0.52, 0.048], [a * 0.0, 0.062]],
      [[a, 0], [a * 0.92, 0.012], [a * 0.66, 0.022], [a * 0.5, 0.042], [a * 0.3, 0.053], [a * 0.0, 0.058]],
      [[a, 0], [a, 0.004], [a * 0.18, 0.046], [a * 0.18, 0.057]],
    ];
    const g = gables[i % 4];
    const outline = [...g, ...g.map(([p, q]) => [-p, q]).reverse()].filter((p, n, all) => n === 0 || Math.hypot(p[0] - all[n - 1][0], p[1] - all[n - 1][1]) > 1e-6);
    const face = (s: number) => slab(outline.map(([p, q]) => new Vector2(p * s, -q * s)), 0, 0.01, 0).rotateX(Math.PI / 2);
    k.add(face(1), wall, xf(0, h, d / 2 - 0.0095));
    k.add(face(1.07), trim, xf(0, h, d / 2 - 0.0115));
    k.add(box(), trim, xf(0, h, d / 2 + 0.001, [w + 0.002, 0.004, 0.005]));
    k.add(box(), trim, xf(0, h + 0.022, d / 2 + 0.001, [w * 0.24, 0.021, 0.003]));
    k.add(box(), C.windowBlue, xf(0, h + 0.022, d / 2 + 0.002, [w * 0.17, 0.016, 0.003]), 'glass');
    // Hoist beam.
    k.add(box(), '#5a3a22', xf(0, h + 0.038, d / 2 + 0.008, [0.0035, 0.0035, 0.018]));
    k.add(box(), '#3a3f48', xf(0, h + 0.031, d / 2 + 0.0155, [0.001, 0.012, 0.001]));
    const roof = i % 3 ? '#a8482f' : '#4a5058', l = a / Math.cos(0.78);
    for (const s of [-1, 1]) k.add(block(l + 0.004, 0.006, d - 0.012, 0.002), roof, xf(s * a * 0.5, h + a * 0.49, -0.006, 1, [0, 0, -s * 0.78]));
    k.add(slab([[-a, 0], [a, 0], [0, a * 0.95]].map(([p, q]) => new Vector2(p, -q)), 0, 0.003, 0).rotateX(Math.PI / 2), wall, xf(0, h, -d / 2 + 0.001));
    if (i % 2) k.add(box(), '#8a4a3a', xf(a * 0.4, h + a * 0.75, -0.02, [0.01, 0.026, 0.012]));
  }));
}

/** The Westerkerk: brick nave and the tower with its blue imperial crown. */
function westerkerk(k: Kit, x: number, y: number, z: number) {
  k.footprint('structure', () => k.group(xf(x, y, z), () => {
    const brick = '#a8583f', stone = '#efe5cc';
    k.add(block(0.13, 0.11, 0.13, 0.002), brick, xf(0, 0.055, -0.03));
    for (const s of [-1, 1]) k.add(block(0.093, 0.007, 0.136, 0.002), '#5a6a72', xf(s * 0.034, 0.135, -0.03, 1, [0, 0, -s * 0.72]));
    k.add(slab([[-0.065, 0], [0.065, 0], [0, 0.056]].map(([a, b]) => new Vector2(a, -b)), 0, 0.128, 0).rotateX(Math.PI / 2), brick, xf(0, 0.11, -0.094));
    for (const s of [-1, 1]) {
      k.add(box(), stone, xf(s * 0.046, 0.06, 0.0355, [0.02, 0.066, 0.003]));
      k.add(box(), C.windowBlue, xf(s * 0.046, 0.06, 0.0365, [0.014, 0.058, 0.003]), 'glass');
    }
    k.add(block(0.056, 0.24, 0.056, 0.002), brick, xf(0, 0.12, 0.03));
    k.add(box(), '#5a3a22', xf(0, 0.02, 0.0585, [0.022, 0.04, 0.002]));
    for (const h of [0.08, 0.16, 0.24]) k.add(box(), stone, xf(0, h, 0.03, [0.062, 0.006, 0.062]));
    k.add(cyl(1, 1, 16), '#23405c', xf(0, 0.205, 0.0585, [0.017, 0.003, 0.017], [Math.PI / 2, 0, 0]));
    for (const [a, l] of [[0.6, 0.013], [-0.9, 0.009]]) k.add(box(), '#e8b83a', xf(Math.sin(a) * l * 0.5, 0.205 + Math.cos(a) * l * 0.5, 0.0605, [0.002, l, 0.001], [0, 0, -a]));
    k.add(block(0.044, 0.07, 0.044, 0.002), stone, xf(0, 0.277, 0.03));
    k.add(block(0.032, 0.055, 0.032, 0.002), stone, xf(0, 0.337, 0.03));
    for (const [h, r, q] of [[0.277, 0.0222, 0.05], [0.337, 0.0162, 0.036]]) for (const ry of [0, 1.57, -1.57]) k.group(xf(0, 0, 0.03, 1, [0, ry, 0]), () => k.add(box(), '#ffcf7a', xf(0, h, r, [r * 0.75, q * 0.8, 0.002]), 'glass'));
    k.add(bead(), '#2f6ac4', xf(0, 0.378, 0.03, [0.017, 0.017, 0.017]));
    k.add(cyl(1, 1, 10), '#e8b83a', xf(0, 0.367, 0.03, [0.0185, 0.004, 0.0185]));
    k.add(cone(6), '#e8b83a', xf(0, 0.392, 0.03, [0.004, 0.035, 0.004]));
  }));
}

/** Rows of tulips, `n` stripes deep. */
function tulips(k: Kit, x: number, z: number, w: number, step: number, n: number, gap: number, ry: number, colors: Paint[]) {
  k.group(xf(x, TOP, z, 1, [0, ry, 0]), () => {
    for (let r = 0; r < n; r++) {
      const rz = (r - (n - 1) / 2) * gap, trim = Math.abs(r - (n - 1) / 2) / n;
      const l = w * (1 - trim * trim * 0.9);
      k.add(box(), '#4f9a3a', xf(0, 0.004, rz, [l, 0.009, gap * 0.62]));
      const c = Math.round(l / step);
      for (let i = 0; i < c; i++) k.add(cone(5), colors[Math.floor(r / 2) % colors.length], xf(-l / 2 + ((i + 0.5) * l) / c, 0.021, rz + (hash(i, r) - 0.5) * 0.004, [step * 0.4, 0.015, gap * 0.3], [Math.PI, i, 0]));
    }
  });
}

/** A thatched smock mill: brick base, gallery, cap, and sails turning in the wind. */
function windmill(k: Kit, x: number, y: number, z: number) {
  const h = 0.36;
  k.footprint('structure', () => k.group(xf(x, y, z), () => {
    k.add(cyl(0.94, 1, 8), '#b4634a', xf(0, 0.055, 0, [0.098, 0.11, 0.098], [0, Math.PI / 8, 0]));
    k.add(box(), '#2f5a4a', xf(0, 0.035, 0.0885, [0.034, 0.066, 0.006]));
    k.add(cyl(1, 1, 8), '#d8c49a', xf(0, 0.115, 0, [0.145, 0.008, 0.145], [0, Math.PI / 8, 0]));
    for (let i = 0; i < 16; i++) {
      const a = (i / 16) * Math.PI * 2 + Math.PI / 8, r = i % 2 ? 0.131 : 0.14;
      k.add(box(), '#f4f1ea', xf(Math.cos(a) * r, 0.133, Math.sin(a) * r, [0.004, 0.03, 0.004]));
      if (i % 2 === 0) k.add(cyl(1, 1, 4), '#8a6242', xf(Math.cos(a) * 0.115, 0.085, Math.sin(a) * 0.115, [0.003, 0.075, 0.003], [Math.sin(a) * 0.6, 0, -Math.cos(a) * 0.6]));
    }
    for (let i = 0; i < 8; i++) { const a = (i / 8) * Math.PI * 2 + Math.PI / 4; k.add(box(), '#f4f1ea', xf(Math.cos(a) * 0.131, 0.147, Math.sin(a) * 0.131, [0.003, 0.004, 0.108], [0, -a, 0])); }
    k.add(cyl(0.6, 1, 8), '#8a7048', xf(0, 0.115 + 0.115, 0, [0.09, 0.23, 0.09], [0, Math.PI / 8, 0]));
    k.add(cyl(1, 1, 8), '#f4f1ea', xf(0, 0.345, 0, [0.058, 0.01, 0.058], [0, Math.PI / 8, 0]));
    for (const wy of [0.18, 0.26]) k.add(box(), '#ffd98a', xf(0, wy, 0.083 - (wy - 0.115) * 0.145, [0.018, 0.022, 0.006], [-0.15, 0, 0]), 'glass');
    k.add(bead(), '#5f4a32', xf(0, h, -0.004, [0.058, 0.042, 0.066]));
    k.add(cyl(1, 1, 8), '#d8342c', xf(0, h, 0.068, [0.011, 0.05, 0.011], [Math.PI / 2, 0, 0]));
  }));
  k.part(() => {
    const pivot = new Group();
    const blades = Kit.model((m) => {
      for (let i = 0; i < 4; i++) m.group(xf(0, 0, 0, 1, [0, 0, (i * Math.PI) / 2]), () => {
        m.add(box(), '#6b4a30', xf(0, 0.12, 0, [0.007, 0.24, 0.006]));
        m.add(box(), '#fff6e4', xf(0.021, 0.145, 0.002, [0.034, 0.18, 0.0018], [0, 0.18, 0]));
        for (let q = 0; q < 7; q++) m.add(box(), '#8a6242', xf(0.019, 0.06 + q * 0.0285, 0.004, [0.042, 0.0028, 0.003], [0, 0.18, 0]));
        m.add(box(), '#8a6242', xf(0.039, 0.145, 0, [0.003, 0.182, 0.003]));
      });
      m.add(bead(), '#d8342c', xf(0, 0, 0.004, 0.012));
    });
    pivot.add(blades);
    return { object: pivot, update: (t: number) => void (pivot.rotation.z = -t * 0.55) };
  }, xf(x, y + h, z + 0.096, 1, [-0.06, 0, 0]));
}
