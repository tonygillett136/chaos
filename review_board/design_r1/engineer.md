# Design review, round 1: the graphics engineer

30 December 2026. Labels: **[M]** measured by me today, **[M05]** measured in research/05, **[D]** derived from measurements,
**[E]** estimate. Machine: M4 Mac mini, Chrome 159 **headless**, so frame pacing on a real display is not yet proven.

## (a) Verdict

| Criterion | Verdict | Why |
|---|---|---|
| 5. Every element fits the budgets or has a named fallback | **FAIL, fixable on paper** | Deep zoom, the feared part, passes. But terrain, rain, volumetric attractors, the lit ground and the doors have no measurement and no named fallback, and every budget came from burst tests that are optimistic at 60 fps |
| 7. The scope can be finished at this quality | **FAIL** | Six worlds times about ten deliverables each, plus seven doors, a front door and four second-wave worlds. Cuts in finding 2 would change my vote |

## (b) Findings, worst first

**1. BLOCKER. The budgets are burst numbers, and paced work runs slower.** The same pass takes longer when run once per
displayed frame than back to back [M]:

| Work | Once per frame | Back to back | Penalty |
|---|---|---|---|
| Deep-zoom arithmetic | 2.95 ms | 1.44 ms | 2.0x (three interleaved repeats, identical) |
| 1024² field, 529 taps | 3.3 to 3.6 | 1.7 to 2.8 | 1.2 to 2.1x |
| Attractor splat | 5.4 to 7.1 | 5.2 | 1.0 to 1.4x |
| Whole-screen splat | 3.7 to 4.2 | 3.3 to 3.4 | 1.1 to 1.25x |

The likely cause is macOS lowering the GPU clock at partial load (inferred; I could not read the clock). My attractor splat reached
only 1.8 to 2.4 billion points/s, not the "6 to 10 billion" in section 8: that figure belongs to one compact attractor.
*Fix:* budget from paced runs only. Plan on 2 billion points/s for attractors, 0.75 billion for screen-filling grains, and half the burst
rate for arithmetic. Replace the numbers in section 8.

**2. BLOCKER. Scope.** Per world the design promises watch, play, nudge, revelation, look closer, 1991 mode, demo, sound, self-test
and a phone version: 60 pieces, before the doors. What will be left half-finished, in my judgement: rain and rivers, the regrowing
creature (needs a trained network and its training pipeline), five of the seven doors, 1991 mode in worlds 3 to 6, and sound.
*Fix:* for release one, build doors 1, 2 and 4 (each reuses an existing engine) and make the others a line of text with a link. Cut the
regrowing creature; Lenia carries that world. Rain is a separate decision after a prototype. The second wave leaves the document.
1991 mode ships per world only when its capture tests pass.

**3. MAJOR. Terrain is the real unmeasured risk now.** "A country breathes between smooth and jagged", live, with rivers carving
it, needs resynthesis, erosion and a lit terrain render within one frame. Nothing here has been timed. *Fix:* make it the next risk
test, before the look is fixed. Named fallback: synthesise at 512², erode over several seconds as a visible event, hold the camera slow.

**4. MAJOR. Doors do not fit as described.** Zoom (8.9 ms) plus an attractor (about 6) plus finishing (about 3) is about 18 ms
against 16.7 [D]. *Fix, as a rule:* only one world simulates at a time. The outgoing world is frozen to a texture or point set, the door
animates that, and the incoming world gets the background budget. Never allocate two worlds in full.

**5. MAJOR. The Mandelbrot promises conflict with each other.**
- "Never repeating" is false on the cheap path: the picture at 1e-42 looks almost the same as at 1e-27 [M, seen]. A more varied path costs
  1.5x the steps and ran at 0.64 octaves/s [M].
- 1 to 1e-30 is 100 octaves: 100 s at one octave/s. A 45 to 75 s demo visit cannot show it from the top.
- "Its Julia set lives under your finger" does nothing at depth: moving across a 1e-30 view changes c by about 1e-30, far too little to see [D].
- "Touch anywhere to go there" at depth needs a new reference and keyframe: soft for about 0.8 to 1 s [D, not built].

*Fix:* curated paths that start part-way down in demo mode; the Julia lens only above about 1e-4; a low-resolution first keyframe after a touch.

**6. MAJOR, safety. Colour cycling breaches the flash limit near small copies of the set.** With my palette at one octave/s, colour bands pass
a fixed point at 0.5 cycles/s for most of the path, 3 at 1e-40, 4 at 1e-41 and far more beyond [D from CPU counts]. They are also strong
concentric stripes. *Fix:* the engine limits bands per second by slowing the palette or the zoom, with an automated test on rendered frames.

**7. MAJOR. "Moving within 1 s" is met only for a shallow start.** First picture 0.42 s and motion 0.83 s from the whole set; 0.96 to 1.07 s
and 1.9 to 2.1 s from a deep start [M, engine only, no page or network]. The first ever shader compile took about 0.2 s for four pipelines [M, two
observations; later runs were cached]. *Fix:* spend the whole frame on the first picture, when there is nothing on screen to stutter (0.26 s in the unbudgeted
control [M]). Compile only the arriving world and the rest in idle time.

**8. MAJOR. Range errors are silent, and three platforms are untested.** I made three silent errors while building the prototype (an aspect
rounding, a ladder underflow, and `length()` leaving f32 range). At 1e-41 the picture still looked right; a step count that disagreed with the CPU gave it away.
*Fix:* release tests compare with BigInt at many depths **and** compare step counts. Safari, Firefox, phones, device-loss recovery, and heat
beyond 60 s are all untested. Firefox has no GPU timestamps, so the pass-size controller needs a second, timer-based mode; mine has none. Get
a real iPhone and Safari in week one.

## (c) Frame budget, 1440p, 16.7 ms

Finishing (bloom, tone map, dither) is taken as 3 ms paced [E, from 1.5 burst]. "Background" work is capped at 6 ms.

| Scene | Main work | Total | Fits? | Fallback |
|---|---|---|---|---|
| Front door, Unstir | 1M grains, about 1.4 ms [D]; integer stirring small [E] | about 5 ms | Yes | Fewer grains |
| Pendulum, watching | Map fills at 6 ms a frame: whole map in about 55 frames, 0.9 s [D]; lit ground 2 to 3 [E] | 11 to 12 | Yes | Slower fill |
| Pendulum, dragging a magnet | Map must restart each frame: 320x180 costs about 5 ms [D] | 10 to 11 | **Only coarse** | 320x180 while dragging, sharpen on release |
| Attractors | 6 ms buys about 12M points [D]; volumetric light 3 to 4 [E] | 12 to 13 | Probably | Drop volume, keep log density |
| Teach it | Small network in a worker, CPU [E] | 0 GPU | Yes | Precomputed weights |
| Mandelbrot | Compose 2.9 + background 6.0 [M] | 12 with finishing | **Yes** | Zoom slows itself; 1.0x keyframes |
| Chaos Game | 6 ms buys about 4.5M screen-filling grains [D] | 9 | Yes | Accumulate over frames |
| Flames | Three counters a point, about a third of the rate [D] | 9 | Yes | Converges more slowly |
| Forgeries | Synthesis 2 to 4, terrain 4 to 8, sky 1 [E] | 10 to 16 | **Unknown** | 512², finding 3 |
| Forgeries, rain | Hundreds of erosion passes [E] | n/a | **Unknown** | Erode over seconds, or cut |
| Toy Universes, Lenia 1024² | 4.1 burst [M05], 5 to 8.5 paced [D] | 8 to 12 | One step a frame | 768² |
| Doors, both worlds live | See finding 4 | about 18 | **No** | Freeze the outgoing world |
| Demo mode | As each world; preparing the next one uses the background 6 ms | as above | If only one is live | Hold the last picture |
| 1991 mode | 640-pixel indexed pictures | under 2 [E] | Yes | The cost is people's effort, not GPU |
| Phone | A tenth of the M4 [E] | n/a | **Unknown** | Stills |

Memory: the zoom engine takes 295 MB at 1.25x keyframes and 423 MB at 1.5x [D from sizes]. That is likely too much for a phone tab [E]; 8-bit storage would halve the textures.

## (d) Zoom risk test: **PASS on this machine, with conditions**

`prototypes/zoom/`. Keyframes one octave apart at 1.25x resolution, distance-estimate shading, reference orbit in a worker.
A 6 ms background target. "Frame gap" is the animation-frame interval; "finish gap" is the time between GPU completions.

| Run | Depth | Frame gap med / 95 / 99 / worst | Finish gap 99 / worst | Dropped | Background pass 99 / worst | Speed, octaves/s |
|---|---|---|---|---|---|---|
| 20 s | 1e-27 to 1.6e-33 | 16.7 / 16.7 / 16.8 / 16.8 | 21.0 / 22.8 | 0 of 1,200 | 6.6 / 7.2 | 0.96 |
| 20 s, repeat | same | 16.7 / 16.7 / 16.8 / 16.8 | 21.5 / 25.1 | 0 | 7.1 / 7.7 | 0.98 |
| 20 s | 1e-36 to 4e-42 | 16.7 / 16.7 / 16.8 / 16.8 | 20.3 / 22.1 | 0 | 6.6 / 7.0 | 0.89 |
| **60 s** | 1e-28 to 5e-46 | 16.7 / 16.7 / 16.8 / 16.8 | 20.5 / 23.9 | **0 of 3,600** | 6.8 / 7.3 | 0.96 |
| 20 s, double speed, 1.0x keyframes | 1e-27 to 8e-37 | 16.7 / 16.7 / 16.8 / 16.8 | 21.3 / 21.7 | 0 | 6.8 / 9.4 | 1.51 of 2 asked |
| 20 s, more varied path | 1e-24 to 1e-28 | 16.7 / 16.8 / 16.8 / 16.8 | 20.2 / 21.7 | 0 | 7.0 / 7.5 | 0.64 |
| 20 s, from the whole set | 2.5 downwards | 16.7 / 16.8 / 16.8 / 16.8 | 22.3 / 25.9 | 0 | 7.9 / 8.4 | 0.98 |
| **Control, no budget** | 1e-27 down | 16.7 / 16.8 / 100 / 150 | 160 / 206 | **11 of 540** | 188 / 188 | stutters, as it should |

- **One bad run.** Of three earlier identical 20 s runs, one dropped 5 frames (worst 167 ms) and two dropped none. In that stall our own work
  was about 6 ms, so I blame other load (inferred).
- **The 8 ms rule is a target, not a guarantee.** Five of the seven budgeted runs above had no background pass over 8 ms; the double-speed run had one and the
  whole-set run three. The picture pass itself, usually 2 to 3 ms, once reached 10.
- **It never drops frames to keep up; it slows down.** One octave/s is about the limit at 1.25x on the easy path. The first second runs at about 0.4 speed while keyframes build.
- **Why it works.** (1) A pool of 131,072 pixel slots refills itself, so a pass costs the same whatever the picture. (2) A table of
  linear jumps from the start of the orbit skips the deep part. Steps per pixel stay between about 700 and 950 from 1e-27 to 1e-60, in plain f32.
  The 2.6x floatexp cost in research/05 is avoided on these paths. Not claimed as new.
- **Failed first.** From the whole set it crawled at under 0.3 octaves/s, because interior pixels ran to the cap. An exact test for the two main
  bodies fixed that. Smaller interiors still cost up to 500 ms a keyframe.

**Hand-over, inspected.** No seam or pop visible. Successive views 0.005 octave apart differ by 14.4 to 14.8 grey levels on both sides, and 14.8
across the hand-over. Against a direct render at the same depth the error is 1.7 to 2.4 levels of 255, with equal edge sharpness. Shading by distance must be done in screen
pixels, not baked into the keyframe, or filaments would jump in width. Judged on still frames, not in motion on a display.

**Correctness**, against direct BigInt iteration without perturbation, all 36,864 pixels of a 256x144 picture:

| Depth | Same whole count | Differing pixels within half a pixel (sample of 60) | One-pixel-shift control (smooth count) |
|---|---|---|---|
| 1e-2 | 97.2% | 59 | 21.8% |
| 1e-6 | 91.6% | 57 | 1.4% |
| 1e-30 | 91.9% | 56 | 0.7% |
| 1e-36 | 92.6% | 54 | 0.7% |
| 1e-41 | 90.9% | 53 | 0.1% |
| 1e-42 | 90.3% | 59 | 0.6% |
| 1e-60 | 90.1% | 58 | 0.2% |

About 98 per cent of pixels or more are therefore right to within half a pixel [D]. Good for pictures; printed counts must still come from the CPU.
The timed 1e-27 to 1e-46 runs used f32 throughout.

**Conditions seen.** Other GPU use read 9 to 10 per cent before the tabled runs. CPU was quiet for those, but heavily loaded (up to 9 cores) during the
pacing test on deep-zoom arithmetic. **Not tested:** a visible window, a moving centre, turning mid-zoom, two sets of keyframes at once.

## (e) Modules and build order

```
engine/  device.js     one device, loss recovery, checked shader compile
         scheduler.js  picture first, then ONE background pass; pass size from timestamps or a timer; paced budgets
         light.js      linear HDR, bloom, tone map, dither, flash limiter
         points.js     walkers, splat, log density      (attractors, chaos game, flames, Unstir)
         fields.js     basins, automata, Lenia
         tiles.js      self-refilling slot pool         (Mandelbrot, Julia, pendulum map)
         keyframes.js  pyramid and reprojection
         state.js      link, stamps, undo      audio.js   demo.js   tier.js
worlds/  one folder each: init, step(budget), draw, freeze(), selfTest, dispose
workers/ bigorbit.js, learn.js
tests/   BigInt sweep, step counts, paced timing, flash test, forced device loss, 1991 captures
```

`freeze()` is new: it returns the picture or points a door needs, then lets the world be disposed.

1. `device`, `scheduler`, `light`, and the paced timing test. Run once in a visible window, in Safari and on a phone.
2. Look test: pendulum over its map (`tiles`, `fields`).
3. **Terrain and rain risk test.** Keep, shrink or cut.
4. Pendulum finished, with everything in it. Tony decides.
5. `points`: Attractors and Chaos Game together, then Unstir, which is the same engine.
6. Mandelbrot, from this prototype; then doors 1 and 2.
7. Toy Universes, then door 4. Forgeries last, at the size step 3 allows.
