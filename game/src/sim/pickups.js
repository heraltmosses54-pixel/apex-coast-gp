// Off-line pickups: 12 per lap, alternating nitro canisters and repair
// kits. Taking one bends the racing line, then feeds the same
// chain/nitro/damage decision as drifting and near misses.
import { refillNitro } from "./nitro.js";
import { addDamage } from "./damage.js";
import { buildChain } from "./chain.js";

export const PICKUPS_PER_LAP = 12;

export function createPickups(trackLength) {
  const lanes = [-0.68, 0.68, -0.52, 0.52];
  return Array.from({ length: PICKUPS_PER_LAP }, (_, i) => ({
    id: i,
    dist: ((i + 0.5) / PICKUPS_PER_LAP) * trackLength,
    lane: lanes[i % lanes.length],
    kind: i % 2 === 0 ? "nitro" : "repair",
    collectedLap: -1,
  }));
}

export function pickupAhead(race, maxMeters = 190) {
  const lapDist = ((race.player.dist % race.trackLength) + race.trackLength) % race.trackLength;
  let best = null;
  for (const pickup of race.pickups || []) {
    if (pickup.collectedLap === race.player.lap) continue;
    let rel = pickup.dist - lapDist;
    if (rel < -race.trackLength / 2) rel += race.trackLength;
    if (rel >= 0 && rel <= maxMeters && (!best || rel < best.rel)) best = { ...pickup, rel };
  }
  return best;
}

export function updatePickups(race) {
  const p = race.player;
  if (race.countdown > 0 || race.finished) return;
  const lapDist = ((p.dist % race.trackLength) + race.trackLength) % race.trackLength;
  for (const pickup of race.pickups) {
    if (pickup.collectedLap === p.lap) continue;
    let delta = Math.abs(lapDist - pickup.dist);
    delta = Math.min(delta, race.trackLength - delta);
    if (delta > 10 || Math.abs(p.x - pickup.lane) > 0.36) continue;
    pickup.collectedLap = p.lap;
    race.pickupsCollected = (race.pickupsCollected || 0) + 1;
    buildChain(race, 5, pickup.kind === "nitro" ? "NITRO PICKUP" : "REPAIR PICKUP");
    p.unbanked += 150 * p.chainMult;
    if (pickup.kind === "nitro") {
      refillNitro(race, 14);
      race.toast = { text: "NITRO CANISTER +14 · OFF-LINE BONUS", t: 1.8 };
    } else {
      addDamage(race, -8);
      race.toast = { text: "REPAIR KIT −8 DAMAGE · OFF-LINE BONUS", t: 1.8 };
    }
    race.sfxQueue.push("pickup");
  }
}
