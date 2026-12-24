import type { World } from '../scene/World';
import type { IslandSlot } from '../scene/Layout';
import { Physics } from '../physics/Physics';
import { Effects } from './Effects';
import { NavalBattle, type BattleEvents } from './NavalBattle';
import { Bottles } from './Bottles';

/**
 * Everything that needs physics. Loaded as a separate chunk so the timeline can
 * render before Rapier's WASM (the bulk of the bundle) has downloaded.
 */
export class Game {
  private constructor(
    readonly physics: Physics,
    readonly effects: Effects,
    readonly battle: NavalBattle,
    readonly bottles: Bottles,
  ) {}

  static async create(world: World, quoteCount: number, callbacks: BattleEvents): Promise<Game> {
    const physics = await Physics.create();
    const effects = new Effects();
    const battle = new NavalBattle(world, physics, effects, callbacks);
    const bottles = new Bottles(world, physics, quoteCount);
    world.add(battle.root, bottles.root, effects.root);
    return new Game(physics, effects, battle, bottles);
  }

  setIslands(slots: IslandSlot[]) {
    this.battle.setIslands(slots);
    this.bottles.setIslands(slots);
  }

  setViewportHeight(px: number) {
    this.effects.setViewportHeight(px);
  }

  pickTargets() {
    return [...this.battle.pickTargets(), ...this.bottles.pickTargets()];
  }

  update(dt: number, time: number) {
    this.physics.step(dt, time, (h) => {
      this.battle.step(h);
      this.bottles.step(h);
    });
    this.battle.update(dt);
    this.bottles.update(dt);
    this.effects.update(dt);
  }
}
