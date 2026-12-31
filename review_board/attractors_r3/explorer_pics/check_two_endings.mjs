const M='/Volumes/SSD1/code/research/chaos/app_att3/src/worlds/attractors/model/';const{kind,sentence,ending}=await import(M+'kinds.js');
const R={s:30,r:100.5,b:.2},q=kind(R);console.log(q.ends.map(e=>[e.type,e.n,e.many,e.heights?.map(v=>v.toFixed(2)).join()].join(' ')),sentence(R,q));
const run=(it)=>{let r;do r=it.next();while(!r.done);return r.value};
for(const p of[[1,1.3,99.5],[5,-3,40],[-8,20,150]]){const e=run(ending(R,Float64Array.from(p),{settle:5000}));console.log(p.join(),'after 5000',e.type,e.n,e.almost)}
// how often is this sentence said, over random legal settings, and is it true after 6 times as long?
let u=12345;const rnd=()=>(u=(u*1664525+1013904223)%4294967296)/4294967296;let said=0,wrong=0,ex=[],n=0;const t0=Date.now();
while(Date.now()-t0<130000&&n<400){const R={s:+(1+29*rnd()).toFixed(1),r:+(400*rnd()).toFixed(1),b:+(.2+7.8*rnd()).toFixed(2)};n++;const s=sentence(R);if(/slowly/.test(s)){said++;const q=kind(R,{settle:3000,longer:3000});if(q.ends.some(e=>e.type==='storm')){wrong++;ex.push(JSON.stringify(R)+' '+q.ends.map(e=>e.type+e.many))}}}
console.log(n,'settings; said',said,'still never repeating for some starts after 3000 units:',wrong,ex.slice(0,6));
