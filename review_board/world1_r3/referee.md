# World 1, round 3: the referee

**Verdict: NOT YET.** Two things are false or misleading. Both are small. Everything else I was asked to test holds.

Page checked: `app_r3`. My endings come from my own 64-bit integrator, which runs to true rest and does not use the page's energy rule. Where I used the page's own 64-bit `run()` instead, I say so.

## Must fix

**1. A film can show a swing that never happened.** (measured)
Film always uses today's rules, even when the weight was let go under others.
- Press at (1.6209, 0.8278), friction .2: it ends on blue. Set friction to .4, then Keep, Picture or film, Film. The film shows that start ending on red.
- Nothing on the page says so. It says "Ready. Save puts it on this computer".
- The same happens when friction is changed during the swing. The film then follows one rule all the way. In my one try the path was up to 0.56 away from the one seen, though the ending agreed.
- How often it matters, 400 random starts each, by my integrator: friction .2 changed to .21, 63 end elsewhere; to .25, 175; to .4, 249.
- A link already handles this: such a start stays a mark and is not swung again.
- Fix: film each start under the rules it was let go with, or do not offer Film and say "The rules have changed since these were let go. Try one now." Cause, from reading: `lastMoment()` in `show/show.js` returns a lone start without looking at its rules or its `mixed` mark, and `roll()` uses the store's rules.

**2. "Everything we tried ends on one hill, so we found no edge."** (measured)
False when nothing ends on a hill. With real clicks I set all three magnets to push, then pressed Fall in, and got this sentence. The page's own description then said the last weight "stopped on no hill". By my integrator 150 of 150 starts end on no hill, both there and with one pushing magnet, and with three weak magnets set wide.
- Fix: "Everything we tried ends the same way, so we found no edge."

## Round 2 faults: both closed (measured)

- **Rounded edge place.** 3,787 edges in five layouts (first, unequal, friction .09, one pushing, cluster): every printed place, typed back, ends as printed. Live, 4 of 4.
- Twelve magnets: 20 of 2,633 disagree with mine. The 17 I listed all round to exactly x = 0, the mirror line, where the weight is balanced between two sides and only rounding decides. The page agrees with itself there. Not a fault.
- **Start again** after a link leaves no bobs and no starts. I checked the cleared state, not the later presses.

## New statements

| Statement | Result |
|---|---|
| The pair sentences | 4,302 pairs in six layouts: both endings right, distance right, none not found. Live, 3 pairs right; a fourth, at width 0.0001, had its distance right (about 250 grains, really 252) |
| Less friction. Finer pattern. | True. Colour changes met by a line across the whole bed: 134 at .2, 625 at .13 |
| The opening's fall: all three colours at every tenfold step | True, down to 0.0001, further than it goes. Smallest share at any step 15% |
| The opening's last two starts | True: they end on red and blue |
| Closer in, the edge is plainer. | 33 falls that stop early: a line meets fewer edges ten times closer in all 33 (page's `run()`). One was still busy, 94 then 77 |
| A slipperier table may go deeper. | True. First layout, 9 falls: at .2 they stop at 0.1 or 0.01; at .12 they reach 0.001 or 0.0001 |
| The map stops here. A weight can still be placed finer. | True. It appears at 0.0001, and a press there landed on its exact grain |
| That is the last digit our numbers have. | Fair. Shown for 106 of 468 repeated searches, always at 1 to 5 last places. My integrator splits 67 of the 106; at that size the order of rounding decides (inferred) |
| Compare: Time apart | 1,260 pairs, none wrong (page's `run()`) |
| Time scale | Same formula as the shader, by reading. Times held in the map are within about .2 s of the page's 64-bit times at 99% (6,000 grains) |

Not tested again: the ring and the aim sentences, whose wording is as in round 2.

## Is the picture true all the way down?

Yes.
- **What the map holds** (page's `run()`). Friction .13, 18 sheets from the whole bed to 0.0001, 500 grains each: 8,998 of 9,000 right. Friction .2, 8 sheets to 0.1: 4,000 of 4,000.
- **What the screen shows while moving.** I read the colour under a point and the grain the page picks there, in the same frame. Of 6,788 red or blue points during the falls, 6,787 match that grain's own ending. That covers .13 down to 0.0001 and .2 down to 0.1, nearly all with two sheets on show at once.
- Gold cannot be told from bare sand reliably this way, so for gold the check is the map's records, not the screen.

## Do a film and a link show the same swing?

- **Rules unchanged: yes.** A filmed pair followed the seen paths exactly (difference 0) with the same endings. I compared the swing being filmed, not the pixels of the finished file.
- **Copied link from Keep this: yes.** The pair set off together; paths and endings identical. One earlier start came back finished, also right.
- **Rules changed: the film does not.** See 1.

## Wishes

- None that should hold this up.

---

# Recheck on `app_r3b`

**Verdict: NOT YET, for one wrong refusal.** No false film is left in anything I tried. All measured live, with real clicks and keys; one run of each case.

## 1. Film after a rule change

**Refused, rightly, with the new sentence (12 cases):**
- One start: friction changed after it stopped; that change undone, then redone; changed mid-swing; changed mid-swing and put back at rest; changed and put back, both mid-swing; changed mid-swing and undone mid-swing.
- A pair: changed after; changed mid-swing.
- By link: old rules; changed mid-swing; changed mid-swing with friction then put back; same rules, then changed.

**Made, rightly (8 cases):** unchanged; changed at rest and put back by typing; changed at rest and undone; a pair; a link; a link with old rules, then friction put back; an old start followed by a new press; an old start followed by P under the new rules. The endings filmed were the ones those starts have. In the seven cases with a swing on the sand to compare, the paths were identical (for the P case I compared the twin only).

**Refused, wrongly (3 of 3 tries). Must fix.**
- Press, let it stop, change friction, then press N (One grain over), N twice, or E (Find the edge). Each lets a new weight go under today's rules. Film then says "The rules have changed since this was let go. Let one go now to film it."
- One has just been let go, so the sentence is false of it. Following the advice with N again changes nothing.
- From reading: the film would show only the new one, and truly. `lastMoment()` drops the first of a pair whose rules differ. The new check in `makeClip()` still looks at that first one.
- Fix: check only the starts the film would use, or let the older one go again under today's rules, as P already does.

## 2. The two sentences

- **"Everything we tried ends the same way, so we found no edge."** Shown with all three magnets set to push, by clicks. True: that is the case where 150 of 150 starts end on no hill.
- **"It is silent, because Sound is off."** True. With Sound off the film file has no sound track. With Sound on it has one, and the sentence is not shown.

---

# Last recheck, on `app_r4`

**Final verdict: PASS.** I found nothing false or misleading left in what I was asked to test. All measured with real clicks and keys unless marked.

## 1. Film

- **The three wrong refusals are gone.** One stopped, friction changed, then N, N twice, or E: the film is made each time. It shows only the new weight, with the ending seen and the same path (difference 0). Also made, and true: the first one's rules changed mid-swing, then N.
- **Still refused, rightly, 7 of 7:** changed mid-swing; changed mid-swing and put back at rest; changed and undone mid-swing; pair changed after; pair changed mid-swing; link with old rules; an old start, then N, with the rules changed while N's weight swung.
- **Also still made, rightly, 3 of 3:** a pair; P under new rules; a link once friction is put back.
- I compared the swing being filmed, not the finished file. Films now end on the whole map; I did not check that last part in the file.

## 2. Sentences

- **"Closer in, fewer stripes."** True in 33 of 33 falls that stop early, from round 3; the search code has not changed since. "May go deeper" is also as in round 3.
- **"This whole view would fit across one grain of the map about 55 times."** True: 0.0055 / 0.0001 = 55. Seen live at that width. By calculation it is also right at 0.00029 (19) and 0.001 (5.5), and it is absent at 0.0056 and wider.
- **Big grain counts.** 17,048 random counts: every one over 20 is within 5.1% of the true number.
- **The nudge names.** Right at every size I tried: "a hair" under one grain, "a few" for 3 and 10, at the whole bed and at widths 0.01 and 0.0001.

## 3. The map, down and up (friction .13)

- **What the map holds**, page's own 64-bit `run()`: 8,499 of 8,500 grains right, 17 sheets from the whole bed to 0.00015.
- **On screen, falling by the button to 0.0001:** 6,004 of 6,004 red or blue points show their own grain's ending.
- **The opening's fall:** down 827 of 827; up 722 of 722; resting after, 350 of 352.
- **Drawing back when a weight is let go close in** (from 0.0011 and from 0.05, 60 frames a second): every point right until the bed is about 5 wide. Then the coarse map stands in for about 2 to 3 seconds, with roughly 85% of points right, until the exact one takes over. Version r3b does the same. It is the map arriving, not a false map.
- **Zooming out fast by wheel:** where the map cannot keep up it mostly shows bare sand, then the coarse map, and it is exact within about 3 seconds of reaching the whole bed.
- In one heavier run, points on the wheel's way up looked wrong. I put that down to my sampler reading the page between a wheel turn and the next drawn frame (inferred). The lighter sampler did not show it.
- Gold on screen was not tested, as before: it cannot be told from bare sand reliably.

## Wishes, not faults

- At widths just under 0.0055 the sentence reads "about 1 times".
- "A few grains over" also covers 18 grains, the largest nudge on the whole bed.
