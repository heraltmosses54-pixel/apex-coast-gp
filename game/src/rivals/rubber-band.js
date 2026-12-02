// Gentle rubber-banding keeps the 12-car field close for a whole race.
import { clamp } from "../core/math.js";
export function rubberBandFactor(gapToPlayerMeters) {
  return clamp(1 - gapToPlayerMeters * 0.00032, 0.925, 1.085);
}
