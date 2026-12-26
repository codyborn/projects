import {
  CanvasTexture,
  Group,
  LinearFilter,
  LinearMipmapLinearFilter,
  Sprite,
  SpriteMaterial,
  SRGBColorSpace,
  Vector3,
  type PerspectiveCamera,
} from 'three';
import { OVERLAY_LAYER } from './PostFX';

type Kind = 'title' | 'year' | 'city';

/** The site's display face (see style.css), bundled with the build. */
const FONT = "'Outfit', 'Segoe UI', Arial, sans-serif";
/** Pixels per em the text is painted at, before the screen's own density. */
const PAINT_PX = 64;

interface Spec {
  /** Height of an em, in world units. */
  size: number;
  weight: 500 | 600;
  /** Letter spacing, in ems. */
  spacing: number;
  upper?: boolean;
  /** [day, night] */
  fill: [string, string];
  /** Blur of the shadow that lifts the letters off the water and passing clouds, in ems. */
  glow: number;
}

const SPECS: Record<Kind, Spec> = {
  title: { size: 0.84, weight: 600, spacing: -0.01, fill: ['#ffffff', '#ffffff'], glow: 0.22 },
  year: { size: 0.5, weight: 500, spacing: 0.22, fill: ['#ffffff', '#cfd6ff'], glow: 0.26 },
  city: { size: 0.235, weight: 600, spacing: 0.13, upper: true, fill: ['#ffffff', '#ffffff'], glow: 0.36 },
};

/**
 * City names sit this far in front of the shore, on the water, so their own
 * island is behind them in the depth buffer while the next row (several units
 * closer) can still cover the letters.
 */
const CITY_IN_FRONT = 1.05;

interface TextLabel {
  kind: Kind;
  text: string;
  sprite: Sprite;
  texture: CanvasTexture;
  canvas: HTMLCanvasElement;
  dpr: number;
  anchor: Vector3;
}

interface HtmlLabel {
  el: HTMLElement;
  anchor: Vector3;
  offsetY: number;
}

/**
 * City names, years, and the title live in the scene so nearer islands and
 * clouds occlude them. Hover tooltips stay HTML — they need DOM links and
 * should read on top while the pointer is on an island.
 */
export class Labels {
  readonly group = new Group();
  private readonly texts: TextLabel[] = [];
  private readonly htmls: HtmlLabel[] = [];
  private readonly v = new Vector3();
  private night = false;
  /** Text size and its distance from the shore; smaller when the camera is close. */
  scale = 1;

  constructor(
    private readonly overlay: HTMLElement,
    night: boolean,
  ) {
    this.night = night;
    this.group.name = 'labels';
    // Canvas text doesn't wait for web fonts: paint now, and again once it's here.
    void Promise.all([500, 600].map((w) => document.fonts.load(`${w} 16px Outfit`))).then(() => {
      for (const t of this.texts) this.paint(t);
    });
  }

  addTitle(text: string, z: number) {
    this.spawn('title', text, new Vector3(0, 0.45, z));
  }

  addYear(text: string, z: number) {
    this.spawn('year', text, new Vector3(0, 0.55, z));
  }

  addCity(text: string, anchor: Vector3): Sprite {
    return this.spawn('city', text, new Vector3(anchor.x, 0.42 * this.scale, anchor.z + (this.scale < 1 ? 0.12 : CITY_IN_FRONT)));
  }

  addTooltip(el: HTMLElement, anchor: Vector3, offsetY = 0): HTMLElement {
    this.overlay.appendChild(el);
    this.htmls.push({ el, anchor, offsetY });
    return el;
  }

  setNight(night: boolean) {
    if (this.night === night) return;
    this.night = night;
    for (const t of this.texts) this.paint(t);
  }

  clear() {
    for (const t of this.texts) {
      this.group.remove(t.sprite);
      t.texture.dispose();
      t.sprite.material.dispose();
    }
    this.texts.length = 0;
    for (const l of this.htmls) l.el.remove();
    this.htmls.length = 0;
  }

  update(camera: PerspectiveCamera, time: number) {
    const w = window.innerWidth;
    const h = window.innerHeight;

    for (const t of this.texts) {
      if (t.kind === 'year') {
        t.sprite.position.y = t.anchor.y + Math.sin(time * (Math.PI / 2)) * 0.06;
        t.sprite.material.rotation = Math.sin(time * (Math.PI / 2)) * 0.008;
      }
    }

    for (const l of this.htmls) {
      this.v.copy(l.anchor).project(camera);
      const visible = this.v.z < 1 && this.v.y > -1.4 && this.v.y < 1.4;
      if (!visible) {
        if (l.el.style.visibility !== 'hidden') l.el.style.visibility = 'hidden';
        continue;
      }
      const x = (this.v.x * 0.5 + 0.5) * w;
      const y = (-this.v.y * 0.5 + 0.5) * h + l.offsetY;
      l.el.style.visibility = '';
      l.el.style.transform = `translate3d(${x.toFixed(1)}px, ${y.toFixed(1)}px, 0) translate(-50%, 0)`;
    }
  }

  private spawn(kind: Kind, text: string, pos: Vector3): Sprite {
    const canvas = document.createElement('canvas');
    const texture = new CanvasTexture(canvas);
    texture.colorSpace = SRGBColorSpace;
    // Far rows draw the text much smaller than it's painted; without mipmaps it shimmers.
    texture.minFilter = LinearMipmapLinearFilter;
    texture.magFilter = LinearFilter;
    const material = new SpriteMaterial({
      map: texture,
      transparent: true,
      depthTest: true,
      depthWrite: false,
      alphaTest: 0.04,
      toneMapped: false,
      fog: false,
      sizeAttenuation: true,
    });
    const sprite = new Sprite(material);
    sprite.position.copy(pos);
    sprite.center.set(0.5, 0.5);
    // After clouds so their depth (written with alphaTest) can cover letters.
    sprite.renderOrder = 11;
    // Drawn after the art-style pass so blur never touches the text.
    sprite.layers.set(OVERLAY_LAYER);
    this.group.add(sprite);
    const label: TextLabel = {
      kind,
      text,
      sprite,
      texture,
      canvas,
      dpr: Math.min(2, window.devicePixelRatio || 1),
      anchor: pos.clone(),
    };
    this.paint(label);
    this.texts.push(label);
    return sprite;
  }

  private paint(label: TextLabel) {
    const spec = SPECS[label.kind];
    const text = spec.upper ? label.text.toUpperCase() : label.text;
    const em = PAINT_PX * label.dpr;
    const ctx = label.canvas.getContext('2d')!;
    const setFont = () => {
      ctx.font = `${spec.weight} ${em}px ${FONT}`;
      ctx.letterSpacing = `${spec.spacing * em}px`;
    };
    setFont();
    const pad = em * 0.5;
    const width = Math.ceil(ctx.measureText(text).width + pad * 2);
    const height = Math.ceil(em * 1.2 + pad * 2);
    // A texture keeps the size it was first uploaded at, so a new size needs a new upload.
    if (label.canvas.width !== width || label.canvas.height !== height) label.texture.dispose();
    label.canvas.width = width;
    label.canvas.height = height;
    setFont();
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    // The browser adds the spacing after the last letter too; half of it re-centers the word.
    const x = width / 2 + (spec.spacing * em) / 2;
    const y = height / 2;
    ctx.fillStyle = spec.fill[this.night ? 1 : 0];
    // A tight shadow holds the letters' edges, a wide one darkens what's behind them.
    ctx.shadowColor = this.night ? 'rgba(4, 6, 30, 0.9)' : 'rgba(5, 40, 70, 0.85)';
    ctx.shadowOffsetY = em * 0.03;
    for (const blur of [spec.glow, spec.glow, spec.glow, spec.glow * 0.4, spec.glow * 0.4]) {
      ctx.shadowBlur = em * blur;
      ctx.fillText(text, x, y);
    }
    ctx.shadowColor = 'transparent';
    ctx.fillText(text, x, y);
    label.texture.needsUpdate = true;
    const unit = (spec.size * this.scale) / em;
    label.sprite.scale.set(width * unit, height * unit, 1);
  }
}
