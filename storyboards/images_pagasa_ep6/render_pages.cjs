// storyboard.html -> page1.jpg ... pageN.jpg
const { chromium } = require('playwright');
(async () => { const b = await chromium.launch(); for (let i = 1; i <= +(process.argv[2] || 4); i++) { const p = await b.newPage({ viewport: { width: 2240, height: 1200 } }); await p.goto('file://' + __dirname + '/storyboard.html?p=' + i, { waitUntil: 'load' }); await (await p.$('.s')).screenshot({ path: __dirname + `/page${i}.jpg`, type: 'jpeg', quality: 86 }); } await b.close(); })();
