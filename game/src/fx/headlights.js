// Headlight cones + wet-road light pools on the night circuit.
export function drawHeadlights(p, race, carX, carY, carW) {
  if (!race.weather.night) return;
  for (const s of [-1, 1]) {
    const lx = carX + s * carW * 0.33, ly = carY - carW * 0.3;
    p.poly([[lx, ly], [640 + s * 300, 408], [640 + s * 60, 408]], 0xffe9a8, 0.1);
    p.ellipse(640 + s * 170, 452, 150, 26, 0xffe9a8, 0.1);
  }
  p.ellipse(carX, carY + 6, carW * 0.62, carW * 0.1, 0xff4fa3, 0.16);
  p.ellipse(carX, carY + 16, carW * 0.5, carW * 0.07, 0x39d5f0, 0.14);
}
export function drawRivalHeadlightGlow(p, x, y, w) {
  p.ellipse(x, y, w * 0.55, w * 0.1, 0xffe9a8, 0.2);
}
