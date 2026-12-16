/** Drone sprite frame selection, kept free of Phaser so it can be unit tested. The art builds exactly
 *  DRONE_ROTOR_FRAMES x DRONE_TILTS textures; every key the scene asks for must come from here. */
export const DRONE_ROTOR_FRAMES = 2;
export const DRONE_MAX_TILT = 1;
export const DRONE_TILTS: number[] = Array.from({ length: 2 * DRONE_MAX_TILT + 1 }, (_, i) => i - DRONE_MAX_TILT);
const clampI = (v: number, lo: number, hi: number) => Math.min(hi, Math.max(lo, v));
/** Texture key of the drone, rotor frame f, tilt -1..1 (negative = nose up). Out-of-range inputs are clamped / wrapped,
 *  so a caller can never ask for a texture that was not built (Phaser would draw its __MISSING placeholder). */
export const droneKey = (f: number, t: number) => {
  const fr = ((Math.floor(f) % DRONE_ROTOR_FRAMES) + DRONE_ROTOR_FRAMES) % DRONE_ROTOR_FRAMES || 0;
  const tt = clampI(Math.round(t) || 0, -DRONE_MAX_TILT, DRONE_MAX_TILT);
  return `dr_drone${fr}${tt ? (tt < 0 ? 'm' : 'p') + Math.abs(tt) : ''}`;
};
/** Tilt step for a vertical speed: full tilt from ~48 px/s, nose down when falling. Always within -1..1. */
export const droneTilt = (vy: number) => clampI(Math.round((vy || 0) / 96), -DRONE_MAX_TILT, DRONE_MAX_TILT);
/** Every drone texture key the art must provide. */
export const allDroneKeys = () => Array.from({ length: DRONE_ROTOR_FRAMES }, (_, f) => DRONE_TILTS.map(t => droneKey(f, t))).flat();
