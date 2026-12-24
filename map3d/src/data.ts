import legacy from 'virtual:legacy-data';

export interface City {
  name: string;
  subtitle?: string;
  dates: string;
  duration: string;
  islandImg: string;
  islandGif?: string;
  blog?: string;
  blogTitle?: string;
  size?: number;
  year?: number;
  /** Recipe key when it isn't the island image's file name (merged islands). */
  key?: string;
  /** The places a merged island stands for, shown in its hover card. */
  stops?: Stop[];
}

export interface Stop {
  name: string;
  subtitle?: string;
  dates: string;
  duration: string;
}

/** Back-to-back stays that share one island, keyed by the island's name. */
/** With a `subtitle`, the island shows one card (combined dates and days) instead of a list of its stops. */
const MERGED: { name: string; key: string; members: string[]; subtitle?: string }[] = [
  { name: 'Austria', key: 'austria', members: ['Innsbruck', 'Salzkammergut'], subtitle: 'Innsbruck + Bad Goisern' },
];

function mergeStays(list: City[]): City[] {
  const out: City[] = [];
  for (const city of list) {
    const group = MERGED.find((m) => m.members.includes(city.name));
    if (!group) {
      out.push(city);
      continue;
    }
    if (city.name !== group.members[0]) continue;
    const members = group.members.map((n) => list.find((c) => c.name === n)).filter((c): c is City => !!c);
    const first = members[0];
    const last = members[members.length - 1];
    const days = members.reduce((sum, c) => sum + (parseInt(c.duration, 10) || 0), 0);
    out.push({
      ...first,
      name: group.name,
      key: group.key,
      subtitle: group.subtitle,
      dates: `${first.dates.split(' - ')[0]} - ${last.dates.split(' - ').pop()}`,
      duration: `${days} days`,
      size: Math.max(...members.map((c) => c.size ?? 0)) || first.size,
      blog: members.find((c) => c.blog)?.blog,
      blogTitle: members.find((c) => c.blog)?.blogTitle,
      stops: group.subtitle ? undefined : members.map((c) => ({ name: c.name, subtitle: c.subtitle, dates: c.dates, duration: c.duration })),
    });
  }
  return out;
}

/** Chronological, oldest first. New trips are appended in `map/js/data.js`. */
export const cities: City[] = mergeStays(legacy.cities);
export const quotes: string[] = legacy.quotes;

export const BOSS_QUOTE = `My music is the Northwind's roar;

The bellowings of the Black Sea's shore,

And rolling of my guns.

And as the thunders loudly sound,

And furious the tempests rave,

I calmly rest in sleep profound,

So rocked upon the wave.`;

/** File stem of the island image, used as the key for generated 3D models. */
export function islandKey(city: City): string {
  if (city.key) return city.key;
  const file = city.islandImg.split('/').pop() ?? city.islandImg;
  return file.replace(/\.[a-z0-9]+$/i, '');
}

export function blogCities(): City[] {
  return cities.filter((c) => c.blog);
}

const MONTHS: Record<string, number> = {
  Jan: 0, January: 0, Feb: 1, February: 1, Mar: 2, March: 2, Apr: 3, April: 3,
  May: 4, Jun: 5, June: 5, Jul: 6, July: 6, Aug: 7, August: 7,
  Sep: 8, Sept: 8, September: 8, Oct: 9, October: 9, Nov: 10, November: 10,
  Dec: 11, December: 11,
};

function parseSingleDate(str: string, year: number): Date | null {
  const [monthName, dayStr] = str.replace(/(\d+)(st|nd|rd|th)/, '$1').trim().split(' ');
  const month = MONTHS[monthName];
  const day = parseInt(dayStr, 10);
  return month !== undefined && !isNaN(day) ? new Date(year, month, day) : null;
}

function parseDateRange(dates: string, year?: number): { start: Date; end: Date } | null {
  if (!dates.includes(' - ')) return null;
  const baseYear = year ?? new Date().getFullYear();
  const [startStr, endStr] = dates.split(' - ');
  const start = parseSingleDate(startStr, baseYear);
  let end = parseSingleDate(endStr, baseYear);
  // A range like "Dec 27th - Jan 4th" ends in the following year.
  if (start && end && end < start) end = parseSingleDate(endStr, baseYear + 1);
  return start && end ? { start, end } : null;
}

/**
 * Snow on the Rockies cabin when the middle of the stay falls in November
 * through March. Summer visits stay green.
 */
export function snowyStay(city: City): boolean {
  const range = parseDateRange(city.dates, city.year);
  if (!range) return false;
  const mid = new Date((range.start.getTime() + range.end.getTime()) / 2);
  const month = mid.getMonth();
  return month >= 10 || month <= 2;
}

/** Chronological index of the stop that today's date falls in, if any. */
export function currentCityIndex(now = new Date()): number {
  return cities.findIndex((city) => {
    const range = parseDateRange(city.dates, city.year);
    return !!range && now >= range.start && now <= range.end;
  });
}
