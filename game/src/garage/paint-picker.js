// Paint swatch row: 10 colours, selected ring, colour name.
import { COL } from "../core/colors.js";
import { PAINTS } from "../cars/car-data.js";
import { paintName } from "../cars/paint.js";
export function drawPaintPicker(p, buttons, profile, x, y, onPick) {
  p.text("PAINT — " + paintName(profile.paint), x, y, 14, COL.dim, "left", "800");
  PAINTS.forEach((color, i) => {
    const sx = x + i * 34;
    p.rrect(sx, y + 24, 28, 28, 8, color, 1);
    if (i === profile.paint) p.strokeRrect(sx - 3, y + 21, 34, 34, 10, 3, COL.gold, 1);
    buttons.add("paint-" + i, sx, y + 24, 28, 28, () => onPick(i));
  });
}
