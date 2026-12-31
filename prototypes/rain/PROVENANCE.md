# Provenance: rain on sand (30 Dec 2026)

Own code throughout. No third-party source was opened. The papers below are cited from memory and were not re-read today.

| Part | Idea from |
|---|---|
| Water: depth plus edge flux, local-inertial form with implicit friction | Published flood modelling (Bates, Horritt and Fewtrell 2010) |
| Sand load relaxing to a stream-power capacity, depositing where flow slackens | Standard landscape-evolution practice; constants tuned here by eye |
| Slumping above an angle of rest | Standard "thermal erosion" |
| Grain, glint, tone, focus blur | `prototypes/look/look.js`, ours |

Not physical: time is compressed, the sand load takes no volume in the water, and constants are not calibrated to any real river.
`sim.js` model and hills, `cpu.mjs` CPU copy, `rain.js` page, `run.mjs` runner, `try.mjs` first CPU experiment, `sheet.mjs` contact sheets.
