# Design review, round 1: the Art Director

30 December 2026. Labels: **[M]** measured or seen by me today, **[J]** my judgement, **[E]** estimate, untested.

## (a) Verdict

**Criterion 4: FAIL.** Section 4 is a list of agreeable words. "Luminous matter in one dark space" is the cliche it says it avoids. The fix is to replace that sentence, not to polish it.

**Replace it with this: nothing glows. Everything is one bed of coloured mineral grains, lit by one low lamp, and it casts shadows.** The six worlds are six things the same grains do.

I built a rough still of the pendulum world this way to see if the idea survives contact. It does: 2560 x 1440, median GPU time per frame 4.7 to 10.6 ms depending on view, worst frame 13.4 ms, on this M4 [M]. It is a still, redrawn 20 times. It proves the material and the order of cost, not the motion.

### What I looked at [M]

Headless Chrome screenshots, first screens only. I did not play each work through.

| Work | What is on screen | Median OKLab L | Pixels below L 0.20 |
|---|---|---|---|
| Wild Dynamics (CNRS) | White glowing trails on black | 0.08 | 92% |
| wrong-nebula attractors | Red glowing points on near-black, crosshair corners, a strip of thumbnails | 0.13 | 79% |
| Draradech de Jong | Additive neon veils on black, a panel of number boxes | 0.00 | 77% |
| Pandora | Rainbow specks on near-black, inside a blog page | page included, not comparable | |
| deep-mandelbrot | Orange, white and blue bands: the stock Mandelbrot look | 0.29 | 34% |
| Mandel Zoom Abyss | Ochre and cream, smooth, 60 fps shown at 10^38. The best-looking of the set | 0.72 | 0% |
| Reusser, pendulum | Flat pink, green and blue map with axes on white | not measured | |
| Reusser, attractors | Outlined tubes on white | not measured | |
| Lenia; Distill neural CA | Instrument panel; emoji lizard on white | not measured | |
| Fractbox | Main view stayed blank for 18 s in my headless run. No verdict | | |
| **My pendulum stills** | Lit pigment | 0.61 to 0.64 | 1 to 7% |

Two camps: glow on black, or flat colour on white. None of the pages I saw had **a lit surface with a cast shadow**. Fractbox's thumbnails show shaded solids, so shading alone is not new. I have not searched the wider field for "sand" or "pigment" chaos works; sand mandalas, sand-drawing tables and falling-sand toys certainly exist. Claim "unlike what we looked at", not "never done".

## (b) Findings, worst first

**1. BLOCKER. The core look is the category cliche.** Section 4: "luminous matter in one dark space". Section 3 repeats it: "a light swings over a dark, faintly glowing ground", "a million sparks". Three of the works above are already that picture. *Fix:* strike "luminous", "sparks", "glowing" and "dark space". Adopt the material rule in (c). Test it: median L between 0.40 and 0.70, and under 10% of pixels below L 0.20, on every poster frame.

**2. BLOCKER. Two artists would make different things.** There is no camera, lens, light direction, material, colour value, grain size or speed anywhere in section 4. "Depth and material" names no material. "Each world has its own colour temperature" gives no numbers. *Fix:* (c) supplies them. Copy the tables into section 4.

**3. MAJOR. The unifier is plumbing.** A shared HDR pipeline is invisible to a viewer. Six subjects in one tone mapper are still six demos. *Fix:* unify what can be seen: same grain, same lamp, same pigments, same bed.

**4. MAJOR. The front door has no image.** Stirred to grey and rewound is a good event, but "a picture made of a million grains" does not say *what picture*, and grey is a dull thing to end on. *Fix:* the shot in (c). The picture being stirred is the 1991 title screen's Mandelbrot sphere, laid in pigment.

**5. MAJOR. Doors will turn into cross-fades.** Seven exact mathematical transitions, no staging for any. Exact mathematics staged as a dissolve looks like a dissolve. *Fix:* one rule: **grains are never created or destroyed in a door; they travel.** Any door that cannot obey it is a plain cut to an empty bed. Ship doors 1, 4 and 6 first. Drop 7 until its parameters exist.

**6. MAJOR. Stripes are a safety problem, and pale pigment makes it worse.** At a 200 cd/m2 display white, lit chalk is about 127 cd/m2 [computed from Y 0.636], well over the 50 cd/m2 in research/06 section 7.1. Pendulum filaments, Mandelbrot bands and spiral arms are all stripes, and a drifting camera makes them drifting stripes. *Fix:* limits in (c). They must be run on rendered frames; I have not run them.

**7. MODERATE. Interface and type are unspecified, and "small, quiet" is unreadable on a pale bed.** *Fix:* type and control specification in (c).

**8. MODERATE. HDR is doing too much work in the pitch.** 05 says HDR is untested here and Safari sources conflict. A look that needs highlights above white dies on an ordinary laptop. *Fix:* SDR sRGB is the master. HDR may only lift the glint on the bob and wet pigment, never carry information.

## (c) Visual direction

### The one idea: THE BED

A shallow bed of dry mineral pigment, seen close, under one low lamp. Rules, all checkable:

1. **Nothing emits light.** No bloom on grains, no additive blending as a final look. Density becomes *coverage and height*, not brightness.
2. **One lamp**, low (13 to 17 degrees), always from the upper left of frame. A weak cool fill. Shadows are always visible.
3. **One grain.** Same size and irregular shape everywhere, about 2 to 3 px across at 1440p in the wide shot, averaging away with distance. No round soft sprites.
4. **Height always means something**, and "look closer" says what.
5. **The nudge is always one visible grain moving by one grain's width.** Same gesture, same close-up, in all six worlds. This is the work's signature.
6. **Arrival is laying down.** The 1991 dots at spacing 8, 4, 2, 1 become grains landing on the bare bed. My still with 25% of grains landed is better looking than the finished one. **Linger there.**

It must not become a beach, a desert or a Zen garden. No dunes to a horizon, no rake, no sunset. It is a table of pigment in a room.

### Pigments (all inside sRGB, checked [M])

| Name | OKLCH | sRGB | Relative luminance |
|---|---|---|---|
| Bare bed | 0.60 0.012 70 | #857f79 | 0.216 |
| Chalk | 0.86 0.035 85 | #dcd0b8 | 0.636 |
| Madder | 0.52 0.125 35 | #a44a34 | 0.130 |
| Indigo | 0.36 0.065 262 | #2a3d5f | 0.046 |
| Ochre | 0.70 0.115 75 | #c89344 | 0.337 |
| Verdigris | 0.62 0.065 185 | #56938b | 0.248 |
| Lampblack (glass and ink only) | 0.22 0.012 70 | #1e1a15 | 0.011 |

Seven, for the whole work. A world uses three plus the bed. My first try used brighter yellow, red and blue and looked like a toy shop; keep chroma at or below 0.125. Lamp, linear RGB: (1.00, 0.86, 0.66). Fill: (0.55, 0.68, 0.92) at about 7% of the lamp.

### Shots

**Front door: Unstir.** Camera straight down, 85 mm equivalent, 2 degrees of tilt. A 1991-style Mandelbrot laid in chalk, madder and indigo fills the frame. An unseen finger drags one slow furrow; the picture marbles, then goes to an even warm grey over 12 s. Hold 2 s. It runs back and every grain lands. *Then* one grain is nudged, in close-up, and the same rewind never comes home. Scale cue: single grains tumbling at the furrow's lip. Poster: half marbled, half intact, the furrow's shadow dividing them.

**Magnets and Pendulum.** Full specification below. Poster: the steel bob stopped between two pigment hills, the whole map mirrored in its lower half, colour only a quarter laid.

**Strange Attractors.** The one world in the air. 50 mm, eye level, slow 2 degrees a second orbit. Madder and ochre dust hangs in the lamp beam against the pale far wall; it *blocks and scatters* light, so thick parts go dark, not white. **Its shadow falls on the bed and is a second, flat view of the same attractor.** Turning the object changes the shadow. Nudge: two grains, chalk and indigo, leave together and part. Poster: small dense butterfly above, enormous soft shadow below. Shadowing via a coarse 3D density grid is untimed [E].

**The Mandelbrot Sets.** 65 mm, 40 degrees down, slow fall. The exterior is pigment carved in relief from the distance estimate. **The set itself is a pool of black glass**, dead level, reflecting the lamp once and the carved rim. Palette: chalk to ochre to indigo, one pass, no cycling. As you fall, each grain breaks into finer grains (two sizes cross-dissolved per doubling), so scale is felt and never runs out. The Julia set is the finger's shadow, laid beside it. Poster: a hairline of chalk ridge between two black pools.

**The Chaos Game.** 50 mm, 30 degrees down. Verdigris, chalk and lampblack. Grains fall from the top of frame, bounce once and stay; the fern *piles up*, taller where visited more, and throws a shadow longer than itself. Dragging a map tips the pile and it re-lays. Poster: the shadow of the fern reaching the edge of frame while its tip is still only thirty separate grains. **Drop the fire** in "the fern bends into fire": flame renders are the most familiar image in this field. Keep the non-linear maps and render them as wind-blown pigment.

**Fractal Forgeries.** 135 mm, 12 degrees down, shallow focus. The bed simply *is* the country. Ochre, madder and chalk; the sea is black glass at a true level. Breathing between smooth and jagged takes 8 s. Rain darkens pigment (albedo x 0.55, sharper glint) and cuts channels. Scale trick: a single full-size grain sits on the summit. Poster: that grain. No atmosphere, no clouds, no planet in the first wave; clouds are the least certain budget in 05.

**Toy Universes.** 85 mm, 55 degrees down. State is height: rings are ripples that travel through the bed. Indigo troughs, madder flanks, chalk crests. Cut one with a finger and a real groove closes. Lenia creatures are smooth mounds that push the pigment aside as they swim. Poster: one creature, its bow wave, its long shadow.

### Look test: Magnets and Pendulum

**Model used in my still.** x'' = -0.5x - 0.2x' + sum over three magnets of (m - x)/(|m - x|^2 + 0.0625)^1.5; magnets on a unit circle at 90, 210 and 330 degrees; dropped from rest. Map 2048 x 2048 over plus or minus 3.2, RK4, h = 0.04, 700 steps, in 32 bands. I did not check it against a reference or test convergence. **Do not use its map as science.**

**Bed height.** h = max(-0.13 log2(max(S, 0.35)/3), -0.5), where S is the distance the bob travels before the run ends. Places that decide quickly stand high; places that dither are low, so uncertain country becomes finely ridged. That relief is the second cue for anyone who cannot separate the colours. Smooth h with a Gaussian, weight exp(-r^2/9) in texels. The magnets then appear as three peaks by themselves. Soften the peaks: mine are too sharp, and like volcanoes.

**Trail.** A furrow: h += -0.045 exp(-d^2/0.0011) + 0.022 exp(-(d - 0.066)^2/0.0006), d = distance to the path. It is a drawing convention; the furrow does not act on the bob, and "look closer" says so. The last eight drops stay as furrows, then slump over 20 s.

**Bob.** Polished steel ball, radius 0.17, reflecting the bed with one traced bounce. Thin dark thread to a pivot out of frame. The only mirror in this world.

**Camera.** Units as above, y up, bed at y = 0. Position (0, 2.5, -2.7), target (0, 0, 0.15), vertical field 59 degrees (focal factor 1.75 in half-heights). Drift: 1.5 degrees either way over 40 s. **Crop so the bed overfills the frame.** My still shows the bed's edge and an empty wall, and both are wrong. Extend the map or tighten the lens to about 45 degrees.

**Lamp.** Elevation 17, azimuth 125 degrees. A second angle, elevation 13 from behind, looked cinematic but buried the indigo basin in black. Rule: no lit-side detail lost over more than 7% of frame. Lift the fill by about half against my still.

**Grain.** Jittered cell pattern, cell 0.0055 units, fixed to the bed so it never swims. Per grain: albedo plus or minus 14%, normal tilt plus or minus 0.25, 7% of grains can glint. Fade grain detail out as it nears one pixel.

**Render.** Height march of 40 steps plus 6 refinements; 20 shadow steps with widening penumbra; ball shadow analytic; ACES-style curve; dither. No bloom. Still needed: temporal anti-aliasing, contact shadow under the ball, and live map tiles at 8 ms or less, which will compete with this pass. Run the bed at 0.75 scale if the sum exceeds 14 ms.

**Motion.** 0 s: ball already swinging, bed bare. Each drop lays the winner's pigment around its start point. From 20 s the map lays itself at spacing 8, 4, 2, 1 over 40 s, pausing at a quarter. Second drop: camera eases to within 0.4 units of the start, shows the ball set down **one grain** to the side, and eases back.

**Pass or fail:** (1) shown for one second beside three of the works above, 8 of 10 people say "sand", "powder" or a thing, not "a graph"; (2) greyscale still separates three basins in lit areas; (3) lightness test in finding 1; (4) under 14 ms with the map filling; (5) grains hold still under camera drift; (6) it still reads at 1366 x 768 and 40% brightness in a lit room.

### Type and controls

- One serif for sentences, one mono for exact values, nothing else. Suggested open faces: Source Serif 4 and IBM Plex Mono. 22 px at 1080p, 30 px at 1440p, never under 18. Sentence case.
- Colour: lampblack ink on a lit bed. Reserve a quiet lower-left area in every composition, and measure contrast at 4.5:1 per frame; if it fails, the lamp falls off there. No boxes or gradients behind text.
- Controls: three marks at lower right, *pause*, *sound*, *look closer*. 44 px targets. Gone after 4 s of stillness, back on any input or focus.
- "Look closer" slides the bed aside by a third and sets paper beside it: OKLCH 0.93 0.015 85, lampblack text. No glass panels.
- Stamps are small trays of pigment at lower left, up to six, only while controls are visible.

### Doors

1 Mandelbrot to Chaos Game: the glass pool shatters to dust and the two maps re-lay it as the Julia set. 4 Toy Universes to Chaos Game: one crest walks down the bed leaving Sierpinski's triangle as height; the camera tips to 30 degrees and grains start to fall. 6 Pendulum to Forgeries: the ball leaves, the lamp drops to 12 degrees, colours drain, and the magnet landscape is a country. Each 4 to 6 s, camera never cuts, any touch lands you at the far side.

### 1991 mode

Show it honest, not nostalgic. Exact 640 x 480 with square pixels, integer scaling, hard dots, the original blue panel, original palettes. **No scan lines, no curved-glass filter, no fake monitor.** Put it on the bed as a flat printed card under the same lamp, then let it fill the frame. The unfilled basin map (32 s capture) is the best image in the 1991 set and the direct ancestor of the arrival.

### Photosensitivity limits for this look

- Laying pigment changes a point once; it does not flash. No region may reverse lightness more than once a second.
- Automaton steps blend over at least 400 ms. The lamp never flickers, and turns at 5 degrees a second at most.
- Where more than five light-dark pairs run side by side, mix pigments towards their mean until contrast is under 1.5:1, and flatten relief there. This also cures shimmer.
- Reduced motion: a quarter-laid still with a hard shadow. It loses little.

### On an ordinary laptop

This is the strongest argument for the bed. Glow on black needs a dark room and a good panel. Mid-tone pigment survives glare, 200 nits and banding, because grain is natural dither. No Display P3 needed. Slower machines: fewer shadow steps, half-resolution bed, same picture.

### Drop

Bloom as a look; "sparks"; fire; clouds, atmosphere and planet in wave one; colour temperature per world (pigments do that job); door 7; HDR as a selling point; any thumbnail strip on first view.

## (d) What must not be lost

- **Arrival by constellation.** Best idea in section 4, and it came from 1991. Give it time.
- The ground being the map of every possible drop.
- Unstir as the opening: it is an event, not a menu.
- One nudge, three answers. The bed makes it one visible gesture.
- No title card, one line of text, trail of stamps, look test before engine.
- The 1991 nerve: flat orange against blue, unashamed. Mineral does not mean beige.

## Evidence and limits

Stills, scripts and captures are in the session scratch folder and will not survive a clean-up: `/private/tmp/claude-501/s/596039168403/scratchpad/ad/` (`look_v2fill.png` is the one to look at, then `look_v2.png`; `look.html` is the shader). Timings are GPU timestamps, 20 frames each, with no check on what else was using the GPU. Not tested: motion, touch, a real SDR laptop, colour-vision simulation, flash or stripe analysis, and the other five worlds, which are proposals on paper. If the attractor and Lenia cannot be made to belong to the bed, the idea fails as a unifier; look-test the attractor's shadow second.
