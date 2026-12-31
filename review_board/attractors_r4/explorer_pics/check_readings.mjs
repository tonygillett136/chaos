const M='/Volumes/SSD1/code/research/chaos/app_att4/src/worlds/attractors/model/';const{reading}=await import(M+'reading.js');
const truth=r=>{let x=.5;for(let i=0;i<4e6;i++)x=r*x*(1-x);for(let n=1;n<=64;n++){let y=x;for(let i=0;i<n;i++)y=r*y*(1-y);if(Math.abs(y-x)<1e-10)return n}return 0};
const scan=(a,b,d)=>{let n=0,bad=[];for(let k=Math.round(a/d);k<=Math.round(b/d);k++){const r=+(k*d).toFixed(6),q=reading(r);if(q.unsure)continue;n++;const t=truth(r);if(t!==q.n)bad.push(r+' says '+q.n+' is '+t)}console.log(a,b,d,n,'checked, wrong',bad.length,bad.slice(0,12).join('; '))};
scan(2.9,3.57,.001);scan(3.56,3.57,.0001);scan(3.82,3.86,.0002);
// stable windows inside the view where the page says there is no copy
const a=3.634039327516214,b=3.6340541576632273;let found=[];const N=60000;for(let k=0;k<N&&found.length<6;k++){const r=a+(b-a)*k/N;let x=.5;for(let i=0;i<20000;i++)x=r*x*(1-x);const x0=x;let m=1;for(let n=1;n<=400;n++){m*=r*(1-2*x);x=r*x*(1-x);if(Math.abs(x-x0)<1e-11&&Math.abs(m)<1){if(!found.length||found.at(-1)[1]!==n)found.push([r,n,m.toFixed(3)]);break}}}
console.log('repeating places inside that view',JSON.stringify(found));
