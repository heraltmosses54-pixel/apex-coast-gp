// Shared menu backdrop: sunset sky, parallax hills, road wedge, vignette.
import { drawSky } from "../road/sky.js";
import { drawParallax } from "../road/parallax.js";
import { drawVignette } from "../fx/vignette.js";
import { TRACKS } from "../tracks/track-data.js";
export function drawMenuBackdrop(p, time, trackIndex) {
  const track = TRACKS[trackIndex || 0];
  drawSky(p, track, time, 0.4);
  drawParallax(p, track, 0.4);
  p.rect(0, 404, 1280, 316, track.groundA, 1);
  p.poly([[430, 404], [850, 404], [1230, 720], [50, 720]], track.roadA, 1);
  p.poly([[430, 404], [462, 404], [190, 720], [50, 720]], track.rumbleB, 1);
  p.poly([[818, 404], [850, 404], [1230, 720], [1090, 720]], track.rumbleB, 1);
  for (let i = 0; i < 6; i++) {
    const y = 424 + i * i * 8.5, w = 4 + i * 3.4;
    p.poly([[640 - w, y], [640 + w, y], [640 + w * 1.5, y + 16 + i * 5], [640 - w * 1.5, y + 16 + i * 5]], 0xffffff, 0.8);
  }
  drawVignette(p, null);
}
export function drawScreenHeader(p, title, sub) {
  p.usePanels();
  p.rrect(18, 14, 1244, 64, 14, 0x0b1020, 0.9);
  p.strokeRrect(18, 14, 1244, 64, 14, 2, 0x3d5a80, 0.9);
  p.useScene();
  p.textShadow(title, 40, 24, 34, 0xffffff, "left", "900");
  if (sub) p.text(sub, 1240, 34, 17, 0xaebbd4, "right", "700");
}
