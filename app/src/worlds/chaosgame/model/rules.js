// A set of rules as plain data: {maps:[{a,b,c,d,e,f,w}], stem:null|{map,to}}. w is a weight, 0 to 1; only the ratios matter.
// stem: map number `map` is not free. It lays the whole plant down flat on the line from the root (0,0) to where map `to` is joined on, so however
// the plant is bent the stalk still reaches the next joint. Its numbers are worked out by tie() and kept in maps like the others.
import{put,after,stretch,squeeze,det,spin,still}from'./affine.js';
import{gates,letter,deal,layDealt}from'./address.js';
export const MOST=20;
export const LIMITS={part:[-8,8],shift:[-100,100],w:[0,1]};
const no=m=>{throw new TypeError(m)},num=(v,[a,b],n)=>typeof v==='number'&&v>=a&&v<=b?v+0:no(n+' is out of range');
const only=(o,keys,n)=>{if(o===null||typeof o!=='object'||Array.isArray(o))no(n+' is not an object');for(const k of Object.keys(o))if(!keys.includes(k))no(n+' has an unknown field: '+k);return o};
/** A fresh, checked copy; throws a TypeError on anything unknown, missing or out of range. */
export function checkRule(r){only(r,['maps','stem'],'rule');if(!Array.isArray(r.maps)||r.maps.length<1||r.maps.length>MOST)no('a rule has 1 to '+MOST+' maps');
 const maps=Array.from(r.maps,m=>{only(m,['a','b','c','d','e','f','w'],'map');const o={};for(const k of'abcd')o[k]=num(m[k],LIMITS.part,k);for(const k of'ef')o[k]=num(m[k],LIMITS.shift,k);o.w=num(m.w,LIMITS.w,'weight');return o});
 if(!maps.some(m=>m.w>0))no('every weight is nought');let stem=null;if(r.stem!=null){only(r.stem,['map','to'],'stem');const{map,to}=r.stem,I=i=>Number.isInteger(i)&&i>=0&&i<maps.length;if(!I(map)||!I(to)||map===to)no('stem is not two maps');stem={map,to}}return{maps,stem}}
export const rule=(rows,stem=null)=>checkRule({maps:rows.map(([a,b,c,d,e,f,w])=>({a,b,c,d,e,f,w})),stem});
/** Shares of the sand, adding to one. */
export const shares=r=>{let s=0;for(const m of r.maps)s+=m.w;return r.maps.map(m=>m.w/s)};
export const live=r=>r.maps.filter(m=>m.w>0);
/** The greatest stretch of any rule in play. Under 1, every turn brings every pair of grains closer. */
/** Does going through these rules, one after the other, flatten the shape, or make it so small that nothing can be seen in it? Then there is no way back out of it, and it cannot be entered. */
export function thin(maps, word) { let a = 1, b = 0, c = 0, d = 1; for (const l of word) { const m = maps[l]; if (!m) return true; [a, b, c, d] = [a * m.a + b * m.c, a * m.b + b * m.d, c * m.a + d * m.c, c * m.b + d * m.d]; } const D = Math.abs(a * d - b * c), s = a * a + b * b + c * c + d * d; return !(D > 1e-6 && s / D < 100); }
export const worst=r=>Math.max(...live(r).map(stretch));
/** A point that is certainly on the attractor: the rest point of the rule in play that shrinks least but does shrink. Null if none shrinks. */
export function seat(r){let best=null,s=0;for(const m of r.maps){const k=spin(m);if(m.w>0&&k<1&&k>=s){const p=still(m);if(p){best=p;s=k}}}return best}

// ---------- how far the shape reaches. h(d) = the greatest value of p.d over the attractor, found by following only the words that could still win.
const ball=(maps,c)=>{let R=0;for(const m of maps){const k=stretch(m);if(k>=1)return Infinity;const p=put(m,c),q=Math.hypot(p[0]-c[0],p[1]-c[1])/(1-k);if(q>R)R=q}return R};
const K=32,DX=Array.from({length:K},(_,i)=>Math.cos(2*Math.PI*i/K)),DY=Array.from({length:K},(_,i)=>Math.sin(2*Math.PI*i/K)),SK=Math.sin(2*Math.PI/K);
// A direction written as a sum of its two neighbours on a wheel of K: h is at most the same sum of theirs.
const lean=(H,x,y)=>{if(!x&&!y)return 0;let t=Math.atan2(y,x)*K/2/Math.PI;if(t<0)t+=K;const i=Math.floor(t)%K,j=(i+1)%K,p=(x*DY[j]-y*DX[j])/SK,q=(DX[i]*y-DY[i]*x)/SK;return(p>0?p*H[i]:0)+(q>0?q*H[j]:0)};
/** How far the attractor reaches, in any number of directions: hull(maps,ends) -> h(d,tol) -> {h,sure}. maps: those in play. ends: points known to belong,
 *  used in place of a tied stem. Null if some map stretches. First a loose outline from above, then the words that could still win, best first. */
export function hull(maps,ends=[]){if(!maps.length)return ends.length?d=>({h:Math.max(...ends.map(p=>p[0]*d[0]+p[1]*d[1])),sure:true,nodes:0}):null;
 const P=[...ends,...maps.map(still).filter(Boolean)],c=P[0];if(!c)return null;let R=ball(maps,c);if(R===Infinity)return null;for(const p of ends)R=Math.max(R,Math.hypot(p[0]-c[0],p[1]-c[1]));
 let H=DX.map((x,i)=>c[0]*x+c[1]*DY[i]+R);for(let k=0;k<400;k++){let moved=0;const N=H.map((h,i)=>{const x=DX[i],y=DY[i];let v=-Infinity;for(const p of ends)v=Math.max(v,p[0]*x+p[1]*y);for(const m of maps)v=Math.max(v,m.e*x+m.f*y+lean(H,m.a*x+m.c*y,m.b*x+m.d*y));if(v>h)v=h;if(h-v>moved)moved=h-v;return v});H=N;if(moved<3e-3*R)break}
 const at=(v,x,y)=>{let q=-Infinity;for(const p of P){const z=v+p[0]*x+p[1]*y;if(z>q)q=z}return q};
 return(d,tol=1e-6)=>{let best=at(0,d[0],d[1]),nodes=0;const Q=[[lean(H,d[0],d[1]),0,d[0],d[1]]];          // a small heap, highest promise first
  const push=q=>{let i=Q.push(q)-1;while(i){const p=(i-1)>>1;if(Q[p][0]>=q[0])break;Q[i]=Q[p];i=p}Q[i]=q},pop=()=>{const t=Q[0],q=Q.pop(),n=Q.length;if(n){let i=0;for(;;){let k=2*i+1;if(k>=n)break;if(k+1<n&&Q[k+1][0]>Q[k][0])k++;if(Q[k][0]<=q[0])break;Q[i]=Q[k];i=k}Q[i]=q}return t};
  while(Q.length){const[top,v,x,y]=pop();if(top<=best+tol)return{h:best,sure:true,nodes};if(++nodes>(tol<1e-3?4000:600))return{h:best,sure:top-best<1e-3*R,nodes}; // a flat edge ties with itself for ever: near enough

   for(const m of maps){const V=v+m.e*x+m.f*y,X=m.a*x+m.c*y,Y=m.b*x+m.d*y,l=at(V,X,Y);if(l>best)best=l;const u=V+lean(H,X,Y);if(u>best+tol)push([u,V,X,Y])}}return{h:best,sure:true,nodes}}}
/** Work out the stem of a rule from its other maps. Unchanged if there is none, or if the others stretch. */
export function tie(r,tol=1e-6){if(!r.stem)return r;const{map,to}=r.stem,j=r.maps[to],T=[j.e,j.f],L=Math.hypot(T[0],T[1]);if(L<1e-9)return r;const rest=r.maps.filter((m,i)=>i!==map&&m.w>0),d=[T[0]/L,T[1]/L],ends=[[0,0],T];
 const h=hull(rest,ends);if(!h)return r;const hi=h(d,tol),lo=h([-d[0],-d[1]],tol);const q=Math.min(1/(hi.h+lo.h),.95/L),k=lo.h*q; // a plant bent up no longer than its own stalk would lay the stalk on itself at full size, and never forget: so it stops just short

 return{maps:r.maps.map((m,i)=>i===map?{a:T[0]*d[0]*q,b:T[0]*d[1]*q,c:T[1]*d[0]*q,d:T[1]*d[1]*q,e:T[0]*k,f:T[1]*k,w:m.w}:m),stem:r.stem}}
/** [lox,loy,hix,hiy]: exact when every map shrinks, from 4,000 grains otherwise (and then `exact` is false). Null if nothing holds it together. */
// For a rule that stretches, the box is found by following grains. The picture asks many times a frame and only roughly (tol 1e-3 or more): fewer grains then, and each rule measured once.
const measured=new WeakMap();
export function box(r,tol=1e-6){if(tol<1e-3)return measure(r,tol);const old=measured.get(r);if(old&&old.tol===tol)return old.b;const b=measure(r,tol);if(Object.isFrozen(r)||b&&!b.exact)measured.set(r,{tol,b});return b}
function measure(r,tol){const M=live(r);if(worst(r)<1){const S=r.stem&&r.maps[r.stem.map].w>0?r.stem:null,T=S&&r.maps[S.to],rest=S?r.maps.filter((m,i)=>i!==S.map&&m.w>0):M,ends=S?[[0,0],[T.e,T.f]]:[],g=hull(rest,ends),h=d=>g(d,tol);if(g){const q=[[-1,0],[0,-1],[1,0],[0,1]].map(h);return Object.assign([-q[0].h,-q[1].h,q[2].h,q[3].h],{exact:q.every(x=>x.sure)})}}
 const p=seat(r),N=tol<1e-3?4000:500,o=N/500;if(!p)return null;const xy=layDealt(r.maps,deal(gates(r.maps),N,{turns:tol<1e-3?200:80}),p),X=[],Y=[];for(let i=0;i<N;i++){const x=xy[2*i],y=xy[2*i+1];if(!Number.isFinite(x+y))return null;X.push(x);Y.push(y)}X.sort((a,b)=>a-b);Y.sort((a,b)=>a-b);return Object.assign([X[o],Y[o],X[N-1-o],Y[N-1-o]],{exact:false})}

// ---------- does it forget?
/** The average, over the choices, of the log of the stretch of n turns together, per turn. Always an over-estimate, falling to the true rate as n grows,
 *  so a value below 0 is proof that the start is forgotten. Every word of n letters is counted: exact, no chance in it. */
export function bound(r,n){const M=live(r),s=M.reduce((a,m)=>a+m.w,0);let sum=0;const go=(m,p,k)=>{if(k===n){sum+=p*Math.log(stretch(m));return}for(const q of M)go(after(m,q),p*q.w/s,k+1)};go({a:1,b:0,c:0,d:1,e:0,f:0},1,0);return sum/n}
/** The rate itself, measured: a vector carried along for `turns`, in `runs` separate runs. {rate, error}. e^rate is the shrinking per turn. */
export function rate(r,{turns=4000,runs=16,seed=7}={}){const G=gates(r.maps),v=[];for(let q=0;q<runs;q++){let x=.6,y=.8,sum=0;for(let t=0;t<turns+50;t++){const m=r.maps[letter(q,t,G,seed)],X=m.a*x+m.b*y,Y=m.c*x+m.d*y,n=Math.hypot(X,Y);if(!(n>0))return{rate:-Infinity,error:0};if(t>=50)sum+=Math.log(n);x=X/n;y=Y/n}v.push(sum/turns)}
 const a=v.reduce((p,q)=>p+q)/runs;return{rate:a,error:Math.sqrt(v.reduce((p,q)=>p+(q-a)**2,0)/runs/(runs-1))}}
/** 'always': every turn shrinks. 'mostly': some turn can stretch, but on average it shrinks, so the start is still forgotten. 'never': it grows. 'unsure': too near to call. */
export function forgets(r,o){const w=worst(r);if(w<1)return{how:'always',worst:w};const q=rate(r,o);return{how:q.rate+4*q.error<0?'mostly':q.rate-4*q.error>0?'never':'unsure',worst:w,...q}}

// ---------- how evenly the sand lies
/** Sand on a square grid of `cells` across the longer side. held: cells with sand. even: how many cells it would fill if spread equally, over held (1 = perfectly even). fill: held, of the whole box. */
export function cover(xy,bx,cells=128){const s=Math.max(bx[2]-bx[0],bx[3]-bx[1],1e-9)/cells,W=Math.max(1,Math.ceil((bx[2]-bx[0])/s)),H=Math.max(1,Math.ceil((bx[3]-bx[1])/s)),c=new Uint32Array(W*H);let n=0;for(let i=0;i<xy.length;i+=2){const x=Math.min(W-1,Math.floor((xy[i]-bx[0])/s)),y=Math.min(H-1,Math.floor((xy[i+1]-bx[1])/s));if(x>=0&&y>=0){c[y*W+x]++;n++}}
 let e=0,k=0;for(const v of c)if(v){k++;e-=v/n*Math.log(v/n)}return{held:k,even:Math.exp(e)/k,fill:k/W/H,lost:1-n/(xy.length/2)}}
/** Weights that lie evenly: in proportion to area^(D/2), D chosen so that the shares add to one (Moran's equation, exact for maps that keep shape). A flat map gets `flat`. */
export function evenWeights(r,flat=.012){const a=r.maps.map(m=>Math.sqrt(Math.abs(det(m))));let lo=0,hi=8;for(let i=0;i<60;i++){const D=(lo+hi)/2;a.reduce((s,q)=>s+(q>1e-6?q**D:0),0)>1?lo=D:hi=D}return{maps:r.maps.map((m,i)=>({...m,w:m.w>0?Math.min(1,Math.max(flat,a[i]>1e-6?a[i]**lo:0)):0})),stem:r.stem}}
/** 53 bits of every number, as 16 hex letters: the same rule, and only it, gives the same key. */
export const ruleKey=r=>{const f=new Float64Array(r.maps.flatMap(m=>[m.a,m.b,m.c,m.d,m.e,m.f,m.w]).concat(r.stem?[r.stem.map,r.stem.to]:[-1])),u=new Uint32Array(f.buffer);let a=0x811C9DC5,b=0x1B873593;for(const v of u){a=Math.imul(a^v,0x01000193);a^=a>>>15;b=Math.imul(b^v,0x85EBCA6B);b^=b>>>13}return(a>>>0).toString(16).padStart(8,'0')+(b>>>0).toString(16).padStart(8,'0')};
