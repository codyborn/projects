import { CatmullRomCurve3, Vector2 } from 'three';
import { C, Kit, TEX, TOP, arcade, bead, blobOutline, block, bob, box, coastAt, crowd, cyl, hash, hemisphere, hipRoof, house, humps, insideOutline, lamp, leafy, lobe, mover, parasol, path, paving, pennant, person, puck, rails, rectOutline, road, sailboat, scatter, slab, stonePine, stringLights, suspensionBridge, tram, v, xf, yacht, awayFrom, type Paint } from '../kit';

const TILE = '#d2603a';

/**
 * Lisbon: the castle on its hill, pastel Alfama tumbling down it with the
 * yellow tram, the arch and arcades of the riverside square, Belém's tower,
 * and the 25 de Abril across the Tagus.
 */
export function lisbon(k: Kit) {
  // The Tagus is a bay of real sea cut into the back-right coast, so the
  // water is the ocean itself and the bridge spans it from shore to shore.
  const BAY = -0.72;
  const bay = blobOutline(k.rand, 0.97, 0.05, 56).map((p) => {
    const a = Math.atan2(p.y, p.x);
    const d = Math.atan2(Math.sin(a - BAY), Math.cos(a - BAY));
    const w = Math.abs(d) < 0.62 ? 0.5 * (1 + Math.cos((d / 0.62) * Math.PI)) : 0;
    return p.clone().multiplyScalar(1 - 0.42 * w);
  });
  const outline = puck(k, { top: '#a5c862', side: C.ochre, sideDark: C.sandDark, outline: bay });
  const y = TOP;

  const peak = coastAt(outline, -Math.PI / 2 - 0.55, 0.2);
  const cx = peak.x, cz = peak.y;
  const groundY = humps(k, [
    { x: cx, z: cz, sx: 0.6, sz: 0.52, h: 0.34 },
    { x: cx + 0.08, z: cz + 0.42, sx: 0.54, sz: 0.5, h: 0.15 },
  ], '#a5c862', y, outline);

  // --- The 25 de Abril, landing on the coast either side of the bay
  const north = coastAt(outline, BAY - 0.68, 0.1), south = coastAt(outline, BAY + 0.66, 0.1);
  suspensionBridge(k, v(north.x, 0, north.y), v(south.x, 0, south.y), { deckY: y + 0.03, towerH: y + 0.4, width: 0.085, paint: '#d8432c' });
  const deckA = v(north.x, y + 0.041, north.y), deckB = v(south.x, y + 0.041, south.y);
  for (const [c, o] of [['#ffffff', 0.018], ['#2b78c4', -0.018]] as const) {
    const m = Kit.model((q) => { q.add(block(0.05, 0.014, 0.022, 0.004), c, xf(0, 0.012, 0)); q.add(block(0.026, 0.011, 0.02, 0.003), '#26384a', xf(-0.003, 0.023, 0), 'glass'); });
    const side = v(-(deckB.z - deckA.z), 0, deckB.x - deckA.x).normalize().multiplyScalar(o);
    const run = [deckA.clone().lerp(deckB, 0.06).add(side), deckA.clone().lerp(deckB, 0.94).add(side)];
    mover(k, m, o > 0 ? run : run.reverse(), { speed: 0.07 });
  }
  road(k, [v(south.x + 0.01, y + 0.007, south.y - 0.01), v(south.x - 0.05, y + 0.007, south.y + 0.12), v(south.x - 0.03, y + 0.007, south.y + 0.3)], 0.07, { fit: false });

  // --- São Jorge: walls and towers round a pine-shaded court
  const castleY = groundY(cx, cz) - 0.03;
  k.footprint('structure', () => k.group(xf(cx, castleY, cz, 1, [0, 0.25, 0]), () => {
    const stone = '#d9b98a';
    k.textured(TEX.rock, () => k.add(block(0.34, 0.075, 0.25, 0.003), '#c9a878', xf(0, 0.02, 0)));
    k.add(box(), '#c9bf8a', xf(0, 0.0585, 0, [0.3, 0.002, 0.21]));
    const run = (x: number, z: number, l: number, turn: boolean) => {
      k.textured(TEX.rock, () => k.add(box(), stone, xf(x, 0.09, z, turn ? [0.018, 0.075, l] : [l, 0.075, 0.018])));
      const n = Math.round(l / 0.026);
      for (let i = 0; i < n; i++) { const o = -l / 2 + ((i + 0.5) * l) / n; k.add(box(), '#ecd2a4', xf(x + (turn ? 0 : o), 0.135, z + (turn ? o : 0), [0.013, 0.016, 0.013])); }
    };
    run(0, 0.115, 0.32, false); run(0, -0.115, 0.32, false); run(-0.16, 0, 0.23, true); run(0.16, 0, 0.23, true);
    for (const [x, z, h] of [[-0.16, 0.115, 0.17], [0.16, 0.115, 0.17], [-0.16, -0.115, 0.2], [0.16, -0.115, 0.23], [0.03, -0.09, 0.27], [-0.05, 0.12, 0.15]]) {
      k.textured(TEX.rock, () => k.add(block(0.06, h, 0.06, 0.002), stone, xf(x, 0.02 + h / 2, z)));
      for (const a of [-1, 0, 1]) for (const s of [-1, 1]) {
        k.add(box(), '#ecd2a4', xf(x + a * 0.022, h + 0.028, z + s * 0.026, [0.013, 0.017, 0.008]));
        if (a) k.add(box(), '#ecd2a4', xf(x + a * 0.026, h + 0.028, z + s * 0.009, [0.008, 0.017, 0.01]));
      }
      k.add(box(), '#ffcf7a', xf(x, h * 0.72 + 0.02, z + 0.0305, [0.008, 0.022, 0.002]), 'glass');
    }
    k.add(box(), '#5a4638', xf(0.06, 0.075, 0.1245, [0.028, 0.045, 0.002]));
    pennant(k, 0.03, 0.29, -0.09, ['#3a8a4a', '#d8342c', '#d8342c'], 0.12, 0.06);
    for (const [x, z] of [[-0.09, -0.02], [-0.02, 0.05], [0.1, 0.02]]) stonePine(k, x, 0.058, z, 0.14);
  }));

  // --- The 28: down the hill, through the Alfama, round to the square
  const way: [number, number][] = [[cx + 0.27, cz + 0.12], [cx + 0.17, cz + 0.32], [cx - 0.04, cz + 0.46], [cx + 0.02, cz + 0.68], [cx + 0.22, cz + 0.79], [-0.02, 0.3], [0.2, 0.32], [0.46, 0.3]];
  const track = new CatmullRomCurve3(way.map(([x, z]) => v(x, 0, z)), false, 'centripetal').getSpacedPoints(70).map((p) => p.setY(groundY(p.x, p.z)));
  // Ease the grade so the rails never dip into the slope.
  for (let q = 0; q < 6; q++) for (let i = 1; i < track.length - 1; i++) track[i].y = Math.max(groundY(track[i].x, track[i].z), (track[i - 1].y + track[i + 1].y) / 2);
  track.forEach((p) => (p.y += 0.012));
  k.textured(TEX.ground, () => path(k, track, 0.075, '#b9ab92', { fit: false }));
  rails(k, track, 0.03);
  mover(k, Kit.model((m) => m.group(xf(0, 0, 0, 0.4), () => tram(m))), track.map((p) => p.clone().setY(p.y + 0.006)), { speed: 0.055, pingPong: true, dwell: 2 });
  const offTrack = awayFrom(track, 0.085);

  // --- Alfama: rows of pastel houses climbing the slope
  const pastel = ['#f6c9a0', '#fff6e4', '#f2a8a0', '#ffe08a', '#a9cfe0', '#ffffff', '#f4b87a', '#c9e0b8'];
  const homes: [number, number][] = [];
  const place = (x: number, z: number, ry: number, i: number, floors: number) => {
    homes.push([x, z]);
    const w = 0.1 + hash(i, 4) * 0.025;
    const low = Math.min(...[[-1, -1], [1, -1], [-1, 1], [1, 1]].map(([a, b]) => groundY(x + a * w * 0.5, z + b * 0.045)));
    k.add(block(w + 0.004, 0.05, 0.094, 0.002), '#cbb894', xf(x, low + 0.014, z, 1, [0, ry, 0]));
    house(k, x, low + 0.038, z, { w, d: 0.09, floors, h: floors * 0.053, bays: 2 + (i % 2), ry, pitch: 0.5, kind: i % 4 === 1 ? 'hip' : i % 5 === 2 ? 'front' : 'gable', wall: pastel[i % 8], roof: ['#d2603a', '#c4532f', '#dc7446'][i % 3], shutters: i % 3 === 0 ? '#3f7a5a' : undefined, boxes: i % 3 === 1, door: ['#2f6a9a', '#3f7a5a', '#a8402c'][i % 3], chimney: i % 4 === 0 });
  };
  let n = 0;
  for (const [r, count] of [[0.31, 7], [0.47, 9], [0.62, 10]] as const) for (let i = 0; i < count; i++) {
    const a = 0.0 + ((i + 0.3) / count) * Math.PI * 1.02;
    const x = cx + Math.cos(a) * r * 1.05, z = cz + Math.sin(a) * r;
    n++;
    if (!insideOutline(outline, x * 1.13, z * 1.13) || !offTrack(x, z) || Math.hypot(x - north.x, z - north.y) < 0.17) continue;
    if (homes.some(([p, q]) => Math.hypot(p - x, q - z) < 0.128)) continue;
    place(x, z, (Math.PI / 2 - a) * 0.4, n, 1 + (n % 2) + (r > 0.55 ? 1 : 0));
  }

  // The Baixa: a paved street running back from the arch, houses either side.
  path(k, [v(0.36, y + 0.005, 0.27), v(0.35, y + 0.005, 0.1), v(0.31, y + 0.005, -0.08)], 0.07, '#eadfc4', { fit: false });
  ([[0.24, 0.19, 3], [0.46, 0.18, 2], [0.22, 0.06, 2], [0.45, 0.05, 3], [0.59, 0.15, 3], [0.2, -0.07, 3], [0.43, -0.08, 2]] as const).forEach(([x, z, f], i) =>
    house(k, x, y, z, { w: 0.115, d: 0.085, floors: f, h: f * 0.053, bays: 2, kind: i % 3 === 1 ? 'hip' : 'gable', wall: pastel[(i * 3 + 1) % 8], roof: ['#d2603a', '#c4532f', '#dc7446'][i % 3], shutters: i % 3 === 0 ? '#3f7a5a' : undefined, awning: i % 2 ? ['#d8342c', '#2f6a9a'][(i >> 1) % 2] : undefined, shop: i % 2 === 1 }));
  crowd(k, y + 0.006, [[0.34, 0.17, 1.5, '#e2345f'], [0.36, 0.05, -1.4, '#ffd23f'], [0.33, -0.02, 1.6, '#3cc9b7'], [0.37, 0.24, 1.2, '#ffffff']], 1.2);

  // --- Praça do Comércio: yellow arcades, the arch, the king on his horse
  const sx = 0.36, sz = 0.5;
  const square = rectOutline(sx, sz + 0.02, 0.5, 0.26);
  paving(k, square, y, '#f6efdd');
  // Calçada: the black wave pattern in the paving.
  for (let row = 0; row < 5; row++) for (let i = 0; i < 20; i++) {
    const x = sx - 0.23 + i * 0.024;
    k.add(box(), '#5a5650', xf(x, y + 0.0068, sz + 0.105 - row * 0.02 + Math.sin(i * 1.05) * 0.006, [0.0265, 0.0008, 0.0045], [0, -Math.cos(i * 1.05) * 0.26, 0]));
  }
  const yellow = '#f4c542';
  k.footprint('structure', () => {
    for (const s of [-1, 1]) {
      arcade(k, sx + s * 0.155, y, sz - 0.1, { w: 0.19, h: 0.055, d: 0.07, n: 7, wall: yellow, dark: '#6b5230' });
      upper(k, sx + s * 0.155, y + 0.058, sz - 0.1, 0.19, 0.07, 7, yellow);
      k.group(xf(sx + s * 0.255, 0, sz + 0.02, 1, [0, -s * Math.PI / 2, 0]), () => { arcade(k, 0, y, 0, { w: 0.18, h: 0.055, d: 0.06, n: 6, wall: yellow, dark: '#6b5230' }); upper(k, 0, y + 0.058, 0, 0.18, 0.06, 6, yellow); });
    }
    arch(k, sx, y, sz - 0.095);
    // Dom José.
    k.add(block(0.045, 0.05, 0.03, 0.003), '#efe5cc', xf(sx, y + 0.03, sz + 0.005));
    k.add(bead(), '#5f8f7a', xf(sx, y + 0.078, sz + 0.005, [0.02, 0.01, 0.008]));
    for (const [a, b] of [[-0.012, 0.004], [-0.012, -0.004], [0.011, 0.004], [0.014, -0.004]]) k.add(cyl(1, 1, 4), '#5f8f7a', xf(sx + a, y + 0.063, sz + 0.005 + b, [0.002, 0.018, 0.002]));
    k.add(bead(), '#5f8f7a', xf(sx + 0.02, y + 0.09, sz + 0.005, [0.0065, 0.01, 0.005], [0, 0, -0.5]));
    k.group(xf(sx - 0.002, y + 0.075, sz + 0.005, 0.85), () => person(k, { jacket: '#5f8f7a', legs: '#5f8f7a', skin: '#5f8f7a', hat: '#5f8f7a' }));
  });
  crowd(k, y + 0.007, [[0.22, 0.55, 0.4, '#e2345f'], [0.25, 0.55, 2.8, '#2b78c4'], [0.44, 0.52, -1.2, '#ffffff'], [0.5, 0.58, 2, '#3cc9b7'], [0.3, 0.6, 1.5, '#ffd23f'], [0.41, 0.61, 1.2, '#8a4fc0'], [0.36, 0.45, -1.57, '#f47a2c']], 1.2);
  for (const x of [0.17, 0.36, 0.55]) lamp(k, x, y, 0.655, 0.1);

  // --- A viewpoint café and the summer festa in the lanes
  const deck = lobe(k, -0.18, 0.62, 0.24, 0.15, 1.4, 44);
  paving(k, deck, y, '#eadfc4');
  for (const [x, z, c] of [[-0.3, 0.62, '#d8342c'], [-0.22, 0.7, '#fffaf0'], [-0.08, 0.7, '#3a8a4a'], [-0.05, 0.6, '#d8342c']] as const) parasol(k, x, y + 0.005, z, c, 1.1);
  crowd(k, y + 0.006, [[-0.26, 0.58, 0.3, '#3cc9b7'], [-0.17, 0.62, -1.5, '#e2345f'], [-0.13, 0.66, 2.3, '#ffd23f'], [-0.27, 0.68, 1, '#ffffff'], [-0.12, 0.56, 1.2, '#2b78c4']], 1.2);
  const poles: [number, number][] = [[-0.38, 0.54], [-0.18, 0.47], [0.03, 0.55], [0.0, 0.74], [-0.2, 0.79], [-0.38, 0.54]];
  poles.forEach(([x, z], i) => {
    if (i === 5) return;
    k.add(cyl(1, 1, 5), '#5a4638', xf(x, y + 0.07, z, [0.003, 0.14, 0.003]));
    stringLights(k, v(x, y + 0.14, z), v(poles[i + 1][0], y + 0.14, poles[i + 1][1]), { n: 9, sag: 0.025, colors: ['#ffd23f', '#e2345f', '#3cc9b7', '#ff9a3c'], size: 0.0075 });
  });

  path(k, [v(-0.36, y + 0.005, 0.64), v(-0.48, y + 0.005, 0.6), v(-0.6, y + 0.005, 0.62)], 0.05, '#eadfc4', { fit: false });
  // --- Belém's tower, standing in the water off the front coast
  const b = coastAt(outline, 2.35, -0.09);
  belem(k, b.x, b.y);

  // --- On the river: a ferry crossing under the bridge, sails, a yacht
  const mid = v((north.x + south.x) / 2, 0, (north.y + south.y) / 2), out = mid.clone().normalize();
  bob(k, Kit.model((m) => sailboat(m, '#ffffff', '#ffffff', '#d8342c')), mid.x + out.x * 0.34 - 0.06, 0, mid.z + out.z * 0.34, { ry: 0.5, amp: 0.004, roll: 0.03, s: 1.2, sea: true });
  bob(k, Kit.model((m) => sailboat(m, '#2f6a9a', '#fff1c0', '#ffd23f')), mid.x - out.x * 0.16, 0, mid.z - out.z * 0.12, { ry: 2.6, amp: 0.004, roll: 0.03, s: 0.9, sea: true });
  bob(k, Kit.model(yacht, 'lisbon-yacht'), 0.98, 0, 0.72, { ry: 0.9, amp: 0.004, roll: 0.02, s: 0.62, sea: true });

  // Pines, planes and jacarandas between.
  const offBridge = awayFrom([v(north.x, 0, north.y), v(south.x, 0, south.y)], 0.1);
  scatter(k, 420, [-0.95, 0.95, -0.9, 0.9], (x, z, i) => {
    const gy = groundY(x, z) - 0.004;
    if (i % 5 === 0) stonePine(k, x, gy, z, 0.13);
    else leafy(k, x, gy, z, 0.09 + hash(i, 2) * 0.03, i, i % 5 === 1 ? ['#b48ad8', '#c49ee4', '#a478cc'] : undefined);
  }, {
    gap: 0.11, clear: 0.03, coast: 0.08, clump: 0.25,
    keep: (x, z) => offTrack(x, z) && offBridge(x, z) && !(x > 0.08 && x < 0.64 && z > 0.55) && !(Math.abs(x - 0.34) < 0.06 && z > -0.15 && z < 0.3) && !insideOutline(deck, x, z) && !(Math.abs(x - sx) < 0.29 && Math.abs(z - sz) < 0.19) && Math.hypot(x - south.x + 0.03, z - south.y - 0.1) > 0.17 && Math.hypot(x - north.x, z - north.y) > 0.1,
  });
}

/** The floor above an arcade: windows, cornice, tiled roof. */
function upper(k: Kit, x: number, y: number, z: number, w: number, d: number, n: number, paint: Paint) {
  k.add(block(w, 0.05, d, 0.002), paint, xf(x, y + 0.025, z));
  for (let i = 0; i < n; i++) {
    k.add(box(), '#fffaf0', xf(x - w / 2 + ((i + 0.5) * w) / n, y + 0.027, z + d / 2, [0.0155, 0.03, 0.003]));
    k.add(box(), C.windowBlue, xf(x - w / 2 + ((i + 0.5) * w) / n, y + 0.027, z + d / 2 + 0.001, [0.0105, 0.024, 0.003]), 'glass');
  }
  k.add(box(), '#fffaf0', xf(x, y + 0.052, z, [w + 0.006, 0.006, d + 0.006]));
  k.add(hipRoof(w + 0.008, d + 0.008, 0.026), TILE, xf(x, y + 0.054, z));
}

/** The Rua Augusta arch, crowned with its three figures. */
function arch(k: Kit, x: number, y: number, z: number) {
  const s = '#fbf6ea';
  k.group(xf(x, y, z), () => {
    const r = 0.03, h = 0.085;
    const hole = Array.from({ length: 13 }, (_, i) => new Vector2(Math.cos((i / 12) * Math.PI) * r, -(h + Math.sin((i / 12) * Math.PI) * r))).concat([new Vector2(-r, -0.001), new Vector2(r, -0.001)]);
    k.add(slab([[-0.062, 0], [0.062, 0], [0.062, 0.145], [-0.062, 0.145]].map(([a, b]) => new Vector2(a, -b)), -0.035, 0.035, 0, 0, [hole]).rotateX(Math.PI / 2), s);
    for (const px of [-0.054, -0.04, 0.04, 0.054]) k.add(cyl(0.9, 1, 7), '#ffffff', xf(px, 0.06, 0.04, [0.005, 0.12, 0.005]));
    k.add(box(), '#ffffff', xf(0, 0.125, 0, [0.138, 0.009, 0.088]));
    k.add(box(), '#e8b83a', xf(0, 0.139, 0.0355, [0.07, 0.007, 0.002]));
    k.add(block(0.09, 0.03, 0.05, 0.002), s, xf(0, 0.158, 0));
    k.add(bead(), '#ffffff', xf(0, 0.195, 0, [0.009, 0.025, 0.008]));
    for (const q of [-1, 1]) k.add(bead(), '#ffffff', xf(q * 0.024, 0.185, 0, [0.009, 0.016, 0.008]));
  });
}

/** Belém's tower on its bastion, lapped by the sea. */
function belem(k: Kit, x: number, z: number) {
  const s = '#f3e8cf', t = '#fffaf0';
  const turret = (px: number, py: number, pz: number, r = 0.011) => {
    k.add(cyl(1, 0.7, 8), s, xf(px, py, pz, [r, 0.03, r]));
    k.add(hemisphere(), t, xf(px, py + 0.015, pz, [r * 1.1, r * 1.5, r * 1.1]));
  };
  k.footprint('structure', () => k.group(xf(x, 0, z, 1.15, [0, 0.35, 0]), () => {
    k.textured(TEX.rock, () => k.add(cyl(1, 1.1, 10), '#b7a27a', xf(0.02, -0.02, 0.03, [0.15, 0.1, 0.13])));
    k.add(slab([[-0.08, -0.06], [-0.08, 0.05], [-0.03, 0.105], [0.03, 0.105], [0.08, 0.05], [0.08, -0.06]].map(([a, b]) => new Vector2(a, b)), 0.02, 0.09, 0.003), s);
    for (const [a, b, l, ry] of [[0, 0.106, 0.06, 0], [-0.056, 0.079, 0.075, -0.83], [0.056, 0.079, 0.075, 0.83], [-0.081, -0.005, 0.11, Math.PI / 2], [0.081, -0.005, 0.11, Math.PI / 2]]) {
      const c = Math.round(l / 0.018);
      for (let i = 0; i < c; i++) { const o = -l / 2 + ((i + 0.5) * l) / c; k.add(box(), t, xf(a + Math.cos(ry) * o, 0.097, b - Math.sin(ry) * o, [0.012, 0.015, 0.006], [0, ry, 0])); }
    }
    for (const [a, b] of [[-0.08, 0.05], [0.08, 0.05], [-0.03, 0.105], [0.03, 0.105]]) turret(a, 0.095, b);
    for (const a of [-0.015, 0.015]) k.add(box(), '#5a4638', xf(a, 0.05, 0.1055, [0.009, 0.014, 0.002]));
    k.add(block(0.09, 0.19, 0.075, 0.002), s, xf(0, 0.18, -0.02));
    k.add(box(), t, xf(0, 0.185, 0.02, [0.075, 0.006, 0.022]));
    for (let i = 0; i < 5; i++) k.add(cyl(1, 1, 5), t, xf(-0.03 + i * 0.015, 0.2, 0.029, [0.0018, 0.028, 0.0018]));
    k.add(box(), t, xf(0, 0.216, 0.02, [0.075, 0.006, 0.024]));
    for (const [wx, wy] of [[-0.02, 0.2], [0, 0.2], [0.02, 0.2], [-0.02, 0.145], [0.02, 0.145], [0, 0.248]]) k.add(box(), '#ffcf7a', xf(wx, wy, 0.0185, [0.009, 0.018, 0.002]), 'glass');
    k.add(box(), t, xf(0, 0.276, -0.02, [0.1, 0.007, 0.085]));
    for (const a of [-1, 1]) for (const b of [-1, 1]) turret(a * 0.046, 0.285, -0.02 + b * 0.038, 0.012);
    for (let i = 0; i < 4; i++) k.add(box(), t, xf(-0.024 + i * 0.016, 0.287, 0.018, [0.01, 0.015, 0.005]));
    k.add(block(0.055, 0.045, 0.045, 0.002), s, xf(0, 0.3, -0.025));
    for (const a of [-1, 1]) for (const b of [-1, 1]) turret(a * 0.027, 0.325, -0.025 + b * 0.022, 0.008);
    pennant(k, 0, 0.32, -0.025, ['#3a8a4a', '#d8342c', '#d8342c'], 0.08, 0.045);
  }));
}
