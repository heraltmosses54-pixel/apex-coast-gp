// Small numeric helpers shared by physics, projection and HUD.
export const clamp = (v, lo, hi) => v < lo ? lo : v > hi ? hi : v;
export const lerp = (a, b, t) => a + (b - a) * t;
export const easeInOut = (a, b, t) => lerp(a, b, t * t * (3 - 2 * t));
export const wrapDistance = (d, len) => ((d % len) + len) % len;
export const approach = (v, target, step) => v < target ? Math.min(target, v + step) : Math.max(target, v - step);
export const sign = (v) => v < 0 ? -1 : 1;
