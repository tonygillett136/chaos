# The Mandelbrot Sets, first board

Page (frozen, will not change under you): http://127.0.0.1:8798/app_man1/mandelbrot.html
Source: `app_man1/src/worlds/mandelbrot/`. Intentions: `design/DESIGN.md`, `design/MUSTS.md`, `worlds/BUILD.md`.

**The test:** a passer-by who cares nothing for science cannot look away, and someone who has read the book finds real depth. World 1 (http://127.0.0.1:8798/app_r6/index.html) is the standard it stands beside.

Your job is to find what is wrong, not to approve. Judge from the running page, not from the builder's words. Claims made by the builder and not checked by anyone else: 9 late frames of 6,351 at 2560x1440; the sand at every depth agrees with the 64-bit model (while moving, under 1% of grains hard against a rim are drawn black too early); the smallness figures on screen; 273 MB on a desktop, 114 on a phone page; the sound. Nobody has heard the sound. The builder calls the third leg of the fall plainer than the spirals. Known already, no need to report: at 1280 wide the row under More must be scrolled sideways.

Rules: every browser command goes through `python3 tools/slot.py -- cmd` (timings with `--alone`); launch through `app_man1/tests/ui/lib.mjs`. No command over about two minutes. Change nothing outside your own report and scratch folder. Nothing is published, nothing goes into git.

Write `review_board/mandelbrot_r1/<your name>.md`: PASS or NOT YET first; then what must change, most important first, each with how you saw it (time, size, steps, picture); then wishes, kept apart. Say what you did not check. Reply in ten lines at most.
