// The faults of the 1991 Fractal Forgeries that this version keeps, in plain words.
// Found by reading "James Gleick's CHAOS: The Software" (Autodesk, 1991) by Josh Gordon, Rudy Rucker and John Walker, GNU GPL
// version 3 (github.com/rudyrucker/chaos), files MAIN.C, SYNTH.C, JMTNLINE.C, CLOUDS.C, MOUNTS.C, PURE.C and FILES.C, and by running it.
//
// near(g): true when the fault is at work, so it can be named under the picture.
export const FAULTS = [
  { id: 'stale', name: 'The next picture will still show the old landscape', near: g => !g.changed && !g.job && !g.full && g.moved,
    text: 'After an arrow key moves a slider, or a file is opened, the program forgets to work out the landscape again. Only the line at the top follows. Press M and Shift M, and then draw again.' },
  { id: 'dark', name: 'Clouds and mountains are far too dark in the small boxes', near: g => !g.full && (g.views[g.box] === 'clouds' || g.views[g.box] === 'mountain'),
    text: 'Colours run from 0 to 63 here, but the program reads them as if they ran to 255. At most three dots in every sixteen light up. The full-screen pictures are right.' },
  { id: 'order', name: 'The contour colours are in the wrong order', near: g => !g.full && g.views[g.box] === 'contour',
    text: 'The program tries to sort its colours from dark to light. A rounding mistake makes most of them count as equally dark.' },
  { id: 'line', name: 'The line at the top runs off the screen',
    text: 'The line is drawn wider than its box, so the last third of it is never seen. It is also not a cut through the landscape below, only a line made from the same numbers.' },
  { id: 'grain', name: 'The landscape has a slight slant',
    text: 'One line of the program puts a number in the wrong place and writes over it at once. Hills and valleys then lie a little more along one diagonal than along the other.' },
  { id: 'files', name: 'Six of the files are too steep',
    text: 'We think the files were saved by an older version, which wrote the Power Factor in another way. This version reads them wrongly, and the peaks come out sharper than intended.' },
  { id: 'random', name: 'Randomize is not very random',
    text: 'The new number depends only on how long the program has been open. Press it at the same moment after starting and you get the same landscape.' },
  { id: 'light', name: 'The first planet is lit in another way than later ones',
    text: 'The four pictures at the start were stored on the disk. The planet among them was drawn by an older version, where the seasons moved the sun differently. Draw it again to see the change.' },
];
