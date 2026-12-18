// The setting rules: an event card may only say what is true of the place it fires in. Every card is read in every city it can
// fire in (its own gate plus the variant that city gets), and the words it uses are checked against what the city is.
// When one of these fails, fix the rule (a city flag or an event gate in src/data), not the sentence for one city.
import { describe, it, expect } from 'vitest';
import fs from 'node:fs';
import path from 'node:path';
import { Sim } from './engine';
import { CITIES, CITY, EVENTS, EVENT } from './data';
import { eventChance, eventFitsCity, localized, OKTOBERFEST, rollEvents, type RollCtx } from './events';
import { skiSeason, workoutPlace } from './engine';
import { makeRng } from './rng';
import { workoutTitle } from '../../minigames/workout/pools';
import type { City, GameEvent, RunState } from '../types';

const base = (): RunState => { const s = Sim.createRun(7, undefined, 'east'); const v = Sim.setPack(s, [{ id: 'laptopkit', bag: 'checked', x: 0, y: 0 }, { id: 'clothes1', bag: 'checked', x: 3, y: 0 }]); return { ...v.state!, phase: 'city', visited: ['orangecounty', 'lisbon', 'madrid'] }; };
const inCity = (id: string): RunState => ({ ...base(), cityId: id });
/** Every sentence the card can show in this city: the variant this city gets, its alternates and every mitigated line. */
function linesIn(ev: GameEvent, cityId: string, ctx: RollCtx = {}): string[] {
  const e = localized(ev, inCity(cityId), ctx);
  return [e.text, ...(e.texts ?? []), e.mitigatedText ?? '', ...Object.values(e.mitigatedTextBy ?? {})].filter(Boolean);
}
/** (event, city) pairs where the card can appear: rolled ones by their gate, the forced ones by the same gate. */
const pairs = () => EVENTS.flatMap(ev => CITIES.filter(c => eventFitsCity(ev, c.id)).map(c => ({ ev, c })));
function offenders(test: RegExp, allowed: (c: City, ev: GameEvent) => boolean, ctx: RollCtx = {}): string[] {
  const out: string[] = [];
  for (const { ev, c } of pairs()) if (!allowed(c, ev)) for (const l of linesIn(ev, c.id, ctx)) if (test.test(l)) out.push(`${ev.id} @ ${c.id}: ${l.slice(0, 90)}`);
  return out;
}

describe('city flags agree with the city', () => {
  it('a sea you can swim in is on a coast; swimming needs water and the blurb has the last word', () => {
    for (const c of CITIES) {
      if (c.seaSwim) expect(c.coast, c.id).toBe(true);
      if (c.activities.includes('swim')) expect(!!c.seaSwim || !!c.swimWater, `${c.id} lists swim with nowhere to swim`).toBe(true);
      for (const a of ['kite', 'surf', 'scuba'] as const) if (c.activities.includes(a)) expect(c.seaSwim, `${c.id}: ${a} needs a warm sea`).toBe(true);
      if (/not for swimming|can'?t swim|cannot swim/i.test(c.blurb)) { expect(c.seaSwim, c.id).toBeFalsy(); expect(c.activities, c.id).not.toContain('swim'); }
      if (c.activities.includes('ski')) expect(c.mountains, `${c.id}: skiing without mountains`).toBe(true);
    }
    expect(CITY.mumbai.activities).not.toContain('swim'); expect(CITY.bangkok.activities).not.toContain('swim');
  });
  it('English is the local language in every US and UK town, and nowhere it is not', () => {
    for (const c of CITIES) {
      if (c.country === 'USA' || c.country === 'UK') expect(c.english, c.id).toBe(true);
      if (c.english) expect(['USA', 'UK', 'Honduras', 'Iceland', 'Netherlands'].includes(c.country), `${c.id} (${c.country}) marked English`).toBe(true);
    }
    for (const id of ['reykjavik', 'jokulsarlon', 'amsterdam']) expect(CITY[id].english, `${id}: everybody answers in English`).toBe(true);
    expect(CITY.montreal.english).toBeFalsy();
  });
  it('every eventWeights entry names an event that can actually happen in that city', () => {
    for (const c of CITIES) for (const id of Object.keys(c.eventWeights)) {
      expect(EVENT[id], `${c.id}: ${id}`).toBeDefined();
      if (c.eventWeights[id] <= 0) continue;
      expect(eventFitsCity(EVENT[id], c.id), `${c.id} weights ${id} but its gate never lets it fire there`).toBe(true);
      if (id === 'windday') expect(c.activities, `${c.id}: windday needs a kite town`).toContain('kite');
    }
  });
});

describe('an event only says what is true where it fires', () => {
  it('the haircut, the market and the bookshop need a language barrier; in an English-speaking town they get one of their own', () => {
    const BARRIER = /\bmime|half followed|English paperbacks|only point at|phrasebook|in translation|no common language/i;
    expect(offenders(BARRIER, c => !c.english)).toEqual([]);
    for (const id of ['joshuatree', 'london', 'denver', 'roatan']) expect(linesIn(EVENT.haircut, id).join(' ')).not.toMatch(/mime/);
    expect(linesIn(EVENT.haircut, 'tokyo').join(' ')).toMatch(/mime/);
  });
  it('no swimming, sea, beach or shoreline where there is no sea to swim in (Mumbai: "not for swimming")', () => {
    expect(offenders(/\b(swim|swims|swimming|sea|ocean|beach|shoreline|shallows|salt-crusted)\b/i, c => !!c.seaSwim)).toEqual([]);
    for (const id of ['mumbai', 'munich', 'denver', 'kathmandu', 'hallstatt', 'bangkok']) {
      expect(eventChance(EVENT.oceanswim, inCity(id), {}).chance, id).toBe(0);
      expect(eventFitsCity(EVENT.shark, id), id).toBe(false);
      expect(eventChance(EVENT.gooddaycoast, inCity(id), {}).chance, id).toBe(0);
    }
    expect(eventChance(EVENT.oceanswim, inCity('laventana'), {}).chance).toBeGreaterThan(0);
  });
  it('peaks, mountains and valleys only where there are mountains; a moose or a stag only where it lives', () => {
    expect(offenders(/\b(peaks?|mountains?|valley)\b/i, c => !!c.mountains)).toEqual([]);
    expect(offenders(/\b(moose|stag|reindeer|guanaco|ibex|chamois)\b/i, c => !!c.wildlife)).toEqual([]);
    expect(offenders(/\{wildlife\}/, c => !!c.wildlife)).toEqual([]);
    expect(offenders(/\b(heather|bracken)\b/i, c => c.country === 'UK')).toEqual([]);
  });
  it('no bus, bank, barber, gym, bakery, market or laundromat in the places with no town', () => {
    expect(offenders(/\b(bus|bank|barber|gym|bakery|market|laundromat|secondhand|fare|menu|awning|across town)\b/i, c => !c.remote)).toEqual([]);
  });
  it('the copy names the lodging the city actually booked', () => {
    const lodging = (c: City) => c.lodgings[0]?.id;
    expect(offenders(/\b(host|listing|apartment)\b/i, c => lodging(c) === 'airbnb' || lodging(c) === 'coliving')).toEqual([]);
    expect(offenders(/\b(the hotel|last hotel|front desk)\b/i, c => lodging(c) === 'hotel')).toEqual([]);
    expect(offenders(/\b(the van|campsite)\b/i, c => lodging(c) === 'campervan')).toEqual([]);
  });
  it('no mosquito swarm in the desert', () => {
    for (const c of CITIES) if (c.arid) expect(eventFitsCity(EVENT.mosquito, c.id), c.id).toBe(false);
  });
  it('travel cards name the destination, never the city you are leaving, and jet lag needs a plane', () => {
    for (const ev of EVENTS) if (ev.when === 'flight' || ev.when === 'leg') for (const l of [ev.text, ...(ev.texts ?? []), ...(ev.variants ?? []).map(v => v.text ?? '')]) expect(l, ev.id).not.toMatch(/\b(to|into) \{city\}/);
    const s = inCity('tokyo');
    expect(eventChance(EVENT.jetlag, s, { transport: 'ship', timezones: 17 }).chance).toBe(0);
    expect(eventChance(EVENT.jetlag, s, { transport: 'flight', timezones: 17 }).chance).toBeGreaterThan(0);
    const r = rollEvents({ ...inCity('lisbon') }, 'flight', { transport: 'flight', to: 'tokyo' }, makeRng(1), 5, e => e.id === 'flightdelay', 50);
    expect(r[0]?.text).toMatch(/The flight to Tokyo/);
    expect(linesIn(EVENT.trainview, 'brussels', { to: 'amsterdam', transport: 'train' }).join(' ')).not.toMatch(/lake/);
    expect(linesIn(EVENT.trainview, 'innsbruck', { to: 'achensee', transport: 'train' }).join(' ')).toMatch(/lake/);
    for (const to of ['innsbruck', 'nikko', 'minakami', 'tabernash']) expect(linesIn(EVENT.trainview, 'munich', { to, transport: 'train' }).join(' '), to).not.toMatch(/lake/);
  });
  it('the back goes on any leg, so the card does not say train', () => {
    for (const l of linesIn(EVENT.backinjury, 'lisbon')) expect(l).not.toMatch(/\btrain\b/);
  });
  it('a forced follow-up still respects its own gate: no heather in Bangkok, no fin in a lake town', () => {
    for (const [id, city] of [['tick', 'bangkok'], ['tick', 'dakhla'], ['shark', 'hallstatt'], ['shark', 'mumbai']] as const) expect(eventFitsCity(EVENT[id], city), `${id} @ ${city}`).toBe(false);
    let s: RunState = inCity('bangkok'); let tick = 0;
    for (let i = 0; i < 400 && s.phase === 'city'; i++) { const r = Sim.cityAction(s, 'explore'); s = { ...r.state, health: 90, energy: 90, mood: 90, money: 50000, day: 100 }; if (s.pendingFollowUp === 'tick') tick++; }
    expect(tick).toBe(0);
  });
  it('the cooked dish that fights back is your own cooking, not a restaurant', () => {
    const s = { ...inCity('lisbon') };
    const cooked = localized(EVENT.foodpoisoning, s, { cause: 'cooked' });
    for (const l of [cooked.text, ...(cooked.texts ?? []), cooked.mitigatedText ?? '']) expect(l).toMatch(/own cooking/);
    expect(linesIn(EVENT.foodpoisoning, 'kathmandu').join(' ')).not.toMatch(/salmon mayo/);
    expect(linesIn(EVENT.foodpoisoning, 'tokyo').join(' ')).toMatch(/salmon mayo/);
  });
  it('a drone crash is not described as a landing', () => {
    expect(localized(EVENT.dronefine, inCity('tokyo'), { cause: 'crash' }).text).not.toMatch(/footage was good|watch the drone land/);
    expect(linesIn(EVENT.dronepermit, 'madrid').join(' ')).not.toMatch(/ranger/);
  });
  it('the card does not promise what the effects do not do', () => {
    expect(EVENT.lostcharger.effects.loseItemTag).toBeUndefined();      // the card is about a cable, the laptop stays
    expect(EVENT.flu.effects.days ?? 0).toBe(0); expect(EVENT.flu.text).not.toMatch(/days lost/);
    if (EVENT.overweight.effects.days) expect(EVENT.overweight.text).toMatch(/miss the flight/);
    for (const ev of EVENTS) if (ev.mitigatedText && ev.mitigatedBy) expect(!!ev.mitigatedEffects, `${ev.id}: its mitigated line can never show without mitigatedEffects`).toBe(true);
  });
  it('Oktoberfest runs on the real 2026 dates, and nobody drinks', () => {
    const munich = (day: number) => eventChance(EVENT.oktoberfest, { ...inCity('munich'), day }, {}).chance;
    expect(munich(OKTOBERFEST[0] - 1)).toBe(0); expect(munich(OKTOBERFEST[0])).toBeGreaterThan(0); expect(munich(OKTOBERFEST[1])).toBeGreaterThan(0); expect(munich(OKTOBERFEST[1] + 1)).toBe(0);
    for (const ev of EVENTS) for (const c of ['munich', 'lisbon']) for (const l of linesIn(ev, c)) expect(l, ev.id).not.toMatch(/\b(prost|beer|pint|wine|cocktail|drunk|hangover)\b/i);
  });
  it('{item} reads as a noun in a sentence, and the delayed suitcase was never in the room', () => {
    const s: RunState = { ...inCity('lisbon'), items: [{ id: 'laptopkit', bag: 'checked', x: 0, y: 0 }, { id: 'hikingboots', bag: 'checked', x: 3, y: 0 }], bagLockedDays: 2 };
    for (let i = 0; i < 20; i++) { const c: RunState = JSON.parse(JSON.stringify(s)); const r = rollEvents(c, 'leave', {}, makeRng(i), 1, e => e.id === 'forgot', 50); if (r[0]) { expect(r[0].text).toMatch(/left the laptop \+ desk kit/); expect(c.items.some(p => p.id === 'hikingboots')).toBe(true); } }
    expect(EVENT.forgot.text).not.toMatch(/your \{item\} is/);
  });
});

describe('activities follow the season and the place', () => {
  it('skis come out in winter, all year only on a glacier', () => {
    expect(skiSeason(CITY.aviemore, 196)).toBe(false); expect(skiSeason(CITY.aviemore, 20)).toBe(true);
    expect(skiSeason(CITY.zermatt, 196)).toBe(true); expect(skiSeason(CITY.tabernash, 350)).toBe(true);
  });
  it('workout titles say what the place is: no acclimatization at sea level, no hotel room in an Airbnb, the swim in the water the town has', () => {
    expect(workoutTitle('hike', workoutPlace(CITY.highlands))).toBe('Hike');
    expect(workoutTitle('hike', workoutPlace(CITY.kathmandu))).toBe('Acclimatization hike');
    expect(workoutTitle('bands', workoutPlace(CITY.lisbon))).toBe('Living room workout');
    expect(workoutTitle('bands', workoutPlace(CITY.newyork))).toBe('Hotel room workout');
    expect(workoutTitle('swim', workoutPlace(CITY.hallstatt))).toBe('Lake swim');
    expect(workoutTitle('swim', workoutPlace(CITY.oban))).toBe('Cold water swim');
    expect(workoutTitle('swim', workoutPlace(CITY.laventana))).toBe('Open water swim');
    expect(workoutTitle('bands', workoutPlace(CITY.london), ['cityrun'])).toBe('City run');
  });
  it('mini-games get the city name, not its id (no "A JOSHUATREE DISH")', () => {
    const s: RunState = { ...inCity('joshuatree'), energy: 90 };
    const cook = Sim.cityAction(s, 'cook'); expect(cook.minigame?.payload.cityName).toBe('Joshua Tree');
  });
});

describe('American spelling in player-facing copy', () => {
  const BRITISH = /\b(colours?|metres?|kilometres?|favourite|travell(ed|ing|er)|centred?|centres|memoris\w*|organis\w*|realis\w*|apologis\w*|hospitalis\w*|neighbours?|harbours?|cancelled|launderette|queue|whilst|grey|flavour|behaviour|theatre|catalogue|programme|licence)\b/i;
  const strings = (v: unknown): string[] => typeof v === 'string' ? [v] : Array.isArray(v) ? v.flatMap(strings) : v && typeof v === 'object' ? Object.entries(v).filter(([k]) => !k.startsWith('_')).flatMap(([, x]) => strings(x)) : [];
  it('no British spellings in the game data', () => {
    const dir = path.resolve(__dirname, '../../data'); const bad: string[] = [];
    for (const f of fs.readdirSync(dir).filter(f => f.endsWith('.json'))) for (const t of strings(JSON.parse(fs.readFileSync(path.join(dir, f), 'utf8')))) if (BRITISH.test(t)) bad.push(`${f}: ${t.slice(0, 80)}`);
    expect(bad).toEqual([]);
  });
  it('no British spellings in the string literals of the game code', () => {
    const root = path.resolve(__dirname, '../..'); const bad: string[] = [];
    const walk = (d: string): string[] => fs.readdirSync(d, { withFileTypes: true }).flatMap(e => e.isDirectory() ? walk(path.join(d, e.name)) : e.name.endsWith('.ts') && !e.name.endsWith('.test.ts') ? [path.join(d, e.name)] : []);
    for (const f of walk(root)) {
      const src = fs.readFileSync(f, 'utf8').replace(/\/\*[\s\S]*?\*\//g, '').split('\n').map(l => l.replace(/(^|[^:'"`\\])\/\/.*$/, '$1')).join('\n');
      for (const m of src.matchAll(/(['"`])((?:\\.|(?!\1)[^\\\n])*)\1/g)) if (BRITISH.test(m[2])) bad.push(`${path.relative(root, f)}: ${m[2].slice(0, 80)}`);
    }
    expect(bad).toEqual([]);
  });
});

describe('the second pass: small places, airports, follow-ups that travel', () => {
  const small = (c: City) => !!(c.remote || c.village);
  it('a village or a road trip gets no bus across town, no bank line, no three streets of market and no ride-hailing app', () => {
    expect(offenders(/\b(bus|bank|neighborhood that is not|across town|three streets|real gym|scooter|surge pricing)\b/i, c => !small(c))).toEqual([]);
    for (const id of ['zermatt', 'hallstatt', 'reykjavik', 'joshuatree']) for (const ev of ['wrongbus', 'admin', 'market', 'longwalk', 'gymday']) expect(eventFitsCity(EVENT[ev], id), `${ev} @ ${id}`).toBe(false);
    expect(eventFitsCity(EVENT.wrongbus, 'london')).toBe(true);
  });
  it('a house in the desert or a cabin in Montana has no apartment upstairs; a campervan washes at the campsite', () => {
    for (const id of ['joshuatree', 'bozeman', 'zermatt', 'tabernash']) expect(linesIn(EVENT.sleepless, id).join(' '), id).not.toMatch(/apartment|upstairs|wooden floor/);
    expect(linesIn(EVENT.laundromat, 'reykjavik').join(' ')).toMatch(/campsite/);
    expect(linesIn(EVENT.laundromat, 'reykjavik').join(' ')).not.toMatch(/bakery/);
  });
  it('a flight to a place with no airport lands at the one it uses (Zermatt: train or not at all)', () => {
    for (const c of CITIES) for (const l of c.legs) if (l.transport === 'flight') {
      const r = rollEvents({ ...inCity(c.id) }, 'flight', { transport: 'flight', to: l.to }, makeRng(1), 5, e => e.id === 'flightdelay', 50)[0];
      if (!r) continue; const dest = CITY[l.to];
      expect(r.text, `${c.id} -> ${l.to}`).toContain(`The flight to ${dest.airport ?? dest.name} `);
    }
    expect(CITY.zermatt.airport).toBe('Geneva');
  });
  it('a fin parked by a swim in Miami does not surface in New York', () => {
    let s: RunState = { ...inCity('miami'), pendingFollowUp: 'shark' };
    const left = Sim.cityAction(s, 'moveon'); expect(left.state.pendingFollowUp).toBeUndefined();
    s = { ...inCity('newyork'), pendingFollowUp: 'shark', health: 90, energy: 90, mood: 90, money: 50000 };
    const r = Sim.cityAction(s, 'rest'); expect(r.events.map(e => e.id)).not.toContain('shark');
    expect(r.state.pendingFollowUp).toBeUndefined();
  });
  it('smaller nits: no dolphins in mountain Patagonia, no cold air in hot Granada, no city outside the window in a glen', () => {
    expect(eventFitsCity(EVENT.dolphins, 'patagonia')).toBe(false);
    expect(offenders(/\bcold air\b/i, c => c.climate !== 'hot')).toEqual([]);
    expect(linesIn(EVENT.flu, 'glencoe').join(' ')).not.toMatch(/the city carries/i);
  });
});
