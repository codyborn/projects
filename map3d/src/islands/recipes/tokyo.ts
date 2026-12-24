import { BufferAttribute, BufferGeometry } from 'three';
import {
  Kit, TOP, awayFrom, bead, block, blossom, box, car, crowd, cyl, hash, lamp, latticeTower, leafy, massif, mover, paving, puck, pullInside, rails, rectOutline, road, scatter, shoreDistance, stall,
  stringLights, sweptRoof, textured, torus, towerBlock, train, v, xf,
} from '../kit';

/**
 * Tokyo: the red tower in its park, Fuji on the horizon, Shinjuku's glass on
 * one side and Senso-ji on the other, everyone crossing at Shibuya, and the
 * Shinkansen running round the lot.
 */
export function tokyo(k: Kit) {
  puck(k, { top: '#8cc152' });

  // The loop line, kept on the island where the coast bulges in. Rails and
  // the Shinkansen share it so the train runs exactly on the track.
  const loop = Array.from({ length: 32 }, (_, i) => {
    const a = (i / 32) * Math.PI * 2;
    const p = v(Math.cos(a) * 0.79, TOP + 0.012, Math.sin(a) * 0.79);
    return k.shore && shoreDistance(k.shore, p.x, p.z) < 0.06 ? pullInside(k.shore, p, 0.06) : p;
  });
  rails(k, [...loop, loop[0]], 0.045);
  train(
    k,
    loop.map((p) => p.clone().setY(p.y + 0.008)),
    [
      // Both end cars are the nose model; the tail one is turned so each nose points outward.
      { file: 'train/train-electric-bullet-a.glb' },
      { file: 'train/train-electric-bullet-b.glb' },
      { file: 'train/train-electric-bullet-c.glb' },
      { file: 'train/train-electric-bullet-b.glb' },
      { file: 'train/train-electric-bullet-a.glb', reversed: true },
    ],
    { scale: 0.045, speed: 0.32 },
  );

  // --- Fuji, far away and small
  const fuji = massif(k, {
    ridges: [[[-0.42, -0.4, 0.4], [-0.39, -0.41, 0.4]]],
    bounds: [-0.74, -0.08, -0.72, -0.08], slope: 1.75, foot: 0.13, rough: [0.03, 0.025], cell: 0.02, grass: 0.09,
    rock: ['#5f7088', '#6a7c94', '#566780'], grassPaint: ['#5f9f3c', '#6cab43'],
  });

  // Its snowcap, ragged at the hem.
  {
    const N = 26, R = 5, p: number[] = [], cx = -0.405, cz = -0.405;
    const pt = (i: number, j: number) => {
      const a = (i / N) * Math.PI * 2, r = (j / R) * (0.105 + (i % 2 ? 0.026 : -0.01) + hash(i % N, 3) * 0.02);
      const x = cx + Math.cos(a) * r, z = cz + Math.sin(a) * r;
      return [x, TOP + fuji(x, z) + 0.011 - (j === R ? 0.012 : 0), z];
    };
    for (let i = 0; i < N; i++) for (let j = 0; j < R; j++) p.push(...pt(i, j), ...pt(i + 1, j + 1), ...pt(i, j + 1), ...pt(i, j), ...pt(i + 1, j), ...pt(i + 1, j + 1));
    const g = new BufferGeometry();
    g.setAttribute('position', new BufferAttribute(new Float32Array(p), 3));
    g.computeVertexNormals();
    k.add(g, '#f8fbff');
  }

  // --- Tokyo Tower, lit warm orange at night: "Tokyo Tower" by allanromanreyes (Sketchfab, Free Standard).
  paving(k, rectOutline(-0.02, -0.09, 0.4, 0.4, 0.4), TOP, '#d9d1bd');
  if (!textured(k, 'sketchfab/tokyo_tower.glb', -0.02, TOP + 0.004, -0.09, 1.02, 0.4, { glow: '#ffb46a' })) latticeTower(k, 0.0, TOP, -0.06, { h: 0.82, base: 0.16 });

  // --- Shinjuku
  paving(k, rectOutline(0.32, -0.42, 0.56, 0.36, -0.42), TOP, '#c3c1ba');
  towerBlock(k, 0.08, TOP, -0.6, { w: 0.13, d: 0.09, h: 0.5, skin: 'bands', wall: '#cfd3d6', glass: '#5b88a8', tiers: [[0.16, 0.7]], top: 'plant' });
  // The twin-towered city hall.
  for (const s of [-1, 1]) towerBlock(k, 0.29 + s * 0.045, TOP, -0.5 + s * 0.018, { w: 0.062, d: 0.075, h: 0.62, ry: -0.38, wall: '#dcd8ce', glass: '#6d8ea6', tiers: [[0.1, 0.78], [0.04, 0.45]], top: 'none' });
  // The cocoon: white lattice over blue glass.
  k.footprint('structure', () => {
    const H = 0.56, n = 16, cx = 0.48, cz = -0.34;
    const r = (t: number) => 0.062 * Math.pow(Math.sin(Math.PI * (0.22 + t * 0.74)), 0.7);
    for (let i = 0; i < n; i++) {
      const t = (i + 0.5) / n;
      k.add(cyl(r(t + 0.5 / n) / r(t - 0.5 / n), 1, 14), i % 2 ? '#3f7fae' : '#4c8fbe', xf(cx, TOP + H * t, cz, [r(t - 0.5 / n), H / n, r(t - 0.5 / n)]), 'glass');
    }
    for (let q = 0; q < 8; q++) for (const dir of [-1, 1]) for (let i = 0; i < n; i++) {
      const a = (q / 8) * Math.PI * 2 + dir * (i / n) * 1.9, b = a + (dir * 1.9) / n;
      const p = v(cx + Math.cos(a) * r(i / n) * 1.02, TOP + (H * i) / n, cz + Math.sin(a) * r(i / n) * 1.02);
      const e = v(cx + Math.cos(b) * r((i + 1) / n) * 1.02, TOP + (H * (i + 1)) / n, cz + Math.sin(b) * r((i + 1) / n) * 1.02);
      const m = p.clone().add(e).multiplyScalar(0.5), l = p.distanceTo(e);
      k.add(box(), '#f4f7f8', xf(m.x, m.y, m.z, [0.004, l, 0.004], [0, -(a + b) / 2, 0]));
    }
  });
  towerBlock(k, 0.61, TOP, -0.2, { w: 0.09, d: 0.09, h: 0.36, ry: -0.5, skin: 'bands', wall: '#e8e4da', glass: '#4f8fb8', top: 'pad' });
  towerBlock(k, 0.33, TOP, -0.28, { w: 0.09, d: 0.08, h: 0.32, ry: -0.3, skin: 'bands', wall: '#a8604a', glass: '#e8d9a8', top: 'tank' });

  // --- Shibuya: the scramble, with screens on every corner
  const X = 0.42, Z = 0.17;
  const ns = [v(X - 0.06, TOP + 0.006, -0.14), v(X, TOP + 0.006, Z), v(X + 0.03, TOP + 0.006, 0.55)];
  const ew = [v(0.12, TOP + 0.0055, Z + 0.07), v(X, TOP + 0.0055, Z), v(0.7, TOP + 0.0055, Z - 0.05)];
  road(k, ns, 0.1, { fit: false, dash: null });
  road(k, ew, 0.1, { fit: false, dash: null });
  k.group(xf(X, TOP + 0.009, Z, 1, [0, 0.12, 0]), () => {
    k.add(box(), '#5f646d', xf(0, -0.001, 0, [0.17, 0.002, 0.17]));
    for (let side = 0; side < 4; side++) k.group(xf(0, 0, 0, 1, [0, (side * Math.PI) / 2, 0]), () => {
      for (let i = 0; i < 7; i++) k.add(box(), '#ffffff', xf(-0.042 + i * 0.014, 0.001, 0.07, [0.0075, 0.001, 0.026]));
    });
    for (let i = 0; i < 12; i++) k.add(box(), '#ffffff', xf(-0.044 + i * 0.008, 0.001, -0.044 + i * 0.008, [0.005, 0.001, 0.024], [0, -Math.PI / 4, 0]));
  });
  // Everybody goes at once: four files walking across and back.
  for (let q = 0; q < 4; q++) {
    const m = Kit.model((g) => crowd(g, 0, Array.from({ length: 5 }, (_, i) => [(hash(i, q) - 0.5) * 0.05, (i - 2.5) * 0.014, 0, ['#e2345f', '#2b78c4', '#ffffff', '#2f333c', '#ffd23f', '#3cc9b7'][(i + q) % 6]]), 1.05));
    k.part(() => {
      const object = m.clone();
      return { object, update: (t) => {
        const u = Math.sin(t * 0.45 + q * 0.5), a = (q * Math.PI) / 4 + 0.12;
        object.position.set(X + Math.cos(a) * u * 0.085, TOP + 0.01, Z - Math.sin(a) * u * 0.085);
        object.rotation.y = a + (Math.cos(t * 0.45 + q * 0.5) < 0 ? Math.PI : 0);
      } };
    });
  }
  const neon = (x: number, z: number, ry: number, w: number, h: number, wall: string, colors: string[]) => {
    towerBlock(k, x, TOP, z, { w, d: 0.085, h, ry, wall, glass: '#5b88a8', top: 'plant' });
    k.group(xf(x, TOP, z, 1, [0, ry, 0]), () => {
      k.add(box(), '#24262c', xf(0, h * 0.7, 0.045, [w * 0.86, h * 0.36, 0.006]));
      colors.slice(0, 3).forEach((c, i) => k.add(box(), c, xf((i - 1) * w * 0.26, h * 0.7, 0.0495, [w * 0.24, h * 0.31, 0.003]), 'glass'));
      for (let i = 0; i < 4; i++) k.add(box(), colors[(i + 1) % colors.length], xf(w / 2 + 0.009, h * 0.24 + i * h * 0.17, 0.036, [0.013, h * 0.13, 0.005]), 'glass');
      k.add(box(), colors[3], xf(0, 0.043, 0.047, [w * 0.9, 0.01, 0.008]), 'glass');
    });
  };
  neon(0.585, 0.04, -0.35, 0.11, 0.22, '#e6e2d8', ['#ff3f7f', '#3fd0ff', '#ffe04a', '#ff6a3c']);
  neon(0.285, 0.33, 0.12, 0.09, 0.13, '#d8d4ca', ['#3fd0ff', '#ff5fa8', '#7cf08a', '#ffe04a']);
  neon(0.58, 0.3, -0.75, 0.1, 0.15, '#c9d2d8', ['#ffb13b', '#ff3f5f', '#8f6bff', '#3fd0ff']);
  // A corner shop, its front to the street: "Diorama, Tokyo storefront" by Julian4444 (Sketchfab, CC BY 4.0).
  textured(k, 'sketchfab/storefront.glb', 0.17, TOP, 0.46, 0.2, Math.PI);
  mover(k, Kit.model((m) => car(m, '#f2b52c', { kind: 'taxi' })), [v(0.43, TOP + 0.008, 0.32), v(0.45, TOP + 0.008, 0.52)], { speed: 0.05 });
  k.group(xf(0.2, TOP + 0.007, Z + 0.07, 0.95, [0, 0.2, 0]), () => car(k, '#3f9f6a', { kind: 'taxi' }));
  k.group(xf(0.62, TOP + 0.007, Z - 0.02, 0.95, [0, 3.3, 0]), () => car(k, '#ffffff', { kind: 'van' }));

  // --- Senso-ji: thunder gate, Nakamise's stalls, the main hall, the pagoda
  const sx = -0.34;
  paving(k, rectOutline(sx, 0.33, 0.085, 0.5), TOP, '#d9d1bd', 0.005);
  paving(k, rectOutline(sx - 0.05, 0.09, 0.44, 0.2), TOP, '#cfc6b0', 0.004);
  k.footprint('structure', () => {
    k.add(block(0.24, 0.02, 0.15, 0.002), '#c9c0ac', xf(sx, TOP + 0.01, 0.07));
    for (let i = 0; i < 3; i++) k.add(box(), '#ded6c4', xf(sx, TOP + 0.016 - i * 0.006, 0.15 + i * 0.01, [0.07, 0.008, 0.012]));
    redHall(k, sx, TOP + 0.02, 0.07, 0.19, 0.1, 0.05, 0.085);
  });
  for (let i = 0; i < 4; i++) for (const s of [-1, 1]) stall(k, sx + s * 0.075, TOP, 0.24 + i * 0.075, ['#e0412f', '#3ca06a', '#e0412f', '#f0a02c'][(i + (s > 0 ? 1 : 0)) % 4], { ry: -s * 1.571, s: 0.95 });
  k.footprint('structure', () => {
    redHall(k, sx, TOP, 0.58, 0.13, 0.045, 0.062, 0.045, true);
    k.add(bead(), '#e0301e', xf(sx, TOP + 0.04, 0.585, [0.019, 0.022, 0.019]), 'glass');
    for (const q of [-1, 1]) k.add(cyl(1, 1, 12), '#26201e', xf(sx, TOP + 0.04 + q * 0.021, 0.585, [0.012, 0.004, 0.012]));
  });
  crowd(k, TOP + 0.005, Array.from({ length: 13 }, (_, i) => [sx + (hash(i, 6) - 0.5) * 0.06, 0.2 + i * 0.027, i % 2 ? 1.57 : -1.57, ['#ff9ec4', '#2b78c4', '#ffffff', '#ffd23f', '#e2345f', '#4a4a55'][i % 6]] as [number, number, number, string]), 1.1);
  pagoda(k, -0.59, TOP, 0.09);
  for (const s of [-1, 1]) stringLights(k, v(sx + s * 0.045, TOP + 0.085, 0.19), v(sx + s * 0.045, TOP + 0.085, 0.53), { n: 14, sag: 0.012, colors: ['#ff6a4c', '#fff0d0'], size: 0.008 });

  // --- A torii and a pond garden between the tower and the shrine
  k.footprint('structure', () => k.group(xf(-0.08, TOP, 0.36), () => {
    for (const s of [-1, 1]) k.add(cyl(0.9, 1, 8), '#d8402a', xf(s * 0.04, 0.05, 0, [0.0055, 0.1, 0.0055]));
    k.add(box(), '#d8402a', xf(0, 0.077, 0, [0.095, 0.007, 0.007]));
    k.add(box(), '#d8402a', xf(0, 0.099, 0, [0.12, 0.008, 0.01]));
    k.add(box(), '#2c2a2e', xf(0, 0.105, 0, [0.13, 0.005, 0.014]));
  }));
  paving(k, rectOutline(-0.08, 0.38, 0.045, 0.36), TOP, '#d9d1bd', 0.004);
  crowd(k, TOP + 0.004, [[-0.08, 0.5, -1.57, '#7fc4e8'], [-0.095, 0.44, -1.57, '#ff9ec4'], [-0.06, 0.25, 1.2, '#ffd23f']], 1.15);

  blossom(k, -0.56, TOP, 0.3, 0.19);
  for (const [x, z, s] of [[-0.2, 0.19, 0.19], [-0.19, 0.5, 0.17], [0.06, 0.32, 0.16], [0.04, 0.56, 0.17], [-0.21, 0.02, 0.17], [-0.6, 0.42, 0.15], [-0.45, 0.42, 0.16], [0.16, 0.6, 0.15], [0.34, 0.6, 0.16], [0.5, 0.49, 0.15]]) petalTree(k, x, TOP, z, s);
  for (const [x, z] of [[-0.13, 0.32], [-0.03, 0.46], [0.33, 0.24], [0.51, 0.23], [0.34, 0.1], [-0.24, 0.6], [-0.44, 0.6]]) lamp(k, x, TOP, z, 0.08);
  // Trees outside the line, blossom on the river side.
  const keep = awayFrom([...loop, loop[0]], 0.05);
  scatter(k, 1500, [-0.95, 0.95, -0.95, 0.95], (x, z, i) => (z > 0.1 && i % 3 ? puff(k, x, TOP, z, 0.1, i, ['#f7b6cf', '#fcd3e1']) : puff(k, x, TOP, z, 0.1, i)), { gap: 0.095, coast: 0.035, keep: (x, z) => keep(x, z) && Math.hypot(x, z) > 0.8 });
  scatter(k, 300, [-0.72, -0.02, -0.74, -0.04], (x, z, i) => puff(k, x, TOP, z, 0.085, i), { gap: 0.062, seed: 8, keep: (x, z) => fuji(x, z) < 0.015 && Math.hypot(x, z) < 0.71 && Math.hypot(x + 0.02, z + 0.09) > 0.3 });
  scatter(k, 90, [-0.3, 0.3, -0.45, 0.62], (x, z, i) => leafy(k, x, TOP, z, 0.1, i), { gap: 0.08, clear: 0.045, seed: 4, keep: (x, z) => awayFrom(ew, 0.09)(x, z) && Math.abs(x + 0.08) > 0.06 && Math.hypot(x, z + 0.06) > 0.2 && Math.abs(x - sx) > 0.14 });
}

/** Vermilion hall under a grey swept roof: posts, lit screens, a beam. `open` leaves the middle clear (a gate). */
function redHall(k: Kit, x: number, y: number, z: number, w: number, d: number, h: number, rise: number, open = false) {
  k.group(xf(x, y, z), () => {
    if (open) for (const s of [-1, 1]) k.add(block(w * 0.27, h, d * 0.8, 0.002), '#c9402c', xf(s * w * 0.33, h / 2, 0));
    else k.add(block(w * 0.94, h, d * 0.8, 0.002), '#b23a28', xf(0, h / 2, 0));
    const n = open ? 4 : 7;
    for (let c = 0; c < n; c++) for (const q of [-1, 1]) k.add(cyl(1, 1, 6), '#d8402a', xf(-w / 2 + (c * w) / (n - 1), h / 2, (q * d) / 2, [0.004, h, 0.004]));
    if (!open) for (let c = 0; c < n - 1; c++) k.add(box(), '#ffe3a8', xf(-w / 2 + ((c + 0.5) * w) / (n - 1), h * 0.45, d * 0.4 + 0.001, [(w / n) * 0.6, h * 0.55, 0.002]), 'glass');
    k.add(box(), '#f3e2bd', xf(0, h + 0.002, 0, [w + 0.014, 0.008, d + 0.014]));
    k.add(sweptRoof(w + 0.075, d + 0.07, rise, 0.018), '#56606e', xf(0, h + 0.006, 0));
    k.add(block(w - d * 0.6, 0.009, 0.01, 0.002), '#3f4854', xf(0, h + rise + 0.006, 0));
    for (const s of [-1, 1]) k.add(box(), '#e8b83a', xf(s * (w - d * 0.6) * 0.5, h + rise + 0.011, 0, [0.006, 0.014, 0.012]));
  });
}

/** The five-storey pagoda. */
function pagoda(k: Kit, x: number, y: number, z: number) {
  k.footprint('structure', () => k.group(xf(x, y, z), () => {
    k.add(block(0.13, 0.02, 0.13, 0.002), '#cbc1ab', xf(0, 0.01, 0));
    let b = 0.02;
    for (let i = 0; i < 5; i++) {
      const w = 0.074 - i * 0.007;
      k.add(box(), '#c23a28', xf(0, b + 0.019, 0, [w, 0.038, w]));
      for (const s of [-1, 1]) {
        k.add(box(), '#ffe3a8', xf(0, b + 0.018, (s * w) / 2, [w * 0.4, 0.02, 0.002]), 'glass');
        k.add(box(), '#ffe3a8', xf((s * w) / 2, b + 0.018, 0, [0.002, 0.02, w * 0.4]), 'glass');
      }
      k.add(box(), '#f3e2bd', xf(0, b + 0.036, 0, [w + 0.012, 0.005, w + 0.012]));
      k.add(sweptRoof(w + 0.056, w + 0.056, i === 4 ? 0.032 : 0.022, 0.011), '#4d6e66', xf(0, b + 0.038, 0));
      b += 0.054;
    }
    k.add(cyl(1, 1, 5), '#d8a83a', xf(0, b + 0.055, 0, [0.0022, 0.09, 0.0022]));
    for (let i = 0; i < 6; i++) k.add(torus(0.25), '#e8b83a', xf(0, b + 0.03 + i * 0.009, 0, [0.0075, 0.0075, 0.0075], [Math.PI / 2, 0, 0]));
  }));
}

/** A light two-puff tree for woods. */
function puff(k: Kit, x: number, y: number, z: number, h: number, i: number, paints = ['#5f9f3c', '#74b548', '#549238']) {
  k.add(cyl(0.7, 1, 4), '#7a5840', xf(x, y + h * 0.22, z, [h * 0.05, h * 0.44, h * 0.05]));
  k.add(bead(), paints[i % paints.length], xf(x, y + h * 0.66, z, [h * 0.32, h * 0.34, h * 0.32], [0, i, 0]));
  k.add(bead(), paints[(i + 1) % paints.length], xf(x + Math.cos(i) * h * 0.2, y + h * 0.52, z + Math.sin(i) * h * 0.2, h * 0.21));
}

/** A cherry in blossom, lighter than the kit's puffball. */
function petalTree(k: Kit, x: number, y: number, z: number, h: number) {
  k.add(cyl(0.6, 1, 5), '#6d4533', xf(x, y + h * 0.25, z, [h * 0.045, h * 0.5, h * 0.045]));
  const spin = hash(x * 40, z * 40) * 6;
  [[0, 0.68, 0, 0.3], [0.24, 0.56, 0.1, 0.22], [-0.23, 0.58, 0.06, 0.23], [0.04, 0.56, -0.24, 0.22], [-0.06, 0.55, 0.24, 0.2]].forEach(([a, b, c, r], i) =>
    k.add(bead(), ['#f7b6cf', '#fcd3e1', '#f3a2c1'][i % 3], xf(x + (a * Math.cos(spin) - c * Math.sin(spin)) * h, y + b * h, z + (a * Math.sin(spin) + c * Math.cos(spin)) * h, r * h)),
  );
}
