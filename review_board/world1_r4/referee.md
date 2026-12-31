# World 1, the magnets, round 4: the referee

**Verdict: NOT YET, for one item: the explanation's "broad patch" is not one.** Every other statement in the explanation that I could test is true.

Page: `app_r7`. "Mine" means my own integrator with the page's numbers (pull .5, friction .2, strength 1, height .25). One grain is .0055. Live runs at 1280x720.

## Last time

My last look at the magnets was a pass (`app_r4`). The two "must change" items before it:

1. **A film could show a swing that never happened after a change of friction.** MENDED. I let weights go, set friction to .4 and pressed Make a film. The page refused: "The settings have changed since this weight was let go. Let one go again to film it."
2. **"Everything we tried ends on one hill."** MENDED, by reading only. It now says "Every place we tried ends in the same way, so we found no edge."

## Must change now

**1. "Do the same in a broad patch of the map" starts in a thin stripe.** (measured, and seen)
- The two weights start at (-1.2, -1.0) and one grain to the side. Both stop at gold, never more than .009 apart. So far the text is true.
- But another colour lies 7 grains from that start. In the picture the start stands in a narrow gold stripe between red and blue.
- The explanation has just said that thin stripes are where one grain matters. The example therefore shows the opposite of what it is there to show.
- Fix: move the start. At (.35, .75), inside the gold patch, no other colour lies within 78 grains in 16 directions. The two weights stay within .033 and both stop at gold.
- If it should start far from the magnets: (-1.10, -2.28) has 35 grains clear, stays within .039, and both stop at blue.

## The explanation, statement by statement

| Statement | Result |
|---|---|
| Two weights side by side part "around four seconds" | True. Mine: .1 apart at 3.5 s, .5 at 4.2 s; they end at red and blue. Seen live |
| "Close to a magnet the map is one broad patch" | True. Within .4 of a magnet 99.8% of starts end at it |
| More friction: broad patches replace stripes, the pair stays together | True. Neighbours that end differently: 5.97% of starts at .2, 0.70% at .7. The pair both end at blue, within .008 |
| "Stripes that looked solid turn out to have more stripes inside them" | True. A line across the view changes colour 136, 69, 31 and 16 times at widths 1, .1, .01 and .001, with all three colours each time. Seen in five pictures, 8 to 22 s |
| Pale sand is caught quickly, dark sand swings longest | Seen: palest round the magnets, darker outwards. Not compared grain by grain |
| The maths: the rule, the numbers, small fixed steps, when a weight counts as caught | Agree with `model/physics.js` (read) |
| Lorenz: typed in printed numbers, coffee, suspected the machine, slow parting, three decimals | True. His own words, quoted in Motter and Campbell, "Chaos at Fifty" (arXiv 1306.5777) |
| "One day in 1961" | Reported by secondary pages only. I found no first-hand source |
| The paper on this kind of pendulum | Exists, and authors and title are right (Motter, Gruiz, Károlyi, Tél, PRL 111, 194101, 2013) |
| The 1991 program: three kinds of force, another rule near a magnet, friction with the square of the speed, hours for a map | True, from its manual, pp. 50 to 77 |
| "Physics teachers show this effect" | Not checked by me |

No sentence sounds like an advertisement, and I found none that a newcomer could not follow.

## Wishes

- Put a first-hand source for "One day in 1961" in the notes.

## Not checked

The endings on the 1991 screen (its button is where the text says and opens it); signs cut at the edge with strong magnets; phones; the 11 pixels in `hills`; the builder's fault counts; the way between worlds.
