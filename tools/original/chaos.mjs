// Headless driver for CHAOS: The Software (1991) in js-dos (DOSBox compiled to WASM).
// Usage: node chaos.mjs scenario.txt      (paths come from env, see README section of 03_running_original.md)
import {createRequire} from 'module'; import fs from 'fs'; import path from 'path'; import zlib from 'zlib';
const W=process.env.CHAOS_WORK;               // scratch dir holding CHAOS/ (a COPY) and npm/node_modules/emulators
if(!W) throw 'set CHAOS_WORK';
const require=createRequire('/Volumes/SSD1/code/research/galaxy_collisions/');
const {chromium}=require('playwright-core');
const HERE=path.dirname(new URL(import.meta.url).pathname);
const CAP=process.env.CHAOS_CAP||path.join(HERE,'../../reference/captures');
const DOS=path.join(W,'CHAOS'), EMU=path.join(W,'npm/node_modules/emulators/dist');
const K={esc:256,enter:257,tab:258,bs:259,ins:260,del:261,right:262,left:263,down:264,up:265,pgup:266,pgdn:267,home:268,end:269,
 space:32,quote:39,comma:44,minus:45,period:46,slash:47,semicolon:59,equals:61,shift:340,ctrl:341,alt:342,
 kpminus:333,kpplus:334,kpenter:335,kp0:320,kp1:321,kp2:322,kp3:323,kp4:324,kp5:325,kp6:326,kp7:327,kp8:328,kp9:329};
for(let i=1;i<=12;i++)K['f'+i]=289+i; for(let i=0;i<10;i++)K[i]=48+i; for(let i=0;i<26;i++)K[String.fromCharCode(97+i)]=65+i;
const CH={'.':'period','-':'minus',',':'comma',' ':'space','/':'slash','+':'shift+equals',':':'shift+semicolon','=':'equals'};
const crcT=[...Array(256)].map((_,n)=>{for(let k=0;k<8;k++)n=n&1?0xedb88320^(n>>>1):n>>>1;return n>>>0});
const crc=b=>{let c=~0;for(const x of b)c=crcT[(c^x)&255]^(c>>>8);return(~c)>>>0};
const chunk=(t,d)=>{const l=Buffer.alloc(4);l.writeUInt32BE(d.length);const b=Buffer.concat([Buffer.from(t),d]);const c=Buffer.alloc(4);c.writeUInt32BE(crc(b));return Buffer.concat([l,b,c])};
function png(w,h,rgb){const ih=Buffer.alloc(13);ih.writeUInt32BE(w,0);ih.writeUInt32BE(h,4);ih.set([8,2,0,0,0],8);
 const raw=Buffer.alloc((w*3+1)*h);for(let y=0;y<h;y++)rgb.copy(raw,y*(w*3+1)+1,y*w*3,(y+1)*w*3);
 return Buffer.concat([Buffer.from([137,80,78,71,13,10,26,10]),chunk('IHDR',ih),chunk('IDAT',zlib.deflateSync(raw,{level:9})),chunk('IEND',Buffer.alloc(0))])}
const sleep=ms=>new Promise(r=>setTimeout(r,ms));
const steps=fs.readFileSync(process.argv[2],'utf8').split('\n').map(s=>s.replace(/(^|\s)#.*$/,'').trim()).filter(Boolean);
let useX=!!process.env.CHAOS_X, cycles='20000', machine='svga_s3', auto='CHAOS.BAT';
for(const s of steps){const [c,...a]=s.split(/\s+/); if(c==='cycles')cycles=a.join(' '); if(c==='machine')machine=a[0]; if(c==='run')auto=a.join(' '); if(c==='backend')useX=a[0]==='x';}
const conf=`[sdl]\nautolock=${process.env.CHAOS_AUTOLOCK||'false'}\n[dosbox]\nmachine=${machine}\nmemsize=16\n[cpu]\ncore=auto\ncputype=auto\ncycles=${/^\d/.test(cycles)?'fixed '+cycles:cycles}\n[mixer]\nnosound=true\n[speaker]\npcspeaker=false\n[ipx]\nipx=false\n[autoexec]\n@echo off\nmount c .\nc:\n${auto.split(' && ').join('\n')}\n`;
const browser=await chromium.launch({headless:true,args:['--mute-audio','--host-resolver-rules=MAP * ~NOTFOUND','--disable-background-networking'],
 executablePath:process.env.CHAOS_CHROME});
const kill=setTimeout(()=>{console.log('HARD TIMEOUT');browser.close().finally(()=>process.exit(2))},+(process.env.CHAOS_MAX||560)*1000);
const log=[];
try{
 const page=await browser.newPage(); page.on('pageerror',e=>console.log('pageerror',e.message));
 await page.route('**/*',r=>{const u=new URL(r.request().url()); if(u.host!=='chaos.local')return r.abort();
  let f; if(u.pathname==='/')f=path.join(HERE,'page.html'); else if(u.pathname.startsWith('/emulators/'))f=path.join(EMU,path.basename(u.pathname)); else if(u.pathname.startsWith('/c/'))f=path.join(DOS,path.basename(u.pathname));
  if(!f||!fs.existsSync(f))return r.fulfill({status:404}); const e=path.extname(f);
  r.fulfill({body:fs.readFileSync(f),contentType:{'.html':'text/html','.js':'text/javascript','.wasm':'application/wasm'}[e]||'application/octet-stream'})});
 await page.goto('http://chaos.local/');
 await page.evaluate(([f,c,x])=>boot(f,c,x),[fs.readdirSync(DOS).filter(f=>!f.startsWith('.')),conf,useX]);
 const t0=Date.now(); const T=()=>((Date.now()-t0)/1000).toFixed(2);
 const kev=(c,d)=>page.evaluate(([c,d])=>ci.sendKeyEvent(c,d),[c,d]);
 async function key(combo,hold=60){const p=combo==='+'?['shift','equals']:combo==='-'?['minus']:combo.split('+').map(x=>x.toLowerCase());
  const codes=p.map(x=>{if(!(x in K))throw 'bad key '+x;return K[x]}); for(const c of codes){await kev(c,true);await sleep(25)} await sleep(hold); for(const c of codes.reverse()){await kev(c,false);await sleep(25)}}
 async function shot(name){const g=await page.evaluate(()=>grab()); if(!g||g.err){console.log('grab failed',JSON.stringify(g));return}
  const f=path.join(CAP,name+'.png'); fs.mkdirSync(path.dirname(f),{recursive:true}); const rgb=Buffer.from(g.d,'base64'); fs.writeFileSync(f,png(g.w,g.h,rgb));
  const cols=new Set();for(let i=0;i<rgb.length;i+=3)cols.add(rgb[i]<<16|rgb[i+1]<<8|rgb[i+2]); log.push(`${T()}s ${name} ${g.w}x${g.h} colours=${cols.size}`);}
 for(const s of steps){const [c,...a]=s.split(/\s+/);
  if(['cycles','machine','run','backend'].includes(c))continue;
  if(c==='wait')await sleep(+a[0]*1000);
  else if(c==='key'){for(const k of a){const [n,m]=k.split('*');for(let i=0;i<(+m||1);i++){await key(n);await sleep(120)}} log.push(T()+'s key '+a.join(' '))}
  else if(c==='type'){for(const ch of a.join(' ')){await key(CH[ch]||(/[A-Z]/.test(ch)?'shift+'+ch.toLowerCase():ch),30);await sleep(60)} log.push(T()+'s type '+a.join(' '))}
  else if(c==='move'){await page.evaluate(([x,y])=>ci.sendMouseMotion(x,y),[a[0]/640,a[1]/(a[2]||480)]);await sleep(150)}
  else if(c==='click'||c==='rclick'){await page.evaluate(([x,y])=>ci.sendMouseMotion(x,y),[a[0]/640,a[1]/(a[2]||480)]);await sleep(200);
    const b=c==='click'?0:1; await page.evaluate(b=>ci.sendMouseButton(b,true),b);await sleep(120);await page.evaluate(b=>ci.sendMouseButton(b,false),b);await sleep(150);log.push(`${T()}s ${s}`)}
  else if(c==='load'){await key('alt+l');await sleep(900);for(const ch of a[0]){await key(ch.toLowerCase(),30);await sleep(60)} await key('enter');await sleep(500);await key('enter');await sleep(300);log.push(`${T()}s load ${a[0]}`)}
  else if(c==='mclick'||c==='mrclick'||c==='mto'){ // real mouse, needs the DOSBox-X backend: home the pointer, then move (2 px per mickey)
    for(let i=0;i<12;i++){await page.evaluate(()=>ci.sendMouseRelativeMotion(-40,-40));await sleep(50)}
    for(let i=0;i<10;i++){await page.evaluate(([x,y])=>ci.sendMouseRelativeMotion(x,y),[a[0]/20,a[1]/20]);await sleep(50)} await sleep(200);
    if(c!=='mto'){const b=c==='mclick'?0:1;await page.evaluate(b=>ci.sendMouseButton(b,true),b);await sleep(120);await page.evaluate(b=>ci.sendMouseButton(b,false),b);await sleep(150)} log.push(`${T()}s ${s}`)}
  else if(c==='rel'){await page.evaluate(([x,y])=>ci.sendMouseRelativeMotion(x,y),[+a[0],+a[1]]);await sleep(200)}
  else if(c==='shot')await shot(a[0]);
  else if(c==='seq'){ // seq name count intervalSeconds [log] : 'log' doubles the interval each frame
    let iv=+a[2]; const st=Date.now(); let due=0; for(let i=0;i<+a[1];i++){const d=due*1000-(Date.now()-st); if(d>0)await sleep(d); await shot(`${a[0]}_${String(i).padStart(3,'0')}_t${((Date.now()-st)/1000).toFixed(1)}s`); if(a[3]==='log'){due=iv;iv*=2}else due+=iv}}
  else if(c==='get'){const d=await page.evaluate(async f=>b64(await ci.fsReadFile(f)),a[0]);fs.writeFileSync(a[1],Buffer.from(d,'base64'))}
  else if(c==='stat')log.push(T()+'s frames='+await page.evaluate(()=>frames)+' size='+await page.evaluate(()=>lastW+'x'+lastH));
  else console.log('unknown step',s)}
}catch(e){console.log('ERR',e)}finally{clearTimeout(kill);await browser.close().catch(()=>{});console.log(log.join('\n'))}
process.exit(0);
