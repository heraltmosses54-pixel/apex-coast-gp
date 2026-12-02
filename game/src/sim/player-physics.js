// Player car physics: throttle, braking, steering, curves, off-road.
import { clamp } from "../core/math.js";
import { segmentAt } from "../tracks/build-segments.js";
import { damageTopSpeedFactor, steeringPull } from "./damage.js";
export function tunedTopSpeed(race) {
  const base = race.car.topSpeed / 3.6;
  return base * (1 + race.tuning.engine * 0.012) * damageTopSpeedFactor(race);
}
export function updatePlayerPhysics(race, input, dt) {
  const p = race.player;
  const seg = segmentAt(race.segments, p.dist);
  const grip = race.weather.grip * (race.weather.rain ? race.traits.wetGrip : 1) * (1 + race.tuning.tyres * 0.03);
  const top = tunedTopSpeed(race) * (p.boosting ? 1.14 + race.tuning.nitro * 0.01 : 1);
  const accelRate = (12 + race.car.stats.accel * 0.11) * (1 + race.tuning.engine * 0.04);
  if (race.countdown > 0) { p.speed = 0; }
  else if (input.throttle) p.speed += accelRate * (1 - p.speed / (top * 1.25)) * dt * (p.boosting ? 1.9 : 1);
  else p.speed -= dt * 7;
  if (input.brake) p.speed -= dt * 30;
  if (p.drifting) p.speed -= dt * 3.2;
  p.offroad = Math.abs(p.x) > 1.02;
  if (p.offroad && p.speed > 26) p.speed -= dt * 12;
  p.speed = clamp(p.speed, 0, top * 1.08);
  const steerPower = (1.55 + p.speed * 0.006) * grip * (p.gripFactor || 1);
  p.steer = input.steer;
  p.x += input.steer * steerPower * dt * clamp(p.speed / 30, 0.25, 1.25);
  // Centrifugal push out of curves; braking early keeps the line.
  p.x -= seg.curve * dt * clamp(p.speed / 55, 0, 1.5) * 0.05 / grip;
  p.x += steeringPull(race) * dt * 8;
  p.x = clamp(p.x, -1.85, 1.85);
  p.dist += p.speed * dt;
  p.gear = clamp(1 + Math.floor(p.speed / 13.5), 1, 7);
  p.rpm = clamp(0.25 + (p.speed % 13.5) / 13.5 * 0.75 + (p.boosting ? 0.12 : 0), 0, 1.08);
  race.fovKick += ((p.boosting ? 1 : 0) - race.fovKick) * Math.min(1, dt * 4);
}
