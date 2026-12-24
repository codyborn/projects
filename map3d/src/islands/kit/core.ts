import {
  BufferAttribute,
  BufferGeometry,
  Color,
  Euler,
  Group,
  Matrix4,
  Mesh,
  Quaternion,
  Vector2,
  Vector3,
  type Object3D,
} from 'three';
import { mergeGeometries } from 'three/examples/jsm/utils/BufferGeometryUtils.js';
import { MAT } from './materials';

/**
 * Islands are built in a unit space: radius ~1, waterline at y = 0, camera
 * looking from +z. Recipes describe an island by adding pieces to a `Kit`;
 * every static piece is baked into one vertex-colored mesh per material, so a
 * whole island costs a few draw calls. Anything that moves is a `Part`, created
 * fresh for each instance.
 */

export type Vec3 = [number, number, number];
export type Paint = string | Color;

/**
 * Placement matrix: position, uniform or per-axis scale, and rotation [x, y, z].
 * Rotation order is YXZ, so a piece tilts (x/z) in its own frame before it is
 * turned (y) to face somewhere.
 */
export function xf(x: number, y: number, z: number, s: number | Vec3 = 1, r: Vec3 = [0, 0, 0]): Matrix4 {
  const scale = typeof s === 'number' ? new Vector3(s, s, s) : new Vector3(...s);
  const q = new Quaternion().setFromEuler(new Euler(r[0], r[1], r[2], 'YXZ'));
  return new Matrix4().compose(new Vector3(x, y, z), q, scale);
}

export const v = (x: number, y: number, z: number) => new Vector3(x, y, z);

/** Orients +Y along `dir` (for trunks, cables, poles) and stretches it to `length`. */
export function along(from: Vector3, to: Vector3, radiusScale = 1): Matrix4 {
  const dir = to.clone().sub(from);
  const len = dir.length();
  const q = new Quaternion().setFromUnitVectors(new Vector3(0, 1, 0), dir.normalize());
  const mid = from.clone().add(to).multiplyScalar(0.5);
  return new Matrix4().compose(mid, q, new Vector3(radiusScale, len, radiusScale));
}

export type Bucket = 'solid' | 'glass' | 'water';

/**
 * Surface kinds the island material textures procedurally: ground tops get
 * mottled patches, earth sides get strata, rock gets streaky bands.
 */
export const TEX = { plain: 0, ground: 1, earth: 2, rock: 3 } as const;
export type TexKind = (typeof TEX)[keyof typeof TEX];

export interface Part {
  object: Object3D;
  update?(t: number, dt: number): void;
}
export type PartFactory = () => Part;

export interface PlacedPart {
  factory: PartFactory;
  matrix: Matrix4;
  /** Local XZ half-extents of the part when the matrix scale is 1. */
  halfX: number;
  halfZ: number;
}

export interface IslandTemplate {
  meshes: { bucket: Bucket; geometry: BufferGeometry }[];
  parts: PlacedPart[];
  /** The island top's outline (x, z), where it has one. */
  shore: Vector2[] | null;
}

/** A building stays put. A prop (tree, car, bush) can be slid off it. */
export type FootKind = 'structure' | 'prop';

export interface Footprint {
  kind: FootKind;
  minX: number;
  maxX: number;
  minZ: number;
  maxZ: number;
  geos: BufferGeometry[];
  parts: PlacedPart[];
}

/**
 * The ground a mountain or hill covers: an ellipse (rx, rz) around (x, z)
 * rising from `y` to `y + h`, coned (a peak) or rounded (a hill).
 */
export interface Peak {
  x: number;
  z: number;
  rx: number;
  rz: number;
  y: number;
  h: number;
  round: boolean;
}

export interface IslandInstance {
  object: Group;
  update(t: number, dt: number): void;
  /** The island top's outline (x, z), where it has one. */
  shore: Vector2[] | null;
}

const KEEP = new Set(['position', 'normal', 'aWater']);

function normalized(source: BufferGeometry, bucket: Bucket, keepColor = false): BufferGeometry {
  const g = source.clone();
  g.clearGroups();
  for (const name of Object.keys(g.attributes)) {
    if (keepColor && name === 'color') continue;
    if (!KEEP.has(name) || (name === 'aWater' && bucket !== 'water')) g.deleteAttribute(name);
  }
  if (!g.attributes.normal) g.computeVertexNormals();
  if (!g.index) {
    const n = g.attributes.position.count;
    const idx = new Uint32Array(n);
    for (let i = 0; i < n; i++) idx[i] = i;
    g.setIndex(new BufferAttribute(idx, 1));
  }
  if (bucket === 'water' && !g.attributes.aWater) {
    // Pools and tubs: still water, mostly "deep" with no banks to foam against.
    const n = g.attributes.position.count;
    const w = new Float32Array(n * 3);
    for (let i = 0; i < n; i++) w[i * 3 + 2] = 0.7;
    g.setAttribute('aWater', new BufferAttribute(w, 3));
  }
  return g;
}

/** Seeded xorshift so the same island always comes out the same. */
export function seeded(key: string): () => number {
  let s = 2166136261;
  for (let i = 0; i < key.length; i++) s = Math.imul(s ^ key.charCodeAt(i), 16777619);
  s = s >>> 0 || 1;
  return () => {
    s ^= s << 13;
    s ^= s >>> 17;
    s ^= s << 5;
    return (s >>> 0) / 4294967296;
  };
}

export class Kit {
  readonly rand: () => number;
  /** Coast of the island top, set by `puck`. Rivers and paths fit themselves to it. */
  shore: Vector2[] | null = null;
  /** Paint of the island top, set by `puck`; paths and banks blend toward it. */
  ground: Paint = '#6cbf3c';
  /** Height of the island top, set by `puck`. */
  topY = 0.36;
  /** Roads as actually laid (see `road`), so `traffic` can follow them. */
  readonly roads: { line: Vector3[]; width: number }[] = [];
  /** Set false for islands that should get no scattered flowers or stones (paved cities). */
  detail = true;
  private readonly stack: Matrix4[] = [new Matrix4()];
  private readonly buckets: Record<Bucket, BufferGeometry[]> = { solid: [], glass: [], water: [] };
  private readonly parts: PlacedPart[] = [];
  private readonly tmp = new Matrix4();
  private readonly color = new Color();
  private tex: TexKind = TEX.plain;
  /** Pieces dropped by the recipe, so a later pass can pull props out of buildings. */
  readonly footprints: Footprint[] = [];
  /** Mountains and hills, so props buried inside them can be cleared (see `clearBuried`). */
  readonly peaks: Peak[] = [];
  private capture: { kind: FootKind; geos: BufferGeometry[]; parts: PlacedPart[] } | null = null;

  constructor(seed = 'island') {
    this.rand = seeded(seed);
  }

  /** Random number in [a, b). */
  range(a: number, b: number): number {
    return a + this.rand() * (b - a);
  }

  /** Runs `fn` with `m` applied on top of the current placement. */
  group(m: Matrix4, fn: () => void) {
    this.stack.push(this.top.clone().multiply(m));
    try {
      fn();
    } finally {
      this.stack.pop();
    }
  }

  get top(): Matrix4 {
    return this.stack[this.stack.length - 1];
  }

  /** Runs `fn` with everything it adds tagged as surface `kind`. */
  textured(kind: TexKind, fn: () => void) {
    const prev = this.tex;
    this.tex = kind;
    try {
      fn();
    } finally {
      this.tex = prev;
    }
  }

  /** The baked-so-far pieces of a bucket, in island space (for detail passes). */
  geometries(bucket: Bucket): readonly BufferGeometry[] {
    return this.buckets[bucket];
  }

  /**
   * Groups everything `fn` adds into one footprint. Nested calls join the outer
   * group, so a tree that places a Kenney model is still a single prop.
   */
  footprint<T>(kind: FootKind, fn: () => T): T {
    if (this.capture) return fn();
    this.capture = { kind, geos: [], parts: [] };
    try {
      return fn();
    } finally {
      const cap = this.capture;
      this.capture = null;
      this.commitFootprint(cap);
    }
  }

  add(geometry: BufferGeometry, paint: Paint, m?: Matrix4, bucket: Bucket = 'solid') {
    const g = normalized(geometry, bucket);
    g.applyMatrix4(m ? this.tmp.multiplyMatrices(this.top, m) : this.top);
    this.color.set(paint);
    const n = g.attributes.position.count;
    const colors = new Float32Array(n * 3);
    for (let i = 0; i < n; i++) {
      colors[i * 3] = this.color.r;
      colors[i * 3 + 1] = this.color.g;
      colors[i * 3 + 2] = this.color.b;
    }
    g.setAttribute('color', new BufferAttribute(colors, 3));
    g.setAttribute('aTex', new BufferAttribute(new Float32Array(n).fill(this.tex), 1));
    this.buckets[bucket].push(g);
    this.capture?.geos.push(g);
  }

  /**
   * Like `add`, for geometry that carries its own vertex colors (baked Kenney
   * models), so a prefab with many colors still lands in the merged mesh.
   */
  bake(geometry: BufferGeometry, m?: Matrix4, bucket: Bucket = 'solid') {
    const g = normalized(geometry, bucket, true);
    g.applyMatrix4(m ? this.tmp.multiplyMatrices(this.top, m) : this.top);
    g.setAttribute('aTex', new BufferAttribute(new Float32Array(g.attributes.position.count).fill(this.tex), 1));
    this.buckets[bucket].push(g);
    this.capture?.geos.push(g);
  }

  /** Registers a moving piece, placed with the current transform (and `m`). */
  part(factory: PartFactory, m?: Matrix4, bounds?: { halfX: number; halfZ: number }) {
    const placed: PlacedPart = {
      factory,
      matrix: m ? this.top.clone().multiply(m) : this.top.clone(),
      halfX: bounds?.halfX ?? 0,
      halfZ: bounds?.halfZ ?? 0,
    };
    this.parts.push(placed);
    this.capture?.parts.push(placed);
  }

  /** Takes a footprint's pieces back out of the island. */
  removeFootprint(fp: Footprint) {
    const gone = new Set(fp.geos);
    for (const bucket of ['solid', 'glass', 'water'] as Bucket[]) {
      const list = this.buckets[bucket];
      for (let i = list.length - 1; i >= 0; i--) if (gone.has(list[i])) list.splice(i, 1)[0].dispose();
    }
    for (const part of fp.parts) {
      const i = this.parts.indexOf(part);
      if (i >= 0) this.parts.splice(i, 1);
    }
    const i = this.footprints.indexOf(fp);
    if (i >= 0) this.footprints.splice(i, 1);
  }

  template(): IslandTemplate {
    const meshes: IslandTemplate['meshes'] = [];
    for (const bucket of ['solid', 'glass', 'water'] as Bucket[]) {
      const list = this.buckets[bucket];
      if (!list.length) continue;
      const geometry = mergeGeometries(list);
      for (const g of list) g.dispose();
      if (geometry) meshes.push({ bucket, geometry });
    }
    return { meshes, parts: this.parts, shore: this.shore };
  }

  /**
   * Bakes a self-contained model (a vehicle, an animal) into a reusable group.
   * Clone the result per instance; clones share geometry.
   */
  static model(fn: (k: Kit) => void, seed = 'model'): Group {
    const k = new Kit(seed);
    fn(k);
    const group = new Group();
    for (const { bucket, geometry } of k.template().meshes) group.add(new Mesh(geometry, MAT[bucket]));
    return group;
  }

  private commitFootprint(cap: { kind: FootKind; geos: BufferGeometry[]; parts: PlacedPart[] }) {
    let minX = Infinity;
    let maxX = -Infinity;
    let minZ = Infinity;
    let maxZ = -Infinity;
    const grow = (x0: number, x1: number, z0: number, z1: number) => {
      if (x0 < minX) minX = x0;
      if (x1 > maxX) maxX = x1;
      if (z0 < minZ) minZ = z0;
      if (z1 > maxZ) maxZ = z1;
    };
    for (const g of cap.geos) {
      const pos = g.attributes.position;
      for (let i = 0; i < pos.count; i++) grow(pos.getX(i), pos.getX(i), pos.getZ(i), pos.getZ(i));
    }
    for (const p of cap.parts) {
      const e = p.matrix.elements;
      for (const sx of [-1, 1]) {
        for (const sz of [-1, 1]) {
          const x = e[12] + e[0] * p.halfX * sx + e[8] * p.halfZ * sz;
          const z = e[14] + e[2] * p.halfX * sx + e[10] * p.halfZ * sz;
          grow(x, x, z, z);
        }
      }
    }
    const span = Math.max(maxX - minX, maxZ - minZ);
    // Ignore empty groups, specks, and anything big enough to be the island itself.
    if (!Number.isFinite(span) || span < 0.012 || span > 1.4) return;
    this.footprints.push({ kind: cap.kind, minX, maxX, minZ, maxZ, geos: cap.geos, parts: cap.parts });
  }
}

/** Solid pieces cast and receive sun shadows; water and see-through puffs only receive. */
function enableShadows(root: Object3D) {
  root.traverse((o) => {
    const mesh = o as Mesh;
    if (!mesh.isMesh) return;
    const material = mesh.material as { transparent?: boolean };
    mesh.castShadow = !material.transparent && mesh.material !== MAT.water;
    mesh.receiveShadow = true;
  });
}

export function instantiate(template: IslandTemplate): IslandInstance {
  const object = new Group();
  for (const { bucket, geometry } of template.meshes) object.add(new Mesh(geometry, MAT[bucket]));
  const updates: NonNullable<Part['update']>[] = [];
  for (const { factory, matrix } of template.parts) {
    const part = factory();
    // Parts animate their own transform, so placement lives on a parent.
    const mount = new Group();
    mount.applyMatrix4(matrix);
    mount.add(part.object);
    object.add(mount);
    if (part.update) updates.push(part.update);
  }
  enableShadows(object);
  return {
    object,
    update(t, dt) {
      for (const u of updates) u(t, dt);
    },
    shore: template.shore,
  };
}
