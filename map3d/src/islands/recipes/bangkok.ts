import { BufferAttribute, BufferGeometry } from 'three';
import { convoy,
  C, Kit, TOP, awayFrom, coastAt, coastNormal, bead, block, box, cone, crowd, cyl, fanPalm, hash, lamp, longTail, traffic, path, paving, person, poly, puck, rectOutline, river, road, rowboat, scatter, shuttle, stall, step, stringLights, towerBlock, tukTuk, v, xf, bob,
  type Paint,
} from '../kit';

/**
 * Bangkok: Wat Arun's porcelain prangs and a gilded temple on the Chao
 * Phraya, the Skytrain running past the towers behind, long-tails on the
 * water and a floating market on the near bank.
 */
export function bangkok(k: Kit) {
  puck(k, { radius: 0.97, top: '#86c04c' });
  const at = (x: number, z: number, y = 0) => v(x, TOP + y, z);

  // --- The Chao Phraya
  const chao = [...mouth(k, Math.PI - 0.36).reverse(), at(-0.3, 0.47, 0.008), at(0.2, 0.47, 0.008), at(0.56, 0.4, 0.008), ...mouth(k, 0.3)];
  river(k, chao, 0.21, '#3fa8b8', 0.8, '#b9ab8e');
  shuttle(k, chao.map((p) => p.clone().add(v(0, 0, -0.045))), Kit.model((m) => m.group(xf(0, 0, 0, 0.42), () => longTail(m)), 'bangkok-longtail'), { speed: 0.13, from: 0.14, to: 0.86 });

  // --- Wat Arun: a terrace, the great prang, four more at the corners
  const wx = -0.34, wz = 0.06;
  paving(k, rectOutline(wx, wz, 0.5, 0.42), TOP, '#e2d6b8');
  k.footprint('structure', () => {
    step(k, rectOutline(wx, wz, 0.3, 0.3), TOP, TOP + 0.03, '#efe6d0', '#d8ccb0');
    step(k, rectOutline(wx, wz, 0.22, 0.22), TOP + 0.03, TOP + 0.066, '#f4ecd8', '#ddd0b2');
    for (let side = 0; side < 4; side++) k.group(xf(wx, TOP, wz, 1, [0, (side * Math.PI) / 2, 0]), () => {
      for (let i = 0; i < 7; i++) k.add(box(), '#fff8e6', xf(0, 0.005 + i * 0.0095, 0.168 - i * 0.0085, [0.04, 0.0105, 0.012]));
    });
    porcelainPrang(k, wx, TOP + 0.066, wz, 0.56, 1);
    for (const a of [-1, 1]) for (const b of [-1, 1]) porcelainPrang(k, wx + a * 0.185, TOP + 0.006, wz + b * 0.15, 0.24, 0);
  });
  // --- The gilded temple: tiered orange roofs, white walls, a gold chedi beside it
  const tx = 0.27, tz = 0.1;
  paving(k, rectOutline(tx + 0.05, tz, 0.5, 0.32), TOP, '#e8ddc2');
  k.footprint('structure', () => temple(k, tx, TOP + 0.004, tz));
  k.footprint('structure', () => goldChedi(k, 0.5, TOP + 0.004, 0.02, 0.34));
  for (const [x, z] of [[0.12, -0.03], [0.12, 0.23], [0.42, 0.23]] as const) k.footprint('structure', () => goldChedi(k, x, TOP + 0.004, z, 0.12));

  // --- The riverside walk and its pier
  path(k, [at(-0.72, 0.22, 0.0055), at(-0.6, 0.255, 0.0055), at(-0.34, 0.3, 0.0055), at(0.2, 0.3, 0.0055), at(0.56, 0.21, 0.0055), at(0.68, 0.14, 0.0055)], 0.05, '#d8c39a', { reach: 0 });
  k.add(box(), C.wood, xf(-0.04, TOP + 0.018, 0.36, [0.062, 0.007, 0.11]));
  for (const a of [-1, 1]) for (const b of [0.35, 0.405]) k.add(cyl(1, 1, 5), '#6b4630', xf(-0.04 + a * 0.026, TOP + 0.005, b, [0.003, 0.03, 0.003]));
  k.group(xf(-0.04, TOP + 0.02, 0.375), () => {
    for (const a of [-1, 1]) for (const b of [-1, 1]) k.add(cyl(1, 1, 5), '#f4ead6', xf(a * 0.024, 0.03, b * 0.024, [0.002, 0.06, 0.002]));
    gable(k, 0, 0.056, 0, 0.066, 0.066, 0.03, '#d8542c', '#f0c23c');
  });
  crowd(k, TOP + 0.005, [[-0.2, 0.31, 0, '#f08a2c'], [-0.17, 0.3, 0, '#f08a2c'], [-0.14, 0.305, 0, '#f08a2c'], [0.06, 0.31, 1.2, '#2b78c4'], [0.09, 0.3, 1.8, '#ffffff'], [0.33, 0.29, 3, '#e2345f'], [-0.5, 0.27, 1.5, '#3cc9b7'], [-0.34, 0.255, -1.57, '#ffffff'], [-0.31, 0.26, -1.57, '#ffd23f'], [0.27, 0.27, -1.57, '#8a4fc0']], 1.15);
  crowd(k, TOP + 0.022, [[-0.05, 0.37, 1.4, '#e2345f'], [-0.03, 0.385, 1.6, '#ffd23f']], 1.1);

  // --- Behind: the Skytrain on its viaduct, the avenue under it
  const line = [at(-0.86, -0.2, 0.13), at(-0.4, -0.25, 0.13), at(0.1, -0.25, 0.13), at(0.55, -0.22, 0.13), at(0.86, -0.12, 0.13)];
  const street = line.map((p) => p.clone().setY(TOP + 0.0065).add(v(0, 0, 0.005)));
  road(k, street, 0.1);
  k.footprint('structure', () => {
    for (let i = 0; i < line.length - 1; i++) {
      const a = line[i], b = line[i + 1], n = 5, ry = -Math.atan2(b.z - a.z, b.x - a.x), l = a.distanceTo(b);
      for (let j = 0; j < n; j++) {
        const p = a.clone().lerp(b, (j + 0.5) / n);
        k.add(box(), '#d3d0c8', xf(p.x, p.y - 0.006, p.z, [l / n + 0.004, 0.012, 0.05], [0, ry, 0]));
        for (const s of [-1, 1]) k.add(box(), '#e9e6de', xf(p.x + Math.sin(ry) * s * 0.025, p.y + 0.005, p.z + Math.cos(ry) * s * 0.025, [l / n + 0.004, 0.014, 0.003], [0, ry, 0]));
        if (j % 2 === 0) {
          k.add(cyl(1, 1, 8), '#c2beb4', xf(p.x, TOP + 0.058, p.z, [0.008, 0.116, 0.008]));
          k.add(box(), '#c2beb4', xf(p.x, TOP + 0.113, p.z, [0.014, 0.01, 0.044], [0, ry, 0]));
        }
      }
    }
  });
  const bts = Kit.model((m) => {
    for (const c of [0]) {
      m.add(block(0.078, 0.032, 0.03, 0.005), '#f4f6f8', xf(c * 0.082, 0.02, 0));
      m.add(box(), '#1f3f6c', xf(c * 0.082, 0.024, 0, [0.07, 0.013, 0.0312]), 'glass');
      m.add(box(), '#d8342c', xf(c * 0.082, 0.011, 0, [0.078, 0.004, 0.0314]));
    }
  });
  convoy(k, [0, 1, 2].map(() => ({ model: bts, length: 0.082 })), line.map((p) => p.clone().setY(p.y + 0.002)).map((p, i) => (i === 0 ? p.add(v(0.13, 0, -0.012)) : i === 4 ? p.add(v(-0.13, 0, -0.045)) : p)), { speed: 0.2 });
  const tuk = (c: string, t: string) => Kit.model((m) => m.group(xf(0, 0, 0, 0.42), () => tukTuk(m, c, t)));
  traffic(k, tuk('#2b5fb4', '#ffd23f'), street.map((p) => p.clone().add(v(0, 0.002, 0.026))), { speed: 0.09 });
  traffic(k, tuk('#c4322a', '#3ca06a'), street.map((p) => p.clone().add(v(0, 0.002, -0.026))).reverse(), { speed: 0.07 });

  // --- Towers: the pixelated one, a golden-domed one, the rest of Silom
  paving(k, poly([[-0.56, -0.36], [-0.58, -0.6], [-0.36, -0.77], [0.08, -0.79], [0.3, -0.64], [0.54, -0.54], [0.72, -0.38], [0.6, -0.27], [0.1, -0.36]]), TOP, '#c9c6bd', 0.004);
  k.footprint('structure', () => pixelTower(k, 0.24, TOP, -0.5));
  towerBlock(k, -0.08, TOP, -0.52, { w: 0.12, d: 0.09, h: 0.42, skin: 'bands', wall: '#f0e6d0', glass: '#6d9ab8', top: 'none', tiers: [[0.06, 0.66]] });
  k.add(bead(), '#f0c23c', xf(-0.08, TOP + 0.49, -0.52, [0.034, 0.036, 0.034]));
  k.add(cone(8), '#f0c23c', xf(-0.08, TOP + 0.52, -0.52, [0.006, 0.05, 0.006]));
  towerBlock(k, 0.46, TOP, -0.42, { w: 0.1, d: 0.09, h: 0.34, skin: 'bands', wall: '#dfe4e8', glass: '#4f8fb8', ry: -0.2, top: 'pad' });
  towerBlock(k, 0.63, TOP, -0.33, { w: 0.1, d: 0.09, h: 0.23, skin: 'bands', wall: '#e9c9a8', glass: '#5f8fae', ry: -0.35, top: 'garden' });
  towerBlock(k, 0.06, TOP, -0.68, { w: 0.1, d: 0.09, h: 0.5, skin: 'curtain', wall: '#cfe0ea', glass: '#4b88b0', top: 'plant' });
  towerBlock(k, -0.28, TOP, -0.5, { w: 0.1, d: 0.1, h: 0.3, skin: 'bands', wall: '#e8d8c0', glass: '#5f9cc4', ry: 0.1, top: 'pad' });
  towerBlock(k, -0.22, TOP, -0.7, { w: 0.11, d: 0.09, h: 0.4, skin: 'curtain', wall: '#ffffff', glass: '#58a0a8', ry: 0.1, top: 'garden' });
  towerBlock(k, -0.47, TOP, -0.46, { w: 0.1, d: 0.09, h: 0.2, skin: 'bands', wall: '#d98a6a', glass: '#7fb0c8', ry: 0.2, top: 'tank' });
  towerBlock(k, -0.44, TOP, -0.65, { w: 0.1, d: 0.08, h: 0.3, skin: 'bands', wall: '#e6e2d8', glass: '#5b88a8', ry: 0.25, top: 'plant' });

  // --- The near bank: stilt houses, a floating market
  const boats: [number, number, number, string, string[]][] = [
    [-0.34, 0.535, 0.12, '#8a5a36', ['#e0412f', '#ffd23f', '#7cc04a']], [-0.18, 0.555, -0.1, '#6b8f4a', ['#f47a2c', '#ffd23f']], [-0.02, 0.54, 0.15, '#a8643a', ['#7cc04a', '#b8e07a']],
    [0.14, 0.555, 0, '#8a5a36', ['#ff7aa8', '#ffffff', '#b98cff']], [0.31, 0.53, 0.25, '#2f7f8f', ['#ffd23f', '#e0412f']],
  ];
  boats.forEach(([x, z, ry, hull, goods]) =>
    bob(k, Kit.model((m) => {
      rowboat(m, hull);
      for (let i = 0; i < 9; i++) m.add(bead(), goods[i % goods.length], xf(0.006 + (i % 3) * 0.012, 0.021 + (i > 5 ? 0.004 : 0), -0.009 + Math.floor(i / 3) * 0.009, 0.0065));
      m.group(xf(-0.026, 0.012, 0), () => { person(m, { jacket: goods[0] }); m.add(cone(10), '#e8cf8a', xf(0, 0.046, 0, [0.014, 0.01, 0.014])); });
    }), x, TOP + 0.013, z, { ry, amp: 0.002, roll: 0.03, s: 1.1 }),
  );
  path(k, [at(-0.52, 0.7, 0.0055), at(-0.1, 0.74, 0.0055), at(0.3, 0.71, 0.0055), at(0.56, 0.6, 0.0055)], 0.055, '#d8c39a', { reach: 0 });
  for (const [x, z, ry, c] of [[-0.44, 0.65, 0.25, '#e0412f'], [-0.31, 0.665, 0.1, '#2f86b8'], [-0.18, 0.68, 0.05, '#f0a02c'], [0.2, 0.675, -0.1, '#3ca06a'], [0.33, 0.65, -0.2, '#e0412f']] as const) stall(k, x, TOP, z, c, { ry, s: 1.1 });
  k.footprint('structure', () => stiltHouse(k, 0.02, TOP, 0.655, 0));
  k.footprint('structure', () => stiltHouse(k, 0.49, TOP, 0.51, 0.35));
  k.footprint('structure', () => stiltHouse(k, -0.57, TOP, 0.58, -0.3));
  stringLights(k, at(-0.52, 0.69, 0.13), at(-0.04, 0.72, 0.13), { n: 15, colors: ['#ffd86a', '#ff8a5c'], size: 0.008, sag: 0.03 });
  stringLights(k, at(0.08, 0.72, 0.13), at(0.5, 0.63, 0.13), { n: 14, colors: ['#ffd86a', '#ff8a5c'], size: 0.008, sag: 0.03 });
  for (const [x, z] of [[-0.52, 0.69], [-0.04, 0.72], [0.08, 0.72], [0.5, 0.63]]) k.add(cyl(1, 1, 5), '#5a4030', xf(x, TOP + 0.065, z, [0.0028, 0.13, 0.0028]));
  crowd(k, TOP + 0.005, Array.from({ length: 12 }, (_, i) => [-0.46 + i * 0.075, 0.735 - Math.abs(i - 5) * 0.004 - (i > 9 ? 0.03 : 0), -1.2 - hash(i, 2), ['#2b78c4', '#ffffff', '#e2345f', '#ffd23f', '#3cc9b7'][i % 5]] as [number, number, number, string]), 1.15);

  for (const [x, z, h] of [[-0.68, 0.14, 0.26], [-0.72, 0.02, 0.22], [-0.66, -0.06, 0.24], [0.7, 0.04, 0.24], [0.64, -0.04, 0.2], [0.76, 0.01, 0.22], [-0.02, 0.22, 0.2], [-0.28, 0.82, 0.2], [0.14, 0.83, 0.22], [0.42, 0.74, 0.2], [-0.62, 0.68, 0.19], [0.62, 0.55, 0.2]]) fanPalm(k, x, TOP, z, h, x * 17);
  for (const [x, z] of [[-0.6, 0.235], [-0.12, 0.265], [0.12, 0.27], [0.52, 0.2], [0.66, 0.14]]) lamp(k, x, TOP, z, 0.085, '#8a6a2c');
  const offRiver = awayFrom(chao, 0.19), offStreet = awayFrom(street, 0.09), offWalk = awayFrom([at(-0.6, 0.7), at(-0.1, 0.74), at(0.56, 0.6)], 0.05);
  for (let i = 0; i < 16; i++) puff(k, -0.5 + i * 0.075, TOP, i < 9 ? -0.375 + Math.abs(i - 4) * 0.006 : -0.37 + (i - 8) * 0.012, 0.07, i);
  scatter(k, 1100, [-0.95, 0.95, -0.95, 0.95], (x, z, i) => puff(k, x, TOP, z, 0.085 + hash(i, 8) * 0.045, i), { gap: 0.076, coast: 0.05, clear: 0.045, keep: (x, z) => offRiver(x, z) && !(Math.abs(x) > 0.68 && z > 0.02 && z < 0.5) && offStreet(x, z) && offWalk(x, z) && !(z > 0.17 && z < 0.34) && !(Math.abs(x - wx) < 0.27 && Math.abs(z - wz) < 0.23) && !(Math.abs(x - tx - 0.05) < 0.27 && Math.abs(z - tz) < 0.18) });
}

/** Where a river leaves the island at `angle`, and the point before it, so it crosses the coast square on. */
function mouth(k: Kit, angle: number) {
  const c = coastAt(k.shore!, angle), n = coastNormal(k.shore!, c.x, c.y);
  return [v(c.x - n.x * 0.13, TOP + 0.008, c.y - n.z * 0.13), v(c.x, TOP + 0.008, c.y)];
}

/** A light two-puff tree for woods. */
function puff(k: Kit, x: number, y: number, z: number, h: number, i: number, paints = ['#4f9a3a', '#6cb046', '#418a3a']) {
  k.add(cyl(0.7, 1, 4), '#7a5840', xf(x, y + h * 0.22, z, [h * 0.05, h * 0.44, h * 0.05]));
  k.add(bead(), paints[i % 3], xf(x, y + h * 0.66, z, [h * 0.32, h * 0.34, h * 0.32], [0, i, 0]));
  k.add(bead(), paints[(i + 1) % 3], xf(x + Math.cos(i) * h * 0.2, y + h * 0.52, z + Math.sin(i) * h * 0.2, h * 0.21));
}

/** Two roof slopes with gilded bargeboards and filled gable ends; ridge along x. */
function gable(k: Kit, x: number, y: number, z: number, w: number, d: number, rise: number, paint: Paint, trim: Paint) {
  const a = Math.atan2(rise, d / 2), l = Math.hypot(rise, d / 2);
  k.group(xf(x, y, z), () => {
    for (const s of [-1, 1]) {
      k.group(xf(0, rise / 2, (s * d) / 4, 1, [s * a, 0, 0]), () => {
        k.add(box(), '#2f7f4f', xf(0, 0, 0, [w, 0.004, l]));
        k.add(box(), paint, xf(0, 0.0015, 0, [w * 0.86, 0.004, l * 0.78]));
        for (const q of [-1, 1]) k.add(box(), trim, xf((q * w) / 2, 0.002, 0, [0.005, 0.007, l]));
      });
      // Chofa: the curled finial at each gable's peak.
      k.add(cone(5), trim, xf((s * w) / 2, rise + 0.002, 0, [0.0035, 0.024, 0.0035], [0, 0, -s * 0.45]));
    }
    const g = new BufferGeometry(), p: number[] = [];
    for (const s of [-1, 1]) for (const [zz, yy] of s > 0 ? [[d / 2, 0], [-d / 2, 0], [0, rise]] : [[-d / 2, 0], [d / 2, 0], [0, rise]]) p.push(s * (w / 2 - 0.003), yy, zz * 0.96);
    g.setAttribute('position', new BufferAttribute(new Float32Array(p), 3));
    g.computeVertexNormals();
    k.add(g, trim);
    k.add(box(), trim, xf(0, rise + 0.003, 0, [w, 0.004, 0.005]));
  });
}

/** An ordination hall: white columns, gold doors, three overlapping tiers of roof. */
function temple(k: Kit, x: number, y: number, z: number) {
  k.group(xf(x, y, z), () => {
    k.add(block(0.27, 0.018, 0.16, 0.002), '#f7efdc', xf(0, 0.009, 0));
    k.add(block(0.2, 0.066, 0.085, 0.002), '#fffaf0', xf(0, 0.05, 0));
    for (let i = 0; i < 9; i++) for (const s of [-1, 1]) {
      k.add(box(), '#fffaf0', xf(-0.112 + i * 0.028, 0.048, s * 0.062, [0.0065, 0.062, 0.0065]));
      k.add(box(), '#e8b83a', xf(-0.112 + i * 0.028, 0.076, s * 0.062, [0.009, 0.006, 0.009]));
      if (i < 8) {
        k.add(box(), '#e8b83a', xf(-0.098 + i * 0.028, 0.044, s * 0.0425, [0.014, 0.036, 0.002]));
        k.add(box(), '#ffd98a', xf(-0.098 + i * 0.028, 0.043, s * 0.0435, [0.009, 0.028, 0.002]), 'glass');
      }
    }
    for (const s of [-1, 1]) for (let i = 0; i < 4; i++) k.add(box(), '#efe4c8', xf(s * (0.14 + i * 0.008), 0.015 - i * 0.0045, 0, [0.01, 0.006, 0.05]));
    // A wide lower skirt, then the steep tiers.
    for (const s of [-1, 1]) {
      k.add(box(), '#2f7f4f', xf(0, 0.088, s * 0.06, [0.26, 0.004, 0.05], [s * 0.42, 0, 0]));
      k.add(box(), '#e2662c', xf(0, 0.0895, s * 0.06, [0.24, 0.004, 0.036], [s * 0.42, 0, 0]));
    }
    gable(k, 0, 0.092, 0, 0.262, 0.105, 0.075, '#e2662c', '#f0c23c');
    gable(k, 0, 0.108, 0, 0.2, 0.098, 0.075, '#e2662c', '#f0c23c');
    gable(k, 0, 0.124, 0, 0.136, 0.09, 0.075, '#e2662c', '#f0c23c');
  });
}

/** A gilded bell chedi, `h` tall. */
function goldChedi(k: Kit, x: number, y: number, z: number, h: number) {
  const gold = '#f0c23c', deep = '#d8a22c';
  k.group(xf(x, y, z, h), () => {
    for (let i = 0; i < 4; i++) k.add(cyl(0.94, 1, 12), i % 2 ? gold : deep, xf(0, 0.03 + i * 0.055, 0, [0.25 - i * 0.025, 0.056, 0.25 - i * 0.025]), i % 2 ? 'glass' : 'solid');
    k.add(cyl(0.62, 1, 14), gold, xf(0, 0.32, 0, [0.165, 0.2, 0.165]));
    k.add(bead(), gold, xf(0, 0.4, 0, [0.105, 0.07, 0.105]));
    k.add(box(), deep, xf(0, 0.47, 0, [0.11, 0.05, 0.11]));
    for (let i = 0; i < 6; i++) k.add(cyl(0.8, 1, 10), i % 2 ? deep : gold, xf(0, 0.51 + i * 0.04, 0, [0.055 - i * 0.0065, 0.04, 0.055 - i * 0.0065]));
    k.add(cone(8), gold, xf(0, 0.74, 0, [0.018, 0.26, 0.018]));
  });
}

/** Wat Arun's prang: stacked, notched tiers set with porcelain, a fluted cob and a trident. */
function porcelainPrang(k: Kit, x: number, y: number, z: number, h: number, main: number) {
  const cream = ['#f3ead4', '#e6d9ba'], tiles = ['#d86a5a', '#4f9a8f', '#e8b83a', '#6a9ac4'];
  k.group(xf(x, y, z, h), () => {
    const tier = (w: number, y0: number, th: number, i: number) => {
      // A square with stepped corners.
      k.add(box(), cream[i % 2], xf(0, y0 + th / 2, 0, [w, th, w * 0.62]));
      k.add(box(), cream[i % 2], xf(0, y0 + th / 2, 0, [w * 0.62, th, w]));
      k.add(box(), cream[(i + 1) % 2], xf(0, y0 + th / 2, 0, [w * 0.83, th, w * 0.83]));
    };
    const n = main ? 9 : 6;
    let y0 = 0;
    for (let i = 0; i < n; i++) {
      const t = i / n, w = 0.33 * (1 - t) ** 1.25 + 0.115, th = 0.46 / n;
      tier(w, y0, th * 0.72, i);
      tier(w * 1.07, y0 + th * 0.72, th * 0.28, i + 1);
      // Floodlit ledges.
      k.add(box(), '#f6ecd2', xf(0, y0 + th * 0.8, 0, [w * 0.89, th * 0.2, w * 0.89]), 'glass');
      if (main && i < 7) for (let s = 0; s < 4; s++) for (let q = -1; q <= 1; q++) {
        const a = (s * Math.PI) / 2, o = q * w * 0.24;
        k.add(box(), tiles[(i + q + s + 4) % 4], xf(Math.cos(a) * w * 0.503 - Math.sin(a) * o, y0 + th * 0.36, Math.sin(a) * w * 0.503 + Math.cos(a) * o, [0.022, th * 0.4, 0.022], [0, Math.PI / 4, 0]));
      }
      y0 += th;
    }
    // Niches on the four sides.
    for (let s = 0; s < 4; s++) k.group(xf(0, y0, 0, 1, [0, (s * Math.PI) / 2, 0]), () => {
      k.add(box(), cream[0], xf(0, 0.045, 0.06, [0.07, 0.09, 0.05]));
      k.add(box(), '#ffd98a', xf(0, 0.04, 0.0862, [0.034, 0.06, 0.004]), 'glass');
      k.add(cone(4), cream[1], xf(0, 0.09, 0.06, [0.05, 0.07, 0.036], [0, Math.PI / 4, 0]));
    });
    const cob = [[0.075, 0], [0.083, 0.08], [0.08, 0.17], [0.068, 0.26], [0.045, 0.33], [0.02, 0.37]];
    for (let i = 0; i < cob.length - 1; i++) k.add(cyl(cob[i + 1][0] / cob[i][0], 1, 10), cream[i % 2], xf(0, y0 + (cob[i][1] + cob[i + 1][1]) / 2 + 0.04, 0, [cob[i][0], cob[i + 1][1] - cob[i][1], cob[i][0]]));
    for (let i = 1; i < 5; i++) k.add(cyl(1, 1, 10), i % 2 ? '#c9a85a' : '#7fa89a', xf(0, y0 + cob[i][1] + 0.04, 0, [cob[i][0] * 1.06, 0.01, cob[i][0] * 1.06]));
    k.add(cone(6), '#f0c23c', xf(0, y0 + 0.4, 0, [0.013, 0.13, 0.013]));
  });
}

/** A glass tower with a spiral of cubes bitten out of it. */
function pixelTower(k: Kit, x: number, y: number, z: number) {
  const n = 5, c = 0.024, floors = 24;
  k.group(xf(x, y, z, 1, [0, -0.2, 0]), () => {
    k.add(box(), '#3f5f78', xf(0, (floors * c) / 2, 0, [c * (n - 2), floors * c, c * (n - 2)]), 'glass');
    for (let f = 0; f < floors; f++) for (let i = 0; i < n; i++) for (let j = 0; j < n; j++) {
      const edge = i === 0 || j === 0 || i === n - 1 || j === n - 1;
      if (!edge) continue;
      const a = Math.atan2(j - 2, i - 2), turn = (f / floors) * 7 - 1.2;
      const near = Math.cos(a - turn);
      if (f > 3 && near > 0.55 && hash(i * 7 + f, j) > 0.25) continue;
      k.add(box(), hash(i + f, j + 5) > 0.45 ? '#6fa6c8' : '#5a90b4', xf((i - 2) * c, (f + 0.5) * c, (j - 2) * c, [c, c * 0.8, c]), 'glass');
      k.add(box(), '#dfe6ea', xf((i - 2) * c, (f + 0.95) * c, (j - 2) * c, [c, c * 0.12, c]));
    }
    k.add(box(), '#c9d2d8', xf(0, floors * c + 0.006, 0, [c * 3, 0.012, c * 3]));
  });
}

/** A teak house on stilts at the water's edge. */
function stiltHouse(k: Kit, x: number, y: number, z: number, ry: number) {
  k.group(xf(x, y, z, 1, [0, ry, 0]), () => {
    for (const a of [-1, 0, 1]) for (const b of [-1, 1]) k.add(cyl(1, 1, 5), '#6b4630', xf(a * 0.042, 0.015, b * 0.028, [0.0035, 0.034, 0.0035]));
    k.add(box(), '#9a683e', xf(0, 0.032, 0, [0.11, 0.005, 0.085]));
    k.add(block(0.078, 0.042, 0.05, 0.002), '#b57a48', xf(0, 0.056, -0.008));
    for (const i of [-1, 0, 1]) k.add(box(), '#ffdf9a', xf(i * 0.023, 0.057, 0.0178, [0.012, 0.022, 0.002]), 'glass');
    gable(k, 0, 0.074, -0.002, 0.108, 0.082, 0.046, '#a8502f', '#8a4a2c');
  });
}
