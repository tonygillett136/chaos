// fill.js: fills a flat polygon into a picture with depth.
// Copyright (C) 2026 the authors of this project. Licence: GNU General Public License, version 3 (GPL-3.0).
// Written from the description in TASK.md, the pixels in cases.json and geometry; not from the source of any program.
//
// The rules. "Off" is the number of differing pixels in the scene `large` when only that rule is changed (all rules: 0).
//
// 1 Edges. In each row an edge is at x = xu + trunc(dx * k / dy), k rows below its UPPER end, because edges are followed
//   downwards and the fraction is cut off. Both side pixels, the top row and the bottom row belong to the polygon.
//   Off: 5290 from the lower end, 2713 with rounding, 2969 without the right side.
//   Seen in large at (175,7) (176,7) (177,9), right side at (202,0) (204,1); land-1 (108,12), right side (116,4).
// 2 Depth is that of the plane at the whole pixel, not at the exact place of the edge, because the pixel is what is compared.
//   Off: 2250. Seen in large at (176,11) (179,15); land-1 (114,10).
// 3 At equal depth the later polygon wins: the test is "not behind".
//   Off: 2737. Seen in large at (202,0) (202,1) (202,2); land-1 (112,0).
// 4 Only the first pixel of a row gets its depth from the plane, in one division; the next ones add the slope A / C again and
//   again in double precision, because that saves work. The tiny errors of that sum decide many ties, so the order of the
//   sums matters: the start is rounded as z and only then turned into a distance.
//   Off: 346 exact at each pixel, 328 with slope * steps, 559 in single precision, 144 with the start rounded only once,
//   107 with the start from two rounded slopes. Seen in large at (162,9) (164,10), start (230,27); land-1 (6,38).
// 5 Depth is compared as a whole number, the distance 65535 - z rounded down, because the comparison is made on distances.
//   Off: 350 rounded up, 375 to the nearest. Seen in large at (162,9) (149,12); land-1 (6,38).
// 6 A polygon seen edge-on (area 0) is drawn as its sides, one pixel thick, so that it leaves a mark. A side that is at least
//   as wide as high has in each row the run of pixels nearest to it, counted from its left end; a steeper one has one pixel
//   in each row, as in rule 1. Off: 470 if left out, 286 with one pixel per row. Seen in large at (168,6) (169,6) (170,6).
// 7 On such a side the depth changes the WRONG WAY: from the upper end (left end if level) the distance changes by as much as
//   z should, because (a guess) the slope of z is added to a distance without a change of sign. It stops at z = 65535.
//   Off: 229 with the right sign, 5 without the stop. Seen in large at (186,27) (186,28) (187,29), the stop at (209,22) (208,23).
//
// Open: 9 pixels in the scene `start`: (88,52) (34,58) (50,62) (132,72) (116,84) (54,94) (124,98) (138,98) (112,104).
// At (50,62) no polygon that covers the pixel shows the wanted code, so no rule about depth can mend it.

const FAR = 65535;

export function fill(points, colour, depth, width, height, put) {
  const n = points.length;
  // Everything below works on the distance 65535 - z, small = near (rule 5); `depth` keeps z itself.
  const dot = (x, y, distance) => {
    if (x < 0 || y < 0 || x >= width || y >= height) return;
    const z = FAR - Math.max(0, Math.floor(distance)), at = y * width + x;
    if (z >= depth[at]) { depth[at] = z; put(x, y, colour); }                      // rule 3
  };
  let area = 0;
  for (let i = 0; i < n; i++) { const a = points[i], b = points[(i + 1) % n]; area += a[0] * b[1] - a[1] * b[0]; }
  if (area === 0) { for (let i = 0; i < n; i++) line(points[i], points[(i + 1) % n], dot); return; }   // rule 6

  // The plane A x + B y + C z = E, from three corners; all whole numbers, so exact.
  let [A, B, C] = normal(points[0], points[1], points[2]);
  if (C === 0) [A, B, C] = normal(points[0], points[2], points[3]);                // three corners of a quad in one line
  const p = points[0], E = A * p[0] + B * p[1] + C * p[2], step = A / C;

  let bottom = Infinity, top = -Infinity;
  for (const q of points) { bottom = Math.min(bottom, q[1]); top = Math.max(top, q[1]); }
  bottom = Math.max(bottom, 0); top = Math.min(top, height - 1);
  for (let y = top; y >= bottom; y--) {
    let left = Infinity, right = -Infinity;
    for (let i = 0; i < n; i++) {                                                  // rule 1
      let u = points[i], v = points[(i + 1) % n];
      if (u[1] < v[1]) [u, v] = [v, u];
      if (y > u[1] || y < v[1]) continue;
      const rows = u[1] - v[1], x = rows ? u[0] + Math.trunc((v[0] - u[0]) * (u[1] - y) / rows) : u[0];
      left = Math.min(left, x, rows ? x : v[0]); right = Math.max(right, x, rows ? x : v[0]);
    }
    let distance = FAR - (E - A * left - B * y) / C;                               // rules 2 and 4
    for (let x = left; x <= right; x++, distance += step) dot(x, y, distance);
  }
}

// Cross product of two sides.
function normal(p, q, r) {
  const ux = q[0] - p[0], uy = q[1] - p[1], uz = q[2] - p[2], vx = r[0] - p[0], vy = r[1] - p[1], vz = r[2] - p[2];
  return [uy * vz - uz * vy, uz * vx - ux * vz, ux * vy - uy * vx];
}

// Rules 6 and 7: one side of a polygon seen edge-on.
function line(a, b, dot) {
  const wide = Math.abs(b[0] - a[0]) >= Math.abs(b[1] - a[1]);
  const [u, v] = a[1] > b[1] || (a[1] === b[1] && a[0] < b[0]) ? [a, b] : [b, a];  // u = upper end (left end if level)
  const [p, q] = wide && u[0] > v[0] ? [v, u] : [u, v];                            // p = where the counting of pixels starts
  const dx = q[0] - p[0], rows = Math.abs(q[1] - p[1]), up = Math.sign(q[1] - p[1]);
  const long = wide ? v[0] - u[0] : v[1] - u[1];
  for (let k = 0; k <= rows; k++) {
    const y = p[1] + up * k;
    let first, last;
    if (wide) {
      first = k ? p[0] + Math.trunc((2 * k - 1) * dx / (2 * rows)) : p[0];
      last = k < rows ? p[0] + Math.trunc((2 * k + 1) * dx / (2 * rows)) : q[0];
    } else first = last = p[0] + Math.trunc(dx * k / rows);
    for (let x = first; x <= last; x++) {
      const part = long ? (wide ? x - u[0] : y - u[1]) / long : 0;
      dot(x, y, FAR - u[2] + (v[2] - u[2]) * part);                                // rule 7: the sign is the wrong way round
    }
  }
}
