// Track select: 3 cards with minimap outline, length, corners, best lap.
import { COL } from "../core/colors.js";
import { TRACKS, trackLengthMeters } from "../tracks/track-data.js";
import { buildSegments } from "../tracks/build-segments.js";
import { buildMinimapOutline, minimapPoint } from "../tracks/minimap-outline.js";
import { makeRng } from "../core/rng.js";
import { formatLapTime } from "../core/format.js";
import { drawMenuBackdrop, drawScreenHeader } from "./menu-backdrop.js";
import { drawButton } from "../input/buttons.js";

const OUTLINES = TRACKS.map((t, i) => buildMinimapOutline(buildSegments(t, makeRng(99 + i))));
const WEATHER_LABEL = { sunset: "☀ SUNSET · dry grip", night: "☾ NIGHT · wet neon", rain: "☂ RAIN · low grip" };

export function drawTrackSelect(p, state, buttons, actions) {
  drawMenuBackdrop(p, state.time, state.trackIndex);
  drawScreenHeader(p, "CHOOSE TRACK — " + actions.modeName(), "3 tracks · " + actions.modeLaps() + " laps · 12-car field");
  TRACKS.forEach((track, i) => {
    const x = 40 + i * 416, y = 104, w = 384, h = 452;
    const selected = state.trackIndex === i;
    p.usePanels();
    p.rrect(x, y, w, h, 16, selected ? 0x1b2a52 : COL.panel, 0.94);
    p.strokeRrect(x, y, w, h, 16, selected ? 3 : 2, selected ? COL.gold : COL.panelEdge, 1);
    p.useScene();
    // Sky strip
    for (let b = 0; b < 8; b++) p.rect(x + 14, y + 14 + b * 9, w - 28, 10, track.sky[Math.min(3, Math.floor(b / 2))], 1);
    p.circle(x + w - 70, y + 52, 22, track.sun, 0.95);
    p.textShadow(track.name, x + w / 2, y + 96, 29, COL.ink, "center", "900");
    p.text(track.sub, x + w / 2, y + 132, 14.5, COL.dim, "center", "700");
    // Minimap outline
    const cx = x + w / 2, cy = y + 248;
    const pts = [];
    for (let k = 0; k <= 64; k++) pts.push(minimapPoint(OUTLINES[i], k / 64, cx, cy, 250, 150));
    for (let k = 0; k < pts.length - 1; k++) p.line(pts[k][0], pts[k][1], pts[k + 1][0], pts[k + 1][1], 9, 0x39466e, 1);
    for (let k = 0; k < pts.length - 1; k++) p.line(pts[k][0], pts[k][1], pts[k + 1][0], pts[k + 1][1], 4, COL.cyan, 1);
    const start = minimapPoint(OUTLINES[i], 0, cx, cy, 250, 150);
    p.rrect(start[0] - 7, start[1] - 7, 14, 14, 2, 0xffffff, 1);
    p.rrect(start[0] - 7, start[1] - 7, 7, 7, 1, 0x111318, 1);
    p.rrect(start[0], start[1], 7, 7, 1, 0x111318, 1);
    const best = state.profile.bestLaps[track.id];
    const rows = [
      ["LENGTH", (trackLengthMeters(track) / 1000).toFixed(2) + " km"],
      ["CORNERS", track.corners + ""],
      ["CONDITIONS", WEATHER_LABEL[track.weather]],
      ["YOUR BEST LAP", best ? formatLapTime(best) : "— set one —"],
    ];
    rows.forEach((row, r) => {
      const ry = y + 342 + r * 27;
      p.text(row[0], x + 26, ry, 13, COL.dim, "left", "800");
      p.text(row[1], x + w - 26, ry, 15, COL.ink, "right", "800");
    });
    buttons.add("track-" + i, x, y, w, h, () => { state.trackIndex = i; });
  });
  drawButton(p, buttons, "tracks-back", 40, 592, 200, 56, "← GARAGE", { onClick: actions.toGarage });
  drawButton(p, buttons, "tracks-start", 440, 592, 400, 56, "START RACE ▶", { primary: true, size: 24, onClick: actions.startRace });
  drawButton(p, buttons, "tracks-mode", 880, 592, 360, 56, "MODE: " + actions.modeName(), { onClick: actions.cycleMode });
}
