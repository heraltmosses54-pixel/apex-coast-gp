// Segmented nitro bar with damage cap marker and vent state.
import { COL } from "../core/colors.js";
import { nitroCap } from "../sim/damage.js";
import { HUD, drawBar } from "./hud-layout.js";
export function drawNitroBar(p, race) {
  const b = HUD.br, pl = race.player;
  const y = b.y + 118;
  p.text(pl.venting ? "VENTING — REPAIRING" : pl.boosting ? "NITRO BOOST!" : "NITRO · drift refills · hold = vent",
    b.x + 18, y, 12.5, pl.boosting ? COL.cyan : COL.dim, "left", "800");
  drawBar(p, b.x + 18, y + 20, b.w - 36, 17, pl.nitro / 100, pl.venting ? COL.green : COL.cyan, 10);
  const cap = nitroCap(race);
  if (cap < 99) {
    const cx = b.x + 18 + (b.w - 36) * cap / 100;
    p.line(cx, y + 16, cx, y + 41, 3, COL.red, 1);
    p.text("cap", cx, y + 40, 10, COL.red, "center", "800");
  }
  p.text(Math.round(pl.nitro) + "%", b.x + b.w - 18, y - 2, 15, COL.cyan, "right", "900");
}
