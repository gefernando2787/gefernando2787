// node render.js -> ang-huling-voice-message_poster.png/.jpg (serves storyboards/ so the 2D modules load)
const { chromium } = require('playwright'); const http = require('http'), fs = require('fs'), path = require('path');
const ROOT = path.dirname(__dirname), T = { '.html': 'text/html', '.js': 'text/javascript', '.woff2': 'font/woff2', '.png': 'image/png' };
const srv = http.createServer((q, r) => { const f = path.join(ROOT, decodeURIComponent(q.url.split('?')[0])); if (!f.startsWith(ROOT) || !fs.existsSync(f) || fs.statSync(f).isDirectory()) { r.writeHead(404); return r.end(); } r.writeHead(200, { 'Content-Type': T[path.extname(f)] || 'application/octet-stream' }); fs.createReadStream(f).pipe(r); }).listen(8776);
(async () => { const b = await chromium.launch(); const p = await b.newPage({ viewport: { width: 1080, height: 1920 } });
  p.on('pageerror', e => console.log('pageerror', e.message));
  await p.goto('http://localhost:8776/poster_voicemsg/poster.html'); await p.waitForFunction(() => window.DONE, null, { timeout: 60000 }); console.log(await p.title());
  const el = await p.$('#p'); await el.screenshot({ path: path.join(__dirname, 'ang-huling-voice-message_poster.png') });
  await el.screenshot({ path: path.join(__dirname, 'ang-huling-voice-message_poster.jpg'), type: 'jpeg', quality: 92 });
  await b.close(); srv.close(); })();
