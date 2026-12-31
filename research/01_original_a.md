# Original program, part A: MANDEL, MAGNETS, ATTRACT

A specification of three of the six modules of *James Gleick's CHAOS: The Software* (Autodesk, 1991), written so they can be rebuilt from the maths and checked against the original without the source to hand. Presets are in `presets_a.json` beside this file.

**How to read the tags**

- **[V]** verified: read in the C or assembler source; file and line given.
- **[M]** manual: stated by the 1991 manual or help files.
- **[I]** inferred: deduced from the code, not observed running.
- **[P]** port: a number computed on 30 Dec 2026 with a small Python port of the code. It tests the reading of the code. It is not output from the 1991 program.

A paragraph's tag applies to the whole paragraph unless a sentence carries its own.

- **[O]** observed: seen in a screenshot of the original running under DOSBox, taken by another researcher on this project (`reference/captures/attractx/`). Five images were checked this way, all from ATTRACT.

**Limits of this work.** I read source and manual. I did not run the 1991 programs myself. The source folder and the shipped `MANDELX/MAGNETX/ATTRACTX.EXE` both say 1.1, but I did not establish that the programs were built from exactly this source. Line numbers are those of the files as released.

Paths: `M/` = `Mandelbrot_Julia_Rudy/`, `P/` = `Pendulum_Magnets/`, `A/` = `Strange_Attractors/`, all under `reference/source/chaos-1.1-chaos/`.

---

## 1. What all three share

**Screen [V].** 16 colours, VGA 640x480 or EGA 640x350. A menu column sits on the left and the live image on the right.

| Module | Image starts at x | Image size on VGA | Source |
|---|---|---|---|
| MANDEL | 88 | 551 x 463 | M/MAIN.C:551-589. The 463 assumes a 14-row font [I] |
| MAGNETS | 160 | 479 x 479 | P/JGRAPH.C:134-136 |
| ATTRACT | 80 | 560 wide; height is 478 minus the font height | A/ATTR_2.C:1000-1002. Font height not determined |

**The ten "image" colours [V].** Colour indices {2,3,5,6,9,10,11,12,13,14} belong to the picture. Indices 0, 1, 4, 7, 8, 15 belong to black and the menus. A value n is coloured `list[n mod 10]`. Alt-E unlocks this, giving `n mod 15 + 1` (A/ATTRDEFS.H:13-14; P/JGRAPH.C:507; M/MAND_2.C:1371-1415).

**Palette cycling [V].** Alt-Y cycles none, forward, reverse. Alt-J and Alt-K step once. When locked, only the ten image colours rotate, in the order 2,3,5,6,9,10,11,12,13,14 and back to 2 (tables at A/JGRAPH.C:240-265). The picture is untouched; only the hardware palette moves, so it is free and instant.

**Palette file, `.PAL` [V].** Plain text. A header line, `Created:`, optionally `Mode: VGA`, then 16 rows `NN: R G B`. NN runs 1 to 16 for colour index 0 to 15. Channels are 6-bit, 0 to 63 (multiply by 255/63 for 8-bit). The MANDEL parser takes rows in any order and ignores the rest (M/PALETTE.C:56-108). On EGA each channel snaps to 0, 21, 42 or 63. 23 files ship; all are decoded in the JSON.

**Random palette, Alt-B [V].** Draw r,g,b each 0..99 and reject if .30r+.59g+.11b is below a floor. The floor is 10 in MANDEL, 30 in MAGNETS and 20 in ATTRACT (P/JGRAPH.C:506; A/JGRAPH.C:556). That is why random palettes always look legible.

**Stamps.** MANDEL and ATTRACT keep a column of four thumbnails; in ATTRACT the bottom one is live and draws in step with the main picture. Almost every change pushes the old picture up the column, and a click brings it back with its parameters. It is an undo history you can see [V].

**Stepping [V, ATTRACT and MAGNETS].** Space stops, further presses advance one step, Shift+Space resumes. Comma and full stop slow down and speed up.

---

## 2. MANDEL: Mandelbrot, Julia and Rudy sets

### 2.1 Types and equations [V]

Five types (M/MENUS.C:37-43). Write z=x+iy, c=u+iv, k=a+ib.

| Type | Start | Iteration | Pixel sets |
|---|---|---|---|
| Mandelbrot | z=c | z²+c | c |
| Julia | z=pixel | z²+c | z; c=(u,v) |
| Cubic Julia | z=pixel | z³-3k²z+c | z; k=(a,b), c=(u,v) |
| Cubic Mandelbrot | two orbits, z=+k and z=-k | z³-3k²z+c | two of a,b,u,v |
| Rudy | two orbits, z=+k and z=-k | z³-3k²z+c | k and c together |

The cubic is computed as a3=3(b²-a²), b3=-6ab, X=x²-y²+a3, Y=2xy+b3, x'=X·x-Y·y+u, y'=X·y+Y·x+v.

**Cubic Mandelbrot.** +k and -k are the two critical points. A pixel is interior only if both orbits survive. Otherwise its count is the smaller of the escape counts (M/MAND_2.C:456-506; M/MANDA39.ASM:1045-1169).

**Slices.** The cubic family is four-dimensional (a,b,u,v). A slice shows two of them, horizontal first: UV, AB, AU, BV, BU, AV. The other two are fixed (M/MAND_2.C:98-218).

**Rudy set (M/MAND_2.C:47-96).** Slices UV and AB: k=c=(X,Y), i.e. "the k that lie in their own cubic Mandelbrot set". All other slices: k=X(1+i), c=Y(1+i). *The manual describes the second Rudy set as one drawn in the ab-plane; in the code UV and AB are identical, and the second picture is under AU, BV, BU, AV.*

**Defaults.** u=0.3, v=0.2, a=b=0. View x -2.8..2.8, y -2.25..2.25. Iterations 50 (quadratic) or 20 (cubic) (M/MAIN.C:38,52). Preset and file views take height = width x 4.5/5.6.

### 2.2 Escape test, counts and precision [V]

- **Count.** 0 if the orbit lasts all iterations; otherwise n+1, where n is the number of completed steps before |z|² passed the limit. A point that starts outside counts 1.
- **Limit on |z|².** Quadratic: 8 in the assembler (M/MANDA39.ASM:717-769), 7 in the floating-point C (M/MAND_2.C:374). Cubic: 4 in both. *The manual gives 7 for everything.* The outer bands therefore shift slightly when the program changes arithmetic.
- **Arithmetic.** On a 386: 32-bit fixed point, 28 fractional bits quadratic and 25 cubic. On a 286: 16-bit, with 12 and 9. Products are truncated. It switches to double when a pixel is at most half a fixed-point unit wide (M/MAND_2.C:958), i.e. at a view width of about 1.0e-6 (quadratic) or 8.2e-6 (cubic) on a 386. Just above that, neighbouring pixels share coordinates and the picture goes blocky [I].
- **You hear the switch.** Tone falling 500 to 300 Hz when it drops to slow arithmetic, rising 300 to 800 Hz when it returns (M/MAND_2.C:881-897).
- **Iterations grow with zoom.** max(50, -120·log10 width) quadratic, max(20, -60·log10 width) cubic (M/MAND_2.C:1319-1322). *The manual's rule of thumb is 100 per decimal place.*
- **Ranges.** Parameters and centre -2..2; width 1e-13..5.6; iterations 10..30000 (M/PARAMS.C:85-96). The manual's 1e-60 is withdrawn in CORRECTIONSTOMANUAL.DOC.

### 2.3 Colour [V]

**Outside.** The count goes through a table in which bands widen as counts rise (M/MAND_2.C:1371-1415). With k = int(bandwidth x count):

| k | Colour number |
|---|---|
| under 32 | k |
| under 64 | k/2 |
| under 256 | k/4 |
| under 512 | k/8 |
| under 1024 | k/16 |
| under 4096 | k/32 |
| under 8000 | k/64 |
| under 32000 | k/128 |

The colour is then `list[number mod 10]`. This is a hand-made logarithmic ramp: thin stripes far out, broad ones near the boundary. `w`/`W` halve and double the bandwidth (default 1, range .001 to 32767). The table has 2000 entries, but up to 30000 iterations are allowed, so higher counts read past its end [I]. BLKHOLE.FRP asks for 4000.

**Inside** (Mandelbrot, Cubic Mandelbrot, Rudy only; M/MANDA39.ASM:823-882,1300-1438):
- *Blank*: black.
- *Bullseyes*: min over the orbit of |z|², times 4096 (quadratic) or 512 (cubic), used as the count.
- *Feathers*: the iteration number at which |z| was smallest, the start included; 0 is black; a tie goes to the later iterate.

*The manual gives 16000 x minimum size for Bullseyes.*

### 2.4 How the picture arrives [V]

This is a likely source of the "hypnotic" quality, and it was deliberate.

Four passes at spacing 8, 4, 2, 1. Every pixel is computed exactly once (M/MAIN.C:281-390,596-662; M/MAND_2.C:282-348).

1. Spacing 8: each sample is drawn as a **2x2 dot**, not an 8x8 block. The screen becomes a sparse lattice of coloured points on black, about 1/16 covered.
2. Spacing 4: again 2x2 dots, so about 1/4 covered.
3. Spacing 2: single pixels. The false three-quarters of each earlier dot is erased just ahead of the scan. Coverage stays about 1/4 but the picture sharpens.
4. Spacing 1: the rest fills in.

So the image is a constellation, then a denser one, then sharper, then solid. An author's comment says he spent hours comparing alternatives and asks that it not be changed. Input is polled every 8 pixels, so you can zoom from the ghost image without waiting. The first pass is also exactly the thumbnail, which is how stamps come free.

### 2.5 Controls and sound [V]

Every parameter change restarts the picture; palette changes do not. Main ones (M/KEYBOARD.C): left click or Ins zooms by 0.35 about the cursor, right click or Del zooms out; Alt-Z or space gives a zoom box; `m j r e` choose type; `n`, `f`, `s` cycle the fill for Mandelbrot, cubic and Rudy; `l` slice; `a b u v` nudge by 2% of the view width; `i` iterations; `+ -` step presets; `x` swaps the zoom and select cursors; `d` toggles 4-D tracking, which recentres each new slice on the current (a,b,u,v).

**The select cursor is the best idea here.** Click a point of a Mandelbrot picture and you get its Julia set; the same from cubic Mandelbrot to cubic Julia (M/MAND_2.C:709-779).

**Sound (Alt-V; M/MAIN.C:299-312).** Pitch changes only when the colour band changes. Interior 30 Hz; counts 1-3 silent; otherwise 200 + 700·count/maxiter Hz. 700·count is a 16-bit product and overflows from count 47, so the pitch wraps [I].

### 2.6 Bugs that change pictures [V in code, effect I]

- Leaving double precision with a fill on, in the quadratic Mandelbrot, selects the cubic routines (M/MAND_2.C:1011-1031).
- Bullseyes in double precision scales by 2^28 then casts to 16 bits: noise at deep zoom (:421, :572).
- In double precision, cubic Mandelbrot fills follow only the +k orbit (:551-566).
- In double precision, cubic Julia still takes the minimum with the -k critical orbit, capping every count (:581-630).
- On a 286 one exit jump goes to the wrong routine and loses interior colour (M/MANDA39.ASM:1944-1945).

A "1991 mode" should reproduce 2.3 and 2.4 and leave these out.

### 2.7 Presets

**File format, `.FRP` [V]** (M/FILES.C:38-125). Text: `Type:`, `Filltype:`, `Slicetype:`, `Center X:`, `Center Y:`, `Width:`, `Iterations:`, `U: V: A: B:`. `#` starts a comment. Missing values are 0.

All 51 files and 21 built-ins were decoded, then drawn at 100x80 with the port. Every one gave a varied picture [P]; none was blank. I looked at the 21 built-ins as images, and only read statistics for the 51 files.

File oddities [V]: R_POT_LF has the literal text `%0.10g` where B should be, so B loads as 0. MCHARYBD ends in a block of null bytes. CMKANGA is named as a cubic but is the plain full Mandelbrot view. CJPIECES.FRP differs from the built-in "Cubic Julia PIECES". Files with the same numbers as a built-in: CMSPIN = Cubic Mandelbrot SPIN, FAFNIR = Cubic Mandelbrot LAUGH, HCMBV = Cubic Mandelbrot ROACH, HCMWORLD = Cubic Mandelbrot WORLD, MSEAHORS = Mandelbrot SEAHORSE VALLEY, MWARP = Mandelbrot WARP, RTOP = Rudy LOTUS.

**Built in, in Alt-N order.** The counter starts on 1, so the first press shows number 2.

| Name | Type | Fill | Slice | X | Y | Width | Iter | U | V | A | B |
|---|---|---|---|---|---|---|---|---|---|---|---|
| 1. Cubic Julia FLYER | Cubic Julia | Blank | UV | 0.06 | 0.1260775862 | 4 | 20 | 0 | 0.965448 | 0 | 0.463103 |
| 2. Cubic Julia PIECES | Cubic Julia | Blank | UV | 0.004285714286 | 0.09375 | 3.121428571 | 20 | 0.2737089286 | 0.7181278864 | -0.2914285714 | -0.09489655172 |
| 3. Cubic Julia SHMOO | Cubic Julia | Blank | BV | -0.06 | 0.02909482759 | 4 | 20 | 0.08017241379 | 0.7079741379 | -0.495 | -0.08 |
| 4. Cubic Mandelbrot BOZO | Cubic Mandelbrot | Bullseyes | UV | -0.01714285714 | 0.9989224138 | 1.185714286 | 20 | 0 | 0 | 0 | 0 |
| 5. Cubic Mandelbrot HEART | Cubic Mandelbrot | Feathers | UV | 0.4037956971 | 0.7305117002 | 0.2983855422 | 31 | -0.1942857143 | 0.7887 | 0.531 | 0.1862 |
| 6. Cubic Mandelbrot LAUGH | Cubic Mandelbrot | Blank | UV | 0.1208187721 | 0.874052614 | 0.6749725693 | 25 | -0.1942857143 | 0.7887 | -0.4055278757 | -0.113517179 |
| 7. Cubic Mandelbrot PAIR | Cubic Mandelbrot | Blank | UV | 0.02028571429 | -0.03844673645 | 2.331535714 | 20 | 0 | 0 | -0.5142857143 | -0.2735623892 |
| 8. Cubic Mandelbrot SPIN | Cubic Mandelbrot | Feathers | UV | 0.02 | -0.06788793103 | 3.09 | 20 | 0 | 0.965448 | 0.42 | -0.2948275862 |
| 9. Cubic Mandelbrot SPIRAL | Cubic Mandelbrot | Blank | UV | -0.07891447921 | 0.7825726195 | 0.0005268164062 | 300 | 0 | 0 | -0.112 | -0.112 |
| 10. Cubic Mandelbrot GALAXY | Cubic Mandelbrot | Blank | AB | 0.15 | 0.02909482759 | 4 | 20 | 0.5957142857 | 0.45 | 0 | -0.2271428571 |
| 11. Cubic Mandelbrot WORLD | Cubic Mandelbrot | Blank | AV | 0.1 | 0.05818965517 | 3.04 | 20 | 0.5431034483 | 0 | 0 | -0.2271428571 |
| 12. Cubic Mandelbrot ROACH | Cubic Mandelbrot | Blank | BV | 0.3030407083 | 0.5436345198 | 0.4100381751 | 23 | -0.4722758621 | 0.5586206615 | -0.1507123099 | -0.05614517229 |
| 13. Julia ESSES | Julia | Blank | UV | 0 | -0.1163793103 | 3.55 | 50 | -0.8550714286 | -0.1889778325 | -0.112 | -0.112 |
| 14. Julia WHIRL | Julia | Blank | UV | 0.04 | -0.05818965517 | 3.34 | 300 | 0.004 | 0.64 | 0 | 0 |
| 15. Mandelbrot ANT 22 | Mandelbrot | Blank | UV | -0.7239834171 | 0.2867201688 | 3.651115382e-05 | 2000 | 0.3 | 0.2 | 0 | 0 |
| 16. Mandelbrot BOZO | Mandelbrot | Bullseyes | UV | -0.123890051 | 0.7368188391 | 0.69 | 50 | 0 | 0 | -0.112 | -0.112 |
| 17. Mandelbrot FEATHER | Mandelbrot | Feathers | UV | -0.56 | -0.01939655172 | 3.06 | 50 | 0 | 0 | -0.112 | -0.112 |
| 18. Mandelbrot NOSE | Mandelbrot | Blank | UV | -1.3850407 | -0.002054337991 | 0.07738215743 | 133 | -0.0469189522 | 1.131710191 | -0.2308571429 | -0.2604137931 |
| 19. Mandelbrot SEAHORSE VALLEY | Mandelbrot | Blank | UV | -0.7458771984 | 0.1049027605 | 0.009096351568 | 244 | -0.0469189522 | 1.131710191 | -0.2308571429 | -0.2604137931 |
| 20. Mandelbrot WARP | Mandelbrot | Blank | UV | 0.4432412484 | 0.3740342317 | 0.009988810708 | 240 | 0 | 0 | -0.112 | -0.112 |
| 21. Rudy LOTUS | Rudy | Blank | UV | 0 | 0.6200092733 | 0.1576458216 | 48 | 0 | 0.9654479921 | -0.0289927721 | 0.6527712643 |

**Shipped files** (`?` = unreadable in the file)

| Name | Type | Fill | Slice | X | Y | Width | Iter | U | V | A | B |
|---|---|---|---|---|---|---|---|---|---|---|---|
| ABSPIRAL | Cubic Mandelbrot | Blank | AB | 0.06257142857 | 0.8752924877 | 0.9857142857 | 20 | 0.3385714286 | 0.02068965517 | -0.04 | 0.4558189655 |
| BLKHOLE | Cubic Mandelbrot | Blank | BV | 0.2886798531 | 0.6456688493 | 0.0001819431782 | 4000 | -0.4722758621 | 0.5586206615 | -0.1507123099 | -0.05614517229 |
| BOAT | Cubic Mandelbrot | Blank | UV | 0.3392828444 | 0.8122521895 | 0.1828870855 | 44 | 0.3577142857 | 0.9866610222 | 0.3728571429 | 0.175862069 |
| CJBALANC | Cubic Julia | Blank | AB | 0 | 0 | 5.6 | 20 | -0.00108892922 | 0.01176470588 | -0.4227069915 | -0.4287617414 |
| CJCHAIN | Cubic Julia | Blank | UV | -0.05589836661 | -0.08728448276 | 5 | 20 | -0.112 | 0.04272783252 | 0.088 | -0.6517967332 |
| CJDRAGS | Cubic Julia | Blank | AV | -0.0817991296 | -0.1190473922 | 4 | 20 | -0.4556442831 | 0.4447352217 | -0.1362250454 | -0.4843920145 |
| CJGIBSON | Cubic Julia | Blank | UV | 0.1473684211 | -0.009698275862 | 4 | 20 | 0.03557168784 | 0.05818965517 | -0.1056261343 | -0.5910344828 |
| CJHOOK | Cubic Julia | Blank | UV | -0.06 | 0.02909482759 | 4 | 20 | -0.05403325123 | 0.2230603448 | -0.00555353902 | -0.6443920145 |
| CJHUSTLE | Cubic Julia | Blank | AB | 0.005081669691 | 0.1163793103 | 3.577495463 | 20 | 0.07609437387 | 0.7907150635 | -0.1423197419 | 0.3205194546 |
| CJKITE | Cubic Julia | Blank | UV | -0.06 | 0.02909482759 | 4 | 20 | -0.05403325123 | 0.1430603448 | -0.00555353902 | -0.6443920145 |
| CJLADY | Cubic Julia | Blank | UV | 0 | 0 | 5.6 | 20 | 0 | -0.07727216748 | 0 | -0.6517967332 |
| CJMAND2 | Cubic Julia | Blank | AU | 0.005081669691 | 0.1163793103 | 3.577495463 | 20 | 0.7134077819 | -0.1706896552 | -0.4376416081 | 0.04246823956 |
| CJMANDEL | Cubic Julia | Blank | UV | -0.1372050817 | -0.9754901961 | 0.8842105263 | 20 | 0.01524500907 | 0.3970588235 | 0.01524500907 | 0.3970588235 |
| CJPAPOOS | Cubic Julia | Blank | AV | 0.005081669691 | 0.1163793103 | 3.577495463 | 20 | 0.5252910069 | 0.5252910069 | 0.1446754128 | 0.1446754128 |
| CJPIECES | Cubic Julia | Blank | UV | 0.01278325123 | 0.1369963934 | 4 | 20 | 0.4337089286 | 0.5581278864 | -0.6114285714 | -0.09489655172 |
| CM2BUD | Cubic Mandelbrot | Blank | UV | 0.03969387755 | -0.02807881773 | 2.85 | 20 | 0 | 0 | -0.4671428571 | -0.2431034483 |
| CMBOWTIE | Cubic Mandelbrot | Blank | UV | -0.2818340465 | 0.6900211105 | 0.01502903882 | 109 | 0.4416987296 | 0.4073275862 | -0.585814882 | 0.1357758621 |
| CMKANGA | Mandelbrot | Blank | UV | 0 | 0 | 5.6 | 50 | 0.3 | 0.2 | 0 | 0 |
| CMNONLIN | Cubic Mandelbrot | Blank | UV | 0.2727033567 | -0.09800040988 | 0.06332765702 | 100 | 0.4416987296 | 0.4073275862 | -0.585814882 | 0.1357758621 |
| CMNONSIM | Cubic Mandelbrot | Blank | UV | -0.2673548506 | 0.6707827462 | 0.2019756193 | 41 | 0.4416987296 | 0.4073275862 | -0.585814882 | 0.1357758621 |
| CMSPIN | Cubic Mandelbrot | Feathers | UV | 0.02 | -0.06788793103 | 3.09 | 20 | 0 | 0.965448 | 0.42 | -0.2948275862 |
| CORNDOG | Cubic Mandelbrot | Feathers | UV | 0.2748082509 | 0.06790176245 | 0.4506554838 | 20 | 0 | 0 | -0.5142857143 | -0.2735623892 |
| FAFNIR | Cubic Mandelbrot | Blank | UV | 0.1208187721 | 0.874052614 | 0.6749725693 | 25 | -0.1942857143 | 0.7887 | -0.4055278757 | -0.113517179 |
| HBOMB | Cubic Mandelbrot | Blank | AB | -0.01778152585 | 0.004281371832 | 0.005393922329 | 500 | 0.5957142857 | 0.45 | 0 | -0.2271428571 |
| HCMAB | Cubic Mandelbrot | Blank | AB | -0.03557168784 | -0.06788793103 | 3.170961887 | 20 | 0.07609437387 | 0.7907150635 | -0.04 | 0.4558189655 |
| HCMAU | Cubic Mandelbrot | Blank | AU | 0.02091692715 | -0.004206693212 | 1.489086004 | 20 | -0.4461206897 | 0.03103448276 | -0.3099818512 | 0.5390199637 |
| HCMAV | Cubic Mandelbrot | Blank | AV | 0.02448608536 | 0.001707318981 | 2.410426843 | 20 | -0.539353902 | 0.5586206615 | -0.7107123099 | -0.1459890924 |
| HCMBU | Cubic Mandelbrot | Blank | BU | 0.130616742 | 0.4733718606 | 1.18053336 | 20 | -0.1877931034 | -0.005172413793 | -0.5847549909 | 0.1874555354 |
| HCMBV | Cubic Mandelbrot | Blank | BV | 0.3030407083 | 0.5436345198 | 0.4100381751 | 23 | -0.4722758621 | 0.5586206615 | -0.1507123099 | -0.05614517229 |
| HCMBV2 | Cubic Mandelbrot | Blank | BV | 0.02780623252 | -0.03851148388 | 1.558255737 | 20 | 0.7414860662 | -0.1258460762 | -0.4741433777 | -0.04129675162 |
| HCMSCRAP | Cubic Mandelbrot | Blank | BU | -0.6889213145 | 0.0147498279 | 0.7121715673 | 20 | -0.3662589732 | 0.06206896552 | -0.07819557514 | -0.4279491833 |
| HCMWORLD | Cubic Mandelbrot | Blank | AV | 0.1 | 0.05818965517 | 3.04 | 20 | 0.5431034483 | 0 | 0 | -0.2271428571 |
| LUTEFISK | Cubic Mandelbrot | Blank | UV | 0.1669264669 | 0.8563059476 | 0.003759175803 | 145 | -0.1942857143 | 0.7887 | -0.4055278757 | -0.113517179 |
| MCHARYBD | Mandelbrot | Blank | UV | -1.940481111 | 1.61901e-05 | 3.290000006e-08 | 2000 | 0.3 | 0.2 | 0 | 0 |
| MCLAMP | Cubic Mandelbrot | Blank | UV | 0.04492410714 | 0.8993834667 | 0.90225 | 20 | -0.0469189522 | 1.131710191 | -0.2914285714 | -0.09489655172 |
| MROSE | Mandelbrot | Blank | UV | -1.940481084 | 1.619544757e-05 | 4.756790517e-10 | 3000 | 0.299999997 | 0.1999999993 | 0 | 0 |
| MSEAHORS | Mandelbrot | Blank | UV | -0.7458771984 | 0.1049027605 | 0.009096351568 | 244 | -0.0469189522 | 1.131710191 | -0.2308571429 | -0.2604137931 |
| MSUN | Mandelbrot | Blank | UV | 0.2561876352 | -0.000830884572 | 0.000377749319 | 410 | -0.0469189522 | 1.131710191 | -0.2308571429 | -0.2604137931 |
| MWARP | Mandelbrot | Blank | UV | 0.4432412484 | 0.3740342317 | 0.009988810708 | 240 | 0 | 0 | -0.112 | -0.112 |
| R2SIDE | Rudy | Blank | AV | 0.4672062854 | 0.0005639420228 | 0.04394344327 | 81 | 0.3 | 0.2 | 0 | 0 |
| RFIVE | Rudy | Blank | UV | 0.03259928524 | 0.6246632189 | 0.0009624660015 | 250 | 0.2999999821 | 0.1999999881 | 0.03213900328 | 0.624689877 |
| RHEAD | Rudy | Blank | UV | 0.001359438776 | 0.8154216949 | 0.4620535714 | 20 | 0 | 0.965448 | 0.42 | -0.2948275862 |
| RLAND | Rudy | Blank | AB | 0.5873751186 | 0.245593582 | 0.03788778829 | 85 | 0.5299425423 | 0.3079329431 | 0.9119884372 | 0.2478172779 |
| RMAND | Rudy | Blank | AB | 0.5939912647 | 0.2512151897 | 0.0007888376713 | 300 | 0.5915269736 | 0.2543819 | 0.9119884372 | 0.2478172779 |
| RMARS | Rudy | Blank | UV | 0.6032751501 | 0.2291346788 | 0.1536431909 | 100 | 0.02312527729 | 0.008574867637 | 0.02312527729 | 0.008574867637 |
| RSHNOZZ | Rudy | Blank | UV | 0.03195099088 | 0.6245229422 | 0.007365447073 | 127 | 0.2999999821 | 0.1999999881 | 0.01192115092 | 0.6876014431 |
| RTIP | Rudy | Blank | UV | -0.001058964133 | 0.6984422399 | 0.2544435552 | 35 | 0.2999999821 | 0.1999999881 | 0.01192115092 | 0.6876014431 |
| RTOP | Rudy | Blank | UV | 0 | 0.6200092733 | 0.1576458216 | 48 | 0 | 0.9654479921 | -0.0289927721 | 0.6527712643 |
| RUDYASS | Rudy | Blank | UV | 0.2037806213 | 0.5798795521 | 0.004677057266 | 600 | 0.2999999933 | 0.1999999993 | 0 | 0 |
| R_POT_LF | Rudy | Blank | UV | 0.1358325779 | 0.5401510596 | 0.007876217365 | 1000 | 0.2999999933 | 0.1999999993 | 0 | ? |
| THROAT | Cubic Mandelbrot | Blank | UV | 0.1551046716 | 0.7660164597 | 0.03082505973 | 200 | -0.1942857143 | 0.7887931034 | -0.4055278757 | -0.113517179 |

---

## 3. MAGNETS: pendulum and magnets

A bob seen from above, pulled to the centre by a spring-like "pendulum" force and pushed about by up to 31 charged discs.

### 3.1 Physics

Positions are whole pixels, y downward. dt = 1/freq. One step per loop, with an added delay of 0 or more ms set by `,` and `.`; so speed depended on the machine [V, P/MAIN.C:587-741].

**Forces on the bob [V, P/BALLMOVE.C:320-419,749-840].** With d = magnet minus bob, r = |d|, C charge, R magnet radius:

| | Outside, r > R | Inside, r <= R |
|---|---|---|
| Inverse square (default) | 5e7·C·d/r³ | 5e7·C·d/R³ |
| Inverse linear | 4e5·C·d/r² | 8e6·C·d/R³ |
| Pendulum | 10·pull·(centre - bob) everywhere | |

Positive charge attracts. The inside rule is Newton's result for a uniform sphere: the force falls to zero at the centre [M, p.75-76]. Two consequences by arithmetic: the inverse-square pair joins smoothly at R; the inverse-linear pair joins only when R=20 and jumps otherwise.

**"Lively" mode, the default (semi-implicit Euler) [V].** v += F/freq, then friction, then x += v/freq. v is a whole number.

**"Physical" mode [V, P/BALLMOVE.C:719-840].** Called Runge-Kutta in the menus and manual, but it is not RK4. The four stages each compute v + F(x_stage)/freq from the same v, average them with weights 1,2,2,1, and set both the new velocity and the displacement from that average. In effect it is semi-implicit Euler with a force averaged over nearby points. It uses no whole-number force division, and wall bounces do not affect it, because the bounce changes the other mode's velocity variables.

**Friction [V, P/BALLMOVE.C:431-487].**
- Type 1, linear: each axis loses |v|·D/freq per step. **Five of the seven layouts use this** (Layout 2 has no friction, Layout 4 is square), and it is what a loaded file gets from a fresh start.
- Type 2, square: intended loss v·|v|·D/(100·freq).
- *The manual and help describe only the square law.* The hidden `y` key swaps the two.

**Rounding "debts" [V].** Fractions lost in rounding position and friction are saved in floating-point accumulators and paid back later. "Reversible" mode (`u`) switches the position debt off. Then `v` flips the velocity and the bob retraces its path exactly. In the port, Layout 2 retraced 3000 steps to the pixel; with the debts on it was more than 20 px off after 33 reversed steps [P].

**Walls [V, :573-584].** Half a screen beyond each edge. The bob bounces and loses half its speed on both axes.

**Capture [V, :585-602].** Only positive magnets capture. The zone is a square, |dx| and |dy| both under Cap.

### 3.2 Whole-number effects that shape the motion

These matter if the new version is to be compared with the old. All [V] in code, sizes [P].

- **Magnets have no reach beyond 368 pixels.** `50000000 / r³` is a whole-number division, so it is zero once r³ passes 5e7. Nearer in, the force is a staircase. For charge 1 at freq 256, the speed change per step on the axis is:

| r | 25 | 50 | 100 | 150 | 200 | 250 | 300 | 368 | 369 |
|---|---|---|---|---|---|---|---|---|---|
| Original | 312 | 78 | 19 | 8 | 4 | 2 | 1 | 1 | 0 |
| Exact | 312.5 | 78.1 | 19.5 | 8.7 | 4.9 | 3.1 | 2.2 | 1.4 | 1.4 |

- **Large magnets go dead inside at high freq.** The inside coefficient 5e7/(freq·R³) truncates to 0, e.g. R=40 at freq 1000.
- **Square friction is broken.** The friction debt is accumulated with the sign of the velocity but only paid when positive (:446-457). A bob moving right or down is slowed; moving left or up it is not, and it builds a credit that cancels later braking. In the port, a bob at 5 px per step with Layout 4's drag slowed from 3000 to 744 in 60 steps going right, and stayed at 3000 going left. A pendulum with that drag never settled in 20000 steps, whereas the manual's formula stops it. So Layout 4 stays lively partly by accident.
- **Loading an .MFG file leaves the old R³ in place** (P/FILES.C:127-206 never updates `magrad3`), so inside a magnet the force uses the previous layout's radius. On REAL.MFG, sampled at 30x30 starts, this changed the basin totals and shortened the average settling time from 79 to 65 steps [P].

### 3.3 Settings [V, P/NEWMAGS.C:219-251 unless noted]

| Setting | Range | Startup (Layout 1) |
|---|---|---|
| Charge | -500..500 | +2 |
| Pull | -500..500 | 8 |
| Freq | 2..10000 | 256 |
| Friction | 0..500 | 1.0 |
| Magnet radius (Rad) | 1..60 | 24 |
| Capture (Cap) | 0..20 | 1 |
| Ring radius | 1..135 | 80 |
| Trace length | 2..512 | 300 |

**Ring layout** (P/MAIN.C:1461-1501): radius scaled by image height/349; the first magnet is at the top, except n=2 (first at right) and n=4 (rotated 45 degrees). The port's ring reproduces all five magnet positions saved in REPEL.MFG, which confirms the 479-pixel image and the scaling [P]. The bob starts at rest at (119, 359).

**Random charges** (`i`): size 1..10, either sign. **Random positions** (`h`): the middle three quarters of the image.

### 3.4 Traces [V, P/BALLMOVE.C:538-658]

`t` cycles five types: none; lines; lines and bobs; lines, erasing; lines and bobs, erasing. The erasing types keep the last N segments, so the trail is a ribbon that follows the bob.

**Everything is drawn in XOR.** Where a path crosses itself the crossing goes dark, and retracing a path rubs it out. So pressing `v` in reversible mode makes the bob *un-draw* its own history. This is the module's most memorable trick and costs nothing to keep.

### 3.5 Basins [V, P/MAIN.C:622-718]

`j` turns the screen into a map: the bob is released at rest from every pixel, and the pixel takes the colour of the magnet that catches it. Time-out at 2000 steps gives black. The scan uses the same 8, 4, 2, 1 dot passes as MANDEL, and the bob can be seen making each trip, so the picture is built out of visible journeys. It saves itself as MAGNETnn.GIF when done. The help warns that this takes hours.

Not in the manual (P/KEYBOARD.C:667-680): `z`/`Z` halve and double the time-out; Ctrl-Z colours by *time taken* (15 bands) instead of destination; Ctrl-B opens an unfinished Basins menu. A bug-fix note remarks that different time-outs make different interesting patterns.

Manual advice: use Cap above 10 and Freq near 100.

### 3.6 Handling and sound [V]

- **The club.** The cursor is a short line, always square-on to the bob. Click to hit the bob away from it. The speed added is the full bob-to-club offset per step, so **a hit from further away is harder**. The code still computes a "closer is harder" value and never uses it (P/BALLMOVE.C:204-222). *The manual says closer is harder.*
- Bring the cursor within 6 px of the bob or a magnet and it becomes a box that carries it. Magnets can be dragged while the bob runs.
- Everything is live except placement: charge, pull, friction, freq, radius and force law all change in mid-flight.
- **Sound** (P/MAIN.C:726-739): pitch is |v| divided by max(3, distance from the top-left corner/35), so the pitch climbs as the bob speeds up or nears that corner. Capture plays 440 Hz for 40 ms, then 22 Hz for 100 ms.

### 3.7 Presets

**File format, `.MFG` [V]** (P/FILES.C:41-206): labelled text ending in `Magnet n: x y charge`, in pixels. The loader ignores the friction type, pattern, limits and palette lines, and does not rescale positions. HIFRIC, HIFRIC2, POLY, REAL, SKEIN and URN carry a friction type of 1, which is therefore not applied; the current type stays.

**Built-in layouts** (P/MAIN.C:67-310). All use inverse square. In Layout 5 the struct also lists coordinates, but the ring rule replaces them.

| # | n | Placement | Charge | Pull | Freq | Ring radius | Magnet radius | Friction | Friction type | Reversible | Capture | Basins | Trace |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| 1 | 6 | ring | +2 | 8 | 256 | 80 | 24 | 1 | linear | 0 | 1 | 0 | lines, erasing |
| 2 | 5 | ring | -20 | 128 | 300 | 80 | 20 | 0 | off | 1 | 0 | 0 | lines |
| 3 | 24 | grid 6 x 4 | +2 | 0 | 256 | 80 | 20 | 0.5 | linear | 0 | 0 | 0 | lines+bobs, erasing |
| 4 | 16 | random | -20 | 256 | 600 | 120 | 25 | 1.4 | square | 0 | 0 | 0 | lines, erasing |
| 5 | 13 | ring | -2 | 250 | 400 | 30 | 16 | 0.53 | linear | 0 | 0 | 0 | lines, erasing |
| 6 | 14 | listed coordinates | -4/+4 | 10 | 450 | 30 | 16 | 1.8 | linear | 0 | 0 | 0 | lines, erasing |
| 7 | 7 | random, upper part | +2 | 6 | 128 | 120 | 30 | 1 | linear | 0 | 16 | 1 | lines |

**Shipped files**

| File | Magnets as loaded | Charge | Pull | Freq | Magnet radius | Friction | Reversible | Capture | Basins | Force | Trace | Length | Physical mode |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| HIFRIC.MFG | 8 | 10 | 0 | 1000 | 1 | 500 | 0 | 0 | 0 | 1/r^2 | lines, erasing | 300 | not set |
| HIFRIC2.MFG | 31 | 20 | 0 | 2000 | 1 | 500 | 0 | 0 | 0 | 1/r^2 | lines, erasing | 300 | not set |
| POLY.MFG | 24 | 2 | 1 | 260 | 20 | 0.215234 | 0 | 0 | 0 | 1/r^2 | lines, erasing | 100 | not set |
| REAL.MFG | 7 | 5 | 6 | 500 | 31 | 0.729 | 0 | 10 | 1 | 1/r^2 | lines | 300 | not set |
| REPEL.MFG | 0 (old format, 5 rows) | - | 120 | 300 | 20 | 0 | 1 | 0 | 0 | 1/r^2 | lines | not set | not set |
| SCRIBBLE.MFG | 5 | -20 | 128 | 300 | 20 | 0 | 1 | 0 | 0 | 1/r^2 | lines, erasing | 300 | 0 |
| SKEIN.MFG | 5 | -20 | 128 | 300 | 20 | 0.717878 | 0 | 0 | 0 | 1/r^2 | lines, erasing | 512 | not set |
| URN.MFG | 13 | -2 | 250 | 400 | 16 | 0.53 | 0 | 0 | 0 | 1/r^2 | lines, erasing | 198 | not set |

REPEL.MFG is in an older format; the 1.1 loader finds no magnets in it [V]. Its five magnets are in the JSON.

---

## 4. ATTRACT: strange attractors

Seven displays. `d` steps through them: Lorenz, Yorke, Hénon, Hénon Horseshoe, Logistic Map, Logistic Pulse, Logistic Hump.

### 4.1 Lorenz (the opening screen)

**Equations [V, A/ATTRDEFS.H:111-113, A/LORENZ.C:4-61].** x'=10(y-x), y'=(28-z)x-y, z'=xy-8z/3. Proper RK4. dt=0.01. The three constants cannot be changed; the authors say no other values looked as good [M, p.116]. A point beyond 1000 on any axis is thrown back into the view.

**Opening state [V].** 9 points, trail length 40, seen along y, no colour cycling. The points are the first 9 of a 3x3x3 block starting at the view centre (0.4977, -4.5011, 33.4977), spaced 3% of the view in x and y (A/OVER.C:467-535; A/MAIN.C:343-346). The last three carry "airplanes".

**Airplanes [V, A/LORENZ.C:161-251].** Each is a trihedron of three crossed bars: direction of travel, direction of turning, and the perpendicular to both (a Frenet frame), 2 units long each way and 2 pixels thick. They bank and roll as they go round, which makes the flat screen read as 3-D.

**Views [V, :63-106].** `x`, `y`, `z`: weak perspective along that axis. `w`: **fly view**, projected onto the wing plane of the newest airplane at the moment you press the key. It is a frozen camera placed by the fly, not a moving one.

**Trails [V].** Last N positions, joined; the oldest segment is painted black each step, which also nibbles gaps in any trail it crosses. N is 16 to 128; `l`/`L` halve and double. `t` turns erasing off, so the picture accumulates.

**Flock [V].** `v` cycles 1, 27, 64 points. The 64-point block is spaced at 0.1% of the view: it starts as what looks like one point, travels as one, and then bursts apart. That is the butterfly effect as a thing you watch, and the best demonstration in the module. The Tweaks menu does the same with any number from 1 to 80 in a cluster of about 0.1% of the view (A/LORTWEAK.C:461-529).

**Accuracy** is 1/dt: Low 33, Medium 67, High 100; field 10..1000 (A/LORTWEAK.C:363). *The manual says up to 10000.*

### 4.2 Hénon (the "star orbit" map) [V, A/HENON.C:23-43]

    d = y - x²
    x' = x cos A - d sin A
    y' = x sin A + d cos A        A = chaoticity · pi/4

This is Hénon's area-preserving map: a rotation with a kink, with no attractor. *The manual, p.117, prints a minus sign in the second line (checked on the page image). The code has plus, and plus is what preserves area.* Chaoticity 0..4, default 4.8/pi = 1.5279, i.e. A=1.2.

**Why it paints the way it does.** A point whose |x| or |y| reaches 21 is replaced by a random position in the view, and that one jump is drawn in black. The default flock is an 8x8 block, but its placement formula has a wrong sign and a missing offset (A/OVER.C:437-438). With the cursor centred it starts at y=2, off the top of the view. In the port **all 64 points escape within 6 steps**, so the picture you see is really grown from random re-throws. About 28% of the default view held points for 1000 steps [P]. Each point is thrown again and again until it lands on an island, then draws closed curves there for good. The rings then fill in dot by dot, each in one colour. Screenshots of the opening seconds show dotted rings closing into lines, with a cloud thickening round them [O]. The manual describes this as points hunting for periodic orbits.

**The random numbers come from a chaotic system too [V, A/ATTRACA9.ASM:152-163].** The generator applies the rule "left XOR (centre OR right)", which is Wolfram's Rule 30, to a 16-bit register and mixes in a counter. The code takes the third neighbour from whatever the DX register held, so exact sequences are not reproducible from the source alone [I].

### 4.3 Hénon Horseshoe [V, A/HENON.C:4-21]

x' = 1 + y - 1.4x², y' = 0.3x. Fixed constants. 16 points by default, 2 for medium, 1 for small. View x -1.5..1.5, y -1..1.

### 4.4 Yorke [V, A/YORKE.C]

A map of the unit square wrapped on itself:

    x' = x + w1 + (eps/2pi)·T1(x,y)   mod 1
    y' = y + w2 + (eps/2pi)·T2(x,y)   mod 1
    Tn = An10·sin 2pi(x+Bn10) + An01·sin 2pi(y+Bn01) + An11·sin 2pi(x+y+Bn11) + An1m·sin 2pi(x-y+Bn1m)

| | 10 | 01 | 11 | 1m |
|---|---|---|---|---|
| A1 | -0.26813663648754 | -0.91067559396390 | 0.31172026382793 | -0.04003977835470 |
| B1 | 0.98546084298505 | 0.50446045609351 | 0.94707472523078 | 0.23350105508507 |
| A2 | 0.08818611671542 | -0.56502889980448 | 0.16299548727086 | -0.80398881978155 |
| B2 | 0.99030722865609 | 0.33630697012268 | 0.29804921230971 | 0.15506467277737 |

eps is "chaoticity", 0..4, default 0.5. w1, w2 are the shifts.

**Preset shifts (A/ATTR_2.C:785-829).** `n` steps through them:

| Step | w1 | w2 | eps |
|---|---|---|---|
| Start, and Reset | 0.48566516831488 | 0.90519373301868 | 0.5 |
| 1 | 0.42 | 0.3 | 0.6 |
| 2 | 0.3356 | 0.4160 | 0.6 |
| 3 | 0.38051254310267 | 0.83337639800084 | 0.75 |
| 4 | 0.45921779763739 | 0.53968253968254 | 0.5 |
| 5 on | random | random | unchanged |

*The manual says the first five presses give presets. From the starting state it is four.* The random shifts lie in 0..0.5, not 0..1 as the manual says, because the generator's result is a signed number whose sign is dropped [I].

**World shape** (`w`): Torus; Klein (x flips to 1-x when y wraps an odd number of times); Projective (y also flips when x wraps an odd number of times).

4 points by default (2x2), 64 for large. Few points and a slow drift mean the picture ripples into place; the manual suggests slowing it with the comma key and cycling the palette, to watch the ripples start.

### 4.5 The logistic family [V, A/LOGISTIC.C]

x' = r·x(1-x), start 0.217.

**Map** (r across, 0..3.999; x up). It sweeps left to right one column at a time and **never stops**. The first sweep, at Low accuracy, skips 1 value and plots 14. Later sweeps carry on from where each column left off and plot 19 more. Colour is set by the iterate number, mod 10, so a period-2 or period-5 window keeps clean separate colours, while chaos turns to confetti. At Medium and High, early sweeps erase the previous dots first (2 and 9 sweeps), so transients vanish. At Low nothing is erased. Accuracy sets 1/16, 20/50 or 50/150 for the first sweep's skip and stop.

**Pulse** (r default 3.8): x against time as a zigzag, 7 pixels per step, wrapping through three strips like a heart monitor, with a blank gap ahead of the pen. Clicking a point of the Map opens the Pulse for that r; right-click returns.

**Hump**: the cobweb diagram, drawn endlessly over the parabola and diagonal, colour changing at every line.

**Humpspot (0.1..0.9).** Moves the peak of the curve. With s = ln 0.5/ln(humpspot):

    x' = [ r·x^s·(1 - x^s) ]^(1/s)

**A caution for the redesign.** The manual offers this as a demonstration of universality: a different hump, the same period doubling. But substituting X = x^s turns it into the ordinary logistic map exactly, whatever s is (confirmed to 1e-15 at 49 points [P]). It is one map in a stretched coordinate, so every bifurcation falls at the same r. It shows nothing about universality. A real demonstration needs a different curve, such as a sine, where the r values move but the Feigenbaum ratio stays.

### 4.6 Sound [V]

| Display | Pitch in Hz |
|---|---|
| Lorenz | 3000·(distance moved)/(1+abs(z)), last point |
| Hénon, both | 100 + abs(1000(y - view bottom) - 800), last point |
| Yorke | 200 + 200y, first point |
| Map | 20 + (height in pixels)²/100 |
| Pulse | 100 + 1000x² |
| Hump | 100 + abs(1000x - 800) |

Slowed right down, period 2 is a two-note trill, period 4 a four-note figure, and chaos a tune that never repeats. The manual urges listening to every attractor this way.

### 4.7 Other controls [V, A/KEYBOARD.C]

`a A`, `b B`, `c C`: chaoticity by 0.1, 0.01, 0.001 (each change clears and restarts). `e`: select or zoom cursor. Click adds a point, right-click removes the newest; up to 80. `o O`: humpspot. `u U`: accuracy. Zoom limits: view width 1..500 for Lorenz, 0.01..1000 for the rest (A/OVER.C:200-269). LOGZOOM, LOGCLASH and others have narrower windows, so by this source they can be loaded but not reached by zooming [I]. The keys stop r at 3.9, while the slider goes to 3.999.

A stamp stores each point's *release time*, so restoring it re-enacts your clicks at the same moments, with a 55 Hz blip as each point enters (A/MAIN.C:363-412).

### 4.8 Presets

**File format, `.SAP` [V]** (A/FILES.C:151-603): text with `Type:` then fields by type. `Window:` is (low corner) (high corner).

| File | Type | Settings | Window | As the 1.1 loader treats it |
|---|---|---|---|---|
| BIKESEAT | Hénon | chaoticity 1.776, 64 points | default | Point rows lack a release time, so all are ignored and a fresh flock is made. From a fresh start that is 4 points, not 64; the screenshot shows only a few curves [O] |
| RINGS | Hénon | 2.553, flock medium | (0.345043,-0.469965) (0.444562,-0.403619) | as saved |
| TRUMPETS | Yorke | eps 2, Klein, shifts 0.485665, 0.905194, 4 points | unit square | as saved |
| YCURVES | Yorke | eps 3.52, torus, shifts -0.1547, 0.212985 | (0.0513393,0) (1.05134,1) | its single point is ignored |
| LZCENT | Lorenz | 7 points, dt 0.1, view z, no airplanes | (-4.10494,-4.54944,-3.00461) (3.52065,4.32583,70) | see below |
| HUMP5 | Hump | r 3.73974 | (3.7161,0.148148) (3.77578,0.986041) | as saved |
| LOG7 | Map | | (3.6731,0.211337) (3.71482,0.969499) | points and skip counts overwritten |
| LOGCLASH | Map | | (3.74035,0.655618) (3.74153,0.657571) | same |
| LOGZOOM | Map | | (3.57055,0.826164) (3.57057,0.826469) | same |
| LOGMOIRE | Map | humpspot 0.892 | (3.44188,0.873139) (3.45412,0.874379) | see below |

- **LZCENT runs on a broken integrator.** The loader sets dt=0.1 but leaves dt/2 and dt/6 at their old values (A/FILES.C:562). In the port, with the startup values left in place, the orbit spirals into the fixed point (-8.485, -8.485, 27) and stops. With all three set correctly it is chaotic [P]. **Not confirmed:** the screenshot (`file_LZCENT.png`) shows one point's trail at accuracy 10, with end points along the smooth arc that small steps would give, but also straight lines fanning from the screen's top-left corner, which I cannot explain. It does not show whether the point comes to rest. Restoring a stamp has the same fault (A/STAMP.C:212). Only two of the seven points are ever released, because all share one release time [I].
- **LOGMOIRE is blank on a fresh start.** The loader sets humpspot but not the flag that uses it. The plain map puts no points in that window; the humpspot map fills every column [P]. The screenshot is indeed blank [O]. It would work if you had visited Yorke or Hénon first [I].

---

## 5. Numbers to check a rebuild against [P]

Computed with the port, in double precision unless stated.

**Mandelbrot count, 50 iterations** (28-bit fixed point and double with limit 8 agree on all of these; limit 7 differs where shown)

| c | Count |
|---|---|
| -2.8+2.25i | 1 |
| 2.8 | 2 (1 with limit 7) |
| 1 | 3 |
| 0.5+0.5i | 5 |
| -1.5+0.1i | 7 |
| 0.26 | 30 |
| -0.75+0.1i | 34 (33 with limit 7) |
| 0.3+0.5i, i, -0.5, -2 | 0 |

**Julia, c=0.3+0.2i, 50 iterations:** 0 gives 0; 1 gives 4; 1.1i gives 6; 1.2+0.3i gives 3.

**Cubic Mandelbrot, UV slice, 20 iterations:** k=0: c=1 gives 3, 0.4+i gives 5, 0.2+1.2i gives 8. k=0.4-0.3i: c=0 gives 0, 0.5+0.5i gives 4, 1 gives 3, 0.2+0.8i gives 4.

**Rudy, 20 iterations:** k=c=0.8 gives 3; 0.2+0.6i gives 13; 0.3+0.3i gives 0. Second form at X=0.2, Y=0.6 gives 17.

**Lorenz from (0.49765, -4.5011, 33.497695), dt 0.01**

| Step | x | y | z |
|---|---|---|---|
| 1 | 0.023278 | -4.469513 | 32.604916 |
| 10 | -2.473392 | -4.056678 | 26.142756 |
| 100 | -6.080555 | -9.182279 | 17.874875 |

Do not compare beyond a few hundred steps: rounding differences grow exponentially.

**Hénon, chaoticity 4.8/pi, from (0.5, 0.1):** after 100 steps (0.4184009133, 0.3554156447).
**Horseshoe from (0,0):** step 3 (1.076, -0.12); step 10 (-1.0461049983, 0.3549415729).
**Yorke, start shifts, eps 0.5, from (0.5,0.5):** torus step 1 (0.9704209833, 0.4035870377), step 3 (0.0340854961, 0.3026803042); Klein step 1 (0.0295790167, 0.4035870377).
**Logistic, r=3.8 from 0.217:** 0.6456618, 0.8693740321, 0.4315387328; step 10 0.2827493158.

**Magnets, Layout 1, lively mode, capture off, whole-number arithmetic**

| Step | Position | Velocity |
|---|---|---|
| 1 | 119, 359 | 101, -132 |
| 10 | 141, 328 | 1063, -1671 |
| 50 | 171, 221 | 1388, 1684 |
| 100 | 223, 235 | -209, -1543 |

---

## 6. Why it held people: what the code suggests [I]

1. **Nothing ever finishes, or finishing is the show.** The logistic map sweeps for ever, the flies never land, the Hénon rings keep surfacing. MANDEL and basins do end, but arrive as a constellation that condenses.
2. **You watch causes, not results.** The bob makes each basin journey in view; the pen draws the pulse; the cobweb shows the arithmetic.
3. **Motion comes in families.** Flocks of near-identical points stay together, then part. That needs no explanation.
4. **Colour encodes order.** Iterate mod 10 makes periodicity visible as clean bands. Palette cycling then makes a still picture flow.
5. **Interruptible at every moment.** Every step polls the input. You act on a half-made picture.
6. **Sound as a second view of the same number.**
7. **History on screen.** Stamps invite wandering, because you can always go back.

## 7. The authors' best points, in brief [M]

- A few lines of code against an endless picture: the paradox is the subject. The interest is all at the boundary between two kinds of fate.
- Julia sets are a catalogue, and the Mandelbrot set is its index. Quadratic Julia sets are whole or dust; cubic ones can be partly broken.
- Think of cubic slices as days of the week: Monday's picture and Tuesday's are cuts through one 4-D object.
- The magnets could equally be planets or charges. Falling through the middle of one is like dropping down a tunnel through the Earth.
- Reversal: the laws run equally well backwards, and only the rounding stops the computer doing so.
- Hénon's picture is what you see if a star's orbit punches through a sheet of glass each time round: ovals for order, scatter for chaos.
- Lorenz's wings: when a point changes ear, the ring of air has reversed its direction of turning.
- Yorke's sixteen constants came from his paper, and he found them by informed trial and error. The authors say any shifts can be made to look good by adjusting chaoticity.
- Things to try: hunt the butterfly in Layout 3; a short trail that waves like a ribbon; Shepherd's Crook at X -0.7452, Y 0.1126, W 0.008, I 300.

## 8. Not determined

- Real speeds. Nothing in the code is timed except the added delay; I have no measurement of a 1991 machine.
- Whether the shipped programs match this source line for line, and so whether every bug above shows in them. LOGMOIRE and BIKESEAT behave as this source predicts [O]. The best remaining tests are: LZCENT watched for a minute; Layout 4 never settling; the magnets' 368-pixel limit.
- ATTRACT's exact image height, and the effect of reading past MANDEL's 2000-entry colour table.
- The exact random sequences (DX register in ATTRACT, compiler library in MAGNETS), so random layouts and Hénon fills can be matched in character but not pixel by pixel.
- I compared the manual's text with the code for the claims noted here, not sentence by sentence. The help files for MAGNETS and ATTRACT were only partly read.
