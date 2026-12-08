// Turns a still storyboard shot into frame t (0..1 of the shot, sec = seconds into the shot).
// Camera eases from `from` to the shot's cam; characters breathe, blink, walk; per-shot extras below.
const ease = t => t < .5 ? 2 * t * t : 1 - (-2 * t + 2) ** 2 / 2;
const lerp = (a, b, t) => a + (b - a) * t;
const BLINKABLE = new Set(['neutral', 'smile', 'soft', 'sad', 'worried', 'firm', 'stunned', 'tired', 'hopeful', 'gossip', 'shock', 'angry', 'shout']);

// cam: start camera (partial; missing keys = end value). mv: { charIndex: [dx, dy] } start offset, character travels to its storyboard spot.
// o: option tweens { key: [from, to] }. fn(sh, t, sec): custom changes.
export const ANIM = {
  '1b': { cam: { z: 2.05 } },
  '2a': { cam: { x: 260 } }, '2b': { cam: { z: 1.28 } }, '2c': { cam: { x: -220 } }, '2d': { cam: { x: -280 } },
  '2e': { cam: { z: .82 } }, '2f': { cam: { z: 1.5 } },
  '3aTop': { cam: { z: 1.7 } }, '3aBot': { cam: { z: 1.7 } },
  '3c': { cam: { z: 1.05 } }, '3e': { cam: { x: -160, z: 1.1 } }, '3f': { cam: { z: 1.12 } },
  '4a': { cam: { z: 1.45 } }, '4c': { cam: { z: 1.55 } }, '4e': { cam: { z: .98, y: -760 } },
  '5c': { cam: { z: 1.42 } }, '5d': { cam: { x: 160 } }, '5e': { cam: { z: 1.32 } },
  '6a': { cam: { z: 1.04 } }, '6bTop': { cam: { z: 1.8 } }, '6bBot': { cam: { z: 1.7 } }, '6c': { cam: { z: 1.95 } }, '6d': { cam: { z: 1.15 } },
  '6e': { cam: { x: -480 } }, '6f': { cam: { z: 1.82 } },
  '7a': { cam: { x: 220 }, mv: { 1: [-520, 0] } }, '7b': { mv: { 1: [520, 0] } }, '7c': { cam: { z: .8 } }, '7d': { cam: { z: 1.15 } },
  '8a': { cam: { z: 1.48 } }, '8c': { cam: { z: .45, y: -820 }, end: 1 },
};

export function animShot(sh, id, t, sec) {
  const a = ANIM[id] || { cam: { z: (sh.cam?.z ?? 1) * .93 } };
  const e = ease(Math.min(1, Math.max(0, t)));
  const end = { x: 0, y: -420, z: 1, ...(sh.cam || {}) };
  const from = { ...end, ...(a.cam || {}) };
  // 22a pulls back: storyboard cam is the start, ANIM cam is the end
  const cam = a.end ? { x: lerp(end.x, from.x, e), y: lerp(end.y, from.y, e), z: lerp(end.z, from.z, e) }
    : { x: lerp(from.x, end.x, e), y: lerp(from.y, end.y, e), z: lerp(from.z, end.z, e) };
  const o = { ...(sh.o || {}) };
  for (const [k, [p, q]] of Object.entries(a.o || {})) o[k] = lerp(p, q, t);
  const chars = (sh.chars || []).map((c0, i) => {
    const c = { ...c0 };
    const ph = i * 1.7 + (c.x || 0) * .003;
    const m = a.mv && a.mv[i];
    const moving = m && t < .999;
    if (m) { const k = 1 - ease(t); c.x += m[0] * k; c.y += m[1] * k; }
    const gait = c.legs === 'walk' || c.legs === 'run';
    if (gait && moving) { const step = Math.floor(sec * 7.5 + i) % 2; c.legs = step ? c.legs : 'stand'; c.y -= step ? 0 : c.s * .012; }
    else if (gait && !m) { c.legs = Math.floor(sec * 7.5 + i) % 2 ? c.legs : 'stand'; }
    // blink: 3 frames every ~3.2 s
    const bt = (sec + ph) % 3.2;
    if (bt < .1 && BLINKABLE.has(c.ex || 'neutral') && !c.ghost) c.ex = 'closed';
    c._breath = Math.sin((sec + ph) * 2.2) * .012;
    return c;
  });
  // phone UI: slow push (screen space), timed switches and blinking alternates
  let ui = sh.ui;
  if (sh.uiBefore && t < sh.uiBefore.at) ui = sh.uiBefore.ui;
  if (sh.uiBlink && Math.floor(sec / sh.uiBlink.every) % 2) ui = sh.uiBlink.ui;
  if (ui && sh.set === 'bokeh') ui = ui.map(u => ({ ...u, w: u.w * (.94 + .06 * e) }));
  const overlay = sh.overlayAt != null && t < sh.overlayAt ? null : sh.overlay;
  return { ...sh, cam, o, chars, ui, overlay, rainSeed: 9 + Math.floor(sec * 15) };
}
