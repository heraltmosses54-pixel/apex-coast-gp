// Tyre smoke while drifting + hood smoke when damage is high.
import { spawnParticle } from "./particles.js";
export function emitDriftSmoke(race, carX, carY, carW) {
  for (const s of [-1, 1]) {
    spawnParticle(race, "smoke", carX + s * carW * 0.42, carY - 8,
      -race.player.driftAngle * 130 + (race.rng() - 0.5) * 40, 30 + race.rng() * 30, 0.95, 17 + race.rng() * 13, 0xd8dee9);
  }
}
export function emitHoodSmoke(race, carX, carY, carW) {
  if (race.player.damage < 40) return;
  spawnParticle(race, "smoke", carX + carW * 0.14, carY - carW * 0.34,
    (race.rng() - 0.5) * 24, -52, 1.1, 10 + race.player.damage * 0.14, 0x3a3f4a);
}
export function emitVentSteam(race, carX, carY, carW) {
  spawnParticle(race, "steam", carX - carW * 0.3, carY - carW * 0.2, -70, -40, 0.6, 9, 0x9fd8ef);
  spawnParticle(race, "steam", carX + carW * 0.3, carY - carW * 0.2, 70, -40, 0.6, 9, 0x9fd8ef);
}
