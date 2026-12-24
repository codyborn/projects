import {
  Group,
  Mesh,
  MeshBasicMaterial,
  PlaneGeometry,
  Sprite,
  SpriteMaterial,
  type Color,
  type Texture,
} from 'three';
import { legacyTexture } from './assets';
import { GAME } from '../config';
import type { World } from './World';

interface Cloud {
  sprite: Sprite;
  shadow: Mesh<PlaneGeometry, MeshBasicMaterial>;
  speed: number;
}

/**
 * `cloud.png` holds the cloud at the top and its drop shadow at the bottom. In
 * 3D they separate: the cloud floats at altitude and the shadow lands on the
 * water along the sun direction, so the two parallax apart as you scroll.
 */
const CLOUD_V = { offset: 0.68, repeat: 0.32 };
const SHADOW_V = { offset: 0.025, repeat: 0.17 };

export class Clouds {
  readonly root = new Group();
  private readonly clouds: Cloud[] = [];
  private cloudTex: Texture | null = null;
  private shadowTex: Texture | null = null;
  private cloudAspect = 0.5;
  private shadowAspect = 0.3;
  private readonly shadowGeometry = new PlaneGeometry(1, 1).rotateX(-Math.PI / 2);
  /** Narrow layouts bring the camera close, so clouds shrink and fly lower to stay out of its face. */
  private scale = 1;

  setScale(scale: number) {
    this.scale = scale;
  }

  constructor(private readonly world: World) {
    legacyTexture('images/cloud.png').then((tex) => {
      const img = tex.image as { width: number; height: number };
      this.cloudTex = tex.clone();
      this.cloudTex.repeat.set(1, CLOUD_V.repeat);
      this.cloudTex.offset.set(0, CLOUD_V.offset);
      this.shadowTex = tex.clone();
      this.shadowTex.repeat.set(1, SHADOW_V.repeat);
      this.shadowTex.offset.set(0, SHADOW_V.offset);
      this.cloudTex.needsUpdate = this.shadowTex.needsUpdate = true;
      this.cloudAspect = (img.height * CLOUD_V.repeat) / img.width;
      this.shadowAspect = (img.height * SHADOW_V.repeat) / img.width;
      const b = world.visibleBounds();
      for (let i = 0; i < 5; i++) this.spawn(-b.halfX + Math.random() * b.halfX * 2);
    });
  }

  update(dt: number, tint: Color) {
    if (!this.cloudTex) return;
    if (Math.random() < GAME.cloudSpawnChance * 60 * dt) this.spawn();
    const b = this.world.visibleBounds();
    const sun = this.world.sunDir;
    for (let i = this.clouds.length - 1; i >= 0; i--) {
      const c = this.clouds[i];
      const p = c.sprite.position;
      p.x -= c.speed * dt;
      (c.sprite.material as SpriteMaterial).color.copy(tint);
      c.shadow.position.set(p.x - (sun.x / sun.y) * p.y, 0.1, p.z - (sun.z / sun.y) * p.y);
      if (p.x < -b.halfX - 8 * this.scale) {
        this.root.remove(c.sprite, c.shadow);
        c.sprite.material.dispose();
        c.shadow.material.dispose();
        this.clouds.splice(i, 1);
      }
    }
  }

  private spawn(x?: number) {
    if (!this.cloudTex || !this.shadowTex) return;
    const b = this.world.visibleBounds();
    const sprite = new Sprite(
      new SpriteMaterial({
        map: this.cloudTex,
        transparent: true,
        depthTest: true,
        depthWrite: true,
        alphaTest: 0.18,
        toneMapped: false,
        fog: false,
      }),
    );
    const size = (2.2 + Math.random() * 2.4) * this.scale;
    sprite.scale.set(size, size * this.cloudAspect, 1);
    const altitude = (2.6 + Math.random() * 1.4) * (0.5 + this.scale * 0.5);
    sprite.position.set(x ?? b.halfX + 6 * this.scale, altitude, b.minZ + Math.random() * (b.maxZ - b.minZ));
    sprite.renderOrder = 10;

    const shadow = new Mesh(
      this.shadowGeometry,
      new MeshBasicMaterial({ map: this.shadowTex, transparent: true, opacity: 0.45, depthWrite: false, depthTest: false, color: '#1f5560' }),
    );
    shadow.scale.set(size * 1.05, 1, size * 1.05 * this.shadowAspect * 1.6);
    shadow.renderOrder = 1;

    this.root.add(sprite, shadow);
    this.clouds.push({ sprite, shadow, speed: 0.35 + Math.random() * 0.2 });
  }
}
