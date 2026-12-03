[![Make.fun](https://make.fun/badge/best-racing-game-20261202-2000.svg)](https://make.fun/c/best-racing-game-20261202-2000)
[![Make.fun rank](https://make.fun/badge/best-racing-game-20261202-2000/heraltmosses54-pixel/apex-coast-gp/rank.svg)](https://make.fun/c/best-racing-game-20261202-2000)
[![Make.fun reward](https://make.fun/badge/best-racing-game-20261202-2000/heraltmosses54-pixel/apex-coast-gp/reward.svg)](https://make.fun/c/best-racing-game-20261202-2000)

# APEX COAST GP — drift, brake clean, take the off-line pickup: 3 tracks, 6 cars, 12-car fields, 3 modes, 12 pickups/lap, chain x5

A behind-car pseudo-3D circuit racer built with PixiJS. Drift, near-miss and
slipstream build a chain multiplier (x1–x5) and refill nitro; spend nitro to
boost past rivals, or hold it to vent and repair damage. Crashes lose the
unbanked chain and add damage, which caps nitro, pulls the steering and
smokes the hood. Bank the chain at each sector. Twelve off-line pickups per
lap bend the racing line for nitro or repairs, and braking early for a clean
apex pays nitro and chain on exit.

## Content

- **3 tracks** — Sunset Coast (sea, palms), Neon Night City (headlights, neon
  signs, wet reflections), Rainy Mountain (rain, low grip, pines and rocks)
- **6 garage cars** with stat bars, per-car traits, 10 paint colours and
  3 tuning sliders (engine / tyres / nitro) bought with race winnings
- **12-car fields** — 11 named AI rivals, live position, gap to the car
  ahead, five-row timing tower, minimap with live dots
- **3 modes** — Circuit GP (3 laps, championship points), Time Trial
  (ghost best lap), Drift Attack (60,000-point target)
- **12 pickups per lap** — off-line nitro canisters and repair kits;
  150/100/50 braking boards and a clean-apex reward for braking early
- Checkered finish gantry with start lights, full 12-car results
  classification with purple best lap, winnings and damage report
- WebAudio synth engine pitch by RPM, drift/boost/crash effects, mute toggle

## How to play

Serve the game folder and open it in a desktop browser:

```
node serve.ts
# open http://localhost:8080
```

Or open `game/index.html` directly — everything is static and offline
(PixiJS and pixi-filters are vendored under `game/vendor/`).

Controls: **↑/W** drive, **←/→** or **A/D** steer, **↓/S** brake,
**Shift/Space** nitro (tap to boost, hold to vent-repair), **Z** drift,
**P** pause, **M** mute. Hold the mouse to drive and steer by pointer
position. Menus, garage sliders and paint are clickable.

## Structure

The game's own source lives in `game/src/` split by domain — `road/`
(pseudo-3D projection, sky, parallax, gantry), `cars/`, `rivals/`, `sim/`
(chain, damage, nitro, drift, collisions, lap timing, autopilot), `hud/`,
`garage/`, `tracks/`, `modes/`, `audio/`, `input/`, `fx/`, `shots/`
(screenshot staging from real simulated race states) and `screens/`.
`main.ts` hands the entry in: it copies `game/` and `screenshots/` to the
output directory and writes `dossier.json`.

Screenshot staging: `game/index.html?shot=cover|garage|night|results&seed=N`
runs the simulation on autopilot to a real late-race state and freezes it.
