# The Chaos Game, the rival: NOT YET

app_cg1, 31 Dec 2026, 02:34 to 02:55. Headless Chrome, 1280x720 at 2x, through the queue. I judged stills, not motion, and heard nothing.
Marks: [ran] seen in a browser tonight. [read] the page's own words. [code] read in the source. [view] my opinion.

**In one line:** the best-looking fern I have found, and the best answer to a hand; but nobody would learn that it is made by a game of chance, or that each leaf is the whole plant.

## What must change

**1. You cannot go into a leaf.** [ran, code]
The fern's one great fact is that every leaf is the plant again. Here the view stops at 0.35 of its distance, about 2.9 times closer (`stage.js`, `zoomBy`): 28 turns of the wheel showed little more than 8 (`rival_3_by_hand.jpg`). The wheel does not aim at the pointer either; `zoomBy` is given no position. After 40 turns I was looking at bare sand between two plants (`rival_4_rivals_and_zoom.jpg`, bottom). Yet `model/zoom.js` already describes dealing grains to any depth. I found only `places.js` using it, and did not see it in the picture.
*Satisfied when:* a visitor points at a leaf, goes in, and meets the whole plant again, at least three times over, still in lit sand.

**2. The game is missing from The Chaos Game.** [ran]
In 88 s nothing shows a die, a choice or a jump. "Each grain finds its own way home" is said over a cloud in which no grain can be followed. A passer-by sees a lovely plant made of dust; a reader of the book misses the astonishment, that blind chance draws it. The Invariant draws the jumps as lines, and Eck's page outlines the rules.
*Satisfied when:* for a few seconds one bright grain is seen making its jumps, a few rules chosen by chance, and then a thousand, and then the plant.

**3. The controls the gate asks for are out of sight.** [ran]
MUSTS says this world cannot pass without weights. The strip under More is 982 px wide and holds 2,197 px. At 1280x720 all twelve of its buttons are off the edge: Less, More sand, None, Even out, Undo, Redo, Throw a handful, Step, Slower, Faster, Copy link, Start again. Only the "share" number shows. In my stills nothing says there is more to the right.
*Satisfied when:* weights and Undo are visible without scrolling at this size.

**4. After the first minute it goes round again.** [ran]
From about 40 to 88 s the pair moves between the same few poses: curl, spiral, arch, upright fern (`rival_2_63_to_87s.jpg`). The fourth line promises "Your turn"; the picture then shows what it already showed. There are 48 other rule sets one menu away.
*Satisfied when:* the second minute goes somewhere the first did not.

**5. The other 48 shapes are poor relations.** [ran, 4 of them]
With More open the shapes stand small in the middle over a wide black floor, always as twins, the first often still a blur after 4 s (Dragon, Cabbage). Two Sierpinski triangles almost touch.
*Satisfied when:* a chosen shape stands alone, fills the space, and arrives as handsomely as the fern.

## The best I know or could find

| Work | Checked | Better than us | Worse than us |
|---|---|---|---|
| [The Invariant](https://www.artificialnoodles.com/blog/the-invariant/), Artificial Noodles, March 2026 | ran | **The closest rival.** Live grains, five shapes that change into each other, reshaped by the cursor; the jumps drawn as lines | Twelve thousand points [read], flat blue on navy |
| [Chaos Game](https://math.hws.edu/eck/js/chaos-game/CG.html), David Eck | ran | Best teacher: see each rule as a box, drag it, add one, save it | Black dots on white |
| [Barnsley's Fern](https://fraktalwelt.de/myhome/ifs.htm), Fraktalwelt | ran | Four red points on the fern: move one and see what it does. Clearer than our "take hold anywhere" | Flat; old |
| [IFS Animator](https://sirxemic.github.io/ifs-animator/), sirxemic | ran, first view only | Make key frames, animate, export | Dim shapes, tool panels |
| [Electric Sheep](https://electricsheep.org/), Scott Draves | site only | The grandest work from this family of mathematics: shapes bred by thousands of people for years | A screensaver, not a thing to take hold of |
| [pyr3](https://github.com/MattAltermatt/pyr3) | page only | Fractal flames in WebGPU in the browser [read] | Not run; cannot judge |
| [IFS Explorer](https://grkvlt.github.io/iterator), Andrew Donald Kennedy | page only | A full editor [read] | A download |
| [Barnsley Fern](https://elysiatools.com/en/visualizations/ifs-fern), Elysia | consent box hid it | Weights in plain view [read] | Not seen |

**Where this is plainly better:** [ran] grains with weight, light and a long shadow; the fern bends like a living thing and every leaf bends with it; a handful thrown from the wrong side becomes a rust-coloured twin (30 to 36 s), which is the clearest picture of "the start is forgotten" I have seen; pull hard and it turns into plants with no name.
**Where it is plainly worse:** no way in; no view of the rules as shapes; no way that I found to add a rule or start from nothing; chance never shown.

**On being first.** Nine searches tonight. I found no fern in lit sand, no fern bent by hand as a whole plant with shadow, and no twin grown from other grains. "Not found in nine searches", not "first". Bending or morphing a set of rules live is **not** new: The Invariant and IFS Animator do it. Nor is dragging the fern: Fraktalwelt does it. Do not claim either.

## The single change that would leave them behind

**Walk into a leaf, and it is the plant, still alive in your hand.** Point at any leaf; the view falls into it; the leaf fills the frame, stands up, throws its long shadow, and is the whole fern. Bend it there and, when you step back out, every leaf at every size has bent the same way. Then fall again, with no last leaf. It is the sentence a stranger would repeat to a friend, it needs no caption, and it joins the two things this world has: the hand and the rule. Going in is exact for the leaves, because each is the whole plant through one rule. The stalk is not; it is the plant pressed to a line, and needs care. I have not tested whether the lighting and speed hold up. Fern zooms may well exist; my one search for them found no live one, and none that bends.

## Wishes

- When I pulled the tip hard it went off the right edge and behind the buttons, and pulled left it became a dark clump (`rival_3_by_hand.jpg`, first two). Let the view follow the hand.
- From 45 to 60 s the rust plant and its shadow are cut by the right edge in several stills.
- "It still makes the same plant" is the best line here. Say it at the moment the twin is finished, with the two side by side and still.
- Mark Fraktalwelt's lesson: show, on hover, which leaf will bend what.
- Nothing to keep except a link, and that is off the edge of the strip. World 1 gives a film.
- The first still at 0 s and the dust to 6 s are very dark on the left half.

## Not checked

Sound; motion and speed; phones; the builder's claims on timing and on all 48 rule sets; that the twin really is made of other grains; typing numbers; links and undo; keys.
