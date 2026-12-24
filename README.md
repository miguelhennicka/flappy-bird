# SKY HOP — Pixel Bird Adventure

A mobile-first 2D pixel-art arcade game published with GitHub Pages.

## Play
https://miguelhennicka.github.io/flappy-bird/

## Controls
- Touch / click: flap
- Space / Arrow Up: flap
- Pause button: pause the run and open settings

## Features
- Original 4-frame bird sprite animation.
- Pixel-art sky, skyline, pipe atlas and ground tiles.
- Background skyline is rendered before obstacle pipes, so buildings never cover the pipes.
- Persistent best score.
- Coins earned by passing each pipe.
- 10 unlockable bird skins with individual pixel-art accessories.
- Skin purchase/equip flow with saved coin balance and owned skins.
- Settings for master volume, sound effects, chiptune music, vibration and performance mode.
- Responsive canvas and mobile touch controls.

## Project layout
- `assets/sprites`: bird, pipes and ground tile atlases.
- `assets/backgrounds`: sky and skyline art.
- `js/systems.js`: saved settings/profile and skin sprite composition.
- `js/game.js`: game loop, rendering, collisions, HUD, menus and shop.
- `index.html`: responsive interface and app shell.

## Local testing
Serve the repository root with any static HTTP server. The GitHub Actions workflow runs `node --check` on both JavaScript files before publishing.

## Art credits
See [assets/CREDITS.md](assets/CREDITS.md) for the source and license notes for the pixel-art asset pack.
