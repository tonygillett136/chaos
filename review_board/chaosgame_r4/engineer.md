# The Chaos Game, round 4: the engineer

**PASS.** Both points I held it for are mended, and at 2560x1440 no frame was late in anything I ran.

Frozen page `app_cg4`, headless Chrome, this Mac mini, 31 December 2026, 17:56 and 20:53 to 21:41. Timings alone on the chip. Scripts and raw output: `review_board/chaosgame_r4/eng/`.

## Last time's list

1. **"Surprise me" searches in one go: MENDED.** 24 presses at 2560x1440, twelve 1.2 s apart and twelve .25 s apart: the longest held the page .8 ms (14.8 to 29.5 ms last time). Slowest script in a frame 6.8 ms, 0 late of 1,800.
2. **Six of ten faults unnoticed: MENDED.** I ran the builder's six new planted faults myself: 6 of 6 caught, each by the check meant for it.
3. **The gauge blind to missing pictures: MENDED.** With every fourth picture left out on purpose, the page went down a size (2048x1152); in `app_cg3` it did nothing. It had not come back up when I read it, about 25 s later.

## Measured at 2560x1440, alone (load 6.4 to 4.8)

| | Late frames | Pictures left out |
|---|---|---|
| The show, 136 s | 0 of 8,160 | 1 |
| Into a leaf, and a second one | 0 of 1,499 | 0 |
| A pull inside; more sand thrown; the eye near | 0 of 1,560 | 1 |
| One grain, 32 s | 0 of 1,920 | 0 |

- Full size in all of these.
- **What the way into a leaf costs: I have no valid figure.** I tried twice. When my script sends frames flat out, the new gauge takes that for a slow machine and draws smaller (1638x922 at the end of the second try, `eng/t3.txt`), so my 7.3 ms is not the cost at full size. The builder's 11.7 ms stands, over the aim of 9.
- **Live it holds:** the same second try at its own pace, 2560x1440 throughout, two leaves in and out again: 0 late of 1,514, none left out (load 8.3).

## Must change

Nothing.

## Holds

- **Lost device,** 16 cases, on the way into a leaf and inside one among them: all came back, no errors, and what was asked for while away was done.
- **Memory:** eleven awkward closings leave 0 MB, 0 objects, no listeners, controls or sounds.
- **Pictures,** 34 at 1280x720 over 250 s: nothing missing or broken. The first game now starts on bare sand, and the fern only appears as the jumps gather. That is much stronger than last time.

## The four sentences

- "Each jump is random. Keep watching." Good; it made me watch.
- "Press More to choose another shape." Plain, though I first read it as "press more often".
- "This leaf is N times smaller than the whole plant." Plain.
- "There is no part here to zoom into." Correct but stiff. "You cannot zoom in here" is what a person would say.

## Wishes

- "A single grain again, this time for a different shape." is not a whole thought. "Now a single grain draws a different shape."
- At about 128 s the fern hangs in the air in separate pieces for a moment while it changes. It looks like a mistake (`eng/shots/desk_a128.png`).

## Not checked

Phone size, the hidden tab and recovery after a slow spell this time; "What's going on here?" in the whole page; the builder's other planted faults; a slower chip, a real phone, Safari, sound by ear.
