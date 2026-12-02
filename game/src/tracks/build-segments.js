// Build eased curve/hill segments from a track's section list.
import { easeInOut } from "../core/math.js";
import { SEGMENT_LENGTH } from "./track-data.js";
import { placeScenery } from "./scenery-placement.js";
export function buildSegments(track, rng) {
  const segments = [];
  let y = 0;
  for (const [count, curve, hill] of track.sections) {
    const startY = y, endY = hill;
    for (let i = 0; i < count; i++) {
      const t = i / count;
      segments.push({ index: segments.length, curve: curve * Math.sin(Math.PI * Math.min(1, t * 1.15)),
        y1: easeInOut(startY, endY, t), y2: easeInOut(startY, endY, (i + 1) / count),
        z: segments.length * SEGMENT_LENGTH, sprites: [], gantry: false, finish: false });
    }
    y = endY;
  }
  // Close the loop smoothly back to start height.
  const n = segments.length;
  for (let i = 0; i < 10; i++) { const s = segments[n - 10 + i]; const t = (i + 1) / 10; s.y2 = easeInOut(s.y2, segments[0].y1, t); if (i < 9) segments[n - 9 + i].y1 = s.y2; }
  segments[0].finish = true; segments[0].gantry = true;
  segments[1].finish = true;
  placeScenery(track, segments, rng);
  return segments;
}
export function segmentAt(segments, dist) {
  const len = segments.length * SEGMENT_LENGTH;
  const d = ((dist % len) + len) % len;
  return segments[Math.floor(d / SEGMENT_LENGTH) % segments.length];
}
