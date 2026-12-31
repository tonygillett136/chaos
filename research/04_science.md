# 04. The science of chaos, fractals and complexity since 1991

Research for a modern browser (WebGPU, Apple M4) successor to *James Gleick's CHAOS: The Software*. Checked 30 December 2026.

## 0. How to read this

Every claim carries a tag. The tag says what was actually read.

| Tag | Meaning |
|---|---|
| **[V-text]** | Verified. I opened the primary source and read the passage or table that supports the claim |
| **[V-abs]** | Verified against the primary source's own abstract only. The body was not read |
| **[C]** | Verified by computation. I ran it for this report (float64 unless stated) |
| **[R]** | Reported. Secondary source, bibliographic record only, or a primary source I could not open |
| **[I]** | Inferred. My judgement, standard textbook knowledge I did not re-source, or a design estimate |

Scores are out of 5 and are my judgement [I]. **Awe**: does a stranger stop walking. **Honesty**: can the live version be true, not merely suggestive. **Feasibility**: on an M4 in a browser.

Nothing here has been built or timed in WebGPU. Every performance statement is an operation count or an expectation [I].

---

## 1. The answer

**Through-line: you cannot know the path, but you can know the shape, the horizon and the handle.**

- **Shape**: the attractor, the basin boundary and the statistics are reproducible even when no path is.
- **Horizon**: how long a forecast lasts is itself a number you can measure.
- **Handle**: the sensitivity that ruins prediction is what lets a whisper steer.

Gleick's 1987 story is mostly about losing the path. The 35 years since are largely about gaining the other three [I]. One gesture should carry the whole product: **the nudge**. In every module the visitor makes the smallest possible change and watches what it does.

**Five ideas that would be groundbreaking in a public interactive** (detail in section 5):

1. **Unstir.** Chaos run backwards *exactly*, then ruined by one flipped bit.
2. **Two Butterflies.** The ordinary butterfly effect, where better data buys time, beside Lorenz's stronger 1969 version, where it can stop buying any.
3. **Teach It Weather.** A small machine learns chaos live in the page, forecasts, fails on schedule, and still gets the climate right.
4. **The Whisper.** Hold chaos still, or cross space, using nudges too small to see.
5. **The Quantum Hush.** The same billiard, classical and quantum. One forgets everything; the other keeps scars. This is the stretch goal.

**Three currency warnings**, all from late 2026:

- A machine-checked proof that the **Mandelbrot set is locally connected (MLC)** appeared on 25 December 2026. "MLC is open" may already be wrong, and "MLC is proved" is not yet safe to say plainly. See 3.1.
- **Hyperion**, the textbook tumbling moon, may not be tumbling chaotically at all (2024). See 3.5.
- **"AI weather models have no butterfly effect"** is now contested in both directions (2023 to 2026). See 3.4.

---

## 2. Two engineering facts that decide the honesty of everything

### 2.1 Chaos plus float32 means trajectories are never test data
WGSL has no 64-bit float type; its concrete floats are f32 and optional f16 [V-text, W3C WGSL]. I integrated Lorenz with the same RK4 step (0.005) in f32 and f64 from four identical starting points. They separated by 1 unit at t = 17.3, 13.0, 11.6 and 12.6. Even f64 against f64 at half the step separated at t = 13.3 to 21.1 [C].

Consequences:
- **Test invariants, never paths**: exponents, dimensions, histograms, conserved quantities, symmetries.
- Two users on different GPUs will see different futures. **Say so on screen.** It is the subject, not a defect.
- For anything called "a result", use f64 in a CPU worker or double-single arithmetic in WGSL.

### 2.2 Integers are exact on every GPU
Integer arithmetic modulo 2^32 has no rounding, so an invertible integer map can be run backwards perfectly. This makes idea 1 possible, and gives bit-identical results on every machine. A trap I hit is recorded in 5.1.

---

## 3. Candidates

### 3.1 Complex dynamics: Mandelbrot and Julia

**Established**
- The boundary of the Mandelbrot set has Hausdorff dimension 2. Shishikura, preprint 1991, *Annals* 147 (1998) 225, doi:10.2307/121009 [V-abs].
- Some quadratic Julia sets have positive area. Buff and Chéritat, *Annals* 176 (2012) 673, doi:10.4007/annals.2012.176.2.1 [V-abs].
- MLC holds at Feigenbaum (bounded-type infinitely renormalisable) parameters. Dudko and Lyubich, arXiv:2309.02107 [V-abs]; *Publ. Math. IHÉS* 2026 [R]. Kahn, Kapiamba and Lyubich extended it to a further class in June 2026, arXiv:2606.27272 [V-abs].

**MLC, status at 30 December 2026: handle with care**
- Manvir Jaswal posted a preprint (Hexagon 2612.06189) claiming MLC, zero boundary area and density of hyperbolicity [V-abs]. MathWorld says it "remains under review" [R].
- Kaarel Kurik posted a Lean 4 formalisation on 25 December 2026, github.com/KaarelKurik/mandelbrot-mlc [V-text]. I read the formal statement. It says, using only Mathlib's own definitions, that the set of c with bounded critical orbit is a locally connected space, which **is** the conjecture [V-text].
- The Palomar registry lists it as registered, entry PALOMAR-2026-12-25-000167 [V-text]. The repository reports that Lean's kernel and two independent checkers accept it [R]. **I did not rebuild or re-run the proof.**
- The registry entry says the proofs and formal statements "were written by AI agents. No human expert has reviewed them" [V-text]. The repository says the same of itself.
- On 27 to 29 December it added claims of zero boundary area and density of hyperbolicity [V-text that it claims this].
- Suggested wording: *"Conjectured in the 1980s. A computer-checked proof was announced in December 2026; mathematicians are still digesting it."* **Keep this in one editable string and recheck before launch.**

**Misstatements to avoid**
- "The boundary is two-dimensional, so it has area." Dimension 2 does not imply positive area.
- "The Mandelbrot set is self-similar." It is not exactly so; small copies carry different decorations.
- "Infinite zoom." It is limited by precision and patience. Show the digit count.

**Demonstration.** *10 seconds*: fall into the set, and never stop. A counter converts depth into physical scale. *Expert*: a live Julia set tied to the cursor, external rays, the period of each bulb, distance estimate, and the reference orbit drawn on top.

**Compute**
- Perturbation [V-text, Heiland-Allen, mathr.co.uk, 2021]: compute one high-precision reference orbit Z on the CPU, and per pixel iterate `z -> 2Zz + z^2 + c` in low precision.
- **Rebasing** (credited to Zhuoran, December 2021): when Z+z nears 0, reset the reference index to the start. One reference then suffices and glitches are avoided instead of patched [V-text, mathr 2022].
- **Bilinear approximation**: skip l steps by `z -> Az + Bc` while |z| < r. Merge neighbours with `A = Ay*Ax`, `B = Ay*Bx + By`, `r = min(rx, max(0, (ry - |Bx||c|)/|Ax|))`. The table has about 2M entries for M iterations [V-text]. The author calls the radius "a bit handwavy", so validate against direct iteration.
- f32 deltas underflow near 1e-38 [V-text], so deep zoom needs rescaling or a separate exponent. This is the main engineering risk.

**Fit**: module 1. **Awe 5, Honesty 5, Feasibility 4.**

### 3.2 Basins: magnets, Newton, Wada, riddled basins

**Established**
- Final-state sensitivity: the uncertain fraction scales as f ~ eps^alpha, and the boundary dimension is D - alpha. Grebogi, McDonald, Ott and Yorke, *Phys. Lett. A* 99 (1983) 415 [R]. It predates 1991 but was never made playable [I].
- Wada basins: three or more basins sharing one boundary. A fast test is that a Wada boundary does not change when basins are merged. Daza, Wagemakers and Sanjuán, arXiv:1803.03480 [V-abs].
- Riddled basins: positive measure, but containing no open set. Alexander, Yorke, You and Kan, *IJBC* 2 (1992) 795 [V-abs].
- Basin entropy: a single number for final-state unpredictability, arXiv:2212.14228 [V-abs].

**Misstatements**: "Fractal basin means the motion is chaotic for ever." The damped magnet pendulum always stops; its chaos is transient. "Better measurement fixes it": see the test below.

**Demonstration.** *10 seconds*: drop the pendulum, guess the magnet, and be wrong. Then the basin map develops behind it like a photograph. *Expert*: a "precision" slider. **At alpha = 0.6, measuring ten times better cuts wrong guesses only about fourfold.** Also a merge-two-colours button that tests Wada in front of you.

**Compute.** One initial condition per pixel, embarrassingly parallel. Damped pendulum: `x'' = -k x - g x' + sum (m_i - x)/(|m_i - x|^2 + h^2)^1.5`. I measured (k = 0.5, g = 0.2, h = 0.3, magnets at radius 1.5) alpha of about 0.60, from 12,000 samples, so the last digit is soft [C]. Newton for z^3 - 1: alpha = 0.556 over the window |x|,|y| < 1.5, from 2 million samples [C]. Spread the work over frames.

**Fit**: module 2. **Awe 4, Honesty 5, Feasibility 5.**

### 3.3 Pendulums, exponents and coherent structures

**Established**
- A real double pendulum had a measured exponent of 7.5 ± 1.5 per second, and 7.9 ± 0.4 in simulation. Shinbrot, Grebogi, Wisdom and Yorke, *Am. J. Phys.* 60 (1992) 491 [V-abs]. **That is for their apparatus.** An ideal pendulum with 1 m arms and equal masses gives about 0.9 to 1.4 per second for the starts I tried, and about 0 for a small swing [C].
- Behind sensitive tracer paths lies a robust skeleton of material surfaces, the Lagrangian coherent structures (LCS). Haller, *Annu. Rev. Fluid Mech.* 47 (2015) 137 [V-abs].
- Real use: transient attracting profiles, computed from one velocity snapshot, attracted drifters and manikins in three ocean experiments. Serra et al., *Nat. Commun.* 11 (2020) 2525 [V-abs].

**Misstatements**: "FTLE ridges *are* LCS." FTLE ridges are a useful diagnostic; Haller's review separates diagnostics from the mathematical definitions. "Double pendulums are always chaotic": small swings are not.

**Demonstration.** *10 seconds*: stir a fluid with a finger and release a thousand rubber ducks. They scatter unpredictably, then a glowing line appears that says where they were always going to gather. *Expert*: forward and backward FTLE, integration time, and covariant Lyapunov vectors on the Lorenz attractor.

**Compute.** FTLE = (1/|T|) ln sqrt(lambda_max(F^T F)), with F from neighbouring tracers. Standard test flow: the double gyre (A = 0.1, eps = 0.25, omega = 2*pi/10) [I]. Validate on a linear saddle x' = ax, y' = -ay, where FTLE = a exactly [I].

**Fit**: module 2 for the pendulum; LCS merits a **new "Flow" module**. **Awe 4, Honesty 4, Feasibility 5.**

### 3.4 Attractors, predictability and weather

**Established**
- The Lorenz attractor is real: a rigorous proof by interval arithmetic and normal forms, robust under small parameter changes. Tucker, *Found. Comput. Math.* 2 (2002) 53, doi:10.1007/s002080010018 [V-abs].
- **The classical Hénon attractor (1.4, 0.3) is not known to be strange.** Galias and Tucker found periodic sinks extremely close by, and concluded that if it were a sink, computing trajectories could practically never show it. *Chaos* 25 (2015) 033102 [V-abs]. I found self-published 2026 preprints on its periodic orbits, unvetted [R].
- The **stronger** butterfly effect: Lorenz, *Tellus* 21 (1969) 289 [R]; Palmer, Döring and Seregin, *Nonlinearity* 27 (2014) R123 [R]. In multiscale flow the horizon may stay finite however small the initial error.
- That scenario was shown numerically for a singular shear layer: Thalabard, Bec and Mailybaev, *Commun. Phys.* 3 (2020) 122, arXiv:2004.08908. The mixing layer grows as l = alpha U t with alpha of about 0.029 for both Navier-Stokes and point-vortex regularisations [V-text].
- Shell-model work suggests thermal noise alone could be enough. Bandak et al., arXiv:2401.13881; the authors say "if confirmed for Navier-Stokes" [V-abs].
- Credit: **Ellen Fetter and Margaret Hamilton** did the programming. The 1963 acknowledgements thank Fetter "for handling the many numerical computations". Hamilton preceded and trained her, leaving the project in summer 1961. Sokol, *Quanta*, 20 May 2019 [V-text for the article; the 1963 paper's wording is R, because my copy was a scan without text].

**AI weather and the butterfly effect: genuinely contested**
- An AI model "completely fails" to reproduce fast early error growth. Selz and Craig, *GRL* 50 (2023) e2023GL105747 [V-abs].
- Follow-up on several models: one group showed none of six key characteristics. Another showed some, but the behaviour was physically inconsistent and based on numerical noise, in some models depending on CPU versus GPU. doi:10.1029/2025JH001180 (2026) [V-abs].
- Against: Leung et al., arXiv:2609.39379 (September 2026, preprint), report a real butterfly effect in AI cyclone forecasts, consistent with physical models and seen in about 12% of cyclones [V-abs].
- Useful AI ensembles exist regardless: GenCast beat the ECMWF ensemble on 97.4% of 1,320 targets, arXiv:2312.15796 [V-abs].
- Optimising initial conditions through GraphCast improved forecasts out to about 23 days, for the June 2021 heatwave only, arXiv:2406.05019 [V-abs].

**Misstatements**: "A butterfly *causes* a tornado." The claim is about sensitivity, not cause. "Two weeks is a law of nature": it is an estimate, still argued over. "The Lorenz system is a weather model": it is a drastically truncated convection model.

**Demonstration.** See ideas 2 and 3 in section 5. *10 seconds*: a million points start as one dot, travel together, and tear into a butterfly. A clock counts in Lyapunov times.

**Compute.** RK4 per particle in a storage buffer, additive HDR density. A million particles need of the order of 1e8 floating-point operations a step, which is small for this GPU [I].

**Fit**: module 3. **Awe 5, Honesty 5, Feasibility 5.**

### 3.5 Three bodies, spaceflight and the solar system

**Established**
- The figure eight: found numerically by Moore, *PRL* 70 (1993) 3675 [R]; proved to exist by Chenciner and Montgomery, *Annals* 152 (2000) 881 [V-abs].
- Thirteen new orbits in 2013, Šuvakov and Dmitrašinović, *PRL* 110, 114301 [V-text]; 695 families in 2017, Li and Liao, arXiv:1705.00527 [V-abs]; **10,059 new three-dimensional orbits, 1,996 linearly stable, including 21 choreographies and 273 "piano-trio" orbits**, Li and Liao, arXiv:2508.08568, *Sci. China* 69 (2026) 119515 [V-abs].
- Li and Liao also found that at least seven of the 2013 orbits drift away over long times, arXiv:1312.6796 [V-abs]. Offer that as an expert exercise.
- Regular islands exist within three-body chaos: Trani et al., *A&A* 689 (2024) A24 [V-abs].
- Tubes between Lagrange points give low-energy routes: Koon, Lo, Marsden and Ross, *Chaos* 10 (2000) 427, which names the Genesis mission [V-abs]. CAPSTONE flew a ballistic lunar transfer in 2022, reaching 963,000 miles from Earth [R, NASA].
- The inner planets have a Lyapunov time of about 5 million years. Mogavero, Hoang and Laskar, *PRX* 13 (2023) 021018 [V-abs].
- Of 2,501 near-identical solar systems run for 5 billion years, about 1% sent Mercury's eccentricity high enough for collision, and one destabilised all the terrestrial planets. Laskar and Gastineau, *Nature* 459 (2009) 817 [V-abs].

**Hyperion: retire the old claim.** Wisdom, Peale and Mignard (*Icarus* 58 (1984) 137) predicted chaotic tumbling [R]. Goldberg and Batygin, arXiv:2410.19518 (accepted by *A&A*), conclude that "contrary to long-held belief, Hyperion is not tumbling chaotically" and lies in or near a nutation-orbit resonance [V-abs]. Chaos in the **planar model** is still rigorously established: Gierzkiewicz and Zgliczyński, arXiv:1901.05499 [V-abs]. Label any demo "the planar model", not "the moon".

**Misstatements**: "The three-body problem has no solution." It has no general closed form in elementary terms, but endless special solutions. "Chaotic means the planets will fly apart": 99% of those runs did not.

**Demonstration.** *10 seconds*: three stars chase each other round an eight; touch one gently and the dance recovers; push harder and it flies apart. *Expert*: the stability island around the eight, the orbit atlas, and an L1/L2 tube navigator.

**Compute.** Single system: DOP853 or a symplectic scheme in a CPU f64 worker. Atlas: one system per pixel on the GPU, with close encounters flagged as unresolved, not coloured in. Never softened silently.

**Fit**: **new module "Three Bodies"**. **Awe 5, Honesty 4, Feasibility 4.**

### 3.6 Control and synchronisation

**Established**
- OGY control: small parameter kicks hold an unstable periodic orbit. Ott, Grebogi and Yorke, *PRL* 64 (1990) 1196 [R]. Synchronising chaotic systems: Pecora and Carroll, *PRL* 64 (1990) 821 [R].
- Heart tissue: stimuli timed by chaos theory converted drug-induced arrhythmia in rabbit ventricle to periodic beating. Garfinkel et al., *Science* 257 (1992) 1230 [V-abs].
- Low-energy defibrillation: Luther et al., *Nature* 475 (2011) 235 [R]. Scroll-wave filaments seen in fibrillating hearts by ultrasound: Christoph et al., *Nature* 555 (2018) 667 [V-abs].
- Reservoir-based control of the Hénon map trained on only 10 data points: Kent, Barbosa and Gauthier, *Chaos* 34 (2024) 023102 [V-abs].

**Misstatement**: "Chaos control cures heart attacks." These are laboratory and simulation results. Fibrillation is also not a heart attack.

**Demonstration.** Idea 4. **Compute**: `da = -lambda_u (f.d)/(f.g)`, applied only when |da| is below the cap. I tested Hénon with |da| < 0.05: 200 of 200 random starts were captured, with a median wait of 228 iterations [C].

**Fit**: module 3, reused in 3.5. **Awe 4, Honesty 5, Feasibility 5.**

### 3.7 Machines that learn chaos

**Established**
- Reservoir computing can reproduce an attractor's long-term "climate" and its Lyapunov exponents from data. Pathak, Lu, Hunt, Girvan and Ott, *Chaos* 27 (2017), arXiv:1710.07313 [V-abs]. Scaled to large spatiotemporal chaos in *PRL* 120 (2018) 024102 [V-abs].
- A version with no random network: Gauthier et al., *Nat. Commun.* 12 (2021) 5564 [V-abs].
- SINDy recovers the equations themselves: Brunton, Proctor and Kutz, *PNAS* 2016, arXiv:1509.03580 [V-abs].
- Foundation models: **Panda**, trained on 20,000 synthetic chaotic systems, forecasts unseen ones zero-shot, arXiv:2505.13755 [V-abs]. **DynaMix** targets long-term statistics and claims to beat general time-series models with 0.1% of the parameters, arXiv:2505.13192 [V-abs].
- The corrective: Zhang and Gilpin, ICLR 2026, arXiv:2505.11349, show that such models often forecast by a simple copying strategy, "context parroting" [V-abs].

**Misstatement**: "AI has beaten chaos." It extends a forecast to a horizon. It does not remove the horizon.

**Compute.** Small enough for the CPU. On Lorenz, reservoirs of 100, 300 and 500 nodes trained in 0.04, 0.10 and 0.21 s and stayed valid for a median of 7.6, 7.8 and 8.7 Lyapunov times (10 random networks each; Python, noiseless data, dt 0.02, error threshold 0.4) [C]. SINDy recovered the right terms and no spurious ones on clean and noisy data, but the coefficients drift with noise: at noise 0.5, -9.68 for -10 and -0.57 for -1 [C].

**Fit**: **new module "Learning"**, or the second half of module 3. **Awe 4, Honesty 5, Feasibility 5.**

### 3.8 Turbulence as an epidemic

**Established.** The onset of turbulence in some shear flows belongs to the directed percolation (DP) universality class, the mathematics of a fire or epidemic that either dies or persists.
- Couette flow: Lemoult et al., *Nat. Phys.* 12 (2016) 254 [R]. Channel flow: Sano and Tamai, *Nat. Phys.* 12 (2016) 249 [R].
- Strongest test I read: five critical exponents, "all in excellent agreement with the 2+1D DP universality class". Klotz, Lemoult, Avila and Hof, *PRL* 128 (2022) 014502 [V-abs].
- Pipe flow: Lemoult et al., *Nat. Phys.* 20 (2024) 1339, "Directed percolation and puff jamming" [R].

**Misstatement**: "Turbulence is solved." This concerns the *onset*, in particular geometries.

**Demonstration.** *10 seconds*: a wall of flickering puffs and one speed slider. Below a threshold every puff dies. Above it they never do. *Expert*: the live log-log decay with slope -0.159 appearing only at the critical point.

**Compute.** A stochastic CA, trivial on a GPU. My 1+1D site model decayed with slope -0.166 at p_c, against -0.962 below and -0.037 above [C]. Label it "a model with the same critical mathematics", never "fluid".

**Fit**: module 6. **Awe 3, Honesty 5, Feasibility 5.**

### 3.9 Chimera states

**Established.** Identical oscillators, identically coupled, split into a synchronised part and a drifting part. Kuramoto and Battogtokh, arXiv:cond-mat/0210694 [V-abs]; exact ring solution by Abrams and Strogatz, *PRL* 93 (2004) 174102, using A = 0.995, beta = 0.18, N = 256 [V-text]. Seen in chemical oscillators, *Nat. Phys.* 8 (2012) 662 [R], and mechanical ones, *PNAS* 110 (2013) 10563 [R].

**Misstatement**: "Chimeras explain unihemispheric sleep." That is an analogy. Finite chimeras may also be long transients [I].

**Demonstration.** *10 seconds*: a field of fireflies, all the same, half in perfect unison and half in riot. *Expert*: alpha and range sliders, and the order parameter r(x).

**Compute.** `theta_i' = w - (1/N) sum G(x_i - x_j) sin(theta_i - theta_j + alpha)`. The cosine kernel needs only three global sums. My runs at the published parameters settled with 71 to 73% of oscillators drifting (N = 256 and 1024, three seeds each) [C]. **Starting conditions matter**: use the bump-shaped random phase, since a uniform random start may simply synchronise [I].

**Fit**: module 6 or a synchrony panel. **Awe 4, Honesty 5, Feasibility 5.**

### 3.10 Quantum chaos

**Established**
- Scars: some quantum states concentrate along unstable classical orbits. Heller, *PRL* 53 (1984) 1515 [R].
- **First direct images**, in stadium-shaped graphene quantum dots: Ge et al., *Nature* 2024, doi:10.1038/s41586-024-08190-6, arXiv:2409.10675 [V-abs].
- Many-body scars: Turner et al., *Nat. Phys.* 2018, arXiv:1711.03528 [V-abs, title and record].
- The bound on chaos, lambda <= 2 pi k_B T / hbar: Maldacena, Shenker and Stanford, *JHEP* 2016, arXiv:1503.01409. **It is a conjecture with a strong argument**, in the authors' own words [V-abs].
- Google's 103-qubit second-order out-of-time-order correlator (OTOC), a run-forward, disturb, run-back experiment: *Nature* 646 (2025) 825, arXiv:2506.10191 [V-abs].

**Misstatement**: "Quantum mechanics is more chaotic." An isolated quantum evolution is linear and preserves overlaps; the open question is how classical chaos emerges from it [I].

**SYK and holography**: skip as an interactive. I found no honest visual that a visitor could feel [I].

**Compute.** Split real/imaginary finite-difference Schrödinger on a grid, with hard walls. Validate by conserved norm and by level-spacing statistics. My finite-difference spectra gave a mean ratio of 0.519 ± 0.010 for a quarter stadium and 0.376 ± 0.011 for a golden rectangle [C], against 0.5307 for chaotic and 0.3863 for regular systems [V-text, Atas et al., *PRL* 110 (2013) 084101].

**Fit**: **new module "Billiards"**. **Awe 4, Honesty 4, Feasibility 3.**

### 3.11 Artificial life and cellular automata

**Established**
- Rule 110 is universal: Cook, *Complex Systems* 15 (2004) 1 [V-abs].
- **Conway's Life is omniperiodic**: oscillators exist for every period, completed by 19 and 41. Brown et al., arXiv:2312.02799 [V-abs].
- **Rule 30's centre column is still not proved non-periodic**, as far as I could find. A September 2026 preprint shows only that no column of a finite pattern becomes *constant*, arXiv:2609.09431 [V-abs].
- Lenia: over 400 "species", Chan, *Complex Systems* 28 (2019) 251 [V-abs]. SmoothLife: Rafler, arXiv:1111.1567 [V-abs]. Flow Lenia adds conservation of mass and lets species share a world, arXiv:2212.07906 [V-abs].
- Neural CA that grow and self-repair, with about 8,000 parameters: Mordvintsev et al., *Distill* 2020, doi:10.23915/distill.00023 [V-text]. Fully discrete learned rules: arXiv:2506.04912 (2025) [V-abs].
- Particle systems: a one-line motion law yields cells that grow and divide, Schmickl et al., *Sci. Rep.* 6 (2016) 37969 [V-abs]. "Particle life" itself is a hobbyist tradition with asymmetric forces [I].
- Gray-Scott patterns: Pearson, *Science* 261 (1993) 189 [V-abs].

**Computational irreducibility: say it carefully.** Israeli and Goldenfeld showed that some irreducible automata, one of them universal, **can** be predicted after coarse-graining. *PRL* 92 (2004) 074105 [V-abs]. This is the best corrective to "the universe is a computer, so nothing can be predicted", and it supports the through-line.

**Misstatement**: "Lenia is alive." It is lifelike.

**Demonstration.** *10 seconds*: draw a creature, cut it in half, and watch it heal (neural CA). *Expert*: edit the growth curve live; search for species. Orbium uses mu = 0.15, sigma = 0.016 [V-text].

**Compute.** Lenia: `A <- clamp(A + dt G(K*A), 0, 1)`, by direct convolution up to a radius of about 13 and FFT beyond [I]. Particle life: a spatial hash.

**Fit**: module 6. **Awe 5, Honesty 4, Feasibility 5.** It is also the most crowded field on the web, so execution must carry it [I].

### 3.12 Fractals in nature, flames and landscapes

**Established**
- Fractal flames: non-linear iterated function systems with **log-density display**. Draves and Reckase [V-text].
- A natural protein assembles into Sierpiński triangles; the authors suggest a "harmless evolutionary accident". Sendker et al., *Nature* 628 (2024) 894 [V-abs].
- Romanesco: a gene-network model reproduces its form. Azpeitia et al., *Science* 373 (2021) 192 [V-abs].
- **A Mandelbrot conjecture proved**: the outer boundary of planar Brownian motion has dimension exactly 4/3. Lawler, Schramm and Werner, *MRL* 8 (2001) 401, arXiv:math/0010165 [V-abs].
- Coasts: erosion that damps itself can produce fractal shorelines. Sapoval, Baldassarri and Gabrielli, *PRL* 93 (2004) 098501 [R].
- Sceptics: Avnir et al., "Is the Geometry of Nature Fractal?", *Science* 279 (1998) 39 [R].

**Misstatements**: "Nature is fractal." Natural objects are approximately so over a limited range. "The coast has infinite length." The measured length depends on the ruler.

**Demonstration.** *Flames, 10 seconds*: Barnsley's fern melts into fire and back as you drag. *Landscape, 10 seconds*: roughness alone gives crumpled foil; switch on rain, and rivers carve a believable country. *Expert*: the 4/3 boundary measured live; ruler length against coast length.

**Compute.** Flames: chaos game per invocation into atomic histograms, then log tone-mapping. Landscape: stream-power erosion `dh/dt = U - K A^m S^n + D lap h`; at steady state S = (U/K)^(1/n) A^(-m/n), an exact slope-area test [I].

**Fit**: modules 4 and 5. **Awe 5, Honesty 4, Feasibility 4.**

### 3.13 Periodic orbits, the standard map and entropy

**Established**
- Unstable periodic orbits form a skeleton of an attractor; the shortest Lorenz orbits were computed to high precision by Viswanath, *Nonlinearity* 16 (2003) 1035 [R].
- Whether the standard map has positive metric entropy was open for decades. Slijepčević, arXiv:2611.09361 (November 2026), claims a proof for every k >= exp(2^50000), with entropy log k + O(1), and credits an earlier non-effective result to an OpenAI preprint [V-abs]. I could not locate that preprint, and found no peer review. **For any k a visitor could choose, the question looks still open**, which makes a fine caption.

**Demonstration.** *10 seconds*: a tangled attractor; press "find the bones", and glowing closed loops appear inside it. **Compute**: Newton shooting in f64 on the CPU.

**Fit**: module 3. **Awe 3, Honesty 5, Feasibility 5.**

### 3.14 Climate tipping points

**Established, and contested.** Ditlevsen and Ditlevsen forecast an Atlantic overturning (AMOC) collapse around mid-century under current emissions, *Nat. Commun.* 14 (2023) 4254 [R for the date; I read only part of the abstract]. Van Westen, Kliphuis and Dijkstra report a physics-based signal that it is "on route to tipping", *Sci. Adv.* 10 (2024) eadk1189 [V-abs]. A November 2026 preprint argues no warning system has yet shown skill even in an idealised model (EGUsphere-2026-5755) [R].

**Misstatement**: any single collapse date. **Demonstration**: a ball in a valley that slowly flattens; the wobble grows, then it goes, and returning the dial does not bring it back. **Compute**: `dx = (x - x^3 + mu) dt + s dW`; the folds are exactly at mu = ±2/(3 sqrt 3) = ±0.3849. Label it a cartoon of tipping, not of the ocean.

**Fit**: module 2 or 3. **Awe 3, Honesty 3, Feasibility 5.**

### 3.15 Hearts and excitable media

Live spiral waves breaking into fibrillation, with a "defibrillate" button, are powerful and feasible. **Prior art is strong**: Kaboudian, Cherry and Fenton ran cardiac, Gray-Scott, Mandelbrot and other models on the GPU in a browser, *Chaos, Solitons & Fractals* 121 (2019) 6 [R], with a gallery at chaos.gatech.edu/NGL_CSF [V-text]. Build it, credit them, and do not call it new. Lower-energy pacing results are simulations: Lilienkamp, Parlitz and Luther, *Chaos* 32 (2022) 121105 [V-abs].

**Fit**: module 6. **Awe 5, Honesty 4, Feasibility 5.** Needs a content note for visitors with cardiac history [I].

### 3.16 Considered and set aside
- **Navier-Stokes**: OpenAI announced a *forced* finite-time blow-up construction in September 2026 with a Lean formalisation. Reports say the unforced problem stays open and that credit is disputed [R]. Not showable, and moving too fast to print.
- **SYK, black-hole scrambling**: not feelable. Mention only as a footnote to Unstir.

---

## 4. Scores and shortlist

| Candidate | Awe | Honesty | Feasibility | Module | Verdict |
|---|---|---|---|---|---|
| Deep Mandelbrot with rebasing | 5 | 5 | 4 | 1 | **Build** |
| Lorenz swarm and horizon clock | 5 | 5 | 5 | 3 | **Build** |
| Unstir | 5 | 5 | 5 | 2 or 3 | **Build, signature** |
| Two Butterflies | 5 | 4 | 3 | 3 | **Build, signature** |
| Teach It Weather | 4 | 5 | 5 | new | **Build, signature** |
| The Whisper (control) | 4 | 5 | 5 | 3 | **Build, signature** |
| Magnets with precision slider | 4 | 5 | 5 | 2 | **Build** |
| Three-body dance and atlas | 5 | 4 | 4 | new | **Build** |
| Lenia and neural CA | 5 | 4 | 5 | 6 | **Build** |
| Flames from the fern | 5 | 5 | 5 | 4 | **Build** |
| Eroding landscapes | 5 | 4 | 4 | 5 | **Build** |
| Hidden currents (LCS) | 4 | 4 | 5 | new | Second wave |
| Quantum Hush | 4 | 4 | 3 | new | Stretch |
| Heart spirals | 5 | 4 | 5 | 6 | Second wave, credit prior art |
| Chimera fireflies | 4 | 5 | 5 | 6 | Second wave |
| Turbulence as epidemic | 3 | 5 | 5 | 6 | Second wave |
| Bones of the attractor | 3 | 5 | 5 | 3 | Expert layer |
| Tipping | 3 | 3 | 5 | 3 | Expert layer |
| Solar-system futures | 4 | 3 | 2 | new | Precomputed only, labelled |

**Recommended shape**: keep all six original modules, each with one post-1991 revelation, and add two: **Three Bodies** and **Learning**. Unstir is the front door.

---

## 5. The groundbreaking five

"Groundbreaking" is my judgement [I]. I searched for comparable browser work but did not survey it exhaustively. Before any public claim of novelty, search again.

### 5.1 Unstir
**See.** A portrait made of a million grains is stirred to uniform grey. Press rewind. It returns, *every grain exactly*. Now flip **one bit of each grain's position**, one part in four billion, and rewind again: grey, for ever.

**Why it matters.** It separates two ideas people always confuse: deterministic and predictable. The law is perfectly reversible and the past is still unreachable. It is also the classical cousin of the OTOC experiments in 3.10 [I]. Integer reversibility in simulation goes back to Levesque and Verlet, *J. Stat. Phys.* 72 (1993) 519 [R].

**How.** An integer standard map on u32: `p += f(x); x += p`, inverted by `x -= p; p -= f(x)`. f is a table of K sin(2 pi x)/(2 pi), K = 7.

**Tested [C]**, 1,048,576 grains:

| Steps each way | Exact return, no flip | Within 1% of home after a one-bit flip |
|---|---|---|
| 10 | yes | 99.8% |
| 20 | yes | 5.2% |
| 40 | yes | 2.1% (chance is about 2%) |
| 500 | yes | 2.0% |

The theoretical horizon is 32 ln 2 / 1.277 = 17.4 steps, which agrees.

**Trap found while testing.** With a plain stepped lookup table the one-bit flip did nothing: 99.3% of grains still came home. A stepped table has zero slope, so the map is not chaotic at fine scale. **The table must be linearly interpolated in integer arithmetic.** WGSL has no 64-bit integers [V-text], so that product must be split into halves [I].

**Expert layer.** Slide K through 0.9716, where the last barrier breaks; grains cannot cross before that. Choose which bit to flip, and watch the horizon move by ln 2 / lambda per bit.

**Honest caption.** "The computer world is made of whole numbers so that rewinding can be perfect. Nature does not offer that."

### 5.2 Two Butterflies
**See.** Two worlds and one slider, "how well do you measure?" In the first, each tenfold improvement buys the same extra time: ln 10 / 0.906 = **2.54 Lorenz time units** [C]. In the second, a shear layer rolling into eddies within eddies, sharper data reveals finer, faster eddies, and buys no extra time at all.

**Why it matters.** Most popular accounts give only the first. The second is what Lorenz argued in 1969 and is the deeper limit.

**How.** World 1: an ensemble in f32 with offsets well above rounding. World 2: 2D vorticity by FFT or multigrid, `w_t + u.grad w = nu lap w`, initial sheet thinned together with the perturbation.

**Honesty constraint.** At any *fixed* viscosity the second world is ordinary chaos, and better data does keep buying time. The effect appears only when the perturbation and the layer thickness shrink together. The slider must move both, and must say so.

**Tested [C].** Two 2D runs per cell on a 512 x 512 periodic grid (speeds ±1, viscosity 2e-4), differing only in random noise. The table gives the time until their velocities differ by 0.1 RMS. One pair per cell, so read it as a prototype and not a measurement.

| Layer thickness | Noise 1e-2 | Noise 1e-4 | Noise 1e-6 |
|---|---|---|---|
| 0.20 | **6.0** | 11.6 | 17.1 |
| 0.10 | 2.9 | **5.9** | 9.0 |
| 0.05 | 1.4 | 3.1 | **4.9** |

Read across a row and better data buys time: ordinary chaos. Read down the diagonal, where the flow's finest scale sharpens as the data improves, and **data 10,000 times better buys nothing** (6.0, 5.9, 4.9). That diagonal is the exhibit. The noise is the RMS vorticity perturbation relative to the layer's peak vorticity.

**Validation.** Mixing-layer growth alpha of about 0.029 [V-text]. Conserved energy at nu = 0.

### 5.3 Teach It Weather
**See.** You draw or watch a chaotic motion. A small network is trained in a fraction of a second. It predicts along with reality, uncannily, then parts company. **The clock already told you when.** Yet its wrong future draws the right butterfly.

**Expert layer.** Node count, spectral radius, noise, an SINDy panel printing the recovered equations, and a "parrot" baseline that only copies the past, which keeps the machine honest.

**Honest caption.** "It learned the climate. It did not repeal the horizon."

### 5.4 The Whisper
**See.** First, try to balance chaos by hand, and fail. Then turn on nudges capped at a few per cent. The system waits, catches a moment, and holds. Release it, and chaos returns.

**Finale.** The same idea at the scale of the solar system: ride the Earth-Moon tubes through L1 with almost no fuel.

**Expert layer.** The cap against waiting time (smaller nudges mean longer waits), and choosing which periodic orbit to hold.

### 5.5 The Quantum Hush (stretch)
**See.** Throw a cloud of balls into a stadium: they forget the throw at once. Throw a quantum wave: it spreads, interferes, and in certain standing patterns a *ghost of one unstable path* remains. Beside it, the 2024 graphene images, licence permitting.

**Risk.** Finding a clean scarred state live needs eigenstates. Precompute those and label them; run the wave packet live.

---

## 6. Numerical ground truths for automated tests

Use a tolerance, a fixed run length, and at least three seeds. Assert that the check actually ran.

### 6.1 Exact or high-precision

| Quantity | Value | Source |
|---|---|---|
| Feigenbaum delta | 4.669201609102990671853... | OEIS A006890 [V-text]; my value 4.6692016 [C] |
| Feigenbaum alpha | 2.502907875095892822283... | OEIS A006891 [V-text]; 2.50290788 [C] |
| Logistic accumulation point | 3.569945671870944901842... | OEIS A098587 [V-text] |
| Quadratic map accumulation, c | -1.4011551890921 | [C] |
| Logistic period-4 onset; period-3 onset | 1 + sqrt 6 = 3.449490; 1 + sqrt 8 = 3.828427 | exact, standard [I] |
| Logistic exponent at r = 4 | ln 2 = 0.693147 | Sprott, "Common Chaotic Systems" [V-text] |
| Lorenz: sum of exponents | -(sigma + 1 + b) = -13.666667 | exact divergence; -13.6666665 [C] |
| Hénon: sum of exponents | ln 0.3 = -1.203973 | exact |
| Hénon fixed point; eigenvalues | x = 0.6313545, y = 0.1894063; -1.923739, 0.155946 | [C] |
| Rule 90, live cells in rows 0 to 255 | 3^8 = 6561 | [C] and exact |
| Rule 30 centre column | 1101110011000101100100111010111... | OEIS A051023 [V-text], agrees with [C] |
| Rule 30, ones in first 1000 | 481 | [C] |
| Rule 110, live cells in rows 0 to 255, single seed | 19043 | [C] |
| Brownian outer boundary dimension | 4/3 | arXiv:math/0010165 [V-abs] |
| Mandelbrot boundary dimension | 2 (box counts converge very slowly, so do not test it numerically) | doi:10.2307/121009 [V-abs] |
| Gray-Scott non-trivial steady state exists | iff F >= 4(F + k)^2 | derived here [I] |
| Fold points of x' = x - x^3 + mu | ±0.3849002 | exact |

### 6.2 Statistical (test with tolerance)

| Quantity | Value | Source |
|---|---|---|
| Lorenz (10, 28, 8/3) exponents | 0.9056, 0, -14.5722 | Sprott, LESpec page [V-text]; 0.9051 to 0.9060 over three runs of T = 1e5 [C] |
| Lorenz Kaplan-Yorke dimension | 2.062 | 2.06215 Sprott [V-text]; 2.0621 to 2.0622 [C] |
| Rössler (0.2, 0.2, 5.7) exponents | 0.0715, 0, -5.394; dimension 2.013 | [C], two runs, T = 2e5 |
| Hénon (1.4, 0.3) exponents | 0.41922, -1.62319; dimension 1.25827 | Sprott [V-text]; 0.41921 to 0.41923 [C] |
| Standard map exponent, K = 5, 7, 10, 20 | 0.975, 1.277, 1.620, 2.305 (ln(K/2) = 0.916, 1.253, 1.609, 2.303) | [C] |
| Standard map critical K | 0.971635406 | Greene, via MathWorld [R] |
| Double pendulum, equal masses, 1 m, g = 9.81, at rest from (90°,90°), (120°,120°), (170°,170°), (20°,20°) | 0.94, 1.43, 1.04, about 0 per second | [C], single runs, T = 20,000 s |
| Hyperion **planar model** (w0^2 = 0.79, e = 0.1), chaotic zone | 0.113 to 0.124 per radian of mean anomaly, about 27 to 30 days | [C] |
| Kuramoto-Sivashinsky largest exponent, L = 22; 60; 100 | 0.043; 0.089; 0.088 | Edson et al., arXiv:1902.09651, table [V-text] |
| DP 1+1D bond p_c; site p_c | 0.644700185(5); 0.70548522(4) | Jensen, arXiv:cond-mat/9906036 [V-text] |
| DP 1+1D exponents | beta 0.276486(8), nu_par 1.733847(6), nu_perp 1.096854(4), delta 0.159464(6) | same [V-text] |
| Newton z^3 - 1, uncertainty exponent, \|x\|,\|y\| < 1.5 | 0.556, giving dimension 1.44 | [C] |
| Magnet pendulum of 3.2, uncertainty exponent | about 0.60, giving dimension 1.40 | [C], small sample |
| Level-spacing ratio, chaotic (GOE); regular | 0.5307(1); 0.38629 | Atas et al. [V-text] |
| Mandelbrot area | 1.5065918849(28) | Förstemann, via Munafo [R] |
| Chimera, A = 0.995, beta = 0.18: drifting fraction; locked frequency | 0.71 to 0.73; -0.7305 (w = 0) | parameters [V-text]; values [C] |
| Shear-layer growth prefactor | about 0.029 | arXiv:2004.08908 [V-text] |

### 6.3 Orbits: initial conditions

Units G = m = 1. "Return error" is the largest component mismatch after one period in my DOP853 integration at tolerance 1e-13 [C].

**Figure eight** (standard Chenciner-Montgomery/Simó values, digits recalled then checked by integration [C]):
r1 = (0.97000436, -0.24308753), r2 = -r1, r3 = (0, 0); v3 = (-0.93240737, -0.86473146), v1 = v2 = -v3/2; T = 6.32591398. Energy -1.287142, angular momentum 0. **Return error 3.9e-8.**

**2013 orbits** (Šuvakov and Dmitrašinović, table [V-text]): r = (-1,0), (1,0), (0,0); v1 = v2 = (a, b); v3 = (-2a, -2b).

| Name | a | b | T | Energy [C] | Return error [C] |
|---|---|---|---|---|---|
| Butterfly I | 0.30689 | 0.12551 | 6.2356 | -2.170197 | 1.2e-3 |
| Moth I | 0.46444 | 0.39606 | 14.8939 | -1.382296 | 2.3e-4 |
| Goggles | 0.08330 | 0.12789 | 10.4668 | -2.430116 | 2.4e-3 |
| Dragonfly | 0.08058 | 0.58884 | 21.2710 | -1.440323 | 2.0e-3 |
| Yin-yang I | 0.51394 | 0.30474 | 17.3284 | -1.428998 | 8.6e-4 |
| Bumblebee | 0.18428 | 0.58719 | 63.5345 | -1.363746 | 5.1e-4 |
| Yarn | 0.55906 | 0.34919 | 55.5018 | -1.196555 | 7.0e-4 |

The errors reflect five-digit published inputs. Refine by Newton shooting before looping them on screen.

**Lorenz shortest unstable orbit** (one loop on each wing): start (-13.76361068, -19.57875194, 27), T = 1.55865221. Closes to 1e-13 [C].

**Earth-Moon Lagrange points**, mu = 0.0121505856: L1 x = 0.8369151, L2 x = 1.1556822, L3 x = -1.0050626; triangular points stable below mu = 0.0385209 [C]. Test conservation of the Jacobi constant.

### 6.4 Structural tests with no reference value
- Unstir: run n steps, reverse, and assert **bit equality** of every grain. Then flip one bit and assert that it does **not** return for n = 40. The second assertion catches the stepped-table bug.
- Kepler orbit: assert conservation of the Laplace-Runge-Lenz vector, not energy alone.
- Every GPU kernel: compare with an f64 CPU reference over a **short** horizon (under about 5 Lyapunov times), then compare statistics only.
- Control: the same run with nudges off must escape.

---

## 7. Copy rules
1. Never "proves" where the source says "suggests", "conjectures" or "numerically".
2. Never one date for a tipping point, nor one number of days for weather.
3. Never "random" for a deterministic system, nor "chaos" for mere complication.
4. A model is named as a model: planar Hyperion, cartoon tipping, percolation in place of fluid.
5. Credit Ellen Fetter and Margaret Hamilton in the Lorenz module itself, not in a credits page.
6. Keep 2026 claims (MLC, standard-map entropy, AI and butterflies) in editable strings, with a "checked on" date.

## 8. What was not checked
- No WebGPU code was written or timed.
- Most papers were read at abstract level; the tags say which.
- The MLC Lean proof was not rebuilt. Jaswal's papers were not reviewed.
- Pre-1991 classics (OGY, Pecora-Carroll, Heller, the 1983 uncertainty paper) were confirmed as bibliographic records only.
- Public prior art: one search only. Georgia Tech's gallery was the strongest found.
- Covariant Lyapunov vectors and SYK were not researched beyond what is stated here.
