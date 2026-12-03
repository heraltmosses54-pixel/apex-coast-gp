// Detailed code-drawn rear 3/4 car: body shading, roof, wing, wheels, lights.
import { shade } from "../core/colors.js";
import { silhouetteOf } from "./car-silhouettes.js";
import { drawContactShadow } from "./contact-shadow.js";
import { drawBrakeLights } from "./brake-lights.js";
import { drawNitroFlames } from "./nitro-flame.js";
export function drawCar(p, x, yBottom, w, color, opts) {
  opts = opts || {};
  const sil = silhouetteOf(opts.silhouette || 0);
  w *= sil.width;
  const h = w * sil.height, top = yBottom - h;
  if (opts.angle) {
    const cy = yBottom - h * 0.36;
    const cos = Math.cos(opts.angle), sin = Math.sin(opts.angle);
    const rot = (px, py) => [x + (px - x) * cos - (py - cy) * sin,
      cy + (px - x) * sin + (py - cy) * cos];
    const q = Object.create(p);
    q.poly = (pts, fill, alpha) => p.poly(pts.map(([px, py]) => rot(px, py)), fill, alpha);
    q.rect = (px, py, pw, ph, fill, alpha) =>
      q.poly([[px, py], [px + pw, py], [px + pw, py + ph], [px, py + ph]], fill, alpha);
    q.rrect = (px, py, pw, ph, _r, fill, alpha) => q.rect(px, py, pw, ph, fill, alpha);
    q.circle = (px, py, r, fill, alpha) => { const [rx, ry] = rot(px, py); p.ellipse(rx, ry, r, r, fill, alpha); };
    q.ellipse = (px, py, rx, ry, fill, alpha) => { const [ex, ey] = rot(px, py); p.ellipse(ex, ey, rx, ry, fill, alpha); };
    q.line = (x1, y1, x2, y2, width, fill, alpha) => {
      const [ax, ay] = rot(x1, y1), [bx, by] = rot(x2, y2);
      p.line(ax, ay, bx, by, width, fill, alpha);
    };
    q.text = (str, px, py, size, fill, align, weight, alpha) => {
      const [tx, ty] = rot(px, py); p.text(str, tx, ty, size, fill, align, weight, alpha);
    };
    return drawCar(q, x, yBottom, w / sil.width, color, { ...opts, angle: 0 });
  }
  const lean = (opts.lean || 0) * w * 0.05;
  const dark = shade(color, 0.55), mid = shade(color, 0.82), light = shade(color, 1.25);
  drawContactShadow(p, x, yBottom + h * 0.03, w);
  if (opts.flame) drawNitroFlames(p, x, yBottom - h * 0.1, w, opts.time || 0, opts.flame);
  // Rear tyres
  for (const s of [-1, 1]) {
    p.rrect(x + s * w * 0.44 - w * 0.075, yBottom - h * 0.34, w * 0.15, h * 0.34, w * 0.03, 0x0c0d10, 1);
    p.rrect(x + s * w * 0.44 - w * 0.075, yBottom - h * 0.34, w * 0.15, h * 0.07, w * 0.02, 0x2a2d33, 1);
  }
  // Lower body + diffuser
  p.poly([[x - w * 0.5, yBottom - h * 0.08], [x - w * 0.47, yBottom - h * 0.42], [x + w * 0.47, yBottom - h * 0.42], [x + w * 0.5, yBottom - h * 0.08]], dark, 1);
  p.poly([[x - w * 0.5, yBottom - h * 0.08], [x - w * 0.47, yBottom - h * 0.42], [x - w * 0.1, yBottom - h * 0.42], [x - w * 0.12, yBottom - h * 0.08]], mid, 1);
  const dw = w * 0.3 * sil.diffuser;
  p.poly([[x - dw, yBottom - h * 0.02], [x - dw * 0.9, yBottom - h * 0.2], [x + dw * 0.9, yBottom - h * 0.2], [x + dw, yBottom - h * 0.02]], 0x14161c, 1);
  for (let i = -2; i <= 2; i++) p.line(x + i * dw * 0.36, yBottom - h * 0.03, x + i * dw * 0.32, yBottom - h * 0.19, Math.max(1, w * 0.012), 0x3a3f4a, 1);
  // Exhausts
  for (const s of [-1, 1]) { p.circle(x + s * w * 0.22, yBottom - h * 0.11, w * 0.038, 0x565d68, 1); p.circle(x + s * w * 0.22, yBottom - h * 0.11, w * 0.024, 0x0c0d10, 1); }
  // Upper body / haunches
  p.poly([[x - w * 0.47 + lean * 0.3, yBottom - h * 0.4], [x - w * 0.42 + lean * 0.6, yBottom - h * 0.66], [x + w * 0.42 + lean * 0.6, yBottom - h * 0.66], [x + w * 0.47 + lean * 0.3, yBottom - h * 0.4]], color, 1);
  p.poly([[x - w * 0.47 + lean * 0.3, yBottom - h * 0.4], [x - w * 0.42 + lean * 0.6, yBottom - h * 0.66], [x - w * 0.05 + lean * 0.6, yBottom - h * 0.66], [x - w * 0.08 + lean * 0.3, yBottom - h * 0.4]], light, 0.85);
  // Racing stripe
  p.poly([[x - w * 0.055 + lean * 0.6, yBottom - h * 0.66], [x + w * 0.055 + lean * 0.6, yBottom - h * 0.66], [x + w * 0.07, yBottom - h * 0.2], [x - w * 0.07, yBottom - h * 0.2]], 0xf2f2f2, 0.9);
  // Cabin + rear glass
  const rw = w * sil.roof;
  p.poly([[x - rw / 2 + lean, yBottom - h * 0.64], [x - rw * 0.38 + lean, top + h * 0.1], [x + rw * 0.38 + lean, top + h * 0.1], [x + rw / 2 + lean, yBottom - h * 0.64]], dark, 1);
  p.poly([[x - rw * 0.42 + lean, yBottom - h * 0.66], [x - rw * 0.32 + lean, top + h * 0.16], [x + rw * 0.32 + lean, top + h * 0.16], [x + rw * 0.42 + lean, yBottom - h * 0.66]], 0x101826, 1);
  p.poly([[x - rw * 0.3 + lean, yBottom - h * 0.66], [x - rw * 0.12 + lean, top + h * 0.16], [x + rw * 0.02 + lean, top + h * 0.16], [x - rw * 0.08 + lean, yBottom - h * 0.66]], 0x9fd8ef, 0.5);
  p.rrect(x - rw * 0.4 + lean, top + h * 0.04, rw * 0.8, h * 0.09, h * 0.04, dark, 1);
  // Mirrors
  for (const s of [-1, 1]) p.rrect(x + s * (rw / 2 + w * 0.015) + lean - w * 0.035, yBottom - h * 0.68, w * 0.07, h * 0.09, w * 0.02, dark, 1);
  // Rear wing
  if (sil.wing > 0) {
    const wy = yBottom - h * (0.78 + sil.wing * 0.06), ww = w * (0.66 + sil.wing * 0.14);
    for (const s of [-1, 1]) p.poly([[x + s * w * 0.18 + lean, yBottom - h * 0.62], [x + s * w * 0.22 + lean, wy + h * 0.05], [x + s * w * 0.27 + lean, wy + h * 0.05], [x + s * w * 0.24 + lean, yBottom - h * 0.62]], 0x14161c, 1);
    p.poly([[x - ww / 2 + lean, wy + h * 0.06], [x - ww / 2 + w * 0.03 + lean, wy], [x + ww / 2 - w * 0.03 + lean, wy], [x + ww / 2 + lean, wy + h * 0.06]], 0x1b1e26, 1);
    p.poly([[x - ww / 2 + lean, wy + h * 0.06], [x - ww / 2 + w * 0.03 + lean, wy], [x - ww * 0.1 + lean, wy], [x - ww * 0.12 + lean, wy + h * 0.06]], 0x2a2f3a, 1);
    for (const s of [-1, 1]) p.rrect(x + s * ww / 2 - w * 0.012 + lean, wy - h * 0.05, w * 0.024, h * 0.16, w * 0.008, dark, 1);
  }
  drawBrakeLights(p, x + lean * 0.4, yBottom - h * 0.5, w, !!opts.braking, !!opts.night);
  // Number plate
  if (w > 60) { p.rrect(x - w * 0.09, yBottom - h * 0.36, w * 0.18, h * 0.11, 3, 0xf2f2f2, 1); p.text(opts.plate || "APX·GP", x, yBottom - h * 0.345, Math.max(7, w * 0.045), 0x14161c, "center", "800"); }
  if (opts.damage > 35 && w > 90) { p.ellipse(x + w * 0.18, yBottom - h * 0.62, w * 0.1, h * 0.07, 0x22242c, 0.5); }
  return { width: w, height: h };
}
