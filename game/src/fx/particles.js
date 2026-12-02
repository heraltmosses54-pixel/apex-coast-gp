// Particle pool for smoke, sparks, spray and vent steam.
export function spawnParticle(race, kind, x, y, vx, vy, life, size, color) {
  if (race.particles.length > 420) race.particles.shift();
  race.particles.push({ kind, x, y, vx, vy, life, maxLife: life, size, color });
}
export function updateParticles(race, dt) {
  for (const pt of race.particles) {
    pt.life -= dt; pt.x += pt.vx * dt; pt.y += pt.vy * dt;
    if (pt.kind === "smoke") { pt.vy -= 26 * dt; pt.size += 34 * dt; }
    if (pt.kind === "spark") pt.vy += 320 * dt;
  }
  race.particles = race.particles.filter(pt => pt.life > 0);
}
export function drawParticles(p, race) {
  for (const pt of race.particles) {
    const a = Math.max(0, pt.life / pt.maxLife);
    if (pt.kind === "smoke") p.circle(pt.x, pt.y, pt.size, 0xe8eef7, a * 0.52);
    else if (pt.kind === "steam") p.circle(pt.x, pt.y, pt.size, 0x9fd8ef, a * 0.4);
    else p.circle(pt.x, pt.y, pt.size, pt.color, a);
  }
}
