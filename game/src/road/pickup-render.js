// Floating off-line pickup: cyan nitro canister or green repair kit.
import { COL } from "../core/colors.js";

export function drawPickup(p, x, y, w, kind, time) {
  const bob = Math.sin(time * 5 + x * 0.01) * w * 0.06;
  const cy = y - w * 0.72 + bob;
  const color = kind === "nitro" ? COL.cyan : COL.green;
  p.ellipse(x, y - 2, w * 0.46, w * 0.13, 0x000000, 0.34);
  p.circle(x, cy, w * 0.52, color, 0.18);
  p.circle(x, cy, w * 0.38, color, 0.28);
  p.rrect(x - w * 0.27, cy - w * 0.34, w * 0.54, w * 0.68, w * 0.1, 0x0b1020, 0.96);
  p.strokeRrect(x - w * 0.27, cy - w * 0.34, w * 0.54, w * 0.68, w * 0.1,
    Math.max(2, w * 0.055), color, 1);
  if (kind === "nitro") {
    p.poly([[x + w * 0.08, cy - w * 0.25], [x - w * 0.16, cy + w * 0.05],
      [x - w * 0.01, cy + w * 0.05], [x - w * 0.08, cy + w * 0.27],
      [x + w * 0.17, cy - w * 0.04], [x + w * 0.01, cy - w * 0.04]], COL.cyan, 1);
  } else {
    p.rrect(x - w * 0.07, cy - w * 0.24, w * 0.14, w * 0.48, w * 0.03, COL.green, 1);
    p.rrect(x - w * 0.24, cy - w * 0.07, w * 0.48, w * 0.14, w * 0.03, COL.green, 1);
  }
  if (w > 27) {
    p.textShadow(kind === "nitro" ? "NITRO +14" : "REPAIR −8", x, cy + w * 0.43,
      Math.max(11, w * 0.2), color, "center", "900");
  }
}
