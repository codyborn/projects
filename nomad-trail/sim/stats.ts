// Balance instrumentation: `npx tsx sim/stats.ts [N] [style,style,...]`
// Styles: random, heavy, smart, plus "-nowork" variants (e.g. smart-nowork) that never open the laptop and "-needonly"
// (works only when the balance is under $2,500). Ends with TARGET lines for the v1.6 economy.
// Reports per policy: outcome, stat levels over the run, work done, money trajectory, the route menu (legs offered,
// by transport, fares by distance band) and long-haul leaps offered / affordable / taken.
import type { RunState } from '../src/core/types';
import { Sim } from '../src/core/sim/engine';
import { playRun, type PackStyle, type SimHook } from './policy';

const N = Number(process.argv[2] ?? 200);
const STYLES = (process.argv[3] ?? 'random,heavy,smart,smart-needonly,random-nowork,smart-nowork').split(',');
const km = (a: { lat: number; lon: number }, b: { lat: number; lon: number }) => { const r = Math.PI / 180; return 6371 * Math.acos(Math.min(1, Math.sin(a.lat * r) * Math.sin(b.lat * r) + Math.cos(a.lat * r) * Math.cos(b.lat * r) * Math.cos((a.lon - b.lon) * r))); };
const BANDS = [[0, 1000], [1000, 3000], [3000, 5000], [5000, 8000], [8000, 12000], [12000, 99999]] as const;
const band = (d: number) => BANDS.findIndex(([lo, hi]) => d >= lo && d < hi);
const mean = (a: number[]) => (a.length ? a.reduce((x, y) => x + y, 0) / a.length : NaN);
const median = (a: number[]) => { if (!a.length) return NaN; const b = [...a].sort((x, y) => x - y); const m = b.length >> 1; return b.length % 2 ? b[m] : (b[m - 1] + b[m]) / 2; };
const f0 = (n: number) => (Number.isFinite(n) ? n.toFixed(0) : '-'), f1 = (n: number) => (Number.isFinite(n) ? n.toFixed(1) : '-'), pct = (n: number) => (Number.isFinite(n) ? (100 * n).toFixed(0) + '%' : '-');

interface RunStats { ending: string; day: number; statDays: { h: number; e: number; m: number }[]; workTaps: number; workDays: number; weekdays: number; money: number[]; minMoney: number; endMoney: number; earned: number; fares: number; legs: number;
  menus: { n: number; nonHome: number; byT: Record<string, number>; leapsShown: number; leapsIfRich: number; first: boolean }[]; offers: { t: string; km: number; fare: number; leap: boolean }[]; leapsTaken: number; leapFares: number[]; pickedFares: number[]; slowLegs: number; unaffordable: number[] }

function one(seed: number, style: PackStyle, noWork: boolean, needOnly: boolean): RunStats {
  const st: RunStats = { ending: '', day: 0, statDays: [], workTaps: 0, workDays: 0, weekdays: 0, money: [], minMoney: Sim.START_MONEY, endMoney: 0, earned: 0, fares: 0, legs: 0, menus: [], offers: [], leapsTaken: 0, leapFares: [], pickedFares: [], slowLegs: 0, unaffordable: [] };
  const hook: SimHook = {
    onRoute(s, legs, pick) {
      const here = Sim.CITY[s.cityId]; const byT: Record<string, number> = {}; let leaps = 0;
      for (const l of legs) { const lh = !!(l as any).longHaul; const t = lh ? 'LEAP' : l.transport; byT[t] = (byT[t] ?? 0) + 1; if (lh) leaps++; if (!l.home) st.offers.push({ t: l.transport, km: km(here, l.city), fare: Sim.fareFor(here, l), leap: lh }); }
      const rich = Sim.availableLegs({ ...s, money: 1e9 } as RunState).filter(l => (l as any).longHaul).length;
      st.menus.push({ n: legs.length, nonHome: legs.filter(l => !l.home).length, byT, leapsShown: leaps, leapsIfRich: rich, first: Sim.directionUndecided(s) });
      st.unaffordable.push(legs.filter(l => !Sim.canAfford(s, l)).length);
      const p = legs.find(l => l.to === pick.to && l.transport === (pick as any).transport) ?? legs.find(l => l.to === pick.to)!; if (p.transport !== 'flight' && p.days > 1) st.slowLegs++; const fare = Sim.fareFor(here, p); st.pickedFares.push(fare); st.fares += fare; st.legs++;
      if ((p as any).longHaul) { st.leapsTaken++; st.leapFares.push(fare); }
    },
    onStep(prev, s, what) {
      const last = st.statDays.length ? st.statDays.length : 0; void last;
      for (let d = prev.day + 1; d <= Math.min(s.day, 365); d++) { st.statDays.push({ h: s.health, e: s.energy, m: s.mood }); if (!Sim.isWeekend(d)) st.weekdays++; }
      st.minMoney = Math.min(st.minMoney, s.money);
      if (what === 'Work') { st.workTaps++; const days = s.workStreak - prev.workStreak; st.workDays += days; st.earned += s.money - prev.money + days * (Sim.CITY[s.cityId].costPerDay ?? 100); }
    },
  };
  const o = playRun(seed, style, { hook, noWork, needOnly });
  st.ending = o.ending; st.day = o.day; st.endMoney = o.state.money; st.minMoney = Math.min(st.minMoney, o.state.money);
  return st;
}

const SUM: Record<string, { win: number; fail: number; brokeShare: number; h: number; e: number; m: number; workShare: number; workTaps: number; menuMean: number; menuLe2: number; slowLegs: number }> = {};
for (const name of STYLES) {
  const [style, nw] = name.split('-'); const noWork = nw === 'nowork', needOnly = nw === 'needonly';
  const n = style === 'random' ? N : Math.round(N / 2);
  const runs = Array.from({ length: n }, (_, i) => one(1000 + i * 7919, style as PackStyle, noWork, needOnly));
  const wins = runs.filter(r => r.ending === 'win').length; const causes: Record<string, number> = {}; runs.forEach(r => (causes[r.ending] = (causes[r.ending] ?? 0) + 1));
  console.log(`\n==== ${name}: ${n} runs  win ${wins} (${pct(wins / n)})  causes ${JSON.stringify(causes)}  mean end day ${f0(mean(runs.map(r => r.day)))}`);
  // stats over the run (each day sampled at the end of the step that covered it)
  for (const k of ['h', 'e', 'm'] as const) {
    const lbl = { h: 'health', e: 'energy', m: 'mood' }[k];
    const runMean = runs.map(r => mean(r.statDays.map(d => d[k]))), runMed = runs.map(r => median(r.statDays.map(d => d[k]))), hi = runs.map(r => r.statDays.filter(d => d[k] >= 80).length / Math.max(1, r.statDays.length)), lo = runs.map(r => r.statDays.filter(d => d[k] < 40).length / Math.max(1, r.statDays.length));
    console.log(`  ${lbl.padEnd(6)} run-mean avg ${f1(mean(runMean))} (median of run-means ${f1(median(runMean))})  run-median avg ${f1(mean(runMed))}  days>=80 ${pct(mean(hi))}  days<40 ${pct(mean(lo))}`);
  }
  // pooled by phase of year, winners only
  const W = runs.filter(r => r.ending === 'win');
  if (W.length) { const seg = (a: number, b: number, k: 'h' | 'e' | 'm') => mean(W.flatMap(r => r.statDays.slice(a, b).map(d => d[k]))); console.log(`  winners, mean by day range  h/e/m  d1-50 ${f0(seg(0, 50, 'h'))}/${f0(seg(0, 50, 'e'))}/${f0(seg(0, 50, 'm'))}  d51-100 ${f0(seg(50, 100, 'h'))}/${f0(seg(50, 100, 'e'))}/${f0(seg(50, 100, 'm'))}  d101-150 ${f0(seg(100, 150, 'h'))}/${f0(seg(100, 150, 'e'))}/${f0(seg(100, 150, 'm'))}  d151+ ${f0(seg(150, 365, 'h'))}/${f0(seg(150, 365, 'e'))}/${f0(seg(150, 365, 'm'))}`); }
  // work
  const wt = runs.map(r => r.workTaps), wd = runs.map(r => r.workDays);
  console.log(`  work: taps (weeks) mean ${f1(mean(wt))} median ${f0(median(wt))} min ${Math.min(...wt)} max ${Math.max(...wt)}; days worked mean ${f1(mean(wd))}; share of weekdays worked ${pct(mean(runs.map(r => r.workDays / Math.max(1, r.weekdays))))}; earned (pay only) mean $${f0(mean(runs.map(r => r.earned)))}`);
  // money
  const mn = runs.map(r => r.minMoney), en = runs.map(r => r.endMoney);
  console.log(`  money: start $${Sim.START_MONEY}  min mean $${f0(mean(mn))} median $${f0(median(mn))} (runs dipping <0: ${pct(mn.filter(x => x < 0).length / n)}, <1000: ${pct(mn.filter(x => x < 1000).length / n)})  end mean $${f0(mean(en))} median $${f0(median(en))} (winners end mean $${f0(mean(W.map(r => r.endMoney)))})`);
  console.log(`  fares: legs/run ${f1(mean(runs.map(r => r.legs)))}  fares paid/run $${f0(mean(runs.map(r => r.fares)))}  mean fare picked $${f0(mean(runs.flatMap(r => r.pickedFares)))}`);
  // route menus
  const menus = runs.flatMap(r => r.menus); const ns = menus.map(m => m.nonHome);
  const hist: Record<number, number> = {}; ns.forEach(x => (hist[x] = (hist[x] ?? 0) + 1));
  console.log(`  route menus: ${menus.length} (${f1(menus.length / n)}/run)  non-home options min ${Math.min(...ns)} mean ${f1(mean(ns))} median ${median(ns)} max ${Math.max(...ns)}  histogram ${Object.entries(hist).map(([k, v]) => `${k}:${pct(v / menus.length)}`).join(' ')}`);
  { const m2 = menus.filter(m => !m.first); const n2 = m2.map(m => m.nonHome); const h2: Record<number, number> = {}; n2.forEach(x => (h2[x] = (h2[x] ?? 0) + 1));
    const nl = m2.map(m => m.nonHome - m.leapsShown);
    console.log(`  after the first pick (direction set): non-home min ${Math.min(...n2)} mean ${f1(mean(n2))} median ${median(n2)} max ${Math.max(...n2)}  histogram ${Object.entries(h2).map(([k, v]) => `${k}:${pct(v / m2.length)}`).join(' ')}  | excluding leaps: mean ${f1(mean(nl))} median ${median(nl)}, menus with <=2 non-leap options ${pct(nl.filter(x => x <= 2).length / m2.length)}`); }
  const tr: Record<string, number> = {}; menus.forEach(m => Object.entries(m.byT).forEach(([k, v]) => (tr[k] = (tr[k] ?? 0) + v)));
  console.log(`  options per menu by transport: ${Object.entries(tr).map(([k, v]) => `${k} ${(v / menus.length).toFixed(2)}`).join('  ')}`);
  console.log(`  leaps: shown in ${pct(menus.filter(m => m.leapsShown).length / menus.length)} of menus (mean ${(mean(menus.map(m => m.leapsShown))).toFixed(2)}); exist-if-rich in ${pct(menus.filter(m => m.leapsIfRich).length / menus.length)} (mean ${(mean(menus.map(m => m.leapsIfRich))).toFixed(2)}); taken ${runs.reduce((a, r) => a + r.leapsTaken, 0)} times total (${(runs.reduce((a, r) => a + r.leapsTaken, 0) / n).toFixed(2)}/run), fares taken ${runs.flatMap(r => r.leapFares).length ? `$${Math.min(...runs.flatMap(r => r.leapFares))}-$${Math.max(...runs.flatMap(r => r.leapFares))}` : '-'}`);
  console.log(`  slow multi-day legs taken/run ${f1(mean(runs.map(r => r.slowLegs)))}; unaffordable cards per menu ${f1(mean(runs.flatMap(r => r.unaffordable)))}`);
  { const m2 = menus.filter(m => !m.first); const nl = m2.map(m => m.nonHome - m.leapsShown); const sm = (k: 'h' | 'e' | 'm') => mean(runs.map(r => mean(r.statDays.map(d => d[k]))));
    SUM[name] = { win: wins / n, fail: 1 - wins / n, brokeShare: (causes.broke ?? 0) / Math.max(1, n - wins), h: sm('h'), e: sm('e'), m: sm('m'), workShare: mean(runs.map(r => r.workDays / Math.max(1, r.weekdays))), workTaps: mean(wt),
      menuMean: mean(m2.map(m => m.nonHome)), menuLe2: nl.filter(x => x <= 2).length / Math.max(1, m2.length), slowLegs: mean(runs.map(r => r.slowLegs)) }; }
  const offers = runs.flatMap(r => r.offers);
  for (const lh of [false, true]) for (const t of lh ? ['flight'] : ['flight', 'train', 'car', 'bus']) {
    const row = BANDS.map(([lo, hi], i) => { const a = offers.filter(o => o.leap === lh && o.t === t && band(o.km) === i).map(o => o.fare); return a.length ? `${lo / 1000}-${hi > 20000 ? '+' : hi / 1000}k: n${a.length} $${Math.min(...a)}/${f0(mean(a))}/${Math.max(...a)}` : ''; }).filter(Boolean);
    if (row.length) console.log(`  fares offered ${lh ? 'LEAP' : t.padEnd(6)} (min/mean/max)  ${row.join('  ')}`);
  }
}

// v1.6 targets: "a little bit" harder. First-timers mostly fail, a sensible player who works regularly still wins.
const T = (label: string, v: number | undefined, ok: (v: number) => boolean, show: (v: number) => string = v => pct(v)) => { if (v === undefined || !Number.isFinite(v)) return; console.log(`TARGET: ${label} -> ${show(v)} ${ok(v) ? 'OK' : 'OFF'}`); };
console.log('');
T('random-pack fail 70-85%', SUM.random?.fail, v => v >= 0.70 && v <= 0.85);
T('heavy-pack fail 65-80%', SUM.heavy?.fail, v => v >= 0.65 && v <= 0.80);
T('smart win >= 90%', SUM.smart?.win, v => v >= 0.90);
T('smart-nowork win <= 10%', SUM['smart-nowork']?.win, v => v <= 0.10);
T('random-nowork win <= 10%', SUM['random-nowork']?.win, v => v <= 0.10);
T('broke share of random failures 15-30%', SUM.random?.brokeShare, v => v >= 0.15 && v <= 0.30);
T('smart mean energy 60-75', SUM.smart?.e, v => v >= 60 && v <= 75, f1);
T('smart mean mood 55-75', SUM.smart?.m, v => v >= 55 && v <= 75, f1);
T('smart mean health <= 90', SUM.smart?.h, v => v <= 90, f1);
T('smart works 35-55% of weekdays', SUM.smart?.workShare, v => v >= 0.35 && v <= 0.55);
T('needonly >= 14 work-weeks', SUM['smart-needonly']?.workTaps, v => v >= 14, f1);
T('smart menu after the first pick: mean >= 7 options', SUM.smart?.menuMean, v => v >= 7, f1);
T('smart menus with <= 2 non-leap options <= 10%', SUM.smart?.menuLe2, v => v <= 0.10);
T('smart takes >= 1 multi-day slow leg per run', SUM.smart?.slowLegs, v => v >= 1, f1);
