// Shared by the tests: counting, planted faults, and a SECOND Lorenz written separately from the model's, for judging it.
let n=0,bad=0;const t0=performance.now();
export const ok=(name,good,note='')=>{n++;if(!good)bad++;console.log(good?'ok  ':'FAIL',name,note)};
export const planted=(name,caught,note='')=>ok('planted fault is noticed: '+name,caught,note);
export const done=want=>{console.log(`${n-bad} of ${n} passed (${want} expected) in ${((performance.now()-t0)/1000).toFixed(1)} s`);process.exit(bad||n!==want?1:0)};
export const rnd=seed=>()=>(seed=seed*48271%2147483647)/2147483647;
export const near=(a,b,e)=>Math.abs(a-b)<=e;export const med=a=>[...a].sort((x,y)=>x-y)[a.length>>1];
export const slope=(q,R)=>[R.s*(q[1]-q[0]),q[0]*(R.r-q[2])-q[1],q[0]*q[1]-R.b*q[2]];
export const judge=(q,R,h,T)=>{const add=(d,c)=>q.map((v,i)=>v+c*d[i]);for(let i=0,N=Math.round(T/h);i<N;i++){const a=slope(q,R),b=slope(add(a,h/2),R),c=slope(add(b,h/2),R),d=slope(add(c,h),R);q=q.map((v,j)=>v+h/6*(a[j]+2*b[j]+2*c[j]+d[j]))}return q};
