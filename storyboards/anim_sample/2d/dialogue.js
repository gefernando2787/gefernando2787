// 20-second dialogue test with full acting (no voice yet: lines are subtitled; re-time to the mp3 later).
// Paolo runs in with his board-exam result, Mama's joy turns to tears for Papa, Paolo comforts her, they hug and laugh.
import { W, H, POSES } from './gfx.js';
import { renderShot } from './main.js';
const cl = (v, a = 0, b = 1) => Math.min(b, Math.max(a, v));
const ease = t => { t = cl(t); return t < .5 ? 2 * t * t : 1 - (-2 * t + 2) ** 2 / 2; };
const lerp = (a, b, t) => a + (b - a) * t;
const REF = { x: 0, z: .8 };       // light positions are measured on stills at cam (0, y0, .8/.85); convert to world so they track the camera
const toWorld = (sx, sy, y0, z0) => [(sx - W / 2) / z0, (sy - H / 2) / z0 + y0];
const toScreen = ([wx, wy], c) => [W / 2 + (wx - c.x) * c.z, H / 2 + (wy - c.y) * c.z];
// ---- light helpers (screen space) ----
function glow(g, x, y, r, col, a) { const gr = g.createRadialGradient(x, y, 0, x, y, r); gr.addColorStop(0, `rgba(${col},${a})`); gr.addColorStop(.35, `rgba(${col},${a * .35})`); gr.addColorStop(1, `rgba(${col},0)`); g.fillStyle = gr; g.beginPath(); g.arc(x, y, r, 0, 7); g.fill(); }
function rays(g, x, y, a0, a1, n, len, col, a, sec, sway = .02) { for (let i = 0; i < n; i++) { const ang = lerp(a0, a1, n > 1 ? i / (n - 1) : .5) + Math.sin(sec * .7 + i * 1.3) * sway, w = .025 + (i % 3) * .015;
  const gr = g.createLinearGradient(x, y, x + Math.cos(ang) * len, y + Math.sin(ang) * len); gr.addColorStop(0, `rgba(${col},${a})`); gr.addColorStop(1, `rgba(${col},0)`); g.fillStyle = gr;
  g.beginPath(); g.moveTo(x, y); g.lineTo(x + Math.cos(ang - w) * len, y + Math.sin(ang - w) * len); g.lineTo(x + Math.cos(ang + w) * len, y + Math.sin(ang + w) * len); g.closePath(); g.fill(); } }
function shaft(g, pts, col, a) { const [x0, y0] = pts[0], [x2, y2] = pts[2]; const gr = g.createLinearGradient(x0, y0, x2, y2); gr.addColorStop(0, `rgba(${col},${a})`); gr.addColorStop(1, `rgba(${col},0)`); g.fillStyle = gr; g.beginPath(); pts.forEach(([x, y], i) => i ? g.lineTo(x, y) : g.moveTo(x, y)); g.closePath(); g.fill(); }
function motes(g, sec, n, col, box, a = .5, up = 25) { for (let i = 0; i < n; i++) { const r1 = (i * 0.618) % 1, r2 = (i * 0.414 + .3) % 1; const x = box[0] + r1 * box[2] + Math.sin(sec * .9 + i) * 18, y = box[1] + ((r2 * box[3] - sec * up * (.5 + r1)) % box[3] + box[3]) % box[3];
  glow(g, x, y, 5 + r2 * 9, col, a * (.4 + .6 * Math.abs(Math.sin(sec * 1.7 + i)))); } }
function grade(g, mode, col, a) { g.save(); g.globalCompositeOperation = mode; g.fillStyle = `rgba(${col},${a})`; g.fillRect(0, 0, W, H); g.restore(); }
function vgrad(g, stops) { const gr = g.createLinearGradient(0, 0, 0, H); for (const [o, c] of stops) gr.addColorStop(o, c); g.fillStyle = gr; g.fillRect(0, 0, W, H); }
const flick = (sec, i) => .82 + .1 * Math.sin(sec * 23 + i * 3) + .08 * Math.sin(sec * 41 + i * 7);

// ---- set dressing (world-anchored: measured on a still at the ref cam, then follows the camera) ----
const at = (sx, sy, s, c) => { const [x, y] = toScreen(toWorld(sx, sy, s.y0, s.z0), c); return [x, y, c.z / s.z0]; };
function plant(g, x, y, k, leaf = '#3f7a3a') { g.save(); g.translate(x, y); g.scale(k, k); g.lineWidth = 6; g.strokeStyle = '#2a1a10';
  for (let i = 0; i < 9; i++) { const a = -Math.PI / 2 + (i - 4) * .3; g.save(); g.rotate(a + Math.PI / 2); g.fillStyle = i % 2 ? leaf : '#5a9a48'; g.beginPath(); g.ellipse(0, -110, 26, 95, 0, 0, 7); g.fill(); g.stroke(); g.restore(); }
  g.fillStyle = '#b5653a'; g.beginPath(); g.moveTo(-70, -30); g.lineTo(70, -30); g.lineTo(52, 90); g.lineTo(-52, 90); g.closePath(); g.fill(); g.stroke(); g.fillStyle = '#9a5230'; g.fillRect(-78, -44, 156, 26); g.strokeRect(-78, -44, 156, 26); g.restore(); }
function pole(g, x, y, k) { g.save(); g.translate(x, y); g.scale(k, k); g.fillStyle = '#4a3528'; g.strokeStyle = '#21160f'; g.lineWidth = 6; g.fillRect(-16, -1400, 32, 1400); g.strokeRect(-16, -1400, 32, 1400);
  g.fillRect(-150, -1330, 300, 22); g.strokeRect(-150, -1330, 300, 22); for (const dx of [-130, -60, 60, 130]) { g.fillStyle = '#d9d2c4'; g.fillRect(dx - 6, -1352, 12, 22); } g.restore(); }
function wires(g, pts, sag, col = 'rgba(25,20,18,.85)', w = 4) { g.strokeStyle = col; g.lineWidth = w; for (let i = 0; i < pts.length - 1; i++) { const [a, b] = [pts[i], pts[i + 1]]; g.beginPath(); g.moveTo(a[0], a[1]); g.quadraticCurveTo((a[0] + b[0]) / 2, (a[1] + b[1]) / 2 + sag, b[0], b[1]); g.stroke(); } }
function bulbs(g, a, b, sag, n, col, sec, size = 1) { wires(g, [a, b], sag, 'rgba(20,16,14,.9)', 3 * size); g.save(); g.globalCompositeOperation = 'lighter';
  for (let i = 1; i < n; i++) { const t = i / n, x = lerp(a[0], b[0], t), y = lerp(a[1], b[1], t) + sag * 2 * t * (1 - t) * 2 * .5 * 2 / 2 * 2 * .5; const tw = .75 + .25 * Math.sin(sec * 2.6 + i * 1.9);
    glow(g, x, y + 10 * size, 70 * size, col, .55 * tw); glow(g, x, y + 10 * size, 16 * size, '255,250,225', .95 * tw); } g.restore(); }
function cloud(g, x, y, k, a = .9) { g.save(); g.globalAlpha = a; g.fillStyle = '#fffaf2'; for (const [dx, dy, r] of [[0, 0, 70], [70, -25, 85], [150, 0, 70], [75, 25, 70]]) { g.beginPath(); g.arc(x + dx * k, y + dy * k, r * k, 0, 7); g.fill(); } g.restore(); }
function dapple(g, sec, y0) { g.save(); g.globalCompositeOperation = 'multiply'; for (let i = 0; i < 26; i++) { const x = (i * 191) % W + Math.sin(sec * .8 + i) * 12, y = y0 + (i * 83) % (H - y0), r = 40 + (i % 5) * 22;
  g.fillStyle = 'rgba(120,100,140,.28)'; g.beginPath(); g.ellipse(x, y, r * 1.6, r * .5, 0, 0, 7); g.fill(); } g.restore(); }
function parol(g, x, y, r, col, sec, i) { g.save(); g.translate(x, y + Math.sin(sec * 1.3 + i) * 6); g.rotate(Math.sin(sec * .9 + i) * .05);
  g.save(); g.globalCompositeOperation = 'lighter'; glow(g, 0, 0, r * 3.2, col, .45 * flick(sec, i + 5)); g.restore();
  g.beginPath(); for (let k = 0; k < 10; k++) { const a = -Math.PI / 2 + k * Math.PI / 5, rr = k % 2 ? r * .45 : r; g.lineTo(Math.cos(a) * rr, Math.sin(a) * rr); } g.closePath();
  const gr = g.createRadialGradient(0, 0, 0, 0, 0, r); gr.addColorStop(0, '#fffbe6'); gr.addColorStop(.5, `rgb(${col})`); gr.addColorStop(1, `rgba(${col},.9)`); g.fillStyle = gr; g.fill(); g.lineWidth = r * .06; g.strokeStyle = '#5a2a10'; g.stroke();
  g.beginPath(); g.arc(0, 0, r * 1.05, 0, 7); g.lineWidth = r * .05; g.strokeStyle = 'rgba(255,240,200,.8)'; g.stroke();
  for (const dx of [-.3, 0, .3]) { g.strokeStyle = `rgb(${col})`; g.lineWidth = r * .05; g.beginPath(); g.moveTo(dx * r, r * .55); g.quadraticCurveTo(dx * r + Math.sin(sec * 2 + dx * 9) * 8, r * 1.2, dx * r * 1.3, r * 1.9); g.stroke(); }
  g.strokeStyle = 'rgba(30,20,15,.9)'; g.lineWidth = 3; g.beginPath(); g.moveTo(0, -r); g.lineTo(0, -r - 400); g.stroke(); g.restore(); }
function lamp(g, x, y, k, sec) { g.save(); g.translate(x, y); g.scale(k, k); g.save(); g.globalCompositeOperation = 'lighter'; glow(g, 0, -150, 520, '255,190,110', .55); shaft(g, [[-70, -120], [70, -120], [260, 120], [-260, 120]], '255,210,150', .3); g.restore();
  g.fillStyle = '#8a6448'; g.strokeStyle = '#21160f'; g.lineWidth = 6; g.fillRect(-120, 8, 240, 230); g.strokeRect(-120, 8, 240, 230); g.strokeRect(-100, 60, 200, 70); g.strokeRect(-100, 150, 200, 70); g.fillStyle = '#d4ac0d'; g.fillRect(-12, 90, 24, 10); g.fillRect(-12, 180, 24, 10);
  g.fillStyle = '#6a4a3a'; g.strokeStyle = '#21160f'; g.lineWidth = 6; g.fillRect(-10, -120, 20, 120); g.fillRect(-55, -10, 110, 18); g.strokeRect(-55, -10, 110, 18);
  g.fillStyle = '#ffe2a8'; g.beginPath(); g.moveTo(-50, -230); g.lineTo(50, -230); g.lineTo(85, -120); g.lineTo(-85, -120); g.closePath(); g.fill(); g.stroke(); g.restore(); }
// ---- global polish: bloom, floor contact shading, depth ----
const small = document.createElement('canvas'); small.width = W / 4; small.height = H / 4; const sg = small.getContext('2d');
function polish(g, floorY = .78) {
  sg.filter = 'brightness(.85) contrast(2.2) blur(3px)'; sg.clearRect(0, 0, small.width, small.height); sg.drawImage(g.canvas, 0, 0, small.width, small.height); sg.filter = 'none';
  g.save(); g.globalCompositeOperation = 'screen'; g.globalAlpha = .32; g.filter = 'blur(10px)'; g.drawImage(small, 0, 0, W, H); g.restore();
  g.save(); g.globalCompositeOperation = 'multiply'; vgrad(g, [[0, 'rgba(255,255,255,1)'], [floorY - .02, 'rgba(255,255,255,1)'], [floorY + .015, 'rgba(150,130,160,1)'], [floorY + .08, 'rgba(235,225,235,1)'], [1, 'rgba(160,140,170,1)']]); g.restore();
  g.save(); const v = g.createRadialGradient(W / 2, H * .45, H * .3, W / 2, H * .5, H * .78); v.addColorStop(0, 'rgba(0,0,0,0)'); v.addColorStop(1, 'rgba(20,10,30,.45)'); g.fillStyle = v; g.fillRect(0, 0, W, H); g.restore();
}

const P = POSES, seg = (s, a, b) => ease((s - a) / (b - a)), eOut = t => 1 - (1 - cl(t)) ** 3;
const lerpPose = (p, q, t) => ({ l: p.l.map((v, i) => [lerp(v[0], q.l[i][0], t), lerp(v[1], q.l[i][1], t)]), r: p.r.map((v, i) => [lerp(v[0], q.r[i][0], t), lerp(v[1], q.r[i][1], t)]) });
const PHONEUP = { l: P.waveBoth.l, r: [[55, -20], [60, -120]] };
const HUGL = { l: [[-20, 40], [70, 30]], r: [[30, 40], [120, 20]] }, HUGR = { l: [[-30, 40], [-120, 20]], r: [[20, 40], [-70, 30]] };
const PHOTO = { l: [[-10, 60], [45, 15]], r: [[10, 60], [-45, 15]] };
// lines: [start, end, speaker, text]
const LINES = [[.3, 3.0, 'PAOLO', 'Ma! Ma! Pumasa ako! Engineer na po ako!'], [3.2, 6.0, 'MAMA', 'Talaga, anak? Diyos ko… salamat!'],
  [6.3, 8.8, 'PAOLO', 'Pero Ma… bakit po kayo umiiyak?'], [9.1, 12.0, 'MAMA', 'Kasi… sana nandito ang Papa mo.'],
  [12.4, 15.4, 'PAOLO', 'Ma… nandito pa rin siya. Nararamdaman ko.'], [15.7, 19.3, 'PAOLO', 'Kaya hindi na tayo iiyak, ha? Kakain tayo sa labas ngayon!']];
const speaking = (who, sec) => LINES.some(([a, b, w]) => w === who && sec > a && sec < b);
const talk = (who, sec, open, closed) => speaking(who, sec) && Math.floor(sec * 8.5 + (who === 'MAMA' ? .5 : 0)) % 3 !== 0 ? open : closed;

function tears(g, c, s0, s1, sec) { if (sec < s0 || sec > s1 + 1) return; const k = c.s / 525, hx = c.x + (c.headDx || 0) * k, hy = c.y + (-422 + (c.headDy || 0)) * k;
  for (let i = 0; i < 18; i++) { const born = s0 + i * .2, age = sec - born; if (age < 0 || age > 1.1 || born > s1) continue; const side = i % 2 ? 1 : -1, x = hx + side * (34 + (c.look || 0) * 12) * k + side * age * 10 * k, y = hy + 30 * k + (age < .35 ? age * 90 : 31 + (age - .35) ** 2 * 1500) * k;
    g.save(); g.globalAlpha = cl(1.2 - age); g.fillStyle = '#9fd6ff'; g.strokeStyle = 'rgba(40,90,140,.8)'; g.lineWidth = 2 * k; g.beginPath(); g.moveTo(x, y - 12 * k); g.quadraticCurveTo(x + 7 * k, y + 2 * k, x, y + 6 * k); g.quadraticCurveTo(x - 7 * k, y + 2 * k, x, y - 12 * k); g.fill(); g.stroke(); g.restore(); } }
function frameSh(sec) {
  // ---- Paolo ----
  const run = seg(sec, 0, 1.1), step = Math.floor(sec * 7) % 2, moving = sec < 1.1;
  let pex = talk('PAOLO', sec, 'happy', 'smile'), ppose = lerpPose(P.down, PHONEUP, seg(sec, .9, 1.4)), phold = 'phone';
  if (sec > 1.5 && sec < 3.0) ppose = lerpPose(PHONEUP, P.waveBoth, (Math.sin(sec * 12) + 1) / 2 * .5);           // bouncing with joy
  if (sec > 3.0) { ppose = lerpPose(PHONEUP, P.down, seg(sec, 3.0, 3.6)); }
  if (sec > 6.2) { pex = talk('PAOLO', sec, 'worried', 'sad'); ppose = lerpPose(P.down, P.reach, seg(sec, 6.4, 7.2)); phold = sec < 6.4 ? 'phone' : null; }
  if (sec > 12.2) { pex = talk('PAOLO', sec, 'soft', 'soft'); ppose = lerpPose(P.reach, P.pat, seg(sec, 12.2, 12.8)); }
  if (sec > 15.6) { pex = sec < 17.2 ? talk('PAOLO', sec, 'laughcry', 'hopeful') : 'laughcry'; ppose = lerpPose(P.pat, HUGL, seg(sec, 16.6, 17.3)); }
  const px = lerp(-760, -230, eOut(run)) + 70 * seg(sec, 16.6, 17.4), hop = sec > 1.5 && sec < 3.0 ? Math.abs(Math.sin(sec * 9)) * 26 : 0;
  const paolo = { who: 'gabA', x: px, y: (moving && !step ? -10 : 0) - hop, s: 880, ex: pex, pose: ppose, hold: phold, legs: moving && step ? 'run' : 'stand',
    look: sec > 3 ? .45 : .2, headRot: sec > 12.2 && sec < 15.6 ? .08 * seg(sec, 12.2, 12.8) : sec > 6.2 && sec < 9 ? .06 : 0, rot: .07 * seg(sec, 16.6, 17.4), z: 6 };
  paolo._breath = Math.sin(sec * 2.4) * .01 + (sec > 17.4 ? Math.abs(Math.sin(sec * 6)) * .015 : 0);
  // ---- Mama ----
  let mex = sec < 3.3 ? 'shock' : talk('MAMA', sec, 'laughcry', 'laughcry'), mpose = P.down, marmsF = false, mhold = null;
  if (sec > 3.2 && sec < 5.0) { mpose = lerpPose(P.down, P.handsMouth, seg(sec, 3.2, 3.6)); marmsF = true; }
  if (sec > 5.0 && sec < 6.4) { mpose = lerpPose(P.handsMouth, P.pray, seg(sec, 5.0, 5.4)); }
  if (sec > 6.2) { mex = 'cry'; mpose = lerpPose(P.pray, PHOTO, seg(sec, 7.6, 8.4)); mhold = sec > 8.0 ? 'photo' : null; }
  if (sec > 9.0) mex = talk('MAMA', sec, 'sob', 'cry');
  if (sec > 12.2) mex = 'closedSad';
  if (sec > 14.4) mex = 'hopeful';
  if (sec > 15.6) { mex = 'laughcry'; mpose = lerpPose(PHOTO, HUGR, seg(sec, 16.6, 17.3)); mhold = sec < 16.8 ? 'photo' : null; }
  const sob = sec > 9 && sec < 12.4 ? Math.abs(Math.sin(sec * 7.5)) : 0;
  const mama = { who: 'lolaPMid', x: 230 - 60 * seg(sec, 16.6, 17.4), y: 0, s: 800, ex: mex, pose: mpose, armsFront: marmsF, hold: mhold, look: -.45,
    headRot: sec > 9 && sec < 12.4 ? -.07 : sec > 12.2 && sec < 15.6 ? -.04 : -.09 * seg(sec, 16.6, 17.4), headDy: sob * 12 + (sec > 3.2 && sec < 3.6 ? -10 * Math.sin((sec - 3.2) / .4 * Math.PI) : 0),
    rot: -.08 * seg(sec, 16.6, 17.4), z: 5 };
  mama._breath = sob * .02 + Math.sin(sec * 2.2 + 1) * .01 + (sec > 17.4 ? Math.abs(Math.sin(sec * 6 + 1)) * .015 : 0);
  if (sec > 4.7 && sec < 6.0) mama.headDy -= Math.abs(Math.sin(sec * 6)) * 8;   // nodding "salamat"
  // ---- camera: hook push + crash zoom on "Pumasa ako!", cut-ins per speaker, dolly in on the tears, pull back on the hug ----
  // WIDE coverage: whole bodies and the kitchen stay in frame; emphasis comes from slow drifts, not tight close-ups
  let cam;
  if (sec < 3.1) { const k = eOut((sec - 1.2) / .3); cam = { x: lerp(-420, -150, seg(sec, 0, 1.2)), y: lerp(-560, -600, k), z: lerp(lerp(.72, .86, seg(sec, 0, 1.2)), 1.0, k), r: .015 * k };
    if (sec > 1.2) { const sh = Math.max(0, 1 - (sec - 1.2) * 1.6) * 5; cam.x += Math.sin(sec * 31) * sh; cam.y += Math.sin(sec * 27) * sh; } }   // small bump on "Pumasa ako!"
  else if (sec < 6.2) cam = { x: lerp(60, 110, seg(sec, 3.1, 6.2)), y: -600, z: lerp(1.0, 1.08, seg(sec, 3.1, 6.2)) };          // leans to Mama
  else if (sec < 9.0) cam = { x: lerp(0, -30, seg(sec, 6.2, 9)), y: -570, z: lerp(.92, .96, seg(sec, 6.2, 9)) };               // wide two-shot
  else if (sec < 12.3) cam = { x: lerp(130, 160, seg(sec, 9, 12.3)), y: lerp(-660, -680, seg(sec, 9, 12.3)), z: lerp(.98, 1.08, seg(sec, 9, 12.3)) }; // gentle dolly toward her
  else if (sec < 15.6) cam = { x: lerp(-40, 0, seg(sec, 12.3, 15.6)), y: -670, z: lerp(1.04, .98, seg(sec, 12.3, 15.6)) };
  else cam = { x: 0, y: lerp(-590, -680, seg(sec, 16.3, 20)), z: lerp(1.0, .74, seg(sec, 16.3, 20)) };                         // pull back to the whole room
  const warm = sec < 9 ? .75 : sec < 12.3 ? .3 : seg(sec, 12.3, 15.5) * .75 + .25;
  return { set: 'kusinaJ', cam, chars: [paolo, mama], extra: (g) => { tears(g, mama, 3.6, 6.0, sec); tears(g, mama, 9.0, 12.3, sec); tears(g, paolo, 16.0, 18.5, sec); tears(g, paolo, 13.4, 15.4, sec); }, _warm: warm, vignette: .5 };
}
const S0 = { y0: -650, z0: .85 };
function lightLayer(g, c, sec, warm) {
  grade(g, 'soft-light', '255,236,200', .35 * warm); if (warm < .5) grade(g, 'multiply', '150,160,210', (.5 - warm) * .6);
  const [wx, wy] = at(160, 280, S0, c), [lx, ly] = at(640, 90, S0, c), k = c.z / .85;
  g.save(); g.globalCompositeOperation = 'lighter';
  shaft(g, [[wx - 70 * k, wy - 110 * k], [wx + 80 * k, wy - 80 * k], [wx + 760 * k, wy + 980 * k], [wx + 260 * k, wy + 1080 * k]], '255,226,160', .3 * warm);
  glow(g, wx, wy, 330 * k, '255,230,170', .4 * warm); glow(g, lx, ly + 40 * k, 170 * k, '255,214,140', .3);
  motes(g, sec, 30, '255,236,190', [0, 0, W, H], .35 * warm, 12); g.restore();
}
function subtitle(g, sec) { const L = LINES.find(([a, b]) => sec > a - .05 && sec < b + .25); if (!L) return; const [a, b, who, txt] = L, al = cl((sec - a) / .15) * cl((b + .25 - sec) / .2);
  g.save(); g.globalAlpha = al; g.textAlign = 'center'; g.font = '900 64px Inter'; const words = txt.split(' '); const lines = []; let cur = '';
  for (const w of words) { const t = cur ? cur + ' ' + w : w; if (g.measureText(t).width > 900) { lines.push(cur); cur = w; } else cur = t; } lines.push(cur);
  const y0 = 1480; g.font = '900 40px Inter'; const tw = g.measureText(who).width + 44; g.fillStyle = who === 'MAMA' ? '#e8577a' : '#1E8BFE'; g.beginPath(); g.roundRect(W / 2 - tw / 2, y0 - 70, tw, 56, 28); g.fill(); g.fillStyle = '#fff'; g.fillText(who, W / 2, y0 - 28);
  g.font = '900 64px Inter'; g.lineJoin = 'round'; lines.forEach((l, i) => { const y = y0 + 50 + i * 78; g.lineWidth = 14; g.strokeStyle = 'rgba(10,10,20,.9)'; g.strokeText(l, W / 2, y); g.fillStyle = '#fff'; g.fillText(l, W / 2, y); }); g.restore(); }
function logo(g) { g.save(); g.fillStyle = '#ffd54a'; g.fillRect(30, 73, 20, 174 * .5); g.font = '400 84px Bebas, Inter'; g.fillStyle = '#fff'; g.textAlign = 'left'; g.shadowColor = 'rgba(0,0,0,.6)'; g.shadowBlur = 10; g.font = '900 54px Inter'; g.fillText('KWENTONGPAGONG', 70, 136); g.restore(); }
window.frame = async (sec) => { const g = document.getElementById('c').getContext('2d'); const sh = frameSh(sec); await renderShot(g, sh); lightLayer(g, sh.cam, sec, sh._warm); polish(g, .74);
  if (sec < .35) { g.fillStyle = `rgba(0,0,0,${1 - sec / .35})`; g.fillRect(0, 0, W, H); } if (sec > 19.3) { g.fillStyle = `rgba(0,0,0,${(sec - 19.3) / .7})`; g.fillRect(0, 0, W, H); }
  return g.canvas.toDataURL('image/jpeg', .9); };
(async () => { await document.fonts.load('900 40px Inter'); window.DONE = true; })();
