# Toy Universes, board, round 4

Page (frozen, will not change under you): http://127.0.0.1:8798/app_toy4/toy.html
The same world inside the whole page, with "What's going on here?" and the strip of worlds (the page above shows neither): http://127.0.0.1:8798/app_toy4/index.html#toy.
What you saw last time: http://127.0.0.1:8798/app_toy3/toy.html
Source: `app_toy4/src/worlds/toy/`. Intentions: `design/DESIGN.md`, `design/MUSTS.md`, `worlds/BUILD.md`.

**The test:** a passer-by who cares nothing for science cannot look away, and someone who has read the book finds real depth. World 1 (http://127.0.0.1:8798/app_r6/index.html) is the standard it stands beside.

**Two jobs, in this order.**
1. Your own report of last time, `review_board/toy_r3/<your name>.md`: go through "must change" one by one. For each: MENDED (and how you saw it), NOT MENDED, or MENDED BUT (what it cost). Do not take the builder's word.
2. Then look at it afresh, as if for the first time. Something new that is wrong counts as much as something old.

Your job is to find what is wrong, not to approve. Claims made by the builder and not checked by anyone else: the first minute, the cut that leaves two curls, what the page says after a press, and the live run (6,000 pictures, none late, none left out).

Rules: every browser command goes through `python3 tools/slot.py --max SECONDS -- cmd` (timings with `--alone`); launch through `app_toy4/tests/ui/lib.mjs`. The queue for the chip can be long: plan few runs, each with many pictures. One command per turn, no waiting loops. No command over about two minutes. Change nothing outside your own report and scratch folder. Nothing is published, nothing goes into git.

Write `review_board/toy_r4/<your name>.md`: PASS or NOT YET first; then the list of last time; then what must change now, most important first, each with how you saw it (time, size, steps, picture); then wishes, kept apart. Say what you did not check. Reply in ten lines at most.

**Before you report these, they are known and being worked on (next set):**
- **After your own cut across the first wave the words are often wrong.** In 72 of 80 computed cuts the wave closes again within two seconds and leaves a small piece that grows; in 8 nothing is left, and in 2 of those the page still says "You cut a wave. Watch what the two ends do." The passer-by was right last time. The sentence will follow what the cut did.
- At 1280 in the whole page the strip of worlds covers the first line under More, "Choose a rule" (found 00:55 by the builder; next set).
- Two colours inside one ring at about 45 s: not changed in this set. By the builder's figures five pieces left by the push grow, meet and join, each keeping its own colour. (Left out of this brief by the lead until the rival reported it. Whether it looks like a fault is yours to judge.)
- Undo beside "Show me" is off in this world until a test shows that it brings everything back.
- Words come 5 to 9 s after some presses. A link to five minutes of small waves needs about 44 s to catch up, and its sentence goes after 5 s.
- Plainer words for "crowding", "from front to back", "This rule from the 1991 program", "All the sand has rested". Hodge starts as a blue tangle. 50 to 62 s is thin. One cell by hand is not there. The 1991 screen of this world is finished and comes next.

---

# The builder's text (shortened by the lead)

**What is new since app_toy3**
- **"Cut a wave"** plays the show's own opening: one clean wave, one cut, two curls and nothing else. Counted in the model: always two from 1.6 to 40 s after the cut, three for two short moments before that.
- **Two halves stay in the picture** while the page speaks of two, in "Show me" and after a visitor's cut (1280 and 390, with and without the explanation open).
- **A press colours only the sand it raises**, and "Your wave died out" is said only when nothing of that colour stands any more.
- **No count just after a push,** when every broken edge looks like two ends. A sentence goes when the sand it speaks of has changed.
- **The dark before the small waves** is 200 ms (read from the canvas at 2560x1440); it was about two seconds.
- **"Small waves"** is the one name on the page; "Swimmers" is left only in links. Eat looks ahead and starts afresh before everything stops. The maze act is 17 s, was 30.

**Checks:** truth 75/75, rules 14/14, touch 23/23, panel 30/30, joint 32/32, guard 25/25, seen 23/23, bench 21/21, sound 8/8, acts 99/99, random pressing 8/8, claims **5/6**. Live, alone, 2560x1440, 100 s: 6,000 pictures, none late, none left out.

**The one that fails, taken in by the lead:** LIFE chosen by name can leave a nearly empty bed with a few blinkers. From seven rules at five moments: 1 of 35 in this set, 0 of 35 in app_toy3; straight after RUG, 3 of 4 here and 2 of 4 before. Too few to say which set is worse. The next set sows afresh.

**Changed after a failure, so look twice**
1. The help line about 0.34 took four lines and was shortened.
2. After a choice of small waves by name most cuts through one heal (1 of 20 left two), so the page no longer asks for a cut there, only after "Watch the small waves travel" and at the end of the show.
3. The test of "Cut a wave" expected 12 curls from the old crowded picture; it now expects 2.
4. Random pressing allowed the eye to stand 2.3 away; the small waves open at 2.45 on an upright screen, in app_toy3 too. The limit is now 2.46, from the page's own numbers; an eye planted at 2.6 fails.

**Added later:** the live test, alone, caught exactly the six late pictures planted on purpose; skipped pictures and a long darkness too.

**Engineer, please first:** the live run on your own script, old stories run again, and whether anything of the strip or the explanation still reaches outside `app_toy4`.

**Not checked by anyone:** a real phone, Safari, a slower Mac, the sound by ear.

Queue: you may use `python3 tools/slot.py --first --max SECONDS -- cmd`, one ticket at a time, 390 s at most; `--alone` only for timings. Five builders use the same line tonight, so a ticket may wait 1 to 10 minutes.
