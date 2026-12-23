// node render.js <name> -> <name>.png from <name>.html (served from storyboards/)
const { chromium } = require('playwright'); const http = require('http'), fs = require('fs'), path = require('path');
const ROOT = path.resolve(__dirname, '../..'), T = { '.html': 'text/html', '.js': 'text/javascript', '.woff2': 'font/woff2', '.png': 'image/png' };
const srv = http.createServer((q, r) => { const f = path.join(ROOT, decodeURIComponent(q.url.split('?')[0])); if (!f.startsWith(ROOT) || !fs.existsSync(f)) { r.writeHead(404); return r.end(); } r.writeHead(200, { 'Content-Type': T[path.extname(f)] || 'application/octet-stream' }); fs.createReadStream(f).pipe(r); }).listen(8797);
(async () => { const n = process.argv[2]; const b = await chromium.launch(); const p = await b.newPage({ viewport: { width: 1080, height: 1350 } });
  p.on('pageerror', e => console.log(e.message)); await p.goto(`http://localhost:8797/posts/teaser/${n}.html`); await p.waitForFunction(() => window.DONE, null, { timeout: 30000 });
  await (await p.$('#c')).screenshot({ path: path.join(__dirname, n + '.png') }); await b.close(); srv.close(); })();
