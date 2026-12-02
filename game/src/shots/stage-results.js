// Results staging: run the whole GP on autopilot to a real finish.
import { autopilotInput } from "../sim/autopilot.js";
import { stepRace } from "../sim/race-sim.js";
export function stageResultsRace(race) {
  const dt = 1 / 30;
  let top = 0;
  for (let i = 0; i < 30 * 420 && !race.finished; i++) {
    stepRace(race, autopilotInput(race), dt);
    top = Math.max(top, race.player.speed * 3.6);
  }
  race.topSpeedKmh = top;
  return race;
}
