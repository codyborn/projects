// Pure (no DOM, no Phaser) pixel-globe core: orthographic projection both ways, a cached geographic material map built
// from the 1-degree Natural Earth land mask (bilinear-smoothed to half-degree cells, so coasts follow the real shapes),
// a per-size screen-geometry cache, and a renderer that fills a Uint32 RGBA buffer. Rotating the globe only changes a
// column offset into the material map, so a re-render is a table walk (well under 1 ms for r = 72). Palette only.
import { PAL } from '../core/palette';
import { landAt } from './landmask';

export const DEFAULT_TILT = 0.35;
const D2R = Math.PI / 180, R2D = 180 / Math.PI;

/** Forward orthographic projection; x right, y down (screen), z toward the viewer (z <= 0 is the far side). */
export function project(lat: number, lon: number, rot: number, tilt: number, r: number) {
  const la = lat * D2R, lo = (lon + rot) * D2R;
  const x = Math.cos(la) * Math.sin(lo), y0 = Math.sin(la), z0 = Math.cos(la) * Math.cos(lo);
  const ct = Math.cos(tilt), st = Math.sin(tilt); const y = y0 * ct - z0 * st, z = y0 * st + z0 * ct;
  return { x: x * r, y: -y * r, z };
}
/** Inverse: a screen offset (px, py) from the center of a globe of radius r -> [lat, lon] in degrees, or null off the disc. */
export function unproject(px: number, py: number, r: number, rot: number, tilt = DEFAULT_TILT): [number, number] | null {
  const nx = px / r, ny = -py / r, q = 1 - nx * nx - ny * ny; if (q < 0) return null;
  const [lat, lon] = geoOf(nx, ny, Math.sqrt(q), Math.cos(tilt), Math.sin(tilt)); return [lat, wrapLon(lon - rot)];
}
const wrapLon = (lon: number) => ((lon + 540) % 360 + 360) % 360 - 180;
/** unit-sphere normal (view space) -> [lat, lon before rotation] */
function geoOf(nx: number, ny: number, nz: number, ct: number, st: number): [number, number] {
  const yy = ny * ct + nz * st, zz = -ny * st + nz * ct;
  return [Math.asin(Math.max(-1, Math.min(1, yy))) * R2D, Math.atan2(nx, zz) * R2D];
}

/* ---------------- materials ---------------- */
/** little-endian RGBA word for a Uint32Array view of ImageData */
const word = (c: number) => ((255 << 24) | ((c & 255) << 16) | (((c >> 8) & 255) << 8) | ((c >> 16) & 255)) >>> 0;
/* material ramps, dark -> light; index 0 is the night side */
export const MATS = ['sea', 'shallow', 'grass', 'forest', 'ice', 'desert', 'cloud'] as const;
export type Mat = typeof MATS[number];
const M_SEA = 0, M_SHALLOW = 1, M_GRASS = 2, M_FOREST = 3, M_ICE = 4, M_DESERT = 5, M_CLOUD = 6;
const RAMP: number[][] = [
  [PAL.night1, PAL.night2, PAL.sea0, PAL.sea1, PAL.sea2],
  [PAL.night2, PAL.sea0, PAL.sea1, PAL.sea2, PAL.sea3],
  [PAL.night2, PAL.grass0, PAL.grass1, PAL.grass2, PAL.grass3],
  [PAL.night1, PAL.night3, PAL.grass0, PAL.grass1, PAL.grass2],
  [PAL.night3, PAL.gray1, PAL.gray2, PAL.sky3, PAL.white],
  [PAL.night3, PAL.earth1, PAL.earth2, PAL.earth3, PAL.sun3],
  [PAL.night3, PAL.gray1, PAL.gray2, PAL.white, PAL.white],
];
const COL = new Uint32Array(RAMP.flatMap(r => r.map(word)));
/* fixed (rotation-independent) screen pixels: 1-2 halo, 3 ink rim, 4-7 limb, 8 sun glint */
const FIX = new Uint32Array([0, PAL.sky0, PAL.night3, PAL.ink, PAL.sky2, PAL.sky1, PAL.sky0, PAL.night3, PAL.sky3].map(word));

/* dry belts as lat/lon boxes; the edge melts into grass over ~3 degrees through the ordered dither */
const DRY: [number, number, number, number][] = [[14, 33, -17, 58], [-31, -19, 117, 142], [27, 37, -117, -104], [37, 47, 88, 112], [-28, -18, 14, 25], [24, 40, 55, 72], [-30, -16, -72, -66]];
const hash = (a: number, b: number) => { let h = Math.imul(a | 0, 374761393) ^ Math.imul(b | 0, 668265263); h = Math.imul(h ^ (h >>> 13), 1274126177); return ((h ^ (h >>> 16)) >>> 0) / 4294967296; };
/* cheap value noise on a lat/lon grid (cells of `s` degrees), for cloud wisps */
function vnoise(lat: number, lon: number, s: number) {
  const x = (lon + 360) / s, y = (lat + 90) / s, xi = Math.floor(x), yi = Math.floor(y), fx = x - xi, fy = y - yi, n = Math.round(360 / s);
  const v = (i: number, j: number) => hash(((i % n) + n) % n, j); const sx = fx * fx * (3 - 2 * fx), sy = fy * fy * (3 - 2 * fy);
  return (v(xi, yi) * (1 - sx) + v(xi + 1, yi) * sx) * (1 - sy) + (v(xi, yi + 1) * (1 - sx) + v(xi + 1, yi + 1) * sx) * sy;
}

/* ---------------- geographic material map ---------------- */
/** cells per degree: half-degree cells, finer than a pixel at the globe sizes the game draws (r <= 74 -> ~0.8 deg/px) */
export const GR = 2; export const GW = 360 * GR, GH = 180 * GR;
/* GEO byte: bits 0-2 material (sea/shallow/grass/forest/ice), bits 3-4 cloud (0 none, 1 checker, 2 solid), bit 5 land texture */
let GEO: Uint8Array | null = null, DES: Uint8Array | null = null, LAND: Uint8Array | null = null;
const stamped = new Set<string>();
const cellLat = (gy: number) => 90 - (gy + 0.5) / GR, cellLon = (gx: number) => -180 + (gx + 0.5) / GR;
const wrapX = (gx: number) => ((gx % GW) + GW) % GW;
/** bilinear land fraction from the 1-degree mask (mask cell centers sit at half degrees) */
export function landFraction(lat: number, lon: number) {
  const fx = lon + 180 - 0.5, fy = 90 - lat - 0.5, x0 = Math.floor(fx), y0 = Math.floor(fy), ax = fx - x0, ay = fy - y0;
  return (landAt(x0, y0) ? (1 - ax) * (1 - ay) : 0) + (landAt(x0 + 1, y0) ? ax * (1 - ay) : 0) + (landAt(x0, y0 + 1) ? (1 - ax) * ay : 0) + (landAt(x0 + 1, y0 + 1) ? ax * ay : 0);
}
function landBiome(lat: number, lon: number) {
  if (lat > 71 || lat < -58 || (lat > 60 && lon > -58 && lon < -18)) return M_ICE;   // poles, Greenland
  return lat > 50 || Math.abs(lat) < 8 ? M_FOREST : M_GRASS;                         // taiga + rainforest read darker
}
const SH_Y = Math.round(1.2 * GR), SH_X = Math.round(1.4 * GR);
function setMat(gx: number, gy: number) {
  const i = gy * GW + gx, lat = cellLat(gy), lon = cellLon(gx); let m: number;
  if (LAND![i]) m = landBiome(lat, lon);
  else { const L = LAND!, up = Math.max(0, gy - SH_Y) * GW, dn = Math.min(GH - 1, gy + SH_Y) * GW;
    m = L[up + gx] || L[dn + gx] || L[gy * GW + wrapX(gx + SH_X)] || L[gy * GW + wrapX(gx - SH_X)] ? M_SHALLOW : M_SEA; }
  GEO![i] = (GEO![i] & ~7) | m;
}
function buildGeo() {
  GEO = new Uint8Array(GW * GH); DES = new Uint8Array(GW * GH); LAND = new Uint8Array(GW * GH);
  for (let gy = 0; gy < GH; gy++) for (let gx = 0; gx < GW; gx++) LAND[gy * GW + gx] = landFraction(cellLat(gy), cellLon(gx)) >= 0.5 ? 1 : 0;
  for (let gy = 0; gy < GH; gy++) { const lat = cellLat(gy);
    for (let gx = 0; gx < GW; gx++) { const lon = cellLon(gx), i = gy * GW + gx;
      let des = 0; for (const [a, b, c, e] of DRY) { const inner = Math.min(lat - a, b - lat, lon - c, e - lon); if (inner > 0) des = Math.max(des, Math.min(255, Math.round(inner / 3 * 255))); }
      DES[i] = des;
      const cl = vnoise(lat * 3, lon, 16) * 0.75 + vnoise(lat * 3, lon, 5) * 0.25;   // squashed in latitude: streaky weather bands
      const cloud = Math.abs(lat) < 64 ? (cl > 0.8 ? 2 : cl > 0.72 ? 1 : 0) : 0;
      const tex = hash(Math.floor(lat / 2), Math.floor(lon / 2)) < 0.14 ? 1 : 0;
      GEO[i] = (cloud << 3) | (tex << 5);
      setMat(gx, gy);
    } }
}
/** Build the material map now (about 150 ms once) so the first Route visit does not stall: Boot calls this behind its loading bar. */
export function warmGlobe() { if (!GEO) buildGeo(); }
/** Coastal cities: a 1.5-degree patch of land under each city whose neighbourhood is wet, so its pin sits on the coast
 *  (and an island city such as Roatan gets its island). Idempotent per city id. */
export function stampCities(cities: { id: string; lat: number; lon: number }[]) {
  if (!GEO) buildGeo();
  for (const c of cities) { if (stamped.has(c.id)) continue; stamped.add(c.id);
    const gx = wrapX(Math.floor((c.lon + 180) * GR)), gy = Math.min(GH - 1, Math.max(0, Math.floor((90 - c.lat) * GR)));
    let wet = false; for (let dy = -1; dy <= 1; dy++) for (let dx = -1; dx <= 1; dx++) { const y = gy + dy; if (y >= 0 && y < GH && !LAND![y * GW + wrapX(gx + dx)]) wet = true; }
    if (!wet) continue;
    for (let dy = -1; dy <= 1; dy++) for (let dx = -1; dx <= 1; dx++) { const y = gy + dy; if (y >= 0 && y < GH) LAND![y * GW + wrapX(gx + dx)] = 1; }
    for (let dy = -1 - SH_Y; dy <= 1 + SH_Y; dy++) for (let dx = -1 - SH_X; dx <= 1 + SH_X; dx++) { const y = gy + dy; if (y >= 0 && y < GH) setMat(wrapX(gx + dx), y); }
  }
}
/** Base material at a geographic point (no screen dither: deserts report where they are fully desert). */
export function materialAt(lat: number, lon: number): Mat {
  if (!GEO) buildGeo();
  const gx = wrapX(Math.floor((lon + 180) * GR)), gy = Math.min(GH - 1, Math.max(0, Math.floor((90 - lat) * GR))), i = gy * GW + gx;
  const m = GEO![i] & 7; if (m >= M_GRASS && m !== M_ICE && DES![i] >= 255) return 'desert';
  return MATS[m];
}
export const geoLand = (lat: number, lon: number) => { const m = materialAt(lat, lon); return m !== 'sea' && m !== 'shallow'; };

/* ---------------- per-size screen geometry ---------------- */
const B4 = [[0, 8, 2, 10], [12, 4, 14, 6], [3, 11, 1, 9], [15, 7, 13, 5]];
const LX = -0.52, LY = 0.5, LZ = 0.69;   // light from the top-left, towards the viewer
interface Geom { ext: number; bw: number; fixed: Uint8Array; row: Uint16Array; lonc: Float32Array; kL: Uint8Array; kS: Uint8Array; bayQ: Uint8Array; flags: Uint8Array }
const geoms = new Map<string, Geom>();
/** Screen geometry for a globe of radius r at tilt, with the dither phase of (sx & 3, sy & 3). Cached (LRU of 16). */
function geom(r: number, tilt: number, phx: number, phy: number): Geom {
  const key = `${r}|${tilt}|${phx}|${phy}`; let g = geoms.get(key);
  if (g) { geoms.delete(key); geoms.set(key, g); return g; }
  const ext = r + 2, bw = ext * 2 + 1, n = bw * bw, ct = Math.cos(tilt), st = Math.sin(tilt), R2 = (r + 0.5) * (r + 0.5);
  g = { ext, bw, fixed: new Uint8Array(n), row: new Uint16Array(n), lonc: new Float32Array(n), kL: new Uint8Array(n), kS: new Uint8Array(n), bayQ: new Uint8Array(n), flags: new Uint8Array(n) };
  const ins = (a: number, b: number) => a * a + b * b <= R2;
  for (let py = -ext; py <= ext; py++) for (let px = -ext; px <= ext; px++) {
    const i = (py + ext) * bw + px + ext, sx = phx + px, sy = phy + py, even = ((sx + sy) & 1) === 0, dd = Math.sqrt(px * px + py * py);
    const bay = (B4[(sy + 64) & 3][(sx + 64) & 3] + 0.5) / 16;
    /* the disc is a pixel mask; the ink outline is its 4-connected edge and the halo the ring just outside it, so both stay exactly 1px */
    const me = ins(px, py), edge = ins(px + 1, py) !== me || ins(px - 1, py) !== me || ins(px, py + 1) !== me || ins(px, py - 1) !== me;
    if (!me) { if (edge) { const lit = (px * LX - py * LY) / Math.max(1, dd); if (lit > 0.1 && even) g.fixed[i] = lit > 0.5 ? 1 : 2; } continue; }   // atmosphere halo
    if (edge) { g.fixed[i] = 3; continue; }                                                // 1px ink outline
    const nx = px / r, ny = -py / r, nz = Math.sqrt(Math.max(0, 1 - nx * nx - ny * ny));
    const l = nx * LX + ny * LY + nz * LZ, rim = r - dd;                                   // lambert, -1..1
    if (rim < 2.6 && l > -0.1) { g.fixed[i] = 4 + Math.min(3, Math.floor((1 - Math.max(0, l)) * 3.5 + (rim < 1.3 ? 0 : 1))); continue; }   // atmospheric limb
    const [lat, lon] = geoOf(nx, ny, nz, ct, st);
    g.fixed[i] = 255; g.row[i] = Math.min(GH - 1, Math.max(0, Math.floor((90 - lat) * GR))); g.lonc[i] = (lon + 180) * GR + GW;
    // band index: 0 night, 1..4 lit; ordered dither only near the band edges (seas never reach the top band)
    const t = l < -0.02 ? 0 : 1 + l * 3.6, dth = (bay - 0.5) * 0.55;
    g.kL[i] = Math.max(0, Math.min(4, Math.floor(t + dth))); g.kS[i] = Math.max(0, Math.min(4, Math.floor(Math.min(t, 3.3) + dth)));
    g.bayQ[i] = Math.floor(bay * 255); g.flags[i] = (even ? 1 : 0) | (l > 0.996 && even ? 2 : 0);
  }
  geoms.set(key, g); if (geoms.size > 16) geoms.delete(geoms.keys().next().value!);
  return g;
}
/** tilt is quantised so a drag reuses cached geometry (0.01 rad, well under a pixel at the limb for r <= 74) */
export const quantTilt = (t: number) => Math.round(t * 100) / 100;

/**
 * Fill the globe's pixels into `out`, a Uint32 RGBA view of a buffer of width `bufW` whose top-left sits at screen
 * (bufX, bufY); cx, cy are the globe center in screen pixels. Pixels the globe does not cover are left untouched.
 */
export function renderGlobeBuffer(out: Uint32Array, bufX: number, bufY: number, bufW: number, bufH: number, cx: number, cy: number, r: number, rotation: number, tilt = DEFAULT_TILT) {
  if (!GEO) buildGeo();
  const geoA = GEO!, desA = DES!, g = geom(r, quantTilt(tilt), cx & 3, cy & 3), { ext, bw, fixed, row, lonc, kL, kS, bayQ, flags } = g;
  const off = ((-rotation * GR) % GW + GW) % GW;   // rotation is a column shift in the material map
  const x0 = Math.max(0, cx - ext - bufX), x1 = Math.min(bufW, cx + ext + 1 - bufX), y0 = Math.max(0, cy - ext - bufY), y1 = Math.min(bufH, cy + ext + 1 - bufY);
  for (let by = y0; by < y1; by++) {
    const gi0 = (by + bufY - cy + ext) * bw - (cx - ext - bufX), oi0 = by * bufW;
    for (let bx = x0; bx < x1; bx++) {
      const i = gi0 + bx, f = fixed[i]; if (!f) continue;
      if (f !== 255) { out[oi0 + bx] = FIX[f]; continue; }
      const cell = row[i] * GW + (((lonc[i] + off) | 0) % GW), gv = geoA[cell], cl = (gv >> 3) & 3;
      let m = gv & 7, c: number;
      if (cl === 2 || (cl === 1 && (flags[i] & 1))) c = COL[M_CLOUD * 5 + kL[i]];
      else if (m >= M_GRASS) {
        if (m !== M_ICE && desA[cell] > bayQ[i]) m = M_DESERT;
        let k = kL[i]; if (k > 0 && (gv & 32)) k = Math.max(1, k - 1);   // land texture
        c = COL[m * 5 + k];
      } else c = m === M_SEA && (flags[i] & 2) ? FIX[8] : COL[m * 5 + kS[i]];   // sun glint on open sea
      out[oi0 + bx] = c;
    }
  }
}
