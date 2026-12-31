// One flight from laid-out wing to the end: ground handling, the hand-over to the airborne
// model, touchdown, and the record used in the debrief.
import { Glider, attitude, rotate, clamp, smooth, WINGS, density } from './glider.js';

const HIP = 1.0, D2R = Math.PI / 180;

export class Flight {
  // o: { terrain, air, trees, x, z, heading (radians), seed }
  constructor(o) {
    Object.assign(this, o); this.wing = o.wing || WINGS.school;
    this.state = 'laid';                       // laid, ground, air, reserve, ended
    this.t = 0; this.v = 0; this.side = 0;
    this.pos = [o.x, o.terrain.height(o.x, o.z), o.z]; // feet
    this.psi = -1.5; this.psiD = 0;            // wing angle fore and aft: 0 overhead, minus = behind
    this.phi = 0; this.phiD = 0;               // lean: plus = right
    this.inflate = 0; this.support = 1; this.ua = 0;
    this.in = { run: 0, ws: 0, bl: 0, br: 0, bar: 0, ears: 0, reserve: false };
    this.glider = null; this.touch = null; this.outcome = null; this.standing = 0; this.overhead = 0;
    this.crooked = (((o.seed || 1) * 7919) % 13 - 6) / 6 * 0.25;
    this.log = { path: [], air: 0, max: -1e9, launchY: this.pos[1], gain: 0, low: 1e9, cols: 0, stalls: 0, aboveLaunch: 0, tries: 0, maxG: 1, turns: 0, turned: 0, spirals: 0, tp: 0, launchWind: null, lee: 0 };
    this.wind = [0, 0, 0];
  }
  get y() { return this.glider ? this.glider.pos[1] - HIP : this.pos[1]; }
  get p() { return this.glider ? this.glider.pos : [this.pos[0], this.pos[1] + HIP, this.pos[2]]; }
  get agl() { return this.y - this.terrain.height(this.p[0], this.p[2]); }
  get airborne() { return this.state === 'air' || this.state === 'reserve'; }
  // Attitude for drawing, whichever model is active.
  get q() { return this.glider ? this.glider.q : attitude(this.heading, -this.psi, this.phi); }
  get head() { return this.glider ? this.glider.heading : this.heading; }
  get vel() {
    if (this.glider) return this.glider.vel;
    const h = this.heading, f = [Math.sin(h), -Math.cos(h)];
    return [f[0] * this.v - f[1] * this.side, 0, f[1] * this.v + f[0] * this.side];
  }
  end(kind, detail = {}) { if (this.state !== 'ended') { this.last = this.state; this.state = 'ended'; this.outcome = { kind, ...detail }; } }

  // What was hit, how fast, and how far up: injury.js reads this.
  into(what) { const v = this.vel; return { hit: { what, speed: Math.hypot(v[0], v[1], v[2]), agl: Math.max(0, this.agl) } }; }

  step(dt) {
    if (this.state === 'ended') return;
    this.t += dt;
    if (this.state === 'laid' || this.state === 'ground') this.ground(dt); else if (this.state === 'air') this.fly(dt); else this.reserve(dt);
    const p = this.p, l = this.log;
    if (this.airborne) {
      const g = this.route?.[l.tp]; if (g && Math.hypot(p[0] - g.x, p[2] - g.z) < g.r) l.tp++;   // the next place to fly round
      l.air += dt; l.max = Math.max(l.max, this.y); l.low = Math.min(l.low, this.y); l.gain = Math.max(l.gain, this.y - l.low);
      if (this.y > l.launchY) l.aboveLaunch += dt;
      if (Math.abs(p[0]) > this.terrain.size / 2 - 120 || Math.abs(p[2]) > this.terrain.size / 2 - 120) this.end('away');
    }
    if (!l.path.length || this.t - l.path[l.path.length - 1][3] > 0.5) l.path.push([p[0], this.y, p[2], this.t, this.agl]);
  }

  ground(dt) {
    const g0 = this.wing, L = g0.lineHeight + 0.3, S = g0.flatArea, W = g0.allUp * 9.81;
    const c = this.in, rho = density(this.terrain.asl + this.pos[1]), h = this.heading, f = [Math.sin(h), -Math.cos(h)], r = [Math.cos(h), Math.sin(h)];
    const wingY = 1.4 + L * Math.max(0.1, Math.cos(this.psi)) * 0.75;
    const a = this.wind = this.air.at([this.pos[0], this.pos[1] + wingY, this.pos[2]]);
    const ua = this.ua = this.v - (a[0] * f[0] + a[2] * f[1]), us = this.side - (a[0] * r[0] + a[2] * r[1]);
    const slope = (this.terrain.height(this.pos[0] + f[0] * 3, this.pos[2] + f[1] * 3) - this.terrain.height(this.pos[0] - f[0] * 3, this.pos[2] - f[1] * 3)) / 6;
    const qS = 0.5 * rho * ua * Math.abs(ua) * S;
    if (this.state === 'laid') {
      this.psi = -1.5; this.psiD = 0; this.phi = 0; this.phiD = 0; this.inflate = Math.max(0, this.inflate - dt);
      if (!this.touch) this.heading += c.ws * 0.7 * dt;       // turn on the spot to choose a direction
      if (c.run && !this.touch) { this.state = 'ground'; this.log.tries++; this.phiD = this.crooked; }
    }
    const sym = (c.bl + c.br) / 2, up = clamp(1 - Math.abs(this.psi) / 1.1, 0, 1);
    if (this.state === 'ground') {
      this.inflate = clamp(this.inflate + dt * (ua > 1.6 ? 0.9 : -0.8), 0, 1);
      // The wing swings about the pilot. Air flow pulls it up and holds it; brakes pull it back.
      const eq = sym > 0.72 ? -1.6 : 0.05 - 0.62 * sym;
      const push = Math.max(0, qS) * 0.52 * clamp((eq - this.psi) / 0.9, -1, 1) * (0.45 + 0.55 * this.inflate);
      const m = 15;
      this.psiD += ((push + 4.1 * 9.81 * Math.sin(this.psi)) / (m * L) - 0.17 * Math.max(1, ua) * this.psiD - (this.dv || 0) / L * Math.cos(this.psi) * 0.5) * dt;
      this.psi += this.psiD * dt;
      if (this.psi < -1.5) { this.psi = -1.5; this.psiD = 0; if (!c.run || sym > 0.7) this.state = 'laid'; }
      // Sideways lean: unstable, so the pilot must move under it.
      const qn = clamp(qS / 360, 0, 2.5), lift = 1 - this.support;
      this.phiD += (qn * (0.62 * this.phi * (1 - 3.6 * lift) - 0.2 * us / Math.max(2, ua) * 3 + 1.5 * (c.br - c.bl)) - 1.25 * c.ws * (0.4 + 0.6 * up) - 1.0 * this.phiD) * dt;
      this.phi += this.phiD * dt; if (this.psi < -1.2) this.phi *= 1 - 0.6 * dt;
      if (this.psi > 0.8) return this.fell('front');
      if (Math.abs(this.phi) > 0.95 && this.psi > -1.1) return this.fell('side');
      if (Math.abs(this.psi) < 0.35 && Math.abs(this.phi) < 0.35 && this.inflate > 0.7) this.overhead += dt;
    }
    const drag = Math.max(0, qS) * (this.state === 'laid' ? 0.01 : (0.09 + 0.5 * Math.sin(this.psi) ** 2 * this.inflate + 0.18 * sym * up));
    const lift = Math.max(0, qS) * (0.6 + 0.6 * Math.min(sym, 0.6)) * up * this.inflate * Math.cos(this.phi);
    this.support = clamp(1 - lift / (W * Math.cos(Math.atan(slope))), 0, 1);
    const grip = Math.max(0.12, this.support);
    let F = -W * Math.sin(Math.atan(slope)) * 0.85 - drag;
    if (c.run) F += 430 * c.run * clamp(1 - this.v / 7.4, -0.2, 1) * grip;
    else F -= clamp(this.v * 6, -1, 1) * Math.min(620 * grip, Math.abs(this.v) * g0.allUp / dt * 0.6 + Math.abs(F));
    this.dv = clamp(F / g0.allUp, -7, 7); this.v += this.dv * dt;
    if (!c.run && Math.abs(this.v) < 0.12 && Math.abs(F) < 620 * grip) { this.v = 0; this.dv = 0; }
    const step = this.state === 'ground' ? c.ws * 1.7 : 0; this.side += (step - this.side) * Math.min(1, dt * 5);
    if (this.state === 'ground') this.heading += (c.ws * 0.16 + this.phi * 0.35 * clamp(this.v / 4, 0, 1)) * dt;
    this.pos[0] += (f[0] * this.v + r[0] * this.side) * dt; this.pos[2] += (f[1] * this.v + r[1] * this.side) * dt;
    const gy = this.terrain.height(this.pos[0], this.pos[2]); this.pos[1] = gy;
    if (this.support > 0.55 && this.v > 8.3) return this.end(this.touch ? 'fall' : 'tripped');
    this.dragT = this.v < -1.6 ? (this.dragT || 0) + dt : 0; if (this.dragT > 1.2) return this.end('dragged', { touch: this.touch });
    const hit = this.hitTree(this.p); if (hit) return this.end('tree', this.into(hit));

    if (!this.touch && this.state === 'ground' && this.support < 0.07 && Math.abs(this.psi) < 0.6) return this.lift(slope, f, r);
    if (this.touch) {
      this.standing = Math.abs(this.v) < 0.7 ? this.standing + dt : 0;
      if ((this.state === 'laid' && this.standing > 0.6) || this.standing > 6) this.end('landed', { touch: this.touch, wingDown: this.state === 'laid' });
    }
  }
  fell(why) {
    this.failed = why; this.failT = this.t; this.psi = -1.5; this.psiD = 0; this.phi = 0; this.phiD = 0; this.inflate = 0; this.state = 'laid';
    this.in.run = 0; this.needRelease = true;
    if (this.touch) this.end('landed', { touch: this.touch, wingDown: true });
  }
  lift(slope, f, r) {
    const g = this.glider = new Glider({ wing: this.wing, pos: [this.pos[0], this.pos[1] + HIP + 0.05, this.pos[2]], vel: [f[0] * this.v + r[0] * this.side, this.v * slope * 0.8, f[1] * this.v + r[1] * this.side], q: attitude(this.heading, -this.psi, this.phi) });
    g.om = [-this.psiD * 0.6, 0, -this.phiD * 0.6];
    this.state = 'air'; this.lastHead = g.heading;
    if (!this.log.launchWind) { this.log.launchWind = Math.hypot(this.wind[0], this.wind[2]) * 3.6; this.log.launchY = this.log.max = this.pos[1]; this.log.low = this.pos[1]; this.log.launchAt = [this.pos[0], this.pos[2]]; this.launchedAt = this.t; }
  }

  fly(dt) {
    const g = this.glider, c = this.in, l = this.log;
    if (c.reserve) { this.state = 'reserve'; this.resT = 0; this.resAgl = this.agl; return; }
    Object.assign(g.ctl, { bl: c.bl, br: c.br, ws: c.ws, bar: c.bar, ears: c.ears });
    const cols = g.colEvents;
    g.step(dt, p => this.air.at(p), this.terrain.asl); this.wind = g.wind;
    if (this.air.rotor > 0.3) l.lee += dt;
    if (g.colEvents > cols) { l.cols += g.colEvents - cols; this.justCollapsed = this.t; }
    if (g.stalled > 0.6 && !this.inStall && this.agl > 5) { l.stalls++; this.inStall = true; } if (g.stalled < 0.1) this.inStall = false;
    l.maxG = Math.max(l.maxG, this.t - this.launchedAt > 3 ? g.g : 1);
    let d = g.heading - this.lastHead; if (d > Math.PI) d -= 2 * Math.PI; if (d < -Math.PI) d += 2 * Math.PI; this.lastHead = g.heading;
    if (d * l.turned < 0 && Math.abs(d) > 0.004) l.turned = 0; l.turned += d; if (Math.abs(l.turned) > 2 * Math.PI) { l.turns++; l.turned = 0; }
    const hit = this.hitTree(g.pos); if (hit) return this.end('tree', this.into(hit));
    const gy = this.terrain.height(g.pos[0], g.pos[2]);
    if (g.pos[1] - HIP <= gy) this.touchdown(gy);
  }
  touchdown(gy) {
    const g = this.glider, n = this.terrain.normal(g.pos[0], g.pos[2]), v = g.vel;
    const vn = -(v[0] * n[0] + v[1] * n[1] + v[2] * n[2]), vh = Math.hypot(v[0], v[2]), bank = Math.abs(g.bank);
    const f = rotate(g.q, [0, 0, -1]), fwd = (v[0] * f[0] + v[2] * f[2]) / Math.max(0.1, Math.hypot(f[0], f[2]));
    const hop = this.t - this.launchedAt < 12 && gy > this.log.launchY - 14 && g.airspeed > 4;
    const w = Math.hypot(this.wind[0], this.wind[2]), into = w > 0.8 ? -(this.wind[0] * f[0] + this.wind[2] * f[2]) / w : 1;
    const t = { vn, vh, vt: Math.sqrt(Math.max(0, v[0] ** 2 + v[1] ** 2 + v[2] ** 2 - vn * vn)), fwd, bank: bank / D2R, lean: g.bank, into, wind: w * 3.6, x: g.pos[0], z: g.pos[2], brake: (g.ctl.bl + g.ctl.br) / 2, leg: this.legs };
    if (this.terrain.wet(g.pos[0], g.pos[2])) return this.end('water', { touch: t });
    if (bank > 0.7 || vn > 5.2 || g.col[0] + g.col[1] > 1.2 && vn > 3.5) return this.end('crash', { touch: t });
    if (vh > 8.6) return this.end('fall', { touch: t });
    // Back onto the feet, with the wing still flying above.
    this.pos = [g.pos[0], gy, g.pos[2]]; this.heading = g.heading; this.v = fwd; this.side = 0;
    this.psi = -g.pitch; this.psiD = -g.om[0] * 0.5; this.phi = g.bank * 0.7; this.phiD = 0; this.inflate = 1; this.support = 0.3; this.glider = null; this.state = 'ground';
    if (hop && vn < 2.6) return;
    if (vn > 3.2) return this.end('hard', { touch: t });
    this.touch = t; this.landedAt = this.t;
  }
  reserve(dt) {
    // Reserve parachute: about two seconds to open, then 5.5 m/s down, drifting with the wind.
    const g = this.glider, a = this.wind = this.air.at(g.pos); this.resT += dt;
    const o = smooth(1.2, 2.6, this.resT), k = Math.min(1, dt * (0.2 + 2.5 * o));
    g.vel[1] -= 9.81 * dt * (1 - o) * 0.35; const vt = [a[0], a[1] - 5.5, a[2]];
    for (let i = 0; i < 3; i++) { g.vel[i] += (vt[i] - g.vel[i]) * k; g.pos[i] += g.vel[i] * dt; }
    const u = g.heading + 0.3 * dt; g.q = attitude(u, -0.9 * o, 0.25 * Math.sin(this.t * 1.3) * o);
    const hit = this.hitTree(g.pos);
    if (g.pos[1] - HIP <= this.terrain.height(g.pos[0], g.pos[2]) || hit) this.end('reserve', { opened: this.resT > 2.4, ...(hit ? this.into(hit) : {}), touch: { vn: -g.vel[1], vh: Math.hypot(g.vel[0], g.vel[2]), x: g.pos[0], z: g.pos[2] } });
  }
  hitTree(p) { return this.trees ? this.trees.hit(p[0], p[1], p[2]) : false; }
}
