import { describe, it, expect, vi } from 'vitest';
// The art module draws into canvases through Phaser; stub both so the test sees exactly which texture keys get built.
vi.mock('phaser', () => ({ default: {} }));
vi.mock('../../art/pixel', () => ({ px: (scene: any, key: string) => { scene.built.add(key); return key; }, P: () => {}, outline: () => {}, RAMPS: {} }));
import { buildDroneArt, droneKey, droneTilt } from './art';
import { allDroneKeys, DRONE_ROTOR_FRAMES } from './tilt';

const fakeScene = () => { const built = new Set<string>(); return { built, textures: { exists: (k: string) => built.has(k) } } as any; };

describe('drone flight textures', () => {
  const scene = fakeScene(); buildDroneArt(scene);
  it('builds every drone key up front', () => { for (const k of allDroneKeys()) expect(scene.built.has(k), k).toBe(true); });
  it('every vertical speed and rotor phase maps to a texture that exists (no __MISSING on a full-speed dive)', () => {
    const speeds = [-Infinity, -1e6, -400, -165, -144, -96, -48, 0, 48, 96, 143.9, 144, 150, 165, 400, 1e6, Infinity, NaN];
    for (let vy = -300; vy <= 300; vy += 0.5) speeds.push(vy);
    for (const vy of speeds) for (const anim of [0, 0.5, 1, 1.99, 2, 7.3, 1e9, -1, -2.5]) {
      const k = droneKey(Math.floor(anim), droneTilt(vy)); expect(scene.built.has(k), `vy=${vy} anim=${anim} -> ${k}`).toBe(true);
    }
  });
  it('dives tilt nose down, climbs nose up, level flight is level', () => {
    expect(droneKey(0, droneTilt(165))).toBe('dr_drone0p1'); expect(droneKey(1, droneTilt(-165))).toBe('dr_drone1m1'); expect(droneKey(0, droneTilt(0))).toBe('dr_drone0');
  });
  it('droneKey clamps raw out-of-range input instead of inventing keys', () => {
    for (let f = -5; f <= 5; f++) for (let t = -4; t <= 4; t++) expect(scene.built.has(droneKey(f, t)), `${f},${t}`).toBe(true);
    expect(DRONE_ROTOR_FRAMES).toBe(2);
  });
  it('bird sprites have both wing frames', () => { for (const k of ['gull', 'eagle', 'toucan']) for (const f of [0, 1]) expect(scene.built.has(`dr_${k}${f}`), k + f).toBe(true); });
});
