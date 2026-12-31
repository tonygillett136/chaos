# World 1, round 1: THE EXPLORER

**NOT YET.** It is the best version of this toy I have used, and three things stand between it and a pass. One must-have is absent, the main trail of discovery breaks halfway, and the question "which place is slowest" has no answer.

Tried on the frozen copy `app_r1`, headless Chrome at 1280 by 720, with scripted real mouse and key events. "Verified" means I did it and read the result. "Source" means I only read the code. Pictures are in `explorer_stills/`.

## Must-haves, line by line

| Must-have | State | What I saw |
|---|---|---|
| Stop, single step, resume | There | Pause, then thirty steps moved the clock exactly 0.6 |
| Slower, faster | There | 1/8 to 4. I ran 1/4; the others I only saw |
| Undo everything, 100 levels | There | 104 friction changes: exactly 100 came back. Start again, moves, adds, removes and the map all undo |
| Short row of presets | **Missing** | None on any page. The only layouts are the ones the demonstration plays |
| Stamps that restore settings | There | Friction and starts came back, and where I was became a stamp too |
| Drag the bob | There | Dragged a settled bob and it let go from the new place |
| Drag magnets while running | There | Moved blue mid-swing and the bob carried on |
| Add, delete, strength, repel | There | Add, Del and repel tried, up to twelve magnets. Strength box seen, not changed |
| Pull and friction live | There | Both changed mid-swing and the bob took them up |
| Colour by time taken | Partly | The colours work. There is no scale and no number (finding 3) |

## Must-fix

**1. There is no row of presets.** Verified on all six pages; a search of the interface source finds none.
It matters in the second hour: from three magnets I had to invent every interesting layout myself.
*Would satisfy me:* four to six named layouts, one press each, undoable. The demonstration's own layouts would do.

**2. Find the edge finds it, then the zoom goes somewhere else.** Verified. I let go at (1.2, 1.4) and pressed E. It found gold at most 0.0613 to the left. Then I went closer to look:
- Typing width 0.001 centred on my *old* start, 61 screen widths from the edge. The bed was solid blue (`70_edge_then_zoom`).
- Pressing + with the bed in focus went to the middle of the bed: plain sand (`72_plus`).
- E again repeats the same answer, and the start x and y boxes keep the old place. The found place is never given in figures, so I had to read it out of the page's memory.
- Pinching with the pointer on the new mark does work, and the view there is superb: a gold band between red and blue, with hairlines of the third colour along both sides (`74_pinch`).

*Would satisfy me:* after E, going closer by any route heads for the edge, and one press makes the found place the one I stand on, so E, ring and nudge continue from there.

**3. "What is the slowest place?" cannot be answered.** Verified. A drop that took 13.5 units said only "Settled on blue." The map says "Pale is quick. Dark is slow." Neither gives a figure, so I cannot compare two places or know that I have beaten my last.
*Would satisfy me:* the time taken shown after each drop in look closer, and a small scale with figures beside the time colours.

**4. The bottom of the zoom does not say why, and the notes leave out the best fact.** Verified. At 0.0001 it says "This is as close as the arithmetic goes." DESIGN.md promised that if the 64-bit view was not built, the zoom would stop there "and say why". The reason is split between two other notes. No note says the edges thin out as you go deeper, or that at friction 0.7 they become a plain line, though DESIGN.md lists it as the thing learned since 1991. A visitor leaves believing the picture stops because the edge does.
*Would satisfy me:* one line at the limit (the map uses 32-bit numbers; the bob goes on in 64-bit), and one note on friction and depth.

## Wishes

5. **An ordinary wheel may do nothing on the whole map.** Verified with scripted wheel events: they were taken for a two-finger slide, which does nothing at full width, and nothing was said. Source: only steps in multiples of 120 count as a wheel. I have no physical mouse here, so please try one. If it fails there, this is a must-fix.
6. **Enter in start x lets go at once,** with the old y. Going to a typed place that way costs a stray drop. Tab avoids it.
7. **"Parted at 3.94" has no unit,** and neither does the time axis.
8. **A link can open with nothing moving.** If the rules changed after the last drop, the start is only a mark. One line should say "Let go to see it under these rules."
9. **With look closer open, added magnets can land behind the strip.** One of nine did. Closing the strip uncovers it.
10. **The 1991 button is one bare word at the end of Keep.** It deserves a better door.

## My questions, and whether it answered them

- **Where are the edges?** Yes, at once.
- **Do they go on for ever?** Down to 0.0001, by pinching only. Beyond that the ring still works on numbers alone: at a place 0.0000024 from an edge, 64 starts within 0.00001 split 42 gold and 22 blue.
- **What does friction do?** Superbly answered. Hold at 0.2, set 0.7, show the whole map: filigree on one side, three smooth shapes on the other (`10_hold_friction`). This is the best thing here.
- **What if a magnet pushes?** Yes. Its hill becomes a pit and its colour leaves the map.
- **No friction at all?** Honest: "This one never settles, so there is no edge to find."
- **Two nearly equal starts?** Yes. Test my aim gave 37, 9.9, 2.0, 0.28 and 0.04 per cent as the nudge shrank tenfold each time. The first four agree with my own earlier sums.
- **The slowest place?** No.

## The five judgements

- **Second hour:** nearly. Hold, ring and aim are real instruments. Findings 1 to 3 are what run out.
- **Can you always get back?** Yes. I could not lose anything, and 1991 mode returned me to my own bed.
- **Teaches without lecturing?** Yes. Six short cards, none forced on me.
- **Does it stop you doing something reasonable?** Only at the limits, and it says so. The exceptions are findings 2 and 5.
- **Keyboard only:** I moved and dropped the bob, nudged it, and moved and removed a magnet. I did not try every tool that way.
- **What I most wanted:** to stand on the edge I had just found and keep going down.

Not tested: real phones, a physical mouse or trackpad, sound, a screen reader, and 1991 mode beyond opening it, a few keys and leaving. No page errors appeared in any visit.
