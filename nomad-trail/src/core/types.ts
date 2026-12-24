// ===== Shared contracts for The Nomad Trail. Every module codes against these. Change only with care (all agents depend on them). =====
export const GAME_W = 360, GAME_H = 640;

// ---------- Content data (src/data/*.json) ----------
export type Bag = 'checked' | 'backpack';
export type ItemTag = 'essential' | 'work' | 'clothing' | 'health' | 'fitness' | 'sleep' | 'coffee' | 'rain' | 'cold' | 'swim' | 'climb' | 'firstaid' |
  'meds' | 'repellent' | 'switch' | 'kettle' | 'camera' | 'organizer' | 'luxury' | 'trap' | 'water' | 'light' | 'knife' | 'hike' | 'laundry' | 'sun' | 'feet';
export interface Item {
  id: string; name: string; label: string;            // label: short (<= 16 chars) for the grid
  weightLb: number; w: number; h: number;             // grid footprint in cells (checked grid 8x10, backpack 5x6)
  tags: ItemTag[]; clothesDays?: number;              // clothing items add days of clean clothes
  desc: string; real: boolean; link?: string;         // real = from Cody's actual list
  benefits?: string[];                                // shown on the pack card instead of desc: what packing this does for you
  color: number;                                      // palette color for the procedural icon
}
export interface Lodging { id: string; name: string; cancelChance: number; quiet: number; moodPerDay: number; energyPerDay: number; }
export type Transport = 'flight' | 'ship' | 'train' | 'bus' | 'ferry' | 'campervan' | 'trek' | 'car';
export interface Leg { to: string; transport: Transport; days: number; energy: number; timezones: number; months?: number[]; }  // months: allowed 1..12
export type Region = 'northamerica' | 'mexico' | 'southamerica' | 'europe' | 'alps' | 'africa' | 'asia' | 'himalaya';
export type Continent = 'North America' | 'South America' | 'Europe' | 'Africa' | 'Asia';
export const CONTINENT_OF: Record<Region, Continent> = { northamerica: 'North America', mexico: 'North America', southamerica: 'South America', europe: 'Europe', alps: 'Europe', africa: 'Africa', asia: 'Asia', himalaya: 'Asia' };
export type Hazard = 'otter' | 'mosquito' | 'gust' | 'rock' | 'tuktuk' | 'wave' | 'ice' | 'pigeon' | 'tram' | 'snow' | 'crowd' | 'yak';
export interface City {
  id: string; name: string; country: string; region: Region; lat: number; lon: number;
  hero: boolean; suggestedStay: number;   /* no minimum any more: leaving early is allowed and costs you (see settle() in sim/events) */
  climate: 'hot' | 'temperate' | 'cold' | 'alpine' | 'rainy'; timezone: number; altitude?: number;
  radon?: 0 | 1 | 2 | 3;                              // realistic radon exposure (granite/alpine regions); daily health drain unless an air monitor is packed
  outdoorsy?: boolean;                                // adventure gear pays off here
  costPerDay?: number;                                // lodging + food, USD
  dishes: string[]; activities: ActivityId[]; hazard: Hazard; lodgings: Lodging[]; droneRule?: DroneRule;
  museum?: string; animal?: string; coast?: boolean; casino?: boolean;   /* event flavor: a real museum, the animal you can befriend, whether the town is on salt water */
  /* What the place is like, so an event can only say what is true there (see CityGate). Every flag is checked by tests in
     src/core/sim/events.test.ts against the city's activities and blurb. */
  seaSwim?: boolean;                                  // a sea you can actually swim in at the town (Mumbai's blurb says no; Bangkok has a river)
  swimWater?: 'lake' | 'coldsea';                     // where the swim workout happens when the sea is not a warm one: an alpine lake, or the North Atlantic
  english?: boolean;                                  // English is what the locals speak: no miming at the barber
  mountains?: boolean;                                // peaks in view: the mountain good-day card
  wildlife?: string;                                  // the big animal that can stand in the trail ('A moose'); none = no wildlife card
  remote?: boolean;                                   // no town to speak of: no bus, no bank, no barber, no gym, no laundromat
  village?: boolean;                                  // a village or a road trip, not a city: no bus across town, no bank queue, no three streets of market
  airport?: string;                                   // no airport of its own: a flight 'to' here lands at this one (Zermatt: Geneva)
  flyIn?: string;                                     // Route-card line for a flight in, when 'via {airport}' undersells the last stretch
  arid?: boolean;                                     // desert: no mosquito swarms
  skiYearRound?: boolean;                             // a glacier to ski in July; everywhere else skis December to April
  eventWeights: Record<string, number>;               // eventId -> multiplier
  legs: Leg[]; blurb: string; stampIcon: string;      // stampIcon: key for a tiny procedural glyph
}
export type ActivityId = 'kite' | 'boulder' | 'ferrata' | 'trailrun' | 'swim' | 'hike' | 'bands' | 'ski' | 'surf' | 'yoga' | 'scuba';   // scuba: spear lionfish (Roatán, Miami; needs the swim kit) -> Scuba scene
/** Where an event (or one of its variants) can happen. Every field narrows; an absent field allows everything. */
export interface CityGate {
  requiresCity?: string; requiresCities?: string[]; excludeCities?: string[]; requiresCountries?: string[]; excludeCountries?: string[];
  requiresClimate?: City['climate'][];                // a city's explicit eventWeights entry for the event overrides this (monsoon rain in hot Mumbai)
  requiresOutdoorsy?: boolean; requiresTown?: boolean; requiresActivity?: ActivityId[];
  requiresSeaSwim?: boolean; requiresMountains?: boolean; requiresWildlife?: boolean;
  requiresEnglish?: boolean; requiresNonEnglish?: boolean; requiresRemote?: boolean; excludeRemote?: boolean; excludeArid?: boolean;
  requiresSmall?: boolean; excludeSmall?: boolean;      // small = remote or village
  requiresLodging?: string[];                         // the city's booked lodging id (lodgings[0]): airbnb, hotel, coliving, campervan
}
/** An alternate telling for some cities or circumstances: the first variant whose gate passes replaces text/texts/mitigated lines.
 *  at 'to': the gate reads the destination of the leg (travel events roll before you arrive). cause: set by the engine when it forces
 *  the event for a reason ('cooked', 'crash'). transport: the leg's mode. */
export interface EventVariant extends CityGate {
  at?: 'to'; cause?: string; transport?: Transport[];
  text?: string; texts?: string[]; mitigatedText?: string; mitigatedTextBy?: Record<string, string>;
}
export interface GameEvent extends CityGate {
  id: string; title: string; text: string;            // text may use {city}, {day}, {item}, {to} (travel destination), {toAirport} (where a flight to it lands), {museum}, {animal}, {wildlife}
  /** Alternates for `text`, picked at random when the event fires. The repeat an event can survive is a different sentence,
   *  not a different event: the commonest cards in the game were being read word for word a dozen times a run. */
  texts?: string[];
  when: 'leg' | 'arrive' | 'day' | 'leave' | 'flight' | 'action';
  baseChance: number; requiresTag?: ItemTag; requiresItem?: string; requiresOverweight?: boolean;
  requiresTransport?: Transport[];                    // train legs
  variants?: EventVariant[];
  mitigatedBy?: ItemTag[]; mitigatedText?: string;
  /** Exceptions to mitigatedText, by item id: the rain shell and the umbrella both stop the rain, but only one of them goes *on*.
   *  Only list the items that need their own wording — everything else reads mitigatedText. Declaration order decides it when two apply.
   *  An item added to a mitigating tag without its own line here will fail the 'never describes gear the player did not pack' test. */
  mitigatedTextBy?: Record<string, string>;
  choices?: EventChoice[];                            // if absent, effects apply directly
  effects: Effects; mitigatedEffects?: Effects;
}
export interface EventChoice { label: string; text: string; effects: Effects; requiresTag?: ItemTag; }
export interface Effects { health?: number; energy?: number; mood?: number; days?: number; loseRandomItem?: boolean; loseItemTag?: ItemTag;
  bagLocked?: number; wheelBroken?: boolean; backInjury?: number; sick?: number; unlockAchievement?: string; money?: number; cleanClothes?: 'full'; }   /* money: dollars in or out; cleanClothes 'full': a laundromat restocks every clean day */
export interface Dish { id: string; name: string; city: string; ingredients: string[]; steps: DishStep[]; health: number; mood: number; art?: string; }  // art: key into the dish art table (defaults to id)
export type DishStepKind = 'chop' | 'slice' | 'stir' | 'flip' | 'season' | 'pour' | 'knead' | 'grill' | 'dice' | 'roll' | 'simmer' | 'shake' | 'fold' | 'plate' | 'skewer';
export type DishStep = { kind: DishStepKind; count: number; what?: string; };   /* what: the thing the step acts on ('pineapple'), shown as 'Chop the pineapple' */
export interface ArcadeLevel { city: string; hazard: Hazard; palette: [number, number, number]; tiles: string[]; stampPieces: number; parTime: number; }

// ---------- Run state (saved to localStorage) ----------
export interface PackedItem { id: string; bag: Bag; x: number; y: number; rot?: boolean; }  // rot: footprint rotated 90°, swap w/h
export interface RunState {
  version: 2; seed: number; day: number; startCity: string; cityId: string; direction: 'east' | 'west'; directionSet?: boolean;  // direction is inferred from the first leg unless set
  health: number; energy: number; mood: number; cleanClothes: number; maxClothes: number;
  money: number;                                      // USD; work days earn, everything else spends; < 0 ends the run ('broke')
  items: PackedItem[]; lostItems: string[];
  bagLockedDays: number; wheelBroken: boolean; backInjuryDays: number; sickDays: number;
  fatigue: number; legsLast30: number[];              // day numbers of recent legs
  visited: string[]; stamps: Record<string, 'plain' | 'gold'>; route: string[];
  achievements: string[]; log: LogLine[]; workStreak: number; coffeeMornings: number;
  phase: 'pack' | 'route' | 'city' | 'travel' | 'ended'; ending?: Ending;
  stayDays: number; pendingEvent?: string;
  puzzlesSeen?: string[]; droneFlights?: number; eventsFired?: string[]; lastEvent?: Record<string, number>;   /* day each event last fired, so the same card does not come round twice in a fortnight */   /* every event id that fired this run, in order (credits page) */   /* work-week puzzles already shown this run; drone flights so far (sets the level) */
  pendingDish?: string; pendingGate?: string; pendingConsole?: 'carryon' | 'tetris'; pendingFollowUp?: string; dirtyDays?: number;   /* a consequence waiting for tomorrow: the tick from the animal, the fin after the swim — only one event ever surfaces in a day */   /* which cartridge the console handed over, so the result knows what was played */   // consecutive days in dirty clothes (mood drain grows)              // gate for the airport dash after a taxi breakdown                              // dish id chosen when Cook was tapped; the mini-game and the result must use the same one
}
export interface LogLine { day: number; city: string; text: string; }
export type Ending = { kind: 'win' | 'hospital' | 'flewhome' | 'outofdays' | 'broke' | 'quit'; text: string; score: number; cause?: string; };  // cause: the one-line reason shown on the share card
export type CityAction = 'work' | 'explore' | 'train' | 'cook' | 'rest' | 'laundry' | 'checkroom' | 'moveon' | 'drone' | 'console' | 'casino';   // drone: fly the drone kit (side game); console: the handheld's cartridges; casino: an evening at the tables, in the cities that have them

// ---------- Mini-game contract ----------
// Every mini-game is a Phaser scene started with MinigameLaunch and MUST call launch.onDone(result) exactly once, then stop itself.
export interface MinigameLaunch { energy: number; difficulty: number; payload?: any; extraLives?: number; onDone: (r: MinigameResult) => void; preview?: (r: MinigameResult) => string[]; cancellable?: boolean; }   // cancellable: false hides BACK on the READY card (forced games like the gate dash). preview: result-card lines for what this outcome confers (+5 health ...)  // extraLives: hiking boots etc.
export interface MinigameResult { score: number; perfect: boolean; failed: boolean; money?: number; cancelled?: boolean; }   /* cancelled: the player backed out on the READY card; nothing is applied */
export const MINIGAME_KEYS = { cooking: 'Cooking', workout: 'Workout', carryon: 'CarryOn', kite: 'Kite', airport: 'Airport', laundry: 'Laundry', drone: 'Drone', work: 'Work', scuba: 'Scuba', casino: 'Casino' } as const;
/** Casino payload: { money: number; cityName: string; seed: number }; result.money = signed net change in dollars. */
/** Scuba payload: { city: string; cityName: string; seed: number } -> score = lionfish speared / total x 100, minus 15 per spine touch; failed under 50. */
/** Drone rules per country: 'ok' fly freely, 'permit' a fine is possible, 'banned' a fine is likely. Set on City.droneRule. */
export type DroneRule = 'ok' | 'permit' | 'banned';
/** A work-day puzzle (Professor Layton style, themed to a software engineer at Uniswap). kind 'choice': tap one of `choices`; kind 'number': type a number. `answer` is the index (choice) or the value (number). */
export interface Puzzle { id: string; title: string; prompt: string; kind: 'choice' | 'number'; choices?: string[]; answer: number; hint: string; explain: string; art?: string; }
/** Payload contracts for the two new mini-games (built by agents, launched by the engine):
 *  Drone  { city: City; cityName: string; seed: number; level: number }  -> score 0..100, perfect = level beaten cleanly
 *  Work   { puzzle: Puzzle; pay: number; day: number; days: number }       -> score 100 solved / 60 solved with hint / 0 wrong (failed); one puzzle per WORK WEEK tap, the result scales the week's pay */

// ---------- Save ----------
export const SAVE_KEY = 'nomadtrail.save.v2';  // v2: money, single bag
export const SETTINGS_KEY = 'nomadtrail.settings.v1';
export interface Settings { muted: boolean; runs: number; bestScore: number; history: { ending: Ending['kind']; day: number; score: number }[];
  /** career record, cumulative across every run: the passport keeps its stamps and the recipe book its best scores */
  career?: { stamps: Record<string, 'plain' | 'gold'>; dishes: Record<string, number>; badges?: Record<string, true> }; }   /* badges: every achievement ever earned — the run was recording them and nothing showed them until round 102 */
