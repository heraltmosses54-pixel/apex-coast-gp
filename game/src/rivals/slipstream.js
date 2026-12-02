// Slipstream: sitting behind a rival builds chain and a small tow.
export function slipstreamState(race) {
  const p = race.player;
  for (const r of race.rivals) {
    const dz = r.dist - p.dist;
    if (dz > 6 && dz < 42 && Math.abs(r.x - p.x) < 0.42 && p.speed > 34) return { active: true, rival: r, dz };
  }
  return { active: false };
}
