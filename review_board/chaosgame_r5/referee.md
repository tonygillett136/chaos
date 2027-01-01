# The Chaos Game, round 5: the referee

**NOT YET**, for one sentence: "The grain starts again from where you pressed." is false near the edges of the picture. It is a mend of one line, and it is older than this round: I missed it before. Every sentence named to me holds over its whole range.

Page: `app_cg5`, 1 January, 1280x720. Three browser runs: a hard pull and its game; the explanation through `index.html`; sixteen leaves deep, eight presses in the game, and the page left alone for 116 s. The ranges were worked out on the processor: words, maps and the leaf a grain belongs to come from the page's model, the sizes from my own determinants.
Pictures and logs: `/private/tmp/claude-501/s/596039168403/scratchpad/cg5ref/` (`a.png`, `b.png`, `d.png`, `e.png`, `s/`, `range.mjs`, `pulls.mjs`, `put.mjs`).

## The list of last time

There was no "must change". Of my wishes:

1. **Stonemasons in Rome: MENDED.** The text now says "were laying patterns like it in the Middle Ages".
2. **"About" before the number: MENDED.** Seen at all sixteen depths.
3. **Checks missing from the list (first hops, `deep_thin`, the loose limits of `leaving`): MENDED** by the builder's account. I did not run those three.
4. **The pale flap after "Take away one rule": MENDED BUT.** At 6 s the fern stands with leaves on the left only. At 9 s a thin veil of sand still hangs on the right (`s/b_side09.png`). It no longer looks like leaves.

## Must change now

1. **"The grain starts again from where you pressed."** The page puts the grain only within a fixed piece of the ground. Outside it, the grain goes to the nearest allowed place, and the sentence is said all the same.
   - Seen after "Watch one grain", our fern, 1280x720 (`e.png`):

   | Pressed at | Grain seen at | Apart |
   |---|---|---|
   | 200, 230 | 348, 257 | 150 px |
   | 1220, 520 | 1078, 496 | 144 px |
   | 1100, 200 | 980, 212 | 121 px |
   | 60, 500 | 94, 474 | 43 px |
   | 640, 120 | 670, 118 | 30 px |

   - Over the whole picture, by the page's own code without a browser, 81 presses on a grid: more than 60 px off in 11 (fern, wide), 21 (spiral, wide), 6 (fern, phone) and 20 (spiral, phone). The worst is about 320 px, in the dark corner at the upper left.
   - `app_cg4` gives 11, 21, 8 and 23. So the new eye did not cause it.
   - Mend: "The grain starts again from a different place." is true everywhere. Or widen the piece of ground.

## The sentences that depend on a setting

- **"About N times smaller": TRUE.** Sixteen leaves deep, from 53 to 990,000,000, the number said is my own product rounded to two figures. The words themselves never say "only a little smaller" in any case I tried: the least is 2.0.
- **"More than a billion times": TRUE.** It came at the twelfth leaf, at 6.8 billion, and stayed to the sixteenth, 11 million million.
- **"This leaf is a small copy of the whole plant.": TRUE** for our fern, for 180 plants after one to three kept pulls, and for the show from 24 to 60 s: every leaf is at least 3 times smaller, and no direction keeps more than 0.8 of its length.
- **"This part is a small copy of the whole shape.": TRUE for 41 of the 48 sets of 1991 and for 60 shapes of "Surprise me".** In the other seven some parts are thin but nearly as long as the whole: Snouter (59 in 100 of the places pressed), Scribble (37), Mantis (31), Robots (23), Axes (16), Jellfish (15), Parabola (under 1). There "small" is right by area only. A wish, not a must.
- **"Wherever the sand starts, it forms the same plant.": TRUE.** Through the first minute every rule of the show shrinks all distances (the worst keeps 0.928), so the start is always forgotten. Seen at 34 and 38 s: two plants of one shape.
- **A plant bent by hand:** after up to fifteen kept pulls, 25 plants, the worst rule keeps 0.948. So "Your sand forms the same plant." and "A single grain drew this whole plant." stay true.
- **Taking away a rule: TRUE.** "Show me" always begins from our own fern, so the text cannot meet another plant. "The shape cannot do without this rule." comes only when nothing would settle, or no rule in use would be left (read in the code).

## The new texts of the explanation

True, as far as I can check them. All four "Show me" of the fern do what they say.
- "The page has nearly all of them": 48 of 49. Rock is left out, because it has too many rules.
- "After about thirty jumps": 95 in 100 pairs are together after 26, 99 in 100 after 32 (my count of last time; the rules are the same).
- I did not look for new sources on the history. It is reworded, not extended.

## The far eye

After a hard pull, which turned the main rule by 42 degrees, I saw the grain in every one of the pictures I took from 0 to 793 jumps (`a.png`). I ran `sight.mjs` myself: 34 of 34, with the builder's figures (0.47 s and 0.13 s at most, 0.62 s before the first hop on a phone, 0.08 of the height when bent back).

## The checks changed after a result

- **Grain out before the first hop, 0.5 to 0.7 s:** acceptable, since without the lean it gives 1.40. But it is a limit moved to fit, and should be called so, as the brief does.
- **Free part filled, 0.7 to 0.65:** weak. The planted fault gives 0.63, so there is little between a pass and a fail.
- **Size on the phone, with no fault seen to fail:** not yet a check. Plant one.
- **`clumsy`, where the grain is seen:** the same. It needs a fault of its own.
- **`choose`:** fair. The yardstick was moving, the reason is measured, both new faults are caught, and the red lines of the Dragon were left red.
- **First hops, the lost chip, the leaf's edge, `band`, `turns`, saved shapes:** fair by the account given.
- **The live run, 2 late or left out:** the rule was changed after the figure was seen, and the result is now exactly the limit. That proves little. The two pictures at 0 and 179.7 s should be explained rather than allowed.
- **Where the pressed grain starts** is checked (`hands.mjs`, and `referee.mjs` for a grain that is carried off). `hands.mjs` presses at three places, all near the middle: 420,420; 860,380; 640,560. So it passes although the edges fail. It should press over the whole picture.

## Wishes

1. For long thin parts, "This part is a copy of the whole shape, pressed thinner."
2. For screen readers: a rule of Airburst has a share of 0.001, and its die is called "about 0 times in 100". "Less than once" would be true.

## Not checked

The phone in a browser, touch, sound, timings, a lost chip, more than one saved shape, the 1991 screen, the explanation of the shapes on the page (read only), and the planted faults.
