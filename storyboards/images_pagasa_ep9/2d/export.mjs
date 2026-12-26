globalThis.location = { search: '' }; import fs from 'fs';
const { SHOTS, ORDER } = await import('./shots.js'); let t = 0; const out = [];
for (const id of ORDER) { const s = SHOTS[id]; out.push({ id, start: +t.toFixed(3), dur: s.d, sp: s.sp || (s.ln ? 'NARRATOR' : null), ln: s.ln || null, act: s.act, set: s.set, z: s.cam?.z, card: !!s.overlay && !s.ln, quiet: !!s.quiet }); t += s.d; }
fs.writeFileSync(process.argv[2], JSON.stringify({ total: +t.toFixed(3), shots: out }, null, 1)); console.log(ORDER.length, 'shots', t.toFixed(2), 's');
