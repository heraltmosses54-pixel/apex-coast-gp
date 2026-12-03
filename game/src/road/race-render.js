// Full race frame: sky, parallax, road, sprites, rivals, hero car, FX, HUD.
import { COL } from "../core/colors.js";
import { projectRoad, projectAtDistance } from "./projection.js";
import { drawSky } from "./sky.js";
import { drawParallax } from "./parallax.js";
import { drawRoad } from "./road-render.js";
import { drawFog } from "./fog.js";
import { drawRoadsideSprite } from "./roadside-sprites.js";
import { drawGantry } from "./gantry.js";
import { drawStartLights } from "./start-lights.js";
import { drawCar } from "../cars/car-render.js";
import { ghostAt } from "../modes/ghost.js";
import { drawParticles } from "../fx/particles.js";
import { drawDriftMarks, drawDriftSmokeTrail } from "../fx/drift-marks.js";
import { drawPickup } from "./pickup-render.js";
import { drawSpeedLines } from "../fx/speed-lines.js";
import { drawRain } from "../fx/rain.js";
import { drawHeadlights, drawRivalHeadlightGlow } from "../fx/headlights.js";
import { drawVignette } from "../fx/vignette.js";
import { shakeOffset } from "../fx/camera-shake.js";
import { drawPositionPanel } from "../hud/position-panel.js";
import { drawTimingTower } from "../hud/timing-tower.js";
import { drawMinimapPanel } from "../hud/minimap.js";
import { drawSpeedoPanel } from "../hud/speedo.js";
import { drawNitroBar } from "../hud/nitro-bar.js";
import { drawChainChip } from "../hud/chain-chip.js";
import { drawDriftPopup } from "../hud/drift-popup.js";
import { drawToast, drawCausalBanner } from "../hud/toasts.js";
import { drawControlHints } from "../hud/control-hints.js";

export function heroCarPlacement(race) {
  const p = race.player;
  return { x: 640 + p.x * 128, y: 648, w: 344 + race.fovKick * 24 };
}

export function drawRace(p, state) {
  const race = state.race, pl = race.player, time = state.time;
  const focal = 700 + race.fovKick * 110;
  const parallaxX = Math.sin(pl.dist * 0.0016) * 2 + pl.x * 0.6;
  drawSky(p, race.track, time, parallaxX);
  drawParallax(p, race.track, parallaxX);
  const projected = projectRoad(race, focal);
  drawRoad(p, race, projected);
  drawFog(p, race, projected);
  const hero = heroCarPlacement(race);
  drawHeadlights(p, race, hero.x, hero.y, hero.w);
  // World objects far-to-near.
  const drawables = [];
  const gantryNear = projected.some(e => e.visible && e.seg.gantry && e.dz < 210);
  for (const e of projected) {
    if (!e.visible) continue;
    for (const sprite of e.seg.sprites) {
      if (gantryNear && e.dz < 190 && (sprite.kind === "sign" || sprite.kind === "neon")) continue;
      if (sprite.kind === "banner") {
        if (gantryNear) continue; // never let a banner fragment cross the finish gantry
        drawables.push({ dz: e.dz, fn: () => drawOverheadBanner(p, e, race) });
      } else {
        const sx = e.x1 + sprite.side * sprite.offset * e.w1;
        const sw = Math.max(4, e.w1 * 0.6);
        if (sx < -260 || sx > 1540) continue;
        drawables.push({ dz: e.dz, fn: () => drawRoadsideSprite(p, sprite, sx, e.y1, sw, race.track, time) });
      }
    }
    if (e.seg.gantry && e.dz > 6) {
      // Gantry spans road + shoulders so the checkered beam reads large.
      drawables.push({ dz: e.dz, fn: () => drawGantry(p, e.x1, e.y1, e.w1 * 2.25, race.track, race.countdown, time) });
    }
  }
  const rivalViews = [];
  for (const rival of race.rivals) {
    const rel = rival.dist - pl.dist;
    if (rel < 3 || rel > 1250) continue;
    const proj = projectAtDistance(projected, race, rival.dist);
    if (!proj) continue;
    const cx = proj.x + rival.x * proj.w;
    const cw = Math.min(320, Math.max(10, proj.w * 0.82));
    rivalViews.push({ rival, rel, proj, cx, cw, labelY: proj.y - cw * 0.52, showLabel: cw > 54 });
  }
  // Nearest rival wins its name label; farther labels that would land on top
  // of it are dropped (their number plate still identifies the car).
  const placedLabels = [];
  for (const view of [...rivalViews].sort((a, b) => a.rel - b.rel)) {
    if (!view.showLabel) continue;
    if (placedLabels.some(label => Math.abs(label.cx - view.cx) < 78 && Math.abs(label.labelY - view.labelY) < 26)) {
      view.showLabel = false;
    } else placedLabels.push(view);
  }
  for (const { rival, rel, proj, cx, cw, labelY, showLabel } of rivalViews) {
    drawables.push({ dz: rel + 19, fn: () => {
      if (race.weather.night) drawRivalHeadlightGlow(p, cx, proj.y, cw);
      drawCar(p, cx, proj.y, cw, rival.color, { silhouette: rival.silhouette, braking: rival.braking,
        night: race.weather.night, lean: rival.lean, angle: rival.lean * 0.18,
        plate: showLabel ? "GP" : rival.name, time });
      if (showLabel) p.textShadow(rival.name, cx, labelY, Math.min(20, Math.max(11, cw * 0.11)), COL.ink, "center", "900");
    } });
  }
  for (const pickup of race.pickups || []) {
    if (pickup.collectedLap === pl.lap) continue;
    const lapDist = ((pl.dist % race.trackLength) + race.trackLength) % race.trackLength;
    let rel = pickup.dist - lapDist;
    if (rel < -race.trackLength / 2) rel += race.trackLength;
    if (rel < 8 || rel > 680) continue;
    const proj = projectAtDistance(projected, race, pl.dist + rel);
    if (!proj) continue;
    const cx = proj.x + pickup.lane * proj.w;
    const cw = Math.min(96, Math.max(14, proj.w * 0.44));
    drawables.push({ dz: rel + 8, fn: () => drawPickup(p, cx, proj.y, cw, pickup.kind, time) });
  }
  if (race.mode.id === "timetrial") {
    const ghost = ghostAt(race.ghost, ((pl.dist % race.trackLength) + race.trackLength) % race.trackLength);
    if (ghost) {
      const proj = projectAtDistance(projected, race, pl.dist + ((ghost.dist - (pl.dist % race.trackLength) + race.trackLength) % race.trackLength));
      if (proj) drawables.push({ dz: 60, fn: () => {
        drawCar(p, proj.x + ghost.x * proj.w, proj.y, Math.max(30, proj.w * 0.5), 0x9fd8ef, { silhouette: race.car.silhouette, plate: "GHOST" });
      } });
    }
  }
  drawables.sort((a, b) => b.dz - a.dz);
  for (const d of drawables) d.fn();
  // Hero car with shake.
  const [shx, shy] = shakeOffset(race, time);
  drawDriftMarks(p, race, hero);
  drawCar(p, hero.x + shx, hero.y + shy, hero.w, race.playerColor, {
    silhouette: race.car.silhouette, braking: state.inputBraking, night: race.weather.night,
    lean: pl.driftAngle * 1.6 + pl.steer * 0.35, angle: pl.driftAngle * 0.42,
    flame: pl.boosting ? 1 : 0, damage: pl.damage, plate: "APX·GP", time,
  });
  drawParticles(p, race);
  drawDriftSmokeTrail(p, race, hero);
  drawSpeedLines(p, race, time);
  drawRain(p, race, time);
  drawVignette(p, race);
  // HUD
  drawCausalBanner(p, race);
  drawPositionPanel(p, race);
  drawTimingTower(p, race);
  drawMinimapPanel(p, race);
  drawSpeedoPanel(p, race);
  drawNitroBar(p, race);
  drawChainChip(p, race);
  drawDriftPopup(p, race, hero.x, hero.y);
  drawToast(p, race);
  drawControlHints(p);
  drawStartLights(p, race);
  if (race.finished) p.textShadow("🏁 FINISH P" + race.position + "/12", 640, 210, 54, COL.gold, "center", "900");
}
function drawOverheadBanner(p, e, race) {
  const w = e.w1 * 1.05, h = Math.max(8, w * 0.16), y = e.y1 - w * 0.62;
  // Too far away to carry readable text, the banner is just a blank black
  // slab floating over the rivals — skip it until it can be read. Too
  // close (passing overhead) it balloons across the whole frame — skip
  // that too; it reads in the window between.
  if (w < 170 || w > 560) return;
  for (const s of [-1, 1]) p.rrect(e.x1 + s * w * 0.56 - 3, y, 6, w * 0.62, 2, 0x232838, 1);
  p.rrect(e.x1 - w * 0.62, y, w * 1.24, h, 4, 0x141a2e, 0.95);
  p.text(race.track.name + " · APEX COAST GP", e.x1, y + h * 0.22, Math.max(11, h * 0.52), COL.cyan, "center", "900");
}
