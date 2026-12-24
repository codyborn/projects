import { Vector3 } from 'three';
import type { Footprint, Kit } from './core';
import { pullInside } from './terrain';

/**
 * Slides props (trees, cars, bushes) out of buildings and out of each other.
 * Structures stay where the recipe put them, so a packed skyline can still touch.
 * A prop that would have to leave the island stays put instead.
 */

const PROP_GAP = 0.012;
const STRUCTURE_GAP = 0.02;

export function separateOverlaps(k: Kit) {
  const items = k.footprints;
  const props = items.filter((item) => item.kind === 'prop');
  for (let iter = 0; iter < 12; iter++) {
    let moved = false;
    for (const item of props) {
      let dx = 0;
      let dz = 0;
      for (const other of items) {
        if (other === item) continue;
        const push = pushOut(item, other);
        if (!push) continue;
        const share = other.kind === 'prop' ? 0.5 : 1;
        dx += push.x * share;
        dz += push.z * share;
      }
      const len = Math.hypot(dx, dz);
      if (len < 1e-4) continue;
      const max = 0.07;
      if (len > max) {
        dx *= max / len;
        dz *= max / len;
      }
      const cx = (item.minX + item.maxX) / 2 + dx;
      const cz = (item.minZ + item.maxZ) / 2 + dz;
      if (k.shore) {
        const inset = Math.min(0.05, (item.maxX - item.minX) * 0.2);
        const kept = pullInside(k.shore, new Vector3(cx, 0, cz), inset);
        dx += kept.x - cx;
        dz += kept.z - cz;
      }
      if (Math.hypot(dx, dz) < 1e-4) continue;
      slide(item, dx, dz);
      moved = true;
    }
    if (!moved) break;
  }
}

/** Smallest move that opens `gap` between two footprints, from `a` away from `b`. */
function pushOut(a: Footprint, b: Footprint): { x: number; z: number } | null {
  const gap = b.kind === 'structure' ? STRUCTURE_GAP : PROP_GAP;
  const overlapX = Math.min(a.maxX, b.maxX) - Math.max(a.minX, b.minX);
  const overlapZ = Math.min(a.maxZ, b.maxZ) - Math.max(a.minZ, b.minZ);
  if (overlapX <= -gap || overlapZ <= -gap) return null;
  const penX = overlapX + gap;
  const penZ = overlapZ + gap;
  const acx = (a.minX + a.maxX) / 2;
  const bcx = (b.minX + b.maxX) / 2;
  const acz = (a.minZ + a.maxZ) / 2;
  const bcz = (b.minZ + b.maxZ) / 2;
  if (penX < penZ) {
    const dir = acx === bcx ? 1 : Math.sign(acx - bcx);
    return { x: dir * penX, z: 0 };
  }
  const dir = acz === bcz ? 1 : Math.sign(acz - bcz);
  return { x: 0, z: dir * penZ };
}

function slide(item: Footprint, dx: number, dz: number) {
  for (const g of item.geos) g.translate(dx, 0, dz);
  for (const part of item.parts) {
    part.matrix.elements[12] += dx;
    part.matrix.elements[14] += dz;
  }
  item.minX += dx;
  item.maxX += dx;
  item.minZ += dz;
  item.maxZ += dz;
}

/**
 * Clears props (trees, bushes, rocks) left standing inside a mountain or hill:
 * any whose base is well below the slope above it. One planted on a hill's
 * surface stays.
 */
export function clearBuried(k: Kit) {
  if (!k.peaks.length) return;
  for (const fp of k.footprints.slice()) {
    if (fp.kind !== 'prop') continue;
    const cx = (fp.minX + fp.maxX) / 2;
    const cz = (fp.minZ + fp.maxZ) / 2;
    let base = Infinity;
    for (const g of fp.geos) {
      g.computeBoundingBox();
      base = Math.min(base, g.boundingBox!.min.y);
    }
    for (const p of fp.parts) base = Math.min(base, p.matrix.elements[13]);
    if (!Number.isFinite(base)) continue;
    const buried = k.peaks.some((p) => {
      const d = Math.hypot((cx - p.x) / p.rx, (cz - p.z) / p.rz);
      if (d >= 1) return false;
      const surface = p.y + p.h * (p.round ? Math.sqrt(1 - d * d) : 1 - d);
      return base < surface - 0.04;
    });
    if (buried) k.removeFootprint(fp);
  }
}
