import { isTouch } from './config';

/**
 * How much the device is asked to draw. Phones start a step down, and any
 * visit that crashes steps the next one down again, so a device settles on
 * the richest version it can hold:
 *
 * - `full`: every island near the screen in 3D, shadows, multisampling.
 * - `lite`: the 3 islands nearest the middle of the screen in 3D, the rest as
 *   pictures of themselves; no shadows, multisampling or scattered detail.
 * - `solo`: only the island in the middle of the screen in 3D, built once the
 *   scroll comes to rest.
 * - `flat`: every island as a picture. The floor: it never
 *   steps below this.
 *
 * `?tier=<name>` forces one for testing.
 */
export type Tier = 'full' | 'lite' | 'solo' | 'flat';
const ORDER: Tier[] = ['full', 'lite', 'solo', 'flat'];

/** Renamed when the tiers change, so devices re-settle from the default. */
const TIER_KEY = 'map3d-tier-3';
/** What the page was doing last, so a crash can be described on the next visit. */
const LAST_KEY = 'map3d-last';
/** Set while the page is on screen; still there on the next visit means it crashed. */
const OPEN_KEY = 'map3d-open';

function storage(): Storage | null {
  try {
    return window.localStorage;
  } catch {
    return null;
  }
}

function read(key: string): string | null {
  try {
    return storage()?.getItem(key) ?? null;
  } catch {
    return null;
  }
}

function write(key: string, value: string | null) {
  try {
    if (value === null) storage()?.removeItem(key);
    else storage()?.setItem(key, value);
  } catch {
    /* private mode: no memory between visits */
  }
}

function isTier(s: string | null): s is Tier {
  return !!s && (ORDER as string[]).includes(s);
}

function lower(t: Tier): Tier {
  return ORDER[Math.min(ORDER.indexOf(t) + 1, ORDER.length - 1)];
}

/** Set when this visit follows one that crashed: what that one was showing. */
export let crashedLast: string | null = null;

let undo = () => {};
/** The GPU dropped this visit; what was noted at that moment stays. */
let lost = false;

function choose(): { tier: Tier; forced: boolean } {
  const asked = new URLSearchParams(window.location.search).get('tier');
  const crashed = !!read(OPEN_KEY);
  if (crashed) crashedLast = read(LAST_KEY) ?? 'no details';
  // A forced tier still reports a crash, but doesn't change the device's tier.
  if (isTier(asked)) return { tier: asked, forced: true };
  const saved = read(TIER_KEY);
  let tier: Tier = isTier(saved) ? saved : isTouch ? 'lite' : 'full';
  if (crashed) {
    undo = () => write(TIER_KEY, saved);
    tier = lower(tier);
    write(TIER_KEY, tier);
  }
  return { tier, forced: false };
}

const chosen = choose();
export const tier: Tier = chosen.tier;

/** 3D islands held at once. */
export const maxBuiltIslands = tier === 'full' ? Infinity : tier === 'lite' ? 3 : tier === 'solo' ? 1 : 0;
/** `?name=1` / `?name=0` overrides one feature, for finding what a device can't take. */
function flag(name: string): boolean | null {
  const v = new URLSearchParams(window.location.search).get(name);
  return v === '1' ? true : v === '0' ? false : null;
}
/**
 * Shadow pass, desktop only. On a Pixel 10 (PowerVR GPU) any shadow pass
 * resets the GPU: tested with PCF and VSM sampling, 512 to 1024 maps, and a
 * map drawn only while the scroll rests. Without it, islands built in 3D get
 * their ground shadows from a baked picture (scene/shadowDecal.ts), and the
 * island pictures carry their own.
 */
export const shadows = flag('shadows') ?? tier === 'full';

/** For the crash note. */
export const shadowMode = shadows ? 'on' : 'off (baked)';
/** Fetch and parse the Kenney models (only needed for 3D islands). */
export const loadModels = flag('models') ?? maxBuiltIslands > 0;
/**
 * Seconds the scroll must rest before a 3D island is built: building one
 * mid-swipe stutters on a phone. Swipes snap to an island, so it rests often.
 */
export const buildAfterRest = tier === 'full' ? 0 : tier === 'lite' ? 0.15 : 0.35;

/**
 * Marks the visit as open until the page is left or hidden, so a crash at
 * any point shows on the next visit. `onLost` runs if the GPU drops the page.
 */
export function watchForCrash(canvas: HTMLCanvasElement, onLost: (last: string) => void) {
  write(OPEN_KEY, '1');
  // A page that's left or put in the background didn't crash, even if the
  // browser then discards it to save memory. One whose GPU gave out did.
  window.addEventListener('pagehide', () => lost || write(OPEN_KEY, null));
  document.addEventListener('visibilitychange', () => lost || write(OPEN_KEY, document.hidden ? null : '1'));
  // The GPU gave up on the page. Chrome then refuses the site a new context
  // (even on reload) until it restarts, so this visit stops here, and the
  // next one starts a step down.
  canvas.addEventListener('webglcontextlost', (e) => {
    e.preventDefault();
    lost = true;
    const last = `${read(LAST_KEY) ?? tier} (GPU reset)`;
    write(OPEN_KEY, '1');
    write(LAST_KEY, last);
    onLost(last);
  });
}

/** Notes what's on screen, for the crash note on the next visit. */
export function noteState(state: string) {
  if (lost) return;
  write(LAST_KEY, `${tier}, ${state}`);
}

/**
 * For a visit that can't draw at all (the browser has blocked WebGL): it
 * leaves the crash mark for the next visit, so the step down this visit took
 * is put back, or every blocked retry would count as another crash.
 */
export function deferCrash() {
  undo();
}
