/* Inline SVG figures. Each returns an SVG string styled through CSS classes so it follows the theme. */
(function () {
  'use strict';
  const F = (window.Figures = {});
  const esc = (s) => String(s).replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
  const T = (x) => window.t(x);
  const svg = (w, h, inner, label) => `<figure class="fig"><svg viewBox="0 0 ${w} ${h}" role="img" aria-label="${esc(T(label))}">${inner}</svg><figcaption>${esc(T(label))}</figcaption></figure>`;
  const box = (x, y, w, h, lines, cls) => {
    const ls = Array.isArray(lines) ? lines : [lines];
    const lh = 15, y0 = y + h / 2 - ((ls.length - 1) * lh) / 2 + 4;
    return `<g class="fb ${cls || ''}"><rect x="${x}" y="${y}" width="${w}" height="${h}" rx="7"/>${ls.map((l, i) => `<text x="${x + w / 2}" y="${y0 + i * lh}" text-anchor="middle" class="${i === 0 ? 't1' : 't2'}">${esc(T(l))}</text>`).join('')}</g>`;
  };
  const arrow = (x1, y1, x2, y2, cls, label) => `<g class="fa ${cls || ''}"><line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" marker-end="url(#ah)"/>${label ? `<text x="${(x1 + x2) / 2}" y="${(y1 + y2) / 2 - 8}" text-anchor="middle" class="pl t2">${esc(T(label))}</text>` : ''}</g>`;
  const txt = (x, y, s, cls, anchor) => `<text x="${x}" y="${y}" class="${cls || 't2'}" text-anchor="${anchor || 'start'}">${esc(T(s))}</text>`;
  const ptxt = (x, y, s, cls, anchor) => `<text x="${x}" y="${y}" class="pl ${cls || 't2'}" text-anchor="${anchor || 'start'}">${esc(T(s))}</text>`;
  const leader = (x1, y1, x2, y2) => `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" class="leader"/>`;
  // After an SVG is in the DOM, draw a background pill behind every text.pl so it reads over lines in both themes.
  F.decorate = (root) => { (root || document).querySelectorAll('svg text.pl').forEach((t) => { if (t.previousElementSibling && t.previousElementSibling.classList && t.previousElementSibling.classList.contains('pill')) return; let b; try { b = t.getBBox(); } catch (e) { return; } const r = document.createElementNS('http://www.w3.org/2000/svg', 'rect'); r.setAttribute('x', b.x - 3); r.setAttribute('y', b.y - 2); r.setAttribute('width', b.width + 6); r.setAttribute('height', b.height + 4); r.setAttribute('rx', 3); r.setAttribute('class', 'pill'); t.parentNode.insertBefore(r, t); }); };
  const defs = `<defs><marker id="ah" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse"><path d="M0 0 L10 5 L0 10 z" class="ahp"/></marker></defs>`;
  /* ---------- course figures ----------
     Each figure is F.<id> = () => svg(width, height, inner, caption). Use box(), arrow(), txt()
     and ptxt() so colors follow the theme; every string passes through T() for translation. */
  const path = (d, cls) => `<path d="${d}" class="${cls}"/>`;
  const line = (x1, y1, x2, y2, cls) => `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" class="${cls}"/>`;
  const flow = (d) => `<path d="${d}" class="airflow" marker-end="url(#ah)"/>`;
  const dot = (x, y, r) => `<circle cx="${x}" cy="${y}" r="${r || 4}" class="dot"/>`;
  /* Small glider seen from the front: wing arc, lines, pilot. */
  const glider = (x, y, s = 1) => `<g transform="translate(${x} ${y}) scale(${s})"><path d="M-22 0 Q0 -17 22 0 Q0 -9 -22 0 Z" class="wing"/><path d="M-20 0 L0 24 L20 0 M-8 -5 L0 24 L8 -5" class="rig"/><circle cx="0" cy="27" r="4" class="pilot"/></g>`;
  /* Side view: aerofoil and pilot, flying left. */
  const side = (x, y, s = 1) => `<g transform="translate(${x} ${y}) scale(${s})"><path d="M-24 3 Q-26 -8 -8 -9 Q12 -8 28 4 Q0 2 -24 3 Z" class="wing"/><path d="M-16 3 L-2 44 M-4 2 L-2 44 M12 3 L-2 44" class="rig"/><circle cx="-2" cy="49" r="5" class="pilot"/></g>`;

  F.fig_wing = () => {
    let s = defs;
    s += path('M60 118 Q70 40 260 32 Q450 40 460 118 Q400 74 260 70 Q120 74 60 118 Z', 'wing soft');
    [100, 160, 220, 300, 360, 420].forEach((x) => { const y = 74 + ((x - 260) / 200) ** 2 * 34; s += line(x, y, x < 260 ? 245 : 275, 206, 'rig'); });
    s += box(228, 206, 64, 34, ['Harness'], 'hi');
    s += ptxt(260, 22, 'Leading edge, with openings', 't1', 'middle') + ptxt(260, 62, 'Trailing edge is behind this', 't2', 'middle');
    s += ptxt(118, 158, 'Lines', 't1', 'middle') + ptxt(180, 214, 'Risers', 't1', 'end') + leader(184, 210, 243, 204) + ptxt(348, 214, 'Brake handles', 't1') + leader(344, 210, 279, 200);
    return svg(520, 256, s, 'A wing seen from the front. The lines gather into risers, which clip to the harness.');
  };
  F.fig_inflate = () => {
    let s = defs + line(20, 190, 540, 190, 'ground');
    const man = (x, d) => `<circle cx="${x}" cy="138" r="8" class="pilot"/><path d="M${x} 146 L${x + 4 * d} 168 M${x + 4 * d} 168 L${x - 8} 190 M${x + 4 * d} 168 L${x + 12} 190" class="man"/>`;
    s += man(80, -1) + path('M92 156 Q160 130 218 172', 'rig') + path('M208 186 Q196 156 232 150 Q226 168 240 186 Z', 'wing');
    s += man(350, 1) + path('M362 152 Q420 110 462 96', 'rig') + path('M452 104 Q440 72 482 66 Q476 88 492 110 Z', 'wing');
    s += arrow(66, 110, 24, 110, '', '') + txt(30, 98, 'walks forward', 't2') + arrow(372, 128, 408, 112) + txt(300, 108, 'looks at the wing', 't2');
    s += txt(140, 222, 'Forward', 't1', 'middle') + txt(420, 222, 'Reverse', 't1', 'middle');
    s += arrow(20, 40, 110, 40) + ptxt(65, 28, 'Wind', 't2', 'middle');
    return svg(560, 236, s, 'Forward: back to the wing. Reverse: facing it. In both cases the wind reaches you before the wing.');
  };
  F.fig_forces = () => {
    let s = defs + side(270, 110, 1.7);
    s += arrow(262, 84, 240, 16) + ptxt(252, 26, 'Lift', 't1') + arrow(316, 106, 384, 84) + ptxt(392, 88, 'Drag', 't1') + arrow(266, 204, 266, 262) + ptxt(278, 256, 'Weight', 't1');
    s += path('M190 110 L60 152', 'curve') + ptxt(56, 176, 'Path through the air', 't2');
    return svg(460, 276, s, 'In a steady glide, lift and drag together balance the weight. The path always slopes down.');
  };
  F.fig_launch = () => {
    let s = defs + path('M10 90 L330 170 L560 262', 'ground');
    [[60, 'Raise', 102], [170, 'Check', 130], [280, 'Decide', 157], [420, 'Run', 206]].forEach(([x, l, y], i) => { s += glider(x, y - 66 - (i === 0 ? -16 : 0), 0.95) + txt(x, y + 22, l, 't1', 'middle'); });
    s += line(330, 60, 330, 230, 'leader') + ptxt(338, 70, 'Last place to stop', 't2 warn') + glider(520, 130, 0.95) + ptxt(520, 104, 'Flying', 't1', 'middle');
    return svg(580, 280, s, 'The decision sits before the committed run, while stopping is still easy.');
  };
  F.fig_plf = () => {
    let s = defs + line(20, 170, 500, 170, 'ground');
    s += ['Balls of feet', 'Calf', 'Thigh', 'Buttock', 'Side of back'].map((l, i) => { const x = 54 + i * 88, a = i * 21; return `<g transform="translate(${x} 166) rotate(${a})"><rect x="-6" y="-72" width="12" height="70" rx="6" class="wing"/><circle cx="0" cy="-82" r="9" class="pilot"/></g>` + txt(x, 194, String(i + 1), 't1', 'middle') + txt(x, 210, l, 't2', 'middle'); }).join('');
    return svg(520, 222, s, 'Five contact points in order. Each one takes a share of the impact.');
  };
  F.fig_pattern = () => {
    let s = defs + `<rect x="215" y="70" width="110" height="180" rx="6" class="field"/>`;
    s += arrow(270, 10, 270, 48) + ptxt(284, 32, 'Wind', 't2') + dot(270, 130, 6) + ptxt(282, 134, 'Target', 't1');
    s += path('M120 70 a26 26 0 1 1 -0.1 0', 'curve') + path('M120 122 L120 262 Q120 282 140 282 L250 282 Q270 282 270 262 L270 142', 'curve" marker-end="url(#ah)');
    s += ptxt(120, 58, 'Hold, 100 m or more', 't2', 'middle') + ptxt(108, 200, 'Downwind', 't1', 'end') + ptxt(108, 216, 'from about 50 m', 't2', 'end') + ptxt(195, 304, 'Base', 't1', 'middle') + ptxt(282, 222, 'Final', 't1');
    return svg(420, 316, s, 'The pattern from above. Heights are above the landing field.');
  };
  F.fig_ridge = () => {
    let s = defs + path('M10 240 L210 240 Q300 230 380 110 Q400 88 430 96 L550 140 L550 260 L10 260 Z', 'hill');
    s += path('M250 218 Q330 170 372 104 L352 30 L214 96 Z', 'liftzone');
    [[200, 0], [160, 34], [120, 68]].forEach(([y, d]) => { s += flow(`M20 ${y} Q200 ${y} 290 ${y - 60 - d * 0.2} T 470 ${40 + (y - 120) * 0.25}`); });
    s += glider(300, 84, 0.9) + ptxt(258, 60, 'Lift band', 't1', 'middle') + ptxt(24, 108, 'Wind', 't1') + ptxt(470, 190, 'Sheltered side', 't2', 'middle');
    return svg(560, 264, s, 'Air rises in front of the slope and just above it.');
  };
  F.fig_rotor = () => {
    let s = defs + path('M10 220 L70 220 Q130 210 180 110 Q194 86 210 112 Q250 210 300 220 L560 220 L560 240 L10 240 Z', 'hill');
    s += flow('M20 150 Q110 150 170 82 Q200 58 250 74 Q380 110 540 104') + flow('M20 110 Q110 110 180 56 Q220 40 300 54 L540 64');
    s += path('M262 150 a24 20 0 1 1 -6 -14', 'swirl') + path('M340 172 a22 17 0 1 1 -6 -12', 'swirl') + path('M420 184 a17 13 0 1 1 -5 -9', 'swirl');
    s += ptxt(196, 34, 'Fastest wind', 't1', 'middle') + ptxt(330, 134, 'Rotor', 't1 warn', 'middle') + leader(300, 208, 540, 208) + ptxt(446, 212, 'up to about 7 × the height', 't2', 'middle') + ptxt(24, 90, 'Wind', 't1');
    return svg(560, 246, s, 'Smooth in front, fast on top, broken behind.');
  };
  F.fig_row = () => {
    let s = defs + path('M330 10 Q300 150 340 290 L440 290 L440 10 Z', 'hill') + txt(392, 150, 'Ridge', 't1', 'middle');
    s += glider(270, 236, 0.9) + glider(270, 40, 0.9) + arrow(270, 214, 270, 162) + path('M270 78 Q268 112 206 142', 'curve" marker-end="url(#ah)');
    s += ptxt(238, 252, 'Ridge on the right: holds course', 't2', 'end') + ptxt(238, 40, 'Ridge on the left: moves out', 't2', 'end') + arrow(30, 150, 96, 150) + ptxt(62, 138, 'Wind', 't2', 'middle');
    return svg(450, 300, s, 'Seen from above. The pilot with open air gives way.');
  };
  F.fig_escape = () => {
    let s = defs + path('M10 250 L300 250 Q390 230 440 110 Q456 90 480 104 L560 140 L560 266 L10 266 Z', 'hill');
    s += glider(410, 40, 0.9) + path('M380 56 L190 104 Q120 126 84 226', 'curve" marker-end="url(#ah)') + arrow(20, 40, 90, 40) + ptxt(55, 28, 'Strong wind', 't2', 'middle');
    s += ptxt(280, 62, '1. Straight out', 't1', 'middle') + ptxt(182, 134, '2. Ears, then bar', 't1') + ptxt(108, 206, '3. Land clear of the hill', 't1');
    return svg(560, 270, s, 'Distance from the crest comes first, and losing height comes second.');
  };
  F.fig_thermal = () => {
    let s = defs + path('M10 270 L550 270 L550 286 L10 286 Z', 'hill') + `<rect x="90" y="262" width="120" height="10" class="hot"/>`;
    s += path('M130 262 Q150 180 230 84 L330 84 Q240 180 180 262 Z', 'liftzone') + path('M210 84 Q196 62 226 56 Q234 28 272 38 Q306 18 330 46 Q366 48 356 84 Z', 'cloud');
    s += flow('M150 246 Q170 180 236 108') + flow('M170 246 Q200 180 280 104') + glider(236, 160, 0.8);
    s += ptxt(150, 256, 'Warm, dry field', 't1', 'middle') + ptxt(372, 66, 'Cumulus, flat base', 't1') + arrow(20, 130, 90, 130) + ptxt(55, 118, 'Wind', 't2', 'middle') + ptxt(290, 190, 'The column leans with the wind', 't2') + arrow(420, 110, 420, 160) + ptxt(432, 140, 'Sink around it', 't2');
    return svg(560, 290, s, 'Warm air leaves the ground, drifts with the wind and may build a cloud.');
  };
  F.fig_storm = () => {
    let s = defs + line(10, 230, 550, 230, 'ground');
    s += path('M30 120 Q20 100 48 98 Q60 80 84 92 Q112 86 112 120 Z', 'cloud') + path('M190 124 Q172 96 194 84 Q182 54 212 48 Q226 24 248 44 Q276 52 264 82 Q284 98 270 124 Z', 'cloud') + path('M390 128 Q372 90 394 66 Q340 48 350 28 L540 28 Q536 50 478 62 Q506 92 490 128 Z', 'cloud dark');
    [410, 430, 450, 470].forEach((x) => { s += line(x, 132, x - 8, 222, 'rain'); });
    s += arrow(396, 218, 290, 218) + ptxt(300, 200, 'Gust front', 't1 warn', 'middle');
    s += txt(72, 146, 'Fair', 't1', 'middle') + txt(230, 148, 'Towering: land now', 't1', 'middle') + ptxt(520, 150, 'Storm', 't1', 'middle');
    return svg(560, 246, s, 'Three stages of growth. Cold air spreads along the ground, ahead of the rain.');
  };
  F.fig_airspace = () => {
    let s = defs + line(10, 250, 510, 250, 'ground');
    s += box(20, 16, 480, 34, ['A: from 18,000 ft, permission'], 'warn') + `<rect x="20" y="54" width="480" height="194" rx="7" class="airE"/>` + `<rect x="20" y="208" width="480" height="40" class="airG"/>`;
    s += path('M190 62 L370 62 L370 118 L330 118 L330 172 L304 172 L304 248 L256 248 L256 172 L230 172 L230 118 L190 118 Z', 'airB') + txt(280, 92, 'B or C', 't1', 'middle') + txt(280, 108, 'permission', 't2', 'middle');
    s += path('M410 172 L484 172 L484 248 L410 248 Z', 'airB') + txt(447, 200, 'D', 't1', 'middle') + txt(447, 216, 'permission', 't2', 'middle');
    s += txt(100, 130, 'E', 't1', 'middle') + txt(100, 146, 'no permission', 't2', 'middle') + txt(100, 226, 'G', 't1', 'middle') + txt(100, 241, 'no permission', 't2', 'middle');
    return svg(520, 262, s, 'A simplified side view, not to scale. A chart shows the real shapes and floors.');
  };
  F.fig_path = () => {
    let s = defs + box(16, 50, 120, 58, ['Ground school', 'kit, wind, rules']) + arrow(136, 79, 162, 79) + box(162, 50, 120, 58, ['P1 Beginner', 'supervised flights'], 'hi') + arrow(282, 79, 308, 79) + box(308, 50, 120, 58, ['Practice', '35 flights, 7 days']) + arrow(428, 79, 454, 79) + box(454, 50, 120, 58, ['P2 Novice', 'flying within limits'], 'hi2');
    return svg(590, 150, s, 'The first two US ratings. Exams and witnessed skills are part of both.');
  };

  /* ---------- advanced levels ---------- */
  const cliff = path('M10 232 L170 232 L226 226 L262 108 Q268 96 284 96 L550 92 L550 250 L10 250 Z', 'hill') + path('M10 226 L172 226 L172 250 L10 250 Z', 'sea');
  F.fig_cliff = () => {
    let s = defs + cliff + path('M236 176 L262 96 L262 34 L196 58 Z', 'liftzone');
    s += flow('M20 190 Q150 190 212 130 Q250 66 330 62 L540 66') + flow('M20 130 Q150 130 214 76 Q256 34 340 34 L540 38') + path('M352 88 a20 13 0 1 1 -5 -9', 'swirl');
    s += glider(228, 76, 0.7) + ptxt(24, 112, 'Sea wind', 't1') + ptxt(180, 40, 'Lift band', 't1', 'end') + leader(184, 40, 226, 52) + ptxt(300, 22, 'Fastest air', 't1', 'middle') + txt(400, 122, 'Sinking, broken air', 't2', 'middle') + leader(364, 112, 344, 88) + txt(84, 244, 'Water', 't2', 'middle');
    return svg(560, 254, s, 'The lift stands close to the face. Over the edge the wind speeds up.');
  };
  F.fig_topland = () => {
    let s = defs + path('M10 200 L60 196 L96 86 Q102 74 118 74 L550 74 L550 216 L10 216 Z', 'hill');
    s += line(120, 74, 220, 74, 'zone bad') + line(224, 74, 356, 74, 'zone good') + line(360, 74, 540, 74, 'zone bad') + glider(286, 26, 0.85) + arrow(24, 40, 90, 40) + ptxt(24, 28, 'Wind', 't1');
    s += txt(168, 100, 'Too fast', 't1 warn', 'middle') + txt(168, 118, 'you hover', 't2', 'middle') + txt(290, 100, 'Land here', 't1', 'middle') + txt(290, 118, 'beyond the fast air', 't2', 'middle') + txt(450, 100, 'Too far back', 't1 warn', 'middle') + txt(450, 118, 'sink and rough air', 't2', 'middle');
    return svg(560, 220, s, 'The size of each zone changes with the wind and with the cliff.');
  };
  F.fig_fold = () => {
    let s = defs + path('M250 66 Q340 48 400 116 Q340 88 250 92 Z', 'wing') + path('M250 66 Q214 72 196 98 Q206 128 222 116 Q232 96 250 92 Z', 'wing soft');
    s += path('M396 114 L262 214 M340 88 L260 214 M290 90 L258 214', 'rig') + path('M214 118 Q226 160 250 214', 'rig') + `<circle cx="258" cy="222" r="9" class="pilot"/>`;
    s += arrow(276, 226, 336, 226) + ptxt(344, 230, 'Lean to the open side', 't1') + `<path d="M226 40 Q180 34 150 62" class="curve" marker-end="url(#ah)"/>` + ptxt(136, 82, 'It wants to turn here', 't2 warn', 'middle') + ptxt(180, 142, 'Folded', 't1', 'end') + ptxt(412, 116, 'Open, with all', 't1') + ptxt(412, 134, 'your weight', 't1') + ptxt(344, 186, 'Light brake here', 't2');
    return svg(520, 246, s, 'Seen from behind. Stop the turn first, then open the fold.');
  };
  F.fig_blue = () => {
    let s = defs + path('M10 220 L150 220 L214 168 L236 172 L300 220 L550 220 L550 240 L10 240 Z', 'hill') + line(60, 220, 158, 220, 'dark') + line(400, 220, 520, 220, 'pale');
    s += path('M206 164 Q250 100 300 20 L362 20 Q300 110 238 168 Z', 'liftzone') + flow('M100 212 Q160 200 210 160') + flow('M236 150 Q280 90 326 30') + glider(312, 66, 0.75) + arrow(20, 60, 96, 60) + ptxt(20, 48, 'Wind', 't1');
    s += ptxt(108, 192, 'Source', 't1', 'middle') + ptxt(180, 130, 'Trigger', 't1', 'end') + leader(184, 130, 212, 160) + ptxt(392, 84, 'The column leans', 't1') + ptxt(392, 102, 'downwind', 't1') + txt(460, 208, 'Pale ground, less heat', 't2', 'middle') + ptxt(108, 206, 'dark, dry, in the sun', 't2', 'middle');
    return svg(560, 244, s, 'No cloud marks the top. The ground and the wind tell you where to look.');
  };
  F.fig_valley = () => {
    let s = defs + path('M10 60 L60 40 Q150 190 220 214 L340 214 Q420 190 500 40 L550 60 L550 240 L10 240 Z', 'hill');
    [[56, 26, 'Light west wind on top'], [100, 30, '']].forEach(([y, w]) => { s += arrow(262, y, 262 + w, y); });
    [[142, 78], [168, 112], [194, 126]].forEach(([y, w]) => { s += `<g class="fa valley"><line x1="${276 + w / 2}" y1="${y}" x2="${276 - w / 2}" y2="${y}" marker-end="url(#ah)"/></g>`; });
    s += txt(276, 36, 'Light wind on top', 't1', 'middle') + leader(150, 120, 400, 120) + ptxt(276, 124, 'Bumpy layer between them', 't2', 'middle') + txt(276, 232, 'Valley wind, strongest near the floor', 't1', 'middle') + glider(330, 66, 0.7);
    return svg(560, 244, s, 'Longer arrows mean more wind. The two winds can blow in different directions.');
  };
})();
