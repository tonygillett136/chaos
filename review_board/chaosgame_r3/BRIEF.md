# The Chaos Game, board, round 3

Page (frozen, will not change under you): http://127.0.0.1:8798/app_cg3/chaosgame.html
What you saw last time: http://127.0.0.1:8798/app_cg2/chaosgame.html
Source: `app_cg3/src/worlds/chaosgame/`. Intentions: `design/DESIGN.md`, `design/MUSTS.md`, `worlds/BUILD.md`.

**The test:** a passer-by who cares nothing for science cannot look away, and someone who has read the book finds real depth. World 1 (http://127.0.0.1:8798/app_r6/index.html) is the standard it stands beside.

**Two jobs, in this order.**
1. Your own report of last time, `review_board/chaosgame_r2/<your name>.md`: go through "must change" one by one. For each: MENDED (and how you saw it), NOT MENDED, or MENDED BUT (what it cost). Do not take the builder's word.
2. Then look at it afresh, as if for the first time. Something new that is wrong counts as much as something old.

Your job is to find what is wrong, not to approve. Claims made by the builder and not checked by anyone else: all suites pass on the installed set; after the last line of style only hand 20, pulls 11, own 17, both live runs and the browserless suites were repeated. 47 of 47 planted faults caught (three checks had to be mended first). 200 s live at 2560x1440: 0 late of 12,001, near 0 of 1,501, drawing off 0 of 2,701; the run before had 6 late of 1,492 near (worst 66.7 ms) while the builder's own processor work ran, and was repeated. Inside a leaf 5/5, none late. Choosing each 1991 shape in turn: longest press 10.6 ms, longest frame 1.5 ms (app_cg2 held 10 to 45 ms); this check's limit was changed after a run gave 8.6 ms against 8, and now asks press and frame together under 16 ms. Buttons: exactly the intended ones in 64 cases at four widths. New since you looked: going into a leaf, adding rules, a second minute in which the grains become other plants, all words. Known and left: a shape with one rule is a single point, so its saved picture is nearly empty. The builder calls the middle of the change into Nautilus the weakest. All words on the page are new (rules in design/WORDS.md, old and new in worlds/chaosgame/WORDS.md): judge them as a visitor would, and say which still sound odd or machine-written. A panel What's going on here? comes after this round (text in worlds/chaosgame/explain.js, not on the page yet); no need to report it missing. Nobody has heard the sound

Rules: every browser command goes through `python3 tools/slot.py --max SECONDS -- cmd` (timings with `--alone`); launch through `app_cg3/tests/ui/lib.mjs`. The queue for the chip can be long: plan few runs, each with many pictures. One command per turn, no waiting loops. No command over about two minutes. Change nothing outside your own report and scratch folder. Nothing is published, nothing goes into git.

Write `review_board/chaosgame_r3/<your name>.md`: PASS or NOT YET first; then the list of last time; then what must change now, most important first, each with how you saw it (time, size, steps, picture); then wishes, kept apart. Say what you did not check. Reply in ten lines at most.
