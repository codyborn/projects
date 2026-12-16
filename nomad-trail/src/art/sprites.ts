// Procedural sprites: nomad, bags, transport, item icons, stat icons, passport stamps, coffee kit.
import Phaser from 'phaser';
import { PAL } from '../core/palette';
import type { Item, City, ItemTag } from '../core/types';
import { px, makeCanvas, P, R, circle, line, glyph, rng, seedOf, outline, shadeRect, lighter, darker, Ctx } from './pixel';

export const NOMAD_W = 24, NOMAD_H = 32;
export type NomadVariant = 'base' | 'suitcase' | 'brokenwheel' | 'limp' | 'shell' | 'shell_suitcase';
/** Frame layout per nomad sheet: 0-1 idle, 2-5 walk. */
export const NOMAD_FRAMES = { idle: [0, 1], walk: [2, 3, 4, 5] };

/** A spritesheet whose frames are each drawn on their own canvas, then laid side by side. pixel.ts pxSheet() draws through
 *  ctx.translate(), which getImageData()/putImageData() ignore, so outline()/autoShade() there only ever touched frame 0. */
export function pxFrames(scene: Phaser.Scene, key: string, fw: number, fh: number, frames: number, draw: (ctx: Ctx, frame: number) => void): string {
  if (scene.textures.exists(key)) scene.textures.remove(key);
  const c = makeCanvas(fw * frames, fh, ctx => { for (let f = 0; f < frames; f++) ctx.drawImage(makeCanvas(fw, fh, fc => draw(fc, f)), f * fw, 0); });
  scene.textures.addSpriteSheet(key, c as any, { frameWidth: fw, frameHeight: fh });
  return key;
}
/** 3-tone auto shading for flat pixel fills: pixels with an empty neighbour up/left get the lighter ramp step, down/right
 *  the darker one (light from the top-left). Palette colors only; run before outline(). */
export function autoShade(ctx: Ctx, w: number, h: number) {
  const img = ctx.getImageData(0, 0, w, h), d = img.data, src = new Uint8ClampedArray(d);
  const at = (x: number, y: number) => x < 0 || y < 0 || x >= w || y >= h ? 0 : src[(y * w + x) * 4 + 3];
  const set = (i: number, c: number) => { d[i] = (c >> 16) & 255; d[i + 1] = (c >> 8) & 255; d[i + 2] = c & 255; };
  for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) { const i = (y * w + x) * 4; if (!src[i + 3]) continue;
    const c = (src[i] << 16) | (src[i + 1] << 8) | src[i + 2]; if (c === PAL.ink) continue;
    if (!at(x, y - 1) || !at(x - 1, y)) set(i, lighter(c)); else if (!at(x, y + 1) || !at(x + 1, y)) set(i, darker(c)); }
  ctx.putImageData(img, 0, 0);
}
/** Paint a char map: each char looks up a palette color ('.' or a space = transparent). */
export function pat(ctx: Ctx, rows: string[], map: Record<string, number>, x = 0, y = 0, s = 1) {
  rows.forEach((row, ry) => { for (let rx = 0; rx < row.length; rx++) { const c = map[row[rx]]; if (c !== undefined) R(ctx, x + rx * s, y + ry * s, s, s, c); } });
}

/* The nomad: hatless, swept black hair, olive top, gaiter, a pack with a bedroll; facing right. Suitcase variants trail
 * the hard-shell case behind him on its telescoping handle. */
function drawNomad(ctx: Ctx, f: number, v: NomadVariant) {
  const walk = f >= 2, wf = walk ? f - 2 : 0, bob = walk ? [0, -1, 0, -1][wf] : (f === 1 ? 1 : 0);
  const limp = v === 'limp', shell = v === 'shell' || v === 'shell_suitcase', bag = v === 'suitcase' || v === 'brokenwheel' || v === 'shell_suitcase';
  const bx = bag ? 10 : 6, y = 2 + bob + (limp ? 1 : 0);
  const [dk, md, lt] = shell ? [PAL.dusk3, PAL.sun0, PAL.sun1] : [PAL.grass0, PAL.grass1, PAL.grass2];
  const hair = PAL.night2, hairHi = PAL.gray0, skin = PAL.earth3, skinSh = PAL.earth2;
  // legs: far leg darker; stride offsets per walk frame
  const [fo, no] = walk ? ([[2, -2], [0, 0], [-2, 2], [0, 0]] as const)[wf] : [0, 0];
  const legLen = (o: number) => 8 - (Math.abs(o) > 1 ? 1 : 0);
  R(ctx, bx + 4 + fo, y + 19, 3, legLen(fo), PAL.night1); R(ctx, bx + 4 + fo, y + 18 + legLen(fo), 4, 2, PAL.earth0);
  R(ctx, bx + 6 + no, y + 19, 3, legLen(no), PAL.night2); R(ctx, bx + 6 + no, y + 19, 1, legLen(no) - 1, PAL.night3); R(ctx, bx + 6 + no, y + 18 + legLen(no), 4, 2, PAL.earth1); P(ctx, bx + 6 + no, y + 18 + legLen(no), PAL.earth2);
  if (limp) R(ctx, bx + 6 + no, y + 22, 3, 2, PAL.white);   // knee bandage
  // pack + bedroll on the back
  R(ctx, bx, y + 9, 4, 10, PAL.earth1); R(ctx, bx, y + 9, 1, 9, PAL.earth2); R(ctx, bx, y + 8, 4, 2, PAL.earth2); R(ctx, bx + 1, y + 12, 2, 3, PAL.earth0);
  R(ctx, bx - 1, y + 18, 5, 2, PAL.sea1); P(ctx, bx - 1, y + 18, PAL.sea2);
  // torso: lit top-left, shaded right, hem, pack strap
  R(ctx, bx + 3, y + 9, 7, 10, md); R(ctx, bx + 5, y + 9, 4, 1, lt); R(ctx, bx + 9, y + 10, 1, 9, dk); R(ctx, bx + 3, y + 18, 7, 1, dk);
  R(ctx, bx + 4, y + 9, 1, 8, PAL.earth0); R(ctx, bx + 3, y + 19, 7, 2, PAL.night2);   // strap, hips
  if (shell) { R(ctx, bx + 7, y + 10, 1, 8, dk); P(ctx, bx + 7, y + 13, PAL.sun3); }   // rain shell zip
  // near arm swings opposite the near leg
  const ax = walk ? [-1, 0, 1, 0][wf] : 0;
  R(ctx, bx + 6 + ax, y + 10, 3, 7 + (limp ? 1 : 0), md); R(ctx, bx + 6 + ax, y + 11, 1, 5, lt); R(ctx, bx + 8 + ax, y + 10, 1, 7, dk); R(ctx, bx + 5 + ax, y + 11, 1, 5, dk); R(ctx, bx + 6 + ax, y + 17 + (limp ? 1 : 0), 3, 2, skin);
  // neck gaiter, head, swept hair
  R(ctx, bx + 5, y + 7, 5, 2, PAL.sea1); R(ctx, bx + 5, y + 7, 2, 1, PAL.sea2);
  R(ctx, bx + 4, y + 1, 7, 6, skin); R(ctx, bx + 4, y + 6, 6, 1, skinSh); P(ctx, bx + 11, y + 4, skin);   // face, jaw shade, nose
  R(ctx, bx + 3, y, 4, 6, hair); R(ctx, bx + 4, y - 1, 7, 2, hair); R(ctx, bx + 9, y, 3, 2, hair); P(ctx, bx + 12, y, hair);   // back, crown, swept front
  R(ctx, bx + 5, y - 1, 3, 1, hairHi); P(ctx, bx + 9, y, hairHi); P(ctx, bx + 6, y + 3, skinSh);                                 // shine, ear
  R(ctx, bx + 9, y + 3, 1, 2, PAL.ink); P(ctx, bx + 9, y + 2, hair);                                                           // eye, brow
  if (limp) R(ctx, bx + 8, y + 5, 2, 1, PAL.ink); else P(ctx, bx + 9, y + 5, PAL.earth1);
  if (bag) {
    const tilt = v === 'brokenwheel' ? 2 : 0, sx = 1, sy = y + 14 + tilt, sh = 12 - tilt;
    line(ctx, sx + 7, sy - 1, bx + 6 + ax, y + 17, PAL.gray1);                               // telescoping handle to the hand
    R(ctx, sx, sy, 8, sh, PAL.dusk3); R(ctx, sx, sy, 1, sh, PAL.pink); R(ctx, sx, sy, 8, 1, PAL.pink); R(ctx, sx + 7, sy + 1, 1, sh - 1, PAL.dusk2);
    R(ctx, sx + 2, sy + 2, 1, sh - 4, PAL.dusk2); R(ctx, sx + 5, sy + 2, 1, sh - 4, PAL.dusk2); R(ctx, sx + 3, sy + 5, 2, 2, PAL.sun2);   // ribs, sticker
    P(ctx, sx + 1, sy + sh, PAL.gray0); if (v !== 'brokenwheel') P(ctx, sx + 6, sy + sh, PAL.gray0); else P(ctx, sx + 7, sy + sh - 1, PAL.red);
  }
}
export function buildNomadSheets(scene: Phaser.Scene) {
  const vs: NomadVariant[] = ['base', 'suitcase', 'brokenwheel', 'limp', 'shell', 'shell_suitcase'];
  for (const v of vs) {
    pxFrames(scene, 'nomad_' + v, NOMAD_W, NOMAD_H, 6, (ctx, f) => { drawNomad(ctx, f, v); outline(ctx, NOMAD_W, NOMAD_H, PAL.ink); });
    if (!scene.anims.exists('nomad_' + v + '_idle')) {
      scene.anims.create({ key: 'nomad_' + v + '_idle', frames: scene.anims.generateFrameNumbers('nomad_' + v, { frames: NOMAD_FRAMES.idle }), frameRate: 2, repeat: -1 });
      scene.anims.create({ key: 'nomad_' + v + '_walk', frames: scene.anims.generateFrameNumbers('nomad_' + v, { frames: NOMAD_FRAMES.walk }), frameRate: v === 'limp' ? 4 : 8, repeat: -1 });
    }
  }
}
/** Hard-shell suitcase (40x56): ribbed shell lit from the top-left, trim, handle, wheels, a travel sticker. */
function drawSuitcase(ctx: Ctx, broken: boolean) {
  R(ctx, 14, 0, 12, 7, PAL.gray1); R(ctx, 16, 2, 8, 5, PAL.night0); R(ctx, 14, 0, 12, 1, PAL.gray2);              // top handle
  shadeRect(ctx, 3, 6, 34, 46, PAL.dusk3); R(ctx, 4, 7, 32, 1, PAL.pink); R(ctx, 4, 7, 1, 44, PAL.pink);
  for (const rx of [10, 16, 23, 29]) { R(ctx, rx, 10, 2, 38, PAL.dusk2); R(ctx, rx, 10, 1, 38, PAL.pink); }        // ribs
  R(ctx, 4, 28, 32, 2, PAL.night2); R(ctx, 4, 28, 32, 1, PAL.gray1); R(ctx, 18, 26, 4, 6, PAL.gray2); P(ctx, 19, 28, PAL.ink);   // zip seam + lock
  shadeRect(ctx, 6, 34, 10, 8, PAL.sun2); R(ctx, 8, 36, 6, 1, PAL.sun0); R(ctx, 8, 38, 4, 1, PAL.sky1);            // sticker
  R(ctx, 7, 52, 6, 4, PAL.ink); R(ctx, 8, 53, 4, 2, PAL.gray0);
  if (!broken) { R(ctx, 27, 52, 6, 4, PAL.ink); R(ctx, 28, 53, 4, 2, PAL.gray0); } else { R(ctx, 28, 51, 4, 3, PAL.red); P(ctx, 33, 54, PAL.gray0); P(ctx, 35, 55, PAL.gray0); }
}
export function buildBags(scene: Phaser.Scene) {
  px(scene, 'suitcase', 40, 56, ctx => { drawSuitcase(ctx, false); outline(ctx, 40, 56, PAL.ink); });
  px(scene, 'suitcase_broken', 40, 56, ctx => { drawSuitcase(ctx, true); outline(ctx, 40, 56, PAL.ink); });
  px(scene, 'backpack', 32, 40, ctx => {
    R(ctx, 10, 0, 12, 4, PAL.earth0); R(ctx, 12, 1, 8, 2, PAL.night0);                                             // grab loop
    shadeRect(ctx, 4, 4, 24, 32, PAL.earth1); shadeRect(ctx, 5, 4, 22, 10, PAL.earth2);                             // body, lid
    R(ctx, 14, 12, 4, 4, PAL.gray2); P(ctx, 15, 13, PAL.ink); shadeRect(ctx, 8, 19, 16, 13, PAL.earth2);            // buckle, pocket
    R(ctx, 9, 24, 14, 1, PAL.earth1); R(ctx, 2, 10, 2, 22, PAL.earth0); R(ctx, 28, 10, 2, 22, PAL.earth0);          // pocket seam, straps
    shadeRect(ctx, 3, 34, 26, 6, PAL.sea1); R(ctx, 8, 35, 1, 4, PAL.sea0); R(ctx, 23, 35, 1, 4, PAL.sea0);          // bedroll
    outline(ctx, 32, 40, PAL.ink);
  });
}
export function buildTransport(scene: Phaser.Scene) {
  const t = (k: string, draw: (ctx: Ctx) => void) => px(scene, k, 48, 20, ctx => { draw(ctx); outline(ctx, 48, 20, PAL.ink); });
  t('tr_plane', ctx => { R(ctx, 5, 8, 36, 6, PAL.white); R(ctx, 5, 12, 36, 2, PAL.gray2); R(ctx, 38, 9, 7, 4, PAL.white); R(ctx, 42, 12, 3, 1, PAL.gray2); R(ctx, 40, 9, 3, 2, PAL.sky1);
    R(ctx, 18, 3, 6, 6, PAL.gray2); R(ctx, 18, 3, 2, 5, PAL.white); R(ctx, 14, 13, 14, 3, PAL.gray1); R(ctx, 2, 3, 6, 6, PAL.red); R(ctx, 2, 3, 2, 5, PAL.sun0); for (let i = 0; i < 6; i++) P(ctx, 12 + i * 4, 10, PAL.sky0); });
  t('tr_train', ctx => { R(ctx, 2, 4, 44, 12, PAL.red); R(ctx, 2, 4, 44, 3, PAL.white); R(ctx, 2, 13, 44, 2, PAL.dusk3); for (let i = 0; i < 5; i++) { R(ctx, 6 + i * 8, 8, 5, 4, PAL.sky2); P(ctx, 6 + i * 8, 8, PAL.sky3); }
    for (const x of [4, 20, 38]) { R(ctx, x, 16, 6, 3, PAL.gray0); P(ctx, x + 2, 17, PAL.gray2); } });
  t('tr_bus', ctx => { R(ctx, 4, 2, 40, 14, PAL.sun2); R(ctx, 4, 2, 40, 1, PAL.sun3); R(ctx, 4, 13, 40, 3, PAL.sun1); for (let i = 0; i < 4; i++) { R(ctx, 8 + i * 9, 4, 6, 5, PAL.sky2); P(ctx, 8 + i * 9, 4, PAL.sky3); }
    R(ctx, 41, 5, 3, 8, PAL.sky1); for (const x of [8, 34]) { R(ctx, x, 15, 6, 4, PAL.gray0); P(ctx, x + 2, 16, PAL.gray2); } });
  t('tr_ferry', ctx => { R(ctx, 2, 12, 44, 5, PAL.night3); R(ctx, 2, 12, 44, 1, PAL.gray1); R(ctx, 4, 17, 40, 1, PAL.night2); R(ctx, 10, 6, 28, 6, PAL.white); R(ctx, 10, 10, 28, 2, PAL.gray2);
    R(ctx, 20, 1, 4, 5, PAL.red); R(ctx, 20, 1, 4, 1, PAL.sun0); for (let i = 0; i < 5; i++) P(ctx, 13 + i * 5, 8, PAL.sky0); });
  /* the slow way across an ocean: a long dark hull with a red boot top, two tiers of white decks and two funnels */
  t('tr_ship', ctx => { R(ctx, 1, 11, 46, 6, PAL.night2); R(ctx, 1, 11, 46, 1, PAL.gray1); R(ctx, 3, 16, 42, 2, PAL.red); R(ctx, 3, 16, 42, 1, PAL.sun0); R(ctx, 44, 9, 3, 2, PAL.night2);
    R(ctx, 8, 7, 32, 4, PAL.white); R(ctx, 8, 10, 32, 1, PAL.gray2); R(ctx, 13, 4, 22, 3, PAL.white); R(ctx, 13, 6, 22, 1, PAL.gray2);
    for (const x of [17, 26]) { R(ctx, x, 0, 4, 4, PAL.red); R(ctx, x, 0, 4, 1, PAL.night0); R(ctx, x, 1, 1, 3, PAL.sun0); }
    for (let i = 0; i < 7; i++) P(ctx, 10 + i * 4, 8, PAL.sky0); for (let i = 0; i < 9; i++) P(ctx, 4 + i * 5, 13, PAL.sun3); });
  t('tr_campervan', ctx => { R(ctx, 4, 3, 40, 13, PAL.white); R(ctx, 4, 3, 40, 6, PAL.sea2); R(ctx, 4, 3, 40, 1, PAL.sea3); R(ctx, 4, 13, 40, 3, PAL.gray2); R(ctx, 8, 5, 8, 4, PAL.sky2); R(ctx, 30, 5, 10, 4, PAL.sky2);
    for (const x of [8, 34]) { R(ctx, x, 15, 6, 4, PAL.gray0); P(ctx, x + 2, 16, PAL.gray2); } });
  t('tr_trek', ctx => { for (const x of [10, 24]) { R(ctx, x + 2, 8, 10, 8, PAL.earth1); R(ctx, x + 2, 8, 10, 1, PAL.earth2); R(ctx, x, 14, 14, 4, PAL.earth0); R(ctx, x + 4, 4, 6, 4, PAL.red); R(ctx, x + 4, 4, 6, 1, PAL.sun0); P(ctx, x + 6, 10, PAL.sun3); P(ctx, x + 8, 11, PAL.sun3); } });
  t('tr_car', ctx => { R(ctx, 6, 8, 36, 8, PAL.sea1); R(ctx, 6, 8, 36, 1, PAL.sea2); R(ctx, 6, 14, 36, 2, PAL.sea0); R(ctx, 14, 3, 20, 6, PAL.sea1); R(ctx, 16, 4, 7, 4, PAL.sky2); R(ctx, 25, 4, 7, 4, PAL.sky2); R(ctx, 40, 10, 2, 2, PAL.sun3);
    for (const x of [10, 32]) { R(ctx, x, 15, 6, 4, PAL.gray0); P(ctx, x + 2, 16, PAL.gray2); } });
}
/** Stat icons 10x10: 'ic_heart','ic_bolt','ic_smile','ic_shirt','ic_weight','ic_day','ic_coffee','ic_bag','ic_pack'. */
export function buildStatIcons(scene: Phaser.Scene) {
  const g = (k: string, p: string[], c: number) => px(scene, k, 10, 10, ctx => { glyph(ctx, p, 0, 0, c); autoShade(ctx, 10, 10); outline(ctx, 10, 10, PAL.ink); });
  g('ic_heart', ['0000000000', '0110011000', '1111111100', '1111111100', '1111111100', '0111111000', '0011110000', '0001100000', '0000000000', '0000000000'], PAL.red);
  g('ic_bolt', ['0000111000', '0001110000', '0011100000', '0111111100', '0000111000', '0001110000', '0011100000', '0011000000', '0010000000', '0000000000'], PAL.sun2);
  g('ic_smile', ['0011111000', '0111111100', '1101110110', '1101110110', '1111111110', '1011111010', '1100000110', '0111111100', '0011111000', '0000000000'], PAL.sun1);
  g('ic_shirt', ['0110001100', '1111111110', '1111111110', '1101111010', '0001111000', '0001111000', '0001111000', '0001111000', '0001111000', '0000000000'], PAL.sky1);
  g('ic_weight', ['0001111000', '0001001000', '0011111100', '0111111110', '0111111110', '0111111110', '0111111110', '0011111100', '0000000000', '0000000000'], PAL.gray2);
  g('ic_day', ['0111111100', '1111111110', '1000000010', '1010101010', '1000000010', '1010101010', '1000000010', '0111111100', '0000000000', '0000000000'], PAL.white);
  g('ic_coffee', ['0010100000', '0101000000', '0000000000', '1111111100', '1111111110', '1111111010', '1111111100', '0111111000', '0011110000', '0000000000'], PAL.earth3);
  g('ic_bag', ['0011110000', '0100001000', '1111111100', '1111111100', '1101101100', '1101101100', '1111111100', '1111111100', '0100001000', '0000000000'], PAL.dusk3);
  g('ic_pack', ['0001100000', '0011110000', '0111111000', '0111111000', '0100001000', '0111111000', '0111111000', '0111111000', '0011110000', '0000000000'], PAL.earth2);
  g('ic_gold', ['0000100000', '0001110000', '0011111000', '1111111110', '0011111000', '0111011100', '0110001100', '0000000000', '0000000000', '0000000000'], PAL.sun2);
  g('ic_mute', ['0000100000', '0001100000', '0111100000', '0111100000', '0111100000', '0001100000', '0000100000', '1000000010', '0100000100', '0010001000'], PAL.gray2);
  g('ic_sound', ['0000100000', '0001100100', '0111100010', '0111101010', '0111101010', '0001100010', '0000100100', '0000000000', '0000000000', '0000000000'], PAL.gray2);
}
/* ---------- item icons: 16x16, one hand-built prop per item (by id, then by tag), drawn in real material colours with
 * a lit top-left, a shaded bottom-right, and a 1px ink outline so each reads on its own tile colour. ---------- */
type IconFn = (ctx: Ctx, c: number) => void;
const L = lighter, D = darker;
const shirt: IconFn = (ctx, c) => { const b = L(c);
  R(ctx, 3, 2, 10, 2, b); R(ctx, 1, 3, 4, 4, b); R(ctx, 11, 3, 4, 4, b); R(ctx, 4, 4, 8, 10, b);
  R(ctx, 6, 2, 4, 1, c); P(ctx, 7, 3, c); P(ctx, 8, 3, c); R(ctx, 3, 2, 3, 1, L(b)); R(ctx, 1, 3, 1, 3, L(b)); R(ctx, 4, 5, 1, 8, L(b));
  R(ctx, 11, 5, 1, 9, c); R(ctx, 1, 6, 3, 1, c); R(ctx, 12, 6, 3, 1, c); R(ctx, 4, 13, 8, 1, c); };
const jacket = (hood: boolean, quilt: boolean): IconFn => (ctx, c) => { const b = L(c);
  R(ctx, 2, 3, 12, 3, b); R(ctx, 1, 4, 3, 10, b); R(ctx, 12, 4, 3, 10, b); R(ctx, 4, 4, 8, 11, b);
  if (hood) { R(ctx, 5, 1, 6, 3, b); R(ctx, 6, 2, 4, 2, PAL.ink); } else { R(ctx, 5, 2, 6, 2, c); }
  R(ctx, 7, 4, 1, 11, D(b)); P(ctx, 7, 6, PAL.gray2); R(ctx, 1, 4, 1, 9, L(b)); R(ctx, 4, 4, 1, 10, L(b)); R(ctx, 14, 5, 1, 9, c); R(ctx, 11, 5, 1, 10, c);
  R(ctx, 1, 13, 3, 1, D(b)); R(ctx, 12, 13, 3, 1, D(b));
  if (quilt) for (const y of [7, 10]) { R(ctx, 1, y, 14, 1, c); } };
const ICONS: Record<string, IconFn> = {
  laptop: ctx => { shadeRect(ctx, 2, 2, 12, 9, PAL.gray1); R(ctx, 4, 4, 8, 5, PAL.sky0); R(ctx, 4, 4, 8, 1, PAL.sky2); R(ctx, 5, 6, 4, 1, PAL.sky1); R(ctx, 5, 7, 2, 1, PAL.sky1);
    R(ctx, 0, 11, 16, 3, PAL.gray2); R(ctx, 0, 11, 16, 1, PAL.white); R(ctx, 6, 12, 4, 1, PAL.gray1); R(ctx, 1, 14, 14, 1, PAL.gray1); },
  watch: ctx => { R(ctx, 5, 0, 6, 4, PAL.night3); R(ctx, 5, 12, 6, 4, PAL.night3); circle(ctx, 8, 8, 5, PAL.gray2); circle(ctx, 8, 8, 4, PAL.night1); circle(ctx, 8, 8, 3, PAL.sea0);
    R(ctx, 8, 5, 1, 3, PAL.neon); R(ctx, 8, 8, 3, 1, PAL.neon); P(ctx, 6, 5, PAL.sea2); R(ctx, 14, 7, 1, 2, PAL.gray2); },
  drone: ctx => { for (const [x, y] of [[0, 2], [10, 2]]) { R(ctx, x, y, 6, 1, PAL.gray2); P(ctx, x + 2, y + 1, PAL.gray1); }
    R(ctx, 2, 4, 12, 2, PAL.gray1); shadeRect(ctx, 4, 5, 8, 5, PAL.gray2); R(ctx, 6, 7, 4, 1, PAL.sky1); P(ctx, 11, 6, PAL.red); R(ctx, 3, 10, 1, 3, PAL.gray0); R(ctx, 12, 10, 1, 3, PAL.gray0);
    R(ctx, 6, 10, 4, 3, PAL.night2); P(ctx, 7, 11, PAL.sky2); },
  clothes: shirt,
  shell: jacket(true, false),
  downjacket: jacket(false, true),
  boots: ctx => { R(ctx, 3, 1, 6, 9, PAL.earth1); R(ctx, 3, 9, 11, 4, PAL.earth1); R(ctx, 2, 13, 13, 2, PAL.night2); R(ctx, 2, 13, 13, 1, PAL.gray0);
    R(ctx, 3, 1, 6, 1, PAL.earth2); R(ctx, 3, 1, 1, 11, PAL.earth2); R(ctx, 10, 9, 4, 1, PAL.earth2); R(ctx, 11, 10, 3, 3, PAL.earth0); for (let y = 3; y < 10; y += 2) R(ctx, 7, y, 3, 1, PAL.sun2); R(ctx, 3, 4, 3, 1, PAL.earth0); },
  goggles: ctx => { R(ctx, 0, 6, 16, 2, PAL.sea0); for (const x of [1, 9]) { shadeRect(ctx, x, 4, 6, 6, PAL.sea2); R(ctx, x + 1, 5, 4, 4, PAL.sky1); R(ctx, x + 1, 5, 2, 1, PAL.sky3); P(ctx, x + 1, 6, PAL.white); } R(ctx, 7, 6, 2, 2, PAL.sea1);
    R(ctx, 3, 12, 10, 2, PAL.sea2); R(ctx, 3, 12, 10, 1, PAL.sea3); },
  sunhat: ctx => { R(ctx, 0, 10, 16, 3, PAL.earth3); R(ctx, 0, 10, 16, 1, PAL.sun3); R(ctx, 1, 12, 14, 1, PAL.earth2); R(ctx, 4, 4, 8, 6, PAL.earth3); R(ctx, 4, 4, 8, 1, PAL.sun3); R(ctx, 4, 4, 1, 6, PAL.sun3); R(ctx, 11, 5, 1, 5, PAL.earth2);
    R(ctx, 4, 8, 8, 2, PAL.red); R(ctx, 4, 8, 8, 1, PAL.sun0); R(ctx, 12, 7, 3, 2, PAL.sun2); R(ctx, 12, 7, 3, 1, PAL.sun3); },
  tub: ctx => { shadeRect(ctx, 2, 2, 12, 4, PAL.sun0); shadeRect(ctx, 3, 5, 10, 10, PAL.white); R(ctx, 3, 8, 10, 4, PAL.red); R(ctx, 3, 8, 10, 1, PAL.sun0); R(ctx, 6, 9, 4, 2, PAL.white); R(ctx, 7, 9, 1, 2, PAL.red); },
  pills: ctx => { shadeRect(ctx, 5, 1, 6, 4, PAL.white); R(ctx, 4, 4, 8, 1, PAL.gray2); shadeRect(ctx, 4, 5, 8, 10, PAL.sun2); R(ctx, 4, 8, 8, 4, PAL.white); R(ctx, 7, 9, 2, 2, PAL.red); P(ctx, 6, 10, PAL.red); P(ctx, 9, 10, PAL.red); R(ctx, 5, 6, 1, 1, PAL.sun3); },
  pump: ctx => { R(ctx, 5, 1, 6, 1, PAL.white); R(ctx, 10, 2, 1, 1, PAL.white); R(ctx, 7, 2, 2, 3, PAL.gray2); shadeRect(ctx, 6, 4, 4, 2, PAL.gray2); shadeRect(ctx, 4, 6, 8, 9, PAL.sky2); R(ctx, 5, 9, 6, 3, PAL.white); R(ctx, 6, 10, 4, 1, PAL.sky1); },
  washbag: ctx => { R(ctx, 4, 0, 1, 6, PAL.sky1); R(ctx, 3, 0, 3, 2, PAL.white); R(ctx, 10, 2, 3, 4, PAL.pink); R(ctx, 10, 2, 3, 1, PAL.white); shadeRect(ctx, 1, 5, 14, 10, PAL.gray1); R(ctx, 2, 6, 12, 1, PAL.gray2); R(ctx, 2, 7, 12, 1, PAL.ink); P(ctx, 11, 8, PAL.sun2); R(ctx, 3, 10, 10, 1, PAL.gray0); },
  mask: ctx => { R(ctx, 0, 7, 2, 2, PAL.dusk1); R(ctx, 14, 7, 2, 2, PAL.dusk1); shadeRect(ctx, 1, 5, 14, 7, PAL.dusk2); R(ctx, 3, 8, 3, 1, PAL.dusk0); R(ctx, 10, 8, 3, 1, PAL.dusk0); P(ctx, 2, 7, PAL.dusk0); P(ctx, 13, 7, PAL.dusk0);
    R(ctx, 11, 0, 4, 1, PAL.sun3); P(ctx, 13, 1, PAL.sun3); P(ctx, 12, 2, PAL.sun3); R(ctx, 11, 3, 4, 1, PAL.sun3); },
  firstaid: ctx => { R(ctx, 5, 1, 6, 1, PAL.gray1); R(ctx, 5, 2, 1, 2, PAL.gray1); R(ctx, 10, 2, 1, 2, PAL.gray1); shadeRect(ctx, 1, 3, 14, 12, PAL.red); R(ctx, 6, 5, 4, 8, PAL.white); R(ctx, 4, 7, 8, 4, PAL.white); R(ctx, 9, 6, 1, 7, PAL.gray2); },
  capsule: ctx => { R(ctx, 2, 4, 6, 7, PAL.red); R(ctx, 8, 4, 6, 7, PAL.white); R(ctx, 1, 5, 1, 5, PAL.red); R(ctx, 14, 5, 1, 5, PAL.white); R(ctx, 3, 5, 4, 1, PAL.sun0); R(ctx, 2, 9, 6, 1, PAL.dusk3); R(ctx, 8, 9, 6, 1, PAL.gray2); R(ctx, 8, 5, 4, 1, PAL.white);
    circle(ctx, 5, 13, 2, PAL.sun3); P(ctx, 4, 12, PAL.white); circle(ctx, 11, 13, 2, PAL.sky2); },
  spray: ctx => { shadeRect(ctx, 5, 1, 5, 3, PAL.white); P(ctx, 10, 2, PAL.gray1); P(ctx, 12, 1, PAL.sky3); P(ctx, 13, 2, PAL.sky3); P(ctx, 12, 3, PAL.sky3); P(ctx, 14, 0, PAL.sky3); shadeRect(ctx, 4, 4, 7, 11, PAL.grass1); R(ctx, 4, 7, 7, 4, PAL.sun2); P(ctx, 7, 8, PAL.ink); R(ctx, 6, 9, 3, 1, PAL.ink); },
  monitor: ctx => { shadeRect(ctx, 2, 2, 12, 12, PAL.gray0); R(ctx, 4, 4, 8, 5, PAL.sea0); R(ctx, 5, 7, 1, 2, PAL.neon); R(ctx, 7, 6, 1, 3, PAL.neon); R(ctx, 9, 5, 1, 4, PAL.neon); R(ctx, 4, 4, 8, 1, PAL.sea1); P(ctx, 5, 11, PAL.neon); P(ctx, 8, 11, PAL.gray2); P(ctx, 10, 11, PAL.gray2); },
  mug: ctx => { P(ctx, 5, 0, PAL.white); P(ctx, 6, 1, PAL.white); P(ctx, 5, 2, PAL.white); P(ctx, 9, 1, PAL.white); P(ctx, 8, 2, PAL.white); R(ctx, 12, 6, 3, 1, PAL.white); R(ctx, 14, 6, 1, 5, PAL.white); R(ctx, 12, 10, 3, 1, PAL.white);
    shadeRect(ctx, 2, 4, 11, 11, PAL.white); R(ctx, 3, 5, 9, 2, PAL.earth0); R(ctx, 3, 5, 9, 1, PAL.earth2); R(ctx, 4, 9, 6, 3, PAL.sun0); R(ctx, 5, 10, 4, 1, PAL.sun2); },
  compass: ctx => { R(ctx, 7, 0, 2, 2, PAL.gray2); circle(ctx, 8, 9, 6, PAL.gray1); circle(ctx, 8, 9, 5, PAL.white); R(ctx, 8, 4, 1, 1, PAL.gray1); R(ctx, 8, 14, 1, 1, PAL.gray1); R(ctx, 3, 9, 1, 1, PAL.gray1); R(ctx, 13, 9, 1, 1, PAL.gray1);
    R(ctx, 8, 5, 1, 4, PAL.red); R(ctx, 7, 6, 3, 2, PAL.red); R(ctx, 8, 9, 1, 4, PAL.night2); R(ctx, 7, 10, 3, 2, PAL.night2); P(ctx, 5, 6, PAL.sky3); },
  carabiner: ctx => { R(ctx, 4, 1, 7, 2, PAL.sun0); R(ctx, 3, 2, 2, 12, PAL.sun0); R(ctx, 4, 13, 7, 2, PAL.sun0); R(ctx, 10, 2, 2, 6, PAL.sun0); R(ctx, 10, 8, 2, 6, PAL.gray2); R(ctx, 4, 1, 6, 1, PAL.sun2); R(ctx, 3, 2, 1, 11, PAL.sun1); R(ctx, 11, 9, 1, 5, PAL.gray1);
    R(ctx, 12, 4, 3, 2, PAL.sea2); R(ctx, 13, 6, 2, 9, PAL.sea2); R(ctx, 13, 6, 1, 9, PAL.sea3); },
  knife: ctx => { R(ctx, 6, 0, 3, 1, PAL.gray2); R(ctx, 6, 1, 4, 9, PAL.gray2); R(ctx, 6, 1, 1, 9, PAL.white); R(ctx, 9, 2, 1, 8, PAL.gray1); R(ctx, 5, 10, 6, 1, PAL.gray0); R(ctx, 6, 11, 4, 5, PAL.dusk2); R(ctx, 6, 11, 1, 5, PAL.dusk3); P(ctx, 8, 12, PAL.gray2); P(ctx, 8, 14, PAL.gray2); },
  kettlebell: ctx => { R(ctx, 5, 1, 6, 2, PAL.gray1); R(ctx, 4, 2, 2, 5, PAL.gray1); R(ctx, 10, 2, 2, 5, PAL.gray1); R(ctx, 5, 1, 6, 1, PAL.gray2); circle(ctx, 8, 10, 5, PAL.gray0); R(ctx, 5, 7, 3, 2, PAL.gray1); P(ctx, 5, 7, PAL.gray2); R(ctx, 6, 9, 4, 3, PAL.neon); R(ctx, 3, 15, 10, 1, PAL.night1); },
  console: ctx => { R(ctx, 0, 4, 16, 9, PAL.ink); R(ctx, 1, 4, 3, 9, PAL.red); R(ctx, 12, 4, 3, 9, PAL.sky1); R(ctx, 1, 4, 3, 1, PAL.sun0); R(ctx, 12, 4, 3, 1, PAL.sky2); R(ctx, 4, 4, 8, 9, PAL.gray0); R(ctx, 5, 5, 6, 6, PAL.sea1); R(ctx, 5, 5, 6, 1, PAL.sea2); P(ctx, 7, 7, PAL.neon);
    P(ctx, 2, 7, PAL.ink); P(ctx, 13, 6, PAL.ink); P(ctx, 13, 9, PAL.ink); },
  ereader: ctx => { shadeRect(ctx, 3, 1, 10, 14, PAL.gray0); R(ctx, 4, 2, 8, 10, PAL.white); for (let y = 3; y < 11; y += 2) R(ctx, 5, y, y === 9 ? 4 : 6, 1, PAL.gray1); R(ctx, 7, 13, 2, 1, PAL.gray1); },
  cube: ctx => { R(ctx, 3, 3, 10, 3, PAL.sea3); R(ctx, 2, 5, 8, 9, PAL.sea2); R(ctx, 10, 5, 4, 9, PAL.sea1); R(ctx, 2, 5, 12, 1, PAL.white); R(ctx, 2, 9, 8, 1, PAL.sea1); P(ctx, 6, 10, PAL.gray2); R(ctx, 4, 2, 9, 1, PAL.sea3); },
  bottle: ctx => { shadeRect(ctx, 5, 1, 5, 3, PAL.white); shadeRect(ctx, 3, 4, 10, 11, PAL.sky2); R(ctx, 10, 6, 2, 4, PAL.sky0); R(ctx, 4, 8, 6, 4, PAL.white); circle(ctx, 6, 10, 1, PAL.sky1); P(ctx, 8, 9, PAL.sky1); },
  gift: ctx => { R(ctx, 4, 1, 3, 3, PAL.sun2); R(ctx, 9, 1, 3, 3, PAL.sun2); P(ctx, 5, 2, PAL.ink); P(ctx, 10, 2, PAL.ink); shadeRect(ctx, 1, 4, 14, 3, PAL.pink); shadeRect(ctx, 2, 7, 12, 8, PAL.dusk3); R(ctx, 7, 4, 2, 11, PAL.sun2); R(ctx, 7, 4, 1, 11, PAL.sun3); R(ctx, 2, 7, 12, 1, PAL.dusk2); },
  umbrella: ctx => { R(ctx, 7, 0, 1, 2, PAL.gray2); R(ctx, 4, 2, 8, 1, PAL.sky1); R(ctx, 2, 3, 12, 2, PAL.sky1); R(ctx, 1, 5, 14, 2, PAL.sky0); R(ctx, 4, 2, 4, 1, PAL.sky2); R(ctx, 2, 3, 3, 2, PAL.sky2);
    for (const x of [1, 6, 11]) R(ctx, x, 7, 4, 1, PAL.sky0); R(ctx, 7, 7, 1, 7, PAL.gray2); R(ctx, 5, 13, 2, 2, PAL.earth2); R(ctx, 5, 13, 3, 1, PAL.earth2); },
  kettle: ctx => { R(ctx, 6, 1, 4, 2, PAL.ink); R(ctx, 4, 3, 8, 2, PAL.gray0); shadeRect(ctx, 2, 4, 12, 10, PAL.red); R(ctx, 0, 5, 2, 2, PAL.red); R(ctx, 14, 6, 2, 6, PAL.ink); R(ctx, 3, 14, 10, 1, PAL.night2); R(ctx, 4, 8, 4, 2, PAL.sun0); P(ctx, 3, 5, PAL.sun3); },
  jeans: ctx => { R(ctx, 3, 1, 10, 3, PAL.sky0); R(ctx, 3, 4, 4, 11, PAL.sky0); R(ctx, 9, 4, 4, 11, PAL.sky0); R(ctx, 3, 1, 10, 1, PAL.earth2); R(ctx, 3, 4, 1, 11, PAL.sky1); R(ctx, 9, 4, 1, 11, PAL.sky1); R(ctx, 8, 2, 1, 4, PAL.night3);
    R(ctx, 4, 3, 2, 1, PAL.night3); R(ctx, 10, 3, 2, 1, PAL.night3); R(ctx, 3, 14, 4, 1, PAL.night3); R(ctx, 9, 14, 4, 1, PAL.night3); P(ctx, 8, 1, PAL.sun2); },
  books: ctx => { shadeRect(ctx, 1, 11, 14, 4, PAL.sky0); R(ctx, 2, 12, 12, 1, PAL.white); shadeRect(ctx, 2, 7, 12, 4, PAL.red); R(ctx, 3, 8, 10, 1, PAL.white); shadeRect(ctx, 3, 3, 11, 4, PAL.grass1); R(ctx, 4, 4, 9, 1, PAL.white);
    R(ctx, 10, 0, 2, 4, PAL.sun2); P(ctx, 10, 4, PAL.sun2); },
  generic: ctx => { shadeRect(ctx, 2, 3, 12, 11, PAL.earth2); R(ctx, 2, 7, 12, 2, PAL.earth0); R(ctx, 6, 6, 4, 4, PAL.sun2); P(ctx, 7, 7, PAL.ink); },
};
const ICON_BY_ID: Record<string, string> = {
  laptopkit: 'laptop', watch: 'watch', dronekit: 'drone', shell: 'shell', downjacket: 'downjacket', hikingboots: 'boots', swimkit: 'goggles', sunkit: 'sunhat',
  protein: 'tub', supplements: 'pills', skincare: 'pump', toiletries: 'washbag', sleepkit: 'mask', firstaid: 'firstaid', medkit: 'capsule', mosquitokit: 'spray',
  airmonitor: 'monitor', coffeekit: 'mug', adventure: 'compass', climbkit: 'carabiner', kitchenknife: 'knife', fitnesskit: 'kettlebell', switch: 'console',
  ereader: 'ereader', packingcubes: 'cube', laundrykit: 'bottle', hostgifts: 'gift', umbrella: 'umbrella', travelkettle: 'kettle', jeans2: 'jeans', books: 'books',
};
const ICON_BY_TAG: Partial<Record<ItemTag, string>> = { work: 'laptop', clothing: 'clothes', health: 'pills', coffee: 'mug', fitness: 'kettlebell', firstaid: 'firstaid', switch: 'console', kettle: 'kettle', camera: 'drone', meds: 'capsule', sleep: 'mask', rain: 'umbrella', cold: 'downjacket', swim: 'goggles', climb: 'carabiner' };
/** 16x16 item icon texture key 'item_<id>' (created on demand). */
export function itemIcon(scene: Phaser.Scene, item: Item): string {
  const key = 'item_' + item.id; if (scene.textures.exists(key)) return key;
  const kind = ICON_BY_ID[item.id] ?? item.tags.map(t => ICON_BY_TAG[t]).find(Boolean) ?? 'generic';
  return px(scene, key, 16, 16, ctx => { (ICONS[kind] ?? ICONS.generic)(ctx, item.color); outline(ctx, 16, 16, PAL.ink); });
}
/** Big item art for the packing grid: w*cell x h*cell tile with icon, label handled by caller. key 'itemtile_<id>_<cell>' */
export function itemTile(scene: Phaser.Scene, item: Item, cell: number): string {
  const key = `itemtile_${item.id}_${cell}`; if (scene.textures.exists(key)) return key;
  const W = item.w * cell, Hh = item.h * cell; itemIcon(scene, item);
  return px(scene, key, W, Hh, ctx => {
    R(ctx, 0, 0, W, Hh, PAL.ink); R(ctx, 1, 1, W - 2, Hh - 2, item.color); R(ctx, 2, 2, W - 4, 1, lighter(item.color)); R(ctx, 2, 2, 1, Hh - 4, lighter(item.color));
    R(ctx, 2, Hh - 3, W - 4, 1, darker(item.color)); R(ctx, W - 3, 3, 1, Hh - 5, darker(item.color));
    for (let y = 4; y < Hh - 4; y += 2) for (let x = 4 + (y & 2); x < W - 4; x += 4) P(ctx, x, y, darker(item.color));   // woven texture
  });
}
/* ---------- passport stamps ---------- */
const MINI: Record<string, string[]> = { A: ['010', '101', '111', '101', '101'], B: ['110', '101', '110', '101', '110'], C: ['011', '100', '100', '100', '011'], D: ['110', '101', '101', '101', '110'], E: ['111', '100', '110', '100', '111'], F: ['111', '100', '110', '100', '100'], G: ['011', '100', '101', '101', '011'], H: ['101', '101', '111', '101', '101'], I: ['111', '010', '010', '010', '111'], J: ['011', '001', '001', '101', '010'], K: ['101', '110', '100', '110', '101'], L: ['100', '100', '100', '100', '111'], M: ['101', '111', '111', '101', '101'], N: ['110', '101', '101', '101', '101'], O: ['010', '101', '101', '101', '010'], P: ['110', '101', '110', '100', '100'], Q: ['010', '101', '101', '011', '001'], R: ['110', '101', '110', '101', '101'], S: ['011', '100', '010', '001', '110'], T: ['111', '010', '010', '010', '010'], U: ['101', '101', '101', '101', '111'], V: ['101', '101', '101', '101', '010'], W: ['101', '101', '111', '111', '101'], X: ['101', '101', '010', '101', '101'], Y: ['101', '101', '010', '010', '010'], Z: ['111', '001', '010', '100', '111'] };
export const STAMP_SIZE = 52;
/** Passport stamp texture 'stamp_<cityId>_<plain|gold>' 52x52 (drawn for scale 1): round, rectangular or octagonal frame,
 *  double rule, the city glyph at 2x, initials on a band, stars, inked grunge. Gold stamps get a sun-gold ink and sparkles. */
export function stampTexture(scene: Phaser.Scene, city: Pick<City, 'id' | 'name' | 'stampIcon' | 'country'>, gold: boolean, dayLabel = ''): string {
  const key = `stamp_${city.id}_${gold ? 'gold' : 'plain'}`; if (scene.textures.exists(key)) return key;
  const ink = gold ? PAL.sun0 : [PAL.night3, PAL.sky0, PAL.grass0, PAL.dusk2, PAL.sea1][seedOf(city.id) % 5];
  const r = rng(seedOf(city.id)); const shape = r.int(0, 2); const S = STAMP_SIZE, c = S / 2;
  void dayLabel;
  return px(scene, key, S, S, ctx => {
    if (shape === 0) { circle(ctx, c, c, 24, ink); circle(ctx, c, c, 22, PAL.white); circle(ctx, c, c, 20, ink); circle(ctx, c, c, 19, PAL.white);
      for (let i = 0; i < 28; i++) { const a = (i / 28) * Math.PI * 2; P(ctx, c + Math.cos(a) * 23 - 0.5, c + Math.sin(a) * 23 - 0.5, PAL.white); } }   // perforated rim
    else if (shape === 1) { R(ctx, 3, 7, 46, 38, ink); R(ctx, 5, 9, 42, 34, PAL.white); R(ctx, 7, 11, 38, 30, ink); R(ctx, 8, 12, 36, 28, PAL.white); }
    else { for (let y = 0; y < 46; y++) { const cut = Math.max(0, 12 - y, y - 33); R(ctx, 3 + cut, 3 + y, 46 - cut * 2, 1, ink); } for (let y = 0; y < 42; y++) { const cut = Math.max(0, 11 - y, y - 30); R(ctx, 5 + cut, 5 + y, 42 - cut * 2, 1, PAL.white); }
      for (let y = 0; y < 38; y++) { const cut = Math.max(0, 10 - y, y - 27); R(ctx, 7 + cut, 7 + y, 38 - cut * 2, 1, ink); } for (let y = 0; y < 36; y++) { const cut = Math.max(0, 10 - y, y - 25); R(ctx, 8 + cut, 8 + y, 36 - cut * 2, 1, PAL.white); } }
    drawStampGlyph(ctx, city.stampIcon, c, c - 6, ink, 2);
    // initials band
    const ini = city.name.replace(/[^A-Za-z]/g, '').slice(0, 3).toUpperCase(); const bw = ini.length * 4 + 5;
    R(ctx, c - Math.ceil(bw / 2), 34, bw, 9, ink); ini.split('').forEach((ch, i) => glyph(ctx, MINI[ch] || MINI.O, c - Math.ceil(bw / 2) + 3 + i * 4, 36, PAL.white, 1));
    for (const sx of [c - Math.ceil(bw / 2) - 6, c + Math.ceil(bw / 2) + 2]) { P(ctx, sx + 2, 37, ink); R(ctx, sx + 1, 38, 3, 1, ink); P(ctx, sx + 2, 39, ink); }   // little stars
    if (gold) { for (const [x, y] of [[8, 8], [43, 10], [9, 42], [44, 41]]) { P(ctx, x, y, PAL.sun2); P(ctx, x - 1, y, PAL.sun3); P(ctx, x + 1, y, PAL.sun3); P(ctx, x, y - 1, PAL.sun3); P(ctx, x, y + 1, PAL.sun3); } }
    // grunge: knock out a few ink pixels and leave a lighter wear speckle, for the inked look
    const img = ctx.getImageData(0, 0, S, S); for (let i = 0; i < img.data.length; i += 4) if (img.data[i + 3] && r.chance(0.05)) img.data[i + 3] = 0; ctx.putImageData(img, 0, 0);
  });
}
const STAMP_GLYPHS: Record<string, string[]> = {
  palm: ['.##...##.', '#..#.#..#', '...###...', '..#.#.#..', '....#....', '....#....', '...#.....', '...#.....', '.#######.'],
  skyline: ['....#....', '...###...', '...###.#.', '.#.###.#.', '.#####.##', '.########', '#########', '#.#.#.#.#', '#########'],
  tram: ['....#....', '...#.#...', '.#######.', '.#.#.#.#.', '.#.#.#.#.', '.#######.', '.#######.', '..#...#..', '#########'],
  mountain: ['....#....', '...###...', '..#...#..', '..#####..', '.#######.', '.#######.', '#########', '#########', '.........'],
  peaks: ['.........', '..#......', '.###..#..', '.#.#.###.', '##.###.##', '#########', '#########', '#########', '.........'],
  andes: ['....#....', '...###...', '.#.#.#.#.', '###...###', '#.##.##.#', '#########', '#########', '#########', '.........'],
  torii: ['#########', '.#######.', '..#...#..', '#########', '..#...#..', '..#...#..', '..#...#..', '..#...#..', '.##...##.'],
  whale: ['.........', '.......##', '..####..#', '.######.#', '##.######', '#.#######', '.#######.', '...###...', '.........'],
  kite: ['....#....', '...###...', '..#####..', '.###.###.', '..#####..', '...###...', '....#.#..', '.....#.#.', '......#..'],
  wave: ['...###...', '..#...#..', '.#..##.#.', '.#.#..#..', '#..#.....', '#...#..##', '.#...###.', '#########', '.........'],
  stupa: ['....#....', '....#....', '...###...', '....#....', '..#####..', '.#######.', '.#######.', '#########', '#.#.#.#.#'],
  dune: ['......##.', '......##.', '.........', '...###...', '..#####..', '.#######.', '#########', '#########', '.........'],
  aurora: ['#...#....', '.#...#...', '..#...#..', '.#...#...', '#...#...#', '...#...#.', '..#...#..', '.........', '#########'],
  cactus: ['....#....', '...###...', '#..###...', '#..###..#', '##.###..#', '.#####.##', '...#####.', '...###...', '#########'],
  dome: ['....#....', '...###...', '..#####..', '.#######.', '.#######.', '#########', '#.#.#.#.#', '#.#.#.#.#', '#########'],
  castle: ['#.#.#.#.#', '#########', '.#######.', '.###.###.', '.#######.', '.##...##.', '.##.#.##.', '.##.#.##.', '#########'],
  temple: ['....#....', '...###...', '..#####..', '#########', '.#.#.#.#.', '.#.#.#.#.', '.#.#.#.#.', '#########', '#########'],
  tower: ['....#....', '....#....', '...###...', '...#.#...', '...###...', '..#...#..', '..#####..', '.#.....#.', '#.......#'],
  lake: ['.........', '..#....#.', '.###..###', '#########', '.........', '.#######.', '#.......#', '.#######.', '.........'],
  barn: ['....#....', '...###...', '..#####..', '.#######.', '#.#####.#', '..#.#.#..', '..##.##..', '..#.#.#..', '..#####..'],
  flatirons: ['.........', '..#......', '.##..#...', '.##.##.#.', '###.##.##', '###.#####', '#########', '#########', '.........'],
  dice: ['#########', '#.......#', '#.#...#.#', '#.......#', '#...#...#', '#.......#', '#.#...#.#', '#.......#', '#########'],
  leaf: ['....#....', '.#.###.#.', '.#######.', '#########', '.#######.', '..#####..', '.#..#..#.', '....#....', '....#....'],
  bridge: ['.........', '.#.....#.', '.##...##.', '#########', '#.#.#.#.#', '#.......#', '#.......#', '#.......#', '.........'],
  sun: ['#...#...#', '.#.....#.', '...###...', '..#####..', '#.#####.#', '..#####..', '...###...', '.#.....#.', '#...#...#'],
  alhambra: ['....#....', '...###...', '#.#####.#', '#########', '#.#.#.#.#', '#########', '##.###.##', '#...#...#', '#########'],
  bigben: ['....#....', '...###...', '...#.#...', '...###...', '..##.##..', '..#.#.#..', '..##.##..', '..#####..', '..#####..'],
  bike: ['.........', '.....#...', '..####...', '...#.#...', '.##.#.##.', '#..#.#..#', '#..#.#..#', '#.......#', '.##...##.'],
  bull: ['#.......#', '##.....##', '.#######.', '..#####..', '..#.#.#..', '..#####..', '...###...', '...#.#...', '.........'],
  edelweiss: ['....#....', '..#.#.#..', '...###...', '.###.###.', '...###...', '..#.#.#..', '....#....', '....#....', '...###...'],
  falls: ['#########', '#.#.#.#.#', '#.#.#.#.#', '#.#.#.#.#', '#.#.#.#.#', '..#.#.#..', '.#.#.#.#.', '#.#.#.#.#', '#########'],
  geyser: ['...#.#...', '..#.#.#..', '...#.#...', '....#....', '...###...', '....#....', '....#....', '..#####..', '#########'],
  junk: ['...#.#...', '..##.##..', '.###.###.', '.###.###.', '.###.###.', '....#....', '#########', '.#######.', '..#####..'],
  lantern: ['....#....', '...###...', '..#####..', '.#.#.#.#.', '.#######.', '.#.#.#.#.', '..#####..', '...###...', '....#....'],
  onsen: ['.#..#..#.', '#..#..#..', '.#..#..#.', '..#..#..#', '.........', '#.......#', '#.......#', '.#######.', '.........'],
  port: ['....#....', '...#.#...', '....#....', '..#####..', '....#....', '#...#...#', '##..#..##', '.##.#.##.', '..#####..'],
  pretzel: ['.##...##.', '#..#.#..#', '#...#...#', '#..#.#..#', '.##...##.', '.#.....#.', '..#...#..', '...###...', '.........'],
  reef: ['.........', '...###..#', '.######.#', '#.#######', '.######.#', '...###..#', '.#.....#.', '.##.#.##.', '#########'],
  stag: ['#.#...#.#', '.#.....#.', '..#...#..', '...###...', '..##.##..', '...###...', '...###...', '....#....', '.........'],
  tango: ['...#.#...', '..##.##..', '...#.#...', '..#####..', '.#.#.#.#.', '...#.#...', '..#...#..', '.#.....#.', '#.......#'],
  tuktuk: ['.#######.', '#.......#', '#.#####.#', '#.#...#.#', '#########', '#########', '.#.....#.', '###...###', '.#.....#.'],
  waffle: ['.........', '#########', '#.#.#.#.#', '#########', '#.#.#.#.#', '#########', '#.#.#.#.#', '#########', '.........'],
  yacht: ['....#....', '....##...', '....###..', '....####.', '....#####', '....#....', '#########', '.#######.', '..#####..'],
  compass: ['....#....', '...###...', '....#....', '.#..#..#.', '####.####', '.#..#..#.', '....#....', '...###...', '....#....'],
};
const STAMP_ALIAS: Record<string, string> = {'peak': 'peaks', 'flatiron': 'flatirons', 'maple': 'leaf'};
/** Tiny 9x9 glyphs for stamps and map pins by stampIcon key (s = pixel scale). */
export function drawStampGlyph(ctx: Ctx, icon: string, cx: number, cy: number, c: number, s = 1) {
  const p = STAMP_GLYPHS[STAMP_ALIAS[icon] ?? icon] ?? STAMP_GLYPHS.compass;
  glyph(ctx, p, Math.round(cx - (p[0].length * s) / 2), Math.round(cy - (p.length * s) / 2), c, s);
}
/** Coffee kit sprites: 'cf_grinder' (2-frame sheet), 'cf_kettle', 'cf_dripper', 'cf_cup' (5 fill frames), 'cf_steam'. */
export function buildCoffeeKit(scene: Phaser.Scene) {
  pxFrames(scene, 'cf_grinder', 20, 40, 2, (ctx, f) => {   // hand grinder: crank turns between frames
    R(ctx, 9, 3, 2, 6, PAL.gray1); if (f) { R(ctx, 10, 2, 8, 2, PAL.gray2); R(ctx, 16, 0, 3, 3, PAL.earth1); } else { R(ctx, 2, 2, 8, 2, PAL.gray2); R(ctx, 1, 0, 3, 3, PAL.earth1); }
    R(ctx, 5, 7, 10, 3, PAL.gray2); R(ctx, 5, 7, 10, 1, PAL.white);                                         // lid
    R(ctx, 4, 10, 12, 27, PAL.gray1); R(ctx, 5, 10, 2, 27, PAL.gray2); P(ctx, 5, 11, PAL.white); R(ctx, 13, 10, 3, 27, PAL.gray0);   // steel body
    R(ctx, 4, 16, 12, 2, PAL.earth1); R(ctx, 4, 16, 12, 1, PAL.earth2); R(ctx, 4, 29, 12, 2, PAL.earth1); R(ctx, 4, 29, 12, 1, PAL.earth2);   // wooden bands
    R(ctx, 3, 37, 14, 2, PAL.gray0); R(ctx, 3, 37, 14, 1, PAL.gray1);
    outline(ctx, 20, 40, PAL.ink); });
  px(scene, 'cf_kettle', 38, 31, ctx => {   // gooseneck pour-over kettle (drawn 1px in so the spout tip gets its outline too)
    ctx.translate(1, 1);
    R(ctx, 16, 2, 4, 2, PAL.ink); R(ctx, 12, 4, 12, 3, PAL.gray1); R(ctx, 12, 4, 12, 1, PAL.gray2);
    R(ctx, 9, 7, 18, 19, PAL.gray1); R(ctx, 10, 7, 4, 19, PAL.gray2); R(ctx, 11, 8, 1, 14, PAL.white); R(ctx, 23, 8, 4, 18, PAL.gray0);   // body, lit left, dark right
    R(ctx, 8, 26, 20, 2, PAL.night2); line(ctx, 9, 22, 4, 16, PAL.gray1); line(ctx, 8, 22, 3, 16, PAL.gray1); line(ctx, 4, 16, 1, 8, PAL.gray1); line(ctx, 3, 16, 0, 9, PAL.gray2); P(ctx, 1, 7, PAL.gray2);   // gooseneck
    R(ctx, 27, 9, 2, 2, PAL.ink); R(ctx, 29, 9, 3, 14, PAL.earth0); R(ctx, 29, 9, 1, 14, PAL.earth1); R(ctx, 27, 21, 2, 2, PAL.ink);      // handle
    R(ctx, 13, 14, 6, 4, PAL.night3); R(ctx, 14, 15, 2, 1, PAL.neon);                                                                   // thermometer dial
    ctx.setTransform(1, 0, 0, 1, 0, 0); outline(ctx, 38, 31, PAL.ink); });
  px(scene, 'cf_dripper', 24, 21, ctx => {   // ceramic cone on a stand (1px headroom for the rim's outline)
    ctx.translate(0, 1);
    for (let y = 0; y < 12; y++) { const w = 20 - Math.round(y * 1.1), x = 12 - w / 2; R(ctx, x, y, w, 1, PAL.white); P(ctx, x, y, PAL.white); R(ctx, x + w - 3, y, 3, 1, PAL.gray2); }
    R(ctx, 2, 0, 20, 1, PAL.gray2); for (const x of [7, 11, 15]) for (let y = 2; y < 10; y += 2) P(ctx, x + (y > 5 ? (x < 12 ? 1 : x > 12 ? -1 : 0) : 0), y, PAL.gray2);   // ribs
    R(ctx, 3, 12, 18, 2, PAL.gray1); R(ctx, 3, 12, 18, 1, PAL.gray2); R(ctx, 9, 14, 6, 4, PAL.earth1); R(ctx, 9, 14, 2, 4, PAL.earth2); R(ctx, 5, 18, 14, 2, PAL.earth0);
    ctx.setTransform(1, 0, 0, 1, 0, 0); outline(ctx, 24, 21, PAL.ink); });
  pxFrames(scene, 'cf_cup', 24, 20, 5, (ctx, f) => {   // glass mug on a saucer, filling up frame by frame
    R(ctx, 4, 5, 14, 13, PAL.sky3); R(ctx, 5, 6, 12, 11, PAL.sea3); R(ctx, 18, 8, 3, 7, PAL.sky3); R(ctx, 19, 9, 1, 5, PAL.night0);
    const fill = Math.round((f / 4) * 9); if (fill) { R(ctx, 5, 17 - fill, 12, fill, PAL.earth0); R(ctx, 5, 17 - fill, 12, 1, PAL.earth2); if (fill > 2) R(ctx, 14, 18 - fill, 2, fill - 2, PAL.earth1); }
    R(ctx, 5, 6, 1, 10, PAL.white); P(ctx, 7, 6, PAL.white);                                                       // glass glint
    R(ctx, 1, 18, 21, 2, PAL.gray2); R(ctx, 1, 18, 21, 1, PAL.white);
    outline(ctx, 24, 20, PAL.ink); });
  px(scene, 'cf_steam', 4, 4, ctx => { R(ctx, 1, 0, 2, 4, PAL.white); R(ctx, 0, 1, 4, 2, PAL.white); });
  px(scene, 'dot', 2, 2, ctx => R(ctx, 0, 0, 2, 2, PAL.white));
  px(scene, 'px1', 1, 1, ctx => R(ctx, 0, 0, 1, 1, PAL.white));
}
