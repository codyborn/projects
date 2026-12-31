// The moving air. Everything that shows or feels wind (glider, socks, smoke, birds, wind lines)
// asks this one model, so the signs always agree with the air at their own position.
import { clamp, smooth } from './glider.js';
import { GN } from './terrain.js';

const P = new Uint8Array(512); { let s = 1234567; const p = [...Array(256).keys()]; for (let i = 255; i > 0; i--) { s = (Math.imul(s, 1103515245) + 12345) >>> 0; const j = (s >>> 8) % (i + 1); [p[i], p[j]] = [p[j], p[i]]; } for (let i = 0; i < 512; i++) P[i] = p[i & 255]; }
const fade = t => t * t * t * (t * (t * 6 - 15) + 10), G = (h, x, y, z) => { h &= 15; const u = h < 8 ? x : y, v = h < 4 ? y : h === 12 || h === 14 ? x : z; return ((h & 1) ? -u : u) + ((h & 2) ? -v : v); };
export function noise3(x, y, z) {
  const X = Math.floor(x), Y = Math.floor(y), Z = Math.floor(z); x -= X; y -= Y; z -= Z;
  const u = fade(x), v = fade(y), w = fade(z), i = X & 255, j = Y & 255, k = Z & 255;
  const A = P[i] + j, B = P[i + 1] + j, a = P[A] + k, b = P[A + 1] + k, c = P[B] + k, d = P[B + 1] + k, L = (p, q, t) => p + (q - p) * t;
  return L(L(L(G(P[a], x, y, z), G(P[c], x - 1, y, z), u), L(G(P[b], x, y - 1, z), G(P[d], x - 1, y - 1, z), u), v),
    L(L(G(P[a + 1], x, y, z - 1), G(P[c + 1], x - 1, y, z - 1), u), L(G(P[b + 1], x, y - 1, z - 1), G(P[d + 1], x - 1, y - 1, z - 1), u), v), w);
}

// Wind by height above ground: logarithmic profile over grass and hedges, z0 = 0.1 m.
const Z0 = 0.1, LOG10 = Math.log(10 / Z0);
export const profile = h => h <= Z0 ? 0 : h < 120 ? Math.log(h / Z0) / LOG10 : Math.log(120 / Z0) / LOG10 + Math.min(h - 120, 900) * 0.0004;

export class Air {
  // w.breeze: { wind, from, top } a valley wind that fills the valley up to `top` metres, below the main wind.
  // w: { wind km/h at 10 m, from deg, gust 0..1, turb, wstar m/s, base m, shift(t) }
  constructor(terrain, w, seed = 1) {
    this.t = terrain; this.w = w; this.time = 0; this.seed = seed; this.speedScale = 1; this.turnDeg = 0;
    this.update(0); this.shelter();
    this.thermals = w.wstar > 0 ? terrain.site.sources.map(([x, z, k], i) => ({ x, z, k, y: terrain.height(x, z), period: 520 + 67 * ((i * 7 + seed) % 6), phase: ((i * 0.37 + seed * 0.19) % 1) })) : [];
  }
  update(dt) {
    this.time += dt;
    const w = this.w, c = w.change ? w.change(this.time) : null;
    this.speedScale = c?.speed ?? 1; this.turnDeg = c?.turn ?? 0; this.gust = (c?.gust ?? w.gust);
    this.U = w.wind / 3.6 * this.speedScale;
    const a = (w.from + this.turnDeg) * Math.PI / 180; this.dx = -Math.sin(a); this.dz = Math.cos(a);
    for (const th of this.thermals || []) this.life(th);
  }
  // Thermals pulse: build for a few minutes, run, fade, rest.
  life(th) {
    const p = (this.time / th.period + th.phase) % 1;
    th.on = smooth(0, 0.14, p) * (1 - smooth(0.68, 0.84, p)); th.rising = p < 0.5;
    th.top = Math.min(this.w.base, th.y + 150 + p * th.period * (this.w.rise || 2.6));
  }
  // How deep each place sits in the wind shadow of the ground upwind of it.
  shelter() {
    const n = this.sn = (GN - 1) / 4 + 1, c = this.t.cell * 4, SIZE = this.t.size; this.lee = new Float32Array(n * n); this.leeTurn = this.turnDeg;
    for (let j = 0; j < n; j++) for (let i = 0; i < n; i++) {
      const x = i * c - SIZE / 2, z = j * c - SIZE / 2; let top = -1e3;
      for (let d = 30; d < 900; d += 30) { const y = this.t.height(x - this.dx * d, z - this.dz * d) - d * 0.21 * (1 + d / 1600); if (y > top) top = y; }
      this.lee[j * n + i] = top;
    }
  }
  leeTop(x, z) {
    const n = this.sn, c = this.t.cell * 4, SIZE = this.t.size, u = clamp((x + SIZE / 2) / c, 0, n - 1.001), v = clamp((z + SIZE / 2) / c, 0, n - 1.001), i = u | 0, j = v | 0, f = u - i, g = v - j, k = j * n + i, L = this.lee;
    return (L[k] * (1 - f) + L[k + 1] * f) * (1 - g) + (L[k + n] * (1 - f) + L[k + n + 1] * f) * g;
  }
  // fine = false skips small eddies (used for the many wind-line particles).
  at(p, fine = true, out = [0, 0, 0]) {
    const [x, y, z] = p, t = this.t, ground = t.height(x, z), agl = Math.max(0, y - ground), T = this.time;
    const { U, dx, dz } = this;
    // Rough shadow behind hills: slow, sinking and turbulent.
    const lt = this.leeTop(x, z), depth = lt - ground > 4 ? clamp((lt - y) / Math.max(12, lt - ground), 0, 1) : 0;
    const rotor = smooth(0.02, 0.45, depth) * smooth(4, 40, lt - ground);
    // Flow over the hills.
    let gx = 0, gz = 0, up = 0; const e = 20;
    for (const b of t.bands) {
      const k = Math.exp(-agl / b.H);
      if (k < 0.01) continue;
      gx += (t.sample(b.d, x + e, z) - t.sample(b.d, x - e, z)) / (2 * e) * k; gz += (t.sample(b.d, x, z + e) - t.sample(b.d, x, z - e)) / (2 * e) * k;
      if (b.H < 900) up += t.sample(b.d, x, z) / (b.H * 1.5) * k;
    }
    let s = U * profile(agl + 0.01) * clamp(1 + 0.8 * up, 0.45, 1.7) * (1 - 0.85 * rotor);
    // Gusts drift with the wind, so a gust front crosses the hill.
    if (this.gust > 0) {
      const a = x * dx + z * dz - U * 1.1 * T, b = x * dz - z * dx;
      const g = noise3(a / 130, b / 220, T / 60 + this.seed) * 1.35 + noise3(a / 45, b / 90, 7 + this.seed) * 0.6;
      s *= Math.max(0.1, 1 + this.gust * g);
      const v = noise3(a / 260, b / 260, T / 90 + 20 + this.seed) * this.gust * 0.9, cs = Math.cos(v), sn = Math.sin(v);
      out[0] = s * (dx * cs - dz * sn); out[2] = s * (dz * cs + dx * sn);
    } else { out[0] = s * dx; out[2] = s * dz; }
    const lim = t.site.steep; if (lim) { const g = Math.hypot(gx, gz), q = 1 / Math.hypot(1, g / lim); gx *= q; gz *= q; } // air cuts the corner of a sheer cliff
    const free = U * Math.min(1.45, profile(Math.max(agl, 15)));
    out[1] = 0.7 * free * (dx * gx + dz * gz) * (1 - rotor) * smooth(0, 6, agl + 2) - rotor * U * 0.22 * smooth(3, 40, agl);
    let turb = this.w.turb + rotor * U * 0.42;
    // Thermals.
    if (this.thermals.length) {
      const ws = this.w.wstar, zi = this.w.base; let near = 0;
      for (const th of this.thermals) {
        if (th.on < 0.02) continue;
        const hgt = y - th.y; if (hgt < -60 || y > th.top + 80) continue;
        const zr = clamp(hgt, 5, zi) / zi, lean = hgt * (U * 1.15) / (1.2 + ws * 0.75);
        const rx = x - th.x - dx * lean, rz = z - th.z - dz * lean, r = Math.hypot(rx, rz);
        // Radius and mean strength by height: Allen, NASA 2006.
        const r2 = Math.max(30, 0.102 * Math.cbrt(zr) * (1 - 0.25 * zr) * zi) * (this.w.wide || 1); if (r > r2 * 2.4) continue;
        const mean = ws * th.k * th.on * Math.cbrt(zr) * (1 - 1.1 * zr) * smooth(th.top + 80, th.top - 60, y);
        const q = r / r2, wob = 1 + 0.25 * noise3(rx / 40, y / 60 - T / 25, rz / 40);
        out[1] += mean * (2.15 * Math.exp(-2.6 * q * q) * wob - 0.42 * Math.exp(-(((q - 1.35) / 0.35) ** 2))) * smooth(0, 25, agl + 3);
        near = Math.max(near, th.on * th.k * Math.exp(-(((q - 0.75) / 0.6) ** 2)));
        // Air is drawn in along the ground towards the base.
        const inflow = -0.55 * ws * th.k * th.on * smooth(90, 0, agl) * q * 1.6 * Math.exp(-q * q * 0.7) * smooth(0, 1, agl) / Math.max(r, 1);
        out[0] += rx * inflow; out[2] += rz * inflow;
      }
      turb += ws * (0.1 + 0.3 * near); out[1] -= ws * 0.09 * smooth(10, 150, agl) * (y < zi ? 1 : 0);
    }
    const b = this.w.breeze;
    if (b && y < b.top * 1.4) {
      const k = smooth(b.top * 1.4, b.top * 0.6, y), v = b.wind / 3.6 * profile(agl + 0.01) * (1 + this.gust * 0.8 * noise3(x / 150, z / 150 - T / 9, T / 50)) * k, a = b.from * Math.PI / 180;
      out[0] = out[0] * (1 - k) - Math.sin(a) * v; out[2] = out[2] * (1 - k) + Math.cos(a) * v; turb += b.wind / 3.6 * 0.16 * k + 0.5 * k * (1 - k) * 4; // rough where the two winds meet
    }
    if (fine && turb > 0.01) {
      const q = turb * 1.5, ax = x - dx * U * T, az = z - dz * U * T, damp = 0.35 + 0.65 * smooth(0, 60, agl), S = 34;
      const n = (o, s) => noise3(ax / s + o, y / s + T * 0.05, az / s - o);
      out[0] += q * damp * (n(3.3, S) + 0.45 * n(31.7, 12)); out[2] += q * damp * (n(11.9, S) + 0.45 * n(47.1, 12));
      out[1] += q * 1.1 * (n(23.5, S) + 0.45 * n(59.3, 12)) * smooth(0, 25, agl);
    }
    this.rotor = rotor;
    return out;
  }
  get cloudy() { return this.w.wstar > 1.2; }
}
