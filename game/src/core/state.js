// Top-level game state: screen routing, selections, profile, live race.
import { loadProfile } from "./storage.js";
export function createGameState() {
  return { screen: "title", profile: loadProfile(), modeIndex: 0, trackIndex: 0,
    race: null, paused: false, muted: false, time: 0, shot: null, hoverId: null };
}
export function goToScreen(state, screen) { state.screen = screen; state.paused = false; }
