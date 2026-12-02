// Transient centre toast: one causal sentence at a time, never covering HUD.
import { COL } from "../core/colors.js";
export function drawToast(p, race) {
  if (!race.toast) return;
  const text = race.toast.text;
  const w = Math.max(300, text.length * 11.5 + 44);
  p.usePanels();
  p.rrect(640 - w / 2, 96, w, 40, 12, COL.panel, 0.9);
  p.strokeRrect(640 - w / 2, 96, w, 40, 12, 2, COL.gold, 0.9);
  p.useScene();
  p.text(text, 640, 106, 19, COL.ink, "center", "800");
}
export function drawCausalBanner(p, race) {
  // The interlocking loop, stated on screen so a still frame explains it.
  p.usePanels();
  p.rrect(306, 16, 668, 34, 11, COL.panel, 0.85);
  p.useScene();
  p.text("DRIFT / NEAR-MISS / SLIPSTREAM → CHAIN x5 + NITRO → BOOST PAST RIVALS",
    640, 25, 13.5, COL.cyan, "center", "800");
}
