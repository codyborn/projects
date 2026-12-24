import { Kit, clearBuried, instantiate, scatterDetail, separateOverlaps, trimFlatPads, type IslandInstance, type IslandTemplate } from './kit';
import { recipes } from './recipes';
import { islandDetail } from '../config';
import { tier } from '../tier';
import type { Mesh } from 'three';

export { updateIslandMaterials } from './kit';
export type { IslandInstance } from './kit';

const templates = new Map<string, { template: IslandTemplate; refs: number }>();
const owners = new WeakMap<IslandInstance, string>();

export function hasIsland(key: string): boolean {
  return key in recipes;
}

/**
 * A fresh instance of the island for `key` (the image name in data.js), in
 * unit space: radius ~1, waterline at y = 0. Static geometry is built once per
 * key and shared; moving parts are per instance.
 */
export function createIsland(key: string, ctx?: { snow?: boolean; detail?: boolean }): IslandInstance | null {
  const recipe = recipes[key];
  if (!recipe) return null;
  // Scattered flowers and pebbles: only the full tier draws them.
  const detail = ctx?.detail ?? (islandDetail && tier === 'full');
  const cacheKey = (ctx?.snow === undefined ? key : `${key}:${ctx.snow ? 'snow' : 'summer'}`) + (detail ? '' : ':plain');
  let entry = templates.get(cacheKey);
  if (!entry) {
    const k = new Kit(key);
    recipe(k, ctx);
    separateOverlaps(k);
    clearBuried(k);
    trimFlatPads(k);
    if (detail && k.detail) scatterDetail(k);
    entry = { template: k.template(), refs: 0 };
    templates.set(cacheKey, entry);
  }
  entry.refs++;
  const instance = instantiate(entry.template);
  owners.set(instance, cacheKey);
  return instance;
}

/**
 * Frees an instance from `createIsland`: its moving parts now, and the shared
 * static geometry once no other instance uses it, so the map only holds the
 * islands near the screen.
 */
export function releaseIsland(instance: IslandInstance) {
  const cacheKey = owners.get(instance);
  if (cacheKey === undefined) return;
  owners.delete(instance);
  const entry = templates.get(cacheKey);
  const shared = new Set(entry?.template.meshes.map((m) => m.geometry));
  instance.object.traverse((o) => {
    const geometry = (o as Mesh).geometry;
    if (geometry && !shared.has(geometry)) geometry.dispose();
  });
  instance.object.removeFromParent();
  if (!entry || --entry.refs > 0) return;
  for (const m of entry.template.meshes) m.geometry.dispose();
  templates.delete(cacheKey);
}
