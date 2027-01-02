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


## Faults app/ has now, by name (1 January, 14:08)
The press list without a browser (chip, picture and worker stood in for), run on `app_for3`, on `app/` before today's mends, and on the second mend (5d0a0d33a6b0 / 520f446f4d19). Failed of 2,540: 369, 369, 365. No failure on the mend that `app_for3` lacks. 117 of the 365 are no faults of the page: 101 stop because the list needs data this version does not have (ruler cases, so **not judged**), 16 only expect the new wording for a moved crest. The other 248:
- **Untrue sentence, 128:** "These are different hills, and they get the same rain." comes after the slider or the number for roughness, where the hills are the same and only rougher or smoother (116); after a second storm the rain is not the same either (16 of those, and 12 more with really different hills).
- **Silent too long, 50:** "Show me" during the opening or while rain falls answers after 7 to 16 s; during Pause in the second storm never within 30 s.
- **Pause, 27:** a press that needs time does not start it again, or it never gets there.
- **Rain by hand, 25:** old lines stay on land that has changed (11); nothing is said of what the rain did (14).
- **A sentence outlives its picture, 7. A hand on the ball flattens it, 6. From close by the eye stays close on new land, 4. "Move one hill" a fourth time, 1.**
The next set passes all 3,007 of its own list, these included; on the real page that is still to be shown for the whole list.

**Decided by the lead (1 January, 14:08):** these 248 faults are mended with the next set, with no further small change to `app/`. The ruler cases must all be judged there, none left unchecked. `hard`, `pile` and `live` run on the set's final files only, one after the other, when the lead gives the time. After the second mend's install the rest of the page tests follow on the same files: anything newly red is mended, or the install is taken back.

**The hand in the next set (1 January, 14:31).** At ordinary pace a drag should turn the land as far as in `app_for3`. Unhindered, a hand at 150 px/s moves the picture at 262 px/s and one at 500 px/s at 876 px/s (the places that move most, 1280 wide); CLEAN allows 58. First try: when a hand turns the land faster than is clean, the lamp burns low within a quarter of a second, and the top speed rises to 1.2 half heights a second. Worked out without a browser: 150 px/s turns as far as before, 500 px/s seven tenths. Not counted yet.
Also taken over: the mend that keeps the steps of wheel, keys and fingers (`LEAD`, `NEARER`), and a page test for how far each of them reaches, beside `app_for3`.

**Changed by the lead (1 January, 14:44): no further mend to `app/`.** The second mend for the darks, the movement the hand lost, the hand with the lamp, the ball and the 248 faults all go in with this set, in one install. Until then `app/` keeps the files of 12:39, with the picture going dark 7 or 8 times after "Drop two on a ridge" and an almost dead wheel; the world stays closed.
Found while counting: at .4 for coming nearer the fullest window was 64 % (limit 25), and turning by hand at .16 was 34.7 % once the view really moved in every picture.
Order: lamp trial, the ball's second count, the speed without the lamp as a fallback; then the files are frozen: whole list, flash counts at three distances, cost, live runs, one install, one count by the engineer, `app_for4`.

## For the brief of `app_for4`: lift, clouds, light cases (1 January, 18:40)
- **The clouds in `app/`:** on leaving the clouds the picture leaps once in 94 % light (34 half picture heights a second, found without a browser on a page 1280 wide). The frame round the picture changed at the press, the view .3 s later in the dark. Decided by the lead: `app/` stays as it is, because this world is closed until set 4, and the mend comes with set 4. Whether the leap was a flash over the limit: **not counted yet**; the old frame of the set-4 candidate is recorded on the wide page for that, not `app/` itself.
- On a narrow page (390 x 844) the candidate's old frame leapt at the press, at the first touch on the clouds and on leaving, up to 115. `app/` was not run narrow.
- **The press on the ball, narrow page:** at .81 the fastest thing left in the light; it was so before the mend. **Not counted yet.**
- **Four light cases needed a longer wait.** After the lift was mended, 4 of the 16 cases of the light test failed, all from turn 0. The test puts the eye close to the land at a stroke and then waited 1.5 s; the wait is now 7 s and all 16 pass. That the dimming after that stroke was the cause is inferred from this, not traced.

## For the brief of `app_for4`: the third rain and links (2 January, 00:47)
- **The third rain's swing:** out in 8 s, home in 16 s. Two faster forms were over the flash limits, the first on the way out, the second on the way home. This form, one run at true size on an even clock with the size held by force, before the freeze (004314, load 6.9 to 8.7): at most .14 % at 13 px, 3.0 % in the fullest window, red 0. Three runs on the frozen files are still to come.
- **The turn at the far end is soft, and long.** The speed passes smoothly through zero. The eye is slower than a twentieth of its top speed for .6 s and slower than a tenth for 1.3 s (the formula and the log of 004314 agree). The art director wanted no pause over about half a second; the lead kept the softness, because the land goes on changing while the eye stands.
- **Sentences:** in the show, "The same number of drops falls again, but in different places." goes after 8 s. "The rain falls again, but with one drop missing." stays until the last drop has fallen. Before this, both stood until the lines came, after the rain had ended.
- **Links** carry only what the page itself can make; anything beyond is brought to the nearest and one line says so. Tested without a browser; not yet opened on the real page.
- **A recording was lost:** the fine recording of the second form of the third rain (002718, 1.83 % at 13 px, over) was deleted by mistake while clearing up, so only the builder read it. That form is no longer used.

**A live run before the freeze (2 Jan, copy set4_02, one run, alone, load 9.4 to 5.5, 2560 wide).** 10,112 pictures, none late (over 21 ms), none left out. 168.5 s on a real clock, the show from its start to its second 134.7. Between seconds 33 and 52 the show's own clock is slowed on purpose, by 33.8 s in all. Both repeated rains: 14.3 ms a picture in the middle, slowest twentieth 15.7. To be replaced by the live runs on the final files.

# What the builder says about app_for4 (2 January 2027, state of 15:50)

Frozen at 14:55. "One run" means one run. Flash figures come from `worlds/forgeries/COUNTS.md`, which has every row. Counts marked set4_11 ran on the same 35 files of this world, before or after the freeze, served in place of those in `app/`. An older copy is always named.

## What is new to look at
- The third rain: the eye goes out and home round the land, show 105 to 145 s. Gold and silver lines are compared there.
- The hand: dragging, two fingers, wheel and keys. A quick hand dims the picture; the light comes back when the land comes to rest.
- "Show me" under "What's going on here?" says at once what it is waiting for.
- Falling drops near the eye are smaller, and the number drawn does not depend on the speed setting.
- D or "Drop two on a ridge" pressed again and again: one drop, or pair, in 1.5 s at most. The latest press counts.
- Changing the view brings one dark for each press.

## The three NOT YETs of round 3

### Referee
1. **"Changing to a shorter ruler makes a greater difference" on rougher sand.** Mended. It now says "With the same ruler, the shore is usually longer on rougher sand." That held in 96 of 100 comparisons (50 lands, rulers 1/64 and 1/128, 1 January); the old sentence held on 13 of the 50 lands. Not repeated on the frozen files.
2. **"These are different hills" after a change of roughness.** Mended. The sentence is worked out from the land before and after: "These are the same hills, now rougher, and they get the same rain.", and likewise for smoother, just as rough, one crest moved and the crest put back. "Different hills" is kept for hills that are different.
3. **The three "Show me" of the shore show no length.** Mended. The sentence over the picture now gives the length, and the one before it when the ruler or the roughness changes. The page test used to read the program's own note; it now reads what stands on the screen. On the frozen copy all 27 checks of these three buttons passed, pressed at 9 s and at 27 s.
4. **Limits changed after a result.** The price is now a fixed number (below). The run with 10 late and 9 left-out pictures stays in this brief. **The planted faults have not run on this copy**, so we do not claim that the suites catch them.
- Wish "its longest shore": done, "The line follows the longest shore." The label over the steel drop at 43 s: not checked again.

### Passer-by
1. **A "Show me" must answer at once, or say what I am waiting for.** Mended by saying it, not by hurrying the rain. The same six presses at the same times were played on the real page with an earlier working copy (1 January, 12:55, one run, 1280 x 720). Pressed at 5.5 s, "The rain has to stop first." stood there at once; the two drops came at 20.7 s, so **the wait is still about 15 s**. Pressed during a later rain the same line came at once, and the planet came 7 s after its press. **The same run on the frozen copy (15:27, one run, load 16) found a fault.** The first press was answered at once, and the two drops came after 18 s. But when a second wish is pressed while the first still waits for the rain, one of the two is lost, and "The rain has to stop first." stands for about 5 s over rain that has just begun. Seen on the page (Change all the rain, then rougher sand) and played again without a browser with six more pairs: five of the seven go wrong. Pressed one at a time, every button does what it says. A mend is ready, not in this copy.
- Wish, 4 s of stillness after each rain: not met. After the second rain it is about 14 s from the last drop to the next smoothing (set4_02, one run), with two sentences in it. In the third rain the eye now moves.
- Sentences called odd: "Only the rivers and streams that moved are marked..." is now "The earlier rain ran along the gold lines, and this rain along the silver ones." "Please wait until the rain stops." is now "The rain has to stop first." The finding after the third rain is now "Most of the rivers stayed in place, but about 4 in 10 of the smaller streams moved."
- The phone's buttons changing places, and keeping the drops in the picture until the words are read: not checked again.

### Engineer
1. **Flashing, on one frozen set.** The set is frozen, and the count is under way. The table below is as far as it goes. Of the whole show three parts are in: page seconds 0 to 40, 37 to 77 and 111 to 151 (opening, drops and the beginning of the bend, second rain).
2. **The price of the rain.** **Not brought down.** Middle of the repeated rains, 2560 wide, alone: app_for3 13.8 ms, set4_02 14.0 ms; app_for4 not measured yet. The lead's rule: above 14 ms is a fault, 9 is the aim for release. Saving towards 9 is for the next set. At four times the speed: 14.0 ms on set4_02.
3. **The run with 10 late and 9 left out.** **Still unexplained.** One live run of set4_02, alone, load 9.4 to 5.6, real clock to show 134.7: 10,112 pictures, none late, none left out. "Move one crest" and a pit by hand were not in it. On the frozen files there will be three live runs of the show, one with the crest and the pit by hand, and one at speed 4 with a held hand. None has run yet.

## Flash counts as they stand
True size (2560 x 1440), even clock. Limits: fullest window 25 % (our goal 17.5), 1 degree 1 %. At 13 px the limit is 1 % (goal .7) where the eye stands, that is where the ground goes by at under 60 points a second. In every row red was 0 and no more than two places flashed together.

**Counted on set4_11, the frozen files of this world: no case over a limit.** One run each, unless it says two.

| case | window % | 13 px % |
|---|---|---|
| D fast; D held; quick taps | 0; 0; 0 | .02; 0; 0 |
| A pressed fast, two runs | 9.0; 4.3 | .83, above our goal; .48. One more run to come |
| the show, page seconds 0 to 40; 37 to 77; 111 to 151 | 13.7; 6.8; 1.7 | 0.5; .56; .06 |
| A held | 0 | .08 |
| views, one each 2 s; another order; each .7 s | 1.2; 1.7; 2.1 | .10; .04; .10 |
| way in at show 66: notches; "+"; fingers | 14.1; 13.4; 7.1 | 1.06 m; 1.23 m; .68 |
| way in at show 82, second rain: notches; "+"; fingers | 5.6; **18.8**; 7.1 | .35; .91; .27 |
| way out at show 4 after a row of strokes, two runs | 15.5; 16.3 | 1.62 m; 1.54 m |
| way out at show 4 after a rest, two runs | 14.2; 16.3 | 1.25 m; 1.23 m |
| way out at show 66 after a rest | 9.2 | .87 |
| longest way out: notches; "-"; fingers; rough sand | 0 in all four | 0 in all four |
| ridge pressed twice: far; near; during the show | 0; 10.6; 0 | .08; .93 m; .12 |
| second rain from nearby; the same for long | 7.6; 12.8 | .29; .29 |
| different rain from nearby | 9.7 | .91 |

m: the ground goes by at 60 points a second or more at the flashing places (all of them, or all but 1 in 80), so the window and 1 degree count there, not 13 px. 1 degree was .35 at most.

**Panels while it rains:** not counted on these files yet. On set4_04, More opened at about show 13, 15 and 16 read 11.3, 11.8 and 12.3 in the window; on set4_07, at about 21 and 22, 8.2 and 11.1. The explanation was counted there once, opened at about 7, and that recording read 1.7. Neither panel was counted in the second rain. Three cases are in the line: each of them opened for 6 s at the moment where More read highest, and both in turn in the second rain.

**Counted only on older copies:** 51 more rows that we expect to hold, 43 on set4_07 and 8 on set4_09. Highest window 11.3, highest 13 px .56, 1 degree 0. `world.js`, `show.js` and `scene.wgsl.js` have changed since, so this is a judgement from reading the changes, not a count. The 8 tightest run again; if one of them differs by more than .2 at 13 px or 3 in the window, the rest run too.

## Page tests
- On set4_11, served in place of `app/`'s files: views 15, undo and ridge 16, touch 15, link and sea 8, openings 4, words 12. All 70 passed.
- On the frozen copy without a browser, on made-up lands: the show's sentences, 27 checks, 0 failed.
- The list of presses, without a browser (chip, picture and worker stood in for): on the frozen copy 2,904 of 2,933 passed, 29 failed. All 29 come from two states whose moments in the test were 4 s too early: since the show's ball stands 4 s longer, the test tried to make it rain on the ball. With the moments moved, all five states that changed ran again in full: 510 of 510.
- From the copy's own folder in a browser: openings 4, words 12, views 15. All 31 passed.

## Known points
- In "+" held on the way in during the second rain (show 82), the window reads 18.8: inside the limit, above our goal. The light is back while the lit hillside still goes by.
- A zoom back in and out within seconds: the light stays low for about 4 s after the last stroke. Meant so; two light-ups in quick turn would flash.
- On the longest way out the picture is dim for most of the way, about 13 s with the key held (set4_09).
- From the nearest view the falling drops are easy to miss (seen on an earlier copy; to be looked at again).
- From the mountain to the map the colours fade first; the dark comes about .8 s after the press.
- The third rain's turn at the far end is soft: the eye is slower than a tenth of its top speed for 1.3 s.
- The far half of the ball is the near half mirrored.
- Clouds cannot be reached: the button was left out on 31 December, so "Use rougher sand" has no way in either.
- D pressed fast was over the limit on set4_07 (37.7 in the window). Whether app_for3 has it was not counted.
- The third rain was over the flash limit in two earlier forms. The recording of the second was deleted by mistake, so only the builder read it.
- Mended: captions in app_for3 named things in the picture that were not there yet, or no longer; and a note beside the roughness number could stand for a number nobody had typed.

## Tests changed after a failure
- **Words:** called a function by its old name and stopped before its first check. Name mended, 12 of 12.
- **Planet left alone:** pressed a button that was still hidden. It now opens More first.
- **Light on the way out:** the case meant for it did not exercise it. A new case, after a rest of the hand, does. The old one is still counted.
- **Four light cases:** the wait is 7 s instead of 1.5. That the dimming after the jump was the cause is inferred, not traced.
- **A tap during Pause:** may take .25 s until time goes on, was .1.
- **The list of presses:** five of its moments were moved by 4 s, because the show's ball now stands 4 s longer.
- **Lines on the screen:** the judge of the press list no longer counts lines that have nothing to do with the press; this is stricter.
- **The copy's own tests:** two files were changed after the copy was made, so that they load from it and not from `app/`.

## Still running or to come, in this order
1. The show in parts of 40 s: the third rain, then the ball. Then one live run.
2. The rest of block 1: the change into the show's next round, A fast and the way out at show 4 once more each (shifted by part of a picture), nine cases that never ran, the nearest view in new rain, two more live runs and the two special ones, the price.
   Of the show's next round, which has other rain, block 1 counts the beginning, to about its second 27; the three later parts are in block 2.
3. Block 2: the three later parts of the show's next round, 14 cases by hand, less motion, the remaining page tests, the 8 spot checks, repeats of everything above 70 % of a limit (in the show the clock then jumps by a third and two thirds of a picture, or the repeat would be the same film), the third rain twice more, planted faults, the real clock.

If one of these is red and a file changes, you will be told, and you judge only that.
