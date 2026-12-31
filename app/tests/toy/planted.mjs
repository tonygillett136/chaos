// Puts each fault of faults.mjs into the page, one at a time, and runs the test that ought to notice it. A fault that no check fails on is a failure here. A crash does not count as noticing.
import{FAULTS}from'./faults.mjs';import{spawnSync}from'node:child_process';
const names=process.argv[2]?process.argv[2].split(','):Object.keys(FAULTS);let n=0,bad=0;
for(const k of names){const[,,,words,suite,only]=FAULTS[k],r=spawnSync(process.execPath,[new URL(`./${suite}.mjs`,import.meta.url).pathname],{env:{...process.env,FAULT:k,ONLY:only??''},encoding:'utf8',timeout:400000}),said=(r.stdout+r.stderr).split('\n'),hit=said.filter(l=>/^FAIL/.test(l)),fell=said.find(l=>/^stopped|Error:/.test(l));n++;if(!hit.length)bad++;console.log(hit.length?'pass':'FAIL',`${k}: ${words}`,'|',hit[0]?.slice(0,170)??fell??(r.error?.code==='ETIMEDOUT'?'ran out of time, which does not count':'nothing noticed'))}
console.log(`${n-bad} of ${n} faults noticed`);process.exit(bad?1:0);
