// The faults of the 1991 Mandelbrot program that this version keeps, in plain words.
// Found by reading "James Gleick's CHAOS: The Software" (Autodesk, 1991) by Josh Gordon, Rudy Rucker and John Walker, GNU GPL
// version 3 (github.com/rudyrucker/chaos), files MAND_2.C, MANDA39.ASM, KEYBOARD.C and PRESETS.C, and by comparing with the running program.
//
// near(g): true when the fault is at work, so it can be named under the picture.
export const FAULTS = [
  { id: 'round', name: 'The first narrow view is rounded', near: g => g.rounded,
    text: 'For a view this narrow the program changes to a finer kind of number. It first copies the view from the old numbers, which cannot hold it. Open the file a second time and the picture is right.' },
  { id: 'wrong', name: 'The wrong sum for this picture', near: g => g.wrong,
    text: 'On the way back from a very narrow view, with the inside coloured, the program picks the sum for the cubic set by mistake.' },
  { id: 'coarse', name: 'Whole numbers run out here', near: g => !g.V.real && g.V.dx < 40,
    text: 'The program counts in whole numbers, and in a view this narrow the rounding shows. Part of the detail here comes from the rounding, and not from the set.' },
  { id: 'speckle', name: 'Speckles inside a very narrow view', near: g => g.V.real && g.fill === 'bullseyes',
    text: 'The number for the inside colour is too large for the place it is stored in, so only its last part is left.' },
  { id: 'rudy', name: 'Two slices of the Rudy set are the same', near: g => g.type === 'rudy' && (g.slice === 'UV' || g.slice === 'AB'),
    text: 'UV and AB give one picture. The other four slices give a second one.' },
  { id: 'home', name: 'Opening a Julia set changes the starting view',
    text: 'The program keeps one starting view. A Julia set from the list or from a file replaces it, and the next kind of picture you choose opens with that view.' },
];
