// Three parallax layers: far mountains/city, mid hills, near treeline.
import { shade } from "../core/colors.js";
export function drawParallax(p, track, parallaxX) {
  const layers = [
    { base: 392, amp: 96, color: shade(track.sky[1], 0.75), shift: 14, seed: 3.1 },
    { base: 398, amp: 62, color: shade(track.groundA, 0.72), shift: 30, seed: 7.7 },
    { base: 404, amp: 34, color: shade(track.groundA, 0.9), shift: 58, seed: 12.3 },
  ];
  for (const L of layers) {
    const pts = [[0, 430]];
    for (let x = 0; x <= 1280; x += 64) {
      const y = L.base - Math.abs(Math.sin((x + parallaxX * L.shift) * 0.004 + L.seed)) * L.amp
        - Math.sin((x + parallaxX * L.shift) * 0.011 + L.seed * 2) * L.amp * 0.3;
      pts.push([x, y]);
    }
    pts.push([1280, 430]);
    p.poly(pts, L.color, 1);
  }
  if (track.weather === "night") {
    // Lit downtown towers behind the circuit.
    for (let i = 0; i < 16; i++) {
      const bx = i * 84 - (parallaxX * 22 % 84), bh = 90 + ((i * 47) % 130);
      p.rect(bx, 398 - bh, 62, bh, 0x0d1430, 1);
      for (let wy = 0; wy < bh - 18; wy += 15) for (let wx = 6; wx < 54; wx += 13) {
        if ((i * 31 + wy + wx) % 3 !== 0) p.rect(bx + wx, 398 - bh + 8 + wy, 6, 8, (i + wx) % 5 === 0 ? 0x39d5f0 : 0xffd98a, 0.85);
      }
    }
  }
}
