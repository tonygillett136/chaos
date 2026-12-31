# The water at full roughness, and beyond (31 December 2026)

Verified = run here; reported = from others; inferred = reasoned, not run. Storm 7, 768 cells, creep .8 and lands 4 and 5 unless said. "Land" is the width of the map. Rain runs to step 4500, drying after it. Dimension 2.5 is the builder's new land (dunes kept, waves finer than 1/6 of the map laid on them).

## 1. Chip against the 64-bit model: they agree at 2.50 to the end of the rain (verified)

Each entry: middle difference / largest. Water and flow: middle over wet ground (deeper than .002). Flow: depth times cells a step.

| Step | Land | Sand height | Water depth | Flow | Rivers moved |
|---|---|---|---|---|---|
| 1500 | smooth, 4 | 1e-8 / 4.2e-4 | 2e-8 / 1.5e-4 | 9e-10 / 3.9e-6 | 0 |
| | 2.5, 4 | 8e-9 / 7.7e-5 | 1e-8 / 4.7e-6 | 7e-10 / 1.0e-7 | 0 |
| | 2.5, 5 | 8e-9 / 3.8e-5 | 1e-8 / 1.2e-5 | 6e-10 / 1.6e-7 | 0 |
| 4500, end of rain | smooth, 4 | 9e-8 / 3.3e-4 | 8e-8 / 5.6e-5 | 6e-9 / 2.9e-6 | 0 |
| | 2.5, 4 | 1.4e-7 / 1.5e-3 | 2.3e-7 / 1.0e-3 | 2e-8 / 1.5e-4 | 0 |
| | 2.5, 5 | 1.2e-7 / 4.0e-4 | 1.7e-7 / 3.4e-5 | 1.5e-8 / 6.6e-6 | 0 |
| 5300, drying | smooth, 4 | 1.2e-7 / 3.4e-2 | 9.8e-6 / 2.4e-3 | 1e-6 / 9.7e-5 | .2% |
| | 2.5, 4 | 2.2e-7 / 5.1e-2 | 1.6e-5 / 2.4e-3 | 2e-6 / 2.1e-4 | 0 |
| | 2.5, 5 | 2.3e-7 / 4.9e-2 | 7.3e-6 / 3.9e-3 | 7e-7 / 2.6e-4 | .3% |

- At the end of the rain the whole difference is .008% of the sand moved on the smooth land, .11% and .005% on the two rough ones. The large figures while drying sit in single cells: see the spires below.
- Also run: the rough land as installed (dunes sunk), land 5, and the first 150 steps on four rough lands (sand within 2.1e-6). At 256 cells the same picture on five lands.
- **No instability in the rain.** No negative water or load, no broken number. No cell of water or sand went up and down eight steps running. The checkerboard part of the sand falls from step 9 on (6.1e-5, 4.2e-5 at 200, 1.7e-5 at 4500, land 4) and is the same on the chip and in 64 bits.
- **The comparison can fail.** At 256 cells, erosion 1% too strong: sand off by 1.1% where the right chip gives .007%. One wrong neighbour: 24%, and 9% of rivers moved. Slumping raised from .12 to .3, which must be unstable: 15,532 cells flicker and numbers break.
- The reviewer's light and dark squares: nothing in the model matches them at any moment of the rain looked at (inferred: drawing). Not reproduced here.

## A fault of the model itself: spires while it dries (verified, chip and 64-bit alike)

After the rain, on smooth and rough land, cells of sand shoot up alone: about 240 at step 4850 on the opening land, the tallest 42 cells high by 5400, and 72 on land 5 with storm 8. Cause: when a film of water thins below 1e-6, all the sand it carries falls into one cell in one step.
**Mend, tried:** at most a tenth of a cell a step. No spire at any moment looked at, in seven storms on the chip (four on smooth land, two at 2.5, one at 3.0 lowered), to step 5900 or 6750; tallest 1.1 cells; sand still adds up (4e-7 on the chip, 1e-14 in 64 bits). Acting only after the rain it moves no river at 4500; 3 to 6% of rivers differ from the unmended ones by 4850 to 5300. Time per step the same (.58 ms, alone, in turns). Two runs of one shader agree bit for bit; a shader with changed text did not, even where the rule was idle (up to 4.4e-5 in the ground).

## 2. From 2.5 to 3

Dry land, mean of six (lands 4 to 9), relief .03 as now:

| Asked | Measured | Steeper than 1 in 1 | than 2 in 1 | Steepest | Highest ground |
|---|---|---|---|---|---|
| 2.5 | 2.47 | 84% | 49% | 37 | .33 |
| 2.6 | 2.56 | 93% | 74% | 61 | .35 |
| 2.7 | 2.65 | 97% | 88% | 98 | .40 |
| 2.8 | 2.73 | 99% | 95% | 154 | .45 |
| 2.9 | 2.80 | 99% | 98% | 237 | .54 |
| 3.0 | 2.85 | 100% | 99% | 354 | .64 |

- **Storms: stable at every one** (2.6 to 3.0 on land 4, 3.0 on land 5), chip and 64-bit to step 6750. Rivers moved between the two: at most .1% at the end of the rain, .9% while drying. The same spires come while they dry.
- **Measuring:** within .05 up to 2.7, .07 at 2.8, .15 at 3.0. Made land alone, without dunes, gives the same 2.85, so it is the ruler (4 to 32 cells), not the dunes.
- **The rough end does not last.** Slumping starts with the first step: at 3.0 the land measures 2.42 after 20 steps and 2.11 after 100, less than half a second of rain. 2.5 goes to 2.28 and 2.19.
- **Lower relief keeps the hills the same size:** .03, .024, .019, .0155, .0125, .010 for 2.5, 2.6 ... 3.0. Then 3.0 measures 2.83 and 2.82, tops out at .37, and still measures 2.37 after 100 steps. Storms run at 2.8 (land 4) and 3.0 (lands 4 and 5): stable.

**What the page takes for granted** (read in the code):
- Nothing stands above .30 (`startOf`, `walk`, `LIGHT` in `scene.wgsl.js`). Already passed at 2.5: .304 and .315. Needs about .40 with lowered relief, .70 without.
- `S.steep` is 3.74 at the top of the slider. Drawn dry land at 2.5 passes it in about 4,600 cells, until about step 20. On the smooth land, 1.15 is passed by 17% of cells at the end of the rain. Take it from the land, not from the slider.
- `LIMITS.H` stops at .05, so 3.0 is refused; it must be 0.
- `roughOf` reads the slider's place from the relief. If the relief falls again above 2.5, it must read `H`, and so must `steep` and the clouds' .45.

## Advice
Let the slider go to **3.00**, the 1991 range, with the relief lowered as above. Hold the rain back a few seconds on new sand, or nobody sees the rough end. Show asked and measured side by side, as now: 3.00 will read about 2.83, and that is the ruler's limit.

## Not checked
Pictures of any land above 2.5; other storms than 7 on rough land; rain from a finger on rough land; the 1991 drawing; the lowered relief at 2.6, 2.7 and 2.9 in a storm; one drop fewer and the two drops above 2.5; phones and other chips.

Marks: steps 200, 1500, 3000, 4500, 5300 and 6750; nothing is known of the moments between them, except eight steps before each.

Tools: `tools/full_roughness/` (`cases.mjs` says how).
