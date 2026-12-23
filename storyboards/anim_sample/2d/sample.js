// 10-second motion sample: richer character acting on top of the usual engine.
// Gab sobs (shoulders shake, head bobs, tears fall), wipes his eyes, takes a deep breath and looks up as morning light comes in;
// Lola walks in, he turns with a laugh-cry, they hug and sway while warm dust rises.
import { W, H, POSES } from './gfx.js';
import { renderShot } from './main.js';
const cl = (v, a = 0, b = 1) => Math.min(b, Math.max(a, v));
const ease = t => { t = cl(t); return t < .5 ? 2 * t * t : 1 - (-2 * t + 2) ** 2 / 2; };
const seg = (s, a, b) => ease((s - a) / (b - a));
const lerp = (a, b, t) => a + (b - a) * t;
const lerpPose = (p, q, t) => ({ l: p.l.map((v, i) => [lerp(v[0], q.l[i][0], t), lerp(v[1], q.l[i][1], t)]), r: p.r.map((v, i) => [lerp(v[0], q.r[i][0], t), lerp(v[1], q.r[i][1], t)]) });
const P = POSES, WIPE = { l: P.down.l, r: [[40, 15], [-30, -108]] }, WIPE2 = { l: P.down.l, r: [[40, 15], [-10, -100]] };
const HUGL = { l: [[-20, 40], [70, 30]], r: [[30, 40], [120, 20]] };          // Gab reaching around Lola (to his right)
const HUGR = { l: [[-30, 40], [-120, 20]], r: [[20, 40], [-70, 30]] };        // Lola reaching around Gab (to her left)
const PATR = { l: [[-30, 40], [-120, 0]], r: [[20, 40], [-70, 30]] };
// adult head geometry (see drawChar): head centre y = -422 (units), eyes ±34, +10 below centre; k = s / 525
const head = (c) => { const k = c.s / 525; return { x: c.x + (c.headDx || 0) * k, y: c.y + (-422 + (c.headDy || 0)) * k, k }; };
function tears(g, c, s0, s1, sec) {     // drops leave both eyes, slide down the cheek, then fall
  if (sec < s0 || sec > s1 + 1) return; const h = head(c);
  for (let i = 0; i < 16; i++) {
    const born = s0 + i * .2, age = sec - born; if (age < 0 || age > 1.1 || born > s1) continue;
    const side = i % 2 ? 1 : -1, x0 = h.x + side * (34 + (c.look || 0) * 12) * h.k, y0 = h.y + 30 * h.k;
    const y = y0 + (age < .35 ? age * 90 : 31 + (age - .35) ** 2 * 1500) * h.k, x = x0 + side * age * 10 * h.k;
    g.save(); g.globalAlpha = cl(1.2 - age); g.fillStyle = '#9fd6ff'; g.strokeStyle = 'rgba(40,90,140,.8)'; g.lineWidth = 2 * h.k;
    g.beginPath(); g.moveTo(x, y - 12 * h.k); g.quadraticCurveTo(x + 7 * h.k, y + 2 * h.k, x, y + 6 * h.k); g.quadraticCurveTo(x - 7 * h.k, y + 2 * h.k, x, y - 12 * h.k); g.fill(); g.stroke(); g.restore();
  }
}
function frameSh(sec) {
  const warm = seg(sec, 3.4, 6.5);
  // --- Gab ---
  const sob = sec < 3.4 ? 1 - seg(sec, 2.8, 3.4) : 0, sobW = Math.abs(Math.sin(sec * 7.5));
  let pose = P.handsMouth, ex = 'sob';
  if (sec > 1.9) pose = lerpPose(P.handsMouth, WIPE, seg(sec, 1.9, 2.4));
  if (sec > 2.4) pose = lerpPose(WIPE, WIPE2, (Math.sin((sec - 2.4) * 14) + 1) / 2);       // rubbing the eye
  if (sec > 2.9) pose = lerpPose(WIPE2, P.down, seg(sec, 2.9, 3.4));
  if (sec > 1.9) ex = 'closedSad';
  if (sec > 3.9) ex = 'hopeful';
  if (sec > 6.2) { ex = 'laughcry'; pose = lerpPose(P.down, HUGL, seg(sec, 6.9, 7.7)); }
  const breath = seg(sec, 3.4, 4.3) - seg(sec, 4.4, 5.2);                                 // deep inhale then exhale
  const gx = lerp(-170, -95, seg(sec, 6.9, 7.8)), sway = sec > 7.8 ? Math.sin((sec - 7.8) * 2.6) * .03 : 0;
  const gab = { who: 'gabA', x: gx, y: 0, s: 900, ex, pose, shadow: true, armsFront: sec < 3.3, z: 5,
    look: lerp(0, .55, seg(sec, 5.6, 6.3)),
    headRot: lerp(-.07, .07, seg(sec, 3.6, 4.6)) * (1 - seg(sec, 5.6, 6.3)) + (sec > 6.9 ? .1 * seg(sec, 6.9, 7.8) : 0),
    headDy: sob * (10 + sobW * 9) - breath * 8, rot: .08 * seg(sec, 6.9, 7.8) + sway };
  gab._breath = sob * sobW * .022 + breath * .045 + Math.sin(sec * 2.2) * .008;
  // --- Lola: walks in with a little bounce, then hugs and pats his back ---
  const walk = seg(sec, 4.9, 6.7), lx = lerp(1000, 250, walk) - 80 * seg(sec, 6.9, 7.8), moving = sec > 4.9 && sec < 6.7;
  const step = Math.floor(sec * 6) % 2;
  let lpose = P.down; if (sec > 6.9) lpose = lerpPose(P.down, HUGR, seg(sec, 6.9, 7.7)); if (sec > 8.2) lpose = lerpPose(HUGR, PATR, (Math.sin((sec - 8.2) * 9) + 1) / 2 * .8);
  const lola = { who: 'lolaP', x: lx, y: 0, s: 790, ex: sec > 6.2 ? 'laughcry' : 'soft', pose: lpose, legs: moving && step ? 'walk' : 'stand', flip: false,
    look: -.5, headRot: -.08 * seg(sec, 6.9, 7.8), rot: -.09 * seg(sec, 6.9, 7.8) - sway, headDy: moving ? (step ? -6 : 4) : 0 };
  lola.y -= moving && !step ? 8 : 0; lola._breath = Math.sin(sec * 2.2 + 1) * .008;
  // camera: push in on the sob, ride up with the breath, pan to the two of them, ease back on the hug
  const cam = { x: lerp(lerp(-170, -150, seg(sec, 0, 3.4)), 40, seg(sec, 5.2, 7.2)), y: lerp(-470, -500, seg(sec, 3.4, 4.6)), z: lerp(lerp(lerp(1.3, 1.5, seg(sec, 0, 3.4)), 1.25, seg(sec, 5.0, 7.2)), 1.15, seg(sec, 7.6, 10)) };
  if (sec < 2.4) { cam.x += Math.sin(sec * 23) * 2; cam.y += Math.sin(sec * 19) * 2; }
  return {
    set: 'salaFam', cam, chars: [gab, lola].filter(c => c.x < 900 || c === gab),
    extra: (g) => tears(g, gab, 0, 3.0, sec),
    overlay: (g) => {
      // night-blue at the start, golden morning light streaming from the upper right as he looks up
      g.save(); g.globalCompositeOperation = 'multiply'; g.fillStyle = `rgba(80,100,170,${.55 * (1 - warm)})`; g.fillRect(0, 0, W, H); g.restore();
      g.save(); g.globalCompositeOperation = 'lighter';
      const gr = g.createRadialGradient(W * .95, H * .08, 20, W * .95, H * .08, H * .9); gr.addColorStop(0, `rgba(255,200,120,${.55 * warm})`); gr.addColorStop(.5, `rgba(255,150,60,${.18 * warm})`); gr.addColorStop(1, 'rgba(0,0,0,0)');
      g.fillStyle = gr; g.fillRect(0, 0, W, H);
      for (let i = 0; i < 4; i++) { g.save(); g.translate(W * .98, -40); g.rotate(.62 + i * .13); g.fillStyle = `rgba(255,220,160,${.07 * warm})`; g.fillRect(0, -30 - i * 10, H * 1.6, 60 + i * 25); g.restore(); }
      // warm dust motes drifting up
      for (let i = 0; i < 46; i++) { const sd = (i * 97.13) % 1, x = ((i * 233) % W) + Math.sin(sec * .8 + i) * 30, y = H - ((sec * (40 + sd * 70) + i * 211) % (H + 200)), r = 3 + sd * 7;
        const a = warm * (.25 + .35 * Math.abs(Math.sin(sec * 1.5 + i))); const b = g.createRadialGradient(x, y, 0, x, y, r * 3); b.addColorStop(0, `rgba(255,230,170,${a})`); b.addColorStop(1, 'rgba(255,200,120,0)'); g.fillStyle = b; g.beginPath(); g.arc(x, y, r * 3, 0, 7); g.fill(); }
      g.restore();
    },
    vignette: lerp(.75, .5, warm),
  };
}
window.frame = async (sec) => { const g = document.getElementById('c').getContext('2d'); await renderShot(g, frameSh(sec)); return g.canvas.toDataURL('image/jpeg', .92); };
(async () => { await document.fonts.load('800 40px Inter'); window.DONE = true; })();
