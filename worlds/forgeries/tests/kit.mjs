// Counts what ran, so a check that never ran is a failure too.
export const kit=expected=>{let ok=0,n=0;return{check(name,pass,note=''){n++;if(pass)ok++;console.log((pass?'ok   ':'FAIL ')+name+(note===''?'':'  ['+note+']'))},end(){console.log(`${ok} of ${n} passed (${expected} expected)`);if(ok!==n||n!==expected)process.exitCode=1}}};
export const throws=f=>{try{f();return false}catch(e){return e instanceof TypeError}};
export const f=(v,d=3)=>(+v).toFixed(d);
