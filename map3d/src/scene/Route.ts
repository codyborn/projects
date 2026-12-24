import { BufferAttribute, BufferGeometry, Color, Mesh, ShaderMaterial } from 'three';
import type { IslandSlot, YearMarker } from './Layout';
import { WAVES_GLSL } from './waves';

const vertexShader = /* glsl */ `
uniform float uTime;
attribute float aDist;
varying float vDist;
${WAVES_GLSL}
void main() {
  vec4 world = modelMatrix * vec4(position, 1.0);
  world.y = waveHeight(world.xz, uTime) + 0.025;
  vDist = aDist;
  gl_Position = projectionMatrix * viewMatrix * world;
}
`;

const fragmentShader = /* glsl */ `
uniform vec3 uColor;
uniform float uOpacity;
uniform float uTime;
varying float vDist;
void main() {
  float phase = fract(vDist / 0.6 - uTime * 0.15);
  if (phase > 0.5) discard;
  gl_FragColor = vec4(uColor, uOpacity);
}
`;

type P = [number, number];

/** The dashed path between consecutive stops, riding the waves. */
export class Route {
  readonly mesh: Mesh<BufferGeometry, ShaderMaterial>;

  constructor() {
    this.mesh = new Mesh(
      new BufferGeometry(),
      new ShaderMaterial({
        vertexShader,
        fragmentShader,
        transparent: true,
        depthWrite: false,
        uniforms: {
          uTime: { value: 0 },
          uColor: { value: new Color('#ffffff') },
          uOpacity: { value: 0.55 },
        },
      }),
    );
    this.mesh.frustumCulled = false;
  }

  build(islands: IslandSlot[], years: YearMarker[]) {
    const positions: number[] = [];
    const dists: number[] = [];
    const indices: number[] = [];
    const halfWidth = 0.07;
    // Phones lay the islands in one straight column.
    const single = islands.every((s) => s.x === islands[0].x);

    for (let i = 0; i < islands.length - 1; i++) {
      const a = islands[i];
      const b = islands[i + 1];
      let path: P[];
      if (b.crossesYear) {
        // Square the corner around the year label instead of cutting across it.
        const marker = years.find((y) => y.z > a.z && y.z < b.z);
        const midZ = marker ? marker.z + 1.0 : (a.z + b.z) / 2;
        // Straight down a single column there's no corner to go around: the
        // line picks up again below the year label (and the city's name above it).
        path = single ? [[b.x, midZ], [b.x, b.z]] : [[a.x, a.z], [a.x, midZ], [b.x, midZ], [b.x, b.z]];
      } else {
        path = [[a.x, a.z], [b.x, b.z]];
      }
      // Straight down a single column, the line would run through the city's
      // name and dates under the island, so it starts below them.
      if (single) {
        if (!b.crossesYear) trimEnd(path, 0, a.radius * 1.08 + 2.4);
      } else trimEnd(path, 0, a.radius * 0.85);
      trimEnd(path, path.length - 1, b.radius * 0.85);

      let dist = 0;
      for (let s = 0; s < path.length - 1; s++) {
        const [x0, z0] = path[s];
        const [x1, z1] = path[s + 1];
        const len = Math.hypot(x1 - x0, z1 - z0);
        if (len < 1e-3) continue;
        // Subdivide so the ribbon can follow the wave surface.
        const steps = Math.max(1, Math.ceil(len / 0.4));
        const nx = (-(z1 - z0) / len) * halfWidth;
        const nz = ((x1 - x0) / len) * halfWidth;
        const base = positions.length / 3;
        for (let k = 0; k <= steps; k++) {
          const t = k / steps;
          const x = x0 + (x1 - x0) * t;
          const z = z0 + (z1 - z0) * t;
          positions.push(x - nx, 0, z - nz, x + nx, 0, z + nz);
          dists.push(dist + len * t, dist + len * t);
        }
        for (let k = 0; k < steps; k++) {
          const v = base + k * 2;
          indices.push(v, v + 1, v + 2, v + 1, v + 3, v + 2);
        }
        dist += len;
      }
    }

    const g = new BufferGeometry();
    g.setAttribute('position', new BufferAttribute(new Float32Array(positions), 3));
    g.setAttribute('aDist', new BufferAttribute(new Float32Array(dists), 1));
    g.setIndex(indices);
    this.mesh.geometry.dispose();
    this.mesh.geometry = g;
  }

  update(time: number, opacity: number, night: number) {
    const u = this.mesh.material.uniforms;
    u.uTime.value = time;
    u.uOpacity.value = opacity;
    (u.uColor.value as Color).setRGB(1 - night, 1 - night * 0.45, 1 - night * 0.45);
  }
}

/** Pulls the end of a polyline back by `amount`, toward its neighbour. */
function trimEnd(path: P[], end: number, amount: number) {
  const inner = end === 0 ? 1 : end - 1;
  const [ex, ez] = path[end];
  const [ix, iz] = path[inner];
  const len = Math.hypot(ix - ex, iz - ez);
  const t = Math.min(amount / Math.max(len, 1e-3), 0.45);
  path[end] = [ex + (ix - ex) * t, ez + (iz - ez) * t];
}
