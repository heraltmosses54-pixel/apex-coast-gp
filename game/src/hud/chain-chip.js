// Chain multiplier chip with spark colour and unbanked points.
import { COL, CHAIN_COLORS } from "../core/colors.js";
import { formatInt } from "../core/format.js";
import { HUD, drawBar } from "./hud-layout.js";
export function drawChainChip(p, race) {
  const b = HUD.br, pl = race.player;
  const y = b.y + 168;
  const color = CHAIN_COLORS[Math.min(4, pl.chainMult - 1)];
  p.rrect(b.x + 18, y, 86, 30, 9, color, 1);
  p.text("CHAIN x" + pl.chainMult, b.x + 61, y + 6, 16, 0x0b1020, "center", "900");
  // Bar stays short so "banked" on its row clears the chain dots, and
  // "unbanked" under it clears "banked" (both used to overlap).
  drawBar(p, b.x + 114, y + 4, 52, 10, pl.chain / 100, color, 5);
  p.text("unbanked " + formatInt(pl.unbanked), b.x + 114, y + 17, 12, COL.dim, "left", "700");
  p.text("banked " + formatInt(pl.banked), b.x + b.w - 18, y + 5, 12, COL.gold, "right", "800");
}
