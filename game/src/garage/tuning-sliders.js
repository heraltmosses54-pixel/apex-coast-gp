// Three tuning sliders (engine / tyres / nitro) bought with winnings.
import { COL } from "../core/colors.js";
import { formatMoney } from "../core/format.js";
export const TUNING_COSTS = [0, 1500, 3000, 5500, 9000, 14000];
export function drawTuningSliders(p, buttons, profile, x, y, w, onBuy) {
  const rows = [["engine", "ENGINE", "top speed + accel"], ["tyres", "TYRES", "grip in curves + rain"], ["nitro", "NITRO", "boost power + refill"]];
  rows.forEach((row, i) => {
    const ry = y + i * 58, level = profile.tuning[row[0]];
    p.text(row[1] + "  Lv " + level + "/5", x, ry, 15, COL.ink, "left", "800");
    p.text(row[2], x + w, ry, 12, COL.dim, "right", "700");
    // Slider track with 5 notches; click a notch to buy up to it.
    p.rrect(x, ry + 24, w - 118, 12, 6, 0x1c2440, 1);
    p.rrect(x, ry + 24, (w - 118) * level / 5, 12, 6, COL.gold, 1);
    for (let n = 1; n <= 5; n++) {
      const nx = x + (w - 118) * n / 5;
      p.circle(nx, ry + 30, 7, n <= level ? COL.gold : 0x39466e, 1);
      buttons.add("tune-" + row[0] + "-" + n, nx - 12, ry + 16, 24, 28, () => onBuy(row[0], n));
    }
    const cost = level >= 5 ? "MAX" : formatMoney(TUNING_COSTS[level + 1]);
    p.text(cost, x + w, ry + 20, 15, level >= 5 ? COL.green : COL.gold, "right", "800");
  });
}
export function buyTuningLevel(profile, key, targetLevel) {
  let bought = false;
  while (profile.tuning[key] < Math.min(5, targetLevel)) {
    const cost = TUNING_COSTS[profile.tuning[key] + 1];
    if (profile.money < cost) break;
    profile.money -= cost; profile.tuning[key]++; bought = true;
  }
  return bought;
}
