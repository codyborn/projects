import { Vector2 } from 'three';
import { C, Kit, TOP, archBridge, bead, bench, block, box, bus, car, cone, crowd, cupola, cyl, ferrisWheel, hash, house, lamp, leafy, lobe, mover, traffic, parasol, path, paving, pennant, person, phoneBox, puck, rectOutline, river, road, scatter, slab, stall, towerBlock, v, xf, awayFrom, type Paint } from '../kit';

const STONE = '#e2bd84';
const PALE = '#f4e2bc';
const SLATE = '#434a5c';
const GOLD = '#e8b83a';

/**
 * London: Parliament and its clock tower on the river, the Eye turning, Tower
 * Bridge, St Paul's under the City's glass, the Palace guard in the park, and
 * red buses along the South Bank.
 */
export function london(k: Kit) {
  puck(k, { radius: 0.98, top: '#86c452' });
  const y = TOP;

  // --- The Thames, embankments and bridges
  const thames = [v(-0.98, y + 0.006, 0.29), v(-0.4, y + 0.006, 0.32), v(0.15, y + 0.006, 0.35), v(0.6, y + 0.006, 0.31), v(0.98, y + 0.006, 0.2)];
  river(k, thames, 0.21, '#4f98bf', 0.8, '#b9b2a4');
  const at = (pts: typeof thames, x: number) => {
    let i = 0;
    while (i < pts.length - 2 && x > pts[i + 1].x) i++;
    return pts[i].z + ((x - pts[i].x) / (pts[i + 1].x - pts[i].x)) * (pts[i + 1].z - pts[i].z);
  };
  // Westminster Bridge, green ironwork, three arches.
  const wb = 0.03;
  archBridge(k, v(wb, y + 0.012, at(thames, wb) - 0.155), v(wb, y + 0.012, at(thames, wb) + 0.155), 0.085, 0.04, '#6fae8a');
  for (const s of [-1, 1]) for (let i = 0; i < 6; i++) {
    const t = (i + 0.5) / 6;
    lamp(k, wb + s * 0.039, y + 0.016 + Math.sin(t * Math.PI) * 0.04, at(thames, wb) - 0.15 + t * 0.3, 0.045, '#3f7a5a');
  }
  towerBridge(k, 0.6, y, at(thames, 0.6));

  // --- Parliament along the river
  parliament(k, -0.27, y, 0.085);
  clock(k, 0.0, y, 0.075);

  // --- South Bank: the road, the buses, the Eye
  const bank = [v(-0.92, y + 0.007, 0.56), v(-0.4, y + 0.007, 0.605), v(0.1, y + 0.007, 0.625), v(0.55, y + 0.007, 0.58), v(0.9, y + 0.007, 0.46)];
  road(k, bank, 0.095);
  path(k, [v(wb, y + 0.0065, at(thames, wb) + 0.15), v(wb, y + 0.0065, 0.6)], 0.07, '#5f646d', { fit: false });
  const lane = (o: number) => bank.map((p) => p.clone().add(v(0, 0.002, o)));
  traffic(k, Kit.model((m) => bus(m, C.red, 2)), lane(0.021).reverse(), { speed: 0.055 });
  traffic(k, Kit.model((m) => m.group(xf(0, 0, 0, 0.9), () => car(m, '#1d1f26', { kind: 'taxi' }))), lane(-0.024), { speed: 0.07 });
  ferrisWheel(k, -0.52, 0.475, 0.2, { ry: 0, rim: '#eef2f6', pods: 'capsule', gondolas: ['#dce9f2'], count: 20, speed: 0.12, frame: 'back', frameColor: '#eef2f6' });
  // Below the road: a green with a phone box, a stall and a pub.
  phoneBoxes(k, 0.2, y, 0.705);
  house(k, -0.18, y, 0.74, { w: 0.15, d: 0.095, floors: 2, h: 0.125, wall: '#2f4a3f', roof: '#7a4030', trim: '#e8b83a', door: '#8a2a2a', boxes: true, chimney: true, shop: true, bays: 4 });
  paving(k, lobe(k, 0.13, 0.76, 0.18, 0.07, 2, 36), y, '#cfc8ba');
  for (const [x, z, c] of [[0.08, 0.79, '#2b5fb4'], [0.0, 0.76, '#c4322a']] as const) parasol(k, x, y + 0.005, z, c, 1);
  stall(k, 0.29, y + 0.004, 0.74, '#2b5fb4', { ry: -0.15, s: 1.15 });
  crowd(k, y + 0.006, [[0.14, 0.76, 0, '#e2345f'], [0.05, 0.74, 2, '#ffffff'], [0.27, 0.79, 1.4, '#ffd23f'], [0.33, 0.78, 1.8, '#2b78c4']], 1.25);
  for (const x of [-0.72, -0.28, 0.32, 0.75]) lamp(k, x, y, at(bank, x) - 0.062, 0.095);

  // A clipper on the river.
  const clipper = Kit.model((m) => {
    m.add(slab([[0.09, 0], [0.06, 0.02], [-0.08, 0.023], [-0.08, -0.023], [0.06, -0.02]].map(([a, b]) => new Vector2(a, b)), -0.004, 0.014, 0.002, 0.15), '#23405c');
    m.add(block(0.11, 0.018, 0.036, 0.004), '#fffaf0', xf(-0.012, 0.023, 0));
    m.add(box(), '#bfe0f0', xf(-0.012, 0.025, 0, [0.1, 0.008, 0.037]), 'glass');
    m.add(block(0.03, 0.012, 0.024, 0.003), '#fffaf0', xf(0.015, 0.038, 0));
    m.add(box(), '#d8342c', xf(-0.04, 0.034, 0, [0.03, 0.004, 0.03]));
  });
  const run = thames.map((p) => p.clone().setY(y + 0.008).setZ(p.z + 0.01));
  mover(k, clipper, [run[0].clone().lerp(run[1], 0.3), run[1], run[2], run[2].clone().lerp(run[3], 0.72)], { speed: 0.05, pingPong: true, dwell: 1.5 });

  // --- St Paul's and the City
  stPauls(k, 0.27, y, -0.12);
  gherkin(k, 0.5, y, -0.38);
  shard(k, 0.72, y, -0.24);
  towerBlock(k, 0.37, y, -0.47, { w: 0.09, d: 0.085, h: 0.4, wall: '#dfe6ea', glass: '#7fb4d0', skin: 'curtain', top: 'plant' });
  towerBlock(k, 0.6, y, -0.55, { w: 0.1, d: 0.08, h: 0.3, wall: '#8e9aa4', glass: '#a9d2e8', skin: 'bands', tiers: [[0.07, 0.7]], ry: -0.2 });
  towerBlock(k, 0.61, y, -0.05, { w: 0.1, d: 0.09, h: 0.14, wall: '#c98a6a', glass: '#4f7a94', top: 'garden', ry: -0.1 });
  towerBlock(k, 0.76, y, -0.03, { w: 0.09, d: 0.09, h: 0.18, wall: '#efe5cc', glass: '#4f7a94', ry: -0.25 });

  // --- The Palace, the Mall and the guard
  palace(k, -0.36, y, -0.54);
  const mall = [v(-0.36, y + 0.006, -0.36), v(-0.32, y + 0.006, -0.2), v(-0.16, y + 0.006, -0.1), v(0.06, y + 0.006, -0.1), v(0.12, y + 0.006, 0.06)];
  paving(k, lobe(k, -0.36, -0.36, 0.2, 0.09, 1.6, 40), y, '#dcae98');
  path(k, mall, 0.06, '#d9a08a', { fit: false });
  k.footprint('structure', () => {
    k.add(cyl(1, 1, 20), PALE, xf(-0.36, y + 0.012, -0.345, [0.045, 0.014, 0.045]));
    k.add(cyl(0.7, 1, 10), '#ffffff', xf(-0.36, y + 0.045, -0.345, [0.016, 0.06, 0.016]));
    k.add(bead(), GOLD, xf(-0.36, y + 0.088, -0.345, [0.007, 0.016, 0.007]));
    for (const s of [-1, 1]) k.add(bead(), GOLD, xf(-0.36 + s * 0.01, y + 0.096, -0.345, [0.01, 0.004, 0.003], [0, 0, s * 0.6]));
  });
  const guard = Kit.model((m) => {
    for (let i = 0; i < 4; i++) for (const s of [-1, 1]) m.group(xf(-i * 0.03, 0, s * 0.012, 1.15), () => { person(m, { jacket: '#d8242c', legs: '#1d2330' }); m.add(bead(), '#1a1a1e', xf(0, 0.054, 0, [0.0075, 0.012, 0.0075])); });
  });
  mover(k, guard, [v(-0.5, y + 0.007, -0.4), v(-0.36, y + 0.007, -0.41), v(-0.2, y + 0.007, -0.39)], { speed: 0.035, pingPong: true });
  crowd(k, y + 0.006, [[-0.45, -0.31, 1.4, '#2b78c4'], [-0.41, -0.295, 1.7, '#ffd23f'], [-0.27, -0.31, 1.9, '#ffffff'], [-0.22, -0.13, 0.4, '#3cc9b7'], [0.02, -0.1, 3, '#8a4fc0']], 1.2);
  // The park: a lake with a curl of path and terraces beyond.
  for (const [x, z, ry] of [[-0.79, -0.18, 0.3], [-0.8, -0.03, 0.25]] as const) for (let i = 0; i < 1; i++) house(k, x, y, z, { w: 0.2, d: 0.09, floors: 3, h: 0.15, bays: 5, kind: 'flat', wall: '#fffaf0', roof: '#efe5cc', door: '#1d2330', ry: Math.PI / 2 - 0.1 + ry * 0.2 });
  for (const [x, z, ry] of [[-0.55, -0.12, 0.5], [-0.22, -0.2, -0.6]]) bench(k, x, y, z, ry);

  const off = [awayFrom(thames, 0.15), awayFrom(bank, 0.075), awayFrom(mall, 0.05)];
  scatter(k, 700, [-0.95, 0.95, -0.92, 0.9], (x, z, i) => leafy(k, x, y, z, 0.1 + hash(i, 8) * 0.045, i), {
    gap: 0.088, clear: 0.035, clump: 0.25, coast: 0.08,
    keep: (x, z) => off.every((f) => f(x, z)) && !(x > -0.6 && x < 0.1 && z > 0 && z < 0.2) && Math.hypot((x + 0.36) / 0.23, (z + 0.37) / 0.12) > 1 && !(z > 0.66 && x > -0.3 && x < 0.38) && Math.hypot(x + 0.52, z - 0.47) > 0.16,
  });
}

/** Gothic range: buttresses, tall windows, pinnacles. Centred on x, front on +z. */
function gothic(k: Kit, x: number, z: number, w: number, d: number, h: number, n: number) {
  k.add(block(w, h, d, 0.002), STONE, xf(x, h / 2, z));
  for (let i = 0; i <= n; i++) {
    const px = x - w / 2 + (i / n) * w;
    k.add(box(), PALE, xf(px, h / 2 + 0.004, z + d / 2 + 0.003, [0.006, h + 0.008, 0.009]));
    k.add(cone(4), PALE, xf(px, h + 0.008, z + d / 2 + 0.003, [0.0055, 0.024, 0.0055], [0, Math.PI / 4, 0]));
    if (i === n) break;
    const c = px + w / n / 2, ww = (w / n) * 0.44;
    for (const [wy, wh] of [[h * 0.22, h * 0.24], [h * 0.52, h * 0.24], [h * 0.81, h * 0.18]]) k.add(box(), C.windowBlue, xf(c, wy, z + d / 2 + 0.001, [ww, wh, 0.003]), 'glass');
  }
  for (const f of [0.37, 0.68, 1]) k.add(box(), PALE, xf(x, h * f, z + d / 2 + 0.002, [w, 0.004, 0.006]));
}

/** The Palace of Westminster: river front, pitched roof, central spire, Victoria Tower. */
function parliament(k: Kit, x: number, y: number, z: number) {
  k.footprint('structure', () => k.group(xf(x, y, z, 1, [0, -0.035, 0]), () => {
    k.add(block(0.54, 0.012, 0.18, 0.002), '#c9bfa8', xf(0.0, 0.004, 0.005));
    gothic(k, 0.025, 0.02, 0.38, 0.09, 0.115, 16);
    for (const s of [-1, 1]) gothic(k, 0.025 + s * 0.165, 0.027, 0.06, 0.096, 0.145, 3);
    gothic(k, 0.025, 0.026, 0.07, 0.094, 0.14, 3);
    const roof = (w: number, h: number, rx: number, rd: number, rz: number) => { for (const s of [-1, 1]) k.add(block(w, 0.005, rd * 0.72, 0.001), SLATE, xf(rx, h + rd * 0.25, rz + s * rd * 0.25, 1, [s * 0.8, 0, 0])); k.add(slab([[-rd / 2, 0], [rd / 2, 0], [0, rd * 0.5]].map(([a, b]) => new Vector2(a, -b)), -w / 2 + 0.003, w / 2 - 0.003, 0).rotateX(Math.PI / 2), STONE, xf(rx, h, rz, 1, [0, Math.PI / 2, 0])); };
    roof(0.37, 0.115, 0.025, 0.075, 0.015);
    // Central lantern.
    k.add(cyl(0.9, 1, 8), STONE, xf(0.025, 0.19, -0.01, [0.026, 0.1, 0.026]));
    for (let i = 0; i < 8; i++) { const a = (i / 8) * Math.PI * 2; k.add(cone(4), PALE, xf(0.025 + Math.cos(a) * 0.024, 0.235, -0.01 + Math.sin(a) * 0.024, [0.004, 0.03, 0.004])); k.add(box(), '#ffcf7a', xf(0.025 + Math.cos(a) * 0.0245, 0.2, -0.01 + Math.sin(a) * 0.0245, [0.002, 0.05, 0.008], [0, -a, 0]), 'glass'); }
    k.add(cone(8), SLATE, xf(0.025, 0.24, -0.01, [0.021, 0.1, 0.021]));
    // Victoria Tower.
    k.group(xf(-0.225, 0, 0.0), () => {
      k.add(block(0.09, 0.33, 0.09, 0.002), STONE, xf(0, 0.165, 0));
      for (const ry of [0, Math.PI / 2, -Math.PI / 2, Math.PI]) k.group(xf(0, 0, 0, 1, [0, ry, 0]), () => {
        for (const [wy, wh] of [[0.13, 0.06], [0.215, 0.07], [0.29, 0.04]]) for (const c of [-1, 0, 1]) k.add(box(), C.windowBlue, xf(c * 0.022, wy, 0.0455, [0.013, wh, 0.003]), 'glass');
        for (const f of [0.085, 0.17, 0.26, 0.33]) k.add(box(), PALE, xf(0, f, 0.046, [0.092, 0.005, 0.005]));
        for (let i = 0; i < 5; i++) k.add(box(), PALE, xf(-0.032 + i * 0.016, 0.34, 0.043, [0.008, 0.014, 0.004]));
      });
      k.add(box(), '#5a4638', xf(0, 0.034, 0.0465, [0.034, 0.066, 0.003]));
      for (const a of [-1, 1]) for (const b of [-1, 1]) {
        k.add(cyl(1, 1, 8), PALE, xf(a * 0.045, 0.185, b * 0.045, [0.011, 0.37, 0.011]));
        k.add(cone(8), SLATE, xf(a * 0.045, 0.37, b * 0.045, [0.013, 0.035, 0.013]));
        k.add(bead(), GOLD, xf(a * 0.045, 0.407, b * 0.045, 0.0038));
      }
      k.add(cyl(1, 1, 5), '#4a4a50', xf(0, 0.39, 0, [0.0022, 0.12, 0.0022]));
      k.add(box(), '#23408a', xf(0.026, 0.433, 0, [0.05, 0.03, 0.002]));
      k.add(box(), '#ffffff', xf(0.026, 0.433, 0, [0.05, 0.009, 0.0026])); k.add(box(), '#ffffff', xf(0.026, 0.433, 0, [0.01, 0.03, 0.0026]));
      k.add(box(), '#d8242c', xf(0.026, 0.433, 0, [0.05, 0.005, 0.0032])); k.add(box(), '#d8242c', xf(0.026, 0.433, 0, [0.0055, 0.03, 0.0032]));
    });
    // Riverside terrace.
    k.add(box(), '#c9bfa8', xf(0.025, 0.008, 0.088, [0.4, 0.016, 0.03]));
    for (let i = 0; i < 8; i++) k.add(box(), i % 2 ? '#d8342c' : '#fffaf0', xf(-0.13 + i * 0.044, 0.034, 0.09, [0.036, 0.003, 0.022], [0.2, 0, 0]));
  }));
}

/** The Elizabeth Tower. */
function clock(k: Kit, x: number, y: number, z: number) {
  k.footprint('structure', () => k.group(xf(x, y, z), () => {
    const w = 0.066, h = 0.36;
    k.add(block(w + 0.014, 0.05, w + 0.014, 0.002), STONE, xf(0, 0.025, 0));
    k.add(block(w, h, w, 0.002), STONE, xf(0, h / 2, 0));
    k.add(block(w + 0.014, 0.082, w + 0.014, 0.002), PALE, xf(0, h + 0.03, 0));
    for (const ry of [0, Math.PI / 2, -Math.PI / 2, Math.PI]) k.group(xf(0, 0, 0, 1, [0, ry, 0]), () => {
      for (const c of [-1.5, -0.5, 0.5, 1.5]) {
        k.add(box(), PALE, xf(c * 0.0155 + (c > 0 ? 0.0075 : -0.0075), 0.2, w / 2 + 0.001, [0.0035, 0.28, 0.004]));
        for (let f = 0; f < 5; f++) k.add(box(), C.windowBlue, xf(c * 0.0148, 0.09 + f * 0.056, w / 2 + 0.0005, [0.0052, 0.036, 0.003]), 'glass');
      }
      for (let f = 0; f < 5; f++) k.add(box(), PALE, xf(0, 0.063 + f * 0.056, w / 2 + 0.001, [w, 0.004, 0.005]));
      const cz = w / 2 + 0.0075, cy = h + 0.03;
      k.add(box(), GOLD, xf(0, cy, cz, [0.068, 0.068, 0.002]));
      k.add(cyl(1, 1, 24), '#2b3a5c', xf(0, cy, cz + 0.001, [0.0325, 0.003, 0.0325], [Math.PI / 2, 0, 0]));
      k.add(cyl(1, 1, 24), '#fff6dc', xf(0, cy, cz + 0.002, [0.0285, 0.003, 0.0285], [Math.PI / 2, 0, 0]), 'glass');
      for (let i = 0; i < 12; i++) { const a = (i / 12) * Math.PI * 2; k.add(box(), '#1d2330', xf(Math.sin(a) * 0.0245, cy + Math.cos(a) * 0.0245, cz + 0.0036, [0.0022, 0.005, 0.001], [0, 0, -a])); }
      for (const [a, l, t] of [[1.05, 0.016, 0.0036], [5.24, 0.023, 0.0024]]) k.add(box(), '#1d2330', xf((Math.sin(a) * l) / 2, cy + (Math.cos(a) * l) / 2, cz + 0.0042, [t, l, 0.001], [0, 0, -a]));
      for (let i = 0; i < 5; i++) k.add(box(), '#ffcf7a', xf(-0.025 + i * 0.0125, h + 0.09, 0.0325, [0.0065, 0.024, 0.002]), 'glass');
    });
    k.add(block(0.064, 0.036, 0.064, 0.002), STONE, xf(0, h + 0.089, 0));
    k.add(box(), GOLD, xf(0, h + 0.108, 0, [0.078, 0.004, 0.078]));
    k.add(cyl(0.5, 1, 4), SLATE, xf(0, h + 0.13, 0, [0.054, 0.04, 0.054], [0, Math.PI / 4, 0]));
    k.add(block(0.034, 0.022, 0.034, 0.002), GOLD, xf(0, h + 0.16, 0));
    k.add(cone(4), SLATE, xf(0, h + 0.17, 0, [0.031, 0.085, 0.031], [0, Math.PI / 4, 0]));
    k.add(bead(), GOLD, xf(0, h + 0.258, 0, 0.0055));
    for (const a of [-1, 1]) for (const b of [-1, 1]) k.add(cone(6), GOLD, xf(a * 0.037, h + 0.07, b * 0.037, [0.0055, 0.04, 0.0055]));
  }));
}

/** Tower Bridge, spanning the river north to south. */
function towerBridge(k: Kit, x: number, y: number, z: number) {
  k.footprint('structure', () => k.group(xf(x, y, z, 1, [0, 0.12, 0]), () => {
    const stone = '#e6d6b4', blue = '#5fa8d0', H = 0.235;
    k.add(block(0.062, 0.01, 0.42, 0.002), '#5f646d', xf(0, 0.045, 0));
    for (const s of [-1, 1]) {
      k.add(box(), blue, xf(s * 0.032, 0.054, 0, [0.003, 0.014, 0.42]));
      k.add(box(), '#ffffff', xf(s * 0.0325, 0.061, 0, [0.004, 0.002, 0.42]));
      // Abutments with ramps down to the banks.
      k.add(block(0.075, 0.05, 0.05, 0.002), '#b9b2a4', xf(0, 0.02, s * 0.18));
      k.add(block(0.062, 0.01, 0.075, 0.002), '#5f646d', xf(0, 0.0245, s * 0.234, 1, [s * 0.62, 0, 0]));
      k.group(xf(0, 0, s * 0.072), () => {
        k.add(block(0.1, 0.045, 0.062, 0.004), '#a9a294', xf(0, 0.015, 0));
        k.add(block(0.078, H, 0.05, 0.002), stone, xf(0, 0.04 + H / 2, 0));
        // The road passes through.
        for (const q of [-1, 1]) {
          k.add(box(), '#3a2f2a', xf(0, 0.072, q * 0.0252, [0.042, 0.05, 0.002]));
          k.add(cyl(1, 1, 12), '#3a2f2a', xf(0, 0.097, q * 0.0252, [0.021, 0.002, 0.021], [Math.PI / 2, 0, 0]));
          for (const wy of [0.145, 0.19, 0.235]) for (const c of [-1, 0, 1]) k.add(box(), '#ffcf7a', xf(c * 0.019, wy, q * 0.0255, [0.0095, 0.024, 0.002]), 'glass');
          for (const wy of [0.11, 0.165, 0.225]) k.add(box(), '#ffcf7a', xf(q * 0.0395, wy, 0, [0.002, 0.026, 0.014]), 'glass');
        }
        for (const f of [0.125, 0.168, 0.213, 0.275]) k.add(box(), '#fff6e4', xf(0, f, 0, [0.082, 0.004, 0.054]));
        for (const a of [-1, 1]) for (const b of [-1, 1]) {
          k.add(cyl(1, 1, 8), stone, xf(a * 0.039, 0.165, b * 0.025, [0.0095, 0.25, 0.0095]));
          k.add(cone(8), SLATE, xf(a * 0.039, 0.29, b * 0.025, [0.0115, 0.042, 0.0115]));
          k.add(bead(), GOLD, xf(a * 0.039, 0.334, b * 0.025, 0.0035));
        }
        k.add(cone(4), SLATE, xf(0, 0.276, 0, [0.043, 0.082, 0.032], [0, Math.PI / 4, 0]));
        k.add(bead(), GOLD, xf(0, 0.362, 0, [0.004, 0.009, 0.004]));
        // Suspension chains down to the shore.
        for (const q of [-1, 1]) for (let i = 0; i < 6; i++) {
          const f = (t: number) => ({ z: s * (0.026 + t * 0.09), y: 0.2 - 0.145 * (1 - (1 - t) * (1 - t)) });
          const a = f(i / 6), b = f((i + 1) / 6), l = Math.hypot(b.z - a.z, b.y - a.y);
          k.add(box(), blue, xf(q * 0.032, (a.y + b.y) / 2, (a.z + b.z) / 2, [0.0045, 0.006, l + 0.002], [-Math.atan2(b.y - a.y, b.z - a.z), 0, 0]));
          k.add(box(), '#ffffff', xf(q * 0.032, (a.y + 0.05) / 2, a.z, [0.0018, Math.max(0.002, a.y - 0.05), 0.0018]));
        }
      });
    }
    for (const s of [-1, 1]) {
      k.add(box(), blue, xf(s * 0.024, 0.222, 0, [0.009, 0.007, 0.1]));
      k.add(box(), '#ffffff', xf(s * 0.024, 0.236, 0, [0.009, 0.02, 0.1]));
      for (let i = 0; i < 6; i++) k.add(box(), '#a9d2e8', xf(s * 0.024, 0.236, -0.0375 + i * 0.015, [0.0105, 0.012, 0.009]), 'glass');
      k.add(box(), blue, xf(s * 0.024, 0.248, 0, [0.011, 0.004, 0.1]));
    }
  }));
}

/** St Paul's: twin west towers, a two-story portico, and the dome. */
function stPauls(k: Kit, x: number, y: number, z: number) {
  const s = '#f0ebe0', lead = '#8fa3ae';
  k.footprint('structure', () => k.group(xf(x, y, z), () => {
    k.add(block(0.17, 0.1, 0.24, 0.002), s, xf(0, 0.05, -0.02));
    k.add(block(0.25, 0.1, 0.08, 0.002), s, xf(0, 0.05, -0.04));
    for (let i = 0; i < 6; i++) for (const q of [-1, 1]) k.add(box(), C.windowBlue, xf(q * 0.0855, 0.06, -0.12 + i * 0.043, [0.003, 0.04, 0.014]), 'glass');
    for (const [d, w] of [[0.24, 0.176], [0.08, 0.256]]) k.add(box(), '#ffffff', xf(0, 0.102, d === 0.24 ? -0.02 : -0.04, [w, 0.006, d + 0.006]));
    const f = 0.104;
    for (let q = 0; q < 5; q++) k.add(box(), '#d9d2c4', xf(0, 0.013 - q * 0.0025, f + 0.016 + q * 0.006, [0.1, 0.005, 0.007]));
    for (let i = 0; i < 6; i++) { const cx = -0.04 + i * 0.016; k.add(cyl(0.9, 1, 7), '#ffffff', xf(cx, 0.038, f + 0.008, [0.0036, 0.052, 0.0036])); if (i && i < 5) k.add(cyl(0.9, 1, 7), '#ffffff', xf(cx, 0.088, f + 0.007, [0.0032, 0.04, 0.0032])); }
    for (const h of [0.066, 0.11]) k.add(box(), '#ffffff', xf(0, h, f + 0.006, [0.096, 0.005, 0.018]));
    k.add(slab([[-0.045, 0], [0.045, 0], [0, 0.024]].map(([a, b]) => new Vector2(a, -b)), 0, 0.016, 0).rotateX(Math.PI / 2), '#ffffff', xf(0, 0.112, f - 0.002));
    k.add(box(), '#5a4638', xf(0, 0.034, f - 0.0015, [0.016, 0.04, 0.003]));
    for (const q of [-1, 1]) k.group(xf(q * 0.068, 0, f - 0.018), () => {
      k.add(block(0.04, 0.14, 0.04, 0.002), s, xf(0, 0.07, 0));
      k.add(cyl(1, 1, 16), '#fff6dc', xf(0, 0.12, 0.0205, [0.011, 0.002, 0.011], [Math.PI / 2, 0, 0]), 'glass');
      k.add(box(), C.windowBlue, xf(0, 0.06, 0.0205, [0.013, 0.034, 0.002]), 'glass');
      k.add(cyl(0.9, 1, 8), s, xf(0, 0.155, 0, [0.015, 0.032, 0.015]));
      for (let i = 0; i < 6; i++) k.add(cyl(1, 1, 5), '#ffffff', xf(Math.cos(i * 1.047) * 0.0165, 0.155, Math.sin(i * 1.047) * 0.0165, [0.0024, 0.03, 0.0024]));
      k.add(bead(), lead, xf(0, 0.174, 0, [0.014, 0.017, 0.014]));
      k.add(bead(), GOLD, xf(0, 0.194, 0, 0.0042));
    });
    k.add(cyl(1, 1, 24), s, xf(0, 0.115, -0.04, [0.068, 0.035, 0.068]));
    for (let i = 0; i < 20; i++) { const a = (i / 20) * Math.PI * 2; k.add(cyl(1, 1, 5), '#ffffff', xf(Math.cos(a) * 0.063, 0.153, -0.04 + Math.sin(a) * 0.063, [0.003, 0.044, 0.003])); }
    cupola(k, 0, 0.13, -0.04, 0.058, lead, { drum: s, drumH: 0.05, tall: 1.1, finial: GOLD });
  }));
  paving(k, rectOutline(x, z + 0.15, 0.2, 0.07), y, '#cfc8ba', 0.004);
  crowd(k, y + 0.005, [[x - 0.05, z + 0.16, 1.2, '#e2345f'], [x + 0.04, z + 0.165, 2, '#ffd23f']], 1.15);
}

/** The Gherkin: a swelling glass tower with spiral bands. */
function gherkin(k: Kit, x: number, y: number, z: number) {
  k.footprint('structure', () => {
    const n = 14, H = 0.4, r = (t: number) => 0.05 * (0.82 + 0.36 * Math.sin(Math.min(1, t * 1.15 + 0.08) * Math.PI * 0.72)) * Math.sqrt(Math.max(0.0, 1 - Math.pow(t, 5)));
    for (let i = 0; i < n; i++) {
      const a = r(i / n), b = Math.max(0.004, r((i + 1) / n));
      k.add(cyl(b / a, 1, 18), i % 2 ? '#6fa8c4' : '#86bcd4', xf(x, y + ((i + 0.5) / n) * H, z, [a, H / n, a]), 'glass');
      for (let q = 0; q < 6; q++) for (const s of [-1, 1]) {
        const th = q * 1.047 + s * i * 0.2, p = Math.cos(th), m = Math.sin(th), rr = (a + b) / 2;
        if (i < n - 1) k.add(box(), s > 0 ? '#2f4a5c' : '#e6eef2', xf(x + p * rr, y + ((i + 0.5) / n) * H, z + m * rr, [0.003, H / n + 0.003, 0.0055], [s * 0.32, -th, Math.atan2(a - b, H / n)]));
      }
    }
  });
}

/** The Shard: splinters of glass leaning together. */
function shard(k: Kit, x: number, y: number, z: number) {
  k.footprint('structure', () => k.group(xf(x, y, z, 1, [0, 0.35, 0]), () => {
    const H = 0.66;
    k.add(cyl(0.12, 1, 4), '#a9cfe0', xf(0, H * 0.47, 0, [0.078, H * 0.94, 0.078], [0, Math.PI / 4, 0]), 'glass');
    for (let i = 1; i < 19; i++) { const t = i / 20, w = 0.078 * (1 - 0.88 * t) * Math.SQRT2 + 0.002; k.add(box(), '#e9f3f7', xf(0, t * H * 0.94, 0, [w, 0.0025, w])); }
    for (let s = 0; s < 4; s++) k.group(xf(0, 0, 0, 1, [0, (s * Math.PI) / 2, 0]), () => {
      const h = H * (0.97 + (s % 3) * 0.04), pane = slab([[-0.044, 0], [0.044, 0], [0.007, h], [-0.004, h * 0.97]].map(([a, b]) => new Vector2(a, -b)), 0, 0.0025, 0).rotateX(Math.PI / 2);
      k.add(pane, '#d3e8f0', xf(0, 0, 0.058, 1, [-0.078, 0, 0]));
    });
  }));
}

/** Buckingham Palace, railings and all. */
function palace(k: Kit, x: number, y: number, z: number) {
  house(k, x, y, z, { w: 0.42, d: 0.1, h: 0.125, floors: 3, bays: 13, kind: 'flat', wall: '#efe4cc', roof: '#fffaf0', door: '#3a2f2a' });
  k.footprint('structure', () => k.group(xf(x, y, z), () => {
    for (const px of [-0.18, 0, 0.18]) {
      k.add(block(0.074, 0.13, 0.02, 0.002), '#f6eedb', xf(px, 0.065, 0.052));
      for (let i = 0; i < 4; i++) k.add(cyl(1, 1, 6), '#fffaf0', xf(px - 0.027 + i * 0.018, 0.08, 0.064, [0.0036, 0.08, 0.0036]));
      for (let i = 0; i < 3; i++) k.add(box(), C.windowBlue, xf(px - 0.018 + i * 0.018, 0.085, 0.0625, [0.009, 0.03, 0.002]), 'glass');
      k.add(slab([[-0.04, 0], [0.04, 0], [0, 0.018]].map(([a, b]) => new Vector2(a, -b)), 0, 0.024, 0).rotateX(Math.PI / 2), '#fffaf0', xf(px, 0.128, 0.046));
      k.add(box(), '#3a2f2a', xf(px, 0.018, 0.0625, [0.018, 0.036, 0.002]));
    }
    pennant(k, 0, 0.13, 0, ['#d8242c', '#e8b83a'], 0.11, 0.05);
    for (let i = 0; i < 25; i++) {
      const px = -0.2 + i * (0.4 / 24);
      if (Math.abs(px) < 0.02) continue;
      k.add(box(), '#1d2330', xf(px, 0.018, 0.105, [0.002, 0.036, 0.002]));
      if (i % 6 === 0) { k.add(box(), '#efe4cc', xf(px, 0.02, 0.105, [0.01, 0.04, 0.01])); k.add(bead(), '#ffe9a8', xf(px, 0.045, 0.105, 0.006), 'glass'); }
    }
    for (const s of [-1, 1]) k.add(box(), GOLD, xf(s * 0.11, 0.035, 0.105, [0.18, 0.002, 0.002]));
  }));
}

/** Two phone boxes and a post box, scaled to the street. */
function phoneBoxes(k: Kit, x: number, y: number, z: number) {
  k.group(xf(x, y, z, 0.42), () => phoneBox(k, 0, 0, 0));
  k.add(cyl(1, 1, 10), '#d8242c' as Paint, xf(x + 0.06, y + 0.022, z, [0.009, 0.044, 0.009]));
  k.add(cyl(1, 1, 10), '#b01c24', xf(x + 0.06, y + 0.046, z, [0.0105, 0.005, 0.0105]));
  k.add(box(), '#1d2330', xf(x + 0.06, y + 0.035, z + 0.009, [0.009, 0.0022, 0.002]));
}
