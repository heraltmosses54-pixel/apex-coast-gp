// Clean-apex reward: brake early, stay on road through a sharp corner,
// and the exit pays nitro + chain. Running wide or crashing voids it.
import { segmentAt } from "../tracks/build-segments.js";
import { refillNitro } from "./nitro.js";
import { buildChain } from "./chain.js";

export function createCornerState() {
  return { active: false, clean: true, braked: false, peakCurve: 0 };
}

export function updateCornerReward(race, input) {
  const p = race.player;
  if (!race.corner) race.corner = createCornerState();
  const corner = race.corner;
  const curve = Math.abs(segmentAt(race.segments, p.dist).curve);
  if (race.countdown > 0 || race.finished) return;
  if (!corner.active && curve >= 3.4 && p.speed > 24) {
    corner.active = true;
    corner.clean = !p.offroad && race.time - race.lastCrash > 1;
    corner.braked = !!input.brake || p.speed < 58;
    corner.peakCurve = curve;
    return;
  }
  if (!corner.active) return;
  corner.peakCurve = Math.max(corner.peakCurve, curve);
  if (input.brake) corner.braked = true;
  if (p.offroad || race.time - race.lastCrash < 0.35) corner.clean = false;
  if (curve >= 1.25) return;
  if (corner.clean && corner.braked && p.speed > 24) {
    buildChain(race, 6, "CLEAN APEX");
    refillNitro(race, 5);
    p.unbanked += 200 * p.chainMult;
    race.toast = { text: "CLEAN APEX +200 · NITRO +5", t: 1.8 };
    race.sfxQueue.push("apex");
  }
  race.corner = createCornerState();
}
