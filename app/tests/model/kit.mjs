// Shared by the model's tests: counting, a seeded generator, and a SECOND pendulum written separately from the app's, for judging it.
let n=0,bad=0;const t0=performance.now();
export const ok=(name,good,note='')=>{n++;if(!good)bad++;console.log(good?'ok  ':'FAIL',name,note)};
/** A planted fault must make the check fail. */
export const planted=(name,caughtIt,note='')=>ok('planted fault is noticed: '+name,caughtIt,note);
export const done=want=>{const s=((performance.now()-t0)/1000).toFixed(1);console.log(`${n-bad} of ${n} passed (${want} expected) in ${s} s`);process.exit(bad||n!==want?1:0)};
export const rnd=seed=>()=>(seed=seed*48271%2147483647)/2147483647;
export const force=(p,R)=>{let a=-R.k*p[0],b=-R.k*p[1];for(const m of R.magnets){const u=m.x-p[0],w=m.y-p[1],e=m.q*Math.pow(u*u+w*w+R.h2,-1.5);a+=u*e;b+=w*e}return[a,b]};
/** Plain Runge-Kutta on vectors, using powers rather than the app's square roots. */
export const judge=(s,R,h,T)=>{const f=q=>{const[a,b]=force(q,R);return[q[2],q[3],a-R.g*q[2],b-R.g*q[3]]},add=(q,d,c)=>q.map((v,i)=>v+c*d[i]);
 for(let i=0,N=Math.round(T/h);i<N;i++){const a=f(s),b=f(add(s,a,h/2)),c=f(add(s,b,h/2)),d=f(add(s,c,h));s=s.map((v,j)=>v+h/6*(a[j]+2*b[j]+2*c[j]+d[j]))}return s};
export const height=(x,y,R)=>R.k/2*(x*x+y*y)-R.magnets.reduce((a,m)=>a+m.q*Math.pow((x-m.x)**2+(y-m.y)**2+R.h2,-.5),0);
/** Where a bob that has stopped is lying: the nearest attracting magnet within one softening length. */
export const lying=(p,R)=>{let e='none',d=Math.sqrt(R.h2);for(const m of R.magnets)if(m.q>0){const q=Math.hypot(m.x-p[0],m.y-p[1]);if(q<d){d=q;e=m.id}}return e};
export const layout=(r,n,more={})=>({magnets:Array.from({length:n},(_,id)=>({id,x:(r()-.5)*4,y:(r()-.5)*3,q:(r()<.25?-1:1)*(.2+1.8*r())})),k:.5,g:.2,h2:.0625,step:.02,...more});
