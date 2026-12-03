// Application shell: screens, race lifecycle, rewards, input, audio, shots.
import { createGameState, goToScreen } from "./core/state.js";
import { Painter } from "./core/painter.js";
import { FixedStepLoop } from "./core/loop.js";
import { saveProfile } from "./core/storage.js";
import { TRACKS } from "./tracks/track-data.js";
import { CARS } from "./cars/car-data.js";
import { paintColor } from "./cars/paint.js";
import { MODES } from "./modes/mode-data.js";
import { circuitRewards } from "./modes/circuit.js";
import { timeTrialRewards } from "./modes/time-trial.js";
import { driftAttackRewards } from "./modes/drift-attack.js";
import { createRace, stepRace } from "./sim/race-sim.js";
import { drawRace, heroCarPlacement } from "./road/race-render.js";
import { drawTitleScreen } from "./screens/title-screen.js";
import { drawTrackSelect } from "./screens/track-select.js";
import { drawResultsScreen, buildClassification } from "./screens/results-screen.js";
import { drawPauseOverlay } from "./screens/pause-overlay.js";
import { drawGarageScreen } from "./garage/garage-screen.js";
import { KeyboardInput } from "./input/keyboard.js";
import { ButtonRegistry } from "./input/buttons.js";
import { attachMouse } from "./input/mouse.js";
import { mergeMouseDriving } from "./input/mouse-driving.js";
import { AudioEngine } from "./audio/audio-engine.js";
import { updateEngineSound } from "./audio/engine-sound.js";
import { playQueuedSfx, driftSfx } from "./audio/sfx.js";
import { updateParticles } from "./fx/particles.js";
import { emitDriftSmoke, emitHoodSmoke, emitVentSteam } from "./fx/smoke.js";
import { emitChainSparks } from "./fx/sparks.js";
import { emitRainSpray } from "./fx/rain.js";
import { parseShotParams } from "./shots/shot-params.js";
import { stageCoverRace } from "./shots/stage-cover.js";
import { stageNightRace } from "./shots/stage-night.js";
import { stageResultsRace } from "./shots/stage-results.js";
import { stageGarageProfile } from "./shots/stage-garage.js";

export async function startApp() {
  const state = createGameState();
  const buttons = new ButtonRegistry();
  const audio = new AudioEngine();
  let painter = null, canvas = null;
  try {
    if (!window.PIXI) throw new Error("pixi missing");
    const app = new PIXI.Application();
    await app.init({ width: 1280, height: 720, background: 0x0b1020, antialias: true, preference: "webgl" });
    canvas = app.canvas;
    document.getElementById("game").appendChild(canvas);
    painter = new Painter(app, null);
  } catch (e) {
    canvas = document.createElement("canvas");
    canvas.width = 1280; canvas.height = 720;
    document.getElementById("game").appendChild(canvas);
    painter = new Painter(null, canvas.getContext("2d"));
  }
  canvas.style.width = "1280px"; canvas.style.height = "720px";

  const actions = {
    toTitle: () => goToScreen(state, "title"),
    toGarage: () => goToScreen(state, "garage"),
    toTracks: () => goToScreen(state, "tracks"),
    cycleMode: () => { state.modeIndex = (state.modeIndex + 1) % MODES.length; },
    modeName: () => MODES[state.modeIndex].name,
    modeLaps: () => MODES[state.modeIndex].laps,
    resume: () => { state.paused = false; },
    startRace: () => startRace(state, (Date.now() % 100000) + 7),
  };

  function startRace(st, seed) {
    const profile = st.profile;
    if (!profile.owned.includes(profile.carIndex)) profile.carIndex = profile.owned[0];
    st.race = createRace({ track: TRACKS[st.trackIndex], mode: MODES[st.modeIndex],
      car: CARS[profile.carIndex], tuning: profile.tuning,
      playerColor: paintColor(profile.paint), seed });
    st.race.topSpeedKmh = 0;
    st.result = null; st.rewardApplied = false; st.finishTimer = 0;
    goToScreen(st, "race");
  }

  function finishRace(st) {
    const race = st.race;
    let rewards;
    if (race.mode.id === "circuit") rewards = circuitRewards(race.position);
    else if (race.mode.id === "timetrial") rewards = timeTrialRewards(race.player.bestLap < (st.profile.bestLaps[race.track.id] || 1e9), race.player.bestLap);
    else rewards = driftAttackRewards(race.player.banked);
    st.result = buildClassification(race, rewards);
    if (!st.rewardApplied && !st.shot) {
      st.rewardApplied = true;
      st.profile.money += rewards.prize;
      st.profile.points += rewards.points;
      st.profile.races++;
      if (race.position === 1) st.profile.wins++;
      const prev = st.profile.bestLaps[race.track.id];
      if (!prev || race.player.bestLap < prev) st.profile.bestLaps[race.track.id] = race.player.bestLap;
      saveProfile(st.profile);
    }
    goToScreen(st, "results");
  }

  // Screenshot staging: real simulated states, frozen for the camera.
  const shot = parseShotParams(window.location.search);
  if (shot) {
    state.shot = shot;
    state.profile = stageGarageProfile();
    if (shot.shot === "garage") goToScreen(state, "garage");
    else if (shot.shot === "title") goToScreen(state, "title");
    else if (shot.shot === "tracks") goToScreen(state, "tracks");
    else {
      state.trackIndex = shot.shot === "night" ? 1 : 0;
      state.modeIndex = 0;
      startRace(state, shot.seed);
      if (shot.shot === "cover") stageCoverRace(state.race);
      else if (shot.shot === "night") stageNightRace(state.race);
      else if (shot.shot === "results") { stageResultsRace(state.race); finishRace(state); }
      state.frozen = shot.shot !== "results";
    }
    window.__apexShot = { shot: shot.shot, screen: state.screen,
      lap: state.race ? state.race.player.lap : null,
      position: state.race ? state.race.position : null,
      kmh: state.race ? Math.round(state.race.player.speed * 3.6) : null,
      nitro: state.race ? Math.round(state.race.player.nitro) : null };
  }

  const keyboard = new KeyboardInput((code) => {
    audio.ensureStarted();
    if (code === "KeyM") state.muted = audio.toggleMute();
    if (code === "KeyP" || code === "Escape") {
      if (state.screen === "race") state.paused = !state.paused;
    }
    if (code === "Enter") {
      if (state.screen === "title") actions.toTracks();
      else if (state.screen === "tracks") actions.startRace();
      else if (state.screen === "garage") actions.toTracks();
      else if (state.screen === "results") actions.startRace();
    }
    if (state.screen === "title" && code === "KeyG") actions.toGarage();
  });
  attachMouse(canvas, buttons, () => audio.ensureStarted());

  const loop = new FixedStepLoop(60);
  let last = performance.now(), emitAcc = 0;
  function frame(now) {
    requestAnimationFrame(frame);
    const dt = Math.min(0.1, (now - last) / 1000); last = now;
    state.time += dt;
    const racing = state.screen === "race" && state.race;
    if (racing && !state.paused && !state.frozen) {
      const input = mergeMouseDriving(keyboard.drivingInput(), buttons.mouse);
      state.inputBraking = input.brake;
      loop.advance(dt, (step) => stepRace(state.race, input, step));
      state.race.topSpeedKmh = Math.max(state.race.topSpeedKmh || 0, state.race.player.speed * 3.6);
      playQueuedSfx(audio, state.race);
      driftSfx(audio, state.race);
      if (state.race.finished) {
        state.finishTimer += dt;
        if (state.finishTimer > 2.6) finishRace(state);
      }
    }
    if (racing) {
      emitAcc += dt;
      const hero = heroCarPlacement(state.race);
      if (emitAcc > 0.03) {
        emitAcc = 0;
        if (state.race.player.drifting) { emitDriftSmoke(state.race, hero.x, hero.y, hero.w); emitChainSparks(state.race, hero.x, hero.y, hero.w); }
        emitHoodSmoke(state.race, hero.x, hero.y, hero.w);
        if (state.race.player.venting) emitVentSteam(state.race, hero.x, hero.y, hero.w);
        emitRainSpray(state.race, hero.x, hero.y, hero.w);
      }
      updateParticles(state.race, dt);
    }
    updateEngineSound(audio, state.race, racing && !state.paused && !state.frozen);
    buttons.beginFrame();
    painter.begin();
    if (state.screen === "title") drawTitleScreen(painter, state, buttons, actions);
    else if (state.screen === "garage") drawGarageScreen(painter, state, buttons, actions);
    else if (state.screen === "tracks") drawTrackSelect(painter, state, buttons, actions);
    else if (state.screen === "results") drawResultsScreen(painter, state, buttons, actions);
    else if (racing) {
      drawRace(painter, state);
      if (state.paused) drawPauseOverlay(painter, state, buttons, actions);
    }
    painter.end();
    buttons.dispatchClick();
  }
  requestAnimationFrame(frame);
  return state;
}
