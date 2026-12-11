// Feed posts (1080x1350) in the page's colours (#BFE0F7 / #1E8BFE / #091730). ?p=friday | friday2
import { drawChar, circ, rect, rng } from '../images_ex/2d/gfx.js';
const FONT = new URLSearchParams(location.search).get('font');
const W = 1080, H = 1350, BG = '#bfe0f7', BLUE = '#1e8bfe', NAVY = '#091730';
const POSTS = {
  friday(g) {
    g.fillStyle = BG; g.fillRect(0, 0, W, H);
    g.save(); g.translate(540, 520); for (let i = 0; i < 24; i++) { g.rotate(Math.PI / 12); if (i % 2) { g.beginPath(); g.moveTo(0, 0); g.lineTo(1400, -150); g.lineTo(1400, 150); g.closePath(); g.fillStyle = 'rgba(255,255,255,.2)'; g.fill(); } } g.restore();
    const r = rng(8); for (let i = 0; i < 60; i++) { g.save(); const cx = r() * W, cy = 40 + r() * 820; if (cx > 150 && cx < 930 && cy > 150 && cy < 800) { g.restore(); continue; } g.translate(cx, cy); g.rotate(r() * 3); rect(g, -12, -6, 24, 12, ['#ffffff', BLUE, NAVY, '#f2c94c', '#e86a8a'][i % 5]); g.restore(); }
    g.textAlign = 'center'; g.textBaseline = 'alphabetic'; g.font = FONT === 'fredoka' ? '700 190px Fredoka' : '400 250px Bebas'; g.fillStyle = NAVY; g.fillText(FONT === 'fredoka' ? 'Happy' : 'HAPPY', 540, FONT === 'fredoka' ? 340 : 360);
    g.font = FONT === 'fredoka' ? '700 230px Fredoka' : '400 300px Bebas'; g.fillStyle = BLUE; g.lineWidth = 14; g.strokeStyle = NAVY; g.lineJoin = 'round'; const fr = FONT === 'fredoka' ? 'Friday!' : 'FRIDAY!'; g.strokeText(fr, 540, 610); g.fillText(fr, 540, 610);
    g.font = FONT === 'fredoka' ? '600 58px Fredoka' : '700 54px system-ui, sans-serif'; g.fillStyle = NAVY; g.fillText('Kumusta ang linggo mo? 💙', 540, 760);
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
    g.textAlign = 'center'; g.textBaseline = 'alphabetic'; g.font = FONT === 'fredoka' ? '700 190px Fredoka' : '400 250px Bebas'; g.fillStyle = NAVY; g.fillText(FONT === 'fredoka' ? 'Happy' : 'HAPPY', 540, FONT === 'fredoka' ? 340 : 360);
    g.font = FONT === 'fredoka' ? '700 230px Fredoka' : '400 300px Bebas'; g.fillStyle = BLUE; g.lineWidth = 14; g.strokeStyle = NAVY; g.lineJoin = 'round'; const fr = FONT === 'fredoka' ? 'Friday!' : 'FRIDAY!'; g.strokeText(fr, 540, 610); g.fillText(fr, 540, 610);
    g.font = FONT === 'fredoka' ? '600 58px Fredoka' : '700 54px system-ui, sans-serif'; g.fillStyle = NAVY; g.fillText('Kumusta ang linggo mo? 💙', 540, 760);
    drawChar(g, { who: 'carla', x: 330, y: 1900, s: 1000, ex: 'happy', pose: 'waveBoth', look: .35, rot: -.05, shadow: false });
    drawChar(g, { who: 'pao', x: 760, y: 1930, s: 1060, ex: 'wacky', pose: 'waveBoth', look: -.35, rot: .05, shadow: false });
  },
};
(async () => { await document.fonts.load('400 100px Bebas'); await document.fonts.load('700 100px Fredoka'); await document.fonts.load('600 50px Fredoka'); const p = new URLSearchParams(location.search).get('p') || 'friday'; POSTS[p](document.getElementById('c').getContext('2d')); window.DONE = true; })()
  .catch(e => { document.title = 'ERR ' + e.message; window.DONE = 'err'; });
