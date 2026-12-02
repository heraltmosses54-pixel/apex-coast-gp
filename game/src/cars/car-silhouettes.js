// Six distinct rear silhouettes: width, roof, wing and diffuser shapes.
export const SILHOUETTES = [
  { width: 1.0, height: 0.46, roof: 0.58, wing: 0.0, diffuser: 0.5 },
  { width: 1.04, height: 0.44, roof: 0.54, wing: 0.35, diffuser: 0.6 },
  { width: 1.06, height: 0.43, roof: 0.52, wing: 0.55, diffuser: 0.7 },
  { width: 1.1, height: 0.42, roof: 0.5, wing: 0.8, diffuser: 0.85 },
  { width: 1.12, height: 0.41, roof: 0.47, wing: 1.0, diffuser: 0.95 },
  { width: 1.16, height: 0.4, roof: 0.44, wing: 1.15, diffuser: 1.0 },
];
export function silhouetteOf(index) { return SILHOUETTES[((index % 6) + 6) % 6]; }
