# Fractal Forgeries: old words and new words

Old words are quoted exactly from `words.js`, `ui.js` and `world.js` of the version being prepared on 31 December. Buttons that all worlds share are decided in `worlds/shared/WORDS.md`.

Words used throughout: **sand**, **ridge**, **river**, **drop**. The two drops and their lines are called **gold** and **silver**, because that is how they look. Not used: land, brass, steel, twin, deal.
{hold} is "Hold" everywhere. {Click} is "click" with a mouse and "tap" on a touch screen, and {Click} is the same with a capital.

## The show

| When | Old words | New words |
|---|---|---|
| 0.4 s, dry dunes | Smooth sand. No river has run here. | This is smooth, dry sand. No water has run over it yet. |
| 3.2 s, first drops | Rain. Each drop moves a few grains. | It starts to rain, and each drop moves a few grains of sand. |
| 13 s, channels form | The channels that draw more water grow. | The channels that collect more water grow into rivers. |
| 20.5 s, valleys | Nobody drew these valleys. Water did. | The rain carved these river valleys. |
| 31 s, two drops on a ridge | Two drops, let go side by side. | Two drops start side by side on top of a ridge. |
| 40 s, the silver drop is still running; rivers and hill are known to be true | Almost the same start. Two different rivers. | The two drops started side by side and are now on different sides of a hill. |
| 40 s, only rivers is true | Almost the same start. Two different rivers. | The two drops started side by side and are now in different rivers. |
| 40 s, the rivers test is not true or not known | (same) | The two drops started side by side and are now far apart. (Only if they are at least a quarter of the width apart. Otherwise no line.) |
| 47 s, the sand becomes a ball | The same land, bent into a ball. | The same sand is bent into a ball, and a sea is added. |
| 53 s, only when they reach the sea well apart | Two drops, two shores. | The two drops reached the sea in different places. |
| 61 s | Your turn. Hold to make rain. Tap to drop one. | Your turn. Hold to make it rain, or {click} to let go of one drop. |
| 66 s and on, if the show begins again with other rain | Same dunes. Another rain. | The show starts again with the same smooth sand, but the drops fall in different places. |

## After the visitor does something

| When | Old words | New words |
|---|---|---|
| Holding | It rains where you hold. | It rains wherever you hold. |
| The record of rain is full | No more rain fits. Undo some, or start other rain. | That is as much rain as you can add here. Press Undo, or choose Different rain under More. |
| Pressed for one drop, being worked out | Finding its way. | Working out where the drop will go. |
| One drop rolls | One drop, on its way down. | Your drop is running downhill. |
| "Try a tiny change" pressed, second drop | Its twin, right beside it. | A second drop starts right beside the first. |
| "Drop two on a ridge" pressed | The nearest ridge. Side by side again. | Two drops start side by side on a ridge. |
| No ridge was found | No ridge parts them here. Try after more rain. | There is no ridge yet that would send two drops different ways. Let it rain more, then try again. |
| No other ridge was found, because the good ones have been used | (none) | There is no other ridge here that would send two drops different ways. Let it rain more, then try again. |
| Slider or button gives rougher sand | Rougher sand, the same rule. | This sand is rougher. The same rain falls on it. |
| "Different sand" | New sand. The same rain falls on it. | The sand has changed. The same rain falls on it. |
| Pressed while it still rains | Let the rain finish first. | The rain has to stop first. |
| Pressed while the old valleys are being smoothed away and no rain falls | (none) | The old valleys have to fill up first. |
| "Leave out one drop" pressed, until the rain starts | (none) | Calculating the same rain with one drop missing, which can take several seconds. |
| "Different rain" pressed, until the rain starts | (none) | Calculating different rain, which can take several seconds. |
| One drop left out, rain running again | The same rain again, without drop ${k}. | The same rain falls again, but with one drop missing. |
| Same number of drops elsewhere, rain running | As many drops, each somewhere else. | Just as many drops fall, but in different places. |
| After the comparison with one drop left out | Two drops on a ridge do. Press Nearest ridge. | Two drops on a ridge can end up far apart. To see it, press “Drop two on a ridge”. |
| Offer at the end of a comparison | Two drops on a ridge? Press Nearest ridge. | Press “Drop two on a ridge” and watch where the drops go. |
| Link opened, or a state is made again | Making this land again, step by step. | Running the rain again to bring these hills and rivers back. |
| Undo, Redo | Undone. / Done again. | For screen readers only: Undone. / Redone. |
| Saved | Kept. It is in the list. | Shared words: Saved to the list until you close the page. |
| Copied | The link is copied. It makes this land again. | Shared words: Link copied. |
| Copy refused | Copy the link from the box. | Shared words: Copying did not work. You can copy the link from the box. |

## When two drops have stopped: `ended()`

The old lines are "Side by side, then ${...}% of the land apart." and "The same river, the same end. Try the nearest ridge."
Use the topmost line whose condition is known to be true.

| Condition | New words |
|---|---|
| `rivers` and `hill` are true | The two drops started side by side and ended up on different sides of a hill. |
| `rivers` is true | The two drops started side by side and ended up in different rivers. |
| Both followed the same river to the same place (known) | Both drops followed the same river to the same place. |
| They parted, and exactly one stopped in a hollow | The two drops went different ways, and one of them stopped in a hollow. |
| They parted, and both stopped in hollows | The two drops went different ways and stopped in two different hollows. |
| They parted, nothing else is known, at least 25% of the width apart | The two drops started side by side and ended up far apart. |
| They parted, nothing else is known, less than 25% apart | The two drops started side by side and ended up a little way apart. |
| They did not part, at most 1% of the width apart | Both drops ended up in the same place. |
| They did not part, more than 1% apart | Both drops ended up close together. |

After "did not part" or "same river", and only there, add: To see two drops part, press “Drop two on a ridge”.
Under More, in the note of the drops, the exact figure: The two drops ended up ${p}% of the width of the sand apart.
Fallback that needs no test at all: the last five lines.

## Comparing two rains: `compared()`

A line is made of two sentences. The first says what was done, the second what came of it. p is the percentage.

| Case | Old words | New words |
|---|---|---|
| kind `fewer` | One drop fewer. | One drop of ${drops} was left out. |
| kind `another` | Another drop left out. | A different drop was left out this time. |
| kind `other` | As many drops, elsewhere. | Just as many drops fell, but in different places. |
| one drop, p under 0.05 | The rivers do not notice. | The rivers ran in the same places. |
| other, p under 0.05 | No river moved. | The rivers ran in the same places. |
| p from 0.05 to under 1 | ${p}% of the rivers moved. | Less than 1% of the rivers moved. |
| p of 1 or more | ${p}% of the rivers moved. | About ${p}% of the rivers ran somewhere else this time. (Whole numbers.) |

## The panel under More

| Where | Old words | New words |
|---|---|---|
| Group | One land, five pictures | Four ways to see this sand |
| Its buttons | Sand, Planet, Clouds, Mountain, Map | Sand, Planet, Mountain, Map |
| Chosen: sand | The land as it lies. | This is the sand itself. |
| Chosen: planet | Your land again, bent into a ball. | These are the same hills, bent into a ball. |
| (Not in this set, because Clouds is left out.) Chosen: clouds | The higher the sand, the thicker the cloud. | These are the same hills shown as clouds. Higher sand gives thicker cloud. |
| Chosen: mountain | These heights again, coloured from sea to snow. | These are the same hills in the colours of a mountain range, from blue sea to white snow. |
| Chosen: map | These heights again, as a map in bands. | This is a map of the same hills. Each colour is one range of heights. |
| Note, planet | Added to the ball: a sea, a pole, and a mirrored half. | The sea and the pole were added. The back of the ball is a mirror image of the front. |
| (Not in this set, because Clouds is left out.) Note, clouds on smooth sand | Rougher sand makes better clouds. | Rougher sand looks more like clouds. |
| (Not in this set, because Clouds is left out.) Button there | Rougher sand | Use rougher sand |
| Group | Roughness | Roughness |
| Ends of the slider | smooth, rough | unchanged |
| Button | Other sand | Different sand |
| Number field for the sand | (none) | Sand number |
| The same, spoken | (none) | Number of the sand. Type another whole number to get different sand. |
| Its tooltip, or a note if there is room | (none) | The same number and dimension always give the same dry sand. |
| Number field for the dimension | (none) | Set dimension |
| The same, spoken | (none) | Fractal dimension to make the sand with, from 2 to 2.50 |
| Not a whole number typed for the sand | (none) | Please type a whole number. |
| Sand number out of range | (none) | Please type a number from 0 to 4,294,967,295. |
| Dimension out of range | (none) | Please type a number from 2 to 2.50. |
| Marks on the scale | asked, dry, near, far | wanted, dry, close, far (if four words do not fit: leave them out, because the note says it) |
| Note, start | (none) | Fractal dimension measures how rough a surface is. A smooth surface has 2, and a very rough one is closer to 3. |
| Note, dry, measured under 2 | Dry sand. Smooth: no dimension of its own. | The dry sand is smooth. |
| Note, dry, otherwise | Dimension asked for: ${q}. Measured dry: ${a}. | You asked for ${q}, and the dry sand measures ${a}. |
| Note, after rain | After the rain, close to: ${b0}. From afar: ${b1}. | After the rain, the small details measure ${b0} and the large shapes ${b1}. |
| The same, either value under 2 | smooth | Small details smooth: "After the rain, the small details are smooth and the large shapes measure ${b1}." Large shapes smooth: "After the rain, the small details measure ${b0} and the large shapes are smooth." Both: "After the rain, the sand is smooth." |
| Group | The rain | Change the rain |
| Button | Leave out one drop | Leave out one drop |
| Button | Other rain | Different rain |
| Note, nothing moved | Brass: the rivers, before and now. | The gold lines are the rivers, which ran in the same places both times. |
| Note, something moved | Brass: the rivers before. Steel: where they run now instead. | Gold lines show where the rivers ran before. Silver lines show where they ran this time. |
| Note | Here we left out 150 drops, one at a time. No river moved much. | We tried this with 150 drops, leaving out one at a time. No river moved much. |
| Group | The shore and its ruler | How long is the shore? |
| Buttons | Measure, Shorter, Longer | Measure, Shorter ruler, Longer ruler |
| Note | With a third of the land drowned, this is its longest shore. It waits while you measure. | Imagine water covering about a third of the sand. The line follows the longest shore. Everything stands still while you measure. |
| Note | Ruler: 1/${n} of the land. The shore is ${l} lands long. | Measured with a ruler 1/${n} as long as the sand is wide, the shore is ${l} times that width. |
| Note, with the longer ruler known | With twice the ruler: ${was}. | A ruler twice as long gave only ${was}, because it cuts across more of the bends. (Only if that figure is smaller. Otherwise: A ruler twice as long gave ${was}.) |
| Group | Time | Speed |
| Buttons | Step, Slower, Faster | One step, Slower, Faster |
| Note | ${n} times slower. / ${n} times faster. | Half speed. / Quarter speed. / Twice the normal speed. / Up to four times the normal speed. |
| Group | Yours | Save and share |
| Buttons | Keep, Copy a link | Save to list, Copy link |
| Saved entries | Land ${n} | Saved ${n} |
| Foot of the panel | Richard F. Voss wrote “Random Fractal Forgeries” in 1985. Here, rain does the carving. | Richard F. Voss wrote “Random Fractal Forgeries” in 1985. On this page, rain carves the sand as well. |
| Its name for screen readers | Where this comes from | About the name |

## Other buttons and hidden texts

| Where | Old words | New words |
|---|---|---|
| Foot, a drop has been let go | Almost the same | Try a tiny change |
| Foot | Nearest ridge | Drop two on a ridge |
| Foot | Pause / Go on | Pause / Play |
| The picture, for screen readers | A land of sand. Hold to make rain. Tap to let a drop run. Two fingers turn the land. | A model landscape of sand. Hold to make it rain, or tap to let go of one drop. On the keyboard, D lets go of a drop, the arrow keys turn the view, and Space pauses. |
| The slider, for screen readers | Roughness, from smooth dunes to broken hills | Roughness, from smooth dunes to rough hills |
| The box with the link | Link to this land | Link to this landscape |
| No graphics support | This needs a browser with WebGPU. | See the shared list. |

## For the small next set (app_for3)

Not on the page yet. These lines replace the present ones when that set is installed.
On the whole page a **river** is a channel that drains at least 1/20 of the land. A smaller one, down to 1/400, is a **smaller stream**. Never "large rivers", because "river" already means the large ones.

### Captions when two rains are compared

| When | New words |
|---|---|
| Before any second rain, while the valleys fill (about 2 s) | The river valleys are smoothed away. |
| One drop left out, rain begins | The same rain falls again, but with one drop missing. |
| "Move one crest a little", while it moves and the rain begins | One crest is moved a little, and then the same rain falls again. |
| The two lines that begin with "Calculating" | Delete. Nothing is calculated beforehand any more. |
| Just as many drops elsewhere, rain begins | The same number of drops falls again, but in different places. |
| Result, just as many drops elsewhere | Only the sentence from the next table. What was done has already been said when the rain began. |
| Result, one drop left out | One drop of ${drops} was missing. (Or: A different drop was missing this time.) Then the sentence from the next table. |
| Result, one crest moved | One crest was moved a little. Then the sentence from the next table. |
| With the result (before it from the next set on), if all rivers and streams of the earlier rain are drawn in gold and less than 1% moved | The gold lines are the rivers and streams of the earlier rain, and the few silver ones are new. (If nothing at all is drawn in silver: The gold lines are the rivers and streams of the earlier rain.) |
| With the result (before it from the next set on), if only what differs is drawn | The earlier rain ran along the gold lines, and this rain along the silver ones. |
| With the result (before it from the next set on), if nothing moved (the picture then shows the rivers and streams in gold) | The gold lines are the rivers and streams. |

R is the share of the rivers that moved, S the share of the smaller streams, in percent. N is S rounded to a whole number. Take the first row that is true.

${share} is, by N: 1 to 9 "about N in 100"; 10 to 44 and 55 to 94 "about n in 10", where n is N / 10 rounded; 45 to 54 "about half"; 95 or more "nearly all". If S is under 1 in the last two rows, say only "Some of the rivers moved." or "Many of the rivers moved."

| R | S | New words |
|---|---|---|
| under 0.05 | under 0.05 | The rivers and the smaller streams stayed in place. |
| under 0.05 | 0.05 to under 1 | The rivers stayed in place, and fewer than 1 in 100 of the smaller streams moved. |
| under 0.05 | 1 or more, N up to 4 | The rivers stayed in place, and only ${share} of the smaller streams moved. |
| under 0.05 | N 5 or more | The rivers stayed in place, but ${share} of the smaller streams moved. |
| up to 25 | under 1 | Most of the rivers and nearly all of the smaller streams stayed in place. |
| up to 25 | 1 or more, N up to 4 | Most of the rivers stayed in place, and only ${share} of the smaller streams moved. |
| up to 25 | N 5 or more | Most of the rivers stayed in place, but ${share} of the smaller streams moved. |
| over 25, under 50 | 1 or more | Some of the rivers moved, and so did ${share} of the smaller streams. |
| 50 or more | 1 or more | Many of the rivers moved, and so did ${share} of the smaller streams. |

### Under More

| Where | Present words | New words |
|---|---|---|
| Note, something moved | Gold lines show where the rivers ran before. Silver lines show where they ran this time. | The earlier rain ran along the gold lines, and this rain along the silver ones. |
| Note, less than 1% moved, all of the earlier rain drawn in gold | (none) | The same sentence as the caption: The gold lines are the rivers and streams of the earlier rain, and the few silver ones are new. |
| Note, nothing moved | The gold lines are the rivers, which ran in the same places both times. | The gold lines are the rivers and streams. |
| Marks on the scale | wanted, dry, close, far | asked for, measured dry, small details, large shapes |
| Marks that meet | (none) | Joined with "and", in that order: asked for and measured dry / small details and large shapes. Three: measured dry, small details and large shapes. If the words do not fit, leave them out, because the note says it. |
| Number field for the dimension | Set dimension | Fractal dimension |
| Number field for the sand | Sand number | Pattern number |
| The same, spoken | Number of the sand. Type another whole number to get different sand. | Pattern number. Type another whole number to get different hills. |
| Its tooltip | The same number and dimension always give the same dry sand. | The same pattern number and fractal dimension always give the same hills before the rain. |
| Button | Different sand | Different hills |
| Caption after it | The sand has changed. The same rain falls on it. | These are different hills, and they get the same rain. |
| Button | Move one hill | Move one crest a little |
| Note, one crest moved | The hill was moved by about 2% of the width of the sand. | The crest was moved by about 2% of the width of the sand. |
| Note, dry, 2.00 asked for | The dry sand is smooth. | unchanged |
| Note, dry, 2.01 to 2.05 asked for (the page makes 2.00) | The dry sand is smooth. | You asked for ${q}, but the page makes smooth sand for any number below 2.06. |
| Note, dry, 2.06 or more asked for, measured under 2 | The dry sand is smooth. | You asked for ${q}. The sand is a little rough, but too little for our way of measuring to show. |
| Note, planet | The sea and the pole were added. The back of the ball is a mirror image of the front. | The sea was added. The back of the ball is a mirror image of the front. |
| Chosen: sand | This is the sand itself. | This is the normal view of the sand. |
| Chosen: mountain | These are the same hills in the colours of a mountain range, from blue sea to white snow. | These are the same hills, coloured like a mountain range with a blue sea and white snow. |
| Explanation page, "Different rain" | Just as many drops fall, but in different places. Unlike leaving out a single drop, this moves many of the rivers to other places, and the page tells you how large a share. | Just as many drops fall, but in different places. When only a single drop is left out, the rivers nearly always stay in place. This change moves many of the smaller streams, and the page tells you how large a share. |

## For the next set: roughness up to 3.00

Not on the page yet. These lines replace the present ones only when the builder says that the wider range is in.

| Where | Present words | New words |
|---|---|---|
| Slider or button gives rougher sand | This sand is rougher. The same rain falls on it. | This sand is rougher, and it gets the same rain. |
| "Different hills" | These are different hills, and they get the same rain. | unchanged |
| Set dimension, spoken | Fractal dimension to make the sand with, from 2 to 2.50 | Fractal dimension to make the sand with, from 2 to 3 |
| Dimension out of range | Please type a number from 2 to 2.50. | Please type a number from 2 to 3. |
| Note, dry, more than 2.50 asked for and at least 0.10 less measured | You asked for ${q}, and the dry sand measures ${a}. | You asked for ${q}, and the dry sand measures ${a}. Our way of measuring gives low values for very rough sand. |
| Note, dry, all other cases | You asked for ${q}, and the dry sand measures ${a}. | unchanged |
| Explanation page, about the roughness | The slider here goes up to 2.5. | The slider here goes up to 3. |

## For the set after app_for3

| Where and when | Present words | New words |
|---|---|---|
| The sand is made rougher and the hills stay | This sand is rougher, and it gets the same rain. | These are the same hills, now rougher, and they get the same rain. |
| The same, smoother | (none) | These are the same hills, now smoother, and they get the same rain. |
| Fourth press on "Move one crest a little", which puts it back | The hill is back where it was. | The crest is back where it was. |
| "Show me" for rougher sand, when the sand is already exactly that rough | (none) | The sand is already this rough, and it gets the same rain again. |
| 3 to 4 seconds after the visitor stops holding, if a new river was cut | (none) | Your rain has cut a new river. |
| The same, if the sand was only cut deeper | (none) | Your rain has cut deeper into the sand. |
| The same, if hardly anything changed | (none) | Your rain has hardly changed the sand. |
| Under More, after one of those three, if both gold and silver lines are drawn (only what moved is drawn) | (none) | The earlier rain ran along the gold lines, and this rain along the silver ones. |
| The same, if only silver lines are drawn | (none) | Silver marks rivers and streams that were not there before your rain. |
| The same, if only gold lines are drawn | (none) | Gold marks rivers and streams that were there before your rain and are now gone. |
| Button, while the sand is bent into a ball | (none) | Back to the sand |
| Holding or tapping on the ball | (none) | You can make it rain on the sand, but not on the ball. Press “Back to the sand” first. |
| "Measure", over the picture as long as the white line is there, first measurement | (none) | The same sentence as the note: Measured with a ruler 1/${n} as long as the sand is wide, the shore is ${l} times that width. |
| The same, a shorter ruler on the same sand | (none) | With this shorter ruler, the shore is ${l} times the width of the sand. The longer ruler gave ${was}. ("gives" if the visitor has not seen that figure.) |
| The same, a longer ruler on the same sand | (none) | With this longer ruler, the shore is ${l} times the width of the sand. The shorter ruler gave ${was}. ("gives" if the visitor has not seen that figure.) |
| The same ruler, the same hills made rougher | (none) | On this rougher sand, the shore is ${l} times the width of the sand. It was ${was} with the same ruler. |
| The same ruler, the same hills made smoother | (none) | On this smoother sand, the shore is ${l} times the width of the sand. It was ${was} with the same ruler. |
| Explanation, beside "Measure a rougher shore" | On rougher sand, changing to a shorter ruler makes a greater difference to the length. | With the same ruler, the shore is usually longer on rougher sand. |
| The shortest ruler, when nothing that can be compared was measured before | (none) | With this ruler, the shore is ${l} times the width of the sand. A ruler twice as long gives ${was}. |

## Questions for the builder
1. `Drop two on a ridge`: if "a quarter apart or the best there is" gives a weak pair, the lines of `ended()` still hold.
2. Settled: one drop and its line are gold, the other silver.
3. Settled: it is not known that the 1991 title came from the article by Voss, so the page does not say so.
