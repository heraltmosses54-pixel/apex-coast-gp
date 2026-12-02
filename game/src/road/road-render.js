// Road surface: ground bands, rumble strips, asphalt, lane dashes, finish checker.
import { shade } from "../core/colors.js";
export function drawRoad(p, race, projected) {
  const track = race.track;
  p.rect(0, 396, 1280, 324, track.groundA, 1);
  for (let i = projected.length - 1; i >= 0; i--) {
    const e = projected[i];
    if (!e.visible) continue;
    const band = Math.floor(e.seg.index / 3) % 2 === 0;
    const ground = band ? track.groundA : track.groundB;
    const road = band ? track.roadA : track.roadB;
    const rumble = band ? track.rumbleA : track.rumbleB;
    // Ground strip across the full width at this depth.
    p.poly([[0, e.y2], [1280, e.y2], [1280, e.y1], [0, e.y1]], ground, 1);
    const r1 = e.w1 * 1.14, r2 = e.w2 * 1.14;
    p.poly([[e.x1 - r1, e.y1], [e.x1 + r1, e.y1], [e.x2 + r2, e.y2], [e.x2 - r2, e.y2]], rumble, 1);
    p.poly([[e.x1 - e.w1, e.y1], [e.x1 + e.w1, e.y1], [e.x2 + e.w2, e.y2], [e.x2 - e.w2, e.y2]], road, 1);
    // Edge lines
    for (const s of [-1, 1]) {
      const ew1 = e.w1 * 0.035, ew2 = e.w2 * 0.035;
      p.poly([[e.x1 + s * e.w1 - ew1, e.y1], [e.x1 + s * e.w1 + ew1, e.y1], [e.x2 + s * e.w2 + ew2, e.y2], [e.x2 + s * e.w2 - ew2, e.y2]], 0xf2f2f2, 0.9);
    }
    // Lane dashes (two lanes) on alternating bands.
    if (band) for (const lane of [-0.34, 0.34]) {
      const dw1 = Math.max(1, e.w1 * 0.022), dw2 = Math.max(1, e.w2 * 0.022);
      p.poly([[e.x1 + lane * e.w1 - dw1, e.y1], [e.x1 + lane * e.w1 + dw1, e.y1], [e.x2 + lane * e.w2 + dw2, e.y2], [e.x2 + lane * e.w2 - dw2, e.y2]], 0xffffff, 0.75);
    }
    if (e.seg.finish) drawFinishChecker(p, e);
    if (race.weather.night) {
      // Wet neon reflection sheen down the centre.
      p.poly([[e.x1 - e.w1 * 0.5, e.y1], [e.x1 + e.w1 * 0.5, e.y1], [e.x2 + e.w2 * 0.5, e.y2], [e.x2 - e.w2 * 0.5, e.y2]], 0x39d5f0, 0.05);
    }
    if (race.weather.rain) {
      p.poly([[e.x1 - e.w1, e.y1], [e.x1 + e.w1, e.y1], [e.x2 + e.w2, e.y2], [e.x2 - e.w2, e.y2]], 0xb0bec5, 0.08);
    }
  }
}
export function drawFinishChecker(p, e) {
  const cols = 10, rows = 2;
  for (let r = 0; r < rows; r++) for (let c = 0; c < cols; c++) {
    const t0 = c / cols, t1 = (c + 1) / cols, s0 = r / rows, s1 = (r + 1) / rows;
    const lerp = (a, b, t) => a + (b - a) * t;
    const x00 = lerp(e.x1 - e.w1, e.x1 + e.w1, t0), x01 = lerp(e.x1 - e.w1, e.x1 + e.w1, t1);
    const x10 = lerp(e.x2 - e.w2, e.x2 + e.w2, t0), x11 = lerp(e.x2 - e.w2, e.x2 + e.w2, t1);
    const yA = lerp(e.y1, e.y2, s0), yB = lerp(e.y1, e.y2, s1);
    p.poly([[lerp(x00, x10, s0), yA], [lerp(x01, x11, s0), yA], [lerp(x01, x11, s1), yB], [lerp(x00, x10, s1), yB]],
      (r + c) % 2 === 0 ? 0x111318 : 0xf5f5f5, 1);
  }
}
