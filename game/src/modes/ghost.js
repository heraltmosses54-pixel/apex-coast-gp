// Ghost recording/playback for Time Trial best laps.
export function createGhost() { return { samples: [], best: null, t: 0 }; }
export function recordGhostSample(ghost, race) {
  ghost.t += 1 / 30;
  if (ghost.samples.length < 6000) ghost.samples.push([race.player.dist % race.trackLength, race.player.x]);
}
export function ghostAt(ghost, lapDist) {
  if (!ghost.best || !ghost.best.length) return null;
  let best = null, bd = 1e9;
  for (const s of ghost.best) { const d = Math.abs(s[0] - lapDist); if (d < bd) { bd = d; best = s; } }
  return bd < 90 ? { dist: best[0], x: best[1] } : null;
}
export function bankGhostLap(ghost, isBest) {
  if (isBest) ghost.best = ghost.samples.slice();
  ghost.samples = []; ghost.t = 0;
}
