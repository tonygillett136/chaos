# Toy Universes: old words and new words

Old words are quoted exactly from the version being prepared on 31 December. Buttons that all worlds share are decided in `worlds/shared/WORDS.md`.

Words used throughout: **wave** (the raised, coloured sand that moves), **small wave** (one of the moving pieces under high crowding), **spiral**, **rest**. "Swimmers" is only the name in the lists of rules and starting patterns. Not used: wake, crowd, mind, bed, curl as a noun, pinch, grain as a measure, brass.
{drag} needs no second version: "drag" is right for mouse and finger.

## The shows (`scenes.js`)

| When | Old words | New words |
|---|---|---|
| 1.6 s, a blue wave moves | Each wave wakes the sand ahead, then has to rest. | Each wave sets off the sand in front of it. The sand behind it then rests for a while. |
| 6.2 s, the wave has been cut | Cut one, and both its ends curl up. | When a wave is cut, both of the cut ends curl up. |
| 11.6 s, spirals everywhere | Nobody steers. Each patch of sand only watches its neighbours. | Nothing directs these spirals. Each patch of sand only reacts to its neighbours. |
| 17 s | Your turn. Draw a finger through it. | Your turn. Drag across a wave to cut it. |
| 35 s, another cut | Cut again, and it heals into more curls. | After another cut, the ends curl up and make more spirals. |
| 1991 mazes, 1.4 s | An older rule, from 1991. The same sand builds square mazes. | This rule from the 1991 program builds mazes with square corners. |
| Mazes, 12 s | Cut a maze, and it closes over the cut. | When the maze is cut, the pattern grows back over the gap. |
| Mazes, 18 s | Your turn. Draw a finger through it. | Your turn. Drag across the maze to cut it. |

## After the visitor does something (`words.js`, YOURS and HEARD)

| When | Old words | New words |
|---|---|---|
| Cut through a wave | Cut. Watch the ends. | You cut a wave. Watch what the two ends do. |
| Cut a swimmer | Cut from nose to tail, and both halves can live. | If you cut a small wave from front to back, both halves can survive. |
| Cut where nothing moves | Nothing was awake there. Cut across a wave. | There was no wave there. Drag across a raised part to cut it. |
| Two swimmers from one | Two now. Both halves have grown whole. | Both halves have survived, so there are two small waves instead of one. |
| Swimmers chosen | Small waves that swim. Cut one from nose to tail. | Swimmers are small waves that travel on their own. Try cutting one from front to back. |
| Press: a ring starts (only if active cells still differ from the same pattern run without the press) | A pinch of sand, and a ring runs out. | You started a new wave, which spreads out as a ring. |
| Press: nothing came of it (only if no active cell differs from the same pattern run without the press; in all other cases no line) | It went out. Sand that has just fired must rest. | Your wave died out. Try a place where the sand is flat. |
| Nothing moves any more | Nothing here moves any more. Would you like a fresh start? | Everything has stopped moving. Press New pattern to start again. |
| Press: another swimmer | One more. If they meet, they may not survive. | You added another small wave. If two small waves meet, one may disappear. |
| "Try a tiny change" | Same cut, six grains to one side. Brass marks what changes. | The same cut was made again, slightly to one side. Gold marks what is different. |
| A link is opened | Running it again, from its beginning. | Opening the link. The pattern runs again from the beginning. |
| Screen reader, first touch | The show has stopped. The bed is yours, as it lies. | The show has stopped. You can change this pattern now. |
| Screen reader, show restarts | The show starts again. Undo brings your bed back. | The show has started again. Undo brings your own pattern back. |

## After a tiny change: `differs()`

| Case | Old words | New words |
|---|---|---|
| `healed` | Healed. After ${s} seconds the two cuts agree everywhere. | After ${s} seconds, both versions look the same everywhere. |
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
| Menu, group | Files and settings of 1991 | Files and settings of 1991 |
| Menu, the visitor's own numbers | your own / your own ${title} | Your own rule / Your own ${title} rule |
| Group | Its numbers | Change the rule |
| Note before a number is touched | Touch a number to see what it does. | Choose a number to see what it does. Some values stop all movement. Undo brings it back. |
| Raising "crowding" a lot | Turned up slowly. | The pattern will change slowly. |
| Group | How the bed starts | Starting pattern |
| Menu | Start with / choose a start | Start with / Choose a pattern |
| Its entries | A ridge, A handful, Coarse static, 1991 static, Swimmers, Square, Diamond, Ring, One cell | One long wave, A few short waves, Random patches, Random cells (under Spirals and Swimmers: Small random patches), Swimmers, Square, Diamond, Ring, One cell |
| Button | Shuffle | New pattern |
| Group | Time | Speed |
| Buttons | Step, Slower, Faster | One step, Slower, Faster |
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
| Foot, after a cut or press | Almost the same | Try a tiny change |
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
