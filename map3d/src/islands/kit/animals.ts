import { Vector3 } from 'three';
import { along, xf, type Kit } from './core';
import { cone, cyl, sphere, tube } from './shapes';
import { C } from './colors';

/**
 * Animals face +x with feet at y = 0. Bodies and heads are separate builders
 * so a part can move the head on its own (grazing, preening).
 */

const FLAMINGO = '#ff5a6e';

export function flamingoBody(k: Kit) {
  for (const z of [-0.012, 0.012]) k.add(cyl(1, 1, 8), '#d9445a', xf(0, 0.07, z, [0.004, 0.14, 0.004]));
  k.add(sphere(), FLAMINGO, xf(0, 0.15, 0, [0.055, 0.035, 0.035], [0, 0, 0.25]));
  for (const s of [-1, 1]) k.add(sphere(), '#e8465c', xf(-0.012, 0.158, s * 0.026, [0.04, 0.022, 0.012], [0, 0, 0.35]));
  k.add(sphere(), '#ff7a8a', xf(-0.045, 0.162, 0, [0.025, 0.016, 0.022]));
}

/** Neck and head, pivoting at the shoulder (origin). */
export function flamingoHead(k: Kit) {
  k.add(tube([new Vector3(0, 0, 0), new Vector3(0.02, 0.05, 0), new Vector3(-0.005, 0.09, 0), new Vector3(0.015, 0.12, 0)], 0.007, 5), FLAMINGO);
  k.add(sphere(), FLAMINGO, xf(0.02, 0.123, 0, 0.016));
  k.add(cone(5), C.cream, xf(0.03, 0.12, 0, [0.008, 0.018, 0.008], [0, 0, -2.0]));
  k.add(cone(5), C.black, xf(0.042, 0.108, 0, [0.006, 0.016, 0.006], [0, 0, -2.6]));
}

export function bisonBody(k: Kit) {
  const fur = '#7a4a2a';
  const dark = '#5a341c';
  for (const x of [0.06, -0.06]) for (const z of [-0.03, 0.03]) k.add(cyl(0.8, 1, 8), dark, xf(x, 0.03, z, [0.014, 0.06, 0.014]));
  k.add(sphere(), fur, xf(-0.02, 0.085, 0, [0.1, 0.05, 0.05]));
  k.add(sphere(), dark, xf(0.05, 0.1, 0, [0.06, 0.065, 0.055]));
}

/** Head pivots at the neck so it can dip to graze. */
export function bisonHead(k: Kit) {
  const dark = '#4a2a16';
  k.add(sphere(), dark, xf(0.035, -0.01, 0, [0.04, 0.035, 0.032]));
  for (const s of [-1, 1]) k.add(cyl(0.4, 1, 4), C.cream, along(new Vector3(0.03, 0.015, s * 0.022), new Vector3(0.035, 0.035, s * 0.04), 0.006));
}

/** Woolly sheep, facing +x: a puff of fleece, black face and legs. */
export function sheep(k: Kit, x: number, y: number, z: number, ry = 0) {
  return k.footprint('prop', () => {
  k.group(xf(x, y, z, 1, [0, ry, 0]), () => {
    for (const px of [0.025, -0.02]) for (const pz of [-0.016, 0.016]) k.add(cyl(1, 1, 6), C.black, xf(px, 0.02, pz, [0.008, 0.04, 0.008]));
    k.add(sphere(), C.white, xf(0, 0.06, 0, [0.046, 0.034, 0.032]));
    k.add(sphere(), '#f7f7f7', xf(-0.016, 0.078, 0, [0.03, 0.024, 0.026]));
    k.add(sphere(), C.white, xf(0.012, 0.072, 0.012, 0.022));
    k.add(sphere(), C.black, xf(0.042, 0.064, 0, [0.016, 0.014, 0.014]));
    k.add(sphere(), '#f2c6b0', xf(0.05, 0.06, 0, [0.008, 0.006, 0.008]));
  });
});
}
