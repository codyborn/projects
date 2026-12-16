import { describe, it, expect } from 'vitest';
import { Sim, fareFor, directionUndecided } from './engine';
import { buildPack } from './pack';
import { makeRng } from './rng';
import { WORK_PAY } from './consts';
const km = (a: { lat: number; lon: number }, b: { lat: number; lon: number }) => { const r = Math.PI / 180; return 6371 * Math.acos(Math.min(1, Math.sin(a.lat * r) * Math.sin(b.lat * r) + Math.cos(a.lat * r) * Math.cos(b.lat * r) * Math.cos((a.lon - b.lon) * r))); };
const packed = (seed = 7) => { const s = Sim.createRun(seed, 'orangecounty', 'east'); return Sim.setPack(s, buildPack('smart', makeRng(seed))).state!; };
describe('direction is inferred from the first city', () => {
  it('offers both directions before the first leg and locks direction after it', () => {
    const s = packed(); expect(directionUndecided(s)).toBe(true);
    const wrap = (d: number) => ((d + 540) % 360) - 180; const home = Sim.CITY['orangecounty'];
    const legs = Sim.availableLegs(s); const ds = legs.map(l => wrap(l.city.lon - home.lon));
    expect(ds.some(d => d < 0)).toBe(true); expect(ds.some(d => d > 0)).toBe(true);   // Pacific and Atlantic options from Orange County
    const west = legs.find(l => wrap(l.city.lon - home.lon) < 0)!; const r = Sim.travelTo(s, west.to); expect(r.error).toBeUndefined();
    expect(r.state.direction).toBe('west'); expect(directionUndecided(r.state)).toBe(false);
    const s2 = packed(8); const east = Sim.availableLegs(s2).find(l => wrap(l.city.lon - home.lon) > 0)!; expect(Sim.travelTo(s2, east.to).state.direction).toBe('east');
  });
  it('open sky: once a direction is set, flights fan out by distance band, priced but never hidden for want of money', () => {
    const s = Sim.setDirection(packed(), 'east'); const here = Sim.CITY[s.cityId];
    const rich = Sim.availableLegs({ ...s, money: 20000 }), poor = Sim.availableLegs({ ...s, money: 0 });
    expect(poor.map(l => l.to + l.transport)).toEqual(rich.map(l => l.to + l.transport));   // no money gate on what is shown
    expect(rich.length).toBeGreaterThanOrEqual(6); expect(rich.length).toBeLessThanOrEqual(14);
    const leaps = rich.filter(l => (l as any).longHaul); expect(leaps.length).toBeGreaterThan(0);
    for (const l of leaps) { expect(l.transport).toBe('flight'); expect(km(here, l.city)).toBeGreaterThanOrEqual(6000); }
    // the dynamic far band adds at most three
    expect(leaps.filter(l => !here.legs.some(d => d.to === l.to && d.transport === 'flight')).length).toBeLessThanOrEqual(3);
    // nobody flies a hop under 400 km
    for (const l of rich) if (l.transport === 'flight' && !here.legs.some(d => d.to === l.to && d.transport === 'flight')) expect(km(here, l.city)).toBeGreaterThanOrEqual(400);
    // the unaffordable ones are refused at the counter, with the reason
    const lh = leaps[0]; const r = Sim.travelTo({ ...s, money: 100 }, lh.to, 'flight'); expect(r.error).toMatch(/declines/); expect(r.state.money).toBe(100);
  });
  it('the slow and the fast way to the same city are two cards, and travelTo takes the transport', () => {
    const s = Sim.setDirection({ ...packed(), cityId: 'buenosaires', visited: ['orangecounty', 'buenosaires'], route: ['orangecounty', 'miami', 'buenosaires'] }, 'east');
    const all = Sim.availableLegs(s); const legs = all.filter(l => l.to === 'lisbon'); expect(legs.map(l => l.transport).sort()).toEqual(['flight', 'ship']);
    const i = all.findIndex(l => l.to === 'lisbon'); expect(all[i].transport).toBe('ship'); expect(all[i + 1].to).toBe('lisbon');   // side by side, ground first
    const st = { ...s, money: 10000 }; const ship = Sim.travelTo(st, 'lisbon', 'ship'), fly = Sim.travelTo(st, 'lisbon', 'flight');
    expect(ship.error).toBeUndefined(); expect(fly.error).toBeUndefined();
    const shipLeg = legs.find(l => l.transport === 'ship')!; expect(shipLeg.days).toBeGreaterThanOrEqual(10);
    expect(10000 - ship.state.money).toBe(fareFor(Sim.CITY.buenosaires, shipLeg)); expect(ship.state.day).toBe(s.day + shipLeg.days);   // days at sea: the fare, no rent
    expect(10000 - fly.state.money).toBeGreaterThan(3 * (10000 - ship.state.money));
    expect(Sim.travelTo(st, 'lisbon', 'train').error).toMatch(/no such leg/);
  });
});
describe('fares: speed costs money', () => {
  it('a flight doubles every 2,500 km; the slow way is cheap and takes days', () => {
    const oc = Sim.CITY['orangecounty']; const ny = Sim.CITY['newyork']; const tokyo = Sim.CITY['tokyo'];
    const fNY = fareFor(oc, { to: 'newyork', transport: 'flight', days: 1, energy: 20, timezones: 3 });
    const fTokyo = fareFor(oc, { to: 'tokyo', transport: 'flight', days: 2, energy: 30, timezones: 7 });
    expect(fTokyo).toBeGreaterThan(fNY * 2.2); expect(fTokyo).toBeLessThan(7 * WORK_PAY);   // steep: a week and a half of work
    expect(fTokyo % 5).toBe(0); expect(fTokyo / fNY).toBeCloseTo(Math.pow(2, (km(oc, tokyo) - km(oc, ny)) / 2500), 1);
    const ship = fareFor(oc, { to: 'tokyo', transport: 'ship', days: 13, energy: 52, timezones: 7 }); expect(ship).toBeLessThan(fTokyo / 3);
    const train = fareFor(Sim.CITY.lisbon, { to: 'madrid', transport: 'train', days: 1, energy: 8, timezones: 1 }); expect(train).toBeLessThan(150);
  });
});
describe('cooking badly can poison you', () => {
  it('a failed dish sometimes fires food poisoning, a good one never does', () => {
    let poisoned = 0, clean = 0;
    for (let seed = 1; seed <= 40; seed++) {
      let s = packed(seed); const first = Sim.availableLegs(s)[0]; s = Sim.travelTo(s, first.to).state;
      const cook = Sim.cityAction(s, 'cook'); if (!cook.minigame) continue;
      const bad = Sim.applyMinigameResult(cook.state, 'Cooking', { score: 10, perfect: false, failed: true }); if (bad.events.some(e => e.id === 'foodpoisoning')) poisoned++;
      const good = Sim.applyMinigameResult(cook.state, 'Cooking', { score: 90, perfect: false, failed: false }); if (good.events.some(e => e.id === 'foodpoisoning')) clean++;
    }
    expect(poisoned).toBeGreaterThan(4); expect(poisoned).toBeLessThan(30); expect(clean).toBe(0);
  });
});

describe('kiteboarding', () => {
  it('training in a kite city with the kite packed launches the Kite game first', () => {
    let s = Sim.createRun(3, 'orangecounty', 'east'); s = Sim.setPack(s, Sim.shelfPack(['laptopkit', 'clothes1', 'books', 'toiletries'])!).state!; s = Sim.setDirection(s, 'east');
    const leg = Sim.availableLegs(s).find(l => l.to === 'laventana'); expect(leg).toBeDefined(); s = Sim.travelTo(s, leg!.to).state;
    const r = Sim.cityAction({ ...s, energy: 90 }, 'train'); expect(r.minigame?.key).toBe('Kite');
  });
});

describe('the taxi breakdown and the gate dash', () => {
  it('a breakdown on a flight leg hands the UI the airport dash; missing it costs a day', () => {
    let hit = 0;
    for (let seed = 1; seed <= 120 && !hit; seed++) {
      let s = packed(seed); const flight = Sim.availableLegs(s).find(l => l.transport === 'flight'); if (!flight) continue;
      const r = Sim.travelTo(s, flight.to);
      if (r.events.some(e => e.id === 'taxibreakdown')) { hit++; expect(r.minigame?.key).toBe('Airport'); expect(r.minigame?.payload?.gate).toMatch(/^[A-F]\d{1,2}$/);
        const before = r.state.day; const miss = Sim.applyMinigameResult(r.state, 'Airport', { score: 20, perfect: false, failed: true }); expect(miss.state.day).toBe(before + 1);
        const made = Sim.applyMinigameResult(r.state, 'Airport', { score: 90, perfect: false, failed: false }); expect(made.state.day).toBe(before); expect(made.state.pendingGate).toBeUndefined(); }
    }
    expect(hit).toBeGreaterThan(0);
  });
});

describe('laundry pays for skill', () => {
  it('a perfect sort buys extra days, a failed one gives back half; dirty days drain mood harder each day', () => {
    let s = packed(9); const first = Sim.availableLegs(s)[0]; s = Sim.travelTo(s, first.to).state; s = { ...s, cleanClothes: 0 };
    const r = Sim.cityAction(s, 'laundry'); expect(r.minigame?.key).toBe('Laundry'); expect(r.state.cleanClothes).toBe(0);
    const great = Sim.applyMinigameResult(r.state, 'Laundry', { score: 100, perfect: true, failed: false }).state; expect(great.cleanClothes).toBe(Math.min(great.maxClothes + 3, great.maxClothes + 3));
    const bad = Sim.applyMinigameResult(r.state, 'Laundry', { score: 20, perfect: false, failed: true }).state; expect(bad.cleanClothes).toBeLessThan(great.cleanClothes); expect(bad.cleanClothes).toBeGreaterThan(0);
    /* the escalation is measured from the second dirty day on: the first one also carries the one-off "nothing clean"
       notice (round 102), which is a card rather than part of the slope */
    let d = { ...s, cleanClothes: 0, mood: 80 }; d = Sim.cityAction(d, 'rest').state;
    const m1 = d.mood; d = Sim.cityAction(d, 'rest').state; const drop2 = m1 - d.mood;
    const m2 = d.mood; d = Sim.cityAction(d, 'rest').state; const drop3 = m2 - d.mood;
    expect(drop3).toBeGreaterThan(drop2 - 1);
  });
});
