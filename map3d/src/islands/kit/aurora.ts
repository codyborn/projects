import { AdditiveBlending, BufferAttribute, BufferGeometry, DoubleSide, Mesh, ShaderMaterial, Vector3 } from 'three';
import type { Kit } from './core';
import { nightLevel, timeUniform } from './materials';

/**
 * Northern lights: curtains of green light hanging over an island, rippling
 * and shimmering. Only visible at night; they fade in with the theme.
 */

const material = new ShaderMaterial({
  uniforms: { uTime: timeUniform, uNight: nightLevel },
  transparent: true,
  depthWrite: false,
  side: DoubleSide,
  blending: AdditiveBlending,
  fog: false,
  vertexShader: /* glsl */ `
uniform float uTime;
attribute vec2 aCurtain;
varying vec2 vCurtain;
void main() {
  vCurtain = aCurtain;
  vec3 p = position;
  // Slow folds travelling along the curtain, swinging more at the top.
  float fold = sin(aCurtain.x * 9.0 + uTime * 0.35) * 0.05 + sin(aCurtain.x * 23.0 - uTime * 0.6) * 0.02;
  p.z += fold * (0.4 + aCurtain.y);
  gl_Position = projectionMatrix * modelViewMatrix * vec4(p, 1.0);
}`,
  fragmentShader: /* glsl */ `
uniform float uTime;
uniform float uNight;
varying vec2 vCurtain;
void main() {
  float u = vCurtain.x;
  float v = vCurtain.y;
  // Vertical rays that drift and flicker.
  float rays = 0.5 + 0.5 * sin(u * 70.0 + uTime * 0.8 + sin(u * 11.0 - uTime * 0.3) * 4.0);
  rays = 0.35 + 0.65 * pow(rays, 2.5);
  float shimmer = 0.75 + 0.25 * sin(uTime * 1.7 + u * 31.0);
  // A bright lower hem fading up into the dark.
  float hem = smoothstep(0.0, 0.08, v) * (1.0 - smoothstep(0.25, 1.0, v));
  float ends = smoothstep(0.0, 0.18, u) * (1.0 - smoothstep(0.82, 1.0, u));
  vec3 green = vec3(0.25, 1.0, 0.55);
  vec3 violet = vec3(0.55, 0.3, 0.95);
  vec3 col = mix(green, violet, smoothstep(0.45, 1.0, v));
  col *= 1.0 + (1.0 - smoothstep(0.0, 0.2, v)) * 0.8;
  float a = rays * shimmer * hem * ends * uNight * 0.75;
  gl_FragColor = vec4(col, a);
}`,
});

/** One curtain following `points` (a gentle arc), `height` tall. */
function curtain(points: Vector3[], height: number): BufferGeometry {
  const cols = points.length;
  const rows = 8;
  const pos = new Float32Array(cols * rows * 3);
  const uv = new Float32Array(cols * rows * 2);
  for (let i = 0; i < cols; i++) {
    for (let j = 0; j < rows; j++) {
      const v = j / (rows - 1);
      const p = points[i];
      const o = (i * rows + j) * 3;
      pos[o] = p.x;
      pos[o + 1] = p.y + v * height;
      pos[o + 2] = p.z - v * height * 0.25;
      uv[(i * rows + j) * 2] = i / (cols - 1);
      uv[(i * rows + j) * 2 + 1] = v;
    }
  }
  const index: number[] = [];
  for (let i = 0; i < cols - 1; i++) {
    for (let j = 0; j < rows - 1; j++) {
      const a = i * rows + j;
      const b = a + rows;
      index.push(a, b, a + 1, b, b + 1, a + 1);
    }
  }
  const g = new BufferGeometry();
  g.setAttribute('position', new BufferAttribute(pos, 3));
  g.setAttribute('aCurtain', new BufferAttribute(uv, 2));
  g.setIndex(index);
  return g;
}

/**
 * Aurora bands over the back of an island: `y` is the lower hem, the bands
 * reach `height` above it.
 */
export function aurora(k: Kit, y: number, height = 0.6) {
  const band = (z: number, span: number, bend: number, phase: number) =>
    Array.from({ length: 40 }, (_, i) => {
      const t = i / 39;
      const x = (t - 0.5) * span;
      return new Vector3(x, y + Math.sin(t * Math.PI) * 0.06, z + Math.sin(t * Math.PI * 1.6 + phase) * bend);
    });
  k.part(() => {
    const mesh = new Mesh(curtain(band(-0.55, 2.0, 0.22, 0), height), material);
    mesh.add(new Mesh(curtain(band(-0.8, 1.6, 0.16, 1.4), height * 0.8), material));
    mesh.renderOrder = 10;
    mesh.frustumCulled = false;
    return {
      object: mesh,
      update() {
        mesh.visible = nightLevel.value > 0.01;
      },
    };
  });
}
