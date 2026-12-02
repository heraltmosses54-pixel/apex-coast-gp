// Gradient sky, sun/moon disc and distant landmark silhouette.
import { mixColor } from "../core/colors.js";
export function drawSky(p, track, time, parallaxX) {
  const bands = 64;
  for (let i = 0; i < bands; i++) {
    const t = i / bands;
    const c = t < 0.45 ? mixColor(track.sky[0], track.sky[1], t / 0.45)
      : t < 0.75 ? mixColor(track.sky[1], track.sky[2], (t - 0.45) / 0.3)
      : mixColor(track.sky[2], track.sky[3], (t - 0.75) / 0.25);
    p.rect(0, t * 400, 1280, 400 / bands + 1, c, 1);
  }
  const sunX = 880 - parallaxX * 30, sunY = track.weather === "night" ? 92 : 252;
  p.circle(sunX, sunY, track.weather === "night" ? 34 : 58, track.sun, 0.28);
  p.circle(sunX, sunY, track.weather === "night" ? 24 : 42, track.sun, 0.95);
  if (track.weather === "night") {
    for (let i = 0; i < 90; i++) {
      const sx = (i * 137.5 + 40) % 1280, sy = (i * 53.7) % 240;
      p.circle(sx, sy, i % 7 === 0 ? 2 : 1.1, 0xffffff, 0.5 + 0.4 * Math.sin(time * 2 + i));
    }
  }
  if (track.weather === "sunset") {
    // Sea glitter band on the left horizon.
    p.rect(0, 352, 430, 44, track.sea, 0.9);
    for (let i = 0; i < 26; i++) p.rect((i * 61 + time * 14) % 420, 358 + (i % 5) * 7, 22, 2, 0xffd194, 0.55);
  }
}
