import RAPIER from '@dimforge/rapier3d-compat';
import { Quaternion, Vector3, type Object3D } from 'three';
import { waterHeight } from '../scene/waves';

export { RAPIER };

const STEP = 1 / 60;
const MAX_STEPS = 4;
const GRAVITY = 9.81;

export type ContactHandler = (other: RAPIER.Collider, self: RAPIER.Collider) => void;

export interface FloatOptions {
  /** Points on the hull, in body space, where buoyancy is sampled. */
  points: Vector3[];
  /** Submersion depth at which a point gives its full lift. */
  depth: number;
  /** Lift at full depth, as a multiple of the body's weight share at that point. */
  lift: number;
  /** Extra drag on the vertical velocity of submerged points. */
  heave: number;
  /** Rides this much higher than the points alone would, for light things that sit on top of the water. */
  rise?: number;
}

/** Rapier world plus fixed-step timing, contact routing and wave buoyancy. */
export class Physics {
  readonly world: RAPIER.World;
  private readonly events: RAPIER.EventQueue;
  private readonly handlers = new Map<number, ContactHandler>();
  private accumulator = 0;
  /** Simulation time; buoyancy samples waves at this time, matching the renderer. */
  time = 0;

  static async create(): Promise<Physics> {
    await RAPIER.init();
    return new Physics();
  }

  private constructor() {
    this.world = new RAPIER.World({ x: 0, y: -GRAVITY, z: 0 });
    this.world.timestep = STEP;
    this.events = new RAPIER.EventQueue(true);
  }

  /** Calls `handler` when `collider` starts touching anything. */
  onContact(collider: RAPIER.Collider, handler: ContactHandler) {
    collider.setActiveEvents(RAPIER.ActiveEvents.COLLISION_EVENTS);
    this.handlers.set(collider.handle, handler);
  }

  removeBody(body: RAPIER.RigidBody) {
    for (let i = 0; i < body.numColliders(); i++) this.handlers.delete(body.collider(i).handle);
    this.world.removeRigidBody(body);
  }

  /**
   * Advances in fixed steps. `beforeStep` runs ahead of each one so forces like
   * buoyancy and thrust are applied at the physics rate, not the frame rate.
   */
  step(dt: number, renderTime: number, beforeStep: (h: number) => void) {
    this.accumulator = Math.min(this.accumulator + dt, STEP * MAX_STEPS);
    // Keep the sim clock locked to the render clock the waves are drawn with.
    this.time = renderTime - this.accumulator;
    while (this.accumulator >= STEP) {
      this.time += STEP;
      beforeStep(STEP);
      this.world.step(this.events);
      this.accumulator -= STEP;
      this.events.drainCollisionEvents((h1, h2, started) => {
        if (!started) return;
        const c1 = this.world.getCollider(h1);
        const c2 = this.world.getCollider(h2);
        if (!c1 || !c2) return;
        this.handlers.get(h1)?.(c2, c1);
        this.handlers.get(h2)?.(c1, c2);
      });
    }
  }

  private readonly p = new Vector3();
  private readonly q = new Quaternion();

  /** Applies per-point lift and damping against the animated water surface. */
  float(body: RAPIER.RigidBody, opts: FloatOptions, h: number, liftScale = 1): number {
    const t = body.translation();
    const r = body.rotation();
    this.q.set(r.x, r.y, r.z, r.w);
    const share = (body.mass() * GRAVITY) / opts.points.length;
    let submerged = 0;
    for (const local of opts.points) {
      this.p.copy(local).applyQuaternion(this.q).add(t as Vector3);
      const depth = waterHeight(this.p.x, this.p.z, this.time) + (opts.rise ?? 0) - this.p.y;
      if (depth <= 0) continue;
      const k = Math.min(depth / opts.depth, 1);
      submerged += k;
      const v = body.velocityAtPoint(this.p);
      const fy = share * opts.lift * k * liftScale - v.y * opts.heave * share * k;
      body.applyImpulseAtPoint({ x: 0, y: fy * h, z: 0 }, this.p, true);
    }
    return submerged / opts.points.length;
  }
}

/** Copies a rigid body's pose onto a scene object. */
export function syncObject(body: RAPIER.RigidBody, obj: Object3D) {
  const t = body.translation();
  const r = body.rotation();
  obj.position.set(t.x, t.y, t.z);
  obj.quaternion.set(r.x, r.y, r.z, r.w);
}
