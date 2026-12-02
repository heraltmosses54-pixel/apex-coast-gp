// Chain x1-x5: drift / near-miss / slipstream build it, crashes lose unbanked.
import { clamp } from "../core/math.js";
export function buildChain(race, amount, label) {
  const p = race.player;
  p.chain = clamp(p.chain + amount * race.traits.chainRate, 0, 100);
  p.chainTimer = 4;
  const mult = 1 + Math.floor(p.chain / 25);
  if (mult > p.chainMult) { p.chainMult = mult; race.toast = { text: "CHAIN x" + mult + " — " + label, t: 1.6 }; }
}
export function updateChain(race, dt) {
  const p = race.player;
  p.chainTimer -= dt;
  if (p.chainTimer <= 0 && p.chain > 0) { p.chain = Math.max(0, p.chain - dt * 9); p.chainMult = 1 + Math.floor(p.chain / 25); }
}
export function crashLoseChain(race) {
  const p = race.player;
  const lost = Math.round(p.unbanked * (1 - race.traits.chainKeep));
  p.unbanked -= lost; p.chain *= race.traits.chainKeep; p.chainMult = 1 + Math.floor(p.chain / 25);
  return lost;
}
export function bankChain(race) {
  const p = race.player;
  const banked = Math.round(p.unbanked);
  p.banked += banked; p.driftScore += banked; p.unbanked = 0;
  return banked;
}
