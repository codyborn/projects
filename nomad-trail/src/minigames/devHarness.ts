import Phaser from 'phaser';
import { PAL } from '../core/palette';
import { MINIGAME_KEYS, type MinigameLaunch, type MinigameResult } from '../core/types';
import { W, H, panel, txt } from './_shared';
import { Button } from '../ui/Button';
import { labelHeight, labelSize, pixMetrics } from '../ui/theme';
/** Cap height of a label's last line plus the lines above it: caps are 9 rows in 'pix7', 7 in 'pix' (the cell below is descender room). */
const inkH = (l: any) => { const m = pixMetrics(labelSize(l)), n = Math.max(1, Math.round(labelHeight(l) / m.lineH)); return (n - 1) * m.lineH + (m.key === 'pix7' ? 9 : 7) * m.scale; };
/** Centre a label's capitals on cy (top origin), so text sits mid-plate instead of riding high on its line gap. */
const vmid = <T,>(l: T, cy: number): T => { const o = l as any; o.setOrigin(o.originX, 0); o.y = Math.round(cy - inkH(o) / 2); return l; };
import { CookingScene } from './CookingScene';
import { WorkoutScene } from './WorkoutScene';
import { CarryOnScene, DEFAULT_LEVEL } from './CarryOnScene';
import { KiteScene } from './KiteScene';
import { AirportScene } from './AirportScene';
import { LaundryScene } from './LaundryScene';
import { DroneScene } from './DroneScene';
import { ScubaScene } from './ScubaScene';
import { CasinoScene } from './CasinoScene';
import { WorkScene } from './WorkScene';

export const MINIGAME_SCENES = [CookingScene, WorkoutScene, CarryOnScene, KiteScene, AirportScene, LaundryScene, WorkScene, DroneScene, ScubaScene, CasinoScene];

const SAMPLES: { key: string; label: string; payload?: any }[] = [
  { key: MINIGAME_KEYS.cooking, label: 'Cooking: Kaspressknoedel', payload: { id: 'kasp', name: 'Kaspressknoedel', city: 'innsbruck', ingredients: ['stale bread', 'graukaese', 'onion', 'egg'], health: 18, mood: 14, steps: [{ kind: 'chop', count: 5 }, { kind: 'knead', count: 10 }, { kind: 'season', count: 3 }, { kind: 'flip', count: 3 }, { kind: 'pour', count: 1 }, { kind: 'stir', count: 2 }] } },
  { key: MINIGAME_KEYS.workout, label: 'Workout: bands', payload: { activity: 'bands', city: 'Lisbon' } },
  { key: MINIGAME_KEYS.workout, label: 'Workout: boulder', payload: { activity: 'boulder', city: 'Innsbruck' } },
  { key: MINIGAME_KEYS.workout, label: 'Workout: ferrata', payload: { activity: 'ferrata', city: 'Innsbruck' } },
  { key: MINIGAME_KEYS.workout, label: 'Workout: trail run', payload: { activity: 'trailrun', city: 'Boulder' } },
  { key: MINIGAME_KEYS.workout, label: 'Workout: hike', payload: { activity: 'hike', city: 'Manaslu' } },
  { key: MINIGAME_KEYS.workout, label: 'Workout: swim', payload: { activity: 'swim', city: 'Antibes' } },
  { key: MINIGAME_KEYS.workout, label: 'Workout: yoga', payload: { activity: 'yoga', city: 'Dakhla' } },
  { key: MINIGAME_KEYS.carryon, label: 'Carry-On: default level', payload: DEFAULT_LEVEL },
  { key: MINIGAME_KEYS.carryon, label: 'Carry-On: Tokyo otters', payload: { ...DEFAULT_LEVEL, city: 'Tokyo', hazard: 'otter', palette: [PAL.dusk0, PAL.dusk1, PAL.pink], tiles: DEFAULT_LEVEL.tiles.map((r, i) => i === 17 ? '#.........H...........#' : r) } },
  { key: MINIGAME_KEYS.carryon, label: 'Carry-On: Dakhla gusts', payload: { ...DEFAULT_LEVEL, city: 'Dakhla', hazard: 'gust', palette: [PAL.sun1, PAL.sun0, PAL.earth3] } },
  { key: MINIGAME_KEYS.kite, label: 'Kiteboarding' },
  { key: MINIGAME_KEYS.airport, label: 'Airport dash' },
  { key: MINIGAME_KEYS.laundry, label: 'Laundry' },
  { key: MINIGAME_KEYS.drone, label: 'Drone: Innsbruck level 1', payload: { city: { id: 'innsbruck', name: 'Innsbruck', climate: 'alpine', hazard: 'rock', altitude: 574 }, cityName: 'Innsbruck', seed: 3, level: 1 } },
  { key: MINIGAME_KEYS.scuba, label: 'Scuba: Roatan', payload: { city: 'roatan', cityName: 'Roatan', seed: 3 } },
  { key: MINIGAME_KEYS.casino, label: 'Casino: Las Vegas', payload: { cityName: 'Las Vegas', money: 3000, seed: 3 } },
  { key: MINIGAME_KEYS.work, label: 'Work week: sample puzzle', payload: { pay: 2250, day: 3, days: 5 } },
];

class MinigameHarness extends Phaser.Scene {
  private last?: MinigameResult; private lastLabel = ''; private energy = 100;
  constructor() { super('MinigameHarness'); }
  init(data: any) { if (data && data.last) { this.last = data.last; this.lastLabel = data.label; } if (data && typeof data.energy === 'number') this.energy = data.energy; }
  create() {
    this.cameras.main.setBackgroundColor(PAL.night0).setRotation(0).setZoom(1);
    txt(this, W / 2, 30, 'MINIGAME HARNESS', 14, PAL.sun2);
    if (this.last) txt(this, W / 2, 52, `${this.lastLabel}: ${this.last.score} ${this.last.perfect ? 'PERFECT' : this.last.failed ? 'FAILED' : 'ok'}`, 10, PAL.neon);
    const eb = panel(this, 20, 66, W - 40, 24, PAL.night2); eb.setInteractive(new Phaser.Geom.Rectangle(20, 66, W - 40, 24), Phaser.Geom.Rectangle.Contains); const et = txt(this, W / 2, 0, `energy ${this.energy} (tap to toggle 100 / 30)`, 10, PAL.gray2).setOrigin(0.5, 0); vmid(et, 78);   // caps centred on the plate eb.on('pointerdown', () => { this.energy = this.energy === 100 ? 30 : 100; et.setText(`energy ${this.energy} (tap to toggle 100 / 30)`); });
    /* two columns of buttons so every sample fits on the 640 px screen; long names wrap inside their button */
    const cw = (W - 48) / 2, rh = 50, y0 = 104;
    SAMPLES.forEach((s, i) => { const col = i % 2, row = Math.floor(i / 2); const x = 20 + cw / 2 + col * (cw + 8), y = y0 + row * rh + 23;
      new Button(this, x, y, s.label, () => { const launch: MinigameLaunch = { energy: this.energy, difficulty: 0.5, payload: s.payload, onDone: (r) => { this.scene.start('MinigameHarness', { last: r, label: s.label, energy: this.energy }); } }; this.scene.start(s.key, launch); }, { w: cw, h: 46, size: 8, fill: PAL.night2 }); });
  }
}

/** Adds the six mini-game scenes and a picker to a running game, and starts the picker. Wire under ?harness=1. */
export function launchHarness(game: Phaser.Game) {
  MINIGAME_SCENES.forEach(S => { if (!game.scene.getScene((S as any).name)) { try { game.scene.add(new S().sys.settings.key, S as any, false); } catch { /* already added */ } } });
  if (!game.scene.getScene('MinigameHarness')) game.scene.add('MinigameHarness', MinigameHarness, false);
  game.scene.start('MinigameHarness');
}
