// Cover staging: search a real autopilot race for a late-race hero moment —
// LAP 2/3, P3-P5/12, rivals ahead, finish gantry in view, nitro + drift live.
import { autopilotInput } from "../sim/autopilot.js";
import { stepRace } from "../sim/race-sim.js";
import { segmentAt } from "../tracks/build-segments.js";
import { snapshotRace, restoreRace, rivalsAheadWithin, distanceToFinishLine } from "./snapshot.js";

export function coverScore(race) {
  const p = race.player, kmh = p.speed * 3.6;
  const gantryDist = distanceToFinishLine(race);
  const ahead = rivalsAheadWithin(race, 520);
  let score = 0;
  if (p.lap === 2) score += 40; else if (p.lap === 3) score += 18;
  if (race.position >= 3 && race.position <= 5) score += 72;
  else if (race.position === 2 || race.position === 6) score += 26;
  else score -= 46;
  if (kmh > 235) score += Math.min(24, (kmh - 235) * 0.5);
  if (p.nitro >= 68 && p.nitro <= 92) score += 34; else if (p.nitro < 55) score -= 26;
  if (gantryDist > 170 && gantryDist < 720) score += Math.max(0, 44 - Math.abs(gantryDist - 215) * 0.08);
  else score -= 58;
  score += Math.min(30, ahead * 10); if (ahead === 0) score -= 30;
  if (Math.abs(segmentAt(race.segments, p.dist + 300).curve) > 1.2) score += 8;
  if (p.damage > 4 && p.damage < 42) score += 8; if (p.damage > 55) score -= 34;
  if (p.chainMult >= 3) score += 14; if (p.unbanked > 1600) score += 12;
  if (Math.abs(p.x) > 1.0) score -= 30;
  return score;
}

export function stageCoverRace(race) {
  const dt = 1 / 30;
  let best = null, bestScore = -1, fallback = null, fallbackScore = -1;
  for (let i = 0; i < 30 * 210 && !race.finished; i++) {
    stepRace(race, autopilotInput(race), dt);
    if (race.player.lap < 2 || race.countdown > 0) continue;
    const s = coverScore(race);
    if (s > fallbackScore) { fallbackScore = s; fallback = snapshotRace(race); }
    const gantryDist = distanceToFinishLine(race);
    const qualified = gantryDist > 135 && gantryDist < 310 && race.player.nitro >= 52
      && race.position >= 2 && race.position <= 6 && Math.abs(race.player.x) < 1.05;
    if (qualified && s > bestScore) { bestScore = s; best = snapshotRace(race); }
    if (bestScore > 205) break;
  }
  if (!best) best = fallback;
  if (best) restoreRace(race, best);
  // Final half-second: drift + nitro together so flame, smoke and popup read.
  const curve = segmentAt(race.segments, race.player.dist + 200).curve;
  const steer = curve >= 0 ? 0.55 : -0.55;
  race.player.nitroHold = 0;
  for (let i = 0; i < 9; i++) {
    stepRace(race, { steer, throttle: true, brake: false, drift: true, nitro: true }, dt);
  }
  race.toast = { text: "DRIFT → NITRO → BOOST PAST " + (race.carAhead || "VOSS"), t: 99 };
  return race;
}
