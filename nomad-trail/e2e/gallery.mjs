// Screenshot gallery of every screen at 360x640 @2x, for a before/after art review.
// Usage: npx vite preview --port 4173 & node e2e/gallery.mjs [outDir] [only-prefix]
import puppeteer from 'puppeteer-core'; import fs from 'node:fs';
const OUT = process.argv[2] || 'e2e/gallery'; const ONLY = process.argv[3] || '';
const CHROME = process.env.CHROME || '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome';
fs.mkdirSync(OUT, { recursive: true });
const b = await puppeteer.launch({ executablePath: CHROME, headless: 'new', args: ['--no-sandbox', '--autoplay-policy=no-user-gesture-required'] });
const pg = await b.newPage(); await pg.setViewport({ width: 360, height: 640, deviceScaleFactor: 2, isMobile: true, hasTouch: true });
const errs = []; pg.on('pageerror', e => errs.push(e.message));
const sleep = ms => new Promise(r => setTimeout(r, ms));
const shot = async (n) => { if (ONLY && !n.startsWith(ONLY)) return; await pg.screenshot({ path: `${OUT}/${n}.png` }); };
const ev = (f, ...a) => pg.evaluate(f, ...a);
await pg.goto(process.env.BASE || 'http://localhost:4173/trail/', { waitUntil: 'networkidle0' }); await pg.waitForFunction(() => window.__nomad?.ready); await sleep(1500);
await shot('01-title');
await ev(() => { const sc = window.__nomad.game.scene.getScene('Title'); const b = sc.children.list.find(o => o.type === 'Container' && (o.list || []).some(c => c.text === 'NEW RUN')); b?.emit('pointerup', { downY: 0, upY: 0 }); });
await sleep(800); await shot('02-title-newrun');
await ev(() => window.__nomad.newRun('orangecounty', 'east', 4242)); await sleep(1000); await shot('03-pack-empty');
await ev(() => window.__nomad.autoPack('balanced')); await ev(() => window.__nomad.goto('Pack')); await sleep(1000); await shot('04-pack-full');
await ev(() => window.__nomad.depart()); await sleep(1500); await shot('05-route');
await ev(() => window.__nomad.travelFirst()); await sleep(1400); await shot('06-travel'); await sleep(2400); await shot('07-travel-later');
const settle = async (max = 14) => { for (let i = 0; i < max; i++) { const st = await ev(() => { const n = window.__nomad; const act = n.activeScenes();
  if (act.includes('Event')) { n.dismissEvents(); return 'event'; } if (act.includes('Coffee')) { n.finishMinigame(0); return 'coffee'; }
  if (['Cooking','Workout','CarryOn','Kite','Airport','Laundry','Work','Drone','Scuba','Casino','Otter'].some(k => act.includes(k))) { n.finishMinigame(80); return 'mg'; }
  if (act.includes('Travel')) return 'travel'; const c = n.game.scene.getScene('City'); if (act.includes('City') && c && c.busy) return 'busy'; return 'idle'; });
  if (st === 'idle') return; await sleep(st === 'travel' ? 1200 : 700); } };
await settle(); await sleep(500); await shot('08-city');
// city arrival card and a few cities with long names
for (const city of ['tokyo', 'highlands', 'innsbruck', 'buenosaires', 'casablanca']) {
  await ev(c => { const n = window.__nomad; const s = n.state(); if (!n.review.cities.find(x => x.id === c)) return; s.cityId = c; s.phase = 'city'; s.stayDays = 3; n.game.registry.set('run', s); n.goto('City', { arrived: true }); }, city);
  await sleep(900); await shot(`09-city-${city}`);
}
for (const e of ['museum', 'rain', 'airbnbcancel', 'otter']) {
  await ev(e => { const s = window.__nomad.state(); s.cityId = 'tokyo'; window.__nomad.game.registry.set('run', s); window.__nomad.goto('Event', { eventId: e, onDone: () => {} }); }, e);
  await sleep(2600); await shot(`10-event-${e}`);
}
await ev(() => window.__nomad.goto('Coffee', { cityId: 'tokyo', day: 41 })); await sleep(1500); await shot('11-coffee-a'); await sleep(2000); await shot('11-coffee-b');
await ev(() => window.__nomad.goto('Otter', { onDone: () => {} })); await sleep(1500); await shot('12-otter');
const games = [['Cooking'], ['Workout', { activity: 'bands', city: 'Lisbon', day: 3 }], ['Workout', { activity: 'boulder', city: 'Innsbruck', day: 3 }], ['Workout', { activity: 'ferrata', city: 'Innsbruck', day: 3 }],
  ['Workout', { activity: 'swim', city: 'Antibes', day: 3 }], ['CarryOn'], ['Kite'], ['Airport'], ['Laundry'], ['Casino', { cityName: 'Las Vegas', money: 3000 }], ['Scuba', { city: 'roatan', cityName: 'Roatan' }],
  ['Drone', { city: { id: 'innsbruck', name: 'Innsbruck', climate: 'alpine', hazard: 'rock', altitude: 574 }, cityName: 'Innsbruck', seed: 3, level: 1 }]];
for (const [i, [k, p]] of games.entries()) { await ev(([k, p]) => window.__nomad.minigame(k, p), [k, p]); await sleep(1200); await shot(`13-game-${String(i).padStart(2, '0')}-${k}-a`); await sleep(2200); await shot(`13-game-${String(i).padStart(2, '0')}-${k}-b`); }
await ev(() => { const s = window.__nomad.state(); const p = window.__nomad.review.puzzles[0]; window.__nomad.minigame('Work', { puzzle: p, pay: 2250, day: 10, days: 5 }); }); await sleep(1500); await shot('13-game-work');
await ev(() => { window.__nomad.minigame('Cooking'); }); await sleep(300);
await ev(() => window.__nomad.finishMinigame(85)); await sleep(200);
await ev(() => window.__nomad.minigame('Kite')); await sleep(600); await ev(() => { const sc = window.__nomad.game.scene.getScene('Kite'); sc.frame?.finish?.(85); }); await sleep(1200); await shot('14-result-card');
await ev(() => window.__nomad.goto('Passport', { back: 'Title' })); await sleep(1200); await shot('15-passport');
await ev(() => window.__nomad.goto('Recipes', { back: 'Title' })); await sleep(1200); await shot('16-recipes');
await ev(() => window.__nomad.goto('Credits', { back: 'Title' })); await sleep(1500); await shot('17-credits');
await ev(() => { window.__nomad.newRun('orangecounty', 'east', 4242); window.__nomad.autoPack('balanced'); window.__nomad.forceEnding('hospital'); }); await sleep(2000); await shot('18-end'); await sleep(2500); await shot('18-end-b');
await ev(() => { window.__nomad.newRun('orangecounty', 'east', 4242); window.__nomad.autoPack('balanced'); window.__nomad.forceEnding('win'); }); await sleep(4000); await shot('19-win');
console.log(errs.length ? 'ERRORS:\n' + errs.join('\n') : 'no page errors'); await b.close();
