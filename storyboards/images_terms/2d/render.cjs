// Render frames to out/<id>.png (1080x1920) with headless Chromium. Usage: node render.js [ids...]
const { chromium } = require('playwright');
const http = require('http'), fs = require('fs'), path = require('path');
const ROOT = __dirname, PORT = { 169: 8892, 45: 8876, 11: 8877 }[process.env.AR] || 8891;
const TYPES = { '.html': 'text/html', '.js': 'text/javascript', '.png': 'image/png' };
const server = http.createServer((req, res) => {
  const f = path.join(ROOT, decodeURIComponent(req.url.split('?')[0]));
  if (!f.startsWith(ROOT) || !fs.existsSync(f) || fs.statSync(f).isDirectory()) { res.writeHead(404); return res.end(); }
  res.writeHead(200, { 'Content-Type': TYPES[path.extname(f)] || 'application/octet-stream' }); fs.createReadStream(f).pipe(res);
}).listen(PORT);
(async () => {
  const AR = process.env.AR || '916', T = process.env.T || '.75'; let ids = process.argv.slice(2);
  const b = await chromium.launch(); const p = await b.newPage({ viewport: { width: 540, height: 960 } });
  p.on('pageerror', e => console.log('  pageerror:', e.message)); p.on('console', m => { if (m.type() === 'error') console.log('  console:', m.text()); });
  if (!ids.length) { await p.goto(`http://localhost:${PORT}/index.html?shot=__none`); ids = await p.evaluate(async () => (await import('./locations.js')).ORDER); }
  fs.mkdirSync(path.join(ROOT, 'out'), { recursive: true });
  for (const id of ids) {
    await p.goto(`http://localhost:${PORT}/index.html?shot=${id}&ar=${AR}&t=${T}&cast=${process.env.PEOPLE || 1}`); await p.waitForFunction(() => window.DONE, null, { timeout: 60000 });
    if (await p.evaluate(() => window.DONE === 'err')) { console.log(id, await p.title()); continue; }
    const data = await p.evaluate(() => document.getElementById('c').toDataURL('image/png'));
    fs.writeFileSync(path.join(ROOT, 'out', ({ 169: 'w_', 45: 'fb_', 11: 'sq_' }[AR] || '') + id + (process.env.PEOPLE === '0' ? '_empty' : '') + '.png'), Buffer.from(data.split(',')[1], 'base64')); console.log(id, 'ok');
  }
  await b.close(); server.close();
})();
