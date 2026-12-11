// node render.js [post] [font] -> <post>[_<font>].png (serves storyboards/ so the 2D modules and fonts load)
const { chromium } = require('playwright'); const http = require('http'), fs = require('fs'), path = require('path');
const ROOT = path.dirname(__dirname), T = { '.html': 'text/html', '.js': 'text/javascript', '.woff2': 'font/woff2' }, post = process.argv[2] || 'friday', font = process.argv[3];
const srv = http.createServer((q, r) => { const f = path.join(ROOT, decodeURIComponent(q.url.split('?')[0])); if (!f.startsWith(ROOT) || !fs.existsSync(f) || fs.statSync(f).isDirectory()) { r.writeHead(404); return r.end(); } r.writeHead(200, { 'Content-Type': T[path.extname(f)] || 'application/octet-stream' }); fs.createReadStream(f).pipe(r); }).listen(8789);
(async () => { const b = await chromium.launch(); const p = await b.newPage({ viewport: { width: 1080, height: 1350 } }); p.on('pageerror', e => console.log('pageerror', e.message));
  await p.goto(`http://localhost:8789/posts/post.html?p=${post}${font ? '&font=' + font : ''}`); await p.waitForFunction(() => window.DONE, null, { timeout: 60000 }); console.log(await p.title());
  fs.writeFileSync(path.join(__dirname, post + (font ? '_' + font : '') + '.png'), Buffer.from((await p.evaluate(() => document.getElementById('c').toDataURL('image/png'))).split(',')[1], 'base64')); await b.close(); srv.close(); })();
