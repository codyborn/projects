import { CanvasTexture, CircleGeometry, Mesh, MeshStandardMaterial, SRGBColorSpace } from 'three';
import { C, Kit, along, awayFrom, bead, blobOutline, block, bob, box, car, cone, crowd, cyl, flag, hash, hemisphere, house, kenney, lamp, leafy, massif, traffic, parasol, paving, person, plateau, puck, rectOutline, road, rowboat, scaleOutline, scatter, slab, v, xf, type Paint } from '../kit';

const BTC = '#f7931a';

/** The bitcoin logo: a white B with its two ticks, tilted, on an orange disc. */
let coinFace: CanvasTexture | null = null;
function bitcoinFace() {
  if (coinFace) return coinFace;
  const c = document.createElement('canvas');
  c.width = c.height = 128;
  const g = c.getContext('2d')!;
  g.fillStyle = BTC;
  g.beginPath();
  g.arc(64, 64, 64, 0, Math.PI * 2);
  g.fill();
  g.translate(64, 64);
  g.rotate(0.24);
  g.fillStyle = '#fff';
  g.font = 'bold 84px Arial, Helvetica, sans-serif';
  g.textAlign = 'center';
  g.textBaseline = 'middle';
  g.fillText('B', 2, 4);
  for (const dx of [-8, 8]) {
    g.fillRect(dx - 4, -44, 8, 14);
    g.fillRect(dx - 4, 32, 8, 14);
  }
  coinFace = new CanvasTexture(c);
  coinFace.colorSpace = SRGBColorSpace;
  return coinFace;
}

/** A coconut palm: a bowed trunk and drooping fronds. Light enough to plant in groves. */
export function cocoPalm(k: Kit, x: number, y: number, z: number, h: number, i = 0, fronds = 8) {
  const dir = i * 2.4, lean = h * (0.18 + hash(i, 4) * 0.22);
  const on = (t: number) => v(x + Math.cos(dir) * lean * t * t, y + h * t, z + Math.sin(dir) * lean * t * t);
  for (let s = 0; s < 4; s++) k.add(cyl(0.88, 1, 5), s % 2 ? '#a98258' : '#97724a', along(on(s / 4), on((s + 1) / 4), 0.0075 - s * 0.0009));
  const top = on(1), len = 0.05 + h * 0.12;
  for (let q = 0; q < fronds; q++) {
    const yaw = (q / fronds) * Math.PI * 2 + i, up = 0.35 + (q % 2) * 0.25, c = ['#5fb544', '#4a9c3a', '#73c24e'][(q + i) % 3];
    const d = v(Math.sin(yaw) * Math.cos(up), Math.sin(up), Math.cos(yaw) * Math.cos(up));
    k.add(cyl(1, 0.35, 4), c, xf(top.x + d.x * len * 0.35, top.y + d.y * len * 0.35, top.z + d.z * len * 0.35, [0.012, len * 0.72, 0.003], [Math.PI / 2 - up, yaw, 0]));
    k.add(cone(3), c, xf(top.x + d.x * len * 0.68, top.y + d.y * len * 0.68, top.z + d.z * len * 0.68, [0.0145, len * 0.85, 0.003], [Math.PI / 2 + 0.55, yaw, 0]));
  }
  for (let q = 0; q < 3; q++) k.add(bead(), '#7a5230', xf(top.x + Math.cos(q * 2.1) * 0.008, top.y - 0.005, top.z + Math.sin(q * 2.1) * 0.008, 0.0065));
}

/** A thatched shelter on four posts; `bar` adds a counter and stools. */
export function palapa(k: Kit, x: number, y: number, z: number, r = 0.07, o: { bar?: boolean; ry?: number; walls?: Paint } = {}) {
  k.footprint('structure', () => k.group(xf(x, y, z, 1, [0, o.ry ?? 0, 0]), () => {
    const h = 0.066;
    for (const a of [-1, 1]) for (const b of [-1, 1]) k.add(cyl(1, 1, 5), '#8a5f3c', xf(a * r * 0.62, h / 2, b * r * 0.62, [0.0042, h, 0.0042]));
    if (o.walls) {
      k.add(block(r * 1.2, h * 0.94, r * 1.2, 0.003), o.walls, xf(0, h * 0.47, 0));
      for (const s of [-1, 1]) k.add(box(), '#ffe9a8', xf(s * r * 0.36, h * 0.5, r * 0.6, [r * 0.26, h * 0.4, 0.006]), 'glass');
      k.add(box(), '#6b4428', xf(0, h * 0.33, r * 0.6, [r * 0.26, h * 0.66, 0.005]));
      k.add(box(), C.windowBlue, xf(r * 0.6, h * 0.52, 0, [0.004, h * 0.34, r * 0.4]), 'glass');
    }
    if (o.bar) {
      k.add(block(r * 1.3, 0.03, r * 0.26, 0.002), '#b07440', xf(0, 0.017, r * 0.5));
      k.add(box(), '#e8c898', xf(0, 0.033, r * 0.5, [r * 1.42, 0.004, r * 0.36]));
      for (let i = 0; i < 4; i++) k.add(cyl(1, 1, 6), '#8a5530', xf((i - 1.5) * r * 0.34, 0.011, r * 0.88, [0.0055, 0.022, 0.0055]));
      for (let i = 0; i < 6; i++) k.add(cyl(1, 1, 5), ['#ffd23f', '#7cc04a', '#f47a2c'][i % 3], xf((i - 2.5) * r * 0.18, 0.04, r * 0.5, [0.003, 0.011, 0.003]));
      k.add(box(), '#ffe0a0', xf(0, h - 0.004, 0, [r, 0.003, r]), 'glass');
    }
    // Shaggy layers of thatch.
    for (let t = 0; t < 3; t++) k.add(cone(12), ['#c99b52', '#d8ae66', '#e2bd78'][t], xf(0, h - 0.006 + t * r * 0.2, 0, [r * (1.2 - t * 0.33), r * 0.42, r * (1.2 - t * 0.33)], [0, t * 0.3, 0]));
  }));
}

/**
 * Roatán: a jungle ridge with a zip line, palms down to the sand, huts on
 * stilts, the dive dock, and the pop-up city's domes and bitcoin sign.
 */
export function roatan(k: Kit) {
  const BEACH = 0.19, HIGH = 0.36;
  puck(k, { radius: 0.97, top: '#fbecc8', side: '#e6c787', sideDark: C.sandDark, topY: BEACH });
  const shore = k.shore!;
  const land = scaleOutline(blobOutline(k.rand, 0.8, 0.07, 56, [1.08, 0.74]), 1, 0, -0.28);
  plateau(k, land, BEACH - 0.02, HIGH, '#79c04c', '#b88a52');
  k.shore = land;
  const at = (x: number, z: number, y = 0.006) => v(x, HIGH + y, z);

  // --- The ridge
  k.topY = HIGH;
  const height = massif(k, {
    ridges: [[[-0.7, -0.5, 0.12], [-0.42, -0.62, 0.34], [-0.12, -0.6, 0.25], [0.14, -0.66, 0.42], [0.42, -0.6, 0.22], [0.66, -0.48, 0.1]]],
    bounds: [-0.92, 0.92, -0.95, -0.12], slope: 1.25, foot: 0.16, grass: 2, rough: [0.07, 0.04], rim: 3,
    grassPaint: ['#3f8f3a', '#4a9e40', '#57ab48'],
  });
  const gy = (x: number, z: number) => HIGH + Math.max(0, height(x, z)) - 0.006;
  k.topY = BEACH;
  const highway = [at(-0.95, -0.12), at(-0.5, -0.06), at(-0.1, -0.12), at(0.4, -0.1), at(0.95, -0.16)];
  road(k, highway, 0.07);

  // --- The pop-up city: domes, a round of chairs, the yoga frame
  const domes: [number, number, number][] = [[0.3, 0.05, 0.07], [0.46, 0.02, 0.055], [0.4, 0.14, 0.05]];
  paving(k, scaleOutline(blobOutline(k.rand, 0.2, 0.05, 30, [1.15, 0.72]), 1, 0.37, 0.07), HIGH, '#ecd9ae', 0.004);
  for (const [x, z, r] of domes) k.footprint('structure', () => {
    k.add(hemisphere(), '#f7fbfb', xf(x, HIGH + 0.004, z, [r, r * 0.95, r]));
    for (let i = 0; i < 9; i++) {
      const a = (i / 9) * Math.PI * 2;
      for (const [b, c, q] of [[0.3, 0, 0.19], [0.72, 0.35, 0.16]]) {
        const X = Math.cos(a + c) * Math.cos(b), Z = Math.sin(a + c) * Math.cos(b), Y = Math.sin(b);
        k.add(cyl(1, 1, 3), i % 3 ? '#a9dbe8' : '#6fc0d4', along(v(x + X * r * 0.99, HIGH + 0.004 + Y * r * 0.95, z + Z * r * 0.99), v(x + X * r * 1.02, HIGH + 0.004 + Y * r * 0.98, z + Z * r * 1.02), q * r), 'glass');
      }
    }
    k.add(block(r * 0.5, r * 0.55, 0.016, 0.003), '#e8642c', xf(x, HIGH + r * 0.27, z + r * 0.97));
    k.add(box(), '#3a2c28', xf(x, HIGH + r * 0.24, z + r * 0.97 + 0.0085, [r * 0.32, r * 0.42, 0.002]));
  });
  // Aerial yoga.
  k.footprint('structure', () => k.group(xf(0.62, HIGH, 0.05, 1, [0, -0.25, 0]), () => {
    paving(k, rectOutline(0, 0, 0.13, 0.08), 0, '#c08a55', 0.008);
    for (const s of [-1, 1]) for (const q of [-1, 1]) k.add(cyl(1, 1, 5), '#8a5f3c', along(v(s * 0.056, 0, q * 0.034), v(s * 0.05, 0.1, 0), 0.003));
    k.add(box(), '#8a5f3c', xf(0, 0.1, 0, [0.112, 0.005, 0.005]));
    ['#e2345f', '#8a4fc0', '#3cc9b7'].forEach((c, i) => {
      const x = (i - 1) * 0.033;
      for (const s of [-1, 1]) k.add(cyl(1, 1, 4), c, along(v(x, 0.1, 0), v(x + s * 0.007, 0.045, 0), 0.0022));
      k.add(bead(), c, xf(x, 0.044, 0, [0.0125, 0.007, 0.007]));
      k.add(bead(), '#c98f66', xf(x + 0.013, 0.047, 0, 0.006));
    });
  }));
  // The butcher's shack and a couple of clapboard houses on the highway.
  house(k, -0.62, HIGH, 0.03, { w: 0.12, d: 0.09, floors: 1, h: 0.07, wall: '#ffd23f', roof: '#c8452f', kind: 'gable', pitch: 0.4, awning: '#e2345f', shop: true, ry: 0.1 });
  house(k, -0.44, HIGH, 0.06, { w: 0.11, d: 0.09, floors: 2, wall: '#7fd6d0', roof: '#d9dfe2', kind: 'front', pitch: 0.5, shutters: '#ffffff', ry: 0.05 });
  house(k, -0.66, gy(-0.66, -0.25), -0.25, { w: 0.11, d: 0.09, floors: 1, wall: '#ff9d7a', roof: '#d9dfe2', pitch: 0.45, shutters: '#ffffff' });
  // The tiki bar at the head of the beach.
  palapa(k, -0.12, HIGH, 0.08, 0.1, { bar: true });
  crowd(k, HIGH + 0.004, [[0.31, 0.17, 0, '#8a4fc0'], [0.33, 0.21, -2, '#ffffff'], [0.29, 0.21, -0.8, '#f47a2c'], [-0.16, 0.2, 1.57, '#e2345f'], [-0.11, 0.2, 1.57, '#2b78c4'], [-0.58, 0.12, 1.6, '#ffffff'], [-0.33, 0.12, 0, '#3cc9b7']], 1.2);

  // Traffic.
  traffic(k, Kit.model((m) => car(m, '#ffffff', { kind: 'taxi' })), highway.map((p) => p.clone().add(v(0, 0.003, 0.016))), { speed: 0.09 });
  traffic(k, Kit.model((m) => car(m, '#e2542c', { kind: 'pickup' })), highway.map((p) => p.clone().add(v(0, 0.003, -0.016))).reverse(), { speed: 0.07 });

  // --- The zip line, from a platform on the ridge
  const za = v(0.16, gy(0.16, -0.6) + 0.1, -0.6), zb = v(-0.3, HIGH + 0.07, 0.0);
  k.footprint('structure', () => {
    k.add(cyl(1, 1, 6), '#7a5638', xf(za.x, za.y - 0.06, za.z, [0.009, 0.16, 0.009]));
    k.add(block(0.06, 0.007, 0.06, 0.002), '#c08a55', xf(za.x, za.y - 0.04, za.z));
    k.add(cone(8), '#c99b52', xf(za.x, za.y + 0.015, za.z, [0.045, 0.035, 0.045]));
    k.add(cyl(1, 1, 6), '#7a5638', xf(zb.x, zb.y - 0.03, zb.z, [0.006, 0.09, 0.006]));
    k.add(cyl(1, 1, 4), '#4a4038', along(za, zb, 0.0013));
  });
  const rider = Kit.model((m) => {
    m.add(cyl(1, 1, 4), '#4a4038', xf(0, -0.012, 0, [0.001, 0.024, 0.001]));
    m.group(xf(0, -0.078, 0, 1.2), () => person(m, { jacket: '#f47a2c', hat: '#ffd23f' }));
  });
  k.part(() => {
    const object = rider.clone();
    return { object, update: (t) => { const u = Math.min(1, (t % 7) / 4); object.visible = u < 1; object.position.lerpVectors(za, zb, u * u * 0.4 + u * 0.6); } };
  });

  // --- Jungle
  scatter(k, 700, [-0.9, 0.9, -0.95, 0.2], (x, z, i) => {
    const y = gy(x, z);
    if (i % 5 < 2 && y < HIGH + 0.2) cocoPalm(k, x, y, z, 0.13 + hash(i, 6) * 0.09, i, 6);
    else leafy(k, x, y - 0.004, z, 0.08 + hash(i, 7) * 0.045, i, ['#3f8f3a', '#5cab42', '#2f7a34']);
  }, { gap: 0.062, clear: 0.02, coast: 0.05, clump: 0.12, keep: (x, z) => awayFrom(highway, 0.06)(x, z) && (z < -0.17 || Math.abs(x) > 0.68 || (x < -0.2 && z < 0.02)) && Math.hypot(x - za.x, z - za.z) > 0.06 });
  k.shore = shore;

  // --- The beach
  k.add(slab(scaleOutline(shore, 0.985), BEACH - 0.02, BEACH + 0.001, 0.002), '#ecd9a8');
  k.add(slab(scaleOutline(shore, 0.92), BEACH - 0.02, BEACH + 0.0025, 0.002), '#fdf1d2');
  for (let i = 0; i < 8; i++) k.add(block(0.08, 0.012, 0.028, 0.002), '#c08a55', xf(-0.12, HIGH - 0.012 - i * 0.021, 0.255 + i * 0.025));
  [[-0.78, 0.2, 0.2], [-0.66, 0.42, 0.23], [-0.46, 0.52, 0.2], [-0.38, 0.4, 0.18], [0.12, 0.42, 0.22], [0.5, 0.45, 0.2], [0.66, 0.36, 0.24], [0.8, 0.14, 0.2], [0.4, 0.4, 0.17]].forEach(([x, z, h], i) => cocoPalm(k, x, BEACH, z, h, i + 3, 9));
  ['#e2345f', '#3cc9b7', '#ffd23f'].forEach((c, i) => {
    const x = -0.52 + i * 0.12, z = 0.63 + i * 0.045;
    parasol(k, x, BEACH, z, c, 1.2);
    k.add(box(), '#fff1c0', xf(x + 0.05, BEACH + 0.005, z + 0.02, [0.022, 0.004, 0.056], [0, 0.2, 0]));
  });
  // The circle passing round a bowl of peppers.
  for (let i = 0; i < 7; i++) {
    const a = (i / 7) * Math.PI * 2, x = 0.27 + Math.cos(a) * 0.075, z = 0.77 + Math.sin(a) * 0.06;
    crowd(k, BEACH, [[x, z, Math.PI - a, ['#e2345f', '#2b78c4', '#ffd23f', '#3cc9b7', '#ffffff', '#f47a2c', '#8a4fc0'][i]]], 1.15);
  }
  k.add(cyl(1, 1, 10), '#c9a26a', xf(0.27, BEACH + 0.004, 0.77, [0.03, 0.004, 0.026]));
  for (let i = 0; i < 6; i++) k.add(bead(), i % 2 ? '#7cc04a' : '#ffd23f', xf(0.27 + Math.cos(i) * 0.012, BEACH + 0.01, 0.77 + Math.sin(i) * 0.01, 0.006));
  // A hammock between two palms.
  for (const x of [-0.7, -0.6]) k.add(cyl(1, 1, 5), '#97724a', xf(x, BEACH + 0.035, 0.52, [0.005, 0.07, 0.005]));
  k.add(bead(), '#e2542c', xf(-0.65, BEACH + 0.034, 0.52, [0.04, 0.009, 0.014]));
  crowd(k, BEACH, [[-0.38, 0.77, 1.4, '#2b78c4'], [-0.2, 0.62, 1, '#ff7aa8'], [0.06, 0.56, 2.6, '#ffd23f'], [0.52, 0.62, 1.2, '#3cc9b7']], 1.2);
  kenney(k, 'pirate/chest.glb', 0.62, BEACH, 0.52, 0.035, -0.6, { footprint: false });
  kenney(k, 'pirate/boat-row-small.glb', 0.72, BEACH - 0.003, 0.34, 0.045, 2.2, { footprint: false, tilt: [0, 0.12] });

  // --- The dive dock, and huts on stilts
  const planks = (a: [number, number], b: [number, number], w: number, y: number) => {
    const A = v(a[0], y, a[1]), B = v(b[0], y, b[1]), len = A.distanceTo(B), n = Math.round(len / 0.024), ry = -Math.atan2(B.z - A.z, B.x - A.x);
    for (let i = 0; i < n; i++) {
      const p = A.clone().lerp(B, (i + 0.5) / n);
      k.add(box(), ['#c08a55', '#b07c4a', '#cc9862'][i % 3], xf(p.x, p.y, p.z, [len / n - 0.002, 0.009, w], [0, ry, 0]));
      if (i % 5 === 0) for (const s of [-1, 1]) k.add(cyl(1, 1, 5), '#7a5638', xf(p.x - Math.sin(-ry) * s * w * 0.42, 0.07, p.z + Math.cos(ry) * s * w * 0.42, [0.0055, 0.3, 0.0055]));
    }
  };
  k.footprint('structure', () => {
    planks([-0.06, 0.72], [-0.06, 1.18], 0.07, BEACH + 0.012);
    planks([-0.16, 1.16], [0.04, 1.16], 0.07, BEACH + 0.0125);
  });
  for (const z of [0.78, 0.95, 1.1]) lamp(k, -0.022, BEACH + 0.014, z, 0.07, '#7a5638');
  for (let i = 0; i < 5; i++) k.add(cyl(1, 1, 7), i % 2 ? '#ffd23f' : '#c8ccd4', xf(-0.14 + i * 0.014, BEACH + 0.028, 1.145, [0.0055, 0.026, 0.0055]));
  crowd(k, BEACH + 0.017, [[-0.07, 1.0, 1.57, '#26313c'], [0.0, 1.17, 0, '#26313c'], [-0.05, 0.86, -1.5, '#f47a2c']], 1.2);
  k.footprint('structure', () => planks([0.74, 0.44], [1.02, 0.6], 0.045, BEACH + 0.012));
  for (const [x, z, c] of [[0.95, 0.46, '#7fd6d0'], [1.08, 0.66, '#ff9d7a']] as const) {
    for (const a of [-1, 1]) for (const b of [-1, 1]) k.add(cyl(1, 1, 5), '#7a5638', xf(x + a * 0.05, 0.05, z + b * 0.05, [0.006, 0.32, 0.006]));
    k.add(block(0.15, 0.01, 0.15, 0.002), '#c08a55', xf(x, BEACH + 0.012, z));
    palapa(k, x, BEACH + 0.017, z, 0.07, { walls: c });
  }
  const boat = Kit.model((m) => m.group(xf(0, 0.024, 0), () => {
    rowboat(m, '#ffffff', '#c9955c');
    m.add(box(), '#2f9fd0', xf(-0.012, 0.055, 0, [0.06, 0.003, 0.036]));
    for (const a of [-0.038, 0.014]) for (const s of [-1, 1]) m.add(cyl(1, 1, 4), '#c8ccd4', xf(a, 0.035, s * 0.015, [0.0013, 0.042, 0.0013]));
    m.add(block(0.012, 0.02, 0.01, 0.002), '#3a3f48', xf(-0.057, 0.016, 0));
    crowd(m, 0.012, [[-0.03, 0, 0, '#26313c'], [0.005, 0, 0, '#f47a2c']], 0.85);
  }));
  bob(k, boat, 0.2, 0, 1.08, { ry: 0.2, amp: 0.004, roll: 0.03, s: 1.6, sea: true });

  // --- The sign: a bitcoin on a post at the front of the beach, facing the camera
  const sx = 0.26, sz = 0.6, r = 0.105, cy = BEACH + 0.2;
  k.footprint('structure', () => k.add(cyl(1, 1, 8), C.woodDark, xf(sx, BEACH + 0.1, sz - 0.02, [0.011, 0.2, 0.011])));
  k.group(xf(sx, cy, sz, 1, [-0.3, 0, 0]), () => {
    k.add(cyl(1, 1, 32), BTC, xf(0, 0, 0, [r * 1.06, 0.022, r * 1.06], [Math.PI / 2, 0, 0]));
    k.part(() => {
      const face = new Mesh(new CircleGeometry(1, 40), new MeshStandardMaterial({ map: bitcoinFace(), emissiveMap: bitcoinFace(), emissive: '#ffffff', emissiveIntensity: 0.25, roughness: 0.6 }));
      return { object: face };
    }, xf(0, 0, 0.0118, r));
  });
  flag(k, 0.02, HIGH, 0.16, { poleHeight: 0.2, width: 0.09, height: 0.055, stripes: ['#0073cf', '#fff', '#0073cf'], horizontal: true });
}
