// The places to fly. Each one is invented, and shaped like a real kind of site.
// x east, z south, heights in metres above the lowest ground. Every launch faces west.
import { clamp, smooth } from './glider.js';
import { rawHeight, forest as valleyForest, riverX, fbm, noise2, FIELD, HILL, HILL_LZ, FLAT } from './land.js';

const bell = (v, w) => Math.exp(-((v / w) ** 2));
// Sharp crests between gullies, 0 to 1. Bent and turned so the noise grid does not show.
function gullies(x, z, size, n = 3) {
  let u = x / size + 0.55 * fbm(x / size / 1.7 + 5, z / size / 1.7, 2), v = z / size + 0.55 * fbm(x / size / 1.7, z / size / 1.7 + 9, 2), s = 0, a = 0.58;
  for (let i = 0; i < n; i++) { const k = noise2(u, v); s += a * (1 - Math.sqrt(k * k + 0.012) * 1.5); [u, v] = [(u * 0.8 - v * 0.6) * 1.93 + 3.7, (u * 0.6 + v * 0.8) * 1.93 - 1.9]; a *= 0.45; }
  return s;
}
const near = (x, z, o, r) => Math.hypot(x - o.x, z - o.z) < r;

const valley = {
  id: 'valley', name: 'Home valley', size: 6400, asl: 520, raw: rawHeight, forest: (t, x, z) => Math.hypot(x - 64, z + 2350) < 75 ? 0 : valleyForest(t, x, z), low: 200, beat: 430,
  field: FIELD, wet: (x, z) => Math.abs(x - riverX(z)) < 20, hill: HILL,
  // Thermal sources: sunny slopes, dark fields, the village. [x, z, strength factor]
  sources: [[-60, -340, 1], [-120, 420, 0.95], [-60, 900, 0.8], [80, -1050, 0.9], [-1290, 420, 0.75], [-820, -560, 0.8], [-1650, -700, 0.65], [420, 1500, 0.9], [-1500, 1500, 0.7], [380, -1900, 0.85]],
  launchFrom: 460, slope: 0.36, chapel: { x: 60, z: -2350, name: 'the chapel' },
};

// ---- Sea cliffs: about 100 m of cliff facing the sea wind, cut by one river mouth. ----
const COAST_GAP = -1000;
const foot = z => -190 + (55 * Math.sin(z / 520 + 0.8) + 22 * Math.sin(z / 190) + 26 * fbm(z / 260, 4.2, 3) - 40) * (1 - bell(z, 260));
const coastTop = { x: 175, z: 40, r: 80 };
const coast = {
  id: 'coast', name: 'Sea cliffs', size: 6400, asl: 0, low: 12, beat: 620, sea: true, steep: 0.58,
  raw(x, z) {
    const f = foot(z), grass = bell(z, 170), w = 62 + 215 * grass;                // sheer cliff, but a grassy ramp at launch
    const open = 1 - 0.94 * bell(z - COAST_GAP - 60 * Math.sin(x / 300), 150 + Math.max(0, x) * 0.05); // the river mouth
    const top = (96 + 22 * fbm(z / 800 + 2, 1.5, 2) * (1 - grass) + smooth(300, 2600, x) * (90 + 120 * fbm(x / 900, z / 900 + 3, 3))) * open;
    const u = clamp((x - f) / w, 0, 1), face = grass > 0.4 ? u * u * (3 - 2 * u) : Math.pow(smooth(0, 1, u), 0.8);
    let h = 2.6 + (top - 2.6) * face + smooth(0, 0.4, u) * (1 - smooth(0.7, 1, u)) * (1 - grass) * 9 * fbm(x / 26, z / 26, 3);
    if (x > f + w) h += 2.2 * fbm(x / 160, z / 160, 2) * open;
    if (x < f) h = 2.6 * smooth(-95, -20, x - f) - 34 * smooth(-70, -420, x - f); // beach, then sea bed
    return h;
  },
  wet(x, z, t) { return t.bed(x, z) < 0.15; },
  forest(t, x, z) { const h = t.height(x, z); if (x < 420 || h < 8 || near(x, z, coastTop, 420)) return 0; return smooth(0.05, 0.3, fbm(x / 260 + 11, z / 260, 3)) * 0.85; },
  field: coastTop, launchFrom: 60, slope: 0.34,
  sources: [[900, -500, 0.8], [1100, 700, 0.9], [1500, 0, 1], [800, 1700, 0.8], [1900, -1500, 0.8]],
  light: { x: foot(-1720) + 105, z: -1720, name: 'the lighthouse' }, foot,
};

// ---- High desert: a bare range above a wide flat valley with a dry lake. Twice the width of the others. ----
const LAKE = { x: -3300, z: -1100 };
const desert = {
  id: 'desert', name: 'High desert', size: 12800, asl: 1250, low: 260, beat: 700,
  raw(x, z) {
    const zone = bell(z, 330), xs = x + (150 * Math.sin(z / 610) + 90 * Math.sin(z / 233 + 1) + 160 * fbm(z / 800 + 6, 2, 2)) * (1 - zone);
    let h = 170 * Math.pow(clamp((xs + 1200) / 3500, 0, 1), 1.7);                 // the gravel fan below the range
    const s = clamp((xs - 2100) / 1350, 0, 1), crest = 830 + 330 * fbm(z / 1100 + 1, 7.3, 3) * (1 - zone);
    h += crest * (0.75 * s * s * (3 - 2 * s) + 0.25 * s);
    h -= smooth(3700, 4900, xs) * 420; h += smooth(4900, 6300, x) * (500 + 400 * fbm(x / 900, z / 900, 3));
    const rough = smooth(2050, 2500, xs) * (1 - 0.94 * zone * smooth(2300, 3000, x));
    h += rough * (190 * (gullies(x * 0.55, z, 330) - 0.55) + 40 * fbm(x / 230, z / 170, 4));
    const b = Math.hypot(x - 500, (z - 2500) / 1.3);                              // a flat-topped butte
    h += 175 * smooth(430, 235, b) + 4 * fbm(x / 90, z / 90, 2) * smooth(-1500, 0, x);
    h += smooth(-4300, -6200, x) * (330 + 420 * fbm(x / 1100 + 3, z / 900, 3));
    h += (1 - smooth(900, 1300, Math.hypot((x - LAKE.x) / 1.1, (z - LAKE.z) / 1.5))) * -4 + 5;
    return h;
  },
  wet: () => false,
  forest(t, x, z) { const h = t.height(x, z); if (Math.hypot((x - LAKE.x) / 1.1, (z - LAKE.z) / 1.5) < 1250 || near(x, z, t.launch, 300) || h > 760) return 0; return smooth(0.1, 0.5, fbm(x / 420, z / 420, 3)) * 0.35; },
  lake: LAKE, field: { x: LAKE.x + 250, z: LAKE.z + 150, r: 300 }, launchFrom: 3400, slope: 0.4,
  sources: [[2650, -420, 1], [2700, 520, 0.95], [2300, 1350, 0.9], [1500, 1900, 0.85], [560, 2430, 1], [-300, 1700, 0.8], [-1100, 900, 0.9], [-1900, -100, 0.85], [2500, -1600, 0.9], [900, 300, 0.75], [-2300, -1500, 0.7], [200, -900, 0.8]],
  butte: { x: 500, z: 2500, name: 'the butte' },
};

// ---- Snow mountain: launch from snow far above a deep valley that makes its own wind. ----
const spine = z => 150 * Math.sin(z / 760) + 80 * Math.sin(z / 290 + 2);
const alpineField = { x: -2650, z: 260, r: 110 };
const alpine = {
  id: 'alpine', name: 'Snow mountain', size: 9600, asl: 900, low: 300, beat: 500, snow: 1050,
  raw(x, z) {
    const zone = bell(z, 260), xs = x + spine(z) * (1 - zone), s = clamp((xs + 1750) / 4300, 0, 1);
    let h = 2020 * Math.pow(s, 1.22) * (1 + 0.42 * smooth(0.45, 0.95, s) * fbm(z / 950 + 2, 4.6, 3) * (1 - zone)) + 190 * bell(xs - 2650, 500) * (0.6 + 0.8 * fbm(z / 600, 3, 3)) * (1 - zone);
    const shoulder = bell(x + 150, 330) * bell(z + 900, 420); h += (760 - h) * 0.85 * shoulder;      // the shelf with the hut
    const rough = smooth(-1700, -900, xs) * (1 - 0.95 * zone * smooth(700, 1300, x)) * (1 - 0.9 * shoulder);
    h += rough * (230 * (gullies(x * 0.6, z, 420) - 0.55) + 70 * fbm(x / 260, z / 220, 4));
    h += smooth(-3300, -4700, x + 120 * Math.sin(z / 500)) * (720 + 420 * fbm(x / 700, z / 700, 3));
    h += (1 - smooth(-1900, -1500, xs)) * 3 * fbm(x / 240, z / 240, 2) + 3;
    return h - 5 * bell(x + 3080 - 60 * Math.sin(z / 400), 28);
  },
  river: z => -3080 + 60 * Math.sin(z / 400),
  wet: (x, z) => Math.abs(x + 3080 - 60 * Math.sin(z / 400)) < 17,
  forest(t, x, z) { const h = t.height(x, z); if (near(x, z, alpineField, 330) || near(x, z, alpine.hut, 170) || h > 900 || Math.abs(x + 3080 - 60 * Math.sin(z / 400)) < 45) return 0; const p = fbm(x / 260 + 4, z / 260, 3); return h < 25 ? smooth(0.2, 0.35, p) * 0.7 : smooth(-0.3, 0, p) * smooth(900, 760, h); },
  field: alpineField, launchFrom: 1900, slope: 0.36,
  sources: [[-900, 500, 0.8], [-500, -900, 0.9], [200, 1100, 0.8], [-1300, -400, 0.7]],
  hut: { x: -150, z: -900, name: 'the hut' },
};

export const SITES = { valley, coast, desert, alpine };
