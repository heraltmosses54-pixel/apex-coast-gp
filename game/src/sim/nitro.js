// Nitro dual-spend: tap = boost, hold long = vent to repair damage.
import { clamp } from "../core/math.js";
import { nitroCap, addDamage } from "./damage.js";
export function refillNitro(race, amount) {
  const p = race.player;
  p.nitro = clamp(p.nitro + amount * race.traits.nitroRefill, 0, nitroCap(race));
}
export function updateNitro(race, input, dt) {
  const p = race.player;
  p.boosting = false; p.venting = false;
  if (!input.nitro || p.nitro <= 0.5 || race.countdown > 0) { p.nitroHold = 0; return; }
  p.nitroHold += dt;
  if (p.nitroHold > 1.1 && p.damage > 2) {
    // Held long: vent nitro into repairs instead of boosting.
    p.venting = true;
    const spend = Math.min(p.nitro, dt * 16);
    p.nitro -= spend;
    addDamage(race, -spend * 0.55 * race.traits.ventRate);
    if (Math.random() < 0) race.toast = null;
  } else {
    p.boosting = true;
    p.nitro = Math.max(0, p.nitro - dt * 21);
  }
}
