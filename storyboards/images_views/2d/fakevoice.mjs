// No recording yet: a made-up mouth track from the text, so the characters talk in time with the captions.
// video_views/clean.py replaces voice.js when the owner's mp3 arrives. Run: node fakevoice.mjs
globalThis.location = { search: '' }; import fs from 'fs';
fs.writeFileSync('voice.js', 'export const DUR = {}; export const VOICE = {}; export const TIPS = null;\n');
const { SHOTS, ORDER } = await import('./shots.js'); const V = {};
for (const id of ORDER) { const s = SHOTS[id]; if (!s.ln) continue; const L = s.ln.replace(/\[[^\]]*\]\s*/g, ''), n = Math.round(s.d * 30), a = .3, b = s.d - .45, v = Array(n).fill(0);
  [...L].forEach((ch, i) => { if (!/[aeiou]/i.test(ch)) return; const c = a + (b - a) * (i + .5) / L.length, h = /[ao]/i.test(ch) ? .85 : .5; for (let k = 0; k < n; k++) { const d = (k / 30 - c) / .085; v[k] = Math.max(v[k], h * Math.exp(-d * d)); } }); V[id] = v.map(x => +x.toFixed(2)); }
fs.writeFileSync('voice.js', '// made by fakevoice.mjs (no recording yet)\nexport const DUR = {}; export const TIPS = null; export const VOICE = ' + JSON.stringify(V) + ';\n');
