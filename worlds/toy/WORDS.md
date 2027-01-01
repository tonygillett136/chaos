# Toy Universes: old words and new words

Old words are quoted exactly from the version being prepared on 31 December. Buttons that all worlds share are decided in `worlds/shared/WORDS.md`.

Words used throughout: **wave** (the raised, coloured sand that moves), **small wave** (one of the moving pieces under high crowding), **spiral**, **rest**. "Swimmers" is the name in the list of rules only up to the set app_toy3; after that it is not used. Not used: wake, crowd, mind, bed, curl as a noun, pinch, grain as a measure, brass.
{drag} needs no second version: "drag" is right for mouse and finger.

## For set 5

Not on the page yet. "Crowding" and "from front to back" are then no longer used.

| Where | Present words | New words |
|---|---|---|
| The show, mazes begin | This rule from the 1991 program builds mazes with square corners. | The same sand can also build mazes. |
| The show, a small wave is cut | This small wave is cut in two, from front to back. | This small wave is cut in two. |
| The show, the next small wave is in view | Your turn. Try to cut a small wave from front to back. | Your turn. Try to cut a small wave in two along its path. |
| After "Watch the small waves travel." | These small waves travel on their own. Try cutting one from front to back. | These small waves travel on their own. Try cutting one in two along its path. |
| The visitor cut a small wave | If you cut a small wave from front to back, both halves can survive. | If you cut a small wave in two along its path, both halves can survive. |
| The show, after the strong push | All the sand has rested, so a new wave can cross it unbroken. | Two new waves move across the sand and disappear where they meet. |
| Name of the number g | crowding | holding back |
| Help for g | How much waves hold each other back. At high values only small waves survive. | How strongly raised sand holds back the sand around it. At high values only small waves survive. |
| Help for "range" | How far crowding reaches. Higher values make the small waves larger. At crowding 0 it does nothing. | How far the holding back reaches. Higher values make the small waves larger. If holding back is 0, it does nothing. |
| A rule chosen while the sand is flat | Everything stopped under this rule, so a new pattern has started. | The sand was flat, so a new pattern has started. |
| Small waves chosen while only one or two long waves are on the sand | (none) | There were too few waves for this rule, so a new pattern has started. |
| A long link, from one second on | (none) | Running the pattern again from the beginning. ${p}% done. |
| "Cut a wave" from the explanation page | (none) | When a wave is cut, both ends curl up. |

### What a cut did (set 5, about two seconds after it)

These replace "If you cut a small wave in two along its path, both halves can survive."

| What happened | New words |
|---|---|
| Long wave has closed, a small piece with both loose ends is left and grows | The wave closed again, but a small piece was left behind. Watch it grow. |
| Long wave has closed, nothing is left, and the stroke went right across | The wave closed again, and nothing was left behind. Try another cut. |
| Long wave has closed, nothing is left, and the stroke did not go right across | unchanged: That did not cut the wave. Drag all the way across it. |
| Long wave, only while the gap is really open (a long gap stays open for some seconds, a straight cut by hand closes within about a second) | You cut a wave. Watch what the two ends do. |
| Small wave, both halves survive | unchanged: Both halves have survived, so there are two small waves instead of one. |
| Small wave, the halves grow together | The two halves have grown together again. Try another cut. |
| Small wave, only shaved: less than a quarter came off and is gone | That did not cut the wave. Drag all the way across it. |
| Small wave, one half is left | Only one of the two halves has survived. Try another cut. |
| Small wave, neither is left | Neither half has survived. Try cutting another small wave. |

## For the set after app_toy3

Not on the page yet. These lines replace the present ones when that set is installed. "Swimmers" is then no longer used anywhere on the page. The name inside links and in the code stays, so that old links go on working.

| Where | Present words | New words |
|---|---|---|
| Card and button of the rule | Swimmers | Small waves |
| "Small waves" chosen by name, once there is at least one small wave (a cut mostly heals there) | Swimmers are small waves that travel on their own. Try cutting one from front to back. | These small waves travel on their own. |
| After "Watch the small waves travel." on the explanation page | Swimmers are small waves that travel on their own. Try cutting one from front to back. | These small waves travel on their own. Try cutting one from front to back. |
| Starting pattern, only under that rule | Swimmers | Four small waves |
| Help for "range" | Further: bigger swimmers. | Higher values make the small waves larger. (The rest of that help is in the table below.) |
| Two different counts | After ${s} seconds there are ${a} ${what} with this cut and ${b} with the shifted one. | After ${s} seconds there are ${a} ${what} with this cut and ${b} with the one beside it. |
| A rule chosen over running waves, and the page works out that they would stop (Eat) | Everything stopped under this rule, so a new pattern has started. | The old pattern would soon have stopped under this rule, so a new one has started. |
| The same, but only after more than 20 seconds at the pace of the bed | | The old pattern would have stopped in the end under this rule, so a new one has started. |
| The same, when everything really has stopped (other rules) | Everything stopped under this rule, so a new pattern has started. | unchanged |
| Explanation page, The maths | For the small waves, listed as Swimmers, *b* is 0.07 and *g* is 2.5. | For the small waves, *b* is 0.07 and *g* is 2.5. |

## The shows (`scenes.js`)

| When | Old words | New words |
|---|---|---|
| Show 1: one wave crosses flat sand | Each wave wakes the sand ahead, then has to rest. | A long wave is moving across the sand. |
| The wave has been cut | Cut one, and both its ends curl up. | When a wave is cut, both ends curl up. |
| Two more cuts | After more cuts, the ends curl up and make more spirals. | More cuts make more spirals. |
| The visitor's turn | Your turn. Draw a finger through it. | Your turn. Drag across a wave to cut it. |
| After the light push, a few heaps still move | The whole bed was pressed lightly. Almost everything stopped. | This push stops almost every wave, but not all of them. |
| The heaps open into rings and spirals | A few waves were left, and the spirals came back. | The few pieces that survive grow into even more spirals. |
| Spirals still turn, then the hard push stops them | (fixed) | In some dangerous heart rhythms, waves of electricity turn like this. A strong shock can stop them. |
| One new wave crosses the still sand | The sand has rested. One new wave crosses it without breaking. | All the sand has rested, so a new wave can cross it unbroken. |
| Show 2: one small wave travels alone | Under another rule, only small waves can live. Each one travels on its own. | Under a different rule, only small waves survive, and each one travels on its own. |
| It is cut | This one is cut from front to back. | This small wave is cut in two, from front to back. |
| Two are left | (as below) | Both halves have survived, so there are two small waves instead of one. |
| The next small wave is in view | Your turn. Try to cut one from front to back. | Your turn. Try to cut a small wave from front to back. |
| 1991 mazes, 1.4 s | An older rule, from 1991. The same sand builds square mazes. | This rule from the 1991 program builds mazes with square corners. |
| Mazes, 12 s | Cut a maze, and it closes over the cut. | When the maze is cut, the pattern grows back over the gap. |
| Mazes, 18 s | Your turn. Draw a finger through it. | Your turn. Drag to cut the maze. |

## After the visitor does something (`words.js`, YOURS and HEARD)

| When | Old words | New words |
|---|---|---|
| Cut through a wave, said only once loose ends are really there | Cut. Watch the ends. | You cut a wave. Watch what the two ends do. |
| Cut a swimmer | Cut from nose to tail, and both halves can live. | If you cut a small wave from front to back, both halves can survive. |
| Cut where nothing moves | Nothing was awake there. Cut across a wave. | There was no wave there. Drag across a raised part to cut it. |
| Dragged along the edge of a wave or not quite through it, and the wave has closed: no more ends than without the stroke, and none near it | (none) | That did not cut the wave. Drag all the way across it. |
| Two swimmers from one | Two now. Both halves have grown whole. | Both halves have survived, so there are two small waves instead of one. |
| Swimmers chosen, once there is at least one small wave (before that, no line) | Small waves that swim. Cut one from nose to tail. | Swimmers are small waves that travel on their own. Try cutting one from front to back. |
| Press: a ring starts (only if active cells still differ from the same pattern run without the press) | A pinch of sand, and a ring runs out. | You started a new wave, which spreads out as a ring. |
| Press: nothing came of it (the sand raised by the press has sunk again, no wave was passing there, and no active cell differs from the same pattern run without the press) | It went out. Sand that has just fired must rest. | Your wave died out. Try a place where the sand is flat. |
| Pressed where a wave was passing, and the waves are the same as without the press | (none) | A wave was passing here, so your press changed nothing. Try a place where the sand is flat. |
| After "Stop all waves", when all is still | (none) | All the waves have stopped. Press anywhere on the sand to start a new one. |
| Push, some seconds later, the number has changed | (none) | There were ${a} spirals before the push, and now there are ${b}. (a is 1: "There was 1 spiral before the push, ..." b is 1: "... and now there is 1." b is 0 while waves still move: "... and now there are none.") |
| Push, the same number as before | (none) | There are ${a} spirals, as many as before the push. (1: There is 1 spiral, as before the push.) |
| Push, nothing is left | (none) | The line after "Stop all waves". |
| A rule is chosen and everything stops under it | (none) | Everything stopped under this rule, so a new pattern has started. |
| Nothing moves any more | Nothing here moves any more. Would you like a fresh start? | Everything has stopped moving. Press New pattern to start again. |
| Press among waves, no ring, but the pattern differs from the one without the press | (none) | Your press changed the waves that were already there. |
| Press: another swimmer | One more. If they meet, they may not survive. | You added another small wave. If two small waves meet, one may disappear. |
| "Try a tiny change" | Same cut, six grains to one side. Brass marks what changes. | Your cut was repeated slightly to one side. Gold marks what is different. |
| A link is opened | Running it again, from its beginning. | Opening the link. The pattern runs again from the beginning. |
| Screen reader, first touch | The show has stopped. The bed is yours, as it lies. | The show has stopped. You can change this pattern now. |
| Screen reader, show restarts | The show starts again. Undo brings your bed back. | The show has started again. Undo brings your own pattern back. |

## After a tiny change: `differs()`

| Case | Old words | New words |
|---|---|---|
| `healed` | Healed. After ${s} seconds the two cuts agree everywhere. | After ${s} seconds, the tiny change makes no difference any more. |
| Two different counts | After ${s} seconds, ${a} ${what} here, ${b} after the other cut. | After ${s} seconds there are ${a} ${what} with this cut and ${b} with the shifted one. |
| A share, 1% or more | After ${s} seconds, ${n} grains in 100 differ. | After ${s} seconds, ${n}% of the pattern is different. |
| A share under 1% | After ${s} seconds, under 1 grain in 100 differs. | After ${s} seconds, less than 1% of the pattern is different. |
| An earlier share was shown and it is not the same | Before, ${m}. / Before, under 1. | Add: Earlier it was ${m}%. / Earlier it was less than 1%. |

Names of what is counted: "curls" becomes "spirals" ("1 spiral"), "creatures" becomes "small waves" ("1 small wave"), "cells" depends on the rule:
- NLUKY: "active cells" ("1 active cell"), and only cells that are active are counted, not resting ones.
- Hodge: "cells above 0" ("1 cell above 0").
- Tube: "worms out" ("1 worm out"), if only those are counted. Otherwise no line.
- Eat: no count, because no kind of cell is at rest.

"The pattern" is all sand that is not at rest, including sand that is settling back. The share must count the differing cells and the pattern over the same cells, so that faint sand outside the pattern does not raise it.
For Eat and Tube the share is taken over all cells, and the sentence says "of the cells are different" instead of "of the pattern is different".

## The panel under More (`bench.js`)

| Where | Old words | New words |
|---|---|---|
| Group | Six rules | Choose a rule |
| Cards | Ripples, Swimmers, Hodge, NLUKY, Eat, Tube | Spirals, Swimmers, Hodge, NLUKY, Eat, Tube (the last four are names from 1991) |
| Menu | More rules | More rules from 1991 |
| Line under that menu | (none) | Names such as Hodge, Tube, Alarm and MaxEat come from the 1991 program. |
| Menu, group | Files and settings of 1991 | Files and settings of 1991 |
| Menu, the visitor's own numbers | your own / your own ${title} | Your own rule / Your own ${title} rule |
| Group | Its numbers | Change the rule |
| Note before a number is touched | Touch a number to see what it does. | Choose a number to see what it does. Some values stop all movement. Undo brings it back. |
| Raising "crowding" a lot | Turned up slowly. | The pattern will change slowly. |
| Group | (none) | Push all the sand |
| Its number | (none) | Strength (spoken: Strength of the push, from 0.1 to 0.8) |
| Help for the number, under Spirals with its own numbers | (none) | At 0.1, almost nothing changes. Near 0.34, a few waves may survive and sometimes make more spirals. From 0.4, all waves stop. |
| Help for the number, under any other rule or numbers | (none) | How hard all the sand is pushed at once. |
| Its button | (none) | Push |
| Group | How the bed starts | Starting pattern |
| Menu | Start with / choose a start | Start with / Choose a pattern |
| Its entries | A ridge, A handful, Coarse static, 1991 static, Swimmers, Square, Diamond, Ring, One cell | One long wave, A few short waves, Random patches, Random cells, Four small waves (only under Swimmers), Square, Diamond, Ring, One cell |
| Button | Shuffle | New pattern |
| Group | Time | Speed |
| Buttons | Step, Slower, Faster | One step, Slower, Faster |
| Under the buttons, while Faster is switched off | | This is the top speed for this rule. |
| Group | Yours | Save and share |
| Button | Copy link, Copied, In the address bar | Copy link, Copied, Now in the address bar |
| Button | Back to the show | Restart the show |

### The numbers

| Number | Old name | New name | Old line | New line |
|---|---|---|---|---|
| b | wake | threshold | How hard sand is to wake. Higher: thinner, slower waves. | How strong a push starts the sand moving. Higher values make thinner, slower waves. |
| g | crowd | crowding | How much waves hold each other back. High: only small ones live. | How much waves hold each other back. At high values only small waves survive. |
| r | reach | range | How far the crowd is felt. Further: bigger swimmers. | How far crowding reaches. Higher values make the small waves larger. At crowding 0 it does nothing. |
| a | carry | wave width | How long sand stays awake. Higher: broader waves. | How long the sand stays raised. Higher values make broader waves. |
| e | slow | delay | How slowly sand wakes. Higher: slower waves. | How slowly the sand reacts. Higher values make slower waves. |
| Hodge n | Number | Number | The top step. Sand climbs to it, then drops to rest. | The greatest height a cell can climb to. After that it drops back to 0. |
| Hodge i | Increment | Increment | How much each cell climbs above its neighbours at every step. | How fast cells climb. Higher values reach the top sooner. |
| Eat m | MaxEat | MaxEat | How many kinds there are. Each is eaten by the next. | How many kinds of cell there are. Each kind is eaten by the next one. |
| Eat every | Deterministic | Deterministic | 0: one neighbour, by chance, may eat. 1: any of eight. | 0: only one neighbour, picked at random, can eat a cell. 1: any of the eight can. |
| NLUKY n | N | N | How many steps sand rests after waking. | How many steps a cell rests after it has been active. |
| NLUKY l | L | L | Fewest neighbours awake that wake a cell. | The fewest active neighbours that switch a cell on. |
| NLUKY u | U | U | Most neighbours awake that wake a cell. | The most active neighbours that still switch a cell on. |
| NLUKY k | K | K | Fewest neighbours awake that keep a cell awake. | The fewest active neighbours that keep a cell on. |
| NLUKY y | Y | Y | Most neighbours awake that keep a cell awake. | The most active neighbours that still keep a cell on. |
| Tube e | Hiding | Hiding | How many steps a worm stays hidden. | Each cell is a worm in a tube. This is how many steps a worm hides before it comes out again. |
| Tube o | Eating | Eating | How long an alarmed worm takes to hide. | When too many neighbours are out, a worm hides. This is how many steps it still stays out before that. |
| Tube a | Alarm | Alarm | How many neighbours out it takes to alarm a worm. | Each cell is a worm in a tube. A worm hides when at least this many of its eight neighbours are out. |
| Tube jazz | Jazz | Jazz | 1: one neighbour more than the alarm is safe again. | At 1, a worm does not hide when the number of neighbours that are out is exactly one more than Alarm. |

## Other buttons and hidden texts

| Where | Old words | New words |
|---|---|---|
| Foot | Pause / Go on | Pause / Play |
| Foot, after a cut | Almost the same | Try a tiny change |
| Foot, when spirals fill the sand | (none) | Stop all waves |
| Foot, while the difference is shown | Back to the colours | Stop comparing |
| Foot, when all has stopped | A fresh start | New pattern |
| The picture, for screen readers | A bed of sand in which waves run. Drag to cut them. Press for a pinch of sand. Z undoes. | Coloured waves moving through sand. Drag across a wave to cut it, or press to raise a little sand, which can start a new wave. Press Z to undo. |
| A link cannot be read | That link could not be read. | See the shared list. |

## Settled after round 2 of the review
1. `a` is the cut on the screen, `b` the shifted copy.
2. The page does not know why a wave dies out, so the line names no cause.
3. The lines about a press are said only after a comparison with the same pattern without the press.
4. How long a higher crowding takes depends on the size of the change and on the speed, so the line gives no time.
5. Halves of a small wave are still growing when the line about them appears, so it does not say "full size".
6. "Swimmers" is explained once, in the line that appears when the rule is chosen.
7. The button keeps the shared name "Try a tiny change". The caption after it says what was changed.
8. Each rule offers only the starting patterns that suit it. "Random cells" gives every cell its own number, "Random patches" gives a block of cells the same one. Where only blocks are offered, the name is "Random patches".
