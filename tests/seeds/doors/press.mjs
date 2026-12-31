// On the real page: colour of the pixel pressed, against where the bob that press lets go ends. rel=0 (flat bed) is the control.
import {createRequire} from 'module';import {run} from '../../../prototypes/look2/model.mjs';
const {chromium}=createRequire('/Volumes/SSD1/code/research/galaxy_collisions/package.json')('playwright-core');
const b=await chromium.launch({channel:'chrome',headless:true,args:['--enable-gpu','--use-angle=metal','--enable-unsafe-webgpu']});
for(const rel of ['1.9','0']){const p=await b.newPage({viewport:{width:1280,height:720},deviceScaleFactor:2});await p.goto('http://127.0.0.1:8798/look2/?shot=42&fill=.8&rel='+rel);await p.waitForFunction(()=>window.R?.ready,null,{timeout:60000});await p.waitForTimeout(500);
 const log=await p.evaluate(()=>R.log),img=(await p.screenshot()).toString('base64');
 const r=await p.evaluate(async img=>{const i=new Image();i.src='data:image/png;base64,'+img;await i.decode();const c=document.createElement('canvas');c.width=i.width;c.height=i.height;const x=c.getContext('2d');x.drawImage(i,0,0);const o=[];let s=5;const Z=()=>(s=(s*48271)%2147483647)/2147483647;const cv=document.getElementById('c');
  for(let k=0;k<6000&&o.length<900;k++){const X=Math.floor(150+Z()*980),Y=Math.floor(60+Z()*560),[r,g,b]=x.getImageData(2*X,2*Y,1,1).data;if(r+g+b<90)continue;const col=b>r*1.15?2:r>g*1.75&&r>b*1.9?1:-1;if(col<0)continue;
   const was=JSON.stringify(R.state().b);cv.dispatchEvent(new PointerEvent('pointerdown',{clientX:X,clientY:Y}));const q=R.state().b.filter(a=>a&&!a[4]&&a[2]==0&&a[3]==0&&!was.includes(JSON.stringify(a)));if(q.length!=1)continue;o.push([col,q[0][0],q[0][1]])}return o},img);
 const ok=r.filter(a=>run(a[1],a[2]).m==a[0]).length;console.log('rel',rel,'presses on clearly red or blue grains',r.length,'bob ended on that colour',(100*ok/r.length).toFixed(1)+'%','| opening log [time,bob,hill]',JSON.stringify(log));await p.close()}
await b.close();
