// Radial speed lines + FOV kick streaks under nitro boost.
export function drawSpeedLines(p, race, time) {
  const strength = race.fovKick;
  if (strength < 0.05) return;
  for (let i = 0; i < 22; i++) {
    const a = (i / 34) * Math.PI * 2 + Math.sin(i * 7.3) * 0.1;
    const r0 = 330 + ((i * 53 + time * 900) % 190);
    const len = 46 + strength * 90;
    const x1 = 640 + Math.cos(a) * r0 * 1.25, y1 = 380 + Math.sin(a) * r0 * 0.72;
    const x2 = 640 + Math.cos(a) * (r0 + len) * 1.25, y2 = 380 + Math.sin(a) * (r0 + len) * 0.72;
    p.line(x1, y1, x2, y2, 2.5, 0xffffff, strength * 0.3);
  }
}
