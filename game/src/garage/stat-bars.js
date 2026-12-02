// Five stat bars with tuning deltas shown beside the base value.
import { COL } from "../core/colors.js";
import { drawBar } from "../hud/hud-layout.js";
export function tunedStats(car, tuning) {
  return {
    speed: Math.min(99, car.stats.speed + tuning.engine * 2),
    accel: Math.min(99, car.stats.accel + tuning.engine * 2),
    grip: Math.min(99, car.stats.grip + tuning.tyres * 2),
    nitro: Math.min(99, car.stats.nitro + tuning.nitro * 3),
  };
}
export function drawStatBars(p, car, tuning, x, y, w) {
  const stats = tunedStats(car, tuning);
  const rows = [["SPEED", stats.speed, car.stats.speed, COL.cyan], ["ACCEL", stats.accel, car.stats.accel, COL.green],
    ["GRIP", stats.grip, car.stats.grip, COL.gold], ["NITRO", stats.nitro, car.stats.nitro, COL.magenta]];
  rows.forEach((row, i) => {
    const ry = y + i * 40;
    p.text(row[0], x, ry, 14, COL.dim, "left", "800");
    p.text(row[1] + (row[1] > row[2] ? "  (+" + (row[1] - row[2]) + ")" : ""), x + w, ry, 15, COL.ink, "right", "800");
    drawBar(p, x, ry + 20, w, 11, row[1] / 100, row[3], 10);
  });
  return stats;
}
