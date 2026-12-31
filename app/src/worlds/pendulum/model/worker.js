// Runs the questions off the page's own thread. In: {id,ask,args} or {id,stop:true}. Out: {id,point}, {id,answer} or {id,error}.
import*as Q from'./questions.js';
const ASK={findEdge:Q.findEdge,ring:Q.ring,separation:Q.separation,precision:Q.precision,pair:Q.pair,dive:Q.dive},stops=new Set();
self.onmessage=async({data:{id,ask,args,stop}})=>{if(stop){stops.add(id);return}
 try{const answer=await Q.drive(ASK[ask](...args),{slice:30,stopped:()=>stops.has(id),onPoint:point=>self.postMessage({id,point})});self.postMessage({id,answer})}catch(e){self.postMessage({id,error:String(e?.message??e)})}finally{stops.delete(id)}};
self.postMessage({ready:true});
