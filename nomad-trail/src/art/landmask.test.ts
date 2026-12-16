import { describe, it, expect } from 'vitest';
import { LANDMASK_W, LANDMASK_H, isLand, landAt, downsampled } from './landmask';
import cities from '../data/cities.json';

describe('landmask', () => {
  it('has the expected dimensions', () => {
    expect(LANDMASK_W).toBe(360);
    expect(LANDMASK_H).toBe(180);
  });

  const land: [string, number, number][] = [
    ['Paris', 48.86, 2.35], ['Tokyo', 35.68, 139.69], ['Nairobi', -1.29, 36.82], ['Sao Paulo', -23.55, -46.63],
    ['Denver', 39.74, -104.99], ['Sydney inland', -33.8, 150.9], ['Iceland interior', 64.8, -19],
    ['London', 51.5, -0.12], ['Antarctica', -85, 0], ['Greenland', 72, -40], ['Madagascar', -19, 46.5],
    ['Chukotka (east of antimeridian)', 66, -175],
  ];
  const water: [string, number, number][] = [
    ['mid-Atlantic', 30, -40], ['mid-Pacific', 0, -150], ['Indian Ocean', -20, 80], ['Mediterranean', 35, 18],
    ['Gulf of Mexico', 25, -90], ['Arctic Ocean', 88, 0],
  ];
  it.each(land)('land at %s', (_n, lat, lon) => expect(isLand(lat, lon)).toBe(true));
  it.each(water)('water at %s', (_n, lat, lon) => expect(isLand(lat, lon)).toBe(false));

  it('wraps longitude and clamps latitude', () => {
    expect(isLand(48.86, 2.35 + 360)).toBe(true);
    expect(isLand(48.86, 2.35 - 720)).toBe(true);
    expect(isLand(-120, 0)).toBe(true); // clamps to the south pole row (Antarctica)
    expect(landAt(-1, 0)).toBe(landAt(359, 0));
  });

  it('downsampled returns rows in the old LAND format', () => {
    const rows = downsampled(64, 32);
    expect(rows).toHaveLength(32);
    for (const r of rows) expect(r).toMatch(/^[#.]{64}$/);
    expect(rows[31]).toMatch(/^#+$/); // Antarctica spans the bottom row
  });

  it('most game cities sit on land at 1 degree resolution', () => {
    const list = cities as { id: string; lat: number; lon: number }[];
    const wet = list.filter((c) => !isLand(c.lat, c.lon));
    expect(wet.length / list.length).toBeLessThan(0.25);
  });
});
