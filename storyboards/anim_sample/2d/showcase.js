// 20-second camera showcase for emotional / inspiring videos. Each beat demonstrates one camera trick (label at the bottom):
// 1 flying camera (drone)  2 crash zoom + dutch  3 rack focus  4 parallax truck / orbit  5 dolly zoom (vertigo)  6 whip pan
// 7 low-angle hero + crane up  8 pull-back reveal.
import { W, H, POSES } from './gfx.js';
import { renderShot } from './main.js';
const cl = (v, a = 0, b = 1) => Math.min(b, Math.max(a, v));
const ease = t => { t = cl(t); return t < .5 ? 2 * t * t : 1 - (-2 * t + 2) ** 2 / 2; };
const eOut = t => 1 - (1 - cl(t)) ** 3;
const seg = (s, a, b) => ease((s - a) / (b - a));
const lerp = (a, b, t) => a + (b - a) * t;
const lerpPose = (p, q, t) => ({ l: p.l.map((v, i) => [lerp(v[0], q.l[i][0], t), lerp(v[1], q.l[i][1], t)]), r: p.r.map((v, i) => [lerp(v[0], q.r[i][0], t), lerp(v[1], q.r[i][1], t)]) });
const P = POSES, WIPE = { l: P.down.l, r: [[40, 15], [-30, -108]] }, WIPE2 = { l: P.down.l, r: [[40, 15], [-10, -100]] };
const BLINK = new Set(['neutral', 'sad', 'hopeful', 'stunned', 'soft', 'smile']);
const blink = (c, sec, ph = 0) => { if ((sec + ph) % 3.1 < .1 && BLINK.has(c.ex)) c.ex = 'closed'; return c; };
const off = document.createElement('canvas'); off.width = W; off.height = H; const og = off.getContext('2d');
const off2 = document.createElement('canvas'); off2.width = W; off2.height = H; const og2 = off2.getContext('2d');
const gab = (o) => ({ who: 'gabA', x: 0, y: 0, s: 900, ex: 'neutral', pose: P.down, ...o });

// ---- beats: each returns a shot (set, cam, chars, overlay...) for local time u (0..1) and absolute sec ----
const B = [
  { t: [0, 3.0], label: 'FLYING CAMERA (drone)', f: (u, s) => ({ set: 'rooftop',
      cam: { x: lerp(650, -20, ease(u)), y: lerp(-1700, -430, ease(u)), z: lerp(.45, 1.35, ease(u)), r: lerp(-.06, 0, ease(u)) },
      chars: [blink(gab({ ex: 'sad', headRot: -.05 }), s)] }) },
  { t: [3.0, 4.6], label: 'CRASH ZOOM + DUTCH ANGLE', f: (u, s) => { const k = eOut(u / .18); const sh = Math.max(0, 1 - u) * 6;
      return { set: 'rooftop', cam: { x: -20 + Math.sin(s * 31) * sh, y: lerp(-430, -690, k) + Math.sin(s * 27) * sh, z: lerp(1.35, 2.9, k), r: lerp(0, .07, k) },
        chars: [gab({ ex: 'stunned', headDy: -6 * k })] }; } },
  { t: [4.6, 7.2], label: 'RACK FOCUS (sulat → mukha)', post: 'rack', f: (u, s) => ({ set: 'rooftop', _focus: seg(u, .35, .7),
      cam: { x: -40, y: -470, z: lerp(1.9, 2.15, u) }, chars: [blink(gab({ ex: u > .55 ? 'cry' : 'sad', headRot: lerp(-.03, -.08, u) }), s)], _sec: s }) },
  { t: [7.2, 9.6], label: 'PARALLAX TRUCK / ORBIT', post: 'posts', f: (u, s) => {
      let pose = lerpPose(P.down, WIPE, seg(u, 0, .25)); if (u > .25) pose = lerpPose(WIPE, WIPE2, (Math.sin((u - .25) * 2.4 * 14) + 1) / 2); if (u > .7) pose = lerpPose(WIPE2, P.down, seg(u, .7, .95));
      return { set: 'rooftop', _u: u, cam: { x: lerp(-380, 340, ease(u)), y: -460, z: 1.55, r: lerp(.03, -.03, u) },
        chars: [gab({ ex: u > .25 && u < .8 ? 'closedSad' : 'sad', pose, armsFront: u < .9, headRot: -.05 + .05 * u })] }; } },
  { t: [9.6, 12.0], label: 'DOLLY ZOOM (vertigo)', f: (u, s) => { const z = lerp(.9, 2.2, ease(u)); const sz = 1250 / z;
      return { set: 'rooftop', cam: { x: 0, y: -sz * .62, z }, chars: [gab({ s: sz, ex: u > .6 ? 'hopeful' : 'stunned', headRot: lerp(-.04, .06, seg(u, .5, 1)) })] }; } },
  { t: [12.0, 12.6], label: 'WHIP PAN', post: 'whip', f: (u, s) => u < .5
      ? { set: 'rooftop', cam: { x: lerp(0, 2200, ease(u * 2)), y: -1250 / 2.2 * .62, z: 2.2 }, chars: [gab({ s: 1250 / 2.2, ex: 'hopeful' })] }
      : { set: 'dagat', cam: { x: lerp(-2200, 0, ease((u - .5) * 2)), y: -300, z: 1.25 }, chars: [gab({ ex: 'hopeful' })] } },
  { t: [12.6, 15.8], label: 'LOW ANGLE HERO + CRANE UP', post: 'rays', f: (u, s) => ({ set: 'dagat',
      cam: { x: lerp(60, 0, u), y: lerp(-260, -560, ease(u)), z: lerp(1.6, 1.3, ease(u)), r: lerp(-.03, 0, u) },
      chars: [blink(gab({ ex: u > .4 ? 'smile' : 'hopeful', pose: lerpPose(P.down, P.reachUp, seg(u, .35, .8)), headRot: lerp(.06, .1, u), y: 40, s: 1050 }), s)], _u: u }) },
  { t: [15.8, 20.0], label: 'PULL-BACK REVEAL', post: 'rays', f: (u, s) => { const w = seg(u, 0, .45), step = Math.floor(s * 6) % 2, moving = u < .45;
      return { set: 'dagat', cam: { x: lerp(-60, 120, ease(u)), y: lerp(-470, -900, ease(u)), z: lerp(1.5, .72, ease(u)) },
        chars: [gab({ ex: 'laughcry', x: -60, pose: lerpPose(P.reachUp, P.hug, seg(u, .4, .6)), rot: .08 * seg(u, .45, .6) }),
          { who: 'lolaP', x: lerp(900, 120, w) - 40 * seg(u, .45, .6), y: moving && !step ? -8 : 0, s: 790, ex: 'laughcry', legs: moving && step ? 'walk' : 'stand', look: -.5,
            pose: lerpPose(P.down, { l: [[-30, 40], [-120, 20]], r: [[20, 40], [-70, 30]] }, seg(u, .45, .6)), rot: -.08 * seg(u, .45, .6), headDy: moving ? (step ? -6 : 4) : 0 }],
        _u: .6 + .4 * u, _end: u }; } },
];
function shotAt(sec) { const b = B.find(b => sec >= b.t[0] && sec < b.t[1]) || B[B.length - 1]; const u = cl((sec - b.t[0]) / (b.t[1] - b.t[0])); const sh = b.f(u, sec);
  for (const c of sh.chars) c._breath = c._breath ?? Math.sin(sec * 2.2 + c.x * .01) * .01; return { b, u, sh }; }
function label(g, txt, n, a) { g.save(); g.globalAlpha = a; g.font = '900 46px Inter'; g.textAlign = 'center'; const w = g.measureText(txt).width + 80;
  g.fillStyle = 'rgba(10,15,30,.72)'; g.beginPath(); g.roundRect(W / 2 - w / 2, H - 260, w, 86, 43); g.fill(); g.fillStyle = '#ffd54a'; g.fillText(`${n} · ${txt}`, W / 2, H - 202); g.restore(); }
function letter(g) { g.save(); g.translate(250, 1560); g.rotate(-.12); g.fillStyle = '#fbf5e6'; g.strokeStyle = '#3a2a1a'; g.lineWidth = 8; g.beginPath(); g.roundRect(-260, -300, 520, 620, 18); g.fill(); g.stroke();
  g.fillStyle = '#3a2a1a'; g.font = 'italic 800 54px Inter'; g.fillText('Para kay Gab,', -210, -200); g.fillStyle = 'rgba(58,42,26,.55)';
  for (let i = 0; i < 7; i++) g.fillRect(-210, -120 + i * 60, 420 - (i % 3) * 70, 10); g.fillStyle = '#c0392b'; g.font = '800 50px Inter'; g.fillText('— Lola ♥', 20, 280); g.restore(); }
window.frame = async (sec) => {
  const g = document.getElementById('c').getContext('2d'); const { b, u, sh } = shotAt(sec);
  if (b.post === 'whip') {                // motion-blurred whip between the two scenes
    await renderShot(og, sh); g.clearRect(0, 0, W, H); const sp = Math.sin(Math.PI * u) * 90;
    for (let i = 0; i < 10; i++) { g.globalAlpha = i ? .14 : 1; g.drawImage(off, (i - 5) * sp, 0); } g.globalAlpha = 1;
  } else if (b.post === 'rack') {         // focus moves from the letter in the foreground to his face
    await renderShot(og, sh); const f = sh._focus;
    g.save(); g.filter = `blur(${(1 - f) * 14}px)`; g.drawImage(off, 0, 0); g.restore();
    og2.clearRect(0, 0, W, H); letter(og2); g.save(); g.filter = `blur(${f * 16}px)`; g.translate(-60 * f, 120 * f); g.drawImage(off2, 0, 0); g.restore();
  } else {
    await renderShot(g, sh);
    if (b.post === 'posts') {             // near foreground railing posts pass fast: sells the orbit / truck
      const x0 = -sh._u * 2600; g.save(); g.filter = 'blur(10px)'; g.fillStyle = 'rgba(20,12,10,.9)';
      for (let i = 0; i < 6; i++) { const x = ((x0 + i * 620) % (W + 700) + W + 700) % (W + 700) - 300; g.fillRect(x, 0, 120, H); } g.fillRect(0, H - 220, W, 220); g.restore();
    }
    if (b.post === 'rays') {              // sun rays + lens flare grow with the hope
      const k = sh._u ?? .5; g.save(); g.globalCompositeOperation = 'lighter';
      for (let i = 0; i < 7; i++) { g.save(); g.translate(W * .5, H * .42); g.rotate(-1.9 + i * .55 + sec * .03); g.fillStyle = `rgba(255,210,140,${.05 + .05 * k})`; g.beginPath(); g.moveTo(0, 0); g.lineTo(1900, -90); g.lineTo(1900, 90); g.closePath(); g.fill(); g.restore(); }
      const fx = W * .5, fy = H * .42; for (const [d, r, a] of [[0, 260, .35], [.5, 70, .25], [.9, 120, .15], [1.3, 40, .3]]) { const x = fx + (W / 2 - fx) * d + 120 * d, y = fy + (H * .75 - fy) * d;
        const gr = g.createRadialGradient(x, y, 0, x, y, r); gr.addColorStop(0, `rgba(255,220,160,${a * k})`); gr.addColorStop(1, 'rgba(255,180,90,0)'); g.fillStyle = gr; g.beginPath(); g.arc(x, y, r, 0, 7); g.fill(); }
      g.restore();
    }
  }
  if (sec < .5) { g.fillStyle = `rgba(0,0,0,${1 - sec / .5})`; g.fillRect(0, 0, W, H); }
  if (sh._end > .75) { g.fillStyle = `rgba(0,0,0,${(sh._end - .75) / .25})`; g.fillRect(0, 0, W, H); }
  const n = B.indexOf(b) + 1, lu = (sec - b.t[0]); label(g, b.label, n, cl(lu / .2) * (sh._end > .8 ? 0 : 1));
  return g.canvas.toDataURL('image/jpeg', .9);
};
(async () => { await document.fonts.load('900 40px Inter'); await document.fonts.load('italic 800 40px Inter'); window.DONE = true; })();
