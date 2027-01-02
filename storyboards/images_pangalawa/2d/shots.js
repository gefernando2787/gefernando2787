// Shot list for "Ang Pangalawang Pamilya" (4:00, 9:16). Each shot: set + set options (o), camera
// {x, y, z}, characters (x, y = feet, s = height px), optional phone UI / overlays / extras.
import { W, H, INK, SCREENS, drawChar, drawToyTruck, circ, ell, rect, line, curve, text, glow, lingrad, radgrad, poly } from './gfx.js';
import { withCam, backHead } from './sets.js';

const SIT = 0;
// round comic inset (e.g. the cracked phone), screen space
const inset = (x, y, r, draw) => (g) => { g.save(); g.shadowColor = 'rgba(0,0,0,.5)'; g.shadowBlur = 30; circ(g, x, y, r + 10, '#fbfbf7'); g.restore(); g.save(); g.beginPath(); g.arc(x, y, r, 0, Math.PI * 2); g.clip(); draw(g, x, y, r); g.restore(); circ(g, x, y, r, null, INK, 10); };
const crackedPhone = (g, x, y, r) => { g.fillStyle = '#e9eef2'; g.fillRect(x - r, y - r, r * 2, r * 2); g.save(); g.translate(x, y); g.rotate(-.25); rect(g, -90, -170, 180, 340, '#141414', INK, 6, 24); rect(g, -78, -150, 156, 300, '#24324a', null, 0, 12); g.strokeStyle = 'rgba(255,255,255,.8)'; g.lineWidth = 3; for (const a of [.2, 1.1, 2.2, 3.3, 4.4, 5.5]) { g.beginPath(); g.moveTo(30, -80); g.lineTo(30 + Math.cos(a) * 70, -80 + Math.sin(a) * 70); g.lineTo(30 + Math.cos(a + .3) * 130, -80 + Math.sin(a + .3) * 130); g.stroke(); } text(g, '11:42', 0, 40, 40, '#fff', { w: 800 }); g.restore(); };
// translucent memory layer (sepia ghost), drawn in world space
const ghost = (c) => (g) => { g.save(); g.filter = 'sepia(1) brightness(1.15)'; drawChar(g, { ...c, shadow: false, alpha: c.alpha ?? .35 }); g.restore(); };
const fallingRosary = (x, y) => (g) => { for (let i = 0; i < 14; i++) circ(g, x + Math.sin(i * .6) * 30 + i * 4, y + i * 10, 6, '#6b3a1e'); line(g, x + 60, y + 140, x + 60, y + 176, '#d4ac0d', 6); line(g, x + 48, y + 152, x + 72, y + 152, '#d4ac0d', 6); for (const dx of [-30, 0, 40]) line(g, x + dx, y - 40, x + dx - 6, y - 70, 'rgba(255,255,255,.7)', 4); };
const aisleWalk = { who: 'lorna', ex: 'sad', legs: 'walk', pose: 'relaxed' };

export const SHOTS = {
  // ---------- SEQ 1 · HOOK ----------
  '1a': { set: 'burolExt', o: { moonY: -1080 }, cam: { x: 60, y: -230, z: .7 }, chars: [
    { who: 'nanay', x: -200, y: 420, s: 470, ex: 'closedSad', pose: 'pray', legs: 'sit' }, { who: 'kim', x: -400, y: 420, s: 450, ex: 'sad', legs: 'sit', pose: 'hold' },
    { who: 'paolo', x: 240, y: 640, s: 520, ex: 'firm', legs: 'sit', look: -1 }, { who: 'mourner2', x: 600, y: 420, s: 460, ex: 'sad', legs: 'sit' },
    { who: 'tita', x: -960, y: 700, s: 560, ex: 'gossip', pose: 'fan', hold: 'fan' }, { who: 'neighbor1', x: -560, y: 720, s: 560, ex: 'smile', pose: 'hold' },
    { who: 'mourner3', x: 560, y: 760, s: 560, ex: 'neutral', pose: 'cupR', hold: 'cup' }, { who: 'mara', x: 900, y: 780, s: 560, ex: 'tired', pose: 'cupR', hold: 'cup', look: -1 } ] },
  '1b': { set: 'burolRev', o: { chairs: false, tables: false, heads: [[-330, 520, 1.5], [400, 560, 1.7, '#9b968f']] }, cam: { x: 0, y: -280, z: 1.05 }, chars: [
    { who: 'lorna', x: -90, y: 40, s: 560, ex: 'sad', pose: 'relaxed', look: .3 }, { who: 'ella', x: 140, y: 60, s: 420, ex: 'worried', pose: 'hold', hold: 'truck' } ] },
  '1c': { split: ['1cTop', '1cBot'] },
  '1cTop': { set: 'burolExt', o: {}, cam: { x: 330, y: 300, z: 2.5 }, chars: [{ who: 'mara', x: 300, y: 700, s: 560, ex: 'shock', pose: 'dropCup', hold: 'cupFall', look: -.5 }] },
  '1cBot': { set: 'burolRev', o: { chairs: false, tables: false }, cam: { x: 140, y: -230, z: 3.0 }, chars: [{ who: 'ella', x: 140, y: 60, s: 420, ex: 'worried', pose: 'hold', hold: 'truck', look: .5 }] },

  // ---------- SEQ 2 · SI MARA AT SI TATAY ----------
  '2a': { set: 'burolExt', o: {}, cam: { x: 60, y: 120, z: 1.45 }, chars: [
    { who: 'mara', x: 30, y: 560, s: 560, ex: 'tired', pose: 'give', hold: 'cup', look: -1 }, { who: 'tita', x: -160, y: 640, s: 560, ex: 'gossip', legs: 'sit', pose: 'fan', hold: 'fan', look: 1 },
    { who: 'paolo', x: 200, y: 420, s: 500, ex: 'firm', legs: 'sit' }, { who: 'kim', x: 400, y: 420, s: 470, ex: 'sad', legs: 'sit', pose: 'phoneFace', hold: 'phone2' } ] },
  '2b': { set: 'burolExt', o: { rows: [[420, .9]], tables: false }, cam: { x: -160, y: 20, z: 1.6 }, chars: [
    { who: 'nanay', x: -200, y: 420, s: 480, ex: 'tired', bags: true, legs: 'sit', pose: 'hold', hold: 'rosary' }, { who: 'kim', x: -400, y: 420, s: 460, ex: 'cry', legs: 'sit', pose: 'hug' },
    { who: 'paolo', x: 200, y: 420, s: 500, ex: 'firm', legs: 'sit', look: -1 } ] },
  '3a': { set: 'highway', o: { truckX: 150 }, cam: { x: 40, y: -120, z: .78 } },
  '3b': { set: 'cab', o: { wheelX: 180 }, cam: { x: 40, y: -860, z: 1.0 }, chars: [{ who: 'tatay', x: 120, y: 300, s: 1250, ex: 'smile', pose: 'wheel', look: -.6 }] },
  '4a': { set: 'yard', o: { truck: true }, sepia: true, cam: { x: -160, y: -260, z: .95 }, chars: [
    { who: 'tatayYoung', x: -430, y: 320, s: 640, ex: 'happy', pose: 'hold', hold: 'bilao', legs: 'walk' }, { who: 'maraKid', x: 220, y: 380, s: 440, ex: 'happy', pose: 'waveBoth', legs: 'run' },
    { who: { body: '#c0603f', bottom: '#c0603f', pattern: 'floral', hair: 'bun', hairCol: '#1e1a1a', glasses: '#9a7b3c' }, x: -900, y: 80, s: 560, ex: 'smile', pose: 'wave' } ] },
  '4b': { set: 'yard', o: {}, sepia: true, cam: { x: 720, y: -260, z: 1.55 }, chars: [
    { who: 'tatayYoung', x: 600, y: 40, s: 620, ex: 'smile', legs: 'sit', pose: 'pat', look: 1 }, { who: 'maraKid', x: 900, y: 120, s: 430, ex: 'happy', pose: 'hold', hold: 'truck', look: -1 } ],
    dust: '#fff2c0' },

  // ---------- SEQ 3 · ANG TAWAG ----------
  '5a': { set: 'office', o: {}, cam: { x: 220, y: -380, z: 1.0 }, chars: [
    { who: 'maraOffice', x: 520, y: 560, s: 900, ex: 'neutral', pose: 'phoneFace', hold: 'phone2', look: -.5 }, { who: 'cowork', x: -520, y: 120, s: 560, ex: 'neutral', pose: 'hold' } ],
    ui: [{ x: 290, y: 720, w: 340, rot: -.06, screen: SCREENS.incoming('PROVINCIAL HOSPITAL', 'Tumatawag…') }] },
  '5b': { set: 'office', o: {}, cam: { x: 420, y: -170, z: 2.1 }, chars: [
    { who: 'cowork', x: 0, y: 120, s: 560, ex: 'worried', look: 1 }, { who: 'maraOffice', x: 460, y: 330, s: 640, ex: 'shock', pose: 'phoneEar', hold: 'phone' } ] },
  '6a': { set: 'hospital', o: {}, cam: { x: -60, y: -470, z: 1.15 }, chars: [
    { who: 'nurse', x: -380, y: 300, s: 600, ex: 'sad', pose: 'handChest', look: 1 }, { who: 'maraOffice', x: 200, y: 330, s: 640, ex: 'stunned', pose: 'hold', hold: 'bag', look: -.4 } ],
    overlay: inset(800, 470, 190, crackedPhone) },

  // ---------- SEQ 4 · ANG PAGDATING ----------
  '7a': { set: 'burolExt', o: {}, cam: { x: -120, y: -150, z: .72 }, chars: [
    { who: 'neighbor1', x: -900, y: 540, s: 560, ex: 'happy', pose: 'hold' }, { who: 'neighbor3', x: -620, y: 540, s: 540, ex: 'smile', pose: 'cupR', hold: 'cup' }, { who: 'driver2', x: -1080, y: 600, s: 560, ex: 'gossip', pose: 'hold' },
    { who: 'tita', x: -400, y: 640, s: 560, ex: 'gossip', legs: 'sit', pose: 'fan', hold: 'fan', look: -1 }, { who: 'nanay', x: -200, y: 420, s: 470, ex: 'closedSad', legs: 'sit', pose: 'hold', hold: 'rosary' },
    { who: 'kim', x: -400, y: 420, s: 450, ex: 'sad', legs: 'sit', pose: 'phoneFace', hold: 'phone2' }, { who: 'paolo', x: 200, y: 420, s: 500, ex: 'neutral', legs: 'sit' }, { who: 'mourner1', x: 440, y: 640, s: 520, ex: 'smile', legs: 'sit', look: 1 },
    { who: 'mourner2', x: 640, y: 640, s: 500, ex: 'neutral', legs: 'sit', look: -1 }, { who: 'mara', x: 860, y: 640, s: 560, ex: 'tired', pose: 'cupR', hold: 'cup' }, { who: 'kidBoy', x: 1040, y: 760, s: 380, ex: 'happy', pose: 'waveBoth', legs: 'run' } ] },
  '7b': { set: 'burolRev', o: { chairs: false, heads: [[-560, 520, 1.5], [-120, 600, 1.7, '#4a2c1c'], [500, 560, 1.6, '#9b968f']] }, cam: { x: 0, y: -260, z: .95 }, chars: [
    { who: 'lorna', x: -70, y: 0, s: 540, ex: 'sad', pose: 'relaxed' }, { who: 'ella', x: 150, y: 20, s: 410, ex: 'worried', pose: 'hold', hold: 'truck' } ] },
  '8a': { set: 'burolRev', o: {}, cam: { x: 0, y: 40, z: .95 }, chars: [
    { ...aisleWalk, x: -40, y: 640, s: 580 }, { who: 'ella', x: 110, y: 660, s: 430, ex: 'worried', legs: 'walk', pose: 'hold', hold: 'truck' },
    { who: 'tita', x: -420, y: 560, s: 560, ex: 'shock', legs: 'sit', look: 1, pose: 'fan', hold: 'fan', noTicks: true }, { who: 'neighbor3', x: -630, y: 560, s: 540, ex: 'gossip', legs: 'sit', look: 1 },
    { who: 'mourner1', x: 420, y: 560, s: 540, ex: 'stunned', legs: 'sit', look: -1 }, { who: 'mourner3', x: 630, y: 560, s: 540, ex: 'stunned', legs: 'sit', look: -1 },
    { who: 'neighbor1', x: -420, y: 820, s: 600, ex: 'stunned', legs: 'sit', look: 1 }, { who: 'driver2', x: 420, y: 820, s: 600, ex: 'gossip', legs: 'sit', look: -1 },
    { who: 'neighbor2', x: -630, y: 300, s: 500, ex: 'stunned', legs: 'sit', look: 1 }, { who: 'mourner2', x: 630, y: 300, s: 500, ex: 'stunned', legs: 'sit', look: -1 } ] },
  '8b': { set: 'burolExt', o: { chairs: false, tables: false }, cam: { x: 20, y: -170, z: 1.65 }, chars: [
    { who: 'lorna', x: -180, y: 200, s: 580, ex: 'sob', legs: 'kneel', pose: 'pray' }, { who: 'ella', x: 170, y: 170, s: 430, ex: 'cry', pose: 'touchUp' } ] },
  '9a': { set: 'burolExt', o: { rows: [[420, .9]], tables: false }, cam: { x: -280, y: 120, z: 1.8 }, chars: [
    { who: 'nanay', x: -200, y: 420, s: 480, ex: 'stunned', legs: 'sit', pose: 'shrug' }, { who: 'kim', x: -400, y: 420, s: 460, ex: 'shock', legs: 'sit', pose: 'handsMouth', noTicks: true },
    { who: 'tita', x: -620, y: 680, s: 580, ex: 'shock', pose: 'fan', hold: 'fan' } ],
    extra: fallingRosary(-150, 300) },
  '9b': { set: 'burolExt', o: {}, cam: { x: 0, y: -260, z: .7 }, chars: [
    { who: 'lorna', x: -180, y: 200, s: 580, ex: 'sob', legs: 'kneel', pose: 'pray' }, { who: 'ella', x: 170, y: 170, s: 430, ex: 'cry', pose: 'touchUp' },
    { who: 'nanay', x: -400, y: 420, s: 470, ex: 'stunned', legs: 'sit', pose: 'down' }, { who: 'kim', x: -600, y: 420, s: 450, ex: 'stunned', legs: 'sit', pose: 'handsMouth' },
    { who: 'paolo', x: 400, y: 420, s: 500, ex: 'stunned', legs: 'sit' }, { who: 'tita', x: -760, y: 640, s: 560, ex: 'stunned', legs: 'sit', pose: 'fan', hold: 'fan' },
    { who: 'mourner1', x: 640, y: 640, s: 520, ex: 'stunned', legs: 'sit' }, { who: 'mara', x: 920, y: 760, s: 560, ex: 'stunned', pose: 'down' } ] },

  // ---------- SEQ 5 · ANG KOMPRONTASYON ----------
  '10a': { set: 'burolExt', o: { fallen: '420:2' }, cam: { x: 280, y: 60, z: 1.6 }, chars: [
    { who: 'paolo', x: 330, y: 470, s: 560, ex: 'shout', pose: 'pointAngry', flip: true }, { who: 'kim', x: 640, y: 420, s: 460, ex: 'worried', legs: 'sit', pose: 'reach', flip: true, look: -1 } ] },
  '10b': { set: 'street', o: { gateOpen: .8, lampX: -300 }, cam: { x: 620, y: -300, z: 1.0 }, chars: [
    { who: 'mara', x: 540, y: 330, s: 600, ex: 'firm', legs: 'walk', pose: 'pull', look: .6 }, { who: 'lorna', x: 870, y: 260, s: 570, ex: 'worried', legs: 'walk', pose: 'reach', flip: true }, { who: 'ella', x: 1100, y: 230, s: 420, ex: 'cry', legs: 'walk', pose: 'hold', hold: 'truck' } ] },
  '11a': { set: 'street', o: { gate: false, lampX: -80, trike: false }, cam: { x: 70, y: -100, z: 1.15 }, chars: [
    { who: 'mara', x: -230, y: 420, s: 600, ex: 'firm', look: 1 }, { who: 'lorna', x: 230, y: 420, s: 580, ex: 'sad', pose: 'handChest', look: -1 }, { who: 'ella', x: 440, y: 450, s: 430, ex: 'worried', pose: 'hold', hold: 'truck', look: -1 } ] },
  '11b': { set: 'street', o: { gate: false, lampX: -80, trike: false }, cam: { x: -200, y: 20, z: 2.4 }, chars: [{ who: 'mara', x: -230, y: 420, s: 600, ex: 'stunned', look: .4 }],
    under: ghost({ who: 'tatay', x: 40, y: 330, s: 560, ex: 'smile', legs: 'walk', pose: 'wave', alpha: .3 }),
    lights: (g) => { glow(g, -230, -260, 420, '#ffe8b0', .25); } },
  '12a': { set: 'street', o: { gateOpen: .8, lampX: -300 }, cam: { x: 640, y: -260, z: .85 }, chars: [
    { who: 'nanay', x: 1000, y: 60, s: 560, ex: 'angry', fx: ['tear1'], pose: 'point', flip: true }, { who: 'kim', x: 1250, y: 40, s: 480, ex: 'cry', pose: 'handsMouth' },
    { who: 'lorna', x: 260, y: 460, s: 600, ex: 'cry', legs: 'walk', pose: 'hold' }, { who: 'ella', x: 500, y: 470, s: 440, ex: 'cry', legs: 'walk', pose: 'hold', hold: 'truck', look: 1 } ] },

  // ---------- SEQ 6 · ANG BULUNGAN ----------
  '13a': { set: 'store', o: {}, cam: { x: -560, y: -500, z: .95 }, chars: [
    { who: 'tita', x: -1280, y: -60, s: 600, ex: 'gossip', legs: 'sit', pose: 'fan', hold: 'fan', look: 1 }, { who: 'neighbor2', x: -980, y: -60, s: 580, ex: 'gossip', legs: 'sit', pose: 'handMouth', look: -1 },
    { who: 'neighbor3', x: -680, y: -60, s: 560, ex: 'shock', legs: 'sit', look: -1, noTicks: true }, { who: 'neighbor1', x: -300, y: 200, s: 620, ex: 'gossip', pose: 'cupR', hold: 'cup', look: -1 } ] },
  '13b': { set: 'bokeh', o: { seed: 4 }, cam: {}, ui: [{ x: 540, y: 960, w: 620, rot: .03, screen: SCREENS.chat('PAMILYA REYES 🏠', [
    { who: 'Paolo', text: "Wag nating papasukin 'yung mag-ina sa libing.", av: '#2b2b30' }, { who: 'Tita Baby', text: 'Tama! Nakakahiya sa mga bisita.', av: '#d0428a' },
    { who: 'Kim', text: 'Ate, ano gagawin natin? 😢', av: '#7ec8f0' }, { who: 'Paolo', text: 'Ate??', av: '#2b2b30' }, { meta: 'Seen by Mara', me: true } ], { typing: true }) }] },
  '14a': { set: 'sala', o: { bag: true }, cam: { x: 0, y: -380, z: .78 }, chars: [
    { who: 'nanay', x: -260, y: -220, s: 600, ex: 'sad', legs: 'sit', look: 1 }, { who: 'kim', x: 60, y: -220, s: 540, ex: 'cry', legs: 'sit', look: -1 },
    { who: 'tita', x: -560, y: 380, s: 620, ex: 'gossip', pose: 'fan', hold: 'fan', look: 1 }, { who: 'paolo', x: 560, y: 400, s: 660, ex: 'firm', pose: 'fists', look: -1 },
    { who: 'mara', x: 0, y: 640, s: 720, ex: 'worried' } ] },

  // ---------- SEQ 7 · ANG CELLPHONE ----------
  '15a': { set: 'bedroom', o: {}, cam: { x: -480, y: -330, z: 1.25 }, chars: [{ who: 'maraHome', x: -450, y: 80, s: 640, ex: 'tired', legs: 'sit', pose: 'phoneFace', hold: 'phone2' }],
    extra: (g) => { g.save(); g.globalAlpha = .85; rect(g, -980, -330, 220, 240, 'rgba(225,235,240,.85)', INK, 4, 20); g.restore(); text(g, 'PATIENT BELONGINGS', -870, -230, 16, '#c0392b', { w: 900 }); rect(g, -930, -190, 100, 60, '#6b4a2b', INK, 3, 4); },
    lights: (g) => glow(g, -450, -280, 260, '#9fd0ff', .45) },
  '15b': { set: 'bokeh', o: { seed: 8, stops: [[0, '#0a0f22'], [1, '#141a30']] }, cam: {}, ui: [{ x: 540, y: 960, w: 640, rot: -.03, crack: true, screen: SCREENS.callLog([
    { name: 'Ella 💛', sub: 'Outgoing · 14 min', time: '11:42 PM', av: '#f2d6e0' }, { name: 'Cora (Misis)', sub: 'Incoming · 3 min', time: '7:05 PM', av: '#9b968f' },
    { name: 'Boss Dante RDS', sub: 'Outgoing · 1 min', time: '5:30 PM', av: '#2f6fd6' }, { name: 'Panganay ko 💪', sub: 'Hindi sinagot ×2', time: 'Sabado', av: '#e8b13c', missed: true },
    { name: 'Lorna', sub: 'Incoming · 6 min', time: 'Sabado', av: '#3b3a44' }, { name: 'Paolo', sub: 'Outgoing · 2 min', time: 'Biyernes', av: '#2b2b30' } ], 0) }] },
  '16a': { set: 'bokeh', o: { seed: 11, cols: ['#ffcf7a', '#ff9f80', '#ffd6a0'] }, cam: {}, ui: [{ x: 540, y: 960, w: 640, rot: .02, crack: true, screen: SCREENS.draft('Panganay ko 💪', 'Anak, patawarin mo si Tatay.\nMay kapatid ka. Ella ang pangalan niya, siyam na taon na.\nIkaw ang matapang… ikaw na sana ang bahala sa kanya, kung wala na ako.', { date: 'Na-save: Marso 2023' }) }] },
  '16b': { set: 'bedroom', o: {}, cam: { x: -420, y: -320, z: 1.9 }, chars: [{ who: 'maraHome', x: -450, y: 80, s: 640, ex: 'sob', legs: 'sit', pose: 'hug', hold: 'phone2' }],
    under: ghost({ who: 'tatay', x: -90, y: 40, s: 700, ex: 'soft', pose: 'pat', flip: true, look: 1, alpha: .32 }), lights: (g) => glow(g, -300, -500, 500, '#ffd6a0', .3) },

  // ---------- SEQ 8 · SI ELLA ----------
  '17a': { set: 'paupahan', o: {}, cam: { x: -60, y: -420, z: .92 }, chars: [
    { who: 'mara', x: -480, y: 360, s: 640, ex: 'firm', legs: 'walk', pose: 'relaxed', look: 1 }, { who: 'lorna', x: 250, y: 40, s: 560, ex: 'stunned', pose: 'handChest', look: -1 } ] },
  '17b': { set: 'ellaRoom', o: { refOpen: true, refX: 160 }, cam: { x: -360, y: -560, z: .8 }, chars: [
    { who: 'mara', x: -420, y: 330, s: 680, ex: 'cry', pose: 'handMouth', look: 1 }, { who: 'lorna', x: -780, y: 260, s: 620, ex: 'sad', pose: 'hold', look: 1 } ] },
  '18a': { set: 'ellaRoom', o: { refX: 160 }, cam: { x: -920, y: -150, z: 2.1 }, chars: [{ who: 'ella', x: -950, y: 160, s: 480, ex: 'cry', pose: 'hold', hold: 'truck', look: .4 }] },
  '18b': { set: 'ellaRoom', o: { refX: 160 }, cam: { x: -120, y: -230, z: 1.55 }, chars: [
    { who: 'mara', x: -330, y: 260, s: 680, ex: 'soft', legs: 'kneel', pose: 'give', hold: 'truckR', look: 1, fx: ['tear1'] }, { who: 'ella', x: 120, y: 230, s: 480, ex: 'hopeful', pose: 'hold', hold: 'truck', look: -1 } ] },

  // ---------- SEQ 9 · ANG LIHIM NI NANAY ----------
  '19a': { set: 'sala', o: { bag: false, envelope: true, hh: 9, mm: 40 }, cam: { x: 200, y: -330, z: .95 }, chars: [
    { who: 'nanayHome', x: -150, y: -220, s: 620, ex: 'sad', legs: 'sit', look: .6 }, { who: 'mara', x: 560, y: 420, s: 680, ex: 'stunned', look: -1 } ] },
  '19b': { set: 'sala', o: { bag: false, envelope: true, hh: 9, mm: 42 }, cam: { x: -200, y: -470, z: 2.1 }, chars: [
    { who: 'nanayHome', x: -150, y: -220, s: 620, ex: 'sob', legs: 'sit' }, { who: 'mara', x: 230, y: 420, s: 700, ex: 'cry', pose: 'pat', flip: true, look: -1 } ] },

  // ---------- SEQ 10 · ANG LIBING ----------
  '20a': { set: 'cemetery', o: { casket: true, gateX: -1700 }, cam: { x: -620, y: -420, z: .62 }, chars: [
    { who: 'lorna', x: -1820, y: 120, s: 600, ex: 'sad', pose: 'relaxed' }, { who: 'ella', x: -1600, y: 140, s: 440, ex: 'sad', pose: 'hold', hold: 'truck' },
    { who: 'nanay', x: 100, y: 200, s: 560, ex: 'closedSad', pose: 'holdUmb', hold: 'umbrella' }, { who: 'paolo', x: 400, y: 220, s: 600, ex: 'firm' }, { who: 'kim', x: 640, y: 230, s: 520, ex: 'cry', pose: 'flower', hold: 'flower' },
    { who: 'tita', x: -200, y: 260, s: 580, ex: 'gossip', pose: 'fan', hold: 'fan', look: -1 }, { who: 'mara', x: -560, y: 300, s: 600, ex: 'firm', look: -1 }, { who: 'mourner1', x: 900, y: 240, s: 560, ex: 'sad' }, { who: 'mourner2', x: 1150, y: 230, s: 540, ex: 'sad', pose: 'holdUmb', hold: 'umbrella' } ] },
  '20b': { set: 'cemetery', o: { casket: true, gateX: -1700 }, cam: { x: -1150, y: -330, z: .95 }, chars: [
    { who: 'mara', x: -1180, y: 380, s: 640, ex: 'firm', legs: 'walk', pose: 'pull', look: .5 }, { who: 'ella', x: -820, y: 400, s: 450, ex: 'hopeful', legs: 'walk', pose: 'reach', flip: true, hold: 'truck' },
    { who: 'lorna', x: -1640, y: 160, s: 580, ex: 'cry', pose: 'handChest' }, { who: 'tita', x: -380, y: 280, s: 600, ex: 'shock', pose: 'fan', hold: 'fan', look: -1 } ] },
  '21a': { set: 'cemetery', o: { casket: true, nitsoX: 200 }, cam: { x: 540, y: -330, z: 1.25 }, chars: [
    { who: 'ella', x: 420, y: 140, s: 450, ex: 'cry', pose: 'reachUp', hold: 'truckR' }, { who: 'mara', x: 140, y: 230, s: 640, ex: 'soft', fx: ['tear1'], pose: 'pat' },
    { who: 'nanay', x: 860, y: 260, s: 600, ex: 'closedSad', fx: ['tear1'], look: 1, pose: 'holdUmb', hold: 'umbrella' }, { who: 'paolo', x: 1130, y: 300, s: 640, ex: 'stunned', look: -1 } ] },

  // ---------- SEQ 11 · ANG TANONG ----------
  '22a': { set: 'cemetery', o: { gold: true, balloons: false, nitsoX: 200 }, cam: { x: 330, y: -380, z: .78 }, chars: [
    { who: 'mara', x: -40, y: 300, s: 620, ex: 'soft', legs: 'sit', look: 1 }, { who: 'ella', x: 260, y: 310, s: 450, ex: 'smile', legs: 'sit', look: -1 },
    { who: 'nanay', x: 1000, y: 60, s: 480, ex: 'sad', look: -1 } ],
    under: (g) => { rect(g, -300, 120, 760, 60, '#d8d2c4', INK, 5); for (const lx of [-260, 420]) rect(g, lx, 180, 40, 120, '#bdb8ae', INK, 4); drawToyTruck(g, 70, 118, 1.4, true); drawToyTruck(g, 170, 118, 1.25); }, dust: '#ffe0a0' },
};

export const ORDER = ['1a', '1b', '1c', '2a', '2b', '3a', '3b', '4a', '4b', '5a', '5b', '6a', '7a', '7b', '8a', '8b', '9a', '9b', '10a', '10b', '11a', '11b', '12a', '13a', '13b', '14a', '15a', '15b', '16a', '16b', '17a', '17b', '18a', '18b', '19a', '19b', '20a', '20b', '21a', '22a'];
