// Garage car list: six rows, owned / price / locked silhouette states.
import { COL, shade } from "../core/colors.js";
import { CARS } from "../cars/car-data.js";
import { formatMoney } from "../core/format.js";
import { drawCar } from "../cars/car-render.js";
import { paintColor } from "../cars/paint.js";
export function drawCarCards(p, buttons, profile, x, y, w, onSelect) {
  CARS.forEach((car, i) => {
    const ry = y + i * 76;
    const owned = profile.owned.includes(i);
    const selected = profile.carIndex === i;
    p.usePanels();
    p.rrect(x, ry, w, 66, 12, selected ? 0x24335e : COL.panel, 0.97);
    p.strokeRrect(x, ry, w, 66, 12, selected ? 3 : 2, selected ? COL.gold : COL.panelEdge, 1);
    p.useScene();
    drawCar(p, x + 58, ry + 58, 86,
      owned ? (selected ? paintColor(profile.paint) : car.color) : shade(car.color, 0.32),
      { silhouette: car.silhouette, plate: "" });
    if (!owned) p.text("🔒", x + 58, ry + 12, 20, COL.ink, "center", "900");
    p.text(car.name, x + 112, ry + 9, 18, owned ? COL.ink : COL.dim, "left", "900");
    p.text(car.klass + " class · " + car.topSpeed + " km/h", x + 112, ry + 32, 13, COL.dim, "left", "700");
    p.text(owned ? (selected ? "SELECTED" : "OWNED") : formatMoney(car.price),
      x + w - 14, ry + 20, 15, owned ? COL.green : COL.gold, "right", "800");
    buttons.add("car-" + i, x, ry, w, 66, () => onSelect(i));
  });
}
