// Render every shot to out/<id>.png using headless Chromium (software WebGL).
// Usage: node render.js [ids...]   (serves this folder on a local port)
const { chromium } = require('playwright');
const http = require('http'), fs = require('fs'), path = require('path');
const ROOT = __dirname, PORT = 8765;
const TYPES = { '.html': 'text/html', '.js': 'text/javascript', '.png': 'image/png' };
const server = http.createServer((req, res) => {
  const f = path.join(ROOT, decodeURIComponent(req.url.split('?')[0]));
  if (!f.startsWith(ROOT) || !fs.existsSync(f) || fs.statSync(f).isDirectory()) { res.writeHead(404); return res.end(); }
  res.writeHead(200, { 'Content-Type': TYPES[path.extname(f)] || 'application/octet-stream' }); fs.createReadStream(f).pipe(res);
}).listen(PORT);
const ORDER = ['1a', '1b', '2a', '2b', '3a', '3b', '4a', '4b', '5a', '5b', '6a', '6b', '7a', '7b', '8a', '8b', '9a', '9b', '10a', '10b', '11a', '11b', '12a', '12b', '13a', '13b', '14'];
(async () => {
  const ids = process.argv.slice(2).length ? process.argv.slice(2) : ORDER;
  fs.mkdirSync(path.join(ROOT, 'out'), { recursive: true });
  const b = await chromium.launch({ args: ['--use-gl=angle', '--use-angle=swiftshader', '--enable-unsafe-swiftshader'] });
  const p = await b.newPage({ viewport: { width: 540, height: 960 }, deviceScaleFactor: 1 });
  p.on('console', m => { if (m.type() === 'error') console.log('  console:', m.text()); });
  p.on('pageerror', e => console.log('  pageerror:', e.message));
  for (const id of ids) {
    const t0 = Date.now();
    await p.goto(`http://localhost:${PORT}/index.html?shot=${id}`);
    await p.waitForFunction(() => window.DONE, null, { timeout: 180000 });
    await p.waitForTimeout(150);
    await p.screenshot({ path: path.join(ROOT, 'out', `${id}.png`) });
    console.log(id, (await p.title()) || 'ok', ((Date.now() - t0) / 1000).toFixed(1) + 's');
  }
  await b.close(); server.close();
})();
