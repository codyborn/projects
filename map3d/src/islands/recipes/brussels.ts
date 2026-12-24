import { CatmullRomCurve3, Vector2 } from 'three';
import { convoy, C, Kit, TOP, arcade, bead, bench, block, box, cone, crowd, cyl, hash, house, lamp, leafy, lobe, mover, parasol, path, paving, person, puck, rails, rectOutline, scatter, slab, sphere, stall, tram, v, xf, along, awayFrom, car, type Paint } from '../kit';

const STONE = '#ece0c4';
const SLATE = '#4f5c70';
const GOLD = '#e8b83a';

/**
 * Brussels: the Grand-Place with its flower carpet laid out, the town hall's
 * openwork spire, gilded guildhalls down both sides, the Atomium behind and
 * the tram along the front.
 */
export function brussels(k: Kit) {
  puck(k, { radius: 0.97, top: '#8fca58' });
  const y = TOP;

  // --- The square: cobbles laid in bands
  paving(k, rectOutline(-0.08, -0.08, 1.12, 0.62), y, '#b9b0a2');
  for (let i = 0; i < 11; i++) k.add(box(), '#a49b8d', xf(-0.08, y + 0.0066, -0.02 + (i - 5) * 0.052, [1.1, 0.0008, 0.004]));
  for (let i = 0; i < 9; i++) k.add(box(), '#a49b8d', xf(-0.08 + (i - 4) * 0.12, y + 0.0066, -0.08, [0.004, 0.0008, 0.6]));

  townHall(k, -0.1, y, -0.43);
  // Guildhalls either side, no two gables alike.
  const paints = ['#f0dfb8', '#e2c9a0', '#f6ead0', '#d9b48c', '#efe3c8', '#e8cfa8'];
  for (let i = 0; i < 5; i++) {
    guildhall(k, -0.66 + i * 0.006, y, -0.3 + i * 0.105, Math.PI / 2, i, paints[i]);
    guildhall(k, 0.5 - i * 0.006, y, -0.3 + i * 0.105, -Math.PI / 2, i + 3, paints[(i + 3) % 6]);
  }

  // --- The flower carpet
  const fx = -0.08, fz = -0.06, W = 0.52, D = 0.24;
  k.add(box(), '#5aa03e', xf(fx, y + 0.008, fz, [W + 0.02, 0.006, D + 0.02]));
  const NX = 34, NZ = 16;
  for (let i = 0; i < NX; i++) for (let j = 0; j < NZ; j++) {
    const u = ((i + 0.5) / NX) * 2 - 1, w = ((j + 0.5) / NZ) * 2 - 1, px = u * W, pz = w * D;
    const edge = Math.max(Math.abs(u), Math.abs(w));
    // Three medallions in a scrolled border.
    const c = [-0.32, 0, 0.32].map((m) => ({ d: Math.hypot(px - m, pz), a: Math.atan2(pz, px - m) })).sort((a, b) => a.d - b.d)[0];
    const petal = 0.13 + 0.045 * Math.cos(c.a * 6);
    const paint = edge > 0.88 ? ['#e2345f', '#ffd23f'][(i + j) % 2] : c.d < 0.05 ? '#ffd23f' : c.d < petal ? '#e8432c' : c.d < petal + 0.04 ? '#ffffff' : Math.sin(px * 30) * Math.cos(pz * 30) > 0.25 ? '#b05ac8' : '#ff9ec4';
    k.add(box(), paint, xf(fx + px / 2, y + 0.0125, fz + pz / 2, [W / NX - 0.0012, 0.006, D / NZ - 0.0012]));
  }
  crowd(k, y + 0.006, [[-0.4, 0.0, 0.1, '#2b78c4'], [-0.41, -0.09, 0, '#e2345f'], [-0.27, 0.105, 1.5, '#ffd23f'], [-0.2, 0.11, 1.7, '#ffffff'], [-0.02, 0.105, 1.5, '#3cc9b7'], [0.05, 0.11, 1.4, '#8a4fc0'], [0.24, 0.03, 3.1, '#f47a2c'], [0.25, -0.1, 3.0, '#2b78c4'], [-0.1, -0.225, -1.5, '#ffffff'], [0.1, -0.22, -1.6, '#e2345f']], 1.25);
  for (const [x, z, c] of [[-0.51, -0.15, '#c4322a'], [-0.5, 0.02, '#3a7a4a'], [-0.51, 0.13, '#c4322a'], [0.36, -0.13, '#2f5fa8'], [0.35, 0.04, '#c4322a'], [0.36, 0.15, '#2f5fa8']] as const) parasol(k, x, y + 0.005, z, c, 1.05);
  for (const x of [-0.42, 0.27]) for (const z of [-0.24, 0.17]) lamp(k, x, y + 0.005, z, 0.105);

  // --- The street and its tram
  const street = [v(-0.98, y + 0.006, 0.34), v(-0.5, y + 0.006, 0.36), v(0, y + 0.006, 0.38), v(0.5, y + 0.006, 0.36), v(0.98, y + 0.006, 0.27)];
  path(k, street, 0.115, '#9a948c');
  const track = new CatmullRomCurve3([v(-0.8, y + 0.012, 0.35), ...street.slice(1, 4).map((p) => p.clone().setY(y + 0.012)), v(0.8, y + 0.012, 0.31)]).getSpacedPoints(50);
  rails(k, track, 0.032);
  const unit = Kit.model((m) => m.group(xf(0, 0, 0, 0.42), () => tram(m, { body: '#c9ccd2', upper: '#a98a5a' })));
  convoy(k, [0, 1].map(() => ({ model: unit, length: 0.15 })), track.map((p) => p.clone().setY(y + 0.017)), { speed: 0.075 });

  // --- In front: waffles, the little fountain boy, a comic-strip wall, a park
  paving(k, lobe(k, -0.42, 0.58, 0.34, 0.14, 0.8, 44), y, '#d8ceb8');
  waffles(k, -0.52, y + 0.005, 0.56);
  crowd(k, y + 0.006, [[-0.5, 0.63, 1.5, '#e2345f'], [-0.46, 0.65, 1.8, '#2b78c4'], [-0.55, 0.66, 1.2, '#ffd23f'], [-0.24, 0.6, 1.4, '#ffffff'], [-0.18, 0.62, 2.2, '#3cc9b7'], [-0.29, 0.63, 1.1, '#8a4fc0']], 1.25);
  manneken(k, -0.24, y + 0.004, 0.52);
  stall(k, -0.38, y + 0.005, 0.53, '#7a4a2a', { goods: ['#5a3220', '#8a5a36', '#f4e6d0'], s: 1.15 });
  house(k, 0.14, y, 0.55, { w: 0.14, floors: 3, h: 0.17, kind: 'front', wall: '#c98a6a', roof: SLATE, shop: true, awning: '#2f5fa8', boxes: true, ry: 0.05 });
  comicWall(k, 0.14, y, 0.55);
  house(k, 0.29, y, 0.54, { w: 0.13, floors: 3, h: 0.155, kind: 'front', wall: '#f0e2c4', roof: '#8a4a3a', shop: true, awning: '#3a7a4a', ry: -0.05 });
  house(k, -0.78, y, 0.5, { w: 0.12, floors: 2, h: 0.125, kind: 'gable', wall: '#d9a07a', roof: SLATE, ry: 0.3, chimney: true, boxes: true });
  // Parc: gravel walks and a round bed.
  const park = [v(0.42, y + 0.004, 0.5), v(0.56, y + 0.004, 0.58), v(0.7, y + 0.004, 0.5)];
  path(k, park, 0.04, '#e6d8b4', { fit: false });
  path(k, [v(0.56, y + 0.0045, 0.58), v(0.44, y + 0.0045, 0.7), v(0.2, y + 0.0045, 0.75), v(-0.1, y + 0.0045, 0.74), v(-0.26, y + 0.0045, 0.66)], 0.04, '#e6d8b4', { fit: false });
  bench(k, 0.5, y, 0.5, -0.4); bench(k, 0.63, y, 0.6, 2.8);
  crowd(k, y + 0.004, [[0.6, 0.55, 2, '#f47a2c'], [0.32, 0.72, 0.2, '#e2345f'], [0.02, 0.75, 3, '#2b78c4']], 1.25);

  // --- The Atomium, over the trees at the back right
  atomium(k, 0.66, y, -0.5);
  const lane = [v(0.62, y + 0.0065, 0.33), v(0.66, y + 0.0065, 0.05), v(0.67, y + 0.0065, -0.2), v(0.66, y + 0.0065, -0.36)];
  path(k, lane, 0.055, '#9a948c', { fit: false });
  mover(k, Kit.model((m) => m.group(xf(0, 0, 0, 0.85), () => car(m, '#d8342c'))), lane.slice(1).map((p) => p.clone().setY(y + 0.009)), { speed: 0.05 });

  const clear = [awayFrom(street, 0.1), awayFrom(lane, 0.06), awayFrom(park, 0.055)];
  scatter(k, 700, [-0.95, 0.95, -0.92, 0.88], (x, z, i) => leafy(k, x, y, z, 0.1 + hash(i, 8) * 0.05, i, ['#5b9a3a', '#6fae44', '#7dbb4c']), {
    gap: 0.09, clear: 0.04, clump: 0.25,
    keep: (x, z) => clear.every((f) => f(x, z)) && !(x > -0.66 && x < 0.5 && z > -0.4 && z < 0.4) && Math.hypot((x + 0.42) / 0.37, (z - 0.58) / 0.17) > 1 && Math.hypot(x - 0.66, z + 0.5) > 0.17 && !(z > 0.7 && z < 0.8 && x < 0.44 && x > -0.3),
  });
}

/** The gothic town hall: arcade, rows of niches, steep roof with dormers, and the spire with St Michael. */
function townHall(k: Kit, x: number, y: number, z: number) {
  k.footprint('structure', () => k.group(xf(x, y, z), () => {
    const w = 0.7, d = 0.16, h = 0.19;
    k.add(block(w, h, d, 0.003), STONE, xf(0, h / 2, 0));
    arcade(k, 0, 0, d / 2 + 0.008, { w: w - 0.01, h: 0.062, d: 0.03, n: 17, wall: '#f3e9d0', dark: '#5a4638' });
    for (let i = 0; i < 17; i++) for (const [wy, wh] of [[0.092, 0.036], [0.146, 0.04]]) {
      const wx = -0.345 + (i + 0.5) * 0.0406;
      if (Math.abs(wx) < 0.05) continue;
      k.add(box(), '#fffaf0', xf(wx, wy, d / 2 + 0.001, [0.022, wh + 0.006, 0.005]));
      k.add(box(), C.windowBlue, xf(wx, wy, d / 2 + 0.0025, [0.0155, wh, 0.005]), 'glass');
      k.add(cone(4), '#fffaf0', xf(wx, wy + wh / 2 + 0.002, d / 2 + 0.002, [0.013, 0.013, 0.004], [0, Math.PI / 4, 0]));
      if (i < 16) k.add(cyl(1, 1, 5), '#fffaf0', xf(wx + 0.0203, 0.13, d / 2 + 0.004, [0.0026, 0.12, 0.0026]));
    }
    for (const s of [-1, 1]) for (let i = 0; i < 3; i++) k.add(box(), C.windowBlue, xf(s * (w / 2 + 0.001), 0.13, -0.05 + i * 0.05, [0.004, 0.05, 0.018]), 'glass');
    k.add(box(), '#fffaf0', xf(0, h + 0.003, 0, [w + 0.01, 0.008, d + 0.01]));
    // The roof, with rows of little dormers.
    const face = [[-d / 2, 0], [d / 2, 0], [0, 0.125]].map(([a, b]) => new Vector2(a, -b));
    k.add(slab(face, -w / 2, w / 2, 0).rotateX(Math.PI / 2), SLATE, xf(0, h + 0.006, 0, 1, [0, Math.PI / 2, 0]));
    for (let r = 0; r < 3; r++) for (let i = 0; i < 12 - r; i++) {
      const dx = (i - (11 - r) / 2) * 0.054;
      if (Math.abs(dx) < 0.05) continue;
      const t = 0.2 + r * 0.24;
      k.add(box(), STONE, xf(dx, h + 0.01 + t * 0.125, (d / 2) * (1 - t), [0.012, 0.016, 0.018]));
      k.add(box(), '#ffcf7a', xf(dx, h + 0.01 + t * 0.125, (d / 2) * (1 - t) + 0.0095, [0.007, 0.01, 0.001]), 'glass');
      k.add(cone(4), '#6a7688', xf(dx, h + 0.017 + t * 0.125, (d / 2) * (1 - t), [0.012, 0.014, 0.014], [0, Math.PI / 4, 0]));
    }
    for (let i = 0; i < 26; i++) k.add(cone(4), '#fffaf0', xf(-w / 2 + (i / 25) * w, h + 0.006, d / 2 + 0.003, [0.0045, 0.02, 0.0045]));
    // Corner turrets.
    for (const s of [-1, 1]) for (const q of [-1, 1]) {
      k.add(cyl(1, 1, 8), STONE, xf((s * w) / 2, 0.13, (q * d) / 2, [0.017, 0.26, 0.017]));
      k.add(cone(8), SLATE, xf((s * w) / 2, 0.26, (q * d) / 2, [0.021, 0.08, 0.021]));
      k.add(bead(), GOLD, xf((s * w) / 2, 0.343, (q * d) / 2, 0.005));
    }
    // The belfry: square, then octagonal, then an openwork spire.
    const tz = d / 2 - 0.03;
    k.add(block(0.094, 0.36, 0.09, 0.002), '#f3e9d0', xf(0, 0.18, tz));
    k.add(box(), '#5a4638', xf(0, 0.024, tz + 0.0455, [0.03, 0.048, 0.003]));
    k.add(cone(4), '#5a4638', xf(0, 0.048, tz + 0.0455, [0.021, 0.02, 0.002], [0, Math.PI / 4, 0]));
    for (const wy of [0.11, 0.175, 0.24, 0.31]) for (const s of [-1, 1]) for (const ry of [0, Math.PI / 2, -Math.PI / 2]) k.group(xf(0, 0, tz, 1, [0, ry, 0]), () => {
      k.add(box(), '#fffaf0', xf(s * 0.019, wy, 0.0455, [0.018, 0.052, 0.003]));
      k.add(box(), C.windowBlue, xf(s * 0.019, wy, 0.0465, [0.012, 0.046, 0.003]), 'glass');
    });
    for (const a of [-1, 1]) for (const b of [-1, 1]) {
      k.add(cyl(1, 1, 6), '#fffaf0', xf(a * 0.047, 0.2, tz + b * 0.045, [0.007, 0.4, 0.007]));
      k.add(cone(6), '#fffaf0', xf(a * 0.047, 0.4, tz + b * 0.045, [0.009, 0.05, 0.009]));
    }
    k.add(box(), '#fffaf0', xf(0, 0.362, tz, [0.104, 0.008, 0.1]));
    let base = 0.366;
    for (const [r, hh] of [[0.037, 0.1], [0.028, 0.08], [0.019, 0.06]]) {
      k.add(cyl(0.92, 1, 8), STONE, xf(0, base + hh / 2, tz, [r * 0.8, hh, r * 0.8]));
      for (let i = 0; i < 8; i++) {
        const a = (i / 8) * Math.PI * 2 + Math.PI / 8;
        k.add(cyl(1, 1, 5), '#fffaf0', xf(Math.cos(a) * r, base + hh / 2, tz + Math.sin(a) * r, [0.003, hh, 0.003]));
        k.add(cone(5), '#fffaf0', xf(Math.cos(a) * r, base + hh, tz + Math.sin(a) * r, [0.005, 0.026, 0.005]));
        k.add(box(), '#ffcf7a', xf(Math.cos(a + 0.39) * r * 0.76, base + hh * 0.5, tz + Math.sin(a + 0.39) * r * 0.76, [0.002, hh * 0.6, r * 0.24], [0, -a - 0.39, 0]), 'glass');
      }
      base += hh;
      k.add(cyl(1, 1, 8), '#fffaf0', xf(0, base, tz, [r * 1.05, 0.006, r * 1.05]));
    }
    k.add(cone(8), STONE, xf(0, base, tz, [0.017, 0.15, 0.017]));
    k.add(bead(), GOLD, xf(0, base + 0.16, tz, [0.007, 0.016, 0.007]));
    for (const s of [-1, 1]) k.add(bead(), GOLD, xf(s * 0.009, base + 0.167, tz, [0.0095, 0.004, 0.003], [0, 0, s * 0.5]));
  }));
}

/** A guild house facing +z before `ry`: tall windows, gilding, and a scrolled gable. */
function guildhall(k: Kit, x: number, y: number, z: number, ry: number, i: number, wall: Paint) {
  k.footprint('structure', () => k.group(xf(x, y, z, 1, [0, ry, 0]), () => {
    const w = 0.098, d = 0.12, h = 0.175 + (i % 3) * 0.012;
    k.add(block(w, h, d, 0.002), wall, xf(0, h / 2, 0));
    for (let f = 0; f < 3; f++) for (let c = 0; c < 3; c++) {
      const wx = (c - 1) * 0.0285, wy = 0.03 + f * 0.056;
      k.add(box(), '#fffaf0', xf(wx, wy, d / 2 + 0.001, [0.021, 0.042, 0.004]));
      k.add(box(), f || c !== 1 ? C.windowBlue : '#5a3a28', xf(wx, wy, d / 2 + 0.0022, [0.0155, 0.037, 0.004]), f || c !== 1 ? 'glass' : 'solid');
      if (c < 2) k.add(cyl(1, 1, 5), i % 2 ? GOLD : '#fffaf0', xf(wx + 0.01425, wy + 0.003, d / 2 + 0.004, [0.0025, 0.046, 0.0025]));
    }
    for (const f of [0.058, 0.114, h]) k.add(box(), f === h ? GOLD : '#fffaf0', xf(0, f, d / 2 + 0.002, [w + 0.004, 0.005, 0.01]));
    // Gable outlines: scrolls, steps, a bell, a ship's stern.
    const g = [
      [[0.046, 0], [0.04, 0.02], [0.028, 0.026], [0.026, 0.05], [0.014, 0.056], [0.01, 0.075]],
      [[0.047, 0], [0.047, 0.016], [0.035, 0.016], [0.035, 0.033], [0.023, 0.033], [0.023, 0.05], [0.011, 0.05], [0.011, 0.07]],
      [[0.045, 0], [0.043, 0.014], [0.03, 0.03], [0.022, 0.052], [0.018, 0.066], [0.006, 0.076]],
      [[0.044, 0], [0.034, 0.018], [0.036, 0.04], [0.024, 0.048], [0.012, 0.066], [0.006, 0.068]],
    ][i % 4];
    const outline = [...g, ...g.map(([a, b]) => [-a, b]).reverse()].map(([a, b]) => new Vector2(a, -b));
    k.add(slab(outline, 0, 0.012, 0).rotateX(Math.PI / 2), wall, xf(0, h, d / 2 - 0.01));
    k.add(box(), '#fffaf0', xf(0, h + 0.024, d / 2 + 0.002, [0.02, 0.03, 0.003]));
    k.add(box(), C.windowBlue, xf(0, h + 0.024, d / 2 + 0.003, [0.014, 0.025, 0.003]), 'glass');
    for (const s of [-1, 1]) k.add(bead(), GOLD, xf(s * 0.043, h + 0.008, d / 2 - 0.002, 0.006));
    k.add(bead(), GOLD, xf(0, h + g[g.length - 1][1] + 0.007, d / 2 - 0.004, [0.006, 0.012, 0.006]));
    k.add(box(), GOLD, xf(0, 0.0835 - 0.0255, d / 2 + 0.0075, [0.05, 0.004, 0.002]));
    // Roof running back from the gable.
    for (const s of [-1, 1]) k.add(block(0.067, 0.006, d - 0.006, 0.002), i % 2 ? SLATE : '#9a4a34', xf(s * 0.024, h + 0.024, -0.005, 1, [0, 0, -s * 0.76]));
    k.add(slab([[-0.045, 0], [0.045, 0], [0, 0.044]].map(([a, b]) => new Vector2(a, -b)), 0, 0.004, 0).rotateX(Math.PI / 2), wall, xf(0, h, -d / 2));
  }));
}

/** Nine steel spheres on their tubes. */
function atomium(k: Kit, x: number, y: number, z: number) {
  const S = 0.155, r = 0.047;
  k.add(cyl(1, 1, 24), '#d8d2c4', xf(x, y + 0.005, z, [0.13, 0.01, 0.13]));
  k.footprint('structure', () => {
    // A cube balanced on one corner.
    const raw = [-1, 1].flatMap((a) => [-1, 1].flatMap((b) => [-1, 1].map((c) => v(a, b, c))));
    const q = raw.map((p) => {
      const u = v((p.x - p.z) / Math.SQRT2, (p.x + p.y + p.z) / Math.sqrt(3), (2 * p.y - p.x - p.z) / Math.sqrt(6)).applyAxisAngle(v(0, 1, 0), 0.35);
      return u.multiplyScalar(S * 0.92).add(v(x, y + S * 0.92 * Math.sqrt(3) + r + 0.012, z));
    });
    const mid = v(x, y + S * 0.92 * Math.sqrt(3) + r + 0.012, z);
    raw.forEach((a, i) => {
      raw.forEach((b, j) => { if (j > i && a.distanceTo(b) < 2.01) k.add(cyl(1, 1, 7), '#b9c2cc', along(q[i], q[j], 0.0095)); });
      k.add(cyl(1, 1, 7), '#b9c2cc', along(mid, q[i], 0.0095));
    });
    for (const p of [...q, mid]) {
      k.add(sphere(), '#dfe6ee', xf(p.x, p.y, p.z, r));
      k.add(cyl(1, 1, 18), '#8fc4e0', xf(p.x, p.y, p.z, [r * 1.006, 0.007, r * 1.006]), 'glass');
      for (const s of [-1, 1]) k.add(cyl(1, 1, 18), '#c3ccd6', xf(p.x, p.y + s * r * 0.5, p.z, [r * 0.875, 0.0022, r * 0.875]));
    }
    // Bipods under the lower spheres.
    q.filter((p) => p.y < mid.y - 0.03 && p.y > y + r * 2).forEach((p) => {
      const out = v(p.x - x, 0, p.z - z).normalize(), side = v(-out.z, 0, out.x);
      for (const s of [-1, 1]) k.add(cyl(1, 1, 5), '#9aa3ad', along(p, v(p.x, y, p.z).addScaledVector(side, s * 0.035).addScaledVector(out, -0.02), 0.0045));
    });
  });
  crowd(k, y + 0.01, [[x - 0.08, z + 0.09, 0.8, '#e2345f'], [x + 0.03, z + 0.115, 1.6, '#ffd23f'], [x + 0.06, z + 0.105, 1.9, '#2b78c4']], 1.15);
}

/** A waffle van with a waffle on the roof. */
function waffles(k: Kit, x: number, y: number, z: number) {
  k.footprint('structure', () => k.group(xf(x, y, z, 1.2, [0, 0.12, 0]), () => {
    k.add(block(0.105, 0.052, 0.05, 0.006), '#ffd98a', xf(0, 0.036, 0));
    k.add(box(), '#fff1c0', xf(0, 0.045, 0.0252, [0.07, 0.024, 0.002]), 'glass');
    k.add(box(), '#e2345f', xf(0, 0.019, 0.0255, [0.106, 0.004, 0.002]));
    for (let i = 0; i < 7; i++) k.add(box(), i % 2 ? '#fffaf0' : '#c4322a', xf(-0.036 + i * 0.012, 0.064, 0.036, [0.012, 0.003, 0.028], [0.35, 0, 0]));
    for (const s of [-1, 1]) k.add(cyl(1, 1, 10), '#26262b', xf(s * 0.03, 0.0095, 0, [0.0095, 0.052, 0.0095], [Math.PI / 2, 0, 0]));
    k.group(xf(0, 0.092, 0.005, 1, [-0.25, 0, 0]), () => {
      k.add(block(0.07, 0.048, 0.01, 0.002), '#d9953f', xf(0, 0, 0));
      for (let i = 0; i < 5; i++) k.add(box(), '#f0b860', xf(-0.032 + i * 0.016, 0, 0.0055, [0.004, 0.048, 0.004]));
      for (let i = 0; i < 4; i++) k.add(box(), '#f0b860', xf(0, -0.0215 + i * 0.0143, 0.0055, [0.07, 0.004, 0.004]));
      k.add(bead(), '#ffffff', xf(0.004, 0.012, 0.012, [0.016, 0.009, 0.007]));
      k.add(bead(), '#e2345f', xf(0.006, 0.022, 0.014, 0.0068));
    });
  }));
}

/** The small bronze boy in his niche. */
function manneken(k: Kit, x: number, y: number, z: number) {
  k.footprint('structure', () => k.group(xf(x, y, z, 1.25), () => {
    k.add(block(0.07, 0.1, 0.02, 0.003), '#d9cfb8', xf(0, 0.05, -0.012));
    k.add(cyl(1, 1, 12), '#b3a78e', xf(0, 0.075, -0.0015, [0.018, 0.002, 0.018], [Math.PI / 2, 0, 0]));
    k.add(box(), '#b3a78e', xf(0, 0.055, -0.0015, [0.036, 0.04, 0.002]));
    k.add(block(0.085, 0.01, 0.03, 0.002), '#efe5cc', xf(0, 0.103, -0.012));
    k.add(cyl(1, 0.8, 10), '#efe5cc', xf(0, 0.018, 0.012, [0.028, 0.02, 0.02]));
    k.add(cyl(1, 1, 10), C.pool, xf(0, 0.0285, 0.012, [0.024, 0.002, 0.017]), 'water');
    k.group(xf(0, 0.033, 0.002, 0.82, [0, -1.57, 0]), () => person(k, { jacket: '#6b5230', legs: '#6b5230', skin: '#6b5230' }));
    for (let i = 0; i < 5; i++) k.add(bead(), '#d8f1ff', xf(0, 0.05 - i * i * 0.0011, 0.011 + i * 0.0025, 0.0018));
  }));
}

/** A comic-strip mural down the side of a house. */
function comicWall(k: Kit, x: number, y: number, z: number) {
  k.group(xf(x, y, z, 1, [0, 0.05, 0]), () => {
    const px = -0.0715;
    k.add(box(), '#5fb8dc', xf(px, 0.095, 0, [0.003, 0.13, 0.09]));
    k.add(box(), '#ffd23f', xf(px - 0.001, 0.05, 0, [0.003, 0.04, 0.09]));
    k.add(bead(), '#ffffff', xf(px - 0.002, 0.135, 0.018, [0.002, 0.013, 0.02]));
    k.add(bead(), '#2b5fb4', xf(px - 0.002, 0.085, -0.008, [0.003, 0.022, 0.014]));
    k.add(bead(), '#f1c29a', xf(px - 0.003, 0.114, -0.008, [0.003, 0.012, 0.012]));
    k.add(bead(), '#e8803c', xf(px - 0.004, 0.125, -0.008, [0.003, 0.006, 0.011]));
    k.add(bead(), '#ffffff', xf(px - 0.003, 0.062, 0.022, [0.003, 0.009, 0.013]));
  });
}
