import { Color } from 'three';

export interface Palette {
  waterShallow: Color;
  waterDeep: Color;
  foam: Color;
  fog: Color;
  hemiSky: Color;
  hemiGround: Color;
  hemiIntensity: number;
  sun: Color;
  sunIntensity: number;
  /** Multiplied into unlit island sprites and clouds. */
  spriteTint: Color;
  routeOpacity: number;
}

export const DAY: Palette = {
  waterShallow: new Color('#7fe6ef'),
  waterDeep: new Color('#1b9cc0'),
  foam: new Color('#ffffff'),
  fog: new Color('#4dd0e1'),
  hemiSky: new Color('#ffffff'),
  hemiGround: new Color('#4dd0e1'),
  hemiIntensity: 1.6,
  sun: new Color('#fff4e0'),
  sunIntensity: 2.2,
  spriteTint: new Color('#ffffff'),
  routeOpacity: 0.55,
};

export const NIGHT: Palette = {
  waterShallow: new Color('#1f5a78'),
  waterDeep: new Color('#0b1c3c'),
  foam: new Color('#a9b8ff'),
  fog: new Color('#121332'),
  hemiSky: new Color('#8f9cff'),
  hemiGround: new Color('#0f1a3a'),
  hemiIntensity: 0.55,
  sun: new Color('#b8c4ff'),
  sunIntensity: 0.6,
  spriteTint: new Color('#7f86c8'),
  routeOpacity: 0.35,
};

/** Mutable palette that eases between day and night. */
export class Theme {
  readonly current: Palette = clonePalette(DAY);
  night = false;
  private t = 0;

  constructor(night: boolean) {
    this.night = night;
    this.t = night ? 1 : 0;
    this.apply();
  }

  /** Returns true while the transition is still moving. */
  update(dt: number): boolean {
    const target = this.night ? 1 : 0;
    if (this.t === target) return false;
    const step = dt / 0.8;
    this.t = target > this.t ? Math.min(target, this.t + step) : Math.max(target, this.t - step);
    this.apply();
    return true;
  }

  get blend(): number {
    return this.t;
  }

  private apply() {
    const c = this.current;
    const k = this.t * this.t * (3 - 2 * this.t);
    for (const key of Object.keys(DAY) as (keyof Palette)[]) {
      const a = DAY[key];
      const b = NIGHT[key];
      if (a instanceof Color && b instanceof Color) {
        (c[key] as Color).copy(a).lerp(b, k);
      } else {
        (c[key] as number) = (a as number) + ((b as number) - (a as number)) * k;
      }
    }
  }
}

function clonePalette(p: Palette): Palette {
  const out = {} as Record<string, unknown>;
  for (const [k, v] of Object.entries(p)) out[k] = v instanceof Color ? v.clone() : v;
  return out as unknown as Palette;
}
