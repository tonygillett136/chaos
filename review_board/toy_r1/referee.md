# The referee: Toy Universes, round 1

**NOT YET.** The mathematics is right: all four 1991 rules agree with my own version, and so do the ripples and the creature cut. What fails is one rule choice that kills the bed and several sentences that say more than the run shows.

"Verified" means I ran it. "Headless" is the page's own `stage.js` and models run without the drawing. "Live" is the real page at 1280 by 720.

## What must change

**1. Choosing Eat on the running ripples kills the bed.**
- Live: More, Rule, Eat at 11.5 s, then a 12 s wait. In the next 3 s, 120 generations passed and 0 of the stored cells changed. The page showed flat coloured sand and "51576 cells".
- Headless, over the four minutes at 3, 7, 11, 15, 19 and 23 s: Eat and "Eat, crisp" were both dead 20 s later in 20 of 24. Only the changes at 3 s lived. About 98% of cells (Eat) or all of them (crisp) sat in one state.
- Eat itself is right: from 1991 static, 98% of cells change every second. The fault is the change-over from ripples (`toBytes` in `rules.js`), which leaves nothing to eat what is left. That cause is read from the code and the end state, not proved by a repair.
- Hodge, NLUKY and Tube come through alive. So "all named 1991 rules behave as the originals did" holds for the rules, not for two choices in the menu.
- Do: start Eat from static, or change the hand-over, and test it from many moments.

**2. "One cell made almost no difference" is not sound.** It is said at 9 s, while the difference is still growing, and it is measured against the whole bed.
- Ripples, headless, 36 random cuts: said in 30 at 9 s. In 19 of those 30 the page itself said "no longer in step" within 70 s. The median share went from 0.45% to 2.45%; the largest reached 12.3%.
- Ripples, live: said at 9 s, withdrawn at 29 s, share still rising at 70 s (0.8% to 4.3%).
- Creatures are worse, because nearly all the bed is bare. The limit of 2% of the bed is most of what lives there. Live, four creatures: at 30 s the line still stood while 53% of the occupied sand differed, and at 40 s, 61%. Headless, 24 cuts: said in 23 at 9 s; in 16 of those 23 it later stood while over 40% of the occupied sand differed.
- Some runs swap the two sentences to and fro as the share crosses 2%.
- The line is also spoken when the cut touched nothing at all (live: a cut on bare sand, 0 cells differing).
- The counts are sound. Curl counts held steady, and where they differ (4 of 36, such as "12 curls here, 14 there") they stayed different for the whole 70 s. Keep that sentence.
- Do: give the count and no verdict ("Both hold 14 curls, so far"), and measure against cells that hold something. Say "almost no difference" only once the share has stopped growing.

**3. "Turned up slowly. Turned up at once, everything would die." is false for most of the turns that bring it up.** It shows for any rise in crowd above .5. Headless, five beds each, counting beds with anything left 40 s after a sudden turn:

| Crowd | Beds alive |
|---|---|
| 0 to .6, 0 to 1, 0 to 1.5 | 5 of 5 each |
| 1 to 1.6 | 5 of 5 |
| 2.5 to 3.1, 2.5 to 4 | 5 of 5 each |
| 0 to 2 | 3 of 5 |
| 0 to 2.5 (number only) | 1 of 5 |
| 2.5 to 6 | 2 of 5 |
| 0 to 4 | 0 of 5 |
| Swimmers from the menu | 0 of 5 |

It is true for Swimmers from the menu. Keep it there; elsewhere say only "Turned up slowly."

**4. "A pinch of sand, and a ring runs out." often has no ring.**
- Ripples, 40 random pinches: 2 s later, 21 had left fewer than half of the 64 or so firing cells they began with, 4 of them none at all. Only 9 had left more than 100. Sand that has just fired cannot fire again, which is the show's own first sentence.
- It is also said under rules where no ring can run. Live, under the dead Eat bed: the sentence appeared and 0 cells changed.
- Do: say it only when a ring is there to see.

**5. The number called "sharp" works backwards.** Its help reads "How sudden waking is". Raising it from .015 to .04 makes a cell take 31 steps to wake instead of 9 (.1 to .9), and slows the wave from .150 to .094 cells a step. At .06 a plane wave dies. Rename it, or turn it round.

**6. "Here a small wave swims alone" stays up while two swim.** The line runs to 34 s; the cut is at 30.9 s. Picture at 33.2 s: two halves side by side under the word "alone". End the line at the cut.

**7. "1 cells in 100 now differ."** The grammar is wrong, and any share from .05% up is raised to 1. Eat, Tube and crisp Eat said it in all 12 of my runs.

## Sentences that hold

- **"Cut one, and both its ends curl up."** Two more curls in all four minutes, there by 6 s and still there at 18 s.
- **"Cut in two, and both halves grow whole."** True in all four minutes: about 30 and 26 firing cells at 32 s, 67 to 69 each at 40 s, against 66 for the uncut one. My own integrator, on the first minute, still gives two whole ones with the time step quartered, and with the grid twice as fine.
- "Each wave wakes the sand ahead, then has to rest." and "Nobody steers..." are true of the bed they are said over, where the crowd term is off.
- "If they meet, they may not survive." is fair: one fewer in 5 of 12 trials, none lost in 7.

## The 1991 rules

- I read the published source for behaviour only, and wrote my own step in another language. No code was taken. My local copy matches all 59 files now on GitHub.
- 1,016 random cases (all four rules, bytes from the full range, wrapped and frozen edges, random numbers, every preset): no cell differs.
- The defaults, and the seven files shipped on the disk, have the right numbers.
- The builder's test against photographs of the running program passes when I run it: 14 of 14.
- The page follows the shipped program, not the manual, for Tube's hiding cycle. The assembler table supports that.
- RUG from static freezes by generation 200, on the 1991 grid too. That is the rule, not a fault.

## The ripples and creatures

My own integrator, given the same start and cuts, agrees with the page's model to 1e-13 or better at 10 s, 18 s and 40 s. With finer steps the places shift but the counts do not.

## Wishes

- A visitor's cut through a creature made two in 9 of 32 random tries. After "Your turn", a word on cutting straight through the middle would help.
- "Cut. Watch the ends." is written for ripples. A creature or an Eat bed has no ends to watch.
- "1991 static" on ripples is blocks of 20 cells, not 1991's noise.

## Not checked

The sound, the frame rate, phones, whether the chip's sand matches the model, links and "Running it again", Copier, and the wording of the credits. The live checks used only the first of the four minutes. Scripts and pictures are in `/private/tmp/claude-501/s/596039168403/scratchpad/toy1/`, which is temporary.
