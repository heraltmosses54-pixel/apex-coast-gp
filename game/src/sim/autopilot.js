// Autopilot driver: races the line, drifts corners, spends nitro on straights.
// Used for screenshot staging so shot states are real simulated race states.
import { clamp } from "../core/math.js";
import { segmentAt } from "../tracks/build-segments.js";
import { pickupAhead } from "./pickups.js";
export function autopilotInput(race) {
  const p = race.player;
  const ahead = segmentAt(race.segments, p.dist + p.speed * 1.35);
  const far = segmentAt(race.segments, p.dist + p.speed * 2.6);
  let targetX = clamp(-ahead.curve * 0.085, -0.72, 0.72);
  // Overtake: shift lane away from the nearest rival directly ahead.
  let nearest = null, nearestDz = 1e9;
  for (const r of race.rivals) {
    const dz = r.dist - p.dist;
    if (dz > 4 && dz < nearestDz) { nearestDz = dz; nearest = r; }
  }
  if (nearest && nearestDz < 110 && Math.abs(nearest.x - p.x) < 0.68) {
    targetX = clamp(nearest.x + (p.x <= nearest.x ? -0.74 : 0.74), -0.85, 0.85);
  }
  // Bend the line for an off-line pickup when it solves a live problem:
  // low nitro or meaningful damage. This is the same choice a player makes.
  const pickup = pickupAhead(race, 95);
  if (pickup && pickup.rel > 18 &&
      ((pickup.kind === "nitro" && p.nitro < 48) ||
       (pickup.kind === "repair" && p.damage > 35))) {
    targetX = pickup.lane;
  }
  let blocked = false;
  for (const r of race.rivals) {
    const dz = r.dist - p.dist;
    if (dz > 2 && dz < 17 && Math.abs(r.x - p.x) < 0.5) blocked = true;
  }
  const steer = clamp((targetX - p.x) * 3.0 + ahead.curve * 0.085, -1, 1);
  const sharp = Math.abs(far.curve) > 3.6;
  const brake = sharp && p.speed > 55;
  const drift = Math.abs(ahead.curve) > 2.6 && Math.abs(ahead.curve) < 4.6 && p.speed > 34 && p.speed < 57 && Math.abs(steer) > 0.25;
  const nitro = Math.abs(ahead.curve) < 1.6 && p.nitro > 66 && p.speed > 40 && !drift;
  return { steer, throttle: !brake && !blocked, brake: brake || (blocked && p.speed > 46), drift, nitro: nitro && !blocked };
}
export function runAutopilot(race, seconds, stepRaceFn) {
  const dt = 1 / 30, steps = Math.floor(seconds / dt);
  for (let i = 0; i < steps; i++) stepRaceFn(race, autopilotInput(race), dt);
}
