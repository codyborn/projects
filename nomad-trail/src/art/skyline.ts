// Per-city parallax skylines: sky + far + mid + near layers as TileSprites, with animated bits.
import Phaser from 'phaser';
import { PAL } from '../core/palette';
import type { City, Region } from '../core/types';
import { makeCanvas, R, P, line, circle, rng, seedOf, speckle, Ctx, lighter, darker, outline } from './pixel';

export type TimeOfDay = 'dawn' | 'day' | 'dusk' | 'night';
export type Climate = City['climate'];
export interface Skyline {
  container: Phaser.GameObjects.Container; layers: Phaser.GameObjects.TileSprite[]; sky: Phaser.GameObjects.Image;
  horizonY: number; width: number; height: number;
  scroll(dx: number): void; update(dt: number): void; destroy(): void; setTimeOfDay(t: TimeOfDay): void;
}
const SKY: Record<TimeOfDay, number[]> = {
  dawn: [PAL.night2, PAL.dusk0, PAL.dusk2, PAL.sun1, PAL.sun3], day: [PAL.sky0, PAL.sky1, PAL.sky2, PAL.sky3],
  dusk: [PAL.night1, PAL.dusk1, PAL.dusk3, PAL.sun0, PAL.sun2], night: [PAL.night0, PAL.night0, PAL.night1, PAL.night2],
};
const GROUND: Record<TimeOfDay, number> = { dawn: PAL.night0, day: PAL.night1, dusk: PAL.night0, night: PAL.night0 };
const SIL: Record<TimeOfDay, [number, number, number]> = { // far, mid, near silhouette colors
  dawn: [PAL.dusk0, PAL.night2, PAL.night1], day: [PAL.sky1, PAL.night3, PAL.night2], dusk: [PAL.dusk1, PAL.night2, PAL.night1], night: [PAL.night1, PAL.night1, PAL.night0],
};
const WIN: Record<TimeOfDay, number> = { dawn: PAL.sun2, day: PAL.sky3, dusk: PAL.sun2, night: PAL.sun3 };

type Drawer = (ctx: Ctx, w: number, hy: number, layer: 'far' | 'mid' | 'near', c: number, win: number, r: ReturnType<typeof rng>, tod: TimeOfDay) => void;

function mountains(ctx: Ctx, w: number, hy: number, c: number, r: ReturnType<typeof rng>, amp: number, jag: number, snow?: number) {
  let x = 0; const pts: number[] = []; while (x <= w) { pts.push(hy - r.int(amp * 0.3, amp)); x += jag; }
  const prof: number[] = []; for (let px = 0; px < w; px++) { const i = Math.floor(px / jag), t = (px % jag) / jag; const y = Math.round(pts[i] * (1 - t) + (pts[Math.min(i + 1, pts.length - 1)]) * t); prof.push(y); R(ctx, px, y, 1, hy - y + 2, c); if (snow !== undefined && y < hy - amp * 0.6) R(ctx, px, y, 1, Math.min(3, hy - y), snow); }
  ridgeLight(ctx, prof, hy, c, snow);
}
/** Lit ridges, light from the top-left: slopes that rise to the right get a 1 px rim and a dithered lit face under it, falling slopes a dithered shade. */
function ridgeLight(ctx: Ctx, prof: number[], hy: number, c: number, snow?: number) {
  const lt = lighter(c), dk = darker(c); if (lt === c && dk === c) return;
  for (let px = 1; px < prof.length - 1; px++) { const y = prof[px], rising = prof[Math.min(prof.length - 1, px + 4)] <= prof[Math.max(0, px - 4)]; const depth = Math.min(10, hy - y - 2); if (depth < 3) continue;
    const top = snow !== undefined && y < hy - 4 ? y + 3 : y;
    const steep = Math.abs(prof[px + 1] - prof[px - 1]) >= 2;   /* rim side from a 9 px window, so shallow runs get an unbroken rim; dither only on steep faces: on shallow ones it reads as a dotted stripe along the ridge */
    if (rising) { if (top === y) P(ctx, px, y, lt); if (steep) for (let k = 1; k < Math.min(depth, 4); k++) if (((px + top + k) & 1) === 0) P(ctx, px, top + k, lt); }
    else if (steep) for (let k = 2; k < Math.min(depth, 6); k++) if (((px + top + k) & 1) === 0) P(ctx, px, top + k, dk); }
}
/** Like mountains(), but snow only caps the highest peaks (capFrac of the amplitude) instead of lining every upper slope. */
function peaks(ctx: Ctx, w: number, hy: number, c: number, r: ReturnType<typeof rng>, amp: number, jag: number, snow: number, capFrac = 0.82) {
  let x = 0; const pts: number[] = []; while (x <= w) { pts.push(hy - r.int(amp * 0.3, amp)); x += jag; }
  const prof: number[] = []; for (let px = 0; px < w; px++) { const i = Math.floor(px / jag), t = (px % jag) / jag; const y = Math.round(pts[i] * (1 - t) + (pts[Math.min(i + 1, pts.length - 1)]) * t); prof.push(y); R(ctx, px, y, 1, hy - y + 2, c); }
  ridgeLight(ctx, prof, hy, c);
  /* snow caps: lit white on the rising (left-facing) side, gray2 in shade, with a ragged dithered lower edge */
  for (let px = 0; px < w; px++) { const y = prof[px]; if (y < hy - amp * capFrac) { const d = Math.min(5, Math.round((hy - amp * capFrac - y) * 0.6) + 1); const lit = px + 1 < w && prof[px + 1] < y || px > 0 && prof[px - 1] > y;
    R(ctx, px, y, 1, d, lit ? snow : (snow === PAL.white ? PAL.gray2 : snow)); if (px % 2 === 0) P(ctx, px, y + d, lit ? snow : PAL.gray2); } }
}
function buildings(ctx: Ctx, w: number, hy: number, c: number, win: number, r: ReturnType<typeof rng>, minH: number, maxH: number, minW: number, maxW: number, lit = 0.35) {
  /* the main rng is consumed exactly as before (landmarks drawn after this keep their spots); roof details use their own */
  const lt = lighter(c), dk = darker(c), wd = darker(win), q = rng(seedOf(`${w}|${hy}|${c}|${minH}|${maxH}`));
  let x = -r.int(0, 8); while (x < w) { const bw = r.int(minW, maxW), bh = r.int(minH, maxH), top = hy - bh; R(ctx, x, top, bw, bh + 2, c);
    if (bw >= 6) { R(ctx, x, top, 1, bh + 2, lt); R(ctx, x, top, bw - 1, 1, lt); R(ctx, x + bw - 1, top + 1, 1, bh + 1, dk); }   /* lit left face and roof edge, shaded right face */
    if (bh > 24 && bw >= 10 && q.chance(0.35)) { R(ctx, x + 1, top + 6, bw - 2, 1, dk); }   /* a floor band */
    for (let wy = top + 3; wy < hy - 2; wy += 4) for (let wx = x + 2; wx < x + bw - 2; wx += 3) { if (r.chance(lit)) { P(ctx, wx, wy, win); if (wy + 1 < hy - 2) P(ctx, wx, wy + 1, wd); } else if (bw >= 9) P(ctx, wx, wy, dk); }
    if (bw >= 10 && q.chance(0.4)) { const tx = x + 2 + q.int(0, bw - 8); R(ctx, tx, top - 3, 4, 3, c); P(ctx, tx, top - 3, lt); R(ctx, tx + 1, top - 4, 2, 1, c); }   /* rooftop tank or plant room */
    if (r.chance(0.3)) { const ah = r.int(3, 9), ax = x + Math.floor(bw / 2); R(ctx, ax, top - ah, 1, 9, c); P(ctx, ax, top - ah - 1, win === PAL.sky3 ? lt : PAL.red); }   /* antenna with a beacon */
    x += bw + r.int(1, 4); }
}
/** Palms the size of the La Paz cacti (48 to 68 px) with real mass: a trunk 5 to 7 px wide at the base tapering to 3 to 4 px at
 *  the crown (shaded far side, ring marks), and a head that is a chunky canopy first (a solid irregular ellipse about as wide as the
 *  tree is tall) with 8 to 10 fronds drawn over it, 3 px thick at the crown thinning to 1 px, leaflet fringes on both sides so they
 *  merge into the mass. Coconut cluster under the crown, dithered ground shadow. Dawn, dusk and night draw the whole tree in the
 *  layer silhouette colour so it reads against the sky. Three size classes for depth. */
function palms(ctx: Ctx, w: number, hy: number, c: number, r: ReturnType<typeof rng>, n: number, tod: TimeOfDay = 'dusk', xs?: number[]) {   /* xs: fixed trunk positions (else spread across w with jitter) */
  const day = tod === 'day';
  const trunk = day ? PAL.earth1 : c, trunkDk = day ? PAL.earth0 : c, ring = day ? PAL.earth2 : c;
  const frond = day ? PAL.grass1 : c, frondLt = day ? PAL.grass2 : c, frondDk = day ? PAL.grass0 : c;
  const nut = day ? PAL.earth0 : c, shadow = day ? PAL.night2 : c;
  const sizes = [48, 58, 68];   /* the cardón cacti run 52 to 78 px */
  for (let i = 0; i < n; i++) {
    const x = xs ? xs[i % xs.length] : Math.round((i + 0.5) * (w / n) + r.int(-w / (3 * n), w / (3 * n)));
    const h = sizes[r.int(0, 2)] + r.int(-3, 3), lean = r.pick([-1, 1]) * r.int(4, 9), k = h / 58;
    const baseW = r.int(5, 7), topW = r.int(3, 4);
    /* ground shadow: a low dithered ellipse on the lean side */
    for (let sx = -14; sx <= 14; sx++) if ((sx + i) % 2 === 0) P(ctx, x + Math.sign(lean) * 5 + sx, hy + (Math.abs(sx) > 9 ? 0 : 1), shadow);
    /* trunk: quadratic lean, tapering width, 1 to 2 px shade on the far side, a lighter ring every 5 px */
    let tx = x, ty = hy - h;
    for (let y = 0; y <= h; y++) { const t = y / h; const cx = x + Math.round(lean * (1 - t) * (1 - t)); const wdt = Math.round(baseW - (baseW - topW) * t); const sh = wdt >= 6 ? 2 : 1;
      R(ctx, cx - Math.floor(wdt / 2), hy - y, wdt, 1, trunk); R(ctx, cx - Math.floor(wdt / 2) + wdt - sh, hy - y, sh, 1, trunkDk);
      if (y % 5 === 0 && y < h - 4) R(ctx, cx - Math.floor(wdt / 2), hy - y, wdt - sh, 1, ring);
      if (y === h) { tx = cx; ty = hy - y; } }
    /* canopy mass: a solid irregular ellipse, about as wide as the tree is tall, sitting on the crown */
    const cw = Math.round(h * 0.26), ch = Math.round(h * 0.2), cy = ty + Math.round(ch * 0.25);
    for (let yy = -ch; yy <= ch; yy++) { const hw = Math.round(cw * Math.sqrt(Math.max(0, 1 - (yy / ch) * (yy / ch))) + r.int(-3, 2)); if (hw > 0) R(ctx, tx - hw, cy + yy, hw * 2 + 1, 1, frondDk); }
    if (day) for (let yy = -ch; yy <= -Math.round(ch * 0.3); yy++) { const hw = Math.round(cw * 0.7 * Math.sqrt(Math.max(0, 1 - (yy / ch) * (yy / ch)))); if (hw > 0) R(ctx, tx - hw, cy + yy, hw * 2 + 1, 1, frond); }
    /* fronds over the mass: 3 px thick at the crown thinning to 1, leaflet fringes both sides, lit top edge by day */
    const nf = r.int(8, 10);
    for (let f = 0; f < nf; f++) {
      const a = -Math.PI + Math.PI * ((f + 0.5) / nf) + (r.next() - 0.5) * 0.25;
      const len = (26 + r.int(0, 10)) * k, droop = (18 + r.int(0, 10)) * k, steps = Math.round(len * 1.6);
      const dirx = Math.cos(a), diry = Math.sin(a) * 0.75;
      let px0 = tx, py0 = ty;
      for (let sIdx = 0; sIdx <= steps; sIdx++) { const t = sIdx / steps; const fx = tx + dirx * len * t, fy = ty + diry * len * t + droop * t * t;
        const th = t < 0.4 ? 3 : t < 0.75 ? 2 : 1;
        R(ctx, fx, fy - Math.floor(th / 2), 1, th, frond);
        if (day && t > 0.05) P(ctx, fx, fy - Math.floor(th / 2) - 1, frondLt);
        if (t > 0.15 && sIdx % 2 === 0) { const tanx = fx - px0, tany = fy - py0, tl = Math.hypot(tanx, tany) || 1; const nx = -tany / tl, ny = tanx / tl; const ll = Math.max(1, Math.round((1 - t) * 5 * k) + 1);
          line(ctx, fx, fy + Math.ceil(th / 2), fx + nx * ll * 0.4, fy + Math.ceil(th / 2) + Math.abs(ny) * ll + 1, frondDk);
          line(ctx, fx, fy + Math.ceil(th / 2), fx - nx * ll * 0.4, fy + Math.ceil(th / 2) + Math.abs(ny) * ll + 1, frondDk);
          if (day) P(ctx, fx, fy + Math.ceil(th / 2) + ll + 1, frond); }
        px0 = fx; py0 = fy;
      }
    }
    /* coconuts under the crown */
    R(ctx, tx - 2, ty + 2, 2, 2, nut); R(ctx, tx + 1, ty + 2, 2, 2, nut); R(ctx, tx - 1, ty + 4, 2, 2, nut);
  }
}
/** Riviera umbrella pines (pin parasol): a slim leaning trunk that forks near the top, and a broad flat-topped dome of foliage
 *  about as wide as the tree is tall, built from overlapping clumps with a ragged underside. Dawn, dusk and night use the layer
 *  silhouette colour. */
function umbrellaPines(ctx: Ctx, w: number, hy: number, c: number, r: ReturnType<typeof rng>, n: number, tod: TimeOfDay = 'dusk') {
  const day = tod === 'day';
  const trunk = day ? PAL.earth1 : c, trunkDk = day ? PAL.earth0 : c, leaf = day ? PAL.grass0 : c, leafLt = day ? PAL.grass1 : c, shadow = day ? PAL.night2 : c;
  const sizes = [40, 50, 60];
  for (let i = 0; i < n; i++) {
    const x = Math.round((i + 0.5) * (w / n) + r.int(-w / (3 * n), w / (3 * n)));
    const h = sizes[r.int(0, 2)] + r.int(-3, 3), lean = r.pick([-1, 1]) * r.int(2, 6);
    for (let sx = -10; sx <= 10; sx++) if ((sx + i) % 2 === 0) P(ctx, x + Math.sign(lean) * 3 + sx, hy + 1, shadow);
    /* trunk: 4 px at the base thinning to 2, shaded far side */
    let tx = x, ty = hy - h * 0.72;
    for (let y = 0; y <= h * 0.72; y++) { const t = y / (h * 0.72); const cx = x + Math.round(lean * t); const wdt = t < 0.5 ? 4 : t < 0.8 ? 3 : 2;
      R(ctx, cx - Math.floor(wdt / 2), hy - y, wdt, 1, trunk); P(ctx, cx - Math.floor(wdt / 2) + wdt - 1, hy - y, trunkDk); tx = cx; ty = hy - y; }
    /* forking branches up into the dome */
    for (const dx of [-1, 1]) { const bx = tx + dx * r.int(6, 12), by = ty - r.int(6, 10); line(ctx, tx, ty, bx, by, trunk); line(ctx, tx + 1, ty, bx + 1, by, trunkDk); }
    /* dome: three overlapping flattened ellipses, flat-ish top, ragged underside */
    const cw = Math.round(h * 0.45), chh = Math.round(h * 0.16), cy = ty - Math.round(h * 0.12);
    for (const [ox, oy, sc] of [[-cw * 0.45, 3, 0.65], [cw * 0.45, 3, 0.65], [0, 0, 1]]) {
      const ecw = Math.round(cw * sc), ech = Math.round(chh * sc);
      for (let yy = -ech; yy <= ech; yy++) { const t = yy / ech; const hw = Math.round(ecw * Math.sqrt(Math.max(0, 1 - t * t)) * (yy > 0 ? 0.9 : 1) + (yy > 0 ? r.int(-3, 1) : r.int(-1, 1)));
        if (hw > 0) R(ctx, tx + ox - hw, cy + oy + yy, hw * 2 + 1, 1, yy < -ech * 0.35 && day ? leafLt : leaf); }
    }
    /* ragged tufts hanging below the dome */
    for (let k = 0; k < 6; k++) { const ux = tx + r.int(-cw, cw); R(ctx, ux, cy + chh + r.int(0, 2), r.int(2, 4), r.int(2, 4), leaf); }
  }
}
function sandDunes(ctx: Ctx, w: number, hy: number, lit: number, shade: number, r: ReturnType<typeof rng>, maxH = 34) {
  let x = 0; while (x < w) { const dw = r.int(70, 130), dh = r.int(14, maxH), crest = r.int(0.35 * dw, 0.6 * dw);
    for (let i = 0; i < dw; i++) { const t = i < crest ? i / crest : 1 - (i - crest) / (dw - crest); const y = Math.round(Math.pow(Math.sin(t * Math.PI / 2), 1.4) * dh); const col = i < crest ? lit : shade; R(ctx, x + i, hy - y, 1, y + 2, col); if ((x + i) % 3 === 0 && r.chance(0.35)) P(ctx, x + i, hy - r.int(0, Math.max(1, y)), i < crest ? shade : lit); }
    x += dw - 8; }
}
function dunes(ctx: Ctx, w: number, hy: number, c: number, r: ReturnType<typeof rng>) { let x = 0; while (x < w) { const dw = r.int(60, 120), dh = r.int(10, 26); for (let i = 0; i < dw; i++) { const y = Math.round(Math.sin((i / dw) * Math.PI) * dh); R(ctx, x + i, hy - y, 1, y + 2, c); } x += dw - 10; } }
function trees(ctx: Ctx, w: number, hy: number, c: number, r: ReturnType<typeof rng>, n: number, pine = true) { const lt = lighter(c), dk = darker(c);
  for (let i = 0; i < n; i++) { const x = r.int(0, w), h = r.int(10, 22);
    if (pine) { for (let y = 0; y < h; y++) { const hw = Math.max(0, Math.round((y / h) * 5)); R(ctx, x - hw, hy - h + y, hw * 2 + 1, 1, c); if (y % 4 === 3 && hw > 1) { P(ctx, x - hw, hy - h + y, lt); P(ctx, x + hw, hy - h + y, dk); } } P(ctx, x, hy - h, lt); }
    else { const cr = r.int(4, 7); R(ctx, x, hy - h, 1, h, dk); circle(ctx, x, hy - h, cr, c); circle(ctx, x - 1, hy - h - 1, Math.max(1, cr - 3), lt); } } }
function neonSigns(ctx: Ctx, w: number, hy: number, r: ReturnType<typeof rng>, n: number) { const cols = [PAL.neon, PAL.pink, PAL.sun2, PAL.sky2, PAL.red]; for (let i = 0; i < n; i++) { const x = r.int(4, w - 12), y = hy - r.int(20, 70), sw = r.int(4, 10), sh = r.int(6, 16); R(ctx, x, y, sw, sh, r.pick(cols)); R(ctx, x + 1, y + 1, sw - 2, sh - 2, PAL.night1); for (let k = 0; k < 3; k++) P(ctx, x + 2, y + 2 + k * 3, r.pick(cols)); } }
function flags(ctx: Ctx, w: number, hy: number, r: ReturnType<typeof rng>) { const cols = [PAL.sky1, PAL.white, PAL.red, PAL.grass2, PAL.sun2]; for (let s = 0; s < 3; s++) { const y0 = hy - r.int(50, 90), x0 = r.int(0, 40), x1 = x0 + r.int(120, 220); for (let x = x0; x < x1; x += 7) { const y = Math.round(y0 + Math.sin((x - x0) / (x1 - x0) * Math.PI) * 14); line(ctx, x, y, x + 6, y + 1, PAL.gray0); R(ctx, x + 1, y + 1, 4, 5, cols[(x / 7 | 0) % 5]); } } }
function water(ctx: Ctx, w: number, y: number, h: number, tod: TimeOfDay, r: ReturnType<typeof rng>) { const cs = tod === 'night' ? [PAL.night1, PAL.night2] : tod === 'day' ? [PAL.sea1, PAL.sea2] : [PAL.sea0, PAL.dusk2];
  /* banded: a lighter strip toward the horizon, a dithered seam, deeper water below; ripples shorter and paler near the horizon (same rng use as before) */
  const far = tod === 'night' ? PAL.night2 : tod === 'day' ? PAL.sea2 : PAL.dusk1, crest = tod === 'night' ? PAL.night3 : tod === 'day' ? PAL.sea3 : PAL.sun1, bandH = Math.max(2, Math.round(h * 0.22));
  R(ctx, 0, y, w, h, cs[0]); R(ctx, 0, y, w, bandH, far); for (let yy = 0; yy < 3; yy++) for (let xx = (yy & 1); xx < w; xx += 2 + yy) P(ctx, xx, y + bandH + yy, far);
  if (h > 3) R(ctx, 0, y, w, 1, crest);
  for (let i = 0; i < w * h / 14; i++) { const rx = r.int(0, w), ry = r.int(0, h - 1), rw = r.int(2, 6); const near = ry > bandH + 2;
    R(ctx, rx, y + ry, near ? rw : Math.max(1, rw - 2), 1, near ? cs[1] : crest); if (near && rw >= 5 && (rx + ry) % 3 === 0) P(ctx, rx + 1, y + ry - 1, crest); } }

/* ---- near-layer ground fills (the band below the horizon down to the bottom of the canvas). Each city that uses one is in NO_GROUND. ---- */
type Tones = { base: number; detail: number; dark: number };
const SAND: Record<TimeOfDay, Tones> = { day: { base: PAL.sun3, detail: PAL.earth3, dark: PAL.earth2 }, dawn: { base: PAL.earth3, detail: PAL.earth2, dark: PAL.earth1 }, dusk: { base: PAL.earth3, detail: PAL.earth2, dark: PAL.earth1 }, night: { base: PAL.night3, detail: PAL.night2, dark: PAL.night1 } };
const GRASS: Record<TimeOfDay, Tones> = { day: { base: PAL.grass1, detail: PAL.grass2, dark: PAL.grass0 }, dawn: { base: PAL.grass0, detail: PAL.grass1, dark: PAL.night2 }, dusk: { base: PAL.grass0, detail: PAL.grass1, dark: PAL.night2 }, night: { base: PAL.night2, detail: PAL.night3, dark: PAL.night1 } };
const bottomOf = (ctx: Ctx) => ctx.canvas.height;
/** Dry sand from y down to the bottom: base colour, wind ripples, a few pebbles and shells. */
function sandFill(ctx: Ctx, w: number, y: number, tod: TimeOfDay, r: ReturnType<typeof rng>) { const b = bottomOf(ctx), t = SAND[tod]; R(ctx, 0, y, w, b - y, t.base);
  for (let i = 0; i < w * (b - y) / 90; i++) R(ctx, r.int(0, w), y + r.int(2, b - y - 2), r.int(4, 14), 1, t.detail);
  for (let i = 0; i < w / 18; i++) { const px = r.int(0, w), py = y + r.int(6, Math.max(8, b - y - 4)); R(ctx, px, py, 2, 1, t.dark); if (r.chance(0.3)) { R(ctx, px, py - 1, 2, 1, tod === 'night' ? t.detail : PAL.white); } } }
/** A beach: the sea continues down from the mid layer, a foam edge, a wet-sand line, then dry sand to the bottom. */
function beachGround(ctx: Ctx, w: number, hy: number, tod: TimeOfDay, r: ReturnType<typeof rng>) { const t = SAND[tod];
  water(ctx, w, hy - 40, 34, tod, r);
  for (let x = 0; x < w; x += 2) { const dip = Math.round(Math.sin(x / 23) * 1.5); if (tod !== 'night' && (x + dip) % 5 !== 0) R(ctx, x, hy - 7 + dip, 2, 1, PAL.white); R(ctx, x, hy - 6 + dip, 2, 3, t.dark); }
  sandFill(ctx, w, hy - 3, tod, r); }
/** Grass from y down to the bottom: base, tufts, a few flowers and stones. */
function grassGround(ctx: Ctx, w: number, y: number, tod: TimeOfDay, r: ReturnType<typeof rng>) { const b = bottomOf(ctx), t = GRASS[tod]; R(ctx, 0, y, w, b - y, t.base);
  for (let i = 0; i < w * (b - y) / 40; i++) { const px = r.int(0, w), py = y + r.int(1, b - y - 4), h = r.int(2, 5); R(ctx, px, py - h, 1, h, t.detail); R(ctx, px + 1, py - Math.max(1, h - 2), 1, Math.max(1, h - 2), t.detail); }
  for (let i = 0; i < w * (b - y) / 120; i++) R(ctx, r.int(0, w), y + r.int(2, b - y - 2), r.int(3, 9), 1, t.dark);
  for (let i = 0; i < w / 22; i++) { const px = r.int(0, w), py = y + r.int(8, Math.max(10, b - y - 6)); if (r.chance(0.55)) { P(ctx, px, py, tod === 'night' ? t.detail : r.pick([PAL.sun2, PAL.pink, PAL.white])); P(ctx, px, py + 1, t.dark); } else { R(ctx, px, py, 3, 2, tod === 'night' ? t.dark : PAL.gray1); R(ctx, px, py, 3, 1, tod === 'night' ? t.dark : PAL.gray2); } } }
/** Black volcanic sand over the whole band. */
function blackSand(ctx: Ctx, w: number, y: number, tod: TimeOfDay, r: ReturnType<typeof rng>) { const b = bottomOf(ctx); R(ctx, 0, y, w, b - y, PAL.ink); speckle(ctx, 0, y, w, b - y, tod === 'night' ? PAL.night2 : PAL.gray0, 0.16, r); for (let i = 0; i < w / 14; i++) R(ctx, r.int(0, w), y + r.int(2, b - y - 2), r.int(2, 5), 1, tod === 'night' ? PAL.night3 : PAL.gray1); }
/** Open water from y to the bottom of the canvas, with long reflection streaks. */
function waterToBottom(ctx: Ctx, w: number, y: number, tod: TimeOfDay, r: ReturnType<typeof rng>) { const b = bottomOf(ctx); water(ctx, w, y, b - y, tod, r);
  const hi = tod === 'night' ? PAL.night3 : tod === 'day' ? PAL.sea3 : PAL.sun2; for (let i = 0; i < w / 6; i++) { const px = r.int(0, w), py = y + r.int(4, b - y - 4); R(ctx, px, py, r.int(6, 22), 1, hi); if (r.chance(0.4)) R(ctx, px + r.int(2, 8), py + 2, r.int(4, 12), 1, hi); } }
/** A dense conifer forest filling the band: rows of overlapping trees, larger toward the bottom. */
function forestGround(ctx: Ctx, w: number, y: number, c: number, tod: TimeOfDay, r: ReturnType<typeof rng>) { const b = bottomOf(ctx); R(ctx, 0, y, w, b - y, tod === 'night' ? PAL.night0 : PAL.night1);
  /* by day the cedars read as two greens; at dusk and night they are silhouettes with a faint rim */
  const lit = tod === 'day' ? PAL.grass1 : tod === 'night' ? PAL.night1 : PAL.night2; if (tod === 'day') c = PAL.grass0;
  for (let row = 0; row < 7; row++) { const baseY = y + 26 + row * Math.round((b - y - 26) / 6), th = 26 + row * 5, step = 10 + row * 2;
    for (let x = r.int(-8, 0); x < w + 10; x += step) { const tx = x + r.int(-3, 3), h = th + r.int(-5, 5);
      for (let k = 0; k < h; k++) { const hw = Math.max(1, Math.round((k / h) * (h * 0.32))); R(ctx, tx - hw, baseY - h + k, hw * 2 + 1, 1, c); if (k % 4 === 1 && hw > 2) R(ctx, tx - hw + 1, baseY - h + k, Math.max(1, hw - 1), 1, lit); } R(ctx, tx, baseY, 1, 3, c); } } }

/** Tokyo's elevated track, as an offset from the mid layer's horizon (mid hy = horizonY + 24, the rail sits at hy - 46). */
const TOKYO_TRACK_DY = 24 - 46;
/** A Yamanote-style commuter set: four cars, silver body with a green stripe, lit windows at dusk and night. Frame 1 streaks the window lights for motion. */
function tokyoTrainTexture(scene: Phaser.Scene, tod: TimeOfDay, win: number, frame: 0 | 1): string {
  const key = `tk_train_${tod}_${frame}`; if (scene.textures.exists(key)) return key;
  const cars = 4, cw = 26, gap = 2, W2 = cars * (cw + gap), H2 = 14;
  const body = tod === 'day' ? PAL.gray2 : PAL.gray1, roof = tod === 'day' ? PAL.white : PAL.gray2, skirt = PAL.ink, glass = tod === 'day' ? PAL.sky2 : win;
  const cv = makeCanvas(W2, H2, ctx => { for (let i = 0; i < cars; i++) { const x = i * (cw + gap);
    R(ctx, x, 2, cw, 10, body); R(ctx, x, 1, cw, 2, roof); R(ctx, x, 7, cw, 2, PAL.grass1); R(ctx, x, 12, cw, 1, skirt);   /* body, roof, the green stripe, underframe */
    for (let k = 2; k < cw - 3; k += 5) { const lit = tod === 'day' ? true : (k / 5 + i) % 4 !== 3; R(ctx, x + k, 3, frame ? 4 : 3, 3, lit ? glass : PAL.night2); }   /* windows; frame 1 stretches them into streaks */
    R(ctx, x + 1, 13, 2, 1, skirt); R(ctx, x + cw - 3, 13, 2, 1, skirt);   /* bogies */
    if (i === 0) { R(ctx, x, 2, 2, 10, PAL.grass1); R(ctx, x, 9, 3, 2, tod === 'day' ? PAL.sun2 : PAL.sun3); }   /* cab front and headlight */
    if (i === cars - 1) R(ctx, x + cw - 2, 9, 2, 2, PAL.red); } });
  scene.textures.addCanvas(key, cv); return key;
}
/* Victoria Harbour is never still, so the junk is a sprite rather than part of the painted layer: it sails across the
   water and comes back the other way a while later (round 102). Baseline at the bottom of the hull, origin (0,1). */
const HK_WATER_DY = 26;   /* the foreground harbour: the near layer paints water from horizonY-40 down and would cover a junk any higher */
function hkJunkTexture(scene: Phaser.Scene, tod: TimeOfDay, flip: boolean): string {
  const key = `hk_junk_${tod}_${flip ? 'w' : 'e'}`; if (scene.textures.exists(key)) return key;
  const W2 = 40, H2 = 40, hull = tod === 'night' ? PAL.night1 : PAL.ink, deck = PAL.earth0;
  const sail = tod === 'night' ? PAL.dusk2 : PAL.red, batten = tod === 'day' ? PAL.earth0 : PAL.ink;
  const cv = makeCanvas(W2, H2, ctx => {
    const jx = 18, jy = H2 - 4;
    R(ctx, jx - 16, jy - 4, 34, 5, hull); R(ctx, jx - 12, jy - 7, 26, 3, deck);
    for (let k = 0; k < 4; k++) R(ctx, jx + 14 + k, jy - 8 + k, 1, 4, hull);          // the raised stern
    for (const [mx, mh, mw] of [[-8, 20, 9], [2, 26, 11], [12, 18, 8]] as [number, number, number][]) {
      R(ctx, jx + mx, jy - 7 - mh, 1, mh, hull);
      for (let y = 0; y < mh; y++) { const sw = Math.round(mw * (0.4 + 0.6 * y / mh)); R(ctx, jx + mx + 1, jy - 7 - mh + y, sw, 1, y % 4 === 0 ? batten : sail); } }
  });
  if (!flip) { scene.textures.addCanvas(key, cv); return key; }
  const m = makeCanvas(W2, H2, ctx => { ctx.save(); ctx.translate(W2, 0); ctx.scale(-1, 1); ctx.drawImage(cv as unknown as CanvasImageSource, 0, 0); ctx.restore(); });
  scene.textures.addCanvas(key, m); return key;
}
/** Cities that paint their own ground in the near layer (ocean to the bottom, resort tiles). */
const NO_GROUND = new Set(['orangecounty', 'roatan', 'miami', 'laventana', 'hyeres', 'scotland', 'montana', 'patagonia', 'iguazu', 'chiangmai', 'lasvegas', 'joshuatree', 'lapaz', 'iceland', 'salzkammergut', 'dakhla', 'hongkong', 'minakami', 'riviera', 'tabernash', 'puertosancarlos', 'carvoeiro', 'cannes', 'aviemore', 'glencoe', 'oban', 'achensee', 'zermatt', 'jokulsarlon', 'nikko']);
/** Blocky 3x5 letters for signs. */
const GLYPH3: Record<string, string[]> = { L: ['100','100','100','100','111'], A: ['010','101','111','101','101'], S: ['111','100','111','001','111'], V: ['101','101','101','101','010'], E: ['111','100','110','100','111'], G: ['111','100','101','101','111'], ' ': ['000','000','000','000','000'] };
function signText(ctx: Ctx, x: number, y: number, txt: string, c: number, sc = 1) { let cx = x; for (const ch of txt) { const g = GLYPH3[ch] ?? GLYPH3[' ']; for (let r = 0; r < 5; r++) for (let k = 0; k < 3; k++) if (g[r][k] === '1') R(ctx, cx + k * sc, y + r * sc, sc, sc, c); cx += 4 * sc; } }
function joshuaTree(ctx: Ctx, x: number, base: number, h: number, c: number, r: ReturnType<typeof rng>) {
  R(ctx, x - 2, base - h, 5, h, c);                                                    // thick trunk
  const spikeBall = (bx: number, by: number, rad: number) => { circle(ctx, bx, by, 3, c); for (let a = 0; a < 16; a++) { const ang = (a / 16) * Math.PI * 2 + r.next() * 0.2; const len = rad + r.int(-2, 2); const ex = bx + Math.cos(ang) * len, ey = by + Math.sin(ang) * len; line(ctx, bx, by, ex, ey, c); line(ctx, bx + 1, by, ex + 1, ey, c); } };
  const nb = r.int(2, 4); for (let b = 0; b < nb; b++) { const dir = b % 2 ? 1 : -1; const y0 = base - h + r.int(2, Math.max(3, h / 2)); const ex = x + dir * r.int(8, 16), ey = y0 - r.int(6, 14); line(ctx, x, y0, ex, ey, c); line(ctx, x + 1, y0, ex + 1, ey, c); line(ctx, x, y0 + 1, ex, ey + 1, c); spikeBall(ex, ey - 2, r.int(7, 10)); }
  spikeBall(x, base - h - 3, r.int(8, 11));                                             // crown
}
/** Kites over the water: wide arcs, two thin lines converging on a rider standing at waterTop. */
function kites(ctx: Ctx, w: number, waterTop: number, r: ReturnType<typeof rng>, n: number) {
  for (let i = 0; i < n; i++) { const x = r.int(20, w - 20), y = waterTop - r.int(36, 90), kw = r.int(20, 26), col = r.pick([PAL.red, PAL.sun2, PAL.neon, PAL.pink]);
    for (let k = 0; k <= kw; k++) { const dy = Math.pow(k - kw / 2, 2) / (kw * 0.9); R(ctx, x - kw / 2 + k, y + dy, 1, 3, col); }
    const rx = x + r.int(-6, 6), ry = waterTop - 1; line(ctx, x - kw / 2 + 2, y + kw / 4, rx, ry, PAL.gray1); line(ctx, x + kw / 2 - 2, y + kw / 4, rx, ry, PAL.gray1); R(ctx, rx - 1, ry - 4, 2, 4, PAL.ink); }
}
/** A gothic facade: stepped ornate gable, pointed-arch windows, a spire with a finial. */
function gothic(ctx: Ctx, x: number, hy: number, bw: number, bh: number, c: number, win: number, spire = true) {
  R(ctx, x, hy - bh, bw, bh + 2, c);
  for (let s = 0; s < 6; s++) R(ctx, x + s * Math.floor(bw / 12), hy - bh - 3 - s * 3, bw - s * Math.floor(bw / 6), 3, c);   // stepped gable
  if (spire) { const sx = x + Math.floor(bw / 2); for (let y = 0; y < 26; y++) R(ctx, sx - Math.round((26 - y) / 6), hy - bh - 18 - y, Math.round((26 - y) / 3) + 1, 1, c); P(ctx, sx, hy - bh - 46, PAL.sun2, 1, 3); }
  for (let wy = hy - bh + 6; wy < hy - 6; wy += 9) for (let wx = x + 3; wx < x + bw - 4; wx += 6) { R(ctx, wx, wy + 2, 3, 5, win); P(ctx, wx + 1, wy + 1, win); }   // pointed arches
  R(ctx, x + Math.floor(bw / 2) - 2, hy - 8, 5, 8, PAL.ink); P(ctx, x + Math.floor(bw / 2), hy - 9, PAL.ink);                 // door
}
/** Forest canopy: layered rounded clumps along a hill line. */
function canopy(ctx: Ctx, w: number, hy: number, r: ReturnType<typeof rng>, amp: number, cols: number[]) {
  for (let pass = 0; pass < cols.length; pass++) for (let x = -6; x < w + 6; x += r.int(6, 10)) { const y = hy - r.int(2, amp) + pass * 4; circle(ctx, x, y, r.int(5, 8), cols[pass]); }
}
/** Small birds: two-stroke chevrons. */
function birds(ctx: Ctx, w: number, y0: number, r: ReturnType<typeof rng>, n: number, c: number) { for (let i = 0; i < n; i++) { const x = r.int(10, w - 10), y = y0 - r.int(0, 30); line(ctx, x - 3, y - 2, x, y, c); line(ctx, x, y, x + 3, y - 2, c); } }
function loungeChair(ctx: Ctx, x: number, y: number, stripe: number) { R(ctx, x, y + 8, 26, 2, PAL.gray0); R(ctx, x + 2, y + 10, 2, 4, PAL.gray0); R(ctx, x + 22, y + 10, 2, 4, PAL.gray0); for (let i = 0; i < 16; i += 2) R(ctx, x + 4 + i, y + 4, 2, 4, i % 4 ? PAL.white : stripe); for (let i = 0; i < 8; i++) R(ctx, x + 18 + i, y + 4 - i, 2, 2, i % 2 ? PAL.white : stripe); }

/* ---- v1.6 cities: small landmark painters ---- */
/** An Alpine chalet: stone footing, dark timber walls, a balcony rail, lit windows and a wide low roof. */
function chalet(ctx: Ctx, x: number, base: number, bw: number, bh: number, tod: TimeOfDay, win: number, c: number) {
  const day = tod === 'day', wood = day ? PAL.earth0 : darker(c), stone = day ? PAL.gray2 : c, roof = day ? PAL.gray0 : darker(c), top = base - bh;
  R(ctx, x, top, bw, bh, wood); R(ctx, x, base - 5, bw, 5, stone); R(ctx, x, top, 1, bh - 5, day ? PAL.earth1 : c);
  R(ctx, x - 2, top + Math.round(bh * 0.45), bw + 4, 1, day ? PAL.earth2 : c); for (let k = 0; k < bw + 4; k += 3) P(ctx, x - 2 + k, top + Math.round(bh * 0.45) + 1, day ? PAL.earth1 : c, 1, 2);   // balcony
  for (let wx = x + 3; wx < x + bw - 4; wx += 6) { R(ctx, wx, top + 3, 3, 3, tod === 'day' ? PAL.night2 : win); R(ctx, wx, top + Math.round(bh * 0.45) + 4, 3, 3, tod === 'day' ? PAL.night2 : win); }
  for (let k = 0; k * 4 < bw + 8; k++) R(ctx, x - 4 + k * 2, top - 1 - k, bw + 8 - k * 4, 1, k === 0 ? PAL.ink : roof);
  if (!day) P(ctx, x - 4, top - 1, lighter(roof)); else P(ctx, x - 4, top - 1, PAL.gray1);
}
/** A tall Japanese cedar or Scots pine silhouette. flat=true: the Scots pine's bare trunk and flat-topped clumps. */
function tallTree(ctx: Ctx, x: number, base: number, h: number, c: number, r: ReturnType<typeof rng>, flat = false) {
  const lt = lighter(c);
  if (!flat) { for (let y = 0; y < h; y++) { const hw = Math.max(0, Math.round((y / h) * 4)) + (y > h * 0.2 ? 1 : 0); R(ctx, x - hw, base - h + y, hw * 2 + 1, 1, c); if (y % 5 === 2 && hw > 1) P(ctx, x - hw, base - h + y, lt); } return; }
  R(ctx, x, base - h, 2, h, darker(c)); P(ctx, x, base - h, lt);
  for (let k = 0; k < 3; k++) { const cy = base - h + k * 5 - 2, cw = r.int(5, 9), off = r.int(-3, 3); R(ctx, x + off - cw, cy, cw * 2, 3, c); R(ctx, x + off - cw + 2, cy - 1, cw * 2 - 4, 1, c); P(ctx, x + off - cw + 2, cy - 1, lt); }
}
/** A small open fishing boat (a panga) seen side-on. */
function panga(ctx: Ctx, x: number, wl: number, tod: TimeOfDay, flip = false) {
  const hull = tod === 'night' ? PAL.gray1 : PAL.white, stripe = tod === 'night' ? PAL.night3 : PAL.sky1;
  for (let k = 0; k < 5; k++) R(ctx, x + (flip ? 0 : k), wl - 5 + k, 30 - k, 1, k === 2 ? stripe : hull);
  R(ctx, x + (flip ? 25 : 1), wl - 8, 4, 3, hull); R(ctx, x + (flip ? 1 : 26), wl - 9, 3, 5, PAL.gray0); R(ctx, x + 12, wl - 7, 3, 2, PAL.gray0);   // raised bow, outboard
}
/** A drifting iceberg: lit white on the left, glacier blue in shade, a thin reflection under it. */
function iceberg(ctx: Ctx, x: number, wl: number, bw: number, bh: number, tod: TimeOfDay, r: ReturnType<typeof rng>) {
  const lit = tod === 'night' ? PAL.gray1 : PAL.white, blue = tod === 'night' ? PAL.night3 : PAL.sky2, deep = tod === 'night' ? PAL.night2 : PAL.sea2;
  const peak = r.int(Math.round(bw * 0.25), Math.round(bw * 0.6));
  for (let i = 0; i < bw; i++) { const t = i < peak ? i / peak : 1 - (i - peak) / (bw - peak), h = Math.max(1, Math.round(bh * (0.35 + 0.65 * t)) + (i % 5 === 0 ? -1 : 0));
    R(ctx, x + i, wl - h, 1, h, i < peak ? lit : blue); if (i >= peak && h > 3 && (i + h) % 4 === 0) P(ctx, x + i, wl - h + 2, deep); }
  R(ctx, x + 1, wl, bw - 2, 1, blue); for (let i = 2; i < bw - 2; i += 3) P(ctx, x + i, wl + 1, blue);
}

const CITY: Record<string, Drawer> = {
  tokyo: (ctx, w, hy, L, c, win, r, tod) => { if (L === 'far') buildings(ctx, w, hy, c, win, r, 40, 110, 8, 18, 0.5);
    else if (L === 'mid') { buildings(ctx, w, hy, c, win, r, 30, 80, 10, 22, 0.5); neonSigns(ctx, w, hy, r, 12);
      // Godzilla, Shinjuku-style: a subtle head-and-shoulders shape in the building colour, peeking over a rooftop in the right third
      const gx = Math.floor(w * 0.39), gt = hy - 58, gc = c;   // the same colour the mid-layer buildings use at this time of day R(ctx, gx - 22, gt + 10, 44, 60, c); for (let wy = gt + 14; wy < hy; wy += 4) for (let wx = gx - 20; wx < gx + 20; wx += 3) if (r.chance(0.4)) P(ctx, wx, wy, win);   // the building he is behind
      R(ctx, gx - 14, gt - 6, 28, 16, gc); R(ctx, gx - 6, gt - 18, 16, 14, gc); R(ctx, gx + 8, gt - 14, 8, 6, gc);   // shoulders, head, snout
      for (let i = 0; i < 4; i++) { const sy = gt - 16 + i * 6; for (let k = 0; k < 5; k++) R(ctx, gx - 10 - k, sy + k, 1, 5 - k, gc); }   // back spines
      P(ctx, gx + 4, gt - 13, PAL.sun1, 1, 1);   // a faint eye
      /* the elevated track only: the Yamanote set itself is animated in buildSkyline and passes every 8 to 20 s (TOKYO_TRACK_DY below) */
      const ty = hy - 46; R(ctx, 0, ty + 8, w, 3, c); R(ctx, 0, ty + 7, w, 1, PAL.gray1); for (let x = 12; x < w; x += 40) { R(ctx, x, ty + 11, 4, hy - ty - 11, c); R(ctx, x - 2, ty + 11, 8, 2, c); }
    } else { buildings(ctx, w, hy, c, win, r, 10, 34, 14, 30, 0.3); neonSigns(ctx, w, hy, r, 8); } },
  innsbruck: (ctx, w, hy, L, c, win, r, tod) => { if (L === 'far') { const mc = tod === 'day' ? PAL.night3 : tod === 'night' ? PAL.night2 : PAL.dusk0; peaks(ctx, w, hy, mc, r, 82, 26, PAL.white, 0.7); R(ctx, 0, hy - 2, w, 4, mc); } else if (L === 'mid') { const rc = tod === 'day' ? PAL.night2 : c;   // one step darker than the far peaks so the ridge reads as its own line
      const jag = 40, amp = 60; let px0 = 0; const pts: number[] = []; while (px0 <= w) { pts.push(hy - r.int(amp * 0.3, amp)); px0 += jag; }
      const prof: number[] = []; for (let px = 0; px < w; px++) { const i = Math.floor(px / jag), t = (px % jag) / jag; const y = Math.round(pts[i] * (1 - t) + (pts[Math.min(i + 1, pts.length - 1)]) * t); prof.push(y); R(ctx, px, y, 1, hy - y + 2, rc); }
      trees(ctx, w, hy, rc, r, 30);
      const hx = Math.floor(w * 0.18), hb = prof[hx] + 2, hw = 10;   // the Hütte on the Nordkette slope, clear of the tower
      R(ctx, hx - 1, hb - 8, hw + 2, 9, PAL.ink); R(ctx, hx, hb - 7, hw, 7, PAL.white); for (let k = 0; k < 4; k++) R(ctx, hx - 1 + k, hb - 8 - 4 + k, hw + 2 - k * 2, 1, PAL.earth0); R(ctx, hx + 3, hb - 4, 2, 2, win); R(ctx, hx + hw + 1, hb - 16, 1, 9, PAL.gray1); R(ctx, hx + hw + 2, hb - 16, 4, 3, PAL.red);
    } else { buildings(ctx, w, hy, c, win, r, 14, 30, 12, 22, 0.4); const x = Math.floor(w * 0.3); R(ctx, x, hy - 60, 8, 60, c); circle(ctx, x + 4, hy - 64, 6, c); R(ctx, x + 3, hy - 74, 2, 6, c); P(ctx, x + 2, hy - 50, win); P(ctx, x + 5, hy - 50, win); } },
  dakhla: (ctx, w, hy, L, c, win, r, tod) => { if (L === 'far') sandDunes(ctx, w, hy, PAL.sun3, PAL.earth3, r, 34); else if (L === 'mid') { water(ctx, w, hy - 14, 14, tod, r); kites(ctx, w, hy - 14, r, 8); } else waterToBottom(ctx, w, hy - 40, tod, r); },   /* the lagoon fills the foreground */
  lisbon: (ctx, w, hy, L, c, win, r) => { if (L === 'far') { buildings(ctx, w, hy, c, win, r, 20, 60, 8, 16, 0.3); const x = Math.floor(w * 0.15); R(ctx, x, hy - 90, 6, 90, c); R(ctx, x + 40, hy - 90, 6, 90, c); line(ctx, x - 40, hy - 70, x, hy - 88, c); line(ctx, x + 6, hy - 88, x + 40, hy - 88, c); line(ctx, x + 46, hy - 88, x + 90, hy - 70, c); } else if (L === 'mid') { for (let x = 0; x < w; x += 18) { const h = 20 + Math.round(Math.sin(x / 50) * 12); R(ctx, x, hy - h, 17, h + 2, c); R(ctx, x, hy - h - 3, 17, 3, PAL.sun0); for (let wy = hy - h + 4; wy < hy - 2; wy += 5) P(ctx, x + 6, wy, win); } } else { line(ctx, 0, hy - 30, w, hy - 30, c); for (let x = 0; x < w; x += 40) R(ctx, x, hy - 32, 1, 32, c); R(ctx, 120, hy - 16, 40, 14, PAL.sun2); R(ctx, 122, hy - 14, 36, 5, PAL.sky2); R(ctx, 126, hy - 2, 6, 3, c); R(ctx, 148, hy - 2, 6, 3, c); } },
  bangkok: (ctx, w, hy, L, c, win, r) => { if (L === 'far') buildings(ctx, w, hy, c, win, r, 40, 100, 10, 20, 0.45);
    else if (L === 'mid') { buildings(ctx, w, hy, c, win, r, 14, 40, 10, 22, 0.4);
      // the wat: red hall with three tiers of gold roof, upturned eaves and finials, a bell-shaped chedi beside it
      const x = Math.floor(w * 0.3); R(ctx, x - 26, hy - 26, 52, 28, PAL.red); for (let k = 0; k < 5; k++) R(ctx, x - 22 + k * 10, hy - 22, 4, 22, PAL.sun2);
      for (let t = 0; t < 3; t++) { const y = hy - 26 - t * 11, hw = 30 - t * 7; for (let k = 0; k < 9; k++) R(ctx, x - hw + k, y - 9 + k, hw * 2 - k * 2, 1, PAL.sun2); R(ctx, x - hw - 2, y - 3, 3, 5, PAL.sun2); R(ctx, x + hw - 1, y - 3, 3, 5, PAL.sun2); }
      R(ctx, x - 1, hy - 66, 3, 8, PAL.sun2); P(ctx, x, hy - 68, PAL.sun3, 1, 2);
      const cx2 = x + 52; R(ctx, cx2 - 10, hy - 12, 20, 14, PAL.sun2); circle(ctx, cx2, hy - 18, 10, PAL.sun2); for (let y = 0; y < 30; y++) R(ctx, cx2 - Math.round((30 - y) / 5), hy - 28 - y, Math.round((30 - y) / 2.5) + 1, 1, PAL.sun2); P(ctx, cx2, hy - 60, PAL.sun3, 1, 3);
    } else { buildings(ctx, w, hy, c, win, r, 8, 24, 12, 26, 0.3); for (let i = 0; i < 4; i++) { const x = r.int(0, w); R(ctx, x, hy - 8, 10, 6, r.pick([PAL.sun2, PAL.pink, PAL.neon])); } } },
  hyeres: (ctx, w, hy, L, c, win, r, tod) => { if (L === 'far') { mountains(ctx, w, hy, c, r, 40, 50); } else if (L === 'mid') { water(ctx, w, hy - 12, 12, tod, r); kites(ctx, w, hy - 12, r, 5); buildings(ctx, w, hy - 12, c, win, r, 10, 24, 12, 24, 0.3); } else { beachGround(ctx, w, hy, tod, r); umbrellaPines(ctx, w, hy + 4, c, r, 6, tod); } },
  patagonia: (ctx, w, hy, L, c, win, r, tod) => { if (L === 'far') {
      mountains(ctx, w, hy, c, r, 60, 40);
      // granite towers: a cluster of broad-based spires with white tips, plus a second cluster a half-wrap later
      for (const base of [w * 0.28, w * 0.78]) for (let i = 0; i < 5; i++) { const x = Math.round(base + (i - 2) * 26 + r.int(-6, 6)), th = r.int(80, 140) - Math.abs(i - 2) * 14, bw = r.int(22, 34);
        for (let y = 0; y < th; y++) { const hw = Math.max(1, Math.round(bw * 0.5 * (1 - Math.pow(y / th, 1.6)))); R(ctx, x - hw, hy - y, hw * 2, 1, c); if (y > th - 18) R(ctx, x - Math.max(1, hw - 1), hy - y, Math.max(1, hw * 2 - 2), 1, PAL.white); } }
      for (let i = 0; i < 6; i++) { const x = r.int(0, w - 40), y = hy - r.int(150, 200); R(ctx, x, y, r.int(14, 34), 1, PAL.gray2); }
    } else if (L === 'mid') { water(ctx, w, hy - 22, 22, tod, r); mountains(ctx, w, hy - 22, c, r, 26, 34);   // the glacier lake and its moraine
      for (let i = 0; i < 8; i++) { const x = r.int(0, w), h = r.int(14, 24); for (let y = 0; y < h; y++) P(ctx, x + Math.round(y * y / 60), hy - 22 - y, c); for (let k = 0; k < 4; k++) line(ctx, x + Math.round(h * h / 60), hy - 22 - h, x + Math.round(h * h / 60) + 6 + k * 3, hy - 22 - h + 2 + k, c); }   // wind-bent lenga
    } else { grassGround(ctx, w, hy - 40, tod, r); for (let i = 0; i < 70; i++) { const x = r.int(0, w), h = r.int(3, 9), y = hy + r.int(-2, 40); line(ctx, x, y, x + 3, y - h, c); } } },
  miami: (ctx, w, hy, L, c, win, r, tod) => { if (L === 'far') buildings(ctx, w, hy, c, win, r, 50, 120, 10, 18, 0.5); else if (L === 'mid') { water(ctx, w, hy - 20, 20, tod, r); line(ctx, 0, hy - 24, w, hy - 24, c); for (let x = 0; x < w; x += 30) R(ctx, x, hy - 24, 3, 6, c); neonSigns(ctx, w, hy - 30, r, 5); } else { beachGround(ctx, w, hy, tod, r); palms(ctx, w, hy + 4, c, r, 6, tod); } },
  newyork: (ctx, w, hy, L, c, win, r) => { if (L === 'far') { buildings(ctx, w, hy, c, win, r, 80, 160, 8, 16, 0.55); const x = Math.floor(w / 2); R(ctx, x, hy - 190, 10, 190, c); R(ctx, x + 4, hy - 205, 2, 15, c); } else if (L === 'mid') buildings(ctx, w, hy, c, win, r, 40, 100, 12, 22, 0.5); else { buildings(ctx, w, hy, c, win, r, 12, 30, 16, 30, 0.35); for (let x = 0; x < w; x += 6) P(ctx, x, hy - 2, PAL.sun2); } },
  boulder: (ctx, w, hy, L, c, win, r) => { if (L === 'far') mountains(ctx, w, hy, c, r, 90, 40, PAL.white);
    else if (L === 'mid') { mountains(ctx, w, hy, c, r, 34, 60);                                                        // foothills the slabs rise from
      for (let i = 0; i < 4; i++) { const bx = 40 + i * 88, sh = 58 - i * 5, lean = 0.42;                                    // Flatirons: broad tilted slabs leaning right, sunlit face on the left edge
        for (let y = 0; y < sh; y++) { const t = y / sh; const x0 = Math.round(bx + (sh - y) * lean), wdt = Math.round(14 + t * 26); R(ctx, x0, hy - sh + y, wdt, 1, c); R(ctx, x0, hy - sh + y, Math.max(2, Math.round(wdt * 0.3)), 1, PAL.gray1); } } }
    else { trees(ctx, w, hy, c, r, 24); R(ctx, 0, hy - 2, w, 4, c); } },
  montana: (ctx, w, hy, L, c, win, r, tod) => { if (L === 'far') mountains(ctx, w, hy, c, r, 50, 60, PAL.white);
    else if (L === 'mid') { R(ctx, 0, hy - 3, w, 5, c); const x = Math.floor(w * 0.275), cw = 44, ch = 26;
      R(ctx, x, hy - ch, cw, ch, PAL.earth1); for (let ly = hy - ch + 2; ly < hy; ly += 3) R(ctx, x, ly, cw, 1, PAL.earth0);              // log walls
      R(ctx, x - 1, hy - ch, 1, ch, PAL.ink); R(ctx, x + cw, hy - ch, 1, ch, PAL.ink);
      for (let i = 0; i < 14; i++) { const half = Math.round(i * 1.9) + 2; R(ctx, x + cw / 2 - half, hy - ch - 14 + i, half * 2, 1, i === 0 || i === 13 ? PAL.ink : PAL.earth0); }   // peaked roof, apex up
      R(ctx, x + cw - 12, hy - ch - 10, 4, 12, PAL.gray0); R(ctx, x + 6, hy - ch + 8, 8, 7, win); R(ctx, x + cw / 2 - 3, hy - 10, 6, 10, PAL.earth0);   // chimney, lit window, door
      for (let i = 0; i < 10; i++) { let tx = r.int(0, w); if (tx > x - 14 && tx < x + cw + 14) tx = (tx + cw + 40) % w; const h = r.int(10, 22); for (let y = 0; y < h; y++) { const hw = Math.max(0, Math.round((y / h) * 5)); R(ctx, tx - hw, hy - h + y, hw * 2 + 1, 1, c); } } }   // pines, never in front of the cabin
    else { grassGround(ctx, w, hy - 40, tod, r); for (let x = 0; x < w; x += 20) { R(ctx, x, hy - 10, 1, 10, c); line(ctx, x, hy - 8, x + 20, hy - 8, c); line(ctx, x, hy - 4, x + 20, hy - 4, c); } } },
  lapaz: (ctx, w, hy, L, c, win, r, tod) => { if (L === 'far') mountains(ctx, w, hy, c, r, 30, 90); else if (L === 'mid') { water(ctx, w, hy - 30, 30, tod, r);
      const tx = r.int(80, w - 80), ty = hy - 34; for (let k = 0; k < 6; k++) R(ctx, tx - 2, ty - k * 2, 4, 2, PAL.night3); R(ctx, tx - 10, ty - 14, 8, 3, PAL.night3); R(ctx, tx + 2, ty - 14, 8, 3, PAL.night3); R(ctx, tx - 13, ty - 16, 5, 2, PAL.night3); R(ctx, tx + 8, ty - 16, 5, 2, PAL.night3);   // whale tail
      for (let i = 0; i < 3; i++) { const bx = r.int(10, w - 30); R(ctx, bx, hy - 33, 18, 4, PAL.white); R(ctx, bx + 2, hy - 35, 14, 2, PAL.sky0); } }   // pangas
    else { sandFill(ctx, w, hy - 40, tod, r);
      for (const base of [w * 0.33, w * 0.33 + w / 2]) { const hs = [52, 78, 64, 58, 70]; for (let i = 0; i < 5; i++) { const cw = r.int(6, 8), cx = Math.round(base + i * 22 + r.int(-3, 3)), ch = hs[i] + r.int(-4, 4);   // cardón cacti: tall ribbed trunks, grouped on the right third
        R(ctx, cx - 1, hy - ch - 1, cw + 2, ch + 1, PAL.ink); R(ctx, cx, hy - ch, cw, ch, PAL.grass0); R(ctx, cx, hy - ch - 1, cw, 1, PAL.grass0);
        for (let rib = 2; rib < cw; rib += 2) R(ctx, cx + rib, hy - ch + 2, 1, ch - 2, PAL.grass1);                                             // ribbing
        const arms = r.int(2, 3); for (let a = 0; a < arms; a++) { const side = a % 2 ? 1 : -1; const ay = hy - ch + r.int(10, Math.max(12, ch - 30)); const ax = side < 0 ? cx - 8 : cx + cw + 2, ah = r.int(14, 26);
          R(ctx, side < 0 ? cx - 8 : cx + cw, ay, 8, 5, PAL.grass0); R(ctx, ax - 1, ay - ah - 1, 7, ah + 2, PAL.ink); R(ctx, ax, ay - ah, 5, ah + 5, PAL.grass0); R(ctx, ax + 2, ay - ah + 2, 1, ah, PAL.grass1); } } } } },
  laventana: (ctx, w, hy, L, c, win, r, tod) => { if (L === 'far') mountains(ctx, w, hy, c, r, 40, 60); else if (L === 'mid') { water(ctx, w, hy - 30, 30, tod, r); kites(ctx, w, hy - 30, r, 10); }
    else { beachGround(ctx, w, hy, tod, r); palms(ctx, w, hy, c, r, 3, tod); } },
  roatan: (ctx, w, hy, L, c, win, r, tod) => { if (L === 'far') mountains(ctx, w, hy, c, r, 30, 50); else if (L === 'mid') { water(ctx, w, hy - 26, 26, tod, r); for (let i = 0; i < 20; i++) P(ctx, r.int(0, w), hy - r.int(2, 24), PAL.sea3); }
    else { /* resort deck: palms stand behind it (trunks partly hidden by the hedge and tiles), then hedge along the water's edge, stone tiles to the bottom, lounge chairs */
      palms(ctx, w, hy - 8, c, r, 3, tod);
      for (let ty = hy - 30; ty < hy + 70; ty += 8) for (let tx = 0; tx < w; tx += 14) { R(ctx, tx, ty, 14, 8, PAL.gray1); R(ctx, tx + 1, ty + 1, 12, 6, (Math.floor(tx / 14) + Math.floor(ty / 8)) % 2 ? PAL.gray2 : PAL.earth3); }
      for (let x = 0; x < w; x += 6) { const bh = 6 + (x % 18 === 0 ? 2 : 0); R(ctx, x, hy - 30 - bh, 6, bh + 2, PAL.grass1); R(ctx, x + 1, hy - 30 - bh, 2, 2, PAL.grass2); } R(ctx, 0, hy - 30, w, 1, PAL.grass0);
      for (const cx of [w * 0.12, w * 0.3, w * 0.62, w * 0.8]) loungeChair(ctx, Math.round(cx), hy - 22, r.pick([PAL.sky1, PAL.sun1, PAL.pink])); } },
  madrid: (ctx, w, hy, L, c, win, r) => { if (L === 'far') buildings(ctx, w, hy, c, win, r, 30, 70, 10, 20, 0.35); else if (L === 'mid') { buildings(ctx, w, hy, c, win, r, 20, 40, 16, 30, 0.35); const x = Math.floor(w * 0.2); R(ctx, x, hy - 70, 16, 70, c); circle(ctx, x + 8, hy - 74, 8, c); } else { for (let x = 0; x < w; x += 12) trees(ctx, w, hy, c, r, 1, false); R(ctx, 0, hy - 2, w, 4, c); } },
  granada: (ctx, w, hy, L, c, win, r) => { if (L === 'far') mountains(ctx, w, hy, c, r, 80, 40, PAL.white); else if (L === 'mid') { const x = Math.floor(w * 0.25); R(ctx, x - 60, hy - 40, 120, 40, PAL.earth2); R(ctx, x - 50, hy - 56, 18, 16, PAL.earth2); R(ctx, x + 30, hy - 60, 20, 20, PAL.earth2); for (let k = 0; k < 6; k++) P(ctx, x - 44 + k * 18, hy - 30, win); trees(ctx, w, hy, c, r, 14); } else { for (let x = 0; x < w; x += 14) { R(ctx, x, hy - 14, 13, 14, PAL.white); R(ctx, x, hy - 17, 13, 3, PAL.sun0); } } },
  riviera: (ctx, w, hy, L, c, win, r, tod) => { if (L === 'far') mountains(ctx, w, hy, c, r, 50, 50); else if (L === 'mid') { buildings(ctx, w, hy - 16, c, win, r, 12, 30, 14, 28, 0.35); water(ctx, w, hy - 16, 16, tod, r); for (let i = 0; i < 5; i++) { const x = r.int(0, w); R(ctx, x, hy - 10, 6, 3, PAL.white); R(ctx, x + 3, hy - 18, 1, 8, PAL.white); } }
    else { /* the castle walkway: stone ramparts with crenellations (half height), a flagstone path, the sea continuing beneath to the bottom; every course starts left of the page border so no stone is missing at the edge */
      waterToBottom(ctx, w, hy - 40, tod, r); R(ctx, -12, hy - 21, w + 24, 23, PAL.gray1); for (let x = -12; x < w + 12; x += 12) R(ctx, x, hy - 26, 7, 5, PAL.gray1); for (let y = hy - 19; y < hy; y += 6) for (let x = (((y / 6) | 0) % 2 ? 0 : 6) - 12; x < w + 12; x += 12) R(ctx, x, y, 11, 5, PAL.gray2); for (let x = -12; x < w + 12; x += 12) R(ctx, x, hy - 21, 12, 1, PAL.gray0);
      for (let y = hy + 2; y < hy + 40; y += 7) for (let x = (((y / 7) | 0) % 2 ? 0 : 8) - 16; x < w + 16; x += 16) { R(ctx, x, y, 15, 6, PAL.gray1); R(ctx, x, y + 6, 15, 1, PAL.gray0); R(ctx, x + 15, y, 1, 7, PAL.gray0); } } },
  scotland: (ctx, w, hy, L, c, win, r, tod) => { if (L === 'far') { mountains(ctx, w, hy, c, r, 70, 70); mountains(ctx, w, hy + 10, c, r, 40, 50); }
    else if (L === 'mid') { mountains(ctx, w, hy - 10, c, r, 30, 60); water(ctx, w, hy - 10, 10, tod, r);
      // the Old Man of Storr: a tall leaning pinnacle on the ridge, smaller ones beside it
      const x = Math.floor(w * 0.32); for (let y = 0; y < 76; y++) { const hw = Math.max(1, Math.round(9 * (1 - y / 76)) + 1); R(ctx, x + Math.round(y * 0.18) - hw, hy - 10 - y, hw * 2, 1, c); }
      for (const [dx, h, lean] of [[24, 40, 0.1], [-18, 30, -0.12], [38, 22, 0.05]]) for (let y = 0; y < h; y++) { const hw = Math.max(1, Math.round(5 * (1 - y / h)) + 1); R(ctx, x + dx + Math.round(y * lean) - hw, hy - 10 - y, hw * 2, 1, c); }
    } else { beachGround(ctx, w, hy, tod, r); for (let i = 0; i < 14; i++) { const x = r.int(0, w), h = r.int(3, 7), y = hy + r.int(10, 60); line(ctx, x, y, x + 1, y - h, c); if (i % 3 === 0) P(ctx, x + 1, y - 1 - h, PAL.dusk3); } } },   /* a Skye beach: sand up to the loch, a few heather tufts on the dunes */
  iceland: (ctx, w, hy, L, c, win, r, tod) => { if (L === 'far') { // broad dark mountains under wide glacier caps
      let x = 0; const pts: number[] = []; while (x <= w) { pts.push(hy - r.int(30, 80)); x += 60; }
      for (let px = 0; px < w; px++) { const i = Math.floor(px / 60), t = (px % 60) / 60; const y = Math.round(pts[i] * (1 - t) + (pts[Math.min(i + 1, pts.length - 1)]) * t); R(ctx, px, y, 1, hy - y + 2, c); const cap = hy - 52; if (y < cap) R(ctx, px, y, 1, cap - y + 2, PAL.white); }
    } else if (L === 'mid') { R(ctx, 0, hy - 10, w, 12, PAL.ink); speckle(ctx, 0, hy - 10, w, 12, PAL.gray0, 0.15, r);   // black sand
    } else { blackSand(ctx, w, hy - 40, tod, r);
      const vx = Math.floor(w * 0.36), vb = hy - 6;   // the campervan, right third of the vista, fully in frame
      R(ctx, vx - 29, vb - 31, 58, 27, PAL.ink); R(ctx, vx - 27, vb - 29, 54, 23, PAL.sun3);                                  // body
      R(ctx, vx - 27, vb - 16, 54, 1, PAL.earth3); R(ctx, vx + 2, vb - 29, 1, 23, PAL.earth3);                                 // trim line, door line
      R(ctx, vx - 26, vb - 27, 14, 9, PAL.night2); R(ctx, vx - 24, vb - 26, 10, 3, PAL.sky2);                                   // windshield with glint
      R(ctx, vx - 9, vb - 27, 10, 8, PAL.night2); R(ctx, vx + 4, vb - 27, 10, 8, PAL.night2); R(ctx, vx + 16, vb - 27, 9, 8, PAL.night2);   // side windows
      R(ctx, vx - 24, vb - 35, 48, 3, PAL.gray0); for (let k = 0; k < 5; k++) R(ctx, vx - 22 + k * 11, vb - 32, 2, 2, PAL.gray0);   // roof rack
      R(ctx, vx + 26, vb - 30, 5, 26, PAL.gray1); for (let k = 0; k < 5; k++) R(ctx, vx + 26, vb - 28 + k * 5, 5, 1, PAL.gray0);   // ladder
      circle(ctx, vx - 16, vb - 2, 6, PAL.ink); circle(ctx, vx + 14, vb - 2, 6, PAL.ink); circle(ctx, vx - 16, vb - 2, 3, PAL.gray2); circle(ctx, vx + 14, vb - 2, 3, PAL.gray2); P(ctx, vx - 16, vb - 2, PAL.gray0); P(ctx, vx + 14, vb - 2, PAL.gray0);
      R(ctx, vx - 29, vb - 12, 3, 3, PAL.sun2); R(ctx, vx + 27, vb - 12, 2, 3, PAL.red); } },
  munich: (ctx, w, hy, L, c, win, r) => { if (L === 'far') mountains(ctx, w, hy, c, r, 30, 60, PAL.white); else if (L === 'mid') { buildings(ctx, w, hy, c, win, r, 20, 40, 14, 26, 0.35); for (const dx of [-24, 6]) { const x = Math.floor(w * 0.25) + dx; R(ctx, x, hy - 80, 16, 80, c); circle(ctx, x + 8, hy - 84, 8, PAL.sea1); R(ctx, x + 7, hy - 96, 2, 6, c); } } else { for (let x = 0; x < w; x += 16) { R(ctx, x, hy - 20, 15, 20, c); R(ctx, x, hy - 24, 15, 4, PAL.sun0); P(ctx, x + 7, hy - 12, win); } } },
  salzkammergut: (ctx, w, hy, L, c, win, r, tod) => { if (L === 'far') { const mc = tod === 'day' ? PAL.night3 : tod === 'night' ? PAL.night2 : PAL.dusk0; peaks(ctx, w, hy, mc, r, 96, 30, PAL.white, 0.8); R(ctx, 0, hy - 2, w, 4, mc); } /* Dachstein: crisp peaks, snow on the summits only */ else if (L === 'mid') { trees(ctx, w, hy - 18, c, r, 30); water(ctx, w, hy - 18, 18, tod, r); /* lakeside houses at the water's edge, then the parish church: a tall slim dark tower with a pointed spire, a lit clock face and a rim light so it reads against the mountains */
      const hcols = tod === 'night' ? [PAL.night3, PAL.night2] : [PAL.earth3, PAL.sun3, PAL.white, PAL.dusk3, PAL.gray2]; let hx = Math.floor(w * 0.06);
      while (hx < w * 0.42) { const bw = r.int(10, 16), bh = r.int(12, 22); R(ctx, hx, hy - 18 - bh, bw, bh, r.pick(hcols)); for (let k = 0; k < 5; k++) R(ctx, hx + k, hy - 18 - bh - 5 + k, bw - k * 2, 1, tod === 'night' ? PAL.night1 : PAL.earth1); if (tod !== 'day') for (let wy = hy - 14 - bh; wy < hy - 20; wy += 6) P(ctx, hx + r.int(2, bw - 3), wy, win); hx += bw + r.int(1, 3); }
      const tx = Math.floor(w * 0.175), tb = hy - 18, th = 68, tw = 10, dark = tod === 'day' ? PAL.night2 : PAL.night0, rim = tod === 'day' ? PAL.gray2 : PAL.sun2;
      R(ctx, tx, tb - th, tw, th, dark); R(ctx, tx - 1, tb - th, 1, th, rim); R(ctx, tx + tw, tb - th, 1, th, tod === 'day' ? PAL.night3 : PAL.night2);
      for (let k = 0; k < 26; k++) { const hw = Math.max(1, Math.round((tw / 2 + 1) * (1 - k / 26))); R(ctx, tx + tw / 2 - hw, tb - th - k, hw * 2, 1, dark); P(ctx, tx + tw / 2 - hw, tb - th - k, rim); }
      R(ctx, tx + tw / 2, tb - th - 30, 1, 5, rim); R(ctx, tx + tw / 2 - 1, tb - th - 28, 3, 1, rim);
      circle(ctx, tx + tw / 2, tb - th + 12, 4, tod === 'day' ? PAL.white : PAL.sun3); P(ctx, tx + tw / 2, tb - th + 12, PAL.ink); R(ctx, tx + tw / 2, tb - th + 9, 1, 3, PAL.ink); R(ctx, tx + tw / 2, tb - th + 12, 3, 1, PAL.ink);
      for (let wy = tb - th + 24; wy < tb - 6; wy += 12) R(ctx, tx + 3, wy, 4, 6, tod === 'day' ? PAL.night0 : win);
      for (let k = 0; k < 10; k++) R(ctx, tx + 2 + r.int(-2, 2), tb + 2 + k * 2, tw - 4, 1, tod === 'night' ? PAL.night3 : rim); } else waterToBottom(ctx, w, hy - 40, tod, r); },   /* the Hallstätter See fills the foreground */
  casablanca: (ctx, w, hy, L, c, win, r, tod) => { if (L === 'far') { water(ctx, w, hy - 10, 10, tod, r); } else if (L === 'mid') { buildings(ctx, w, hy, c, win, r, 14, 34, 14, 26, 0.3); const x = Math.floor(w * 0.25); R(ctx, x, hy - 110, 12, 110, c); R(ctx, x + 2, hy - 116, 8, 6, PAL.sea2); } else { for (let x = 0; x < w; x += 20) { R(ctx, x, hy - 16, 19, 16, PAL.white); R(ctx, x + 7, hy - 22, 5, 6, PAL.white); } } },
  mumbai: (ctx, w, hy, L, c, win, r, tod) => { if (L === 'far') buildings(ctx, w, hy, c, win, r, 50, 130, 8, 16, 0.55);
    else if (L === 'mid') { water(ctx, w, hy - 18, 18, tod, r); buildings(ctx, w, hy, c, win, r, 20, 60, 10, 22, 0.4);
      /* the Gateway of India: a basalt arch with its four corner turrets, standing on the harbour front */
      const x = Math.floor(w * 0.32), gh = 54, gw = 46;
      R(ctx, x - gw / 2, hy - gh, gw, gh, c);
      R(ctx, x - 9, hy - 26, 18, 26, PAL.night0);                                    // the arch opening
      for (let k = 0; k < 9; k++) R(ctx, x - 9 + k * 2, hy - 26 - Math.round(Math.sqrt(Math.max(0, 81 - (k * 2 - 8) * (k * 2 - 8)))), 2, 10, PAL.night0);
      for (const sx of [x - gw / 2 - 5, x + gw / 2 - 1]) { R(ctx, sx, hy - gh + 6, 6, gh - 6, c); R(ctx, sx + 1, hy - gh + 1, 4, 6, c); }
      R(ctx, x - 12, hy - gh - 7, 24, 8, c); circle(ctx, x, hy - gh - 10, 7, c);      // the dome
      line(ctx, x - gw / 2 - 6, hy, x + gw / 2 + 6, hy, PAL.ink);
    } else { buildings(ctx, w, hy, c, win, r, 10, 30, 12, 26, 0.35); neonSigns(ctx, w, hy, r, 9); } },
  seoul: (ctx, w, hy, L, c, win, r) => { if (L === 'far') { mountains(ctx, w, hy, c, r, 70, 40); const x = Math.floor(w * 0.3); R(ctx, x, hy - 130, 4, 130, c); circle(ctx, x + 2, hy - 120, 6, c); } else if (L === 'mid') buildings(ctx, w, hy, c, win, r, 40, 90, 10, 20, 0.5); else { buildings(ctx, w, hy, c, win, r, 10, 28, 14, 30, 0.35); neonSigns(ctx, w, hy, r, 10); } },
  chiangmai: (ctx, w, hy, L, c, win, r, tod) => { if (L === 'far') mountains(ctx, w, hy, c, r, 60, 50); else if (L === 'mid') { for (let i = 0; i < 3; i++) { const x = 40 + i * 120; for (let y = 0; y < 34; y++) { const hw = Math.round((1 - y / 34) * 9) + 1; R(ctx, x - hw, hy - 20 - y, hw * 2, 1, PAL.sun2); } R(ctx, x - 12, hy - 20, 24, 22, c); } trees(ctx, w, hy, c, r, 16, false); } else { grassGround(ctx, w, hy - 40, tod, r); for (let i = 0; i < 8; i++) { const x = r.int(0, w); R(ctx, x, hy - 14, 3, 12, PAL.sun1); } } },
  hongkong: (ctx, w, hy, L, c, win, r, tod) => { if (L === 'far') { mountains(ctx, w, hy - 40, c, r, 80, 40); buildings(ctx, w, hy, c, win, r, 90, 170, 6, 12, 0.6); }
    else if (L === 'mid') { buildings(ctx, w, hy - 20, c, win, r, 50, 120, 8, 16, 0.6); water(ctx, w, hy - 20, 20, tod, r); }   /* the junk sails: it is a sprite in buildSkyline, not paint */ else { waterToBottom(ctx, w, hy - 40, tod, r); for (let i = 0; i < 4; i++) { const x = r.int(0, w), y = hy + r.int(-8, 50); R(ctx, x, y, 20, 6, c); R(ctx, x + 4, y - 6, 12, 6, c); P(ctx, x + 8, y - 4, win); R(ctx, x - 2, y + 6, 24, 1, PAL.night1); } } },   /* sampans on the harbour, which now runs to the bottom */
  kathmandu: (ctx, w, hy, L, c, win, r, tod) => { if (L === 'far') { const mc = tod === 'day' ? PAL.night3 : tod === 'night' ? PAL.night2 : PAL.dusk0; peaks(ctx, w, hy, mc, r, 76, 22, PAL.white, 0.7); R(ctx, 0, hy - 2, w, 4, mc); }   // the Himalaya: bases at the horizon, summits inside the frame, snow on the caps only
    else if (L === 'mid') { // Boudhanath: white dome, gold harmika with the eyes, thirteen-step spire, prayer flags
      const x = Math.floor(w * 0.3), by = hy - 6; R(ctx, x - 44, by - 8, 88, 10, PAL.gray2); for (let y = 0; y < 30; y++) { const hw = Math.round(Math.sqrt(1 - Math.pow(1 - y / 30, 2)) * 40); R(ctx, x - hw, by - 8 - 30 + y, hw * 2, 1, PAL.white); }
      R(ctx, x - 9, by - 54, 18, 16, PAL.sun2); R(ctx, x - 7, by - 50, 4, 3, PAL.ink); R(ctx, x + 3, by - 50, 4, 3, PAL.ink); R(ctx, x - 6, by - 52, 3, 1, PAL.ink); R(ctx, x + 3, by - 52, 3, 1, PAL.ink); P(ctx, x, by - 46, PAL.red, 1, 3);
      for (let y = 0; y < 26; y++) R(ctx, x - Math.round((26 - y) / 3), by - 54 - y, Math.round((26 - y) / 1.5) + 1, 1, y % 2 ? PAL.sun2 : PAL.sun1); R(ctx, x - 1, by - 84, 3, 5, PAL.sun3);
      buildings(ctx, w, hy, c, win, r, 8, 22, 12, 22, 0.3);
      const cols = [PAL.sky1, PAL.white, PAL.red, PAL.grass2, PAL.sun2]; const poles: [number, number][] = [[x - 130, hy - 70], [x + 120, hy - 64]];
      for (const [px2, py] of poles) R(ctx, px2, py, 2, hy - py, PAL.earth0);
      const strands: [number, number, number, number][] = [[poles[0][0], poles[0][1], x, by - 82], [x, by - 82, poles[1][0], poles[1][1]], [poles[0][0], poles[0][1] + 16, poles[1][0], poles[1][1] + 14]];
      for (const [x0, y0, x1, y1] of strands) for (let xx = x0; xx < x1; xx += 7) { const t = (xx - x0) / (x1 - x0); const yy = Math.round(y0 + (y1 - y0) * t + Math.sin(t * Math.PI) * 12); const yn = Math.round(y0 + (y1 - y0) * (t + 7 / (x1 - x0)) + Math.sin((t + 7 / (x1 - x0)) * Math.PI) * 12); line(ctx, xx, yy, xx + 7, yn, PAL.gray0); R(ctx, xx + 1, yy + 1, 4, 5, cols[(xx / 7 | 0) % 5]); }
    } else { buildings(ctx, w, hy, c, win, r, 10, 26, 12, 22, 0.3); } },
  iguazu: (ctx, w, hy, L, c, win, r, tod) => { if (L === 'far') { // green ridge with a recorded profile so the pines stand on it
      const jag = 50, amp = 70; let x = 0; const pts: number[] = []; while (x <= w) { pts.push(hy - r.int(amp * 0.3, amp)); x += jag; }
      const prof: number[] = []; for (let px = 0; px < w; px++) { const i = Math.floor(px / jag), t = (px % jag) / jag; const y = Math.round(pts[i] * (1 - t) + (pts[Math.min(i + 1, pts.length - 1)]) * t); prof.push(y); R(ctx, px, y, 1, hy - y + 2, PAL.grass0); }
      for (let px = 0; px < w; px += 2) for (let y = hy - 70; y < hy; y += 2) if (y > prof[px] && ((px + y) / 2) % 3 === 0 && r.chance(0.35)) P(ctx, px, y, PAL.grass1);
      for (let i = 0; i < 8; i++) { const tx = r.int(4, w - 4), th = r.int(8, 16), base = prof[tx] + 1; for (let y = 0; y < th; y++) { const hw = Math.max(0, Math.round((y / th) * 4)); R(ctx, tx - hw, base - th + y, hw * 2 + 1, 1, PAL.grass0); } } }
    else if (L === 'mid') { mountains(ctx, w, hy - 26, PAL.grass1, r, 30, 40); for (let px = 0; px < w; px += 2) for (let y = hy - 56; y < hy - 26; y += 2) if (((px + y) / 2) % 4 === 0 && r.chance(0.3)) P(ctx, px, y, PAL.grass2);
      // the Devil's Throat: a horseshoe ledge across the green with a curtain of narrow falls dropping to the river
      const ledgeY = (x: number) => hy - 26 - Math.round(Math.sin((x / w) * Math.PI * 2) * 6);
      R(ctx, 0, hy - 6, w, 8, PAL.sea0); for (let i = 0; i < w / 3; i++) R(ctx, r.int(0, w), hy - r.int(1, 6), r.int(2, 5), 1, PAL.sea1);   // the river
      for (let x = 0; x < w; x++) R(ctx, x, ledgeY(x) - 1, 1, 2, PAL.grass0);                                                                // the ledge
      let x = 0; while (x < w) { const fw = r.int(2, 7), ly = ledgeY(x), len = hy - 4 - ly - r.int(0, 6); const gap = r.int(1, 5);
        R(ctx, x, ly + 1, fw, len, PAL.white); for (let k = 0; k < fw; k++) if ((k + x) % 2 === 0) for (let y = ly + 2 + (k % 3); y < ly + len; y += 3) P(ctx, x + k, y, PAL.sky2);   // falling-water streaks
        if (r.chance(0.25)) R(ctx, x + Math.floor(fw / 2), ly + 3, 1, len - 4, PAL.sky3); x += fw + gap; }
      for (let y = 0; y < 12; y++) for (let px = 0; px < w; px += 2) if (((px + y) / 2) % 2 === 0 && r.chance(1 - y / 12)) P(ctx, px, hy - 8 - y, y < 5 ? PAL.white : PAL.sky3);   // foam band fading upward
      for (let i = 0; i < w / 4; i++) P(ctx, r.int(0, w), hy - r.int(14, 44), PAL.sky3);                                                       // spray haze
      birds(ctx, w, hy - 80, r, 6, PAL.ink);
    } else { grassGround(ctx, w, hy - 40, tod, r); trees(ctx, w, hy, PAL.grass0, r, 8); } },
  edinburgh: (ctx, w, hy, L, c, win, r, tod) => { if (L === 'far') { mountains(ctx, w, hy, c, r, 50, 60);
      const x = Math.floor(w * 0.36); for (let y = 0; y < 40; y++) R(ctx, x - 30 - Math.round(y * 0.8), hy - y, 60 + Math.round(y * 1.6), 1, c);   // castle rock
      R(ctx, x - 26, hy - 60, 52, 22, c); for (let k = 0; k < 7; k++) R(ctx, x - 26 + k * 8, hy - 64, 4, 4, c); R(ctx, x - 6, hy - 72, 12, 14, c); R(ctx, x + 14, hy - 68, 8, 10, c);
    } else if (L === 'mid') { let x = r.int(0, 8); while (x < w) { const bw = r.int(22, 34), bh = r.int(34, 60); R(ctx, x, hy - bh, bw, bh + 2, c); for (let st = 0; st < 5; st++) R(ctx, x + st * 3, hy - bh - 3 - st * 3, bw - st * 6, 3, c);   // crow-stepped gables
        for (let wy = hy - bh + 5; wy < hy - 4; wy += 8) for (let wx = x + 3; wx < x + bw - 3; wx += 6) if (r.chance(0.5)) R(ctx, wx, wy, 2, 3, win); x += bw + r.int(1, 3); }
      const sx = Math.floor(w * 0.22); R(ctx, sx - 5, hy - 70, 10, 40, c); for (let y = 0; y < 30; y++) R(ctx, sx - Math.round((30 - y) / 6), hy - 70 - y, Math.round((30 - y) / 3) + 1, 1, c);
    } else { let x = 0; while (x < w) { const bw = r.int(24, 36), bh = r.int(18, 30); R(ctx, x, hy - bh, bw, bh + 2, c); for (let st = 0; st < 4; st++) R(ctx, x + st * 3, hy - bh - 3 - st * 3, bw - st * 6, 3, c); for (let wy = hy - bh + 4; wy < hy - 4; wy += 7) for (let wx = x + 3; wx < x + bw - 3; wx += 7) if (r.chance(0.6)) R(ctx, wx, wy, 3, 4, win); R(ctx, x + Math.floor(bw / 2) - 2, hy - 7, 4, 7, PAL.ink); x += bw + r.int(2, 5); } } },
  minakami: (ctx, w, hy, L, c, win, r, tod) => { if (L === 'far') peaks(ctx, w, hy, c, r, 110, 30, PAL.white, 0.5);
    else if (L === 'mid') { mountains(ctx, w, hy, c, r, 30, 40); trees(ctx, w, hy, c, r, 30);
      const tx = Math.floor(w * 0.35); R(ctx, tx - 22, hy - 44, 4, 44, PAL.red); R(ctx, tx + 18, hy - 44, 4, 44, PAL.red); R(ctx, tx - 28, hy - 48, 56, 4, PAL.red); R(ctx, tx - 24, hy - 40, 48, 3, PAL.red); R(ctx, tx - 2, hy - 48, 4, 8, PAL.red);   // torii
      const ox = Math.floor(w * 0.42); R(ctx, ox - 24, hy - 8, 48, 10, PAL.gray0); water(ctx, 40, hy - 6, 6, 'day', r); for (let i = 0; i < 18; i++) P(ctx, ox - 20 + r.int(0, 40), hy - 10 - r.int(0, 30), PAL.gray2, 1, 2);   // onsen pool and steam
    } else forestGround(ctx, w, hy - 40, c, tod, r); },
  santiago: (ctx, w, hy, L, c, win, r, tod) => { if (L === 'far') { const mc = tod === 'day' ? PAL.night3 : tod === 'night' ? PAL.night2 : PAL.dusk0; peaks(ctx, w, hy, mc, r, 88, 34, PAL.white, 0.8); R(ctx, 0, hy - 2, w, 4, mc); }   // the Andes: crisp against every sky, snow only on the summits
    else if (L === 'mid') { mountains(ctx, w, hy - 6, c, r, 26, 50);                                                    // foothill band
      let x = -r.int(0, 8); while (x < w) { const bw = r.int(10, 18), bh = r.int(18, 46); R(ctx, x, hy - bh, bw, bh + 2, c); for (let wy = hy - bh + 3; wy < hy - 2; wy += 4) for (let wx = x + 2; wx < x + bw - 2; wx += 3) if (r.chance(0.45)) P(ctx, wx, wy, win); x += bw + r.int(1, 4); } }   // towers, no antennas
    else buildings(ctx, w, hy, c, win, r, 10, 30, 16, 30, 0.3); },
  buenosaires: (ctx, w, hy, L, c, win, r) => { if (L === 'far') buildings(ctx, w, hy, c, win, r, 40, 90, 10, 20, 0.4); else if (L === 'mid') { buildings(ctx, w, hy, c, win, r, 24, 50, 16, 30, 0.4); const x = Math.floor(w * 0.25); R(ctx, x, hy - 96, 8, 96, PAL.white); R(ctx, x - 6, hy - 40, 20, 8, PAL.white); } else { for (let x = 0; x < w; x += 16) { R(ctx, x, hy - 18, 15, 18, r.pick([PAL.sun2, PAL.sky1, PAL.pink, PAL.grass2])); P(ctx, x + 7, hy - 10, win); } } },
  montreal: (ctx, w, hy, L, c, win, r) => { if (L === 'far') { mountains(ctx, w, hy, c, r, 40, 80); const x = Math.floor(w * 0.25); R(ctx, x, hy - 60, 2, 20, PAL.white); R(ctx, x - 5, hy - 54, 12, 2, PAL.white); } else if (L === 'mid') buildings(ctx, w, hy, c, win, r, 30, 80, 10, 20, 0.45); else { buildings(ctx, w, hy, c, win, r, 12, 30, 14, 28, 0.3); for (let x = 0; x < w; x += 22) { for (let s = 0; s < 8; s++) R(ctx, x + 2 + s, hy - 6 - s * 3, 10, 1, c); } } },
  lasvegas: (ctx, w, hy, L, c, win, r, tod) => { if (L === 'far') mountains(ctx, w, hy, c, r, 40, 60); else if (L === 'mid') { buildings(ctx, w, hy, c, win, r, 50, 120, 14, 28, 0.6); const x = Math.floor(w * 0.225); R(ctx, x, hy - 150, 6, 150, c); circle(ctx, x + 3, hy - 156, 5, PAL.sun2); }
    else { sandFill(ctx, w, hy - 40, tod, r);
      /* the highway into town: a trapezoid from under your feet up to the Strip, like the Orange County pier; lane dashes, tail-lights leaving, headlights arriving. Drawn twice (half a wrap apart) so the tile repeats */
      const yT = hy - 38, yB = bottomOf(ctx), asphalt = tod === 'night' ? PAL.night1 : PAL.night3, edge = tod === 'day' ? PAL.white : PAL.sun3;
      for (const xc of [w / 4, w / 4 + w / 2]) {
        for (let y = yT; y < yB; y++) { const t = (y - yT) / (yB - yT); const half = (6 + 254 * t) / 2; R(ctx, xc - half, y, half * 2, 1, asphalt); R(ctx, xc - half, y, 1, 1, edge); R(ctx, xc + half - 1, y, 1, 1, edge); if (t > 0.05 && Math.round(y / Math.max(3, 3 + t * 9)) % 2 === 0) R(ctx, xc - 1, y, Math.max(1, Math.round(1 + t * 2)), 1, PAL.sun3); }
        for (let i = 0; i < 4; i++) { const t = 0.15 + i * 0.22, y = Math.round(yT + (yB - yT) * t), half = (6 + 254 * t) / 2, sz = Math.max(1, Math.round(1 + t * 3)); R(ctx, Math.round(xc + half * 0.45) - sz, y, sz, sz, PAL.red); R(ctx, Math.round(xc + half * 0.45) + sz, y, sz, sz, PAL.red); R(ctx, Math.round(xc - half * 0.45) - sz, y + 3, sz, sz, tod === 'day' ? PAL.gray2 : PAL.sun3); R(ctx, Math.round(xc - half * 0.45) + sz, y + 3, sz, sz, tod === 'day' ? PAL.gray2 : PAL.sun3); } }
      neonSigns(ctx, w, hy, r, 12);
      /* the sign stands on the sand right of the highway and the palms on the sand left of it, at both wrap offsets, clear of the asphalt */
      palms(ctx, w, hy, c, r, 4, tod, [Math.floor(w / 4 - 92), Math.floor(w / 4 - 150), Math.floor(w * 3 / 4 - 92), Math.floor(w * 3 / 4 - 150)]);
      for (const sx of [Math.floor(w / 4 + 105), Math.floor(w * 3 / 4 + 105)]) { const top = hy - 74;                       // the sign: diamond, red trim, starburst, pole
        R(ctx, sx - 1, hy - 40, 3, 40, PAL.gray1);
        for (let i = 0; i < 18; i++) { const half = Math.round(i < 9 ? 6 + i * 3.2 : 6 + (17 - i) * 3.2); R(ctx, sx - half, top + i * 2, half * 2, 2, PAL.white); R(ctx, sx - half, top + i * 2, 2, 2, PAL.red); R(ctx, sx + half - 2, top + i * 2, 2, 2, PAL.red); }
        signText(ctx, sx - 5, top + 12, 'LAS', PAL.night0, 1); signText(ctx, sx - 9, top + 20, 'VEGAS', PAL.red, 1);
        for (let a = 0; a < 8; a++) { const ang = a / 8 * Math.PI * 2; line(ctx, sx, top - 6, sx + Math.cos(ang) * 8, top - 6 + Math.sin(ang) * 8, PAL.sun2); } circle(ctx, sx, top - 6, 2, PAL.sun3); } } },
  joshuatree: (ctx, w, hy, L, c, win, r, tod) => { if (L === 'far') mountains(ctx, w, hy, c, r, 30, 70);
    else if (L === 'mid') { for (let i = 0; i < 6; i++) { const x = r.int(0, w); circle(ctx, x, hy - 6, r.int(6, 12), c); circle(ctx, x + 9, hy - 4, r.int(4, 8), c); } for (let i = 0; i < 6; i++) joshuaTree(ctx, r.int(10, w - 10), hy, r.int(16, 26), c, r); }   // boulder piles + distant trees
    else { sandFill(ctx, w, hy - 40, tod, r); for (let i = 0; i < 7; i++) joshuaTree(ctx, r.int(10, w - 10), hy, r.int(24, 40), c, r); } },
  orangecounty: (ctx, w, hy, L, c, win, r, tod) => { if (L === 'far') { mountains(ctx, w, hy, c, r, 30, 80); } else if (L === 'mid') { water(ctx, w, hy - 14, 14, tod, r); }
    else { water(ctx, w, hy - 40, 110, tod, r);                                                                          // the ocean runs to the bottom of the frame
      const yT = hy - 42, yB = hy + 10, xc = w / 4, wT = 14, wB = 200;                                                    // the visible frame ends around hy - 8, so the pier widens fast                                                   // the pier: a trapezoid from under your feet out to the horizon
      for (let y = yT; y < yB; y++) { const t = (y - yT) / (yB - yT); const half = (wT + (wB - wT) * t) / 2; R(ctx, xc - half, y, half * 2, 1, (y - yT) % Math.max(2, Math.round(2 + t * 5)) === 0 ? PAL.earth0 : PAL.earth1); R(ctx, xc - half, y, 1, 1, PAL.ink); R(ctx, xc + half - 1, y, 1, 1, PAL.ink); }
      for (let i = 0; i < 7; i++) { const t = i / 7; const y = yT + (yB - yT) * t; const half = (wT + (wB - wT) * t) / 2; R(ctx, xc - half - 2, y, 2, 6 + t * 10, PAL.earth0); R(ctx, xc + half, y, 2, 6 + t * 10, PAL.earth0); }   // pilings
      R(ctx, xc - 8, yT - 3, 16, 1, PAL.earth0); R(ctx, xc - 8, yT - 3, 1, 4, PAL.earth0); R(ctx, xc + 7, yT - 3, 1, 4, PAL.earth0);   // a low rail at the far end, nothing on it
      // the same pier again half a wrap later so the tile repeats cleanly
      const xc2 = xc + w / 2; for (let y = yT; y < yB; y++) { const t = (y - yT) / (yB - yT); const half = (wT + (wB - wT) * t) / 2; R(ctx, xc2 - half, y, half * 2, 1, (y - yT) % Math.max(2, Math.round(2 + t * 5)) === 0 ? PAL.earth0 : PAL.earth1); } } },
  london: (ctx, w, hy, L, c, win, r, tod) => { if (L === 'far') buildings(ctx, w, hy, c, win, r, 40, 100, 10, 20, 0.4); else if (L === 'mid') { water(ctx, w, hy - 10, 10, tod, r); const x = Math.floor(w * 0.15); R(ctx, x, hy - 90, 12, 80, c); R(ctx, x + 2, hy - 80, 8, 8, PAL.sun2); R(ctx, x + 4, hy - 98, 4, 8, c); circle(ctx, w / 2 - 60, hy - 60, 40, c); circle(ctx, w / 2 - 60, hy - 60, 36, PAL.night0); for (let a = 0; a < 16; a++) line(ctx, w / 2 - 60, hy - 60, w / 2 - 60 + Math.cos(a / 16 * Math.PI * 2) * 38, hy - 60 + Math.sin(a / 16 * Math.PI * 2) * 38, c); } else { for (let x = 0; x < w; x += 14) { R(ctx, x, hy - 22, 13, 22, PAL.earth1); P(ctx, x + 6, hy - 14, win); P(ctx, x + 6, hy - 8, win); } } },
  amsterdam: (ctx, w, hy, L, c, win, r, tod) => { if (L === 'far') buildings(ctx, w, hy, c, win, r, 20, 40, 8, 14, 0.4); else if (L === 'mid') { const trim = tod === 'night' ? PAL.gray1 : tod === 'day' ? PAL.white : PAL.gray2, pane = tod === 'day' ? PAL.night2 : PAL.night1;
    for (let x = 0; x < w; x += 12) { const h = r.int(30, 50), col = r.pick([PAL.earth1, PAL.night3, PAL.earth0]), lt = lighter(col), dk = darker(col), top = hy - h;   /* canal house: lit left edge, shaded right, stepped gable with white trim, framed windows, a door */
      R(ctx, x, top, 11, h, col); R(ctx, x, top, 1, h, lt); R(ctx, x + 10, top, 1, h, dk); R(ctx, x, top, 11, 1, trim);
      for (let s = 0; s < 4; s++) { R(ctx, x + 1 + s, top - 4 + s, 9 - s * 2, 1, col); P(ctx, x + 1 + s, top - 4 + s, trim); P(ctx, x + 9 - s, top - 4 + s, dk); } P(ctx, x + 5, top - 5, trim); P(ctx, x + 5, top - 2, pane);
      for (let wy = top + 4; wy < hy - 9; wy += 7) for (const wx of [x + 2, x + 6]) { R(ctx, wx, wy, 3, 1, trim); R(ctx, wx, wy + 1, 3, 3, ((wx + wy) % 3 === 0) ? win : pane); P(ctx, wx + 1, wy + 1, trim); R(ctx, wx, wy + 4, 3, 1, dk); }
      R(ctx, x + 4, hy - 6, 3, 6, dk); R(ctx, x + 4, hy - 7, 3, 1, trim); } } else { water(ctx, w, hy - 12, 12, tod, r); for (let i = 0; i < 6; i++) { const x = r.int(0, w); R(ctx, x, hy - 30, 2, 20, c); R(ctx, x - 5, hy - 30, 12, 2, c); }
      /* a houseboat moored in the canal: low flat barge, cabin with curtained lit windows, a bike on deck, plant pots, a gangplank to the quay, and its reflection */
      const bx = Math.floor(w * 0.3), wl = hy - 8, night = tod === 'night';
      R(ctx, bx - 1, wl - 5, 62, 7, PAL.ink); R(ctx, bx, wl - 4, 60, 5, PAL.night3); R(ctx, bx, wl - 4, 60, 1, PAL.gray1); R(ctx, bx + 2, wl - 1, 56, 1, PAL.white);
      R(ctx, bx + 8, wl - 17, 40, 13, PAL.earth1); R(ctx, bx + 7, wl - 18, 42, 1, PAL.ink); R(ctx, bx + 6, wl - 19, 44, 2, PAL.red); R(ctx, bx + 26, wl - 23, 3, 5, PAL.gray1);
      for (let k = 0; k < 4; k++) { const wx = bx + 11 + k * 9; R(ctx, wx, wl - 14, 6, 6, night ? PAL.sun2 : PAL.sun3); R(ctx, wx, wl - 14, 2, 6, PAL.pink); R(ctx, wx + 4, wl - 14, 2, 6, PAL.pink); R(ctx, wx - 1, wl - 15, 8, 1, PAL.ink); }
      R(ctx, bx + 50, wl - 8, 3, 3, PAL.grass1); R(ctx, bx + 50, wl - 5, 3, 1, PAL.earth0); R(ctx, bx + 55, wl - 9, 3, 4, PAL.grass1); R(ctx, bx + 55, wl - 5, 3, 1, PAL.earth0); P(ctx, bx + 51, wl - 9, PAL.red); P(ctx, bx + 56, wl - 10, PAL.sun2);
      circle(ctx, bx + 2, wl - 7, 3, PAL.ink); circle(ctx, bx + 2, wl - 7, 1, PAL.night3); circle(ctx, bx + 9, wl - 7, 3, PAL.ink); circle(ctx, bx + 9, wl - 7, 1, PAL.night3); line(ctx, bx + 2, wl - 7, bx + 6, wl - 11, PAL.ink); line(ctx, bx + 6, wl - 11, bx + 9, wl - 7, PAL.ink); R(ctx, bx + 5, wl - 12, 3, 1, PAL.ink);
      line(ctx, bx + 58, wl - 4, bx + 70, hy + 1, PAL.earth2); line(ctx, bx + 58, wl - 3, bx + 70, hy + 2, PAL.earth2); R(ctx, bx + 62, wl - 6, 1, 3, PAL.gray1); R(ctx, bx + 66, wl - 4, 1, 3, PAL.gray1);
      for (let y = 0; y < 7; y++) { const rc = y % 2 ? (night ? PAL.night2 : PAL.sea0) : (night ? PAL.night3 : PAL.night3); R(ctx, bx + 2 + (y % 3), wl + 1 + y, 56 - (y % 3) * 2, 1, rc); if (y < 4) for (let k = 0; k < 4; k++) if ((k + y) % 2 === 0) R(ctx, bx + 11 + k * 9 + 1, wl + 1 + y, 4, 1, night ? PAL.sun1 : PAL.sun3); } } },
  brussels: (ctx, w, hy, L, c, win, r) => { if (L === 'far') buildings(ctx, w, hy, c, win, r, 30, 70, 10, 20, 0.4);
    else if (L === 'mid') { let x = r.int(0, 10); while (x < w) { const bw = r.int(26, 44), bh = r.int(40, 70); gothic(ctx, x, hy, bw, bh, c, win, r.chance(0.5)); x += bw + r.int(2, 6); } }
    else { for (let x = 0; x < w; x += 22) { const bh = r.int(20, 30); R(ctx, x, hy - bh, 20, bh, c); for (let s = 0; s < 5; s++) R(ctx, x + s * 2, hy - bh - 3 - s * 3, 20 - s * 4, 3, c); for (let wy = hy - bh + 4; wy < hy - 4; wy += 7) { R(ctx, x + 5, wy + 1, 2, 4, win); P(ctx, x + 6, wy, win); R(ctx, x + 12, wy + 1, 2, 4, win); P(ctx, x + 13, wy, win); } } } },
  nairobi: (ctx, w, hy, L, c, win, r) => { if (L === 'far') mountains(ctx, w, hy, c, r, 30, 90); else if (L === 'mid') { R(ctx, 0, hy - 2, w, 4, c); for (let i = 0; i < 5; i++) { const x = r.int(10, w - 10); R(ctx, x, hy - 18, 2, 16, c); R(ctx, x - 12, hy - 22, 26, 5, c); } } else { for (let i = 0; i < 4; i++) { const x = r.int(0, w); R(ctx, x, hy - 10, 12, 8, c); R(ctx, x + 2, hy - 14, 8, 4, c); line(ctx, x + 8, hy - 18, x + 8, hy - 14, c); } } },
  /* ---- v1.6 cities ---- */
  santamonica: (ctx, w, hy, L, c, win, r, tod) => { CITY.orangecounty(ctx, w, hy, L, c, win, r, tod);
    if (L === 'near') for (const xc of [w / 4, w / 4 + w / 2]) { /* Pacific Park: a Ferris wheel at the far end of the pier, lit up after dark */
      const cx = Math.round(xc + 3), cy = hy - 42 - 15, rad = 12, rim = tod === 'night' ? PAL.sun2 : tod === 'day' ? PAL.white : PAL.sun3, frame = tod === 'day' ? PAL.gray0 : PAL.ink;
      line(ctx, cx - 7, hy - 42, cx, cy, frame); line(ctx, cx + 7, hy - 42, cx, cy, frame);
      for (let a = 0; a < 8; a++) { const ang = a / 8 * Math.PI * 2; line(ctx, cx, cy, cx + Math.round(Math.cos(ang) * rad), cy + Math.round(Math.sin(ang) * rad), frame); }
      for (let a = 0; a < 72; a++) { const ang = a / 72 * Math.PI * 2; P(ctx, cx + Math.round(Math.cos(ang) * rad), cy + Math.round(Math.sin(ang) * rad), rim); }
      for (let a = 0; a < 8; a++) { const ang = a / 8 * Math.PI * 2 + 0.2; R(ctx, cx + Math.round(Math.cos(ang) * rad) - 1, cy + Math.round(Math.sin(ang) * rad), 2, 2, [PAL.red, PAL.sun2, PAL.sky1, PAL.pink][a % 4]); }
      P(ctx, cx, cy, rim); } },
  denver: (ctx, w, hy, L, c, win, r, tod) => { if (L === 'far') mountains(ctx, w, hy, c, r, 62, 52, PAL.white);   /* the Front Range, a long way off across the plain */
    else if (L === 'mid') { buildings(ctx, w, hy, c, win, r, 8, 22, 12, 22, 0.3);
      const x0 = Math.floor(w * 0.3); let x = x0; while (x < x0 + 150) { const bw = r.int(12, 20), bh = r.int(48, 96); R(ctx, x, hy - bh, bw, bh + 2, c); R(ctx, x, hy - bh, 1, bh, lighter(c)); R(ctx, x + bw - 1, hy - bh, 1, bh, darker(c));
        for (let wy = hy - bh + 4; wy < hy - 3; wy += 4) for (let wx = x + 2; wx < x + bw - 2; wx += 3) if (r.chance(0.4)) P(ctx, wx, wy, win); x += bw + r.int(1, 3); }
      const cx = x0 + 64, bh = 104; R(ctx, cx, hy - bh + 8, 22, bh - 6, c); circle(ctx, cx + 11, hy - bh + 9, 11, c); R(ctx, cx - 1, hy - bh + 9, 24, 11, c);   /* the rounded "cash register" tower */
      R(ctx, cx + 2, hy - bh + 2, 18, 1, lighter(c)); for (let wy = hy - bh + 14; wy < hy - 3; wy += 4) for (let wx = cx + 3; wx < cx + 20; wx += 3) if (r.chance(0.45)) P(ctx, wx, wy, win); }
    else trees(ctx, w, hy, c, r, 22, false); },
  tabernash: (ctx, w, hy, L, c, win, r, tod) => { if (L === 'far') mountains(ctx, w, hy, c, r, 62, 48, PAL.white);   /* the Divide, snow on every high slope */
    else if (L === 'mid') { R(ctx, 0, hy - 3, w, 5, c); const x = Math.floor(w * 0.27), bw = 40, bh = 20, top = hy - bh, day = tod !== 'night';
      const wall = day ? PAL.red : c, trim = day ? PAL.white : PAL.gray1, roof = day ? PAL.gray0 : darker(c);
      R(ctx, x, top, bw, bh, wall); R(ctx, x - 1, top, 1, bh, PAL.ink); R(ctx, x + bw, top, 1, bh, PAL.ink); for (let k = 0; k < bw; k += 4) R(ctx, x + k, top, 1, bh, day ? PAL.dusk1 : darker(c));   /* board-and-batten red barn */
      for (let k = 0; k < 16; k++) { const half = k < 7 ? 6 + k * 2 : 20 + Math.round((k - 7) * 0.3); R(ctx, x + bw / 2 - half, top - 16 + k, half * 2, 1, k === 0 ? PAL.ink : roof); }   /* gambrel roof */
      const dx = x + bw / 2 - 7; R(ctx, dx, hy - 13, 14, 13, trim); R(ctx, dx + 1, hy - 12, 12, 12, wall); line(ctx, dx + 1, hy - 12, dx + 12, hy - 1, trim); line(ctx, dx + 12, hy - 12, dx + 1, hy - 1, trim);   /* the X door */
      R(ctx, x + bw / 2 - 3, top - 10, 6, 5, trim); R(ctx, x + bw / 2 - 2, top - 9, 4, 3, tod === 'day' ? PAL.night2 : win);   /* hay loft */
      for (let i = 0; i < 12; i++) { let tx = r.int(0, w); if (tx > x - 24 && tx < x + bw + 24) tx = (tx + bw + 60) % w; const h = r.int(12, 26); for (let y = 0; y < h; y++) { const hw = Math.max(0, Math.round((y / h) * 5)); R(ctx, tx - hw, hy - h + y, hw * 2 + 1, 1, c); } } }
    else { grassGround(ctx, w, hy - 40, tod, r); for (let x = 0; x < w; x += 20) { R(ctx, x, hy - 12, 1, 12, c); line(ctx, x, hy - 10, x + 20, hy - 10, c); line(ctx, x, hy - 5, x + 20, hy - 5, c); } } },
  puertosancarlos: (ctx, w, hy, L, c, win, r, tod) => { if (L === 'far') mountains(ctx, w, hy, c, r, 26, 80);
    else if (L === 'mid') { water(ctx, w, hy - 24, 24, tod, r);   /* Magdalena Bay: a gray whale surfacing beside the pangas */
      const wx = Math.floor(w * 0.16), wl = hy - 6, back = tod === 'night' ? PAL.night3 : PAL.gray0, lit = tod === 'night' ? PAL.gray0 : PAL.gray1;
      for (let i = 0; i < 52; i++) { const h = Math.round(Math.sin(i / 52 * Math.PI) * 8); R(ctx, wx + i, wl - h, 1, h + 1, back); if (i % 5 === 2 && h > 2) P(ctx, wx + i, wl - h + 1, lit); }
      const tx = wx + 72; R(ctx, tx, wl - 9, 3, 9, back); R(ctx, tx - 8, wl - 13, 8, 4, back); R(ctx, tx + 3, wl - 13, 8, 4, back); R(ctx, tx - 9, wl - 14, 3, 1, lit); R(ctx, tx + 8, wl - 14, 3, 1, lit);   /* the fluke */
      for (let k = 0; k < 8; k++) { P(ctx, wx + 8 + (k % 3) - 1, wl - 11 - k * 2, tod === 'night' ? PAL.gray1 : PAL.white); if (k > 4) P(ctx, wx + 8 + (k % 2 ? 3 : -3), wl - 11 - k * 2, tod === 'night' ? PAL.gray1 : PAL.white); }   /* the spout */
      panga(ctx, wx + 130, hy - 14, tod); panga(ctx, wx + 200, hy - 10, tod, true); panga(ctx, wx + 420, hy - 16, tod); }
    else { beachGround(ctx, w, hy, tod, r); for (const x of [Math.floor(w * 0.12), Math.floor(w * 0.62)]) panga(ctx, x, hy + 4, tod, x > w / 2); } },
  sintra: (ctx, w, hy, L, c, win, r, tod) => { if (L === 'far') { const px = Math.floor(w * 0.4), prof: number[] = [], gc = tod === 'day' ? PAL.grass0 : tod === 'night' ? PAL.night2 : PAL.dusk0; c = gc;   /* a wooded ridge with Pena Palace on its summit */
      for (let x = 0; x < w; x++) { const d = Math.min(Math.abs(x - px), w - Math.abs(x - px)); const y = Math.round(hy - 22 - 30 * Math.exp(-Math.pow(d / 60, 2)) - 6 * Math.sin(x / 37) * Math.sin(x / 13)); prof.push(y); R(ctx, x, y, 1, hy - y + 2, c); }
      ridgeLight(ctx, prof, hy, c); for (let x = 0; x < w; x += 3) if (r.chance(0.5)) circle(ctx, x, prof[x] + 1, r.int(2, 3), c);   /* tree tops on the skyline */
      const top = prof[px] + 2, day = tod !== 'night', yel = day ? PAL.sun2 : PAL.sun1, red = day ? PAL.red : PAL.dusk1, stone = day ? PAL.gray2 : PAL.gray1;
      R(ctx, px - 24, top - 10, 48, 10, stone); for (let k = 0; k < 12; k++) R(ctx, px - 24 + k * 4, top - 12, 2, 2, stone);
      R(ctx, px - 20, top - 24, 18, 14, red); for (let k = 0; k < 5; k++) R(ctx, px - 20 + k * 4, top - 26, 2, 2, red); R(ctx, px - 20, top - 24, 1, 14, lighter(red));
      R(ctx, px + 4, top - 34, 9, 24, yel); R(ctx, px + 4, top - 34, 1, 24, PAL.sun3); circle(ctx, px + 8, top - 35, 5, yel); R(ctx, px + 7, top - 44, 2, 5, yel); P(ctx, px + 6, top - 38, PAL.sun3);   /* the yellow clock tower and its dome */
      circle(ctx, px - 11, top - 26, 4, stone); R(ctx, px - 12, top - 33, 2, 4, stone);
      for (let wy = top - 20; wy < top - 12; wy += 5) for (let wx = px - 17; wx < px - 4; wx += 5) R(ctx, wx, wy, 2, 3, tod === 'day' ? PAL.night2 : win); R(ctx, px + 6, top - 28, 4, 4, tod === 'day' ? PAL.white : win);
      const mx = px - 150; for (let x = mx - 40; x < mx + 40; x++) { const y = prof[((x % w) + w) % w]; R(ctx, x, y - 5, 1, 5, stone); if (x % 5 < 2) R(ctx, x, y - 7, 1, 2, stone); }   /* the Moorish castle walls along the ridge */
      if (tod !== 'night') for (let y = hy - 16; y < hy - 6; y += 2) for (let x = (y & 2) ? 1 : 0; x < w; x += 2) if (((x >> 4) + (y >> 1)) % 3 === 0) P(ctx, x, y, tod === 'day' ? PAL.white : PAL.dusk3); }   /* the fog bank */
    else if (L === 'mid') { const gc = tod === 'day' ? PAL.grass0 : c; canopy(ctx, w, hy, r, 16, [gc, lighter(gc)]); R(ctx, 0, hy - 4, w, 6, gc);
      for (let i = 0; i < 4; i++) { const x = r.int(10, w - 30), bh = r.int(12, 18), col = tod === 'night' ? c : r.pick([PAL.sun3, PAL.pink, PAL.white, PAL.dusk3]); R(ctx, x, hy - bh, 16, bh, col); for (let k = 0; k < 5; k++) R(ctx, x - 1 + k, hy - bh - 1 - k, 18 - k * 2, 1, tod === 'night' ? darker(c) : PAL.dusk1); R(ctx, x + 4, hy - bh + 4, 3, 3, tod === 'day' ? PAL.night2 : win); } }
    else trees(ctx, w, hy, c, r, 26, false); },
  carvoeiro: (ctx, w, hy, L, c, win, r, tod) => { if (L === 'far') mountains(ctx, w, hy, c, r, 14, 90);
    else if (L === 'mid') { water(ctx, w, hy - 26, 26, tod, r);   /* gold cliffs with sea caves and arches, a small beach between them, whitewashed houses on top */
      const day = tod !== 'night', lit = day ? PAL.sun3 : PAL.night3, rock = day ? PAL.earth3 : c, shade = day ? PAL.earth2 : darker(c), sand = day ? PAL.sun3 : PAL.night3;
      let x = -r.int(0, 20); while (x < w) { const cw = r.int(60, 110), ch = r.int(26, 40);
        for (let i = 0; i < cw; i++) { const t = i / cw, h = Math.round(ch * Math.min(1, Math.min(t, 1 - t) * 6)) + (i % 7 === 0 ? -1 : 0); R(ctx, x + i, hy - h, 1, h + 2, i < 3 || (i % 9 === 0 && h > 6) ? lit : (t > 0.75 ? shade : rock)); if (h > 8 && (i * 7 + h) % 13 === 0) P(ctx, x + i, hy - h + r.int(3, h - 2), shade); }
        if (r.chance(0.7)) { const ax = x + r.int(Math.round(cw * 0.3), Math.round(cw * 0.6)), aw = r.int(6, 10), ah = r.int(8, 13); for (let k = 0; k < ah; k++) { const hw = Math.round(aw / 2 * Math.sqrt(Math.min(1, (ah - k) / 3))); R(ctx, ax + aw / 2 - hw, hy - k, hw * 2, 1, day ? PAL.night2 : PAL.night0); } }
        if (r.chance(0.5)) for (let k = 0; k < 3; k++) { const hx = x + 12 + k * 13, ht = hy - ch; if (hx > x + cw - 14) break; R(ctx, hx, ht - 8, 10, 8, day ? PAL.white : PAL.gray1); R(ctx, hx - 1, ht - 9, 12, 1, day ? PAL.dusk1 : darker(c)); R(ctx, hx + 3, ht - 5, 3, 3, tod === 'day' ? PAL.sky1 : win); }
        const gap = r.int(24, 46); R(ctx, x + cw, hy - 3, gap, 5, sand); x += cw + gap; } }
    else { beachGround(ctx, w, hy, tod, r); for (const x of [Math.floor(w * 0.08), Math.floor(w * 0.22), Math.floor(w * 0.58)]) loungeChair(ctx, x, hy - 2, PAL.sky1); } },
  cannes: (ctx, w, hy, L, c, win, r, tod) => { if (L === 'far') mountains(ctx, w, hy, c, r, 40, 34);   /* the Esterel */
    else if (L === 'mid') { water(ctx, w, hy - 16, 16, tod, r); const sx = Math.floor(w * 0.42), day = tod !== 'night', wall = day ? PAL.white : PAL.gray1;
      for (let i = -50; i < 50; i++) { const h = Math.round(30 * Math.cos(i / 50 * Math.PI / 2)); R(ctx, sx + i, hy - 16 - h, 1, h, c); }   /* Le Suquet hill */
      R(ctx, sx - 4, hy - 82, 10, 38, day ? PAL.gray2 : c); for (let k = 0; k < 3; k++) R(ctx, sx - 4 + k * 4, hy - 85, 2, 3, day ? PAL.gray2 : c); R(ctx, sx - 4, hy - 82, 1, 38, lighter(day ? PAL.gray2 : c)); R(ctx, sx - 1, hy - 74, 3, 4, tod === 'day' ? PAL.night2 : win);   /* the old watchtower */
      let x = 0; while (x < w * 0.95) { if (x > sx - 60 && x < sx + 50) { x = sx + 50; continue; } const bw = r.int(26, 46), bh = r.int(18, 30); R(ctx, x, hy - 16 - bh, bw, bh, wall); R(ctx, x + bw - 1, hy - 16 - bh, 1, bh, PAL.gray2);   /* palace hotels along the Croisette */
        for (let wy = hy - 13 - bh; wy < hy - 19; wy += 5) for (let wx = x + 3; wx < x + bw - 3; wx += 4) P(ctx, wx, wy, tod === 'day' ? PAL.sky1 : win, 2, 2);
        if (r.chance(0.4)) { circle(ctx, x + 5, hy - 17 - bh, 4, day ? PAL.gray1 : c); circle(ctx, x + bw - 6, hy - 17 - bh, 4, day ? PAL.gray1 : c); } x += bw + r.int(3, 8); }
      for (let i = 0; i < 6; i++) { const yx = r.int(0, w); R(ctx, yx, hy - 9, 10, 3, PAL.white); R(ctx, yx + 2, hy - 11, 5, 2, PAL.white); R(ctx, yx + 5, hy - 20, 1, 9, PAL.white); } }
    else { beachGround(ctx, w, hy, tod, r); palms(ctx, w, hy, c, r, 4, tod, [Math.floor(w * 0.04), Math.floor(w * 0.3), Math.floor(w * 0.54), Math.floor(w * 0.8)]);
      for (const x of [Math.floor(w * 0.12), Math.floor(w * 0.39), Math.floor(w * 0.64)]) loungeChair(ctx, x, hy - 2, PAL.red); } },
  aviemore: (ctx, w, hy, L, c, win, r, tod) => { if (L === 'far') peaks(ctx, w, hy, c, r, 58, 96, PAL.white, 0.78);   /* the Cairngorm plateau, snow lying late in the corries */
    else if (L === 'mid') { water(ctx, w, hy - 8, 8, tod, r); for (let i = 0; i < 26; i++) { const x = r.int(0, w); tallTree(ctx, x, hy - 6, r.int(18, 34), c, r, true); } }   /* Scots pines along the loch */
    else { grassGround(ctx, w, hy - 40, tod, r); for (let i = 0; i < w / 6; i++) R(ctx, r.int(0, w), hy - 40 + r.int(4, 70), r.int(2, 4), 2, tod === 'night' ? PAL.night1 : r.pick([PAL.dusk2, PAL.grass0, PAL.pink])); } },
  glencoe: (ctx, w, hy, L, c, win, r, tod) => { if (L === 'far') { const mc = tod === 'day' ? PAL.night3 : tod === 'night' ? PAL.night2 : PAL.dusk0; mountains(ctx, w, hy, mc, r, 88, 34); mountains(ctx, w, hy + 6, darker(mc), r, 46, 44); }   /* steep bare walls on both sides of the glen */
    else if (L === 'mid') { mountains(ctx, w, hy, c, r, 22, 70); water(ctx, w, hy - 5, 5, tod, r);
      const x = Math.floor(w * 0.3), day = tod !== 'night'; R(ctx, x, hy - 14, 26, 10, day ? PAL.white : PAL.gray1); R(ctx, x - 1, hy - 14, 1, 10, PAL.ink);   /* a lone white cottage by the river */
      for (let k = 0; k < 6; k++) R(ctx, x - 2 + k, hy - 15 - k, 30 - k * 2, 1, day ? PAL.gray0 : darker(c)); R(ctx, x + 20, hy - 24, 3, 6, day ? PAL.gray0 : c); R(ctx, x + 5, hy - 11, 3, 3, tod === 'day' ? PAL.night2 : win); R(ctx, x + 14, hy - 11, 3, 3, tod === 'day' ? PAL.night2 : win); }
    else { grassGround(ctx, w, hy - 40, tod, r); for (let i = 0; i < w / 5; i++) { const x = r.int(0, w), y = hy - 40 + r.int(4, 70); R(ctx, x, y, r.int(2, 4), 2, tod === 'night' ? PAL.night1 : r.pick([PAL.dusk2, PAL.dusk3, PAL.pink])); } } },   /* heather */
  oban: (ctx, w, hy, L, c, win, r, tod) => { if (L === 'far') mountains(ctx, w, hy, c, r, 44, 70);   /* the hills of Mull across the sound */
    else if (L === 'mid') { water(ctx, w, hy - 12, 12, tod, r); const day = tod !== 'night', stone = day ? PAL.gray2 : PAL.gray1, hx = Math.floor(w * 0.42);
      for (let i = -90; i < 90; i++) { const h = Math.round(44 * Math.cos(i / 90 * Math.PI / 2)); R(ctx, hx + i, hy - 12 - h, 1, h, c); }   /* the hill behind the bay */
      const ty = hy - 56; R(ctx, hx - 30, ty - 18, 60, 18, stone); R(ctx, hx - 30, ty - 18, 60, 1, lighter(stone));   /* McCaig's Tower: a ring of arches on the hilltop */
      for (const ry of [ty - 15, ty - 7]) for (let k = 0; k < 9; k++) { const ax = hx - 27 + k * 6 + (ry === ty - 7 ? 0 : 1); R(ctx, ax, ry + 1, 3, 5, day ? PAL.sky2 : PAL.night1); P(ctx, ax + 1, ry, day ? PAL.sky2 : PAL.night1); }
      let x = 0; while (x < w) { const bw = r.int(12, 20), bh = r.int(14, 24), col = day ? r.pick([PAL.white, PAL.gray2, PAL.sun3, PAL.white]) : c;   /* the harbor front */
        R(ctx, x, hy - 12 - bh, bw, bh, col); for (let k = 0; k < 4; k++) R(ctx, x - 1 + k, hy - 13 - bh - k, bw + 2 - k * 2, 1, day ? PAL.gray0 : darker(c)); R(ctx, x + 2, hy - 15 - bh - 3, 2, 4, day ? PAL.gray0 : c);
        for (let wy = hy - 9 - bh; wy < hy - 15; wy += 6) for (let wx = x + 2; wx < x + bw - 3; wx += 5) R(ctx, wx, wy, 2, 3, tod === 'day' ? PAL.night2 : win); x += bw + r.int(0, 2); } }
    else { waterToBottom(ctx, w, hy - 40, tod, r);   /* the island ferry: black hull, white decks, red funnel */
      for (const fx of [Math.floor(w * 0.18), Math.floor(w * 0.68)]) { const wl = hy - 22, day = tod !== 'night';
        R(ctx, fx - 1, wl - 9, 104, 10, PAL.ink); R(ctx, fx, wl - 8, 102, 8, day ? PAL.night1 : PAL.night0); for (let k = 0; k < 4; k++) R(ctx, fx + 102 + k, wl - 8 + k * 2, 1, 8 - k * 2, PAL.night1);
        R(ctx, fx + 12, wl - 21, 74, 12, day ? PAL.white : PAL.gray1); R(ctx, fx + 22, wl - 29, 40, 8, day ? PAL.white : PAL.gray1); for (let k = 0; k < 11; k++) R(ctx, fx + 15 + k * 6, wl - 17, 3, 3, tod === 'day' ? PAL.night2 : win);
        R(ctx, fx + 64, wl - 38, 10, 17, PAL.red); R(ctx, fx + 64, wl - 38, 10, 3, PAL.ink); R(ctx, fx + 64, wl - 38, 2, 17, lighter(PAL.red)); R(ctx, fx + 4, wl - 2, 96, 1, PAL.red); } } },
  achensee: (ctx, w, hy, L, c, win, r, tod) => { if (L === 'far') { const mc = tod === 'day' ? PAL.night3 : tod === 'night' ? PAL.night2 : PAL.dusk0; peaks(ctx, w, hy, mc, r, 80, 38, PAL.white, 0.84); R(ctx, 0, hy - 2, w, 4, mc); }   /* the Karwendel */
    else if (L === 'mid') { trees(ctx, w, hy - 20, c, r, 34); R(ctx, 0, hy - 20, w, 6, c); water(ctx, w, hy - 14, 14, tod, r); R(ctx, 0, hy - 21, w, 1, PAL.gray0);   /* the lake, and the steam railway along its shore */
      const lx = Math.floor(w * 0.22), base = hy - 21, ink = PAL.ink, day = tod !== 'night';
      R(ctx, lx, base - 10, 20, 8, ink); R(ctx, lx + 1, base - 9, 18, 1, PAL.gray0); R(ctx, lx + 16, base - 17, 9, 15, ink); R(ctx, lx + 18, base - 15, 4, 4, day ? PAL.sun3 : win); R(ctx, lx + 3, base - 16, 3, 6, ink); R(ctx, lx + 2, base - 17, 5, 1, ink);
      for (const k of [4, 11]) { circle(ctx, lx + k, base - 2, 2, PAL.red); P(ctx, lx + k, base - 2, ink); }
      for (let k = 0; k < 5; k++) circle(ctx, lx + 4 - k * 5, base - 21 - k * 3, 2 + Math.min(3, k), tod === 'night' ? PAL.gray1 : PAL.white);   /* steam */
      for (const cx of [lx + 27, lx + 51]) { R(ctx, cx, base - 14, 22, 12, day ? PAL.red : PAL.dusk1); R(ctx, cx - 1, base - 15, 24, 1, PAL.gray0); R(ctx, cx, base - 4, 22, 1, PAL.sun2); for (let k = 0; k < 4; k++) R(ctx, cx + 2 + k * 5, base - 12, 3, 4, tod === 'day' ? PAL.white : win); circle(ctx, cx + 4, base - 1, 1, ink); circle(ctx, cx + 17, base - 1, 1, ink); } }
    else { grassGround(ctx, w, hy - 40, tod, r); for (let x = 0; x < w; x += 18) { R(ctx, x, hy - 30, 1, 10, c); line(ctx, x, hy - 28, x + 18, hy - 28, c); } } },
  zermatt: (ctx, w, hy, L, c, win, r, tod) => { if (L === 'far') { const mc = tod === 'day' ? PAL.night3 : tod === 'night' ? PAL.night2 : PAL.dusk0; peaks(ctx, w, hy, mc, r, 58, 26, PAL.white, 0.72); R(ctx, 0, hy - 2, w, 4, mc);
      /* the Matterhorn: one lopsided pyramid high above the ridge, the summit hooked to the left, snow lying on the lit face */
      const mx = Math.floor(w * 0.42), top = hy - 94, snow = tod === 'night' ? PAL.gray1 : PAL.white, lit = lighter(mc), streak = tod === 'day' ? PAL.gray1 : darker(mc);
      for (let y = top; y < hy; y++) { const t = (y - top) / (hy - top), sx = mx - Math.round(Math.max(0, 0.16 - t) * 40), left = sx - Math.round(t * 46 + t * t * 22), right = sx + Math.round(t * 34 + t * t * 34), ridge = sx + Math.round(t * 9);
        R(ctx, left, y, right - left + 1, 1, mc); R(ctx, left, y, ridge - left, 1, lit); P(ctx, left, y, snow);
        if (t < 0.7) for (let x = left + 1; x < ridge; x++) if (r.chance(0.75 * (1 - t / 0.7)) && (x + y) % 2 === 0 || t < 0.12) P(ctx, x, y, snow);
        if (t < 0.6) for (let x = ridge + 2; x < right; x++) if ((x - Math.round(y * 0.6)) % 7 === 0) P(ctx, x, y, streak); } }
    else if (L === 'mid') { mountains(ctx, w, hy, c, r, 30, 44); trees(ctx, w, hy, c, r, 30); let x = Math.floor(w * 0.04);   /* a car-free village of dark timber chalets */
      while (x < w * 0.92) { const bw = r.int(18, 26); chalet(ctx, x, hy - r.int(0, 4), bw, r.int(16, 24), tod, win, c); x += bw + r.int(10, 40); } }
    else { grassGround(ctx, w, hy - 40, tod, r); R(ctx, 0, hy - 30, w, 2, PAL.gray0); for (let x = 0; x < w; x += 5) R(ctx, x, hy - 28, 3, 1, PAL.earth0);   /* the Gornergrat rack railway and its red train */
      for (const tx of [Math.floor(w * 0.2), Math.floor(w * 0.7)]) for (let k = 0; k < 2; k++) { const cx = tx + k * 34; R(ctx, cx - 1, hy - 47, 34, 18, PAL.ink); R(ctx, cx, hy - 46, 32, 16, tod === 'night' ? PAL.dusk1 : PAL.red); R(ctx, cx, hy - 46, 32, 1, lighter(PAL.red)); R(ctx, cx, hy - 36, 32, 2, PAL.white);
        for (let k2 = 0; k2 < 4; k2++) R(ctx, cx + 2 + k2 * 8, hy - 44, 6, 6, tod === 'day' ? PAL.sky2 : win); circle(ctx, cx + 6, hy - 30, 2, PAL.ink); circle(ctx, cx + 26, hy - 30, 2, PAL.ink); } } },
  jokulsarlon: (ctx, w, hy, L, c, win, r, tod) => { if (L === 'far') { CITY.iceland(ctx, w, hy, L, c, win, r, tod);   /* the glacier tongue pouring down into the lagoon */
      const gx = Math.floor(w * 0.3), ice = tod === 'night' ? PAL.gray1 : PAL.white, crev = tod === 'night' ? PAL.night3 : PAL.sky3, face = tod === 'night' ? PAL.night3 : PAL.sky2, deep = tod === 'night' ? PAL.night2 : PAL.sea2;
      for (let k = 0; k < 34; k++) { const y = hy - 40 + k, half = 34 + Math.round(k * 2.4), lean = Math.round(k * 0.6); R(ctx, gx - half + lean, y, half * 2, 1, ice); for (let x = gx - half + lean + 3; x < gx + half + lean - 2; x += 6) if ((x + k * 2) % 4 !== 0) P(ctx, x + (k % 3), y, crev); }
      for (let k = 0; k < 8; k++) { const y = hy - 6 + k, half = 34 + Math.round((34 + k) * 2.4), lean = 20; for (let x = gx - half + lean; x < gx + half + lean; x++) P(ctx, x, y, (x % 5 === 0 || (x * 3 + k) % 7 === 0) ? deep : face); } }
    else if (L === 'mid') { water(ctx, w, hy - 18, 18, tod, r); let x = r.int(0, 20); while (x < w) { const bw = r.int(10, 30); iceberg(ctx, x, hy - r.int(2, 10), bw, r.int(5, 15), tod, r); x += bw + r.int(14, 50); } }
    else { blackSand(ctx, w, hy - 40, tod, r); for (let i = 0; i < 16; i++) { const x = r.int(0, w), y = hy - 34 + r.int(0, 60), s = r.int(3, 9); iceberg(ctx, x, y, s + 2, s, tod, r); } } },   /* ice chunks stranded on the black-sand beach */
  nikko: (ctx, w, hy, L, c, win, r, tod) => { if (L === 'far') { peaks(ctx, w, hy, c, r, 60, 34, PAL.white, 0.7);   /* Mount Nantai, a lone volcano over the forest */
      const vx = Math.floor(w * 0.44), top = hy - 84, snow = tod === 'night' ? PAL.gray1 : PAL.white, vc = tod === 'day' ? PAL.night3 : tod === 'night' ? PAL.night2 : PAL.dusk0; for (let y = top; y < hy; y++) { const k = y - top, half = 5 + Math.round(k * 1.05 + k * k * 0.005); R(ctx, vx - half, y, half * 2, 1, vc); P(ctx, vx - half, y, lighter(vc)); if (k < 20) for (let x = vx - half + 1; x < vx + half; x++) if (x < vx + 2 || (x + k) % 3 === 0) P(ctx, x, y, snow); } }
    else if (L === 'mid') { water(ctx, w, hy - 8, 8, tod, r); for (let i = 0; i < 64; i++) tallTree(ctx, r.int(0, w), hy - 6, r.int(26, 48), c, r);   /* cedars, and the vermilion Shinkyo bridge over the river */
      const bx = Math.floor(w * 0.3), red = tod === 'night' ? PAL.dusk1 : PAL.red;
      for (const px of [bx - 30, bx + 26]) { R(ctx, px, hy - 20, 5, 14, tod === 'day' ? PAL.gray1 : c); R(ctx, px, hy - 20, 1, 14, tod === 'day' ? PAL.gray2 : lighter(c)); }
      for (let x = -46; x <= 46; x++) { const y = hy - 20 - Math.round(7 * (1 - Math.pow(x / 46, 2))); R(ctx, bx + x, y, 1, 3, red); if (x % 6 === 0) R(ctx, bx + x, y - 4, 1, 4, red); }
      for (let x = -46; x <= 46; x++) P(ctx, bx + x, hy - 24 - Math.round(7 * (1 - Math.pow(x / 46, 2))), red); for (let x = -46; x <= 46; x += 2) P(ctx, bx + x, hy - 18 - Math.round(7 * (1 - Math.pow(x / 46, 2))), darker(red)); }
    else waterToBottom(ctx, w, hy - 40, tod, r); },   /* the Daiya river */
  seattle: (ctx, w, hy, L, c, win, r) => { if (L === 'far') mountains(ctx, w, hy, c, r, 90, 60, PAL.white); else if (L === 'mid') { buildings(ctx, w, hy, c, win, r, 30, 90, 10, 20, 0.45); const x = Math.floor(w * 0.3); R(ctx, x, hy - 120, 3, 120, c); R(ctx, x - 10, hy - 126, 23, 6, c); } else trees(ctx, w, hy, c, r, 30); },
};
const REGION_FALLBACK: Record<Region, keyof typeof CITY> = { northamerica: 'boulder', mexico: 'laventana', southamerica: 'santiago', europe: 'madrid', alps: 'innsbruck', africa: 'dakhla', asia: 'bangkok', himalaya: 'kathmandu' };
const ALIASES: Record<string, string> = { antibes: 'riviera', marseille: 'riviera', hyères: 'hyeres', skye: 'scotland', highlands: 'scotland', reykjavik: 'iceland', hallstatt: 'salzkammergut', bozeman: 'montana', yorbalinda: 'orangecounty', oc: 'orangecounty', rotholz: 'innsbruck', vitalia: 'roatan', colonia: 'buenosaires', malaga: 'riviera', badgoisern: 'salzkammergut', gosau: 'salzkammergut', edgecity: 'patagonia' };

export function resolveSkylineKey(cityId: string, region?: Region): string {
  const id = cityId.toLowerCase().replace(/[^a-z]/g, '');
  if (CITY[id]) return id; if (ALIASES[id]) return ALIASES[id];
  for (const k of Object.keys(CITY)) if (id.includes(k)) return k;
  return region ? REGION_FALLBACK[region] : 'boulder';
}

/* ---------------- shared sky, haze and cloud painters (GB-era: hard bands, ordered-dither seams, outlined puffs) ---------------- */
const B4 = [[0, 8, 2, 10], [12, 4, 14, 6], [3, 11, 1, 9], [15, 7, 13, 5]];
/** Banded sky from y=0 to hh: one solid band per stop, the last 30% of each band an ordered-dither seam into the next. */
function bandSky(ctx: Ctx, w: number, hh: number, stops: number[], y0 = 0) { const n = stops.length;
  for (let yy = 0; yy < hh; yy++) { const y = y0 + yy, t = (yy / hh) * n, i = Math.min(n - 1, Math.floor(t)), f = t - i;
    if (f < 0.7 || i >= n - 1) { R(ctx, 0, y, w, 1, stops[i]); continue; }
    const th = (f - 0.7) / 0.3; R(ctx, 0, y, w, 1, stops[i]); for (let x = 0; x < w; x++) if ((B4[y & 3][x & 3] + 0.5) / 16 < th) P(ctx, x, y, stops[i + 1]); } }
/** Stars: mostly single pixels, a few 4-point twinklers. */
function stars(ctx: Ctx, w: number, y1: number, n: number, seed: number) { const q = rng(seed);
  for (let i = 0; i < n; i++) { const x = q.int(1, w - 2), y = q.int(1, Math.max(2, y1)), k = q.next();
    if (k < 0.07) { P(ctx, x, y, PAL.white); P(ctx, x - 1, y, PAL.gray1); P(ctx, x + 1, y, PAL.gray1); P(ctx, x, y - 1, PAL.gray1); P(ctx, x, y + 1, PAL.gray1); } else P(ctx, x, y, k < 0.35 ? PAL.white : k < 0.7 ? PAL.gray2 : PAL.gray1); } }
/** A low sun: dithered halo, banded disc lit from the top-left, two cloud slits across its lower half. */
function lowSun(ctx: Ctx, sx: number, sy: number, rad: number, slit: number) { sx = Math.round(sx); sy = Math.round(sy);
  for (let y = -rad - 9; y <= rad + 9; y++) for (let x = -rad - 9; x <= rad + 9; x++) { const d = Math.hypot(x, y); if (d > rad + 1 && d < rad + 9 && (B4[(sy + y) & 3][(sx + x) & 3] + 0.5) / 16 < (rad + 9 - d) / 16) P(ctx, sx + x, sy + y, d < rad + 4 ? PAL.sun2 : PAL.sun1); }
  circle(ctx, sx, sy, rad, PAL.sun2); circle(ctx, sx - 2, sy - 2, rad - 3, PAL.sun3); circle(ctx, sx - 4, sy - 4, Math.max(1, rad - 10), PAL.white);
  R(ctx, sx - rad, sy + Math.round(rad * 0.35), rad * 2 + 1, 1, slit); R(ctx, sx - rad + 2, sy + Math.round(rad * 0.35) + 4, rad * 2 - 3, 2, slit); }
/** A high daytime sun: small, white core, dithered halo. */
function daySun(ctx: Ctx, sx: number, sy: number) { sx = Math.round(sx); sy = Math.round(sy);
  for (let y = -13; y <= 13; y++) for (let x = -13; x <= 13; x++) { const d = Math.hypot(x, y); if (d > 7 && d < 13 && ((sx + x + sy + y) & 1) === 0 && (B4[(sy + y) & 3][(sx + x) & 3]) < (13 - d) * 2.5) P(ctx, sx + x, sy + y, PAL.sky3); }
  circle(ctx, sx, sy, 6, PAL.sun3); circle(ctx, sx - 1, sy - 1, 4, PAL.white); }
/** A moon: halo dither, pale disc, craters, a shaded limb on the right. */
function moon(ctx: Ctx, mx: number, my: number, rad: number, sky: number) { mx = Math.round(mx); my = Math.round(my);
  for (let y = -rad - 6; y <= rad + 6; y++) for (let x = -rad - 6; x <= rad + 6; x++) { const d = Math.hypot(x, y); if (d > rad + 1 && d < rad + 6 && ((mx + x + my + y) & 1) === 0 && ((my + y) & 1) === 0) P(ctx, mx + x, my + y, lighter(sky)); }
  circle(ctx, mx, my, rad, PAL.gray2); circle(ctx, mx - 1, my - 1, rad - 1, PAL.sun3); circle(ctx, mx - 2, my - 2, Math.max(1, rad - 4), PAL.white);
  for (const [cx, cy, cr] of [[-3, 1, 2], [3, -3, 1], [2, 4, 1], [-1, -5, 1]] as const) { if (Math.abs(cx) + cr < rad) { R(ctx, mx + cx, my + cy, cr + 1, cr, PAL.gray2); P(ctx, mx + cx, my + cy - 1, PAL.white); } }
  for (let y = -rad; y <= rad; y++) { const hw = Math.floor(Math.sqrt(rad * rad - y * y) + 0.5); P(ctx, mx + hw, my + y, PAL.gray1); if ((y & 1) === 0) P(ctx, mx + hw - 1, my + y, PAL.gray2); } }
/** Atmospheric perspective as a tone step, not dots: near the foot of a layer every opaque pixel goes one step lighter along its ramp
 *  (toward the hazy horizon), with a 3-row 50% checker seam above; maxD sets how much of the band is lifted. col is kept for the API. */
function hazeOpaque(ctx: Ctx, w: number, y0: number, y1: number, _col: number, maxD = 0.6) {
  y0 = Math.max(0, Math.round(y0)); y1 = Math.min(ctx.canvas.height, Math.round(y1)); if (y1 <= y0) return;
  const src = ctx.getImageData(0, y0, w, y1 - y0), sd = src.data, solid = y1 - Math.max(1, Math.round((y1 - y0) * maxD * 0.5)), seam = solid - 3;
  for (let y = Math.max(y0, seam); y < y1; y++) for (let x = 0; x < w; x++) { if (y < solid && ((x + y) & 1)) continue; const i = ((y - y0) * w + x) * 4; if (sd[i + 3] === 0) continue;
    const c = (sd[i] << 16) | (sd[i + 1] << 8) | sd[i + 2], l = lighter(c); if (l === c) continue; sd[i] = (l >> 16) & 255; sd[i + 1] = (l >> 8) & 255; sd[i + 2] = l & 255; }
  ctx.putImageData(src, 0, y0); }
type CloudTones = { hi: number; body: number; shade: number; line: number };
const CLOUD: Record<TimeOfDay, CloudTones> = { day: { hi: PAL.white, body: PAL.white, shade: PAL.sky3, line: PAL.sky2 }, dusk: { hi: PAL.sun2, body: PAL.dusk3, shade: PAL.dusk2, line: PAL.dusk1 },
  dawn: { hi: PAL.sun3, body: PAL.sun1, shade: PAL.dusk3, line: PAL.dusk2 }, night: { hi: PAL.night3, body: PAL.night2, shade: PAL.night1, line: PAL.night0 } };
/** One outlined puff cloud: a flat base, 3-5 lobes, shade under, highlight on the top-left of each lobe. */
function puff(ctx: Ctx, x: number, y: number, cw: number, t: CloudTones, q: ReturnType<typeof rng>) {
  const n = cw < 30 ? 3 : cw < 60 ? 4 : 5, lobes: [number, number, number][] = [];
  for (let i = 0; i < n; i++) { const u = (i + 0.5) / n, rad = Math.max(3, Math.round(cw * (0.12 + 0.12 * Math.sin(u * Math.PI)) + q.int(-1, 2))); lobes.push([Math.round(x - cw / 2 + u * cw), y - Math.round(rad * 0.45), rad]); }
  const bx = x - Math.round(cw / 2) - 2, bw = cw + 4, bh = Math.max(3, Math.round(cw / 12));
  for (const [cx, cy, rr] of lobes) circle(ctx, cx, cy, rr + 1, t.line); R(ctx, bx - 1, y - bh, bw + 2, bh + 2, t.line);
  for (const [cx, cy, rr] of lobes) circle(ctx, cx, cy, rr, t.shade); R(ctx, bx, y - bh, bw, bh + 1, t.shade);
  for (const [cx, cy, rr] of lobes) circle(ctx, cx - 1, cy - 1, rr - 1, t.hi);
  for (const [cx, cy, rr] of lobes) circle(ctx, cx, cy, Math.max(1, rr - 2), t.body); R(ctx, bx + 1, y - bh, bw - 4, Math.max(1, bh - 2), t.body);
  for (let k = bx + 2; k < bx + bw - 2; k += 2) P(ctx, k, y, t.shade); }
/** Build a parallax skyline filling w x h (default 360x640). horizonY defaults to 62% down. */
export function buildSkyline(scene: Phaser.Scene, cityIdOrRegion: string, tod: TimeOfDay, climate: Climate = 'temperate', w = 360, h = 640, horizonY = Math.round(h * 0.62), region?: Region): Skyline {
  const key = resolveSkylineKey(cityIdOrRegion, region ?? (cityIdOrRegion as Region));
  const draw = CITY[key] || CITY.boulder; const r = rng(seedOf(key));
  const sil = SIL[tod], win = WIN[tod];
  const mk = (name: string, cw: number, ch: number, fn: (ctx: Ctx) => void) => { const k = `sky_${key}_${tod}_${name}_${w}x${h}_${horizonY}`;   /* size in the key: the coffee window and the city vista draw the same city at different heights */ if (!scene.textures.exists(k)) scene.textures.addCanvas(k, makeCanvas(cw, ch, fn)); return k; };
  const LW = w * 2; // layers are 2x wide for seamless wrap
  const layer = (name: 'far' | 'mid' | 'near', c: number) => mk(name, LW, h, ctx => { const rr = rng(seedOf(key + name)); const hy = horizonY + (name === 'near' ? 60 : name === 'mid' ? 24 : 0); draw(ctx, LW, hy, name, c, win, rr, tod); if (name === 'far') hazeOpaque(ctx, LW, hy - 18, hy + 2, SKY[tod][SKY[tod].length - 1], tod === 'night' ? 0.35 : 0.45); else if (name === 'mid') hazeOpaque(ctx, LW, hy - 8, hy + 2, SKY[tod][SKY[tod].length - 1], 0.22); if (name === 'near' && !NO_GROUND.has(key)) { R(ctx, 0, hy + 2, LW, h - hy - 2, GROUND[tod]); speckle(ctx, 0, hy + 2, LW, h - hy - 2, sil[2], 0.02, rr); R(ctx, 0, hy + 1, LW, 1, sil[1]); } });
  const farK = layer('far', sil[0]), midK = layer('mid', sil[1]), nearK = layer('near', sil[2]);
  /* the moon goes where no kite, tower or peak of the (unscrolled) layers covers it */
  const clearX = (cw: number, y: number, rad: number, xs: number[], keys: string[]) => { const ds = keys.map(k => { const c = scene.textures.get(k).getSourceImage() as HTMLCanvasElement; return c.getContext('2d')!.getImageData(0, 0, cw, c.height); });
    for (const x of xs) { let hit = false; for (const d of ds) { for (let yy = Math.max(0, Math.round(y - rad)); yy <= Math.min(d.height - 1, y + rad) && !hit; yy++) for (let xx = Math.max(0, Math.round(x - rad)); xx <= Math.min(cw - 1, x + rad); xx++) if (d.data[(yy * cw + xx) * 4 + 3]) { hit = true; break; } if (hit) break; } if (!hit) return x; } return xs[0]; };
  const skyKey = mk('sky', w, h, ctx => { const st = SKY[tod]; bandSky(ctx, w, horizonY + 20, st);
    if (tod === 'night' || tod === 'dawn') stars(ctx, w, horizonY - 40, tod === 'night' ? 90 : 25, 7);
    if (tod === 'dusk' || tod === 'dawn') lowSun(ctx, tod === 'dusk' ? w * 0.125 : w * 0.35, horizonY - 30, 16, tod === 'dusk' ? PAL.dusk3 : PAL.dusk2);
    if (tod === 'night') { const my = Math.min(90, horizonY * 0.45); moon(ctx, clearX(w, my, 12, [w * 0.375, w * 0.2, w * 0.55, w * 0.12, w * 0.7, w * 0.86], [farK, midK, nearK]), my, 9, st[1]); }
    if (tod === 'day') daySun(ctx, w * 0.82, Math.min(36, horizonY * 0.3));
    if (tod !== 'night' && horizonY > 70) { const q = rng(seedOf(key + 'puffs')); for (let i = 0; i < 3; i++) { const cx = Math.round((i + 0.2 + q.next() * 0.5) * w * 0.68 / 3), cy = q.int(18, Math.max(20, Math.round(horizonY * 0.42))); puff(ctx, cx, cy, q.int(20, 40), CLOUD[tod], q); } }
    if (key === 'iceland' && tod === 'night') { for (let x = 0; x < w; x++) { const y = 120 + Math.round(Math.sin(x / 40) * 30); for (let k = 0; k < 40; k++) if ((x + k) % 3 === 0) P(ctx, x, y + k, k < 14 ? PAL.neon : k < 28 ? PAL.sea2 : PAL.dusk2); } }
    R(ctx, 0, horizonY + 20, w, h - horizonY - 20, GROUND[tod]); });
  const container = scene.add.container(0, 0);
  const sky = scene.add.image(0, 0, skyKey).setOrigin(0);
  const far = scene.add.tileSprite(0, 0, w, h, farK).setOrigin(0), mid = scene.add.tileSprite(0, 0, w, h, midK).setOrigin(0), near = scene.add.tileSprite(0, 0, w, h, nearK).setOrigin(0);
  container.add([sky, far, mid, near]);
  // animated bits
  const anim: Phaser.GameObjects.GameObject[] = []; let t = 0;
  const rainy = climate === 'rainy' || key === 'tokyo' || key === 'scotland' || key === 'seattle';
  let rain: Phaser.GameObjects.Graphics | undefined;
  if (rainy && tod !== 'day') { rain = scene.add.graphics(); container.add(rain); anim.push(rain); }
  const neon: Phaser.GameObjects.Rectangle[] = [];
  if (['tokyo', 'seoul', 'lasvegas', 'hongkong', 'bangkok', 'miami'].includes(key) && tod !== 'day') { const rr = rng(3); for (let i = 0; i < 6; i++) { const n = scene.add.rectangle(rr.int(10, w - 10), horizonY - rr.int(20, 80), rr.int(3, 8), rr.int(2, 5), rr.pick([PAL.neon, PAL.pink, PAL.sun2, PAL.red])).setOrigin(0); (n as any).__ph = rr.next() * 6; neon.push(n); container.add(n); } }
  /* Tokyo: a commuter set crosses the elevated track now and then, never continuously */
  let train: Phaser.GameObjects.Image | undefined; let trainWait = 0, trainX = 0, trainDur = 0, trainDir = 1; const trainFrames: string[] = [];
  if (key === 'tokyo') { trainFrames.push(tokyoTrainTexture(scene, tod, win, 0), tokyoTrainTexture(scene, tod, win, 1));
    train = scene.add.image(-200, horizonY + TOKYO_TRACK_DY, trainFrames[0]).setOrigin(0, 1).setVisible(false); container.addAt(train, 3); anim.push(train);
    const rr = rng(seedOf(key + tod + 'train')); trainWait = rr.int(2, 7); }
  /* Hong Kong: the junk crosses the harbour, waits out of frame, and comes back the other way */
  let junk: Phaser.GameObjects.Image | undefined; let junkX = 0, junkDur = 26, junkDir: 1 | -1 = 1, junkWait = 0;
  if (key === 'hongkong') { junk = scene.add.image(-80, horizonY + HK_WATER_DY, hkJunkTexture(scene, tod, false)).setOrigin(0, 1); container.add(junk); anim.push(junk); }
  const speeds = [0.15, 0.4, 1];
  const sl: Skyline = {
    container, layers: [far, mid, near], sky, horizonY, width: w, height: h,
    scroll(dx) { far.tilePositionX += dx * speeds[0]; mid.tilePositionX += dx * speeds[1]; near.tilePositionX += dx * speeds[2]; },
    update(dt) { t += dt / 1000;
      if (rain) { rain.clear(); rain.lineStyle(1, PAL.sky2, 0.55); const rr = rng(Math.floor(t * 12)); for (let i = 0; i < 40; i++) { const x = rr.int(0, w), y = rr.int(0, h); rain.lineBetween(x, y, x - 2, y + 9); } }
      for (const n of neon) n.setVisible(Math.sin(t * 3 + (n as any).__ph) > -0.7);
      if (junk) { const dt2 = dt / 1000;
        if (junkWait > 0) { junkWait -= dt2; junk.setVisible(false); }
        else { junk.setVisible(true); junkX += dt2 / junkDur; const span = w + 100;
          junk.setPosition(Math.round(junkDir > 0 ? -50 + junkX * span : w + 10 - junkX * span), horizonY + HK_WATER_DY + (Math.sin(t * 1.7) > 0 ? 0 : 1));   /* a 1 px roll on the swell */
          if (junkX >= 1) { junkX = 0; junkDir = junkDir > 0 ? -1 : 1; junk.setTexture(hkJunkTexture(scene, tod, junkDir < 0)); junkWait = 6 + rng(Math.floor(t * 1000) + 5).next() * 8; junkDur = 22 + rng(Math.floor(t * 1000) + 9).next() * 12; } } }
      if (train) { const dt2 = dt / 1000;
        if (!train.visible) { trainWait -= dt2; if (trainWait <= 0) { const rr = rng(Math.floor(t * 1000) + 7); trainDir = rr.chance(0.5) ? 1 : -1; trainDur = 4 + rr.next() * 2; trainX = 0; train.setFlipX(trainDir < 0).setVisible(true); } }
        else { trainX += dt2 / trainDur; const span = w + 130; const px = trainDir > 0 ? -110 + trainX * span : w + 110 - trainX * span;
          train.setPosition(Math.round(px), horizonY + TOKYO_TRACK_DY + (Math.sin(t * 22) > 0 ? 0 : 1));   /* a 1 px bob on the rail */
          train.setTexture(trainFrames[Math.sin(t * 30) > 0 ? 1 : 0]);
          if (trainX >= 1) { train.setVisible(false); const rr = rng(Math.floor(t * 1000) + 13); trainWait = 8 + rr.next() * 12; } } } },
    destroy() { container.destroy(true); },
    setTimeOfDay(nt) { const nk = buildSkyline(scene, cityIdOrRegion, nt, climate, w, h, horizonY, region); sky.setTexture(nk.sky.texture.key); far.setTexture(nk.layers[0].texture.key); mid.setTexture(nk.layers[1].texture.key); near.setTexture(nk.layers[2].texture.key); nk.destroy(); },
  };
  return sl;
}
export function scrollSkyline(s: Skyline, dx: number) { s.scroll(dx); }
/* ---------------- the travel transition: a cozy Game Boy style parallax landscape between two cities ---------------- */
export type TravelTransport = 'flight' | 'train' | 'bus' | 'ferry' | 'car' | 'campervan' | 'trek' | string;
export interface TravelScape { container: Phaser.GameObjects.Container; vehicle: Phaser.GameObjects.Container; vehicleY: number; update(dt: number): void; setProgress(p: number): void; destroy(): void; }
/** Cloud blobs on a transparent wrapping canvas. */
function clouds(ctx: Ctx, w: number, r: ReturnType<typeof rng>, n: number, tod: TimeOfDay, yMin: number, yMax: number, big = false) {
  for (let i = 0; i < n; i++) { const x = r.int(0, w), y = r.int(yMin, yMax), cw = r.int(big ? 40 : 22, big ? 90 : 46); const seed = r.int(0, 1e6);
    for (const ox of [0, -w, w]) if (x + ox + cw > -10 && x + ox - cw < w + 10) puff(ctx, x + ox, y, cw, CLOUD[tod], rng(seed)); } }   /* drawn at x and x +- w so the band wraps without a seam */
/** Pixel vehicles: 64x32 at 1x, shown at 2x, wheels (or keel, or soles) on the bottom row. Shapes are filled first and given a 1 px ink
 *  outline, then the details go on top; light from the top-left. Frame 1 is the animation alternate (wheel spokes, beacon, stride, wake). */
function wheel(ctx: Ctx, cx: number, cy: number, rad: number, frame: 0 | 1) { circle(ctx, cx, cy, rad, PAL.ink); circle(ctx, cx, cy, rad - 1, PAL.gray0); if (rad >= 3) { circle(ctx, cx, cy, rad - 2, PAL.gray1); P(ctx, cx - 1, cy - 1, PAL.gray2); } P(ctx, cx + (frame ? 1 : -1), cy + (frame ? -1 : 1), PAL.ink); P(ctx, cx, cy, PAL.gray2); }
const TRAIN_COACHES = 3, COACH_W = 29, COACH_STEP = 31;   /* three coaches behind the two-car unit: five cars */
function vehicleTexture(scene: Phaser.Scene, transport: TravelTransport, tod: TimeOfDay, frame: 0 | 1): string {
  const key = `tv3_${transport}_${tod}_${frame}`; if (scene.textures.exists(key)) return key;
  const dark = tod !== 'day', glass = dark ? PAL.night2 : PAL.night3, lit = PAL.sun3, glint = dark ? PAL.night3 : PAL.sky2; const TRAIN_OFF = transport === 'train' ? TRAIN_COACHES * COACH_STEP : 0; const W2 = 64 + TRAIN_OFF, H2 = 32;
  const win = (x: number, y: number, w2: number, h2: number, on = true) => { R(ctx0!, x, y, w2, h2, dark && on ? lit : glass); if (dark && on) R(ctx0!, x, y + h2 - 1, w2, 1, PAL.sun2); else P(ctx0!, x, y, glint); };
  let ctx0: Ctx | undefined;
  const cv = makeCanvas(W2, H2, ctx => { ctx0 = ctx;
    switch (transport) {
      case 'flight': {
        R(ctx, 8, 12, 48, 8, PAL.white); R(ctx, 56, 13, 3, 7, PAL.white); R(ctx, 59, 14, 2, 5, PAL.white); R(ctx, 61, 16, 1, 3, PAL.white); R(ctx, 4, 12, 4, 6, PAL.white); R(ctx, 2, 12, 2, 4, PAL.white);   /* fuselage, nose, tail cone */
        for (let k = 0; k < 10; k++) R(ctx, 3 + Math.round(k * 0.3), 2 + k, 5 + Math.round(k * 0.7), 1, PAL.red);   /* swept fin */
        R(ctx, 1, 10, 10, 2, PAL.gray2);   /* tailplane */
        for (let y = 18; y < 25; y++) R(ctx, 22 - (y - 18), y, 15 - (y - 18), 1, PAL.gray2);   /* wing, swept back toward the viewer */
        R(ctx, 27, 21, 10, 5, PAL.gray2);   /* engine nacelle */
        outline(ctx, W2, H2, PAL.ink);
        R(ctx, 8, 18, 48, 2, PAL.gray2); R(ctx, 56, 18, 3, 1, PAL.gray2); R(ctx, 4, 16, 4, 2, PAL.gray2);   /* belly shade */
        R(ctx, 6, 16, 52, 1, PAL.sky0); R(ctx, 8, 12, 46, 1, PAL.white); R(ctx, 9, 13, 40, 1, PAL.sky3);   /* cheat line, top light */
        for (let k = 0; k < 13; k++) { const wx = 14 + k * 3; R(ctx, wx, 14, 2, 1, dark ? lit : PAL.night2); }   /* cabin windows */
        R(ctx, 55, 14, 3, 1, PAL.night2); P(ctx, 57, 14, glint); R(ctx, 54, 15, 1, 1, PAL.night2);   /* cockpit */
        for (let k = 0; k < 10; k++) if (k % 3 === 0) P(ctx, 5 + Math.round(k * 0.3), 3 + k, PAL.sun2); R(ctx, 4, 7, 4, 1, PAL.sun2);   /* fin stripe */
        R(ctx, 22, 18, 14, 1, PAL.white); R(ctx, 18, 23, 6, 1, PAL.gray1); R(ctx, 27, 24, 10, 1, PAL.gray1); R(ctx, 36, 21, 1, 4, PAL.gray0); P(ctx, 28, 22, PAL.white);   /* wing light, flap, nacelle shade + intake */
        P(ctx, 18, 24, frame ? PAL.red : PAL.ink); if (frame) { P(ctx, 30, 11, PAL.red); P(ctx, 2, 11, PAL.white); } break; }
      case 'train': {
        /* trailing coaches first (silhouettes), then the two-car power unit shifted to the front */
        for (let c = 0; c < TRAIN_COACHES; c++) { const x0 = c * COACH_STEP + 1; R(ctx, x0, 8, COACH_W, 19, PAL.white); R(ctx, x0 + 2, 27, COACH_W - 4, 2, PAL.gray0); R(ctx, x0 + COACH_W, 18, COACH_STEP - COACH_W, 2, PAL.gray1); }   /* body, bogie skirt, coupler */
        ctx.save(); ctx.translate(TRAIN_OFF, 0);
        for (let y = 8; y < 27; y++) { const nose = y < 18 ? Math.round((18 - y) * 1.1) : 0; R(ctx, 1, y, 61 - nose, 1, PAL.white); }   /* two cars, sloped nose */
        R(ctx, 3, 27, 56, 2, PAL.gray0); R(ctx, 34, 4, 10, 1, PAL.gray1); line(ctx, 36, 4, 40, 7, PAL.gray1); line(ctx, 42, 4, 38, 7, PAL.gray1);   /* bogie skirt, pantograph */
        outline(ctx, W2, H2, PAL.ink);   /* reads the whole canvas, so the coaches get their ink line too */
        R(ctx, 1, 8, 50, 1, PAL.gray2); R(ctx, 1, 9, 50, 1, PAL.white); R(ctx, 1, 24, 61, 2, PAL.gray2);   /* roof line, lower shade */
        R(ctx, 1, 20, 61, 2, PAL.red); R(ctx, 1, 22, 61, 1, PAL.dusk1); R(ctx, 1, 12, 52, 5, PAL.night1);   /* livery stripe, window band */
        for (let k = 0; k < 9; k++) if (k !== 5) win(3 + k * 6 - (k > 5 ? 1 : 0), 13, 4, 3);
        R(ctx, 31, 9, 1, 17, PAL.ink); R(ctx, 30, 12, 1, 9, PAL.gray1);   /* coach join, door */
        for (let y = 10; y < 17; y++) { const nose = y < 18 ? Math.round((18 - y) * 1.1) : 0; R(ctx, 56 - nose, y, 4, 1, glass); } P(ctx, 55, 13, glint); P(ctx, 56, 12, glint);   /* windscreen */
        R(ctx, 59, 22, 2, 1, dark ? PAL.sun3 : PAL.sun2);   /* headlamp */
        for (const wx of [7, 14, 40, 47]) wheel(ctx, wx, 29, 2, frame);
        if (frame && dark) { P(ctx, 38, 3, PAL.neon); P(ctx, 39, 2, PAL.sky3); }
        ctx.restore();
        for (let c = 0; c < TRAIN_COACHES; c++) { const x0 = c * COACH_STEP + 1;   /* coach livery matches the power unit */
          R(ctx, x0, 8, COACH_W, 1, PAL.gray2); R(ctx, x0, 9, COACH_W, 1, PAL.white); R(ctx, x0, 24, COACH_W, 2, PAL.gray2);
          R(ctx, x0, 20, COACH_W, 2, PAL.red); R(ctx, x0, 22, COACH_W, 1, PAL.dusk1); R(ctx, x0, 12, COACH_W, 5, PAL.night1);
          for (let k = 0; k < 4; k++) win(x0 + 3 + k * 6, 13, 4, 3, !dark || (c + k) % 3 !== 0);
          R(ctx, x0 + COACH_W - 4, 12, 1, 9, PAL.gray1);   /* door */
          for (const wx of [x0 + 6, x0 + COACH_W - 7]) wheel(ctx, wx, 29, 2, frame); }
        break; }
      case 'bus': {
        R(ctx, 2, 6, 58, 21, PAL.sun2); R(ctx, 60, 8, 1, 17, PAL.sun2);   /* coach body, rounded nose */
        outline(ctx, W2, H2, PAL.ink);
        R(ctx, 2, 6, 58, 1, PAL.sun3); R(ctx, 2, 7, 1, 19, PAL.sun3); R(ctx, 2, 24, 59, 2, PAL.sun1); R(ctx, 2, 19, 59, 2, PAL.sun0); R(ctx, 2, 21, 59, 1, PAL.red);   /* lit roof edge, skirt shade, livery stripe */
        R(ctx, 4, 9, 44, 8, PAL.night1); for (let k = 0; k < 7; k++) win(5 + k * 6, 10, 5, 6, k % 3 !== 1);   /* side windows */
        R(ctx, 50, 9, 4, 14, PAL.night1); R(ctx, 51, 10, 2, 12, glass); P(ctx, 51, 10, glint);   /* door */
        R(ctx, 55, 8, 5, 10, glass); line(ctx, 55, 9, 57, 15, glint); R(ctx, 55, 7, 5, 1, PAL.ink); R(ctx, 56, 7, 3, 1, dark ? PAL.sun2 : PAL.sun3);   /* windscreen, route sign */
        R(ctx, 60, 21, 1, 2, PAL.sun3); R(ctx, 2, 21, 1, 2, PAL.red); R(ctx, 58, 25, 3, 1, PAL.gray2);   /* lamps, bumper */
        for (const wx of [13, 47]) { circle(ctx, wx, 27, 5, PAL.ink); wheel(ctx, wx, 28, 4, frame); } break; }
      case 'car': {
        R(ctx, 6, 18, 52, 9, PAL.sky1); R(ctx, 58, 20, 2, 6, PAL.sky1); R(ctx, 4, 19, 2, 7, PAL.sky1);   /* body */
        for (let y = 10; y < 18; y++) R(ctx, 16 - Math.round((y - 10) * 0.5), y, 30 + Math.round((y - 10) * 0.5) + Math.round((y - 10) * 0.9), 1, PAL.sky1);   /* cabin with raked screens */
        R(ctx, 20, 4, 18, 6, PAL.earth1); R(ctx, 18, 9, 22, 1, PAL.gray1);   /* roof rack and the suitcase */
        outline(ctx, W2, H2, PAL.ink);
        R(ctx, 20, 4, 18, 1, PAL.earth2); R(ctx, 20, 4, 1, 5, PAL.earth2); R(ctx, 37, 5, 1, 4, PAL.earth0); R(ctx, 25, 4, 2, 6, PAL.sun2); R(ctx, 32, 4, 2, 6, PAL.sun2); R(ctx, 28, 3, 3, 1, PAL.ink);   /* suitcase: lit edge, straps, handle */
        R(ctx, 16, 10, 30, 1, PAL.sky2); R(ctx, 5, 18, 53, 1, PAL.sky2); R(ctx, 4, 24, 56, 2, PAL.sky0); R(ctx, 6, 21, 50, 1, PAL.white);   /* lit roof and shoulder, rocker shade, trim */
        for (let y = 11; y < 17; y++) { const l = 17 - Math.round((y - 10) * 0.5), r2 = 45 + Math.round((y - 10) * 0.9); R(ctx, l, y, 12, 1, glass); R(ctx, l + 14, y, r2 - l - 14, 1, glass); }   /* two windows, pillar between */
        line(ctx, 34, 12, 37, 16, glint); line(ctx, 20, 12, 22, 16, glint); R(ctx, 30, 18, 1, 8, PAL.sky0); R(ctx, 33, 20, 3, 1, PAL.gray2);   /* glints, door seam, handle */
        R(ctx, 58, 20, 2, 2, PAL.sun3); R(ctx, 4, 20, 2, 2, PAL.red);
        for (const wx of [16, 47]) { circle(ctx, wx, 27, 5, PAL.ink); wheel(ctx, wx, 28, 4, frame); } break; }
      case 'campervan': {
        R(ctx, 4, 6, 54, 21, PAL.sun3); R(ctx, 58, 9, 2, 17, PAL.sun3); R(ctx, 8, 1, 40, 2, PAL.sun1); R(ctx, 10, 3, 2, 3, PAL.gray1); R(ctx, 44, 3, 2, 3, PAL.gray1);   /* body, surfboard on the rack */
        outline(ctx, W2, H2, PAL.ink);
        R(ctx, 4, 17, 56, 10, PAL.sea2); R(ctx, 4, 17, 56, 1, PAL.white); R(ctx, 4, 24, 56, 2, PAL.sea1); R(ctx, 4, 6, 54, 1, PAL.white); R(ctx, 4, 7, 1, 10, PAL.white);   /* two-tone paint, lit edges */
        for (let k = 0; k < 8; k++) { P(ctx, 52 + Math.floor(k / 2), 18 + k, PAL.white); P(ctx, 59 - Math.floor(k / 2), 18 + k, PAL.white); }   /* the V on the nose */
        R(ctx, 8, 1, 40, 1, PAL.sun2); R(ctx, 10, 2, 36, 1, PAL.white); R(ctx, 7, 3, 42, 1, PAL.gray0);   /* board stripe, rack bar */
        for (const wx of [8, 20, 32]) { R(ctx, wx, 9, 9, 6, glass); if (dark) R(ctx, wx + 1, 10, 7, 4, lit); R(ctx, wx, 9, 2, 6, PAL.pink); R(ctx, wx + 7, 9, 2, 6, PAL.pink); }   /* curtained windows */
        R(ctx, 46, 8, 1, 18, PAL.earth3); R(ctx, 49, 9, 8, 6, glass); line(ctx, 50, 10, 52, 14, glint);   /* door seam, cab window */
        R(ctx, 59, 20, 1, 2, PAL.sun3); R(ctx, 4, 20, 1, 2, PAL.red);
        for (const wx of [15, 46]) { circle(ctx, wx, 27, 5, PAL.ink); wheel(ctx, wx, 28, 4, frame); } break; }
      case 'ferry': {
        for (let y = 17; y < 28; y++) { const bow = Math.max(0, Math.round((y - 17) * 0.9)); R(ctx, 2 + Math.round(bow * 0.3), y, 60 - bow, 1, PAL.night2); }   /* hull, raked bow */
        R(ctx, 8, 11, 44, 6, PAL.white); R(ctx, 16, 6, 28, 5, PAL.white); R(ctx, 36, 3, 6, 3, PAL.white); R(ctx, 26, 0, 6, 6, PAL.sun2);   /* decks, bridge, funnel */
        outline(ctx, W2, H2, PAL.ink);
        R(ctx, 2, 17, 60, 1, PAL.white); R(ctx, 3, 18, 58, 1, PAL.night3); for (let y = 24; y < 27; y++) { const bow = Math.round((y - 17) * 0.9); R(ctx, 2 + Math.round(bow * 0.3), y, 60 - bow, 1, PAL.red); }   /* rail, lit sheer, waterline paint */
        R(ctx, 8, 15, 44, 2, PAL.gray2); R(ctx, 16, 10, 28, 1, PAL.gray2); R(ctx, 26, 0, 6, 1, PAL.ink); R(ctx, 26, 2, 6, 1, PAL.red); R(ctx, 26, 1, 1, 5, PAL.sun3);   /* deck shade, funnel bands */
        for (let k = 0; k < 10; k++) win(10 + k * 4, 12, 2, 2); for (let k = 0; k < 6; k++) win(18 + k * 4, 7, 2, 2); R(ctx, 37, 4, 4, 1, glass);   /* portholes, bridge glass */
        for (let k = 0; k < 6; k++) P(ctx, 6 + k * 8, 21, PAL.night3);   /* hull portholes */
        R(ctx, 48, 2, 1, 9, PAL.gray1); R(ctx, 49, 2, 3, 2, frame ? PAL.red : PAL.sun0);   /* mast and flag */
        for (let k = 0; k < 10; k++) { const fx = k * 3 + (frame ? 1 : 0); P(ctx, fx, 28 + (k % 2), PAL.white); if (k % 3 === 0) P(ctx, fx + 1, 30, PAL.sea3); }   /* stern wake */
        for (let k = 0; k < 4; k++) P(ctx, 58 + (k % 2), 27 + k, frame ? PAL.sea3 : PAL.white); break; }
      default: { /* trek: a pair of hiking boots on the trail, one planted and one mid-stride */
        const boot = (bx: number, lift: number) => { const by = 31 - lift; R(ctx, bx + 2, by - 18, 8, 12, PAL.earth1); R(ctx, bx + 1, by - 19, 10, 2, PAL.earth2); R(ctx, bx, by - 7, 17, 5, PAL.earth1); R(ctx, bx + 14, by - 6, 4, 3, PAL.earth1); R(ctx, bx, by - 2, 19, 3, PAL.gray0); };
        const a = frame ? 1 : 0; boot(10 + a * 22, 0); boot(32 - a * 22, 4);
        outline(ctx, W2, H2, PAL.ink);
        const det = (bx: number, lift: number) => { const by = 31 - lift; R(ctx, bx + 1, by - 19, 10, 1, PAL.earth3); R(ctx, bx + 2, by - 17, 1, 10, PAL.earth2); R(ctx, bx + 9, by - 17, 1, 10, PAL.earth0);
          for (let k = 0; k < 4; k++) R(ctx, bx + 4, by - 16 + k * 3, 4, 1, PAL.sun2); R(ctx, bx, by - 3, 19, 1, PAL.earth0); R(ctx, bx + 1, by - 7, 13, 1, PAL.earth2);
          for (let k = 0; k < 6; k++) P(ctx, bx + 1 + k * 3, by, PAL.ink); P(ctx, bx + 16, by - 5, PAL.earth3); };
        det(10 + a * 22, 0); det(32 - a * 22, 4);
        const px0 = (frame ? 32 : 10) - 6; for (let k = 0; k < 5; k++) P(ctx, px0 + k * 2 - (k % 2), 30 - (k % 3), k % 2 ? PAL.gray2 : PAL.earth3);   /* dust kicked up behind the planted boot */
        break; } } });
  scene.textures.addCanvas(key, cv); return key;
}
/** Ground tones for the travel foreground by time of day and destination climate: [top verge, base, mid band, deep band]. */
function groundTones(tod: TimeOfDay, hot: boolean, cold: boolean): number[] {
  if (tod === 'night') return [PAL.night3, PAL.night2, PAL.night1, PAL.night0];
  if (tod === 'day') return cold ? [PAL.white, PAL.grass2, PAL.grass1, PAL.grass0] : hot ? [PAL.sun3, PAL.earth3, PAL.earth2, PAL.earth1] : [PAL.grass3, PAL.grass2, PAL.grass1, PAL.grass0];
  if (tod === 'dawn') return hot ? [PAL.sun1, PAL.earth2, PAL.earth1, PAL.earth0] : [PAL.grass2, PAL.grass1, PAL.grass0, PAL.grass0];
  return hot ? [PAL.sun1, PAL.earth2, PAL.earth1, PAL.earth0] : [PAL.grass1, PAL.grass0, PAL.grass0, PAL.night1];   /* dusk: only the very bottom slips into shadow */
}
/** A foreground bush: outlined lobes, lit top-left, shade under. */
function bush(ctx: Ctx, x: number, y: number, s: number, c: number, q: ReturnType<typeof rng>) {
  const lt = lighter(c), dk = darker(c), lobes = [[-s, 0, s], [0, -Math.round(s * 0.6), s + 1], [s, 0, s]] as const;
  for (const [ox, oy, rr] of lobes) circle(ctx, x + ox, y + oy, rr + 1, PAL.ink); R(ctx, x - 2 * s - 1, y, 4 * s + 3, 2, PAL.ink);
  for (const [ox, oy, rr] of lobes) circle(ctx, x + ox, y + oy, rr, dk);
  for (const [ox, oy, rr] of lobes) circle(ctx, x + ox - 1, y + oy - 1, rr - 1, c);
  for (const [ox, oy, rr] of lobes) if (rr > 3) circle(ctx, x + ox - Math.round(rr / 3), y + oy - Math.round(rr / 2), Math.max(1, Math.round(rr / 3)), lt);
  for (let k = 0; k < s; k++) P(ctx, x - s + q.int(0, 2 * s), y - q.int(0, s), lt); }
/** A soft contact shadow on the ground: a solid core and dithered ends. */
function shadow(ctx: Ctx, x: number, y: number, hw: number, c: number) { R(ctx, x - hw + 2, y, hw * 2 - 3, 2, c); for (const e of [-1, 1]) for (let k = 0; k < 3; k++) P(ctx, x + e * (hw - 1 + k) - (e < 0 ? 0 : 1), y + (k & 1), c); }
/** A foreground rock: a dome sitting on its wide base, 1 px ink outline, lit top-left, shaded foot, a crack, a contact shadow. */
function rock(ctx: Ctx, x: number, y: number, s: number, c: number, sh: number) {
  const lt = lighter(c), dk = darker(c), hwAt = (k: number) => Math.round(s * 1.3 * Math.sqrt(Math.max(0, 1 - Math.pow(k / (s + 0.5), 2))));
  shadow(ctx, x, y + 1, hwAt(0) + 3, sh);
  for (let k = 0; k <= s; k++) { const hw = hwAt(k); R(ctx, x - hw - 1, y - k - 1, hw * 2 + 3, 1, PAL.ink); }
  for (let k = 0; k <= s; k++) { const hw = hwAt(k); R(ctx, x - hw, y - k, hw * 2 + 1, 1, k < s * 0.35 ? dk : c); if (k > s * 0.45) R(ctx, x - hw, y - k, Math.max(1, Math.round(hw * 0.8)), 1, lt); }
  P(ctx, x - Math.round(s * 0.4), y - s + 1, lighter(lt)); for (let k = 1; k < Math.round(s * 0.6); k++) P(ctx, x + Math.round(s * 0.3) + (k & 1), y - k - 1, dk);
  R(ctx, x - hwAt(0), y + 1, hwAt(0) * 2 + 1, 1, PAL.ink); }
/** A short rail fence: two rails between three posts, lit tops, a shadow strip. */
function fence(ctx: Ctx, x: number, y: number, tod: TimeOfDay, sh: number) { const day = tod !== 'night', wd = day ? PAL.earth2 : PAL.night3, wl = day ? PAL.earth3 : PAL.gray1, wk = day ? PAL.earth1 : PAL.night2;
  R(ctx, x - 1, y + 1, 30, 1, sh); for (const ry of [y - 12, y - 6]) { R(ctx, x, ry - 1, 28, 3, PAL.ink); R(ctx, x, ry, 28, 1, wd); }
  for (const px of [x + 1, x + 13, x + 25]) { R(ctx, px - 1, y - 17, 4, 18, PAL.ink); R(ctx, px, y - 16, 2, 16, wd); R(ctx, px, y - 16, 1, 16, wl); P(ctx, px + 1, y - 16, wl); R(ctx, px + 1, y - 3, 1, 3, wk); } }
/** A hedgerow along a field edge: outlined lobes, shaded body, lit top-left pixels, a dark foot. */
function hedge(ctx: Ctx, x: number, y: number, len: number, hr: number, t: { line: number; shade: number; body: number; lit: number }) {
  const lobes: [number, number, number][] = []; for (let hx = 0; hx < len; hx += 3) lobes.push([x + hx, y - hr + 1, hr + (hx % 9 === 0 ? 1 : 0)]);
  for (const [cx, cy, r] of lobes) circle(ctx, cx, cy, r + 1, t.line); for (const [cx, cy, r] of lobes) circle(ctx, cx, cy, r, t.shade);
  for (const [cx, cy, r] of lobes) circle(ctx, cx - 1, cy - 1, Math.max(1, r - 1), t.body); for (const [cx, cy, r] of lobes) { P(ctx, cx - 1, cy - r, t.lit); if (r > 2) P(ctx, cx - 2, cy - r + 1, t.lit); }
  R(ctx, x - hr - 1, y + 1, len + hr * 2, 1, t.line); }
/** The transition between two cities: banded sky with sun or moon, outlined clouds, a far layer that slides from the departure skyline to
 *  the destination's, hazed with distance, wrapping mid hills, a near band that fits the transport (road, rails, trail, sea or a cloud deck)
 *  and a fast foreground of bushes, rocks and posts, plus the vehicle. */
export function buildTravelScape(scene: Phaser.Scene, fromCityId: string, toCityId: string, transport: TravelTransport, tod: TimeOfDay, w = 360, h = 640, fromRegion?: Region, toRegion?: Region): TravelScape {
  const fromKey = resolveSkylineKey(fromCityId, fromRegion), toKey = resolveSkylineKey(toCityId, toRegion);
  const sil = SIL[tod], win = WIN[tod]; const air = transport === 'flight';
  const HY_FAR = air ? 330 : 300, HY_MID = air ? 372 : 340, HY_NEAR = 430; const LW = w * 2;
  const mk = (name: string, cw: number, ch: number, fn: (ctx: Ctx) => void) => { const k = `travel2_${fromKey}_${toKey}_${transport}_${tod}_${name}`; if (!scene.textures.exists(k)) scene.textures.addCanvas(k, makeCanvas(cw, ch, fn)); return k; };
  const toHot = ['dakhla', 'casablanca', 'lasvegas', 'joshuatree', 'lapaz', 'laventana', 'bangkok', 'chiangmai', 'miami', 'roatan', 'iguazu', 'puertosancarlos', 'carvoeiro'].includes(toKey);
  const toCold = ['iceland', 'scotland', 'kathmandu', 'patagonia', 'innsbruck', 'salzkammergut', 'minakami', 'montana', 'boulder', 'montreal', 'tabernash', 'aviemore', 'glencoe', 'achensee', 'zermatt', 'jokulsarlon', 'denver'].includes(toKey);
  const stops = [...SKY[tod]]; if (tod === 'day') stops.push(toHot ? PAL.sun3 : toCold ? PAL.white : PAL.sky3); else if (tod === 'dusk' || tod === 'dawn') stops.push(toHot ? PAL.sun1 : PAL.dusk3); else stops.push(PAL.night3);
  const horizon = stops[stops.length - 1];
  /* sky: the departure palette on top, the destination's horizon tint at the bottom, hard bands with dithered seams */
  const skyKey = mk('sky', w, h, ctx => { bandSky(ctx, w, HY_FAR + 30, stops); R(ctx, 0, HY_FAR + 30, w, h - HY_FAR - 30, GROUND[tod]);
    if (tod === 'night' || tod === 'dawn') stars(ctx, w, HY_FAR - 60, tod === 'night' ? 110 : 30, 11);
    if (tod === 'dusk' || tod === 'dawn') lowSun(ctx, w * 0.72, HY_FAR - 26, 18, tod === 'dusk' ? PAL.dusk3 : PAL.dusk2);
    if (tod === 'night') moon(ctx, w * 0.72, 110, 12, stops[1]);
    if (tod === 'day') daySun(ctx, w * 0.8, 80); });
  const cloudHiKey = mk('cloudhi', LW, h, ctx => clouds(ctx, LW, rng(seedOf(fromKey + 'c1')), 6, tod, 50, 160));
  const cloudLoKey = mk('cloudlo', LW, h, ctx => clouds(ctx, LW, rng(seedOf(toKey + 'c2')), air ? 7 : 4, tod, air ? 210 : 130, air ? 300 : 210, true));
  /* far: [departure skyline | open country | destination skyline], 3 tiles wide, slid by progress rather than wrapping; hazed at its foot */
  const farKey = mk('far', w * 3, h, ctx => { const T = 200;
    /* each piece is painted on its own canvas, then everything above a sloped envelope near its joining edges is cleared, so the
       skylines sink toward the horizon where they meet the open-country ridge instead of ending in a vertical cut */
    const piece = (ox: number, tw: number, u: (x: number) => number, fn: (c: Ctx) => void) => { const cv = makeCanvas(tw, h, fn), c2 = cv.getContext('2d')!, d = c2.getImageData(0, 0, tw, h), dd = d.data;
      const lim = (x: number) => { const d = u(x) * T; return d >= T ? -1 : HY_FAR + 2 - Math.round(d * 0.7); }   /* a 0.7 px/px flank, about as steep as the drawn ranges */, top: number[] = [];
      for (let x = 0; x < tw; x++) { let y = 0; while (y < HY_FAR && !dd[(y * tw + x) * 4 + 3]) y++; top.push(y); }
      const zone = [...top.keys()].filter(x => lim(x) >= 0 && top[x] < HY_FAR), jump = (x: number) => x <= 0 || x >= tw || Math.abs(top[x] - top[x - 1]) >= 3;
      let roofs = 0; for (let a = 0, b = 0; a < tw; a = b) { b = a + 1; while (b < tw && top[b] === top[a]) b++; if (b - a >= 4 && top[a] < HY_FAR && lim(a) >= 0 && jump(a) && jump(b)) roofs++; }
      const built = roofs > zone.length / 60;   /* towns are flat roofs between wall jumps; ranges and (dithered) dunes have neither */
      const clear = (x: number, to: number) => { for (let y = 0; y < to; y++) dd[(y * tw + x) * 4 + 3] = 0; };
      if (!built) for (const x of zone) clear(x, lim(x));   /* ranges: cut along the slope, so the ridge line simply descends */
      else for (let a = 0; a < tw;) { let b = a; while (b + 1 < tw && top[b + 1] === top[a]) b++;   /* towns: a whole roof run goes if any of it pokes above the slope, so buildings drop out rather than get sliced */
        let hit = false; for (let x = a; x <= b; x++) if (lim(x) >= 0 && top[x] < lim(x)) hit = true; if (hit) for (let x = a; x <= b; x++) clear(x, HY_FAR + 2); a = b + 1; }
      c2.putImageData(d, 0, 0); ctx.drawImage(cv, ox, 0); };
    const city = (key: string) => (c: Ctx) => (CITY[key] || CITY.boulder)(c, w, HY_FAR, 'far', sil[0], win, rng(seedOf(key + 'far')), tod);
    piece(w - T, w + 2 * T, x => Math.min(x, w + 2 * T - 1 - x) / T, c => mountains(c, w + 2 * T, HY_FAR, sil[0], rng(seedOf(fromKey + toKey + 'ridge')), toCold ? 70 : 36, 60, toCold ? (tod === 'night' ? PAL.gray1 : PAL.white) : undefined));
    piece(0, w, x => (w - 1 - x) / T, city(fromKey)); piece(w * 2, w, x => x / T, city(toKey));
    R(ctx, 0, HY_FAR, w * 3, HY_MID - HY_FAR + 4, sil[0]);
    if (tod === 'night') { /* night: the ranges sit one step darker than the sky behind them, so they read as mass rather than a loose rim */
      const d = ctx.getImageData(0, 0, w * 3, h), dd = d.data, map = new Map<number, number>([[PAL.night1, PAL.night0], [PAL.night2, PAL.night1], [PAL.night3, PAL.night2]]);
      for (let i = 0; i < dd.length; i += 4) { if (!dd[i + 3]) continue; const m = map.get((dd[i] << 16) | (dd[i + 1] << 8) | dd[i + 2]); if (m !== undefined) { dd[i] = (m >> 16) & 255; dd[i + 1] = (m >> 8) & 255; dd[i + 2] = m & 255; } }
      ctx.putImageData(d, 0, 0); }
    hazeOpaque(ctx, w * 3, HY_FAR - 22, HY_FAR + 4, horizon, tod === 'night' ? 0.3 : 0.5); });
  /* mid: rolling hills with a lit ridge, a tree line (palms when it is hot) and farmhouses, wrapping */
  const midKey = mk('mid', LW, h, ctx => { const rr = rng(seedOf(fromKey + toKey + 'mid')); const c = sil[1], lt = lighter(c), dk = darker(c); mountains(ctx, LW, HY_MID, c, rr, 26, 50);
    if (toHot) { for (let i = 0; i < 14; i++) { const x = rr.int(0, LW); R(ctx, x, HY_MID - 10, 2, 10, c); R(ctx, x - 4, HY_MID - 12, 10, 2, c); R(ctx, x - 5, HY_MID - 11, 2, 2, c); R(ctx, x + 5, HY_MID - 11, 2, 2, c); P(ctx, x - 3, HY_MID - 13, lt); P(ctx, x, HY_MID - 9, lt); } } else trees(ctx, LW, HY_MID, c, rr, 40);
    if (!air) for (let i = 0; i < 5; i++) { const x = rr.int(0, LW - 20), y = HY_MID - 12, day = tod === 'day';
      R(ctx, x, y, 12, 12, day ? PAL.earth3 : c); R(ctx, x, y, 1, 12, day ? PAL.sun3 : lt); R(ctx, x + 11, y, 1, 12, day ? PAL.earth2 : dk);   /* walls */
      for (let k = 0; k < 7; k++) R(ctx, x - 1 + k, y - 1 - k, 14 - 2 * k, 1, day ? (k === 0 ? PAL.dusk1 : PAL.red) : (k === 0 ? dk : c));   /* gable roof */
      R(ctx, x + 4, y + 4, 3, 3, tod === 'day' ? PAL.night2 : win); R(ctx, x + 8, y + 7, 2, 5, day ? PAL.earth1 : dk); }
    R(ctx, 0, HY_MID, LW, HY_NEAR - HY_MID + 4, c); hazeOpaque(ctx, LW, HY_MID - 10, HY_MID + 2, horizon, 0.25);
    /* the valley floor: field strips that widen toward the viewer, dithered seams, hedgerows along some of the edges */
    const F = tod === 'night' ? [PAL.night2, PAL.night1] : tod === 'day' ? (toHot ? [PAL.earth3, PAL.earth2] : [PAL.grass1, PAL.grass0]) : (toHot ? [PAL.earth1, PAL.earth0] : [PAL.grass0, PAL.night2]);
    if (transport === 'ferry') { water(ctx, LW, HY_MID + 2, HY_NEAR - HY_MID + 2, tod, rr); return; }
    if (air) { /* from the air the valley sinks into the top of the cloud deck: no fields, two rows of small far billows */ const t = CLOUD[tod]; R(ctx, 0, HY_MID + 26, LW, HY_NEAR - HY_MID - 22, t.shade);
      for (const [yy, cw0] of [[HY_MID + 22, 26], [HY_MID + 40, 40]] as const) for (let x = rr.int(0, 20); x < LW; x += rr.int(cw0 - 6, cw0 + 10)) { const cw = rr.int(cw0, cw0 + 16), sd = rr.int(0, 1e6), y = yy + rr.int(-2, 2); for (const ox of [0, -LW, LW]) puff(ctx, x + ox, y, cw, t, rng(sd)); }
      return; }
    let y = HY_MID + 3, k = 0; const hedges: number[] = []; R(ctx, 0, HY_MID + 2, LW, 1, darker(F[0]));
    while (y < HY_NEAR + 4) { const sh = 4 + k * 3; R(ctx, 0, y, LW, sh, F[k & 1]); for (let x = (y & 1); x < LW; x += 2) P(ctx, x, y, F[(k + 1) & 1]); if (k % 2 === 1) hedges.push(y); y += sh; k++; }
    const ht = tod === 'night' ? { line: PAL.ink, shade: PAL.night1, body: PAL.night2, lit: PAL.night3 } : tod === 'dusk' ? { line: PAL.night0, shade: PAL.night1, body: PAL.grass0, lit: PAL.grass1 } : { line: PAL.night0, shade: PAL.grass0, body: PAL.grass1, lit: PAL.grass2 };
    for (const hy2 of hedges) for (let x = rr.int(0, 40); x < LW; x += rr.int(60, 140)) { const len = rr.int(16, 60), hr = hy2 > HY_MID + 30 ? 3 : 2; for (const ox of [0, -LW]) hedge(ctx, x + ox, hy2, len, hr, ht); } });
  /* near: the band the transport runs on, wrapping */
  const G = groundTones(tod, toHot, toCold);
  const nearKey = mk('near', LW, h, ctx => { const rr = rng(seedOf(fromKey + toKey + 'near'));
    if (air) { /* a sea of cloud below the plane: the deck's billowing top edge, then rows of shaded billows all the way down */ const t = CLOUD[tod]; R(ctx, 0, HY_NEAR + 10, LW, h - HY_NEAR - 10, t.shade);
      for (let y = h + 10; y >= HY_NEAR + 16; y -= 30) for (let x = -30 + ((y / 30) & 1) * 30; x < LW + 30; x += rr.int(40, 64)) puff(ctx, x, y + rr.int(-4, 4), rr.int(60, 96), t, rng(rr.int(0, 1e6))); return; }
    if (transport === 'ferry') { const cs = tod === 'night' ? [PAL.night1, PAL.night2, PAL.night3, PAL.night0] : tod === 'day' ? [PAL.sea1, PAL.sea2, PAL.sea3, PAL.sea0] : [PAL.sea0, PAL.dusk2, PAL.sun2, PAL.night1];
      bandSky(ctx, LW, h - HY_NEAR + 6, [cs[1], cs[0], cs[0], cs[3]], HY_NEAR - 6); R(ctx, 0, HY_NEAR - 6, LW, 1, cs[2]);
      for (let i = 0; i < LW * 1.2; i++) { const y = HY_NEAR - 4 + rr.int(0, h - HY_NEAR); const d = (y - HY_NEAR) / (h - HY_NEAR); const x = rr.int(0, LW), ww = Math.round(3 + d * 10 + rr.int(0, 4)); R(ctx, x, y, ww, 1, d < 0.15 ? cs[2] : cs[1]); if (d > 0.3 && rr.chance(0.3)) R(ctx, x + 1, y - 1, Math.max(1, ww - 3), 1, cs[2]); }
      return; }
    /* land: banded ground getting deeper toward the viewer, grass/sand texture, a verge line at the top */
    R(ctx, 0, HY_NEAR, LW, h - HY_NEAR, G[1]); bandSky(ctx, LW, h - HY_NEAR - 40, [G[1], G[2], G[3]], HY_NEAR + 40);
    R(ctx, 0, HY_NEAR, LW, 1, G[0]); for (let x = 0; x < LW; x += 2) if (rr.chance(0.5)) P(ctx, x, HY_NEAR + 1, G[0]);
    for (let i = 0; i < LW * (h - HY_NEAR) / 70; i++) { const y = HY_NEAR + rr.int(3, h - HY_NEAR - 2), d = (y - HY_NEAR) / (h - HY_NEAR); const base = d < 0.3 ? G[1] : d < 0.65 ? G[2] : G[3]; const x = rr.int(0, LW);
      if (toHot) R(ctx, x, y, rr.int(3, 8), 1, darker(base)); else { const th = 1 + Math.round(d * 4); R(ctx, x, y - th, 1, th, lighter(base)); P(ctx, x + 1, y - 1, lighter(base)); } }
    if (transport === 'train') { const ty = HY_NEAR - 3;   /* ballast, sleepers, two lit rails, catenary masts */
      R(ctx, 0, ty, LW, 9, PAL.gray0); for (let i = 0; i < LW; i++) P(ctx, rr.int(0, LW), ty + rr.int(1, 8), rr.chance(0.5) ? PAL.gray1 : PAL.ink); R(ctx, 0, ty + 8, LW, 1, PAL.ink);
      for (let x = 0; x < LW; x += 8) { R(ctx, x, ty + 1, 5, 3, PAL.earth0); R(ctx, x, ty + 1, 5, 1, PAL.earth1); }
      R(ctx, 0, ty - 1, LW, 2, PAL.gray1); R(ctx, 0, ty - 1, LW, 1, PAL.white); R(ctx, 0, ty + 4, LW, 1, PAL.gray1);
      for (let x = 30; x < LW; x += 120) { R(ctx, x, ty - 64, 3, 64, PAL.gray0); R(ctx, x, ty - 64, 1, 64, PAL.gray1); R(ctx, x - 6, ty - 62, 16, 2, PAL.gray0); R(ctx, x - 6, ty - 62, 16, 1, PAL.gray1); }
      R(ctx, 0, ty - 55, LW, 1, PAL.ink); }
    else if (transport === 'trek') { for (let x = 0; x < LW; x++) { const dy = Math.round(Math.sin(x * Math.PI * 2 / LW * 4) * 3); R(ctx, x, HY_NEAR + 6 + dy, 1, 10, PAL.earth2); P(ctx, x, HY_NEAR + 6 + dy, PAL.earth3); P(ctx, x, HY_NEAR + 15 + dy, PAL.earth1); if (rr.chance(0.12)) P(ctx, x, HY_NEAR + 8 + dy + rr.int(0, 6), rr.chance(0.5) ? PAL.gray1 : PAL.earth1); } }
    else { const ry = HY_NEAR + 2;   /* asphalt with lit edge lines, a dashed centre line, a guard rail with reflectors */
      R(ctx, 0, ry, LW, 16, tod === 'day' ? PAL.gray0 : PAL.night1); for (let i = 0; i < LW / 2; i++) P(ctx, rr.int(0, LW), ry + rr.int(2, 14), tod === 'day' ? PAL.gray1 : PAL.night2);
      R(ctx, 0, ry, LW, 1, PAL.ink); R(ctx, 0, ry + 1, LW, 1, PAL.gray2); R(ctx, 0, ry + 14, LW, 1, PAL.gray2); R(ctx, 0, ry + 16, LW, 1, PAL.ink);
      for (let x = 0; x < LW; x += 24) R(ctx, x, ry + 7, 12, 2, PAL.sun2);
      R(ctx, 0, ry + 20, LW, 2, PAL.gray1); R(ctx, 0, ry + 20, LW, 1, PAL.gray2); for (let x = 6; x < LW; x += 30) { R(ctx, x, ry + 19, 2, 8, PAL.gray0); P(ctx, x, ry + 21, PAL.red); } } });
  /* fore: big bushes, rocks and posts sliding past fastest, near the bottom of the screen */
  const foreKey = mk('fore', LW, h, ctx => { const rr = rng(seedOf(fromKey + toKey + 'fore'));
    if (air) { for (let x = 0; x < LW; x += rr.int(120, 200)) puff(ctx, x, h - rr.int(30, 90), rr.int(90, 140), CLOUD[tod], rng(rr.int(0, 1e6))); return; }
    if (transport === 'ferry') { for (let x = rr.int(20, 80); x < LW - 20; x += rr.int(180, 280)) { const y = h - rr.int(60, 140); R(ctx, x - 3, y - 14, 7, 14, PAL.ink); R(ctx, x - 2, y - 13, 5, 12, PAL.red); R(ctx, x - 2, y - 9, 5, 3, PAL.white); R(ctx, x - 2, y - 13, 1, 12, PAL.sun0); R(ctx, x - 5, y, 11, 2, PAL.ink); R(ctx, x - 7, y + 3, 15, 1, tod === 'day' ? PAL.sea3 : PAL.sun2); P(ctx, x, y - 16, tod === 'day' ? PAL.white : PAL.sun3); } return; }
    const groundAt = (y: number) => { const t = (y - HY_NEAR - 40) / (h - HY_NEAR - 40) * 3; return t < 0 ? G[1] : [G[1], G[2], G[3]][Math.min(2, Math.floor(t))]; };
    const bushC = tod === 'night' ? PAL.night2 : toHot ? (tod === 'day' ? PAL.grass1 : PAL.grass0) : tod === 'dusk' ? PAL.grass0 : PAL.grass1, rockC = tod === 'night' ? PAL.night3 : tod === 'day' ? PAL.gray1 : PAL.gray0;
    for (let x = rr.int(0, 30); x < LW; x += rr.int(50, 110)) { const y = h - rr.int(10, 150), k = rr.next(), sh = darker(groundAt(y)), sz = rr.int(6, 12), sd = rr.int(0, 1e6);
      for (const ox of [0, -LW, LW]) { const xx = x + ox; if (xx < -60 || xx > LW + 60) continue;   /* drawn again one wrap over, so a prop on the seam is not cut in half */
        if (k < 0.5) { shadow(ctx, xx, y + 1, 2 * sz + 3, sh); bush(ctx, xx, y, sz, bushC, rng(sd)); }
        else if (k < 0.8) rock(ctx, xx, y, Math.min(11, sz), rockC, sh);
        else fence(ctx, xx - 14, y, tod, sh); } } });
  const container = scene.add.container(0, 0);
  const sky = scene.add.image(0, 0, skyKey).setOrigin(0);
  const cloudHi = scene.add.tileSprite(0, 0, w, h, cloudHiKey).setOrigin(0), far = scene.add.image(0, 0, farKey).setOrigin(0), cloudLo = scene.add.tileSprite(0, 0, w, h, cloudLoKey).setOrigin(0);
  const mid = scene.add.tileSprite(0, 0, w, h, midKey).setOrigin(0), near = scene.add.tileSprite(0, 0, w, h, nearKey).setOrigin(0), fore = scene.add.tileSprite(0, 0, w, h, foreKey).setOrigin(0);
  container.add([sky, cloudHi, far, cloudLo, mid, near]);
  /* the vehicle: two textures toggled for wheels / blink / stride; bottom row sits on the road, rail, trail or waterline */
  const f0 = vehicleTexture(scene, transport, tod, 0), f1 = vehicleTexture(scene, transport, tod, 1);
  const vehicleY = air ? 190 : transport === 'ferry' ? HY_NEAR + 8 : transport === 'trek' ? HY_NEAR + 12 : transport === 'train' ? HY_NEAR - 2 : HY_NEAR + 12;
  const vehicle = scene.add.container(-70, vehicleY); const spr = scene.add.image(0, 0, f0).setOrigin(0.5, 1).setScale(2); vehicle.x = -Math.max(70, spr.displayWidth / 2 + 6); vehicle.setData('halfW', spr.displayWidth / 2); vehicle.add(spr); container.add(vehicle); container.add(fore);
  let t = 0, blink = 0;
  const speeds = { cloudHi: 6, cloudLo: air ? 60 : 14, mid: air ? 18 : 40, near: air ? 110 : transport === 'trek' ? 55 : transport === 'ferry' ? 70 : 120 };
  return { container, vehicle, vehicleY,
    update(dt) { t += dt / 1000; cloudHi.tilePositionX += speeds.cloudHi * dt / 1000; cloudLo.tilePositionX += speeds.cloudLo * dt / 1000; mid.tilePositionX += speeds.mid * dt / 1000; near.tilePositionX += speeds.near * dt / 1000; fore.tilePositionX += speeds.near * 1.6 * dt / 1000;
      blink += dt; if (blink > (air ? 420 : transport === 'trek' ? 220 : 160)) { blink = 0; spr.setTexture(spr.texture.key === f0 ? f1 : f0); }
      if (!air && transport !== 'ferry' && transport !== 'trek') spr.setY(Math.sin(t * 18) > 0.6 ? -2 : 0); else if (transport === 'ferry') spr.setY(Math.sin(t * 2.4) > 0 ? 0 : 2); },
    setProgress(p) { const progress = Math.max(0, Math.min(1, p)); far.setX(-Math.round(progress * w * 2)); },
    destroy() { container.destroy(true); } };
}

export const SKYLINE_KEYS = Object.keys(CITY);
