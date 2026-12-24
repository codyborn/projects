import { BufferAttribute, BufferGeometry, Group } from 'three';
import {
  Kit, TEX, TOP, archBridge, awayFrom, bead, block, box, car, cone, crowd, cyl, fanPalm, hash, lamp, massif, mover, path, paving, poly, puck, rectOutline, river, scatter, stall, step, stringLights, stupa, v, xf,
  type Paint,
} from '../kit';

/**
 * Chiang Mai: the gold temple up on Doi Suthep and the dragon stairs to it,
 * Lanna roofs and a ruined brick chedi inside the old moat, elephants by the
 * rice, and paper lanterns going up over all of it.
 */
export function chiang_mai(k: Kit) {
  puck(k, { radius: 0.97, top: '#86c04c' });
  const at = (x: number, z: number, y = 0) => v(x, TOP + y, z);

  // --- Doi Suthep, forest to the top
  const height = massif(k, {
    ridges: [[[-0.58, -0.3, 0.12], [-0.42, -0.46, 0.29], [-0.16, -0.56, 0.4], [0.1, -0.52, 0.34]], [[0.1, -0.52, 0.34], [0.38, -0.56, 0.3], [0.62, -0.38, 0.12]], [[-0.16, -0.56, 0.4], [-0.12, -0.36, 0.2]]],
    bounds: [-0.95, 0.9, -0.95, 0.02], slope: 1.15, foot: 0.17, grass: 2, rough: [0.08, 0.04], grassPaint: ['#4f8f3a', '#5c9f40', '#69ab48'],
  });
  const dx = -0.14, dz = -0.45, dy = height(dx, dz) + 0.012;
  k.footprint('structure', () => {
    k.textured(TEX.rock, () => k.add(cyl(1, 1.15, 20), '#cdbfa2', xf(dx, TOP + dy - 0.06, dz, [0.115, 0.13, 0.095])));
    k.add(cyl(1, 1, 20), '#efe4c8', xf(dx, TOP + dy + 0.007, dz, [0.118, 0.008, 0.098]));
    goldChedi(k, dx, TOP + dy + 0.01, dz - 0.01, 0.27);
    for (const s of [-1, 1]) {
      k.group(xf(dx + s * 0.077, TOP + dy + 0.01, dz + 0.02, 0.55, [0, 1.571, 0]), () => vihara(k));
      goldUmbrella(k, dx + s * 0.05, TOP + dy + 0.01, dz + 0.06);
    }
    // The stair, with a green naga down each side.
    const top = v(dx, TOP + dy + 0.004, dz + 0.095), foot = v(dx + 0.05, TOP + 0.004, 0.0), n = 30;
    for (let i = 0; i <= n; i++) {
      const p = top.clone().lerp(foot, i / n);
      p.y = Math.max(p.y, TOP + height(p.x, p.z) + 0.004);
      k.add(box(), i % 2 ? '#e8dcc0' : '#d8caa8', xf(p.x, p.y - 0.018, p.z, [0.036, 0.04, 0.0155]));
      for (const s of [-1, 1]) k.add(bead(), i % 2 ? '#3ca06a' : '#e8b83a', xf(p.x + s * 0.022, p.y + 0.007 + Math.sin(i * 1.3) * 0.002, p.z, [0.006, 0.007, 0.0095]));
    }
    for (const s of [-1, 1]) {
      k.add(cone(6), '#3ca06a', xf(foot.x + s * 0.022, foot.y, foot.z + 0.012, [0.009, 0.045, 0.009]));
      k.add(bead(), '#e8b83a', xf(foot.x + s * 0.022, foot.y + 0.04, foot.z + 0.018, [0.007, 0.007, 0.012]));
    }
  });

  // --- The moat, and the brick gate where the bridge comes in
  const moat = [at(-0.95, 0.4, 0.008), at(-0.3, 0.47, 0.008), at(0.3, 0.45, 0.008), at(0.95, 0.3, 0.008)];
  river(k, moat, 0.1, '#46b0b4', 0.4, '#a5613f');
  archBridge(k, at(0.0, 0.385, 0.01), at(0.0, 0.545, 0.01), 0.075, 0.022, '#c98a62');
  k.footprint('structure', () => {
    for (const s of [-1, 1]) {
      const pts: [number, number][] = [[s * 0.045, 0.335], [s * 0.15, 0.35], [s * 0.3, 0.335], [s * 0.4, 0.31]];
      for (let i = 0; i < 3; i++) {
        const [ax, az] = pts[i], [bx, bz] = pts[i + 1], l = Math.hypot(bx - ax, bz - az), ry = -Math.atan2(bz - az, bx - ax), h = i === 2 ? 0.035 : i ? 0.05 : 0.066;
        k.textured(TEX.rock, () => k.add(box(), i % 2 ? '#b8603c' : '#c06a44', xf((ax + bx) / 2, TOP + h / 2, (az + bz) / 2, [l + 0.01, h, 0.028], [0, ry, 0])));
        const n = Math.round(l / 0.03);
        for (let j = 0; j < n; j++) k.add(box(), '#cf7a52', xf(ax + ((bx - ax) * (j + 0.5)) / n, TOP + h + 0.006, az + ((bz - az) * (j + 0.5)) / n, [0.015, 0.014, 0.026], [0, ry, 0]));
      }
      k.textured(TEX.rock, () => k.add(block(0.032, 0.088, 0.045, 0.003), '#b8603c', xf(s * 0.052, TOP + 0.044, 0.335)));
      k.add(cone(4), '#cf7a52', xf(s * 0.052, TOP + 0.087, 0.335, [0.024, 0.016, 0.03], [0, Math.PI / 4, 0]));
    }
  });

  // --- Inside the walls: the great vihara, a white-and-gold stupa, the ruined chedi
  path(k, [at(0.0, 0.38, 0.0055), at(0.0, 0.24, 0.0055), at(-0.04, 0.1, 0.0055), at(-0.09, 0.02, 0.0055)], 0.055, '#d8c39a', { fit: false });
  path(k, [at(-0.52, 0.24, 0.005), at(-0.2, 0.245, 0.005), at(0.0, 0.24, 0.005), at(0.3, 0.23, 0.005), at(0.62, 0.15, 0.005)], 0.05, '#d8c39a', { reach: 0 });
  paving(k, rectOutline(-0.34, 0.09, 0.4, 0.24), TOP, '#e8ddc2', 0.004);
  k.footprint('structure', () => k.group(xf(-0.34, TOP + 0.004, 0.1, 1.45, [0, 1.571, 0]), () => vihara(k)));
  for (const s of [-1, 1]) k.footprint('structure', () => goldUmbrella(k, -0.34 + s * 0.12, TOP + 0.004, 0.17));
  k.footprint('structure', () => goldChedi(k, -0.34, TOP + 0.004, -0.075, 0.24));
  stupa(k, 0.15, TOP, 0.08, 0.34);
  k.footprint('structure', () => ruin(k, 0.46, TOP, 0.02));
  crowd(k, TOP + 0.005, [[-0.28, 0.24, 0, '#f08a2c'], [-0.25, 0.25, 0, '#f08a2c'], [-0.22, 0.24, 0, '#f08a2c'], [-0.19, 0.25, 0, '#f08a2c'], [0.02, 0.27, -1.57, '#ffffff'], [-0.02, 0.29, -1.57, '#e2345f'], [0.3, 0.22, 2, '#2b78c4'], [0.33, 0.21, 1, '#ffd23f'], [0.5, 0.17, -1.57, '#3cc9b7'], [0.0, 0.41, -1.57, '#2b78c4']], 1.15);

  // --- Outside: the night bazaar, the paddies, elephants
  path(k, [at(0.0, 0.56, 0.0055), at(0.0, 0.7, 0.0055), at(-0.02, 0.8, 0.0055)], 0.06, '#d8c39a', { reach: 0 });
  path(k, [at(-0.56, 0.62, 0.005), at(-0.25, 0.68, 0.005), at(0.0, 0.7, 0.005), at(0.3, 0.7, 0.005)], 0.05, '#d8c39a', { reach: 0 });
  for (const [x, z, ry, c] of [[-0.46, 0.6, 0.2, '#e0412f'], [-0.34, 0.62, 0.12, '#8a4fc0'], [-0.22, 0.635, 0.06, '#f0a02c'], [-0.1, 0.64, 0.02, '#2f86b8'], [-0.36, 0.735, 3.3, '#3ca06a'], [-0.24, 0.755, 3.2, '#e0412f'], [-0.12, 0.765, 3.14, '#f0a02c']] as const) stall(k, x, TOP, z, c, { ry, s: 1.15 });
  crowd(k, TOP + 0.005, Array.from({ length: 11 }, (_, i) => [-0.48 + i * 0.044, 0.655 + Math.min(i, 6) * 0.007 + hash(i, 2) * 0.012, hash(i, 3) * 6, ['#2b78c4', '#ffffff', '#e2345f', '#ffd23f', '#3cc9b7'][i % 5]] as [number, number, number, string]), 1.15);
  for (const [x, z] of [[-0.54, 0.58], [-0.03, 0.62]]) k.add(cyl(1, 1, 5), '#5a4030', xf(x, TOP + 0.065, z, [0.0028, 0.13, 0.0028]));
  stringLights(k, at(-0.54, 0.58, 0.13), at(-0.03, 0.62, 0.13), { n: 17, colors: ['#ffd86a', '#ff8a5c', '#ff6fa8'], size: 0.0085, sag: 0.02 });
  // Terraced rice, stepping down to the coast.
  const fields: [[number, number][], number, string][] = [
    [[[0.12, 0.56], [0.32, 0.54], [0.33, 0.65], [0.12, 0.665]], 0.02, '#a8d84e'], [[[0.34, 0.535], [0.52, 0.49], [0.56, 0.59], [0.35, 0.645]], 0.026, '#8ccb46'], [[[0.54, 0.485], [0.7, 0.42], [0.72, 0.5], [0.58, 0.58]], 0.02, '#b8e05a'],
    [[[0.13, 0.735], [0.33, 0.715], [0.31, 0.81], [0.14, 0.835]], 0.014, '#9ad24a'], [[[0.35, 0.66], [0.55, 0.605], [0.53, 0.7], [0.36, 0.78]], 0.014, '#7fc4a8'],
  ];
  for (const [o, h, c] of fields) {
    step(k, poly(o), TOP, TOP + h, c, '#9a7a4c');
    if (c === '#7fc4a8') continue;
    const [a, b, d, e] = o;
    for (let i = 1; i < 5; i++) for (let j = 1; j < 9; j++) {
      const u = j / 9, w = i / 5, lx = (a[0] * (1 - u) + b[0] * u) * (1 - w) + (e[0] * (1 - u) + d[0] * u) * w, lz = (a[1] * (1 - u) + b[1] * u) * (1 - w) + (e[1] * (1 - u) + d[1] * u) * w;
      k.add(cone(4), '#5fa838', xf(lx, TOP + h - 0.002, lz, [0.0055, 0.018, 0.0055]));
    }
  }
  k.group(xf(0.44, TOP + 0.014, 0.69, 1.15), () => crowd(k, 0, [[0, 0, 0.4, '#2b5fb4']], 1));
  k.add(cone(10), '#e8cf8a', xf(0.44, TOP + 0.069, 0.69, [0.016, 0.011, 0.016]));
  for (const [x, z, ry, s] of [[0.68, 0.1, 2.6, 1], [0.74, 0.17, 2.9, 0.62], [0.6, 0.2, 0.3, 0.9]]) elephant(k, x, TOP, z, ry, s);

  // A red songthaew doing laps of the moat road.
  const lap = [at(-0.62, 0.32, 0.007), at(-0.3, 0.385, 0.007), at(-0.1, 0.39, 0.007)];
  path(k, lap.map((p) => p.clone().setY(TOP + 0.0045)), 0.05, '#b9a98e', { reach: 0 });
  mover(k, Kit.model((m) => { car(m, '#d8342c', { kind: 'pickup' }); m.add(block(0.042, 0.02, 0.034, 0.003), '#d8342c', xf(-0.02, 0.036, 0)); }), lap, { speed: 0.05 });

  // --- Yi Peng: lanterns drifting up all evening
  const lantern = Kit.model((m) => {
    m.add(cyl(1, 0.78, 10), '#ffd08a', xf(0, 0, 0, [0.014, 0.03, 0.014]), 'glass');
    m.add(bead(), '#ffe2ae', xf(0, 0.015, 0, [0.014, 0.006, 0.014]), 'glass');
    m.add(bead(), '#ff9a3c', xf(0, -0.015, 0, [0.005, 0.004, 0.005]), 'glass');
  });
  k.part(() => {
    const object = new Group();
    const list = Array.from({ length: 22 }, (_, i) => { const l = lantern.clone(); object.add(l); return { l, x: -0.6 + hash(i, 1) * 1.15, z: 0.0 + hash(i, 2) * 0.65, o: hash(i, 3), s: 0.75 + hash(i, 4) * 0.6 }; });
    return { object, update: (t) => list.forEach(({ l, x, z, o, s }, i) => {
      const u = (t * 0.035 + o) % 1;
      l.position.set(x + Math.sin(t * 0.4 + i) * 0.03 + u * 0.1, TOP + 0.12 + u * 0.85, z);
      l.scale.setScalar(s * Math.min(1, u * 8, (1 - u) * 6));
    }) };
  });

  for (const [x, z, h] of [[-0.6, 0.14, 0.24], [-0.68, 0.22, 0.2], [0.3, 0.13, 0.18], [0.76, 0.02, 0.2], [-0.62, 0.68, 0.18], [0.07, 0.62, 0.17], [0.62, 0.62, 0.17], [-0.08, 0.86, 0.18]]) fanPalm(k, x, TOP, z, h, x * 13);
  for (const [x, z] of [[-0.05, 0.3], [0.05, 0.3], [0.05, 0.6], [-0.42, 0.265], [0.36, 0.25]]) lamp(k, x, TOP, z, 0.08, '#8a6a2c');
  // Forest: thick on the mountain, lighter below.
  const g = ['#3f7f34', '#4f9340', '#5ca347'];
  scatter(k, 1500, [-0.92, 0.9, -0.92, 0.0], (x, z, i) => puff(k, x, TOP + Math.max(0, height(x, z)) - 0.006, z, 0.08 + hash(i, 8) * 0.03, i, g), { gap: 0.061, coast: 0.06, clear: 0.0, keep: (x, z) => height(x, z) > 0.03 && Math.abs(x + 0.115) > 0.055 });
  const offMoat = awayFrom(moat, 0.12);
  scatter(k, 1100, [-0.92, 0.9, -0.92, 0.92], (x, z, i) => puff(k, x, TOP, z, 0.09 + hash(i, 8) * 0.03, i), { gap: 0.075, coast: 0.04, clear: 0.04, seed: 3, keep: (x, z) => offMoat(x, z) && height(x, z) < 0.01 && (Math.abs(x) > 0.64 || z > 0.82 || z < -0.08 || (x < -0.55 && z < 0.24)) && !(x > 0.55 && z > 0.04 && z < 0.26) && Math.abs(x + 0.115) > 0.06 });
}

/** A light two-puff tree for woods. */
function puff(k: Kit, x: number, y: number, z: number, h: number, i: number, paints = ['#5f9f3c', '#74b548', '#549238']) {
  k.add(cyl(0.7, 1, 4), '#7a5840', xf(x, y + h * 0.22, z, [h * 0.05, h * 0.44, h * 0.05]));
  k.add(bead(), paints[i % 3], xf(x, y + h * 0.66, z, [h * 0.32, h * 0.34, h * 0.32], [0, i, 0]));
  k.add(bead(), paints[(i + 1) % 3], xf(x + Math.cos(i) * h * 0.2, y + h * 0.52, z + Math.sin(i) * h * 0.2, h * 0.21));
}

/** Roof slopes with trim and closed gables; ridge along x, eaves at y. */
function gable(k: Kit, y: number, w: number, d: number, rise: number, paint: Paint, trim: Paint) {
  const a = Math.atan2(rise, d / 2), l = Math.hypot(rise, d / 2);
  k.group(xf(0, y, 0), () => {
    for (const s of [-1, 1]) {
      k.group(xf(0, rise / 2, (s * d) / 4, 1, [s * a, 0, 0]), () => {
        k.add(box(), paint, xf(0, 0, 0, [w, 0.004, l]));
        for (const q of [-1, 1]) k.add(box(), trim, xf((q * w) / 2, 0.0015, 0, [0.0045, 0.0065, l]));
        k.add(box(), trim, xf(0, 0.001, (s * l) / 2, [w, 0.005, 0.003]));
      });
      k.add(cone(5), trim, xf((s * w) / 2, rise, 0, [0.003, 0.022, 0.003], [0, 0, -s * 0.5]));
    }
    const g = new BufferGeometry(), p: number[] = [];
    for (const s of [-1, 1]) for (const [zz, yy] of s > 0 ? [[d / 2, 0], [-d / 2, 0], [0, rise]] : [[-d / 2, 0], [d / 2, 0], [0, rise]]) p.push(s * (w / 2 - 0.003), yy, zz * 0.96);
    g.setAttribute('position', new BufferAttribute(new Float32Array(p), 3));
    g.computeVertexNormals();
    k.add(g, trim);
  });
}

/** A Lanna vihara: low sweeping tiers of dark tile, red and gold front. Its front faces -x/+x (the gable ends). */
function vihara(k: Kit) {
  k.add(block(0.2, 0.012, 0.13, 0.002), '#f7efdc', xf(0, 0.006, 0));
  k.add(block(0.15, 0.045, 0.075, 0.002), '#fffaf0', xf(0, 0.034, 0));
  for (const s of [-1, 1]) {
    k.add(box(), '#a8342a', xf(s * 0.0755, 0.034, 0, [0.003, 0.044, 0.07]));
    k.add(box(), '#ffd98a', xf(s * 0.077, 0.03, 0, [0.003, 0.034, 0.02]), 'glass');
    for (const q of [-1, 1]) {
      k.add(box(), '#e8b83a', xf(s * 0.077, 0.03, q * 0.021, [0.003, 0.03, 0.01]));
      k.add(cyl(1, 1, 6), '#a8342a', xf(s * 0.092, 0.034, q * 0.03, [0.003, 0.046, 0.003]));
      for (let i = 0; i < 4; i++) k.add(box(), '#ffd98a', xf(-0.051 + i * 0.034, 0.036, q * 0.038, [0.012, 0.022, 0.002]), 'glass');
    }
  }
  const tile = '#8a4a34', gold = '#e8b83a';
  for (const s of [-1, 1]) k.add(box(), tile, xf(0, 0.057, s * 0.055, [0.2, 0.004, 0.045], [s * 0.4, 0, 0]));
  gable(k, 0.06, 0.205, 0.088, 0.058, tile, gold);
  gable(k, 0.073, 0.155, 0.082, 0.058, '#96523a', gold);
  gable(k, 0.086, 0.1, 0.076, 0.058, tile, gold);
}

/** An octagonal gilded chedi, `h` tall. */
function goldChedi(k: Kit, x: number, y: number, z: number, h: number) {
  const gold = '#f0c23c', deep = '#d8a22c';
  k.group(xf(x, y, z, h), () => {
    k.add(box(), '#efe4c8', xf(0, 0.03, 0, [0.52, 0.06, 0.52]));
    for (let i = 0; i < 5; i++) k.add(cyl(0.95, 1, 8), i % 2 ? gold : deep, xf(0, 0.09 + i * 0.055, 0, [0.24 - i * 0.022, 0.056, 0.24 - i * 0.022]), i % 2 ? 'glass' : 'solid');
    k.add(cyl(0.55, 1, 12), gold, xf(0, 0.42, 0, [0.14, 0.16, 0.14]));
    for (let i = 0; i < 7; i++) k.add(cyl(0.8, 1, 10), i % 2 ? deep : gold, xf(0, 0.52 + i * 0.036, 0, [0.07 - i * 0.007, 0.036, 0.07 - i * 0.007]));
    k.add(cone(8), gold, xf(0, 0.76, 0, [0.02, 0.24, 0.02]));
  });
}

/** A tiered ceremonial umbrella of gilded filigree. */
function goldUmbrella(k: Kit, x: number, y: number, z: number) {
  k.add(cyl(1, 1, 5), '#d8a22c', xf(x, y + 0.035, z, [0.0014, 0.07, 0.0014]));
  for (let i = 0; i < 4; i++) k.add(cyl(0.3, 1, 10), '#f0c23c', xf(x, y + 0.045 + i * 0.0095, z, [0.0135 - i * 0.0028, 0.005, 0.0135 - i * 0.0028]));
}

/** Chedi Luang: a great square brick pyramid, its top fallen in, elephants round the plinth. */
function ruin(k: Kit, x: number, y: number, z: number) {
  const brick = ['#b8694a', '#c27a58', '#a95f42'];
  k.group(xf(x, y, z), () => k.textured(TEX.rock, () => {
    const tiers = [[0.29, 0.03], [0.25, 0.045], [0.205, 0.035], [0.165, 0.035], [0.13, 0.05]];
    let b = 0;
    tiers.forEach(([w, h], i) => { k.add(block(w, h, w, 0.004), brick[i % 3], xf(0, b + h / 2, 0)); b += h; });
    for (let s = 0; s < 4; s++) k.group(xf(0, 0, 0, 1, [0, (s * Math.PI) / 2, 0]), () => {
      for (let i = 0; i < 12; i++) k.add(box(), '#d89a78', xf(0, 0.005 + i * 0.0115, 0.17 - i * 0.0085, [0.045, 0.012, 0.012]));
      for (const q of [-1, 1]) {
        k.add(box(), brick[1], xf(q * 0.028, 0.06, 0.122, [0.008, 0.012, 0.15], [0.93, 0, 0]));
        for (const e of [0.06, 0.1]) { k.add(bead(), '#c9b49a', xf(q * e, 0.045, 0.128, [0.011, 0.012, 0.012])); k.add(cyl(1, 1, 5), '#c9b49a', xf(q * e, 0.034, 0.139, [0.0032, 0.022, 0.0032])); }
      }
      k.add(box(), '#5a3426', xf(0, 0.17, 0.0645, [0.034, 0.042, 0.004]));
      k.add(cone(4), brick[1], xf(0, 0.19, 0.06, [0.032, 0.03, 0.012], [0, Math.PI / 4, 0]));
    });
    // What is left of the spire.
    for (let i = 0; i < 16; i++) { const h = 0.02 + hash(i, 2) * 0.055, a = i % 4, c = Math.floor(i / 4); k.add(box(), brick[i % 3], xf(-0.042 + a * 0.028, b + h / 2, -0.042 + c * 0.028, [0.029, h, 0.029])); }
    k.add(bead(), '#6fae45', xf(0.04, b + 0.03, 0.05, [0.016, 0.01, 0.012]));
  }));
}

/** An elephant, nose toward +x, about 0.11 long. */
function elephant(k: Kit, x: number, y: number, z: number, ry: number, s: number) {
  const grey = '#8f8a8c', dark = '#7a7578';
  k.footprint('prop', () => k.group(xf(x, y, z, s, [0, ry, 0]), () => {
    k.add(bead(), grey, xf(0, 0.055, 0, [0.044, 0.031, 0.028]));
    for (const a of [-1, 1]) for (const b of [-1, 1]) k.add(cyl(1, 1, 7), dark, xf(a * 0.024, 0.019, b * 0.014, [0.0085, 0.038, 0.0085]));
    k.add(bead(), grey, xf(0.05, 0.068, 0, [0.021, 0.022, 0.018]));
    for (const b of [-1, 1]) { k.add(bead(), dark, xf(0.042, 0.066, b * 0.021, [0.013, 0.019, 0.004], [0, b * 0.5, 0])); k.add(cone(5), '#fffaf0', xf(0.064, 0.056, b * 0.009, [0.0022, 0.016, 0.0022], [0, 0, -1.9])); k.add(bead(), '#1c1a1c', xf(0.064, 0.074, b * 0.012, 0.0022)); }
    [[0.069, 0.054, 0.0068], [0.0735, 0.04, 0.0056], [0.0745, 0.027, 0.0046], [0.0785, 0.017, 0.004]].forEach(([a, b, r]) => k.add(bead(), grey, xf(a, b, 0, [r, 0.0105, r])));
    k.add(cyl(1, 1, 4), dark, xf(-0.045, 0.045, 0, [0.0015, 0.03, 0.0015], [0, 0, -0.25]));
  }));
}
