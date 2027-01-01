// The ten Strange Attractors files that came with the 1991 program, by their old names: the settings its loader reads.
//
// From "James Gleick's CHAOS: The Software" (Autodesk, 1991) by Josh Gordon, Rudy Rucker and John Walker, released by them
// under the GNU GPL version 3 (github.com/rudyrucker/chaos). Source: the *.SAP files. Left out, because the 1991 loader reads past
// them or works them out again: the points in BIKESEAT and YCURVES, the 640 values and start and stop counts in the logistic files.
const log = (trace, humpspot, chaoticity, window) => ({ type: 'LOGISTIC', trace, humpspot, chaoticity, window });
export const FILES = {
  BIKESEAT: { type: 'HENON', chaoticity: 1.776, trace: 0, ribbon: 3, window: [-1.5, -1, 1.5, 1], fancy: 1 },
  RINGS: { type: 'HENON', chaoticity: 2.553, trace: 0, ribbon: 4, window: [0.345043, -0.469965, 0.444562, -0.403619], fancy: 1 },
  TRUMPETS: { type: 'YORKE', epsilon: 2, topology: 1, trace: 0, ribbon: 3, omegas: [0.485665, 0.905194], window: [0, 0, 1, 1], flock: 1 },
  YCURVES: { type: 'YORKE', epsilon: 3.52, topology: 0, trace: 0, ribbon: 4, omegas: [-0.1547, 0.212985], window: [0.0513393, 0, 1.05134, 1] },
  LZCENT: { type: 'LORENZ', flies: 0, window3: [-4.10494, -4.54944, -3.00461, 3.52065, 4.32583, 70], view: 'z', accuracy: 0.1, atoms: [[-2.5416, -1.66385, 34.1832, 2, 2463], [-2.56296, -1.69154, 34.1693, 3, 2463], [-2.56113, -1.67379, 34.1423, 4, 2463], [-2.57211, -1.64397, 34.1752, 5, 2463], [-2.57333, -1.69367, 34.1781, 6, 2463], [-2.53794, -1.63829, 34.1847, 7, 2463], [-2.56784, -1.64894, 34.1525, 8, 2463]] },
  HUMP5: log(2, 0.5, 3.73974, [3.7161, 0.148148, 3.77578, 0.986041]),
  LOG7: log(0, 0.5, 3.74455, [3.6731, 0.211337, 3.71482, 0.969499]),
  LOGCLASH: log(0, 0.5, 3.91331, [3.74035, 0.655618, 3.74153, 0.657571]),
  LOGZOOM: log(0, 0.5, 3.60659, [3.57055, 0.826164, 3.57057, 0.826469]),
  LOGMOIRE: log(0, 0.892, 3.91331, [3.44188, 0.873139, 3.45412, 0.874379]),
};

// ATTRACT.PAL, the 16 colours the program loaded at its start (its values run from 0 to 63).
export const PALETTE = ['#000000', '#0000aa', '#ff0079', '#ff00a2', '#aa0000', '#cb00ff', '#f7f704', '#aaaaaa', '#555555', '#ffb600', '#ffd300', '#ffdf00', '#ffff00', '#9ef318', '#79ebd3', '#ffffff'];
