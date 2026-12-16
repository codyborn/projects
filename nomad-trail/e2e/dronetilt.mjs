// Drone flight on a touch phone: hold to climb hard, let go and dive at full speed, and the drone must stay on a real
// texture every frame (never Phaser's __MISSING placeholder). Repro for "steepest descent, let go, broken image".
import puppeteer from 'puppeteer-core';
const CHROME = (process.env.CHROME || '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome');
const base = process.argv[2] || 'http://localhost:4173/trail/';
const b = await puppeteer.launch({ executablePath: CHROME, headless: 'new', args: ['--no-sandbox', '--autoplay-policy=no-user-gesture-required'] });
const pg = await b.newPage(); await pg.setViewport({ width: 360, height: 640, deviceScaleFactor: 1, isMobile: true, hasTouch: true });
const errs = []; pg.on('pageerror', e => errs.push('pageerror: ' + e.message)); pg.on('console', m => { if (m.type() === 'error' || /texture|frame/i.test(m.text())) errs.push(m.type() + ': ' + m.text()); });
const sleep = ms => new Promise(r => setTimeout(r, ms));
await pg.goto(base, { waitUntil: 'networkidle0' }); await pg.waitForFunction(() => window.__nomad?.ready);
await pg.evaluate(async () => { const n = window.__nomad; const city = n.review.cities.find(c => c.id === 'miami');
  n.minigame('Drone', { city, cityName: city.name, seed: 3, level: 1 }); await new Promise(r => setTimeout(r, 700));
  const sc = n.game.scene.getScene('Drone'); sc.frame.ready(); await new Promise(r => setTimeout(r, 300));
  sc.hearts = 999; sc.spawnT = 999; sc.puT = 999;   // no hazards: only the drone's own art is under test
  window.__tilt = { keys: new Set(), bad: [], maxVy: -1e9, minVy: 1e9 };
  sc.events.on('postupdate', () => { const k = sc.drone.texture.key; window.__tilt.keys.add(k); window.__tilt.maxVy = Math.max(window.__tilt.maxVy, sc.vy); window.__tilt.minVy = Math.min(window.__tilt.minVy, sc.vy);
    if (k === '__MISSING' || !sc.textures.exists(k)) window.__tilt.bad.push({ k, vy: Math.round(sc.vy) }); });
});
const box = await pg.evaluate(() => { const r = document.querySelector('canvas').getBoundingClientRect(); return { x: r.x, y: r.y, w: r.width, h: r.height }; });
const tx = box.x + box.w * 0.4, ty = box.y + box.h * 0.5;
for (let rep = 0; rep < 3; rep++) {
  // drag the drone up hard (hold), then let go and let it fall at full speed to the ground
  await pg.touchscreen.touchStart(tx, ty); await sleep(700); await pg.touchscreen.touchEnd(); await sleep(1300);
  await pg.evaluate(() => { const sc = window.__nomad.game.scene.getScene('Drone'); sc.y = Math.min(sc.y, 120); });   // keep room to dive
}
const r = await pg.evaluate(() => ({ keys: [...window.__tilt.keys].sort(), bad: window.__tilt.bad.slice(0, 5), nBad: window.__tilt.bad.length, maxVy: Math.round(window.__tilt.maxVy), minVy: Math.round(window.__tilt.minVy) }));
await pg.screenshot({ path: process.env.SHOT || '/dev/null' }).catch(() => {});
console.log(JSON.stringify(r)); if (errs.length) console.log('console:', errs.slice(0, 5).join(' | '));
const ok = r.nBad === 0 && r.maxVy >= 160 && r.minVy <= -160;
console.log(ok ? 'ok    drone never shows a missing texture through a full climb and dive' : 'FAIL  drone hit a missing texture (or never reached full climb/dive speed)');
await b.close(); process.exit(ok ? 0 : 1);
