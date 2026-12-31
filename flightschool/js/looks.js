// What each place looks like: ground colours, distant land, buildings, and where the socks and smoke are.
import { clamp, smooth } from './glider.js';
import { fbm, noise2 } from './land.js';
import { SITES } from './sites.js';

const mix = (a, b, t) => [a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t, a[2] + (b[2] - a[2]) * t];
const chalets = [0xf0e8d6, 0xe8d9b8, 0x8a6444, 0x75543a];
const { coast: C, desert: D, alpine: A } = SITES;

export const LOOKS = {
  coast: {
    paint(t, x, z, h, sl, n, n2, f) {
      const bed = t.bed(x, z);
      if (bed < 0.1) return mix(mix([232, 214, 172], [120, 196, 182], smooth(0, -4, bed)), [26, 90, 124], smooth(-3, -24, bed));
      let c = mix([112, 146, 80], [162, 172, 102], 0.5 + 0.5 * n);
      if (x > 500) { const u = Math.floor((x + 40 * noise2(3, Math.floor(z / 170))) / 210), v = Math.floor(z / 170), k = noise2(u * 5.7 + 0.5, v * 3.9 + 0.5); c = mix(c, k > 0.25 ? [178, 168, 96] : k < -0.3 ? [112, 128, 62] : [138, 154, 80], 0.65); const e = Math.min(((z / 170) % 1 + 1) % 1, 1 - ((z / 170) % 1 + 1) % 1); if (e < 0.02) c = mix(c, [70, 92, 48], 0.8); }
      const band = clamp(0.5 + 0.7 * noise2(h * 0.17 + fbm(x / 160, z / 160, 2), 7.3) + 0.35 * fbm(x / 30, z / 30, 2), 0, 1);
      c = mix(c, mix([212, 200, 172], [176, 158, 128], band), smooth(0.7, 1.15, sl + n2 * 0.15));       // layered chalky cliff
      c = mix(c, [238, 218, 176], smooth(8, 3, h) * smooth(0.6, 0.3, sl));                            // beach
      c = mix(c, [186, 166, 132], smooth(0.4, 0.1, h));                                                  // wet sand
      return mix(c, [58, 78, 42], clamp(f * 1.1, 0, 0.85));
    },
    leaf: () => 0.8, treeScale: 0.75,
    grass: { a: 0x5d8c36, b: 0xb4b85c, min: 5, max: 400, flowers: [0xf49ac1, 0xffffff, 0xffe04a, 0xf49ac1] }, top: 0x2470c8, mid: 0x74b8ea, low: 0xcfe6f0,
    far(x, z) { const h = x < -200 ? -40 : 70 + smooth(1500, 9000, x) * 520 * (0.6 + fbm(x / 2400, z / 2400, 4)) + 60 * fbm(x / 900, z / 900, 3); return [h, mix([112, 128, 74], [96, 112, 84], smooth(100, 500, h))]; },
    houses: [...[-90, -40, 25, 80, 140, 190].map((d, i) => ({ x: 760 + (i % 2) * 48, z: 520 + d, w: 9, d: 12, h: 5.5, a: 0.1 * i, wall: 0xf4f1ea, roof: 0x57616b })), { x: 330, z: -190, w: 10, d: 8, h: 4, a: 0, wall: 0xe8e2d2, roof: 0x7a4030 }],
    socks: t => [[t.launch.x - 4, -26, 5], [C.field.x + 34, C.field.z - 40, 5], [t.site.foot(0) - 30, 40, 5], [C.light.x + 26, C.light.z + 30, 5]],
    smoke: () => [[762, 480, 10]], ring: [C.field], pad: [C.field],
  },
  desert: {
    paint(t, x, z, h, sl, n, n2, f) {
      let c = mix([222, 184, 134], [198, 152, 108], 0.5 + 0.5 * n); c = mix(c, [150, 124, 92], smooth(-0.1, 0.5, fbm(x / 900, z / 300, 3)) * 0.6);
      const wash = Math.abs(fbm(x / 2600, z / 210 + 0.5 * fbm(x / 700, z / 700, 2), 3)); if (x > -1500) c = mix(c, [214, 194, 156], smooth(0.05, 0.01, wash) * smooth(330, 60, h));
      const band = clamp(0.5 + 0.8 * noise2(h * 0.022 + 0.6 * fbm(x / 400, z / 400, 2), 3.7) + 0.4 * fbm(x / 60, z / 60, 2), 0, 1);
      c = mix(c, mix([204, 112, 74], [150, 92, 84], band), smooth(0.35, 0.8, sl + n2 * 0.1));
      const L = D.lake, d = Math.hypot((x - L.x) / 1.1, (z - L.z) / 1.5) + 90 * fbm(x / 400, z / 400, 3); c = mix(c, [231, 224, 207], smooth(1230, 1020, d));
      return mix(c, [104, 112, 74], clamp(f * 1.6, 0, 0.5));
    },
    leaf: () => 1, treeScale: 0.2, step: 27,
    far(x, z) { const e = Math.max(Math.abs(x), Math.abs(z)), side = smooth(3800, 8500, Math.abs(x + 1200)), h = side * (500 + 1700 * Math.max(0, 0.35 + fbm(x / 3000 + 2, z / 3000, 4) - 0.35 * Math.abs(noise2(x / 1000, z / 1000)))) + smooth(6000, 9000, e) * 30; return [h, mix([184, 158, 122], [134, 108, 96], smooth(150, 1100, h))]; },
    houses: [{ x: D.field.x + 420, z: D.field.z + 260, w: 14, d: 22, h: 6, a: 0.4, wall: 0xb9b4a8, roof: 0x8d8f92 }, { x: D.field.x + 455, z: D.field.z + 215, w: 9, d: 11, h: 4, a: 0.4, wall: 0xd8cbb0, roof: 0x9a5a40 }],
    socks: t => [[t.launch.x - 12, -24, 5], [D.field.x + 60, D.field.z + 60, 6], [t.launch.x + 330, 60, 5]],
    smoke: () => [[D.field.x + 425, D.field.z + 262, 9]], ring: [D.field], pad: [], dust: true, haze: 0.75, top: 0x2f6fc6, mid: 0x86b6e0, low: 0xf0dcc4, warm: 0xffc08a, bounce: 0xc08a5a, mist: 0.6, grass: { a: 0x8d8a4a, b: 0xc9b070, min: 0, max: 700, flowers: [0xffc83d, 0xffc83d] },
  },
  alpine: {
    paint(t, x, z, h, sl, n, n2, f) {
      let c = mix([100, 142, 74], [148, 170, 94], 0.5 + 0.5 * n);
      if (h < 9) { const u = Math.floor(z / 95), k = noise2(u * 3.7, 1.3); c = mix(c, k > 0.2 ? [168, 172, 88] : [116, 150, 66], 0.5); }
      c = mix(c, [142, 144, 100], smooth(650, 950, h) * 0.8);
      c = mix(c, [128, 126, 124], smooth(0.72, 1.05, sl + n2 * 0.14) * 0.92); c = mix(c, [140, 138, 134], smooth(900, 1050, h + n * 70) * 0.8);
      const snow = smooth(1010, 1150, h + n * 90 + n2 * 25) * smooth(1.35, 0.95, sl + n2 * 0.12); c = mix(c, [242, 246, 252], snow);
      return mix(c, [44, 64, 38], clamp(f * 1.15, 0, 0.9));
    },
    leaf: h => h < 30 ? 0.6 : 0.03, treeScale: 1.05,
    far(x, z) { const e = Math.max(Math.abs(x), Math.abs(z)), valley = Math.exp(-(((x + 2700) / 1500) ** 2)), h = (1 - 0.9 * valley) * (900 + 2300 * Math.max(0, 0.42 + fbm(x / 2700 + 1, z / 2700, 4) * 1.2 - 0.35 * Math.abs(noise2(x / 900, z / 900)))) * smooth(2500, 6500, e); return [h, mix(mix([74, 98, 58], [118, 116, 112], smooth(700, 1100, h)), [240, 244, 251], smooth(1050, 1350, h + 200 * noise2(x / 450, z / 450)))]; },
    houses: [...Array(16).keys()].map(i => ({ x: -2280 + 90 * noise2(i * 3.3, 1.1), z: -760 + i * 44, w: 9 + (i % 3) * 1.5, d: 11 + (i % 4), h: 6, a: 0.2 * noise2(i, 4), wall: chalets[i % 4], roof: 0x5b4636 })).concat({ x: A.hut.x, z: A.hut.z, w: 11, d: 16, h: 7, a: 0.5, wall: 0x7b5a3c, roof: 0xa83a2a }),
    church: { x: -2300, z: -120 },
    socks: t => [[t.launch.x - 12, -24, 4.5], [A.field.x + 60, A.field.z + 64], [A.hut.x + 34, A.hut.z + 34, 5]],
    smoke: () => [[-2240, -560, 11], [A.hut.x + 3, A.hut.z, 10]], ring: [A.field], pad: [A.field], top: 0x1d5cbd, mid: 0x62a4e6, low: 0xcbe2f6, warm: 0xffcfae, bounce: 0x9aa7b4, grass: { a: 0x568a30, b: 0x9cb352, min: -9, max: 950, flowers: [0x5b7be8, 0xffffff, 0xffd83d, 0xe86fa8] },
  },
};
