// Damage: caps nitro, pulls steering, smokes the hood, cuts top speed.
import { clamp } from "../core/math.js";
export function addDamage(race, amount) {
  const p = race.player;
  p.damage = clamp(p.damage + amount, 0, 100);
  p.nitro = Math.min(p.nitro, nitroCap(race));
}
export function nitroCap(race) { return 100 - race.player.damage * 0.55; }
export function damageTopSpeedFactor(race) { return 1 - race.player.damage * 0.0016; }
export function steeringPull(race) { return race.player.damage > 30 ? (race.player.damage - 30) * 0.0016 : 0; }
export function damageStage(race) {
  const d = race.player.damage;
  return d < 15 ? "CLEAN" : d < 40 ? "SCRAPED" : d < 70 ? "SMOKING" : "CRITICAL";
}
