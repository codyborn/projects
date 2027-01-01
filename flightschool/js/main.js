import * as THREE from 'three';
import { Terrain } from './terrain.js';
import { SITES } from './sites.js';
import { Air } from './air.js';
import { World } from './scene.js';
import { Glow } from './glow.js';
import { WingMesh, Pilot } from './wing.js';
import { Life } from './life.js';
import { WindLines } from './lines.js';
import { LIGHT } from './style.js';
import { Sound } from './audio.js';
import { Flight } from './flight.js';
import { attitude, clamp, smooth, WINGS } from './glider.js';
import { U, FT, FPM, MPH } from './units.js';
import { LESSONS, BASIC, debrief, fmt } from './lessons.js';
import { injuryText } from './injury.js';
import { openCourse, hasCourse, progress, lastStop, lessonFor, lessonTitle, courseOf } from './course.js';
import { Lean } from './lean.js';
import { Stage } from './stage.js';
import { openContext, showTrouble, hideTrouble, steps, browserName } from './gpu.js';

const $ = id => document.getElementById(id), esc = s => U.text(String(s)).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
const KEYS = [['W', 'Run, or push the speed bar in the air'], ['A D', 'Lean left or right, or step sideways'], ['← →', 'Left brake, right brake'], ['↓', 'Both brakes'], ['Shift', 'Hold your hands where they are'], ['E', 'Big ears, to come down faster'], ['R', 'Hold to throw the reserve'], ['C', 'Hold to look up at the wing'], ['V', 'Change view'], ['Drag', 'Look around'], ['L', 'Show the wind, where allowed'], ['K', 'Walk away before launch'], ['F', 'Hold to speed up time, above 60 m'], ['N', 'Reset your centre, when you steer by leaning'], ['M', 'Show or hide your camera picture, when you steer by leaning'], ['Esc', 'Pause']];
const store = { get(k, d) { try { return JSON.parse(localStorage.getItem('pg.' + k)) ?? d; } catch { return d; } }, set(k, v) { try { localStorage.setItem('pg.' + k, JSON.stringify(v)); } catch { /* storage is optional */ } } };
const keysHTML = () => KEYS.map(([k, t]) => `<div><kbd>${k}</kbd><span>${U.text(t)}</span></div>`).join('');

const G = window.game = { mode: 'load', time: 0, cam: { yaw: 0.7, pitch: 0.12, dyaw: 0, dpitch: 0 }, keys: {}, lean: new Lean(), view: store.get('view', 0), done: store.get('done', {}), streak: store.get('streak', 0) };
// Coach lines name the keys. Someone who steers by leaning gets the same line without them.
const byLean = s => s && G.lean.on ? s.replace(/ with (A and D|[AD])\b/g, ' by leaning') : s;
const wait = () => new Promise(r => setTimeout(r, 20));

async function boot() {
  let take; try { take = await openContext($('view')); }
  catch (e) { G.mode = 'trouble'; showTrouble('Your browser would not start 3D graphics', steps(browserName()[0]), e.message); return; }
  // three.js asks for the context again and gets the one just opened.
  const renderer = new THREE.WebGLRenderer({ canvas: $('view'), ...take, logarithmicDepthBuffer: false });
  watchLoss();
  renderer.toneMapping = THREE.NeutralToneMapping; renderer.toneMappingExposure = 1; renderer.shadowMap.enabled = true; renderer.shadowMap.type = THREE.PCFShadowMap;
  G.renderer = renderer; G.glow = new Glow(renderer); if (take.powerPreference === 'low-power') { G.glow.on = false; LIGHT.uFine.value = 0; } G.scene = new THREE.Scene(); G.camera = new THREE.PerspectiveCamera(62, 1, 0.12, 24000);
  await wait(); setSite('valley'); $('loadText').textContent = 'Sewing the wing'; await wait();
  G.pilot = new Pilot(); G.rig = new THREE.Group(); setWing('school'); G.scene.add(G.rig, G.pilot.group, G.pilot.reserve);
  G.lines = new WindLines(G.scene); G.sound = new Sound();
  const size = () => { const w = innerWidth, h = innerHeight; renderer.setPixelRatio(Math.min(devicePixelRatio || 1, G.lowRes ? 1 : 1.75)); renderer.setSize(w, h, false); G.camera.aspect = w / h; G.camera.updateProjectionMatrix(); }; addEventListener('resize', size); G.size = size; size();
  G.stage = new Stage(G, { setSite, setAir, restore });
  buildMenu(); showMenu(); uncover();
  let last = performance.now(); G.slow = 0; G.judge = 9000; // slow computers first lose the glow, then fine ground detail, then some sharpness
  renderer.setAnimationLoop(now => { const dt = Math.min(0.1, (now - last) / 1000); last = now; if (G.manual || G.gone) return; G.slow = G.slow * 0.98 + dt * 0.02; if (now > G.judge) { if (G.slow > 0.024 && G.glow.on) { G.glow.on = false; G.judge = now + 4000; } else if (G.slow > 0.026 && LIGHT.uFine.value) { LIGHT.uFine.value = 0; G.judge = now + 4000; } else if (G.slow > 0.036 && !G.lowRes) { G.lowRes = true; size(); } } frame(dt); });
}

// The browser can take the graphics away at any time. three.js rebuilds everything if they come back.
function watchLoss() {
  let timer; const v = $('view');
  v.addEventListener('webglcontextlost', () => { G.gone = true; cover('The graphics stopped. Waiting for them to come back'); timer = setTimeout(() => showTrouble('The 3D graphics stopped', steps(browserName()[0]), 'WebGL context lost'), 5000); });
  v.addEventListener('webglcontextrestored', () => { clearTimeout(timer); hideTrouble(); G.gone = false; if (G.mode !== 'load') uncover(); pause(true); });
}

// ---------- Places and wings ----------
// Places are built the first time they are needed, then kept.
function setSite(id) {
  if (G.terrain?.id === id) return; if (G.world) G.world.show(false);
  G.sites ??= {}; const s = G.sites[id] ??= (() => { const terrain = new Terrain(id), world = new World(G.scene, terrain); return { terrain, world, life: new Life(world.root, terrain) }; })();
  G.terrain = s.terrain; G.world = s.world; G.trees = s.world.trees; G.life = s.life; s.world.show(); G.lines?.clear();
}
// Runs go() once the place is built, behind the loading screen the first time.
function needSite(id, go) { if (G.sites[id] || G.manual) return go(); cover(`Building the ${SITES[id].name.toLowerCase()}`); setTimeout(() => { const at = G.terrain.id; setSite(id); setSite(at); go(); uncover(); }, 60); }
const COLORS = { school: undefined, sport: [0x27b5b0, 0xffc93c, 0x0f4c63, 0xd8f5ee, 0x15202a, 0x1b6fae], mini: [0xff4b3a, 0xfff2df, 0x5a1030, 0xff8a5c, 0x2a1512, 0xe0308a] };
function setWing(id) { G.wings ??= {}; G.wing = G.wings[id] ??= new WingMesh(COLORS[id], WINGS[id]); G.wing.id = id; G.rig.clear(); G.rig.add(G.wing.group); }
function cover(text) { const l = $('load'); $('loadText').textContent = text; l.hidden = false; l.style.transition = 'none'; l.style.opacity = 1; }
function uncover() { const l = $('load'); l.style.transition = ''; l.style.opacity = 0; setTimeout(() => { if (l.style.opacity === '0') l.hidden = true; }, 600); }
const unlocked = () => BASIC.every(id => G.done[id]);

// ---------- Menu ----------
function buildMenu() {
  buildLean();
  inUnits(); $('tabs').insertAdjacentHTML('afterend', U.html()); $('pause').insertAdjacentHTML('beforeend', U.html());
  $('tabs').onclick = e => { const b = e.target.closest('button'); if (!b) return; const adv = b.dataset.adv === '1'; if (adv === !!LESSONS[G.pick].adv) return; const n = LESSONS.findIndex(l => !!l.adv === adv && !G.done[l.id]); select(n < 0 ? LESSONS.findIndex(l => !!l.adv === adv) : n); };
  $('signs').onclick = e => { const b = e.target.closest('.sign'); if (b) select(+b.dataset.i); };
}
// Everything on the menu, the display and the pause screen that names a unit. A finished flight keeps the units it was written in.
function inUnits() {
  $('signs').innerHTML = LESSONS.map((l, i) => `<button class="sign" data-i="${i}"><b>${l.name}</b><span>${U.text(l.where)}</span><em></em>${hasCourse(l.id) ? '<small class="theory"></small>' : ''}</button>`).join('');
  $('keys').innerHTML = keysHTML(); G.taskKey = null;
  for (const [id, metric, us] of [['uClimb', 'm/s', 'ft/min'], ['uAgl', 'm', 'ft'], ['uAlt', 'm', 'ft'], ['uGs', 'km/h', 'mph'], ['uNav', 'km', 'mi'], ['uAs', 'km/h', 'mph']]) $(id).textContent = U.pick(metric, us);
}
addEventListener('units', () => { inUnits(); if (G.pick != null) select(G.pick); if (G.f && G.mode === 'pause') hud(1); });
// Each level has an optional course, read inside the game. `lesson` opens one lesson of it.
const stopText = s => s.title + (s.page ? `, page ${s.page} of ${s.of}` : '');
const theoryRow = (id, button) => { const p = progress(id), all = p.done === p.of, label = p.stop ? 'Continue the theory' : all ? (p.passed ? 'Read the theory again' : 'Take the final check') : p.done ? 'Next theory lesson' : 'Learn the theory';
  return `<button id="${button}">${label}</button><span class="soft">${p.stop ? `<b>${stopText(p.stop)}</b><br>` : ''}${all ? (p.passed ? 'All lessons done, final check passed' : 'All lessons done, final check left') : p.done || p.stop ? `${p.done} of ${p.of} lessons done` : `Optional, ${p.of} short lessons`}</span>`; };
// On each signpost: one mark for every theory lesson, half filled for one that was begun.
const theoryMarks = id => { const p = progress(id), full = p.done === p.of && p.passed; return `<small class="theory" role="img" aria-label="Theory: ${full ? 'complete' : `${p.done} of ${p.of} lessons done${p.stop ? ', one begun' : ''}`}">${full ? '<b>Theory done</b>' : 'Theory'}${p.lessons.map(x => `<i class="${['', 'half', 'full'][x]}"></i>`).join('')}</small>`; };
function resumeSign() { const s = lastStop(), b = $('resumeTheory'); b.hidden = !s; if (!s) return; b.innerHTML = `<b>Continue the theory</b><span>${stopText(s)}</span>`; b.onclick = () => { select(LESSONS.findIndex(l => l.id === s.c.id)); study(s.c.id, s.view); }; }
function debriefTheory() { $('rCourse').innerHTML = theoryRow(G.lesson.id, 'rTheory'); $('rTheory').onclick = () => study(G.lesson.id); }
function study(id, lesson) {
  const from = G.mode, at = LESSONS.findIndex(l => l.id === id), fly = LESSONS[at].adv && !unlocked() ? null : () => play(at); // a locked level can be read, not flown
  if (from === 'result') { $('result').close(); $('hud').hidden = true; openCourse(id, { lesson, fly, stage: G.stage, need: needSite, backName: 'Back to your debrief', back: () => { $('hud').hidden = false; debriefTheory(); $('result').showModal(); } }); }
  else { $('menu').hidden = true; openCourse(id, { lesson, fly, stage: G.stage, need: needSite, backName: 'Back to the level', back: () => { $('menu').hidden = false; select(G.pick); $('theory').focus(); } }); }
}
function select(i) {
  G.pick = i; const l = LESSONS[i], open = unlocked(), shut = l.adv && !open, left = BASIC.filter(id => !G.done[id]).length;
  document.querySelectorAll('#tabs button').forEach(b => b.setAttribute('aria-pressed', (b.dataset.adv === '1') === !!l.adv));
  document.querySelectorAll('#signs .sign').forEach((b, k) => { b.hidden = !!LESSONS[k].adv !== !!l.adv; b.classList.toggle('shut', !!LESSONS[k].adv && !open); b.setAttribute('aria-current', k === i); b.classList.toggle('done', !!G.done[LESSONS[k].id]); b.querySelector('em').textContent = G.done[LESSONS[k].id] ? 'Passed' : LESSONS[k].adv && !open ? 'Locked' : LESSONS[k].time; const t = b.querySelector('.theory'); if (t) t.outerHTML = theoryMarks(LESSONS[k].id); });
  resumeSign();
  const own = G.own = ({ wind: 12, from: 270, gust: 15, th: 1.5, base: 1400, lines: 'off', site: 'ridge', wing: 'school', ...store.get('own', {}) }); if (!open) { own.wing = 'school'; if (!['ridge', 'hill'].includes(own.site)) own.site = 'ridge'; }
  const show = { wind: U.kmh, from: v => v + '°', gust: v => v + ' %', th: U.ms, base: U.m };
  const dial = (id, name, min, max, step) => { const g = U.grid(show[id], min, max, step, own[id]); return `<label for="${id}">${name}</label><input type="range" id="${id}" min="${g.min}" max="${g.max}" step="${g.step}" value="${g.value}"><output id="${id}O">${show[id](g.value)}</output>`; };
  $('brief').innerHTML = U.text(`<h2>${l.name}</h2><p class="goal">${l.goal}</p>` + (l.free ? `<div class="dial">${dial('wind', 'Valley wind', 0, 45, 1)}${dial('from', 'Wind from', 180, 360, 5)}${dial('gust', 'Gusts', 0, 60, 5)}${dial('th', 'Thermals', 0, 4, 0.1)}${dial('base', 'Cloud base', 700, 2200, 50)}<label for="lines">Wind lines</label><select id="lines"><option value="off">Hidden</option><option value="ask">On request</option><option value="low">Near the ground</option><option value="full">Everywhere</option></select><label for="site">Launch</label><select id="site"><option value="ridge">Main ridge, 387 m</option><option value="hill">Training hill, 42 m</option>${[['coast', 'Sea cliffs, 90 m'], ['desert', 'High desert, 970 m'], ['alpine', 'Snow mountain, 1,650 m']].map(([a, b]) => `<option value="${a}"${open ? '' : ' disabled'}>${b}${open ? '' : ' (locked)'}</option>`).join('')}</select><label for="wing">Wing</label><select id="wing">${[['school', 'School wing, 38 km/h'], ['sport', 'Sport wing, 40 to 55 km/h'], ['mini', 'Mini wing, 50 km/h']].map(([a, b]) => `<option value="${a}"${a === 'school' || open ? '' : ' disabled'}>${b}${a === 'school' || open ? '' : ' (locked)'}</option>`).join('')}</select></div>` : `<p class="air">${l.air}</p><ol>${l.how.map(h => `<li>${h}</li>`).join('')}</ol>`) +
    (shut ? `<p class="lock"><b>Finish basic training to open this.</b> ${left} level${left === 1 ? '' : 's'} left to pass.</p>` : '') +
    `<div class="row"><button class="go" id="start"${shut ? ' disabled' : ''}>${l.free || l.adv ? 'Go to launch' : 'Start lesson'}</button>${hasCourse(l.id) ? `</div><div class="row" id="theoryRow">${theoryRow(l.id, 'theory')}` : ''}</div>${Lean.possible ? `<div class="row" id="leanRow"><button id="leanBtn">Steer by leaning</button><span class="soft" id="leanNote"></span></div>` : ''}<details${i === 0 && !G.done.kite ? ' open' : ''}><summary>Controls</summary><div class="keys">${keysHTML()}</div><p>A gamepad also works: triggers are the brakes, the left stick is your weight, A runs or pushes the bar.</p></details>
    <details><summary>What is simplified</summary><ul><li>Pilot and wing move as one body. The brakes have no pressure to feel, and you cannot sense lift through the seat.</li><li>Raising the wing is a simple balance model. There is no reverse launch, line check or tangled line.</li><li>Air over the hills is estimated, not a full flow simulation. Rain and snow are missing.</li><li>Collapses, spins and the speed of recovery are tuned by judgement, not measured.</li><li>Broken bones are estimated from how fast and at what angle you hit. The same hit always gives the same count.</li><li>The wings use published sizes and weights. How they handle is tuned by judgement.</li><li>The places are invented.</li></ul></details>
    <p class="warn">This game builds judgement and timing. It does not make you ready to fly. Learn with a certified instructor.</p>`);
  if (l.free) { for (const k of ['wind', 'from', 'gust', 'th', 'base']) $(k).oninput = e => { own[k] = +e.target.value; $(k + 'O').textContent = show[k](own[k]); store.set('own', own); }; for (const k of ['lines', 'site', 'wing']) { $(k).value = own[k]; $(k).onchange = e => { own[k] = e.target.value; store.set('own', own); }; } }
  if ($('leanBtn')) { $('leanBtn').onclick = openLean; leanNote(); }
  $('start').onclick = () => play(i); if ($('theory')) $('theory').onclick = () => study(l.id);
}
// ---------- Steering by leaning, with the camera ----------
const LEAN_SAY = { off: '', asking: 'Waiting for the camera. Your browser may ask you to allow it.', centre: 'Sit the way you want to fly and look at the screen.', on: 'Ready. Lean left and right to try it.', lost: 'The camera cannot see your face. Move into view, or add some light in front of you.' };
function leanNote() { if ($('leanNote')) $('leanNote').textContent = G.lean.on ? 'On. A and D still work.' : 'Uses your camera instead of A and D.'; }
// The live camera picture in the corner of the flight, for showing someone how leaning works. Off until asked for.
function camView() { const v = $('camV'), s = G.lean.on && G.showCam ? G.lean.stream : null; $('cam').hidden = !s; $('leanShow').checked = !!G.showCam; if (v.srcObject !== s) { v.srcObject = s; if (s) v.play().catch(() => { /* it starts by itself when it can */ }); } }
function showCam(on) { G.showCam = on; store.set('showCam', on); camView(); }
function buildLean() {
  const L = G.lean; L.reach = store.get('reach', 0.9); $('leanReach').value = L.reach; $('leanView').append(L.video);
  G.showCam = store.get('showCam', false); $('leanShow').onchange = e => showCam(e.target.checked);
  L.onchange = () => { camView(); $('leanSay').textContent = L.error || LEAN_SAY[L.state]; $('leanSay').className = L.error || L.state === 'lost' ? 'bad' : ''; $('leanView').hidden = $('leanSet').hidden = !L.on; $('leanOn').hidden = L.on; $('leanOn').disabled = L.state === 'asking'; $('leanOff').hidden = $('leanMid').hidden = !L.on; $('leanDone').className = L.on ? 'go' : ''; $('leanDone').textContent = G.leanFor == null ? 'Done' : L.on ? 'Start flying' : 'Not now, use the keys'; if (L.state === 'on') store.set('leanUse', true); $('pLean').hidden = !L.on; leanNote(); if (G.mode === 'fly') { if (L.state === 'lost') hint('The camera cannot see you. Your weight is back in the middle. A and D still work.', 5); else if (L.error) hint(L.error, 7); } };
  L.onchange();
  L.onbug = () => { if (G.mode === 'fly' && G.f.state === 'air') { hint('A bug flew into your mouth!', 4); $('hint').classList.add('bug'); } else L.shut = true; };
  // Allowing the camera can reload the page. The note left here says where the player was.
  $('leanOn').onclick = () => { try { sessionStorage.setItem('pg.lean', JSON.stringify([Date.now(), G.leanFor ?? null])); } catch { /* storage is optional */ } L.start().then(() => { if (L.on) try { sessionStorage.removeItem('pg.lean'); } catch { /* storage is optional */ } }); };
  $('leanOff').onclick = () => { L.stop(); store.set('leanUse', false); }; $('leanMid').onclick = () => L.centre(); $('leanDone').onclick = () => { const i = G.leanFor; $('lean').close(); if (i != null) { $('menu').hidden = true; begin(i); } }; $('lean').addEventListener('close', () => { try { sessionStorage.removeItem('pg.lean'); } catch { /* storage is optional */ } if (G.leanFor == null) return; G.leanFor = null; G.leanAsked = true; store.set('leanAsked', true); if (!L.on) store.set('leanUse', false); if (L.state === 'asking') L.stop(); if (G.mode === 'menu') $('menu').hidden = false; else if (G.mode === 'result' && !$('result').open) showMenu(); }); $('pLean').onclick = openLean;
  $('leanReach').oninput = e => { L.reach = +e.target.value; store.set('reach', L.reach); };
  let asked = 0, was = null; try { [asked, was] = JSON.parse(sessionStorage.getItem('pg.lean')) || [0, null]; sessionStorage.removeItem('pg.lean'); } catch { /* storage is optional */ }
  if (Lean.possible && Date.now() - asked < 90000) setTimeout(() => { if (was != null) select(was); openLean(was); $('leanSay').textContent = 'The page reloaded. If you allowed the camera, press Turn on once more.'; }, 0);
}
// The first level a player starts opens with the camera question and the reason for it. After that it comes back only
// for people who fly by leaning, once per visit, because the camera is off again whenever the page opens.
function play(i) { if (Lean.possible && !G.lean.on && !G.leanAsked && (!store.get('leanAsked', false) || store.get('leanUse', false))) openLean(i); else begin(i); }
function openLean(forLevel) { G.leanFor = typeof forLevel === 'number' ? forLevel : null; $('leanTitle').textContent = G.leanFor == null ? 'Steer by leaning' : store.get('leanUse', false) ? 'Turn your camera on again?' : 'Fly with your whole body'; $('leanLater').hidden = G.leanFor == null; G.lean.onchange(); $('lean').showModal(); const go = () => { if (!$('lean').open) return; $('leanDot').style.transform = `translateX(${G.lean.value * 100}px)`; requestAnimationFrame(go); }; go(); }
function showMenu() {
  G.mode = 'menu'; $('menu').hidden = false; $('hud').hidden = true; G.sound?.update(0, 0, false, true);
  menuAir(); G.rig.visible = G.pilot.group.visible = false; G.pilot.reserve.visible = false;
  const next = LESSONS.findIndex(x => !G.done[x.id]); select(G.pick ?? (next < 0 ? 6 : next));
}
function menuAir() { setAir({ ...LESSONS[4].w(0.5), sunEl: 16, sunAz: 238 }, 2, 200); G.life.reset(G.air, 6, 6); }
// Puts back the air and light of the menu or of the finished flight after a 3D lesson.
function restore() { if (G.mode !== 'result') return menuAir(); const a = G.f.air, l = G.lesson; G.air = a; G.world.setLight(a.w); G.world.clouds.reset(a); G.lines.clear(); G.life.reset(a, l.gliders, l.birds); }
function setAir(w, seed, warm) { G.air = new Air(G.terrain, w, seed); G.air.update(warm); G.air.time = 0; G.airT0 = 0; if (G.air.thermals.length) { const s = [...G.air.thermals]; s.slice(0, 5).forEach((t, i) => { t.phase = [0.16, 0.3, 0.05, 0.42, 0.22][i]; t.k = Math.max(t.k, 0.85); }); G.air.update(0.01); } G.world.setLight(w); G.world.clouds.reset(G.air); G.lines.clear(); }

// ---------- Flight ----------
function begin(i, same = false) {
  const l = LESSONS[i], own = G.own, place = l.free ? (SITES[own.site] ? own.site : 'valley') : l.place || 'valley'; if (G.loading) return;
  G.sound.start(); for (const d of ['pause', 'result']) if ($(d).open) $(d).close();
  if (!G.sites[place] && !G.manual) { G.loading = true; G.mode = 'load'; cover(`Building the ${SITES[place].name.toLowerCase()}`); setTimeout(() => { setSite(place); G.loading = false; begin(i, same); uncover(); }, 60); return; }
  setSite(place); setWing(l.free ? own.wing : l.wing || 'school'); G.lesson = l; G.pick = i;
  G.seed = same && G.seed ? G.seed : (store.get('seed', 0) + 1); if (!same) store.set('seed', G.seed);
  const r = (G.seed * 0.618) % 1, o = G.own; let w = l.w(r, G.seed), site = l.site(G.terrain), lz = l.lz; G.linesMode = l.lines;
  if (l.free) { w = { wind: o.wind, from: o.from, gust: o.gust / 100, turb: o.gust / 100 * 0.8 + 0.03, wstar: o.th, base: o.base, cover: 0.3 }; G.linesMode = o.lines; if (o.site === 'hill') { site = G.terrain.hillLaunch; lz = LESSONS[1].lz; } else lz = G.terrain.site.field; w.base = Math.max(w.base, G.terrain.height(site.x, site.z) + 450); }   // never launch inside a cloud
  setAir(w, G.seed % 9 + 1, 0); G.life.reset(G.air, l.gliders, l.birds); for (let k = 0; k < 240; k++) { G.life.update(0.1, G.air, 0, false); }
  G.f = new Flight({ terrain: G.terrain, air: G.air, trees: G.trees, x: site.x, z: site.z, heading: -Math.PI / 2, seed: G.seed, wing: WINGS[G.wing.id], route: l.route }); G.f.lz = lz; G.f.closest = 1e9; G.f.streak = G.streak;
  G.asks = 3; G.askT = 0; G.b = { l: 0, r: 0, ws: 0, bar: 0, ears: 0, res: 0 }; G.stand = 1; G.stride = 0; G.climb = 0; G.cam.dyaw = G.cam.dpitch = 0; G.cam.yaw = null; G.warp = 1; G.ended = false; G.radioT = 0; $('radio').className = '';
  $('menu').hidden = $('study').hidden = true; $('hud').hidden = false; $('airRow').hidden = !['kite', 'hop', 'glide', 'free'].includes(l.id) && !l.adv; $('nav').hidden = !l.route; G.rig.visible = G.pilot.group.visible = true; G.pilot.reserve.visible = false; G.mode = 'fly'; $('view').focus(); hint(l.decide ? 'Watch the socks, smoke and sky. W launches. K walks away.' : l.id === 'kite' ? '' : byLean('Turn with A and D until the wind is on your face. Hold W to run.'), 9);
}
function hint(t, s = 5) { $('hint').textContent = t; $('hint').classList.remove('bug'); G.hintT = s; }
function pause(on) { if (on && G.mode === 'fly') { G.mode = 'pause'; $('muteBtn').textContent = G.sound.muted ? 'Sound on' : 'Sound off'; $('pLean').hidden = !G.lean.on; $('pause').showModal(); G.sound.update(0, 0, false, true); } else if (!on && G.mode === 'pause') { $('pause').close(); G.mode = 'fly'; $('view').focus(); } }

function finish() {
  const f = G.f, l = G.lesson, d = debrief(f, l); G.ended = true; G.mode = 'result'; G.sound.update(0, 0, false, true);
  if (l.decide) { const day = G.air.w.day, right = day.ok ? f.outcome.kind === 'landed' && f.outcome.touch.vn < 2.4 : f.outcome.kind === 'walked'; f.streak = G.streak = right ? G.streak + 1 : 0; store.set('streak', G.streak); }
  const had = unlocked(), t = l.tasks(f), ok = t.length > 0 && (l.decide ? t[1][1] : t.every(x => x[1])); if (ok) { G.done[l.id] = true; store.set('done', G.done); }
  $('rKind').textContent = l.name + (ok ? ', passed' : ''); $('rTitle').textContent = d.title; const hurt = injuryText(f); $('rHurt').hidden = !hurt; if (hurt) { $('rHurt').className = hurt.count ? 'broken' : ''; $('rHurt').innerHTML = `<b>${hurt.title}</b><span>${esc(hurt.text)}</span>`; } $('rTasks').innerHTML = t.map(([a, b]) => `<p class="${b ? 'ok' : ''}">${esc(a)}</p>`).join('');
  $('rNotes').innerHTML = (f.log.air > 1 ? [['Flight', `${fmt(f.log.air)} in the air, highest point ${U.m(f.log.max + G.terrain.asl)} above sea level.`]] : []).concat(d.notes).map(([a, b]) => { const k = lessonFor(a, b); return `<dt>${esc(a)}</dt><dd>${esc(b)}${k ? ` <button class="link" data-lesson="${k}">Read: ${esc(lessonTitle(k))}</button>` : ''}</dd>`; }).join('');
  const opened = ok && !l.adv && !had && unlocked(); $('rOpen').hidden = !opened;
  if (hasCourse(l.id)) debriefTheory(); else $('rCourse').innerHTML = ''; $('rNotes').onclick = e => { const b = e.target.closest('[data-lesson]'); if (b) study(courseOf(b.dataset.lesson), b.dataset.lesson); }; $('rNext').hidden = G.pick >= LESSONS.length - 1 || !!LESSONS[G.pick + 1].adv && !unlocked(); $('rNext').className = ok ? 'go' : ''; $('rAgain').className = ok ? '' : 'go'; $('result').showModal(); chart(f); (ok && !$('rNext').hidden ? $('rNext') : $('rAgain')).focus();
}
function chart(f) {
  const s = $('rChart'), p = f.log.path; s.style.display = f.log.air > 5 ? '' : 'none'; if (f.log.air <= 5) return;
  const W = s.clientWidth || 560, H = 130, step = Math.max(1, Math.floor(p.length / 260)), q = p.filter((_, i) => i % step === 0), T = q[q.length - 1][3] || 1, top = Math.max(...q.map(a => a[1])), low = Math.min(...q.map(a => a[1] - a[4])) - 4, X = t => t / T * W, Y = h => H - 20 - (h - low) / (top - low + 1) * (H - 40);
  s.setAttribute('viewBox', `0 0 ${W} ${H}`); const line = q.map(a => `${X(a[3]).toFixed(1)},${Y(a[1]).toFixed(1)}`).join(' '), gr = q.map(a => `${X(a[3]).toFixed(1)},${Y(a[1] - a[4]).toFixed(1)}`).join(' '), hi = q.reduce((a, b) => b[1] > a[1] ? b : a), hx = clamp(X(hi[3]), 40, W - 40);
  s.innerHTML = `<rect width="${W}" height="${H}" fill="#cfe2f0"/><polygon points="0,${H} ${gr} ${W},${H}" fill="#6f8a45"/><polyline points="${line}" fill="none" stroke="#d8361e" stroke-width="2.5"/><text x="${hx}" y="${Math.max(13, Y(hi[1]) - 6)}" text-anchor="middle" font-size="13" font-weight="600" fill="#17191c">${U.m(hi[1] + G.terrain.asl)}</text><text x="${W - 6}" y="${H - 5}" text-anchor="end" font-size="13" fill="#fff">${fmt(T)}</text>`;
}

function controls(dt) {
  const k = G.keys, b = G.b, f = G.f, air = f.airborne, c = f.in, pad = [...(navigator.getGamepads?.() || [])].find(p => p && p.connected && p.axes.length > 1);
  const hold = k.ShiftLeft || k.ShiftRight, dn = k.ArrowDown, go = (v, on, up) => on ? Math.min(1, v + dt * up) : hold ? v : Math.max(0, v - dt * 1.5);
  b.l = go(b.l, k.ArrowLeft || dn, dn ? 1.25 : 0.75); b.r = go(b.r, k.ArrowRight || dn, dn ? 1.25 : 0.75);
  let ws = (k.KeyD ? 1 : 0) - (k.KeyA ? 1 : 0) || (k.KeyA || k.KeyD ? 0 : G.lean.value), run = !!k.KeyW, L = b.l, R = b.r, res = k.KeyR, ears = !!k.KeyE;
  if (pad) { const v = i => pad.buttons[i]?.value || 0; L = Math.max(L, v(6)); R = Math.max(R, v(7)); if (Math.abs(pad.axes[0]) > 0.12) ws = pad.axes[0]; run = run || v(0) > 0.5; res = res || v(1) > 0.5; ears = ears || v(4) > 0.5; if (Math.abs(pad.axes[2] || 0) > 0.15) G.cam.dyaw += pad.axes[2] * dt * 1.8; if (Math.abs(pad.axes[3] || 0) > 0.15) G.cam.dpitch = clamp(G.cam.dpitch + pad.axes[3] * dt * 1.2, -1.2, 1.2); if (v(9) > 0.5 && !G.padStart) pause(true); G.padStart = v(9) > 0.5; }
  b.ws += clamp(ws - b.ws, -dt * 3.5, dt * 3.5); b.bar += clamp((air && run && G.airTime > 1.2 && !G.runHeld ? 1 : 0) - b.bar, -dt * 1.6, dt * 0.7); b.ears += clamp((ears ? 1 : 0) - b.ears, -dt * 0.5, dt * 0.8);
  if (!run) { G.runHeld = false; f.needRelease = false; } else if (!air) G.runHeld = true;   // the launch run must be let go before W works the speed bar
  b.res = res && air ? b.res + dt : 0; c.reserve = b.res > 0.5;
  Object.assign(c, { run: run && !f.needRelease && !f.touch ? 1 : 0, ws: b.ws, bl: L, br: R, bar: b.bar, ears: b.ears });
  G.auto?.(f, c);   // test hook
}

function press(code) {
  if (G.mode !== 'fly') return; const f = G.f;
  if (code === 'KeyV') { G.view = (G.view + 1) % 2; store.set('view', G.view); G.cam.dyaw = G.cam.dpitch = 0; }
  if (code === 'KeyL') { if (G.linesMode === 'ask') { if (G.asks > 0 && G.askT <= 0) { G.asks--; G.askT = 5; hint(`Wind shown. ${G.asks} look${G.asks === 1 ? '' : 's'} left.`); } else if (G.asks <= 0) hint('No looks left. Read the other gliders, birds and socks.'); } else if (G.linesMode === 'off') hint('No wind lines here. Read the gliders, birds, socks, smoke and clouds.'); }
  if (code === 'KeyM') { if (G.lean.on) { showCam(!G.showCam); hint(G.showCam ? 'Camera picture on. M hides it.' : 'Camera picture off.', 2); } else hint('Your camera is off. Turn it on with Steer by leaning, in the menu.', 5); }
  if (code === 'KeyN' && G.lean.on) { G.lean.centre(); hint('Sit the way you want to fly. Setting your centre.', 3); }
  if (code === 'KeyK' && f.state === 'laid' && !f.touch) { if (G.lesson.id === 'kite') return; f.end('walked'); }
}
addEventListener('keydown', e => { if ($('lean').open) return; if (['ArrowLeft', 'ArrowRight', 'ArrowDown', 'ArrowUp', 'Space'].includes(e.code) && G.mode === 'fly') e.preventDefault(); if (e.metaKey || e.ctrlKey) return; if (!e.repeat) { if (e.code === 'Escape' || e.code === 'KeyP') { if (G.mode === 'fly') { e.preventDefault(); pause(true); return; } if (G.mode === 'pause') { e.preventDefault(); pause(false); return; } } press(e.code); } G.keys[e.code] = true; });
addEventListener('keyup', e => { G.keys[e.code] = false; });
addEventListener('blur', () => { G.keys = {}; pause(true); }); document.addEventListener('visibilitychange', () => { if (document.hidden) { G.keys = {}; pause(true); } });
{ const v = $('view'); let d = null; v.addEventListener('pointerdown', e => { d = [e.clientX, e.clientY]; v.setPointerCapture(e.pointerId); }); v.addEventListener('pointermove', e => { if (!d) return; G.cam.dyaw += (e.clientX - d[0]) * 0.005; G.cam.dpitch = clamp(G.cam.dpitch + (e.clientY - d[1]) * 0.004, -1.3, 1.3); d = [e.clientX, e.clientY]; }); for (const n of ['pointerup', 'pointercancel']) v.addEventListener(n, () => { d = null; }); }
$('resume').onclick = () => pause(false); $('again').onclick = () => { $('pause').close(); begin(G.pick, true); }; $('toMenu').onclick = () => { $('pause').close(); showMenu(); }; $('muteBtn').onclick = e => { G.sound.mute(!G.sound.muted); e.target.textContent = G.sound.muted ? 'Sound on' : 'Sound off'; };
$('rAgain').onclick = () => { $('result').close(); begin(G.pick, !G.lesson.decide); }; $('rMenu').onclick = () => { $('result').close(); showMenu(); }; $('rNext').onclick = () => { $('result').close(); G.pick++; showMenu(); };
$('pause').addEventListener('cancel', e => { e.preventDefault(); pause(false); }); $('result').addEventListener('cancel', e => { e.preventDefault(); $('result').close(); showMenu(); });

// ---------- One frame ----------
function sim(dt) {
  const f = G.f; G.air.update(dt); if (Math.abs(G.air.turnDeg - G.air.leeTurn) > 8) G.air.shelter();
  f.step(dt); G.airTime = f.airborne ? (G.airTime || 0) + dt : 0; G.lesson.tick?.(f);
  G.life.update(dt, G.air, G.time); if (f.state === 'air') { const n = G.life.nearest(f.p); f.closest = Math.min(f.closest, n); if (n < 6) f.end('midair'); }
}
function paint(cam) { G.renderer.render(G.scene, cam); const W = G.world; G.glow.render(cam, W.dir, W.sun.color, W.grey ? 0 : 1); }
function frame(dt) {
  G.time += dt; const cam = G.camera; if (G.stage?.on) { G.stage.update(dt); paint(cam); return; }
  if (G.mode === 'fly' || (G.mode === 'result' && G.f)) {
    const f = G.f;
    if (G.mode === 'fly') {
      controls(dt); const want = G.keys.KeyF && f.state === 'air' && f.agl > 60 && f.glider.col[0] + f.glider.col[1] < 0.1 ? 4 : 1, tot = dt * want, n = Math.ceil(tot / 0.02); G.warp = want;
      const cols = f.log.cols; for (let i = 0; i < n && f.state !== 'ended'; i++) sim(tot / n); if (f.log.cols > cols) G.sound.flap();
      if (f.state === 'ended') { G.endT = (G.endT || 0) + dt; if (G.endT > (f.outcome.kind === 'walked' ? 0.2 : 1.3)) { G.endT = 0; finish(); } } else G.endT = 0;
    }
    draw(dt); hud(dt);
  } else if (G.mode === 'menu') {
    G.air.update(dt); G.life.update(dt, G.air, G.time); const L = G.terrain.launch, a = 0.35 + 0.1 * Math.sin(G.time * 0.05);
    cam.position.set(L.x + 40 * Math.cos(a), G.terrain.height(L.x, 0) + 15, 62 * Math.sin(a) + 42); cam.lookAt(L.x - 330, G.terrain.height(L.x, 0) - 45, -90); cam.fov = 58; cam.updateProjectionMatrix();
    G.lines.update(dt, G.air, G.terrain, [L.x - 30, G.terrain.height(L.x - 30, 0) + 5, 0], cam.position, 'off'); G.world.update(G.air, dt, G.time, cam, [L.x, G.terrain.height(L.x, 0), 10], 0);
  } else { paint(cam); return; }
  paint(cam);
}
const V = (...a) => new THREE.Vector3(...a);
function draw(dt) {
  const f = G.f, p = f.p, g = f.glider, c = f.in, cam = G.camera, T = G.terrain, air = f.airborne || (f.state === 'ended' && !!g), landed = !!f.touch;
  const q = f.q, down = f.state === 'laid' || (f.state === 'ended' && !g && f.outcome.wingDown);
  G.rig.position.set(...p); G.rig.quaternion.set(...q);
  { const b = V(0, 0, 7.5).applyQuaternion(G.rig.quaternion).add(G.rig.position); LIGHT.uBare.value.set(b.x, b.z, 6.2, down || (!g && f.psi < -0.6) ? 1 : 0); }
  const inf = g ? 1 : f.inflate * smooth(-1.45, -0.9, f.psi), floorOn = f.agl < 14, qi = G.rig.quaternion.clone().invert(), v = V();
  const floor = floorOn ? (a, under) => { v.set(...a).applyQuaternion(G.rig.quaternion).add(G.rig.position); const h = T.height(v.x, v.z) + (under ? 0.13 : 0.05); if (v.y < h || f.state === 'laid') { v.y = h; v.sub(G.rig.position).applyQuaternion(qi); a[0] = v.x; a[2] = v.z; return v.y; } return a[1]; } : null;
  const crash = f.state === 'ended' && g && f.outcome.kind !== 'midair';
  G.wing.set({ bl: c.bl, br: c.br, col: g ? (f.state === 'reserve' ? [0.95, 0.9] : g.col) : [0, 0], stall: g ? smooth(0.2, 0.9, g.stalled) : 0, inflate: crash ? 0.6 : Math.max(down ? 0 : 0.12, inf), ears: c.ears, t: G.time, shift: 0.2 * c.ws, floor });
  // Pilot: hangs under the wing in the air, stands upright on the ground.
  const near = air && f.agl < 14 || !air; G.stand += ((near ? 1 : 0) - G.stand) * Math.min(1, dt * 2.5); const sp = Math.hypot(f.vel[0], f.vel[2]), P = G.pilot.group;
  if (!air) G.stride += sp * dt * 2.3; P.position.set(...p); if (air) P.quaternion.set(...q); else { const u = attitude(f.heading, -0.12 * clamp(f.v / 4, -1, 1), 0); P.quaternion.set(...u); }
  const first = G.view === 1; G.pilot.pose({ bl: c.bl, br: c.br, ws: c.ws, stand: G.stand, stride: G.stride, speed: air ? 0 : clamp(sp / 4.5, 0, 1), bar: c.bar, wing: G.wing, up: air || f.psi > -1 ? 1 : 0.25 });
  G.pilot.head.visible = !first; G.pilot.body.visible = !first;
  const R = G.pilot.reserve; R.visible = f.state === 'reserve' && f.resT > 1 || f.outcome?.kind === 'reserve'; if (R.visible) { R.position.set(...p); R.scale.setScalar(smooth(1, 2.4, f.resT) * 0.9 + 0.1); G.wing.group.visible = true; }
  // Camera
  const C = G.cam, head = f.head; let vh = head; if (air && sp > 3) { const a = Math.atan2(f.vel[0], -f.vel[2]); vh = head + clamp(Math.atan2(Math.sin(a - head), Math.cos(a - head)), -0.6, 0.6) * 0.5; }
  if (C.yaw === null) { C.yaw = head; C.mix = air ? 1 : 0; } C.yaw += Math.atan2(Math.sin(vh - C.yaw), Math.cos(vh - C.yaw)) * Math.min(1, dt * (f.state === 'reserve' ? 0.3 : 1.9)); C.mix += ((air && !landed ? 1 : 0) - C.mix) * Math.min(1, dt * 0.9);
  const lookUp = G.keys.KeyC; C.up = (C.up || 0) + ((lookUp ? 1 : 0) - (C.up || 0)) * Math.min(1, dt * 6);
  if (!lookUp && !G.keys.dragging && air) { C.dyaw *= 1 - dt * 0.12; C.dpitch *= 1 - dt * 0.12; }
  if (first) {
    const e = V(0, 0.76, -0.04).applyQuaternion(P.quaternion).add(P.position), yaw = head + C.dyaw, pit = -0.13 - C.dpitch * 1.1 + C.up * 1.5, b = air && g ? g.bank * 0.45 : 0;
    cam.position.copy(e); cam.up.set(0, 1, 0); const d = V(Math.sin(yaw) * Math.cos(pit), Math.sin(Math.min(1.5, pit)), -Math.cos(yaw) * Math.cos(pit)); cam.lookAt(e.clone().add(d)); cam.rotateZ(-b); cam.fov = 74;
  } else {
    const ground = 1 - C.mix, yaw = C.yaw + C.dyaw + 0.62 * ground, D = 18.5 - 3.5 * ground, el = 0.13 + 0.12 * ground + C.dpitch - C.up * 0.32, tgt = V(p[0], p[1] + 3.4 - 0.7 * ground + C.up * 2, p[2]);
    cam.position.set(tgt.x - Math.sin(yaw) * Math.cos(el) * D, tgt.y + Math.sin(el) * D, tgt.z + Math.cos(yaw) * Math.cos(el) * D); const h = T.height(cam.position.x, cam.position.z) + 1.3; if (cam.position.y < h) cam.position.y = h; cam.up.set(0, 1, 0); cam.lookAt(tgt); cam.fov = 62;
  }
  cam.updateProjectionMatrix();
  if (G.askT > 0) G.askT -= dt; const mode = G.linesMode === 'ask' ? (G.askT > 0 ? 'full' : 'off') : G.linesMode;
  G.lines.update(dt, G.air, T, p, cam.position, mode); const w = G.air.w, cloud = w.wstar > 1.2 && !w.blue ? smooth(w.base + 15, w.base + 95, p[1]) : 0;
  G.world.update(G.air, dt * G.warp, G.time, cam, p, cloud);
}
function hud(dt) {
  const f = G.f, v = f.vel, vy = f.airborne ? v[1] : 0; G.climb += (vy - G.climb) * Math.min(1, dt * 2.2); const as = f.glider ? f.glider.airspeed : Math.max(0, f.ua);
  if (G.mode === 'fly') G.sound.update(as, G.climb, f.airborne, false);
  G.hudT = (G.hudT || 0) + dt; if (G.hudT > 0.1) {
    G.hudT = 0; $('vClimb').textContent = (G.climb >= 0.05 ? '+' : G.climb <= -0.05 ? '−' : '') + (U.us ? Math.round(Math.abs(G.climb) / FPM / 10) * 10 : Math.abs(G.climb).toFixed(1)); $('vAgl').textContent = (Math.max(0, f.agl) / U.pick(1, FT)).toFixed(!U.us && f.agl < 10 ? 1 : 0); $('vAlt').textContent = Math.round((f.y + G.terrain.asl) / U.pick(1, FT)); $('vGs').textContent = Math.round(Math.hypot(v[0], v[2]) * 3.6 / U.pick(1, MPH)); $('vAs').textContent = Math.round(as * 3.6 / U.pick(1, MPH));
    if (f.route) { const r = f.route[f.log.tp], o = r || f.lz, d = Math.hypot(o.x - f.p[0], o.z - f.p[2]), a = Math.atan2(o.x - f.p[0], -(o.z - f.p[2])) - f.head; $('navTo').textContent = r ? r.name.replace('the ', '') : 'landing'; $('navD').textContent = (d / 1000 / U.pick(1, MPH)).toFixed(1); $('navA').style.transform = `rotate(${(a * 57.2958).toFixed(0)}deg)`; }
    const h = clamp(Math.abs(G.climb) / 4, 0, 1) * 44, s = $('bar').style; s.height = h + '%'; s.top = G.climb > 0 ? 50 - h + '%' : '50%';
    const t = G.lesson.tasks(f), key = JSON.stringify(t); if (key !== G.taskKey) { G.taskKey = key; $('tasks').innerHTML = t.map(([a, b]) => `<p class="${b ? 'ok' : ''}">${esc(a)}</p>`).join(''); }
    G.radioT -= 0.1; const say = f.state !== 'ended' && G.lesson.coach?.(f); if (say !== G.said && (G.radioT <= 0 || f.agl < 3 && f.airborne)) { G.said = say; G.radioT = 1.6; if (say) { $('radio').textContent = byLean(say); } $('radio').className = say ? 'on' : ''; }
    if (!G.lesson.coach) $('radio').className = '';
    if (f.failed && f.t - f.failT < 0.3 && !G.lesson.coach) hint(f.failed === 'front' ? 'The wing overshot and fell in front of you. Dab the brakes as it comes up, then try again.' : 'The wing fell to one side. Step under the low side, then try again.', 6);
    if (f.airborne && f.log.air > 20 && G.air.w.wstar > 1.2 && !G.air.w.blue && f.y > G.air.w.base - 30) hint('You are being drawn into cloud. Leave the lift now: speed bar, big ears, fly out from under it.', 2);
  }
  if (G.hintT > 0) { G.hintT -= dt; if (G.hintT <= 0) hint('', 0); }
  if (!$('cam').hidden) { $('cam').dataset.cam = G.lean.state; $('camDot').style.transform = `translateX(${G.lean.value * 74}px)`; }
  { const t = G.lean.on ? { centre: 'Centring', on: 'Camera on', lost: 'No face' }[G.lean.state] : 'Weight'; if ($('midText').textContent !== t) { $('midText').textContent = t; $('mid').dataset.cam = G.lean.on ? G.lean.state : ''; } }
  const b = f.in; $('tl').firstElementChild.style.transform = `translateY(${b.bl * 82}px)`; $('tr').firstElementChild.style.transform = `translateY(${b.br * 82}px)`; $('ws').firstElementChild.style.transform = `translateX(${b.ws * 38}px)`; $('sb').firstElementChild.style.transform = `scaleX(${b.bar})`;
}
Object.assign(G, { setSite, begin, frame, sim, draw, hud, select, showMenu });
boot().catch(e => { console.error(e); G.mode = 'trouble'; showTrouble('The game could not start', ['Reload the page.', 'If it fails again, send the details below to whoever shared the game with you.'], e.message || String(e)); });
