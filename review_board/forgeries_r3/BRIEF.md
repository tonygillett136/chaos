# Fractal Forgeries, board, round 3

Page (frozen, will not change under you): http://127.0.0.1:8798/app_for3/forgeries.html
The same world inside the whole page, with the strip of worlds ("What's going on here?" now opens on both pages): http://127.0.0.1:8798/app_for3/index.html#forgeries.
What you saw last time: http://127.0.0.1:8798/app_for2/forgeries.html
Source: `app_for3/src/worlds/forgeries/`. Intentions: `design/DESIGN.md`, `design/MUSTS.md`, `worlds/BUILD.md`.

**The test:** a passer-by who cares nothing for science cannot look away, and someone who has read the book finds real depth. World 1 (http://127.0.0.1:8798/app_r6/index.html) is the standard it stands beside.

**Two jobs, in this order.**
1. Your own report of last time, `review_board/forgeries_r2/<your name>.md`: go through "must change" one by one. For each: MENDED (and how you saw it), NOT MENDED, or MENDED BUT (what it cost). Do not take the builder's word.
2. Then look at it afresh, as if for the first time. Something new that is wrong counts as much as something old.

Your job is to find what is wrong, not to approve. Claims made by the builder and not checked by anyone else: every suite clean once on this copy; 23 of 23 new or changed planted faults caught, each by its own check; 44 old faults still to run on this copy; three live runs (see below)

Rules: every browser command goes through `python3 tools/slot.py --max SECONDS -- cmd` (timings with `--alone`); launch through `app_for3/tests/ui/lib.mjs`. The queue for the chip can be long: plan few runs, each with many pictures. One command per turn, no waiting loops. No command over about two minutes. Change nothing outside your own report and scratch folder. Nothing is published, nothing goes into git.

Write `review_board/forgeries_r3/<your name>.md`: PASS or NOT YET first; then the list of last time; then what must change now, most important first, each with how you saw it (time, size, steps, picture); then wishes, kept apart. Say what you did not check. Reply in ten lines at most.

## What the builder says about this copy

**What to look at.** 0 to 30 s: rain carves the smooth sand. 30 to 60 s: two drops, then the ball. From 67 s: the valleys fill in sight and the whole storm falls again, first with one drop missing, then with other drops. By hand: "Move one hill", "Leave out one drop", "Change all the rain", raining by hand, "What's going on here?".

**The four NOT YETs of round 2**
- **Referee:** the count of moved rivers used "river" in two senses. Now rivers (a twentieth of the land) and smaller streams are counted and named apart.
- **Art director:** (1) the line said it rains while nothing fell: it now comes when the rain falls. (2) Labels printed over each other: labels that would meet are joined, and say "small details" and "large shapes". (3) Pale dots on Mountain's sea: gone, they were loose grains.
- **Explorer:** (1) the second rain fell on valleys already cut: see 67 s. (2) Roughness: the same new labels; if the sand is too slightly rough to measure, or the number typed is below 2.06, the page says so. (3) Long silence after a press: nothing is worked out unseen any more; the storm is replayed in about 16 s. "Move one hill" is there.
- **Engineer:** (1) pictures piled up on the chip: two at most now, four until 30 are finished. After "Change all the rain" up to six waited in app_for2 and a picture took up to 100 ms; here at most two, 25 ms. (2) The rain is too dear: **not mended.** The hidden rain is gone, but the second act costs about 1 ms more than in app_for2 (middle 14.1 against 13.0 and 13.4 ms, 2560x1440).

**Live runs** (2560x1440, alone; late + left out). The limit was 2. Left-out pictures have counted since 31 December, 20:49: changed by the lead after a result in another world.
- Before the mends: 1 late of 8,199, withdrawn, because 8 pictures not drawn had been overlooked; then 1 + 6 of 12,054, missed.
- After that miss the lead made a new rule, before the next runs: three runs, all reported, two of them within 2, the worst at most 4.
- First three: 1 + 0, 1 + 0, **10 + 9**. Not installed. 16 came after "Move one hill", 3 with the pit by hand. **Cause not known;** the computer's load rose from 6.1 to 13.3 in that run.
- Then those steps again, by turns: rain and pit 1 and 8 in app_for2, 0 and 1 here; hill 0 and 0. No code changed.
- Three on this copy: **1 + 2, 1 + 0, 1 + 0** of 11,712, 10,481 and 10,482. Rule kept.

**Changed after a failure, or after a planted fault slipped through**
- Dearest moment: .3 ms over app_for2 allowed, widened by the lead to 1.0 on 31 December, about 18:55.
- Opening: no hold before the third picture was clean in one run of two; the present rule is the second attempt, clean in two of two. `pile` then judged by half a second, failed on a busy chip, and now counts finished pictures, as the page does.
- Rim of the careful rays: the reference held the patch too, so 17.6 and 3.5 are void. Now 2.1 to 3.1 clean, 28.5 to 52.9 planted, limit 6. The count of 8 by 8 blocks is printed, not judged.
- `bench undo` looked one picture too early (4 to 29 ms, older copies too); it now allows half a second.
- `same_show`: the new show was compared with the first storm only, now with every storm shown.
- `deaf_rain`: a free chip hardly shows it; the check now tells the page how long the chip took.
- `covered`: new check that the picture makes room for More. Its first yardstick was mine and wrong (190 px; the page intends 175 and moves 173).
- `away_rain`: the device went a fixed 300 ms after the press, now while the valleys fill.
- One planted fault changed nothing that can be seen; it was replaced and is not counted.

**Known faults and limits**
- While a hill moves, a picture takes about 20 ms instead of 14, and may narrow to 2253.
- `bench aside` once took 20.2 s (limit 18), then 15.9 twice alone: not explained, nothing to compare with.
- Pressing Sound costs one late picture (117 and 150 ms in two runs).
- After a change of picture during Pause the water settles once, for about 3 s.
- Teeth on the crest where light meets shade, in app_for2 too: cause unknown.
- About one in seven pairs of drops near the front edge cannot both be seen.
- The passer-by's 7 s ring after a hold did not come back in one run on either copy: please try again. Rain all over the land is not measured.
- Roughness still stops at 2.50; Clouds are missing.
- **Flashing has not been counted.** The engineer counts it for every world.

**Planted faults still to run on this copy: 44.** From what I can still find in my own logs: 26 were last caught on 31 December, on working copies between app_for1 and this one. `asked_wrong` and `feeble_ridge` were not noticed then; their checks are mended but not seen to work. `twin_far` was caught once and then broke off. For 15 I find no record: own_words, always_fewer, same_rain, no_offer, same_ridge, said_early, dry_way, proof_unasked, clouds_price, early_sound, away_line, away_tap, words_covered, words_beside, any_number.

**From the lead.** Changed after results by the lead, so judge them too: the dearest moment (1.0 ms over app_for2 allowed), left-out pictures counted, and the rule of three live runs. Known and coming, no need to report: counting of flashes, clouds, roughness to 3.00, the 1991 screen of this world.

`--first` is allowed for this review: `python3 tools/slot.py --first --max SECONDS -- cmd`, one run at a time each.

**`app/` is no longer the same as `app_for3`** (1 January, 08:16). In Forgeries it differs only by its 1991 screen: the folder `x1991/` and two lines in `world.js` that open it. You are judging `app_for3`, which does not have it. Outside Forgeries, other builders' files in `app/` differ too: 1991 screens and tests.
