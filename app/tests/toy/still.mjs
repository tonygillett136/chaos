// Stills: python3 tools/slot.py -- node app/tests/toy/still.mjs OUT.png '{"seed":5}' [OUT2.png '{...}' ...]   SIZE=1280x720 for a quick look
import{launch,AT}from'./page.mjs';const[w,h]=(process.env.SIZE??'2560x1440').split('x').map(Number),a=process.argv.slice(2),b=await launch();
try{const p=await b.newPage({viewport:{width:w,height:h}});p.on('pageerror',e=>console.log('page:',e.message));p.on('console',m=>m.type()==='error'&&!/404/.test(m.text())&&console.log('console:',m.text()));await p.goto(AT+'tests/toy/film.html');await p.waitForFunction(()=>window.ok,null,{timeout:30000});
 for(let i=0;i<a.length;i+=2){console.log(a[i],JSON.stringify(await p.evaluate(o=>still(o),JSON.parse(a[i+1]??'{}'))));await p.screenshot({path:a[i]})}}finally{await b.close()}
