// In or out: decided, with the reason, or left open. "in" and "out" are proofs: whole-number arithmetic, or arithmetic that carries its own error bound.
import*as D from'./decimal.js';
import{drain}from'./deep.js';
const Q=(n,k=0)=>({n:BigInt(n),k});
const quarter=Q(25,2),one=Q(1),sq=a=>D.mul(a,a);
/** The big heart, edge included: with q=(x-1/4)^2+y^2, q(q+x-1/4) <= y^2/4. Returns -1 inside, 0 on the edge, 1 outside. Exact. */
export function heart(x,y){const a=D.sub(x,quarter),q=D.add(sq(a),sq(y));return D.cmp(D.mul(Q(4),D.mul(q,D.add(q,a))),sq(y))}
/** The disc to its left: 16((x+1)^2+y^2) <= 1. Exact. */
export const disc=(x,y)=>D.cmp(D.mul(Q(16),D.add(sq(D.add(x,one)),sq(y))),one);
const UP=1+1e-13,hyp=(a,b)=>Math.sqrt(a*a+b*b)*UP;
/** One step of z^2+c on a disc of radius r about z: a disc that must contain the answer. e is the size of one unit of the fixed point. */
function step(z,cx,cy,P,e){const p=BigInt(P),m=hyp(z.fx,z.fy),r=(2*m*z.r+z.r*z.r+6*e)*UP,x=((z.x*z.x-z.y*z.y)>>p)+cx,y=((2n*z.x*z.y)>>p)+cy;return{x,y,r,fx:D.fixedNum(x,P),fy:D.fixedNum(y,P)}}
/** Follow nought with a proven error. {out:n} when it is certainly beyond 2, {lost:n} when the error has grown too large to say, {last} otherwise. */
export function*following(x,y,max,P){const cx=D.toFixed(x,P),cy=D.toFixed(y,P),e=2**-P;let z={x:0n,y:0n,r:0,fx:0,fy:0};for(let n=1;n<=max;n++){if(n%256===0)yield;z=step(z,cx,cy,P,e);if(Math.sqrt(z.fx*z.fx+z.fy*z.fy)-z.r>2.0000001)return{out:n,z};if(z.r>.01)return{lost:n,z}}return{last:z}}
export const follow=(...a)=>drain(following(...a));
const cm=(a,b)=>[a[0]*b[0]-a[1]*b[1],a[0]*b[1]+a[1]*b[0]];
/** A cycle that draws everything near it in: find it, then prove it. The proof: a disc that p steps carry strictly inside itself. Such a cycle always draws in nought, so c is in the set.
 *  Returns {period,pull,radius} or null. pull is the size of the multiplier: 0 at a centre, 1 at an edge. */
export function*cycling(x,y,{settle=4000,longest=2000,P=160}={}){const cx=D.num(x),cy=D.num(y);let a=0,b=0;for(let i=0;i<settle;i++){const t=a*a-b*b+cx;b=2*a*b+cy;a=t;if(a*a+b*b>16)return null}
 // the first return closer than all before, tried as a period
 let u=a,v=b,best=Infinity;const tries=[];for(let p=1;p<=longest;p++){const t=u*u-v*v+cx;v=2*u*v+cy;u=t;const q=(u-a)**2+(v-b)**2;if(q<best){best=q;tries.push(p);if(q<1e-24)break}}
 const cX=D.toFixed(x,P),cY=D.toFixed(y,P),pb=BigInt(P),e=2**-P,S=2**60,big=f=>BigInt(Math.round(f*S))<<(pb-60n);
 for(const p of tries.slice(-6)){yield;let w=[a,b];if(!Number.isFinite(a+b))return null;
  for(let k=0;k<30;k++){let z=w,d=[1,0];for(let i=0;i<p;i++){d=cm(d,[2*z[0],2*z[1]]);z=[z[0]*z[0]-z[1]*z[1]+cx,2*z[0]*z[1]+cy]}const g=[d[0]-1,d[1]],f=[z[0]-w[0],z[1]-w[1]],m=g[0]*g[0]+g[1]*g[1];if(!(m>0))break;const s=[(f[0]*g[0]+f[1]*g[1])/m,(f[1]*g[0]-f[0]*g[1])/m];w=[w[0]-s[0],w[1]-s[1]];if(s[0]*s[0]+s[1]*s[1]<1e-30)break}
  if(!(w[0]*w[0]+w[1]*w[1]<5))continue;
  let d=[1,0],z=w;for(let i=0;i<p;i++){d=cm(d,[2*z[0],2*z[1]]);z=[z[0]*z[0]-z[1]*z[1]+cx,2*z[0]*z[1]+cy]}const pull=Math.hypot(...d);if(!(pull<1))continue;
  const wx=big(w[0]),wy=big(w[1]),w0=D.fixedNum(wx,P),w1=D.fixedNum(wy,P);
  for(let k=4;k<46;k++){yield;const r=2**-k;let q={x:wx,y:wy,r,fx:w0,fy:w1},near=false;for(let i=1;i<=p&&q.r<4;i++){if(i%256===0)yield;q=step(q,cX,cY,P,e);if(i<p&&p%i===0&&hyp(D.fixedNum(q.x-wx,P),D.fixedNum(q.y-wy,P))<=q.r+r)near=true}
   if(hyp(D.fixedNum(q.x-wx,P),D.fixedNum(q.y-wy,P))+q.r<r){if(near)break;return{period:p,pull,radius:r,x:w[0],y:w[1]}}}}
 return null}
export const cycle=(...a)=>drain(cycling(...a));
/** If nought itself comes back to a place it has been, exactly, it can never leave. Catches -2, i and their like; gives up when the numbers get long. */
export function returns(x,y,digits=300){let a=Q(0),b=Q(0);const seen=[];for(let n=0;n<40;n++){for(let i=0;i<seen.length;i++)if(D.same(seen[i][0],a)&&D.same(seen[i][1],b))return{after:i,period:n-i};seen.push([a,b]);if(a.k+b.k>digits)return null;const t=D.add(D.sub(sq(a),sq(b)),x);b=D.add(D.mul(Q(2),D.mul(a,b)),y);a=t;if(D.cmp(D.add(sq(a),sq(b)),Q(16))>0)return null}return null}
/** {is:'in'|'out'|'open', why, period?, steps?, pull?}. x and y are exact decimals. 'open' means: not decided within the steps given. */
export function*deciding(x,y,{steps=20000,P=0}={}){
 yield;const h=heart(x,y);if(h<=0)return{is:'in',why:h?'heart':'edge of the heart',period:1,sure:'algebra'};
 const d=disc(x,y);if(d<=0)return{is:'in',why:d?'disc':'edge of the disc',period:2,sure:'algebra'};
 const real=y.n===0n&&D.cmp(x,Q(-2))>=0&&D.cmp(x,quarter)<=0;
 const back=returns(x,y);if(back)return{is:'in',why:'returns exactly',...back,sure:'algebra'};
 let bits=P||128+3*Math.max(x.k,y.k),tested=0;const cap=Math.min(steps,400);
 // most points leave quickly: a short proof first, then a cycle, then a long proof
 let f=yield*following(x,y,cap,bits);if(f.out)return{is:'out',why:'leaves',steps:f.out,sure:'bounded error'};
 const c=yield*cycling(x,y);if(c)return{is:'in',why:'cycle',...c,sure:'bounded error'};
 if(real)return{is:'in',why:'on the real line from -2 to 1/4',sure:'theorem'};
 for(;bits<=900&&steps>cap;bits=bits*2){f=yield*following(x,y,steps,bits);if(f.out)return{is:'out',why:'leaves',steps:f.out,sure:'bounded error'};tested=Math.max(tested,f.lost?f.lost-1:steps);if(!f.lost)break;if(bits===900)break;if(bits*2>900)bits=450}
 return{is:'open',why:'not decided',steps:tested||cap}}
export const decide=(...a)=>drain(deciding(...a));
/** Fatou and Julia: the Julia set is one piece if c is in, and dust if c is out. */
export const julia=v=>v.is==='in'?'one piece':v.is==='out'?'dust':'not decided';
