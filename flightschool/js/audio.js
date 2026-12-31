// Sound carries real flying information: wind in the ears gives airspeed, the vario gives climb.
import { clamp } from './glider.js';
export class Sound {
  start() {
    if (this.ctx) { this.ctx.resume(); return; }
    const A = window.AudioContext || window.webkitAudioContext; if (!A) return;
    const c = this.ctx = new A(), len = c.sampleRate * 3, b = c.createBuffer(1, len, c.sampleRate), d = b.getChannelData(0); let l = 0;
    for (let i = 0; i < len; i++) { l = l * 0.96 + (Math.random() * 2 - 1) * 0.04; d[i] = l * 6; }
    const n = c.createBufferSource(); n.buffer = b; n.loop = true; this.f = c.createBiquadFilter(); this.f.type = 'bandpass'; this.f.Q.value = 0.6; this.g = c.createGain(); this.g.gain.value = 0; this.out = c.createGain(); this.out.gain.value = this.muted ? 0 : 1; n.connect(this.f).connect(this.g).connect(this.out).connect(c.destination); n.start(); this.next = 0;
  }
  mute(m) { this.muted = m; if (this.out) this.out.gain.setTargetAtTime(m ? 0 : 1, this.ctx.currentTime, 0.05); }
  tone(f, dur, vol = 0.05, type = 'sine', at = 0) { const c = this.ctx; if (!c) return; const o = c.createOscillator(), g = c.createGain(), t = c.currentTime + at; o.type = type; o.frequency.value = f; g.gain.setValueAtTime(0, t); g.gain.linearRampToValueAtTime(vol, t + 0.012); g.gain.setValueAtTime(vol, t + dur - 0.02); g.gain.linearRampToValueAtTime(0, t + dur); o.connect(g).connect(this.out); o.start(t); o.stop(t + dur + 0.02); }
  flap() { if (!this.ctx) return; for (let i = 0; i < 5; i++) this.tone(70 + Math.random() * 60, 0.06, 0.12, 'square', i * 0.07); }
  update(airspeed, climb, airborne, quiet) {
    if (!this.ctx) return; const t = this.ctx.currentTime, v = clamp(airspeed / 14, 0, 2);
    this.g.gain.setTargetAtTime(quiet ? 0 : 0.03 + v * v * 0.3, t, 0.15); this.f.frequency.setTargetAtTime(220 + v * 620, t, 0.15);
    if (!airborne || quiet) return;
    if (climb > 0.15 && t > this.next) { const p = clamp(0.62 - climb * 0.1, 0.16, 0.62); this.tone(520 + climb * 170, p * 0.5, 0.045); this.next = t + p; }
    else if (climb < -2.6 && t > this.next) { this.tone(260 + climb * 14, 0.5, 0.035, 'triangle'); this.next = t + 0.52; }
  }
}
