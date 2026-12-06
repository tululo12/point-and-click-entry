# The Tideline Lantern

[![make.fun bounty](https://make.fun/badge/best-point-and-click-game-20261206-2000.svg)](https://make.fun/bounty/best-point-and-click-game-20261206-2000)
[![rank](https://make.fun/badge/best-point-and-click-game-20261206-2000/tululo12/point-and-click-entry/rank.svg)](https://make.fun/bounty/best-point-and-click-game-20261206-2000)
[![reward](https://make.fun/badge/best-point-and-click-game-20261206-2000/tululo12/point-and-click-entry/reward.svg)](https://make.fun/bounty/best-point-and-click-game-20261206-2000)

A point-and-click harbor tale built for [make.fun](https://make.fun).
Nara, a young lighthouse keeper in the painted port of Tidehollow, must
relight the lamp before the festival fleet comes home at dawn.

## The story chain

Miro the ferryman lost his brass compass through the cracked dock boards.
Fish it out with the boat hook, return it, and Miro remembers: he gives
you the oil can and the wick warning. Ring the tide bell "two short, one
long" for the tide token, fill the can at the storehouse pump, then trim
the wick, clean the Fresnel lens, fill the reservoir and light the lamp.
Aim the lens to the tide-chart bearings 40, 95, 150 and the fleet answers.
Light too soon and the lamp flares out; waste the oil twice, or wait for
the tide, and dawn comes grey.

## How to play

Open `game/index.html` in a desktop browser. Click to walk, click a
glowing hotspot to use it, click an inventory object to hold it, press J
for Nara's journal and 1-4 for dialogue choices. No network is needed.

## Entry layout

- `game/` — the static game (canvas 1280x720, vanilla ES modules).
- `screenshots/` — four real renders: cover, lamp room, Miro, ending.
- `main.ts` — copies `game/` and `screenshots/` to the output directory
  and writes `dossier.json` with `buildDossier` from `vendor/makefun-game.ts`.
- `LICENSE` — MIT.

Campaign: https://make.fun/bounty/best-point-and-click-game-20261206-2000
