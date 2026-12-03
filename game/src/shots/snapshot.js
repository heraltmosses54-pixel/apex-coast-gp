// Snapshot/restore of live race state for staging search.
export function snapshotRace(race) {
  return { time: race.time, countdown: race.countdown, position: race.position,
    gapAhead: race.gapAhead, carAhead: race.carAhead, fovKick: race.fovKick,
    player: { ...race.player, driftPopup: race.player.driftPopup ? { ...race.player.driftPopup } : null },
    rivals: race.rivals.map(r => ({ ...r })),
    pickups: (race.pickups || []).map(p => ({ ...p })),
    pickupsCollected: race.pickupsCollected || 0,
    corner: race.corner ? { ...race.corner } : null,
    toast: race.toast ? { ...race.toast } : null };
}
export function restoreRace(race, snap) {
  race.time = snap.time; race.countdown = snap.countdown; race.position = snap.position;
  race.gapAhead = snap.gapAhead; race.carAhead = snap.carAhead; race.fovKick = snap.fovKick;
  race.player = { ...snap.player };
  race.rivals = snap.rivals.map(r => ({ ...r }));
  race.pickups = (snap.pickups || []).map(p => ({ ...p }));
  race.pickupsCollected = snap.pickupsCollected || 0;
  race.corner = snap.corner ? { ...snap.corner } : null;
  race.toast = snap.toast ? { ...snap.toast } : null;
  race.particles = []; race.finished = false; race.shake = 0; race.crashFlash = 0;
}
export function rivalsAheadWithin(race, meters) {
  return race.rivals.filter(r => r.dist > race.player.dist && r.dist - race.player.dist < meters).length;
}
export function distanceToFinishLine(race) {
  const lapDist = ((race.player.dist % race.trackLength) + race.trackLength) % race.trackLength;
  return race.trackLength - lapDist;
}
