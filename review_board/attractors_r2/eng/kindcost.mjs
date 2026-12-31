// What a typed number costs before the page can go on: kind(), ruleOf(), and aim(), which runs every frame. In node; no browser.
const D='../../../app_att2/src/worlds/attractors/';const{kind}=await import(D+'model/kinds.js'),{aim,ruleOf}=await import(D+'tour.js');
const ms=f=>{const a=performance.now();const r=f();return[+(performance.now()-a).toFixed(1),r]},b=8/3;for(let i=0;i<30;i++){kind({s:10,r:40+i*.123,b});aim({s:11,r:40+i,b})}
const o=[];for(let r=1;r<=400;r+=1.37)o.push([ms(()=>kind({s:10,r,b}))[0],+r.toFixed(2)]);o.sort((a,b)=>b[0]-a[0]);console.log('kind, rho 1..400: middle',o[o.length>>1][0],'dearest',JSON.stringify(o.slice(0,6)),'over 10 ms:',o.filter(x=>x[0]>10).length,'of',o.length);
for(const R of[{s:10,r:28,b},{s:11,r:28,b},{s:16,r:45,b:4},{s:10,r:330,b:2.6},{s:30,r:200,b:3}]){const[k,q]=ms(()=>kind(R));console.log(JSON.stringify(R),'kind',k,'ruleOf',ms(()=>ruleOf(R,q))[0],'aim, each frame',[0,0,0].map(()=>ms(()=>aim(R))[0]).join('/'))}
