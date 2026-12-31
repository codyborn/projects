// Steering by leaning: watches where your face is, compares it with where you sat at the start, and turns that into weight shift.
// Everything runs on this computer. No picture is saved or sent.
const WIDE = 0.45, SHUT = 0.3;   // gap between the lips over the width of the mouth: a broad smile is about 0.25
const clamp = (v, a, b) => Math.min(b, Math.max(a, v)), N = 128;
const DEAD = 0.12, GONE = 0.7, SETTLE = 12;   // ignored part of a lean; seconds without a face before the weight goes back to the middle; looks averaged into a centre

// How far you lean, from -1 (left) to 1 (right). The camera sees you from the front, so your right is the left of its picture.
// `reach` is the head movement, in face widths, that counts as a full lean.
export function leanOf(face, centre, reach) {
  const raw = (centre.x - face.x) / centre.w / reach, m = Math.abs(raw);
  return m < DEAD ? 0 : Math.sign(raw) * Math.min(1, (m - DEAD) / (1 - DEAD));
}

export class Lean {
  constructor() { this.state = 'off'; this.value = 0; this.reach = 0.9; this.onbug = () => {}; this.error = ''; this.onchange = () => {}; this.video = Object.assign(document.createElement('video'), { muted: true, playsInline: true }); this.cv = Object.assign(document.createElement('canvas'), { width: N, height: N }); this.cx = this.cv.getContext('2d', { willReadFrequently: true }); }
  static get possible() { return !!navigator.mediaDevices?.getUserMedia; }
  get on() { return this.state === 'centre' || this.state === 'on' || this.state === 'lost'; }
  set(state, error = '') { if (state === this.state && error === this.error) return; this.state = state; this.error = error; this.onchange(); }

  async start() {   // call from a click
    if (this.on || this.state === 'asking') return; this.set('asking'); const run = this.run = {};
    try {
      const stream = await navigator.mediaDevices.getUserMedia({ audio: false, video: { facingMode: 'user', width: { ideal: 640 }, height: { ideal: 480 }, frameRate: { ideal: 30 } } });
      if (this.run !== run) { stream.getTracks().forEach(t => t.stop()); return; }   // switched off while the browser was asking
      this.stream = stream; stream.getVideoTracks()[0].onended = () => { if (this.stream === stream) this.stop('The camera stopped. Another app may be using it.'); };
      this.video.srcObject = stream; await this.video.play(); if (!this.find) this.find = await finder(); if (this.run !== run) return;
      this.face = null; this.shut = true; this.wide = 0; this.centre(); this.loop(run);
    } catch (e) {
      if (this.run !== run) return; const n = e?.name;
      this.stop(n === 'NotAllowedError' ? 'The browser did not let the game use the camera. If you just allowed it, press Turn on again. If not, the A and D keys do the same job.' : n === 'NotFoundError' ? 'No camera was found on this computer. The A and D keys do the same job.' : n === 'NotReadableError' ? 'The camera is busy. Close other apps that use it, then try again.' : 'The camera could not start here. The A and D keys do the same job.');
    }
  }
  stop(error = '') { this.run = null; this.stream?.getTracks().forEach(t => t.stop()); this.stream = null; this.video.srcObject = null; this.value = 0; this.face = null; this.set('off', error); }
  centre() { this.mid = null; this.seen = []; this.value = 0; this.last = performance.now(); this.set('centre'); }

  async loop(run) {
    while (this.run === run) {
      const t0 = performance.now();
      if (!document.hidden && this.video.readyState >= 2) { let f; try { f = await this.look(); } catch { if (this.run === run) this.stop('Reading the camera failed. The A and D keys do the same job.'); return; } if (this.run !== run) return; this.take(f); }
      await new Promise(r => setTimeout(r, Math.max(5, 40 - (performance.now() - t0))));
    }
  }
  // Looks near the last place first, where the face fills more of the small picture. Otherwise searches the whole view, then the middle of it.
  async look() {
    const V = this.video.videoWidth, H = this.video.videoHeight, f = this.face; let s, x, y;
    if (f) { s = clamp(f.w * 3, 90, Math.max(V, H)); x = f.x; y = f.y; } else { this.turn = !this.turn; s = this.turn ? Math.max(V, H) : Math.min(V, H); x = V / 2; y = H / 2; }
    this.cx.fillStyle = '#777'; this.cx.fillRect(0, 0, N, N); this.cx.drawImage(this.video, (s / 2 - x) * N / s, (s / 2 - y) * N / s, V * N / s, H * N / s);
    const faces = (await this.find(this.cx.getImageData(0, 0, N, N).data)).map(q => ({ x: x + (q.x - 0.5) * s, y: y + (q.y - 0.5) * s, w: (q.w + q.h) / 2 * s, tilt: q.tilt }));
    // With people behind you, keep the face being followed, or start with the biggest.
    return faces.sort(f ? (a, b) => Math.hypot(a.x - f.x, a.y - f.y) - Math.hypot(b.x - f.x, b.y - f.y) : (a, b) => b.w - a.w)[0] || null;
  }
  // Three times a second, in its own thread so steering never waits for it. A mouth has to be wide open twice in a row, then shut before the next bug.
  async checkMouth() {
    const now = performance.now(), f = this.face, run = this.run; if (this.measuring || now - (this.mouthAt || 0) < 330) return; this.measuring = true; this.mouthAt = now;
    try {
      this.mouth ??= await thread('./mouth-worker.js', async () => { const m = await import('./mouth.js'); return m.mouthOpen; });
      const M = 256, c = this.cv2 ??= Object.assign(document.createElement('canvas'), { width: M, height: M }), x = this.cx2 ??= c.getContext('2d', { willReadFrequently: true }), z = M / (f.w * 1.5);
      x.setTransform(1, 0, 0, 1, 0, 0); x.fillStyle = '#777'; x.fillRect(0, 0, M, M); x.translate(M / 2, M / 2); x.rotate(-f.tilt); x.scale(z, z); x.drawImage(this.video, -f.x, -f.y);
      const open = await this.mouth(x.getImageData(0, 0, M, M).data); if (this.run !== run) return; this.gap = open;
      if (open > WIDE) { if (++this.wide === 2 && this.shut) { this.shut = false; this.onbug(); } } else { this.wide = 0; if (open !== null && open < SHUT) this.shut = true; }
    } catch { this.mouthAt = Infinity; /* a joke is not worth an error */ } finally { this.measuring = false; }
  }
  take(f) {
    const now = performance.now();
    if (!f) { this.face = null; if (now - this.last > GONE * 1000) { this.value = 0; if (this.state !== 'centre') this.set('lost'); } return; }
    // Smooth more when still, less when moving, so the weight neither trembles nor lags.
    const o = this.face, k = o && now - this.last < 400 ? clamp(Math.abs(f.x - o.x) / f.w * 6, 0.3, 1) : 1; this.last = now;
    this.face = o ? { x: o.x + (f.x - o.x) * k, y: f.y, w: o.w + (f.w - o.w) * 0.3, tilt: f.tilt } : f;
    if (this.state === 'centre') { this.seen.push(f); if (this.seen.length < SETTLE) return; const s = this.seen.map(a => a.x).sort((a, b) => a - b), w = this.seen.map(a => a.w).sort((a, b) => a - b), m = SETTLE >> 1; this.mid = { x: s[m], w: w[m] }; }
    this.value = leanOf(this.face, this.mid, this.reach); this.set('on'); this.checkMouth();
  }
}

const finder = () => thread('./face-worker.js', async () => (await import('./face.js')).findFaces);
// Runs a detector in its own thread, or in this one where that is not allowed.
async function thread(file, here) {
  try {
    const w = new Worker(new URL(file, import.meta.url), { type: 'module' }); let got, bad;
    const next = () => new Promise((r, j) => { got = r; bad = j; }); w.onmessage = e => got(e.data); w.onerror = e => bad(e);
    await Promise.race([next(), new Promise((r, j) => setTimeout(() => j(new Error('slow')), 8000))]).catch(e => { w.terminate(); throw e; });
    return d => { const p = next(); w.postMessage(d, [d.buffer]); return p; };
  } catch { const f = await here(); return async d => f(d); }
}
