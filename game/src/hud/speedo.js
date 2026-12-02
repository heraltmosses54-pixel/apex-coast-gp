// Bottom-right: huge km/h readout, gear and RPM bar.
import { COL } from "../core/colors.js";
import { HUD, drawHudPanel, drawBar } from "./hud-layout.js";
export function drawSpeedoPanel(p, race) {
  const b = HUD.br, pl = race.player;
  drawHudPanel(p, b, null);
  const kmh = Math.round(pl.speed * 3.6);
  p.textShadow(kmh + "", b.x + b.w - 92, b.y + 8, 76, pl.boosting ? COL.cyan : COL.ink, "right", "900");
  p.text("km/h", b.x + b.w - 82, b.y + 52, 19, COL.dim, "left", "800");
  p.text("GEAR", b.x + 18, b.y + 18, 12, COL.dim, "left", "800");
  p.textShadow(pl.gear + "", b.x + 18, b.y + 32, 44, COL.gold, "left", "900");
  drawBar(p, b.x + 18, b.y + 92, b.w - 36, 10, Math.min(1, pl.rpm), pl.rpm > 0.92 ? COL.red : COL.green, 12);
}
