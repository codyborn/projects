// Terrain on a height grid. The shapes come from sites.js.
import { clamp } from './glider.js';
import { GN, HILL } from './land.js';
import { SITES } from './sites.js';
export * from './land.js';

export class Terrain {
  constructor(id = 'valley') {
    const o = this.site = SITES[id], n = GN; this.id = id; this.size = o.size; this.cell = o.size / (GN - 1); this.asl = o.asl; this.sea = !!o.sea;
    const { size: S, cell: C } = this; this.h = new Float32Array(n * n);
    for (let j = 0; j < n; j++) for (let i = 0; i < n; i++) this.h[j * n + i] = o.raw(i * C - S / 2, j * C - S / 2);
    // Terrain split by scale: narrow bumps push air up near the ground, broad hills push it up high.
    const surface = this.sea ? this.h.map(v => Math.max(0, v)) : this.h;
    const sig = [28, 80, 230], lv = sig.map(s => this.blur(surface, s / C));
    const mean = this.blur(surface, 640 / C);
    this.bands = [
      { d: lv[0].map((v, i) => v - lv[1][i]), H: 55 },
      { d: lv[1].map((v, i) => v - lv[2][i]), H: 150 },
      { d: lv[2].map((v, i) => v - mean[i]), H: 400 },
      { d: mean, H: 900 }];
    // Launch: walk down the west face from the crest to the first good slope.
    let x = o.launchFrom; while (x > o.launchFrom - 1500 && this.slopeX(x, 0) < o.slope) x -= 5;
    this.launch = { x: x + 8, z: 0 };
    if (o.hill) { let hx = HILL.x; while (hx > HILL.x - 160 && this.slopeX(hx, HILL.z) < 0.27) hx -= 2; this.hillLaunch = { x: hx + 6, z: HILL.z }; }
  }
  wet(x, z) { return this.site.wet(x, z, this); }
  slopeX(x, z) { return (this.height(x + 12, z) - this.height(x - 12, z)) / 24; }
  blur(src, r) {
    // Three box passes stand in for a Gaussian.
    const n = GN, w = Math.max(1, Math.round(r * 1.0)); let a = Float32Array.from(src), b = new Float32Array(n * n);
    for (let p = 0; p < 3; p++) for (const [si, sj] of [[1, n], [n, 1]]) {
      for (let j = 0; j < n; j++) {
        let s = 0; const o = j * sj, at = i => a[o + clamp(i, 0, n - 1) * si];
        for (let i = -w; i <= w; i++) s += at(i);
        for (let i = 0; i < n; i++) { b[o + i * si] = s / (2 * w + 1); s += at(i + w + 1) - at(i - w); }
      }
      [a, b] = [b, a];
    }
    return a;
  }
  sample(arr, x, z) {
    const u = clamp((x + this.size / 2) / this.cell, 0, GN - 1.001), v = clamp((z + this.size / 2) / this.cell, 0, GN - 1.001);
    const i = u | 0, j = v | 0, f = u - i, g = v - j, k = j * GN + i;
    // Same diagonal split as the drawn triangles, so feet and ground agree.
    const a = arr[k], b = arr[k + 1], c = arr[k + GN], d = arr[k + GN + 1];
    return f + g <= 1 ? a + (b - a) * f + (c - a) * g : d + (c - d) * (1 - f) + (b - d) * (1 - g);
  }
  bed(x, z) { return this.sample(this.h, x, z); }   // ground, or sea bed
  height(x, z) { const h = this.sample(this.h, x, z); return this.sea && h < 0 ? 0 : h; }
  normal(x, z) {
    const e = 9, a = (this.height(x - e, z) - this.height(x + e, z)) / (2 * e), b = (this.height(x, z - e) - this.height(x, z + e)) / (2 * e);
    const l = Math.hypot(a, 1, b); return [a / l, 1 / l, b / l];
  }
}
