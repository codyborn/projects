// The last touch on each picture: a soft bloom on bright things, sun rays past the wing and the peaks, and darker corners.
// It copies the finished picture, works at an eighth of its size, and lays the result on top. If it is off, the game looks the same without the glow.
import * as THREE from 'three';

const VS = 'varying vec2 v; void main(){ v = position.xy * 0.5 + 0.5; gl_Position = vec4(position.xy, 0.0, 1.0); }';
const pass = (uniforms, body, more = {}) => new THREE.ShaderMaterial({ uniforms, vertexShader: VS, fragmentShader: 'varying vec2 v;' + body, depthTest: false, depthWrite: false, toneMapped: false, fog: false, ...more });
const u = value => ({ value });
export class Glow {
  constructor(renderer) {
    this.r = renderer; this.on = true; this.size = new THREE.Vector2(); this.sun = new THREE.Vector3(); this.cam = new THREE.Camera();
    this.quad = new THREE.Mesh(new THREE.BufferGeometry().setAttribute('position', new THREE.Float32BufferAttribute([-1, -1, 0, 3, -1, 0, -1, 3, 0], 3))); this.quad.frustumCulled = false; this.scene = new THREE.Scene(); this.scene.add(this.quad);
    const rt = () => new THREE.WebGLRenderTarget(4, 4, { depthBuffer: false }); this.a = rt(); this.b = rt(); this.rays = rt();
    // Bright parts go to rgb. Alpha keeps the bright sky around the sun, which is what the rays are made of.
    this.pick = pass({ t: u(null), px: u(new THREE.Vector2()), s: u(new THREE.Vector4()) }, `uniform sampler2D t; uniform vec2 px; uniform vec4 s; void main(){ vec3 c = vec3(0.0); for (int i = 0; i < 4; i++) for (int j = 0; j < 4; j++) c += texture2D(t, v + (vec2(float(i), float(j)) - 1.5) * 2.0 * px).rgb; c /= 16.0;
      float l = max(c.r, max(c.g, c.b)), lo = min(c.r, min(c.g, c.b)); vec2 d = (v - s.xy) * vec2(s.w, 1.0); gl_FragColor = vec4(c * smoothstep(0.7, 1.0, l), s.z * smoothstep(0.62, 0.92, lo) * smoothstep(0.42, 0.0, length(d))); }`);
    this.blur = pass({ t: u(null), px: u(new THREE.Vector2()) }, `uniform sampler2D t; uniform vec2 px; void main(){ vec4 c = texture2D(t, v) * 0.16; c += (texture2D(t, v + px * 1.45) + texture2D(t, v - px * 1.45)) * 0.2; c += (texture2D(t, v + px * 3.4) + texture2D(t, v - px * 3.4)) * 0.13; c += (texture2D(t, v + px * 5.4) + texture2D(t, v - px * 5.4)) * 0.065; c += (texture2D(t, v + px * 7.6) + texture2D(t, v - px * 7.6)) * 0.025; gl_FragColor = c; }`);
    this.streak = pass({ t: u(null), s: u(new THREE.Vector4()) }, `uniform sampler2D t; uniform vec4 s; void main(){ vec2 st = (s.xy - v) / 26.0; float n = fract(sin(dot(gl_FragCoord.xy, vec2(12.99, 78.23))) * 43758.5), a = 0.0, w = 1.0; vec2 p = v + st * n; for (int i = 0; i < 26; i++) { a += texture2D(t, p).a * w; w *= 0.985; p += st; } gl_FragColor = vec4(vec3(a / 26.0), 1.0); }`);
    this.lay = pass({ t: u(null), r: u(null), k: u(new THREE.Vector3()) }, `uniform sampler2D t, r; uniform vec3 k; void main(){ vec3 b = texture2D(t, v).rgb * 0.3; float s = 0.0; vec2 e = 0.75 / vec2(textureSize(r, 0)); for (int i = -1; i <= 1; i += 2) for (int j = -1; j <= 1; j += 2) s += texture2D(r, v + vec2(float(i), float(j)) * e).r; vec3 c = b + k * s * 0.25; vec2 q = v - 0.5;
      float edge = 1.0 - 0.26 * smoothstep(0.16, 0.62, dot(q, q)); gl_FragColor = vec4(c, edge * (1.0 - 0.8 * max(c.r, max(c.g, c.b)))); }`,
      { transparent: true, blending: THREE.CustomBlending, blendSrc: THREE.OneFactor, blendDst: THREE.SrcAlphaFactor, blendSrcAlpha: THREE.ZeroFactor, blendDstAlpha: THREE.OneFactor });
  }
  draw(mat, to) { this.quad.material = mat; this.r.setRenderTarget(to); this.r.render(this.scene, this.cam); }
  // dir: towards the sun. rays: 0 to 1, how clear the air around the sun is. col: colour of the sun.
  render(cam, dir, col, rays) {
    if (!this.on) return; const { r, size } = this; r.getDrawingBufferSize(size); const w = size.x, h = size.y, sw = Math.max(1, w >> 3), sh = Math.max(1, h >> 3);
    if (!this.copy || this.copy.image.width !== w || this.copy.image.height !== h) { this.copy?.dispose(); this.copy = new THREE.FramebufferTexture(w, h); this.copy.minFilter = this.copy.magFilter = THREE.LinearFilter; this.copy.generateMipmaps = false; for (const t of [this.a, this.b, this.rays]) t.setSize(sw, sh); }
    const s = this.sun.copy(dir).transformDirection(cam.matrixWorldInverse), ahead = -s.z, was = [r.autoClear, r.info.autoReset, r.shadowMap.autoUpdate]; s.copy(dir).multiplyScalar(1000).add(cam.position).project(cam); const x = s.x * 0.5 + 0.5, y = s.y * 0.5 + 0.5;
    const seen = ahead > 0.15 ? rays * Math.min(1, (ahead - 0.15) * 4) * Math.max(0, 1 - Math.max(0, Math.abs(x - 0.5) - 0.5, Math.abs(y - 0.5) - 0.5) * 2.5) : 0;
    r.autoClear = false; r.info.autoReset = false; r.shadowMap.autoUpdate = false; r.copyFramebufferToTexture(this.copy);
    this.pick.uniforms.t.value = this.copy; this.pick.uniforms.px.value.set(1 / w, 1 / h); this.pick.uniforms.s.value.set(x, y, seen, w / h); this.draw(this.pick, this.a);
    if (seen > 0.01) { this.streak.uniforms.t.value = this.a.texture; this.streak.uniforms.s.value.set(x, y, 0, 0); this.draw(this.streak, this.rays); }
    this.blur.uniforms.t.value = this.a.texture; this.blur.uniforms.px.value.set(1 / sw, 0); this.draw(this.blur, this.b); this.blur.uniforms.t.value = this.b.texture; this.blur.uniforms.px.value.set(0, 1 / sh); this.draw(this.blur, this.a);
    const k = this.lay.uniforms; k.t.value = this.a.texture; k.r.value = this.rays.texture; k.k.value.set(col.r, col.g, col.b).multiplyScalar(seen > 0.01 ? 0.75 : 0); this.draw(this.lay, null);
    [r.autoClear, r.info.autoReset, r.shadowMap.autoUpdate] = was;
  }
}
