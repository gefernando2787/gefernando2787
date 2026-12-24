// Render animated shots to MP4 segments: node video.js <timeline.json> <outdir> [ids...]
// Each shot gets round(dur*30) frames, piped straight into ffmpeg (H.264, 60 fps by default; AR=916 or AR=169).
const { chromium } = require('playwright');
const http = require('http'), fs = require('fs'), path = require('path'), { spawn } = require('child_process');
const ROOT = __dirname, AR = process.env.AR || '916', PORT = AR === '169' ? 8874 : 8873, FPS = +(process.env.FPS || 60), WORKERS = +(process.env.WORKERS || 4);
const TYPES = { '.html': 'text/html', '.js': 'text/javascript', '.png': 'image/png' };
const server = http.createServer((req, res) => {
  const f = path.join(ROOT, decodeURIComponent(req.url.split('?')[0]));
  if (!f.startsWith(ROOT) || !fs.existsSync(f) || fs.statSync(f).isDirectory()) { res.writeHead(404); return res.end(); }
  res.writeHead(200, { 'Content-Type': TYPES[path.extname(f)] || 'application/octet-stream' }); fs.createReadStream(f).pipe(res);
}).listen(PORT);
(async () => {
  const [tlf, outdir, ...only] = process.argv.slice(2);
  const tl = JSON.parse(fs.readFileSync(tlf)); fs.mkdirSync(outdir, { recursive: true });
  const queue = tl.shots.filter(s => !only.length || only.includes(s.id));
  const b = await chromium.launch();
  const work = async () => {
    const p = await b.newPage({ viewport: { width: 540, height: 960 } });
    p.on('pageerror', e => console.log('  pageerror:', e.message));
    await p.goto(`http://localhost:${PORT}/index.html?video=1&ar=${AR}`); await p.waitForFunction(() => window.DONE === true, null, { timeout: 60000 });
    while (queue.length) {
      const s = queue.shift(); const n = Math.round(s.dur * FPS); const t0 = Date.now();
      const ff = spawn('ffmpeg', ['-loglevel', 'error', '-y', '-f', 'image2pipe', '-framerate', String(FPS), '-c:v', 'mjpeg', '-i', '-',
        '-c:v', 'libx264', '-preset', 'medium', '-crf', '19', '-pix_fmt', 'yuv420p', '-r', String(FPS), path.join(outdir, s.id + '.mp4')]);
      for (let i = 0; i < n; i++) {
        const url = await p.evaluate(([id, t, sec]) => window.frame(id, t, sec), [s.id, n > 1 ? i / (n - 1) : 1, i / FPS]);
        const buf = Buffer.from(url.split(',')[1], 'base64');
        if (!ff.stdin.write(buf)) await new Promise(r => ff.stdin.once('drain', r));
      }
      ff.stdin.end(); await new Promise(r => ff.on('close', r));
      console.log(s.id, n, 'frames', ((Date.now() - t0) / 1000).toFixed(1) + 's');
    }
  };
  await Promise.all(Array.from({ length: WORKERS }, work));
  await b.close(); server.close();
})();
