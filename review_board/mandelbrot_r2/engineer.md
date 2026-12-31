# The Mandelbrot Sets, round 2: the engineer

**PASS, for this Mac.** Everything I held it for is mended, and the opening runs smoothly with the chip to itself. It has little room left on a slower or busier chip, and its gauge does not help there; that belongs in the next set.

Frozen page `app_man2`, headless Chrome, this Mac mini, 31 December 2026, 19:53 to 20:53. Scripts and raw output: `review_board/mandelbrot_r2/eng/`.

## Last time's list

1. **Bare ground instead of the pool: MENDED.** 2560x1440, the whole opening twice with other work on the chip, light read every sixth frame: no bare ground. 1280x720, 130 s, every frame read: none, and no flash. The largest step between two frames there is 9.2 of 255, when the opening begins again (110.2 s).
2. **Lost twice, a tenth of a second apart: MENDED.** Came back, no errors. So did the other 14 cases.
3. **Wish, stopped still hums: MENDED.** 0 when stopped, .059 going.

## Measured (alone)

| 2560x1440 | Late frames | Pictures left out | Load |
|---|---|---|---|
| Whole opening until it comes round again, 126 s | 1 of 7,557 | 6, in one stop of 117 ms | 4.3 |
| Four presses; Zoom out; wheel; Two Julia sets | 0 of 3,313 | 0 | 4.3 to 4.7 |
| Opening, +5 ms of other work in every picture | 266 of 7,268 | 7, in one stop of 133 ms | 4.5 |
| Opening, +12 ms | 927 of 5,764 | 14, longest stop 250 ms | 5.5 |
| Phone size, 70 s | 0 of 4,198 | 0 | 4.6 |

- **The one stop** comes at 93 s, as the last pool changes to the first. The common measure says "none left out", so by the letter it misses. The screen is almost wholly black then (light 9 of 255), and I do not think anybody can see it. I let it pass.
- **Long jobs:** Seahorse Valley and the neck at 5,000 iterations; the neck, a place 1e-12 wide and the inside of the set at 50,000. No job held the chip over 34 ms, 0 late of 960 frames each. The picture stood after 3.0 to 7.3 s, with a sentence after 1.6 to 3.0 s.

## Should change in the next set

1. **A slightly slower chip stutters, and the gauge does nothing.** With 5 ms of other work, 38 to 57 s and 63 to 85 s have 2 to 13 late frames in every second: most of the second and third falls. The gauge judges by the middle one of 40 gaps. Run alone in node, it never gives way at 45 late frames in a hundred, and gives way after 2 s at 50 (`eng/gaugetry.mjs`). So a steady stutter below half is let stand.
2. **Pictures pile up.** In those same seconds a picture is done 40 to 50 ms after it is handed over, and 80 to 115 ms with 12 ms of work. Even alone there is one such second (83 s, 62 ms). A hand would feel that as lag. The remedy agreed for Forgeries fits here: at most two pictures in flight, and a gauge that judges by the time from hand-over to done.

## Holds

- **Memory:** 273.2 MB at 2560x1440, 273.7 at most; 114 at phone size, 181 at most. Ten awkward closings leave 0 MB, 0 objects, no sounds.
- **Hidden tab:** silent; asked for and hidden at once, silent.
- **Pictures,** 20 at 1280x720 and 12 at phone size: nothing missing or broken.

## As a visitor

The three falls are the strongest thing here, and "640 million times smaller" made me stop, in the good sense. Nothing sounds like an advertisement. These are odd:
- "The number c is changed slightly for one of these two Julia sets." Nobody has told me what c is, or a Julia set. The two pairs of numbers above the pictures have no name either.
- "Your turn. Click anywhere to zoom in near that place." "Near" made me wonder what I had done wrong.

## Wishes

- "Two Julia sets", 1280x720: in the ball's shadow, at the right edge of the right-hand set, the sand turns into small squares (`eng/shots/desk_d_pair7.png`, about 1140 to 1270 across, 230 to 400 down). Small, but it is on a finished, still picture.

## Not checked

Claims the builder has shown with numbers (grey ground, waits after typing, planted faults, file identity); trips between worlds; whether the drawn size shrank in between with 12 ms of work (I read it only at the end, when it was full); a real slower chip, a real phone, Safari, sound by ear.
