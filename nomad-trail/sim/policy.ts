// Shared headless player policies for `npm run sim` and tests. Items are BUNDLES (see src/data/items.json).
import type { RunState, CityAction, MinigameResult } from '../src/core/types';
import { CONTINENT_OF } from '../src/core/types';
import { Sim } from '../src/core/sim/engine';
import { makeRng, type Rng } from '../src/core/sim/rng';

// Packing lives in the engine now (one suitcase); re-exported here for the sim and the tests.
export { shelfPack, buildPack, randomPack, type PackStyle } from '../src/core/sim/pack';
import { buildPack, type PackStyle } from '../src/core/sim/pack';

const aheadOf = (s: RunState, to: string) => { const here = Sim.CITY[s.cityId]; const d = ((Sim.CITY[to].lon - here.lon + 540) % 360) - 180; return s.direction === 'east' ? d : -d; };
/** First-timers wander but mostly forward: weight legs by how far ahead they go. */
function weightedLeg<T extends { to: string; home: boolean }>(legs: T[], s: RunState, rng: Rng): T {
  // first-timers tap around with a slight lean forward; a LONG HAUL price tag makes most of them flinch
  const here = Sim.CITY[s.cityId]; const w = legs.map(l => Math.max(0.3, 1 + aheadOf(s, l.to) / 120) * ((l as any).longHaul ? 0.25 : 1) * (Sim.fareFor(here, l as any) > s.money * 0.6 ? 0.3 : 1));   /* and a fare over 60% of the money makes them think twice */
  let r = rng.next() * w.reduce((a, b) => a + b, 0);
  for (let i = 0; i < legs.length; i++) { r -= w[i]; if (r <= 0) return legs[i]; }
  return legs[legs.length - 1];
}
/** The learned player: keeps moving forward, takes a hero city when it is roughly on the way, and detours for a new continent. */
function smartLeg<T extends { to: string; city: { hero: boolean; region: string } }>(legs: T[], s: RunState): T | undefined {
  const seen = new Set(Sim.continentsVisited(s));
  const here = Sim.CITY[s.cityId];
  const scored = legs.map(l => { const fare = Sim.fareFor(here, l as any); const leap = !!(l as any).longHaul;
    // a leap is worth it only when it opens a new continent and leaves plenty in the bank; otherwise the fare is a straight penalty
    const newCont = !seen.has(CONTINENT_OF[Sim.CITY[l.to].region]);
    /* speed costs money and the slow way costs days: a fare hurts less with a fat balance, a day on a boat hurts more when the year runs short */
    const days = (l as any).days ?? 1; const rich = s.money - fare > 4000; const tight = 365 - s.day < 120 ? 6 : 2.5;
    const v = aheadOf(s, l.to) + (l.city.hero ? 15 : 0) + (newCont ? 25 : 0) - fare / (rich ? 60 : 25) - days * tight - (leap && !newCont ? 40 : 0);
    return { l, v }; });
  return scored.sort((a, b) => b.v - a.v)[0]?.l;
}
/** Optional instrumentation (sim/stats.ts). Called with the live state; must not mutate it. */
export interface SimHook { onRoute?(s: RunState, legs: ReturnType<typeof Sim.availableLegs>, pick: { to: string }): void; onStep?(prev: RunState, s: RunState, what: string): void; }
export interface RunOutcome { ending: NonNullable<RunState['ending']>['kind']; day: number; score: number; cities: number; continents: number; money: number; events: Record<string, number>; state: RunState; }
/** Plays one run headless. smart=true plays the "learned" policy. */
export function playRun(seed: number, style: PackStyle, opts: { start?: string; direction?: 'east' | 'west'; skill?: number; noWork?: boolean; needOnly?: boolean; hook?: SimHook } = {}): RunOutcome {
  const rng = makeRng(seed ^ 0xabcdef);
  let s = Sim.createRun(seed, opts.start, 'east'); if (opts.direction) s = Sim.setDirection(s, opts.direction);   // no direction given: the first pick decides, like a real player
  const v = Sim.setPack(s, buildPack(style, rng)); if (!v.ok || !v.state) throw new Error('pack failed: ' + v.errors.join('; '));
  s = v.state;
  const smart = style === 'smart'; const skill = opts.skill ?? (smart ? 0.8 : 0.5);
  const events: Record<string, number> = {};
  const mg = (): MinigameResult => { const sc = Math.max(0, Math.min(1, skill + (rng.next() - 0.5) * 0.5)); return { score: sc, perfect: sc > 0.92, failed: sc < 0.2 }; };
  let guard = 0;
  while (s.phase !== 'ended' && guard++ < 3000) {
    if (s.pendingEvent) { const pc = Sim.pendingChoices(s)!; s = Sim.resolveChoice(s, pc.id, smart ? Math.min(1, pc.choices.length - 1) : rng.int(0, pc.choices.length - 1)).state; continue; }
    if (s.phase === 'route') {
      /* a ticket needs cash in hand; the learned player also keeps $300 back. Nothing affordable: STAY and work for it */
      const all = Sim.availableLegs(s); const legs = all.filter(l => Sim.canAfford(s, l) && (l.home || !smart || Sim.fareFor(Sim.CITY[s.cityId], l) <= s.money - 300));
      if (all.length && !legs.length) { s = { ...s, phase: 'city', stayDays: Math.max(0, s.stayDays - 7) }; continue; }
      if (!legs.length) { s.phase = 'ended'; s.ending = { kind: 'quit', text: 'dead end', score: 0 }; break; }
      const home = legs.find(l => l.home);
      /* the corridor: after a few cities on this continent a player moves to the next one when a leg offers it */
      const hereCont = Sim.CITY[s.cityId].region; const contOf = (r: string) => ({ northamerica: 'NA', mexico: 'NA', southamerica: 'SA', europe: 'EU', alps: 'EU', africa: 'AF', asia: 'AS', himalaya: 'AS' } as Record<string, string>)[r];
      const onThisCont = s.visited.filter(id => contOf(Sim.CITY[id]?.region ?? '') === contOf(hereCont)).length;
      const stepLegs = legs.filter(l => !l.home && contOf(l.city.region) !== contOf(hereCont));
      const wantStep = onThisCont >= (smart ? 3 : 4) && stepLegs.length && (smart || rng.chance(0.8));
      const pool = wantStep ? stepLegs : legs;
      const pick = home && (smart || rng.chance(0.7)) ? home : (smart ? smartLeg(pool.filter(l => !l.home), s) ?? pool[0] : weightedLeg(pool, s, rng));
      opts.hook?.onRoute?.(s, all, pick);   /* the whole menu, unaffordable cards included */
      const r = Sim.travelTo(s, pick.to, pick.transport); if (r.error) throw new Error(`travelTo ${pick.to}: ${r.error}`); opts.hook?.onStep?.(s, r.state, 'travel'); r.events.forEach(e => (events[e.id] = (events[e.id] ?? 0) + 1)); s = r.state; continue;
    }
    if (s.phase === 'city') {
      const city = Sim.CITY[s.cityId];
      /* a player watches the days-left counter: with continents still to cross, stays shrink toward the minimum as the year runs down */
      const contsLeft = Math.max(0, 4 - Sim.continentsVisited(s).length); const daysLeft = 365 - s.day; const pace = contsLeft > 0 ? daysLeft / (contsLeft * 4 + 4) : Math.max(4, daysLeft / 4);   /* about 5 cities per continent at the start, then head home */
      /* nothing stops you leaving on day one now. The learned player knows what that costs and keeps to roughly one
         move a fortnight; the first-timer goes by the guidebook number and the calendar, and pays for it */
      const want = Math.min(city.suggestedStay + rng.int(-3, 3), Math.round(pace));
      const target = smart ? Math.max(8, want) : Math.max(2, want);
      let action: CityAction;
      if (s.stayDays >= target) action = smart && s.stayDays === Math.ceil(target) && !Sim.hasFlag(s, 'roomchecked') && !Sim.hasTag(s, 'organizer') ? 'checkroom' : 'moveon';
      else if (s.cleanClothes <= (smart ? 1 : 0)) action = 'laundry';
      else if (s.energy < (smart ? 45 : 45)) action = 'rest';   /* a work week drains hard, so even the first-timer rests earlier now */
      else if (smart && s.health < 70 && s.energy >= 30) action = rng.chance(0.5) ? 'cook' : 'train';
      else if (smart && s.money < 2500 && !Sim.isWeekend(s.day) && s.energy >= 45) action = 'work';   // the learned player keeps the balance healthy (a week needs energy)
      else if (smart && s.workStreak >= 3) action = rng.pick(['explore', 'train', 'cook', 'rest']);   // and takes the break the streak is asking for
      // it is a job: on a weekday most people open the laptop (first-timers ~60% of weekdays, learned players ~70%, less when the streak is long)
      else if (!opts.needOnly && !Sim.isWeekend(s.day) && s.energy >= (smart ? 50 : 50) && rng.chance((smart ? 0.4 : 0.3) - Math.min(0.25, s.workStreak * 0.04))) action = 'work';   /* WORK WEEK is a week per tap: fewer taps */
      else action = rng.pick(smart ? ['explore', 'train', 'cook', 'rest', 'drone', 'console'] : ['explore', 'rest', 'rest', 'train', 'cook', 'drone']);   /* drone / console cost no day; refused without the kit. Work is a week per tap now, so the first-timer's free days lean to rest, not a second explore */
      if (action === 'work' && Sim.isWeekend(s.day)) action = rng.pick(['explore', 'rest', 'cook']);  // nobody works weekends
      if (action === 'work' && opts.noWork) action = rng.pick(['explore', 'rest', 'cook']);   // instrumentation: a player who never opens the laptop
      const prev = s;
      let r = Sim.cityAction(s, action);
      if (r.error) { r = Sim.cityAction(s, action === 'moveon' ? 'rest' : action === 'train' || action === 'cook' || action === 'laundry' || action === 'drone' || action === 'console' ? 'rest' : Sim.isWeekend(s.day) || opts.noWork ? 'rest' : 'work'); }
      if (r.error) r = Sim.cityAction(s, 'rest');
      r.events.forEach(e => (events[e.id] = (events[e.id] ?? 0) + 1)); s = r.state;
      if (r.minigame) { const rr = Sim.applyMinigameResult(s, r.minigame.key, mg()); rr.events.forEach(e => (events[e.id] = (events[e.id] ?? 0) + 1)); s = rr.state; opts.hook?.onStep?.(prev, s, r.minigame.key); }
      else opts.hook?.onStep?.(prev, s, action);
      continue;
    }
    break;
  }
  if (s.phase !== 'ended') { s.ending = { kind: 'quit', text: 'stuck', score: 0 }; }
  return { ending: s.ending!.kind, day: s.day, score: s.ending!.score, cities: s.visited.length, continents: Sim.continentsVisited(s).length, money: Math.round(s.money), events, state: s };
}
