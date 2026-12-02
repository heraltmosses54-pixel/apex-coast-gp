// On-screen control hints along the bottom centre.
import { COL } from "../core/colors.js";
export function drawControlHints(p) {
  p.usePanels();
  p.rrect(330, 682, 620, 30, 10, COL.panel, 0.78);
  p.useScene();
  p.text("↑/W drive · ←→ steer · ↓ brake · SHIFT nitro · Z drift · P pause · M mute",
    640, 689, 14, COL.dim, "center", "700");
}
