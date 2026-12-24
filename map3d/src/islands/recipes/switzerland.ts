import { BufferAttribute, BufferGeometry, CanvasTexture, Color, SRGBColorSpace } from 'three';
import { convoy, C, Kit, TEX, TOP, along, awayFrom, bead, block, box, cableCar, cone, crowd, cyl, fir, flag, hash, hemisphere, kenney, lamp, massif, mover, noise, path, person, prism, puck, rails, river, scatter, smoke, tube, v, xf, type Paint } from '../kit';
import { goat } from './denver';

function swissFlag() {
  const c = document.createElement('canvas');
  c.width = 64;
  c.height = 40;
  const g = c.getContext('2d')!;
  g.fillStyle = '#e31c23';
  g.fillRect(0, 0, 64, 40);
  g.fillStyle = '#fff';
  g.fillRect(28, 8, 8, 24);
  g.fillRect(20, 16, 24, 8);
  const tex = new CanvasTexture(c);
  tex.colorSpace = SRGBColorSpace;
  return tex;
}

/**
 * Zermatt: dark timber chalets under the Matterhorn, the cog railway climbing
 * to the ridge-top hotel with its two observatory domes, the gondola, and a
 * roped party crossing the glacier.
 */
export function switzerland(k: Kit) {
  puck(k, { radius: 0.97, top: C.snow, side: '#b98a58', sideDark: '#8a6642' });
  const at = (x: number, z: number, y = 0) => v(x, TOP + y, z);

  const mx = -0.14, mz = -0.52;
  const height = massif(k, {
    ridges: [
      // Shoulders for the Matterhorn, which stands on them as its own mesh.
      [[-0.8, -0.24, 0.1], [-0.52, -0.42, 0.3], [mx - 0.16, mz + 0.06, 0.34], [mx, mz + 0.05, 0.36], [mx + 0.16, mz + 0.12, 0.3], [mx + 0.22, mz - 0.08, 0.4]],
      [[mx + 0.12, mz + 0.14, 0.28], [mx + 0.2, mz + 0.28, 0.1]],
      // The snow saddle over to the Breithorn and the Gornergrat ridge.
      [[mx + 0.22, mz - 0.08, 0.5], [0.24, -0.66, 0.46], [0.44, -0.6, 0.6], [0.62, -0.48, 0.42], [0.66, -0.3, 0.36]],
      [[0.62, -0.42, 0.38], [0.6, -0.24, 0.36], [0.72, -0.1, 0.18], [0.76, 0.06, 0.05]],
      [[-0.6, -0.5, 0.32], [mx - 0.3, mz + 0.05, 0.36]],
    ],
    ice: [[0.24, -0.6, 0.42, 0.07], [0.26, -0.44, 0.27, 0.085], [0.24, -0.28, 0.13, 0.085], [0.2, -0.15, 0.03, 0.07]],
    bounds: [-0.97, 0.97, -0.95, 0.16], slope: 2.5, foot: 0.07, rim: 3.4, snow: 0.2, grass: 0.16, rough: [0.1, 0.05],
    rock: ['#7d7f8a', '#8d8f99', '#6f717c'], grassPaint: ['#f4f8fc', '#e9f0f8', '#ffffff'],
  });
  const up = (x: number, z: number, dy = 0) => at(x, z, Math.max(0, height(x, z)) + dy);

  matterhorn(k, mx, mz);

  // --- The hotel on the ridge: grey stone, red shutters, a steel dome on each tower
  const hx = 0.61, hz = -0.285, hy = TOP + height(hx, hz) - 0.035;
  k.footprint('structure', () => k.group(xf(hx, hy, hz, 1.05, [0, -0.12, 0]), () => {
    const stone = '#cdbfa8';
    k.textured(TEX.rock, () => {
      k.add(block(0.3, 0.06, 0.14, 0.006), '#9a9690', xf(0, 0, 0));
      k.add(block(0.2, 0.12, 0.085, 0.003), stone, xf(0, 0.085, 0));
      for (const s of [-1, 1]) k.add(block(0.062, 0.155, 0.1, 0.003), stone, xf(s * 0.112, 0.1, 0));
    });
    k.add(prism(), '#6a5f5c', xf(0, 0.145, 0, [0.094, 0.036, 0.17], [0, Math.PI / 2, 0]));
    k.add(prism(), '#f8fbff', xf(0, 0.15, 0, [0.086, 0.036, 0.166], [0, Math.PI / 2, 0]));
    for (const s of [-1, 1]) {
      k.add(box(), '#efe6d4', xf(s * 0.112, 0.179, 0, [0.07, 0.007, 0.108]));
      k.add(cyl(1, 1, 16), '#e4e8ec', xf(s * 0.112, 0.192, 0, [0.033, 0.022, 0.033]));
      k.add(hemisphere(), '#c9d1d9', xf(s * 0.112, 0.203, 0, 0.035));
      k.add(box(), '#5a6470', xf(s * 0.112, 0.222, 0.021, [0.009, 0.03, 0.022], [-0.6, 0, 0]));
      for (let f = 0; f < 4; f++) for (const q of [-1, 1]) win(k, s * 0.112 + q * 0.015, 0.05 + f * 0.035, 0.0505);
    }
    for (let f = 0; f < 3; f++) for (let i = 0; i < 6; i++) win(k, -0.0675 + i * 0.027, 0.05 + f * 0.035, 0.043);
    k.add(block(0.2, 0.005, 0.045, 0.002), '#b98a5a', xf(0, 0.031, 0.075));
  }));
  crowd(k, hy + 0.034, [[hx - 0.05, hz + 0.09, 2.4, '#e2345f'], [hx + 0.02, hz + 0.095, 2.2, '#ffd23f'], [hx + 0.06, hz + 0.1, 1.9, '#2b78c4']], 1.15);

  // --- The cog railway: out of the village, up over a trestle to the hotel
  const line = [at(0.1, 0.26, 0.012), at(0.3, 0.27, 0.014), at(0.52, 0.24, 0.03), at(0.71, 0.13, 0.085), at(0.79, -0.02, 0.17), at(0.79, -0.15, 0.27), v(0.755, hy + 0.036, hz + 0.02)];
  const fine = new Array(41).fill(0).map((_, i) => { const t = (i / 40) * (line.length - 1), n = Math.min(line.length - 2, Math.floor(t)); return smoothOn(line, n, t - n); });
  for (let i = 0; i < 40; i++) {
    const a = fine[i], b = fine[i + 1], m = a.clone().lerp(b, 0.5), g = TOP + Math.max(0, height(m.x, m.z));
    k.add(box(), '#8d8a88', along(a.clone().add(v(0, -0.006, 0)), b.clone().add(v(0, -0.006, 0)), 1).multiply(xf(0, 0, 0, [0.042, 1.04, 0.008])));
    if (m.y - g > 0.02 && i % 2 === 0) k.textured(TEX.rock, () => k.add(box(), '#a19c94', xf(m.x, (m.y + g) / 2 - 0.02, m.z, [0.022, m.y - g + 0.02, 0.022], [0, i * 0.12, 0])));
  }
  k.shore && rails(k, fine, 0.024);
  const cog = Kit.model((m) => {
    for (const x of [0]) {
      m.add(block(0.09, 0.036, 0.036, 0.005), '#a8302a', xf(x, 0.026, 0));
      m.add(block(0.09, 0.018, 0.0355, 0.003), '#f3ead6', xf(x, 0.035, 0));
      for (let i = 0; i < 4; i++) m.add(box(), '#bfe0f0', xf(x - 0.031 + i * 0.0205, 0.035, 0, [0.015, 0.012, 0.0375]), 'glass');
      m.add(block(0.086, 0.005, 0.034, 0.002), '#5a5f66', xf(x, 0.046, 0));
    }
    for (const s of [-1, 1]) m.add(box(), '#fff3c0', xf(s * 0.0455, 0.022, 0, [0.002, 0.005, 0.02]), 'glass');
  });
  convoy(k, [0, 1].map(() => ({ model: cog, length: 0.094 })), fine.slice(4, 37).map((p) => p.clone().add(v(0, 0.004, 0))), { speed: 0.055, pingPong: true, dwell: 3 });

  // --- The gondola from the village up to the glacier
  const g0 = at(0.33, 0.12, 0.11), g1 = up(0.36, -0.56, 0.09);
  k.footprint('structure', () => {
    k.add(block(0.085, 0.07, 0.08, 0.004), '#8f959c', xf(0.33, TOP + 0.035, 0.135));
    k.add(box(), C.windowBlue, xf(0.33, TOP + 0.04, 0.1755, [0.065, 0.032, 0.003]), 'glass');
    k.add(block(0.095, 0.012, 0.09, 0.004), '#f8fbff', xf(0.33, TOP + 0.076, 0.135));
  });
  for (const s of [-0.009, 0.009]) for (let i = 0; i < 12; i++) {
    const on = (t: number) => g0.clone().lerp(g1, t).add(v(s, -Math.sin(Math.PI * t) * 0.045, 0));
    k.add(cyl(1, 1, 4), '#4a4f58', along(on(i / 12), on((i + 1) / 12), 0.0018));
  }
  k.add(cyl(0.6, 1, 6), '#7f868e', xf(0.33, TOP + 0.085, 0.1, [0.007, 0.07, 0.007]));
  k.add(cyl(0.6, 1, 6), '#7f868e', xf(g1.x, g1.y - 0.05, g1.z, [0.008, 0.12, 0.008]));
  cableCar(k, g0, g1, 0.045, C.red, 0.09);
  cableCar(k, g0, g1, 0.045, '#2b78c4', 0.075);

  // --- Climbers roped together on the glacier, skiers, ibex on the rocks
  const rope: ReturnType<typeof v>[] = [];
  for (let i = 0; i < 6; i++) {
    const p = up(0.2 + i * 0.022, -0.27 - i * 0.034, 0.002);
    k.group(xf(p.x, p.y, p.z, 1.15, [0, 1.0, 0]), () => person(k, { jacket: ['#f05a3c', '#ffd23f', '#2b78c4', '#3cc9b7', '#e2345f', '#8a4fc0'][i], pack: 'pack', pole: true, hat: '#26324a' }));
    rope.push(p.clone().add(v(0, 0.026, 0)));
  }
  k.add(tube(rope, 0.0011, 3), '#e2345f');
  for (const [x0, jacket, off] of [[0.42, '#f05a3c', 0], [0.47, '#2b78c4', 1.4]] as const) {
    const skier = Kit.model((n) => n.group(xf(0, 0.003, 0, 1.2), () => { person(n, { jacket, hat: '#26324a' }); for (const s of [-1, 1]) n.add(box(), '#ffd23f', xf(0.004, 0.001, s * 0.005, [0.042, 0.0015, 0.004])); }));
    mover(k, skier, Array.from({ length: 20 }, (_, j) => { const t = j / 19; return up(x0 + Math.sin(t * 13 + off) * 0.035, -0.42 + t * 0.46, 0.012); }), { speed: 0.1 });
  }
  for (const [x, z, ry] of [[-0.5, -0.24, 0.3], [-0.44, -0.2, 2.6], [-0.58, -0.2, 1]]) { const p = up(x, z, -0.003); k.group(xf(p.x, p.y, p.z, 1.1, [0, ry, 0]), () => goat(k)); }

  // --- The village: the river, the church, chalets either side of the street
  const vispa = [at(-0.96, 0.1, 0.0085), at(-0.62, 0.06, 0.0085), at(-0.3, 0.12, 0.0085), at(-0.05, 0.36, 0.0085), at(0.06, 0.62, 0.0085), at(0.16, 0.95, 0.0085)];
  river(k, vispa, 0.07, '#7cc4d8', 1.3, '#b9bcc0');
  const street = [at(-0.78, 0.26, 0.005), at(-0.5, 0.28, 0.005), at(-0.3, 0.4, 0.005), at(-0.17, 0.6, 0.005), at(-0.1, 0.95, 0.005)];
  path(k, street, 0.075, '#c9c4bc', { reach: 0.1 });
  const square = [at(0.05, 0.36, 0.005), at(0.24, 0.42, 0.005), at(0.46, 0.4, 0.005), at(0.66, 0.36, 0.005)];
  path(k, square, 0.065, '#c9c4bc', { fit: false });
  k.footprint('structure', () => k.group(xf(-0.055, TOP, 0.335, 1, [0, 0.05, 0]), () => {
    k.textured(TEX.rock, () => k.add(block(0.15, 0.014, 0.055, 0.003), '#a8a29a', xf(0, 0.018, 0.025)));
    for (const s of [-1, 1]) k.textured(TEX.rock, () => k.add(block(0.15, 0.014, 0.007, 0.002), '#8f8a84', xf(0, 0.031, 0.025 + s * 0.026)));
  }));
  path(k, [at(-0.14, 0.375, 0.0052), at(-0.22, 0.43, 0.0052), at(-0.27, 0.44, 0.0052)], 0.05, '#c9c4bc', { fit: false, verge: false });
  const smokes: ReturnType<typeof v>[] = [];
  ([
    [-0.72, 0.38, 0.1, 1.05], [-0.56, 0.42, 0.25, 1], [-0.43, 0.54, 0.5, 1.1], [-0.33, 0.71, 0.8, 0.95], [-0.62, 0.6, 0.3, 0.9], [-0.48, 0.71, 0.4, 0.85],
    [-0.66, 0.17, 0.1, 0.8], [-0.44, 0.19, -0.1, 0.85],
    [0.17, 0.55, -0.1, 1], [0.33, 0.54, 0.05, 1.1], [0.49, 0.52, -0.15, 1], [0.62, 0.48, -0.35, 0.9], [0.27, 0.71, -0.15, 0.9], [0.44, 0.68, -0.25, 0.95],
  ] as const).forEach(([x, z, ry, s], i) => {
    const top = chalet(k, x, z, ry, s, i);
    if (i % 4 === 1) smokes.push(top);
  });
  smokes.forEach((p) => smoke(k, p, { count: 5, height: 0.18, size: 0.012 }));
  church(k, 0.06, 0.22);
  for (const [x, z] of [[-0.62, 0.32], [-0.38, 0.4], [-0.26, 0.55], [-0.2, 0.75], [0.15, 0.44], [0.4, 0.45], [0.58, 0.42]]) lamp(k, x, TOP, z, 0.085);
  crowd(k, TOP + 0.005, [[-0.55, 0.27, 0.1, '#e2345f'], [-0.51, 0.29, 0.2, '#2b78c4'], [-0.3, 0.42, -0.8, '#ffd23f'], [-0.21, 0.53, 1.9, '#f05a3c'], [-0.18, 0.55, 2, '#ffffff'], [-0.15, 0.68, -1, '#3cc9b7'], [0.2, 0.41, 0, '#e2345f'], [0.29, 0.42, 3, '#ffd23f'], [0.44, 0.4, 0.2, '#2b78c4'], [0.52, 0.39, 2.8, '#8a4fc0']], 1.2);
  // Zermatt has no petrol cars, only little electric carts.
  const cart = Kit.model((m) => {
    m.add(block(0.055, 0.032, 0.03, 0.004), '#f0b02c', xf(0, 0.024, 0));
    m.add(box(), '#bfe0f0', xf(0.004, 0.03, 0, [0.04, 0.012, 0.031]), 'glass');
    m.add(box(), '#bfe0f0', xf(0.0275, 0.03, 0, [0.002, 0.014, 0.024]), 'glass');
    for (const x of [-0.017, 0.017]) m.add(cyl(1, 1, 8), '#26262b', xf(x, 0.007, 0, [0.007, 0.032, 0.007], [Math.PI / 2, 0, 0]));
  });
  mover(k, cart, [at(-0.7, 0.272, 0.007), at(-0.5, 0.288, 0.007), at(-0.31, 0.41, 0.007), at(-0.185, 0.6, 0.007), at(-0.14, 0.76, 0.007)], { speed: 0.05 });
  flag(k, -0.02, TOP, 0.52, { poleHeight: 0.2, width: 0.1, height: 0.0625, texture: swissFlag(), pole: '#d8d8d8' });
  kenney(k, 'holiday/snowman-hat.glb', 0.03, TOP, 0.47, 0.065, -0.2, { footprint: false });

  const clear = [awayFrom(vispa, 0.08), awayFrom(street, 0.065), awayFrom(square, 0.06), awayFrom(line, 0.055)];
  scatter(k, 460, [-0.92, 0.92, -0.35, 0.88], (x, z, i) => {
    const h = Math.max(0, height(x, z));
    if (h > 0.2) return;
    fir(k, x, TOP + h - 0.006, z, 0.1 + hash(i, 8) * 0.075, i, true);
  }, { seed: 9, gap: 0.055, clear: 0.015, coast: 0.05, clump: 0.36, keep: (x, z) => clear.every((f) => f(x, z)) && !(x > 0.36 && x < 0.54 && z < 0.1) && !(x > 0.13 && x < 0.36 && z < 0.1) && Math.hypot(x + 0.0, z - 0.5) > 0.07 });
}

/**
 * The Matterhorn: a four-sided pyramid with sharp ridges and hollowed faces,
 * the shoulder on the right-hand ridge, and the summit leaning over.
 */
function matterhorn(k: Kit, x: number, z: number) {
  const H = 1.12, R = 0.34, rings = 26, around = 56;
  const at = (i: number, j: number) => {
    const t = j / rings, a = (i / around) * Math.PI * 2, turn = 0.5 - t * 0.25;
    // How close this direction is to one of the four ridges.
    const c = Math.abs(Math.cos(2 * (a - turn))), ridge = Math.pow(c, 5);
    const bite = 0.62 + 0.38 * ridge;
    let r = R * Math.pow(1 - t, 1.0 + 0.24 * (1 - ridge)) * bite + (j === rings ? 0 : 0.004);
    // The shoulder: the front-right ridge steps out two thirds of the way up.
    if (t > 0.45 && t < 0.74 && Math.abs(Math.atan2(Math.sin(a - turn), Math.cos(a - turn))) < 0.5) r *= 1.22;
    r *= 0.9 + 0.2 * noise(i * 0.5 + 40, j * 0.6) + (hash(i % around, j) - 0.5) * 0.1;
    const lean = Math.pow(Math.max(0, t - 0.45), 2) * 0.26;
    return [x + Math.cos(a) * r + lean, TOP + t * H + (j < rings ? (hash(j, i % around) - 0.5) * 0.02 : 0), z + Math.sin(a) * r * 0.92];
  };
  const layers = { rock: [[], []] as number[][], snow: [[], []] as number[][] };
  const tint = new Color();
  const tri = (a: number[], b: number[], c: number[], i: number, j: number) => {
    const t = j / rings, n = noise(i * 0.42 + 7, j * 0.5 + 3), side = (i / around) * Math.PI * 2;
    // Snow lies in streaks down the faces, thick at the foot, thin on the ridges.
    const onRidge = Math.pow(Math.abs(Math.cos(2 * (side - 0.42))), 5);
    const white = n + (0.42 - t) * 0.75 - onRidge * 0.22 > 0.53 || t > 0.95;
    const l = white ? layers.snow : layers.rock;
    tint.set(white ? (hash(i, j) < 0.3 ? '#e4edf6' : '#f8fbff') : ['#6f7078', '#7f7f87', '#625f68', '#8a837f'][Math.floor(hash(j, i) * 4)]);
    for (const p of [a, b, c]) (l[0].push(...p), l[1].push(tint.r, tint.g, tint.b));
  };
  for (let j = 0; j < rings; j++) for (let i = 0; i < around; i++) {
    const a = at(i, j), b = at((i + 1) % around, j), c = at(i, j + 1), d = at((i + 1) % around, j + 1);
    tri(a, c, b, i, j);
    if (j < rings - 1) tri(b, c, d, i, j);
  }
  for (const [key, [pos, col]] of Object.entries(layers)) {
    const g = new BufferGeometry();
    g.setAttribute('position', new BufferAttribute(new Float32Array(pos), 3));
    g.setAttribute('color', new BufferAttribute(new Float32Array(col), 3));
    g.computeVertexNormals();
    k.textured(key === 'rock' ? TEX.rock : TEX.plain, () => k.bake(g));
  }
}

function smoothOn(p: ReturnType<typeof v>[], i: number, t: number) {
  const g = (n: number) => p[Math.max(0, Math.min(p.length - 1, n))];
  const [a, b, c, d] = [g(i - 1), g(i), g(i + 1), g(i + 2)];
  const f = (w: number, x: number, y: number, z: number) => x + 0.5 * t * (y - w + t * (2 * w - 5 * x + 4 * y - z + t * (3 * (x - y) + z - w)));
  return v(f(a.x, b.x, c.x, d.x), f(a.y, b.y, c.y, d.y), f(a.z, b.z, c.z, d.z));
}

function win(k: Kit, x: number, y: number, z: number) {
  k.add(box(), C.windowBlue, xf(x, y, z, [0.0095, 0.017, 0.004]), 'glass');
  for (const s of [-1, 1]) k.add(box(), '#b8342c', xf(x + s * 0.0072, y, z, [0.0042, 0.019, 0.004]));
}

/** A Valais chalet: whitewashed ground floor, sun-black larch above, balconies with flowers, a broad snowy gable to the street. Returns the chimney top. */
export function chalet(k: Kit, x: number, z: number, ry: number, s: number, i: number, snow = true) {
  const w = 0.105, d = 0.1, base = 0.034, h = 0.1, rise = 0.036, wood: Paint = ['#6b4428', '#7d5232', '#5a3a24', '#8a5c38'][i % 4];
  const dark = new Color(wood).multiplyScalar(0.72);
  k.footprint('structure', () => k.group(xf(x, TOP, z, s, [0, ry, 0]), () => {
    k.add(block(w - 0.008, base, d - 0.008, 0.002), '#f2ece0', xf(0, base / 2, 0));
    k.add(block(w, h - base, d, 0.002), wood, xf(0, (h + base) / 2, 0));
    for (let q = 1; q < 5; q++) k.add(box(), dark, xf(0, base + (q * (h - base)) / 5, 0, [w + 0.002, 0.0018, d + 0.002]));
    k.add(prism(), wood, xf(0, h, 0, [w, rise, d]));
    const f = d / 2;
    k.add(box(), '#4a3020', xf(-0.02, 0.014, f - 0.002, [0.016, 0.028, 0.005]));
    k.add(box(), C.windowBlue, xf(0.018, 0.018, f - 0.002, [0.028, 0.017, 0.005]), 'glass');
    for (const fy of [0.052, 0.082]) {
      for (const wx of [-0.03, 0, 0.03]) {
        k.add(box(), '#f3e6c8', xf(wx, fy, f + 0.001, [0.0165, 0.0195, 0.003]));
        k.add(box(), C.windowBlue, xf(wx, fy, f + 0.002, [0.0125, 0.0155, 0.004]), 'glass');
      }
      for (const e of [-1, 1]) for (const wz of [-0.024, 0.024]) k.add(box(), C.windowBlue, xf(e * (w / 2 + 0.001), fy, wz, [0.004, 0.0155, 0.0125]), 'glass');
    }
    for (const by of [0.039, 0.069]) {
      k.add(box(), dark, xf(0, by, f + 0.009, [w * 0.97, 0.003, 0.018]));
      k.add(box(), new Color(wood).lerp(new Color('#d8a060'), 0.3), xf(0, by + 0.0065, f + 0.0175, [w * 0.97, 0.008, 0.002]));
      for (let q = 0; q < 8; q++) k.add(bead(), q % 3 ? '#e2342c' : '#ff8aa8', xf(-w * 0.42 + q * w * 0.12, by + 0.0115, f + 0.019, [0.0052, 0.0036, 0.0036]));
    }
    k.add(box(), C.windowBlue, xf(0, h + 0.011, f + 0.001, [0.014, 0.012, 0.004]), 'glass');
    const a = Math.atan2(rise, w / 2), l = (w / 2 + 0.018) / Math.cos(a);
    for (const e of [-1, 1]) {
      const on = (dy: number) => xf(e * (w / 4 + 0.009), h + rise / 2 - 0.009 * Math.tan(a) + dy, 0.006, 1, [0, 0, -e * a]);
      k.add(block(l, 0.005, d + 0.042, 0.001), '#4a3426', on(0.003));
      if (snow) k.add(block(l * 0.97, 0.013, d + 0.036, 0.005), '#f8fbff', on(0.0115));
    }
    k.textured(TEX.rock, () => k.add(box(), '#a59c90', xf(w * 0.2, h + rise * 0.8, -d * 0.2, [0.014, 0.05, 0.014])));
    k.add(box(), snow ? '#f8fbff' : '#6b6560', xf(w * 0.2, h + rise * 0.8 + 0.027, -d * 0.2, [0.019, 0.005, 0.019]));
  }));
  return v(x + w * 0.2 * s, TOP + (h + rise * 0.8 + 0.03) * s, z - d * 0.2 * s);
}

/** St. Mauritius: white walls, a square tower and a slim copper-green spire. */
function church(k: Kit, x: number, z: number) {
  k.footprint('structure', () => k.group(xf(x, TOP, z, 1, [0, 0.25, 0]), () => {
    k.add(block(0.13, 0.075, 0.075, 0.003), '#f7f2e6', xf(0.045, 0.0375, -0.01));
    k.add(prism(), '#6a5f5c', xf(0.045, 0.075, -0.01, [0.088, 0.055, 0.136], [0, Math.PI / 2, 0]));
    k.add(prism(), '#f8fbff', xf(0.045, 0.081, -0.01, [0.082, 0.054, 0.13], [0, Math.PI / 2, 0]));
    for (let i = 0; i < 4; i++) k.add(box(), C.windowBlue, xf(0.01 + i * 0.027, 0.042, 0.028, [0.009, 0.036, 0.003]), 'glass');
    k.add(block(0.044, 0.17, 0.044, 0.002), '#f7f2e6', xf(-0.045, 0.085, 0));
    for (const y of [0.1, 0.17]) k.add(box(), '#cfc4ae', xf(-0.045, y, 0, [0.048, 0.005, 0.048]));
    for (const ry of [0, Math.PI / 2, -Math.PI / 2]) k.group(xf(-0.045, 0, 0, 1, [0, ry, 0]), () => {
      k.add(box(), '#3a2c28', xf(0, 0.152, 0.0225, [0.016, 0.022, 0.002]));
      k.add(cyl(1, 1, 16), '#26324a', xf(0, 0.122, 0.0228, [0.0125, 0.002, 0.0125], [Math.PI / 2, 0, 0]));
      k.add(box(), '#ffd76a', xf(0, 0.1265, 0.0245, [0.0018, 0.009, 0.001]), 'glass');
      k.add(box(), '#ffd76a', xf(0.003, 0.122, 0.0245, [0.007, 0.0018, 0.001]), 'glass');
    });
    k.add(cone(4), '#7a4a3a', xf(-0.045, 0.172, 0, [0.036, 0.13, 0.036], [0, Math.PI / 4, 0]));
    k.add(bead(), '#e8b83a', xf(-0.045, 0.303, 0, 0.0045));
    k.add(box(), '#e8b83a', xf(-0.045, 0.316, 0, [0.0018, 0.022, 0.0018]));
    k.add(box(), '#e8b83a', xf(-0.045, 0.319, 0, [0.01, 0.0018, 0.0018]));
  }));
}
