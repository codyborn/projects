import Phaser from 'phaser';
import { PAL, hex } from '../core/palette';
import { GAME_W, GAME_H } from '../core/types';
import { pixFont, fitText, pixMetrics, pixTier, PIX_SIZES } from '../art/font';
import { lighter, darker } from '../art/pixel';
export { PAL, hex, GAME_W, GAME_H, pixMetrics, PIX_SIZES, lighter, darker };
export const FONT = 'monospace';
export type Size = number;
/** Smallest text size anywhere: 'pix7' x1 (8 px per char, 14 px per line). Text never steps below it. */
export const MIN_SIZE = 8;
/** Inner padding every label keeps from its container's edge. */
export const PAD = 4;

/* ---------- pure measuring (every pixel font is monospaced, so layout can be planned before a label exists) ---------- */
/** Break any single word longer than a line into line-sized chunks (Phaser's wrap only breaks at spaces). */
export function breakLongWords(s: string, maxChars: number) {
  if (maxChars < 1) return s;
  return s.split('\n').map(line => line.split(' ').map(w => { if (w.length <= maxChars) return w; const out: string[] = []; for (let i = 0; i < w.length; i += maxChars) out.push(w.slice(i, i + maxChars)); return out.join('\n'); }).join(' ')).join('\n');
}
/** The lines a label of this size shows when wrapped to maxW (mirrors BitmapText.setMaxWidth + breakLongWords). */
export function wrapLines(s: string, size: Size, maxW?: number): string[] {
  const m = pixMetrics(size); if (!maxW) return s.split('\n');
  const maxC = Math.max(1, Math.floor(maxW / m.adv)); const out: string[] = [];
  for (const para of breakLongWords(s, maxC).split('\n')) {
    let line = ''; const words = para.split(' ');
    words.forEach((w, i) => { const last = i === words.length - 1; const cand = line + w + (last ? '' : ' '); if (cand.length <= maxC || (last && (line + w).length <= maxC)) line = cand; else { out.push(line.replace(/ $/, '')); line = w + (last ? '' : ' '); } });
    out.push(line.replace(/ $/, ''));
  }
  return out;
}
/** Size of s at a nominal size, wrapped to maxW when given: { w, h, lines } in px (h = lines x lineH, as BitmapText reports it). */
export function measureText(s: string, size: Size, maxW?: number) {
  const m = pixMetrics(size); const lines = wrapLines(fitText(s, m.key), size, maxW);
  return { w: Math.max(0, ...lines.map(l => l.length)) * m.adv, h: lines.length * m.lineH, lines: lines.length };
}
/** The largest size <= size (stepping down at most `steps` tiers, never below minSize) at which s fits maxW x maxH. */
export function fitSize(s: string, size: Size, maxW: number, maxH: number, steps = 1, minSize: Size = MIN_SIZE) {
  let t = pixTier(size); const floor = pixTier(minSize); let cur = size;
  while (measureText(s, cur, maxW).h > maxH && steps-- > 0 && t > floor) { t--; cur = PIX_SIZES[t]; }
  return cur;
}
/** Next smaller pixel-font tier (never below MIN_SIZE). */
export function stepDown(size: Size) { return PIX_SIZES[Math.max(0, pixTier(size) - 1)]; }

/* ---------- labels ---------- */
type LabelX = Label & { __size?: number; __wrapW?: number; __raw?: string; __pix?: boolean };
/** Pixel-look text: bitmap fonts 'pix7'/'pix' at integer scale (see pixFont) when registered, otherwise crisp monospace.
 *  opts.wrap wraps at word boundaries to that width (words longer than a line are broken too); the wrap and the glyph
 *  filter survive later setText() calls. opts.maxH (with wrap) steps the size down one tier if the wrapped text is too tall. */
export function txt(scene: Phaser.Scene, x: number, y: number, s: string, size: Size = 12, color: number = PAL.white, opts: { align?: string; wrap?: number; bold?: boolean; maxH?: number } = {}) {
  if (scene.cache.bitmapFont.exists('pix7')) {
    const f = pixFont(size);
    const t = scene.add.bitmapText(Math.round(x), Math.round(y), f.key, '', f.fontSize).setTint(color) as unknown as LabelX;
    t.__size = size; t.__pix = true; patchSetText(t);
    if (opts.wrap) (t as any).setMaxWidth(opts.wrap); t.__wrapW = opts.wrap || 0;
    if (opts.align === 'center') (t as any).setCenterAlign(); else if (opts.align === 'right') (t as any).setRightAlign();
    t.setText(s);
    if (opts.wrap && opts.maxH) fitLabel(t, opts.wrap, opts.maxH);
    return t as Label;
  }
  const t = scene.add.text(Math.round(x), Math.round(y), s, { fontFamily: FONT, fontSize: size + 'px', color: hex(color), fontStyle: opts.bold === false ? 'normal' : 'bold',
    align: opts.align ?? 'left', wordWrap: opts.wrap ? { width: opts.wrap, useAdvancedWrap: true } : undefined, resolution: 1 });
  return t as unknown as Label;
}
function patchSetText(t: LabelX) {
  const orig = (t as any).setText.bind(t);
  (t as any).setText = (v: string | string[] | number) => {
    let s = Array.isArray(v) ? v.join('\n') : (v === undefined || v === null ? '' : String(v)); t.__raw = s;
    const m = pixMetrics(t.__size ?? 8); s = fitText(s, m.key); if (t.__wrapW) s = breakLongWords(s, Math.max(1, Math.floor(t.__wrapW / m.adv)));
    return orig(s);
  };
}
/** Re-wrap a label to maxW (0 = no wrap). Works on bitmap and fallback labels. */
export function setLabelWrap(l: Label, maxW: number) {
  const t = l as LabelX;
  if (t.__pix) { (t as any).setMaxWidth(maxW); t.__wrapW = maxW; t.setText(t.__raw ?? t.text); }
  else (l as any).setWordWrapWidth?.(maxW || null, true);
  return l;
}
/** Switch a label to another integer pixel-font tier (keeps text, wrap, tint and align). */
export function setLabelSize(l: Label, size: Size) {
  const t = l as LabelX;
  if (t.__pix) { const f = pixFont(size); (t as any).setFont(f.key, f.fontSize); t.__size = size; t.setText(t.__raw ?? t.text); }
  else (l as any).setFontSize?.(size);
  return l;
}
/** Nominal size a label was made with (8 when unknown). */
export function labelSize(l: Label) { return (l as LabelX).__size ?? 8; }
/** Rendered height of a (wrapped) label in px, scale included: what to stack the next row under. */
export function labelHeight(l: Label) { return l.height * ((l as any).scaleY ?? 1); }
/** Rendered width of a label in px, scale included. */
export function labelWidth(l: Label) { return l.width * ((l as any).scaleX ?? 1); }
/** Make a label fit a maxW x maxH box: wrap to maxW, then, while still too tall, step the font down (at most `steps`
 *  tiers, default 1, never below opts.minSize / MIN_SIZE). Returns the label; check labelHeight() if it must grow its box. */
export function fitLabel(l: Label, maxW: number, maxH: number, opts: { steps?: number; minSize?: Size } = {}) {
  setLabelWrap(l, maxW); let steps = opts.steps ?? 1; const floor = pixTier(opts.minSize ?? MIN_SIZE);
  while (labelHeight(l) > maxH && steps-- > 0 && pixTier(labelSize(l)) > floor) setLabelSize(l, stepDown(labelSize(l)));
  return l;
}
/** Tag a container / graphics that hosts text with the box its text must stay inside (local coords): the text-fit audit reads it. */
export function tagRect<T extends object>(o: T, x: number, y: number, w: number, h: number): T { (o as any).__rect = { x, y, w, h }; return o; }

/** Common surface of Text and BitmapText that scenes use. */
export interface Label extends Phaser.GameObjects.GameObject {
  x: number; y: number; width: number; height: number; alpha: number; visible: boolean; text: string;
  setText(s: string | string[]): this; setOrigin(x: number, y?: number): this; setPosition(x: number, y?: number): this; setAlpha(a: number): this;
  setVisible(v: boolean): this; setDepth(d: number): this; setScrollFactor(x: number, y?: number): this; setScale(x: number, y?: number): this;
  setTint?(c: number): this; setColor?(c: string): this; destroy(): void; setInteractive(...a: any[]): this; setStyle?(s: any): this;
}
export function setLabelColor(l: Label, color: number) { if (l.setTint) l.setTint(color); else if (l.setColor) l.setColor(hex(color)); }
export const SAFE_TOP = 22, SAFE_BOTTOM = 18;
export function rect(scene: Phaser.Scene, x: number, y: number, w: number, h: number, fill: number, outline?: number) {
  const g = scene.add.graphics(); g.fillStyle(fill, 1); g.fillRect(x, y, w, h); if (outline !== undefined) { g.lineStyle(1, outline, 1); g.strokeRect(x + 0.5, y + 0.5, w - 1, h - 1); } return g;
}
export function statColor(v: number) { return v > 60 ? PAL.grass2 : v > 30 ? PAL.sun1 : PAL.red; }
export function clamp(v: number, a: number, b: number) { return Math.max(a, Math.min(b, v)); }
export const TRANSPORT_GLYPH: Record<string, string> = { flight: '✈', train: '🚆', bus: '🚌', ferry: '⛴', campervan: '🚐', trek: '🥾', car: '🚗' };
export const MONTHS = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];

/* ---------- GBA-style chrome, drawn into any Graphics (Panel, Button, Toast, the mini-game cards use these) ---------- */
/** A rect with its four corner pixels cut (the chunky rounded look of handheld UI). */
export function notchRect(g: Phaser.GameObjects.Graphics, x: number, y: number, w: number, h: number, c: number, a = 1, n = 1) {
  g.fillStyle(c, a); if (w <= 2 * n || h <= 2 * n) { g.fillRect(x, y, w, h); return g; }
  g.fillRect(x + n, y, w - 2 * n, h); g.fillRect(x, y + n, n, h - 2 * n); g.fillRect(x + w - n, y + n, n, h - 2 * n); return g;
}
export interface FrameOpts { fill?: number; border?: number; alpha?: number; shadow?: boolean; rivets?: boolean; title?: number; strip?: number }
/** Dialog-box chrome: 2px drop shadow, dark outer line (notched corners), light inner line, a recessed shade line, the fill,
 *  corner rivets, and an optional darker title strip of `title` px under the top border. Returns the inner content box. */
export function drawFrame(g: Phaser.GameObjects.Graphics, x: number, y: number, w: number, h: number, o: FrameOpts = {}) {
  const fill = o.fill ?? PAL.night1, border = o.border ?? PAL.gray1, a = o.alpha ?? 1;
  if (o.shadow !== false) notchRect(g, x + 2, y + 2, w, h, PAL.ink, Math.min(1, a + 0.2), 2);
  notchRect(g, x, y, w, h, PAL.ink, Math.max(a, 0.9), 2);
  notchRect(g, x + 1, y + 1, w - 2, h - 2, border, 1, 1);
  g.fillStyle(darker(fill), Math.max(a, 0.9)).fillRect(x + 2, y + 2, w - 4, h - 4);
  g.fillStyle(fill, a).fillRect(x + 3, y + 3, w - 6, h - 6);
  g.fillStyle(lighter(fill), Math.min(1, a) * 0.5).fillRect(x + 3, y + 3, w - 6, 1);   // soft top light
  if (o.title) {
    g.fillStyle(o.strip ?? darker(fill), 1).fillRect(x + 3, y + 3, w - 6, o.title);
    g.fillStyle(border, 1).fillRect(x + 3, y + 3 + o.title, w - 6, 1); g.fillStyle(PAL.ink, 1).fillRect(x + 3, y + 4 + o.title, w - 6, 1);
  }
  if (o.rivets !== false && w >= 40 && h >= 30) for (const [rx, ry] of [[x + 5, y + 5], [x + w - 7, y + 5], [x + 5, y + h - 7], [x + w - 7, y + h - 7]]) {
    g.fillStyle(lighter(border), 1).fillRect(rx, ry, 2, 2); g.fillStyle(PAL.ink, 1).fillRect(rx + 1, ry + 1, 1, 1);
  }
  const top = o.title ? o.title + 5 : 3; return { x: x + 3, y: y + top, w: w - 6, h: h - top - 3 };
}
/** Chunky bevelled button face centred on (cx, cy): ink outline with notched corners, 2px light top, 3px dark base,
 *  2px drop shadow; pressed = shifted down 2 onto its shadow with a focus ring. Returns the face's y offset (0 or 2). */
export function drawBevel(g: Phaser.GameObjects.Graphics, cx: number, cy: number, w: number, h: number, face: number, state: 'up' | 'down' | 'off' = 'up', focus: number = PAL.sun2) {
  const x = Math.round(cx - w / 2), y0 = Math.round(cy - h / 2), dy = state === 'down' ? 2 : 0, y = y0 + dy, fh = h - 2;
  const f = state === 'off' ? PAL.night1 : face, lt = state === 'off' ? PAL.night2 : lighter(f), dk = state === 'off' ? PAL.night0 : darker(f);
  if (state !== 'down') notchRect(g, x, y0 + 2, w, fh, PAL.ink, 1, 2);
  notchRect(g, x, y, w, fh, PAL.ink, 1, 2);
  g.fillStyle(f, 1).fillRect(x + 1, y + 1, w - 2, fh - 2);
  g.fillStyle(lt, 1).fillRect(x + 2, y + 1, w - 4, 2).fillRect(x + 1, y + 2, 1, fh - 6);
  g.fillStyle(dk, 1).fillRect(x + 2, y + fh - 4, w - 4, 3).fillRect(x + w - 2, y + 2, 1, fh - 5);
  if (state === 'up') { g.fillStyle(lighter(lt), 1).fillRect(x + 3, y + 1, 3, 1); }   // specular glint, top-left
  if (state === 'down') { g.lineStyle(1, focus, 1); g.strokeRect(x + 1.5, y + 1.5, w - 3, fh - 3); }
  return dy;
}
