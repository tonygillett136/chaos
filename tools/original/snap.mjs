import { createRequire } from 'module'; const { chromium } = createRequire('/Volumes/SSD1/code/research/galaxy_collisions/package.json')('playwright-core');
const b=await chromium.launch({channel:'chrome',headless:true});const p=await b.newPage({viewport:{width:2000,height:1000}});
await p.goto('file://'+process.argv[2]);await p.waitForLoadState('load');console.log(await p.evaluate(()=>[...document.images].filter(i=>!i.naturalWidth).map(i=>i.src)));
await p.screenshot({path:process.argv[3],fullPage:true});await b.close();
