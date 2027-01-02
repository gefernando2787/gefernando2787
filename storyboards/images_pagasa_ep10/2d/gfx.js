// 2D cartoon toolkit for "Ang Huling Voice Message" (copied from "Ang Pangalawang Pamilya"): flat vector look (round white heads, thick ink
// outline, bean bodies, stick limbs), the same house style as "Ang Ninang na Nagtago".
export const WIDE = new URLSearchParams(location.search).get('ar') === '169';   // one engine, two aspects: ?ar=169
const PH = { 45: 1350, 11: 1080 }[new URLSearchParams(location.search).get('ar')];   // still posters: ?ar=45 (Facebook 4:5), ?ar=11 (square)
export const W = WIDE ? 1920 : 1080, H = WIDE ? 1080 : PH || 1920;
export const INK = '#1d1818';
export const FONT = 'Inter, Arial, sans-serif';

export function rng(seed = 1) { let a = seed >>> 0; return () => { a |= 0; a = a + 0x6D2B79F5 | 0; let t = Math.imul(a ^ a >>> 15, 1 | a); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; }; }

// ---------- primitives ----------
export function path(g, pts, close = true) { g.beginPath(); g.moveTo(pts[0][0], pts[0][1]); for (let i = 1; i < pts.length; i++) g.lineTo(pts[i][0], pts[i][1]); if (close) g.closePath(); }
export function fillStroke(g, fill, stroke = INK, lw = 0) { if (fill) { g.fillStyle = fill; g.fill(); } if (stroke && lw) { g.strokeStyle = stroke; g.lineWidth = lw; g.lineJoin = 'round'; g.lineCap = 'round'; g.stroke(); } }
export function rect(g, x, y, w, h, fill, stroke, lw = 0, r = 0) { g.beginPath(); if (r) g.roundRect(x, y, w, h, r); else g.rect(x, y, w, h); fillStroke(g, fill, stroke, lw); }
export function poly(g, pts, fill, stroke, lw = 0) { path(g, pts); fillStroke(g, fill, stroke, lw); }
export function ell(g, x, y, rx, ry, fill, stroke, lw = 0, rot = 0) { g.beginPath(); g.ellipse(x, y, Math.max(.1, rx), Math.max(.1, ry), rot, 0, Math.PI * 2); fillStroke(g, fill, stroke, lw); }
export function circ(g, x, y, r, fill, stroke, lw = 0) { ell(g, x, y, r, r, fill, stroke, lw); }
export function line(g, x1, y1, x2, y2, col = INK, lw = 4) { g.beginPath(); g.moveTo(x1, y1); g.lineTo(x2, y2); g.strokeStyle = col; g.lineWidth = lw; g.lineCap = 'round'; g.stroke(); }
export function curve(g, pts, col = INK, lw = 4) { g.beginPath(); g.moveTo(pts[0][0], pts[0][1]); if (pts.length === 3) g.quadraticCurveTo(pts[1][0], pts[1][1], pts[2][0], pts[2][1]); else if (pts.length === 4) g.bezierCurveTo(pts[1][0], pts[1][1], pts[2][0], pts[2][1], pts[3][0], pts[3][1]); else for (const p of pts.slice(1)) g.lineTo(p[0], p[1]); g.strokeStyle = col; g.lineWidth = lw; g.lineCap = 'round'; g.lineJoin = 'round'; g.stroke(); }
export function text(g, s, x, y, size = 30, col = '#fff', o = {}) { g.save(); g.font = `${o.w || 800} ${size}px ${o.font || FONT}`; g.textAlign = o.align || 'center'; g.textBaseline = o.base || 'middle'; if (o.rot) { g.translate(x, y); g.rotate(o.rot); x = 0; y = 0; } if (o.stroke) { g.strokeStyle = o.stroke; g.lineWidth = o.slw || size * .2; g.lineJoin = 'round'; g.strokeText(s, x, y); } g.fillStyle = col; if (o.maxW) g.fillText(s, x, y, o.maxW); else g.fillText(s, x, y); g.restore(); }
export function shadeHex(hex, f) { const n = parseInt(hex.slice(1), 16); let r = n >> 16, g2 = n >> 8 & 255, b = n & 255; const t = f < 0 ? 0 : 255, p = Math.abs(f); r = Math.round((t - r) * p + r); g2 = Math.round((t - g2) * p + g2); b = Math.round((t - b) * p + b); return '#' + ((1 << 24) + (r << 16) + (g2 << 8) + b).toString(16).slice(1); }
export function lingrad(g, x0, y0, x1, y1, stops) { const gr = g.createLinearGradient(x0, y0, x1, y1); for (const [o, c] of stops) gr.addColorStop(o, c); return gr; }
export function radgrad(g, x, y, r, stops) { const gr = g.createRadialGradient(x, y, 0, x, y, r); for (const [o, c] of stops) gr.addColorStop(o, c); return gr; }
// additive light blob (bulbs, moon, screens)
export function glow(g, x, y, r, col = '#ffd27a', a = .8) { g.save(); g.globalCompositeOperation = 'lighter'; g.globalAlpha = a; g.fillStyle = radgrad(g, x, y, r, [[0, col], [.35, col + '88'], [1, col + '00']]); g.fillRect(x - r, y - r, r * 2, r * 2); g.restore(); }
// light cone (street lamp, flashlight)
export function cone(g, x, y, w0, w1, h, col = '#ffe2a0', a = .35) { g.save(); g.globalCompositeOperation = 'lighter'; g.globalAlpha = a; g.fillStyle = lingrad(g, x, y, x, y + h, [[0, col], [1, col + '00']]); poly(g, [[x - w0, y], [x + w0, y], [x + w1, y + h], [x - w1, y + h]]); g.restore(); }
export function shade(g, fn, col = 'rgba(0,0,0,.18)') { g.save(); fn(); g.clip(); g.fillStyle = col; g.fill(); g.restore(); }
export function tex(w, h, draw) { const c = document.createElement('canvas'); c.width = w; c.height = h; draw(c.getContext('2d'), w, h); return c; }

// ---------- characters ----------
// spec: body colour, bottom colour, pattern, hair kind/colour, accessories. kid:true = child proportions.
export const CAST = {
  // ===== Barangay Pag-asa: series cast (keep these looks in every episode) =====
  baby:  { skin: '#d49a6a', body: '#3f8a5a', bottom: '#3f8a5a', pattern: 'floral', collar: 'round', hair: 'perm', hairCol: '#5a4a44', glasses: '#8a3a2a', lashes: true, apron: true },
  cora:  { skin: '#d9a070', body: '#e0559a', bottom: '#e0559a', pattern: 'floral', collar: 'round', hair: 'curly', hairCol: '#6a2f1c', earrings: true, lips: true, lashes: true },
  tonyo: { skin: '#b97a4c', body: '#2f6f9a', bottom: '#4a4238', collar: 'v', hair: 'short', hairCol: '#9a948a', mustache: true, towel: '#f2f2ee' },
  lira:  { skin: '#e2a878', body: '#b8a0d8', bottom: '#4a5a7a', collar: 'round', hair: 'pony', hairCol: '#2a1a16', lashes: true, tie: '#f2c94c' },
  ligaya: { kid: true, skin: '#d9a070', body: '#e8574a', hair: 'bob', hairCol: '#1e1a1a', lashes: true },   // the girl in the 1996 photo
  ina:   { skin: '#dba57a', body: '#5f9ab0', bottom: '#5f9ab0', pattern: 'floral', collar: 'round', hair: 'long', hairCol: '#221814', lashes: true },
  popoy: { kid: true, skin: '#dca070', body: '#f2c23c', hair: 'short', hairCol: '#1e1a1a', tuft: true },
  dante: { skin: '#c98a5a', body: '#f1ead2', bottom: '#2b2b30', pattern: 'rib', collar: 'v', hair: 'short', hairCol: '#2a2626', mustache: true, lanyard: true },
  jepoy: { skin: '#b97a4c', body: '#d8453a', bottom: '#3a5a8a', sando: true, hair: 'spiky', hairCol: '#1e1a1a' },
  tess:  { skin: '#e0ae84', body: '#6a86b8', bottom: '#4a4a5a', pattern: 'knit', collar: 'v', hair: 'bun', hairCol: '#d8d3cb', glasses: '#444', lashes: true },
  ising: { skin: '#b97a4c', body: '#8a6a42', bottom: '#5a5248', collar: 'v', hair: 'short', hairCol: '#ece8e0', mustache: true, stubble: true, bags: true },
  bong:  { skin: '#a96c42', body: '#4a5058', bottom: '#2e3440', collar: 'round', hair: 'short', hairCol: '#16120f', stubble: true },
  anak:  { skin: '#d9a070', body: '#c9503f', bottom: '#2f3a55', collar: 'v', hair: 'long', hairCol: '#1e1a1a', lashes: true },
  pasahero: { skin: '#b07a52', body: '#2c313c', bottom: '#1c1f27', collar: 'round', jacket: true, hair: 'short', hairCol: '#14110f', stubble: true, brim: true },   // the husband by day: the cap always hides his eyes
  tonyoY: { skin: '#b97a4c', body: '#8a5a3a', bottom: '#4a4238', collar: 'v', hair: 'short', hairCol: '#3a342e', mustache: true },   // eight years ago
  asawa: { skin: '#15151d', body: '#101018', bottom: '#0c0c12', collar: 'round', hair: 'short', hairCol: '#08080c', sil: true },
  sino:  { skin: '#1a1420', body: '#1c1622', bottom: '#141018', hair: 'long', hairCol: '#0e0a12', sil: true },
  benC: { skin: '#c98a5a', body: '#c9702f', bottom: '#3a3f4a', collar: 'round', hair: 'short', hairCol: '#1e1a1a', stubble: true, towel: '#f2f2ee' },
  benCHome: { skin: '#c98a5a', body: '#3d6fa8', bottom: '#3a3f4a', collar: 'round', hair: 'short', hairCol: '#1e1a1a', stubble: true },
  kond: { skin: '#d49a6a', body: '#2f6fd6', bottom: '#2b2f3a', collar: 'v', hair: 'short', hairCol: '#1e1a1a', lanyard: true },
  kanor: { skin: '#d49a6a', body: '#2b3a5a', bottom: '#2b3a5a', collar: 'v', hair: 'short', hairCol: '#9a948a', mustache: true },
  ellaMom: { skin: '#e2a878', body: '#e8a0b0', bottom: '#3d4250', collar: 'round', hair: 'pony', hairCol: '#1e1a1a', lashes: true },
  benWife: { skin: '#d9a070', body: '#f2c94c', bottom: '#f2c94c', pattern: 'floral', collar: 'round', hair: 'bun', hairCol: '#1e1a1a', lashes: true },
  gab: { skin: '#d99a6c', body: '#4a6a8a', bottom: '#2c2c36', pattern: 'knit', collar: 'round', hair: 'short', hairCol: '#1e1a1a', tuft: true },
  gabA: { skin: '#d99a6c', body: '#4a6a8a', bottom: '#2c2c36', pattern: 'knit', collar: 'round', hair: 'short', hairCol: '#1e1a1a', tuft: true },
  gabBlack: { skin: '#d99a6c', body: '#2b2b30', bottom: '#2b2b30', collar: 'round', hair: 'short', hairCol: '#1e1a1a', tuft: true },
  gabWork: { skin: '#d99a6c', body: '#dfe8f3', inner: '#dfe8f3', bottom: '#2c2c36', collar: 'v', hair: 'short', hairCol: '#1e1a1a', tuft: true, lanyard: true },
  gabKid: { kid: true, skin: '#e2a878', body: '#f6f6f0', bottom: '#2f4f8a', collar: 'round', hair: 'short', hairCol: '#1e1a1a', tuft: true },
  gabTeen: { skin: '#d99a6c', body: '#f6f6f0', bottom: '#2c2c36', collar: 'round', hair: 'short', hairCol: '#1e1a1a', tuft: true },
  lolaP: { skin: '#c98a5c', body: '#7b3a5a', bottom: '#7b3a5a', pattern: 'floral', collar: 'round', hair: 'perm', hairCol: '#d8d3cb', glasses: '#9a7b3c', lashes: true },
  lolaPMid: { skin: '#c98a5c', body: '#c0605a', bottom: '#c0605a', pattern: 'floral', collar: 'round', hair: 'bun', hairCol: '#a8a29a', glasses: '#9a7b3c', lashes: true },
  lolaPSick: { skin: '#c98a5c', body: '#a8c8e0', bottom: '#a8c8e0', collar: 'v', hair: 'perm', hairCol: '#d8d3cb', lashes: true },
  benT: { skin: '#b97a4a', body: '#2b2b30', bottom: '#2b2b30', collar: 'round', hair: 'short', hairCol: '#5a5550', mustache: true, stubble: true },
  lornaT: { skin: '#e2a878', body: '#2b2b30', bottom: '#2b2b30', pattern: 'lace', collar: 'round', hair: 'bob', hairCol: '#3a2a20', lashes: true, earrings: true },
  rosa: { skin: '#d99a6c', body: '#2b2b30', bottom: '#2b2b30', collar: 'round', hair: 'pony', hairCol: '#2a1e1a', lashes: true, earrings: true },
  rosaYoung: { skin: '#e2a878', body: '#e8a0b0', bottom: '#3d4250', collar: 'round', hair: 'pony', hairCol: '#1e1a1a', lashes: true },
  rosaDubai: { skin: '#d99a6c', body: '#7d8aa0', bottom: '#7d8aa0', collar: 'round', hair: 'bun', hairCol: '#2a1e1a', lashes: true, apron: true },
  migsS: { skin: '#d99a6c', body: '#7d9a6a', bottom: '#3d4250', pattern: 'knit', collar: 'round', hair: 'short', hairCol: '#1e1a1a', tuft: true },
  migsSWork: { skin: '#d99a6c', body: '#dfe8f3', inner: '#dfe8f3', bottom: '#2c2c36', collar: 'v', hair: 'short', hairCol: '#1e1a1a', tuft: true, lanyard: true },
  migsSHome: { skin: '#d99a6c', body: '#f3f1ea', bottom: '#5a6b8c', pattern: 'rib', collar: 'round', hair: 'short', hairCol: '#1e1a1a', tuft: true },
  jao: { skin: '#c98a5c', body: '#3f5f8a', inner: '#f2ead8', bottom: '#2c2c36', collar: 'blazer', hair: 'curly', hairCol: '#2a1e1a', stubble: true },
  papaJao: { skin: '#c98a5c', body: '#c9a77a', bottom: '#4f6276', collar: 'v', hair: 'curly', hairCol: '#2a1e1a', mustache: true },
  mamaM: { skin: '#d6956a', body: '#e07a5f', bottom: '#e07a5f', pattern: 'floral', collar: 'round', hair: 'bun', hairCol: '#5a4a40', lashes: true, earrings: true },
  bossM2: { skin: '#e2a878', body: '#2b2f3a', inner: '#f3f1ea', bottom: '#2b2f3a', collar: 'blazer', hair: 'short', hairCol: '#4a4440', glasses: '#2b2b2b' },
  // --- Kaibigan ---
  andreiK: { skin: '#e0a676', kid: true, body: '#f2c94c', pattern: 'stripes', hair: 'short', hairCol: '#1e1a1a', tuft: true },
  andrei: { skin: '#d9a070', body: '#5a6070', bottom: '#2c2c36', collar: 'round', hair: 'short', hairCol: '#1e1a1a', tuft: true, stubble: true },
  andreiJ: { skin: '#d9a070', body: '#8a5a32', bottom: '#2c2c36', collar: 'v', hair: 'short', hairCol: '#1e1a1a', tuft: true, stubble: true },
  andreiB: { skin: '#d9a070', body: '#f3ecd6', bottom: '#2c2c36', collar: 'v', hair: 'short', hairCol: '#1e1a1a', tuft: true, stubble: true },
  lolo: { skin: '#c98a5a', body: '#8a5a32', bottom: '#5a5a62', pattern: 'knit', collar: 'v', hair: 'short', hairCol: '#e8e4dc', mustache: true, glasses: '#555' },
  loloShirt: { skin: '#c98a5a', body: '#e9e2cc', bottom: '#5a5a62', pattern: 'rib', collar: 'round', hair: 'short', hairCol: '#e8e4dc', mustache: true, glasses: '#555' },
  loloMid: { skin: '#c98a5a', body: '#8a5a32', bottom: '#5a5a62', pattern: 'knit', collar: 'v', hair: 'short', hairCol: '#a8a29a', mustache: true, glasses: '#555' },
  loloY: { skin: '#c98a5a', body: '#f3ecd6', bottom: '#3a3a44', pattern: 'barong', collar: 'v', hair: 'short', hairCol: '#1e1a1a' },
  lolaY: { skin: '#e7aa80', body: '#e8c0d0', bottom: '#e8c0d0', pattern: 'lace', collar: 'round', hair: 'bun', hairCol: '#2a1e1a', lashes: true, veil: true },
  doktor: { skin: '#e0a676', body: '#fbfbf7', bottom: '#4a5a6a', collar: 'v', hair: 'short', hairCol: '#5a5550', glasses: '#444' },
  pinsan: { skin: '#e0a676', kid: true, body: '#7fb8d8', pattern: 'stripes', hair: 'short', hairCol: '#1e1a1a', tuft: true },
  paoloK: { skin: '#e0a676', kid: true, body: '#7fb8d8', pattern: 'stripes', hair: 'short', hairCol: '#1e1a1a', tuft: true },
  paoloT: { skin: '#d9a070', body: '#3a3f55', bottom: '#2f4a6b', collar: 'round', hair: 'spiky', hairCol: '#1e1a1a' },
  paoloC: { skin: '#d9a070', body: '#e9e4d6', bottom: '#2f4a6b', collar: 'v', hair: 'short', hairCol: '#1e1a1a' },
  paoloToga: { skin: '#d9a070', body: '#1e2a5a', bottom: '#1e2a5a', collar: 'v', hair: 'short', hairCol: '#1e1a1a' },
  paoloE: { skin: '#d9a070', body: '#4a7fb5', bottom: '#2c2c36', collar: 'v', hair: 'short', hairCol: '#1e1a1a', stubble: true },
  paoloG: { skin: '#d9a070', body: '#f3ecd6', bottom: '#2c2c36', pattern: 'barong', collar: 'v', hair: 'short', hairCol: '#1e1a1a' },
  ramon: { skin: '#b97a4a', body: '#f3f1ea', bottom: '#4f6276', pattern: 'rib', sando: true, hair: 'driverCap', hairCol: '#1e1a1a', mustache: true, mole: true, towel: '#e9d38a' },
  ramonPolo: { skin: '#b97a4a', body: '#c9b48a', bottom: '#4f6276', collar: 'v', hair: 'short', hairCol: '#3a3430', mustache: true, mole: true },
  ramonOld: { skin: '#b97a4a', body: '#d8823c', bottom: '#4f6276', collar: 'round', hair: 'driverCap', hairCol: '#bdb8b0', mustache: true, mole: true, towel: '#f2f2ee' },
  ramonBarong: { skin: '#b97a4a', body: '#f4efe0', bottom: '#2c2c36', pattern: 'barong', collar: 'v', hair: 'short', hairCol: '#bdb8b0', mustache: true, mole: true },
  mamaP: { skin: '#dc9b6c', body: '#e8a0b8', bottom: '#e8a0b8', pattern: 'floral', collar: 'round', hair: 'bun', hairCol: '#2a1e1a', lashes: true },
  mamaPOld: { skin: '#dc9b6c', body: '#9fb8d8', bottom: '#9fb8d8', pattern: 'floral', collar: 'round', hair: 'bun', hairCol: '#a8a29a', lashes: true, earrings: true },
  mamaPFormal: { skin: '#dc9b6c', body: '#e8c0d0', bottom: '#e8c0d0', pattern: 'lace', collar: 'round', hair: 'bun', hairCol: '#a8a29a', lashes: true, earrings: true },
  mamaPWed: { skin: '#dc9b6c', body: '#fbfbf7', bottom: '#fbfbf7', pattern: 'lace', collar: 'round', hair: 'bun', hairCol: '#2a1e1a', lashes: true, earrings: true },
  ramonWed: { skin: '#b97a4a', body: '#f4efe0', bottom: '#2c2c36', pattern: 'barong', collar: 'v', hair: 'short', hairCol: '#1e1a1a', mustache: true, mole: true },
  bea: { skin: '#e7aa80', body: '#e86a8a', bottom: '#3d4250', collar: 'round', hair: 'long', hairCol: '#2a1e1a', lashes: true },
  beaGown: { skin: '#e7aa80', body: '#fbfbf7', bottom: '#fbfbf7', pattern: 'lace', collar: 'round', hair: 'long', hairCol: '#2a1e1a', lashes: true, clip: '#ffffff' },
  tatayReal: { skin: '#c98a5a', body: '#3a3a44', bottom: '#2a2a30', collar: 'round', hair: 'short', hairCol: '#1e1a1a' },
  jr: { skin: '#d49a6a', body: '#5a6b7a', bottom: '#2b2f3a', collar: 'round', hair: 'short', hairCol: '#1e1a1a', stubble: true },
  jrWork: { skin: '#d49a6a', body: '#2f6fd6', bottom: '#2b2f3a', collar: 'v', hair: 'short', hairCol: '#1e1a1a', stubble: true },
  jrWed: { skin: '#d49a6a', body: '#f3ecd6', bottom: '#2c2c36', pattern: 'barong', collar: 'v', hair: 'short', hairCol: '#1e1a1a' },
  jrTeen: { skin: '#d49a6a', body: '#c0392b', bottom: '#c0392b', collar: 'v', hair: 'spiky', hairCol: '#1e1a1a' },
  jrKid: { skin: '#e0a676', kid: true, body: '#f2c94c', pattern: 'stripes', hair: 'short', hairCol: '#1e1a1a', tuft: true },
  papaR: { skin: '#c98a5a', body: '#f3f1ea', bottom: '#4f6276', pattern: 'rib', sando: true, hair: 'short', hairCol: '#1e1a1a', mustache: true },
  papaRWork: { skin: '#c98a5a', body: '#e8a33c', bottom: '#4f6276', collar: 'v', hair: 'short', hairCol: '#1e1a1a', mustache: true },
  papaROld: { skin: '#c98a5a', body: '#d8d2c0', bottom: '#5a5a62', collar: 'round', hair: 'short', hairCol: '#dcd8d0', mustache: true, glasses: '#444' },
  mamaR: { skin: '#dc9b6c', body: '#7fc8a8', bottom: '#7fc8a8', pattern: 'floral', collar: 'round', hair: 'bun', hairCol: '#2a1e1a', lashes: true, earrings: true },
  ana: { skin: '#e7aa80', body: '#e86a8a', bottom: '#3d4250', collar: 'round', hair: 'long', hairCol: '#2a1e1a', lashes: true },
  anaGown: { skin: '#e7aa80', body: '#fbfbf7', bottom: '#fbfbf7', pattern: 'lace', collar: 'round', hair: 'long', hairCol: '#2a1e1a', lashes: true, clip: '#ffffff' },
  gab: { skin: '#f0b88c', kid: true, body: '#7fb8d8', pattern: 'stripes', hair: 'short', hairCol: '#1e1a1a', tuft: true },
  rica: { skin: '#e7aa80', body: '#7fb8d8', bottom: '#3d4250', collar: 'round', hair: 'pony', hairCol: '#2a1e1a', lashes: true },
  ricaNurse: { skin: '#e7aa80', body: '#5fb8b0', bottom: '#5fb8b0', collar: 'v', pattern: 'plain', hair: 'bun', hairCol: '#2a1e1a', lashes: true },
  ricaGrad: { skin: '#e7aa80', body: '#fbfbf7', bottom: '#fbfbf7', collar: 'v', hair: 'bun', hairCol: '#2a1e1a', lashes: true, cap: true },
  ricaGown: { skin: '#e7aa80', body: '#fbfbf7', bottom: '#fbfbf7', pattern: 'lace', collar: 'round', hair: 'long', hairCol: '#2a1e1a', lashes: true, clip: '#ffffff' },
  ricaKid: { kid: true, skin: '#f0b88c', body: '#f2c94c', bottom: '#3d6f9e', collar: 'round', hair: 'pony', hairCol: '#2a1e1a', ribbon: true },
  mamaL: { skin: '#dc9b6c', body: '#8e6bbf', bottom: '#8e6bbf', pattern: 'floral', collar: 'round', hair: 'bun', hairCol: '#4a3a30', lashes: true, earrings: true },
  mamaLYoung: { skin: '#e2a070', body: '#e07a8a', bottom: '#e07a8a', pattern: 'gingham', collar: 'round', hair: 'bun', hairCol: '#2a1e1a', lashes: true },
  mamaLFormal: { skin: '#dc9b6c', body: '#d8a0b8', bottom: '#d8a0b8', pattern: 'lace', collar: 'round', hair: 'bun', hairCol: '#4a3a30', lashes: true, earrings: true, lips: true },
  papaL: { skin: '#d0956a', body: '#d8d2c0', bottom: '#5a5a62', collar: 'round', hair: 'short', hairCol: '#9a948a', mustache: true, glasses: '#444' },
  papaLSick: { skin: '#d0956a', body: '#cfe0f0', bottom: '#cfe0f0', pattern: 'stripes', collar: 'v', hair: 'short', hairCol: '#5a544a', mustache: true },
  papaLFormal: { skin: '#d0956a', body: '#f3ecd6', bottom: '#2c2c36', pattern: 'barong', collar: 'v', hair: 'short', hairCol: '#9a948a', mustache: true, glasses: '#444' },
  miguel: { skin: '#d49a6a', body: '#3d6f9e', bottom: '#3d4250', collar: 'v', hair: 'short', hairCol: '#1e1a1a', stubble: true },
  miguelWed: { skin: '#d49a6a', body: '#f3ecd6', bottom: '#2c2c36', pattern: 'barong', collar: 'v', hair: 'short', hairCol: '#1e1a1a', stubble: true },
  kolektor: { skin: '#c48656', body: '#2b2b30', bottom: '#4f5a6a', collar: 'round', hair: 'short', hairCol: '#1e1a1a', mustache: true, stubble: true },
  kolektora: { skin: '#e0a070', body: '#c0392b', bottom: '#c0392b', pattern: 'floral', collar: 'round', hair: 'curly', hairCol: '#3a2418', earrings: true, lips: true },
  benKidI: { kid: true, body: '#f28c28', pattern: 'stripes', hair: 'short', hairCol: '#1e1a1a', tuft: true },
  nicoKid: { kid: true, body: '#2fa38a', collar: 'round', hair: 'kopiah', hairCol: '#1e1a1a', capCol: '#1e1a1a' },
  benI: { body: '#4a7fc0', bottom: '#2c2c36', collar: 'v', hair: 'short', hairCol: '#1e1a1a', tuft: true, stubble: true },
  benIWork: { body: '#dfe8f3', inner: '#dfe8f3', bottom: '#2c2c36', collar: 'v', hair: 'short', hairCol: '#1e1a1a', tuft: true, stubble: true, lanyard: true },
  benIBarong: { body: '#f4efe0', bottom: '#2c2c36', pattern: 'barong', collar: 'v', hair: 'short', hairCol: '#1e1a1a', tuft: true },
  benITeen: { body: '#f28c28', bottom: '#3d4250', collar: 'round', hair: 'short', hairCol: '#1e1a1a', tuft: true },
  nico: { body: '#2f6f5a', bottom: '#2c2c36', collar: 'v', hair: 'kopiah', hairCol: '#1e1a1a', capCol: '#1e1a1a', capBand: '#c9a033', stubble: true },
  nicoTeen: { body: '#2fa38a', bottom: '#3d4250', collar: 'round', hair: 'kopiah', hairCol: '#1e1a1a', capCol: '#1e1a1a' },
  nicoFormal: { body: '#1f2a44', inner: '#fbfbf7', bottom: '#1f2a44', collar: 'blazer', hair: 'kopiah', hairCol: '#1e1a1a', capCol: '#1e1a1a', capBand: '#c9a033', stubble: true },
  inay: { body: '#8e3b5e', bottom: '#8e3b5e', pattern: 'floral', hair: 'hijab', hijabCol: '#5b3a7a', glasses: '#9a7b3c' },
  inayYoung: { body: '#c0392b', bottom: '#c0392b', pattern: 'floral', hair: 'hijab', hijabCol: '#2f6f5a' },
  nanayB: { body: '#e8a0b8', bottom: '#e8a0b8', pattern: 'floral', hair: 'perm', hairCol: '#1e1a1a' },
  tatayB: { body: '#f3f1ea', bottom: '#4f6276', pattern: 'rib', sando: true, hair: 'short', hairCol: '#2a2626', mustache: true },
  benIBlack: { body: '#2b2b30', bottom: '#2b2b30', collar: 'round', hair: 'short', hairCol: '#1e1a1a', tuft: true, ribbon: true },
  nicoBlack: { body: '#2b2b30', bottom: '#2b2b30', collar: 'round', hair: 'kopiah', hairCol: '#1e1a1a', capCol: '#1e1a1a' },
  ana: { body: '#f2c2b0', bottom: '#f2c2b0', pattern: 'knit', collar: 'round', hair: 'long', hairCol: '#2a1c14', lashes: true },
  anaGown: { body: '#fbfbf7', bottom: '#fbfbf7', pattern: 'lace', collar: 'round', hair: 'bun', hairCol: '#2a1c14', lashes: true },
  carloW: { body: '#3d6fa8', bottom: '#2c2c36', collar: 'v', hair: 'short', hairCol: '#1e1a1a', glasses: '#2b2b2b', lanyard: true },
  carloHome: { body: '#8f939c', bottom: '#3d4250', pattern: 'knit', collar: 'round', hair: 'short', hairCol: '#1e1a1a', glasses: '#2b2b2b' },
  paoloW: { body: '#5fae6e', bottom: '#2c2c36', collar: 'v', hair: 'short', hairCol: '#1e1a1a', tuft: true, lanyard: true },
  paoloHome: { body: '#e8742c', bottom: '#3d4250', collar: 'round', hair: 'short', hairCol: '#1e1a1a', tuft: true },
  bossM: { body: '#2c2c36', inner: '#f4f4f0', bottom: '#2c2c36', collar: 'blazer', hair: 'short', hairCol: '#8a8580', glasses: '#333', mustache: true },
  tatayR: { body: '#3d6fa8', bottom: '#4a4a52', pattern: 'stripes', collar: 'v', hair: 'short', hairCol: '#1e1a1a', mustache: true },
  tatayR2: { body: '#3d6fa8', bottom: '#4a4a52', pattern: 'stripes', collar: 'v', hair: 'short', hairCol: '#5a5550', mustache: true, glasses: '#555' },
  tatayR3: { body: '#c8b89a', bottom: '#4a4a52', pattern: 'knit', collar: 'v', hair: 'short', hairCol: '#b8b3ab', mustache: true, glasses: '#555' },
  tatayRSick: { body: '#cfe0f0', bottom: '#cfe0f0', pattern: 'stripes', collar: 'v', hair: 'short', hairCol: '#c8c3bb', mustache: true, glasses: '#555' },
  nanayL: { body: '#e05a7a', bottom: '#e05a7a', pattern: 'floral', collar: 'round', hair: 'perm', hairCol: '#1e1a1a', lashes: true, earrings: true },
  nanayL2: { body: '#c04a6a', bottom: '#c04a6a', pattern: 'floral', collar: 'round', hair: 'perm', hairCol: '#7a756e', lashes: true, earrings: true, glasses: '#9a7b3c' },
  lolaI: { body: '#7b1e3a', bottom: '#7b1e3a', pattern: 'floral', hair: 'perm', hairCol: '#c8c3bb', glasses: '#9a7b3c' },
  joyKid: { kid: true, body: '#f2c94c', pattern: 'gingham', hair: 'pony', hairCol: '#1e1a1a', tie: '#e05a7a', collar: 'round' },
  joy: { body: '#2f8f7f', bottom: '#2c2c36', collar: 'round', hair: 'bob', hairCol: '#1e1a1a', lashes: true, earrings: true },
  benKid: { kid: true, body: '#e8574a', pattern: 'stripes', hair: 'short', hairCol: '#1e1a1a' },
  ben: { body: '#4a6fa5', bottom: '#3d4250', collar: 'v', hair: 'short', hairCol: '#1e1a1a', stubble: true },
  piaKid: { kid: true, body: '#b39ddb', pattern: 'eyelet', hair: 'pony', hairCol: '#1e1a1a', tie: '#f2c94c', collar: 'round' },
  pia: { body: '#f6a8b8', bottom: '#3d4250', pattern: 'knit', collar: 'round', hair: 'long', hairCol: '#1e1a1a', lashes: true, clip: '#f2c94c' },
  mika: { body: '#9a8fd0', bottom: '#3d4250', pattern: 'knit', collar: 'round', hair: 'bob', hairCol: '#1e1a1a', lashes: true, clip: '#f2c94c' },
  mikaHome: { body: '#c8d8f0', bottom: '#c8d8f0', pattern: 'knit', collar: 'round', hair: 'bob', hairCol: '#1e1a1a', lashes: true },
  mikaSchool: { body: '#fbfbf7', bottom: '#2c3a5a', collar: 'round', hair: 'bob', hairCol: '#1e1a1a', lashes: true, clip: '#f2c94c', tieBow: '#2c3a5a' },
  lexa: { body: '#f2a03c', bottom: '#3d5a80', pattern: 'knit', collar: 'round', hair: 'pony', hairCol: '#3a241a', lashes: true, tie: '#e05a7a' },
  lexaSchool: { body: '#fbfbf7', bottom: '#2c3a5a', collar: 'round', hair: 'pony', hairCol: '#3a241a', lashes: true, tie: '#e05a7a', tieBow: '#2c3a5a' },
  titaL: { body: '#5a8a8a', bottom: '#5a8a8a', pattern: 'floral', collar: 'round', hair: 'bun', hairCol: '#4a3a30', lashes: true },
  jo: { body: '#5fae6e', bottom: '#3d4250', collar: 'v', hair: 'short', hairCol: '#1e1a1a', tuft: true },
  // --- Ang Ex na Ikakasal ---
  jm: { body: '#2f5d8a', bottom: '#3d4250', collar: 'v', hair: 'short', hairCol: '#1e1a1a' },
  jmHome: { body: '#8f939c', bottom: '#3d4250', pattern: 'knit', collar: 'round', hair: 'short', hairCol: '#1e1a1a', stubble: true },
  jmWork: { body: '#f4f4f0', bottom: '#2c2c36', collar: 'v', hair: 'short', hairCol: '#1e1a1a', lanyard: true },
  jmSad: { body: '#2f5d8a', bottom: '#3d4250', collar: 'v', hair: 'short', hairCol: '#1e1a1a', stubble: true },
  jmBarong: { body: '#f3ecd6', bottom: '#2c2c36', pattern: 'barong', collar: 'v', hair: 'short', hairCol: '#1e1a1a' },
  trish: { body: '#7fc8a8', bottom: '#f4f1ea', collar: 'round', hair: 'curly', hairCol: '#3a241a', lashes: true, clip: '#f2c94c' },
  trishHome: { body: '#f2c2b0', bottom: '#f2c2b0', pattern: 'knit', collar: 'round', hair: 'curly', hairCol: '#3a241a', lashes: true },
  trishWork: { body: '#e8806a', inner: '#f6f3ec', bottom: '#2c2c36', collar: 'blazer', hair: 'curly', hairCol: '#3a241a', lashes: true, lanyard: true },
  trishGown: { body: '#fbfbf7', bottom: '#fbfbf7', pattern: 'lace', collar: 'round', hair: 'bun', hairCol: '#3a241a', lashes: true },
  jmToga: { body: '#1e2a5a', bottom: '#1e2a5a', collar: 'v', hair: 'short', hairCol: '#1e1a1a' },
  trishToga: { body: '#1e2a5a', bottom: '#1e2a5a', collar: 'v', hair: 'curly', hairCol: '#3a241a', lashes: true },
  jmWorkSad: { body: '#f4f4f0', bottom: '#2c2c36', collar: 'v', hair: 'short', hairCol: '#1e1a1a', lanyard: true, stubble: true },
  carlo: { body: '#f3ecd6', bottom: '#2c2c36', pattern: 'barong', collar: 'v', hair: 'short', hairCol: '#1e1a1a', tuft: true, glasses: '#2b2b2b' },
  // --- Seen Zone ---
  migs: { body: '#4a6fa5', inner: '#f4f4f0', bottom: '#2c2c36', collar: 'blazer', hair: 'short', hairCol: '#1e1a1a', glasses: '#2b2b2b' },
  migsHome: { body: '#8f939c', bottom: '#3d4250', pattern: 'knit', collar: 'round', hair: 'short', hairCol: '#1e1a1a', glasses: '#2b2b2b' },
  jana: { body: '#f2c94c', bottom: '#3d5a80', pattern: 'knit', collar: 'round', hair: 'pony', hairCol: '#2a1e1a', tie: '#e05a7a', lashes: true },
  janaParty: { body: '#e86a8a', bottom: '#e86a8a', pattern: 'floral', collar: 'round', hair: 'pony', hairCol: '#2a1e1a', tie: '#f2c94c', lashes: true },
  pauloJ: { body: '#8a2b3a', bottom: '#2c2c36', collar: 'v', hair: 'short', hairCol: '#1e1a1a', tuft: true },
  pao: { body: '#3f7f6a', bottom: '#3d4250', pattern: 'plaid', collar: 'round', hair: 'short', hairCol: '#1e1a1a', stubble: true },
  paoHome: { body: '#f4f4f0', bottom: '#5a6b8c', collar: 'round', hair: 'short', hairCol: '#1e1a1a', stubble: true },
  paoWed: { body: '#f3ecd6', bottom: '#2c2c36', pattern: 'barong', collar: 'v', hair: 'short', hairCol: '#1e1a1a', stubble: true },
  carla: { body: '#e8806a', bottom: '#f4f1ea', pattern: 'eyelet', collar: 'round', hair: 'long', hairCol: '#3a241a', lashes: true, clip: '#f7d26a' },
  carlaHome: { body: '#f2c2b0', bottom: '#f2c2b0', pattern: 'knit', collar: 'round', hair: 'long', hairCol: '#3a241a', lashes: true },
  carlaWed: { body: '#fbfbf7', bottom: '#fbfbf7', pattern: 'lace', collar: 'round', hair: 'long', hairCol: '#3a241a', lashes: true, clip: '#ffffff' },
  carlaSick: { body: '#f2c2b0', bottom: '#f2c2b0', pattern: 'knit', collar: 'round', hair: 'beanie', capCol: '#f2c94c', capBand: '#e0b23a', pom: '#fbfbf7', lashes: true },
  doktor: { body: '#f6f6f2', inner: '#7fa8c8', bottom: '#3d4250', collar: 'blazer', hair: 'short', hairCol: '#8a8580', glasses: '#333' },
  mark: { body: '#c0392b', bottom: '#3d5a80', pattern: 'knit', collar: 'round', hair: 'short', hairCol: '#1e1a1a' , tuft: true },
  markWork: { body: '#f4f4f0', bottom: '#2c2c36', collar: 'v', hair: 'short', hairCol: '#1e1a1a', lanyard: true , tuft: true },
  markCollege: { body: '#fbfbf7', bottom: '#3d4250', collar: 'v', hair: 'short', hairCol: '#1e1a1a' , tuft: true },
  ellaG: { body: '#b39ddb', bottom: '#f4f1ea', pattern: 'knit', collar: 'round', hair: 'long', hairCol: '#2a1e1a', clip: '#f2c94c' , lashes: true, bangs: true },
  ellaCollege: { body: '#fbfbf7', bottom: '#3d4250', collar: 'round', hair: 'long', hairCol: '#2a1e1a', clip: '#f2c94c', tieBow: '#c0392b' , lashes: true, bangs: true },
  ellaSick: { body: '#cfe3ee', bottom: '#cfe3ee', pattern: 'eyelet', collar: 'round', hair: 'beanie', capCol: '#e8a0b8', capBand: '#d98aa6', pom: '#fbfbf7' , lashes: true },
  bea: { body: '#5fae6e', bottom: '#3d4250', collar: 'round', hair: 'bob', hairCol: '#1e1a1a', clip: '#f2c94c' , lashes: true },
  jun: { body: '#e8742c', bottom: '#3d4250', collar: 'v', hair: 'short', hairCol: '#1e1a1a', glasses: '#333', stubble: true },
  // --- Ang Huling Voice Message ---
  jasmine: { body: '#f29bb5', bottom: '#3d4250', collar: 'round', hair: 'long', hairCol: '#2a1e1a', clip: '#ffffff', lashes: true, bangs: true },
  jasmineHome: { body: '#c9b8e8', bottom: '#c9b8e8', pattern: 'stripes', collar: 'round', hair: 'long', hairCol: '#2a1e1a', clip: '#ffffff', lashes: true, bangs: true },
  jasmineKid: { kid: true, body: '#ffd54a', pattern: 'eyelet', hair: 'pony', hairCol: '#2a1e1a', tie: '#e86a8a', collar: 'round' },
  mamaJ: { skin: '#e9a877', body: '#ff8a3d', bottom: '#ff8a3d', pattern: 'floral', collar: 'round', hair: 'perm', hairCol: '#3a2418', lashes: true, earrings: true },
  mamaJApron: { skin: '#e9a877', body: '#ff8a3d', bottom: '#ff8a3d', pattern: 'floral', collar: 'round', hair: 'perm', hairCol: '#3a2418', lashes: true, earrings: true, apron: true },
  mamaJYoung: { skin: '#eeb084', body: '#f6c945', bottom: '#f6c945', pattern: 'floral', collar: 'round', hair: 'perm', hairCol: '#1e1a1a', lashes: true, earrings: true },
  mamaJSaudi: { skin: '#e2a070', body: '#7d8aa0', bottom: '#7d8aa0', collar: 'round', hair: 'bun', hairCol: '#3a2418', lashes: true, apron: true },
  papaJ: { skin: '#d99a6a', body: '#f3f1ea', bottom: '#4f6276', pattern: 'rib', sando: true, hair: 'short', hairCol: '#2a2626', mustache: true },
  kiko: { skin: '#f0b88c', kid: true, body: '#4aa3df', pattern: 'stripes', hair: 'short', hairCol: '#1e1a1a', tuft: true },
  jessa: { body: '#e9a23b', bottom: '#e9a23b', pattern: 'floral', hair: 'clip', hairCol: '#2a1e1a', earrings: false },
  jessaWork: { body: '#e9a23b', bottom: '#3d4250', pattern: 'floral', hair: 'clip', hairCol: '#2a1e1a', apron: true },
  jessaBlack: { body: '#26252c', bottom: '#26252c', hair: 'clip', hairCol: '#2a1e1a', ribbon: true },
  paoloSea: { body: '#24436e', bottom: '#24436e', pattern: 'coverall', hair: 'beanie', hairCol: '#1e1a1a', stubble: true },
  paoloHome: { body: '#f4f4f0', bottom: '#3d5a80', collar: 'round', hair: 'short', hairCol: '#1e1a1a', stubble: true },
  migo: { kid: true, body: '#4a90d9', pattern: 'stripes', hair: 'short', hairCol: '#1e1a1a' },
  migoBlack: { kid: true, body: '#2b2b30', hair: 'short', hairCol: '#1e1a1a', ribbon: true },
  rodel: { body: '#5f8f5a', bottom: '#3d4250', collar: 'v', hair: 'short', hairCol: '#1e1a1a', mustache: true },
  rodelSea: { body: '#e8742c', bottom: '#e8742c', pattern: 'coverall', hair: 'short', hairCol: '#1e1a1a', mustache: true },
  lola: { body: '#7b1e3a', bottom: '#7b1e3a', pattern: 'floral', hair: 'perm', hairCol: '#9b968f', glasses: '#9a7b3c' },

  mara: { body: '#f6f3ec', bottom: '#2c2c36', collar: 'round', hair: 'pony', hairCol: '#1e1a1a', tie: '#e8b13c', mole: true, ribbon: true },
  maraOffice: { body: '#2a8c8c', inner: '#f6f3ec', bottom: '#2c2c36', collar: 'blazer', hair: 'pony', hairCol: '#1e1a1a', tie: '#e8b13c', mole: true, lanyard: true },
  maraHome: { body: '#8f939c', bottom: '#3d4250', pattern: 'knit', hair: 'pony', hairCol: '#1e1a1a', tie: '#e8b13c', mole: true },
  maraKid: { kid: true, body: '#e9b949', pattern: 'gingham', hair: 'pony', hairCol: '#1e1a1a', tie: '#e05a7a', mole: true, collar: 'round' },
  ella: { kid: true, body: '#fbfaf5', pattern: 'eyelet', hair: 'pony', hairCol: '#1e1a1a', tie: '#f2c94c', mole: true, collar: 'round' },
  nanay: { body: '#26252c', bottom: '#26252c', pattern: 'lace', hair: 'perm', hairCol: '#9b968f', glasses: '#9a7b3c', ribbon: true },
  nanayHome: { body: '#7b1e3a', bottom: '#7b1e3a', pattern: 'floral', hair: 'perm', hairCol: '#9b968f', glasses: '#9a7b3c' },
  tatay: { body: '#f3f1ea', bottom: '#4f6276', pattern: 'rib', sando: true, hair: 'driverCap', hairCol: '#2a2626', mustache: true, mole: true, towel: '#e9d38a' },
  tatayYoung: { body: '#f3f1ea', bottom: '#4f6276', pattern: 'rib', sando: true, hair: 'driverCap', hairCol: '#1e1a1a', mustache: true, mole: true, towel: '#e9d38a' },
  paolo: { body: '#2b2b30', bottom: '#3d4250', hair: 'spiky', hairCol: '#1e1a1a', ribbon: true },
  kim: { skin: '#f3c4a0', body: '#f6f3ec', bottom: '#5a6b8c', hair: 'bob', hairCol: '#1e1a1a', ribbon: true, clip: '#7ec8f0' },
  lorna: { body: '#3b3a44', bottom: '#2c2b33', hair: 'long', hairCol: '#2a2020', bags: true },
  tita: { body: '#d0428a', bottom: '#d0428a', pattern: 'floral', hair: 'curly', hairCol: '#4a2c1c', earrings: true, lips: true },
  nurse: { body: '#7fc8c0', bottom: '#7fc8c0', pattern: 'plain', collar: 'v', hair: 'bun', hairCol: '#1e1a1a', cap: true },
  cowork: { body: '#5a7bd0', bottom: '#2c2c36', collar: 'v', hair: 'short', hairCol: '#1e1a1a', glasses: '#333' },
  neighbor1: { body: '#e07a3c', bottom: '#4f6276', hair: 'short', hairCol: '#1e1a1a', mustache: true },
  neighbor2: { body: '#5fae6e', bottom: '#5fae6e', pattern: 'floral', hair: 'bun', hairCol: '#5a5550' },
  neighbor3: { body: '#c9c3e6', bottom: '#3d4250', hair: 'bob', hairCol: '#1e1a1a' },
  kidBoy: { kid: true, body: '#e8574a', hair: 'short', hairCol: '#1e1a1a' },
  mourner1: { body: '#f6f3ec', bottom: '#2c2c36', hair: 'short', hairCol: '#1e1a1a' },
  mourner2: { body: '#2b2b30', bottom: '#2b2b30', hair: 'bun', hairCol: '#4a4540' },
  mourner3: { body: '#f6f3ec', bottom: '#6a6a72', hair: 'spiky', hairCol: '#1e1a1a', glasses: '#333' },
  driver2: { body: '#e0b04a', bottom: '#4f6276', hair: 'short', hairCol: '#1e1a1a', towel: '#f2f2ee' },
};

// arm poses: [elbow?, hand] as offsets from the shoulder (adult units; head radius = 100)
export const POSES = {
  down: { l: [[-20, 70], [-30, 135]], r: [[20, 70], [30, 135]] },
  relaxed: { l: [[-28, 70], [-22, 132]], r: [[28, 70], [22, 132]] },
  hold: { l: [[-10, 75], [40, 80]], r: [[10, 75], [-40, 80]] },
  holdHigh: { l: [[-5, 60], [45, 25]], r: [[5, 60], [-45, 25]] },
  cupR: { l: [[-20, 70], [-30, 135]], r: [[30, 70], [5, 50]] },
  dropCup: { l: [[-60, 10], [-95, -40]], r: [[60, 10], [95, -40]] },
  phoneEar: { l: [[-20, 70], [-30, 135]], r: [[50, 40], [-5, -90]] },
  phoneFace: { l: [[-10, 70], [40, 40]], r: [[10, 70], [-40, 40]] },
  wave: { l: [[-20, 70], [-30, 135]], r: [[55, -20], [70, -110]] },
  waveBoth: { l: [[-55, -20], [-70, -110]], r: [[55, -20], [70, -110]] },
  point: { l: [[-20, 70], [-30, 135]], r: [[80, -10], [165, -40]] },
  pointAngry: { l: [[-45, 50], [-20, 95]], r: [[90, -25], [180, -60]] },
  fists: { l: [[-55, 40], [-45, -20]], r: [[55, 40], [45, -20]] },
  handMouth: { l: [[-20, 70], [-30, 135]], r: [[30, 40], [-40, -40]] },
  handsMouth: { l: [[-30, 40], [35, -40]], r: [[30, 40], [-35, -40]] },
  handChest: { l: [[-20, 70], [-30, 135]], r: [[20, 60], [-50, 40]] },
  reach: { l: [[-20, 70], [-30, 135]], r: [[80, 10], [160, 0]] },
  reachUp: { l: [[-20, 70], [-30, 135]], r: [[70, -20], [130, -90]] },
  touchUp: { l: [[-45, 10], [-30, -60]], r: [[45, 10], [30, -60]] },
  pull: { l: [[-20, 70], [-30, 135]], r: [[85, 30], [175, 50]] },
  pat: { l: [[-20, 70], [-30, 135]], r: [[70, -5], [150, 20]] },
  hug: { l: [[-30, 60], [40, 70]], r: [[30, 60], [-40, 70]] },
  shrug: { l: [[-60, 30], [-80, -15]], r: [[60, 30], [80, -15]] },
  fan: { l: [[-20, 70], [-30, 135]], r: [[50, 40], [40, -30]] },
  holdUmb: { l: [[-20, 70], [-30, 135]], r: [[40, 40], [10, -10]] },
  give: { l: [[-20, 70], [-30, 135]], r: [[70, 60], [150, 60]] },
  pray: { l: [[-20, 60], [5, 10]], r: [[20, 60], [-5, 10]] },
  carve: { l: [[-10, 75], [45, 95]], r: [[25, 70], [-20, 80]] },
  wheel: { l: [[-30, 60], [10, 80]], r: [[30, 60], [-10, 80]] },
  none: { l: null, r: null },
};

function hairBack(g, sp, R) {
  const c = sp.hairCol;
  switch (sp.hair) {
    case 'pony': circ(g, R * .86, -R * .42, R * .44, c, INK, R * .085); break;
    case 'bob': rect(g, -R * 1.08, -R * .7, R * 2.16, R * 1.32, c, INK, R * .085, R * .3); break;
    case 'long': g.beginPath(); g.moveTo(-R * 1.0, -R * .3); g.quadraticCurveTo(-R * 1.25, R * .9, -R * .95, R * 1.65); g.lineTo(R * .95, R * 1.65); g.quadraticCurveTo(R * 1.25, R * .9, R * 1.0, -R * .3); g.closePath(); fillStroke(g, c, INK, R * .085); break;
    case 'curly': for (let i = 0; i < 11; i++) { const a = Math.PI * (.95 + i / 10 * 1.1); circ(g, Math.cos(a) * R * 1.02, Math.sin(a) * R * .98 + R * .05, R * .34, c, INK, R * .07); } break;
    case 'bun': circ(g, 0, -R * 1.02, R * .32, c, INK, R * .085); break;
    case 'clip': ell(g, R * .78, -R * .5, R * .36, R * .42, c, INK, R * .085); break;
    case 'hijab': { g.beginPath(); g.moveTo(-R * 1.12, -R * .1); g.arc(0, -R * .1, R * 1.12, Math.PI, 0); g.lineTo(R * 1.35, R * 1.55); g.lineTo(-R * 1.35, R * 1.55); g.closePath(); fillStroke(g, sp.hijabCol || '#5b3a7a', INK, R * .085); break; }
  }
}
function capShape(g, R, col) {
  g.beginPath(); g.moveTo(-R * .995, R * .08); g.arc(0, 0, R, Math.PI * 1.03, Math.PI * 1.97); g.lineTo(R * .93, -R * .12);
  g.quadraticCurveTo(R * .35, -R * .6, -R * .22, -R * .38); g.quadraticCurveTo(-R * .7, -R * .22, -R * .995, R * .08); g.closePath();
  fillStroke(g, col, INK, R * .085);
}
function strands(g, R, col = 'rgba(255,255,255,.55)') { // storybook hair: darker strand lines + a soft sheen band
  g.save(); g.globalAlpha = .55; for (const [a, b, c2] of [[[-R * .75, -R * .2], [-R * .55, -R * .75], [-R * .05, -R * .95]], [[-R * .2, -R * .45], [R * .1, -R * .9], [R * .55, -R * .78]], [[R * .35, -R * .35], [R * .65, -R * .6], [R * .8, -R * .35]]]) curve(g, [a, b, c2], 'rgba(0,0,0,.6)', R * .03); g.restore();
  strandsOld(g, R, col); }
function strandsOld(g, R, col) { curve(g, [[-R * .6, -R * .48], [-R * .25, -R * .86], [R * .3, -R * .84]], col, R * .035); curve(g, [[-R * .3, -R * .58], [R * .05, -R * .82], [R * .55, -R * .64]], col, R * .035); }
function hairFront(g, sp, R) {
  const c = sp.hairCol;
  switch (sp.hair) {
    case 'pony': capShape(g, R, c); strands(g, R); circ(g, R * .6, -R * .7, R * .12, sp.tie || '#e05a7a', INK, R * .04); break;
    case 'bob': capShape(g, R, c); strands(g, R); if (sp.clip) rect(g, R * .35, -R * .72, R * .32, R * .1, sp.clip, INK, R * .03, 3); break;
    case 'short': capShape(g, R, c); strands(g, R); if (sp.tuft) { g.beginPath(); g.moveTo(-R * .12, -R * .96); g.quadraticCurveTo(-R * .02, -R * 1.32, R * .2, -R * 1.22); g.quadraticCurveTo(R * .04, -R * 1.12, R * .1, -R * .97); g.closePath(); fillStroke(g, c, INK, R * .06); } break;
    case 'bun': capShape(g, R, c); strands(g, R); break;
    case 'spiky': { g.beginPath(); g.moveTo(-R, R * .05); for (let i = 0; i <= 8; i++) { const a = Math.PI * (1.03 + i / 8 * .94); const rr = i % 2 ? R * 1.0 : R * 1.2; g.lineTo(Math.cos(a) * rr, Math.sin(a) * rr); } g.lineTo(R * .93, -R * .12); g.quadraticCurveTo(R * .2, -R * .55, -R, R * .05); g.closePath(); fillStroke(g, c, INK, R * .085); strands(g, R); break; }
    case 'long': { capShape(g, R, c); if (sp.bangs) { g.beginPath(); g.moveTo(-R * .95, -R * .05); g.quadraticCurveTo(-R * .55, -R * .45, R * .05, -R * .5); g.quadraticCurveTo(-R * .45, -R * .2, -R * .7, R * .22); g.closePath(); fillStroke(g, c, INK, R * .06); } line(g, R * .1, -R * .98, R * .02, -R * .5, 'rgba(255,255,255,.35)', R * .03); if (sp.clip) rect(g, R * .3, -R * .74, R * .36, R * .12, sp.clip, INK, R * .03, 4); break; }
    case 'perm': { for (let i = 0; i < 9; i++) { const a = Math.PI * (1.02 + i / 8 * .96); circ(g, Math.cos(a) * R * .9, Math.sin(a) * R * .88, R * .27, c, INK, R * .06); } capShape(g, R, c); for (let i = 0; i < 6; i++) { const a = Math.PI * (1.15 + i / 5 * .7); curve(g, [[Math.cos(a) * R * .6, Math.sin(a) * R * .6], [Math.cos(a + .1) * R * .78, Math.sin(a + .1) * R * .8], [Math.cos(a + .2) * R * .62, Math.sin(a + .2) * R * .66]], 'rgba(255,255,255,.5)', R * .03); } break; }
    case 'clip': capShape(g, R, c); strands(g, R); rect(g, R * .52, -R * .78, R * .4, R * .16, '#c0392b', INK, R * .035, R * .05); break;
    case 'beanie': { g.beginPath(); g.moveTo(-R * 1.0, -R * .12); g.arc(0, -R * .12, R * 1.0, Math.PI, 0); g.closePath(); fillStroke(g, sp.capCol || '#2c3e66', INK, R * .085); for (let i = -3; i <= 3; i++) line(g, i * R * .24, -R * .25, i * R * .2, -R * .95, 'rgba(0,0,0,.18)', R * .04); rect(g, -R * 1.03, -R * .32, R * 2.06, R * .3, sp.capBand || '#33497a', INK, R * .07, R * .1); circ(g, 0, -R * 1.18, R * .14, sp.pom || '#e8742c', INK, R * .05); break; }
    case 'kopiah': { capShape(g, R, c); g.beginPath(); g.moveTo(-R * .86, -R * .42); g.lineTo(-R * .78, -R * 1.16); g.quadraticCurveTo(0, -R * 1.26, R * .78, -R * 1.16); g.lineTo(R * .86, -R * .42); g.quadraticCurveTo(0, -R * .56, -R * .86, -R * .42); g.closePath();
      fillStroke(g, sp.capCol || '#1e1a1a', INK, R * .085); if (sp.capBand) curve(g, [[-R * .84, -R * .52], [0, -R * .64], [R * .84, -R * .52]], sp.capBand, R * .07); curve(g, [[-R * .55, -R * .9], [-R * .2, -R * 1.05]], 'rgba(255,255,255,.3)', R * .05); break; }
    case 'hijab': { g.save(); g.beginPath(); g.arc(0, 0, R * 1.08, 0, Math.PI * 2); g.ellipse(0, R * .2, R * .74, R * .78, 0, 0, Math.PI * 2); g.fillStyle = sp.hijabCol || '#5b3a7a'; g.fill('evenodd'); g.restore();
      g.beginPath(); g.ellipse(0, R * .2, R * .74, R * .78, 0, 0, Math.PI * 2); g.strokeStyle = INK; g.lineWidth = R * .06; g.stroke(); g.beginPath(); g.arc(0, 0, R * 1.08, Math.PI * 1.05, Math.PI * 1.95); g.lineWidth = R * .085; g.stroke(); break; }
    case 'curly': { capShape(g, R, c); for (let i = 0; i < 5; i++) circ(g, -R * .6 + i * R * .3, -R * .78 + Math.abs(i - 2) * R * .08, R * .2, c, INK, R * .05); strands(g, R, 'rgba(255,255,255,.3)'); break; }
    case 'driverCap': {
      capShape(g, R, c);
      g.beginPath(); g.moveTo(-R * .98, -R * .18); g.arc(0, -R * .18, R * .98, Math.PI, 0); g.closePath(); fillStroke(g, '#2f5d8a', INK, R * .085);
      ell(g, R * .55, -R * .2, R * .62, R * .13, '#244a70', INK, R * .07);
      circ(g, 0, -R * 1.14, R * .07, '#244a70', INK, R * .04);
      text(g, 'DRIVER', -R * .05, -R * .6, R * .2, '#f2d36b', { w: 900 });
      break;
    }
  }
}

// expression library (style: dot eyes, thick brows, tiny mouth; tears, sweat, shock ticks, anger vein)
function face(g, sp, ex, R, o) {
  const lk = (o.look || 0) * R * .12, e1 = -R * .34 + lk, e2 = R * .34 + lk, ey = R * .1, mx = lk * .8, my = R * .5, lw = R * .075;
  if (o.eyeLog) o.eyeLog.push({ m: g.getTransform(), e1, e2, ey, R });   // silhouettes: remember where the eyes are
  const brow = (a, dy = 0) => { line(g, e1 - R * .17, ey - R * .33 + dy, e1 + R * .15, ey - R * .33 - a + dy, INK, lw * 1.25); line(g, e2 + R * .17, ey - R * .33 + dy, e2 - R * .15, ey - R * .33 - a + dy, INK, lw * 1.25); };
  const wet = ['cry', 'sob', 'sad', 'closedSad'].includes(ex) || (o.fx || []).includes('tear1');
  const lash = (e, side) => { if (!sp.lashes) return; const ox = e + side * R * .1; line(g, ox, ey - R * .06, ox + side * R * .07, ey - R * .11, INK, lw * .55); line(g, ox + side * R * .01, ey - R * .01, ox + side * R * .08, ey - R * .03, INK, lw * .5); };
  const lid = o.lid || 0; const dots = (k = 1) => { if (lid > .82) return arcs(false); [[e1, -1], [e2, 1]].forEach(([e, side]) => { g.save(); g.translate(0, ey + R * .05 * lid); g.scale(1, 1 - lid * .92); g.translate(0, -ey);   // big glossy brown eyes with two catchlights
    ell(g, e, ey, R * .145 * k, R * .17 * k, '#2a1810', INK, lw * .5); ell(g, e, ey + R * .05 * k, R * .1 * k, R * .08 * k, '#5a3422');
    circ(g, e + R * .05 * k, ey - R * .06 * k, R * .06 * k, '#fff'); circ(g, e - R * .05 * k, ey + R * .07 * k, R * .028 * k, 'rgba(255,255,255,.9)');
    curve(g, [[e - R * .16 * k, ey - R * .1 * k], [e, ey - R * .22 * k], [e + R * .16 * k, ey - R * .1 * k]], INK, lw * .7); lash(e, side); g.restore(); }); };
  const arcs = (up = true) => { [[e1, -1], [e2, 1]].forEach(([e, side]) => { curve(g, up ? [[e - R * .15, ey + R * .04], [e, ey - R * .16], [e + R * .15, ey + R * .04]] : [[e - R * .15, ey], [e, ey + R * .1], [e + R * .15, ey]], INK, lw); if (sp.lashes && !up) line(g, e + side * R * .15, ey, e + side * R * .21, ey - R * .04, INK, lw * .55); }); };
  const T = o.talk; const mouthLine = (w = .12) => T == null && line(g, mx - R * w, my, mx + R * w, my, INK, lw);
  const frown = () => T == null && curve(g, [[mx - R * .16, my + R * .07], [mx, my - R * .08], [mx + R * .16, my + R * .07]], INK, lw);
  const smile = (w = .2) => T == null && curve(g, [[mx - R * w, my - R * .05], [mx, my + R * .13], [mx + R * w, my - R * .05]], INK, lw);
  const openMouth = (w = .26, h = .34) => { if (T != null) h *= .5 + .75 * T; g.beginPath(); g.moveTo(mx - R * w, my - R * .06); g.quadraticCurveTo(mx, my + R * h, mx + R * w, my - R * .06); g.closePath(); fillStroke(g, '#c0302e', INK, lw); g.save(); g.clip(); ell(g, mx, my + R * h * .55, R * w * .6, R * .1, '#f07a7a'); g.restore(); };
  // tear: no long stream any more, just a wet lower lid and a small drop under the eye (the falling drops are animated per shot)
  const tear = (x, big = 1) => { const y0 = ey + R * .14, tx = x + R * .01, dy = y0 + R * .12 * big;
    ell(g, x, y0, R * .1 * big, R * .04, '#a8dcf6', INK, lw * .4);
    ell(g, tx, dy, R * .06 * big, R * .072 * big, '#a8dcf6', INK, lw * .45); circ(g, tx - R * .02, dy - R * .02 * big, R * .017, '#fff'); };
  const fx = new Set(o.fx || []);
  if (T != null && ex !== 'shout') { if (T < .08) line(g, mx - R * .12, my, mx + R * .12, my, INK, lw); else ell(g, mx, my + R * .02, R * (.1 + .05 * T), R * (.03 + .14 * T), '#5a1b1b', INK, lw * .8); }   // talking mouth, driven by the recorded voice
  switch (ex) {
    case 'neutral': dots(); brow(0); mouthLine(); break;
    case 'smile': dots(); brow(R * .03); smile(); break;
    case 'soft': dots(); brow(R * .08); smile(.14); break;
    case 'happy': arcs(); brow(R * .05, -R * .04); openMouth(); break;
    case 'laughcry': arcs(); brow(R * .1, -R * .04); openMouth(); tear(e1); tear(e2); break;
    case 'sad': dots(); brow(R * .11); frown(); break;
    case 'cry': dots(); brow(R * .13); frown(); tear(e1); tear(e2); break;
    case 'sob': arcs(false); brow(R * .14); if (T == null) curve(g, [[mx - R * .2, my + R * .05], [mx - R * .1, my - R * .05], [mx, my + R * .05], [mx + R * .1, my - R * .05], [mx + R * .2, my + R * .05]], INK, lw); tear(e1, 1.25); tear(e2, 1.25); break;
    case 'shock': for (const e of [e1, e2]) { circ(g, e, ey, R * .21, '#fff', INK, lw * .8); circ(g, e, ey, R * .06, INK); } ell(g, mx, my + R * .05, R * .1, R * .15, '#5a1b1b', INK, lw * .7); if (!o.noTicks) fx.add('ticks'); break;
    case 'stunned': for (const e of [e1, e2]) { circ(g, e, ey, R * .17, '#fff', INK, lw * .7); circ(g, e, ey, R * .05, INK); } mouthLine(.08); break;
    case 'angry': dots(); brow(-R * .14); rect(g, mx - R * .22, my - R * .08, R * .44, R * .18, '#fff', INK, lw * .8, R * .04); line(g, mx - R * .22, my + R * .01, mx + R * .22, my + R * .01, INK, lw * .5); fx.add('vein'); break;
    case 'shout': dots(.9); brow(-R * .16); g.beginPath(); g.ellipse(mx, my + R * .06, R * .2, R * (T == null ? .17 : .04 + .17 * T), 0, 0, Math.PI * 2); fillStroke(g, '#5a1b1b', INK, lw * .8); if (T == null || T > .55) rect(g, mx - R * .14, my - R * .08, R * .28, R * .06, '#fff'); fx.add('vein'); break;
    case 'firm': dots(); brow(-R * .04); mouthLine(.14); break;
    case 'worried': dots(.85); brow(R * .13); if (T == null) curve(g, [[mx - R * .18, my], [mx - R * .09, my - R * .06], [mx, my], [mx + R * .09, my - R * .06], [mx + R * .18, my]], INK, lw); fx.add('sweat'); break;
    case 'closed': arcs(false); brow(R * .06); mouthLine(.1); break;
    case 'closedSad': arcs(false); brow(R * .13); frown(); break;
    case 'tired': for (const e of [e1, e2]) { g.beginPath(); g.moveTo(e - R * .15, ey); g.arc(e, ey, R * .15, 0, Math.PI); g.closePath(); fillStroke(g, INK); line(g, e - R * .19, ey, e + R * .19, ey, INK, lw); } brow(0); mouthLine(); break;
    case 'gossip': for (const e of [e1, e2]) { g.beginPath(); g.moveTo(e - R * .15, ey); g.arc(e, ey, R * .15, 0, Math.PI); g.closePath(); fillStroke(g, INK); line(g, e - R * .19, ey, e + R * .19, ey, INK, lw); } line(g, e1 - R * .17, ey - R * .3, e1 + R * .15, ey - R * .3, INK, lw * 1.25); line(g, e2 - R * .15, ey - R * .42, e2 + R * .17, ey - R * .48, INK, lw * 1.25); if (T == null) curve(g, [[mx - R * .16, my], [mx + R * .02, my + R * .1], [mx + R * .2, my - R * .08]], INK, lw); break;
    case 'wacky': { // wink + one huge goofy eye, crooked brows, big grin with the tongue out
      line(g, e1 - R * .16, ey - R * .1, e1 + R * .12, ey, INK, lw * 1.1); line(g, e1 - R * .16, ey + R * .1, e1 + R * .12, ey, INK, lw * 1.1);
      circ(g, e2, ey - R * .02, R * .23, '#fff', INK, lw * .8); circ(g, e2 - R * .07, ey + R * .03, R * .085, INK); circ(g, e2 - R * .04, ey, R * .03, '#fff');
      line(g, e1 - R * .18, ey - R * .24, e1 + R * .14, ey - R * .3, INK, lw * 1.25); curve(g, [[e2 - R * .18, ey - R * .4], [e2, ey - R * .52], [e2 + R * .2, ey - R * .42]], INK, lw * 1.25);
      g.beginPath(); g.moveTo(mx - R * .3, my - R * .08); g.quadraticCurveTo(mx, my + R * .42, mx + R * .3, my - R * .08); g.closePath(); fillStroke(g, '#7a1e22', INK, lw);
      g.save(); g.clip(); rect(g, mx - R * .3, my - R * .12, R * .6, R * .1, '#fff'); g.restore();
      g.save(); g.translate(mx + R * .1, my + R * .14); g.rotate(-.25); g.beginPath(); g.moveTo(-R * .11, 0); g.lineTo(-R * .11, R * .16); g.arc(0, R * .16, R * .11, Math.PI, 0, true); g.lineTo(R * .11, 0); fillStroke(g, '#f06a7a', INK, lw * .8); line(g, 0, R * .04, 0, R * .2, 'rgba(120,20,40,.45)', lw * .5); g.restore();
      break; }
    case 'hopeful': dots(1.1); brow(R * .1); smile(.12); break;
  }
  if (sp.lips && !['happy', 'laughcry', 'shock', 'shout'].includes(ex)) ell(g, mx, my + R * .01, R * .09, R * .04, '#c0302e');
  if (sp.sil) return;
  for (const bx of [-R * .6, R * .6]) { g.save(); g.fillStyle = radgrad(g, bx, R * .36, R * .22, [[0, 'rgba(238,110,95,.6)'], [1, 'rgba(238,110,95,0)']]); g.fillRect(bx - R * .24, R * .12, R * .48, R * .48); g.restore(); }
  curve(g, [[mx + R * .03, my - R * .26], [mx - R * .05, my - R * .2], [mx + R * .02, my - R * .14]], 'rgba(90,45,25,.7)', lw * .55);   // little nose
  if (sp.freckles !== false) for (const [fx2, fy2] of [[-.62, .2], [-.5, .26], [-.7, .3], [.58, .22], [.68, .3]]) circ(g, fx2 * R, fy2 * R, R * .018, 'rgba(120,60,30,.35)');
  if (sp.bags || o.bags) for (const e of [e1, e2]) curve(g, [[e - R * .13, ey + R * .2], [e, ey + R * .27], [e + R * .13, ey + R * .2]], '#9b9590', lw * .5);
  if (sp.mole) circ(g, mx + R * .3, my + R * .2, R * .035, '#3a2a26');
  if (sp.glasses) { for (const e of [e1, e2]) circ(g, e, ey, R * .25, null, sp.glasses, lw * .6); curve(g, [[e1 + R * .25, ey], [(e1 + e2) / 2, ey - R * .06], [e2 - R * .25, ey]], sp.glasses, lw * .5); line(g, e2 - R * .06, ey - R * .12, e2 + R * .04, ey - R * .17, 'rgba(255,255,255,.9)', lw * .5); }
  if (sp.mustache) { g.beginPath(); g.moveTo(mx - R * .27, my - R * .1); g.quadraticCurveTo(mx, my - R * .26, mx + R * .27, my - R * .1); g.quadraticCurveTo(mx, my - R * .14, mx - R * .27, my - R * .1); fillStroke(g, sp.hairCol === '#2a2626' ? '#4a4646' : INK); }
  if (sp.stubble) for (let i = 0; i < 14; i++) { const a = Math.PI * (.15 + i / 13 * .7); circ(g, Math.cos(a) * R * .62, R * .32 + Math.sin(a) * R * .36, R * .022, 'rgba(60,50,50,.45)'); }
  if (fx.has('ticks')) for (const [sx, sy] of [[-1, -.62], [-1.05, -.3], [1, -.62], [1.05, -.3]]) line(g, sx * R * 1.15, sy * R, sx * R * 1.42, sy * R - R * .14, INK, lw * .7);
  if (fx.has('sweat')) { g.beginPath(); const x = R * .84, y = -R * .5; g.moveTo(x, y); g.bezierCurveTo(x + R * .14, y + R * .2, x + R * .1, y + R * .34, x, y + R * .34); g.bezierCurveTo(x - R * .1, y + R * .34, x - R * .14, y + R * .2, x, y); fillStroke(g, '#8fd0f0', INK, lw * .45); }
  if (fx.has('vein')) { const vx = R * .5, vy = -R * .56, v = R * .12; g.strokeStyle = '#d62828'; g.lineWidth = lw * .8; for (const [a, b] of [[-1, -1], [1, -1], [-1, 1], [1, 1]]) { g.beginPath(); g.moveTo(vx + a * v, vy + b * v); g.quadraticCurveTo(vx + a * v * .1, vy + b * v * .1, vx + a * v * .1, vy + b * v); g.stroke(); } }
  if (fx.has('tear1')) tear(e2, 1);
}

function bodyPattern(g, sp, x0, y0, w, h) {
  const p = sp.pattern;
  if (p === 'floral') { const r = rng(4); for (let y = y0; y < y0 + h; y += 34) for (let x = x0 + ((y / 34) % 2) * 17; x < x0 + w; x += 34) { for (let i = 0; i < 5; i++) { const a = i * Math.PI * 2 / 5; circ(g, x + Math.cos(a) * 6, y + Math.sin(a) * 6, 5, 'rgba(255,240,245,.85)'); } circ(g, x, y, 4, '#f2c94c'); } }
  if (p === 'rib') for (let x = x0; x < x0 + w; x += 9) line(g, x, y0, x, y0 + h, 'rgba(0,0,0,.07)', 2.5);
  if (p === 'knit') for (let y = y0; y < y0 + h; y += 10) line(g, x0, y, x0 + w, y, 'rgba(0,0,0,.08)', 2.5);
  if (p === 'gingham') { for (let x = x0; x < x0 + w; x += 18) rect(g, x, y0, 9, h, 'rgba(255,255,255,.25)'); for (let y = y0; y < y0 + h; y += 18) rect(g, x0, y, w, 9, 'rgba(255,255,255,.25)'); }
  if (p === 'eyelet') for (let y = y0 + 10; y < y0 + h; y += 26) for (let x = x0 + ((y / 26) % 2) * 13; x < x0 + w; x += 26) ell(g, x, y, 4, 6, null, 'rgba(0,0,0,.18)', 2);
  if (p === 'coverall') { for (const yy of [y0 + h * .42, y0 + h * .62]) { rect(g, x0, yy, w, h * .045, '#cfd6dc'); rect(g, x0, yy + h * .012, w, h * .02, '#f5f5f5'); } line(g, x0 + w / 2, y0, x0 + w / 2, y0 + h, 'rgba(0,0,0,.25)', 3); rect(g, x0 + w * .58, y0 + h * .18, w * .18, h * .1, 'rgba(0,0,0,.15)', null, 0, 4); }
  if (p === 'plaid') { for (let x = x0; x < x0 + w; x += 40) rect(g, x, y0, 12, h, 'rgba(0,0,0,.14)'); for (let y = y0; y < y0 + h; y += 40) rect(g, x0, y, w, 12, 'rgba(0,0,0,.12)'); for (let x = x0 + 26; x < x0 + w; x += 40) line(g, x, y0, x, y0 + h, 'rgba(255,230,140,.35)', 2); }
  if (p === 'barong') { line(g, x0 + w / 2, y0, x0 + w / 2, y0 + h * .7, 'rgba(150,120,60,.35)', 3); for (let y = y0 + 20; y < y0 + h * .65; y += 30) for (const sx of [-1, 1]) { const x = x0 + w / 2 + sx * 30; curve(g, [[x, y], [x + sx * 18, y + 10], [x, y + 20]], 'rgba(150,120,60,.4)', 2.5); } }
  if (p === 'stripes') for (let y = y0 + 8; y < y0 + h; y += 26) rect(g, x0, y, w, 11, 'rgba(255,255,255,.55)');
  if (p === 'lace') for (let x = x0; x < x0 + w; x += 22) { circ(g, x, y0 + h * .02, 9, null, 'rgba(255,255,255,.22)', 2); }
}

/** Draw a character. c = { who, x, y (feet), s (height px), ex, look, pose, legs, hold, flip, fx, alpha } */
export function drawChar(g, c) {
  const sp = typeof c.who === 'string' ? CAST[c.who] : c.who; const kid = !!sp.kid;
  const R = kid ? 96 : 100, legL = kid ? 118 : 160, rx = kid ? 70 : 80, ry = kid ? 78 : 95;
  const Ht = legL + ry * 2 + R * 1.75; const k = c.s / Ht;
  const legs = c.legs || 'stand', lw = R * .085;
  let drop = legs === 'sit' ? legL * .5 : legs === 'kneel' ? legL * .78 : 0;
  const by = -(legL + ry) + drop, hy = by - ry - R * .72;
  g.save(); g.translate(c.x, c.y); g.scale(c.flip ? -k : k, k); if (c.rot) g.rotate(c.rot); if (c.alpha != null) g.globalAlpha = c.alpha;
  if (c.shadow !== false) ell(g, 0, 0, rx * 1.15, rx * .2, 'rgba(0,0,0,.22)');
  // legs
  const hip = by + ry - 12;
  const foot = (x, y) => ell(g, x, y, 17, 7, INK);
  if (legs === 'stand') { line(g, -24, hip, -28, -2, INK, lw * .9); line(g, 24, hip, 28, -2, INK, lw * .9); foot(-36, -2); foot(36, -2); }
  if (legs === 'walk') { line(g, -20, hip, -52, -2, INK, lw * .9); line(g, 20, hip, 40, -2, INK, lw * .9); foot(-60, -2); foot(50, -2); }
  if (legs === 'run') { line(g, -20, hip, -70, -20, INK, lw * .9); line(g, 20, hip, 60, -2, INK, lw * .9); foot(-78, -22); foot(70, -2); }
  if (legs === 'sit') { curve(g, [[-24, hip], [-32, hip + 30], [-32, -2]], INK, lw * .9); curve(g, [[24, hip], [32, hip + 30], [32, -2]], INK, lw * .9); foot(-40, -2); foot(40, -2); }
  if (legs === 'kneel') { line(g, -24, hip, -34, -4, INK, lw * .9); line(g, 24, hip, 34, -4, INK, lw * .9); ell(g, -44, -6, 20, 7, INK); ell(g, 44, -6, 20, 7, INK); }
  // hair behind head
  g.save(); g.translate(c.headDx || 0, hy + (c.headDy || 0)); if (c.headRot) g.rotate(c.headRot); hairBack(g, sp, R); g.restore();
  // body (bean) with pattern, bottom garment, shading
  g.save(); ell(g, 0, by, rx, ry, sp.body); g.beginPath(); g.ellipse(0, by, rx, ry, 0, 0, Math.PI * 2); g.clip();
  bodyPattern(g, sp, -rx, by - ry, rx * 2, ry * 2);
  if (sp.bottom && !kid && sp.bottom !== sp.body) { rect(g, -rx, by + ry * .38, rx * 2, ry, sp.bottom); line(g, -rx, by + ry * .38, rx, by + ry * .38, INK, lw * .6); }
  if (sp.collar === 'blazer') { poly(g, [[-rx * .35, by - ry], [0, by + ry * .1], [rx * .35, by - ry]], sp.inner); curve(g, [[-rx * .35, by - ry], [0, by + ry * .1], [rx * .35, by - ry]], INK, lw * .6); circ(g, 0, by + ry * .25, 6, '#d4ac0d'); }
  if (sp.collar === 'round') curve(g, [[-rx * .38, by - ry * .97], [0, by - ry * .7], [rx * .38, by - ry * .97]], 'rgba(0,0,0,.35)', lw * .5);
  if (sp.collar === 'v') curve(g, [[-rx * .32, by - ry], [0, by - ry * .55], [rx * .32, by - ry]], INK, lw * .5);
  if (sp.sando) { poly(g, [[-rx, by - ry * .9], [-rx * .55, by - ry * .3], [-rx, by]], '#ecd9c4'); poly(g, [[rx, by - ry * .9], [rx * .55, by - ry * .3], [rx, by]], '#ecd9c4'); curve(g, [[-rx * .5, by - ry], [0, by - ry * .62], [rx * .5, by - ry]], 'rgba(0,0,0,.3)', lw * .5); }
  if (sp.pattern === 'lace') { curve(g, [[-rx * .45, by - ry * .98], [0, by - ry * .62], [rx * .45, by - ry * .98]], '#e9e4dc', lw * .9); }
  g.fillStyle = lingrad(g, -rx, 0, rx, 0, [[0, 'rgba(0,0,0,.22)'], [.45, 'rgba(0,0,0,0)'], [.8, 'rgba(255,255,255,.08)'], [1, 'rgba(0,0,0,.12)']]); g.fillRect(-rx, by - ry, rx * 2, ry * 2);
  g.restore();
  ell(g, 0, by, rx, ry, null, INK, lw);
  if (sp.jacket) { line(g, 0, by - ry, 0, by + ry * .5, INK, lw * .5); line(g, 5, by - ry * .9, 5, by + ry * .4, '#8a909c', 3); poly(g, [[-rx * .5, by - ry * .85], [0, by - ry * .98], [-6, by - ry * .5]], '#3a404d', INK, 4); poly(g, [[rx * .5, by - ry * .85], [0, by - ry * .98], [6, by - ry * .5]], '#3a404d', INK, 4); }
  if (sp.towel) { g.beginPath(); g.moveTo(-rx * .7, by - ry * .78); g.quadraticCurveTo(-rx * .2, by - ry * 1.05, rx * .1, by - ry * .9); g.lineTo(-rx * .35, by - ry * .1); g.lineTo(-rx * .72, by - ry * .2); g.closePath(); fillStroke(g, sp.towel, INK, lw * .6); for (let i = 0; i < 4; i++) line(g, -rx * .62 + i * 9, by - ry * .2, -rx * .66 + i * 9, by - ry * .05, INK, 2); }
  if (sp.ribbon) { const bx2 = rx * .38, by2 = by - ry * .55; poly(g, [[bx2, by2], [bx2 - 12, by2 + 36], [bx2 - 2, by2 + 30], [bx2 + 4, by2 + 40], [bx2 + 10, by2 + 2]], '#111', '#fff', 1.5); ell(g, bx2 - 13, by2 - 4, 13, 8, '#111', '#fff', 1.5, -.5); ell(g, bx2 + 13, by2 - 4, 13, 8, '#111', '#fff', 1.5, .5); circ(g, bx2, by2 - 2, 5, '#111'); }
  if (sp.apron) { g.save(); g.beginPath(); g.ellipse(0, by, rx, ry, 0, 0, Math.PI * 2); g.clip(); rect(g, -rx * .62, by - ry * .35, rx * 1.24, ry * 1.4, '#f4f1ea', INK, lw * .6, 10); rect(g, -rx * .3, by + ry * .05, rx * .6, ry * .25, 'rgba(0,0,0,.06)', INK, lw * .4, 4); g.restore(); }
  if (sp.tieBow) { poly(g, [[0, by - ry * .82], [-26, by - ry * .95], [-26, by - ry * .68]], sp.tieBow, INK, 2.5); poly(g, [[0, by - ry * .82], [26, by - ry * .95], [26, by - ry * .68]], sp.tieBow, INK, 2.5); }
  if (sp.lanyard) { curve(g, [[-rx * .3, by - ry * .98], [0, by - ry * .2], [rx * .3, by - ry * .98]], '#c0392b', 4); rect(g, -16, by - ry * .25, 32, 40, '#fff', INK, 2.5, 4); }
  // arms
  const pose = typeof c.pose === 'object' ? c.pose : (POSES[c.pose || 'down'] || POSES.down);
  const shy = by - ry * .5, shx = rx * .82, ks = kid ? .85 : 1; const hands = {};
  const drawArms = () => { for (const side of ['l', 'r']) {
    const pts = pose[side]; if (!pts) continue; const sx = side === 'l' ? -shx : shx;
    g.beginPath(); g.moveTo(sx, shy); for (const [dx, dy] of pts) g.lineTo(sx + dx * ks, shy + dy * ks); g.strokeStyle = INK; g.lineWidth = lw * .85; g.lineCap = 'round'; g.lineJoin = 'round'; g.stroke();
    const [hx, hy2] = pts[pts.length - 1]; hands[side] = [sx + hx * ks, shy + hy2 * ks];
  } };
  if (!c.armsFront) drawArms(); else for (const side of ['l', 'r']) { const pts = pose[side]; if (pts) { const [hx, hy2] = pts[pts.length - 1]; hands[side] = [(side === 'l' ? -shx : shx) + hx * ks, shy + hy2 * ks]; } }
  if (c.hold) drawHold(g, c.hold, hands, by, ry, R, hy);
  const drawHands = () => { const hs = sp.skin || (kid ? '#f5c29a' : '#eeb084'); for (const s of ['l', 'r']) if (hands[s]) circ(g, hands[s][0], hands[s][1], 15, hs, INK, lw * .5); };
  if (!c.armsFront) drawHands();
  // head (headDx/headDy/headRot: nods, tilts, sobs)
  g.save(); g.translate(c.headDx || 0, hy + (c.headDy || 0)); if (c.headRot) g.rotate(c.headRot);
  const skin = sp.skin || (kid ? '#f5c29a' : '#eeb084');
  for (const ex2 of [-1, 1]) { circ(g, ex2 * R * .97, R * .12, R * .17, shadeHex(skin, -.05), INK, lw * .8); }
  circ(g, 0, 0, R, radgrad(g, -R * .25, -R * .4, R * 1.4, [[0, shadeHex(skin, .35)], [.5, skin], [1, shadeHex(skin, -.22)]]));
  g.save(); g.beginPath(); g.arc(0, 0, R, 0, Math.PI * 2); g.clip(); g.fillStyle = 'rgba(150,70,30,.12)'; g.beginPath(); g.arc(R * .25, R * .25, R * 1.05, 0, Math.PI * 2); g.arc(-R * .05, -R * .05, R * 1.0, 0, Math.PI * 2, true); g.fill(); g.restore();
  circ(g, 0, 0, R, null, INK, lw * 1.1);
  face(g, sp, c.ex || 'neutral', R, c);
  hairFront(g, sp, R);
  if (sp.earrings) { circ(g, -R * .98, R * .25, R * .07, '#d4ac0d', INK, 2); circ(g, R * .98, R * .25, R * .07, '#d4ac0d', INK, 2); }
  if (sp.brim) { g.save(); g.beginPath(); g.arc(0, 0, R * .97, 0, 7); g.clip(); g.fillStyle = lingrad(g, 0, -R * .5, 0, R * .42, [[0, 'rgba(8,8,14,1)'], [.72, 'rgba(8,8,14,.97)'], [1, 'rgba(8,8,14,0)']]); g.fillRect(-R, -R, R * 2, R * 1.42); g.restore();
    g.beginPath(); g.moveTo(-R * 1.03, -R * .3); g.bezierCurveTo(-R * 1.05, -R * 1.45, R * 1.05, -R * 1.45, R * 1.03, -R * .3); g.closePath(); fillStroke(g, '#20242e', INK, lw); const lk = (c.look || 0) * R * .22; g.beginPath(); g.moveTo(-R * 1.04, -R * .34); g.quadraticCurveTo(lk, -R * .62, R * 1.04, -R * .34); g.quadraticCurveTo(R * .9 + lk, R * .1, lk, R * .06); g.quadraticCurveTo(-R * .9 + lk, R * .1, -R * 1.04, -R * .34); g.closePath(); fillStroke(g, '#151821', INK, lw); circ(g, 0, -R * 1.18, 7, '#151821', INK, 3); }
  if (sp.cap) { rect(g, -R * .45, -R * 1.12, R * .9, R * .32, '#fff', INK, lw * .6, 6); rect(g, -R * .06, -R * 1.07, R * .12, R * .22, '#e74c3c'); rect(g, -R * .11, -R * 1.02, R * .22, R * .12, '#e74c3c'); }
  g.restore();
  if (c.armsFront) { drawArms(); drawHands(); }
  if (c.holdFront) drawHold(g, c.holdFront, hands, by, ry, R, hy);
  g.restore();
}

// props held in hand(s)
function drawHold(g, kind, hands, by, ry, R, hy) {
  const r = hands.r || hands.l, l = hands.l || hands.r, mid = [(l[0] + r[0]) / 2, (l[1] + r[1]) / 2];
  switch (kind) {
    case 'glass': rect(g, r[0] - 20, r[1] - 62, 40, 66, 'rgba(230,240,250,.7)', INK, 4, 6); rect(g, r[0] - 16, r[1] - 40, 32, 40, '#fbfbf7', null, 0, 4); break;
    case 'baby': g.save(); g.translate(mid[0], mid[1] - 20); g.rotate(-.25); ell(g, 0, 0, 120, 62, '#f6e6c8', INK, 5); circ(g, 82, -14, 44, '#f0c09a', INK, 4); curve(g, [[70, -18], [78, -12], [86, -18]], INK, 3); curve(g, [[90, -18], [98, -12], [106, -18]], INK, 3); ell(g, 76, -50, 30, 14, '#b8d8f0', INK, 3); g.restore(); break;
    case 'radio': rect(g, mid[0] - 90, mid[1] - 70, 180, 100, '#6a5040', INK, 4, 10); circ(g, mid[0] - 40, mid[1] - 20, 30, '#2b2b2b', INK, 3); for (let i = 0; i < 3; i++) line(g, mid[0] + 10, mid[1] - 45 + i * 18, mid[0] + 70, mid[1] - 45 + i * 18, '#c9b08a', 4); line(g, mid[0] + 60, mid[1] - 70, mid[0] + 100, mid[1] - 150, INK, 4); break;
    case 'ball': circ(g, mid[0], mid[1] - 50, 62, '#e8772e', INK, 5); line(g, mid[0] - 62, mid[1] - 50, mid[0] + 62, mid[1] - 50, INK, 3); line(g, mid[0], mid[1] - 112, mid[0], mid[1] + 12, INK, 3); curve(g, [[mid[0] - 44, mid[1] - 94], [mid[0] - 18, mid[1] - 50], [mid[0] - 44, mid[1] - 6]], INK, 3); curve(g, [[mid[0] + 44, mid[1] - 94], [mid[0] + 18, mid[1] - 50], [mid[0] + 44, mid[1] - 6]], INK, 3); break;
    case 'report': g.save(); g.translate(mid[0], mid[1] - 40); g.rotate(-.05); rect(g, -76, -92, 152, 184, '#fbf7ea', INK, 5, 6); line(g, -44, -66, 44, -66, '#8a2a1a', 9); for (let i = 0; i < 5; i++) { line(g, -56, -36 + i * 25, 10, -36 + i * 25, '#8a8272', 4); line(g, 24, -36 + i * 25, 56, -36 + i * 25, '#2a3a9a', 4); } g.restore(); break;   // petition / debt list
    case 'oldbox': rect(g, mid[0] - 110, mid[1] - 80, 220, 110, '#b88f66', INK, 5, 6); rect(g, mid[0] - 120, mid[1] - 96, 240, 30, '#a07a52', INK, 4, 6); rect(g, mid[0] - 80, mid[1] - 120, 70, 50, '#fbf7ef', INK, 3, 3); rect(g, mid[0] + 10, mid[1] - 126, 80, 56, '#e8d8b0', INK, 3, 3); break;
    case 'papel5': g.save(); g.translate(mid[0], mid[1] - 30); g.rotate(.06); rect(g, -74, -58, 148, 116, '#fffaf0', INK, 5, 4); line(g, -58, 34, 58, 34, '#5a9a4a', 5); circ(g, -34, -14, 12, '#fff', '#8a6ac0', 4); line(g, -34, 0, -34, 32, '#8a6ac0', 4); circ(g, 4, 0, 9, '#fff', '#e0902a', 4); line(g, 4, 10, 4, 32, '#e0902a', 4); g.beginPath(); g.arc(42, 32, 16, Math.PI, 0); g.strokeStyle = '#3f8a4a'; g.stroke(); g.restore(); break;
    case 'cup': rect(g, r[0] - 18, r[1] - 40, 36, 44, '#fbfbf7', INK, 4, 4); curve(g, [[r[0] + 18, r[1] - 30], [r[0] + 34, r[1] - 20], [r[0] + 18, r[1] - 8]], INK, 4); for (let i = 0; i < 3; i++) curve(g, [[r[0] - 8 + i * 8, r[1] - 50], [r[0] - 14 + i * 8, r[1] - 70], [r[0] - 6 + i * 8, r[1] - 90]], 'rgba(255,255,255,.6)', 3); break;
    case 'cupFall': g.save(); g.translate(mid[0] + 60, mid[1] + 140); g.rotate(1.1); rect(g, -18, -22, 36, 44, '#fbfbf7', INK, 4, 4); g.restore(); for (let i = 0; i < 6; i++) circ(g, mid[0] + 40 + i * 14, mid[1] + 120 + (i % 2) * 18, 6, '#6b3a1e'); break;
    case 'camera': { const x = mid[0], y = mid[1] - 40; rect(g, x - 90, y - 55, 180, 110, '#2b2b30', INK, 5, 14); rect(g, x - 70, y - 78, 60, 28, '#2b2b30', INK, 4, 6); circ(g, x + 10, y, 44, '#151518', INK, 5); circ(g, x + 10, y, 26, '#3a5a8a', INK, 3); circ(g, x + 2, y - 8, 8, 'rgba(255,255,255,.7)'); rect(g, x + 50, y - 46, 26, 14, '#e8e8e8', INK, 2, 3); curve(g, [[x - 90, y - 30], [x - 120, y - 160], [x - 60, y - 230]], '#8a3a2a', 8); break; }
    case 'polaroid': { g.save(); g.translate(mid[0], mid[1] + 10); g.scale(.75, .75); g.rotate(-.08); rect(g, -95, -115, 190, 230, '#fbfbf7', INK, 5, 6); rect(g, -78, -98, 156, 156, '#2c3f6a', INK, 3); circ(g, 30, -70, 14, '#fdf6df'); circ(g, -10, -10, 40, '#d99a6c', INK, 3); ell(g, -10, 50, 60, 30, '#7d9a6a', INK, 3); g.restore(); break; }
    case 'coffee2': { for (const p of [hands.l || r, r]) { rect(g, p[0] - 20, p[1] - 46, 40, 50, '#c98a4a', INK, 4, 5); rect(g, p[0] - 22, p[1] - 52, 44, 10, '#fbfbf7', INK, 3, 3); } break; }
    case 'bigbag': { rect(g, mid[0] - 120, mid[1] - 40, 240, 150, '#3d4250', INK, 5, 18); rect(g, mid[0] - 60, mid[1] - 70, 120, 40, null, INK, 6, 14); line(g, mid[0] - 100, mid[1] + 20, mid[0] + 100, mid[1] + 20, '#c9a77a', 6); break; }
    case 'kaha': { const x = mid[0], y = mid[1] - 40; rect(g, x - 122, y - 46, 244, 104, '#6c8c9c', INK, 6, 10); rect(g, x - 122, y - 46, 244, 30, '#4d6a78', INK, 5, 8); rect(g, x - 24, y - 26, 48, 44, '#2a363e', INK, 4, 5); circ(g, x, y - 6, 7, '#d4ac0d'); for (const k of [-86, 86]) rect(g, x + k - 14, y + 8, 28, 10, '#8aa8b6', INK, 3, 4); break; }
    case 'tin': { const x = mid[0], y = mid[1] - 40; ell(g, x, y + 50, 120, 34, '#1f4f8a', INK, 5); rect(g, x - 120, y - 30, 240, 80, '#2f6fb0', INK, 5); ell(g, x, y - 30, 120, 34, '#3f80c4', INK, 5); ell(g, x, y - 30, 80, 20, null, '#f2d36b', 4); for (let i = 0; i < 5; i++) circ(g, x - 90 + i * 45, y + 10, 8, '#f2d36b'); break; }
    case 'letter': { g.save(); g.translate(mid[0], mid[1] - 70); g.rotate(-.05); rect(g, -110, -140, 220, 280, '#fffbe8', '#c9a033', 4, 4); for (let i = 0; i < 7; i++) line(g, -80, -100 + i * 34, 80, -100 + i * 34, 'rgba(60,80,160,.5)', 4); g.restore(); break; }
    case 'bowl': { const x = mid[0], y = mid[1] - 20; ell(g, x, y - 20, 110, 30, '#e8c070', INK, 4); poly(g, [[x - 110, y - 20], [x + 110, y - 20], [x + 70, y + 50], [x - 70, y + 50]], '#f6f3ea', INK, 5); for (let i = 0; i < 3; i++) curve(g, [[x - 30 + i * 30, y - 50], [x - 40 + i * 30, y - 90], [x - 26 + i * 30, y - 120]], 'rgba(255,255,255,.7)', 5); break; }
    case 'aralin': { g.save(); g.translate(mid[0], mid[1] - 34); g.rotate(-.05); g.scale(.66, .66); rect(g, -88, -104, 176, 208, '#2e6b4a', INK, 5, 8); rect(g, -88, -104, 20, 208, '#1f4c34', INK, 4, 6); rect(g, -56, -78, 130, 58, '#f4ecd6', INK, 3, 4); text(g, 'ENGLISH', 9, -48, 25, '#1f4c34', { w: 900 }); g.restore(); break; }
    case 'libro': { g.save(); g.translate(mid[0], mid[1] - 34); g.rotate(-.05); g.scale(.66, .66); rect(g, -88, -104, 176, 208, '#2e6b4a', INK, 5, 8); rect(g, -88, -104, 20, 208, '#1f4c34', INK, 4, 6); rect(g, -56, -78, 130, 58, '#f4ecd6', INK, 3, 4); text(g, 'RECORD', 9, -48, 25, '#1f4c34', { w: 900 }); g.restore(); break; }
    case 'liham': { g.save(); g.translate(mid[0], mid[1] - 34); g.rotate(.05); g.scale(.72, .72); rect(g, -76, -98, 152, 196, '#efe2bd', INK, 4, 3); for (let i = 0; i < 5; i++) line(g, -56, -70 + i * 24, 54, -68 + i * 24, 'rgba(70,90,150,.3)', 7); line(g, -52, 62, 50, 62, '#1f2f6a', 6); g.restore(); break; }
    case 'bolpen': g.save(); g.translate(r[0], r[1] - 26); g.rotate(.35); rect(g, -9, -58, 18, 92, '#c0281e', INK, 4, 5); rect(g, -9, -76, 18, 26, '#f2d36b', INK, 4, 5); poly(g, [[-8, 34], [8, 34], [0, 54]], '#ddd', INK, 3); g.restore(); break;
    case 'barya': for (const [x, y] of [[-20, -16], [16, -14], [-2, -34]]) { circ(g, r[0] + x, r[1] + y, 19, '#e6b84a', INK, 4); circ(g, r[0] + x, r[1] + y, 10, '#f6dc8a'); } break;
    case 'passbook': { g.save(); g.translate(mid[0], mid[1] - 60); g.rotate(.06); rect(g, -80, -110, 160, 220, '#2e6b4a', INK, 4, 8); text(g, 'PASSBOOK', 0, -60, 24, '#f2d36b', { w: 900 }); g.restore(); break; }
    case 'phone': rect(g, r[0] - 16, r[1] - 52, 32, 58, '#151515', INK, 3, 5); rect(g, r[0] - 12, r[1] - 47, 24, 46, '#9fd0ff', null, 0, 3); break;
    case 'phone2': rect(g, mid[0] - 24, mid[1] - 70, 48, 80, '#151515', INK, 3, 6); rect(g, mid[0] - 19, mid[1] - 64, 38, 66, '#cfe6ff', null, 0, 4); break;
    case 'rosary': for (let i = 0; i < 14; i++) circ(g, r[0] + Math.sin(i * .45) * 18, r[1] + i * 7, 4, '#6b3a1e'); line(g, r[0], r[1] + 100, r[0], r[1] + 124, '#d4ac0d', 4); line(g, r[0] - 8, r[1] + 108, r[0] + 8, r[1] + 108, '#d4ac0d', 4); break;
    case 'truck': drawToyTruck(g, mid[0], mid[1] - 6, 1); break;
    case 'truckR': drawToyTruck(g, r[0] + 20, r[1] - 8, .9); break;
    case 'fan': g.save(); g.translate(r[0], r[1]); g.rotate(-.3); g.beginPath(); g.moveTo(0, 0); g.arc(0, 0, 70, -Math.PI * .85, -Math.PI * .15); g.closePath(); fillStroke(g, '#e8c98a', INK, 4); for (let i = 1; i < 8; i++) { const a = -Math.PI * .85 + i * Math.PI * .7 / 8; line(g, 0, 0, Math.cos(a) * 66, Math.sin(a) * 66, '#b08a4a', 2); } g.restore(); break;
    case 'flower': line(g, r[0], r[1], r[0] + 10, r[1] - 70, '#3f7f3a', 5); for (let i = 0; i < 6; i++) { const a = i * Math.PI / 3; circ(g, r[0] + 10 + Math.cos(a) * 14, r[1] - 78 + Math.sin(a) * 14, 12, '#fbfbf7', INK, 2); } circ(g, r[0] + 10, r[1] - 78, 8, '#f2c94c'); break;
    case 'bag': g.save(); g.translate(mid[0], mid[1] + 30); rect(g, -78, -34, 156, 112, '#6b4a2b', INK, 6, 20); rect(g, -78, -18, 156, 22, '#80592f', INK, 4, 8); rect(g, -34, -66, 68, 36, null, INK, 7, 16); g.restore(); break;   // Lira's brown travel bag
    case 'photo': { g.save(); g.translate(mid[0], mid[1] - 34); g.rotate(-.08); const P = [[-62, -56], [46, -56], [34, -36], [50, -14], [30, 8], [46, 34], [34, 56], [-62, 56]]; poly(g, P, '#f4ead0', INK, 5); rect(g, -52, -46, 82, 78, '#b98f5c'); rect(g, -52, -42, 84, 10, '#7d5230'); ell(g, -26, 16, 13, 18, '#5a3a20'); circ(g, -26, -10, 12, '#5a3a20'); ell(g, 10, 22, 9, 12, '#5a3a20'); circ(g, 10, 4, 9, '#5a3a20'); g.restore(); break; }   // the torn half
    case 'umbrella': { const x = r[0], y = r[1]; line(g, x, y + 20, x, y - 230, INK, 6); g.beginPath(); g.moveTo(x - 190, y - 220); g.quadraticCurveTo(x, y - 380, x + 190, y - 220); for (let i = 4; i >= 0; i--) g.quadraticCurveTo(x - 190 + (i + .5) * 76, y - 245, x - 190 + i * 76, y - 220); g.closePath(); fillStroke(g, '#fbfbf7', INK, 6); break; }
    case 'bilao': ell(g, mid[0], mid[1] - 10, 85, 26, '#c9a46a', INK, 4); for (let i = 0; i < 7; i++) ell(g, mid[0] - 50 + i * 17, mid[1] - 22, 10, 8, i % 2 ? '#3f6f3a' : '#b5651d', INK, 2); break;
    case 'knife': line(g, r[0], r[1], r[0] - 25, r[1] - 25, '#c9c9c9', 6); drawToyTruck(g, l[0] + 10, l[1] - 4, .75, true); break;
    case 'cake': rect(g, mid[0] - 60, mid[1] - 60, 120, 60, '#f8d7e3', INK, 4, 8); rect(g, mid[0] - 60, mid[1] - 60, 120, 18, '#fbfbf7', INK, 3, 8); line(g, mid[0], mid[1] - 60, mid[0], mid[1] - 90, '#5fb0e8', 6); break;
    case 'boat': drawPaperBoat(g, mid[0], mid[1] - 4, 1); break;
    case 'boatR': drawPaperBoat(g, r[0] + 16, r[1] - 6, .9); break;
    case 'duffel': ell(g, l[0] - 10, l[1] + 40, 110, 52, '#3b5a3a', INK, 5); line(g, l[0] - 60, l[1] + 10, l[0] + 30, l[1] + 10, INK, 6); text(g, '⚓', l[0] - 10, l[1] + 44, 34, '#e9d38a'); break;
    case 'cue': { const x = mid[0], y = mid[1] - 26; g.save(); g.translate(x, y); g.rotate(-.06); rect(g, -58, -40, 116, 84, '#fffaf0', INK, 5, 6); rect(g, -58, -40, 116, 24, '#e0457b', INK, 4, 6); for (const k of [2, 18]) line(g, -40, k, 40, k, '#b8b0a0', 4); g.restore(); break; }
    case 'ladle': line(g, r[0], r[1], r[0] + 10, r[1] - 110, '#8a8a8a', 7); ell(g, r[0] + 12, r[1] - 120, 26, 14, '#9a9a9a', INK, 3); break;
    case 'box': rect(g, mid[0] - 75, mid[1] - 60, 150, 90, '#c9a46a', INK, 4, 4); line(g, mid[0] - 75, mid[1] - 40, mid[0] + 75, mid[1] - 40, INK, 3); text(g, 'PAO', mid[0], mid[1] - 8, 22, '#5a3a1e', { w: 900 }); break;
    case 'pandesal': case 'pandesal2': case 'pandesalMid': {   // pandesal (bread roll) held in hand
      const pd = (x, y) => { ell(g, x, y - 14, 44, 30, '#d9a35a', INK, 4); ell(g, x, y - 24, 30, 12, 'rgba(255,255,255,.28)'); for (let i = 0; i < 7; i++) circ(g, x - 24 + i * 8, y - 30 + (i % 2) * 6, 2.5, '#f1dcb4'); };
      if (kind === 'pandesalMid') pd(mid[0], mid[1]); else { pd(r[0], r[1]); if (kind === 'pandesal2') pd(l[0], l[1]); } break; }
    case 'flashlight': { g.save(); g.translate(r[0], r[1] - 10); g.rotate(-.35); rect(g, -16, -20, 32, 90, '#c0392b', INK, 4, 6); rect(g, -24, -48, 48, 32, '#9a9a9a', INK, 4, 6); ell(g, 0, -50, 22, 8, '#fff8c0', INK, 3); g.restore(); break; }
    case 'flashlightOn': { g.save(); g.translate(r[0], r[1] - 10); g.rotate(-.35); g.globalCompositeOperation = 'lighter'; g.fillStyle = 'rgba(255,240,170,.22)'; g.beginPath(); g.moveTo(-18, -50); g.lineTo(-170, -520); g.lineTo(170, -520); g.lineTo(18, -50); g.closePath(); g.fill(); g.globalCompositeOperation = 'source-over'; rect(g, -16, -20, 32, 90, '#c0392b', INK, 4, 6); rect(g, -24, -48, 48, 32, '#9a9a9a', INK, 4, 6); ell(g, 0, -50, 22, 8, '#fff8c0', INK, 3); g.restore(); break; }
    case 'puto': { const x = mid[0], y = mid[1] - 30; ell(g, x, y, 90, 26, '#3f8a4a', INK, 4); for (let i = 0; i < 3; i++) { rect(g, x - 60 + i * 42, y - 34, 34, 40, '#6a3a8a', INK, 3, 10); for (let k = 0; k < 4; k++) circ(g, x - 52 + i * 42 + (k % 2) * 16, y - 34 + Math.floor(k / 2) * 6, 4, '#fbfbf7'); } ell(g, x + 40, y - 34, 26, 10, '#e8d8a0', INK, 2); break; }
    case 'putoHalf': { const x = r[0], y = r[1] - 30; ell(g, x, y, 60, 20, '#3f8a4a', INK, 4); rect(g, x - 34, y - 34, 34, 40, '#6a3a8a', INK, 3, 10); rect(g, x + 4, y - 26, 24, 32, '#6a3a8a', INK, 3, 10); circ(g, x - 24, y - 34, 4, '#fbfbf7'); circ(g, x - 10, y - 30, 4, '#fbfbf7'); break; }
    case 'missal': { g.save(); g.translate(mid[0], mid[1] - 40); g.rotate(-.05); rect(g, -110, -70, 220, 140, '#7a1e2a', INK, 4, 6); rect(g, -100, -62, 200, 124, '#f4ecd8', INK, 3, 4); line(g, 0, -62, 0, 62, INK, 3); for (let i = 0; i < 4; i++) { line(g, -84, -40 + i * 22, -14, -40 + i * 22, '#bbb', 3); } rect(g, 12, -50, 80, 96, '#fffbe8', '#c9a033', 3, 3); for (let i = 0; i < 4; i++) line(g, 22, -34 + i * 20, 82, -34 + i * 20, '#5a6aa8', 3); g.restore(); break; }
    case 'parolSmall': { g.save(); g.translate(mid[0], mid[1] - 120); for (let k = 0; k < 5; k++) { const a = -Math.PI / 2 + k * 2 * Math.PI / 5; poly(g, [[0, 0], [Math.cos(a - .32) * 40, Math.sin(a - .32) * 40], [Math.cos(a) * 110, Math.sin(a) * 110], [Math.cos(a + .32) * 40, Math.sin(a + .32) * 40]], k % 2 ? '#e8574a' : '#f2c94c', INK, 4); } circ(g, 0, 0, 22, '#fff2b0', INK, 3); line(g, -40, 80, -50, 190, '#f2c94c', 6); line(g, 40, 80, 50, 190, '#e8574a', 6); g.restore(); break; }
    case 'sobre': g.save(); g.translate(mid[0], mid[1] - 30); g.rotate(-.1); rect(g, -60, -40, 120, 80, '#fbfbf7', INK, 4, 4); line(g, -60, -40, 0, 6, INK, 3); line(g, 60, -40, 0, 6, INK, 3); g.restore(); break;
    case 'crutch': line(g, r[0] + 8, r[1] - 60, r[0] + 40, -4, '#9a9aa2', 10); rect(g, r[0] - 22, r[1] - 76, 56, 20, '#4a4a52', INK, 3, 8); break;
    case 'ringbox': rect(g, mid[0] - 30, mid[1] - 46, 60, 46, '#7a1e3a', INK, 4, 6); rect(g, mid[0] - 30, mid[1] - 70, 60, 26, '#8e2a4a', INK, 4, 6); circ(g, mid[0], mid[1] - 30, 12, null, '#f2d36b', 5); circ(g, mid[0], mid[1] - 44, 5, '#e8f6ff', INK, 1.5); break;
    case 'backpack': rect(g, l[0] - 90, l[1] - 40, 70, 110, '#3d5a80', INK, 4, 14); break;
    case 'keys': for (let i = 0; i < 3; i++) rect(g, r[0] - 6 + i * 8, r[1] + 4, 6, 30, '#d4ac0d', INK, 2); break;
  }
}
export function drawPaperBoat(g, x, y, s = 1, col = '#fbfbf7') {
  g.save(); g.translate(x, y); g.scale(s, s);
  poly(g, [[-60, -26], [60, -26], [40, 0], [-40, 0]], col, INK, 4); poly(g, [[-30, -26], [0, -78], [30, -26]], col, INK, 4); line(g, 0, -78, 0, -26, 'rgba(0,0,0,.2)', 2);
  text(g, 'M', 0, -12, 14, '#4a90d9', { w: 900 });
  g.restore();
}
export function drawToyTruck(g, x, y, s = 1, rough = false) {
  g.save(); g.translate(x, y); g.scale(s, s);
  rect(g, -46, -40, 56, 34, '#b77a3e', INK, 4, 4); rect(g, 12, -32, 30, 26, '#c98c4c', INK, 4, 4); rect(g, 20, -28, 14, 10, '#f3e6c8', INK, 2, 2);
  for (const wx of [-30, 0, 28]) { circ(g, wx, -4, 10, '#5a3a1e', INK, 3); circ(g, wx, -4, 3, '#c98c4c'); }
  if (!rough) { line(g, -40, -30, 4, -30, 'rgba(0,0,0,.25)', 2); text(g, 'M', -18, -22, 14, '#5a3a1e', { w: 900 }); }
  g.restore();
}

// ---------- phone UI (screen-space overlays) ----------
export function phoneUI(g, x, y, w, rot, draw, o = {}) {
  const h = w * 2.05;
  g.save(); g.translate(x, y); g.rotate(rot || 0);
  if (o.glow !== false) { g.save(); g.shadowColor = 'rgba(150,200,255,.55)'; g.shadowBlur = 80; rect(g, -w / 2, -h / 2, w, h, '#111', null, 0, w * .12); g.restore(); }
  rect(g, -w / 2, -h / 2, w, h, '#141414', '#000', 6, w * .12);
  const sx = -w / 2 + w * .045, sy = -h / 2 + w * .1, sw = w * .91, sh = h - w * .2;
  g.save(); g.beginPath(); g.roundRect(sx, sy, sw, sh, w * .07); g.clip(); g.translate(sx, sy); draw(g, sw, sh); g.restore();
  if (o.crack) { g.save(); g.strokeStyle = 'rgba(255,255,255,.75)'; g.lineWidth = 2.5; const cx = sx + sw * .78, cy = sy + sh * .12; for (const a of [.3, 1.2, 2.3, 3.4, 4.6, 5.5]) { g.beginPath(); g.moveTo(cx, cy); let px = cx, py = cy; for (let i = 0; i < 4; i++) { px += Math.cos(a + i * .25) * sw * .09; py += Math.sin(a + i * .25) * sw * .09; g.lineTo(px, py); } g.stroke(); } g.restore(); }
  rect(g, -w * .12, -h / 2 + w * .035, w * .24, w * .035, '#000', null, 0, 6);
  g.restore();
}
export const SCREENS = {
  // Messenger chat with text bubbles and "Seen" receipts: rows {text, me}, {meta}, {seen:'Seen 9:42 PM'}, {sent:'Sent'}
  msgr(title, rows, o = {}) {
    return (g, w, h) => {
      rect(g, 0, 0, w, h, o.dark ? '#18191a' : '#ffffff'); line(g, 0, h * .1, w, h * .1, o.dark ? '#333' : '#e4e6eb', 3);
      const fg = o.dark ? '#e4e6eb' : '#050505', sub = '#8a8d91', other = o.dark ? '#3a3b3c' : '#e4e6eb';
      circ(g, w * .2, h * .055, w * .055, o.av || '#b39ddb'); text(g, o.avTxt || 'E', w * .2, h * .056, w * .05, '#fff', { w: 800 }); text(g, '‹', w * .07, h * .052, w * .1, '#0084ff', { w: 400 });
      text(g, title, w * .3, h * .045, w * .05, fg, { w: 800, align: 'left' }); text(g, o.sub ?? 'Active 2h ago', w * .3, h * .072, w * .034, sub, { w: 500, align: 'left' });
      let y = h * .14;
      for (const m of rows) {
        if (m.meta) { text(g, m.meta, w / 2, y, w * .034, sub, { w: 600 }); y += w * .075; continue; }
        if (m.seen || m.sent) { const s0 = m.seen || m.sent; text(g, s0, w * .93, y - w * .005, w * .034, m.red ? '#e0392b' : sub, { w: 700, align: 'right' }); if (m.seen) circ(g, w * .93 - g.measureText(s0).width - w * .03, y - w * .005, w * .02, o.av || '#b39ddb'); y += w * .06; continue; }
        const fs = m.big ? .056 : .046; g.font = `600 ${w * fs}px ${FONT}`; const lines = []; for (const para of m.text.split('\n')) { let cur = ''; for (const wd of para.split(' ')) { const t = cur ? cur + ' ' + wd : wd; if (g.measureText(t).width > w * .62 && cur) { lines.push(cur); cur = wd; } else cur = t; } lines.push(cur); }
        const lh = w * fs * 1.35, bw = Math.max(...lines.map(l => g.measureText(l).width)) + w * .08, bh = lines.length * lh + w * .045, bx = m.me ? w * .95 - bw : w * .17;
        if (!m.me) circ(g, w * .09, y + bh - w * .04, w * .04, o.av || '#b39ddb');
        rect(g, bx, y, bw, bh, m.me ? '#0084ff' : other, m.hi ? '#f2c94c' : null, m.hi ? 5 : 0, w * .045);
        lines.forEach((l, i) => text(g, l, bx + w * .04, y + w * .022 + lh * (i + .55), w * fs, m.me ? '#fff' : fg, { align: 'left', w: 600 }));
        y += bh + w * .03;
      }
      if (o.typing) { rect(g, w * .17, y, w * .2, w * .09, other, null, 0, w * .045); for (let i = 0; i < 3; i++) circ(g, w * .215 + i * w * .05, y + w * .045, w * .014, sub); }
      if (o.blocked) { rect(g, 0, h * .84, w, h * .16, o.dark ? '#242526' : '#f0f2f5'); text(g, o.blocked, w / 2, h * .9, w * .038, sub, { w: 600 }); text(g, 'Unblock', w / 2, h * .95, w * .045, '#0084ff', { w: 800 }); return; }
      rect(g, 0, h * .92, w, h * .08, o.dark ? '#18191a' : '#fff'); rect(g, w * .2, h * .935, w * .62, h * .05, o.dark ? '#3a3b3c' : '#f0f2f5', null, 0, h * .025);
      text(g, o.draft || 'Aa', w * .24, h * .96, w * .042, o.draft ? fg : sub, { align: 'left', w: 500 }); circ(g, w * .9, h * .96, w * .035, '#0084ff');
    };
  },
  // confirm dialog over a dimmed chat
  dialog(base, title, body, btn, o = {}) {
    return (g, w, h) => { base(g, w, h); rect(g, 0, 0, w, h, 'rgba(0,0,0,.55)'); rect(g, w * .08, h * .34, w * .84, h * .32, '#fff', null, 0, w * .05);
      text(g, title, w / 2, h * .39, w * .056, '#050505', { w: 800 }); g.font = `500 ${w * .04}px ${FONT}`; const lines = []; let cur = ''; for (const wd of body.split(' ')) { const t = cur ? cur + ' ' + wd : wd; if (g.measureText(t).width > w * .72 && cur) { lines.push(cur); cur = wd; } else cur = t; } lines.push(cur);
      lines.forEach((l, i) => text(g, l, w / 2, h * .44 + i * w * .055, w * .04, '#65676b', { w: 500 }));
      rect(g, w * .14, h * .57, w * .72, h * .045, o.col || '#e0392b', o.press ? '#fff' : null, o.press ? 6 : 0, h * .022); text(g, btn, w / 2, h * .5925, w * .045, '#fff', { w: 800 }); text(g, 'Cancel', w / 2, h * .64, w * .042, '#0084ff', { w: 700 });
      if (o.press) circ(g, w * .62, h * .6, w * .07, 'rgba(255,255,255,.45)'); };
  },
  // list of unsent drafts
  drafts(rows, o = {}) {
    return (g, w, h) => { rect(g, 0, 0, w, h, '#fbf8ef'); rect(g, 0, 0, w, h * .1, '#f2ead2'); text(g, o.title || 'Drafts · Hindi naipadala', w / 2, h * .055, w * .05, '#6a5a30', { w: 800 });
      rows.forEach((r, i) => { const y = h * .14 + i * h * .085; if (r.hi) rect(g, 0, y - h * .03, w, h * .08, '#fff3c4'); text(g, 'Para kay Mark ❤', w * .06, y, w * .036, '#a0884a', { align: 'left', w: 700 }); text(g, r.d, w * .94, y, w * .032, '#a0884a', { align: 'right', w: 600 });
        text(g, r.t, w * .06, y + h * .03, w * .042, r.hi ? '#c0392b' : '#222', { align: 'left', w: r.hi ? 800 : 500, maxW: w * .88 }); line(g, w * .06, y + h * .052, w * .94, y + h * .052, '#e6dfc8', 2); }); };
  },
  // photo gallery with delete dialog
  gallery(n, o = {}) {
    return (g, w, h) => { rect(g, 0, 0, w, h, '#111'); text(g, 'Mark & Ella 💑', w * .06, h * .06, w * .055, '#fff', { w: 800, align: 'left' }); const s = w / 3; const r = rng(3);
      for (let i = 0; i < 15; i++) { const x = (i % 3) * s, y = h * .1 + Math.floor(i / 3) * s; rect(g, x + 3, y + 3, s - 6, s - 6, ['#e8c4a0', '#a8c8e8', '#f0b8c8', '#c8e0b0', '#f2d6a0'][i % 5]); drawChar(g, { who: 'markCollege', x: x + s * .35, y: y + s * 1.05, s: s * .9, ex: 'smile', shadow: false }); drawChar(g, { who: 'ellaG', x: x + s * .68, y: y + s * 1.05, s: s * .85, ex: 'happy', shadow: false }); if (o.sel) { circ(g, x + s * .85, y + s * .15, s * .08, '#0084ff', '#fff', 3); } }
      if (o.dialog) { rect(g, 0, 0, w, h, 'rgba(0,0,0,.55)'); rect(g, w * .08, h * .38, w * .84, h * .24, '#fff', null, 0, w * .05); text(g, `Delete ${n} photos?`, w / 2, h * .43, w * .055, '#050505', { w: 800 }); text(g, 'Hindi na maibabalik.', w / 2, h * .48, w * .04, '#65676b', { w: 500 }); rect(g, w * .14, h * .53, w * .72, h * .045, '#e0392b', null, 0, h * .022); text(g, 'Delete', w / 2, h * .5525, w * .045, '#fff', { w: 800 }); } };
  },
  call(name, sub, o = {}) {
    return (g, w, h) => { g.fillStyle = lingrad(g, 0, 0, 0, h, [[0, '#2b3a55'], [1, '#121826']]); g.fillRect(0, 0, w, h); circ(g, w / 2, h * .28, w * .17, '#c9d3e0'); text(g, o.icon || '👤', w / 2, h * .28, w * .15, '#fff');
      text(g, name, w / 2, h * .45, w * .07, '#fff', { w: 800 }); text(g, sub, w / 2, h * .5, w * .045, '#b8c4d6', { w: 500 }); if (o.timer) text(g, o.timer, w / 2, h * .56, w * .05, '#9be0a8', { w: 700 });
      if (!o.timer) { circ(g, w * .27, h * .82, w * .1, '#e74c3c'); circ(g, w * .73, h * .82, w * .1, '#2ecc71'); text(g, '✆', w * .73, h * .82, w * .09, '#fff'); text(g, '✆', w * .27, h * .82, w * .09, '#fff', { rot: 2.4 }); } else { circ(g, w / 2, h * .82, w * .1, '#e74c3c'); text(g, '✆', w / 2, h * .82, w * .09, '#fff', { rot: 2.4 }); } };
  },
  // two-way video call (Messenger), top = other person, small = me
  video(big, small) {
    return (g, w, h) => { rect(g, 0, 0, w, h, '#222'); g.save(); g.beginPath(); g.rect(0, 0, w, h); g.clip(); g.fillStyle = lingrad(g, 0, 0, 0, h, [[0, '#f2d6a0'], [1, '#c9a46a']]); g.fillRect(0, 0, w, h); drawChar(g, { ...big, x: w / 2, y: h * 1.25, s: h * 1.15, shadow: false }); g.restore();
      rect(g, w * .6, h * .06, w * .34, h * .22, '#5a6b8c', '#fff', 4, w * .04); g.save(); g.beginPath(); g.roundRect(w * .6, h * .06, w * .34, h * .22, w * .04); g.clip(); drawChar(g, { ...small, x: w * .77, y: h * .4, s: h * .4, shadow: false }); g.restore();
      for (const [x, c] of [[.25, '#3a3b3c'], [.5, '#e74c3c'], [.75, '#3a3b3c']]) circ(g, w * x, h * .9, w * .075, c); };
  },
  chat(title, msgs, o = {}) {
    return (g, w, h) => {
      rect(g, 0, 0, w, h, '#eef1f5'); rect(g, 0, 0, w, h * .1, o.bar || '#2f6fd6');
      text(g, title, w / 2, h * .055, w * .065, '#fff', { w: 800 }); text(g, '‹', w * .07, h * .052, w * .1, '#fff', { w: 400 });
      let y = h * .14; g.font = `600 ${w * .052}px ${FONT}`;
      for (const m of msgs) {
        if (m.meta) { text(g, m.meta, m.me ? w * .94 : w * .06, y, w * .038, '#8a93a0', { w: 600, align: m.me ? 'right' : 'left' }); y += w * .07; continue; }
        g.font = `${m.big ? 900 : 600} ${w * (m.big ? .075 : .05)}px ${FONT}`;
        const words = m.text.split(' '), lines = []; let cur = ''; const maxW = w * .62;
        for (const wd of words) { const t = cur ? cur + ' ' + wd : wd; if (g.measureText(t).width > maxW && cur) { lines.push(cur); cur = wd; } else cur = t; } lines.push(cur);
        const lh = w * (m.big ? .09 : .066), bw = Math.max(...lines.map(l => g.measureText(l).width)) + w * .08, bh = lines.length * lh + w * .05;
        let bx = m.me ? w * .95 - bw : w * .17;
        if (!m.me && m.who) { circ(g, w * .09, y + w * .06, w * .045, m.av || '#c9a77a'); text(g, m.who, bx + w * .02, y + w * .01, w * .036, '#6a7380', { align: 'left', w: 700 }); y += w * .045; }
        rect(g, bx, y, bw, bh, m.me ? '#2f6fd6' : '#ffffff', null, 0, w * .045);
        lines.forEach((l, i) => text(g, l, bx + w * .04, y + w * .025 + lh * (i + .55), w * (m.big ? .075 : .05), m.color || (m.me ? '#fff' : '#1b1b1b'), { align: 'left', w: m.big ? 900 : 600 }));
        y += bh + w * .045;
      }
      if (o.typing) { rect(g, w * .17, y, w * .22, w * .1, '#fff', null, 0, w * .05); for (let i = 0; i < 3; i++) circ(g, w * .22 + i * w * .055, y + w * .05, w * .016, '#9aa3ad'); }
      rect(g, 0, h - h * .08, w, h * .08, '#fff'); rect(g, w * .05, h - h * .065, w * .9, h * .05, '#eef1f5', null, 0, h * .025);
      text(g, o.draft || 'Aa', w * .09, h - h * .04, w * .045, o.draft ? '#1b1b1b' : '#9aa3ad', { align: 'left', w: 500 });
    };
  },
  incoming(name, sub) {
    return (g, w, h) => { g.fillStyle = lingrad(g, 0, 0, 0, h, [[0, '#2b3a55'], [1, '#121826']]); g.fillRect(0, 0, w, h); circ(g, w / 2, h * .28, w * .17, '#c9d3e0'); text(g, '🏥', w / 2, h * .28, w * .16, '#fff'); text(g, name, w / 2, h * .45, w * .07, '#fff', { w: 800 }); text(g, sub, w / 2, h * .5, w * .045, '#b8c4d6', { w: 500 }); circ(g, w * .27, h * .82, w * .1, '#e74c3c'); circ(g, w * .73, h * .82, w * .1, '#2ecc71'); text(g, '✆', w * .73, h * .82, w * .09, '#fff'); text(g, '✆', w * .27, h * .82, w * .09, '#fff', { rot: 2.4 }); };
  },
  callLog(rows, hi = 0) {
    return (g, w, h) => { rect(g, 0, 0, w, h, '#ffffff'); text(g, 'Recents', w * .07, h * .07, w * .085, '#111', { align: 'left', w: 800 });
      rows.forEach((r, i) => { const y = h * .14 + i * h * .095; if (i === hi) rect(g, 0, y - h * .04, w, h * .085, '#fff3c4'); circ(g, w * .1, y, w * .05, r.av || '#d9dde3'); text(g, r.name, w * .2, y - h * .012, w * .055, r.missed ? '#e0392b' : '#111', { align: 'left', w: 700 }); text(g, r.sub, w * .2, y + h * .022, w * .038, '#8a93a0', { align: 'left', w: 500 }); text(g, r.time, w * .94, y, w * .04, '#8a93a0', { align: 'right', w: 600 }); line(g, w * .2, y + h * .045, w, y + h * .045, '#eceef1', 2); }); };
  },
  draft(to, body, o = {}) {
    return (g, w, h) => { rect(g, 0, 0, w, h, '#fbf8ef'); rect(g, 0, 0, w, h * .1, '#f2ead2'); text(g, 'DRAFT · hindi naipadala', w / 2, h * .055, w * .045, '#a0884a', { w: 800 });
      text(g, 'Para kay: ' + to, w * .07, h * .15, w * .05, '#6a5a30', { align: 'left', w: 700 });
      g.font = `500 ${w * .058}px ${FONT}`; const lines = []; for (const para of body.split('\n')) { let cur = ''; for (const wd of para.split(' ')) { const t = cur ? cur + ' ' + wd : wd; if (g.measureText(t).width > w * .86 && cur) { lines.push(cur); cur = wd; } else cur = t; } lines.push(cur); }
      lines.forEach((l, i) => text(g, l, w * .07, h * .23 + i * w * .085, w * .058, '#222', { align: 'left', w: 500 }));
      if (o.date) text(g, o.date, w * .93, h * .95, w * .038, '#a0884a', { align: 'right', w: 600 }); };
  },
  // Messenger-style chat with voice-message bubbles: rows {voice:'0:42', when, me}, {text}, {meta}
  voice(title, rows, o = {}) {
    return (g, w, h) => {
      rect(g, 0, 0, w, h, '#ffffff'); rect(g, 0, 0, w, h * .1, '#ffffff'); line(g, 0, h * .1, w, h * .1, '#e4e6eb', 3);
      circ(g, w * .2, h * .055, w * .055, '#24436e'); text(g, '⚓', w * .2, h * .056, w * .05, '#fff'); text(g, '‹', w * .07, h * .052, w * .1, '#0084ff', { w: 400 });
      text(g, title, w * .3, h * .045, w * .05, '#050505', { w: 800, align: 'left' }); text(g, o.sub || 'Active 3 years ago', w * .3, h * .072, w * .034, '#65676b', { w: 500, align: 'left' });
      let y = h * .15;
      for (const m of rows) {
        if (m.meta) { text(g, m.meta, w / 2, y, w * .034, '#65676b', { w: 600 }); y += w * .075; continue; }
        if (m.voice) {
          const bw = w * .66, bh = w * .14, bx = m.me ? w * .95 - bw : w * .17;
          if (!m.me) circ(g, w * .09, y + bh / 2, w * .045, '#24436e');
          rect(g, bx, y, bw, bh, m.me ? '#0084ff' : (m.hi ? '#fff3c4' : '#e4e6eb'), null, 0, bh / 2);
          circ(g, bx + bh * .5, y + bh / 2, bh * .32, m.me ? '#fff' : '#0084ff'); poly(g, [[bx + bh * .42, y + bh * .32], [bx + bh * .42, y + bh * .68], [bx + bh * .66, y + bh / 2]], m.me ? '#0084ff' : '#fff');
          for (let i = 0; i < 22; i++) { const hh = bh * (.15 + .5 * Math.abs(Math.sin(i * 1.7 + (m.seed || 0)))); rect(g, bx + bh * 1.0 + i * w * .018, y + bh / 2 - hh / 2, w * .01, hh, m.me ? '#fff' : (i < (m.played || 0) ? '#0084ff' : '#8a8d91'), null, 0, 3); }
          text(g, m.voice, bx + bw - w * .05, y + bh / 2, w * .036, m.me ? '#fff' : '#050505', { w: 700, align: 'right' });
          y += bh + w * .04; continue;
        }
        g.font = `600 ${w * .046}px ${FONT}`; const lines = []; let cur = ''; for (const wd of m.text.split(' ')) { const t = cur ? cur + ' ' + wd : wd; if (g.measureText(t).width > w * .6 && cur) { lines.push(cur); cur = wd; } else cur = t; } lines.push(cur);
        const lh = w * .062, bw = Math.max(...lines.map(l => g.measureText(l).width)) + w * .08, bh = lines.length * lh + w * .045, bx = m.me ? w * .95 - bw : w * .17;
        if (!m.me) circ(g, w * .09, y + bh - w * .04, w * .045, m.av || '#24436e');
        rect(g, bx, y, bw, bh, m.me ? '#0084ff' : '#e4e6eb', null, 0, w * .045);
        lines.forEach((l, i) => text(g, l, bx + w * .04, y + w * .022 + lh * (i + .55), w * .046, m.me ? '#fff' : '#050505', { align: 'left', w: 600 }));
        y += bh + w * .035;
      }
      if (o.typing) { rect(g, w * .17, y, w * .2, w * .09, '#e4e6eb', null, 0, w * .045); for (let i = 0; i < 3; i++) circ(g, w * .215 + i * w * .05, y + w * .045, w * .014, '#65676b'); }
      rect(g, 0, h * .92, w, h * .08, '#fff'); rect(g, w * .2, h * .935, w * .62, h * .05, '#f0f2f5', null, 0, h * .025);
      text(g, o.draft || 'Aa', w * .24, h * .96, w * .042, o.draft ? '#050505' : '#65676b', { align: 'left', w: 500 }); circ(g, w * .9, h * .96, w * .035, '#0084ff');
    };
  },
  // lock screen with one notification
  // vertical short-video app (generic, no logo): a dancer in a kitchen, right-side buttons, caption at the bottom.
  // who = drawChar spec (x/y/s are set here), o: { user, cap, likes, only (Only me), bg: [top, bottom], scene: 'kitchen'|'bunk'|'airport'|'plain', crew: [extra dancers] }
  tok(who, cap, o = {}) {
    return (g, w, h) => {
      const [c1, c2] = o.bg || ['#ffe3c2', '#f6b98a']; g.fillStyle = lingrad(g, 0, 0, 0, h, [[0, c1], [1, c2]]); g.fillRect(0, 0, w, h);
      g.save(); g.beginPath(); g.rect(0, 0, w, h); g.clip();
      const sc = o.scene || 'kitchen';
      if (sc === 'kitchen') { for (let y = 0; y < h * .55; y += w * .1) for (let x = 0; x < w; x += w * .1) rect(g, x + 2, y + 2, w * .1 - 4, w * .1 - 4, 'rgba(255,255,255,.35)'); rect(g, 0, h * .55, w, h * .06, '#9a6b42', INK, 3); rect(g, w * .08, h * .42, w * .2, h * .13, '#5a5a62', INK, 3, 6); }
      if (sc === 'bunk') { rect(g, w * .05, h * .18, w * .5, h * .5, 'rgba(0,0,0,.15)'); rect(g, w * .05, h * .3, w * .5, h * .03, '#6b5a4a', INK, 3); rect(g, w * .05, h * .52, w * .5, h * .03, '#6b5a4a', INK, 3); rect(g, w * .7, h * .12, w * .2, w * .2, '#1b2a4c', INK, 3, w * .1); }
      if (sc === 'airport') { for (let i = 0; i < 4; i++) rect(g, i * w * .27, h * .08, w * .25, h * .4, 'rgba(255,255,255,.45)', 'rgba(0,0,0,.2)', 3); rect(g, 0, h * .5, w, h * .04, '#c9ced6'); }
      if (sc === 'living') { rect(g, w * .05, h * .42, w * .9, h * .14, '#b07a5a', INK, 3, 20); }
      const crew = o.crew || []; const all = [who, ...crew]; const n = all.length;
      all.forEach((c, i) => { const s0 = (c.big ?? (n > 1 ? .5 : .62)) * h; drawChar(g, { shadow: false, ...c, x: w * (n > 1 ? (i + 1) / (n + 1) : .5) + (c.dx || 0) * w, y: h * (c.yb ?? .98), s: c.kid ? s0 * .8 : s0 }); });
      g.restore();
      g.fillStyle = lingrad(g, 0, h * .7, 0, h, [[0, 'rgba(0,0,0,0)'], [1, 'rgba(0,0,0,.6)']]); g.fillRect(0, h * .7, w, h * .3);
      text(g, 'Following   |   Para sa\u2019yo', w / 2, h * .045, w * .042, 'rgba(255,255,255,.95)', { w: 700 });
      const bx = w * .9; circ(g, bx, h * .44, w * .055, '#fff', '#fff', 2); g.save(); g.beginPath(); g.arc(bx, h * .44, w * .052, 0, Math.PI * 2); g.clip(); drawChar(g, { who: o.av || 'mamaJ', x: bx, y: h * .44 + w * .1, s: w * .15, ex: 'happy', shadow: false }); g.restore();
      [['❤', o.likes || '1.2K', h * .53], ['💬', o.comments || '88', h * .61], ['↪', 'Share', h * .69]].forEach(([ic, t, y]) => { text(g, ic, bx, y, w * .075, o.liked && ic === '❤' ? '#ff3b5c' : '#fff', { w: 800 }); text(g, t, bx, y + w * .06, w * .032, '#fff', { w: 700 }); });
      text(g, o.user || '@mama_weng', w * .05, h * .84, w * .045, '#fff', { w: 800, align: 'left' });
      (Array.isArray(cap) ? cap : [cap]).forEach((l, i) => text(g, l, w * .05, h * .885 + i * w * .055, w * .04, '#fff', { w: 600, align: 'left' }));
      if (o.only) { rect(g, w * .05, h * .085, w * .34, w * .08, 'rgba(0,0,0,.55)', null, 0, w * .04); text(g, '🔒 Only me', w * .22, h * .085 + w * .04, w * .038, '#fff', { w: 700 }); }
      if (o.pub) { rect(g, w * .05, h * .085, w * .3, w * .08, 'rgba(255,59,92,.9)', null, 0, w * .04); text(g, '🌐 Public', w * .2, h * .085 + w * .04, w * .038, '#fff', { w: 700 }); }
      if (o.notif) { rect(g, w * .05, h * .16, w * .9, h * .1, 'rgba(255,255,255,.95)', null, 0, w * .04); text(g, o.notif[0], w * .1, h * .195, w * .036, '#111', { w: 800, align: 'left' }); text(g, o.notif[1], w * .1, h * .235, w * .034, '#555', { w: 500, align: 'left' }); }
    };
  },
  // profile page: avatar, stats, a grid of dance videos (n) or empty + a Drafts folder; o.drafts: show the locked drafts grid
  tokProfile(o = {}) {
    return (g, w, h) => {
      rect(g, 0, 0, w, h, '#ffffff'); circ(g, w / 2, h * .12, w * .12, '#ffd9b8', INK, 3);
      g.save(); g.beginPath(); g.arc(w / 2, h * .12, w * .12, 0, Math.PI * 2); g.clip(); drawChar(g, { who: 'mamaJ', x: w / 2, y: h * .12 + w * .25, s: w * .36, ex: 'happy', shadow: false }); g.restore();
      text(g, 'Mama Weng 💃', w / 2, h * .22, w * .055, '#111', { w: 800 }); text(g, '@mama_weng', w / 2, h * .255, w * .036, '#777', { w: 500 });
      [['47', 'Videos', .22], ['312', 'Followers', .5], ['1.9K', 'Likes', .78]].forEach(([a, b, x]) => { text(g, a, w * x, h * .3, w * .05, '#111', { w: 800 }); text(g, b, w * x, h * .33, w * .032, '#777', { w: 500 }); });
      line(g, 0, h * .36, w, h * .36, '#e5e5e5', 3);
      const tile = (x, y, s2, i, lock) => { rect(g, x, y, s2 - 6, s2 * 1.3, ['#ffe3c2', '#f6c6c6', '#c8e0b0', '#a8c8e8', '#f2d6a0'][i % 5]); g.save(); g.beginPath(); g.rect(x, y, s2 - 6, s2 * 1.3); g.clip();
        drawChar(g, { who: i % 7 === 3 ? 'mamaJSaudi' : 'mamaJApron', x: x + s2 * .47, y: y + s2 * 1.4, s: s2 * 1.05, ex: ['happy', 'laughcry', 'wacky', 'happy'][i % 4], pose: ['waveBoth', 'point', 'fists', 'reachUp'][i % 4], shadow: false }); g.restore();
        if (lock) { rect(g, x, y, s2 - 6, s2 * 1.3, 'rgba(0,0,0,.35)'); text(g, '🔒', x + s2 * .47, y + s2 * .6, s2 * .3, '#fff'); text(g, 'Only me', x + s2 * .47, y + s2 * 1.12, s2 * .13, '#fff', { w: 700 }); } };
      const s2 = w / 3;
      if (o.drafts) { text(g, '📁 Drafts · 52 videos', w * .05, h * .4, w * .045, '#111', { w: 800, align: 'left' }); for (let i = 0; i < 12; i++) tile((i % 3) * s2 + 3, h * .43 + Math.floor(i / 3) * s2 * 1.32, s2, i, true); return; }
      if (o.empty) { rect(g, w * .05, h * .39, w * .9, h * .09, '#f4f4f4', '#ddd', 2, w * .03); text(g, '📁  Drafts', w * .1, h * .435, w * .05, '#111', { w: 800, align: 'left' }); text(g, '52  ›', w * .9, h * .435, w * .045, '#ff3b5c', { w: 800, align: 'right' });
        text(g, 'Walang bagong post', w / 2, h * .62, w * .045, '#999', { w: 600 }); return; }
      for (let i = 0; i < 12; i++) tile((i % 3) * s2 + 3, h * .38 + Math.floor(i / 3) * s2 * 1.32, s2, i, false);
    };
  },
  lock(time, date, note) {
    return (g, w, h) => {
      g.fillStyle = lingrad(g, 0, 0, 0, h, [[0, '#1b2a4a'], [1, '#0b1124']]); g.fillRect(0, 0, w, h);
      text(g, date, w / 2, h * .12, w * .045, 'rgba(255,255,255,.85)', { w: 600 }); text(g, time, w / 2, h * .2, w * .22, '#fff', { w: 300 });
      if (note) { rect(g, w * .05, h * .32, w * .9, h * .13, 'rgba(255,255,255,.88)', null, 0, w * .05); rect(g, w * .09, h * .345, w * .1, w * .1, '#0084ff', null, 0, w * .025); text(g, '💬', w * .14, h * .345 + w * .05, w * .06, '#fff');
        text(g, 'MESSENGER · now', w * .23, h * .355, w * .032, '#65676b', { w: 700, align: 'left' }); text(g, note[0], w * .23, h * .385, w * .048, '#050505', { w: 800, align: 'left' }); text(g, note[1], w * .23, h * .418, w * .042, '#050505', { w: 500, align: 'left' }); }
    };
  },
  fbPost(name, body, o = {}) {
    return (g, w, h) => { rect(g, 0, 0, w, h, '#f0f2f5'); rect(g, 0, 0, w, h * .08, '#1877f2'); text(g, o.group || 'Mga Kapitbahay', w / 2, h * .045, w * .055, '#fff', { w: 800 });
      rect(g, 0, h * .1, w, h * .55, '#fff'); circ(g, w * .12, h * .16, w * .065, '#e0a0c0'); text(g, name, w * .23, h * .145, w * .055, '#111', { align: 'left', w: 800 }); text(g, o.when || 'Kahapon', w * .23, h * .18, w * .038, '#8a93a0', { align: 'left', w: 500 });
      g.font = `600 ${w * .06}px ${FONT}`; const lines = []; let cur = ''; for (const wd of body.split(' ')) { const t = cur ? cur + ' ' + wd : wd; if (g.measureText(t).width > w * .84 && cur) { lines.push(cur); cur = wd; } else cur = t; } lines.push(cur);
      lines.forEach((l, i) => text(g, l, w * .07, h * .26 + i * w * .085, w * .06, '#111', { align: 'left', w: 600 }));
      ['#1877f2', '#f33e58', '#f7b125'].forEach((c, i) => circ(g, w * .09 + i * w * .045, h * .5, w * .03, c, '#fff', 3)); text(g, o.reacts || '248', w * .24, h * .5, w * .045, '#65676b', { align: 'left', w: 600 }); text(g, o.comments || '131 comments', w * .93, h * .5, w * .042, '#65676b', { align: 'right', w: 600 });
      (o.cmts || []).forEach((c, i) => { const y = h * .68 + i * h * .085; circ(g, w * .1, y, w * .045, ['#c9a77a', '#9ab', '#d8a'][i % 3]); rect(g, w * .18, y - h * .032, w * .74, h * .064, '#fff', null, 0, w * .04); text(g, c, w * .22, y, w * .045, '#111', { align: 'left', w: 600, maxW: w * .68 }); }); };
  },
};

// ---------- screen-space finishing ----------
let NOISE = null;
export function finish(g, o = {}) {
  if (o.tint) { g.save(); g.globalCompositeOperation = 'multiply'; g.fillStyle = o.tint; g.fillRect(0, 0, W, H); g.restore(); }
  if (o.warm) { g.save(); g.globalCompositeOperation = 'soft-light'; g.fillStyle = o.warm; g.fillRect(0, 0, W, H); g.restore(); }
  if (o.rain) { const r = rng(o.rainSeed || 9); g.save(); g.strokeStyle = 'rgba(200,220,255,.35)'; g.lineWidth = 2; for (let i = 0; i < 260; i++) { const x = r() * W, y = r() * H; g.beginPath(); g.moveTo(x, y); g.lineTo(x - 8, y + 46); g.stroke(); } g.restore(); }
  if (o.dust) { const r = rng(21); g.save(); g.globalCompositeOperation = 'lighter'; for (let i = 0; i < 60; i++) { const x = r() * W, y = r() * H * .8; g.globalAlpha = .15 + r() * .35; circ(g, x, y, 1.5 + r() * 3, o.dust); } g.restore(); }
  const v = o.vignette ?? .5; g.fillStyle = radgrad(g, W / 2, H * .45, H * .75, [[0, 'rgba(0,0,0,0)'], [.62, 'rgba(0,0,0,0)'], [1, `rgba(0,0,0,${v})`]]); g.fillRect(0, 0, W, H);
  if (!NOISE) NOISE = tex(256, 256, (n, w, h) => { const d = n.createImageData(w, h); const r = rng(5); for (let i = 0; i < d.data.length; i += 4) { const v = 128 + (r() - .5) * 90; d.data[i] = d.data[i + 1] = d.data[i + 2] = v; d.data[i + 3] = 255; } n.putImageData(d, 0, 0); });
  g.save(); g.globalCompositeOperation = 'overlay'; g.globalAlpha = o.grain ?? .12; g.fillStyle = g.createPattern(NOISE, 'repeat'); g.fillRect(0, 0, W, H); g.restore();
}
