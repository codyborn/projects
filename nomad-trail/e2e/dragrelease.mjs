// A press that starts somewhere else (dragging the Route list) and lifts over a button or another row must not fire it;
// a plain tap still does. Usage: BASE=... CHROME=... node e2e/dragrelease.mjs
// Usage: BASE=http://localhost:5173/trail/ CHROME=... node e2e/routetap.mjs
import puppeteer from 'puppeteer-core';
const CHROME = process.env.CHROME || '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome';
const base = process.env.BASE || 'http://localhost:4173/trail/';
const sleep = ms => new Promise(r => setTimeout(r, ms));
const b = await puppeteer.launch({ executablePath: CHROME, headless: 'new', args: ['--no-sandbox', '--autoplay-policy=no-user-gesture-required'] });
const pg = await b.newPage(); const [VW, VH, DPR] = (process.env.VIEW || '360x640x2').split('x').map(Number);   // e.g. VIEW=412x915x2.625 (a Pixel)
await pg.setViewport({ width: VW, height: VH, deviceScaleFactor: DPR, isMobile: true, hasTouch: true });
const errs = []; pg.on('pageerror', e => errs.push(e.message));
await pg.goto(base, { waitUntil: 'networkidle0' }); await pg.waitForFunction(() => window.__nomad?.ready); await sleep(800);
const cdp = await pg.target().createCDPSession();
/* game (360x640) to page coords: Scale.FIT letterboxes the canvas inside the viewport */
const map = await pg.evaluate(() => { const r = window.__nomad.game.canvas.getBoundingClientRect(); return { x: r.left, y: r.top, k: r.width / 360 }; });
const P = (x, y) => [map.x + x * map.k, map.y + y * map.k];
const tp = (gx, gy) => { const [x, y] = P(gx, gy); return [{ x, y, id: 1, radiusX: 8, radiusY: 8, force: 1 }]; };
const touch = (type, pts) => cdp.send('Input.dispatchTouchEvent', { type, touchPoints: pts });
const active = () => pg.evaluate(() => window.__nomad.activeScenes().join(','));
/** a finger tap (game coords): down, a few small moves drifting (jx, jy) game px over ~90 ms, then up */
const fingerTap = async (x, y, jx = 0, jy = 0) => {
  await touch('touchStart', tp(x, y)); await sleep(30);
  for (let i = 1; i <= 3; i++) { await touch('touchMove', tp(x + jx * i / 3, y + jy * i / 3)); await sleep(20); }
  await touch('touchEnd', []);
};
/** visible leg rows in page coords: the row centre and its GO plate */
const rows = () => pg.evaluate(() => { const sc = window.__nomad.game.scene.getScene('Route'); const c = sc.sys.isActive() && sc.children.list.find(o => o.type === 'Container' && o.__scroll); if (!c) return [];
  return c.list.filter(o => o.visible).map(p => ({ cx: c.x + p.x + 168, cy: c.y + p.y + p.h / 2, gx: c.x + p.x + 250 + 78 - 29, gy: c.y + p.y + p.h - 17 })); });
const toRoute = async () => { await pg.evaluate(() => { window.__nomad.newRun('orangecounty', 'east', 4242); window.__nomad.autoPack('balanced'); }); await sleep(300);
  await pg.evaluate(() => window.__nomad.depart()); await sleep(900); };
/** a Button's centre (game coords) by its label, in the given scene */
const btnAt = (key, text) => pg.evaluate((key, text) => { const sc = window.__nomad.game.scene.getScene(key); const b = sc.children.list.find(o => o.visible && (o.label?.text === text || o.list?.some?.(x => x.text === text))); return b ? { x: b.x, y: b.y } : null; }, key, text);
const waitFor = async (key) => { for (let i = 0; i < 40 && !(await active()).startsWith(key); i++) { await pg.evaluate(() => window.__nomad.dismissEvents()); await sleep(250); } await sleep(700); return active(); };
const fingerBtn = async (key, text, jx = 2, jy = 3) => { const p = await btnAt(key, text); if (!p) return false; await fingerTap(p.x, p.y, jx, jy); return true; };
const heading = () => pg.evaluate(() => window.__nomad.game.scene.getScene('Route').children.list.find(o => o.y === 306 && o.x === 12)?.text);
const drag = async (x0, y0, x1, y1) => { await touch('touchStart', tp(x0, y0)); await sleep(30);
  for (let i = 1; i <= 8; i++) { await touch('touchMove', tp(x0 + (x1 - x0) * i / 8, y0 + (y1 - y0) * i / 8)); await sleep(25); }
  await sleep(60); await touch('touchEnd', []); await sleep(700); };
await toRoute(); const out = { start: await active() };
const pp = await btnAt('Route', 'PASSPORT'); const r = await rows();
await drag(r[0].cx, r[0].cy, pp.x, pp.y); out.listToPassport = await active();
const r2 = await rows(); await drag(r2[0].cx, r2[0].cy, r2[0].cx, r2[1].cy); out.rowToRow = await active();
await drag(pp.x - 60, pp.y - 120, pp.x, pp.y); out.aboveToPassport = await active();
await fingerTap(pp.x, pp.y, 2, 3); await sleep(800); out.tapPassport = await active();
out.errs = errs; console.log(JSON.stringify(out));
const ok = out.listToPassport.startsWith('Route') && out.rowToRow.startsWith('Route') && out.aboveToPassport.startsWith('Route') && out.tapPassport.startsWith('Passport') && !errs.length;
await b.close(); process.exit(ok ? 0 : 1);
