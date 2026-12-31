# Strange Attractors, round 2: the engineer

**NOT YET.** All four points of last time that were due are mended, and the new tree runs without a late frame. One new thing stops it: choosing a value of the dial can freeze the page for 156 ms.

Frozen page `app_att2`, headless Chrome, this Mac mini, 31 December 2026, 06:14 to 09:17. Timings alone on the chip. Scripts and raw results: `review_board/attractors_r2/eng/`.

## Last time's list

1. **Sharpness only ever falls: MENDED BUT slow, and slower each time.** 1280x720, frames of at least 32 ms for 7.5 s: down to 640x360, back to 1280x720 between 80 and 90 s after the spell, 0 late of 180 at the end (`slow.mjs sharp`). The cost: see "must change" 2.
2. **11 planted faults not noticed: not looked at,** due in stage 3, as agreed.
3. **What is asked for while the device is away is lost: MENDED.** Real page: "One number", a link, a press, a long press, "Almost the same", Pause and a typed number, each while away; each was done afterwards, and state, buttons and picture agreed.
4. **Lost while stopped, the tree comes back bare: MENDED.** Its own tree stopped at 150.79: 90,920 cells of sand before, 90,952 after, still stopped, and "Go on" goes on. The simplest rule's tree comes back too (4,584 before; 7,811 after).
5. **The eye's path planned in one go: MENDED.** Most script in any one frame: 2.2 ms at 2560x1440 (was 17.8), 2.0 ms at phone size, through pinches, the tree, the way back and Enter.

## Must change

1. **A value of the dial can freeze the page.** `told()` and `follow()` call `kind()` (`model/kinds.js`), which works out in one go what the setting comes to. 1280x720, on the page (`typed.mjs`):

   | Done | Page held | Longest gap between frames |
   |---|---|---|
   | 313.36 typed in the tree | 156 ms | 150 ms |
   | 317.47 typed | 155 ms | 150 ms |
   | dial let go at 316.1 | 156 ms | 150 ms |
   | Undo of that | 155 ms | 150 ms |
   | 229.79 typed | 110 ms | 100 ms |
   | 200, 160 typed | 24, 22 ms | none late |
   | link with rho 99.96 opened | 53 ms | 33 ms |

   In node, `kind()` alone takes more than 10 ms for 219 of 292 values from 1 to 400, 171 ms at the dearest. BUILD.md allows "a few ms". It happens just where the page says "Turn the dial, or type a number." Do it in a worker, or a little in each frame, or beforehand. `eng/kindcost.mjs` lists the dear values.
2. **The way back to full sharpness forgives nothing** (`gauge.js`: `tried` only ever rises). The gauge alone, on machines made up in node (`gaugesim.mjs`): one busy spell of 8 s, full size after 84 s; three such spells three minutes apart, full size about 16 minutes after the third; four caused by another program, about 19 minutes after the last. Double the wait only after a try that failed, as the Chaos Game's copy of this file already does.

## What is new, and holds

- **The tree poured by the butterfly, and the way back.** Late frames at its own pace: 0 of 9,781 in 163 s at 2560x1440 (opening, tree, dial dragged end to end, back, there again, back again, "Almost the same", Enter), 0 of 5,640 in 94 s at phone size. Full size throughout. Pictures looked at, 17 at each of two sizes (`eng/shots/desk.png`, `phone.png`): nothing missing or broken.
- **Hidden grains skipped.** Which grain each pixel shows, with and without: the same to the pixel at 24 of 25 moments at 2560x1440 and at phone size, the dive and sudden jumps of the eye among them. The 25th was falling dust, which moves on at every drawing; held still, with a control, it is the same too (`skip2.mjs`).
- **Lost device, 16 cases on the real page,** the tree half poured, on the way back, twice and five times among them: all came back, no errors.
- **Sound:** silent when hidden, in the dust, the tree and one value; asked for and hidden at once, silent; stopped, silent.
- **Memory:** 305.2 MB at 2560x1440 (295.8 last time), 277.3 at phone size (269.7). Thirteen awkward closings leave 0 MB, 0 objects.

## Wishes

- With sigma or beta changed, script per frame goes from .1 to 1.5 ms, 3.8 at most. Probably `aim()`, which follows 30 units of motion again in every frame (up to 3.3 ms in node); keep its answer while the rule stays the same.
- A link to one value, opened over the dust, showed bare sand for the 5 s I watched after a lost device. The code waits 5.4 s for the sweep of the hand each time.
- More open at 1280x720: the left end of the tree is pushed off the picture (`shots/lost_B_tree_stopped.png`). More is coming in stage 3.

## Not checked

The cost on the chip (I did not doubt it), the builder's suites, planted faults, zoom and what else is known for stage 3, a real screen or phone, a slower chip, the sound by ear, ten trips on the real page.
