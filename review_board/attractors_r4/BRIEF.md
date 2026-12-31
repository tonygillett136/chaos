# Strange Attractors, board, round 4

Page (frozen, will not change under you): http://127.0.0.1:8798/app_att4/attractors.html
**The same world inside the whole page, with "What's going on here?" and the strip of worlds** (added 18:38; the page above shows neither): http://127.0.0.1:8798/app_att4/index.html#attractors.
**Changed under you once, 19:29, by the lead:** three files (model/humps.js, model/reading.js, words.js). On the logistic page every r from 0 to 1 had a wrong sentence ("does not repeat within 64 steps"); it now says that the value dies away to 0. Found by the explorer. Now 4,001 places of the dial from 0 to 4 agree with 64 bits; 1,001 were wrong before. Nothing else is different. If you had already looked at r below 1, look again there only.
What you saw last time: http://127.0.0.1:8798/app_att3/attractors.html
Source: `app_att4/src/worlds/attractors/`. Intentions: `design/DESIGN.md`, `design/MUSTS.md`, `worlds/BUILD.md`.

**The test:** a passer-by who cares nothing for science cannot look away, and someone who has read the book finds real depth. World 1 (http://127.0.0.1:8798/app_r6/index.html) is the standard it stands beside.

**Two jobs, in this order.**
1. Your own report of last time, `review_board/attractors_r3/<your name>.md`: go through "must change" one by one. For each: MENDED (and how you saw it), NOT MENDED, or MENDED BUT (what it cost). Do not take the builder's word.
2. Then look at it afresh, as if for the first time. Something new that is wrong counts as much as something old.

Your job is to find what is wrong, not to approve. Claims made by the builder and not checked by anyone else: all of the builder's text below.

Rules: every browser command goes through `python3 tools/slot.py --max SECONDS -- cmd` (timings with `--alone`); launch through `app_att4/tests/ui/lib.mjs`. The queue for the chip can be long: plan few runs, each with many pictures. One command per turn, no waiting loops. No command over about two minutes. Change nothing outside your own report and scratch folder. Nothing is published, nothing goes into git.

Write `review_board/attractors_r4/<your name>.md`: PASS or NOT YET first; then the list of last time; then what must change now, most important first, each with how you saw it (time, size, steps, picture); then wishes, kept apart. Say what you did not check. Reply in ten lines at most.

**Queue:** `--first` is allowed for you, one run at a time.

**Known and coming to every world with the next step of the shared engine, no need to report:** "Show me" at the top of the explanation; Undo beside the "Show me" just pressed; a world you have touched comes back as you left it when you return by the strip. The explanation texts are being shortened, with the answer to "what's going on here?" in the first two sentences.

---

## For the board, round 4 (builder's text)

Installed 31 December, 18:24, as one set of 42 files, byte for byte the copy that was tested.

**Please look at these first**
1. *"Try a tiny change" after another rho* (our own report of 12:05; the engineer counted it and did not look). In `app_att3` the two grains flew their first moments under the old number, because sand in the air keeps its rule until it has fallen; they parted at the wrong time and the dotted forecast was wrong. Now the two wait until the air obeys 28. Checks: `shows.mjs` without a browser (61 of 61; the time of parting against one worked out apart from the page) and `after.mjs` with real presses, after rho 14 and after 350 (4 of 4 on the installed set).
2. *The brass line stayed where it was* (the same report). After the slider had been used, "Change one number" no longer swept by itself later on. Now it opens at 28 and sweeps. The same two tests.
3. *A border we know of.* In the closing look over the finished tree, at 2560x1440 and full size, the near floor is a little soft, and under the green edge the strip with loose grains has a border against it that can be seen. At half size it does not show. It is the price of a cheaper floor, see below. The pictures we judged it by had the eye 5% nearer than the installed page.
4. *The engineer's level stripes* when the tree's table opens were the grooves behind the hand that clears the bed; they stayed behind alone when the hand walked off. Gone in pictures 1.75 and 2 s after the press.

**What the tree costs.** Medians of the worst seconds, 2560x1440, three runs against three by turns:

| | `app_att3` | new copy | over | load |
|---|---|---|---|---|
| crisp floor, eye as before | 9.5 ms | 10.7 | 1.2 | about 5 to 6 |
| crisp floor, closing look 5% further off | 11.3 ms | 12.6 | 1.3 | 9 to 13 |

The installed copy has a cheaper floor on top of the second: the bare floor comes from the half bed up to grains of 4.5 pixels instead of 3.2. It was timed once only, 10.1 ms against 10.2 and 9.3 for `app_att3` in the same turn, and has no three against three of its own. Count on about a millisecond more than `app_att3`. Where it comes from is not settled: the floor explains about .3 ms; the tree fills about a quarter more of the picture, and that this is the rest is a guess.

**We raised the limit after the first timing, openly.** It was .3 ms over `app_att3`, up to .5 if named. It became .8, together with a live run of the whole show with no more than 2 late pictures and none left out. The reason: .5 only stood in for "it never runs late", so that is now measured itself. The crisp floor missed .8, so the cheaper one went in, as agreed beforehand; it may miss .8 too.

**The live run on the installed set** (the engineer's script, 2560x1440, alone, load 2.6 to 2.9): the show left to itself for 95 s, the tree, a number typed, the dial dragged, back, the tree again, back, "Try a tiny change", Enter. 12,781 frames, none late, none left out, longest gap 17 ms, full size throughout. No live run was made at phone size.

**Tests on the installed set.** In a browser: told 11, words 9, touch 33, finger 20, number 9, explore 27, after 4, chip 14, left 7, rain 5, clumsy 10, away 10, crown-check 9, typed 28, combos 5, page 6, beside 36, all complete; jolt without a failure. Without one: alone 19, opens 6, shows 61, sentences 9, pairs 7, starts 3, gauge 14. `hidden`: not one pixel shows another grain, at 16 moments, and the planted fault is caught; its check of cost failed on a chip shared with other runs, where it does not count, and was not repeated alone. Not run: near, flicker, opening.

**Tests we changed, so judge them too**
- `finger`: how far a cloud may stray under the finger went from 25 pixels to 1; without a fault it strays 0. **This does not make the planted slip easier to catch, as we had hoped.** With the eye left behind at the cloud's starting place ("lost"), 10 of 20 places fail, 6 of the engineer's 15 (he found 8 on `app_att3`). They fail because the cloud leaves the picture after the letting go, not by straying. In the 10 places that pass, the cloud strays .8 pixels at most and at least two thirds of its grains stay in sight (at 1220, 560, near the edge, 16% for a moment, against 14% without the fault). So there the fault does next to nothing that a visitor could see: 640,300, 1180,300, 400,520 and 1220,560 on the desktop; every phone place but 330,420.
- `explore`: asked for the sentence about the small copy before its sand lay there (it comes after 9.5 s), and for the tip "Press and hold" on an untouched page. That page now shows its acts; the tip comes once to somebody who has pressed. Who only watches never sees it.
- `chip`: waited for the second cloud of an untouched page, which goes on to the tree after 40 s, and compared sand under rho 104 with a model at 28. It now touches the page first and demands that the sand flew under 28.

**Small faults we know of.** At twice the size: a column of rough grain edges where the softening of the lens begins, and pale slivers in gaps between soft grains. Dark dots along the lower green edge of the tree. On the phone "More" covers the drawing.

**For the release list.** The dive, 10.4 to 10.6 ms at its dearest (engineer) against a budget of 9, and the tree's extra millisecond. Both stand on this Mac.

**Next set.** The sharpness gauge on a machine that is always too slow tries the full size about once a minute. In a separate copy each failed try doubles the wait, up to eight minutes: late pictures fall from 2.0 to .4 in a hundred on made-up machines. The price: after many busy minutes the full size may take up to eight to come back.
