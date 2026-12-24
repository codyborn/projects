import { Box3, BufferAttribute, BufferGeometry, Cache, Color, DoubleSide, Group, Matrix4, Mesh, SRGBColorSpace, Vector3, type Material, type MeshStandardMaterial, type Object3D, type Texture } from 'three';
import { GLTFLoader } from 'three/examples/jsm/loaders/GLTFLoader.js';
import { mergeGeometries, mergeVertices } from 'three/examples/jsm/utils/BufferGeometryUtils.js';
import { clone as cloneSkinned } from 'three/examples/jsm/utils/SkeletonUtils.js';
import FILES from 'virtual:kenney-files';
import { MODELS_BASE } from '../../config';
import { xf, type Bucket, type Kit } from './core';
import { MAT, nightLevel } from './materials';

/**
 * Kenney's CC0 kits (kenney.nl), vendored under public/models/kenney/<kit>/.
 * Name a model by its path ('nature/tree_oak.glb') anywhere in src/islands and
 * the build picks it up (see the `kenney-files` plugin in vite.config.ts).
 *
 * Each model is flattened once into a single vertex-colored geometry: flat
 * material colors (Nature Kit) and colormap atlas cells (the textured kits)
 * become per-vertex colors. Placing one then bakes it into the island's merged
 * mesh like any other piece, so a recipe can scatter hundreds of them for the
 * same few draw calls. Models are normalized to height 1 with their base
 * centered on the origin, and scaled to the height a recipe asks for.
 */

export type KenneyFile = `${string}/${string}.glb`;

/** Nature Kit factor colors, remapped onto the island palette. */
const RECOLOR: Record<string, string> = {
  leafsGreen: '#5cb83a',
  grass: '#6cbf3c',
  leafsDark: '#2f8f46',
  leafsFall: '#e8842c',
};

interface Baked {
  buckets: Partial<Record<Bucket, BufferGeometry>>;
  halfX: number;
  halfZ: number;
  /** Undoes the height-1 normalization, back to the kit's own units (for modular pieces). */
  native: Matrix4;
}

const loader = new GLTFLoader();
const baked = new Map<string, Baked>();
/** Models kept with their own textured materials (see `textured`), normalized like `baked`. */
const scenes = new Map<string, Object3D>();
/** Their texture images, which must outlive the colour sampling. */
const keptImages = new Set<object>();
const pixels = new WeakMap<object, ImageData | null>();
/** Every atlas image decoded while loading, so they can be released after. */
const atlases = new Set<object>();

/**
 * Fetches the Kenney models the island code names. Missing files are skipped.
 * Production reads them all from one packed file (see vite.config.ts); dev
 * fetches them one by one so edits to the vendored models show up.
 */
export async function loadKenney(): Promise<void> {
  // Each kit's models share one 512px colour atlas. With three's cache on,
  // every model in a kit gets the same decoded image instead of its own copy,
  // and parsing one model at a time keeps the peak low: a phone that decodes
  // the atlas ~130 times at once runs out of memory and the tab crashes.
  Cache.enabled = true;
  try {
    if (!import.meta.env.DEV) {
      try {
        const res = await fetch(`${MODELS_BASE}kenney.pack`);
        if (res.ok) {
          const buf = await res.arrayBuffer();
          const headerLen = new DataView(buf).getUint32(0, true);
          const entries = JSON.parse(new TextDecoder().decode(new Uint8Array(buf, 4, headerLen))) as [KenneyFile, number, number][];
          const base = 4 + headerLen;
          for (const [file, offset, length] of entries) await prepare(file, buf.slice(base + offset, base + offset + length));
          return;
        }
      } catch (err) {
        console.warn('Kenney pack failed, loading models one by one', err);
      }
    }
    for (const file of FILES) await prepare(file as KenneyFile);
  } finally {
    // The atlases were only read for vertex colours; let them go.
    Cache.clear();
    Cache.enabled = false;
    for (const image of atlases) if (typeof ImageBitmap !== 'undefined' && image instanceof ImageBitmap && !keptImages.has(image)) image.close();
    atlases.clear();
  }
}

export function hasKenney(file: KenneyFile): boolean {
  return baked.has(file);
}

/** Footprint half-extents of a model at height 1 (x, z), or null if it isn't loaded. */
export function kenneySize(file: KenneyFile): { halfX: number; halfZ: number } | null {
  const b = baked.get(file);
  return b ? { halfX: b.halfX, halfZ: b.halfZ } : null;
}

export interface KenneyOptions {
  /** Footprint kind for overlap separation; `false` places it without one (it stays put). */
  footprint?: 'prop' | 'structure' | false;
  /** Tilt [x, z] in radians, applied before the yaw. */
  tilt?: [number, number];
  /** Per-axis stretch on top of the uniform height scale. */
  stretch?: [number, number, number];
  /**
   * Keep the kit's own units and origin: `height` becomes a uniform scale on
   * the original model. Modular pieces (cabin walls, roofs) only line up this way.
   */
  native?: boolean;
}

/**
 * Places a Kenney model standing at (x, y, z), `height` tall, turned `ry`.
 * Returns false when that model was not loaded, so the caller can fall back.
 */
export function kenney(k: Kit, file: KenneyFile, x: number, y: number, z: number, height: number, ry = 0, o: KenneyOptions = {}): boolean {
  const src = baked.get(file);
  if (!src) return false;
  const s = o.stretch ? ([height * o.stretch[0], height * o.stretch[1], height * o.stretch[2]] as [number, number, number]) : height;
  const m = xf(x, y, z, s, [o.tilt?.[0] ?? 0, ry, o.tilt?.[1] ?? 0]);
  if (o.native) m.multiply(src.native);
  const place = () => {
    for (const [bucket, geometry] of Object.entries(src.buckets) as [Bucket, BufferGeometry][]) k.bake(geometry, m, bucket);
    return true;
  };
  // Campfires stay with the flames a recipe stacks on them.
  const kind = o.footprint ?? (file.includes('campfire') ? false : file.includes('building') ? 'structure' : 'prop');
  return kind ? k.footprint(kind, place) : place();
}

/** A standalone mesh of a model (height 1), for things that move. */
export function kenneyMesh(file: KenneyFile): Mesh | null {
  const src = baked.get(file);
  if (!src?.buckets.solid) return null;
  const mesh = new Mesh(src.buckets.solid, MAT.solid);
  mesh.castShadow = true;
  mesh.receiveShadow = true;
  return mesh;
}

/**
 * A standalone model in the kit's own units and origin (for moving modular
 * pieces such as train cars, which only line up at their native scale).
 * Also returns the native bounding box.
 */
export function kenneyNativeMesh(file: KenneyFile): { object: Group; min: Vector3; max: Vector3 } | null {
  const src = baked.get(file);
  const mesh = kenneyMesh(file);
  if (!src || !mesh) return null;
  mesh.matrixAutoUpdate = false;
  mesh.matrix.copy(src.native);
  const object = new Group();
  object.add(mesh);
  const box = new Box3().setFromBufferAttribute(src.buckets.solid!.attributes.position as BufferAttribute).applyMatrix4(src.native);
  return { object, min: box.min, max: box.max };
}

/**
 * Places a model with its own textured materials, for detail (painted signs,
 * lattice) that per-vertex colours would lose. It stays a separate mesh
 * rather than merging into the island, so keep these few. `height` and
 * `ry` work as in `kenney`. Returns false when it isn't loaded.
 */
export function textured(
  k: Kit,
  file: KenneyFile,
  x: number,
  y: number,
  z: number,
  height: number,
  ry = 0,
  o: { footprint?: false; tint?: string; /** Lights up after dark in this colour (its texture glowing). */ glow?: string } = {},
): boolean {
  const base = scenes.get(file);
  if (!base) return false;
  const src = o.tint ? tinted(file, base, o.tint) : base;
  if (o.glow) return glowing3d(k, o.tint ? `${file}|${o.tint}` : file, src, o.glow, xf(x, y, z, height, [0, ry, 0]), o.footprint);
  const { halfX, halfZ } = src.userData as { halfX: number; halfZ: number };
  // SkeletonUtils.clone rebinds a rigged model's bones to the copy.
  const place = () => k.part(() => ({ object: cloneSkinned(src) }), xf(x, y, z, height, [0, ry, 0]), { halfX, halfZ });
  if (o.footprint === false) place();
  else k.footprint('structure', place);
  return true;
}

const lit = new Map<string, { scene: Object3D; materials: MeshStandardMaterial[] }>();
/** A copy whose materials glow (their own texture, in `color`) as the night comes in. */
function glowing3d(k: Kit, file: string, base: Object3D, color: string, m: Matrix4, footprint?: false): boolean {
  const key = `${file}|glow|${color}`;
  let entry = lit.get(key);
  if (!entry) {
    const scene = cloneSkinned(base);
    const materials: MeshStandardMaterial[] = [];
    const swap = new Map<Material, MeshStandardMaterial>();
    scene.traverse((o) => {
      const mesh = o as Mesh;
      if (!mesh.isMesh) return;
      const list = (Array.isArray(mesh.material) ? mesh.material : [mesh.material]).map((mat) => {
        if (!swap.has(mat)) {
          const c = (mat as MeshStandardMaterial).clone();
          c.emissive.set(color);
          c.emissiveIntensity = 0;
          const repaint = mat.onBeforeCompile;
          if (mat.userData.tinted) {
            // A repainted model glows in its new colour: the light follows the texture's shading, not its old colours.
            c.onBeforeCompile = (shader, renderer) => {
              repaint.call(mat, shader, renderer);
              shader.fragmentShader = shader.fragmentShader.replace(
                '#include <emissivemap_fragment>',
                `#include <emissivemap_fragment>
  totalEmissiveRadiance *= tintShade;`,
              );
            };
            c.customProgramCacheKey = () => `${mat.customProgramCacheKey()}-glow`;
          } else c.emissiveMap = c.map;
          swap.set(mat, c);
          materials.push(c);
        }
        return swap.get(mat)!;
      });
      mesh.material = Array.isArray(mesh.material) ? list : list[0];
    });
    scene.userData = { ...base.userData };
    entry = { scene, materials };
    lit.set(key, entry);
  }
  const { scene, materials } = entry;
  const { halfX, halfZ } = scene.userData as { halfX: number; halfZ: number };
  const place = () =>
    k.part(
      () => ({
        object: cloneSkinned(scene),
        update() {
          for (const mat of materials) mat.emissiveIntensity = nightLevel.value * 1.6;
        },
      }),
      m,
      { halfX, halfZ },
    );
  if (footprint === false) place();
  else k.footprint('structure', place);
  return true;
}

const repainted = new Map<string, Object3D>();
/**
 * The model repainted in one colour: its texture's light and shade kept, its
 * colours replaced by `tint` (Tokyo Tower's red and white become the Paris
 * hotel's bronze). Shared by every placement of that model and tint.
 */
function tinted(file: string, base: Object3D, tint: string): Object3D {
  const key = `${file}|${tint}`;
  const hit = repainted.get(key);
  if (hit) return hit;
  const copy = cloneSkinned(base);
  const color = new Color(tint);
  const glsl = `vec3(${color.r.toFixed(4)}, ${color.g.toFixed(4)}, ${color.b.toFixed(4)})`;
  const swap = new Map<Material, Material>();
  copy.traverse((o) => {
    const mesh = o as Mesh;
    if (!mesh.isMesh) return;
    const list = (Array.isArray(mesh.material) ? mesh.material : [mesh.material]).map((m) => {
      if (!swap.has(m)) {
        const c = (m as MeshStandardMaterial).clone();
        c.color.set('#ffffff');
        c.onBeforeCompile = (shader) => {
          shader.fragmentShader = shader.fragmentShader.replace(
            '#include <map_fragment>',
            `#include <map_fragment>
  float tintShade = 0.55 + 0.9 * dot(diffuseColor.rgb, vec3(0.299, 0.587, 0.114));
  diffuseColor.rgb = ${glsl} * tintShade;`,
          );
        };
        c.customProgramCacheKey = () => `tint-${tint}`;
        c.userData.tinted = true;
        swap.set(m, c);
      }
      return swap.get(m)!;
    });
    mesh.material = Array.isArray(mesh.material) ? list : list[0];
  });
  copy.userData = { ...base.userData };
  repainted.set(key, copy);
  return copy;
}

function keepTextured(file: string, scene: Object3D) {
  const box = new Box3().setFromObject(scene);
  const size = box.getSize(new Vector3());
  const s = 1 / Math.max(size.y, 1e-4);
  const root = new Group();
  scene.position.set(-(box.min.x + box.max.x) / 2, -box.min.y, -(box.min.z + box.max.z) / 2);
  root.add(scene);
  root.scale.setScalar(s);
  scene.traverse((o) => {
    const mesh = o as Mesh;
    if (!mesh.isMesh) return;
    mesh.castShadow = true;
    mesh.receiveShadow = true;
    for (const m of (Array.isArray(mesh.material) ? mesh.material : [mesh.material]) as MeshStandardMaterial[]) {
      if (m.map) m.map.anisotropy = 4;
      for (const t of [m.map, m.normalMap, m.emissiveMap, m.roughnessMap, m.metalnessMap, m.aoMap]) if (t?.image) keptImages.add(t.image);
      m.side = DoubleSide;
    }
  });
  const holder = new Group();
  holder.add(root);
  holder.userData = { halfX: (size.x * s) / 2, halfZ: (size.z * s) / 2 };
  scenes.set(file, holder);
}

/** Kept for callers from when Kenney models had their own materials; night now comes from the island material. */
export function shadeKenney(_night: number) {}

function imageData(tex: Texture): ImageData | null {
  const image = tex.image as (CanvasImageSource & { width: number; height: number }) | undefined;
  if (!image) return null;
  if (pixels.has(image)) return pixels.get(image)!;
  atlases.add(image);
  let data: ImageData | null = null;
  try {
    const canvas = document.createElement('canvas');
    canvas.width = image.width;
    canvas.height = image.height;
    const g = canvas.getContext('2d', { willReadFrequently: true })!;
    g.drawImage(image, 0, 0);
    data = g.getImageData(0, 0, image.width, image.height);
  } catch {
    data = null;
  }
  pixels.set(image, data);
  return data;
}

const tmpColor = new Color();
function sample(data: ImageData, tex: Texture, u: number, v: number, out: Color) {
  u = u - Math.floor(u);
  v = v - Math.floor(v);
  // glTF textures aren't flipped: v = 0 is the top row.
  const px = Math.min(data.width - 1, Math.floor(u * data.width));
  const py = Math.min(data.height - 1, Math.floor((tex.flipY ? 1 - v : v) * data.height));
  const i = (py * data.width + px) * 4;
  out.setRGB(data.data[i] / 255, data.data[i + 1] / 255, data.data[i + 2] / 255, SRGBColorSpace);
}

/** Kits whose buildings have windows worth lighting at night. */
const LIT_KITS = ['city-commercial/', 'city-suburban/', 'city-industrial/', 'fantasy-town/', 'castle/'];

/** Holiday snow shares the window swatch, so only its windows and lamps light up. */
function litModel(file: string): boolean {
  if (file.startsWith('holiday/')) return /window|lantern|lamp|light/.test(file);
  return LIT_KITS.some((kit) => file.startsWith(kit));
}

const srgb = new Color();
/**
 * Window glass in the Kenney atlases is the pale-blue swatch (and lantern
 * glass the pale yellow one). Those triangles go to the glass bucket, which
 * glows warm at night.
 */
function glowing(c: Color, lamp: boolean): boolean {
  srgb.copy(c).convertLinearToSRGB();
  const window = srgb.b > 0.78 && srgb.b - srgb.r > 0.08 && srgb.r > 0.44 && srgb.g > 0.6;
  const flame = lamp && srgb.r > 0.95 && srgb.g > 0.75 && srgb.b < 0.75;
  return window || flame;
}

/**
 * One mesh (or one material group of it) as non-indexed, world-placed,
 * vertex-colored triangles: the solid part and, for lit kits, the windows.
 */
function flatten(mesh: Mesh, mat: MeshStandardMaterial, start: number, count: number, lit: boolean, lamp: boolean): { solid: BufferGeometry | null; glass: BufferGeometry | null } {
  const tris = flattenAll(mesh, mat, start, count);
  if (!tris || !lit) return { solid: tris, glass: null };
  const col = tris.attributes.color as BufferAttribute;
  const keep: number[] = [];
  const glow: number[] = [];
  const c = new Color();
  for (let t = 0; t < col.count; t += 3) {
    c.fromBufferAttribute(col, t);
    (glowing(c, lamp) ? glow : keep).push(t);
  }
  if (!glow.length) return { solid: tris, glass: null };
  const pick = (starts: number[]) => {
    if (!starts.length) return null;
    const g = new BufferGeometry();
    for (const name of Object.keys(tris.attributes)) {
      const a = tris.attributes[name] as BufferAttribute;
      const out = new Float32Array(starts.length * 3 * a.itemSize);
      starts.forEach((t, i) => out.set((a.array as Float32Array).subarray(t * a.itemSize, (t + 3) * a.itemSize), i * 3 * a.itemSize));
      g.setAttribute(name, new BufferAttribute(out, a.itemSize));
    }
    return g;
  };
  const out = { solid: pick(keep), glass: pick(glow) };
  tris.dispose();
  return out;
}

function flattenAll(mesh: Mesh, mat: MeshStandardMaterial, start: number, count: number): BufferGeometry | null {
  const src = mesh.geometry;
  const index = src.index;
  const pos = src.attributes.position;
  const nor = src.attributes.normal;
  const uv = src.attributes.uv;
  const end = Math.min(start + count, index ? index.count : pos.count);
  const n = end - start;
  if (n < 3) return null;
  const P = new Float32Array(n * 3);
  const N = new Float32Array(n * 3);
  const C = new Float32Array(n * 3);
  const base = mat.color.clone();
  const recolor = RECOLOR[mat.name];
  if (recolor && !mat.map) base.set(recolor);
  const data = mat.map ? imageData(mat.map) : null;
  const p = new Vector3();
  const q = new Vector3();
  const normalMatrix = new Matrix4().copy(mesh.matrixWorld).invert().transpose();
  for (let t = 0; t < n; t += 3) {
    let cu = 0;
    let cv = 0;
    for (let c = 0; c < 3; c++) {
      const vi = index ? index.getX(start + t + c) : start + t + c;
      p.fromBufferAttribute(pos, vi).applyMatrix4(mesh.matrixWorld);
      P.set([p.x, p.y, p.z], (t + c) * 3);
      if (nor) {
        q.fromBufferAttribute(nor, vi).transformDirection(normalMatrix);
        N.set([q.x, q.y, q.z], (t + c) * 3);
      }
      if (uv) {
        cu += uv.getX(vi) / 3;
        cv += uv.getY(vi) / 3;
      }
    }
    // Atlas cells are flat swatches; sampling the triangle's centroid avoids bleeding from cell edges.
    if (data && mat.map && uv) {
      sample(data, mat.map, cu, cv, tmpColor);
      tmpColor.multiply(base);
    } else {
      tmpColor.copy(base);
    }
    for (let c = 0; c < 3; c++) C.set([tmpColor.r, tmpColor.g, tmpColor.b], (t + c) * 3);
  }
  const g = new BufferGeometry();
  g.setAttribute('position', new BufferAttribute(P, 3));
  if (nor) g.setAttribute('normal', new BufferAttribute(N, 3));
  else g.computeVertexNormals();
  g.setAttribute('color', new BufferAttribute(C, 3));
  return g;
}

async function prepare(file: KenneyFile, bytes?: ArrayBuffer) {
  if (baked.has(file)) return;
  let gltf;
  try {
    const url = `${MODELS_BASE}kenney/${file}`;
    gltf = bytes ? await loader.parseAsync(bytes, url.slice(0, url.lastIndexOf('/') + 1)) : await loader.loadAsync(url);
  } catch (err) {
    console.warn(`Kenney model failed: ${file}`, err);
    return;
  }
  const scene = gltf.scene;
  scene.updateMatrixWorld(true);
  if (file.startsWith('sketchfab/')) keepTextured(file, scene);
  const parts: BufferGeometry[] = [];
  const glassParts: BufferGeometry[] = [];
  const lit = litModel(file);
  const lamp = /lantern|lamp|light/.test(file);
  scene.traverse((o) => {
    const mesh = o as Mesh;
    if (!mesh.isMesh) return;
    const mats = (Array.isArray(mesh.material) ? mesh.material : [mesh.material]) as Material[];
    const groups = mesh.geometry.groups.length ? mesh.geometry.groups : [{ start: 0, count: Infinity, materialIndex: 0 }];
    for (const grp of groups) {
      const mat = mats[grp.materialIndex ?? 0] as MeshStandardMaterial | undefined;
      if (!mat || !('color' in mat)) continue;
      const g = flatten(mesh, mat, grp.start, grp.count, lit, lamp);
      if (g.solid) parts.push(g.solid);
      if (g.glass) glassParts.push(g.glass);
    }
  });
  // Weld the flattened triangles back into shared vertices (same position, normal and color).
  const weld = (list: BufferGeometry[]) => {
    if (!list.length) return null;
    const joined = mergeGeometries(list);
    for (const g of list) g.dispose();
    if (!joined) return null;
    const out = mergeVertices(joined, 1e-5);
    joined.dispose();
    return out;
  };
  const merged = weld(parts);
  const glass = weld(glassParts);
  if (!merged) return;
  const box = new Box3().setFromBufferAttribute(merged.attributes.position as BufferAttribute);
  if (glass) box.union(new Box3().setFromBufferAttribute(glass.attributes.position as BufferAttribute));
  const size = box.getSize(new Vector3());
  const s = 1 / Math.max(size.y, 1e-4);
  for (const g of glass ? [merged, glass] : [merged]) {
    g.translate(-(box.min.x + box.max.x) / 2, -box.min.y, -(box.min.z + box.max.z) / 2);
    g.scale(s, s, s);
  }
  const native = new Matrix4()
    .makeTranslation((box.min.x + box.max.x) / 2, box.min.y, (box.min.z + box.max.z) / 2)
    .multiply(new Matrix4().makeScale(1 / s, 1 / s, 1 / s));
  baked.set(file, { buckets: glass ? { solid: merged, glass } : { solid: merged }, halfX: (size.x * s) / 2, halfZ: (size.z * s) / 2, native });
}
