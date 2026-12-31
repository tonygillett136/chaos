// The two doors of this world. Both are exact, and both are roads through the same space of rules: the fern's own grains walk them.
import{between}from'./affine.js';import{rule,box}from'./rules.js';import{place}from'./address.js';import{TRIANGLE,FERN}from'./presets.js';
// ---------- from Toy Universes: Sierpinski's triangle
/** Rows of the odd-or-even rule from a single cell: a cell is on when exactly one of its two neighbours above was. rows 0 to n-1, each a list of the x of its live cells, by running it. */
export function oddEven(n){const W=2*n+1;let r=new Uint8Array(W);r[n]=1;const out=[];for(let t=0;t<n;t++){const on=[];for(let i=0;i<W;i++)if(r[i])on.push(i-n);out.push(on);const s=new Uint8Array(W);for(let i=1;i<W-1;i++)s[i]=r[i-1]^r[i+1];r=s}return out}
/** Where a live cell goes in the triangle of 2^k rows: exact, no rounding. */
export const cellAt=(row,x,k)=>[x/2**k,1-row/2**k];
/** The word of k letters whose grain stands on the cell (row,x), or null for a dead cell. Written in binary, largest first: 0 = top, 1 with 0 = left, 1 with 1 = right.
 *  A cell is on just when every 1 of j=(x+row)/2 is also a 1 of row (Lucas, 1878), so live cells and words match one to one. */
export function wordOf(row,x,k){const j=(x+row)/2;if(!Number.isInteger(j)||j<0||j>row||(j&~row))return null;return Array.from({length:k},(_,i)=>{const b=k-1-i;return row>>b&1?(j>>b&1?2:1):0})}
/** The grain of that word, started from the top corner. */
export const grainOn=w=>place(TRIANGLE.maps,w,[0,1]);

// ---------- to Fractal Forgeries: a mountain skyline
/** Barnsley's interpolating function (1986). points: [[x,y]...], x rising; rough: one number between -1 and 1 for each gap. The attractor is the graph of one continuous function that
 *  passes through every point; over each gap stands a squeezed, tilted copy of the whole skyline, `rough` times as high. */
export function mountain(points,rough){const n=points.length-1,[x0,y0]=points[0],[xn,yn]=points[n],w=xn-x0;return rule(rough.slice(0,n).map((d,i)=>{const[p,q]=points[i],[r,s]=points[i+1],a=(r-p)/w,c=(s-q)/w-d*(yn-y0)/w;return[a,0,c,d,p-a*x0,q-c*x0-d*y0,a]}))}
/** The height of the skyline at x, to the last bit or so, by following x down through the gaps. */
export function heightAt(r,x,turns=60){let k=1,h=0;const M=r.maps;for(let t=0;t<turns;t++){let i=0;while(i<M.length-1&&x>=M[i+1].e+M[i+1].a*lo(M))i++;const m=M[i],u=(x-m.e)/m.a;h+=k*(m.c*u+m.f);k*=m.d;x=u}return h}
const lo=M=>M[0].e/(1-M[0].a);
/** How crinkled the skyline is, for equal gaps: 1 is a plain line, 2 would fill the sheet. Exact (Barnsley and Harrington, 1989), unless the points lie on one line. */
export const crinkle=rough=>{const s=rough.reduce((a,d)=>a+Math.abs(d),0);return s>1?1+Math.log(s)/Math.log(rough.length):1};
/** One gap split at its middle, the middle raised by h, and each half again by d times as much, always up: midpoint displacement with the dice taken out. The same curve. */
export const midpoints=(h,d,levels)=>{let y=[0,0];for(let l=0;l<levels;l++){const z=[];for(let i=0;i<y.length-1;i++)z.push(y[i],(y[i]+y[i+1])/2+h*d**l);z.push(y.at(-1));y=z}return y};

// ---------- the road between
/** Match two rules map for map: the shorter one's last map is dealt out again with its weight shared, which changes nothing it draws. */
export function match(p,q){const pad=(r,n)=>{const m=r.maps.map(x=>({...x}));while(m.length<n){const l=m.at(-1);l.w/=2;m.push({...l})}return{maps:m,stem:null}},n=Math.max(p.maps.length,q.maps.length);return[pad(p,n),pad(q,n)]}
/** Grow and shift a rule until its box has this centre and this size from corner to corner. Nothing about how it shrinks or forgets changes. */
export function frame(r,cx,cy,size){const b=box(r,1e-3);if(!b)return r;const k=size/Math.hypot(b[2]-b[0],b[3]-b[1]);if(!(k>0&&k<Infinity))return r;const x=cx-k*(b[0]+b[2])/2,y=cy-k*(b[1]+b[3])/2;return{maps:r.maps.map(m=>({...m,e:k*m.e+x-m.a*x-m.b*y,f:k*m.f+y-m.c*x-m.d*y})),stem:null}}
const eye=r=>{const b=box(r,1e-3);return[(b[0]+b[2])/2,(b[1]+b[3])/2,Math.hypot(b[2]-b[0],b[3]-b[1])]};
/** Part of the way from p to q (already matched), kept before the eye. The greatest stretch is never more than at the worse end, so a road between two rules that always forget never stops forgetting. */
export function road(p,q,t){if(t<=0)return p;if(t>=1)return q;const A=eye(p),B=eye(q),r={maps:p.maps.map((m,i)=>({...between(m,q.maps[i],t),w:m.w+(q.maps[i].w-m.w)*t})),stem:null};return frame(r,...A.map((v,i)=>v+(B[i]-v)*t))}
/** Weights differ at the two ends, so a grain has a word at each end, dealt by `gates` there. On the road it slides from the place of one to the place of the other within the same shape. */
export const onRoad=(rule,w0,w1,start,t)=>{const a=place(rule.maps,w0,start),b=place(rule.maps,w1,start),s=t*t*(3-2*t);return[a[0]+(b[0]-a[0])*s,a[1]+(b[1]-a[1])*s]};
/** A skyline chosen by eye: five points, four gaps, on the scale of the fern. */
export const SKYLINE=mountain([[-7,0],[-3.4,3.6],[-.6,2.2],[2.6,5.6],[7,0]],[.42,-.38,.44,.4]);

/** The two roads, each map of the fern sent where the plant stays whole longest (every pairing was tried and looked at): stalk, main, left leaf, right leaf. frame() keeps both ends in view. */
const big=TRIANGLE.maps.map(m=>({...m,e:m.e*10,f:m.f*10})),half=m=>({...m,w:m.w/2}),bare={maps:FERN.maps,stem:null};
export const ROADS={triangle:[bare,{maps:[half(big[2]),big[0],big[1],half(big[2])],stem:null}],mountain:[bare,{maps:[3,2,0,1].map(i=>SKYLINE.maps[i]),stem:null}]};
