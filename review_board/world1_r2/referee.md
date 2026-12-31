# World 1, round 2: the referee

**NOT YET.** All seven old must-fixes are closed. Two new faults remain, both small: the page prints a place "just past" an edge that is often not past it, and a link's bobs outlive "Start again" and spoil the starts that follow.

Reviewed: `app_r2/`. *Live* means real clicks and keys in headless Chrome, one page at a time. My integrator is my own code (RK4 until truly at rest). Scripts: `/private/tmp/claude-501/s/596039168403/scratchpad/w2/`. "First layout" is three equal magnets, friction .2.

## New must-fixes

**A. "Just past it: x, y" is often false.** *Verified, live.*
"Find the edge" now prints the place just past the edge, but rounded. The search stops within .05% of the edge; the printed place can be off by about .5% of the edge's size. So the rounded place often falls back on the near side, or in another fold.
- Typed back in, it did not end as the twin did for 210 of 439 edges in the first layout, 141 of 430 with unequal magnets, 127 of 318 with twelve and 173 of 300 at friction .09.
- Live, 2 of 4 failed. Press near (1.4, 1.1): it ends gold. The page says "Edge: at most 0.0664 ... Just past it: 1.4339, 1.0394." and the twin ends red. Type that place in, let go: gold.

Fix, in `fine()` in `ui/lines.js`: add digits until the rounded place really ends as the twin did (test it with `run`), or print the place in full. "Go on from there" uses the exact place and is right.

**B. After a link, "Start again" leaves the link's bobs, and later starts are wrongly marked.** *Verified, live.*
`forget()` in `ui/ui.js` removes only bobs in `mine`; bobs from a link are not in it. The leftover keeps its number, new starts reuse that number, and `save()` then finds the wrong bob by number.
1. Press the sand, then "Almost the same". Open that address in a new tab.
2. While they swing, set friction to .3. Press 0. Both bobs are still there, still swinging.
3. Let them stop. Press the sand twice, then "Almost the same", then "Time apart".

Both clean starts are saved as `mixed`. "Time apart" says "The rules changed while one was swinging", which did not happen, and a link sent now will not swing those starts again. By reading, undoing the opening of a link has the same path, as does "Start again" on any link with its own rules. Fix: when starts are forgotten, remove every visitor's bob whose start is no longer in the state, and match bobs to starts by more than the number.

## The old must-fixes

| | Verdict | Check |
|---|---|---|
| 1. Let-go grain repainted | **Closed** | Live. Both grains that flipped in round 1 keep their own colour. Three throws, a rule change and a hold no longer colour a grain with a different ending |
| 2. Drawn grain is not the one let go | **Closed** | I dyed only the picked grain and looked at the pixel under the pointer. It changed in 174 of 180 places at 1920x1080, density 1 (neighbour dyed instead: 18 of 177). Full dye colour in 88%, against 26% for the round 1 copy |
| 3. Low friction not admitted | **Closed** | Live. At .05 and .03 the page says the map can only guess at single grains; the grey is explained. At .07, where the warning stops, 193 of 200 grains were right |
| 4. "After a minute", "never settles" | **Closed** | Live, both new sentences seen |
| 5. "The nearest place" | **Closed** | "To the nearest we found", "We found nowhere near here". All 1,487 pairs tested end differently |
| 6. Rules changed mid-swing | **Closed**, apart from B | Live, by friction, layout, drag and swap: start marked, no false comparison, link keeps the mark |
| 7. Chosen pairs not admitted | **Closed** | Live, in the opening and in the demonstration: first card on opening look closer |

## The old wishes

1. **Parted: closed.** 1,260 pairs over five layouts: both endings right every time, and no sentence contradicts them.
2. **Test my aim: closed.** At friction .03 it says "hardly any fewer changes, on average" and "4279 of 14279 tries were still moving when we stopped, and are not counted."
4. **Colour by time: closed by reading.** Let-go grains now follow time and "alike". The scale uses the picture's own formula.
5. **Shorter numbers: closed.**

## Your two known edges

- **Undoing a rule change mid-swing.** Acceptable. The state lacks the mark until the next commit, but the address already had it, and "Almost the same" made no false comparison. *Live.*
- **Grey sentence only below .045.** A wish. With three equal magnets there is no grey from .045 up. But with the pull at 2 I found 65% still moving at .045, 48% at .05 and 9% at .06. The map button then says only "The whole map." The Map and Notes pages do explain it. Show the "any speckled grey" line whenever friction is under .07.

## New things that hold up

- **A resting bob obeys new rules.** With the magnet beneath it set to push, it left, and my integrator agreed on where it now lies. "Say what is there" told both endings correctly.
- **Send it elsewhere.** "Moved by less than a grain. Blue, not red." was true in both cases I watched.
- **Layouts.** Two, One strong, One pushes, Slippery, Thick: 0 of 1,500 endings wrong.
- **The friction .7 note.** 35 of 40 edges were one plain line in a view .0001 wide, against 6 of 40 at friction .2. "Most" is right.

## Not checked

Speeds, phones, sound, the original 1991 program, restoring a stamp mid-swing (my script could not press the stamp), and the size rule, whose code is unchanged from round 1. I still saw canvases from 1037 to 1443 lines while others shared the chip. With finding 2 fixed, that no longer breaks the promise.
