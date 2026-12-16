# Architecture & file ownership

Phaser 3 + TS + Vite. Internal 360x640 portrait, Scale.FIT, pixelArt. Everything codes against `src/core/types.ts` and `src/core/palette.ts` (READ ONLY for agents; ask the integrator to change them).

## Modules and owners
- `src/core/sim/` — **SIM agent**: pure TypeScript, no Phaser. `engine.ts` (createRun, pack, chooseNextCity, travel, cityAction, applyMinigameResult, tickDay, ending/score), `events.ts` (event selection/rolling), `save.ts` (load/save/clear, settings). Exports a single `Sim` object (see `src/core/sim/index.ts`). Also `src/data/*.json` and `sim/run.ts` (`npm run sim`).
- `src/scenes/` — **SCENES agent**: `BootScene` (asset gen + font), `TitleScene`, `PackScene` (Tetris bags), `RouteScene` (globe + next-city choice), `TravelScene` (leg animation + event cards), `CityScene` (day loop, actions, HUD), `EventScene` (modal cards with choices), `EndScene` (ending + share). `src/ui/` (HUD, buttons, text helpers).
- `src/minigames/` — **MINIGAMES agent**: `CookingScene`, `WorkoutScene`, `CarryOnScene` (per-city platformer), `KiteScene`, `AirportScene`, `LaundryScene`. Self-contained; contract = `MinigameLaunch`/`MinigameResult`.
- `src/art/` + `src/audio/` + `src/scenes/CoffeeScene.ts` + `src/scenes/PassportScene.ts` + `src/share/` — **ART agent**: procedural pixel art (`pixel.ts` texture helpers, `sprites.ts` nomad/suitcase/items, `skyline.ts` per-city parallax scenes, `globe.ts`), `synth.ts` WebAudio chiptune, coffee cinematic, passport, share-card PNG.
- `src/main.ts`, `src/game.ts` (scene registry, registry keys) — integrator.

## Cross-module rules
- Scenes reach the sim only via `import { Sim } from '../core/sim'` and read state from `this.registry.get('run') as RunState`; after mutating through Sim, call `this.registry.set('run', state)` and `Sim.save(state)`.
- Art helpers are pure functions `(scene: Phaser.Scene, ...) => textureKey | GameObject`. Agents may stub art with colored rects if `src/art` is not ready; the integrator swaps.
- Fonts: BootScene registers a bitmap pixel font under key `pix` (ART agent provides `src/art/font.ts` that builds it procedurally). Until then use `Phaser.GameObjects.Text` with fontFamily monospace.
- No network. No external assets. Data via `import x from '../data/x.json'`.

## UI kit (src/ui, src/art/font.ts, src/minigames/_shared.ts)
Look: GBA-era handheld RPG chrome on the twilight palette. Every box is a dialog box (2px ink drop shadow, ink outer line with notched corners, a light inner line, a recessed shade line, corner rivets, optional darker title strip). Buttons are chunky bevels (2px lit top, 3px dark base, glint top-left) that sink onto their shadow with a `sun2` focus ring when pressed and go flat gray when disabled. Colors only from `PAL`; shades come from `lighter(c)` / `darker(c)` (palette ramps in `art/pixel.ts`).

**Text-fit rules** (checked by `node e2e/textfit.mjs <base>`, exits 0 only when clean):
- All text is bitmap pixel font via `txt()` (`'pix7'` / `'pix'` at integer scale). Never browser fonts, never smaller than `'pix7'` x1 (size 8 = 8 px per char, 14 px per line).
- Text sits inside its container (panel, card, button, row, HUD strip, or the 360x640 screen) horizontally and vertically, with ~4 px (`PAD`) to spare. Long text wraps at word boundaries (`wrap`); a word longer than a line is broken. Never cut text with an ellipsis, never rewrite copy to fit (it is synced with the Obsidian note): grow the box, scroll it, or step down ONE size (`fitLabel`).
- No two labels overlap or touch; no label runs under a panel drawn after it; no text on busy art without a backing panel.
- Every container that hosts text tags its box with `__rect` (`Panel`, `Button`, toasts, the HUD, `panel()`, the mini-game cards; use `tagRect()` for your own) so the audit can hold its labels to it.

**Helpers** (`src/ui/theme.ts` unless noted):
- `txt(scene, x, y, s, size = 12, color, { align?, wrap?, maxH? })` -> `Label`. `wrap` wraps to that width and survives later `setText()`; with `maxH` it steps down one size if the wrapped text is too tall.
- `measureText(s, size, maxW?)` -> `{ w, h, lines }` and `wrapLines(s, size, maxW)` -> `string[]`: pure, plan a layout before making labels (fonts are monospaced). `fitSize(s, size, maxW, maxH, steps = 1)` -> the size to use.
- `fitLabel(label, maxW, maxH, { steps = 1, minSize = 8 })` wraps then steps down while too tall. `setLabelWrap(label, maxW)`, `setLabelSize(label, size)`, `labelHeight(label)`, `labelWidth(label)`, `labelSize(label)`, `stepDown(size)`, `tagRect(obj, x, y, w, h)`. Constants `PAD = 4`, `MIN_SIZE = 8`, `PIX_SIZES = [8, 12, 16, 24, 32]` (one per tier), `pixMetrics(size)` -> `{ key, fontSize, scale, adv, lineH, glyphH, gap }` (from `art/font.ts`).
- Chrome into any Graphics: `drawFrame(g, x, y, w, h, { fill, border, alpha, shadow, rivets, title: stripPx, strip })` -> inner content box; `drawBevel(g, cx, cy, w, h, face, 'up' | 'down' | 'off', focus)`; `notchRect(g, x, y, w, h, color, alpha, notch)`.
- `new Panel(scene, x, y, w, h, { fill, border, alpha, title?, titleColor?, strip?, shadow?, rivets? })`: `inner` is the content box below the title strip; `titleLabel` the strip's label (wraps to the panel).
- `new Button(scene, x, y, text, onTap, { w, h >= 44, fill, fillDown, textColor, size, disabled, icon, iconKey, iconScale, trigger: 'up' | 'down', sfx: name | null, focus })`: the label wraps / steps down (up to 3 tiers, never below 8) to fit the face; `setLabel()` re-fits; `setDisabled()`; `disabled`.
- `new Bar(...)` (pip tray), `toast(scene, msg, color, hold)` (wrapping dialog box), `Hud` (status badges take turns with the bag weight instead of overlapping), `typewrite()` (lays out the full wrapped text first so words never jump lines).
- Art helpers in `art/pixel.ts`: `RAMPS`, `lighter`, `darker`, `shadeRect(ctx, x, y, w, h, fill, line)` (lit block with 1px outline), `checker(ctx, x, y, w, h, c, phase)` (50% dither), `bands(ctx, x, y, w, h, stops)` (hard-banded ramp), plus the existing `outline`, `ditherGradient`, `quantize`.

**Mini-games** (`src/minigames/_shared.ts`): `txt(scene, x, y, s, size, color, align)` now draws the bitmap font (origin `(align, 0.5)`), typed as `Phaser.GameObjects.Text` with `setColor/setFill/setFontSize/setWordWrapWidth/setAlign/setStyle` shimmed on, and wraps by default so it can never leave the screen. `panel(scene, x, y, w, h, fill, light, dark, titlePx = 0)` draws the shared frame. `frame.intro(instr, cb, { title, height, extra, hero: { key, frame?, scale = 3 }, auto })` / `frame.card(...)` lay out top-down by measuring: title strip -> hero sprite (integer scale, shrinks to fit 292 px) -> wrapped instruction -> `extra` objects (drawn relative to `top = H/2 - height/2` as before; the card slides them under the text and clamps their labels' wrap to the card) -> low-energy note -> BACK / READY; then sizes the panel to content and centres it. Adding an object with no `y` to `add()` pins the extras and keeps the old height. Result cards measure the verdict, the score and the preview lines (wrapped) the same way. The play HUD keeps title / timer-hint / progress apart (`layoutHud`).
