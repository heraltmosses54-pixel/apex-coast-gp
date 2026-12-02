// Locked hero car: dark silhouette with price and unlock hint.
import { COL, shade } from "../core/colors.js";
import { formatMoney } from "../core/format.js";
import { drawCar } from "../cars/car-render.js";
export function drawLockedHero(p, car, x, y, w) {
  drawCar(p, x, y, w, shade(car.color, 0.3), { silhouette: car.silhouette, plate: "LOCKED" });
  p.textShadow("🔒 " + formatMoney(car.price), x, y + 18, 26, COL.gold, "center", "900");
  p.text("Win races to earn it — prizes up to " + formatMoney(9000) + " per GP", x, y + 52, 15, COL.dim, "center", "700");
}
