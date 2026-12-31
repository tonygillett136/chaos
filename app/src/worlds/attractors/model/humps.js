// One number, one rule, again and again: x becomes (r/4) times a hump of x. The logistic map, a sine beside it, and a flat-topped hump that breaks the pattern.
// All three share the dial, r from 0 to 4, and the range, x from 0 to 1. Only + - * / are used, so the sine too gives the same bits everywhere.
const PI=3.141592653589793;
/** sin(PI x) for x in 0..1, as cos of the distance from the middle: a series good to about 1e-16. */
const C=[1];for(let k=1;k<=11;k++)C.push(-C[k-1]/((2*k-1)*(2*k)));
const S=[1];for(let k=1;k<=11;k++)S.push(-S[k-1]/((2*k)*(2*k+1)));
const series=(c,q)=>{let s=0;for(let k=11;k>=0;k--)s=s*q+c[k];return s};
export const CURVES={
 logistic:{name:'Logistic',f:(x,r)=>r*x*(1-x),d:(x,r)=>r*(1-2*x),top:x=>4*x*(1-x),ends:4.669201609102990},
 sine:{name:'Sine',f:(x,r)=>{const a=PI*(x-.5);return r/4*series(C,a*a)},d:(x,r)=>{const a=PI*(x-.5);return-r/4*PI*a*series(S,a*a)},top:x=>{const a=PI*(x-.5);return series(C,a*a)},ends:4.669201609102990},
 flat:{name:'Flat top',f:(x,r)=>{const a=2*x-1,q=a*a;return r/4*(1-q*q)},d:(x,r)=>{const a=2*x-1;return-2*r*a*a*a},top:x=>{const a=2*x-1;return 1-a*a*a*a},ends:7.2846862}};
/** Average rate of parting: the mean of ln|slope| along the run, after `skip` steps. -Infinity where it lands on the very top. */
export function exponent(curve,r,{x=.217,n=1e5,skip=1000}={}){const{f,d}=CURVES[curve];for(let i=0;i<skip;i++)x=f(x,r);let L=0,m=1;for(let i=1;i<=n;i++){m*=Math.abs(d(x,r));if(!(i%16)){if(m===0)return-Infinity;L+=Math.log(m);m=1}x=f(x,r)}return m===0?-Infinity:(L+Math.log(m))/n}
/** Steps before it repeats, up to max; 0 if it does not. Follows the top of the hump, which always finds a stable cycle if there is one. */
export function period(curve,r,{max=64,skip=20000,tol=1e-7}={}){const{f}=CURVES[curve];let x=.5;for(let i=0;i<skip;i++)x=f(x,r);let y=x;for(let k=1;k<=max;k++){y=f(y,r);if(Math.abs(y-x)<tol){let z=y,w=1;for(let i=0;i<k;i++){w*=CURVES[curve].d(z,r);z=f(z,r)}return Math.abs(w)<=1.0001?k:0}}return 0}
// the k-cycle through a point near x, by Newton, and what a small push is multiplied by in one round
const cycle=(c,r,n,x)=>{for(let i=0;i<60;i++){let y=x,m=1;for(let j=0;j<n;j++){m*=c.d(y,r);y=c.f(y,r)}const s=(y-x)/(m-1);x-=s;if(!(x>0&&x<1))return null;if(Math.abs(s)<1e-15)break}let m=1,y=x;for(let j=0;j<n;j++){m*=c.d(y,r);y=c.f(y,r)}return{x,m}};
/** The steady round at this place, closed exactly by Newton's method: {n: its steps, left: what one time round leaves of a small error, zero: the round is the value 0}; n is 0 if none was found up to max. These humps have at most one round that holds its neighbours (Singer, 1978), so one that does is the answer, however slowly the values come to it: also a millionth beside a split, where no count of steps would tell. */
export function steady(curve,r,{max=64,skip=20000}={}){const c=CURVES[curve],{f}=c;/* no steeper at 0 than the diagonal: every value dies away to 0, and there is no other round (up to r = 1 on the logistic dial) */if(c.d(0,r)<=1)return{n:1,left:c.d(0,r),zero:true};let x=.5;for(let i=0;i<skip;i++)x=f(x,r);const run=[x];for(let i=0;i<2*max;i++)run.push(f(run[i],r));
 for(let k=1;k<=max;k++){let j=-1;for(let i=0;i<k;i++)if(Math.abs(run[i+k]-run[i])<.01&&(j<0||Math.abs(run[i]-.5)<Math.abs(run[j]-.5)))j=i;if(j<0)continue;
  /* just above that the one value lies close to 0, and Newton from afar jumps past it: there it is hemmed in by halves */const near=[run[j],(run[j]+run[j+k])/2];if(k===1&&c.d(0,r)<1.1){let lo=1e-13,hi=.5;for(let i=0;i<80;i++){const m=(lo+hi)/2;if(f(m,r)>m)lo=m;else hi=m}near.unshift(lo)}
  for(const g of near){const q=cycle(c,r,k,g);if(!q||!(Math.abs(q.m)<1+1e-7))continue;let y=q.x,least=k;for(let i=1;i<=k;i++){y=f(y,r);if(k%i===0&&Math.abs(y-q.x)<1e-9){least=i;break}if(i===k)least=0}if(least===k)return{n:k,left:Math.abs(q.m)}}}return{n:0,left:1}}
/** The r at which the top of the hump lies on its own n-cycle (the steadiest place in that window), by Newton from a guess. */
export function steadiest(curve,n,r){const{f,top}=CURVES[curve],d=CURVES[curve].d;for(let i=0;i<60;i++){let x=.5,g=0;for(let j=0;j<n;j++){g=top(x)/4+d(x,r)*g;x=f(x,r)}const s=(x-.5)/g;r-=s;if(Math.abs(s)<1e-15)break}return r}
/** Where it doubles: 1 to 2, 2 to 4, and so on. Returns the r of each doubling, the ratios of the gaps, and the steadiest r between. */
export function doublings(curve,levels=8){const c=CURVES[curve],top=[2];let guess=curve==='logistic'?3.236:3.1;top.push(steadiest(curve,2,guess));let ratio=curve==='flat'?7:4.7;for(let k=2;k<=levels;k++){top.push(steadiest(curve,1<<k,top[k-1]+(top[k-1]-top[k-2])/ratio));if(k>1)ratio=(top[k-1]-top[k-2])/(top[k]-top[k-1])}
 const at=[];for(let k=0;k<levels;k++){const n=1<<k;let lo=top[k],hi=top[k+1],x=.5;for(let i=0;i<60&&hi-lo>1e-16;i++){const m=(lo+hi)/2;if(m===lo||m===hi)break;let g=x,q=cycle(c,m,n,g);if(q&&q.m>-1&&q.m<.9999){lo=m;x=q.x}else hi=m}at.push(lo)}
 const ratios=a=>a.slice(2).map((v,i)=>(a[i+1]-a[i])/(v-a[i+1]));return{at,ratios:ratios(at),top,topRatios:ratios(top)}}
/** Known landmarks on the logistic dial. at3 is where the big three-window opens: exactly 1 + square root of 8. */
export const LOGISTIC={doublings:[3,1+Math.sqrt(6)],end:3.569945671870945,merge:3.678573510428322,three:[1+Math.sqrt(8),3.8414990075],full:4};
// ---------- the endless sweep. A pen goes across column by column and never stops; each pass carries every column on from where it was.
/** state() is plain data. tick(columns, dot) calls dot(column, x, iterate, pass) and returns the pen. Colour by iterate, even or odd: the two colours stay apart until the bands merge at 3.6786. */
export function createSweep({curve='logistic',view={r0:2.8,r1:4,x0:0,x1:1},width=600,first=60,settle=200,each=20,x=.5}={}){const{f}=CURVES[curve],X=new Float64Array(width).fill(x),N=new Uint32Array(width);let pen=0,pass=0;const rOf=i=>view.r0+(view.r1-view.r0)*(i+.5)/width;
 return{rOf,get pen(){return pen},get pass(){return pass},values:X,
  tick(columns,dot){for(let c=0;c<columns;c++){const r=rOf(pen);let v=X[pen],n=N[pen];if(pass===0)for(let i=0;i<settle;i++,n++)v=f(v,r);for(let i=0,m=pass?each:first;i<m;i++){v=f(v,r);n++;if(v>=view.x0&&v<=view.x1)dot(pen,v,n,pass)}X[pen]=v;N[pen]=n%720720;if(++pen===width){pen=0;pass++}}return pen}}}
/** x against time, for the pulse. */
export function pulse(curve,r,x,n){const{f}=CURVES[curve],o=[x];for(let i=0;i<n;i++)o.push(x=f(x,r));return o}
/** The staircase between the hump and the diagonal: up to the curve, across to the line. [x0,y0,x1,y1] each. */
export function cobweb(curve,r,x,n){const{f}=CURVES[curve],o=[];let y=0;for(let i=0;i<n;i++){const v=f(x,r);o.push([x,y,x,v],[x,v,v,v]);x=v;y=v}return o}
/** Two starts a small gap apart: the step at which they differ by a quarter, and the step ln(1/4 / gap)/rate says. */
export function parting(curve,r,x,gap,{rate=exponent(curve,r),limit=2000}={}){const{f}=CURVES[curve];let a=x,b=x+gap<=1?x+gap:x-gap,at=null;for(let i=1;i<=limit;i++){a=f(a,r);b=f(b,r);if(Math.abs(a-b)>.25){at=i;break}}return{at,when:rate>0?Math.log(.25/gap)/rate:null,rate}}
