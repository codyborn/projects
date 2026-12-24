import {
  CanvasTexture,
  Group,
  LinearFilter,
  Sprite,
  SpriteMaterial,
  SRGBColorSpace,
  Vector3,
  type PerspectiveCamera,
} from 'three';
import { OVERLAY_LAYER } from './PostFX';

type Kind = 'title' | 'year' | 'city';

interface Spec {
  fontWeight: number;
  /** CSS rem, matching the old HTML labels. */
  rem: number;
  fill: [string, string];
  shadow: [string, string];
  shadowBlur: [number, number];
  /** Top of the sprite sits on the anchor; otherwise the sprite is centered. */
  hang: boolean;
}

const SPECS: Record<Kind, Spec> = {
  title: {
    fontWeight: 700,
    rem: 2.5,
    fill: ['#222222', '#e6e6ff'],
    shadow: ['rgba(0,0,0,0)', 'rgba(255,255,255,0.35)'],
    shadowBlur: [0, 18],
    hang: false,
  },
  year: {
    fontWeight: 700,
    rem: 2.2,
    fill: ['#2a4d69', '#b3b3ff'],
    shadow: ['rgba(255,255,255,0.55)', 'rgba(179,179,255,0.5)'],
    shadowBlur: [6, 16],
    hang: false,
  },
  city: {
    fontWeight: 700,
    rem: 1.15,
    fill: ['#1a3348', '#c8c8ff'],
    shadow: ['rgba(255,255,255,0.85)', 'rgba(179,179,255,0.65)'],
    shadowBlur: [5, 12],
    hang: false,
  },
};

/** World height of the painted canvas, padding included. */
const WORLD_H: Record<Kind, number> = { title: 1.2, year: 1.0, city: 0.7 };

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
    texture.minFilter = LinearFilter;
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
    sprite.center.set(0.5, SPECS[kind].hang ? 1 : 0.5);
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
      dpr: Math.min(2, window.devicePixelRatio || 1) * 2,
      anchor: pos.clone(),
    };
    this.paint(label);
    this.texts.push(label);
    return sprite;
  }

  private paint(label: TextLabel) {
    const spec = SPECS[label.kind];
    const night = this.night ? 1 : 0;
    const rem = parseFloat(getComputedStyle(document.documentElement).fontSize) || 16;
    const fontPx = spec.rem * rem;
    const dpr = label.dpr;
    const ctx = label.canvas.getContext('2d')!;
    const font = `${spec.fontWeight} ${fontPx}px 'Segoe UI', Arial, sans-serif`;
    ctx.font = font;
    const pad = spec.shadowBlur[night] + 8;
    const width = Math.ceil(ctx.measureText(label.text).width + pad * 2);
    const height = Math.ceil(fontPx * 1.35 + pad * 2);
    label.canvas.width = Math.max(1, Math.ceil(width * dpr));
    label.canvas.height = Math.max(1, Math.ceil(height * dpr));
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    ctx.clearRect(0, 0, width, height);
    ctx.font = font;
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillStyle = spec.fill[night];
    ctx.shadowColor = spec.shadow[night];
    ctx.shadowBlur = spec.shadowBlur[night];
    ctx.shadowOffsetY = label.kind === 'city' ? 1 : 2;
    ctx.fillText(label.text, width / 2, height / 2);
    label.texture.needsUpdate = true;
    const worldH = WORLD_H[label.kind] * this.scale;
    label.sprite.scale.set(worldH * (label.canvas.width / label.canvas.height), worldH, 1);
  }
}
