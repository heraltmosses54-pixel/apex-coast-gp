// Race-time, gap and money formatting for HUD and results.
export function formatLapTime(sec) {
  if (!isFinite(sec) || sec <= 0 || sec > 600) return "--:--.---";
  const m = Math.floor(sec / 60), s = sec - m * 60;
  return m + ":" + s.toFixed(3).padStart(6, "0");
}
export function formatGap(sec) { return (sec >= 0 ? "+" : "") + sec.toFixed(3); }
export function formatMoney(n) { return "◉ " + Math.round(n).toLocaleString("en-US"); }
export function formatInt(n) { return Math.round(n).toLocaleString("en-US"); }
