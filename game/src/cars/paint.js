// Paint selection helpers for the garage.
import { PAINTS, PAINT_NAMES } from "./car-data.js";
export function paintColor(index) { return PAINTS[((index % PAINTS.length) + PAINTS.length) % PAINTS.length]; }
export function paintName(index) { return PAINT_NAMES[((index % PAINT_NAMES.length) + PAINT_NAMES.length) % PAINT_NAMES.length]; }
