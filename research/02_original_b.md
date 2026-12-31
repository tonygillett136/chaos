# The original program, part B: menu, Chaos Game, Fractal Forgeries, Toy Universes

A specification of three of the six modules of *James Gleick's CHAOS: The Software* 1.1 (Autodesk, DOS, 1991) and of its start menu, written so that each can be rebuilt from the maths. Presets are in `presets_b.json` beside this file.

**How claims are marked**
- **[V]** verified: read in the source, with file:line, or measured from a shipped file.
- **[S]** simulated: I rebuilt it and compared or watched the result (section 0).
- **[M]** manual: stated in the manual or on-line help, not confirmed in code.
- **[I]** inferred.

Unmarked statements in a section headed [V] are verified. Source directories: `Start_Menu`, `Barnsley_Fractals` (GAME), `Fractal_Landscapes` (FORGE), `Cellular_Automata` (TOY). "Manual p." is the printed page number.

## 0. What was checked against the shipped program

1. **FORGE, strong check.** `FORGE480.DAT` holds the four pictures the program shows on opening (planet, clouds, mountain, contour). I rebuilt the spectral synthesis from the source with the start-up settings (seed 25712, dimension 2.6, power exponent 0.822119, mesh 64, 16 terms) and compared it with the stored contour picture. About 96% of pixels fall in the same contour band. This confirms the random generator, draw order, amplitude law, cutoff, power step, interpolation, and the symmetry bug in 3.2. Repairing that bug, or using other term counts or exponents, fits worse. One thing is unexplained: the stored picture is shifted by exactly one mesh row from what the source gives. [S]
2. **TOY.** The Rule 30 generator and Tube's shorter hiding cycle (4.7) were found as machine code in `TOYX.EXE`. [V] I ran all four rules from the original's seeded random screen on 240x172 cells. Hodge, Tube, NLUKY and Eat all give the scrolls or mazes the manual describes. There was no frame to compare cell by cell. `HODGE.GIF` is a real screenshot of Hodge 31/5, useful as a visual target. [S]
3. **GAME.** The coefficients and weights of all 21 built-in presets were found as binary doubles inside `GAMEX.EXE`. The random-generator bug in 2.3 is in the shipped machine code (`GAMEX.EXE` offset 0x15c75). [V] I did not run a rebuilt Chaos Game.
4. I did not run the DOS programs. Nothing here states a measured speed.

## 1. Start menu [V]

**Launcher.** `CHAOS.BAT` loads the graphics driver, then loops: run `menu`, start the chosen module, come back. Leaving a module with Alt-X returns to the menu without the splash delay; Alt-Q quits to DOS. A module that cannot get memory returns to the menu with an error box.

**Splash** (`AILOGO.C`). An outlined Autodesk logo in cyan with the title, "Please wait while program loads" and a copyright line. Behind it the menu picture (`EGALOGO.MMG`, a 17-byte palette then a 640x350 image) loads into the hidden page in three strips. The splash holds until a key or 2 seconds, then the page flips. Keys 1 to 6 or Esc during loading act at once.

**Menu** (`MENU.C`). 640x350, 16 colours. Six round pictures, 95 pixels wide, follow an arc down the right side, with seven buttons on the left:

| Item | Centre x (add 182) | Centre y |
|---|---|---|
| 1 The Mandelbrot Sets | 98 | 37 |
| 2 Magnets and Pendulum | 170 | 82 |
| 3 Strange Attractors | 236 | 131 |
| 4 The Chaos Game | 293 | 186 |
| 5 Fractal Forgeries | 338 | 245 |
| 6 Toy Universes | 375 | 308 |
| Alt-X to EXIT | button only | |

Pointing at a picture or its button highlights both, with a 2-pixel white ring on the picture. Keys: 1 to 6, arrows, Enter, Esc, Alt-X, Alt-W for the information box.

**No attract mode, idle animation or sound.** The main loop only waits for input. A noisier intro is compiled out.

## 2. The Chaos Game (GAME)

### 2.1 The mathematics [V]

A preset is 2 to 20 affine maps with weights:

    x' = a x + b y + e
    y' = c x + d y + f

A *flock* of points is held in memory. On every step each point is replaced by its image under one map chosen at random by weight, and the new position is plotted (`GAME_2.C:931-1022`). Points are never re-seeded.

**Integer mode (normal).** Coordinates and coefficients are 16-bit fixed point with 10 fractional bits (`BLOAT` = 1024), so the range is ±32 and coefficients are truncated to 1/1024. Products are shifted right by 10, which rounds down (`GAMEA24.ASM`).

**Real mode.** Double precision takes over when a pixel is narrower than 1/1024 in either axis, or a window edge is beyond ±15.999 (`GAME_2.C:142-172`). The change is announced by a 200 Hz beep of 0.5 s; the return is 700 Hz. A modern version needs neither mode, but deep zooms in the original changed texture at this point.

### 2.2 Screen and window [V]

VGA 640x480, or EGA 640x350. The image fills x 80 to 639 and y 0 to 478, close to 7:6 (`MAIN.C:435-452`); stamps sit in the strip to its left. For a window (lox, loy) to (hix, hiy) in VGA:

    px = 80 + (x - lox) * 559 / (hix - lox)
    py = (hiy - y) * 478 / (hiy - loy)

**Quirk** (`GAME_2.C:968-972`): in integer mode a point outside the window does not update the pixel position, so the previous point's pixel is coloured again. When zoomed in, this brightens or recolours visible pixels at random. Real mode clips properly.

### 2.3 Random choice [V]

    index = rnd & 1023;  use the first map j with index < hicut[j]
    hicut[j] = trunc(hicut[j-1] + 1024 * weight[j]);  last hicut = 1024

So weights have a resolution of 1/1024, and the last map absorbs rounding. The Fern's first map gets 10/1024.

The generator is a 16-bit Rule 30 ring XORed with a counter, starting from 17. The intended step is `s' = ror(s) ^ (s | rol(s)) ^ count++`. **Bug:** the code rotates register DX without loading `s` into it (`GAMEA24.ASM:64-77`, present in the shipped EXE), so one term is whatever DX held. The exact original sequence cannot be reproduced without emulation. Use any good generator.

### 2.4 Flocks and trace [V]

| Flock | Points | Behaviour |
|---|---|---|
| 0 Dots (default) | 16, on a 4x4 grid over the window | The first 21 steps are not drawn, so only the attractor appears |
| 1 Rectangle | the image border, one per pixel | Every step is drawn, so the frame is seen folding into the shape |
| 2 Logo | 50x50 Autodesk logo (25x25 in Tweak) | As Rectangle; starts top centre |

Trace on (default): marks stay. Trace off: each point's old mark is erased before it moves, leaving a live swarm. The help suggests trace on for Dots and Logo, off for Rectangle.

### 2.5 Colouring [V]

Default style 5. `m` is the map number from 0. Each point carries a memory `old` (one byte). `C(v)` is `v mod 10` into the unlocked colours {2,3,5,6,9,10,11,12,13,14}, or `v mod 15 + 1` when the palette is extended (Alt-E). `R(v)` is `v & 15`, with 0 becoming 15.

| # | Style | Colour | Memory |
|---|---|---|---|
| 0 | Mono | 15 | none |
| 1 | One Map | C(m) | none |
| 2 | Pile up | existing pixel + 1, skipping menu colours | screen |
| 3 | Two Map | C(2(old+m)) | m |
| 4 | Average | R(2(old+m)); not really an average | colour |
| 5 | Sum | n = m mod 4 + 1; R(old+n) | colour |
| 6 | Overlay | C(a^b^m), a and b = the last two maps | shifts in m |
| 7 | Three Sum | C(a+b+m) | shifts in m |
| 8 | Product | C((a+1)(b+1)(m+1)) | shifts in the *colour*, probably a slip |

One Map shows which map made each part. Sum mixes the history, giving the banded, shimmering look of the default. Changing style or flock clears and restarts.

### 2.6 How the picture builds [V, effect I]

Sixteen dots scatter colour over a black window. The whole shape is present, faintly, within moments, then fills in evenly by weight and never finishes: pixels keep being repainted, so with Sum the colours go on shimmering. With colour cycling on, the palette advances at least once every step of the flock. This endless repainting of a fixed shape is the likely source of the "hypnotic" memory.

### 2.7 Controls and what is live [V]

Any edit clears the screen and restarts the flock at once.

- **N / F3** next preset, other case for previous. An asterisk marks an edited preset. **Z** random maps.
- **W** triangle mode: three corners of the current map's image of the window. Clicking moves the nearest corner to the pointer (`TWEAKS.C:1170-1256`). **C** next map, **A** add map (scale 0.3, centred), **U** undo (100 levels), **V** undo all.
- **Weight cursor**: left click raises the nearest map by up to 12.5%, right click lowers it, **K** sets it to 0, **E** opens a weight editor.
- **M** map icons: each map's image of the frame with a face drawn in, so flips and rotations show. Icon brightness follows weight.
- **J** colouring, **F** flock, **T** trace, **R** restart, **L** new palette at each redraw.
- **Ins/Del** zoom by 2, **Alt-Z** zoom box, **Alt-O** pan, **Alt-C** reset. Width limits 0.1 to 1024.
- **Alt-T** stamp: a 76-pixel thumbnail made by running 400 steps of 16 dots. Four are kept; **Alt-1..4** restores all settings.
- **F4 Tweak**: numbers beside a live image. Step 1, 0.1, 0.01 or 0.001 (times 10 for angles).

Tweak's three views of a map (`TWEAKS.C:295-411`):
- *Matrices*: a to f directly.
- *Triangles*: images of the window's lower-left, lower-right and upper-left corners.
- *Angles*: `a = Xs cos Xr`, `c = Xs sin Xr`, `b = -Ys sin Yr`, `d = Ys cos Yr`.

**Random maps** (`MAIN.C:1427`): signed scales r, s in [-1,1], pushed away from zero; angle θ in [0,π]; corner angle φ in [π/4, 3π/4]; `a = r cosθ`, `c = r sinθ`, `b = s(cosθ cosφ - sinθ)`, `d = s(sinθ cosφ + cosθ)`; offsets within 0.3 of a window of the centre; random weights. Map count and window are kept. Nothing checks that the result contracts.

### 2.8 Presets and `.IFS` files [V]

Built-in order: Nautilus (first shown), Fern, Sierpinski, Cloud, Dragon, Manyleg, Peitgen tree, Zigzag, Spirals, Nooks, Koch, Chaos (19 maps spelling the word), Surf, Pincher, Diamond, Brooch, Box, Twigs, Wood, Needle, Mud. Nautilus has 6 maps but only 3 with weight.

File: a title line, `Created:`, optional `Version x`, then

    Map n: a b c d e f weight
    Window: (lox loy) (hix hiy)
    Index Window: (lox loy) (hix hiy)

Maps count from 1 if there is a Version line, otherwise from 0. `Index Window` is the un-zoomed frame. The last `Window` wins. Weights are normalised; if they total below 0.001 all are made equal.

Files that need care:
- `ROCK.IFS` has 32 maps and the program refuses it (limit 20).
- `AXES.IFS` has a weight of -2.6, so its weights are all made equal.
- `MARC.IFS`: the size check compares lox with *loy* instead of hix (`FILES.C`, LoadParams), so its valid window is ignored and the previous one stays.
- `AIRBURST.IFS` contains a stray line and a second window, which is the one used.
- Several (for example `POLLOCK`, `PARABOLA`, `GIBSON`, and the built-in Zigzag) include maps that stretch in some direction. They rely on the average contraction; do not reject them.

## 3. Fractal Forgeries (FORGE)

One height field, four ways to look at it. By John Walker, after Peitgen and Saupe. There are **no craters**: the name survives only in an unused constant (`FORGDEFS.H:28`).

### 3.1 Parameters [V]

| Parameter | Range | Start-up value |
|---|---|---|
| Fractal Dimension D | 2 to 3 | 2.6 |
| Height H | 0 to 2 | 1.0 |
| Power Factor P | 0 to 2 | 0.6 |
| Mesh n | 8, 16, 32, 64 | 64 |
| Terms T | 2, 4, 8, 16, 32, 64 | 16 |
| Seed | 0 to 32767 | 25712 |
| Hour | -24 to 24 | 3 (manual says 2) |
| Season | -360 to 360 degrees | 19 |
| Azimuth / Elevation | ±180 / 0 to 90 degrees | 30 / 60 |
| Screen limit | 2 to 100% | 75% |

**The exponent is E = e^P - 1** (`MAIN.C:956`), from 0 to 6.39, and it is 1 at P = 0.693. The manual (p. 174) gives e^(P-1), which is wrong for this version.

### 3.2 The height field [V, S] (`SYNTH.C`)

Random numbers are Borland's: `s = s * 0x015A4E35 + 1` (32-bit), output `(s >> 16) & 0x7fff`, seeded with Seed. A "Gaussian" is the sum of four, scaled: `g = sum * 2√12 / (4 * 32767) - √12`. It never exceeds ±3.46.

With h = 3 - D, fill an n x n complex spectrum F, all zero to start:

    first pass:  for i = 0..n/2, for j = 0..n/2      (i0 = -i mod n, j0 = -j mod n)
        phase = 2π rand/32767;  g = gauss()           (always drawn, in this order)
        if i <= T/2 and j <= T/2:                     (see note)
            r = g * (i² + j²)^(-(h+1)/2)              (0 at i = j = 0)
            F[i0][j0] = r cos(phase) - i r sin(phase)
            Im F[i][j] = r sin(phase)                 <- Re F[i][j] is never set
    second pass: for i = 1..n/2-1, for j = 1..n/2-1   (same draws, same test)
            F[i][-j] = r e^(+i phase);  F[-i][j] = its conjugate
    zero the imaginary parts at (0,n/2), (n/2,0), (n/2,n/2)

Then take the 2-D transform with kernel e^(-iθ), unnormalised, and keep the real part.

- Note on the test: the code keeps an index when it is at most T/2 or at least n - T/2. T = n keeps everything.
- **Spectrum:** amplitude falls as f^-(h+1), so power falls as f^-(2h+2) = f^-(8-2D). D = 2 gives f^-4 (smooth), D = 3 gives f^-2 (rough).
- **The bug** (`SYNTH.C:265-267`): the real part of the first-pass term is written to the wrong slot and overwritten. For waves along the axes and in one diagonal direction the cosine part is therefore half strength, while waves in the other diagonal are correct. On average the first group keeps 5/8 of its power, so terrain has a slight diagonal grain. Repair it for correctness, or keep it to match original seeds.

**Power, then scale** (`SYNTH.C:330-421`):

    v = v^E where v > 0;  negative values are untouched
    z = (v - (max+min)/2) / ((max-min)/2)             so z runs from -1 to 1

"Sea level" z = 0 is therefore the middle of the range, not the mean. The manual instead says negatives are cleared and the rest divided by the maximum before the power step. The code does not do that.

The field is periodic, so opposite edges match, and changing any slider with the seed fixed *morphs* one landscape instead of making a new one. That second property is worth building the interface around.

### 3.3 Clouds [V] (`CLOUDS.C:414-598`)

Threshold t = 1 - H. Below it, solid blue (0,0,63). Above it, 62 steps of (k, k, 63) up to white. Grid values are quantised first, then interpolated bilinearly, which leaves faint creases along mesh lines. H = 2 is all cloud; H = 0 is nearly clear sky.

### 3.4 Mountains [V] (`MOUNTS.C`)

- The mesh is a unit square; heights are max(z, 0) * H. At H = 1 the peak is as tall as the square is wide, before fitting.
- View: rotate by azimuth about vertical, tilt by 90 - elevation, orthographic. The result is stretched separately in x and y to fill the width and the "screen limit" share of the height. There is no perspective.
- Each mesh square becomes two triangles sharing one colour, with a Z-buffer.
- **Land colour** = 72 + 8 * floor(20 * mean height) + round(7 * |nz|), limited to 72 to 231. That is 20 altitude bands (dark green, green, tan, brown, grey, white) of 8 shades. nz is the normal's component towards the viewer, so the light sits at the camera; there are no cast shadows.
- **Water**: if all four corners are at or below 0, colour = 240 + 15 * mean depth, cyan at the shore to deep blue.
- The two front edges are drawn as cut earth walls in browns, like a slab of model terrain.
- Clouds behind mountains is optional and uses *the same height field* as the sky.
- The 256-entry palette is in `presets_b.json`.

### 3.5 Planet [V] (`PLANET.C:122-574`)

**Colour.** Heights become 1 to 255. Sea level = 128(2 - H), at least 2. With s = position from sea level to top, 0 to 1:

| Zone | RGB (0 to 255) |
|---|---|
| Deep sea to half depth | (0, 0, 64) rising to about (0, 0, 160) |
| Half depth to shore | red and green rise 0 to 255, blue to 255: pale shallows, meant as cloud |
| Land s < 1/8 | white falling to (63, 127, 0) |
| 1/8 to 1/2 | (510s, 128, 0): green to yellow |
| 1/2 to 1 | (255, 128, 0) to (129, 78, 0): orange to brown |

**Ice.** With y from 0 to 1 down the disc and L the height: white when `15(|y - 0.5| - 0.4) + (L - sea)/sea > 0.134`. High ground freezes first, so the ice edge follows the terrain. At H = 1 it starts at about |y - 0.5| = 0.34 on the highest peaks and is complete by about 0.48.

**Globe.** The map is *not* wrapped on a sphere. A flat picture is cut to a disc and lit as a ball. With dx, dy from -1 to 1 (left and up positive):

    sun = (sin h cos s,  sin h sin s,  cos h cos s)          h = hour * 15°, s = season
    light = sun.x dx + sun.y dy + sun.z √(1-dy²) √(1-dx²)    below 0: black, no ambient

**Air.** Colour is mixed towards (127, 127, 255) by `(√(1.03² - ρ²) - √(1 - ρ²)) / √(1.03² - 1)`, with ρ the distance from the disc centre, then multiplied by the light. This thin blue rim does much of the work.

**Stars.** Each background pixel more than 10 from the limb has a 0.3% chance of a star, in one of six levels from black to white (always white in 16 colours). The pattern is fixed by the seed.

**Rotation** happens only in animations: longitude = start + arccos(x)/π of the map width, one full turn, east or west.

256-colour output uses a 6x6x6 colour cube at gamma 1.75 with a 16x16 ordered dither (`DITHER.C`).

### 3.6 Contour [V, S] (`PURE.C`)

Heights scaled to 0 to 14 (16 colours) or 0 to 254 (a red-to-blue rainbow, hue 0 to 240°), then interpolated. The 15 colours were meant to be sorted by brightness, but an integer division (`PURE.C:26-28`) reduces dim colours to a tie. The result, confirmed in the stored picture, from low to high: white, bright magenta, bright blue, bright red, bright cyan, bright green, dark grey, yellow, dark red, dark cyan, dark blue, brown, dark green, dark magenta, light grey. The "clashing" look is an accident.

### 3.7 Screen and build-up [V]

Four picture boxes (about 180x180), sliders, and a line graph along the top. F4 to F7 draw into the selected box; right-click on a box restores its settings. So the module is a small comparison wall.

- **The line graph is the only live element.** It is a separate 1-D synthesis with amplitude (i+1)^-(h+½), inverted, using the same seed and settings. It redraws continuously while a slider is dragged. It is *not* a slice of the landscape, though the manual likens it to one.
- A picture takes stages, each with a clock-hand dial: Spectral synthesis, Fourier Transform, Power scaling, Scaling, Z-buffering. Any key aborts.
- Clouds, planet and contour then paint from the top down, row by row. Mountains in 256 colours appear polygon by polygon, from one edge of the mesh to the other. In 16 colours they arrive in horizontal bands from the bottom.
- The field is recomputed only after a mouse slider, seed, mesh or terms change; switching between the four types reuses it. **Quirk:** moving a slider with the *arrow keys* does not mark the field as changed (`MAIN.C:1186-1231`), so a new dimension or power set that way updates the preview line but not the next picture.
- **In the small boxes clouds and mountains are very dark.** The dither divides 0-63 palette values by 255 (`CLOUDS.C:560`, `MOUNTS.C:491`), so at most 3 pixels in 16 light. In the stored opening pictures the cloud box is 80% black. The good versions are the full-screen 320x200, 256-colour renders (R or F8).

### 3.8 Animation [V] (`ANIMATE.C`)

Start and End settings are blended over 1 to 999 frames (default 10) into an Autodesk `.FLI`. Seed, mesh and terms are fixed. P, height, angles, hour and season move linearly; (4 - D) moves geometrically. The height range used for scaling only ever widens across frames, which steadies the picture.

**Bug** (`MAIN.C:1152-1153`): the Start and End buttons store azimuth as elevation and tilt as azimuth, so mountain views captured this way animate from the wrong angles.

### 3.9 `.FOR` files [V]

Lines for Dimension, Height, Power, Azimuth, Elevation, Season, Hour, Mesh size, Terms, Seed. The program saves P and loads it as P.

**Six of the seven shipped files seem to hold E instead of P.** Values such as 0.648721 and 1.01375 are exactly e^0.5 - 1 and e^0.7 - 1. So an older build probably saved E, and version 1.1 loads them with too strong a power step (Cloud: E = 0.913 instead of 0.649). Only `BOOBS.FOR`, saved last, is consistent. `presets_b.json` gives both readings; I would use the intended one. [I]

`CHAOS.FOR` is not a preset. It is the help files joined together.

DXF export writes the raw field, not the view, with no colour or water.

## 4. Toy Universes (TOY)

### 4.1 Grid, timing and edges [V]

EGA 640x350 always; image 480x344 at x = 160.

| Zoom level | Cells shown | Cell size |
|---|---|---|
| Very high | 480x344 | 1 px |
| High (default) | 240x172 | 2 px |
| Medium | 120x86 window on the high grid | 4 px |
| Low | 60x43 window on the high grid | 8 px |

- **Update is synchronous.** New states are written to a second buffer and the display page is flipped, so each generation appears whole. There is no visible scan.
- One byte per cell. Neighbourhood: the 8 surrounding cells.
- **Wrap** on by default (a torus). Off: border cells are frozen at their last values, not zero. In very high mode a buffer slip leaks the bottom edge into the top one generation late (`HIRES.C:56,67`).
- Going from high to very high puts the pattern in the middle of a "sea", blank (default) or noisy.
- **Fast** (F) computes only the visible window, wrapped on itself.
- Grid lines (G) are black, on by default when zoomed in.

### 4.2 Start-up and randomising [V, S]

Starts with Hodge, Number 31, Increment 5, a random screen, running. The generator is a proper 16-bit Rule 30 ring: `s' = ((s | ror s) ^ rol s) ^ ++count`, from s = 17, count = 0. It is never seeded from the clock, so **the first screen is the same on every start**.

Randomise fills cells with whole bytes, 0 to 255, mostly *illegal* states. The rules' handling of illegal states then matters, and is given below. Changing rule or parameters keeps the cells, so each rule inherits the last one's pattern.

### 4.3 Colour [V]

Screen colour = state & 15 for Hodge, Eat and Tube, so high states wrap round the palette and long waves show repeated bands. NLUKY uses s for s ≤ 2, else s/2 + 1. Colour 0 is always black. Each rule has its own palette file and keeps its own changes.

Colour cycling (Alt-Y) rotates colours 1 to 15 once per generation, forwards or back. Nine preset palettes on Alt-A, random on Alt-B.

### 4.4 Hodge (Gerhardt and Schuster) [V, S]

Parameters N (1 to 255, default 31) and I (0 to 255, default 5). A = floor(sum of 8 neighbours / 8). Sums are 8-bit.

    C = 0:       A = 0 -> 0;   I <= A <= 2I -> I;   otherwise -> floor(I/2) + 1
    0 < C < N:   min(A + I, N)
    C >= N:      0

The manual (p. 203) puts A = I in the "otherwise" case; it adds that these details hardly matter. N ≈ 6I works best.

*To watch:* noise turns almost wholly black in one generation, then specks swell into blobs, blobs into rings, and by a few hundred generations double scrolls fill the field.

### 4.5 NLUKY (Rucker) [V, S]

Five digits N, L, U, K, Y; default 7,2,3,2,2. States: 0 dead, 1 firing, even 2 to 2N resting. F = number of neighbours with an *odd* state. Define in(F, lo, hi) as lo ≤ F ≤ hi, or, if lo > hi, F ≥ lo or F ≤ hi.

    C = 0:        in(F,L,U) -> 1, else 0
    C = 1:        in(F,K,Y) -> 1, else 2 (0 if N = 0)
    even C < 2N:  C + 2
    C = 2N:       0
    illegal:      above 240 -> 1, others -> 0

So a random fill starts with about 1 cell in 16 firing. Range: N 0 to 127, others 0 to 9. Named rules: Life 0,3,3,2,3; Brian's Brain 1,2,2,9,9; RainZha 7,2,3,2,2; Faders N,2,2,2,2 (left- and right-handed gliders that breed fractal trails). The manual says almost any N,2,U,2,Y with U above 3 gives scrolls. [M] The printed rule 3b (p. 205) has slips; use the version above.

### 4.6 Eat (Griffeath and Fisch) [V, S]

States 0 to M-1, M = MaxEat (1 to 255, default 9). First C = C mod M; the eater is T = (C + 1) mod M.

- **Random (default):** look at *one* random neighbour. If it equals T, become T, else stay.
- **Deterministic (D):** become T if *any of the 8* neighbours equals T. The manual and help say 4 in places; the 4-neighbour code is commented out.

*To watch:* random Eat is the slowest and softest. Blotches at 300 generations, broad organic spirals by about 1500. Deterministic Eat gives crisp angular scrolls. The manual says about 12 states is the most that starts by itself on the default grid. [M]

### 4.7 Tube (Margolus and Toffoli) [V, S]

Parameters: hiding E (1 to 127, default 4), eating O (2 to 127, default 3), alarm A (0 to 9, default 3), jazz (off). F = number of odd neighbours. *Safe* means F < A, or, with jazz, also F = A + 1.

    odd C:   C = 1 -> safe ? 1 : 3
             1 < C < 2O-1 -> C + 2
             C = 2O-1 -> 0
    even C:  C < Emax -> C + 2
             C = Emax -> safe ? 1 : 3

**Emax is 2E - 2 in the shipped code** (`JZA.ASM:658-660`); the manual (p. 206) and an unused C version have 2E. To reproduce what people saw, use 2E - 2.

**Illegal states become C mod max(Emax, 2O), not 0** (precisely: mod Emax if Emax > 2O-1, else mod 2O). This is essential: when I sent them to 0 instead, a random screen lost its scrolls within 100 generations at all four settings tried, three of them going to a single state.

*To watch:* crisp angular spirals growing out of flat colour. The manual's settings: 4,3,2 tight squares; 4,3,3 octagons; 4,3,3 with jazz fuzzy round spirals.

### 4.8 Shapes, controls, files [V]

- **Shapes** (Alt-1 to 4 add, Alt-5 to 8 replace), all in state 1: square a quarter of the grid wide; diamond half its height; circle, an *outline* ellipse 30x21 cells; Autodesk logo (bitmaps in `presets_b.json`). A square under Hodge grows a perfectly symmetric carpet. [S]
- Space stops, then steps; Shift+Space runs. F5 randomises. F3 or T changes rule. Letters change parameters, with capitals increasing. Everything takes effect on the running pattern.
- Ins/Del or click zooms; Alt-Z gives a movable zoom box in the two closer views.
- `.TOY` files hold only rule and numbers, no cells:

| File | Rule |
|---|---|
| CORRECT | Hodge 29, 5 |
| DETAILS | Hodge 120, 20 |
| RUG | Hodge 255, 1 |
| WOVEN | Hodge 95, 13 |
| LIFE | NLUKY 0,3,3,2,3 |
| BRAIN | NLUKY 1,2,2,9,9 |
| STICKS | NLUKY 4,2,2,3,6 |

The manual's "Rug rule" is (A + I) mod N; the RUG file only approximates it with Hodge. [M]

## 5. Palettes [V]

`.PAL`: three header lines, then `NN: r g b`, NN from 1 to 16 for colours 0 to 15, values 0 to 63. Lines may be out of order (`AUTUMNR.PAL`). All 23 are in `presets_b.json`. GAME starts with `GAME.PAL`; TOY loads HODGE, NLUKY, EAT and TUBE; FORGE has none. Outside TOY, several colours are reserved for the menus until Alt-E releases them. GAME's locked cycling moves ten colours, 2 to 6 and 9 to 13.

## 6. Sound [V]

There is **no music**. `CHAOS1.MID` and `CHAOS2.MID` are text labels for the two floppy disks ("Machine/Media ID"). The speaker does only this:

| Where | Sound |
|---|---|
| Chaos Game changes to / from real mode | 200 Hz / 700 Hz, 0.5 s |
| Forge Start or End button | 1760 Hz, 10 ms |
| A GIF finishes loading (all three modules) | 110 Hz, 10 ms |

Sound in a successor is new design, not restoration.

## 7. Ideas worth carrying over

From the authors, paraphrased [M]:
- **Randomness is a red herring** in the Chaos Game. The maps fix the picture; chance only decides the order in which it is painted.
- Weights are light. Weight in proportion to area gives even tone; shifting it re-lights the shape. The Cloud preset can be made to look sunlit from below.
- The picture is whole. No part can be computed without visiting all of it.
- Push a triangle corner through the opposite side and watch the shape turn inside out.
- The scroll rules resemble chemical waves and fibrillating heart muscle. Four unrelated rules reach the same scrolls, which is the real lesson.
- Leave a high-resolution Eat or Tube running for an hour or more.
- Combine a diamond start with colour cycling and the picture seems to eat towards its centre.

From the code [I]:
- TOY moves on its own from the first second; GAME moves until stopped; FORGE is still, apart from its preview line. A live 64x64 synthesis is trivial now, so the clearest gain is a Forge landscape that morphs as a slider moves.
- The rules keep the cells when changed. Switching rule mid-run is a feature to show, not a side effect.
- One height field as sky, land, planet and map is a strong idea the original hid behind four buttons.

## 8. Not determined

- Frame rates and drawing times on period hardware.
- What DX held in the Chaos Game generator, and so its exact dot sequence.
- The one-row shift in the stored Forge picture.
- Whether the shipped programs match this source everywhere. The points checked in the EXE files or stored pictures (section 0) do; the rest is read from source.
- How the pictures looked on a real monitor, beyond `HODGE.GIF` and the stored Forge images.
