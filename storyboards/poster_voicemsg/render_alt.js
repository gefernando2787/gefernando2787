// node render_alt.js -> ang-huling-voice-message_poster_alt{1,2,3}.png/.jpg
const { chromium } = require('playwright'); const http = require('http'), fs = require('fs'), path = require('path');
const ROOT = path.dirname(__dirname), T = { '.html': 'text/html', '.js': 'text/javascript', '.woff2': 'font/woff2', '.png': 'image/png' };
const srv = http.createServer((q, r) => { const f = path.join(ROOT, decodeURIComponent(q.url.split('?')[0])); if (!f.startsWith(ROOT) || !fs.existsSync(f) || fs.statSync(f).isDirectory()) { r.writeHead(404); return r.end(); } r.writeHead(200, { 'Content-Type': T[path.extname(f)] || 'application/octet-stream' }); fs.createReadStream(f).pipe(r); }).listen(8777);
(async () => { const b = await chromium.launch();
  for (const v of (process.argv[2] || '1,2,3').split(',')) {
    const p = await b.newPage({ viewport: { width: 1080, height: 1920 } }); p.on('pageerror', e => console.log('pageerror', e.message));
    await p.goto(`http://localhost:8777/poster_voicemsg/alt.html?v=${v}`); await p.waitForFunction(() => window.DONE, null, { timeout: 60000 }); console.log(v, await p.title());
    const el = await p.$('#p'), f = path.join(__dirname, `ang-huling-voice-message_poster_alt${v}`);
    await el.screenshot({ path: f + '.png' }); await el.screenshot({ path: f + '.jpg', type: 'jpeg', quality: 92 }); await p.close(); }
  await b.close(); srv.close(); })();
