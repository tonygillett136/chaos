# Strange Attractors, the rival: NOT YET

app_att1, 31 Dec 2026, 02:00 to 02:35. Headless Chrome, 1280x720 at 2x, through the queue. I judged stills, not motion, and heard nothing.
Marks: [ran] seen in a browser tonight. [read] the page's own words. [code] read in the source. [view] my opinion.

**In one line:** the first 45 seconds are the best-looking Lorenz butterfly I could find, and I resent it. After that it is less of an instrument than rivals that look far worse.

## What must change

**1. The butterfly has no dial.** [ran, code]
"More" offers three fixed settings: The butterfly (28), Two still points (14), One loop (350). Tomar's page has a box for the constant, Conlen's lets you click a, b and c, ibiblio's has fields for all of them. Here, the most famous thing to do with a Lorenz system is missing. I saw 14 and 350 only as finished states: the old dust falls and new dust starts, so nobody watches one become the other.
*Satisfied when:* a visitor turns one dial and the dust already in the air answers, from rest, through the butterfly, to a loop.

**2. The two halves do not belong to each other.** [ran]
"One number" wipes away the butterfly and draws a tree about something else. "One dial, turned slowly" does not say whose dial. A passer-by gets a second exhibit; a reader of the book gets no bridge.
*Satisfied when:* something the visitor sees in the dust leads to the tree. See "The single change".

**3. "Almost the same" takes 25 seconds to pay off, and looks like one line for most of it.** [ran, one full run]
Pressed at 0 s; at 10 and 18 s I could barely tell there were two grains; they parted at 25.2 s; "Same rule, two lives" came at 36.5 s. The predicted band is the best idea here, and it is a small strip inside the button bar, in the corner away from the action.
*Satisfied when:* the pair can be told apart from the start, the wait is under about 15 s or visibly tense, and the prediction sits where the eye already is.

**4. Placing a grain is hidden, and hard to see once found.** [ran, code]
It is on the list of things this world cannot pass without. It needs a press held for 0.45 s, and I saw nothing on the page that says so. When I did it at 12 s, the line was a faint grey thread lost in the dust six seconds later (`rival_grain_loop_glchaos.jpg`, top left).
*Satisfied when:* a newcomer finds it unaided and can follow their grain by eye for ten seconds.

**5. The tree cannot be entered.** [ran, code]
Eight turns of the wheel did nothing, and the world's main file has no wheel handling. The point of this picture, in the book and in the 1991 program (there is a LOGZOOM file among our captures), is that a branch holds the whole tree again. Kapita's plain page offers deep zoom.
*Satisfied when:* a visitor can go into a branch and meet the tree again, in sand, at least twice over.

**6. The controls sit on the shadow.** [ran]
At 1280x720 the bar covers part of the shadow in most stills from 6 s on (`rival_oa.jpg`). The design calls the shadow the second view of the dust.
*Satisfied when:* the whole shadow is clear at common window sizes.

## The best I know or could find

| Work | Checked | Better than us | Worse than us |
|---|---|---|---|
| [glChAoS.P / wglChAoS.P](https://brutpitt.github.io/glChAoS.P), Michele Morrone | live version ran; I saw its first object, not its Lorenz | Claims up to 256 million particles, many attractor kinds, shadows, a "cockpit" flight through the dust [read]. The strongest rival | Tool panels, black void, glow; no story I could see |
| [Strange Attractors](https://blog.shashanktomar.com/posts/strange-attractors), Shashank Tomar | ran (Thomas) | A list of attractors with equations, constant, particle count and starting shape in view. About 800 points on Hacker News [read] | 62,500 blue dots on black; the look everyone has |
| [Strange Attractors in WebGPU](https://rreusser.github.io/notebooks/strange-attractors-in-webgpu/), Ricky Reusser | ran | Sliders for everything; code explained | A notebook figure; the page says Bouali's attractor, not Lorenz |
| [Lorenz on the GPU](https://ibiblio.org/e-notes/webgl/gpu/chaos/lorenz_gpu4m.html), ibiblio | ran | 4,194,304 points [read]; all constants typed | One green cloud |
| [Lorenz Attractor](https://mathisonian.github.io/lorenz), Matthew Conlen | ran | The equation is the control: click a constant, change it | Grey dots |
| [Strange Attractors](https://www.dynamicmath.xyz/strange-attractors/), J. C. Ponce Campuzano | page ran; simulations not opened | Sources, history, several systems | A reference page |
| [Bifurcation Diagram](https://shelvean.github.io/math-tools/bifurcation.html), Shelvean Kapita | ran | Offers deep zoom, several maps, Feigenbaum lines | A chart |

**Where this is plainly better:** [ran] light, grain and shadow; two colours, so the stretching and folding can be followed instead of being told; the camera beginning inside a pinch and drawing back; a new pinch tearing while the last still falls round it (`rival_vm.jpg`, second picture, the one I would steal); the tree poured as ridges of sand; a forecast of when two grains will part, then kept.
**Where it is plainly worse:** one attractor against many; no constants to turn; no zoom; no flight through the dust; no numbers or equation that I found.

**On being first.** Eleven searches tonight, on Lorenz in the browser, in sand, two-colour mixing, a parting clock, and a tree in relief. I found no Lorenz in falling, lit sand with a cast shadow, no tree in sand relief, and no predicted parting time shown to a visitor. That is "not found in eleven searches", not "first". Particle spreading over the Lorenz attractor is old: [UC Davis's LorenzDotSpread](https://csc.ucdavis.edu/~chaos/courses/nlp/Software/PartH_Code/LorenzDotSpread.py) does it. Comparing the Lorenz system's branching with the logistic map's is published ([De Leo, 2021](https://arxiv.org/pdf/2101.00306)); credit it if used.

## The single change that would leave them behind

**Let the butterfly draw its own tree.** One dial. As the visitor turns it, the dust overhead changes from two still points, to a butterfly, to loops that double, and each time a grain reaches the top of its swing it drops a grain on the sand below, at the dial's place. The tree grows out of the thing they are watching. That mends 1 and 2 together, and shows a passer-by what the book had to argue. I found nobody who does it; closest was an old Harvard tool that, by its title, maps Lorenz's peaks ([page](https://legacy-www.math.harvard.edu/archive/118r_spring_05/applets/JavaTools/lrnzzmax.html), not opened).
Two cautions, not tested by me: Lorenz's tree is not the logistic tree, and at 28 its peaks make a sharp cusp, as DESIGN.md says. Show Lorenz's own, and let the logistic map follow as the simpler cousin.

## Wishes

- From about 12 to 42 s the outline barely changes. Go into a wing once; the close views are the best frames and there are only a few seconds of them.
- The second round (44 to 87 s) is the first again with a different pinch and mostly no words. Change the setting instead.
- "Your pinch, from where you touched": the pinch took over 2.5 s to appear (there by 3.5 s) and the view had moved, so I could not tell it was my place. Mark the spot at once.
- "One value" looks like homework beside the rest: thin lines, half the bed empty. I agree with the builder that it is the weakest part.
- One film or picture to keep, as World 1 has. I saw only "Copy a link".
- "One in ten does" is a lovely line for a miss. Keep it.

## Not checked

Sound; motion and smoothness; phones and other browsers; the builder's four figures; copying a link and undo; more than one parting pair; Rössler (left out by plan); the live Lorenz in wglChAoS.P.
