// "They should part about now." Two grains a small gap apart drift apart, on average, by a factor e^rate each unit of time, so the time to reach a gap you
// can see is ln(PARTED/gap)/rate, plus or minus luck. The luck is learned from trial pairs, never assumed, and its width hardly depends on the gap.
import{step,stepTangent,defaultRules,STEP}from'./lorenz.js';import{seeded}from'./dust.js';
/** Parted: 5 units, a tenth of the butterfly's height. */
export const PARTED=5;
/** Learned once for the opening rules (10, 28, 8/3): tests/clock.mjs learns them again and checks them on pairs they never saw. */
export const KNOWN={rate:.9056,early:-4,mid:-1.2,late:2.1,share:.9,half:[-2.2,-.1],parts:true};
const settle=(p,R,t)=>{for(let i=0,n=t/STEP;i<n;i++)step(p,R);return p};
/** Average rate of parting along one grain's path, by the exact derivative of the step, with the scatter between ten equal stretches as its error. */
export function rate(R=defaultRules(),{time=2000,from=[1,1,20],settling=100}={}){const q=new Float64Array(6);q.set(settle(Float64Array.from(from),R,settling));q[3]=1;const n=Math.round(time/STEP/10/20),b=[];
 for(let i=0;i<500;i++){stepTangent(q,R);const m=Math.sqrt(q[3]*q[3]+q[4]*q[4]+q[5]*q[5]);q[3]/=m;q[4]/=m;q[5]/=m}
 for(let s=0;s<10;s++){let L=0;for(let i=0;i<n;i++){for(let k=0;k<20;k++)stepTangent(q,R);const m=Math.sqrt(q[3]*q[3]+q[4]*q[4]+q[5]*q[5]);if(!(m>0)){L=-Infinity;break}L+=Math.log(m);q[3]/=m;q[4]/=m;q[5]/=m}b.push(L/(n*20*STEP))}
 const m=b.reduce((a,x)=>a+x)/10;return{rate:m,error:Math.sqrt(b.reduce((a,x)=>a+(x-m)**2,0)/90)}}
/** All three rates, largest first. */
export function rates(R=defaultRules(),{time=5000}={}){const q=new Float64Array(12);q.set(settle(Float64Array.of(1,1,20),R,100));q[3]=q[7]=q[11]=1;const L=[0,0,0];for(let i=0,n=Math.round(time/STEP);i<n;i++){stepTangent(q,R,STEP,3);if(i%10===9||i===n-1)for(let a=0;a<3;a++){const o=3+3*a;for(let b=0;b<a;b++){const c=3+3*b,d=q[o]*q[c]+q[o+1]*q[c+1]+q[o+2]*q[c+2];for(let j=0;j<3;j++)q[o+j]-=d*q[c+j]}const m=Math.sqrt(q[o]**2+q[o+1]**2+q[o+2]**2);L[a]+=Math.log(m);for(let j=0;j<3;j++)q[o+j]/=m}}return L.map(l=>l/time)}
/** Run both. The time their gap first exceeds `parted`, or null if it has not by `limit`. */
export function parting(a,b,R,{parted=PARTED,limit=100}={}){const p=Float64Array.of(a[0],a[1],a[2],b[0],b[1],b[2]),D=parted*parted;for(let i=1,n=limit/STEP;i<=n;i++){step(p,R);step(p,R,STEP,3);const x=p[0]-p[3],y=p[1]-p[4],z=p[2]-p[5];if(x*x+y*y+z*z>D)return i*STEP}return null}
/** A point at distance `gap` from p in a seeded random direction. */
export const beside=(p,gap,u)=>{let a,b,c,m;do{a=2*u()-1;b=2*u()-1;c=2*u()-1;m=a*a+b*b+c*c}while(m>1||m<1e-4);const k=gap/Math.sqrt(m);return[p[0]+a*k,p[1]+b*k,p[2]+c*k]};
const cut=(a,f)=>a[Math.min(a.length-1,Math.max(0,Math.round(f*(a.length-1))))];
/** Learn the band for any rules: measure the rate, then let `pairs` pairs go from places the motion itself visits. About 0.1 s for 600. */
export function learn(R=defaultRules(),{pairs=600,gap=1e-6,share=.9,seed=1,time=2000}={}){const m=rate(R,{time}),none={rate:m.rate,error:m.error,parts:false,share,pairs};if(!(m.rate>.05&&m.rate>5*m.error))return none;
 const u=seeded(seed),p=settle(Float64Array.of(1,1,20),R,50),d=[],ln=Math.log(PARTED/gap)/m.rate;let never=0;for(let i=0;i<pairs;i++){settle(p,R,4);const t=parting(p,beside(p,gap,u),R,{limit:6*ln});if(t===null)never++;else d.push(t-ln)}
 if(never>pairs*(1-share)/2)return{...none,never};d.sort((a,b)=>a-b);const e=(1-share)/2;return{rate:m.rate,error:m.error,early:cut(d,e),mid:cut(d,.5),late:cut(d,1-e),half:[cut(d,.25),cut(d,.75)],share,parts:true,pairs,never}}
/** The clock's face for one pair: when, and the band. Times are Lorenz units from letting go; null if these rules do not part neighbours. */
export function predict(gap,k=KNOWN){if(!k.parts||!(gap>0))return null;const t=Math.log(PARTED/gap)/k.rate;return{when:Math.max(0,t+k.mid),from:Math.max(0,t+k.early),to:Math.max(0,t+k.late),half:k.half.map(h=>Math.max(0,t+h)),share:k.share,tenfold:Math.log(10)/k.rate}}
/** A tenth of a unit is too far apart for the formula, so its band is learned by itself: nine pairs in ten, from all over the butterfly (tests/pairs.mjs learns it again on others). */
export const TENTH={gap:.1,from:1.35,to:6.43,share:.9};
export const band=gap=>gap===TENTH.gap?TENTH:predict(gap);
/** How long 64 bits can be trusted: until their own rounding (about 4e-15 here) could have grown to PARTED, allowing for the unluckiest pairs of several hundred, not the average one. */
export const horizon=(k=KNOWN)=>k.parts?Math.log(PARTED/4e-15)/k.rate+2.25*k.early:Infinity;
/** Does a grain from here go round both wings before `until`? It must pass beyond the middle of each (x = -8.49 and 8.49). Used to choose the pairs of the show, and nothing else. */
export function bothWings(at,until,R){const p=Float64Array.from(at),X=Math.sqrt(R.b*(R.r-1));let l=false,r=false;for(let i=0,n=until/STEP;i<=n;i++){if(p[0]<-X)l=true;if(p[0]>X)r=true;if(l&&r)return true;step(p,R)}return false}
