# raghav.kumar.singh, portfolio

Scroll to drive an EV through Raghav's projects, click things to make them react, or press Play to take the wheel. Arrow keys or the Next button move from stop to stop.

## See it on localhost

Double-click `start.command`, or run:

    node serve.mjs

It opens http://localhost:5173 (or the next free port). Nothing to install.

## Layout

The top level is the built site, so GitHub Pages and Vercel can serve it as it is. The code is in `source/`:

- `index.html`: all the text
- `src/themes.ts`: colour themes. Add one and it appears in the switcher.
- `src/world.ts`: the 3D world, one function per stop
- `src/places.ts`: fun set pieces (duck, rocket, Ferris wheel, chai stall, train, balloons)
- `src/playground.ts`: the drive-it-yourself park and its physics
- `src/sound.ts`: synthesised sound effects, off by default
- `src/main.ts`: scroll timeline, themes, controls, fallbacks

## Change something

    cd source
    npm install
    npm run dev
    npm run build     # writes source/dist/, then copy its contents to the top level

Needs Node 20.19+ or 22.12+.
