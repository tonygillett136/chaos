// node snap.mjs outdir "name|query" ...   (parallel pages would share the GPU, so one at a time)
import {createRequire} from 'module';import http from 'http';import fs from 'fs';import path from 'path';
const {chromium}=createRequire('/Volumes/SSD1/code/research/galaxy_collisions/package.json')('playwright-core');const D=import.meta.dirname,out=process.argv[2];fs.mkdirSync(out,{recursive:true});
const sv=http.createServer((q,r)=>{const f=path.join(D,q.url.split('?')[0]=='/'?'index.html':path.basename(q.url.split('?')[0]));if(!fs.existsSync(f)){r.statusCode=404;return r.end()}r.setHeader('content-type',f.endsWith('js')?'text/javascript':'text/html');r.end(fs.readFileSync(f))}).listen(0);await new Promise(r=>sv.once('listening',r));
const b=await chromium.launch({channel:'chrome',headless:true,args:['--enable-gpu','--use-angle=metal','--enable-unsafe-webgpu']});
for(const a of process.argv.slice(3)){const[n,q]=a.split('|');const p=await b.newPage({viewport:{width:1280,height:720},deviceScaleFactor:2});p.on('pageerror',e=>console.log('PE',e.message.slice(0,900)));p.on('console',m=>m.type()=='error'&&console.log('CE',m.text().slice(0,900)));
await p.goto(`http://localhost:${sv.address().port}/?${q}`);const ok=await p.waitForFunction(()=>window.R?.ready||window.R?.errs.length,null,{timeout:45000}).then(()=>1,()=>0);await p.waitForTimeout(1200);console.log(n,ok,JSON.stringify(await p.evaluate(()=>({ms:R.ms,errs:R.errs.slice(0,3),twin:R.twin,st:R.state?.(),size:R.size?.()}))));await p.screenshot({path:`${out}/${n}.png`});await p.close()}
await b.close();sv.close();
