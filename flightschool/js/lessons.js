// Lessons, conditions, the radio instructor and the debrief.
import { FIELD, HILL_LZ, FLAT } from './terrain.js';
import { SITES } from './sites.js';
import { U } from './units.js';

const lerp = (a, b, t) => a + (b - a) * Math.min(1, Math.max(0, t));
const off = f => { const o = f.outcome?.touch, l = f.lz; return o ? Math.hypot(o.x - l.x, o.z - l.z) : Infinity; };
const feet = f => f.outcome?.kind === 'landed' && f.outcome.touch.vn < 2.4;
const into = f => (f.outcome?.touch?.into ?? 0) > 0.8;

// USHPA P2 operating limits: 12 mph steady, 15 mph gusts, 25 degrees off the slope.
export const LIMIT = { wind: 19, gust: 24, angle: 25, p3: 24 };   // P3: 15 mph steady (paraglidingsanfrancisco.com)

const DAYS = [
  { id: 'good', ok: true, w: { wind: 10, from: 268, gust: 0.12, turb: 0.12, wstar: 0.9, base: 1500 }, why: 'Light, steady wind straight up the slope. This was a good day to fly.' },
  { id: 'smooth', ok: true, w: { wind: 7, from: 276, gust: 0.06, turb: 0.05, wstar: 0, base: 1700, sunEl: 17, sunAz: 262 }, why: 'Light evening air, on the face. This was a good day to fly.' },
  { id: 'gusty', ok: false, w: { wind: 19, from: 272, gust: 0.5, turb: 0.9, wstar: 3.6, base: 1500, cover: 0.5 }, why: 'The sock kept swinging from slack to full. Gusts at launch went past the 24 km/h limit for a new pilot.' },
  { id: 'cross', ok: false, w: { wind: 16, from: 325, gust: 0.2, turb: 0.3, wstar: 1, base: 1500 }, why: 'The wind crossed the slope by more than 25 degrees. It pulls the wing over sideways and makes rough air behind every spur.' },
  { id: 'lee', ok: false, w: { wind: 25, from: 92, gust: 0.25, turb: 0.3, wstar: 0, base: 1500 }, why: 'The wind came over the back. Launch felt almost calm because it sat in the wind shadow, but the sock on the crest showed strong wind from behind. That is rotor.' },
  { id: 'storm', ok: false, w: { wind: 9, from: 262, gust: 0.15, turb: 0.2, wstar: 2, base: 1300, storm: 1, cover: 0.6, change: t => ({ speed: lerp(1, 4, (t - 170) / 50), gust: lerp(0.15, 0.5, (t - 160) / 40) }) }, why: 'A thunderstorm was growing in the west. Launch was pleasant, but a storm can send strong wind out many [[kilometres|miles]] ahead of the rain.' },
  { id: 'rising', ok: false, w: { wind: 15, from: 270, gust: 0.22, turb: 0.2, wstar: 0, base: 1500, grey: 1, change: t => ({ speed: 1 + Math.max(0, t - 40) / 260, gust: 0.22 + t / 1500 }) }, why: 'The wind was already near the limit and rising minute by minute. It would have been too strong to fly forward against before you landed.' },
];

export const LESSONS = [
  { id: 'kite', name: 'Raise the wing', where: 'Flat field', time: '3 min', site: () => FLAT, lz: FLAT, lines: 'full', gliders: 2, birds: 0,
    w: () => ({ wind: 17, from: 270, gust: 0.04, turb: 0.04, wstar: 0, base: 1600, cover: 0.2 }),
    goal: 'Hold the wing overhead for 30 seconds in total, then pull it down with both brakes.',
    air: 'Smooth west wind, 17 km/h. Wind lines everywhere.',
    how: ['Hold W to walk forward and pull the wing up.', 'As it comes overhead, dab both brakes so it does not shoot past you.', 'If it leans, step towards the low side with A or D. Let go of W when the wind alone holds it up.'],
    tasks: f => [[`Wing overhead ${Math.min(30, Math.floor(f.overhead))} of 30 s`, f.overhead >= 30], ['Wing pulled down with the brakes', f.overhead >= 30 && f.state === 'ended']],
    coach: f => f.state === 'laid' ? (f.failed && f.t - f.failT < 5 ? (f.failed === 'front' ? 'It overshot and fell in front. Dab the brakes as it comes up.' : 'It fell to the side. Step under the low side sooner.') : 'Hold W to walk forward. Keep a steady pull.') :
      f.overhead >= 30 ? 'That is 30 seconds. Now hold ↓ all the way to drop the wing.' : f.psi < -0.6 ? 'Keep walking, it is coming up.' : f.psi > 0.25 ? 'It is surging. Dab ↓ now.' : f.phi > 0.16 ? 'Leaning right. Step right with D.' : f.phi < -0.16 ? 'Leaning left. Step left with A.' : f.psi < -0.3 ? 'It is dropping back. Hands up, walk forward.' : 'Good. Small movements. Look up at it with C.',
    tick: f => { if (f.overhead >= 30 && f.state === 'laid') f.end('kited'); } },

  { id: 'hop', name: 'First flights', where: 'Training hill, 42 m', time: '2 min', site: t => t.hillLaunch, lz: HILL_LZ, lines: 'full', gliders: 0, birds: 0,
    w: r => ({ wind: 7 + 2 * r, from: 270, gust: 0.04, turb: 0.03, wstar: 0, base: 1600, cover: 0.2 }),
    goal: 'Launch, fly straight with hands up, and land on your feet facing the wind.',
    air: 'Light west wind up the slope, about 8 km/h. Wind lines everywhere.',
    how: ['Hold W and keep running until your feet leave the ground. Most failed launches are runs that stop early.', 'Fly with hands up at about 38 km/h. Steer with A and D.', 'Flare between 1.5 and 1 m: one smooth pull on ↓, all the way down. Too high and you drop.'],
    tasks: f => [['Launch', !!f.log.launchWind], ['Land on your feet', feet(f)], ['Land facing the wind', f.state === 'ended' && into(f) && f.outcome.kind === 'landed']],
    coach: f => f.state === 'laid' ? (f.touch ? null : 'Wind is on your face. Hold W and run.') : f.state === 'ground' ? (f.touch ? 'Down. Hold ↓ to drop the wing.' : f.psi > 0.3 ? 'Wing is surging. Dab ↓.' : f.psi > -0.35 ? 'Wing is up. Keep running! A touch of ↓ helps it lift.' : 'Run, run.') :
      f.t - f.launchedAt < 4 ? 'You are flying. Let the brakes up gently and sit back.' : f.agl > 12 ? (Math.abs(f.glider.bank) > 0.35 ? 'Too much bank. Ease off.' : (f.glider.ctl.bl + f.glider.ctl.br) / 2 > 0.45 ? 'Hands up. You are flying slowly.' : 'Good. Hands up, look at the field, keep it straight.') : f.agl > 1.4 ? 'Hands up, stay straight. Wait for it.' : 'Flare! Hold ↓.' },

  { id: 'glide', name: 'Turns and a planned landing', where: 'Main ridge, 387 m', time: '8 min', site: t => t.launch, lz: FIELD, lines: 'low', gliders: 2, birds: 0,
    w: r => ({ wind: 8 + 3 * r, from: 266 + 8 * r, gust: 0.08, turb: 0.07, wstar: 0, base: 1700, cover: 0.25, sunEl: 24, sunAz: 128 }),
    goal: 'Turn well, lose height beside the field, and land within 25 m of the yellow ring. The P2 standard is 7.6 m, the ring itself.',
    air: 'Calm morning, wind about 9 km/h. Wind lines only near the ground.',
    how: ['Turn by leaning first (A or D), then adding brake on the same side (← or →).', 'You arrive with height to spare. Use it up upwind of the field, never downwind.', 'From about 50 m: fly downwind past the target, turn across the wind, then turn into the wind for a long straight final.'],
    tasks: f => [['One full 360° turn', f.log.turns > 0], [`Land within 25 m${f.state === 'ended' && f.outcome.touch ? ` (${U.m(off(f))})` : ''}`, off(f) <= U.pick(25, 24.384) && feet(f)], ['Land facing the wind', f.outcome?.kind === 'landed' && into(f)]],
    coach: f => { if (f.state === 'laid') return f.touch ? null : 'Check the sock and the sky ahead. When you are ready, hold W and run.'; if (f.state === 'ground') return f.touch ? 'Hold ↓ to drop the wing.' : 'Run until you are flying.'; const a = f.agl, d = Math.hypot(f.p[0] - f.lz.x, f.p[2] - f.lz.z);
      if (f.t - f.launchedAt < 5) return 'Clean. Fly away from the hill first.'; if (Math.abs(f.glider.bank) > 0.8) return 'Too steep. Let the inside brake up and lean out of it.'; if (a < 1.4) return 'Flare! Hold ↓.'; if (a < 25) return 'Straight now, hands up. No more turns.'; if (d < 500 && a < 60) return 'Time to set up. Cross wind, then into wind.'; if (d < 420 && a > 90) return 'Lose height here with S-turns or gentle 360s, upwind of the ring.'; if (a > 90 && !f.log.turns) return 'Try a full turn: lean, then brake. Look where you are turning.'; return 'Head for the ring in the field below. Watch the sock beside it.'; } },

  { id: 'ridge', name: 'Soar the ridge', where: 'Main ridge, 387 m', time: '12 min', site: t => t.launch, lz: FIELD, lines: 'ask', gliders: 5, birds: 3,
    w: r => ({ wind: 13 + 1.5 * r, from: 266 + 8 * r, gust: 0.12, turb: 0.14, wstar: 0, base: 1500, cover: 0.35, sunEl: 27, sunAz: 240 }),
    goal: 'Stay above launch height for 5 minutes in total, then land in the main field.',
    air: 'Steady west wind, about 19 km/h at launch, the P2 limit. Press L to see the wind for 5 seconds, three times.',
    how: ['Lift lies in a band in front of the hill. Watch where the other gliders go up.', 'Fly along the ridge with your nose angled into the wind. Turn away from the hill every time.', 'Never drift behind the crest. The air there sinks and tumbles.'],
    tasks: f => [[`Above launch ${fmt(Math.min(300, f.log.aboveLaunch))} of 5:00`, f.log.aboveLaunch >= 300], ['Stay out of the air behind the hill', f.state === 'ended' && f.log.air > 20 && f.log.lee < 4], ['Land on your feet in the field', feet(f) && off(f) < 160]] },

  { id: 'thermal', name: 'Climb in thermals', where: 'Main ridge, 387 m', time: '15 min', site: t => t.launch, lz: FIELD, lines: 'off', gliders: 6, birds: 9,
    w: r => ({ wind: 6 + 2 * r, from: 262 + 16 * r, gust: 0.2, turb: 0.18, wstar: 2.7, wide: 1.35, base: 1350, cover: 0.35, sunEl: 46, sunAz: 215 }),
    goal: 'Gain 300 m in rising air, then land in the main field.',
    air: 'Warm midday, light wind, cumulus at 1,350 m above the valley. No wind lines.',
    how: ['Look for circling birds and gliders, and for flat-based clouds that are still growing.', 'When the beeper climbs and holds, turn. If the climb fades on one side, shift the circle towards the strong side.', 'Expect the wing to surge as you leave the lift. Catch it with a quick dab of ↓.'],
    tasks: f => [[`Best climb ${U.m(f.log.gain)} of [[300 m|1,000 ft]]`, f.log.gain >= U.pick(300, 304.8)], ['Land on your feet in the field', feet(f) && off(f) < 160]] },

  { id: 'decide', name: 'Fly or walk away', where: 'Main ridge, 387 m', time: '2 to 10 min', site: t => t.launch, lz: FIELD, lines: 'off', gliders: 0, birds: 3, decide: true,
    w: (r, seed) => { const d = DAYS[(seed * 5 + 3) % DAYS.length]; return { ...d.w, day: d }; },
    goal: 'Judge the day. Launch and land safely if it is good, or press K to walk away if it is not. Three right calls in a row.',
    air: 'Unknown. Working it out is the lesson.',
    how: ['Watch for at least a minute. Look at the sock beside you, the one on the crest behind you, the smoke and the sky.', 'New pilots stay under 19 km/h, with gusts under 24 km/h, and wind within 25° of straight up the slope.', 'If you launch on a bad day, the air will behave like a bad day.'],
    tasks: f => { const d = f.air.w.day; const right = f.state === 'ended' && (d.ok ? feet(f) : f.outcome.kind === 'walked'); return [['Make the right call', right], [`Right calls in a row: ${f.streak || 0} of 3`, (f.streak || 0) >= 3]]; } },

  { id: 'free', name: 'Your own weather', where: 'Any launch', time: 'As long as you like', site: t => t.launch, lz: FIELD, lines: 'off', gliders: 5, birds: 6, free: true,
    w: () => ({}), goal: 'Set the wind, gusts and thermals, then go and see what they do.', air: 'Set below.', how: [], tasks: () => [] },

  // ---------- Advanced: opened by passing every training level ----------
  { id: 'coast', adv: true, place: 'coast', wing: 'school', name: 'Sea cliffs', where: 'School wing, 90 m cliff', time: '15 min', site: t => t.launch, lz: SITES.coast.field, lines: 'off', gliders: 5, birds: 4,
    route: [{ ...SITES.coast.light, r: 160 }],
    w: r => ({ wind: 19 + 2 * r, from: 266 + 8 * r, gust: 0.07, turb: 0.06, wstar: 0, base: 1100, cover: 0.3, sunEl: 21, sunAz: 246 }),
    goal: 'Soar the cliff north, cross the river mouth, fly round the lighthouse and come back to land on top.',
    air: 'Smooth sea wind, about [[20 km/h|13 mph]], above the P2 limit and inside the P3 limit of [[24|15]]. The lift band is narrow and low.',
    how: ['Stay in front of the edge. The air speeds up over the top, and it can carry you back over the land.', 'The cliff stops at the river mouth, and so does the lift. Gain all the height you can before you cross.', 'To land on top, come in from behind the launch, into the wind, beyond the edge. If you get low in front, land on the beach. Never on the water.'],
    tasks: f => [['Fly round the lighthouse', f.log.tp > 0], [`Land on top within 80 m of the ring${f.state === 'ended' && f.outcome.touch ? ` (${U.m(off(f))})` : ''}`, f.log.tp > 0 && feet(f) && off(f) <= U.pick(80, 79.248)]] },

  { id: 'sport', adv: true, place: 'valley', wing: 'sport', name: 'A sharper wing', where: 'Sport wing, home valley', time: '20 min', site: t => t.launch, lz: FIELD, lines: 'off', gliders: 6, birds: 9,
    route: [{ ...SITES.valley.chapel, r: 200 }],
    w: r => ({ wind: 7 + 2 * r, from: 262 + 16 * r, gust: 0.24, turb: 0.24, wstar: 3.1, wide: 1.3, rise: 4.5, base: 1500, cover: 0.35, sunEl: 58, sunAz: 195 }),
    goal: 'Climb [[400 m|1,300 ft]], fly round the red-roofed chapel 2.4 km to the north, and land back in the main field.',
    air: 'Stronger spring thermals, light west wind, cumulus at 1,500 m above the valley.',
    how: ['This is an EN C wing. It glides further and reaches 55 km/h on full bar, but it folds sooner, folds further and opens more slowly.', 'Fly it actively: feel for the surge as you leave lift, and stop it with a quick dab of ↓.', 'Ease off the bar in rough air. A fold on full bar is the hardest kind.'],
    tasks: f => [[`Best climb ${U.m(f.log.gain)} of [[400 m|1,300 ft]]`, f.log.gain >= U.pick(400, 396.24)], ['Fly round the chapel', f.log.tp > 0], ['Land on your feet in the field', feet(f) && off(f) < 160]] },

  { id: 'desert', adv: true, place: 'desert', wing: 'sport', name: 'Across the desert', where: 'Sport wing, 970 m launch', time: '25 min', site: t => t.launch, lz: SITES.desert.field, lines: 'off', gliders: 6, birds: 6,
    route: [{ ...SITES.desert.butte, r: 350 }],
    w: r => ({ wind: 7 + 2 * r, from: 255 + 20 * r, gust: 0.3, turb: 0.34, wstar: 3.7, base: 3000, blue: 1, rise: 5, cover: 0, sunEl: 44, sunAz: 222 }),
    goal: 'Leave the mountain, fly round the flat-topped butte, and glide out to land on the dry lake, 8 km away.',
    air: 'Hot and dry. Strong, rough thermals and no clouds to mark them.',
    how: ['Look for dust devils, birds and other gliders. A dust devil shows a strong thermal, but stay well above it.', 'You cannot reach the lake from launch height. Climb before you leave the range, and again on the way.', 'Between thermals the air sinks. Speed up through it, and slow down where it rises.'],
    tasks: f => [['Fly round the butte', f.log.tp > 0], ['Land on the dry lake', f.log.tp > 0 && feet(f) && off(f) < 700]] },

  { id: 'alpine', adv: true, place: 'alpine', wing: 'mini', name: 'Down from the snow', where: 'Mini wing, 1,650 m launch', time: '20 min', site: t => t.launch, lz: SITES.alpine.field, lines: 'off', gliders: 3, birds: 3,
    route: [{ ...SITES.alpine.hut, r: 200 }],
    w: r => ({ wind: 14 + 2 * r, from: 264 + 12 * r, gust: 0.12, turb: 0.14, wstar: 0, base: 2600, cover: 0.3, sunEl: 27, sunAz: 225, breeze: { wind: 17 + 3 * r, from: 352, top: 380 } }),
    goal: 'Launch a 14 m² wing from the snow, pass the hut on its shelf, and land by the ring in the valley.',
    air: 'Light west wind on top. In the afternoon the valley fills with its own wind, from a different direction.',
    how: ['A mini wing needs a long, hard run. Keep going well after you feel it lift.', 'It flies at about 50 km/h, sinks faster and turns quickly. Leave room for everything.', 'Read the valley sock before you choose your final. Then flare late and hard, because you arrive fast.'],
    tasks: f => [['Pass the hut', f.log.tp > 0], [`Land within 60 m of the ring${f.state === 'ended' && f.outcome.touch ? ` (${U.m(off(f))})` : ''}`, feet(f) && off(f) <= U.pick(60, 60.96)], ['Land facing the wind', f.outcome?.kind === 'landed' && into(f)]] },
];

// The levels to pass before the advanced ones open.
export const BASIC = LESSONS.filter(l => !l.adv && !l.free).map(l => l.id);

export const fmt = s => `${Math.floor(s / 60)}:${String(Math.floor(s % 60)).padStart(2, '0')}`;

const HEAD = { landed: ['Landed', ''], kited: ['Wing down, under control', ''], tripped: ['You fell on the launch run', 'The wing was not lifting enough and you fell. Wind from behind, or brakes left up at the end of the run, are the usual causes.'],
  dragged: ['Dragged by the wing', 'The wind pulled the open wing and you with it. In wind this strong, pull one brake or a rear riser at once to kill the wing. Better still, do not launch.'],
  tree: ['Into the trees', 'You hit trees. Pick an escape route early: turning away from the hill always comes before getting back into lift.'],
  water: ['Into the river', 'A water landing is one of the most dangerous, because the wing and lines trap you.'], crash: ['Hard crash', ''], fall: ['Too fast across the ground', 'You touched down faster than a person can run. Land into the wind and flare.'],
  hard: ['Heavy landing', 'You hit hard enough to be hurt. A real pilot would try to roll out of it.'], reserve: ['Down under the reserve', ''], away: ['Out of the area', 'You left the flying area, so the flight ends here.'], midair: ['Mid-air collision', 'You flew into another glider. Look before every turn, and give way to the glider on your right.'], walked: ['You walked away', ''] };

export function debrief(f, lesson) {
  const house = f.outcome.kind === 'tree' && f.outcome.hit?.what === 'house', [title, base] = house ? ['Into a building', 'You hit a building. Keep well clear of the village, and plan the landing over open ground.'] : HEAD[f.outcome.kind], t = f.outcome.touch, l = f.log, n = [], day = f.air.w.day, ask = (k, v) => n.push([k, v]);
  if (base) ask('What happened', base);
  if (f.wing.id === 'mini' && ['fall', 'hard', 'tripped'].includes(f.outcome.kind)) ask('Mini wing', 'A small wing flies and lands about a third faster. Its flare is short, so start it late and pull all of it.');
  if (f.outcome.kind === 'crash') ask('What happened', t.bank > 40 ? `You hit the ground banked at ${t.bank.toFixed(0)}°. Keep turns shallow below 30 m.` : `You hit at ${U.ms(t.vn)} straight down. ${l.stalls ? 'The wing was stalled. Flare later, in one pull.' : l.cols ? 'The wing had folded close to the ground.' : ''}`);
  if (f.outcome.kind === 'reserve') ask('Reserve', f.outcome.opened ? 'It opened in time. Pilots who wait for the wing to recover close to the ground often throw too late.' : 'Thrown too low to open. Throw at once when control is lost near the ground.');
  if (f.outcome.kind === 'walked' && !day) ask('Decision', 'Packing up is always a valid choice.');
  if (day) ask(day.ok ? (f.outcome.kind === 'walked' ? 'Too cautious' : 'Right call') : f.outcome.kind === 'walked' ? 'Right call' : 'Wrong call', day.why);
  if (t && f.outcome.kind === 'landed') {
    ask('Touchdown', `${U.ms(t.vn)} down, ${U.kmh(t.vh * 3.6)} across the ground. ${t.vn < 1.3 ? 'Soft.' : t.vn < 2.4 ? 'Fine on your feet.' : 'Heavy. Start the flare between 1.5 and 1 m, and pull it all the way through.'}`);
    if (t.into < 0.8) ask('Direction', 'You did not land into the wind. That adds the wind to your landing speed instead of taking it away.');
    if (lesson.id !== 'kite' && off(f) < 900) ask('Accuracy', `${U.m(off(f))} from the ring. The P2 task is 7.6 m, five times in a row.`);
  }
  if (l.launchWind > (lesson.adv ? LIMIT.p3 : LIMIT.wind) + U.pick(1, 1.2) && !day) ask('Launch wind', `${U.kmh(l.launchWind)}, above the ${lesson.adv ? LIMIT.p3 : LIMIT.wind} km/h steady limit for a ${lesson.adv ? 'P3' : 'P2'} pilot.`);
  if (l.cols) ask('Collapses', `The wing folded ${l.cols} time${l.cols > 1 ? 's' : ''}. Light brake pressure and quick dabs as the wing surges keep it open.`);
  if (l.stalls) ask('Stall', 'You pulled past the stall point. In flight, keep the brakes above two thirds. After a stall, hands up at once and be ready for the surge.');
  if (l.lee > 4) ask('Lee side', `You spent ${l.lee.toFixed(0)} s in the wind shadow behind the hill, where the air sinks and tumbles.`);
  if (l.maxG > 2.6) ask('Spiral', `You reached ${l.maxG.toFixed(1)} G. Steep spirals can lock in, and pilots have blacked out in them.`);
  if (f.closest < 30) ask('Traffic', `You passed ${U.m(Math.max(0, f.closest))} from another glider. Keep at least 30 m.`);
  return { title: f.outcome.kind === 'water' && f.terrain.sea ? 'Into the sea' : title, notes: n };
}
