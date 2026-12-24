import { Color, Vector2, Vector3 } from 'three';
import { C, Kit, TEX, TOP, awayFrom, bead, block, box, car, cone, crowd, cyl, fir, flames, hash, insideOutline, jetty, kenney, lamp, leafy, lobe, massif, mover, outside, path, person, prism, puck as kitPuck, river, rockGeo, scatter, slab, smoke, tube, v, waterSurface, xf, type Paint } from '../kit';

/** Winter visit: the cabin under snow. */
export function denver(k: Kit, ctx?: { snow?: boolean }) {
  lakeside(k, ctx?.snow ?? true);
}

/**
 * A cabin on a lake below the fourteeners, shared by Boulder and Denver: the
 * Flatirons on the left, a switchback trail up the big peak. In summer there
 * are hikers with headlamps, mountain goats and a canoe; in winter the lake
 * freezes for skating and there are skiers on the slopes.
 */
export function lakeside(k: Kit, snow: boolean) {
  puck(k, snow);
  const at = (x: number, z: number, y = 0) => v(x, TOP + y, z);

  // --- The Front Range
  const height = massif(k, {
    ridges: [
      [[-0.82, -0.2, 0.12], [-0.62, -0.44, 0.34], [-0.4, -0.6, 0.44], [-0.16, -0.62, 0.52], [0.08, -0.56, 0.76], [0.3, -0.6, 0.5], [0.5, -0.56, 0.6], [0.72, -0.38, 0.28], [0.86, -0.18, 0.08]],
      [[0.08, -0.56, 0.74], [0.02, -0.36, 0.36], [-0.06, -0.24, 0.14]],
      [[0.5, -0.56, 0.58], [0.46, -0.34, 0.24]],
      [[-0.4, -0.6, 0.42], [-0.44, -0.4, 0.2]],
    ],
    bounds: [-0.97, 0.97, -0.95, 0.06], slope: 1.75, foot: 0.09, rim: 3,
    snow: snow ? 0.32 : 0.46, grass: snow ? 0.17 : 0.27,
    rock: snow ? ['#8b93a0', '#9ba3af', '#7d8592'] : ['#9a8f8c', '#a89c97', '#8a807f'],
    grassPaint: snow ? ['#f4f8fc', '#e9f0f8', '#ffffff'] : ['#5f9f40', '#6dae48', '#7dbb50'],
    drifts: snow ? undefined : ['#a9b85a', '#8fb04c'],
  });
  const up = (x: number, z: number, dy = 0) => at(x, z, Math.max(0, height(x, z)) + dy);

  // The Flatirons: slabs of red sandstone leaning on the foothills.
  for (const [x, z, w, h, ry] of [[-0.8, -0.16, 0.13, 0.27, 0.42], [-0.68, -0.2, 0.14, 0.33, 0.3], [-0.555, -0.225, 0.12, 0.28, 0.2]]) {
    const o = [[-0.5, 0], [0.5, 0], [0.42, 0.45], [0.2, 0.78], [0.02, 1], [-0.16, 0.8], [-0.4, 0.5]].map(([a, b]) => new Vector2(a * w, -b * h));
    k.footprint('structure', () => {
      k.textured(TEX.rock, () => k.add(slab(o, -0.03, 0.022, 0.006).rotateX(Math.PI / 2), '#c4683e', xf(x, TOP - 0.02, z, 1, [-0.42, ry, 0])));
      if (snow) for (let i = 0; i < 4; i++) k.add(bead(), '#f8fbff', xf(x + (i / 3 - 0.5) * w, TOP + 0.004, z + 0.035 + hash(i, 4) * 0.015 - (i / 3 - 0.5) * w * ry, [0.035, 0.018, 0.024]));
    });
  }

  // --- The lake
  const shore = lobe(k, 0.32, 0.36, 0.41, 0.25, 2, 44);
  if (snow) {
    k.add(slab(grow(shore, 1.1), TOP - 0.02, TOP + 0.005, 0.004), '#dfe9f2');
    k.add(slab(shore, TOP - 0.02, TOP + 0.008, 0.001), '#a5dcee');
    // Skate marks and a swept rink.
    for (let i = 0; i < 9; i++) {
      const cx = 0.2 + hash(i, 1) * 0.26, cz = 0.3 + hash(i, 2) * 0.12, r = 0.04 + hash(i, 3) * 0.06;
      const pts = Array.from({ length: 9 }, (_, j) => at(cx + Math.cos(j * 0.4 + i) * r, cz + Math.sin(j * 0.4 + i) * r * 0.7, 0.0088));
      k.add(tube(pts, 0.0014, 3), '#e9f7fc');
    }
  } else {
    river(k, [at(0.45, 0.595, 0.0085), at(0.5, 0.7, 0.0085), at(0.46, 0.95, 0.0085)], 0.075, C.river, 1.2, '#a89c84', 'tail');
    lake(k, shore, '#2fa3cf', '#d6c79c');
  }
  jetty(k, (x, z) => insideOutline(shore, x, z), at(-0.14, 0.34, 0.03), at(0.2, 0.36, 0.03), 0.17, { width: 0.055, floor: TOP - 0.03 });

  // --- The cabin, its woodpile, the drive and the path to the jetty
  const chimney = logHouse(k, -0.36, TOP, 0.08, { w: 0.24, d: 0.15, h: 0.1, ry: 0.22, snow, roof: snow ? undefined : '#4f6a5a' });
  smoke(k, chimney, { count: 6, height: 0.26, size: 0.018 });
  logHouse(k, -0.72, TOP, 0.12, { w: 0.13, d: 0.1, h: 0.075, ry: 0.5, snow, roof: '#8a4a34', porch: false });
  woodpile(k, -0.17, TOP, 0.06, 0.25, snow);
  const drive = [at(-0.52, 0.27, 0.005), at(-0.6, 0.45, 0.005), at(-0.5, 0.66, 0.005), at(-0.42, 0.95, 0.005)];
  const dirt = snow ? '#cfd8e2' : '#c2a878';
  path(k, drive, 0.075, dirt, { reach: 0.1 });
  const walk = [at(-0.33, 0.2, 0.0065), at(-0.28, 0.29, 0.0065), at(-0.15, 0.335, 0.0065)];
  path(k, walk, 0.04, dirt, { fit: false });
  path(k, [at(-0.33, 0.21, 0.006), at(-0.42, 0.26, 0.006), at(-0.53, 0.28, 0.006)], 0.045, dirt, { fit: false });
  k.group(xf(-0.585, TOP + 0.007, 0.42, 1.25, [0, 1.25, 0]), () => {
    car(k, '#d2483a', { kind: 'van' });
    if (snow) k.add(block(0.066, 0.008, 0.033, 0.003), '#f8fbff', xf(-0.005, 0.052, 0));
    else for (const s of [-1, 1]) k.add(bead(), s < 0 ? '#3cc0c9' : '#ffd23f', xf(0, 0.055, s * 0.009, [0.042, 0.003, 0.006]));
  });
  railFence(k, [at(-0.68, 0.36), at(-0.69, 0.5), at(-0.6, 0.68), at(-0.53, 0.76)], snow);
  for (const [x, z] of [[-0.47, 0.34], [-0.42, 0.62], [-0.2, 0.3]]) lamp(k, x, TOP, z, 0.085);

  // --- Fire circle by the water
  const fx = -0.2, fz = 0.5;
  for (let i = 0; i < 9; i++) k.add(rockGeo(), '#a49c92', xf(fx + Math.cos(i * 0.7) * 0.034, TOP + 0.006, fz + Math.sin(i * 0.7) * 0.034, 0.011));
  k.group(xf(fx, TOP + 0.004, fz, 0.62), () => flames(k, 0, 0, 0));
  [0.4, 1.5, 2.6, 3.9, 5.3].forEach((a, i) => {
    const x = fx + Math.cos(a) * 0.092, z = fz + Math.sin(a) * 0.082;
    k.group(xf(x, TOP, z, 0.62, [0, Math.PI * 1.5 - a, 0]), () => adirondack(k, ['#e2654a', '#f0b44c', '#3c8fae'][i % 3], snow));
    if (i !== 2) crowd(k, TOP + 0.008, [[x, z, Math.PI - a, ['#2b78c4', '#e2345f', '#f0b02c', '#4fa83a', '#8a4fc0'][i]]], 1.15);
  });

  if (snow) {
    // Skaters on the ice, two on the slopes, a snowman.
    ([[0.3, 0.33, 0.17, 0.09, 1, '#e2345f'], [0.4, 0.38, 0.12, 0.1, -1, '#2b78c4'], [0.24, 0.38, 0.09, 0.07, 1, '#ffd23f'], [0.42, 0.35, 0.19, 0.12, 1, '#3cc9b7']] as const).forEach(([cx, cz, rx, rz, dir, jacket], i) => {
      const m = Kit.model((n) => n.group(xf(0, 0.002, 0, 1.25, [0, 0, -0.12]), () => person(n, { jacket, hat: ['#ffffff', '#e2345f'][i % 2] })));
      mover(k, m, Array.from({ length: 17 }, (_, j) => at(cx + Math.cos((j * dir * Math.PI) / 8) * rx, cz + Math.sin((j * dir * Math.PI) / 8) * rz, 0.008)), { speed: 0.09 + i * 0.015 });
    });
    for (const [x0, jacket, off] of [[0.3, '#f05a3c', 0], [0.2, '#2b78c4', 1]] as const) {
      const skier = Kit.model((n) => n.group(xf(0, 0.003, 0, 1.2), () => {
        person(n, { jacket, hat: '#26324a' });
        for (const s of [-1, 1]) n.add(box(), '#ffd23f', xf(0.004, 0.001, s * 0.005, [0.042, 0.0015, 0.004]));
      }));
      mover(k, skier, Array.from({ length: 22 }, (_, j) => { const t = j / 21; return up(x0 + Math.sin(t * 15 + off) * 0.045 * (0.4 + t), -0.44 + t * 0.44, 0.012); }), { speed: 0.1, pingPong: false });
    }
    kenney(k, 'holiday/snowman-hat.glb', -0.12, TOP, 0.66, 0.1, 0.3, { footprint: false });
    kenney(k, 'holiday/sled.glb', -0.02, TOP, 0.7, 0.028, 0.8, { footprint: false });
    for (let i = 0; i < 26; i++) k.add(bead(), ['#ffcf6a', '#ff7a6a', '#7fe0ff', '#9be27a'][i % 4], xf(-0.1 + Math.sin(i * 2.4) * (0.035 - i * 0.0012), TOP + 0.035 + i * 0.0058, 0.2 + Math.cos(i * 2.4) * (0.035 - i * 0.0012), 0.0052), 'glass');
    fir(k, -0.1, TOP, 0.2, 0.2, 3, true);
  } else {
    const canoe = Kit.model((m) => {
      m.add(bead(), '#d8432c', xf(0, 0.007, 0, [0.062, 0.012, 0.0145]));
      m.add(bead(), '#7a3a26', xf(0, 0.0125, 0, [0.05, 0.007, 0.01]));
      for (const x of [-0.022, 0.02]) m.group(xf(x, 0.002, 0, 1.1), () => person(m, { jacket: x < 0 ? '#ffd23f' : '#2b78c4', hat: '#d8b25a' }));
      m.add(cyl(1, 1, 4), '#e8c890', xf(0.03, 0.024, 0.014, [0.0014, 0.05, 0.0014], [0.7, 0, 0.3]));
    });
    mover(k, canoe, Array.from({ length: 13 }, (_, j) => at(0.42 + Math.cos((j * Math.PI) / 6) * 0.17, 0.36 + Math.sin((j * Math.PI) / 6) * 0.1, 0.01)), { speed: 0.035 });
    kenney(k, 'nature/canoe.glb', 0.02, TOP, 0.57, 0.024, 1.0, { footprint: false });
    // A tent under the trees.
    k.footprint('structure', () => tent(k, -0.02, 0.74, 0.35, '#f08a3c'));
    crowd(k, TOP, [[0.1, 0.72, 2.6, '#3cc9b7'], [0.13, 0.735, -0.4, '#e2345f']], 1.2);
    // Willow and grasses along the water.
    for (let i = 0; i < 30; i++) {
      const p = shore[(i * 13) % shore.length];
      const q = { x: 0.32 + (p.x - 0.32) * 1.1, z: 0.36 + (p.y - 0.36) * 1.1 };
      if (q.x < -0.02 && Math.abs(q.z - 0.35) < 0.1) continue;
      if (Math.abs(q.x - 0.44) < 0.08 && q.z > 0.45) continue;
      for (let s = -1; s <= 1; s++) k.add(cone(3), s ? '#8fae4a' : '#b9b05a', xf(q.x + s * 0.007, TOP, q.z, [0.0035, 0.024 + hash(i, s + 2) * 0.014, 0.0035], [0, 0, -s * 0.2]));
    }
  }

  // --- The trail up the big peak: switchbacks, hikers before dawn, goats
  const trail: Vector3[] = [at(-0.12, 0.01, 0.006)];
  for (let i = 0; i <= 8; i++) trail.push(up((i % 2 ? 0.07 : -0.05) + i * 0.006, -0.1 - i * 0.045, 0.008));
  if (!snow) {
    k.add(tube(dense(trail, up), 0.0045, 4), '#d8bf90');
    [0.12, 0.25, 0.33, 0.48, 0.6, 0.72, 0.85].forEach((t, i) => {
      const j = t * (trail.length - 1), a = trail[Math.floor(j)], b = trail[Math.floor(j) + 1], p = a.clone().lerp(b, j % 1), q = up(p.x, p.z, 0.004);
      k.group(xf(q.x, q.y, q.z, 1, [0, b.x > a.x ? 0.5 : 2.6, 0]), () => {
        person(k, { jacket: ['#e2345f', '#ffd23f', '#2b78c4', '#f05a3c'][i % 4], pack: 'pack', pole: true });
        k.add(bead(), '#fff3c0', xf(0.0068, 0.046, 0, 0.0038), 'glass');
      });
    });
  }
  for (const [x, z, ry] of [[0.24, -0.36, 0.3], [0.29, -0.33, 2.5], [0.34, -0.38, 1], [-0.2, -0.4, 0.4], [-0.27, -0.36, 2.8], [0.56, -0.38, 0.6]]) {
    const p = up(x, z, -0.003);
    k.group(xf(p.x, p.y, p.z, 1.05, [0, ry, 0]), () => goat(k));
  }
  for (const [x, z, ry] of [[0.76, 0.2, 2.6], [0.8, 0.27, 2.2]]) k.group(xf(x, TOP, z, 1.1, [0, ry, 0]), () => deer(k, x > 0.78));

  // --- Woods
  const clear = [awayFrom(drive, 0.075), awayFrom(walk, 0.06), outside(grow(shore, 1.12), 0.0), awayFrom(trail, 0.035)];
  const keep = (x: number, z: number) => clear.every((f) => f(x, z)) && Math.hypot(x - fx, z - fz) > 0.15 && !(x > 0.34 && x < 0.6 && z > 0.5) && Math.hypot(x + 0.36, z - 0.24) > 0.13 && Math.hypot(x - 0.78, z - 0.23) > 0.07;
  scatter(k, 420, [-0.92, 0.92, -0.4, 0.88], (x, z, i) => {
    const h = height(x, z);
    if (h > 0.26 || (snow && Math.abs(x - 0.25) < 0.08 && z < 0.02)) return;
    if (!snow && z > 0.05 && i % 4 === 0) leafy(k, x, TOP + Math.max(0, h) - 0.004, z, 0.13, i, ['#e8c23c', '#d8cf4a', '#a9c24a']);
    else fir(k, x, TOP + Math.max(0, h) - 0.006, z, 0.12 + hash(i, 8) * 0.09, i, snow);
  }, { seed: 7, gap: 0.062, clear: 0.02, coast: 0.06, clump: 0.36, keep });
}

function puck(k: Kit, snow: boolean) {
  if (snow) kitPuck(k, { top: C.snow, side: '#c9a06a', sideDark: '#9a7450' });
  else kitPuck(k, { top: '#8cc152', side: C.dirt, sideDark: C.dirtDark });
}

/** An outline grown about its own middle. */
export function grow(o: Vector2[], s: number): Vector2[] {
  const c = o.reduce((a, p) => a.add(p), new Vector2()).divideScalar(o.length);
  return o.map((p) => p.clone().sub(c).multiplyScalar(s).add(c));
}

/** Still water with a beach round it. */
export function lake(k: Kit, outline: Vector2[], paint: Paint, beach: Paint, rim = 1.09, y = TOP) {
  k.add(slab(grow(outline, rim), y - 0.02, y + 0.0065, 0.005), beach);
  k.add(waterSurface(outline, y + 0.0095), paint, undefined, 'water');
}

/** A line through `pts` that hugs the hillside. */
export function dense(pts: Vector3[], up: (x: number, z: number, dy?: number) => Vector3): Vector3[] {
  const out: Vector3[] = [];
  for (let i = 0; i < pts.length - 1; i++) for (let j = 0; j < 8; j++) {
    const p = pts[i].clone().lerp(pts[i + 1], j / 8);
    out.push(up(p.x, p.z, 0.004));
  }
  return out;
}

export interface LogHouseOptions { w?: number; d?: number; h?: number; ry?: number; snow?: boolean; roof?: Paint; porch?: boolean; log?: string }

/** A log cabin facing +z before `ry`: stacked logs, stone chimney, porch. Returns the chimney top. */
export function logHouse(k: Kit, x: number, y: number, z: number, o: LogHouseOptions = {}): Vector3 {
  const w = o.w ?? 0.2, d = o.d ?? 0.14, h = o.h ?? 0.09, ry = o.ry ?? 0, porch = o.porch ?? true;
  const log = o.log ?? '#b0713e', roof = o.roof ?? '#6b4a38';
  const rise = d * 0.42, a = Math.atan2(rise, d / 2), cx = w * 0.3, cTop = h + rise + 0.035;
  k.footprint('structure', () => k.group(xf(x, y, z, 1, [0, ry, 0]), () => {
    k.textured(TEX.rock, () => k.add(block(w + 0.012, 0.018, d + 0.012, 0.002), '#9a938a', xf(0, 0.007, 0)));
    k.add(box(), new Color(log).multiplyScalar(0.6), xf(0, h / 2, 0, [w - 0.004, h, d - 0.004]));
    const rows = Math.round(h / 0.0135), r = h / rows / 2;
    for (let i = 0; i < rows; i++) {
      const ly = (i + 0.5) * 2 * r + 0.008, c = new Color(log).multiplyScalar(0.92 + hash(i, w * 9) * 0.18);
      for (const s of [-1, 1]) {
        k.add(cyl(1, 1, 6), c, xf(0, ly, (s * d) / 2, [r, w + 0.022, r], [0, 0, Math.PI / 2]));
        k.add(cyl(1, 1, 6), c, xf((s * w) / 2, ly + r * 0.6, 0, [r, d + 0.022, r], [Math.PI / 2, 0, 0]));
      }
    }
    k.add(prism(), new Color(log).multiplyScalar(0.95), xf(0, h, 0, [d, rise, w], [0, Math.PI / 2, 0]));
    const f = d / 2 + 0.007;
    const pane = (px: number, py: number, pw: number, ph: number, m = xf(0, 0, f)) => k.group(m, () => {
      k.add(box(), '#f3e6c8', xf(px, py, 0, [pw + 0.008, ph + 0.008, 0.005]));
      k.add(box(), C.windowBlue, xf(px, py, 0.001, [pw, ph, 0.006]), 'glass');
      k.add(box(), '#f3e6c8', xf(px, py, 0.0025, [0.0025, ph, 0.005]));
      k.add(box(), '#f3e6c8', xf(px, py, 0.0025, [pw, 0.0025, 0.005]));
    });
    pane(-w * 0.32, h * 0.56, 0.036, 0.034);
    pane(w * 0.3, h * 0.56, 0.036, 0.034);
    k.add(box(), '#f3e6c8', xf(0, h * 0.36, f, [0.035, h * 0.68, 0.005]));
    k.add(box(), '#3f6f5a', xf(0, h * 0.35, f + 0.001, [0.028, h * 0.64, 0.006]));
    for (const s of [-1, 1]) {
      pane(0, h * 0.56, 0.034, 0.034, xf(s * (w / 2 + 0.007), 0, 0, 1, [0, (s * Math.PI) / 2, 0]));
      pane(0, h + rise * 0.36, 0.02, 0.02, xf(s * (w / 2 + 0.001), 0, 0, 1, [0, (s * Math.PI) / 2, 0]));
      const l = (d / 2 + 0.022) / Math.cos(a);
      const on = (dy: number) => xf(0, h + rise / 2 - 0.011 * Math.tan(a) + dy, s * (d / 4 + 0.011), 1, [s * a, 0, 0]);
      k.add(block(w + 0.044, 0.008, l, 0.002), roof, on(0.005));
      if (o.snow) k.add(block(w + 0.038, 0.015, l * 0.95, 0.006), '#f8fbff', on(0.0145));
      else for (let q = 0; q < 5; q++) k.add(box(), new Color(roof).multiplyScalar(0.8), on(0.0095).multiply(xf(0, 0, l * (q / 5 - 0.38), [w + 0.045, 0.002, 0.003])));
    }
    // A dormer in the front slope, so there's a lit window over the porch.
    for (const dx of w > 0.17 ? [-w * 0.27, w * 0.02] : []) k.group(xf(dx, h + rise * 0.3, d * 0.27), () => {
      k.add(box(), log, xf(0, 0.012, 0.004, [0.036, 0.036, 0.05]));
      k.add(box(), '#f3e6c8', xf(0, 0.014, 0.0295, [0.028, 0.026, 0.003]));
      k.add(box(), C.windowBlue, xf(0, 0.014, 0.031, [0.022, 0.02, 0.003]), 'glass');
      k.add(prism(), o.snow ? '#f8fbff' : roof, xf(0, 0.029, 0.003, [0.05, 0.02, 0.064]));
    });
    k.textured(TEX.rock, () => k.add(block(0.03, cTop, 0.03, 0.002), '#a39a8e', xf(cx, cTop / 2, -d * 0.12)));
    k.add(box(), o.snow ? '#f8fbff' : '#7d756b', xf(cx, cTop + 0.003, -d * 0.12, [0.037, 0.007, 0.037]));
    if (!porch) return;
    k.add(block(w * 0.94, 0.012, 0.055, 0.002), '#c08a55', xf(0, 0.008, f + 0.026));
    for (let i = 0; i < 4; i++) k.add(cyl(1, 1, 6), '#8a5a34', xf(-w * 0.43 + (i * w * 0.86) / 3, h * 0.44, f + 0.047, [0.0038, h * 0.86, 0.0038]));
    k.add(block(w * 0.98, 0.007, 0.07, 0.002), roof, xf(0, h * 0.93, f + 0.026, 1, [0.24, 0, 0]));
    if (o.snow) k.add(block(w * 0.96, 0.011, 0.066, 0.004), '#f8fbff', xf(0, h * 0.93 + 0.008, f + 0.027, 1, [0.24, 0, 0]));
    for (const s of [-1, 1]) k.add(box(), '#8a5a34', xf(s * w * 0.29, h * 0.3, f + 0.047, [w * 0.26, 0.004, 0.004]));
  }));
  const p = new Vector3(cx, cTop, -d * 0.12).applyAxisAngle(new Vector3(0, 1, 0), ry);
  return new Vector3(x + p.x, y + p.y, z + p.z);
}

export function woodpile(k: Kit, x: number, y: number, z: number, ry: number, snow = false) {
  k.group(xf(x, y, z, 1, [0, ry, 0]), () => {
    for (let r = 0; r < 3; r++) for (let i = 0; i < 6 - r; i++) k.add(cyl(1, 1, 7), ['#d3a06a', '#c08a55', '#b57f4c'][(i + r) % 3], xf((i - (5 - r) / 2) * 0.0145, 0.0072 + r * 0.0125, 0, [0.0072, 0.036, 0.0072], [Math.PI / 2, 0, 0]));
    if (snow) k.add(block(0.05, 0.008, 0.036, 0.003), '#f8fbff', xf(0, 0.044, 0));
  });
}

export function railFence(k: Kit, pts: Vector3[], snow = false) {
  for (let i = 0; i < pts.length - 1; i++) {
    const a = pts[i], b = pts[i + 1], len = a.distanceTo(b), ry = -Math.atan2(b.z - a.z, b.x - a.x), m = a.clone().lerp(b, 0.5);
    for (const h of [0.013, 0.025]) k.add(box(), '#a87b4e', xf(m.x, m.y + h, m.z, [len, 0.004, 0.004], [0, ry, 0]));
    if (snow) k.add(box(), '#f8fbff', xf(m.x, m.y + 0.028, m.z, [len, 0.003, 0.0055], [0, ry, 0]));
    const n = Math.max(1, Math.round(len / 0.055));
    for (let j = 0; j <= n; j++) { const p = a.clone().lerp(b, j / n); k.add(box(), '#8a6240', xf(p.x, p.y + 0.017, p.z, [0.006, 0.036, 0.006], [0, ry, 0])); }
  }
}

export function tent(k: Kit, x: number, z: number, ry: number, paint: Paint) {
  k.group(xf(x, TOP, z, 1, [0, ry, 0]), () => {
    k.add(prism(), paint, xf(0, 0, 0, [0.09, 0.062, 0.1]));
    k.add(prism(), '#5a3a2a', xf(0, 0.001, 0.0485, [0.036, 0.05, 0.005]), 'glass');
    k.add(box(), '#fff3d8', xf(0, 0.063, 0, [0.004, 0.003, 0.104]));
  });
}

/** A mountain goat, facing +x. */
export function goat(k: Kit) {
  for (const x of [-0.009, 0.01]) for (const z of [-0.004, 0.004]) k.add(cyl(1, 1, 4), '#efeae0', xf(x, 0.008, z, [0.002, 0.016, 0.002]));
  k.add(bead(), '#fffdf6', xf(0, 0.021, 0, [0.0165, 0.0105, 0.0085]));
  k.add(bead(), '#fffdf6', xf(0.008, 0.026, 0, [0.009, 0.009, 0.0075]));
  k.add(bead(), '#f4efe4', xf(0.019, 0.032, 0, [0.0075, 0.0055, 0.0045]));
  k.add(cone(4), '#e8e2d4', xf(0.022, 0.0225, 0, [0.0025, 0.007, 0.002]));
  for (const s of [-1, 1]) k.add(cone(4), '#3a3432', xf(0.0165, 0.035, s * 0.0025, [0.0012, 0.01, 0.0012], [0, 0, 0.35]));
}

/** A deer (antlers if asked), facing +x. */
export function deer(k: Kit, antlers = false, coat: Paint = '#b98350') {
  for (const x of [-0.013, 0.013]) for (const z of [-0.0045, 0.0045]) k.add(cyl(1, 1, 4), '#8f6238', xf(x, 0.013, z, [0.0018, 0.026, 0.0018]));
  k.add(bead(), coat, xf(0, 0.031, 0, [0.0205, 0.0095, 0.0085]));
  k.add(bead(), '#fff6e6', xf(-0.02, 0.033, 0, 0.0042));
  k.add(cyl(0.7, 1, 5), coat, xf(0.019, 0.041, 0, [0.0042, 0.021, 0.0042], [0, 0, -0.5]));
  k.add(bead(), coat, xf(0.027, 0.052, 0, [0.0085, 0.005, 0.0045]));
  if (antlers) for (const s of [-1, 1]) for (const l of [-0.5, 0.35]) k.add(cyl(0.5, 1, 4), '#e8d8b8', xf(0.0235 + l * 0.005, 0.064, s * 0.006, [0.0012, 0.02, 0.0012], [s * 0.5, 0, -l]));
}

export function adirondack(k: Kit, paint: Paint, snow = false) {
  k.add(block(0.06, 0.01, 0.06, 0.003), paint, xf(0, 0.028, 0));
  k.add(block(0.06, 0.07, 0.01, 0.003), paint, xf(0, 0.062, -0.03, 1, [-0.3, 0, 0]));
  for (const s of [-1, 1]) k.add(box(), paint, xf(s * 0.032, 0.022, 0, [0.008, 0.044, 0.056]));
  if (snow) k.add(box(), '#f8fbff', xf(0, 0.1, -0.041, [0.06, 0.007, 0.012]));
}
