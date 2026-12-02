// Title screen as race poster: hero car, rivals, mode cards, true counts.
import { COL } from "../core/colors.js";
import { MODES } from "../modes/mode-data.js";
import { CARS } from "../cars/car-data.js";
import { paintColor } from "../cars/paint.js";
import { formatMoney } from "../core/format.js";
import { drawCar } from "../cars/car-render.js";
import { drawGantry } from "../road/gantry.js";
import { TRACKS } from "../tracks/track-data.js";
import { drawMenuBackdrop } from "./menu-backdrop.js";
import { drawButton } from "../input/buttons.js";

export function drawTitleScreen(p, state, buttons, actions) {
  const profile = state.profile;
  drawMenuBackdrop(p, state.time, 0);
  drawGantry(p, 640, 428, 330, TRACKS[0], 0, state.time);
  // Rival silhouettes flanking the hero car on the poster road.
  drawCar(p, 372, 560, 190, 0xff4fa3, { silhouette: 5, plate: "VOSS" });
  drawCar(p, 908, 560, 190, 0x39d5f0, { silhouette: 4, plate: "KIRA" });
  drawCar(p, 640, 632, 336, paintColor(profile.paint),
    { silhouette: CARS[profile.carIndex].silhouette, plate: "APX·GP", flame: 0.8, time: state.time });
  p.textShadow("APEX COAST GP", 640, 34, 84, COL.ink, "center", "900");
  p.textShadow("DRIFT TO CHARGE NITRO — SPEND IT TO PASS", 640, 126, 25, COL.gold, "center", "900");
  p.usePanels(); p.rrect(296, 164, 688, 36, 12, COL.panel, 0.9); p.useScene();
  p.text("3 TRACKS · 6 CARS · 12-CAR FIELDS · 3 MODES · CHAIN x5 · DAMAGE + TUNING",
    640, 173, 16, COL.cyan, "center", "800");
  // Mode cards
  MODES.forEach((mode, i) => {
    const x = 150 + i * 340, y = 218;
    const selected = state.modeIndex === i;
    p.usePanels();
    p.rrect(x, y, 310, 86, 14, selected ? 0x24335e : COL.panel, 0.92);
    p.strokeRrect(x, y, 310, 86, 14, selected ? 3 : 2, selected ? COL.gold : COL.panelEdge, 1);
    p.useScene();
    p.text(mode.name, x + 155, y + 12, 24, selected ? COL.gold : COL.ink, "center", "900");
    p.text(mode.desc, x + 155, y + 46, 14.5, COL.dim, "center", "700");
    buttons.add("mode-" + i, x, y, 310, 86, () => { state.modeIndex = i; });
  });
  drawButton(p, buttons, "title-race", 430, 646, 200, 46, "▶ RACE", { primary: true, onClick: actions.toTracks });
  drawButton(p, buttons, "title-garage", 650, 646, 200, 46, "GARAGE", { onClick: actions.toGarage });
  p.text(formatMoney(profile.money) + " · " + profile.points + " pts · " + profile.wins + " wins · ↑↓←→ drive · SHIFT nitro · Z drift",
    640, 700, 13, COL.dim, "center", "700");
}
