// node render_sample.js [sec ...] -> stills (sample_<sec>.jpg) ; no args -> sample.mp4 (10 s, 30 fps, silent)
const { chromium } = require('playwright'); const http = require('http'), fs = require('fs'), path = require('path'), { spawn } = require('child_process');
const ROOT = __dirname, T = { '.html': 'text/html', '.js': 'text/javascript', '.png': 'image/png', '.woff2': 'font/woff2' };
const srv = http.createServer((q, r) => { const f = path.join(ROOT, decodeURIComponent(q.url.split('?')[0])); if (!f.startsWith(ROOT) || !fs.existsSync(f) || fs.statSync(f).isDirectory()) { r.writeHead(404); return r.end(); } r.writeHead(200, { 'Content-Type': T[path.extname(f)] || 'application/octet-stream' }); fs.createReadStream(f).pipe(r); }).listen(8843);
(async () => { const b = await chromium.launch(); const p = await b.newPage({ viewport: { width: 540, height: 960 } }); p.on('pageerror', e => console.log('pageerror', e.message));
  await p.goto('http://localhost:8843/showcase.html'); await p.waitForFunction(() => window.DONE === true, null, { timeout: 60000 });
  const secs = process.argv.slice(2).map(Number);
  if (secs.length) { for (const s of secs) { const u = await p.evaluate(s => window.frame(s), s); fs.writeFileSync(path.join(ROOT, `show_${s}.jpg`), Buffer.from(u.split(',')[1], 'base64')); } }
  else { const ff = spawn('ffmpeg', ['-loglevel', 'error', '-y', '-f', 'image2pipe', '-framerate', '30', '-c:v', 'mjpeg', '-i', '-', '-c:v', 'libx264', '-preset', 'medium', '-crf', '19', '-pix_fmt', 'yuv420p', path.join(ROOT, 'showcase_silent.mp4')]);
    for (let i = 0; i < 600; i++) { const u = await p.evaluate(s => window.frame(s), i / 30); if (!ff.stdin.write(Buffer.from(u.split(',')[1], 'base64'))) await new Promise(r => ff.stdin.once('drain', r)); }
    ff.stdin.end(); await new Promise(r => ff.on('close', r)); }
  await b.close(); srv.close(); })();
