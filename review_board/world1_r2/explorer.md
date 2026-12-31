# World 1, round 2: THE EXPLORER

**PASS.** All four of my must-fixes are closed. I found no new one. The new visit gave me the best half hour I have had with this toy.

Tried on the frozen copy `app_r2`, headless Chrome at 1280 by 720, with scripted real mouse and key events. Everything below was done and read back unless it says otherwise. Pictures are in `explorer_stills/`.

## Old findings

| Round 1 | State | What I saw |
|---|---|---|
| 1. No presets | Closed | Six layouts, one press each. Undo stepped back through them |
| 2. Zoom missed the found edge | Closed | The + key, the + button and the width box all centred on it exactly; the wheel kept it in view to the limit. "Go on from there" makes it the current start |
| 3. No times | Closed | "Blue, after 4.4 s. The one before took 3.8 s." Both match the run's own clock. The time colours have a scale from 2 to 30 s |
| 4. The limit gave no reason | Closed | "The map stops here. It uses shorter numbers than the weight." There are notes on depth and on friction 0.7 |
| 5. Wheel did nothing | Closed for scripted events | The same kind of event that failed before now zooms. I still have no physical mouse |
| 6. Enter in start x let go | Closed | It moves to start y. Enter there lets go once |
| 7. No unit on "Parted at" | Closed | Seconds, in the words and on the axis |
| 8. Link opened still and silent | Closed | "The rules have changed since these were let go. Try one now." |
| 9. Magnets behind the strip | Closed | Added nine, to the limit of twelve. All stood clear of the strip |
| 10. The 1991 door | Closed | "Play the 1991 version", under Layouts. It opened, and Esc came back |

## Must-haves

| Must-have | State |
|---|---|
| Stop, step, resume, slower, faster | There. Used in round 1; this time I only saw the buttons |
| Undo everything, 100 levels | There. Exactly 100 in round 1. This time layouts, a push and Start again came back |
| Short row of presets | There |
| Stamps that restore settings | There. A stamp brought friction back from Slippery to 0.2 |
| Drag the bob; drag magnets while running | There, from round 1; not repeated |
| Add, delete, set strength, repel | There. Add and repel repeated. I have not typed in the strength box; One strong shows unequal strengths work |
| Pull and friction live | There, from round 1; not repeated |
| Colour by time taken | There, now with a scale |

## My new question: if I keep standing on the edge, how far down can I go, and what does it cost?

I let go near (1.2, 1.4), pressed E, then "Go on from there", and repeated.

| Press | Friction 0.2: distance to the edge | Time | Thick: distance to the edge | Time |
|---|---|---|---|---|
| 1 | 0.0613 | 6.8 s | 0.026 | 5.1 s |
| 2 | 0.0000024 | 10.3 s | 0.0000006 | 8.2 s |
| 3 | 5.5e-10 | 13.6 s | 3.5e-11 | 10.9 s |
| 4 | 1.1e-13 | not read | 7.9e-15 | 12.4 s |
| 5 | 7e-16 | 16.7 s | not tried | |

So the page itself taught me three things, and none was written down for me:

- **The slowest places are the edges.** Each step closer took a few seconds longer. That also answers my round 1 question. The time colours on Thick draw the edges as fine dark petals (`17_thick_time`).
- **A third colour turned up.** At friction 0.2 I began between blue and gold, and by the fifth press I was handed red. On Thick the walk stayed gold and black all the way, and at width 0.0001 the edge is one plain line (`18_thick_deep`).
- **Why nobody can aim well enough.** Time apart, for two starts 8e-15 from each other, climbs in nearly a straight line for 11.5 seconds and then they part (`16_apart`).

That is the second hour I asked for.

## New, all wishes

1. **The weight has a floor too, and nothing says so.** From the fifth press on, E swaps red and gold for ever at about 5e-16, which is the last digit the numbers can hold. A visitor could take that for the edge going on. One line would do, as the map now has: "This is the last digit the weight has." This is the one I most want.
2. **The time scale is cramped.** "10" and "30 s" nearly touch.
3. **On Compare the answer pushes the row along.** After E or Time apart, Almost the same and Find the edge slide out of sight to the left. Walking down an edge means scrolling back, or knowing the E key.

The rounding of "Just past it" and what Start again leaves behind are the referee's, so I have not counted them.

## The judgements

- **Second hour:** yes, now.
- **Can you always get back?** Yes, for layouts, Start again, stamps and 1991 mode. I did not follow where a bob comes to rest after a push is undone.
- **Teaches without lecturing?** Yes. Eight short notes, and the best lesson was one I found myself.
- **Stops you doing something reasonable?** Not that I found.

Not tested: real phones, a physical mouse or trackpad, sound, a screen reader, keyboard only this round, and 1991 mode beyond opening and leaving. No page errors appeared in any visit.
