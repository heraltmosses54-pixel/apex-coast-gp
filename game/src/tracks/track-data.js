// The 3-track championship calendar.
import { SUNSET_COAST } from "./sunset-coast.js";
import { NEON_CITY } from "./neon-city.js";
import { RAINY_MOUNTAIN } from "./rainy-mountain.js";
export const TRACKS = [SUNSET_COAST, NEON_CITY, RAINY_MOUNTAIN];
export const SEGMENT_LENGTH = 20;
export const ROAD_HALF_WIDTH = 11;
export function trackLengthMeters(track) {
  return track.sections.reduce((n, s) => n + s[0], 0) * SEGMENT_LENGTH;
}
