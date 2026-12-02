// Broadcast HUD layout: aligned dark floating panels in the four corners.
import { COL } from "../core/colors.js";
export const HUD = {
  tl: { x: 18, y: 16, w: 300, h: 132 },
  tr: { x: 962, y: 16, w: 300, h: 208 },
  bl: { x: 18, y: 492, w: 292, h: 212 },
  br: { x: 970, y: 492, w: 292, h: 212 },
};
export function drawHudPanel(p, box, title) {
  p.usePanels();
  p.rrect(box.x, box.y, box.w, box.h, 14, COL.panel, 0.88);
  p.strokeRrect(box.x, box.y, box.w, box.h, 14, 2, COL.panelEdge, 0.9);
  p.useScene();
  if (title) p.text(title, box.x + 16, box.y + 10, 13, COL.dim, "left", "800");
}
export function drawBar(p, x, y, w, h, frac, color, segments) {
  p.rrect(x, y, w, h, h / 2, 0x1c2440, 1);
  const n = segments || 1;
  for (let i = 0; i < n; i++) {
    const segFrac = Math.max(0, Math.min(1, frac * n - i));
    if (segFrac <= 0) continue;
    const sw = (w - (n - 1) * 3) / n;
    p.rrect(x + i * (sw + 3), y, sw * segFrac, h, h / 2, color, 1);
  }
}
