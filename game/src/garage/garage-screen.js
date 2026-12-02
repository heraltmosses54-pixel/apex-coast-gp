// Garage screen: hero car, 6-car list, stat bars, tuning, paint, buy/select.
import { COL } from "../core/colors.js";
import { CARS } from "../cars/car-data.js";
import { paintColor } from "../cars/paint.js";
import { formatMoney } from "../core/format.js";
import { drawCar } from "../cars/car-render.js";
import { drawMenuBackdrop, drawScreenHeader } from "../screens/menu-backdrop.js";
import { drawCarCards } from "./car-cards.js";
import { drawStatBars } from "./stat-bars.js";
import { drawTuningSliders, buyTuningLevel } from "./tuning-sliders.js";
import { drawPaintPicker } from "./paint-picker.js";
import { drawLockedHero } from "./locked-silhouette.js";
import { drawButton } from "../input/buttons.js";
import { saveProfile } from "../core/storage.js";

export function drawGarageScreen(p, state, buttons, actions) {
  const profile = state.profile;
  const car = CARS[profile.carIndex];
  const owned = profile.owned.includes(profile.carIndex);
  drawMenuBackdrop(p, state.time, 0);
  drawScreenHeader(p, "GARAGE — 6 CARS", formatMoney(profile.money) + "  ·  " + profile.points + " championship pts  ·  " + profile.wins + " wins");
  drawCarCards(p, buttons, profile, 18, 96, 330, (i) => { profile.carIndex = i; saveProfile(profile); });
  // Hero panel centre
  p.usePanels(); p.rrect(364, 96, 500, 470, 16, COL.panel, 0.9);
  p.strokeRrect(364, 96, 500, 470, 16, 2, COL.panelEdge, 0.9); p.useScene();
  p.ellipse(614, 452, 215, 34, 0x000000, 0.4);
  p.ellipse(614, 446, 200, 28, 0x24335e, 0.9);
  if (owned) drawCar(p, 614, 448, 430, paintColor(profile.paint), { silhouette: car.silhouette, plate: "APX·GP", time: state.time });
  else drawLockedHero(p, car, 614, 448, 430);
  p.textShadow(car.name, 614, 116, 40, COL.ink, "center", "900");
  p.text(car.klass + " CLASS · TOP SPEED " + car.topSpeed + " km/h", 614, 162, 16, COL.cyan, "center", "800");
  p.text("★ " + car.trait, 614, 486, 17, COL.gold, "center", "800");
  p.text("Drift to charge nitro · spend it to pass · vent to repair", 614, 516, 14, COL.dim, "center", "700");
  // Right panel: stats + tuning + paint
  p.usePanels(); p.rrect(880, 96, 382, 470, 16, COL.panel, 0.9);
  p.strokeRrect(880, 96, 382, 470, 16, 2, COL.panelEdge, 0.9); p.useScene();
  p.text("PERFORMANCE", 904, 112, 15, COL.dim, "left", "800");
  drawStatBars(p, car, profile.tuning, 904, 136, 334);
  p.text("TUNING — bought with winnings", 904, 306, 15, COL.dim, "left", "800");
  drawTuningSliders(p, buttons, profile, 904, 330, 334, (key, level) => {
    if (buyTuningLevel(profile, key, level)) saveProfile(profile);
  });
  drawPaintPicker(p, buttons, profile, 904, 500, (i) => { profile.paint = i; saveProfile(profile); });
  // Bottom actions
  drawButton(p, buttons, "garage-back", 18, 640, 180, 56, "← TITLE", { onClick: actions.toTitle });
  if (!owned) {
    drawButton(p, buttons, "garage-buy", 364, 640, 500, 56,
      "BUY " + car.name + " — " + formatMoney(car.price), { primary: true, onClick: () => {
        if (profile.money >= car.price) { profile.money -= car.price; profile.owned.push(profile.carIndex); saveProfile(profile); }
      } });
  } else {
    drawButton(p, buttons, "garage-race", 364, 640, 500, 56, "CHOOSE TRACK →", { primary: true, onClick: actions.toTracks });
  }
  drawButton(p, buttons, "garage-mode", 880, 640, 382, 56, "MODE: " + actions.modeName(), { onClick: actions.cycleMode });
}
