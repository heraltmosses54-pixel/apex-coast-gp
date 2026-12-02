// Shared palette: dark broadcast panels, chain spark colours, accents.
export const COL = {
  panel: 0x0b1020, panelEdge: 0x3d5a80, ink: 0xffffff, dim: 0xaebbd4,
  gold: 0xffc53d, cyan: 0x39d5f0, magenta: 0xff4fa3, purple: 0xb26bff,
  red: 0xff4757, green: 0x3ddc84, orange: 0xff8a3d, blue: 0x3d7bff,
};
export const CHAIN_COLORS = [0x39d5f0, 0x3d7bff, 0x3ddc84, 0xff8a3d, 0xff4fa3];
export function shade(hex, f) {
  const r = Math.min(255, ((hex >> 16) & 255) * f), g = Math.min(255, ((hex >> 8) & 255) * f), b = Math.min(255, (hex & 255) * f);
  return (r << 16) | (g << 8) | b;
}
export function mixColor(a, b, t) {
  const r = ((a >> 16) & 255) + (((b >> 16) & 255) - ((a >> 16) & 255)) * t;
  const g = ((a >> 8) & 255) + (((b >> 8) & 255) - ((a >> 8) & 255)) * t;
  const bl = (a & 255) + ((b & 255) - (a & 255)) * t;
  return (r << 16) | (g << 8) | bl;
}
