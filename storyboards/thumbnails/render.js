// node render.js <name> -> <name>.png (1080x1920): screenshots thumbnails/<name>.html
const { chromium } = require('playwright'); const path = require('path');
(async () => { const n = process.argv[2]; const b = await chromium.launch(); const p = await b.newPage({ viewport: { width: 1080, height: 1920 } });
  p.on('pageerror', e => console.log('pageerror', e.message));
  await p.goto('file://' + path.join(__dirname, n + '.html')); await p.waitForFunction(() => window.DONE, null, { timeout: 30000 });
  await (await p.$('#c')).screenshot({ path: path.join(__dirname, n + '.png') }); await b.close(); })();
