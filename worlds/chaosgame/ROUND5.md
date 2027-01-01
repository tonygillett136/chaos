# The Chaos Game, board, round 5: the builder's text

You last read `app_cg4`. Since then three sets went in, one after the other. Every claim here is the builder's; check it. Times are from opening the page and touching nothing.

## What is new, and where to see it

**First set (installed 31 December, 21:37)**

1. **The leaf the show goes into is red** from the last grain until it stands alone.
2. **The fern rolls up into the Nautilus** instead of coming apart, from about 100 s. For about a second and a half the lower leaves hang in ragged strands; the lead has passed it.
3. **"About 4 times smaller":** whole numbers, two figures at most, and "more than a billion times" from there on.
4. **On a phone, your own game** begins with the plant standing straight, if only the show had bent it. A bend you made yourself is kept.

**Second set (1 January, 00:32)**

5. **One caption instead of two,** 31.8 to 40.4 s: "Wherever the sand starts, it forms the same plant."
6. **Phone, explanation open, "Let one grain draw the fern":** the first jumps now lie between the dice and the sentence. The dice shrink to a bar.
7. **Saved shapes:** the column at the left holds all of them and scrolls.
8. **After the graphics chip is lost,** the first picture is right too. Before, it was wrong in all six cases tried.
9. **New texts in the explanation.** The 1991 screen had gone in by itself, on 31 December at 22:33; 37 checks of its dots, 0 failed, and the same again after the second set.

**Third set (1 January, 03:57): the eye follows a far-flung grain**

10. Pull a large leaf hard to one side, so that the plant becomes a spiral, and press "Watch one grain". The first hops swing far outside the finished shape. The eye now stands back in one still frame for the first ten or so hops, with the lamp opened and the grain drawn larger, and then comes home slowly.

## The lost grain, with the cases

In `app_cg4` and on every page up to the second set, the grain could leave the picture in such games. Measured on the page before the third set: out for up to 1.97 s in 9 of 144 games. With the grain put down in other places, 1.48 to 2.13 s at worst. The cause: the main rule turns by about 28 degrees and shrinks only to 0.92, so the first twenty hops swing across 22 units while the finished shape takes 10.

On the third set, by calculation without a browser (`sight.mjs`, 34 checks):

- No landing of the first ten hops is outside the picture, in 30 spiral games on each screen.
- Over the first eight seconds, 144 games: never out for more than 0.47 s (phone), 0.13 s (wide).
- **Before the first hop, on a phone, the grain can be out for 0.62 s,** when one presses within 8 pixels of the edge.
- The ground moves at most 0.077 of the picture's width a second (wide), 0.089 (phone).
- At 1,000 jumps the shape stands near the middle and takes at least 0.35 of the height on a wide screen if it leans the usual way. **If it is bent back, only 0.24. On a phone about 0.2, and 0.08 if bent back.** That is the weakest point of this set: see `evidence/phone_bent_back.png` (left, at 1,007 jumps; right, eight seconds later, while the plant stands up: there it is cut at both sides of the glass, and whether that passes has not been looked into).
- **In its flight the grain passes behind the dice** in 1 of 30 games on the wide screen (0.13 s) and in none of 30 on the phone. On the page before it was 4 and 2. In the air it leaves the phone's glass for 0.18 s in 1 of 30.
- In some of these games, among them the plant bent by 28 degrees, the picture is a little darker while the eye stands back.

## Limits and checks changed after a result

For each: has the check been seen to fail on a planted fault since the change?

- **Grain out before the first hop** (`sight`): limit 0.5 s, result 0.62 s, limit now 0.7 s. The lead decided it, because an eye that leans farther moved the ground too fast in one game of 120. Without the lean the check gives 1.40 s and fails. Yes.
- **The ordinary game fills the free part** (`sight`): limit 0.7, now 0.65. The 0.7 was set for an eye that has since been thrown out; the page before gave 0.68 on the phone. Fails on `sight_small`, but closely: 0.63. Yes.
- **The other limits of the far eye** (size and light of the grain, size of the shape on the phone and when bent back) were set after the numbers. [Added after sending: the engineer planted two faults that `sight` does not notice, a way home of 40 s on the phone and an eye 1.6 times too far off in the end. A suite of its own for both, `home`, is being made for the next set.] Each has a planted fault that it catches, except the phone's share of the height, for which no fault was seen to fail.
- **Where the grain is seen** (`sight`, `clumsy`): both looked for it on level ground, but the ground rises at the back. `sight` fails on `sight_far`. `clumsy` has no planted fault of its own for this.
- **Phone, explanation open** (`band`): it did not notice dice that stay large (`phone_dice`). It now also asks that they are at most 60 pixels high, and catches it (75). Yes.
- **First hops** (`referee`): 3 to 8 in five seconds, now 2 to 6 in 3.2 seconds. Fails on `ref_pace`. Yes. Its check on evened-out stalks now reads the explanation, because the note under More is gone.
- **The lost chip** (`back`): judged from the second picture, now from the first. Stricter. Fails on `new_chip` and `one_pack`. Yes.
- **The leaf's edge** (`deep`): one check more, so that `deep_thin`, missed in the last round, is caught. Yes.
- **The way out of a leaf** (`leaving`): limits brought down to 0.022, 0.005 and 0.0025, about twice what was measured. Again set after the numbers. Its nine planted faults are caught. Yes.
- **Nautilus** (`turns`): failed half way, 9 of 10. The fault was the check's: it skipped the pictures that give the fern its words back. Fails on `home_words`. Yes.
- **Saved shapes** (`saves`, `seventh`): now ask that all are in the column, no longer six at most. Their three planted faults are caught. Yes.
- **A shape chosen from inside a leaf is seen** (`choose`): on the third set it failed once, 13 of 14: on a phone the fern, chosen a moment after going in, covered 9.10% of the picture, for 13.22% outside a leaf, and 70 in 100 of that was asked. Four runs of each set followed, by turns, with stills.
  - The fern chosen just after going in: 9.61% in all eight runs.
  - The yardstick, the fern outside a leaf: second set 10.21, 10.28, 10.31, **13.26**; third set 10.25, 10.31, 10.14, **12.55**. In the two high ones the eye was still drawing back. Three seconds later all eight agree.
  - The test draws nine seconds of pictures in under two, while a part of the eye's way goes by the real clock. By calculation the eye stands after two seconds if the clock goes with the pictures, as it does for a visitor. So the fault was the check's.
  - Now the first picture is held against a fixed share (the fern on a phone: 7%, the lead's figure; the other shapes, and the wide screen: 70 in 100 of what each gave outside a leaf on the second set). Later the middle one of five pictures, a second apart, is held against the same outside a leaf, still 70 in 100. All these figures were set after the numbers.
  - Two new planted faults set the eye four times too far off after such a choice. `leaf_early`, only in the first eleven seconds: every first picture fails, for all five shapes in all four places (0.6 to 1.2%), and the later ones are as without it. `leaf_late`, only after that: the reverse (0.7 to 1.3%). The older fault, `leaf_kept`, touches neither share of sand; it fails only on "poured".
  - **The new line found something, and it stays red: the Dragon.** Later on it covers 6.6 to 6.9% on a phone if chosen from inside a leaf, and 9.77% outside; on a wide screen 7.8 to 8.1% and 11.64%. Seven of the eight places are under 70 in 100. The second and the third set give the same figures to two decimals, so it is older than the new eye. The lead fixed the rule before the second set's figures were known: if they agree within half a point, install and name it. The limit was not changed. The eye for the Dragon goes to the next set. See `evidence/dragon.png`.
  - **[Correction after sending, 1 January, 04:20] It is neither the eye nor the leaf.** The Dragon outside a leaf was always the very first choice after the opening. Chosen outside a leaf a second time, later in the same visit, it covers 6.58% on a phone and 7.76% on a wide screen, as from inside a leaf (6.88 and 7.89 in the same run). The eye stands equally far off each time, 6.52 and 2.73. So the first choice is the odd one: 9.64 and 12.01%. In the stills the shape is fuller there and more loose sand flies about. Why is not known yet. The picture shows, from the left: the first choice, one leaf in, outside a leaf again; phone above, wide below.
- **The plant stays inside the phone's sides** (`sides`): new, and both limits were set after the numbers. Its two planted faults are caught. Yes.
- **The live run** (`live`, `live_roll`): see below.
- **The round** (`round`): some moments moved by one to two seconds with the new timetable, and the eye's approved way ends half a unit further left, clear of the buttons.

## The live run

On the first set: 0 late, probably 2 left out of 11,401 in the first 190 s; the rule was none left out. After seeing the figure the lead changed the rule for all worlds: late and left out count together, at most 2 in a live run, because a viewer sees the same in both cases.

- Second set, alone on the chip, 2560 x 1440: 1 late of 951 on the way into the Nautilus; 0 late and 2 left out of 15,603 in the long part. That is exactly the limit. The long part has 190 s of the show, 25 s with the eye near and 45 s drawing off.
- Third set: 0 late and 0 left out of 951 on the way into the Nautilus; 0 late and 2 left out of 15,603 in the long part, again exactly the limit. **The two came at 0 and at 179.7 s, as on the second set,** so the page itself is probably the cause. Not looked into yet.
- The same run with a hitch planted fails, 2 of 4 and 2 of 8. That run was not alone on the chip, so other work added to it.
- The new eye has a live run of its own (`live_far`): the plant turned by 45 degrees, "Watch one grain", and a press on the sand at the upper left, followed past 1,000 jumps until the eye is home. Without that press the grain stays near and the eye does not stand back. Three such games. The limit was written down before the run: 2 late and left out together, in all games played. Result: 0 late and 1 left out of 2,187, at 0.1 s of the first game; other programs on the machine were busy. An earlier run alone gave 0 and 1 of 2,183.
  - A check in it was changed after a result: "the press fell on the sand" failed in the first two runs although the eye stood back, for it asked for the canvas, and the page takes presses on a clear layer over it. Pressed on the dice instead, it fails, and so does "the eye stood back". With a hitch planted the limit fails (21 late, 1 left out). Yes.
- "The eye was near indeed" used to compare two different moments of the show, so **earlier timings called "eye near" prove little.** It now compares the same moments with and without the wheel.

## Planted faults

137 in all.

- Without a browser: 76. The 12 about the eye were run on the third set, all caught. The other 64 were run on the second set, all caught; they were not repeated on the third, where only `stage.js` differs.
- With a browser: 61. `leaf_early` and `leaf_late` were caught on the third set. Five new or changed ones (`one_pack`, `new_chip`, `ref_pace`, `phone_dice`, `phone_band`) were caught on the second set; `phone_dice` only after its check was mended.
- **The other 54 were not repeated, by the lead's decision.** When they last ran all were caught: 50 on the set you know as `app_cg4`, and 4 (`deep_thin`, `stem_unsaid`, `home_words`, `back_home`) on the first set. The page has changed since, so the claim is only that the checks could fail then.

## The suites on the third set

Without a browser all pass. With one: band 12, told_seen 62, chip 9, whole 7, referee 53, guard 26, hand 20, pulls 11, clumsy 8 and 8, first 24, own 17. `choose` is red on seven lines, all of them the Dragon (see above); the other 23 pass. The others with a browser (`back`, `labels`, `deep`, `turns`) ran on the second set and not again.

## What the builder knows and leaves

- **The way into a leaf is still too dear:** 11.7 ms at the dearest measured moment, against an aim of 9. On the list before release.
- **The odd paused frame** of 31 December: closed as an error in reading the canvas. That is probable, not proven; it did not come back in 600 frames.
- **Undo beside "Show me"** is off in this world, until it also brings back the eye, a pause and a game that was going on.
- **Phone, explanation open:** when the sentence has gone, the plant could use the space it leaves. It does not yet.

The builder thinks the phone's far eye the weakest: nothing is lost any more, but a plant bent back is a small thing in a large dark picture. Nobody has heard the sound.
