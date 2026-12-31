// The shared look of the game: colour grade, sunlit haze, cloud shadows, water, and moving grass.
// Every material reads the same light and sky values from LIGHT, so all parts of a scene agree.
import * as THREE from 'three';

export const MAXC = 10;
export const LIGHT = {
  uSun: { value: new THREE.Vector3(0, 1, 0) }, uSunCol: { value: new THREE.Color(1, 0.9, 0.7) }, uSkyLow: { value: new THREE.Color() }, uSkyTop: { value: new THREE.Color() },
  uMist: { value: 0 }, uBake: { value: null }, uBakeK: { value: new THREE.Vector2(6400, 0) }, uFine: { value: 1 }, uNear: { value: new THREE.Vector2(0, 0) }, uTime: { value: 0 }, uWind: { value: new THREE.Vector2(1, 0) }, uBare: { value: new THREE.Vector4(0, 0, 0, 0) }, uClouds: { value: Array.from({ length: MAXC }, () => new THREE.Vector4(0, 0, 1, 0)) },
};
export const share = s => Object.assign(s.uniforms, LIGHT);
THREE.Material.prototype.onBeforeCompile = share;

const C = THREE.ShaderChunk;
C.tonemapping_pars_fragment += `
vec3 pgGrade(vec3 c) { // a little more colour, cool shadows, warm highlights
  float l = dot(c, vec3(0.2126, 0.7152, 0.0722)); c = max(vec3(0.0), mix(vec3(l), c, 1.07));
  return c * mix(vec3(0.94, 0.985, 1.13), vec3(1.035, 1.0, 0.95), smoothstep(0.0, 0.42, l));
}`;
C.tonemapping_fragment = '#ifdef TONE_MAPPING\n gl_FragColor.rgb = pgGrade(toneMapping(gl_FragColor.rgb));\n#endif';
C.fog_pars_vertex = '#ifdef USE_FOG\n varying vec3 vFogRay;\n#endif';
C.fog_vertex = '#ifdef USE_FOG\n vFogRay = transpose(mat3(viewMatrix)) * mvPosition.xyz;\n#endif';
C.fog_pars_fragment = '#ifdef USE_FOG\n uniform vec3 fogColor, uSun, uSunCol, uSkyTop; uniform float fogNear, fogFar, uMist; varying vec3 vFogRay;\n#endif';
// Distance haze, plus a thin layer that is denser low in the valley. It takes the sun's colour when you look towards the sun.
C.fog_fragment = `#ifdef USE_FOG
  float fD = length(vFogRay); vec3 fR = vFogRay / max(fD, 0.001); float fF = smoothstep(fogNear, fogFar, fD);
  float fY = max(cameraPosition.y, 0.0) * 0.006, fE = vFogRay.y * 0.006, fL = abs(fE) < 0.01 ? exp(-fY) : (exp(-fY) - exp(-max(fY + fE, 0.0))) / fE;
  fF = 1.0 - (1.0 - fF) * exp(-uMist * fD * abs(fL));
  float fS = pow(max(dot(fR, uSun), 0.0), 6.0);
  vec3 fC = mix(fogColor * vec3(0.62, 0.8, 1.06), mix(fogColor, uSkyTop, 0.7 * smoothstep(0.0, 0.2, fR.y)), fF * fF) + uSunCol * fS * 0.26; // high up the haze is as blue as the sky behind it
  #ifdef TONE_MAPPING
    fC = pgGrade(toneMapping(fC));
  #endif
  gl_FragColor.rgb = mix(gl_FragColor.rgb, linearToOutputTexel(vec4(fC, 1.0)).rgb, fF);
#endif`;

// Leaves, grass and nylon let light through when the sun is behind them.
export const glow = (k, p = 4, lit = '1.0') => `outgoingLight += diffuseColor.rgb * uSunCol * ${lit} * pow(max(dot(normalize(vFogRay), uSun), 0.0), ${p.toFixed(1)}) * ${k.toFixed(2)};\n#include <opaque_fragment>`;

export const SHADE = `uniform vec4 uClouds[${MAXC}];
float cloudShade(vec2 p, float n) { float s = 0.0; for (int i = 0; i < ${MAXC}; i++) { vec4 c = uClouds[i]; if (c.w > 0.0) s = max(s, c.w * (1.0 - smoothstep(0.45, 1.1, distance(p, c.xy) / c.z + n))); } return s; }`;

// What the sun map says about a spot: x = sun past the hills, y = sun past the trees, z = how open it is. See sunmap.js.
export const BAKE = `uniform sampler2D uBake; uniform vec2 uBakeK, uNear;
vec3 sunMap(vec2 p) { vec2 q = p / uBakeK.x + 0.5; vec2 e = abs(q - 0.5); return mix(vec3(1.0), texture2D(uBake, q).rgb, uBakeK.y * (1.0 - smoothstep(0.485, 0.5, max(e.x, e.y)))); }`;

const WAVES = `
vec3 waveN(vec2 p, float t, float fade) {
  vec2 q = p + vec2(3.1 * sin(p.y * 0.083 + 1.7 * sin(p.x * 0.021)) + 1.1 * sin(p.y * 0.31 + p.x * 0.05), 2.6 * sin(p.x * 0.071 + 1.3 * sin(p.y * 0.033)));
  float a = cos(q.x * 0.31 - t * 1.5 + sin(q.y * 0.07) * 2.0) + 0.6 * cos(q.x * 0.83 + q.y * 0.36 - t * 2.4) + 0.5 * cos(q.x * 1.9 - q.y * 0.9 - t * 3.1);
  float b = 0.7 * cos(q.y * 0.42 + q.x * 0.21 - t * 1.3) + 0.5 * cos(q.y * 1.13 - q.x * 0.5 - t * 2.9) + 0.45 * cos(q.y * 2.3 + q.x * 0.7 + t * 2.2);
  return normalize(vec3(a * 0.05 * fade, 1.0, b * 0.05 * fade));
}`;
// Stylised water: it mirrors the sky, glitters under the sun, and turns turquoise with foam where it is shallow.
export function waterMaterial({ shore = null, size = 1, deep = 0x0b3a5e, shallow = 0x2fb3ad, calm = 1, caps = 0 } = {}) {
  const m = new THREE.MeshBasicMaterial({ transparent: !!shore, side: THREE.DoubleSide }), D = new THREE.Color(deep), S = new THREE.Color(shallow);
  m.onBeforeCompile = s => {
    share(s); Object.assign(s.uniforms, { uDeep: { value: D }, uShallow: { value: S }, uShore: { value: shore }, uSize: { value: size } });
    s.vertexShader = s.vertexShader.replace('#include <common>', '#include <common>\nvarying vec3 vW;').replace('#include <begin_vertex>', '#include <begin_vertex>\nvW = position;');
    s.fragmentShader = s.fragmentShader.replace('#include <common>', `#include <common>\nvarying vec3 vW; uniform float uTime, uSize; uniform vec3 uDeep, uShallow, uSkyLow; uniform sampler2D uShore;${SHADE}${WAVES}`)
      .replace('#include <opaque_fragment>', `
      float dd = length(vFogRay); vec3 ray = vFogRay / dd, N = waveN(vW.xz, uTime, (1.0 - 0.75 * smoothstep(80.0, 2500.0, dd)) * ${calm.toFixed(2)});
      ${shore ? 'vec2 su = vW.xz / uSize + 0.5; float dep = any(greaterThan(abs(su - 0.5), vec2(0.498))) ? 26.0 : texture2D(uShore, su).r * 26.0;' : 'float dep = 5.0;'}
      vec3 R = reflect(ray, N); R.y = abs(R.y); float fr = 0.03 + 0.8 * pow(1.0 - max(dot(-ray, N), 0.0), 4.0);
      vec3 sky = mix(uSkyLow, uSkyTop, clamp(R.y * 1.7, 0.0, 1.0)), body = mix(uShallow, uDeep, smoothstep(0.0, 15.0, dep)) * (1.0 - 0.45 * cloudShade(vW.xz, 0.0));
      outgoingLight = mix(body, sky, fr);
      float sp = max(dot(R, uSun), 0.0); outgoingLight += uSunCol * (pow(sp, mix(420.0, 90.0, smoothstep(100.0, 2500.0, dd))) * 2.2 + pow(sp, 14.0) * 0.12);
      ${shore ? `float wob = sin(vW.z * 0.09 + 1.6 * sin(vW.x * 0.05)) * 0.5 + sin(vW.z * 0.31) * 0.2, w = sin(dep * 2.6 + uTime * 0.75 + wob * 2.0);
      float foam = smoothstep(0.55, 0.95, w) * smoothstep(3.6, 0.6, dep) + smoothstep(0.75, 0.15, dep + 0.25 * wob); outgoingLight = mix(outgoingLight, vec3(0.93, 0.97, 0.98), clamp(foam, 0.0, 1.0) * 0.85);
      diffuseColor.a = mix(0.45, 0.98, smoothstep(0.0, 6.0, dep));` : ''}
      ${caps ? `float row = vW.x * 0.33 - uTime * 0.9 + 1.6 * sin(vW.z * 0.06) + 0.7 * sin(vW.z * 0.21 + vW.x * 0.02), cap = pow(max(0.0, sin(row)), 14.0) * smoothstep(0.62, 0.95, sin(vW.z * 0.113 + floor(row / 6.2832) * 2.4) * sin(vW.x * 0.031 + vW.z * 0.017 - uTime * 0.12)); outgoingLight += 0.5 * cap * smoothstep(4.0, 9.0, dep) * (1.0 - smoothstep(250.0, 1500.0, dd));` : ''}
      #include <opaque_fragment>`);
  };
  m.customProgramCacheKey = () => `water${!!shore}${calm}${caps}`; return m;
}

// Grass tufts and wild flowers around the pilot, when low. They bend with the wind that blows there.
const hash = (i, j, k) => { let h = Math.imul(i, 374761393) + Math.imul(j, 668265263) + Math.imul(k, 1274126177) | 0; h = Math.imul(h ^ h >>> 13, 1274126177); return ((h ^ h >>> 16) >>> 0) / 4294967296; };
export class Grass {
  constructor(scene, t, kind) {
    this.t = t; this.kind = kind; this.step = 0.95; this.n = 76; this.at = [1e9, 1e9];
    const blades = [], tone = []; for (let b = 0; b < 7; b++) { const a = b * 2.4, r = 0.1 + 0.22 * hash(b, 1, 1), x = Math.cos(a) * r, z = Math.sin(a) * r, w = 0.035, h = 0.3 + 0.28 * hash(b, 2, 2), lx = x + Math.cos(a * 1.7) * 0.13, lz = z + Math.sin(a * 1.7) * 0.13; blades.push(x - w, 0, z, x + w, 0, z, lx, h, lz); tone.push(0.5, 0.5, 0.5, 0.5, 0.5, 0.5, 1.35, 1.35, 1.15); }
    const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(blades, 3)); g.setAttribute('normal', new THREE.Float32BufferAttribute(blades.map((_, i) => i % 3 === 1 ? 1 : 0), 3)); g.setAttribute('color', new THREE.Float32BufferAttribute(tone, 3));
    const fp = [], fc = [], stem = (a, b, c, k) => { fp.push(...a, ...b, ...c); for (let i = 0; i < 3; i++) fc.push(...k); }; stem([-0.012, 0, 0], [0.012, 0, 0], [0, 0.4, 0], [0.12, 0.3, 0.08]);
    for (let i = 0; i < 6; i++) { const a = i / 6 * 6.283, b = a + 0.85, r = 0.085; stem([0, 0.4, 0], [Math.cos(b) * r, 0.44, Math.sin(b) * r], [Math.cos(a) * r, 0.44, Math.sin(a) * r], [1, 1, 1]); }
    const f = new THREE.BufferGeometry(); f.setAttribute('position', new THREE.Float32BufferAttribute(fp, 3)); f.setAttribute('normal', new THREE.Float32BufferAttribute(fp.map((_, i) => i % 3 === 1 ? 1 : 0), 3)); f.setAttribute('color', new THREE.Float32BufferAttribute(fc, 3));
    const mat = new THREE.MeshLambertMaterial({ vertexColors: true, side: THREE.DoubleSide }), R = this.R = this.step * this.n / 2;
    mat.onBeforeCompile = s => {
      share(s); s.vertexShader = s.vertexShader.replace('#include <common>', '#include <common>\nuniform float uTime; uniform vec2 uWind; uniform vec4 uBare; varying float vLit;' + BAKE).replace('#include <begin_vertex>', `#include <begin_vertex>
        vec3 gp = instanceMatrix[3].xyz; vec3 gm = sunMap(gp.xz); vLit = gm.x * mix(1.0, gm.y, smoothstep(30.0, 60.0, distance(gp.xz, uNear))); transformed *= 1.0 - smoothstep(${(R * 0.55).toFixed(1)}, ${(R * 0.97).toFixed(1)}, distance(gp.xz, cameraPosition.xz)); transformed *= mix(1.0, smoothstep(uBare.z, uBare.z + 1.5, distance(gp.xz, uBare.xy)), uBare.w); // pressed flat under a laid out wing`).replace('#include <project_vertex>', `
        vec4 mvPosition = instanceMatrix * vec4(transformed, 1.0); float gb = position.y * position.y, gw = length(uWind); mvPosition.xz += uWind * gb * (0.05 + 0.05 * sin(uTime * (2.0 + gw * 0.25) - dot(gp.xz, uWind) * 0.35 / max(gw, 0.5) + gp.z * 0.2));
        mvPosition = modelViewMatrix * mvPosition; gl_Position = projectionMatrix * mvPosition;`);
      s.fragmentShader = s.fragmentShader.replace('#include <common>', '#include <common>\nvarying float vLit;').replace('#include <normal_fragment_begin>', '#include <normal_fragment_begin>\nnormal = normalize(vNormal);').replace('#include <aomap_fragment>', '#include <aomap_fragment>\nreflectedLight.directDiffuse *= vLit;').replace('#include <opaque_fragment>', glow(0.55, 4, 'vLit'));
    };
    this.g = new THREE.InstancedMesh(g, mat, this.n * this.n); this.f = new THREE.InstancedMesh(f, mat, 900); for (const m of [this.g, this.f]) { m.frustumCulled = false; m.receiveShadow = true; m.instanceMatrix.setUsage(THREE.DynamicDrawUsage); m.setColorAt(0, new THREE.Color()); scene.add(m); }
  }
  update(cam) {
    const t = this.t, on = cam.y - t.height(cam.x, cam.z) < 32; this.g.visible = this.f.visible = on; if (!on || Math.hypot(cam.x - this.at[0], cam.z - this.at[1]) < 4) return;
    this.at = [cam.x, cam.z]; const S = this.step, n = this.n, ci = Math.round(cam.x / S), cj = Math.round(cam.z / S), M = new THREE.Matrix4(), c = new THREE.Color(); let k = 0, q = 0; const K = this.kind;
    for (let j = -n / 2; j < n / 2; j++) for (let i = -n / 2; i < n / 2; i++) {
      if (i * i + j * j > n * n / 4) continue; const a = ci + i, b = cj + j, r = hash(a, b, 1), x = (a + r) * S, z = (b + hash(a, b, 2)) * S, h = t.height(x, z); if (h < K.min || h > K.max) continue;
      if (t.sample(t.cover, x, z) > 0.6 || Math.abs(t.height(x + 2, z) - h) + Math.abs(t.height(x, z + 2) - h) > 1.8) continue;
      const patch = Math.sin(x * 0.11 + 2 * Math.sin(z * 0.07)) * Math.sin(z * 0.13 + 1.3 * Math.sin(x * 0.05)), s = 0.6 + 0.6 * hash(a, b, 3) + 0.25 * patch, e = hash(a, b, 4) * 6.28, cs = Math.cos(e) * s, sn = Math.sin(e) * s;
      M.set(cs, 0, sn, x, 0, s, 0, h - 0.02, -sn, 0, cs, z, 0, 0, 0, 1); const y = hash(a, b, 5);
      if (K.flowers && q < 900 && y > 0.93 - 0.1 * patch) { this.f.setMatrixAt(q, M); this.f.setColorAt(q++, c.set(K.flowers[Math.floor(hash(a >> 3, b >> 3, 6) * 2 + hash(a, b, 7) * (K.flowers.length - 1)) % K.flowers.length])); }
      this.g.setMatrixAt(k, M); c.set(K.a).lerp(C2.set(K.b), 0.5 + 0.35 * patch + 0.3 * (y - 0.5)); this.g.setColorAt(k++, c);
    }
    this.g.count = k; this.f.count = q; for (const m of [this.g, this.f]) { m.instanceMatrix.needsUpdate = true; m.instanceColor.needsUpdate = true; }
  }
}
const C2 = new THREE.Color();
