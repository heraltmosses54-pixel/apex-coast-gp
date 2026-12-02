// Chain-coloured sparks while drifting, scraping or near-missing.
import { spawnParticle } from "./particles.js";
import { CHAIN_COLORS } from "../core/colors.js";
export function emitChainSparks(race, carX, carY, carW) {
  const color = CHAIN_COLORS[Math.min(4, race.player.chainMult - 1)];
  for (let i = 0; i < 2; i++) {
    const s = i === 0 ? -1 : 1;
    spawnParticle(race, "spark", carX + s * carW * 0.46, carY - 6,
      s * (60 + race.rng() * 90), -(30 + race.rng() * 70), 0.45, 3.2, color);
  }
}
