// water.js is water32.js with the rounding taken away, so the two can only differ in precision. Run after any change to water32.js.
import{readFileSync,writeFileSync}from'node:fs';
export const to64=s=>'// MADE FROM water32.js by tools/make64.mjs: change that file, not this one.\n'+s.replace("const f=Math.fround;\n",'').replace(/\/\*\* The 32-bit twin.*?\*\/\n/s,'').replace(/\bf\(/g,'(').replace('A=Float32Array','A=Float64Array');
const d=new URL('../model/',import.meta.url);if(process.argv[1]?.endsWith('make64.mjs'))writeFileSync(new URL('water.js',d),to64(readFileSync(new URL('water32.js',d),'utf8')));
