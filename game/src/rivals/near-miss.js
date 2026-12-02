// Near-miss detection: passing close at speed feeds the chain.
export function checkNearMiss(race) {
  const p = race.player; let best = null;
  for (const r of race.rivals) {
    const dz = r.dist - p.dist, dx = Math.abs(r.x - p.x);
    if (Math.abs(dz) < 5 && dx > 0.34 && dx < 0.62 && p.speed > 40 && race.time - (r.lastNearMiss || -9) > 6) {
      r.lastNearMiss = race.time; best = r;
    }
  }
  return best;
}
