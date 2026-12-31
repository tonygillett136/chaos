import {createRequire} from 'module';import http from 'http';import fs from 'fs';
const {chromium}=createRequire('/Volumes/SSD1/code/research/galaxy_collisions/')('playwright-core');const S=process.argv[2];
const sv=http.createServer((q,r)=>{r.setHeader('content-type','text/html');r.end(fs.readFileSync(S+'/look.html'))}).listen(8931);
const b=await chromium.launch({channel:'chrome',headless:true,args:['--enable-gpu','--use-angle=metal','--enable-unsafe-webgpu']});
for(const a of process.argv.slice(3)){const [n,qs]=a.split('|');const p=await b.newPage({viewport:{width:1280,height:720},deviceScaleFactor:2});p.on('pageerror',e=>console.log('PE',e.message));
await p.goto('http://localhost:8931/?'+qs);await p.waitForFunction(()=>window.R,null,{timeout:60000}).catch(e=>console.log('timeout'));console.log(n,JSON.stringify(await p.evaluate(()=>window.R)));await p.screenshot({path:`${S}/look_${n}.png`});await p.close();}
await b.close();sv.close();
