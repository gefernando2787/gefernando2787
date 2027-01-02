// node render_simple.js 916|169 <option> [stills...]  → simple<option>_<ar>_silent.mp4 (8 s, 30 fps) or still_<ar>_<s>.jpg
const { chromium } = require('playwright'); const http = require('http'), fs = require('fs'), path = require('path'), { spawn } = require('child_process');
const ROOT = path.resolve(__dirname, '..'), AR = process.argv[2] || '916', O = process.argv[3] || '1', ST = process.argv.slice(4);
const T = { '.html': 'text/html', '.js': 'text/javascript', '.woff2': 'font/woff2', '.ttf': 'font/ttf', '.jpg': 'image/jpeg' };
const srv = http.createServer((q, r) => { const f = path.join(ROOT, decodeURIComponent(q.url.split('?')[0])); fs.readFile(f, (e, d) => { if (e) { r.writeHead(404); r.end(); } else { r.writeHead(200, { 'Content-Type': T[path.extname(f)] || 'application/octet-stream' }); r.end(d); } }); }).listen(+(AR + O) % 1000 + 8800);
(async () => { const [w, h] = AR === '916' ? [1080, 1920] : [1920, 1080];
  const b = await chromium.launch(); const p = await b.newPage({ viewport: { width: w, height: h } }); p.on('pageerror', e => console.log('pageerror', e.message));
  await p.goto(`http://localhost:${+(AR + O) % 1000 + 8800}/endscreen/simple.html?ar=${AR}&o=${O}`); await p.waitForFunction('window.DONE === true');
  const grab = async s => Buffer.from((await p.evaluate(s => window.frame(s), s)).split(',')[1], 'base64');
  if (ST.length) { for (const s of ST) fs.writeFileSync(path.join(__dirname, `still_${O}_${AR}_${s}.png`), await grab(+s)); }
  else { const ff = spawn('ffmpeg', ['-loglevel', 'error', '-y', '-f', 'image2pipe', '-framerate', '30', '-i', '-', '-c:v', 'libx264', '-preset', 'slow', '-crf', '18', '-pix_fmt', 'yuv420p', path.join(__dirname, `simple${O}_${AR}_silent.mp4`)]);
    for (let i = 0; i < 240; i++) { const buf = await grab(i / 30); if (!ff.stdin.write(buf)) await new Promise(r => ff.stdin.once('drain', r)); } ff.stdin.end(); await new Promise(r => ff.on('close', r)); }
  await b.close(); srv.close(); })();
