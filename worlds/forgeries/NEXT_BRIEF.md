# Fractal Forgeries: notes for the next brief

Begun 1 January 2027, 09:35. Nothing here is in `app/`; it goes in only after the board's verdicts on `app_for3`.

## The version the board is looking at

- In `app_for3`, 89 of the 317 pairs of state and press that can be pressed break at least one promise (count without a browser, 1 January, 09:29). Most often nothing new is said or shown within 3 s (63 pairs). It was installed with all its suites passed: none of them asked this.
- **Confirmed in a browser:** who makes it rain once at 22 s and then only watches gets no line and no "Drop two on a ridge" in 30 s (reported by the rival).
- **Also confirmed in a browser (09:35):** "Show me" at 11 s gave no answer for 17 s; "Different hills" from close by left the eye close; "Show me" during Pause had not got there after 30 s.
- `app/` has the same faults: there only the 1991 screen was added.

## The working copy

- **The same count:** all 317 pairs pass; as a slow machine (20 pictures a second) all 307 that can be pressed then (1 January, final file, 09:35).
- **Made up in this count:** the chip only counts steps; the worker's answers and their times are guesses. The picture is not looked at.
- **In the browser:** the visit at 22 s and 11 sample pairs pass. They ran while the file was still being changed, so they must run again on the final set. Of eight more pairs six passed; two could not be pressed at the moment chosen, and need a better one.
- **Planted faults:** five for the new promises, all caught.

## Changed in the test after a failure

- The first judge counted lines that had nothing to do with the press. Now they do not count.
- A tap during Pause may take .25 s until time goes on, not .1: the click takes .06 s, and the picture tells the place under it two or three pictures later.
- "Move one hill" took 3.05 s on the slow machine: the page was mended, not the limit.
- The sample pair "the ridge button at 86 s" could not be pressed at that moment; it is now taken at 38 s.

## Still to do before the set

- All suites and all planted faults on the final copy. `no_offer` needs the new text of its line.
- The rain's cost: second act timed by pass, then coarser search and light in quarters (see DESIGN.md).
- On a phone the explanation's own Pause button follows up to .7 s late; shared file, next set of its builder.
- On a slow machine a storm that falls again is now held to about 28 s: a live run must show that this costs no pictures where the chip keeps up.
- **Unexplained, to be named until a cause is found:** in one of the live runs before `app_for3` 10 pictures were late and 9 left out (16 of the 19 after "Move one hill", 3 with the pit by hand).
- **Cost limit, fixed by the lead on 1 January:** 12 ms while it rains, 9 ms at release. It no longer moves with the last copy.

## To take over into the next set (1 January, 13:23)
- From `app/`: the dark for long ways, the top speed for the hand, the panel in one step (`world.js`, `show.js`).
- The standing view of a visitor's drops (`CLOSE` in `show.js`): the lead chose it and wants it kept whatever flights the art director chooses.
- `darks.mjs`: one press brings at most one dark, without a press at least 5 s between two.
- The list of presses (3,007 of 3,007) ran without the real page's clock, and so never met the case the passer-by met: a press during the first rain, answered 10.6 s later without a word. `wish.mjs` plays that case on the real page; in the working copy the answer now stands within .04 s.

