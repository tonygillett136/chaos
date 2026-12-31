# Strange Attractors, round 1: the engineer

**NOT YET.** It does not stutter, does not leak, and is silent when it should be. What stops it: the picture never gets its sharpness back after one slow spell, a rule of `worlds/BUILD.md`; and its tests noticed none of 11 planted faults. Both are short work.

Seen on the frozen page (`app_att1`), headless Chrome, this Mac mini, 31 December 2026, 02:00 to 03:40. Timings alone on the chip, load average 2.6 to 5.5. Scripts and raw results: `review_board/attractors_r1/eng/`.

## Must change

1. **Sharpness only ever falls** (`show.js`, `ease`; BUILD.md line 38 says it must climb back). 1280x720: I made each frame at least 32 ms long for 7.5 s, then stopped. Canvas 1280x720, then 1024x576, then 794x446, and still 794x446 at 10, 20, 30 and 40 s, with 0 late frames of 179 at the end. One busy spell on the machine and the visitor has a soft picture until the page is opened again. `eng/slow.mjs sharp`. Climb back without see-sawing, and have `slow.mjs` test it: today that test ends at "never less".
2. **The tests cannot see much of what a visitor is told, hears or gets back.** I planted 11 faults together in a private copy and ran four suites. All passed: touch 33 of 33, number 9 of 9, page 6 of 6, clumsy (5 s a visit) 10 of 10. The faults:
   - `quiet(true)` does not silence it; closing the world leaves its sound context open; the dust sings one note whatever it does
   - "a thousandth apart" is .3 apart; the words about the band are wrong; "comes back every 4 steps" says 5
   - the brass wire is not the rule in use; the pulse is upside down
   - Undo of your own pinch does nothing; the speed dial does nothing; after a lost device the lines already drawn are gone

   I looked at the copy to be sure they bit: six did on the page (`eng/p1.txt`); the note, the band's words, the wire and pulse, and the lost lines I know only as edits to the source. Not run against them: tour, chip, slow, opening. The faults to try again are in `eng/plant.py`.
3. **What is asked for while the device is away is lost, and the page then disagrees with itself.** Real page, 1280x720. Device destroyed, "One number" pressed (or a link opened) before the new one came: the state says tree (or one value), the screen shows the dust and the dust's buttons, with no words, and it stays so (looked at 5 s later). "Copy a link" copies that state, so it would give away something not on the screen (from the code). A second press puts "One number" right. Cause: `show()` returns when there is no picture, and nothing follows the state again after `build`. `eng/lost.mjs One_number,link`, `eng/shots/lost_link_opened_while_away.png`.
4. **Lost while stopped, the tree comes back as bare sand.** "One number", 12 s, Pause, device destroyed: 2,070 cells of sand before, 0 after, 3 s later, and nothing is drawn until "Go on". `eng/shots/lost_tree_stopped.png`. Running, it also starts again from the left (pen 3.52 before, 2.81 after), which I would accept.
5. **The eye's path is planned in one go on the page's own thread.** 17.8 ms of script in one frame at 2560x1440 when the second pinch began, 5.8 to 10.8 ms at each "Back to the dust", up to 10.4 ms on Enter, 7.7 ms at phone size. BUILD.md line 37 allows "a few ms". None of these made a late frame here; on a machine half as fast the first would (inferred). Plan it over several frames while the old dust falls: there are 4 s.

## What I found good

**Frames at their own pace** (late: a gap over 21 ms; full fineness throughout)

| | 2560x1440 | phone, 1170x2532 |
|---|---|---|
| opening, 60 s | 0 of 3,600 | 0 of 3,600 |
| "Almost the same", 24 s | 0 of 1,440 | 0 of 1,440 |
| the tree, 28 s | 4 of 1,676 | 0 of 1,680 |
| the tree at four times speed, 14 s | 5 of 834 | 0 of 840 |
| "One value", 9 s | 0 of 540 | 0 of 540 |
| "One loop", 14 s | 5 of 835 | 0 of 840 |
| "Two still points", 14 s | 0 of 840 | not run |

All 14 late frames (33 to 50 ms) came 0.1 to 0.3 s after an action in the first moment after the page was ready. On a page 9 s old, four rounds of "One number" and "Back to the dust" gave 0 late of 3,840. So: the start of the page, not the tree.

**Back to back, chip and page together, ms a frame, worst second** (builder's claim: 8.9 at worst, the opening close-up)

| | 2560x1440 | phone |
|---|---|---|
| opening, 52 s | 9.77, at 43 s, dust falling (close-up 9.21) | 7.84 |
| tree | 10.66, in its second second; about 5.2 once drawn | 10.00 |
| One value | 5.29 | 4.79 |
| Almost the same | 6.15 | 5.59 |
| One loop | 7.98 | 6.83 |

The worst moment is therefore the change to the tree, a little over the 9 ms budget, not the close-up. It still fits a frame of 16.7 ms.

- **Memory.** 295.8 MB on the chip at 2560x1440, 269.7 MB at phone size, the same in every view. Ten openings closed at awkward moments (long press waiting, two grains, being mended, no device, reading back, sound on): 0 MB, 0 objects, no listeners, controls or sound left. Ten round trips to the chaos game on the real page: the same 196.2 MB each time, about 0.24 s to come back.
- **Hidden tab, real page.** Never asked for: no sound is even made after hiding and showing. On, then off, then hidden and shown: stays suspended. On: fades to nothing when hidden (only the echo's tail), returns when shown. Asked for and hidden at once: silent until shown. Stopped: silent.
- **Lost device, real page.** Close-up, finger down, finger set down and lifted while away, two grains just let go or half way (both lines came back), one value with two let go, a rule just changed, a second loss while mending, five losses 2 s apart: all came back moving, no bad numbers, no errors.
- **Long stories and links.** 130 pinches, 100 undos and 100 redos at one a frame: 0 late. Links to the tree, one value, another rule and an extreme pinch open in under 4 ms with 0 late frames. Twelve changes of view undone at one a frame: 1 late. Dragging the dial: 0.2 ms at most.

## Wishes

- The change to the tree is the dearest second; draw the bed at half fineness through it, or start the pouring after the eye has settled.
- Screens held to 30 frames a second (a laptop saving power): by the code, every gap counts as slow, so the picture goes to half size though the chip is idle. Judge by the cost of a frame, not the gap.
- A link may carry any r from 0 to 400, but the dust obeys only 14, 28 and 350. A hand-made link with 99.96 showed the loop of 350, said "The dust has found one loop", and kept 99.96 in the state. Refuse it in words, or obey it.
- `motion.mjs` reads `T.picture`, which this page no longer has: mend it or drop it (read, not run).

## Not checked

A real screen, a real phone, Safari, a slower chip, a real driver crash (I destroyed the device), a tab hidden by the browser itself (I told the page it was hidden and withheld frames), the sound by ear, the builder's 97.8% and 91%, and the world's suites on the untouched copy, which the coordinator is running.
