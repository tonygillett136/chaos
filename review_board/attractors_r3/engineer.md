# Strange Attractors, round 3: the engineer

**NOT YET.** Everything of last time is mended and this copy runs as smoothly as the last. What stops it are the two faults the builder reports himself; I add one small fault of the picture.

Frozen page `app_att3`, headless Chrome, this Mac mini, 31 December 2026, 13:27 to 15:46. Timings alone on the chip; the load of the whole machine stands beside them. Scripts and raw output: `review_board/attractors_r3/eng/`.

## Last time's list

1. **A value of the dial can freeze the page: MENDED.** 313.36, 317.47 and 229.79 typed, the dial let go at 316, Undo, two links to 99.96: longest gap 16.8 ms each time (150 ms before; load 4.1). My own eleven cases: 0 late, handlers at most 0.6 ms, script in a frame at most 6.4 ms, with beta typed (load 3.7). In node, 340 settings: the longest single slice 4.7 ms (up to 171 ms in one go before).
2. **The way back to full sharpness forgives nothing: MENDED BUT.** Gauge alone, in node: after a busy spell of 8 s the size is full again in 36 to 41 s, and a third spell costs no more than the first. The cost: a machine that is a little too slow for full size tries it again about once a minute for ever, and gives way 2 to 3 s later each time. Not run on the page, by order.
3. **Planted faults:** not due before stage 3.

## Timed afresh, as you asked

| | Late frames | Pictures left out | Load |
|---|---|---|---|
| 2560x1440: opening, tree, number typed, dial dragged, back, there again, back, "Try a tiny change", Enter | 1 of 9,779 (33 ms, 18.7 s into the tree) | 0 | 14.1 to 11.8 |
| Phone size: opening, tree, back, "Try a tiny change" | 0 of 7,861 | 0 | 4.5 to 2.9 |

Full size throughout. The tree's worst second costs 8.59 ms a picture, the way back 8.54, against 9 (load 6.1 to 5.1).

**The dive:** over budget, no dearer than before. 2560x1440, 22 to 34 s of the opening, `app_att3`, `app_att2`, `app_att3` by turns (load 6.3 to 7.0): dearest second 10.6, 11.4 and 10.4 ms a picture. Over 9 ms at 23, 26, 27, 30 and 31 s in all three runs. The builder said 9.9 to 10.0; I get a little more, on a busier machine.

## The changed measures

- **The finger: a fair measure.** 15 of 15 places pass; the largest jolt is .0282, at 290, 420 on the phone, against .0325 allowed. With a jolt planted, 0 of 15 pass; with the cloud slipping from the finger, 7 of 15. So the slip is caught in eight places only, and the three phone places I kept passed it with 2 to 7 px. If a slip that small is meant to be allowed, say so in the suite.
- **The pinch that leaves the finger near the edge:** at 1220, 560 on the desktop 14% of the grains are in sight at the worst moment, and under 60% for .13 s. I would let that pass; nobody can judge a cloud in .13 s.
- **The dive over budget:** I would let it stand for this Mac. The same seconds ran live with 0 late of 2,700 frames, and six milliseconds of room are left. A chip a little over half as fast would be late here first, so it belongs on the list for the release.

## Must change

1. **The two faults the builder reports himself** (brief, 12:05). Not looked at, counted as he asks: "Try a tiny change" after another rho lets the two grains fly under the old number, so the forecast is wrong; and the brass line stays where it was after Butterfly. The first makes the page say something untrue.
2. **Fine level stripes in the bare sand when the tree's table opens.** 1280x720, first press on "Change one number", before the pen starts (rho still 28): right of the middle, a patch of thin horizontal lines with a slanting straight right-hand edge. Gone in the next picture, at rho 53. Faint, but it is the emptiest moment of the picture. `eng/shots/desk_b2.png`, about 860 to 1000 across, 80 to 240 down. It is in `app_att2` too (`attractors_r2/eng/shots/desk_b2.png`); I missed it last time. I do not know the cause, nor how long it stands.

## Holds

- **Lost device,** 16 cases on the real page, in the tree, on the way back, stopped, twice and five times among them: all came back, no errors, and what was asked for while away was done.
- **Memory:** 305.2 MB at 2560x1440, 277.3 at phone size, the same through every view. Thirteen awkward closings leave 0 MB, 0 objects, no sounds.
- **Hidden tab:** silent within a few seconds; asked for and hidden at once, silent, and there again when shown.
- **Pictures:** 17 at 1280x720 and 17 at phone size. Nothing else missing or broken.

## As a visitor

The words are plain. These made me stop:
- "The heat, rho, rises from left to right. The sand marks how high the path climbs on each turn." Two facts at once, "rho" unexplained, and it stands over an empty table.
- "At 160: the path repeats, with 2 different heights." Heights of what is only clear to somebody who read the line before.
- "Follow one value", "Plot over time", "Cobweb plot": names for people who know them already.

## Wishes

- The builder's `near.mjs` stops with an error on this copy and on `app_att2`: it asks for a pass called "draw", which is three passes while hidden grains are skipped. My mended copy is `eng/dive.mjs`.
- 305 MB of graphics memory at rest is a lot: Forgeries and The Chaos Game hold about 150 to 165 at the same size.

## Not checked

Sharpness on the page after a slow spell (left out by order), planted faults, ten trips between worlds, the builder's other suites, a slower chip, a real phone or screen, Safari, a really hidden tab, the sound by ear.
