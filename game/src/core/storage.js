// Local progression save: money, owned cars, tuning, best laps, points.
const KEY = "apex-coast-gp-save-v1";
export function defaultProfile() {
  return { money: 18400, owned: [0, 1], carIndex: 1, paint: 0,
    tuning: { engine: 2, tyres: 2, nitro: 1 }, bestLaps: {}, points: 47, wins: 3, races: 9 };
}
export function loadProfile() {
  try {
    const raw = localStorage.getItem(KEY);
    if (raw) return Object.assign(defaultProfile(), JSON.parse(raw));
  } catch (e) { /* private mode: play unsaved */ }
  return defaultProfile();
}
export function saveProfile(profile) {
  try { localStorage.setItem(KEY, JSON.stringify(profile)); } catch (e) { /* unsaved */ }
}
