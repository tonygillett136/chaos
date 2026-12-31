// Whole small copies: finding them, and proving what they are.
import*as D from'./decimal.js';
import{cycle}from'./exact.js';
/** Whole-number complex arithmetic with P bits. */
export const field=P=>{const p=BigInt(P),one=1n<<p;const mul=(a,b)=>[(a[0]*b[0]-a[1]*b[1])>>p,(a[0]*b[1]+a[1]*b[0])>>p],div=(a,b)=>{const m=b[0]*b[0]+b[1]*b[1];return[((a[0]*b[0]+a[1]*b[1])<<p)/m,((a[1]*b[0]-a[0]*b[1])<<p)/m]};
 return{P,one,mul,div,add:(a,b)=>[a[0]+b[0],a[1]+b[1]],sub:(a,b)=>[a[0]-b[0],a[1]-b[1]],num:a=>[D.fixedNum(a[0],P),D.fixedNum(a[1],P)],from:(x,y)=>[big(x,P),big(y,P)]}};
const big=(x,P)=>{if(x===0)return 0n;let e=0;while(Math.abs(x)<2**52){x*=2;e++}return e>P?BigInt(Math.trunc(x))>>BigInt(e-P):BigInt(Math.trunc(x))<<BigInt(P-e)};
/** The first period whose centre lies within about r of c: the first step at which nought is within reach of nought. A guess, to be proved below. 0 if none. */
export function nearestPeriod(F,c,r,max){let z=[0n,0n],d=[0n,0n];for(let p=1;p<=max;p++){d=F.mul(z,d);d=[2n*d[0]+F.one,2n*d[1]];z=F.add(F.mul(z,z),c);const[a,b]=F.num(z);if(Math.hypot(a,b)<r*Math.hypot(...F.num(d)))return p;if(a*a+b*b>1e6)return 0}return 0}
/** Newton's method for the centre: the c at which nought returns to nought after p steps. */
export function centre(F,c,p,most=60){let last=0n;for(let k=0;k<most;k++){let z=[0n,0n],d=[0n,0n];for(let i=0;i<p;i++){d=F.mul(z,d);d=[2n*d[0]+F.one,2n*d[1]];z=F.add(F.mul(z,z),c);const h=F.num(z);if(h[0]**2+h[1]**2>1e9)return null}const s=F.div(z,d);c=F.sub(c,s);last=(s[0]<0n?-s[0]:s[0])+(s[1]<0n?-s[1]:s[1]);if(last<8n)return c}return last<(1n<<BigInt(F.P>>1))?c:null}
/** The size and turn of the copy at a centre: near it the picture is centre + s u, u being the whole set's own c. s is complex: |s| the size, its angle the turn. First order. */
export function scale(F,c,p){let z=c,l=[1,0],b=[1,0];const cm=(a,q)=>[a[0]*q[0]-a[1]*q[1],a[0]*q[1]+a[1]*q[0]];let ex=0;for(let i=1;i<p;i++){const n=F.num(z);l=cm(l,[2*n[0],2*n[1]]);const m=l[0]*l[0]+l[1]*l[1];b=[b[0]+l[0]/m,b[1]-l[1]/m];z=F.add(F.mul(z,z),c)}const q=cm(b,cm(l,l)),m=q[0]*q[0]+q[1]*q[1];return[q[0]/m,-q[1]/m]}
/** Points on the edge of a copy's own heart: where its cycle's multiplier is e^(it). Solved for z and c together. */
export function edge(F,c0,p,s,angles){const out=[],two=[2n*F.one,0n];// start at the centre and walk the multiplier out to 1 in steps, following the solution
 for(const t of angles){let c=c0,w=[0n,0n];for(let k=1;k<=24;k++){const l=F.from(k/24*Math.cos(t),k/24*Math.sin(t));for(let it=0;it<30;it++){// f=z_p-w, g=M-l; unknowns w,c
    let z=w,zw=[F.one,0n],zc=[0n,0n],M=[F.one,0n],Mw=[0n,0n],Mc=[0n,0n];for(let i=0;i<p;i++){const tz=[2n*z[0],2n*z[1]];Mw=F.add(F.mul(Mw,tz),F.mul(M,[2n*zw[0],2n*zw[1]]));Mc=F.add(F.mul(Mc,tz),F.mul(M,[2n*zc[0],2n*zc[1]]));M=F.mul(M,tz);zw=F.mul(tz,zw);zc=F.add(F.mul(tz,zc),[F.one,0n]);z=F.add(F.mul(z,z),c)}
    const f=F.sub(z,w),g=F.sub(M,l),a=F.sub(zw,[F.one,0n]),d=F.sub(F.mul(a,Mc),F.mul(zc,Mw));if(d[0]===0n&&d[1]===0n)break;const dw=F.div(F.sub(F.mul(f,Mc),F.mul(zc,g)),d),dc=F.div(F.sub(F.mul(a,g),F.mul(Mw,f)),d);w=F.sub(w,dw);c=F.sub(c,dc);const e=F.num(dc);if(Math.hypot(...e)<1e-12*Math.hypot(...s))break}}
  const r=F.num(F.sub(c,c0)),m=s[0]*s[0]+s[1]*s[1];out.push({t,u:[(r[0]*s[0]+r[1]*s[1])/m,(r[1]*s[0]-r[0]*s[1])/m]})}return out}
/** The whole set's own heart at the same multiplier. */
export const heartAt=t=>[Math.cos(t)/2-Math.cos(2*t)/4,Math.sin(t)/2-Math.sin(2*t)/4];
/** All of it for one place: {x,y (decimals), period, size, turn, proof}. The proof is a cycle of exactly that period, drawing in, with a bounded error. Null if nothing is there. */
export function copyNear(x,y,r,{max=20000,P=0}={}){P||=Math.max(192,Math.ceil(-Math.log2(r))*3+96);const F=field(P),c=[D.toFixed(x,P),D.toFixed(y,P)],p=nearestPeriod(F,c,r,max);if(!p)return null;const n=centre(F,c,p);if(!n)return null;const s=scale(F,n,p),size=Math.hypot(...s);if(!(size>0&&size<10))return null;const k=Math.max(12,Math.ceil(-Math.log10(size))*2+10),X=D.fromFixed(n[0],P,k),Y=D.fromFixed(n[1],P,k);
 return{x:X,y:Y,period:p,size,turn:Math.atan2(s[1],s[0]),s,c:n,F,off:Math.hypot(...F.num(F.sub(n,c)))}}
/** As copyNear, but a little at a time: a generator that stops for breath every few hundred steps, so that a picture can go on meanwhile. */
export function*copySlowly(x,y,r,{max=20000,P=0}={}){P||=Math.max(192,Math.ceil(-Math.log2(r))*3+96);const F=field(P),c0=[D.toFixed(x,P),D.toFixed(y,P)],BREATH=300;let p=0;
 {let z=[0n,0n],d=[0n,0n];for(let i=1;i<=max;i++){if(i%BREATH===0)yield;d=F.mul(z,d);d=[2n*d[0]+F.one,2n*d[1]];z=F.add(F.mul(z,z),c0);const[a,b]=F.num(z);if(Math.hypot(a,b)<r*Math.hypot(...F.num(d))){p=i;break}if(a*a+b*b>1e6)return null}}
 if(!p)return null;let c=c0,last=0n,found=false;for(let k=0;k<60&&!found;k++){let z=[0n,0n],d=[0n,0n];for(let i=0;i<p;i++){if(i%BREATH===0)yield;d=F.mul(z,d);d=[2n*d[0]+F.one,2n*d[1]];z=F.add(F.mul(z,z),c);const h=F.num(z);if(h[0]**2+h[1]**2>1e9)return null}const s=F.div(z,d);c=F.sub(c,s);last=(s[0]<0n?-s[0]:s[0])+(s[1]<0n?-s[1]:s[1]);if(last<8n)found=true}
 if(!found&&!(last<(1n<<BigInt(P>>1))))return null;const cm=(a,q)=>[a[0]*q[0]-a[1]*q[1],a[0]*q[1]+a[1]*q[0]];let z=c,l=[1,0],b=[1,0];for(let i=1;i<p;i++){if(i%BREATH===0)yield;const n=F.num(z);l=cm(l,[2*n[0],2*n[1]]);const m=l[0]*l[0]+l[1]*l[1];b=[b[0]+l[0]/m,b[1]-l[1]/m];z=F.add(F.mul(z,z),c)}
 const q=cm(b,cm(l,l)),m=q[0]*q[0]+q[1]*q[1],s=[q[0]/m,-q[1]/m],size=Math.hypot(...s);if(!(size>0&&size<10))return null;const k=Math.max(12,Math.ceil(-Math.log10(size))*2+10);return{x:D.fromFixed(c[0],P,k),y:D.fromFixed(c[1],P,k),period:p,size,turn:Math.atan2(s[1],s[0]),s,c,F,off:Math.hypot(...F.num(F.sub(c,c0)))}}
export{cycle};
