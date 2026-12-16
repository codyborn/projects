// Route leg-row taps on a touchscreen: a finger tap wobbles a few px between touchstart and touchend, and the row (or its
// GO plate) must still start travel. Covers the first Route visit after packing, the visit via City > MOVE ON after a
// travel leg, MOVE ON after a look at City > MAP (the preview Route used to stick: Phaser re-uses a scene's last start
// data when start() gets none, so the next Route came up as a preview whose rows ignore taps), MAP > PASSPORT > X staying
// a preview, finger taps with 0-10 px jitter, a mouse click, and checks the list still scrolls.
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
/** from Route, travel the first leg, ride it out to the City and press MOVE ON (finger taps on the buttons).
 *  detour 'map': look at MAP and come BACK first; 'passport': MAP > PASSPORT > X > BACK first. */
const viaMoveOn = async (detour = '') => {
  await pg.evaluate(() => window.__nomad.travelFirst());
  for (let i = 0; i < 60 && !(await active()).startsWith('City'); i++) { await pg.evaluate(() => window.__nomad.dismissEvents()); await sleep(250); }
  await sleep(1200);   // arrival card
  if (await fingerBtn('City', 'SETTLE IN')) await sleep(400);
  if (detour) {
    if (!(await fingerBtn('City', 'MAP'))) await pg.evaluate(() => window.__nomad.act('map'));   /* a PLAY / CASINO side button takes MAP's slot when the bag has a Switch or the city a casino */ await waitFor('Route'); results[`${detour}:previewHeading`] = await heading();
    if (detour === 'passport') { await fingerBtn('Route', 'PASSPORT'); await waitFor('Passport'); await fingerBtn('Passport', 'X'); await waitFor('Route'); results[`${detour}:afterPassportHeading`] = await heading(); }
    await fingerBtn('Route', '← BACK'); await waitFor('City'); await sleep(400);
  }
  if (!(await fingerBtn('City', 'MOVE ON', 3, 4))) return 'no MOVE ON';
  await waitFor('Route'); results[`moveon${detour}:heading`] = await heading(); return active();
};
const results = {};
const trial = async (name, how) => { const r = (await rows())[0]; if (!r) { results[name] = 'no rows on ' + await active(); return; } await how(r); await sleep(900); const s = await active(); results[name] = s; return s; };
// first visit, each jitter on the row body and on GO
for (const [jx, jy] of [[0, 0], [3, 4], [6, -8], [-7, 7]]) {
  await toRoute(); await trial(`first:row:${jx},${jy}`, r => fingerTap(r.cx, r.cy, jx, jy));
  await toRoute(); await trial(`first:go:${jx},${jy}`, r => fingerTap(r.gx, r.gy, jx, jy));
}
// after a globe drag (the spinner must not hold on to the finger)
await toRoute(); await touch('touchStart', tp(160, 200)); for (let i = 1; i <= 4; i++) { await touch('touchMove', tp(160 + i * 10, 200)); await sleep(16); } await touch('touchEnd', []); await sleep(300);
await trial('afterSpin:row:4,6', r => fingerTap(r.cx, r.cy, 4, 6));
// via City > MOVE ON
for (const [jx, jy] of [[0, 0], [4, 6], [-6, 8]]) {
  await toRoute(); results[`moveon:arrive:${jx},${jy}`] = await viaMoveOn();
  await trial(`moveon:row:${jx},${jy}`, r => fingerTap(r.cx, r.cy, jx, jy));
}
await toRoute(); await viaMoveOn(); await trial('moveon:go:5,7', r => fingerTap(r.gx, r.gy, 5, 7));
// MOVE ON after a look at the MAP (the user's report), and after MAP > PASSPORT > X
await toRoute(); results['map:arrive:'] = await viaMoveOn('map'); await trial('map:row:4,6', r => fingerTap(r.cx, r.cy, 4, 6));
await toRoute(); results['passport:arrive:'] = await viaMoveOn('passport'); await trial('passport:go:-5,7', r => fingerTap(r.gx, r.gy, -5, 7));
// mouse
await toRoute(); await trial('mouse:row', async r => { await pg.mouse.move(...P(r.cx, r.cy)); await pg.mouse.down(); await pg.mouse.move(...P(r.cx + 2, r.cy + 3)); await pg.mouse.up(); });
// the list still scrolls with a finger drag (when there are more rows than fit) and a drag is not a tap
await toRoute();
const scroll = await (async () => { const n = await pg.evaluate(() => window.__nomad.sim.availableLegs(window.__nomad.state()).length); const r0 = await rows();
  const y0 = r0[r0.length - 1].cy; await touch('touchStart', tp(200, y0)); for (let i = 1; i <= 8; i++) { await touch('touchMove', tp(200, y0 - i * 15)); await sleep(16); } await touch('touchEnd', []); await sleep(500);
  const r1 = await rows(); return { legs: n, shown: r0.length, moved: r0[0].cy !== r1[0].cy || r0.length !== r1.length, still: await active() }; })();
const PREVIEW = 'FROM HERE YOU COULD GO';
const tapsOk = Object.entries(results).every(([k, v]) => k.endsWith('previewHeading') || k.endsWith('afterPassportHeading') ? v === PREVIEW : k.endsWith(':heading') ? v !== PREVIEW
  : k.includes(':arrive:') ? String(v).startsWith('Route') : !String(v).includes('Route'));
const scrollOk = scroll.still.includes('Route') && (scroll.legs <= scroll.shown || scroll.moved);
console.log(JSON.stringify({ results, scroll, tapsOk, scrollOk, errs }, null, 1));
await b.close(); process.exit(errs.length || !tapsOk || !scrollOk ? 1 : 0);
