# Building worlds 2 to 6 (from the night of 30 December 2026)

Tony has judged world 1 ("yes", hypnotic, likes the sound): *"keep working on this through the night, take any decisions yourself... Looking forward to seeing the fabulous results!"* Decide, note it in your `DESIGN.md` under "Decisions", go on. Do not wait for answers.

**The aim.** "Visually stunning, intellectually engaging... phenomenal, truly awe inspiring." His test, from 1991: each module was *strangely engaging to watch, almost hypnotic*, for people who cared nothing for the science and for those who had read the book. Beauty in motion comes first; a correct but dull world has failed.

**Look at world 1 first**, as frozen in `app_r6/`: run `app/tests/show/look.mjs` or your own page and *look at the stills*. Yours must belong beside it: coloured pigment grains, one low lamp, real shadows, nothing glows, matt and tactile, dark and rich. DESIGN.md section 5 has the pigments and lamp.

**Order of work. Do not skip ahead.**
1. **One still** at 2560x1440 of your best moment, on the graphics chip, in the bed's look. Look at it hard, as a stranger would, beside world 1's. Redo it until you would hang it on a wall. Report back with its path. *The lead and the art director pass it before you go on.*
2. **Twenty seconds in motion** of the opening: frames looked at, a contact sheet, and a timing at 2560x1440 (run alone). Report back.
3. The first minute, the touch, 'almost the same' with both results left to see, words (12 at most, plain), sound (made from the motion, off until asked).
4. The bench ('More'): gating must-have, presets, undo, link, pause, step, speed. Phone. Reduced motion.
5. Random clumsy visits on the real page (see `app/tests/whole/clumsy.mjs`), lost device, closing and opening ten times.

**Where.** Yours alone: `app/src/worlds/<name>/`, `app/tests/<name>/`, `app/<name>.html` (opens your world by itself, served at `http://127.0.0.1:8798/app/<name>.html`), and `worlds/<name>/`. Copy `worlds/<name>/model/` into `app/src/worlds/<name>/model/` once and work there from then on; the copy in `worlds/` stays as evidence. The server serves only `/app*`. Never touch another world, the rest of `app/`, or `app_r*/`.

**Shape.** Export `world = { name, title, needs, open(host) }` as in `worlds/ENGINE_PLAN.md` section 2. The engine is being cut out of world 1 at the same time, so use a small stand-in host in your own folder, on your own device; free everything you make through one scope. Copy small pieces of world 1 that you need (lamp, tone, finish, grain hash) into one file, `borrowed.js`, saying where each came from, so they can be swapped for the engine's. Use `worlds/shared/store.js` through a copy named in `borrowed.js`.

**The graphics chip is shared.** *Every* command that opens a browser goes through `python3 tools/slot.py -- ...` (at most three turns at once for everyone; `--alone` for timings, sparingly; `--max` seconds, 300 by default). Keep each turn under a minute if you can. Never start a browser outside it, and never leave one open. One other process at a time, 1.5 GB at most. Playwright helper: `app/tests/ui/lib.mjs`.

**Budget** (Mac mini M4, 2560x1440): 60 frames a second, all passes within about 9 ms. Name what gives way on slower machines.

**Rules.** No git, no publishing, no downloads, no installs, no messages to anyone outside. WGSL: `ref` is reserved, `layout:'auto'` prunes bindings, count uniform sizes, catch compile errors. Every claim from a run; each test can be shown to fail; report failures plainly. A picture that looks right is not evidence that the mathematics is: compare the chip's numbers with the 64-bit model. No claim to be first or new.

**Reports to the lead: under 200 words, with paths of pictures.** Say what you think is weakest.

**The host contract is written** (30 Dec, 22:20): `app/src/engine/HOST.md`. Build to it from step 3 on. World 1 now lives in `app/src/worlds/pendulum/`; shared pieces are arriving in `app/src/engine/`. Do not import from `app/src/picture`, `app/src/model` or `worlds/`: copy what you need into `borrowed.js`, or import from `app/src/engine/` once a file is there and HOST.md names it.

**For every world** (lead's decisions): words and buttons are world 1's cream paper labels with dark serif at the foot; where 'almost the same' uses two things, they are steel and brass; Pause, Sound and More stand together at bottom right, in that order.

**Styles leave with the world** (31 Dec): put your CSS in a `<style>` element inside `host.root`, never as a link in your own page; the worlds share class names. **The store** is now `app/src/engine/store.js`; import it from there and drop your copy.

**Prepare your shaders** (31 Dec): export an optional `prepare(gpu)` on your `world`, giving a list of functions that each build one pipeline; see `app/src/engine/HOST.md`. The page then builds them quietly while another world plays. Do it before your frozen copy.

**From Toy's engineer** (31 Dec), check each in your world before your copy is frozen:
- Nothing may stop the page for more than a few ms: catching up after undo, a link or a long story is spread over frames.
- If a slow spell lowers the picture's fineness, it must climb back once frames are quick, without see-sawing.
- `quiet(true)` and a hidden tab: no sound at all.
- Tests load everything from the page's own folder (`PAGE=app_xxx`), never from `/app/` by a fixed address, or a frozen copy tests somebody else's code.
- Plant faults and show the tests catch them: Toy's caught 2 of 11.

**What More opens** (lead, 31 Dec; replaces the single long row, which ran off the edge at 1280 wide in two worlds):
- Desktop: a paper panel at the right, above the foot, at most 340 px wide, with short labelled groups stacked under one another, as Attractors' phone panel already has. It scrolls up and down if it must, never sideways. The picture moves over so that its subject stays in view.
- Phone: a slip rising from the foot, at most 45% of the height, scrolling up and down, with the subject still visible above it.
- Order of groups: pictures or presets first; what one can change; time (step, slower, faster); yours (undo, redo, keep, copy a link). Undo also stands at the foot whenever a hand has changed something.
- Test at 1280x720 and 390x844: every control can be reached and none is cut off sideways.
World 1's row fits and stays as it is until the set is judged together.

**The queue for the chip** (lead, 31 Dec, 03:29): `tools/slot.py` changed. A run with `--max` over 400 counts as long, and whoever wants `--alone` now waits for it outside the door, so short runs go on beside it. Keep runs under 400 seconds and split longer ones; use `--alone` only for timings, never for pass or fail.

**Tests must be shown to fail** (lead, 31 Dec): Toy's suites caught 2 of 11 planted faults and Attractors' none of 11. Every world's suites get a switch that plants faults one at a time in what is served, never in the files, and reports how many were caught. At least: sound while hidden, a wrong number, wrong words, a dead control, a dead Undo, a link that loses something. The engineer adds their own that you have not seen.

**`app/` gets only whole, tested sets** (lead, 31 Dec, 05:08): edit in a scratch copy, and move files into `app/` together, once the page has been seen to open with exactly those files. Tonight a half-done shader edit in `app/` closed one world's page and spoiled another agent's run. Before each install, open your page once and read the console. After it, the page is byte for byte what you tested.

## This folder is public now

Since 31 December the folder is its own git repository, pushed to a public place. Only the lead commits and pushes. Write nothing private in any file: no names of other programs or projects on this machine, no personal details.

## Open the page without a browser before you queue (31 December)

A turn on the chip costs about 25 minutes of waiting. The Chaos Game lost one because its page stopped while loading, which its node suites could not see. Before you queue anything on a changed copy, build the whole page on a stand-in, run some seconds of frames and press every button; the Chaos Game's `opens.mjs` does it in under two minutes and can be copied. It does not see pictures or shader mistakes.

## Captions above buttons (31 December)

The new button words are longer, so on a phone the buttons can take two rows and cover the caption (found in Toy with "Stop comparing"). The caption and the phone panel sit above the buttons' measured height, not above a fixed one. The check of fit covers every combination of buttons that can occur, at 390, 740, 900 and 1280 wide, and waits until things have settled.

## Work on the processor (31 December)

Planted faults and long sums that need no browser: at most three processes at a time for each builder, started with `nice -n 10`. Eight or nine at once (seen at 09:32, load 19 on ten cores) slow the person who is using the Mac and make every timing on the chip worthless.

## Going first (31 December)

`tools/slot.py --first` takes the next free turn ahead of the queue. Only the world the lead has named may use it, with at most two runs at once. Named now: the six reviewers for app_cg4, app_toy3, app_att4, app_for2, app_r7 and app_man2 (one run each at a time). Since 16:20 on 31 Dec also Forgeries until app_for3, one turn at a time (the strip first). Since 18:24 on 31 Dec also the engine step (World 1's builder), one turn at a time, for its own tests only, until it is installed. Since 02:20 on 1 Jan Toy's builder until set 5 is in (the reviewers of app_toy4 are done). Since 03:05 the six reviewers for app_att5, one ticket each at a time. From 04:05 also for app_cg5 (one ticket each in all). From 04:37 the Chaos Game's builder for y29 (bent plants cut off on the phone). From 07:58 on 1 Jan the six reviewers for app_for3, one ticket each in all. From 08:25 old planted faults of a set already installed use the ordinary queue, without --first; only what a set needs to get installed, and the board, stand in the front line. From 09:25 also the Chaos Game's builder for y31: one ticket at a time, each filled to about 395 s. For everybody: fill a ticket with several suites; it waits as long for 60 s of work as for 390.

## A check says what it saw (31 December)

A check of layout first asserts that the thing it measures is there: exactly the intended buttons visible, two rows where two are meant, the panel really open. Toy's fit check passed 30 of 30 without ever showing the extra buttons; a planted fault gave it away. Forgeries and world 1: the same before your suites run.

**A press on the caption** (31 Dec). Either it does something (World 1: opens its page) and the pointer shows a hand, or it goes through to the sand. Never nothing.

**Timings and the load** (31 Dec). `--alone` keeps others off the graphics chip, not off the processor, and Tony works on this Mac too. slot.py now prints the load before and after every `--alone` run. A timing that fails with a load above 8 is repeated, never explained away; one that passes counts. Never stop or slow a program that is not ours. All our own processor work runs at `nice -n 10`, at most two at once per builder while the load is above 15.

**The queue is fair now** (31 Dec, 11:45): whoever asks first goes first; `--first` still goes ahead. Until then a lock let in anybody, and one run waited 80 minutes while younger ones passed. Before you queue a run, take out those it replaces.

**One of the three turns belongs to the ordinary queue** (31 Dec, 12:20): `--first` goes ahead for the other two. Before, runs with `--first` followed each other so closely that 28 ordinary runs stood still for an hour.

**A planted fault counts as caught only when a check names it** (31 Dec, 12:35). A run that ends in a time-out, a crash or a page that never starts prints STOPPED and is not a catch. World 1 found four such cases among 52. Every builder: look through your list for them before the next brief and say how many there were.

**The shared engine closes** (31 Dec, 12:40): `app/src/engine` gets one more install from World 1 and then stays as it is until app_man2, app_for2 and app_toy3 are frozen. After a change that cannot reach your world, repeat only opening, words and one live minute, and say so in the brief.
- Since 12:35 on 31 Dec, `--first` is first come, first served among itself as well. Take a waiting run out of the queue when a newer one replaces it.
- End only processes you started yourself, by their number. Never `pkill` or `killall` by name: other builders' tests have the same names (31 Dec, 13:08).
- Every test ends by itself: give it a limit (120 s for tests without a browser). On 31 Dec one turned for 65 minutes at full load and made every timing worse.
- Since 14:27 on 31 Dec, while a `--first --alone` run waits, nobody of the ordinary queue starts: before, two turns were refilled while it waited for the third, and the front queue stood behind it. Ask for `--alone` only for timings, and put several timings into one run.
- Since 14:39 on 31 Dec the shared `launch()` in app/tests/ui/lib.mjs refuses to open a browser outside a turn. A test that opens one by itself must ask the same.

**Disk** (lead, 31 Dec, 18:00): the Mac's own disk had 11 GB left and our scratch folder held 84 GB of it, because every scratch copy of `app/` carries about 850 MB of old test pictures. Copy without them: `rsync -a --exclude 'tests/*/stills' --exclude 'tests/*/shots' --exclude 'tests/*/out' app/ COPY/`. Delete your own copies as soon as the next one replaces them, only those you made yourself, and look before you delete that no waiting run uses them. Large sets of pictures go to `/Volumes/SSD1/code/research/chaos/worlds/progress/tmp_<name>/` (not in git), after `mount | grep SSD1`. Under 8 GB free, stop making pictures and tell the lead.

**Syntax (31 December, twice the same slip).** For a `.js` file with an import in it, `node --check file.js` (node 22) says nothing at all, even when a name is declared twice; `.mjs` files are checked properly. Before a browser run, really import each changed module, or check it as a module: `node --input-type=module --check < file.js`.

**Reserved names in shaders (31 December).** Before a browser run of a changed shader: `node tools/reserved.mjs FOLDER`. WGSL keeps 146 words for itself (`from`, `ref`, `where`, `of`, `filter`, `target` ...), and a page that uses one as a name never opens. The list was compared with the W3C specification on 31 December. It does not compile: other shader errors still need a browser.

**Captures of the 1991 program (lead, 31 December).** `tools/original/chaos.mjs` runs on the processor only (DOSBox in WASM) and needs no turn of `slot.py`: `nice -n 10`, one at a time for everybody, not while the load is above 8.

**Live run, rule changed (lead, 31 December, 20:49).** Late pictures and pictures left out count together: at most 2 in a live run alone at 2560x1440. Before: at most 2 late and none left out. Changed after a result (Chaos Game, 0 late, probably 2 left out of 11,401), because a viewer sees the same in both cases; every brief says so. A frame can come on time without a drawing (two pictures already waiting for the chip), so count drawings, not only gaps between frames, and record the moment of each.

**No command that could raise a question (added 1 Jan, 01:04).** Nobody is there to answer a permission question, and the command then hangs for good (Mandelbrot 80 min, Chaos Game 33 min). So: no zsh shorthands like `${(f)X}`, no arrays, no `$((...))`, no `rm -rf`; plain loops or Python. Long chains detached with nohup and a log, so that they outlive their builder.

**A chain stops at, or at least reports, its first red line (added 1 Jan, 01:37).** Three failures stood unread in running chains tonight. Each ticket that ends with a code other than 0 wakes its builder at once; the builder tells the lead in the same hour.

- A new or changed test gets a short trial beside the others before it is given a turn alone, and every test gives up by itself after 20 s if what it waits for does not begin (1 January: one new test used up 395 s alone and measured nothing).

**Is it the page you mean? (Mandelbrot, 1 Jan.)** `lib.mjs` opens port 8798, which is `app/`, when `PORT` is not set, and a test on the wrong page looks like a result. So before the browser starts: stop unless `process.env.PORT` is your copy's port, and
`for (const f of FILES) if (await (await fetch(BASE + f)).text() !== fs.readFileSync(COPY + f, 'utf8')) { console.log('WRONG PAGE:', f); process.exit(3); }` with the files you changed; try it once with the wrong port.
- **Flashing (1 Jan 2027):** no screen, modern or 1991, flashes more than twice a second over any larger part of the picture, at any speed or key a visitor has, in the show or on its own. A flash is light to dark and back at the same place by a tenth of full brightness or more. Counted on what is drawn; the too-fast version planted must be caught.
- Flashing, added 1 January 08:38, for all worlds and the 1991 screens: two limits side by side. (a) The joint count (a quarter of any window a third by a third swinging together): at most 2 in any second. (b) The largest joined patch with three or more flashes in the same second: at most 1 %, counted for single places AND for the mean of small blocks (about 13 px on a page 1280 wide), because the eye averages neighbouring dots. The mean is taken of linear light, dot by dot, never of stored colour values or of a picture shrunk by the browser. Each in light and in saturated red. A count runs until the largest patch no longer grows, 30 s at least for the worst cases. "Clean" names the limits, the length and the exact files it was counted on.
- Installing, added 1 January 09:23: a set made before a change in app/ must not undo it. Install only files you changed yourself; compare each with app/ as it is at that minute; the x1991 folders and app/tests/x1991 belong to the 1991 builder, and their sums before and after an install must be the same.

**Every press answers (1 January, 09:35; on the lead's order, for all worlds' next sets).** Example: `app/tests/forgeries/states_list.mjs`, `states_dry.mjs`, `states.mjs`. They come into `app/` with the next Forgeries set; until then there are copies to read in `worlds/forgeries/tests/` (`states.mjs` runs only from its place in `app/`).
- **What it asks:** every offer and every "Show me", pressed in every state of the page. On `app_for3`, 89 of 317 pairs broke a promise after all suites had passed.
- **States by presses:** list the moments of the show, by hand before and after the rain, close, far, paused, while something else runs, in another picture, after an answer. Press the real button; if it is hidden or switched off, count the pair as not offered and print how many.
- **Promises:** (1) within 3 s something new is said, or the thing itself is there; (2) a "Show me" gets there within 30 s and is never silent for more than 3 s on the way; (3) if a button refuses, it says why; (4) what is shown can be seen, also from close by; (5) if a press lets time go on during Pause, the button says so at once and the sound comes back; (6) no errors.
- **What is no answer:** a line that stood there before the press, or that belongs to something else already under way. The first version of the judge counted such lines.
- **Without a browser:** node loads the real `world.js`, `ui.js`, `sound.js`, `show.js` and store; `registerHooks` (node 22.15 or later) swaps a few modules as they are loaded, so no file is changed.
- **Own clock:** `performance.now` and `setTimeout` are ours; each picture moves them on by 1/60 s, then lets what is due happen. Run it once more as a slow machine (`SLOW=3`: 20 pictures a second, answers three times as late); that run found faults of its own.
- **Made up, and so not tested:** the chip (it only counts steps), the picture, the worker's answers and how long they take, the layout. Say so in the brief.
- **Sample in a browser:** some 17 pairs, one or two of each kind, through the same judge, with the real chip. Eleven filled one ticket of 400 s, so plan for two.
- **Planted faults:** one for each new promise, changed as the file is loaded (`FAULT=name`); the check that is meant must name it. Also run the version that is installed: it must fail where a fault is known.
- Panels, added 1 January 10:02, for all modern worlds: opening and shutting a panel in quick turn must not slide the picture to and fro. The picture sets off at most once a second, with "calm" too (`app/src/engine/hold.js`, test `app/tests/engine/hold.test.mjs`). One press still moves it at once.
- Results from 09:54 to 10:01 on 1 January do not count: a test had started itself 3,200 times and no process could be started. A file that starts node again carries a mark in its environment and never starts itself a second time.

- **A test that starts node again (1 January, 10:02, Chaos Game).** `paused.mjs` started node with `--import paused.mjs` to plant a fault; on a run without a fault the loaded file took itself for the suite and started the same again: 3,219 copies, and from about 09:54:50 to 10:00 nobody could start anything.
  So: whatever is loaded with `--import` is a file of its own that starts nothing, and every file that starts node counts itself in the environment (`NEST`) and stops with an error at 2. Example: `nest.mjs` of the Chaos Game, which comes into `app/tests/chaosgame/` with its next set.
- Pause, added 1 January 10:08, for all modern worlds: a press that needs time (a new picture, "Show me", sand thrown or poured) lets time go on, the Pause button says so at once and the sound comes back. A press that needs no time leaves Pause alone. Speed buttons leave Pause alone and say in one line that the new speed starts with Play. Never an empty or unchanged picture under new words.
- Panels, second part, added 1 January 10:12: the panel is light paper itself. One `makeGate()` (`app/src/engine/hold.js`, bd5bef85d253) before every opening or shutting of "More" and of "What's going on here?", by button or key: held keys (event.repeat) do nothing, a press within .3 s of the last one that counted does nothing. One `makeHold` per world for everything that moves, fed with real SECONDS.
- Moving camera, added 1 January 10:20: while the camera or the whole picture moves, three limits hold in every second: (1) a joint count of at most 2; (2) a joined patch of at most 1 % in means over 1 degree (about 40 px on a page 1280 wide); (3) in 13 px means, places with three flashes in the same second fill at most 25 % of any window a third by a third (WCAG's own window; third limit added 10:20 on the engineer's advice). The 13 px patch is given beside them. A standing picture keeps both limits at 13 px. Every world's show, every "Show me", and the fastest wheel, fingers and keys a visitor has are counted on the real page before an install.
- Flashing, the counter (the engineer's, 1 January 10:18): `review_board/flashing/flash_lib.mjs` reads every drawn picture on the chip; `show.mjs` saves a whole show with stills, `more.mjs` the panels, `series.mjs` counts what was saved, second by second, in light and red, at 13 px and 1 degree (40 px). Use it, do not change it; a wish goes to the engineer.
- Flashing, how to count your world: from `review_board/flashing/`, `python3 ../../tools/slot.py --max 380 -- /bin/zsh -c "COPY=app_x EVEN=1 node show.mjs mandelbrot 110"`, then without a ticket `ALL=1 node series.mjs NAME.gz` with the name it printed. First look at the mean light: 0.0000 throughout means the picture was not read and the zeros are void. Then compare the printed sums with your files. Clean under a moving camera: the three limits of the line "Moving camera"; `series.mjs` prints the third as "fullest window".
- **Flying over fine detail (lead, 1 Jan):** the shared mend is a camera's blur over about .2 s of real time, in linear light, together with a slower flight; labels and controls stay sharp, the picture is sharp as soon as the eye rests. One shared part under `app/src/engine`, made by Magnets' builder; no world writes its own. Estimates only choose the mend; the real page's count decides.
- **Movement by the visitor's own hand (lead, 1 Jan):** wheel, pinch, drags and held keys are counted at the fastest AND at a middle speed (changes about three times a second), in every world: a blur of .2 s removes the fast ones and leaves about half the contrast of the middle ones (reasoned by Toy's builder, to be measured).
- **Before a count, compare the files the port serves with your own** (sums): on 1 January a count of Toy read another builder's copy and was void. A count whose log does not name the sums does not count.
- Each scratch copy gets its own port, and the count's script stops if the served sums differ from its own copy.
- **The shared blur is two files:** `app/src/engine/blur.js` (sha1 125160e55780) and `app/src/engine/gpu/gpu.js` (sha1 625f30acf68a). A world with its own createTexture must pass `viewFormats` on there, or the picture stands still without an error and a count reads 0. **A count in which the picture does not move is void:** every count says how many of its pictures differ from the one before.
- **Length of the blur: always the file's own number, `seconds`.** The fading mean's time constant is half of it (`seconds` .2 = time constant .1 s, the same width as a plain mean of .2 s). No "blur of .1 s" without saying which.

- **Slow hands too (1 January, from Toy's count):** fine stripes flash at much lower speeds than wide shapes. With no effect at all, Toy's Tube at 150 px a second gave 2 / 1.9 / 81 and JAZZ 3 / 1.9 / 100, while Ripples was clean up to 250. So every movement by the visitor's own hand is counted at the fastest speed, at a middle speed, and slowly (drags at 100, 150 and 250 px a second, wheel and pinch to match), and on the finest pattern the world can show, not on the kindest one. The brief names the pattern.
- **Count what the eye sees, not what the canvas holds (1 January, from Mandelbrot's count):** a page that darkens or fades its canvas by a style (filter, opacity, a sheet above it) changes the light without drawing a new picture. Every count mixes those in, per drawn picture and while nothing is drawn. Small pictures in panels count as well.
- **`--safety` (1 January, 11:53):** only for counts of app/ itself and of the files that go into app/ next. Counts of later sets and of looks go with `--first` or in the ordinary line.
- **Different pictures are not proof of movement (1 January, from Mandelbrot):** trembling grains or edges change every picture even at rest. A hand count therefore also names how far the view itself went (pixels, halvings, degrees) and is void if it stood.
- **One run is not enough near a limit (1 January, from Mandelbrot: .69 once, 1.22 the next time):** any case that comes out above 70 % of a limit is run three times, and the worst counts.
- **Clearing a world for Tony:** builder's and engineer's lists clean on the same sums, for the desk first; the phone has its own count (390x844, fingers only) and its own word.
- **Repeats must be able to differ (1 January, from Mandelbrot):** on the even clock a repeat can come out the same and prove nothing. Of three runs one goes on the browser's real clock, and each starts at another moment. The worst case of every world is also run once on the real clock before the world is cleared.

- **Count the darks too (1 January, from Forgeries):** the picture went dark eight times in 11 s after one press, and every flashing figure was inside its limits. So each count also lists when a dark begins. One press brings at most one dark; without a press at least 5 s lie between two. A page test holds this for every "Show me" and for the show.
  A held key, a wheel that goes on turning and a pinch each count as one press. The rule about darks is about comfort: an installed world inside the flash limits can be cleared with a plain word to Tony about its darks; the next set must keep the rule.

- **Hand cases also from close in (1 January, from Toy):** fast drawing read 0 on a fresh page seen from far off and 15.6 % of a window after the wheel had brought the view in close. So each kind of hand movement is counted from the usual distance and once more from close in, and for everything that can be moved by itself (a Julia set, a leaf, a hill), not only for the whole view.

- **Against flashing, in this order (1 January, after four refusals of the running-mean blur):** move more slowly and keep the sand sharp; hold the light together while the picture moves (`band.js`); a short dark; blur only as a stopgap in an installed world. Blur of sand looks like hair or knitting, already in reduced stills.

- **When does a camera move? (1 January):** from 60 px/s at 2560x1440 (30 px/s at 1280x720), taken at the place that flashes (in a zoom the middle stands while the edge moves). Below that the picture looks still and what flashes is the sand itself, so the standing limits hold: 13 px patch at most 1 %, joint at most 2. Every count, old ones read again too, gives for each second the speed, the 13 px patch and which limits apply.

**Changes of direction (1 January, 13:40).** Fingers, wheel and every held pair of keys are also counted with a turn at every stroke, not only in one direction: in Mandelbrot one single wrong picture at the turn gave 2.97 % where the one-way case gave .37 %. Every count ends with a search for single odd pictures (one that differs strongly from both neighbours while those two are alike) and with the list of darks. A world's page tests hold: no such picture at a turn.

**Distance (1 January, 13:45).** Every hand case, drawing included, is counted at the opening view, half way and close in, and the log names the distance for each run. Toy was cleared although its drawing had been counted only close in (far .35 and .40, up to .95 %) and from far off (1.67 and 1.90, .02 %), never at the opening view (far 1). The map in Magnets and the tree in the Attractors zoom by wheel and fingers, so the rule holds there too. A view that cannot zoom is counted as it stands.

**After every install, the whole list (1 January, 14:00).** A mend against flashing goes in only with the world's whole list of page tests run on exactly the files that go in, also the slow suites on truth of captions and framing, and the count of checks compared with the run before. In Toy four checks had been red since the morning's mends and nobody had run that suite. Whoever installed a mend today without it runs it now and reports the reds by name.
For a small flash mend in app/ the order may be: before the install every test without a browser, the flash counts, real keys, captions, framing, opening of the six worlds, cost once; the rest of the browser list right after it, and the install is taken back if something new is red and cannot be mended. The world is cleared only when the whole list is through. For a new set everything runs before.

**A speed limit for the hand must not swallow movement (1 January, 14:25).** In Forgeries the top speed threw away the rest of each wheel step: 20 notches moved the eye from .672 to .656 map widths instead of .160, and "close in" counts never got close. After every change to hand speed a page test checks: wheel, keys, fingers and drag reach the nearest and the farthest view, in about as many steps as in the frozen copy of the last round, and the distance reached stands in the log of every count.

**Hand cases also on the liveliest picture (1 January, 14:56).** Drawing in Toy was clean on the opening pattern at every distance and far over the limits on Tube and JAZZ. Each hand case is therefore counted on the opening picture and on the one that changes fastest or is roughest (Toy: Tube and JAZZ; Forgeries: the roughest sand; Attractors: the thin sheets; Chaos Game: four shapes). "Show me" and every choice under More belong to the list; a world is cleared only for what stands in the engineer's own log, by name.

**Waiting for another job (1 January, 15:00).** Never wait with `pgrep -f` or a search of the process list for the job's name: the waiting command finds itself and waits for ever (Attractors lost half an hour). Wait on the process number or on a last line in the job's log, and look in the line once after queueing: `ps` must show the ticket.

**Open the page once first (1 January, 15:49).** Every script that waits for the chip first opens its page once: not ready within 15 s, it prints the error and stops. In Mandelbrot a page that never started (one name used twice, which the syntax check does not see) held a turn for 300 s.

- 1 Jan 16:51: **Hand counts also with "less motion".** Every world counts its worst hand cases (drag, wheel, fingers, keys; close in and from the opening view) once more as a visitor who asks for less motion, on the frozen files. Reason: in The Chaos Game a pulled leaf flips between two shapes only there. What is cleared is cleared for ordinary motion unless the log says otherwise.

- 1 Jan 17:29: **Imports first.** Before a copy is queued for the chip: `node tools/imports.mjs <root of the copy>` (no browser; exit 1 and the missing name). The syntax check does not see a name that another file no longer has; such a page never starts and has cost a place of 44 minutes.

- 1 Jan 17:33: **Slow to and fro belongs to every hand list.** One turn every half second, about 100 to 130 px/s, over the same place: arrows, + and −, wheel one notch, two fingers, drag (and drawing where there is drawing). Found in Toy: the light was held only from 220 px/s, and our cases were either steady or quick. At least the arrows and the drag also on the real clock. Without it a hand is not cleared.

- 1 Jan 17:34: **A hand case must show that it did something.** Every case logs how far the picture moved (or the view before and after); if nothing moved, it counts as not run, not as clean. And the list starts from what the page itself asks for (clicking, in Mandelbrot), not from a general list. Found in Mandelbrot: side arrows do nothing there, two clean counts were empty, and clicking was missing.

- 1 Jan 17:38: **Keys after a button.** Every world's page list has a check: click a button (Pause twice), then a key that moves the picture; the same after 'Show me' and Close. A focused button keeps only Enter and Space for itself. Found in Mandelbrot, where every key was dropped while a button had the focus.

- 1 Jan 18:05: **A show is counted over every round that differs.** Each world writes down how long one round is, what changes from round to round (place, seed, scene), and when it repeats; every different flight and scene is counted at least once from beginning to end, the closest one three times. 'The show is clean' names the seconds counted. Found in Attractors: five rounds fly to five places over 470 s, and only 150 s had been counted.

- 1 Jan 18:12: **Hand counts reach the ends.** The distances of a hand list include the nearest and the widest view the code allows (Toy .30, Magnets .0001 wide, Chaos Game .35 and 1.6), not only the usual ones; the log shows they were reached.

- 1 Jan 18:21: **Double density.** The showpiece screen is 5120x2880 at 2 device pixels per point (looks like 2560x1440). Every world's list has, on the frozen files, the show and the worst hand case once at 2560x1440 with deviceScaleFactor 2 (even clock with the size held, see "Full size held" below); the log gives the real canvas size. One --alone ticket a world for the real clock is granted, no need to ask. Found 1 Jan: all flash counts so far ran at 1280x720, density 1.

- 1 Jan 18:23: **Two counts at 2560x1440:** the whole picture, and the liveliest quarter (1280x720 points) at the raster of the 1280 counts. Same limits for both.

- 1 Jan 18:29: **One picture with every count.** Each counted case saves one still from its middle, and the builder looks at it before the figure is reported: a clean figure from an empty or wrong scene is not a result (Attractors' set 6 counted an almost bare table, Forgeries' "red view" was another view).

- 1 Jan 18:30: **A control repeats the fault's own recorded order,** every step before it included; do not shorten it. Chaos Game's shortened controls stayed clean twice (throw, arrows) and the runs proved nothing.

- 1 Jan 18:34: **Strokes at 2560x1440:** count the worst hand cases both with the 1280 speeds and lengths and with both doubled (the same share of the page); a hand on a large screen does either. The log names px/s and page size.

- 1 Jan 18:45: **Full size held at 2560x1440, density 2.** In a shared turn on the real clock the page steps its drawing size down and the count is of a smaller picture. Count on the even clock with the size held (a step makes the case void); real clock only with --alone, one ticket a world for the worst case.

- 1 Jan 18:55: **True size before the freeze.** Worst cases and the show are forecast (review_board/flashing/forecast.mjs) and then counted by true size at 2560x1440 on the candidate; freeze after that, and run the whole list once.


## The count by true size (the engineer, 1 January, 19:18)

The count by true size is proven, and only it clears a case for Tony's screen (2560x1440 points, density 2, canvas up to 5120x2880).

The Magnets builder's planted flashes and mine come out as reckoned. His two reds are explained: two recordings that began one picture apart; moved by one picture, all 187 are equal byte for byte.

WHY: a true window is about 10 degrees. On Tony's page it covers a quarter of the area it covered at 1280x720, so the old count can pass a flash that is over. One recording now gives two counts, the whole picture and true size. Same limits for both; both must be inside.

HOW, in /Volumes/SSD1/code/research/chaos/review_board/flashing/:
- With my recorders: BIG=1 FINE=1 node hand.mjs WORLD "case", or BIG=1 FINE=1 node show.mjs WORLD SECONDS. They save NAME.gz (whole) and NAME.fine.gz (true size).
- With your own: FL.save = FL.only = FL.fine = true before FL.on = true; wait for FL.t0 !== null && FL.end - FL.t0 >= ms; FL.on = false; then gather(page, '/abs/NAME.fine.gz') from fine.mjs writes the fine file and returns the whole picture's groups, for you to gzip as NAME.gz. Sheets in FL.over are mixed into both.
- Read both: node series.mjs NAME.gz and node series.mjs NAME.fine.gz (absolute paths work). The last line names the raster; keep it in your log. darks.mjs and odd.mjs take only NAME.gz.
- Don't change flash_lib.mjs, series.mjs or fine.mjs; a wish goes to me. Sums 56384d0a20d6, e2b35e48f263, 1d89d11a5b09.

RULES at this size:
1. Even clock with the full size held. Log the real canvas size and your page's own step; a step down makes the case void. hand.mjs marks that VOID for Toy and Mandelbrot; for other worlds it only says SIZE CHANGED, so compare the size with your own full size.
2. Real clock only with slot.py --alone: one ticket a world, for the worst case.
3. Drags and two-finger cases twice: the old px and px/s, and both doubled (PX2=1 in hand.mjs). Log the px/s. Keys, notches and clicks are not doubled.
4. Every case logs what it moved; if nothing moved it is NOT RUN. Look at the still from the middle (hand.mjs saves NAME_middle.png on the even clock), so that an empty scene is not taken for a clean one.

THE FORECAST (forecast.mjs, no chip, from your 1280 recordings): "over" means mend. "Near" or "under" clears nothing, because it can be too low: Toy's show was forecast at window 0 and 13 px under .1, and by true size it reads 8.2 and .69.

NOT TRIED: recordings longer than 105 s by true size. Look at the memory on your first long one.

- 1 Jan 19:37: **Openings first.** Every world counts seconds 0 to 15 of its show at true size before the rest: falling fine sand close to the eye can be clean at 1280 and far over at 2560x1440 (Chaos Game 99 %).

- **Changes count too (1 Jan, 20:10).** A recording that starts seconds after a change of pattern, scene, picture or plant says nothing about the change. Every world's true-size list holds: from before the press to 10 s after, for each change a visitor can make, and changes in quick succession.

**Changes are recorded from before the press** (coordinator, 1 January, 20:10). My cases used to wait 3 to 9 seconds after a change of pattern, picture, scene or view before the count began, so the first seconds after it were in no count. A list now also needs: from the show as it opens, by way of More, to each picture; from picture to picture in one page; back to the show; and quick changes, one every 2 seconds. Each from about a second before the first press to 10 seconds after the last.
In `review_board/flashing/hand.mjs`: `CHANGE='{"name":[[1,"More"],[2,"Hodge"],[12,"Eat"]]}' SECS=23 READY=6 BIG=1 FINE=1 node hand.mjs toy`. The number is the second of the recording, the words are those on the button, its spoken name, or a line of a menu. It works for every world. The log says when each press came; a button that is not there gives NOT FOUND and the case is void.
- **Hands must arrive** (1 January, about 21:10): on a busy chip the page skips hand movements, and the case counted is then slower or shorter than its name. Every hand count logs how many notches, moves or presses the page really received and at what pace, and is void if more than one in ten is missing. Slow pace is a case of its own: a slow zoom was far over where the quick one was clean.
- **Nothing held, nothing counted** (same day): every count logs the drawing size for its whole length, and seconds are named by the show's own clock, not from the first recorded picture.

**A whole notch must arrive.** At density 2 the browser driver delivers half of each wheel notch (Toy's reading, 1 Jan: -100 sent, -50 received; at density 1 the full -100). Log the deltaY the page receives; a count with half notches is a slow zoom and is named so; the whole notch is a case of its own.

**The hand in the middle of the show** (1 January, 22:45). A visitor may zoom in, press a card or move the view at any second of the show, and then stands close to whatever the show is just doing, or takes over its view. Count the nearest view, and the press of each card, in the liveliest and in the closest part of the show, not only at the start. (Chaos Game: 84 in the window where 25 is allowed, found only because the throw was counted from close by.)
- **Runs that differ are a finding, not chance (1 January, Attractors).** When the same press gives .73 in one run and .12 in others, write down the second of the show each press fell on before calling it scatter. Press by the show's own clock, half a second apart around the worst one, until the figure falls on both sides. The highest counts.
- **The longest quick way in and out (2 January, Forgeries).** Clean zooms had begun half way; from further off, 14 quick notches read 99.5 in the window on dry land. Every world counts at true size: widest view to nearest and back, whole notches as fast as a hand can, two fingers, held keys, over the place with the most contrast. And "What's going on here?" and More over the opening picture (Mandelbrot: 64.6, the view slid aside over .6 s; it steps aside in one picture).
- **What repeats by itself (2 January, Mandelbrot).** Two Julia pictures flashed at 43.9 in the window for as long as they stood there, because a ball flew the same arc every .36 s. Nobody had counted them: the lists held changes, presses and flights, not a picture left alone. Write down everything in your world that goes round by itself (balls, lamps, loops, demos, each picture a card can open), leave each alone for 20 s, and count it.
- **How long is "left alone" (2 January, Toy).** Ring in Small waves was clean for 15 s (15.6 / .42) and far over at 39 s (42.2 / 4.55), with nobody touching it: the picture was still growing and the camera still moving when the first count stopped. So everything that still changes by itself (waves that spread, a camera that follows or turns, sand that fills) is counted left alone for 60 s from the press, from the nearest view and the usual one, and longer if the highest second lies in the last quarter. What goes round unchanged needs 20 s. A short count holds for its own seconds and is written down with them. Seconds after the last touch, by the engineer's reading of the code: Chaos Game 85 (the camera swings over 57 s, the plant's sway is full only at 26 s), Attractors 90 until one sweep has been measured, Magnets 60 (longer while the map is being drawn), Toy 60 for every start, Forgeries 30, Mandelbrot 60 if anything drifts, else 20 for each ball. Once from the usual view and once from the nearest; the whole show counts as one of them.
- **Sliders at their ends (2 January, Attractors).** The speed slider under More had never been counted, though it runs the sand four times as fast even in the closest look. Every slider and setting that changes speed, brightness, size or number goes to both ends and is counted there, from close in as well as from far off.
- **One rule for speed controls in all worlds (2 January, lead).** Count first. If the top is over: the control stays as it is and shows what the visitor chose; the eye, the lamp and the changes of the show keep their normal pace; what moves on the glass runs at most as fast as counts clean at that nearness, softly, and as fast as chosen where there is room. While the cap is at work one plain line beside the control says so. The line is the same everywhere: "Close up, this runs more slowly. Zoom out for the speed you chose." It is shown only where zooming out really brings the chosen speed back; if it does not, ask the lead for another. Values from links go through the same cap. Slower settings stay. The capped top is counted three times.
- **Links carry only what the page itself can make (2 January, lead).** Values beyond that are brought to the nearest allowed one, with a dry test at both ends and a planted fault; nonsense is still refused. If that changes the picture, one line says so, the same in all worlds: "This link asks for something this page cannot make, so you will see the nearest thing it can." (wording from Forgeries).
- **A recording counts only if its picture moves** (2 Jan: four zeros in Mandelbrot came from a 1991 screen lying over the page). The script checks it in every quarter of the recording, not only as a whole, and voids the ticket otherwise; the only exception is a case that tests standing still, and then somebody looks at the picture. Cases that open a 1991 screen run last or on a fresh page. And the chip is served from a numbered copy that stands still while you edit the next one.
- **Work without the chip goes through `tools/dry.py -- cmd`** (2 Jan: nine such jobs at once put the load at 25 and made every timing worthless). At most five run at once over all worlds, and all pause while a ticket with `--alone` has the chip. For anything longer than about 20 s: dry searches, truth and show suites, recounts. Not for work that watches the real clock.
- **Copies of files (2 Jan):** a test that copies a folder first checks what it is about to copy: it refuses a folder that holds more than 200 MB, the scratchpad, or anything that is not an app copy. On 2 Jan a suite started in the wrong folder copied 28 GB and filled the system disk for three minutes. `tools/slot.py` starts nothing and `tools/dry.py` holds its job while less than 6 GB are free. A turn that says NOT RUN is void.
- **Less motion switched while the world runs (2 January).** Before each freeze, on the files to be frozen: `tools/slot.py -- env node review_board/flashing/calmswitch.mjs WORLD FOLDER`, with `SHOW=` for every Show me button, not only the first three, and the flight started by its button. A Show me that fails without an error is run once with `CONTROL=1` first: it may simply be over.
- **Three runs must be three different runs (2 January, found in the Chaos Game):** on the even clock the same script draws the same pictures every time, so starting the recording elsewhere, or simply repeating it, counts one run twice. Before runs are called "three", compare their recordings (same length and equal readings in the same seconds = one run). Shift the moment of the press by a third and two thirds of a picture, or for a wave, a weight or a place, move the eye or the press a little. For the place: look for the worst one first (Toy: the eye over the path of each wave; the one running away from the viewer read 5.63 where the usual place read .41).
- **Reading results (2 January):** notices of finished runs get lost. `tools/results_watch.py` or a reader of your own wakes you at a red, after two new results, and after 30 minutes at the latest. Try it on a finished result first: it does not know every form of result line (it said "nothing matches" while a finished count of Mandelbrot lay there).
- **Names used twice (2 January):** `tools/shadow.py` sees only names imported from another file. `tools/own_names.py FILES` finds a file's own function declared again further in (it cost Mandelbrot a ticket). Run both and the opening check on every new copy before anything goes into the line.
- **The eye first, then the press (2 January, Toy):** a runner that presses and then moves the eye to its place counts a picture with the calm band switched on for the first 1.7 s, which no visitor in place has. Place the eye, wait 4 s, then press inside the recording. The same place read 5.63, .68 and, in the right order, 14.62: a wrong order can hide a red. Name the bed the press was made on.
- **A show that starts by itself (2 January, Magnets):** repeating it, or starting the recording elsewhere, gives the same film again, because everything in it begins exactly on a picture (four runs of the opening read .77 each). Let the clock jump ahead by a third and by two thirds of a picture after things have begun to move, and let each run print that the jump happened; without that line the run is void as a repeat.
- **How long a run must be (2 January, the engineer, Toy):** a figure still rising when the recording ends decides nothing. Small waves read .58 in twelve runs of 13 s and .79 at second 52 of a run of 90 s. Leave at least 60 s after the press for anything that goes on moving by itself, and go on until the figure falls.
