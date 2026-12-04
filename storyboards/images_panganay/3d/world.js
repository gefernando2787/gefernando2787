// 3D world: engine helpers, procedural textures and the sets for "Ang Panganay".
import * as THREE from 'three';
import { charSVG, CAST } from './chars.js';

// ---------- seeded random ----------
export function rng(seed = 1) { let a = seed >>> 0; return () => { a |= 0; a = a + 0x6D2B79F5 | 0; let t = Math.imul(a ^ a >>> 15, 1 | a); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; }; }

// ---------- canvas textures ----------
export function canvas(w, h, draw) { const c = document.createElement('canvas'); c.width = w; c.height = h; draw(c.getContext('2d'), w, h); return c; }
export function ctex(w, h, draw, rep = [1, 1], color = true) {
  const t = new THREE.CanvasTexture(canvas(w, h, draw));
  if (color) t.colorSpace = THREE.SRGBColorSpace;
  t.wrapS = t.wrapT = THREE.RepeatWrapping; t.repeat.set(rep[0], rep[1]); t.anisotropy = 8; return t;
}
function speckle(g, w, h, cols, n, s0 = 1, s1 = 3, a = .25, seed = 3) { const r = rng(seed); for (let i = 0; i < n; i++) { g.globalAlpha = a * r(); g.fillStyle = cols[Math.floor(r() * cols.length)]; const s = s0 + r() * (s1 - s0); g.fillRect(r() * w, r() * h, s, s); } g.globalAlpha = 1; }
function blotches(g, w, h, col, n, rmax, a = .08, seed = 5) { const r = rng(seed); for (let i = 0; i < n; i++) { const x = r() * w, y = r() * h, rr = rmax * (.3 + r() * .7); const gr = g.createRadialGradient(x, y, 0, x, y, rr); gr.addColorStop(0, col); gr.addColorStop(1, 'rgba(0,0,0,0)'); g.globalAlpha = a; g.fillStyle = gr; g.fillRect(x - rr, y - rr, rr * 2, rr * 2); } g.globalAlpha = 1; }

export const TX = {
  concrete: (rep, base = '#8d8f94', seed = 1) => ctex(512, 512, (g, w, h) => { g.fillStyle = base; g.fillRect(0, 0, w, h); blotches(g, w, h, '#000', 40, 120, .07, seed); blotches(g, w, h, '#fff', 30, 90, .05, seed + 1); speckle(g, w, h, ['#000', '#fff', '#777'], 9000, 1, 2.5, .25, seed + 2); g.strokeStyle = 'rgba(0,0,0,.18)'; g.lineWidth = 2; g.strokeRect(0, 0, w, h); }, rep),
  plaster: (rep, base = '#d9cfbf', seed = 2) => ctex(512, 512, (g, w, h) => { g.fillStyle = base; g.fillRect(0, 0, w, h); blotches(g, w, h, '#000', 35, 140, .05, seed); blotches(g, w, h, '#fff', 30, 120, .06, seed + 1); speckle(g, w, h, ['#000', '#fff'], 5000, 1, 2, .12, seed + 2); }, rep),
  planks: (rep, base = '#7a5230', vertical = true, seed = 4) => ctex(512, 512, (g, w, h) => { const r = rng(seed); const n = 6; const bw = w / n; for (let i = 0; i < n; i++) { const c = new THREE.Color(base).offsetHSL(0, 0, (r() - .5) * .08); g.fillStyle = '#' + c.getHexString(); vertical ? g.fillRect(i * bw, 0, bw, h) : g.fillRect(0, i * bw, w, bw); g.strokeStyle = 'rgba(0,0,0,.12)'; for (let k = 0; k < 14; k++) { g.lineWidth = 1 + r() * 1.5; g.beginPath(); if (vertical) { const x = i * bw + r() * bw; g.moveTo(x, 0); g.bezierCurveTo(x + 6, h * .3, x - 6, h * .6, x + 3, h); } else { const y = i * bw + r() * bw; g.moveTo(0, y); g.bezierCurveTo(w * .3, y + 5, w * .6, y - 5, w, y + 3); } g.stroke(); } g.fillStyle = 'rgba(0,0,0,.45)'; vertical ? g.fillRect(i * bw, 0, 3, h) : g.fillRect(0, i * bw, w, 3); } speckle(g, w, h, ['#000'], 2000, 1, 2, .15, seed); }, rep),
  tiles: (rep, a = '#e9e1d2', b = '#b5402f', grout = '#8a8078', checker = true) => ctex(512, 512, (g, w, h) => { const n = 4, s = w / n; for (let i = 0; i < n; i++) for (let j = 0; j < n; j++) { g.fillStyle = checker ? ((i + j) % 2 ? b : a) : a; g.fillRect(i * s, j * s, s, s); } g.strokeStyle = grout; g.lineWidth = 4; for (let i = 0; i <= n; i++) { g.beginPath(); g.moveTo(i * s, 0); g.lineTo(i * s, h); g.stroke(); g.beginPath(); g.moveTo(0, i * s); g.lineTo(w, i * s); g.stroke(); } blotches(g, w, h, '#000', 20, 90, .05, 9); speckle(g, w, h, ['#000', '#fff'], 3000, 1, 2, .1, 3); }, rep),
  carpet: (rep) => ctex(512, 512, (g, w, h) => { g.fillStyle = '#7d1524'; g.fillRect(0, 0, w, h); speckle(g, w, h, ['#5a0e19', '#962033'], 20000, 1, 2, .5, 4); g.strokeStyle = '#c9a033'; g.lineWidth = 6; for (let i = 0; i < 2; i++) for (let j = 0; j < 2; j++) { const cx = i * 256 + 128, cy = j * 256 + 128; g.beginPath(); g.moveTo(cx, cy - 90); g.lineTo(cx + 90, cy); g.lineTo(cx, cy + 90); g.lineTo(cx - 90, cy); g.closePath(); g.stroke(); g.beginPath(); g.arc(cx, cy, 22, 0, 7); g.fillStyle = '#c9a033'; g.fill(); } }, rep),
  corrugated: (rep, base = '#9aa1a8', rust = true) => ctex(256, 256, (g, w, h) => { for (let x = 0; x < w; x += 16) { const gr = g.createLinearGradient(x, 0, x + 16, 0); gr.addColorStop(0, '#5f666c'); gr.addColorStop(.5, base); gr.addColorStop(1, '#5f666c'); g.fillStyle = gr; g.fillRect(x, 0, 16, h); } if (rust) blotches(g, w, h, '#8a4b20', 14, 70, .35, 2); }, rep),
  grass: (rep) => ctex(512, 512, (g, w, h) => { g.fillStyle = '#6f8f45'; g.fillRect(0, 0, w, h); blotches(g, w, h, '#3f5f22', 40, 120, .2, 3); blotches(g, w, h, '#a8b860', 30, 100, .15, 4); const r = rng(7); for (let i = 0; i < 5000; i++) { g.strokeStyle = r() > .5 ? '#55732f' : '#8faf55'; g.globalAlpha = .5; g.beginPath(); const x = r() * w, y = r() * h; g.moveTo(x, y); g.lineTo(x + (r() - .5) * 4, y - 6 - r() * 6); g.stroke(); } g.globalAlpha = 1; }, rep),
  dirt: (rep) => ctex(512, 512, (g, w, h) => { g.fillStyle = '#9b7b52'; g.fillRect(0, 0, w, h); blotches(g, w, h, '#5e4a30', 40, 110, .2, 5); speckle(g, w, h, ['#3b2e1d', '#d8c39a'], 12000, 1, 3, .35, 6); }, rep),
  fabric: (rep, base, line) => ctex(256, 256, (g, w, h) => { g.fillStyle = base; g.fillRect(0, 0, w, h); g.strokeStyle = line; g.globalAlpha = .35; for (let i = 0; i < w; i += 4) { g.beginPath(); g.moveTo(i, 0); g.lineTo(i, h); g.stroke(); } for (let i = 0; i < h; i += 4) { g.beginPath(); g.moveTo(0, i); g.lineTo(w, i); g.stroke(); } g.globalAlpha = 1; blotches(g, w, h, '#000', 10, 80, .08, 4); }, rep),
  sky: (stops, stars = 0, seed = 1) => { const t = ctex(64, 1024, (g, w, h) => { const gr = g.createLinearGradient(0, 0, 0, h); stops.forEach(([o, c]) => gr.addColorStop(o, c)); g.fillStyle = gr; g.fillRect(0, 0, w, h); }, [1, 1]); t.wrapS = t.wrapT = THREE.ClampToEdgeWrapping; return t; },
  windows: (seed, lit = .45, warm = true) => ctex(256, 512, (g, w, h) => { g.fillStyle = '#10141f'; g.fillRect(0, 0, w, h); const r = rng(seed); for (let y = 10; y < h - 10; y += 22) for (let x = 8; x < w - 8; x += 20) { if (r() < lit) { g.fillStyle = r() < (warm ? .75 : .3) ? `hsl(${38 + r() * 10},90%,${62 + r() * 15}%)` : `hsl(205,70%,${70 + r() * 15}%)`; g.fillRect(x, y, 12, 13); } else { g.fillStyle = '#1c2233'; g.fillRect(x, y, 12, 13); } } }, [1, 1]),
  glow: (inner = 'rgba(255,255,255,1)') => ctex(256, 256, (g, w, h) => { const gr = g.createRadialGradient(128, 128, 0, 128, 128, 128); gr.addColorStop(0, inner); gr.addColorStop(.25, inner.replace(/[\d.]+\)$/, '.45)')); gr.addColorStop(1, 'rgba(0,0,0,0)'); g.fillStyle = gr; g.fillRect(0, 0, w, h); }, [1, 1]),
  label: (w, h, draw) => { const t = ctex(w, h, draw, [1, 1]); t.wrapS = t.wrapT = THREE.ClampToEdgeWrapping; return t; },
};

// ---------- materials & meshes ----------
export const M = (color = '#fff', o = {}) => new THREE.MeshStandardMaterial({ color, roughness: o.rough ?? .85, metalness: o.metal ?? 0, map: o.map || null, emissive: o.emissive || '#000', emissiveMap: o.emissiveMap || null, emissiveIntensity: o.ei ?? 1, transparent: !!o.transparent, opacity: o.opacity ?? 1, side: o.side ?? THREE.FrontSide, depthWrite: o.depthWrite ?? true });
export const B = (color, o = {}) => new THREE.MeshBasicMaterial({ color, map: o.map || null, transparent: !!o.transparent, opacity: o.opacity ?? 1, fog: o.fog ?? true, side: o.side ?? THREE.FrontSide, depthWrite: o.depthWrite ?? true, blending: o.add ? THREE.AdditiveBlending : THREE.NormalBlending, toneMapped: o.toneMapped ?? true });

export function box(parent, w, h, d, mat, x = 0, y = 0, z = 0, o = {}) {
  const m = new THREE.Mesh(new THREE.BoxGeometry(w, h, d), mat); m.position.set(x, y + h / 2, z);
  if (o.ry) m.rotation.y = o.ry; if (o.rx) m.rotation.x = o.rx; if (o.rz) m.rotation.z = o.rz;
  m.castShadow = o.cast ?? true; m.receiveShadow = o.recv ?? true; parent.add(m); return m;
}
export function cyl(parent, rt, rb, h, mat, x = 0, y = 0, z = 0, seg = 24, o = {}) {
  const m = new THREE.Mesh(new THREE.CylinderGeometry(rt, rb, h, seg, 1, o.open || false), mat); m.position.set(x, y + h / 2, z);
  if (o.rx) m.rotation.x = o.rx; if (o.rz) m.rotation.z = o.rz; if (o.ry) m.rotation.y = o.ry;
  m.castShadow = o.cast ?? true; m.receiveShadow = true; parent.add(m); return m;
}
export function sph(parent, r, mat, x, y, z, o = {}) { const m = new THREE.Mesh(new THREE.SphereGeometry(r, o.seg || 24, o.seg || 16), mat); m.position.set(x, y, z); if (o.sx) m.scale.set(o.sx, o.sy || 1, o.sz || o.sx); m.castShadow = o.cast ?? true; m.receiveShadow = true; parent.add(m); return m; }
export function plane(parent, w, h, mat, x, y, z, o = {}) { const m = new THREE.Mesh(new THREE.PlaneGeometry(w, h), mat); m.position.set(x, y, z); if (o.rx !== undefined) m.rotation.x = o.rx; if (o.ry !== undefined) m.rotation.y = o.ry; if (o.rz !== undefined) m.rotation.z = o.rz; m.receiveShadow = o.recv ?? true; m.castShadow = o.cast ?? false; parent.add(m); return m; }
export function glowSprite(parent, color, size, x, y, z, opacity = 1) { const s = new THREE.Sprite(new THREE.SpriteMaterial({ map: TX.glow(), color, transparent: true, opacity, blending: THREE.AdditiveBlending, depthWrite: false, fog: false })); s.scale.set(size, size, 1); s.position.set(x, y, z); parent.add(s); return s; }
export function bulb(parent, x, y, z, color = '#ffcf80', intensity = 6, dist = 12, size = .06, shadow = true) {
  sph(parent, size, B(new THREE.Color(color).multiplyScalar(4), { toneMapped: false }), x, y, z, { cast: false });
  glowSprite(parent, color, size * 9, x, y, z, .45);
  const l = new THREE.PointLight(color, intensity, dist, 1.6); l.position.set(x, y - size * 1.5, z); l.castShadow = shadow; l.shadow.mapSize.set(1024, 1024); l.shadow.bias = -0.004; l.shadow.radius = 4; parent.add(l); return l;
}
export function sky(scene, stops, starsN = 0, seed = 1) {
  const m = new THREE.Mesh(new THREE.SphereGeometry(500, 32, 16), B('#fff', { map: TX.sky(stops), side: THREE.BackSide, fog: false }));
  scene.add(m);
  if (starsN) { const r = rng(seed); const g = new THREE.BufferGeometry(); const p = []; for (let i = 0; i < starsN; i++) { const th = r() * Math.PI * 2, ph = .15 + r() * 1.1; p.push(Math.cos(th) * Math.cos(ph) * 480, Math.sin(ph) * 480, Math.sin(th) * Math.cos(ph) * 480); } g.setAttribute('position', new THREE.Float32BufferAttribute(p, 3)); scene.add(new THREE.Points(g, new THREE.PointsMaterial({ color: '#fff', size: 1.6, sizeAttenuation: false, fog: false, transparent: true, opacity: .8 }))); }
}
export function moon(scene, pos, r = 6, intensity = 1) {
  sph(scene, r, B(new THREE.Color('#fff8e4').multiplyScalar(2.2 * intensity), { fog: false, toneMapped: false }), ...pos, { cast: false, seg: 32 });
  const crater = B('#e8e1cc', { fog: false }); // subtle craters
  glowSprite(scene, '#cfdcff', r * 9, ...pos, .55); glowSprite(scene, '#fff6dc', r * 3.2, ...pos, .6);
}
export function sun(scene, pos, r = 10, color = '#fff1c4') { sph(scene, r, B(new THREE.Color(color).multiplyScalar(3), { fog: false, toneMapped: false }), ...pos, { cast: false }); glowSprite(scene, '#ffd38a', r * 14, ...pos, .7); glowSprite(scene, '#fff', r * 4, ...pos, .7); }

// ---------- characters as textured cards (2D in 3D, like the reference) ----------
const imgCache = new Map();
export async function svgImage(svg) { if (imgCache.has(svg)) return imgCache.get(svg); const img = new Image(); img.src = 'data:image/svg+xml;charset=utf-8,' + encodeURIComponent(svg); await img.decode(); imgCache.set(svg, img); return img; }
let blobTex;
export async function addChar(scene, who, o, place, camera) {
  const spec = typeof who === 'string' ? CAST[who] : who;
  const img = await svgImage(charSVG(spec, o));
  const tex = new THREE.Texture(img); tex.colorSpace = THREE.SRGBColorSpace; tex.needsUpdate = true; tex.anisotropy = 8;
  const h = place.h ?? 1.8, w = h / 2;
  const geo = new THREE.PlaneGeometry(w, h); geo.translate(0, h / 2, 0);
  const mat = new THREE.MeshLambertMaterial({ map: tex, transparent: true, alphaTest: .45, side: THREE.DoubleSide, emissive: '#ffffff', emissiveMap: tex, emissiveIntensity: place.glow ?? .42, color: new THREE.Color(.72, .72, .72) });
  const mesh = new THREE.Mesh(geo, mat); mesh.castShadow = place.shadow ?? true;
  mesh.customDepthMaterial = new THREE.MeshDepthMaterial({ depthPacking: THREE.RGBADepthPacking, map: tex, alphaTest: .45 });
  const [x, y, z] = place.at; mesh.position.set(x, y, z);
  if (place.flat) { mesh.rotation.x = -Math.PI / 2; mesh.rotation.z = place.rz || 0; }
  else if (place.ry !== undefined) mesh.rotation.y = place.ry;
  else mesh.lookAt(camera.position.x, y, camera.position.z);
  if (place.tilt) mesh.rotateX(place.tilt);
  scene.add(mesh);
  if (!place.flat && place.blob !== false) {
    blobTex ||= TX.glow('rgba(0,0,0,1)');
    const b = plane(scene, w * 1.1, w * .45, new THREE.MeshBasicMaterial({ map: blobTex, transparent: true, opacity: .55, depthWrite: false }), x, y + .005, z, { rx: -Math.PI / 2, recv: false });
  }
  return mesh;
}

// ---------- phone with a live screen ----------
export function phone(parent, screenCanvas, pos, rot = [0, 0, 0], scale = 1) {
  const g = new THREE.Group(); g.position.set(...pos); g.rotation.set(...rot); g.scale.setScalar(scale);
  const body = new THREE.Mesh(new THREE.BoxGeometry(.078, .16, .009), M('#121212', { rough: .3, metal: .6 })); body.castShadow = true; g.add(body);
  const t = new THREE.CanvasTexture(screenCanvas); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 8;
  const scr = new THREE.Mesh(new THREE.PlaneGeometry(.07, .148), new THREE.MeshBasicMaterial({ map: t, toneMapped: true, color: new THREE.Color(1, 1, 1).multiplyScalar(.78) })); scr.position.z = .0047; g.add(scr);
  const l = new THREE.PointLight('#cfe4ff', .08, .8, 2); l.position.z = .08; g.add(l);
  parent.add(g); return g;
}

// ---------- phone screens (2D canvas UIs) ----------
const FONT = 'Inter, Arial, sans-serif';
function rr(g, x, y, w, h, r) { g.beginPath(); g.roundRect(x, y, w, h, r); }
function wrap(g, text, maxW) { const words = text.split(' '); const lines = []; let cur = ''; for (const w of words) { const t = cur ? cur + ' ' + w : w; if (g.measureText(t).width > maxW && cur) { lines.push(cur); cur = w; } else cur = t; } if (cur) lines.push(cur); return lines; }
export function chatScreen(title, msgs, o = {}) {
  return canvas(540, 1140, (g, w, h) => {
    g.fillStyle = '#eef1f6'; g.fillRect(0, 0, w, h);
    g.fillStyle = '#1f6fe0'; g.fillRect(0, 0, w, 150); g.fillStyle = '#fff'; g.font = `700 44px ${FONT}`; g.fillText(title, 100, 108); g.font = `700 52px ${FONT}`; g.fillText('‹', 30, 112);
    let y = 200;
    for (const m of msgs) {
      const big = m.big, fs = big ? 64 : 34; g.font = `${big ? 900 : 500} ${fs}px ${FONT}`;
      if (m.meta) { g.fillStyle = '#8a8f99'; g.font = `500 26px ${FONT}`; g.textAlign = m.me ? 'right' : 'left'; g.fillText(m.meta, m.me ? w - 40 : 40, y + 4); g.textAlign = 'left'; y += 46; continue; }
      if (m.who && !m.me) { g.fillStyle = '#6b7280'; g.font = `600 26px ${FONT}`; g.fillText(m.who, 44, y + 6); y += 36; g.font = `${big ? 900 : 500} ${fs}px ${FONT}`; }
      const lines = wrap(g, m.text, 380); const bw = Math.max(...lines.map(l => g.measureText(l).width)) + 56; const bh = lines.length * fs * 1.25 + 40; const x = m.me ? w - bw - 30 : 30;
      g.fillStyle = m.color || (m.me ? '#2f80ed' : '#ffffff'); rr(g, x, y, bw, bh, 34); g.fill(); if (!m.me && !m.color) { g.strokeStyle = '#d6dae2'; g.lineWidth = 2; g.stroke(); }
      g.fillStyle = m.me || m.color ? '#fff' : '#1b1b1b'; lines.forEach((l, i) => g.fillText(l, x + 28, y + 20 + fs * (i + 1) * 1.1)); y += bh + 22;
    }
    if (o.typing) { g.fillStyle = '#fff'; rr(g, 30, y, 140, 70, 34); g.fill(); g.fillStyle = '#9aa0aa'; [70, 100, 130].forEach(cx => { g.beginPath(); g.arc(cx, y + 35, 9, 0, 7); g.fill(); }); g.font = `500 26px ${FONT}`; g.fillText((o.typing === true ? 'Nanay' : o.typing) + ' is typing…', 190, y + 44); }
    g.fillStyle = '#fff'; g.fillRect(0, h - 140, w, 140); g.fillStyle = '#e8ebf1'; rr(g, 30, h - 112, w - 140, 76, 38); g.fill();
    if (o.draft) { g.fillStyle = '#1b1b1b'; g.font = `500 30px ${FONT}`; g.fillText(o.draft, 56, h - 62); if (o.strike) { g.strokeStyle = '#e63946'; g.lineWidth = 4; g.beginPath(); g.moveTo(56, h - 72); g.lineTo(56 + g.measureText(o.draft).width, h - 72); g.stroke(); } }
    g.fillStyle = '#2f80ed'; g.beginPath(); g.arc(w - 64, h - 74, 36, 0, 7); g.fill();
  });
}
export function bankScreen(amount, loading = false) {
  return canvas(540, 1140, (g, w, h) => {
    g.fillStyle = '#f2f5f3'; g.fillRect(0, 0, w, h); g.fillStyle = '#1e7d3a'; g.fillRect(0, 0, w, 230); g.fillStyle = '#fff'; g.font = `800 48px ${FONT}`; g.fillText('MyBank', 40, 110); g.font = `500 30px ${FONT}`; g.fillText('Savings Account', 40, 170);
    if (loading) { g.strokeStyle = '#1e7d3a'; g.lineWidth = 14; g.lineCap = 'round'; g.beginPath(); g.arc(w / 2, 520, 70, -.5, 2.2); g.stroke(); return; }
    g.fillStyle = '#fff'; rr(g, 30, 290, w - 60, 330, 30); g.fill(); g.fillStyle = '#6b7280'; g.font = `500 30px ${FONT}`; g.fillText('Available balance', 70, 370); g.fillStyle = '#111'; g.font = `900 92px ${FONT}`; g.fillText(amount, 60, 500); g.fillStyle = '#c0392b'; g.font = `600 28px ${FONT}`; g.fillText('Last deposit: — ', 70, 575);
    ['Padala → Nanay   -₱25,000', 'Padala → Nanay   -₱25,000', 'Padala → Nanay   -₱25,000'].forEach((t, i) => { g.fillStyle = '#fff'; rr(g, 30, 670 + i * 120, w - 60, 100, 20); g.fill(); g.fillStyle = '#333'; g.font = `500 30px ${FONT}`; g.fillText(t, 60, 732 + i * 120); });
  });
}
export async function videoScreen(who, o) {
  const img = await svgImage(charSVG(CAST[who], o));
  return canvas(540, 1140, (g, w, h) => { const gr = g.createLinearGradient(0, 0, 0, h); gr.addColorStop(0, '#f6d58e'); gr.addColorStop(1, '#a87a3c'); g.fillStyle = gr; g.fillRect(0, 0, w, h); g.fillStyle = 'rgba(80,50,20,.5)'; g.fillRect(380, 80, 120, 170); g.drawImage(img, -20, 160, 580, 1160); g.fillStyle = 'rgba(0,0,0,.35)'; g.fillRect(0, 0, w, 120); g.fillStyle = '#fff'; g.font = `700 40px ${FONT}`; g.fillText('Nanay', 40, 78); g.fillStyle = '#e63946'; g.beginPath(); g.arc(w / 2, h - 110, 56, 0, 7); g.fill(); });
}
export async function gradScreen() {
  const a = await svgImage(charSVG(CAST.jun, { ex: 'happy', pose: 'wave' })), b = await svgImage(charSVG(CAST.bea, { ex: 'happy', pose: 'wave' }));
  return canvas(540, 1140, (g, w, h) => { const gr = g.createLinearGradient(0, 0, 0, h); gr.addColorStop(0, '#2b2a4a'); gr.addColorStop(1, '#6a4b2a'); g.fillStyle = gr; g.fillRect(0, 0, w, h); g.fillStyle = '#ffd77a'; g.globalAlpha = .25; g.fillRect(0, 420, w, 40); g.globalAlpha = 1; g.drawImage(a, -10, 300, 300, 600); g.drawImage(b, 250, 320, 290, 580); g.fillStyle = '#c0392b'; rr(g, 30, 40, 150, 60, 12); g.fill(); g.fillStyle = '#fff'; g.font = `900 40px ${FONT}`; g.fillText('● LIVE', 44, 84); g.font = `700 34px ${FONT}`; g.fillText('Graduation 2024', 40, 1050); g.fillStyle = 'rgba(255,255,255,.85)'; g.font = `500 28px ${FONT}`; g.fillText('Poor connection…', 300, 160); });
}

// =================================================================================================
// SETS
// =================================================================================================
function nightLights(scene, moonDir = [-1, 1.4, -2], k = 1) {
  scene.add(new THREE.HemisphereLight('#4a62a8', '#1a1a26', .9 * k));
  const d = new THREE.DirectionalLight('#9fb5ff', 1.4 * k); d.position.set(...moonDir.map(v => v * 10)); d.castShadow = true; d.shadow.mapSize.set(2048, 2048); const c = d.shadow.camera; c.left = c.bottom = -12; c.right = c.top = 12; c.far = 80; d.shadow.bias = -0.0005; d.shadow.radius = 3; scene.add(d);
}
function skyline(scene, z0 = -60, seed = 3, n = 70) {
  const r = rng(seed); const dark = M('#151a28', { rough: 1 });
  for (let i = 0; i < n; i++) {
    const w = 8 + r() * 16, d = 8 + r() * 12, h = 10 + r() * (r() > .88 ? 110 : 45);
    const x = (r() - .5) * 520, z = z0 - 40 - r() * 220;
    const wt = TX.windows(Math.floor(r() * 999), .35 + r() * .3); wt.repeat.set(Math.max(1, w / 8), Math.max(1, h / 16));
    const mat = new THREE.MeshStandardMaterial({ color: '#131826', roughness: 1, emissive: '#ffffff', emissiveMap: wt, emissiveIntensity: 1.1 });
    box(scene, w, h, d, mat, x, 0, z, { cast: false, recv: false });
    if (h > 90) { cyl(scene, .2, 1.6, 40, dark, x, h, z, 6, { cast: false }); glowSprite(scene, '#ff5a5a', 6, x, h + 40, z, .9); }
  }
  plane(scene, 1200, 1200, M('#0d111b'), 0, -0.02, z0 - 200, { rx: -Math.PI / 2 });
}

export const SETS = {
  async rooftop(scene, o) {
    const dawn = o.dawn;
    if (dawn) { sky(scene, [[0, '#3b4a7a'], [.42, '#8a6a8f'], [.5, '#f0a47a'], [.53, '#ffd6a0'], [1, '#3a3040']], 0); scene.fog = new THREE.FogExp2('#c99a8f', .006); }
    else { sky(scene, [[0, '#060b1c'], [.4, '#14254a'], [.5, '#2c4a7a'], [.53, '#3b5583'], [1, '#0b1020']], 600, 2); scene.fog = new THREE.FogExp2('#1b2a4c', .007); }
    // floor + parapet
    plane(scene, 30, 30, M('#fff', { map: TX.concrete([6, 6], '#7f8288') }), 0, 0, 0, { rx: -Math.PI / 2 });
    const wallM = M('#fff', { map: TX.concrete([4, .4], '#9a9ca2', 7) });
    box(scene, 20, 1.05, .3, wallM, 0, 0, -6); box(scene, .3, 1.05, 14, wallM, -7, 0, 0); box(scene, .3, 1.05, 14, wallM, 7, 0, 0);
    box(scene, 20.2, .08, .45, M('#b0b2b8', { map: TX.concrete([4, .2], '#b4b6bb', 9) }), 0, 1.05, -6);
    // water tank on stand
    const steel = M('#9aa3ad', { rough: .5, metal: .4, map: TX.corrugated([3, 1], '#b9c0c7', false) });
    for (const [dx, dz] of [[-.6, -.6], [.6, -.6], [-.6, .6], [.6, .6]]) box(scene, .08, .9, .08, M('#555'), 3.2 + dx, 0, -3.6 + dz);
    cyl(scene, .95, .95, 1.6, steel, 3.2, .9, -3.6); cyl(scene, .98, .98, .06, M('#7d858e'), 3.2, 2.5, -3.6);
    // AC units
    const acM = M('#d8d8d2', { map: TX.concrete([1, 1], '#d9d9d3', 4) });
    for (const [x, z] of [[-3.4, -5.2], [-2.3, -5.2]]) { box(scene, .9, .65, .5, acM, x, 0, z); const fan = cyl(scene, .22, .22, .02, M('#444'), x, .32, z + .26, 20, { rx: Math.PI / 2 }); }
    // stairwell hut with warm bulb
    const hutM = M('#fff', { map: TX.plaster([2, 1], '#b9b2a4', 3) });
    box(scene, 2.4, 2.6, 2.2, hutM, -5.2, 0, 1.6); box(scene, .9, 2, .05, M('#5b3a22', { map: TX.planks([1, 1], '#5b3a22') }), -4.3, 0, .48);
    bulb(scene, -4.3, 2.25, .42, '#ffb35c', dawn ? 1 : 5, 9, .05);
    // laundry line with uniforms
    box(scene, .05, 2.1, .05, M('#666'), -3, 0, -2.2); box(scene, .05, 2.1, .05, M('#666'), 2.2, 0, -2.2);
    const line = new THREE.Mesh(new THREE.CylinderGeometry(.006, .006, 5.2, 4), M('#ccc')); line.rotation.z = Math.PI / 2; line.position.set(-.4, 2.0, -2.2); scene.add(line);
    const clothes = ['#2457c5', '#2457c5', '#f2f2ee', '#8f939c', '#2457c5', '#c0392b'];
    clothes.forEach((c, i) => { const m = plane(scene, .55, .8, M(c, { map: TX.fabric([2, 2], c, '#000'), side: THREE.DoubleSide }), -2.5 + i * .8, 1.6, -2.2, { cast: true }); m.rotation.y = .05 * (i % 2 ? 1 : -1); });
    // potted plant + chair
    cyl(scene, .25, .2, .45, M('#a0522d'), 5.6, 0, -4.8); sph(scene, .45, M('#3f6f3a'), 5.6, .85, -4.8);
    box(scene, .5, .45, .5, M('#2e86c1', { rough: .5 }), -1.2, 0, -4.4); box(scene, .5, .5, .06, M('#2e86c1', { rough: .5 }), -1.2, .45, -4.65);
    skyline(scene, -90, 11, 90);
    if (o.moon) moon(scene, o.moon, o.moonR || 6);
    if (dawn) { sun(scene, o.sun || [-30, 18, -200], 9); const s = new THREE.DirectionalLight('#ffc48a', 2.2); s.position.set(-10, 6, -40); s.castShadow = true; s.shadow.mapSize.set(2048, 2048); const c = s.shadow.camera; c.left = c.bottom = -10; c.right = c.top = 10; scene.add(s); scene.add(new THREE.HemisphereLight('#f2b8a0', '#3a3040', 1.1)); }
    else nightLights(scene, o.moonDir || [-1, 1.3, -2.2]);
  },

  async dorm(scene, o) {
    sky(scene, [[0, '#0b1326'], [1, '#1d2c4a']]); scene.fog = new THREE.FogExp2('#0e1830', .02);
    const room = { w: 5, d: 6, h: 2.8 };
    plane(scene, room.w, room.d, M('#fff', { map: TX.tiles([3, 3.6], '#b9b6ae', '#a9a59c', '#7e7a72', false) }), 0, 0, 0, { rx: -Math.PI / 2 });
    const wallM = M('#fff', { map: TX.plaster([2, 1], '#7f9a9f', 4) });
    plane(scene, room.w, room.h, wallM, 0, room.h / 2, -room.d / 2); plane(scene, room.d, room.h, wallM, -room.w / 2, room.h / 2, 0, { ry: Math.PI / 2 }); plane(scene, room.d, room.h, wallM, room.w / 2, room.h / 2, 0, { ry: -Math.PI / 2 });
    plane(scene, room.w, room.d, M('#cfd3d6', { map: TX.plaster([2, 2], '#c9ccce', 8) }), 0, room.h, 0, { rx: Math.PI / 2 });
    // window with city glow (right wall)
    const win = TX.windows(77, .5); win.repeat.set(2, 1);
    plane(scene, 1.3, 1.0, new THREE.MeshBasicMaterial({ map: win, color: '#9fb3ff' }), room.w / 2 - .01, 1.7, -1.2, { ry: -Math.PI / 2 });
    box(scene, .06, 1.12, 1.42, M('#d8d8d8'), room.w / 2 - .04, 1.14, -1.2); box(scene, .05, .04, 1.3, M('#d8d8d8'), room.w / 2 - .05, 1.68, -1.2);
    const mn = new THREE.DirectionalLight('#7f9cff', 1.3); mn.position.set(8, 6, -1.2); mn.castShadow = true; mn.shadow.mapSize.set(2048, 2048); scene.add(mn);
    scene.add(new THREE.HemisphereLight('#4a5f9a', '#1a1a20', .55));
    // bunk beds
    const metal = M('#8a94a6', { rough: .4, metal: .6 }), mattress = M('#e8e4dc', { map: TX.fabric([2, 3], '#e3ded3', '#b8b2a5') });
    const blankets = ['#3b5b8c', '#8c3b4f', '#4f7a54', '#6d5a8f', '#c48a3a', '#335f6b'];
    const bunk = (x, z, ry, k) => {
      const g = new THREE.Group(); g.position.set(x, 0, z); g.rotation.y = ry; scene.add(g);
      for (const [px, pz] of [[-.48, -1], [.48, -1], [-.48, 1], [.48, 1]]) box(g, .05, 2.05, .05, metal, px, 0, pz);
      for (const yy of [.35, 1.35]) { box(g, 1.0, .06, 2.05, metal, 0, yy, 0); box(g, .92, .16, 1.95, mattress, 0, yy + .06, 0); box(g, .5, .1, .3, M('#fafafa'), 0, yy + .22, -.78); }
      box(g, .9, .35, 1.2, M(blankets[k], { map: TX.fabric([2, 2], blankets[k], '#000') }), 0, .5, .3, { cast: true });
      // curtain hanging from top bunk (privacy), half open
      const cur = plane(g, .9, .95, M(blankets[(k + 3) % 6], { map: TX.fabric([2, 2], blankets[(k + 3) % 6], '#000'), side: THREE.DoubleSide }), .25, .9, 1.02, { cast: true });
      box(g, .03, 1.0, .03, metal, -.5, .4, 1.04, { cast: false });
      if (!(o.noTop && k === 0)) box(g, .9, .32, 1.1, M(blankets[(k + 1) % 6], { map: TX.fabric([2, 2], blankets[(k + 1) % 6], '#000') }), 0, 1.5, .25);
      return g;
    };
    bunk(-1.9, -1.4, 0, 0); bunk(-1.9, 1.3, 0, 2); bunk(1.9, 1.6, 0, 4);
    // lockers, table, kettle, noodles, calendar, family photo
    for (let i = 0; i < 3; i++) box(scene, .5, 1.8, .5, M('#7d8b99', { rough: .5, metal: .4 }), 2.2, 0, -2.7 + i * .52 + .3);
    box(scene, 1.0, .05, .6, M('#8a6a48', { map: TX.planks([1, 1], '#8a6a48', false) }), .3, .72, -2.6); for (const [dx, dz] of [[-.45, -.25], [.45, -.25], [-.45, .25], [.45, .25]]) box(scene, .04, .72, .04, M('#555'), .3 + dx, 0, -2.6 + dz);
    cyl(scene, .07, .09, .2, M('#d0d4d8', { rough: .3, metal: .7 }), .05, .77, -2.6); cyl(scene, .05, .04, .11, M('#f4efe4'), .45, .77, -2.55); cyl(scene, .052, .052, .03, M('#e74c3c'), .45, .85, -2.55);
    plane(scene, .45, .5, M('#fff', { map: TX.label(256, 280, (g, w, h) => { g.fillStyle = '#fbfbf7'; g.fillRect(0, 0, w, h); g.fillStyle = '#c0392b'; g.fillRect(0, 0, w, 50); g.fillStyle = '#fff'; g.font = '700 30px Inter'; g.fillText('NOVEMBER', 50, 36); g.strokeStyle = '#c0392b'; g.lineWidth = 5; for (let i = 0; i < 24; i++) { const x = 20 + (i % 6) * 38, y = 70 + Math.floor(i / 6) * 48; g.beginPath(); g.moveTo(x, y); g.lineTo(x + 24, y + 30); g.moveTo(x + 24, y); g.lineTo(x, y + 30); g.stroke(); } }) }), -.4, 1.75, -2.99);
    // reading lamp clipped to Carla's bunk (warm practical)
    bulb(scene, -1.75, 1.25, -.35, '#ffc070', o.lamp ?? 1.2, 4, .03);
    if (o.topLamp) bulb(scene, -1.45, 2.3, -.5, '#ffc070', o.topLamp, 3, .03);
    if (o.tableLamp) { const l = new THREE.PointLight('#ffc070', o.tableLamp, 3, 1.6); l.position.set(.1, 1.6, -2.2); l.castShadow = true; scene.add(l); }
  },

  async naia(scene, o) {
    sky(scene, [[0, '#7fb2d9'], [1, '#dbe9f2']]); scene.fog = new THREE.Fog('#d8e4ec', 10, 45);
    plane(scene, 30, 30, M('#fff', { map: TX.tiles([10, 10], '#e6e2da', '#d8d3ca', '#b7b0a5', true), rough: .25 }), 0, 0, -5, { rx: -Math.PI / 2 });
    // glass wall with bright outside
    const out = TX.label(512, 256, (g, w, h) => { const gr = g.createLinearGradient(0, 0, 0, h); gr.addColorStop(0, '#9cc8ea'); gr.addColorStop(.7, '#e6f1f7'); gr.addColorStop(.71, '#9a9a90'); gr.addColorStop(1, '#7c7c72'); g.fillStyle = gr; g.fillRect(0, 0, w, h); g.fillStyle = '#f4f4f4'; g.beginPath(); g.ellipse(300, 150, 120, 16, 0, 0, 7); g.fill(); g.fillRect(260, 110, 30, 40); g.fillStyle = '#c0392b'; g.fillRect(400, 125, 26, 25); });
    plane(scene, 24, 6, new THREE.MeshBasicMaterial({ map: out }), 0, 3, -9);
    for (let i = -6; i <= 6; i++) box(scene, .12, 6, .12, M('#6d7b88', { metal: .6, rough: .4 }), i * 2, 0, -8.9);
    box(scene, 26, .2, 3, M('#c8ccd0'), 0, 6, -8);
    const sign = TX.label(512, 96, (g, w, h) => { g.fillStyle = '#1d2b3a'; g.fillRect(0, 0, w, h); g.fillStyle = '#ffd24a'; g.font = '800 54px Inter'; g.fillText('✈ DEPARTURES', 40, 66); });
    plane(scene, 3.2, .6, new THREE.MeshBasicMaterial({ map: sign, toneMapped: false }), -1.2, 4.3, -6);
    // barrier
    for (let i = -4; i <= 4; i++) { cyl(scene, .04, .04, 1, M('#cfd5da', { metal: .8, rough: .2 }), i * 1.1, 0, -2.6); cyl(scene, .12, .12, .03, M('#aab'), i * 1.1, 0, -2.6); }
    const rope = cyl(scene, .02, .02, 9, M('#b0303a'), 0, .9, -2.6, 8, { rz: Math.PI / 2 }); rope.position.y = .92;
    scene.add(new THREE.HemisphereLight('#ffffff', '#b8b0a0', 1.6));
    const s = new THREE.DirectionalLight('#fff3dc', 2.2); s.position.set(-3, 8, -10); s.castShadow = true; s.shadow.mapSize.set(2048, 2048); const c = s.shadow.camera; c.left = c.bottom = -10; c.right = c.top = 10; scene.add(s);
    // suitcase
    const sc = new THREE.Group(); sc.position.set(...(o.suitcase || [.55, 0, .4])); scene.add(sc);
    box(sc, .42, .62, .24, M('#7d3c2b', { rough: .6 }), 0, .06, 0); box(sc, .44, .05, .26, M('#c9a033'), 0, .35, 0);
    box(sc, .03, .5, .03, M('#333', { metal: .6 }), -.1, .68, 0); box(sc, .03, .5, .03, M('#333', { metal: .6 }), .1, .68, 0); box(sc, .23, .03, .04, M('#222'), 0, 1.17, 0);
    for (const dx of [-.15, .15]) cyl(sc, .045, .045, .04, M('#111'), dx, .045, .1, 16, { rz: Math.PI / 2 });
    plane(sc, .18, .1, M('#fff', { map: TX.label(128, 64, (g) => { g.fillStyle = '#f5f0dc'; g.fillRect(0, 0, 128, 64); g.fillStyle = '#c0392b'; g.font = '700 22px Inter'; g.fillText('CARLA', 20, 40); }) }), 0, .45, .121);
  },

  async hotel(scene, o) {
    sky(scene, [[0, '#2a1a10'], [1, '#2a1a10']]); scene.fog = new THREE.FogExp2('#4a3020', .05);
    const L_ = 20;
    plane(scene, 2.6, L_, M('#fff', { map: TX.carpet([2, 14]) }), 0, 0, -L_ / 2 + 2, { rx: -Math.PI / 2 });
    const panel = M('#fff', { map: TX.plaster([6, 1], '#e8d9bd', 6) });
    plane(scene, L_, 2.9, panel, -1.3, 1.45, -L_ / 2 + 2, { ry: Math.PI / 2 }); plane(scene, L_, 2.9, panel, 1.3, 1.45, -L_ / 2 + 2, { ry: -Math.PI / 2 });
    const wain = M('#fff', { map: TX.planks([10, 1], '#5a3a22', true) });
    plane(scene, L_, .9, wain, -1.29, .45, -L_ / 2 + 2, { ry: Math.PI / 2 }); plane(scene, L_, .9, wain, 1.29, .45, -L_ / 2 + 2, { ry: -Math.PI / 2 });
    plane(scene, 2.6, L_, M('#efe6d6'), 0, 2.9, -L_ / 2 + 2, { rx: Math.PI / 2 });
    plane(scene, 2.6, 2.9, M('#fff', { map: TX.plaster([1, 1], '#d9c7a5') }), 0, 1.45, -L_ + 2);
    const doorM = M('#4a2c18', { map: TX.planks([1, 1], '#4a2c18') }), gold = M('#c9a033', { metal: .8, rough: .3 });
    for (let i = 0; i < 6; i++) {
      const z = -1 - i * 3; const side = i % 2 ? 1 : -1;
      box(scene, .06, 2.15, 1.0, doorM, side * 1.27, 0, z); box(scene, .07, 2.25, .06, gold, side * 1.265, 0, z - .52); box(scene, .07, 2.25, .06, gold, side * 1.265, 0, z + .52); sph(scene, .03, gold, side * 1.22, 1.05, z + .35);
      const sx = -side * 1.24, sz = z - 1.3; box(scene, .05, .22, .12, gold, sx, 1.8, sz, { cast: false }); bulb(scene, sx - side * -.0, 2.02, sz, '#ffcf80', 2.2, 5, .045, i < 2);
      plane(scene, .5, .6, M('#fff', { map: TX.label(128, 160, (g) => { g.fillStyle = '#c9a033'; g.fillRect(0, 0, 128, 160); g.fillStyle = '#3d2b1f'; g.fillRect(8, 8, 112, 144); g.fillStyle = '#7fa37a'; g.fillRect(16, 16, 96, 128); }) }), -side * 1.27, 1.6, z, { ry: side * -Math.PI / 2 });
    }
    scene.add(new THREE.HemisphereLight('#ffe2b8', '#3a2010', .6));
    // housekeeping cart
    const c = new THREE.Group(); c.position.set(...(o.cart || [.45, 0, -.4])); scene.add(c);
    const chrome = M('#cfd5da', { metal: .9, rough: .25 });
    for (const [dx, dz] of [[-.4, -.22], [.4, -.22], [-.4, .22], [.4, .22]]) { box(c, .03, 1.0, .03, chrome, dx, .08, dz); cyl(c, .05, .05, .03, M('#111'), dx, .02, dz, 12, { rz: Math.PI / 2 }); }
    for (const yy of [.12, .5, .9]) box(c, .85, .03, .48, M('#e6e6e6'), 0, yy, 0);
    for (let i = 0; i < 4; i++) for (const yy of [.53, .93]) box(c, .18, .12, .4, M('#fbfbf8', { map: TX.fabric([1, 1], '#fbfbf8', '#ddd') }), -.3 + i * .2, yy, 0);
    box(c, .22, .25, .35, M('#f1c40f'), -.28, .15, 0); box(c, .1, .3, .1, M('#2e86c1', { rough: .3 }), .25, .15, -.1); box(c, .1, .25, .1, M('#27ae60', { rough: .3 }), .25, .15, .1);
  },

  async province(scene, o) {
    sky(scene, [[0, '#4f7fb8'], [.42, '#f2b874'], [.5, '#f9d79a'], [1, '#8a6a4a']]); scene.fog = new THREE.FogExp2('#f2c890', .012);
    plane(scene, 120, 120, M('#fff', { map: TX.grass([30, 30]) }), 0, 0, 0, { rx: -Math.PI / 2 });
    plane(scene, 3, 30, M('#fff', { map: TX.dirt([1, 10]) }), 0, .01, 8, { rx: -Math.PI / 2 });
    const hw = M('#fff', { map: TX.plaster([3, 2], '#f2c2a0', 5) }), trim = M('#e7a77e');
    const h = new THREE.Group(); scene.add(h);
    box(h, 6, 2.8, 5, hw, 0, 0, -3); box(h, 6.2, .15, 5.2, trim, 0, 2.8, -3); box(h, 6, 2.6, 5, hw, 0, 2.95, -3);
    const roof = new THREE.Mesh(new THREE.ConeGeometry(4.8, 1.8, 4, 1), M('#b5523b', { map: TX.corrugated([6, 2], '#c0603f', false) })); roof.rotation.y = Math.PI / 4; roof.position.set(0, 6.45, -3); roof.castShadow = true; h.add(roof);
    const winM = M('#ffe9a8', { emissive: '#ffd27a', ei: .35, rough: .2 }), frame = M('#fff');
    for (const [x, y] of [[-1.7, 1], [1.7, 1], [-1.7, 3.9], [1.7, 3.9]]) { box(h, 1.2, 1.1, .08, frame, x, y - .05, -.46); box(h, 1.05, .95, .1, winM, x, y, -.45); box(h, .04, .95, .12, frame, x, y, -.44); }
    box(h, 1.1, 2.1, .1, M('#7a4b2b', { map: TX.planks([1, 1], '#7a4b2b') }), 0, 0, -.45);
    box(h, 2.2, .1, 1.4, M('#d9d2c4'), 0, 2.85, .15); for (let i = 0; i < 6; i++) box(h, .04, .8, .04, M('#333'), -1 + i * .4, 2.95, .82);
    // gate & fence
    for (let i = -10; i <= 10; i++) if (Math.abs(i) > 2) box(scene, .06, 1.4, .06, M('#2b2b2b', { metal: .5 }), i * .45, 0, 3);
    box(scene, 9.5, .06, .06, M('#2b2b2b', { metal: .5 }), 0, 1.35, 3); box(scene, 9.5, .06, .06, M('#2b2b2b', { metal: .5 }), 0, .2, 3);
    for (let i = -2; i <= 2; i++) box(scene, .05, 1.6, .05, M('#2b2b2b', { metal: .5 }), i * .4, 0, 3.05);
    box(scene, .35, 1.8, .35, hw, -1.2, 0, 3); box(scene, .35, 1.8, .35, hw, 1.2, 0, 3);
    // scaffolding remnants, hollow blocks, sand pile
    const bamboo = M('#c9b06a', { rough: .7 });
    for (const x of [3.4, 4.2]) for (const z of [-1, -4]) cyl(scene, .05, .05, 6, bamboo, x, 0, z, 8);
    for (const y of [1.5, 3, 4.5]) cyl(scene, .04, .04, 3, bamboo, 3.8, y, -1, 8, { rz: Math.PI / 2 });
    for (let i = 0; i < 3; i++) for (let j = 0; j < 4; j++) box(scene, .4, .2, .2, M('#a9a9a2', { map: TX.concrete([1, 1], '#aaa', i * 4 + j) }), 4.2 + j * .42, i * .2, 1.4);
    const sand = new THREE.Mesh(new THREE.ConeGeometry(1, .7, 24), M('#d8c08a', { map: TX.dirt([2, 2]) })); sand.position.set(-4, .35, 1.5); sand.castShadow = sand.receiveShadow = true; scene.add(sand);
    // mango tree + banana
    const tree = (x, z, s = 1) => { cyl(scene, .18 * s, .28 * s, 3 * s, M('#5b3d24', { map: TX.planks([1, 2], '#5b3d24') }), x, 0, z, 10); for (const [dx, dy, dz, r] of [[0, 3.6, 0, 1.6], [1, 3.2, .4, 1.1], [-1, 3.3, -.3, 1.2], [.2, 4.4, -.2, 1.1]]) sph(scene, r * s, M('#3f6f3a', { map: TX.grass([1, 1]) }), x + dx * s, dy * s, z + dz * s, { seg: 12 }); };
    tree(-6, -1, 1.1); tree(7, -6, .9); tree(-12, -14, 1.3); tree(14, -18, 1.4);
    // old shack ghost (time-lapse)
    if (o.ghost) { const gm = M('#8a6a4a', { transparent: true, opacity: .25, depthWrite: false }); box(scene, 4, 2.4, 3.5, gm, 0, 0, -2.5, { cast: false }); }
    sun(scene, o.sun || [60, 30, -160], 12);
    const s = new THREE.DirectionalLight('#ffcc8a', 2.8); s.position.set(25, 14, 30); s.castShadow = true; s.shadow.mapSize.set(2048, 2048); const c = s.shadow.camera; c.left = c.bottom = -15; c.right = c.top = 15; c.far = 100; scene.add(s);
    scene.add(new THREE.HemisphereLight('#ffd9a8', '#4a5a30', 1.2));
  },

  async carlaRoom(scene, o) {
    sky(scene, [[0, '#f6d7a8'], [1, '#f6d7a8']]); scene.fog = new THREE.FogExp2('#f0d0a0', .03);
    plane(scene, 4, 4, M('#fff', { map: TX.tiles([3, 3], '#e9dcc8', '#d9c9b0', '#b4a38a', true), rough: .35 }), 0, 0, 0, { rx: -Math.PI / 2 });
    const wm = M('#fff', { map: TX.plaster([2, 1], '#f1c9a8', 12) });
    plane(scene, 4, 2.8, wm, 0, 1.4, -2); plane(scene, 4, 2.8, wm, -2, 1.4, 0, { ry: Math.PI / 2 }); plane(scene, 4, 2.8, wm, 2, 1.4, 0, { ry: -Math.PI / 2 }); plane(scene, 4, 2.8, wm, 0, 1.4, 2, { ry: Math.PI });
    plane(scene, 4, 4, M('#f6efe6'), 0, 2.8, 0, { rx: Math.PI / 2 });
    // window (left wall) with sunbeam
    plane(scene, 1.2, 1.2, new THREE.MeshBasicMaterial({ color: new THREE.Color('#fff4d0').multiplyScalar(1.1), toneMapped: false }), -1.99, 1.7, -.6, { ry: Math.PI / 2 });
    box(scene, .05, 1.3, .06, M('#fff'), -1.97, 1.05, -.6); box(scene, .05, .05, 1.3, M('#fff'), -1.97, 1.68, -.6);
    const s = new THREE.SpotLight('#ffe2a8', 16, 12, .5, .5, 1.2); s.position.set(-3.5, 3, -.6); s.target.position.set(.6, 0, .2); s.castShadow = true; s.shadow.mapSize.set(2048, 2048); scene.add(s, s.target);
    const beam = new THREE.Mesh(new THREE.CylinderGeometry(.55, 1.2, 4.2, 24, 1, true), B('#ffe6b0', { transparent: true, opacity: .09, add: true, depthWrite: false, side: THREE.DoubleSide }));
    beam.position.set(-.5, 1.1, -.3); beam.rotation.z = -1.0; scene.add(beam);
    const r = rng(4); const dust = new THREE.BufferGeometry(); const p = []; for (let i = 0; i < 160; i++) p.push(-1.4 + r() * 2.4, .4 + r() * 1.8, -.8 + r() * 1.1); dust.setAttribute('position', new THREE.Float32BufferAttribute(p, 3)); scene.add(new THREE.Points(dust, new THREE.PointsMaterial({ color: '#fff3d0', size: .012, transparent: true, opacity: .9 })));
    scene.add(new THREE.HemisphereLight('#ffe8cc', '#a08060', .6));
    // bed in plastic
    box(scene, 1.5, .35, 2.0, M('#8a5a34', { map: TX.planks([1, 1], '#8a5a34') }), .6, 0, -.9); box(scene, 1.5, .9, .08, M('#8a5a34', { map: TX.planks([1, 1], '#8a5a34') }), .6, 0, -1.92);
    box(scene, 1.42, .22, 1.92, M('#e9e3f2', { map: TX.fabric([2, 2], '#ebe5f3', '#c9c1da') }), .6, .35, -.9); box(scene, .6, .14, .35, M('#fff'), .6, .57, -1.6);
    const plastic = new THREE.MeshPhysicalMaterial({ color: '#ffffff', transparent: true, opacity: .28, roughness: .05, metalness: 0, clearcoat: 1, side: THREE.DoubleSide, depthWrite: false });
    box(scene, 1.48, .3, 1.98, plastic, .6, .34, -.9, { cast: false }); box(scene, .66, .2, .4, plastic, .6, .55, -1.6, { cast: false });
    // empty wardrobe, door + crayon sign
    box(scene, .9, 2, .55, M('#a8794d', { map: TX.planks([1, 1], '#a8794d') }), 1.5, 0, 1.2);
    box(scene, .9, 2.1, .06, M('#7a4b2b', { map: TX.planks([1, 1], '#7a4b2b') }), -.6, 0, 1.97);
    const sign = TX.label(256, 160, (g, w, h) => { g.fillStyle = '#fffdf5'; g.fillRect(0, 0, w, h); g.font = '900 44px "Comic Sans MS", Inter'; g.fillStyle = '#e74c3c'; g.fillText("CARLA'S", 24, 62); g.fillStyle = '#2f80ed'; g.fillText('ROOM ♥', 34, 118); g.strokeStyle = '#27ae60'; g.lineWidth = 6; g.beginPath(); g.moveTo(20, 140); g.lineTo(236, 136); g.stroke(); });
    plane(scene, .5, .31, M('#fff', { map: sign }), .6, 1.55, -1.97);
    // plastic-wrapped electric fan still in box
    box(scene, .4, .5, .4, M('#c9a77a', { map: TX.label(128, 128, (g) => { g.fillStyle = '#c9a77a'; g.fillRect(0, 0, 128, 128); g.fillStyle = '#333'; g.font = '700 20px Inter'; g.fillText('FAN', 40, 70); }) }), -1.4, 0, -1.5);
  },

  async padala(scene, o) {
    sky(scene, [[0, '#dfe6e8'], [1, '#dfe6e8']]); scene.fog = new THREE.Fog('#dfe6e8', 8, 30);
    plane(scene, 12, 12, M('#fff', { map: TX.tiles([6, 6], '#d6d9d6', '#c9ccc9', '#999', false), rough: .3 }), 0, 0, 0, { rx: -Math.PI / 2 });
    const wm = M('#fff', { map: TX.plaster([3, 1], '#e8ebe6', 3) });
    plane(scene, 12, 3.2, wm, 0, 1.6, -3); plane(scene, 12, 12, M('#f2f4f2'), 0, 3.2, 0, { rx: Math.PI / 2 });
    for (let i = 0; i < 3; i++) { plane(scene, 1.2, .3, B(new THREE.Color('#ffffff').multiplyScalar(2.2), { toneMapped: false }), -2 + i * 2, 3.19, -1, { rx: Math.PI / 2 }); }
    const rl = new THREE.RectAreaLight ? null : null;
    scene.add(new THREE.HemisphereLight('#f4fbff', '#9aa0a0', 2.2));
    const d = new THREE.DirectionalLight('#ffffff', 1.4); d.position.set(2, 8, 4); d.castShadow = true; d.shadow.mapSize.set(2048, 2048); scene.add(d);
    // counter with glass
    box(scene, 6, 1.05, .7, M('#c0392b', { rough: .5 }), 0, 0, -2.2); box(scene, 6.1, .06, .8, M('#eee'), 0, 1.05, -2.2);
    box(scene, 6, 1.1, .02, new THREE.MeshPhysicalMaterial({ color: '#dff', transparent: true, opacity: .2, roughness: .05 }), 0, 1.11, -2.35, { cast: false });
    // signage + queue number
    const sg = TX.label(512, 128, (g) => { g.fillStyle = '#c0392b'; g.fillRect(0, 0, 512, 128); g.fillStyle = '#fff'; g.font = '900 70px Inter'; g.fillText('PADALA', 40, 90); g.font = '700 30px Inter'; g.fillText('REMITTANCE', 330, 85); });
    plane(scene, 2.6, .65, new THREE.MeshBasicMaterial({ map: sg }), -1.2, 2.6, -2.98);
    const q = TX.label(256, 128, (g) => { g.fillStyle = '#111'; g.fillRect(0, 0, 256, 128); g.fillStyle = '#ff3b3b'; g.font = '900 96px Inter'; g.fillText('047', 40, 105); });
    plane(scene, .9, .45, new THREE.MeshBasicMaterial({ map: q, toneMapped: false, color: new THREE.Color(1.6, 1.6, 1.6) }), 1.9, 2.55, -2.98);
    // posters
    plane(scene, .6, .85, M('#fff', { map: TX.label(128, 180, (g) => { g.fillStyle = '#f1c40f'; g.fillRect(0, 0, 128, 180); g.fillStyle = '#c0392b'; g.font = '900 30px Inter'; g.fillText('₱₱₱', 20, 60); g.fillStyle = '#222'; g.font = '700 18px Inter'; g.fillText('FAST', 30, 110); g.fillText('PADALA', 20, 140); }) }), 2.8, 1.6, -2.98);
    // tower of receipts
    const r = rng(9); const slipM = [M('#fffef7'), M('#eaf2ff'), M('#fff6e0')];
    const tx = o.tower?.[0] ?? .9, tz = o.tower?.[1] ?? -.6;
    for (let i = 0; i < 70; i++) { const m = box(scene, .32, .035, .22, slipM[i % 3], tx + (r() - .5) * .04, i * .036, tz + (r() - .5) * .04, { ry: (r() - .5) * .5 }); }
    for (let i = 0; i < 10; i++) { const m = plane(scene, .2, .14, slipM[i % 3], tx + (r() - .5) * 1.6, 2.6 + r() * .5, tz + (r() - .5) * .6, { cast: true }); m.rotation.set(r() * 3, r() * 3, r() * 3); m.material = M('#fffef7', { side: THREE.DoubleSide }); }
    // queue chairs
    for (let i = 0; i < 4; i++) { box(scene, .45, .05, .45, M('#2e86c1', { rough: .4 }), -3 + i * .5, .45, 1.2); box(scene, .45, .45, .05, M('#2e86c1', { rough: .4 }), -3 + i * .5, .45, 1.42); }
  },

  async sala(scene, o) {
    sky(scene, [[0, '#0a1124'], [1, '#1d2c4a']]); scene.fog = new THREE.FogExp2('#2a1a0c', .03);
    plane(scene, 6, 6, M('#fff', { map: TX.tiles([4, 4], '#d8c9a8', '#a8574a', '#6b5a48', true), rough: .5 }), 0, 0, 0, { rx: -Math.PI / 2 });
    const wm = M('#fff', { map: TX.planks([3, 1], '#8a6440', true, 6) });
    plane(scene, 6, 3, wm, 0, 1.5, -3); plane(scene, 6, 3, wm, -3, 1.5, 0, { ry: Math.PI / 2 }); plane(scene, 6, 3, wm, 3, 1.5, 0, { ry: -Math.PI / 2 }); plane(scene, 6, 3, wm, 0, 1.5, 3, { ry: Math.PI });
    plane(scene, 6, 6, M('#5a4028', { map: TX.planks([4, 4], '#5a4028', false) }), 0, 3, 0, { rx: Math.PI / 2 });
    // window with moon outside
    plane(scene, 1.1, 1.0, new THREE.MeshBasicMaterial({ map: TX.sky([[0, '#0b1530'], [1, '#2a4a7a']]) }), 1.6, 1.9, -2.99);
    box(scene, 1.2, .06, .08, M('#4a3020'), 1.6, 1.38, -2.96); box(scene, 1.2, .06, .08, M('#4a3020'), 1.6, 2.38, -2.96); box(scene, .06, 1.06, .08, M('#4a3020'), 1.6, 1.38, -2.96);
    sph(scene, .1, B(new THREE.Color('#fff8e0').multiplyScalar(2.5), { toneMapped: false, fog: false }), 1.85, 2.15, -3.05, { cast: false }); glowSprite(scene, '#cfdcff', .9, 1.85, 2.15, -3.0, .6);
    // hanging bulb
    const cord = cyl(scene, .006, .006, .7, M('#111'), 0, 2.3, 0, 4); bulb(scene, 0, 2.25, 0, '#ffc46a', o.bulb ?? 9, 9, .07);
    scene.add(new THREE.HemisphereLight('#ffcf90', '#2a1a10', .35));
    const moonL = new THREE.DirectionalLight('#7f9cff', .5); moonL.position.set(2, 3, -6); scene.add(moonL);
    // altar shelf with Sto. Niño + candle + rosary
    box(scene, 1.0, .05, .35, M('#6b4a2b'), -1.6, 1.4, -2.8);
    cyl(scene, .07, .12, .35, M('#c0392b', { rough: .4 }), -1.6, 1.45, -2.78, 12); sph(scene, .06, M('#f2d9b8'), -1.6, 1.86, -2.78); cyl(scene, .07, .02, .08, M('#d4ac0d', { metal: .7, rough: .3 }), -1.6, 1.92, -2.78, 12);
    cyl(scene, .02, .02, .12, M('#f8f4e6'), -1.3, 1.45, -2.75, 8); bulb(scene, -1.3, 1.6, -2.75, '#ff9f40', 1.2, 3, .02, false);
    // wall clock, calendar, family portrait
    const clk = cyl(scene, .2, .2, .04, M('#fff', { map: TX.label(128, 128, (g) => { g.fillStyle = '#fbf7ef'; g.fillRect(0, 0, 128, 128); g.strokeStyle = '#222'; g.lineWidth = 6; g.beginPath(); g.moveTo(64, 64); g.lineTo(64, 24); g.moveTo(64, 64); g.lineTo(92, 72); g.stroke(); for (let i = 0; i < 12; i++) { const a = i * Math.PI / 6; g.fillStyle = '#222'; g.fillRect(64 + Math.cos(a) * 52 - 3, 64 + Math.sin(a) * 52 - 3, 6, 6); } }) }), .2, 2.3, -2.98, 24, { rx: Math.PI / 2 });
    plane(scene, .5, .4, M('#fff', { map: TX.label(160, 128, (g) => { g.fillStyle = '#6b4a2b'; g.fillRect(0, 0, 160, 128); g.fillStyle = '#c9a77a'; g.fillRect(10, 10, 140, 108); g.fillStyle = '#7a5a3a'; for (let i = 0; i < 5; i++) { g.beginPath(); g.arc(30 + i * 25, 60, 10 + (i === 0 ? 4 : 0), 0, 7); g.fill(); g.fillRect(22 + i * 25, 72, 16, 30); } }) }), -.7, 2.0, -2.98);
    // sofa
    const sofaM = M('#7a2e2e', { map: TX.fabric([3, 1], '#7a2e2e', '#000') });
    box(scene, 2.2, .45, .8, sofaM, -.6, 0, -2.3); box(scene, 2.2, .55, .2, sofaM, -.6, .45, -2.62); box(scene, .2, .3, .8, sofaM, -1.7, .45, -2.3); box(scene, .2, .3, .8, sofaM, .5, .45, -2.3);
    // centre table with medicines + bills
    box(scene, 1.2, .05, .6, M('#6b4a2b', { map: TX.planks([1, 1], '#6b4a2b', false) }), -.4, .45, -1.1); for (const [dx, dz] of [[-.55, -.25], [.55, -.25], [-.55, .25], [.55, .25]]) box(scene, .05, .45, .05, M('#4a3020'), -.4 + dx, 0, -1.1 + dz);
    [['#e67e22', -.75], ['#fafafa', -.62], ['#27ae60', -.5]].forEach(([c, x]) => { cyl(scene, .035, .035, .12, M(c, { rough: .3 }), x, .5, -1.0, 12); cyl(scene, .037, .037, .03, M('#fff'), x, .62, -1.0, 12); });
    const bill = (txt, col, x, rz) => plane(scene, .2, .26, M('#fff', { map: TX.label(128, 160, (g) => { g.fillStyle = '#fbfbf7'; g.fillRect(0, 0, 128, 160); g.fillStyle = col; g.font = '900 20px Inter'; g.fillText(txt, 8, 30); g.fillStyle = '#555'; for (let i = 0; i < 6; i++) g.fillRect(8, 50 + i * 16, 100 - i * 6, 5); }) }), x, .476, -1.15, { rx: -Math.PI / 2, rz });
    bill('MERALCO', '#c0392b', -.2, .2); bill('TUITION', '#2f80ed', 0, -.15); bill('BOTIKA', '#27ae60', -.35, -.4);
    // old TV + cabinet
    box(scene, 1.0, .7, .45, M('#5a3a22', { map: TX.planks([1, 1], '#5a3a22') }), 1.9, 0, -2.6); box(scene, .7, .55, .45, M('#2b2b2b', { rough: .4 }), 1.9, .7, -2.6);
    plane(scene, .55, .4, B('#4a5a7a'), 1.9, .98, -2.37);
  },

  async yard(scene, o) { // flashback, sepia applied in post
    sky(scene, [[0, '#9cc8ea'], [.5, '#f2e2b6'], [1, '#f2e2b6']]); scene.fog = new THREE.FogExp2('#f0dcb0', .02);
    plane(scene, 80, 80, M('#fff', { map: TX.dirt([16, 16]) }), 0, 0, 0, { rx: -Math.PI / 2 });
    const sh = new THREE.Group(); sh.position.set(-.5, 0, -4); scene.add(sh);
    box(sh, 4, 2.3, 3, M('#fff', { map: TX.planks([4, 1], '#7a5a3a', true, 8) }), 0, 0, 0);
    const rf = box(sh, 4.6, .08, 3.6, M('#fff', { map: TX.corrugated([6, 2], '#8f969c', true) }), 0, 2.4, 0, { rz: .08 });
    box(sh, .9, 1.9, .05, M('#4a3624'), .8, 0, 1.52); box(sh, .8, .6, .05, M('#c9b48a', { map: TX.fabric([2, 2], '#c9b48a', '#000') }), -1, 1.0, 1.52);
    // mango tree
    cyl(scene, .25, .38, 3.2, M('#5b3d24', { map: TX.planks([1, 2], '#5b3d24') }), 3.2, 0, -3, 10);
    for (const [dx, dy, dz, r] of [[0, 3.8, 0, 1.9], [1.2, 3.3, .5, 1.3], [-1.1, 3.5, -.4, 1.4], [.2, 4.7, -.2, 1.3]]) sph(scene, r, M('#4f7f3a', { map: TX.grass([1, 1]) }), 3.2 + dx, dy, -3 + dz, { seg: 12 });
    // poso (hand pump)
    cyl(scene, .07, .07, 1, M('#3d5a5a', { metal: .5, rough: .5 }), 2.0, 0, -.6, 12); box(scene, .5, .05, .05, M('#3d5a5a'), 2.2, 1.0, -.6, { rz: -.3 }); cyl(scene, .03, .03, .25, M('#3d5a5a'), 1.95, .7, -.5, 8, { rx: Math.PI / 2 });
    cyl(scene, .25, .22, .3, M('#5d6d7e', { metal: .3 }), 2.0, 0, -.25, 16);
    // clothesline with clothes
    box(scene, .05, 2, .05, M('#6b4a2b'), -3.5, 0, -1.5); box(scene, .05, 2, .05, M('#6b4a2b'), .5, 0, -1.5);
    ['#c0392b', '#f4a6c4', '#2457c5', '#f2f2ee'].forEach((c, i) => plane(scene, .45, .6, M(c, { map: TX.fabric([2, 2], c, '#000'), side: THREE.DoubleSide }), -3 + i * .9, 1.6, -1.5, { cast: true }));
    // tungko (stove) with pot
    for (let i = 0; i < 3; i++) box(scene, .18, .2, .18, M('#8a8a82'), -2.4 + Math.cos(i * 2.1) * .22, 0, .4 + Math.sin(i * 2.1) * .22);
    cyl(scene, .22, .18, .25, M('#222', { metal: .5, rough: .4 }), -2.4, .2, .4, 16);
    glowSprite(scene, '#ff9a3c', .8, -2.4, .12, .4, .7);
    const s = new THREE.DirectionalLight('#ffe0a0', 2.5); s.position.set(8, 10, 4); s.castShadow = true; s.shadow.mapSize.set(2048, 2048); const c = s.shadow.camera; c.left = c.bottom = -10; c.right = c.top = 10; scene.add(s);
    scene.add(new THREE.HemisphereLight('#fff0d0', '#806040', 1.3));
  },
};
