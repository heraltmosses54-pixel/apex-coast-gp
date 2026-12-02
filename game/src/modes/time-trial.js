// Time Trial rules: no rivals, ghost of your best lap, prize for beating it.
export function timeTrialRewards(beatGhost, bestLap) {
  return { points: beatGhost ? 15 : 6, prize: beatGhost ? 5000 : 1800, bestLap };
}
