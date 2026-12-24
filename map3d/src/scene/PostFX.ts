import {
  DepthTexture,
  HalfFloatType,
  LinearFilter,
  NearestFilter,
  ShaderMaterial,
  Vector2,
  WebGLRenderTarget,
  type Camera,
  type PerspectiveCamera,
  type Scene,
  type WebGLRenderer,
} from 'three';
import { FullScreenQuad } from 'three/examples/jsm/postprocessing/Pass.js';
import { MAT } from '../islands/kit/materials';
import { isTouch } from '../config';
import { tier } from '../tier';

/**
 * Experimental art styles, applied as one full-screen pass over the rendered
 * scene (plus its depth). `none` renders straight to the canvas as before.
 */
export type Style = 'none' | 'pixel' | 'anime' | 'toy';

export const STYLES: { id: Style; label: string }[] = [
  { id: 'none', label: 'Standard' },
  { id: 'pixel', label: 'Pixel art' },
  { id: 'anime', label: 'Cozy anime' },
  { id: 'toy', label: 'Miniature toy' },
];

/**
 * Objects on this layer (the text labels) skip the styled pass and are drawn
 * crisp on top of it, so tilt-shift blur and pixelation never smear the text.
 */
export const OVERLAY_LAYER = 1;

/**
 * The site's look is the miniature toy style. `?style=<id>` overrides it for
 * debugging (the island QA captures use `?style=none` to see past the blur);
 * there's no in-page picker.
 */
export function artStyle(): Style {
  const asked = new URLSearchParams(window.location.search).get('style');
  return STYLES.some((s) => s.id === asked) ? (asked as Style) : 'toy';
}

/** Screen pixels per art pixel in the pixel-art style. */
const PIXEL_SIZE = 4;

const vertexShader = /* glsl */ `
varying vec2 vUv;
void main() {
  vUv = uv;
  gl_Position = vec4(position.xy, 0.0, 1.0);
}`;

const common = /* glsl */ `
#include <packing>
uniform sampler2D tColor;
uniform sampler2D tDepth;
uniform vec2 uTexel;
uniform float uNear;
uniform float uFar;
varying vec2 vUv;

/** Inverse view depth: linear in screen space across any flat surface. */
float invDepth(vec2 uv) {
  return 1.0 / -perspectiveDepthToViewZ(texture2D(tDepth, uv).x, uNear, uFar);
}

/**
 * How strongly this pixel sits on the near side of a silhouette, from the
 * Laplacian of inverse depth. Flat or gently curved surfaces (the ocean at a
 * grazing angle included) give ~0.
 */
float silhouette(vec2 uv, vec2 step) {
  float c = invDepth(uv);
  float lap = invDepth(uv + vec2(step.x, 0.0)) + invDepth(uv - vec2(step.x, 0.0))
            + invDepth(uv + vec2(0.0, step.y)) + invDepth(uv - vec2(0.0, step.y)) - 4.0 * c;
  return max(-lap, 0.0) / c;
}

vec3 saturate3(vec3 c, float amount) {
  float l = dot(c, vec3(0.2126, 0.7152, 0.0722));
  return max(mix(vec3(l), c, amount), 0.0);
}`;

const pixelShader = /* glsl */ `
${common}
uniform vec2 uRes;

float bayer4(vec2 p) {
  vec2 q = mod(floor(p), 4.0);
  float m[16] = float[16](0.0, 8.0, 2.0, 10.0, 12.0, 4.0, 14.0, 6.0, 3.0, 11.0, 1.0, 9.0, 15.0, 7.0, 13.0, 5.0);
  return m[int(q.y * 4.0 + q.x)] / 16.0;
}

void main() {
  vec3 c = texture2D(tColor, vUv).rgb;
  c = saturate3(c, 1.2);
  // Dark outline on the near side of every silhouette, one art pixel wide.
  float edge = step(0.008, silhouette(vUv, uTexel));
  c *= 1.0 - edge * 0.5;
  // A limited palette: posterize in display space with a light ordered dither.
  vec3 s = pow(c, vec3(1.0 / 2.2));
  float levels = 8.0;
  s = floor(s * levels + bayer4(vUv * uRes) * 0.5 + 0.25) / levels;
  gl_FragColor = vec4(pow(clamp(s, 0.0, 1.0), vec3(2.2)), 1.0);
  #include <colorspace_fragment>
}`;

const animeShader = /* glsl */ `
${common}
uniform float uLine;

void main() {
  vec3 c = texture2D(tColor, vUv).rgb;
  float l = max(dot(c, vec3(0.2126, 0.7152, 0.0722)), 1e-4);

  // Cel shading: snap brightness to a few soft-edged bands, keeping each pixel's hue.
  float ls = pow(l, 1.0 / 2.2) * 4.0;
  float band = (floor(ls) + smoothstep(0.3, 0.7, fract(ls))) / 4.0;
  c *= pow(band, 2.2) / l;
  // Shadows lean cool and lavender, lit areas warm, like painted backgrounds.
  float shade = 1.0 - smoothstep(0.2, 0.5, band);
  c = mix(c * vec3(1.05, 1.02, 0.95), c * vec3(0.84, 0.86, 1.12), shade * 0.5);
  c = saturate3(c, 1.18);

  // A soft glow around bright areas.
  vec3 glow = vec3(0.0);
  for (int i = 0; i < 8; i++) {
    float a = float(i) * 0.785398;
    vec2 o = vec2(cos(a), sin(a)) * uTexel * 7.0 * uLine;
    glow += max(texture2D(tColor, vUv + o).rgb - 0.55, 0.0);
  }
  c += glow / 8.0 * 0.6;

  // Thin ink lines.
  float edge = smoothstep(0.003, 0.009, silhouette(vUv, uTexel * uLine));
  c = mix(c, vec3(0.13, 0.1, 0.16), edge * 0.8);
  gl_FragColor = vec4(c, 1.0);
  #include <colorspace_fragment>
}`;

const toyShader = /* glsl */ `
${common}
uniform float uBlur;
uniform float uSoft;
uniform vec2 uAspect;

void main() {
  vec3 sharp = texture2D(tColor, vUv).rgb;
  // Tilt-shift: in focus across the middle band, blurring toward the top and bottom.
  float amount = smoothstep(0.1, 0.48, abs(vUv.y - 0.5));
  float radius = mix(1.5, uBlur, amount) * uSoft;
  vec3 sum = vec3(0.0);
  float golden = 2.39996;
  for (int i = 0; i < 20; i++) {
    float r = sqrt((float(i) + 0.5) / 20.0);
    float a = float(i) * golden;
    sum += texture2D(tColor, vUv + vec2(cos(a), sin(a)) * r * radius * uTexel).rgb;
  }
  vec3 soft = sum / 20.0;
  vec3 c = mix(sharp, soft, amount);
  // Glossy plastic bloom on highlights.
  c += max(soft - 0.6, 0.0) * 0.5;

  // Bright, saturated, slightly contrasty, like painted plastic under studio light.
  c = saturate3(c, 1.35);
  c = pow(c, vec3(1.08)) * 1.1;
  c *= vec3(1.03, 1.0, 0.97);
  float v = length((vUv - 0.5) * uAspect);
  c *= 1.0 - smoothstep(0.45, 1.0, v) * 0.35;
  gl_FragColor = vec4(c, 1.0);
  #include <colorspace_fragment>
}`;

function material(fragmentShader: string, extra: Record<string, { value: unknown }> = {}) {
  return new ShaderMaterial({
    vertexShader,
    fragmentShader,
    depthTest: false,
    depthWrite: false,
    uniforms: {
      tColor: { value: null },
      tDepth: { value: null },
      uTexel: { value: new Vector2() },
      uNear: { value: 0.1 },
      uFar: { value: 100 },
      ...extra,
    },
  });
}

export class PostFX {
  private style: Style = 'none';
  private target: WebGLRenderTarget | null = null;
  private readonly quad = new FullScreenQuad();
  private readonly materials = {
    pixel: material(pixelShader, { uRes: { value: new Vector2() } }),
    anime: material(animeShader, { uLine: { value: 1 } }),
    toy: material(toyShader, { uBlur: { value: 10 }, uSoft: { value: 1 }, uAspect: { value: new Vector2(1, 1) } }),
  };
  private readonly size = new Vector2();
  private readonly roughness = MAT.solid.roughness;

  constructor(private readonly renderer: WebGLRenderer) {}

  get current(): Style {
    return this.style;
  }

  setStyle(style: Style) {
    this.style = style;
    // The toy look wants glossy plastic; everything else keeps the matte finish.
    MAT.solid.roughness = style === 'toy' ? 0.42 : this.roughness;
    this.rebuildTarget();
  }

  /** How much of the soft focus to apply: 1 for the map, little up close where the details matter. */
  set softness(amount: number) {
    this.materials.toy.uniforms.uSoft.value = amount;
  }

  /** Call after the renderer is resized. */
  resize() {
    this.rebuildTarget();
  }

  private rebuildTarget() {
    this.target?.depthTexture?.dispose();
    this.target?.dispose();
    this.target = null;
    if (this.style === 'none') return;

    this.renderer.getDrawingBufferSize(this.size);
    const pixel = this.style === 'pixel';
    const ratio = this.renderer.getPixelRatio();
    const w = pixel ? Math.max(1, Math.floor(this.size.x / (PIXEL_SIZE * ratio))) : this.size.x;
    const h = pixel ? Math.max(1, Math.floor(this.size.y / (PIXEL_SIZE * ratio))) : this.size.y;
    const filter = pixel ? NearestFilter : LinearFilter;
    this.target = new WebGLRenderTarget(w, h, {
      type: HalfFloatType,
      minFilter: filter,
      magFilter: filter,
      samples: pixel || tier !== 'full' ? 0 : isTouch ? 2 : 4,
      depthTexture: new DepthTexture(w, h),
    });

    const m = this.materials[this.style];
    m.uniforms.tColor.value = this.target.texture;
    m.uniforms.tDepth.value = this.target.depthTexture;
    m.uniforms.uTexel.value.set(1 / w, 1 / h);
    if (this.style === 'pixel') m.uniforms.uRes.value.set(w, h);
    if (this.style === 'anime') m.uniforms.uLine.value = Math.max(1, ratio * 0.75);
    if (this.style === 'toy') {
      m.uniforms.uBlur.value = 9 * ratio;
      m.uniforms.uAspect.value.set(w / h, 1);
    }
  }

  render(scene: Scene, camera: Camera) {
    if (!this.target || this.style === 'none') {
      camera.layers.enable(OVERLAY_LAYER);
      this.renderer.render(scene, camera);
      return;
    }
    camera.layers.disable(OVERLAY_LAYER);
    const m = this.materials[this.style];
    const cam = camera as PerspectiveCamera;
    m.uniforms.uNear.value = cam.near;
    m.uniforms.uFar.value = cam.far;
    this.renderer.setRenderTarget(this.target);
    this.renderer.render(scene, camera);
    this.renderer.setRenderTarget(null);
    this.quad.material = m;
    this.quad.render(this.renderer);
    // Labels last, sharp, over the styled image.
    const mask = camera.layers.mask;
    const autoClear = this.renderer.autoClear;
    // The renderer paints the scene background on every render; skip it here.
    const background = scene.background;
    scene.background = null;
    camera.layers.set(OVERLAY_LAYER);
    this.renderer.autoClear = false;
    this.renderer.clearDepth();
    this.renderer.render(scene, camera);
    this.renderer.autoClear = autoClear;
    scene.background = background;
    camera.layers.mask = mask;
  }
}
