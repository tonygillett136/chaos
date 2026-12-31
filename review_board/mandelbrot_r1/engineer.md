# The Mandelbrot Sets, round 1: the engineer (short)

**NOT YET.** The pool vanishes from the screen, once for almost three seconds, near the end of the opening. The rest of what I looked at holds: lost device, sound, memory.

Frozen page `app_man1`, headless Chrome, this Mac mini, 31 December 2026, 05:49 to 07:55. As agreed, only what carries over to `app_man2`: no planted faults, no timings, no check of the fineness. Scripts and raw results: `review_board/mandelbrot_r1/eng/` (`c1.txt`, `c2.txt`, `c3.txt`).

## Must change

1. **Bare ground instead of the pool, near the bottom of the last fall.** 1280x720, every frame's mean brightness (0 to 255) read. The pool gives way in one frame to a blank beige ground, 159 to 161, and comes back as suddenly.

   | Run | Bare, seconds from the start | Beside it |
   |---|---|---|
   | 1 | 93.71 to 94.24 | about 36 before, 12 after |
   | 1 | one frame at 96.49, as the last pool changes to the first | 9 before and after |
   | 2 | 91.93 to 92.55 | 65 before, 49 after |
   | 2 | 92.70 to 95.60, on into the next act | 36 before, 11 after |

   So it is more than the one frame the builder expected. Pictures of run 2: `eng/shots/jumps.png` (before and after each jump).
   - Inferred from the code, not proven: once falling, `world.js` goes on whether or not `picture.tend` says the next sheet is full; only the first picture waits. Other work was on the chip in both runs, so a slower machine would probably show it more.
   - For `app_man2`: slow the fall, or keep the last sheet, until the next is ready, and test it with the chip kept busy.
2. **Lost twice, a tenth of a second apart: errors are logged.** "Cannot destructure property 'device' of 'object null'", twice, and "Cannot read properties of null (reading 'device')". The picture did come back. A build that has been overtaken should stop quietly.

## What holds

- **Lost device, real page, 15 cases:** falling, just opened, just after a press, pressed, typed, linked or "Almost the same" while away, two balls at the edge, side by side, one Julia set, climbing, stopped, twice (two ways), five times. All came back and drew; what was asked for while away was done; stopped stayed stopped. 180.6 MB after each of the five.
- **Sound:** never asked for, silent. Hidden: 0, at once and after 10 s, also when stopped, and when asked for and hidden at once. Switched off, it stays off after hiding and showing.
- **Memory:** the builder's figures are right: 273.2 MB at 2560x1440 (273.8 at most), 113.9 at phone size (114.5 at most). Ten awkward closings leave 0 MB and 0 objects. Ten trips to The Chaos Game and back: 203.8 MB at 1280x720 each time, 0.24 s to return.

## Wish

- Stopped, in view, it still hums: .014 against .048 going.

## Not checked

Fineness, late frames, stops of the page, the suites against planted faults; the bare ground on an idle chip or at other sizes; a real phone, a real driver crash (I destroyed the device), the sound by ear.
