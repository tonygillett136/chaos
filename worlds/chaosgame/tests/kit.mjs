let n=0,bad=0;const t0=performance.now();
export const ok=(name,good,note='')=>{n++;if(!good)bad++;console.log(good?'ok  ':'FAIL',name,note)};
/** A planted fault must make the check fail. */
export const planted=(name,caught,note='')=>ok('planted fault is noticed: '+name,caught,note);
export const done=want=>{console.log(`${n-bad} of ${n} passed (${want} expected) in ${((performance.now()-t0)/1000).toFixed(1)} s`);process.exit(bad||n!==want?1:0)};
export const rnd=seed=>()=>(seed=seed*48271%2147483647)/2147483647;
