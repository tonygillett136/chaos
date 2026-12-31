# Strange Attractors, round 4: the engineer

**PASS.** The two faults I held it for are mended, and so are my stripes. The tree costs a little more than before; how much stands below.

Frozen page `app_att4`, headless Chrome, this Mac mini, 31 December 2026, 22:20 to 22:33. Scripts and raw output: `review_board/attractors_r4/eng/`.

## Last time's list

1. **"Try a tiny change" after another rho: MENDED.** Real presses, both copies in one run (the builder's `after.mjs`). `app_att3` fails as it should: the grains flew under rho 14 and 350 and parted at 5.04 and .06 s instead of 3.95 and 5.20. `app_att4`: under 28 only, parted at 4.37 and 3.90, due at 4.36 and 3.90.
2. **The brass line stayed where it was: MENDED.** Same run. `app_att3` stands at 60 after the slider was used. `app_att4` goes by itself, 75.6 and six seconds later 144.5.
3. **Level stripes when the tree's table opens: MENDED.** Ten pictures over the first six seconds after the press, on each copy, 1280x720. `app_att3` shows the stripes at 1.9 s; none of the ten of `app_att4` does (`eng/shots/lines_*.png`, .6 to .9 s apart, so something shorter could slip through).

## What the tree costs

2560x1440, alone, by turns, `crown-cost.mjs`, load 5.4 to 4.9. Milliseconds a picture:

| | `app_att3` | `app_att4` |
|---|---|---|
| Dearest second of the tree, three runs | 9.39, 9.48, 9.29 | 9.48, 9.67, 9.93 |
| Middle of the three | 9.39 | 9.67 |
| Last second of the closing look | 7.6, 8.1, 8.3 | 9.3, 8.9, 9.9 |
| Dearest second of the way back | 8.93, 9.47, 9.51 | 9.07, 8.94, 9.32 |

- **The dearest second costs .3 ms more, not a millisecond.** But the last second of the closing look over the finished tree costs .8 to 1.7 ms more, and that is where people stop and look.
- Both copies are over the 9 ms aim, `app_att3` as well: today it costs .8 ms more than I measured for it this afternoon (8.59), so compare only within this table.
- I let it stand. 9.9 ms leaves over 6 ms of a frame, and the live run was clean: 0 late of 12,781 (run by the builder with my script, not by me).

## Must change

Nothing.

## Changed measures

Raising the limit after the timing was said openly, and the live run is the better measure. On my figures the installed copy keeps the raised limit (.8 over `app_att3`) in its dearest second.

## As a visitor

- "As the heating rises, the sand records how high the turns of the path reach." Better than last time, still a mouthful: "how high the path climbs" would do.
- "Show flying sand" is a good name for the way back.

## Not checked

The way back and the pair in pictures (my script stopped at a button that has a new name); the finger suites and the soft floor at 2560x1440; phone size; lost device, memory and the hidden tab on this copy; a slower chip, a real phone, Safari, sound by ear.
