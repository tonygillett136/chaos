// python3 is not needed: node app/tests/toy/rules.mjs. It tests the page's own copy of the rules, not itself.
// The four rules against photographs of the 1991 program running (reference/captures/toyx). Every cell of every frame must agree.
// A frame caught while the screen was being drawn shows two generations, one above the other; each row must then agree with one of them.
import fs from'node:fs';import{readPng}from'./png.mjs';import{ok,planted,done}from'./kit.mjs';
import{own}from'./page.mjs';const{createCells,randomise91,step91,rule91,cell,colour91,PRESETS91}=await own('model/rules1991.js'),{ring30}=await own('model/dice.js');
const ROOT=new URL('../../../',import.meta.url),dir=new URL('reference/captures/toyx/',ROOT),pals=JSON.parse(fs.readFileSync(new URL('research/presets_b.json',ROOT))).palettes,W=240,H=172;
function load(file,pal){const im=readPng(new URL(file,dir)),p=pals.find(q=>q.file===pal).rgb6.map(c=>c.map(v=>v*255/63)),memo=new Map();
 const near=q=>{const key=q.join();if(memo.has(key))return memo.get(key);let b=0,d=1e9;p.forEach((c,i)=>{const e=Math.abs(c[0]-q[0])+Math.abs(c[1]-q[1])+Math.abs(c[2]-q[2]);if(e<d-1e-9){d=e;b=i}});memo.set(key,b);return b};
 const o=new Uint8Array(W*H);for(let y=0;y<H;y++)for(let x=0;x<W;x++){const k=(y*2*im.W+160+x*2)*3;o[y*W+x]=near([im.rgb[k],im.rgb[k+1],im.rgb[k+2]])}return{file,o,same:p.map(near),row:new Int32Array(H).fill(-1)}}
/** For each frame, the generation that agrees with most rows; every other row must agree with the one before or after. Rows of one colour prove nothing and are left out. */
function match(frames,name,rule,g,most){for(const f of frames){f.hits=[];f.use=[];for(let y=0;y<H;y++)for(let x=1;x<W;x++)if(f.o[y*W+x]!==f.o[y*W]){f.use.push(y);break}}
 for(let t=0;t<=most;t++){for(const f of frames)f.hits.push(new Set(f.use.filter(y=>{let x=0;while(x<W&&f.same[colour91(g.c[cell(g,x,y)],name)]===f.o[y*W+x])x++;return x===W})));step91(g,rule)}}
const verdict=f=>{let at=0;f.hits.forEach((h,t)=>{if(h.size>f.hits[at].size)at=t});const one=n=>f.use.filter(y=>!f.hits[at].has(y)&&!f.hits[at+n]?.has(y)).length,missed=Math.min(one(1),one(-1));return{good:missed===0&&f.use.length>40,missed,at,torn:f.hits[at].size<f.use.length,rows:f.use.length}};
const files=p=>fs.readdirSync(dir).filter(f=>f.startsWith(p)).sort();
// The first frame of the last three was taken before F5 had been obeyed, so it is left out.
// How many rows of the ring had been used before the second random screen: found by search, one number each
const runs=[['hodge','HODGE.PAL',[...files('tl_hodge_opening'),'hodge_60s.png'],null,420],['nluky','NLUKY.PAL',[...files('tl_nluky').slice(1),'nluky_50s.png'],203,700],['tube','TUBE.PAL',[...files('tl_tube').slice(1),'tube_50s.png'],203,700],['eat','EAT.PAL',[...files('tl_eat').slice(1),'eat_50s.png'],344,700]];
const start=rows=>{const g=randomise91(createCells(W,H));if(rows===null)return g;for(let k=0;k<rows*W;k++)g.ring.next();return randomise91(g)};
for(const[name,pal,list,rows,most]of runs){const frames=list.map(f=>load(f,pal));match(frames,name,rule91(name),start(rows),most);const v=frames.map(verdict),bad=v.map((q,i)=>q.good?'':list[i]+' '+JSON.stringify(q)).filter(Boolean);
 ok(`${name}: all ${list.length} photographs match, cell for cell`,!bad.length,`generations ${Math.min(...v.map(q=>q.at))} to ${Math.max(...v.map(q=>q.at))}, ${v.filter(q=>q.torn).length} caught mid-draw ${bad.slice(0,3).join(' ')}`)}
// the seven files on the disk, loaded one after another, each from the next random screen of the same ring
{const g=randomise91(createCells(W,H));for(const[file,rule,pal]of[['BRAIN','nluky','NLUKY.PAL'],['CORRECT','hodge','HODGE.PAL'],['DETAILS','hodge','HODGE.PAL'],['LIFE','nluky','NLUKY.PAL'],['RUG','hodge','HODGE.PAL'],['STICKS','nluky','NLUKY.PAL'],['WOVEN','hodge','HODGE.PAL']]){
 randomise91(g);const f=[load(`file_${file}.png`,pal)],h=createCells(W,H);h.c.set(g.c);match(f,rule,PRESETS91[file],h,260);const v=verdict(f[0]);ok(`${file}.TOY: its photograph matches, cell for cell`,v.good,`generation ${v.at}, ${v.rows} rows compared ${v.missed?'missed '+v.missed:''}`)}}
// faults: the manual's own version of Hodge and of Tube, and a ring that starts at 18
{const f=[load('tl_hodge_opening_010_t5.0s.png','HODGE.PAL')];match(f,'hodge',rule91('hodge',{i:6}),start(null),80);planted('Hodge with increment 6',!verdict(f[0]).good)}
{const f=[load('tl_tube_003_t3.0s.png','TUBE.PAL')];match(f,'tube',rule91('tube',{e:5}),start(203),80);planted('Tube with the hiding cycle printed in the manual',!verdict(f[0]).good)}
{const f=[load('tl_hodge_opening_010_t5.0s.png','HODGE.PAL')],g=createCells(W,H);g.ring=ring30(18);match(f,'hodge',rule91('hodge'),randomise91(g),80);planted('the ring started at 18',!verdict(f[0]).good)}
done(14);
