// Lap counting, lap times, best lap, finish detection.
import { bankGhostLap } from "../modes/ghost.js";
export function updateLapTiming(race) {
  const p = race.player;
  const lap = Math.max(1, Math.floor(p.dist / race.trackLength) + 1);
  if (lap > p.lap && race.time > 2) {
    const lapTime = race.time - p.lapStart;
    p.lastLap = lapTime;
    const isBest = lapTime < p.bestLap;
    if (isBest) { p.bestLap = lapTime; race.purpleLap = true; }
    bankGhostLap(race.ghost, isBest);
    p.lapStart = race.time;
    race.toast = { text: lap > race.laps ? "FINISH!" : "LAP " + lap + " — " + lapTime.toFixed(3) + "s", t: 2.2 };
    race.sfxQueue.push("lap");
  }
  p.lap = Math.min(lap, race.laps);
  p.currentLapTime = race.time - p.lapStart;
  if (lap > race.laps && !race.finished) { race.finished = true; race.finishTime = race.time; }
  for (const r of race.rivals) {
    const rl = Math.max(1, Math.floor(r.dist / race.trackLength) + 1);
    if (rl > r.lap && rl <= race.laps) { const lt = race.time - r.lapStart; if (lt > 20 && lt < r.bestLap) r.bestLap = lt; r.lapStart = race.time; }
    r.lap = Math.min(rl, race.laps);
    if (!r.finished && r.dist >= race.laps * race.trackLength) { r.finished = true; r.finishTime = race.time; }
  }
}
