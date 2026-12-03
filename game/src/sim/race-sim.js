// Race construction and the master simulation step tying every system.
import { makeRng } from "../core/rng.js";
import { buildSegments } from "../tracks/build-segments.js";
import { trackLengthMeters } from "../tracks/track-data.js";
import { buildMinimapOutline } from "../tracks/minimap-outline.js";
import { weatherFor } from "../tracks/weather.js";
import { RIVALS } from "../rivals/rival-data.js";
import { updateRival } from "../rivals/rival-ai.js";
import { classifyField } from "../rivals/positions.js";
import { slipstreamState } from "../rivals/slipstream.js";
import { checkNearMiss } from "../rivals/near-miss.js";
import { traitModifiers } from "../cars/traits.js";
import { createGhost, recordGhostSample } from "../modes/ghost.js";
import { updatePlayerPhysics } from "./player-physics.js";
import { updateDrift } from "./drift.js";
import { updateNitro, refillNitro } from "./nitro.js";
import { updateChain, buildChain } from "./chain.js";
import { checkCollisions } from "./collisions.js";
import { updateSectors } from "./sectors.js";
import { updateLapTiming } from "./lap-timing.js";
import { createPickups, updatePickups } from "./pickups.js";
import { createCornerState, updateCornerReward } from "./corner-reward.js";

export function createRace(opts) {
  const rng = makeRng(opts.seed || 12345);
  const segments = buildSegments(opts.track, rng);
  const trackLength = trackLengthMeters(opts.track);
  const gridDist = -140;
  const rivals = opts.mode.id === "timetrial" ? [] : RIVALS.map((r, i) => ({
    ...r, dist: gridDist + (11 - i) * 13, x: (i % 2 === 0 ? -0.42 : 0.42), speed: 0,
    phase: rng() * 6.28, braking: false, lean: 0, lap: 1, lapStart: 0, bestLap: 1e9,
    finished: false, finishTime: 0, lastNearMiss: -9,
  }));
  const race = {
    track: opts.track, mode: opts.mode, car: opts.car, tuning: opts.tuning,
    playerColor: opts.playerColor, segments, trackLength,
    outline: buildMinimapOutline(segments), weather: weatherFor(opts.track),
    traits: traitModifiers(opts.car), laps: opts.mode.laps, time: 0, countdown: 3.2,
    rivals, rivalTopSpeed: (opts.car.topSpeed / 3.6) * 0.93,
    player: { dist: gridDist, x: 0.42, speed: 0, steer: 0, driftAngle: 0, drifting: false,
      nitro: 55, nitroHold: 0, boosting: false, venting: false, damage: 0,
      chain: 0, chainMult: 1, chainTimer: 0, unbanked: 0, banked: 0, driftScore: 0,
      driftPopup: null, lap: 1, lapStart: 0, bestLap: 1e9, lastLap: 0, currentLapTime: 0,
      sector: 0, offroad: false, gear: 1, rpm: 0.2, gripFactor: 1 },
    position: rivals.length + 1, gapAhead: 0, carAhead: null, field: [],
    particles: [], toast: null, shake: 0, crashFlash: 0, fovKick: 0,
    lastCrash: -9, lastScrape: -9, emitSmoke: false, slipstream: false,
    finished: false, finishTime: 0, purpleLap: false, ghost: createGhost(),
    pickups: createPickups(trackLength), pickupsCollected: 0,
    corner: createCornerState(),
    sfxQueue: [], rng, seed: opts.seed || 12345,
  };
  race.field = classifyField(race);
  return race;
}

export function stepRace(race, input, dt) {
  if (race.finished && race.time > race.finishTime + 0.01) return;
  race.time += dt;
  if (race.countdown > 0) race.countdown -= dt;
  race.emitSmoke = false;
  updateNitro(race, input, dt);
  updateDrift(race, input, dt);
  updatePlayerPhysics(race, input, dt);
  for (const r of race.rivals) updateRival(race, r, dt);
  const slip = slipstreamState(race);
  race.slipstream = slip.active;
  if (slip.active) { buildChain(race, dt * 5, "SLIPSTREAM"); refillNitro(race, dt * 2.2); race.player.speed += dt * 1.6; }
  const nm = checkNearMiss(race);
  if (nm) { buildChain(race, 9, "NEAR MISS"); refillNitro(race, 5); race.player.unbanked += 350 * race.player.chainMult; race.toast = { text: "NEAR MISS " + nm.name + " +350", t: 1.6 }; race.sfxQueue.push("nearmiss"); }
  checkCollisions(race, dt);
  updatePickups(race);
  updateCornerReward(race, input);
  updateChain(race, dt);
  updateSectors(race);
  updateLapTiming(race);
  if (race.mode.id === "timetrial") recordGhostSample(race.ghost, race);
  race.field = classifyField(race);
  if (race.toast) { race.toast.t -= dt; if (race.toast.t <= 0) race.toast = null; }
  race.shake = Math.max(0, race.shake - dt * 2.4);
  race.crashFlash = Math.max(0, race.crashFlash - dt);
}
