// Feed posts (1080x1350) in the page's colours (#BFE0F7 / #1E8BFE / #091730). ?p=friday | friday2
import { drawChar, circ, rect, rng } from '../images_ex/2d/gfx.js';
const FONT = new URLSearchParams(location.search).get('font');
// title fonts (?font=…): a = "Happy", b = "Friday!", c = subtitle
const FONTS = {
  bebas: { a: '400 250px Bebas', b: '400 300px Bebas', c: '700 54px system-ui, sans-serif', happy: 'HAPPY', friday: 'FRIDAY!', ya: 360, yb: 640 },
  fredoka: { a: '700 190px Fredoka', b: '700 230px Fredoka', c: '600 58px Fredoka', happy: 'Happy', friday: 'Friday!', ya: 340, yb: 610 },
  pacifico: { a: '400 170px Pacifico', b: '400 210px Pacifico', c: '600 58px Fredoka', happy: 'Happy', friday: 'Friday!', ya: 320, yb: 600 },
  bangers: { a: '400 230px Bangers', b: '400 290px Bangers', c: '400 66px Bangers', happy: 'HAPPY', friday: 'FRIDAY!', ya: 350, yb: 630 },
  lilita: { a: '400 200px Lilita', b: '400 250px Lilita', c: '400 60px Lilita', happy: 'Happy', friday: 'Friday!', ya: 340, yb: 615 },
  chewy: { a: '400 200px Chewy', b: '400 250px Chewy', c: '400 62px Chewy', happy: 'Happy', friday: 'Friday!', ya: 340, yb: 615 },
};
const W = 1080, H = 1350, BG = '#bfe0f7', BLUE = '#1e8bfe', NAVY = '#091730';
// Isang Daang Araw quote cards: a 1080x1350 crop of a storyboard frame (1080x1920) + a quote panel on top
const CARDS = {
  card1: { img: '1a', y0: 570, q: ['"Parang panaginip ka."'], sub: 'Lagi niyang sinasabi habang sumasayaw kami.' },
  card2: { img: '2e', y0: 540, q: ['Sa harap ng lahat,', 'pinili ka niya.'], sub: 'Hanggang sa huling araw. 💍' },
  card3: { img: '4a', y0: 470, q: ['"Sunog na naman?', 'Ulit tayo bukas, chef!"'], sub: 'Day 1 ng 100 na pagtuturo niya sa akin. 🍳' },
  card4: { img: '7c', y0: 570, fs: 68, q: ['"Hindi ako nawala.', 'Panaginip lang ako', 'na puwede mong balikan."'], sub: '— Carla 🤍' },
};
async function card(g, c, n) {
  const img = new Image(); img.src = `../images_100/2d/out/${c.img}.png`; await img.decode(); g.drawImage(img, 0, c.y0, 1080, 1350, 0, 0, W, H);
  const lines = c.q.length, ph = 150 + lines * 92 + 70;
  g.save(); g.shadowColor = 'rgba(0,0,0,.25)'; g.shadowBlur = 30; g.fillStyle = 'rgba(255,255,255,.92)'; g.beginPath(); g.roundRect(70, 60, W - 140, ph, 40); g.fill(); g.restore();
  g.textAlign = 'center'; g.fillStyle = NAVY; g.font = `700 ${c.fs || 78}px Fredoka`; c.q.forEach((l, i) => g.fillText(l, 540, 180 + i * 92));
  g.font = '600 40px Fredoka'; g.fillStyle = '#5a6a80'; g.fillText(c.sub, 540, 180 + lines * 92 + 20);
  g.font = '600 32px Fredoka'; g.fillStyle = '#ffffff'; g.save(); g.fillStyle = 'rgba(9,23,48,.75)'; g.beginPath(); g.roundRect(330, H - 100, 420, 64, 32); g.fill(); g.restore();
  g.fillText(`Isang Daang Araw · ${n}/4`, 540, H - 56);
}
const POSTS = {
  card1: (g) => card(g, CARDS.card1, 1), card2: (g) => card(g, CARDS.card2, 2), card3: (g) => card(g, CARDS.card3, 3), card4: (g) => card(g, CARDS.card4, 4),
  friday(g) {
    g.fillStyle = BG; g.fillRect(0, 0, W, H);
    g.save(); g.translate(540, 520); for (let i = 0; i < 24; i++) { g.rotate(Math.PI / 12); if (i % 2) { g.beginPath(); g.moveTo(0, 0); g.lineTo(1400, -150); g.lineTo(1400, 150); g.closePath(); g.fillStyle = 'rgba(255,255,255,.2)'; g.fill(); } } g.restore();
    const r = rng(8); for (let i = 0; i < 60; i++) { g.save(); const cx = r() * W, cy = 40 + r() * 820; if (cx > 150 && cx < 930 && cy > 150 && cy < 800) { g.restore(); continue; } g.translate(cx, cy); g.rotate(r() * 3); rect(g, -12, -6, 24, 12, ['#ffffff', BLUE, NAVY, '#f2c94c', '#e86a8a'][i % 5]); g.restore(); }
    g.textAlign = 'center'; g.textBaseline = 'alphabetic'; g.lineJoin = 'round';
    const F = FONTS[FONT] || FONTS.bebas;
    g.font = F.a; g.fillStyle = NAVY; g.fillText(F.happy, 540, F.ya);
    g.font = F.b; g.fillStyle = BLUE; g.lineWidth = 14; g.strokeStyle = NAVY; g.strokeText(F.friday, 540, F.yb); g.fillText(F.friday, 540, F.yb);
    g.font = F.c; g.fillStyle = NAVY; g.fillText('Kumusta ang linggo mo? 💙', 540, 760);
    // the cast waving along the bottom, back row then front row
    const back = [['carla', 135, 'happy'], ['migs', 365, 'happy'], ['ellaG', 595, 'wacky'], ['jm', 825, 'happy'], ['jessa', 1010, 'smile']];
    const front = [['pao', 40, 'wacky'], ['jana', 250, 'happy'], ['mark', 480, 'happy'], ['trish', 710, 'happy'], ['migo', 930, 'happy']];
    for (const [who, x, ex] of back) drawChar(g, { who, x, y: 1330, s: 560, ex, pose: 'waveBoth', look: (540 - x) / 900, shadow: false });
    for (const [who, x, ex] of front) drawChar(g, { who, x: x + 60, y: 1700, s: who === 'migo' ? 520 : 640, ex, pose: 'waveBoth', look: (540 - x) / 900, shadow: false });
  },
  friday2(g) { // just two: Paolo (the page's profile picture) and Carla
    g.fillStyle = BG; g.fillRect(0, 0, W, H);
    g.save(); g.translate(540, 520); for (let i = 0; i < 24; i++) { g.rotate(Math.PI / 12); if (i % 2) { g.beginPath(); g.moveTo(0, 0); g.lineTo(1400, -150); g.lineTo(1400, 150); g.closePath(); g.fillStyle = 'rgba(255,255,255,.2)'; g.fill(); } } g.restore();
    const r = rng(8); for (let i = 0; i < 60; i++) { g.save(); const cx = r() * W, cy = 40 + r() * 820; if (cx > 150 && cx < 930 && cy > 150 && cy < 800) { g.restore(); continue; } g.translate(cx, cy); g.rotate(r() * 3); rect(g, -12, -6, 24, 12, ['#ffffff', BLUE, NAVY, '#f2c94c', '#e86a8a'][i % 5]); g.restore(); }
    g.textAlign = 'center'; g.textBaseline = 'alphabetic'; g.lineJoin = 'round';
    const F = FONTS[FONT] || FONTS.bebas;
    g.font = F.a; g.fillStyle = NAVY; g.fillText(F.happy, 540, F.ya);
    g.font = F.b; g.fillStyle = BLUE; g.lineWidth = 14; g.strokeStyle = NAVY; g.strokeText(F.friday, 540, F.yb); g.fillText(F.friday, 540, F.yb);
    g.font = F.c; g.fillStyle = NAVY; g.fillText('Kumusta ang linggo mo? 💙', 540, 760);
    drawChar(g, { who: 'carla', x: 330, y: 1900, s: 1000, ex: 'happy', pose: 'waveBoth', look: .35, rot: -.05, shadow: false });
    drawChar(g, { who: 'pao', x: 760, y: 1930, s: 1060, ex: 'wacky', pose: 'waveBoth', look: -.35, rot: .05, shadow: false });
  },
};
(async () => { await document.fonts.load('400 100px Bebas'); await document.fonts.load('700 100px Fredoka'); await document.fonts.load('600 50px Fredoka'); for (const f of ['Pacifico', 'Bangers', 'Lilita', 'Chewy']) await document.fonts.load(`400 100px ${f}`); const p = new URLSearchParams(location.search).get('p') || 'friday'; await POSTS[p](document.getElementById('c').getContext('2d')); window.DONE = true; })()
  .catch(e => { document.title = 'ERR ' + e.message; window.DONE = 'err'; });
