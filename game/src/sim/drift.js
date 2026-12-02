// Drift physics + scoring: angle and throttle decide the slide.
import { clamp } from "../core/math.js";
import { buildChain } from "./chain.js";
import { refillNitro } from "./nitro.js";
export function updateDrift(race, input, dt) {
  const p = race.player;
  const want = input.drift && Math.abs(input.steer) > 0.15 && p.speed > 24;
  p.drifting = want || (p.drifting && Math.abs(p.driftAngle) > 0.12 && p.speed > 20 && input.drift);
  const target = p.drifting ? input.steer * 0.62 : 0;
  p.driftAngle += (target - p.driftAngle) * Math.min(1, dt * (p.drifting ? 5 : 7));
  if (p.drifting && Math.abs(p.driftAngle) > 0.18) {
    const gain = Math.abs(p.driftAngle) * p.speed * dt * 48;
    p.unbanked += gain * p.chainMult;
    p.driftPopup = { amount: Math.round(p.unbanked), t: 1.4 };
    refillNitro(race, dt * 7.5 * Math.abs(p.driftAngle) * 2);
    buildChain(race, dt * 14, "DRIFT");
    race.emitSmoke = true;
  }
  if (p.driftPopup) { p.driftPopup.t -= dt; if (p.driftPopup.t <= 0) p.driftPopup = null; }
  p.gripFactor = clamp(1 - Math.abs(p.driftAngle) * 0.55, 0.45, 1);
}
