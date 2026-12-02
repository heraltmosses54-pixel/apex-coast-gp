// One-shot synth effects queued by the simulation.
export function playQueuedSfx(audio, race) {
  for (const name of race.sfxQueue) {
    if (name === "crash") audio.blip(70, 0.3, "sawtooth", 0.12);
    else if (name === "scrape") audio.blip(320, 0.12, "square", 0.04);
    else if (name === "nearmiss") audio.blip(880, 0.14, "sine", 0.07);
    else if (name === "bank") { audio.blip(660, 0.1, "sine", 0.06); audio.blip(990, 0.14, "sine", 0.05); }
    else if (name === "lap") audio.blip(523, 0.18, "triangle", 0.08);
  }
  race.sfxQueue.length = 0;
}
export function driftSfx(audio, race) {
  if (race.player.drifting && Math.random() < 0.3) audio.blip(1400 + Math.random() * 500, 0.05, "sawtooth", 0.012);
  if (race.player.boosting && Math.random() < 0.4) audio.blip(220, 0.08, "sawtooth", 0.03);
}
