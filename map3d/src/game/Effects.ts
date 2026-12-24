import {
  BufferAttribute,
  BufferGeometry,
  Color,
  Group,
  Mesh,
  MeshBasicMaterial,
  NormalBlending,
  Points,
  RingGeometry,
  ShaderMaterial,
  Sprite,
  SpriteMaterial,
  Vector3,
  type Texture,
} from 'three';
import { legacyTexture } from '../scene/assets';

const MAX = 900;

const vertexShader = /* glsl */ `
attribute float aSize;
attribute vec4 aColor;
varying vec4 vColor;
uniform float uScale;
void main() {
  vColor = aColor;
  vec4 mv = modelViewMatrix * vec4(position, 1.0);
  gl_PointSize = aSize * uScale / -mv.z;
  gl_Position = projectionMatrix * mv;
}
`;

const fragmentShader = /* glsl */ `
varying vec4 vColor;
void main() {
  vec2 c = gl_PointCoord - 0.5;
  float d = length(c);
  if (d > 0.5) discard;
  float soft = smoothstep(0.5, 0.25, d);
  gl_FragColor = vec4(vColor.rgb, vColor.a * soft);
}
`;

interface Particle {
  pos: Vector3;
  vel: Vector3;
  life: number;
  maxLife: number;
  size: number;
  grow: number;
  color: Color;
  alpha: number;
  gravity: number;
  drag: number;
}

interface Ring {
  mesh: Mesh<RingGeometry, MeshBasicMaterial>;
  life: number;
  maxLife: number;
  size: number;
}

interface Flash {
  sprite: Sprite;
  life: number;
}

/** CPU particles, water rings and the 2D game's damage icon, all pooled. */
export class Effects {
  readonly root = new Group();
  private readonly particles: Particle[] = [];
  private readonly geometry = new BufferGeometry();
  private readonly positions = new Float32Array(MAX * 3);
  private readonly sizes = new Float32Array(MAX);
  private readonly colors = new Float32Array(MAX * 4);
  private readonly material: ShaderMaterial;
  private readonly rings: Ring[] = [];
  private readonly flashes: Flash[] = [];
  private damageIcon: Texture | null = null;

  constructor() {
    this.geometry.setAttribute('position', new BufferAttribute(this.positions, 3));
    this.geometry.setAttribute('aSize', new BufferAttribute(this.sizes, 1));
    this.geometry.setAttribute('aColor', new BufferAttribute(this.colors, 4));
    this.material = new ShaderMaterial({
      vertexShader,
      fragmentShader,
      transparent: true,
      depthWrite: false,
      blending: NormalBlending,
      uniforms: { uScale: { value: 300 } },
    });
    const points = new Points(this.geometry, this.material);
    points.frustumCulled = false;
    points.renderOrder = 5;
    this.root.add(points);
    legacyTexture('images/damage_icon.png').then((t) => (this.damageIcon = t));
  }

  setViewportHeight(px: number) {
    this.material.uniforms.uScale.value = px * 0.9;
  }

  splash(at: Vector3, strength = 1) {
    for (let i = 0; i < 26 * strength; i++) {
      const a = Math.random() * Math.PI * 2;
      const r = Math.random() * 0.9 + 0.3;
      this.emit({
        pos: new Vector3(at.x, at.y, at.z),
        vel: new Vector3(Math.cos(a) * r, 2.2 + Math.random() * 2.2 * strength, Math.sin(a) * r),
        maxLife: 0.7 + Math.random() * 0.4,
        size: 0.09 + Math.random() * 0.07,
        grow: 0,
        color: new Color('#ffffff'),
        alpha: 0.95,
        gravity: 9.81,
        drag: 0.6,
      });
    }
    this.ring(at, 1.1 * strength);
  }

  ring(at: Vector3, size: number) {
    const mesh = new Mesh(
      new RingGeometry(0.75, 1, 28),
      new MeshBasicMaterial({ color: '#ffffff', transparent: true, depthWrite: false }),
    );
    mesh.rotation.x = -Math.PI / 2;
    mesh.position.set(at.x, 0.04, at.z);
    mesh.scale.setScalar(0.1);
    this.root.add(mesh);
    this.rings.push({ mesh, life: 0, maxLife: 1.1, size });
  }

  smoke(at: Vector3, count = 6, dark = false) {
    for (let i = 0; i < count; i++) {
      this.emit({
        pos: at.clone().add(new Vector3((Math.random() - 0.5) * 0.2, 0, (Math.random() - 0.5) * 0.2)),
        vel: new Vector3((Math.random() - 0.5) * 0.3, 0.5 + Math.random() * 0.5, (Math.random() - 0.5) * 0.3),
        maxLife: 1.4 + Math.random() * 0.8,
        size: 0.18 + Math.random() * 0.12,
        grow: 0.35,
        color: new Color(dark ? '#4a4a4f' : '#e8e8e8'),
        alpha: dark ? 0.75 : 0.85,
        gravity: -0.15,
        drag: 1.4,
      });
    }
  }

  splinters(at: Vector3, normal: Vector3) {
    for (let i = 0; i < 14; i++) {
      this.emit({
        pos: at.clone(),
        vel: normal
          .clone()
          .multiplyScalar(1.5 + Math.random() * 1.5)
          .add(new Vector3((Math.random() - 0.5) * 2, 1.5 + Math.random() * 2, (Math.random() - 0.5) * 2)),
        maxLife: 0.8 + Math.random() * 0.4,
        size: 0.06 + Math.random() * 0.05,
        grow: 0,
        color: new Color(Math.random() > 0.3 ? '#b8661c' : '#ffcf6e'),
        alpha: 1,
        gravity: 9.81,
        drag: 0.4,
      });
    }
  }

  muzzle(at: Vector3) {
    for (let i = 0; i < 6; i++) {
      this.emit({
        pos: at.clone(),
        vel: new Vector3((Math.random() - 0.5) * 1.2, Math.random() * 1.2, (Math.random() - 0.5) * 1.2),
        maxLife: 0.25,
        size: 0.22,
        grow: 0.4,
        color: new Color('#ffb347'),
        alpha: 1,
        gravity: 0,
        drag: 3,
      });
    }
    this.smoke(at, 5);
  }

  /** The 2D game's damage icon, flashed at the hit point. */
  damageFlash(at: Vector3) {
    if (!this.damageIcon) return;
    const sprite = new Sprite(
      new SpriteMaterial({ map: this.damageIcon, transparent: true, depthTest: false, toneMapped: false }),
    );
    sprite.position.copy(at);
    sprite.scale.setScalar(0.7);
    sprite.renderOrder = 20;
    this.root.add(sprite);
    this.flashes.push({ sprite, life: 0 });
  }

  update(dt: number) {
    for (let i = this.particles.length - 1; i >= 0; i--) {
      const p = this.particles[i];
      p.life += dt;
      if (p.life >= p.maxLife) {
        this.particles.splice(i, 1);
        continue;
      }
      p.vel.y -= p.gravity * dt;
      p.vel.multiplyScalar(Math.max(0, 1 - p.drag * dt));
      p.pos.addScaledVector(p.vel, dt);
      p.size += p.grow * dt;
    }
    const n = Math.min(this.particles.length, MAX);
    for (let i = 0; i < n; i++) {
      const p = this.particles[i];
      const fade = 1 - p.life / p.maxLife;
      this.positions.set([p.pos.x, p.pos.y, p.pos.z], i * 3);
      this.sizes[i] = p.size;
      this.colors.set([p.color.r, p.color.g, p.color.b, p.alpha * fade], i * 4);
    }
    this.geometry.setDrawRange(0, n);
    this.geometry.attributes.position.needsUpdate = true;
    this.geometry.attributes.aSize.needsUpdate = true;
    this.geometry.attributes.aColor.needsUpdate = true;

    for (let i = this.rings.length - 1; i >= 0; i--) {
      const r = this.rings[i];
      r.life += dt;
      const t = r.life / r.maxLife;
      if (t >= 1) {
        this.root.remove(r.mesh);
        r.mesh.geometry.dispose();
        r.mesh.material.dispose();
        this.rings.splice(i, 1);
        continue;
      }
      r.mesh.scale.setScalar(0.1 + r.size * Math.sqrt(t));
      r.mesh.material.opacity = 0.8 * (1 - t);
    }

    for (let i = this.flashes.length - 1; i >= 0; i--) {
      const f = this.flashes[i];
      // Matches the 2D game: full opacity, fading out over ~10 frames.
      f.life += dt;
      const m = f.sprite.material;
      m.opacity = Math.max(0, 1 - f.life / 0.4);
      f.sprite.scale.setScalar(0.7 + f.life * 0.6);
      if (m.opacity <= 0) {
        this.root.remove(f.sprite);
        m.dispose();
        this.flashes.splice(i, 1);
      }
    }
  }

  private emit(p: Omit<Particle, 'life'>) {
    if (this.particles.length >= MAX) this.particles.shift();
    this.particles.push({ ...p, life: 0 });
  }
}
