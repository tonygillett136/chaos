// The page's side of the questions. Each call returns a promise with .cancel(); a cancelled one resolves to {cancelled:true}.
// Uses a worker, started on the first question; without one (node, or a refused worker) the same code runs here in short slices.
import*as Q from'./questions.js';import{createJobs}from'../../../engine/jobs.js';
const{ask,stopAll}=createJobs({worker:new URL('./worker.js',import.meta.url),here:(name,args,job)=>Q.drive(Q[name](...args),{stopped:()=>job.stop,onPoint:job.onPoint})});
const S=({x,y,vx=0,vy=0})=>({x,y,vx,vy});
export const findEdge=(start,rules,o)=>ask('findEdge',[S(start),rules],o);
/** Like findEdge, but goes on outwards over the whole bed: {found,to,size,dir,from,end}. */
export const pair=(start,rules,o)=>ask('pair',[S(start),rules],o);
/** A centre to fall towards: where {near,from,to}. {found,x,y,to,kinds,steps:[{w,cross,shares,plain?}]} or {found:false,why}; onPoint is told {share} done. */
export const dive=(rules,where={},o)=>ask('dive',[rules,where],o);
export const ring=(start,size,n=64,rules,o)=>ask('ring',[S(start),size,n,rules],o);
export const separation=(a,b,rules,o)=>ask('separation',[S(a),S(b),rules],o);
/** o: {seed,sizes,want,most,signal}. */
export const precision=(view,rules,onPoint,{signal,...o}={})=>ask('precision',[view,rules,o],{onPoint,signal});
/** Stop the worker for good, for leaving the page. */
export{stopAll};
