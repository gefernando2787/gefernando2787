// node render.js [key ...] -> ../<key>_poster_16x9.png for each story in posters.js (all when no key given).
const { chromium } = require('playwright'); const http = require('http'), fs = require('fs'), path = require('path');
const ROOT = path.resolve(__dirname, '../..'), T = { '.html': 'text/html', '.js': 'text/javascript', '.woff2': 'font/woff2', '.png': 'image/png' };
const srv = http.createServer((q, r) => { const f = path.join(ROOT, decodeURIComponent(q.url.split('?')[0])); if (!f.startsWith(ROOT) || !fs.existsSync(f) || fs.statSync(f).isDirectory()) { r.writeHead(404); return r.end(); } r.writeHead(200, { 'Content-Type': T[path.extname(f)] || 'application/octet-stream' }); fs.createReadStream(f).pipe(r); }).listen(8792);
(async () => {
  let keys = process.argv.slice(2); if (!keys.length) keys = [...fs.readFileSync(path.join(__dirname, 'posters.js'), 'utf8').matchAll(/^  '([a-z0-9-]+)': \{/gm)].map(m => m[1]);
  const b = await chromium.launch();
  for (const k of keys) { const p = await b.newPage({ viewport: { width: 1920, height: 1080 } }); p.on('pageerror', e => console.log(k, 'ERR', e.message));
    await p.goto(`http://localhost:8792/thumbnails/posters/poster.html?s=${k}`); await p.waitForFunction(() => window.DONE, null, { timeout: 30000 }).catch(() => console.log(k, 'timeout'));
    await (await p.$('#c')).screenshot({ path: path.join(__dirname, '..', k + '_poster_16x9.png') }); await p.close(); console.log(k); }
  await b.close(); srv.close(); })();
