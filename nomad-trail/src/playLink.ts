// Quick play from a URL, for reviewing on a phone: /trail/?play=Workout&plan=pushup&city=lisbon
// Scenes: Workout (activity, plan, city, day, lives), Cooking (dish, city), CarryOn (game, city, seed), Drone (city, level, seed), Kite (city), Airport (gate),
// Laundry, Otter, Coffee (city). Ends on a small card with REPLAY and BACK TO REVIEW.
import Phaser from 'phaser';
import type { MinigameResult, City, Dish, Puzzle } from './core/types';
import { PAL } from './core/palette';
import citiesJson from './data/cities.json';
import dishesJson from './data/dishes.json';
import levelsJson from './data/arcade_levels.json';
import puzzlesJson from './data/puzzles.json';
import creditsJson from './data/credits.json';
import { puzzleById } from './minigames/work/sample';
import { POOLS } from './minigames/workout/pools';
import { Button } from './ui/Button';
import { txt, rect, measureText } from './ui/theme';
import { Panel } from './ui/Panel';

const PUZZLES = puzzlesJson as unknown as Puzzle[];
const CITIES = citiesJson as unknown as City[]; const DISHES = dishesJson as unknown as Dish[]; const LEVELS = levelsJson as unknown as any[];
export class PlayEndScene extends Phaser.Scene {
  constructor() { super('PlayEnd'); }
  create(d: { title: string; result?: MinigameResult; replay: () => void }) {
    rect(this, 0, 0, 360, 640, PAL.night0);
    /* a titled dialog sized to the (wrapped) title and score line */
    const IW = 296, title = d.title.toUpperCase(), th = measureText(title, 14, IW).h, sc = d.result ? `score ${Math.round(d.result.score)}${d.result.perfect ? ' · PERFECT' : d.result.failed ? ' · failed' : ''}` : '';
    const sh = sc ? measureText(sc, 8, IW).h + 8 : 0, ph = 16 + th + sh + 14, py = 270 - ph;
    new Panel(this, 20, py, 320, ph, { fill: PAL.night1, border: PAL.sun1 });
    txt(this, 180, py + 14, title, 14, PAL.sun2, { align: 'center', wrap: IW }).setOrigin(0.5, 0);
    if (sc) txt(this, 180, py + 14 + th + 8, sc, 8, PAL.gray2, { align: 'center', wrap: IW }).setOrigin(0.5, 0);
    /* one chrome for all three: same face width, height and label size */
    const B = { w: 260, h: 44, size: 12 };
    new Button(this, 180, 320, 'REPLAY', () => d.replay(), { ...B, fill: PAL.sea1 });
    new Button(this, 180, 380, 'BACK TO REVIEW', () => { location.href = 'review/#quickplay'; }, { ...B, fill: PAL.dusk0 });
    new Button(this, 180, 440, 'PLAY THE GAME', () => { location.href = './'; }, { ...B, fill: PAL.night2 });
  }
}
export function installPlayLink(game: Phaser.Game): boolean {
  const q = new URLSearchParams(location.search); const play = q.get('play'); if (!play) return false;
  const cityId = q.get('city') || 'lisbon'; const city = CITIES.find(c => c.id === cityId) || CITIES[0];
  const stopAll = () => game.scene.getScenes(true).forEach(s => game.scene.stop(s.scene.key));
  const start = () => {
    stopAll();
    const done = (title: string) => (r?: MinigameResult) => { stopAll(); game.scene.start('PlayEnd', { title, result: r, replay: start }); };
    const base = { energy: Number(q.get('energy') || 85), difficulty: Number(q.get('difficulty') || 0.4) };
    switch (play) {
      case 'Workout': { const plan = q.get('plan');
        /* a forced plan decides the activity, so the review page gets the right music and label (pushup is indoor, ferrata is not) */
        const fromPlan = plan ? Object.entries(POOLS).find(([, ids]) => (ids as string[]).includes(plan))?.[0] : undefined;
        const activity = q.get('activity') || fromPlan || (city.activities[0] ?? 'bands'); const extraLives = Number(q.get('lives') || 0);
        game.scene.start('Workout', { ...base, extraLives, payload: { activity, city: city.id, day: Number(q.get('day') || 3), ...(plan ? { plan: [plan] } : {}) }, onDone: done(`${plan || activity} · ${city.name}`) }); break; }
      case 'Cooking': { const dish = DISHES.find(d => d.id === q.get('dish')) || DISHES.find(d => city.dishes.includes(d.id)) || DISHES[0];
        game.scene.start('Cooking', { ...base, payload: { ...dish, cityName: city.name, dullKnives: q.get('dull') === '1' }, onDone: done(dish.name) }); break; }
      case 'CarryOn': { const gm = q.get('game') || 'carryon'; const lvl = LEVELS.find(l => l.city === city.id) || LEVELS.find(l => l.city === 'generic');
        game.scene.start('CarryOn', { ...base, payload: { game: gm, level: lvl ? { ...lvl, city: city.name, hazard: city.hazard } : undefined, city: city.id, cityName: city.name, hazard: city.hazard, climate: city.climate, seed: Number(q.get('seed') || 7) }, onDone: done(`${gm} · ${city.name}`) }); break; }
      case 'Kite': game.scene.start('Kite', { ...base, payload: { city: city.id }, onDone: done(`kite · ${city.name}`) }); break;
      case 'Casino': game.scene.start('Casino', { ...base, payload: { money: Number(q.get('money') || 3000), cityName: 'Las Vegas', seed: Number(q.get('seed') || 7) }, onDone: done('casino') }); break;
      case 'Scuba': game.scene.start('Scuba', { ...base, payload: { city: city.id, cityName: city.name, seed: Number(q.get('seed') || 7) }, onDone: done(`scuba · ${city.name}`) }); break;
      case 'Airport': game.scene.start('Airport', { ...base, payload: { gate: q.get('gate') || 'B56' }, onDone: done('gate dash') }); break;
      case 'Drone': game.scene.start('Drone', { ...base, payload: { city, cityName: city.name, seed: Number(q.get('seed') || 7), level: Number(q.get('level') || 1) }, onDone: done(`drone · ${city.name}`) }); break;
      case 'Laundry': game.scene.start('Laundry', { ...base, payload: { kit: q.get('kit') === '1' }, onDone: done('laundry') }); break;
      case 'Work': { const pz = puzzleById(PUZZLES, q.get('puzzle')); game.scene.start('Work', { ...base, payload: { puzzle: pz, pay: Number(q.get('pay') || 450), day: Number(q.get('day') || 3) }, onDone: done(`puzzle · ${pz.title}`) }); break; }
      case 'Otter': game.scene.start('Otter', { onDone: () => done('the otter')() }); break;
      case 'Credits': {   /* preview the credits page with a random handful of the real events; ?n= sets how many */
        const ids = Object.keys(creditsJson); const n = Math.min(ids.length, Math.max(1, Number(q.get('n') || 6)));
        for (let i = ids.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [ids[i], ids[j]] = [ids[j], ids[i]]; }
        const cur = game.registry.get('run') || {}; game.registry.set('run', { ...cur, eventsFired: ids.slice(0, n), log: cur.log || [] });
        game.scene.start('Credits', { onClose: () => done('credits')() }); break; }
      case 'Coffee': game.scene.start('Coffee', { cityId: city.id, day: Number(q.get('day') || 12), climate: city.climate, region: city.region, onDone: () => done(`coffee · ${city.name}`)() }); break;
      default: return false;
    }
    return true;
  };
  const whenBooted = () => { if (game.scene.isActive('Title')) start(); else setTimeout(whenBooted, 100); };
  game.events.once('ready', () => setTimeout(whenBooted, 100));
  return true;
}
