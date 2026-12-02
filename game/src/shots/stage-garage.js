// Garage staging: a progressed profile so tuning, paint and locks all show.
import { defaultProfile } from "../core/storage.js";
export function stageGarageProfile() {
  const profile = defaultProfile();
  profile.money = 18400; profile.owned = [0, 1]; profile.carIndex = 1; profile.paint = 0;
  profile.tuning = { engine: 2, tyres: 2, nitro: 1 };
  profile.points = 47; profile.wins = 3;
  profile.bestLaps = { "sunset-coast": 75.412, "neon-city": 78.907 };
  return profile;
}
