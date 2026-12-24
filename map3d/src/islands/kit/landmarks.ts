import { Vector3 } from 'three';
import { along, v, xf, type Kit, type Paint } from './core';
import { archBridge, building, windowGrid } from './buildings';
import { cone, cyl, hemisphere, prism, pyramid, rbox, sphere } from './shapes';
import { C } from './colors';
import { cableCar } from './rides';

/**
 * Landmarks shared across islands. Each one is a small building in its own
 * right — a skyline, a tower, a row of houses — so a recipe composes them
 * instead of stacking cones.
 */

const SIGNS = [
  [-1, -1],
  [1, -1],
  [1, 1],
  [-1, 1],
] as const;

export interface SkyscraperOptions {
  h: number;
  w?: number;
  d?: number;
  paint: Paint;
  glass?: Paint;
  cols?: number;
  /** Height fractions where the tower steps in. */
  setbacks?: number[];
  crown?: 'flat' | 'antenna' | 'slant' | 'dome';
}

/** A tower with setbacks, a window grid and a crown. The skyline piece. */
export function skyscraper(k: Kit, x: number, y: number, z: number, o: SkyscraperOptions) {
  return k.footprint('structure', () => {
  const w0 = o.w ?? 0.2;
  const d0 = o.d ?? w0 * 0.82;
  const glass = o.glass ?? C.windowBlue;
  const marks = [0, ...(o.setbacks ?? [0.64]), 1];
  k.group(xf(x, y, z), () => {
    for (let i = 0; i < marks.length - 1; i++) {
      const y0 = o.h * marks[i];
      const h = o.h * (marks[i + 1] - marks[i]);
      const shrink = 1 - i * 0.18;
      const w = w0 * shrink;
      const d = d0 * shrink;
      const floors = Math.max(2, Math.round(h * 11));
      k.group(xf(0, y0, 0), () => {
        k.add(rbox(w, h, d, 0.01), o.paint, xf(0, h / 2, 0));
        windowGrid(k, w, h, d, {
          rows: floors,
          cols: o.cols ?? 2,
          paint: glass,
          fill: [0.55, 0.4],
          faces: ['front', 'right', 'left'],
        });
        k.add(rbox(w + 0.016, 0.012, d + 0.016, 0.004), o.paint, xf(0, h - 0.006, 0));
      });
    }
    const crown = o.crown ?? 'flat';
    const topW = w0 * (1 - (marks.length - 2) * 0.18);
    if (crown === 'antenna') {
      k.add(cyl(1, 1, 6), C.metal, xf(0, o.h + 0.08, 0, [0.012, 0.16, 0.012]));
      k.add(sphere(), C.red, xf(0, o.h + 0.17, 0, 0.014));
    } else if (crown === 'slant') {
      k.add(prism(), o.paint, xf(0, o.h, 0, [topW * 0.85, o.h * 0.14, topW * 0.7]));
    } else if (crown === 'dome') {
      k.add(hemisphere(), glass, xf(0, o.h, 0, [topW * 0.42, topW * 0.32, topW * 0.42]), 'glass');
    }
  });
});
}

export interface LatticeOptions {
  h?: number;
  /** Half-width of the foot. */
  base?: number;
  paint?: Paint;
  accent?: Paint;
}

/**
 * Tokyo Tower / Eiffel: four splayed legs, X-braces, white bands and a
 * couple of observation decks under a spire.
 */
export function latticeTower(k: Kit, x: number, y: number, z: number, o: LatticeOptions = {}) {
  return k.footprint('structure', () => {
  const h = o.h ?? 0.9;
  const base = o.base ?? h * 0.2;
  const paint = o.paint ?? '#e23b2f';
  const accent = o.accent ?? C.white;
  const bays = 5;
  k.group(xf(x, y, z), () => {
    const radiusAt = (t: number) => base * (1 - t * 0.78);
    const corner = (t: number, sx: number, sz: number) => v(sx * radiusAt(t), h * t, sz * radiusAt(t));
    for (let i = 0; i < bays; i++) {
      const t0 = i / bays;
      const t1 = (i + 1) / bays;
      const leg = i % 2 ? paint : accent;
      for (const [sx, sz] of SIGNS) k.add(cyl(1, 1, 5), leg, along(corner(t0, sx, sz), corner(t1, sx, sz), 0.009));
      for (let e = 0; e < 4; e++) {
        const a = SIGNS[e];
        const b = SIGNS[(e + 1) % 4];
        k.add(cyl(1, 1, 4), paint, along(corner(t0, a[0], a[1]), corner(t1, b[0], b[1]), 0.0045));
        k.add(cyl(1, 1, 4), paint, along(corner(t0, b[0], b[1]), corner(t1, a[0], a[1]), 0.0045));
      }
      const yR = h * t1;
      const r = radiusAt(t1);
      for (let e = 0; e < 4; e++) {
        const a = SIGNS[e];
        const b = SIGNS[(e + 1) % 4];
        k.add(cyl(1, 1, 4), accent, along(v(a[0] * r, yR, a[1] * r), v(b[0] * r, yR, b[1] * r), 0.0055));
      }
    }
    for (const t of [0.46, 0.74]) {
      const r = radiusAt(t) * 1.35;
      k.add(cyl(1, 1, 16), accent, xf(0, h * t, 0, [r, 0.012, r]));
      k.add(cyl(1, 1, 16), paint, xf(0, h * t + 0.016, 0, [r * 0.72, 0.018, r * 0.72]));
    }
    k.add(cyl(1, 1, 8), accent, xf(0, h + 0.055, 0, [0.016, 0.12, 0.016]));
    k.add(cone(8), paint, xf(0, h + 0.14, 0, [0.018, 0.09, 0.018]));
  });
});
}

export interface ClockTowerOptions {
  h?: number;
  w?: number;
  paint?: Paint;
  roof?: Paint;
}

/** A belfry: shaft, a clock on each face, corner pinnacles and a spire. */
export function clockTower(k: Kit, x: number, y: number, z: number, o: ClockTowerOptions = {}) {
  return k.footprint('structure', () => {
  const h = o.h ?? 0.85;
  const w = o.w ?? 0.18;
  const paint = o.paint ?? '#e0b57a';
  const roof = o.roof ?? '#3d4254';
  k.group(xf(x, y, z), () => {
    const shaft = h * 0.7;
    k.add(rbox(w, shaft, w, 0.01), paint, xf(0, shaft / 2, 0));
    windowGrid(k, w, shaft, w, { rows: 4, cols: 1, paint: C.windowBlue, band: [0.1, 0.62], faces: ['front', 'right', 'left', 'back'] });
    const cy = h * 0.74;
    for (let face = 0; face < 4; face++) {
      k.group(xf(0, cy, 0, 1, [0, (face * Math.PI) / 2, 0]), () => {
        k.add(cyl(1, 1, 16), paint, xf(0, 0, w / 2 + 0.004, [w * 0.36, 0.012, w * 0.36], [Math.PI / 2, 0, 0]));
        k.add(cyl(1, 1, 16), C.white, xf(0, 0, w / 2 + 0.011, [w * 0.26, 0.006, w * 0.26], [Math.PI / 2, 0, 0]));
        k.add(rbox(0.006, w * 0.16, 0.004, 0.001), C.black, xf(0.003, w * 0.03, w / 2 + 0.015));
        k.add(rbox(w * 0.1, 0.005, 0.004, 0.001), C.black, xf(w * 0.03, 0, w / 2 + 0.015));
      });
    }
    for (const [sx, sz] of SIGNS) {
      k.add(rbox(0.02, h * 0.1, 0.02, 0.004), paint, xf(sx * (w * 0.38), h * 0.82, sz * (w * 0.38)));
      k.add(cone(6), roof, xf(sx * w * 0.4, h * 0.9, sz * w * 0.4, [0.018, 0.07, 0.018]));
    }
    k.add(cone(10), roof, xf(0, h * 0.88, 0, [w * 0.62, h * 0.22, w * 0.62]));
  });
});
}

/** A needle with an observation bulb, like N Seoul Tower. */
export function deckTower(k: Kit, x: number, y: number, z: number, h = 0.85, paint: Paint = C.white) {
  return k.footprint('structure', () => {
  k.add(cyl(0.7, 1, 12), paint, xf(x, y + h * 0.32, z, [h * 0.07, h * 0.64, h * 0.07]));
  k.add(rbox(h * 0.22, 0.02, h * 0.22, 0.004), paint, xf(x, y + h * 0.7, z));
  k.add(sphere(), '#e7eef2', xf(x, y + h * 0.8, z, [h * 0.13, h * 0.09, h * 0.13]));
  k.add(cone(8), C.red, xf(x, y + h * 0.92, z, [h * 0.028, h * 0.12, h * 0.028]));
});
}

/** Bulb on a drum, with a little spire. Frauenkirche, a stupa finial's cousin. */
export function onionDome(k: Kit, x: number, y: number, z: number, h = 0.7, paint: Paint = C.cream, bulb: Paint = '#5a6a7a') {
  return k.footprint('structure', () => {
  k.group(xf(x, y, z), () => {
    k.add(cyl(1, 1, 12), paint, xf(0, h * 0.26, 0, [h * 0.13, h * 0.52, h * 0.13]));
    for (let i = 0; i < 4; i++) {
      const a = (i / 4) * Math.PI * 2;
      k.add(rbox(0.018, h * 0.07, 0.008, 0.003), C.windowBlue, xf(Math.cos(a) * h * 0.07, h * 0.32, Math.sin(a) * h * 0.07), 'glass');
    }
    k.add(sphere(), bulb, xf(0, h * 0.58, 0, [h * 0.15, h * 0.18, h * 0.15]));
    k.add(cone(10), bulb, xf(0, h * 0.74, 0, [h * 0.035, h * 0.14, h * 0.035]));
    k.add(sphere(), '#f0d24a', xf(0, h * 0.86, 0, h * 0.018));
  });
});
}

/** White dome, square harmika, a stack of gold discs and a jewel. */
export function stupa(k: Kit, x: number, y: number, z: number, h = 0.55) {
  return k.footprint('structure', () => {
  k.group(xf(x, y, z), () => {
    k.add(rbox(h * 0.72, h * 0.07, h * 0.72, 0.008), C.white, xf(0, h * 0.035, 0));
    k.add(rbox(h * 0.52, h * 0.05, h * 0.52, 0.006), C.white, xf(0, h * 0.09, 0));
    k.add(hemisphere(), C.white, xf(0, h * 0.14, 0, h * 0.2));
    k.add(rbox(h * 0.12, h * 0.07, h * 0.12, 0.004), '#f0d24a', xf(0, h * 0.36, 0));
    for (let i = 0; i < 7; i++) {
      const t = i / 7;
      const r = h * (0.07 - t * 0.04);
      k.add(cyl(1, 1, 12), '#f0d24a', xf(0, h * (0.42 + t * 0.26), 0, [r, 0.012, r]));
    }
    k.add(cone(8), '#f5dc6a', xf(0, h * 0.72, 0, [h * 0.028, h * 0.14, h * 0.028]));
    k.add(sphere(), '#f5dc6a', xf(0, h * 0.86, 0, h * 0.02));
  });
});
}

/** Corn-cob temple spire: stepped pyramids that narrow to a gold tip. */
export function prang(k: Kit, x: number, y: number, z: number, h = 0.6) {
  return k.footprint('structure', () => {
  k.group(xf(x, y, z), () => {
    k.add(rbox(h * 0.34, h * 0.05, h * 0.34, 0.006), '#f3e2b0', xf(0, h * 0.025, 0));
    let y0 = h * 0.05;
    const n = 5;
    for (let i = 0; i < n; i++) {
      const t = i / (n - 1);
      const segH = h * (0.24 - t * 0.04);
      const w = h * (0.26 - t * 0.04);
      k.add(pyramid(), i % 2 ? '#f0d56a' : '#f7ead0', xf(0, y0, 0, [w, segH, w]));
      y0 += segH * 0.58;
    }
    k.add(cone(8), '#f5dc6a', xf(0, y0, 0, [h * 0.018, h * 0.1, h * 0.018]));
    k.add(sphere(), '#f5dc6a', xf(0, y0 + h * 0.1, 0, h * 0.012));
  });
});
}

export interface TownhouseOptions {
  n?: number;
  paints?: Paint[];
  ry?: number;
  /** Width of one house. */
  width?: number;
}

/** A row of neck-gabled houses, heights stepping so the street isn't a barcode. */
export function townhouses(k: Kit, x: number, y: number, z: number, o: TownhouseOptions = {}) {
  return k.footprint('structure', () => {
  const n = o.n ?? 5;
  const paints = o.paints ?? ['#d94f3d', '#3d6bb3', C.cream, '#d9783a', '#4a9a5c', '#c45a8a'];
  const width = o.width ?? 0.16;
  k.group(xf(x, y, z, 1, [0, o.ry ?? 0, 0]), () => {
    const total = n * width;
    for (let i = 0; i < n; i++) {
      const h = 0.3 + ((i * 3) % 5) * 0.028;
      const px = -total / 2 + width * (i + 0.5);
      const paint = paints[i % paints.length];
      k.group(xf(px, 0, 0), () => {
        const w = width * 0.9;
        const d = 0.2;
        k.add(rbox(w, h, d, 0.008), paint, xf(0, h / 2, 0));
        windowGrid(k, w, h, d, { rows: 3, cols: 2, paint: C.windowBlue, fill: [0.4, 0.48], skipGround: true, faces: ['front'] });
        k.add(rbox(w * 0.28, h * 0.26, 0.014, 0.004), C.woodDark, xf(0, h * 0.15, d / 2));
        k.add(prism(), '#3a3f4a', xf(0, h, -0.015, [w * 0.95, 0.1, d * 0.65]));
        for (let s = 0; s < 4; s++) {
          k.add(rbox(w * (0.92 - s * 0.16), 0.026, 0.04, 0.004), paint, xf(0, h + 0.02 + s * 0.024, d * 0.32));
        }
        k.add(sphere(), paint, xf(0, h + 0.12, d * 0.32, 0.014));
      });
    }
  });
});
}

/** Pinnacles along a roof ridge. */
export function pinnacleRow(k: Kit, x: number, y: number, z: number, length: number, n: number, h = 0.14, paint: Paint = C.cream) {
  for (let i = 0; i < n; i++) {
    const u = n === 1 ? 0 : -length / 2 + (length / (n - 1)) * i;
    k.add(rbox(0.022, h * 0.4, 0.022, 0.004), paint, xf(x + u, y + h * 0.2, z));
    k.add(cone(6), paint, xf(x + u, y + h * 0.4, z, [0.016, h * 0.6, 0.016]));
  }
}

/** Two piers, a pointed arch and a cornice. Gateway of India, a triumphal arch. */
export function gateway(k: Kit, x: number, y: number, z: number, w = 0.55, h = 0.45, paint: Paint = C.cream) {
  return k.footprint('structure', () => {
  for (const s of [-1, 1]) {
    k.add(rbox(w * 0.22, h * 0.85, w * 0.22, 0.01), paint, xf(x + s * w * 0.36, y + h * 0.42, z));
    k.add(cone(8), paint, xf(x + s * w * 0.36, y + h * 0.85, z, [w * 0.1, h * 0.22, w * 0.1]));
    k.add(rbox(w * 0.08, h * 0.16, 0.012, 0.02), C.windowBlue, xf(x + s * w * 0.36, y + h * 0.4, z + w * 0.12), 'glass');
  }
  k.add(rbox(w * 0.78, h * 0.1, w * 0.26, 0.008), paint, xf(x, y + h * 0.7, z));
  archBridge(k, v(x - w * 0.22, y + 0.02, z), v(x + w * 0.22, y + 0.02, z), w * 0.18, h * 0.32, paint);
});
}

/** A block with a pair of telescope domes. */
export function observatory(k: Kit, x: number, y: number, z: number) {
  return k.footprint('structure', () => {
  building(k, x, y, z, {
    w: 0.28,
    h: 0.2,
    d: 0.2,
    paint: C.cream,
    windows: { rows: 1, cols: 2, paint: C.windowBlue },
    roof: { kind: 'flat', paint: C.rock },
    door: false,
  });
  k.add(cyl(1, 1, 12), C.cream, xf(x - 0.06, y + 0.22, z, [0.055, 0.04, 0.055]));
  k.add(cyl(1, 1, 12), C.cream, xf(x + 0.07, y + 0.21, z + 0.02, [0.045, 0.035, 0.045]));
  k.add(hemisphere(), C.white, xf(x - 0.06, y + 0.24, z, 0.07));
  k.add(hemisphere(), C.white, xf(x + 0.07, y + 0.23, z + 0.02, 0.058));
});
}

/** Two cables with sag, a pylon at each end, and a cabin at the low point. */
export function cableway(k: Kit, a: Vector3, b: Vector3, paint: Paint = C.red) {
  const samples = 8;
  const sag = 0.07;
  const strand = (offset: number) => {
    const pts: Vector3[] = [];
    for (let i = 0; i <= samples; i++) {
      const t = i / samples;
      const p = a.clone().lerp(b, t);
      p.y -= Math.sin(t * Math.PI) * sag;
      p.x += offset;
      pts.push(p);
    }
    for (let i = 0; i < pts.length - 1; i++) k.add(cyl(1, 1, 4), C.metal, along(pts[i], pts[i + 1], 0.0035));
    return pts[Math.floor(samples / 2)];
  };
  strand(-0.02);
  strand(0.02);
  for (const p of [a, b]) k.add(rbox(0.03, 0.22, 0.03, 0.005), C.metal, xf(p.x, p.y - 0.08, p.z));
  // The cabin rides between the stations.
  cableCar(k, a, b, sag, typeof paint === 'string' ? paint : C.red);
}

/** Thatched bar: four posts, a counter and a double cone roof. */
export function tiki(k: Kit, x: number, y: number, z: number) {
  return k.footprint('structure', () => {
  k.group(xf(x, y, z), () => {
    for (const [sx, sz] of SIGNS) k.add(cyl(1, 1, 6), C.woodDark, xf(sx * 0.1, 0.08, sz * 0.07, [0.012, 0.16, 0.012]));
    k.add(rbox(0.22, 0.035, 0.14, 0.008), C.wood, xf(0, 0.1, 0));
    k.add(cone(12), C.ochre, xf(0, 0.16, 0, [0.2, 0.12, 0.16]));
    k.add(cone(12), C.sandDark, xf(0, 0.22, 0, [0.14, 0.08, 0.11]));
    for (const s of [-1, 1]) k.add(cyl(1, 1, 6), C.wood, xf(s * 0.07, 0.035, 0.12, [0.012, 0.07, 0.012]));
  });
});
}

/** Red phone box with a glass door and a gold crown. */
export function phoneBox(k: Kit, x: number, y: number, z: number) {
  return k.footprint('structure', () => {
  k.add(rbox(0.07, 0.15, 0.07, 0.006), C.red, xf(x, y + 0.075, z));
  k.add(rbox(0.046, 0.07, 0.008, 0.004), C.windowBlue, xf(x, y + 0.085, z + 0.036), 'glass');
  k.add(rbox(0.08, 0.012, 0.08, 0.003), C.red, xf(x, y + 0.156, z));
  k.add(sphere(), C.yellow, xf(x, y + 0.17, z, 0.012));
});
}

/** A kaiju standing in place, facing +x. Dorsal plates, tail, and a small jaw. */
export function kaiju(k: Kit) {
  return k.footprint('structure', () => {
  const hide = '#6d7168';
  const dark = '#4a4e48';
  for (const s of [-1, 1]) {
    k.add(rbox(0.07, 0.2, 0.08, 0.014), dark, xf(s * 0.07, 0.1, 0.02));
    k.add(rbox(0.085, 0.028, 0.11, 0.01), dark, xf(s * 0.08, 0.014, 0.055));
    k.add(rbox(0.04, 0.14, 0.04, 0.01), hide, xf(s * 0.15, 0.3, 0.02, 1, [0, 0, s * 0.55]));
  }
  k.add(rbox(0.2, 0.07, 0.07, 0.02), hide, xf(-0.16, 0.18, 0, 1, [0, 0, 0.4]));
  k.add(cone(5), dark, xf(-0.3, 0.26, 0, [0.035, 0.14, 0.035], [0, 0, 1.15]));
  k.add(rbox(0.2, 0.22, 0.14, 0.03), hide, xf(0.02, 0.28, 0));
  k.add(rbox(0.11, 0.1, 0.03, 0.012), '#8a8e84', xf(0.04, 0.24, 0.075));
  k.add(rbox(0.09, 0.12, 0.09, 0.02), hide, xf(0.12, 0.44, 0));
  k.add(rbox(0.13, 0.08, 0.09, 0.018), dark, xf(0.22, 0.48, 0));
  k.add(rbox(0.05, 0.022, 0.07, 0.006), '#c45a4a', xf(0.29, 0.45, 0));
  for (const s of [-1, 1]) k.add(sphere(), '#f2e27a', xf(0.24, 0.52, s * 0.032, 0.012));
  for (let i = 0; i < 5; i++) {
    const rise = 0.11 - i * 0.014;
    k.add(prism(), dark, xf(-0.05 + i * 0.045, 0.4, 0, [0.03, rise, 0.016]));
  }
});
}
