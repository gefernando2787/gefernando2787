// Turns a still storyboard shot into frame t (0..1 of the shot, sec = seconds into the shot).
// Camera eases from `from` to the shot's cam; characters breathe, blink, walk; per-shot extras below.
const ease = t => t < .5 ? 2 * t * t : 1 - (-2 * t + 2) ** 2 / 2;
const lerp = (a, b, t) => a + (b - a) * t;
const BLINKABLE = new Set(['neutral', 'smile', 'soft', 'sad', 'worried', 'firm', 'stunned', 'tired', 'hopeful', 'gossip', 'shock', 'angry', 'shout']);

// cam: start camera (partial; missing keys = end value). mv: { charIndex: [dx, dy] } start offset, character travels to its storyboard spot.
// o: option tweens { key: [from, to] }. fn(sh, t, sec): custom changes.
export const ANIM = {
  '1a': { cam: { z: .82, x: 60 } },
  '1b': { cam: {} }, '7a': { cam: {} }, '8a': { cam: {} }, '8c': { cam: {} }, '10a': { cam: {} },
  '1c': { cam: { z: 1.9 } },
  '2a': { cam: { x: 180 } },
  '2b': { cam: { z: 1.35 } },
  '3a': { cam: { y: -1100, z: .85 } },
  '3bTop': { cam: { z: 2.05 } }, '3bBot': { cam: { z: 1.7 } },
  '3c': { cam: { z: .88 } },
  '4a': { cam: { x: 60, z: .56 } },
  '4b': { cam: { z: .78 } },
  '4c': { cam: { y: -620, z: 1.35 } },
  '5a': { cam: { y: -880, z: .72 } },
  '5b': { cam: { z: 1.25 } },
  '6a': { cam: { x: 260 } },
  '6b': { cam: { z: .72, x: 160 } },
  '6c': { cam: { y: -960 } },
  '7b': { cam: { z: .92 } },
  '7c': { cam: { z: 1.95 } },
  '8b': { cam: { z: 1.2 } },
  '9a': { cam: { z: .78 } },
  '9b': { cam: { z: .86 } },
  '9c': { cam: { z: 2.0 } },
  '10b': { cam: { z: 2.0 } },
  '11a': { cam: { x: -620 } },
  '11b': { cam: { z: 1.3 } },
  '11c': { cam: { z: .48, y: -800 }, end: 1 },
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
  return { ...sh, cam, o, chars, rainSeed: 9 + Math.floor(sec * 15) };
}
