# The referee: Strange Attractors, round 5

**NOT YET.** One sentence on the page is false over part of Hénon's dial. Everything named "above all" in the brief is true.

Checked on `app_att5`, 1 January, 1280x720: one run with real clicks, one through the explanation, one with links and the whole dial, one on Hénon's bed, and one left alone for 130 s of page time. "My count" means my own RK4 integrator, or my own iteration of Hénon's rule, not the page's code, unless I say so.

## The list of last time

1. **News of the parting came nearly four seconds late: NOT SEEN AGAIN, not fully tested.** Left alone, the forecast went at 86.0 s and the news came at 88.8 s. I did not measure the moment of parting, so I cannot say how late that is. I read the builder's test for it and did not run it.
2. **The turn of the eye: MENDED.** Untouched for 130 s, at 60 pictures a second: at most .266 degrees a picture in the opening (claimed .28), .368 on the way to the tree, .229 in the closing look. The turn changes by at most .016 from one picture to the next.
3. **r = 3 and the odd wording about pairs: unchanged.** The brief does not promise a change. They were wishes.

## Must change now

1. **"The middle winds up into a spiral, and much of the sand further out is torn away." is false for a rotation of about 3.3 to 3.7.**
   - Seen: More, Hénon, type 3.6, Enter. The sentence came 13.6 s after the sentence before it. Pictures: `/private/tmp/claude-501/s/596039168403/scratchpad/att5ref/shots/hen_a3.6.png` and `hen_b3.6.png`. They show sand drawn out into streaks.
   - My count starts grains all over the square (half-width 1.05) and follows them for the number of steps the page shows. "Gone" means further than 50 away. "Outer half" is the half of the square's area nearest its edge.

   | Rotation | gone, whole square | gone, outer half |
   |---|---|---|
   | 1.6 | 59% | 93% |
   | 2.4 | 58% | 95% |
   | 3.05 | 61% | 90% |
   | 3.2 | 30% | 56% |
   | 3.25 | 22% | 41% |
   | 3.3 | 13% | 26% |
   | 3.4 | 9% | 17% |
   | 3.5 | 1.1% | 2.2% |
   | 3.6 and 3.7 | 0.0% | 0.0% |

   - At 3.6 and 3.7 still nothing is gone after 20,000 steps.
   - Why (read in `model/stir.js`, `verdictFor`): "further" is given to every case where the middle winds up and the edges are not 95% gone. Nobody asks whether much is gone.
   - Mend: count what is gone before saying it. Where little is gone, say only that the middle winds up into a spiral and the sand further out is drawn into thin streaks.
   - My own share: I confirmed this wording earlier for the story, without testing it along the whole dial.

## The five sentences on the dial: TRUE

My count of heights, from three starts at each value, in steps of 1 up to 232 and of 2 above. "Seen" is the live sweep by hand.

| Sentence | Seen at heating | My count |
|---|---|---|
| Now the sand falls along only a few lines. | 148.3 to 165.5 | 8 at 148, 4 from 149 to 154, 2 from 155 to 166 |
| The path becomes chaotic again. | 168.3 to 205.1 | no repeat at whole numbers except 181 (16 heights, a narrow window) |
| The path repeats again and draws four lines of sand. | 219 to 229.4 | 4 from 219 to 229, 2 at 230 |
| Now the sand falls along only two lines. | 230 to 269.4 | 2 from 230 to 312 |
| The path has settled into a single loop. | 329.4 on | 1 from 314 to 330 |

The earlier "For a short time, the path repeated itself." (105 to 145) is also true: 3 heights at 100. Left alone, the page says the same five in the same order. The shortest stood 2.4 s, which is enough for its 31 letters.

## Undo, a link, a saved picture: TRUE

- Undo from 229.6 to 150: number, box and flying sand all at 150, "At 150: the path repeats, and its turns reach four different heights." My count: four.
- Undo twice, after flying sand and a fresh sweep: back at 150, the tree ends at 150, same sentence.
- Saved at 181, then flying sand, then its name in the list: back at 181, "16 heights, in pairs that are almost the same". My count gives 16, the same at two step lengths.
- A link to 150, opened afresh: 150, tree up to it, same sentence. I took the address from the page's store, since my browser could not read the clipboard.
- "Change one number" after one's own number starts at 28 and rises.

## The butterfly's explanation: TRUE

- "usually separate after about six seconds": my median is 5.2 s, and 64 in 100 pairs part within six (1,500 pairs).
- "a thousand times closer … usually separated within about twenty seconds": median 17.4 s, 84 in 100 within twenty.
- "About two grains in a hundred never join the loop" near 327: 18 to 23 in 1,000 from 326.9 to 327.6.
- Wings and the sense of turning: right, by the meaning of x in Lorenz's model (reasoned, not measured).
- All three "Show me" do what their text says. The silver line is gone after "Turn down the heat".

## Are the changed tests still fair?

1. Stripes: fair, but narrow. It judges only the shadow of the lying sand, and says so. By eye I saw no level stripes in six pictures of the page left alone.
2. Five exact sentences in order: fair, and stricter than before. "A few" passes with anything up to eight heights.
3. 33 s for the falling sand: fair. The wait must cover the slowest pair, and a pair that never parts is planted.
4. Start of the two grains: fair as written. The separate line after a change of rule is measured wide only, so the phone is open there.
5. .37 on the way to the tree: an allowance, not a proof. My own .368 agrees with it.
6. The forecast that goes unread: right. A false sentence is worse than a short one. The test prints the times openly, but asks only for 2 s where reading takes 5.3.

I read these tests and did not run them.

## Wishes

1. "At 330: nearly every grain ends up on the same loop." In my count all 3,000 do. "Nearly" belongs near 327, and the sweep itself says "settled into a single loop" at the same place.
2. From 155 to 166 there are two lines, while the words say "a few".
3. A link to the tree with a heating above 330 says "This diagram only covers heating from 28 to 330." for .2 s, then the next sentence replaces it. I made that link by hand. I found no button that makes one.
4. With the explanation open at 1280x720, about a third of the tree has left the picture on the left when the sweep ends.

## Not checked

The phone, 2560x1440, sound, cost, the two grains after 14 or 350 in this copy, the logistic story's new words on the page, the saved picture file, and the 14 suites that were not run again.
