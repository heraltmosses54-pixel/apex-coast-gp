// Engine pitch follows RPM and boost state each frame.
export function updateEngineSound(audio, race, racing) {
  if (!race) { audio.setEngine(0, false, false); return; }
  audio.setEngine(race.player.rpm, race.player.boosting, racing && race.countdown <= 0);
}
