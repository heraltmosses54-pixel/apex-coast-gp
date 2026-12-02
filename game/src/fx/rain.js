// Rain streaks + road spray for the mountain pass.
import { spawnParticle } from "./particles.js";
export function drawRain(p, race, time) {
  if (!race.weather.rain) return;
  for (let i = 0; i < 150; i++) {
    const x = (i * 173.3 + time * 260) % 1340 - 30;
    const y = (i * 97.7 + time * 880) % 760 - 20;
    p.line(x, y, x - 7, y + 24, 1.6, 0xcfe6f5, 0.5);
  }
}
export function emitRainSpray(race, carX, carY, carW) {
  if (!race.weather.rain || race.player.speed < 25) return;
  spawnParticle(race, "smoke", carX + (race.rng() - 0.5) * carW * 0.7, carY - 4,
    (race.rng() - 0.5) * 60, 44, 0.5, 9, 0xcfe6f5);
}
