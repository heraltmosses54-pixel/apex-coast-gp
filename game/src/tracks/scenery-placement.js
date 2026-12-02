// Dense roadside placement: sprites both sides, chevrons on sharp curves.
import { rngRange } from "../core/rng.js";
export function placeScenery(track, segments, rng) {
  segments.forEach((seg, i) => {
    if (i < 3) return;
    const kind = track.scenery[i % track.scenery.length];
    if (i % 2 === 0) seg.sprites.push({ kind, side: -1, offset: rngRange(rng, 1.35, 2.4), scale: rngRange(rng, 0.85, 1.3), seed: rng() });
    if (i % 2 === 1 || i % 5 === 0) seg.sprites.push({ kind: track.scenery[(i + 3) % track.scenery.length], side: 1, offset: rngRange(rng, 1.35, 2.6), scale: rngRange(rng, 0.85, 1.35), seed: rng() });
    if (Math.abs(seg.curve) > 3.4 && i % 3 === 0) {
      seg.sprites.push({ kind: "chevron", side: seg.curve > 0 ? -1 : 1, offset: 1.28, scale: 1, seed: rng(), dir: seg.curve > 0 ? 1 : -1 });
    }
    if (i % 45 === 22) seg.sprites.push({ kind: "banner", side: 0, offset: 0, scale: 1, seed: rng() });
  });
}
