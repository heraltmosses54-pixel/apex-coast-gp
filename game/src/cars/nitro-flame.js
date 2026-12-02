// Nitro exhaust flames: layered blue-orange cones that flicker with time.
export function drawNitroFlames(p, x, y, w, time, strength) {
  for (const s of [-1, 1]) {
    const ex = x + s * w * 0.22;
    const len = w * (0.34 + 0.1 * Math.sin(time * 47 + s * 2)) * strength;
    p.poly([[ex - w * 0.045, y], [ex + w * 0.045, y], [ex, y + len]], 0xff8a3d, 0.85);
    p.poly([[ex - w * 0.03, y], [ex + w * 0.03, y], [ex, y + len * 0.72]], 0x39d5f0, 0.95);
    p.poly([[ex - w * 0.015, y], [ex + w * 0.015, y], [ex, y + len * 0.42]], 0xffffff, 0.95);
  }
}
