import { BufferAttribute, Shape, ShapeGeometry, type BufferGeometry, type Vector2 } from 'three';
import { TOP } from '../islands/kit';

/**
 * Baked ground shadows, for devices that can't draw live ones (on a Pixel 10's
 * PowerVR GPU any shadow pass resets the GPU). The bake renders the shadows
 * falling on each island's top, seen from straight above, into
 * public/islands/<name>-shadow.webp; those devices lay it over the island's
 * top as a dark film.
 */

/** Half-width of the square the shadow picture covers, in units of island radius. */
export const SHADOW_EXTENT = 1.25;
/** Picture size in pixels. */
export const SHADOW_PIXELS = 256;
/** Just above the island top, under paths (TOP + 0.004) and water. */
export const SHADOW_Y = TOP + 0.002;

/**
 * The island top as a flat mesh in unit island space, lying at SHADOW_Y, with
 * UVs that map the shadow picture: u along x, v up the picture toward -z.
 * Mirroring the outline to lay it flat reverses its winding, so draw it double-sided.
 */
export function groundShape(shore: Vector2[]): BufferGeometry {
  // The shape lies in x/y; turned flat, y becomes -z.
  const shape = new Shape(shore.map((p) => p.clone().set(p.x, -p.y)));
  const g = new ShapeGeometry(shape, 1);
  g.rotateX(-Math.PI / 2);
  g.translate(0, SHADOW_Y, 0);
  const pos = g.attributes.position;
  const uv = new Float32Array(pos.count * 2);
  for (let i = 0; i < pos.count; i++) {
    uv[i * 2] = (pos.getX(i) + SHADOW_EXTENT) / (2 * SHADOW_EXTENT);
    uv[i * 2 + 1] = (SHADOW_EXTENT - pos.getZ(i)) / (2 * SHADOW_EXTENT);
  }
  g.setAttribute('uv', new BufferAttribute(uv, 2));
  return g;
}
