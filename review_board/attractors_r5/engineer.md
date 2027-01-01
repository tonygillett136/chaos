# Strange Attractors, round 5: the engineer

**PASS.** Nothing must change. At 2560x1440 and on the phone no picture was late and none was left out.

Frozen page `app_att5`, headless Chrome, this Mac mini, 1 January 2027, 03:23 to 05:40. Scripts and raw output: `review_board/attractors_r5/eng/`.

## Last time's list

I had nothing under "must change". My note then: the sentence "how high the turns of the path reach" was a mouthful. **MENDED:** "As the heating rises, sand falls from the top of the turns and draws a tree." I understood it at once, because that is what one sees.

## Live run, alone on the chip

| | Pictures | Late | Left out |
|---|---|---|---|
| 2560x1440, ten stretches (load 6.7 to 6.1) | 10,742 | 0 | 0 |
| Phone size 1170x2532, four stretches (load 6.1 to 5.2) | 7,862 | 0 | 0 |

- The ten: 45 s of the show; the whole tree; a number typed; the slider dragged; the way back, twice; the tree again; the pair; new clouds; Hénon.
- Full size throughout. Slowest script in any frame 4.7 ms.

## The 14 suites

The last change is one condition on the tree's first sentence. I ran the seven that go to the tree or look at sentences, all from `app_att5/tests/attractors`, none from `app/`.

| Passed | Checks |
|---|---|
| typed | 28 of 28 |
| touch | 33 of 33 |
| explore | 27 of 27 |
| beside | 36 of 36 |
| after | 4 of 4 |
| ways, wide and phone | 15 of 15 each |
| combos | 5 of 5 |

**Left out:** finger, number, chip, clumsy, jolt, henon, henon-rest. They test the hand, the sand, the chip and Hénon. That they are untouched is my reading of the code, not a result.

## The builder's claims

- **The tree's first sentence stays 6.3 s: true,** wide and phone. It goes at once when one types a number, goes back to the sand or opens the simpler tree. With Pause it stays its time and goes.
- **The calmer opening: true.** The eye turns .27 degrees a picture at most, wide and phone, twice each, no late frame. In `app_att4` I get 2.13 and 1.93 over the same 7 s, not the builder's 3.6. His figure may use another measure; the gain is real either way.
- **Two grains start 2.3 s after the press: true** from the flying sand, wide and phone (2.31 s). Just after going back from the tree it was 6.8 s on both, which is the known point.
- **"Change one number" after the slider rises by itself: true** (`after`, `ways`).
- **The level stripes: MENDED BUT.** See the first wish.

## Must change

Nothing.

## Holds

- **Lost device:** 16 cases on the real page, all came back without an error. What was pressed or typed while it was away was done.
- **Memory:** thirteen awkward closings leave 0 MB, 0 objects and no extra listeners. Ten trips to the Chaos Game and back hold the same 205.7 MB each time.
- **Hidden tab:** it falls silent, and no sound starts that nobody asked for.
- **Save picture:** 61 to 101 ms from press to download. The 6.8 s in `explore` belongs to that test, which holds the page still.
- **Pictures, 38 wide and phone:** the tree, the way back and the pair are whole.

## Wishes

1. About 1.5 s after "Change one number" fine level lines still lie beside the ridge as it passes, in both copies (`eng/shots/lines_app_att5_3.png`). Faint: I saw them only after raising the contrast.
2. The explanation says "Compare two grains" where the button says "Try a tiny change". Two names for one thing.

## Not checked

- **Flashing: NOT counted yet.** It follows for all worlds in its own sheet, `review_board/flashing/REPORT.md`, and it can still change this verdict.
- The 1991 screen: this world has no button for it yet.
- The seven suites left out; the cost of the dearest second, where the builder's 9.36 and 9.62 ms stand; a real phone, Safari, a slower Mac, sound by ear.
