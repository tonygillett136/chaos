p='/Volumes/SSD1/code/research/chaos/research/04_science.md';s=open(p).read()
def r(a,b):
    global s
    assert s.count(a)==1,(s.count(a),a);s=s.replace(a,b)
r('KH_RESULT','''**Tested [C].** Two 2D runs per cell on a 512 x 512 periodic grid (speeds ±1, viscosity 2e-4), differing only in random noise. The table gives the time until their velocities differ by 0.1 RMS. One pair per cell, so read it as a prototype and not a measurement.

| Layer thickness | Noise 1e-2 | Noise 1e-4 | Noise 1e-6 |
|---|---|---|---|
| 0.20 | **6.0** | 11.6 | 17.1 |
| 0.10 | 2.9 | **5.9** | 9.0 |
| 0.05 | 1.4 | 3.1 | **4.9** |

Read across a row and better data buys time: ordinary chaos. Read down the diagonal, where the flow's finest scale sharpens as the data improves, and **data 10,000 times better buys nothing** (6.0, 5.9, 4.9). That diagonal is the exhibit. The noise is the RMS vorticity perturbation relative to the layer's peak vorticity.''')
r('each improvement buys less, until it buys almost nothing.','sharper data reveals finer, faster eddies, and buys no extra time at all.')
r('beside Lorenz\'s stronger 1969 version, where it eventually stops buying any','beside Lorenz\'s stronger 1969 version, where it can stop buying any')
r('WGSL has no 64-bit float type; its floats are f32 and optional f16 [I].','WGSL has no 64-bit float type; its concrete floats are f32 and optional f16 [V-text, W3C WGSL].')
r('WGSL has no 64-bit integers, so that product must be split into halves [I].','WGSL has no 64-bit integers [V-text], so that product must be split into halves [I].')
r('The Palomar registry lists it as registered [V-text].','The Palomar registry lists it as registered, entry PALOMAR-2026-12-25-000167 [V-text].')
r('The repository also says that no human expert has reviewed any of it [V-text].','The registry entry says the proofs and formal statements "were written by AI agents. No human expert has reviewed them" [V-text]. The repository says the same of itself.')
r('Bifurcation of public prior art: one search only.','Public prior art: one search only.')
r('forecast an Atlantic overturning (AMOC) collapse around mid-century under current emissions, *Nat. Commun.* 14 (2023) 4254 [V-abs in part; dates R]','forecast an Atlantic overturning (AMOC) collapse around mid-century under current emissions, *Nat. Commun.* 14 (2023) 4254 [R for the date; I read only part of the abstract]')
open(p,'w').write(s)
