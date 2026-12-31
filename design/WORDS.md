# Words on the page

A visitor said on 31 December that the text often reads as if a machine wrote it, and gave this example: "Side by side, then about a quarter of the land apart." They did not know what "the land" was, or what a quarter of it meant. They were right, and it holds for all six worlds.

## The test
Someone who has just arrived, and has read nothing else, understands the sentence the first time, and it is something a person would say aloud to a friend at the screen.

## Rules
1. **Name what they can see.** The hill, the river, the two drops, the leaf. Not our own names for things: the land, the bed, a pinch, a hop, the tops, the dial, nought, a stamp, the steel one.
2. **Measures must mean something by eye.** "The two drops ended up on opposite sides of the hill", not a fraction of a width. An exact figure goes under More, with its unit explained there.
3. **Whole, ordinary sentences.** No pairs of clipped fragments ("Same cut. Six grains over."), no riddles, no sentence that is there for its rhythm.
4. **Say what to do as an instruction**: "Click to drop water on the sand", and use the word that fits the device.
5. **Things do not have feelings or wishes.** Sand is not hard to wake, waves do not mind a crowd.
6. **Use the usual name when there is one**, and explain it once: friction, iterations, Julia set, fractal dimension.
7. **Buttons say what happens when pressed**, in the words other programs use: Undo, Copy link, Save picture, Play, Restart, Continue.
8. **No line at all** beats a line that adds nothing to the picture.
9. The old limit of twelve words a sentence is withdrawn. As short as is clear, and it must fit the label at both sizes.
10. Every sentence stays true. A plainer sentence that claims more than was checked is not allowed.

11. **Say who or what, not "they".** A caption never opens with "They" or "It" standing for something the reader must work out: "The two drops started side by side and ended up in different rivers, with a hill between them." Not: "They started side by side. Now they are in different rivers." The owner hears that as social media speech.
12. **No little drama in two beats** ("They started the same. Now look."). One plain sentence that tells what happened.

## Checks
- All text a visitor can read in a world stands in one list, `worlds/<world>/WORDS.md`: where it appears, the old words, the new words.
- `claudish_sweep.py --strict` is run on the new words. It does not find sentences that mean nothing to a visitor, so it is never enough alone.
- A reader who has seen neither the design nor the code gets each sentence with its picture, and says in their own words what it means and what they would do. Any sentence they get wrong is rewritten.
