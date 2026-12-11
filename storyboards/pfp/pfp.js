// Profile picture (1080x1080, safe for a circle crop): a character with a wacky face (?who=<cast key>, ?head = head close-up) on a candy sunburst.
import { drawChar, circ, glow, rng } from '../images_100/2d/gfx.js';
const q = new URLSearchParams(location.search), who = q.get('who') || 'carla', head = q.has('head'), bgc = q.get('bg'), flat = q.has('flat');
(async () => {
  const g = document.getElementById('c').getContext('2d'), S = 1080;
  if (bgc) { // flat background to match a cover photo (e.g. ?bg=bfe0f7), soft rays and confetti in its blues
    g.fillStyle = '#' + bgc; g.fillRect(0, 0, S, S);
    if (!flat) { g.save(); g.translate(540, 520); for (let i = 0; i < 24; i++) { g.rotate(Math.PI / 12); if (i % 2) { g.beginPath(); g.moveTo(0, 0); g.lineTo(900, -110); g.lineTo(900, 110); g.closePath(); g.fillStyle = 'rgba(255,255,255,.18)'; g.fill(); } } g.restore();
    const r = rng(5); for (let i = 0; i < 26; i++) { const a = r() * Math.PI * 2, d = 380 + r() * 150; circ(g, 540 + Math.cos(a) * d, 520 + Math.sin(a) * d, 6 + r() * 11, ['#ffffff', '#1e8bfe', '#091730', '#eef6fd'][i % 4]); } }
  } else {
    const bg = g.createRadialGradient(540, 520, 60, 540, 540, 760); bg.addColorStop(0, '#fff3a8'); bg.addColorStop(.55, '#ffb36b'); bg.addColorStop(1, '#ff6f91'); g.fillStyle = bg; g.fillRect(0, 0, S, S);
    g.save(); g.translate(540, 520); for (let i = 0; i < 24; i++) { g.rotate(Math.PI / 12); g.beginPath(); g.moveTo(0, 0); g.lineTo(900, -110); g.lineTo(900, 110); g.closePath(); g.fillStyle = i % 2 ? 'rgba(255,255,255,.16)' : 'rgba(255,255,255,0)'; g.fill(); } g.restore();
    const r = rng(5); for (let i = 0; i < 26; i++) { const a = r() * Math.PI * 2, d = 360 + r() * 160, x = 540 + Math.cos(a) * d, y = 520 + Math.sin(a) * d; circ(g, x, y, 6 + r() * 12, ['#ffffff', '#7fd3ff', '#fff06a', '#b7f28a'][i % 4]); }
  }
  if (!flat) glow(g, 540, 470, 420, '#ffffff', .35);
  g.save(); if (head) { g.translate(655, 2250); g.rotate(-.06); } else { g.translate(540, 1500); g.rotate(-.08); } drawChar(g, { who, x: 0, y: 0, s: head ? 2050 : 1280, ex: 'wacky', pose: head ? 'down' : 'waveBoth', look: .2, shadow: false }); g.restore();
  window.DONE = true;
})().catch(e => { document.title = 'ERR ' + e.message; window.DONE = 'err'; });
