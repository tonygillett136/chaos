// The faults of the 1991 Strange Attractors that this version keeps, in plain words.
// Found by reading "James Gleick's CHAOS: The Software" (Autodesk, 1991) by Josh Gordon, Rudy Rucker and John Walker, GNU GPL
// version 3 (github.com/rudyrucker/chaos), files OVER.C, HENON.C, LORENZ.C, LOGISTIC.C, FILES.C and MAIN.C, and by running the original.
//
// near(g): true when the fault is at work, so it can be named under the picture. dimension: 1 logistic, 2 Hénon, 3 Lorenz, 4 Yorke.
export const FAULTS = [
  { id: 'thrown', name: 'The points start in the wrong place', near: g => g.dimension === 2 && !!g.fancy && g.loaded !== 'RINGS',
    text: 'The points should start at the small white cursor, but a plus sign that should be a minus puts them above the top of the screen. When this display opens, all 64 fly away within six steps, and the program puts each one back at a random place.' },
  { id: 'hump', name: 'Moving the hump changes nothing important', near: g => g.dimension === 1 && !!g.fancy,
    text: 'Humpspot was meant to show that every curve with one hump behaves in the same way. The program only stretches the picture of a single curve, so the result was certain from the start.' },
  { id: 'centre', name: 'LZCENT runs with two different steps', near: g => g.loaded === 'LZCENT',
    text: 'The file asks for a step ten times as long. The program changes the step in one place and keeps the old one in two others. The file also has seven points, but only two of them ever appear. Soon both have left the picture, and it stays empty.' },
  { id: 'moire', name: 'LOGMOIRE opens empty', near: g => g.loaded === 'LOGMOIRE' && !g.fancy,
    text: 'The file sets the humpspot but does not switch it on. Press O and then Shift O to switch it on.' },
  { id: 'bike', name: 'BIKESEAT loses its points', near: g => g.loaded === 'BIKESEAT',
    text: 'The file holds a list of points, but it was saved by an older version of the program, and this version cannot read them. It uses its usual points instead.' },
  { id: 'dots', name: 'LOGZOOM shows fewer dots than it should', near: g => g.loaded === 'LOGZOOM',
    text: 'The file asks for 50 dots in each column. The program reads the number, forgets it, and draws no more than 20.' },
  { id: 'eraser', name: 'Fading trails rub out other lines', near: g => g.dimension !== 1 && !!g.tracetype,      // named from the start, not only when the trails are full, or the text below would jump a second after opening
    text: 'The end of each trail is erased by drawing over it in black. Any other line that crosses that place loses a piece as well.' },
  { id: 'back', name: 'Lost points come back at the wrong height',
    text: 'If a point of the Lorenz display flies too far away, the program puts it back at a random place. For the height, it uses the middle of the wrong axis.' },
];
