// Mouse driving: hold to throttle, pointer position steers. Keyboard
// input still wins for brake, drift and nitro, so both can be mixed.
import { clamp } from "../core/math.js";

export function mergeMouseDriving(input, mouse) {
  if (!mouse || !mouse.down) return input;
  return {
    ...input,
    throttle: true,
    steer: clamp((mouse.x - 640) / 250, -1, 1),
  };
}
