// Rain as shallow water on sand, one grid, every cell the same rule. Ideas: local-inertial flood routing (Bates, Horritt and Fewtrell 2010),
// with each flow blended a little with its two neighbours in line, which stops chequers (de Almeida and others 2012);
// a sand load that relaxes to a stream-power capacity; slumping above an angle of rest. Own code and constants (first tried in prototypes/rain).
//   ground b, water h, sand in the water s: all heights, in map widths. Each transfer is one number per cell edge, taken from one side and given to the other.
//   No edge may take more than .24 of a cell's water in a step, so depths stay positive whatever the settings: speed is steps per frame, never a longer step.
// Rain is numbered drops. Drop k falls in step floor(k/perStep) at a place that depends only on (seed, k), so one can be left out and all the others stay.
import{hash2}from'./num.js';
/** A choice, not physics: over the first HUSH steps (of the 1,024 grid) after the last drop, water stops picking sand up and stops dropping it, and from then on the sand it holds leaves the land with the water that dries, as if both had run off over the edge. So the land stands as the rain left it. Without this the rivers' whole load, several times their water, lies down in their beds and fills the valleys. Rain from a hand sets the water digging again. since: steps since the last drop. */
export const HUSH=100,digging=(since,z)=>Math.max(0,Math.min(1,1-since*z/HUSH)),
/** Also a choice: the air dries the land slowly at first, as it does in the rain, and fully only LATE steps after the storm's last drop. So the rivers still run while the two drops go down them. */
LATE=500,drying=(after,z,rules)=>rules.dry+(rules.dryAfter-rules.dry)*Math.max(0,Math.min(1,after*z/LATE));
export const waterRules=()=>({rain:.012,drops:192000,steps:6000,after:3000,g:3,fric:.0016,blend:.8,cap:500,rate:.0015,rest:1,slip:.12,creep:.3,dry:1.5e-6,dryAfter:1e-5,base:4,out:.004});
/** Where drop k lands, as shares of the map. */
export const dropAt=(seed,k)=>{const[a,b]=hash2(k,seed);return[a/4294967296,b/4294967296]};
/** The 32-bit twin of water.js: every operation is rounded by f, as a graphics chip does. tools/make64.mjs takes the f away to make water.js, the reference. */
const f=Math.fround;
export function createWater(ground,n,rules=waterRules(),{seed=1,skip=-1,skipIf=k=>k===skip,from=null}={}){
 const M=n*n,A=Float32Array,z=1024/n,b0=A.from(ground),d=new A(M),h=new A(M),s=new A(M),X=new A(M),Y=new A(M),U=new A(M),V=new A(M),dd=new A(M);
 const steps=Math.max(1,Math.round(rules.steps/z)),per=rules.drops/steps,vol=f(rules.rain*M/rules.drops),g=f(rules.g),fr=f(rules.fric*z),capk=f(rules.cap),rate=f(Math.min(.5,rules.rate*z)),rest=f(rules.rest/n),slip=f(rules.slip),restD=f(rules.rest/n*Math.SQRT2),slipD=f(rules.slip/2),creep=f(Math.min(3,rules.creep/z)),out=f(rules.out),dryR=f(rules.dry*z),th=f(rules.blend),tn=f((1-rules.blend)/2),W=Math.max(1,Math.round(rules.base/z));
 const w={n,b0,d,h,s,X,Y,step:0,steps,rained:0,dried:0,last:0,washed:0 /* sand gone with the drying water */,seed,skip,vol,rules,dropsFallen:0,next:0,owed:0},L=n-1,FAR=f(1e-9),E6=f(1e-6),K24=f(.24);
 const ringed=new Uint8Array(M);for(let i=0;i<n;i++)ringed[i]=ringed[L*n+i]=ringed[i*n]=ringed[i*n+L]=1;
 const flux=(q0,i,j)=>{const ri=ringed[i],rj=ringed[j];if(ri&&rj)return 0;const bi=f(b0[i]+d[i]),bj=f(b0[j]+d[j]),hi=h[i],hj=h[j];if(hi<E6&&hj<E6)return 0;let dn=f(f(f(b0[i]-b0[j])+f(d[i]-d[j]))+f(hi-hj)),hf;const ti=f(bi+hi),tj=f(bj+hj);hf=f((ti>tj?ti:tj)-(bi>bj?bi:bj));
  if(rj){dn=out;hf=hi}else if(ri){dn=-out;hf=hj}if(hf<E6)return 0;const q=f(f(q0+f(f(g*hf)*dn))/f(1+f(f(fr*(q0<0?-q0:q0))/f(hf*hf)))),lim=f(K24*(q>0?hi:hj)),r=q>lim?lim:q<-lim?-lim:q;return(ri&&r>0)||(rj&&r<0)?0:r};
 // One stamp for every drop: a round one, .4% of the map in radius, wider if few drops carry much rain, so that no drop lands as a spike.
 const stamp=R=>{const c=[],k=Math.floor(R);let t=0;for(let j=-k;j<=k;j++)for(let i=-k;i<=k;i++){const q=1-(i*i+j*j)/(R*R);if(q>0){c.push([i,j,q]);t+=q}}for(const q of c)q[2]=f(q[2]/t);return c},DROP=stamp(Math.min(n,Math.max(1.5,.004*n,Math.sqrt(vol/.00785)))),FINGER=stamp(Math.max(1.5,.015*n));
 const lay=(px,py,v,S)=>{const x=1+Math.min(n-3,Math.floor(px*(n-2))),y=1+Math.min(n-3,Math.floor(py*(n-2)));let t=0;for(let k=0;k<S.length;k++){const q=S[k],c=Math.max(1,Math.min(L-1,x+q[0])),r=Math.max(1,Math.min(L-1,y+q[1])),i=r*n+c,a=f(h[i]+f(v*q[2]));t+=a-h[i];h[i]=a}w.rained+=t};
 /** Rain from a finger: a volume v (of a map one wide and one deep) over a round patch, 1.5% of the map in radius. */
 w.pour=(px,py,v)=>{w.last=w.step;lay(px,py,f(v*n*n),FINGER)};
 w.go=(count=1)=>{for(let t=0;t<count;t++){
  let gone=0;if(w.step<steps){w.owed+=per;for(;w.next<=w.owed-.999&&w.next<rules.drops;w.next++)if(!skipIf(w.next)){const[px,py]=dropAt(seed,w.next);lay(px,py,vol,DROP);w.dropsFallen++}}
  for(let y=0;y<n;y++)for(let x=0;x<n;x++){const i=y*n+x;U[i]=x<L?flux(x&&x<L-1?f(f(th*X[i])+f(tn*f(X[i-1]+X[i+1]))):X[i],i,i+1):0;V[i]=y<L?flux(y&&y<L-1?f(f(th*Y[i])+f(tn*f(Y[i-n]+Y[i+n]))):Y[i],i,i+n):0}
  X.set(U);Y.set(V);const dry=w.step<steps?dryR:f(drying(w.step-steps,z,rules)*z),digs=w.step<steps?1:f(digging(w.step-Math.max(steps,w.last),z));
  // sand carried, slumping and creep, one number an edge
  for(let y=0;y<n;y++)for(let x=0;x<n;x++){const i=y*n+x;for(let k=0;k<2;k++){if(k?y===L:x===L)continue;const j=k?i+n:i+1,q=k?Y[i]:X[i],c=q>0?i:j;const l=q===0?0:f(q*f(s[c]/(h[c]>FAR?h[c]:FAR)));let m=0;
    if(!ringed[i]&&!ringed[j]){const e=f(f(b0[i]-b0[j])+f(d[i]-d[j])),a=e<0?-e:e;if(a>rest)m=f(slip*(e<0?f(rest-a):f(a-rest)));const o=f(h[i]+h[j]);if(o>0)m=f(m+f(f(creep*(o<.02?o:f(.02)))*e))}
    if(k){V[i]=l;dd[i]=m}else{U[i]=l;w._m[i]=m}}}
  const Mx=w._m,My=dd,nd=w._d;
  for(let y=0;y<n;y++)for(let x=0;x<n;x++){const i=y*n+x,r=x<L,D=y<L,ql=x?X[i-1]:0,qr=r?X[i]:0,qu=y?Y[i-n]:0,qd=D?Y[i]:0;
   w._h[i]=f(h[i]+f(f(ql-qr)+f(qu-qd)));w._s[i]=f(s[i]+f(f((x?U[i-1]:0)-(r?U[i]:0))+f((y?V[i-n]:0)-(D?V[i]:0))));
   nd[i]=f(d[i]+f(f((x?Mx[i-1]:0)-(r?Mx[i]:0))+f((y?My[i-n]:0)-(D?My[i]:0))))}
  // the same slumping across the corners, half as strong, so that a slope at rest does not take the shape of the grid
  for(let y=1;y<L-1;y++)for(let x=1;x<L;x++)for(let k=x>1?-1:1;k<2;k+=2){if(x+k>L-1)continue;const i=y*n+x,j=i+n+k,e=f(f(b0[i]-b0[j])+f(d[i]-d[j])),a=e<0?-e:e;if(a>restD){const m=f(slipD*(e<0?f(restD-a):f(a-restD)));nd[i]=f(nd[i]-m);nd[j]=f(nd[j]+m)}}
  for(let y=1;y<L;y++)for(let x=1;x<L;x++){const i=y*n+x,qx=f(f(X[i-1]+X[i])*.5),qy=f(f(Y[i-n]+Y[i])*.5),Q=f(Math.sqrt(f(f(qx*qx)+f(qy*qy)))),si=w._s[i];let c=0;
   if(Q>1e-9){const x1=x-W<1?1:x-W,x2=x+W>L-1?L-1:x+W,y1=y-W<1?1:y-W,y2=y+W>L-1?L-1:y+W,e=k=>f(f(b0[k]+d[k])+h[k]);
    const gx=f(f(f(e(y*n+x1)-e(y*n+x2))*n)/(x2-x1)),gy=f(f(f(e(y1*n+x)-e(y2*n+x))*n)/(y2-y1));let S=f(f(f(qx*gx)+f(qy*gy))/Q);if(S>1.2)S=f(1.2);
    if(S>0){const v=f(Q/(h[i]>1e-5?h[i]:f(1e-5)));c=f(f(capk*f(f(f(Math.sqrt(Q))*Q)*S))/(v>.004?v:f(.004)))}}
   let x0=f(f(c-si)*rate);if(digs<1)x0=f(x0*digs);if(x0>0){const o=f(b0[i]+d[i]);let lo=f(b0[i-1]+d[i-1]);const p=f(b0[i+1]+d[i+1]),q=f(b0[i-n]+d[i-n]),r=f(b0[i+n]+d[i+n]);if(p<lo)lo=p;if(q<lo)lo=q;if(r<lo)lo=r;const m=f(f((o>lo?f(o-lo):0)*f(.2))+f(2e-7*z));if(x0>m)x0=m}
   nd[i]=f(nd[i]-x0);w._s[i]=f(si+x0);const H=w._h[i];if(dry>0&&H>0){const e=dry<f(H*.5)?dry:f(H*.5);if(digs<1){const a=f(f(w._s[i]*f(e/H))*f(1-digs));w._s[i]=f(w._s[i]-a);w.washed+=a}w._h[i]=f(H-e);gone+=e}
   // what little sand is left in a film too thin to flow settles
   if(w._h[i]<E6){nd[i]=f(nd[i]+w._s[i]);w._s[i]=0}}
  d.set(nd);h.set(w._h);s.set(w._s);w.dried+=gone;w.step++}
  return w};
 w._h=new A(M);w._s=new A(M);w._d=new A(M);w._m=new A(M);
 w.ground=()=>{const o=new Float64Array(M);for(let i=0;i<M;i++)o[i]=b0[i]+d[i];return o};
 /** The books: water in = water here + water dried (the edge ring only collects). Sand moved sums to nothing. */
 w.ledger=()=>{let on=0,off=0,sand=0,load=0,cut=0,away=0;for(let i=0;i<M;i++){if(ringed[i]){off+=h[i];away+=d[i]+s[i]}else on+=h[i];sand+=d[i]+s[i];load+=s[i];if(d[i]<0)cut-=d[i]}
  return{rained:w.rained,standing:on,ranOff:off,dried:w.dried,waterError:(on+off+w.dried-w.rained)/Math.max(w.rained,1e-300),sandCut:cut,sandCarried:load,sandAway:away,sandWashed:w.washed,sandError:(sand+w.washed)/Math.max(cut,1e-300)}};
 /** Everything needed to go on from here, or to come back, as ONE typed array for the shared store: a head of 64-bit counters, then d, h, s, X, Y. */
 const HEAD=['step','next','owed','rained','dried','dropsFallen','last','washed'],k0=10*(8/A.BYTES_PER_ELEMENT);
 w.save=()=>{const o=new A(k0+5*M);new Float64Array(o.buffer,0,10).set([n,...HEAD.map(k=>w[k])]);[d,h,s,X,Y].forEach((a,i)=>o.set(a,k0+i*M));return o};
 w.load=o=>{if(!(o instanceof A)||o.length!==k0+5*M||new Float64Array(o.buffer,0,10)[0]!==n)throw new TypeError('this saved land does not fit');const c=new Float64Array(o.buffer,0,10);HEAD.forEach((k,i)=>{w[k]=c[i+1]});[d,h,s,X,Y].forEach((a,i)=>a.set(o.subarray(k0+i*M,k0+(i+1)*M)));return w};
 if(from)w.load(from); // changing the rules part-way is: save, then make again with the new rules and `from`
 return w}
