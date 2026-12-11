// node render.js [who] [head|-] [bg hex] [flat] -> pfp_<who>.png (serves storyboards/ so the 2D modules load)
const { chromium } = require('playwright'); const http = require('http'), fs = require('fs'), path = require('path');
const ROOT = path.dirname(__dirname), T = { '.html': 'text/html', '.js': 'text/javascript' }, who = process.argv[2] || 'carla', head = process.argv[3] === 'head', bg = process.argv[4], flat = process.argv[5] === 'flat';
const srv = http.createServer((q, r) => { const f = path.join(ROOT, decodeURIComponent(q.url.split('?')[0])); if (!f.startsWith(ROOT) || !fs.existsSync(f) || fs.statSync(f).isDirectory()) { r.writeHead(404); return r.end(); } r.writeHead(200, { 'Content-Type': T[path.extname(f)] || 'application/octet-stream' }); fs.createReadStream(f).pipe(r); }).listen(8783);
(async () => { const b = await chromium.launch(); const p = await b.newPage({ viewport: { width: 1080, height: 1080 } }); p.on('pageerror', e => console.log('pageerror', e.message));
  await p.goto(`http://localhost:8783/pfp/pfp.html?who=${who}${head ? '&head' : ''}${bg ? '&bg=' + bg : ''}${flat ? '&flat' : ''}`); await p.waitForFunction(() => window.DONE, null, { timeout: 60000 });
  await (await p.$('#c')).screenshot({ path: path.join(__dirname, `pfp_${who}${head ? '_head' : ''}${bg ? '_' + bg : ''}${flat ? '_flat' : ''}.png`) }); await b.close(); srv.close(); })();
