// Per-frame animation for the video: camera moves, breathing, blinks, lip flaps from the voice envelope, phone typing.
import * as THREE from 'three';
import { svgImage, chatScreen, rng } from './world.js';
import { charSVG, CAST } from './chars.js';

// Camera move per shot. Offsets describe the "other end" of the move:
//  dir 'in'  = start at offset, settle on the storyboard framing;  dir 'out' = start on framing, end at offset.
//  dolly: + farther / - nearer (fraction of camera→target distance); dy/tdy: crane (camera/target); tilt: target only;
//  arc: orbit degrees around target; truck: sideways metres; roll: degrees around view axis; fov: degrees.
export const MOVES = {
  '1a': { dy: .55, tdy: .2, dolly: .25 },
  '1b': { dolly: .55, ease: 'snap', snap: .22 },
  '2a': { tilt: -.5, dolly: .12, truck: -.25 },
  '2b': { dolly: .4, dy: .25 },
  '3a': { dolly: .2 },
  '3b': { dolly: -.45 },
  '4a': { arc: -14, dy: 1.0, tdy: .3 },
  '4b': { dolly: .14 },
  '5a': { dy: -.25, tdy: -.55 },
  '5b': { arc: 10 },
  '6a': { roll: 22, dolly: .12 },
  '6b': { dolly: .3 },
  '7a': { dolly: .2, roll: 6 },
  '7b': { dolly: .3, dir: 'out' },
  '8a': { arc: -25 },
  '8b': { dolly: .06 },
  '9a': { dolly: .3 },
  '9b': { dolly: .45, ease: 'snap', snap: .16 },
  '10a': { dolly: .08, shake: [.08, .3, .52, .74] },
  '10b': { arc: -15, dolly: .18, dir: 'out' },
  '11a': { dolly: -.2, dir: 'out' },
  '11b': { arc: 5, dolly: .08 },
  '12a': { dolly: -.3 },
  '12b': { arc: -12 },
  '13a': { dolly: .07 },
  '13b': { arc: -22 },
  '14top': { dolly: .12 },
  '14bot': { dolly: .12 },
};
// Which character lip-syncs to the shot's voice track.
const TALK = { '8b': 0, '9b': 0, '13b': 0 };

const ease = (u, m) => { u = Math.min(1, Math.max(0, u)); if (m.ease === 'snap') { const k = Math.min(1, u / (m.snap || .2)); return 1 - Math.pow(1 - k, 3); } return u * u * (3 - 2 * u); };
const V = (a) => new THREE.Vector3(...a);

function placeCam(ctx, m, u, t) {
  const { cam, base } = ctx; const e = ease(u, m); const s = m.dir === 'out' ? e : 1 - e;
  const p = V(base.p), tg = V(base.t); let off = p.clone().sub(tg); const dist = off.length();
  if (m.arc) off.applyAxisAngle(new THREE.Vector3(0, 1, 0), THREE.MathUtils.degToRad(m.arc * s));
  if (m.dolly) off.multiplyScalar(1 + m.dolly * s);
  const np = tg.clone().add(off), nt = tg.clone();
  if (m.dy) np.y += m.dy * s; if (m.tdy ?? m.dy) nt.y += (m.tdy ?? m.dy) * s; if (m.tilt) nt.y += m.tilt * s;
  if (m.truck) { const side = new THREE.Vector3().crossVectors(off, new THREE.Vector3(0, 1, 0)).normalize().multiplyScalar(m.truck * s); np.add(side); nt.add(side); }
  if (m.shake) for (const k of m.shake) { const dt = u - k; if (dt >= 0 && dt < .06) { const a = (1 - dt / .06) * .012 * dist; np.x += Math.sin(t * 90) * a; np.y += Math.cos(t * 77) * a; } }
  // gentle hand-held drift on every shot
  np.x += Math.sin(t * 1.3) * .004 * dist; np.y += Math.sin(t * 1.7 + 1) * .003 * dist;
  const up = V(base.up);
  if (m.roll) { const ax = nt.clone().sub(np).normalize(); up.applyAxisAngle(ax, THREE.MathUtils.degToRad(m.roll * s)); }
  cam.position.copy(np); cam.up.copy(up); cam.lookAt(nt);
  cam.fov = base.fov + (m.fov || 0) * s; cam.updateProjectionMatrix(); cam.updateMatrixWorld(true);
}

async function texFor(mesh, state) {
  const ud = mesh.userData; ud.cache ||= {};
  if (!ud.cache[state]) {
    const c = ud.c; const spec = typeof c.who === 'string' ? CAST[c.who] : c.who;
    const [b, k] = state.split(':'); const o = { ...(c.o || {}), blink: b === '1', talk: +k };
    const img = await svgImage(charSVG(spec, o)); const t = new THREE.Texture(img); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 8; t.needsUpdate = true; ud.cache[state] = t;
  }
  return ud.cache[state];
}

export async function animate(ctx, t, dur, env, shotId) {
  const id = ctx.id; const u = dur > 0 ? t / dur : 0;
  placeCam(ctx, MOVES[id] || { dolly: .05 }, u, t);
  // characters: breathing, blink, lip flaps
  for (let i = 0; i < ctx.meshes.length; i++) {
    const m = ctx.meshes[i], c = m.userData.c; if (c.flat) continue;
    const ph = i * 1.7; m.scale.y = 1 + .01 * Math.sin(t * 2 * Math.PI / 3.4 + ph); m.scale.x = 1 - .004 * Math.sin(t * 2 * Math.PI / 3.4 + ph);
    const r = rng(17 + i * 31); let blink = false; for (let bt = .6 + r() * 1.5; bt < dur + 4; bt += 2.4 + r() * 2.2) if (t >= bt && t < bt + .13) blink = true;
    let talk = 0; if (TALK[shotId] === i && env) { const f = Math.floor(t * 30); const a = env[Math.min(env.length - 1, f)] || 0; talk = a > .45 ? 1 : a > .15 ? .5 : 0; }
    const state = `${blink ? 1 : 0}:${talk}`;
    if (m.userData.state !== state) { const tx = await texFor(m, state); m.material.map = tx; m.material.emissiveMap = tx; m.material.needsUpdate = true; m.userData.state = state; }
  }
  // phone screen typing (13a): draft grows, then gets struck through
  if (id === '13a' && ctx.phones[0]) {
    const full = 'Ma, sorry po, ipapadala ko na lang ul'; const k = Math.min(full.length, Math.floor(Math.max(0, u - .05) / .6 * full.length)); const strike = u > .75;
    const key = k + (strike ? 's' : ''); const P = ctx.phones[0];
    if (P.key !== key) { P.key = key; P.tex.image = chatScreen('Nanay', [{ who: 'Nanay', text: 'Madamot ka na ngayon? Utang na loob mo yan!' }], { draft: full.slice(0, k) + (u < .75 && (t * 2 | 0) % 2 ? '|' : ''), strike }); P.tex.needsUpdate = true; }
  }
  if (id === '10a') { // notification pops: the chat fills in message by message
    const P = ctx.phones[0]; const msgs = [{ who: 'Jun', text: "Ate, ano 'to?" }, { who: 'Bea', text: 'Ate, paano na tuition ni bunso? 😢' }, { who: 'Miko', text: 'ate 😭😭' }, { who: 'Tita Baby', text: 'Nagbago ka na, Carla.' }];
    const n = 1 + [.3, .52, .74].filter(k => u >= k).length; if (P && P.key !== n) { P.key = n; P.tex.image = chatScreen('PAMILYA 🏠', msgs.slice(0, n)); P.tex.needsUpdate = true; }
  }
}
