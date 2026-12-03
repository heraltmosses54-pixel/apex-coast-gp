// On-screen control hints along the bottom centre.
import { COL } from "../core/colors.js";
export function drawControlHints(p) {
  p.usePanels();
  p.rrect(300, 682, 680, 30, 10, COL.panel, 0.78);
  p.useScene();
  p.text("W / mouse hold drive · A/D steer · S brake · SHIFT nitro · Z drift · P pause",
    640, 689, 14, COL.dim, "center", "700");
}
