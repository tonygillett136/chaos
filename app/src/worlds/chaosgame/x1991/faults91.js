// The faults of the 1991 Chaos Game that this version keeps, in plain words.
// Found by reading "James Gleick's CHAOS: The Software" (Autodesk, 1991) by Josh Gordon, Rudy Rucker and John Walker, GNU GPL
// version 3 (github.com/rudyrucker/chaos), files GAME_2.C, GAMEA24.ASM, MAIN.C and FILES.C, and by reading and running the shipped program.
//
// near(g): true when the fault is at work, so it can be named under the picture.
export const FAULTS = [
  { id: 'colour', name: 'Product forgets the last rule', near: g => g.colouring === 8,
    text: 'The colour should come from the last three rules used. The program stores the colour it has just drawn where the rule should go.' },
  { id: 'frame', name: 'The frame does not close', near: g => g.flock === 1 && !g.real && g.iteration < 40,
    text: 'The dots of the frame stand a whole number of steps apart, and the rest is cut off. The right side and the bottom stop short of the window.' },
  { id: 'real', name: 'This window makes the program slower', near: g => g.real,
    text: 'A dot can only hold whole numbers up to a limit. For a window this large the program changes to a slower kind of sum, and the 1991 computer beeped when it did.' },
  { id: 'dice', name: 'The dice take in a number by mistake',
    text: 'One line is missing from the program that picks the rules. It mixes in whatever number was left over from the step before, which is the place of the dot itself.' },
  { id: 'outside', name: 'A dot outside the window colours the last place again',
    text: 'When a dot leaves the picture, the program does not skip it. It colours the place where the dot before it was drawn.' },
  { id: 'marc', name: 'The file Marc opens in the wrong window', near: g => g.loaded === 'Marc',
    text: 'The program compares two wrong numbers, thinks that the window in the file is too small, and keeps the window you had before.' },
];
