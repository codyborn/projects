// End-of-run share card: 1080x1920 PNG rendered at 1/4 scale then upscaled crisp.
import QRCode from 'qrcode';
import type { RunState, City, Settings } from '../core/types';
import { CONTINENT_OF } from '../core/types';
import { PAL, hex } from '../core/palette';
import { makeCanvas, bands, R, P, glyph, rng, lighter, darker, Ctx } from '../art/pixel';
import { renderGlobe } from '../art/globe';
import { drawStampGlyph } from '../art/sprites';

// 5x7 glyphs reused from font.ts would create a Phaser dependency; keep a compact text drawer here.
import { FONT_CHARS } from '../art/font';
import { G7 } from '../art/font7';
const GLYPHS: Record<string, string[]> = (() => { const m: Record<string, string[]> = {}; return m; })();
function text(ctx: Ctx, s: string, x: number, y: number, c: number, scale = 1, font?: Record<string, string[]>) {
  const f = font || GLYPHS; let cx = x; const adv = (f === G7 ? 8 : 6) * scale;
  for (const ch of s.toUpperCase()) { const pat = f[ch] || f[ch.normalize('NFD')[0]] || f['?'] || ['11111', '10001', '10001', '10001', '11111', '00000', '00000']; glyph(ctx, pat, cx, y, c, scale); cx += adv; }
}
/** Body text: the 7x11 'pix7' glyphs at 1x (9px caps, 8px advance, 12px line). */
function body(ctx: Ctx, s: string, x: number, y: number, c: number) { text(ctx, s, x, y, c, 1, G7); }
export function setShareFont(f: Record<string, string[]>) { Object.assign(GLYPHS, f); }
import STRINGS from '../data/strings.json';
const ENDING_TEXT: Record<string, string> = STRINGS.share;
/** Word-wrap to `cols` characters; a word longer than a line is broken across lines. Never truncates. */
function wrapLines(s: string, cols: number): string[] {
  const out: string[] = []; let line = '';
  for (let w of s.split(/\s+/)) { if (!w) continue;
    while (w.length > cols) { if (line) { out.push(line); line = ''; } out.push(w.slice(0, cols)); w = w.slice(cols); }
    if ((line + ' ' + w).trim().length > cols) { if (line) out.push(line); line = w; } else line = (line + ' ' + w).trim(); }
  if (line) out.push(line);
  return out;
}
function causeOf(state: RunState): string {
  if (state.ending?.cause) return state.ending.cause;
  if (state.ending?.kind === 'win') return `${state.visited.length} cities, ${state.day} days, home in one piece.`;
  if (state.ending?.kind === 'broke') return `The card declined in ${state.cityId.replace(/^./, c => c.toUpperCase())}, day ${state.day}. Emergency flight home.`;
  const last = [...state.log].reverse().find(l => /hospital|fever|burn|back|poison|otter|cancel|mosquito|delayed|wheel|mood|energy/i.test(l.text)) ?? state.log[state.log.length - 1];
  return last ? last.text : state.ending?.text ?? '';
}

/* GBA-style dialog box drawn into the card: ink rim with notched corners, a light inner line, a recessed shade, the fill, rivets */
function box(ctx: Ctx, x: number, y: number, w: number, h: number, fill: number, border: number) {
  R(ctx, x + 2, y + 2, w, h, PAL.ink); R(ctx, x + 1, y, w - 2, h, PAL.ink); R(ctx, x, y + 1, w, h - 2, PAL.ink);
  R(ctx, x + 1, y + 1, w - 2, h - 2, border); R(ctx, x + 2, y + 2, w - 4, h - 4, darker(fill)); R(ctx, x + 3, y + 3, w - 6, h - 6, fill);
  for (const [rx, ry] of [[x + 4, y + 4], [x + w - 6, y + 4], [x + 4, y + h - 6], [x + w - 6, y + h - 6]]) { R(ctx, rx, ry, 2, 2, lighter(border)); P(ctx, rx + 1, ry + 1, PAL.ink); }
}
export async function renderShareCard(state: RunState, cities: City[], settings?: Settings): Promise<HTMLCanvasElement> {
  const W = 270, H = 480; // x4 = 1080x1920
  const M = 18, COLS = Math.floor((W - 2 * M - 8) / 8), LH = 12, SLH = 15;   // body text: 'pix7' 8px advance, 12px lines; the stat rows get 3px more leading
  const win = state.ending?.kind === 'win';
  const cause = wrapLines(causeOf(state), COLS), ending = wrapLines(ENDING_TEXT[state.ending?.kind || 'quit'] || '', COLS);
  const statLines = [`DAY ${state.day} / 365`, `HEALTH ${Math.max(0, Math.round(state.health))}   MOOD ${Math.max(0, Math.round(state.mood))}`, typeof (state as any).money === 'number' ? `${state.visited.length} CITIES   $${Math.max(0, Math.round((state as any).money)).toLocaleString('en-US')} LEFT` : `${state.visited.length} CITIES   ${Object.values(state.stamps).filter(s => s === 'gold').length} GOLD STAMPS`, `${state.lostItems.length} ITEMS LOST   ${state.coffeeMornings} COFFEES`].flatMap(l => l.length <= COLS ? [l] : wrapLines(l, COLS));
  // measure the text block so the globe takes whatever height is left (the footer is pinned to the bottom)
  const footTop = H - 84, textH = statLines.length * SLH + (ending.length + cause.length + 1) * LH + 30;
  const stripH = 40, globeTop = 46, globeBot = footTop - 10 - textH - stripH - 18;
  const gr = Math.max(36, Math.min(74, Math.floor((globeBot - globeTop) / 2) - 3));
  const small = makeCanvas(W, H, ctx => {
    bands(ctx, 0, 0, W, H, [PAL.night0, PAL.night1, PAL.night1, PAL.night2, PAL.dusk0, PAL.dusk0, PAL.night1]);
    const r = rng(state.seed || 1); for (let i = 0; i < 120; i++) { const x = r.int(0, W - 1), y = r.int(0, H - 1); if ((y >= 8 && y <= 46) || y >= footTop - 6) continue;   /* no stars in the title / subtitle band or the footer text */
      P(ctx, x, y, r.chance(0.3) ? PAL.white : PAL.gray1); if (r.chance(0.08)) { P(ctx, x - 1, y, PAL.gray1); P(ctx, x + 1, y, PAL.gray1); P(ctx, x, y - 1, PAL.gray1); P(ctx, x, y + 1, PAL.gray1); } }
    // outer frame
    const rim = win ? PAL.sun1 : PAL.dusk2;
    R(ctx, 0, 0, W, 3, PAL.ink); R(ctx, 0, H - 3, W, 3, PAL.ink); R(ctx, 0, 0, 3, H, PAL.ink); R(ctx, W - 3, 0, 3, H, PAL.ink);
    R(ctx, 3, 3, W - 6, 1, rim); R(ctx, 3, H - 4, W - 6, 1, rim); R(ctx, 3, 3, 1, H - 6, rim); R(ctx, W - 4, 3, 1, H - 6, rim);
    // title: drop-shadowed 2x logo, then the verdict
    text(ctx, 'THE NOMAD TRAIL', M + 1, 15, PAL.dusk1, 2); text(ctx, 'THE NOMAD TRAIL', M, 14, PAL.sun3, 2);
    body(ctx, win ? STRINGS.share.circumnavigated : STRINGS.share.didNotMakeIt, M, 32, win ? PAL.neon : PAL.pink);
    // globe
    const cur = cities.find(c => c.id === state.cityId); const rot = cur ? -cur.lon : 0; const gcy = globeTop + gr + 3;
    renderGlobe(ctx, W / 2, gcy, gr, cities, state.visited, state.cityId, state.route.length ? state.route : state.visited, { rotation: rot });
    // passport strip: a cream page with the last seven stamps
    let y = gcy + gr + 10;
    box(ctx, M - 4, y, W - 2 * M + 8, stripH, PAL.white, PAL.earth2);
    const vis = state.visited.map(id => cities.find(c => c.id === id)).filter((c): c is City => !!c).slice(-7);
    vis.forEach((c, i) => { const x = M + 1 + i * 33, sy = y + 6; const gold = state.stamps[c.id] === 'gold'; const col = gold ? PAL.sun0 : [PAL.night3, PAL.sky0, PAL.grass0, PAL.dusk2][i % 4];
      for (let a = 0; a < 48; a++) { const ang = a / 48 * Math.PI * 2; P(ctx, x + 14 + Math.cos(ang) * 13, sy + 14 + Math.sin(ang) * 13, col); if (a % 2 === 0) P(ctx, x + 14 + Math.cos(ang) * 11, sy + 14 + Math.sin(ang) * 11, col); }
      drawStampGlyph(ctx, c.stampIcon, x + 14, sy + 14, col); if (gold) { P(ctx, x + 2, sy + 2, PAL.sun2); P(ctx, x + 26, sy + 3, PAL.sun2); } });
    y += stripH + 10;
    // stats + verdict + cause + score, in one dialog box sized to its lines
    box(ctx, M - 4, y, W - 2 * M + 8, textH, PAL.night1, rim);
    let ty = y + 8; statLines.forEach(l => { body(ctx, l, M + 4, ty, PAL.gray2); ty += SLH; }); ty += 1;
    R(ctx, M + 2, ty - 3, W - 2 * M - 4, 1, PAL.night3);
    ending.forEach(l => { body(ctx, l, M + 4, ty, win ? PAL.sun2 : PAL.red); ty += LH; });
    cause.forEach(l => { body(ctx, l, M + 4, ty, PAL.white); ty += LH; }); ty += 4;
    body(ctx, `SCORE ${Math.round(state.ending?.score ?? 0)}`, M + 4, ty, PAL.sun3);   /* belt and braces: an old save can still hold a float */
    if (settings?.bestScore) body(ctx, `BEST ${Math.round(settings.bestScore)}`, M + 4 + 14 * 8, ty, PAL.gray1);
    // continents: the second goal (a lit pip per continent reached)
    { const visited = new Set(state.visited.map(id => cities.find(c => c.id === id)).filter((c): c is City => !!c).map(c => CONTINENT_OF[c.region] as string));
      const all: [string, string][] = [['North America', 'N.AM'], ['South America', 'S.AM'], ['Europe', 'EUR'], ['Africa', 'AFR'], ['Asia', 'ASIA']];
      let x = M; all.forEach(([name, short]) => { const lit = visited.has(name); R(ctx, x, footTop + 3, 5, 5, PAL.ink); R(ctx, x + 1, footTop + 4, 3, 3, lit ? PAL.neon : PAL.gray0); if (lit) P(ctx, x + 1, footTop + 4, PAL.sea3);
        body(ctx, short, x + 8, footTop, lit ? PAL.neon : PAL.gray1); x += 8 + short.length * 8 + 6; }); }
    // QR + url
    { const qr = QRCode.create('https://cit.earth/trail', { errorCorrectionLevel: 'L' }); const n = qr.modules.size, m = 2, pad = 3, bx = n * m + pad * 2; const qx = W - M - bx, qy = H - 12 - bx;
      R(ctx, qx - 1, qy - 1, bx + 2, bx + 2, PAL.ink); R(ctx, qx, qy, bx, bx, PAL.white); for (let yy = 0; yy < n; yy++) for (let xx = 0; xx < n; xx++) if (qr.modules.get(yy, xx)) R(ctx, qx + pad + xx * m, qy + pad + yy * m, m, m, PAL.ink); }
    body(ctx, 'PLAY AT', M, H - 62, PAL.gray1); body(ctx, 'CIT.EARTH/TRAIL', M, H - 50, PAL.neon); body(ctx, STRINGS.share.tagline1, M, H - 32, PAL.gray1);
  });
  const big = document.createElement('canvas'); big.width = W * 4; big.height = H * 4; const bc = big.getContext('2d')!; bc.imageSmoothingEnabled = false; bc.drawImage(small, 0, 0, big.width, big.height);
  return big;
}
export async function shareOrDownload(canvas: HTMLCanvasElement, filename = 'nomad-trail.png'): Promise<'shared' | 'opened' | 'failed'> {
  const blob: Blob | null = await new Promise(res => canvas.toBlob(res, 'image/png'));
  if (!blob) return 'failed';
  const file = new File([blob], filename, { type: 'image/png' }); const nav = navigator as any;
  if (nav.share && nav.canShare && nav.canShare({ files: [file] })) { try { await nav.share({ files: [file], title: 'The Nomad Trail', text: 'My run on The Nomad Trail. cit.earth/trail' }); return 'shared'; } catch { /* cancelled */ } }
  const url = URL.createObjectURL(blob); const a = document.createElement('a'); a.href = url; a.download = filename; a.target = '_blank'; document.body.appendChild(a); a.click(); a.remove(); setTimeout(() => URL.revokeObjectURL(url), 10000); return 'opened';
}
export { FONT_CHARS, hex };
