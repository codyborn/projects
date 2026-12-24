import { Group, Mesh, MeshStandardMaterial, Vector3 } from 'three';
import { C, Kit, TOP, along, awayFrom, bead, blobOutline, block, bob, box, car, cone, crowd, cyl, dune, fanPalm, hash, hemisphere, kitesurfer, mover, traffic, person, pond, puck, river, road, rowboat, scaleOutline, scatter, smoke, stall, v, xf, type Paint } from '../kit';
import { kite } from './hyeres';

/**
 * Dakhla: a town forever under construction between the Sahara and the
 * lagoon. Dunes with a camel train, the white dune standing in the water, a
 * kite camp, and a Toyota with its hood up. Nobody is in a hurry.
 */
export function dakhla(k: Kit) {
  puck(k, { radius: 0.98, top: '#efcd84', side: '#d9a653', sideDark: C.dirtDark });
  const at = (x: number, z: number, y = 0.0065) => v(x, TOP + y, z);

  // --- The dunes
  const gold = '#f3c25c', shade = '#cf8f38';
  dune(k, 0.24, -0.58, { length: 0.95, width: 0.56, height: 0.46, ry: -0.18, paint: gold, shade });
  dune(k, 0.54, -0.3, { length: 0.62, width: 0.4, height: 0.3, ry: -0.5, paint: '#f0bd56', shade });
  dune(k, 0.14, -0.34, { length: 0.62, width: 0.3, height: 0.17, ry: 0.15, paint: '#f6ca6a', shade: '#d59a44' });
  dune(k, -0.3, -0.76, { length: 0.6, width: 0.26, height: 0.2, ry: 0.12, paint: gold, shade });

  // --- The lagoon, draining over the front edge, and the white dune in it
  const lagoon = scaleOutline(blobOutline(k.rand, 0.36, 0.09, 36, [1.28, 0.6]), 1, 0.12, 0.38);
  pond(k, lagoon, TOP, '#3fc9b8', { paint: '#fbe9bd', width: 0.12 });
  const y = TOP + 0.012;
  river(k, [v(0.12, y, 0.55), v(0.1, y, 0.72), v(0.06, y, 0.92)], 0.12, '#3fc9b8', 0.6, '#fbe9bd', 'tail');
  dune(k, 0.35, 0.36, { length: 0.34, width: 0.2, height: 0.125, ry: -0.3, paint: '#fffaf0', shade: '#e2d8c4', y: TOP + 0.002 });

  // --- The road south
  const highway = [at(-0.95, 0.02), at(-0.5, -0.02), at(0.0, 0.02), at(0.4, 0.04), at(0.72, 0.16), at(0.95, 0.34)];
  road(k, highway, 0.075, { paint: '#6a6660' });
  const lane = (o: number) => highway.map((p) => p.clone().add(new Vector3(0, 0.002, o)));
  traffic(k, Kit.model((m) => car(m, '#f4efe2', { kind: 'pickup' })), lane(0.018), { speed: 0.09 });

  // --- The town: flat-roofed blocks, a mosque, and frames going up in between
  const walls = ['#fbf1de', '#f2d3b0', '#e9a98a', '#f7e3bd', '#ffffff', '#e8c090'];
  const blocks: [number, number, number, number, number][] = [
    [-0.8, -0.2, 0.12, 0.11, 0], [-0.64, -0.17, 0.13, 0.15, 1], [-0.34, -0.16, 0.12, 0.1, 2], [-0.19, -0.14, 0.12, 0.15, 3],
    [-0.72, -0.36, 0.12, 0.16, 4], [-0.55, -0.34, 0.12, 0.1, 5], [-0.2, -0.31, 0.11, 0.11, 0], [-0.6, -0.52, 0.13, 0.14, 2], [-0.44, -0.54, 0.12, 0.1, 3], [-0.27, -0.5, 0.11, 0.13, 1],
  ];
  blocks.forEach(([x, z, w, h, c], i) => flatHouse(k, x, z, w, 0.1, h, walls[c], i));
  mosque(k, -0.4, -0.35);
  frame(k, -0.49, -0.165, 0.12, 0.1, 3, 1);
  frame(k, -0.79, -0.52, 0.12, 0.1, 4, 2);
  frame(k, -0.09, -0.46, 0.1, 0.09, 2, 3);
  crane(k, -0.67, -0.63);
  // Rubble, sand and block piles in the street.
  for (const [x, z] of [[-0.42, -0.085], [-0.555, -0.08], [-0.88, -0.36], [-0.03, -0.37]]) {
    k.add(cone(9), '#c9b08a', xf(x, TOP, z, [0.03, 0.022, 0.024]));
    for (let i = 0; i < 6; i++) k.add(box(), i % 2 ? '#a9a59c' : '#c4bfb4', xf(x + 0.035 + (i % 3) * 0.01, TOP + 0.004 + Math.floor(i / 3) * 0.008, z, [0.009, 0.008, 0.014]));
  }
  stall(k, -0.27, TOP, -0.075, '#2f8f6a', { goods: ['#f7d9a0', '#e2a85a', '#fff1d0'] });
  stall(k, -0.72, TOP, -0.085, '#c4432c', { goods: ['#f47a2c', '#e0412f', '#7cc04a'] });
  // Two kids dancing about with a tray of sweets, and passers-by.
  crowd(k, TOP, [[-0.22, -0.066, 0.5, '#e2345f'], [-0.2, -0.074, 3.4, '#3cc9b7'], [-0.3, -0.062, 1.5, '#ffffff'], [-0.68, -0.07, 1, '#2b78c4'], [-0.76, -0.08, 0, '#f4efe2'], [-0.12, -0.07, 2, '#c98a3a'], [-0.59, 0.05, 1, '#ffffff']], 1.2);
  for (const [x, z, h] of [[-0.88, -0.1, 0.2], [-0.42, -0.24, 0.19], [-0.12, -0.2, 0.21], [-0.63, -0.42, 0.17]]) fanPalm(k, x, TOP, z, h, x * 20);

  // --- The Toyota with its hood up; there's time
  const tx = 0.18, tz = 0.108;
  k.footprint('structure', () => k.group(xf(tx, TOP + 0.002, tz, 1.15, [0, -0.1, 0]), () => {
    car(k, '#d8c08a', { kind: 'pickup' });
    k.add(box(), '#d8c08a', xf(0.027, 0.038, 0, [0.024, 0.0025, 0.034], [0, 0, 1.1]));
    // Dirt bikes in the back.
    for (const s of [-1, 1]) {
      for (const q of [-0.032, -0.012]) k.add(cyl(1, 1, 10), '#26262b', xf(q, 0.032, s * 0.008, [0.0075, 0.003, 0.0075], [Math.PI / 2, 0, 0]));
      k.add(box(), s > 0 ? '#e2542c' : '#2b78c4', xf(-0.022, 0.04, s * 0.008, [0.02, 0.007, 0.005]));
    }
  }));
  smoke(k, v(tx + 0.03, TOP + 0.045, tz), { height: 0.17, size: 0.012, count: 5, steam: true });
  crowd(k, TOP, [[tx + 0.072, tz + 0.015, Math.PI, '#2b78c4'], [tx + 0.068, tz - 0.012, Math.PI, '#ffffff'], [tx - 0.07, tz + 0.03, 1, '#e2542c']], 1.2);

  // --- The camel train along the foot of the dunes
  const train = Kit.model((m) => {
    ['#c4432c', '#2b78c4', '#f0b02c', '#2f8f6a'].forEach((c, i) => {
      m.group(xf(0.16 - i * 0.105, 0, (i % 2) * 0.008, 1.05), () => camel(m, c, i < 3));
      if (i) m.add(cyl(1, 1, 3), '#8a6a44', along(v(0.16 - i * 0.105 + 0.04, 0.07, 0), v(0.16 - (i - 1) * 0.105 - 0.03, 0.055, 0), 0.001));
    });
    m.group(xf(0.235, 0, 0, 1.25), () => person(m, { jacket: '#2f6fb4', legs: '#2f6fb4', hat: '#2f6fb4' }));
  });
  mover(k, train, [at(-0.02, -0.12, 0), at(0.2, -0.1, 0), at(0.42, -0.07, 0), at(0.62, 0.0, 0)], { speed: 0.018, pingPong: true, dwell: 3 });

  // --- Kite camp
  for (const [x, z, s, c] of [[-0.68, 0.24, 1, '#3a2c28'], [-0.5, 0.2, 0.85, '#7a3a2c'], [-0.74, 0.42, 0.9, '#3a2c28']] as const) tent(k, x, z, s, c);
  for (const [x, z, c, d] of [[-0.55, 0.36, '#b8322c', '#f0b02c'], [-0.4, 0.27, '#2b5fa4', '#f4efe2']] as const) {
    k.add(box(), c, xf(x, TOP + 0.003, z, [0.12, 0.003, 0.075], [0, 0.2, 0]));
    k.add(box(), d, xf(x, TOP + 0.004, z, [0.095, 0.003, 0.05], [0, 0.2, 0]));
    k.add(box(), c, xf(x, TOP + 0.005, z, [0.06, 0.003, 0.025], [0, 0.2, 0]));
    k.add(cyl(1, 1, 12), '#d8b24a', xf(x, TOP + 0.012, z, [0.013, 0.003, 0.013]));
    k.add(bead(), '#dfe3e6', xf(x, TOP + 0.019, z, [0.0055, 0.0065, 0.0055]));
    for (let i = 0; i < 4; i++) k.add(bead(), ['#e2542c', '#3cc9b7', '#f0b02c'][i % 3], xf(x + Math.cos(i * 1.57 + 0.6) * 0.043, TOP + 0.009, z + Math.sin(i * 1.57 + 0.6) * 0.025, [0.012, 0.005, 0.009]));
  }
  crowd(k, TOP + 0.002, [[-0.5, 0.39, 3, '#ffffff'], [-0.6, 0.33, 0.3, '#e2345f'], [-0.36, 0.3, 3, '#2f6fb4']], 1.1);
  const kites: [number, number, number, string, string][] = [[-0.62, 0.54, 0.3, '#e2345f', '#ffffff'], [-0.46, 0.6, -0.1, '#ffd23f', '#2b78c4'], [-0.3, 0.66, 0.15, '#3cc9b7', '#ff7aa8'], [-0.44, 0.73, 0, '#f47a2c', '#ffffff'], [-0.25, 0.79, 0.1, '#8a4fc0', '#ffd23f']];
  for (const [x, z, ry, a, b] of kites) kite(k, x, TOP + 0.002, z, ry, a, b, 0.95);
  for (let i = 0; i < 5; i++) k.add(bead(), ['#f05a3c', '#fffaf0', '#3cc0c9', '#ffd23f', '#e2345f'][i], xf(-0.36 + i * 0.022, TOP + 0.03, 0.45 + i * 0.01, [0.009, 0.034, 0.003], [-0.2, 0.2, 0]));
  crowd(k, TOP, [[-0.38, 0.55, 0.4, '#26313c'], [-0.53, 0.66, 1, '#26313c'], [-0.3, 0.52, 0, '#f47a2c'], [0.42, 0.7, 2, '#ffffff'], [0.46, 0.7, 2.6, '#e2345f']], 1.2);
  rider(k, v(-0.07, TOP + 0.012, 0.38), 0.13, 0.05, ['#e2345f', '#ffffff'], 0);

  // A stray dog, safely off the road.
  k.group(xf(-0.03, TOP, 0.115, 1, [0, 0.4, 0]), () => {
    k.add(bead(), '#c99a5a', xf(0, 0.016, 0, [0.014, 0.007, 0.0065]));
    k.add(bead(), '#c99a5a', xf(0.015, 0.0245, 0, [0.0075, 0.006, 0.0055]));
    for (const a of [-0.008, 0.009]) for (const b of [-0.003, 0.003]) k.add(cyl(1, 1, 4), '#b5854a', xf(a, 0.006, b, [0.0016, 0.013, 0.0016]));
    k.add(cyl(1, 1, 4), '#b5854a', xf(-0.016, 0.022, 0, [0.0014, 0.014, 0.0014], [0, 0, 0.6]));
  });
  // Tough scrub and stones on the open ground.
  scatter(k, 120, [-0.9, 0.9, -0.1, 0.9], (x, z, i) => {
    if (i % 2) for (let q = 0; q < 3; q++) k.add(cone(4), '#9a9a56', xf(x + (q - 1) * 0.008, TOP, z, [0.005, 0.022 + hash(i, q) * 0.01, 0.005], [0, q, (q - 1) * -0.4]));
    else k.add(bead(), '#cfa565', xf(x, TOP + 0.003, z, [0.012, 0.007, 0.009]));
  }, { gap: 0.1, coast: 0.06, keep: (x, z) => awayFrom(highway, 0.07)(x, z) && Math.hypot((x - 0.12) / 0.56, (z - 0.38) / 0.28) > 1 && !(x < -0.18 && z > 0.12) && awayFrom([v(0.12, 0, 0.5), v(0.06, 0, 0.95)], 0.12)(x, z) });

  kitesurfer(k, -0.15, 1.3, 0.4);
  // A blue fishing boat, as in the port.
  const boat = Kit.model((m) => m.group(xf(0, 0.018, 0), () => {
    rowboat(m, '#2b6fb4', '#f4efe2');
    m.add(block(0.022, 0.024, 0.024, 0.002), '#ffffff', xf(-0.026, 0.032, 0));
    crowd(m, 0.02, [[0.014, 0, 0, '#f0b02c']], 0.95);
  }));
  bob(k, boat, 0.92, 0, 0.72, { ry: 0.6, amp: 0.004, roll: 0.03, s: 1.2, sea: true });
}

/** A kiter crossing back and forth over flat water, kite overhead. `o` is the middle of the run. */
export function rider(k: Kit, o: Vector3, run: number, sway: number, colors: [string, string], phase: number, s = 1) {
  const surfer = Kit.model((m) => {
    m.add(box(), '#fffaf0', xf(0, 0.003, 0, [0.044, 0.003, 0.012]));
    m.group(xf(0, 0.004, 0, 1.15, [0, 0, 0.2]), () => person(m, { jacket: '#26313c', legs: '#26313c', hat: '#e8c26a' }));
  });
  const canopy = Kit.model((m) => kite(m, 0, 0, 0, 0, colors[0], colors[1], 1.25));
  k.part(() => {
    const group = new Group(), r = surfer.clone(), kt = canopy.clone();
    const line = new Mesh(cyl(1, 1, 3), new MeshStandardMaterial({ color: '#4a4a50' }));
    group.add(r, kt, line);
    group.scale.setScalar(s);
    const a = new Vector3(), b = new Vector3(), up = new Vector3(0, 1, 0);
    return { object: group, update: (t) => {
      const q = t * 0.3 + phase, dir = Math.cos(q) < 0 ? -1 : 1;
      // Every so often, a jump.
      const j = Math.max(0, Math.sin(t * 0.42 + phase * 2) - 0.93) * 1.3;
      r.position.set(Math.sin(q) * run, j, Math.cos(q * 0.7) * sway);
      r.rotation.y = dir > 0 ? 0 : Math.PI;
      kt.position.set(r.position.x + dir * 0.09, 0.27 + Math.sin(t * 1.1 + phase) * 0.015 + j * 0.5, r.position.z - 0.07);
      kt.rotation.set(0.5, 0, -dir * 0.35);
      a.copy(r.position).setY(0.035 + j);
      b.copy(kt.position);
      line.position.copy(a).add(b).multiplyScalar(0.5);
      line.scale.set(0.0011, a.distanceTo(b), 0.0011);
      line.quaternion.setFromUnitVectors(up, b.sub(a).normalize());
    } };
  }, xf(o.x, o.y, o.z));
}

/** A flat-roofed Saharan town house, with the rods left sticking up for the next floor. */
function flatHouse(k: Kit, x: number, z: number, w: number, d: number, h: number, wall: Paint, i: number) {
  const floors = Math.round(h / 0.05), fh = h / floors, trim = ['#2b78a4', '#2f8f6a', '#8a4a2c'][i % 3];
  k.footprint('structure', () => k.group(xf(x, TOP, z, 1, [0, (hash(i, 2) - 0.5) * 0.12, 0]), () => {
    k.add(block(w, h, d, 0.003), wall, xf(0, h / 2, 0));
    for (let f = 0; f < floors; f++) {
      for (const [m, n, front] of [[xf(0, 0, d / 2), 3, true], [xf(w / 2, 0, 0, 1, [0, Math.PI / 2, 0]), 2, false], [xf(-w / 2, 0, 0, 1, [0, -Math.PI / 2, 0]), 2, false], [xf(0, 0, -d / 2, 1, [0, Math.PI, 0]), 3, false]] as const) k.group(m, () => {
        for (let q = 0; q < n; q++) {
          const wx = (q - (n - 1) / 2) * 0.037, wy = f * fh + fh * 0.55;
          if (front && f === 0 && q === i % 3) {
            k.add(box(), trim, xf(wx, 0.019, 0, [0.019, 0.038, 0.004]));
            continue;
          }
          k.add(box(), trim, xf(wx, wy, 0, [0.018, 0.024, 0.003]));
          k.add(box(), C.windowBlue, xf(wx, wy, 0.001, [0.013, 0.019, 0.004]), 'glass');
        }
      });
    }
    for (const s of [-1, 1]) {
      k.add(box(), wall, xf(0, h + 0.006, (s * d) / 2 - s * 0.003, [w, 0.014, 0.006]));
      k.add(box(), wall, xf((s * w) / 2 - s * 0.003, h + 0.006, 0, [0.006, 0.014, d]));
    }
    if (i % 2) for (const a of [-1, 1]) for (const b of [-1, 1]) for (const q of [-0.003, 0.003]) k.add(cyl(1, 1, 3), '#8a5a44', xf(a * w * 0.42 + q, h + 0.018, b * d * 0.4 + q, [0.0009, 0.036, 0.0009]));
    else {
      k.add(cyl(1, 1, 8), '#3f6fa4', xf(w * 0.25, h + 0.016, -d * 0.2, [0.011, 0.024, 0.011]));
      // A satellite dish and some washing.
      k.add(cyl(1, 0.4, 10), '#eceae4', xf(-w * 0.28, h + 0.02, 0, [0.011, 0.004, 0.011], [1, 0.4, 0]));
      for (let q = 0; q < 4; q++) k.add(box(), ['#e2345f', '#ffffff', '#3cc9b7', '#ffd23f'][q], xf(-0.02 + q * 0.012, h + 0.018, d * 0.22, [0.009, 0.013, 0.001]));
    }
  }));
}

/** A concrete frame, nine years in: slabs, columns, rods, no walls. */
function frame(k: Kit, x: number, z: number, w: number, d: number, floors: number, i: number) {
  const grey = ['#b9b5ab', '#aeaaa0', '#c2beb4'][i % 3], fh = 0.048;
  k.footprint('structure', () => k.group(xf(x, TOP, z), () => {
    for (let f = 0; f <= floors; f++) {
      if (f) k.add(box(), grey, xf(0, f * fh, 0, [w, 0.007, d]));
      const up = f === floors ? 0.03 : fh;
      for (const a of [-1, 0, 1]) for (const b of [-1, 1]) {
        if (f < floors) k.add(box(), grey, xf(a * w * 0.43, f * fh + up / 2, b * d * 0.42, [0.008, up, 0.008]));
        else for (const q of [-0.0025, 0.0025]) k.add(cyl(1, 1, 3), '#8a5a44', xf(a * w * 0.43 + q, f * fh + 0.018, b * d * 0.42, [0.0009, 0.034, 0.0009]));
      }
    }
    // A patch of blockwork, a stair, and timber props.
    k.add(box(), '#c98f6a', xf(-w * 0.22, fh * 0.5, d * 0.42, [w * 0.4, fh * 0.8, 0.005]));
    for (let q = 0; q < 5; q++) k.add(box(), grey, xf(w * 0.1 + q * 0.007, 0.006 + q * 0.009, 0, [0.008, 0.005, 0.022]));
    for (let q = 0; q < 4; q++) k.add(cyl(1, 1, 3), '#b98a5a', xf(-w * 0.3 + q * w * 0.2, fh * (floors - 0.5), d * 0.1, [0.0014, fh, 0.0014]));
    crowd(k, floors * fh + 0.0035, [[w * 0.16, 0, 1, '#f0b02c'], [-w * 0.2, d * 0.1, 0, '#e2542c']], 1);
  }));
}

/** The tower crane, slewing slowly. */
function crane(k: Kit, x: number, z: number) {
  const h = 0.42;
  k.footprint('structure', () => {
    for (const a of [-1, 1]) for (const b of [-1, 1]) k.add(box(), '#f0b02c', xf(x + a * 0.007, TOP + h / 2, z + b * 0.007, [0.0025, h, 0.0025]));
    for (let i = 0; i < 14; i++) k.add(box(), '#f0b02c', xf(x, TOP + (i + 0.5) * (h / 14), z + (i % 2 ? 0.007 : -0.007), [0.02, 0.0018, 0.0018], [0, 0, i % 2 ? 0.9 : -0.9]));
    k.add(block(0.045, 0.014, 0.045, 0.002), '#a9a59c', xf(x, TOP + 0.007, z));
  });
  const jib = Kit.model((m) => {
    m.add(block(0.018, 0.022, 0.018, 0.002), '#f4efe2', xf(0.006, 0.006, 0.012));
    m.add(box(), '#f0b02c', xf(0.1, 0.02, 0, [0.28, 0.003, 0.009]));
    m.add(box(), '#f0b02c', xf(0.1, 0.031, 0, [0.26, 0.002, 0.002]));
    for (let i = 0; i < 14; i++) m.add(box(), '#f0b02c', xf(-0.02 + i * 0.0185, 0.0255, 0, [0.0135, 0.0015, 0.0015], [0, 0, i % 2 ? 0.8 : -0.8]));
    m.add(block(0.022, 0.02, 0.014, 0.002), '#a9a59c', xf(-0.045, 0.014, 0));
    m.add(cyl(1, 1, 4), '#f0b02c', xf(0, 0.04, 0, [0.002, 0.05, 0.002]));
    m.add(cyl(1, 1, 3), '#3a3f48', along(v(0, 0.064, 0), v(0.19, 0.031, 0), 0.0009));
    m.add(cyl(1, 1, 3), '#3a3f48', along(v(0, 0.064, 0), v(-0.045, 0.02, 0), 0.0009));
    m.add(cyl(1, 1, 3), '#3a3f48', xf(0.16, -0.04, 0, [0.0008, 0.12, 0.0008]));
    m.add(box(), '#a9a59c', xf(0.16, -0.103, 0, [0.024, 0.01, 0.016]));
  });
  k.part(() => { const object = jib.clone(); return { object, update: (t) => void (object.rotation.y = 0.2 + Math.sin(t * 0.13) * 0.9) }; }, xf(x, TOP + h, z));
}

/** A small mosque with a square Moroccan minaret and green tiles. */
function mosque(k: Kit, x: number, z: number) {
  const w = '#fff6e4', g = '#2f8f6a';
  k.footprint('structure', () => k.group(xf(x, TOP, z), () => {
    k.add(block(0.14, 0.08, 0.11, 0.003), w, xf(0.01, 0.04, 0));
    k.add(box(), g, xf(0.01, 0.083, 0, [0.146, 0.006, 0.116]));
    k.add(cyl(1, 1, 14), w, xf(0.025, 0.092, 0, [0.036, 0.014, 0.036]));
    k.add(hemisphere(), g, xf(0.025, 0.098, 0, [0.035, 0.036, 0.035]));
    k.add(cyl(1, 1, 4), '#e8b83a', xf(0.025, 0.142, 0, [0.0012, 0.02, 0.0012]));
    for (const a of [-0.012, 0.022, 0.056]) {
      k.add(box(), a === 0.022 ? '#7a4a2c' : g, xf(a, 0.024, 0.055, [0.02, 0.046, 0.004]));
      k.add(cyl(1, 1, 12), a === 0.022 ? '#7a4a2c' : g, xf(a, 0.047, 0.055, [0.0115, 0.004, 0.0115], [Math.PI / 2, 0, 0]));
    }
    const mx = -0.055, mz = 0.03;
    k.add(block(0.042, 0.24, 0.042, 0.002), '#f3d6a8', xf(mx, 0.12, mz));
    for (const yy of [0.07, 0.13, 0.19]) for (const ry of [0, Math.PI / 2]) {
      k.group(xf(mx, yy, mz, 1, [0, ry, 0]), () => {
        k.add(box(), g, xf(0, 0, 0, [0.024, 0.03, 0.044]));
        k.add(box(), C.windowBlue, xf(0, -0.001, 0, [0.008, 0.018, 0.0455]), 'glass');
      });
    }
    k.add(box(), g, xf(mx, 0.232, mz, [0.0445, 0.012, 0.0445]));
    for (const a of [-1, 0, 1]) for (const b of [-1, 0, 1]) if (a || b) k.add(cone(4), w, xf(mx + a * 0.0165, 0.24, mz + b * 0.0165, [0.0065, 0.012, 0.0065], [0, Math.PI / 4, 0]));
    k.add(block(0.02, 0.045, 0.02, 0.002), '#f3d6a8', xf(mx, 0.26, mz));
    k.add(cone(4), g, xf(mx, 0.282, mz, [0.018, 0.018, 0.018], [0, Math.PI / 4, 0]));
    k.add(cyl(1, 1, 4), '#e8b83a', xf(mx, 0.31, mz, [0.0012, 0.026, 0.0012]));
    for (const q of [0.306, 0.314]) k.add(bead(), '#e8b83a', xf(mx, q, mz, 0.0032));
  }));
}

/** A Sahrawi khaima: a low dark tent on two poles, open at the front. */
function tent(k: Kit, x: number, z: number, s: number, c: Paint) {
  k.footprint('structure', () => k.group(xf(x, TOP, z, s, [0, 0.15, 0]), () => {
    k.add(cyl(0.12, 1, 4), c, xf(0, 0.055, -0.005, [0.1, 0.05, 0.085], [0, Math.PI / 4, 0]));
    k.add(block(0.128, 0.034, 0.1, 0.003), c, xf(0, 0.016, -0.007));
    k.add(box(), '#f4dfb0', xf(0, 0.015, 0.0445, [0.066, 0.028, 0.003]), 'glass');
    for (const a of [-1, 1]) k.add(box(), '#f0e2c4', xf(a * 0.045, 0.017, 0.0445, [0.006, 0.032, 0.004]));
    k.add(box(), '#f0e2c4', xf(0, 0.034, 0.0445, [0.13, 0.004, 0.004]));
    k.add(cyl(1, 1, 4), '#8a6a44', xf(0, 0.085, -0.005, [0.0018, 0.03, 0.0018]));
    for (const a of [-1, 1]) for (const b of [-1, 1]) k.add(cyl(1, 1, 3), '#d8c8a8', along(v(a * 0.06, 0.034, b * 0.045), v(a * 0.095, 0, b * 0.07), 0.0009));
  }));
}

/** A dromedary facing +x, with a saddle blanket and maybe a rider. */
function camel(k: Kit, blanket: Paint, ridden: boolean) {
  const fur = '#c9955a', dark = '#a87843';
  for (const a of [-0.024, 0.02]) for (const b of [-0.008, 0.008]) k.add(cyl(0.8, 1.05, 5), dark, xf(a + b * 0.5, 0.024, b, [0.0034, 0.048, 0.0034]));
  k.add(bead(), fur, xf(-0.002, 0.056, 0, [0.034, 0.0155, 0.0145]));
  k.add(bead(), fur, xf(-0.004, 0.07, 0, [0.0135, 0.0145, 0.0105]));
  k.add(cyl(0.75, 1, 6), fur, along(v(0.026, 0.056, 0), v(0.045, 0.078, 0), 0.0058));
  k.add(bead(), fur, xf(0.0505, 0.082, 0, [0.0115, 0.0062, 0.006]));
  k.add(cyl(1, 1, 3), dark, xf(-0.036, 0.05, 0, [0.0012, 0.022, 0.0012], [0, 0, -0.2]));
  k.add(bead(), blanket, xf(-0.004, 0.068, 0, [0.016, 0.013, 0.0155]));
  if (ridden) k.group(xf(-0.004, 0.071, 0, 0.95), () => {
    k.add(bead(), ['#ffffff', '#2f6fb4'][blanket === '#2b78c4' ? 0 : 1], xf(0, 0.013, 0, [0.0085, 0.0125, 0.0085]));
    k.add(bead(), '#b07a50', xf(0, 0.03, 0, 0.0066));
    k.add(bead(), blanket, xf(0, 0.0345, 0, [0.0078, 0.005, 0.0078]));
  });
}
