// Draws one engine set (no characters) into a 1080x1920 canvas: set background, its own props, foreground, tint and lights,
// plus the engine's warm grade, so a thumbnail can use the story's real location as its backdrop.
// most stories use the Lola engine's sets; a story with its own sets/cast (Ang Recitation) loads its engine instead
const KEY_ = new URLSearchParams(location.search).get('s') || '';
const ENG = KEY_.startsWith('ang-recitation') ? '../../images_recitation/2d_916' : KEY_.startsWith('ang-huling-bus') ? '../../images_bus/2d' : '../../images_lola/2d';
const E = await import(ENG + '/gfx.js'); const S = await import(ENG + '/sets.js'); if (ENG.includes('recitation')) await import(ENG + '/shots.js');   // shots.js adds the story's cast
export const { drawChar, glow, CAST } = E; export const SETS = S.SETS;
export function setBG(name, o = {}, cam = {}) {
  const c = document.createElement('canvas'); c.width = E.W; c.height = E.H; const g = c.getContext('2d');
  const cm = { x: 0, y: -420, z: 1, ...cam }; const set = S.SETS[name];
  g.fillStyle = '#000'; g.fillRect(0, 0, E.W, E.H); set.bg(g, cm, o);
  S.withCam(g, cm, 1, () => { const it = set.props ? set.props(g, o) : []; it.sort((a, b) => a.y - b.y); for (const x of it) x.d(); if (set.fg) set.fg(g, cm, o); });
  E.finish(g, { tint: set.tint, vignette: -1, grain: 0 }); if (set.lights) set.lights(g, cm, o);
  return c;
}
