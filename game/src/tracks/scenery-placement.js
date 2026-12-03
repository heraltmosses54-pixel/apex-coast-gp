// Dense roadside placement: sprites both sides every segment, a farther
// second row for depth, and chevrons on sharp curves. Filled terrain on
// both sides of the road instead of empty flat ground.
import { rngRange } from "../core/rng.js";
export function placeScenery(track, segments, rng) {
  segments.forEach((seg, i) => {
    if (i < 3) return;
    const pick = (n) => track.scenery[((n % track.scenery.length) + track.scenery.length) % track.scenery.length];
    // Near row: both sides, every segment, tight to the rumble strip.
    seg.sprites.push({ kind: pick(i), side: -1, offset: rngRange(rng, 1.28, 2.05), scale: rngRange(rng, 0.9, 1.35), seed: rng() });
    seg.sprites.push({ kind: pick(i + 3), side: 1, offset: rngRange(rng, 1.28, 2.15), scale: rngRange(rng, 0.9, 1.4), seed: rng() });
    // Far row: bigger silhouettes behind the near row so the sides of the
    // frame read as coast/city, not empty ground. Chevrons stay near-only.
    if (i % 3 === 0) {
      for (const side of [-1, 1]) {
        let kind = pick(i + (side < 0 ? 2 : 5));
        if (kind === "chevron") kind = pick(0);
        seg.sprites.push({ kind, side, offset: rngRange(rng, 3.0, 4.3), scale: rngRange(rng, 1.5, 2.05), seed: rng() });
      }
    }
    // Verge bushes (day tracks) fill the foreground ground between the
    // bigger sprites; the night city already fills its sides.
    if (track.weather !== "night") {
      for (const side of [-1, 1]) {
        seg.sprites.push({ kind: "bush", side, offset: rngRange(rng, 1.25, 1.7), scale: rngRange(rng, 0.45, 0.78), seed: rng() });
      }
    }
    if (Math.abs(seg.curve) > 3.4 && i % 2 === 0) {
      seg.sprites.push({ kind: "chevron", side: seg.curve > 0 ? -1 : 1, offset: 1.24, scale: 1, seed: rng(), dir: seg.curve > 0 ? 1 : -1 });
    }
    if (i % 45 === 22) seg.sprites.push({ kind: "banner", side: 0, offset: 0, scale: 1, seed: rng() });
  });
  // Braking boards before each sharp-corner entry: 150 / 100 / 50.
  // They make "brake early" visible and pair with the clean-apex reward.
  segments.forEach((seg, i) => {
    const prev = segments[(i - 1 + segments.length) % segments.length];
    if (Math.abs(seg.curve) < 3.8 || Math.abs(prev.curve) >= 3.8) return;
    const side = seg.curve > 0 ? -1 : 1;
    [[8, "150"], [5, "100"], [2, "50"]].forEach(([back, label]) => {
      const boardSeg = segments[(i - back + segments.length) % segments.length];
      boardSeg.sprites.push({ kind: "brake", side, offset: 1.22, scale: 0.92, seed: rng(), label });
    });
  });
}
