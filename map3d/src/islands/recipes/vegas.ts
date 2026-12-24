import { CanvasTexture, CylinderGeometry, DoubleSide, Group, Mesh, MeshBasicMaterial, MeshStandardMaterial, PlaneGeometry, SRGBColorSpace, SphereGeometry, Vector3 } from 'three';
import { nightLevel } from '../kit/materials';
import { C, Kit, TOP, along, arcade, awayFrom, bead, block, box, bus, cactus, car, cone, crowd, cupola, cyl, fanPalm, ferrisWheel, hash, house, lamp, latticeTower, lobe, massif, traffic, noise, parasol, paving, person, pond, puck, pyramid, rbox, rectOutline, road, rock, scatter, sphere, textured, towerBlock, v, xf, type Paint } from '../kit';

/** A square block narrowing to `t` of its width at the top, unit size, centred. */
const frustum = (t: number) => cyl(t, 1, 4).clone().rotateY(Math.PI / 4);

/**
 * The Strip, running from the Stratosphere under the red desert hills down to
 * the "Welcome to Fabulous Las Vegas" sign: the Bellagio and its dancing
 * fountains, the Luxor with its sphinx and beam, the Wynn, Paris, the Sphere,
 * the High Roller, a wedding chapel and a motel pool.
 */
export function vegas(k: Kit) {
  puck(k, { radius: 0.98, top: '#ecc98a', side: C.sandDark, sideDark: C.ochreDark });
  const Y = TOP + 0.008;

  // Red Rock behind, banded and low.
  const height = massif(k, {
    ridges: [[[-0.84, -0.28, 0.12], [-0.68, -0.52, 0.27], [-0.48, -0.7, 0.32], [-0.3, -0.8, 0.2]], [[0.2, -0.82, 0.18], [0.44, -0.74, 0.3], [0.66, -0.58, 0.34], [0.82, -0.32, 0.16]]],
    bounds: [-0.97, 0.97, -0.97, -0.04], slope: 1.7, foot: 0.05, grass: -1, rough: [0.12, 0.05],
    rock: ['#c9603c', '#b9502f', '#d98a5a', '#e0a070'],
  });

  // --- The Strip and the resorts' paving
  const strip = [v(0.03, Y, -0.98), v(-0.02, Y, -0.3), v(-0.02, Y, 0.2), v(0.03, Y, 0.98)];
  const cross = [v(-0.98, Y - 0.001, 0.36), v(-0.4, Y - 0.001, 0.36), v(0.4, Y - 0.001, 0.41), v(0.98, Y - 0.001, 0.4)];
  paving(k, rectOutline(-0.4, -0.06, 0.62, 0.7), TOP, '#dcd0b8', 0.004);
  paving(k, rectOutline(0.36, -0.06, 0.6, 0.78), TOP, '#d6c8ae', 0.004);
  road(k, cross, 0.075, { paint: '#5b5862' });
  road(k, strip, 0.14, { paint: '#55525c' });
  for (const s of [-1, 1]) for (let i = 0; i < 22; i++) if (Math.abs(-0.8 + i * 0.076 - 0.38) > 0.06) k.add(box(), '#f3e6b8', xf(-0.012 + s * 0.034, Y + 0.0022, -0.8 + i * 0.076, [0.003, 0.001, 0.028]));

  // --- West side
  stratosphere(k, -0.22, -0.66);
  // Caesars: white slabs behind a colonnade and a statue.
  for (const [x, z, h] of [[-0.62, -0.33, 0.34], [-0.46, -0.37, 0.42], [-0.3, -0.36, 0.3]] as const) {
    const top = towerBlock(k, x, TOP, z, { w: 0.14, d: 0.08, h, wall: '#f4ecdc', glass: '#7fa8c4', top: 'none' });
    k.add(cone(3), '#e6d8bc', xf(x, top, z + 0.038, [0.08, 0.035, 0.012]));
  }
  k.footprint('structure', () => arcade(k, -0.4, TOP, -0.27, { w: 0.34, h: 0.05, d: 0.05, n: 11, wall: '#fbf5e8', dark: '#ffd98a', lit: true }));
  // The Bellagio: a long curved front with a green dome, in front of it the lake.
  k.footprint('structure', () => {
    for (let i = 0; i < 9; i++) {
      const u = (i - 4) / 4, x = -0.42 + u * 0.215, z = -0.12 + u * u * 0.055, h = 0.24 - Math.abs(u) * 0.03;
      k.group(xf(x, TOP, z, 1, [0, -u * 0.42, 0]), () => {
        k.add(block(0.058, h, 0.07, 0.002), '#efdcb4', xf(0, h / 2, 0));
        for (let f = 0; f < 6; f++) for (const s of [-1, 1]) k.add(box(), '#5f8fae', xf(s * 0.013, 0.04 + f * 0.032, 0.0355, [0.014, 0.02, 0.002]), 'glass');
        k.add(block(0.062, 0.01, 0.076, 0.002), '#c9805a', xf(0, h + 0.004, 0));
      });
    }
    k.add(block(0.1, 0.28, 0.08, 0.003), '#f4e4c0', xf(-0.42, TOP + 0.14, -0.115));
    for (let f = 0; f < 7; f++) for (let q = -1; q < 2; q++) k.add(box(), '#5f8fae', xf(-0.42 + q * 0.028, TOP + 0.045 + f * 0.032, -0.074, [0.016, 0.02, 0.002]), 'glass');
    cupola(k, -0.42, TOP + 0.28, -0.115, 0.034, '#5f9a84', { drum: '#f4e4c0' });
    arcade(k, -0.42, TOP, -0.055, { w: 0.24, h: 0.04, d: 0.03, n: 8, wall: '#f8ecd0', dark: '#ffd98a', lit: true });
  });
  const lake = lobe(k, -0.38, 0.13, 0.24, 0.125, 2);
  pond(k, lake, TOP, '#3f9fd0', { paint: '#f1e4c6', width: 0.03 });
  fountains(k, -0.38, 0.12);
  // Luxor and its sphinx, beyond the cross street.
  luxor(k, -0.5, 0.6);
  k.footprint('structure', () => k.group(xf(-0.25, TOP, 0.6, 1.15, [0, -0.25, 0]), () => {
    const g = '#e0b060';
    k.add(block(0.12, 0.014, 0.05, 0.002), '#cfa052', xf(0, 0.007, 0));
    k.add(block(0.075, 0.03, 0.03, 0.008), g, xf(-0.018, 0.028, 0)); for (const s of [-1, 1]) k.add(block(0.05, 0.013, 0.011, 0.003), g, xf(0.036, 0.021, s * 0.013));
    k.add(block(0.026, 0.038, 0.034, 0.004), '#2f6fb0', xf(0.019, 0.055, 0)); k.add(bead(), '#e8bc74', xf(0.029, 0.058, 0, [0.01, 0.013, 0.0105]));
    for (let i = 0; i < 4; i++) k.add(box(), '#f2c84a', xf(0.019, 0.043 + i * 0.008, 0, [0.027, 0.003, 0.035]));
  }));
  k.footprint('structure', () => { k.add(cyl(0.62, 1, 4), '#d9b070', xf(-0.3, TOP + 0.085, 0.76, [0.015, 0.17, 0.015], [0, Math.PI / 4, 0])); k.add(cone(4), '#f2c84a', xf(-0.3, TOP + 0.17, 0.76, [0.0095, 0.018, 0.0095], [0, Math.PI / 4, 0]), 'glass'); });

  // --- East side: the Wynn's bronze curve, the Venetian's tower, Paris
  k.footprint('structure', () => {
    for (let i = 0; i < 12; i++) {
      const a = -0.75 + (i / 11) * 1.5, r = 0.3, x = 0.3 + Math.sin(a) * r, z = -0.76 + Math.cos(a) * r, h = 0.4 + (i / 11) * 0.12;
      k.group(xf(x, TOP, z, 1, [0, a, 0]), () => {
        k.add(box(), '#a87238', xf(0, h / 2, 0, [0.045, h, 0.05]));
        for (let f = 0; f < 15; f++) if ((f + 1) * 0.029 < h - 0.02) k.add(box(), '#d89a50', xf(0, 0.028 + f * 0.029, 0.0255, [0.0445, 0.016, 0.002]), 'glass');
        k.add(box(), '#5a3a22', xf(0, h - 0.012, 0.0262, [0.046, 0.022, 0.002]));
      });
    }
  });
  k.footprint('structure', () => k.group(xf(0.14, TOP, -0.33), () => {
    k.add(block(0.05, 0.25, 0.05, 0.002), '#c4764c', xf(0, 0.125, 0)); k.add(block(0.056, 0.04, 0.056, 0.002), '#f6ead2', xf(0, 0.268, 0));
    k.add(box(), '#5a4030', xf(0, 0.268, 0.0285, [0.036, 0.026, 0.002])); k.add(cone(4), '#5f9a84', xf(0, 0.288, 0, [0.036, 0.075, 0.036], [0, Math.PI / 4, 0]));
  }));
  // Paris's Eiffel Tower, floodlit gold after dark: the Tokyo Tower model repainted bronze ("Tokyo Tower" by allanromanreyes, Sketchfab Free Standard).
  if (!textured(k, 'sketchfab/tokyo_tower.glb', 0.25, TOP, 0.04, 0.72, 0.3, { tint: '#9a6a40', glow: '#c98a34' })) latticeTower(k, 0.25, TOP, 0.04, { h: 0.5, base: 0.09, paint: '#8c6f4e', accent: '#c9ab80' });
  for (const [x, z, ry] of [[0.42, 0.0, 0], [0.54, 0.02, 0]] as const) {
    house(k, x, TOP, z, { w: 0.11, d: 0.09, floors: 4, h: 0.17, bays: 3, kind: 'flat', wall: '#f0e2c6', roof: '#fff8e8', ry, awning: '#2f5f9f', shop: true, door: '#2f4f7f' });
    k.add(frustum(0.78), '#55708a', xf(x, TOP + 0.19, z, [0.075, 0.04, 0.062]));
  }
  balloon(k, 0.45, 0.15);
  theSphere(k, 0.6, -0.24);
  ferrisWheel(k, 0.68, 0.22, 0.2, { rim: '#f4f6fa', pods: 'capsule', gondolas: ['#f4f6fa'], count: 16, speed: 0.1, frameColor: '#f4f6fa' });

  // --- Downtown end: the chapel, the motel and its pool, the sign
  k.footprint('structure', () => k.group(xf(0.3, TOP, 0.56, 1.15, [0, -0.15, 0]), () => {
    const w = '#ffffff';
    k.add(block(0.08, 0.055, 0.11, 0.002), w, xf(0, 0.0275, -0.01));
    for (const s of [-1, 1]) { k.add(block(0.056, 0.005, 0.118, 0.002), '#ff9ec4', xf(s * 0.022, 0.071, -0.01, 1, [0, 0, -s * 0.66])); for (let i = 0; i < 3; i++) k.add(box(), '#ff9ec4', xf(s * 0.0405, 0.03, -0.045 + i * 0.032, [0.002, 0.026, 0.012]), 'glass'); }
    k.add(block(0.03, 0.09, 0.03, 0.002), w, xf(0, 0.045, 0.05)); k.add(cone(4), '#ff9ec4', xf(0, 0.09, 0.05, [0.024, 0.055, 0.024], [0, Math.PI / 4, 0]));
    k.add(box(), '#d8486a', xf(0, 0.02, 0.066, [0.016, 0.036, 0.002])); for (const s of [-1, 1]) k.add(bead(), '#ff3f7a', xf(s * 0.0036, 0.066, 0.066, [0.0055, 0.0055, 0.002]), 'glass'); k.add(cone(3), '#ff3f7a', xf(0, 0.0635, 0.066, [0.0085, 0.011, 0.002], [Math.PI, 0, 0]), 'glass');
  }));
  crowd(k, TOP, [[0.29, 0.665, 1.57, '#26262b'], [0.34, 0.68, 2, '#ffd23f'], [0.24, 0.68, 0.6, '#3cc9b7']], 1.3);
  k.group(xf(0.312, TOP, 0.665, 1.3, [0, -1.57, 0]), () => { person(k, { jacket: '#ffffff' }); k.add(cone(10), '#ffffff', xf(0, 0, 0, [0.014, 0.028, 0.014])); });
  motel(k, 0.52, 0.56);
  welcomeSign(k, 0.19, 0.83);

  // --- Neon: tall signs on the Strip
  neon(k, 0.1, -0.12, ['#ff3f7a', '#ffd23f', '#3fd0ff'], 0.16);
  neon(k, -0.13, -0.26, ['#ffd23f', '#ff6a2e', '#ffd23f'], 0.18);
  neon(k, -0.12, 0.47, ['#3fd0ff', '#ffffff', '#3fd0ff'], 0.13);
  neon(k, 0.12, 0.3, ['#7cff6a', '#ffffff', '#ff3f7a'], 0.13);

  // --- Traffic and people
  const lane = (o: number) => strip.map((p) => v(p.x + o, Y + 0.002, p.z * 0.86));
  const limo = Kit.model((m) => { m.add(block(0.15, 0.018, 0.034, 0.004), '#ffffff', xf(0, 0.018, 0)); m.add(block(0.11, 0.014, 0.03, 0.004), '#26384a', xf(-0.006, 0.033, 0), 'glass'); m.add(block(0.106, 0.004, 0.028, 0.002), '#ffffff', xf(-0.006, 0.041, 0)); for (const x of [-0.055, 0.055]) m.add(cyl(1, 1, 10), '#26262b', xf(x, 0.0085, 0, [0.0085, 0.036, 0.0085], [Math.PI / 2, 0, 0])); for (const s of [-1, 1]) m.add(box(), '#fff6d2', xf(0.0755, 0.02, s * 0.011, [0.002, 0.005, 0.006]), 'glass'); });
  traffic(k, Kit.model((m) => car(m, '#ffd23f', { kind: 'taxi' })), lane(-0.05), { speed: 0.12 });
  traffic(k, limo, lane(0.05).reverse(), { speed: 0.09 });
  traffic(k, Kit.model((m) => bus(m, '#8a3fb0', 2, '#ffd23f')), lane(0.018).reverse(), { speed: 0.075 });
  traffic(k, Kit.model((m) => car(m, '#e2345f', { kind: 'sport' })), cross.map((p) => v(p.x * 0.88, Y + 0.002, p.z + 0.018)), { speed: 0.13 });
  const walkers: [number, number, number, string][] = [];
  for (let i = 0; i < 34; i++) { const s = i % 2 ? 1 : -1; walkers.push([-0.012 + s * (0.088 + hash(i, 1) * 0.02), -0.5 + hash(i, 2) * 0.8, hash(i, 3) * 6.28, ['#e2345f', '#2b78c4', '#ffd23f', '#3cc9b7', '#ffffff', '#f47a2c'][i % 6]]); }
  crowd(k, TOP + 0.004, walkers, 1.15);
  crowd(k, TOP + 0.002, [[-0.42, 0.285, -1.4, '#ffd23f'], [-0.36, 0.29, -1.7, '#e2345f'], [-0.3, 0.285, -1.5, '#2b78c4'], [-0.26, 0.55, 2, '#ffffff'], [-0.36, 0.7, 0.5, '#f47a2c'], [0.16, 0.91, -1.6, '#3cc9b7'], [0.22, 0.915, -1.5, '#f05a3c']], 1.2);

  for (let i = 0; i < 12; i++) for (const s of [-1, 1]) { const z = -0.55 + i * 0.12; if (Math.abs(z - 0.38) < 0.08 || (s > 0 && z > 0.72)) continue; if (i % 2) fanPalm(k, -0.012 + s * 0.1, TOP, z, 0.15 + hash(i, s + 2) * 0.05, i * 3 + s); else lamp(k, -0.012 + s * 0.086, TOP, z, 0.085); }
  for (const [x, z] of [[-0.62, 0.24], [-0.52, 0.29], [-0.18, 0.27], [-0.64, 0.0], [-0.7, 0.5], [0.44, 0.74], [0.7, 0.55]]) fanPalm(k, x, TOP, z, 0.17, Math.round(x * 40) + 50);

  // Desert round the edges.
  const clear = [awayFrom(strip, 0.13), awayFrom(cross, 0.06)];
  const free = (x: number, z: number) => clear.every((f) => f(x, z)) && height(x, z) < 0.01 && !(Math.abs(x) < 0.72 && z > -0.42 && z < 0.33) && !(x > 0.05 && x < 0.32 && z > 0.72);
  scatter(k, 200, [-0.93, 0.93, -0.8, 0.93], (x, z, i) => {
    if (i % 5 === 0) cactus(k, x, TOP, z, 0.1 + hash(i, 1) * 0.05);
    else if (i % 5 === 1) rock(k, x, TOP, z, 0.022 + hash(i, 2) * 0.015, '#d08a5a');
    else for (let q = 0; q < 3; q++) k.add(bead(), ['#a8a860', '#b8b070', '#8f9a56'][q], xf(x + (q - 1) * 0.013, TOP + 0.007, z + (q % 2) * 0.01, 0.011 + noise(i, q) * 0.005));
  }, { seed: 7, gap: 0.075, clear: 0.02, keep: free });
}

/** The Bellagio's fountains: two arcs of jets, rising and falling in a wave. */
function fountains(k: Kit, x: number, z: number) {
  k.part(() => {
    const group = new Group();
    const mat = new MeshStandardMaterial({ color: '#ffffff', emissive: '#dff2ff', transparent: true, opacity: 0.82, roughness: 0.4 });
    const jet = new CylinderGeometry(0.0015, 0.0045, 1, 5).translate(0, 0.5, 0);
    const jets = Array.from({ length: 22 }, (_, i) => {
      const m = new Mesh(jet, mat), a = (i / 22) * Math.PI * 2;
      m.position.set(Math.cos(a) * 0.15, 0, Math.sin(a) * 0.055);
      group.add(m);
      return m;
    });
    const mid = new Mesh(jet, mat);
    mid.scale.set(1.8, 0.2, 1.8);
    group.add(mid);
    return { object: group, update: (t) => {
      mat.emissiveIntensity = 0.1 + nightLevel.value * 0.6;
      const show = 0.55 + 0.45 * Math.sin(t * 0.5);
      jets.forEach((m, i) => { m.scale.y = 0.02 + show * 0.09 * (0.55 + 0.45 * Math.sin(t * 2.4 + i * 0.57)); m.rotation.z = Math.sin(t * 1.6 + i * 0.3) * 0.25; });
      mid.scale.y = 0.05 + 0.15 * Math.max(0, Math.sin(t * 0.9));
    } };
  }, xf(x, TOP + 0.012, z));
}

/** The Sphere, wearing its smiley face; it looks round, and glows after dark. */
function theSphere(k: Kit, x: number, z: number) {
  const r = 0.135;
  k.footprint('structure', () => { k.add(cyl(1, 1, 28), '#8a8f98', xf(x, TOP + 0.015, z, [r * 0.95, 0.03, r * 0.95])); for (let i = 0; i < 14; i++) { const a = (i / 14) * 6.283; k.add(box(), '#ffe9b0', xf(x + Math.cos(a) * r * 0.95, TOP + 0.015, z + Math.sin(a) * r * 0.95, [0.004, 0.016, 0.03], [0, -a, 0]), 'glass'); } });
  k.part(() => {
    const mat = faceMaterial();
    const mesh = new Mesh(new SphereGeometry(r, 36, 24), mat);
    return { object: mesh, update: (t) => { mesh.rotation.y = Math.sin(t * 0.35) * 0.55; mat.emissiveIntensity = 0.12 + nightLevel.value * 0.75; } };
  }, xf(x, TOP + r * 0.86, z));
}
let face: MeshStandardMaterial | undefined;
function faceMaterial() {
  if (face) return face;
  const c = document.createElement('canvas');
  c.width = 1024; c.height = 512;
  const g = c.getContext('2d')!;
  g.fillStyle = '#ffcf2e';
  g.fillRect(0, 0, 1024, 512);
  // The camera looks down on it, so the face sits above the equator, a quarter of the way round (+z).
  const [cx, cy] = [256, 190];
  g.fillStyle = '#4a2a14';
  for (const s of [-1, 1]) { g.beginPath(); g.ellipse(cx + s * 48, cy - 34, 17, 29, 0, 0, Math.PI * 2); g.fill(); }
  g.fillStyle = '#ffffff';
  for (const s of [-1, 1]) { g.beginPath(); g.arc(cx + s * 48 + 5, cy - 46, 6, 0, Math.PI * 2); g.fill(); }
  g.fillStyle = '#7a2a1c';
  g.beginPath(); g.moveTo(cx - 84, cy + 22); g.quadraticCurveTo(cx, cy + 130, cx + 84, cy + 22); g.quadraticCurveTo(cx, cy + 46, cx - 84, cy + 22); g.fill();
  g.fillStyle = 'rgba(255,120,90,0.55)';
  for (const s of [-1, 1]) { g.beginPath(); g.ellipse(cx + s * 100, cy + 8, 22, 14, 0, 0, Math.PI * 2); g.fill(); }
  const map = new CanvasTexture(c);
  map.colorSpace = SRGBColorSpace;
  face = new MeshStandardMaterial({ map, emissiveMap: map, emissive: '#ffffff', emissiveIntensity: 0.12, roughness: 0.5 });
  return face;
}

/** Paris's blue balloon, gold swags round it. */
function balloon(k: Kit, x: number, z: number) {
  k.footprint('structure', () => k.group(xf(x, TOP, z), () => {
    k.add(cyl(1, 1, 12), '#c8b48a', xf(0, 0.01, 0, [0.03, 0.02, 0.03]));
    k.add(cyl(1, 1, 6), '#c9a24a', xf(0, 0.06, 0, [0.005, 0.1, 0.005]));
    k.add(sphere(), '#2f5fb8', xf(0, 0.165, 0, [0.058, 0.062, 0.058]), 'solid');
    k.add(cyl(0.35, 1, 14), '#2f5fb8', xf(0, 0.115, 0, [0.036, 0.03, 0.036], [Math.PI, 0, 0]));
    for (let i = 0; i < 10; i++) { const a = (i / 10) * 6.283; k.add(bead(), '#f2c84a', xf(Math.cos(a) * 0.057, 0.158, Math.sin(a) * 0.057, [0.009, 0.006, 0.009]), 'glass'); k.add(cyl(1, 1, 3), '#f2c84a', along(new Vector3(Math.cos(a) * 0.057, 0.172, Math.sin(a) * 0.057), new Vector3(Math.cos(a) * 0.02, 0.223, Math.sin(a) * 0.02), 0.002)); }
  }));
}

/** A two-storey motel round a kidney pool, with its arrow sign. */
function motel(k: Kit, x: number, z: number) {
  const teal: Paint = '#4fc0c4';
  k.footprint('structure', () => k.group(xf(x, TOP, z, 1, [0, -0.25, 0]), () => {
    k.add(block(0.26, 0.09, 0.06, 0.002), '#f8d8c0', xf(0, 0.045, -0.055)); k.add(block(0.275, 0.007, 0.092, 0.002), teal, xf(0, 0.094, -0.045)); k.add(block(0.26, 0.005, 0.022, 0.001), '#fff8ec', xf(0, 0.047, -0.015));
    for (let f = 0; f < 2; f++) for (let i = 0; i < 7; i++) { const px = -0.111 + i * 0.037; k.add(box(), ['#e2542c', '#2f86b8'][(i + f) % 2], xf(px - 0.008, 0.02 + f * 0.047, -0.0245, [0.011, 0.032, 0.002])); k.add(box(), '#bfe0f0', xf(px + 0.007, 0.024 + f * 0.047, -0.0245, [0.013, 0.016, 0.002]), 'glass'); }
    for (let i = 0; i < 14; i++) k.add(box(), teal, xf(-0.127 + i * 0.0195, 0.057, -0.0045, [0.0016, 0.018, 0.0016])); k.add(box(), teal, xf(0, 0.066, -0.0045, [0.26, 0.0025, 0.0025]));
  }));
  pond(k, lobe(k, x + 0.0, z + 0.085, 0.085, 0.042, 1, 28), TOP, C.pool, { paint: '#fff4e0', width: 0.014 });
  for (const [dx, dz, c] of [[-0.115, 0.075, '#e2542c'], [0.11, 0.05, '#ffd23f']] as const) parasol(k, x + dx, TOP, z + dz, c, 0.95);
  neon(k, x - 0.13, z + 0.01, ['#ff6a2e', '#4fc0c4', '#ffd23f'], 0.15);
}

/** A roadside neon sign: stacked lit panels, bulbs down the side, a star on top. */
function neon(k: Kit, x: number, z: number, colors: string[], h: number) {
  k.footprint('prop', () => k.group(xf(x, TOP, z), () => {
    for (const s of [-1, 1]) k.add(box(), '#6a6f78', xf(s * 0.014, h / 2, 0, [0.004, h, 0.004]));
    colors.forEach((c, i) => { const w = [0.06, 0.044, 0.052][i % 3], y = h - 0.018 - i * 0.034; k.add(block(w + 0.006, 0.03, 0.01, 0.002), '#3a3444', xf(0, y, 0)); k.add(box(), c, xf(0, y, 0.0055, [w, 0.024, 0.002]), 'glass'); for (let q = 0; q < 3; q++) k.add(box(), '#3a3444', xf((q - 1) * w * 0.26, y, 0.007, [w * 0.13, 0.011, 0.001])); });
    for (let i = 0; i < 6; i++) k.add(bead(), '#fff3c0', xf(0.038, h - 0.01 - i * 0.018, 0.002, 0.0042), 'glass');
    k.add(cone(5), '#ffd23f', xf(0, h, 0, [0.012, 0.03, 0.005]), 'glass');
  }));
}

/** The Stratosphere: a tall concrete shaft on three legs, a pod at the top, a needle. */
function stratosphere(k: Kit, x: number, z: number) {
  k.footprint('structure', () => {
    k.group(xf(x, TOP, z), () => {
      const h = 0.78;
      k.add(cyl(1, 1, 12), '#e9e4da', xf(0, h / 2, 0, [0.035, h, 0.035]));
      for (let i = 0; i < 3; i++) {
        const a = (i / 3) * Math.PI * 2;
        k.add(rbox(0.02, h * 0.55, 0.05, 0.006), '#ddd6c8', xf(Math.cos(a) * 0.04, h * 0.27, Math.sin(a) * 0.04, 1, [0, -a, 0]));
      }
      k.add(cyl(1, 0.8, 16), '#e9e4da', xf(0, h + 0.03, 0, [0.09, 0.06, 0.09]));
      k.add(cyl(1, 1, 16), C.windowBlue, xf(0, h + 0.07, 0, [0.095, 0.03, 0.095]), 'glass');
      k.add(cyl(0.8, 1, 16), '#e9e4da', xf(0, h + 0.1, 0, [0.085, 0.03, 0.085]));
      k.add(cyl(1, 1, 6), '#d8d8de', xf(0, h + 0.2, 0, [0.008, 0.18, 0.008]));
      k.add(sphere(), C.red, xf(0, h + 0.3, 0, 0.012), 'glass');
    });
  });
}

/** The Luxor: a black glass pyramid, a sphinx-coloured base, and its beam into the sky. */
function luxor(k: Kit, x: number, z: number) {
  k.footprint('structure', () => {
    // Turned so a corner faces the street: two lit faces read as a pyramid.
    k.add(pyramid(), '#26232b', xf(x, TOP, z, [0.3, 0.3, 0.3], [0, Math.PI / 4, 0]));
    // Floors of lit rooms, ruled across the glass.
    for (let i = 1; i < 9; i++) { const t = i / 9; k.add(pyramid(), '#e8b86a', xf(x, TOP + 0.3 * t - 0.003, z, [0.3 * (1 - t) + 0.008, 0.006, 0.3 * (1 - t) + 0.008], [0, Math.PI / 4, 0]), 'glass'); }
  });
  // The beam: only after dark, fading in and out with the night.
  k.part(() => {
    const material = new MeshBasicMaterial({ color: '#fff4c2', transparent: true, opacity: 0, depthWrite: false, toneMapped: false });
    const beam = new Mesh(new CylinderGeometry(0.006, 0.012, 1, 8, 1, true).translate(0, 0.5, 0), material);
    beam.scale.set(1, 1.1, 1);
    return {
      object: beam,
      update() {
        material.opacity = nightLevel.value * 0.85;
        beam.visible = nightLevel.value > 0.02;
      },
    };
  }, xf(x, TOP + 0.3, z));
}

/** "Welcome to Fabulous Las Vegas": the painted diamond on two posts, a star on top. */
function welcomeSign(k: Kit, x: number, z: number) {
  const w = 0.3;
  const h = 0.22;
  const lift = 0.15;
  k.footprint('prop', () => {
    k.group(xf(x, TOP, z), () => {
      for (const s of [-1, 1]) k.add(rbox(0.016, lift + h * 0.4, 0.016, 0.004), '#d8d8de', xf(s * 0.06, (lift + h * 0.4) / 2, -0.014));
      k.add(cone(5), C.red, xf(0, lift + h + 0.012, 0, [0.024, 0.05, 0.01]));
      k.add(cone(5), '#ffd23f', xf(0, lift + h + 0.01, 0.002, [0.016, 0.04, 0.01]), 'glass');
    });
    k.part(() => ({ object: new Mesh(new PlaneGeometry(w, h), signMaterial()) }), xf(x, TOP + lift + h / 2, z + 0.002), { halfX: w / 2, halfZ: 0.02 });
  });
}

let sign: MeshStandardMaterial | undefined;
/** The sign's face, painted once: silver-dollar WELCOME, "to fabulous", LAS VEGAS, NEVADA. */
function signMaterial() {
  if (sign) return sign;
  const c = document.createElement('canvas');
  c.width = 512;
  c.height = 376;
  const g = c.getContext('2d')!;
  const diamond = (inset: number) => {
    g.beginPath();
    g.moveTo(256, inset);
    g.quadraticCurveTo(470, 120, 512 - inset, 188);
    g.quadraticCurveTo(470, 256, 256, 376 - inset);
    g.quadraticCurveTo(42, 256, inset, 188);
    g.quadraticCurveTo(42, 120, 256, inset);
    g.closePath();
  };
  diamond(2);
  g.fillStyle = '#d42a2a';
  g.fill();
  diamond(14);
  g.fillStyle = '#fbfaf3';
  g.fill();
  // WELCOME: one red letter on each silver dollar.
  const letters = 'WELCOME';
  g.textAlign = 'center';
  g.textBaseline = 'middle';
  letters.split('').forEach((ch, i) => {
    const cx = 256 + (i - 3) * 40;
    g.beginPath();
    g.arc(cx, 128, 18, 0, Math.PI * 2);
    g.fillStyle = '#e7e7ea';
    g.fill();
    g.lineWidth = 3;
    g.strokeStyle = '#9a9aa4';
    g.stroke();
    g.fillStyle = '#c8202a';
    g.font = 'bold 24px Arial, sans-serif';
    g.fillText(ch, cx, 130);
  });
  g.fillStyle = '#1d4fa8';
  g.font = 'italic bold 28px Georgia, serif';
  g.fillText('to Fabulous', 256, 172);
  g.fillStyle = '#d42a2a';
  g.font = 'bold 64px Arial Black, Arial, sans-serif';
  g.fillText('LAS VEGAS', 256, 224);
  g.fillStyle = '#1d4fa8';
  g.font = 'bold 22px Arial, sans-serif';
  g.fillText('N E V A D A', 256, 270);
  const map = new CanvasTexture(c);
  map.colorSpace = SRGBColorSpace;
  sign = new MeshStandardMaterial({ map, emissiveMap: map, emissive: '#ffffff', emissiveIntensity: 0.35, roughness: 0.6, alphaTest: 0.5, transparent: false, side: DoubleSide });
  return sign;
}
