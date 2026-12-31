// Two seeded generators, whole numbers only, so a seed gives the same cells in a page, a worker, node or a shader.
/** Ours: 32-bit xorshift with a multiply. A function returning [0,1). */
export function dice(seed=1){let s=(Math.imul(seed|0,0x9E3779B1)^0x5BD1E995)>>>0||1;return()=>{s^=s<<13;s^=s>>>17;s^=s<<5;s>>>=0;return(Math.imul(s,0x2545F491)>>>0)/4294967296}}
/** 1991's: a ring of 16 bits under Wolfram's Rule 30, stirred with a counter. Starts at 17 every time, as the program did. */
export function ring30(s=17,count=0){return{next(){s=((s|(s>>>1|s<<15))^(s<<1|s>>>15))&65535;count=count+1&65535;s^=count;return s},get state(){return[s,count]}}}
