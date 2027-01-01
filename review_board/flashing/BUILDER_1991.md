# Flashing on the six 1991 screens: the builder's count

State of `app/` on 1 January 2027, 12:43. Counted by the builder of the 1991 screens, without reading the engineer's results first.

## In short

All six screens stay under the limit in everything counted. The worst figure is 0.69 % of the picture, in Lorenz; the limit is 1 %.

These are counts on the processor, of the same pictures the page draws, at a simulated 60 and 120 pictures a second. No real screen was measured.

## The limit

- A flash is a pair of opposing changes of relative luminance of a tenth or more, or a pair of changes to and from saturated red (WCAG 2.2).
- A place counts when its third flash falls within the same second.
- The largest joined patch of such places has to stay at or under 1 % of the picture. Places that touch at a corner are joined.
- This holds for single dots and for the mean of 8 by 8 dots, each for light and for red, in every palette.

## What may be used, and what was counted

"Rule" means that the page shows a new picture at most every 220 ms. That is at most five in any second, and five pictures cannot hold three flashes.

| Screen | Free to use | Under the rule | Counted | Largest joined patch |
|---|---|---|---|---|
| Attractors | every display, N, Space, all palettes, up to "A fast PC of 1991". Lorenz waits 50 ms longer at each step | every other key, files, random colours, faster speeds | 75 settings, 30 s, at 60 and 120. Lorenz: 40,000 steps in both displays, with and without N. Other displays: 20 minutes at 60 | Lorenz 0.69 %, others 0.29 % |
| Magnets | every layout but 4, all palettes, up to "A fast PC of 1991" | layout 4, most other keys, files, a magnet moved by hand, faster speeds | 48 settings, 30 s, at 60 and 120. Layout 7 from 200 starts at 60. Worst settings 20 minutes at 60 | 0.54 % |
| Chaos Game | every shape, all palettes, up to "A fast PC of 1991" | files, other keys, faster speeds | 78 settings, 30 s, at 60 and 120. Manyleg and Fern 20 minutes at 60 | 0.36 % |
| Mandelbrot | still colours at every speed | moving colours, and for a second after | still: 7 pictures, 30 s, at x1, x10, x60 (at 120 only x10, x60). Moving: held zoom and arrow keys at 60 and 120 | 0 % |
| Toy | nothing | always, by a limit inside the program | 11 rules and files, 30 s, at x1, x10, x60, at 60 and 120. Tube and the file RUG 20 minutes at 60 | 0 % |
| Forgeries | every picture and file | R, any key held or pressed fast, faster speeds | 86 settings with held keys, at 60 and 120. 12 pictures and files 20 minutes at 60; the ones checked stand still once drawn | 0.02 % |

"Fast as possible" was counted as x60.

**Keys held at 30 presses a second**, in the other five screens: 367 cases of 6 s, at 60 and at 120. Largest patch 0.58 % (Magnets, layout 3, Shift and Space: single steps). Forgeries' held keys are in its row above. In Mandelbrot with moving colours, zoom and arrow keys held for more than 10 s: 0 %.

**Patch or scattered.** The figures are the largest joined patch. Places over the limit that do not touch are left out of them.

## Before and after

| Screen | Before | After | What changed |
|---|---|---|---|
| Lorenz, D seven times | 1.67 % at 20 ms more a step | 0.69 % | 50 ms more a step; 40 ms more still gave 1.10 % |
| Lorenz, original pace | 4.71 % (counted at 11 ms a step) | 0.69 % | the same |
| Mandelbrot, moving colours | 34.5 % | 0 % | the rule holds while colours move |
| Magnets, layout 4 | 1.29 % | 0 % | the rule holds for layout 4 |
| Chaos Game, Toy, Forgeries | under the limit | unchanged | nothing in these counts called for a change |

All "before" figures are light in blocks.

## Does the program's speed depend on the screen?

No. The page steps the program by the time that has passed, not by the picture. Steps after 5 s were compared at 60 and 120:

- Chaos Game, Magnets and Mandelbrot: the same, or within 3 in 100,000.
- Attractors: within 4 in 100,000 at x1 and x10, and one step apart at x0.3 (24 and 25).
- Toy: 6 and 7 pictures with a key held.
- Forgeries: not compared.

## Were the counts able to find a fault?

Each of these was planted, and the count named it:

- Forgeries without the rule, full-screen planet, R held: 100 % in blocks, 0.35 % in single dots
- Mandelbrot's moving colours without the rule, zoom held: 5.38 % light and 16.81 % red in blocks
- layout 4 at full speed: 1.29 %
- Faster in Lorenz without the rule: 60 pictures in a second instead of 5
- a picture that changes between dark red and blue, which a count of light alone misses

The engineer's counter and this one agreed on one shared recording of 15 s of Lorenz: 2.94 % light and 1.85 % red in blocks.

## Mistakes on the way

- The first counts looked at single dots only and missed the blocks.
- Counts of 5 to 30 s were too short for Lorenz, which never repeats. It is now counted by steps.
- "20 ms more" was first given as 31 ms a step in both displays. With D seven times it is 27.2 ms, and that is where it was worst.
- The first count of Forgeries in blocks crashed, and a script reported success. It was found by its short time, mended and run again. Every other result was then checked by its own last line.

## Not counted

- Real screens, and how fast they change.
- Random and shifted colours at full speed: they are under the rule instead.
- The long runs at 120. In the 30 s counts the largest patch of a screen differs by at most 0.06 points between 60 and 120, with one exception: the two worst starts of layout 7 gave 0.40 % at 60 and 0.23 % at 120.
- Lorenz's worst moment in the opening display in real picture timing: it comes after about 30 minutes, and that run was 620 s. By steps it is 0.69 %.
- Browser timing under load. We expect fewer pictures then, not more, but have not measured it.

## Files

All in `app/`. The count is `tests/x1991/places91.test.mjs`; its first lines say how to run it and how to plant each fault.

| File | SHA-1 |
|---|---|
| `src/worlds/attractors/x1991/mode91.js` | 9dd352a61d05 |
| `src/worlds/attractors/x1991/shell91.js` | 29ca31f500de |
| `src/worlds/attractors/x1991/slower91.js` | 57716dbb09bd |
| `src/worlds/attractors/x1991/colours91.js` | cfc25ce7291c |
| `src/worlds/chaosgame/x1991/mode91.js` | ad1f42329f57 |
| `src/worlds/forgeries/x1991/mode91.js` | 686171037c92 |
| `src/worlds/mandelbrot/x1991/mode91.js` | 9ffbc8d4d18e |
| `src/worlds/pendulum/x1991/mode91.js` | 9c3d5c522c8e |
| `src/worlds/toy/x1991/mode91.js` | dceb8e5f7153 |
| `src/worlds/forgeries/x1991/forge91s.js` | e49ecf4f7d3b |
| `tests/x1991/places91.test.mjs` | cbddb11433d2 |

Doors on `app/` (into the world, its 1991 screen, play, close, back): Magnets 45 checks, Mandelbrot 51, Toy 39 and Forgeries 31, 0 failed, 1 January 12:52 to 12:54. Attractors 41 checks, 0 failed, 11:13; its builder reports the same again at 17:43, after his install at 17:29. The Chaos Game's run after the shared file of the modern pages changed at 12:04 belongs to its builder; no result has reached us.
