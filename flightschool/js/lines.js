// Wind lines: short ribbons carried by the same air the glider flies in.
// Warm colour = rising air, blue = sinking air, white = level.
import * as THREE from 'three';
import { clamp } from './glider.js';

const N = 420, H = 13;
export class WindLines {
  constructor(scene) {
    this.p = []; const g = this.g = new THREE.BufferGeometry(), v = N * H * 2, ix = [];
    this.pos = new Float32Array(v * 3); this.col = new Float32Array(v * 4);
    for (let n = 0; n < N; n++) for (let i = 0; i < H - 1; i++) { const a = (n * H + i) * 2; ix.push(a, a + 1, a + 2, a + 2, a + 1, a + 3); }
    g.setAttribute('position', new THREE.BufferAttribute(this.pos, 3)); g.setAttribute('color', new THREE.BufferAttribute(this.col, 4)); g.setIndex(ix);
    this.m = new THREE.Mesh(g, new THREE.MeshBasicMaterial({ vertexColors: true, transparent: true, depthWrite: false, side: THREE.DoubleSide, fog: false })); this.m.frustumCulled = false; this.m.renderOrder = 5; scene.add(this.m);
    for (let n = 0; n < N; n++) this.p.push({ age: 99, life: 0, h: [] }); this.level = 0;
  }
  // mode: 'full' | 'low' | 'off'
  update(dt, air, t, c, cam, mode) {
    const on = mode !== 'off'; this.level = clamp(this.level + (on ? dt : -dt) * 1.4, 0, 1); this.m.visible = this.level > 0.01; if (!this.m.visible) return;
    const ground = t.height(c[0], c[2]), agl = c[1] - ground, P = this.pos, C = this.col; let k = 0;
    for (const o of this.p) {
      if (o.age > o.life && on) {
        const near = Math.random() < 0.45, R = near ? 45 : 170, a = Math.random() * 6.283, r = R * Math.sqrt(Math.random()), x = c[0] + Math.cos(a) * r - air.dx * 20, z = c[2] + Math.sin(a) * r - air.dz * 20, g = t.height(x, z);
        let y = agl < 30 || Math.random() < 0.3 || mode === 'low' ? g + 0.8 + Math.random() ** 1.7 * 55 : c[1] + (Math.random() - 0.5) * (near ? 40 : 110); y = Math.max(y, g + 0.8);
        o.x = [x, y, z]; o.h = []; o.age = 0; o.life = 3 + Math.random() * 3.5; o.acc = 1; o.skip = mode === 'low' && y - g > 60;
      }
      o.age += dt;
      if (o.x && o.age <= o.life) { const w = air.at(o.x); for (let i = 0; i < 3; i++) o.x[i] += w[i] * dt; const g = t.height(o.x[0], o.x[2]) + 0.4; if (o.x[1] < g) o.x[1] = g; o.w = w[1]; o.acc += dt; if (o.acc > 0.13) { o.acc = 0; o.h.unshift([...o.x]); if (o.h.length > H) o.h.pop(); } }
      const up = clamp((o.w || 0) / 1.6, -1, 1), cr = up > 0 ? 1 : 1 + up * 0.75, cg = up > 0 ? 1 - up * 0.42 : 1 + up * 0.35, cb = up > 0 ? 1 - up * 0.88 : 1;
      const f = o.skip || !o.x || o.age > o.life ? 0 : Math.min(1, o.age * 2.5, (o.life - o.age) * 1.6) * this.level;
      for (let i = 0; i < H; i++) {
        const q = i === 0 ? o.x || ZERO : o.h[Math.min(i - 1, o.h.length - 1)] || o.x || ZERO, n = o.h[Math.min(i, o.h.length - 1)] || q;
        let dx = q[0] - n[0], dy = q[1] - n[1], dz = q[2] - n[2]; if (dx * dx + dy * dy + dz * dz < 1e-8) { dx = air.dx; dz = air.dz; }
        const ex = q[0] - cam.x, ey = q[1] - cam.y, ez = q[2] - cam.z, d = Math.hypot(ex, ey, ez); let a = dy * ez - dz * ey, b = dz * ex - dx * ez, e = dx * ey - dy * ex; const l = Math.hypot(a, b, e) || 1, s = Math.max(0.018, d * 0.0013) * (1 - i / H * 0.75) / l; a *= s; b *= s; e *= s;
        P[k * 3] = q[0] + a; P[k * 3 + 1] = q[1] + b; P[k * 3 + 2] = q[2] + e; P[k * 3 + 3] = q[0] - a; P[k * 3 + 4] = q[1] - b; P[k * 3 + 5] = q[2] - e;
        const al = f * 0.85 * (1 - i / (H - 1)) * clamp((d - 3) / 6, 0, 1); for (let j = 0; j < 2; j++) { C[(k + j) * 4] = cr; C[(k + j) * 4 + 1] = cg; C[(k + j) * 4 + 2] = cb; C[(k + j) * 4 + 3] = al; } k += 2;
      }
    }
    this.g.attributes.position.needsUpdate = this.g.attributes.color.needsUpdate = true;
  }
  clear() { for (const o of this.p) { o.age = 99; o.x = null; o.h = []; } }
}
const ZERO = [0, 0, 0];
