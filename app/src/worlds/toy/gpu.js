// The device and small helpers. Shaders are checked as they are made: one slip in one of them would otherwise be hundreds of unrelated warnings.
export async function openDevice(){const ad=await navigator.gpu?.requestAdapter({powerPreference:'high-performance'});if(!ad)throw new Error('This browser cannot reach the graphics chip.');const timed=ad.features.has('timestamp-query');return ad.requestDevice({requiredFeatures:timed?['timestamp-query']:[]})}
export async function shader(device,label,code){const m=device.createShaderModule({label,code}),e=(await m.getCompilationInfo()).messages.filter(x=>x.type==='error');
 if(e.length)throw new Error(`${label}: `+e.map(x=>`line ${x.lineNum}: ${x.message}\n${code.split('\n')[x.lineNum-1]}`).join('\n'));return m}
/** A layout from plain words, in order: 'uniform', 'read', 'write', 'texture', 'sampler'. */
export function layout(device,stage,kinds){return device.createBindGroupLayout({entries:kinds.map((k,binding)=>({binding,visibility:stage,...(k==='uniform'?{buffer:{type:'uniform'}}:k==='read'?{buffer:{type:'read-only-storage'}}:k==='write'?{buffer:{type:'storage'}}:k==='texture'?{texture:{sampleType:'float'}}:{sampler:{type:'filtering'}})}))})}
export const group=(device,layout,things)=>device.createBindGroup({layout,entries:things.map((r,binding)=>({binding,resource:r instanceof GPUBuffer?{buffer:r}:r}))});
