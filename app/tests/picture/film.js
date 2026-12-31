// Runs in the page: steps the picture by a clock of its own, sixty frames to the second however long each takes, and measures every frame.
// Whole picture in 160 by 90 averages; and in patches of plain pigment, at full size, how strong the grain is and how coarse.
export async function film(R, { path, seconds, grabs = [], spoil = null, patches = [[.5, .82], [.3, .74], [.7, .74], [.5, .5], [.5, .25]], size = 160 }) {
  const pic = R.pic, c = document.getElementById('c'), real = performance.now.bind(performance), out = [], stills = {}; let t = real(); performance.now = () => t; R.pause = true; await new Promise(r => setTimeout(r, 60));
  const s = new OffscreenCanvas(160, 90).getContext('2d', { willReadFrequently: true }), g = new OffscreenCanvas(size, size).getContext('2d', { willReadFrequently: true }), t0 = t; s.imageSmoothingQuality = 'high'; let held = null;
  const grey = d => { const a = new Float32Array(d.length / 4); for (let i = 0; i < a.length; i++) a[i] = .2126 * d[4 * i] + .7152 * d[4 * i + 1] + .0722 * d[4 * i + 2]; return a; };
  for (let k = 0; k < seconds * 60; k++) {
    t = t0 + k * 1000 / 60; const v = path(k / 60); if (v) R.setView(v); R.advance(1 / 60); const fault = spoil?.(k) ?? null; pic.frame({ ...R.what(1 / 60), dt: 0 });
    const full = new OffscreenCanvas(c.width, c.height).getContext('2d'); if (fault?.filter) full.filter = fault.filter; if (fault?.hold && held) full.drawImage(held, 0, 0); else full.drawImage(c, 0, 0); held = full.canvas;
    s.drawImage(held, 0, 0, 160, 90); const row = { small: [...s.getImageData(0, 0, 160, 90).data].filter((_, i) => i % 4 < 3), patches: [] };
    for (const [x, y] of patches) { const X = Math.round(x * c.width - size / 2), Y = Math.round(y * c.height - size / 2); g.drawImage(held, X, Y, size, size, 0, 0, size, size); const L = grey(g.getImageData(0, 0, size, size).data), n = size; let e = 0, a = 0, m = 0, q = 0; // against the average of 9 by 9 about it
      const I = new Float64Array((n + 1) * (n + 1)); for (let j = 0; j < n; j++) for (let i = 0, r = 0; i < n; i++) { r += L[j * n + i]; I[(j + 1) * (n + 1) + i + 1] = I[j * (n + 1) + i + 1] + r; } const H = new Float32Array(n * n), mean = (i, j) => (I[(j + 5) * (n + 1) + i + 5] - I[(j - 4) * (n + 1) + i + 5] - I[(j + 5) * (n + 1) + i - 4] + I[(j - 4) * (n + 1) + i - 4]) / 81;
      for (let j = 4; j < n - 4; j++) for (let i = 4; i < n - 4; i++) { const h = H[j * n + i] = L[j * n + i] - mean(i, j); e += h * h; m += L[j * n + i]; q++; } for (let j = 4; j < n - 4; j++) for (let i = 5; i < n - 4; i++) a += H[j * n + i] * H[j * n + i - 1];
      row.patches.push([Math.sqrt(e / q) / (m / q), a / e, m / q]); }
    row.small = row.small.map(v => v); out.push(row); if (grabs.includes(k)) stills[k] = await held.convertToBlob({ type: 'image/png' }).then(async b => { const u = new Uint8Array(await b.arrayBuffer()); let o = ''; for (let j = 0; j < u.length; j += 32768) o += String.fromCharCode(...u.subarray(j, j + 32768)); return btoa(o); });
    if (k % 2) await pic.debug().device.queue.onSubmittedWorkDone(); else await new Promise(r => setTimeout(r, 0));
  }
  performance.now = real; R.pause = false;
  // frame against frame: how much changes; and how much a frame differs from the middle of its two neighbours, where steady movement cancels
  const S = out.map(o => o.small), step = [], blink = [], n = S[0].length; for (let k = 1; k < S.length; k++) { let d = 0, b = 0; for (let i = 0; i < n; i++) { d += Math.abs(S[k][i] - S[k - 1][i]); if (k + 1 < S.length) b += Math.abs(S[k][i] - (S[k - 1][i] + S[k + 1][i]) / 2); } step.push(d / n); if (k + 1 < S.length) blink.push(b / n); }
  return { step, blink, grain: out.map(o => o.patches), light: S.map(a => a.reduce((x, y) => x + y, 0) / n), stills };
}
