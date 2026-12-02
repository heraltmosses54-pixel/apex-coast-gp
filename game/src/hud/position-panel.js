// Top-left: huge position, lap counter, gap to car ahead, lap times.
import { COL } from "../core/colors.js";
import { formatLapTime } from "../core/format.js";
import { HUD, drawHudPanel } from "./hud-layout.js";
export function drawPositionPanel(p, race) {
  const b = HUD.tl, pl = race.player;
  drawHudPanel(p, b, race.track.name + " · " + race.mode.name);
  p.textShadow("P" + race.position + "/12", b.x + 16, b.y + 28, 52, COL.ink, "left", "900");
  p.textShadow("LAP " + pl.lap + "/" + race.laps, b.x + b.w - 16, b.y + 38, 32, COL.gold, "right", "900");
  const gap = race.carAhead ? "▲ " + race.carAhead + "  +" + race.gapAhead.toFixed(3) + "s" : "▲ LEADING THE FIELD";
  p.text(gap, b.x + 16, b.y + 90, 16, COL.cyan, "left", "800");
  p.text("BEST " + formatLapTime(pl.bestLap), b.x + b.w - 16, b.y + 90, 14, COL.purple, "right", "800");
  p.text("LAP TIME " + formatLapTime(pl.currentLapTime), b.x + 16, b.y + 110, 13, COL.dim, "left", "700");
  p.text(race.mode.id === "drift" ? "DRIFT " + Math.round(pl.banked) + " / 60,000" : "SECTOR " + (pl.sector + 1) + "/3",
    b.x + b.w - 16, b.y + 110, 13, COL.dim, "right", "700");
}
