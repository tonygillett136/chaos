// The rules this world opens with. Ours, except where said.
import{rule}from'./rules.js';
/** The fern. Four maps fitted by tools/fit_fern.mjs to a frond we drew ourselves; the stalk is worked out from the rest. The idea that four maps make a fern is Michael Barnsley's. */
export const FERN=rule([[0,0,0,.13804,0,0,.012],[.88406,-.00528,.00542,.86148,-.09296,1.39102,.79252],[.24523,-.18531,.08899,.20596,-.05719,.85583,.09942],[-.25385,.19401,.07092,.23678,-.09254,1.38471,.10806]],{map:0,to:1});
/** Sierpinski's triangle on the plane of a triangle of cells: corners (0,1), (-1,0), (1,0). */
export const TRIANGLE=rule([[.5,0,0,.5,0,.5,1],[.5,0,0,.5,-.5,0,1],[.5,0,0,.5,.5,0,1]]);
