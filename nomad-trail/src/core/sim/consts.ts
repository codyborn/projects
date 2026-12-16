// Tunables shared by the engine, the packer and the headless policy. No imports (keeps the module graph acyclic).
export const GRID = {
  checked: { cols: 8, rows: 10, maxLb: 47, label: 'Suitcase' },   /* round 103: the 12 lb kite bundle left the packing list, so the heaviest legal bag fell from 52.7 lb to 47.4. At the old 50 the limit became unreachable — the weight bar could never go red — and at 45 the ratio rose enough on every bag to drain travel energy and send a fifth of failures to the overdraft. 47 keeps the limit just reachable with the broke share at 14%. */
} as const;
export type PackBag = keyof typeof GRID;          // the only bag that exists now: the suitcase
export const TOTAL_DAYS = 365;
export const HOME_PROGRESS_DEG = 330;   // longitude to cover before the flight home unlocks
export const HOME_CITY = 'orangecounty'; // every run starts and ends here
export const HOME_MIN_CONTINENTS = 4;    // the flight home also needs four of the five continents in the passport
// money (USD)
export const START_MONEY = 4000;      // v1.6 harder economy: was 5,000
export const OVERDRAFT = 2500;          // the card declines at 0; the run ends when the overdraft is gone too
export const WORK_PAY = 420;             // per weekday worked (v1.6: was 450; 420 after the 54-city tuning pass)
export const DEFAULT_COST_PER_DAY = 100; // lodging + food when a city has no costPerDay
/** Fares, v1.6: speed is what money buys. A flight doubles in price every FLIGHT.doubleKm (rounded to $5); ground and sea
 *  legs cost base + per km + per day on board, and take days instead (see SLOW_SPEED). The trek is a permits-and-guide fee. */
export const FLIGHT = { base: 220, doubleKm: 2500, longHaulKm: 6000, longHaulEnergy: 8, minKm: 400 } as const;
export const SLOW_FARE: Record<string, readonly [number, number, number]> = { train: [40, 0.10, 0], bus: [25, 0.06, 0], car: [30, 0.08, 0], campervan: [60, 0.15, 60], ferry: [60, 0.08, 30], ship: [150, 0.03, 25], trek: [1100, 0, 0] }; // [base, per km, per day]
/** km a day by mode (days = ceil(km / speed), ships +1 for the port days) and energy per travel day. Campervan and trek legs are set by hand. */
export const SLOW_SPEED: Record<string, number> = { train: 900, bus: 700, car: 700, ferry: 500, ship: 750 };
export const SLOW_ENERGY: Record<string, number> = { train: 8, bus: 12, car: 8, ferry: 6, ship: 4 };
/** Open sky: once the direction is set, flights to unvisited cities in the corridor, by distance band, most forward first. */
export const OPEN_SKY = { bands: [[0, 2500, 8], [2500, 6000, 4], [6000, Infinity, 3]] as const, minAhead: -12, sideways: 3, cap: 14 };
/** Daily stat drift and recovery (tickDay). v1.6 makes stats settle mid-range instead of pegging the 90s. */
export const STATS = {
  regen: 5,              // energy back every day
  coffeeEnergy: 6, coffeeMood: 0,   // the coffee kit, every morning (was +15 / +2)
  moodDrift: 2,          // the year wears on you (was 1)
  wear0: 0.22, wearDay: 0.0008,     // health wear per day = wear0 + wearDay x day (was 0.24 + 0.0026: runs are longer now)
  noFitness: 0.15,       // extra wear without the fitness tag (was 0.2); fitness no longer cancels base wear
  healthTag: 0.15,       // supplements, per day with energy > 50 (was 0.4, then 0.2)
  softLo: 60, softFloor: 0.2,       // diminishing returns: gains shrink above softLo to softFloor of themselves at 100
  exploreCost: 0.2,      // explore costs this share of the city's daily cost
  transitEnergy: 3, transitMood: 0.5,   // per day on board after the first, on a multi-day ground or sea leg
} as const;
/** Diminishing returns near the top: a positive health or mood gain lands in full at or below STATS.softLo and shrinks
 *  linearly to STATS.softFloor of itself at 100. Losses are untouched. */
export const soft = (cur: number, v: number) => { if (v <= 0) return v; const { softLo: lo, softFloor: f } = STATS; return cur <= lo ? v : v * Math.max(f, 1 - (1 - f) * (cur - lo) / (100 - lo)); };
// work streak: energy 8 x 1.3^(n-1) capped 40, mood 1 x 1.35^(n-1) capped 15
export const WORK_ENERGY = (streak: number) => Math.min(40, 8 * Math.pow(1.3, Math.max(0, streak - 1)));
export const WORK_MOOD = (streak: number) => Math.min(15, 1 * Math.pow(1.35, Math.max(0, streak - 1)));
/** Day 1 is Thursday, January 1, 2026. 0 = Sunday. */
export const weekdayOf = (day: number) => new Date(Date.UTC(2026, 0, Math.max(1, day))).getUTCDay();
export const isWeekend = (day: number) => { const w = weekdayOf(day); return w === 0 || w === 6; };
export const OUTDOOR_ACTIVITIES = new Set(['trailrun', 'hike', 'ferrata', 'boulder', 'ski', 'surf', 'kite']);
