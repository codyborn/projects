// The optional theory for each level, read inside the game. Content is in course/<level id>.js.
import { SCENES, PLACES } from './scenes.js';
import { U } from './units.js';

const $ = id => document.getElementById(id), esc = s => U.text(String(s)).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
const KEY = 'pg.course', DAY = 864e5, EMPTY = { done: {}, quiz: {}, qt: {}, rev: {}, set: {}, fin: {}, at: {}, pass: {} };
let P = { ...structuredClone(EMPTY) }; try { P = Object.assign(P, JSON.parse(localStorage.getItem(KEY)) || {}); } catch { /* storage is optional */ }
const save = () => { try { localStorage.setItem(KEY, JSON.stringify(P)); } catch { /* storage is optional */ } };

const COURSES = Object.fromEntries((window.COURSE || []).map(c => [c.id, c]));
const ALL = (window.COURSE || []).flatMap(c => c.lessons.map(l => ({ c, l }))), byId = Object.fromEntries(ALL.map(x => [x.l.id, x]));
// Every lesson teaches first. Its questions come last, together with those that go with a page's widget.
for (const { l } of ALL) l.quiz = l.quiz.concat(l.pages.filter(p => p.predict).map(p => ({ ...p.predict, hint: p.predict.hint || `Go back to "${p.title}" and try it there.` })));
const S = { course: null, view: null, page: 0, step: 0, bad: false, list: false, back: null, backName: '' };

export const lessonTitle = id => byId[id]?.l.title;
export const courseOf = id => byId[id]?.c.id;
export const hasCourse = id => !!COURSES[id];
// Where the reader stopped. P.at[lesson id] is [page, step, time] of a lesson that was begun and not finished; P.at['final:' + course id] is a final check with some answers.
const finOK = c => c.final.every((q, i) => P.fin[c.id + ':' + i]?.[0] === q.answer), passed = c => !!P.pass[c.id] || finOK(c);
const stops = c => [...c.lessons.filter(l => P.at[l.id] && !P.done[l.id]).map(l => ({ c, view: l.id, title: l.title, page: Math.min(P.at[l.id][0], pagesOf(l).length - 1) + 1, of: pagesOf(l).length, time: P.at[l.id][2] })), ...(P.at['final:' + c.id] && !passed(c) ? [{ c, view: 'final', title: 'Final check', time: P.at['final:' + c.id][2] }] : [])].sort((a, b) => b.time - a.time);
// The state of a level's theory. lessons: 0 not begun, 1 begun, 2 done. stop: the place to go on from. next: what opens otherwise.
export function progress(id) { const c = COURSES[id], l = c.lessons.find(l => !P.done[l.id]); return { lessons: c.lessons.map(l => P.done[l.id] ? 2 : P.at[l.id] ? 1 : 0), done: c.lessons.filter(l => P.done[l.id]).length, of: c.lessons.length, passed: passed(c), stop: stops(c)[0], next: l ? l.id : passed(c) ? c.lessons[0].id : 'final' }; }
// The most recent unfinished lesson of any level.
export const lastStop = () => Object.values(COURSES).flatMap(stops).sort((a, b) => b.time - a.time)[0];
// Keeps the place. The very start of a lesson is not worth keeping, and neither is a place in a finished one.
function keep() {
  const c = S.course, fin = S.view === 'final', key = fin ? 'final:' + c.id : S.view, n = fin ? c.final.filter((q, i) => P.fin[c.id + ':' + i]).length : 0;
  if (fin ? n && n < c.final.length : !P.done[S.view] && (S.page || S.step)) P.at[key] = [S.page, S.step, Date.now()]; else delete P.at[key];
  save();
}
export const isOpen = () => !$('study').hidden;

// fly() starts the level, or is null while the level is locked. back: where the back sign leads.
export function openCourse(id, { lesson, back, backName, fly, stage, need }) {
  S.stage = stage; S.need = need;   S.course = COURSES[id]; S.back = back; S.backName = backName; S.fly = fly; $('study').hidden = false;
  const p = progress(id); go(lesson || p.stop?.view || p.next);
}
const leave = () => { S.stage?.close(); $('study').hidden = true; $('study').className = ''; $('page').innerHTML = ''; };
export function closeCourse() { leave(); S.back?.(); }

// ---------- Questions ----------
// quiz: a miss gives a hint, a second miss the answer. rev and fin: one try.
const tries = (kind, id) => (kind === 'quiz' ? P.quiz[id] : kind === 'rev' ? P.set[S.view]?.items.find(i => i.id === id)?.a : P.fin[id]) || [];
function question(q, kind, id, tag) {
  const t = tries(kind, id), last = t[t.length - 1], over = t.length > 0 && (last === q.answer || kind !== 'quiz' || t.length > 1), ok = last === q.answer;
  const say = ok ? (t.length > 1 ? 'Right on the second try.' : 'Correct.') : 'Not quite. The answer is marked.';
  return `<div class="q" data-kind="${kind}" data-q="${esc(id)}">${tag ? `<p class="tag">${esc(tag)}</p>` : ''}<p class="ask">${esc(q.q)}</p>` +
    q.options.map((o, i) => `<button class="opt${over && i === q.answer ? ' right' : t.includes(i) ? ' wrong' : ''}" data-o="${i}"${over || t.includes(i) ? ' disabled' : ''}>${esc(o)}</button>`).join('') +
    (over ? `<p class="why${ok ? '' : ' miss'}" role="status"><b>${say}</b> ${esc(q.why)}</p>` : t.length ? `<p class="why hint" role="status"><b>Not quite. Hint:</b> ${esc(q.hint)}</p>` : '') + '</div>';
}
function answer(kind, id, o) {
  if (kind === 'quiz') {
    P.quiz[id] = tries('quiz', id).concat(o); const l = byId[S.view].l; // the last answer on a lesson's last page finishes it
    if (S.page === pagesOf(l).length - 1 && l.quiz.every((q, i) => { const t = tries('quiz', l.id + ':' + i); return t.length > 1 || t[0] === q.answer; })) finishLesson(l);
  }
  else if (kind === 'rev') { const it = P.set[S.view].items.find(i => i.id === id); it.a = [o]; P.rev[id] = { at: Date.now(), ok: o === byId[id].l.quiz[it.qi].answer }; }
  else { P.fin[id] = [o]; const c = S.course; if (finOK(c)) c.lessons.forEach(finishLesson); }
  keep();
}
const finishLesson = l => { delete P.at[l.id]; if (!P.done[l.id]) { P.done[l.id] = true; P.qt[l.id] = Date.now(); } };
// Up to two questions from lessons finished earlier: due after half a day, then daily, then every four days once recalled. Fixed for the day.
function review(cur) {
  const day = new Date().toDateString(), now = Date.now(); if (P.set[cur]?.day === day) return P.set[cur].items;
  const items = ALL.filter(({ l }) => l.id !== cur && P.done[l.id] && now - (P.qt[l.id] || 0) > DAY / 2).map(({ l }) => ({ l, r: P.rev[l.id] }))
    .filter(({ r }) => !r || now - r.at > (r.ok ? 4 : 1) * DAY).sort((a, b) => (a.r?.ok ? 1 : 0) - (b.r?.ok ? 1 : 0) || (a.r?.at || 0) - (b.r?.at || 0)).slice(0, 2)
    .map(({ l }) => ({ id: l.id, qi: Math.floor(now / DAY) % l.quiz.length }));
  P.set[cur] = { day, items }; save(); return items;
}

// ---------- Views ----------
function signs() {
  const c = S.course, ok = passed(c), mid = Object.fromEntries(stops(c).map(x => [x.view, x]));
  $('studyTitle').textContent = c.title;
  $('studySigns').innerHTML = `<button class="sign back" data-go="back"><b>${esc(S.backName)}</b></button>` +
    c.lessons.map(l => `<button class="sign${P.done[l.id] ? ' done' : ''}" data-go="${l.id}" aria-current="${S.view === l.id}"><b>${esc(l.title)}</b><em>${P.done[l.id] ? 'Done' : mid[l.id] ? `Page ${mid[l.id].page} of ${mid[l.id].of}` : l.minutes + ' min'}</em></button>`).join('') +
    `<button class="sign${ok ? ' done' : ''}" data-go="final" aria-current="${S.view === 'final'}"><b>Final check</b><em>${ok ? 'Passed' : c.final.length + ' questions'}</em></button>` + U.html();
}
// Without a page, a lesson opens where it was left.
function go(view, page, last = false) {
  const at = page === undefined && view !== 'final' && !P.done[view] && P.at[view] || [page || 0, 0];
  S.view = view; S.page = view === 'final' ? 0 : Math.min(at[0], pagesOf(byId[view].l).length - 1); S.bad = false; S.list = false; const sc = scene(), end = sc && !sc.spot ? sc.steps.length - 1 : 0; S.step = last ? end : Math.min(at[1], end); S.spot = null; keep();
  const show = () => { signs(); draw(); $('page').scrollTop = 0; $('study').scrollTop = 0; $('pageTitle').focus({ preventScroll: true }); }; sc ? S.need(PLACES[sc.place].site, show) : show();
}
// A lesson's pages, in order: what it teaches, what to remember, the questions, and for some a last check in 3D.
const pagesOf = l => [...l.pages, { title: 'To remember', kind: 'recap' }, { title: 'Check yourself', kind: 'quiz' }, ...(l.spot ? [{ title: 'Find the fault', scene: l.spot }] : [])];
const scene = () => S.view === 'final' ? null : SCENES[pagesOf(byId[S.view].l)[S.page]?.scene];
const nav = (left, right) => `<div class="row pagenav">${left}<span></span>${right}</div>`;
const btn = (act, label, cls = '') => `<button data-act="${act}" class="${cls}">${label}</button>`;

function draw() {
  const c = S.course, box = $('page'); let h;
  if (S.view === 'final') {
    const got = c.final.map((q, i) => P.fin[c.id + ':' + i]?.[0]), all = got.every(a => a !== undefined), right = c.final.filter((q, i) => got[i] === q.answer).length, weak = c.lessons.filter(l => c.final.some((q, i) => q.covers.includes(l.id) && got[i] !== q.answer));
    h = `<h2 id="pageTitle" tabindex="-1">Final check</h2><p class="lead">One try for each question. If you already know this, pass it to skip the lessons.</p>` + c.final.map((q, i) => question(q, 'fin', c.id + ':' + i)).join('');
    if (all) h += `<div class="sum"><b>${right} of ${got.length} right.</b> ${weak.length ? 'Look again at ' + weak.map(l => `<button class="link" data-go="${l.id}">${esc(l.title)}</button>`).join(', ') + '.' : 'You passed. All the lessons for this level are marked done.'}</div>`;
    h += nav(all ? btn('retake', 'Try again') : '', S.fly ? btn('fly', 'Fly this level', all && !weak.length ? 'go' : '') : '');
  } else {
    const l = byId[S.view].l, all = pagesOf(l), n = all.length, i = S.page, p = all[i], sc = scene(), dots = all.map((_, k) => `<button data-page="${k}" class="${k === i ? 'on' : k < i ? 'seen' : ''}" aria-label="Page ${k + 1} of ${n}"${k === i ? ' aria-current="page"' : ''}></button>`).join('');
    h = (sc ? `<div class="topbar"><button data-go="back">${esc(S.backName)}</button><button data-act="list" aria-expanded="${S.list}">Lessons</button></div>` : '') + `<div class="pagehead"><p>${esc(l.title)}</p><div class="dots">${dots}</div></div><h2 id="pageTitle" tabindex="-1">${esc(p.title)}</h2>`;
    if (sc) h += sc.spot ? spotCard() : stepList(sc);
    else if (p.kind === 'quiz') {
      h += l.quiz.map((q, k) => question(q, 'quiz', l.id + ':' + k)).join('');
      const rv = review(l.id); if (rv.length) h += '<h3>From earlier lessons</h3>' + rv.map(it => question(byId[it.id].l.quiz[it.qi], 'rev', it.id, byId[it.id].l.title)).join('');
    } else if (p.kind === 'recap') h += `<p class="line">${esc(l.recapLine)}</p><ul>${l.recap.map(r => `<li>${esc(r)}</li>`).join('')}</ul>`;
    else { const fig = p.figure ? window.Figures[p.figure]() : ''; h += `<div class="split${fig ? '' : ' one'}"><div class="prose">${U.text(p.body)}</div>${fig}</div>` + (p.widget ? `<section class="widget" aria-label="${esc(window.Widgets.titles[p.widget])}"><div id="widget"></div></section>` : ''); }
    const k = c.lessons.indexOf(l), next = c.lessons[k + 1];
    h += nav(i > 0 || S.step > 0 ? btn('prev', 'Back') : '', i < n - 1 ? btn('next', 'Next', 'go') : (S.fly ? btn('fly', 'Fly this level') : '') + btn('done', next ? 'Next lesson' : 'Final check', 'go'));
  }
  const sc = scene(); $('study').className = sc ? 'stage' + (S.list ? ' list' : '') : ''; box.innerHTML = h; window.Figures.decorate(box);
  if (sc) { const G = S.stage, id = pagesOf(byId[S.view].l)[S.page].scene; if (!G.on || G.id !== id) G.open(id, S.step); sc.spot ? spotView() : (G.i !== S.step || G.bad !== S.bad) && G.go(S.step, S.bad); } else S.stage?.close();
  const w = $('widget'); if (w) window.Widgets[byId[S.view].l.pages[S.page].widget](w);
}
// The steps of a 3D page. The open one shows its text, and the button that replays it going wrong.
function stepList(sc) {
  return '<ol class="steps">' + sc.steps.map((x, k) => { const on = k === S.step; return `<li class="${on ? 'on' : ''}"><button data-n="${x.icon || k + 1 - sc.steps.slice(0, k).filter(y => y.icon).length}" data-step="${k}"${on ? ' aria-current="step"' : ''}>${esc(x.name)}</button>${on ? `<div class="say${S.bad ? ' bad' : ''}" role="status"><p>${esc(S.bad ? x.bad.text : x.text)}</p>${x.bad ? btn('bad', S.bad ? 'See it done right' : 'See what goes wrong', S.bad ? '' : 'wrong') : ''}</div>` : ''}</li>`; }).join('') + '</ol>';
}

// ---------- Find the fault ----------
// Three pilots, one after the other. Each has one fault, or none. The faults are the steps of the safety check.
const PARTS = [['helmet', 'Helmet', 2], ['legs', 'Leg straps', 3], ['chest', 'Chest strap', 4], ['reserve', 'Reserve handle', 5], ['biner', 'Carabiners', 6]];
function spotNew() { const last = S.spot?.used || [], pool = ['helmet', 'legs', 'chest', 'reserve', 'biner', ''].filter(x => !last.includes(x)), f = pool[Math.floor(Math.random() * pool.length)]; S.spot = { fault: f, used: [...last, f], n: (S.spot?.n || 0) + 1, right: S.spot?.right || 0, look: '', seen: [], end: '' }; }
function spotCard() {
  if (!S.spot) spotNew(); const z = S.spot, part = PARTS.find(x => x[0] === z.look), f = PARTS.find(x => x[0] === z.fault);
  if (z.end === 'all') return `<div class="sum" role="status"><b>${z.right} of 3 right.</b> ${z.right === 3 ? 'You check like a careful pilot.' : 'Try again, and look at every part before you decide.'}</div><div class="row">${btn('spotagain', 'Try three more')}</div>`;
  if (z.end) return `<p class="tag">Pilot ${z.n} of 3</p><div class="say${z.end === 'right' ? '' : ' bad'}" role="status"><p><b>${z.end === 'right' ? 'Correct.' : 'Not this time.'}</b> ${esc(f ? (z.end === 'right' ? `${f[1]}. This is what you prevented.` : `The fault was here: ${f[1].toLowerCase()}. This is what happens.`) : z.end === 'right' ? 'Nothing was wrong. This pilot is ready.' : 'Nothing was wrong with this pilot.')}</p>${f ? `<p>${esc(SCENES.k2.steps[f[2]].bad.text)}</p>` : ''}</div><div class="row">${btn('spotnext', z.n < 3 ? 'Next pilot' : 'See your result', 'go')}</div>`;
  return `<p class="tag">Pilot ${z.n} of 3</p><p>This pilot wants to launch. Look at each part. Find the fault, or clear the pilot to fly.</p><div class="parts">${PARTS.map(([k, n]) => `<button data-part="${k}" aria-pressed="${k === z.look}">${n}${z.seen.includes(k) ? '<span> looked</span>' : ''}</button>`).join('')}</div><div class="row">${btn('spotbad', part ? `${part[1]}: this is wrong` : 'Pick a part to look at', 'wrong').replace('>', part ? '>' : ' disabled>')}${btn('spotok', 'Nothing is wrong')}</div>`;
}
function spotView() {
  const z = S.spot, G = S.stage, f = PARTS.find(x => x[0] === z.fault), p = PARTS.find(x => x[0] === z.look), kit = z.fault ? { [z.fault]: true } : {}, K = SCENES.k2.steps, still = (o) => { K[1].act(o); o.kit = kit; };
  const key = [z.n, z.look, z.end].join(); if (z.key === key) return; z.key = key;
  G.sc.steps[0] = z.end && z.end !== 'all' && f ? { ...K[f[2]].bad } : { cam: p ? K[p[2]].cam : K[0].cam, act: still, tags: [] }; G.go(0);
}

$('study').addEventListener('click', e => {
  const b = e.target.closest('button'); if (!b) return; const d = b.dataset, q = b.closest('.q');
  if (d.go === 'back') return closeCourse();
  if (d.go) return go(d.go);
  if (d.page) return go(S.view, +d.page);
  if (d.step) return toStep(+d.step);
  if (d.part) { const z = S.spot; z.look = d.part; if (!z.seen.includes(d.part)) z.seen.push(d.part); draw(); $('page').querySelector(`[data-part=${d.part}]`).focus({ preventScroll: true }); return; }
  if (/^spot/.test(d.act || '')) { const z = S.spot, guess = d.act === 'spotbad' ? z.look : ''; if (d.act === 'spotagain') S.spot = null; else if (d.act === 'spotnext') { if (z.n < 3) spotNew(); else z.end = 'all'; } else { z.end = guess === z.fault ? 'right' : 'miss'; if (z.end === 'right') z.right++; } draw(); $('page').querySelector('.go')?.focus({ preventScroll: true }); return; }
  if (d.act === 'bad') { S.bad = !S.bad; draw(); $('page').querySelector('[data-act=bad]').focus({ preventScroll: true }); return; }
  if (d.act === 'list') { S.list = !S.list; $('study').classList.toggle('list', S.list); b.setAttribute('aria-expanded', S.list); return; }
  if (d.o && q) { const id = q.dataset.q, kind = q.dataset.kind; answer(kind, id, +d.o); const y = $('page').scrollTop, ys = $('study').scrollTop; signs(); draw(); $('page').scrollTop = y; $('study').scrollTop = ys; const n = $('page').querySelector(`.q[data-kind="${kind}"][data-q="${CSS.escape(id)}"]`); (n.querySelector('.opt:not(:disabled)') || $('page').querySelector('.q .opt:not(:disabled)') || $('page').querySelector('.pagenav .go'))?.focus({ preventScroll: true }); return; }
  const sc = scene();
  if (d.act === 'next') return sc && S.step < sc.steps.length - 1 ? toStep(S.step + 1) : go(S.view, S.page + 1);
  if (d.act === 'prev') return S.step > 0 ? toStep(S.step - 1) : go(S.view, S.page - 1, true);
  if (d.act === 'done') { const c = S.course, l = byId[S.view].l; finishLesson(l); save(); go(c.lessons[c.lessons.indexOf(l) + 1]?.id || 'final'); }
  if (d.act === 'retake') { if (finOK(S.course)) P.pass[S.course.id] = true; S.course.final.forEach((q, i) => delete P.fin[S.course.id + ':' + i]); save(); go('final'); }
  if (d.act === 'fly') { if (S.view !== 'final') { finishLesson(byId[S.view].l); save(); } leave(); S.fly(); }
});
function toStep(k) { S.step = k; S.bad = false; keep(); draw(); const on = $('page').querySelector('.steps .on'); on?.scrollIntoView({ block: 'nearest' }); $('page').querySelector('.pagenav .go').focus({ preventScroll: true }); }
$('tags').addEventListener('click', e => { const b = e.target.closest('[data-step]'); if (b) toStep(+b.dataset.step); });
addEventListener('keydown', e => { if (e.code === 'Escape' && isOpen()) { e.preventDefault(); closeCourse(); } });

// A change of units redraws the page, and the labels of a 3D scene without restarting it.
addEventListener('units', () => { if (!isOpen()) return; const y = $('page').scrollTop; signs(); draw(); $('page').scrollTop = y; if (S.stage?.on) S.stage.tags(S.stage.sh.tags || []); });

// Which lesson explains a line of the debrief.
export function lessonFor(note, text) {
  if (note === 'Touchdown') return /Heavy/.test(text) ? 'h5' : null;
  if (note === 'What happened') return /water landing/.test(text) ? 'c4' : null;
  return { 'Mini wing': 'a4', Direction: 'h2', Accuracy: 'g3', 'Launch wind': 'd1', Collapses: 't3', Stall: 'h3', 'Lee side': 'r2', Spiral: 't4', Traffic: 'r4', Reserve: 't5', 'Wrong call': 'd2', 'Too cautious': 'd1' }[note] || null;
}
