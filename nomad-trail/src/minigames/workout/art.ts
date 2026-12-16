// Shared sprite art for the minigames-a set (workout, cooking, kite, console): string-map sprites with an automatic 1 px ink
// outline and optional rim shading (light top-left, shade bottom-right along the palette ramps), drawn at 1x then scaled by an
// integer so every pixel stays square. Plus the static backdrops the workout micro-games sit on. Palette colours only.
import type Phaser from 'phaser';
import { PAL } from '../../core/palette';
import { lighter, darker, outline, checker, bands, R, P, rng } from '../../art/pixel';

const hx = (c: number) => '#' + c.toString(16).padStart(6, '0');
/** Draw rows of map chars at (ox, oy) into ctx (1x). */
function paintRows(ctx: CanvasRenderingContext2D, rows: string[], map: Record<string, number>, ox = 0, oy = 0) {
  rows.forEach((r, y) => [...r].forEach((ch, x) => { const c = map[ch]; if (ch === '.' || c === undefined) return; ctx.fillStyle = hx(c); ctx.fillRect(ox + x, oy + y, 1, 1); }));
}
/** Rim shading: a pixel whose left/top neighbour is empty gets one shade lighter, one whose right/bottom neighbour is empty one darker. */
export function rimShade(ctx: CanvasRenderingContext2D, w: number, h: number, skip: number[] = [PAL.ink], inkIsEdge = false) {
  const img = ctx.getImageData(0, 0, w, h), d = img.data, out = new Uint8ClampedArray(d);
  const a = (x: number, y: number) => { if (x < 0 || y < 0 || x >= w || y >= h) return false; const i = (y * w + x) * 4; if (!d[i + 3]) return false; return !(inkIsEdge && ((d[i] << 16) | (d[i + 1] << 8) | d[i + 2]) === PAL.ink); };
  for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) {
    const i = (y * w + x) * 4; if (!d[i + 3]) continue; const c = (d[i] << 16) | (d[i + 1] << 8) | d[i + 2]; if (skip.includes(c)) continue;
    const n = !a(x, y + 1) || !a(x + 1, y) ? darker(c) : !a(x - 1, y) || !a(x, y - 1) ? lighter(c) : c; if (n === c) continue;
    out[i] = (n >> 16) & 255; out[i + 1] = (n >> 8) & 255; out[i + 2] = n & 255;
  }
  img.data.set(out); ctx.putImageData(img, 0, 0);
}
/** Nearest-neighbour integer upscale of a canvas. */
export function upscale(src: HTMLCanvasElement, s: number) {
  if (s === 1) return src; const c = document.createElement('canvas'); c.width = src.width * s; c.height = src.height * s; const x = c.getContext('2d')!; x.imageSmoothingEnabled = false; x.drawImage(src, 0, 0, c.width, c.height); return c;
}
export interface SprOpts { outline?: boolean; shade?: boolean; line?: number }
/** One sprite from string rows: 1 px ink outline (grows the box by 1 px each side) and optional rim shading, scaled by `scale`. */
export function sprCanvas(rows: string[], map: Record<string, number>, scale = 1, o: SprOpts = {}) {
  const ol = o.outline !== false, pad = ol ? 1 : 0; const w = Math.max(...rows.map(r => r.length)) + 2 * pad, h = rows.length + 2 * pad;
  const c = document.createElement('canvas'); c.width = w; c.height = h; const ctx = c.getContext('2d')!; ctx.imageSmoothingEnabled = false;
  paintRows(ctx, rows, map, pad, pad); if (o.shade) rimShade(ctx, w, h); if (ol) outline(ctx, w, h, o.line ?? PAL.ink);
  return upscale(c, scale);
}
/** Texture from string rows (see sprCanvas). Cached: an existing key is kept. */
export function spr(scene: Phaser.Scene, key: string, rows: string[], map: Record<string, number>, scale = 1, o: SprOpts = {}) {
  if (!scene.textures.exists(key)) scene.textures.addCanvas(key, sprCanvas(rows, map, scale, o)); return key;
}
/** A horizontal sheet of equal frames (each frame string rows), outlined/shaded per frame; frames are numbered 0..n-1. */
export function sprSheet(scene: Phaser.Scene, key: string, frames: string[][], map: Record<string, number>, scale = 1, o: SprOpts = {}) {
  if (scene.textures.exists(key)) return key;
  const cs = frames.map(f => sprCanvas(f, map, scale, o)); const fw = Math.max(...cs.map(c => c.width)), fh = Math.max(...cs.map(c => c.height));
  const c = document.createElement('canvas'); c.width = fw * cs.length; c.height = fh; const ctx = c.getContext('2d')!; cs.forEach((f, i) => ctx.drawImage(f, i * fw, 0));
  scene.textures.addSpriteSheet(key, c as any, { frameWidth: fw, frameHeight: fh }); return key;
}
/** Canvas texture drawn by a callback at 1x, then scaled. Cached. */
export function canvasTex(scene: Phaser.Scene, key: string, w: number, h: number, draw: (ctx: CanvasRenderingContext2D) => void, scale = 1) {
  if (scene.textures.exists(key)) return key;
  const c = document.createElement('canvas'); c.width = w; c.height = h; const ctx = c.getContext('2d')!; ctx.imageSmoothingEnabled = false; draw(ctx);
  scene.textures.addCanvas(key, upscale(c, scale)); return key;
}

/* ---------------- the athlete (front view, 12 x 16, light from the top-left) ----------------
   h hair  H hair light  o skin  O skin shade  e eye  L shirt light  s shirt  S shirt shade  p shorts  P shorts shade  w socks  k shoes */
export const ATH_MAP: Record<string, number> = { h: PAL.earth0, H: PAL.earth1, o: PAL.earth3, O: PAL.earth2, e: PAL.ink, L: PAL.sun1, s: PAL.sun0, S: PAL.dusk2, p: PAL.night3, P: PAL.night2, w: PAL.white, k: PAL.sky1, K: PAL.sky0 };
export const ATH_POSES: string[][] = [
  // 0 stand
  ['....hhhh....', '...hHHhhh...', '...hoooOh...', '....eoeO....', '....oooO....', '.....OO.....', '..LLsssSSS..', '.LLLsssSSSS.', '.o.LssssS.O.', 'oo.LssssS.OO', '...ppppPP...', '...pp..PP...', '...oo..OO...', '...oO..oO...', '...ww..ww...', '..kkK..kkK..'],
  // 1 crouch
  ['............', '............', '............', '....hhhh....', '...hHHhhh...', '...hoooOh...', '....eoeO....', '..LLsssSSS..', 'ooLLsssSSSOO', '...LsssSS...', '..pppppPPP..', '.ppp....PPP.', '.oo......OO.', '.oO......oO.', '.ww......ww.', 'kkK......kkK'],
  // 2 arms up
  ['.oo......OO.', '.oo.hhhh.OO.', '.oohHHhhhOO.', '.LLhoooOhSS.', '.LL.eoeO.SS.', '.LLLoooOSSS.', '..LLsssSSS..', '...LssssS...', '...LssssS...', '...LssssS...', '...ppppPP...', '...pp..PP...', '...oo..OO...', '...oO..oO...', '...ww..ww...', '..kkK..kkK..'],
  // 3 lunge
  ['....hhhh....', '...hHHhhh...', '...hoooOh...', '....eoeO....', '.....OO.....', '..LLsssSSS..', '.LLLsssSSSS.', 'oo.LssssS.OO', '...LssssS...', '...ppppPP...', '..ppp..PPP..', '.oo......OO.', 'oo........OO', 'ww........ww', 'kkK......kkK', '............'],
];

/** Extra poses for the READY-card heroes only (the in-game Athlete keeps its four): side-on plank and push-up (head right),
 *  a side-on running stride, a climber seen from behind, a dyno jump and a standing side stretch. Same map as ATH_MAP. */
export const HERO_POSES: Record<string, string[]> = {
  plank: ['................hhh...', '...............hHHhh..', '..ppPPPSsssssLLLhoooe.', 'kwppPPPSSsssssLLL.ooO.', 'k...............o.....', 'kk..............ooooo.'],
  pushup: ['................hhh...', '...............hHHhh..', '..ppPPPSsssssLLLhoooe.', 'kwppPPPSSsssssLLL.ooO.', 'k...............oO....', 'k...............oO....', 'kk.............ooOO...'],
  run: ['.....hhh....', '....hHHhh...', '....hooeo...', '....hoooO...', '.....oO.....', '...LLssS..o.', '..oLsssS.o..', '.o..sssSoo..', 'o...sssS....', '....ppPP....', '...ppp.PP...', '..pp....PP..', '..oo.....oO.', '.oo.......ow', '.w........kk', 'kk..........'],
  climb: ['........OO..', '........oO..', '...hhhh.oO..', '..hHHhhhoO..', '..hhhhhhS...', '...hhhhSS...', '.LLLsssSS...', 'oLLsssssSS..', 'o..ssssSS...', '...ssssSS...', '...ppppPP...', '..ppp..PPP..', '..oo....PPo.', '..oO.....oO.', '..ww.....ww.', '.kkK....kkK.'],
  dyno: ['.oo......OO.', '.oo......OO.', '..o.hhhh.O..', '..oohHHhhO..', '...LhoooOS..', '...LLeoeSS..', '....LoooSS..', '...LLsssSS..', '...LssssSS..', '...ppppPPP..', '..ppp..PPP..', '..oO....oO..', '..oo...oO...', '...ww..ww...', '..kkK.kkK...'],
  stretch: ['.........oo.', '........ooO.', '....hhhhoO..', '...hHHhhO...', '...hoooOh...', '....eoeOS...', '....oooSS...', '..LLsssSS...', '.oLLsssS....', '.o.LssssS...', '...ppppPP...', '..ppp..PPP..', '.pp......PP.', '.oo.......oO', '.ww.......ww', 'kkK.......kkK'],
};

/* ---------------- static backdrops for the workout micro-games (one image at depth 1; the games draw on top) ---------------- */
/** Hotel room: striped wallpaper, a dado rail over wainscot panels, a skirting board and a plank floor from `floorY`. */
export function roomTex(scene: Phaser.Scene, floorY = 372) {
  return canvasTex(scene, `wo_room_${floorY}`, 180, 320, ctx => {
    const F = Math.round(floorY / 2); R(ctx, 0, 0, 180, 320, PAL.night2);
    for (let x = 0; x < 180; x += 12) { R(ctx, x, 0, 6, F, PAL.night3); checker(ctx, x + 6, 0, 1, F, PAL.night3, 0); }   // wallpaper stripes
    bands(ctx, 0, 13, 180, 6, [PAL.night1, PAL.night2]);                                                                  // shadow under the HUD
    // a dado rail with darker wainscot panels below it (kept calm: the games draw their cues on this wall)
    const D = F - 34; R(ctx, 0, D, 180, 34, PAL.night1); for (let x = 4; x < 180; x += 30) { R(ctx, x, D + 6, 24, 22, PAL.night2); R(ctx, x, D + 6, 24, 1, PAL.ink); R(ctx, x, D + 27, 24, 1, PAL.night3); }
    R(ctx, 0, D - 3, 180, 3, PAL.earth1); R(ctx, 0, D - 3, 180, 1, PAL.earth2); R(ctx, 0, D, 180, 1, PAL.earth0);
    // skirting + floor planks
    R(ctx, 0, F - 3, 180, 3, PAL.earth0); R(ctx, 0, F - 3, 180, 1, PAL.earth1); R(ctx, 0, F, 180, 320 - F, PAL.earth1);
    for (let y = F + 2, i = 0; y < 320; y += 7, i++) { R(ctx, 0, y, 180, 1, PAL.earth0); for (let x = (i * 23) % 40; x < 180; x += 40) R(ctx, x, y - 6, 1, 6, PAL.earth0); R(ctx, 0, y + 1, 180, 1, PAL.earth2); }
    bands(ctx, 0, F, 180, 4, [PAL.earth0, PAL.earth1]);
  }, 2);
}
/** Climbing-gym wall: plywood panels with bolt grids and chalk dust. */
export function gymWallTex(scene: Phaser.Scene) {
  return canvasTex(scene, 'wo_gymwall', 180, 320, ctx => {
    R(ctx, 0, 0, 180, 320, PAL.gray0); const r = rng(11);
    for (let py = 0; py < 320; py += 64) for (let px = 0; px < 180; px += 60) {
      R(ctx, px, py, 60, 64, PAL.ink); R(ctx, px + 1, py + 1, 58, 62, PAL.gray0); R(ctx, px + 1, py + 1, 58, 1, PAL.gray1); R(ctx, px + 1, py + 1, 1, 62, PAL.gray1);
      for (let by = 8; by < 64; by += 12) for (let bx = 8; bx < 60; bx += 12) { P(ctx, px + bx, py + by, PAL.ink); P(ctx, px + bx + 1, py + by + 1, PAL.night3); }
      for (let k = 0; k < 10; k++) P(ctx, px + r.int(3, 56), py + r.int(3, 60), PAL.gray1);
    }
    checker(ctx, 0, 296, 180, 24, PAL.night3, 0); R(ctx, 0, 312, 180, 8, PAL.night3);   // crash pad at the bottom
  }, 2);
}
/** Open water from above: banded sea with ripple dashes and a lane rope. */
export function seaTex(scene: Phaser.Scene) {
  return canvasTex(scene, 'wo_sea', 180, 320, ctx => {
    R(ctx, 0, 0, 180, 320, PAL.sea1); checker(ctx, 0, 200, 180, 120, PAL.sea0, 0); R(ctx, 0, 280, 180, 40, PAL.sea0); checker(ctx, 0, 120, 180, 80, PAL.sea2, 1); for (let y = 120; y < 200; y += 2) R(ctx, 0, y, 180, 1, PAL.sea1); const r = rng(5);
    for (let k = 0; k < 120; k++) { const x = r.int(0, 176), y = r.int(14, 318); R(ctx, x, y, 3 + r.int(0, 3), 1, k % 3 ? PAL.sea2 : PAL.sea3); }
    for (let y = 14; y < 320; y += 6) { R(ctx, 8, y, 2, 3, (y / 6) % 2 ? PAL.red : PAL.white); R(ctx, 170, y, 2, 3, (y / 6) % 2 ? PAL.white : PAL.red); }   // lane ropes
  }, 2);
}
/** Ferrata rock: a 64 x 64 tile (scaled 2x) of fractured mountain limestone for a scrolling tileSprite: slanted lit facets over
 *  shadowed recesses, wavy bedding seams, branching cracks with a lit lip, and specks of lichen. Every mark wraps, so it tiles. */
export function rockTex(scene: Phaser.Scene) {
  const S = 64;
  return canvasTex(scene, 'wo_rock4', S, S, ctx => {
    const T = (x: number, y: number, w: number, h: number, c: number) => { for (const ox of [0, S, -S]) for (const oy of [0, S, -S]) R(ctx, x + ox, y + oy, w, h, c); };
    R(ctx, 0, 0, S, S, PAL.gray0); const r = rng(7);
    for (let k = 0; k < 6; k++) { const x = r.int(0, S - 1), y = r.int(0, S - 1), w = r.int(12, 22), h = r.int(5, 10);                 // facets: lit planes stepping down to the right (dithered body), a dark lip under each
      for (let j = 0; j < h; j++) { const ww = Math.max(1, w - j); if (!j) T(x, y, ww, 1, PAL.gray1); else for (let i = (j + x) & 1; i < ww; i += 2) T(x + j + i, y + j, 1, 1, PAL.gray1); }
      T(x + h, y + h, w, 1, PAL.night3); }
    for (const y0 of [14, 44]) for (let x = 0; x < S; x++) { const y = y0 + Math.round(Math.sin((x / S) * Math.PI * 2 + y0) * 2); T(x, y, 1, 1, PAL.night3); if (x % 3) T(x, y - 1, 1, 1, PAL.gray1); }   // bedding seams
    for (let k = 0; k < 3; k++) { let x = r.int(0, S - 1), y = r.int(0, S - 1); const n = r.int(12, 24);                                // cracks: a random walk downward with a lit lip
      for (let i = 0; i < n; i++) { T(x, y, 1, 1, PAL.night2); T(x - 1, y, 1, 1, PAL.gray1); y++; x += r.int(-1, 1); } }
    for (let k = 0; k < 8; k++) { const x = r.int(0, S - 2), y = r.int(0, S - 1); T(x, y, 2, 1, k % 3 ? PAL.grass0 : PAL.earth1); }       // lichen
  }, 2);
}
/* ---------------- READY-card hero vignettes: a 48 x 36 scene with the athlete in the game's pose, shown at 4x ---------------- */
type Scenery = 'room' | 'gym' | 'river' | 'sea' | 'trail' | 'street' | 'snow' | 'rock' | 'yard' | 'yoga';
/** id -> [scenery, pose]: a number is one of the in-game ATH_POSES, a string a HERO_POSES entry, 'swim' the top-down swimmer. */
const HERO: Record<string, [Scenery, number | string]> = {
  pushup: ['room', 'pushup'], plank: ['room', 'plank'], curls: ['room', 0], burpee: ['room', 1], squat: ['room', 1], sprint: ['room', 'run'], stretch: ['room', 'stretch'],
  boulderbeta: ['gym', 'climb'], dyno: ['gym', 'dyno'], riverstones: ['river', 'run'], swimbreath: ['sea', 'swim'], balance: ['yoga', 0], pose: ['yoga', 3],
  cityrun: ['street', 'run'], runner: ['trail', 'run'], woodchop: ['yard', 2], slalom: ['snow', 1], pinnacle: ['rock', 0], ferrata: ['rock', 'climb'],
};
function scenery(ctx: CanvasRenderingContext2D, k: Scenery) {
  const r = rng(k.length * 31);
  const sky = (stops: number[]) => bands(ctx, 0, 0, 48, 36, stops);
  switch (k) {
    case 'room': R(ctx, 0, 0, 48, 36, PAL.night2); for (let x = 0; x < 48; x += 6) R(ctx, x, 0, 3, 27, PAL.night3);
      R(ctx, 4, 4, 14, 12, PAL.ink); bands(ctx, 5, 5, 12, 10, [PAL.night0, PAL.dusk0, PAL.dusk1]); R(ctx, 10, 5, 1, 10, PAL.earth1); P(ctx, 14, 7, PAL.sun3, 2, 2);
      R(ctx, 0, 27, 48, 9, PAL.earth1); R(ctx, 0, 27, 48, 1, PAL.earth0); for (let y = 30; y < 36; y += 3) R(ctx, 0, y, 48, 1, PAL.earth0); R(ctx, 10, 31, 28, 3, PAL.dusk1); R(ctx, 10, 31, 28, 1, PAL.dusk2); break;
    case 'yoga': sky([PAL.dusk0, PAL.dusk1, PAL.dusk2, PAL.sun0, PAL.sun1]); P(ctx, 30, 18, PAL.sun3, 8, 4); P(ctx, 32, 16, PAL.sun3, 4, 2);
      R(ctx, 0, 26, 48, 10, PAL.grass0); R(ctx, 0, 26, 48, 1, PAL.grass1); R(ctx, 8, 31, 32, 3, PAL.sea1); R(ctx, 8, 31, 32, 1, PAL.sea2); break;
    case 'gym': R(ctx, 0, 0, 48, 36, PAL.gray0); for (let y = 2; y < 30; y += 6) for (let x = 2; x < 48; x += 6) P(ctx, x, y, PAL.night3);
      for (const [x, y, c] of [[6, 6, PAL.sun0], [38, 4, PAL.sky1], [8, 20, PAL.grass1], [40, 18, PAL.pink], [30, 26, PAL.sun2]] as const) { R(ctx, x, y, 4, 3, PAL.ink); R(ctx, x, y, 3, 2, c); }
      R(ctx, 0, 30, 48, 6, PAL.night3); checker(ctx, 0, 30, 48, 2, PAL.night2, 0); break;
    case 'river': sky([PAL.sky1, PAL.sky2]); R(ctx, 0, 12, 48, 4, PAL.grass1); R(ctx, 0, 16, 48, 20, PAL.sea1); for (let k2 = 0; k2 < 14; k2++) R(ctx, r.int(0, 44), r.int(18, 34), 3, 1, PAL.sea2);
      for (const x of [4, 38]) { R(ctx, x, 30, 8, 4, PAL.ink); R(ctx, x + 1, 30, 6, 3, PAL.gray1); R(ctx, x + 1, 30, 6, 1, PAL.gray2); } break;
    case 'sea': sky([PAL.sky1, PAL.sky2]); R(ctx, 0, 10, 48, 26, PAL.sea1); bands(ctx, 0, 22, 48, 14, [PAL.sea1, PAL.sea0]); for (let k2 = 0; k2 < 12; k2++) R(ctx, r.int(0, 44), r.int(12, 34), 3, 1, PAL.sea3); break;
    case 'trail': sky([PAL.sky0, PAL.sky1, PAL.sky2]); for (let x = 0; x < 48; x++) { const h = 8 + Math.round(Math.abs(Math.sin(x * 0.18)) * 8); R(ctx, x, 26 - h, 1, h, PAL.night3); }
      R(ctx, 0, 26, 48, 10, PAL.grass1); R(ctx, 0, 30, 48, 6, PAL.earth2); R(ctx, 0, 30, 48, 1, PAL.earth3); R(ctx, 34, 26, 7, 4, PAL.ink); R(ctx, 35, 26, 5, 3, PAL.gray1); break;
    case 'street': sky([PAL.night1, PAL.dusk0]); for (let x = 0; x < 48; x += 9) { const h = 10 + r.int(0, 12); R(ctx, x, 24 - h, 8, h, PAL.night0); for (let y = 26 - h; y < 22; y += 3) if (r.chance(0.5)) P(ctx, x + 2 + r.int(0, 3), y, PAL.sun2); }
      R(ctx, 0, 24, 48, 12, PAL.gray0); for (let x = 2; x < 48; x += 6) R(ctx, x, 30, 4, 2, PAL.white); R(ctx, 0, 24, 48, 1, PAL.gray1); break;
    case 'snow': sky([PAL.sky1, PAL.sky2, PAL.sky3]); for (let x = 0; x < 48; x++) { const h = 6 + Math.round((1 - Math.abs(x - 24) / 24) * 12); R(ctx, x, 22 - h, 1, h, PAL.gray2); P(ctx, x, 22 - h, PAL.white); }
      R(ctx, 0, 22, 48, 14, PAL.white); checker(ctx, 0, 30, 48, 6, PAL.sky3, 0); for (const x of [6, 40]) { R(ctx, x, 18, 1, 12, PAL.ink); R(ctx, x - 2, 18, 3, 3, x < 20 ? PAL.red : PAL.sky0); } break;
    case 'rock': sky([PAL.sky0, PAL.sky1, PAL.sky2]);                                                              // a via ferrata: far snowy peaks, a pine valley, and a limestone face with a steel cable and rungs
      for (let x = 0; x < 48; x++) { const h = 10 + Math.round(Math.abs(((x + 6) % 24) - 12) * 0.9); R(ctx, x, 24 - h, 1, h, PAL.gray1); if (h > 17) R(ctx, x, 24 - h, 1, 3, PAL.white); else P(ctx, x, 24 - h, PAL.gray2); }
      R(ctx, 0, 24, 48, 12, PAL.grass0); for (let x = 1; x < 48; x += 4) { R(ctx, x + 1, 21, 1, 3, PAL.grass0); R(ctx, x, 23, 3, 2, PAL.grass0); P(ctx, x + 1, 21, PAL.grass1); }
      for (let y = 0; y < 36; y++) { const e = 30 + Math.round(Math.sin(y * 0.4) * 2) - Math.floor(y / 9); R(ctx, 0, y, e, 1, PAL.gray0); R(ctx, e, y, 1, 1, PAL.ink); R(ctx, e - 2, y, 2, 1, PAL.night3); }
      for (let k2 = 0; k2 < 7; k2++) { const x = 2 + r.int(0, 20), y = 2 + k2 * 5; R(ctx, x, y, 6, 1, PAL.gray2); R(ctx, x + 1, y + 1, 5, 1, PAL.gray1); R(ctx, x + 2, y + 2, 4, 1, PAL.night3); }   // lit ledges
      for (let k2 = 0; k2 < 3; k2++) { let x = 6 + k2 * 8; for (let y = 0; y < 36; y += 2) { P(ctx, x, y, PAL.night2); x += r.int(-1, 1); } }
      for (let x = 0; x < 30; x++) P(ctx, x, 30 - Math.round(x * 0.7), PAL.gray2);                                     // the cable, rising to the right
      for (const [x, y] of [[4, 24], [12, 18], [20, 13]] as const) { R(ctx, x, y, 4, 1, PAL.ink); R(ctx, x, y - 1, 4, 1, PAL.gray2); P(ctx, x, y + 1, PAL.ink); P(ctx, x + 3, y + 1, PAL.ink); }   // iron rungs
      break;
    case 'yard': sky([PAL.sky1, PAL.sky2]); for (let x = 0; x < 48; x += 8) { R(ctx, x + 2, 8, 4, 18, PAL.grass0); R(ctx, x, 6, 8, 8, PAL.grass1); R(ctx, x + 1, 6, 3, 2, PAL.grass2); }
      R(ctx, 0, 26, 48, 10, PAL.grass1); R(ctx, 0, 26, 48, 1, PAL.grass2); R(ctx, 32, 24, 10, 7, PAL.ink); R(ctx, 33, 24, 8, 5, PAL.earth2); R(ctx, 33, 24, 8, 1, PAL.earth3); break;
  }
}
/** Hero vignette texture for a micro-game id (or 'ferrata'): 50 x 38 with its ink frame, for frame.intro's hero slot at scale 3. */
export function heroTex(scene: Phaser.Scene, id: string) {
  const [k, pose] = HERO[id] ?? HERO.curls; const key = `wo_hero_${id}`;
  return canvasTex(scene, key, 50, 38, ctx => {
    R(ctx, 0, 0, 50, 38, PAL.ink); ctx.save(); ctx.translate(1, 1); ctx.beginPath(); ctx.rect(0, 0, 48, 36); ctx.clip(); scenery(ctx, k);
    if (pose === 'swim') { const sw = sprCanvas(SWIM_A, SWIM_MAP, 1, { shade: true }); ctx.drawImage(sw, 24 - Math.floor(sw.width / 2), 9); for (let k2 = 0; k2 < 5; k2++) R(ctx, 13 + k2 * 5, 31 + (k2 % 2), 3, 1, PAL.sea3); }   // freestyle from above
    else {
      const fig = sprCanvas(typeof pose === 'number' ? ATH_POSES[pose] : HERO_POSES[pose], ATH_MAP, 1, { shade: typeof pose === 'string' });
      const fy = pose === 'climb' ? (k === 'rock' ? 8 : 6) : 36 - fig.height - (k === 'room' || k === 'yoga' ? 2 : 3), fx = pose === 'climb' && k === 'rock' ? 4 : 24 - Math.floor(fig.width / 2);
      ctx.drawImage(fig, fx, fy); if (k === 'sea') { bands(ctx, 0, 26, 48, 10, [PAL.sea1, PAL.sea0]); R(ctx, 14, 26, 20, 1, PAL.sea3); }
    }
    ctx.restore(); R(ctx, 1, 1, 48, 1, PAL.gray1); R(ctx, 1, 1, 1, 36, PAL.gray1);   /* a lit inner edge, like the card frame */
  });
}

/** The swimmer from above (freestyle, head up the screen): frame 0 left arm reaching, 1 right arm reaching. c cap, o skin, s suit, p trunks, f kick foam. */
export const SWIM_MAP: Record<string, number> = { c: PAL.red, C: PAL.sun0, o: PAL.earth3, O: PAL.earth2, s: PAL.sky0, S: PAL.night3, p: PAL.night2, P: PAL.night1, f: PAL.white };
const SWIM_A = ['.oo.........', '.oo.........', '.oo.........', '..o.cccc....', '..o.cCcc....', '..oocccc....', '...osssss...', '...ossssso..', '....sssso...', '....sssSo...', '....sssSo...', '....sssSoo..', '....pppP....', '....pppP....', '....oo.O....', '....oo.O....', '...oo..OO...', '...oo...O...', '..ff....ff..', '...f....f...'];
export function swimTex(scene: Phaser.Scene) { return [spr(scene, 'wo_swim0', SWIM_A, SWIM_MAP, 4, { shade: true }), spr(scene, 'wo_swim1', SWIM_A.map(r => [...r].reverse().join('')), SWIM_MAP, 4, { shade: true })]; }

/** Kitchen: a tiled backsplash with a shelf (the dish shows off on it at y ~ 236), then a butcher-block counter from y 300. 2x. */
export function kitchenTex(scene: Phaser.Scene) {
  return canvasTex(scene, 'ck_kitchen', 180, 320, ctx => {
    R(ctx, 0, 0, 180, 150, PAL.night3);
    for (let y = 14, row = 0; y < 118; y += 10, row++) for (let x = (row % 2) * -5; x < 180; x += 10) { R(ctx, x, y, 9, 9, PAL.night2); R(ctx, x, y, 9, 1, PAL.gray0); R(ctx, x, y, 1, 9, PAL.gray0); R(ctx, x + 8, y + 1, 1, 8, PAL.night1); R(ctx, x + 1, y + 8, 8, 1, PAL.night1); }   // tiles, lit top-left
    bands(ctx, 0, 13, 180, 4, [PAL.night1, PAL.night2]);
    R(ctx, 0, 118, 180, 6, PAL.earth2); R(ctx, 0, 118, 180, 1, PAL.earth3); R(ctx, 0, 123, 180, 1, PAL.earth0); R(ctx, 0, 124, 180, 3, PAL.night1);   // the shelf the dish sits on
    for (const x of [14, 160]) { R(ctx, x, 124, 4, 8, PAL.ink); R(ctx, x + 1, 124, 2, 6, PAL.gray1); }   // brackets
    R(ctx, 0, 127, 180, 23, PAL.night2); checker(ctx, 0, 127, 180, 23, PAL.night3, 0);
    // counter: an edge strip, then butcher-block staves
    R(ctx, 0, 150, 180, 4, PAL.earth3); R(ctx, 0, 150, 180, 1, PAL.sun3); R(ctx, 0, 154, 180, 2, PAL.earth0);
    for (let x = 0, k = 0; x < 180; x += 15, k++) { R(ctx, x, 156, 15, 164, k % 2 ? PAL.earth1 : PAL.earth2); R(ctx, x, 156, 1, 164, PAL.earth0); for (let y = 160 + (k * 7) % 11; y < 320; y += 19) R(ctx, x + 3 + (k % 3) * 3, y, 5, 1, k % 2 ? PAL.earth0 : PAL.earth1); }
  }, 2);
}

/** Give a label a dialog plate behind it that follows setText / setPosition (the plate is a Graphics one depth below, tagged for the audit). */
export function plate<T extends Phaser.GameObjects.GameObject>(scene: Phaser.Scene, t: T, fill: number = PAL.night1, padX = 8, padY = 5): T {
  const l = t as any, g = scene.add.graphics().setDepth((l.depth ?? 0) - 0.1);
  const redraw = () => { g.clear(); g.setPosition(l.x, l.y).setAlpha(l.alpha).setVisible(l.visible).setScrollFactor(l.scrollFactorX ?? 1, l.scrollFactorY ?? 1); if (!String(l.text ?? '').trim()) { (g as any).__rect = undefined; return; } const b = l.getBounds(), rx = Math.floor(b.x - l.x) - padX, ry = Math.floor(b.y - l.y) - padY, rw = Math.ceil(b.width) + 2 * padX, rh = Math.ceil(b.height) + 2 * padY;
    g.fillStyle(PAL.ink, 0.9).fillRect(rx + 2, ry + 2, rw, rh); g.fillStyle(PAL.ink).fillRect(rx, ry, rw, rh); g.fillStyle(fill).fillRect(rx + 1, ry + 1, rw - 2, rh - 2); g.fillStyle(PAL.night3).fillRect(rx + 2, ry + 1, rw - 4, 1); (g as any).__rect = { x: rx, y: ry, w: rw, h: rh }; };
  for (const k of ['setText', 'setPosition', 'setAlpha', 'setVisible']) { const f = l[k].bind(l); l[k] = (...a: any[]) => { f(...a); redraw(); return l; }; }
  scene.events.on('prerender', redraw); l.once('destroy', () => { scene.events.off('prerender', redraw); g.destroy(); }); redraw(); l.__plate = g; return t;
}

/** Kite beach backdrop (sky to the waterline at y 312): banded sky with dithered seams, a sun, a far headland and palms. 2x. */
export function kiteSkyTex(scene: Phaser.Scene) {
  return canvasTex(scene, 'kb_sky', 180, 160, ctx => {
    const st = [PAL.sky0, PAL.sky1, PAL.sky1, PAL.sky2, PAL.sky3]; st.forEach((c, i) => { R(ctx, 0, 13 + i * 28, 180, 28, c); if (i) checker(ctx, 0, 13 + i * 28, 180, 2, st[i - 1], 0); });
    for (let k = 0; k < 3; k++) { const y = 30 + k * 9, x = 20 + k * 50; R(ctx, x, y, 22, 3, PAL.white); R(ctx, x + 4, y - 2, 12, 2, PAL.white); R(ctx, x + 2, y + 3, 20, 1, PAL.sky3); }   // clouds
    for (let y = -14; y <= 14; y++) { const hw = Math.round(Math.sqrt(196 - y * y)); R(ctx, 145 - hw, 60 + y, hw * 2, 1, Math.abs(y) > 10 || hw > 11 ? PAL.sun2 : PAL.sun3); }   // sun
    for (let x = 0; x < 180; x++) { const h = Math.round(10 + Math.sin(x * 0.05) * 6 + Math.sin(x * 0.17) * 2); R(ctx, x, 150 - h, 1, h, x < 110 ? PAL.dusk1 : PAL.sky0); }   // far headland
    R(ctx, 0, 144, 180, 12, PAL.earth3); R(ctx, 0, 144, 180, 1, PAL.sun3); checker(ctx, 0, 150, 180, 6, PAL.earth2, 0);   // beach
    for (let i = 0; i < 5; i++) { const x = 14 + i * 39; R(ctx, x, 132, 2, 14, PAL.earth1); R(ctx, x, 132, 1, 14, PAL.earth2); for (const [dx, dy, w] of [[-7, -2, 7], [2, -2, 7], [-5, -4, 5], [1, -4, 5], [-8, 0, 4], [6, 0, 4]]) R(ctx, x + dx, 132 + dy, w, 2, dy === -4 ? PAL.grass1 : PAL.grass0); }   // palms
    R(ctx, 0, 156, 180, 4, PAL.sea2); R(ctx, 0, 156, 180, 1, PAL.sea3);
  }, 2);
}
/** Kite READY-card hero: the rider on the water under a C-kite, 64 x 46 (shown at 3x). */
export function kiteHeroTex(scene: Phaser.Scene, rider: HTMLCanvasElement) {
  return canvasTex(scene, 'kb_hero', 66, 48, ctx => {
    R(ctx, 0, 0, 66, 48, PAL.ink); ctx.save(); ctx.translate(1, 1);
    bands(ctx, 0, 0, 64, 30, [PAL.sky0, PAL.sky1, PAL.sky2]); R(ctx, 0, 30, 64, 16, PAL.sea1); checker(ctx, 0, 30, 64, 2, PAL.sea2, 0); R(ctx, 0, 40, 64, 6, PAL.sea0);
    for (let k = 0; k < 6; k++) R(ctx, 4 + k * 11, 34 + (k % 2) * 3, 4, 1, PAL.sea3);
    for (let x = -9; x <= 9; x++) { const y = 6 + Math.round((x * x) / 18); R(ctx, 14 + x, y, 1, 4, PAL.red); P(ctx, 14 + x, y - 1, PAL.ink); P(ctx, 14 + x, y + 4, PAL.ink); }   // the kite, leading edge up
    for (const x of [-4, 4]) P(ctx, 14 + x, 8, PAL.sun2, 1, 2);
    ctx.drawImage(rider, 38 - Math.floor(rider.width / 2), 12);
    for (let k = 0; k < 14; k++) { P(ctx, 5 + k * 1.6, 15 + k * 1.1, PAL.gray2); P(ctx, 23 + k * 0.9, 15 + k * 1.1, PAL.gray2); }   // the lines
    ctx.restore(); R(ctx, 1, 1, 64, 1, PAL.gray1); R(ctx, 1, 1, 1, 46, PAL.gray1);
  }, 1);
}
