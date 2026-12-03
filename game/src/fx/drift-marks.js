// Tyre marks, smoke and chain-tier sparks that make a drift read in a
// still frame. Spark colour rises with the chain multiplier, so the
// risk/reward state is visible at the tyres, not only in the HUD.
import { CHAIN_COLORS } from "../core/colors.js";

function driftSide(race) {
  const pl = race.player;
  if (!pl.drifting || Math.abs(pl.driftAngle) < 0.12) return 0;
  return Math.sign(pl.driftAngle);
}

export function drawDriftMarks(p, race, hero) {
  const side = driftSide(race);
  if (!side) return;
  const strength = Math.min(1, Math.abs(race.player.driftAngle) / 0.55);
  for (const s of [-1, 1]) {
    const tx = hero.x + s * hero.w * 0.42;
    const ty = hero.y - 3;
    for (let i = 0; i < 3; i++) {
      const back = 84 + i * 58;
      const drop = 16 + i * 12;
      const width = 14 - i * 2.5;
      p.poly([
        [tx - width, ty],
        [tx + width, ty],
        [tx - side * back + width * 0.55, ty + drop],
        [tx - side * back - width * 0.55, ty + drop],
      ], 0x090b10, (0.42 - i * 0.09) * strength);
    }
  }
}

export function drawDriftSmokeTrail(p, race, hero) {
  const side = driftSide(race);
  if (!side) return;
  const pl = race.player;
  const strength = Math.min(1, Math.abs(pl.driftAngle) / 0.55);
  const spark = CHAIN_COLORS[Math.min(CHAIN_COLORS.length - 1, Math.max(0, pl.chainMult - 1))];
  for (const s of [-1, 1]) {
    const tx = hero.x + s * hero.w * 0.42;
    const ty = hero.y - 4;
    for (let i = 0; i < 6; i++) {
      const t = i / 5;
      p.ellipse(
        tx - side * (16 + t * 132),
        ty - 4 - t * 28,
        20 + t * 38,
        11 + t * 18,
        0xe8eef7,
        (0.38 - t * 0.2) * strength,
      );
    }
    for (let i = 0; i < 9; i++) {
      const t = i / 8;
      const sx = tx - side * (10 + t * 118);
      const sy = ty - 2 - t * 20 - ((i * 17) % 13);
      p.line(sx, sy, sx - side * (12 + t * 18), sy + 3 + t * 5,
        Math.max(2, 4.5 - t * 2), spark, (0.95 - t * 0.45) * strength);
      p.circle(sx, sy, Math.max(1.6, 3.6 - t * 1.6), spark, 0.95 * strength);
    }
  }
}
