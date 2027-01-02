// node render.js -> kapagong.png, kpmilya.png, kptid.png (1080x1080 poll images)
const { chromium } = require('playwright'); const http = require('http'), fs = require('fs'), path = require('path');
const ROOT = path.resolve(__dirname, '../..'), T = { '.html': 'text/html', '.js': 'text/javascript', '.woff2': 'font/woff2' };
const srv = http.createServer((q, r) => { const f = path.join(ROOT, decodeURIComponent(q.url.split('?')[0])); if (!f.startsWith(ROOT) || !fs.existsSync(f) || fs.statSync(f).isDirectory()) { r.writeHead(404); return r.end(); } r.writeHead(200, { 'Content-Type': T[path.extname(f)] || 'application/octet-stream' }); fs.createReadStream(f).pipe(r); }).listen(8798);
(async () => { const b = await chromium.launch(); for (const k of ['kapagong', 'kpmilya', 'kptid']) { const p = await b.newPage({ viewport: { width: 1080, height: 1080 } }); p.on('pageerror', e => console.log(k, e.message));
  await p.goto(`http://localhost:8798/posts/poll/poll.html?p=${k}`); await p.waitForFunction(() => window.DONE, null, { timeout: 30000 });
  await (await p.$('#c')).screenshot({ path: path.join(__dirname, k + '.png') }); await p.close(); } await b.close(); srv.close(); })();
