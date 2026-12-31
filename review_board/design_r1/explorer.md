# Design review, round 1: THE EXPLORER

Reviewed: `design/DESIGN.md` draft 1 (119 lines, md5 ed934449), `research/01` to `04`, `06` sections 3, 5, 7 and 8 to 12, `05` section 3.2, `bench/fields.html`, and four captures of the 1991 Magnets program. I did not read the other reviewers' files.

Labels: **[M]** I computed it for this review. **[D]** read in the design or research. **[J]** my judgement. "Missing" means the design does not mention it; the author may still intend it.

**How the [M] numbers were made.** A small C program with the bench's pendulum: pull 0.5, friction 0.2, softening 0.2, three magnets at radius 1, view 4 units high at 16:9, bob released at rest, RK4 step 0.01 in 64-bit unless stated. A bob counts as caught when its energy is too low to cross to another magnet. One layout only. The scripts are in the session scratchpad and are not in the repository.

---

## (a) Verdicts

**Criterion 2 (a real question per world, answered with the tool and not the book): FAIL.**
Section 3 gives each world a spectacle and one play gesture. It gives almost no instruments. Of the 30 questions I would ask (below), the design as written answers 3, partly answers 12, and gives no control for 15. "Look closer" is described as something to read (equation, values, method, limits), not something to set. The pendulum comes nearest, with the map and the precision dial. This can be fixed without another panel on screen.

**Criterion 1 (what a stranger sees, does and feels in 60 seconds, in every world): FAIL as written, close in two worlds.**

| World | Do I believe the first minute? |
|---|---|
| Magnets and Pendulum | Nearly. `06` section 9 has a timed script, but the design contradicts it (findings 1 and 2) |
| Toy Universes | Yes for seeing. The original already did this unaided. "Draw, cut, change the rule" is three gestures, not one |
| Mandelbrot | Yes for seeing. Doing is unclear: "touch to go there" and "Julia under your finger" both claim the same touch |
| Attractors | Yes for the first 20 s. "Turn it, stir it, change the system" is three gestures on one drag |
| Chaos Game | The fern arriving, yes. "Drag the shapes that make the shape": nothing says the shapes are visible or look draggable |
| Forgeries | Weakest. A breathing landscape plus three sliders. No event, no surprise, no reason for a second minute |

To pass: a six-beat, 60-second script per world, in the form of `06` section 9, naming the one first gesture.

---

## (b) Findings, worst first

### 1. BLOCKER. The headline nudge mostly does nothing, and nobody has said what a nudge is
The table promises "Grows, then ends: a different magnet". **[M]**, 20,000 random starts, each nudged in a random direction:

| Nudge (pixels on a 1440-line screen) | Ends on a different magnet |
|---|---|
| 40 | 42% |
| 10 | 23% |
| 3 | 10% |
| 1 | 4.6% |
| 0.1 | 0.7% |

A stranger who tries "almost the same spot" sees the *same* magnet about nine times in ten. Of the 3-pixel pairs that end alike, only 24% visibly part on the way. The demo can choose its starts; the visitor cannot. Secret rigging would break section 7.

The word also covers four different acts: moving a *state* (bob, spark, cell), moving a *parameter* (Mandelbrot c), swapping a *seed* (Forgeries), and throwing a point any distance (fern). Changing a seed is a different draw, not a small change that grew. An explorer will notice that at once.

As specified, nudge has no size, direction, repeat or measurement. It is a gimmick.

**Fix.**
- Define nudge as a small change of *state* with size, direction, repeat and a measured result. Call parameter changes "change the rule" and seeds "another one".
- Add **Find the edge**: search outward from the last start, use the smallest nudge that changes the outcome, and print it ("0.0140 to the left: blue"). It pays off every time and it is honest. The size it finds is itself the discovery.
- Forgeries: nudge one *height* and let rain run. Whether the rivers move is a real question. Until tested, claim no answer.

### 2. MAJOR. The ground gives away the answer to the only question the stranger is asked
Section 3 has the full map glowing under the bob and "filling as you watch". A full map takes 166 ms [D]. If it is visible, "Where will it stop?" can be read off the floor. `06` section 9 has the opposite order: the player's dots begin the map.

**Fix.** Compute the map at once, but *expose* it like a photograph. Each bob that settles develops a patch around its own start point. About eight drops develop most of it. `M` shows or hides the whole map at any time, so the explorer waits for nothing. Details in (d).

### 3. MAJOR. "Look closer" is a caption, not a bench
No world has a stated set of adjustable quantities, except roughness, seed and sea level in Forgeries. In 1991 the working numbers sat on screen beside the picture, and could be changed there (Magnets has six, always visible, in `menu_f2.png`). "Exact values" does not say whether I can type one.

**Fix.** Write the control list into the design (minimum sets below). Rules: every printed number is a field you can edit; no more than six per world; handles sit on the object where one exists; nothing opens over the picture.

### 4. MAJOR. Nothing can be compared or measured
The original had Forgeries' four-box wall, four stamps in three modules, and Toy Universes' habit of carrying one rule's pattern into the next. The design has stamps and nothing side by side. Comparison is how a question gets answered.

**Fix.** One mechanism for all worlds: **Hold**. It freezes the current state as A. You go on with B. A wipe line drags across the picture, or `\` swaps them. Both run from the same clock. Add one measuring strip per world: separation, escape count and period, live-cell count, spectrum slope, points per map.

### 5. MAJOR. The visitor's work can be destroyed in three ways
(a) Demo mode starts after 60 s without input. An explorer watching a slow run or reading will lose the scene. `06` section 10 says "Leaving returns to exactly what they had"; the design dropped that line. (b) "One key returns you to the start", with no undo mentioned anywhere. The Chaos Game had 100 levels in 1991. (c) "Any touch takes over the running scene" does not say whose scene then exists.

**Fix.** One history per world. *Everything* is undoable, including reset, demo and doors. Demo never starts while paused, while a field has focus, while Look closer is open, or while a run the user started is unfinished. Leaving demo by `Esc` restores the user's state; leaving by touch adopts the demo scene and leaves the user's own as the newest stamp.

### 6. MAJOR. Whole instruments from 1991 have vanished without a decision
Not mentioned anywhere: the logistic pulse and cobweb; Hénon's map; Yorke's map and its Klein and projective worlds; cubic Mandelbrot and its slices; the Rudy set; typed IFS coefficients; map weights; planet, cloud and contour views; most cellular-automaton rules; repelling magnets; the club; sound as a measuring aid. The logistic *map* appears only behind doors 2 and 3, so the most famous picture in Gleick's book has no home. 1991 mode does not answer this: it is defined as a look, and nothing says its controls work.

**Fix.** Put the table in (c) into the design and decide each line. I insist on: logistic family, Hénon, IFS weights and numbers, repelling magnets, four CA rules, single step. The cubic family can be a declared second wave. State that 1991 mode is playable with its original parameters.

### 7. MAJOR. Doors are a delight and a poor map
**[M, counted from the list]** Door 3 leads back inside Attractors, so six doors join the worlds. Toy Universes has exactly one. Pendulum to Toy Universes takes three transformations. The design describes no other route. It does not say whether a door works in both directions, what it carries, or how to come back.

**Fix.** Keep doors as discoveries and add plain navigation: `1` to `6`, as in 1991, and a six-dot strip that fades with the other controls. A door carries state (a chosen real c arrives as r), runs in both directions where the mathematics allows, skips on a second press, and is undone by Back. A door appears only when you are at the right place, for example on the real axis.

### 8. MAJOR. The precision claim does not transfer, and links and zoom have limits nobody has stated
- "Ten times better cuts wrong guesses only about fourfold" comes from another layout (softening 0.3, magnets at 1.5). With the benched layout it is not one number **[M, 300,000 pairs each]**: 41.1% at 0.1, 12.2% at 0.01, 2.07% at 0.001, 0.29% at 0.0001. Successive factors are **3.4, 5.9 and 7.0**. The dial should *measure and plot* this, never quote it.
- Zoom is limited by the time step before 32-bit precision. In a window 0.001 wide on a boundary, halving the step changes 1.4% of pixels; at 0.0001, 10%; at 0.00001, 33%. Same-step 32-bit against 64-bit is wrong at 0.1%, 1.0% and 3.5% **[M, 8,000 points each]**. A deep zoom shows the arithmetic, not the pendulum.
- Section 7 says two computers will differ. Section 5 says a link sends "exactly what they found". Both cannot hold for a GPU path.

**Fix.** The bob and any quoted result run in 64-bit on the CPU, with the same step and method as the map. The link carries version, method and step. Stop pendulum zoom at a width of 0.0001 and say why. Links for GPU swarms promise the same setup, not the same path.

---

### The first ten minutes: my questions

"Yes", "part" or "no" is for the design as written.

| World | Question | Now | Control needed |
|---|---|---|---|
| **Pendulum** | How small a change flips the result from *here*? | no | Find the edge; nudge size |
| | Does ten times better aim buy a fixed amount of extra time? | part (dial) | Nudge size and "parted at" reading |
| | Do all three colours meet at every edge, however close I look? | no | Zoom the map |
| | What does friction do to the map? | no | Friction field; Hold |
| | What if one magnet repels, or I add a fourth? | no | Drag, add and flip magnets |
| **Attractors** | Two starts 1e-6 apart: how long together? And 1e-7? | part (clock) | Offset field, separation strip |
| | What happens as rho falls to 24, then 14? | part ("change the system") | Three parameter fields |
| | Is the learner's wrong future still the right butterfly? | part | Overlay of the two densities |
| | Where does period 3 start, and what is inside its window? | no | Logistic view with zoom |
| | Is the spacing ratio the same for a sine map? | no | Second map; measuring cursor |
| **Mandelbrot** | What is the period of this bulb? | no | Period reading at the pointer |
| | What are c and the Julia set exactly here? | part | Editable c; pin the Julia set |
| | Is this small copy the same shape as the whole? | no | Hold and wipe |
| | How deep am I, and is it still true? | yes (digit count) | Add iteration limit |
| | Where does the orbit of this point go? | no | Orbit overlay |
| **Chaos Game** | Which map made this part of the fern? | no | Colour by map |
| | If I change only the weights, does the shape change? | no | Weight handles |
| | What if I remove one map? | no | Mute a map |
| | Does the starting point matter? | yes (throw it) | None |
| | What are the numbers? | part | Editable matrix |
| **Forgeries** | Same seed, different roughness: same country? | yes | None |
| | Is the dimension I set the dimension I get? | no | Measured spectrum slope |
| | Does rain change that number? | part | Same strip, before and after |
| | How long is this coast with a shorter ruler? | no | Ruler tool |
| | Move one hill: do the rivers move? | part ("one grain") | Height nudge |
| **Toy Universes** | Flip one cell: does it spread, heal or die? | part | Pause, single step, difference view |
| | Which rule numbers make spirals? | part | Rule fields |
| | Four unrelated rules, the same scrolls? | part | Rule change that keeps the cells; Hold |
| | How small a piece still regrows? | part | Cut tool with size |
| | Is anything conserved, or does it cycle? | no | Count strip |

Totals: yes 3, part 12, no 15.

### Minimum control set per world [J]

Shared by all: pause, step, speed, undo, Hold, stamp, link, sound, Look closer, 1991.

| World | On the picture | Fields in Look closer (six at most) |
|---|---|---|
| Pendulum | Bob, magnets, nudge ring | Friction, pull, strength, nudge size, start x and y |
| Attractors | Orbit the view, place a spark | System, its three parameters, offset, flock size |
| Mandelbrot | Pan and zoom, c marker | Re c, Im c, width, iterations, fill |
| Chaos Game | Map triangles, weight handles | Selected map's a to f as *one* editable line, weight, colouring |
| Forgeries | Orbit the view, push a height | Dimension, seed, sea level, power, rain, view type |
| Toy Universes | Draw, cut | Rule, its numbers as *one* line, brush size, wrap |

### The four layers on one screen
Workable, if "layers" stops meaning four things shown together.
- *Watch* and *play* are the same picture. No visible control is needed.
- *Revelation* is something that happens in the picture, plus one button at most.
- *Look closer* is a strip, not a panel: one row at the foot, about 72 px, over a dimmed edge of the picture. It opens and closes with one key and pauses nothing.

It fails if revelation, look closer, 1991, sound, doors, stamps, hold and nudge each get a permanent button. That is eight. My limit is **three quiet controls at rest**: pause, sound, Look closer. The rest appear when the strip is open or when they are relevant.

### Where the passer-by and I collide

| Collision | Resolution |
|---|---|
| He wants suspense; I want the map | The map develops from drops; `M` shows it all |
| He must not see numbers; I need them always | The strip stays open once I open it, and across worlds. A shared link records it |
| His careless drag; my exact start | The same drag. Afterwards the start is an editable number |
| His flick; my release from rest | Release is always at rest. Throwing is a separate, explicit act |
| Demo takes over; I am thinking | The conditions in finding 5 |
| Controls fade; I am aiming | They never fade while the strip is open or a control has focus |
| One line of words; I want the reason | Tapping the line opens Look closer at that quantity |
| He wants a payoff every time; I want no rigging | Find the edge: always pays, always prints its size |

---

## (c) What 1991 had, and what became of it

"Kept" requires the design to say so. **Must** and **Should** are my recommendation.

**Shared and start menu**

| 1991 | Verdict | Note |
|---|---|---|
| Coarse-to-fine arrival (8, 4, 2, 1) | Kept, improved | Signature of every arrival |
| Stamps | Kept, extended to all worlds | Must restore *settings*, not only a picture |
| Act on a half-drawn picture | Kept by implication | State it |
| Stop, single step, resume, slower, faster | **Missing**: only pause | **Must** |
| Direct choice of module, keys 1 to 6 | **Missing** | **Must** |
| Save and load parameters | Improved: the link | Add named local saves and a small text file |
| Save picture | **Missing** | Should: PNG with the link in its metadata |
| Built-in presets and files | Unclear outside 1991 mode | **Must**: a short row per world |
| Palettes, random, editor, cycling | 1991 mode only | Cycling Should be offered in Mandelbrot; editor rightly dropped |
| Sound that follows the number | Improved in taste, at risk in use | Keep one plain mode where period 2 is audibly two notes |
| Help on every item | Improved: Look closer | |
| Colour locking, EGA modes, GIF viewer | Rightly dropped | |
| Splash and wait screen | Rightly dropped | |

**Mandelbrot**

| 1991 | Verdict | Note |
|---|---|---|
| Zoom in, out, box | Improved | Continuous; zoom *out* and Back must be as easy |
| Click a point, get its Julia set | Improved | Live under the finger; add pin |
| Typed centre, width, iterations, c | Unclear | **Must** |
| Cubic Mandelbrot, cubic Julia, six slices, 4-D tracking | **Missing** | Declare second wave, or drop it openly |
| Rudy set | **Missing** | 1991 mode only is acceptable |
| Bullseye and feather interiors | **Missing** | Should: they show where orbits go |
| Colour band width | **Missing** | Should: one slider |
| 21 built-in views, 51 files | 1991 mode | Use a few as starting places |
| Tone on change of arithmetic | Improved: digit count | |

**Magnets**

| 1991 | Verdict | Note |
|---|---|---|
| Basins of attraction | Greatly improved | Hours became 166 ms |
| Watching the bob build the map | At risk | Finding 2 |
| Drag bob; drag magnets while running | Bob kept, magnets **missing** | **Must** |
| Add, delete, set charge, repel | **Missing** | **Must** |
| Charge, pull, friction live in flight | **Missing** | **Must** |
| Force law, radius | **Missing** | Law Should; radius drop |
| Club | **Missing** | Replace with throw |
| Reverse, un-drawing the path | **Missing** (Unstir covers the idea) | Should |
| Colour by time taken | **Missing** | **Must**: one toggle, a second discovery |
| Five trail types | Improved by light | Keep length only |
| 7 layouts, 8 files | 1991 mode | Offer Layouts 1, 2 and 3 in the main world. "Hunt the butterfly" is Layout 3 |
| Lively or physical, frequency, capture size | Rightly dropped from the main world | Labelled in 1991 mode |

**Strange Attractors**

| 1991 | Verdict | Note |
|---|---|---|
| Lorenz flock | Improved | A million sparks |
| Choose 1 to 80 points, click to add one | **Missing** | **Must**: two sparks answer more than a million |
| Airplanes and fly view | **Missing** | Should: ride one spark |
| Views along x, y, z | Improved by turning | Keep three snap views |
| Hénon area-preserving map, horseshoe | **Missing** | **Must**: at least one |
| Yorke map; torus, Klein, projective | **Missing** | Second wave |
| Logistic map, endless sweep | Only behind doors 2 and 3 | **Must** have a home here |
| Pulse and cobweb | **Missing** | **Must**: pointer on r shows both |
| Movable hump | Rightly dropped | `01` shows it is the same map relabelled. Use a sine instead |
| Accuracy setting | **Missing** | Should: the step is a real question |
| Stamp replays clicks in time | **Missing** | Keep in the link |

**Chaos Game**

| 1991 | Verdict | Note |
|---|---|---|
| Drag triangle corners | Kept | "Drag the shapes" |
| Matrices, triangles, angles as numbers | **Missing** | **Must**: one line |
| Weights by click, zero, editor | **Missing** | **Must** |
| Add map, random maps | **Missing** | Should |
| 100-level undo | **Missing** | **Must**, in all worlds |
| Flocks: dots, frame, logo | Partly | Keep the frame: it shows the folding |
| Nine colourings | **Missing** | Keep by map and by history |
| Trace off (live swarm) | **Missing** | Should |
| Zoom, pan | **Missing** | **Must**: self-similarity is untestable without it |
| 21 presets and files | 1991 mode | Offer six in the main world |

**Fractal Forgeries**

| 1991 | Verdict | Note |
|---|---|---|
| Dimension and seed | Improved | Live on one landscape |
| Height | Partly | Became sea level |
| Power, mesh, terms | **Missing** | Power Should; mesh and terms drop |
| Planet, clouds, mountain, map from one field | **Missing** | **Must**: four views of one field |
| Four boxes side by side | **Missing** | Replaced by Hold, if adopted |
| Azimuth, tilt, hour, season | Partly (light) | Turn and time of day |
| Animation between two settings | **Missing** | Should: a scrub between A and B |
| Export FLI and DXF, clock dials | Rightly dropped | |

**Toy Universes**

| 1991 | Verdict | Note |
|---|---|---|
| Hodge, NLUKY, Eat, Tube | "Change the rule", unnamed | **Must** name all four |
| Rule change keeps the running cells | **Missing** | **Must** |
| Rule numbers live | **Missing** | **Must** |
| Shapes to add or replace | Improved: draw and cut | Keep the diamond: symmetric growth |
| Randomise | Unclear | **Must** |
| Zoom, wrap on or off | **Missing** | Zoom Must; wrap Should |
| Single step | **Missing** | **Must** here above all |
| Life and Brian's Brain | **Missing** | Should, as presets |

---

## (d) Interaction specification: Magnets and Pendulum

One screen and one state for both users. Numbers marked * are to be tuned.

### 1. The model
- Bench model: `a = -k x - g v + sum q_i d_i / (|d_i|^2 + h^2)^1.5`, with k 0.5, g 0.2, h 0.2, three magnets with q = +1 at radius 1. View height 4.
- RK4, step 0.02, identical in the bob (64-bit, CPU) and the map (32-bit, GPU). With separate steps the bob can disagree with its own floor.
- One model time unit plays in one second. Median time to capture is then 6.6 s, 90% within 10 s, longest of 20,000 was 15.7 s **[M]**.
- **Caught** when the bob is inside radius r_c of a magnet with energy below the lowest potential on that circle. Friction only removes energy, so it cannot leave. r_c is 0.35* of the distance to the nearest neighbour.
- Other endings: "settled on no magnet" (neutral grey) and "still moving at 60 s" (hatched). Never force one of these into a colour.

### 2. The screen
- **Picture:** full window. Magnets carry colour *and* a shape cue (ring, bar, triangle). Repellers are hollow with outward ticks.
- **Foot, left:** one line of words. **Foot, right:** pause, sound, Look closer. Targets at least 44 px. They fade after 4 s* of stillness.
- **Left edge:** up to six stamps, shown only once there are two or more.
- **Look closer** opens a 72 px strip at the foot; the picture is not resized or paused.

### 3. Opening, untouched

| Time | What happens | Words |
|---|---|---|
| 0 s | Constellation arrival. Bob already falling within 1 s. Ground dark, with faint relief | none |
| about 7 s | Caught. Magnet lights. The start point keeps a dot, and a patch of map develops round it (radius 0.35*) | none |
| about 9 s | A second bob starts visibly close to the first. Its start was picked by Find the edge, and Look closer says so. The first trail stays, dimmed | "Same start. Almost." |
| about 17 s | It ends elsewhere. Second dot, second patch | none |
| about 20 s | A ghost ring pulses once on the bob | "Where will it stop?" |
| then | New drops every 9 to 12 s. After about eight, most of the ground is developed. It then fades over 20 s and a new layout begins | one line per scene |

### 4. Gestures

| Act | Mouse or trackpad | Touch | Keyboard |
|---|---|---|---|
| Drop | Press anywhere on the ground, drag, release. **Always released at rest** | Same, one finger; bob drawn 60 px above the finger | Focus "Bob", arrows move 0.01, Shift 0.1, Alt 0.0001; Enter drops |
| Guess | Tap a magnet while a bob is moving | Same | Tab to magnet, Enter |
| Move magnet | Drag it | Drag it | Focus it, arrows |
| Magnet options | Click it when no bob is moving: strength, repel, remove | Long press, 400 ms | Focus it, `F2` |
| Add magnet | Double-click empty ground, strip open only | "Add" in the strip | `A` |
| Almost the same | `N`, or the button that appears at the start ring after a drop | Button | `N` |
| Find the edge | `E`, or button beside it | Button | `E` |
| Throw | Shift-drag: an arrow shows direction and speed | "Throw" toggle in the strip | Speed and angle fields |
| Zoom map | Pinch or wheel at the pointer | Two fingers | `+` and `-` at the focused start |
| Pan | Two-finger scroll, or Space-drag | Two fingers | Arrows with the ground focused |

Rules:
- A press within 24 px* of a magnet takes the magnet; anywhere else takes the bob.
- Tapping a magnet while a bob is moving is a guess and never opens options.
- Response is within 100 ms. A new drop never deletes one in flight. At most eight bobs move at once; beyond that the oldest finishes instantly.
- After a guess, the words report only: "Green. You said blue."
- Space alone pauses on release, if no drag took place.

### 5. The nudge
After a drop, its start keeps a small ring with two buttons: **Almost the same** and **Find the edge**.

- **Size.** Default 0.01, about 3.6 px on a 1440-line screen. `[` and `]` divide and multiply by ten. Range 1e-12 to 0.1.
- **Direction.** Default right. Drag inside the *loupe*, a 120 px circle at the start point. It always draws the nudge 40 px long and prints the true scale beneath, so a move of one billionth can still be aimed.
- **Repeat.** `N` again drops another at the same size, turned 45 degrees. After eight, the ring is complete.
- **Ring of 64.** Strip only. Sixty-four starts at once, uniformly inside the circle: "64 drops within 0.01: 41 green, 23 blue."
- **Find the edge.** Search the 64-bit model outward from the start in 24 directions, doubling the radius from 1e-6, then bisect to three figures. Run it in a worker. A result from 24 directions is an upper bound, so print "at most 0.0140, to the left". If nothing is found within 0.5: "No edge within 0.5 of here."
- **Measure.** The strip plots separation against time on a log scale, one line per pair. It prints "parted at 7.3" (separation 0.5) and both endings. Same endings are reported as plainly as different ones: "Green again."

This supports a real discovery. Among pairs that end differently, the median parting time is 7.0, 8.5 and 10.0 for nudges of 0.01, 0.001 and 0.0001 **[M, 400 pairs each]**. Ten times better aim buys about 1.5 more seconds, each time. The bob is caught after a few more, so the gain runs out. Let users find it. Do not caption it.

### 6. The map
- Computed in full at load, in bands under 8 ms (166 ms is about 21 bands). Exposure is only a mask over it.
- `M`: developed by drops, all, or none. The choice is remembered.
- **Colour by:** winner (default) or time taken. Brightness carries time in both.
- **Merge two colours** (strip): paints two magnets alike. If the boundary stays the same, all three share it.
- **While a magnet or field moves:** redraw at quarter resolution each way (one sixteenth of the pixels, about 10 ms by scaling, so two bands), then refine on release.
- **Safety.** Changing friction from 0.20 to 0.21 recolours 21% of the map **[M]**. A dragged slider could make the ground flicker. Blend maps over at least 350 ms*, cap luminance change per pixel, and put slider drags in the flash test.
- **Old dots** belong to old rules. When a rule changes, dots turn hollow and stay. Undo refills them.
- **Thrown bobs** do not belong on a map of drops from rest. They leave an arrow, not a dot. "Map for this throw" recomputes with that starting velocity everywhere.
- **Zoom** stops at a width of 0.0001. Below 0.001 the strip says: "At this scale the step size matters. Halve it and compare." A half-step button does so.

### 7. The strip (Look closer)
From left to right, all values editable; Enter commits, arrows step, Shift times ten, Alt divided by ten:

`start x, y` | `nudge size` | `friction` | `pull` | `strength` | precision curve | `Hold` | `1991` | `Link`

- The *strength* field acts on the selected magnet, or all if none is selected.
- **Precision curve.** Press once to measure: random starts in the current view, nudged at five sizes, share that ended differently, on log axes with sample counts and error bars. No slope is printed until each point has at least 100 flips.
- **More** turns the strip into a readable sheet, still over the picture: equation, method, step, limits, the live self-test, sources. That is two actions from the opening screen.

### 8. Hold, stamps, undo, saving, links
- **Hold** (`H`): the current rules, map and drops become A, and editing continues as B. A wipe line divides the view. Each drop runs in both at once. `\` swaps, `H` ends. The strip marks fields that differ.
- **Stamp:** made automatically when a rule changes after at least one drop, and by `S`. It holds the full state. Touching one restores it, and the state you left becomes a stamp.
- **Undo** (Cmd/Ctrl+Z, Shift to redo; a button in the strip): 100 steps or more. One drag is one step. Covers drops, magnets, fields, zoom, reset, adopted demo scenes and doors.
- **Reset** (`0`): back to the opening. Undoable.
- **Link:** in the URL fragment, updated after each committed change without adding browser history. Holds format version, method, step, rules, magnets, up to 64 starts at full 64-bit precision, nudge size, view, map mode, strip open or closed, held state. A link opens running, replays its last drop, and leaves the visitor's own work as a stamp. An unknown version says so and opens the nearest thing it can.
- **Same result everywhere:** basic arithmetic and square root only on the 64-bit path, with no sine or power function. Test one stored link on three browsers.

### 9. Time
Space pauses everything. `.` advances one step (0.02) when paused, Shift+`.` ten. `,` steps back through the recording. Speed: 1/8, 1/4, 1/2, 1, 2, 4. **Rewind** (`R`) replays the stored path backwards and un-draws the trail as in 1991. The strip calls it a recording. With friction 0 there is no capture and no map: the ground goes dark, and the words are "Nothing stops it now."

### 10. Keyboard and screen reader
Tab order: bob, magnets, start ring buttons, foot controls, strip. All are real HTML controls laid over the canvas. Focus reveals faded controls. Arrow keys act only on a focused control. Letter keys are off in text fields and can be turned off altogether. `?` lists keys. Announcements are for events only: "Second drop, 0.01 to the right, settled on blue. The first settled on green."

### 11. Phone
Same gestures. The strip becomes one scrolling row. Hold swaps instead of wiping. Map at half resolution. Pinch zoom is captured only on the picture.

### 12. Acceptance tests
1. Eight of ten strangers drop the bob unprompted within 30 s.
2. For 1,000 random starts at full view, bob and map agree for at least 99.5%. Any disagreement lies within one pixel of an edge.
3. Find the edge returns a nudge that does flip, 1,000 times out of 1,000.
4. Undo after reset, demo, door and stamp restores an identical state.
5. A link round trip gives bit-identical starts and the same endings.
6. Dragging every field across its range passes the flash test.
7. Four of five explorers answer a question of their own in ten minutes.
8. Every function works by keyboard alone.

---

## (e) What must not be lost

1. **The stranger's play makes the explorer's map.** The best idea in the document. Protect it from finding 2.
2. **Grows, fades, heals.** A real way to see six subjects as one, once "nudge" is defined strictly.
3. **Doors made of true mathematics.** I know of no equivalent, though I have not searched.
4. **Constellation arrival**, and acting on a picture before it is finished.
5. **Stamps.** Wandering is safe only when you can see the way back.
6. **Exact Unstir, then one bit.** The most honest demonstration here.
7. **1991 mode with its faults labelled.**
8. **No mode question, no tour, no praise.** Do not let my list of controls bring back a panel. If a control has no question behind it in the table above, leave it out.
