// Render the animated shots of "Ang Panganay" to JPEG frames (1080x1920, 30 fps) using the timeline from the narration.
// Usage: node video_render.js <timeline.json> <audioDir> <outDir> [shotIds...] [--scale=2] [--max=N]
const { chromium } = require('playwright');
const http = require('http'), fs = require('fs'), path = require('path');
const ROOT = __dirname, PORT = 8766, FPS = 30;
const args = process.argv.slice(2); const flags = Object.fromEntries(args.filter(a => a.startsWith('--')).map(a => a.slice(2).split('=')));
const [timelineF, audioDir, outDir, ...only] = args.filter(a => !a.startsWith('--'));
const TYPES = { '.html': 'text/html', '.js': 'text/javascript', '.png': 'image/png' };
const server = http.createServer((req, res) => {
  const f = path.join(ROOT, decodeURIComponent(req.url.split('?')[0]));
  if (!f.startsWith(ROOT) || !fs.existsSync(f) || fs.statSync(f).isDirectory()) { res.writeHead(404); return res.end(); }
  res.writeHead(200, { 'Content-Type': TYPES[path.extname(f)] || 'application/octet-stream' }); fs.createReadStream(f).pipe(res);
}).listen(PORT);
function envelope(wavPath) { // per-frame loudness 0..1 from a 16-bit mono wav
  const b = fs.readFileSync(wavPath); const sr = b.readUInt32LE(24); let off = 12; while (b.toString('ascii', off, off + 4) !== 'data') off += 8 + b.readUInt32LE(off + 4); off += 8;
  const n = (b.length - off) / 2, per = sr / FPS, env = [];
  for (let f = 0; f * per < n; f++) { let s = 0; const a = Math.floor(f * per), e = Math.min(n, Math.floor((f + 1) * per)); for (let i = a; i < e; i++) { const v = b.readInt16LE(off + i * 2) / 32768; s += v * v; } env.push(Math.sqrt(s / Math.max(1, e - a))); }
  const mx = Math.max(...env) || 1; return env.map(v => +(v / mx).toFixed(3));
}
(async () => {
  const tl = JSON.parse(fs.readFileSync(timelineF, 'utf8'));
  const b = await chromium.launch({ args: ['--use-gl=angle', '--use-angle=swiftshader', '--enable-unsafe-swiftshader'] });
  const p = await b.newPage({ viewport: { width: 540, height: 960 }, deviceScaleFactor: +(flags.scale || 2) });
  p.on('pageerror', e => console.log('  pageerror:', e.message)); p.on('console', m => { if (m.type() === 'error') console.log('  console:', m.text()); });
  for (const s of tl.shots) {
    if (only.length && !only.includes(s.id)) continue;
    const dir = path.join(outDir, s.id); fs.mkdirSync(dir, { recursive: true });
    const N = Math.min(Math.round(s.dur * FPS), +(flags.max || 1e9)); const env = envelope(path.join(audioDir, s.id + '.wav'));
    const t0 = Date.now();
    await p.goto(`http://localhost:${PORT}/index.html?shot=${s.id}&anim`); await p.waitForFunction(() => window.DONE, null, { timeout: 300000 });
    if (await p.evaluate(() => window.DONE === 'err')) { console.log(s.id, 'ERROR', await p.title()); continue; }
    for (let i = 0; i < N; i++) {
      const f = path.join(dir, String(i).padStart(5, '0') + '.jpg'); if (fs.existsSync(f) && !flags.force) continue;
      await p.evaluate(([t, d, e]) => window.frame(t, d, e), [i / FPS, s.dur, env]);
      await p.screenshot({ path: f, type: 'jpeg', quality: 90 });
    }
    console.log(s.id, N, 'frames', ((Date.now() - t0) / 1000).toFixed(0) + 's');
  }
  await b.close(); server.close();
})();
