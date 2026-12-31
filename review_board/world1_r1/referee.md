# World 1, round 1: the referee

**NOT YET.** The physics is right: my own integrator never disagreed with the page about a settled bob in any layout at friction 0.09 or more. What fails is what the page paints or says about that physics. Seven must-fixes; most are a line or two.

Reviewed: `app_r1/` (identical to `app/src` when compared). Checks marked *live* used real clicks and keys in headless Chrome, one page at a time (twice, by my slip, two overlapped for under two minutes). My integrator is separate code: RK4, followed until the bob is truly at rest, nearest pulling magnet wins, no energy argument. Scripts: `/private/tmp/claude-501/s/596039168403/scratchpad/w1/`.

"First layout" means three equal magnets on a ring of radius 1, pull .5, friction .2, step .02.

## Must-fix

**1. The let-go grain can be repainted in another bob's colour.** *Verified, live.*
Every start colours the grain it falls in, and the last one wins (`picture/marks.js`, `patches`). But twins, throws and held bobs do not start at rest from that grain's centre under today's rules.
- **Find the edge.** First layout, press the grain at (-1.7532, -0.1336): it ends red. Press E: the twin is 0.0037 away, in the same grain, and the grain turns blue. A press there still ends red. Same at (1.9328, -0.5529), gold turned blue. Counted: 67 of 720 presses in the first layout, 520 of 772 with twelve magnets, 491 of 635 at friction .09.
- **Twins in the next grain.** In 520 of those 720, the edge twin colours a different grain with an ending that a press there does not give.
- **Throws.** Two of three thrown bobs left a grain whose own ending is different.
- **Changed rules.** Press (1.62, .83), ends blue; set friction to .3. The grain stays blue; a press there now ends red.
- **Hold.** Hold, set friction to .3, press (1.62, .83). The bob under today's rules ends red, the held one blue, and the grain is painted blue until the next press.

Fix: colour a grain from a start only if the start is at that grain's centre, at rest, under the current rules, not mixed and not held. Otherwise the map's own colour is already right.

**2. On an ordinary screen the grain you see is not always the grain you let go.** *Verified, live geometry.*
Below 1440 lines the picture draws one grain for a clump of 2 by 2, but `picture.pick` returns the small grain under the pointer. I worked the shader's rule for 1,500 places:

| Screen | Lines drawn | Drawn grain is the one let go | Drawn colour is the ending |
|---|---|---|---|
| 1280x720, density 2 | 1440 | 100% | 100% |
| 1920x1080, density 1 | 1443 | 76.7% | 98.2% |
| 1280x720, density 1 | 1440 | 47.8% | 96.7% |

The misses lie in the fine bands, where people will aim. The size rule makes it worse: at friction .05 the canvas had fallen to 720 lines, and only 16.5% matched. Fix: have `pick` return the grain the shader chose.

**3. Low friction: the map is often wrong and nobody is told.** *Verified.*
Three equal magnets, share of visible grains whose colour is the 64-bit ending: friction .03, 67%; .04, 67%; .05, 79%; .06, 91%; .09, 99.3%. (The team's 78.6% at .03 covers the whole bed.) A bob let go there ends elsewhere up to one time in three. At .03 a wide band is also speckled ash. No sentence explains the ash or the doubt, and a note says "The weight and the map use the same rules and the same steps." Say, when friction is under about .07: "With this little friction, the map can only guess at single grains." And: "Speckled grey: still moving when we stopped."

**4. "Still moving after a minute" and "This one never settles" are false.** *Verified, live.*
The first appeared 38.8 s after the press: the limit is 60 units of swing time, 38.7 s at speed 1. For the second, all 40 such starts I followed settled, half by 69 units and all by 86. Say "Still moving when we stopped watching." and "This one takes too long to settle, so we did not look."

**5. "The nearest place that ends differently" is not known to be the nearest.** *Verified.*
Every pair claimed does part: 0 failures in 658 pairs over six layouts. But the hunt uses 24 directions and doubling distances. In a layout of strengths 2.2, .5 and 1, a nearer place existed in 47 of 173 cases, as close as .4 of the claimed distance. Example: from (1.563, -.645) it claims .1126; (1.6132, -.5998) is .0676 away and ends blue, not gold. First layout: 3 of 155. "No edge within 0.5 of here" was wrong once in 4 there. Say "The nearest we found that ends differently.", "Looking for a near place that ends differently." and "We found no edge within 0.5 of here." `Edge: at most ...` is right.

**6. A bob whose rules changed mid-swing is treated as a clean result.** *Verified, live.*
First layout: press (-1.6, 1.2), set friction to .6 at once, let it stop on blue, set friction back to .2. The start is stored as made under friction .2, where it ends gold. Then "Almost the same" says "Gold this time.", though the two starts end alike. The link reopens with both on gold: not what the sender saw. The simulation already knows (`run.mixed`), but the state, `ui.ended` and the replay in `main.js` do not. Fix: save the mark with the start; then no comparison, no grain colour, and in a link it stays a mark.

**7. The admission that pairs were chosen never reaches the screen.** *Verified by search.*
`CHOSEN` in `show/words.js` is honest and, for the 30 demo pairs, accurate where I checked. It is stored in `show.note`, which nothing reads. DESIGN section 3 promises that look closer says it. Without it the opening suggests that neighbouring grains usually part.

## Wishes

1. **"They never parted."** is decided by a distance of .5. With two magnets .51 apart, 41 of 123 pairs that ended on different hills got that sentence. In the first layout, 52 of 444 pairs that ended alike got "Parted at ...". Add the endings: "Parted at 6.2, then ended alike." *Verified; I would do this now.*
2. **Test my aim** agrees with my own estimate (36.7% and 34.0 ± 2.4% at .1; 9.9% and 9.9% at .01; 2.0% and 2.2% at .001) and the bars are sound. Two faults: at friction .03 about 30% of tries are dropped as still moving and not mentioned; and "Ten times finer aim: 5.7 times fewer changes" averages steps that run from 3.7 to 7.5. At friction .03 it says "1 times fewer". Print "on average", and the number dropped.
3. **Undo and redo mid-swing** brings back the start with no bob, ending or colour, even 9 s later. After a finished swing both work.
4. **Colour by time and "alike"**: let-go grains keep their winner colour in both. *Read in `scene.js`, not measured.*
5. **"The map uses 32-bit."** It uses whole-number places, and far in, differences from a 64-bit swing. Say "The map uses shorter numbers." "As close as the arithmetic goes" should be "as close as the map goes".
6. **Links**: a held bob is not let go again, and starts under older rules lose their colour. *Inferred from `replay`.*
7. **The size rule** asks for high cost and late frames together, to spare us other programs' load. Another program using the graphics chip can cause both. I saw 1440, 1224, 1037, 864 and 720 lines for the same page while others were working. *That another program was the cause is inferred.*

## What held up

- **Endings.** 3,200 random starts, a quarter thrown, in eight layouts (first, moved, unequal, pushing, twelve, close together, weak, friction .09): 0 disagreements. At friction .03, 1 of 75 settled starts differed, as rounding alone can do there.
- **Real clicks at density 2**, on clearly coloured spots: first layout 135 of 140, moved 48 of 50, unequal 48 of 50, one pushing 48 of 50. The page's ending matched mine every time. I expect the misses to be finding 2, as most of those canvases had shrunk, and my own colour reading. *Inferred.* With twelve colours my screenshot reading was too poor to score.
- **Map against 64-bit, grain by grain:** first, moved, unequal and weak 100%; pushing 99.7%; twelve 99.8%.
- **Zoom:** 100% of 1,500 grains at widths .001 and .0001, but all of one colour there, so a weak test. Around 12 edges, halving the step changed .5% of endings at .001 and 3.2% at .0001, so that warning is true.
- **Ring of 64:** 0 of 1,536 wrong. **Colour by time:** median error .14 units, 99% within .31; pale is quick.
- **Demo:** 30 pairs, all neighbours, all part, all parting times right.
- **Links** with unchanged rules replay the same endings.
- **1991:** I ran the project's own test: 175 checks, 0 failed, 77 stopped pictures exact, basins in 3,954,939 steps. "How close is it?" is fair as worded. I did not run the original.

## Not checked

Speeds (as told), phones, sound, a mouse drag of a magnet (I moved them through the page's state), zoom on a fractal edge against the picture itself, and the "tried" and "ended differently" counts for the demo pairs.
