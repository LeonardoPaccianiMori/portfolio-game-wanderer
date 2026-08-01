# Wanderer

Wanderer is a browser-based 3D gravity sandbox by Leonardo Pacciani-Mori. Drop
planets into a system, disturb their motion, and explore the orbital, rotational,
tidal, and collision behaviour that emerges.

- [Play Wanderer](https://leonardo.pm/wanderer/)
- [Read the project write-up](https://leonardo.pm/projects/wanderer/)

## What it includes

- Pairwise N-body gravity with kick-drift-kick leapfrog integration
- Approximate rotational dynamics, tidal torques, and deformable ellipsoids
- Momentum-preserving collision merging
- Interactive body placement, camera controls, trails, and follow modes
- Eight preset systems
- Procedurally generated reference markers for spatial orientation

## Run locally

No build step is required. Start any static file server from the repository
root, for example:

```bash
python3 -m http.server 8000
```

Then open <http://localhost:8000>. The app uses ES modules and an import map, so
opening `index.html` directly as a local file is not supported consistently by
browsers. An internet connection is required to load Three.js from jsDelivr.

## Controls

| Input | Action |
| --- | --- |
| `E` / `Q` | Add a configured / random planet |
| Click / Alt+Click | Delete / follow a planet |
| `WASD` / Alt+`WASD` | Move / rotate the camera |
| Shift / mouse / scroll | Move quickly / look / zoom |
| Space / `T` | Pause or resume / toggle trails |
| `C` / `V` | Slow down / speed up time |
| Alt+`C` or Alt+`V` | Reset time to 1x |
| `F` | Follow the centre of mass |
| `R` / `P` | Reset the preset / remove every body |
| `M` / `H` | Open presets / toggle the controls panel |

## Physics scope and limitations

Wanderer is an educational physics toy, not a validated astronomical simulator.
It uses dimensionless units and deliberately exaggerated visual/tidal effects.
The collision model merges overlapping bodies, the deformation and tidal models
are approximations, and numerical accuracy depends on the timestep and chosen
time scale. Results should not be used for scientific prediction.

The pure physics module has tests for vector operations, force symmetry, centre
of mass, collision conservation, and bounded leapfrog integration:

```bash
npm test
```

No package installation is required for the tests; they use Node.js's built-in
test runner.

## Technology and authorship

The game is written in JavaScript and uses Three.js 0.160.0. I designed and
directed the project as a rapid experiment in building an interactive game with
an AI coding agent, then reviewed, tested, and published the result. See
[THIRD_PARTY_NOTICES.md](THIRD_PARTY_NOTICES.md) for the Three.js notice.

## License

Wanderer is available under the [MIT License](LICENSE). Commercial and
non-commercial reuse are allowed, provided the copyright and license notices are
retained.
