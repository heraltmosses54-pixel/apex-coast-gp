// Pause overlay with resume / restart / quit and control recap.
import { COL } from "../core/colors.js";
import { drawButton } from "../input/buttons.js";
export function drawPauseOverlay(p, state, buttons, actions) {
  p.rect(0, 0, 1280, 720, 0x05070f, 0.66);
  p.usePanels(); p.rrect(440, 190, 400, 330, 18, COL.panel, 0.97);
  p.strokeRrect(440, 190, 400, 330, 18, 2, COL.panelEdge, 1); p.useScene();
  p.textShadow("PAUSED", 640, 216, 42, COL.ink, "center", "900");
  p.text("↑ drive · ←→ steer · ↓ brake", 640, 272, 16, COL.dim, "center", "700");
  p.text("SHIFT nitro (tap boost · hold vent-repair)", 640, 296, 16, COL.dim, "center", "700");
  p.text("Z drift · P pause · M mute", 640, 320, 16, COL.dim, "center", "700");
  drawButton(p, buttons, "pause-resume", 500, 352, 280, 48, "RESUME", { primary: true, onClick: actions.resume });
  drawButton(p, buttons, "pause-restart", 500, 412, 280, 48, "RESTART RACE", { onClick: actions.startRace });
  drawButton(p, buttons, "pause-quit", 500, 472, 280, 48, "QUIT TO TITLE", { onClick: actions.toTitle });
}
