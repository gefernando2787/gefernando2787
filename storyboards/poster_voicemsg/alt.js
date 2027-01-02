// Three alternate posters: alt.html?v=1 (storm call), v=2 (Migo and the box), v=3 (two worlds).
import { W, H, INK, drawChar, drawPaperBoat, phoneUI, SCREENS, glow, circ, rect, text, lingrad } from '../images_voicemsg/2d/gfx.js';
import { withCam } from '../images_voicemsg/2d/sets.js';
import { renderShot } from '../images_voicemsg/2d/main.js';
const v = +new URLSearchParams(location.search).get('v');
const layer = () => { const c = document.createElement('canvas'); c.width = W; c.height = H; return [c, c.getContext('2d')]; };
const scene = async (sh) => { const [c, x] = layer(); await renderShot(x, sh); return c; };
const STYLE = {
  1: { tag: 'Hindi niya alam…<br>paalam na pala.', d: '6,10,22', tc: '#e6efff', ac: '#bcd0f0', gl: '#7fb0ff55', grad: 'linear-gradient(#ffffff 0%,#cfe0ff 45%,#6f8fc0 60%,#e6f0ff 80%,#3f5a8a 100%)', wave: '#bcd4ff' },
  2: { tag: 'May mga boses<br>na hindi na babalik.', d: '28,14,6', tc: '#fff0d8', ac: '#f0d4a8', gl: '#ffb34a44', grad: 'linear-gradient(#fff6dc 0%,#f2cf86 45%,#b9822f 60%,#f7dea0 80%,#8a5a1f 100%)', wave: '#f2c890' },
  3: { tag: 'Narinig nila siya…<br>pero huli na.', d: '14,10,24', tc: '#fff3e6', ac: '#e8d4f0', gl: '#c8a0ff44', grad: 'linear-gradient(#ffffff 0%,#ffe2c0 40%,#b98a6a 58%,#dfe8ff 78%,#5a6a9a 100%)', wave: '#ffe0b8' },
}[v];
const root = document.getElementById('p').style;
for (const k of ['d', 'tc', 'ac', 'gl', 'grad']) root.setProperty('--' + k, STYLE[k]);
document.getElementById('tag').innerHTML = STYLE.tag;
if (v === 1) document.getElementById('p').classList.add('f1');
const voice = (seed = 1, played = 4) => SCREENS.voice('Paolo Santos', [{ meta: 'MAR 14 · 12:00 AM' }, { voice: '0:42', seed, hi: true, played }]);
const ring = (g, x, y, n = 4, col = '255,255,255', a0 = -Math.PI * .35, a1 = Math.PI * .35) => { for (let i = 0; i < n; i++) { g.beginPath(); g.arc(x, y, 60 + i * 42, a0, a1); g.strokeStyle = `rgba(${col},${.7 - i * .15})`; g.lineWidth = 8; g.lineCap = 'round'; g.stroke(); } };

const POSTERS = {
  // 1 · storm on top, Jessa calling at home below, torn edge between
  async 1(g) {
    const top = await scene({ set: 'deck', o: { storm: true }, cam: { x: 160, y: 400, z: .95 }, rain: true, rainSeed: 4, vignette: .5, chars: [
      { who: 'paoloSea', x: 260, y: 260, s: 620, ex: 'worried', pose: 'reach', look: 1 }] });
    const bot = await scene({ set: 'bahay', o: { night: true, hh: 2, mm: 47 }, cam: { x: 330, y: -580, z: 1.6 }, vignette: .5, chars: [
      { who: 'jessa', x: 260, y: -80, s: 620, ex: 'worried', legs: 'sit', pose: 'phoneEar', hold: 'phone', fx: ['tear1'], look: .4 }],
      lights: (g) => glow(g, 330, -420, 300, '#bcd8ff', .5) });
    g.drawImage(bot, 0, 0);
    const edge = []; for (let x = 0; x <= W; x += 60) edge.push([x, 900 + Math.sin(x * .05) * 22 + ((x / 60) % 2 ? 26 : -18) - x * .08]);
    g.save(); g.beginPath(); g.moveTo(0, 0); g.lineTo(W, 0); for (const [x, y] of edge.slice().reverse()) g.lineTo(x, y); g.closePath(); g.clip();
    g.drawImage(top, 0, 0); g.restore();
    g.beginPath(); edge.forEach(([x, y], i) => i ? g.lineTo(x, y) : g.moveTo(x, y)); g.strokeStyle = '#f2f6ff'; g.lineWidth = 7; g.stroke();
    // lightning bolt across the top
    g.save(); g.globalCompositeOperation = 'lighter'; glow(g, 860, 300, 420, '#9fc4ff', .35);
    g.beginPath(); [[880, 120], [820, 260], [870, 270], [790, 430], [840, 440], [760, 600]].forEach(([x, y], i) => i ? g.lineTo(x, y) : g.moveTo(x, y)); g.strokeStyle = '#eef4ff'; g.lineWidth = 9; g.stroke(); g.restore();
    // calling screen floating over the seam
    phoneUI(g, 840, 1240, 210, .1, (s, w, h) => { s.fillStyle = lingrad(s, 0, 0, 0, h, [[0, '#2b3a55'], [1, '#121826']]); s.fillRect(0, 0, w, h); circ(s, w / 2, h * .28, w * .17, '#c9d3e0'); text(s, '⚓', w / 2, h * .28, w * .16, '#24436e'); text(s, 'Pao ❤', w / 2, h * .45, w * .09, '#fff', { w: 800 }); text(s, 'Tumatawag…', w / 2, h * .51, w * .055, '#b8c4d6', { w: 600 }); text(s, 'Walang sumasagot', w / 2, h * .6, w * .042, '#ff8a8a', { w: 700 }); circ(s, w / 2, h * .84, w * .11, '#e74c3c'); });
    ring(g, 840, 1240, 3, '190,215,255', -Math.PI * .3, Math.PI * .3); ring(g, 840, 1240, 3, '190,215,255', Math.PI * .7, Math.PI * 1.3);
  },
  // 2 · Migo close-up hugging the PAO box, boat and phone on top, candle-lit kitchen behind
  async 2(g) {
    const bg = await scene({ set: 'kusina', o: { cake: 6, hh: 12, mm: 0 }, cam: { x: -60, y: -560, z: 1.25 }, vignette: .3, warm: 'rgba(255,170,80,.5)' });
    g.filter = 'blur(10px) sepia(.45) brightness(.8)'; g.drawImage(bg, -30, -30, W + 60, H + 60); g.filter = 'none';
    glow(g, 300, 760, 520, '#ffb060', .55);
    const [gc, gg] = layer();
    withCam(gg, { x: 0, y: -500, z: .75 }, 1, () => drawChar(gg, { who: 'paoloSea', x: 60, y: 300, s: 1500, ex: 'soft', pose: 'down', shadow: false }));
    gg.save(); gg.globalCompositeOperation = 'source-atop'; gg.fillStyle = 'rgba(150,80,40,.45)'; gg.fillRect(0, 0, W, H); gg.restore();
    g.save(); g.globalAlpha = .22; g.filter = 'blur(2px)'; g.drawImage(gc, 0, 0); g.restore();
    const [cc, cg] = layer();
    withCam(cg, { x: 0, y: -300, z: 1 }, 1, () => {
      drawChar(cg, { who: 'migo', x: 0, y: 470, s: 1250, ex: 'sad', fx: ['tear1'], look: .2, pose: 'hug' });
      cg.save(); cg.translate(0, 40); rect(cg, -300, -150, 600, 300, '#c9a46a', INK, 10, 10); cg.beginPath(); cg.moveTo(-300, -90); cg.lineTo(300, -90); cg.strokeStyle = INK; cg.lineWidth = 7; cg.stroke(); text(cg, 'PAO', 0, 30, 90, '#5a3a1e', { w: 900 }); cg.restore();
      drawPaperBoat(cg, -130, -110, 3.4);
    });
    cg.save(); cg.globalCompositeOperation = 'source-atop'; cg.fillStyle = 'rgba(255,150,60,.13)'; cg.fillRect(0, 0, W, H); cg.restore();
    g.drawImage(cc, 0, 0);
    phoneUI(g, 800, 1060, 200, .14, voice(1, 9));
    ring(g, 800, 920, 3, '255,225,170', -Math.PI * .8, -Math.PI * .2);
  },
  // 3 · Paolo recording in the cabin (left, blue) / Jessa and Migo listening at home (right, warm)
  async 3(g) {
    const L = await scene({ set: 'cabin', o: {}, cam: { x: 520, y: -380, z: 1.6 }, vignette: .4, chars: [
      { who: 'paoloSea', x: 520, y: 260, s: 700, ex: 'smile', pose: 'phoneFace', hold: 'phone2', look: .3 }], lights: (g) => glow(g, 540, -150, 300, '#bcd8ff', .55) });
    const R = await scene({ set: 'bahay', o: { night: true }, cam: { x: 470, y: -360, z: 1.4 }, vignette: .4, chars: [
      { who: 'migo', x: 560, y: -80, s: 380, ex: 'sad', legs: 'sit', look: -1 }, { who: 'jessa', x: 330, y: -80, s: 620, ex: 'cry', legs: 'sit', pose: 'phoneFace', hold: 'phone2', look: -.3 }],
      lights: (g) => glow(g, 330, -300, 280, '#ffd7a0', .5) });
    const edge = (y) => 540 + (y - 960) * .08;
    g.save(); g.beginPath(); g.moveTo(0, 0); g.lineTo(edge(0), 0); g.lineTo(edge(H), H); g.lineTo(0, H); g.closePath(); g.clip();
    g.filter = 'saturate(.8) hue-rotate(-8deg)'; g.drawImage(L, 300, 0, 780, H, 0, 0, 780, H); g.filter = 'none';
    g.fillStyle = 'rgba(40,70,140,.22)'; g.fillRect(0, 0, W, H); g.restore();
    g.save(); g.beginPath(); g.moveTo(edge(0), 0); g.lineTo(W, 0); g.lineTo(W, H); g.lineTo(edge(H), H); g.closePath(); g.clip();
    g.drawImage(R, 160, 0, 920, H, 460, 0, 920, H);
    g.fillStyle = 'rgba(255,150,60,.14)'; g.fillRect(0, 0, W, H); g.restore();
    g.beginPath(); g.moveTo(edge(0), 0); g.lineTo(edge(H), H); g.strokeStyle = '#fbf7f0'; g.lineWidth = 8; g.stroke();
    // glowing waveform bridging the two worlds
    g.save(); g.globalCompositeOperation = 'lighter'; glow(g, 540, 1460, 420, '#ffd9a0', .35);
    for (let i = 0; i < 52; i++) { const x = 70 + i * 18.5, h = 14 + Math.abs(Math.sin(i * 1.3) * Math.cos(i * .37)) * 120; g.fillStyle = `rgba(255,236,200,${.55 + .4 * Math.sin(i / 52 * Math.PI)})`; g.beginPath(); g.roundRect(x, 1460 - h / 2, 10, h, 5); g.fill(); }
    g.restore();
    // voice bubble at the seam
    g.save(); g.shadowColor = 'rgba(0,0,0,.5)'; g.shadowBlur = 30; rect(g, 330, 1300, 420, 86, '#2f6fd6', null, 0, 43); g.restore();
    circ(g, 380, 1343, 26, '#fff'); g.beginPath(); g.moveTo(372, 1330); g.lineTo(372, 1356); g.lineTo(394, 1343); g.closePath(); g.fillStyle = '#2f6fd6'; g.fill();
    for (let i = 0; i < 16; i++) { const h = 10 + Math.abs(Math.sin(i * 1.9)) * 36; rect(g, 425 + i * 15, 1343 - h / 2, 8, h, '#fff', null, 0, 4); }
    text(g, '0:42', 705, 1343, 30, '#fff', { w: 800 });
    rect(g, 60, 250, 150, 56, 'rgba(0,0,0,.45)', null, 0, 28); circ(g, 94, 278, 13, '#e74c3c'); text(g, 'REC', 118, 279, 28, '#fff', { w: 900, align: 'left' });
  },
};
(async () => {
  await document.fonts.ready;
  const g = document.getElementById('c').getContext('2d');
  await POSTERS[v](g);
  const w = document.getElementById('w').getContext('2d');
  for (let i = 0; i < 46; i++) { const h = 10 + Math.abs(Math.sin(i * 1.7) * Math.cos(i * .45)) * 56; w.globalAlpha = i < 30 ? 1 : .35; w.fillStyle = STYLE.wave; w.beginPath(); w.roundRect(540 - 46 * 9 + i * 18, 40 - h / 2, 9, h, 4); w.fill(); }
  window.DONE = true;
})().catch(e => { document.title = 'ERR ' + e.message; window.DONE = 'err'; });
