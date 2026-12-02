// Top-right: five-row timing tower with gaps and sector colours.
import { COL } from "../core/colors.js";
import { timingTowerRows } from "../rivals/timing-tower-data.js";
import { HUD, drawHudPanel } from "./hud-layout.js";
export function drawTimingTower(p, race) {
  const b = HUD.tr;
  drawHudPanel(p, b, "TIMING TOWER");
  const rows = timingTowerRows(race.field);
  rows.forEach((row, i) => {
    const y = b.y + 36 + i * 31;
    if (row.isPlayer) p.rrect(b.x + 8, y - 3, b.w - 16, 27, 7, 0x2a3a66, 1);
    p.rrect(b.x + 16, y + 2, 10, 16, 3, row.color, 1);
    p.text(row.position + "", b.x + 34, y, 17, COL.dim, "left", "800");
    p.text(row.name, b.x + 58, y, 17, row.isPlayer ? COL.gold : COL.ink, "left", "800");
    p.text(row.gap, b.x + b.w - 16, y, 15, i === 0 ? COL.green : COL.dim, "right", "700");
  });
  p.text("SECTOR " + (race.player.sector + 1) + "/3 · CHAIN BANKS AT SECTORS", b.x + 16, b.y + b.h - 24, 11, COL.dim, "left", "700");
}
