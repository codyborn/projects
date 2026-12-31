// A small neural network runner in plain JavaScript. No library and no network, so pictures never leave this page.
const before = (n, out, k, st) => Math.max(0, (out - 1) * st + k - n) >> 1;   // padding on the near side

// steps and weights come from face-model.js or mouth-model.js; size is the side of the square input picture.
export function network(steps, weights, size) {
  const W = (() => {   // half floats to floats
    const s = atob(weights), out = new Float32Array(s.length / 2);
    for (let i = 0; i < out.length; i++) { const h = s.charCodeAt(2 * i) | s.charCodeAt(2 * i + 1) << 8, e = h >> 10 & 31, m = h & 1023; out[i] = (h >> 15 ? -1 : 1) * (e ? 2 ** (e - 15) * (1 + m / 1024) : 2 ** -14 * m / 1024); }
    return out;
  })();
  const T = { 0: { d: new Float32Array(size * size * 3), s: [size, size, 3] } };
  const make = (id, s) => T[id] ??= { d: new Float32Array(s[0] * s[1] * s[2]), s };
  const RUN = {
    conv([, a, o, k, st, s, w, b]) {
      const A = T[a], O = make(o, s), x = A.d, y = O.d, [H, V, C] = A.s, [h, v, c] = s, p = before(H, h, k, st), q = before(V, v, k, st), L = k * k * C;
      // Collect the patch under the kernel, then take four outputs at a time: about twice as fast as one by one.
      const P = k === 1 ? x : new Float32Array(L);
      for (let i = 0, n = 0; i < h; i++) for (let j = 0; j < v; j++) {
        let at = (i * V + j) * C;
        if (k > 1) { at = 0; for (let r = 0, m = 0; r < k; r++) for (let t = 0; t < k; t++) { const yy = i * st + r - p, xx = j * st + t - q, ok = yy >= 0 && yy < H && xx >= 0 && xx < V, from = (yy * V + xx) * C; for (let z = 0; z < C; z++) P[m++] = ok ? x[from + z] : 0; } }
        let f = 0;
        for (; f + 3 < c; f += 4) { let g0 = w + f * L, g1 = g0 + L, g2 = g1 + L, g3 = g2 + L, a0 = W[b + f], a1 = W[b + f + 1], a2 = W[b + f + 2], a3 = W[b + f + 3]; for (let z = 0; z < L; z++) { const u = P[at + z]; a0 += u * W[g0 + z]; a1 += u * W[g1 + z]; a2 += u * W[g2 + z]; a3 += u * W[g3 + z]; } y[n++] = a0; y[n++] = a1; y[n++] = a2; y[n++] = a3; }
        for (; f < c; f++) { let sum = W[b + f]; const g = w + f * L; for (let z = 0; z < L; z++) sum += P[at + z] * W[g + z]; y[n++] = sum; }
      }
    },
    deep([, a, o, k, st, s, w, b]) {
      const A = T[a], O = make(o, s), x = A.d, y = O.d, [H, V] = A.s, [h, v, c] = s, p = before(H, h, k, st), q = before(V, v, k, st);
      for (let i = 0; i < h; i++) for (let j = 0; j < v; j++) {
        const n = (i * v + j) * c; for (let z = 0; z < c; z++) y[n + z] = W[b + z];
        for (let r = 0; r < k; r++) { const yy = i * st + r - p; if (yy < 0 || yy >= H) continue; for (let t = 0; t < k; t++) { const xx = j * st + t - q; if (xx < 0 || xx >= V) continue; const at = (yy * V + xx) * c, g = w + (r * k + t) * c; for (let z = 0; z < c; z++) y[n + z] += x[at + z] * W[g + z]; } }
      }
    },
    pool([, a, o, s]) { const { d: x, s: [, V, C] } = T[a], y = make(o, s).d; for (let i = 0, n = 0; i < s[0]; i++) for (let j = 0; j < s[1]; j++) for (let z = 0; z < C; z++) { const at = (2 * i * V + 2 * j) * C + z, dn = at + V * C; y[n++] = Math.max(x[at], x[at + C], x[dn], x[dn + C]); } },
    pad([, a, o, s]) { const { d: x, s: [, , C] } = T[a], y = make(o, s).d, c = s[2]; for (let i = 0, m = s[0] * s[1]; i < m; i++) for (let z = 0; z < C; z++) y[i * c + z] = x[i * C + z]; },
    add([, a, b, o]) { const x = T[a].d, y = T[b].d, z = make(o, T[a].s).d; for (let i = 0; i < z.length; i++) z[i] = x[i] + y[i]; },
    prelu([, a, o, w]) { const A = T[a], x = A.d, y = make(o, A.s).d, c = A.s[2]; for (let i = 0; i < y.length; i++) y[i] = x[i] > 0 ? x[i] : x[i] * W[w + i % c]; },
    relu([, a, o]) { const x = T[a].d, y = make(o, T[a].s).d; for (let i = 0; i < y.length; i++) y[i] = x[i] > 0 ? x[i] : 0; }
  };
  // Fills the input from rgba bytes, mapped to low..high, runs every step and returns the layers by number.
  return (rgba, low, high) => { const d = T[0].d, k = (high - low) / 255; for (let i = 0, j = 0; i < rgba.length; i += 4) { d[j++] = rgba[i] * k + low; d[j++] = rgba[i + 1] * k + low; d[j++] = rgba[i + 2] * k + low; } for (const op of steps) RUN[op[0]](op); return T; };
}
