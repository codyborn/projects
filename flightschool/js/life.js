// Other gliders and birds. They fly the same air as the player: they rise only where it rises.
import * as THREE from 'three';
import { WingMesh, Pilot } from './wing.js';
import { clamp } from './glider.js';

const wrap = a => { while (a > Math.PI) a -= 2 * Math.PI; while (a < -Math.PI) a += 2 * Math.PI; return a; };

class Flyer {
  constructor(o) { Object.assign(this, { h: 0, bank: 0, vy: 0, turn: Math.random() < 0.5 ? 1 : -1 }, o); }
  // A thermal worth using, near enough and with room above.
  pick(air, range) {
    let best = null, s = 0; for (const th of air.thermals) { if (th.on < 0.35 || th.top < this.p[1] + 60) continue; const c = this.centre(air, th), d = Math.hypot(c[0] - this.p[0], c[1] - this.p[2]); const v = th.on * th.k / (1 + d / 500); if (d < range && v > s) { s = v; best = th; } } return best;
  }
  centre(air, th) { const l = Math.max(0, this.p[1] - th.y) * air.U * 1.15 / (1.2 + air.w.wstar * 0.75); return [th.x + air.dx * l, th.z + air.dz * l]; }
  step(dt, air, terrain) {
    const FIELD = terrain.site.field, beat = terrain.site.beat;
    const agl = this.p[1] - terrain.height(this.p[0], this.p[2]); this.wait = (this.wait || 0) - dt;
    if (this.wait < 0) { this.wait = 4; if (!this.th || this.th.on < 0.15 || this.p[1] > Math.min(this.th.top, air.w.base) - 50) this.th = this.pick(air, this.range); }
    let hd, circ = false;
    if (this.th && agl > 40) { const c = this.centre(air, this.th), dx = c[0] - this.p[0], dz = c[1] - this.p[2], d = Math.hypot(dx, dz); const to = Math.atan2(dx, -dz); if (d < this.r * 2.4) { circ = true; const tan = to - this.turn * Math.PI / 2; hd = tan + this.turn * clamp((d - this.r) / this.r, -0.7, 0.9); } else hd = to; }
    else if (this.bird && air.thermals.length) hd = this.h + 0.12 * this.turn;
    else { // Ridge beat in front of the crest, turning away from the hill.
      this.leg = this.leg || 1; if (this.p[2] > beat) this.leg = -1; if (this.p[2] < -beat) this.leg = 1;
      const tx = (terrain.site.foot ? terrain.site.foot(this.p[2]) + 40 : terrain.launch.x - 45) - (this.lane || 0), wx = -air.dx * air.U; hd = Math.atan2(tx - this.p[0] + wx * 6, -(this.leg * 130)); const e = wrap(hd - this.h); if (Math.abs(e) > 1.7) hd = Math.abs(wrap(this.h + Math.PI / 2)) < 0.6 ? (this.leg > 0 ? Math.PI : 0) : -Math.PI / 2;
      if (this.p[1] < terrain.site.low) { hd = Math.atan2(FIELD.x - this.p[0], -(FIELD.z - this.p[2])); if (Math.hypot(FIELD.x - this.p[0], FIELD.z - this.p[2]) < 170) hd = this.h + 0.5; }
    }
    const e = wrap(hd - this.h), max = this.bird ? 0.75 : 0.5; const ff = circ ? this.turn * Math.atan(this.v * this.v / (9.81 * this.r)) * 0.9 : 0; this.bank += (clamp(e * 1.5 + ff, -max, max) - this.bank) * Math.min(1, dt * (this.bird ? 3 : 1.4));
    const w = air.at(this.p), v = this.v; this.h += 9.81 * Math.tan(this.bank) / v * dt;
    this.vel = [Math.sin(this.h) * v + w[0], w[1] - this.sink / Math.cos(this.bank), -Math.cos(this.h) * v + w[2]];
    if (this.bird && agl < 55) { this.flap = 1; this.vel[1] = 1.4; } else this.flap = Math.max(0, (this.flap || 0) - dt * 0.6);
    this.vy += (this.vel[1] - this.vy) * dt; for (let i = 0; i < 3; i++) this.p[i] += this.vel[i] * dt; this.circ = circ;
    if (!this.bird && agl < 3) this.done = true;
  }
}

function birdMesh() {
  const g = new THREE.Group(), m = new THREE.MeshLambertMaterial({ color: 0x3b2c20, side: THREE.DoubleSide }), tri = (p, i) => { const b = new THREE.BufferGeometry(); b.setAttribute('position', new THREE.Float32BufferAttribute(p, 3)); b.setIndex(i); b.computeVertexNormals(); return new THREE.Mesh(b, m); };
  const body = new THREE.Mesh(new THREE.SphereGeometry(0.1, 8, 6), m); body.scale.set(0.9, 0.8, 3); g.add(body, tri([-0.05, 0, 0.22, 0.05, 0, 0.22, 0.17, 0, 0.55, -0.17, 0, 0.55], [0, 2, 1, 0, 3, 2]));
  const w = s => { const a = new THREE.Group(); a.add(tri([0, 0, -0.2, 0, 0, 0.2, s * 0.55, 0.04, -0.24, s * 0.55, 0.04, 0.2, s * 0.98, 0.1, -0.16, s * 0.95, 0.09, 0.1, s * 1.12, 0.14, -0.02], [0, 1, 2, 2, 1, 3, 2, 3, 4, 4, 3, 5, 4, 5, 6])); g.add(a); return a; };
  g.userData = { l: w(-1), r: w(1) }; g.scale.setScalar(1.35); return g;
}
const PAINT = [[0x2d7dd2, 0xf5f5f0, 0x163a63, 0x5b9fe0], [0xf2b705, 0x20232a, 0xf7f3e3, 0xf7cf4a], [0x4fa66a, 0xf5f5f0, 0x1f4a31, 0x7cc492], [0xc8328c, 0xf5e9f0, 0x4d1238, 0xe077b5], [0xf07818, 0x20232a, 0xfff2df, 0xf9a158], [0x7a5bc9, 0xf1ecff, 0x2b1c59, 0xa68ee3]];

export class Life {
  constructor(scene, terrain) { this.scene = scene; this.t = terrain; this.g = new THREE.Group(); scene.add(this.g); this.gliders = []; this.birds = []; }
  reset(air, nGliders, nBirds) {
    this.g.clear(); this.gliders = []; this.birds = []; const L = this.t.launch;
    for (let i = 0; i < nGliders; i++) {
      const w = new WingMesh(PAINT[i % PAINT.length]), p = new Pilot([0x733, 0x357, 0x363636][i % 3]); w.set({ bl: 0.12, br: 0.12 }); p.pose({ bl: 0.12, br: 0.12, wing: w }); const m = new THREE.Group(); m.add(w.group, p.group); m.traverse(o => { o.castShadow = false; }); w.canopy.frustumCulled = true; w.geo.computeBoundingSphere(); this.g.add(m);
      const F = this.t.site.foot, B = this.t.site.beat - 50, z = -B + 2 * B * (i + 0.5) / Math.max(1, nGliders); this.gliders.push({ m, f: new Flyer({ p: [(F ? F(z) + 45 : L.x - 70) - i * 9, this.t.height(L.x - (F ? 0 : 70), 0) + (F ? 25 : 70) + (i * 37) % (F ? 50 : 90), z], v: 10.1, sink: 1.15, r: 27, range: 900, lane: (i % 3) * 18, leg: i % 2 ? 1 : -1, h: i % 2 ? Math.PI : 0 }) });
    }
    for (let i = 0; i < nBirds; i++) {
      const m = birdMesh(); this.g.add(m); const flock = Math.floor(i / 3), th = air.thermals.length ? air.thermals[flock * 2 % air.thermals.length] : null, z = th ? th.z : -160 + flock * 260, x = th ? th.x : this.t.site.foot ? this.t.site.foot(z) + 45 : L.x - 60;
      this.birds.push({ m, f: new Flyer({ bird: 1, p: [x + i % 3 * 14, this.t.height(x, z) + (this.t.site.foot ? 45 : 120) + 34 * (i % 3), z + i % 3 * 9], v: 8.6, sink: 0.75, r: 13 + i % 3 * 4, range: 1300, turn: flock % 2 ? 1 : -1 }) });
    }
  }
  update(dt, air, time, place = true) {
    for (const { m, f } of [...this.gliders, ...this.birds]) {
      if (!f.done) f.step(dt, air, this.t); else m.visible = false;
      if (!place) continue;
      m.position.set(...f.p); m.rotation.set(0, -f.h, -f.bank, 'YXZ');
      if (f.bird) { const a = 0.12 + f.flap * 0.6 * Math.sin(time * 11 + m.id) + 0.04 * Math.sin(time * 1.7 + m.id); m.userData.r.rotation.z = a; m.userData.l.rotation.z = -a; }
    }
  }
  nearest(p) { let d = 1e9; for (const { f } of this.gliders) if (!f.done) d = Math.min(d, Math.hypot(f.p[0] - p[0], f.p[1] - p[1], f.p[2] - p[2])); return d; }
}
