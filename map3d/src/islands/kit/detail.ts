import { BufferAttribute, BufferGeometry, Color } from 'three';
import { TEX, xf, type Kit } from './core';
import { cone, ico, rockGeo } from './shapes';
import { TOP } from './terrain';
import { kenney, type KenneyFile } from './kenney';

/**
 * Sprinkles small details (flowers, pebbles, shells) over
 * whatever ground is still exposed once a recipe has run. Everything already
 * placed is rasterized top-down into a coarse height map; a cell gets a
 * detail only if its highest surface is flat, untouched ground (not a roof, a
 * path, a canopy or water). The ground's own color picks what grows there,
 * so recipes don't have to register anything.
 */

const N = 84;
const EXTENT = 1.3;
const CELL = (EXTENT * 2) / N;

interface Grid {
  top: Float32Array;
  tex: Int8Array;
  flat: Float32Array;
  color: Float32Array;
  water: Float32Array;
}

function rasterize(geometries: readonly BufferGeometry[], grid: Grid, isWater: boolean) {
  for (const g of geometries) {
    const pos = g.attributes.position as BufferAttribute;
    const index = g.index;
    const tex = g.attributes.aTex as BufferAttribute | undefined;
    const col = g.attributes.color as BufferAttribute | undefined;
    const count = index ? index.count : pos.count;
    for (let t = 0; t < count; t += 3) {
      const ia = index ? index.getX(t) : t;
      const ib = index ? index.getX(t + 1) : t + 1;
      const ic = index ? index.getX(t + 2) : t + 2;
      const ax = pos.getX(ia), ay = pos.getY(ia), az = pos.getZ(ia);
      const bx = pos.getX(ib), by = pos.getY(ib), bz = pos.getZ(ib);
      const cx = pos.getX(ic), cy = pos.getY(ic), cz = pos.getZ(ic);
      // Face normal's vertical share; walls cover no area from above.
      const ux = bx - ax, uy = by - ay, uz = bz - az;
      const vx = cx - ax, vy = cy - ay, vz = cz - az;
      const nx = uy * vz - uz * vy, ny = uz * vx - ux * vz, nz = ux * vy - uy * vx;
      const nl = Math.hypot(nx, ny, nz);
      if (nl < 1e-12) continue;
      const up = Math.abs(ny) / nl;
      if (up < 0.15) continue;
      const det = (bz - cz) * (ax - cx) + (cx - bx) * (az - cz);
      if (Math.abs(det) < 1e-12) continue;
      const i0 = Math.max(0, Math.floor((Math.min(ax, bx, cx) + EXTENT) / CELL));
      const i1 = Math.min(N - 1, Math.floor((Math.max(ax, bx, cx) + EXTENT) / CELL));
      const j0 = Math.max(0, Math.floor((Math.min(az, bz, cz) + EXTENT) / CELL));
      const j1 = Math.min(N - 1, Math.floor((Math.max(az, bz, cz) + EXTENT) / CELL));
      for (let i = i0; i <= i1; i++) {
        const x = -EXTENT + (i + 0.5) * CELL;
        for (let j = j0; j <= j1; j++) {
          const z = -EXTENT + (j + 0.5) * CELL;
          const w0 = ((bz - cz) * (x - cx) + (cx - bx) * (z - cz)) / det;
          const w1 = ((cz - az) * (x - cx) + (ax - cx) * (z - cz)) / det;
          const w2 = 1 - w0 - w1;
          if (w0 < -1e-4 || w1 < -1e-4 || w2 < -1e-4) continue;
          const h = w0 * ay + w1 * by + w2 * cy;
          const c = i * N + j;
          if (isWater) {
            if (h > grid.water[c]) grid.water[c] = h;
            continue;
          }
          if (h <= grid.top[c]) continue;
          grid.top[c] = h;
          grid.tex[c] = tex ? Math.round(tex.getX(ia)) : TEX.plain;
          grid.flat[c] = up;
          if (col) {
            grid.color[c * 3] = col.getX(ia);
            grid.color[c * 3 + 1] = col.getY(ia);
            grid.color[c * 3 + 2] = col.getZ(ia);
          }
        }
      }
    }
  }
}

export interface DetailOptions {
  /** Multiplier on how many details appear. */
  density?: number;
}

/**
 * Heightfields that cover a rectangular domain leave a flat pad at the island
 * top wherever the field is unused. Drop those floor triangles so a blob-shaped
 * island doesn't grow an axis-aligned cobble rectangle.
 */
export function trimFlatPads(k: Kit) {
  const list = k.geometries('solid') as BufferGeometry[];
  for (let i = list.length - 1; i >= 0; i--) {
    const g = list[i];
    const pos = g.attributes.position as BufferAttribute;
    const index = g.index;
    if (!index || pos.count < 200) continue;
    let minY = Infinity;
    let maxY = -Infinity;
    for (let v = 0; v < pos.count; v++) {
      const y = pos.getY(v);
      if (y < minY) minY = y;
      if (y > maxY) maxY = y;
    }
    // Slabs and buried spheres reach well below the island top; leave them.
    if (minY < TOP - 0.05 || maxY - minY < 0.04) continue;
    const floor = minY + 0.006;
    const next: number[] = [];
    for (let t = 0; t < index.count; t += 3) {
      const a = index.getX(t);
      const b = index.getX(t + 1);
      const c = index.getX(t + 2);
      if (pos.getY(a) <= floor && pos.getY(b) <= floor && pos.getY(c) <= floor) continue;
      next.push(a, b, c);
    }
    if (next.length === 0) {
      g.dispose();
      list.splice(i, 1);
    } else if (next.length !== index.count) {
      g.setIndex(next);
    }
  }
}

export function scatterDetail(k: Kit, o: DetailOptions = {}) {
  const density = o.density ?? 1;
  const grid: Grid = {
    top: new Float32Array(N * N).fill(-Infinity),
    tex: new Int8Array(N * N).fill(-1),
    flat: new Float32Array(N * N),
    color: new Float32Array(N * N * 3),
    water: new Float32Array(N * N).fill(-Infinity),
  };
  rasterize(k.geometries('solid'), grid, false);
  rasterize(k.geometries('glass'), grid, false);
  rasterize(k.geometries('water'), grid, true);

  // Gentle slopes (hillsides) count; the neighbour test still rejects cliffs and edges.
  const open = (c: number, h: number) =>
    grid.tex[c] === TEX.ground && grid.flat[c] > 0.7 && Math.abs(grid.top[c] - h) < 0.04 && grid.water[c] < grid.top[c] - 0.003;

  const base = new Color();
  const paint = new Color();
  const flowers = ['#ff8fb1', '#ffe066', '#ffffff', '#c3a6ff', '#ff9f5a'];
  const pick = <T,>(list: readonly T[]) => list[Math.floor(k.rand() * list.length)];
  /** A Kenney prop at ground level, or the procedural stand-in when it isn't loaded. */
  const prop = (files: readonly KenneyFile[], x: number, y: number, z: number, h: number, fallback: () => void) => {
    if (!kenney(k, pick(files), x, y - 0.002, z, h * k.range(0.75, 1.25), k.rand() * 6.28, { footprint: false })) fallback();
  };
  k.textured(TEX.plain, () => {
    for (let i = 1; i < N - 1; i++) {
      for (let j = 1; j < N - 1; j++) {
        const c = i * N + j;
        // Keep off edges and cliffs: the cell and its neighbours must all be the same open ground.
        if (!open(c, grid.top[c]) || !open(c - 1, grid.top[c]) || !open(c + 1, grid.top[c]) || !open(c - N, grid.top[c]) || !open(c + N, grid.top[c])) continue;
        const r = k.rand() / density;
        // Heights are sampled at cell centres, so stay near them and sink a little on slopes.
        const x = -EXTENT + (i + 0.5 + (k.rand() - 0.5) * 0.6) * CELL;
        const z = -EXTENT + (j + 0.5 + (k.rand() - 0.5) * 0.6) * CELL;
        const h = grid.top[c] - (1 - grid.flat[c]) * 0.03;
        const [R, G, B] = [grid.color[c * 3], grid.color[c * 3 + 1], grid.color[c * 3 + 2]];
        base.setRGB(R, G, B);
        const snow = Math.min(R, G, B) > 0.7;
        const grass = !snow && G > R && G > B;
        const sand = !snow && !grass && R > G && G > B && B < R * 0.6;
        // Clumps: flowers and mushrooms gather where a slow noise is high, so they read as beds, not confetti.
        const clump = Math.sin(x * 9.1 + z * 3.7) * Math.sin(z * 8.3 - x * 2.9);
        if (grass) {
          // Exclusive bands of r: flower beds, then the odd mushroom ring, then a stray stone.
          const flowerP = clump > 0.3 ? 0.05 : 0.008;
          const mushroomP = clump < -0.6 ? 0.006 : 0;
          if (r < flowerP) prop(FLOWERS, x, h, z, 0.04, () => flower(k, x, h, z, pick(flowers)));
          else if (r < flowerP + mushroomP) prop(MUSHROOMS, x, h, z, 0.03, () => {});
          else if (r < flowerP + mushroomP + 0.003) prop(STONES, x, h, z, 0.02, () => pebble(k, x, h, z, paint.copy(base).multiplyScalar(0.7)));
        } else if (sand) {
          if (r < 0.012) prop(SAND_STONES, x, h, z, 0.022, () => pebble(k, x, h, z, paint.copy(base).multiplyScalar(k.range(0.55, 0.75))));
          else if (r < 0.016) pebble(k, x, h, z, '#fff3e0', 0.6);
        } else if (snow) {
          if (r < 0.006) prop(SNOW_STONES, x, h, z, 0.025, () => pebble(k, x, h, z, '#8a8f99'));
        } else if (r < 0.008) {
          prop(STONES, x, h, z, 0.02, () => pebble(k, x, h, z, paint.copy(base).multiplyScalar(0.7)));
        }
      }
    }
  });
}

const FLOWERS: KenneyFile[] = [
  'nature/flower_purpleA.glb',
  'nature/flower_purpleB.glb',
  'nature/flower_redA.glb',
  'nature/flower_redB.glb',
  'nature/flower_yellowA.glb',
  'nature/flower_yellowB.glb',
  'nature/flower_yellowC.glb',
];
const MUSHROOMS: KenneyFile[] = ['nature/mushroom_red.glb', 'nature/mushroom_redGroup.glb', 'nature/mushroom_tan.glb', 'nature/mushroom_tanGroup.glb'];
const STONES: KenneyFile[] = ['nature/rock_smallA.glb', 'nature/rock_smallB.glb', 'nature/rock_smallC.glb', 'nature/rock_smallE.glb'];
const SNOW_STONES: KenneyFile[] = ['holiday/rocks-small.glb', 'holiday/rocks-medium.glb'];
const SAND_STONES: KenneyFile[] = ['pirate/rocks-sand-a.glb', 'pirate/rocks-sand-b.glb', 'survival/rock-sand-a.glb'];

function flower(k: Kit, x: number, y: number, z: number, color: string) {
  k.add(cone(3), '#4f8f3a', xf(x, y - 0.002, z, [0.003, 0.03, 0.003]));
  k.add(ico(0), color, xf(x, y + 0.03, z, 0.009));
}

function pebble(k: Kit, x: number, y: number, z: number, color: Color | string, scale = 1) {
  const s = k.range(0.01, 0.022) * scale;
  k.add(rockGeo(), color, xf(x, y + s * 0.15, z, [s, s * 0.55, s * 0.85], [0, k.rand() * 6, 0]));
}
