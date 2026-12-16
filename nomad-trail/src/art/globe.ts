// Pixel globe: real coastlines (Natural Earth land mask, sampled per pixel through an inverse orthographic projection; see globeCore.ts), banded day/night shading with a dithered terminator,
// biome tints (ice, desert, forest), coastal shallows, sparse clouds, an atmosphere limb and halo, city pins, route.
// Pure-canvas renderer (writes an ImageData block, then overlays) + Phaser wrapper. Palette only.
import Phaser from 'phaser';
import { PAL } from '../core/palette';
import type { City } from '../core/types';
import { makeCanvas, P, R, line, Ctx } from './pixel';
import { project, renderGlobeBuffer, stampCities, quantTilt, DEFAULT_TILT } from './globeCore';
export { project, unproject, materialAt, geoLand, warmGlobe, DEFAULT_TILT } from './globeCore';

export interface GlobeOpts { rotation: number; tilt?: number; ocean?: [number, number]; land?: [number, number]; showGrid?: boolean; /** the area is blank: skip the canvas read-back */ clear?: boolean; }

/** Render globe into ctx at cx,cy radius r. Returns projector for overlays. */
export function renderGlobe(ctx: Ctx, cx: number, cy: number, r: number, cities: City[], visited: string[], currentId: string | undefined, routeIds: string[], o: GlobeOpts) {
  const tilt = quantTilt(o.tilt ?? DEFAULT_TILT);
  cx = Math.round(cx); cy = Math.round(cy); r = Math.round(r);
  stampCities(cities);   // coastal / island cities get land under their pins
  const ext = r + 2, bx = cx - ext, by = cy - ext, bw = ext * 2 + 1;
  const x0 = Math.max(0, bx), y0c = Math.max(0, by), x1 = Math.min(ctx.canvas.width, bx + bw), y1 = Math.min(ctx.canvas.height, by + bw);
  if (x1 > x0 && y1 > y0c) {
    const img = o.clear ? ctx.createImageData(x1 - x0, y1 - y0c) : ctx.getImageData(x0, y0c, x1 - x0, y1 - y0c);
    renderGlobeBuffer(new Uint32Array(img.data.buffer), x0, y0c, x1 - x0, y1 - y0c, cx, cy, r, o.rotation, tilt);
    ctx.putImageData(img, x0, y0c);
  }
  const proj = (lat: number, lon: number) => { const p = project(lat, lon, o.rotation, tilt, r); return { x: cx + p.x, y: cy + p.y, z: p.z }; };
  // route: dashed great-circle-ish arcs with an ink drop shadow
  const byId = new Map(cities.map(c => [c.id, c]));
  for (let i = 1; i < routeIds.length; i++) { const a = byId.get(routeIds[i - 1]), b = byId.get(routeIds[i]); if (!a || !b) continue;
    let dlon = b.lon - a.lon; if (dlon > 180) dlon -= 360; if (dlon < -180) dlon += 360; const steps = 24; let prev: { x: number; y: number; z: number } | null = null;
    for (let s = 0; s <= steps; s++) { const tt = s / steps; const p = proj(a.lat + (b.lat - a.lat) * tt + Math.sin(tt * Math.PI) * 3, a.lon + dlon * tt);
      if (prev && p.z > 0 && prev.z > 0 && (s % 2 === 0)) { line(ctx, prev.x, prev.y + 1, p.x, p.y + 1, PAL.ink); line(ctx, prev.x, prev.y, p.x, p.y, PAL.sun2); } prev = p; } }
  /* pins: only well inside the limb (z > 0.3), so none sits on or past the ink rim; visited pips draw their ink first and
     their gold after, so a cluster (Europe) merges into one gold patch instead of dark specks */
  const pins = cities.map(c => ({ c, p: proj(c.lat, c.lon) })).filter(({ c, p }) => p.z > 0.3 && c.id !== currentId).map(({ c, p }) => ({ c, v: visited.includes(c.id), x: Math.round(p.x), y: Math.round(p.y) }));
  for (const { c, v, x, y } of pins) if (!v) { P(ctx, x, y + 1, PAL.ink); P(ctx, x, y, c.hero ? PAL.white : PAL.gray2); }
  const big = r >= 90;   // smaller globes (share card, r <= 74): a 2x2 gold pip on an ink drop, so clusters read gold, not as ink specks
  for (const { v, x, y } of pins) if (v) { if (big) R(ctx, x - 1, y - 1, 3, 3, PAL.ink); else R(ctx, x, y + 1, 3, 2, PAL.ink); }
  for (const { v, x, y } of pins) if (v) { if (big) { P(ctx, x, y, PAL.sun2); P(ctx, x - 1, y - 1, PAL.sun3); } else { R(ctx, x, y, 2, 2, PAL.sun2); P(ctx, x, y, PAL.sun3); } }
  const cur = currentId ? byId.get(currentId) : undefined;
  if (cur) { const p = proj(cur.lat, cur.lon); if (p.z > 0.25) { const x = Math.round(p.x), y = Math.round(p.y);   // a little map pin
    R(ctx, x - 2, y - 7, 5, 5, PAL.ink); R(ctx, x - 1, y - 2, 3, 2, PAL.ink); P(ctx, x, y, PAL.ink);
    R(ctx, x - 1, y - 6, 3, 3, PAL.red); P(ctx, x, y - 2, PAL.red); P(ctx, x - 1, y - 6, PAL.pink); P(ctx, x, y - 1, PAL.dusk1); } }
  return proj;
}
/** Phaser wrapper: returns an Image whose texture is redrawn by redraw(rotation) / setView(rotation, tilt). */
export function drawGlobe(scene: Phaser.Scene, cx: number, cy: number, r: number, cities: City[], visitedIds: string[], currentId: string | undefined, routeIds: string[], rotation = 0, tilt = DEFAULT_TILT) {
  const key = 'globe_' + Math.random().toString(36).slice(2, 8); const size = r * 2 + 6;
  let pulse = 0, rot = rotation, tl = tilt, vis = visitedIds, cur = currentId, route = routeIds;
  const paint = (ctx: Ctx) => renderGlobe(ctx, r + 3, r + 3, r, cities, vis, cur, route, { rotation: rot, tilt: tl, clear: true });
  const canvas = makeCanvas(size, size, paint);
  const tex = scene.textures.addCanvas(key, canvas)!; const img = scene.add.image(cx, cy, key);
  const api = {
    image: img,
    get rotation() { return rot; },
    get tilt() { return tl; },
    redraw(nr: number, v = vis, c = cur, rt = route, nt = tl) { rot = nr; tl = nt; vis = v; cur = c; route = rt; const ctx = canvas.getContext('2d')!; ctx.clearRect(0, 0, size, size); paint(ctx); (tex as any).refresh(); },
    /** re-render at a new view (finger drag); a no-op when nothing visible changed */
    setView(nr: number, nt = tl) { if (Math.abs(nr - rot) < 0.05 && quantTilt(nt) === quantTilt(tl)) return false; api.redraw(nr, vis, cur, route, nt); return true; },
    /** rotation that centers a lon on screen */ rotationFor(lon: number) { return -lon; },
    project(lat: number, lon: number, rr = rot) { const p = project(lat, lon, rr, quantTilt(tl), r); return { x: cx + p.x, y: cy + p.y, z: p.z }; },
    pulse(dt: number) { pulse += dt; img.setScale(1 + Math.sin(pulse / 300) * 0.004); },
    destroy() { img.destroy(); scene.textures.remove(key); },
  };
  return api;
}
export type GlobeApi = ReturnType<typeof drawGlobe>;
/** Offscreen globe canvas for the share card. */
export function globeCanvas(size: number, cities: City[], visited: string[], routeIds: string[], rotation: number): HTMLCanvasElement {
  const r = Math.floor(size / 2) - 3; return makeCanvas(size, size, ctx => renderGlobe(ctx, r + 3, r + 3, r, cities, visited, routeIds[routeIds.length - 1], routeIds, { rotation }));
}
export const routeToPolylinePNG = globeCanvas;
