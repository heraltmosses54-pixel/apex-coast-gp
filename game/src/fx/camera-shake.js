// Camera shake offset from impacts and off-road rumble.
export function shakeOffset(race, time) {
  const s = race.shake * 9 + (race.player.offroad && race.player.speed > 30 ? 2.2 : 0);
  return [Math.sin(time * 71) * s, Math.cos(time * 83) * s * 0.7];
}
