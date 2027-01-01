// The fixed data of the 1991 Magnets and Pendulum: colours, icons, letters, the seven layouts, the shipped files.
//
// From "James Gleick's CHAOS: The Software" (Autodesk, 1991) by Josh Gordon, Rudy Rucker and John Walker.
// Released by them under the GNU GPL version 3, github.com/rudyrucker/chaos, and used here under the same licence.
// Taken from Pendulum_Magnets/: MAIN.C (layouts, bob and magnet icons), MAGNETS.PAL, SYSTEM72.FNT (letters; this
// font came with MetaWINDOW, which the 1991 program was built on), and the .MFG files shipped with the program.
//
// On the rights: SourceReadMe.txt in that repository, by Rudy Rucker (1998 and 2017), says that Autodesk transferred its rights in the product to
// James Gleick when it went out of print, in about 1992, that Gleick agreed to a free release under a GNU licence, and that the code is released under
// the GNU General Public License, version 3. Some of the old files still begin with Autodesk's notice of 1990; the release came after it.
// SourceReadMe.txt does not mention SYSTEM72.FNT, the file with the letter shapes.

// MAGNETS.PAL, 6 bits a channel, shown as (v<<2)|(v>>4)
export const PALETTE = ['#000000', '#0000aa', '#00aa00', '#00aaaa', '#aa0000', '#aa00aa', '#aa5500', '#aaaaaa',
  '#555555', '#5555ff', '#55ff55', '#55ffff', '#ff5555', '#ff55ff', '#ffff55', '#ffffff'];
export const BLACK = 0, BLUE = 1, GREEN = 2, RED = 4, LIGHTGRAY = 7, DARKGRAY = 8, LIGHTBLUE = 9, YELLOW = 14, WHITE = 15;

const icon = rows => rows.map(r => [...r].map(c => c === '#'));
export const BALL = icon([                      // MAIN.C showball
  '....###....', '..#######..', '.###...###.', '.###.#.###.', '####.######', '.###.#.###.', '.###...###.', '..#######..', '....###....']);
export const MAGNET = icon([                    // MAIN.C _showmagnet
  '.....###.....', '..#########..', '.###########.', '.####...####.', '####.....####', '####..#..####', '####.....####',
  '.####...####.', '.###########.', '..#########..', '.....###.....']);

// SYSTEM72.FNT, letters 32 to 126, 8 by 19, one byte a row
export const FONT_H = 19;
const FONT = `000000000000000000000000000000000000000000003078787878303030300030300000000000006666662400000000000000000000000000
000000000000006c6cfe6c6cfe6c6c000000000000107cd6d6d0d0fc7e1616d6d67c10100000000000c6c6fc0c18183030607ec6c600000000
000000007078c8c87a765ccccece7a000000000000303030200000000000000000000000000000000018306060606060606060301800000000
0000006030181818181818181830600000000000000000000000446c2838fe38286c44000000000000000000001818187e7e18181800000000
0000000000000000000000003030302020000000000000000000000000fcfc0000000000000000000000000000000000000060606000000000
00000006060c0c181830306060c0c0000000000000007cc6ceceded6d6f6e6e6c67c000000000000003070f03030303030303030fc00000000
00000078cc86060c183060c0c0c2fe00000000000000386c46060c180c0606c66c3800000000000000040c1c3c6cccccfe0c0c0c1e00000000
000000fcc4c0c0c0f88c060686cc7800000000000000386cc0c0c0dcf6c6c6c6c67c00000000000000fe86060c0c1838303030303000000000
0000007cc6c6c6c67cc6c6c6c6c67c000000000000007cc6c6c6de7606060c1c38300000000000000000000000303030000030303000000000
000000000000003030300000303030600000000000000000000c1c3870e070381c0c000000000000000000000000007e007e00000000000000
00000000000030381c0e070e1c38300000000000000078eccc0c1c38303030003030300000000000003c66c2ded6d6d6dedac0e67c00000000
00000010386cc6c6c6fec6c6c6c6c600000000000000fc666666667c6666666666fc000000000000003c66c2c0c0c0c0c0c0c2663c00000000
000000f86c66666666666666666cf800000000000000fe626060647c6460606062fe00000000000000fe626060647c6460606060f000000000
0000003c66c0c0c0dcd6c6c6c67e3a00000000000000c6c6c6c6c6c6fec6c6c6c6c600000000000000fc30303030303030303030fc00000000
0000003e0c0c0c0c0c0c0c0c8ccc7800000000000000e6666c6c787878786c6c66e600000000000000f060606060606060606062fe00000000
0000008282c6eefefed6d6c6c6c6c600000000000000ccccccececfcfcdcdccccccc000000000000007ceec6c6c6c6c6c6c6c6ee7c00000000
000000f86c6666666c7860606060f0000000000000007cc6c6c6c6c6c6c6c6d6d67c080c0000000000fc666666667c6c66666666e600000000
000000386cc6c0c0701c0606c66c3800000000000000fcb43030303030303030307800000000000000c6c6c6c6c6c6c6c6c6c6ee7c00000000
000000c6c6c6c6c6c6c6c6c66c381000000000000000c6c6c6c6d6d6d6fefeee6c6c00000000000000c6c66c6c383838386c6cc6c600000000
000000cccccccccccc78303030307800000000000000fccc8c181830306060c4ccfc000000000000007c606060606060606060607c00000000
000000c0c06060303018180c0c0606000000000000007c0c0c0c0c0c0c0c0c0c0c7c000000000010386cc60000000000000000000000000000
000000000000000000000000000000ffff00000000181818080000000000000000000000000000000000000000784c0c7cccccdc7600000000
000000e06060607c666666666676dc000000000000000000000078ccc0c0c0c0cc78000000000000001c0c0c0c7cdcccccccccdc7600000000
00000000000000387cc6fec0c66c38000000000000003c666260f8606060606060f0000000000000000000000076dcccccccdcfc6c0ccccc78
000000e06060606c7e7666666666ee0000000000000000303000703030303030307800000000000000000c0c001c0c0c0c0c0c0c0c0ccccc78
000000e060606066666c7c786c66e6000000000000007030303030303030303030780000000000000000000000b4fed6d6d6d6c6c600000000
00000000000000d8fceccccccccccc000000000000000000000078cccccccccccc780000000000000000000000dc76666666667e6c606060e0
0000000000000076dcccccccccfc6c0c0c0c0e00000000000000dc766660606060f0000000000000000000000078ccc470388ccc7800000000
00000000003030fc3030303030361c0000000000000000000000ccccccccccccdc760000000000000000000000cccccccccccc783000000000
00000000000000c6c6d6d6d6fe7c6c0000000000000000000000ee6c283838286cee0000000000000000000000ceccccccccccdc6c0ccccc78
00000000000000fefe8c183062fefe0000000000000e1810101818707018181010180e00000000000000181818181800181818181800000000
00007018080818180e0e18180808187000000000000070d61c00000000000000000000000000`.replace(/\n/g, '');
const E_ACUTE = '0000000c0c1000387cc6fec0c66c3800000000';      // the one letter beyond 126 that is needed, for Hénon's name
export const glyphRow = (ch, row) => {
  if (ch === 'é') return parseInt(E_ACUTE.substr(row * 2, 2), 16);
  const i = ch.charCodeAt(0) - 32;
  return i < 0 || i > 94 ? 0 : parseInt(FONT.substr((i * FONT_H + row) * 2, 2), 16);
};

// MAIN.C, the C structure. place: 0 listed on a 640 by 480 screen, 1 ring, 2 random, 3 random in the upper part, 4 grid.
// friction law: 0 none, 1 linear, 2 square. trace: 0 none, 1 lines, 2 lines and bobs, 3 and 4 the same but erased behind.
const same = (n, c) => Array.from({ length: n }, () => [0, 0, c]);
export const LAYOUTS = [
  { place: 1, mags: same(6, 2), pull: 8, charge: 2, freq: 256, radius: 80, rad: 24, friction: 1, reversible: 0, cap: 1, basins: 0, force: 0, trace: 3, law: 1 },
  { place: 1, mags: same(5, -20), pull: 128, charge: -20, freq: 300, radius: 80, rad: 20, friction: 0, reversible: 1, cap: 0, basins: 0, force: 0, trace: 1, law: 0 },
  { place: 4, cols: 6, rows: 4, mags: same(24, 2), pull: 0, charge: 2, freq: 256, radius: 80, rad: 20, friction: 0.5, reversible: 0, cap: 0, basins: 0, force: 0, trace: 4, law: 1 },
  { place: 2, mags: same(16, -20), pull: 256, charge: -20, freq: 600, radius: 120, rad: 25, friction: 1.4, reversible: 0, cap: 0, basins: 0, force: 0, trace: 3, law: 2 },
  { place: 1, mags: same(13, -2), pull: 250, charge: -2, freq: 400, radius: 30, rad: 16, friction: 0.53, reversible: 0, cap: 0, basins: 0, force: 0, trace: 3, law: 1 },
  { place: 0, maxx: 640, maxy: 480, mags: [[264, 152, 4], [252, 142, -4], [227, 243, -4], [371, 244, -4], [248, 270, 4], [377, 227, 4], [431, 131, -4],
    [435, 149, 4], [496, 266, -4], [513, 277, 4], [421, 363, 4], [440, 368, -4], [232, 415, -4], [249, 400, 4]],
    pull: 10, charge: 4, freq: 450, radius: 30, rad: 16, friction: 1.8, reversible: 0, cap: 0, basins: 0, force: 0, trace: 3, law: 1 },
  { place: 3, mags: same(7, 2), pull: 6, charge: 2, freq: 128, radius: 120, rad: 30, friction: 1, reversible: 0, cap: 16, basins: 1, force: 0, trace: 1, law: 1 },
];

// The .MFG files, as the 1991 loader reads them. It skips the "Fric Type" line, so no friction law appears here.
export const FILES = {
  HIFRIC: { pull: 0, freq: 1000, radius: 23.7037, rad: 1, friction: 500, reversible: 0, cap: 0, basins: 0, force: 0, trace: 3, length: 300,
    mags: [[178,180,10],[312,157,10],[292,370,10],[62,87,10],[90,337,10],[381,359,10],[150,347,10],[291,215,10]] },
  HIFRIC2: { pull: 0, freq: 2000, radius: 80, rad: 1, friction: 500, reversible: 0, cap: 0, basins: 0, force: 0, trace: 3, length: 300,
    mags: [[329,116,20],[190,242,20],[215,323,20],[105,168,20],[123,124,20],[374,255,20],[66,248,20],[406,309,20],[186,213,20],[180,339,20],[289,183,20],[134,280,20],[123,74,20],[90,108,20],[93,75,20],[255,284,20],[169,106,20],[347,139,20],[296,216,20],[235,252,20],[410,164,20],[287,322,20],[139,191,20],[171,378,20],[235,143,20],[392,64,20],[85,389,20],[274,258,20],[162,258,20],[279,316,20],[166,320,20]] },
  POLY: { pull: 1, freq: 260, radius: 135, rad: 20, friction: 0.215234, reversible: 0, cap: 0, basins: 0, force: 0, trace: 3, length: 100,
    mags: [[239,53,2],[191,60,2],[146,78,2],[107,107,2],[78,146,2],[60,191,2],[53,238,2],[60,286,2],[78,331,2],[107,370,2],[146,399,2],[191,417,2],[238,424,2],[286,417,2],[331,399,2],[370,370,2],[399,331,2],[417,286,2],[424,239,2],[417,191,2],[399,146,2],[370,107,2],[331,78,2],[286,60,2]] },
  REAL: { pull: 6, freq: 500, radius: 53.3333, rad: 31, friction: 0.729, reversible: 0, cap: 10, basins: 1, force: 0, trace: 1, length: 300,
    mags: [[239,165,5],[181,193,5],[167,255,5],[207,304,5],[270,304,5],[310,255,5],[296,193,5]] },
  REPEL: { pull: 120, freq: 300, radius: 80, rad: 20, friction: 0, reversible: 1, cap: 0, basins: 0, force: 0, trace: 1,
    mags: [] },
  SCRIBBLE: { pull: 128, freq: 300, radius: 80, rad: 20, friction: 0, reversible: 1, cap: 0, basins: 0, force: 0, trace: 3, calc: 0, length: 300,
    mags: [[161,83,-20],[77,109,-20],[174,327,-20],[32,132,-20],[380,105,-20]] },
  SKEIN: { pull: 128, freq: 300, radius: 89, rad: 20, friction: 0.717878, reversible: 0, cap: 0, basins: 0, force: 0, trace: 3, length: 512,
    mags: [[239,116,-20],[128,189,-20],[167,337,-20],[310,337,-20],[355,201,-20]] },
  URN: { pull: 250, freq: 400, radius: 101.25, rad: 16, friction: 0.53, reversible: 0, cap: 0, basins: 0, force: 0, trace: 3, length: 198,
    mags: [[246,137,-2],[175,126,-2],[124,160,-2],[101,222,-2],[109,288,-2],[146,343,-2],[205,373,-2],[272,373,-2],[310,344,-2],[344,279,-2],[345,213,-2],[288,199,-2],[312,129,-2]] },
};
