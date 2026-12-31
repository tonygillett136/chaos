# The Chaos Game, round 1: THE EXPLORER

**NOT YET, but close.** This is the strongest of the new worlds for someone like me. One pull bends every leaf, and all the 1991 rule sets are here with their numbers live. What is missing is the last step: I can bend other people's plants, but I cannot build one, look deep into it, or keep it properly.

Tried on `app_cg1`, headless Chrome at 1280 by 720, through the queue: five visits, about four minutes of page time in all. "Seen" is the running page. "Source" is code I read. My pictures are in my scratch folder, not in the project.

## What must change

**1. I cannot add a rule or take one out, so I cannot make a plant from nothing.** Seen: every control in the row, and none does it. "None" gives a rule no sand, which hides it, but the count is fixed by the plant I chose. In 1991 there were Add map and Delete map buttons, and a key for random maps.
The state allows 1 to 20 rules, and a random-maps function that keeps them shrinking is already written but not offered (source).
*Would satisfy me:* Add a rule, Remove it, and Surprise me, all undoable. A new rule starts small and in the middle, as in 1991.

**2. I cannot look into the plant.** Seen: twelve turns of the wheel stopped at 0.35 of the starting distance, about three times closer. Left alone, the view drifted most of the way home within 30 seconds. The view is not in the state, so a link cannot carry it. "A leaf is the whole fern again" is the fact of this world, and I can only take one step towards it. The plan asks for zoom and pan. 1991 went down to a window 0.1 wide. Code for dealing grains only into a close view is written and not used (source: `model/zoom.js`).
*Would satisfy me:* go into a leaf, and a leaf of that leaf, with fresh grains filling it; the view stays until I leave, and goes into the link.

**3. I cannot see which rule I am editing.** Seen: the row says "Rule 2 of 5" and nothing on the plant answers. 1991's Tweak screen drew the current rule's frame over the shape and coloured each piece by its rule. That picture is the collage, and it explains how the whole thing works: the plant is covered by smaller copies of itself.
*Would satisfy me:* choosing a rule lights its piece or draws its frame, and I can drag the frame's corners.

**4. The row of numbers covers what it changes.** Seen: with More open, the foot of Sierpinski, Dragon and Cloud was hidden behind it. Weights, Undo and Copy link were off the right-hand end, with no sign that the row slides.
*Would satisfy me:* the plant moves up when the row opens, and Undo is always in sight.

**5. Finds are only half kept.** A link works very well: a typed 0.123456789 came back exactly. But there are no stamps and no way to save a picture. World 1 has both, and the plan asks for stamps in every world.

## Beside the 1991 program

Compared from the captures and research notes; I did not run it.

| 1991 | Here |
|---|---|
| 21 built-in sets and the shipped files | **All there.** 21 and 27, each of which began to pour when chosen. All 1,603 numbers match the project's decoded copy. Rock has 32 rules; 1991 refused it too |
| Numbers as matrix, triangle or angles | There, and they take exact values |
| Weights by click, zero, and as a number | There, with Even out besides |
| Drag a corner of a map's triangle | **Better in one way:** take hold of any leaf. No frame or corners (3) |
| Add, delete and random maps | **Missing** (1) |
| Map frames with a face, to show flips | **Missing** (3) |
| Zoom by 2, zoom box, pan | About three times, then no further (2) |
| Nine colourings | Two: by age and by rule. Enough for me |
| Rectangle flock, folding the frame into the shape | **Missing.** The throw of a handful does some of its work |
| Four stamps, saved files | A link only (5) |
| 100 levels of undo | Undo works for plants, numbers, weights, pulls. I did not count levels |

I found no "tumbling" for this module in the notes. If you mean its random maps, that is item 1.

## Does it answer what it raises?

| Question | Answer |
|---|---|
| Does it matter where the sand starts? | **Yes, beautifully.** The second plant from the wrong side, then my own handful |
| What does one rule do? | By pulling and typing, yes; by looking, no (3) |
| What do the weights change? | Yes. None removed a piece at once |
| Can a rule be pushed too far? | Partly. Typing 9 was refused and the box marked, but no word said why |
| Is a leaf really the whole plant? | I must take it on trust (2) |
| Can I make a plant that is mine? | I can bend one, and send it. I cannot start one (1) |

## Wishes

1. **Say why a number is refused.** One line, such as "That rule must stay between -8 and 8."
2. **Keep the numbers on one scale.** After one pull on Cloud, rule 2's shift went from 0.6, 0.7 to 3.025, 4.702. The plant did not move five times as far, so I take it the drawing was resized under me (inferred). Someone copying from a book will be lost.
3. **Sort the list of plants.** Fifty names in one menu, with the two lots of 1991 run together. Put six favourites first.
4. Changing plant takes about four seconds to pour. A faster pour while browsing would help.
5. The first plant I chose during the show was labelled "This plant", not by its name.
6. A frame poured as sand, folding into the shape, is the one 1991 picture I still miss.

## What I would not touch

The first pour, the winds, the shadows, the second plant in red, and the hold on a leaf.

## How far in half an hour?

By my judgement, well past the first ten minutes: 48 plants to pull about is a long shelf. It ends where I want to build.

## Not checked

Speed, sound, phones, a physical mouse, a screen reader, whether every one of the 48 finishes in its right shape (I let six settle and saw the others only while pouring), and the builder's claim that the second plant is made of other grains. No page errors appeared.
