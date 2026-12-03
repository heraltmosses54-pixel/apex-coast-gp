// Night staging: neon city, LAP 2+, mid-drift on a real corner with
// 3+ rivals ahead at readable distances (not one giant car filling the
// road), smoke + headlights live.
import { autopilotInput } from "../sim/autopilot.js";
import { stepRace } from "../sim/race-sim.js";
import { segmentAt } from "../tracks/build-segments.js";
import { snapshotRace, restoreRace } from "./snapshot.js";
import { emitDriftSmoke } from "../fx/smoke.js";
import { updateParticles } from "../fx/particles.js";
import { pickupAhead } from "../sim/pickups.js";

function visibleRivals(race) {
  return race.rivals.filter(r => {
    const rel = r.dist - race.player.dist;
    return rel >= 11 && rel <= 230;
  }).length;
}
// Staggered lanes count at thumbnail size; single file hides cars.
function laneSpread(race) {
  const lanes = race.rivals
    .map(r => [r.dist - race.player.dist, r.x])
    .filter(([rel]) => rel >= 8 && rel <= 230)
    .sort((a, b) => a[0] - b[0]).slice(0, 4).map(([, x]) => x);
  return lanes.length > 1 ? Math.max(...lanes) - Math.min(...lanes) : 0;
}
function nearestRivalAhead(race) {
  let nearest = 1e9;
  for (const r of race.rivals) {
    const rel = r.dist - race.player.dist;
    if (rel > 0 && rel < nearest) nearest = rel;
  }
  return nearest;
}
function curveAhead(race) {
  return Math.max(...[50, 110, 180, 260].map(d =>
    Math.abs(segmentAt(race.segments, race.player.dist + d).curve)));
}

export function stageNightRace(race) {
  const dt = 1 / 30;
  let best = null, bestScore = -1e9, fallback = null, fallbackScore = -1e9;
  for (let i = 0; i < 30 * 210 && !race.finished; i++) {
    stepRace(race, autopilotInput(race), dt);
    const p = race.player;
    if (p.lap < 2 || race.countdown > 0) continue;
    const ahead = visibleRivals(race);
    const curve = curveAhead(race);
    let score = Math.min(48, ahead * 16) + Math.min(22, Math.max(0, p.speed * 3.6 - 180) * 0.22);
    if (ahead < 3) score -= 70;
    score += laneSpread(race) * 48;
    if (nearestRivalAhead(race) < 16) score -= 46; // hidden behind hero car
    if (p.drifting) score += 42;
    score += curve * 11; // visibly curving road, chevrons out
    if (Math.abs(p.x) >= 0.28 && Math.abs(p.x) <= 0.84) score += 30;
    if (race.position >= 3 && race.position <= 7) score += 30; else score -= 40;
    if (p.chainMult >= 2) score += 10;
    const pickup = pickupAhead(race, 210);
    if (pickup && pickup.rel >= 55 && pickup.rel <= 165 &&
        Math.abs(pickup.lane - p.x) >= 0.5) score += 42;
    if (Math.abs(p.x) > 0.88) score -= 34;
    if (score > fallbackScore) { fallbackScore = score; fallback = snapshotRace(race); }
    const qualified = ahead >= 3 && p.speed * 3.6 > 205 && nearestRivalAhead(race) >= 23
      && laneSpread(race) >= 0.55 && curve >= 2.7
      && race.position >= 3 && race.position <= 7
      && Math.abs(p.x) >= 0.24 && Math.abs(p.x) < 0.88;
    if (qualified && score > bestScore) { bestScore = score; best = snapshotRace(race); }
  }
  if (!best) best = fallback;
  if (best) restoreRace(race, best);
  const curve = segmentAt(race.segments, race.player.dist + 130).curve;
  const steer = Math.abs(race.player.x) > 0.8 ? -Math.sign(race.player.x) * 0.76 :
    (curve >= 0 ? 0.76 : -0.76);
  for (let i = 0; i < 13; i++) {
    stepRace(race, { steer, throttle: true, brake: false, drift: true, nitro: false }, dt);
  }
  for (let i = 0; i < 22; i++) {
    emitDriftSmoke(race, 640 + race.player.x * 128, 648, 344 + race.fovKick * 24);
    updateParticles(race, 0.035);
  }
  race.toast = { text: "NEON DRIFT — smoke charges nitro", t: 99 };
  return race;
}
