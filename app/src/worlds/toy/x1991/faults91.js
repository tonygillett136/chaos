// The faults of the 1991 Toy Universes that this version keeps, in plain words.
// Found by reading "James Gleick's CHAOS: The Software" (Autodesk, 1991) by Josh Gordon, Rudy Rucker and John Walker, GNU GPL
// version 3 (github.com/rudyrucker/chaos), files MAIN.C, TOY_2.C, JZA.ASM, EAT.C and LOW.C, and by running the original.
//
// near(g): true when the fault is at work, so it can be named under the picture.
export const FAULTS = [
  { id: 'hiding', name: 'Tube hides for one step less than its number says', near: g => g.name === 'tube',
    text: 'The manual lets a cell hide for two states more. The program stops earlier, and with a number of 1 it does not hide at all.' },
  { id: 'edge', name: 'With Wrap off, the edge still matters', near: g => !g.cells.wrap,
    text: 'The cells just outside the picture go on repeating the last two states they had. They still influence the cells at the edge, although nothing should be there.' },
  { id: 'same', name: 'The random screen is always the same one', near: g => g.fresh && g.steps < 400,
    text: 'The program never uses the clock for this random pattern. Every time it starts, it shows exactly the same one.' },
  { id: 'odd', name: 'Random cells have states that the rule does not know',
    text: 'A random screen fills the cells with any number from 0 to 255. Most rules use far fewer states, and what happens to the rest depends on how the program was written.' },
  { id: 'past', name: 'Eat reads one number too far', near: g => g.name === 'eat' && g.cells.c.includes(255),
    text: 'For a cell in state 255, the program looks up the next state just past the end of its table. It finds a number that was left in the memory of the computer. When we ran the program, that number was 32, so we use 32 here.' },
];
