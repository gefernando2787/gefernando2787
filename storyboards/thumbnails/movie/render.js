// node render.js -> ../lihim-na-sulat-ni-lola_movie_16x9.png and _9x16.png
const { chromium } = require('playwright'); const http = require('http'), fs = require('fs'), path = require('path');
const ROOT = path.resolve(__dirname, '../..'), T = { '.html': 'text/html', '.js': 'text/javascript', '.woff2': 'font/woff2', '.png': 'image/png' };
const srv = http.createServer((q, r) => { const f = path.join(ROOT, decodeURIComponent(q.url.split('?')[0])); if (!f.startsWith(ROOT) || !fs.existsSync(f) || fs.statSync(f).isDirectory()) { r.writeHead(404); return r.end(); } r.writeHead(200, { 'Content-Type': T[path.extname(f)] || 'application/octet-stream' }); fs.createReadStream(f).pipe(r); }).listen(8793);
(async () => { const b = await chromium.launch(); const page = process.argv[2] || 'lola', out = process.argv[3] || 'lihim-na-sulat-ni-lola';
  for (const V of [false, true]) { const p = await b.newPage({ viewport: V ? { width: 1080, height: 1920 } : { width: 1920, height: 1080 } }); p.on('pageerror', e => console.log('ERR', e.message)); p.on('console', m => console.log(m.text()));
    await p.goto(`http://localhost:8793/thumbnails/movie/${page}.html${V ? '?f=916' : ''}`); await p.waitForFunction(() => window.DONE, null, { timeout: 30000 }).catch(() => console.log('timeout'));
    await (await p.$('#c')).screenshot({ path: path.join(__dirname, '..', out + (V ? '_movie_9x16.png' : '_movie_16x9.png')) }); await p.close(); }
  await b.close(); srv.close(); })();
