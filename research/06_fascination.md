# 06. Fascination: why chaos software held people, and how to design for it now

Researched 2026-12-30.

## How to read the evidence tags

| Tag | Meaning |
|---|---|
| **[V]** | Verified. I read the source, or the relevant passage of it. |
| **[VA]** | Verified from the abstract only. Effect sizes, samples and caveats inside the paper were not checked. |
| **[R]** | Reported. Seen in a search summary or a secondary source, primary not read. |
| **[I]** | Inferred. My reasoning, or a design proposal. Not evidence. |

Page numbers for the manual are the printed ones. The owner's recollection is one person's memory, about 35 years old. It defines the target; it is not evidence about the 1991 audience in general.

---

## 0. The answer in brief

1. **"Surprise hit" is not supported.** The best evidence is Rucker saying it outsold its predecessor, but that profits were "negligible" next to AutoCAD. It was a well-liked niche product inside a much larger fractal craze.
2. **The double appeal is plausible, and one 1991 review describes it.** Mondo 2000 called it, in effect, a lava lamp with control knobs. The lamp is for the passer-by; the knobs are for the explorer. That is the whole design brief. [I]
3. **No study found explains the hypnosis.** The nearest well-supported idea is that people stay with things which are neither fully predictable nor random. Chaos is a natural supply of exactly that. This is an inference from adjacent evidence.
4. **Average taste hides opposite tastes.** Some people like more complexity, some less. There is no single best setting, so offer a range, and let the picture drift through it.
5. **Beauty plus open options holds people longer than a trick.** The Exploratorium spent years finding that surprise followed by explanation ends the visit. This is the most directly useful finding here.
6. **The original's weakness was the gap between watching and doing.** Much of what it could do sat behind keyboard shortcuts and a 240-page manual. Fix that, and keep the rest.

---

## 1. What the original did

Source: `reference/manual/manual.txt`, read in the sections cited, not cover to cover.

### 1.1 How it spoke

- **Play comes before understanding.** Gleick's introduction ends: to begin to understand these things "it is necessary, first of all, to play" (p. 4). [V]
- **It gives permission not to understand.** "Don't worry if you don't fully understand each feature you use" appears in Chaos Game and Fractal Forgeries; Mandelbrot has a close variant (pp. 24, 124, 152). [V]
- **It respects the user.** The programs are "not watered-down approximations, but fully realized versions" of the originals (p. 3). [V]
- **It has three voices, in separate places.** Gleick opens each chapter with story and metaphor, technical writers do the steps in the middle, Rucker closes with the mathematics (pp. xi, 222). Nobody has to pass through one to reach another. [V]
- **The images are physical.** A basin of attraction is "like the area surrounding a bathtub drain"; the pendulum moves "back and forth, around and about"; the chaos-game picture arrives "like a ship arriving through the mist" (pp. 49, 122). [V]
- **It invites watching as an activity.** "Watch the attractor slowly ripple into view"; let a rule "run for an hour or so" (pp. 88, 179). [V]
- **Rucker describes the after-effect.** Each simulation had "taken over my consciousness for weeks at a time" (p. 222). [V]

### 1.2 Design choices

| Choice in 1991 | Evidence | Keep, change or drop [I] |
|---|---|---|
| Every module opens on a finished, named picture, never a blank canvas | Nautilus, Lorenz, the Mandelbrot set, Layout 1, four sample forgeries [V] | Keep |
| Several modules are already working at launch: Toy Universes runs, Mandelbrot paints itself | pp. 24, 180 [V] | Keep, and extend to all |
| Magnets opens still. The user must press a key to push the bob | pp. 50 to 53 [V] | Change. Open in motion |
| Coarse-to-fine painting in four passes; changes allowed mid-paint | p. 24 [V] | Keep the idea. Arrival is part of the pleasure |
| Randomise everywhere. "Sooner or later you will get an image that looks good" | pp. 122, 134, 153 [V] | Keep, but filter out the duds |
| Automatic "stamps" of recent states, so experiments are safe | pp. 26, 113 [V] | Keep |
| Sound exists, defaults to off, and tracks the dynamics: pitch follows the bob's speed | pp. 69, 113 [V] | Keep both |
| Colour cycling exists, defaults to off | p. 214 [V] | Keep off, with a flash limit (section 6) |
| A small invented game: "hunt the butterfly", catching the bob | p. 54 [V] | Keep |
| Time reversal, erasing the trail to show the motion was determined all along | p. 54 [V] | Keep. The best single argument in the product |
| "Lively" mode, less accurate and faster, against "physical" mode, and it says so | p. 72 [V] | Keep the honesty |
| Parameter files small enough to swap with friends | pp. 11, 122 [V] | Becomes a link |
| Function keys and Alt combinations carry most of the depth | throughout [V] | Drop as the main route |

**No demo or attract mode found.** A keyword search of the manual and of the 1.1 source and text files for demo, attract mode, idle, kiosk, slideshow and screensaver found none. [V, limited to that search] A shop demo was therefore probably a module left running, or somebody showing it. [I] **The attract mode proposed below is new, not a restoration.**

---

## 2. Reception in 1991, and the craze around it

### 2.1 Was it a "surprise hit"? Not on the evidence found

| Claim | Status |
|---|---|
| "Although sales of our Chaos program were even better than CA Lab's had been, the profits from these relatively low-priced packages were negligible compared to Autodesk's income from their flagship product, AutoCAD." Rucker, *Among the Hackers* [S1] | [V] |
| CA Lab itself "sold a decent number of copies". Rucker [S1, S2] | [V] |
| CA Lab "received excellent reviews and was profitable, despite receiving essentially no resources for promotion and being ignored by the sales organisation". John Walker, *The Autodesk File* [S3] | [V] |
| The research lab and the science series were closed after Chaos [S1, S4] | [V] |
| Any unit sales figure, chart position or award | **None found** |

**Do not write "surprise hit" in any copy.** Supportable wording: "outsold its predecessor". Walker's praise is for CA Lab and must not be transferred to Chaos. I found no account by Walker of how Chaos itself was received.

### 2.2 Reviews

One contemporary review was found, in **Mondo 2000 no. 5 (1991)** [S5], priced at $60:

> "Lava-Lamps are interesting, in a primordial way. But wouldn't it be great if the lamp had control knobs on it? Now thanks to Chaos: The Software, it does." [V]

It praises the help and manual, and closes with a joke warning that the software "will change you". The second positive notice, on the StreetTech site [S6], is signed M. Frauenfelder. The Mondo contents page lists "Exploring the Gnarl: Chaos the Software" by Mark Frauenfelder. **So these are one admirer, not two independent reviews.** [V] bOING bOING no. 6 ran Rucker's own "Genesis" essay, which is author copy rather than a review. [V]

I found no review in PC Magazine, Byte, InfoWorld, New Scientist or the New York Times. The archive.org full-text search was failing on the day, so this is absence of evidence from a limited search.

### 2.3 What users remember

- A commenter on Rucker's blog: the software "drove me to build and tune faster boxes". Another counted dots crossing the scan line while waiting. [V, S7]
- The 2024 Hacker News thread (266 points) is mostly about the *book*. Few comments describe using the software. [V, S8]

These are self-selected enthusiasts. **Nobody found speaks for the passer-by who did not care about the science.** The owner is the only witness to that half.

### 2.4 Release date conflict

The manual is dated 14 May 1991 [V], and Rucker says it shipped in 1991 [V, S7]. The CelLab history page says November 1989 [V, S4], and the Computer History Museum lists 1990 [V]. The manual's introductions are dated October and November 1990, so 1989 cannot be right for this product. Use 1991.

### 2.5 The wider craze

- Dewdney's *Scientific American* column of August 1985 invited readers to compute the Mandelbrot set themselves; the magazine says it "helped make famous" the set. [V, S9]
- By 1990 the same magazine called it "almost certainly the most famous" mathematical object, with "enormous public attention", naming Gleick's best-seller and IBM advertisements as carriers. It also reports the backlash: mathematician Steven Krantz argued fractals had more publicity than substance. [V, S10]
- Fractint began in 1988 as FRACT386, fast because it used integer arithmetic. [V, S11]
- After Dark sold about 10,000 copies a month in 1992 at $30 to $40. People paid for something to look at. [V that Mental Floss says so, S12; its own source not traced]
- Lyapunov Space reached the public largely through Dewdney's September 1991 column, and hobbyists wrote programs from it. [R, S13]
- Posters and even tablemats are recalled in a 2004 *Nature* review. [R]

**Reading [I]:** two markets existed side by side, explorers (Fractint, Dewdney) and watchers (After Dark, posters). Chaos sat across both.

---

## 3. What is known about fascination

Strength is my judgement of the evidence for the *claim as used here*.

| Idea | What the evidence says | Strength | Design consequence [I] |
|---|---|---|---|
| **Medium complexity is best** (Berlyne) | The average curve is an inverted U, but in a 30-person study it came from combining people who liked complexity more and people who liked it less [VA, S14]. A review reports that the shape depends on how complexity is varied [R] | Average: moderate. As a rule for one person: **weak** | Offer range. Never tune to one "optimal" level |
| **Mid-range fractal dimension is preferred** (Taylor, Spehar) | About half of viewers peak in the middle, 20% prefer smoother, 20% sharper, 10% show no preference; pattern replicated within the paper [VA, S15]. In 443 people the mid-range preference was not mediated by gender, age or culture, though the authors stress the "fragility of universal claims" [VA, S16] | Moderate for *statistical* fractals, largely from one research network | Applies to clouds and mountains |
| ...and for *exact* fractals | For most people preference *rose* with dimension; symmetry raised liking [VA, S17] | Moderate, two studies in one paper | The mid-range rule does **not** transfer to Sierpinski-type pictures. Do not cite "D = 1.3" for this product |
| **Fractals relax you** | Small EEG studies link statistical fractals to alpha activity; one had 35 people [VA, S18] | **Weak** | Make no health or relaxation claims |
| **Easy processing pleases** (fluency) | Influential theory [VA, S19]. A later model separates quick *pleasure* from effortful *interest* [VA, S20] | Moderate; the split is theory | Close to the double appeal: pleasure at a glance, interest if you stay |
| **Repeated exposure increases liking** | Meta-analysis of 81 articles: an inverted U. Liking rises, then falls [VA, S21] | Good | Do not loop. Fresh runs beat a recording |
| **Attention goes to the partly predictable** | Infants look away from sequences that are too simple *or* too complex [VA, S22] | Good for infants; adults inferred | The best candidate for "hypnotic" |
| **Pleasure from prediction and surprise** | For chords, liking was high when a confident expectation was broken, or when an uncertain one was met [VA, S23] | Moderate; music only | Build regularity, *then* break it |
| **Learning progress** (Schmidhuber, Gottlieb) | Schmidhuber's is a formal theory [VA, S24]. In free choice, models including learning progress best fit human behaviour [VA, S25]; a separate study found both progress and novelty matter, and people avoid extreme uncertainty [VA, S26] | Moderate, two independent groups | Each control must teach its effect within a few seconds |
| **Information gap** (Loewenstein) | Curiosity needs some prior knowledge to notice a gap [R]. For *perceptual* material curiosity was stronger when confidence was *low*; for facts, when confidence was higher [VA, S27] | Moderate, domain-dependent | Strangers need a strange sight; explorers need a specific question. Two hooks, not one |
| **Making a prediction raises curiosity** | Shown with numerical facts, with pupil data [VA, S28] | Moderate, one study | "Where will it stop?" |
| **Soft fascination restores attention** (Kaplan) | Review of 31 studies: 3 of 13 pooled measures improved, 10 did not clearly [VA, S29]. A later review was more positive [VA, S30] | **Mixed**, and about nature, not screens | Useful vocabulary; make no claim |
| **Awe** (Keltner) | A meta-analysis found awe inductions do have effects [VA, S31]. But a 2026 set of replications, including three direct ones at 2.5 times the original samples, did not reproduce earlier findings on agency detection, prosocial behaviour and well-being [VA, S32]. Four pre-registered studies found awe raised awareness of knowledge gaps, though positive emotion predicted science interest better than awe did [VA, S33] | **Contested** | Scale and depth are fine as aesthetics. Do not promise awe or build on its benefits |
| **Flow** | Meta-analysis of 28 studies: challenge-skill balance relates moderately to flow [R] | Moderate, correlational | Mostly about doing, so relevant to explorers rather than watchers |

### 3.1 A working hypothesis for "hypnotic" [I]

A chaotic system obeys a rule the eye can half learn. The next moment is guessable, the next minute is not. So the viewer is always slightly right and regularly wrong, without effort and without penalty. A loop fails because it becomes fully known; noise fails because nothing can be learned.

This predicts something we can test: **with speed, colour and brightness matched, the live system should hold people longer than (a) a 10-second loop of itself and (b) a version with its time order shuffled.** If it does not, the hypothesis is wrong and the appeal is colour and motion. Run this before building on it.

---

## 4. What holds people in public

### 4.1 Museums: the strongest evidence here

- Exploratorium exhibits designed for "active prolonged engagement" (APE) held visitors for a **mean of 132.3 s against 51.1 s** (medians 108.0 and 49.3), a significant difference. [V, S34]
- The same report is candid: long stays "occurred only in a few cases", and the times are strongly skewed. **Report medians and distributions, never only means.** [V]
- **Surprise is a poor opening for open exploration.** Developers worked on nearly a dozen counterintuitive exhibits and abandoned many; only one that opened with a surprise led to prolonged engagement. A surprise raises "why?", the label answers it, and the visitor leaves. Adding explanations to one exhibit's label significantly reduced scientific-thinking talk. [V, S35]
- **Three openings that did work:** beautiful phenomena, opportunities to create, and intriguing representations. [V, S35]
- Label wording: visitors *preferred* a question plus a suggestion, but in a 96-person observation it changed neither their actions nor their time. [V, abstract, S36]
- Five pitfalls of multi-control exhibits: controls of equal prominence, users interfering with one another, options that disrupt the phenomenon, a phenomenon that is hard to find, and secondary features that hide the main one. [R, S37]

**Tension to manage [I]:** these findings are about hands-on inquiry in a museum, not about watching a screen. They support "beauty first, then options" and warn against explaining too soon.

### 4.2 Screens in public

- Passers-by mostly ignore public displays, and glances are short, typically under 800 ms. [R, S38] The picture must read in one glance.
- People gather where someone is already interacting ("honeypot"), and often notice interactivity only after walking past. [R, S39]

### 4.3 Attract modes, the demoscene and slow TV

- Arcade attract modes cycled gameplay, title, high scores and "insert coin", and often did the teaching. [R; enthusiast sources]
- A demoscene seminar gives a "ten-second rule": the *centre of attention* should shift about every ten seconds. More often is "hectic", less often "boring", though an effect may run longer. [V, S40] Craft advice, not research.
- Slow TV succeeds, but its audience averages about 60, and 79% of viewers cited nature shots as important. [V, S41] **It is weak evidence that slow abstract pictures hold everyone.** Subject matter did much of the work.

---

## 5. Explorables and playful software

### 5.1 Patterns to use

| Pattern | From | Use here [I] |
|---|---|---|
| Hook that needs no prior knowledge | Nicky Case [V, S42] | The running picture |
| Place your bets: commit, then see | Case [V, S43] | Tap the magnet you think will win |
| Sandbox last, or a very simple sandbox first; a full one drowns beginners | Case [V, S43] | One control visible, the rest behind it |
| The reader can test the author's claims | Bret Victor [V, S44] | Every statement on screen can be checked by moving something |
| Pause everything from one place, stated at the start | Ciechanowski, *Mechanical Watch* [V, S45] | One global pause |
| Permission to forget the jargon; parts colour-coded instead | Ciechanowski [V, S45] | Names are optional and never required |
| "Every screen is going to be a work of art that you can hang on a wall" | Ken Wong, Monument Valley [V, S46] | The poster test in the rubric |
| Design for people who do not play | Wong [V, S46] | Test with people who say they dislike maths |
| "More of a toy" than a game; no objective | Stålberg, Townscaper [V via Wikipedia, S47] | No scores, streaks or badges |
| Wonder ahead of usefulness | Grant Sanderson [V, S48] | Do not open with "chaos is used in weather forecasting" |
| Draggable handles directly on the diagram | Red Blob Games [V, S49] | Drag the magnet, not a slider labelled X |

### 5.2 Failure modes to avoid

- **Hiding what matters behind a click.** The New York Times graphics desk's rules: if you make people click, "something spectacular has to happen"; assume nobody sees a tooltip. [V, S50] A Distill review says this became an over-applied rule of thumb, with little evidence either way. [V, S51] Fair conclusion: **the piece must work with zero interaction, and reward the first one generously.**
- **Information overload.** Case, a specialist in the form, could not get started with Neural Network Playground. [V, S43]
- **Unsustainable polish.** Distill's editors often spent 50 or more hours per article, burned out, and stopped. [V, S52] Set a finish line per module.
- **Bit rot.** Interactive work can break within a few years as the web changes. [V, S51] Few dependencies.

---

## 6. Sound

**Evidence**

- Annoyance and fatigue are recognised as the central problem of sonification. [R, S53]
- PhET, which builds science simulations, fades its sound in when interaction starts and out when it stops, stating that short rather than continuous sound "reduces listener fatigue". [V, S54; a design rationale, not a measured comparison]
- PhET mapped *smaller* resistance to *higher* pitch. At least one participant would have preferred a different mapping. [V, S54] Mapping direction needs testing.
- Browsers block sound until the user interacts. [V, S55]
- WCAG 1.4.2: sound that plays automatically for more than 3 seconds needs a stop or volume control. [V, S56]
- I found no controlled study of generative sound increasing absorption in abstract visuals. **"Sound adds to the hypnosis" is untested.** Compare dwell with and without.

**Proposal [I]**

1. Off until asked for, as in 1991. One clearly visible control.
2. Sound follows *events and state*, not every frame: a soft note when the orbit switches lobes, a magnet's own tone as the bob passes.
3. Pitches snapped to a scale. The *timing* stays exactly the system's, because the timing is where the chaos can be heard.
4. A quiet bed whose brightness follows one slow variable. No drums, no melody loop, no sharp attacks, limited high frequencies.
5. Silence is allowed. Density falls during long watching.
6. Period doubling should be *audible*: one beat, then two, then four, then no pattern. This is the one place where sound may teach better than the picture.
7. Offer the raw mapping as an explorer option, since the 1991 "intense buzzing" (p. 89) is authentic.

---

## 7. Accessibility

### 7.1 Flashing: a hard safety limit

- WCAG 2.3.1 (Level A): no more than **three flashes in any one second**, unless below threshold. A general flash is a pair of opposing changes of 10% or more of maximum relative luminance, where the darker state is below 0.80. Saturated red is tested separately. [V, S57]
- The area exemption is 25% of any 10-degree field: 341 x 256 CSS px, so **21,824 CSS px**. [V for the rule, computed here] A full-screen picture always exceeds it, so treat the three-flash limit as absolute.
- Turning a flash off is not an adequate remedy, because a seizure can occur first. [V, S57] A warning screen is not a substitute.
- **Patterns count too.** A 2022 Epilepsy Foundation review describes risk from about five or more clearly discernible *oscillating* stripes, or eight *drifting* ones, brighter than 50 cd/m² for over half a second. Visual triggers may affect up to 1 in 4,000 people. [V, S58] WCAG's flash test does not cover this. **Mandelbrot bands, ripples and automaton spirals are at risk.** [I]

**Specific hazards in this product [I]**

| Hazard | Control |
|---|---|
| Colour cycling. If the palette has *k* bright-dark peaks and cycles *c* times a second, each point flashes about *k x c* times a second | Enforce *k x c* of 3 or less in code. Aim for 1 or less |
| Cellular automata that alternate state each step | Limit steps per second, or blend between steps |
| Rapid randomise by holding a key | Rate-limit, and cross-fade |
| Hard cuts in attract mode | Cross-fade over 1 s or more |
| Fast zoom through high-contrast bands | Lower the contrast of bands as they become fine |

Test the *rendered frames* automatically, at full screen, for every preset and at the extremes of every control. Test random settings as well.

### 7.2 Motion

- WCAG 2.2.2 (Level A): anything that moves automatically for more than 5 seconds beside other content needs pause, stop or hide. [V, S59]
- WCAG 2.3.3 (AAA): non-essential motion triggered by interaction can be disabled. Reactions can include nausea and migraine. [V, S60]
- Under `prefers-reduced-motion`, open on a finished still with a visible "Set it going" button. Do not remove the motion: it is the content. Disable camera drift, zoom flights and parallax. [I]

### 7.3 Colour

- About 8% of men and 0.4% of women of European descent have red-green deficiency. [R, S61]
- Rainbow and red-green maps mislead everyone and exclude some. [VA, S62]
- Default palettes should be ordered by lightness. Basins need a second cue, such as edge lines, texture or a label on focus. The 1991 blue-attracts, red-repels scheme needs a shape cue too. [I]

### 7.4 Keyboard and screen reader

- PhET pairs keyboard control with two kinds of speech: descriptions of the current *state*, and short *responses* to changes. [V, S54]
- Its earlier work found that arrow keys clash with screen-reader cursor keys for free movement. [R] Use native sliders and buttons, which behave correctly.
- Proposed route [I]: a labelled region containing real HTML controls; a "Describe what is happening" button giving two sentences built from live state; polite announcements for *events* only ("The bob has settled on the green magnet"), at most one every few seconds; sound as a parallel route. A canvas with a fixed `alt` fails.

---

## 8. Design principles

Twelve, each with a test. Thresholds marked * are proposals to be revised after the first pilot, not findings.

1. **Alive on arrival.** Every module moves within 1 s* of appearing, with no input. *Test: automated frame difference.*
2. **Works with nobody touching it.** *Test: the module meets its dwell target when input is disabled.*
3. **Partly predictable, always.** *Test: the live version out-holds a 10 s loop and a time-shuffled version (section 3.1).*
4. **Beauty first, surprise second, explanation only on request.** *Test: no explanatory text appears before the first input.*
5. **One obvious thing to do.** *Test: 8 of 10* strangers touch the intended control first, unprompted.*
6. **First touch pays off at once.** *Test: visible change within 100 ms*; a stranger can say what they changed.*
7. **You cannot break it.** *Test: 10 minutes of random input never leaves a blank, frozen or unsafe picture for more than 2 s*, and one action returns to the start.*
8. **Two depths on one screen.** *Test: a stranger never needs the deeper layer; an explorer reaches exact values, equation and method in two actions or fewer.*
9. **A range, not an optimum.** *Test: presets span calm to busy, and no single preset takes over 60%* of choices.*
10. **Attention moves about every ten seconds, without cuts.** *Test: attract-mode timing log, no hard cuts.*
11. **Nothing flashes, and everything pauses.** *Test: automated frame analysis finds 3 or fewer flashes in any second; one key pauses all.*
12. **The picture is true.** Say when a view is approximate or sped up, as 1991 did with "lively" and "physical". *Test: every module names its method, and every on-screen claim traces to a check.*

---

## 9. The first 60 seconds: one screen, two people

[I] throughout. Example module: Magnets and Pendulum, whose question needs no vocabulary. The screen and state are the same for both. Nobody is asked "beginner or expert?".

**The screen:** the picture fills it. One line of text at the bottom. A quiet row: pause, sound, "Look closer". Controls fade after stillness and return on any movement or key press; keyboard focus always reveals them.

| Time | Complete stranger | Knowledgeable explorer |
|---|---|---|
| 0 to 3 s | A light swings among coloured magnets, leaving a glowing trail. No title card, no loading text | Sees a damped pendulum over several magnets, and recognises it |
| 3 to 10 s | It slows, hesitates between two, and is caught. The magnet lights up | Notices "Look closer" and the small readout |
| 10 to 20 s | A second swing starts from almost the same place and ends on a *different* magnet. Both trails remain visible. No comment is made | Recognises sensitive dependence, and wants the size of the offset |
| 20 to 30 s | One line: **"Where will it stop? Pick one."** Ignoring it is fine; it swings again anyway | Opens "Look closer": offset, friction, magnet strength, integrator, time step |
| 30 to 45 s | Picks a magnet, or drags the bob and lets go. Right or wrong, the reply is mild: **"Green. Try almost the same spot."** | Types an exact offset, halves it, and sees when the paths part |
| 45 to 60 s | The start point leaves a dot in the colour of the magnet that won. After several, a map has begun. **"Every dot remembers where it ended."** | Chooses "Fill the map". The basins paint coarse to fine; clicks a boundary to launch from it |
| Next | Keeps dropping, or just watches the map fill | Zooms the boundary, reverses time, copies the link |

**Why this order:** beauty, then a pattern, then its failure, then a question, then a personal mark on the picture. The word "chaos" is not needed in the first minute.

**The shared object is the basin map.** The stranger makes it as a by-product of play; the explorer reads it as the result. That is the double appeal in one image. In 1991 it took "several hours" (p. 50); now it can fill while you watch.

**Openings for the other five**

| Module | Stranger sees | Explorer finds |
|---|---|---|
| Mandelbrot | A slow drift along an edge; touch anywhere to go there | A linked Julia set, coordinates, iteration depth, precision limit stated |
| Strange Attractors | Two sparks travelling together, then parting | Lyapunov exponent, parameters, section views |
| Chaos Game | Dots falling like rain until a fern is there | Drag the maps; edit weights and matrices |
| Fractal Forgeries | A coastline growing rougher and smoother, like breathing | Dimension, spectrum, seed |
| Toy Universes | Static that organises itself into spirals | Rule editor, state counts, single step |

---

## 10. Attract mode

[I] A new feature. It runs the real simulation, never a video.

- **Starts** after 60 s* without input. Never while a control has focus, or a screen reader has just been used. It can be turned off. Under reduced motion it becomes a slow sequence of stills, advanced by the user.
- **Keeps the visitor's work.** Leaving returns to exactly what they had.
- **Scene length:** 45 to 75 s*, six scenes, so about 5 to 7 minutes. Attention shifts about every 10 s within a scene: a new trail, a slow camera move, a colour change, an event.
- **Shape of a scene:** arrive (coarse to fine), settle, *break the pattern*, linger, dissolve over 2 s.
- **Varies.** New seeds each round, drawn from a checked list so no scene is dull or unsafe.
- **Shows that it can be touched.** Once per scene a ghost hand performs one real action, such as dragging the bob, and the picture responds. This teaches, as arcade machines did.
- **One line of text per scene,** readable from three metres. Example: "Same start. Almost."
- **Any touch takes over the scene already playing.** No menu, no restart, and the touch itself does something.
- **Silent in public by default.**
- **Kiosk option:** return to attract after 90 s* idle, clear state, hide external links.

**Measure:** share of passers-by who stop for 5 s or more, median dwell, share who touch, and watchers per toucher. Watching without touching is a success, not a failed conversion.

---

## 11. Rubric for the review board

Score each item pass or fail, with evidence attached. **Any fail in section A blocks release.** Sections B to D: a module passes with at most two fails in total, and none in the items marked #.

**Panel for live tests:** at least 10 *strangers* (say they have no interest in maths, have not read the book) and 5 *explorers* (have read it, or can explain an attractor), tested separately. With 10 people, 8 of 10 is only a rough signal: the true rate could plausibly be anywhere from under a half to over 95%. Treat results as finding faults, not proving success.

### A. Safety and access (all must pass)

| # | Test | Pass |
|---|---|---|
| A1 | Flash analysis of rendered frames, full screen, all presets, control extremes and 100 random states | 3 or fewer general and red flashes in every one-second window |
| A2 | Stripe check on the same frames | No sustained high-contrast stripes over the section 7.1 limits, or contrast reduced where found |
| A3 | Pause | One key and one visible button stop all motion and sound |
| A4 | Reduced motion set | Opens still; no automatic camera movement |
| A5 | Keyboard only | Every function reached, focus always visible, no traps |
| A6 | Screen reader, user not told what the module is | States what is shown, changes one thing, and reports the result |
| A7 | Colour-deficiency simulation, three types, plus greyscale | Every category in the picture is still distinguishable |
| A8 | Sound | None before the user asks |

### B. The passer-by

| # | Test | Pass |
|---|---|---|
| B1 # | Load and do nothing for 60 s | Motion within 1 s; no dialogue, sign-up, tour or blank screen |
| B2 # | Stranger left with it, told only "wait here a moment", input disabled | Median watching time of 60 s or more* |
| B3 | Live version against 10 s loop, order counterbalanced | Live watched longer by more of the panel than not |
| B4 | One-second glance, then "what did you see?" | 8 of 10 describe a thing or a motion, not "a screen" or "a graph" |
| B5 | Freeze ten random frames | 7 of 10 would be accepted as a poster by 3 of 5 board members, judged separately |
| B6 | "Did you feel you were being taught?" | 8 of 10 say no |
| B7 | Stranger's first touch | Within 100 ms the picture changes, and 8 of 10 can say what they changed |

### C. The explorer

| # | Test | Pass |
|---|---|---|
| C1 # | Find the equation, parameters and numerical method | Two actions or fewer, 4 of 5 explorers |
| C2 # | Pose their own question and answer it with the tool in 10 minutes | 4 of 5 |
| C3 | Set an exact value, copy the link, open it elsewhere | Same parameters and starting state |
| C4 | Something not in the caption | 3 of 5 report noticing something they did not know |
| C5 # | Known result reproduced | Matches a published value within a stated tolerance, by an automated test |

### D. Both at once

| # | Test | Pass |
|---|---|---|
| D1 # | Same build, same opening state for both groups | No mode question; no group-specific address |
| D2 # | "Would you go back to it?" asked of both groups | Majority yes in *each* group, never averaged together |
| D3 | A stranger and an explorer use it together for 5 minutes | Both touch it, and neither is told to wait |
| D4 | 10 minutes of random input | Never dead for over 2 s; one action restores it |
| D5 | Text audit | Meets section 12 in full |

**On the word "hypnotic".** Ask an open question first ("what was that like?") and count unprompted words such as "couldn't look away", "relaxing" or "lost track of time". Offer no adjectives. Prompted agreement does not count.

---

## 12. Tone of voice for on-screen words

**Stance:** a friend standing beside you who knows a great deal and is still enjoying it. Close to Gleick's metaphors and Rucker's glee, without the instruction-manual middle.

**Rules, each checkable**

1. At most one line on the main picture, 12 words or fewer.
2. Say what is visible before naming it. The technical name is available, never required.
3. No equation, acronym or person's name on the first layer.
4. No praise ("Amazing!") and no scolding ("Wrong"). Report what happened.
5. No adjectives doing the picture's work: not *mesmerising, stunning, mind-blowing, hypnotic*.
6. Invite, do not instruct. "Try almost the same spot", not "Click and drag to".
7. Questions must be answerable by looking or touching.
8. Never imply the viewer ought to know. Ban *simply, just, obviously, of course, as you know*.
9. Physical comparisons from ordinary life: drains, rain, pastry, mist.
10. The deeper layer is exact. It gives units, method and limits, and says "approximate" where that is true.

| Instead of | Write |
|---|---|
| "Sensitive dependence on initial conditions" | "Same start. Almost." |
| "Adjust the damping coefficient" | "Less friction" (deeper layer: "Friction 0.20") |
| "Incorrect! Try again." | "Green this time." |
| "Explore the mesmerising beauty of fractals" | "It keeps going. Touch anywhere." |
| "Click Randomise to generate a new rule" | "Shuffle" |
| "Error: orbit diverged" | "It flew away. Bring it back?" |

---

## 13. Gaps and cautions

- No sales figures and no independent mainstream review found. Mainstream magazine archives remain unsearched.
- No study found of people watching *moving chaotic systems* as such. Section 3.1 is a hypothesis, with its test.
- Most preference research uses still, grey images in a laboratory.
- Many psychology entries were read as abstracts. Read the papers before quoting numbers publicly.
- Not found: Ciechanowski or Sanderson on their design process in detail. Their entries rest on one published piece and one news report.
- Attract-mode sources are enthusiast pages.
- Every threshold marked * is a starting proposal.

---

## Sources

- S1 Rucker, *Among the Hackers*: https://www.rudyrucker.com/pdf/rucker_among_the_hackers.pdf
- S2 Rucker, "Early Days of Creative Programming": https://www.rudyrucker.com/blog/2011/02/06/early-days-of-creative-programming/
- S3 Walker, *The Autodesk File*, "Why Cellular Automata?": https://fourmilab.ch/autofile/e5/chapter2_75.html
- S4 CelLab history: https://fourmilab.ch/cellab/classic/
- S5 Mondo 2000 no. 5, 1991: https://archive.org/details/Mondo.2000.Issue.05.1991 (bOING bOING no. 6: https://archive.org/details/bOING.bOING.Issue.06)
- S6 StreetTech notice: https://streettech.com/bcp/BCPtext/StreetTech/Chaos.html
- S7 Rucker blog and comments, 2011: https://www.rudyrucker.com/blog/?p=2920
- S8 Hacker News thread: https://news.ycombinator.com/item?id=42160647
- S9 Dewdney, August 1985: https://www.scientificamerican.com/article/mandelbrot-set/
- S10 Horgan, 1990: https://www.scientificamerican.com/article/mandelbrot-set-1990-horgan/
- S11 Fractint: https://en.wikipedia.org/wiki/Fractint
- S12 Mental Floss on screensavers: https://www.mentalfloss.com/article/74837/hypnotic-history-screensavers
- S13 Lyapunovia history: https://jesperjuul.net/lyapunovia/
- S14 Güçlütürk et al. 2016: https://doi.org/10.3389/fnhum.2016.00112
- S15 Spehar, Walker, Taylor 2016: https://doi.org/10.3389/fnhum.2016.00350
- S16 Street et al. 2016: https://doi.org/10.3389/fnhum.2016.00213
- S17 Bies et al. 2016: https://doi.org/10.3389/fnhum.2016.00210
- S18 Hagerhall et al. 2015, "EEG responses to exact and statistical fractal patterns" (no DOI in the index); 2008: https://doi.org/10.1068/p5918
- S19 Reber, Schwarz, Winkielman 2004: https://doi.org/10.1207/s15327957pspr0804_3
- S20 Graf and Landwehr 2015: https://doi.org/10.1177/1088868315574978
- S21 Montoya et al. 2017: https://doi.org/10.1037/bul0000085
- S22 Kidd, Piantadosi, Aslin 2012: https://doi.org/10.1371/journal.pone.0036399
- S23 Cheung et al. 2019: https://doi.org/10.1016/j.cub.2019.09.067
- S24 Schmidhuber 2008: https://arxiv.org/abs/0812.4360
- S25 Ten et al. 2021: https://doi.org/10.1038/s41467-021-26196-w
- S26 Poli et al. 2022: https://doi.org/10.1016/j.cognition.2022.105119
- S27 Sakaki et al. 2024: https://doi.org/10.1111/cogs.13474
- S28 Brod and Breitwieser 2019: https://doi.org/10.1038/s41539-019-0056-y
- S29 Ohly et al. 2016: https://doi.org/10.1080/10937404.2016.1196155
- S30 Stevenson et al. 2018: https://doi.org/10.1080/10937404.2018.1505571
- S31 Pérez et al. 2023: https://doi.org/10.1080/02699931.2022.2140126
- S32 Graziosi et al. 2026: https://doi.org/10.1371/journal.pone.0356728
- S33 McPhetres 2019 (preprint): https://doi.org/10.31234/osf.io/fmj7y
- S34 APE summative evaluation, phase 1, 2004: https://www.exploratorium.edu/sites/default/files/pdfs/APE_Summative_Phase_1.pdf
- S35 Gutwill 2008: https://www.exploratorium.edu/sites/default/files/pdfs/how-counter-undermine.pdf
- S36 Gutwill 2006: https://www.exploratorium.edu/sites/default/files/pdfs/Gutwill_Labels.pdf
- S37 Allen and Gutwill 2004: https://doi.org/10.1111/j.2151-6952.2004.tb00117.x
- S38 Dalton, Collins, Marshall 2015: https://doi.org/10.1145/2702123.2702150
- S39 Müller et al. 2012: https://www.medien.ifi.lmu.de/pubdb/publications/pub/mueller2012chi/mueller2012chi.pdf
- S40 "Art of demo making", Pilgrimage seminar: https://ftp.icm.edu.pl/packages/demos/resources/seminars/code/pilgr05_-_art_of_demo_making.pdf
- S41 Science Norway on slow TV: https://www.sciencenorway.no/culture-forskningno-norway/slow-tv-boosts-national-identity-and-traditional-values/1447199
- S42 Case 2014: https://blog.ncase.me/explorable-explanations/
- S43 Case 2018: https://blog.ncase.me/explorable-explanations-4-more-design-patterns/
- S44 Victor: http://worrydream.com/ExplorableExplanations/
- S45 Ciechanowski, *Mechanical Watch* (opening sections read): https://ciechanow.ski/mechanical-watch/
- S46 Monument Valley interview: https://gamedeveloper.com/design/designing-the-surprise-mobile-game-hit-i-monument-valley-i-
- S47 Townscaper: https://en.wikipedia.org/wiki/Townscaper
- S48 Sanderson, Stanford Daily, 2020: https://stanforddaily.com/2020/01/24/3BLUE1BROWN-CREATOR-GRANT-SANDERSON-15-TALKS-ENGAGING-WITH-MATH-USING-STORIES-AND-VISUALS/
- S49 Red Blob Games: https://www.redblobgames.com/making-of/line-drawing/
- S50 Tse 2016 slides: https://github.com/archietse/malofiej-2016
- S51 Distill, "Communicating with Interactive Articles": https://distill.pub/2020/communicating-with-interactive-articles/
- S52 Distill hiatus: https://distill.pub/2021/distill-hiatus/
- S53 Sonification fatigue: https://arxiv.org/pdf/1409.5282 and https://arxiv.org/pdf/2407.09673
- S54 Tomlinson, Walker, Moore (PhET): https://par.nsf.gov/servlets/purl/10216337
- S55 Chrome autoplay policy: https://developer.chrome.com/blog/autoplay
- S56 WCAG 1.4.2: https://www.w3.org/WAI/WCAG22/Understanding/audio-control.html
- S57 WCAG 2.3.1: https://www.w3.org/WAI/WCAG22/Understanding/three-flashes-or-below-threshold.html
- S58 Fisher et al. 2022: https://repository.essex.ac.uk/34275/
- S59 WCAG 2.2.2: https://www.w3.org/WAI/WCAG22/Understanding/pause-stop-hide.html
- S60 WCAG 2.3.3: https://www.w3.org/WAI/WCAG22/Understanding/animation-from-interactions.html
- S61 Birch 2012: https://pubmed.ncbi.nlm.nih.gov/22472762/
- S62 Crameri et al. 2020: https://doi.org/10.1038/s41467-020-19160-7
