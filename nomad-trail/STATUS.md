# The Nomad Trail — status (2026-12-16, v1.6: a harder economy)

**2026-12-16, v1.6 harder economy** (Cody: stats stay too high, no real need to work, too few city options; the further you go the costlier, so saving time takes money). Stats now settle mid-range: mood drifts -2 a day, the coffee kit gives +6 energy (was +15/+2), and gains to health and mood shrink above 60 (`soft()`, down to a fifth at 100). Money: $4,000 start, $420 a work day, city day rates x1.15, Explore costs a fifth of the day rate, and a ticket needs cash in hand (the overdraft only covers rent; the flight home can use it, down to the -$2,500 line and no further, so you never land home broke). Fares: flights double every 2,500 km; trains, buses, ferries and the new ocean **ships** are cheap but take days (ceil(km / speed), no rent, no work). Open sky: once the direction is set, flights to unvisited cities in the corridor are offered by distance band (8 near, 4 mid, 3 far, nothing under 400 km), up to 14 cards; the same city can have a ground and an air card (`travelTo(state, city, transport)`). Route cards show fare and days on the right and a disabled NEED $X plate (the shortfall) when you cannot pay; cards you can buy sort first. Through tickets: when no ground or sea card leads anywhere new, a ship or ferry from a port you already passed (one ground leg back to it) is offered as one card, "via Buenos Aires", priced and timed as both legs (Iguazu, Patagonia and Santiago heading east after Buenos Aires, Minakami and Nikko through Tokyo). New Pacific ships Tokyo to La Paz and Puerto San Carlos (15 days, both ways). Balance below.

**2026-12-16, v1.6 more cities.** 14 new cities from Cody's travels, 54 in all: Santa Monica, Denver, Tabernash, Puerto San Carlos, Sintra, Carvoeiro, Cannes, Aviemore, Glencoe, Oban, Achensee, Zermatt, Jokulsarlon and Nikko; the old "Scottish Highlands" city (id `highlands`, kept for saves and tests) is now the Isle of Skye. Each has its own procedural skyline (Ferris wheel on the Santa Monica pier, Pena Palace, the Matterhorn and the Gornergrat train, McCaig's Tower and the island ferry, the Achensee steam train, the Shinkyo bridge, a glacier lagoon with icebergs, and so on), two-way ground and sea legs that follow the `slowDays` rule (Reykjavik to Jokulsarlon by campervan, Seoul and Hong Kong to Santa Monica by ship), and a few hand-written flights; open sky offers the rest. Zermatt is the dearest stay in the game ($230 a day). Malaga and Colonia were left out pending Cody's OK. The new entries are hand data in `src/data/cities.json` (`tools/gen_*.py` stay stale).

**2026-12-16, v1.5 UI refresh.** New GBA-style UI kit (double-border dialog boxes with rivets and title strips, bevelled buttons with a pressed state, focus colors), all from `PAL`, all text in the bitmap pixel fonts. Art upgrades across the board: outlined, 3-4 shade sprites lit from the top-left (title, globe, pack items and tiles, route rows, city, passport, share card, coffee, otter, skylines and vehicles, all mini-game heroes, props and backdrops); `pxFrames()` fixes the outline pass that only reached frame 0 of sprite sheets. Text-fit guarantees: every label wraps at word boundaries inside its container with 4px padding (cards measure and shrink art, logs scroll, plates grow), no truncation, copy unchanged. New `e2e/gallery.mjs` (2x screenshots of every screen) and a stronger `e2e/textfit.mjs` audit (containers, padding, overlaps, page errors); textfit, smoke, hit, pack, behaviour and vitest all pass.

(v1.5, 2026-12-16: Game Boy era UI refresh. v1.4, 2026-09-24: inferred direction, leap fares, Harajuku otter)

Live: **https://cit.earth/trail/** (GitHub Pages, deploys on push to main). Source: `nomad-trail/`, build output: `trail/`.

## How to run
```
cd ~/repos/projects/nomad-trail
npm run dev            # http://localhost:5173/trail/
npm test               # vitest: engine, route, save tests
npm run sim [N]        # balance sim (random / heavy / smart packs) with TARGET lines
npx tsx sim/stats.ts [N] [styles]   # stat levels, work share, money, route menus, plus smart-needonly and *-nowork bots
npm run build          # tsc + vite -> ../trail (commit that folder to deploy)
npx vite preview --port 4173 & node e2e/smoke.mjs   # headless Chrome full-run e2e + screenshots in e2e/shots
node e2e/hit.mjs && node e2e/pack.mjs   # button quadrant taps; pack tap/swipe/surprise flow
node e2e/layout.mjs    # 1x layout screenshots in e2e/layout
```
Debug API in the browser console: `__nomad.newRun('miami','east')`, `__nomad.autoPack('balanced'|'light'|'heavy')`, `__nomad.depart()`, `__nomad.travelFirst()`, `__nomad.act('cook')`, `__nomad.finishMinigame(80)`, `__nomad.forceEnding('win')`, `__nomad.goto('Coffee', {cityId:'tokyo', day:41})`, `__nomad.minigame('CarryOn')`. Mini-game picker: `?harness=1`.

## What works
- Full loop: Title → (start and finish are always Orange County; the first city you fly to decides east or west) → Pack (one 50 lb suitcase, 36 generic bundles with benefits, tap a card to pack, tap a tile to remove, swipe up/down for categories, SURPRISE for a random legal pack) → Route (pixel globe, season-gated legs, forward-only, home flight after 330° of progress) → Travel (parallax leg, baggage beat, events) → City (HUD, arrival stamp, 8 actions incl. Work Week, day log) → End (stats, score) → Share card (1080x1920 PNG, real QR to cit.earth/trail) / Passport.
- Save/resume: autosave after every action; Continue on the title; verified across reload in e2e.
- All nine real incidents as events (otter only in Tokyo, via Explore), plus altitude, jet lag, wind days, lost phone, overweight, urchin, and flavor events.
- Six mini-games: Cooking (6 micro-task kinds, 49 dishes), Workout (bands / boulder / ferrata / trail run / hike pace / swim), Carry-On (per-city platformer in a handheld bezel, 9 levels, gold stamp on clear), Kite, Airport, Laundry. Energy lowers timing windows.
- Coffee cinematic (first morning in each city when the coffee kit is packed), passport with plain/gold stamps, chiptune loops per region + SFX, mute toggle, PWA installable/offline.
- Money (v1.6): $4,000 start, $420 per weekday of work (no work on weekends), city daily cost (x1.15 in v1.6), Explore costs 0.2 x the day rate, fares per leg; −$2,500 ends the run 'broke'. A ticket needs cash in hand. Flights cost $220 x 2^(km / 2,500) rounded to $5 (Vegas ~$250, New York ~$650, Tokyo $2,575, Buenos Aires to Munich ~$5,400); flights of 6,000 km+ are tagged long haul (+8 energy). Ground and sea legs cost base + per km + per day (`SLOW_FARE` in consts.ts) and take ceil(km / speed) days (train 900, bus/car 700, ferry 500, ship 750 km a day, +1 for a ship); days on board cost no rent and no wear, give +3 energy and -0.5 mood a day after the first, and cannot be worked. Work drains energy and mood exponentially with consecutive days.
- Radon in 15 alpine/granite cities drains health unless the Air Quality Monitor is packed. Adventure gear pays off in 16 outdoorsy cities. Hiking boots add a life in outdoor workouts. Pack weight scales travel energy.
- Ferrata is a Zeke's Peak style bouncing climb. The otter is a tap-to-pet scene in Harajuku (on a stranger's shoulder), the only option. Cooking has 14 step kinds and hand-drawn art for all 49 dishes. All copy lives in the Obsidian note 'Nomad Trail Copy' (`npm run copy:import` / `copy:export`).
- Second goal: visit every continent (route screen shows the five; +150 each, +500 for all five; home unlocks after 330° of progress AND 4 continents).
- Game over screen is the share card itself, with the one-line cause on it.
- Balance (v1.6, `npm run sim 500` / `sim/stats.ts 500`, 54 cities, $420 a work day, health tag +0.15, base wear 0.22, through tickets and the guarded flight home): random first-timer pack fails 77% (hospital 210, flew home 104, broke 69, out of days 4 of 500; broke 18% of failures); heavy pack fails 67%; smart pack wins 100% with mean health / energy / mood 88.6 / 69 / 72 (was 96 / 81 / 96) and works 49% of weekdays; a smart player who works only below $2,500 still wins 100% with 14.7 work-weeks; players who never work go broke by day ~34-43 every run. Smart menus after the first pick: mean 8.8 cards (was 2.2), 2% show 2 or fewer non-long-haul cards; 4.6 multi-day slow legs per smart run; smart runs end on day 221 on average. All 14 stats.ts TARGET lines read OK. In 6,771 bot route menus (random and smart, both directions) 3 had no exit under $2,500, all on a second lap. The random fail rate barely moves with any single economy knob (82-86% before the through tickets): it is set mostly by the map and journey length.

## Known rough edges / next
- Pixel font is authored 5x7; long labels in tight spots can still clip. Emoji were removed from the pixel-font paths.
- Mini-game art is procedural placeholder (shapes), not yet in the skyline art style. Carry-On hazards are simple.
- Coffee cinematic plays only on stay day 1 of each city (design: every morning) to keep runs at ~20 minutes.
- Passport layout is a plain grid; share card QR is real, stamps are drawn small.
- Data JSON (`src/data`) has been hand-tuned after generation; `tools/gen_*.py` are stale relative to it.
- v1.1 fixes from the phone playtest: stale canvas bounds on iOS (touches landing low) → bounds refresh on visual-viewport changes and before each touch; Passport/Share `back` handling; overlays brought to top after create; event card shows one text; Nairobi removed; blurbs de-eventified; Airbnb cancel is a plain drain; fallback flights 1 day; mini-games capped ≤ ~40 s; Carry-On ramps; laundry 50/50.
- Still to verify on a phone: the iOS touch fix, Web Share, PWA install, audio unlock.

## Phone test checklist
1. Open cit.earth/trail on iPhone Safari and Android Chrome; add to home screen; relaunch offline.
2. New run → drag 6 to 10 items into both bags, rotate one, drop one outside, Depart.
3. Take a flight leg; confirm baggage beat + at least one event card; tap Continue.
4. In a city: Cook, Train, Rest, Work Week; confirm the score toast and HUD change; Move On.
5. Kill the tab, reopen: Continue resumes in the same city on the same day.
6. Pack the Switch: Rest → Carry-On level for that city; collect stamps; die once (hazard).
7. Pack the coffee kit: first morning cinematic plays, tap to skip works.
8. Force a loss (stay heavy); End → Share card → Share sheet or Save PNG; Passport opens and flips.
