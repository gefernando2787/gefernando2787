// node render.js <name> -> <name>.png (1080x1920, or 1920x1080 for *_16x9): screenshots thumbnails/<name>.html
const { chromium } = require('playwright'); const path = require('path');
(async () => { const n = process.argv[2]; const b = await chromium.launch(); const p = await b.newPage({ viewport: n.includes('16x9') ? { width: 1920, height: 1080 } : { width: 1080, height: 1920 } });
  p.on('pageerror', e => console.log('pageerror', e.message));
  await p.goto('file://' + path.join(__dirname, n + '.html')); await p.waitForFunction(() => window.DONE, null, { timeout: 30000 });
  await (await p.$('#c')).screenshot({ path: path.join(__dirname, n + '.png') }); await b.close(); })();
