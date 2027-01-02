// node render_all.js [key ...] -> ../<key>_story_16x9.png and _9x16.png (story-specific design from stories.js)
const { chromium } = require('playwright'); const http = require('http'), fs = require('fs'), path = require('path');
const ROOT = path.resolve(__dirname, '../..'), T = { '.html': 'text/html', '.js': 'text/javascript', '.woff2': 'font/woff2', '.png': 'image/png' };
const srv = http.createServer((q, r) => { const f = path.join(ROOT, decodeURIComponent(q.url.split('?')[0])); if (!f.startsWith(ROOT) || !fs.existsSync(f) || fs.statSync(f).isDirectory()) { r.writeHead(404); return r.end(); } r.writeHead(200, { 'Content-Type': T[path.extname(f)] || 'application/octet-stream' }); fs.createReadStream(f).pipe(r); }).listen(8796);
(async () => { let keys = process.argv.slice(2); if (!keys.length) keys = [...fs.readFileSync(path.join(__dirname, 'stories.js'), 'utf8').matchAll(/^  '([a-z0-9-]+)': \{/gm)].map(m => m[1]);
  const b = await chromium.launch();
  for (const k of keys) for (const V of [false, true]) { const p = await b.newPage({ viewport: V ? { width: 1080, height: 1920 } : { width: 1920, height: 1080 } }); p.on('pageerror', e => console.log(k, 'ERR', e.message)); p.on('console', m => console.log(k, m.text()));
    await p.goto(`http://localhost:8796/thumbnails/story/story.html?s=${k}${V ? '&f=916' : ''}`); await p.waitForFunction(() => window.DONE, null, { timeout: 60000 }).catch(() => console.log(k, 'timeout'));
    await (await p.$('#c')).screenshot({ path: path.join(__dirname, '..', k + (V ? '_story_9x16.png' : '_story_16x9.png')) }); await p.close(); }
  await b.close(); srv.close(); })();
