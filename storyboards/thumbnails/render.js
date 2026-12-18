// node render.js <name> -> <name>.png: screenshots thumbnails/<name>.html (1080x1920, or 1920x1080 for *_16x9).
// Serves storyboards/ over http so pages can import the 2D modules.
const { chromium } = require('playwright'); const http = require('http'), fs = require('fs'), path = require('path');
const ROOT = path.dirname(__dirname), T = { '.html': 'text/html', '.js': 'text/javascript', '.woff2': 'font/woff2', '.png': 'image/png' };
const srv = http.createServer((q, r) => { const f = path.join(ROOT, decodeURIComponent(q.url.split('?')[0])); if (!f.startsWith(ROOT) || !fs.existsSync(f) || fs.statSync(f).isDirectory()) { r.writeHead(404); return r.end(); } r.writeHead(200, { 'Content-Type': T[path.extname(f)] || 'application/octet-stream' }); fs.createReadStream(f).pipe(r); }).listen(8790);
(async () => { const n = process.argv[2]; const b = await chromium.launch(); const p = await b.newPage({ viewport: n.includes('16x9') ? { width: 1920, height: 1080 } : { width: 1080, height: 1920 } });
  p.on('pageerror', e => console.log('pageerror', e.message));
  await p.goto(`http://localhost:8790/thumbnails/${n}.html`); await p.waitForFunction(() => window.DONE, null, { timeout: 30000 });
  await (await p.$('#c')).screenshot({ path: path.join(__dirname, n + '.png') }); await b.close(); srv.close(); })();
