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

# DRAFT: what the builder says about app_for4 (begun 2 January, 13:28)
Figures come from `COUNTS.md`. [..] is filled in from the frozen files only.

**What is new to look at**
- The third rain: out and home round the land, 105 to 145 s. Gold and silver lines are compared there.
- The hand: dragging, two fingers, wheel and keys. A quick hand dims the picture; the light comes back when the land comes to rest.
- "Show me" under "What's going on here?" answers at once, in the opening too.
- Near the eye the falling drops are smaller, and drops do not depend on the speed setting.
- D or "Drop two on a ridge" pressed again and again: one drop, or pair, in 1.5 s at most; the latest press counts.

**The three NOT YETs of round 3** (referee, passer-by, engineer): [one line each, with how it was mended]

**Flash counts**: [table from COUNTS.md: highest window, highest 13 px standing, red; number of cases, number of runs]
- Two measures. Where the eye stands, at most 1 % at 13 px. Where the ground goes by at 60 points a second or more, the fullest window (25 %) and 1 degree (1 %) count. Several ways in and out read over 1 at 13 px with the ground moving; they are named in COUNTS.md with the speed.

**Price of a picture in the repeated rains** (2560 wide, alone): app_for3 13.8 ms, set4_02 14.0 ms, this copy [..]. The lead's rule: above 14 is a fault, 9 is the aim for release. At four times the speed: 14.0 ms on set4_02, this copy [..].

**Live runs**: [three on the frozen files, late + left out, load]

**Known points**
- The captions in app_for3 named things in the picture that were not there yet, or no longer. Mended; the list of 27 captions last passed on set4_05, [again on the frozen files].
- A note beside the roughness number could stand for a number that had not been typed. Mended.
- In one live run before app_for3, 10 pictures were late and 9 left out. Still unexplained.
- Four light cases needed a longer wait in the test (7 s instead of 1.5). The cause is inferred, not traced.
- The third rain was over the flash limit in two earlier forms. The recording of the second was deleted by mistake, so only the builder read it.
- A zoom back in and out within seconds: the light stays low about 4 s after the last stroke. Meant so; two light-ups in quick turn would flash.
- On the longest way out the picture is dim for most of the way, about 13 s (key held, set4_09).
- Tight, inside the limits: coming in with "+" held during the second storm (show 82) reads 18.8 % in the fullest window (limit 25, our goal 17.5). The light is back while the lit hillside still goes by.
- From the nearest view the falling drops are easy to miss [look again on the frozen files].
- From the mountain to the map the colours fade first; the dark comes about .8 s after the press.
- The far half of the ball is the near half mirrored.
- Clouds cannot be reached: the button was left out on 31 December, so "Use rougher sand" has no way in either.
- D pressed fast was over the flash limit in every earlier copy that was counted (37.7 % in the window on set4_07). Whether app_for3 has it: not counted.

**Changed in a test after a failure**
- The words test called a function by its old name and stopped before its first check. Name mended, 12 of 12.
- "Planet left alone" pressed a button that was still hidden. It now opens More first.
- The case meant to judge the earlier light on the way out did not exercise it. A new case, after a rest of the hand, does.
