import { BufferAttribute, BufferGeometry, Group, Mesh, Vector2, Vector3 } from 'three';
import {
  C,
  Kit,
  TEX,
  TOP,
  along,
  block,
  box,
  cone,
  cyl,
  hash,
  kenney,
  lobe,
  massif,
  pond,
  prayerFlags,
  puck,
  puffMaterial,
  pullInside,
  ribbon,
  river,
  rockGeo,
  scaleOutline,
  shuttle,
  slab,
  smoke,
  sphere,
  steamMaterial,
  xf,
  person,
  v,
} from '../kit';

/**
 * The Manaslu Circuit: the massif with its glacier and lake at the back, the
 * Budhi Gandaki running out to sea under a suspension bridge, rice terraces
 * and teahouses on one bank, a stupa on the other, and two trekkers walking up.
 */
export function nepal(k: Kit) {
  puck(k);
  const at = (x: number, z: number, y = 0) => v(x, TOP + y, z);
  // --- Massif: a heightfield raised from ridgelines [x, z, height]
  const ridges: [number, number, number][][] = [
    [
      [-0.86, -0.3, 0.2],
      [-0.7, -0.4, 0.48],
      [-0.58, -0.46, 0.76],
      [-0.43, -0.5, 0.6],
      [-0.29, -0.51, 0.86],
      [-0.17, -0.52, 1.24],
      [-0.09, -0.54, 1.02],
      [-0.01, -0.54, 1.12],
      [0.12, -0.54, 0.74],
      [0.28, -0.52, 0.44],
      [0.4, -0.49, 0.58],
      [0.53, -0.45, 0.82],
      [0.68, -0.38, 0.46],
      [0.85, -0.26, 0.18],
    ],
    [
      [-0.17, -0.52, 1.24],
      [-0.24, -0.38, 0.78],
      [-0.33, -0.27, 0.46],
      [-0.36, -0.13, 0.2],
    ],
    [
      [-0.01, -0.54, 1.12],
      [0.1, -0.4, 0.68],
      [0.22, -0.3, 0.42],
      [0.31, -0.17, 0.2],
    ],
    [
      [-0.09, -0.54, 1.02],
      [-0.08, -0.45, 0.8],
      [-0.06, -0.4, 0.62],
    ],
    [
      [-0.58, -0.46, 0.76],
      [-0.64, -0.3, 0.44],
      [-0.72, -0.14, 0.2],
    ],
    [
      [-0.58, -0.46, 0.76],
      [-0.52, -0.3, 0.4],
      [-0.54, -0.14, 0.17],
    ],
    [
      [0.53, -0.45, 0.82],
      [0.5, -0.3, 0.44],
      [0.5, -0.14, 0.18],
    ],
    [
      [0.53, -0.45, 0.82],
      [0.66, -0.27, 0.38],
      [0.74, -0.12, 0.18],
    ],
    [
      [-0.17, -0.52, 1.24],
      [-0.18, -0.72, 0.4],
      [-0.16, -0.86, 0.1],
    ],
    [
      [0.53, -0.45, 0.82],
      [0.52, -0.68, 0.24],
    ],
    [
      [-0.58, -0.46, 0.76],
      [-0.54, -0.68, 0.24],
    ],
  ];
  const glacier: [number, number, number, number][] = [
    [-0.15, -0.42, 0.72, 0.05],
    [-0.09, -0.33, 0.5, 0.07],
    [-0.01, -0.25, 0.33, 0.08],
    [0.0, -0.16, 0.19, 0.085],
    [0.05, -0.07, 0.07, 0.1],
  ];
  const height = massif(k, { ridges, ice: glacier, bounds: [-0.95, 0.94, -0.93, 0.096], snow: 0.4, grass: 0.2 });

  // --- Glacial lake and the Budhi Gandaki
  const blob = (cx: number, cz: number, rx: number, rz: number, s: number, n = 40) => lobe(k, cx, cz, rx, rz, s, n);
  river(
    k,
    [at(0.05, 0.13, 0.006), at(0.03, 0.25, 0.006), at(0.09, 0.4, 0.006), at(0.03, 0.58, 0.006), at(0.1, 0.74, 0.006), at(0.08, 0.95, 0.006)],
    0.085,
    '#4fc4dc',
    1.3,
    '#b9b0a4',
    'tail',
  );
  pond(k, blob(0.05, 0.075, 0.18, 0.09, 1), TOP + 0.002, '#2fc0cf', { paint: '#b9b0a4', width: 0.13 });
  for (const [x, z, s] of [
    [-0.04, 0.07, 0.02],
    [0.12, 0.05, 0.026],
    [0.04, 0.04, 0.016],
  ])
    k.add(rockGeo(), C.ice, xf(x, TOP + 0.012, z, [s, s * 0.6, s * 0.8], [0, x * 30, 0.2]));
  for (const [x, z, s] of [
    [-0.06, 0.3, 0.026],
    [0.13, 0.27, 0.02],
    [0.17, 0.52, 0.024],
    [-0.05, 0.55, 0.02],
    [0.0, 0.7, 0.026],
    [0.17, 0.72, 0.022],
    [-0.16, 0.13, 0.03],
    [0.26, 0.13, 0.028],
  ])
    k.textured(TEX.rock, () => k.add(rockGeo(), x > 0.1 ? '#a39c98' : '#8f8a8c', xf(x, TOP + s * 0.3, z, [s, s * 0.75, s * 0.9], [0, x * 40, 0])));

  // --- Rice terraces, stone-edged, green to harvest gold
  const T = 0.045,
    tiers: [number, number, number, number, string][] = [
      [-0.53, 0.35, 0.345, 0.31, '#79bf3f'],
      [-0.55, 0.32, 0.285, 0.245, '#a9c93f'],
      [-0.57, 0.29, 0.225, 0.185, '#e0c04a'],
      [-0.59, 0.265, 0.16, 0.125, '#8ccb48'],
    ];
  tiers.forEach(([x, z, rx, rz, c], i) => {
    const o = blob(x, z, rx, rz, 2 + i * 0.35, 48);
    k.textured(TEX.rock, () => k.add(slab(scaleOutline(o, 1), TOP + T * i - 0.01, TOP + T * (i + 1) - 0.012, 0.004), '#9a8c78'));
    k.textured(TEX.plain, () => k.add(slab(scaleOutline(o, 1.005), TOP + T * (i + 1) - 0.014, TOP + T * (i + 1), 0.004), c));
  });
  // rows of rice following each terrace edge
  tiers.slice(0, 3).forEach(([x, z, rx, rz], i) => {
    for (const n of [0.93, 0.86]) {
      blob(x, z, rx * n, rz * n, 2 + i * 0.35, 52).forEach((p) => {
        if (p.y < z - 0.02 || (i === 0 && p.x > -0.27)) return;
        k.add(cone(5), ['#5aa334', '#8fb436', '#cfa734'][i], xf(p.x, TOP + T * (i + 1) - 0.002, p.y, [0.008, 0.022, 0.008]));
      });
    }
  });

  // --- Teahouses: stone, timber windows, blue tin roofs
  const house = (x: number, z: number, y: number, ry: number, wd = 0.13, two = true) => {
    const h = two ? 0.115 : 0.07,
      d = 0.085;
    k.group(xf(x, TOP + y, z, 1, [0, ry, 0]), () => {
      k.textured(TEX.rock, () => k.add(block(wd, h, d, 0.005), '#cfc4b2', xf(0, h / 2, 0)));
      k.add(block(wd + 0.006, 0.008, d + 0.006, 0.002), '#8a5530', xf(0, two ? 0.058 : 0.004, 0));
      for (const fy of two ? [0.03, 0.086] : [0.036])
        for (const fx of [-0.33, 0, 0.33]) {
          if (fx === 0 && fy < 0.05) {
            k.add(block(0.024, 0.046, 0.008, 0.002), '#a83a2a', xf(0, 0.024, d / 2 + 0.001));
            continue;
          }
          k.add(block(0.026, 0.03, 0.007, 0.002), '#7a4626', xf(fx * wd, fy, d / 2 + 0.001));
          k.add(block(0.017, 0.02, 0.009, 0.001), C.windowBlue, xf(fx * wd, fy, d / 2 + 0.002), 'glass');
        }
      if (two) {
        k.add(block(wd, 0.005, 0.03, 0.001), '#8a5530', xf(0, 0.06, d / 2 + 0.014));
        for (let i = 0; i < 7; i++) k.add(box(), '#a86d3d', xf(-wd / 2 + 0.004 + (i * (wd - 0.008)) / 6, 0.069, d / 2 + 0.027, [0.003, 0.018, 0.003]));
        k.add(box(), '#a86d3d', xf(0, 0.079, d / 2 + 0.027, [wd, 0.003, 0.004]));
      }
      const a = 0.5,
        l = (d / 2 + 0.016) / Math.cos(a);
      for (const s of [-1, 1]) {
        k.add(
          block(wd + 0.03, 0.007, l, 0.002),
          s > 0 ? '#2f86d6' : '#2a78c2',
          xf(0, h + (Math.tan(a) * d) / 4 + 0.004, s * (d / 4 + 0.004), 1, [s * a, 0, 0]),
        );
        for (let i = 0; i < 6; i++)
          k.add(
            box(),
            '#5aa5e6',
            xf(-wd / 2 - 0.005 + (i * (wd + 0.01)) / 5, h + (Math.tan(a) * d) / 4 + 0.0085, s * (d / 4 + 0.004), [0.003, 0.003, l], [s * a, 0, 0]),
          );
      }
      for (const s of [-1, 1])
        k.add(
          slab([new Vector2(-d / 2, 0), new Vector2(d / 2, 0), new Vector2(0, (-Math.tan(a) * d) / 2)], -0.003, 0.003, 0.0005),
          '#b9ad9a',
          xf(s * (wd / 2 - 0.004), h, 0, 1, [Math.PI / 2, Math.PI / 2, 0]),
        );
    });
  };
  house(-0.6, 0.23, T * 4, 0.3, 0.14);
  house(-0.4, 0.2, T * 2, -0.25, 0.11, false);
  house(-0.66, 0.47, T, 0.55, 0.12);
  smoke(k, at(-0.63, 0.2, T * 4 + 0.17), { height: 0.2, size: 0.014, count: 5 });

  // --- Stupa on a stone knoll
  const sx = 0.53,
    sz = 0.3,
    sy = 0.105;
  [
    [0.265, 0.235, 0, 0.055],
    [0.235, 0.205, 0.05, sy],
  ].forEach(([rx, rz, y0, y1], i) => {
    const o = blob(sx, sz, rx, rz, 4, 48);
    k.textured(TEX.rock, () => k.add(slab(o, TOP + y0 - 0.01, TOP + y1 - 0.01, 0.005), '#a5998a'));
    k.textured(TEX.plain, () => k.add(slab(scaleOutline(o, 1), TOP + y1 - 0.012, TOP + y1, 0.004), i ? '#d8cdb8' : '#76bb41'));
  });
  k.group(xf(sx, TOP + sy, sz, 1, [0, -0.12, 0]), () => {
    [
      [0.29, 0.022],
      [0.24, 0.044],
      [0.195, 0.064],
    ].forEach(([s, y]) => {
      k.add(block(s, 0.024, s, 0.003), '#fbf7ee', xf(0, y - 0.012, 0));
      k.add(block(s + 0.005, 0.004, s + 0.005, 0.001), '#e4b23c', xf(0, y - 0.008, 0));
      k.add(block(s + 0.004, 0.004, s + 0.004, 0.001), '#fffaf0', xf(0, y - 0.003, 0));
    });
    k.add(cyl(1, 1, 28), '#fbf7ee', xf(0, 0.071, 0, [0.092, 0.016, 0.092]));
    k.add(sphere(), '#fffdf7', xf(0, 0.078, 0, [0.088, 0.082, 0.088]));
    k.add(cyl(1, 1, 28), '#e9a92e', xf(0, 0.092, 0, [0.0885, 0.006, 0.0885]));
    k.add(block(0.056, 0.044, 0.056, 0.003), '#f0bd3e', xf(0, 0.178, 0));
    k.add(block(0.068, 0.008, 0.068, 0.002), '#c98a22', xf(0, 0.203, 0));
    for (let f = 0; f < 4; f++)
      k.group(xf(0, 0.18, 0, 1, [0, (f * Math.PI) / 2, 0]), () => {
        for (const s of [-1, 1]) {
          k.add(sphere('low'), '#ffffff', xf(s * 0.0135, 0.002, 0.0285, [0.0095, 0.0055, 0.0022]));
          k.add(sphere('low'), '#1d4f9c', xf(s * 0.0135, 0.0015, 0.0298, [0.004, 0.0045, 0.002]));
          k.add(box(), '#25304f', xf(s * 0.0135, 0.0105, 0.0288, [0.02, 0.0028, 0.002], [0, 0, -s * 0.18]));
        }
        k.add(box(), '#c4322a', xf(0, -0.008, 0.0288, [0.0035, 0.01, 0.002]));
      });
    for (let i = 0; i < 11; i++)
      k.add(cyl(0.93, 1, 16), i % 2 ? '#d99a28' : '#f6c94d', xf(0, 0.212 + i * 0.0085, 0, [0.026 - i * 0.0019, 0.0085, 0.026 - i * 0.0019]));
    k.add(cyl(0.6, 1, 16), '#e9a92e', xf(0, 0.309, 0, [0.018, 0.008, 0.018]));
    k.add(cone(10), '#f6c94d', xf(0, 0.312, 0, [0.006, 0.03, 0.006]));
    for (let i = 0; i < 4; i++) {
      const a = Math.PI / 4 + (i * Math.PI) / 2;
      k.add(sphere('low'), '#fbf7ee', xf(Math.cos(a) * 0.185, 0.02, Math.sin(a) * 0.185, [0.018, 0.02, 0.018]));
      k.add(cone(8), '#e9a92e', xf(Math.cos(a) * 0.185, 0.036, Math.sin(a) * 0.185, [0.007, 0.024, 0.007]));
    }
  });
  const top = at(sx, sz, sy + 0.315);
  for (const [x, z, y] of [
    [0.3, 0.42, 0.055],
    [0.52, 0.56, 0.055],
    [0.78, 0.42, 0.0],
    [0.79, 0.16, 0.0],
    [0.31, 0.13, 0.0],
  ]) {
    const p = at(x, z, y);
    k.add(cyl(1, 1, 6), '#6b4a32', xf(p.x, p.y + 0.03, p.z, [0.005, 0.06, 0.005]));
    prayerFlags(k, top, p.clone().setY(p.y + 0.06), { tiedA: !0, tiedB: !0, sag: 0.045, flag: 0.021 });
  }

  // --- Suspension bridge
  const A0 = at(-0.235, 0.42, 0.105),
    B0 = at(0.325, 0.36, 0.115),
    dir = B0.clone().sub(A0),
    len = Math.hypot(dir.x, dir.z),
    ry = -Math.atan2(dir.z, dir.x);
  const side = new Vector3(-dir.z, 0, dir.x).normalize().multiplyScalar(0.024);
  const deck = (t: number) =>
      A0.clone()
        .lerp(B0, t)
        .add(new Vector3(0, -Math.sin(Math.PI * t) * 0.045, 0)),
    rail = (t: number, s: number) =>
      deck(t)
        .addScaledVector(side, s)
        .add(new Vector3(0, 0.034 + 0.02 * (2 * t - 1) ** 2, 0));
  for (let i = 0; i < 34; i++) {
    const p = deck((i + 0.5) / 34);
    k.add(box(), i % 3 ? '#a8703f' : '#8f5b31', xf(p.x, p.y, p.z, [(len / 34) * 0.72, 0.005, 0.046], [0, ry, 0]));
  }
  for (const s of [-1, 1])
    for (let i = 0; i < 20; i++) {
      const a = i / 20,
        b = (i + 1) / 20;
      k.add(cyl(1, 1, 5), '#5c6168', along(rail(a, s), rail(b, s), 0.0024));
      k.add(cyl(1, 1, 4), '#8b9097', along(deck(a).addScaledVector(side, s), rail(a, s), 0.0012));
      k.add(cyl(1, 1, 4), '#5c6168', along(deck(a).addScaledVector(side, s * 0.9), deck(b).addScaledVector(side, s * 0.9), 0.002));
    }
  for (const [p, s] of [
    [A0, -1],
    [B0, 1],
  ] as const) {
    const o = dir
        .clone()
        .setY(0)
        .normalize()
        .multiplyScalar(s * 0.02),
      h = p.y - TOP;
    k.textured(TEX.rock, () => k.add(block(0.05, h + 0.012, 0.085, 0.004), '#a39786', xf(p.x + o.x, TOP + h / 2 - 0.004, p.z + o.z, 1, [0, ry, 0])));
    for (const t of [-1, 1])
      k.textured(TEX.rock, () =>
        k.add(block(0.024, 0.075, 0.018, 0.003), '#b8ac9a', xf(p.x + side.x * t * 1.35, p.y + 0.034, p.z + side.z * t * 1.35, 1, [0, ry, 0])),
      );
  }
  prayerFlags(k, rail(0, 1).add(new Vector3(0, 0.018, 0)), rail(1, 1).add(new Vector3(0, 0.018, 0)), { tiedA: !0, tiedB: !0, sag: 0.05, flag: 0.017 });

  // --- Trail
  const trail = (pts: Vector3[], wd = 0.034) => {
    k.add(ribbon(pts, wd, { samples: pts.length * 8 }), '#d9bd8c');
    [pts[0], pts[pts.length - 1]].forEach((p) => k.add(cyl(1, 1, 12), '#d9bd8c', xf(p.x, p.y - 0.002, p.z, [wd / 2, 0.004, wd / 2])));
  };
  trail([
    at(-0.2, 0.86, 0.004),
    at(-0.24, 0.76, 0.004),
    at(-0.17, 0.66, 0.004),
    at(-0.12, 0.52, 0.004),
    at(-0.135, 0.4, 0.004),
    at(-0.15, 0.22, 0.004),
    at(-0.2, 0.08, 0.004),
  ]);
  trail([at(0.27, 0.8, 0.004), at(0.24, 0.66, 0.004), at(0.21, 0.5, 0.004), at(0.24, 0.25, 0.004), at(0.29, 0.1, 0.004), at(0.34, 0.0, 0.004)], 0.03);
  for (let i = 0; i < 4; i++)
    k.textured(TEX.rock, () =>
      k.add(block(0.035, 0.026 * (i + 1), 0.05, 0.003), '#b5a996', xf(-0.165 - i * 0.022, TOP + 0.013 * (i + 1), 0.47 - i * 0.012, 1, [0, 0.2, 0])),
    );

  // --- Prayer wheels under a little roof, and a mani wall
  k.group(xf(-0.3, TOP, 0.74, 1, [0, 0.35, 0]), () => {
    k.textured(TEX.rock, () => k.add(block(0.17, 0.02, 0.04, 0.004), '#a5998a', xf(0, 0.01, 0)));
    for (const x of [-0.08, 0.08]) k.add(block(0.007, 0.07, 0.007, 0.001), '#8a3a26', xf(x, 0.053, 0));
    for (const n of [-1, 1]) k.add(block(0.2, 0.006, 0.04, 0.002), '#b03326', xf(0, 0.096, n * 0.016, 1, [n * 0.6, 0, 0]));
    k.add(block(0.205, 0.008, 0.009, 0.002), '#f0bd3e', xf(0, 0.109, 0));
    for (const n of [-1, 1]) k.add(block(0.206, 0.004, 0.005, 0.001), '#f0bd3e', xf(0, 0.0845, n * 0.033));
  });
  for (let i = 0; i < 5; i++) {
    const t = (i - 2) * 0.029;
    k.part(
      () => {
        const g = new Group(),
          m = Kit.model((b) => {
            b.add(cyl(1, 1, 10), '#d8902a', xf(0, 0, 0, [0.0105, 0.034, 0.0105]));
            b.add(cyl(1, 1, 10), '#b03326', xf(0, 0.011, 0, [0.0112, 0.005, 0.0112]));
            b.add(cyl(1, 1, 10), '#b03326', xf(0, -0.011, 0, [0.0112, 0.005, 0.0112]));
            for (let n = 0; n < 4; n++)
              b.add(box(), '#fff0b8', xf(Math.cos(n * 1.571) * 0.0106, 0, Math.sin(n * 1.571) * 0.0106, [0.003, 0.011, 0.003], [0, -n * 1.571, 0]));
          });
        g.add(m);
        return {
          object: g,
          update(s) {
            g.rotation.y = s * (0.9 + i * 0.13);
          },
        };
      },
      xf(-0.3 + Math.cos(0.35) * t, TOP + 0.05, 0.74 - Math.sin(0.35) * t),
    );
  }
  for (let i = 0; i < 9; i++)
    for (let j = 0; j < 2; j++)
      k.textured(TEX.rock, () =>
        k.add(
          block(0.024, 0.02, 0.03, 0.003),
          ['#8e98a3', '#a7aeb5', '#77828f'][(i * 2 + j) % 3],
          xf(0.36 + i * 0.024, TOP + 0.01 + j * 0.019, 0.7 + Math.sin(i * 0.5) * 0.006, 1, [0, (hash(i, j) - 0.5) * 0.3, 0]),
        ),
      );

  // --- Figures: trekker with the oversized pack, guide out front, yaks
  const walk = [at(-0.24, 0.76, 0.006), at(-0.17, 0.66, 0.006), at(-0.12, 0.52, 0.006), at(-0.135, 0.4, 0.006), at(-0.15, 0.22, 0.006), at(-0.19, 0.1, 0.006)];
  const g1 = Kit.model((b) => person(b, { jacket: '#c4322a', hat: '#c4322a', pack: 'pack', pole: true })),
    g2 = Kit.model((b) => person(b, { jacket: '#2b9c8f', hat: '#f0b02c', pack: 'big', pole: true }));
  g1.scale.setScalar(1.35);
  g2.scale.setScalar(1.35);
  const party = new Group();
  g1.position.x = 0.05;
  party.add(g1, g2);
  shuttle(k, walk, party, { from: 0.05, to: 0.9, speed: 0.022 });
  const yak = (x: number, z: number, ry: number, c: string) =>
    k.group(xf(x, TOP, z, 1.15, [0, ry, 0]), () => {
      k.add(rockGeo(), c, xf(0, 0.034, 0, [0.033, 0.02, 0.017]));
      k.add(rockGeo(), c, xf(0.014, 0.045, 0, [0.017, 0.016, 0.014]));
      k.add(block(0.056, 0.022, 0.03, 0.006), c, xf(0, 0.021, 0));
      for (const a of [-0.018, 0.018]) for (const b of [-0.009, 0.009]) k.add(box(), '#2a211d', xf(a, 0.007, b, [0.006, 0.014, 0.006]));
      k.add(block(0.018, 0.016, 0.015, 0.005), c, xf(0.04, 0.036, 0));
      k.add(block(0.006, 0.009, 0.011, 0.002), '#d9cbb8', xf(0.05, 0.032, 0));
      for (const s of [-1, 1]) {
        k.add(cone(5), '#efe6d2', xf(0.038, 0.043, s * 0.007, [0.0028, 0.02, 0.0028], [s * 0.9, 0, 0]));
      }
      k.add(block(0.022, 0.006, 0.034, 0.002), '#c4322a', xf(-0.002, 0.055, 0));
      k.add(cyl(1, 0.4, 5), c, xf(-0.034, 0.026, 0, [0.004, 0.026, 0.004], [0, 0, -0.25]));
    });
  yak(0.3, 0.06, 0.5, '#3b2f2a');
  yak(0.4, 0.02, 2.6, '#5a4334');
  yak(-0.02, 0.86, -2.7, '#2f2826');

  const petals = new BufferGeometry();
  petals.setAttribute('position', new BufferAttribute(new Float32Array([1, 0, 0, -1, 0, 0, 0, 1, 0, 0, -1, 0, 0, 0, 1, 0, 0, -1]), 3));
  petals.setIndex([2, 4, 0, 2, 0, 5, 2, 5, 1, 2, 1, 4, 3, 0, 4, 3, 5, 0, 3, 1, 5, 3, 4, 1]);
  petals.computeVertexNormals();
  // --- Trees
  const pines = ['nature/tree_pineTallA.glb', 'nature/tree_pineTallB.glb', 'nature/tree_pineDefaultA.glb', 'nature/tree_pineRoundA.glb'] as const;
  for (const [x, z, h] of [
    [-0.8, 0.06, 0.21],
    [-0.72, 0.02, 0.17],
    [-0.6, 0.04, 0.19],
    [-0.48, 0.03, 0.15],
    [-0.36, 0.03, 0.17],
    [-0.29, -0.02, 0.13],
    [0.78, 0.04, 0.2],
    [0.68, 0.05, 0.16],
    [0.58, 0.03, 0.18],
    [-0.04, 0.76, 0.13],
    [0.62, 0.68, 0.2],
    [0.7, 0.61, 0.15],
    [0.5, 0.83, 0.17],
    [-0.62, -0.02, 0.12],
    [-0.52, -0.04, 0.13],
    [-0.42, -0.03, 0.12],
    [-0.24, 0.0, 0.14],
    [0.35, -0.05, 0.13],
    [0.44, -0.03, 0.15],
    [0.53, -0.06, 0.12],
    [0.63, -0.04, 0.14],
    [-0.7, -0.06, 0.12],
    [0.72, -0.05, 0.12],
    [-0.3, -0.08, 0.1],
    [0.25, -0.02, 0.12],
    [-0.5, 0.72, 0.18],
    [-0.42, 0.78, 0.13],
  ]) {
    const p = pullInside(k.shore!, new Vector3(x, 0, z), 0.07);
    kenney(k, pines[Math.floor(hash(x, z) * 4)], p.x, TOP + Math.max(0, height(p.x, p.z)) - 0.004, p.z, h, x * 20, { footprint: !1 });
  }
  for (const [x, z, h, c] of [
    [-0.4, 0.67, 0.12, '#e2345f'],
    [0.75, 0.52, 0.13, '#f0527c'],
    [0.18, 0.86, 0.11, '#e2345f'],
  ] as [number, number, number, string][]) {
    k.add(cyl(0.7, 1, 6), '#7a4a2c', xf(x, TOP + h * 0.25, z, [0.01, h * 0.5, 0.01]));
    for (const [a, b, d, r] of [
      [0, 0.72, 0, 0.3],
      [-0.24, 0.58, 0.08, 0.24],
      [0.24, 0.6, -0.06, 0.25],
      [0.03, 0.56, 0.22, 0.22],
    ])
      k.add(sphere(), r > 0.24 ? '#4f9a3a' : '#5cab42', xf(x + a * h, TOP + b * h, z + d * h, h * r));
    for (let i = 0; i < 34; i++) {
      const a = i * 2.4,
        r = 0.5 * Math.sqrt((i + 0.5) / 34);
      k.add(petals, i % 4 ? c : '#ff8fae', xf(x + Math.cos(a) * r * h * 1.05, TOP + h * (1.03 - r * r * 2), z + Math.sin(a) * r * h * 0.95 + 0.004, h * 0.06));
    }
  }

  // --- Flags on the pass, cloud drifting round the flanks, spindrift off the summit
  prayerFlags(k, at(0.22, -0.5, height(0.22, -0.5) - 0.01), at(0.36, -0.48, height(0.36, -0.48) - 0.01), { post: 0.07, sag: 0.02, flag: 0.016 });
  const puff = (() => {
    const o = new Group();
    for (const [x, y, z0, s] of [
      [0, 0, 0, 0.06],
      [-0.07, -0.01, 0.01, 0.045],
      [0.07, -0.008, 0, 0.048],
      [0.03, 0.02, 0.01, 0.045],
      [-0.035, 0.015, -0.01, 0.042],
      [0.12, -0.015, 0, 0.03],
      [-0.115, -0.018, 0, 0.028],
    ]) {
      const m = new Mesh(sphere(), puffMaterial);
      m.position.set(x, y, z0);
      m.scale.set(s * 1.15, s * 0.62, s * 0.85);
      o.add(m);
    }
    return o;
  })();
  for (const [x, z0, y, s, ph] of [
    [-0.66, -0.16, 0.56, 0.8, 0],
    [0.7, -0.2, 0.6, 0.8, 2.2],
    [0.3, -0.7, 0.8, 1, 4],
  ])
    k.part(
      () => {
        const g = puff.clone();
        return {
          object: g,
          update(t) {
            g.position.set(Math.sin(t * 0.12 + ph) * 0.07, Math.sin(t * 0.4 + ph) * 0.008, 0);
          },
        };
      },
      xf(x, TOP + y, z0, s),
    );
  k.part(
    () => {
      const g = new Group(),
        b = Array.from({ length: 9 }, () => {
          const m = new Mesh(sphere('low'), steamMaterial);
          g.add(m);
          return m;
        });
      return {
        object: g,
        update(t) {
          b.forEach((m, i) => {
            const p = (t * 0.16 + i / 9) % 1;
            m.position.set(p * 0.24, p * 0.03 + Math.sin(p * 7 + i) * 0.006, -p * 0.02);
            const s = 0.018 * (1 - p) * (0.5 + p * 2);
            m.scale.set(s * 1.8, s * 0.6, s);
          });
        },
      };
    },
    xf(-0.16, TOP + height(-0.17, -0.52) - 0.01, -0.52),
  );
}
