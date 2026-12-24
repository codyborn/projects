import {
  Mesh,
  PlaneGeometry,
  ShaderMaterial,
  UniformsLib,
  UniformsUtils,
  Vector3,
  Vector4,
  type Color,
} from 'three';
import { WAVES_GLSL } from './waves';

export const MAX_ISLANDS = 64;

/**
 * Short wind ripples that only bend the lighting. They don't move the surface,
 * so buoyancy can ignore them. Directions fan around the swell's heading, and
 * speeds follow the same dispersion rule as the swell.
 */
const RIPPLES = Array.from({ length: 7 }, (_, i) => {
  const angle = ((96 + (i % 2 ? 1 : -1) * (12 + i * 9)) * Math.PI) / 180;
  const wavelength = 0.55 + i * 0.17;
  const k = (2 * Math.PI) / wavelength;
  return { dx: Math.cos(angle), dz: Math.sin(angle), k, speed: 0.3 * Math.sqrt(9.8 * k), slope: 0.11 - i * 0.008 };
});

const RIPPLES_GLSL = /* glsl */ `
vec2 rippleSlope(vec2 p, float t) {
  vec2 s = vec2(0.0);
  ${RIPPLES.map(
    (r) =>
      `s += vec2(${r.dx.toFixed(4)}, ${r.dz.toFixed(4)}) * (${r.slope.toFixed(4)} * cos(dot(vec2(${r.dx.toFixed(4)}, ${r.dz.toFixed(4)}), p) * ${r.k.toFixed(4)} + t * ${r.speed.toFixed(4)}));`,
  ).join('\n  ')}
  return s;
}
`;

const vertexShader = /* glsl */ `
uniform float uTime;
varying vec3 vWorld;
#include <fog_pars_vertex>
${WAVES_GLSL}

void main() {
  vec4 world = modelMatrix * vec4(position, 1.0);
  world.y += waveHeight(world.xz, uTime);
  vWorld = world.xyz;
  vec4 mvPosition = viewMatrix * world;
  gl_Position = projectionMatrix * mvPosition;
  #include <fog_vertex>
}
`;

const fragmentShader = /* glsl */ `
uniform float uTime;
uniform vec3 uShallow;
uniform vec3 uDeep;
uniform vec3 uFoam;
uniform vec3 uSunDir;
uniform vec3 uSunColor;
uniform vec4 uIslands[${MAX_ISLANDS}];
uniform int uIslandCount;
varying vec3 vWorld;
#include <fog_pars_fragment>
${WAVES_GLSL}
${RIPPLES_GLSL}

float hash(vec2 p) {
  return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453);
}

float valueNoise(vec2 p) {
  vec2 i = floor(p);
  vec2 f = fract(p);
  f = f * f * (3.0 - 2.0 * f);
  return mix(mix(hash(i), hash(i + vec2(1.0, 0.0)), f.x), mix(hash(i + vec2(0.0, 1.0)), hash(i + vec2(1.0, 1.0)), f.x), f.y);
}

void main() {
  vec2 p = vWorld.xz;
  vec3 viewDir = normalize(cameraPosition - vWorld);
  // Ripples fade out with distance before they alias into shimmer.
  float near = 1.0 - smoothstep(22.0, 40.0, length(cameraPosition - vWorld));

  // Slopes are exaggerated for shading only, so the swell shows without
  // making the waves (and everything floating on them) taller.
  vec3 n = waveNormal(p, uTime);
  vec2 slope = vec2(n.x, n.z) * 3.0 - rippleSlope(p, uTime) * near;
  n = normalize(vec3(slope.x, n.y, slope.y));
  float h = waveHeight(p, uTime);

  // Open water darkens in broad, slowly drifting patches, like depth changing
  // under the surface; the light turquoise is kept for the shallows.
  float depth = valueNoise(p * 0.06 + vec2(uTime * 0.004, 0.0)) * 0.65 + valueNoise(p * 0.15 - vec2(0.0, uTime * 0.006)) * 0.35;
  vec3 open = mix(uDeep * 1.12, uDeep * vec3(0.62, 0.74, 0.86), depth);

  // Color comes mostly from lighting the swell; height only lifts the crests a
  // touch, since strong height tinting reads as blotches sliding past on scroll.
  float fresnel = pow(1.0 - clamp(dot(n, viewDir), 0.0, 1.0), 3.0);
  vec3 color = mix(open, uShallow, clamp(0.12 + h * 2.0 + fresnel * 0.45, 0.0, 1.0));

  // Shallows and surf around each island.
  float surf = 0.0;
  float shallow = 0.0;
  for (int i = 0; i < ${MAX_ISLANDS}; i++) {
    if (i >= uIslandCount) break;
    vec4 isl = uIslands[i];
    float d = length(p - isl.xy) - isl.z;
    shallow = max(shallow, smoothstep(2.2, 0.0, d));
    float ring = smoothstep(0.45, 0.0, d) * (0.55 + 0.45 * sin(d * 18.0 - uTime * 2.6 + isl.w));
    surf = max(surf, ring * step(-0.2, d));
  }
  color = mix(color, uShallow * 1.05, shallow * 0.8);

  float diffuse = clamp(dot(n, uSunDir), 0.0, 1.0);
  color *= 0.78 + 0.3 * diffuse;
  vec3 halfVec = normalize(uSunDir + viewDir);
  float spec = pow(max(dot(n, halfVec), 0.0), 220.0);
  color += uSunColor * spec * 0.7;

  color = mix(color, uFoam, surf * 0.75);

  gl_FragColor = vec4(color, 1.0);
  #include <colorspace_fragment>
  #include <fog_fragment>
}
`;

export class Ocean {
  readonly mesh: Mesh<PlaneGeometry, ShaderMaterial>;
  private readonly islands: Vector4[] = Array.from({ length: MAX_ISLANDS }, () => new Vector4());

  constructor(segments: number) {
    const geometry = new PlaneGeometry(140, 160, segments, segments);
    geometry.rotateX(-Math.PI / 2);
    const material = new ShaderMaterial({
      vertexShader,
      fragmentShader,
      fog: true,
      uniforms: UniformsUtils.merge([
        UniformsLib.fog,
        {
          uTime: { value: 0 },
          uShallow: { value: null },
          uDeep: { value: null },
          uFoam: { value: null },
          uSunDir: { value: new Vector3(0.4, 0.8, 0.3).normalize() },
          uSunColor: { value: null },
          uIslands: { value: this.islands },
          uIslandCount: { value: 0 },
        },
      ]),
    });
    this.mesh = new Mesh(geometry, material);
    this.mesh.frustumCulled = false;
    this.mesh.renderOrder = -1;
  }

  setIslands(list: { x: number; z: number; radius: number }[]) {
    list.slice(0, MAX_ISLANDS).forEach((isl, i) => {
      this.islands[i].set(isl.x, isl.z, isl.radius, i * 1.7);
    });
    this.mesh.material.uniforms.uIslandCount.value = Math.min(list.length, MAX_ISLANDS);
  }

  setColors(shallow: Color, deep: Color, foam: Color, sun: Color) {
    const u = this.mesh.material.uniforms;
    u.uShallow.value = shallow;
    u.uDeep.value = deep;
    u.uFoam.value = foam;
    u.uSunColor.value = sun;
  }

  setSunDirection(dir: Vector3) {
    this.mesh.material.uniforms.uSunDir.value.copy(dir).normalize();
  }

  /** Keeps the finite plane under the camera; waves are in world space so nothing swims. */
  follow(focusZ: number, time: number) {
    this.mesh.position.set(0, 0, Math.round(focusZ) - 30);
    this.mesh.material.uniforms.uTime.value = time;
  }
}
