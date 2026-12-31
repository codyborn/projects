// Builds the visible world: ground, forest, village, sky, clouds, wind socks and smoke.
import * as THREE from 'three';
import { clamp, smooth } from './glider.js';
import { GN, FIELD, HILL, HILL_LZ, FLAT, noise2, fbm, riverX as valleyRiver, roadX, rawHeight } from './terrain.js';
import { LOOKS } from './looks.js';
import { LIGHT, MAXC, SHADE, BAKE, share, glow, waterMaterial, Grass } from './style.js';
import { SunMap } from './sunmap.js';

const rand = (s => () => { s = (Math.imul(s, 1664525) + 1013904223) >>> 0; return s / 4294967296; })(42);
const lerp = (a, b, t) => a + (b - a) * t;
const mix = (a, b, t) => [lerp(a[0], b[0], t), lerp(a[1], b[1], t), lerp(a[2], b[2], t)];

export function puffTexture(size = 128) {
  const c = document.createElement('canvas'); c.width = c.height = size; const g = c.getContext('2d'), im = g.createImageData(size, size);
  for (let y = 0; y < size; y++) for (let x = 0; x < size; x++) {
    const u = x / size * 2 - 1, v = y / size * 2 - 1, r = Math.hypot(u, v), n = fbm(u * 2.6 + 9, v * 2.6, 4);
    const a = smooth(1, 0.35, r + n * 0.75) * smooth(1, 0.8, r), k = (y * size + x) * 4;
    im.data[k] = im.data[k + 1] = im.data[k + 2] = 255; im.data[k + 3] = a * 255;
  }
  g.putImageData(im, 0, 0); return new THREE.CanvasTexture(c);
}

// Cumulus puffs as heaps of round lumps with a crinkled skin. The picture holds which way the skin faces, and the sun lights it live.
let puffs;
function cloudTextures() {
  const N = 192; return puffs ??= [1, 2, 3].map(seed => {
    const B = [[0, -0.05, 0.46]], Z = new Float32Array(N * N), out = new Uint8Array(N * N * 4), at = (x, y) => Z[clamp(y, 0, N - 1) * N + clamp(x, 0, N - 1)];
    for (let i = 0; i < 26; i++) { const a = rand() * 6.283, d = 0.2 + Math.sqrt(rand()) * 0.42; B.push([Math.cos(a) * d, Math.sin(a) * d * 0.8, (0.13 + rand() * 0.2) * (1.15 - d * 0.5)]); }
    for (let y = 0; y < N; y++) for (let x = 0; x < N; x++) {
      const w = fbm(x / 26 + seed * 9, y / 26, 3), u = x / N * 2 - 1 + 0.12 * w, v = 1 - y / N * 2 + 0.12 * fbm(x / 21 + 40, y / 21 + seed * 7, 3); let z = 0;
      for (const [bx, by, br] of B) { const q = br * br - (u - bx) ** 2 - (v - by) ** 2; if (q > 0) z = Math.max(z, Math.sqrt(q)); }
      Z[y * N + x] = z ? Math.max(0, z + 0.05 * w + 0.022 * (0.5 - Math.abs(noise2(x / 12 + seed, y / 12)))) : 0;
    }
    for (let y = 0; y < N; y++) for (let x = 0; x < N; x++) {
      const k = (y * N + x) * 4, z = at(x, y), e = 5 / N * 2, nx = (at(x - 5, y) - at(x + 5, y) + at(x - 2, y) - at(x + 2, y)) / (2.8 * e), ny = (at(x, y + 5) - at(x, y - 5) + at(x, y + 2) - at(x, y - 2)) / (2.8 * e), l = Math.hypot(nx, ny, 1), r = Math.hypot(x / N * 2 - 1, y / N * 2 - 1);
      out[k] = (nx / l * 0.5 + 0.5) * 255; out[k + 1] = (ny / l * 0.5 + 0.5) * 255; out[k + 2] = clamp(z / 0.6, 0, 1) * 255; out[k + 3] = smooth(0, 0.52, z) * smooth(1, 0.78, r) * 245;
    }
    // The first row of a data texture is its bottom edge, so turn the picture over.
    const up = new Uint8Array(out.length); for (let y = 0; y < N; y++) up.set(out.subarray(y * N * 4, (y + 1) * N * 4), (N - 1 - y) * N * 4);
    const t = new THREE.DataTexture(up, N, N); t.magFilter = THREE.LinearFilter; t.minFilter = THREE.LinearMipmapLinearFilter; t.generateMipmaps = true; t.needsUpdate = true; return t;
  });
}
function cloudMaterial(map) {
  const m = new THREE.SpriteMaterial({ map, transparent: true, depthWrite: false, rotation: (rand() - 0.5) * 0.5 });
  m.onBeforeCompile = s => {
    share(s); s.fragmentShader = s.fragmentShader.replace('#include <common>', '#include <common>\nuniform vec3 uSkyLow;').replace('#include <map_fragment>', `
      vec4 cl = texture2D(map, vMapUv); vec2 nn = cl.rg * 2.0 - 1.0; vec3 cn = normalize(vec3(nn * 0.62, 0.62)), sv = normalize((viewMatrix * vec4(uSun, 0.0)).xyz), uv3 = normalize((viewMatrix * vec4(0.0, 1.0, 0.0, 0.0)).xyz);
      float lit = smoothstep(-0.55, 0.95, dot(cn, sv)), sky = 0.5 + 0.5 * dot(cn, uv3), back = pow(max(dot(normalize(vFogRay), uSun), 0.0), 5.0), rim = back * (1.0 - cl.b) * (1.0 - cl.b);
      vec3 shade = mix(mix(uSkyTop, vec3(0.62), 0.55), uSkyLow, 0.25 + 0.5 * sky) * (0.6 + 0.34 * sky), sunny = mix(vec3(1.0), uSunCol, 0.55) * 1.06;
      diffuseColor.rgb *= mix(shade, sunny, lit * (0.9 - 0.35 * back)) + uSunCol * rim * 0.45; diffuseColor.a *= cl.a;`);
  };
  m.customProgramCacheKey = () => 'cloud'; return m;
}

function groundMap(t) {
  const N = 2048, c = document.createElement('canvas'); c.width = c.height = N;
  const g = c.getContext('2d'), im = g.createImageData(N, N), SIZE = t.size, CELL = t.cell, M = SIZE / N, look = LOOKS[t.id];
  // Forest cover is worked out on the coarse grid and interpolated.
  const cover = new Float32Array(GN * GN), crop = t.id === 'valley' ? new Uint8Array(N * N / 4) : null; t.crop = crop;
  for (let j = 0; j < GN; j++) for (let i = 0; i < GN; i++) cover[j * GN + i] = t.site.forest(t, i * CELL - SIZE / 2, j * CELL - SIZE / 2);
  t.cover = cover;
  const crops = [[142, 160, 84], [206, 186, 122], [118, 148, 78], [212, 192, 96], [98, 134, 74], [168, 138, 102], [152, 142, 168]];
  for (let j = 0; j < N; j++) for (let i = 0; i < N; i++) {
    const x = (i + 0.5) * M - SIZE / 2, z = (j + 0.5) * M - SIZE / 2, h = t.height(x, z);
    const sl = Math.abs(t.height(x + 8, z) - h) / 8 + Math.abs(t.height(x, z + 8) - h) / 8, n = noise2(x / 34, z / 34), n2 = noise2(x / 9, z / 9);
    if (look) {
      const c = look.paint(t, x, z, h, sl, n, n2, t.sample(cover, x, z)), k = (j * N + i) * 4, s = 1 + n2 * 0.06; im.data[k] = c[0] * s; im.data[k + 1] = c[1] * s; im.data[k + 2] = c[2] * s; im.data[k + 3] = 255; continue;
    }
    let col = mix([112, 146, 78], [158, 172, 98], 0.5 + 0.5 * n);              // meadow
    if (h < 11 && sl < 0.09 && Math.hypot(x - HILL.x, z - HILL.z) > 330 && Math.abs(x - valleyRiver(z)) > 60) {
      const a = 0.28 * Math.sin(Math.floor(z / 900)), u = x * Math.cos(a) + z * Math.sin(a), v = z * Math.cos(a) - x * Math.sin(a);
      const row = Math.floor(v / 118), wide = 150 + 60 * noise2(row * 3.1, 2), cu = Math.floor((u + row * 47) / wide);
      const pick = Math.floor((noise2(cu * 7.7 + 0.5, row * 5.3 + 0.5) + 1) * 3.49), edge = Math.min(((v / 118) % 1 + 1) % 1, (((u + row * 47) / wide) % 1 + 1) % 1);
      const plain = Math.hypot(x - FIELD.x, (z - FIELD.z)) < 190 || Math.hypot(x - FLAT.x, z - FLAT.z) < 190 || Math.hypot(x - HILL_LZ.x, z - HILL_LZ.z) < 130;
      if (!plain) { col = mix(crops[clamp(pick, 0, 6)], col, 0.25); const e2 = edge * 118, f2 = noise2(cu * 3.3 + 0.5, row * 9.1 + 0.5) * 0.13; col = col.map(v => v * (1 + f2 + 0.07 * noise2(x / 60, z / 60))); crop[(j >> 1) * (N >> 1) + (i >> 1)] = e2 < 7 ? 0 : pick % 2 ? 255 : 128; col = mix(col, [74, 94, 50], 0.75 * smooth(7, 2.5, e2 + 2 * n2)); }
    }
    col = mix(col, [168, 164, 98], smooth(300, 480, h) * 0.55);                 // drier high pasture
    col = mix(col, [156, 146, 136], smooth(0.62, 0.95, sl + n2 * 0.12) * 0.9);  // rock
    col = mix(col, [150, 146, 138], smooth(560, 760, h + n * 60) * 0.8);
    col = mix(col, [240, 243, 248], smooth(860, 980, h + n * 70 + n2 * 20));
    const f = t.sample(cover, x, z); col = mix(col, [50, 84, 46], clamp(f * 1.15, 0, 0.88));
    const k = (j * N + i) * 4, s = 1 + n2 * 0.06;
    im.data[k] = col[0] * s; im.data[k + 1] = col[1] * s; im.data[k + 2] = col[2] * s; im.data[k + 3] = 255;
  }
  g.putImageData(im, 0, 0);
  const X = x => (x + SIZE / 2) / M, path = (f, w, s) => { g.strokeStyle = s; g.lineWidth = w / M; g.beginPath(); for (let z = -SIZE / 2; z <= SIZE / 2; z += 20) g.lineTo(X(f(z)), X(z)); g.stroke(); };
  const done = () => { const tx = new THREE.CanvasTexture(c); tx.colorSpace = THREE.SRGBColorSpace; tx.anisotropy = 4; tx.flipY = false; return tx; };
  if (look) {
    if (t.site.river) path(t.site.river, 52, '#a7a899'); g.fillStyle = 'rgba(150,178,88,.5)'; for (const o of look.pad) { g.beginPath(); g.ellipse(X(o.x), X(o.z), o.r * 1.2 / M, o.r / M, 0, 0, 7); g.fill(); }
    return done();
  }
  path(valleyRiver, 66, '#a9a68a'); path(roadX, 15, '#8d9268'); path(roadX, 8, '#777672');
  g.strokeStyle = '#a89c78'; g.lineWidth = 1.5; g.beginPath(); g.moveTo(X(roadX(60)), X(60)); g.lineTo(X(FIELD.x + 60), X(130)); g.stroke();
  // Track that climbs to launch.
  g.beginPath(); for (let i = 0; i <= 60; i++) { const u = i / 60; g.lineTo(X(lerp(640, t.launch.x + 45, u) + 34 * Math.sin(u * 14)), X(420 * (1 - u) + 12)); } g.stroke();
  const ring = (o, r, s, w) => { g.strokeStyle = s; g.lineWidth = w / M; g.beginPath(); g.arc(X(o.x), X(o.z), r / M, 0, 7); g.stroke(); };
  g.fillStyle = 'rgba(150,178,88,.55)'; for (const o of [FIELD, HILL_LZ, FLAT]) { g.beginPath(); g.ellipse(X(o.x), X(o.z), 150 / M, 100 / M, 0, 0, 7); g.fill(); }
  g.fillStyle = 'rgba(158,170,92,.6)'; for (const o of [t.launch, t.hillLaunch]) { g.beginPath(); g.ellipse(X(o.x - 12), X(o.z), 34 / M, 30 / M, 0, 0, 7); g.fill(); }
  ring(FIELD, 0, '#fff', 0);
  return done();
}

function detailTexture() {
  const N = 256, c = document.createElement('canvas'); c.width = c.height = N; const g = c.getContext('2d');
  g.fillStyle = '#808080'; g.fillRect(0, 0, N, N);
  for (let i = 0; i < 9000; i++) { const x = rand() * N, y = rand() * N, l = 3 + rand() * 7, a = rand() * 6.3, v = rand() < 0.5 ? 40 : 215; g.strokeStyle = `rgba(${v},${v},${v},.16)`; for (const [ox, oy] of [[0, 0], [-N, 0], [0, -N]]) { g.beginPath(); g.moveTo(x + ox, y + oy); g.lineTo(x + ox + Math.cos(a) * l, y + oy + Math.sin(a) * l); g.stroke(); } }
  const t = new THREE.CanvasTexture(c); t.wrapS = t.wrapT = THREE.RepeatWrapping; t.anisotropy = 3; return t;
}

// A seamless square of rolling noise. Red and green: its slope. Blue: its height. Alpha: sharp little crests, for rock.
let relief;
function reliefTexture() {
  if (relief) return relief; const N = 256, H = new Float32Array(N * N), R = new Float32Array(N * N), g = (n, i, j) => { i = ((i % n) + n) % n; j = ((j % n) + n) % n; return noise2(i + n * 131, j + n * 57); };
  const v = (n, x, y) => { const i = Math.floor(x), j = Math.floor(y), f = x - i, h = y - j, a = f * f * (3 - 2 * f), b = h * h * (3 - 2 * h); return lerp(lerp(g(n, i, j), g(n, i + 1, j), a), lerp(g(n, i, j + 1), g(n, i + 1, j + 1), a), b); };
  for (let y = 0; y < N; y++) for (let x = 0; x < N; x++) { let s = 0, r = 0, a = 0.5; for (const n of [4, 8, 16, 32, 64, 128]) { const q = v(n, x / N * n, y / N * n) * 0.95; s += a * q; r += a * (1 - 2 * Math.abs(q)); a *= 0.55; } H[y * N + x] = s; R[y * N + x] = r; }
  const d = new Uint8Array(N * N * 4), at = (x, y) => H[((y + N) % N) * N + (x + N) % N] - 0.5 * R[((y + N) % N) * N + (x + N) % N];
  for (let y = 0; y < N; y++) for (let x = 0; x < N; x++) { const k = (y * N + x) * 4; d[k] = clamp(0.5 + (at(x + 1, y) - at(x - 1, y)) * 1.6, 0, 1) * 255; d[k + 1] = clamp(0.5 + (at(x, y + 1) - at(x, y - 1)) * 1.6, 0, 1) * 255; d[k + 2] = clamp(0.5 + H[y * N + x] * 0.75, 0, 1) * 255; d[k + 3] = clamp(0.5 + R[y * N + x] * 0.6, 0, 1) * 255; }
  relief = new THREE.DataTexture(d, N, N); relief.wrapS = relief.wrapT = THREE.RepeatWrapping; relief.magFilter = THREE.LinearFilter; relief.minFilter = THREE.LinearMipmapLinearFilter; relief.generateMipmaps = true; relief.anisotropy = 4; relief.needsUpdate = true; return relief;
}

function buildGround(scene, t) {
  const SIZE = t.size, CELL = t.cell, look = LOOKS[t.id], map = groundMap(t), detail = detailTexture(); let cropTex = null;
  if (t.crop) { cropTex = new THREE.DataTexture(t.crop, 1024, 1024, THREE.RedFormat); cropTex.needsUpdate = true; }
  const mat = new THREE.MeshLambertMaterial({ map });
  mat.customProgramCacheKey = () => 'ground' + t.id;
  mat.onBeforeCompile = s => {
    share(s); s.uniforms.detail = { value: detail }; s.uniforms.relief = { value: reliefTexture() }; if (cropTex) { s.uniforms.crop = { value: cropTex }; s.uniforms.uSize = { value: SIZE }; }
    s.vertexShader = s.vertexShader.replace('#include <common>', '#include <common>\nvarying vec3 vW, vG;').replace('#include <begin_vertex>', '#include <begin_vertex>\nvW = position; vG = normal;');
    s.fragmentShader = s.fragmentShader.replace('#include <common>', '#include <common>\nvarying vec3 vW, vG; uniform sampler2D detail, relief, crop; uniform float uSize, uFine; vec3 sm;' + SHADE + BAKE).replace('#include <opaque_fragment>', glow(0.16, 4, 'sm.x * sm.y'))
      .replace('#include <normal_fragment_maps>', `// fine relief: bumps on grass, crags where it is steep
        normal = normalize((viewMatrix * vec4(normalize(gn - vec3(bump.x, 0.0, bump.y)), 0.0)).xyz);`)
      .replace('#include <aomap_fragment>', `sm = sunMap(vW.xz); sm.y = mix(1.0, sm.y, smoothstep(30.0, 60.0, distance(vW.xz, uNear))); reflectedLight.directDiffuse *= sm.x * sm.y * mix(0.8, 1.0, sm.z); reflectedLight.indirectDiffuse *= mix(0.55, 1.1, sm.z) * mix(0.82, 1.0, sm.y);`).replace('#include <map_fragment>', `#include <map_fragment>
      float dd = distance(vW, cameraPosition);
      float a = texture2D(detail, vW.xz / 3.1).r, b = uFine > 0.5 ? texture2D(relief, vW.zx / 15.0).b * 0.4 + texture2D(relief, vW.xz / 7.3).a * 0.6 : texture2D(detail, vW.zx / 17.0).r, c2 = texture2D(detail, vW.xz / 73.0).r;
      float k = mix(1.0, a * 2.0, 0.85 * (1.0 - smoothstep(20.0, 130.0, dd))) * mix(1.0, b * 2.0, 0.6 * (1.0 - smoothstep(250.0, 1100.0, dd))) * mix(1.0, c2 * 2.0, 0.35);
      diffuseColor.rgb *= k;
      float m1 = texture2D(detail, vW.xz / 1900.0 + 0.3).r + texture2D(detail, vW.zx / 610.0).r - 1.0; // broad washes of warmer and cooler colour
      diffuseColor.rgb *= mix(vec3(0.84, 0.97, 1.04), vec3(1.14, 1.04, 0.86), clamp(0.5 + m1 * 2.2, 0.0, 1.0));
      
      vec3 gn = normalize(vG); float steep = length(gn.xz) / gn.y, f1 = 1.0 - smoothstep(150.0, 900.0, dd), f2 = 1.0 - smoothstep(500.0, 3200.0, dd);
      vec4 r1 = vec4(0.5), r2 = texture2D(relief, vW.zx / 290.0 + 0.4), r3 = r1, k1 = vec4(0.5); if (uFine > 0.5) { r1 = texture2D(relief, vW.xz / 37.0); r3 = texture2D(relief, vW.xz / 1350.0); }
      float rock = smoothstep(${t.id === 'desert' ? '0.22, 0.5' : '0.55, 0.9'}, steep + (r2.b - 0.5) * 0.35 + (r1.b - 0.5) * 0.2 * f1);
      vec2 aw = abs(gn.xz) + 0.001; aw /= aw.x + aw.y; if (uFine > 0.5) k1 = texture2D(relief, vec2(vW.z, vW.y * 1.7) / 95.0) * aw.x + texture2D(relief, vec2(vW.x, vW.y * 1.7) / 95.0) * aw.y;
      vec2 bump = (r1.rg - 0.5) * 0.45 * f1 + (r2.gr - 0.5) * 0.5 * f2 + (r3.rg - 0.5) * 0.3; bump = mix(bump, bump + (k1.rg - 0.5) * 1.5, rock);
      diffuseColor.rgb *= mix(1.0, 0.5 + k1.a * 0.95, rock * (0.35 + 0.65 * f2));
      diffuseColor.rgb *= mix(vec3(1.0), mix(vec3(0.8, 0.92, 0.82), vec3(1.2, 1.1, 0.92), r2.b * 0.6 + r3.b * 0.4), 0.9 * (1.0 - rock)) * (1.0 + (r1.b - 0.5) * 0.6 * f1);
      ${cropTex ? `float cr = texture2D(crop, vW.xz / uSize + 0.5).r; if (cr > 0.2) { // drill rows and tractor lines
        float an = 0.28 * sin(floor(vW.z / 900.0)), cu = vW.x * cos(an) + vW.z * sin(an), cv = vW.z * cos(an) - vW.x * sin(an), q = cr > 0.75 ? cv : cu, fw = fwidth(q);
        float rows = 0.5 + 0.5 * sin(q * 2.6), tr = abs(mod(q, 16.0) - 8.0); tr = smoothstep(0.45 + fw, 0.2, abs(tr - 1.0));
        diffuseColor.rgb *= 1.0 - 0.24 * rows * (1.0 - smoothstep(0.35, 1.0, fw)) - 0.22 * tr * (1.0 - smoothstep(2.0, 6.0, fw)); }` : ''}
      diffuseColor.rgb *= mix(vec3(1.0), vec3(0.56, 0.64, 0.8), cloudShade(vW.xz, (c2 - 0.5) * 0.7));`);
  };
  // 8 x 8 tiles so that tiles out of view are skipped.
  const T = 8, q = (GN - 1) / T, P = new Float32Array(GN * GN * 3), Nn = new Float32Array(GN * GN * 3);
  for (let j = 0; j < GN; j++) for (let i = 0; i < GN; i++) {
    const k = j * GN + i, h = (a, b) => t.h[clamp(b, 0, GN - 1) * GN + clamp(a, 0, GN - 1)];
    P[k * 3] = i * CELL - SIZE / 2; P[k * 3 + 1] = t.h[k]; P[k * 3 + 2] = j * CELL - SIZE / 2;
    const a = (h(i - 1, j) - h(i + 1, j)) / (2 * CELL), b = (h(i, j - 1) - h(i, j + 1)) / (2 * CELL), l = Math.hypot(a, 1, b);
    Nn[k * 3] = a / l; Nn[k * 3 + 1] = 1 / l; Nn[k * 3 + 2] = b / l;
  }
  for (let b = 0; b < T; b++) for (let a = 0; a < T; a++) {
    const p = [], n = [], uv = [], ix = [], m = q + 1;
    for (let j = 0; j <= q; j++) for (let i = 0; i <= q; i++) { const k = ((b * q + j) * GN + a * q + i) * 3; p.push(P[k], P[k + 1], P[k + 2]); n.push(Nn[k], Nn[k + 1], Nn[k + 2]); uv.push(P[k] / SIZE + 0.5, P[k + 2] / SIZE + 0.5); }
    for (let j = 0; j < q; j++) for (let i = 0; i < q; i++) { const o = j * m + i; ix.push(o, o + m, o + 1, o + 1, o + m, o + m + 1); }
    const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(p, 3)); g.setAttribute('normal', new THREE.Float32BufferAttribute(n, 3)); g.setAttribute('uv', new THREE.Float32BufferAttribute(uv, 2)); g.setIndex(ix);
    const me = new THREE.Mesh(g, mat); me.receiveShadow = true; me.matrixAutoUpdate = false; scene.add(me);
  }
  // Far mountains, coarse, beyond the flying area.
  const half = SIZE / 2, st = 150, R = Math.ceil((11800 + half) / st) * st, m = R * 2 / st + 1, p = [], hs = [], col = [], ix = [];
  for (let j = 0; j < m; j++) for (let i = 0; i < m; i++) {
    const x = i * st - R, z = j * st - R, e = Math.max(Math.abs(x), Math.abs(z)), o = smooth(3100, 8000, e), valley = Math.exp(-(((x + 2000) / 2600) ** 2));
    let h = rawHeight(clamp(x, -3300, 3300), clamp(z, -3300, 3300)) * (1 - 0.6 * o) + o * (1 - 0.8 * valley) * (560 + 1750 * Math.max(0, 0.5 + fbm(x / 2600 + 5, z / 2600, 4) * 1.3 - 0.55 * Math.abs(noise2(x / 1100, z / 1100)) - 0.2 * Math.abs(noise2(x / 520 + 3, z / 520))));
    let far = null; if (look) { far = look.far(x, z); const o2 = smooth(half - 100, half + 2600, e), b = 200 - half; h = lerp(t.site.raw(clamp(x, b - 300, 300 - b), clamp(z, b - 300, 300 - b)), far[0], o2); }
    if (e < half) h -= 90 + (look ? half * 0.02 : 0); else if (e < half + 300) h -= 12;
    if (e > half + 300 && t.id !== 'coast') { const k = smooth(300, 1100, h); h += k * (200 * (0.35 - Math.abs(fbm(x / 640 + 3, z / 640, 3)) * 1.6)); }
    p.push(x, h, z); hs.push(h);
    let c = mix([84, 104, 58], [112, 112, 100], smooth(500, 1000, h)); c = mix(c, [240, 244, 250], smooth(1050, 1350, h + 160 * noise2(x / 500, z / 500)));
    if (far) c = far[1];
    const cc = new THREE.Color(c[0] / 255, c[1] / 255, c[2] / 255).convertSRGBToLinear(); col.push(cc.r, cc.g, cc.b);
  }
  for (let j = 0; j < m - 1; j++) for (let i = 0; i < m - 1; i++) { const x = (i + 0.5) * st - R, z = (j + 0.5) * st - R; if (Math.max(Math.abs(x), Math.abs(z)) < half - 500) continue; const o = j * m + i; ix.push(o, o + m, o + 1, o + 1, o + m, o + m + 1); }
  const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(p, 3)); g.setAttribute('color', new THREE.Float32BufferAttribute(col, 3)); g.setIndex(ix); g.computeVertexNormals(); g.setAttribute('lit', new THREE.BufferAttribute(new Float32Array(m * m).fill(1), 1)); t.far = { h: Float32Array.from(hs), m, st, R, geo: g };
  const fm = new THREE.MeshLambertMaterial({ vertexColors: true }), snowy = t.id === 'valley' || t.id === 'alpine';
  fm.customProgramCacheKey = () => 'far' + snowy; // the same code gives different shaders, so each needs its own name
  fm.onBeforeCompile = s => { // rock and snow follow the slope, so the peaks read as faces and gullies
    share(s); s.uniforms.relief = { value: reliefTexture() }; s.vertexShader = s.vertexShader.replace('#include <common>', '#include <common>\nattribute float lit; varying float vLit; varying vec3 vW, vN;').replace('#include <begin_vertex>', '#include <begin_vertex>\nvW = position; vN = normal; vLit = lit;');
    s.fragmentShader = s.fragmentShader.replace('#include <common>', '#include <common>\nvarying float vLit; varying vec3 vW, vN; uniform sampler2D relief;').replace('#include <color_fragment>', `#include <color_fragment>
      vec3 gn = normalize(vN); vec4 r1 = texture2D(relief, vW.xz / 2600.0), r2 = texture2D(relief, vW.zx / 830.0 + 0.3); vec2 aw = abs(gn.xz) + 0.001; aw /= aw.x + aw.y;
      vec4 k1 = texture2D(relief, vec2(vW.z, vW.y * 1.4) / 900.0) * aw.x + texture2D(relief, vec2(vW.x, vW.y * 1.4) / 900.0) * aw.y; float crag = smoothstep(250.0, 900.0, vW.y);
      vec2 bump = (r1.rg - 0.5) * 0.7 + (r2.gr - 0.5) * 0.7 + (k1.rg - 0.5) * 0.9 * crag; gn = normalize(gn - vec3(bump.x, 0.0, bump.y));
      ${snowy ? `float n1 = r1.b + r2.b - 1.0, st = 1.0 - gn.y, up = vW.y + n1 * 420.0; vec3 wood = mix(vec3(0.035, 0.085, 0.04), vec3(0.12, 0.18, 0.07), smoothstep(0.35, 0.75, r2.b * 0.6 + r1.b * 0.4)), rock = mix(vec3(0.13, 0.13, 0.16), vec3(0.36, 0.33, 0.32), k1.a);
      vec3 cc = mix(wood, rock, smoothstep(600.0, 880.0, up)); cc = mix(cc, vec3(0.86, 0.9, 0.97), smoothstep(860.0, 1120.0, up) * smoothstep(0.42, 0.2, st + (k1.a - 0.5) * 0.35)); diffuseColor.rgb = cc;` : 'diffuseColor.rgb *= 0.75 + 0.5 * mix(r2.b, k1.a, crag);'}`)
      .replace('#include <normal_fragment_maps>', 'normal = normalize((viewMatrix * vec4(gn, 0.0)).xyz);').replace('#include <aomap_fragment>', 'reflectedLight.directDiffuse *= vLit;'); };
  scene.add(new THREE.Mesh(g, fm));
  if (t.sea) {
    const K = 256, d = new Uint8Array(K * K); for (let j = 0; j < K; j++) for (let i = 0; i < K; i++) d[j * K + i] = clamp(-t.bed((i + 0.5) / K * SIZE - half, (j + 0.5) / K * SIZE - half) / 26, 0, 1) * 255;
    const shore = new THREE.DataTexture(d, K, K, THREE.RedFormat); shore.magFilter = shore.minFilter = THREE.LinearFilter; shore.needsUpdate = true;
    const sea = new THREE.Mesh(new THREE.PlaneGeometry(60000, 60000).rotateX(-Math.PI / 2), waterMaterial({ shore, size: SIZE, caps: 1 }));
    sea.receiveShadow = false; scene.add(sea); return;
  }
  const riverX = t.id === 'valley' ? valleyRiver : t.site.river; if (!riverX) return;
  // River
  const rp = [], ri = []; let k = 0;
  for (let z = -SIZE / 2; z <= SIZE / 2; z += 25) { const x = riverX(z), y = t.height(x, z) + 2.1; rp.push(x - 21, y, z, x + 21, y, z); if (k) ri.push(k - 2, k, k - 1, k - 1, k, k + 1); k += 2; }
  const rg = new THREE.BufferGeometry(); rg.setAttribute('position', new THREE.Float32BufferAttribute(rp, 3)); rg.setIndex(ri); rg.computeVertexNormals();
  scene.add(new THREE.Mesh(rg, waterMaterial({ deep: 0x1c6f86, shallow: 0x3d9aa0, calm: 0.7 })));
}

export class Trees {
  constructor(scene, t) {
    const SIZE = this.size = t.size, look = LOOKS[t.id], ts = look?.treeScale ?? 1; this.grid = new Map(); this.step = look?.step ?? 19 * SIZE / 6400; const st = this.step, near = [], n = Math.floor(SIZE / st), T = 10, tiles = Array.from({ length: T * T }, () => [[], []]);
    for (let j = 1; j < n - 1; j++) for (let i = 1; i < n - 1; i++) {
      const x = (i + 0.15 + rand() * 0.7) * st - SIZE / 2, z = (j + 0.15 + rand() * 0.7) * st - SIZE / 2;
      if (rand() > t.sample(t.cover, x, z) * 1.05) continue;
      const y = t.height(x, z), leaf = rand() < (look ? look.leaf(y) : y < 60 ? 0.85 : y < 240 ? 0.4 : 0.07), s = (0.7 + rand() * 0.6) * ts * (!look && y > 380 ? 0.72 : 1);
      const o = { x, y, z, h: (leaf ? 15 : 20) * s, r: (leaf ? 5.2 : 3.6) * s, s, leaf, a: rand() * 6 };
      this.grid.set(j * 4096 + i, o); tiles[Math.floor((z + SIZE / 2) / SIZE * T) * T + Math.floor((x + SIZE / 2) / SIZE * T)][leaf ? 1 : 0].push(o);
    }
    const paint = (g, f) => { const c = [], p = g.attributes.position; for (let i = 0; i < p.count; i++) c.push(...f(p.getX(i), p.getY(i), p.getZ(i))); g.setAttribute('color', new THREE.Float32BufferAttribute(c, 3)); return g; };
    const join = list => { const p = [], nn = [], c = []; for (let g of list) { g = g.index ? g.toNonIndexed() : g; p.push(...g.attributes.position.array); nn.push(...g.attributes.normal.array); c.push(...g.attributes.color.array); } const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(p, 3)); g.setAttribute('normal', new THREE.Float32BufferAttribute(nn, 3)); g.setAttribute('color', new THREE.Float32BufferAttribute(c, 3)); return g; };
    const cone = (r, h, y, s) => paint(new THREE.ConeGeometry(r, h, s, 1, true).translate(0, y + h / 2, 0), (X, Y) => { const k = 0.55 + 0.45 * (1 - (Y - y) / h); return [0.62 * k, 0.8 * k, 0.52 * k].map(v => v * lerp(1.25, 0.6, Math.hypot(X) / r)); });
    // One tier of a spruce: the boughs hang down as points, with gaps between them.
    const tier = (r, h, y, n, tw) => { const p = []; for (let i = 0; i < n * 2; i++) { const pt = k => { const a = (k + tw) / (n * 2) * 6.2832, out = k % 2 ? 0.68 : 1; return [Math.cos(a) * r * out, y + (k % 2 ? h * 0.2 : 0), Math.sin(a) * r * out]; }; p.push(0, y + h, 0, ...pt(i + 1), ...pt(i)); } const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(p, 3)); const nn = []; for (let i = 0; i < p.length; i += 3) { const l = Math.hypot(p[i], p[i + 2]) || 1, q = i % 9 ? 1 : 0.2; nn.push(p[i] / l * 0.86 * q, q === 1 ? 0.5 : 1, p[i + 2] / l * 0.86 * q); } g.setAttribute('normal', new THREE.Float32BufferAttribute(nn, 3)); return paint(g, (X, Y) => { const e = Math.hypot(X) / r, k = lerp(0.42, 1.05, clamp((Y - y) / h < 0.5 ? 0.9 : 0.1, 0, 1)); return [0.66 * k, 0.84 * k, 0.54 * k]; }); };
    const trunk = h => paint(new THREE.CylinderGeometry(0.28, 0.42, h, 5, 1, true).translate(0, h / 2, 0), () => [1.1, 0.8, 0.55]);
    const blob = (r, y, x, z, d) => { const g = new THREE.IcosahedronGeometry(r, d), p = g.attributes.position; for (let i = 0; i < p.count; i++) { const k = 1 + 0.22 * noise2(p.getX(i) * 0.7 + x, p.getY(i) * 0.7 + p.getZ(i)); p.setXYZ(i, p.getX(i) * k, p.getY(i) * k * 0.95, p.getZ(i) * k); } const nn = g.attributes.normal; for (let i = 0; i < p.count; i++) { const l = Math.hypot(p.getX(i), p.getY(i) + r * 0.3, p.getZ(i)); nn.setXYZ(i, p.getX(i) / l, (p.getY(i) + r * 0.3) / l, p.getZ(i) / l); } return paint(g.translate(x, y, z), (X, Y) => { const k = lerp(0.6, 1.25, clamp((Y - y + r) / (2 * r), 0, 1)); return [1.02 * k, 1.05 * k, lerp(0.8, 0.5, clamp((Y - y + r) / (2 * r), 0, 1)) * k]; }); };
    const G = [
      { hi: join([trunk(4), tier(3.8, 5.6, 1.9, 8, 0), tier(3.4, 5.2, 4.6, 8, 1), tier(2.9, 4.8, 7.2, 7, 0.4), tier(2.35, 4.4, 9.8, 7, 1.3), tier(1.75, 4, 12.3, 6, 0.7), tier(1.1, 3.6, 14.8, 5, 0.2), cone(0.4, 2.4, 17.6, 4)]), lo: join([cone(3.5, 17.5, 2, 5)]) },
      { hi: join([trunk(5), blob(3.9, 9, 0, 0, 1), blob(2.7, 6.9, 2.7, 1, 1), blob(2.5, 11.6, -1.4, -1.1, 1), blob(2.4, 6.6, -2.3, 1.9, 1), blob(2.1, 10.4, 2.1, -1.4, 1), blob(1.9, 7.4, 0.4, -3, 1), blob(1.7, 12.6, 0.9, 0.9, 0)]), lo: join([blob(5.2, 8.6, 0, 0, 0)]) }];
    const mat = new THREE.MeshLambertMaterial({ vertexColors: true });
    mat.onBeforeCompile = s => { share(s); s.vertexShader = s.vertexShader.replace('#include <common>', '#include <common>\nuniform float uTime; uniform vec2 uWind; varying float vShade; varying vec3 vSun, vL;' + SHADE + BAKE).replace('#include <begin_vertex>', `#include <begin_vertex>
      vL = position;
      #ifdef USE_INSTANCING
        vL += instanceMatrix[3].xyz * 0.37; vec2 vP = instanceMatrix[3].xz; vShade = cloudShade(vP, 0.0); vSun = sunMap(vP); float bend = position.y * position.y * 0.0009 * min(length(uWind), 9.0); transformed.xz += vec2(sin(uTime * 1.5 + vP.x * 0.13 + position.y * 0.2), cos(uTime * 1.2 + vP.y * 0.15)) * bend * 0.35;
      #else
        vShade = 0.0; vSun = vec3(1.0);
      #endif`); s.fragmentShader = s.fragmentShader.replace('#include <common>', '#include <common>\nvarying float vShade; varying vec3 vSun, vL; uniform float uFine;').replace('#include <color_fragment>', '#include <color_fragment>\ndiffuseColor.rgb *= mix(vec3(1.0), vec3(0.56, 0.64, 0.8), vShade);\nfloat lf = 1.0 - smoothstep(60.0, 260.0, length(vFogRay)); if (lf * uFine > 0.0) { vec3 q = vL * 2.3 + 1.3 * sin(vL.yzx * 1.7); float d1 = sin(q.x) * sin(q.y * 1.3) * sin(q.z), d2 = sin(q.x * 2.7 + q.y) * sin(q.y * 3.1 + q.z) * sin(q.z * 2.9); diffuseColor.rgb *= 1.0 + lf * (0.4 * d1 + 0.55 * d2); } // light and dark between the leaves').replace('#include <opaque_fragment>', glow(0.4, 4, 'vSun.x')).replace('#include <aomap_fragment>', 'reflectedLight.directDiffuse *= vSun.x; reflectedLight.indirectDiffuse *= mix(0.6, 1.1, vSun.z);'); };
    const D = new THREE.Object3D(), C = new THREE.Color(); this.tiles = [];
    // Stands of trees share a tone: fresh green, deep green, and now and then a golden one.
    const tint = (o, leaf, v) => { const w = clamp(0.5 + 0.9 * fbm(o.x / 420, o.z / 420, 2) + 0.25 * (v - 1), 0, 1); if (!leaf) return C.setRGB(lerp(0.07, 0.15, w) * v, lerp(0.21, 0.29, w) * v, lerp(0.16, 0.12, w) * v); return (o.a * 13) % 1 > 0.985 ? C.setRGB(0.5 * v, 0.33 * v, 0.08) : C.setRGB(lerp(0.07, 0.17, w) * v, lerp(0.2, 0.28, w) * v, lerp(0.1, 0.09, w) * v); };
    tiles.forEach((pair, ti) => pair.forEach((list, leaf) => {
      if (!list.length) return; const cx = ((ti % T) + 0.5) * SIZE / T - SIZE / 2, cz = (Math.floor(ti / T) + 0.5) * SIZE / T - SIZE / 2, e = { cx, cz };
      for (const lod of ['hi', 'lo']) {
        const m = new THREE.InstancedMesh(G[leaf][lod], mat, list.length);
        list.forEach((o, i) => { D.position.set(o.x, o.y - 0.4, o.z); D.rotation.set(0, o.a, 0); D.scale.setScalar(o.s); D.updateMatrix(); m.setMatrixAt(i, D.matrix); const v = 0.8 + 0.4 * ((o.a * 7) % 1); m.setColorAt(i, tint(o, leaf, v)); });
        m.computeBoundingSphere(); m.castShadow = lod === 'hi'; scene.add(m); e[lod] = m;
      }
      this.tiles.push(e);
    }));
    this.count = this.grid.size; this.houses = []; this.low = []; this.scrub(scene, t, blob, join, mat);
  }
  // Low bushes and stones on open slopes. Knee high, so they are only looks: nothing hits them.
  scrub(scene, t, blob, join, mat) {
    const S = t.size, kind = { valley: [[0.1, 0.17, 0.07], [0.3, 0.29, 0.27], 900], coast: [[0.2, 0.24, 0.07], [0.4, 0.37, 0.3], 900], desert: [[0.25, 0.26, 0.16], [0.42, 0.22, 0.14], 1300], alpine: [[0.08, 0.14, 0.06], [0.3, 0.3, 0.31], 1100] }[t.id], T = 12, tiles = Array.from({ length: T * T }, () => [[], []]);
    const away = [t.launch, t.hillLaunch, t.site.field, t.site.hill, HILL_LZ, FLAT].filter((o, i) => o && (i < 4 || t.id === 'valley')), D = new THREE.Object3D(), C = new THREE.Color();
    const G = [join([blob(1, 0.45, 0, 0, 0), blob(0.7, 0.35, 0.9, 0.3, 0)]), join([blob(0.8, 0.15, 0, 0, 0)])]; this.far = kind[2];
    for (let i = 0, n = 0; i < 90000 && n < 15000; i++) {
      const x = (rand() - 0.5) * S * 0.96, z = (rand() - 0.5) * S * 0.96, h = t.bed(x, z), sl = Math.hypot(t.slopeX(x, z), (t.height(x, z + 12) - t.height(x, z - 12)) / 24), p = fbm(x / 130 + 8, z / 130, 3);
      if (h < (t.id === 'valley' ? 16 : 5) || t.sample(t.cover, x, z) > 0.45 || away.some(o => Math.hypot(x - o.x, z - o.z) < 70 + (o.r || 0))) continue;
      const stone = rand() < smooth(0.45, 1, sl) * 0.6 + 0.08 || t.id === 'alpine' && h > 980; if (stone ? rand() > 0.6 : rand() > smooth(-0.15, 0.35, p)) continue;
      n++; tiles[Math.floor((z / S + 0.5) * T) * T + Math.floor((x / S + 0.5) * T)][stone ? 1 : 0].push([x, h, z, (0.35 + rand() ** 2 * 1.1) * (stone ? 0.9 : 1)]);
    }
    tiles.forEach((pair, ti) => pair.forEach((list, k) => {
      if (!list.length) return; const m = new THREE.InstancedMesh(G[k], mat, list.length), c = kind[k];
      list.forEach(([x, h, z, s], i) => { D.position.set(x, h - 0.1, z); D.rotation.set(0, i * 2.4, 0); D.scale.set(s, s * (k ? 0.8 : 0.9), s * (0.8 + (i % 5) * 0.12)); D.updateMatrix(); m.setMatrixAt(i, D.matrix); const v = 0.75 + (i * 7 % 10) * 0.05; m.setColorAt(i, C.setRGB(c[0] * v, c[1] * v, c[2] * v)); });
      m.computeBoundingSphere(); m.castShadow = true; m.receiveShadow = true; scene.add(m); this.low.push({ m, cx: ((ti % T) + 0.5) * S / T - S / 2, cz: (Math.floor(ti / T) + 0.5) * S / T - S / 2 });
    }));
  }
  update(cam) { for (const e of this.low) e.m.visible = Math.hypot(e.cx - cam.x, e.cz - cam.z) < this.far + 100 && cam.y < 1e4; for (const e of this.tiles) { const near = Math.hypot(e.cx - cam.x, e.cz - cam.z) < 720 && cam.y < 900; e.hi.visible = near; e.lo.visible = !near; } }
  hit(x, y, z) {
    const SIZE = this.size, st = this.step, i = Math.floor((x + SIZE / 2) / st), j = Math.floor((z + SIZE / 2) / st);
    for (let b = j - 1; b <= j + 1; b++) for (let a = i - 1; a <= i + 1; a++) { const o = this.grid.get(b * 4096 + a); if (o && y < o.y + o.h && Math.hypot(x - o.x, z - o.z) < 0.5 + o.r * clamp((o.y + o.h - y) / o.h, 0, 1) * (y < o.y + 2 ? 0.2 : 1)) return 'tree'; }
    for (const h of this.houses) if (y < h.y + h.h && Math.hypot(x - h.x, z - h.z) < h.r) return 'house';
    return false;
  }
}

function houses(scene, t, trees, list) {
  const box = new THREE.BoxGeometry(1, 1, 1).translate(0, 0.5, 0), roof = new THREE.BufferGeometry();
  const e = 0.58, v = [[-e, 0, -e], [e, 0, -e], [e, 0, e], [-e, 0, e], [0, 1, -e], [0, 1, e]], f = [[0, 5, 4], [0, 3, 5], [1, 4, 2], [4, 5, 2], [0, 4, 1], [3, 2, 5]];
  roof.setAttribute('position', new THREE.Float32BufferAttribute(f.flat().flatMap(i => v[i]), 3)); roof.computeVertexNormals();
  const wall = new THREE.MeshLambertMaterial(); wall.onBeforeCompile = s => { // windows with shutters, painted on
    share(s); s.vertexShader = s.vertexShader.replace('#include <common>', '#include <common>\nvarying vec3 vH; varying vec2 vWide;').replace('#include <begin_vertex>', `#include <begin_vertex>
      vec3 hs = vec3(length(instanceMatrix[0].xyz), length(instanceMatrix[1].xyz), length(instanceMatrix[2].xyz)); vH = vec3(abs(normal.x) > 0.5 ? position.z * hs.z : position.x * hs.x, position.y * hs.y - 0.6, abs(normal.y)); vWide = vec2(abs(normal.x) > 0.5 ? hs.z : hs.x, hs.y - 0.6);`);
    s.fragmentShader = s.fragmentShader.replace('#include <common>', '#include <common>\nvarying vec3 vH; varying vec2 vWide;').replace('#include <color_fragment>', `#include <color_fragment>
      float nw = max(1.0, floor(vWide.x / 3.1)), wx = (fract((vH.x / vWide.x + 0.5) * nw) - 0.5) * vWide.x / nw, wy = mod(vH.y, 2.7) - 1.55, aa = fwidth(vH.x) + fwidth(vH.y), in1 = step(vH.z, 0.5) * step(vH.y, vWide.y - 0.35) * step(0.4, vH.y);
      float pane = in1 * smoothstep(0.42 + aa, 0.42, abs(wx)) * smoothstep(0.6 + aa, 0.6, abs(wy)), shut = in1 * smoothstep(0.86 + aa, 0.86, abs(wx)) * smoothstep(0.64 + aa, 0.64, abs(wy)) - pane;
      diffuseColor.rgb *= mix(0.72, 1.0, smoothstep(0.0, 0.9, vH.y)); diffuseColor.rgb = mix(diffuseColor.rgb, vec3(0.16, 0.24, 0.17), clamp(shut, 0.0, 1.0)); diffuseColor.rgb = mix(diffuseColor.rgb, vec3(0.05, 0.08, 0.12), pane);`); };
  const A = new THREE.InstancedMesh(box, wall, list.length), B = new THREE.InstancedMesh(roof, new THREE.MeshLambertMaterial({ side: THREE.DoubleSide }), list.length), D = new THREE.Object3D(), C = new THREE.Color();
  list.forEach((o, i) => {
    o.y = t.height(o.x, o.z) - 0.6; D.position.set(o.x, o.y, o.z); D.rotation.set(0, o.a, 0); D.scale.set(o.w, o.h, o.d); D.updateMatrix(); A.setMatrixAt(i, D.matrix);
    D.position.y += o.h; D.scale.set(o.w, o.w * 0.42, o.d); D.updateMatrix(); B.setMatrixAt(i, D.matrix);
    A.setColorAt(i, C.set(o.wall || (o.barn ? 0x7b5a3c : [0xf0e8d6, 0xe8d9b8, 0xdfe0da, 0xd9b99a][i % 4]))); B.setColorAt(i, C.set(o.roof || (o.barn ? 0x5f5a55 : [0x8e4a34, 0x7a4030, 0x5b5350][i % 3])));
    trees.houses.push({ x: o.x, z: o.z, y: o.y, h: o.h + 3, r: Math.max(o.w, o.d) * 0.55 });
  });
  for (const m of [A, B]) { m.castShadow = m.receiveShadow = true; m.computeBoundingSphere(); scene.add(m); }
}
function church(scene, t, cx, cz) {
  const tw = new THREE.Mesh(new THREE.BoxGeometry(5.5, 24, 5.5), new THREE.MeshLambertMaterial({ color: 0xf2ecdc })), sp = new THREE.Mesh(new THREE.ConeGeometry(4.4, 15, 4), new THREE.MeshLambertMaterial({ color: 0x4d5a58 }));
  const cy = t.height(cx, cz + 1); tw.position.set(cx, cy + 11, cz); sp.position.set(cx, cy + 30.5, cz); sp.rotation.y = Math.PI / 4; tw.castShadow = sp.castShadow = true; scene.add(tw, sp);
}
function village(scene, t, trees) {
  const list = [];
  for (let i = 0; i < 64 && list.length < 42; i++) { const z = 330 + rand() * 420, side = rand() < 0.5 ? -1 : 1, x = roadX(z) + side * (22 + rand() * 105); if (list.some(o => Math.hypot(o.x - x, o.z - z) < 21)) continue; list.push({ x, z, w: 8 + rand() * 4, d: 10 + rand() * 6, h: 5 + rand() * 3, a: 0.1 * side + (rand() < 0.3 ? 1.57 : 0) }); }
  list.push({ x: FIELD.x + 172, z: 150, w: 14, d: 26, h: 6, a: 0.3, barn: 1 }, { x: HILL.x + 260, z: HILL.z + 210, w: 12, d: 20, h: 6, a: 1.1, barn: 1 });
  const cx = roadX(520) - 45; list.push({ x: cx, z: 520, w: 9, d: 20, h: 9, a: 0, wall: 0xf2ecdc });
  houses(scene, t, trees, list); church(scene, t, cx, 507);
}

// Landmarks to fly round, a summit cross, and the dust that marks desert thermals.
function lighthouse(scene, t, o) {
  const y = t.height(o.x, o.z), g = new THREE.Group(), M = c => new THREE.MeshLambertMaterial({ color: c }), add = (geo, c, h) => { const m = new THREE.Mesh(geo, M(c)); m.position.y = h; m.castShadow = true; g.add(m); };
  for (let i = 0; i < 5; i++) add(new THREE.CylinderGeometry(3.3 - (i + 1) * 0.28, 3.3 - i * 0.28, 5, 18), i % 2 ? 0xc8352a : 0xf6f4ee, 2.5 + i * 5);
  add(new THREE.CylinderGeometry(2.7, 2.7, 0.5, 18), 0x2b2e33, 25.2); add(new THREE.CylinderGeometry(1.4, 1.4, 2.8, 12), 0xfff2b8, 26.8); add(new THREE.ConeGeometry(1.9, 1.8, 12), 0x2b2e33, 29);
  g.position.set(o.x, y, o.z); scene.add(g);
}
class Dust {
  constructor(scene, tex) { this.list = Array.from({ length: 5 * 26 }, (_, i) => { const s = new THREE.Sprite(new THREE.SpriteMaterial({ map: tex, color: 0xcdb48c, transparent: true, depthWrite: false, opacity: 0 })); scene.add(s); return { s, d: Math.floor(i / 26), u: (i % 26) / 26 }; }); }
  // Each strong thermal low in its life can raise a dust devil at its foot: spinning, leaning and drifting with it.
  update(air, time) {
    const th = air.thermals.filter(h => h.rising && h.on > 0.35 && h.k > 0.7 && h.y < 330).slice(0, 5);
    for (const o of this.list) {
      const h = th[o.d]; o.s.visible = !!h; if (!h) continue;
      const v = (o.u + time * 0.09 + o.d * 0.3) % 1, y = v * 95, r = 1.5 + v * 7, a = o.u * 40 + time * (3.4 - v * 1.6), l = y * air.U * 1.15 / (1.2 + air.w.wstar * 0.75);
      o.s.position.set(h.x + air.dx * l + Math.cos(a) * r, h.y + y + 1, h.z + air.dz * l + Math.sin(a) * r); o.s.scale.setScalar(7 + v * 20); o.s.material.rotation = a; o.s.material.opacity = 0.95 * h.on * Math.sin(Math.PI * Math.min(1, v * 1.15 + 0.12));
    }
  }
}

class Sock {
  constructor(scene, t, x, z, tall = 6.5) {
    this.g = new THREE.Group(); const y = t.height(x, z); this.g.position.set(x, y, z); this.p = [x, y + tall, z];
    const pole = new THREE.Mesh(new THREE.CylinderGeometry(0.05, 0.08, tall + 0.2, 6).translate(0, tall / 2, 0), new THREE.MeshLambertMaterial({ color: 0xe8e8e8 })); pole.castShadow = true; this.g.add(pole);
    this.seg = []; this.len = 0.62; this.a = Array(5).fill(0); this.dir = 0; this.sp = 0;
    for (let i = 0; i < 5; i++) { const r0 = 0.42 - i * 0.05, m = new THREE.Mesh(new THREE.CylinderGeometry(r0 - 0.05, r0, this.len, 10, 1, true).translate(0, this.len / 2, 0), new THREE.MeshLambertMaterial({ color: i % 2 ? 0xfff4e6 : 0xff5a1f, side: THREE.DoubleSide })); m.castShadow = true; this.seg.push(m); this.g.add(m); }
    this.top = tall; scene.add(this.g);
  }
  update(air, dt, time) {
    const w = air.at(this.p), s = Math.hypot(w[0], w[2]); const k = Math.min(1, dt * 2.5);
    this.vx = (this.vx || 0) + (w[0] - (this.vx || 0)) * k; this.vz = (this.vz || 0) + (w[2] - (this.vz || 0)) * k;
    const sp = Math.hypot(this.vx, this.vz) * 3.6, d = Math.atan2(this.vx, this.vz); let x = 0, y = this.top, z = 0;
    // A standard sock stands straight out at about 28 km/h (15 knots); below that it sags from the tail.
    for (let i = 0; i < 5; i++) {
      const lift = clamp(sp / 28 * 1.25 - i * 0.055, 0.02, 1), sag = Math.acos(clamp(lift, 0, 0.995)) * (0.75 + i * 0.07);
      const e = -Math.min(1.5, sag) + 0.05 * Math.sin(time * (5 + sp * 0.2) + i * 1.3) * Math.min(1, sp / 12), yaw = d + 0.09 * Math.sin(time * 3.1 + i) * Math.min(1, sp / 10), m = this.seg[i];
      const v = new THREE.Vector3(Math.sin(yaw) * Math.cos(e), Math.sin(e), Math.cos(yaw) * Math.cos(e));
      m.position.set(x, y, z); m.quaternion.setFromUnitVectors(UP, v); x += v.x * this.len; y += v.y * this.len; z += v.z * this.len;
    }
  }
}
const UP = new THREE.Vector3(0, 1, 0);

class Smoke {
  constructor(scene, t, x, z, tex, h = 7) {
    this.src = [x, t.height(x, z) + h, z]; this.n = 46; this.list = []; this.i = 0; this.acc = 0;
    for (let i = 0; i < this.n; i++) { const s = new THREE.Sprite(new THREE.SpriteMaterial({ map: tex, color: 0xe9e6e2, transparent: true, depthWrite: false, opacity: 0 })); s.visible = false; scene.add(s); this.list.push({ s, age: 99, p: [0, 0, 0] }); }
  }
  update(air, dt) {
    this.acc += dt; if (this.acc > 0.42) { this.acc = 0; const o = this.list[this.i++ % this.n]; o.age = 0; o.p = [...this.src]; o.s.visible = true; o.s.material.rotation = Math.random() * 6; }
    for (const o of this.list) { if (!o.s.visible) continue; o.age += dt; if (o.age > 19) { o.s.visible = false; continue; } const w = air.at(o.p); o.p[0] += w[0] * dt; o.p[1] += (w[1] + 1.9 * Math.exp(-o.age / 7)) * dt; o.p[2] += w[2] * dt; o.s.position.set(...o.p); o.s.scale.setScalar(1.6 + o.age * 1.25); o.s.material.opacity = 0.42 * Math.min(1, o.age * 2) * (1 - o.age / 19); }
  }
}

class Clouds {
  constructor(scene, tex) { this.scene = scene; this.tex = tex; this.g = new THREE.Group(); scene.add(this.g); this.list = []; }
  reset(air) {
    this.g.clear(); this.list = []; const w = air.w;
    const make = (n, flat, tint) => { const c = { g: new THREE.Group(), s: [] }; for (let i = 0; i < n; i++) { const m = cloudMaterial(this.tex[i % 3]); const s = new THREE.Sprite(m), u = rand() * 2 - 1, v = rand() * 2 - 1, up = rand() * (1 - Math.hypot(u, v) * 0.6); s.position.set(u, Math.max(0, up) * flat, v); s.k = (1.15 - 0.4 * Math.hypot(u, v)) * (0.85 + rand() * 0.5); const b = tint * 1.08; m.color.setRGB(b, b, b); s.b = b; s.up = up; c.s.push(s); c.g.add(s); } this.g.add(c.g); return c; };
    if (w.wstar > 1.2 && !w.blue) for (const th of air.thermals) this.list.push({ ...make(18, 0.62, 1), th });
    const cover = w.cover ?? 0.25, n = Math.round(cover * 40), high = w.wstar > 1.2 ? w.base : 2300;
    for (let i = 0; i < n; i++) { const a = rand() * 6.28, r = 3600 + rand() * 7500, c = make(11, 0.42, w.grey ? 0.72 : 1); c.g.position.set(Math.cos(a) * r, high + rand() * 260, Math.sin(a) * r); this.size(c, 260 + rand() * 330, 0.85); this.list.push(c); }
    if (w.grey) for (let i = 0; i < 26; i++) { const c = make(5, 0.12, 0.66); c.g.position.set((rand() - 0.5) * 9000, w.base + 500 + rand() * 150, (rand() - 0.5) * 9000); this.size(c, 900 + rand() * 500, 0.75); this.list.push(c); }
    if (w.storm) { const c = make(90, 1.9, 0.36); c.g.position.set(-6500, 1500, -2600); this.size(c, 1500, 0.96); c.storm = 1; this.list.push(c); }
  }
  // Sun side bright, far side a little cooler. Then pass the nearest clouds to the ground as shadows.
  light(dir, warm, cam, grey) {
    for (const c of this.list) for (const s of c.s) { const l = clamp(0.5 + (s.position.x * dir.x + s.position.z * dir.z + s.position.y * 0.6) / (c.r * 1.4), 0, 1), b = s.b; s.material.color.setRGB(b * lerp(0.7, 1.08, l), b * lerp(0.75, lerp(1.06, 0.96, warm), l), b * lerp(0.86, lerp(1.03, 0.82, warm), l)); }
    const near = grey ? [] : this.list.filter(c => !c.storm && c.g.visible).map(c => { const k = c.g.position.y / Math.max(0.25, dir.y), x = c.g.position.x - dir.x * k, z = c.g.position.z - dir.z * k; return [x, z, c.r * 1.25, c.th ? Math.min(1, c.v * 1.6) : 0.8, Math.hypot(x - cam.x, z - cam.z)]; }).sort((a, b) => a[4] - b[4]);
    LIGHT.uClouds.value.forEach((u, i) => { const n = near[i]; n ? u.set(n[0], n[1], n[2], n[3]) : u.set(0, 0, 1, 0); });
  }
  size(c, r, o) { for (const s of c.s) { s.position.x *= r / (c.r || 1); s.position.y *= r / (c.r || 1); s.position.z *= r / (c.r || 1); s.scale.set(r * s.k * 1.25, r * s.k * 0.9, 1); s.material.opacity = o; } c.r = r; }
  update(air, dt) {
    for (const c of this.list) {
      if (c.th) { // A cumulus marks a thermal that has reached cloud base; it lags, so it also outlives it.
        const th = c.th, want = th.on > 0.1 && th.top >= air.w.base - 1 ? th.on * th.k : 0; c.v = (c.v || 0) + (want - (c.v || 0)) * Math.min(1, dt / (c.init ? 45 : 0.001)); c.init = 1; c.g.visible = c.v > 0.03; if (!c.g.visible) continue;
        const H = air.w.base - th.y, l = H * air.U * 1.15 / (1.2 + air.w.wstar * 0.75); c.g.position.set(th.x + air.dx * l, air.w.base + 45, th.z + air.dz * l); this.size(c, 60 + 190 * c.v, Math.min(0.92, c.v * 2));
      } else if (c.storm) { c.g.position.x += 4 * dt; this.size(c, Math.min(2600, c.r + 3 * dt), 0.96); }
      else { c.g.position.x += air.dx * air.U * 1.4 * dt; c.g.position.z += air.dz * air.U * 1.4 * dt; }
    }
  }
}

export class World {
  constructor(parent, t) {
    const scene = this.root = new THREE.Group(), look = this.look = LOOKS[t.id]; parent.add(scene); this.parent = parent;
    this.scene = scene; this.t = t; const puff = this.puff = puffTexture();
    this.sun = new THREE.DirectionalLight(0xfff0d8, 3.1); this.sun.castShadow = true; this.sun.shadow.mapSize.set(2048, 2048); const s = this.sun.shadow.camera; s.left = s.bottom = -75; s.right = s.top = 75; s.near = 10; s.far = 900; this.sun.shadow.bias = -0.0006; this.sun.shadow.normalBias = 0.25;
    this.hemi = new THREE.HemisphereLight(0xbcd8f5, 0x8a8a58, 1.35); scene.add(this.sun, this.sun.target, this.hemi);
    this.fog = new THREE.Fog(0xc4d8e8, 900, 15000);
    this.sky = new THREE.Mesh(new THREE.SphereGeometry(19000, 32, 20), new THREE.ShaderMaterial({ side: THREE.BackSide, depthWrite: false, fog: false, uniforms: { top: { value: new THREE.Color() }, mid: { value: new THREE.Color() }, low: { value: new THREE.Color() }, warm: { value: new THREE.Color() }, sun: { value: new THREE.Vector3() }, glow: { value: 1 }, dusk: { value: 0 }, wisps: { value: 1 } }, vertexShader: 'varying vec3 d; void main(){ d = normalize(position); gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }', fragmentShader: `varying vec3 d; uniform vec3 top, mid, low, warm, sun; uniform float glow, dusk, wisps, uTime;
float h2(vec2 p){ return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453); } float vn(vec2 p){ vec2 i = floor(p), f = fract(p); f = f * f * (3.0 - 2.0 * f); return mix(mix(h2(i), h2(i + vec2(1, 0)), f.x), mix(h2(i + vec2(0, 1)), h2(i + vec2(1, 1)), f.x), f.y); }
void main(){ vec3 n = normalize(d); float h = max(n.y, 0.0), s = max(dot(n, sun), 0.0), side = 0.5 + 0.5 * dot(normalize(n.xz + 1e-4), normalize(sun.xz + 1e-4));
  vec3 c = mix(low, mid, smoothstep(0.0, 0.2, h)); c = mix(c, top, smoothstep(0.1, 0.75, h)); c = mix(c, warm, dusk * exp(-h * 7.0) * (0.25 + 0.75 * side * side));
  if (n.y > 0.02) { vec2 p = n.xz / (n.y + 0.12); p += 0.35 * vec2(vn(p * 1.3), vn(p * 1.3 + 7.0)); p = vec2(p.x * 0.9 + p.y * 0.35, p.y * 2.3 - p.x * 0.6) + uTime * 0.0015; // thin high cloud, brushed by the wind up there
    float w = vn(p * 1.1) * 0.5 + vn(p * 2.7) * 0.28 + vn(p * 6.1) * 0.14 + vn(p * 13.0) * 0.08; c = mix(c, mix(vec3(1.0), warm, dusk * 0.6 * side) * 1.02, wisps * smoothstep(0.5, 0.95, w) * smoothstep(0.02, 0.3, n.y) * 0.6); }
  c += glow * vec3(1.0, 0.84, 0.58) * (pow(s, 1400.0) * 7.0 + pow(s, 90.0) * 0.28 + pow(s, 9.0) * 0.16); gl_FragColor = vec4(c, 1.0);
#include <tonemapping_fragment>
#include <colorspace_fragment>
}` })); this.sky.material.onBeforeCompile = share;
    this.sky.renderOrder = 10; scene.add(this.sky);   // drawn after the land, so hidden sky costs nothing
    buildGround(scene, t); this.trees = new Trees(scene, t); this.clouds = new Clouds(scene, cloudTextures()); this.sunMap = new SunMap(t, this.trees, t.far);
    if (look) {
      houses(scene, t, this.trees, look.houses.map(o => ({ ...o }))); if (look.church) church(scene, t, look.church.x, look.church.z); if (t.site.light) { lighthouse(scene, t, t.site.light); this.trees.houses.push({ ...t.site.light, y: t.height(t.site.light.x, t.site.light.z), h: 30, r: 3.5 }); } if (look.dust) this.dust = new Dust(scene, puff);
      this.socks = look.socks(t).map(a => new Sock(scene, t, ...a)); this.smoke = look.smoke(t).map(([x, z, h]) => new Smoke(scene, t, x, z, puff, h)); this.targets(look.ring); this.show(); this.setLight({}); return;
    }
    village(scene, t, this.trees); const ch = t.site.chapel; houses(scene, t, this.trees, [{ x: ch.x, z: ch.z, w: 8, d: 14, h: 6, a: 0.3, wall: 0xf7f3ea, roof: 0xa83a2a }]); church(scene, t, ch.x + 9, ch.z - 6);
    const L = t.launch, H = t.hillLaunch;
    this.socks = [new Sock(scene, t, L.x - 14, L.z - 24, 5), new Sock(scene, t, FIELD.x + 48, FIELD.z + 66), new Sock(scene, t, H.x + 4, H.z - 22, 4.5), new Sock(scene, t, HILL_LZ.x + 20, HILL_LZ.z + 46), new Sock(scene, t, FLAT.x - 22, FLAT.z - 16, 4.5), new Sock(scene, t, 640, 90, 5)];
    this.smoke = [new Smoke(scene, t, FIELD.x + 176, 152, puff, 10), new Smoke(scene, t, roadX(470) + 30, 470, puff, 10), new Smoke(scene, t, HILL.x + 262, HILL.z + 212, puff, 10)];
    this.targets([FIELD, HILL_LZ]); this.show(); this.setLight({});
  }
  // One place is shown at a time; the others stay built but hidden.
  show(on = true) { this.root.visible = on; if (on) { this.parent.fog = this.fog; const k = this.look ? this.look.grass : { a: 0x64913f, b: 0xa9b65e, min: -9, max: 520, flowers: [0xffffff, 0xffd83d, 0xb58be0, 0xff7a6b] }; if (k && !this.grass) this.grass = new Grass(this.root, this.t, k); } }
  targets(list) {
    const { scene, t } = this;
    // Landing target: a cloth cross with the 7.6 m ring used for the P2 landing task.
    const cloth = new THREE.MeshLambertMaterial({ color: 0xffffff, side: THREE.DoubleSide }), ringM = new THREE.MeshBasicMaterial({ color: 0xffd500, side: THREE.DoubleSide });
    for (const o of list) { const y = t.height(o.x, o.z) + 0.12; for (const a of [0.785, -0.785]) { const m = new THREE.Mesh(new THREE.PlaneGeometry(7, 1.1), cloth); m.rotation.set(-Math.PI / 2, 0, a); m.position.set(o.x, y, o.z); m.receiveShadow = true; scene.add(m); } const r = new THREE.Mesh(new THREE.RingGeometry(7.3, 7.75, 48), ringM); r.rotation.x = -Math.PI / 2; r.position.set(o.x, y, o.z); scene.add(r); }
  }
  setLight(w) {
    const el = w.sunEl ?? 42, az = w.sunAz ?? 205, e = el * Math.PI / 180, a = az * Math.PI / 180; this.dir = new THREE.Vector3(Math.sin(a) * Math.cos(e), Math.sin(e), -Math.cos(a) * Math.cos(e));
    const g = !!w.grey, warm = this.warm = g ? 0 : smooth(46, 14, el), K = this.look, u = this.sky.material.uniforms; this.grey = g;
    this.sun.color.set(0xfff0d6).lerp(new THREE.Color(0xffc88e), warm); this.sun.intensity = g ? 1.0 : lerp(3.0, 3.1, warm); this.hemi.intensity = g ? 1.75 : lerp(1.6, 1.95, warm);
    this.hemi.color.set(g ? 0xcfd6de : 0xa9c8ff); this.hemi.groundColor.set(K?.bounce ?? 0x8f9a5a);
    u.top.value.set(g ? 0x71849a : K?.top ?? 0x2367c4); u.mid.value.set(g ? 0x97a5b2 : K?.mid ?? 0x6cabe6); u.low.value.set(g ? 0xb4bec6 : K?.low ?? 0xc4e0f2); u.warm.value.set(K?.warm ?? 0xffcb94); u.dusk.value = g ? 0 : 0.18 + 0.72 * warm; u.wisps.value = g ? 0 : w.storm ? 0.4 : 1; u.sun.value.copy(this.dir); u.glow.value = g ? 0.08 : 1;
    this.fogColor = u.low.value.clone().lerp(u.warm.value, g ? 0 : 0.1 + 0.35 * warm); this.fog.color.copy(this.fogColor); this.haze = w.haze ?? K?.haze ?? 1; this.mist = (g ? 1.6 : K?.mist ?? 1) * 0.00007 * (1 + warm);
    LIGHT.uSun.value.copy(this.dir); LIGHT.uSunCol.value.copy(this.sun.color).multiplyScalar(g ? 0.12 : 1); LIGHT.uSkyLow.value.copy(this.fogColor); LIGHT.uSkyTop.value.copy(u.mid.value).lerp(u.top.value, 0.4);
  }
  update(air, dt, time, cam, focus, inCloud) {
    this.sunMap.bake(this.dir); this.sunMap.use(this.grey ? 0.35 : 1); LIGHT.uNear.value.copy(this.near ??= new THREE.Vector2());
    this.sky.position.copy(cam.position); this.trees.update(cam.position); this.grass?.update(cam.position);
    LIGHT.uTime.value = time; const wd = air.at([focus[0], this.t.height(focus[0], focus[2]) + 3, focus[2]]), wv = LIGHT.uWind.value; wv.x += (wd[0] - wv.x) * Math.min(1, dt); wv.y += (wd[2] - wv.y) * Math.min(1, dt); LIGHT.uMist.value = this.mist;
    for (const s of this.socks) s.update(air, dt, time); for (const s of this.smoke) s.update(air, dt); this.clouds.update(air, dt); this.clouds.light(this.dir, this.warm, cam.position, this.grey); this.dust?.update(air, time);
    this.fog.near = lerp(900 / this.haze, 2, inCloud); this.fog.far = lerp(16000 / this.haze, 45, inCloud); this.fog.color.copy(this.fogColor).lerp(WHITE, inCloud * 0.7);
    // Shadow map follows the point where the glider's shadow falls.
    const g = this.t.height(focus[0], focus[2]), agl = Math.max(0, focus[1] - g); let k = agl / this.dir.y; k = Math.min(k, 260); this.near.set(focus[0] - this.dir.x * k, focus[2] - this.dir.z * k);
    this.sun.target.position.set(focus[0] - this.dir.x * k, g, focus[2] - this.dir.z * k); this.sun.position.copy(this.sun.target.position).addScaledVector(this.dir, 420);
  }
}
const WHITE = new THREE.Color(0xf4f6f8);
