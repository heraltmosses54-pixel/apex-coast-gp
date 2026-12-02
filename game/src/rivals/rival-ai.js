// Rival driving: target speed by curve ahead, lane choice, overtaking weave.
import { clamp, approach } from "../core/math.js";
import { segmentAt } from "../tracks/build-segments.js";
import { rubberBandFactor } from "./rubber-band.js";
export function updateRival(race, rival, dt) {
  const ahead = segmentAt(race.segments, rival.dist + rival.speed * 1.6);
  const curveLoad = Math.abs(ahead.curve);
  let target = race.rivalTopSpeed * rival.skill * rubberBandFactor(rival.dist - race.player.dist);
  target *= clamp(1.02 - curveLoad * 0.09, 0.36, 1);
  if (race.countdown > 0) target = 0;
  const accel = target > rival.speed ? 13 : 26;
  rival.speed = approach(rival.speed, target, accel * dt);
  rival.braking = target < rival.speed - 2;
  const laneTarget = clamp(-ahead.curve * 0.09 + Math.sin(race.time * 0.35 + rival.phase) * 0.35 * rival.aggression, -0.78, 0.78);
  rival.x = approach(rival.x, laneTarget, dt * (0.35 + rival.aggression * 0.4));
  rival.dist += rival.speed * dt;
  rival.lean = clamp((laneTarget - rival.x) * 1.4, -1, 1);
}
