# The Nomad Trail — status (2026-12-16, v1.5: Game Boy era UI refresh)

**2026-12-16, v1.5 UI refresh.** New GBA-style UI kit (double-border dialog boxes with rivets and title strips, bevelled buttons with a pressed state, focus colors), all from `PAL`, all text in the bitmap pixel fonts. Art upgrades across the board: outlined, 3-4 shade sprites lit from the top-left (title, globe, pack items and tiles, route rows, city, passport, share card, coffee, otter, skylines and vehicles, all mini-game heroes, props and backdrops); `pxFrames()` fixes the outline pass that only reached frame 0 of sprite sheets. Text-fit guarantees: every label wraps at word boundaries inside its container with 4px padding (cards measure and shrink art, logs scroll, plates grow), no truncation, copy unchanged. New `e2e/gallery.mjs` (2x screenshots of every screen) and a stronger `e2e/textfit.mjs` audit (containers, padding, overlaps, page errors); textfit, smoke, hit, pack, behaviour and vitest all pass.

(v1.4, 2026-09-24: inferred direction, leap fares, Harajuku otter)

Live: **https://cit.earth/trail/** (GitHub Pages, deploys on push to main). Source: `nomad-trail/`, build output: `trail/`.

## How to run
```
cd ~/repos/projects/nomad-trail
npm run dev            # http://localhost:5173/trail/
npm test               # vitest: 31 engine tests
npm run sim            # 200-run balance sim (random / heavy / smart packs)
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
- Money: $5,000 start, $450 per weekday of work (no work on weekends), city daily cost and fares per leg; −$2,500 ends the run 'broke'. Fares are linear to 3,000 km then quadratic (Vegas hop $150, Orange County→Tokyo ~$1,150, half the globe ~$4,000); up to two LONG HAUL leaps are always offered once you can afford 1.5× the fare. Work drains energy and mood exponentially with consecutive days.
- Radon in 15 alpine/granite cities drains health unless the Air Quality Monitor is packed. Adventure gear pays off in 16 outdoorsy cities. Hiking boots add a life in outdoor workouts. Pack weight scales travel energy.
- Ferrata is a Zeke's Peak style bouncing climb. The otter is a tap-to-pet scene in Harajuku (on a stranger's shoulder), the only option. Cooking has 14 step kinds and hand-drawn art for all 49 dishes. All copy lives in the Obsidian note 'Nomad Trail Copy' (`npm run copy:import` / `copy:export`).
- Second goal: visit every continent (route screen shows the five; +150 each, +500 for all five; home unlocks after 330° of progress AND 4 continents).
- Game over screen is the share card itself, with the one-line cause on it.
- Balance (`npm run sim`): random first-timer pack fails 45% (broke ~12% of failures), mean end day ~185; heavy pack fails ~68%; smart pack wins 100%.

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
