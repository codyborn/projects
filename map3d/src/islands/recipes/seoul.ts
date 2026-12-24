import { Vector2 as V2 } from 'three';
import { C, Kit, TEX, TOP, along, archBridge, bead, block, box, cableCar, cone, crowd, cyl, hash, kenney, lamp, massif, mover, path, puck, river, slab, step, stringLights, sweptRoof, v, xf } from '../kit';

/**
 * Seoul: the palace below, wooded Namsan with its tower and cable car behind,
 * glass on one side, hanok lanes on the other, the stream and a night market
 * in front. Cherry blossom everywhere.
 */
export function seoul(k: Kit) {
  puck(k, { radius: 0.97, top: '#8cc152' });
  const at = (x: number, z: number, y = 0) => v(x, TOP + y, z);

  // --- Namsan
  const height = massif(k, {
    ridges: [[[-0.62, -0.5, 0.14], [-0.36, -0.56, 0.3], [-0.08, -0.52, 0.46], [0.08, -0.5, 0.44], [0.3, -0.52, 0.2]]],
    bounds: [-0.92, 0.7, -0.92, 0.02], slope: 1.15, foot: 0.2, grass: 2, rough: [0.06, 0.03],
    grassPaint: ['#5f9f3c', '#6cab43', '#78b64b'],
  });
  const tx = 0.0, tz = -0.5, ty = TOP + height(tx, tz) - 0.02;
  k.footprint('structure', () => {
    k.add(cyl(1, 1, 24), '#d9d4c8', xf(tx, ty + 0.012, tz, [0.095, 0.03, 0.095]));
    k.add(cyl(0.8, 1, 20), '#eceef0', xf(tx, ty + 0.05, tz, [0.05, 0.05, 0.05]));
    k.add(cyl(0.62, 1, 18), '#f6f7f8', xf(tx, ty + 0.24, tz, [0.026, 0.36, 0.026]));
    k.add(cyl(1, 0.45, 24), '#e4e8ec', xf(tx, ty + 0.42, tz, [0.062, 0.03, 0.062]));
    k.add(cyl(1, 1, 24), C.glassBlue, xf(tx, ty + 0.447, tz, [0.061, 0.024, 0.061]), 'glass');
    k.add(cyl(0.9, 1, 24), '#f6f7f8', xf(tx, ty + 0.466, tz, [0.066, 0.014, 0.066]));
    k.add(cyl(1, 1, 24), C.glassBlue, xf(tx, ty + 0.484, tz, [0.044, 0.022, 0.044]), 'glass');
    k.add(cyl(0.7, 1, 20), '#e4e8ec', xf(tx, ty + 0.502, tz, [0.046, 0.014, 0.046]));
    for (let i = 0; i < 6; i++) k.add(cyl(1, 1, 8), i % 2 ? '#ffffff' : '#e0412f', xf(tx, ty + 0.525 + i * 0.034, tz, [0.0095 - i * 0.0012, 0.034, 0.0095 - i * 0.0012]));
    k.add(cone(6), '#e0412f', xf(tx, ty + 0.71, tz, [0.0025, 0.04, 0.0025]));
  });
  // Love locks along the terrace rail.
  for (let i = 0; i < 26; i++) {
    const a = (i / 26) * Math.PI * 2;
    k.add(box(), ['#e2345f', '#ffd23f', '#3cc9b7', '#8a4fc0'][i % 4], xf(tx + Math.cos(a) * 0.092, ty + 0.034, tz + Math.sin(a) * 0.092, [0.007, 0.014, 0.007], [0, -a, 0]));
  }
  // Lower station, and the two cables up to the terrace.
  k.footprint('structure', () => {
    k.add(block(0.09, 0.07, 0.075, 0.003), '#e9e4da', xf(-0.6, TOP + 0.035, -0.13, 1, [0, 0.55, 0]));
    k.add(block(0.105, 0.008, 0.09, 0.002), '#e0412f', xf(-0.6, TOP + 0.074, -0.13, 1, [0, 0.55, 0]));
    k.add(box(), C.windowBlue, xf(-0.575, TOP + 0.04, -0.1, [0.06, 0.026, 0.02], [0, 0.55, 0]), 'glass');
  });
  for (const s of [-0.006, 0.006]) for (let i = 0; i < 10; i++) {
    const on = (t: number) => v(-0.58, TOP + 0.13, -0.12 + s).lerp(v(-0.08, ty + 0.07, -0.46 + s), t).add(v(0, -Math.sin(Math.PI * t) * 0.03, 0));
    k.add(cyl(1, 1, 4), '#3f444c', along(on(i / 10), on((i + 1) / 10), 0.0022));
  }
  k.add(cyl(0.7, 1, 6), '#8b9097', xf(-0.58, TOP + 0.1, -0.12, [0.005, 0.09, 0.005]));
  cableCar(k, v(-0.58, TOP + 0.13, -0.12), v(-0.08, ty + 0.07, -0.46), 0.03, '#e0412f', 0.05);
  const forest = ['nature/tree_default.glb', 'nature/tree_oak.glb', 'nature/tree_fat.glb', 'nature/tree_detailed.glb'] as const;
  for (let i = 0; i < 420; i++) {
    const x = -0.85 + hash(i, 1) * 1.45, z = -0.8 + hash(i, 2) * 0.68, h = height(x, z);
    if (h < 0.05 || Math.hypot(x - tx, z - tz) < 0.115) continue;
    const s = 0.08 + hash(i, 3) * 0.045;
    if (hash(i, 7) > 0.8) petalTree(k, x, TOP + h - 0.008, z, s);
    else kenney(k, forest[i % 4], x, TOP + h - 0.008, z, s, i, { footprint: false });
  }

  k.add(slab([[0.36, -0.08], [0.36, -0.68], [0.6, -0.7], [0.76, -0.52], [0.87, -0.2], [0.87, 0.04], [0.68, 0.06]].map(([a, b]) => new V2(a, b)), TOP - 0.01, TOP + 0.007, 0.003), '#c9c6bd');
  for (const [x, z] of [[0.53, -0.1], [0.68, -0.1], [0.36, -0.22], [0.54, -0.52], [0.84, -0.12]]) for (let i = 0; i < 2; i++) kenney(k, 'nature/tree_default.glb', x + i * 0.03, TOP, z + i * 0.035, 0.09, i, { footprint: false });
  // --- Glass: the Lotte tower tapering over Gangnam's blocks
  k.footprint('structure', () => {
    const lx = 0.62, lz = -0.42, H = 0.98;
    for (let i = 0; i < 26; i++) {
      const t = i / 26, r = 0.078 * (1 - Math.pow(t, 2.2) * 0.62);
      k.add(cyl(0.99, 1, 18), i % 2 ? '#8fc4e0' : '#7ab4d6', xf(lx, TOP + H * (t + 0.5 / 26), lz, [r, H / 26 - 0.003, r]), 'glass');
      k.add(cyl(1, 1, 18), '#e9f2f7', xf(lx, TOP + H * t, lz, [r + 0.0012, 0.0085, r + 0.0012]));
    }
    for (const s of [-1, 1]) k.add(cone(4), '#dbe9f1', xf(lx + s * 0.018, TOP + H - 0.01, lz, [0.014, 0.1, 0.024]));
  });
  for (const [x, z, w, h, c, g] of [
    [0.78, -0.22, 0.11, 0.42, '#d7dde2', '#4f8fb8'], [0.45, -0.34, 0.1, 0.5, '#56697c', '#8cc6e0'], [0.62, -0.2, 0.1, 0.34, '#e8dcc8', '#3f7fa8'],
    [0.76, -0.04, 0.1, 0.26, '#6a7a8c', '#9bd0e6'], [0.44, -0.6, 0.1, 0.4, '#dfe4e8', '#4f8fb8'], [0.47, -0.17, 0.09, 0.22, '#b7604a', '#3f6f94'],
  ] as const) tower(k, x, z, w, h, c, g);

  // --- Gyeongbokgung: Gwanghwamun gate, the stone court, the throne hall
  const px = -0.12, pz = 0.06;
  k.add(block(0.5, 0.01, 0.42, 0.003), '#d9d1bd', xf(px, TOP + 0.004, pz + 0.02));
  for (let i = 0; i < 7; i++) k.add(box(), '#c4bba5', xf(px, TOP + 0.0095, pz - 0.14 + i * 0.055, [0.48, 0.0015, 0.003]));
  k.add(box(), '#ece6d6', xf(px, TOP + 0.0105, pz + 0.07, [0.055, 0.002, 0.28]));
  k.footprint('structure', () => {
    step(k, rect(px, pz - 0.07, 0.36, 0.2), TOP, TOP + 0.03, '#ded6c4', '#b9b09c');
    step(k, rect(px, pz - 0.075, 0.31, 0.165), TOP + 0.03, TOP + 0.058, '#e6dfce', '#c4bba7');
    for (const [w, y] of [[0.36, 0.03], [0.31, 0.058]]) for (const s of [-1, 1]) for (let i = 0; i < 8; i++) if (Math.abs(i - 3.5) > 1) k.add(box(), '#f3eee0', xf(px - w / 2 + ((i + 0.5) * w) / 8, TOP + y + 0.007, pz - 0.072 + s * (w === 0.36 ? 0.095 : 0.078), [0.004, 0.015, 0.004]));
    for (let i = 0; i < 5; i++) k.add(box(), '#efe9da', xf(px, TOP + 0.052 - i * 0.012, pz + 0.018 + i * 0.013, [0.07, 0.012, 0.014]));
    hall(k, px, TOP + 0.058, pz - 0.078, 0.23, 0.115, 2);
  });
  // The court's cloisters and the gate, with its stone base and three arches.
  for (const s of [-1, 1]) k.footprint('structure', () => k.group(xf(px + s * 0.265, TOP + 0.008, pz + 0.02, 1, [0, Math.PI / 2, 0]), () => gallery(k, 0.36, 0.045)));
  k.footprint('structure', () => {
    const gz = pz + 0.235;
    k.textured(TEX.rock, () => k.add(block(0.24, 0.062, 0.07, 0.003), '#cbc1ab', xf(px, TOP + 0.031, gz)));
    for (const [x, w, h] of [[0, 0.034, 0.046], [-0.066, 0.026, 0.038], [0.066, 0.026, 0.038]]) {
      k.add(box(), '#3a2c28', xf(px + x, TOP + h * 0.36, gz, [w, h * 0.72, 0.073]));
      k.add(cyl(1, 1, 14), '#3a2c28', xf(px + x, TOP + h * 0.7, gz, [w / 2, 0.073, w / 2], [Math.PI / 2, 0, 0]));
    }
    k.add(box(), '#e6dfce', xf(px, TOP + 0.066, gz, [0.246, 0.009, 0.076]));
    hall(k, px, TOP + 0.066, gz, 0.17, 0.05, 2, 0.72);
    for (const s of [-1, 1]) k.group(xf(px + s * 0.196, TOP + 0.004, gz, 1), () => gallery(k, 0.15, 0.03));
  });
  // Guards in their red coats, and visitors in rented hanbok.
  crowd(k, TOP, [[px - 0.036, 0.36, 1.57, '#c4322a'], [px + 0.036, 0.36, 1.57, '#c4322a'], [px - 0.1, 0.36, 1.57, '#2b5fb4'], [px + 0.1, 0.36, 1.57, '#2b5fb4']], 1.15);
  for (const [x, z, a, b] of [[-0.17, 0.17, '#ff9ec4', '#fff3f8'], [-0.14, 0.18, '#7fc4e8', '#f3f8ff'], [-0.03, 0.13, '#b98cff', '#ffe39a'], [-0.05, 0.4, '#ffd23f', '#e2345f'], [-0.21, 0.42, '#3cc9b7', '#ff9ec4']] as const) {
    k.group(xf(x, TOP + 0.01, z, 1.25), () => {
      k.add(cone(10), a, xf(0, 0, 0, [0.0145, 0.034, 0.0145]));
      k.add(bead(), b, xf(0, 0.029, 0, [0.008, 0.008, 0.007]));
      k.add(bead(), '#f1c9a5', xf(0, 0.041, 0, 0.006));
      k.add(bead(), '#241a18', xf(0, 0.0435, -0.0015, [0.0066, 0.005, 0.0062]));
    });
  }

  // --- Bukchon's lanes: grey-tiled hanok stepping up the slope
  [[-0.78, 0.2, 0.25], [-0.62, 0.24, 0.15], [-0.8, 0.05, 0.35], [-0.64, 0.09, 0.2], [-0.77, -0.1, 0.4], [-0.62, -0.05, 0.25], [-0.68, 0.38, 0.15], [-0.52, 0.38, 0.05]].forEach(([x, z, ry], i) =>
    k.footprint('structure', () => k.group(xf(x, TOP + (z < 0 ? 0.03 : z < 0.15 ? 0.015 : 0), z, 1, [0, ry, 0]), () => {
      k.textured(TEX.rock, () => k.add(block(0.135, 0.03, 0.1, 0.002), '#b9ae9c', xf(0, 0.0, 0)));
      k.add(block(0.115, 0.036, 0.074, 0.002), '#f7f1e2', xf(0, 0.032, 0));
      for (let c = 0; c < 5; c++) k.add(box(), '#7a4626', xf(-0.056 + c * 0.028, 0.032, 0.0375, [0.004, 0.036, 0.004]));
      for (const c of [0, 1, 3]) k.add(box(), '#ffe9b8', xf(-0.042 + c * 0.028, 0.032, 0.0372, [0.019, 0.024, 0.002]), 'glass');
      k.add(box(), i % 2 ? '#2f6f5a' : '#8a3a26', xf(0.014, 0.03, 0.0375, [0.02, 0.032, 0.003]));
      tiled(k, 0.155, 0.112, 0.036, 0.05, 0.012, '#5a606a');
    })),
  );

  // --- Cheonggyecheon and the night market on its bank
  river(k, [at(-0.96, 0.56, 0.01), at(-0.5, 0.56, 0.01), at(-0.1, 0.55, 0.01), at(0.35, 0.5, 0.01), at(0.94, 0.3, 0.01)], 0.085, '#3fb2d8', 0.9, '#b9b2a4');
  for (const x of [-0.32, 0.1]) archBridge(k, at(x, 0.475, 0.012), at(x, 0.625, 0.012), 0.055, 0.02, '#cfc7b6');
  for (let i = 0; i < 7; i++) k.add(cyl(1, 1, 9), '#d5cdbc', xf(-0.62, TOP + 0.014, 0.51 + i * 0.016, [0.012, 0.012, 0.009]));
  const stall = (x: number, z: number, ry: number, c: string, d: string) =>
    k.footprint('structure', () => k.group(xf(x, TOP, z, 1.2, [0, ry, 0]), () => {
      k.add(block(0.09, 0.03, 0.035, 0.003), '#b07440', xf(0, 0.019, 0.004));
      k.add(box(), '#e9e4da', xf(0, 0.0355, 0.004, [0.094, 0.004, 0.04]));
      for (let i = 0; i < 6; i++) k.add(bead(), ['#e0412f', '#f47a2c', '#ffd23f', '#7cc04a'][(i + d.length) % 4], xf(-0.036 + i * 0.0145, 0.041, 0.006, [0.0062, 0.005, 0.009]));
      for (const s of [-1, 1]) for (const q of [-1, 1]) k.add(cyl(1, 1, 5), '#e4dfd4', xf(s * 0.044, 0.045, q * 0.022, [0.0018, 0.09, 0.0018]));
      for (let i = 0; i < 8; i++) k.add(box(), i % 2 ? '#fff8ec' : c, xf(-0.045 + i * 0.0129, 0.092, 0.006, [0.0129, 0.003, 0.068], [0.28, 0, 0]));
      for (const s of [-1, 0, 1]) k.add(bead(), '#ff5a3c', xf(s * 0.034, 0.073, 0.034, [0.007, 0.008, 0.007]), 'glass');
    }));
  const stalls: [number, number, number, string][] = [[-0.38, 0.76, 0.12, '#e0412f'], [-0.23, 0.79, 0.06, '#f0a02c'], [-0.08, 0.8, 0, '#3ca06a'], [0.07, 0.79, -0.06, '#e0412f'], [0.21, 0.76, -0.14, '#2f86b8'], [0.34, 0.71, -0.22, '#f0a02c']];
  stalls.forEach(([x, z, ry, c], i) => stall(x, z, ry, c, 'x'.repeat(i)));
  const eaters: [number, number, number, string][] = Array.from({ length: 14 }, (_, i) => [-0.4 + i * 0.056 + hash(i, 1) * 0.02, 0.86 - Math.abs(i - 6) * 0.009 + hash(i, 2) * 0.02, -1.4 + hash(i, 3) * 0.6, ['#2b78c4', '#ffffff', '#e2345f', '#4a4a55', '#ffd23f'][i % 5]]);
  crowd(k, TOP, eaters.filter(([x, z]) => Math.hypot(x, z) < 0.91), 1.15);
  const poles = [[-0.46, 0.69], [-0.16, 0.7], [0.14, 0.7], [0.42, 0.62]];
  for (const [x, z] of poles) k.add(cyl(1, 1, 5), '#4a4038', xf(x, TOP + 0.08, z, [0.003, 0.16, 0.003]));
  for (let i = 0; i < 3; i++) stringLights(k, at(poles[i][0], poles[i][1], 0.16), at(poles[i + 1][0], poles[i + 1][1], 0.16), { n: 11, colors: ['#ff6a4c', '#ffd86a'], size: 0.0085, sag: 0.03 });

  // --- An avenue on the glass side, with a bus and taxis
  path(k, [at(0.33, -0.02, 0.004), at(0.38, 0.14, 0.004), at(0.56, 0.2, 0.004), at(0.9, 0.12, 0.004)], 0.07, '#5b606a');
  path(k, [at(px, 0.47, 0.004), at(px, 0.36, 0.004)], 0.05, '#e0d8c4', { fit: false, verge: false });
  const bus = Kit.model((m) => {
    m.add(block(0.07, 0.03, 0.024, 0.004), '#2b6fc4', xf(0, 0.021, 0));
    m.add(box(), '#dff0f8', xf(0, 0.027, 0, [0.064, 0.011, 0.0245]), 'glass');
    for (const x of [-0.022, 0.022]) m.add(cyl(1, 1, 8), '#1c1c20', xf(x, 0.006, 0, [0.006, 0.025, 0.006], [Math.PI / 2, 0, 0]));
  });
  mover(k, bus, [at(0.4, 0.13, 0.006), at(0.56, 0.185, 0.006), at(0.8, 0.13, 0.006)], { speed: 0.05 });

  for (const [x, z, s] of [[-0.44, 0.2, 0.17], [-0.43, -0.02, 0.15], [0.2, 0.16, 0.17], [0.21, -0.04, 0.16], [0.24, 0.34, 0.18], [-0.5, 0.66, 0.16], [-0.62, 0.68, 0.18], [0.5, 0.58, 0.18], [0.62, 0.48, 0.16], [0.7, 0.34, 0.17], [0.42, 0.36, 0.15], [-0.86, 0.38, 0.15], [-0.36, 0.42, 0.14]]) petalTree(k, x, TOP, z, s);
  for (const [x, z] of [[-0.2, 0.45], [-0.04, 0.45], [0.3, 0.4], [-0.42, 0.62], [0.58, 0.3], [0.46, 0.1]]) lamp(k, x, TOP, z, 0.075);
}

const rect = (x: number, z: number, w: number, d: number) => [[-1, -1], [1, -1], [1, 1], [-1, 1]].map(([a, b]) => new V2(x + (a * w) / 2, z + (b * d) / 2));

/** A Korean tiled roof with its white-plastered ridge. */
function tiled(k: Kit, w: number, d: number, h: number, y: number, curl: number, paint: string) {
  k.add(sweptRoof(w, d, h, curl), paint, xf(0, y, 0));
  k.add(block(w - d * 0.9, 0.007, 0.007, 0.002), '#e8e4d8', xf(0, y + h, 0));
  for (const s of [-1, 1]) k.add(box(), '#3f444c', xf(s * (w - d * 0.92) * 0.5, y + h + 0.004, 0, [0.006, 0.013, 0.009]));
}

/** A palace hall: red columns, dancheong green beams, one or two swept roofs. */
function hall(k: Kit, x: number, y: number, z: number, w: number, d: number, tiers: number, s = 1) {
  k.group(xf(x, y, z), () => {
    let base = 0, tw = w, td = d;
    for (let i = 0; i < tiers; i++) {
      const h = (i ? 0.03 : 0.052) * s;
      k.add(block(tw * 0.92, h, td * 0.8, 0.002), '#8f3426', xf(0, base + h / 2, 0));
      const n = i ? 6 : 8;
      for (let c = 0; c < n; c++) for (const q of [-1, 1]) k.add(cyl(1, 1, 6), '#c23a28', xf(-tw / 2 + (c * tw) / (n - 1), base + h / 2, (q * td) / 2, [0.0036, h, 0.0036]));
      for (let c = 0; c < n - 1; c++) k.add(box(), '#ffdf9a', xf(-tw / 2 + ((c + 0.5) * tw) / (n - 1), base + h * 0.45, td * 0.4 + 0.001, [(tw / n) * 0.55, h * 0.55, 0.002]), 'glass');
      k.add(box(), '#2f8f78', xf(0, base + h, 0, [tw + 0.012, 0.007, td + 0.012]));
      k.add(box(), '#e07a3c', xf(0, base + h + 0.005, 0, [tw + 0.02, 0.004, td + 0.02]));
      k.group(xf(0, base + h + 0.006, 0), () => tiled(k, tw + 0.075 * s, td + 0.075 * s, (i === tiers - 1 ? 0.058 : 0.03) * s, 0, 0.02 * s, '#4d545f'));
      base += h + 0.024 * s;
      tw *= 0.8;
      td *= 0.74;
    }
  });
}

/** A long low tiled cloister. */
function gallery(k: Kit, w: number, d: number) {
  k.add(block(w, 0.028, d * 0.8, 0.002), '#a5402e', xf(0, 0.014, 0));
  for (let i = 0; i < w / 0.03; i++) for (const q of [-1, 1]) k.add(box(), '#f0e6cf', xf(-w / 2 + 0.015 + i * 0.03, 0.015, q * d * 0.4, [0.019, 0.017, 0.003]));
  k.add(box(), '#2f8f78', xf(0, 0.029, 0, [w + 0.004, 0.004, d * 0.9]));
  k.group(xf(0, 0.031, 0), () => tiled(k, w + 0.02, d + 0.02, 0.02, 0, 0.006, '#4d545f'));
}

/** An office block with glass bands, mullions and a roof plant. */
function tower(k: Kit, x: number, z: number, w: number, h: number, frame: string, glass: string) {
  k.footprint('structure', () => k.group(xf(x, TOP, z), () => {
    k.add(block(w, h, w, 0.004), glass, xf(0, h / 2, 0), 'glass');
    const floors = Math.round(h / 0.026);
    for (let i = 0; i <= floors; i++) k.add(box(), frame, xf(0, (i * h) / floors, 0, [w + 0.004, 0.0075, w + 0.004]));
    for (let i = 0; i < 5; i++) for (const s of [-1, 1]) {
      const o = -w / 2 + (i * w) / 4;
      k.add(box(), frame, xf(o, h / 2, (s * w) / 2, [0.005, h, 0.006]));
      k.add(box(), frame, xf((s * w) / 2, h / 2, o, [0.006, h, 0.005]));
    }
    k.add(block(w * 0.5, 0.022, w * 0.5, 0.003), '#aab2b9', xf(0, h + 0.012, 0));
  }));
}

/** A cherry in blossom, lighter than the kit's puffball. */
function petalTree(k: Kit, x: number, y: number, z: number, h: number) {
  k.add(cyl(0.6, 1, 5), '#6d4533', xf(x, y + h * 0.25, z, [h * 0.045, h * 0.5, h * 0.045]));
  const spin = hash(x * 40, z * 40) * 6;
  [[0, 0.68, 0, 0.3], [0.24, 0.56, 0.1, 0.22], [-0.23, 0.58, 0.06, 0.23], [0.04, 0.56, -0.24, 0.22], [-0.06, 0.55, 0.24, 0.2], [0.1, 0.84, 0.05, 0.18]].forEach(([a, b, c, r], i) =>
    k.add(bead(), ['#f7b6cf', '#fcd3e1', '#f3a2c1'][i % 3], xf(x + (a * Math.cos(spin) - c * Math.sin(spin)) * h, y + b * h, z + (a * Math.sin(spin) + c * Math.cos(spin)) * h, r * h)),
  );
}
