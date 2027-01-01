# Strange Attractors, board, round 5

Page (frozen, will not change under you): http://127.0.0.1:8798/app_att5/attractors.html
The same world inside the whole page, with "What's going on here?" and the strip of worlds (the page above shows neither): http://127.0.0.1:8798/app_att5/index.html#attractors.
What you saw last time: http://127.0.0.1:8798/app_att4/attractors.html
Source: `app_att5/src/worlds/attractors/`. Intentions: `design/DESIGN.md`, `design/MUSTS.md`, `worlds/BUILD.md`.

**The test:** a passer-by who cares nothing for science cannot look away, and someone who has read the book finds real depth. World 1 (http://127.0.0.1:8798/app_r6/index.html) is the standard it stands beside.

**Two jobs, in this order.**
1. Your own report of last time, `review_board/attractors_r4/<your name>.md`: go through "must change" one by one. For each: MENDED (and how you saw it), NOT MENDED, or MENDED BUT (what it cost). Do not take the builder's word.
2. Then look at it afresh, as if for the first time. Something new that is wrong counts as much as something old.

Your job is to find what is wrong, not to approve. Claims made by the builder and not checked by anyone else: the calmer opening, the ground without stripes, the quicker start of the two grains, the new words and the live run.

Rules: every browser command goes through `python3 tools/slot.py --max SECONDS -- cmd` (timings with `--alone`); launch through `app_att5/tests/ui/lib.mjs`. The queue for the chip can be long: plan few runs, each with many pictures. One command per turn, no waiting loops. No command over about two minutes. Change nothing outside your own report and scratch folder. Nothing is published, nothing goes into git.

Write `review_board/attractors_r5/<your name>.md`: PASS or NOT YET first; then the list of last time; then what must change now, most important first, each with how you saw it (time, size, steps, picture); then wishes, kept apart. Say what you did not check. Reply in ten lines at most.

Queue: you may use `python3 tools/slot.py --first --max SECONDS -- cmd`, one ticket at a time, 390 s at most; `--alone` only for timings. Six builders use the same line, so a ticket may wait 5 to 15 minutes.

**Before you report these, they are known and being worked on (next sets):**
- Hénon's own story in the explanation, with two "Show me", and the 1991 screen of this world. Both are written and come next.
- Undo beside "Show me" is off here until a test shows that it brings everything back.
- **Pressed from the finished tree, "Compare two grains" needs about 6.5 s until the grains start** (app_att4: 4.25 s). From the cloud it is 2.3 s, after a change of rule 2.9 s.
- On the phone "More" covers the drawing. Marks in the tree, the sine curve.
- The dearest second of the tree costs 9.36 ms of the chip, the closing look 9.62: over the aim of 9, for the release.

---

# The builder's text (shortened by the lead)

**What is new since app_att4**
- **The level stripes at the right edge:** the shadow that the lying sand throws on itself was read again and again beyond the rim of the bed. It fades now with the sand.
- **The silver line** through "Turn down the heat" after a comparison: both compared grains leave.
- **The opening** is calmer: the eye turns .28 degrees a picture at most, was 3.6. The price: the cloud is smaller in the picture from 1.5 to 3.2 s than before.
- **"Change one number" after the slider** starts again at 28 and rises by itself, instead of an empty bed. Undo, a link or a saved picture bring your own number back, with the tree laid up to it.
- **Two grains:** after the press the old sand sinks, then they start (2.3 s wide and phone; it was longer and unexplained).
- The closing look rests three seconds longer. A sentence goes when what it says is no longer so. The explanation's first paragraphs are lighter, and some words are new.

**Checks:** live, alone: 22 stretches at 2560x1440 and on the phone, Hénon among them, 32,043 pictures, none late, none left out. Stripes 0.00 with the mend at both sizes, 17.2 and 20.9 of 255 without. Dearest seconds by turns: tree 9.36 ms in both, closing look 9.62 (app_att4 9.70).

**Changed after a result, so look twice**
1. The stripes' test measured the cloud's shadow too and failed (5.6 and 12.3, limit 1.5). It now compares the page with the same page without the lying sand's shadow. The limit stayed.
2. "Each word is true of the dial" waited for a sixth sentence that had been left out on purpose. It now asks for five exact sentences in their order.
3. The test of falling sand gave two grains 8.5 s to part; some fly 20 s. It now waits about 33 s, and a planted pair that never parts is noticed.
4. Start of the grains: limits .3 s for the words, 2.5 and 3 s for line and grains, a line of its own after a change of rule (measured wide only).
5. The way to the tree turns .37 degrees a picture (phone .53), over the limit of .3 set for the opening. Accepted by the lead: an even motion that you have passed before.
6. In a comparison the forecast goes as soon as the grains part, also when it has not been read to the end: 3.2 and 4.6 s in 2 of 12 pairs, where reading takes about 5.3 s. Better early than untrue.

**A fault of the page found on the last night:** the tree's first sentence went after 4.6 s and now stays 6.3 s. After this one change the following were not run again, all had passed just before: touch, finger, number, explore, after, chip, clumsy, jolt, combos, henon, henon-rest, typed, beside, ways.

**Engineer, please first:** your own live run, and the 14 suites named above as far as you think them touched.

**Not checked by anyone:** a real phone, Safari, a slower Mac, the sound by ear.
