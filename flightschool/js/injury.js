// Broken bones after an accident. Nothing here is random: the same impact always gives the same result.
// The hit is split into three loads in m/s, and each bone breaks when its share of them passes a limit.
//   v: straight down through the feet and spine   s: onto one side   h: pitched forward into something
// Which bones go first follows published cases: feet, lower back and pelvis lead in falls over 3 m
// (pmc.ncbi.nlm.nih.gov/articles/PMC4578128) and L1 is the most injured vertebra in airborne sports
// (pmc.ncbi.nlm.nih.gov/articles/PMC7063457). The limits themselves are estimates.
const G = 9.81, RUN = 5;               // a runner can absorb about 5 m/s across the ground

// name, bones, limit, share of v, s, h.  # is the side that hits first, % is the other side.
const BONES = [
  ['# ankle', 1, 4.5, 1, 0.6, 0.3], ['# wrist', 1, 3.5, 0.33, 0.8, 1], ['# heel', 1, 6.4, 1, 0.3, 0.2],
  ['lower back (L1)', 1, 6.6, 1, 0.3, 0.2], ['# collarbone', 1, 5.6, 0.3, 0.9, 1], ['# upper arm', 1, 7.5, 0.4, 1, 0.9],
  ['# shin (tibia and fibula)', 2, 8.4, 1, 0.6, 0.6], ['pelvis', 1, 8.8, 1, 1, 0.6], ['% heel', 1, 9, 1, 0.2, 0.2],
  ['% wrist', 1, 7.5, 0.5, 0.4, 1], ['# kneecap', 1, 8.5, 0.5, 0.5, 1], ['% ankle', 1, 10, 1, 0.4, 0.3], ['sacrum', 1, 10, 1, 0.8, 0.4],
  ['lower back (L2)', 1, 10.4, 1, 0.4, 0.3], ['# thigh', 1, 10.8, 1, 0.9, 0.9], ['mid back (T12)', 1, 11.4, 1, 0.5, 0.5],
  ['skull', 1, 11.5, 0.8, 0.8, 1], ['% shin (tibia and fibula)', 2, 11.8, 1, 0.4, 0.5], ['neck (C7)', 1, 12, 0.8, 0.8, 1], ['# shoulder blade', 1, 12, 0.6, 1, 0.8],
  ['breastbone', 1, 12.5, 0.6, 0.6, 1], ['% collarbone', 1, 12.5, 0.6, 0.5, 1], ['jaw', 1, 13, 0.7, 0.6, 1], ['% thigh', 1, 13.5, 1, 0.6, 0.8],
];

export function loads(f) {
  const o = f.outcome, t = o.touch, m = o.hit;
  if (m) { // tree or building
    const wall = m.what === 'house', fast = m.speed > 12, drop = Math.sqrt(2 * G * Math.max(0, m.agl));
    // An open wing usually snags and leaves you hanging. Hit fast, or hit a wall, and you drop as well.
    return { v: wall ? 0.8 * drop : fast ? 0.6 * drop : 0, s: 0, h: m.speed * (wall ? 0.9 : 0.5), caught: !wall && !fast && m.agl > 2 };
  }
  if (!t) return null;
  const b = (t.bank || 0) * Math.PI / 180, slide = Math.max(0, (t.vt ?? t.vh ?? 0) - RUN);
  const k = o.kind === 'water' ? 0.5 : o.kind === 'reserve' && o.opened ? 0.75 : 1; // water gives way; under a reserve you can roll
  return { v: k * t.vn * Math.abs(Math.cos(b)), s: k * Math.hypot(t.vn, (t.vt ?? 0) * 0.5) * Math.sin(Math.min(b, Math.PI / 2)), h: k * slide };
}

// null when the flight did not end in an accident.
export function injuries(f) {
  const kind = f.outcome.kind;
  if (!['tree', 'crash', 'hard', 'fall', 'reserve', 'water', 'tripped', 'dragged'].includes(kind)) return null;
  const L = loads(f) || { v: 0, s: 0, h: 0 }, list = [], load = (a, b, c) => Math.hypot(a * L.v, b * L.s, c * L.h);
  const right = f.outcome.touch?.lean ? f.outcome.touch.lean > 0 : (f.seed || 1) % 2 === 0, [one, two] = right ? ['right', 'left'] : ['left', 'right'];
  for (const [name, n, limit, a, b, c] of BONES) if (load(a, b, c) >= limit) {
    const part = name.replace(/^[#%] /, ''), first = list.find(x => x.part === part);
    if (first) { first.name = /shin/.test(part) ? 'both shins (tibia and fibula)' : `both ${part}s`; first.n += n; } else list.push({ part, name: name.replace('#', one).replace('%', two), n });
  }
  const r = load(0.6, 1, 0.9); if (r >= 6) { const n = Math.min(14, 2 + Math.floor((r - 6) / 0.9)); list.push({ part: 'ribs', name: `${n} ribs`, n }); }
  return { count: list.reduce((a, b) => a + b.n, 0), list, worst: Math.max(L.v, L.s, L.h), caught: !!L.caught, spine: list.some(b => /back|neck|sacrum/.test(b.name)) };
}

export function injuryText(f) {
  const i = injuries(f); if (!i) return null;
  const names = i.list.map(b => b.name), all = names.length > 1 ? names.slice(0, -1).join(', ') + ' and ' + names[names.length - 1] : names[0] || '';
  const after = i.worst > 15 ? 'Many pilots do not survive a hit this hard.' : i.spine ? 'With a back injury you must lie still and wait for rescue.' : i.caught && i.count ? 'The wing snagged and left you hanging. Wait for help to get down.' : i.count > 2 ? 'You would need a rescue and surgery.' : i.count ? 'Your season is probably over.'
    : i.caught ? 'The wing snagged and held you. Stay put and wait for help: many people are hurt climbing down.' : f.outcome.kind === 'water' ? 'Drowning is the danger here.' : 'Bruises, and perhaps a sprain.';
  return { count: i.count, title: i.count ? `You broke ${i.count} bone${i.count > 1 ? 's' : ''}` : 'No broken bones', text: (all ? all[0].toUpperCase() + all.slice(1) + '. ' : '') + after };
}
