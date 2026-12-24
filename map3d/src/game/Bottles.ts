import { Group, Quaternion, Vector3, type Object3D } from 'three';
import { Physics, RAPIER, syncObject, type FloatOptions } from '../physics/Physics';
import { createBottle } from './models';
import type { World } from '../scene/World';
import type { IslandSlot } from '../scene/Layout';
import { GAME } from '../config';

interface Bottle {
  group: Group;
  body: RAPIER.RigidBody;
  age: number;
  quoteIndex: number;
}

const FLOAT: FloatOptions = {
  points: [new Vector3(0.14, -0.05, 0), new Vector3(-0.12, -0.05, 0), new Vector3(0, -0.05, 0.05), new Vector3(0, -0.05, -0.05)],
  depth: 0.12,
  lift: 2.2,
  heave: 0.8,
};

/** Message bottles: bob for a while, then fill and sink. Tap one for a quote. */
export class Bottles {
  readonly root = new Group();
  private readonly bottles: Bottle[] = [];
  private islands: IslandSlot[] = [];

  constructor(
    private readonly world: World,
    private readonly physics: Physics,
    private readonly quoteCount: number,
  ) {}

  setIslands(slots: IslandSlot[]) {
    this.islands = slots;
  }

  pickTargets(): Object3D[] {
    return this.bottles.filter((b) => b.age < GAME.bottleLifetime).map((b) => b.group);
  }

  quoteFor(obj: Object3D): number | null {
    let o: Object3D | null = obj;
    while (o && o.userData.bottleQuote === undefined) o = o.parent;
    return o ? (o.userData.bottleQuote as number) : null;
  }

  step(h: number) {
    for (const b of this.bottles) {
      const sinking = b.age > GAME.bottleLifetime;
      const lift = sinking ? Math.max(0, 1 - (b.age - GAME.bottleLifetime) / 3) * 0.9 : 1;
      this.physics.float(b.body, FLOAT, h, lift);
    }
  }

  update(dt: number) {
    if (Math.random() < GAME.bottleSpawnChance * 60 * dt) this.spawn();
    for (let i = this.bottles.length - 1; i >= 0; i--) {
      const b = this.bottles[i];
      b.age += dt;
      syncObject(b.body, b.group);
      if (b.group.position.y < -1.5) {
        this.physics.removeBody(b.body);
        this.root.remove(b.group);
        this.bottles.splice(i, 1);
      }
    }
  }

  private spawn() {
    const bounds = this.world.visibleBounds();
    for (let attempt = 0; attempt < 30; attempt++) {
      const x = (Math.random() * 2 - 1) * (bounds.halfX - 1);
      const z = bounds.minZ + 3 + Math.random() * (bounds.maxZ - bounds.minZ - 4);
      if (!this.islands.every((i) => Math.hypot(i.x - x, i.z - z) > i.radius + 0.8)) continue;
      const group = createBottle();
      const quoteIndex = Math.floor(Math.random() * this.quoteCount);
      group.userData.bottleQuote = quoteIndex;
      group.traverse((o) => (o.userData.kind = 'bottle'));
      const body = this.physics.world.createRigidBody(
        RAPIER.RigidBodyDesc.dynamic()
          .setTranslation(x, 0.3, z)
          .setRotation(new Quaternion().setFromAxisAngle(new Vector3(0, 1, 0), Math.random() * Math.PI * 2))
          .setLinearDamping(1.2)
          .setAngularDamping(2),
      );
      this.physics.world.createCollider(RAPIER.ColliderDesc.capsule(0.1, 0.07).setRotation(new Quaternion().setFromAxisAngle(new Vector3(0, 0, 1), Math.PI / 2)).setDensity(0.5), body);
      this.root.add(group);
      this.bottles.push({ group, body, age: 0, quoteIndex });
      return;
    }
  }
}
