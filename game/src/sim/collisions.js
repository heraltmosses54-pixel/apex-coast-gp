// Contact with rivals and walls: speed loss, damage, chain loss, shake.
import { addDamage } from "./damage.js";
import { crashLoseChain } from "./chain.js";
export function checkCollisions(race, dt) {
  const p = race.player;
  if (race.time - race.lastCrash < 1.5) return;
  for (const r of race.rivals) {
    const dz = r.dist - p.dist, dx = Math.abs(r.x - p.x);
    if (Math.abs(dz) < 4.6 && dx < 0.34 && p.speed > 12) {
      const hit = Math.abs(p.speed - r.speed) + 8;
      p.speed = Math.min(p.speed, r.speed * 0.88);
      p.x += (p.x < r.x ? -1 : 1) * 0.3;
      r.x += (r.x < p.x ? -1 : 1) * 0.12;
      addDamage(race, hit * 0.07);
      const lost = crashLoseChain(race);
      race.shake = 1; race.lastCrash = race.time; race.crashFlash = 0.35;
      race.toast = { text: "CONTACT " + r.name + " — chain lost " + lost.toLocaleString("en-US"), t: 2 };
      race.sfxQueue.push("crash");
      return;
    }
  }
  if (Math.abs(p.x) > 1.55 && p.speed > 30) {
    addDamage(race, dt * 1.5);
    p.speed -= dt * 16;
    if (race.time - race.lastScrape > 1.2) { race.lastScrape = race.time; race.shake = Math.max(race.shake, 0.45); race.sfxQueue.push("scrape"); }
  }
}
