// Night staging: neon city, LAP 2+, mid-drift on a real corner with
// 3+ rivals ahead at readable distances (not one giant car filling the
// road), smoke + headlights live.
import { autopilotInput } from "../sim/autopilot.js";
import { stepRace } from "../sim/race-sim.js";
import { segmentAt } from "../tracks/build-segments.js";
import { snapshotRace, restoreRace } from "./snapshot.js";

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

export function stageNightRace(race) {
  const dt = 1 / 30;
  let best = null, bestScore = -1e9, fallback = null, fallbackScore = -1e9;
  for (let i = 0; i < 30 * 210 && !race.finished; i++) {
    stepRace(race, autopilotInput(race), dt);
    const p = race.player;
    if (p.lap < 2 || race.countdown > 0) continue;
    const ahead = visibleRivals(race);
    const curve = Math.abs(segmentAt(race.segments, p.dist + 110).curve);
    let score = Math.min(48, ahead * 16) + Math.min(22, Math.max(0, p.speed * 3.6 - 180) * 0.22);
    if (ahead < 3) score -= 70;
    score += laneSpread(race) * 34;
    if (nearestRivalAhead(race) < 12) score -= 46; // hidden behind hero car
    if (p.drifting) score += 34;
    if (curve > 2.2) score += 16; // visibly curving road, chevrons out
    if (race.position >= 3 && race.position <= 7) score += 30; else score -= 40;
    if (p.chainMult >= 2) score += 10;
    if (Math.abs(p.x) > 0.85) score -= 34;
    if (score > fallbackScore) { fallbackScore = score; fallback = snapshotRace(race); }
    const qualified = ahead >= 3 && p.speed * 3.6 > 188 && nearestRivalAhead(race) >= 19
      && race.position >= 3 && race.position <= 7 && Math.abs(p.x) < 0.88;
    if (qualified && score > bestScore) { bestScore = score; best = snapshotRace(race); }
  }
  if (!best) best = fallback;
  if (best) restoreRace(race, best);
  const steer = race.player.x > 0.15 ? -0.6 : race.player.x < -0.15 ? 0.6 : (race.player.steer >= 0 ? 0.6 : -0.6);
  for (let i = 0; i < 9; i++) {
    stepRace(race, { steer, throttle: true, brake: false, drift: true, nitro: false }, dt);
  }
  race.toast = { text: "NEON DRIFT — smoke charges nitro", t: 99 };
  return race;
}
