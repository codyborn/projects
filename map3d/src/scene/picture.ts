import { BufferAttribute, BufferGeometry, Vector3 } from 'three';
import { PITCH } from './World';

/**
 * A baked island picture as a flat card, for the `flat` tier, which never
 * builds islands in 3D: it faces the map's camera at its pitch, its bottom
 * edge on the water. Other tiers show a sandbar until the island rises
 * (see sandbar.ts), so nothing has to line up with a 3D island.
 */

/** Where an island sits in its pictures, in units of its radius. */
export interface PictureFrame {
  width: number;
  height: number;
  centerX: number;
  bottom: number;
}

const back = new Vector3(0, Math.sin(PITCH), Math.cos(PITCH));
const up = new Vector3(0, Math.cos(PITCH), -Math.sin(PITCH));

export function pictureGeometry(frame: PictureFrame): BufferGeometry {
  // A card through the island's center would dip into the sea; stand it on the waterline instead.
  const flat = (-frame.bottom * Math.cos(PITCH)) / Math.sin(PITCH);
  const position: number[] = [];
  const p = new Vector3();
  for (const [u, v] of [[0, 1], [1, 1], [0, 0], [1, 0]]) {
    p.set((u - frame.centerX) * frame.width, 0, 0)
      .addScaledVector(up, frame.bottom + (1 - v) * frame.height)
      .addScaledVector(back, flat);
    position.push(p.x, p.y, p.z);
  }
  const g = new BufferGeometry();
  g.setAttribute('position', new BufferAttribute(new Float32Array(position), 3));
  g.setAttribute('uv', new BufferAttribute(new Float32Array([0, 0, 1, 0, 0, 1, 1, 1]), 2));
  g.setIndex([0, 1, 2, 2, 1, 3]);
  return g;
}
