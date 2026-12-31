# The Rival: design review, round 1 (30 December 2026)

Labels: **[ran]** I opened it and saw it. **[read]** I read the page, README or paper text. **[listing]** I saw only a
search result or store entry. I did not interact with any of these works, so nothing here judges how they feel.
"None found" means none in about 45 searches, roughly a dozen of them on names (mostly English, with one each in German, French and Japanese), through
one search engine that serves US results. It is weak evidence.

## (a) Verdict

**Criterion 6: not passed as drafted.** Most of the parts have been done, two of them almost exactly as the design
describes them. What survives is narrower:

- **Survives, as "we found none":** the six subjects of the 1991 program in one modern work; exact mathematical
  identities performed as the way you travel between subjects; one perturbation gesture across all of them.
- **Does not survive as an idea:** Unstir, Teach It, the nudged pendulum over its own map.
- **No modern remake found.** Rucker's repository and its fork hold the DOS original. CelLab's WebCA covers cellular
  automata only.

The work can still be unmistakable, but the draft puts its weight on the wrong claims. See "What would make it
unlike anything else" below.

## (b) Findings, worst first

### 1. BLOCKER: Unstir was published in 2001, down to the last bit
Georgeot and Shepelyansky, "Smile of the Arnold-Schrodinger Cat", Phys. Rev. Lett. 86, 5393 (2001),
https://arxiv.org/abs/quant-ph/0101004 [read, full text]. A picture of a cat is scrambled by a discretised chaotic map.
Reversed cleanly, "the density returns exactly to its initial distribution". With "the smallest error (of one cell
size)" at the moment of reversal, reversibility is gone after 10 iterations. Their Figure 1 shows it on a 128 x 128
grid. The French companion article (https://arxiv.org/abs/quant-ph/0307103) [read, extracted text] says the minimal
error on the last bit ("dernier bit") is enough. Their follow-up (https://arxiv.org/abs/quant-ph/0105149) [read via a
page summary] does it with a million orbits, the same number of grains as ours.

Research/04 section 5.1 credits only Levesque and Verlet (1993) for integer reversibility. It misses the direct ancestor.

**Fix.** Credit the paper in *look closer*. Never call the idea new. Ours adds a live version, a choice of bit, a
measured horizon and a visitor's own hand. I found no public interactive that does exact return *and* one-bit failure.

### 2. BLOCKER: "Teach it" already runs in a browser, twice
- https://github.com/erik2810/differentiable-physics-engine (created February 2026) [read]: a network trains from scratch
  on page load, runs beside the true Lorenz system, and the README says to watch them diverge, quoting the exponent 0.906.
- https://daibeal.github.io/esnfed/playground.html [read]: an echo state network trains in the page, is "cut loose" on
  Lorenz, and the text makes our point: it still looks like a butterfly after it stops matching.

**Fix.** Drop any suggestion that this is a first. The unclaimed part is **the clock committing first**: print the
predicted parting time before release, then score it, over many runs. I did not find that in either page's text.

### 3. MAJOR: the pendulum, our first world, is the most crowded subject
- https://github.com/charleswest775/MMM-FractalBasins (September 2026) [read; screenshot viewed]: two bobs released
  3 x 10^-4 apart "swing live over the map and land on different magnets". That is our nudge over our map, for a smart mirror.
- https://phenomenastudies.com/studies/15-magnetic-pendulum/ (2026) [ran, top of page]: about a million pendulums on the
  GPU, so "the map visibly resolves". Dark, serious, handsome. It even quotes the exponent alpha of about 0.62.
- https://rreusser.github.io/notebooks/chaotic-magnetic-pendulum-webgpu/ [read]: live WebGPU map, draggable magnets,
  one trajectory under the mouse. Top-down 2D.

**Still open, as far as I found:** a bob in 3D whose light falls on the map, and a map painted by the *visitor's own
drops*. **Fix.** Make those two the look test. If it could be mistaken for Study 15 in a still, it fails.

### 4. MAJOR: "one gesture" is really three different operations
Moving a bob, a spark, a grain or a cell perturbs a **state**. Moving c perturbs a **rule**. Changing a terrain seed
swaps a **random input**: the new country is different because the generator was re-seeded, not because a difference
grew. A sharp reviewer will say the unifying idea is a button label.

**Fix.** Say so openly and use it: nudge the *state*, nudge the *rule*, nudge the *dice*. For Forgeries, find a true
state nudge (one raindrop or one grain of height before erosion) or admit that this world is the odd one out.

### 5. MAJOR: the doors are textbook facts, so only the performance can be new
- Julia by random inverse square roots: https://www.ibiblio.org/e-notes/MSet/inverse.htm [listing], and
  a chaos-game version at https://www.johndcook.com/blog/?p=27582 or a neighbouring search hit [listing, source not pinned down].
- Mandelbrot with the logistic map: https://www.geogebra.org/m/m8kd5bvb [listing] and, in 3D,
  https://github.com/jonnyhyman/Chaos (2020) [listing].

I found nobody using such identities as *transitions between worlds*. **Fix.** Claim only that. Build doors 1 and 2
first, as one unbroken shot each: the same points must survive the crossing. If a door needs a cross-fade, cut it.

### 6. MAJOR: multi-subject chaos sites are now common
- https://homo-deus.com/lab/chaos-theory/ [read]: Lorenz, logistic map, double pendulum, Mandelbrot, elementary automata.
- https://openfluids.github.io/chaos-atlas/ [README read]: ten maps, Julia and Mandelbrot, cat map, coupled lattices,
  with live measured diagnostics.
- https://hiddenrulesart.github.io/ [README read]: six pieces, deep zoom, shareable state in the link.
- https://phenomenastudies.com/ [read]: eight families, authored to a consistent look.

None covers all six 1991 subjects, on what I read. But "many chaos toys in one place, beautifully lit" is not a claim.
**Fix.** Research/05 section 2 should add these. Lead with the join, not the count.

### 7. MINOR: "grey for ever" is false as worded
Our map is reversible on a finite set of whole numbers, so it is a permutation. Every grain must eventually return,
flipped or not. The wait is astronomically long, but an exact claim is our whole boast. The cat-map pages make this very
point (https://www.gerdbreitenbach.de/arnold_cat/cat.html [read]). **Fix.** "Grey, for longer than you can wait."

### 8. MINOR: the 1991 section leaves the lineage thin
Two ancestors deserve credit in *look closer*: the scrambled Poincare portrait in Crutchfield and others, "Chaos",
Scientific American, December 1986 [listing], and Heller's 1960 unmixing demonstration, still shown in lecture halls
(https://sciencedemonstrations.fas.harvard.edu/presentations/mixing-and-unmixing [listing]). The second is what many
visitors will recognise. Naming it first turns "I have seen this" into "this is the version that goes wrong".

## What would make it unlike anything else

1. **One nudge that travels.** The bit you flip at the front door goes with you. The same small difference enters
   each world, and the work keeps a record of its fate: grew, faded, healed. I found no work that does this.
2. **Always show the twin.** Every world can run its un-nudged self, and the *difference* is the light. That gives six
   subjects one image nobody else has. It also gives "look closer" one measured number across all worlds.
3. **Doors with no cut.** The same points, still on screen, become the next subject.
4. **Predictions made before the event**, then scored in front of you.

Items 1 and 2 are my proposals [J]. Neither has been costed. Twin runs roughly double simulation work.

## (c) Prior art

| # | Closest existing work | What it does | What ours would add | May we call it new? |
|---|---|---|---|---|
| 1 | Georgeot and Shepelyansky 2001 (finding 1) | Exact return of a picture, destroyed by a smallest-bit error; figures in a paper | Live, a million grains, choose the bit, measured horizon | **No** for the idea. "We found no interactive version" is fair |
| 1 | https://stp.clarku.edu/simulations/sensitive/index.html [read] | Particle simulation with **Perturb** (1.0 to 1.00001) and **Reverse** buttons | A picture, exact arithmetic, one bit | No |
| 1 | https://bdgiffin.github.io/remat/ [README read; demos did not load] | Bit-reversible physics library with browser demos | Chaos, and the failure | No for exact reversal |
| 1 | https://www.jasondavies.com/catmap/ , https://www.emergentmind.com/visualizations/cat-map [read] | Cat map returns after its period; the second also steps backward | The one-bit failure | No for exact return |
| 2 | The 1991 program itself, https://github.com/rudyrucker/chaos | All six subjects, separate modules | One gesture, doors, scale, light | "First modern work we found to join all six" |
| 2 | Homo Deus Lab, Chaos Atlas, Hidden Rules, Phenomena Studies (finding 6) | Four or more subjects each, as separate pages | All six, joined | Same wording |
| 3 | GeoGebra m8kd5bvb; Hyman 2020; ibiblio inverse iteration (finding 5) | Each shows one identity on its own | Identities as travel between worlds | Maths: **no**. As transitions: "we found none" |
| 4 | MMM-FractalBasins; Phenomena Study 15; Reusser (finding 3) | Bobs over the map; map resolving live; draggable magnets | 3D bob, its light on the map, map painted by visitors | **No** for bob over map. "None found" for 3D plus live |
| 4 | Magnetic Pendulum app, https://apps.apple.com/us/app/magnetic-pendulum/id602108166 [read] | Pendulum over three magnets, makes fractals; 3D not stated | As above | Check it on a device before any claim |
| 5 | erik2810; esnfed playground (finding 2) | Live training on Lorenz in a page, free run, divergence | Parting time predicted first and scored | **No** |
| 6 | Clark Perturb button; Homo Deus Lorenz page, which says it shows tiny perturbations diverging | Perturbation inside one system | One gesture, three fates, across six subjects | "We found none", after finding 4 is fixed |
| 7 | https://fourmilab.ch/cellab/ [read] | Browser CelLab (WebCA, 2017): cellular automata only | The other five subjects | We are not competing with it |
| 7 | https://github.com/cafonso/chaos [read] | Fork of the DOS original, no port | A modern work | "We found no modern remake" is fair |
| 7 | Rucker's CAPOW, https://www.rudyrucker.com/blog/?p=7387 (2021) [read] | Continuous-valued automata, code on GitHub | As above | I found no 2025-26 Rucker remake. **Asking him is the real check** |

## (d) Names

Checked: Steam search, Apple's UK store (apps, albums, books, films), English Wikipedia titles, .com registration.
**No trademark register was searched.** That must happen before a name is fixed.

| Name | Collisions found | Call |
|---|---|---|
| Strange Weather | Marianne Faithfull album (1987), with a title song by Tom Waits and Kathleen Brennan; Joe Hill book (2017); a film; Glenn Frey album; Anna Calvi EP. .com taken | **Reject.** Unsearchable, and it promises weather |
| The Nudge | A US planning app (App Store id950623169); The Nudge London app; Thaler and Sunstein's *Nudge*. .com taken | **Reject** as title. Everyone will think of behavioural economics. Keep as the verb |
| Same Start, Almost | None found. .com unregistered | Clean, but the comma makes it hard to say or recall |
| Almost | A countdown app of that name, many songs. .com taken | **Reject.** Unsearchable |
| **Unstir** (proposed, 1st) | No product found. .com registered since 2016, no page text returned | **Best.** A verb, one word, names the front door. Weakness: names one scene, so the whole must earn it |
| **Nearly the Same** (2nd) | None found. .com registered May 2026 | Says the idea plainly and fits all six worlds |
| **One Part in Four Billion** (3rd) | None found. .com unregistered | Memorable, exact for a 32-bit flip only |
| **The Last Bit** (4th) | A single by Rick Thorn; thelastbit.com is a crypto newsletter | Good pun, poor neighbour |
| **Every Grain** (5th) | Dylan's "Every Grain of Sand"; a single and an album; an app, Segment Every Grain | Warm, but borrowed |

## (e) What must not be lost

- **"It grows, it fades, it heals."** The strongest idea in the document. Most works I read teach only the first.
- **Doors that are true.** The rarest thing here, if they are performed and not illustrated.
- **The honesty rules**, including saying when a view is approximate.
- **The arrival by constellation.** It is inherited, specific, and nobody else I found uses it.
- **1991 mode.** No one else has 643 reference captures of the original to check against.
- **No title card, no tour.** Most rivals I read open with an explanation or a panel of sliders.
