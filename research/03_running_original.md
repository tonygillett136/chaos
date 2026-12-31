# Running the original CHAOS (1991) and what it does

Captured 2026-12-30 on an Apple M4 Mac. Labels: **Seen** = in a capture I looked at. **Source** = read in the
1991 C source or a shipped file. **Inferred** = my reading, not tested.

## 1. How to run it

It runs in js-dos (DOSBox compiled to WASM, npm `emulators` 8.5.3) inside headless Chromium. No window, sound,
focus change or screen recorder. Every web request except the page's own files is blocked, and the DOS drive is an in-memory
copy, so nothing is written back.

```sh
cd /Volumes/SSD1/code/research/chaos/tools/original
./setup.sh /some/scratch/dir      # copies CHAOS there, npm-installs js-dos there, prints two exports
export CHAOS_WORK=... CHAOS_CHROME=...
./run_some.sh toyx_open gamex_modes   # named scenarios
./run_all.sh mandelx                  # everything with that prefix; no argument = all
python3 make_index.py                 # rebuild INDEX.tsv, report any PNG with no scenario
```

| File in `tools/original/` | Purpose |
|---|---|
| `chaos.mjs`, `page.html` | The driver. Reads a scenario, sends keys and mouse, writes raw PNGs |
| `scenarios/*.txt` | One step per line: `wait`, `key`, `load`, `mclick`, `shot`, `seq` |
| `logs/*.log` | Time of every keystroke and capture |
| `pngtool.mjs` | `sheet` makes contact sheets, `colours` lists exact colours |

It needs `playwright-core` from `galaxy_collisions/node_modules` and a Playwright headless Chromium. A clean `setup.sh`
directory reproduced `mandelx/default.png` byte for byte.

**DOSBox Staging** 0.83.1 also starts headless (`SDL_VIDEODRIVER=dummy`), but its autotype sends single keys only: no
Alt or Shift combinations, and no way found to trigger its own screenshot. I used it for nothing here.

### Speed

DOSBox speed is set in "cycles". Time-lapses use 20,000 unless named otherwise. The opening Mandelbrot finished between 8 and 9 s at
20,000 and between 24 and 27 s at 6,000, so the emulator tracks the setting. *Inferred:* 6,000 is roughly a 386/33 and 20,000 roughly a
486/33. Which PC the owner had matters more to the remembered pace than anything else here. Many stills use
60,000 to 200,000 to save time; the cycles column in the index says which.

### Input traps

- A file load is Alt+L, name, Enter, **Enter again**. The first Enter only commits the field.
- The Chaos Game may then show "Total weight is not 1.0". Any key clears it. Unnoticed, it swallows the next
  keystroke and the rest act as hotkeys.
- Mouse *movement* works only with `backend x` (DOSBox-X) and lands within about 35 px of the target. Read the real point from the
  status line.
- Magnets sits still until Enter releases the bob.
- Keys sent during the first sweep of the Logistic Map can be lost.

## 2. Screen modes and colours

| Screen | Mode | Colours |
|---|---|---|
| Start menu, Toy Universes | 640x350 | 16 |
| Mandelbrot, Magnets, Attractors, Chaos Game, Forgeries | 640x480 | 16 |
| Forgeries full-screen render | 320x200 | 256-colour mode; 57 to 200 used in the four captures |

PNGs are unscaled. 640x350 and 320x200 pixels are not square: stretch both to 4:3 for display.

Palettes are 6-bit VGA values in the shipped `.PAL` files. The capture is `(v<<2)|(v>>4)`, so 21, 42, 63 become `55`, `aa`, `ff`.
All 16 entries, in file order:

| File | Colours 1 to 16 |
|---|---|
| `MANDEL.PAL` | `#000000 #0000aa #0055aa #0082aa #aa0000 #79aaaa #96ae8a #b2b2b2 #555555 #ffe751 #ffba51 #ffa249 #fb7d30 #ff550c #fffb00 #ffffff` |
| `ATTRACT.PAL` | `#000000 #0000aa #ff0079 #ff00a2 #aa0000 #cb00ff #f7f704 #aaaaaa #555555 #ffb600 #ffd300 #ffdf00 #ffff00 #9ef318 #79ebd3 #ffffff` |
| `MAGNETS.PAL` | `#000000 #0000aa #00aa00 #00aaaa #aa0000 #aa00aa #aa5500 #aaaaaa #555555 #5555ff #55ff55 #55ffff #ff5555 #ff55ff #ffff55 #ffffff` |
| `GAME.PAL` | `#000000 #0000aa #00aa00 #00aaaa #aa0000 #aa00aa #aa5500 #aaaaaa #555555 #5555ff #55ff55 #55ffff #ff5555 #ff55ff #ffff55 #ffffff` |
| `HODGE.PAL` | `#000000 #555555 #ff0000 #aa5500 #aa0000 #0000ff #55aa55 #aaaaaa #0000aa #0055ff #005500 #aaaa00 #00ffff #ff5500 #ffff00 #ffffff` |
| `EAT.PAL` | `#000000 #fb0404 #f79a04 #f7f704 #04f708 #08f7db #005df7 #9e04f7 #c3048e #aa0008 #7d3800 #797904 #049208 #04714d #08387d #ffffff` |
| `NLUKY.PAL` | `#000000 #df0092 #ffff00 #ff8600 #ff0000 #00ff00 #0000ff #ff00ff #4d4d4d #ff0051 #ff0079 #ff00a2 #ff00cb #ff00ff #cb00ff #ffffff` |
| `TUBE.PAL` | `#000000 #f30079 #ffff00 #ff0000 #e32c00 #ff7900 #00ff00 #db9a45 #009e28 #79ff00 #0079f3 #00ff00 #0000f3 #00f379 #7900f3 #ffffff` |

The menu chrome in most modules is blue `#0000aa`, dark grey `#555555`, light grey `#aaaaaa`, dark red `#aa0000` for "selected", and white. Toy Universes
recolours its whole menu with each rule: grey and blue (Hodge), red and magenta (Eat), magenta and grey (NLUKY),
pink and green (Tube).

Start menu, measured: `#000000 #555555 #aaaa55 #aa5500 #ffffff #555500 #ffaa00 #ff0000 #5555ff #0000aa #550000 #ffaa55 #aaaaaa #ffff55 #0000ff #00ff55`.

Mandelbrot images use only 10 of the 16 colours by default; Alt+E unlocks 15 (Source: `fillcolorval`, which also gives
the exact iteration-to-colour rule).

## 3. What each module does unprompted

| Module | Seen, with no key pressed |
|---|---|
| Start menu | Black screen, cyan wireframe Autodesk logo, "Please wait while program loads", then the menu. Then still |
| Mandelbrot | Starts drawing the full set at once, in four passes from coarse dots to solid. Done in 8 to 9 s, then still |
| Magnets | Six blue magnets in a ring and a boxed white bob. Still for the 64 s I watched |
| Attractors | Lorenz, side view: coloured ribbons and little three-axis "airplanes" chase each other. Never stops |
| Chaos Game | "Nautilus" condenses out of random dots. Outline readable at once, still filling at 64 s |
| Forgeries | Four finished pictures: planet, clouds, mountain, contour. Still. Source: loaded from `FORGE480.DAT`, not computed |
| Toy Universes | Hodge rule from random noise. Never stops |

## 4. What it is like to watch

I judged this from frame sequences, not live video, so smoothness and flicker are not assessed.

- **Toy Universes is the strongest candidate for "almost hypnotic" (inferred).** Noise flashes between nearly all black and nearly all white,
  the flashes break into islands, rings appear, and by about 20 s the rings curl into spirals. By 60 s spirals fill much of the
  screen. After the first 2 s, 76 to 94% of all pixels differ between frames half a second apart, yet the shapes persist.
- **The four rules feel different.** NLUKY makes square, maze-like spirals. Tube pulses between colour schemes. Eat is slow: 24 s in it is
  still coloured blotches.
- **Mandelbrot is a slow reveal.** The first pass is a sparse dot grid over the whole image, so you know the shape within
  about 2 s. Each pass is finer and slower, and the last fills solid colour from the top down like a blind.
- **The Chaos Game reverses that.** Nothing sweeps. The whole shape is present from the first moment and only gains density.
- **Lorenz is a chase.** Ribbons erase themselves behind the points, nearby points stay together, then part.
- **Magnets has suspense.** In Layout 1 the bob orbits one magnet, breaks away, visits others, and sticks after about 5 s. Layout 2 never
  settles: it weaves a green wreath around five red magnets, which by 64 s has filled the whole screen.
- **Stamps.** Mandelbrot and Attractors shrink the previous picture into a thumbnail at the left, so exploring leaves a trail.
- **Colour cycling** (Alt+Y) makes a finished Mandelbrot flow in or out without redrawing.
- **Waiting is shown.** Forgeries puts up a one-handed clock labelled "Fourier Transform", "Scaling to screen", "Z-buffering".

## 5. Findings that affect the maths check

1. **Deep Mandelbrot files load wrongly by default.** `MROSE.FRP` (width 4.8e-10) gives one flat colour. Run as `mandelx -f` (force
   floating point) it gives a detailed image. *Inferred:* loading does not switch out of integer arithmetic. Use `-f` for
   any deep reference.
2. **Loading a second `.FOR` file redraws the old surface.** Contours stayed the same across five later files with different
   seeds. Source: the load routine never sets the `changed` flag. I captured each file in a fresh process.
3. **Layout 2 spreads outward with friction 0.** *Inferred:* the integrator gains energy. Matching the
   look means matching the integrator, not improving it.
4. **Random starts.** Attractors and Toy Universes seed from the clock (Source: `randomize()`), so compare statistics, not pixels. The Mandelbrot
   images are deterministic. Forgeries defaults to seed 25712.
5. The Chaos Game preset order is not the order in the source file. The numbering below is the order seen.

## 6. Captures

643 PNGs in `reference/captures/<module>/`. **`reference/captures/INDEX.tsv` lists every file** with size, program, cycles, backend,
scenario and every keystroke and wait leading to it. Sequence names end in nominal seconds since the sequence began; exact times are in the logs.

| Folder | Stills | Time-lapses (`tl_*`) |
|---|---|---|
| `start` | menu with items 1, 2 and 6 highlighted; `boot_*` loading screen | |
| `mandelx` | default, F1 to F5 menus, 3 fills, extended colours, Julia, cubic Mandelbrot, cubic Julia, Rudy, 3 palettes, all 21 built-in presets, 8 `.FRP` files, 4 mouse shots | opening at 20,000 and 6,000 cycles; Heart preset; colour cycle |
| `magnetx` | waiting screen, menus and charge editor, layouts 2 to 7, all 8 `.MFG` files | layouts 1 and 2; basins (Layout 7 at 400,000 cycles) |
| `attractx` | Lorenz views x, y, z, fly; flock sizes; permanent trails; Yorke (5 settings, 3 world shapes); Hénon at 6 chaoticities; line trace; menus; 9 `.SAP` files | all 7 attractor types |
| `gamex` | all 21 presets, map outlines, flock types, 4 colourings, tweak screen, menus, 10 `.IFS` files | Nautilus; Cloud; two flocks with trace off |
| `forgex` | default, menus, new seed, all 4 full-screen renders, 6 `.FOR` files | each image type in its window and full screen; opening |
| `toyx` | all 4 rules settled, 3 other resolutions, menus, all 7 `.TOY` files | all 4 rules; logo as seed |

Names to read with care:

- `mandelx/file_MROSE_plain` is the wrong render from finding 1; `file_MROSE_float` is the good one.
- `mandelx/file_BLKHOLE_PARTIAL_150s` had not finished after 150 s at 200,000 cycles.
- `attractx/yorke_projective` is sparse: few points drawn after 12 s.
- `gamex/tweak_triangle_mode` looks the same as `tweak_screen`; I did not confirm the mode changed.
- `mandelx/palette_preset2` looks like the default palette.
- Most Chaos Game and attractor stills are "after N seconds", not finished pictures. They have no end state.

## 7. Not captured

- **`LZCENT.SAP`**: nearly blank after 9 s and after 25 s, so I dropped it.
- **A finished basins picture.** After 256 s at 400,000 cycles it was partway through the fourth pass.
- **Sound.** Off throughout, as required.
- **Forgeries animations, 16-colour renders and the four option sub-menus**; the palette editor; dragging magnets or triangle corners;
  the rest of the shipped files (most `.FRP`, 18 of 28 `.IFS`, `BOOBS.FOR`).
- **EGA mode** (`-e` switch).
- **True speed on 1991 hardware**, and any cross-check against a second emulator or a real VGA card.
