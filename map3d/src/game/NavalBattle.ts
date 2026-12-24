import {
  BoxGeometry,
  Group,
  MathUtils,
  Mesh,
  MeshBasicMaterial,
  Quaternion,
  Vector3,
  type Object3D,
} from 'three';
import { Physics, RAPIER, syncObject, type FloatOptions } from '../physics/Physics';
import {
  createBossShip,
  createCannonball,
  createFlotsamPiece,
  createSailboat,
  setSails,
  TATTERED_SAIL,
  type ShipModel,
} from './models';
import type { Effects } from './Effects';
import type { World } from '../scene/World';
import type { IslandSlot } from '../scene/Layout';
import { waterHeight } from '../scene/waves';
import { GAME, bossThreshold, debugMode, isTouch } from '../config';

type ShipKind = 'sailboat' | 'boss';

const proxyMaterial = new MeshBasicMaterial({ visible: false });

// Rapier collision groups: membership in the high 16 bits, filter in the low 16.
const GROUP_ISLAND = 0x0002;
const GROUP_BALL = 0x0004;
const ISLAND_GROUPS = (GROUP_ISLAND << 16) | 0xffff;
/** Cannonballs fly over islands: their colliders are only there to keep hulls out. */
const BALL_GROUPS = (GROUP_BALL << 16) | (0xffff & ~GROUP_ISLAND);
const UP = new Vector3(0, 1, 0);
/** Seconds two hulls must stay locked together before the dominant one sinks the other. */
const RAM_SECONDS = 5;
/** Brief separations (bouncing off each other) don't reset the ram clock. */
const RAM_GRACE = 0.6;
/** How far past the screen edge ships appear and are cleared, in world units. */
const OFFSCREEN = 2.2;
const tmpQ = new Quaternion();
const tmpV = new Vector3();

function hullPoints(length: number, width: number, depth: number, along: number): Vector3[] {
  const pts: Vector3[] = [];
  for (let i = 0; i < along; i++) {
    const x = (i / (along - 1) - 0.5) * length * 0.8;
    for (const z of [-0.45, 0.45]) pts.push(new Vector3(x, -depth * 0.25, z * width));
  }
  return pts;
}

class Ship {
  readonly group = new Group();
  readonly hitProxy: Mesh;
  readonly float: FloatOptions;
  state: 'sailing' | 'sinking' = 'sailing';
  damage = 0;
  sinkTime = 0;
  knock = 0;
  /** Where the ship means to go; `heading` is that plus any steering around islands. */
  course: number;
  heading: number;
  /** Boss patrol direction along x. */
  patrol: 1 | -1;
  smokeTimer = 0;
  leftWreck = false;
  id = 0;
  private readonly forward = new Vector3();

  constructor(
    readonly kind: ShipKind,
    readonly model: ShipModel,
    readonly body: RAPIER.RigidBody,
    readonly collider: RAPIER.Collider,
    readonly cruise: number,
    heading: number,
  ) {
    this.heading = heading;
    this.patrol = Math.cos(heading) >= 0 ? 1 : -1;
    const { length, width, depth } = model.hull;
    this.group.add(model.group);
    const pad = isTouch ? 1.6 : 1.2;
    const sailHeight = kind === 'boss' ? 2.6 : 1.1;
    this.hitProxy = new Mesh(new BoxGeometry(length * 1.1 * pad, depth + sailHeight, width * 2.4 * pad), proxyMaterial);
    this.hitProxy.position.y = (depth + sailHeight) / 2 - depth / 2;
    this.hitProxy.userData = { kind: 'ship', ship: this };
    this.group.add(this.hitProxy);
    this.float = {
      points: hullPoints(length, width, depth, kind === 'boss' ? 4 : 3),
      depth: depth * 0.75,
      lift: 2,
      heave: 0.6,
    };
    this.course = heading;
  }

  get position(): Vector3 {
    return this.group.position;
  }

  forwardDir(): Vector3 {
    const r = this.body.rotation();
    tmpQ.set(r.x, r.y, r.z, r.w);
    return this.forward.set(1, 0, 0).applyQuaternion(tmpQ).setY(0).normalize();
  }

  /** Thrust, keel and rudder, applied once per physics step. */
  drive(h: number, submerged: number) {
    if (this.state !== 'sailing') return;
    this.rightUp(h);
    const control = (1 - this.knock) * Math.min(1, submerged * 3);
    if (control <= 0) return;
    const f = this.forwardDir();
    const v = this.body.linvel();
    const fwd = v.x * f.x + v.z * f.z;
    const lat = v.x * -f.z + v.z * f.x;
    const dv = (this.cruise - fwd) * Math.min(1, 1.2 * h) * control;
    const dl = -lat * Math.min(1, 3 * h) * control;
    this.body.setLinvel({ x: v.x + f.x * dv - f.z * dl, y: v.y, z: v.z + f.z * dv + f.x * dl }, true);

    const yaw = Math.atan2(-f.z, f.x);
    const err = Math.atan2(Math.sin(this.heading - yaw), Math.cos(this.heading - yaw));
    const turnRate = this.kind === 'boss' ? 0.35 : 0.8;
    const desired = MathUtils.clamp(err * 1.4, -turnRate, turnRate);
    const w = this.body.angvel();
    this.body.setAngvel({ x: w.x, y: w.y + (desired - w.y) * Math.min(1, 4 * h) * control, z: w.z }, true);
  }

  private readonly up = new Vector3();

  /**
   * Keel: a self-righting pull toward upright while afloat. Lift points alone
   * only right a hull this shallow up to ~45°; this lets hits heel a ship hard
   * without flipping it. Sinking ships don't get it, so they roll over.
   */
  private rightUp(h: number) {
    const r = this.body.rotation();
    tmpQ.set(r.x, r.y, r.z, r.w);
    this.up.set(0, 1, 0).applyQuaternion(tmpQ);
    // Axis = up × worldUp; its length is sin(tilt).
    const ax = -this.up.z;
    const az = this.up.x;
    const k = this.kind === 'boss' ? 6 : 9;
    const w = this.body.angvel();
    const damp = Math.min(1, 3 * h);
    this.body.setAngvel(
      { x: w.x + ax * k * h - w.x * damp, y: w.y, z: w.z + az * k * h - w.z * damp },
      true,
    );
  }
}

class Cannonball {
  age = 0;
  done = false;
  constructor(
    readonly mesh: Mesh,
    readonly body: RAPIER.RigidBody,
  ) {}
}

interface Flotsam {
  group: Group;
  body: RAPIER.RigidBody;
  float: FloatOptions;
}

export interface BattleEvents {
  onSunkChange(total: number): void;
  onFlotsamClicked(): void;
}

/** Sailboats, the boss, cannon fire and wreckage. */
export class NavalBattle {
  readonly root = new Group();
  private readonly ships: Ship[] = [];
  private readonly balls: Cannonball[] = [];
  private readonly flotsam: Flotsam[] = [];
  private readonly shipByCollider = new Map<number, Ship>();
  private islandBodies: RAPIER.RigidBody[] = [];
  private islands: IslandSlot[] = [];
  private boss: Ship | null = null;
  private bossSpawned = false;
  private spawnChance = debugMode ? 0.02 : GAME.sailboatSpawnChance;
  /** Ship pairs currently rammed together: seconds in contact, and seconds since they last touched. */
  private readonly rams = new Map<string, { a: Ship; b: Ship; held: number; apart: number }>();
  private nextShipId = 0;
  totalSunk = 0;

  constructor(
    private readonly world: World,
    private readonly physics: Physics,
    private readonly effects: Effects,
    private readonly events: BattleEvents,
  ) {}

  setIslands(slots: IslandSlot[]) {
    for (const b of this.islandBodies) this.physics.removeBody(b);
    this.islandBodies = [];
    this.islands = slots;
    for (const s of slots) {
      const body = this.physics.world.createRigidBody(RAPIER.RigidBodyDesc.fixed().setTranslation(s.x, 0, s.z));
      this.physics.world.createCollider(
        RAPIER.ColliderDesc.cylinder(0.6, s.radius * 0.85).setRestitution(0.3).setCollisionGroups(ISLAND_GROUPS),
        body,
      );
      this.islandBodies.push(body);
    }
  }

  pickTargets(): Object3D[] {
    const out: Object3D[] = [];
    for (const s of this.ships) if (s.state === 'sailing') out.push(s.hitProxy);
    for (const f of this.flotsam) out.push(f.group);
    return out;
  }

  /** Fires at whatever was clicked; `target` is the clicked ship. */
  fireAt(ship: Ship) {
    if (this.balls.length >= 10) return;
    const flight = MathUtils.clamp(ship.position.distanceTo(this.world.focus) / 10, 0.7, 1.3);
    const v = ship.body.linvel();
    const target = new Vector3(ship.position.x + v.x * flight, ship.position.y + 0.15, ship.position.z + v.z * flight);
    const origin = this.cannonOrigin(target);
    const g = 9.81;
    const vel = target
      .clone()
      .sub(origin)
      .divideScalar(flight)
      .add(new Vector3(0, 0.5 * g * flight, 0));

    const radius = ship.kind === 'boss' ? 0.11 : 0.09;
    const mesh = createCannonball(radius);
    const body = this.physics.world.createRigidBody(
      RAPIER.RigidBodyDesc.dynamic()
        .setTranslation(origin.x, origin.y, origin.z)
        .setLinvel(vel.x, vel.y, vel.z)
        .setCcdEnabled(true),
    );
    const col = this.physics.world.createCollider(
      RAPIER.ColliderDesc.ball(radius).setDensity(40).setRestitution(0.1).setCollisionGroups(BALL_GROUPS),
      body,
    );
    const ball = new Cannonball(mesh, body);
    this.physics.onContact(col, (other) => this.onBallContact(ball, other));
    this.balls.push(ball);
    this.root.add(mesh);
    syncObject(body, mesh);
    this.effects.muzzle(origin);
  }

  /** Before each physics step: buoyancy, drive. */
  step(h: number) {
    for (const s of this.ships) {
      let lift = 1;
      if (s.state === 'sinking') {
        const sinkFor = s.kind === 'boss' ? 6 : 2.6;
        lift = Math.max(0, 1 - s.sinkTime / sinkFor) * 0.9;
      }
      const submerged = this.physics.float(s.body, s.float, h, lift);
      s.drive(h, submerged);
    }
    for (const f of this.flotsam) this.physics.float(f.body, f.float, h);
  }

  update(dt: number) {
    if (Math.random() < this.spawnChance * 60 * dt) this.spawnSailboat();
    const bounds = this.world.visibleBounds();

    this.updateRams(dt);

    for (let i = this.ships.length - 1; i >= 0; i--) {
      const s = this.ships[i];
      syncObject(s.body, s.group);
      s.knock = Math.max(0, s.knock - dt * 1.5);

      if (s.state === 'sailing') {
        this.steer(s, bounds);
      } else {
        s.sinkTime += dt;
        if (s.kind === 'boss' && !s.leftWreck && s.sinkTime > 3.5) {
          s.leftWreck = true;
          this.spawnFlotsam(s.position);
        }
      }

      if (s === this.boss && s.damage >= GAME.bossDamagedAt && s.state === 'sailing') {
        s.smokeTimer -= dt;
        if (s.smokeTimer <= 0) {
          s.smokeTimer = 0.25;
          this.effects.smoke(tmpV.set(0, 0.6, 0).applyQuaternion(s.group.quaternion).add(s.position), 2, true);
        }
      }

      const p = s.position;
      if (s === this.boss && s.state === 'sailing' && Math.abs(p.x) > bounds.halfX + 4) {
        // As in the 2D game, a boss that leaves the screen comes back from the other side.
        const side: 1 | -1 = p.x > 0 ? -1 : 1;
        const q = tmpQ.setFromAxisAngle(UP, side > 0 ? 0 : Math.PI);
        s.body.setTranslation({ x: side * (bounds.halfX + 2), y: 0, z: this.world.focus.z }, true);
        s.body.setRotation({ x: q.x, y: q.y, z: q.z, w: q.w }, true);
        s.body.setLinvel({ x: 0, y: 0, z: 0 }, true);
        s.patrol = side;
        continue;
      }
      const gone =
        p.y < -3 ||
        (s.kind === 'sailboat' &&
          (Math.abs(p.x) > this.world.waterHalfXAt(p.z) + OFFSCREEN + 2 || p.z < bounds.minZ - 20 || p.z > bounds.maxZ + 20));
      if (gone) this.removeShip(i);
    }

    for (let i = this.balls.length - 1; i >= 0; i--) {
      const b = this.balls[i];
      b.age += dt;
      syncObject(b.body, b.mesh);
      const p = b.mesh.position;
      if (!b.done && p.y < waterHeight(p.x, p.z, this.physics.time) && b.body.linvel().y < 0) {
        this.effects.splash(new Vector3(p.x, 0, p.z));
        b.done = true;
      }
      if (b.done || b.age > 6) {
        this.physics.removeBody(b.body);
        this.root.remove(b.mesh);
        b.mesh.geometry.dispose();
        this.balls.splice(i, 1);
      }
    }

    for (const f of this.flotsam) syncObject(f.body, f.group);
  }

  /**
   * Ships that stay jammed together for RAM_SECONDS: the dominant one (the
   * boss, else whichever is moving faster) sinks the other. These losses
   * aren't the player's, so they don't count toward the sunk score.
   */
  private updateRams(dt: number) {
    const sailing = this.ships.filter((s) => s.state === 'sailing');
    const touchingNow = new Set<string>();
    for (let i = 0; i < sailing.length; i++) {
      for (let j = i + 1; j < sailing.length; j++) {
        const a = sailing[i];
        const b = sailing[j];
        const reach = (a.model.hull.length + b.model.hull.length) * 0.6;
        if (a.position.distanceToSquared(b.position) > reach * reach) continue;
        let touching = false;
        this.physics.world.contactPair(a.collider, b.collider, (manifold) => {
          if (manifold.numContacts() > 0) touching = true;
        });
        if (!touching) continue;
        const key = a.id < b.id ? `${a.id}:${b.id}` : `${b.id}:${a.id}`;
        if (!this.rams.has(key)) this.rams.set(key, { a, b, held: 0, apart: 0 });
        touchingNow.add(key);
      }
    }
    for (const [key, ram] of this.rams) {
      ram.apart = touchingNow.has(key) ? 0 : ram.apart + dt;
      if (ram.a.state !== 'sailing' || ram.b.state !== 'sailing' || ram.apart > RAM_GRACE) {
        this.rams.delete(key);
        continue;
      }
      ram.held += dt;
      if (ram.held < RAM_SECONDS) continue;
      this.rams.delete(key);
      const loser = this.weaker(ram.a, ram.b);
      const winner = loser === ram.a ? ram.b : ram.a;
      const roll = loser.position.clone().sub(winner.position).setY(0).normalize();
      this.effects.splinters(loser.position.clone().add(new Vector3(0, 0.2, 0)), roll);
      this.sink(loser, roll, false);
    }
  }

  /** The ship that loses a ramming: never the boss; otherwise the slower one. */
  private weaker(a: Ship, b: Ship): Ship {
    if (a.kind === 'boss') return b;
    if (b.kind === 'boss') return a;
    const va = a.body.linvel();
    const vb = b.body.linvel();
    return Math.hypot(va.x, va.z) <= Math.hypot(vb.x, vb.z) ? a : b;
  }

  private steer(s: Ship, bounds: { halfX: number; minZ: number; maxZ: number }) {
    const p = s.position;
    let dx: number;
    let dz: number;
    if (s.kind === 'boss') {
      // Patrol back and forth across the view, drifting toward wherever the reader is.
      const edge = bounds.halfX - 2.2;
      if (p.x > edge) s.patrol = -1;
      else if (p.x < -edge) s.patrol = 1;
      dx = s.patrol;
      dz = MathUtils.clamp((this.world.focus.z - p.z) * 0.08, -0.6, 0.6);
    } else {
      dx = Math.cos(s.course);
      dz = -Math.sin(s.course);
    }
    // Steer around islands ahead.
    const f = s.forwardDir();
    const reach = s.model.hull.length * 0.6 + 1.4;
    for (const isl of this.islands) {
      const ox = isl.x - p.x;
      const oz = isl.z - p.z;
      const d = Math.hypot(ox, oz) - isl.radius;
      if (d > reach || ox * f.x + oz * f.z < 0) continue;
      const side = ox * -f.z + oz * f.x > 0 ? -1 : 1;
      const w = (1 - d / reach) * 2.2;
      dx += -f.z * side * w;
      dz += f.x * side * w;
    }
    s.heading = Math.atan2(-dz, dx);
  }

  /** The nearest island battery with open water between it and the target. */
  private cannonOrigin(target: Vector3): Vector3 {
    const candidates = this.islands
      .map((isl) => ({ isl, d: Math.hypot(isl.x - target.x, isl.z - target.z) }))
      .filter((c) => c.d > 2.6 && c.d < 14)
      .sort((a, b) => a.d - b.d);
    for (const { isl } of candidates) {
      const dir = new Vector3(target.x - isl.x, 0, target.z - isl.z).normalize();
      // Fire from the shoreline, clear of the island's own collider.
      const origin = new Vector3(isl.x, 0.45, isl.z).addScaledVector(dir, isl.radius * 0.85 + 0.3);
      if (this.lineIsClear(origin, target, isl)) return origin;
    }
    const b = this.world.visibleBounds();
    return new Vector3(target.x * 0.4, 0.8, b.maxZ - 1);
  }

  private lineIsClear(from: Vector3, to: Vector3, except: IslandSlot): boolean {
    const dx = to.x - from.x;
    const dz = to.z - from.z;
    const len2 = dx * dx + dz * dz;
    return this.islands.every((isl) => {
      if (isl === except) return true;
      const t = MathUtils.clamp(((isl.x - from.x) * dx + (isl.z - from.z) * dz) / len2, 0, 1);
      return Math.hypot(from.x + dx * t - isl.x, from.z + dz * t - isl.z) > isl.radius + 0.2;
    });
  }

  private onBallContact(ball: Cannonball, other: RAPIER.Collider) {
    if (ball.done) return;
    const at = ball.mesh.position.clone();
    const t = ball.body.translation();
    at.set(t.x, t.y, t.z);
    const ship = this.shipByCollider.get(other.handle);
    if (ship) {
      ball.done = true;
      this.hit(ship, at, ball.body.linvel());
    }
  }

  private hit(ship: Ship, at: Vector3, v: { x: number; y: number; z: number }) {
    const dir = new Vector3(v.x, 0, v.z).normalize();
    this.effects.splinters(at, dir.clone().negate());
    this.effects.damageFlash(at.clone().add(new Vector3(0, 0.3, 0)));
    // Knock the hull around; harder on the little boats.
    const m = ship.body.mass();
    const kick = ship.kind === 'boss' ? 0.5 : 1.6;
    ship.body.applyImpulseAtPoint({ x: dir.x * m * kick, y: m * 0.6, z: dir.z * m * kick }, { x: at.x, y: at.y + 0.2, z: at.z }, true);
    ship.knock = Math.min(ship.kind === 'boss' ? 0.5 : 1, ship.knock + (ship.kind === 'boss' ? 0.08 : 0.8));

    if (ship.kind === 'sailboat') {
      this.sink(ship, dir);
      return;
    }
    if (ship.state !== 'sailing') return;
    ship.damage++;
    if (ship.damage === GAME.bossDamagedAt) setSails(ship.model, TATTERED_SAIL);
    if (ship.damage >= GAME.bossSinksAt) {
      this.sink(ship, dir);
      for (const s of this.ships) if (s.kind === 'sailboat') this.sink(s, new Vector3(Math.random() - 0.5, 0, Math.random() - 0.5).normalize());
      this.spawnChance = GAME.sailboatSpawnChanceAfterBoss;
    }
  }

  /** `scored` is false for ships lost to a collision rather than to the player's cannon. */
  private sink(ship: Ship, roll: Vector3, scored = true) {
    if (ship.state === 'sinking') return;
    ship.state = 'sinking';
    ship.sinkTime = 0;
    // Heel over away from the hit as she takes on water.
    const f = ship.forwardDir();
    const side = roll.x * -f.z + roll.z * f.x >= 0 ? 1 : -1;
    const w = ship.body.angvel();
    const spin = ship.kind === 'boss' ? 0.35 : 1.4;
    ship.body.setAngvel({ x: w.x + f.x * spin * side, y: w.y, z: w.z + f.z * spin * side }, true);
    ship.body.setLinearDamping(1.2);

    if (!scored) return;
    this.totalSunk++;
    if (this.totalSunk > GAME.frenzyAfterSunk && !this.bossSpawned) this.spawnChance = GAME.sailboatSpawnChanceFrenzy;
    this.events.onSunkChange(this.totalSunk);
    if (this.totalSunk >= bossThreshold() && !this.bossSpawned) this.spawnBoss();
  }

  private spawnSailboat() {
    if (this.ships.length >= 28) return;
    const b = this.world.visibleBounds();
    const side = Math.random() > 0.5 ? 1 : -1;
    for (let attempt = 0; attempt < 20; attempt++) {
      const z = b.minZ + 2 + Math.random() * (b.maxZ - b.minZ - 3);
      // Just past the screen edge at this depth: the view is wider toward the horizon.
      const x = side * (this.world.waterHalfXAt(z) + OFFSCREEN);
      if (!this.clearOfIslands(x, z, 1.2)) continue;
      const heading = (side > 0 ? Math.PI : 0) + (Math.random() - 0.5) * 0.35;
      this.addShip('sailboat', x, z, heading, 0.45 + Math.random() * 0.35);
      return;
    }
  }

  private spawnBoss() {
    this.bossSpawned = true;
    const b = this.world.visibleBounds();
    const side = Math.random() > 0.5 ? 1 : -1;
    let z = this.world.focus.z;
    for (let attempt = 0; attempt < 20; attempt++) {
      const cz = this.world.focus.z + (Math.random() - 0.5) * 6;
      if (this.clearOfIslands(side * (this.world.waterHalfXAt(cz) + OFFSCREEN + 1), cz, 2)) {
        z = cz;
        break;
      }
    }
    void b;
    const x = side * (this.world.waterHalfXAt(z) + OFFSCREEN + 1);
    this.boss = this.addShip('boss', x, z, side > 0 ? Math.PI : 0, debugMode ? 1.2 : 0.6);
  }

  private addShip(kind: ShipKind, x: number, z: number, heading: number, cruise: number): Ship {
    const model = kind === 'boss' ? createBossShip() : createSailboat();
    const { length, width, depth } = model.hull;
    const q = tmpQ.setFromAxisAngle(UP, heading);
    const body = this.physics.world.createRigidBody(
      RAPIER.RigidBodyDesc.dynamic()
        .setTranslation(x, 0, z)
        .setRotation({ x: q.x, y: q.y, z: q.z, w: q.w })
        .setLinearDamping(0.25)
        .setAngularDamping(2.2)
        .setCanSleep(false),
    );
    const collider = this.physics.world.createCollider(
      RAPIER.ColliderDesc.cuboid(length * 0.47, depth / 2, width * 0.42).setDensity(1).setFriction(0.3).setRestitution(0.2),
      body,
    );
    const ship = new Ship(kind, model, body, collider, cruise, heading);
    ship.id = this.nextShipId++;
    this.shipByCollider.set(collider.handle, ship);
    this.ships.push(ship);
    this.root.add(ship.group);
    syncObject(body, ship.group);
    return ship;
  }

  private removeShip(i: number) {
    const s = this.ships[i];
    this.shipByCollider.delete(s.collider.handle);
    this.physics.removeBody(s.body);
    this.root.remove(s.group);
    s.hitProxy.geometry.dispose();
    this.ships.splice(i, 1);
    if (s === this.boss) this.boss = null;
    for (const [key, ram] of this.rams) if (ram.a === s || ram.b === s) this.rams.delete(key);
  }

  private spawnFlotsam(at: Vector3) {
    for (let i = 0; i < 6; i++) {
      const { mesh, half } = createFlotsamPiece(i);
      const x = at.x + (Math.random() - 0.5) * 2;
      const z = at.z + (Math.random() - 0.5) * 1.4;
      const body = this.physics.world.createRigidBody(
        RAPIER.RigidBodyDesc.dynamic()
          .setTranslation(x, 0.3, z)
          .setRotation(new Quaternion().setFromAxisAngle(UP, Math.random() * Math.PI * 2))
          .setLinearDamping(1.5)
          .setAngularDamping(2.5),
      );
      this.physics.world.createCollider(RAPIER.ColliderDesc.cuboid(half.x, half.y, half.z).setDensity(0.6), body);
      mesh.userData = { kind: 'flotsam' };
      mesh.traverse((o) => (o.userData.kind = 'flotsam'));
      this.root.add(mesh);
      this.flotsam.push({
        group: mesh,
        body,
        float: {
          points: [
            new Vector3(half.x, -half.y, half.z),
            new Vector3(-half.x, -half.y, half.z),
            new Vector3(half.x, -half.y, -half.z),
            new Vector3(-half.x, -half.y, -half.z),
          ],
          depth: half.y * 2,
          lift: 2.4,
          heave: 0.8,
        },
      });
    }
  }

  private clearOfIslands(x: number, z: number, margin: number): boolean {
    return this.islands.every((i) => Math.hypot(i.x - x, i.z - z) > i.radius + margin);
  }

  /** Called by the picker when a flotsam piece is clicked. */
  flotsamClicked() {
    this.events.onFlotsamClicked();
  }
}

export type { Ship };
