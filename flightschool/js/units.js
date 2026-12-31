// US or metric units. Everything in the game is computed and written in metric; this file turns it into US units
// where a number is shown. Classic scripts (course/widgets.js, course/text.js) reach it as window.Units.
//   text(s)  converts prose: '19 km/h' becomes '12 mph', '1.5 and 1 m' becomes '5 and 3 ft'.
//            [[metric|US]] gives both versions by hand, for sums and bare numbers that rounding would make wrong.
//   kmh, m, ms, km, kg, c   one live value with its unit, rounded finely.
//   pick(metric, us)        a limit or goal that is a round number in each system. Both in metric.
// Wing area (m²) and wing loading (kg/m²) stay metric, as wing makers print them.
export const MPH = 1.609344, FT = 0.3048, FPM = 0.00508, LB = 0.45359237;
const KEY = 'pg.units', num = (n, d = 0) => { const s = n.toLocaleString('en-US', { minimumFractionDigits: d, maximumFractionDigits: d }); return /^-[0.,]*$/.test(s) ? s.slice(1) : s; };
let us = true; try { us = JSON.parse(localStorage.getItem(KEY)) !== 'metric'; } catch { /* storage is optional */ }

const near = (x, s) => Math.round(x / s) * s;
// Prose is rounded the way a person would say it.
const feet = m => m === 300 ? 1000 : ((f) => f < 30 ? Math.round(f) : f < 2000 ? near(f, 10) : near(f, 100))(m / FT);
const fpm = v => ((f) => near(f, f < 1000 ? 10 : 100))(v / FPM);
const miles = k => ((x) => x < 10 ? Math.round(x * 10) / 10 : Math.round(x))(k / 1.609344);
const PROSE = {
  'km/h': [v => Math.round(v / MPH), 'mph'], 'm/s': [fpm, 'ft/min'], km: [miles, 'miles'], m: [feet, 'ft'], metre: [feet, 'feet'], metres: [feet, 'feet'],
  cm: [v => Math.round(v / 2.54), 'inches'], kg: [v => near(v / LB, 5), 'lb'], '°C': [v => Math.round(v * 1.8 + 32), '°F'],
};
const N = '\\d[\\d,]*(?:\\.\\d+)?', RE = new RegExp(`(?<![\\w.])(${N})(?:( to | and | or |–|-)(${N}))? ?(km/h|m/s|km|metres?|cm|kg|m|°C)(?![\\w²³/])`, 'g');
const say = n => n.toLocaleString('en-US', { maximumFractionDigits: 1 });
function text(s) {
  if (typeof s !== 'string') return s;
  s = s.replace(/\[\[(.*?)\|(.*?)\]\]/g, us ? '$2' : '$1'); if (!us) return s;
  return s.replace(RE, (_, a, mid, b, unit) => { const [f, name] = PROSE[unit], v = x => say(f(+x.replace(/,/g, ''))); return `${v(a)}${b ? mid + v(b) : ''} ${name}`; })
    .replace(/, (km\/h|m\/s|m)$/, (_, u) => ', ' + PROSE[u][1]);   // the name of a chart axis
}

// Live values. k is one US unit in metric, and steps are the slider steps that suit it.
const unit = (k, name, metric, { d = 0, md = 0, steps = [1, 2, 5, 10, 20, 50, 100, 200, 500], round = 1 } = {}) => Object.assign(v => us ? `${num(near(v / k, round), d)} ${name}` : `${num(v, md)} ${metric}`, { k, steps });
export const U = {
  get us() { return us; }, text, pick: (metric, usa) => us ? usa : metric,
  kmh: unit(MPH, 'mph', 'km/h'), m: unit(FT, 'ft', 'm'), ms: unit(FPM, 'ft/min', 'm/s', { md: 1, round: 10 }), kg: unit(LB, 'lb', 'kg'),
  flare: unit(FT, 'ft', 'm', { d: 1, md: 1, steps: [0.5], round: 0.5 }), km: unit(MPH, 'miles', 'km', { d: 1, md: 1, steps: [0.5, 1, 2, 5, 10], round: 0.1 }),
  rate: unit(FPM, 'ft/min', 'm/s', { round: 10 }), fine: unit(FPM, 'ft/min', 'm/s', { md: 2, round: 10 }), far: unit(MPH, 'miles', 'km'),
  c: v => us ? `${num(v * 1.8 + 32)} °F` : `${num(v)} °C`,
  // A slider that moves in whole US units. Its value stays metric.
  grid(f, min, max, step, value) {
    if (!us || !f?.k) return { min, max, step, value };
    const s = (f.steps.find(x => x >= step / f.k * 0.8) || f.steps.at(-1)) * f.k, lo = Math.round(min / s) * s, hi = Math.round(max / s) * s;
    return { min: lo, max: hi, step: s, value: lo + Math.round((Math.min(hi, Math.max(lo, value)) - lo) / s) * s };
  },
  html: () => `<div class="units" role="group" aria-label="Units"><button data-units="us" aria-pressed="${us}">US units</button><button data-units="metric" aria-pressed="${!us}">Metric</button></div>`,
  set(v) {
    if (v === us) return; us = v; try { localStorage.setItem(KEY, JSON.stringify(us ? 'us' : 'metric')); } catch { /* storage is optional */ }
    document.querySelectorAll('[data-units]').forEach(b => b.setAttribute('aria-pressed', (b.dataset.units === 'us') === us)); dispatchEvent(new Event('units'));
  },
};
globalThis.Units = U;
if (typeof document !== 'undefined') document.addEventListener('click', e => { const b = e.target.closest?.('[data-units]'); if (!b) return; const id = b.closest('[id]')?.id; U.set(b.dataset.units === 'us'); if (!b.isConnected) document.querySelector(`#${id} [data-units=${b.dataset.units}]`)?.focus({ preventScroll: true }); });
