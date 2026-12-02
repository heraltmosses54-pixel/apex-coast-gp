// Circuit GP rules: full field, points and prize money by position.
import { POINTS_TABLE, PRIZE_TABLE } from "./mode-data.js";
export function circuitRewards(position) {
  return { points: POINTS_TABLE[position - 1] || 0, prize: PRIZE_TABLE[position - 1] || 0 };
}
export function circuitFieldSize() { return 12; }
