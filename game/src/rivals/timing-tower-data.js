// Five-row broadcast timing tower window around the player.
import { gapSeconds } from "./positions.js";
export function timingTowerRows(field) {
  const me = field.findIndex(e => e.isPlayer);
  let start = Math.max(0, Math.min(me - 2, field.length - 5));
  return field.slice(start, start + 5).map(e => ({
    position: e.position, name: e.name, color: e.color, isPlayer: e.isPlayer,
    gap: e.position === 1 ? "LEADER" : "+" + gapSeconds(e, field[0]).toFixed(3),
  }));
}
