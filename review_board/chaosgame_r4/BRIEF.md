# The Chaos Game, board, round 4

Page (frozen, will not change under you): http://127.0.0.1:8798/app_cg4/chaosgame.html
**The same world inside the whole page, with "What's going on here?" and the strip of worlds** (added 18:38; the page above shows neither): http://127.0.0.1:8798/app_cg4/index.html#chaosgame.
What you saw last time: http://127.0.0.1:8798/app_cg3/chaosgame.html
Source: `app_cg4/src/worlds/chaosgame/`. Intentions: `design/DESIGN.md`, `design/MUSTS.md`, `worlds/BUILD.md`.

**The test:** a passer-by who cares nothing for science cannot look away, and someone who has read the book finds real depth. World 1 (http://127.0.0.1:8798/app_r6/index.html) is the standard it stands beside.

**Two jobs, in this order.**
1. Your own report of last time, `review_board/chaosgame_r3/<your name>.md`: go through "must change" one by one. For each: MENDED (and how you saw it), NOT MENDED, or MENDED BUT (what it cost). Do not take the builder's word.
2. Then look at it afresh, as if for the first time. Something new that is wrong counts as much as something old.

Your job is to find what is wrong, not to approve. Claims made by the builder and not checked by anyone else: all of the builder's text below.

Rules: every browser command goes through `python3 tools/slot.py --max SECONDS -- cmd` (timings with `--alone`); launch through `app_cg4/tests/ui/lib.mjs`. The queue for the chip can be long: plan few runs, each with many pictures. One command per turn, no waiting loops. No command over about two minutes. Change nothing outside your own report and scratch folder. Nothing is published, nothing goes into git.

Write `review_board/chaosgame_r4/<your name>.md`: PASS or NOT YET first; then the list of last time; then what must change now, most important first, each with how you saw it (time, size, steps, picture); then wishes, kept apart. Say what you did not check. Reply in ten lines at most.

**Correction (18:01):** the 12 to 14 ms for the way into a leaf were measured on an earlier copy, before the old plant fell; the frozen set is being timed now. Measured since (builder, one run alone): 11.7 ms at the dearest moment, over the 9 ms budget at 1.4 and 2.0 s in both leaves.

**Queue:** `--first` is allowed for you, one run at a time.

**Known and coming to every world with the next step of the shared engine, no need to report:** "Show me" at the top of the explanation; Undo beside the "Show me" just pressed; a world you have touched comes back as you left it when you return by the strip.

---

# The Chaos Game, board, round 4: the builder's text

What each of the four who said NOT YET asked for, and where to see it. Every claim is the builder's; check it. Times are from opening the page and touching nothing.

## Rival

1. **Take the finished fern off the sand before the grain draws it.** Done. Leave the page alone: the first game begins at 70 s. Or press "Watch one grain". At 2 and at 9 jumps no sand that has not landed is on the screen.
2. **More time for the change from nonsense to fern.** Done. In that same game, look from about 20 to 20,000 jumps. Pictures one second apart show 26, 104, 423, 1,715 and 6,957 jumps.
3. **When you arrive in a leaf, something should show it.** Done in another way. Click a leaf: the old plant now falls as loose sand and the leaf stands alone; the caption says that it is a small copy. We tried twice to keep neighbours at the edge of the picture, and gave it up: both times they were cut off in an upright line. So few or none are left on arrival (none of the old plant at all in 39 of 84 leaves counted).
4. **The scale line stayed after coming out.** Done. Zoom out all the way: the line goes as soon as you leave.
5. "Start game" is now "Watch one grain".

## Explorer

1. **The game gives away its ending.** Done, as for the rival: bare sand, and the words are now "Each jump is random. Keep watching."
2. **"Surprise me" pushes my own saved shapes out of reach.** Done. More, "Surprise me" as often as you like: it saves nothing by itself, and what you save stays in the row.

## Referee

1. **"NaN times smaller".** Done. More, Shape, "Fern, 1991", press the stalk: a rule that flattens is not entered; you go into the nearest part that can be.
2. **"Drew the same shape" about a different shape.** Done. Sierpinski, "Watch one grain", press bare sand, Add a rule: the sentence no longer comes.
3. **Going into a part of a close-up set did not show the part.** Done. Choose Atilla and press the pale upper piece: inside a part such a set is shown whole.

## Engineer

1. **"Surprise me" searches in one go.** Done. The search goes in small pieces, one in each frame, and four shapes are kept ready.
2. **Six of ten faults went unnoticed.** Each of the six is now a planted fault of ours, and each is caught (`hands.mjs`: `hand_place`, `hand_dice`, `hand_drag`, `hand_redo`, `hand_drop`, `hand_nine`). `hands.mjs` cannot run on `app_cg3`.
3. Your remark that the picture never softens when a quarter of the frames is left out: the switch now judges by the mean without the two longest gaps.

## New since round 3

The way into and out of a leaf; a panel with an explanation ("What's going on here?"); most of the captions.

## What the builder knows and leaves

- **Late pictures:** in the live run at 2560x1440, 1 late of 3,720 in the opening minute (33 ms), 0 of 1,501 with the eye near, 0 of 2,701 drawing off. The builder's own limit was none, so his check failed. The lead let it stand under the measure for all worlds: at most 2 late in a live run, none left out. A repeat by turns with `app_cg3` runs after the install.
- **The way into a leaf is too dear:** 12 to 14 ms a picture at 2560x1440, against an aim of 9. The fringe takes 5.7 of it. Open for the release. Against `app_cg3`, measured by turns: +.08 ms with two pictures in flight, +.11 ms by the chip's own clock. The engineer's 9.9 ms for `app_cg3` came back in neither; why is not tested. Early in the fall of the old plant the difference was larger (+2.2 ms at one moment); that was measured before the last change to the fall.
- **The grain leaves the picture for moments.** After hard pulls its landings can lie outside. Over 150 runs of 20 s, the longest stretch was 1.6 s (`app_cg3`: 5.1 s). `clumsy.mjs` failed on it once (7 of 8). It is for the next set.
- **On an upright phone** the grain of your own game starts outside the left edge and comes in after about 1.3 s, at worst 1.8 s (calculated).
- **On a very slow machine**, about 15 pictures a second, four hard pulls crumple the plant a little more. So they do in `app_cg3`.
- **On a phone with the panel open** there is little room for the plant.
- Leaving out hidden grains stays off: it changes 9 to 88 pixels of a picture and saved no time that could be told from the scatter.
- The first Cabbage: the installed page (`app_cg3`) has the same fault in its code, but there it only bites at 10 pictures a second or fewer. Moving the first game to 70 s raised that to 44, in copies that were never installed; it is now mended. (From the page's code, run without a browser.)

## Checks that were changed after they had failed

- **Phone, size of the drawing** (`first`): the limit was 50% of the height and the result 47%. It is now 70% of the width. The lead judged the strip himself.
- **Neighbours on arrival** (`first`): removed. It could not tell the leaf from its neighbours, and it missed its planted fault on a wide window.
- **The old plant is gone** (`deep`): asked for too soon; the waits were put back. It fails on `deep_never`. "Solid until it falls" fails on `deep_early`.
- **`deep` misses one planted fault, `deep_thin`:** 60% of the old plant's grains taken away. The pictures show a slightly sparser edge. The check will be sharpened.
- **A chosen shape is seen** (`choose`): now waits 1.5 s of real time, because one shape leans into the next by the real clock.
- **Four hard pulls** (`referee`): its clock now goes with the pictures. It fails on `ref_pull`.
- **The way out of a leaf** (`leaving`): its limits (3%, 1.5%, 1%, and never half of the plant within .2 s) were set after the numbers were known.
- **The fern before the game** (`first`) passes when the plant's places are lighter than the sand beside them, by 5.9 to 9% here. It asks only whether they are darker. The lamp is the likely reason.

## Planted faults

104 in all. 52 need no browser: all caught, ten of them on the final files. 52 need one: on the final files 7 have run and 6 were caught (`deep_thin` was missed). Of the other 45, 44 were caught on earlier copies. For one, `line_catches_phone`, there is no record of a run. All 45 run on the final files after the install.

## Four sentences to judge

"Press More to choose another shape." "Each jump is random. Keep watching." "This leaf is N times smaller than the whole plant." (or part, shape) "There is no part here to zoom into."

The builder thinks the way into a leaf the weakest in cost, and the middle of the change into Nautilus the weakest to look at. Nobody has heard the sound.
