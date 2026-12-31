// Airborne flight model: one rigid body, with the canopy cut into spanwise strips.
// Each strip feels its own local wind, so turns, surges, stalls and collapses come
// out of the forces instead of being scripted.
// Body axes: x right, y up, z back (forward is -z). World: x east, y up, z south.

export const WING = {
  flatArea: 25.7, flatSpan: 11.5, projSpan: 8.91, // Advance Epsilon DLS 26 (published)
  id: 'school', name: 'School wing',
  allUp: 95,           // kg, inside its 79-103 kg certified range
  canopyMass: 4.1,     // published
  airMass: 9,          // estimate: air enclosed in and carried by the canopy
  lineHeight: 7.0,     // estimate: centre of gravity to canopy
  mu: 0.064,         // rigging angle, tuned so trim speed is about 37 km/h
  barMu: -0.047,       // full speed bar, tuned to about 48 km/h
  sweep: 0.4, yawDamp: 120, yawDamp2: 8, yawDamp3: 2, pitchDamp: 40, swing: 2500, loadDrag: 0.03, shift: 0.2, cdB: 0.03, cdB2: 0.16, clB: 0.62,  slope: 4.0, zeroLift: -0.055, cd0: 0.017, k: 0.04,
  fold: -0.045, foldGain: 5, reopen: 0.3, crit: 0.335, // when a half folds, how far, how fast it reopens, and the stall angle
  lineCdA: 0.27, pilotCdA: 0.36, // estimates
};

const N = 12;
// Works out the arc whose flat length is the span and whose chord is the projected span, and cuts it into strips.
function build(W) {
  let th = 1; for (let i = 0; i < 40; i++) th -= (Math.sin(th) / th - W.projSpan / W.flatSpan) / ((th * Math.cos(th) - Math.sin(th)) / (th * th));
  const R = W.flatSpan / 2 / th, strips = []; let total = 0;
  for (let i = 0; i < N; i++) {
    const s = (i + 0.5) / N * 2 - 1, a = s * th;
    const chord = Math.sqrt(1 - 0.86 * s * s); total += chord;
    strips.push({ s, a, chord, side: s < 0 ? 0 : 1, x: R * Math.sin(a), y: W.lineHeight - R + R * Math.cos(a), z: W.sweep * s * s, nx: Math.sin(a), ny: Math.cos(a) });
  }
  for (const p of strips) p.area = W.flatArea * p.chord / total;
  W.arc = { th, R }; W.strips = strips; W.tip = W.projSpan * 0.36; return W;
}
build(WING);

// Wings for the advanced levels. Sizes and weights are published; handling is tuned by judgement.
export const WINGS = {
  school: WING,
  // Advance Sigma 11, size 24, EN C (flybubble.com/advance-sigma-11). Speeds aim at an EN C test: 39 trim, 59 top (xcmag.com, BGD Cure 2).
  sport: build({ ...WING, id: 'sport', name: 'Sport wing', flatArea: 23.6, flatSpan: 11.97, projSpan: 9.49, canopyMass: 4.45, airMass: 8,
    lineHeight: 7.1, mu: 0.074, barMu: -0.102, k: 0.033, cd0: 0.015, lineCdA: 0.21, pilotCdA: 0.3, sweep: 0.55, fold: 0, foldGain: 7, reopen: 0.2, crit: 0.322, yawDamp: 165, rollDamp: 220, shift: 0.17, swing: 1900 }),
  // Gin Griffin 14 (gingliders.com). No published speeds: they follow from its area and the pilot's weight.
  mini: build({ ...WING, id: 'mini', name: 'Mini wing', flatArea: 14, flatSpan: 8.2, projSpan: 6.61, canopyMass: 1.8, airMass: 3.8,
    lineHeight: 5.2, k: 0.041, cd0: 0.024, lineCdA: 0.15, pilotCdA: 0.33, sweep: 0.3, fold: -0.07, foldGain: 4, reopen: 0.6, crit: 0.34, yawDamp: 115, shift: 0.09, swing: 2000 }),
};
export const arc = WING.arc, strips = WING.strips;

export const clamp = (v, a, b) => v < a ? a : v > b ? b : v;
export const smooth = (a, b, v) => { v = clamp((v - a) / (b - a), 0, 1); return v * v * (3 - 2 * v); };
export const density = alt => 1.225 * Math.pow(1 - 2.2558e-5 * alt, 4.256);

export function rotate(q, v) {
  const [x, y, z, w] = q, [a, b, c] = v;
  const tx = 2 * (y * c - z * b), ty = 2 * (z * a - x * c), tz = 2 * (x * b - y * a);
  return [a + w * tx + y * tz - z * ty, b + w * ty + z * tx - x * tz, c + w * tz + x * ty - y * tx];
}
export const unrotate = (q, v) => rotate([-q[0], -q[1], -q[2], q[3]], v);
const mulQ = (a, b) => [
  a[3] * b[0] + a[0] * b[3] + a[1] * b[2] - a[2] * b[1],
  a[3] * b[1] - a[0] * b[2] + a[1] * b[3] + a[2] * b[0],
  a[3] * b[2] + a[0] * b[1] - a[1] * b[0] + a[2] * b[3],
  a[3] * b[3] - a[0] * b[0] - a[1] * b[1] - a[2] * b[2]];
const axis = (x, y, z, a) => { const s = Math.sin(a / 2); return [x * s, y * s, z * s, Math.cos(a / 2)]; };
// heading: 0 north, 90 east (radians). pitch: nose up. roll: right side down.
export const attitude = (heading, pitch = 0, roll = 0) => mulQ(mulQ(axis(0, 1, 0, -heading), axis(1, 0, 0, pitch)), axis(0, 0, 1, -roll));

export class Glider {
  constructor(o = {}) {
    this.W = o.wing || WING;
    this.pos = o.pos || [0, 500, 0];
    this.vel = o.vel || [0, -1.1, -10.2];
    this.q = o.q || attitude(0);
    this.om = [0, 0, 0];             // body rates
    this.sep = new Float64Array(N);  // 0 attached .. 1 stalled, per strip
    this.fold = [0, 0];              // how far the present collapse will go
    this.col = [0, 0];               // 0 open .. 1 collapsed, left and right
    this.ctl = { bl: 0, br: 0, ws: 0, bar: 0, ears: 0 };
    this.airspeed = 10; this.g = 1; this.alpha = 0.1; this.colEvents = 0; this.wind = [0, 0, 0];
  }
  get heading() { const f = rotate(this.q, [0, 0, -1]); return Math.atan2(f[0], -f[2]); }
  get pitch() { const f = rotate(this.q, [0, 0, -1]); return Math.asin(clamp(f[1], -1, 1)); }
  get bank() { const r = rotate(this.q, [1, 0, 0]), u = rotate(this.q, [0, 1, 0]); return Math.atan2(-r[1], u[1]); }

  // wind(pos) returns the world wind vector. Sampled at both wing halves, the middle and the pilot.
  step(dt, wind, alt0 = 0) {
    const at = (x, y) => { const p = rotate(this.q, [x, y, 0]); return unrotate(this.q, wind([this.pos[0] + p[0], this.pos[1] + p[1], this.pos[2] + p[2]])); };
    const W = this.W, h = W.lineHeight; this.wL = at(-W.tip, h - 1); this.wR = at(W.tip, h - 1); this.wC = at(0, h); this.wP = at(0, 0);
    this.wind = rotate(this.q, this.wC);
    // The samples were turned into body axes; keep them in world axes over the substeps.
    const w = [this.wL, this.wC, this.wR, this.wP].map(v => rotate(this.q, v));
    const n = Math.max(1, Math.ceil(dt / 0.005));
    for (let i = 0; i < n; i++) this.sub(dt / n, w, density(alt0 + this.pos[1]));
  }

  sub(dt, wind, rho) {
    const c = this.ctl, W = this.W, strips = W.strips, q = this.q, om = this.om;
    const v = unrotate(q, this.vel), [wl, wc, wr, wp] = wind.map(a => unrotate(q, a));
    const mu = W.mu + W.barMu * c.bar, cm = Math.cos(mu), sm = Math.sin(mu);
    const shift = W.shift * c.ws;
    let F = [0, 0, 0], M = [0, 0, 0], aSum = [0, 0], aN = [0, 0], load = 0;
    const add = (fx, fy, fz, x, y, z) => {
      F[0] += fx; F[1] += fy; F[2] += fz;
      M[0] += y * fz - z * fy; M[1] += z * fx - x * fz; M[2] += x * fy - y * fx;
    };
    for (let i = 0; i < N; i++) {
      const p = strips[i], x = p.x - shift, y = p.y, z = p.z;
      const t = 0.8 * clamp(Math.abs(p.x) / W.tip, 0, 1.2), side = p.x < 0 ? wl : wr;
      const ax = v[0] + om[1] * z - om[2] * y - (wc[0] + (side[0] - wc[0]) * t);
      const ay = v[1] + om[2] * x - om[0] * z - (wc[1] + (side[1] - wc[1]) * t);
      const az = v[2] + om[0] * y - om[1] * x - (wc[2] + (side[2] - wc[2]) * t);
      const nv = ax * p.nx + ay * p.ny, fv = -az;          // along the strip normal, and forward
      const vc = fv * cm + nv * sm, vn = nv * cm - fv * sm; // turned into the chord line
      const sp2 = vc * vc + vn * vn, sp = Math.sqrt(sp2) + 1e-6, al = Math.atan2(-vn, vc);
      aSum[p.side] += al * p.area; aN[p.side] += p.area;
      const bk = (p.side ? c.br : c.bl), d = bk * (0.72 + 0.4 * Math.abs(p.s));
      // Separation: starts past the critical angle and lets go late.
      const crit = W.crit - 0.06 * d - 0.045 * d * d * d, s0 = this.sep[i];
      if ((al > crit && !(bk < 0.3 && s0 > 0.2 && al < 0.9)) || al < -1.2) this.sep[i] = Math.min(1, s0 + dt * 4.5);
      else if (al < crit - 0.09 || bk < 0.3) this.sep[i] = Math.max(0, s0 - dt * 1.3); // hands up lets the flow reattach
      const s = smooth(0, 1, this.sep[i]);
      const lin = W.slope * (clamp(al, -0.25, 0.42) - W.zeroLift) + W.clB * d;
      const plate = Math.sin(2 * al) * 0.95;
      const cl = lin * (1 - s) + plate * s;
      const att = W.cd0 + W.k * lin * lin + W.cdB * d + W.cdB2 * d * d + (al < -0.05 ? (al + 0.05) ** 2 * 3 : 0)
        + W.loadDrag * Math.max(0, this.g - 1.4);        // canopy distorts under load
      const cd = att * (1 - s) + (0.12 + 1.3 * Math.sin(al) ** 2) * s;
      const fold = this.col[p.side], outer = smooth(0.12, 0.5, Math.abs(p.s));
      const ears = c.ears * smooth(0.58, 0.72, Math.abs(p.s));
      const open = 1 - Math.max(fold * outer * 0.95, ears * 0.93);
      const qA = 0.5 * rho * sp2 * p.area;
      const L = cl * open * qA, D = (cd * open + (1 - open) * 0.085) * qA;
      const fc = (L * -vn - D * vc) / sp, fn = (L * vc - D * vn) / sp;
      const ff = fc * cm - fn * sm, fu = fn * cm + fc * sm;
      add(fu * p.nx, fu * p.ny, -ff, x, y, z);
      load += fu * p.ny;
    }
    // Lines (halfway up) and pilot drag.
    const drag = (cda, y, w) => {
      const ax = v[0] - om[2] * y - w[0], ay = v[1] - w[1], az = v[2] + om[0] * y - w[2];
      const k = 0.5 * rho * cda * Math.hypot(ax, ay, az); add(-ax * k, -ay * k, -az * k, 0, y, 0);
      return Math.hypot(ax, ay, az);
    };
    drag(W.lineCdA, 0.63 * W.lineHeight, wc);
    this.airspeed = drag(W.pilotCdA * (1 - 0.1 * c.bar), -0.3, wp);
    // Yaw damping of the canopy surface along its own chord.
    // Stand-in for the pilot swinging separately from the wing, which calms slow pitch swings.
    const pt = this.pitch; this.pitchSlow ??= pt; this.pitchSlow += (pt - this.pitchSlow) * dt / 5;
    M[0] -= W.swing * clamp(pt - this.pitchSlow, -0.5, 0.5) * Math.max(0, 1 - Math.abs(this.bank) / 0.9);
    M[1] -= W.yawDamp * om[1] * (1 + Math.abs(om[1]) * W.yawDamp2 + W.yawDamp3 * om[1] * om[1] * Math.abs(om[1])); M[0] -= W.pitchDamp * om[0]; M[2] -= (W.rollDamp || 40) * om[2];

    // Collapse: a half folds when its angle of attack goes too low.
    for (let j = 0; j < 2; j++) {
      const al = aSum[j] / aN[j], bk = j ? c.br : c.bl;
      const lim = W.fold - 0.05 * Math.min(bk, 0.4);    // light brake makes the wing harder to fold
      if (al < lim && this.airspeed > 4) {
        if (this.fold[j] === 0 && this.col[j] < 0.12) this.colEvents++;
        this.fold[j] = Math.max(this.fold[j], clamp(0.35 + (lim - al) * W.foldGain, 0.35, 1));
      }
      if (this.col[j] < this.fold[j]) this.col[j] = Math.min(this.fold[j], this.col[j] + dt * 5);
      else if (this.fold[j]) this.fold[j] = 0;
      else if (al > 0.0) this.col[j] = Math.max(0, this.col[j] - dt * (W.reopen + (bk > 0.35 && bk < 0.85 ? 0.35 : 0)));
    }
    this.alpha = (aSum[0] + aSum[1]) / (aN[0] + aN[1]);
    this.g = load / (W.allUp * 9.81);

    const m = W.allUp, a = rotate(q, F);
    this.vel[0] += a[0] / m * dt; this.vel[1] += (a[1] / m - 9.81) * dt; this.vel[2] += a[2] / m * dt;
    for (let i = 0; i < 3; i++) this.pos[i] += this.vel[i] * dt;
    const mc = W.canopyMass + W.airMass, h2 = W.lineHeight ** 2, b2 = (W.projSpan / 2.97) ** 2;
    const I = [mc * h2 + 16, mc * b2 + 25, mc * (h2 - 6) + mc * b2 + 14];
    const g = [om[1] * om[2] * (I[2] - I[1]), om[2] * om[0] * (I[0] - I[2]), om[0] * om[1] * (I[1] - I[0])];
    for (let i = 0; i < 3; i++) om[i] = clamp(om[i] + (M[i] - g[i]) / I[i] * dt, -4, 4);
    const l = Math.hypot(...om);
    if (l > 1e-9) {
      const r = mulQ(q, axis(om[0] / l, om[1] / l, om[2] / l, l * dt)), k = Math.hypot(...r);
      this.q = r.map(e => e / k);
    }
  }
  get stalled() { let s = 0; for (const e of this.sep) s += e; return s / N; }
}
