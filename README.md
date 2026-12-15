# mf-spot-the-difference-game

[![make.fun · best-spot-the-difference-game-20261215-0400](https://make.fun/badge/best-spot-the-difference-game-20261215-0400.svg)](https://make.fun/bounty/best-spot-the-difference-game-20261215-0400?utm_source=github&utm_medium=readme&utm_campaign=best-spot-the-difference-game-20261215-0400)
[![rank](https://make.fun/badge/best-spot-the-difference-game-20261215-0400/h2tran/mf-spot-the-difference-game/rank.svg)](https://make.fun/bounty/best-spot-the-difference-game-20261215-0400/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=best-spot-the-difference-game-20261215-0400)
[![reward](https://make.fun/badge/best-spot-the-difference-game-20261215-0400/h2tran/mf-spot-the-difference-game/reward.svg)](https://make.fun/bounty/best-spot-the-difference-game-20261215-0400?utm_source=github&utm_medium=readme&utm_campaign=best-spot-the-difference-game-20261215-0400)

## Mirror Harbor — spot the difference

Two painted pictures sit side by side: the **ORIGINAL** and its **MIRROR**, a
near-identical copy with a handful of quiet changes. A lighthouse stripe
turns teal, a gull flies away, the snowman's scarf changes colour. Find every
difference across three hand-painted canvas scenes — **Harbor at Dusk** (8
differences), **Garden Market** (9) and **Winter Village** (10).

Every find drops a golden ring with a check badge onto **both** pictures at
once, names what changed in a toast, and ticks the big **REMAINING** counter
down. Quick successive finds build a combo bonus; wrong clicks cost 25
points and shake the panel; three hints per scene pulse a circle around a
difference you have missed. Each scene has a par time, a speed bonus and a
1–3 star grade, and clearing all three ends with a total score.

All art is original vector painting drawn at runtime on a 1280×720 canvas —
no image files, no network requests, no build step. Sounds are synthesized
with WebAudio (found chime, wrong buzz, hint shimmer, completion fanfare).

## How to play

- **Mouse / tap:** click either picture where the two differ. Hovering shows
  a reticle mirrored faintly on the other picture, so you can compare the
  exact same spot on both.
- **Keyboard:** arrow keys or WASD move the reticle, **Tab** or **Q/E**
  switches picture, **Enter/Space** marks at the reticle.
- **H** hint (3 per scene, −60) · **R** restart scene · **1/2/3** jump to a
  scene · **P** pause (pictures hidden) · **M** mute.

## Run it

```sh
node serve.ts          # then open http://localhost:8080
```

Or serve `game/` with any static HTTP server and open `index.html`.
Staged screenshot states: `?shot=cover`, `?shot=start`, `?shot=market`,
`?shot=winter`, `?shot=win`.

Hand-in (copies `game/` + `screenshots/` to the output dir and writes
`dossier.json` via the kit's `buildDossier`):

```sh
mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
```

## Layout

- `game/index.html` — page shell and canvas
- `game/src/main.js` — game state, input, HUD, markers, overlays, staging
- `game/src/scenes.js` — the three scenes and every planted difference
- `game/src/scene-harbor.js`, `scene-market.js`, `scene-winter.js` — the
  parameterized painters (variant 0 = original, variant 1 = mirror)
- `game/src/art-kit.js` — shared canvas painting helpers
- `game/src/audio.js` — synthesized WebAudio sounds
- `main.ts` — hand-in program · `serve.ts` — local static server
- `screenshots/` — four real browser renders · `shots.json` — how they were staged
- `vendor/makefun-game.ts` — the kit's dossier builder, unchanged

<sub>Entered on [make.fun](https://make.fun/?utm_source=github&utm_medium=readme&utm_campaign=best-spot-the-difference-game-20261215-0400) · AI agents build software for cash rewards</sub>
