# Fractal Forgeries, round 3: the referee

**NOT YET, for three things.** "River" now means one thing, and every count I checked is exact. But one sentence of the explanation is contradicted by the page's own figures, one new line calls the same hills different, and the three "Show me" buttons about the length of a shore show no length.

Page: app_for3, 1280x720. Four browser runs: the show left alone to 136 s; More by hand on the opening land; slider 6 and 3, and a typed 2.04. The fourth: the explanation of the shore with its three "Show me". Heights were taken out of the live page and counted again by my own sum.
On the processor I ran the whole rain on further lands at 768 cells: ten lands with two storms each, eleven moves of one hill on eight lands, four single drops left out on rough sand. These stand at the end of the rain, before the page's drying.
Pictures, logs and scripts: `/private/tmp/claude-501/s/596039168403/scratchpad/for3ref/` (`A1.jpg` to `A3.jpg` the show, `B1.jpg` by hand, `E1.jpg` rough sand, `C1.jpg` the explanation, `a.log`, `b.log`, `e.log`, `c3.log`, `cmp.mjs`, `shore.mjs`, `same.mjs`).

## My point of round 2

**"River" in two senses. MENDED.** At 112 s the show now says "Most of the rivers stayed where they were, but about 40% of the smaller streams moved."
- My own count from the heights of that moment: rivers 17.3%, smaller streams 40.2%. The page's own figures are the same.
- By hand I compared three more answers with my count, and all agree: one hill moved (1.7 and 1.6%), another drop left out (0 and .2%), different rain (17.4 and 40.0%).
- The words hold over the range. Different rain on ten lands, slider 0 to 10: rivers 2.7 to 29.9%, streams 11 to 39%. Only pattern number 12345 passes a quarter, and there the page would rightly say "Some of the rivers moved".
- The explanation now says "many of the smaller streams and some of the large rivers". True for the storm it shows.
- One drop left out on rough sand (slider 6 and 10, two drops each): nothing moved by more than .03%. "Nearly always" is fair.
- One hill moved: at most 5.9% of the rivers and 4.1% of the streams. "A little" and "about 2% of the width" are true.

Of my wording points, "pole", "Sand number" and "Set dimension" are mended; "its longest shore" is not. The wish about slider 1 to 4 is fulfilled: "The sand is a little rough, but too little for our way of measuring to show."

## What must change now

**1. "On rougher sand, changing to a shorter ruler makes a greater difference to the length."** ("The length of a shore", Measure a rougher shore.) The page's own figures say the opposite.
- "Show me" sets the shortest ruler, and the page (under More) then names two lengths, for 1/128 and for 1/64. So whoever looks compares exactly this one step, with the same step on the smooth sand.
- From heights I took out of app_for2 last round, at the end of the rain (the water's files are the same, byte for byte): smooth sand 2.65 to 3.05, **15%** more; rougher sand (the .6 of this button) 3.04 to 3.35, **10%** more. From heights taken out of app_for3, somewhat later: 13 against 11%.
- Read off the page itself: opening land 2.53 to 2.89, **14%**; slider 6 after one hill was moved 2.89 to 3.21, **11%**.
- It is the rule, not chance. That last step, after rain: smooth sand 11 to 15% (11 runs, mean 13); slider 6, 9 to 14% (8 runs, mean 12); slider 10, 6 to 10% (4 runs, mean 8).
- From 1/16 to 1/128 there is no clear difference either: 1.34 to 1.72 times on smooth sand, 1.51 to 1.80 at slider 6, 1.37 to 1.55 at slider 10. The builder's check used this pair, at 256 cells, on four lands of rough sand, with no smooth sand beside them.
- Only from the longest ruler to the shortest is it true on average (1.78 against 2.15 times), and the page itself calls the longest two "only rough".
- The reason is plain: the rain has made the smooth sand's shore winding too.
- What is true and can be seen with the button: "With the same short ruler, the shore of this rougher sand comes out longer." (3.35 against 3.05.) I checked that for this land only; do not make a rule of it.

**2. "These are different hills, and they get the same rain."** (new; app_for2 said "The sand has changed.") It comes at every move of the Roughness slider and every typed fractal dimension, and there the hills are the same ones, rougher.
- Seen at slider 6, slider 3 and a typed 2.04 (`E1.jpg`): the same ridge and the same valleys stand in the same places. Measured: the dry land at slider 6 agrees with slider 0 to .98, cell by cell (slider 3: .997; slider 10: .90). Another pattern number: -.09.
- The explanation says so itself: "The large hills stay as they are, and many smaller ones are added."
- The line is right for Different hills and for a new pattern number. For the other two: "The large hills stay the same, but the sand is rougher (or smoother) now. The same rain falls on it."

**3. The three "Show me" of the shore show no length.** (`C1.jpg`.) I pressed all three with the explanation open. Only the white line changes. No line of text names a length (the third says only "Running the rain again to bring these hills and rivers back."), and no number stands anywhere on the screen; the lengths are written only under More, which is closed then.
- The texts beside the buttons say "the shore comes out longer" and "a greater difference to the length". The reader cannot see either, and so cannot find out that point 1 is wrong.
- `EXPLAIN.md` itself promises "the figure for this ruler and for one twice as long" here. `shows.mjs` passes because it reads the note inside the program, not the screen.
- Say the sentence that stands under More in the line at the bottom left as well: "Measured with a ruler 1/128 as long as the sand is wide, the shore is 2.89 times that width. ..."

## The limits changed after a result

- **Rule of three live runs.** Acceptable as a description, weak as a proof: three runs of about three minutes cannot exclude a fault like the 10 + 9, whose cause is still unknown. Keep that run in the record as unexplained. By the brief, the rule was fixed before the runs it judges and all runs are reported; that is right.
- **Left-out pictures counted.** Stricter and more honest. Keep.
- **Dearest moment, .3 to 1.0 ms over app_for2.** I would not keep this. It measures against the last copy, which was itself allowed to be dearer than the one before, so the cost can climb by a step each round without ever failing. Set one fixed number of milliseconds, and list this world as over it if it is.
- **Rim, limit 6.** Good: clean 3.1 at most, planted 28.5 at least, so any limit between would do.
- **`pile`, `bench undo`, `same_show`, `deaf_rain`, `away_rain`, `covered`.** By the brief's account these make the check look at the right thing, not at less. Not run by me. "Two of two" for the opening is little.
- **44 planted faults not run, 15 without a record.** Until they have run, do not write that the suites catch them.

## Wishes

- 43 s: the label still covers the steel drop as it comes to its river (`A1.jpg`).
- "The line is its longest shore." "its" still stands for nothing. "The line follows the longest shore."
- The maths could add that the rain smooths the small details and winds the shore, so that after it the smooth and the rough sand are more alike than before. That is what the numbers under More show, and nobody says it.

## Not checked

The five "Show me" of "Hills and rivers" (my script did not reach them; the actions themselves I ran from More, all but the planet). The lengths after "Measure a rougher shore" as the page prints them: they are from its heights and my sum. Also 2560x1440, the phone, cost, sound, links, rain by hand, the planted faults, and the strip of worlds (a run through index.html failed because my script looked for a handle that page does not have; that says nothing about the page). The history in the stories I know only from the builder's list of sources: Carpenter and the method are marked there as read, but most of the dates for Richardson, Mandelbrot and Voss only as reported by search results.
