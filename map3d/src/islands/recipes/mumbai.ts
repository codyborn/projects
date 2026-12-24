import { convoy,
  C, Kit, arcade, awayFrom, bead, block, bob, box, bus, car, cone, crowd, cupola, cyl, fanPalm, hash, hemisphere, lamp, traffic, parasol, path, paving, person, poly, puck, road, rowboat, scaleOutline, scatter, slab, stall, step, stringLights, towerBlock, tukTuk, v, xf, blobOutline, plateau,
} from '../kit';

/**
 * Mumbai: the Gateway of India on its quay with the Taj behind, a Gothic
 * railway terminus and Art Deco flats, cricket on the maidan, rickshaws and
 * red buses on the seafront road, and the evening crowd on the beach below.
 */
export function mumbai(k: Kit) {
  const BEACH = 0.16, HIGH = 0.38;
  puck(k, { radius: 0.99, top: '#f2dba4', side: '#dfba70', sideDark: C.sandDark, topY: BEACH });
  const land = scaleOutline(blobOutline(k.rand, 0.84, 0.05, 56, [1.08, 0.82]), 1, 0, -0.2);
  plateau(k, land, BEACH - 0.03, HIGH, '#93c455', '#c9a06a');
  const at = (x: number, z: number, y = 0) => v(x, HIGH + y, z);
  const y = HIGH + 0.004;

  // --- The quay and the Gateway
  const quay = poly([[-0.27, 0.262], [0.27, 0.262], [0.27, 0.58], [0.2, 0.66], [-0.2, 0.66], [-0.27, 0.58]]);
  step(k, quay, BEACH, HIGH + 0.004, '#e2d5b8', '#b9a684');
  for (let i = 0; i < 9; i++) k.add(box(), '#cdbb98', xf(0, y + 0.0008, 0.29 + i * 0.042, [0.5, 0.0012, 0.0025]));
  k.footprint('structure', () => gatewayOfIndia(k, 0, y, 0.45));
  for (let i = 0; i < 7; i++) k.add(box(), i % 2 ? '#d8c8a4' : '#cbb98f', xf(0, HIGH - 0.02 - i * 0.03, 0.672 + i * 0.016, [0.16, 0.034, 0.018]));
  crowd(k, y, [[-0.17, 0.38, 0.6, '#e2345f'], [-0.15, 0.4, 0.4, '#ffd23f'], [0.15, 0.39, 2.4, '#2b78c4'], [0.19, 0.42, 2.8, '#ff9e2c'], [-0.05, 0.56, 1.5, '#3cc9b7'], [-0.02, 0.57, 1.7, '#e2345f'], [0.05, 0.6, 1.2, '#ffffff'], [0.12, 0.56, 1.8, '#c94fb0'], [-0.13, 0.58, 1.4, '#ff9e2c'], [-0.18, 0.54, 0, '#ffffff'], [0.2, 0.55, 3, '#4fa83a']], 1.2);
  for (const [x, z] of [[-0.24, 0.36], [0.24, 0.36], [-0.24, 0.56], [0.24, 0.56]]) lamp(k, x, y, z, 0.1);
  k.group(xf(0.17, y, 0.5, 1), () => { k.add(cyl(1, 1, 5), '#8a8f96', xf(0, 0.04, 0, [0.0015, 0.08, 0.0015])); ['#e2345f', '#ffd23f', '#3cc9b7', '#ff9e2c', '#8a4fc0', '#2b78c4'].forEach((c, i) => k.add(bead(), c, xf(Math.cos(i * 1.05) * 0.013, 0.085 + (i % 3) * 0.011, Math.sin(i * 1.05) * 0.013, [0.009, 0.011, 0.009]))); });

  // --- The Taj, facing the water
  paving(k, poly([[-0.52, 0.0], [-0.09, -0.05], [-0.08, 0.13], [-0.25, 0.14], [-0.5, 0.075]]), HIGH, '#e2d5b8', 0.004);
  k.footprint('structure', () => tajHotel(k, -0.3, y, -0.09, 0.12));
  // --- The terminus: striped stone, a great dome, the clock
  k.footprint('structure', () => terminus(k, 0.3, y, -0.42, -0.1));
  // A local train in and out of the platform behind it.
  const rail = [at(-0.78, -0.55, 0.008), at(-0.3, -0.66, 0.008), at(0.2, -0.66, 0.008), at(0.62, -0.58, 0.008)];
  const shore = k.shore;
  k.shore = land;
  path(k, rail, 0.05, '#9a8f82', { reach: 0 });
  for (let i = 0; i < 3; i++) for (let j = 0; j < 12; j++) { const p = rail[i].clone().lerp(rail[i + 1], (j + 0.5) / 12); k.add(box(), '#6b4d3a', xf(p.x, HIGH + 0.0105, p.z + (i === 1 ? -0.004 : 0), [0.008, 0.003, 0.036])); }
  const local = Kit.model((m) => {
    for (const c of [0]) {
      m.add(block(0.088, 0.036, 0.03, 0.004), '#f2ead8', xf(c * 0.092, 0.024, 0));
      m.add(box(), '#6a3f9a', xf(c * 0.092, 0.015, 0, [0.0882, 0.012, 0.0306]));
      m.add(box(), '#2f4a68', xf(c * 0.092, 0.03, 0, [0.08, 0.01, 0.0308]), 'glass');
      for (const d of [-0.026, 0.026]) m.add(box(), '#2a2a30', xf(c * 0.092 + d, 0.022, 0, [0.012, 0.024, 0.0312]));
      m.add(cyl(1, 1, 4), '#8a8f96', xf(c * 0.092, 0.05, 0, [0.0012, 0.016, 0.0012]));
    }
  });
  convoy(k, [0, 1, 2].map(() => ({ model: local, length: 0.092 })), [at(-0.52, -0.62, 0.012), at(-0.2, -0.675, 0.012), at(0.15, -0.67, 0.012), at(0.4, -0.63, 0.012)], { speed: 0.09 });

  // --- Marine Drive's flats and the towers behind
  const flats: [number, number, number, string, string][] = [[0.52, -0.12, -0.12, '#f7ecd0', '#3fb0a8'], [0.66, -0.17, -0.2, '#f6cdb8', '#e07a5c'], [0.79, -0.24, -0.35, '#cfe6dc', '#4f8fb0']];
  for (const [x, z, ry, wall, band] of flats) deco(k, x, y, z, ry, wall, band);
  towerBlock(k, 0.64, y, -0.4, { w: 0.1, d: 0.09, h: 0.5, wall: '#ffffff', glass: '#5fa8b0', balconies: '#3fb0a8', ry: -0.2, top: 'garden', tiers: [[0.05, 0.7]] });
  towerBlock(k, 0.0, y, -0.52, { w: 0.09, d: 0.09, h: 0.44, skin: 'bands', wall: '#e8dcc8', glass: '#5b8fae', top: 'pad' });
  towerBlock(k, -0.16, y, -0.46, { w: 0.1, d: 0.09, h: 0.3, skin: 'bands', wall: '#d9a07a', glass: '#7fb0c8', ry: 0.1, top: 'tank' });
  towerBlock(k, -0.33, y, -0.46, { w: 0.1, d: 0.09, h: 0.52, skin: 'curtain', wall: '#dfe8ec', glass: '#4f8fb0', ry: 0.12, top: 'plant' });
  towerBlock(k, -0.5, y, -0.4, { w: 0.1, d: 0.09, h: 0.26, skin: 'bands', wall: '#f0e2c4', glass: '#6d9ab0', ry: 0.2, top: 'tank' });

  // --- The seafront road
  const sea = [at(-0.95, 0.02, 0.007), at(-0.62, 0.13, 0.007), at(-0.25, 0.215, 0.007), at(0.25, 0.215, 0.007), at(0.62, 0.1, 0.007), at(0.95, -0.03, 0.007)];
  road(k, sea, 0.1);
  k.shore = shore;
  const lane = (o: number) => sea.map((p) => p.clone().add(v(0, 0.002, o)));
  traffic(k, Kit.model((m) => m.group(xf(0, 0, 0, 0.44), () => tukTuk(m)), 'mumbai-tuktuk'), lane(0.024), { speed: 0.085 });
  traffic(k, Kit.model((m) => bus(m, '#d8342c', 2, '#ffe08a')), lane(-0.022).reverse(), { speed: 0.06 });
  traffic(k, Kit.model((m) => m.group(xf(0, 0, 0, 0.95), () => car(m, '#26262b', { kind: 'taxi' }))), lane(0.024), { speed: 0.085 });

  // --- The maidan: cricket under the trees
  k.add(slab(scaleOutline(blobOutline(() => 0.5, 0.115, 0, 40, [1.25, 0.95]), 1, 0.2, 0.06), HIGH - 0.01, HIGH + 0.007, 0.002), '#b4e06a');
  k.add(box(), '#dcc08a', xf(0.2, HIGH + 0.0078, 0.06, [0.075, 0.002, 0.018]));
  for (const s of [-1, 1]) for (let i = -1; i <= 1; i++) k.add(box(), '#fff6e0', xf(0.2 + s * 0.033, HIGH + 0.014, 0.06 + i * 0.003, [0.0015, 0.02, 0.0015]));
  crowd(k, HIGH + 0.007, [[0.172, 0.063, 0, '#ffffff'], [0.232, 0.055, 3.14, '#ffffff'], [0.12, 0.08, 0.3, '#ffffff'], [0.16, 0.12, -1, '#ffffff'], [0.25, 0.115, -2, '#ffffff'], [0.3, 0.05, 3, '#ffffff'], [0.24, 0.0, 2, '#ffffff'], [0.14, 0.01, 1, '#ffffff']], 1.1);

  // --- Down on the sand: umbrellas, chaat stalls, kites, boats pulled up
  k.add(slab(scaleOutline(k.shore!, 0.985), BEACH - 0.02, BEACH + 0.001, 0.002), '#e4c98c');
  k.add(slab(scaleOutline(k.shore!, 0.93), BEACH - 0.02, BEACH + 0.0025, 0.002), '#f4dfac');
  for (const [x, z, c] of [[-0.62, 0.62, C.red], [-0.48, 0.74, C.yellow], [-0.34, 0.82, C.teal], [0.36, 0.8, C.red], [0.5, 0.7, C.yellow], [0.66, 0.56, C.teal]] as const) {
    parasol(k, x, BEACH, z, c, 1.25);
    k.add(box(), ['#ff9ab8', '#8fd8ee', '#fff1c0'][Math.round(Math.abs(x) * 100) % 3], xf(x + 0.052, BEACH + 0.005, z + 0.02, [0.026, 0.003, 0.055], [0, x * 3, 0]));
  }
  for (const [x, z, ry, c] of [[-0.52, 0.535, 0.35, '#e0412f'], [-0.4, 0.61, 0.25, '#ff9e2c'], [0.38, 0.625, -0.25, '#3ca06a'], [0.5, 0.55, -0.35, '#c94fb0']] as const) stall(k, x, BEACH + 0.002, z, c, { ry, s: 1.25, goods: ['#ffb13b', '#e0412f', '#fff1c0', '#7cc04a'] });
  crowd(k, BEACH + 0.002, [[-0.5, 0.6, -1.3, '#e2345f'], [-0.47, 0.6, -1.5, '#ffffff'], [-0.37, 0.67, -1.4, '#2b78c4'], [-0.56, 0.72, 1.3, '#ffd23f'], [-0.27, 0.77, 1.5, '#ff9e2c'], [-0.24, 0.785, 1.7, '#c94fb0'], [0.27, 0.78, 1.5, '#3cc9b7'], [0.4, 0.69, -1.6, '#ffd23f'], [0.44, 0.67, -1.8, '#e2345f'], [0.6, 0.65, 0.8, '#ffffff'], [-0.7, 0.55, 2, '#2b78c4'], [0.72, 0.47, 0.5, '#e2345f']], 1.2);
  const strings: [number, number][] = [[-0.6, 0.55], [-0.36, 0.68], [0.34, 0.69], [0.58, 0.55]];
  for (const [x, z] of strings) k.add(cyl(1, 1, 5), '#5a4030', xf(x, BEACH + 0.065, z, [0.0028, 0.13, 0.0028]));
  for (const i of [0, 2]) stringLights(k, v(strings[i][0], BEACH + 0.13, strings[i][1]), v(strings[i + 1][0], BEACH + 0.13, strings[i + 1][1]), { n: 12, colors: ['#ffd86a', '#ff7aa8', '#7fe0ff'], size: 0.008, sag: 0.025 });
  // Kites over the beach, each on a line to its flyer.
  ([[-0.7, 0.55, '#e2345f'], [0.72, 0.47, '#ffd23f']] as const).forEach(([x, z, c], q) => {
    const m = Kit.model((g) => { g.add(cone(4), c, xf(0, 0, 0, [0.024, 0.03, 0.003])); g.add(cone(4), c, xf(0, 0, 0, [0.024, 0.02, 0.003], [Math.PI, 0, 0])); for (let i = 1; i < 5; i++) g.add(bead(), i % 2 ? '#ffffff' : c, xf(Math.sin(i) * 0.004, -0.02 - i * 0.009, 0, 0.0035)); });
    k.part(() => { const object = m.clone(); return { object, update: (t) => { object.position.set(x + Math.sin(t * 0.5 + q * 2) * 0.09, 0.92 + Math.sin(t * 0.8 + q) * 0.05, z + 0.02); object.rotation.z = Math.cos(t * 0.5 + q * 2) * 0.35; } }; });
  });
  const boat = (hull: string) => Kit.model((m) => { rowboat(m, hull); m.add(cyl(1, 1, 4), '#8a5a36', xf(0.01, 0.055, 0, [0.0018, 0.085, 0.0018])); m.add(box(), '#ff9e2c', xf(0.022, 0.09, 0, [0.022, 0.013, 0.0015])); m.group(xf(-0.03, 0.014, 0), () => person(m, { jacket: '#ffffff' })); });
  ([[-0.32, 1.12, 0.2, '#2f86b8'], [0.42, 1.1, -0.3, '#d8542c'], [1.08, 0.4, 0.9, '#3ca06a']] as const).forEach(([x, z, ry, c]) => bob(k, boat(c), x, 0.03, z, { ry, amp: 0.003, roll: 0.03, s: 1.5, sea: true }));
  k.group(xf(0.78, BEACH + 0.012, 0.32, 1.4, [0.15, 0.9, 0]), () => rowboat(k, '#2f86b8'));
  k.group(xf(-0.8, BEACH + 0.012, 0.42, 1.4, [0.15, 2.2, 0]), () => rowboat(k, '#e0a02c'));

  // --- Palms on the promenade, trees between the blocks
  for (let i = 0; i < 9; i++) {
    const t = i / 8, x = -0.74 + t * 1.48;
    if (Math.abs(x) < 0.2) continue;
    fanPalm(k, x, HIGH, 0.285 - Math.abs(x) * 0.3, 0.22 + hash(i, 3) * 0.06, i);
  }
  for (const [x, z] of [[-0.66, 0.46], [0.6, 0.45], [-0.26, 0.7], [0.27, 0.7]]) fanPalm(k, x, BEACH, z, 0.24, x * 9);
  k.shore = land;
  const offSea = awayFrom(sea, 0.085), offRail = awayFrom(rail, 0.055);
  scatter(k, 1100, [-0.92, 0.92, -0.92, 0.25], (x, z, i) => puff(k, x, HIGH, z, 0.085 + hash(i, 4) * 0.03, i), { gap: 0.095, coast: 0.05, clear: 0.035, keep: (x, z) => offSea(x, z) && offRail(x, z) && Math.hypot((x - 0.2) / 0.17, (z - 0.06) / 0.13) > 1 && !(z > 0.0 && Math.abs(x + 0.3) < 0.25) });
  k.shore = shore;
}

/** The Gateway: honey basalt, one tall arch and two low ones, four pierced turrets. */
function gatewayOfIndia(k: Kit, x: number, y: number, z: number) {
  const stone = '#e8c88c', light = '#f4ddac', dark = '#8a6238';
  k.group(xf(x, y, z, 1.12), () => {
    k.add(block(0.3, 0.012, 0.13, 0.002), light, xf(0, 0.006, 0));
    // Piers and wings leave the arches open.
    for (const s of [-1, 1]) {
      k.add(block(0.042, 0.19, 0.095, 0.002), stone, xf(s * 0.066, 0.1, 0));
      k.add(block(0.02, 0.125, 0.085, 0.002), stone, xf(s * 0.133, 0.07, 0));
      k.add(block(0.055, 0.032, 0.085, 0.002), stone, xf(s * 0.109, 0.119, 0));
      k.add(box(), light, xf(s * 0.112, 0.138, 0, [0.068, 0.006, 0.095]));
      for (let i = 0; i < 4; i++) k.add(box(), light, xf(s * (0.09 + i * 0.015), 0.146, 0.042, [0.007, 0.01, 0.005]));
      for (const q of [-1, 1]) {
        k.add(cyl(1, 1, 8), stone, xf(s * 0.085, 0.125, q * 0.047, [0.0125, 0.25, 0.0125]));
        k.add(cyl(1, 1, 8), light, xf(s * 0.085, 0.215, q * 0.047, [0.0165, 0.006, 0.0165]));
        k.add(cyl(1, 1, 8), dark, xf(s * 0.085, 0.262, q * 0.047, [0.008, 0.024, 0.008]));
        for (let i = 0; i < 6; i++) k.add(cyl(1, 1, 4), light, xf(s * 0.085 + Math.cos(i * 1.047) * 0.0115, 0.262, q * 0.047 + Math.sin(i * 1.047) * 0.0115, [0.002, 0.026, 0.002]));
        k.add(hemisphere(), light, xf(s * 0.085, 0.275, q * 0.047, [0.0155, 0.018, 0.0155]));
        k.add(cone(5), '#e8b83a', xf(s * 0.085, 0.29, q * 0.047, [0.0025, 0.018, 0.0025]));
      }
      // Lattice panels between the arches.
      for (let i = 0; i < 3; i++) k.add(box(), dark, xf(s * 0.066, 0.05 + i * 0.045, 0.0482, [0.018, 0.028, 0.002]));
    }
    // The tall arch: voussoirs round the opening, and the attic above.
    for (let i = 0; i <= 10; i++) { const a = (i / 10) * Math.PI; k.add(box(), light, xf(Math.cos(a) * 0.044, 0.13 + Math.sin(a) * 0.05, 0, [0.012, 0.018, 0.099], [0, 0, a])); }
    k.add(block(0.14, 0.034, 0.093, 0.002), stone, xf(0, 0.2, 0));
    for (const s of [-1, 1]) k.add(box(), stone, xf(s * 0.036, 0.176, 0, [0.026, 0.022, 0.092]));
    k.add(box(), light, xf(0, 0.219, 0, [0.156, 0.007, 0.104]));
    for (let i = 0; i < 9; i++) for (const q of [-1, 1]) k.add(box(), light, xf(-0.06 + i * 0.015, 0.2275, q * 0.045, [0.008, 0.012, 0.005]));
    k.add(hemisphere(), light, xf(0, 0.222, 0, [0.034, 0.024, 0.034]));
    k.add(box(), '#ffd98a', xf(0, 0.0125, 0, [0.075, 0.002, 0.08]), 'glass');
  });
}

/** The Taj Mahal Palace: arcaded storeys, a red central dome, red-capped corner turrets. */
function tajHotel(k: Kit, x: number, y: number, z: number, ry: number) {
  const wall = '#e9dcc4', trim = '#fff6e4', red = '#c9503a';
  k.group(xf(x, y, z, 1, [0, ry, 0]), () => {
    const wing = (cx: number, w: number, d: number, h: number, cz = 0) => {
      k.add(block(w, h, d, 0.003), wall, xf(cx, h / 2, cz));
      const floors = 5, fh = h / floors;
      for (const [fw, dist, r] of [[w, d / 2, 0], [d, w / 2, Math.PI / 2], [d, w / 2, -Math.PI / 2], [w, d / 2, Math.PI]]) k.group(xf(cx, 0, cz, 1, [0, r, 0]), () => {
        const n = Math.max(2, Math.round(fw / 0.026));
        for (let f = 0; f < floors; f++) {
          k.add(box(), trim, xf(0, (f + 1) * fh, dist, [fw + 0.006, 0.0045, 0.009]));
          for (let i = 0; i < n; i++) { k.add(box(), '#5f8fae', xf(-fw / 2 + ((i + 0.5) * fw) / n, (f + 0.48) * fh, dist, [0.012, fh * 0.62, 0.004]), 'glass'); if (f % 2) k.add(box(), trim, xf(-fw / 2 + ((i + 0.5) * fw) / n, (f + 0.12) * fh, dist + 0.004, [0.018, 0.007, 0.009])); }
        }
      });
      k.add(box(), red, xf(cx, h + 0.006, cz, [w - 0.01, 0.01, d - 0.01]));
    };
    wing(-0.115, 0.15, 0.1, 0.17); wing(0.115, 0.15, 0.1, 0.17); wing(0, 0.1, 0.12, 0.195, 0.006);
    cupola(k, 0, 0.2, 0.0, 0.05, red, { drum: trim, drumH: 0.032, tall: 1.15 });
    for (const s of [-1, 1]) {
      k.add(cone(4), red, xf(s * 0.115, 0.178, 0, [0.09, 0.03, 0.06], [0, Math.PI / 4, 0]));
      for (const [a, b, h, r] of [[0.19, 0.05, 0.2, 0.021], [0.19, -0.05, 0.2, 0.021], [0.052, 0.066, 0.215, 0.014]]) {
        k.add(cyl(1, 1, 10), wall, xf(s * a, h / 2, b, [r, h, r]));
        for (let f = 1; f < 6; f++) k.add(cyl(1, 1, 10), trim, xf(s * a, f * 0.034, b, [r + 0.003, 0.004, r + 0.003]));
        k.add(cyl(1, 1, 10), '#5f8fae', xf(s * a, h - 0.014, b, [r + 0.0008, 0.016, r + 0.0008]), 'glass');
        k.add(hemisphere(), red, xf(s * a, h, b, [r * 1.12, r * 1.35, r * 1.12]));
        k.add(cone(5), '#e8b83a', xf(s * a, h + r * 1.3, b, [0.002, 0.02, 0.002]));
      }
    }
    arcade(k, 0, 0, 0.085, { w: 0.1, h: 0.04, d: 0.04, n: 3, wall: trim, dark: '#ffd98a', lit: true });
  });
}

/** Chhatrapati Shivaji Terminus: banded sandstone, gables, a tall ribbed dome with a figure on top. */
function terminus(k: Kit, x: number, y: number, z: number, ry: number) {
  const stone = '#d9a868', light = '#f0d6a4', slate = '#6f7f86';
  k.group(xf(x, y, z, 1, [0, ry, 0]), () => {
    for (const s of [-1, 1]) {
      k.add(block(0.16, 0.13, 0.11, 0.003), stone, xf(s * 0.13, 0.065, 0));
      for (const h of [0.045, 0.09, 0.13]) k.add(box(), light, xf(s * 0.13, h, 0, [0.165, 0.006, 0.116]));
      for (let f = 0; f < 3; f++) for (let i = 0; i < 5; i++) { k.add(box(), '#ffdc9a', xf(s * 0.13 + (i - 2) * 0.03, 0.02 + f * 0.045, 0.0555, [0.015, 0.024, 0.003]), 'glass'); k.add(cyl(1, 1, 8), light, xf(s * 0.13 + (i - 2) * 0.03, 0.033 + f * 0.045, 0.0552, [0.0095, 0.003, 0.0095], [Math.PI / 2, 0, 0])); }
      k.add(box(), slate, xf(s * 0.13, 0.148, 0.028, [0.166, 0.005, 0.075], [0.62, 0, 0]));
      k.add(box(), slate, xf(s * 0.13, 0.148, -0.028, [0.166, 0.005, 0.075], [-0.62, 0, 0]));
      // Projecting gabled pavilions with pinnacles at the ends.
      k.add(block(0.05, 0.16, 0.135, 0.002), stone, xf(s * 0.215, 0.08, 0));
      k.add(cone(4), slate, xf(s * 0.215, 0.158, 0, [0.04, 0.07, 0.095], [0, Math.PI / 4, 0]));
      k.add(cyl(1, 1, 12), light, xf(s * 0.215, 0.115, 0.068, [0.016, 0.004, 0.016], [Math.PI / 2, 0, 0]));
      k.add(cyl(1, 1, 12), '#5f8fae', xf(s * 0.215, 0.115, 0.07, [0.012, 0.004, 0.012], [Math.PI / 2, 0, 0]), 'glass');
      for (const a of [0.192, 0.238]) for (const q of [-1, 1]) { k.add(cyl(1, 1, 6), light, xf(s * a, 0.09, q * 0.066, [0.007, 0.19, 0.007])); k.add(cone(6), slate, xf(s * a, 0.183, q * 0.066, [0.0095, 0.034, 0.0095])); }
    }
    k.add(block(0.115, 0.19, 0.14, 0.003), stone, xf(0, 0.095, 0.008));
    for (const h of [0.05, 0.1, 0.15, 0.19]) k.add(box(), light, xf(0, h, 0.008, [0.12, 0.006, 0.145]));
    for (let f = 0; f < 2; f++) for (let i = -1; i <= 1; i++) k.add(box(), '#ffdc9a', xf(i * 0.032, 0.076 + f * 0.05, 0.079, [0.015, 0.028, 0.003]), 'glass');
    arcade(k, 0, 0, 0.085, { w: 0.11, h: 0.045, d: 0.03, n: 3, wall: light, dark: '#5a3a28' });
    k.add(cyl(1, 1, 16), '#fffaf0', xf(0, 0.172, 0.0795, [0.014, 0.003, 0.014], [Math.PI / 2, 0, 0]), 'glass');
    for (const a of [-1, 1]) for (const b of [-1, 1]) { k.add(cyl(1, 1, 8), light, xf(a * 0.056, 0.115, 0.008 + b * 0.068, [0.011, 0.23, 0.011])); k.add(cone(8), slate, xf(a * 0.056, 0.23, 0.008 + b * 0.068, [0.014, 0.046, 0.014])); }
    const t = cupola(k, 0, 0.192, 0.004, 0.05, slate, { drum: stone, drumH: 0.045, tall: 1.5 });
    k.add(bead(), '#f0e6d0', xf(0, t, 0.004, [0.005, 0.011, 0.005]));
  });
}

/** An Art Deco block: rounded balconies stacked at the corner, a stepped crown. */
function deco(k: Kit, x: number, y: number, z: number, ry: number, wall: string, band: string) {
  k.footprint('structure', () => k.group(xf(x, y, z, 1, [0, ry, 0]), () => {
    const h = 0.17;
    k.add(block(0.105, h, 0.085, 0.004), wall, xf(0, h / 2, 0));
    k.add(block(0.032, h + 0.045, 0.09, 0.004), wall, xf(0, h / 2 + 0.022, 0.001));
    for (let i = 0; i < 3; i++) k.add(box(), band, xf((i - 1) * 0.008, h * 0.6, 0.047, [0.003, h * 0.85, 0.003]));
    k.add(block(0.02, 0.022, 0.05, 0.002), band, xf(0, h + 0.055, 0));
    for (let f = 0; f < 4; f++) {
      const fy = 0.012 + f * 0.041;
      for (const s of [-1, 1]) {
        k.add(box(), '#5f9cb8', xf(s * 0.035, fy + 0.018, 0.043, [0.028, 0.02, 0.003]), 'glass');
        k.add(cyl(1, 1, 14), band, xf(s * 0.038, fy + 0.001, 0.04, [0.021, 0.006, 0.018]));
        k.add(cyl(1, 1, 14), wall, xf(s * 0.038, fy + 0.006, 0.04, [0.02, 0.006, 0.017]));
        k.add(box(), '#5f9cb8', xf(s * 0.053, fy + 0.018, -0.008, [0.002, 0.018, 0.05]), 'glass');
      }
    }
    k.add(box(), band, xf(0, h + 0.003, 0, [0.109, 0.007, 0.089]));
  }));
}

/** A light two-puff tree for woods. */
function puff(k: Kit, x: number, y: number, z: number, h: number, i: number, paints = ['#4f9a3a', '#6cb046', '#418a3a']) {
  k.add(cyl(0.7, 1, 4), '#7a5840', xf(x, y + h * 0.22, z, [h * 0.05, h * 0.44, h * 0.05]));
  k.add(bead(), paints[i % 3], xf(x, y + h * 0.66, z, [h * 0.32, h * 0.34, h * 0.32], [0, i, 0]));
  k.add(bead(), paints[(i + 1) % 3], xf(x + Math.cos(i) * h * 0.2, y + h * 0.52, z + Math.sin(i) * h * 0.2, h * 0.21));
}
