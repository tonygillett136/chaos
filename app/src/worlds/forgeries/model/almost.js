// Almost the same, twice over.
//  1. Two drops on finished land, one grain apart: do they end in the same place? (the sharp one)
//  2. The whole storm again with one drop left out: do the rivers move? (hardly; the measured answer is in DESIGN.md)
import{drain,channels,moved}from'./rivers.js';import{createWater,waterRules}from'./water.js';
/** A hollow this deep (in map widths) stops a drop. Shallower ones it fills and leaves. */
export const DEEP=.001;
const cell=(p,n)=>{const c=v=>Math.max(0,Math.min(n-1,Math.floor(v*n)));return c(p.y)*n+c(p.x)};
/** The way a drop runs from a point: cells, and how it ends: 'edge' or 'hollow'. land: from drain(h,n); h the ground itself. */
export function roll(land,h,p){const{n,to,top}=land,path=[];let i=cell(p,n);for(;;){path.push(i);if(top[i]-h[i]>DEEP)return{path,end:'hollow',at:i};if(to[i]<0)return{path,end:'edge',at:i};i=to[i]}}
export const apart=(a,b,n)=>{const x=a%n-b%n,y=Math.floor(a/n)-Math.floor(b/n);return Math.sqrt(x*x+y*y)/n};
/** Two drops side by side. together: cells they share from the start or run side by side; ends: how far apart they stop, in map widths. */
export function twin(land,h,p,{size,turn=0}){const D=Math.SQRT1_2,[a,b]=[[1,0],[D,D],[0,1],[-D,D],[-1,0],[-D,-D],[0,-1],[D,-D]][((turn%8)+8)%8],q={x:p.x+size*a,y:p.y+size*b},A=roll(land,h,p),B=roll(land,h,q),n=land.n;
 let t=0;const m=Math.min(A.path.length,B.path.length);while(t<m&&apart(A.path[t],B.path[t],n)<=3/n)t++;return{a:A,b:B,near:q,together:t,ends:apart(A.at,B.at,n),differ:A.at!==B.at&&apart(A.at,B.at,n)>FAR}}
/** Ends further apart than this count as different places. */
export const FAR=.05;
const ends=(land,h)=>{const M=h.length,e=new Int32Array(M),len=new Int32Array(M);for(let q=0;q<M;q++){const i=land.order[q];if(land.top[i]-h[i]>DEEP||land.to[i]<0)e[i]=i;else{e[i]=e[land.to[i]];len[i]=len[land.to[i]]+1}}return{e,len}};
/** Over the whole map: share of side by side cells whose drops part; share of drops that reach the edge; mean run in map widths. */
export function split(land,h){const{n}=land,{e,len}=ends(land,h);let c=0,s=0,edge=0,run=0;for(let y=0;y<n;y++)for(let x=0;x<n;x++){const i=y*n+x;run+=len[i];if(land.to[e[i]]<0&&!(land.top[e[i]]-h[e[i]]>DEEP))edge++;if(x<n-1){c++;if(apart(e[i],e[i+1],n)>FAR)s++}if(y<n-1){c++;if(apart(e[i],e[i+n],n)>FAR)s++}}return{part:s/c,edge:edge/(n*n),run:run/(n*n)/n}}
/** Find the ridge: neighbouring cells whose drops run longest and end furthest apart. Best first. */
export function ridges(land,h,want=8){const{n}=land,{e,len}=ends(land,h),all=[];const m=Math.ceil(n*.08);
 for(let y=m;y<n-m;y++)for(let x=m;x<n-m;x++){const i=y*n+x;for(const[j,turn]of[[i+1,0],[i+n,2]]){const g=apart(e[i],e[j],n);if(g>FAR)all.push({i,turn,score:Math.min(len[i],len[j])/n*Math.min(g,.6),ends:g,runs:[len[i]/n,len[j]/n]})}}
 all.sort((a,b)=>b.score-a.score);const out=[];for(const r of all){if(out.length>=want)break;const x=(r.i%n+.5)/n,y=(Math.floor(r.i/n)+.5)/n;if(out.every(o=>(o.x-x)**2+(o.y-y)**2>.01))out.push({x,y,turn:r.turn,size:1/n,ends:r.ends,runs:r.runs})}return out}
/** not: places already shown; nothing within .15 of them is offered again. */
/** The nearest ridge to a place that was touched: one whose drops end at least a quarter of the land apart, and both at its edge. If there is none, the one whose drops end furthest apart. */
export const WORTH=.25;
export function findEdge(land,h,p,not=[]){const good=(land,h,e,i,j)=>apart(e[i],e[j],land.n)>=WORTH&&land.to[e[i]]<0&&land.to[e[j]]<0&&land.top[e[i]]-h[e[i]]<=DEEP&&land.top[e[j]]-h[e[j]]<=DEEP;const{n}=land,{e,len}=ends(land,h),m=Math.ceil(n*.08);let best=null,d=Infinity;/* not at the rim, and both must have a way to go */for(let y=m;y<n-m;y++)for(let x=m;x<n-m;x++){const i=y*n+x,X=(x+.5)/n-p.x,Y=(y+.5)/n-p.y,q=X*X+Y*Y;if(q>=d||not.some(o=>((x+.5)/n-o.x)**2+((y+.5)/n-o.y)**2<.0225))continue;for(const[j,turn]of[[i+1,0],[i+n,2]])if(Math.min(len[i],len[j])>=.2*n&&good(land,h,e,i,j)){d=q;best={x:(x+.5)/n,y:(y+.5)/n,turn,size:1/n,away:Math.sqrt(q)};break}}if(!best){const all=ridges(land,h,60).sort((a,b)=>b.ends-a.ends),r=all.find(r=>!not.some(o=>(r.x-o.x)**2+(r.y-o.y)**2<.0225))??null;if(r)best={...r,away:Math.hypot(r.x-p.x,r.y-p.y)}}return best}
/** The storm with a drop, and without it. */
export function leaveOut(ground,n,{rules=waterRules(),seed=1,drop=0}={}){const r=skip=>{const w=createWater(ground,n,rules,{seed,skip});w.go(w.steps);return w.ground()},a=r(-1),b=r(drop);return{a,b,moved:moved(channels(drain(a,n)),channels(drain(b,n)),n)}}
