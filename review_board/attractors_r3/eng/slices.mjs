// The longest piece of work between two yields, for many settings; how long the answer takes in all. In node.
const D='../../../app_att3/src/worlds/attractors/';const{finding}=await import(D+'model/kinds.js');const b=8/3;
const run=R=>{const it=finding(R);let r,most=0,all=0,n=0;do{const a=performance.now();r=it.next();const t=performance.now()-a;most=Math.max(most,t);all+=t;n++}while(!r.done);return[+most.toFixed(2),+all.toFixed(1),n]};
for(let i=0;i<20;i++)run({s:10,r:40+i,b});const o=[];for(let r=1;r<=400;r+=1.37)o.push([...run({s:10,r,b}),+r.toFixed(2)]);for(const s of[1,5,30,60])for(const r of[10,99,200,350])for(const B of[.5,8/3,8])o.push([...run({s,r,b:B}),`s${s} r${r} b${B.toFixed(1)}`]);
o.sort((x,y)=>y[0]-x[0]);console.log('settings',o.length,'dearest slices [ms, all ms, slices, setting]',JSON.stringify(o.slice(0,6)));console.log('over 4 ms:',o.filter(x=>x[0]>4).length);o.sort((x,y)=>y[1]-x[1]);console.log('dearest in all',JSON.stringify(o.slice(0,6)));
