// The faults of the 1991 Magnets and Pendulum that this version keeps, in plain words.
// Found by reading "James Gleick's CHAOS: The Software" (Autodesk, 1991) by Josh Gordon, Rudy Rucker and John Walker, GNU GPL
// version 3 (github.com/rudyrucker/chaos), files BALLMOVE.C, FILES.C, KEYBOARD.C and MAIN.C, and by running the original.
//
// near(g): true when the fault is at work, or about to be, so its first sentence can be shown under the picture.
const fast = g => Math.abs(g.speedx) > 32767 || Math.abs(g.speedy) > 32767;
export const FAULTS = [
  { id: 'push', name: 'The push is the wrong way round', near: g => g.clubflag === 1 && g.rollflag && g.pushed,
    text: 'The further off the club is, the harder it hits. The manual says the opposite. The gentler push was worked out, then never used.' },
  { id: 'reach', name: 'Magnets have an edge',
    text: 'About 370 pixels away, a magnet stops pulling at once. Sums were done in whole numbers, and there the pull rounds down to nothing. Nearer in, it changes in steps.' },
  { id: 'oneway', name: 'Square friction works one way', near: g => g.frictiontype === 2 && !g.basinflag,
    text: 'Square friction slows a bob going right or down. Going left or up, it does not.' },
  { id: 'leftover', name: 'Files keep part of the last layout', near: g => !!g.fileName && g.n > 0,
    text: 'A file does not bring its own friction law, and the pull inside each magnet still uses the last layout\u2019s size. The same file can run differently after a different layout.' },
  { id: 'repel', name: 'REPEL opens empty', near: g => g.fileName === 'REPEL',
    text: 'REPEL was saved by an older version. This one cannot read its five magnets, so the bob only swings.' },
  { id: 'debt', name: 'Reversing needs a switch', near: g => g.reverseflag && !g.reversibleflag,
    text: 'The program saves up what it loses in rounding and pays it back later. Turned round, a bob then misses its old path. With Reversible on, nothing is saved, and it goes back exactly.' },
  { id: 'overflow', name: 'A very fast bob is misread', near: g => fast(g) && g.frictiontype > 0,
    text: 'Speeds above 32,767 do not fit the number that friction uses. The speed comes back wrong, sometimes backwards.' },
  { id: 'wrap', name: 'Far magnets count as touching', near: g => g.rkflag && g.forcetype === 1,
    text: 'With Physical and Inverse linear together, distances past 181 pixels overflow. Some far magnets then pull as if the bob were inside them.' },
  { id: 'physical', name: 'Physical is not what it says', near: g => g.rkflag && g.forcetype === 0,
    text: 'The manual calls this the Runge-Kutta method. It is not. It averages the force at four nearby points and takes the usual step.' },
  { id: 'coast', name: 'Physical ignores Reversible', near: g => g.rkflag && g.reversibleflag,
    text: 'With both on, the bob keeps the last speed it had in Lively and coasts in a straight line. No force reaches it.' },
  { id: 'hollow', name: 'Some magnets are hollow', near: g => g.forcetype === 0 && Math.trunc(50000000 / (g.freq * g.magrad3)) === 0,
    text: 'With a high Freq and a large Rad, the pull inside a magnet rounds down to nothing.' },
  { id: 'trace', name: 'A trace of 512 never fades', near: g => g.memorylength === 512 && g.tracetype >= 3,
    text: 'The trace is counted from 0 to 511, so the count never gets to 512, and rubbing out never starts.' },
  { id: 'first', name: 'The first dot is wrong', near: g => g.basinflag && g.basinstep === 8 && g.basiny === 0,
    text: 'When basins start, the first dot takes its colour from wherever the bob was waiting, not from its own corner.' },
  { id: 'black', name: 'Black means gave up', near: g => g.basinflag,
    text: 'Each dot of the basins is a whole journey. One that has not been caught after 2,000 steps is left black. The catch is a square, and the first magnet on the list wins.' },
  { id: 'zero', name: 'Friction can get stuck off', near: g => !g.frictiontype && g.friction > 0,
    text: 'Type 0 for friction and it switches off for good. Typing another number changes the display and nothing else. Shift F brings it back.' },
];
