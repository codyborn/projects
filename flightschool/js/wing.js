// The visible paraglider: a canopy that billows, bends with the brakes, folds and stalls,
// its lines, and the pilot. Shapes only; the forces are in glider.js.
import * as THREE from 'three';
import { WING, clamp, smooth } from './glider.js';
import { share, glow } from './style.js';

const CELLS = 36, SP = CELLS * 2 + 1, PROFILE = [[1, .012], [.82, .05], [.6, .098], [.4, .135], [.24, .15], [.12, .128], [.04, .078], [0, .02], [.012, -.018], [.06, -.03], [.2, -.036], [.45, -.03], [.75, -.014], [1, -.004]];
const CP = PROFILE.length, chordAt = s => 0.45 + 2.35 * Math.sqrt(Math.max(0, 1 - 0.93 * s * s)), sweep = s => 0.45 * s * s;

function canopyGeometry(colors) {
  const g = new THREE.BufferGeometry(), n = SP * CP, ix = [], c = new Float32Array(n * 3), C = colors.map(h => new THREE.Color(h));
  for (let i = 0; i < SP - 1; i++) for (let j = 0; j < CP - 1; j++) { const a = i * CP + j, b = a + CP; ix.push(a, a + 1, b, b, a + 1, b + 1); }
  for (let i = 0; i < SP; i++) for (let j = 0; j < CP; j++) {
    const s = Math.abs(i / (SP - 1) * 2 - 1), top = j < 8, u = PROFILE[j][0];
    let col = top ? (s > 0.80 ? C[1] : u < 0.1 + 0.28 * s ? C[1] : u > 0.62 + 0.2 * (1 - s) && s > 0.2 ? C[2] : C[0]) : (s > 0.80 ? C[1] : C[3] || C[0]);
    if (col === C[0] && C[5]) col = C[0].clone().lerp(C[5], smooth(0.05, 0.8, s));   // colour runs out towards the tips
    const seam = i % 2 === 0 ? 0.78 : 1; if (j > 6 && j < 9) col = C[4] || new THREE.Color(0x1c1c22);
    c.set([col.r * seam, col.g * seam, col.b * seam], (i * CP + j) * 3);
  }
  g.setAttribute('position', new THREE.BufferAttribute(new Float32Array(n * 3), 3)); g.setAttribute('color', new THREE.BufferAttribute(c, 3)); g.setIndex(ix); return g;
}
const RISER = [0.21, 0.52, -0.05], ROWS = [0.09, 0.36, 0.64], PTS = [0.07, 0.2, 0.33, 0.46, 0.58, 0.69, 0.79, 0.88, 0.96];

export class WingMesh {
  constructor(colors = [0xfff4dc, 0xf0442e, 0x1b5c86, 0xffe9c8, 0x1c1c22, 0xff9a3c], wing = WING) {
    this.W = wing; this.chord = wing.flatArea / wing.flatSpan / (WING.flatArea / WING.flatSpan); this.swept = wing.sweep / WING.sweep;
    this.group = new THREE.Group();
    this.geo = canopyGeometry(colors);
    this.mat = new THREE.MeshStandardMaterial({ vertexColors: true, side: THREE.DoubleSide, roughness: 0.62, emissive: 0xffffff, emissiveIntensity: 0 });
    this.mat.onBeforeCompile = s => { share(s); s.fragmentShader = s.fragmentShader.replace('#include <emissivemap_fragment>', 'totalEmissiveRadiance = diffuseColor.rgb * 0.2;').replace('#include <opaque_fragment>', glow(0.9, 2)); }; // thin nylon glows a little against the light
    this.canopy = new THREE.Mesh(this.geo, this.mat); this.canopy.castShadow = true; this.canopy.frustumCulled = false; this.group.add(this.canopy);
    this.lg = new THREE.BufferGeometry(); this.lp = new Float32Array(2 * 3 * (3 * 12 + 14) * 2); this.lg.setAttribute('position', new THREE.BufferAttribute(this.lp, 3));
    this.lines = new THREE.LineSegments(this.lg, new THREE.LineBasicMaterial({ color: 0x3a3a40, transparent: true, opacity: 0.6 })); this.lines.frustumCulled = false; this.group.add(this.lines);
    this.set({});
  }
  // s: { bl, br, col:[l,r], stall, inflate, ears, t, clampY(x,y,z)->y }
  set(o) {
    const { bl = 0, br = 0, col = [0, 0], stall = 0, inflate = 1, ears = 0, t = 0, shift = 0, floor = null } = o;
    const P = this.geo.attributes.position.array, edge = [], lay = 1 - inflate, W = this.W, arc = W.arc, half = W.flatSpan / 2, ch = this.chord;
    const at = (s, u, th, d) => { // span, chord fraction, thickness, brake drop
      const side = s < 0 ? 0 : 1, a = Math.abs(s), sg = s < 0 ? -1 : 1, f = Math.max(col[side], 0);
      const start = f > 0.02 ? 1 - 0.8 * f : 2, ear = ears * 0.34, st2 = ear > 0.02 ? 1 - ear : 2, k = Math.min(start, st2), e = Math.min(a, k);
      let an = e * arc.th * (1 - 0.25 * lay), c = chordAt(a) * ch * (1 - 0.12 * stall), rr = arc.R / (1 - 0.25 * lay);
      let nx = Math.sin(an), ny = Math.cos(an), x = rr * nx, y = W.lineHeight - rr + rr * ny, zz = sweep(e) * this.swept;
      if (a > k) { const h = (a - k) * half, w = Math.sin(t * 9 + a * 14) * 0.18; x += -h * (0.45 + w * 0.5); y -= h * (0.82 - w); zz += h * (k === start ? 0.55 : 0.1); const nn = nx; nx = 0.85; ny = -0.5 * nn - 0.1; c *= k === start ? 0.72 : 0.9; }
      const flap = stall * Math.sin(t * 17 + a * 23 + u * 5) * 0.16 * u;
      const drop = -d * smooth(0.55, 1, u) * 0.62 + flap - stall * 0.3 * u * u, z = (u - 0.3) * c - d * smooth(0.6, 1, u) * 0.12 + zz;
      const r = th * c * (0.12 + 0.88 * inflate) + drop, kz = 1 - lay, cr = Math.cos(lay * 1.45), sr = Math.sin(lay * 1.45);
      return [sg * (x + nx * r) - shift, y + ny * r - z * sr * kz * 0 - (z * sr), z * cr];
    };
    for (let i = 0; i < SP; i++) {
      const s = i / (SP - 1) * 2 - 1, d = (s < 0 ? bl : br) * (0.72 + 0.4 * Math.abs(s)), puff = i % 2 ? 1 : 0;
      for (let j = 0; j < CP; j++) { const [u, h] = PROFILE[j], b = puff * 0.024 * inflate * Math.sin(Math.PI * Math.min(1, u + 0.12)) * (h >= 0 ? 1 : -0.7); const p = at(s, u, h + b, d); if (floor) p[1] = floor(p, j > 7); P.set(p, (i * CP + j) * 3); }
    }
    this.geo.attributes.position.needsUpdate = true; this.geo.computeVertexNormals();
    // Lines: three rows from each riser, each main line splitting into three, and the brake fan.
    let n = 0; const L = this.lp, seg = (a, b) => { L.set(a, n); L.set(b, n + 3); n += 6; }, mid = (a, b, k) => [a[0] + (b[0] - a[0]) * k, a[1] + (b[1] - a[1]) * k, a[2] + (b[2] - a[2]) * k];
    for (const sg of [-1, 1]) {
      const q = [sg * RISER[0], RISER[1], RISER[2]];
      ROWS.forEach((u, r) => { for (let m = 0; m < 3; m++) { const tips = [0, 1, 2].map(i => { const p = at(sg * PTS[m * 3 + i], u, -0.034, 0); if (floor) p[1] = floor(p); return p; }), knot = mid([q[0], q[1], q[2] + r * 0.05], tips[1], 0.62); seg([q[0], q[1], q[2] + r * 0.05], knot); for (const p of tips) seg(knot, p); } });
      const d = sg < 0 ? bl : br, hand = this.hand(sg, d), tb = [0.2, 0.36, 0.52, 0.68, 0.82, 0.93].map(s => { const p = at(sg * s, 1, 0, d); if (floor) p[1] = floor(p); return p; }), knot = mid(hand, tb[2], 0.5);
      seg(hand, knot); for (const p of tb) seg(knot, p);
    }
    this.lg.setDrawRange(0, n / 3); this.lg.attributes.position.needsUpdate = true;
  }
  hand(sg, d) { return [sg * (0.3 + 0.08 * d), 0.92 - 0.95 * d, -0.12 - 0.06 * Math.sin(d * 3)]; }
}

export class Pilot {
  constructor(suit = 0x2f4a63, helmet = 0xf4f1e8, pod = 0x222831) {
    const M = c => new THREE.MeshStandardMaterial({ color: c, roughness: 0.75 }), g = this.group = new THREE.Group();
    const add = (geo, m, x, y, z, parent = g) => { const o = new THREE.Mesh(geo, m); o.position.set(x, y, z); o.castShadow = true; parent.add(o); return o; };
    const S = M(suit), skin = M(0xd9a883), dark = M(pod), boot = M(0x4a3524);
    this.body = new THREE.Group(); g.add(this.body);
    add(new THREE.CapsuleGeometry(0.17, 0.38, 4, 12), S, 0, 0.3, 0, this.body);
    const seat = add(new THREE.SphereGeometry(0.3, 14, 10), dark, 0, 0.04, 0.12, this.body); seat.scale.set(0.82, 0.8, 1.05);
    const back = add(new THREE.CapsuleGeometry(0.16, 0.36, 4, 10), dark, 0, 0.32, 0.19, this.body); back.scale.set(1.05, 1, 0.8);
    for (const s of [-1, 1]) add(new THREE.SphereGeometry(0.075, 12, 10), S, s * 0.165, 0.47, 0, this.body);   // shoulders
    this.head = new THREE.Group(); this.head.position.set(0, 0.72, -0.02); this.body.add(this.head);
    add(new THREE.SphereGeometry(0.145, 16, 12), M(helmet), 0, 0.03, 0, this.head); add(new THREE.SphereGeometry(0.11, 12, 10), skin, 0, -0.02, -0.055, this.head); add(new THREE.BoxGeometry(0.21, 0.06, 0.05), M(0x15181c), 0, 0.025, -0.13, this.head);
    const limb = (r, l, m) => { const p = new THREE.Group(), o = new THREE.Mesh(new THREE.CapsuleGeometry(r, l, 3, 8).translate(0, -l / 2, 0), m); o.castShadow = true; p.add(o); return p; };
    this.legs = [-1, 1].map(s => { const hip = limb(0.085, 0.38, S), knee = limb(0.07, 0.36, S); hip.position.set(s * 0.12, 0.02, -0.05); knee.position.set(0, -0.42, 0); const b = add(new THREE.BoxGeometry(0.11, 0.1, 0.27), boot, 0, -0.43, -0.05, knee); hip.add(knee); g.add(hip); return { hip, knee, b }; });
    this.arms = [-1, 1].map(s => { const a = new THREE.Mesh(new THREE.CapsuleGeometry(0.05, 0.25, 3, 8), S), b = new THREE.Mesh(new THREE.CapsuleGeometry(0.045, 0.24, 3, 8), S), h = new THREE.Mesh(new THREE.SphereGeometry(0.06, 8, 6), dark), t = new THREE.Mesh(new THREE.TorusGeometry(0.06, 0.012, 5, 10), M(0xe8452c)), r = new THREE.Mesh(new THREE.BoxGeometry(0.022, 1, 0.03), dark); for (const o of [a, b, h, t, r]) { o.castShadow = true; g.add(o); } return { s, a, b, h, t, r }; });
    // Reserve parachute, hidden until thrown.
    const rg = new THREE.SphereGeometry(3.1, 20, 8, 0, 6.3, 0, 1.25); this.reserve = new THREE.Group(); const cn = new THREE.Mesh(rg, new THREE.MeshLambertMaterial({ color: 0xffffff, side: THREE.DoubleSide })); cn.position.y = 5.2; this.reserve.add(cn);
    const lp = []; for (let i = 0; i < 16; i++) { const a = i / 16 * 6.283; lp.push(0, 0.4, 0, Math.cos(a) * 2.94, 6.18, Math.sin(a) * 2.94); } const lg = new THREE.BufferGeometry(); lg.setAttribute('position', new THREE.Float32BufferAttribute(lp, 3)); this.reserve.add(new THREE.LineSegments(lg, new THREE.LineBasicMaterial({ color: 0xdddddd }))); this.reserve.visible = false;
  }
  // stand 0 seated .. 1 upright; stride = running phase; speed 0..1
  pose({ bl = 0, br = 0, ws = 0, stand = 0, stride = 0, speed = 0, bar = 0, look = 0, wing, up = 1 }) {
    this.body.rotation.set((1 - stand) * 0.36 - stand * 0.12 * speed, 0, -ws * 0.16); this.body.position.x = ws * 0.05; this.body.updateMatrix();
    this.head.rotation.y = look;
    this.legs.forEach((l, i) => { l.hip.position.x = (i ? 0.12 : -0.12) + ws * 0.05; const sw = Math.sin(stride + i * Math.PI) * speed; l.hip.rotation.x = (1 - stand) * (1.32 + 0.12 * bar) + stand * sw * 0.75; l.knee.rotation.x = -((1 - stand) * (1.05 - 0.85 * bar) + stand * speed * (0.35 + 0.7 * Math.max(0, -Math.cos(stride + i * Math.PI)))); });
    const A = new THREE.Vector3(), H = new THREE.Vector3(), E = new THREE.Vector3(), Y = new THREE.Vector3(0, 1, 0), D = new THREE.Vector3();
    // The shoulders belong to the torso, so they follow it when it leans. The hands stay on the brakes and the elbows take up the difference.
    this.arms.forEach((o, i) => {
      const d = i ? br : bl; A.set(o.s * 0.175, 0.47, 0).applyMatrix4(this.body.matrix); const h = wing.hand(o.s, d); H.set(h[0], h[1] * up + (1 - up) * 0.55, h[2] + (1 - up) * 0.25);
      E.lerpVectors(A, H, 0.5); const l = A.distanceTo(H), out = Math.sqrt(Math.max(0, ARM * ARM - l * l / 4)); E.x += o.s * out * 0.9; E.y -= out * 0.4;
      const put = (m, p, q) => { D.subVectors(q, p); const n = D.length(); m.position.lerpVectors(p, q, 0.5); m.quaternion.setFromUnitVectors(Y, D.normalize()); m.scale.y = n / 0.35; }; put(o.a, A, E); put(o.b, E, H); o.h.position.copy(H); o.t.position.copy(H); o.t.position.y += 0.07;
      o.r.visible = up > 0.5; put(o.r, D2.set(o.s * 0.2, 0.08, -0.02).applyMatrix4(this.body.matrix).clone(), D3.set(o.s * RISER[0], RISER[1] + 0.02, RISER[2] + 0.04).clone()); o.r.scale.y = 0.47;
    });
  }
}
const ARM = 0.33;   // shoulder to elbow, and elbow to hand, in metres
const D2 = new THREE.Vector3(), D3 = new THREE.Vector3();
