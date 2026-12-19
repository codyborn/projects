import { describe, it, expect } from 'vitest';
import { setFor } from './sets';
import cities from '../../data/cities.json';

const city = (id: string) => (cities as any[]).find(c => c.id === id);
describe('drone sets fit the place', () => {
  it('Patagonia has no cable car and Sintra has no waterfall', () => {
    const p = setFor(city('patagonia')), s = setFor(city('sintra'));
    expect(p.tagline).not.toMatch(/cable/); expect(p.hazards).not.toContain('cable');
    expect(s.tagline).not.toMatch(/falls|spray/); expect(s.hazards).not.toContain('plume');
  });
  it('every tagline only promises hazards the set can spawn', () => {
    const words: Record<string, string> = { cable: 'cable', 'falls': 'plume', geyser: 'geyser', kite: 'kiteline', balloon: 'balloon', gull: 'gull', toucan: 'toucan', pigeon: 'pigeon', crane: 'crane', eagle: 'eagle', condor: 'eagle' };
    for (const c of cities as any[]) { const set = setFor(c);
      for (const [w, hz] of Object.entries(words)) if (set.tagline.includes(w)) expect(set.hazards, `${c.id}: "${set.tagline}" mentions ${w}`).toContain(hz); }
  });
});
