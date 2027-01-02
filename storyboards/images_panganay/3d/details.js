// Set dressing: extra props, clutter and background layers added on top of each set in world.js.
// Kept out of every shot's camera path (see shots.js). Called from main.js right after SETS[set]().
import * as THREE from 'three';
import { box, cyl, sph, plane, M, B, TX, rng, glowSprite, bulb, svgImage } from './world.js';
import { charSVG, CAST } from './chars.js';

const V = (...a) => new THREE.Vector3(...a);
const HALF = Math.PI / 2;

// ---------- small builders ----------
function rod(p, a, b, r, mat, seg = 8, cast = true) {
  const A = V(...a), Bv = V(...b), len = A.distanceTo(Bv);
  const m = new THREE.Mesh(new THREE.CylinderGeometry(r, r, len, seg), mat);
  m.position.copy(A).add(Bv).multiplyScalar(.5); m.quaternion.setFromUnitVectors(V(0, 1, 0), Bv.clone().sub(A).normalize());
  m.castShadow = cast; m.receiveShadow = true; p.add(m); return m;
}
function sagCurve(a, b, sag) { const A = V(...a), Bv = V(...b), mid = A.clone().add(Bv).multiplyScalar(.5); mid.y -= sag * 2; return new THREE.QuadraticBezierCurve3(A, mid, Bv); }
function wire(p, a, b, sag = .3, r = .01, color = '#111') { const m = new THREE.Mesh(new THREE.TubeGeometry(sagCurve(a, b, sag), 24, r, 5), M(color, { rough: .6 })); m.castShadow = false; p.add(m); return m; }
function fairy(p, a, b, sag, n, on = 1, cols = ['#ffd27a', '#ffb347', '#fff0c0']) {
  wire(p, a, b, sag, .005, '#222'); const c = sagCurve(a, b, sag);
  for (let i = 1; i < n; i++) { const q = c.getPoint(i / n), col = cols[i % cols.length];
    sph(p, .018, B(new THREE.Color(col).multiplyScalar(on ? 3 : .6), { toneMapped: false }), q.x, q.y - .02, q.z, { cast: false, seg: 8 });
    if (on) glowSprite(p, col, .32, q.x, q.y - .02, q.z, .5 * on); }
}
const tex = (w, h, draw) => TX.label(w, h, draw);
function sign(p, w, h, tw, th, draw, x, y, z, ry = 0, o = {}) {
  const t = tex(tw, th, draw);
  const mat = o.basic ? new THREE.MeshBasicMaterial({ map: t, toneMapped: !o.glow, color: new THREE.Color(1, 1, 1).multiplyScalar(o.k ?? 1), transparent: !!o.alpha, alphaTest: o.alpha ? .4 : 0 })
    : M('#fff', { map: t, rough: o.rough ?? .7, transparent: !!o.alpha });
  if (o.alpha && !o.basic) mat.alphaTest = .4;
  const m = plane(p, w, h, mat, x, y, z, { ry, cast: !!o.cast }); return m;
}
function decal(p, w, h, x, y, z, ry = 0, rx, col = 'rgba(40,25,10,1)', a = .35, seed = 1) { // stains / water marks
  const t = tex(256, 256, (g) => { const r = rng(seed); for (let i = 0; i < 7; i++) { const cx = 60 + r() * 136, cy = 40 + r() * 120, rr = 30 + r() * 70; const gr = g.createRadialGradient(cx, cy, 0, cx, cy, rr); gr.addColorStop(0, col.replace(/1\)$/, a + ')')); gr.addColorStop(1, 'rgba(0,0,0,0)'); g.fillStyle = gr; g.fillRect(0, 0, 256, 256); } for (let i = 0; i < 6; i++) { g.strokeStyle = col.replace(/1\)$/, (a * .7) + ')'); g.lineWidth = 2 + r() * 4; const x0 = 40 + r() * 176; g.beginPath(); g.moveTo(x0, 120); g.lineTo(x0 + (r() - .5) * 10, 200 + r() * 50); g.stroke(); } });
  return plane(p, w, h, M('#fff', { map: t, transparent: true, depthWrite: false }), x, y, z, { ry, rx, recv: true });
}
function monobloc(p, x, z, ry = 0, col = '#f2f2ee', y = 0) {
  const g = new THREE.Group(); g.position.set(x, y, z); g.rotation.y = ry; p.add(g); const m = M(col, { rough: .35 });
  box(g, .46, .04, .44, m, 0, .42, 0); const back = box(g, .46, .42, .035, m, 0, .5, -.22, { rx: -.12 });
  for (const [dx, dz] of [[-.2, -.18], [.2, -.18], [-.2, .18], [.2, .18]]) rod(g, [dx, .43, dz], [dx * 1.18, 0, dz * 1.2], .018, m);
  box(g, .04, .03, .4, m, -.23, .62, 0); box(g, .04, .03, .4, m, .23, .62, 0); return g;
}
function crate(p, x, y, z, col, ry = 0) {
  const t = tex(128, 96, (g) => { g.fillStyle = col; g.fillRect(0, 0, 128, 96); g.fillStyle = 'rgba(0,0,0,.55)'; for (let i = 0; i < 5; i++) for (let j = 0; j < 3; j++) g.fillRect(10 + i * 23, 14 + j * 26, 14, 16); g.fillStyle = 'rgba(255,255,255,.15)'; g.fillRect(0, 0, 128, 8); });
  return box(p, .5, .3, .36, M('#fff', { map: t, rough: .4 }), x, y, z, { ry });
}
function pot(p, x, z, s = 1, leaf = '#3f6f3a', flower, y = 0) {
  cyl(p, .16 * s, .12 * s, .26 * s, M('#a0522d', { rough: .9 }), x, y, z, 14); cyl(p, .17 * s, .17 * s, .03 * s, M('#8b4513'), x, y + .26 * s, z, 14);
  const r = rng(Math.floor(x * 31 + z * 17 + 99));
  for (let i = 0; i < 5; i++) sph(p, (.11 + r() * .06) * s, M(leaf, { map: TX.grass([1, 1]) }), x + (r() - .5) * .18 * s, y + (.36 + r() * .18) * s, z + (r() - .5) * .18 * s, { seg: 8 });
  if (flower) for (let i = 0; i < 4; i++) sph(p, .04 * s, M(flower, { rough: .5 }), x + (r() - .5) * .25 * s, y + (.48 + r() * .14) * s, z + (r() - .5) * .25 * s, { seg: 8 });
}
function coconut(p, x, z, h = 8, lean = .6, ry = 0) {
  const g = new THREE.Group(); g.position.set(x, 0, z); g.rotation.y = ry; p.add(g);
  const trunk = M('#7a6550', { map: TX.planks([1, 6], '#7a6550', false, 3) }); let prev = [0, 0, 0];
  for (let i = 1; i <= 8; i++) { const t = i / 8, pt = [Math.sin(t * 1.3) * lean * t * 2, t * h, 0]; rod(g, prev, pt, .2 - t * .07, trunk, 8); prev = pt; }
  const top = new THREE.Group(); top.position.set(...prev); g.add(top);
  const leaf = M('#4a7a34', { map: TX.grass([1, 1]), side: THREE.DoubleSide });
  for (let i = 0; i < 9; i++) { const piv = new THREE.Group(); piv.rotation.y = i / 9 * Math.PI * 2; top.add(piv); const f = new THREE.Mesh(new THREE.SphereGeometry(1, 12, 6), leaf); f.scale.set(1.7, .05, .32); f.position.set(1.4, -.35, 0); f.rotation.z = -.42 - (i % 3) * .12; f.castShadow = true; piv.add(f); }
  for (let i = 0; i < 4; i++) sph(top, .15, M('#5a3d1e'), Math.cos(i * 1.6) * .22, -.25, Math.sin(i * 1.6) * .22, { seg: 10 });
}
function banana(p, x, z, s = 1) {
  cyl(p, .08 * s, .12 * s, 1.4 * s, M('#6f8a3a'), x, 0, z, 8); const leaf = M('#5f9a3a', { side: THREE.DoubleSide, map: TX.grass([1, 1]) });
  for (let i = 0; i < 6; i++) { const piv = new THREE.Group(); piv.position.set(x, 1.4 * s, z); piv.rotation.y = i; p.add(piv); const f = new THREE.Mesh(new THREE.SphereGeometry(1, 10, 6), leaf); f.scale.set(.9 * s, .03, .25 * s); f.position.set(.75 * s, .1, 0); f.rotation.z = .35 - (i % 2) * .5; f.castShadow = true; piv.add(f); }
}
function marker(g, text, x, y, size = 28, col = '#1b1b1b', rot = -.04) { g.save(); g.translate(x, y); g.rotate(rot); g.fillStyle = col; g.font = `900 ${size}px "Comic Sans MS", "Marker Felt", Inter`; g.fillText(text, 0, 0); g.restore(); }
function balikbayan(p, x, y, z, ry = 0, label = 'CARLA S. — BATANGAS', s = 1, open = false) {
  const t = tex(256, 256, (g) => { g.fillStyle = '#b8895a'; g.fillRect(0, 0, 256, 256); const r = rng(label.length); for (let i = 0; i < 300; i++) { g.fillStyle = `rgba(90,60,30,${r() * .15})`; g.fillRect(r() * 256, r() * 256, 2 + r() * 6, 1); } g.fillStyle = '#d8c79a'; g.globalAlpha = .85; g.fillRect(0, 112, 256, 30); g.fillRect(113, 0, 30, 256); g.globalAlpha = 1; marker(g, label.split(' — ')[0], 18, 70, 30, '#1b2a6b'); marker(g, label.split(' — ')[1] || '', 30, 196, 30, '#b3261e'); g.strokeStyle = '#1b2a6b'; g.lineWidth = 3; g.strokeRect(8, 8, 240, 240); });
  const m = M('#fff', { map: t, rough: .9 }); const h = open ? .45 : .55;
  const b = box(p, .55 * s, h * s, .55 * s, m, x, y, z, { ry });
  if (open) { const g = new THREE.Group(); g.position.set(x, y + h * s, z); g.rotation.y = ry; p.add(g);
    for (const [dx, dz, rz, rx] of [[-.3, 0, .9, 0], [.3, 0, -.9, 0]]) { const f = box(g, .02, .26 * s, .53 * s, m, dx * s, -.02, dz, { rz }); }
    const r = rng(5); const items = ['#c0392b', '#f1c40f', '#2e86c1', '#8e44ad', '#e67e22', '#27ae60'];
    for (let i = 0; i < 7; i++) { const c = items[i % 6]; if (i % 2) cyl(g, .04, .04, .12, M(c, { rough: .3 }), (r() - .5) * .35, -.1, (r() - .5) * .35, 12); else box(g, .14, .06, .09, M(c, { rough: .4 }), (r() - .5) * .3, -.08, (r() - .5) * .3, { ry: r() * 3 }); }
  }
  return b;
}
function chicken(p, x, z, ry = 0, col = '#f4f1ea') {
  const g = new THREE.Group(); g.position.set(x, 0, z); g.rotation.y = ry; p.add(g); const m = M(col, { rough: .9 });
  sph(g, .12, m, 0, .2, 0, { sx: 1.25, sy: .9, sz: .9, seg: 12 }); sph(g, .065, m, .13, .32, 0, { seg: 10 }); sph(g, .05, m, -.14, .27, 0, { sx: .8, sy: 1.4, sz: .8, seg: 8 });
  sph(g, .03, M('#d42a2a'), .14, .39, 0, { sx: 1.3, sy: .7, sz: .5, seg: 8 }); const beak = new THREE.Mesh(new THREE.ConeGeometry(.018, .05, 6), M('#e8a33a')); beak.rotation.z = -HALF; beak.position.set(.2, .32, 0); g.add(beak);
  for (const dz of [-.04, .04]) rod(g, [0, .1, dz], [.01, 0, dz], .008, M('#e8a33a'), 4);
}
function fan(p, x, z, ry = 0, col = '#e9eef2', h = 1.15) { // stand fan
  const g = new THREE.Group(); g.position.set(x, 0, z); g.rotation.y = ry; p.add(g); const m = M(col, { rough: .4 });
  cyl(g, .17, .19, .05, m, 0, 0, 0, 20); cyl(g, .018, .018, h, M('#cfd5da', { metal: .7, rough: .3 }), 0, .05, 0, 8); box(g, .1, .14, .14, m, 0, h - .05, -.04);
  const cage = new THREE.Mesh(new THREE.TorusGeometry(.2, .008, 6, 32), M('#cfd5da', { metal: .6, rough: .3 })); cage.position.set(0, h + .12, .08); g.add(cage);
  for (let i = 0; i < 12; i++) rod(g, [0, h + .12, .1], [Math.cos(i / 12 * 6.283) * .2, h + .12 + Math.sin(i / 12 * 6.283) * .2, .08], .003, M('#cfd5da', { metal: .6 }), 3, false);
  for (let i = 0; i < 3; i++) { const b = new THREE.Mesh(new THREE.SphereGeometry(.09, 10, 6), M('#7fb3d5', { transparent: true, opacity: .8, rough: .3 })); b.scale.set(1, .35, .1); const a = i / 3 * 6.283; b.position.set(Math.cos(a) * .09, h + .12 + Math.sin(a) * .09, .06); b.rotation.z = a; g.add(b); }
  cyl(g, .03, .03, .04, M('#2e86c1'), 0, h + .12, .1, 12, { rx: HALF });
}
function slippers(p, x, z, ry = 0, col = '#2e86c1') { const g = new THREE.Group(); g.position.set(x, 0, z); g.rotation.y = ry; p.add(g);
  for (const dx of [-.07, .07]) { sph(g, .055, M(col, { rough: .6 }), dx, .008, 0, { sx: 1, sy: .12, sz: 2.1, seg: 12 }); const st = new THREE.Mesh(new THREE.TorusGeometry(.035, .006, 4, 12, Math.PI), M('#fff')); st.position.set(dx, .012, -.02); st.rotation.x = -HALF * .2; g.add(st); } }
async function framed(p, w, h, draw, x, y, z, ry = 0, frame = '#5a3a22') {
  const cw = 200, ch = Math.round(200 * h / w); const c = document.createElement('canvas'); c.width = cw; c.height = ch; const g = c.getContext('2d'); await draw(g, cw, ch);
  g.strokeStyle = frame; g.lineWidth = 16; g.strokeRect(0, 0, cw, ch); g.strokeStyle = '#f2e6c8'; g.lineWidth = 4; g.strokeRect(12, 12, cw - 24, ch - 24);
  const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; const m = plane(p, w, h, M('#fff', { map: t, rough: .45 }), x, y, z, { ry });
  const fb = box(p, w + .02, h + .02, .015, M(frame), 0, 0, 0, { cast: false }); fb.position.copy(m.position); fb.rotation.y = ry; fb.translateZ(-.009); fb.position.y = y; return m;
}
async function portrait(g, w, h, who, o, bg = ['#7fa6d6', '#2c4a7a'], cap = false) {
  const gr = g.createLinearGradient(0, 0, 0, h); gr.addColorStop(0, bg[0]); gr.addColorStop(1, bg[1]); g.fillStyle = gr; g.fillRect(0, 0, w, h);
  const img = await svgImage(charSVG(CAST[who], o)); const s = w / 200 * 1.05; g.drawImage(img, (w - 200 * s) / 2, h * .12, 200 * s, 400 * s);
  if (cap) { const hx = w / 2, hy = h * .12 + 22 * s; g.fillStyle = '#111'; g.beginPath(); g.moveTo(hx - 70 * s, hy); g.lineTo(hx, hy - 22 * s); g.lineTo(hx + 70 * s, hy); g.lineTo(hx, hy + 20 * s); g.closePath(); g.fill(); g.fillRect(hx - 38 * s, hy, 76 * s, 22 * s); g.strokeStyle = '#f1c40f'; g.lineWidth = 3; g.beginPath(); g.moveTo(hx, hy); g.lineTo(hx + 60 * s, hy + 40 * s); g.stroke(); }
}
function grills(p, x, y, z, w, h, col = '#2b2b2b') { // window rejas
  const m = M(col, { metal: .5, rough: .5 }); for (let i = 0; i <= 6; i++) box(p, .015, h, .015, m, x - w / 2 + i * w / 6, y - h / 2, z, { cast: false });
  for (const yy of [-h / 2 + .02, 0, h / 2 - .02]) box(p, w, .015, .015, m, x, y + yy, z, { cast: false });
  for (let i = 0; i < 6; i++) { const t = new THREE.Mesh(new THREE.TorusGeometry(w / 14, .006, 4, 16), m); t.position.set(x - w / 2 + (i + .5) * w / 6, y + h / 4, z); p.add(t); }
}
function lightPanel(p, w, d, x, y, z, k = 2) { plane(p, w, d, B(new THREE.Color('#ffffff').multiplyScalar(k), { toneMapped: false }), x, y, z, { rx: HALF, recv: false }); }

// ---------- per-set dressing ----------
export const DETAILS = {
  async rooftop(scene, o) {
    const dawn = !!o.dawn; const on = dawn ? 0 : 1;
    // floor: expansion joints, puddles, drain, stains
    const joint = M('#3d3f44', { rough: 1 });
    for (let x = -6; x <= 6; x += 2) plane(scene, .025, 13.6, joint, x, .002, 0.8, { rx: -HALF });
    for (let z = -5; z <= 6; z += 2) plane(scene, 13.6, .025, joint, 0, .002, z, { rx: -HALF });
    const wet = new THREE.MeshStandardMaterial({ color: dawn ? '#5a4a60' : '#0b1222', roughness: .04, metalness: .5, transparent: true, opacity: .8 });
    for (const [x, z, sx, sz] of [[1.4, -.2, .9, .45], [-1.7, -3.3, 1.2, .6], [2.6, -1.9, .6, .4], [-.8, .9, .5, .3]]) { const m = new THREE.Mesh(new THREE.CircleGeometry(1, 28), wet); m.rotation.x = -HALF; m.scale.set(sx, sz, 1); m.position.set(x, .004, z); m.receiveShadow = true; scene.add(m); }
    for (const [x, z, s] of [[-2.6, -1.0, 2], [2.0, -4.6, 3], [4.6, -2.2, 4], [-4.6, -4.4, 5]]) decal(scene, 1.4, 1.4, x, .003, z, 0, -HALF, 'rgba(30,25,20,1)', .4, s);
    const grate = tex(64, 64, (g) => { g.fillStyle = '#333'; g.fillRect(0, 0, 64, 64); g.fillStyle = '#111'; for (let i = 0; i < 6; i++) g.fillRect(6 + i * 9, 6, 5, 52); });
    plane(scene, .35, .35, M('#fff', { map: grate, metal: .6, rough: .4 }), 1.5, .004, -5.6, { rx: -HALF });
    // pipes & conduits along the parapet
    rod(scene, [-6.8, .12, -5.72], [6.8, .12, -5.72], .055, M('#d9d6cc', { rough: .5 }), 12);
    rod(scene, [-6.8, .3, -5.78], [6.8, .3, -5.78], .03, M('#c86a2a', { rough: .5 }), 8);
    for (let x = -6; x <= 6; x += 1.5) box(scene, .04, .1, .08, M('#777', { metal: .5 }), x, .06, -5.72);
    // AC condensate pipes + AC grille detail
    for (const x of [-3.4, -2.3]) { rod(scene, [x + .35, .2, -5.0], [x + .35, .2, -4.3], .015, M('#eee'), 6); }
    // turbine roof vent
    cyl(scene, .18, .18, .5, M('#aab3bb', { metal: .7, rough: .35 }), 5.2, 0, -5.2, 16); sph(scene, .26, M('#c9d0d6', { metal: .8, rough: .3, map: TX.corrugated([4, 1], '#c9d0d6', false) }), 5.2, .68, -5.2, { sy: .8 });
    // potted plants & crates along the parapet
    pot(scene, -.6, -5.55, 1.1, '#3f6f3a', '#e74c3c'); pot(scene, .2, -5.55, .9, '#4f7f3a'); pot(scene, 1.1, -5.55, 1.2, '#2f5f2a', '#f4d03f'); pot(scene, 4.0, -5.55, 1, '#3f6f3a', '#ff7fb0'); pot(scene, -4.4, -5.55, 1.3);
    crate(scene, 4.8, 0, -1.2, '#c0392b', .2); crate(scene, 4.8, .3, -1.2, '#2e86c1', .1); crate(scene, 5.35, 0, -1.0, '#27ae60', -.2);
    // tea break corner: monobloc chairs, plastic table, mug, ashtray
    monobloc(scene, -.4, -4.5, .5); monobloc(scene, .6, -4.7, -.4, '#e8e4d8');
    cyl(scene, .35, .35, .03, M('#f2f2ee', { rough: .35 }), .1, .68, -4.9, 20); cyl(scene, .03, .03, .68, M('#f2f2ee'), .1, 0, -4.9, 8);
    cyl(scene, .04, .035, .09, M('#c0392b', { rough: .4 }), .0, .71, -4.85, 12); cyl(scene, .06, .05, .025, M('#8a9aa6', { metal: .6, rough: .3 }), .25, .71, -4.95, 12);
    // bucket, mop, broom near the tank
    cyl(scene, .15, .12, .3, M('#2e86c1', { rough: .4 }), 2.2, 0, -2.9, 16); rod(scene, [2.35, 0, -3.1], [2.55, 1.3, -3.35], .015, M('#c9a77a'), 6);
    rod(scene, [1.9, 0, -3.3], [1.8, 1.2, -3.5], .014, M('#e67e22'), 6); box(scene, .3, .12, .06, M('#d4ac0d'), 1.9, 0, -3.3);
    // slippers left by the stair hut, broken chair, rolled hose
    slippers(scene, -3.8, .7, .3, '#e74c3c');
    const hose = new THREE.Mesh(new THREE.TorusGeometry(.22, .025, 8, 24), M('#27ae60', { rough: .5 })); hose.rotation.x = -HALF; hose.position.set(5.6, .03, -3.0); hose.castShadow = true; scene.add(hose);
    // satellite dish + TV antenna on the stair hut
    const dish = new THREE.Mesh(new THREE.SphereGeometry(.38, 20, 10, 0, Math.PI * 2, 0, .9), M('#e8e8e6', { rough: .4, side: THREE.DoubleSide })); dish.position.set(-5.7, 3.05, 1.1); dish.rotation.set(-1.9, 0, .4); dish.castShadow = true; scene.add(dish);
    rod(scene, [-5.7, 2.6, 1.1], [-5.7, 2.95, 1.1], .03, M('#999'), 6);
    rod(scene, [-4.6, 2.6, 2.3], [-4.6, 4.1, 2.3], .02, M('#888', { metal: .6 }), 6); for (let i = 0; i < 4; i++) rod(scene, [-4.9 + i * .05, 3.6 + i * .15, 2.3], [-4.3 - i * .05, 3.6 + i * .15, 2.3], .008, M('#888', { metal: .6 }), 4);
    wire(scene, [-4.6, 3.0, 2.3], [-4.3, 2.0, .5], .1, .006);
    // electrical box + cables on the hut wall
    box(scene, .3, .4, .1, M('#7d858e', { metal: .4, rough: .5 }), -3.95, 1.3, 1.0); wire(scene, [-3.95, 1.7, 1.0], [-3.95, 2.55, 1.0], .02, .008); wire(scene, [-3.95, 1.5, 1.05], [-1.2, 1.0, -5.75], .4, .007);
    // warm fairy lights: parapet + over the laundry line
    fairy(scene, [-6.8, 1.35, -5.85], [0, 1.35, -5.85], .12, 22, on); fairy(scene, [0, 1.35, -5.85], [6.8, 1.35, -5.85], .12, 22, on);
    fairy(scene, [-4.2, 2.5, .45], [3.2, 2.55, -3.6], .35, 28, on);
    if (on) { for (const x of [-4, 0, 4]) { const l = new THREE.PointLight('#ffb35c', .6, 3, 2); l.position.set(x, 1.3, -5.6); scene.add(l); } }
    // wall grime & signage on parapet
    for (const [x, s] of [[-5.5, 11], [-2, 12], [2.8, 13], [5.8, 14]]) decal(scene, 1.6, .9, x, .5, -5.84, 0, undefined, 'rgba(25,20,15,1)', .45, s);
    sign(scene, .5, .35, 128, 90, (g) => { g.fillStyle = '#f4d03f'; g.fillRect(0, 0, 128, 90); g.fillStyle = '#111'; g.font = '900 22px Inter'; g.fillText('⚠ NO', 30, 38); g.fillText('ENTRY', 26, 70); }, 6.84, .75, -2.5, -HALF);
    // --- city layers ---
    const r = rng(41);
    for (let i = 0; i < 26; i++) { // midground blocks with lit windows + rooftop tanks
      const w = 6 + r() * 8, d = 6 + r() * 6, h = 5 + r() * 16, x = (r() - .5) * 140, z = -38 - r() * 40;
      const wt = TX.windows(Math.floor(r() * 999), .45 + r() * .3); wt.repeat.set(Math.max(1, w / 6), Math.max(1, h / 10));
      box(scene, w, h, d, new THREE.MeshStandardMaterial({ color: '#141a29', roughness: 1, emissive: '#ffffff', emissiveMap: wt, emissiveIntensity: dawn ? .22 : 1.15 }), x, 0, z, { cast: false, recv: false });
      if (r() > .4) cyl(scene, .9, .9, 1.4, M('#2a3040'), x + (r() - .5) * w * .5, h, z, 10, { cast: false });
      if (r() > .7) { rod(scene, [x, h, z], [x, h + 5, z], .08, M('#222'), 4, false); glowSprite(scene, '#ff4a4a', 1.6, x, h + 5, z, on ? .9 : .4); }
    }
    // billboard (story-relevant ad) on a midground roof
    sign(scene, 9, 4, 512, 228, (g) => { const gr = g.createLinearGradient(0, 0, 512, 0); gr.addColorStop(0, '#c0392b'); gr.addColorStop(1, '#f39c12'); g.fillStyle = gr; g.fillRect(0, 0, 512, 228); g.fillStyle = '#fff'; g.font = '900 64px Inter'; g.fillText('PADALA NA!', 30, 92); g.font = '700 34px Inter'; g.fillText('Send money home • 0% fee', 32, 150); g.fillStyle = '#ffe680'; g.beginPath(); g.arc(450, 60, 34, 0, 7); g.fill(); g.fillStyle = '#c0392b'; g.font = '900 40px Inter'; g.fillText('₱', 437, 75); }, -26, 24, -52, .25, { basic: true, glow: !dawn, k: dawn ? .8 : 1.5 });
    box(scene, 9.3, .3, .3, M('#222'), -26, 21.8, -52.2, { ry: .25, cast: false }); for (const dx of [-3, 3]) rod(scene, [-26 + dx, 14, -52.4], [-26 + dx, 22, -52.4], .12, M('#222'), 4, false);
    // construction crane silhouette
    const cm = M('#202634'); box(scene, 1.2, 70, 1.2, cm, 46, 0, -120, { cast: false }); box(scene, 40, 1, 1, cm, 56, 70, -120, { cast: false }); box(scene, 3, 3, 3, cm, 40, 68, -120, { cast: false }); rod(scene, [46, 74, -120], [70, 71, -120], .15, cm, 4, false); rod(scene, [46, 74, -120], [38, 71, -120], .15, cm, 4, false); glowSprite(scene, '#ff3a3a', 6, 46, 75, -120, on ? 1 : .4);
    // highway light streak far away
    const hp = []; for (let i = 0; i < 260; i++) hp.push(-220 + i * 1.7 + r() * .8, .6 + r() * .4, -150 - i * .05);
    const hg = new THREE.BufferGeometry(); hg.setAttribute('position', new THREE.Float32BufferAttribute(hp, 3)); scene.add(new THREE.Points(hg, new THREE.PointsMaterial({ color: dawn ? '#b07050' : '#ffb04a', size: 2, sizeAttenuation: false, fog: false, transparent: true, opacity: .8 })));
    if (!dawn) { // a plane's blinking lights
      glowSprite(scene, '#ff5050', 2.5, 30, 95, -260, .9); glowSprite(scene, '#ffffff', 2.2, 33, 95.3, -260, .9); }
  },

  async dorm(scene, o) {
    const W = 2.5, D = 3, H = 2.8;
    // baseboards + grime
    const base = M('#5d6d70', { rough: .6 }); box(scene, 5, .08, .02, base, 0, 0, -D + .01); box(scene, .02, .08, 6, base, -W + .01, 0, 0); box(scene, .02, .08, 6, base, W - .01, 0, 0);
    decal(scene, 1.6, 1.0, -.9, 2.3, -2.99, 0, undefined, 'rgba(40,35,20,1)', .3, 21); decal(scene, 1.2, .9, W - .01, 2.3, .6, -HALF, undefined, 'rgba(40,35,20,1)', .3, 22);
    // ceiling fluorescent fixture (dim) + split-type aircon
    box(scene, .14, .05, 1.3, M('#e8ecef'), 0, H - .05, -.4, { cast: false }); plane(scene, .08, 1.2, B(new THREE.Color('#dfefff').multiplyScalar(o.tube ?? .7)), 0, H - .056, -.4, { rx: HALF });
    box(scene, .9, .28, .22, M('#f2f4f5', { rough: .35 }), -.2, 2.25, -2.89); box(scene, .8, .02, .02, M('#9aa3ad'), -.2, 2.27, -2.77); glowSprite(scene, '#5aff7a', .05, .15, 2.32, -2.77, .9);
    rod(scene, [.25, 2.3, -2.97], [.25, 0.08, -2.97], .012, M('#e0e0e0'), 6);
    // Carla's wall beside her lower bunk: taped photos, Sto. Niño card, kid drawing, rosary, power strip
    const wx = -W + .006, ry = HALF;
    await framed(scene, .22, .17, (g, w, h) => portrait(g, w, h, 'nanay', { ex: 'smile', pose: 'hands' }, ['#f6d58e', '#c99a5a']), wx, 1.02, -1.95, ry, '#f4ecd8');
    await framed(scene, .2, .26, (g, w, h) => portrait(g, w, h, 'miko', { ex: 'happy', pose: 'hands' }, ['#a8e6cf', '#4f9a7a']), wx, .82, -1.65, ry, '#f4ecd8');
    sign(scene, .24, .18, 160, 120, (g) => { g.fillStyle = '#fffdf5'; g.fillRect(0, 0, 160, 120); marker(g, 'ATE', 12, 40, 30, '#e74c3c', 0); marker(g, 'INGAT PO!', 10, 82, 26, '#2f80ed', 0); g.fillStyle = '#f1c40f'; g.beginPath(); g.arc(135, 30, 16, 0, 7); g.fill(); g.strokeStyle = '#27ae60'; g.lineWidth = 4; g.strokeRect(4, 4, 152, 112); }, wx, 1.12, -1.6, ry, { alpha: false });
    sign(scene, .13, .2, 96, 150, (g) => { g.fillStyle = '#c0392b'; g.fillRect(0, 0, 96, 150); g.fillStyle = '#f1c40f'; g.fillRect(6, 6, 84, 138); g.fillStyle = '#c0392b'; g.beginPath(); g.arc(48, 50, 16, 0, 7); g.fill(); g.fillRect(34, 66, 28, 56); g.fillStyle = '#f2d9b8'; g.beginPath(); g.arc(48, 50, 10, 0, 7); g.fill(); g.fillStyle = '#d4ac0d'; g.fillRect(36, 30, 24, 8); }, wx, 1.0, -1.25, ry);
    const tape = B('#fff7d0', { transparent: true, opacity: .75 }); for (const [y, z] of [[1.1, -2.05], [1.21, -1.7], [.95, -1.72], [1.12, -1.25]]) plane(scene, .06, .02, tape, wx + .002, y, z, { ry, rz: .4 });
    const beads = new THREE.Group(); scene.add(beads); for (let i = 0; i < 26; i++) { const a = i / 26 * Math.PI * 2; sph(beads, .007, M('#8b4a2b', { rough: .4 }), wx + .01, .9 + Math.cos(a) * .07, -2.25 + Math.sin(a) * .045, { cast: false, seg: 6 }); } box(scene, .005, .05, .03, M('#d4ac0d', { metal: .6 }), wx + .01, .78, -2.25, { cast: false });
    box(scene, .04, .05, .3, M('#f2f2f2', { rough: .4 }), wx + .02, .42, -.65); wire(scene, [wx + .03, .44, -.75], [-1.95, .6, -.95], .05, .006, '#f2f2f2'); glowSprite(scene, '#ff4040', .03, wx + .045, .45, -.52, .9);
    // hooks with hanging uniforms on the back wall
    box(scene, .5, .03, .05, M('#8a6a48'), -1.0, 1.75, -2.96); for (const [x, c] of [[-1.15, '#2457c5'], [-.88, '#f2f2ee']]) { const sh = plane(scene, .3, .62, M(c, { map: TX.fabric([1, 2], c, '#000'), side: THREE.DoubleSide }), x, 1.42, -2.93, { cast: true }); box(scene, .3, .015, .015, M('#ddd'), x, 1.72, -2.93, { cast: false }); }
    // flag, crucifix, wall clock
    sign(scene, .36, .22, 180, 110, (g) => { g.fillStyle = '#0038a8'; g.fillRect(0, 0, 180, 55); g.fillStyle = '#ce1126'; g.fillRect(0, 55, 180, 55); g.fillStyle = '#fff'; g.beginPath(); g.moveTo(0, 0); g.lineTo(80, 55); g.lineTo(0, 110); g.fill(); g.fillStyle = '#fcd116'; g.beginPath(); g.arc(26, 55, 10, 0, 7); g.fill(); }, .9, 2.05, -2.985);
    box(scene, .03, .2, .015, M('#5a3a22'), .45, 2.15, -2.99, { cast: false }); box(scene, .12, .03, .015, M('#5a3a22'), .45, 2.25, -2.99, { cast: false });
    // lockers: handles, vents, stickers, a hanging towel
    for (let i = 0; i < 3; i++) { const z = -2.7 + i * .52 + .3; box(scene, .02, .2, .03, M('#cfd5da', { metal: .8, rough: .3 }), 1.94, .95, z + .15, { cast: false }); for (let k = 0; k < 4; k++) box(scene, .01, .015, .3, M('#4d5966'), 1.945, 1.55 + k * .04, z, { cast: false }); }
    plane(scene, .22, .55, M('#e67e22', { map: TX.fabric([1, 2], '#e67e22', '#000'), side: THREE.DoubleSide }), 1.93, 1.3, -1.6, { ry: HALF, cast: true });
    sign(scene, .12, .12, 64, 64, (g) => { g.fillStyle = '#f1c40f'; g.beginPath(); g.arc(32, 32, 30, 0, 7); g.fill(); g.fillStyle = '#111'; g.beginPath(); g.arc(22, 26, 4, 0, 7); g.arc(42, 26, 4, 0, 7); g.fill(); g.lineWidth = 4; g.beginPath(); g.arc(32, 34, 14, .3, 2.8); g.stroke(); }, 1.944, 1.15, -2.35, -HALF, { alpha: true });
    // water dispenser + gallon, balikbayan boxes (one sealed, one being packed), shoe rack + slippers
    box(scene, .32, .9, .32, M('#f0f0f0', { rough: .4 }), 1.3, 0, -2.75); cyl(scene, .14, .14, .38, M('#7fb3ff', { transparent: true, opacity: .55, rough: .1 }), 1.3, .9, -2.75, 16); box(scene, .03, .04, .04, M('#e74c3c'), 1.25, .55, -2.58); box(scene, .03, .04, .04, M('#2e86c1'), 1.35, .55, -2.58);
    balikbayan(scene, 1.25, 0, -1.75, .1, 'CARLA S. — BATANGAS'); balikbayan(scene, -.85, 0, .55, -.3, 'NANAY — BATANGAS', 1, true);
    box(scene, .3, .03, .8, M('#8a6a48'), 2.3, .18, -.45); box(scene, .3, .03, .8, M('#8a6a48'), 2.3, .02, -.45);
    slippers(scene, 2.28, -.72, HALF, '#e74c3c'); slippers(scene, 2.28, -.35, HALF, '#27ae60'); box(scene, .1, .08, .26, M('#222', { rough: .4 }), 2.25, .21, -.6); box(scene, .1, .08, .26, M('#222', { rough: .4 }), 2.37, .21, -.6);
    slippers(scene, -1.25, -.95, .2, '#2457c5');
    // stand fan, banig mat, plastic drawers, laundry bag
    fan(scene, -.55, -2.7, .4);
    const banig = tex(256, 256, (g) => { const cols = ['#d9b77a', '#c0392b', '#2e7d32', '#d9b77a', '#6a1b9a']; for (let i = 0; i < 16; i++) for (let j = 0; j < 16; j++) { g.fillStyle = (i + j) % 2 ? '#d9b77a' : '#c9a25e'; g.fillRect(i * 16, j * 16, 16, 16); } for (let k = 0; k < 5; k++) { g.fillStyle = cols[k]; g.fillRect(0, 30 + k * 46, 256, 8); g.fillRect(30 + k * 46, 0, 8, 256); } });
    plane(scene, 1.2, 1.6, M('#fff', { map: banig, rough: .9 }), .15, .004, -.2, { rx: -HALF });
    const drw = ['#f48fb1', '#81d4fa', '#c5e1a5']; drw.forEach((c, i) => { box(scene, .45, .22, .4, M(c, { transparent: true, opacity: .85, rough: .3 }), -1.0, i * .23, -2.75); box(scene, .12, .03, .02, M('#fff'), -1.0, i * .23 + .11, -2.54); });
    sph(scene, .25, M('#2e4a7a', { map: TX.fabric([2, 2], '#2e4a7a', '#000') }), .9, .22, 1.95, { sx: 1, sy: .9, sz: .8 });
    // table: plastic floral cover, rice cooker, mug, spoon
    const cover = tex(256, 160, (g) => { g.fillStyle = '#f4f1e8'; g.fillRect(0, 0, 256, 160); const r = rng(3); for (let i = 0; i < 22; i++) { const x = r() * 256, y = r() * 160; g.fillStyle = ['#e74c3c', '#f39c12', '#e84393'][i % 3]; for (let k = 0; k < 5; k++) { g.beginPath(); g.arc(x + Math.cos(k * 1.256) * 6, y + Math.sin(k * 1.256) * 6, 5, 0, 7); g.fill(); } g.fillStyle = '#27ae60'; g.fillRect(x + 8, y + 2, 10, 4); } g.strokeStyle = '#c0392b'; g.lineWidth = 6; g.strokeRect(3, 3, 250, 154); });
    plane(scene, 1.04, .64, M('#fff', { map: cover, rough: .25 }), .3, .7712, -2.6, { rx: -HALF });
    box(scene, .02, .005, .13, M('#cfd5da', { metal: .9, rough: .2 }), .54, .772, -2.47, { ry: .3 });
    // window: curtain + grill, outside A/C units
    plane(scene, .5, 1.15, M('#c9a77a', { map: TX.fabric([1, 2], '#c9a77a', '#000'), side: THREE.DoubleSide }), W - .07, 1.62, -1.75, { ry: -HALF, cast: true });
    for (let i = 0; i <= 7; i++) box(scene, .015, .95, .015, M('#2b2b2b', { metal: .5 }), W - .07, 1.22, -1.85 + i * 1.3 / 7, { cast: false });
    for (const y of [1.3, 1.7, 2.1]) box(scene, .015, .015, 1.3, M('#2b2b2b', { metal: .5 }), W - .07, y, -1.2, { cast: false });
  },

  async naia(scene, o) {
    // ceiling + light grid
    plane(scene, 26, 18, M('#e3e6e8'), 0, 6.0, -1, { rx: HALF });
    for (let x = -6.5; x <= 6.5; x += 2.6) for (let z = -7; z <= 5; z += 2.4) lightPanel(scene, 1.3, .35, x, 5.98, z, 2.2);
    // pillars with cladding + info screens
    const clad = M('#fff', { map: TX.concrete([1, 4], '#c9c3b8', 21), rough: .4 });
    for (const x of [-3.8, 3.8]) { box(scene, .7, 6, .7, clad, x, 0, -5.2); box(scene, .74, .15, .74, M('#9a948a'), x, 0, -5.2); }
    sign(scene, .6, .4, 160, 106, (g) => { g.fillStyle = '#0e2238'; g.fillRect(0, 0, 160, 106); g.fillStyle = '#ffd24a'; g.font = '800 18px Inter'; g.fillText('GATE 7 →', 14, 34); g.fillStyle = '#fff'; g.font = '600 14px Inter'; g.fillText('Boarding 23:40', 14, 66); g.fillText('Immigration ↑', 14, 90); }, -3.8, 2.4, -4.84, 0, { basic: true, glow: true, k: 1.2 });
    // flight information board
    sign(scene, 2.4, 1.3, 512, 278, (g) => { g.fillStyle = '#0b1622'; g.fillRect(0, 0, 512, 278); g.fillStyle = '#1d3a5a'; g.fillRect(0, 0, 512, 44); g.fillStyle = '#fff'; g.font = '800 24px Inter'; g.fillText('DEPARTURES   ✈', 16, 31); g.font = '700 21px "Courier New", monospace';
      [['23:40', 'DUBAI', 'FL 652', 'BOARDING', '#5aff7a'], ['23:55', 'RIYADH', 'FL 418', 'ON TIME', '#ffd24a'], ['00:10', 'DOHA', 'FL 330', 'ON TIME', '#ffd24a'], ['00:25', 'HONG KONG', 'FL 908', 'DELAYED', '#ff5a5a'], ['00:40', 'SINGAPORE', 'FL 504', 'ON TIME', '#ffd24a'], ['01:05', 'KUWAIT', 'FL 776', 'CHECK-IN', '#7fc8ff']]
        .forEach((r, i) => { const y = 82 + i * 36; g.fillStyle = i % 2 ? '#0f1d2c' : '#0b1622'; g.fillRect(0, y - 26, 512, 36); g.fillStyle = '#ffd24a'; g.fillText(r[0], 12, y); g.fillText(r[1], 92, y); g.fillText(r[2], 262, y); g.fillStyle = r[4]; g.fillText(r[3], 370, y); }); }, 2.9, 3.6, -6.05, 0, { basic: true, glow: true, k: 1.15 });
    box(scene, 2.5, 1.4, .08, M('#222', { metal: .5 }), 2.9, 2.95, -6.12, { cast: false });
    // hanging banner
    sign(scene, 3.2, .7, 512, 112, (g) => { g.fillStyle = '#f4f1e8'; g.fillRect(0, 0, 512, 112); g.fillStyle = '#0038a8'; g.fillRect(0, 0, 512, 14); g.fillStyle = '#ce1126'; g.fillRect(0, 98, 512, 14); g.fillStyle = '#0b2a6b'; g.font = '900 48px Inter'; g.fillText('MABUHAY!', 20, 70); g.fillStyle = '#c0392b'; g.font = '700 26px Inter'; g.fillText('Ingat sa biyahe', 290, 68); }, -4.2, 4.6, -6.5, .15);
    for (const dx of [-1.5, 1.5]) rod(scene, [-4.2 + dx, 4.95, -6.7], [-4.2 + dx, 6, -6.7], .006, M('#999'), 4, false);
    // floor: tactile yellow guide line + lane markings + reflections of panels
    plane(scene, .25, 24, M('#f4c20d', { rough: .5 }), -2.6, .003, -2, { rx: -HALF });
    // luggage trolley stacked with balikbayan boxes (another OFW)
    const tg = new THREE.Group(); tg.position.set(2.7, 0, -.4); tg.rotation.y = -.5; scene.add(tg); const ch = M('#b8c0c8', { metal: .85, rough: .25 });
    box(tg, .6, .03, .9, ch, 0, .12, 0); rod(tg, [-.28, .12, .45], [-.28, 1.1, .55], .015, ch); rod(tg, [.28, .12, .45], [.28, 1.1, .55], .015, ch); rod(tg, [-.3, 1.1, .55], [.3, 1.1, .55], .018, ch);
    for (const [dx, dz] of [[-.25, -.4], [.25, -.4], [-.25, .4], [.25, .4]]) cyl(tg, .05, .05, .03, M('#111'), dx, .02, dz, 12, { rz: HALF });
    balikbayan(tg, 0, .15, -.15, .05, 'JOY M. — DUBAI', 1); balikbayan(tg, 0, .7, -.1, -.1, 'FRAGILE — DUBAI', .85);
    // wet floor sign, bin, potted palm, bench
    const wf = new THREE.Group(); wf.position.set(-2.1, 0, -.9); wf.rotation.y = .6; scene.add(wf); const ylw = M('#f4c20d', { rough: .4 });
    box(wf, .3, .6, .02, ylw, 0, 0, .1, { rx: -.17 }); box(wf, .3, .6, .02, ylw, 0, 0, -.1, { rx: .17 });
    sign(wf, .24, .3, 96, 120, (g) => { g.fillStyle = '#f4c20d'; g.fillRect(0, 0, 96, 120); g.fillStyle = '#111'; g.beginPath(); g.moveTo(48, 10); g.lineTo(84, 70); g.lineTo(12, 70); g.closePath(); g.fill(); g.fillStyle = '#f4c20d'; g.font = '900 40px Inter'; g.fillText('!', 40, 64); g.fillStyle = '#111'; g.font = '800 15px Inter'; g.fillText('CAUTION', 14, 92); g.fillText('WET FLOOR', 6, 112); }, 0, .35, .123, 0).rotation.x = -.17;
    cyl(scene, .2, .18, .7, M('#7d858e', { metal: .7, rough: .3 }), -3.1, 0, -2.2, 16); cyl(scene, .21, .21, .04, M('#333'), -3.1, .7, -2.2, 16);
    pot(scene, 4.2, -2.4, 2.2, '#2f6f3a');
    for (let i = 0; i < 3; i++) { box(scene, .5, .05, .5, M('#3a4a5a', { rough: .5 }), -5.2 + i * .55, .45, -3.6); box(scene, .5, .45, .05, M('#3a4a5a'), -5.2 + i * .55, .48, -3.85); }
    for (const x of [-5.6, -4.0]) box(scene, .05, .45, .5, M('#aab'), x, 0, -3.6);
    // outside the glass: jet bridge + a second tail + ground lights
    box(scene, 6, 1.4, 1.4, M('#9aa3ad', { metal: .4, rough: .5 }), 6.5, 2.2, -12, { cast: false, ry: .4 });
    const tail = new THREE.Mesh(new THREE.BoxGeometry(.2, 3.2, 2.2), M('#f4f4f4')); tail.position.set(-6, 3.4, -16); tail.rotation.z = .25; scene.add(tail);
    plane(scene, 1.2, 1.0, M('#c0392b'), -5.89, 3.8, -16, { ry: HALF });
  },

  async hotel(scene, o) {
    const gold = M('#c9a033', { metal: .8, rough: .3 });
    // crown molding, carpet border, recessed lights
    for (const s of [-1, 1]) { box(scene, .08, .08, 20, M('#f4ead6'), s * 1.26, 2.82, -8); box(scene, .05, .04, 20, M('#3d2614'), s * 1.27, .9, -8); plane(scene, .06, 20, M('#c9a033', { rough: .5 }), s * 1.12, .003, -8, { rx: -HALF }); }
    for (let z = 1; z > -17.5; z -= 1.6) { cyl(scene, .07, .07, .01, B(new THREE.Color('#fff1d6').multiplyScalar(2.2), { toneMapped: false }), 0, 2.885, z, 16); glowSprite(scene, '#ffdca0', .35, 0, 2.86, z, .25); }
    // door plaques + peepholes + key-card readers; DND hanger; room-service tray
    for (let i = 0; i < 6; i++) { const z = -1 - i * 3, side = i % 2 ? 1 : -1, x = side * 1.235;
      sign(scene, .16, .1, 96, 60, (g) => { g.fillStyle = '#c9a033'; g.fillRect(0, 0, 96, 60); g.fillStyle = '#2a1a0c'; g.font = '800 30px Georgia'; g.fillText(String(1201 + i), 10, 42); }, x, 1.5, z + .72, side * -HALF);
      box(scene, .02, .12, .07, M('#111', { rough: .3 }), x - side * .005, 1.08, z + .38, { cast: false }); glowSprite(scene, '#5aff7a', .02, x - side * .02, 1.15, z + .38, .9);
      cyl(scene, .008, .008, .01, M('#c9a033', { metal: .9 }), x - side * .005, 1.55, z, 8, { rz: HALF });
    }
    sign(scene, .1, .24, 60, 140, (g) => { g.fillStyle = '#b3261e'; g.fillRect(0, 0, 60, 140); g.fillStyle = '#fff'; g.beginPath(); g.arc(30, 20, 11, 0, 7); g.fillStyle = '#b3261e'; g.fill(); g.fillStyle = '#fff'; g.font = '800 11px Inter'; g.fillText('PLEASE', 8, 64); g.fillText('DO NOT', 8, 82); g.fillText('DISTURB', 5, 100); }, 1.215, .92, -3.65, -HALF);
    const tray = new THREE.Group(); tray.position.set(-1.0, 0, -6.35); scene.add(tray);
    box(tray, .5, .02, .35, M('#cfd5da', { metal: .8, rough: .25 }), 0, 0, 0); sph(tray, .09, M('#dfe3e6', { metal: .9, rough: .2 }), -.1, .02, 0, { sy: .8 }); cyl(tray, .04, .04, .12, M('#fff', { transparent: true, opacity: .6, rough: .05 }), .14, .02, -.06, 12); box(tray, .14, .01, .1, M('#f4f1e8'), .12, .02, .08);
    // fire extinguisher cabinet, end console with flowers + painting, glowing EXIT
    box(scene, .05, .6, .35, M('#b3261e', { rough: .4 }), -1.25, .7, -9.4); plane(scene, .25, .45, M('#ffd0c8', { transparent: true, opacity: .5, rough: .05 }), -1.22, 1.0, -9.4, { ry: HALF });
    box(scene, 1.0, .05, .35, M('#3d2614', { rough: .4 }), 0, .8, -17.75); for (const dx of [-.42, .42]) box(scene, .05, .8, .3, M('#3d2614'), dx, 0, -17.75);
    cyl(scene, .07, .1, .3, M('#f4f1e8', { rough: .2 }), 0, .85, -17.75, 16); for (let i = 0; i < 9; i++) { const a = i * .7; sph(scene, .045, M(['#e74c3c', '#f4d03f', '#fff'][i % 3]), Math.cos(a) * .12, 1.25 + (i % 3) * .06, -17.75 + Math.sin(a) * .08, { seg: 8 }); rod(scene, [0, 1.12, -17.75], [Math.cos(a) * .12, 1.22 + (i % 3) * .06, -17.75 + Math.sin(a) * .08], .004, M('#3f6f3a'), 4, false); }
    await framed(scene, .9, .6, (g, w, h) => { const gr = g.createLinearGradient(0, 0, 0, h); gr.addColorStop(0, '#f2b874'); gr.addColorStop(.6, '#f9d79a'); gr.addColorStop(.61, '#2f6f8a'); gr.addColorStop(1, '#1f4a5a'); g.fillStyle = gr; g.fillRect(0, 0, w, h); g.fillStyle = '#fff3c0'; g.beginPath(); g.arc(w * .7, h * .45, 14, 0, 7); g.fill(); g.fillStyle = '#5a3a22'; g.fillRect(w * .2, h * .3, 4, h * .3); }, 0, 1.65, -17.96, 0, '#c9a033');
    sign(scene, .45, .18, 160, 64, (g) => { g.fillStyle = '#0a5a2a'; g.fillRect(0, 0, 160, 64); g.fillStyle = '#d8ffe0'; g.font = '900 40px Inter'; g.fillText('EXIT', 34, 48); }, 0, 2.6, -17.96, 0, { basic: true, glow: true, k: 1.6 }); glowSprite(scene, '#40ff80', .8, 0, 2.6, -17.9, .25);
    // cart: toilet rolls, spray bottles, laundry bag, clipboard
    const c = o.cart || [.45, 0, -.4];
    for (let i = 0; i < 3; i++) cyl(scene, .05, .05, .1, M('#fbfbf8'), c[0] - .3 + i * .11, 1.03, c[2], 12);
    cyl(scene, .03, .03, .15, M('#5dade2', { rough: .2 }), c[0] + .25, 1.03, c[2] + .12, 10); cyl(scene, .03, .03, .15, M('#f5b7b1', { rough: .2 }), c[0] + .33, 1.03, c[2] + .12, 10);
  },

  async province(scene, o) {
    // road in front of the gate with lane dashes
    plane(scene, 120, 4, M('#fff', { map: TX.concrete([30, 1], '#8b8d90', 17), rough: .9 }), 0, .015, 8.2, { rx: -HALF });
    for (let x = -50; x < 50; x += 2.4) plane(scene, 1.1, .1, M('#f2f2ee'), x, .02, 8.2, { rx: -HALF });
    for (const s of [-1, 1]) plane(scene, 120, .15, M('#cfcfc5'), 0, .018, 8.2 + s * 2, { rx: -HALF });
    // electric post + sagging wires (very Filipino skyline)
    const post = M('#a6a39c', { map: TX.concrete([1, 6], '#a6a39c', 5) });
    cyl(scene, .12, .18, 8.5, post, -4.4, 0, 1.2, 10); box(scene, 1.8, .12, .12, M('#5a4a3a'), -4.4, 7.6, 1.2); cyl(scene, .25, .25, .7, M('#6b737a', { metal: .5, rough: .5 }), -4.1, 6.4, 1.3, 14);
    for (const dx of [-.8, -.3, .3, .8]) { wire(scene, [-4.4 + dx, 7.72, 1.2], [26, 8.5, -30], 1.2, .012); wire(scene, [-4.4 + dx, 7.72, 1.2], [-30, 8, 10], 1.0, .012); }
    wire(scene, [-4.1, 6.9, 1.3], [-2.95, 5.2, -.5], .25, .01); wire(scene, [-4.4, 6.0, 1.2], [6, 6.4, 1.8], .9, .015, '#222');
    // second-floor A/C, TV antenna, parol on the balcony, curtains in windows
    box(scene, .65, .42, .28, M('#eef0f0', { rough: .4 }), 2.65, 3.05, -.36); box(scene, .6, .03, .04, M('#9aa3ad'), 2.65, 3.1, -.22);
    rod(scene, [1.6, 6.2, -3], [1.6, 8.6, -3], .03, M('#888', { metal: .6 }), 6); for (let i = 0; i < 4; i++) rod(scene, [1.1 + i * .05, 7.8 + i * .2, -3], [2.1 - i * .05, 7.8 + i * .2, -3], .012, M('#888', { metal: .6 }), 4);
    const star = new THREE.Shape(); for (let i = 0; i < 10; i++) { const a = i / 10 * Math.PI * 2 + HALF, r = i % 2 ? .16 : .38; const p = [Math.cos(a) * r, Math.sin(a) * r]; i ? star.lineTo(...p) : star.moveTo(...p); }
    const parol = new THREE.Mesh(new THREE.ShapeGeometry(star), new THREE.MeshBasicMaterial({ color: new THREE.Color('#ffcf4a').multiplyScalar(1.6), toneMapped: false, side: THREE.DoubleSide })); parol.position.set(0, 4.75, .72); scene.add(parol); glowSprite(scene, '#ffc04a', 1.6, 0, 4.75, .75, .45);
    for (const s of [-1, 1]) { rod(scene, [s * .1, 4.4, .72], [s * .16, 3.95, .72], .015, M('#ff5a5a'), 4, false); }
    for (const [x, y] of [[-1.7, 1], [1.7, 1], [-1.7, 3.9], [1.7, 3.9]]) { plane(scene, .38, .9, M('#f4f1e8', { map: TX.fabric([1, 2], '#e8dcc0', '#b8a47a') }), x - .32, y, -.38); plane(scene, .38, .9, M('#f4f1e8', { map: TX.fabric([1, 2], '#e8dcc0', '#b8a47a') }), x + .32, y, -.38); }
    // potted plants & flowers along the inside of the fence, doormat, house-number plate, monobloc chairs on the porch
    for (const [x, f] of [[-3.6, '#e74c3c'], [-3.0, '#f4d03f'], [-2.3, '#ff7fb0'], [2.3, '#e74c3c'], [3.0, '#ffffff'], [3.6, '#f39c12']]) pot(scene, x, 2.5, 1.5, '#3f7a3a', f);
    plane(scene, .9, .55, M('#fff', { map: tex(128, 80, (g) => { g.fillStyle = '#8a5a34'; g.fillRect(0, 0, 128, 80); g.fillStyle = '#f2d9b8'; g.font = '900 22px Inter'; g.fillText('WELCOME', 12, 50); }) }), 0, .02, .05, { rx: -HALF });
    sign(scene, .24, .16, 96, 64, (g) => { g.fillStyle = '#1b2a4a'; g.fillRect(0, 0, 96, 64); g.fillStyle = '#fff'; g.font = '800 34px Inter'; g.fillText('#12', 18, 46); }, 1.2, 1.45, 3.18);
    monobloc(scene, -1.6, .55, .3, '#f2f2ee'); monobloc(scene, -2.2, .65, .1, '#c0392b');
    // motorcycle parked inside the gate
    const mc = new THREE.Group(); mc.position.set(2.5, 0, 1.6); mc.rotation.y = .3; scene.add(mc);
    for (const dx of [-.55, .55]) { const w = new THREE.Mesh(new THREE.TorusGeometry(.27, .07, 8, 20), M('#111', { rough: .6 })); w.position.set(dx, .3, 0); w.castShadow = true; mc.add(w); }
    box(mc, .9, .25, .2, M('#b3261e', { rough: .3 }), 0, .4, 0); box(mc, .55, .1, .24, M('#111'), -.1, .66, 0); rod(mc, [.5, .45, 0], [.65, .95, 0], .025, M('#999', { metal: .7 })); rod(mc, [.65, .95, -.25], [.65, .95, .25], .02, M('#222'));
    // clothesline on the left side
    box(scene, .05, 2, .05, M('#6b4a2b'), -3.2, 0, .4); box(scene, .05, 2, .05, M('#6b4a2b'), -5.6, 0, .4); wire(scene, [-3.2, 1.9, .4], [-5.6, 1.9, .4], .04, .005, '#ddd');
    ['#2457c5', '#f2f2ee', '#c0392b', '#f4d03f'].forEach((c, i) => plane(scene, .4, .55, M(c, { map: TX.fabric([2, 2], c, '#000'), side: THREE.DoubleSide }), -3.55 - i * .55, 1.6, .4, { cast: true }));
    // hedges at the ends of the fence, coconut trees, neighbours' houses
    for (const s of [-1, 1]) box(scene, 5, 1.1, .8, M('#3f6f3a', { map: TX.grass([4, 1]) }), s * 7.2, 0, 3);
    coconut(scene, -6.2, -12, 9, .7, .3); coconut(scene, 6.8, -15, 10, .8, 2.6); coconut(scene, -9, -22, 11, .5, 1); coconut(scene, 10, -9, 8, .9, 3.4);
    const nb = (x, z, col, rf) => { box(scene, 5, 3, 4, M('#fff', { map: TX.plaster([2, 1], col, 7) }), x, 0, z); const r = new THREE.Mesh(new THREE.ConeGeometry(3.8, 1.4, 4), M(rf, { map: TX.corrugated([4, 2], rf, true) })); r.rotation.y = Math.PI / 4; r.position.set(x, 3.7, z); r.castShadow = true; scene.add(r); box(scene, 1, .9, .05, M('#ffe9a8', { emissive: '#ffd27a', ei: .3 }), x - 1.2, 1.4, z + 2.01); box(scene, .9, 1.9, .05, M('#7a4b2b'), x + 1, 0, z + 2.01); };
    nb(-9, -26, '#c8e0d0', '#7a8a9a'); nb(9.5, -28, '#f0e0a0', '#a0523b'); nb(-16, -20, '#e0c8e0', '#5a6a7a');
    // birds in the sky
    for (const [x, y, z] of [[-3, 11, -30], [-1.5, 11.6, -32], [1, 10.8, -29]]) { const b = tex(64, 32, (g) => { g.strokeStyle = '#2a2a2a'; g.lineWidth = 4; g.beginPath(); g.moveTo(4, 20); g.quadraticCurveTo(18, 4, 32, 18); g.quadraticCurveTo(46, 4, 60, 20); g.stroke(); }); plane(scene, .7, .35, new THREE.MeshBasicMaterial({ map: b, transparent: true, depthWrite: false }), x, y, z); }
  },

  async carlaRoom(scene, o) {
    // curtains + valance at the window
    const cm = M('#fff', { map: TX.fabric([1, 3], '#f6e7c8', '#d8c19a'), side: THREE.DoubleSide });
    for (const z of [-1.38, .18]) plane(scene, .35, 1.75, cm, -1.95, 1.55, z, { ry: HALF, cast: false });
    box(scene, .06, .14, 1.9, M('#e8a87c', { map: TX.fabric([1, 3], '#e8a87c', '#000') }), -1.96, 2.35, -.6, { cast: false }); rod(scene, [-1.94, 2.45, -1.6], [-1.94, 2.45, .4], .012, M('#c9a033', { metal: .7 }), 6, false);
    // nightstand: lamp still in plastic with price tag, framed OFW photo
    box(scene, .42, .5, .4, M('#a8794d', { map: TX.planks([1, 1], '#a8794d') }), 1.63, 0, -1.65); box(scene, .36, .02, .02, gold(), 1.63, .32, -1.44);
    cyl(scene, .07, .08, .04, M('#d8d0c0'), 1.6, .5, -1.7, 16); cyl(scene, .012, .012, .25, M('#c9a033', { metal: .7 }), 1.6, .54, -1.7, 8); cyl(scene, .07, .14, .16, M('#fff2d6'), 1.6, .76, -1.7, 20);
    cyl(scene, .16, .16, .48, new THREE.MeshPhysicalMaterial({ color: '#fff', transparent: true, opacity: .2, roughness: .05, clearcoat: 1, depthWrite: false }), 1.6, .5, -1.7, 20, { cast: false });
    plane(scene, .05, .07, M('#fff'), 1.72, .62, -1.53, { ry: -.3 });
    await framed(scene, .14, .18, (g, w, h) => portrait(g, w, h, 'carla', { ex: 'smile', pose: 'hands' }, ['#cfe3ff', '#6a8fc0']), 1.72, .62, -1.78, -.5, '#c9a033');
    // crucifix above the sign, wall clock, framed photo of Carla on the wall
    box(scene, .03, .26, .02, M('#5a3a22'), .6, 1.82, -1.985, { cast: false }); box(scene, .15, .03, .02, M('#5a3a22'), .6, 1.98, -1.985, { cast: false });
    const clk = cyl(scene, .15, .15, .03, M('#fff', { map: tex(128, 128, (g) => { g.fillStyle = '#fbf7ef'; g.fillRect(0, 0, 128, 128); g.strokeStyle = '#c0392b'; g.lineWidth = 8; g.beginPath(); g.arc(64, 64, 58, 0, 7); g.stroke(); g.strokeStyle = '#222'; g.lineWidth = 5; g.beginPath(); g.moveTo(64, 64); g.lineTo(64, 26); g.moveTo(64, 64); g.lineTo(90, 76); g.stroke(); }) }), 1.98, 2.0, -.7, 24, { rz: HALF });
    await framed(scene, .32, .4, (g, w, h) => portrait(g, w, h, 'carla', { ex: 'smile', pose: 'wave' }, ['#ffd9a8', '#c07a4a']), -.45, 1.6, -1.985, 0, '#7a4b2b');
    // rug, unopened appliance boxes, monobloc wrapped in plastic, slippers with tag
    plane(scene, 1.4, .9, M('#fff', { map: tex(256, 160, (g) => { g.fillStyle = '#c98a6a'; g.fillRect(0, 0, 256, 160); g.strokeStyle = '#f6e7c8'; g.lineWidth = 8; g.strokeRect(14, 14, 228, 132); g.fillStyle = '#7a3a2a'; for (let i = 0; i < 5; i++) { g.beginPath(); g.arc(48 + i * 40, 80, 12, 0, 7); g.fill(); } }) }), .35, .004, .55, { rx: -HALF });
    const appl = (label, w, h, d, x, y, z, ry) => box(scene, w, h, d, M('#fff', { map: tex(160, 128, (g) => { g.fillStyle = '#e9e2d0'; g.fillRect(0, 0, 160, 128); g.fillStyle = '#c0392b'; g.fillRect(0, 0, 160, 26); g.fillStyle = '#fff'; g.font = '800 18px Inter'; g.fillText('BRAND NEW', 8, 19); g.fillStyle = '#222'; g.font = '900 24px Inter'; g.fillText(label, 8, 72); g.fillStyle = '#888'; for (let i = 0; i < 5; i++) g.fillRect(8 + i * 6, 98, 3, 18); }) }), x, y, z, { ry });
    appl('RICE COOKER', .42, .38, .42, -1.45, 0, .55, .2); appl('TV 32"', .8, .5, .14, -1.55, .38, .55, .15); appl('FAN', .35, .3, .35, -1.4, .5, -1.55, .3);
    monobloc(scene, 1.5, .2, -.9, '#4a90d9'); box(scene, .5, .7, .5, new THREE.MeshPhysicalMaterial({ color: '#fff', transparent: true, opacity: .18, roughness: .05, clearcoat: 1, depthWrite: false }), 1.5, 0, .2, { cast: false });
    slippers(scene, .4, .2, .1, '#f48fb1');
    balikbayan(scene, -1.45, 0, 1.4, .1, 'CARLA — DUBAI', 1);
  },

  async padala(scene, o) {
    // teller windows: posts, numbers, speaking holes; counter items
    for (const x of [-3, -1.5, 0, 1.5, 3]) box(scene, .05, 1.12, .05, M('#b8c0c8', { metal: .8, rough: .25 }), x, 1.1, -2.35, { cast: false });
    [-2.25, -.75, .75, 2.25].forEach((x, i) => { sign(scene, .22, .13, 96, 56, (g) => { g.fillStyle = i === 1 ? '#27ae60' : '#1b2a4a'; g.fillRect(0, 0, 96, 56); g.fillStyle = '#fff'; g.font = '900 34px Inter'; g.fillText(String(i + 1), 38, 42); }, x, 2.1, -2.33, 0, { basic: true, glow: i === 1, k: 1.2 }); const h = new THREE.Mesh(new THREE.RingGeometry(.03, .05, 16), M('#9aa3ad', { metal: .6, side: THREE.DoubleSide })); h.position.set(x, 1.45, -2.33); scene.add(h); box(scene, .5, .02, .18, M('#cfd5da', { metal: .6 }), x, 1.1, -2.2); });
    for (const x of [-2.0, -.5, 1.0]) { box(scene, .24, .03, .16, M('#2e86c1', { rough: .4 }), x, 1.11, -1.95); for (let k = 0; k < 4; k++) box(scene, .2, .002, .14, M('#fffef7'), x, 1.14 + k * .004, -1.95, { cast: false }); rod(scene, [x + .2, 1.115, -1.95], [x + .3, 1.115, -1.92], .006, M('#111'), 4); }
    sign(scene, .3, .14, 128, 60, (g) => { g.fillStyle = '#fff'; g.fillRect(0, 0, 128, 60); g.fillStyle = '#b3261e'; g.font = '800 16px Inter'; g.fillText('NEXT WINDOW', 10, 26); g.fillText('PLEASE →', 22, 48); }, 2.25, 1.19, -1.98);
    // exchange-rate board
    sign(scene, .95, .65, 256, 176, (g) => { g.fillStyle = '#0b1622'; g.fillRect(0, 0, 256, 176); g.fillStyle = '#ffd24a'; g.font = '800 18px Inter'; g.fillText("TODAY'S RATE", 60, 26); g.font = '700 17px "Courier New", monospace'; [['AED', '15.85'], ['SAR', '15.50'], ['USD', '58.20'], ['QAR', '16.02'], ['KWD', '189.4']].forEach(([c, v], i) => { g.fillStyle = '#fff'; g.fillText(c + ' → PHP', 16, 58 + i * 25); g.fillStyle = '#5aff7a'; g.fillText(v, 170, 58 + i * 25); }); }, .75, 1.75, -2.975, 0, { basic: true, glow: true, k: 1.05 });
    // wall clock, CCTV, ceiling vents, posters
    const clk = cyl(scene, .17, .17, .03, M('#fff', { map: tex(128, 128, (g) => { g.fillStyle = '#fff'; g.fillRect(0, 0, 128, 128); g.strokeStyle = '#111'; g.lineWidth = 8; g.beginPath(); g.arc(64, 64, 58, 0, 7); g.stroke(); g.lineWidth = 5; g.beginPath(); g.moveTo(64, 64); g.lineTo(64, 22); g.moveTo(64, 64); g.lineTo(40, 80); g.stroke(); }) }), .5, 2.75, -2.985, 24, { rx: HALF });
    sph(scene, .09, M('#111', { rough: .2, metal: .4 }), 1.6, 3.18, -1.8, { sy: .7 }); box(scene, .2, .03, .2, M('#eee'), 1.6, 3.17, -1.8, { cast: false });
    for (const [x, z] of [[-1, .2], [1.6, .8], [.3, -1.8]]) { plane(scene, .6, .6, M('#fff', { map: tex(64, 64, (g) => { g.fillStyle = '#e9ecee'; g.fillRect(0, 0, 64, 64); g.fillStyle = '#9aa3ad'; for (let i = 0; i < 6; i++) g.fillRect(6, 6 + i * 10, 52, 4); }) }), x, 3.185, z, { rx: HALF }); }
    sign(scene, .5, .7, 128, 180, (g) => { g.fillStyle = '#2e86c1'; g.fillRect(0, 0, 128, 180); g.fillStyle = '#fff'; g.font = '900 22px Inter'; g.fillText('PASKO', 22, 44); g.fillText('NA!', 40, 72); g.font = '700 14px Inter'; g.fillText('Padala early,', 16, 120); g.fillText('ingat pa rin', 18, 140); g.fillStyle = '#f1c40f'; g.beginPath(); g.arc(100, 160, 12, 0, 7); g.fill(); }, 2.1, 1.6, -2.985);
    sign(scene, .3, .3, 96, 96, (g) => { g.fillStyle = '#fff'; g.fillRect(0, 0, 96, 96); g.strokeStyle = '#c0392b'; g.lineWidth = 8; g.beginPath(); g.arc(48, 48, 40, 0, 7); g.moveTo(20, 20); g.lineTo(76, 76); g.stroke(); g.fillStyle = '#333'; g.fillRect(24, 44, 46, 8); }, -2.8, 2.0, -2.985);
    // ticket dispenser, plant, floor receipts
    box(scene, .25, 1.1, .25, M('#c0392b', { rough: .4 }), 2.0, 0, -1.35); box(scene, .2, .12, .02, B('#ffe680'), 2.0, .95, -1.22, { cast: false }); plane(scene, .05, .08, M('#fffef7'), 2.0, .82, -1.22);
    pot(scene, 2.7, -2.5, 2.6, '#2f6f3a');
    const r = rng(31); for (let i = 0; i < 9; i++) plane(scene, .14, .09, M(['#fffef7', '#eaf2ff', '#fff6e0'][i % 3]), (o.tower?.[0] ?? .9) + (r() - .5) * 1.4, .004 + i * .0005, (o.tower?.[1] ?? -.6) + (r() - .2) * 1.2, { rx: -HALF, rz: r() * 3 });
    // wainscot tile band under the windows' wall line
    plane(scene, 12, .12, M('#c0392b', { rough: .5 }), 0, 2.2, -2.99);
  },

  async sala(scene, o) {
    // window grills + floral curtains + valance
    for (let i = 0; i <= 6; i++) box(scene, .016, 1.0, .016, M('#2b2b2b', { metal: .5 }), 1.6 - .55 + i * 1.1 / 6, 1.4, -2.95, { cast: false });
    for (let i = 0; i < 6; i++) { const t = new THREE.Mesh(new THREE.TorusGeometry(.07, .006, 4, 14), M('#2b2b2b', { metal: .5 })); t.position.set(1.6 - .55 + (i + .5) * 1.1 / 6, 1.75, -2.95); scene.add(t); }
    const flor = tex(128, 256, (g) => { g.fillStyle = '#f2e6c8'; g.fillRect(0, 0, 128, 256); const r = rng(8); for (let i = 0; i < 24; i++) { const x = r() * 128, y = r() * 256; g.fillStyle = ['#c0392b', '#e67e22', '#d35400'][i % 3]; for (let k = 0; k < 5; k++) { g.beginPath(); g.arc(x + Math.cos(k * 1.256) * 5, y + Math.sin(k * 1.256) * 5, 4, 0, 7); g.fill(); } } g.fillStyle = 'rgba(0,0,0,.12)'; for (let x = 0; x < 128; x += 16) g.fillRect(x, 0, 5, 256); });
    for (const x of [.93, 2.27]) plane(scene, .28, 1.35, M('#fff', { map: flor, side: THREE.DoubleSide }), x, 1.8, -2.93, { cast: false });
    box(scene, 1.6, .16, .05, M('#fff', { map: flor }), 1.6, 2.42, -2.92, { cast: false });
    // giant wooden spoon & fork (classic dining-wall decor)
    const wood = '#8a5a2b';
    sign(scene, .16, .85, 64, 340, (g) => { g.fillStyle = wood; g.beginPath(); g.ellipse(32, 60, 26, 56, 0, 0, 7); g.fill(); g.fillRect(26, 110, 12, 225); g.fillStyle = 'rgba(0,0,0,.2)'; g.beginPath(); g.ellipse(32, 60, 16, 42, 0, 0, 7); g.fill(); }, .5, 1.72, -2.985, 0, { alpha: true });
    sign(scene, .16, .85, 64, 340, (g) => { g.fillStyle = wood; for (let i = 0; i < 4; i++) g.fillRect(8 + i * 14, 4, 8, 70); g.beginPath(); g.ellipse(32, 84, 28, 24, 0, 0, 7); g.fill(); g.fillRect(26, 100, 12, 235); }, .7, 1.72, -2.985, 0, { alpha: true });
    // graduation photos of Jun & Bea behind the sofa (story beat: she paid for these)
    await framed(scene, .26, .32, (g, w, h) => portrait(g, w, h, 'jun', { ex: 'happy', pose: 'hands' }, ['#8fb3e0', '#3a5a8a'], true), -.85, 1.45, -2.985, 0, '#c9a033');
    await framed(scene, .26, .32, (g, w, h) => portrait(g, w, h, 'bea', { ex: 'happy', pose: 'hands' }, ['#e0a8c8', '#8a3a6a'], true), -.4, 1.45, -2.985, 0, '#c9a033');
    // store-giveaway calendar on the left wall, "God Bless Our Home" plaque on the right wall
    sign(scene, .4, .58, 160, 232, (g) => { g.fillStyle = '#fff'; g.fillRect(0, 0, 160, 232); g.fillStyle = '#c0392b'; g.fillRect(0, 0, 160, 70); g.fillStyle = '#fff'; g.font = '900 16px Inter'; g.fillText('ALING NENA', 28, 28); g.font = '700 12px Inter'; g.fillText('SARI-SARI STORE', 28, 50); g.fillStyle = '#222'; g.font = '800 16px Inter'; g.fillText('NOBYEMBRE', 30, 96); g.fillStyle = '#888'; for (let i = 0; i < 30; i++) g.fillRect(12 + (i % 7) * 20, 110 + Math.floor(i / 7) * 22, 12, 12); g.strokeStyle = '#c0392b'; g.lineWidth = 3; g.beginPath(); g.arc(78, 160, 10, 0, 7); g.stroke(); }, -2.985, 1.75, -1.4, HALF);
    sign(scene, .7, .22, 256, 80, (g) => { g.fillStyle = '#6b4a2b'; g.fillRect(0, 0, 256, 80); g.fillStyle = '#f2e6c8'; g.font = 'italic 700 28px Georgia'; g.fillText('God Bless Our Home', 10, 50); }, 2.985, 2.3, -1.2, -HALF);
    // rug, slippers, stand fan, rattan chair, rice dispenser, plastic flowers on the TV
    plane(scene, 1.8, 1.0, M('#fff', { map: tex(256, 144, (g) => { g.fillStyle = '#8a2e2e'; g.fillRect(0, 0, 256, 144); g.strokeStyle = '#d8b77a'; g.lineWidth = 8; g.strokeRect(10, 10, 236, 124); g.fillStyle = '#d8b77a'; g.beginPath(); g.ellipse(128, 72, 50, 28, 0, 0, 7); g.fill(); g.fillStyle = '#8a2e2e'; g.beginPath(); g.ellipse(128, 72, 30, 14, 0, 0, 7); g.fill(); }) }), -.4, .004, -1.1, { rx: -HALF });
    slippers(scene, 1.0, -.45, -.3, '#27ae60'); slippers(scene, .7, -.2, .5, '#f48fb1');
    fan(scene, 2.55, -1.85, -.7, '#e9eef2', 1.05);
    const rat = new THREE.Group(); rat.position.set(-2.35, 0, -2.0); rat.rotation.y = .6; scene.add(rat); const rm = M('#c9a46a', { map: TX.fabric([3, 3], '#c9a46a', '#7a5a2a') });
    box(rat, .55, .06, .5, rm, 0, .4, 0); box(rat, .55, .55, .06, rm, 0, .45, -.24, { rx: -.15 }); for (const [dx, dz] of [[-.25, -.22], [.25, -.22], [-.25, .22], [.25, .22]]) rod(rat, [dx, .4, dz], [dx, 0, dz], .025, M('#8a6a3a'));
    box(scene, .35, .65, .3, M('#e9e2d0', { rough: .5 }), 2.75, 0, -2.75); box(scene, .2, .2, .02, M('#9ad', { transparent: true, opacity: .6 }), 2.75, .35, -2.59, { cast: false });
    cyl(scene, .04, .06, .16, M('#2e86c1', { rough: .2 }), 2.1, 1.25, -2.62, 12); for (let i = 0; i < 5; i++) sph(scene, .035, M(['#e74c3c', '#f4d03f', '#ff7fb0'][i % 3]), 2.1 + Math.cos(i) * .06, 1.47 + (i % 2) * .05, -2.62 + Math.sin(i) * .04, { seg: 8 });
    plane(scene, .35, .25, M('#fffdf5', { map: tex(64, 48, (g) => { g.fillStyle = '#fffdf5'; g.fillRect(0, 0, 64, 48); g.strokeStyle = '#d8c79a'; g.lineWidth = 2; for (let i = 0; i < 6; i++) { g.beginPath(); g.arc(32, 24, 4 + i * 4, 0, 7); g.stroke(); } }) }), 1.9, 1.252, -2.6, { rx: -HALF });
    // butiki (gecko) near the light, water stains, electrical wiring along the ceiling
    sign(scene, .12, .05, 64, 28, (g) => { g.fillStyle = '#6b6450'; g.beginPath(); g.ellipse(30, 14, 16, 5, 0, 0, 7); g.fill(); g.beginPath(); g.arc(48, 14, 5, 0, 7); g.fill(); g.fillRect(4, 13, 14, 2); g.fillRect(22, 4, 2, 20); g.fillRect(36, 4, 2, 20); }, 1.2, 2.6, -2.985, 0, { alpha: true });
    decal(scene, 1.4, 1.0, 2.2, 2.6, -2.99, 0, undefined, 'rgba(40,25,10,1)', .35, 31); decal(scene, 1.2, .8, -2.99, 2.5, .8, HALF, undefined, 'rgba(40,25,10,1)', .35, 32);
    wire(scene, [0, 2.98, 0], [-2.98, 2.95, -2.98], .03, .006); wire(scene, [0, 2.98, 0], [2.98, 2.96, 1.2], .03, .006);
    box(scene, .08, .12, .03, M('#f2f2ee'), 2.97, 1.2, -.4, { cast: false }); box(scene, .08, .12, .03, M('#f2f2ee'), -.95, 1.15, -2.985, { cast: false });
  },

  async yard(scene, o) {
    // bamboo fence along the back, neighbour shack, coconut + banana trees
    const bam = M('#c9b06a', { rough: .7 }); for (let x = -5; x <= 9; x += .14) cyl(scene, .035, .035, 1.3 + Math.sin(x * 7) * .08, bam, x, 0, -7, 6);
    for (const y of [.4, 1.0]) rod(scene, [-5, y, -6.95], [9, y, -6.95], .03, bam, 6);
    const nb = new THREE.Group(); nb.position.set(8.5, 0, -14); scene.add(nb); box(nb, 3.5, 2.2, 3, M('#fff', { map: TX.planks([3, 1], '#8a6a4a', true, 9) }), 0, 0, 0); box(nb, 4, .08, 3.4, M('#fff', { map: TX.corrugated([4, 2], '#8f969c', true) }), 0, 2.25, 0, { rz: -.08 });
    coconut(scene, 6, -12, 9, .8, 2.8); coconut(scene, 1.5, -16, 10, .6, 1.4); coconut(scene, -1.5, -20, 11, .5, .5);
    banana(scene, 4.6, -5.5, 1.3); banana(scene, 5.6, -6.2, 1.1);
    // papag (bamboo bed) under the mango tree, bangko bench, basin with laundry, chickens
    const pg = new THREE.Group(); pg.position.set(2.6, 0, -3.6); pg.rotation.y = .2; scene.add(pg);
    for (let i = 0; i < 12; i++) cyl(pg, .03, .03, 1.8, bam, -.4 + i * .072, .45, 0, 6, { rx: HALF });
    for (const [dx, dz] of [[-.4, -.8], [.4, -.8], [-.4, .8], [.4, .8]]) cyl(pg, .04, .04, .45, bam, dx, 0, dz, 6);
    box(scene, 1.2, .05, .28, M('#7a5a3a', { map: TX.planks([1, 1], '#7a5a3a', false) }), .2, .4, -2.4); for (const dx of [-.5, .5]) box(scene, .05, .4, .24, M('#6a4a2a'), .2 + dx, 0, -2.4);
    cyl(scene, .3, .24, .14, M('#2e86c1', { rough: .35 }), 2.2, 0, -1.9, 20); sph(scene, .2, M('#e8e4d8', { map: TX.fabric([2, 2], '#e8e4d8', '#888') }), 2.2, .13, -1.9, { sy: .25 }); sph(scene, .1, M('#c0392b', { map: TX.fabric([2, 2], '#c0392b', '#000') }), 2.3, .16, -1.84, { sy: .35 });
        chicken(scene, 1.6, -.8, .8); chicken(scene, 2.4, -2.4, 2.2, '#b5651d'); chicken(scene, .9, -3.0, -.4, '#f4f1ea'); chicken(scene, 2.9, -1.0, 3.6, '#2b2b2b');
    // feed scattered + water can
    const r = rng(17); for (let i = 0; i < 40; i++) sph(scene, .008, M('#e8c86a'), 1.8 + (r() - .5) * 1.2, .006, -1.6 + (r() - .5) * 1.2, { cast: false, seg: 4 });
    cyl(scene, .1, .12, .25, M('#7d858e', { metal: .5, rough: .5 }), -1.6, 0, .3, 12);
    // old bicycle leaning on the shack + sack of rice + firewood stack
    const bk = new THREE.Group(); bk.position.set(1.8, 0, -2.45); bk.rotation.set(0, .05, .08); scene.add(bk);
    for (const dx of [-.45, .45]) { const w = new THREE.Mesh(new THREE.TorusGeometry(.3, .02, 6, 24), M('#222')); w.position.set(dx, .3, 0); bk.add(w); }
    rod(bk, [-.45, .3, 0], [0, .65, 0], .015, M('#b3261e')); rod(bk, [0, .65, 0], [.45, .3, 0], .015, M('#b3261e')); rod(bk, [-.1, .3, 0], [0, .65, 0], .015, M('#b3261e')); rod(bk, [.38, .75, -.2], [.38, .75, .2], .012, M('#222'));
    sph(scene, .22, M('#e8dcc0', { map: TX.fabric([2, 2], '#e8dcc0', '#a08a60') }), -1.1, .25, -2.25, { sx: 1, sy: 1.2, sz: .8 });
    for (let i = 0; i < 9; i++) cyl(scene, .045, .045, .8, M('#6a4a2a'), -2.0 + (i % 3) * .1, .045 + Math.floor(i / 3) * .085, -2.3, 6, { rz: HALF });
    // electric post + wire (90s province)
    cyl(scene, .1, .14, 7, M('#6a5a4a', { map: TX.planks([1, 4], '#6a5a4a') }), 5.2, 0, -8, 8); box(scene, 1.2, .1, .1, M('#4a3a2a'), 5.2, 6.6, -8);
    wire(scene, [5.2, 6.65, -8], [-20, 6.8, -10], 1, .01); wire(scene, [4.7, 6.65, -8], [.3, 2.3, -4.2], .3, .008);
  },
};
function gold() { return M('#c9a033', { metal: .8, rough: .3 }); }
