// Taking hold of the plant. A grain is a word, so its place is a function of the rules: x(bend). Holding it at h is two equations in eight unknowns
// (turn and growth of each free map, and of the whole plant about its root). Of all the bends that put it there we take the least, each unknown priced
// by COST. Turning and growing the whole plant can carry any grain but the root anywhere, so an answer always exists until the plant is at full stretch.
import{place}from'./address.js';import{bendRule}from'./winds.js';import{seat}from'./rules.js';import{stretch,toUV}from'./affine.js';
/** Price of ten degrees, and of a tenth of a doubling; lengthening the stalk costs `lengthen` times more, for it runs away with the whole plant. Leaves bend more readily than the stalk; turning the whole plant comes last. */
export const COST={stalk:1,leaf:1.3,whole:2.6,lengthen:4};
/** How far each may go: degrees, and doublings. */
export const REACH={turn:80,grow:.8,whole:200,size:1.1,most:.915}; // most: a hand may stretch no map beyond this
const free=r=>r.maps.map((m,i)=>i).filter(i=>m0(r,i));const m0=(r,i)=>r.maps[i].w>0&&!(r.stem&&r.stem.map===i);
const asBend=(r,F,p)=>{const maps=r.maps.map(()=>({}));F.forEach((i,k)=>{maps[i]={turn:p[2*k]*10,grow:p[2*k+1]*.1}});const n=2*F.length;return{maps,turn:p[n]*10,grow:p[n+1]*.1}};
/** How far, in tens of degrees, the plant may ease towards the cheapest bend in one call. Where two bends serve equally well it swings from one to the other over some frames instead of snapping. */
const EASE=.8;
/** Take hold of the grain with this word. grip.to([x,y]) -> {rule, bend, at, miss, reached}; call it once a frame while held, moved or not: the grain is under the hand at once, and the rest of the plant eases after it. The rule taken hold of is never changed. */
/** What a visitor's hand may do: a pull that goes far gives way, so that what is left is always a plant. The stalk's turn adds up from joint to joint, so it has the least. */
export const GENTLE={turn:32,main:7,grow:.22,whole:32,size:.16,most:.9};
/** How far a rule is bent already from another with the same maps, in grasp's own units. */
export function bentFrom(r,home){const F=free(r),o=[],big=i=>{const t=toUV(home.maps[i]);return t.u>=t.v},q=(m,b)=>{const t=toUV(m);return b?[t.U,Math.log2(Math.max(1e-9,t.u))]:[t.V,Math.log2(Math.max(1e-9,t.v))]};for(const i of F){const g=big(i),a=q(r.maps[i],g),b=q(home.maps[i],g),d=a[0]-b[0];o.push(Math.atan2(Math.sin(d),Math.cos(d))*18/Math.PI,(a[1]-b[1])*10)}return[...o,0,0]}
/** reach: how far each may go, if not REACH. bent: how far it is bent already, which counts against the reach. */
export function grasp(r,word,{rounds=14,reach=REACH,bent=[]}={}){const F=free(r),n=2*F.length+2,deep=!!r.stem&&word.includes(r.stem.map),bare=deep?r:{maps:r.maps,stem:null},main=r.stem?r.stem.to:null;
 const price=Array.from({length:n},(_,k)=>(k>=n-2?COST.whole:F[k>>1]===main?COST.stalk*(k&1?COST.lengthen:1):COST.leaf)**2),max=Array.from({length:n},(_,k)=>k===n-2?reach.whole/10:k===n-1?reach.size*10:k&1?Math.min(reach.grow,Math.log2(Math.max(reach.most,stretch(r.maps[F[k>>1]]))/stretch(r.maps[F[k>>1]])))*10:(F[k>>1]===main?reach.main??reach.turn:reach.turn)/10),lo=max.map((m,k)=>Math.min(0,-m-(bent[k]??0))),hi=max.map((m,k)=>Math.max(0,m-(bent[k]??0)));
 const TURN=Math.PI/18,GROW=Math.LN2/10,slot=r.maps.map((m,i)=>F.indexOf(i));
 const spot=p=>{const q=bendRule(deep?r:bare,asBend(r,F,p),{tol:1e-9}),s=seat(q)??[0,0];return{x:place(q.maps,word,s),maps:q.maps,s}};
 // how the grain moves with each unknown. Every turn about a joint counts at every place the map occurs in the word: that is why one pull bends every leaf.
 // The stalk's own dependence on the others is left out here (only the steps feel it; the answer is always checked with the true rule).
 const slopes=({x,maps,s})=>{const J=Array.from({length:n},()=>[0,0]);let px=s[0],py=s[1];const Z=[];for(let i=word.length-1;i>=0;i--){Z[i]=[px,py];const m=maps[word[i]],t=m.a*px+m.b*py+m.e;py=m.c*px+m.d*py+m.f;px=t}
  let a=1,b=0,c=0,d=1;for(let i=0;i<word.length;i++){const m=maps[word[i]],k=slot[word[i]];if(k>=0){const vx=m.a*Z[i][0]+m.b*Z[i][1],vy=m.c*Z[i][0]+m.d*Z[i][1],R=J[2*k],S=J[2*k+1];R[0]+=(b*vx-a*vy)*TURN;R[1]+=(d*vx-c*vy)*TURN;S[0]+=(a*vx+b*vy)*GROW;S[1]+=(c*vx+d*vy)*GROW}
   const A=a*m.a+b*m.c,B=a*m.b+b*m.d,C=c*m.a+d*m.c;d=c*m.b+d*m.d;a=A;b=B;c=C}
  // the grain's innermost point is the rest point of a map, and that moves too: ds = (1-A)^-1 dA s
  const i=maps.findIndex(m=>m.w>0&&Math.hypot(m.a*s[0]+m.b*s[1]+m.e-s[0],m.c*s[0]+m.d*s[1]+m.f-s[1])<1e-9*(1+big));if(i>=0&&slot[i]>=0){const m=maps[i],vx=m.a*s[0]+m.b*s[1],vy=m.c*s[0]+m.d*s[1],D=(1-m.a)*(1-m.d)-m.b*m.c;for(const[k,gx,gy]of[[2*slot[i],-vy*TURN,vx*TURN],[2*slot[i]+1,vx*GROW,vy*GROW]]){const X=((1-m.d)*gx+m.b*gy)/D,Y=(m.c*gx+(1-m.a)*gy)/D;J[k][0]+=a*X+b*Y;J[k][1]+=c*X+d*Y}}
  J[n-2]=[-x[1]*TURN,x[0]*TURN];J[n-1]=[x[0]*GROW,x[1]*GROW];return J};
 let big=1;const home=spot(new Array(n).fill(0)).x;big=Math.max(1e-9,Math.hypot(home[0],home[1]));let p=new Array(n).fill(0);
 // least change: minimise sum(price p^2) with x(p)=h, by repeated straightening (sequential quadratic steps), limits kept by holding a full unknown at its limit
 const solve=(h,q0)=>{let ease=EASE,q=[...q0],now=spot(q),x=now.x,miss=Math.hypot(h[0]-x[0],h[1]-x[1]);for(let it=0;it<rounds;it++){const J=slopes(now);
   // aim(1): straight for the cheapest bend that puts the grain at h. aim(0): only the least step that closes the gap, for when the cheap way is too crooked.
   const aim=(pull,bare)=>{const stuck=new Set(bare?q.map((v,k)=>k).slice(0,n-2):[]);let z=bare?[...q]:null;for(let pass=0;pass<n;pass++){let A=1e-9*big*big,B=0,D=A,rx=h[0]-x[0],ry=h[1]-x[1];for(let k=0;k<n;k++){const[a,b]=J[k];if(stuck.has(k)){const s=z[k]-q[k];rx-=a*s;ry-=b*s;continue}A+=a*a/price[k];B+=a*b/price[k];D+=b*b/price[k];rx+=a*q[k]*pull;ry+=b*q[k]*pull}
     const t=A*D-B*B,m=(D*rx-B*ry)/t,l=(A*ry-B*rx)/t,y=q.map((v,k)=>stuck.has(k)?z[k]:(1-pull)*v+(J[k][0]*m+J[k][1]*l)/price[k]);z=y;let over=false;for(let k=0;k<n;k++)if(!stuck.has(k)&&(y[k]>hi[k]||y[k]<lo[k])){z[k]=y[k]>hi[k]?hi[k]:lo[k];stuck.add(k);over=true}if(!over)break}return z};
   let best=null;const small=big*1e-4,go=(z,most,times)=>{let far=0,s=1;for(let k=0;k<n;k++)far=Math.max(far,Math.abs(z[k]-q[k]));if(far>most)s=most/far;for(let c=0;c<times;c++,s/=2){const y=q.map((v,k)=>v+(z[k]-v)*s),X=spot(y),M=Math.hypot(h[0]-X.x[0],h[1]-X.x[1]);if(!best||M<best.M)best={y,X,M};if(M<=Math.max(miss*.7,small))return true}return false};
   if(!(ease>.02&&go(aim(1),ease,miss>small?2:6))&&!go(aim(0),2.5,4))go(aim(0,true),2.5,4);if(!best||best.M>miss&&best.M>small)break;let moved=0;for(let k=0;k<n;k++)moved=Math.max(moved,Math.abs(best.y[k]-q[k]));ease-=moved;q=best.y;now=best.X;x=now.x;miss=best.M;if(moved<1e-4||ease<=.02&&miss<=small)break}
  return{q,x,miss}};
 /** root: this grain is so near the root that bending hardly moves it. Move the plant instead. */
 return{home,root:Math.hypot(home[0],home[1])<.08*Math.hypot(...(seat(r)??[1,0])),get bend(){return asBend(r,F,p)},price:b=>b.maps.reduce((s,m,i)=>{const k=F.indexOf(i);return k<0?s:s+price[2*k]*((m.turn??0)/10)**2+price[2*k+1]*((m.grow??0)*10)**2},0)+COST.whole**2*((b.turn/10)**2+(b.grow*10)**2),
  to(h){if(!(Number.isFinite(h[0])&&Number.isFinite(h[1])))h=home;let s=solve(h,p);p=s.q;const bend=asBend(r,F,p);return{rule:bendRule(r,bend),bend,at:s.x,miss:s.miss,reached:s.miss<big*1e-3}}}}
