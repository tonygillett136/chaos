// Pi at the pinch. Count the steps nought takes to pass 2, just off a place where two parts of the set touch. Noticed by Dave Boll in 1991, proved for the cusp by Aaron Klebanoff in 2001 (both as remembered: check before printing).
/** The neck between the heart and the disc: c = -3/4 + i e. steps*e goes to pi. */
export const neck=e=>count(-.75,e);
/** The cusp: c = 1/4 + e. steps*sqrt(e) goes to pi. */
export const cusp=e=>count(.25+e,0);
export function count(cx,cy,most=2e8){let x=0,y=0,a=0,b=0,n=0;while(a+b<=4&&n<most){y=2*x*y+cy;x=a-b+cx;a=x*x;b=y*y;n++}return n}
/** What to show: the marker's distance from the pinch, its steps, and the two multiplied. */
export const reading=e=>{const n=neck(e);return{e,steps:n,pi:n*e,off:n*e-Math.PI}};

/** The count times the distance, written out: as many decimals as the distance has, since the count is right to one step and so gives pi only to about that distance. */
export const product=(n,e)=>{const t=e.toExponential().split('e'),d=(t[0].split('.')[1]??'').length-t[1];return(n*e).toFixed(Math.min(12,Math.max(0,d)))};

/** The same count, a part at a time: go(k) takes up to k steps more. {e, n: steps so far, out: has it passed 2}. */
export function counting(e){let x=0,y=0,a=0,b=0;const me={e,n:0,out:false,go(k){let n=me.n;const end=n+k;while(a+b<=4&&n<end){y=2*x*y+e;x=a-b-.75;a=x*x;b=y*y;n++}me.n=n;me.out=a+b>4}};return me}
