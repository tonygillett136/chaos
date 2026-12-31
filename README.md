# Chaos

A modern successor, in the browser, to *James Gleick's CHAOS: The Software* (Autodesk, 1991) by Josh Gordon, Rudy Rucker and John Walker. Its six programs are rebuilt from their mathematics as six worlds of coloured grains.

**This is work in progress.** All six worlds run, but they are still being reviewed and changed.

![The six worlds](pictures/six_worlds.jpg)

| Key | World | What it shows |
|---|---|---|
| 1 | Magnets | A pendulum over magnets, and how nearly the same start ends elsewhere |
| 2 | Toy Universes | Cellular automata as ripples and spirals of sand |
| 3 | Attractors | A butterfly of dust that pours its own bifurcation tree |
| 4 | Mandelbrot | A long fall into the edge, until the same shape comes back |
| 5 | Chaos Game | Random leaps that build a fern |
| 6 | Forgeries | Rain cutting valleys into smooth dunes |

![Mandelbrot, left alone for two minutes](pictures/mandelbrot_opening.jpg)

More pictures are in `pictures/`.

## Run it

It needs a browser with WebGPU and Python 3. There is nothing to build.

    python3 tools/serve.py

Then open http://127.0.0.1:8798/app/index.html and press 1 to 6.

So far it has been developed and tested only in Chrome on an Apple M4 Mac. It has not been tried on a real phone, in Safari or in Firefox.

## What is here

- `app/`: the worlds, the shared engine and the tests
- `design/`, `research/`, `worlds/`: the design, its sources, and notes for each world
- `review_board/`: critical reviews, written by AI agents in set roles, not by outside experts
- `prototypes/`, `bench/`: early trials and measurements
- `DEVLOG.md`: the build log, including what went wrong

The code, notes and reviews were written largely by Claude (Anthropic) agents, directed by the repository's owner.

Raw timing files, and working screenshots and films (about 2.6 GB), are left out, so some notes name files that are not here. The 1991 files are left out too; get them from [rudyrucker/chaos](https://github.com/rudyrucker/chaos). The browser tests look for `playwright-core` at a path on the development machine, set in `app/tests/ui/lib.mjs` and some other test files.

## Licence and credits

GNU General Public License, version 3: see `LICENSE`. The 1991 program was released under the same licence.

`app/src/worlds/pendulum/x1991/data91.js` contains fixed data from the 1991 release: palette, icons, layouts and letter shapes. The letter shapes come from `SYSTEM72.FNT`, a font that came with MetaWINDOW, and whether the 1991 release's licence covers them has not been settled.

The sixth world takes its title from the 1991 program. Richard F. Voss wrote "Random Fractal Forgeries" (in *Fundamental Algorithms for Computer Graphics*, Springer, 1985, pp. 805–835).

This project is not affiliated with Autodesk, James Gleick or the original authors.
