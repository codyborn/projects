import { CanvasTexture, Color, SRGBColorSpace, Vector2 } from 'three';
import { C, Kit, TEX, TOP, bead, bench, blobOutline, block, bob, box, bus, car, cone, crowd, cyl, flag, hash, leafy, mover, pond, puck, rowboat, scaleOutline, shoreDistance, slab, stall, towerBlock, v, xf, type Paint } from '../kit';
import { legacyUrl } from '../../config';

/** Uniswap pink, sampled from the flag in the 2D art. */
const UNISWAP_PINK = [253, 22, 127];

/**
 * The Uniswap flag, cropped straight from the 2D art. The crop's corners
 * catch the transparent sky (black on a cloth) and the green tower below, so
 * anything that isn't the flag is painted Uniswap pink.
 */
function uniswapFlag() {
  const canvas = document.createElement('canvas');
  // Flag bounds in the 430×430 source image.
  canvas.width = 78;
  canvas.height = 76;
  // Plain pink until the art loads.
  const ctx = canvas.getContext('2d', { willReadFrequently: true })!;
  ctx.fillStyle = `rgb(${UNISWAP_PINK.join(',')})`;
  ctx.fillRect(0, 0, canvas.width, canvas.height);
  const tex = new CanvasTexture(canvas);
  tex.colorSpace = SRGBColorSpace;
  const img = new Image();
  img.onload = () => {
    ctx.drawImage(img, 241, 46, 78, 76, 0, 0, 78, 76);
    const data = ctx.getImageData(0, 0, 78, 76);
    const d = data.data;
    for (let i = 0; i < d.length; i += 4) {
      const [r, g, a] = [d[i], d[i + 1], d[i + 3]];
      // Sky shows through as transparent; the tower and its shading as anything not red-led.
      if (a < 200 || r < 150 || g > r) [d[i], d[i + 1], d[i + 2], d[i + 3]] = [...UNISWAP_PINK, 255];
    }
    ctx.putImageData(data, 0, 0);
    tex.needsUpdate = true;
  };
  img.src = legacyUrl('./images/NY.png');
  return tex;
}

/** Block spacing east-west and north-south; the streets are what's left between. */
const PX = 0.165, PZ = 0.15;

/**
 * Manhattan: a grid of blocks climbing to midtown, the office flying the
 * unicorn over all of it, the park in front, yellow cabs in the avenues, and
 * Liberty out in the harbor.
 */
export function ny(k: Kit) {
  // Asphalt on top, concrete sea walls below.
  puck(k, { radius: 0.84, wobble: 0.03, stretch: [0.98, 1.02], top: '#bdb9ae', side: '#8e9196', sideDark: '#6c6f75', paved: true });
  k.detail = false;
  const shore = k.shore!;
  // The esplanade round the edge.
  k.add(slab(scaleOutline(shore, 0.885), TOP - 0.02, TOP + 0.0012, 0.0005), '#575b62');
  for (let i = 0; i < 44; i++) {
    const p = shore[Math.floor((i / 44) * shore.length)];
    if (i % 2) leafy(k, p.x * 0.915, TOP + 0.003, p.y * 0.915, 0.07 + hash(i, 1) * 0.02, i);
    else if (i % 4 === 0) bench(k, p.x * 0.925, TOP + 0.004, p.y * 0.925, Math.atan2(p.x, p.y));
  }

  // --- The office, with the flag
  const base = TOP + 0.007;
  const lot = (x: number, z: number, w: number, d: number, paint: Paint = '#c9c5bb') => k.add(block(w, 0.012, d, 0.002), paint, xf(x, TOP + 0.002, z));
  const oz = -PZ * 1.5;
  const roof = towerBlock(k, 0, base, oz, { w: 0.15, d: 0.13, h: 0.62, skin: 'curtain', wall: '#ffd9ea', glass: '#7fb2d6', tiers: [[0.17, 0.82], [0.1, 0.62]], top: 'none' });
  for (const [y, w, d] of [[0.62, 0.156, 0.136], [0.79, 0.129, 0.112], [0.89, 0.099, 0.087]]) k.add(box(), '#fd167f', xf(0, base + y + 0.004, oz, [w, 0.008, d]));
  flag(k, -0.02, roof, oz, { poleHeight: 0.34, width: 0.28, height: 0.2, texture: uniswapFlag(), pole: C.ochre });

  // --- Its neighbours
  empire(k, -PX * 2, base, -PZ * 1.5);
  chrysler(k, PX * 2, base, -PZ * 1.5);
  slender(k, PX, base, -PZ * 2.5);
  freedom(k, -PX, base, -PZ * 3.5);

  // --- The rest of the grid, stepping down to the water
  const taken = (c: number, r: number) => (Math.abs(c) <= 1 && r >= 0.5 && r <= 2.5) || (r === -1.5 && (c === 0 || Math.abs(c) === 2)) || (c === 1 && r === -2.5) || (c === -1 && r === -3.5);
  const walls = ['#d9c9ae', '#b8674c', '#e6e2d8', '#9a5a44', '#c9b08c', '#8f9aa6', '#efe8da', '#a87458'];
  for (let c = -5; c <= 5; c++) for (let r = -5.5; r <= 5.5; r++) {
    const x = c * PX, z = r * PZ, i = (c + 7) * 13 + Math.round(r + 5.5);
    const d = shoreDistance(shore, x, z);
    if (d < 0.125) continue;
    lot(x, z, PX - 0.045, PZ - 0.04);
    if (taken(c, r)) continue;
    const mid = Math.hypot(x, (z + 0.2) * 1.1), n = hash(i, 3);
    const h = Math.max(0.11, 0.6 - mid * 0.72) * (0.75 + n * 0.5) * (z > 0.1 ? 0.62 : 1);
    if (h < 0.15) {
      // Brownstones, two to a lot, stoops to the street.
      for (const s of [-1, 1]) {
        const bh = 0.1 + hash(i, s + 4) * 0.025, wall = walls[(i * 3 + s + 1) % 8];
        pierTower(k, x + s * 0.029, base, z, 0.054, 0.09, [[bh, 1]], wall, '#4f7fa4', 2);
        k.add(box(), new Color(wall).multiplyScalar(0.7), xf(x + s * 0.029, base + bh + 0.004, z + 0.045, [0.058, 0.009, 0.009]));
        k.add(box(), ['#2f5f4a', '#7a2430', '#26384a'][i % 3], xf(x + s * 0.029 + 0.013, base + 0.022, z + 0.0465, [0.013, 0.026, 0.003]));
        for (let q = 0; q < 3; q++) k.add(box(), '#b9ab98', xf(x + s * 0.029 + 0.013, base + 0.0025 + q * 0.004, z + 0.058 - q * 0.004, [0.014, 0.005, 0.012]));
      }
      if (n > 0.5) tank(k, x + 0.03, base + 0.125, z - 0.015);
      continue;
    }
    const glassy = n > 0.72;
    const w = 0.09 + hash(i, 5) * 0.02, d2 = 0.082 + hash(i, 6) * 0.02;
    const tiers: [number, number][] = [[h * 0.72, 1]];
    if (h > 0.24) tiers.push([h * 0.2, 0.78]);
    if (h > 0.38) tiers.push([h * 0.14, 0.55]);
    const top = pierTower(k, x, base, z, w, d2, tiers, glassy ? '#eef3f6' : walls[i % 8], glassy ? ['#6fb0cc', '#5a8fb8'][i % 2] : '#4f7fa4', glassy ? 5 : 4, glassy ? 0.12 : 0.42);
    if (i % 2) tank(k, x + 0.012, top, z - 0.008);
    else k.add(block(0.032, 0.018, 0.026, 0.002), '#b8bcc0', xf(x - 0.008, top + 0.009, z));
  }

  // --- The park: lawn, the lake with rowing boats, trees round the edge
  const px = 0, pz = PZ * 1.5, pw = PX * 3 - 0.045, pd = PZ * 3 - 0.04;
  k.textured(TEX.ground, () => k.add(block(pw, 0.016, pd, 0.004), '#83c653', xf(px, TOP + 0.005, pz)));
  const y = TOP + 0.013;
  const lake = scaleOutline(blobOutline(k.rand, 0.1, 0.12, 30, [1.05, 0.72]), 1, px + 0.06, pz + 0.02);
  pond(k, lake, y, '#4fb3d4', { paint: '#d9cba8', width: 0.1 });
  const boat = Kit.model((m) => { rowboat(m, '#3f8f6a'); crowd(m, 0.012, [[-0.01, 0, 0, '#e2345f']], 0.9); });
  bob(k, boat, px + 0.03, y + 0.012, pz + 0.03, { ry: 0.5, amp: 0.001, roll: 0.03, s: 0.6 });
  bob(k, boat, px + 0.1, y + 0.012, pz + 0.01, { ry: 2.4, amp: 0.001, roll: 0.03, s: 0.6 });
  for (let i = 0; i < 90; i++) {
    const x = px + (hash(i, 21) - 0.5) * (pw - 0.04), z = pz + (hash(i, 22) - 0.5) * (pd - 0.04);
    const edge = Math.min(pw / 2 - Math.abs(x - px), pd / 2 - Math.abs(z - pz));
    if (edge > 0.05 + hash(i, 23) * 0.05 || Math.hypot((x - px - 0.06) / 1.4, z - pz - 0.02) < 0.105) continue;
    leafy(k, x, y, z, 0.075 + hash(i, 24) * 0.03, i, i % 6 === 0 ? ['#e8963a', '#f0b04a', '#d9762e'] : undefined);
  }
  crowd(k, y, [[-0.12, pz + 0.05, 0, '#e2345f'], [-0.1, pz + 0.055, 3, '#2b78c4'], [-0.14, pz - 0.05, 1, '#ffd23f'], [-0.09, pz - 0.07, 2, '#ffffff'], [-0.05, pz + 0.12, 1, '#3cc9b7'], [0.0, pz - 0.1, 0, '#f47a2c'], [0.09, pz + 0.125, 2, '#ffffff']], 1.1);
  for (const [x, z, c] of [[-0.13, pz + 0.07, '#e2345f'], [-0.12, pz - 0.035, '#fff1c0']] as const) k.add(box(), c, xf(x, y + 0.002, z, [0.035, 0.003, 0.025], [0, x * 9, 0]));
  // Hot-dog carts at the park gates, under blue and yellow umbrellas.
  for (const [x, z] of [[-0.03, pz + pd / 2 + 0.012], [PX + 0.02, -PZ * 0.5 + 0.055]]) {
    k.add(block(0.03, 0.018, 0.018, 0.002), '#d5dade', xf(x, base + 0.014, z));
    k.add(cone(8), '#ffd23f', xf(x, base + 0.045, z, [0.024, 0.012, 0.024]));
    k.add(cyl(1, 1, 4), '#8e959b', xf(x, base + 0.034, z, [0.0014, 0.03, 0.0014]));
  }
  stall(k, -0.13, base, pz + pd / 2 + 0.002, '#2b78c4', { s: 0.75, goods: ['#e8b83a', '#d98a3c'] });

  // --- Streets: dashes, crossings, and the cabs
  for (let c = -4; c <= 4; c++) for (let i = 0; i < 26; i++) {
    const x = (c + 0.5) * PX, z = -0.8 + i * 0.064;
    if (shoreDistance(shore, x, z) < 0.09 || (Math.abs(c + 0.5) < 1.2 && z > 0.02 && z < PZ * 3 - 0.02)) continue;
    k.add(box(), '#f0e6c4', xf(x, TOP + 0.0015, z, [0.0028, 0.003, 0.026]));
  }
  for (let r = -4; r <= 4; r++) for (let c = -4; c <= 4; c++) {
    const z = r * PZ, x = (c + 0.5) * PX;
    if (shoreDistance(shore, x, z) < 0.12 || (Math.abs(c + 0.5) < 1.2 && r > 0 && r < 3)) continue;
    for (let q = 0; q < 4; q++) k.add(box(), '#f4f2ec', xf(x - 0.015 + q * 0.01, TOP + 0.0016, z + 0.026, [0.0055, 0.003, 0.012]));
  }
  const avenue = (c: number, z0: number, z1: number, o: number) => [v((c + 0.5) * PX + o, TOP + 0.003, z0), v((c + 0.5) * PX + o, TOP + 0.003, z1)];
  const cab = Kit.model((m) => m.group(xf(0, 0, 0, 0.62), () => car(m, '#ffc91f', { kind: 'taxi' })), 'ny-cab');
  const dark = Kit.model((m) => m.group(xf(0, 0, 0, 0.62), () => car(m, '#26303a')), 'ny-car');
  mover(k, cab, avenue(1, -0.55, 0.6, 0.01), { speed: 0.09 });
  mover(k, cab, avenue(-2, 0.6, -0.55, -0.01), { speed: 0.075 });
  mover(k, dark, avenue(2, -0.45, 0.45, -0.01), { speed: 0.06 });
  mover(k, Kit.model((m) => m.group(xf(0, 0, 0, 0.6), () => bus(m, '#3f7fc0'))), [v(-0.6, TOP + 0.003, PZ * 3 + 0.008), v(0.6, TOP + 0.003, PZ * 3 + 0.008)], { speed: 0.06 });
  mover(k, cab, [v(0.62, TOP + 0.003, -0.008), v(-0.62, TOP + 0.003, -0.008)], { speed: 0.08 });
  for (const [c, z, o] of [[-1, -0.3, 0.01], [0, -0.42, -0.01], [0, -0.12, 0.01], [-3, 0.2, 0.01], [2, 0.34, 0.01], [-2, -0.02, 0.01], [1, 0.5, -0.01]]) k.group(xf((c + 0.5) * PX + o, TOP + 0.003, z, 0.62, [0, Math.PI / 2, 0]), () => car(k, '#ffc91f', { kind: 'taxi' }));

  liberty(k, 0.93, 0.78);
  // The Staten Island ferry.
  const ferry = Kit.model((m) => m.group(xf(0, 0.012, 0), () => {
    m.add(slab([[0.12, 0], [0.09, 0.034], [-0.09, 0.034], [-0.12, 0], [-0.09, -0.034], [0.09, -0.034]].map(([a, b]) => new Vector2(a, b)), -0.02, 0.028, 0.003, 0.12), '#f08a24');
    m.add(block(0.18, 0.026, 0.058, 0.003), '#f08a24', xf(0, 0.041, 0));
    m.add(block(0.15, 0.02, 0.05, 0.003), '#f59b3a', xf(0, 0.064, 0));
    for (const [y, w, d] of [[0.043, 0.165, 0.0595], [0.066, 0.135, 0.0515]]) m.add(box(), '#cfe6f2', xf(0, y, 0, [w, 0.009, d]), 'glass');
    for (const s of [-1, 1]) m.add(block(0.02, 0.016, 0.03, 0.002), '#fff4e2', xf(s * 0.06, 0.082, 0));
    m.add(cyl(1, 1, 8), '#26303a', xf(0, 0.088, 0, [0.009, 0.03, 0.009]));
  }));
  bob(k, ferry, -0.86, 0, 0.82, { ry: 0.5, amp: 0.003, roll: 0.015, sea: true });
}

/**
 * A masonry tower: a lit glass core behind piers that run through it and a
 * floor band at every storey. Far lighter than drawing each window.
 */
function pierTower(k: Kit, x: number, y: number, z: number, w0: number, d0: number, tiers: [number, number][], wall: Paint, glass: Paint, cols: number, solid = 0.42) {
  let top = y;
  k.footprint('structure', () => {
    for (const [h, f] of tiers) {
      const w = w0 * f, d = d0 * f, floors = Math.max(2, Math.round(h / 0.033)), fh = h / floors, cw = w / cols;
      k.add(box(), glass, xf(x, top + h / 2, z, [w - 0.003, h, d - 0.003]), 'glass');
      for (let i = 1; i < cols; i++) k.add(box(), wall, xf(x - w / 2 + i * cw, top + h / 2, z, [cw * solid, h, d]));
      const n = Math.max(2, Math.round(d / cw)), dw = d / n;
      for (let i = 1; i < n; i++) k.add(box(), wall, xf(x, top + h / 2, z - d / 2 + i * dw, [w, h, dw * solid]));
      const cx = Math.max(0.005, cw * solid * 0.6), cz = Math.max(0.005, dw * solid * 0.6);
      for (const a of [-1, 1]) for (const b of [-1, 1]) k.add(box(), wall, xf(x + a * (w / 2 - cx / 2), top + h / 2, z + b * (d / 2 - cz / 2), [cx, h, cz]));
      for (let i = 0; i <= floors; i++) k.add(box(), wall, xf(x, top + i * fh, z, [w + 0.0006, fh * (solid > 0.3 ? 0.42 : 0.14), d + 0.0006]));
      top += h;
      k.add(box(), new Color(wall).multiplyScalar(0.92), xf(x, top + 0.004, z, [w + 0.005, 0.009, d + 0.005]));
    }
  });
  return top + 0.008;
}

/** A rooftop water tank. */
function tank(k: Kit, x: number, y: number, z: number) {
  k.add(cyl(1, 1, 8), '#8a5f40', xf(x, y + 0.02, z, [0.0095, 0.018, 0.0095]));
  k.add(cone(8), '#5a4030', xf(x, y + 0.029, z, [0.011, 0.009, 0.011]));
  for (const s of [-1, 1]) k.add(box(), '#5a4636', xf(x + s * 0.006, y + 0.005, z, [0.002, 0.013, 0.01]));
}

function empire(k: Kit, x: number, y: number, z: number) {
  const top = towerBlock(k, x, y, z, { w: 0.12, d: 0.105, h: 0.14, wall: '#d8cdb8', glass: '#5f86a4', tiers: [[0.44, 0.72], [0.06, 0.56], [0.035, 0.42]], top: 'none' });
  k.add(cyl(0.8, 1, 10), '#c9d2d8', xf(x, top + 0.022, z, [0.0155, 0.044, 0.0155]));
  k.add(cyl(1, 1, 10), '#ffe6b0', xf(x, top + 0.046, z, [0.0135, 0.007, 0.0135]), 'glass');
  k.add(cone(8), '#c9d2d8', xf(x, top + 0.05, z, [0.012, 0.022, 0.012]));
  k.add(cyl(0.4, 1, 5), '#aab4bc', xf(x, top + 0.11, z, [0.003, 0.09, 0.003]));
}

/** The Chrysler's crown: shrinking steel arches with lit triangles, then the needle. */
function chrysler(k: Kit, x: number, y: number, z: number) {
  const top = towerBlock(k, x, y, z, { w: 0.11, d: 0.1, h: 0.12, wall: '#e4ddcf', glass: '#53687a', tiers: [[0.4, 0.68]], top: 'none' });
  const steel = '#cfd8de';
  for (let i = 0; i < 5; i++) {
    const r = 0.035 - i * 0.0062, h = top + i * 0.021;
    k.add(block(r * 2, 0.02, r * 2, 0.002), steel, xf(x, h + 0.008, z));
    for (const ry of [0, Math.PI / 2]) k.add(cyl(1, 1, 14), steel, xf(x, h + 0.016, z, [r, r * 2.02, r], [Math.PI / 2, ry, 0]));
    for (let f = 0; f < 4; f++) k.group(xf(x, h + 0.02, z, 1, [0, (f * Math.PI) / 2, 0]), () => {
      for (let q = -1; q <= 1; q++) k.add(cone(3), '#ffe6a8', xf(q * r * 0.5, 0.002 - Math.abs(q) * 0.004, r * 1.02, [r * 0.17, 0.012, 0.002]), 'glass');
    });
  }
  k.add(cone(8), steel, xf(x, top + 0.115, z, [0.01, 0.15, 0.01]));
}

/** One of the pencil towers south of the park. */
function slender(k: Kit, x: number, y: number, z: number) {
  const top = towerBlock(k, x, y, z, { w: 0.056, d: 0.054, h: 0.72, wall: '#f4f4f0', glass: '#6d8ca6', top: 'none' });
  k.add(box(), '#dfe3e4', xf(x, top + 0.004, z, [0.05, 0.008, 0.048]));
}

/** One World Trade: a square base twisting into a turned square roof. */
function freedom(k: Kit, x: number, y: number, z: number) {
  k.footprint('structure', () => {
    k.add(block(0.09, 0.07, 0.09, 0.002), '#c5d4dc', xf(x, y + 0.035, z));
    // An antiprism of glass: eight tall triangles.
    k.add(cyl(0.7072, 1, 4), '#79b4d2', xf(x, y + 0.07 + 0.24, z, [0.0636, 0.48, 0.0636], [0, Math.PI / 4, 0]), 'glass');
    k.add(cyl(1, 0.72, 4), '#9ccbe2', xf(x, y + 0.07 + 0.24, z, [0.045, 0.48, 0.045]), 'glass');
    k.add(cyl(1, 1, 12), '#dfe8ec', xf(x, y + 0.56, z, [0.028, 0.012, 0.028]));
    k.add(cyl(0.3, 1, 6), '#c5ced4', xf(x, y + 0.65, z, [0.0045, 0.17, 0.0045]));
    k.add(bead(), '#ffffff', xf(x, y + 0.74, z, 0.004), 'glass');
  });
}

/** Liberty on her star-shaped island. */
function liberty(k: Kit, x: number, z: number) {
  const g = '#7fc0a4';
  k.add(cyl(1, 0.9, 20), '#8e9196', xf(x, -0.03, z, [0.15, 0.2, 0.13]));
  k.textured(TEX.ground, () => k.add(cyl(1, 1, 20), '#83c653', xf(x, 0.072, z, [0.146, 0.012, 0.126])));
  k.add(cone(5), '#cdbf9f', xf(x, 0.07, z, [0.001, 0.001, 0.001]));
  for (const r of [0, Math.PI / 4]) k.add(block(0.11, 0.024, 0.11, 0.002), '#cdbf9f', xf(x, 0.085, z, 1, [0, r, 0]));
  k.add(cyl(0.72, 1, 4), '#e0d3b4', xf(x, 0.128, z, [0.04, 0.07, 0.04], [0, Math.PI / 4, 0]));
  k.add(block(0.05, 0.007, 0.05, 0.002), '#efe5cb', xf(x, 0.165, z));
  k.add(cyl(0.55, 1, 10), g, xf(x, 0.212, z, [0.021, 0.09, 0.018]));
  for (let i = 0; i < 7; i++) k.add(cyl(0.5, 1, 4), '#6cae92', xf(x + Math.cos(i * 0.9) * 0.0155, 0.2, z + Math.sin(i * 0.9) * 0.0135, [0.0032, 0.066, 0.0032]));
  k.add(bead(), g, xf(x, 0.256, z, [0.0145, 0.012, 0.0105]));
  k.add(bead(), g, xf(x, 0.275, z, [0.0078, 0.0095, 0.0078]));
  for (let i = 0; i < 7; i++) k.add(cone(4), g, xf(x + (i - 3) * 0.0028, 0.282, z, [0.0013, 0.015, 0.0013], [0, 0, -(i - 3) * 0.34]));
  k.add(cyl(1, 1, 6), g, xf(x - 0.0165, 0.282, z, [0.0042, 0.046, 0.0042], [0, 0, 0.18]));
  k.add(cyl(1, 0.6, 8), '#d8b24a', xf(x - 0.021, 0.308, z, [0.0062, 0.007, 0.0062]));
  k.add(cone(6), '#ffcf5a', xf(x - 0.021, 0.311, z, [0.0055, 0.015, 0.0055]), 'glass');
  k.add(box(), '#6cae92', xf(x + 0.0165, 0.247, z + 0.006, [0.011, 0.02, 0.004], [0, 0, -0.2]));
  for (let i = 0; i < 9; i++) leafy(k, x + Math.cos(i * 0.7) * 0.118, 0.076, z + Math.sin(i * 0.7) * 0.1, 0.045, i);
}
