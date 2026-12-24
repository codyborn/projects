import { Kit, TOP, bead, block, box, cone, cyl, drift, fanPalm, fir, hash, hemisphere, massif, path, puck, sphere, v, xf } from '../kit';

/** Where next? An island mostly lost in cloud: a peak above it, a lighthouse, a signpost, a balloon having a look. */
export function mystery(k: Kit) {
  puck(k, { radius: 0.72 });
  const height = massif(k, {
    ridges: [[[-0.2, -0.2, 0.3], [0.02, -0.24, 0.62], [0.2, -0.16, 0.34]]],
    bounds: [-0.6, 0.6, -0.62, 0.2], slope: 1.9, foot: 0.12, snow: 0.36, grass: 0.12, rock: ['#7f8ca4', '#8e9ab0', '#727f98'],
  });
  k.footprint('structure', () => {
    for (let i = 0; i < 5; i++) k.add(cyl(0.92, 1, 14), i % 2 ? '#e2542c' : '#fffaf0', xf(0.44, TOP + 0.03 + i * 0.056, 0.14, [0.036 - i * 0.003, 0.057, 0.036 - i * 0.003]));
    k.add(cyl(1, 1, 14), '#4a5060', xf(0.44, TOP + 0.285, 0.14, [0.032, 0.008, 0.032]));
    k.add(cyl(1, 1, 10), '#ffe9a8', xf(0.44, TOP + 0.303, 0.14, [0.017, 0.028, 0.017]), 'glass');
    k.add(hemisphere(), '#e2542c', xf(0.44, TOP + 0.316, 0.14, [0.022, 0.02, 0.022]));
  });
  // A path to a signpost that points three ways at once.
  path(k, [v(0.02, TOP + 0.005, 0.64), v(0.05, TOP + 0.005, 0.5), v(-0.02, TOP + 0.005, 0.38), v(0.02, TOP + 0.005, 0.2)], 0.055, '#dcc79a');
  k.group(xf(-0.075, TOP, 0.5, 1.5), () => {
    k.add(cyl(1, 1, 6), '#8a5a36', xf(0, 0.05, 0, [0.0035, 0.1, 0.0035]));
    ([['#f0b02c', 0.09, 0.25, 1], ['#3cc0c9', 0.071, -0.2, -1], ['#e2345f', 0.052, 0.5, 1]] as const).forEach(([c, y, ry, s]) => k.group(xf(0, y, 0, 1, [0, ry, 0]), () => {
      k.add(block(0.05, 0.014, 0.005, 0.001), c, xf(s * 0.022, 0, 0.003));
      k.add(cone(3), c, xf(s * 0.047, 0, 0.003, [0.008, 0.013, 0.0025], [0, 0, (-s * Math.PI) / 2]));
    }));
  });
  for (const [x, z, h] of [[-0.32, 0.42, 0.24], [-0.42, 0.32, 0.2], [0.26, 0.46, 0.22]]) fanPalm(k, x, TOP, z, h, x * 20);
  for (let i = 0; i < 26; i++) {
    const a = 0.2 + hash(i, 1) * 2.8, r = 0.34 + hash(i, 2) * 0.24, x = Math.cos(a) * r, z = Math.sin(a) * r;
    if (Math.abs(x) < 0.12 || Math.hypot(x - 0.44, z - 0.14) < 0.08 || height(x, z) > 0.02) continue;
    fir(k, x, TOP, z, 0.09 + hash(i, 3) * 0.05, i);
  }

  // Three banks of cloud on their own slow paths, thick at the back, broken in front.
  const bank = (seed: number, n: number, w: number) => Kit.model((m) => {
    m.add(sphere('low'), '#e3eaf4', xf(0, 0.012, 0, [w * 0.92, 0.024, w * 0.42]));
    for (let i = 0; i < n; i++) {
      // Sunflower spacing over a long ellipse; tall in the middle, tufts at the rim.
      const d = Math.sqrt((i + 0.5) / n), a = i * 2.4 + seed;
      const r = w * (0.3 - d * 0.16) * (0.82 + hash(i, seed) * 0.42);
      m.add(sphere('low'), ['#ffffff', '#f8fafd', '#eef3fa'][i % 3], xf(Math.cos(a) * d * w * 0.95, r * 0.62 + (1 - d) * w * 0.1, Math.sin(a) * d * w * 0.4, [r * 1.1, r * 0.95, r]));
    }
  });
  const cloud = (model: ReturnType<typeof bank>, x: number, y: number, z: number, sway: number, speed: number, ry = 0) => k.part(() => {
    const object = model.clone();
    object.rotation.y = ry;
    return { object, update: (t) => object.position.set(x + Math.sin(t * speed + x * 5) * sway, y + Math.sin(t * speed * 1.7 + z * 9) * 0.012, z) };
  });
  cloud(bank(1, 26, 0.34), -0.14, TOP + 0.27, -0.02, 0.05, 0.22, 0.1);
  cloud(bank(5, 22, 0.28), 0.28, TOP + 0.21, -0.02, 0.05, 0.18, -0.2);
  cloud(bank(9, 20, 0.24), -0.42, TOP + 0.13, 0.17, 0.045, 0.25, 0.3);
  cloud(bank(13, 18, 0.21), 0.24, TOP + 0.09, 0.33, 0.06, 0.2, -0.12);
  cloud(bank(17, 18, 0.22), -0.32, TOP + 0.36, -0.34, 0.05, 0.15);
  cloud(bank(21, 16, 0.19), 0.36, TOP + 0.38, -0.3, 0.06, 0.17);

  // The balloon, circling the peak.
  const balloon = Kit.model((m) => {
    m.group(xf(0.52, 0, 0), () => {
      const stripes = ['#e2542c', '#fffaf0', '#f0b02c', '#3cc0c9'];
      for (let i = 0; i < 8; i++) m.add(sphere('low'), stripes[i % 4], xf(Math.cos(i * 0.785) * 0.02, 0.1, Math.sin(i * 0.785) * 0.02, [0.046, 0.066, 0.046], [0, i * 0.785, 0]));
      m.add(cyl(1, 0.5, 10), '#e2542c', xf(0, 0.04, 0, [0.03, 0.03, 0.03]));
      m.add(bead(), '#ffd98a', xf(0, 0.018, 0, 0.007), 'glass');
      for (const [a, b] of [[-1, -1], [1, -1], [-1, 1], [1, 1]]) m.add(box(), '#6b4a30', xf(a * 0.01, 0.01, b * 0.01, [0.0015, 0.034, 0.0015]));
      m.add(block(0.026, 0.02, 0.026, 0.002), '#a8703c', xf(0, -0.014, 0));
    });
  });
  drift(k, balloon, 0, TOP + 0.62, 0, 0.13);
}
