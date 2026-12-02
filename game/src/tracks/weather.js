// Per-track weather: grip factor, visibility, headlight and rain flags.
export function weatherFor(track) {
  return { grip: track.grip, rain: track.weather === "rain",
    night: track.weather === "night", sunset: track.weather === "sunset",
    fogDensity: track.weather === "rain" ? 0.55 : track.weather === "night" ? 0.4 : 0.3 };
}
