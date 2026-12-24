import { BufferAttribute, BufferGeometry } from 'three';
import {
  Kit, TEX, TOP, along, awayFrom, bead, coastAt, coastNormal, block, box, bus, car, cone, crowd, cyl, hash, junk, lamp, massif, mover, traffic, path, paving, poly, puck, river, road, scatter, shuttle, stall, stringLights, sweptRoof, tower, towerBlock, v, xf,
} from '../kit';

/**
 * Hong Kong: the Peak and its tram behind a wall of towers, trams along the
 * island shore, a junk and the Star Ferry on the harbour, and Kowloon in
 * front with its clock tower, neon and night market.
 */
export function hong_kong(k: Kit) {
  puck(k, { radius: 0.97, top: '#86b84e' });
  const at = (x: number, z: number, y = 0) => v(x, TOP + y, z);

  // --- The Peak
  const height = massif(k, {
    ridges: [[[-0.58, -0.42, 0.16], [-0.36, -0.56, 0.36], [-0.12, -0.62, 0.44], [0.14, -0.6, 0.5], [0.36, -0.54, 0.34], [0.58, -0.38, 0.14]]],
    bounds: [-0.92, 0.92, -0.95, -0.08], slope: 1.35, foot: 0.15, grass: 2, rough: [0.08, 0.04], grassPaint: ['#4a8a3a', '#569a40', '#63a647'],
  });
  const px = 0.0, pz = -0.6, py = TOP + height(px, pz) - 0.015;
  // The Peak Tower: a wok on two legs.
  k.footprint('structure', () => {
    k.add(cyl(1, 1, 18), '#cfc8b8', xf(px, py - 0.02, pz, [0.075, 0.06, 0.055]));
    for (const s of [-1, 1]) k.add(block(0.022, 0.09, 0.05, 0.002), '#eef0f0', xf(px + s * 0.032, py + 0.05, pz));
    k.add(box(), '#7fb8d8', xf(px, py + 0.045, pz, [0.05, 0.06, 0.036]), 'glass');
    k.add(cyl(1, 0.55, 20), '#f4f6f6', xf(px, py + 0.112, pz, [0.098, 0.036, 0.046]));
    k.add(cyl(1, 1, 20), '#7fb8d8', xf(px, py + 0.128, pz, [0.099, 0.009, 0.047]), 'glass');
    k.add(cyl(1, 1, 20), '#dfe4e6', xf(px, py + 0.135, pz, [0.1, 0.006, 0.048]));
  });
  // The tram climbs through the trees on a steep track.
  const line = Array.from({ length: 11 }, (_, i) => { const t = i / 10, x = -0.52 + t * 0.44, z = -0.13 - t * 0.41; return v(x, Math.max(TOP, TOP + height(x, z)) + 0.02, z); });
  for (let i = 1; i < 10; i++) line[i].y = (line[i - 1].y + line[i].y + line[i + 1].y) / 3 + 0.006;
  for (let i = 0; i < 10; i++) {
    k.add(cyl(1, 1, 5), '#c9c2b2', along(line[i], line[i + 1], 0.012));
    const d = line[i + 1].clone().sub(line[i]).setY(0).normalize();
    for (const s of [-1, 1]) { const o = v(-d.z * 0.008 * s, 0.012, d.x * 0.008 * s); k.add(cyl(1, 1, 4), '#6a5a50', along(line[i].clone().add(o), line[i + 1].clone().add(o), 0.0022)); }
  }
  const tramcar = (paint: string, l: number) => Kit.model((m) => {
    m.add(block(l, 0.026, 0.026, 0.003), paint, xf(0, 0.018, 0));
    m.add(box(), '#cfe8f4', xf(0, 0.023, 0, [l * 0.9, 0.011, 0.0272]), 'glass');
    m.add(box(), '#f4ead6', xf(0, 0.032, 0, [l, 0.003, 0.027]));
  });
  mover(k, tramcar('#a8322a', 0.066), line.map((p) => p.clone().add(v(0, 0.013, 0))), { speed: 0.06, pingPong: true, dwell: 2 });

  // --- The island's towers, tallest behind
  paving(k, poly([[-0.8, 0.12], [-0.66, -0.1], [-0.3, -0.3], [0.3, -0.32], [0.68, -0.14], [0.84, 0.06], [0.3, 0.16], [-0.3, 0.18]]), TOP, '#bdbab2', 0.004);
  bankOfChina(k, 0.17, TOP, -0.2);
  // IFC: a rounded shaft with a crown of fins.
  k.footprint('structure', () => k.group(xf(-0.12, TOP, -0.16), () => {
    let y = 0;
    [[0.118, 0.34], [0.106, 0.24], [0.092, 0.14], [0.078, 0.07]].forEach(([w, h]) => {
      k.add(block(w, h, w, 0.014), '#9fc6da', xf(0, y + h / 2, 0), 'glass');
      for (let i = 1; i < h / 0.024; i++) k.add(block(w + 0.002, 0.004, w + 0.002, 0.001), '#e8eef0', xf(0, y + i * 0.024, 0));
      y += h;
    });
    for (let i = 0; i < 16; i++) { const a = (i / 16) * Math.PI * 2, r = 0.04 / Math.max(Math.abs(Math.cos(a)), Math.abs(Math.sin(a)), 0.78); k.add(box(), '#f4f7f8', xf(Math.cos(a) * r, y + 0.018, Math.sin(a) * r, [0.006, 0.05, 0.006])); }
  }));
  const blocks: [number, number, number, number, number, 'grid' | 'bands' | 'curtain', string, string, 'plant' | 'pad' | 'tank' | 'garden'][] = [
    [-0.56, -0.06, 0.1, 0.36, 0.1, 'bands', '#e8dcc8', '#5b8fae', 'plant'], [-0.42, -0.15, 0.1, 0.52, 0.08, 'curtain', '#dfe8ec', '#4f8fb0', 'pad'], [-0.27, -0.24, 0.1, 0.58, 0.04, 'bands', '#c9d2d8', '#4c86a8', 'plant'],
    [0.03, -0.27, 0.1, 0.6, 0, 'curtain', '#cfe0ea', '#3f7fa8', 'plant'], [0.31, -0.25, 0.1, 0.46, -0.05, 'bands', '#f0e6d4', '#5f9cb8', 'garden'], [0.45, -0.17, 0.1, 0.54, -0.1, 'curtain', '#ffffff', '#58a0a8', 'pad'], [0.6, -0.08, 0.1, 0.34, -0.15, 'bands', '#e0b89a', '#6d9ab0', 'tank'],
    [-0.68, 0.06, 0.09, 0.2, 0.1, 'grid', '#d98f7a', '#7fb0c8', 'tank'], [-0.3, -0.05, 0.09, 0.3, 0.05, 'grid', '#f0e2c4', '#5b88a8', 'garden'], [0.3, -0.06, 0.09, 0.3, -0.03, 'bands', '#7a8a98', '#9fd0e4', 'plant'], [0.71, 0.02, 0.09, 0.2, -0.15, 'grid', '#e8e2d4', '#5b88a8', 'tank'],
  ];
  for (const [x, z, w, h, ry, skin, wall, glass, top] of blocks) towerBlock(k, x, TOP, z, { w, d: 0.085, h, ry, skin, wall, glass, top });
  // HSBC: grey steel hung from its trusses.
  k.footprint('structure', () => k.group(xf(0.03, TOP, -0.07, 1), () => {
    for (const [z, h] of [[-0.028, 0.3], [0, 0.25], [0.028, 0.19]]) {
      k.add(box(), '#8fb4c8', xf(0, h / 2 + 0.012, z, [0.1, h - 0.024, 0.026]), 'glass');
      for (const s of [-1, 1]) k.add(box(), '#8b949c', xf(s * 0.053, h / 2, z, [0.008, h, 0.028]));
      for (let y = 0.05; y < h; y += 0.055) { k.add(box(), '#8b949c', xf(0, y, z, [0.106, 0.006, 0.028])); if (z > 0) for (const s of [-1, 1]) k.add(box(), '#dfe4e6', xf(s * 0.026, y + 0.012, z + 0.0142, [0.058, 0.005, 0.003], [0, 0, s * 0.42])); }
      k.add(box(), '#c4322a', xf(0, h - 0.012, z + 0.0142, [0.03, 0.012, 0.002]), 'glass');
    }
  }));
  // A temple tucked between them.
  k.footprint('structure', () => shrine(k, -0.5, TOP + 0.004, 0.08, 0.1));

  // --- Des Voeux Road: ding-dings, red taxis, buses
  const des = [at(-0.9, 0.13, 0.0065), at(-0.45, 0.19, 0.0065), at(0.05, 0.2, 0.0065), at(0.5, 0.15, 0.0065), at(0.9, 0.03, 0.0065)];
  road(k, des, 0.095);
  const ding = (c: string) => Kit.model((m) => m.group(xf(0, 0, 0, 0.78), () => bus(m, c, 2, '#fff3c0')));
  const lane = (o: number, a = 0, b = 5) => des.slice(a, b).map((p, i, l) => { const q = p.clone().add(v(0, 0.002, o)); if (i === 0) q.x += 0.12; if (i === l.length - 1) q.x -= 0.12; return q; });
  traffic(k, ding('#2f7f4f'), lane(0.021), { speed: 0.075 });
  traffic(k, ding('#c4322a'), lane(-0.021).reverse(), { speed: 0.06 });
  k.group(xf(-0.26, TOP + 0.008, 0.218, 0.85), () => car(k, '#d8342c', { kind: 'taxi' }));
  k.group(xf(0.2, TOP + 0.008, 0.168, 0.85, [0, Math.PI, 0]), () => car(k, '#d8342c', { kind: 'taxi' }));
  // The waterfront: piers, the observation wheel.
  path(k, [at(-0.7, 0.24, 0.005), at(-0.3, 0.285, 0.005), at(0.1, 0.29, 0.005), at(0.6, 0.21, 0.005)], 0.055, '#d9d4c8', { reach: 0 });
  wheel(k, 0.36, 0.265);
  for (const x of [-0.16, -0.02]) k.footprint('structure', () => k.group(xf(x, TOP, 0.33), () => {
    k.add(block(0.09, 0.012, 0.09, 0.002), '#cfc8b8', xf(0, 0.012, 0));
    k.add(block(0.074, 0.032, 0.07, 0.002), '#f4f1e6', xf(0, 0.034, 0));
    for (let i = 0; i < 4; i++) k.add(box(), '#ffe3a8', xf(-0.026 + i * 0.0173, 0.034, 0.036, [0.011, 0.018, 0.002]), 'glass');
    k.add(box(), '#2f7f5a', xf(0, 0.053, 0, [0.088, 0.006, 0.086]));
    k.add(block(0.022, 0.028, 0.022, 0.002), '#f4f1e6', xf(0, 0.07, 0.012));
    k.add(cone(4), '#2f7f5a', xf(0, 0.083, 0.012, [0.019, 0.016, 0.019], [0, Math.PI / 4, 0]));
  }));
  crowd(k, TOP + 0.005, [[-0.5, 0.27, 1.5, '#e2345f'], [-0.4, 0.275, 0, '#2b78c4'], [-0.28, 0.285, 1.5, '#ffd23f'], [0.12, 0.29, 0, '#ffffff'], [0.18, 0.28, 3, '#3cc9b7'], [0.5, 0.24, 1.5, '#e2345f']], 1.15);

  // --- Victoria Harbour
  const harbour = [...mouth(k, Math.PI - 0.42).reverse(), at(-0.1, 0.495, 0.008), at(0.36, 0.465, 0.008), ...mouth(k, 0.27)];
  river(k, harbour, 0.24, '#2f8fb8', 0.6, '#b3ada0');
  shuttle(k, harbour.map((p) => p.clone().add(v(0, 0, 0.02))), Kit.model((m) => m.group(xf(0, 0, 0, 0.62), () => junk(m)), 'hk-junk'), { speed: 0.045, from: 0.16, to: 0.84 });
  const ferry = Kit.model((m) => {
    m.add(block(0.13, 0.018, 0.04, 0.007), '#2f7f5a', xf(0, 0.012, 0));
    m.add(block(0.108, 0.015, 0.037, 0.003), '#fffaf0', xf(0, 0.028, 0));
    m.add(box(), '#cfe8f4', xf(0, 0.029, 0, [0.096, 0.007, 0.0385]), 'glass');
    m.add(block(0.09, 0.014, 0.033, 0.003), '#fffaf0', xf(0, 0.043, 0));
    m.add(box(), '#cfe8f4', xf(0, 0.044, 0, [0.08, 0.007, 0.0345]), 'glass');
    m.add(box(), '#2f7f5a', xf(0, 0.0515, 0, [0.1, 0.003, 0.037]));
    m.add(cyl(1, 1, 8), '#2a2a2e', xf(0, 0.063, 0, [0.006, 0.022, 0.006]));
  });
  shuttle(k, harbour.map((p) => p.clone().add(v(0, 0, -0.06))).reverse(), ferry, { speed: 0.06, from: 0.2, to: 0.78 });

  // --- Tsim Sha Tsui and the night market
  paving(k, poly([[-0.62, 0.6], [-0.1, 0.64], [0.36, 0.61], [0.6, 0.5], [0.62, 0.58], [0.4, 0.7], [-0.1, 0.735], [-0.6, 0.7]]), TOP, '#d3ccbc', 0.004);
  tower(k, 0.1, TOP, 0.655, { w: 0.045, h: 0.17, paint: '#b8553c' });
  k.group(xf(0.1, TOP, 0.655), () => {
    for (const y of [0.05, 0.11, 0.165]) k.add(box(), '#f4ead6', xf(0, y, 0, [0.05, 0.007, 0.05]));
    k.add(cyl(1, 1, 14), '#fffaf0', xf(0, 0.14, 0.0235, [0.015, 0.003, 0.015], [Math.PI / 2, 0, 0]), 'glass');
    k.add(box(), '#2a2a2e', xf(0, 0.144, 0.0258, [0.002, 0.011, 0.002]));
    k.add(box(), '#2a2a2e', xf(0.004, 0.14, 0.0258, [0.009, 0.002, 0.002]));
    k.add(cyl(1, 1, 8), '#f4ead6', xf(0, 0.182, 0, [0.016, 0.03, 0.016]));
    k.add(bead(), '#8fa89a', xf(0, 0.198, 0, [0.017, 0.014, 0.017]));
    k.add(cone(6), '#8fa89a', xf(0, 0.21, 0, [0.004, 0.026, 0.004]));
  });
  // Old tenements over neon, the sign boards reaching across the street.
  const tenement = (x: number, z: number, ry: number, w: number, h: number, wall: string, signs: string[]) => {
    towerBlock(k, x, TOP, z, { w, d: 0.075, h, ry, wall, glass: '#6f94a8', balconies: '#d8d2c4', top: 'tank' });
    k.group(xf(x, TOP, z, 1, [0, ry, 0]), () => signs.forEach((c, i) => {
      const sx = -w / 2 + ((i + 0.5) * w) / signs.length, y = 0.05 + (i % 2) * 0.035;
      k.add(box(), '#2a2a2e', xf(sx, y, 0.056, [0.0035, 0.042, 0.032]));
      k.add(box(), c, xf(sx, y, 0.057, [0.005, 0.036, 0.025]), 'glass');
      k.add(box(), c, xf(sx, y, 0.0735, [0.006, 0.036, 0.0015]), 'glass');
    }));
  };
  tenement(-0.5, 0.645, 0.2, 0.11, 0.12, '#dfa58a', ['#ff3f6f', '#3fd0ff', '#ffd23f']);
  tenement(-0.37, 0.675, 0.12, 0.11, 0.135, '#a8c4b4', ['#ffd23f', '#ff5fa8', '#5ff08a']);
  tenement(-0.24, 0.69, 0.05, 0.11, 0.105, '#f0dcae', ['#3fd0ff', '#ff6a3c', '#c98aff']);
  tenement(0.34, 0.645, -0.2, 0.11, 0.13, '#c9b4d0', ['#ff3f6f', '#ffd23f', '#3fd0ff']);
  tenement(0.47, 0.6, -0.35, 0.11, 0.105, '#e8c890', ['#5ff08a', '#ff5fa8', '#ffd23f']);
  path(k, [at(-0.56, 0.735, 0.0055), at(-0.2, 0.79, 0.0055), at(0.15, 0.785, 0.0055), at(0.52, 0.69, 0.0055)], 0.062, '#8d8f94', { reach: 0 });
  for (const [x, z, ry, c] of [[-0.4, 0.822, 3.35, '#e0412f'], [-0.28, 0.843, 3.25, '#2f86b8'], [-0.16, 0.853, 3.17, '#f0a02c'], [-0.04, 0.853, 3.14, '#3ca06a'], [0.08, 0.85, 3.1, '#e0412f'], [0.2, 0.832, 2.98, '#8a4fc0']] as const) stall(k, x, TOP, z, c, { ry, s: 1.15 });
  crowd(k, TOP + 0.006, Array.from({ length: 17 }, (_, i) => { const x = -0.46 + i * 0.056; return [x, 0.785 - Math.abs(x + 0.02) ** 2 * 0.32 + (hash(i, 2) - 0.5) * 0.03, hash(i, 3) * 6, ['#2b78c4', '#ffffff', '#e2345f', '#ffd23f', '#3cc9b7', '#4a4a55'][i % 6]] as [number, number, number, string]; }), 1.1);
  const posts = [[-0.46, 0.8], [-0.14, 0.875], [0.16, 0.868], [0.44, 0.77]];
  for (const [x, z] of posts) k.add(cyl(1, 1, 5), '#4a4038', xf(x, TOP + 0.06, z, [0.0028, 0.12, 0.0028]));
  for (let i = 0; i < 3; i++) stringLights(k, at(posts[i][0], posts[i][1], 0.12), at(posts[i + 1][0], posts[i + 1][1], 0.12), { n: 11, colors: ['#ff5a3c', '#ffd86a'], size: 0.0085, sag: 0.025 });
  for (const [x, z] of [[-0.05, 0.63], [0.2, 0.63], [0.03, 0.715], [0.24, 0.7]]) lamp(k, x, TOP, z, 0.085);

  // --- Green: thick on the Peak, street trees below
  const offLine = awayFrom(line, 0.035), offH = awayFrom(harbour, 0.18), offR = awayFrom(des, 0.09), offM = awayFrom([at(-0.56, 0.735), at(-0.2, 0.79), at(0.15, 0.785), at(0.52, 0.69)], 0.05);
  scatter(k, 1500, [-0.92, 0.92, -0.95, 0.0], (x, z, i) => puff(k, x, TOP + Math.max(0, height(x, z)) - 0.006, z, 0.08 + hash(i, 8) * 0.03, i, ['#3f7f34', '#4f9340', '#5ca347']), { gap: 0.066, coast: 0.05, clear: 0.02, keep: (x, z) => offLine(x, z) && Math.hypot(x / 0.12, (z - pz) / 0.09) > 1 });
  scatter(k, 1500, [-0.95, 0.95, 0.0, 0.95], (x, z, i) => puff(k, x, TOP, z, 0.085, i), { gap: 0.07, coast: 0.04, clear: 0.035, seed: 5, keep: (x, z) => offH(x, z) && offR(x, z) && offM(x, z) && !(z < 0.33 && Math.abs(x) < 0.7) && !(z > 0.58 && z < 0.76 && Math.abs(x) < 0.55) });
}

/** The Bank of China: four triangular shafts that stop at different heights, braced in white. */
function bankOfChina(k: Kit, x: number, y: number, z: number) {
  const w = 0.056, hs = [0.78, 0.6, 0.42, 0.56], c = [[-w, w], [w, w], [w, -w], [-w, -w]];
  k.footprint('structure', () => k.group(xf(x, y, z, 1, [0, 0.25, 0]), () => {
    const line = (a: number[], b: number[], ya: number, yb: number) => k.add(cyl(1, 1, 4), '#f4f7f8', along(v(a[0], ya, a[1]), v(b[0], yb, b[1]), 0.0028));
    hs.forEach((h, i) => {
      const a = c[i], b = c[(i + 1) % 4];
      // A wedge from one face to the middle, its roof sloping up to the centre.
      wedge(k, a, b, h, h + 0.075);
      line(a, b, h, h);
      line(a, [0, 0], h, h + 0.075);
      line(b, [0, 0], h, h + 0.075);
      const n = Math.round(h / 0.13), s = h / n;
      for (let q = 0; q < n; q++) { line(a, b, q * s, (q + 1) * s); line(b, a, q * s, (q + 1) * s); line(a, b, q * s + s, q * s + s); }
      line(a, a, 0, Math.max(h, hs[(i + 3) % 4]));
    });
    for (const s of [-1, 1]) k.add(cyl(1, 1, 5), '#f4f7f8', xf(s * 0.011, 0.94, 0, [0.0022, 0.2, 0.0022]));
  }));
}

function wedge(k: Kit, a: number[], b: number[], low: number, high: number) {
  const A = [a[0], 0, a[1]], B = [b[0], 0, b[1]], A2 = [a[0], low, a[1]], B2 = [b[0], low, b[1]], O = [0, 0, 0], O2 = [0, high, 0];
  const tri = [A, B, B2, A, B2, A2, A2, B2, O2, B, O, O2, B, O2, B2, O, A, A2, O, A2, O2].flat();
  const g = new BufferGeometry();
  g.setAttribute('position', new BufferAttribute(new Float32Array(tri), 3));
  g.computeVertexNormals();
  k.add(g, '#4f8fb4', undefined, 'glass');
}

/** The harbour-front observation wheel. */
function wheel(k: Kit, x: number, z: number) {
  const r = 0.085, y = TOP + r + 0.022;
  k.footprint('structure', () => { for (const s of [-1, 1]) for (const q of [-1, 1]) k.add(cyl(1, 1, 5), '#eef2f4', along(v(x + s * 0.045, TOP, z + q * 0.018), v(x, y, z + q * 0.009), 0.003)); });
  const m = Kit.model((g) => {
    for (let i = 0; i < 20; i++) {
      const a = (i / 20) * Math.PI * 2, b = ((i + 1) / 20) * Math.PI * 2;
      g.add(cyl(1, 1, 4), '#f6f8f9', along(v(Math.cos(a) * r, Math.sin(a) * r, 0), v(Math.cos(b) * r, Math.sin(b) * r, 0), 0.0028));
      if (i % 2) continue;
      g.add(cyl(1, 1, 3), '#dfe6ea', along(v(0, 0, 0), v(Math.cos(a) * r, Math.sin(a) * r, 0), 0.0012));
      g.add(bead(), '#ffe6b0', xf(Math.cos(a) * (r + 0.006), Math.sin(a) * (r + 0.006), 0, 0.0085), 'glass');
    }
  });
  k.part(() => { const object = m.clone(); return { object, update: (t) => void (object.rotation.z = t * 0.12) }; }, xf(x, y, z));
}

/** A small Chinese temple: red walls, green-glazed swept roof. */
function shrine(k: Kit, x: number, y: number, z: number, ry: number) {
  k.group(xf(x, y, z, 1, [0, ry, 0]), () => {
    k.textured(TEX.rock, () => k.add(box(), '#c9bfa8', xf(0, 0.006, 0, [0.12, 0.012, 0.085])));
    k.add(box(), '#b8342a', xf(0, 0.034, -0.004, [0.092, 0.046, 0.055]));
    for (let i = 0; i < 4; i++) k.add(cyl(1, 1, 5), '#e8b83a', xf(-0.042 + i * 0.028, 0.034, 0.03, [0.003, 0.046, 0.003]));
    k.add(box(), '#ffdf9a', xf(0, 0.03, 0.0245, [0.022, 0.034, 0.002]), 'glass');
    k.add(sweptRoof(0.125, 0.09, 0.034, 0.014), '#3f8f6a', xf(0, 0.057, 0));
    k.add(box(), '#e8b83a', xf(0, 0.092, 0, [0.06, 0.005, 0.005]));
  });
}

/** Where a river leaves the island at `angle`, and the point before it, so it crosses the coast square on. */
function mouth(k: Kit, angle: number) {
  const c = coastAt(k.shore!, angle), n = coastNormal(k.shore!, c.x, c.y);
  return [v(c.x - n.x * 0.24, TOP + 0.008, c.y - n.z * 0.24), v(c.x, TOP + 0.008, c.y)];
}

/** A light two-puff tree for woods. */
function puff(k: Kit, x: number, y: number, z: number, h: number, i: number, paints = ['#5f9f3c', '#74b548', '#549238']) {
  k.add(cyl(0.7, 1, 4), '#7a5840', xf(x, y + h * 0.22, z, [h * 0.05, h * 0.44, h * 0.05]));
  k.add(bead(), paints[i % 3], xf(x, y + h * 0.66, z, [h * 0.32, h * 0.34, h * 0.32], [0, i, 0]));
  k.add(bead(), paints[(i + 1) % 3], xf(x + Math.cos(i) * h * 0.2, y + h * 0.52, z + Math.sin(i) * h * 0.2, h * 0.21));
}
