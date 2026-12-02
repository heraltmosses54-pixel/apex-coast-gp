// Distance fog wash over the far road so hills melt into the horizon.
export function drawFog(p, race, projected) {
  for (let i = projected.length - 1; i >= 0; i--) {
    const e = projected[i];
    if (!e.visible || e.n < 34) continue;
    const alpha = Math.min(0.62, (e.n - 34) / 44 * race.weather.fogDensity * 1.5);
    p.poly([[0, e.y2], [1280, e.y2], [1280, e.y1], [0, e.y1]], race.track.fog, alpha);
  }
}
