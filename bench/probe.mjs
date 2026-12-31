// What does each installed engine actually expose? Usage: node probe.mjs
import { createRequire } from 'node:module'; import { serve } from './serve.mjs';
const pw = createRequire('/Volumes/SSD1/code/research/galaxy_collisions/package.json')('playwright-core');
const s = await serve();
for (const [name, launch] of [
  ['chrome-stable', () => pw.chromium.launch({ channel:'chrome', headless:true })],
  ['pw-firefox', () => pw.firefox.launch({ headless:true, executablePath: process.env.FIREFOX_BIN })],
  ['pw-webkit', () => pw.webkit.launch({ headless:true, executablePath: process.env.WEBKIT_BIN })]]) {
  let b; try { b = await launch(); const p = await b.newPage(); await p.goto(`http://127.0.0.1:${s.port}/blank.html`);
    const r = await p.evaluate(async () => {
      const o = { ua:navigator.userAgent, gpu:!!navigator.gpu, hdrMedia:matchMedia('(dynamic-range: high)').matches, p3:matchMedia('(color-gamut: p3)').matches, coi:self.crossOriginIsolated };
      if (!navigator.gpu) return o; const a = await navigator.gpu.requestAdapter(); if (!a) return { ...o, adapter:null };
      const i = a.info || {}; o.info = { vendor:i.vendor, architecture:i.architecture, device:i.device, sgMin:i.subgroupMinSize, sgMax:i.subgroupMaxSize, fallback:i.isFallbackAdapter };
      o.features = [...a.features]; o.wgsl = [...(navigator.gpu.wgslLanguageFeatures || [])];
      const L = a.limits; o.limits = {}; for (const k of ['maxStorageBufferBindingSize','maxBufferSize','maxTextureDimension2D','maxTextureDimension3D','maxComputeInvocationsPerWorkgroup','maxStorageBuffersPerShaderStage','maxComputeWorkgroupStorageSize']) o.limits[k] = L[k];
      return o; });
    console.log(name, b.version(), JSON.stringify(r)); } catch (e) { console.log(name, 'FAILED', String(e).slice(0,200)); }
  await b?.close(); }
s.close();
