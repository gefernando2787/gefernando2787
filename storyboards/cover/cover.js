// Facebook cover (1640x624, drawn at 2x): the "LOADING… 68%" cover with the cast of every story peeking in from the corners and sides.
import { drawChar } from '../images_ex/2d/gfx.js';
const W = 1640, H = 624;
// [who, anchor x, anchor y, rotation, depth past the edge (feet), height s, expression, look, pose]
// rot 0 = rising from the bottom edge, PI = hanging from the top, PI/2 = from the left edge, -PI/2 = from the right edge
// ?mobile: everyone inside the strip a phone shows (x 265–1374 of 1640, full height), around the text and bar
const MOBILE = [
  ['carla', 352, 0, Math.PI, 135, 290, 'happy', -.3, 'touchUp'], ['pao', 492, 0, Math.PI, 150, 300, 'wacky', -.5, 'touchUp'],
  ['migo', 820, 0, Math.PI, 95, 230, 'happy', 0, 'touchUp'],
  ['jana', 1148, 0, Math.PI, 145, 290, 'happy', .5, 'touchUp'], ['migs', 1282, 0, Math.PI, 135, 300, 'shock', .3, 'touchUp'],
  ['ellaG', 352, H, 0, 150, 290, 'happy', .4, 'touchUp'], ['mark', 492, H, 0, 170, 305, 'gossip', .5, 'touchUp'],
  ['jessa', 760, H, 0, 150, 285, 'smile', 0, 'touchUp'],
  ['jm', 1148, H, 0, 165, 305, 'happy', -.5, 'touchUp'], ['trish', 1285, H, 0, 145, 290, 'wacky', -.3, 'touchUp'],
];
const PEEK = [
  ['carla', 95, 0, Math.PI, 140, 320, 'happy', -.3, 'touchUp'], ['pao', 255, 0, Math.PI, 165, 330, 'wacky', -.5, 'touchUp'],
  ['jana', 1385, 0, Math.PI, 160, 320, 'happy', .5, 'touchUp'], ['migs', 1545, 0, Math.PI, 140, 330, 'shock', .3, 'touchUp'],
  ['ellaG', 95, H, 0, 165, 320, 'happy', .4, 'touchUp'], ['mark', 255, H, 0, 190, 340, 'gossip', .5, 'touchUp'],
  ['jm', 1385, H, 0, 185, 340, 'happy', -.5, 'touchUp'], ['trish', 1545, H, 0, 160, 320, 'wacky', -.3, 'touchUp'],
  ['jessa', 0, 312, Math.PI / 2, 165, 310, 'smile', .2, 'touchUp'], ['migo', W, 312, -Math.PI / 2, 110, 250, 'happy', -.2, 'touchUp'],
];
(async () => {
  const g = document.getElementById('c').getContext('2d'); g.scale(2, 2);
  const img = new Image(); img.src = 'fb_cover_loader.png'; await img.decode(); g.drawImage(img, 0, 0, W, H);
  for (const [who, x, y, rot, depth, s, ex, look, pose] of (new URLSearchParams(location.search).has('mobile') ? MOBILE : PEEK)) {
    g.save(); g.translate(x, y); g.rotate(rot); drawChar(g, { who, x: 0, y: depth, s, ex, look, pose, shadow: false }); g.restore();
  }
  window.DONE = true;
})().catch(e => { document.title = 'ERR ' + e.message; window.DONE = 'err'; });
