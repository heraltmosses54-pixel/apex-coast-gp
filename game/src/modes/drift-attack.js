// Drift Attack rules: banked drift score against a target.
import { DRIFT_TARGET } from "./mode-data.js";
export function driftAttackRewards(score) {
  const hit = score >= DRIFT_TARGET;
  return { points: hit ? 15 : 5, prize: hit ? 5500 : 1500, hit, target: DRIFT_TARGET };
}
