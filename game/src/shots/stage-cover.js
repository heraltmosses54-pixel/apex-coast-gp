// Cover staging: search a real autopilot race for a late-race hero moment —
// LAP 2/3, P3-P5/12, 3+ rivals ahead, and the finish gantry CLOSE enough
// to read large in frame (the old search targeted ~215m, where the gantry
// shrank to a thumbnail speck). Nitro + drift + chain live.
import { autopilotInput } from "../sim/autopilot.js";
import { stepRace } from "../sim/race-sim.js";
import { segmentAt } from "../tracks/build-segments.js";
import { snapshotRace, restoreRace, distanceToFinishLine } from "./snapshot.js";
import { emitDriftSmoke } from "../fx/smoke.js";
import { updateParticles } from "../fx/particles.js";
import { pickupAhead } from "../sim/pickups.js";

// Rivals far enough ahead to read as separate cars, near enough to be big.
function visibleRivals(race) {
  return race.rivals.filter(r => {
    const rel = r.dist - race.player.dist;
    return rel >= 10 && rel <= 190;
  }).length;
}
// Lane spread of the nearest rivals: staggered cars count at thumbnail
// size, a single-file stack hides behind the first car.
function laneSpread(race) {
  const lanes = race.rivals
    .map(r => [r.dist - race.player.dist, r.x])
    .filter(([rel]) => rel >= 8 && rel <= 190)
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
function centreBlock(race) {
  return race.rivals.some(r => {
    const rel = r.dist - race.player.dist;
    return rel >= 14 && rel <= 95 && Math.abs(r.x) < 0.24;
  });
}
function curveAhead(race) {
  return Math.max(...[40, 110, 190, 300].map(d =>
    Math.abs(segmentAt(race.segments, race.player.dist + d).curve)));
}

export function coverScore(race) {
  const p = race.player, kmh = p.speed * 3.6;
  const gantryDist = distanceToFinishLine(race);
  const ahead = visibleRivals(race);
  let score = 0;
  if (p.lap === 2) score += 40; else if (p.lap === 3) score += 30;
  if (race.position >= 3 && race.position <= 5) score += 72;
  else if (race.position === 2 || race.position === 6) score += 20;
  else score -= 60;
  if (kmh > 240) score += Math.min(26, (kmh - 240) * 0.6); else score -= 40;
  if (p.nitro >= 55 && p.nitro <= 95) score += 30; else if (p.nitro < 45) score -= 26;
  // Gantry target ~92m before the final drift steps close ~25m of it,
  // leaving the checkered beam large while the road still has depth.
  if (gantryDist > 58 && gantryDist < 128) score += Math.max(0, 64 - Math.abs(gantryDist - 92) * 1.1);
  else score -= 80;
  score += Math.min(48, ahead * 16); if (ahead < 3) score -= 70;
  score += laneSpread(race) * 46;
  if (centreBlock(race)) score -= 34; // rival stack hides the gantry banner
  if (nearestRivalAhead(race) < 15) score -= 50; // hidden behind hero car
  // A recognisable bend and an offset hero make the road read as a corner,
  // not a straight drag strip, even with the finish gantry in frame.
  score += curveAhead(race) * 5;
  if (Math.abs(p.x) >= 0.3 && Math.abs(p.x) <= 0.86) score += 20;
  if (p.damage > 4 && p.damage < 42) score += 8; if (p.damage > 55) score -= 34;
  if (p.chainMult >= 3) score += 18; if (p.unbanked > 1600) score += 12;
  const pickup = pickupAhead(race, 190);
  if (pickup && pickup.rel >= 32 && pickup.rel <= 175) score += 12;
  if (Math.abs(p.x) > 0.92) score -= 34;
  return score;
}

export function stageCoverRace(race) {
  const dt = 1 / 30;
  let best = null, bestScore = -1e9, fallback = null, fallbackScore = -1e9;
  for (let i = 0; i < 30 * 210 && !race.finished; i++) {
    stepRace(race, autopilotInput(race), dt);
    if (race.player.lap < 2 || race.countdown > 0) continue;
    const s = coverScore(race);
    if (s > fallbackScore) { fallbackScore = s; fallback = snapshotRace(race); }
    const gantryDist = distanceToFinishLine(race);
    const qualified = gantryDist > 68 && gantryDist < 118 && race.player.nitro >= 52
      && race.player.speed * 3.6 > 242 && visibleRivals(race) >= 3
      && nearestRivalAhead(race) >= 15 && laneSpread(race) >= 0.32
      && curveAhead(race) >= 0.8
      && race.position >= 3 && race.position <= 5
      && Math.abs(race.player.x) < 0.92;
    if (qualified && s > bestScore) { bestScore = s; best = snapshotRace(race); }
  }
  if (!best) best = fallback;
  if (best) restoreRace(race, best);
  // Final half-second: drift + nitro together so flame, smoke and popup
  // read, steering back toward the road centre so the hero stays framed.
  const p = race.player;
  const curve = segmentAt(race.segments, p.dist + 160).curve;
  const steer = Math.abs(p.x) > 0.78 ? -Math.sign(p.x) * 0.72 :
    (curve >= 0 ? 0.72 : -0.72);
  p.nitroHold = 0;
  for (let i = 0; i < 11; i++) {
    stepRace(race, { steer, throttle: true, brake: false, drift: true, nitro: true }, dt);
  }
  for (let i = 0; i < 20; i++) {
    emitDriftSmoke(race, 640 + p.x * 128, 648, 344 + race.fovKick * 24);
    updateParticles(race, 0.035);
  }
  race.toast = { text: "DRIFT → NITRO → BOOST PAST " + (race.carAhead || "VOSS"), t: 99 };
  return race;
}
