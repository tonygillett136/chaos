// Where Lorenz's motion repeats. "Peaks" are the tops of z. An orbit is said to repeat every k peaks when x and z at the peak come back after k and not before.
// Counting heights alone is not enough: between about 154.7 and 166 the heights repeat every 2 while the orbit itself needs 4, because its two halves mirror each other.
import{step,stepTangent,defaultRules,STEP}from'./lorenz.js';
const velocity=(p,R)=>[R.s*(p[1]-p[0]),p[0]*(R.r-p[2])-p[1],p[0]*p[1]-R.b*p[2]];
/** Carry p on to the next top of z, in place, and return the top itself [x,y,z,time]; null if none comes within `limit` units. */
export function nextPeak(p,R,h=STEP,limit=50){let d0=p[0]*p[1]-R.b*p[2];for(let i=0,N=limit/h;i<N;i++){const x=p[0],y=p[1],z=p[2];step(p,R,h);const d1=p[0]*p[1]-R.b*p[2];
 if(d0>0&&d1<=0){let t=h*d0/(d0-d1),q;for(let k=0;k<3;k++){q=[x,y,z];step(q,R,t);const v=velocity(q,R);t-=v[2]/(v[0]*q[1]+q[0]*v[1]-R.b*v[2])}return[q[0],q[1],q[2],i*h+t]}d0=d1}return null}
/** The smallest k at which the last tops repeat, to `tol` of their own size; 0 if none up to max. `tops` is a list of [x,y,z]. */
export function repeat(tops,{tol=1e-4,max=24,heights=false}={}){const n=tops.length;for(let k=1;k<=max&&2*k<=n;k++){let ok=true;for(let i=0;ok&&i+k<n;i++){const a=tops[i],b=tops[i+k];ok=Math.abs(a[2]-b[2])<tol*Math.abs(a[2])&&(heights||Math.abs(a[0]-b[0])<tol*Math.abs(a[2]))}if(ok)return k}return 0}
/** Let a grain settle, then count. {k: peaks before the orbit repeats, heights: peaks before the heights do, still: it came to rest}. */
export function count(R,{from=[1,1,20],settle=300,look=60,tol=1e-4}={}){const p=Float64Array.from(from);for(let i=0;i<settle/STEP;i++)step(p,R);const tops=[];for(let i=0;i<look;i++){const t=nextPeak(p,R);if(!t)return{k:0,heights:0,still:true,tops};tops.push(t)}
 const v=velocity(p,R),still=v[0]*v[0]+v[1]*v[1]+v[2]*v[2]<1e-6;return{k:still?0:repeat(tops,{tol}),heights:still?0:repeat(tops,{tol,heights:true}),still,tops}}
const solve=(A,b)=>{const n=b.length;for(let i=0;i<n;i++){let m=i;for(let j=i+1;j<n;j++)if(Math.abs(A[j][i])>Math.abs(A[m][i]))m=j;[A[i],A[m]]=[A[m],A[i]];[b[i],b[m]]=[b[m],b[i]];for(let j=i+1;j<n;j++){const f=A[j][i]/A[i][i];for(let k=i;k<n;k++)A[j][k]-=f*A[i][k];b[j]-=f*b[i]}}for(let i=n-1;i>=0;i--){for(let k=i+1;k<n;k++)b[i]-=A[i][k]*b[k];b[i]/=A[i][i]}return b};
/** Close an orbit exactly by Newton's method from a guess {p,T}. `times` is what a small push along it is multiplied by in one round: between -1 and 1 it is stable; at -1 it doubles; at +1 it is born or splits in two. */
export function close(g,R,h){const it=closing(g,R,h);let r;do r=it.next();while(!r.done);return r.value}
/** The same, a pause after each round of Newton's, so that a page can go on drawing. */
export function*closing(g,R,h=STEP){let p=[...g.p],T=g.T,e=1,q;for(let it=0;it<25;it++){if(it)yield;const n=Math.max(1,Math.floor(T/h)),d=T/n;q=Float64Array.of(...p,1,0,0,0,1,0,0,0,1);for(let i=0;i<n;i++)stepTangent(q,R,d,3);
  const r=[0,1,2].map(i=>p[i]-q[i]);e=Math.hypot(...r);const v=velocity(q,R),v0=velocity(p,R);if(e<1e-10||it===24)break;
  const A=[0,1,2].map(i=>[...[0,1,2].map(j=>q[3+3*j+i]-(i===j?1:0)),v[i]]);A.push([...v0,0]);const s=solve(A,[...r,0]);let c=1;const m=Math.hypot(s[0],s[1],s[2]);if(m>2)c=2/m;for(let i=0;i<3;i++)p[i]+=c*s[i];T+=c*s[3];if(!(T>0)||!Number.isFinite(e))return null}
 return e<1e-8?{p,T,times:q[3]+q[7]+q[11]-1,error:e}:null}
/** The stable k-peak orbit at these rules, found by letting a grain settle, then closed exactly. */
export function settled(k,R,settle=600){const p=Float64Array.of(1,1,20);for(let i=0;i<settle/STEP;i++)step(p,R);const a=nextPeak(p,R);if(!a)return null;let T=0;const q=Float64Array.of(a[0],a[1],a[2]);for(let i=0;i<30;i++)step(q,R);T=30*STEP;
 for(let i=0;i<k;i++){const x=nextPeak(q,R);if(!x)return null;if(i===k-1)T+=x[3];else{T+=x[3];q[0]=x[0];q[1]=x[1];q[2]=x[2];for(let j=0;j<30;j++)step(q,R);T+=30*STEP}}return close({p:a.slice(0,3),T},R)}
/** Follow the k-peak orbit from rho = `from`, where it is stable, towards `to`, until its multiplier reaches `want` (-1 it doubles, +1 it is born). */
export function turning(k,want,from,to,base=defaultRules()){let r=from,o=settled(k,{...base,r});if(!o)return null;const past=c=>want<0?c.times<want:c.times>want;if(past(o))return null;let d=(to-from)/40,n=0;
 while(Math.abs(d)>1e-12&&n++<200){const c=close(o,{...base,r:r+d});if(!c||past(c)||Math.abs(c.T/o.T-1)>.01){d/=2;continue}r+=d;o=c;if((to-r)*(to-from)<0)return null}return{rho:r,T:o.T,times:o.times,p:o.p}}
