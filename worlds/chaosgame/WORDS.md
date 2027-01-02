# The Chaos Game: old words and new words

Old words are quoted exactly from the round 3 version. Buttons that all worlds share are decided in `worlds/shared/WORDS.md`.

Words used throughout: **sand**, **grain**, **jump**, **rule**, **plant** (or **shape** when the rules make no plant). Not used: hop, handful, home, wind as a rule, stamp.

## After round 4 (replaces the present lines)

| Where | Present words | New words |
|---|---|---|
| Button under More, Change the rules; acts on the whole shape | Balance the sand | Even out all the sand |
| Note there, only for plants with a stem | The sand on the stems is spread evenly. | Delete. The explanation page says it. |
| Saved, the seventh shape and every one after it | Saved. Press its picture at the left to come back to it. | Saved. Only your last six shapes are shown at the left. |
| Saved, up to the sixth | Saved. Press its picture at the left to come back to it. | unchanged |
| The show, 31.8 to 40.4 s, one line for both (for the set after the closed one) | More sand falls in a different place. / The sand still forms the same plant. | Wherever the sand starts, it forms the same plant. |

## The show (`words.js`)

| When | Old words | New words |
|---|---|---|
| 3.6 s, grains rise into the plant | Each grain finds its own way home. | Each grain of sand moves to its own place in the plant. |
| 15.4 s, the plant sways | One wind. Every leaf copies the whole. | Every leaf is a small copy of the whole plant. |
| 24.4 s, a leaf is pulled | Take hold anywhere. The whole plant follows. | When one leaf is pulled, the whole plant changes. |
| 31.8 s, sand falls elsewhere | Another handful, from the wrong side. | More sand falls in a different place. |
| 35.4 s | It makes the same plant. | The sand still forms the same plant. |
| 46 s | Your turn. Take hold of a leaf. | Your turn. Drag a leaf to bend the plant. |
| 25.5 s of a later round, mark on the button | Press Play it. The dice are yours. | Press Start game to let a single grain draw this fern. |
| 33 s, another shape forms | The same grains. Other rules. | The same sand now follows different rules. |
| 51.5 s, back to the fern | And home. | The sand forms the fern again. |
| Tree | Four rules make a tree. | This tree is made with four rules. |
| Triangle | Three rules make this. | This triangle is made with three rules. |

## After the visitor does something

| When | Old words | New words | If the rules make no plant |
|---|---|---|---|
| Let go after a pull | It springs back, unless you keep it. | It springs back unless you press Keep shape. | same |
| Pulled | One pull bends every leaf. | You pulled one part, and the whole plant changed. | You pulled one part, and the whole shape changed. |
| Sand thrown | You threw it there. | Delete: the falling sand shows it. | delete |
| That sand has landed | It still makes the same plant. | Your sand forms the same plant. | Your sand forms the same shape. |
| Into a leaf | The same plant, ${n} times smaller. | This leaf is a small copy of the whole plant. | This part is a small copy of the whole shape. |
| Into the next leaf | ${n} times smaller | ${n} times smaller than the whole plant | ${n} times smaller than the whole shape |
| Game starts | One grain. Dice choose each hop. | A single grain jumps from place to place. Dice choose the rule for each jump. | same |
| Game with other rules | One grain again. Other rules. | A single grain again, this time with different rules. | same |
| Some jumps later | Nobody tells it where the fern is. / Nobody tells it where the shape is. | Each jump is random, but together they will draw the plant. | Each jump is random, but together they will draw the shape. |
| The shape is drawn | One grain has drawn all of it. | A single grain drew this whole plant. | A single grain drew this whole shape. |
| Kept | Kept. It is yours. | The plant now keeps this shape. | The shape is kept. |
| Pressed during the game | From here, then. Wait. | The grain starts again from where you pressed. | same |
| Drawn again | It started elsewhere. The same plant came. | The grain started in a different place but drew the same plant. | The grain started in a different place but drew the same shape. |
| Screen reader, first touch | The show has stopped. It is yours, as it stands. Undo works. | The show has stopped. You can change this shape now. | same |
| Screen reader, show restarts | The show starts again. Undo brings your plant back. | The show has started again. Undo brings your own shape back. | same |

## Buttons at the foot and the dice (`ui.js`)

| Where | Old words | New words |
|---|---|---|
| Starts and ends the chaos game | Play it / End game | Start game / End game |
| Pause | Pause / Go on | Pause / Play |
| One jump while the game runs | Step | One step |
| Keeps a pull | Keep it | Keep shape |
| Out of a leaf | Out (spoken: Out of this leaf) | Zoom out (spoken: Zoom out of this leaf) |
| Dice, title | The dice | Dice |
| Counter | ${n} hops / 1 hop | ${n} jumps / 1 jump |
| A face, spoken | Hop by rule ${i}, ${p} throws in 100 | Use rule ${i} for the next jump. The dice choose it about ${p} times in 100. |
| 1991 card, spoken | The screen of 1991 | The 1991 screen |
| Its picture, spoken | The same rules as the 1991 program drew them | This shape, drawn the way the 1991 program drew its shapes |
| Its menus, spoken | 1991 colouring / 1991 start | unchanged; the entries are the names of 1991 |
| Close | Close | unchanged |

## The panel under More

| Where | Old words | New words |
|---|---|---|
| Group | Shapes | Choose a shape |
| Menu, spoken | Set of rules | Shape |
| Entries | This plant / This shape; Our fern; ${name}, 1991 | This plant / This shape; Our fern; ${name}, 1991 |
| Button | All ${n} shapes / Fewer | Show all ${n} / Show fewer |
| Button | Surprise me | Surprise me |
| Group | Rules | Change the rules |
| Menu | Rule ${i} of ${n} | unchanged |
| Buttons | Less (spoken: Less sand for this rule), More sand | Less sand, More sand |
| Button | None / Bring back | Switch off / Switch on |
| Button | Even out | Balance the sand |
| Buttons | Add a rule, Remove it | Add a rule, Remove this rule |
| Menu, spoken | Numbers | Way of writing the rule |
| Its entries | Matrix, Triangle, Angles | unchanged |
| Numbers for Angles | width, turn, height, turn, along, up | width, turn x, height, turn y, right, up |
| Number | share | share |
| Menu | colour: by age / by rule | colour: from bottom to top / by rule |
| Note | Stalks are evened out. | The sand on the stems is spread evenly. |
| Group | Sand and time | Sand and speed |
| Buttons | Throw a handful, Step, Slower, Faster | Throw more sand, One step, Slower, Faster |
| Group | Yours | Save and share |
| Buttons | Stamp, Save a picture, Copy link | Save to list, Save picture, Copy link |
| Buttons | Redo, Start again, 1991 screen | Redo, Restart, 1991 screen |
| Copied | Copied / In the address bar | Copied / Now in the address bar |
| Small pictures at the left, spoken | Stamps / Stamp ${i}: ${n} rules | Saved shapes / Saved shape ${i}, with ${n} rules |

## Replies and refusals

| When | Old words | New words |
|---|---|---|
| Saved | Stamped. Press it to come back. | Saved. Press its picture at the left to come back to it. |
| No picture | No picture came. | The picture could not be saved. |
| Picture | The picture is with your downloads. | The picture is in your downloads. |
| Not a number | That is not a number. | Please type a number. |
| Share out of range | A share is from 0 to just under 1. | Please type a number from 0 to just under 1. |
| Too large | That number is too large. | unchanged |
| Nothing would be drawn | That leaves nothing to draw. | At least one rule has to stay switched on. |
| No shape would form | Then the grains never settle. | With that change, the sand would never settle into a shape. |
| Any other refusal | No rule can have that number. | That number does not work here. |
| 21st rule | Twenty rules are the most. | You can have up to 20 rules. |
| Last rule | One rule must stay. | The shape cannot do without this rule. |

## Hidden texts and the page

| Where | Old words | New words |
|---|---|---|
| The picture, spoken, at the start | A plant made of sand. Arrow keys bend it. T throws a handful. Z undoes. | A plant made of sand. Use the arrow keys to bend it. Press T to throw more sand and Z to undo. |
| The picture, spoken, later | A plant made of sand. / A shape made of sand. Arrow keys bend it. I goes into a leaf, O comes out. T throws a handful. G lets one grain draw it. Z undoes. | A plant made of sand. / A shape made of sand. Use the arrow keys to bend it. Press I to zoom into a part and O to zoom out, T to throw more sand, G to start the game, and Z to undo. |
| `chaosgame.html` | The graphics chip stopped. Please reload the page. | See the shared list. |
| `gpu.js`, three messages | (no graphics support) | See the shared list. |

## Settled with the builder
1. The fit at 390 px is being measured. If "Start game" does not fit: "Game" / "End game".
2. The colour runs from the foot of the plant to its tip, so the entry says "from bottom to top".
3. The amount of sand on the stems does not change, only how evenly it lies.
4. "The shape cannot do without this rule." also covers the cases where other rules are left but are switched off, or where the sand would never settle.
5. A leaf can be a mirror image, and the number counts from the first plant. So the line about the leaf has no number, and the number says "than the whole plant".
6. Only the last six saved pictures are shown, so the shared line "Saved to the list until you close the page." is not used here.

## After round 3 (31 December), in the set that waits to be installed

| Where | Before | Now |
|---|---|---|
| Starts and ends the chaos game | Start game / End game | Watch one grain / Stop |
| The game starts | Dice choose the rule for each jump. | Dice decide where it jumps next. |
| Another shape forms | The same sand now follows different rules. | The same sand now forms a different shape. |
| Game with another shape | A single grain again, this time with different rules. | A single grain again, this time for a different shape. |
| After the page has played the game | Press Start game to let a single grain draw this fern. | Press More to choose another shape. |
| Some jumps later | Each jump is random, but together they will draw the plant. | Each jump is random. Keep watching. |
| Into the next leaf | 35 times smaller than the whole plant | This leaf is 35 times smaller than the whole plant. |
| Into the next part | 35 times smaller than the whole shape | This part is 35 times smaller than the whole shape. |
| A press where there is no part | (nothing) | There is no part here to zoom into. |

## Two sentences decided by the lead (1 January 2027), in the editor's place

| Where | Before | Now |
|---|---|---|
| Game with another shape | A single grain again, this time for a different shape. | Now a single grain draws a different shape. |
| A press where there is no part | There is no part here to zoom into. | You cannot zoom in here. |
| Slower or Faster during Pause | (nothing) | The new speed starts when you press Play. |

## Speed of the sand (2 January 2027; from y75, not installed as this is written)

| Where | Before | Now |
|---|---|---|
| Button in More | Faster | Faster sand |
| Faster sand, while nothing falls | (nothing) | New sand will fall faster. |
| Slower, while nothing falls | (nothing) | New sand will fall more slowly. |
| Faster sand with less motion, while no grain plays | (nothing) | A single grain will jump faster. |
| Slower with less motion, while no grain plays | (nothing) | A single grain will jump more slowly. |
