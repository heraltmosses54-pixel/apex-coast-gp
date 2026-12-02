// Checkered finish gantry with banner, flags and start-light tree.
export function drawGantry(p, x, y, w, track, countdown, time) {
  const h = w * 0.52, top = y - h;
  for (const s of [-1, 1]) {
    p.rrect(x + s * w * 0.56 - w * 0.022, top, w * 0.044, h, w * 0.01, 0x232838, 1);
    p.rrect(x + s * w * 0.56 - w * 0.022, top, w * 0.016, h, w * 0.008, 0x4a5878, 1);
  }
  // Truss beam
  p.rrect(x - w * 0.62, top - w * 0.02, w * 1.24, w * 0.15, w * 0.02, 0x141a2e, 1);
  for (let i = 0; i < 16; i++) for (let r = 0; r < 2; r++) {
    p.rect(x - w * 0.62 + i * w * 0.0775, top - w * 0.02 + r * w * 0.075, w * 0.0775, w * 0.075,
      (i + r) % 2 === 0 ? 0xf5f5f5 : 0x111318, 1);
  }
  p.rrect(x - w * 0.34, top + w * 0.145, w * 0.68, w * 0.11, w * 0.02, 0xd63a3a, 1);
  if (w > 130) p.text("APEX COAST GP", x, top + w * 0.165, Math.max(11, w * 0.062), 0xffffff, "center", "900");
  // Start lights hanging centre
  const lx = x, ly = top + w * 0.3;
  p.rrect(lx - w * 0.075, ly, w * 0.15, w * 0.2, w * 0.02, 0x0b1020, 0.95);
  const lit = countdown > 2.2 ? 1 : countdown > 1.4 ? 2 : countdown > 0.6 ? 3 : countdown > 0 ? 4 : 0;
  for (let i = 0; i < 4; i++) {
    const on = countdown > 0 ? i < lit : true;
    p.circle(lx - w * 0.038 + (i % 2) * w * 0.076, ly + w * 0.055 + Math.floor(i / 2) * w * 0.09, w * 0.028,
      countdown > 0 ? (on ? 0xff2233 : 0x4a1420) : 0x3ddc84, 1);
  }
  // Flags
  for (const s of [-1, 1]) {
    const fx = x + s * w * 0.56, wave = Math.sin(time * 6 + s) * w * 0.02;
    p.poly([[fx, top - w * 0.02], [fx + s * w * 0.13, top + w * 0.015 + wave], [fx, top + w * 0.06]], s < 0 ? 0xffc53d : 0x39d5f0, 1);
  }
}
