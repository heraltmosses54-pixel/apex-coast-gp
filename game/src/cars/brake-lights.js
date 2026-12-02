// Brake-light glow: bright core plus halo when braking.
export function drawBrakeLights(p, x, y, w, braking, night) {
  const glow = braking ? 0.55 : night ? 0.3 : 0.12;
  for (const s of [-1, 1]) {
    const lx = x + s * w * 0.33;
    p.ellipse(lx, y, w * 0.14, w * 0.055, 0xff2233, glow);
    p.rrect(lx - w * 0.085, y - w * 0.028, w * 0.17, w * 0.055, w * 0.02, braking ? 0xff5566 : 0xc81e2e, 1);
    p.rrect(lx - w * 0.085, y - w * 0.028, w * 0.17, w * 0.02, w * 0.01, 0xffd7db, braking ? 0.9 : 0.35);
  }
}
