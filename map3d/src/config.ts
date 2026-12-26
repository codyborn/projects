const params = new URLSearchParams(window.location.search);

export const debugMode = params.has('debug');

/** `?islands=2d` shows the original PNG art instead of the 3D islands, for comparison. */
export const flatIslands = params.get('islands') === '2d';
/** `?detail=0` skips the scattered flowers and pebbles, for comparison. */
export const islandDetail = params.get('detail') !== '0';

export const isTouch = window.matchMedia('(pointer: coarse)').matches;

export function isMobileWidth(): boolean {
  return window.innerWidth <= 600;
}

/** Images and posts are served by the 2D site, at /map/ on the same host (and by the dev server). */
export const LEGACY_BASE = '/map/';

export function legacyUrl(path: string): string {
  return LEGACY_BASE + path.replace(/^\.\//, '');
}

export const MODELS_BASE = './models/';

export const GAME = {
  /** Per-frame spawn chances at 60fps, carried over from the 2D game. */
  sailboatSpawnChance: 0.001,
  sailboatSpawnChanceFrenzy: 0.01,
  sailboatSpawnChanceAfterBoss: 0.003,
  frenzyAfterSunk: 10,
  bossThresholdDesktop: 50,
  bossThresholdMobile: 30,
  bossDamagedAt: 20,
  bossSinksAt: 40,
  bottleSpawnChance: 0.0003,
  /** Bottles afloat at once; each stays until it's scrolled out of view. */
  maxBottles: 3,
  quoteDisplaySeconds: 10,
  cloudSpawnChance: 0.0004,
};

export function bossThreshold(): number {
  if (debugMode) return 1;
  return isMobileWidth() ? GAME.bossThresholdMobile : GAME.bossThresholdDesktop;
}
