import { BufferAttribute, BufferGeometry, CylinderGeometry } from 'three';
import { C, Kit, TOP, along, arcade, archBridge, awayFrom, bead, bench, block, box, bus, cableCar, car, cone, crowd, cyl, fanPalm, fountain, hash, house, lamp, leafy, massif, traffic, paving, pennant, puck, rbox, rectOutline, river, road, scatter, slimCypress, stall, towerBlock, v, xf } from '../kit';

/**
 * Santiago: the Andes white behind, Costanera's glass tower over the business
 * district, San Cristóbal with its statue and cable car, the Mapocho, and the
 * Plaza de Armas with its cathedral and palms.
 */
export function santiago(k: Kit) {
  puck(k, { radius: 0.98, top: '#9cc460' });
  const height = massif(k, {
    ridges: [
      [[-0.84, -0.36, 0.24], [-0.62, -0.58, 0.56], [-0.42, -0.66, 0.74], [-0.2, -0.66, 0.6], [0.04, -0.7, 0.86], [0.26, -0.66, 0.62], [0.5, -0.6, 0.72], [0.7, -0.46, 0.44], [0.86, -0.26, 0.2]],
      [[0.04, -0.7, 0.86], [0.02, -0.46, 0.4]], [[-0.42, -0.66, 0.74], [-0.46, -0.48, 0.42]], [[0.5, -0.6, 0.72], [0.46, -0.44, 0.4]],
    ],
    bounds: [-0.98, 0.98, -0.97, -0.08], slope: 2.1, foot: 0.06, snow: 0.4, grass: 0.1, rough: [0.13, 0.06],
    rock: ['#a8765a', '#96654c', '#b98a6c'], grassPaint: ['#a9b05a', '#b8b864', '#94ab50'],
  });
  // San Cristóbal: a wooded hill in front of the range.
  const [hx, hz] = [0.52, -0.16];
  const cerro = massif(k, {
    ridges: [[[hx - 0.16, hz - 0.03, 0.18], [hx, hz, 0.29], [hx + 0.14, hz + 0.03, 0.16]]],
    bounds: [0.1, 0.94, -0.52, 0.2], slope: 1.15, foot: 0.12, grass: 2, rough: [0.05, 0.03], grassPaint: ['#6aa142', '#7bb04a', '#8bb850'],
  });
  const hy = TOP + cerro(hx, hz);
  k.footprint('structure', () => {
    k.add(cyl(0.9, 1, 14), '#d9cdb4', xf(hx, hy + 0.005, hz, [0.055, 0.03, 0.055]));
    k.add(cyl(0.7, 1, 10), '#efe9dc', xf(hx, hy + 0.045, hz, [0.022, 0.06, 0.022]));
    k.add(cone(12), '#ffffff', xf(hx, hy + 0.07, hz, [0.021, 0.12, 0.021]));
    k.add(bead(), '#ffffff', xf(hx, hy + 0.152, hz, [0.013, 0.021, 0.011]));
    k.add(bead(), '#ffffff', xf(hx, hy + 0.179, hz, 0.0085));
    for (const s of [-1, 1]) k.add(cyl(1, 1, 5), '#ffffff', along(v(hx, hy + 0.163, hz), v(hx + s * 0.034, hy + 0.146, hz + 0.014), 0.0042));
  });
  const stA = v(0.79, TOP + 0.09, 0.1), stB = v(hx + 0.06, hy + 0.08, hz + 0.045);
  k.footprint('structure', () => { k.add(block(0.07, 0.07, 0.06, 0.004), '#f3ead8', xf(0.79, TOP + 0.035, 0.1)); k.add(block(0.084, 0.01, 0.074, 0.002), '#c4532c', xf(0.79, TOP + 0.074, 0.1)); });
  k.add(cyl(1, 1, 6), '#7a828a', xf(stB.x, stB.y - 0.04, stB.z, [0.004, 0.1, 0.004]));
  k.add(cyl(1, 1, 6), '#7a828a', xf(stA.x, stA.y - 0.02, stA.z, [0.004, 0.06, 0.004]));
  for (let i = 0; i < 8; i++) {
    const on = (t: number) => stA.clone().lerp(stB, t).add(v(0, -Math.sin(Math.PI * t) * 0.025, 0));
    k.add(cyl(1, 1, 4), '#4a4f58', along(on(i / 8), on((i + 1) / 8), 0.002));
  }
  cableCar(k, stA, stB, 0.025, '#ffb21f', 0.05);

  // --- The Mapocho, stone-walled, with bridges
  const y = TOP + 0.012;
  const mapocho = [v(-0.98, y, 0.17), v(-0.5, y, 0.2), v(0.0, y, 0.24), v(0.45, y, 0.23), v(0.98, y, 0.3)];
  river(k, mapocho, 0.11, '#8fae9c', 1, '#b8ae9c');
  archBridge(k, v(-0.02, TOP + 0.012, 0.13), v(-0.02, TOP + 0.012, 0.345), 0.075, 0.045, '#d9cdb4');
  archBridge(k, v(0.5, TOP + 0.012, 0.13), v(0.5, TOP + 0.012, 0.345), 0.06, 0.04, '#c4532c');

  // --- The business district under Costanera
  paving(k, rectOutline(-0.5, -0.05, 0.62, 0.32, 0.06), TOP, '#c6c3bb');
  costanera(k, -0.46, -0.06);
  for (const [x, z, w, h, wall, glass, skin, top] of [
    [-0.68, -0.12, 0.1, 0.42, '#dfe5ea', '#5f9cc4', 'curtain', 'pad'], [-0.58, -0.17, 0.09, 0.32, '#e8dcc8', '#4f8fb8', 'grid', 'plant'], [-0.31, -0.13, 0.1, 0.5, '#cfd8de', '#7fb8d6', 'bands', 'plant'],
    [-0.2, -0.06, 0.09, 0.32, '#b7604a', '#4a7fa4', 'grid', 'garden'], [-0.74, 0.02, 0.09, 0.27, '#f1ece0', '#5f9cc4', 'bands', 'garden'], [-0.6, 0.05, 0.09, 0.2, '#8fa3b0', '#a4d4ea', 'curtain', 'plant'], [-0.32, 0.04, 0.09, 0.2, '#efe6d4', '#4f8fb8', 'grid', 'plant'],
  ] as const) towerBlock(k, x, TOP, z, { w, d: w * 0.9, h, wall, glass, skin, top, ry: 0.06 });
  // The Costanera Norte along the river.
  const north = [v(-0.98, TOP + 0.008, 0.095), v(-0.5, TOP + 0.008, 0.115), v(-0.02, TOP + 0.008, 0.11)];

  // --- Plaza de Armas: the cathedral, the arcades, the palms
  paving(k, rectOutline(-0.05, 0.6, 0.5, 0.36), TOP, '#e2d4b8');
  for (let i = 0; i < 6; i++) k.add(box(), '#cdbb98', xf(-0.05, TOP + 0.0068, 0.47 + i * 0.052, [0.48, 0.001, 0.003]));
  k.footprint('structure', () => k.group(xf(-0.42, TOP, 0.57, 1.1, [0, Math.PI / 2 - 0.15, 0]), () => {
    k.add(block(0.17, 0.1, 0.2, 0.003), '#e9dcc0', xf(0, 0.05, -0.05));
    for (const s of [-1, 1]) k.add(block(0.1, 0.006, 0.2, 0.002), '#b5583a', xf(s * 0.043, 0.117, -0.05, 1, [0, 0, -s * 0.38]));
    for (const s of [-1, 1]) {
      k.add(block(0.046, 0.18, 0.046, 0.003), '#f3e8d0', xf(s * 0.07, 0.09, 0.052));
      k.add(block(0.036, 0.04, 0.036, 0.002), '#f3e8d0', xf(s * 0.07, 0.2, 0.052));
      k.add(box(), '#4a3a34', xf(s * 0.07, 0.2, 0.0705, [0.012, 0.026, 0.002]));
      k.add(box(), C.windowBlue, xf(s * 0.07, 0.12, 0.0755, [0.014, 0.03, 0.002]), 'glass');
      k.add(bead(), '#c9b890', xf(s * 0.07, 0.224, 0.052, [0.019, 0.022, 0.019]));
      k.add(cone(6), '#c9b890', xf(s * 0.07, 0.243, 0.052, [0.006, 0.03, 0.006]));
    }
    k.add(block(0.098, 0.115, 0.03, 0.002), '#efe2c6', xf(0, 0.0575, 0.058));
    k.add(cone(4), '#efe2c6', xf(0, 0.115, 0.058, [0.066, 0.036, 0.02], [0, Math.PI / 4, 0]));
    for (const [x, h] of [[0, 0.056], [-0.032, 0.042], [0.032, 0.042]]) { k.add(box(), '#5a3a28', xf(x, h / 2, 0.074, [0.018, h, 0.002])); k.add(cyl(1, 1, 10), '#5a3a28', xf(x, h, 0.074, [0.009, 0.002, 0.009], [Math.PI / 2, 0, 0])); }
    k.add(cyl(1, 1, 14), C.windowBlue, xf(0, 0.09, 0.074, [0.012, 0.003, 0.012], [Math.PI / 2, 0, 0]), 'glass');
    for (let i = 0; i < 4; i++) k.add(cyl(1, 1, 6), '#fff8e8', xf(-0.045 + i * 0.03, 0.035, 0.077, [0.004, 0.07, 0.004]));
  }));
  // Post office and town hall across the top of the square.
  for (const [x, w, wall] of [[-0.17, 0.2, '#f2dcb8'], [0.09, 0.24, '#e9a088']] as const) {
    k.footprint('structure', () => { arcade(k, x, TOP, 0.44, { w, h: 0.05, d: 0.09, n: Math.round(w / 0.03), wall: '#fbf3e2', lit: true, dark: '#e8b878' }); });
    house(k, x, TOP + 0.052, 0.435, { w: w - 0.004, d: 0.085, floors: 2, h: 0.09, bays: Math.round(w / 0.034), kind: 'hip', wall, roof: '#8f4a3a', door: C.woodDark });
    if (w > 0.2) k.footprint('structure', () => {
      k.add(block(0.04, 0.09, 0.04, 0.002), '#fbf3e2', xf(x, TOP + 0.2, 0.44)); k.add(cyl(1, 1, 12), '#ffffff', xf(x, TOP + 0.215, 0.461, [0.013, 0.002, 0.013], [Math.PI / 2, 0, 0]), 'glass');
      k.add(box(), '#2a2420', xf(x, TOP + 0.219, 0.4625, [0.0016, 0.01, 0.001])); k.add(cone(4), '#5a7a72', xf(x, TOP + 0.245, 0.44, [0.034, 0.045, 0.034], [0, Math.PI / 4, 0]));
    });
  }
  fountain(k, -0.05, TOP + 0.006, 0.63, 0.05, '#efe4cc');
  [[-0.2, 0.56], [-0.21, 0.7], [0.1, 0.56], [0.11, 0.7], [-0.05, 0.75], [-0.13, 0.63], [0.03, 0.63]].forEach(([x, z], i) => fanPalm(k, x, TOP, z, 0.19 + hash(i, 1) * 0.05, i * 3));
  stall(k, 0.14, TOP + 0.006, 0.63, '#c4322a', { ry: -0.4 });
  stall(k, -0.13, TOP + 0.006, 0.745, '#2f86b8', { ry: 0.2 });
  bench(k, -0.17, TOP + 0.006, 0.66, 1.2); bench(k, 0.06, TOP + 0.006, 0.74, -0.4);
  crowd(k, TOP + 0.006, [[-0.27, 0.6, 3, '#e2345f'], [-0.27, 0.54, 2.6, '#2b78c4'], [-0.11, 0.55, 1, '#ffd23f'], [0.02, 0.56, -1, '#ffffff'], [0.05, 0.69, 2, '#4fa83a'], [-0.09, 0.71, 0.4, '#f47a2c'], [0.16, 0.7, 1.6, '#8a4fc0'], [-0.02, 0.52, 1.6, '#3cc9b7']], 1.25);
  // A cueca: two dancers with white handkerchiefs, turning about each other.
  k.part(() => {
    const object = Kit.model((m) => {
      crowd(m, 0, [[-0.017, 0, 0, '#c4322a'], [0.017, 0, 3.14, '#26262b']], 1.4);
      m.add(cone(9), '#c4322a', xf(-0.017, 0, 0, [0.017, 0.032, 0.017]));
      for (const s of [-1, 1]) m.add(box(), '#ffffff', xf(s * 0.017, 0.078, 0.008, [0.009, 0.009, 0.002], [0, 0, 0.5]));
    });
    return { object, update: (t) => { object.rotation.y = t * 1.1; object.position.y = Math.abs(Math.sin(t * 5)) * 0.005; } };
  }, xf(0.02, TOP + 0.006, 0.8));
  pennant(k, 0.24, TOP, 0.52, ['#ffffff', '#d52b1e'], 0.22, 0.085, true);
  k.add(box(), '#1f4fa8', xf(0.253, TOP + 0.207, 0.52, [0.026, 0.0264, 0.0035]));

  // --- Bellavista's painted houses on the right, and the streets
  const alameda = [v(-0.98, TOP + 0.008, 0.36), v(-0.5, TOP + 0.008, 0.365), v(0.2, TOP + 0.008, 0.37), v(0.4, TOP + 0.008, 0.42), v(0.98, TOP + 0.008, 0.43)];
  const cross = [v(0.31, TOP + 0.0075, 0.39), v(0.3, TOP + 0.0075, 0.6), v(0.25, TOP + 0.0075, 0.98)];
  road(k, cross, 0.055); road(k, alameda, 0.065); road(k, north, 0.045, { fit: true });
  const paints = ['#f0803c', '#3ca0b8', '#f6cf4a', '#d8486a', '#7cb85a', '#8a5fb0', '#f3e3c0'];
  ([[0.4, 0.54, 0.1], [0.51, 0.54, 0.02], [0.62, 0.54, 0], [0.73, 0.53, -0.05], [0.4, 0.69, 0.1], [0.51, 0.69, 0], [0.62, 0.67, -0.1], [-0.68, 0.47, 0.05], [-0.8, 0.45, 0.08], [-0.6, 0.63, 0.3]] as const).forEach(([x, z, ry], i) =>
    house(k, x, TOP, z, { w: 0.1, d: 0.085, floors: 1 + (i % 2 ? 1 : 0) + (i % 5 === 0 ? 1 : 0), ry, kind: i % 3 === 1 ? 'flat' : 'gable', wall: paints[i % 7], roof: i % 3 === 1 ? '#fff4dc' : '#b5583a', pitch: 0.45, door: '#5a3a28', awning: i % 3 === 0 ? '#c4322a' : undefined, shop: i % 3 === 0, boxes: i % 2 === 0, bays: 3 }));
  crowd(k, TOP, [[0.42, 0.61, 1, '#ffd23f'], [0.56, 0.61, 2, '#e2345f'], [0.67, 0.6, 0.4, '#2b78c4'], [0.45, 0.76, 1.6, '#ffffff'], [-0.66, 0.54, 1.4, '#f47a2c']], 1.2);
  const lift = (pts: typeof alameda, dz: number) => pts.slice(0).map((p, i, a) => (i === 0 || i === a.length - 1 ? p.clone().setX(p.x * 0.92) : p.clone()).add(v(0, 0.002, dz)));
  traffic(k, Kit.model((m) => bus(m, '#d8342c')), lift(alameda, 0.016), { speed: 0.09 });
  traffic(k, Kit.model((m) => car(m, '#ffd23f', { kind: 'taxi' })), lift(alameda, -0.016).reverse(), { speed: 0.12 });
  for (const [x, z] of [[-0.3, 0.315], [0.12, 0.32], [0.28, 0.33], [-0.55, 0.31], [0.35, 0.62], [0.33, 0.78], [0.68, 0.48]]) lamp(k, x, TOP, z, 0.09);
  // Vines on the valley floor at the front.
  for (let r = 0; r < 5; r++) for (let i = 0; i < 9; i++) {
    const x = -0.66 + i * 0.042 + r * 0.02, z = 0.74 + r * 0.034 - i * 0.004;
    if (Math.hypot(x, z) > 0.88 || x > -0.24) continue;
    k.add(cyl(1, 1, 4), '#7a5638', xf(x, TOP + 0.01, z, [0.0018, 0.02, 0.0018]));
    k.add(bead(), (i + r) % 2 ? '#5f9a3a' : '#74ad46', xf(x, TOP + 0.022, z, [0.02, 0.011, 0.009]));
    if ((i + r) % 3 === 0) k.add(bead(), '#6a3a7a', xf(x, TOP + 0.017, z + 0.008, 0.005));
  }

  // --- Trees: pines and scrub on the hill, planes along the river
  scatter(k, 330, [0.12, 0.92, -0.46, 0.18], (x, z, i) => (i % 4 ? leafy(k, x, TOP + Math.max(cerro(x, z), height(x, z), 0) - 0.008, z, 0.07 + hash(i, 3) * 0.03, i, ['#5b9a3a', '#6aa842', '#4f8a38']) : slimCypress(k, x, TOP + Math.max(cerro(x, z), 0) - 0.005, z, 0.1)), { gap: 0.05, clear: 0.01, keep: (x, z) => cerro(x, z) > 0.015 && cerro(x, z) + 0.01 > height(x, z) });
  const clear = [awayFrom(mapocho, 0.085), awayFrom(alameda, 0.05), awayFrom(cross, 0.045), awayFrom(north, 0.04)];
  scatter(k, 420, [-0.92, 0.92, -0.25, 0.94], (x, z, i) => leafy(k, x, TOP, z, 0.08 + hash(i, 6) * 0.03, i), { seed: 9, gap: 0.052, clear: 0.015, keep: (x, z) => clear.every((f) => f(x, z)) && height(x, z) < 0.01 && cerro(x, z) < 0.01 && !(x > -0.31 && x < 0.21 && z > 0.4 && z < 0.86) && !(x < -0.2 && x > -0.7 && z > 0.69 && z < 0.87) && !(x < -0.18 && z < 0.12) });
}

/**
 * A tapering prism with a rounded-square cross-section (a squircle), unit
 * height from y = 0: `bottom` and `top` are half-widths.
 */
function squircleTaper(bottom: number, top: number, segments = 32): BufferGeometry {
  const g = new CylinderGeometry(1, 1, 1, segments, 1, false).translate(0, 0.5, 0);
  const pos = g.attributes.position as BufferAttribute;
  for (let i = 0; i < pos.count; i++) {
    const px = pos.getX(i);
    const pz = pos.getZ(i);
    const r = Math.hypot(px, pz);
    if (r < 1e-6) continue;
    const a = Math.atan2(pz, px);
    // Superellipse radius for this angle: square with softly rounded corners.
    const n = 5;
    const sq = Math.pow(Math.pow(Math.abs(Math.cos(a)), n) + Math.pow(Math.abs(Math.sin(a)), n), -1 / n);
    const half = bottom + (top - bottom) * pos.getY(i);
    pos.setX(i, Math.cos(a) * sq * half * r);
    pos.setZ(i, Math.sin(a) * sq * half * r);
  }
  g.computeVertexNormals();
  return g;
}

/**
 * Gran Torre Costanera: a smooth rounded-square glass tower tapering as it
 * rises, thin floor bands that light up at night, and its open crown, where
 * the glass walls run on past the roof in separate panes around a bare frame.
 */
function costanera(k: Kit, x: number, z: number) {
  const h = 1.0;
  const bottom = 0.082;
  const top = 0.058;
  const half = (t: number) => bottom + (top - bottom) * t;
  k.footprint('structure', () => {
    k.group(xf(x, TOP, z, 1, [0, 0.4, 0]), () => {
      k.add(squircleTaper(bottom, top), '#6f8fac', xf(0, 0, 0, [1, h, 1]));
      // Floor bands: lighter glass by day, lit floors at night.
      const floors = 16;
      for (let i = 1; i < floors; i++) {
        const t = i / floors;
        const w = half(t) + 0.003;
        k.add(squircleTaper(w, w, 24), '#a9c3d8', xf(0, t * h - 0.006, 0, [1, 0.012, 1]), 'glass');
      }
      // The crown: panes standing free above the roof, leaning out a little, around a dark frame.
      const w = top * 2;
      k.add(rbox(w * 0.6, 0.06, w * 0.6, 0.01), '#4a5058', xf(0, h + 0.03, 0));
      for (let side = 0; side < 4; side++) {
        k.group(xf(0, h, 0, 1, [0, (side * Math.PI) / 2, 0]), () => {
          for (const [u, tall] of [[-0.32, 0.08], [0, 0.11], [0.32, 0.07]] as const) {
            k.add(rbox(w * 0.28, tall, 0.007, 0.003), '#8fb0cb', xf(u * w, tall / 2, w / 2 - 0.004, 1, [-0.1, 0, 0]));
          }
        });
      }
      for (let i = 0; i < 4; i++) {
        const a = (i / 4) * Math.PI * 2 + Math.PI / 4;
        k.add(cyl(1, 1, 4), '#3a3f47', xf(Math.cos(a) * w * 0.38, h + 0.055, Math.sin(a) * w * 0.38, [0.004, 0.11, 0.004]));
      }
    });
  });
}
