// The door to Attractors: each point of the real axis from 1/4 down to -2 is a logistic map, r from 1 to 4.  c = r(2-r)/4,  z = r(1/2 - x).  Exact, step by step.
import*as D from'./decimal.js';
const Q=(n,k=0)=>({n:BigInt(n),k});
export const cOf=r=>r*(2-r)/4;
/** The r from 1 upwards; the other one, 2-r, gives the same c. Nothing for c above 1/4. */
export const rOf=c=>c>.25?NaN:1+Math.sqrt(1-4*c);
export const zOf=(x,r)=>r*(.5-x);
export const xOf=(z,r)=>.5-z/r;
/** Exactly, on decimals. */
export const exactC=r=>D.mul(D.mul(r,D.sub(Q(2),r)),Q(25,2));
export const exactZ=(x,r)=>D.mul(r,D.sub(Q(5,1),x));
export const stepX=(x,r)=>D.mul(r,D.mul(x,D.sub(Q(1),x)));
export const stepZ=(z,c)=>D.add(D.mul(z,z),c);
/** Places to name on the line. */
export const PLACES=[{r:1,c:.25,what:'the pinch at the right'},{r:2,c:0,what:'the centre of the heart'},{r:3,c:-.75,what:'the first doubling, where the disc joins'},{r:1+Math.sqrt(6),c:-1.25,what:'the second doubling'},{r:3.5699456718709449,c:-1.4011551890920506,what:'doublings pile up'},{r:1+Math.sqrt(8),c:-1.75,what:'the window of three'},{r:4,c:-2,what:'the far tip'}];
