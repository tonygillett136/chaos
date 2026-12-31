# Strange Attractors, round 3: the referee

**NOT YET, by one small repair.** The science is right and almost every new sentence is true at the moment it is said. The number box still loses what is typed in one ordinary case, and one of the changed measures looks away from the very frame it should judge.

Page: app_att3, 1280x720, three runs by its own clock (about 70, 20 and 80 s) and three stepped frame by frame. The sums were done on the processor.
Pictures and scripts: `/private/tmp/claude-501/s/596039168403/scratchpad/att3ref/` (`a1.jpg`, `a2.jpg`, `c1.jpg`, `c2.jpg`, `a.log`, `a2.log`, `b.log`, `b2.log`, `b3.log`, `cmp.py`).

## My points of round 2

1. **Sand hanging frozen in the air. MENDED.** I pressed the sand at 480, 250, pressed Change one number 1.2 s later, let the dial run to 330 and read every grain back from the chip: 1,965,824 in flight, 0 left over. Last time 31,219 of 60,000 hung there.
2. **The number box lost what was typed. MENDED BUT.** During the sweep it works: I typed 229.6 key by key at 140 ms a key and it was kept and obeyed. At rest it fails from the second number on: see must 1.
3. **"No repeat" where there are two heights. MENDED.** At 229.56 to 229.63 it now says "the path repeats, with 2 different heights". Of the other ten places I named, I tried 99.53, 142.79, 146.88, 147.16, 147.17, 178.69, 215.51 and 215.52: none says "did not repeat". For all but 215.52 I also ran my own solver, and its counts agree.
   Over all 3,021 places a tenth apart, 20 differ from my own list of last time, and none badly: they sit at the edge of a change, settle very slowly, or say "almost repeats" (8) where I had found no repeat.
4. **"For a moment, the path repeats itself" left before the moment came. MENDED.** Said from 105.2 to 143. The sand landing meanwhile is that of 95 to 136, which holds the clear gap at 99.6 to 100.8.
5. **The cloud let go away from the finger** (mended at a cost last time). **MENDED** where I looked: pressed at 1220, 560, it hangs there and stays there through the start.

## What must change now

1. **A second number typed in the box is refused (seen on the page).** Steps: Change one number, press into the box, type 229.6, Enter. It is obeyed. Press into the box again and type 99.53, Enter. The box reads **99.53229.6** and the page answers "Please type a number." The same with 146.88. With 330 it reads 330229.6 and the page answers "Please type a number from 28 to 330.", to someone who typed 330. Four tries, four refused.
   Cause: after Enter the box keeps the cursor, and `number.js` selects the old number only when the press opens the box (`fresh`). `typed.mjs` does not see it, because it takes the cursor away (`blur()`) before each press. Select everything on the first press after Enter as well, and take the `blur()` out of that check.

2. **The jolt measure leaves out the largest jolt.** `finger.mjs` begins to compare only after the cloud has been let go, so the frame of letting go is never measured. I measured across it, at the test's own 30 frames a second:

   | pressed at | change of the eye's step | limit |
   |---|---|---|
   | 1220, 560 (one of the test's own places) | **.178** | .0393 |
   | 60, 60 | .106 | .0393 |
   | 400, 520 | .091 | .0393 |
   | 90, 420 | .079 | .0393 |
   | 1190, 250 | .076 | .0393 |
   | 700, 120 | .031 | .0393 |
   | 640, 300 | .008 | .0393 |

   So "the page's own largest is .0282" is not true of the page, and five of my seven places are over the limit.
   How bad it looks is a smaller matter. At 1220, 560 the ground goes from still to 18 pixels a frame between two frames (60 a second); app_att2 did not move there at all. At 400, 520 app_att2 made much the same start (19 pixels a frame) and nobody on the board complained. So I do not ask for the motion to be rebuilt. I ask that the measure begins before the letting go, that the true figure is written down, and that someone looks at the moment at 1220, 560 and says yes or no. Letting the eye pick up speed over a fifth of a second would probably settle it (my guess, not tried).

## The other changed measures

- **From speed to jolts:** a fair reason, and it is told openly, with both failed limits. But the limit comes from motions nobody touched, and it looks only at where the eye stands, not at how fast it turns.
- **.4 s out of sight near the edge:** nothing hidden. The brief itself gives the worst figure, 14% in sight for .13 s. I did not measure it again.
- **The dive at 9.9 to 10.0 ms against 9:** told as over budget, with the old figure beside it. For the engineer.

## Is every new sentence true when it is said?

Checked live with a picture, or by a sum against the page's own clock:
- "Only two heights are left", "The path becomes chaotic again", "The eight heights have become four", "The four heights have become two" and "The path has settled into a single loop" all agree with my own list of heights and with the sand landing.
- "Nearly all the grains have come to rest": at that moment 99 in 100 are within .08 of their point. "The sand now runs along a single loop": half are within 1 unit of it, on a loop hundreds of units high. Both true (by the sum; I did not wait for them live).
- "The two grains separated on the dotted line, as expected": true, seen. "About one pair in ten" is what the band is built for.

Two are not quite right:
- **"The cloud is stretched until it covers both wings."** When it comes, the sand is a few thin ribbons (`a1.jpg`, top right). By my count they touch 39 and 48% of the two wings, and about half or a little more when the line goes. "reaches both wings" is true.
- **"The path settles again, on eight heights."** stays for 0.8 s (55.2 to 56.0 s) before the next line replaces it. Nobody can read it. Drop it, and let "The path settles again, on four heights." stand in its place.

## Wording that still sounds odd

- "The path repeats, and only a few heights are left." Left of what? "The path repeats again, and reaches only a few heights."
- "The heat, rho, is now 14." Nobody has been told that anything is being heated. The first use needs a word on it, or "The number rho is now 14."
- "One value splits into two. / Two split into four. / Then eight, then sixteen." Clipped, against rule 3. "Each branch splits in two again and again." would do for the last two.
- "with 2 different heights": in a sentence, "two".
- "the path repeats with 24 heights, in pairs that are almost the same" is hard to follow, but rare.

## Wishes

- With More open, "One value splits into two." is said while the fork is at the very left edge, and the picture is nearly empty (`c2.jpg`).
- "This small part looks almost like the whole tree" comes before the small part has been drawn (`c1.jpg`). Say it when the sand has landed.
- The note about rho near 327 stands in the panel at all times, also at 14. Show it only near 327.

## Not checked

The phone, touch, the timings, the sound, the cobweb and the time plot, Hénon and Yorke, links and the saved list, the third pair of grains. The finger only at the seven places above, all on the desktop.
