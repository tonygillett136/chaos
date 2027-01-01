// Was the 1991 Mandelbrot really still being drawn in the four seconds I counted? Same pace, same button, colours standing still: when does the picture change for the last time, and how much of it had changed by 1, 2, 3, 4 s?
const ROOT='/Volumes/SSD1/code/research/chaos/',{launch}=await import(ROOT+'app/tests/ui/lib.mjs');const b=await launch();
try{const p=await b.newPage({viewport:{width:1280,height:720}});await p.goto('http://127.0.0.1:8798/app/index.html#mandelbrot.');await p.waitForFunction(()=>window.HOST?.world,null,{timeout:30000});await p.waitForTimeout(1500);
for(const pace of['A fast PC','fast as possible'])console.log(pace,JSON.stringify(await p.evaluate(async pace=>{
 if(!document.querySelector('.x91 canvas'))HOST.old.open();await new Promise(r=>setTimeout(r,600));const E=document.querySelector('.x91'),c=E.querySelector('canvas'),x=c.getContext('2d');E.querySelectorAll('details').forEach(d=>d.open=true);
 for(const s of E.querySelectorAll('select')){const j=[...s.options].findIndex(o=>o.text.toLowerCase().includes(pace.toLowerCase()));if(j>=0){s.selectedIndex=j;s.dispatchEvent(new Event('change',{bubbles:true}));break}}
 const b=[...E.querySelectorAll('button')].find(b=>b.textContent.trim()==='Whole view');if(!b)throw Error('no Whole view');
 let was=null,last=0,n=0;const rows=new Set,at={};b.click();const t0=performance.now();
 while(performance.now()-t0<20000){await new Promise(requestAnimationFrame);const t=(performance.now()-t0)/1000,d=new Uint32Array(x.getImageData(0,0,c.width,c.height).data.buffer);if(was){let ch=false;for(let i=0;i<d.length;i++)if(d[i]!==was[i]){ch=true;rows.add((i/c.width)|0)}if(ch){last=t;n++}}was=d;for(const s of[1,2,3,4,8,16])if(t>=s&&at[s]===undefined)at[s]=rows.size}
 return{'last change, s (watched 20)':+last.toFixed(2),'pictures that changed':n,'lines of the picture changed by 1,2,3,4,8,16 s':at,'lines in all':c.height}},pace)))}finally{await b.close()}
