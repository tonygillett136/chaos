# Provenance: smooth zoom prototype (30 Dec 2026)

All code here was written for this project. No third-party source was opened or copied; the only contact with a
related project was the public GitHub metadata of voich2014/mandel_zoom_abyss (licence and description, not code).
`bench/bigmandel.js` (ours) is imported.

| Idea | Where it comes from |
|---|---|
| Perturbation, rebasing, bilinear approximation | Published technique, as described in research/05 section 4.1 (Heiland-Allen article, Zhuoran's method). Article text, not code |
| Start-skip ladder (`reference.js`): one row of that approximation, all rungs starting at orbit index 1 | Our simplification. Not claimed as new; no literature search was made |
| Keyframes one octave apart | Standard; research/05 cites zoomasm and Abyss |
| Slots that refill themselves, so a pass has fixed length | Known from GPU ray tracing (persistent threads, Aila and Laine 2009; cited from memory, not re-read) |
| Smooth iteration count, distance estimate | Standard textbook formulas |

Files: `engine.js`, `shaders.js`, `reference.js`, `worker.js` (prototype); `run.mjs` (timing and capture), `truth.mjs` (BigInt check),
`quick.mjs`, `handover.mjs`, `slow.mjs`, `explore.mjs`, `steps.mjs`, `pace.html` (analysis). `results/superseded/` holds runs
made before the shader was final.
