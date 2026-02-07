# Wanderer

A Three.js gravity sandbox with tidal interactions. Add planets, shape their motion, and watch orbital dynamics emerge in real time.

## Overview
Wanderer is a small 3D gravity sandbox inspired by the classic Ubuntu `planets` game. It focuses on hands-on experimentation: place bodies, tune time, and explore emergent motion, tides, and rotation.

## Features
- Real-time N-body simulation
- Tidal torques and rotational dynamics
- Deformable bodies (oblateness)
- Interactive placement workflow and camera controls
- Follow the system center of mass or a specific planet
- 8 preset systems

## Controls
- `E` Add planet
- `Q` Add random planet
- `Click` Delete planet
- `Alt+Click` Follow planet
- `WASD` Move camera
- `Alt+WASD` Rotate camera
- `Shift` Move fast
- `Mouse` Look around
- `Scroll` Zoom
- `Space` Pause/resume
- `T` Toggle trails
- `C` Slow down time
- `V` Speed up time
- `Alt+C` / `Alt+V` Reset time to 1x
- `F` Follow center of mass
- `R` Reset game
- `P` Wipe everything
- `M` Preset menu
- `H` Hide/show controls

## Run Locally
1. Start a local server:
   - `python3 -m http.server`
2. Open `http://localhost:8000` in your browser.

`index.html` uses ES modules and import maps, so a local server is recommended.

## Tech
- JavaScript
- Three.js (via CDN)
