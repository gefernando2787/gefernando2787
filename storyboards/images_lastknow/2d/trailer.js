// THE LAST TO KNOW · 3-minute trailer. Cut from the film's own shots (film.js) plus text cards. No voices yet: lines run as subtitles; the mouths already move to the planned timing.
// Nothing after the last door is shown, and the word "Doc" is left out of the subtitles.
import { BY, frame as film } from './film.js';
import { V, ss, sin } from './moves.js';
import { W, H, rect, text, ui, radgrad, rng, circ } from './stage.js';
const L = [], S = (id, o = {}) => { const s = BY[id]; if (!s) throw new Error(id); const ln = o.mute ? null : o.ln ?? s.ln, sp = s.sp, end = s.at + s.len, from = +(o.from ?? (ln ? Math.max(0, s.at - .35) : 0)).toFixed(3), d = +(o.d ?? (ln ? Math.min(s.d - from, end - from + (o.pad ?? .45)) : s.d - from)).toFixed(2); L.push({ id: o.k || 't' + id, src: id, from, d, ln, sp, at: o.at ?? +Math.max(.1, s.at - from).toFixed(3), len: o.len ?? s.len, fi: o.fi, fo: o.fo }); };
const T = (id, a, b, d = 2.2, o = {}) => L.push({ id, d, card: (g, t) => { g.fillStyle = radgrad(g, W / 2, H / 2, Math.max(W, H) * .6, [[0, o.c || '#14202f'], [1, '#020306']]); g.fillRect(0, 0, W, H); const r = rng(4); for (let i = 0; i < 40; i++) circ(g, (r() * W + t * 14 * (i % 3 + 1)) % W, (r() * H - t * 22 + H) % H, 1 + r() * 2.5, 'rgba(180,215,255,.25)');
  const k = ss(t, .05, .45) * (1 - ss(t, d - .3, d - .02)), z = 1 + .07 * t / d; g.save(); g.globalAlpha = k; g.translate(W / 2, H * .48); g.scale(z, z); g.shadowColor = o.gl || '#7fd8ff'; g.shadowBlur = 34; const sz = V ? 84 : 112, q = [].concat(V && o.v ? o.v : a); q.forEach((s, i) => text(g, s, 0, (i - (q.length - 1) / 2) * sz * 1.25 - (b ? 50 : 0), sz, '#fff', { w: 700, font: 'Cinzel' })); if (b) { g.shadowBlur = 0; g.globalAlpha = k * ss(t, .5, .9); ui(g, b, 0, q.length * sz * .62 + 24, V ? 44 : 50, '#ffb35c', { w: 400 }); } g.restore(); } });
// HOOK
S('1a', { from: .9, d: 4.7 }); S('1b'); S('1d'); S('1f', { pad: .6 }); S('1g', { from: .5, d: 3 }); S('1h', { d: 1.6 }); S('1i', { from: .3, d: 1.8 }); S('1j', { pad: .7 }); S('1k', { pad: .7 });
// THE TEAM
T('c1', ['MAY KAPANGYARIHAN', 'SILA'], null, 2.1, { v: ['MAY', 'KAPANGYARIHAN', 'SILA'] }); S('2d'); S('2f', { len: 3.6, pad: -2, ln: '[inner voice, impressed] Si Dodong. Hindi nasasaktan.' }); S('2h', { ln: '[inner voice] Si Lola Chayong. Nakakausap ang patay.', len: 3.1, pad: -1.5 }); S('2i'); S('2j', { d: 1.25 }); S('2k', { pad: .3 }); S('2p', { d: 1.4 }); S('2p2', { d: 1.5 });
// THE CHAIR, THE ERASER
S('2q', { from: .6 }); S('2r', { from: .2, d: 2.2 }); S('2s'); T('c2', ['MAY KALABAN SILA'], null, 2, { v: ['MAY KALABAN', 'SILA'], c: '#30121a', gl: '#ff5a5a' }); S('3a'); S('3b', { from: .2, d: 2.2 }); S('3d'); S('4p', { pad: .6 }); S('4t', { pad: 1 }); S('3j'); S('3k', { ln: '[breathless] May batang masasaktan. … Six-oh-six.', len: 3.1, pad: -1.4 });
// WHO KNOWS?
T('c3', ['AT MAY HINDI SILA', 'SINASABI'], null, 2.2, { v: ['AT MAY', 'HINDI SILA', 'SINASABI'] }); S('4a2', { d: 1.6 }); S('4d', { ln: '[muffled, sad] Alam na po ng lahat. … Siya na lang ang hindi.', pad: .7 }); S('4f', { from: .4, d: 3 }); S('4h'); S('4k', { pad: .6 });
// THE BATTLE
S('4X2'); S('4X3'); S('4X4', { pad: .7 }); S('4X5', { pad: .25 }); S('4X6', { pad: .2 }); S('4X7', { pad: .4 }); S('4X8', { pad: .4 }); S('4X9', { d: 1.7 }); S('4X10', { from: .3, pad: .4 }); S('4X11'); S('4X12'); S('4X13', { d: 1.6 }); S('4X14', { pad: .35 }); S('4X16', { d: 1.7 }); S('4X17', { pad: .7 }); S('4X18', { pad: .3 }); S('4X19'); T('bk', [''], null, 1.1);
// THE LAST DOOR
S('6b2', { d: 1.7 }); S('6o'); S('7d', { d: 3.4 }); L.push({ id: 'wh', d: .5, card: (g, t) => { g.fillStyle = `rgb(${[255, 255, 255].map(v => Math.round(v * (1 - ss(t, .25, .5)))).join()})`; g.fillRect(0, 0, W, H); } }); S('1l', { k: 'title', d: 4 });
// AFTER THE TITLE
S('6P1', { ln: '[steady] Anong oras na, Elias?', from: 3.85, at: .5, len: 1.5, d: 2.4 }); S('6P2', { pad: .7 }); S('6P3', { ln: '[soft] At kahapon?', len: 1, pad: .1, d: 1.9 }); L.push({ id: 'last', src: '3n', from: .3, d: 2, at: 0, len: 0 }); T('soon', ['MALAPIT NA'], 'Drama. Mystery. Animation.', 3);
let a = 0; for (const s of L) { s.start = +a.toFixed(3); s.d = Math.round(s.d * 30) / 30; a += s.d; } export const CUT = L, TOTAL = a; const B = Object.fromEntries(L.map(s => [s.id, s]));
export const SH = L.map(s => ({ id: s.id, src: s.src || null, dur: s.d, start: s.start, sp: s.sp || null, ln: s.ln || null, at: s.at || 0, len: s.len || 0 }));
export function frame(g, id, i, fps = 60) { const s = B[id], t = i / fps; g.setTransform(1, 0, 0, 1, 0, 0); g.globalAlpha = 1; g.filter = 'none'; g.globalCompositeOperation = 'source-over'; if (s.card) s.card(g, t, s.d); else film(g, s.src, i + Math.round(s.from * fps), fps); }
