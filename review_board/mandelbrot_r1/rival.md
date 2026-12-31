# The Mandelbrot Sets, the rival: NOT YET

app_man1, 31 Dec 2026, 03:05 to 03:40. Headless Chrome, 1280x720, through the queue. I judged stills, not motion, and heard nothing.
Marks: [ran] seen in a browser tonight. [read] a page's own words. [code] read in the source. [view] my opinion.

**In one line:** the first 60 seconds are the best-looking live Mandelbrot descent I have found [view]; then the ground can vanish, the wheel is dead, and it does not yet show the one thing the zoom films never explain.

## What must change

**1. When the chip is busy the ground disappears, and the fall carries on without it.** [ran, code]
- Opening, 2x, other jobs on the chip: coarse grains at about 72 s, then a flat blue screen in three stills running (about 75 to 82 s), then the third copy in coarse grains, then flat tan at about 95 s (`rival_1`).
- Seven presses, 13 s apart, 1x, shared chip: the stills after presses 4 and 5 are flat tan, with "Here it is again." printed over nothing (`rival_3`).
- Alone on the chip at 1x, 66 to 105 s: every still had its sand, about 60 frames a second (`rival_2`). So this is load, and I cannot say how much. A visitor's older laptop is also load.
- Likely cause, from reading and not from a test: going up, `world.js` waits when the sheets of grains are not ready (`rising && !full`). Going down it only counts it (`if (!full) behind++`) and falls on.
*Satisfied when:* with the chip deliberately loaded, no still of the opening or of seven presses is a flat colour. Falling slower is fine.

**2. The wheel does nothing.** [ran, code]
Ten turns over the shore: no change (`rival_4`, second and third stills). There is no wheel handler in this world's files. A scroll is what a hand tries first on a Mandelbrot set, and the explorer I ran that lists its controls has it. Pressing chooses a copy for you, which is lovely, but then you are a passenger.
*Satisfied when:* the wheel or a pinch goes in and out at the pointer, and a press still falls to a copy.

**3. Presses can end in the dark.** [ran]
After press 6 the screen was almost all black pool with scraps of shore at the rim. Press 7, 13 s later, left the same picture and no words. I do not know whether press 7 was refused or fell on the pool.
*Satisfied when:* every fall comes to rest with the copy whole in view, and a press that cannot be answered says so.

**4. The way back up is several seconds of black.** [ran]
Alone on the chip, the stills at 94.1, 95.6 and 97.2 s are plain black, and 98.7 nearly so, just before "Your turn". That is where a passer-by leaves.
*Satisfied when:* the rise always has shore in sight, or the dark lasts under a second.

**5. The ball does not teach the rule.** [ran]
The Julia pair is the depth of this world, and it is a button away under a name that does not say so ("Almost the same"). The balls hop with no trail, so in a still nobody can tell a path of three from a wander. The untouched opening never shows a ball at all: a stranger learns the edge is endless, not what makes it.
*Satisfied when:* the ball leaves its last few landings in the sand, and the opening or its second minute shows it once.

## The best I know or could find

Explorers: opened, first view only; I did not zoom in them. Depths are their own claims. Films: judged by title, cover and count on YouTube tonight; none was watched.

| Work | Better than us | Worse than us |
|---|---|---|
| [DeepMandelbrot](https://munrocket.github.io/deep-mandelbrot/), munrocket [ran] | **The live one to beat for depth:** WebGPU, past 10^-500 [read]. Our presses stop near 10^-19 [code] | Flat colour; no story, no Julia seen |
| [Mandel Zoom Abyss](https://voich2014.github.io/mandel_zoom_abyss/src/) [ran] | **Closest in intent:** falls by itself through 312 places to a small copy, to 10^69 [read] | Flat; small window on a page of text |
| [edobrb's explorer](https://edobrb.github.io/mandelbrot/) [ran] | Scroll, drag, pinch, bookmarks, link, all in plain view | Grey and red; a tool |
| [mandel.gart.nz](https://mandel.gart.nz/) [ran] | Julia set beside the map from the first screen; named places; poster | Plain, slow first draw (1.17 s) |
| [David Eck's viewer](https://math.hws.edu/eck/js/mandelbrot/MB.html) [ran] | Palette editor, box zoom, save and load | A form with a picture |
| [Ponce Campuzano](https://jcponce.github.io/mandelbrot-julia), [blinry](https://blinry.org/mandelbrot/) [ran, first screen] | They explain the rule in words, step by step | No awe |
| [Mandelbrot Maps](https://jmaio.github.io/mandelbrot-maps), Edinburgh [search listing] | Map and Julia set together, turned and enlarged to show they match | Not opened |
| [Fractal Sound Explorer](https://codeparade.itch.io/fractal-sound-explorer), CodeParade [search listing] | You hear the orbit under your finger | Windows download |

| Film | Views | Why it matters |
|---|---|---|
| [Orson Wang, 10^275](https://www.youtube.com/watch?v=0jGaio87u3A) | 12.3 million | Depth alone drew the crowd |
| [Fractal universe, "Hardest", 10^198](https://www.youtube.com/watch?v=zXTpASSd9xE) | 10.5 million | The same |
| [bib993, Like in a dream](https://www.youtube.com/watch?v=S530Vwa33G0) | 3.9 million | A lit 3D fractal place; by its cover, not the plain Mandelbrot set |
| [Maths Town, Sapphires, 8K](https://www.youtube.com/watch?v=8cgp2WNNKmQ) | 2.6 million | **The beauty to beat:** crisp relief shading, more kinds of form than our three pigments |
| [Maths Town, The Next Dimension](https://www.youtube.com/watch?v=hRrBnI5L0u8) | 2.1 million | **The nearest film to ours:** the zoom as a 3D landscape, 40 minutes |
| [CMAP, École polytechnique](https://www.lactamme.polytechnique.fr/images/MA.R3.M.16.D/display.html) | not shown | A 3D zoom made as a tribute to Mandelbrot. Relief is not a new idea |

**Plainly better here:** real light, weight and shadow; an edge that is a cliff over black glass; a fall that lands on the whole shape again and says how small it is; a press anywhere finds another copy.
**Plainly worse:** depth, by hundreds of powers of ten; steering; variety of colour, since blue, rust and cream repeat all the way down; and it can go blank, which a film cannot.

**On being first.** Eight web searches and three on YouTube. I found no live Mandelbrot in lit sand. That is "not found", not "first". 3D relief zooms, the Julia set beside the map, and the orbit under the hand all exist already.

## The single change that would leave them behind

**Fall into the map and land in the Julia set, without a cut.** At certain points on the shore (spiral centres, branch tips) the Mandelbrot set close up looks more and more like the Julia set of that very point. That is Tan Lei's theorem [search listing]. So choose such a point, fall to it, and let the sand settle the last hair's breadth into its Julia set while the ground hardly moves. Then drop the ball, and it walks the spiral you fell down. "This place on the map is a picture of its own rule."
Depth is a race already lost, and nobody needs to win it. This turns the prettiest minute into the deepest idea in the book. I found Mandelbrot Maps, which compares the two side by side, and a 2012 Chrome experiment, [Fractal Morphing](https://experiments.withgoogle.com/fractal-morphing), which morphs between them; neither was opened. I found no fall that lands in one. The match is a limit, not exact: say "almost", and have the referee choose the point.

## Wishes

- A new pigment for each great fall, so that 60 s does not look like 20 s.
- "Press to drop the ball" still stands there 3 s after it was dropped.
- The first view hides the bulbs and hairs in the cliff. One second from straight above would let everyone recognise the shape before the fall.
- Let a visitor keep the place they found, as World 1 gives a film.

## Not checked

Motion and sound; phones; typed numbers, links, undo, the 1991 pictures; the mathematics (I read part of the referee's report after my runs); how loaded the chip was in item 1; zooming in any rival; watching any film.

Stills: `rival_1_opening_51_to_99s_shared.jpg`, `rival_2_opening_66_to_105s_alone.jpg`, `rival_3_seven_presses.jpg`, `rival_4_by_hand.jpg`, `rival_5_explorers.jpg`, `rival_6_film_covers.jpg`.
