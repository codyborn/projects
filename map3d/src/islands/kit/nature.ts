import { BufferAttribute, BufferGeometry, CapsuleGeometry, Color, Vector3 } from 'three';
import { TEX, along, xf, type Kit, type Paint } from './core';
import { hasKenney, kenney, type KenneyFile } from './kenney';
import { box, cone, cyl, ico, lathe, pyramid, rockGeo, seg, sphere } from './shapes';
import { C } from './colors';

/** One drooping frond: a tapered strip, wide in the middle, bending down along its length. */
const frond = (() => {
  let g: BufferGeometry | null = null;
  return () => {
    if (g) return g;
    const segs = 12;
    const pos: number[] = [];
    const point = (i: number, side: number) => {
      const t = i / segs;
      const w = 0.13 * Math.sin(Math.PI * Math.min(1, t * 1.1)) * (1 - t * 0.3);
      return [side * w, 0.14 * t - 0.6 * t * t + Math.abs(side) * w * 0.35, t];
    };
    for (let i = 0; i < segs; i++) {
      const c0 = point(i, 0);
      const c1 = point(i + 1, 0);
      for (const side of [-1, 1]) {
        const e0 = point(i, side);
        const e1 = point(i + 1, side);
        pos.push(...c0, ...e0, ...e1, ...c0, ...e1, ...c1);
      }
    }
    g = new BufferGeometry();
    g.setAttribute('position', new BufferAttribute(new Float32Array(pos), 3));
    g.computeVertexNormals();
    return g;
  };
})();

const capsule = (() => {
  let g: BufferGeometry | null = null;
  return () => (g ??= new CapsuleGeometry(1, 1, 8, seg(10)));
})();

export interface PalmOptions {
  height?: number;
  /** Direction the trunk leans toward, in radians around Y (0 = +x, π/2 = +z). */
  lean?: number;
  leanAmount?: number;
  leaf?: Paint;
}

export function palm(k: Kit, x: number, y: number, z: number, o: PalmOptions = {}) {
  return k.footprint('prop', () => {
  const h = o.height ?? 0.6;
  const leanDir = o.lean ?? k.range(0, 6.28);
  const palms: KenneyFile[] = ['nature/tree_palmTall.glb', 'nature/tree_palmBend.glb', 'nature/tree_palmDetailedTall.glb', 'nature/tree_palmDetailedShort.glb'];
  if (kenney(k, palms[Math.floor(k.rand() * palms.length)], x, y, z, h, leanDir)) return;
  const amount = o.leanAmount ?? 0.22;
  const out = new Vector3(Math.cos(leanDir), 0, Math.sin(leanDir));
  const base = new Vector3(x, y, z);
  const top = base.clone().addScaledVector(out, h * amount).add(new Vector3(0, h, 0));
  const rings = 7;
  let prev = base;
  for (let i = 1; i <= rings; i++) {
    const t = i / rings;
    // Bow the trunk: most of the lean happens near the base.
    const p = base.clone().addScaledVector(out, h * amount * Math.sqrt(t)).add(new Vector3(0, h * t, 0));
    k.add(cyl(0.85, 1, 7), i % 2 ? C.trunk : C.trunkDark, along(prev, p, 0.045 * (1 - t * 0.3)));
    prev = p;
  }
  const fronds = 8;
  const spin = k.range(0, 6.28);
  for (let i = 0; i < fronds; i++) {
    const yaw = spin + (i / fronds) * Math.PI * 2;
    const len = h * k.range(0.62, 0.78);
    k.add(frond(), i % 2 ? (o.leaf ?? C.palmLeaf) : C.foliage, xf(top.x, top.y, top.z, [len, len, len], [-0.3 - k.range(0, 0.25), yaw, 0]));
  }
  for (let i = 0; i < 3; i++) {
    const a = (i / 3) * 6.28;
    k.add(sphere('low'), C.trunkDark, xf(top.x + Math.cos(a) * 0.03, top.y - 0.03, top.z + Math.sin(a) * 0.03, 0.028));
  }
});
}

/** Stacked-cone conifer; snowy pines get white tips. */
export function pine(k: Kit, x: number, y: number, z: number, h = 0.5, snow = false, paint: Paint = C.pine) {
  return k.footprint('prop', () => {
  const pines: KenneyFile[] = snow
    ? ['holiday/tree-snow-a.glb', 'holiday/tree-snow-b.glb', 'holiday/tree-snow-c.glb']
    : [
        'nature/tree_pineDefaultA.glb',
        'nature/tree_pineDefaultB.glb',
        'nature/tree_pineTallA_detailed.glb',
        'nature/tree_pineTallB_detailed.glb',
        'nature/tree_pineRoundA.glb',
        'nature/tree_pineRoundC.glb',
        'nature/tree_cone.glb',
      ];
  // A custom colour is a recipe choice (a painted cone). Kenney pines are the default.
  if ((snow || paint === C.pine) && hasKenney(pines[0])) {
    kenney(k, pines[Math.floor(k.rand() * pines.length)], x, y, z, h, k.rand() * 6.28);
    return;
  }
  k.add(cyl(1, 1, 6), C.trunkDark, xf(x, y + h * 0.1, z, [0.028, h * 0.2, 0.028]));
  const tiers = 3;
  for (let i = 0; i < tiers; i++) {
    const t = i / tiers;
    const r = h * (0.24 - t * 0.06);
    const ty = y + h * (0.16 + t * 0.26);
    const th = h * (0.42 - t * 0.04);
    k.add(cone(8), paint, xf(x, ty, z, [r, th, r]));
    if (snow) k.add(cone(8), C.snow, xf(x, ty + th * 0.52, z, [r * 0.52, th * 0.5, r * 0.52]));
  }
});
}

/** Cherry tree: the same puffball canopy, in blossom pink. */
export function blossom(k: Kit, x: number, y: number, z: number, h = 0.4, paint: Paint = '#f6b7d0') {
  return k.footprint('prop', () => {
  k.add(cyl(0.8, 1, 7), C.trunk, xf(x, y + h * 0.22, z, [0.028, h * 0.44, 0.028]));
  const puffs: [number, number, number, number][] = [
    [0, 0.62, 0, 0.32],
    [-0.22, 0.52, 0.08, 0.24],
    [0.2, 0.54, -0.06, 0.26],
    [0.05, 0.78, 0.1, 0.2],
    [-0.08, 0.7, -0.12, 0.18],
  ];
  for (const [dx, dy, dz, s] of puffs) k.add(sphere(), paint, xf(x + dx * h, y + dy * h, z + dz * h, h * s));
  k.add(sphere(), '#fff6f8', xf(x, y + h * 0.66, z, h * 0.12));
});
}

/** Broadleaf tree: a trunk under a cluster of round canopy blobs. */
export function tree(k: Kit, x: number, y: number, z: number, h = 0.45, paint: Paint = C.foliage) {
  return k.footprint('prop', () => {
  const autumn = paint === C.red || paint === '#e8642c';
  const trees: KenneyFile[] = autumn
    ? ['nature/tree_oak_fall.glb', 'nature/tree_default_fall.glb', 'nature/tree_small_fall.glb', 'nature/tree_detailed_fall.glb', 'nature/tree_fat_fall.glb']
    : [
        'city-suburban/tree-large.glb',
        'city-suburban/tree-small.glb',
        'nature/tree_default.glb',
        'nature/tree_detailed.glb',
        'nature/tree_oak.glb',
        'nature/tree_fat.glb',
        'nature/tree_tall.glb',
      ];
  // Painted canopies that are neither summer green nor autumn stay procedural.
  if ((autumn || paint === C.foliage) && hasKenney(trees[0])) {
    kenney(k, trees[Math.floor(k.rand() * trees.length)], x, y, z, h, k.rand() * 6.28);
    return;
  }
  k.add(cyl(0.8, 1, 7), C.trunk, xf(x, y + h * 0.25, z, [0.035, h * 0.5, 0.035]));
  const r = h * 0.32;
  k.add(sphere(), paint, xf(x, y + h * 0.66, z, r));
  k.add(sphere(), paint, xf(x - r * 0.75, y + h * 0.56, z + r * 0.2, r * 0.75));
  k.add(sphere(), paint, xf(x + r * 0.7, y + h * 0.58, z - r * 0.1, r * 0.8));
  // A sunlit top in a lighter shade of the canopy.
  k.add(sphere(), new Color(paint).lerp(new Color('#ffffff'), 0.2), xf(x + r * 0.1, y + h * 0.86, z + r * 0.25, r * 0.55));
});
}

/** Tall narrow evergreen (cypress, poplar). */
export function cypress(k: Kit, x: number, y: number, z: number, h = 0.5, paint: Paint = C.foliageDark) {
  return k.footprint('prop', () => {
  k.add(cyl(1, 1, 6), C.trunkDark, xf(x, y + 0.03, z, [0.02, 0.06, 0.02]));
  k.add(sphere(), paint, xf(x, y + h * 0.55, z, [h * 0.15, h * 0.5, h * 0.15]));
});
}

export function bush(k: Kit, x: number, y: number, z: number, s = 0.08, paint: Paint = C.foliage) {
  return k.footprint('prop', () => {
  const bushes: KenneyFile[] = ['nature/plant_bush.glb', 'nature/plant_bushLarge.glb', 'nature/plant_bushDetailed.glb', 'nature/plant_bushSmall.glb'];
  if (paint === C.foliage && hasKenney(bushes[0])) {
    kenney(k, bushes[Math.floor(k.rand() * bushes.length)], x, y, z, s * 2.4, k.rand() * 6.28);
    return;
  }
  k.add(sphere(), paint, xf(x, y + s * 0.5, z, s));
  k.add(sphere(), paint, xf(x - s * 0.8, y + s * 0.35, z + s * 0.2, s * 0.72));
  k.add(sphere(), paint, xf(x + s * 0.75, y + s * 0.3, z + s * 0.1, s * 0.68));
});
}

export function rock(k: Kit, x: number, y: number, z: number, s = 0.06, paint: Paint = C.rock) {
  return k.footprint('prop', () => {
  if (paint === C.rock && hasKenney('nature/rock_largeA.glb')) {
    const rocks: KenneyFile[] = ['nature/rock_largeA.glb', 'nature/rock_largeB.glb', 'nature/rock_largeC.glb', 'nature/rock_largeD.glb', 'nature/rock_tallA.glb', 'nature/rock_tallB.glb', 'nature/rock_tallE.glb'];
    kenney(k, rocks[Math.floor(k.rand() * rocks.length)], x, y, z, s * 1.8, k.rand() * 6.28);
    return;
  }
  const m = xf(x, y + s * 0.3, z, [s, s * 0.7, s * 0.9], [k.rand(), k.rand() * 6, 0]);
  k.textured(TEX.rock, () => k.add(rockGeo(), paint, m));
});
}

/** A heap of big rounded boulders (Joshua Tree, Hyères' hill). */
export function boulders(k: Kit, x: number, y: number, z: number, s = 0.3, n = 9, paint: Paint = C.sandLight) {
  return k.footprint('prop', () => {
  for (let i = 0; i < n; i++) {
    const a = k.range(0, 6.28);
    const r = k.range(0, s * 0.7);
    const lift = (1 - r / (s * 0.7)) * s * 0.9;
    const size = s * k.range(0.25, 0.45);
    const m = xf(x + Math.cos(a) * r, y + lift + size * 0.4, z + Math.sin(a) * r * 0.7, [size, size * 0.85, size], [0, k.rand() * 6, k.range(-0.3, 0.3)]);
    k.textured(TEX.rock, () => k.add(sphere(), paint, m));
  }
});
}

/** Saguaro: a rounded column with a pair of raised arms. */
export function cactus(k: Kit, x: number, y: number, z: number, h = 0.32, paint: Paint = C.foliage) {
  return k.footprint('prop', () => {
  const cacti: KenneyFile[] = h > 0.28 ? ['nature/cactus_tall.glb', 'nature/cactus_short.glb'] : ['nature/cactus_short.glb', 'nature/cactus_tall.glb'];
  if (paint === C.foliage && kenney(k, cacti[0], x, y, z, h, x * 3)) return;
  const r = h * 0.1;
  k.add(capsule(), paint, xf(x, y + h * 0.5, z, [r, h * 0.4, r]));
  for (const side of [-1, 1]) {
    const ay = y + h * k.range(0.35, 0.5);
    const ax = x + side * r * 2.2;
    k.add(capsule(), paint, xf(x + side * r * 1.2, ay, z, [r * 0.7, r * 1.3, r * 0.7], [0, 0, Math.PI / 2]));
    k.add(capsule(), paint, xf(ax, ay + h * 0.14, z, [r * 0.7, h * 0.12, r * 0.7]));
  }
});
}

/** Joshua tree as the art draws it: a stout trunk forking into lime puffballs. */
export function joshuaTree(k: Kit, x: number, y: number, z: number, h = 0.55) {
  return k.footprint('prop', () => {
  const base = new Vector3(x, y, z);
  const fork = base.clone().add(new Vector3(0, h * 0.55, 0));
  k.add(cyl(0.8, 1, 7), C.trunk, along(base, fork, 0.05));
  const tips = 3;
  for (let i = 0; i < tips; i++) {
    const a = (i / tips) * 6.28 + k.range(0, 1);
    const tip = fork.clone().add(new Vector3(Math.cos(a) * h * 0.3, h * k.range(0.25, 0.4), Math.sin(a) * h * 0.2));
    k.add(cyl(0.7, 1, 6), C.trunk, along(fork, tip, 0.03));
    k.add(sphere(), C.grass, xf(tip.x, tip.y + 0.02, tip.z, [h * 0.14, h * 0.1, h * 0.14]));
    k.add(sphere(), C.foliage, xf(tip.x + 0.03, tip.y - 0.005, tip.z + 0.02, [h * 0.1, h * 0.07, h * 0.1]));
  }
});
}

/** Spiky rosette (agave, yucca, fern). */
export function agave(k: Kit, x: number, y: number, z: number, s = 0.12, paint: Paint = C.foliageDark) {
  return k.footprint('prop', () => {
  const n = 9;
  for (let i = 0; i < n; i++) {
    const a = (i / n) * 6.28;
    const tilt = 0.5 + (i % 3) * 0.15;
    k.add(cone(4), paint, xf(x, y, z, [s * 0.12, s, s * 0.06], [Math.sin(a) * tilt, 0, -Math.cos(a) * tilt]));
  }
});
}

export function flowers(k: Kit, cx: number, y: number, cz: number, radius: number, n = 10, colors: Paint[] = [C.pink, C.yellow, '#ffffff', '#b98cff']) {
  for (let i = 0; i < n; i++) {
    const a = k.range(0, 6.28);
    const r = Math.sqrt(k.rand()) * radius;
    k.add(ico(1), colors[i % colors.length], xf(cx + Math.cos(a) * r, y + 0.012, cz + Math.sin(a) * r, 0.016));
  }
}

/** A tall weathered rock pillar (Scotland's stacks). */
export function spire(k: Kit, x: number, y: number, z: number, h = 0.5, paint: Paint = C.redRock) {
  // One weathered column: bulges and waists up to a blunt tip, leaning a little.
  const r = h * 0.13;
  const lean = k.range(-0.08, 0.08);
  const m = xf(x, y, z, [r, h, r * 0.9], [0, k.rand() * 6, lean]);
  k.textured(TEX.rock, () => {
    k.add(lathe(SPIRE_PROFILE, 9), paint, m);
    k.add(sphere(), C.redRockDark, xf(x, y + h * 0.04, z, [r * 1.25, h * 0.08, r * 1.15]));
  });
}

/** Radius (fraction of the base) and height (fraction of total) for spires. */
const SPIRE_PROFILE: [number, number][] = [
  [1, 0], [0.92, 0.18], [1.0, 0.32], [0.72, 0.5], [0.8, 0.62], [0.55, 0.78], [0.42, 0.9], [0.22, 0.98], [0, 1],
];

/** Faceted ice chunk; bake into a model for drifting icebergs. */
export function iceberg(k: Kit, s = 0.1) {
  k.add(ico(0), C.snow, xf(0, s * 0.25, 0, [s, s * 0.7, s * 0.8], [0, k.rand() * 6, 0]));
  k.add(ico(0), C.ice, xf(s * 0.3, s * 0.15, s * 0.2, [s * 0.6, s * 0.5, s * 0.5], [0.3, k.rand() * 6, 0]));
}

/**
 * A short tongue of overlapping ice on a slope. Pieces stay chunky and
 * close together so it reads as one fall, not a dotted line.
 */
export function icefall(k: Kit, from: Vector3, to: Vector3, n = 4) {
  const dir = to.clone().sub(from);
  const side = new Vector3().crossVectors(dir, new Vector3(0, 1, 0));
  if (side.lengthSq() < 1e-8) side.set(1, 0, 0);
  side.normalize();
  for (let i = 0; i < n; i++) {
    const t = (i + 0.5) / n;
    const p = from.clone().lerp(to, t);
    const w = 0.07 + t * 0.04;
    const h = 0.06 + (1 - t) * 0.05;
    const sway = (i % 2 ? 1 : -1) * w * 0.25;
    k.add(ico(0), i % 2 ? C.snow : C.ice, xf(p.x, p.y + h * 0.25, p.z, [w, h * 0.7, w * 0.65], [0.25, i * 0.6, 0.15]));
    k.add(pyramid(), C.snow, xf(p.x + side.x * sway, p.y, p.z + side.z * sway, [w * 0.85, h, w * 0.5], [0.35, i * 0.4, 0.1]));
  }
}

/**
 * A glacier tongue: a jagged ice face along `from`→`to`, with snowfield rows
 * stepping up behind it (away from the camera) toward the mountains.
 */
export function glacier(k: Kit, from: Vector3, to: Vector3, h = 0.22, depth = 0.25) {
  const dir = to.clone().sub(from);
  const len = dir.length();
  const front = new Vector3(-dir.z, 0, dir.x).normalize();
  if (front.z < 0) front.negate();
  const mid = from.clone().lerp(to, 0.5);
  const reach = depth * 1.6;
  const tongue = glacierTongue(k.rand, len, reach, h);
  // Local frame: x runs along the face, +z points out of it toward the water.
  k.group(xf(mid.x, mid.y, mid.z, 1, [0, Math.atan2(front.x, front.z), 0]), () => {
    // The tongue narrows and climbs back toward the peaks it pours out of.
    k.add(tongue.geometry, C.snow);

    // Crevasses: broken dark-blue cracks across the ice, following its surface.
    for (const v of [0.16, 0.3, 0.44, 0.58, 0.72]) {
      const half = tongue.halfWidth(v) * 0.85;
      let u = -half + k.range(0.0, 0.04);
      while (u < half - 0.03) {
        const seg = Math.min(k.range(0.05, 0.12), half - u);
        const x = u + seg / 2;
        const y = tongue.height(x, v) + 0.003;
        const tilt = Math.atan2(tongue.height(x, v + 0.02) - tongue.height(x, v), reach * 0.02);
        k.add(box(), '#5aa6d1', xf(x, y, -v * reach, [seg, 0.006, k.range(0.008, 0.013)], [tilt, k.range(-0.15, 0.15), 0]));
        u += seg + k.range(0.02, 0.05);
      }
    }

    // The calving face: a wall of sharp-topped seracs in banded blues.
    const blues = ['#9fd9f1', '#c6ecf7', '#86cbea', '#b4e3f5', '#dff4fb'];
    const n = Math.max(6, Math.round(len / 0.045));
    for (let i = 0; i < n; i++) {
      const w = (len / n) * 1.08;
      const bh = h * k.range(0.85, 1.15);
      const dd = k.range(0.05, 0.08);
      const x = -len / 2 + (i + 0.5) * (len / n);
      const z = 0.012 - dd / 2 + k.range(-0.008, 0.01);
      const tilt = k.range(-0.06, 0.06);
      k.add(box(), blues[Math.floor(k.rand() * blues.length)], xf(x, bh / 2 - 0.02, z, [w, bh, dd], [0, 0, tilt]));
      k.add(pyramid(), k.rand() < 0.6 ? C.snow : C.ice, xf(x, bh - 0.021, z, [w * 0.95, k.range(0.025, 0.07), dd * 0.95], [0, k.range(-0.3, 0.3), tilt]));
    }
  });
}

/**
 * The glacier's ice surface in its local frame (x across, -z back), as a
 * heightfield: `width` wide at the face (v = 0), narrowing to 55% at the back
 * (v = 1, `reach` away), climbing from `h` to about 2.2·h, crowned in the
 * middle and rippled with pressure ridges. Walls drop to the ground along the
 * sides and front.
 */
function glacierTongue(rand: () => number, width: number, reach: number, h: number) {
  const phase = rand() * 6;
  const halfWidth = (v: number) => (width / 2) * (1 - 0.45 * v);
  const height = (x: number, v: number) => {
    const u = x / halfWidth(v);
    const ridges = Math.sin(v * 26 + phase + u * 0.8) * 0.008 * (0.4 + v);
    return h + h * 1.2 * Math.pow(v, 0.8) - u * u * h * 0.18 + ridges;
  };
  const NU = 24;
  const NV = 20;
  const pos: number[] = [];
  const index: number[] = [];
  const vert = (x: number, y: number, z: number) => pos.push(x, y, z) / 3 - 1;
  const quad = (a: number, b: number, c: number, d: number) => index.push(a, b, c, a, c, d);
  const grid: number[][] = [];
  for (let j = 0; j <= NV; j++) {
    const v = j / NV;
    grid.push([]);
    for (let i = 0; i <= NU; i++) {
      const x = (i / NU - 0.5) * 2 * halfWidth(v);
      grid[j].push(vert(x, height(x, v), -v * reach));
    }
  }
  for (let j = 0; j < NV; j++) for (let i = 0; i < NU; i++) quad(grid[j][i], grid[j][i + 1], grid[j + 1][i + 1], grid[j + 1][i]);
  // Skirts: the front edge and both sides, down to just below the ground.
  const skirt = (edge: number[]) => {
    for (let s = 0; s < edge.length - 1; s++) {
      const a = edge[s];
      const b = edge[s + 1];
      const a0 = vert(pos[a * 3], -0.02, pos[a * 3 + 2]);
      const b0 = vert(pos[b * 3], -0.02, pos[b * 3 + 2]);
      quad(a, a0, b0, b);
    }
  };
  skirt(grid[0]);
  skirt(grid.map((row) => row[NU]));
  skirt(grid.map((row) => row[0]).reverse());
  const geometry = new BufferGeometry();
  geometry.setAttribute('position', new BufferAttribute(new Float32Array(pos), 3));
  geometry.setIndex(index);
  geometry.computeVertexNormals();
  return { geometry, halfWidth, height };
}
