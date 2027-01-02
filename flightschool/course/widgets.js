/* Widget library for the course. Every widget is a function (root) that builds its own
   DOM inside root and wires its inputs. */
(function () {
  'use strict';
  const W = (window.Widgets = {});
  const T = (x) => window.t(x), TF = (x, v) => window.tf(x, v), TN = (n, f) => window.tn(n, f);
  // R marks a label that is already translated (built with TF) so the helpers do not look it up again
  const R = (s) => ({ raw: s }), L = (x) => (x && x.raw !== undefined ? x.raw : T(x));

  /* ---------- math helpers ---------- */
  const clamp = (v, a, b) => Math.min(b, Math.max(a, v));
  const fmt = (n, d) => {
    if (!isFinite(n)) return 'n/a';
    if (d === undefined) d = Math.abs(n) >= 1000 ? 0 : Math.abs(n) >= 10 ? 2 : 4;
    return n.toLocaleString('en-US', { minimumFractionDigits: d, maximumFractionDigits: d });
  };
  const usd = (n) => '$' + fmt(n, 0);
  const bps = (n) => fmt(n, 2) + ' bps';
  const el = (tag, attrs, children) => {
    const e = document.createElement(tag);
    if (attrs) for (const k in attrs) {
      if (k === 'class') e.className = attrs[k];
      else if (k === 'html') e.innerHTML = attrs[k];
      else if (k === 'text') e.textContent = attrs[k];
      else e.setAttribute(k, attrs[k]);
    }
    if (children) children.forEach((c) => c && e.appendChild(typeof c === 'string' ? document.createTextNode(c) : c));
    return e;
  };
  // The value is always metric. In US units the steps are whole US units.
  const slider = (id, label, min0, max0, step0, value0, fmtFn) => {
    const { min, max, step, value } = window.Units.grid(fmtFn, min0, max0, step0, value0);
    const out = el('output', { class: 'wv', for: id });
    const inp = el('input', { type: 'range', id, min, max, step, value });
    const wrap = el('label', { class: 'wslider', for: id }, [el('span', { class: 'wl', text: L(label) }), inp, out]);
    const render = () => { out.textContent = fmtFn ? fmtFn(+inp.value) : inp.value; };
    inp.addEventListener('input', render); render();
    return { wrap, inp, render };
  };
  const seg = (id, label, options, value) => {
    const wrap = el('div', { class: 'wseg', role: 'group', 'aria-label': T(label) });
    wrap.appendChild(el('span', { class: 'wl', text: L(label) }));
    const btns = options.map((o) => el('button', { type: 'button', class: 'wsegb' + (o.v === value ? ' on' : ''), 'data-v': o.v, id: id + '-' + o.v, text: T(o.l) }));
    btns.forEach((b) => wrap.appendChild(b));
    const api = { wrap, value, onchange: null };
    btns.forEach((b) => b.addEventListener('click', () => {
      api.value = b.dataset.v; btns.forEach((x) => x.classList.toggle('on', x === b)); api.onchange && api.onchange(api.value);
    }));
    return api;
  };
  const stat = (label, valueHtml, cls) => el('div', { class: 'wstat' + (cls ? ' ' + cls : '') }, [el('span', { class: 'wsl', text: L(label) }), el('span', { class: 'wsv', html: valueHtml })]);
  const note = (html) => el('details', { class: 'wnote' }, [el('summary', { text: T('How to read this widget') }), el('p', { html: T(html) })]);

  /* ---------- svg chart helper (to scale) ---------- */
  // xu and yu name the metric unit of an axis, xus and yus its range in US units.
  const scaled = (o) => {
    const U = window.Units, k = (u) => (U.us && u ? U[u].k : 1), kx = k(o.xu), ky = k(o.yu); if (kx === 1 && ky === 1) return o;
    const r = { ...o, series: o.series.map((s) => ({ ...s, pts: s.pts.map((p) => [p[0] / kx, p[1] / ky]) })), marks: (o.marks || []).map((m) => ({ ...m, x: m.x === undefined ? m.x : m.x / kx, y: m.y === undefined ? m.y : m.y / ky })) };
    if (kx !== 1) { [r.xmin, r.xmax] = o.xus; r.xfmt = (v) => fmt(v, 0); }
    if (ky !== 1) { [r.ymin, r.ymax] = o.yus; r.yfmt = (v) => fmt(v, 0); }
    return r;
  };
  function lineChart(opts) {
    opts = scaled(opts);
    const w = opts.width || 560, h = opts.height || 220, pad = { l: 56, r: opts.xus && window.Units.us ? 26 : 16, t: 14, b: 34 };
    const xs = opts.series.flatMap((s) => s.pts.map((p) => p[0]));
    const ys = opts.series.flatMap((s) => s.pts.map((p) => p[1]));
    const xmin = opts.xmin !== undefined ? opts.xmin : Math.min(...xs), xmax = opts.xmax !== undefined ? opts.xmax : Math.max(...xs);
    let ymin = opts.ymin !== undefined ? opts.ymin : Math.min(...ys), ymax = opts.ymax !== undefined ? opts.ymax : Math.max(...ys);
    if (ymax === ymin) { ymax = ymin + 1; }
    const X = (v) => pad.l + ((v - xmin) / (xmax - xmin)) * (w - pad.l - pad.r);
    const Y = (v) => h - pad.b - ((Math.min(ymax, Math.max(ymin, v)) - ymin) / (ymax - ymin)) * (h - pad.t - pad.b);
    const svg = document.createElementNS('http://www.w3.org/2000/svg', 'svg');
    svg.setAttribute('viewBox', `0 0 ${w} ${h}`); svg.setAttribute('class', 'wchart'); svg.setAttribute('role', 'img');
    svg.setAttribute('aria-label', T(opts.label || 'chart'));
    const g = (tag, a) => { const n = document.createElementNS('http://www.w3.org/2000/svg', tag); for (const k in a) n.setAttribute(k, a[k]); svg.appendChild(n); return n; };
    // grid + ticks
    const nt = 4;
    for (let i = 0; i <= nt; i++) {
      const yv = ymin + ((ymax - ymin) * i) / nt, xv = xmin + ((xmax - xmin) * i) / nt;
      g('line', { x1: pad.l, x2: w - pad.r, y1: Y(yv), y2: Y(yv), class: 'cgrid' });
      const ty = g('text', { x: pad.l - 6, y: Y(yv) + 4, class: 'ctick', 'text-anchor': 'end' }); ty.textContent = (opts.yfmt || fmt)(yv);
      const tx = g('text', { x: X(xv), y: h - pad.b + 16, class: 'ctick', 'text-anchor': 'middle' }); tx.textContent = (opts.xfmt || fmt)(xv);
    }
    g('line', { x1: pad.l, x2: pad.l, y1: pad.t, y2: h - pad.b, class: 'caxis' });
    g('line', { x1: pad.l, x2: w - pad.r, y1: h - pad.b, y2: h - pad.b, class: 'caxis' });
    if (opts.xlabel) { const t = g('text', { x: (pad.l + w - pad.r) / 2, y: h - 4, class: 'clabel', 'text-anchor': 'middle' }); t.textContent = T(opts.xlabel); }
    if (opts.ylabel) { const t = g('text', { x: pad.l + 4, y: pad.t + 10, class: 'pl clabel' }); t.textContent = T(opts.ylabel); }
    opts.series.forEach((s) => {
      if (s.area) {
        const d = s.pts.map((p, i) => (i ? 'L' : 'M') + X(p[0]) + ' ' + Y(p[1])).join(' ') + ` L${X(s.pts[s.pts.length - 1][0])} ${Y(ymin)} L${X(s.pts[0][0])} ${Y(ymin)} Z`;
        g('path', { d, class: 'carea ' + (s.cls || '') });
      }
      const d = s.pts.map((p, i) => (i ? 'L' : 'M') + X(p[0]) + ' ' + Y(p[1])).join(' ');
      g('path', { d, class: 'cline ' + (s.cls || ''), fill: 'none' });
    });
    (opts.marks || []).forEach((m) => {
      if (m.x !== undefined && m.y === undefined) g('line', { x1: X(m.x), x2: X(m.x), y1: pad.t, y2: h - pad.b, class: 'cmark ' + (m.cls || '') });
      else { g('circle', { cx: X(m.x), cy: Y(m.y), r: 5, class: 'cdot ' + (m.cls || '') }); }
      if (m.label) { const t = g('text', { x: X(m.x) + 8, y: (m.y !== undefined ? Y(m.y) : pad.t + 12) - 8, class: 'pl clabel ' + (m.cls || '') }); t.textContent = T(m.label); }
    });
    setTimeout(() => { if (window.Figures && window.Figures.decorate && svg.isConnected) window.Figures.decorate(svg); }, 0);
    return svg;
  }

  W._chart = lineChart; // reusable to-scale line chart: lineChart({series:[{pts:[[x,y]],cls}], label, xfmt, yfmt})

  /* ---------- course widgets ----------
     Each widget is W.<id> = function (root) { ... } that builds its own DOM in root.
     Register a short reader-facing title for each in W.titles; the lesson page shows it. */
  W.titles = {
    w_preflight: 'What a skipped step can cost', w_inflate: 'Wind and inflation method', w_kite: 'What the wing does, what you do',
    w_glide: 'Reach in still air', w_ground: 'Airspeed and ground speed', w_brake: 'Brake, speed and sink', w_flare: 'Where the flare starts',
    w_turn: 'Bank, radius and load', w_speed: 'Glide over the ground', w_final: 'Length of final', w_ridge: 'Lift against sink',
    w_rotor: 'Rough air behind an obstacle', w_crab: 'Crab angle', w_row: 'Who gives way', w_centre: 'Climb around one circle',
    w_active: 'Timing the brake', w_incident: 'Problem and first move', w_reserve: 'Seconds to the ground', w_limits: 'P2 wind limits',
    w_storm: 'Time until the outflow', w_gradient: 'Wind by height', w_clear: 'Cloud and visibility minimums', w_plan: 'Height left at the field',
    w_edge: 'Ground speed at the cliff edge', w_gap: 'Height after the crossing', w_topland: 'Cue and response on a top landing', w_water: 'What each kind of water does',
    w_class: 'Wing classes and their pilots', w_bar: 'Glide on the speed bar', w_barcue: 'Feel and first move', w_devil: 'Dust devil and first move',
    w_stf: 'Best speed between climbs', w_leave: 'Height for a long glide', w_thin: 'Speed in thin air', w_load: 'Wing area, speed and energy',
    w_snow: 'Snow problems', w_valley: 'Forward speed in a valley wind', w_time: 'Time and distance on final',
  };

  /* Illustrative school wing: trim 38 km/h, slowest sink at a third of brake travel, stall at full travel. */
  const TRIM = 38, wingSpeed = (b) => TRIM - 16 * b, wingSink = (b) => 1.1 + 1.1 * (b - 0.3) ** 2 + 3 * Math.max(0, b - 0.66) ** 2;
  const POL = { slow: { v: wingSpeed(0.33), s: wingSink(0.33) }, trim: { v: TRIM, s: wingSink(0) }, bar: { v: 44, s: 1.6 } };
  const rad = (d) => (d * Math.PI) / 180;
  const ctl = (...x) => el('div', { class: 'wctl' }, x.map((c) => c.wrap));
  const live = (root, inputs, render) => { inputs.forEach((c) => { if (c.inp) c.inp.addEventListener('input', render); else c.onchange = render; }); render(); };
  const stats = () => el('div', { class: 'wstats' });
  const put = (box, items) => { box.innerHTML = ''; box.append(...items); };
  const { kmh, m: metres, ms, km, kg, c: degrees, flare: low, rate, fine, far } = window.Units, pick = (a, b) => window.Units.pick(a, b);
  // The P2 limits: 12 mph steady and 15 mph in gusts. In metric the lessons round them to 19 and 24 km/h.
  const STEADY = () => pick(19, 19.32), GUST = () => pick(24, 24.15);
  const along = (x) => (Math.abs(x) < 0.01 ? T('still air') : x < 0 ? kmh(-x) + ' tail' : kmh(x) + ' head'); Object.assign(along, { k: kmh.k, steps: kmh.steps });
  const chartBox = () => el('div', { class: 'wchartbox' });
  /* A chooser: one option at a time, each with two or three labelled facts. */
  function chooser(root, id, label, rows, noteText) {
    const s = seg(id, label, rows.map((r, i) => ({ v: String(i), l: r.l })), '0'), out = stats();
    root.append(ctl(s), out, note(noteText));
    live(root, [s], () => put(out, rows[+s.value].facts.map(([k, v, c]) => stat(k, T(v), c))));
  }

  W.w_preflight = function (root) {
    const steps = [
      ['Wing laid out, lines free', 'A knot or a caught line can turn the wing hard at launch'],
      ['Helmet on', 'A fall or a drag on the ground hits your head'],
      ['Leg straps closed', 'You can slip out of the harness after launch'],
      ['Chest strap closed', 'The harness opens and becomes unstable'],
      ['Reserve pin and handle', 'The reserve can open by accident, or not at all'],
      ['Risers straight, carabiners locked', 'Brakes work crossed, or a riser comes free'],
      ['Wind and airspace clear', 'You launch into a gust or another pilot'],
    ];
    const box = el('div', { class: 'wflags' }), out = el('div', { class: 'wtable' }), sum = stats();
    const cbs = steps.map(([l], i) => { const c = el('input', { type: 'checkbox', id: 'pf-' + i }); box.appendChild(el('label', { class: 'wflag', for: 'pf-' + i }, [c, T(l)])); return c; });
    root.append(el('div', { class: 'wctl' }, [box]), sum, out, note('Each unticked step shows one likely consequence. The list is a summary, so follow the checklist in your own wing and harness manuals.'));
    const render = () => {
      const miss = steps.filter((s, i) => !cbs[i].checked);
      put(sum, [stat('Checked', (steps.length - miss.length) + ' / ' + steps.length), stat('Decision', T(miss.length ? 'Not ready to launch' : 'Ready to raise the wing'), miss.length ? 'warn' : 'ok')]);
      out.innerHTML = '<table><tbody>' + miss.map((s) => `<tr><td>${T(s[0])}</td><td>${T(s[1])}</td></tr>`).join('') + '</tbody></table>';
    };
    cbs.forEach((c) => c.addEventListener('change', render)); render();
  };

  W.w_inflate = function (root) {
    const v = slider('inf-v', 'Steady wind', 0, 30, 1, 6, kmh), out = stats();
    root.append(ctl(v), out, note('The switch between methods is a guide, not a fixed number. It depends on the wing, the slope and your training. The 19 km/h line is the P2 steady wind limit.'));
    live(root, [v], () => {
      const w = +v.inp.value;
      const m = w < 8 ? ['Forward', 'You make the airflow by walking and running'] : w < 13 ? ['Forward or reverse', 'Either can work, so use the one you have practised'] : w <= STEADY() ? ['Reverse', 'Face the wing and be ready to step towards it'] : ['Stay packed up', 'Above the P2 steady wind limit'];
      put(out, [stat('Method', T(m[0]), w > STEADY() ? 'warn' : 'hi'), stat('Watch for', T(m[1])), stat('Force on the wing, compared with 10 km/h', fmt((w / 10) ** 2, 1) + '×')]);
    });
  };

  W.w_kite = (root) => chooser(root, 'kite-s', 'The wing is', [
    { l: 'Leaning left', facts: [['Do this', 'Step left, under the low side', 'ok'], ['Then', 'A little brake on the high side if it still leans'], ['Wrong reflex', 'Pulling away to the right', 'warn']] },
    { l: 'Surging ahead', facts: [['Do this', 'Brief brake on both sides', 'ok'], ['Then', 'Walk forward to stay under it'], ['Wrong reflex', 'Standing still and watching', 'warn']] },
    { l: 'Dropping back', facts: [['Do this', 'Hands up and move forward', 'ok'], ['Then', 'A light pull on the A risers'], ['Wrong reflex', 'Pulling brake to feel pressure', 'warn']] },
    { l: 'Pulling hard', facts: [['Do this', 'Stall it with brakes or rear risers', 'ok'], ['Then', 'Run towards it to unload the lines'], ['Wrong reflex', 'Leaning back against it', 'warn']] },
  ], 'Left and right are from your own view with your back to the wing, looking into the wind. When you face the wing, step to the side where you see it falling.');

  W.w_glide = function (root) {
    const h = slider('gl-h', 'Height above the landing', 20, 600, 10, 300, metres), g = slider('gl-g', 'Glide ratio', 4, 10, 0.5, 8, (x) => fmt(x, 1) + ' : 1'), out = stats(), c = chartBox();
    root.append(ctl(h, g), out, c, note('Distance = height × glide ratio, in still air. Wind, lift and sink all change the result, which is why a plan keeps height in reserve.'));
    live(root, [h, g], () => {
      const H = +h.inp.value, G = +g.inp.value;
      put(out, [stat('Reach', metres(H * G), 'hi'), stat('Time in the air at 1.2 m/s sink', fmt(H / 1.2 / 60, 1) + ' min')]);
      c.replaceChildren(lineChart({ height: 180, xmin: 0, xmax: 6000, ymin: 0, ymax: 600, xu: 'm', yu: 'm', xus: [0, 20000], yus: [0, 2000], label: 'Height against distance', xlabel: 'distance, m', ylabel: 'height, m', xfmt: (x) => fmt(x, 0), yfmt: (x) => fmt(x, 0), series: [{ pts: [[0, H], [H * G, 0]], area: true }] }));
    });
  };

  W.w_ground = function (root) {
    const d = seg('gs-d', 'You fly', [{ v: 'into', l: 'Into the wind' }, { v: 'with', l: 'With the wind' }], 'into'), w = slider('gs-w', 'Wind', 0, 45, 1, 15, kmh), out = stats();
    root.append(ctl(d, w), out, note('Ground speed = airspeed − headwind, or airspeed + tailwind. Airspeed is a trim of 38 km/h. Landing energy compares the square of ground speed with a landing in no wind.'));
    live(root, [d, w], () => {
      const g = TRIM + (d.value === 'into' ? -1 : 1) * +w.inp.value;
      put(out, [stat('Airspeed', kmh(TRIM)), stat('Ground speed', kmh(g), 'hi'), stat('Landing energy, compared with no wind', fmt((g / TRIM) ** 2, 1) + '×', g > TRIM ? 'warn' : ''), stat('Over the ground', T(g < 0 ? 'Moving backwards' : g < 5 ? 'Almost still' : 'Moving forward'), g < 5 ? 'warn' : '')]);
    });
  };

  W.w_brake = function (root) {
    const b = slider('br-b', 'Brake travel, both hands', 0, 100, 1, 0, (x) => fmt(x, 0) + '%'), out = stats(), c = chartBox();
    root.append(ctl(b), out, c, note('Follow the curve from right to left as you pull. The dashed line is two thirds of travel, the advised maximum in flight for a P2 pilot. The curve is illustrative, but the shape is real: sink has a lowest point and then rises.'));
    live(root, [b], () => {
      const x = +b.inp.value / 100, st = x >= 0.97, pts = []; for (let i = 0; i <= 97; i++) pts.push([wingSpeed(i / 100), wingSink(i / 100)]);
      put(out, [stat('Airspeed', st ? T('Stalled') : kmh(wingSpeed(x)), st ? 'warn' : 'hi'), stat('Sink rate', st ? T('Falling fast') : fine(wingSink(x))), stat('Glide', st ? T('None') : fmt(wingSpeed(x) / 3.6 / wingSink(x), 1) + ' : 1'), stat('Zone', T(st ? 'Raise your hands' : x > 0.667 ? 'Too deep for normal flight' : x > 0.2 && x < 0.45 ? 'Slowest sink' : x < 0.1 ? 'Trim, best glide' : 'Normal control range'), x > 0.667 ? 'warn' : 'ok')]);
      c.replaceChildren(lineChart({ height: 190, xmin: 20, xmax: 40, ymin: 1, ymax: 2.2, xu: 'kmh', yu: 'ms', xus: [12, 24], yus: [200, 440], label: 'Sink rate against airspeed', xlabel: 'airspeed, km/h', ylabel: 'sink, m/s', xfmt: (v) => fmt(v, 0), yfmt: (v) => fmt(v, 1), series: [{ pts }], marks: [{ x: wingSpeed(0.667) }].concat(st ? [] : [{ x: wingSpeed(x), y: wingSink(x), cls: 'c2' }]) }));
    });
  };

  W.w_flare = function (root) {
    const h = slider('fl-h', 'Start of the flare, feet above ground', 0.2, 5, 0.1, 1.2, low), out = stats();
    root.append(ctl(h), out, note('Bands follow a national landing guide that starts the flare at about 1 to 1.5 m. Light wind, flat ground and normal trim speed are assumed.'));
    live(root, [h], () => {
      const x = +h.inp.value, r = x < 0.6 ? ['Late', 'You arrive fast and must run hard, or slide', 'Finish the pull anyway, at once', 'warn'] : x < pick(1, 0.9) ? ['Slightly late', 'Firm, with a quick run', 'Pull a little faster'] : x <= pick(1.5, 1.53) ? ['On time', 'The wing levels out and sets you down', 'Smooth, down to full as your feet touch', 'ok'] : x <= 2.5 ? ['Early', 'The wing slows with height still below you', 'Hold, then finish the pull near the ground', 'warn'] : ['Far too early', 'The wing may stall and drop you', 'Hold what you have, get ready to roll', 'warn'];
      put(out, [stat('Timing', T(r[0]), r[3] || ''), stat('What follows', T(r[1])), stat('Best response', T(r[2]), 'hi')]);
    });
  };

  W.w_turn = function (root) {
    const b = slider('tn-b', 'Bank angle', 5, 60, 1, 25, (x) => fmt(x, 0) + '°'), v = slider('tn-v', 'Airspeed', 28, 44, 1, 36, kmh), out = stats();
    root.append(ctl(b, v), out, note('Radius = speed² ÷ (g × tan bank). Load = 1 ÷ cos bank. These hold for a steady, coordinated turn. In a real turn airspeed rises with bank.'));
    live(root, [b, v], () => {
      const B = rad(+b.inp.value), V = +v.inp.value / 3.6, R = (V * V) / (9.81 * Math.tan(B)), t = (2 * Math.PI * R) / V;
      put(out, [stat('Radius', metres(R), 'hi'), stat('Time for a full circle', fmt(t, 0) + ' s'), stat('Load', fmt(1 / Math.cos(B), 2) + ' g'), stat('Drift in 15 km/h wind, per circle', metres((15 / 3.6) * t)), stat('P2 bank limit', T(+b.inp.value > 30 ? 'Above 30°' : 'Within 30°'), +b.inp.value > 30 ? 'warn' : 'ok')]);
    });
  };

  W.w_speed = function (root) {
    const w = slider('sp-w', 'Wind along your path, tailwind to headwind', -30, 32, 1, 0, along), out = stats();
    root.append(ctl(w), out, note('Glide over the ground = ground speed ÷ sink rate. The three wing settings are illustrative: slowest sink 33 km/h at 1.1 m/s, trim [[38|24]] at [[1.2|240]], speed bar [[44|27]] at [[1.6|310]].'));
    live(root, [w], () => {
      const W0 = +w.inp.value, rows = [['Light brake', POL.slow], ['Hands up', POL.trim], ['Speed bar', POL.bar]].map(([l, p]) => [l, (p.v - W0) / 3.6 / p.s]);
      const best = Math.max(...rows.map((r) => r[1]));
      put(out, rows.map(([l, g]) => stat(l, metres(Math.max(0, g * pick(100, 304.8))) + T(' from [[100 m|1,000 ft]]'), g === best ? 'hi' : '')));
    });
  };

  W.w_final = function (root) {
    const h = slider('fi-h', 'Height at the turn onto final', 10, 60, 1, 25, metres), w = slider('fi-w', 'Headwind', 0, 30, 1, 10, kmh), out = stats();
    root.append(ctl(h, w), out, note('Length = height × ground speed ÷ sink rate, at a trim of 38 km/h and 1.2 m/s. The headwind is held constant here. In reality it fades near the ground, so you go a little further.'));
    live(root, [h, w], () => {
      const len = (x) => (+h.inp.value * (TRIM - x)) / 3.6 / POL.trim.s;
      put(out, [stat('Length of final', metres(len(+w.inp.value)), 'hi'), stat('In still air', metres(len(0))), stat('Time on final', fmt(+h.inp.value / POL.trim.s, 0) + ' s')]);
    });
  };

  W.w_ridge = function (root) {
    const v = slider('ri-v', 'Wind straight onto the slope', 0, 30, 1, 15, kmh), a = slider('ri-a', 'Steepness', 5, 50, 1, 30, (x) => fmt(x, 0) + '°'), out = stats();
    root.append(ctl(v, a), out, note('Rising air ≈ wind × sin of the slope angle, the best case close to the face where air follows the surface. Lift fades as you move away. Sink rate is 1.1 m/s.'));
    live(root, [v, a], () => {
      const up = (+v.inp.value / 3.6) * Math.sin(rad(+a.inp.value)), net = up - POL.slow.s;
      put(out, [stat('Air rises at', ms(up)), stat('You climb at', ms(net), 'hi'), stat('Result', T(+v.inp.value > STEADY() ? 'Above the P2 wind limit' : net > 0.3 ? 'You can stay up' : net > 0 ? 'Barely, only in the best spot' : 'You glide down'), +v.inp.value > STEADY() || net <= 0 ? 'warn' : 'ok')]);
    });
  };

  W.w_rotor = function (root) {
    const h = slider('ro-h', 'Height of the obstacle', 5, 150, 5, 30, metres), d = slider('ro-d', 'Your distance behind it', 0, 1200, 10, 150, metres), out = stats();
    root.append(ctl(h, d), out, note('Rough zone ≈ 7 × height, from a beginner weather guide. It is a rule of thumb. Stronger wind makes the rough air more violent.'));
    live(root, [h, d], () => { const z = 7 * +h.inp.value, D = +d.inp.value; put(out, [stat('Rough air reaches about', metres(z), 'hi'), stat('You are', T(D < z ? 'Inside the rough zone' : 'Beyond it'), D < z ? 'warn' : 'ok'), stat('Distance to clear air', metres(Math.max(0, z - D)))]); });
  };

  W.w_crab = function (root) {
    const w = slider('cr-w', 'Wind straight onto the ridge', 0, 34, 1, 15, kmh), out = stats();
    root.append(ctl(w), out, note('Crab angle = arcsin(wind ÷ airspeed). Speed along the ridge = √(airspeed² − wind²). Airspeed is 38 km/h.'));
    live(root, [w], () => { const x = +w.inp.value; put(out, [stat('Point the nose out by', fmt((Math.asin(x / TRIM) * 180) / Math.PI, 0) + '°', 'hi'), stat('Speed along the ridge', kmh(Math.sqrt(TRIM * TRIM - x * x))), stat('Speed left if you face the wind', kmh(TRIM - x), TRIM - x < 12 ? 'warn' : '')]); });
  };

  W.w_row = (root) => chooser(root, 'row-s', 'Situation', [
    { l: 'Head-on, ridge on your right', facts: [['You', 'Hold your course', 'ok'], ['Other pilot', 'Moves out from the hill'], ['Why', 'You have no room on the hill side']] },
    { l: 'Head-on, ridge on your left', facts: [['You', 'Move out from the hill', 'warn'], ['Other pilot', 'Holds course'], ['Why', 'The open air is on your side']] },
    { l: 'Head-on in the open', facts: [['You', 'Turn right', 'warn'], ['Other pilot', 'Turns right'], ['Why', 'Both moves add distance']] },
    { l: 'Glider on your right', facts: [['You', 'Give way', 'warn'], ['Other pilot', 'Holds course'], ['Why', 'When paths converge, the glider on the right goes first']] },
    { l: 'Joining a thermal', facts: [['You', 'Give way and turn their way', 'warn'], ['Other pilot', 'Keeps circling'], ['Why', 'The first glider sets the direction']] },
    { l: 'Two on final', facts: [['You', 'Let the lower glider land first', 'warn'], ['Other pilot', 'Lands and clears the field'], ['Why', 'The lower glider has the least time left']] },
  ], 'These rules come from a national association and match common practice. Sites and countries differ, so learn the local version.');

  W.w_centre = function (root) {
    const o = slider('ce-o', 'Distance from circle centre to the core', 0, 60, 1, 30, metres), k = slider('ce-k', 'Strength of the core', 1, 4, 0.1, 2.5, ms), out = stats(), c = chartBox();
    root.append(ctl(o, k), out, c, note('The thermal is a smooth bell shape, 45 m in scale. You fly a 22 m circle and sink at 1.2 m/s. The line is your climb through one turn. Flat means centred.'));
    live(root, [o, k], () => {
      const O = +o.inp.value, K = +k.inp.value, pts = []; for (let a = 0; a <= 360; a += 6) { const r2 = (O + 22 * Math.cos(rad(a))) ** 2 + (22 * Math.sin(rad(a))) ** 2; pts.push([a, K * Math.exp(-r2 / (45 * 45)) - 1.2]); }
      const ys = pts.slice(0, -1).map((p) => p[1]), avg = ys.reduce((x, y) => x + y, 0) / ys.length;
      put(out, [stat('Average climb', ms(avg), 'hi'), stat('Best and worst in the turn', ms(Math.max(...ys)).split(' ')[0] + ' / ' + ms(Math.min(...ys))), stat('Next step', T(O < 8 ? 'Stay with it' : 'Shift towards the strong side'), O < 8 ? 'ok' : 'warn'), stat('P2 thermal advice', T(avg > pick(1, 1.016) ? 'Above 1 m/s' : 'Within 1 m/s'), avg > pick(1, 1.016) ? 'warn' : 'ok')]);
      c.replaceChildren(lineChart({ height: 180, xmin: 0, xmax: 360, ymin: -2, ymax: 3, yu: 'ms', yus: [-400, 800], label: 'Climb through one circle', xlabel: 'position in the circle, degrees', ylabel: 'climb, m/s', xfmt: (x) => fmt(x, 0), yfmt: (x) => fmt(x, 1), series: [{ pts }] }));
    });
  };

  W.w_active = (root) => chooser(root, 'ac-s', 'You brake', [
    { l: 'As the dive starts', facts: [['The wing', 'Slows and stops above you', 'ok'], ['You', 'Release at once and fly on'], ['Risk', 'Low']] },
    { l: 'Not at all', facts: [['The wing', 'Dives further and may tuck in front', 'warn'], ['You', 'Swing under it'], ['Risk', 'Moderate, and small surges settle alone']] },
    { l: 'After it stopped', facts: [['The wing', 'Is pushed behind you', 'warn'], ['You', 'Start a bigger swing'], ['Risk', 'Moderate, the next surge is larger']] },
    { l: 'Deep, and hold', facts: [['The wing', 'Loses speed and nears the stall', 'warn'], ['You', 'Feel safe for a second'], ['Risk', 'High, stall or spin']] },
  ], 'This describes a forward surge in rough air. The pattern is the same every time: stop the dive, then let the wing fly.');

  W.w_incident = (root) => chooser(root, 'in-s', 'Problem', [
    { l: 'One side folds', facts: [['You notice', 'A drop and a turn to that side'], ['First move', 'Lean to the open side, light brake there', 'hi'], ['Then', 'One slow, deep pump on the folded side']] },
    { l: 'Front folds', facts: [['You notice', 'The front edge tucks and you drop'], ['First move', 'Off the speed bar, short pump on both brakes', 'hi'], ['Then', 'Hands up and let it regain speed']] },
    { l: 'Deep stall', facts: [['You notice', 'Wing open, no wind noise, dropping at about 6 m/s'], ['First move', 'Hands fully up', 'hi'], ['Then', 'Speed bar if it stays, and wait for airspeed']] },
    { l: 'Spin starts', facts: [['You notice', 'A brake goes soft and that side slides back'], ['First move', 'Release the brakes', 'hi'], ['Then', 'Be ready to catch the surge']] },
    { l: 'Spiral building', facts: [['You notice', 'Fast turning, heavy body, rushing air'], ['First move', 'Ease the inside brake, lean out', 'hi'], ['Then', 'Outside brake. If it will not stop, throw the reserve']] },
    { l: 'Low, no control', facts: [['You notice', 'The ground is close and the wing is not flying'], ['First move', 'Throw the reserve', 'hi'], ['Then', 'Legs together for a landing fall']] },
  ], 'First moves follow a wing maker\'s manual and a training article. This teaches recognition only. Practise with an instructor on an SIV course.');

  W.w_reserve = function (root) {
    const h = slider('re-h', 'Height above ground', 30, 500, 10, 150, metres), s = slider('re-s', 'Descent rate', 5, 25, 1, 10, rate), u = slider('re-u', 'Seconds you spend deciding', 0, 15, 1, 5, (x) => fmt(x, 0) + ' s'), out = stats();
    root.append(ctl(h, s, u), out, note('Time = height ÷ descent rate. The reserve also needs a few seconds and some height to open, which this simple sum leaves out. The [[150 m|500 ft]] line is one experienced instructor\'s choice.'));
    live(root, [h, s, u], () => { const H = +h.inp.value, S = +s.inp.value, t = H / S, left = H - S * +u.inp.value; put(out, [stat('Seconds to the ground', fmt(t, 0) + ' s', 'hi'), stat('Height when you throw', left > 0 ? metres(left) : T('You are on the ground'), left < 80 ? 'warn' : ''), stat('Decision', T(H <= pick(150, 152.41) ? 'Throw now if it is not flying' : 'Little time. Throw if it gets worse'), H <= pick(150, 152.41) ? 'warn' : '')]); });
  };

  W.w_limits = function (root) {
    const w = slider('li-w', 'Steady wind', 0, 35, 1, 12, kmh), g = slider('li-g', 'Strongest gust', 0, 50, 1, 18, kmh), a = slider('li-a', 'Angle from straight up the slope', 0, 90, 5, 10, (x) => fmt(x, 0) + '°'), out = stats();
    root.append(ctl(w, g, a), out, note('Limits: 19 km/h steady, 24 km/h in gusts, 25° from straight up the slope. The day must be inside every one. Being inside them does not cover storms, thermals, traffic or your own state.'));
    live(root, [w, g, a], () => {
      const x = +w.inp.value, y = Math.max(x, +g.inp.value), z = +a.inp.value, bad = x > STEADY() || y > GUST() || z > 25, c = (b) => (b ? 'warn' : 'ok'), l = (b) => T(b ? 'Over the limit' : 'Inside');
      put(out, [stat('Steady wind', l(x > STEADY()), c(x > STEADY())), stat('Gusts', l(y > GUST()), c(y > GUST())), stat('Direction', l(z > 25), c(z > 25)), stat('Decision', T(bad ? 'Stay on the ground' : 'Keep assessing'), 'hi')]);
    });
  };

  W.w_storm = function (root) {
    const d = slider('st-d', 'Distance to the storm', 5, 100, 5, 40, far), v = slider('st-v', 'Speed of the outflow', 20, 90, 5, 50, kmh), out = stats();
    root.append(ctl(d, v), out, note('Time = distance ÷ speed. The storm may also be moving towards you or growing, so the real time can be shorter. Outflow does not always reach you, and mountains can block it.'));
    live(root, [d, v], () => { const m = (60 * +d.inp.value) / +v.inp.value; put(out, [stat('It could arrive in', TF('{n} min', { n: fmt(m, 0) }), 'hi'), stat('Compared with a P2 pilot\'s gust limit', fmt(+v.inp.value / GUST(), 1) + '×', +v.inp.value > GUST() ? 'warn' : ''), stat('Decision', T(m < 90 ? 'Stay down, or land now' : 'Watch radar closely and stay near the field'), m < 90 ? 'warn' : '')]); });
  };

  W.w_gradient = function (root) {
    const w = slider('gr-w', 'Wind at 100 m', 0, 40, 1, 20, kmh), out = stats(), c = chartBox(), f = (V, z) => V * (z / 100) ** (1 / 7);
    root.append(ctl(w), out, c, note('Wind at height z = wind at 100 m × (z ÷ [[100|330]])^(1/7), a common approximation over open, flat ground. Trees, houses and hills change it a great deal.'));
    live(root, [w], () => { const V = +w.inp.value, pts = []; for (let z = 1; z <= 100; z += 1) pts.push([f(V, z), z]);
      put(out, [stat('At 10 m', kmh(f(V, 10))), stat('At 2 m', kmh(f(V, 2)), 'hi'), stat('Headwind lost on the way down', kmh(V - f(V, 2)), V - f(V, 2) > 8 ? 'warn' : '')]);
      c.replaceChildren(lineChart({ height: 180, xmin: 0, xmax: 40, ymin: 0, ymax: 100, xu: 'kmh', yu: 'm', xus: [0, 28], yus: [0, 320], label: 'Height against wind speed', xlabel: 'wind, km/h', ylabel: 'height, m', xfmt: (x) => fmt(x, 0), yfmt: (x) => fmt(x, 0), series: [{ pts }] })); });
  };

  W.w_clear = (root) => chooser(root, 'cl-s', 'Airspace', [
    { l: 'G, up to 1,200 ft above ground', facts: [['Permission', 'Not needed', 'ok'], ['Visibility', '1 statute mile'], ['Clouds', 'Stay clear of them']] },
    { l: 'G, higher', facts: [['Permission', 'Not needed', 'ok'], ['Visibility', '1 statute mile'], ['Clouds', '500 ft below, 1,000 ft above, 2,000 ft to the side']] },
    { l: 'E, below 10,000 ft', facts: [['Permission', 'Only at an airport surface area', 'ok'], ['Visibility', '3 statute miles'], ['Clouds', '500 ft below, 1,000 ft above, 2,000 ft to the side']] },
    { l: 'E or G, from 10,000 ft', facts: [['Permission', 'Only at an airport surface area', 'ok'], ['Visibility', '5 statute miles'], ['Clouds', '1,000 ft below, 1,000 ft above, 1 statute mile to the side']] },
    { l: 'C or D', facts: [['Permission', 'Needed before entry', 'warn'], ['Visibility', '3 statute miles'], ['Clouds', '500 ft below, 1,000 ft above, 2,000 ft to the side']] },
    { l: 'B', facts: [['Permission', 'Needed before entry', 'warn'], ['Visibility', '3 statute miles'], ['Clouds', 'Stay clear of them']] },
  ], 'Minimums are from 14 CFR 103.23 and permissions from 103.17. The 10,000 ft line is above sea level. "Higher" class G means more than 1,200 ft above ground and below 10,000 ft. Always read the current rule and chart.');

  W.w_plan = function (root) {
    const h = slider('pl-h', 'Start height above the field', 50, 800, 1, 387, metres), d = slider('pl-d', 'Distance to the field', 200, 5000, 100, 2000, metres), w = slider('pl-w', 'Headwind on the way', -20, 30, 1, 0, kmh), out = stats();
    root.append(ctl(h, d, w), out, note('Height used = distance × sink rate ÷ ground speed, for a cautious glide of 8 to 1 at 38 km/h. A negative headwind is a tailwind. A standard pattern uses about 50 m.'));
    live(root, [h, d, w], () => { const s = TRIM / 3.6 / 8, use = (+d.inp.value * s) / ((TRIM - +w.inp.value) / 3.6), left = +h.inp.value - use; put(out, [stat('Height used', metres(use)), stat('Height on arrival', left > 0 ? metres(left) : T('You land short'), 'hi'), stat('Verdict', T(left < 50 ? 'Not enough for a pattern' : left < 100 ? 'Enough, with little spare' : 'Pattern height with a reserve'), left < 50 ? 'warn' : left < 100 ? '' : 'ok')]); });
  };

  /* ---------- advanced levels ----------
     Speeds and sink rates are those of the wings in the game: [km/h, m/s] at trim, half bar and full bar. */
  const WING = { school: [[38.2, 1.13], [40.8, 1.27], [43.9, 1.46]], sport: [[39.9, 1.02], [46.7, 1.4], [55.8, 2.13]], mini: [[49.7, 1.8]] };
  const onBar = (w, b) => [0, 1].map((k) => { const [p, q, r] = WING[w].map((x) => x[k]); return p + (4 * q - 3 * p - r) * b + 2 * (p + r - 2 * q) * b * b; });
  const pct = (v) => (v ? fmt(v, 0) + ' %' : T('no bar'));

  W.w_edge = function (root) {
    const w = slider('ed-w', 'Sea wind', 0, 40, 1, 20, kmh), k = slider('ed-k', 'Extra speed over the edge', 0, 60, 5, 30, (x) => fmt(x, 0) + ' %'), out = stats();
    root.append(ctl(w, k), out, note('Wind at the edge = sea wind × the extra speed. The extra speed depends on the shape of the cliff, so treat it as a what-if. The school wing flies at 38 km/h at trim and [[44|27]] on full bar.'));
    live(root, [w, k], () => { const e = +w.inp.value * (1 + +k.inp.value / 100), t = 38 - e, b = 44 - e; put(out, [stat('Wind at the edge', kmh(e)), stat('Forward at trim', kmh(t), 'hi'), stat('Forward on full bar', kmh(b)), stat('Result', T(b <= 0 ? 'Blown back even on bar' : t <= 0 ? 'Only the bar gets you out' : t < 10 ? 'Hardly any margin' : 'You can fly out'), t < 10 ? 'warn' : 'ok')]); });
  };

  W.w_gap = function (root) {
    const h = slider('ga-h', 'Height at the near side', 60, 300, 10, 160, metres), d = slider('ga-d', 'Width of the gap', 200, 1500, 50, 600, metres), w = slider('ga-w', 'Sea wind across your path', 0, 34, 1, 20, kmh), out = stats();
    root.append(ctl(h, d, w), out, note('Speed along your path = √([[38|24]]² − wind²), because part of your airspeed holds you against the drift. Sink is 1.13 m/s for the wing plus 0.3 m/s for sinking air, a cautious guess. The far cliff is 90 m high.'));
    live(root, [h, d, w], () => { const g = Math.sqrt(38 ** 2 - (+w.inp.value) ** 2), use = (+d.inp.value / (g / 3.6)) * 1.43, left = +h.inp.value - use;
      put(out, [stat('Speed across the gap', kmh(g)), stat('Height used', metres(use)), stat('You arrive at', left > 0 ? metres(left) : T('water level'), 'hi'), stat('Verdict', T(left > 110 ? 'Above the far cliff' : left > 60 ? 'Low in the lift, may not hold' : 'Too low, stay on this side'), left > 110 ? 'ok' : 'warn')]); });
  };

  W.w_topland = (root) => chooser(root, 'tl-s', 'You notice', [
    { l: 'You hover and do not sink', facts: [['Where you are', 'Still in the lift near the edge'], ['Do this', 'Drift back a little, nose into the wind', 'hi'], ['Not this', 'Pull deep brake to force it down', 'warn']] },
    { l: 'The ground rushes past', facts: [['Where you are', 'Flying with the wind'], ['Do this', 'Turn out along the cliff and start again', 'hi'], ['Not this', 'Turn hard, close to the ground', 'warn']] },
    { l: 'You suddenly sink', facts: [['Where you are', 'Too far behind the edge'], ['Do this', 'Hands up for speed, then flare', 'hi'], ['Not this', 'Hold more brake to stay up', 'warn']] },
    { l: 'The air is lumpy', facts: [['Where you are', 'Near turbulence from the edge or an obstacle'], ['Do this', 'Fly out in front while you have height', 'hi'], ['Not this', 'Carry on because you are close', 'warn']] },
  ], 'These are first moves for a pass with height in hand. A local instructor knows where the air goes wrong at a given cliff.');

  W.w_water = (root) => chooser(root, 'wa-s', 'Water', [
    { l: 'Surf', facts: [['Main danger', 'Waves fill the wing and pull you over, even where you can stand', 'warn'], ['If you must', 'Come down outside the breaking waves', 'hi']] },
    { l: 'River', facts: [['Main danger', 'The current drags the wing and holds you by the lines', 'warn'], ['If you must', 'Prefer trees or rough ground on the bank', 'hi']] },
    { l: 'Calm sea or lake', facts: [['Main danger', 'Height is hard to judge, and wet cloth settles on you', 'warn'], ['If you must', 'Land close to shore and swim clear of the lines', 'hi']] },
    { l: 'Cold water', facts: [['Main danger', 'Strength goes within minutes', 'warn'], ['If you must', 'Inflate your flotation and get out first', 'hi']] },
  ], 'The advice is drawn from paragliding clubs and associations. The best plan for every kind is the same: never lose the glide to dry land.');

  W.w_class = (root) => chooser(root, 'wc-s', 'Class', [
    { l: 'A', facts: [['Safety built in', 'The most'], ['Made for', 'Everyone, including students', 'ok']] },
    { l: 'B', facts: [['Safety built in', 'Good'], ['Made for', 'Everyone on paper. The faster ones suit pilots with thermal experience', 'ok']] },
    { l: 'C', facts: [['Safety built in', 'Moderate, with possible sharp reactions'], ['Made for', 'Pilots who fly actively and regularly, and know how to recover a wing', 'hi']] },
    { l: 'D', facts: [['Safety built in', 'Little, with possible violent reactions', 'warn'], ['Made for', 'Pilots well practised in recovery, with much time in rough air']] },
  ], 'Summarised from the class descriptions of the European test standard EN 926-2. Wings differ within a class, so ask your instructor about the exact model.');

  W.w_bar = function (root) {
    const b = slider('ba-b', 'Speed bar', 0, 100, 10, 0, pct), w = slider('ba-w', 'Headwind', 0, 35, 1, 0, kmh), out = stats(), c = chartBox();
    const g = (n, x, W0) => { const [v, s] = onBar(n, x); return Math.max(0, (v - W0) / 3.6 / s); };
    root.append(ctl(b, w), out, c, note('Glide over the ground = ground speed ÷ sink rate. The numbers come from the two wings as they fly in this game. In the chart, the red line is the sport wing and the dark line the school wing.'));
    live(root, [b, w], () => { const x = +b.inp.value / 100, W0 = +w.inp.value, [v, s] = onBar('sport', x), pts = (n) => Array.from({ length: 21 }, (_, i) => [i * 5, g(n, i / 20, W0)]);
      put(out, [stat('Sport wing speed', kmh(v)), stat('Sport wing sink', ms(s)), stat('Sport wing glide', fmt(g('sport', x, W0), 1) + ' : 1', 'hi'), stat('School wing glide', fmt(g('school', x, W0), 1) + ' : 1')]);
      c.replaceChildren(lineChart({ height: 180, xmin: 0, xmax: 100, ymin: 0, ymax: 12, label: 'Glide over the ground against bar', xlabel: 'bar, %', ylabel: 'glide', xfmt: (n) => fmt(n, 0), yfmt: (n) => fmt(n, 0), series: [{ pts: pts('school'), cls: 's2' }, { pts: pts('sport') }], marks: [{ x: x * 100, y: g('sport', x, W0) }] })); });
  };

  W.w_barcue = (root) => chooser(root, 'bc-s', 'You feel', [
    { l: 'The bar goes soft', facts: [['Meaning', 'The front edge is close to folding'], ['First move', 'Release the bar at once', 'hi'], ['Then', 'Brake only if the wing dives']] },
    { l: 'Light bumps', facts: [['Meaning', 'Small changes in angle'], ['First move', 'Ease to half bar, small pulls on the rear risers', 'hi'], ['Then', 'Push again when it is smooth']] },
    { l: 'The front edge folds', facts: [['Meaning', 'The angle became too small'], ['First move', 'Release the bar, hands up', 'hi'], ['Then', 'Hold your direction and catch the surge']] },
    { l: 'The vario starts to rise', facts: [['Meaning', 'You are entering lift'], ['First move', 'Come off the bar', 'hi'], ['Then', 'Slow down and feel for the core']] },
    { l: '50 m above the field', facts: [['Meaning', 'No height left to recover a fold'], ['First move', 'Off the bar, hands on the brakes', 'hi'], ['Then', 'Fly a normal final']] },
  ], 'The order is the same each time: feet, then hands. Your wing manual has the exact advice for your model.');

  W.w_devil = (root) => chooser(root, 'dd-s', 'You are', [
    { l: 'Waiting on launch', facts: [['Danger', 'It lifts your wing and you with it', 'warn'], ['First move', 'Get to the middle of the wing and hold it down', 'hi']] },
    { l: 'On final', facts: [['Danger', 'Wind from all sides, folds with no height', 'warn'], ['First move', 'Turn away early while you have height, and land clear of it', 'hi']] },
    { l: 'Just landed', facts: [['Danger', 'The open wing fills again', 'warn'], ['First move', 'Bunch the wing and unclip', 'hi']] },
    { l: 'Low over the desert', facts: [['Danger', 'Narrow, violent lift', 'warn'], ['First move', 'Stay well clear of the column', 'hi']] },
    { l: 'High above it', facts: [['Danger', 'Strong lift with sharp edges'], ['First move', 'Search downwind of it, off the bar and ready for a surge', 'hi']] },
  ], 'There is no official safe distance. Give it as much room as you can, upwind if possible, since most drift with the wind.');

  W.w_stf = function (root) {
    const a = slider('sf-a', 'Air sinks at', 0, 4, 0.5, 0, ms), w = slider('sf-w', 'Wind, tailwind to headwind', -25, 35, 1, 0, along), out = stats(), c = chartBox();
    root.append(ctl(a, w), out, c, note('Distance = height × ground speed ÷ total sink, for the sport wing in this game. Read the top of the curve. Where it is almost flat, the exact speed matters little and the gentler one is wiser.'));
    live(root, [a, w], () => { const f = (x) => { const [v, s] = onBar('sport', x); return Math.max(0, ((v - +w.inp.value) / 3.6 / (s + +a.inp.value)) * base); }, base = pick(100, 304.8), pts = Array.from({ length: 21 }, (_, i) => [i * 5, f(i / 20)]), m = pts.reduce((p, q) => (q[1] > p[1] ? q : p)), top = Math.max(500, Math.ceil(m[1] / 500) * 500);
      put(out, [stat('Best bar position', pct(m[0]), 'hi'), stat('Distance from [[100 m|1,000 ft]] of height', metres(m[1])), stat('With no bar', metres(f(0))), stat('On full bar', metres(f(1)))]);
      c.replaceChildren(lineChart({ height: 180, xmin: 0, xmax: 100, ymin: 0, ymax: top, yu: 'm', yus: [0, Math.max(4000, Math.ceil(m[1] / 0.3048 / 4000) * 4000)], label: 'Distance against bar', xlabel: 'bar, %', ylabel: 'distance, m', xfmt: (n) => fmt(n, 0), yfmt: (n) => fmt(n, 0), series: [{ pts }], marks: [{ x: m[0], y: m[1] }] })); });
  };

  W.w_leave = function (root) {
    const h = slider('le-h', 'Height above the goal', 200, 3000, 10, 970, metres), d = slider('le-d', 'Distance', 1, 20, 0.5, 8, km), a = slider('le-a', 'Average sink of the air', 0, 1.5, 0.1, 0.5, ms), out = stats();
    root.append(ctl(h, d, a), out, note('Height used = time × total sink, for the sport wing at trim: 40 km/h and 1.0 m/s, without wind. The verdict keeps [[150 m|500 ft]] for a look at the field and a pattern.'));
    live(root, [h, d, a], () => { const s = WING.sport[0][1] + +a.inp.value, v = WING.sport[0][0] / 3.6, use = ((+d.inp.value * 1000) / v) * s, left = +h.inp.value - use;
      put(out, [stat('Real glide', fmt(v / s, 1) + ' : 1'), stat('Height used', metres(use)), stat('You arrive', left > 0 ? 'with ' + metres(left) : km(((-left / s) * v) / 1000) + ' short', 'hi'), stat('Verdict', T(left >= pick(150, 152.39) ? 'Enough, with a pattern' : left > 0 ? 'No height for a pattern' : 'Climb first'), left >= pick(150, 152.39) ? 'ok' : 'warn')]); });
  };

  W.w_thin = function (root) {
    const h = slider('th-h', 'Height above the sea', 0, 4000, 100, 2200, metres), t = slider('th-t', 'Air temperature', -20, 40, 1, 30, degrees), out = stats();
    root.append(ctl(h, t), out, note('Air density follows from standard pressure at that height and the temperature you set. True speed grows with 1 ÷ √density. Compared with 15 °C at sea level.'));
    live(root, [h, t], () => { const r = (101325 * (1 - 2.2558e-5 * +h.inp.value) ** 5.2559) / (287.05 * (+t.inp.value + 273.15)) / 1.225, k = 1 / Math.sqrt(r);
      put(out, [stat('Air density', fmt(r * 100, 0) + ' %'), stat('School wing at trim', kmh(TRIM * k), 'hi'), stat('Mini wing at trim', kmh(WING.mini[0][0] * k)), stat('Launch speed to run', (k >= 1 ? '+' : '') + fmt((k - 1) * 100, 0) + ' %', k > 1.1 ? 'warn' : '')]); });
  };

  W.w_load = function (root) {
    const a = slider('lo-a', 'Wing area', 12, 28, 0.5, 14, (x) => fmt(x, 1) + ' m²'), m = slider('lo-m', 'Pilot with all equipment', 60, 120, 1, 95, kg), out = stats();
    root.append(ctl(a, m), out, note('Trim speed = 38 km/h × √(loading ÷ 3.7), scaled from the school wing: 95 kg on 25.7 m². Real wings differ a little in shape and trim. Energy is compared with the same school wing and pilot.'));
    live(root, [a, m], () => { const M = +m.inp.value, l = M / +a.inp.value, v = TRIM * Math.sqrt(l / (95 / 25.7)); put(out, [stat('Wing loading', fmt(l, 1) + ' kg/m²'), stat('Trim speed', kmh(v), 'hi'), stat('Energy in flight', fmt((M * v * v) / (95 * TRIM * TRIM), 1) + ' ×', v > 45 ? 'warn' : '')]); });
  };

  W.w_snow = (root) => chooser(root, 'sn-s', 'Problem', [
    { l: 'Snow in the cells', facts: [['Leads to', 'A bent, heavy back edge and an early stall', 'warn'], ['Do this', 'Lift the wing and shake it out', 'hi']] },
    { l: 'The wing slides away', facts: [['Leads to', 'Tangled lines and an uneven pull', 'warn'], ['Do this', 'Stamp a shelf for it, or use snow grips on the top cloth', 'hi']] },
    { l: 'Ice in a buckle', facts: [['Leads to', 'A strap that looks closed and is not', 'warn'], ['Do this', 'Clear it, close it and pull hard to test it', 'hi']] },
    { l: 'Numb fingers', facts: [['Leads to', 'Poor feel for the brakes and the reserve handle', 'warn'], ['Do this', 'Warm them before you clip in', 'hi']] },
    { l: 'Soft, deep snow', facts: [['Leads to', 'A run that never reaches flying speed', 'warn'], ['Do this', 'Stamp a track, or do not launch', 'hi']] },
  ], 'After the flight, dry the wing, harness and reserve away from heaters.');

  W.w_valley = function (root) {
    const w = slider('va-w', 'Wind in the wide valley', 0, 40, 1, 20, kmh), k = slider('va-k', 'Extra speed where it narrows', 0, 80, 5, 0, (x) => fmt(x, 0) + ' %'), out = stats();
    root.append(ctl(w, k), out, note('Forward speed = trim speed − wind. The extra speed in a narrow part is a what-if: air squeezed into less space flows faster, by an amount that depends on the valley.'));
    live(root, [w, k], () => { const e = +w.inp.value * (1 + +k.inp.value / 100), f = (n) => WING[n][0][0] - e, cell = (l, n) => stat(l, f(n) > 0 ? kmh(f(n)) : kmh(-f(n)) + ' back', f(n) < 8 ? 'warn' : ''); put(out, [stat('Wind there', kmh(e), 'hi'), cell('School wing', 'school'), cell('Sport wing', 'sport'), cell('Mini wing', 'mini')]); });
  };

  W.w_time = function (root) {
    const h = slider('ti-h', 'Height when you straighten up', 10, 100, 5, 30, metres), w = slider('ti-w', 'Headwind', 0, 30, 1, 10, kmh), out = stats();
    root.append(ctl(h, w), out, note('Time = height ÷ sink rate. Distance = time × ground speed. Hands up, no flare, in air that neither rises nor sinks.'));
    live(root, [h, w], () => put(out, [['School wing', 'school'], ['Sport wing', 'sport'], ['Mini wing', 'mini']].map(([l, n]) => { const [v, s] = WING[n][0], t = +h.inp.value / s; return stat(l, fmt(t, 0) + ' s, ' + metres((t * (v - +w.inp.value)) / 3.6), n === 'mini' ? 'hi' : ''); })));
  };
})();
