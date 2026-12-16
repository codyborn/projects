import Phaser from 'phaser';
import { PAL } from '../../core/palette';
import { pixTexture } from '../_shared';
import { px, P, outline, lighter, darker } from '../../art/pixel';

/** Char-map sprite with a 1px ink outline around the silhouette. */
function olTex(scene: Phaser.Scene, key: string, rows: string[], map: Record<string, number>) {
  if (scene.textures.exists(key)) return key; const w = Math.max(...rows.map(r => r.length)) + 2, h = rows.length + 2;
  return px(scene, key, w, h, ctx => { rows.forEach((r, y) => [...r].forEach((c, x) => { if (map[c] !== undefined) P(ctx, x + 1, y + 1, map[c]); })); outline(ctx, w, h, PAL.ink); });
}
/** The diver's rows dressed up: a lit top line on the wetsuit, a shaded belly, a lit tank, two-pixel fins with a dark edge. */
function dress(rows: string[]) {
  return rows.map((r, y) => {
    let out = r; if (y === 7) out = out.replace(/b/g, 'l'); if (y === 10) out = out.replace(/b/g, 'D'); if (y === 4 || y === 3) out = out.replace(/y/g, y === 4 ? 'Y' : 'y');
    return [...out].map((c, x) => c === '.' && (out[x - 1] === 'f') ? 'F' : c).join('');
  });
}
/** Crisp pixel primitives for Graphics (no anti-aliased paths): a disc by rows, a thick stepped line. */
export function disc(g: Phaser.GameObjects.Graphics, cx: number, cy: number, r: number) { cx = Math.round(cx); cy = Math.round(cy); for (let y = -r; y <= r; y++) { const hw = Math.floor(Math.sqrt(r * r - y * y) + 0.5); g.fillRect(cx - hw, cy + y, hw * 2 + 1, 1); } }
export function pline(g: Phaser.GameObjects.Graphics, x0: number, y0: number, x1: number, y1: number, w = 1) { const n = Math.max(1, Math.ceil(Math.max(Math.abs(x1 - x0), Math.abs(y1 - y0)))); for (let i = 0; i <= n; i++) g.fillRect(Math.round(x0 + (x1 - x0) * i / n - w / 2), Math.round(y0 + (y1 - y0) * i / n - w / 2), w, w); }
export function ring(g: Phaser.GameObjects.Graphics, cx: number, cy: number, r: number, dash = 1) { const n = Math.max(8, Math.round(r * 2 * Math.PI / 2)); for (let i = 0; i < n; i += dash) { const a = i / n * Math.PI * 2; g.fillRect(Math.round(cx + Math.cos(a) * r), Math.round(cy + Math.sin(a) * r), 1, 1); } }

/** Seeded rng (mulberry32) so a dive is repeatable for a given city + seed. */
export function rng32(seed: number) {
  let a = (seed >>> 0) || 1;
  return () => { a |= 0; a = (a + 0x6d2b79f5) | 0; let t = Math.imul(a ^ (a >>> 15), 1 | a); t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return ((t ^ (t >>> 14)) >>> 0) / 4294967296; };
}

/** The reef is a world about three screens wide and two tall; the camera follows the diver. */
export const WW = 1080, WH = 1200;
export const SAND_Y = WH - 60;       /* top of the sand */
export const HUD_H = 26;

/** Pixel sprites: diver (2 frames: fins up / down), lionfish (2 frames), reef fish, spear tip. */
export function buildScubaSprites(scene: Phaser.Scene) {
  const M = { l: PAL.sky0, D: PAL.night2, Y: PAL.sun3, F: PAL.dusk2, k: PAL.ink, b: PAL.night3, s: PAL.gray2, f: PAL.sun0, y: PAL.sun2, w: PAL.white, t: PAL.sea3, r: PAL.red, m: PAL.dusk2, p: PAL.pink, d: PAL.dusk1, n: PAL.neon, g: PAL.gray1, o: PAL.sun1, e: PAL.earth3 };
  /* diver, 28x18 drawn at 3x: dark wetsuit, hooded head with a lighter visor, regulator hose to a yellow tank on the back
     (valve visible), two legs from hip to fin (near leg in the wetsuit colour, far leg darker), spear gun held forward.
     Three frames of flutter kick (near leg up / both level / near leg down); the scene ping-pongs 0-1-2-1. Faces right. */
  olTex(scene, 'sc_diver0', dress([
    'f...........................',
    'ff..........................',
    '.f..........................',
    '.fb.....oooooooooo..........',
    '..bb...oyyyyyyyyyyss........',
    '...bb..oyyyyyyyyyys.g.......',
    '....bb..oooooooooo...g......',
    '.....bbbnbbbnbbbnbbbnbbkttw.',
    '.....bbbbbbbbbbbbbbbbbbkttt.',
    '.....bbbbbbbbbbbbbbbbbbbeee.',
    '.....bbbbbbbbbbbbbbbbbbbkkb.',
    '....kk.............bbbbbb...',
    '...kk.................sssssw',
    '..kk...................bb...',
    '.fk.........................',
    '.f..........................',
    'ff..........................',
    'f...........................',
  ]), M);
  olTex(scene, 'sc_diver1', dress([
    '............................',
    '............................',
    '............................',
    '........oooooooooo..........',
    '.......oyyyyyyyyyyss........',
    '.......oyyyyyyyyyys.g.......',
    '........oooooooooo...g......',
    'fbbbbbbbnbbbnbbbnbbbnbbkttw.',
    'fbbbbbbbbbbbbbbbbbbbbbbkttt.',
    '....kbbbbbbbbbbbbbbbbbbbeee.',
    'fkkkkbbbbbbbbbbbbbbbbbbbkkb.',
    'fkkk...............bbbbbb...',
    '......................sssssw',
    '.......................bb...',
    '............................',
    '............................',
    '............................',
    '............................',
  ]), M);
  olTex(scene, 'sc_diver2', dress([
    'f...........................',
    'ff..........................',
    '.f..........................',
    '.fk.....oooooooooo..........',
    '..kk...oyyyyyyyyyyss........',
    '...kk..oyyyyyyyyyys.g.......',
    '....kk..oooooooooo...g......',
    '.....bbbnbbbnbbbnbbbnbbkttw.',
    '.....bbbbbbbbbbbbbbbbbbkttt.',
    '.....bbbbbbbbbbbbbbbbbbbeee.',
    '.....bbbbbbbbbbbbbbbbbbbkkb.',
    '....bb.............bbbbbb...',
    '...bb.................sssssw',
    '..bb...................bb...',
    '.fb.........................',
    '.f..........................',
    'ff..........................',
    'f...........................',
  ]), M);
  /* lionfish, 28x20 (drawn at 2x = 56x40, roughly the 25 px danger halo): maroon/white banded body, a tall crest of separate dorsal
     rays, a feathered pectoral fan spreading down and back, a fanned tail, a dark bar through the eye, a down-turned mouth.
     Frame 0 fins flared, frame 1 relaxed; the dead frame is the same silhouette gone grey. Faces right; the scene mirrors it. */
  pixTexture(scene, 'sc_lion0', [
    '............................',
    '.............w..............',
    '...........w.d.w............',
    '.w.........d.d.d............',
    '..d......w.d.d.d.w..........',
    '...d.....d.d.d.d.d..........',
    '....d....d.d.d.d.d.w........',
    'wd.mmmmm..rrwrrwrrwd........',
    '..dmmmmm.wrrwrrwrrwrrrk.....',
    '...mmmmmrwrrwrrwrrwrrwkwr...',
    'wddmmmmmrwrrwrrwrrwrrrkrrr..',
    '...mmmmmrwrrwrrwrrwrrrrrk...',
    '..dmmmmm.wrrwrrwrrwrrrr..k..',
    'wd.mmmmm..rrdrdwdrdddd......',
    '....d......d.d..d.d.d.dd....',
    '...d......d.d...d.d..d..dd..',
    '..d.....dd..d...d.d..d....w.',
    '.w.....d...d...d...d..d.....',
    '......d...d....d...d...w....',
    '.....w...w.....w...w........',
  ], M, 1);
  pixTexture(scene, 'sc_lion1', [
    '.............w..............',
    '...........w.d.w............',
    '...........d.d.d............',
    '.........w.d.d.d.w..........',
    '.w.......d.d.d.d.d..........',
    '..d......d.d.d.d.d.w........',
    '...d.....d.d.d.d.d.d........',
    'wd.mmmmm..rrwrrwrrwd........',
    '..dmmmmm.wrrwrrwrrwrrrk.....',
    '...mmmmmrwrrwrrwrrwrrwkwr...',
    'wddmmmmmrwrrwrrwrrwrrrkrrr..',
    '...mmmmmrwrrwrrwrrwrrrrrk...',
    '..dmmmmm.wrrwrrwrrwrrrr..k..',
    'wd.mmmmm..rrdrdwdrddd.......',
    '...d.......d.d..d.d.ddd.....',
    '..d.......d..d.d..d.d..dd...',
    '.w.......d..d..d..d..d...w..',
    '........d..d...d..d..d......',
    '.......d...d..d...d...w.....',
    '......w...w...w...w.........',
  ], M, 1);
  pixTexture(scene, 'sc_lion_dead', [
    '.............w..............',
    '...........w.d.w............',
    '...........d.d.d............',
    '.........w.d.d.d.w..........',
    '.w.......d.d.d.d.d..........',
    '..d......d.d.d.d.d.w........',
    '...d.....d.d.d.d.d.d........',
    'wd.mmmmm..rrwrrwrrwd........',
    '..dmmmmm.wrrwrrwrrwrrrk.....',
    '...mmmmmrwrrwrrwrrwrrwkwr...',
    'wddmmmmmrwrrwrrwrrwrrrkrrr..',
    '...mmmmmrwrrwrrwrrwrrrrrk...',
    '..dmmmmm.wrrwrrwrrwrrrr..k..',
    'wd.mmmmm..rrdrdwdrddd.......',
    '...d.......d.d..d.d.ddd.....',
    '..d.......d..d.d..d.d..dd...',
    '.w.......d..d..d..d..d...w..',
    '........d..d...d..d..d......',
    '.......d...d..d...d...w.....',
    '......w...w...w...w.........',
  ], { ...M, r: PAL.gray1, m: PAL.gray0, w: PAL.gray2, d: PAL.gray0, k: PAL.ink }, 1);
  const fish = (key: string, c: number) => olTex(scene, key, ['....LL.....', '..LLLLLL..L', '.LkLccccLLc', 'LLccccccccc', '.cccccccc.c', '..dddddd..d'], { L: lighter(c), c, d: darker(c), k: PAL.ink });
  fish('sc_fish_y', PAL.sun2); fish('sc_fish_t', PAL.sea2); fish('sc_fish_p', PAL.pink);
  pixTexture(scene, 'sc_tip', ['s', 's', 'w'], M, 1);
}

export type Coral = { x: number; y: number; w: number; h: number; kind: 'brain' | 'fan' | 'branch' | 'rock' | 'anemone'; color: number };

/** Lay out the reef across the world: a wall on the right edge, clumps along the sand, ledges and bommies mid-water. */
export function layoutReef(rand: () => number, murky: boolean): Coral[] {
  const out: Coral[] = [];
  const kinds: Coral['kind'][] = ['brain', 'fan', 'branch', 'rock', 'anemone'];
  const cols = [PAL.dusk3, PAL.sun0, PAL.sun2, PAL.pink, PAL.dusk2, PAL.sun1];
  /* the wall */
  for (let y = HUD_H + 60; y < SAND_Y; y += 46 + Math.floor(rand() * 18)) out.push({ x: WW - 48 - rand() * 18, y, w: 66 + rand() * 20, h: 40 + rand() * 16, kind: 'rock', color: PAL.gray0 });
  for (let i = 0; i < 12; i++) out.push({ x: WW - 50 - rand() * 12, y: HUD_H + 90 + i * 88 + rand() * 20, w: 22 + rand() * 10, h: 22 + rand() * 12, kind: kinds[Math.floor(rand() * 3)], color: cols[Math.floor(rand() * cols.length)] });
  /* clumps along the sand */
  let x = 18;
  while (x < WW - 100) { const w = 34 + rand() * 30, h = 26 + rand() * 30; out.push({ x, y: SAND_Y - h + 6, w, h, kind: kinds[Math.floor(rand() * kinds.length)], color: cols[Math.floor(rand() * cols.length)] }); x += w + 6 + rand() * 30; }
  /* mid-water bommies and ledges to hide behind: one per ~150 px of width, staggered in height */
  for (let i = 0; i < 9; i++) {
    const bx = 60 + i * 110 + rand() * 60, by = HUD_H + 120 + rand() * (SAND_Y - HUD_H - 300); const bw = 50 + rand() * 30, bh = 40 + rand() * 20;
    out.push({ x: bx, y: by, w: bw, h: bh, kind: 'rock', color: PAL.gray0 });
    out.push({ x: bx + 8, y: by - 18, w: 36, h: 26, kind: murky ? 'branch' : kinds[Math.floor(rand() * 3)], color: cols[Math.floor(rand() * cols.length)] });
    if (rand() < 0.5) out.push({ x: bx + bw - 14, y: by - 12, w: 20, h: 18, kind: 'anemone', color: cols[Math.floor(rand() * cols.length)] });
  }
  return out;
}

/** Draw coral shapes into a graphics layer (static, drawn once), crisp: stepped rows and pixel lines, lit from the top left. */
export function drawCoral(g: Phaser.GameObjects.Graphics, c: Coral, rand: () => number) {
  const col = c.color, lt = lighter(col), dk = darker(col); const x0 = Math.round(c.x), y0 = Math.round(c.y), w = Math.round(c.w), h = Math.round(c.h);
  switch (c.kind) {
    case 'rock': {   // a stepped boulder: ink rim, lit top band, shaded base, speckles
      const rows = (fill: number, ins: number, dy: number) => { for (let y = 0; y < h; y++) { const e = Math.max(0, 6 - y) + Math.max(0, y - (h - 5)); g.fillStyle(fill).fillRect(x0 + e + ins, y0 + y + dy, Math.max(1, w - 2 * e - 2 * ins), 1); } };
      rows(PAL.ink, 0, 0); rows(dk, 1, 0); rows(col, 2, -1); g.fillStyle(PAL.gray1).fillRect(x0 + 8, y0 + 1, w - 18, 2).fillRect(x0 + 5, y0 + 3, 3, 3);
      for (let i = 0; i < 5; i++) g.fillStyle(i % 2 ? PAL.gray1 : PAL.night2).fillRect(Math.round(x0 + 6 + rand() * (w - 14)), Math.round(y0 + 6 + rand() * (h - 14)), 2, 2);
      if (h > 20) g.fillStyle(PAL.grass0).fillRect(x0 + 6, y0 + 2, 4, 2).fillRect(x0 + w - 16, y0 + 3, 6, 2);   // a little algae on top
      break; }
    case 'brain': {
      const cx = x0 + w / 2, cy = y0 + h / 2; const rx = w / 2, ry = h / 2;
      for (let y = -ry; y <= ry; y++) { const hw = Math.round(rx * Math.sqrt(Math.max(0, 1 - (y / ry) ** 2))); g.fillStyle(PAL.ink).fillRect(Math.round(cx - hw - 1), Math.round(cy + y), hw * 2 + 2, 1); g.fillStyle(y < -ry * 0.4 ? lt : y > ry * 0.5 ? dk : col).fillRect(Math.round(cx - hw), Math.round(cy + y), hw * 2, 1); }
      for (let i = 0; i < 4; i++) { const yy = Math.round(y0 + 5 + i * (h - 10) / 3); for (let xx = 4; xx < w - 4; xx += 2) { const y2 = yy + Math.round(Math.sin(xx / 4 + i) * 2); if (Math.abs(y2 - cy) < ry - 2 && Math.abs(x0 + xx - cx) < rx * Math.sqrt(Math.max(0, 1 - ((y2 - cy) / ry) ** 2)) - 2) g.fillStyle(dk).fillRect(x0 + xx, y2, 2, 1); } }
      break; }
    case 'fan': {
      const cx = x0 + w / 2, by = y0 + h; g.fillStyle(dk);
      for (let i = -3; i <= 3; i++) { const a = -Math.PI / 2 + i * 0.22; pline(g, cx, by, cx + Math.cos(a) * h, by + Math.sin(a) * h, 2); }
      g.fillStyle(col); for (let r = 8; r < h; r += 6) for (let a = -0.7; a <= 0.7; a += 1.6 / r) g.fillRect(Math.round(cx + Math.cos(-Math.PI / 2 + a) * r), Math.round(by + Math.sin(-Math.PI / 2 + a) * r), 1, 1);
      g.fillStyle(lt); for (let r = 10; r < h; r += 12) for (let a = -0.5; a <= 0; a += 2 / r) g.fillRect(Math.round(cx + Math.cos(-Math.PI / 2 + a) * r), Math.round(by + Math.sin(-Math.PI / 2 + a) * r), 1, 1);
      g.fillStyle(PAL.earth0).fillRect(Math.round(cx) - 2, by - 3, 5, 3);
      break; }
    case 'branch': {
      const cx = x0 + w / 2, by = y0 + h;
      const arm = (ax: number, ay: number, a: number, len: number, d: number) => { const x1 = ax + Math.cos(a) * len, y1 = ay + Math.sin(a) * len; g.fillStyle(d ? col : dk); pline(g, ax, ay, x1, y1, Math.max(1, 4 - d)); if (d === 3) g.fillStyle(lt).fillRect(Math.round(x1) - 1, Math.round(y1) - 1, 2, 2); if (d < 3) { arm(x1, y1, a - 0.5 - rand() * 0.3, len * 0.65, d + 1); arm(x1, y1, a + 0.5 + rand() * 0.3, len * 0.65, d + 1); } };
      arm(cx, by, -Math.PI / 2, c.h * 0.55, 0);
      break; }
    case 'anemone': {
      const cx = x0 + w / 2, by = y0 + h; g.fillStyle(PAL.ink).fillRect(Math.round(cx - w * 0.35) - 1, by - 9, Math.round(w * 0.7) + 2, 8); g.fillStyle(dk).fillRect(Math.round(cx - w * 0.35), by - 8, Math.round(w * 0.7), 6);
      for (let i = 0; i < 9; i++) { const a = -Math.PI / 2 + (i - 4) * 0.16; const len = c.h * (0.6 + rand() * 0.4); const tx = cx + Math.cos(a) * len, ty = by - 6 + Math.sin(a) * len; g.fillStyle(col); pline(g, cx, by - 6, tx, ty, 2); g.fillStyle(PAL.white).fillRect(Math.round(tx) - 1, Math.round(ty) - 1, 2, 2); }
      break; }
  }
}

/** Water background over the whole world: gradient bands, dithered transitions, sand. Murky water (Miami) is greener and dimmer. */
export function drawWater(g: Phaser.GameObjects.Graphics, murky: boolean) {
  const bands = murky ? [PAL.sea1, PAL.sea1, PAL.sea0, PAL.sea0, PAL.night2, PAL.night2] : [PAL.sea2, PAL.sea1, PAL.sea1, PAL.sea0, PAL.sea0, PAL.night2];
  const bh = (SAND_Y - HUD_H) / bands.length;
  bands.forEach((c, i) => g.fillStyle(c).fillRect(0, HUD_H + i * bh, WW, bh + 1));
  bands.forEach((c, i) => { if (!i) return; const y0 = HUD_H + i * bh; g.fillStyle(bands[i - 1]); for (let x = 0; x < WW; x += 4) for (let k = 0; k < 3; k++) if (((x >> 2) + k) % 2 === 0) g.fillRect(x, y0 + k * 3, 2, 2); });
  g.fillStyle(murky ? PAL.earth2 : PAL.earth3).fillRect(0, SAND_Y, WW, WH - SAND_Y); g.fillStyle(murky ? PAL.earth1 : PAL.earth2, 0.6); for (let x = 0; x < WW; x += 9) g.fillRect(x + ((x / 9) % 2) * 3, SAND_Y + 6 + ((x / 9) % 3) * 9, 5, 1);
  g.fillStyle(PAL.sea3, murky ? 0.15 : 0.35).fillRect(0, SAND_Y, WW, 2);
  g.fillStyle(PAL.sky3, 0.15).fillRect(0, HUD_H, WW, 3);   /* the surface */
}

/** Light shafts: a slanted wedge of sparse ordered-dither pixels (opaque sky3, thinning with depth) instead of alpha
 *  blends, so the water stays on-palette. One texture, an image per shaft; drawRays only sways them by whole pixels. */
const BAYER = [0, 8, 2, 10, 12, 4, 14, 6, 3, 11, 1, 9, 15, 7, 13, 5];
export function buildRays(scene: Phaser.Scene, murky: boolean) {
  const key = murky ? 'sc_ray_m' : 'sc_ray', RW = 120, RH = SAND_Y - 200 - HUD_H, dens = murky ? 0.09 : 0.19;
  if (!scene.textures.exists(key)) px(scene, key, RW, RH, ctx => { for (let y = 0; y < RH; y++) { const k = y / RH, l = Math.round(90 * k), r = Math.round(28 + 62 * k), d = dens * (1 - k * 0.85);
    for (let x = l; x <= r; x++) if (BAYER[(x & 3) + (y & 3) * 4] / 16 < d * (x - l < 2 || r - x < 2 ? 0.5 : 1)) P(ctx, x, y, PAL.sky3); } });
  const n = murky ? 8 : 14; return Array.from({ length: n }, (_, i) => scene.add.image(0, HUD_H, key).setOrigin(0, 0).setDepth(1).setData('i', i).setData('n', n));
}
export function drawRays(imgs: Phaser.GameObjects.Image[], t: number) {
  for (const im of imgs) { const i = im.getData('i') as number, n = im.getData('n') as number; im.x = Math.round(30 + i * (WW / n) + Math.sin(t * 0.4 + i) * 10); }
}
