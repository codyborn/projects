// Route globe finger-drag: drags the globe to four faces (Americas, Europe/Africa, Asia, Australia), screenshots each at 2x,
// and checks a tap on the globe and a leg-row tap still work. Usage: BASE=... node e2e/globespin.mjs <outdir>
import puppeteer from 'puppeteer-core';
const CHROME = process.env.CHROME || '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome';
const OUT = process.argv[2] || 'e2e/shots'; const base = process.env.BASE || 'http://localhost:4173/trail/';
const sleep = ms => new Promise(r => setTimeout(r, ms));
const b = await puppeteer.launch({ executablePath: CHROME, headless: 'new', args: ['--no-sandbox'] });
const pg = await b.newPage(); await pg.setViewport({ width: 360, height: 640, deviceScaleFactor: 2, isMobile: true, hasTouch: true });
const errs = []; pg.on('pageerror', e => errs.push(e.message));
await pg.goto(base, { waitUntil: 'networkidle0' }); await pg.waitForFunction(() => window.__nomad?.ready); await sleep(800);
await pg.evaluate(() => { window.__nomad.newRun('orangecounty', 'east', 4242); window.__nomad.autoPack('balanced'); window.__nomad.goto('Route'); }); await sleep(900);
const hintOn = () => pg.evaluate(() => window.__nomad.game.scene.getScene('Route').children.list.some(o => o.text === 'drag to spin' && o.visible));
const hintFirst = await hintOn();
const CX = 180, CY = 200, DEG = 180 / Math.PI / 72;
let rot = 117.86;   // starts centered on Orange County
const dragBy = async (dx, dy = 0) => {   // hold still before lifting so no fling
  const steps = Math.max(4, Math.ceil(Math.abs(dx) / 8)); const x0 = CX - dx / 2, y0 = CY - dy / 2;
  await pg.touchscreen.touchStart(x0, y0); for (let i = 1; i <= steps; i++) { await pg.touchscreen.touchMove(x0 + dx * i / steps, y0 + dy * i / steps); await sleep(16); }
  await sleep(150); await pg.touchscreen.touchEnd(); await sleep(500);
};
const faceLon = async (lon) => { let d = (((-lon - rot) % 360) + 540) % 360 - 180; while (Math.abs(d) > 0.5) { const step = Math.max(-120, Math.min(120, d / DEG)); await dragBy(step); rot += step * DEG; d -= step * DEG; } };
for (const [name, lon] of [['americas', -80], ['europe_africa', 15], ['asia', 95], ['australia', 140]]) {
  await faceLon(lon); await sleep(700); await pg.screenshot({ path: `${OUT}/route_globe_${name}.png`, clip: { x: 90, y: 110, width: 180, height: 180 } });
}
await pg.screenshot({ path: `${OUT}/route_full_after_drag.png` });
// vertical tilt drag, shot mid-drag
await pg.touchscreen.touchStart(CX, CY - 30); for (let i = 1; i <= 6; i++) { await pg.touchscreen.touchMove(CX, CY - 30 + i * 10); await sleep(16); }
await sleep(100); await pg.screenshot({ path: `${OUT}/route_globe_tilted.png`, clip: { x: 90, y: 110, width: 180, height: 180 } }); await pg.touchscreen.touchEnd(); await sleep(900);
// a fling (release while moving) keeps spinning
await pg.touchscreen.touchStart(CX - 40, CY); for (let i = 1; i <= 5; i++) { await pg.touchscreen.touchMove(CX - 40 + i * 16, CY); await sleep(16); } await pg.touchscreen.touchEnd();
// two fingers: finger 1 drags the globe 20 px (about 16 deg), finger 2 lands on the leg list and slides up 20 px (not a row tap); only finger 1 may steer
const cdp = await pg.target().createCDPSession(); const tp = (id, x, y) => ({ x, y, id, radiusX: 1, radiusY: 1, force: 1 });
const touch = (type, pts) => cdp.send('Input.dispatchTouchEvent', { type, touchPoints: pts });
const view = () => pg.evaluate(() => window.__nomad.game.scene.getScene('Route').__globe.rotation);
await sleep(2500); const r0 = await view();
await touch('touchStart', [tp(1, CX - 10, CY)]); for (let i = 1; i <= 4; i++) { await touch('touchMove', [tp(1, CX - 10 + i * 5, CY)]); await sleep(16); }
const r1 = await view();
await touch('touchStart', [tp(1, CX + 10, CY), tp(2, 300, 500)]); await sleep(16);
for (let i = 1; i <= 4; i++) { await touch('touchMove', [tp(1, CX + 10, CY), tp(2, 300, 500 - i * 5)]); await sleep(16); }
const r2 = await view();
await touch('touchMove', [tp(1, CX + 10, CY)]); await sleep(16);   // finger 2 lifts (CDP releases points left out of the list); the drag must go on
await touch('touchMove', [tp(1, CX + 15, CY)]); await sleep(16); const r3 = await view();
await sleep(150); await touch('touchEnd', []); await sleep(1500); const r4 = await view();
const twoFinger = { drag1: +(r1 - r0).toFixed(1), finger2Moves: +(r2 - r1).toFixed(1), afterFinger2Up: +(r3 - r2).toFixed(1), coast: +(r4 - r3).toFixed(1) };
const twoOk = Math.abs(twoFinger.drag1 - 20 * DEG) < 1.5 && Math.abs(twoFinger.finger2Moves) < 0.1 && Math.abs(twoFinger.afterFinger2Up - 5 * DEG) < 1 && Math.abs(twoFinger.coast) < 1;
const scene = () => pg.evaluate(() => window.__nomad.game.scene.getScenes(true).map(s => s.scene.key).join(','));
// tap on the globe: nothing breaks, still on Route, glides home
await sleep(300); await pg.touchscreen.tap(CX, CY); await sleep(1500);
await pg.screenshot({ path: `${OUT}/route_globe_after_tap.png`, clip: { x: 90, y: 110, width: 180, height: 180 } });
const afterTap = await scene();
// a leg row tap still travels
const row = await pg.evaluate(() => { const sc = window.__nomad.game.scene.getScene('Route'); const c = sc.children.list.find(o => o.type === 'Container' && o.__scroll); const p = c.list.find(o => o.visible && o.input); return p ? { x: c.x + p.x + 120, y: c.y + p.y + 20 } : null; });
await pg.touchscreen.tap(row.x, row.y); await sleep(1200); const afterRow = await scene();
// the "drag to spin" hint stays gone on later Route visits once the globe has been spun
await pg.evaluate(() => window.__nomad.goto('Route')); await sleep(900);
const hintAgain = await hintOn();
console.log(JSON.stringify({ afterTap, afterRow, twoFinger, twoOk, hintFirst, hintAgain, errs }));
await b.close(); process.exit(errs.length || !twoOk || !hintFirst || hintAgain || !afterTap.includes('Route') || afterRow.includes('Route') ? 1 : 0);
