// Results: full 12-car classification, purple best lap, winnings, points.
import { COL } from "../core/colors.js";
import { formatLapTime, formatMoney, formatInt } from "../core/format.js";
import { damageStage } from "../sim/damage.js";
import { drawMenuBackdrop, drawScreenHeader } from "./menu-backdrop.js";
import { drawButton } from "../input/buttons.js";
import { TRACKS } from "../tracks/track-data.js";

export function buildClassification(race, rewards) {
  const entries = [{ name: "YOU", isPlayer: true, color: race.playerColor,
      finishTime: race.finishTime || race.time, bestLap: race.player.bestLap, dist: race.player.dist },
    ...race.rivals.map(r => ({ name: r.name, isPlayer: false, color: r.color,
      finishTime: r.finished ? r.finishTime : race.time + (race.laps * race.trackLength - r.dist) / Math.max(30, r.speed),
      bestLap: r.bestLap, dist: r.dist }))];
  entries.sort((a, b) => a.finishTime - b.finishTime);
  entries.forEach((e, i) => e.position = i + 1);
  const purple = entries.reduce((best, e) => e.bestLap < best.bestLap ? e : best, entries[0]);
  return { entries, purple, rewards };
}

export function drawResultsScreen(p, state, buttons, actions) {
  const race = state.race, result = state.result;
  drawMenuBackdrop(p, state.time, state.trackIndex);
  const me = result.entries.find(e => e.isPlayer);
  drawScreenHeader(p, "RESULTS — P" + me.position + "/12 · " + race.track.name,
    race.mode.name + " · " + race.laps + " laps · " + formatLapTime(race.finishTime));
  // Classification table
  p.usePanels(); p.rrect(40, 96, 760, 520, 16, COL.panel, 0.97);
  p.strokeRrect(40, 96, 760, 520, 16, 2, COL.panelEdge, 1); p.useScene();
  p.text("POS", 66, 112, 13, COL.dim, "left", "800");
  p.text("DRIVER", 130, 112, 13, COL.dim, "left", "800");
  p.text("TIME / GAP", 470, 112, 13, COL.dim, "right", "800");
  p.text("BEST LAP", 640, 112, 13, COL.dim, "right", "800");
  p.text("PTS", 756, 112, 13, COL.dim, "right", "800");
  const winner = result.entries[0];
  result.entries.forEach((e, i) => {
    const y = 140 + i * 39;
    if (e.isPlayer) p.rrect(54, y - 4, 732, 34, 8, 0x2a3a66, 1);
    if (i === 0) p.text("🏆", 96, y + 1, 17, COL.gold, "center", "900");
    p.text(e.position + "", 66, y + 2, 19, i < 3 ? COL.gold : COL.dim, "left", "900");
    p.rrect(112, y + 4, 12, 18, 3, e.color, 1);
    p.text(e.name, 134, y + 2, 19, e.isPlayer ? COL.gold : COL.ink, "left", "800");
    p.text(i === 0 ? formatLapTime(e.finishTime) : "+" + (e.finishTime - winner.finishTime).toFixed(3),
      470, y + 2, 17, COL.ink, "right", "700");
    const isPurple = e === result.purple;
    p.text(formatLapTime(e.bestLap) + (isPurple ? " ●" : ""), 640, y + 2, 17, isPurple ? COL.purple : COL.dim, "right", "800");
    p.text([25, 18, 15, 12, 10, 8, 6, 4, 2, 1, 0, 0][i] + "", 756, y + 2, 17, COL.dim, "right", "700");
  });
  // Rewards panel
  p.usePanels(); p.rrect(824, 96, 416, 520, 16, COL.panel, 0.97);
  p.strokeRrect(824, 96, 416, 520, 16, 2, COL.panelEdge, 1); p.useScene();
  const rows = [
    ["WINNINGS", formatMoney(result.rewards.prize), COL.gold],
    ["CHAMPIONSHIP POINTS", "+" + result.rewards.points + " pts", COL.cyan],
    ["YOUR BEST LAP", formatLapTime(race.player.bestLap), race.player.bestLap <= result.purple.bestLap ? COL.purple : COL.ink],
    ["PURPLE LAP", result.purple.name + " " + formatLapTime(result.purple.bestLap), COL.purple],
    ["DRIFT BANKED", formatInt(race.player.banked) + " pts", COL.magenta],
    ["DAMAGE REPORT", Math.round(race.player.damage) + "% · " + damageStage(race),
      race.player.damage >= 70 ? COL.red : race.player.damage >= 40 ? COL.orange :
      race.player.damage >= 15 ? COL.gold : COL.green],
    ["TOP SPEED REACHED", Math.round(race.topSpeedKmh || 0) + " km/h", COL.ink],
    ["OFF-LINE PICKUPS", (race.pickupsCollected || 0) + " collected", COL.cyan],
    ["BALANCE", formatMoney(state.profile.money), COL.gold],
  ];
  rows.forEach((row, i) => {
    const y = 120 + i * 47;
    p.text(row[0], 852, y, 12, COL.dim, "left", "800");
    p.text(row[1], 1212, y + 16, 22, row[2], "right", "900");
  });
  const nextTrack = TRACKS[(state.trackIndex + 1) % TRACKS.length];
  p.rrect(852, 548, 360, 48, 10, 0x16223f, 1);
  p.strokeRrect(852, 548, 360, 48, 10, 1.5, COL.panelEdge, 1);
  p.text("NEXT CHAMPIONSHIP RACE", 1032, 556, 11, COL.dim, "center", "800");
  p.text(nextTrack.name + " · " + nextTrack.weather.toUpperCase(), 1032, 574, 16, COL.cyan, "center", "900");
  if (race.mode.id === "drift") {
    p.text(result.rewards.hit ? "DRIFT TARGET SMASHED ✓" : "DRIFT TARGET MISSED — bank more chain",
      1032, 620, 14, result.rewards.hit ? COL.green : COL.orange, "center", "900");
  }
  drawButton(p, buttons, "results-again", 40, 640, 360, 56, "RACE AGAIN", { primary: true, onClick: actions.startRace });
  drawButton(p, buttons, "results-garage", 424, 640, 360, 56, "GARAGE", { onClick: actions.toGarage });
  drawButton(p, buttons, "results-title", 808, 640, 432, 56, "TITLE", { onClick: actions.toTitle });
}
