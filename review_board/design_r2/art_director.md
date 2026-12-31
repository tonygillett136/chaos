# Design review, round 2: the Art Director

30 December 2026. **[M]** measured or seen by me today, **[J]** judgement, **[E]** untested. I judged simulated-time captures at 2560 x 1440, headless, not live playback.

## Verdict

**Criterion 4: PASS for the design stage.** The look is specific, it runs, and it is not the category cliche. The world I called the biggest risk also belongs to it. Condition: write the values below into section 5. At present it names three pigments without values and leaves the rest in code.

**Is it "phenomenal, truly awe inspiring" yet? No.** From about 44 to 75 seconds it is striking. The first 35 seconds are beige, the camera watches from the ceiling throughout, and the finished map is the *weakest* frame of the last half: it stops being sand and becomes printed cloth. The awe is already in the shader, in close-up, where nobody is taken to see it.

Look at `prototypes/look_attractor/evidence/hero_closeup.png` and `recommended_vs_current.png`. Same code as yours, different values.

## Findings, in order of effect

**1. MAJOR. The camera never moves, and it is in the wrong place.** It drifts under 2 degrees in 90 s. From above, the bobs are beads and the furrows are a diagram. Low and close, they are objects in a place. *Values, in `look.js` units:*

| Seconds | Eye | Target z | Lens `foc` | Shot |
|---|---|---|---|---|
| 0 to 31 | (0, 1.25, -1.47) | 0.15 | 1.75 | Low: bob large, hills with long shadows |
| 31 to 50 | ease to (0, 2.1, -1.96) | 0.10 | 2.0 | Colour lands around you |
| 50 to 62 | ease to (0, 3.35, -2.45) | 0.06 | 2.25 | Your present view: the whole map revealed |
| 66 to 80 | (0.5, 0.95, -1.1), target x 0.2 | -0.15 | 2.3 | The meeting point of three colours, grain by grain |

I rendered each position as a still, not the moves [E]. Ease over at least 6 s; cut to stills under reduced motion. At low angles the bed's clamped edge shows as streaks to the horizon: extend the map, or keep the top of frame below it.

**2. MAJOR. Full coverage kills the material.** At 90 s relief, grain and furrows nearly vanish. *Values:* stop laying at **0.75**, so bare grains always show; `rel` 1.9; lamp elevation 14; ambient 0.65. I also tried stopping at 0.45: worse, it goes dull. Peaks: raising the smoothing constant from 1.2 to 12 was **not** enough at that relief; they still look like thorns. Cap them as domes about 0.12 across.

**3. MAJOR. The key moment looks like a rendering error.** At 18 s the two balls' centres are 0.009 apart and their radius is 0.15, so you see one ball, half gold and half steel. This is the shot that has to say "almost the same". *Fix:* run them in turn. Steel goes first, cuts its furrow and stops. Brass is set down one grain away, **runs in the steel's furrow, then leaves it.** The groove shows the shared past, and the parting has suspense.

**4. MODERATE. Beige opening.** To 35 s, median lightness is 0.67 to 0.68 and hardly varies. Bed from L 0.63 to **0.57, chroma 0.02, hue 60**, and let the lamp fall away from the centre by about a third. This gives a median of 0.53 and colour arrives *bright* against it. L 0.50 was murky; L 0.40 was theatrical but too dark for a laptop in daylight.

**5. MODERATE. Palette: you were right to go richer, and one step too far.** See `palettes_side_by_side.png`. My round 1 palette is tasteful, and at full coverage reads as a flag. Yours stops people, but at 90 s it is toy-box primary, and the yellow and near-black blue lose their form. I withdraw my chroma limit of 0.125. Use:

| Pigment | Yours | Use |
|---|---|---|
| Chalk-gold | 0.83 0.095 84 | **0.86 0.075 86** |
| Vermilion | 0.56 0.165 34 | **0.56 0.155 35** |
| Ultramarine | 0.38 0.105 262 | **0.42 0.10 258** |

The lighter blue matters most: shape and shadow show in it again. The trade is closer lightness between colours (below).

**6. MODERATE. The attractor passes, with one rule broken.** See next section.

Small: the 404 on each load is only the missing favicon. The far ripples are visible at 18 s; fade relief to flat beyond about 4 units. The X-shaped crossings in the two top corners look like a checkerboard fault: frame them out.

## The attractor as dust: it belongs

`prototypes/look_attractor/` (`index.html`, `still_t3.5.png`, `still_t6.png`, `still_t30.png`). Lorenz, 700,000 opaque lit grains, no additive light, same pigments, grain size and lamp colour, over the same bed.

**It works, and the shadow is the reason.** Edge-on, the object is a thin blade while its shadow is the full butterfly. That is an idea, not an effect. Beside the pendulum frames it reads as the same table and the same sand. The best moment is early, 3.5 to 6 time units after the pinch, when the dust is torn into streamers and the shadow looks drawn with a brush. By 30 it is a smooth, familiar butterfly. **Linger early.**

What fails or is not proven:
- **The lamp had to rise to 38 degrees.** At 17 the shadow runs out of frame. Rule 2 becomes: one lamp, upper left; 14 to 17 degrees for worlds on the bed, 38 for the one in the air.
- The bed is overexposed: median L 0.80, outside my own 0.40 to 0.70. Bring exposure down about a third.
- The wings look flat and cut out. The shadow of one wing on the other is right in kind but has a hard, blocky edge from a coarse 128 x 128 x 64 grid. Blur it and use at least twice the resolution.
- **Too slow:** median 11 to 19 ms a frame in short runs, GPU load from others unknown. Start with 300,000 grains, fewer than four samples a pixel, and the shadow updated every second frame [E].
- Not tested: the dust moving, turning, or two marked grains parting. I did not check my integrator against a reference.
- Drop the coloured dust settled beneath it (`lay`). With the shadow it makes three pictures, and the eye does not know which to read.

## Measurements

**Lightness.** All eleven of your frames pass: median 0.51 to 0.68, at most 2.1% of pixels below L 0.20. My recommended frames: 0.47 to 0.53, at most 2.4%. The test catches the cliche, but not dullness: the beige frames score best. **Add: the 5th to 95th percentile spread must be at least 0.35.** At 0.5 s yours is 0.25; at 90 s, 0.55. (My own opening frames reach 0.37 and 0.42.)

**Greyscale and colour vision** (home basins at 90 s, simulated full-strength deficiency). Smallest OKLab distance between any two basins:

| | Grey | Protan | Deutan | Tritan |
|---|---|---|---|---|
| Yours | 0.221 | 0.226 | 0.255 | 0.284 |
| My round 1 palette | 0.231 | 0.211 | 0.288 | 0.304 |
| New pigments, at 60 s, L 0.50 bed | 0.172 | 0.180 | 0.168 | 0.169 |

All three stay distinguishable by eye in your simulated frames (`colour_vision.png`). The new set is closer, partly because bare grains show through. Shadowed gold can match lit red in grey, so the second cue in section 7 is still required.

**Stripes.** Coarse check: blurred to remove grain, 341 x 256 windows, rows and columns only, pairs counted where the bright side passes 50 cd/m2 at 200 cd/m2 white and the ratio is at least 1.5. Worst window: **4 pairs** (60 and 90 s), below the limit of 5; none reached it. Median contrast between neighbours 0.21 to 0.23 (Michelson). This is close, not clear: diagonals are under-counted, and moving close to the fans will widen them. My first version of this check counted grains as stripes, and scored the bare bed worst; do not reuse it without the blur. It does not replace the release test.

**Flicker**, frames 0.1 s apart. Pixels changing by 10% or more of full luminance, median 128-pixel block: 0.2% at 35 s, 1.2% at 60 s, 2.1% at 90 s, 5.2% at 18 s when bobs and shadows are crossing. Grains hold still, and the 90 s shimmer is faint. Temporal smoothing is worth having for the far bed, but it is not in the top five. Two stills cannot settle shimmer at 60 frames a second; someone must watch it.

## For draft 2, section 5

1. Paste in the pigment table, camera table and lamp rule.
2. Replace "60 s the bed is a mandala" with "60 s the whole map is seen from above; then the camera goes down to where three colours meet". **End small, not wide.**
3. Section 4, world 1, 15 s: "one bob leaves and becomes two" becomes "a second follows in the first one's furrow, then leaves it".
4. World 3: "tears into streamers, whose shadow is a second view". Remove any wait for the finished butterfly.
5. Worlds 2, 4, 5 and 6 have shots on paper only. Each needs a still like mine before its wave starts. Next risk: **Toy Universes**, where moving rings on a bright bed are the worst case for stripes.

## Do not lose

The furrows. The slow landing from 38 to 60 s. The paper label. The patch of colour that blooms where you let go. The thread and its shadow.

## Limits

I changed values in a private copy of `look.js`; yours is untouched. The changes are in `evidence/look_changes.diff`. I did not test touch, sound, a real laptop panel, a visible window, the camera moves, or frame time with the recommended values. Raising the relief and lowering the lamp may cost time, against a 9 ms target already missed.
