// Lessons shown in the 3D game: a pilot placed in the real world of the game, with close-ups, labels that point at
// things, arrows, paths, and a replay of what goes wrong. What each lesson shows is in scenes.js.
import { U } from './units.js';
import * as THREE from 'three';
import { WingMesh, Pilot } from './wing.js';
import { attitude, clamp, smooth, WINGS } from './glider.js';
import { puffTexture } from './scene.js';
import { LIGHT } from './style.js';
import { SCENES, PLACES } from './scenes.js';

const $ = id => document.getElementById(id), V = (...a) => new THREE.Vector3(...a), HIP = 0.9;
const COL = { blue: 0x2f8be6, red: 0xe23a1e, green: 0x2fa84f, yellow: 0xffd200, white: 0xffffff, orange: 0xff8a1f, ink: 0x17191c };
const PAINT = { school: undefined, sport: [0x27b5b0, 0xffc93c, 0x0f4c63, 0xd8f5ee, 0x15202a, 0x1b6fae], mini: [0xff4b3a, 0xfff2df, 0x5a1030, 0xff8a5c, 0x2a1512, 0xe0308a], blue: [0x2d7dd2, 0xf5f5f0, 0x163a63, 0x5b9fe0], yellow: [0xf2b705, 0x20232a, 0xf7f3e3, 0xf7cf4a] };

// The parts a pilot checks, fitted to the pilot model. Each can be closed or open, and can pulse to draw the eye.
class Kit {
  constructor(p) {
    this.p = p; this.m = {}; const M = (k, c, metal = 0) => this.m[k] = new THREE.MeshStandardMaterial({ color: c, roughness: metal ? 0.3 : 0.7, metalness: metal, emissive: 0xffb000, emissiveIntensity: 0 });
    const legs = M('legs', 0xf39a1d), chest = M('chest', 0xf39a1d), biner = M('biner', 0xc9d2d8, 0.6), res = M('reserve', 0xe0281a), hel = M('helmet', 0xf4f1e8), dark = M('dark', 0x22262c), buck = M('buckle', 0xe9edf0, 0.5), bar = M('bar', 0x9aa4ab, 0.5);
    const add = (parent, geo, m, x, y, z, rx = 0, ry = 0, rz = 0) => { const o = new THREE.Mesh(geo, m); o.position.set(x, y, z); o.rotation.set(rx, ry, rz); o.castShadow = true; parent.add(o); return o; }, box = (a, b, c) => new THREE.BoxGeometry(a, b, c), B = p.body;
    this.on = { legs: [], chest: [], helmet: [], reserve: [], biner: [] }; this.off = { legs: [], chest: [], helmet: [], reserve: [], biner: [] };
    p.legs.forEach((l, i) => { const s = i ? 1 : -1;
      this.on.legs.push(add(l.hip, new THREE.TorusGeometry(0.093, 0.016, 6, 20).scale(1, 1, 1.9), legs, 0, -0.1, 0, Math.PI / 2 + 0.25), add(l.hip, box(0.062, 0.05, 0.03), buck, s * 0.02, -0.12, -0.1));
      const d = this.dl = this.dl || []; for (const k of [0, 1]) { const g = new THREE.Group(); g.position.set(s * (0.13 + 0.05 * k), 0.02 - 0.02 * k, k ? 0.1 : -0.13); add(g, box(0.035, 0.24, 0.01), legs, 0, -0.12, 0); add(g, box(0.055, 0.045, 0.025), buck, 0, -0.25, 0); B.add(g); d.push(g); this.off.legs.push(g); } });
    for (const s of [-1, 1]) {
      add(B, box(0.05, 0.42, 0.016), dark, s * 0.115, 0.34, -0.158, -0.08, 0, s * 0.06); add(B, box(0.05, 0.02, 0.24), dark, s * 0.125, 0.545, -0.04, 0.15);
      this.on.biner.push(add(B, new THREE.TorusGeometry(0.036, 0.009, 6, 14).scale(0.72, 1.25, 1), biner, s * 0.2, 0.14, -0.13, 0, s * 0.5));
      const g = new THREE.Group(); g.position.set(s * 0.12, 0.4, -0.18); add(g, box(0.04, 0.17, 0.01), chest, 0, -0.08, 0); add(g, box(0.05, 0.045, 0.025), buck, 0, -0.18, 0); g.rotation.z = s * 0.18; B.add(g); this.off.chest.push(g);
    }
    add(B, box(0.012, 0.07, 0.02), biner, 0.226, 0.14, -0.13); this.gate = add(B, box(0.014, 0.075, 0.016), M('gate', 0xe0281a), 0.262, 0.16, -0.14, 0, 0, -0.85); this.off.biner.push(this.gate); this.off.biner.push(add(B, new THREE.TorusGeometry(0.036, 0.009, 6, 14, 5).scale(0.72, 1.25, 1), biner, 0.2, 0.14, -0.13, 0, 0.5), add(B, new THREE.TorusGeometry(0.036, 0.009, 6, 14).scale(0.72, 1.25, 1), biner, -0.2, 0.14, -0.13, 0, -0.5));
    this.on.chest.push(add(B, box(0.27, 0.042, 0.014), chest, 0, 0.36, -0.186), add(B, box(0.07, 0.06, 0.028), buck, 0, 0.36, -0.192));
    add(B, box(0.1, 0.2, 0.26), dark, 0.255, 0.02, 0.1); this.res = new THREE.Group(); this.res.position.set(0.312, 0.05, 0.06); B.add(this.res); add(this.res, new THREE.TorusGeometry(0.05, 0.013, 6, 14).scale(1, 0.8, 1), res, 0, 0, 0, 0, Math.PI / 2); add(this.res, box(0.012, 0.035, 0.11), res, -0.005, 0.05, 0.02); this.on.reserve.push(add(B, new THREE.CylinderGeometry(0.006, 0.006, 0.09, 6), M('pin', 0xffd200), 0.31, 0.12, 0.12, Math.PI / 2));
    for (const [r, l] of [[0, 1]]) add(B, new THREE.CylinderGeometry(0.012, 0.012, 0.34, 6), bar, 0, -0.2, -0.16, 0, 0, Math.PI / 2);
    this.shell = p.head.children[0]; this.shell.material = hel; this.visor = p.head.children[2]; this.on.helmet.push(this.shell, this.visor, add(p.head, new THREE.TorusGeometry(0.118, 0.008, 5, 20), dark, 0, -0.02, -0.03, 0, 0, 0));
    this.off.helmet.push(add(p.head, new THREE.SphereGeometry(0.122, 14, 10, 0, 6.3, 0, 1.6), M('hair', 0x4a2f1c), 0, 0.005, -0.02, 0.35));
    const eye = new THREE.MeshBasicMaterial({ color: 0x20242a }); for (const s of [-1, 1]) this.off.helmet.push(add(p.head, new THREE.SphereGeometry(0.012, 6, 5), eye, s * 0.04, 0.0, -0.158));
  }
  set(bad = {}, hi, t) {
    for (const k in this.on) { for (const o of this.on[k]) o.visible = !bad[k]; for (const o of this.off[k]) o.visible = !!bad[k]; }
    this.dl.forEach((g, i) => { g.rotation.x = 0.12 * Math.sin(t * 2.2 + i); }); this.res.rotation.x = bad.reserve ? 1.1 + 0.25 * Math.sin(t * 3) : 0; this.res.position.y = bad.reserve ? -0.13 : 0.05;
    for (const k in this.m) this.m[k].emissiveIntensity = k === hi || hi === 'reserve' && k === 'pin' || hi === 'biner' && k === 'gate' ? k === 'helmet' ? 0.1 + 0.1 * Math.sin(t * 5) : 0.35 + 0.35 * Math.sin(t * 5) : 0;
  }
}

class Actor {
  constructor(root, paint, wingId = 'school', kit = false) {
    this.g = new THREE.Group(); root.add(this.g); this.wing = new WingMesh(PAINT[paint], WINGS[wingId]); this.pilot = new Pilot(kit ? 0x2f5f8f : 0x6b4a3a); this.kit = kit ? new Kit(this.pilot) : null; this.drape = [];
    this.g.add(this.wing.group, this.pilot.group, this.pilot.reserve);
    if (kit) for (let i = 0; i < 2; i++) { const m = new THREE.Mesh(new THREE.BoxGeometry(0.022, 1, 0.012), new THREE.MeshStandardMaterial({ color: 0x2b3036, roughness: 0.8 })); this.pilot.group.add(m); this.drape.push(m); }
  }
  // o: see blank() below. S: the stage, for places and heights.
  set(o, S, t) {
    this.g.visible = !o.hide; this.o = o; const T = S.terrain, h = S.head + o.h, W = this.wing.group, P = this.pilot.group;
    const p = this.p = S.world(o.p); if (o.gnd) p.y = T.height(p.x, p.z) + HIP + o.lift;
    W.position.copy(p).add(V(0, o.gnd ? 0.12 - o.lift : 0, 0)); W.quaternion.set(...attitude(h + o.wh, o.pitch - o.psi, o.bank + o.roll));
    P.position.copy(p); P.quaternion.set(...attitude(h + o.ph, o.pitch + o.lean, o.bank * (o.gnd ? 0 : 1) + o.tilt));
    const near = p.y - T.height(p.x, p.z) < 16, qi = W.quaternion.clone().invert(), v = V();
    const floor = near ? (a, under) => { v.set(...a).applyQuaternion(W.quaternion).add(W.position); const g = T.height(v.x, v.z) + (under ? 0.13 : 0.05); if (v.y < g || o.laid) { v.y = g; v.sub(W.position).applyQuaternion(qi); a[0] = v.x; a[2] = v.z; return v.y; } return a[1]; } : null;
    W.visible = !o.nowing; this.wing.set({ bl: o.bl, br: o.br, col: o.col, stall: o.stall, inflate: o.laid ? 0 : o.inflate, ears: o.ears, t, floor });
    this.pilot.pose({ bl: o.bl, br: o.br, ws: o.ws, stand: o.stand, stride: o.stride, speed: o.speed, bar: o.bar, look: o.look, wing: this.wing, up: o.up ?? (o.laid ? 0.25 : 1) }); this.pilot.head.rotation.x = o.nod;
    if (this.kit) {
      this.kit.set(o.kit, o.hi, t); const B = this.pilot.body, sl = o.slip; B.children[1].position.set(0, 0.04 + sl, 0.12); B.children[2].position.set(0, 0.32 + sl, 0.19);  // the harness stays up when the pilot slips out
      if (sl) for (const a of this.pilot.arms) a.r.position.y += sl;
      this.pilot.arms.forEach((a, i) => { const m = this.drape[i]; m.visible = !a.r.visible; if (!m.visible) return; const A = V(a.s * 0.2, 0.17, -0.13).applyMatrix4(B.matrix), H = a.h.position, d = V().subVectors(H, A), n = d.length(); m.position.lerpVectors(A, H, 0.5); m.quaternion.setFromUnitVectors(V(0, 1, 0), d.normalize()); m.scale.y = n; });
    }
    const R = this.pilot.reserve; R.visible = o.reserve > 0.02; R.position.copy(p); R.scale.setScalar(Math.max(0.05, o.reserve)); P.updateMatrixWorld(true); W.updateMatrixWorld(true);
  }
  at(name) {
    const P = this.pilot.group, W = this.wing.group, w = this.wing, A = w.W.arc, L = w.W.lineHeight, pl = (...a) => P.localToWorld(V(...a)), wl = (...a) => W.localToWorld(V(...a)), B = (...a) => this.pilot.body.localToWorld(V(...a)), tip = s => wl(s * A.R * Math.sin(A.th), L - A.R + A.R * Math.cos(A.th), 0.3), side = s => { if (this.o.ears > 0.1) return wl(s * (A.R * Math.sin(A.th * 0.66) - 0.25), L - A.R + A.R * Math.cos(A.th * 0.66) - 0.9, 0); const f = this.o.col[s < 0 ? 0 : 1], q = f > 0.05 ? A.th * (1 - 0.8 * f) : A.th * 0.6; return wl(s * (A.R * Math.sin(q) + (f > 0.05 ? -0.4 : 0)), L - A.R + A.R * Math.cos(q) + (f > 0.05 ? -0.9 : 0.1), f > 0.05 ? 0.5 : 0); };
    switch (name) {
      case 'body': return pl(0, 0.3, 0); case 'head': return this.pilot.head.localToWorld(V(0, 0.08, -0.1)); case 'chest': return B(0, 0.36, -0.2); case 'legL': case 'legR': return this.pilot.legs[name === 'legL' ? 0 : 1].hip.localToWorld(V(0, -0.12, -0.11));
      case 'binerL': return B(-0.2, 0.14, -0.14); case 'binerR': return B(0.2, 0.14, -0.14); case 'reserve': return B(0.33, 0.05, 0.06); case 'bar': return B(0, -0.2, -0.17); case 'feet': { const [a, b] = this.pilot.legs.map(l => l.knee.localToWorld(V(0, -0.45, -0.05))); return a.lerp(b, 0.5); } case 'seat': return B(0, 0, 0.3);
      case 'handL': return this.pilot.arms[0].h.getWorldPosition(V()); case 'handR': return this.pilot.arms[1].h.getWorldPosition(V());
      case 'riserL': return pl(-0.21, 0.42, -0.04); case 'riserR': return pl(0.21, 0.42, -0.04); case 'linesA': return wl(-0.45, L * 0.3, -0.3); case 'lines': return wl(0.9, L * 0.45, 0.1); case 'brakeline': return wl(-1.1, L * 0.55, 0.8);
      case 'le': return wl(0, L + 0.05, -0.85); case 'te': return wl(0, L, 1.75); case 'wing': return wl(0, L + 0.2, 0.3); case 'tipL': return tip(-1); case 'tipR': return tip(1); case 'halfL': return side(-1); case 'halfR': return side(1); case 'mid': return wl(0, L * 0.55, 0);
      default: throw new Error('no anchor ' + name);
    }
  }
}
// Everything a scene can set on a glider, each frame. p is right, up, forward of the place, in metres.
const blank = () => ({ p: [0, 0, 0], gnd: true, lift: 0, h: 0, ph: 0, wh: 0, pitch: 0, bank: 0, psi: 0, roll: 0, lean: 0, tilt: 0, stand: 1, stride: 0, speed: 0, bl: 0.05, br: 0.05, ws: 0, bar: 0, col: [0, 0], stall: 0, inflate: 1, ears: 0, look: 0, nod: 0, slip: 0, reserve: 0, kit: {}, laid: false, hide: false });

export class Stage {
  constructor(G, api) { this.G = G; this.api = api; this.on = false; this.t = 0; this.pool = []; this.shown = 0; this.box = $('tags'); this.q = matchMedia('(prefers-reduced-motion: reduce)'); }
  get terrain() { return this.G.terrain; }
  // Right, up, forward of the place, to world metres.
  world([r, u, f]) { const s = Math.sin(this.head), c = Math.cos(this.head); return V(this.base.x + c * r + s * f, this.base.y + u, this.base.z + s * r - c * f); }
  ground(r, f) { const w = this.world([r, 0, f]); return this.terrain.height(w.x, w.z) - this.base.y; }

  open(id, step = 0) {
    const sc = SCENES[id], G = this.G, pl = PLACES[sc.place];
    if (!this.on) this.saved = { site: G.terrain.id, rig: G.rig.visible, res: G.pilot.reserve.visible };
    this.api.setSite(pl.site); this.sc = sc; this.id = id; this.on = true; this.head = -Math.PI / 2; this.airKey = null; G.rig.visible = G.pilot.group.visible = G.pilot.reserve.visible = false;
    if (!this.root) { this.root = new THREE.Group(); G.scene.add(this.root); this.extra = new THREE.Group(); this.root.add(this.extra); this.actors = {}; }
    this.root.visible = true; this.box.hidden = false; this.cur = null; this.from = null; this.go(step);
  }
  close() {
    if (!this.on) return; this.on = false; this.root.visible = false; this.box.hidden = true; this.box.innerHTML = ''; this.G.camera.clearViewOffset(); LIGHT.uBare.value.w = 0; const s = this.saved;
    this.api.setSite(s.site); this.api.restore(); if (this.G.mode === 'result') { this.G.rig.visible = this.G.pilot.group.visible = true; this.G.pilot.reserve.visible = s.res; }
  }
  // Shows step i, or what goes wrong in it.
  go(i, bad = false) {
    const st = this.sc.steps[i], sh = bad ? { ...st, tags: [], keep: undefined, paths: undefined, zones: undefined, props: undefined, ...st.bad } : st; { const at = PLACES[sh.place || this.sc.place].at(this.terrain); this.base = V(at.x, this.terrain.height(at.x, at.z), at.z); } this.i = i; this.bad = bad; this.sh = sh; this.t = 0; this.fit = null; this.G.cam.dyaw = this.G.cam.dpitch = 0;
    const air = { wind: 10, from: 270, gust: 0, turb: 0, wstar: 0, base: 1500, cover: 0.3, sunEl: 40, sunAz: 235, ...this.sc.air, ...st.air, ...(bad ? st.bad.air : null) }, key = JSON.stringify(air);
    if (key !== this.airKey) { this.airKey = key; this.api.setAir(air, this.sc.seed || 2, 0); this.G.life.reset(this.G.air, this.sc.gliders || 0, this.sc.birds || 0); }
    this.build(sh); this.tags(sh.tags || []); this.lerp = this.cur ? 0 : 1; this.from = this.cur;
  }
  build(sh) {
    this.extra.traverse(o => { o.geometry?.dispose(); }); this.extra.clear(); this.shown = 0; this.pool.forEach(a => { a.visible = false; });
    for (const p of sh.paths || []) { if (typeof p.pts === 'function') p.pts = p.pts(this); const c = new THREE.CatmullRomCurve3(p.pts.map(q => this.world(p.gnd ? [q[0], this.ground(q[0], q[2]) + (q[1] || 0.4), q[2]] : q)), !!p.closed), m = new THREE.Mesh(new THREE.TubeGeometry(c, p.pts.length * 14, p.w || 0.5, 6, !!p.closed), new THREE.MeshBasicMaterial({ color: COL[p.c || 'yellow'], transparent: true, opacity: p.o || 0.9, fog: false })); this.extra.add(m); }
    for (const z of sh.zones || []) {
      const m = new THREE.Mesh(z.h ? new THREE.CylinderGeometry(z.r1 ?? z.r, z.r, z.h, 28, 1, true).translate(0, z.h / 2, 0) : new THREE.SphereGeometry(1, 28, 18), new THREE.MeshBasicMaterial({ color: COL[z.c], transparent: true, opacity: z.o || 0.26, depthWrite: false, side: THREE.DoubleSide, fog: false }));
      if (z.h) { m.matrixAutoUpdate = false; const l = z.lean || 0, p = this.world(z.at); m.matrix.makeBasis(V(1, 0, 0), V(-Math.sin(this.head) * l, 1, Math.cos(this.head) * l), V(0, 0, 1)).setPosition(p); } else { m.position.copy(this.world(z.at)); m.scale.set(z.s[2], z.s[1], z.s[0]); }
      m.renderOrder = 4; this.extra.add(m);
    }
    this.anim = []; for (const p of sh.props || []) PROPS[p[0]](this, ...p.slice(1));
  }
  arrow(a, b, c = 'blue', w = 0.05) {
    let g = this.pool[this.shown]; if (!g) { g = new THREE.Group(); const m = new THREE.MeshBasicMaterial({ fog: false, depthTest: false, transparent: true }); g.add(new THREE.Mesh(new THREE.CylinderGeometry(1, 1, 1, 8).translate(0, 0.5, 0), m), new THREE.Mesh(new THREE.ConeGeometry(2.8, 1, 12).translate(0, -0.5, 0), m)); g.children.forEach(x => { x.renderOrder = 20; }); this.root.add(g); this.pool.push(g); }
    this.shown++; const A = Array.isArray(a) ? this.world(a) : a, B = Array.isArray(b) ? this.world(b) : b, d = V().subVectors(B, A), n = d.length(); g.visible = n > 0.01; if (!g.visible) return; const hd = Math.min(n * 0.55, w * 8);
    g.position.copy(A); g.quaternion.setFromUnitVectors(V(0, 1, 0), d.divideScalar(n)); g.children[0].scale.set(w, n - hd, w); g.children[1].position.y = n; g.children[1].scale.set(w, hd, w); g.children[0].material.color.set(COL[c]);
  }
  point(a) { if (typeof a === 'function') a = a(this); if (Array.isArray(a)) return this.world(a); if (a.isVector3) return a.clone(); const [k, n] = a.includes(':') ? a.split(':') : ['a', a]; return this.live[k].at(n); }

  tags(list) {
    this.box.innerHTML = '<svg aria-hidden="true"></svg>'; const svg = this.box.firstChild;
    this.list = list.map(([at, text, kind = '', go]) => {
      const e = document.createElement(go === undefined ? 'div' : 'button'), l = document.createElementNS('http://www.w3.org/2000/svg', 'path'), d = document.createElementNS('http://www.w3.org/2000/svg', 'circle'); e.className = 'tag3 ' + kind; if (go !== undefined) { e.dataset.step = go; } e.textContent = typeof text === 'function' ? '' : U.text(text); d.setAttribute('r', 5); d.setAttribute('class', kind); svg.append(l, d); this.box.append(e); return { at, text, e, l, d, w: e.offsetWidth, h: e.offsetHeight };
    });
  }
  place() {
    const W = innerWidth, H = innerHeight, r = $('page').getBoundingClientRect(), wide = W > 980, x0 = wide ? r.right + 12 : 8, x1 = W - 12, y0 = 12, y1 = wide ? H - 12 : r.top - 8, cx = (x0 + x1) / 2, sides = [[], []], cam = this.G.camera; if (this.list.W !== W) { this.list.W = W; for (const g of this.list) { g.w = g.e.offsetWidth; g.h = g.e.offsetHeight; } }
    for (const g of this.list) {
      const p = this.point(g.at).project(cam), x = (p.x + 1) / 2 * W, y = (1 - p.y) / 2 * H, ok = p.z < 1 && x > x0 - 2 && x < x1 && y > y0 - 2 && y < y1; for (const k of [g.e, g.l, g.d]) k.style.visibility = ok ? '' : 'hidden'; if (!ok) continue;
      if (typeof g.text === 'function') { const s = U.text(g.text(this)); if (s !== g.e.textContent) { g.e.textContent = s; g.w = g.e.offsetWidth; g.h = g.e.offsetHeight; } } g.x = x; g.y = y; if (g.side === undefined) g.side = x < cx ? 0 : 1; sides[g.side].push(g);
    }
    if (sides[0].length > 5 || sides[1].length > 5) for (const k of [0, 1]) while (sides[k].length > sides[1 - k].length + 2) { const m = sides[k].sort((a, b) => Math.abs(a.x - cx) - Math.abs(b.x - cx)).shift(); sides[1 - k].push(m); }
    sides.forEach((s, k) => {
      s.sort((a, b) => a.y - b.y); let last = y0; const gap = Math.min(70, (x1 - x0) * 0.1);
      for (const g of s) { g.ly = clamp(g.y - g.h / 2 - 14, last, y1 - g.h); last = g.ly + g.h + 7; } for (let i = s.length - 1, lim = y1; i >= 0; i--) { s[i].ly = Math.min(s[i].ly, lim - s[i].h); lim = s[i].ly - 7; }
      for (const g of s) g.lx = clamp(k ? g.x + gap : g.x - gap - g.w, x0, x1 - g.w);
    });
    // Labels from the two sides must not cover each other.
    const all = [...sides[0], ...sides[1]].sort((a, b) => a.ly - b.ly); for (let i = 1; i < all.length; i++) for (let n = 0; n < i; n++) { const a = all[n], b = all[i]; if (a.lx < b.lx + b.w + 4 && b.lx < a.lx + a.w + 4 && b.ly < a.ly + a.h + 5 && a.ly < b.ly + b.h + 5) b.ly = a.ly + a.h + 6; }
    sides.forEach((s, k) => {
      for (const g of s) { const lx = g.lx, ex = k ? lx : lx + g.w, ey = g.ly + g.h / 2; g.e.style.transform = `translate(${lx.toFixed(1)}px,${g.ly.toFixed(1)}px)`; g.l.setAttribute('d', `M${g.x.toFixed(1)} ${g.y.toFixed(1)}L${ex.toFixed(1)} ${ey.toFixed(1)}`); g.d.setAttribute('cx', g.x.toFixed(1)); g.d.setAttribute('cy', g.y.toFixed(1)); }
    });
  }

  // Moves the camera back and sideways, only as far as needed, so that every labelled thing stays in the free part of the screen.
  fitLabels(tgt, az, el, H, d, fov, fw, fh) {
    const N = V(Math.cos(el) * (Math.sin(H) * Math.cos(az) + Math.cos(H) * Math.sin(az)), Math.sin(el), Math.cos(el) * (-Math.cos(H) * Math.cos(az) + Math.sin(H) * Math.sin(az))).negate(), R = V().crossVectors(N, V(0, 1, 0)).normalize(), U = V().crossVectors(R, N);
    const T = Math.tan(fov * Math.PI / 360), tx = T * innerWidth / innerHeight * fw * 0.84, ty = T * fh * 0.86; let ax = -1e9, bx = 1e9, ay = -1e9, by = 1e9;
    const pts = this.list.map(g => g.at); if (d > 12) for (const a of [...pts, ...(this.sh.keep || [])]) if (typeof a === 'string' && /body$|head$|feet$/.test(a)) { const k = a.includes(':') ? a.split(':')[0] : 'a'; if (!this.live[k].o.nowing) pts.push(k + ':wing'); }
    for (const a of this.sh.keep || []) if (typeof a !== 'string') pts.push(a);
    for (const a of pts) { const q = this.point(a).sub(tgt), x = q.dot(R), y = q.dot(U), z = q.dot(N); ax = Math.max(ax, x - tx * z); bx = Math.min(bx, x + tx * z); ay = Math.max(ay, y - ty * z); by = Math.min(by, y + ty * z); }
    if (!this.list.length) return { d, x: 0, y: 0, R, U }; const D = Math.min(d * 2.4, Math.max(d, (ax - bx) / 2 / tx, (ay - by) / 2 / ty)), pick = (a, b, t) => a - t * D <= b + t * D ? clamp(0, a - t * D, b + t * D) : (a + b) / 2;
    return { d: D, x: pick(ax, bx, tx), y: pick(ay, by, ty), R, U };
  }
  update(dt) {
    const G = this.G, sh = this.sh, cam = G.camera; this.t += dt; const T = sh.T || 1e9, t = this.t % T; this.time = t;
    // The gliders.
    const o = { ...blank(), kit: {}, col: [0, 0], more: {} }; this.shown = 0; sh.act?.(o, t, this); this.o = o; this.live = {};
    const want = { a: [this.sc.wing || 'school', this.sc.wing || 'school', true, o] }; for (const k in o.more) { const m = o.more[k]; want[k] = [m.paint || 'blue', m.wing || 'school', false, { ...blank(), ...m }]; }
    for (const k in this.actors) if (!Object.values(want).some((w, i) => k === Object.keys(want)[i] + w[0] + w[1])) this.actors[k].g.visible = false;
    for (const k in want) { const [pa, wi, kit, q] = want[k], a = this.live[k] = this.actors[k + pa + wi] ??= new Actor(this.root, pa, wi, kit); a.set(q, this, this.t); }
    for (let i = this.shown; i < this.pool.length; i++) this.pool[i].visible = false; for (const f of this.anim) f(this.t, dt);
    { const b = V(0, 0, 7.5).applyQuaternion(this.live.a.wing.group.quaternion).add(this.live.a.p); LIGHT.uBare.value.set(b.x, b.z, 6.2, o.laid ? 1 : 0); }
    // The camera: az 0 faces the pilot, 90 is on the pilot's right, 180 behind.
    const c = sh.cam, tgt = this.point(c[3]), az = c[0] * Math.PI / 180 + G.cam.dyaw, el = clamp(c[1] * Math.PI / 180 + G.cam.dpitch, -1.4, 1.5), H = this.head, pr = $('page').getBoundingClientRect(), wideV = innerWidth > 980; let d = c[2];
    if (!sh.free) { const F = this.fitLabels(tgt, az, el, H, d, c[4] || 40, wideV ? (innerWidth - pr.right) / innerWidth : 1, wideV ? 1 : pr.top / innerHeight); if (!this.fit) this.fit = F; else { const k = 1 - Math.exp(-dt * 2.5); for (const j of ['d', 'x', 'y']) this.fit[j] += (F[j] - this.fit[j]) * k; } d = this.fit.d; tgt.addScaledVector(F.R, this.fit.x).addScaledVector(F.U, this.fit.y); }
    const pos = V(tgt.x + d * Math.cos(el) * (Math.sin(H) * Math.cos(az) + Math.cos(H) * Math.sin(az)), tgt.y + d * Math.sin(el), tgt.z + d * Math.cos(el) * (-Math.cos(H) * Math.cos(az) + Math.sin(H) * Math.sin(az))), low = this.terrain.height(pos.x, pos.z) + 0.35; if (pos.y < low) pos.y = low;
    let fov = c[4] || 40; this.lerp = this.q.matches ? 1 : Math.min(1, this.lerp + dt / 1.1); if (this.lerp < 1 && this.from) { const k = smooth(0, 1, this.lerp); pos.lerpVectors(this.from.pos, pos, k); tgt.lerpVectors(this.from.tgt, tgt, k); fov = this.from.fov + (fov - this.from.fov) * k; const g = this.terrain.height(pos.x, pos.z) + 0.35; if (pos.y < g) pos.y = g; }
    this.cur = { pos: pos.clone(), tgt: tgt.clone(), fov }; cam.position.copy(pos); cam.up.set(0, 1, 0); cam.lookAt(tgt); cam.fov = fov;
    const r = $('page').getBoundingClientRect(), W = innerWidth, Hh = innerHeight, wide = W > 980; cam.setViewOffset(W, Hh, wide ? -r.right / 2 : 0, wide ? 0 : (Hh - r.top) / 2, W, Hh); cam.updateProjectionMatrix(); cam.updateMatrixWorld();
    G.air.update(dt); G.life.update(dt, G.air, G.time); const f = this.live.a.p, F = [f.x, f.y, f.z]; G.lines.update(dt, G.air, this.terrain, sh.linesAt ? this.world(sh.linesAt).toArray() : F, cam.position, sh.lines || this.sc.lines || 'off'); G.world.update(G.air, dt, G.time, cam, F, 0);
    this.place();
  }
}

// Things that are not in the game world itself.
const mesh = (S, geo, color, at, parent = S.extra) => { const m = new THREE.Mesh(geo, new THREE.MeshLambertMaterial({ color })); m.castShadow = true; if (at) m.position.copy(at); parent.add(m); return m; };
const PROPS = {
  // Two poles and three wires across the way.
  wires(S, r0, r1, f, h = 9) {
    const top = [r0, r1].map(r => { const g = S.ground(r, f); mesh(S, new THREE.CylinderGeometry(0.13, 0.2, h, 8).translate(0, h / 2, 0), 0x6b5138, S.world([r, g, f])); const b = mesh(S, new THREE.BoxGeometry(0.16, 0.16, 2.2), 0x6b5138, S.world([r, g + h - 0.4, f])); b.rotation.y = Math.PI / 2; return g + h - 0.3; });
    for (const k of [-0.9, 0, 0.9]) { const pts = []; for (let i = 0; i <= 14; i++) { const u = i / 14; pts.push(S.world([r0 + (r1 - r0) * u, top[0] + (top[1] - top[0]) * u - 3.2 * u * (1 - u), f + k])); } S.extra.add(new THREE.Line(new THREE.BufferGeometry().setFromPoints(pts), new THREE.LineBasicMaterial({ color: 0x23272b }))); }
  },
  // A marked field.
  spot(S, r, f, q) { const m = new THREE.Mesh(new THREE.RingGeometry(q * 0.88, q, 48), new THREE.MeshBasicMaterial({ color: COL.green, side: THREE.DoubleSide, fog: false, depthTest: false, transparent: true, opacity: 0.85 })); m.rotation.x = -Math.PI / 2; m.position.copy(S.world([r, S.ground(r, f) + 1.5, f])); S.extra.add(m); },
  // A cumulus of any size: w wide, h tall. dark for the underside of a storm, anvil for its spread top, rain below it.
  cloud(S, r, u, f, w, h, { dark = 0, anvil = 0, rain = 0, n = 40 } = {}) {
    const tex = S.G.world.clouds.tex; let q = 7; const R = () => (q = (q * 16807) % 2147483647) / 2147483647, put = (x, y, z, k, b, o = 0.95) => { const m = new THREE.Sprite(new THREE.SpriteMaterial({ map: tex[Math.floor(R() * 3)], transparent: true, depthWrite: false, opacity: o, fog: false })); m.material.color.setRGB(b, b, b * 1.04); m.position.copy(S.world([r + x, u + y, f + z])); m.scale.set(k * 1.25, k, 1); S.extra.add(m); };
    for (let i = 0; i < n; i++) { const v = i / n, wide = w / 2 * (1 - 0.45 * v * (h > w ? 0.6 : 1)); put((R() * 2 - 1) * wide, v * h, (R() * 2 - 1) * wide, w * (0.5 + 0.3 * R()), 1.05 - dark * (1 - v) * 0.75); }
    if (anvil) for (let i = 0; i < 16; i++) put((i / 15 * 2 - 1) * anvil / 2, h + (R() - 0.5) * w * 0.1, (R() - 0.5) * w * 0.3, w * 0.5, 0.95, 0.7);
    if (rain) { const m = new THREE.Mesh(new THREE.CylinderGeometry(w * 0.36, w * 0.3, rain, 20, 1, true), new THREE.MeshBasicMaterial({ color: 0x51606f, transparent: true, opacity: 0.42, depthWrite: false, side: THREE.DoubleSide, fog: false })); m.position.copy(S.world([r, u - rain / 2, f])); S.extra.add(m); }
  },
  tree(S, r, f, k = 1) { const p = S.world([r, S.ground(r, f), f]); mesh(S, new THREE.CylinderGeometry(0.25 * k, 0.4 * k, 5 * k, 7).translate(0, 2.5 * k, 0), 0x6a4c30, p); for (const [x, y, z, q] of [[0, 8.5, 0, 4], [2.2, 6.8, 1, 2.8], [-1.8, 10.6, -1, 2.7], [-2, 6.6, 1.6, 2.6]]) mesh(S, new THREE.IcosahedronGeometry(q * k, 1), 0x7da548, p.clone().add(V(x * k, y * k, z * k))); },
  // A spinning column of dust.
  devil(S, r, f, h = 26) {
    const tex = PROPS.tex ??= puffTexture(), p = S.world([r, S.ground(r, f), f]), l = []; for (let i = 0; i < 70; i++) { const s = new THREE.Sprite(new THREE.SpriteMaterial({ map: tex, color: 0xb98f5c, transparent: true, depthWrite: false })); S.extra.add(s); l.push(s); }
    S.anim.push(t => l.forEach((s, i) => { const v = (i / 70 + t * 0.12) % 1, a = i * 2.4 + t * (5 - v * 2), q = 0.8 + v * 3.6; s.position.set(p.x + Math.cos(a) * q, p.y + v * h + 0.5, p.z + Math.sin(a) * q); s.scale.setScalar(2.2 + v * 5); s.material.opacity = 0.8 * Math.sin(Math.PI * Math.min(1, v + 0.12)); }));
  },
};
