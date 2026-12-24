import { Color, Group, Mesh, MeshBasicMaterial, Path, Shape, ShapeGeometry, Vector2, type BufferGeometry } from 'three';

/**
 * What an island looks like before it's built: a sandbar in its own shape
 * just under the surface, shimmering, with ripples running out from it.
 * When the island is built it rises out of the sea there (see Islands.ts),
 * throwing a ring of foam.
 *
 * Everything is in unit island space (radius ~1, waterline at y = 0).
 */

/** Seconds between ripples. */
const RIPPLE_EVERY = 1.8;
/** Seconds an island takes to rise. */
export const RISE_TIME = 1.1;

const SAND = new Color('#f0dcaa');
const SHALLOWS = new Color('#b8f1e6');
const FOAM = new Color('#ffffff');

/** Flat on the water, in unit island space. `shore` is [x, z, x, z, …]. */
function outline(shore: number[] | null): Vector2[] {
  if (shore?.length) {
    const pts: Vector2[] = [];
    // A shape in x/y lies flat as x/-z, so z goes in as -y.
    for (let i = 0; i < shore.length; i += 2) pts.push(new Vector2(shore[i], -shore[i + 1]));
    return pts;
  }
  return Array.from({ length: 32 }, (_, i) => new Vector2(Math.cos((i / 32) * Math.PI * 2) * 0.95, Math.sin((i / 32) * Math.PI * 2) * 0.95));
}

const scaled = (pts: Vector2[], s: number) => pts.map((p) => p.clone().multiplyScalar(s));

function flat(shape: Shape, y: number): BufferGeometry {
  const g = new ShapeGeometry(shape, 1);
  g.rotateX(-Math.PI / 2);
  g.translate(0, y, 0);
  return g;
}

/** A thin band along the coast, `width` wide (as a fraction of the outline). */
function band(pts: Vector2[], width: number, y: number): BufferGeometry {
  const shape = new Shape(pts);
  shape.holes.push(new Path(scaled(pts, 1 - width).reverse()));
  return flat(shape, y);
}

interface Shapes {
  shallows: BufferGeometry;
  sand: BufferGeometry;
  ring: BufferGeometry;
}
const cache = new Map<string, Shapes>();

function shapes(name: string, shore: number[] | null): Shapes {
  let s = cache.get(name);
  if (!s) {
    const pts = outline(shore);
    s = {
      shallows: flat(new Shape(scaled(pts, 1.08)), 0.012),
      sand: flat(new Shape(scaled(pts, 0.8)), 0.016),
      ring: band(pts, 0.05, 0.02),
    };
    cache.set(name, s);
  }
  return s;
}

function material(color: Color) {
  return new MeshBasicMaterial({
    color,
    transparent: true,
    opacity: 0,
    depthWrite: false,
    toneMapped: false,
    fog: true,
    polygonOffset: true,
    polygonOffsetFactor: -2,
    polygonOffsetUnits: -2,
  });
}

export class Sandbar {
  readonly object = new Group();
  private shallows: Mesh<BufferGeometry, MeshBasicMaterial>;
  private sand: Mesh<BufferGeometry, MeshBasicMaterial>;
  private ripple: Mesh<BufferGeometry, MeshBasicMaterial>;
  private splash: Mesh<BufferGeometry, MeshBasicMaterial>;
  /** Seconds since the island started rising; undefined while waiting. */
  private risen?: number;
  /** How much of the sandbar shows, easing in when it appears. */
  private shown = 0;
  /** Keeps neighbouring sandbars from shimmering in step. */
  private phase: number;

  constructor(name: string, shore: number[] | null) {
    const s = shapes(name, shore);
    this.shallows = new Mesh(s.shallows, material(SHALLOWS.clone()));
    this.sand = new Mesh(s.sand, material(SAND.clone()));
    this.ripple = new Mesh(s.ring, material(FOAM.clone()));
    this.splash = new Mesh(s.ring, material(FOAM.clone()));
    this.splash.visible = false;
    for (const m of [this.shallows, this.sand, this.ripple, this.splash]) {
      m.renderOrder = 1;
      this.object.add(m);
    }
    let h = 0;
    for (const c of name) h = (h * 31 + c.charCodeAt(0)) % 997;
    this.phase = h / 97;
    // Clear of the waves, which would otherwise wash over it.
    this.object.position.y = 0.1;
  }

  /** The island has been built: hide the sandbar under it and throw the splash. */
  rise() {
    this.risen = 0;
    this.splash.visible = true;
  }

  /** The island has been freed: back to waiting. */
  sink() {
    this.risen = undefined;
    this.shown = 0;
    this.splash.visible = false;
  }

  /** Done with the splash: nothing left to draw until the island sinks again. */
  get idle() {
    return this.risen !== undefined && this.risen > RISE_TIME;
  }

  update(time: number, dt: number, tint: Color) {
    const t = time + this.phase;
    if (this.risen === undefined) {
      this.object.visible = true;
      this.shown = Math.min(1, this.shown + dt * 2);
      // A slow shimmer, as light plays over shallow water.
      const shimmer = 0.5 + 0.5 * Math.sin(t * 2.4);
      this.paint(this.shallows, SHALLOWS, tint, (0.4 + 0.15 * shimmer) * this.shown);
      this.paint(this.sand, SAND, tint, (0.45 + 0.25 * shimmer) * this.shown);
      // Ripples running out from the coast, every so often.
      const r = (t / RIPPLE_EVERY) % 1;
      this.ripple.scale.set(1 + r * 0.35, 1, 1 + r * 0.35);
      this.paint(this.ripple, FOAM, tint, 0.55 * (1 - r) * Math.min(1, r * 6) * this.shown);
      return;
    }
    this.risen += dt;
    const k = Math.min(1, this.risen / RISE_TIME);
    // The sandbar goes under the rising island; the splash runs out and fades.
    const fade = Math.max(0, 1 - k * 3);
    this.paint(this.shallows, SHALLOWS, tint, 0.5 * fade);
    this.paint(this.sand, SAND, tint, 0.6 * fade);
    this.ripple.material.opacity = 0;
    const out = 1 - (1 - k) ** 3;
    this.splash.scale.set(1 + out * 0.6, 1, 1 + out * 0.6);
    this.paint(this.splash, FOAM, tint, 0.9 * (1 - k));
    this.object.visible = k < 1;
  }

  private paint(mesh: Mesh<BufferGeometry, MeshBasicMaterial>, base: Color, tint: Color, opacity: number) {
    mesh.material.color.copy(base).multiply(tint);
    mesh.material.opacity = opacity;
    mesh.visible = opacity > 0.003;
  }

  dispose() {
    for (const m of [this.shallows, this.sand, this.ripple, this.splash]) m.material.dispose();
    this.object.removeFromParent();
  }
}

/**
 * How far along an island is in rising out of the sea, 0 to 1, as
 * [height offset in radii, vertical scale, horizontal scale]: it comes up
 * squashed, overshoots a little and settles, like something bobbing up.
 */
export function riseShape(k: number): [number, number, number] {
  const e = 1 - (1 - k) ** 3;
  // Ease out with a small overshoot (back easing).
  const c = 1.9;
  const back = 1 + (c + 1) * (k - 1) ** 3 + c * (k - 1) ** 2;
  return [-0.35 * (1 - e), 0.12 + 0.88 * back, 0.9 + 0.1 * e];
}
