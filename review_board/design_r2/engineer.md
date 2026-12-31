# Design review, round 2: the graphics engineer

30 December 2026. **[M]** measured by me, **[D]** derived, **[E]** estimate, **[J]** judgement. M4 Mac mini, headless Chrome 159, 2560x1440.
"Back to back" means passes run without waiting for the display. "Paced" means one frame per display refresh.

## Verdict

| Criterion | Verdict | Condition |
|---|---|---|
| 5. Fits the budgets or has a named fallback | **PASS** for the design stage | Write the three fallbacks in finding 3 into section 8. None changes the design |
| 7. The scope can be finished at this quality | **PASS, narrowly** | Finding 4: give every "Must" a wave, and a cut line. The gates and Tony's stop after world 1 are what earn the pass |

**Terrain with rain passes its risk test.** It does look like a landscape being carved. **The look can be made about twice as cheap** with no loss I can see.

## Round 1 findings

| # | Finding | Status | Note |
|---|---|---|---|
| 1 | Budgets from burst tests | **Partly** | Adopted, but my own advice was incomplete. See new finding 1 |
| 2 | Scope | **Partly** | Second wave gone, three doors, creature optional. But 23 "Must" lines came in |
| 3 | Terrain unmeasured | **Fixed** | Tested below |
| 4 | Two live worlds in a door | **Fixed** | One world lives; the other is frozen to grains |
| 5 | Mandelbrot promises conflict | **Partly** | Demo start, Julia limit and "never repeats" fixed. The soft second after a touch at depth is not mentioned, and the set drawn as sand is unmeasured |
| 6 | Flash limit | **Fixed on paper** | Engine limit and an automated test are named |
| 7 | Moving within 1 s | **Not fixed** | The promise vanished instead of being met. Section 8 needs a start-up number and a test |
| 8 | Silent range errors, untested platforms | **Partly** | Wave 0 has Safari and a phone. The timer mode for Firefox and the step-count check are not in the document |

## New findings

**1. MAJOR. Paced milliseconds do not show headroom, so "9 ms" is the wrong target.** Deleting the shadows entirely cut the scene from 10.2 to 6.8 ms back to
back, while the paced figure stayed near 12.9 [M]. The GPU appears to slow down until the work fills the frame (inferred). So 13 ms paced never meant 3 ms spare, nor that the look
was 4 ms too slow. *Fix:* two numbers. Picture passes at most 6 ms back to back, and a headroom test: add background passes until frames drop.

| Extra background passes a frame (about 2.6 ms each back to back [D]) | 0 to 2 | 3 | 4 |
|---|---|---|---|
| Original look, frames dropped of 119, two runs | 0, 0 | 16, 21 | 31, 38 |
| Faster look | 0, 0 | 0, 0 | **0, 0** |

**2. MAJOR. The look test breaks the 8 ms rule in its opening seconds.** Each 48-row band of the map took 8 to 14 ms paced (worst 19), for 64 frames, and the final blur and
shrink pass 8 to 13 ms [M]. It also builds 64 pipelines at start. *Fix:* 16-row bands, one pipeline with the row in a uniform, blur and shrink split in four.

**3. MAJOR. Three promises lack a budget and a fallback.**
- *Pendulum zoom "in 64-bit".* WebGPU shaders have no 64-bit floats, so this is CPU work: 29 microseconds a start, 105 s for one full picture on one core [M, D].
  Fallback: a 320x180 picture first (about 1.6 s on one core [D], less across workers), sharpening as you wait.
- *"The untouched twin is always shown."* That doubles every simulation. Lenia at 1024² would cost about 8.2 ms a step pair before drawing [D].
  Fallback: 768² for twins. Rain twins are affordable at about 1 ms a step pair [D].
- *Mandelbrot as sand* adds grain and shadow to a picture pass already at 2.9 ms paced. Fallback: relief from the distance estimate, grain without cast shadows.

**4. MAJOR. "All Must lines are accepted" is an uncosted commitment.** `explorer.md` section c has 23 table rows containing a Must; planets, clouds, pulse and cobweb, 100-level undo and
rule editors are each real work. *Fix:* tag each with a wave. World 1's own rows are in wave 1; anything else may slip without failing a gate.

## The look, made cheaper (`prototypes/look_fast/`)

Where the time goes, back to back, found by removing parts [M]: shadows 3.4 ms, finding the ground 3.6, grain search 0.5, bobs 0.3, the rest about 2.9, of 10.2.

| Order | Change | Gain back to back | Visible change |
|---|---|---|---|
| 1 | Shadow computed once per bed cell, then sampled (as the rain prototype does) | 2.5 to 3 [E] | Slightly smoother shadow edges; needs a look |
| 2 | Patch fill read from a 256² table, not 32 tests a pixel | **2.0 [M]** | None (0.005 levels of 255) |
| 3 | 14 shadow samples, not 22 | **1.2 [M]** | None seen |
| 4 | Relief and furrow baked into one height map | **0.8 [M]**, less the bake (1.0 ms paced) | None seen (0.5 levels) |
| 5 | Tighter view march: 14 steps, then interpolation | **0.7 [M]** | Some grains shift (1.8 levels in all) |
| 6 | Focus blur 10 taps, not 18 | 0.2 to 0.4 [E] | Slight |

Tried and dropped: stopping shadow rays early (no gain), and reading random numbers from a table (slower).
**Changes 2 to 5 together**, interleaved with the original: 10.1 to **5.4 ms** back to back, 12.4 to **7.6 ms** paced (another run 13.6 to 9.0), plus 1.0 ms paced for the bakes.
So the paced target is met or just missed, but the headroom table is the result that matters. Change 1 was not tried in the look itself; it replaces 3.

One set of timings was disturbed by other GPU work and was repeated; the last headroom run also saw 7 or 8 dropped frames in **both** versions during its first part.

## Rain on terrain (`prototypes/rain/`)

**Does it look like a landscape being carved? Yes.** In stills: bare hills, branching rills by about 3 s, a river with tributaries by about 10 s, pale fans where slopes ease, and coloured layers
exposed in the cuts. See `results/sequence.png` and `F1_end.png`. Reservations:
- After a minute of steady rain it is over-carved, red and blue everywhere. **The rain must stop**, or come in showers.
- Red layers can read as wounds, worst where a single shower cuts one deep pit (`shower2_4000.png`). The art director should choose the layer colours.
- Lakes look like dark wet sand more than black glass.
- I judged stills, not motion.

**Model.** Water: depth, and a flux across each cell edge (shallow water with friction). Sand: a load that relaxes towards a capacity set by flow and slope. Slumping above an angle of rest.
Time is compressed and constants are set by eye, so it is a sand-table, not a prediction about real rivers. "Look closer" must say so.

**Conserves** sand and water, because each transfer is one number taken from one cell and given to its neighbour. The edge ring collects what drains.

| Check [M] | Result |
|---|---|
| Sand gained or lost, 60 s, 16,200 steps | 3.6 parts per million of the sand moved |
| Water against rain minus drying | 70 parts per million |
| GPU against a CPU float32 copy, 64², heavy rain and a shower | Ground differs by 2e-7 of the change at step 100, 3e-6 at step 3,000 |
| Bad numbers | None |

**Speed**, 768² grid, 1440p, paced [M]:

| Run | Frame gap med / 95 / 99 / worst | GPU finish gap 99 / worst | Dropped | Longest erosion step |
|---|---|---|---|---|
| 20 s | 16.7 / 16.7 / 16.8 / 16.8 | 18.3 / 19.1 | 0 of 1,197 | 2.2 ms |
| 20 s with a shower at one place | 16.7 / 16.7 / 16.8 / 16.8 | 18.7 / 21.1 | 0 of 1,197 | 2.3 |
| 60 s | 16.7 / 16.7 / 16.8 / 16.8 | 18.7 / 33.4 | 0 of 3,597 | 3.9 |

- **The 8 ms rule:** no erosion or shadow pass exceeded it. The drawing (scene and finishing together) read 8 to 9 ms paced, worst 16.5, so **by the letter it fails**. Back to back the same
  work is 3.5 ms: scene 3.2, finishing 0.3. Shadows are 0.6 and one erosion step 0.5. This is finding 1 again.
- One frame in the 60 s run finished late (33 ms gap) without a dropped animation frame.
- 270 to 395 steps a second. A 1024² grid also held 60 fps, but at 100 to 130 steps a second the carving is too slow to hold a stranger.
- Set-up takes about 0.4 s, mostly letting the hills settle.

**Went wrong first:** hills steeper than sand can rest gave landslides; valley floors broke into steps until the slope was measured over eight cells and the load made slower to respond; a two-cell
ripple in the water made lakes sparkle. The ripple is still in the water; only its lighting is smoothed.

**Touch** is tested by script, not by hand. **Not tested:** other terrains beyond one seed and two roughnesses, Safari, Firefox, phones, a visible window. The page needs `float32-filterable` and GPU timestamps;
a shipped version needs a path without either.

## Next

1. Put changes 1, 2, 4 and 5 into the look, with 16-row map bands, then rerun the headroom test in a visible window.
2. The attractor's dust and shadow, the last unproven picture.
3. Safari and a phone, before world 1 is finished.
