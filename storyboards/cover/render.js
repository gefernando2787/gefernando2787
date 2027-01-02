// node render.js [mobile] -> fb_cover_peek.png / fb_cover_peek_mobile.png (serves storyboards/ so the 2D modules load)
const { chromium } = require('playwright'); const http = require('http'), fs = require('fs'), path = require('path');
const ROOT = path.dirname(__dirname), T = { '.html': 'text/html', '.js': 'text/javascript', '.png': 'image/png' };
const srv = http.createServer((q, r) => { const f = path.join(ROOT, decodeURIComponent(q.url.split('?')[0])); if (!f.startsWith(ROOT) || !fs.existsSync(f) || fs.statSync(f).isDirectory()) { r.writeHead(404); return r.end(); } r.writeHead(200, { 'Content-Type': T[path.extname(f)] || 'application/octet-stream' }); fs.createReadStream(f).pipe(r); }).listen(8788);
(async () => { const b = await chromium.launch(); const p = await b.newPage({ viewport: { width: 1640, height: 624 }, deviceScaleFactor: 2 }); p.on('pageerror', e => console.log('pageerror', e.message));
  const mob = process.argv[2] === 'mobile'; await p.goto('http://localhost:8788/cover/cover.html' + (mob ? '?mobile' : '')); await p.waitForFunction(() => window.DONE, null, { timeout: 60000 }); console.log(await p.title());
  fs.writeFileSync(path.join(__dirname, mob ? 'fb_cover_peek_mobile.png' : 'fb_cover_peek.png'), Buffer.from((await p.evaluate(() => document.getElementById('c').toDataURL('image/png'))).split(',')[1], 'base64')); await b.close(); srv.close(); })();
