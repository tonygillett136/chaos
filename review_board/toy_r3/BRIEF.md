# Toy Universes, board, round 3

Page (frozen, will not change under you): http://127.0.0.1:8798/app_toy3/toy.html
**The same world inside the whole page, with "What's going on here?" and the strip of worlds** (added 18:38; the page above shows neither): http://127.0.0.1:8798/app_toy3/index.html#toy.
What you saw last time: http://127.0.0.1:8798/app_toy2/toy.html
Source: `app_toy3/src/worlds/toy/`. Intentions: `design/DESIGN.md`, `design/MUSTS.md`, `worlds/BUILD.md`.

**The test:** a passer-by who cares nothing for science cannot look away, and someone who has read the book finds real depth. World 1 (http://127.0.0.1:8798/app_r6/index.html) is the standard it stands beside.

**Two jobs, in this order.**
1. Your own report of last time, `review_board/toy_r2/<your name>.md`: go through "must change" one by one. For each: MENDED (and how you saw it), NOT MENDED, or MENDED BUT (what it cost). Do not take the builder's word.
2. Then look at it afresh, as if for the first time. Something new that is wrong counts as much as something old.

Your job is to find what is wrong, not to approve. Claims made by the builder and not checked by anyone else: all of the builder's text below.

Rules: every browser command goes through `python3 tools/slot.py --max SECONDS -- cmd` (timings with `--alone`); launch through `app_toy3/tests/ui/lib.mjs`. The queue for the chip can be long: plan few runs, each with many pictures. One command per turn, no waiting loops. No command over about two minutes. Change nothing outside your own report and scratch folder. Nothing is published, nothing goes into git.

Write `review_board/toy_r3/<your name>.md`: PASS or NOT YET first; then the list of last time; then what must change now, most important first, each with how you saw it (time, size, steps, picture); then wishes, kept apart. Say what you did not check. Reply in ten lines at most.

**Queue:** `--first` is allowed for you, one run at a time.

**Known and coming to every world with the next step of the shared engine, no need to report:** "Show me" at the top of the explanation; Undo beside the "Show me" just pressed; a world you have touched comes back as you left it when you return by the strip.

---

# The builder's text

**What is new**
- **The first minute:** one wave is cut and becomes two spirals; more cuts follow, then "Your turn". A push of all the sand stops almost everything, and the few pieces left grow into more spirals. A harder push ends them, and one clean wave crosses. The mazes and the small waves follow.
- **For the visitor:** "Stop all waves", a push of chosen strength, and "What's going on here?". A rule chosen by name now takes over the sand that is there.

**Checks:** 340, all passed. The first minute at 2560x1440 had 3,690 frames, none late. After the last text file changed, only the suites that use it, `touch` and that minute ran again.

**Planted faults:** all 69 have been caught by name, the engineer's five among them. Most that need a browser ran before the last two mends. To plant `foot_nowrap`, change `.mp.slim .mp-foot`: two rules do the same job, and that one decides.

**Mended last**
- "You cut a wave" was also said when the wave had closed again. The page now counts the loose ends first, about 1.6 seconds after the finger lifts.
- Choosing Hodge changed the picture in one frame. It now fades.

**Engineer, please measure first: old stories run again.** Let the page run for several minutes, then press Undo many times. Open a link from a long visit, and press on the sand and Copy link while it catches up. Your script does this: `FULL=1 node slow.mjs link,undo` in `review_board/toy_r2/eng/`, with its addresses changed to `app_toy3`. The builder's own check is `ONLY=long` in `app_toy3/tests/toy/guard.mjs`: at most 40 steps a frame, slowest Undo 2.2 ms.

**Known weak points**
- Small waves are slabs; the rule makes them so.
- The mazes leave loose scraps.
- After the hard push, colours still meet in straight borders.
- Swimmers chosen by name take about 24 seconds to appear, and nothing says so. The sentence for it is written and comes first in the next set.
- "Swimmers" and "small waves" are two names for one thing.
- At 740 px with More open, the heart caption takes four lines. The builder's own limit for this was raised.

**Not checked:** a real phone, Safari, a slower Mac, the sound by ear.
Stills: `worlds/toy/stills/round3_*.png`.
