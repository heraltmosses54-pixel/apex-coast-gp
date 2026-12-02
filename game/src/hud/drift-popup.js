// Drift score popup near the car + slipstream indicator.
import { COL } from "../core/colors.js";
import { formatInt } from "../core/format.js";
export function drawDriftPopup(p, race, carX, carY) {
  const pl = race.player;
  if (pl.driftPopup && pl.driftPopup.amount > 120) {
    p.textShadow("+" + formatInt(pl.driftPopup.amount) + " DRIFT x" + pl.chainMult,
      carX, carY - 196, 30, COL.magenta, "center", "900");
  }
  if (race.slipstream) p.textShadow("SLIPSTREAM ▲ chain building", 640, 150, 19, COL.cyan, "center", "900");
  if (pl.offroad && pl.speed > 26) p.textShadow("OFF ROAD — grip lost", 640, 178, 18, COL.orange, "center", "900");
}
