// Soft contact shadow grounding cars and roadside sprites.
export function drawContactShadow(p, x, y, w, alpha) {
  p.ellipse(x + w * 0.03, y, w * 0.52, w * 0.09, 0x000000, alpha === undefined ? 0.38 : alpha);
  p.ellipse(x, y, w * 0.42, w * 0.06, 0x000000, 0.3);
}
