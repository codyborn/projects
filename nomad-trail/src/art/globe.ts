// Pixel globe: real coastlines (1-degree Natural Earth land mask), banded day/night shading with a dithered terminator,
// biome tints (ice, desert, forest), coastal shallows, sparse clouds, an atmosphere limb and halo, city pins, route.
// Pure-canvas renderer (writes an ImageData block, then overlays) + Phaser wrapper. Palette only.
import Phaser from 'phaser';
import { PAL } from '../core/palette';
import type { City } from '../core/types';
import { makeCanvas, P, R, line, Ctx } from './pixel';
import { isLand } from './landmask';

export interface GlobeOpts { rotation: number; tilt?: number; ocean?: [number, number]; land?: [number, number]; showGrid?: boolean; }
function project(lat: number, lon: number, rot: number, tilt: number, r: number) {
  const la = lat * Math.PI / 180, lo = (lon + rot) * Math.PI / 180;
  const x = Math.cos(la) * Math.sin(lo), y0 = Math.sin(la), z0 = Math.cos(la) * Math.cos(lo);
  const ct = Math.cos(tilt), st = Math.sin(tilt); const y = y0 * ct - z0 * st, z = y0 * st + z0 * ct;
  return { x: x * r, y: -y * r, z };
}
const rgb = (c: number) => [(c >> 16) & 255, (c >> 8) & 255, c & 255] as const;
const B4 = [[0, 8, 2, 10], [12, 4, 14, 6], [3, 11, 1, 9], [15, 7, 13, 5]];
/* material ramps, dark -> light; index 0 is the night side */
const RAMP = {
  sea: [PAL.night1, PAL.night2, PAL.sea0, PAL.sea1, PAL.sea2],
  shallow: [PAL.night2, PAL.sea0, PAL.sea1, PAL.sea2, PAL.sea3],
  grass: [PAL.night2, PAL.grass0, PAL.grass1, PAL.grass2, PAL.grass3],
  forest: [PAL.night1, PAL.night3, PAL.grass0, PAL.grass1, PAL.grass2],
  desert: [PAL.night3, PAL.earth1, PAL.earth2, PAL.earth3, PAL.sun3],
  ice: [PAL.night3, PAL.gray1, PAL.gray2, PAL.sky3, PAL.white],
  cloud: [PAL.night3, PAL.gray1, PAL.gray2, PAL.white, PAL.white],
};
const RGB = Object.fromEntries(Object.entries(RAMP).map(([k, v]) => [k, v.map(rgb)])) as Record<keyof typeof RAMP, (readonly [number, number, number])[]>;
/* dry belts as lat/lon boxes; the edge melts into grass over ~3 degrees through the ordered dither */
const DRY: [number, number, number, number][] = [[14, 33, -17, 58], [-31, -19, 117, 142], [27, 37, -117, -104], [37, 47, 88, 112], [-28, -18, 14, 25], [24, 40, 55, 72], [-30, -16, -72, -66]];
function biome(lat: number, lon: number, bay: number): keyof typeof RAMP {
  if (lat > 71 || lat < -58 || (lat > 60 && lon > -58 && lon < -18)) return 'ice';   // poles, Greenland
  for (const [a, b, c, e] of DRY) { const inner = Math.min(lat - a, b - lat, lon - c, e - lon); if (inner > 0 && inner / 3 > bay) return 'desert'; }
  if (lat > 50 || Math.abs(lat) < 8) return 'forest';                                   // taiga + rainforest read darker
  return 'grass';
}
const hash = (a: number, b: number) => { let h = Math.imul(a | 0, 374761393) ^ Math.imul(b | 0, 668265263); h = Math.imul(h ^ (h >>> 13), 1274126177); return ((h ^ (h >>> 16)) >>> 0) / 4294967296; };
/* cheap value noise on a lat/lon grid (cells of `s` degrees), for cloud wisps */
function vnoise(lat: number, lon: number, s: number) {
  const x = (lon + 360) / s, y = (lat + 90) / s, xi = Math.floor(x), yi = Math.floor(y), fx = x - xi, fy = y - yi, n = Math.round(360 / s);
  const v = (i: number, j: number) => hash(((i % n) + n) % n, j); const sx = fx * fx * (3 - 2 * fx), sy = fy * fy * (3 - 2 * fy);
  return (v(xi, yi) * (1 - sx) + v(xi + 1, yi) * sx) * (1 - sy) + (v(xi, yi + 1) * (1 - sx) + v(xi + 1, yi + 1) * sx) * sy;
}
const LX = -0.52, LY = 0.5, LZ = 0.69;   // light from the top-left, towards the viewer

/** Render globe into ctx at cx,cy radius r. Returns projector for overlays. */
export function renderGlobe(ctx: Ctx, cx: number, cy: number, r: number, cities: City[], visited: string[], currentId: string | undefined, routeIds: string[], o: GlobeOpts) {
  const tilt = o.tilt ?? 0.35, ct = Math.cos(tilt), st = Math.sin(tilt);
  cx = Math.round(cx); cy = Math.round(cy);
  const ext = r + 2, bx = cx - ext, by = cy - ext, bw = ext * 2 + 1;
  const x0 = Math.max(0, bx), y0c = Math.max(0, by), x1 = Math.min(ctx.canvas.width, bx + bw), y1 = Math.min(ctx.canvas.height, by + bw);
  if (x1 <= x0 || y1 <= y0c) return (lat: number, lon: number) => { const p = project(lat, lon, o.rotation, tilt, r); return { x: cx + p.x, y: cy + p.y, z: p.z }; };
  const img = ctx.getImageData(x0, y0c, x1 - x0, y1 - y0c), d = img.data, iw = x1 - x0;
  const put = (sx: number, sy: number, c: readonly [number, number, number]) => { const ix = sx - x0, iy = sy - y0c; if (ix < 0 || iy < 0 || ix >= iw || sy >= y1) return; const i = (iy * iw + ix) * 4; d[i] = c[0]; d[i + 1] = c[1]; d[i + 2] = c[2]; d[i + 3] = 255; };
  const R2 = (r + 0.5) * (r + 0.5), INK = rgb(PAL.ink), HALO = [rgb(PAL.sky0), rgb(PAL.night3)], LIMB = [rgb(PAL.sky2), rgb(PAL.sky1), rgb(PAL.sky0), rgb(PAL.night3)], GLINT = rgb(PAL.sky3);
  const geo = (nx: number, ny: number, nz: number) => {
    const yy = ny * ct + nz * st, zz = -ny * st + nz * ct; const lat = Math.asin(Math.max(-1, Math.min(1, yy))) * 180 / Math.PI;
    let lon = Math.atan2(nx, zz) * 180 / Math.PI - o.rotation; lon = ((lon + 540) % 360 + 360) % 360 - 180; return [lat, lon];
  };
  for (let py = -ext; py <= ext; py++) for (let px = -ext; px <= ext; px++) {
    const sx = cx + px, sy = cy + py, dd = Math.sqrt(px * px + py * py), bay = (B4[(sy + 64) & 3][(sx + 64) & 3] + 0.5) / 16;
    /* the disc is a pixel mask; the ink outline is its 4-connected edge and the halo the ring just outside it, so both stay exactly 1px (no jogs or plateaus) */
    const ins = (a: number, b: number) => a * a + b * b <= R2, me = ins(px, py), edge = ins(px + 1, py) !== me || ins(px - 1, py) !== me || ins(px, py + 1) !== me || ins(px, py - 1) !== me;
    if (!me) { if (edge) { const lit = (px * LX - py * LY) / Math.max(1, dd); if (lit > 0.1 && ((sx + sy) & 1) === 0) put(sx, sy, HALO[lit > 0.5 ? 0 : 1]); } continue; }   // atmosphere halo
    if (edge) { put(sx, sy, INK); continue; }                                              // 1px ink outline
    const nx = px / r, ny = -py / r, nz = Math.sqrt(Math.max(0, 1 - nx * nx - ny * ny));
    const l = nx * LX + ny * LY + nz * LZ;                                                // lambert, -1..1
    const [lat, lon] = geo(nx, ny, nz);
    let mat: keyof typeof RAMP;
    if (isLand(lat, lon)) mat = biome(lat, lon, bay);
    else mat = (isLand(lat + 1.2, lon) || isLand(lat - 1.2, lon) || isLand(lat, lon + 1.4) || isLand(lat, lon - 1.4)) ? 'shallow' : 'sea';
    const cl = vnoise(lat * 3, lon, 16) * 0.75 + vnoise(lat * 3, lon, 5) * 0.25;   // squashed in latitude: streaky weather bands
    if (Math.abs(lat) < 64 && (cl > 0.8 || (cl > 0.72 && ((sx + sy) & 1) === 0))) mat = 'cloud';
    // band index: 0 night, 1..4 lit; ordered dither only near the band edges
    let t = l < -0.02 ? 0 : 1 + l * 3.6; if (mat !== 'cloud' && mat !== 'ice' && (mat === 'sea' || mat === 'shallow')) t = Math.min(t, 3.3);
    t += (bay - 0.5) * 0.55; let k = Math.max(0, Math.min(4, Math.floor(t)));
    if (mat !== 'sea' && mat !== 'shallow' && mat !== 'cloud' && k > 0 && hash(Math.floor(lat / 2), Math.floor(lon / 2)) < 0.14) k = Math.max(1, k - 1);   // land texture
    const rim = r - dd;
    if (rim < 2.6 && l > -0.1) { put(sx, sy, LIMB[Math.min(3, Math.floor((1 - Math.max(0, l)) * 3.5 + (rim < 1.3 ? 0 : 1)))]); continue; }   // atmospheric limb
    if (mat === 'sea' && l > 0.996 && ((sx + sy) & 1) === 0) { put(sx, sy, GLINT); continue; }   // sun glint
    put(sx, sy, RGB[mat][k]);
  }
  ctx.putImageData(img, x0, y0c);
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
  if (cur) { const p = proj(cur.lat, cur.lon); if (p.z > 0.05) { const x = Math.round(p.x), y = Math.round(p.y);   // a little map pin
    R(ctx, x - 2, y - 7, 5, 5, PAL.ink); R(ctx, x - 1, y - 2, 3, 2, PAL.ink); P(ctx, x, y, PAL.ink);
    R(ctx, x - 1, y - 6, 3, 3, PAL.red); P(ctx, x, y - 2, PAL.red); P(ctx, x - 1, y - 6, PAL.pink); P(ctx, x, y - 1, PAL.dusk1); } }
  return proj;
}
/** Phaser wrapper: returns an Image whose texture is redrawn by redraw(rotation). */
export function drawGlobe(scene: Phaser.Scene, cx: number, cy: number, r: number, cities: City[], visitedIds: string[], currentId: string | undefined, routeIds: string[], rotation = 0) {
  const key = 'globe_' + Math.random().toString(36).slice(2, 8); const size = r * 2 + 6;
  const canvas = makeCanvas(size, size, ctx => renderGlobe(ctx, r + 3, r + 3, r, cities, visitedIds, currentId, routeIds, { rotation }));
  const tex = scene.textures.addCanvas(key, canvas)!; const img = scene.add.image(cx, cy, key);
  let pulse = 0, rot = rotation;
  const api = {
    image: img,
    get rotation() { return rot; },
    redraw(nr: number, vis = visitedIds, cur = currentId, route = routeIds) { rot = nr; const ctx = canvas.getContext('2d')!; ctx.clearRect(0, 0, size, size); renderGlobe(ctx, r + 3, r + 3, r, cities, vis, cur, route, { rotation: nr }); (tex as any).refresh(); },
    /** rotation that centers a lon on screen */ rotationFor(lon: number) { return -lon; },
    project(lat: number, lon: number, rr: number) { const p = project(lat, lon, rr, 0.35, r); return { x: cx + p.x, y: cy + p.y, z: p.z }; },
    pulse(dt: number) { pulse += dt; img.setScale(1 + Math.sin(pulse / 300) * 0.004); },
    destroy() { img.destroy(); scene.textures.remove(key); },
  };
  return api;
}
/** Offscreen globe canvas for the share card. */
export function globeCanvas(size: number, cities: City[], visited: string[], routeIds: string[], rotation: number): HTMLCanvasElement {
  const r = Math.floor(size / 2) - 3; return makeCanvas(size, size, ctx => renderGlobe(ctx, r + 3, r + 3, r, cities, visited, routeIds[routeIds.length - 1], routeIds, { rotation }));
}
export const routeToPolylinePNG = globeCanvas;
