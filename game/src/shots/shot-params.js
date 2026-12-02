// Screenshot staging query params: ?shot=cover|garage|night|results&seed=N
export function parseShotParams(search) {
  const params = new URLSearchParams(search || "");
  const shot = params.get("shot");
  if (!["cover", "garage", "night", "results", "title", "tracks"].includes(shot)) return null;
  return { shot, seed: parseInt(params.get("seed") || "20261203", 10) || 20261203 };
}
