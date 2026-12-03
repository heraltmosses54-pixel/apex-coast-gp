// Roadside sprite painters: palms, lamps, signs, buildings, pines, rocks.
import { shade } from "../core/colors.js";
import { drawContactShadow } from "../cars/contact-shadow.js";
export function drawRoadsideSprite(p, sprite, x, y, w, track, time) {
  const s = sprite.scale;
  drawContactShadow(p, x, y, w * 0.7, 0.3);
  // Boards cap out instead of ballooning into giant cropped slabs as
  // they pass the camera; trees/buildings keep growing naturally.
  const board = Math.min(w * s, 118);
  switch (sprite.kind) {
    case "palm": drawPalm(p, x, y, w * s, sprite.seed); break;
    case "lamp": drawLamp(p, x, y, w * s, track); break;
    case "sign": drawSign(p, x, y, board, sprite.seed); break;
    case "rock": drawRock(p, x, y, w * s, sprite.seed); break;
    case "pine": drawPine(p, x, y, w * s); break;
    case "bush": drawBush(p, x, y, w * s, sprite.seed); break;
    case "building": drawBuilding(p, x, y, w * s, sprite.seed); break;
    case "neon": drawNeonSign(p, x, y, board, sprite.seed, time); break;
    case "chevron": drawChevron(p, x, y, board, sprite.dir || 1); break;
    case "brake": drawBrakeBoard(p, x, y, board, sprite.label || "100"); break;
    case "banner": break;
  }
}
function drawBush(p, x, y, w, seed) {
  // Clustered foliage mound filling the verge between bigger sprites.
  const greens = [0x1e7d4f, 0x27a35f, 0x2fbf71];
  for (let i = 0; i < 5; i++) {
    const bx = x + (i - 2) * w * 0.22, r = w * (0.2 + ((seed * 7 + i * 3) % 1) * 0.14);
    p.circle(bx, y - r * 0.72, r, greens[i % 3], 1);
  }
  p.circle(x - w * 0.12, y - w * 0.34, w * 0.05, 0xffd194, 0.9);
  p.circle(x + w * 0.2, y - w * 0.26, w * 0.045, 0xff9a5c, 0.9);
}
function drawPalm(p, x, y, w, seed) {
  const h = w * 2.1, lean = (seed - 0.5) * w * 0.5;
  p.poly([[x - w * 0.05, y], [x + lean - w * 0.035, y - h], [x + lean + w * 0.035, y - h], [x + w * 0.05, y]], 0x7a5230, 1);
  for (let i = 0; i < 7; i++) {
    const a = Math.PI * (0.08 + i * 0.14), ex = x + lean + Math.cos(a) * w * 0.85, ey = y - h - Math.sin(a) * w * 0.4 + w * 0.22;
    p.line(x + lean, y - h, ex, ey, Math.max(1.5, w * 0.045), i % 2 ? 0x1e7d4f : 0x27a35f, 1);
    p.line(ex, ey, ex + Math.cos(a) * w * 0.2, ey + w * 0.18, Math.max(1, w * 0.03), 0x1e7d4f, 1);
  }
  p.circle(x + lean - w * 0.07, y - h + w * 0.05, w * 0.07, 0x8a6238, 1);
  p.circle(x + lean + w * 0.07, y - h + w * 0.07, w * 0.06, 0x75512c, 1);
}
function drawLamp(p, x, y, w, track) {
  const h = w * 1.9;
  p.rrect(x - w * 0.03, y - h, w * 0.06, h, w * 0.02, 0x2a3040, 1);
  p.line(x, y - h, x + (x < 640 ? w * 0.4 : -w * 0.4), y - h - w * 0.08, Math.max(1.5, w * 0.05), 0x2a3040, 1);
  const lx = x + (x < 640 ? w * 0.42 : -w * 0.42), ly = y - h - w * 0.08;
  p.circle(lx, ly, w * 0.3, 0xffd98a, track.weather === "night" ? 0.35 : 0.14);
  p.circle(lx, ly, w * 0.09, 0xffe9a8, 1);
}
function drawSign(p, x, y, w, seed) {
  const h = w * 1.15;
  p.rrect(x - w * 0.03, y - h, w * 0.06, h, 2, 0x565d68, 1);
  const colors = [0xd63a3a, 0x3d7bff, 0xffc53d, 0x3ddc84];
  p.rrect(x - w * 0.42, y - h - w * 0.5, w * 0.84, w * 0.52, w * 0.06, colors[Math.floor(seed * 4) % 4], 1);
  p.rrect(x - w * 0.42, y - h - w * 0.5, w * 0.84, w * 0.14, w * 0.06, 0xffffff, 0.35);
  if (w > 46) p.text(["APEX", "NITRO", "COAST", "GP ★"][Math.floor(seed * 4) % 4], x, y - h - w * 0.38, w * 0.24, 0xffffff, "center", "900");
}
function drawRock(p, x, y, w, seed) {
  p.poly([[x - w * 0.5, y], [x - w * 0.34, y - w * 0.5], [x - w * 0.05, y - w * 0.72], [x + w * 0.36, y - w * 0.44], [x + w * 0.5, y]], 0x6b7280, 1);
  p.poly([[x - w * 0.34, y - w * 0.5], [x - w * 0.05, y - w * 0.72], [x + w * 0.08, y - w * 0.3], [x - w * 0.12, y]], 0x8b93a1, 1);
  p.poly([[x + w * 0.36, y - w * 0.44], [x + w * 0.5, y], [x + w * 0.1, y]], 0x4b515c, 1);
}
function drawPine(p, x, y, w) {
  p.rrect(x - w * 0.045, y - w * 0.4, w * 0.09, w * 0.4, 2, 0x5a4230, 1);
  for (let i = 0; i < 3; i++) {
    const tw = w * (0.85 - i * 0.2), ty = y - w * (0.35 + i * 0.52);
    p.poly([[x - tw / 2, ty], [x, ty - w * 0.78], [x + tw / 2, ty]], i % 2 ? 0x1e5c3f : 0x256b4a, 1);
    p.poly([[x - tw / 2, ty], [x, ty - w * 0.78], [x, ty]], 0x2f8560, 0.8);
  }
}
function drawBuilding(p, x, y, w, seed) {
  const h = w * (2.4 + seed * 1.6), bw = w * 1.15;
  p.rect(x - bw / 2, y - h, bw, h, seed > 0.5 ? 0x141c38 : 0x1a2244, 1);
  p.rect(x - bw / 2, y - h, bw * 0.3, h, 0x232f5c, 1);
  const rows = Math.floor(h / (w * 0.34));
  for (let r = 0; r < rows; r++) for (let c = 0; c < 4; c++) {
    if ((r * 7 + c * 3 + Math.floor(seed * 20)) % 3 === 0) continue;
    p.rect(x - bw / 2 + w * 0.12 + c * w * 0.26, y - h + w * 0.16 + r * w * 0.34, w * 0.15, w * 0.2,
      (r + c) % 6 === 0 ? 0x39d5f0 : 0xffd98a, 0.9);
  }
}
function drawNeonSign(p, x, y, w, seed, time) {
  const h = w * 1.5;
  p.rrect(x - w * 0.035, y - h, w * 0.07, h, 2, 0x2a3040, 1);
  const colors = [0xff4fa3, 0x39d5f0, 0xffc53d, 0xb26bff];
  const c = colors[Math.floor(seed * 4) % 4];
  const flicker = 0.82 + 0.18 * Math.sin(time * 9 + seed * 40);
  p.rrect(x - w * 0.5, y - h - w * 0.62, w, w * 0.64, w * 0.08, shade(c, 0.25), 1);
  p.strokeRrect(x - w * 0.5, y - h - w * 0.62, w, w * 0.64, w * 0.08, Math.max(2, w * 0.05), c, flicker);
  const label = ["RAMEN", "HOTEL", "NEON", "BAR 24H"][Math.floor(seed * 4) % 4];
  // Font fits the board ("BAR 24H" used to spill past both edges).
  if (w > 40) p.text(label, x, y - h - w * 0.44, Math.min(w * 0.27, w * 1.5 / label.length), c, "center", "900", flicker);
}
function drawBrakeBoard(p, x, y, w, label) {
  p.rrect(x - w * 0.03, y - w * 0.66, w * 0.06, w * 0.66, 2, 0x565d68, 1);
  p.rrect(x - w * 0.42, y - w * 1.2, w * 0.84, w * 0.58, w * 0.05, 0xf5f5f5, 1);
  p.rrect(x - w * 0.42, y - w * 1.2, w * 0.84, w * 0.16, w * 0.05, 0xd63a3a, 1);
  if (w > 30) {
    p.text(label, x, y - w * 0.96, w * 0.34, 0x141a2e, "center", "900");
    p.text("BRAKE", x, y - w * 0.68, w * 0.17, 0xd63a3a, "center", "900");
  }
}
function drawChevron(p, x, y, w, dir) {
  p.rrect(x - w * 0.03, y - w * 0.62, w * 0.06, w * 0.62, 2, 0x565d68, 1);
  p.rrect(x - w * 0.46, y - w * 1.12, w * 0.92, w * 0.52, w * 0.05, 0xf5f5f5, 1);
  for (let i = 0; i < 2; i++) {
    const cx = x + dir * (i - 0.5) * w * 0.34;
    p.poly([[cx - dir * w * 0.13, y - w * 1.04], [cx + dir * w * 0.13, y - w * 0.86], [cx - dir * w * 0.13, y - w * 0.68],
      [cx - dir * w * 0.02, y - w * 0.86]], 0xd63a3a, 1);
  }
}
