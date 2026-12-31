# The magnets, round 4: the engineer

**PASS.** The new explanation, strip and step back have cost no smoothness, and lost devices and closings still hold. There is one fault on the phone, below; it is worth mending but does not stop me.

Frozen page `app_r7`, headless Chrome, this Mac mini, 31 December 2026, 17:57 to 19:53. Scripts and raw output: `review_board/world1_r4/eng/`.

## Last time's list ("before release")

1. **Test gaps: MENDED BUT.** The lost-device check now fails when its wait fails, and has a planted fault (read in `meets.mjs`, not run). Other gaps remain; see "Planted faults".
2. **A device lost mid-film: NOT MENDED.** The film is still handed over as finished (11.2 s, 13 MB), with no word. If the device is gone for good mid-film, the page says so, and a film still comes, 90 s long by its clock.
3. **Packed sheets kept: MENDED BUT.** 2560x1440: 178 MB at the start, 347 at the peak over four falls, 261 with a held table afterwards (355 and 290 last time). At rest after one fall, 12 sheets and 258 MB were still there after 30 s. My run was cut off before "six falls elsewhere".
4. **Drawing that fails five frames of every six: NOT MENDED.** 75 errors, no word.
5. **Real phone, Firefox, Safari:** still untried by me.

## Smoothness (alone; load 10.4 at the start, 5.4 at the end)

| 2560x1440 | Late frames | Pictures left out | Longest |
|---|---|---|---|
| The show, 120 s | 2 of 7,197 | 0 | 33 ms |
| "Show me: Zoom in to the edge" | 2 of 955 | 0 | 50 ms |
| The other four "Show me" | 0 of 658 each | 0 | 17 ms |
| A whole fall to 10,000 times | 1 of 1,930 | 0 | 33 ms |
| Phone size: the show, 60 s (load 5.6) | 0 of 3,598 | 0 | 17 ms |

Full size throughout. From hand-over to done, the chip takes 13 ms in the middle; the slowest hundredth takes about 90 ms in the show and the fall, 114 ms in the zoom. So a few pictures do pile up there. I did not find out at which moments. The page's own script: 0.6 ms in 99 of 100 frames, 12.1 at most.

## Should change (does not stop me)

1. **Phone: with the explanation open, the captions cannot be seen.** 390x844, all five "Show me". The page has a caption on ("The first weight stopped at the red magnet. The second started one grain away and stopped at the blue one."), but none is in any of my ten pictures (`eng/shots/phone_c*.png`). The sheet covers the lower half, where the caption stands. So on a phone the lesson of "Show me" ends without its sentence.

## Planted faults

Nine of my own, all in at once in a private copy, against `meets`, `smoke`, `explain` (1280), `worlds`, `wonder` and `clumsy`.

- **Caught, 2:** the strip opens the neighbouring world; the explanation stays open when More opens.
- **Not caught by these six, 6:** sound goes on when the page is hidden; sand is worked out behind 1991; no way out of an endless start; closing leaves the device alive; a map that cannot be drawn is not spoken of; sound does not come back after hiding. I did not run `tentimes`, which may catch the device.
- **Not decided, 1:** keys pressed while reading reach the picture. `explain` broke off at an earlier fault.
- The first three and the device were on my list last time.
- **One check fails on the good page too.** `wonder`: "the words say which ending it was not", 0 of ten presses, on the clean `app_r7` (`eng/clean.txt`). It looks for ", not " in the caption; the pair's sentence now reads "The second started one grain away and stopped at the blue one". So probably the check is out of date, not the page (inferred).

## Holds

- **Lost device:** five quick losses, 66 s of good frames, two more: all came back. It gave up at the sixth quick loss, with words, and 1991 opened from there.
- **Lost in a fall:** it came back, and the end picture looks right. In three more falls, two of them with a loss, the sand was exact within 3 s of the end, with or without the loss.
- **Closing** at rest, while rebuilding, falling, filming, taking a still, searching: no frames, devices, workers or controls left.
- **To Attractors and back six times:** 178 MB each time, .25 s to return.
- **Links** cut short, altered, or without a name: refused in words. A map or a deep fall refused by the chip: said in words; Undo brings the map back.

## As a visitor

- "Try a tiny change" and "Again, one grain away" stand together and sound like the same thing.
- "Do the same in a broad patch of the map." The same as what, if I read only this one?
- "Zoom in to the edge": of what? The text below explains it; the button at the foot does not.
- The rest is plain, and nothing sounds like an advertisement.

## Wishes

- On the phone, the saved pictures at the left are cut by the open explanation.

## Not checked

Signs cut at the edge, the hills' eleven pixels, the rows of grains, the builder's fault counts, a slower chip, a real phone or hidden tab, sound by ear, motion by eye.
