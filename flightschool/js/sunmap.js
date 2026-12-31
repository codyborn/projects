// Long shadows. For the sun of the current level this works out which ground lies in the shadow of a hill,
// and draws the shadow of every tree, into one picture that the ground and the trees read.
// Red: 255 = the sun reaches it past the hills. Green: 0 = tree shadow. Blue: open ridge bright, hollow dark.
import * as THREE from 'three';
import { clamp, smooth } from './glider.js';
import { GN } from './land.js';
import { LIGHT } from './style.js';

const N = 2048, K = 257;
export class SunMap {
  // far: { h, m, st, R } is the coarse grid of the distant mountains, and mesh is what it is drawn with.
  constructor(t, trees, far) {
    this.t = t; this.trees = trees; this.far = far; this.key = '';
    this.c = document.createElement('canvas'); this.c.width = this.c.height = N; this.small = document.createElement('canvas'); this.small.width = this.small.height = K;
    this.tex = new THREE.CanvasTexture(this.c); this.tex.flipY = false; this.tex.anisotropy = 4;
    const hs = [t.h, far.h]; this.max = 0; for (const a of hs) for (const v of a) if (v > this.max) this.max = v;
    const [a, b, c] = t.bands, S = t.size, C = S / (K - 1); this.open = new Uint8Array(K * K);
    for (let j = 0; j < K; j++) for (let i = 0; i < K; i++) { const x = i * C - S / 2, z = j * C - S / 2; this.open[j * K + i] = clamp(0.72 + t.sample(a.d, x, z) / 26 + t.sample(b.d, x, z) / 95 + t.sample(c.d, x, z) / 420, 0.25, 1) * 255; }
  }
  height(x, z) {
    const { t, far: f } = this, half = t.size / 2; if (Math.abs(x) < half && Math.abs(z) < half) return t.h[Math.round((z + half) / t.cell) * GN + Math.round((x + half) / t.cell)];
    const u = (x + f.R) / f.st, v = (z + f.R) / f.st, i = u | 0, j = v | 0; if (u < 0 || v < 0 || i >= f.m - 1 || j >= f.m - 1) return -1e4;
    const p = u - i, q = v - j, k = j * f.m + i; return (f.h[k] * (1 - p) + f.h[k + 1] * p) * (1 - q) + (f.h[k + f.m] * (1 - p) + f.h[k + f.m + 1] * p) * q;
  }
  // 0 = in the shadow of a hill, 1 = in the sun. The edge is softer the further away the hill is.
  sunlit(x, h, z, dx, dz, tan, d) { let s = 1; for (; d < 12000; d *= 1.13) { const y = h + d * tan; if (y > this.max) break; const g = (y - this.height(x + dx * d, z + dz * d)) / (d * 0.035 + 5); if (g < s) { s = g; if (s < -1) return 0; } } return smooth(-1, 1, s); }
  bake(dir) {
    const key = [dir.x, dir.y, dir.z].map(v => v.toFixed(3)).join(); if (key === this.key) return; this.key = key;
    const { t, far: f } = this, S = t.size, C = S / (K - 1), flat = Math.hypot(dir.x, dir.z) || 1e-3, dx = dir.x / flat, dz = dir.z / flat, tan = Math.max(0.12, dir.y / flat);
    const sg = this.small.getContext('2d'), im = sg.createImageData(K, K), g = this.c.getContext('2d');
    for (let j = 0; j < K; j++) for (let i = 0; i < K; i++) { const x = i * C - S / 2, z = j * C - S / 2, k = (j * K + i) * 4; im.data[k] = 255 * this.sunlit(x, t.height(x, z) + 1, z, dx, dz, tan, C); im.data[k + 1] = 255; im.data[k + 2] = this.open[j * K + i]; im.data[k + 3] = 255; }
    sg.putImageData(im, 0, 0); g.globalCompositeOperation = 'source-over'; const M = S / N, o = C / M / 2; g.imageSmoothingEnabled = true; g.imageSmoothingQuality = 'high'; g.drawImage(this.small, -o, -o, N + o * 2, N + o * 2);
    // Each tree throws a long shape away from the sun, longer when the ground falls away.
    g.globalCompositeOperation = 'multiply'; g.fillStyle = '#ff30ff'; g.beginPath(); let n = 0; const X = v => (v + S / 2) / M, turn = Math.atan2(-dz, -dx);
    for (const q of this.trees.grid.values()) {
      const fall = (q.y - t.height(q.x - dx * 20, q.z - dz * 20)) / 20, L = Math.min(q.h / Math.max(0.16, tan - fall), q.h * 4.5), x = X(q.x), z = X(q.z), r = q.r / M;
      if (q.leaf) { const a = L * 0.32 / M, e = Math.max(r, L * 0.36 / M), cx = x - dx * (a + r * 0.4), cz = z - dz * (a + r * 0.4); g.moveTo(cx + Math.cos(turn) * e, cz + Math.sin(turn) * e); g.ellipse(cx, cz, e, r, turn, 0, 6.2832); }
      else { const l = L / M, px = -dz * r, pz = dx * r; g.moveTo(x + px, z + pz); g.lineTo(x - dx * l, z - dz * l); g.lineTo(x - px, z - pz); g.lineTo(x + dx * r * 0.8, z + dz * r * 0.8); g.closePath(); }
      if (++n % 400 === 0) { g.fill(); g.beginPath(); }
    }
    g.fill(); this.tex.needsUpdate = true;
    const lit = f.geo.attributes.lit; for (let j = 0, k = 0; j < f.m; j++) for (let i = 0; i < f.m; i++, k++) lit.array[k] = this.sunlit(i * f.st - f.R, f.h[k] + 4, j * f.st - f.R, dx, dz, tan, f.st); lit.needsUpdate = true;
  }
  use(k) { LIGHT.uBake.value = this.tex; LIGHT.uBakeK.value.set(this.t.size, k); }
}
