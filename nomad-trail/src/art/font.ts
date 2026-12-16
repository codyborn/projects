// Procedural 5x7 pixel font -> Phaser BitmapFont 'pix' (and 'pix2' at 2x for headings).
import Phaser from 'phaser';
import { PAL } from '../core/palette';
import { makeCanvas, glyph } from './pixel';
import { G7, G7W, G7H } from './font7';

const G: Record<string, string[]> = {
' ':['00000','00000','00000','00000','00000','00000','00000'],
'!':['00100','00100','00100','00100','00100','00000','00100'],
'"':['01010','01010','01010','00000','00000','00000','00000'],
'#':['01010','01010','11111','01010','11111','01010','01010'],
'$':['00100','01111','10100','01110','00101','11110','00100'],
'%':['11000','11001','00010','00100','01000','10011','00011'],
'&':['01100','10010','10100','01000','10101','10010','01101'],
"'":['01100','00100','01000','00000','00000','00000','00000'],
'(':['00010','00100','01000','01000','01000','00100','00010'],
')':['01000','00100','00010','00010','00010','00100','01000'],
'*':['00000','00100','10101','01110','10101','00100','00000'],
'+':['00000','00100','00100','11111','00100','00100','00000'],
',':['00000','00000','00000','00000','01100','00100','01000'],
'-':['00000','00000','00000','11111','00000','00000','00000'],
'.':['00000','00000','00000','00000','00000','01100','01100'],
'/':['00000','00001','00010','00100','01000','10000','00000'],
'0':['01110','10001','10011','10101','11001','10001','01110'],
'1':['00100','01100','00100','00100','00100','00100','01110'],
'2':['01110','10001','00001','00010','00100','01000','11111'],
'3':['11111','00010','00100','00010','00001','10001','01110'],
'4':['00010','00110','01010','10010','11111','00010','00010'],
'5':['11111','10000','11110','00001','00001','10001','01110'],
'6':['00110','01000','10000','11110','10001','10001','01110'],
'7':['11111','00001','00010','00100','01000','01000','01000'],
'8':['01110','10001','10001','01110','10001','10001','01110'],
'9':['01110','10001','10001','01111','00001','00010','01100'],
':':['00000','01100','01100','00000','01100','01100','00000'],
';':['00000','01100','01100','00000','01100','00100','01000'],
'<':['00010','00100','01000','10000','01000','00100','00010'],
'=':['00000','00000','11111','00000','11111','00000','00000'],
'>':['01000','00100','00010','00001','00010','00100','01000'],
'?':['01110','10001','00001','00010','00100','00000','00100'],
'@':['01110','10001','00001','01101','10101','10101','01110'],
'A':['01110','10001','10001','11111','10001','10001','10001'],
'B':['11110','10001','10001','11110','10001','10001','11110'],
'C':['01110','10001','10000','10000','10000','10001','01110'],
'D':['11100','10010','10001','10001','10001','10010','11100'],
'E':['11111','10000','10000','11110','10000','10000','11111'],
'F':['11111','10000','10000','11110','10000','10000','10000'],
'G':['01110','10001','10000','10111','10001','10001','01111'],
'H':['10001','10001','10001','11111','10001','10001','10001'],
'I':['01110','00100','00100','00100','00100','00100','01110'],
'J':['00111','00010','00010','00010','00010','10010','01100'],
'K':['10001','10010','10100','11000','10100','10010','10001'],
'L':['10000','10000','10000','10000','10000','10000','11111'],
'M':['10001','11011','10101','10101','10001','10001','10001'],
'N':['10001','10001','11001','10101','10011','10001','10001'],
'O':['01110','10001','10001','10001','10001','10001','01110'],
'P':['11110','10001','10001','11110','10000','10000','10000'],
'Q':['01110','10001','10001','10001','10101','10010','01101'],
'R':['11110','10001','10001','11110','10100','10010','10001'],
'S':['01111','10000','10000','01110','00001','00001','11110'],
'T':['11111','00100','00100','00100','00100','00100','00100'],
'U':['10001','10001','10001','10001','10001','10001','01110'],
'V':['10001','10001','10001','10001','10001','01010','00100'],
'W':['10001','10001','10001','10101','10101','10101','01010'],
'X':['10001','10001','01010','00100','01010','10001','10001'],
'Y':['10001','10001','10001','01010','00100','00100','00100'],
'Z':['11111','00001','00010','00100','01000','10000','11111'],
'[':['01110','01000','01000','01000','01000','01000','01110'],
'\\':['00000','10000','01000','00100','00010','00001','00000'],
']':['01110','00010','00010','00010','00010','00010','01110'],
'^':['00100','01010','10001','00000','00000','00000','00000'],
'_':['00000','00000','00000','00000','00000','00000','11111'],
'`':['01000','00100','00010','00000','00000','00000','00000'],
'a':['00000','00000','01110','00001','01111','10001','01111'],
'b':['10000','10000','10110','11001','10001','10001','11110'],
'c':['00000','00000','01110','10000','10000','10001','01110'],
'd':['00001','00001','01101','10011','10001','10001','01111'],
'e':['00000','00000','01110','10001','11111','10000','01110'],
'f':['00110','01001','01000','11100','01000','01000','01000'],
'g':['00000','01111','10001','10001','01111','00001','01110'],
'h':['10000','10000','10110','11001','10001','10001','10001'],
'i':['00100','00000','01100','00100','00100','00100','01110'],
'j':['00010','00000','00110','00010','00010','10010','01100'],
'k':['10000','10000','10010','10100','11000','10100','10010'],
'l':['01100','00100','00100','00100','00100','00100','01110'],
'm':['00000','00000','11010','10101','10101','10001','10001'],
'n':['00000','00000','10110','11001','10001','10001','10001'],
'o':['00000','00000','01110','10001','10001','10001','01110'],
'p':['00000','00000','11110','10001','11110','10000','10000'],
'q':['00000','00000','01101','10011','01111','00001','00001'],
'r':['00000','00000','10110','11001','10000','10000','10000'],
's':['00000','00000','01110','10000','01110','00001','11110'],
't':['01000','01000','11100','01000','01000','01001','00110'],
'u':['00000','00000','10001','10001','10001','10011','01101'],
'v':['00000','00000','10001','10001','10001','01010','00100'],
'w':['00000','00000','10001','10001','10101','10101','01010'],
'x':['00000','00000','10001','01010','00100','01010','10001'],
'y':['00000','00000','10001','10001','01111','00001','01110'],
'z':['00000','00000','11111','00010','00100','01000','11111'],
'{':['00010','00100','00100','01000','00100','00100','00010'],
'|':['00100','00100','00100','00100','00100','00100','00100'],
'}':['01000','00100','00100','00010','00100','00100','01000'],
'~':['00000','01010','01010','11111','01110','00000','01110'], // coffee cup glyph
'\u00b7':['00000','00000','00000','01100','01100','00000','00000'], // middle dot
'\u2192':['00000','00100','00010','11111','00010','00100','00000'], // →
'\u2190':['00000','00100','01000','11111','01000','00100','00000'], // ←
'\u2014':['00000','00000','00000','11111','00000','00000','00000'], // em dash
'\u2019':['01000','01000','10000','00000','00000','00000','00000'], // ’
'\u2026':['00000','00000','00000','00000','00000','00000','10101'], // …
'\u2605':['00100','00100','11111','01110','01110','10001','00000'], // ★
'\u00e9':['00010','00100','01110','10001','11111','10000','01110'], // é
};
export function __glyphs(): Record<string, string[]> { return G; }
const EXTRA = '\u00b7\u2192\u2190\u2014\u2019\u2026\u2605\u00e9èùàáúü';
export const FONT_CHARS = Array.from({ length: 95 }, (_, i) => String.fromCharCode(32 + i)).join('') + EXTRA;
/** Make a string drawable by a given font: keep chars the table has, strip accents to the base letter otherwise (É -> E for the 5x7 font), '?' as last resort. */
export function fitText(s: string, fontKey: string): string {
  const table = fontKey.startsWith('pix7') ? G7 : G; let out = '';
  for (const c of s) {
    if (c === '\n' || (table[c] && FONT_CHARS.includes(c))) { out += c; continue; }
    const base = c.normalize('NFD').replace(/[\u0300-\u036f]/g, '');
    if (base && table[base]) { out += base; continue; }
    if (table[c]) { out += c; continue; }
    if (/[\p{L}\p{N}]/u.test(c)) out += '?';   /* an unknown letter or digit still needs a placeholder; emoji and symbols just vanish */
  }
  return out;
}
export const CW = 6, CH = 8; // cell size (5x7 glyph + 1px spacing)

/** Cell sizes of the body font 'pix7' (7x11 glyph + 1px spacing). */
export const CW7 = G7W + 1, CH7 = G7H + 1;

/**
 * Build the bitmap fonts (white glyphs, tint at use). Idempotent.
 *  - 'pix'  : 5x7 in a 6x8 cell (chunky headings, passport stamps)   'pix2' = the same at 2x
 *  - 'pix7' : 7x11 in an 8x12 cell (body text)
 * RetroFont's `size` is the CELL WIDTH, so fontSize == cell width renders at exactly 1x; see pixFont().
 */
export function buildPixelFont(scene: Phaser.Scene) {
  const fonts: [string, Record<string, string[]>, number, number, number][] = [
    ['pix', G, CW, CH, 1], ['pix2', G, CW, CH, 2], ['pix7', G7, CW7, CH7, 1],
  ];
  for (const [key, table, cw, ch, s] of fonts) {
    if (scene.cache.bitmapFont.exists(key)) continue;
    const perRow = 19, rows = Math.ceil(FONT_CHARS.length / perRow);
    const canvas = makeCanvas(cw * s * perRow, ch * s * rows, ctx => {
      for (let i = 0; i < FONT_CHARS.length; i++) {
        const c = FONT_CHARS[i]; const pat = table[c] || table['?'];
        glyph(ctx, pat, (i % perRow) * cw * s, Math.floor(i / perRow) * ch * s, PAL.white, s);
      }
    });
    const texKey = key + '_tex';
    if (scene.textures.exists(texKey)) scene.textures.remove(texKey);
    scene.textures.addCanvas(texKey, canvas);
    const cfg = { image: texKey, width: cw * s, height: ch * s, chars: FONT_CHARS, charsPerRow: perRow, 'spacing.x': 0, 'spacing.y': 0, 'offset.x': 0, 'offset.y': 0, lineSpacing: 2 * s } as any;
    const data = Phaser.GameObjects.RetroFont.Parse(scene, cfg);
    scene.cache.bitmapFont.add(key, data);
  }
}

/**
 * Snap a requested nominal px size to a bitmap font at an INTEGER scale, so glyph pixels stay even.
 * (Fractional scales are what made the old text look chewed: 1.33x turned some 1px strokes into 2px.)
 *   <= 11  'pix7' x1  (12px lines, 8px advance)    body text, buttons, HUD
 *   12-13  'pix'  x2  (16px lines, 12px advance)   chunky sub-headings, route rows
 *   14-23  'pix7' x2  (24px lines)                 headings, arrival city name, gate
 *   24-31  'pix7' x3  (36px lines)                 title, PAUSED
 *   >= 32  'pix7' x4
 */
export function pixFont(size: number): { key: string; fontSize: number } {
  if (size <= 11) return { key: 'pix7', fontSize: CW7 };
  if (size <= 13) return { key: 'pix', fontSize: CW * 2 };
  if (size <= 23) return { key: 'pix7', fontSize: CW7 * 2 };
  if (size <= 31) return { key: 'pix7', fontSize: CW7 * 3 };
  return { key: 'pix7', fontSize: CW7 * 4 };
}
/** Nominal sizes, one per integer pixel-font tier, largest last: txt(..., size) with any of these lands on exactly that tier. */
export const PIX_SIZES = [8, 12, 16, 24, 32] as const;
/** Exact metrics of the tier a nominal size snaps to (every font is monospaced): adv = px per char, lineH = px per line as
 *  BitmapText measures it (glyph cell + line spacing), glyphH = visible cell height, gap = the spacing under each line. */
export function pixMetrics(size: number): { key: string; fontSize: number; scale: number; adv: number; lineH: number; glyphH: number; gap: number } {
  const f = pixFont(size); const s7 = f.key === 'pix7'; const scale = f.fontSize / (s7 ? CW7 : CW);
  const cw = s7 ? CW7 : CW, ch = s7 ? CH7 : CH;
  return { ...f, scale, adv: cw * scale, lineH: (ch + 2) * scale, glyphH: ch * scale, gap: 2 * scale };
}
/** The tier index (0 = 'pix7' x1 body ... 4 = 'pix7' x4) of a nominal size. */
export function pixTier(size: number) { return size <= 11 ? 0 : size <= 13 ? 1 : size <= 23 ? 2 : size <= 31 ? 3 : 4; }
/** Convenience: bitmap text with palette tint. size 1 -> 'pix' (8px line), 2 -> 'pix2' (16px). */
export function ptext(scene: Phaser.Scene, x: number, y: number, text: string, color: number = PAL.white, size: 1 | 2 = 1) {
  const t = scene.add.bitmapText(x, y, size === 2 ? 'pix2' : 'pix', text); t.setTint(color); return t;
}
/** Word-wrap helper for fixed-width font (chars per line). */
export function wrap(text: string, maxChars: number): string {
  const out: string[] = []; for (const para of text.split('\n')) { let line = ''; for (const w of para.split(' ')) { if ((line + ' ' + w).trim().length > maxChars) { out.push(line); line = w; } else line = (line + ' ' + w).trim(); } out.push(line); } return out.join('\n');
}
