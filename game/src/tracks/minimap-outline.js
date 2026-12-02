// Integrate segment curves into a closed minimap outline + car dot positions.
export function buildMinimapOutline(segments) {
  let heading = 0, x = 0, y = 0; const pts = [];
  for (const seg of segments) {
    heading += seg.curve * 0.0016;
    x += Math.sin(heading); y -= Math.cos(heading);
    pts.push([x, y]);
  }
  // Pull the loop closed by distributing the closure error.
  const ex = pts[pts.length - 1][0] - pts[0][0], ey = pts[pts.length - 1][1] - pts[0][1];
  pts.forEach((p, i) => { const t = i / pts.length; p[0] -= ex * t; p[1] -= ey * t; });
  let minX = 1e9, maxX = -1e9, minY = 1e9, maxY = -1e9;
  pts.forEach(p => { minX = Math.min(minX, p[0]); maxX = Math.max(maxX, p[0]); minY = Math.min(minY, p[1]); maxY = Math.max(maxY, p[1]); });
  return { pts, minX, maxX, minY, maxY };
}
export function minimapPoint(outline, frac, cx, cy, w, h) {
  const i = Math.floor(((frac % 1) + 1) % 1 * outline.pts.length) % outline.pts.length;
  const p = outline.pts[i];
  const sx = w / Math.max(1, outline.maxX - outline.minX), sy = h / Math.max(1, outline.maxY - outline.minY);
  const s = Math.min(sx, sy);
  return [cx + (p[0] - (outline.minX + outline.maxX) / 2) * s, cy + (p[1] - (outline.minY + outline.maxY) / 2) * s];
}
