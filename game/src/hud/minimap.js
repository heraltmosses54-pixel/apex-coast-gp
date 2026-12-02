// Bottom-left: track minimap with live dots + damage bar and stage.
import { COL } from "../core/colors.js";
import { minimapPoint } from "../tracks/minimap-outline.js";
import { damageStage } from "../sim/damage.js";
import { HUD, drawHudPanel, drawBar } from "./hud-layout.js";
export function drawMinimapPanel(p, race) {
  const b = HUD.bl;
  drawHudPanel(p, b, "TRACK MAP · " + (race.trackLength / 1000).toFixed(1) + " KM");
  const cx = b.x + b.w / 2, cy = b.y + 86, w = 224, h = 104;
  p.rrect(b.x + 14, b.y + 30, b.w - 28, 112, 10, 0x131c38, 1);
  // Outline
  const pts = [];
  for (let i = 0; i <= 60; i++) pts.push(minimapPoint(race.outline, i / 60, cx, cy, w, h));
  for (let i = 0; i < pts.length - 1; i++) p.line(pts[i][0], pts[i][1], pts[i + 1][0], pts[i + 1][1], 7, 0x39466e, 1);
  for (let i = 0; i < pts.length - 1; i++) p.line(pts[i][0], pts[i][1], pts[i + 1][0], pts[i + 1][1], 3.5, 0xffffff, 1);
  const start = minimapPoint(race.outline, 0, cx, cy, w, h);
  p.rrect(start[0] - 6, start[1] - 6, 12, 12, 2, 0xffffff, 1);
  p.rrect(start[0] - 6, start[1] - 6, 6, 6, 1, 0x111318, 1);
  p.rrect(start[0], start[1], 6, 6, 1, 0x111318, 1);
  for (const r of race.rivals) {
    const pt = minimapPoint(race.outline, (r.dist % race.trackLength) / race.trackLength, cx, cy, w, h);
    p.circle(pt[0], pt[1], 4, r.color, 1);
  }
  const me = minimapPoint(race.outline, (race.player.dist % race.trackLength) / race.trackLength, cx, cy, w, h);
  p.circle(me[0], me[1], 8, COL.gold, 0.45);
  p.circle(me[0], me[1], 5.5, COL.gold, 1);
  // Damage
  const dy = b.y + b.h - 52;
  p.text("⚠ DAMAGE " + Math.round(race.player.damage) + "% · " + damageStage(race), b.x + 16, dy, 14,
    race.player.damage > 55 ? COL.red : COL.dim, "left", "800");
  drawBar(p, b.x + 16, dy + 22, b.w - 32, 13, race.player.damage / 100,
    race.player.damage > 55 ? COL.red : COL.orange, 10);
}
