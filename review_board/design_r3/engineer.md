# Design review, round 3: the graphics engineer

30 December 2026. Code read; nothing timed on the GPU. **[C]** read in the code, **[M]** computed on the processor, **[E]** estimate.

| Criterion | Verdict |
|---|---|
| 5. Fits the budgets or has a named fallback | **PASS** for the design stage; see finding 1 |
| 7. The scope can be finished at this quality | **PASS** |

**My conditions are met:** two budgets, three fallbacks, a tested one-second start, waves and a cut line. `MUSTS.md` omits one Must: stamps restore settings.

**Numbers quoted from me are right.** Two need wording:
- "About a quarter" dropped was 26% and 32%: say "about three in ten".
- "No pass over 8 ms" must say *background* passes. Rain's drawing took 8 to 9 ms paced, 3.5 back to back.

## New findings: all major, all in look2

**1. The rebuilt look's speed is not "passed".** The headroom result belongs to `look_fast`. look2 marches 22 steps, not 14, and has been run against neither budget.
*Fix:* write "pending", then run both tests on look2.

**2. The one-second start is missed** [C]. Nothing is drawn until the whole map is built (0.25 to 0.75 s here). The bob appears 0.3 s later and is held for 0.7 s, so it moves at about 1.3 to 1.8 s.
`R.start` records loading, not motion. On a phone at a tenth of this Mac's speed, the blank alone is 2.5 to 7.5 s [E].
*Fix:* start with the bob already falling, and build the map behind it, one band a frame. Split the blur pass.

**3. It would mislead us on a phone or in Safari** [C].
- After device loss the loop keeps running, so the picture freezes while frame gaps can still look perfect. Stop, rebuild, and count GPU completions too.
- Nothing lowers the resolution when frames are late. A phone at 3x draws about 3 million pixels.
- Over plain http from another device, WebGPU is unavailable and the page's message does not say why. Test over https.

Textures total about 109 MB plus the canvas: not a blocker.

**4. Two promises are broken** [C].
- *"Nothing the visitor started is ever taken away."* The 33rd patch deletes the oldest. Bake finished patches into a lasting texture.
- *"Same step and method as the map."* The map steps 0.04, the bob 0.02. In 64-bit that alone changes 12 of 4,000 endings; with equal steps, 0 [M]. It uses 0.3 of the 0.5% allowed.
  Use 0.02 in both, and re-time the map.

None changes the design. Fix 1 to 3 before the phone and Safari test, 4 before wave 1's gate.
