// Falling a long way. One orbit is worked out with as many bits as it takes; every pixel then follows only its small difference from it.
// Rebasing (Zhuoran, 2021, as described by Heiland-Allen): when the whole value is smaller than the difference, or the orbit's end is reached, start again from the orbit's beginning.
// Three arithmetics, one method: 64-bit (pixel64), 32-bit as a graphics chip does it (pixel32), and 32-bit with a separate exponent (pixel32x).
import*as D from'./decimal.js';
import{FAR,finish}from'./field.js';
/** The orbit of nought under c, in fixed point, reported in 64-bit. Stops at `max`, when it leaves, or at `period` if c is a centre (then the orbit is closed and that is all of it).
 *  {Z:Float64Array of x,y pairs, n:last index, x,y:c in fixed point, P}. */
/** The last value of a generator, all in one go: for tests, and for what is known to be short. */
export const drain=g=>{let r;do r=g.next();while(!r.done);return r.value};
/** The same as `orbit`, a little at a time: a long one takes a tenth of a second, and the page must go on meanwhile. */
export function*orbiting(x,y,max,P,period=0){const p=BigInt(P),cx=typeof x==='bigint'?x:D.toFixed(x,P),cy=typeof y==='bigint'?y:D.toFixed(y,P),end=period||max,Z=new Float64Array(2*(end+1));let a=0n,b=0n,n=0;
 while(n<end){if(n%512===511)yield;const t=((a*a-b*b)>>p)+cx;b=((a*b)>>(p-1n))+cy;a=t;n++;const u=Z[2*n]=D.fixedNum(a,P),v=Z[2*n+1]=D.fixedNum(b,P);if(u*u+v*v>1e4)break}
 return{Z,n,x:cx,y:cy,P,period}}
export const orbit=(...a)=>drain(orbiting(...a));
const none={n:0,smooth:0,d:0,gx:0,gy:0,lo:0,hi:0,rebases:0};
/** ox,oy: how far the pixel is from the orbit's own c. unit: the size the derivative is measured in (a view width), so that nothing overflows. */
export function pixel64(ref,ox,oy,max,unit=1,far=FAR){const{Z,n:end}=ref;let x=0,y=0,dx=0,dy=0,m=0,zx=0,zy=0,r=0;
 for(let n=1;n<=max;n++){let t=2*(zx*dx-zy*dy)+unit;dy=2*(zx*dy+zy*dx);dx=t;const a=2*Z[2*m]+x,b=2*Z[2*m+1]+y;t=a*x-b*y+ox;y=a*y+b*x+oy;x=t;m++;zx=Z[2*m]+x;zy=Z[2*m+1]+y;const q=zx*zx+zy*zy;
  if(q>far){const f=finish(n,zx,zy,dx,dy,unit);f.rebases=r;return f}if(q<x*x+y*y||m===end){x=zx;y=zy;m=0;r++}}
 return none}
const f=Math.fround;
export const single=ref=>({...ref,Z:Float32Array.from(ref.Z)});
/** Every sum and product rounded to 32 bits. Small numbers below 1.2e-38 are thrown away, as many graphics chips do. */
const flush=v=>{v=f(v);return v<1.1754943508222875e-38&&v>-1.1754943508222875e-38?0:v};
export function pixel32(ref,ox,oy,max,unit=1,far=FAR){const{Z,n:end}=ref,F=flush;ox=F(ox);oy=F(oy);const U=F(unit);let x=0,y=0,dx=0,dy=0,m=0,zx=0,zy=0,r=0;
 for(let n=1;n<=max;n++){let t=F(F(2*F(F(zx*dx)-F(zy*dy)))+U);dy=F(2*F(F(zx*dy)+F(zy*dx)));dx=t;const a=F(2*Z[2*m]+x),b=F(2*Z[2*m+1]+y);t=F(F(F(a*x)-F(b*y))+ox);y=F(F(F(a*y)+F(b*x))+oy);x=t;m++;zx=F(Z[2*m]+x);zy=F(Z[2*m+1]+y);const q=F(F(zx*zx)+F(zy*zy));
  if(q>far){const g=finish(n,zx,zy,dx,dy,unit);g.rebases=r;return g}if(q<F(F(x*x)+F(y*y))||m===end){x=zx;y=zy;m=0;r++}}
 return none}
const two=e=>e<-126?0:e>127?Infinity:2**e;
const near1=(a,b)=>Math.max(Math.abs(a),Math.abs(b));
/** 32-bit numbers, each difference carrying a whole-number power of two beside it: x = X 2^e. The offset is given as a 32-bit part and a power, so 1e-60 never has to exist. */
export function pixel32x(ref,ox,oy,oe,max,ue=0,far=FAR){const{Z,n:end}=ref,F=flush;ox=F(ox);oy=F(oy);let x=0,y=0,e=oe,s=two(e),dx=0,dy=0,de=ue,m=0,zx=0,zy=0,r=0;// derivative = (dx,dy) 2^de in units of the view
 for(let n=1;n<=max;n++){
  // z itself may be tiny just after a rebase, so its product with the derivative keeps z's power separately
  let zX=zx,zY=zy,ze=0;if(m===0){zX=x;zY=y;ze=e}const one=two(ue-de-ze);
  let t=F(F(2*F(F(zX*dx)-F(zY*dy)))+(one===Infinity?0:one));let u=F(2*F(F(zX*dy)+F(zY*dx)));if(one===Infinity){t=1;u=0;de=ue}else de+=ze;dx=t;dy=u;let g=near1(dx,dy);if(g>0&&(g>65536||g<1/65536)){const k=Math.floor(Math.log2(g));dx=F(dx*two(-k));dy=F(dy*two(-k));de+=k}
  const a=F(F(2*Z[2*m])+F(s*x)),b=F(F(2*Z[2*m+1])+F(s*y)),co=two(oe-e);
  if(m===0){// here Z is nought and the step is a pure square, which may be far below s: give it its own power
   const sq=2*e;let X=F(F(x*x)-F(y*y)),Y=F(2*F(x*y));const E=Math.max(sq,oe);X=F(F(X*two(sq-E))+F(ox*two(oe-E)));Y=F(F(Y*two(sq-E))+F(oy*two(oe-E)));x=X;y=Y;e=E}
  else{t=F(F(F(a*x)-F(b*y))+F(ox*co));y=F(F(F(a*y)+F(b*x))+F(oy*co));x=t}
  g=near1(x,y);if(g>0&&(g>256||g<1/256)){const k=Math.floor(Math.log2(g));x=F(x*two(-k));y=F(y*two(-k));e+=k}
  s=two(e);m++;const Zx=Z[2*m],Zy=Z[2*m+1];zx=F(Zx+F(s*x));zy=F(Zy+F(s*y));const q=F(F(zx*zx)+F(zy*zy));
  if(q>far){const h=finish(n,zx,zy,dx,dy,1);h.dLog2=-de;h.d=h.d*2**-de;h.lo*=2**-de;h.hi*=2**-de;h.rebases=r;return h}
  if(m===end){// the end of a closed orbit is nought (or all but), so the difference is the whole value
   if(!ref.period){x=zx;y=zy;e=0;s=1}m=0;r++}
  else{const inv=two(-e),px=F(F(Zx*inv)+x),py=F(F(Zy*inv)+y),w=F(F(px*px)+F(py*py));if(inv!==Infinity&&w<F(F(x*x)+F(y*y))){x=px;y=py;m=0;r++}}}
 return none}
/** The same pixel with every bit kept: the judge. c in fixed point with P bits. */
export function truth(cx,cy,max,P,far=FAR){const p=BigInt(P),one=1n<<p;let a=0n,b=0n,dx=0n,dy=0n;for(let n=1;n<=max;n++){const t=((a*dx-b*dy)>>(p-1n))+one;dy=(a*dy+b*dx)>>(p-1n);dx=t;const u=((a*a-b*b)>>p)+cx;b=((a*b)>>(p-1n))+cy;a=u;const x=D.fixedNum(a,P),y=D.fixedNum(b,P);if(x*x+y*y>far)return finish(n,x,y,D.fixedNum(dx,P),D.fixedNum(dy,P))}return none}
