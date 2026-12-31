// The faults of the 1991 Magnets and Pendulum that this version keeps, in plain words.
// Found by reading "James Gleick's CHAOS: The Software" (Autodesk, 1991) by Josh Gordon, Rudy Rucker and John Walker, GNU GPL
// version 3 (github.com/rudyrucker/chaos), files BALLMOVE.C, FILES.C, KEYBOARD.C and MAIN.C, and by running the original.
//
// near(g): true when the fault is at work, or about to be, so its first sentence can be shown under the picture.
const fast = g => Math.abs(g.speedx) > 32767 || Math.abs(g.speedy) > 32767;
export const FAULTS = [
  { id: 'push', name: 'The strength of the push is the wrong way round', near: g => g.clubflag === 1 && g.rollflag && g.pushed,
    text: 'The further away the club is, the harder it hits, although the manual says the opposite. The program works out the weaker push but never uses it.' },
  { id: 'reach', name: 'Magnets stop working at a distance',
    text: 'About 370 pixels away, the pull of a magnet suddenly becomes zero. The program calculates in whole numbers, and so small a pull is rounded down to nothing. Closer in, the pull changes in steps.' },
  { id: 'oneway', name: 'Square friction works in only two directions', near: g => g.frictiontype === 2 && !g.basinflag,
    text: 'It slows a bob that moves right or down, but not one that moves left or up.' },
  { id: 'leftover', name: 'Files keep part of the last layout', near: g => !!g.fileName && g.n > 0,
    text: 'A file does not contain a friction law, and inside each magnet the pull still depends on the size used in the last layout. So the same file can run differently after a different layout.' },
  { id: 'repel', name: 'REPEL opens without magnets', near: g => g.fileName === 'REPEL',
    text: 'The file was saved by an older version of the program, and this version cannot read its five magnets. The bob only swings under the central Pull.' },
  { id: 'debt', name: 'Reversing only works with a switch', near: g => g.reverseflag && !g.reversibleflag,
    text: 'The program adds up its rounding errors and corrects them later, so a reversed bob does not follow its old path. With Reversible on, it makes no such corrections, and the bob goes back exactly the way it came.' },
  { id: 'overflow', name: 'Friction goes wrong for a very fast bob', near: g => fast(g) && g.frictiontype > 0,
    text: 'A speed above 32,767 is too large for the number that the friction calculation uses. The result is wrong and can even point backwards.' },
  { id: 'wrap', name: 'Some distant magnets act as if they were close', near: g => g.rkflag && g.forcetype === 1,
    text: 'When Physical and Inverse linear are both on, distances over 181 pixels become too large for the program\u2019s numbers. Some distant magnets then pull as if the bob were inside them.' },
  { id: 'physical', name: 'Physical is not the method the manual describes', near: g => g.rkflag && g.forcetype === 0,
    text: 'The manual calls it the Runge-Kutta method, but it takes the average force at four nearby points and then makes the usual step.' },
  { id: 'coast', name: 'Physical does not work with Reversible', near: g => g.rkflag && g.reversibleflag,
    text: 'When both are on, no force acts on the bob. It keeps the last speed it had in Lively and moves in a straight line.' },
  { id: 'hollow', name: 'Some magnets do not pull on the inside', near: g => g.forcetype === 0 && Math.trunc(50000000 / (g.freq * g.magrad3)) === 0,
    text: 'With a high Freq and a large Rad, the pull inside a magnet is rounded down to zero.' },
  { id: 'trace', name: 'A trace of 512 never fades', near: g => g.memorylength === 512 && g.tracetype >= 3,
    text: 'The program counts from 0 to 511 and starts to erase at 512, which it never reaches.' },
  { id: 'first', name: 'The first dot has the wrong colour', near: g => g.basinflag && g.basinstep === 8 && g.basiny === 0,
    text: 'When the program starts to draw basins, the first dot is coloured for the place where the bob was waiting, not for its own place in the corner.' },
  { id: 'black', name: 'Black means that the program gave up', near: g => g.basinflag,
    text: 'For each dot of the basins, the program follows one bob from start to finish. If no magnet has caught it after 2,000 steps, the dot stays black. The area where a magnet catches the bob is a square, and if two overlap, the magnet that comes earlier in the list wins.' },
  { id: 'zero', name: 'Friction can stay switched off', near: g => !g.frictiontype && g.friction > 0,
    text: 'If you type 0 for friction, it is switched off. Typing another number then only changes the display. Press Shift F to switch friction on again.' },
];
