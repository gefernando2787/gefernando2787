// Shot list for "Ang Huling Voice Message" (3:00, 9:16). Each shot: set + set options (o), camera
// {x, y, z}, characters (x, y = feet, s = height px), optional phone UI / overlays / extras.
import { W, H, INK, SCREENS, drawChar, drawPaperBoat, circ, ell, rect, line, curve, text, glow, lingrad, poly } from './gfx.js';

// round comic inset, screen space
const inset = (x, y, r, draw) => (g) => { g.save(); g.shadowColor = 'rgba(0,0,0,.5)'; g.shadowBlur = 30; circ(g, x, y, r + 10, '#fbfbf7'); g.restore(); g.save(); g.beginPath(); g.arc(x, y, r, 0, Math.PI * 2); g.clip(); draw(g, x, y, r); g.restore(); circ(g, x, y, r, null, INK, 10); };
// translucent memory of Paolo (sepia ghost), world space
const ghost = (c) => (g) => { g.save(); g.filter = 'sepia(1) brightness(1.15)'; drawChar(g, { ...c, shadow: false, alpha: c.alpha ?? .33 }); g.restore(); };
// phone glow on a face (world space)
const phoneGlow = (x, y, r = 260) => (g) => glow(g, x, y, r, '#bcd8ff', .55);
// incoming call screen
const calling = (name, sub) => (g, w, h) => { g.fillStyle = lingrad(g, 0, 0, 0, h, [[0, '#2b3a55'], [1, '#121826']]); g.fillRect(0, 0, w, h); circ(g, w / 2, h * .28, w * .17, '#c9d3e0'); text(g, '⚓', w / 2, h * .28, w * .16, '#24436e'); text(g, name, w / 2, h * .45, w * .07, '#fff', { w: 800 }); text(g, sub, w / 2, h * .5, w * .045, '#b8c4d6', { w: 600 }); circ(g, w * .25, h * .82, w * .09, '#e74c3c'); circ(g, w * .75, h * .82, w * .09, '#2ecc71'); };
// voice-memo list (the box from Rodel)
const memos = (rows) => (g, w, h) => { rect(g, 0, 0, w, h, '#fff'); text(g, 'Voice Memos', w * .07, h * .07, w * .08, '#111', { align: 'left', w: 800 }); text(g, 'Para kay Migo ⚓', w * .07, h * .11, w * .042, '#8a93a0', { align: 'left', w: 600 });
  rows.forEach((r, i) => { const y = h * .16 + i * h * .052; if (r.hi) rect(g, 0, y - h * .022, w, h * .046, '#fff3c4'); text(g, r.t, w * .07, y, w * .045, r.hi ? '#c0392b' : '#111', { align: 'left', w: r.hi ? 800 : 600 }); text(g, r.d, w * .93, y, w * .038, r.done ? '#2ecc71' : '#8a93a0', { align: 'right', w: 700 }); line(g, w * .07, y + h * .024, w * .93, y + h * .024, '#eee', 2); }); };
const REC = (g) => { circ(g, 150, 190, 16, '#e74c3c'); text(g, 'REC', 210, 190, 30, '#fff', { w: 900, stroke: 'rgba(0,0,0,.5)', slw: 4 }); };

const V24 = { voice: '0:42', seed: 1, played: 22 }, V25 = { voice: '0:38', seed: 3, played: 22 };

export const SHOTS = {
  // ---------- SEQ 1 · HOOK ----------
  '1a': { set: 'kusina', o: { cake: 6, hh: 11, mm: 59 }, cam: { x: -60, y: -600, z: 1.0 }, chars: [
    { who: 'jessa', x: -260, y: -200, s: 660, ex: 'tired', legs: 'sit', pose: 'hold', look: .8 } ] },
  '1b': { set: 'bokeh', o: { seed: 2 }, cam: {}, ui: [{ x: 540, y: 980, w: 600, rot: -.04, screen: SCREENS.lock('12:00', 'Sabado, Marso 14', ['Paolo Santos ⚓', '🎤 Sent a voice message']) }] },
  '1c': { set: 'kusina', o: { cake: 6, hh: 12, mm: 0 }, cam: { x: -260, y: -660, z: 2.1 }, chars: [
    { who: 'jessa', x: -260, y: -200, s: 660, ex: 'stunned', legs: 'sit', pose: 'phoneFace', hold: 'phone2', fx: ['tear1'] } ],
    lights: phoneGlow(-260, -560, 320) },

  // ---------- SEQ 2 · SI PAOLO (sepia) ----------
  '2a': { set: 'pier', o: {}, sepia: true, cam: { x: 380, y: -380, z: 1.0 }, chars: [
    { who: 'neighbor2', x: -420, y: 40, s: 520, ex: 'sad', pose: 'wave' }, { who: 'neighbor1', x: 1050, y: 0, s: 540, ex: 'smile', pose: 'wave' }, { who: 'mourner3', x: -720, y: 60, s: 540, ex: 'neutral', pose: 'hold', hold: 'duffel' },
    { who: 'jessa', x: 120, y: 330, s: 620, ex: 'cry', pose: 'hug', look: 1 }, { who: 'paoloHome', x: 380, y: 320, s: 660, ex: 'soft', pose: 'hold', hold: 'duffel', look: -1 }, { who: 'migo', x: 640, y: 380, s: 360, ex: 'sad', pose: 'reachUp', look: -1 } ], dust: '#fff2c0' },
  '2b': { set: 'pier', o: {}, sepia: true, cam: { x: 360, y: -260, z: 1.6 }, chars: [
    { who: 'paoloHome', x: 230, y: 200, s: 660, ex: 'soft', legs: 'kneel', pose: 'give', hold: 'boatR', look: 1 }, { who: 'migo', x: 560, y: 240, s: 380, ex: 'happy', pose: 'reach', flip: true, look: -1 } ], dust: '#fff2c0' },
  '3a': { set: 'deck', o: { moonX: -380 }, cam: { x: -240, y: -480, z: 1.05 }, chars: [
    { who: 'paoloSea', x: -260, y: 220, s: 660, ex: 'tired', pose: 'reachUp', hold: 'phone', look: -.4 } ] },
  '3b': { split: ['3bTop', '3bBot'] },
  '3bTop': { set: 'deck', o: { moonX: -380 }, cam: { x: -260, y: -300, z: 2.3 }, chars: [{ who: 'paoloSea', x: -260, y: 220, s: 660, ex: 'smile', pose: 'phoneFace', hold: 'phone2' }], lights: phoneGlow(-260, -270, 280) },
  '3bBot': { set: 'bahay', o: { night: true, hh: 3, mm: 0 }, cam: { x: 380, y: -480, z: 1.9 }, chars: [
    { who: 'migo', x: 560, y: -80, s: 360, ex: 'closed', legs: 'sit' }, { who: 'jessa', x: 260, y: -80, s: 620, ex: 'soft', legs: 'sit', pose: 'phoneFace', hold: 'phone2', fx: ['tear1'] } ], lights: phoneGlow(260, -300, 280) },
  '3c': { set: 'cabin', o: {}, cam: { x: 280, y: -600, z: 1.0 }, chars: [
    { who: 'paoloSea', x: 520, y: 260, s: 700, ex: 'soft', pose: 'phoneFace', hold: 'phone2', look: -.3 } ], lights: phoneGlow(520, -150, 300), overlay: REC },

  // ---------- SEQ 3 · ANG BALITA ----------
  '4a': { set: 'deck', o: { storm: true }, cam: { x: 200, y: -900, z: .62 }, rain: true, chars: [
    { who: 'paoloSea', x: 260, y: 260, s: 520, ex: 'worried', pose: 'reach', look: 1 } ] },
  '4b': { set: 'kusina', o: { day: true, beanie: false, hh: 10, mm: 15 }, cam: { x: -120, y: -640, z: .85 }, chars: [
    { who: 'migo', x: 260, y: -330, s: 470, ex: 'smile', legs: 'sit', pose: 'hold', look: -1 }, { who: 'jessaWork', x: -520, y: 300, s: 660, ex: 'stunned', pose: 'phoneEar', hold: 'phone' } ],
    ui: [{ x: 820, y: 520, w: 260, rot: .06, screen: calling('MANNING AGENCY', 'Tumatawag…') }] },
  '4c': { set: 'kusina', o: { day: true, beanie: false }, cam: { x: -330, y: -380, z: 1.5 }, chars: [
    { who: 'jessaWork', x: -520, y: 300, s: 600, ex: 'sob', legs: 'kneel', pose: 'handsMouth' }, { who: 'migo', x: -160, y: 330, s: 380, ex: 'worried', pose: 'hold', hold: 'boat', look: -1 } ] },
  '5a': { set: 'burol2', o: {}, cam: { x: 0, y: -700, z: .85 }, chars: [
    { who: 'lola', x: -1000, y: 560, s: 560, ex: 'closedSad', legs: 'sit', pose: 'pray' }, { who: 'mourner1', x: 1000, y: 560, s: 560, ex: 'sad', legs: 'sit' }, { who: 'mourner2', x: 1300, y: 560, s: 540, ex: 'sad', legs: 'sit' },
    { who: 'jessaBlack', x: -320, y: 200, s: 640, ex: 'sob', legs: 'kneel', pose: 'pray', look: .6 } ] },
  '5b': { set: 'burol2', o: { chairs: false }, cam: { x: -120, y: -560, z: 1.45 }, chars: [
    { who: 'jessaBlack', x: 180, y: 160, s: 640, ex: 'cry', legs: 'kneel', look: -1 }, { who: 'migoBlack', x: -200, y: 120, s: 400, ex: 'hopeful', pose: 'touchUp', look: .4 } ] },

  // ---------- SEQ 4 · PAGKATAPOS ----------
  '6a': { set: 'karinderya', o: {}, cam: { x: 0, y: -600, z: .9 }, chars: [
    { who: 'jessaWork', x: -380, y: 260, s: 700, ex: 'tired', pose: 'carve', hold: 'ladle', fx: ['sweat'] }, { who: 'migo', x: 380, y: 320, s: 400, ex: 'smile', pose: 'hold', look: -1 } ] },
  '6b': { set: 'bahay', o: { night: true, ribbon: true, hh: 11, mm: 20 }, cam: { x: -60, y: -800, z: .82 }, chars: [
    { who: 'migo', x: 620, y: -80, s: 360, ex: 'closed', legs: 'sit' }, { who: 'jessa', x: 250, y: -80, s: 620, ex: 'sad', legs: 'sit', look: -1, fx: ['tear1'] } ] },
  '6c': { set: 'kusina', o: { party: true, cake: 4, day: true }, cam: { x: -280, y: -560, z: 1.0 }, chars: [
    { who: 'lola', x: -720, y: 240, s: 600, ex: 'soft', pose: 'pat', look: 1 }, { who: 'migo', x: -60, y: -330, s: 470, ex: 'happy', legs: 'sit', look: .6 }, { who: 'jessa', x: -420, y: 280, s: 640, ex: 'soft', fx: ['tear1'], look: 1 } ] },
  '7a': { set: 'bokeh', o: { seed: 5 }, cam: {}, ui: [{ x: 540, y: 960, w: 640, rot: .03, screen: SCREENS.voice('Paolo Santos', [{ meta: 'MAR 14, 2024 · 12:00 AM' }, { voice: '0:42', seed: 1, hi: true, played: 4 }]) }] },
  '7b': { set: 'kusina', o: { cake: 4, party: true }, cam: { x: -100, y: -700, z: 1.05 }, chars: [
    { who: 'migo', x: 100, y: -330, s: 470, ex: 'hopeful', legs: 'sit', look: -.6 }, { who: 'jessa', x: -260, y: -200, s: 660, ex: 'cry', legs: 'sit', pose: 'phoneFace', hold: 'phone2', look: .3 } ],
    props: [{ y: -400, d: ghost({ who: 'paoloSea', x: -80, y: -420, s: 820, ex: 'smile', pose: 'down' }) }], lights: phoneGlow(-200, -540, 320) },
  '7c': { set: 'kusina', o: { cake: 4, party: true }, cam: { x: -260, y: -640, z: 2.1 }, chars: [
    { who: 'jessa', x: -260, y: -200, s: 660, ex: 'sob', legs: 'sit', pose: 'hug' } ] },

  // ---------- SEQ 5 · ANG TANONG ----------
  '8a': { set: 'bokeh', o: { seed: 9, cols: ['#ffcf7a', '#ff9f80', '#7fa8ff'] }, cam: {}, ui: [{ x: 540, y: 960, w: 640, rot: -.02, screen: SCREENS.voice('Paolo Santos', [{ meta: 'MAR 14, 2024 · 12:00 AM' }, V24, { meta: 'MAR 14, 2025 · 12:00 AM' }, V25, { meta: 'MAR 14, 2026 · 12:00 AM' }, { voice: '0:51', seed: 6, hi: true, played: 0 }]) }] },
  '8b': { set: 'kusina', o: { cake: 6 }, cam: { x: -260, y: -620, z: 1.35 }, chars: [
    { who: 'jessa', x: -260, y: -200, s: 660, ex: 'worried', legs: 'sit', pose: 'phoneFace', hold: 'phone2' } ], lights: phoneGlow(-260, -560, 300),
    ui: [{ x: 790, y: 1240, w: 330, rot: .05, screen: SCREENS.voice('Paolo Santos', [{ voice: '0:51', seed: 6, played: 22 }], { draft: 'Sino ka?' }) }] },
  '8c': { set: 'bokeh', o: { seed: 13 }, cam: {}, ui: [{ x: 540, y: 960, w: 640, rot: .02, screen: SCREENS.voice('Paolo Santos', [{ voice: '0:51', seed: 6, played: 22 }, { text: 'Sino ka?', me: true }, { meta: 'Paolo Santos is typing…' },
    { text: "Ma'am Jessa, si Rodel po ito. Kasamahan ni Pao sa barko." }, { text: 'Pwede po ba akong pumunta bukas? May ipinabibigay po siya.' }], { sub: 'Active now' }) }] },

  // ---------- SEQ 6 · ANG KATOTOHANAN ----------
  '9a': { set: 'bahay', o: { door: 1, sofa: false }, cam: { x: -900, y: -720, z: .86 }, chars: [
    { who: 'rodel', x: -1300, y: 120, s: 640, ex: 'sad', pose: 'hold', hold: 'box' }, { who: 'migo', x: -420, y: 330, s: 380, ex: 'worried', look: -1 }, { who: 'jessa', x: -620, y: 280, s: 640, ex: 'stunned', look: -1 } ] },
  '9b': { set: 'bahay', o: {}, cam: { x: 300, y: -620, z: .95 }, chars: [
    { who: 'rodel', x: 60, y: -80, s: 620, ex: 'sad', legs: 'sit', pose: 'hold', hold: 'box', look: 1 }, { who: 'jessa', x: 560, y: -80, s: 620, ex: 'stunned', legs: 'sit', look: -1 } ],
    overlay: inset(780, 470, 230, (g, x, y, r) => { g.fillStyle = '#132a52'; g.fillRect(x - r, y - r, r * 2, r * 2); g.save(); g.filter = 'sepia(.8)'; drawChar(g, { who: 'paoloSea', x: x - 10, y: y + r * 1.45, s: r * 2.0, ex: 'soft', pose: 'phoneFace', hold: 'phone2', shadow: false }); g.restore(); circ(g, x - r * .55, y - r * .55, 14, '#e74c3c'); }) },
  '9c': { set: 'bahay', o: {}, cam: { x: 60, y: -480, z: 2.2 }, chars: [
    { who: 'rodel', x: 60, y: -80, s: 620, ex: 'cry', legs: 'sit', pose: 'hold', hold: 'box', look: .6 } ] },
  '10a': { set: 'bokeh', o: { seed: 17, stops: [[0, '#2a2018'], [1, '#14100c']], cols: ['#ffcf7a', '#ffb070', '#ffe0a0'] }, cam: {},
    ui: [{ x: 540, y: 900, w: 600, rot: -.03, screen: memos([{ t: 'Migo – 4th birthday', d: '✓ naipadala', done: true }, { t: 'Migo – 5th birthday', d: '✓ naipadala', done: true }, { t: 'Migo – 6th birthday', d: '✓ naipadala', done: true },
      { t: 'Migo – 7th birthday', d: '0:47' }, { t: 'Migo – 8th birthday', d: '0:39' }, { t: 'Migo – 9th birthday', d: '0:44' }, { t: '… hanggang 18th', d: '12 pa' }, { t: 'Para kay Jess ❤', d: '1:12', hi: true }]) }] },
  '10b': { set: 'bahay', o: {}, cam: { x: 560, y: -470, z: 2.2 }, chars: [
    { who: 'jessa', x: 560, y: -80, s: 620, ex: 'sob', legs: 'sit', pose: 'phoneEar', hold: 'phone' } ] },

  // ---------- SEQ 7 · ANG HULING MENSAHE ----------
  '11a': { set: 'dagat', o: { sunX: 300 }, cam: { x: -420, y: -480, z: .98 }, chars: [
    { who: 'jessa', x: -760, y: -40, s: 640, ex: 'cry', legs: 'sit', pose: 'phoneEar', hold: 'phone', look: .5 } ],
    props: [{ y: -50, d: ghost({ who: 'paoloSea', x: -360, y: -40, s: 680, ex: 'soft', legs: 'sit', look: -.8, alpha: .3 }) }] },
  '11b': { set: 'dagat', o: { sunX: 300, bangka: false }, cam: { x: 200, y: -260, z: 1.55 }, chars: [
    { who: 'migo', x: 80, y: 120, s: 420, ex: 'soft', legs: 'kneel', pose: 'give', look: 1 } ],
    props: [{ y: -120, d: (g) => drawPaperBoat(g, 380, -120, 1.3) }] },
  '11c': { set: 'dagat', o: { sunX: 0, bangka: false }, cam: { x: 0, y: -700, z: .6 }, chars: [
    { who: 'jessa', x: -260, y: 200, s: 560, ex: 'closedSad', pose: 'pat', look: 1 }, { who: 'migo', x: 0, y: 220, s: 360, ex: 'soft', look: .4 } ],
    props: [{ y: -170, d: (g) => drawPaperBoat(g, 160, -170, .55) }, { y: -400, d: ghost({ who: 'paoloSea', x: 220, y: -380, s: 900, ex: 'smile', pose: 'wave', alpha: .18 }) }] },
};

export const ORDER = ['1a', '1b', '1c', '2a', '2b', '3a', '3b', '3c', '4a', '4b', '4c', '5a', '5b', '6a', '6b', '6c', '7a', '7b', '7c', '8a', '8b', '8c', '9a', '9b', '9c', '10a', '10b', '11a', '11b', '11c'];
