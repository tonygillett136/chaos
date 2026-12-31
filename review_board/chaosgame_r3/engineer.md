# The engineer: The Chaos Game, round 3

**NOT YET, by one small point:** "Surprise me" can stop the page, usually for a frame, now and then for much longer. Everything of last time is mended, and the drawing holds at 2560x1440 and at phone size.

Frozen page `app_cg3`, headless Chrome, this Mac mini, 31 December 2026, 11:57 to 13:28. Timings alone on the chip; the load of the whole machine stands beside them. Scripts and raw output: `review_board/chaosgame_r3/eng/`.

## Last time's list

1. **Choosing a plant holds a frame: MENDED.** All 49 chosen in turn by their pictures, at 2560x1440 and at 1280x720: longest press 6.0 ms, press and next frame together 6.6 ms, slowest frame after 1.5 ms, 0 late of 1,959 at each size (load 5.1 to 7.7).
2. **"Show all 49" gives frames of 50 ms: MENDED.** Slowest script in a frame 8.6 ms, 0 late of 482 and, in a second run, of 481 at 2560x1440; 0 of 480 at phone size.
3. **Planted faults (from round 1): MENDED BUT.** Of ten new ones of mine, four were noticed. See "must change" 2.
4. **Memory after closing (not reached last time): good.** Eleven awkward closings leave 0 MB, 0 objects, no listeners, controls or sounds. Ten trips to Attractors and back on the real page: 130.3 MB each time.

Also seen again: hidden tab silent, sharpness back within 24 s of a slow spell, 16 lost-device cases on the real page without an error (on the way into a leaf, inside one, and a rule added while the chip was away among them).

## Must change

1. **"Surprise me" searches for its rules in one go** (`surprise()` in `build.js`, up to 400 tries). On the page four presses held it 14.8, 18.9, 19.1 and 29.5 ms. In node, 1,000 times: middle 15.7 ms, more than one frame in 430, over 74 ms in one of a hundred, longest 184 ms. The builder's `stops` suite does not press it. The search is chance, so a few tries by hand will not show the long ones. Do it a little in each frame, as the small pictures already are.
2. **Six of my ten faults went unnoticed** by guard, own, labels, over, keeps, round, hand, bench, pulls, deep and clumsy, all ten put in at once:
   - a grain put down somewhere starts from its usual place;
   - the dice make no sound;
   - dragging the sand does not move the picture;
   - Ctrl Shift Z undoes instead of redoing;
   - "Remove this rule" does nothing;
   - the show says the tree is made with nine rules.

   Noticed: "Surprise me" dead, "Less sand" gives more, an empty link, "Zoom out" dead. I did not run referee, choose, stops or the timed suites on the faulty copy.

## Pictures left out by the page itself

`world.js` draws no picture while two are waiting for the chip. A check for late frames cannot see that. So I counted pictures (`eng/drawn.mjs`; with every fourth picture left out on purpose it says 24.7%, while "late" says 0).

| Run at 2560x1440 | Pictures left out |
|---|---|
| 12:01 to 12:07, More open: into two leaves | 222 of 961 |
| the same run: a pull inside; more sand thrown | 91 of 481; 20 of 720 |
| 12:47, More closed: fern, two leaves, out again | 0 of 1,515 |
| about 13:25, the first run's order again, More open: leaves, pull, sand thrown | 0 of 1,500; 0 of 480; 0 of 720 |

**Seen once, not reproduced in two tries.** I do not know the cause; other work on the machine is likely but not shown. I do not hold it against the page. The rest of that first run lost at most 3 pictures in any part, 1 of 8,161 in 136 s of the show. The dearest half second of the way into a leaf costs 9.9 ms a picture, the untouched fern 6.6 to 7.1.

What it does show: **the gauge is blind to it.** The size stayed at full while a quarter was missing. In node the gauge does nothing at 23% left out and gives way at 33%, for it judges by the middle one of forty gaps. On a slightly slower machine the page could stutter for good and never soften. I would let it count the long gaps too. Not a stop for this round.

## Late frames at 2560x1440

0 of 8,160 in 136 s of the show, the second minute included; one of 4,439 in the leaf, pull, throwing, near and one-grain parts, 0.2 s after sand was thrown. Phone size: 0 of 3,360. Graphics memory 163.6 MB, 135.1 at phone size.

## As a visitor

Pictures looked at: 34 at 1280x720 (178 s of the show, the game, a leaf, the panel, the 1991 screen) and 18 at phone size (64 s of the show, then the same). Nothing missing or broken. The words read well. Two that made me stop: "Start game" does not say what the game is until the line has come and gone, and "Balance the sand" does not say what is out of balance.

## Wishes

- Going into a leaf holds the page 19 ms, once. "Save picture": one frame of 10 to 21 ms.

## Not checked

The second minute at phone size, a grain lost to the chip in the middle of its first slow jumps, a real phone, Safari, a slower Mac, a really hidden tab, the sound by ear.
