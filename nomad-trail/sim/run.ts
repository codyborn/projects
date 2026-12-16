import { playRun, type PackStyle } from './policy';
const N = Number(process.argv[2] ?? 200);
function batch(style: PackStyle, n = N) {
  const outs = Array.from({ length: n }, (_, i) => playRun(1000 + i * 7919, style));
  const wins = outs.filter(o => o.ending === 'win').length;
  const causes: Record<string, number> = {}; const hist = new Array(8).fill(0); const evs: Record<string, number> = {};
  for (const o of outs) { causes[o.ending] = (causes[o.ending] ?? 0) + 1; if (o.ending !== 'win') hist[Math.min(7, Math.floor(o.day / 50))]++; for (const [k, v] of Object.entries(o.events)) evs[k] = (evs[k] ?? 0) + v; }
  const mean = outs.reduce((a, o) => a + o.day, 0) / n; const conts = outs.reduce((a, o) => a + o.continents, 0) / n; const five = outs.filter(o => o.continents === 5).length; const money = outs.reduce((a, o) => a + o.money, 0) / n;
  console.log(`\n== ${style} pack, ${n} runs ==`);
  console.log(`win ${wins} (${Math.round(100 * wins / n)}%)  fail ${n - wins} (${Math.round(100 * (n - wins) / n)}%)  mean end day ${mean.toFixed(0)}  mean cities ${(outs.reduce((a, o) => a + o.cities, 0) / n).toFixed(1)}  mean continents ${conts.toFixed(1)}  all five: ${five}`);
  console.log('causes', causes, ` mean end money $${money.toFixed(0)}`);
  console.log('failure day histogram (50-day bins):', hist.map((v, i) => `${i * 50}-${i * 50 + 49}:${v}`).join('  '));
  const top = Object.entries(evs).sort((a, b) => b[1] - a[1]).slice(0, 14).map(([k, v]) => `${k}:${(v / n).toFixed(2)}`).join('  ');
  console.log('events per run:', top);
  return { fail: (n - wins) / n, hist, mid: (hist[4] + hist[5]) / Math.max(1, n - wins), brokeShare: (causes.broke ?? 0) / Math.max(1, n - wins) };
}
const r = batch('random'); const h = batch('heavy', Math.round(N / 2)); const s = batch('smart', Math.round(N / 2));
/* v1.6 targets ("a little bit" harder): first-timers mostly fail, the bank is a real but minor killer, a player who works still wins.
   The full list (stats settle mid-range, work share, menu size, no-work bots) is in sim/stats.ts. */
const ok = (b: boolean) => (b ? 'OK' : 'OFF');
console.log(`\nTARGET: random-pack failure 70-85% -> ${(r.fail * 100).toFixed(0)}% ${ok(r.fail >= 0.70 && r.fail <= 0.85)}`);
console.log(`TARGET: heavy-pack failure 65-80% -> ${(h.fail * 100).toFixed(0)}% ${ok(h.fail >= 0.65 && h.fail <= 0.80)}`);
console.log(`TARGET: smart win >= 90% -> ${((1 - s.fail) * 100).toFixed(0)}% ${ok(1 - s.fail >= 0.9)}`);
console.log(`TARGET: broke share of random failures 15-30% -> ${(r.brokeShare * 100).toFixed(0)}% ${ok(r.brokeShare >= 0.15 && r.brokeShare <= 0.30)}`);
console.log(`(share of random failures in days 200-299: ${(r.mid * 100).toFixed(0)}%)`);
