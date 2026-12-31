# 05. Rendering: prior art, techniques, measurements

Written 2026-12-30. Labels used throughout:

- **[M]** measured on this Mac with `chaos/bench/`, with a correctness check that passed.
- **[P]** published by someone else. I read the source; I did not reproduce the number.
- **[R]** reported second hand (search summary or secondary page). Primary source not opened.
- **[E]** my estimate or inference. Not a result.

## 1. Conclusions

1. **Nobody appears to have filled the whole gap** (section 2.4), but each single part has been done, some of it very well and some of it this month. Deep Mandelbrot zoom in WebGPU is **not** a novelty.
2. **Points are cheap.** An attractor can receive 6 to 10 billion splats per second at 1440p on this M4 [M]. Points spread evenly over the whole screen fall to 0.86 billion [M]. Plan on the lower figure.
3. **Deep zoom is not cheap.** Plain f32 perturbation runs at 54 to 55 billion iterations/s [M], which is only about 245 iterations per pixel per frame at 1440p60. Real views at the four test locations average 2,500 to 29,000. Reprojection and progressive refinement are therefore the core of the design, not an optimisation.
4. **WebGPU 64-bit atomic min/max has shipped** (Chrome 157 to 160 notes, 15 December 2026 [P]) and works on this M4 in stable Chrome 159 [M]. It gives correct nearest-point depth plus a payload in one pass. Chrome only, so it needs a fallback.
5. **The biggest technical risk is a GPU timeout.** I lost the WebGPU device twice through over-long compute passes. Every long job must be split.

## 2. Prior art

I read documentation, source notes and licences. I did not run these works, so "excellent" describes the documented capability and is not a visual verdict. **Someone should look at the top five on the target display before design is fixed.**

### 2.1 Deep zoom

| Work | Excellent | Missing for our purpose | Licence |
|---|---|---|---|
| [Fraktaler-3](https://fraktaler.mathr.co.uk/) 3.1 (Dec 2025) | Reference-quality hybrid escape-time zooming, BLA and rebasing, CPU and OpenCL, EXR export. Has a web build | Its own page says the web build is significantly slower than native and needs SharedArrayBuffer. Expert interface | AGPL-3.0 [P] |
| [Kalles Fraktaler 2+](https://mathr.co.uk/kf/kf.html) | The long-standing deep-zoom video tool | Superseded by Fraktaler-3; desktop | AGPL-3.0+ [P] |
| [Imagina](https://github.com/5E-324/Imagina) | Describes itself as one of the fastest renderers | Desktop; being rewritten | AGPL-3.0 [P] |
| [deep-mandelbrot](https://github.com/munrocket/deep-mandelbrot) (updated 29 Dec 2026) | **Technical leader in the browser**: WebGPU, claims beyond 1e-500, linear and quadratic skip tables, automatic nucleus finding, tests against a CPU oracle | Explorer, not an experience; one subject | GPL-3.0 [P] |
| [Mandel Zoom Abyss](https://github.com/voich2014/mandel_zoom_abyss) (Dec 2026) | **Closest to "awe"**: 312 guided dives to 10^69.4, look-ahead rendering, claims 60 fps at 2560x1600 on the author's PC | One subject; mostly watched, not played | MIT [P] |
| [Mandelbrot Odyssey](https://github.com/yahyabmo/the-mandelbrot-set) (Nov 2026) | **Closest to the brief's teaching aim**: eight-chapter story, live Julia lens, orbits, sound, 10^300 | Local install, WebGL2, escape-time sets and Buddhabrot only | MIT [P] |
| [mandelbrot-webgpu](https://github.com/Desarso/mandelbrot-webgpu) | Arbitrary-precision reference orbit computed on the GPU; clear explanations | One subject | GPL-3.0 [P] |
| [DeepGPU Zoomer](https://github.com/byronbuzz/DeepGPU-Zoomer), [Fractious](https://github.com/rowan-m/fractious) | Clean worker plus WebGPU designs | Explorer only | GPL-3.0; none found |
| [zoomasm](https://mathr.co.uk/web/zoomasm.html) | Builds zoom video from exponential-map keyframes, the right model for continuous zoom | Offline | not checked |

Deep-zoom video makers: a 10^10000, 46-minute zoom is described as the deepest at an undated point on kottke.org [R]. I could not establish which software the Maths Town channel uses, nor a current record. Do not quote one.

### 2.2 Attractors, flames and particles

| Work | Excellent | Missing | Licence |
|---|---|---|---|
| [Ricky Reusser's notebooks](https://rreusser.github.io/notebooks/strange-attractors-in-webgpu/) | Best-explained WebGPU mathematics on the web: attractors, [magnetic pendulum](https://rreusser.github.io/notebooks/chaotic-magnetic-pendulum-webgpu/) with adaptive RK4(5), double-pendulum map | Separate articles, not one world | MIT [P] |
| [Draradech de Jong](https://draradech.github.io/deJong/help.html) | Compute splatting that sizes its work to a GPU time budget. Copy the idea | One 2D map | none found |
| [wrong-nebula/attractors](https://github.com/wrong-nebula/attractors) | 244 attractors in WebGPU | Gallery | none found |
| [flam3](https://github.com/scottdraves/flam3), [Apophysis 7X](https://github.com/xyrus02/apophysis-7x) | Origin of log-density flame rendering ([paper](https://flam3.com/flame_draves.pdf)) | Offline | GPL-3.0 [P] |
| [JWildfire](https://github.com/thargor6/JWildfire) | About 500 variations on GPU | Expert desktop tool | LGPL-2.1+ [P] |
| [Chaotica](https://chaoticafractals.com/) | Production flame renderer, HDR curves, GPU [R] | Offline | Proprietary [R] |
| [Loopa](https://flathub.org/apps/rs.ilijaruzic.loopa) | 90+ continuous systems and 35+ maps [P] | Linux desktop | not checked |

### 2.3 Automata, landscapes, scene, film, museums

| Work | Excellent | Missing | Licence |
|---|---|---|---|
| [Lenia](https://chakazul.github.io/lenia.html) | The canonical continuous automaton, with WebGL and JavaScript demos | Research presentation | MIT [P] |
| [Pandora](https://pajouheshgar.github.io/blog/posts/pandora-artificial-life) | Particle Lenia in WebGPU, up to millions of particles | One system | none found |
| [Growing Neural CA](https://distill.pub/2020/growing-ca/) | About 8,000 parameters, regenerates when damaged | One idea | not checked |
| [fractbox](https://github.com/fractbox/fractbox-engine) | 3D distance-estimated fractals, plain ES modules, no build step | 3D fractals only | MIT [P] |
| [webgpu-sky-atmosphere](https://github.com/JolifantoBambla/webgpu-sky-atmosphere), [three-geospatial](https://github.com/takram-design-engineering/three-geospatial) | Usable atmosphere code | Components | MIT [P] |
| [Elevated](https://www.pouet.net/prod.php?which=52938) (2009), [Hartverdrahtet](https://www.pouet.net/prod.php?which=59086) (2012) | First-placed 4k intros: the standard for authored pacing in tiny code | Not interactive | not stated |
| Shadertoy | Vast technique library | Fragments | CC BY-NC-SA 3.0 by default [R]: **do not copy code** |
| Film: Guardians of the Galaxy Vol. 2, Doctor Strange, Annihilation | Fractal worlds treated as places with scale and light [R] | Offline | n/a |
| [Wild Dynamics](https://wild-dynamics.math.cnrs.fr/) (CNRS, 2026) | Physical controller driving real-time chaotic systems; one work turns trajectories into water-organ sound | Venue installation | n/a |

**The original.** [rudyrucker/chaos](https://github.com/rudyrucker/chaos) holds the 1991 source, manual and executables. It runs in DOSBox. Its `SourceReadMe.txt` says GNU GPL version 3, so ported code would carry that licence. Its own notes list higher display resolution as the main outstanding upgrade. I found no browser port or successor covering its six modules; a negative search is weak evidence.

### 2.4 The gap

I found single-subject explorers, technical notebooks and expert tools. I found **no** work that puts all six subjects of the 1991 program into one instantly playable, cinematic, GPU-native place, in which:

- the subjects are **visibly the same mathematics** (a Mandelbrot location opens its Julia set, the real axis becomes the logistic map, a pendulum's basin map is the ground the pendulum swings over);
- the picture is held to a stated numerical check, and says when it is approximate;
- it runs on a phone as well as a desktop.

Depth alone, attractor count alone and Lenia alone are already taken. The claim to make is the combination, and it should be worded as "we found none".

## 3. Measurements

### 3.1 Conditions

Mac mini, Apple M4, 10 GPU cores, 24 GB, macOS 27.2.1, Chrome 159.0.8154.113 headless with adapter `apple / metal-3` (not a software fallback). Times are GPU timestamps and agree with wall clock to within about 1 ms on short runs and 4 ms on the longest.

GPU utilisation before the runs quoted here read 0 to 3 per cent, except one `fields` run that read up to 14. The **CPU** was busy: another agent's software-rendered headless Chrome processes at about 100 per cent each, and other programs. I sampled utilisation before and after runs, not during them.

### 3.2 Results

| Test | Result [M] | Correctness check |
|---|---|---|
| de Jong map, iterate only | 23.0 G points/s | One step matches CPU float64 to 2.7e-7 |
| de Jong + 1 atomic splat, 1440p | **5.9 to 9.9 G points/s** (median of each of 4 runs) | All 704,643,072 points accounted for; density matches a CPU orbit (total variation 0.0013, CPU against CPU 0.0017) |
| Same, 5120x2880 | 9.9 to 10.0 G points/s | All points accounted for |
| de Jong + 3 atomics (colour) | 3.2 to 3.3 G points/s | All points accounted for |
| Lorenz, RK4, 3D projection + splat | 10.0 G points/s | One step matches CPU to 9.9e-7 |
| Lorenz + 64-bit depth and payload | 6.7 to 9.9 G points/s | Separate scatter test equals CPU exactly |
| **Uniform random splat, 1440p (worst case)** | **0.86 G points/s** | Histogram equals CPU exactly |
| Log-density tone map, 1440p | 0.33 to 0.36 ms | Sample value correct |
| Magnetic pendulum, RK4, 1440p, 600 steps | 13.3 G steps/s, 166 ms per full map | Basin matches CPU at 2,000 of 2,000 pixels |
| Lenia, direct kernel R=13 (516 taps) | 512²: 1.0 to 1.2 ms; 1024²: 4.1 ms | Maximum error 5e-7 over 3,000 cells |

The de Jong figure is bimodal at 1440p (about 6 or about 10) and I do not know why. The attractors light only 275,000 to 430,000 pixels, so their counters probably stay in cache [E]; the random test shows the cost when they do not.

For scale, a [public atomics benchmark](https://github.com/PWhiddy/webgpu-atomics-benchmark) lists 20 billion/s on an M1 Max [P], so 10 billion here is plausible.

### 3.3 Perturbation

Locations are nuclei computed by the bench, not quoted coordinates. Span is the view height.

| Location | Span | Period | Mean iterations per pixel | f32 + rebase | f32 + BLA | floatexp + rebase |
|---|---|---|---|---|---|---|
| A, 1440p | 3.0e-16 | 651 | 2,544 | **54.4 G/s**, 172 ms | 45.2 G/s, 207 ms | 21.0 G/s, 446 ms |
| B, 1440p | 4.6e-26 | 1,185 | 5,413 | 55.4 G/s, 360 ms | **103 G/s**, 194 ms | 21.4 G/s, 934 ms |
| C, 720p | 3.0e-88 | 4,567 | 28,967 | impossible | not built | 18.6 G/s, 1,434 ms |
| D, 720p | 2.6e-8 | 5,240 | about 27,980 | 17.4 G/s, 1,482 ms | 5.4 G/s, 4,790 ms | 6.7 G/s, 3,826 ms |

G/s means billions of *effective* iterations per second; for BLA this includes skipped ones. The ceiling, plain z² + c with no divergence, is 170 G/s.

What this shows:

- **BLA is not always a win.** It gained 1.9x at B, lost slightly at A and lost 3.2x at D. deep-mandelbrot's published selector also avoids it for shallow or low-iteration views [P]. My version is unoptimised.
- **Divergence is expensive.** D has 3.9 per cent interior pixels and drops to a third of the rate of A and B. Interior detection and compaction of live pixels should help [E].
- **BigInt is enough for reference orbits here.** 4,567 iterations at 460 bits took 3.6 ms. A WASM big-number library is not needed at first; much deeper, longer orbits are unmeasured.

**Accuracy.** Counts were compared with direct BigInt iteration at 120 random pixels per case. The same algorithm in CPU float64 matched **every** time. On the GPU:

| Case | Exact count | Within the counts found inside half a pixel |
|---|---|---|
| A, three methods | 93 to 98% | 99% |
| B, three methods | 83 to 97% | 98 to 100% |
| D, three methods | 85 to 88% | 99 to 100% |
| C, floatexp | **37%** | 97.5% |

So f32 shows the right structure displaced by a fraction of a pixel. That is acceptable for pictures. It is **not** acceptable to print an iteration count from the GPU as exact, particularly at C.

### 3.4 What went wrong, because it will happen again

- **Two device losses** (`kIOGPUCommandBufferCallbackErrorTimeout`) from over-long passes. I did not measure the exact limit.
- **Rows silently skipped.** A band height not divisible by the workgroup size left 2.2 per cent of A uncomputed. The figure looked normal; the "all pixels ran" check caught it.
- **floatexp needs more than a scaled delta.** `d*d` must carry its own exponent, and when the reference is exactly zero its term must not set the shared exponent. Both errors turned C into solid interior and were **invisible at A and B**.
- My first pass mark for accuracy was 97 per cent over a 3x3 probe. I widened the probe to 5x5 while investigating and briefly relaxed the mark to 95; after the row bug was fixed all cases pass at 97.
- Two development runs took 65 and 70 seconds, over the one-minute limit, mostly in CPU checks. Final runs take 3 to 31 seconds. Earlier and failed runs are kept in `bench/results/superseded/`.

Run from `chaos/bench/`: `node run.mjs attractor`, `node run.mjs fields`, `node run.mjs perturb set=AB` (then `set=C`, `set=D`).

## 4. Techniques

### 4.1 Deep Mandelbrot

- **Perturbation with rebasing.** One high-precision reference, small per-pixel deltas. Reset the reference index when the full value becomes smaller than the delta. This avoids glitches instead of repairing them, and needs one reference for the Mandelbrot set ([Heiland-Allen](https://mathr.co.uk/blog/2022-02-21_deep_zoom_theory_and_practice_again.html) [P]).
- **Bilinear approximation.** A table of merged linear steps, about 2M entries for M iterations [P]. He describes the radius formula as "a bit handwavy", so test it against no-BLA images.
- **Number formats.** f32 deltas worked at 4.6e-26 [M]. f32's smallest normal value is about 1.2e-38, so switch to floatexp near 1e-30 [E]. Measured cost is 2.6x.
- **Reference choice.** Prefer a periodic nucleus: the orbit closes, stays short, and serves neighbouring views.
- **Colour.** Smooth count, distance estimate and a normal from the derivative give embossed relief with real lights. Carrying the derivative raises cost by perhaps 1.5 to 2x [E].
- **Continuous zoom.** Render keyframes ahead of the camera at 2x scale steps, blend and reproject between them, and refine when still. Abyss reports look-ahead rendering [P] and zoomasm uses exponential-map keyframes [P]. At B, one 1440p keyframe costs 194 ms [M], so one doubling per second would take about 20 per cent of the GPU [E].

### 4.2 Point clouds as light

- Keep walkers in a storage buffer, iterate many steps per dispatch, splat with `atomicAdd`, then resolve with a log-density map. Log density, colour by structure and gamma are the flame method [P].
- Colour: one atomic for density plus colour from a second, sparser pass should cost less than three atomics for every point [E]; three atomics run at 3.2 G/s against 5.9 to 9.9 for one [M].
- **Counter overflow.** A u32 wraps at 4.29 billion. Fold into an f32 history buffer and clear each frame.
- **Depth and shadow.** Use 64-bit atomic max where available; otherwise two passes with 32-bit depth. For volumetric light, splat into a coarse 3D grid and march it towards the light. Not measured.
- Published desktop context: up to 144.7 billion points/s on an RTX 3090 ([Schütz et al.](https://arxiv.org/abs/2204.01287) [P]). That is stored point data on a much larger GPU, so not comparable directly.

### 4.3 Basins and flow maps

600 fixed steps per pixel at 1440p costs 166 ms [M]. Spread a new map over about 20 frames [E], or run at quarter resolution while a magnet is dragged and refine on release. Halving the step changed 0.1 per cent of sampled basins [M], so the step is adequate for this configuration only. Adaptive RK4(5) is the published alternative (Reusser).

### 4.4 Automata

- Multi-state rules: trivial cost beside everything here [E].
- Lenia: direct convolution is enough at R=13 [M]. Cost grows with R², so R=40 at 1024² would take roughly 40 ms [E]; use FFT above about R=20 [E]. WebGPU has no built-in FFT.
- Neural CA: small enough to ship as a static file; storing cells as f16 would help where supported [E].

### 4.5 Terrain, planets, clouds

- The honest successor to "Fractal Forgeries" is spectral or midpoint noise **plus erosion**, with the exponent exposed as a control. Uneroded noise looks synthetic.
- Atmosphere: Hillaire's look-up-table method separates cost from screen resolution ([slides](https://blog.selfshadow.com/publications/s2020-shading-course/hillaire/s2020_pbs_hillaire_slides.pdf) [R]), with MIT WebGPU code available. [Bruneton's version](https://ebruneton.github.io/precomputed_atmospheric_scattering/) is the documented reference.
- Clouds: quarter-resolution ray-march with temporal reprojection, 3 to 6 ms [E]. I found no trustworthy Apple timing. **This is the least certain budget here.**

### 4.6 Image quality and colour

- Jitter and accumulate when still; reproject when moving. Attractors anti-alias themselves through jittered splats.
- Blend palettes in [OKLab](https://bottosson.github.io/posts/oklab/) (public domain or MIT [P]). Keep a monotonic-lightness palette as the scientific default.
- Render linear in `rgba16float`, tone map last, dither to avoid banding.
- HDR: `toneMapping: { mode: 'extended' }` plus `display-p3`. Design SDR first. **Not tested here**: headless Chrome reports no HDR and no P3.

## 5. Platform status, 30 December 2026

Sources: [gpuweb status page](https://github.com/gpuweb/gpuweb/wiki/Implementation-Status), [MDN compatibility data](https://github.com/mdn/browser-compat-data), Chrome and Safari release notes [P].

| | Chrome 159 | Safari 27.3 (macOS, iOS) | Firefox 162 |
|---|---|---|---|
| WebGPU | Mac, Windows x86/x64, ChromeOS; Android 12+ on ARM, Qualcomm and Intel GPUs; Linux on some GPUs | On by default since 26 | Windows; Apple silicon Mac. Not Linux or Android stable |
| shader-f16 | Yes | Yes (26) | No |
| timestamp-query | Yes | Yes (26) | No |
| subgroups | Yes | **Only from 27.3, 14 December 2026** | No |
| 64-bit atomic min/max | New in 157 to 160 notes; present here [M] | Not listed | Not listed |
| HDR canvas tone mapping | Yes (129) | **Sources conflict** | No |

- **Safari HDR.** MDN says unsupported. WebKit's bug is marked fixed, and its source enables WebGPU HDR by default on builds with HDR display support. A 2025 comment said macOS accepted the setting without showing HDR. Test on real devices.
- Safari 27.3 fixed two WebGPU miscompilations that silently produced wrong compute results. Older Safari versions still have them, so **ship a start-up self-test**.
- Safari on this Mac is 27.2, so it lacks subgroups. I could not test Safari, and the Firefox test build returned no adapter when headless.
- Baseline: core WebGPU only. Treat f16, subgroups, 64-bit atomics, timestamps and HDR as optional. Provide a still or video fallback where WebGPU is absent.

**Cloudflare Pages** [P]: 25 MiB per file; 20,000 files on the free plan; 100 header rules in `_headers`. SharedArrayBuffer needs cross-origin isolation headers, which `_headers` can set. The design below avoids needing it.

## 6. Budgets

Target: M4, 1440p internal resolution, 60 fps, 16.7 ms. The 5K display has four times as many pixels, so upscale.

| Item | Budget | Basis |
|---|---|---|
| Attractor splats | 8 ms: 47 to 80 million points | [M] rate, derived |
| Same, screen-filling worst case | 8 ms: about 7 million points | [M] rate, derived |
| Log-density resolve | 0.4 ms | [M] |
| Bloom, tone map, dither | 1.5 ms | [E] |
| Mandelbrot refinement | 8 ms: about 120 f32 iterations per pixel | [M] rate, derived |
| Pendulum basin | 8 ms: about 29 steps per pixel | [M] rate, derived |
| Lenia 1024², R=13 | 4.1 ms per step | [M] |
| Atmosphere | 1 ms | [E] |
| Clouds | 3 to 6 ms | [E] |
| Phone | One tenth of the M4 work, 720p internal, 30 to 60 fps | [E], no phone tested |

## 7. Recommended architecture

1. **One WebGPU device, one frame scheduler, plain ES modules.** Each subject is a module with `init`, `step(budgetMs)`, `draw`, `selfTest` and `dispose`.
2. **Budgeted work.** Every long computation is a resumable queue of small tiles. Aim for no pass above 8 ms, sized from timestamps or, without them, `onSubmittedWorkDone`.
3. **One shared light pipeline.** Every subject writes linear HDR radiance; history, bloom, tone mapping, palette and output are common. This is what makes six subjects look like one work.
4. **Mandelbrot engine.** Reference orbit and skip table in a worker using BigInt; per-view choice between f32, f32 + BLA and floatexp; tiles, keyframes ahead of the camera, reprojection.
5. **Point engine.** Persistent walkers, atomic density, f32 history, optional 64-bit depth.
6. **Field engine.** One compute kernel shape for basins, automata and Lenia.
7. **Quality tiers chosen by a one-second measurement**, not by device name.
8. **Honesty layer.** Run each `selfTest` against stored CPU references at start-up. Show depth, precision mode and "refining" state. Printed numbers come from CPU arithmetic.
9. **Clean-room code.** The strongest deep-zoom projects are GPL or AGPL. Learn from papers and articles; copy only MIT or public-domain code, with credit.

## 8. Top technical risks

| Risk | Evidence | Mitigation |
|---|---|---|
| GPU timeout loses the device and blanks the page | Happened twice [M] | Small passes; recovery from `device.lost`; test by forcing a loss |
| Deep zoom stutters | 172 to 934 ms per 1440p frame at A and B [M] | Keyframes and reprojection; curated paths with precomputed references; build this prototype **first** |
| Plausible wrong pictures | Two floatexp errors looked fine at shallow depth [M] | BigInt comparison at several depths in the test suite, including beyond 1e-38 |
| Safari and phone behaviour unknown | Untested here | Real iPhone and Safari 27.3 in week one |
| HDR differs by browser | Conflicting sources | SDR is the master; HDR is an enhancement |
| Clouds and terrain exceed budget or look generic | Budget is [E] | Prototype second; cut clouds before cutting frame rate |
| Licence contamination | GPL, AGPL and non-commercial sources dominate | Keep a provenance log for every shader |

## 9. Not established

- Any performance on a phone, Safari or Firefox.
- HDR or P3 output on a real display.
- BLA with floatexp, FFT Lenia, volumetric shadows, clouds or erosion timings.
- Sustained thermal behaviour: all runs were bursts.
- How the leading prior works look and feel in use.
