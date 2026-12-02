// Night staging: neon city mid-drift with smoke, headlights and rivals ahead.
import { autopilotInput } from "../sim/autopilot.js";
import { stepRace } from "../sim/race-sim.js";
import { snapshotRace, restoreRace, rivalsAheadWithin } from "./snapshot.js";
export function stageNightRace(race) {
  const dt = 1 / 30;
  let best = null, bestScore = -1;
  for (let i = 0; i < 30 * 150 && !race.finished; i++) {
    stepRace(race, autopilotInput(race), dt);
    if (race.time < 44) continue;
    const p = race.player;
    let score = rivalsAheadWithin(race, 480) * 9 + Math.min(20, p.speed * 0.28);
    if (p.drifting) score += 30;
    if (p.lap >= 2) score += 14;
    if (race.position >= 3 && race.position <= 7) score += 26; else if (race.position > 9) score -= 24;
    if (Math.abs(p.x) > 0.85) score -= 30;
    if (score > bestScore) { bestScore = score; best = snapshotRace(race); }
    if (bestScore > 86) break;
  }
  if (best) restoreRace(race, best);
  const steer = race.player.x > 0.15 ? -0.6 : race.player.x < -0.15 ? 0.6 : (race.player.steer >= 0 ? 0.6 : -0.6);
  for (let i = 0; i < 14; i++) {
    stepRace(race, { steer, throttle: true, brake: false, drift: true, nitro: false }, dt);
  }
  race.toast = { text: "NEON DRIFT — smoke charges nitro", t: 99 };
  return race;
}
