// Does every line of text fit? Walks each scene's display list and checks every label against
//   (a) the 360x640 screen, left/right AND top/bottom,
//   (b) the box behind it, when that box tagged itself with __rect (Panel, panel(), Button faces, toasts, the HUD, the city
//       plate, the mini-game cards): it must sit inside horizontally AND vertically, and
//   (c) every other label at the same depth (overlap / touching).
// Also visits every mini-game's READY card and result card (Workout per activity), Coffee, Otter, Travel and Share.
// Scenes are visited with the longest content the game can produce (the longest city name, a long dish, etc).
import puppeteer from 'puppeteer-core';
const CHROME = (process.env.CHROME || '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome');
const base = process.argv[2] || 'http://localhost:4173/trail/';
const b = await puppeteer.launch({ executablePath: CHROME, headless: 'new', args: ['--no-sandbox', '--autoplay-policy=no-user-gesture-required'] });
const pg = await b.newPage(); await pg.setViewport({ width: 360, height: 640, deviceScaleFactor: 1, isMobile: true, hasTouch: true });
const errs = []; pg.on('pageerror', e => errs.push('pageerror: ' + e.message));
const sleep = ms => new Promise(r => setTimeout(r, ms));

await pg.goto(base, { waitUntil: 'networkidle0' });
await pg.waitForFunction(() => window.__nomad?.ready);

await pg.evaluate(() => {
  window.__fit = (sceneKeys) => {
    const n = window.__nomad, W = 360, H = 640, out = [];
    const walk = (list, ox, oy, acc, depth, ord0) => {
      list.forEach((o, i) => {
        if (o.visible === false || (o.alpha ?? 1) < 0.05) return;
        const d = o.depth || depth, order = ord0 ?? i;
        if (o.__rect) acc.push({ x: ox + o.x + o.__rect.x, y: oy + o.y + o.__rect.y, w: o.__rect.w, h: o.__rect.h, depth: d, order, nested: ord0 !== undefined });
        if (o.type === 'Container') walk(o.list, ox + o.x, oy + o.y, acc, d, order);
      });
      return acc;
    };
    let ord = 0;
    const texts = (list, ox, oy, acc, nested, idx, pdepth = 0, masked = false) => {
      for (const o of list) {
        if (idx !== undefined) ord = idx;
        if (o.visible === false || (o.alpha ?? 1) < 0.05) continue;   /* a hidden container hides its children: the Pack tray stacks four pages in one place */
        const d = o.depth || pdepth;   /* a label in a container draws at the container's depth (a Button at 902 hosts its label at 902) */
        if (o.type === 'Container') { texts(o.list, ox + o.x, oy + o.y, acc, true, undefined, d, masked || !!o.mask); continue; }
        const t = o.text;
        if (typeof t !== 'string' || !t.trim() || !o.visible || o.alpha < 0.05) continue;
        const sx = o.scaleX ?? 1, sy = o.scaleY ?? 1, w = o.width * sx, h = o.height * sy;
        /* BitmapText reports the line spacing under the last line as height: the visible glyphs end 2px x scale higher */
        const gap = o.type === 'BitmapText' ? 2 * (o.fontSize / (o.font === 'pix7' ? 8 : 6)) * sy : 0;
        const left = ox + o.x - w * (o.originX ?? 0), top = oy + o.y - h * (o.originY ?? 0);
        acc.push({ t, left, top, right: left + w, bottom: top + h - gap, depth: d, nested, masked: masked || !!o.mask, order: ord, small: o.type === 'BitmapText' && o.font === 'pix' && o.fontSize * sy < 12, mono: o.type === 'Text' });
      }
      return acc;
    };
    for (const key of sceneKeys) {
      const sc = n.game.scene.getScene(key);
      if (!sc || !n.game.scene.isVisible(key)) continue;
      const rects = walk(sc.children.list, 0, 0, [], 0);
      /* A modal dims the screen and draws over it, so anything behind an opaque dimmer or panel is out of the running. */
      const all = []; sc.children.list.forEach((o, i) => texts([o], 0, 0, all, false, i));
      /* anything an opaque panel is painted over afterwards is not on screen: a modal dimmer, or the solid band a
         scrolling list disappears behind. Without this the audit reports the list it cannot see. */
      const covers = [];
      /* the solid rects a Graphics paints (fillRect at alpha >= 0.85, bigger than 40x10), read from its command buffer */
      const NARG = { 0: 7, 1: 0, 2: 0, 3: 4, 4: 2, 5: 2, 6: 3, 7: 2, 8: 0, 9: 0, 10: 6, 11: 6, 14: 0, 15: 0, 18: 1, 21: 8, 22: 6 };
      const gRects = (g, ox, oy) => { const cb = g.commandBuffer || [], r = []; let a = 1;
        for (let i = 0; i < cb.length;) { const op = cb[i]; if (!(op in NARG)) return r; if (op === 7) a = cb[i + 2];
          if (op === 3 && a * (g.alpha ?? 1) >= 0.85 && cb[i + 3] > 40 && cb[i + 4] > 10) r.push({ x: ox + g.x + cb[i + 1], y: oy + g.y + cb[i + 2], w: cb[i + 3], h: cb[i + 4] });
          i += 1 + NARG[op]; }
        return r; };
      const coverWalk = (list, ox, oy, i0, pd) => list.forEach((o, i) => { const order = i0 ?? i; if (o.visible === false || (o.alpha ?? 1) < 0.85) return; const d = o.depth || pd;
        if (o.__rect && o.type !== 'Container') covers.push({ order, depth: d, x: ox + o.x + o.__rect.x, y: oy + o.y + o.__rect.y, w: o.__rect.w, h: o.__rect.h });
        if (o.type === 'Container') { if (i0 === undefined && o.__rect) covers.push({ order, depth: d, x: o.x + o.__rect.x, y: o.y + o.__rect.y, w: o.__rect.w, h: o.__rect.h }); coverWalk(o.list, ox + o.x, oy + o.y, order, d); return; }
        if (o.type === 'Graphics') { if (!o.__rect) gRects(o, ox, oy).forEach(r => covers.push({ order, depth: d, ...r })); return; }
        if (o.type !== 'Rectangle') return;
        const w = o.width * (o.scaleX ?? 1), h = o.height * (o.scaleY ?? 1); if (!(w > 40 && h > 10) || (o.fillAlpha ?? 1) < 0.85) return;
        covers.push({ order, depth: d, x: ox + o.x - w * (o.originX ?? 0.5), y: oy + o.y - h * (o.originY ?? 0.5), w, h }); });
      coverWalk(sc.children.list, 0, 0, undefined, 0);
      /* a modal's full-screen dim layer (any alpha >= 0.3): what is under it is background, out of the running */
      const dimmers = []; sc.children.list.forEach((o, i) => { if (o.type !== 'Rectangle' || o.visible === false) return; const w = o.width * (o.scaleX ?? 1), h = o.height * (o.scaleY ?? 1);
        if (w >= W - 2 && h >= H - 2 && (o.alpha ?? 1) * (o.fillAlpha ?? 1) >= 0.3) dimmers.push({ order: i, depth: o.depth || 0 }); });
      /* drawn later = higher depth, or the same depth and later in the list */
      const above = (c, L) => (c.depth ?? 0) > (L.depth ?? 0) || ((c.depth ?? 0) === (L.depth ?? 0) && c.order > L.order);
      const hidden = (L) => covers.some(c => above(c, L) && L.left >= c.x - 1 && L.right <= c.x + c.w + 1 && L.top >= c.y - 1 && L.bottom <= c.y + c.h + 1);
      const dimmed = (L) => dimmers.some(c => above(c, L));
      const live = all.filter(L => !hidden(L) && !dimmed(L));
      /* half under a panel drawn later (a hint line running under the tray, a label under a button) is as bad as spilling */
      for (const L of live) { const c = covers.find(c => above(c, L) && Math.min(L.right, c.x + c.w) - Math.max(L.left, c.x) > 0 && Math.min(L.bottom, c.y + c.h) - Math.max(L.top, c.y) > 0);
        if (c) out.push({ scene: key, text: L.t.slice(0, 44), why: 'under a panel', box: [Math.round(L.left), Math.round(L.top), Math.round(L.right), Math.round(L.bottom)], panel: [Math.round(c.x), Math.round(c.y), Math.round(c.x + c.w), Math.round(c.y + c.h)] }); }
      /* labels on top of each other, at any depth (a heading drawn over its own sub-line is as unreadable as two at one depth).
         The same string twice is a drop shadow, not a clash. */
      for (let i = 0; i < live.length; i++) for (let j = i + 1; j < live.length; j++) {
        const A = live[i], B = live[j]; if (A.t === B.t) continue;
        const rows = Math.min(A.bottom, B.bottom) - Math.max(A.top, B.top);
        const cols = Math.min(A.right, B.right) - Math.max(A.left, B.left);
        /* touching counts: two labels 1 px apart read as one run of text, which is how "dragJan" happened */
        if (rows > 0 && cols > -3) out.push({ scene: key, text: `${A.t.slice(0, 20)} / ${B.t.slice(0, 20)}`, why: cols > 2 ? 'labels overlap' : 'labels touch', box: [Math.round(Math.max(A.left, B.left)), Math.round(Math.min(A.right, B.right))] });
      }
      for (const L of live) {
        /* house rules: bitmap pixel fonts only, never smaller than 'pix7' x1, and wrap instead of cutting a word off with an ellipsis */
        if (L.mono) out.push({ scene: key, text: L.t.slice(0, 44), why: 'browser font', box: [Math.round(L.left), Math.round(L.top)] });
        if (L.small) out.push({ scene: key, text: L.t.slice(0, 44), why: 'below min size', box: [Math.round(L.left), Math.round(L.top)] });
        if (/\p{L}\u2026/u.test(L.t)) out.push({ scene: key, text: L.t.slice(0, 44), why: 'truncated', box: [Math.round(L.left), Math.round(L.right)] });
        /* a label inside a container may be scrolled off on purpose (the Pack tray, the Recipes grid): only loose labels are held to the screen */
        if (!L.nested && (L.left < -1 || L.right > W + 1)) out.push({ scene: key, text: L.t.slice(0, 44), why: 'off screen', box: [Math.round(L.left), Math.round(L.right)] });
        /* past the top or bottom of the screen: loose labels, and labels in containers that are not masked scrollers */
        if (!L.masked && !hidden(L) && (L.top < -1 || L.bottom > H + 1) && L.bottom > 0 && L.top < H) out.push({ scene: key, text: L.t.slice(0, 44), why: 'off screen (y)', box: [Math.round(L.top), Math.round(L.bottom)] });
        /* the panel a label belongs to: of the tagged rects under its middle, the one drawn closest beneath it */
        const mx = (L.left + L.right) / 2, my = (L.top + L.bottom) / 2;
        const host = rects.filter(r => my >= r.y && my <= r.y + r.h && mx >= r.x && mx <= r.x + r.w && !above(r, L) && !dimmers.some(c => above(c, r)))
                          .sort((a, c) => (c.depth ?? 0) - (a.depth ?? 0) || a.w * a.h - c.w * c.h)[0];
        if (host && !hidden(L) && (L.left < host.x - 1 || L.right > host.x + host.w + 1))
          out.push({ scene: key, text: L.t.slice(0, 44), why: 'spills its panel', box: [Math.round(L.left), Math.round(L.right)], panel: [Math.round(host.x), Math.round(host.x + host.w)] });
        else if (host && !hidden(L) && (L.top < host.y - 1 || L.bottom > host.y + host.h + 1))
          out.push({ scene: key, text: L.t.slice(0, 44), why: 'spills its panel (y)', box: [Math.round(L.top), Math.round(L.bottom)], panel: [Math.round(host.y), Math.round(host.y + host.h)] });
      }
    }
    return out;
  };
});

const found = [];
const audit = async (label, keys) => { const r = await pg.evaluate(k => window.__fit(k), keys); for (const f of r) found.push({ at: label, ...f }); };

await audit('title', ['Title']);
/* panels that only exist after a tap were invisible to this audit, which is how the NEW RUN blurb shipped 4 px wide */
await pg.evaluate(() => { const sc = window.__nomad.game.scene.getScene('Title'); const b = sc.children.list.find(o => o.type === 'Container' && (o.list || []).some(c => c.text === 'NEW RUN')); b?.emit('pointerup', { downY: 0, upY: 0 }); });
await sleep(600); await audit('title:new run', ['Title']);
await pg.evaluate(() => window.__nomad.goto('Title')); await sleep(600);
// the longest names in the game, so the worst case is the one measured
const CITY_IDS = await pg.evaluate(() => window.__nomad.review.cities.map(c => c.id));
for (const city of CITY_IDS) {
  await pg.evaluate(c => { const n = window.__nomad; n.newRun('orangecounty', 'east'); n.autoPack('balanced');
    const s = n.state(); s.cityId = c; s.phase = 'city'; s.stayDays = 3; n.game.registry.set('run', s); n.goto('City'); }, city);
  await sleep(500); await audit(`city:${city}`, ['City']);
  /* the blurb only exists on the arrival card, which needs the arrived flag: without this the audit never sees it */
  await pg.evaluate(() => { const sc = window.__nomad.game.scene.getScene('City'); sc.scene.restart({ arrived: true }); });
  await sleep(500); await audit(`arrival:${city}`, ['City']);
}
await pg.evaluate(() => window.__nomad.goto('Pack')); await sleep(800); await audit('pack', ['Pack']);
await pg.evaluate(() => { const n = window.__nomad; n.newRun('orangecounty', 'east', 4242); }); await sleep(800); await audit('pack:empty', ['Pack']);
await pg.evaluate(() => { const n = window.__nomad; n.autoPack('balanced'); n.goto('Pack'); }); await sleep(800); await audit('pack:full', ['Pack']);
await pg.evaluate(() => { const n = window.__nomad; n.newRun('orangecounty', 'east'); n.autoPack('balanced'); n.depart(); });
await sleep(1100); await audit('route:first pick', ['Route']);   /* the longest list in the game: 11 legs, both directions, the overflow hint */
/* mid-run and short of cash: ship and flight cards to the same city, pink fares and NEED $X plates, then the bottom of the list */
await pg.evaluate(() => { const n = window.__nomad; n.newRun('orangecounty', 'east'); n.autoPack('balanced'); const s = n.state();
  Object.assign(s, { cityId: 'buenosaires', visited: ['orangecounty', 'miami', 'buenosaires'], route: ['orangecounty', 'miami', 'buenosaires'], direction: 'east', directionSet: true, money: 600, phase: 'route' });
  n.game.registry.set('run', s); n.goto('Route'); });
await sleep(1100); await audit('route:need cash', ['Route']);
await pg.evaluate(() => window.__nomad.game.scene.getScene('Route').__scrollTo?.(99)); await sleep(300); await audit('route:need cash end', ['Route']);
await pg.evaluate(() => window.__nomad.goto('Passport', { back: 'Title' })); await sleep(900); await audit('passport', ['Passport']);
await pg.evaluate(() => window.__nomad.goto('Recipes', { back: 'Title' })); await sleep(900); await audit('recipes', ['Recipes']);
for (const ev of ['museum', 'rain', 'airbnbcancel', 'taxibreakdown', 'otter']) {
  await pg.evaluate(e => { const s = window.__nomad.state(); s.cityId = 'highlands'; window.__nomad.game.registry.set('run', s);
    window.__nomad.goto('Event', { eventId: e, onDone: () => {} }); }, ev);
  await sleep(2600); await audit(`event:${ev}`, ['Event']);
}
/* ---------- mini-games: the READY card, then (for frame games) the result card with the run's preview lines ---------- */
const launch = (k, p, energy = 80) => pg.evaluate(([k, p, e]) => { const n = window.__nomad; const st = n.state();
  n.goto(k, { energy: e, difficulty: 0.4, payload: p, onDone: r => { n.lastResult = r; },
    preview: r => { try { return n.sim?.previewMinigame?.(st, k, r) ?? []; } catch { return []; } } }); }, [k, p, energy]);
const finishCard = (k, score) => pg.evaluate(([k, sc]) => { const s = window.__nomad.game.scene.getScene(k); if (!s?.frame?.finish) return false; s.frame.finish(sc); return true; }, [k, score]);
await pg.evaluate(() => { const n = window.__nomad; n.newRun('orangecounty', 'east'); n.autoPack('balanced'); });
const GAMES = [['Cooking', undefined], ['Casino', { cityName: 'Las Vegas', money: 3000 }], ['Scuba', { city: 'roatan', cityName: 'Roatan' }],
  ['Drone', { city: { id: 'highlands', name: 'Scottish Highlands', climate: 'alpine', hazard: 'rock', altitude: 300 }, cityName: 'Scottish Highlands', level: 1 }],
  ['Laundry', { kit: true }], ['Airport', { gate: 'C21' }], ['Kite', { city: 'laventana' }], ['CarryOn', undefined], ['Work', { day: 3, pay: 2250, days: 5 }],
  ...['bands', 'boulder', 'ferrata', 'trailrun', 'hike', 'swim', 'yoga'].map(a => ['Workout', { activity: a, city: 'Scottish Highlands', day: 3 }])];
for (const [i, [key, payload]] of GAMES.entries()) {
  const tag = `game:${key}${payload?.activity ? ':' + payload.activity : ''}`;
  await launch(key, payload, i % 3 === 0 ? 30 : 80);   /* every third one tired, so the low-energy note is on the card */
  await sleep(450); await audit(tag + ' intro', [key]);
  await sleep(1300); await audit(tag + ' card', [key]);   /* Kite / Airport / CarryOn put up their own card after the flash */
  if (await finishCard(key, i % 2 ? 97 : 35)) { await sleep(500); await audit(tag + ' result', [key]); }
}
/* the in-between card of a workout session, with the longest game name */
await launch('Workout', { activity: 'bands', city: 'Lisbon', day: 3 }); await sleep(900);
await pg.evaluate(() => { const s = window.__nomad.game.scene.getScene('Workout'); const meta = window.__nomad.review.workoutMeta; const long = Object.values(meta).map(m => m.name).sort((a, b) => b.length - a.length)[0];
  s.frame.interlude('PERFECT!', 0x3ef0c8, [`${long.toUpperCase()}  100%`, 'game 1 of 3 done'], () => {}); });
await sleep(500); await audit('game:Workout interlude', ['Workout']);
/* ---------- Coffee, Otter, Travel, Share ---------- */
await pg.evaluate(() => window.__nomad.goto('Coffee', { cityId: 'tokyo', day: 41 })); await sleep(1500); await audit('coffee a', ['Coffee']); await sleep(2200); await audit('coffee b', ['Coffee']);
await pg.evaluate(() => window.__nomad.goto('Otter', { onDone: () => {} })); await sleep(1500); await audit('otter', ['Otter']);
await pg.evaluate(() => { const n = window.__nomad; n.newRun('orangecounty', 'east'); n.autoPack('balanced'); n.depart(); n.travelFirst(); });
await sleep(1400); await audit('travel a', ['Travel']); await sleep(2400); await audit('travel b', ['Travel']);
await pg.evaluate(() => { const n = window.__nomad; n.newRun('orangecounty', 'east'); n.autoPack('balanced'); n.forceEnding('hospital'); });
await sleep(2500); await audit('end', ['End', 'Share']);
await pg.evaluate(() => window.__nomad.goto('Share', { back: 'Title' })); await sleep(1800); await audit('share', ['Share']);
const uniq = new Map(); for (const f of found) uniq.set(`${f.at}|${f.text}|${f.why}`, f);
const rows = [...uniq.values()];
console.log(rows.length ? `${rows.length} text fit problem(s):` : 'every label fits');
for (const f of rows) console.log(`  ${f.at.padEnd(18)} ${f.why.padEnd(16)} ${JSON.stringify(f.box)}${f.panel ? ' in panel ' + JSON.stringify(f.panel) : ''}  "${f.text}"`);
console.log(errs.length ? 'ERRORS:\n' + errs.join('\n') : 'no page errors');
await b.close();
process.exit(rows.length || errs.length ? 1 : 0);
