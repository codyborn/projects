import {
  BoxGeometry,
  BufferAttribute,
  BufferGeometry,
  CanvasTexture,
  CylinderGeometry,
  DoubleSide,
  ExtrudeGeometry,
  Group,
  Mesh,
  MeshStandardMaterial,
  Shape,
  SphereGeometry,
  Vector3,
  type Material,
  type MeshStandardMaterialParameters,
} from 'three';
import { seg } from '../islands/kit/shapes';

/**
 * Procedural ships and props in the soft, toy-like style of the island art.
 * Bow points along +X; the body origin is the hull's centre at mid-depth.
 */

const mat = (color: string, roughness = 0.65, extra: MeshStandardMaterialParameters = {}) =>
  new MeshStandardMaterial({ color, roughness, metalness: 0, ...extra });

export const MATERIALS = {
  hull: mat('#c8701e'),
  hullDark: mat('#9c5214'),
  deck: mat('#e3a75c'),
  mast: mat('#8f5219'),
  sail: mat('#f8e9a8', 0.9, { side: DoubleSide, emissive: '#5a5030' }),
  flag: mat('#e2552d', 0.8, { side: DoubleSide }),
  port: mat('#3b2412', 0.9),
  iron: mat('#2b2b30', 0.4, { metalness: 0.6 }),
  glass: mat('#7fc8a0', 0.15, { transparent: true, opacity: 0.8 }),
  cork: mat('#b68a54', 0.9),
  paper: mat('#f3ead2', 0.9),
};

/** Sails with torn holes, swapped in once the boss is badly damaged. */
export const TATTERED_SAIL = (() => {
  const c = document.createElement('canvas');
  c.width = c.height = 128;
  const g = c.getContext('2d')!;
  g.fillStyle = '#fff';
  g.fillRect(0, 0, 128, 128);
  g.fillStyle = '#000';
  for (let i = 0; i < 9; i++) {
    g.beginPath();
    g.ellipse(Math.random() * 128, Math.random() * 128, 6 + Math.random() * 14, 4 + Math.random() * 10, Math.random() * 3, 0, Math.PI * 2);
    g.fill();
  }
  // Ragged bottom edge.
  g.beginPath();
  g.moveTo(0, 128);
  for (let x = 0; x <= 128; x += 8) g.lineTo(x, 112 + Math.random() * 14);
  g.lineTo(128, 128);
  g.fill();
  return mat('#d9c48a', 0.95, { side: DoubleSide, alphaMap: new CanvasTexture(c), alphaTest: 0.5 });
})();

export interface HullSpec {
  length: number;
  width: number;
  depth: number;
}

function hullGeometry({ length: L, width: W, depth: D }: HullSpec): BufferGeometry {
  const s = new Shape();
  s.moveTo(-L / 2, (-W / 2) * 0.85);
  s.lineTo(L * 0.08, -W / 2);
  s.quadraticCurveTo(L * 0.42, (-W / 2) * 0.85, L / 2, 0);
  s.quadraticCurveTo(L * 0.42, (W / 2) * 0.85, L * 0.08, W / 2);
  s.lineTo(-L / 2, (W / 2) * 0.85);
  s.quadraticCurveTo(-L / 2 - W * 0.1, 0, -L / 2, (-W / 2) * 0.85);

  const bevel = Math.min(W, D) * 0.12;
  const g = new ExtrudeGeometry(s, {
    depth: D - bevel * 2,
    bevelEnabled: true,
    bevelThickness: bevel,
    bevelSize: bevel,
    bevelSegments: 4,
    curveSegments: 20,
  });
  // Shape XY becomes the deck plane; extrusion runs downward.
  g.rotateX(Math.PI / 2);
  g.translate(0, D / 2 - bevel, 0);

  // Taper toward the keel so it reads as a hull rather than a slab.
  const pos = g.attributes.position as BufferAttribute;
  for (let i = 0; i < pos.count; i++) {
    const y = pos.getY(i);
    const down = Math.min(Math.max((D / 2 - y) / D, 0), 1);
    pos.setX(i, pos.getX(i) * (1 - 0.12 * down));
    pos.setZ(i, pos.getZ(i) * (1 - 0.45 * down * down));
  }
  g.computeVertexNormals();
  return g;
}

/** A billowed triangle or quad sail, subdivided so it can curve. */
function sailGeometry(corners: Vector3[], billow: Vector3, n = 12): BufferGeometry {
  const positions: number[] = [];
  const uvs: number[] = [];
  const indices: number[] = [];
  const tri = corners.length === 3;
  const p = new Vector3();
  for (let i = 0; i <= n; i++) {
    for (let j = 0; j <= n; j++) {
      const u = i / n;
      const v = j / n;
      if (tri) {
        // Collapse the quad grid onto the triangle (corner 1 is the apex).
        p.copy(corners[0]).lerp(corners[2], u).lerp(corners[1], v);
      } else {
        const top = corners[0].clone().lerp(corners[1], u);
        const bottom = corners[3].clone().lerp(corners[2], u);
        p.copy(top).lerp(bottom, v);
      }
      const bulge = Math.sin(Math.PI * u) * Math.sin(Math.PI * (tri ? v * 0.5 + 0.25 : v));
      p.addScaledVector(billow, bulge);
      positions.push(p.x, p.y, p.z);
      // Quads run top (v=0) to bottom; triangles run foot (v=0) to apex.
      uvs.push(u, tri ? v : 1 - v);
    }
  }
  for (let i = 0; i < n; i++) {
    for (let j = 0; j < n; j++) {
      const a = i * (n + 1) + j;
      const b = a + n + 1;
      indices.push(a, b, a + 1, b, b + 1, a + 1);
    }
  }
  const g = new BufferGeometry();
  g.setAttribute('position', new BufferAttribute(new Float32Array(positions), 3));
  g.setAttribute('uv', new BufferAttribute(new Float32Array(uvs), 2));
  g.setIndex(indices);
  g.computeVertexNormals();
  return g;
}

function mast(x: number, baseY: number, height: number, radius: number): Mesh {
  const m = new Mesh(new CylinderGeometry(radius * 0.7, radius, height, seg(7)), MATERIALS.mast);
  m.position.set(x, baseY + height / 2, 0);
  return m;
}

function flag(x: number, y: number, size: number): Mesh {
  const g = sailGeometry(
    [new Vector3(x, y, 0), new Vector3(x - size * 1.4, y - size * 0.3, 0), new Vector3(x, y - size * 0.6, 0)],
    new Vector3(0, 0, size * 0.15),
    3,
  );
  return new Mesh(g, MATERIALS.flag);
}

export interface ShipModel {
  group: Group;
  hull: HullSpec;
  sails: Mesh[];
}

export function createSailboat(): ShipModel {
  const hull: HullSpec = { length: 1.0, width: 0.42, depth: 0.28 };
  const group = new Group();
  const body = new Mesh(hullGeometry(hull), [MATERIALS.deck, MATERIALS.hull]);
  group.add(body);

  const deckY = hull.depth / 2;
  const mastX = 0.06;
  const h = 1.05;
  group.add(mast(mastX, deckY, h, 0.022));
  const main = new Mesh(
    sailGeometry(
      [new Vector3(mastX - 0.02, deckY + 0.08, 0), new Vector3(mastX - 0.02, deckY + h * 0.97, 0), new Vector3(-0.42, deckY + 0.09, 0)],
      new Vector3(0, 0, 0.08),
    ),
    MATERIALS.sail,
  );
  const jib = new Mesh(
    sailGeometry(
      [new Vector3(mastX + 0.03, deckY + 0.07, 0), new Vector3(mastX + 0.03, deckY + h * 0.85, 0), new Vector3(0.46, deckY + 0.06, 0)],
      new Vector3(0, 0, 0.06),
    ),
    MATERIALS.sail,
  );
  group.add(main, jib);
  return { group, hull, sails: [main, jib] };
}

export function createBossShip(): ShipModel {
  const hull: HullSpec = { length: 3.0, width: 1.0, depth: 0.62 };
  const group = new Group();
  group.add(new Mesh(hullGeometry(hull), [MATERIALS.deck, MATERIALS.hull]));

  const deckY = hull.depth / 2;
  // Stern castle and a stripe of gun ports down each side.
  const castle = new Mesh(new BoxGeometry(0.75, 0.32, 0.78), MATERIALS.hullDark);
  castle.position.set(-1.12, deckY + 0.14, 0);
  group.add(castle);
  const portGeo = new BoxGeometry(0.11, 0.08, 0.04);
  for (let i = 0; i < 7; i++) {
    const x = -1.0 + i * 0.32;
    for (const side of [-1, 1]) {
      const port = new Mesh(portGeo, MATERIALS.port);
      port.position.set(x, deckY - 0.14, side * (0.47 - Math.abs(x) * 0.03));
      group.add(port);
    }
  }
  const bowsprit = new Mesh(new CylinderGeometry(0.025, 0.035, 0.9, seg(6)), MATERIALS.mast);
  bowsprit.rotation.z = -Math.PI / 2.7;
  bowsprit.position.set(1.62, deckY + 0.22, 0);
  group.add(bowsprit);

  const sails: Mesh[] = [];
  const masts = [
    { x: -0.7, h: 2.1 },
    { x: 0.15, h: 2.5 },
    { x: 0.95, h: 2.0 },
  ];
  for (const m of masts) {
    group.add(mast(m.x, deckY, m.h, 0.045));
    group.add(flag(m.x, deckY + m.h + 0.02, 0.22));
    const tiers = [
      { y0: deckY + 0.35, y1: deckY + m.h * 0.5, w: 1.45 },
      { y0: deckY + m.h * 0.55, y1: deckY + m.h * 0.88, w: 1.1 },
    ];
    // Yards braced round, as when sailing off the wind; this is also what
    // keeps the sails from reading edge-on in a broadside view.
    const yards = new Group();
    yards.position.x = m.x;
    yards.rotation.y = -0.7;
    for (const t of tiers) {
      const s = new Mesh(
        sailGeometry(
          [
            new Vector3(0.05, t.y1, -t.w / 2),
            new Vector3(0.05, t.y1, t.w / 2),
            new Vector3(0.05, t.y0, t.w / 2),
            new Vector3(0.05, t.y0, -t.w / 2),
          ],
          new Vector3(0.16, 0, 0),
        ),
        MATERIALS.sail,
      );
      const yard = new Mesh(new CylinderGeometry(0.022, 0.022, t.w * 1.05, seg(6)), MATERIALS.mast);
      yard.rotation.x = Math.PI / 2;
      yard.position.set(0.05, t.y1, 0);
      sails.push(s);
      yards.add(s, yard);
    }
    group.add(yards);
  }
  const jib = new Mesh(
    sailGeometry(
      [new Vector3(1.05, deckY + 0.25, 0), new Vector3(1.05, deckY + 1.6, 0), new Vector3(1.95, deckY + 0.5, 0)],
      new Vector3(0, 0, 0.1),
    ),
    MATERIALS.sail,
  );
  sails.push(jib);
  group.add(jib);
  return { group, hull, sails };
}

export function setSails(model: ShipModel, material: Material) {
  for (const s of model.sails) s.material = material;
}

export function createCannonball(radius: number): Mesh {
  return new Mesh(new SphereGeometry(radius, seg(12), seg(8)), MATERIALS.iron);
}

export function createBottle(): Group {
  const g = new Group();
  const body = new Mesh(new CylinderGeometry(0.07, 0.07, 0.24, seg(10)), MATERIALS.glass);
  const shoulder = new Mesh(new SphereGeometry(0.07, seg(10), seg(6), 0, Math.PI * 2, 0, Math.PI / 2), MATERIALS.glass);
  shoulder.position.y = 0.12;
  const neck = new Mesh(new CylinderGeometry(0.028, 0.03, 0.1, seg(8)), MATERIALS.glass);
  neck.position.y = 0.2;
  const cork = new Mesh(new CylinderGeometry(0.026, 0.024, 0.05, seg(8)), MATERIALS.cork);
  cork.position.y = 0.27;
  const note = new Mesh(new CylinderGeometry(0.035, 0.035, 0.16, seg(8)), MATERIALS.paper);
  g.add(body, shoulder, neck, cork, note);
  // Float lying on its side.
  g.rotation.z = Math.PI / 2;
  const wrapper = new Group();
  wrapper.add(g);
  return wrapper;
}

/** Wreckage left behind by the boss: planks, a hull shard, and the mast with its flag. */
export function createFlotsamPiece(kind: number): { mesh: Group; half: Vector3 } {
  const g = new Group();
  let half: Vector3;
  switch (kind % 4) {
    case 0: {
      const plank = new Mesh(new BoxGeometry(0.8, 0.06, 0.16), MATERIALS.deck);
      const plank2 = plank.clone();
      plank2.position.set(0.05, 0.05, 0.12);
      plank2.rotation.y = 0.2;
      g.add(plank, plank2);
      half = new Vector3(0.42, 0.06, 0.16);
      break;
    }
    case 1: {
      const shard = new Mesh(new BoxGeometry(0.5, 0.1, 0.4), MATERIALS.hull);
      shard.rotation.y = 0.4;
      g.add(shard);
      half = new Vector3(0.3, 0.05, 0.25);
      break;
    }
    case 2: {
      const m = new Mesh(new CylinderGeometry(0.04, 0.05, 1.0, seg(7)), MATERIALS.mast);
      m.rotation.z = Math.PI / 2;
      const f = flag(0.5, 0.0, 0.22);
      f.rotation.x = Math.PI / 2;
      g.add(m, f);
      half = new Vector3(0.5, 0.05, 0.06);
      break;
    }
    default: {
      const crate = new Mesh(new BoxGeometry(0.24, 0.24, 0.24), MATERIALS.hullDark);
      g.add(crate);
      half = new Vector3(0.12, 0.12, 0.12);
    }
  }
  return { mesh: g, half };
}
