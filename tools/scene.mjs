// Cuts the official Santorini photo into cup, hand and coconut flakes for the Our Story opening.
// node tools/scene.mjs <photo>
import sharp from 'sharp';
const { data: d, info: { width: W, height: H } } = await sharp(process.argv[2]).removeAlpha().raw().toBuffer({ resolveWithObject: true });
const poly = [[0, 0], [0, 130], [60, 108], [110, 104], [165, 117], [190, 165], [198, 220], [196, 400], [188, 560], [178, 660], [153, 760], [128, 815], [200, 757], [290, 741], [378, 768], [437, 830], [459, 910], [448, 980], [418, 1036], [468, 1085], [488, 1140], [538, 1215], [598, 1312], [600, 1400], [0, 1400]].map(([x, y]) => [x / 4 + 1040, y / 4 + 860]).slice(1);
const inPoly = (x, y) => { let c = false; for (let i = 0, j = poly.length - 1; i < poly.length; j = i++) { const [a, b] = poly[i], [e, f] = poly[j]; if ((b > y) !== (f > y) && x < (e - a) * (y - b) / (f - b) + a) c = !c; } return c; };
async function cut(name, [x0, y0, x1, y1], isBg, width, forced) {
  const w = x1 - x0, h = y1 - y0, n = w * h, bg = new Uint8Array(n), st = [], at = i => ((y0 + (i / w | 0)) * W + x0 + i % w) * 3;
  const test = i => { const x = x0 + i % w, y = y0 + (i / w | 0), f = forced?.(x, y); if (f != null) return f; const p = at(i); return isBg(d[p], d[p + 1], d[p + 2]); };
  const push = i => { if (!bg[i] && test(i)) { bg[i] = 1; st.push(i); } };
  for (let x = 0; x < w; x++) push(x); for (let y = 0; y < h; y++) { push(y * w); push(y * w + w - 1); }
  while (st.length) { const i = st.pop(), x = i % w; if (x) push(i - 1); if (x < w - 1) push(i + 1); if (i >= w) push(i - w); if (i < n - w) push(i + w); }
  // keep the biggest piece
  const lab = new Int32Array(n); let best = 0, size = 0, id = 0;
  for (let s = 0; s < n; s++) if (!bg[s] && !lab[s]) { id++; let a = 0; const q = [s]; lab[s] = id; while (q.length) { const i = q.pop(), x = i % w; a++; for (const k of [x ? i - 1 : -1, x < w - 1 ? i + 1 : -1, i - w, i + w]) if (k >= 0 && k < n && !bg[k] && !lab[k]) { lab[k] = id; q.push(k); } } if (a > size) { size = a; best = id; } }
  // trim 2px of old background, then feather
  let m = Uint8Array.from(lab, v => v === best ? 255 : 0);
  for (let r = 0; r < 2; r++) m = m.map((v, i) => { const x = i % w; return v && Math.min(x ? m[i - 1] : 255, x < w - 1 ? m[i + 1] : 255, i >= w ? m[i - w] : 255, i < n - w ? m[i + w] : 255); });
  const soft = await sharp(Buffer.from(m), { raw: { width: w, height: h, channels: 1 } }).blur(1).extractChannel(0).raw().toBuffer();
  const o = Buffer.alloc(n * 4); for (let i = 0; i < n; i++) { const p = at(i); o[i * 4] = d[p]; o[i * 4 + 1] = d[p + 1]; o[i * 4 + 2] = d[p + 2]; o[i * 4 + 3] = soft[i]; }
  const r = await sharp(o, { raw: { width: w, height: h, channels: 4 } }).resize({ width }).webp({ quality: 88, alphaQuality: 95 }).toFile(`src/img/${name}.webp`); console.log(name, r.width, r.height, r.size >> 10);
}
await Promise.all([
  cut('scene-cup', [640, 870, 1310, H], (r, g, b) => b - r > 28, undefined, (x, y) => y > 1755 && x < 729 + (y - 1755) * .11 ? true : x >= 1042 && x < 1190 && y < 1188 ? !inPoly(x, y) : null),
  cut('scene-hand', [900, 20, W, 700], (r, g, b) => b - r > 10 && b - r < 62 && g - (r + b) / 2 < 9)
]);

// small pieces: coconut flakes (warm on the blue shape) and sailboats (bright or dark on the sea)
async function flakes() {
  const x0 = 590, y0 = 1130, w = 170, h = 300, seen = new Uint8Array(w * h), found = [], warm = i => { const p = ((y0 + (i / w | 0)) * W + x0 + i % w) * 3; return d[p] - d[p + 2] > 25 && d[p] > 120; };
  for (let s = 0; s < w * h; s++) if (!seen[s] && warm(s)) { const q = [s], c = []; seen[s] = 1; while (q.length) { const i = q.pop(), x = i % w; c.push(i); for (const k of [x ? i - 1 : -1, x < w - 1 ? i + 1 : -1, i - w, i + w]) if (k >= 0 && k < w * h && !seen[k] && warm(k)) { seen[k] = 1; q.push(k); } } if (c.length > 40 && c.length < 900) found.push(c); }
  const top = found.sort((a, b) => b.length - a.length).slice(0, 6), tiles = await Promise.all(top.map(async c => { const o = Buffer.alloc(48 * 48 * 4), xs = c.map(i => i % w), ys = c.map(i => i / w | 0), cx = (Math.min(...xs) + Math.max(...xs)) >> 1, cy = (Math.min(...ys) + Math.max(...ys)) >> 1; for (const i of c) { const x = i % w - cx + 24, y = (i / w | 0) - cy + 24; if (x < 0 || y < 0 || x > 47 || y > 47) continue; const p = ((y0 + (i / w | 0)) * W + x0 + i % w) * 3; o[(y * 48 + x) * 4] = Math.max(d[p], d[p + 2] + 30); o[(y * 48 + x) * 4 + 1] = d[p + 1]; o[(y * 48 + x) * 4 + 2] = Math.min(d[p + 2], d[p] - 25); o[(y * 48 + x) * 4 + 3] = 255; } return sharp(o, { raw: { width: 48, height: 48, channels: 4 } }).png().toBuffer(); }));
  await sharp({ create: { width: 48 * tiles.length, height: 48, channels: 4, background: '#0000' } }).composite(tiles.map((input, i) => ({ input, left: i * 48, top: 0 }))).webp({ quality: 90 }).toFile('src/img/scene-flakes.webp'); console.log('flakes', tiles.length, top.map(c => c.length));
}
async function boat(name, [x0, y0, x1, y1], hide) {
  const w = x1 - x0, h = y1 - y0, o = Buffer.alloc(w * h * 4); 
  for (let y = 0; y < h; y++) { const row = [...Array(w).keys()].map(x => { const p = ((y0 + y) * W + x0 + x) * 3; return [d[p], d[p + 1], d[p + 2]]; }), med = [0, 1, 2].map(c => row.map(v => v[c]).sort((a, b) => a - b)[w >> 2]);
    row.forEach((v, x) => { const dist = Math.hypot(...v.map((n, c) => n - med[c])), a = Math.max(0, Math.min(1, (dist - 34) / 50)) * Math.min(1, x / 8, (w - 1 - x) / 8, y / 4, (h - 1 - y) / 4), i = (y * w + x) * 4; if (hide?.(x, y)) return; o[i] = v[0]; o[i + 1] = v[1]; o[i + 2] = v[2]; o[i + 3] = a * 255; }); }
  await sharp(o, { raw: { width: w, height: h, channels: 4 } }).webp({ quality: 90 }).toFile('src/img/' + name + '.webp'); console.log(name, w, h);
}
await Promise.all([flakes(), boat('scene-boat1', [250, 1075, 340, 1302], (x, y) => y < 170 && (x < 40 || x > 54)), boat('scene-boat2', [312, 1020, 368, 1180], (x, y) => y < 105 && (x < 14 || x > 25))]);
