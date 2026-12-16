import { describe, it, expect } from 'vitest';
import { project, unproject, materialAt, geoLand, renderGlobeBuffer, stampCities, DEFAULT_TILT } from './globeCore';
import cities from '../data/cities.json';

const R = 72;
/** material under the screen pixel the globe draws for (lat, lon) when rotated to face lon0 */
const atScreen = (lat: number, lon: number, rot: number, tilt = DEFAULT_TILT) => {
  const p = project(lat, lon, rot, tilt, R); expect(p.z).toBeGreaterThan(0);
  const g = unproject(Math.round(p.x), Math.round(p.y), R, rot, tilt)!; return materialAt(g[0], g[1]);
};
const LAND = ['grass', 'forest', 'desert', 'ice'];

describe('globe projection', () => {
  it('unproject inverts project (any rotation, any tilt)', () => {
    for (const [lat, lon, rot, tilt] of [[48.86, 2.35, 0, 0.35], [-33.9, 151.2, -150, 0.1], [35.7, 139.7, -139.7, 0.7], [10, -170, 175, -0.2]]) {
      const p = project(lat, lon, rot, tilt, R); const g = unproject(p.x, p.y, R, rot, tilt)!;
      expect(g[0]).toBeCloseTo(lat, 6); expect(((g[1] - lon + 540) % 360) - 180).toBeCloseTo(0, 6);
    }
  });
  it('is off the disc outside the radius', () => expect(unproject(R + 1, 0, R, 0)).toBeNull());
  it('the center pixel shows the rotated-to longitude at the tilt latitude', () => {
    const g = unproject(0, 0, R, -20, DEFAULT_TILT)!; expect(g[1]).toBeCloseTo(20, 6); expect(g[0]).toBeCloseTo(DEFAULT_TILT * 180 / Math.PI, 6);
  });
});

describe('globe land (real continents at pixel resolution)', () => {
  it.each([['Sahara', 23, 10, 0], ['Sahara, seen from Asia', 23, 10, -60], ['Amazon', -5, -62, 60], ['Siberia', 62, 100, -100],
    ['Australia interior', -25, 134, -134], ['US Great Plains', 40, -100, 100], ['Patagonia', -45, -69, 69], ['India', 22, 79, -79]])
  ('%s is land', (_n, lat, lon, rot) => expect(LAND).toContain(atScreen(lat as number, lon as number, rot as number)));
  it.each([['mid-Pacific', 0, -150, 150], ['mid-Atlantic', 30, -40, 40], ['Indian Ocean', -20, 80, -80], ['Mediterranean', 35, 18, -18],
    ['Gulf of Mexico', 25, -90, 90], ['Tasman Sea', -38, 160, -150]])
  ('%s is water', (_n, lat, lon, rot) => expect(['sea', 'shallow']).toContain(atScreen(lat as number, lon as number, rot as number)));
  it('the Sahara center is fully desert, Greenland ice', () => { expect(materialAt(23, 10)).toBe('desert'); expect(materialAt(72, -40)).toBe('ice'); });
  it('open ocean far from any coast is deep sea, not shallows', () => expect(materialAt(-40, -120)).toBe('sea'));
});

describe('city pins sit on land', () => {
  it('after stamping, every game city has land under its pin', () => {
    const list = cities as { id: string; lat: number; lon: number }[]; stampCities(list);
    const wet = list.filter(c => !geoLand(c.lat, c.lon)).map(c => c.id); expect(wet).toEqual([]);
  });
});

describe('render speed', () => {
  it('re-renders an r=72 globe in well under 4 ms per frame', () => {
    const W = 150, buf = new Uint32Array(W * W);
    renderGlobeBuffer(buf, 0, 0, W, W, 75, 75, R, 0);   // warm: builds the material map + geometry
    const N = 200, t0 = performance.now();
    for (let i = 0; i < N; i++) renderGlobeBuffer(buf, 0, 0, W, W, 75, 75, R, i * 1.7, DEFAULT_TILT);
    const ms = (performance.now() - t0) / N; console.log(`globe r=72 re-render: ${ms.toFixed(3)} ms/frame`);
    expect(ms).toBeLessThan(4);
    const t1 = performance.now(); for (let i = 0; i < 20; i++) renderGlobeBuffer(buf, 0, 0, W, W, 75, 75, R, i, 0.1 + i * 0.03);   // new tilt every frame (uncached)
    const ms2 = (performance.now() - t1) / 20; console.log(`globe r=72 re-render with a new tilt: ${ms2.toFixed(3)} ms/frame`);
    expect(ms2).toBeLessThan(8);
    let lit = 0; for (const v of buf) if (v) lit++; expect(lit).toBeGreaterThan(Math.PI * R * R * 0.9);
  });
});
