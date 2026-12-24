import { cities, type City } from '../data';

export interface IslandSlot {
  city: City;
  /** Index into the chronological `cities` array. */
  index: number;
  x: number;
  z: number;
  /** Width of the island footprint, in world units. */
  width: number;
  /** Collision and surf radius. */
  radius: number;
  /** First stop of a new year: its route segment bends around the year label. */
  crossesYear: boolean;
}

export interface YearMarker {
  year: number;
  z: number;
}

export interface Layout {
  islands: IslandSlot[];
  years: YearMarker[];
  titleZ: number;
  /** z of the last (oldest) row; the camera scrolls from `titleZ` to here. */
  endZ: number;
  halfWidth: number;
  columns: number;
  /** The closest the camera may come. */
  minDistance: number;
  /** How far past an island's middle the screen centers, leaving room for its name. */
  below: number;
  /** The magnified view of a wide screen: one island at a time, close up. */
  zoomed: boolean;
}

const DEFAULT_SIZE = 120;

/** Phones already show one island at a time; anything wider can magnify. */
export const canZoom = (viewportWidth: number) => viewportWidth > 600;

/**
 * The 2D site's timeline in world space: newest stop first, snaking across
 * columns, with a separator row whenever the year changes. "Down the page" is
 * +z, toward the camera.
 */
export function computeLayout(viewportWidth: number, zoom = false): Layout {
  const zoomed = zoom && canZoom(viewportWidth);
  const columns = zoomed ? 1 : viewportWidth > 900 ? 4 : viewportWidth > 600 ? 2 : 1;
  const colSpacing = columns === 1 ? 0 : columns === 2 ? 4.6 : 4.4;
  const rowSpacing = zoomed ? 5.3 : columns === 1 ? 6.2 : 5.8;
  // Island art stands up off the water, so the row after a year label needs
  // room for the tallest sprite above it, and the label needs room for the
  // previous row's city names.
  // A single column stacks the year under the last island's name and dates.
  const labelAfterRow = zoomed ? 3.2 : columns === 1 ? 4.4 : 2.3;
  const rowAfterLabel = zoomed ? 3.4 : 5.2;

  const islands: IslandSlot[] = [];
  const years: YearMarker[] = [];
  const ordered = cities.map((city, index) => ({ city, index })).reverse();

  let z = 0;
  let currentYear: number | null = null;
  let indexInYear = 0;

  for (const { city, index } of ordered) {
    let crossesYear = false;
    if (city.year && city.year !== currentYear) {
      crossesYear = currentYear !== null;
      if (currentYear !== null) {
        // `z` is where the next row would go; anchor the label to the last one.
        const lastRowZ = indexInYear % columns !== 0 ? z : z - rowSpacing;
        z = lastRowZ + labelAfterRow;
      }
      years.push({ year: city.year, z });
      z += rowAfterLabel;
      currentYear = city.year;
      indexInYear = 0;
    }

    const rowInYear = Math.floor(indexInYear / columns);
    let col = indexInYear % columns;
    if (rowInYear % 2 === 1) col = columns - 1 - col;

    // A single column runs straight down the middle of the screen.
    const x = columns === 1 ? 0 : (col - (columns - 1) / 2) * colSpacing;
    const width = ((city.size ?? DEFAULT_SIZE) / DEFAULT_SIZE) * 2.1;
    islands.push({ city, index, x, z, width, radius: width * 0.47, crossesYear });

    indexInYear++;
    if (indexInYear % columns === 0) z += rowSpacing;
  }

  const last = islands[islands.length - 1];
  return {
    islands,
    years,
    titleZ: zoomed ? -1 : -2.6,
    endZ: last ? last.z : 0,
    // The camera frames this width, so a tighter margin zooms in on the islands.
    halfWidth: columns === 1 ? 1.9 : ((columns - 1) / 2) * colSpacing + 2.5,
    columns,
    minDistance: zoomed ? 6.5 : 8,
    below: zoomed ? -0.12 : columns === 1 ? 0.5 : 0,
    zoomed,
  };
}
