// Pseudo-3D projection: segments far-to-near with curve accumulation + hill clip.
import { SEGMENT_LENGTH, ROAD_HALF_WIDTH } from "../tracks/track-data.js";
export const DRAW_SEGMENTS = 78;
export function projectRoad(race, focal) {
  const p = race.player;
  const camZ = p.dist - 19;
  const baseIndex = Math.floor(((camZ % race.trackLength) + race.trackLength) % race.trackLength / SEGMENT_LENGTH);
  const baseSeg = race.segments[baseIndex];
  const camY = baseSeg.y1 + 5.2;
  const camX = p.x * ROAD_HALF_WIDTH * 0.62;
  const horizon = 392;
  const projected = [];
  let x = 0, dx = -(baseSeg.curve * ((camZ % SEGMENT_LENGTH) / SEGMENT_LENGTH)) * 0.01;
  let maxY = 720;
  for (let n = 0; n < DRAW_SEGMENTS; n++) {
    const seg = race.segments[(baseIndex + n) % race.segments.length];
    const looped = baseIndex + n >= race.segments.length;
    const z1 = seg.z + Math.floor(camZ / race.trackLength) * race.trackLength + (looped ? race.trackLength : 0);
    const dz1 = z1 - camZ, dz2 = dz1 + SEGMENT_LENGTH;
    const scale1 = focal / Math.max(4, dz1), scale2 = focal / Math.max(4, dz2);
    const x1 = 640 + scale1 * (x - camX);
    const y1 = horizon - scale1 * (seg.y1 - camY);
    x += dx; dx += seg.curve * 0.01;
    const x2 = 640 + scale2 * (x - camX);
    const y2 = horizon - scale2 * (seg.y2 - camY);
    const entry = { seg, n, dz: dz1, scale: scale1, x1, y1, x2, y2,
      w1: scale1 * ROAD_HALF_WIDTH, w2: scale2 * ROAD_HALF_WIDTH, clipY: maxY, visible: y2 < maxY && dz2 > 2 };
    if (y1 < maxY) maxY = y1;
    projected.push(entry);
  }
  return projected;
}
export function projectAtDistance(projected, race, dist) {
  // Interpolate screen position for a world distance ahead of the player.
  const rel = dist - race.player.dist;
  for (let i = 0; i < projected.length - 1; i++) {
    const a = projected[i], b = projected[i + 1];
    const relA = a.dz - 19, relB = b.dz - 19;
    if (rel >= relA && rel <= relB) {
      const t = (rel - relA) / Math.max(1, relB - relA);
      return { x: a.x1 + (b.x1 - a.x1) * t, y: a.y1 + (b.y1 - a.y1) * t,
        w: a.w1 + (b.w1 - a.w1) * t, scale: a.scale + (b.scale - a.scale) * t, clipY: a.clipY };
    }
  }
  return null;
}
