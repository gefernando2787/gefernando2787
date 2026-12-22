// Movie-poster extras per story (movie.html): big = the huge face in the sky (the one the story is about), row = the cast below.
// Title, kicker, card (floating prop), engine and background come from ../posters/posters.js.
const R = (...a) => a.map(([who, ex]) => ({ who, ex }));
export const MOVIES = {
  'simbang-gabi': { big: { who: 'lolo', ex: 'soft' }, row: R(['andreiK', 'smile'], ['andreiJ', 'cry'], ['mamaP', 'sad']) },
  'hindi-kita-tatay': { big: { who: 'ramonOld', ex: 'soft' }, row: R(['mamaP', 'sad'], ['paoloE', 'cry'], ['bea', 'smile']) },
  'ang-away-sa-hapag': { big: { who: 'papaROld', ex: 'sad' }, row: R(['jrTeen', 'angry'], ['jr', 'shock'], ['mamaR', 'sad']) },
  'utang-na-loob': { big: { who: 'mamaL', ex: 'cry' }, row: R(['papaLSick', 'sad'], ['rica', 'shout'], ['miguel', 'worried']) },
  'si-mama-tiktok': { big: { who: 'mamaJApron', ex: 'happy' }, row: R(['papaJ', 'sad'], ['jasmineHome', 'cry'], ['kiko', 'smile']) },
  'best-man': { big: { who: 'inay', ex: 'soft' }, row: R(['ana', 'smile'], ['benIBarong', 'laughcry'], ['nicoFormal', 'smile']) },
  'dalawang-mukha': { big: { who: 'carloHome', ex: 'cry' }, row: R(['bossM', 'smile'], ['carloW', 'smile'], ['paoloW', 'worried']) },
  'isang-daang-araw': { big: { who: 'carlaSick', ex: 'soft' }, row: R(['carla', 'happy'], ['paoHome', 'cry'], ['doktor', 'sad']) },
  'seen-zone': { big: { who: 'ellaG', ex: 'cry' }, row: R(['ellaSick', 'soft'], ['mark', 'sad'], ['markWork', 'worried']) },
  'almost-tayo': { big: { who: 'jana', ex: 'smile' }, row: R(['janaParty', 'happy'], ['migsHome', 'sad'], ['pauloJ', 'smile']) },
  'ex-na-ikakasal': { big: { who: 'trishGown', ex: 'smile' }, row: R(['trish', 'happy'], ['jmHome', 'cry'], ['carlo', 'smile']) },
  'kaibigan': { big: { who: 'lexaSchool', ex: 'soft' }, row: R(['jo', 'sad'], ['mikaHome', 'cry'], ['titaL', 'cry']) },
  'kumpleto': { big: { who: 'tatayR', ex: 'happy' }, row: R(['ben', 'sad'], ['pia', 'cry'], ['joy', 'cry']) },
  'ang-huling-voice-message': { big: { who: 'paoloSea', ex: 'soft' }, row: R(['rodel', 'sad'], ['jessa', 'cry'], ['migo', 'sad']) },
  'ang-pangalawang-pamilya': { big: { who: 'lorna', ex: 'sad' }, row: R(['nanay', 'sad'], ['mara', 'shock'], ['tatay', 'soft']) },
  'ang-panganay': { big: { who: 'nanayPG', ex: 'angry' }, row: R(['paolo', 'smile'], ['carlaOFW', 'cry'], ['kim', 'smile']) },
  'lola-home-for-the-aged': { big: { who: 'lola', ex: 'soft' }, row: R(['ben', 'sad'], ['pia', 'cry'], ['joy', 'sad']) },
  'ninang-na-nagtago': { big: { who: 'titaL', ex: 'worried' }, row: R(['nanayL', 'sad'], ['joy', 'shock'], ['tatayR', 'worried']) },
  'ang-huling-byahe-ng-jeep': { big: { who: 'ramonJeep', ex: 'soft' }, row: R(['kim', 'smile'], ['anaNS', 'laughcry'], ['paolo', 'smile']) },
  'ang-rider-sa-riles': { big: { who: 'riderR', ex: 'smile' }, row: R(['nanayL', 'cry'], ['jm', 'cry'], ['kim', 'sad']) },
  'ang-regalo-ni-tatay': { big: { who: 'tatayRG', ex: 'soft' }, row: R(['nanayL', 'sad'], ['miguelR', 'cry'], ['joy', 'sad']) },
  'lihim-na-sulat-ni-lola': { big: { who: 'lolaP', ex: 'soft' }, row: R(['benT', 'angry'], ['rosa', 'cry'], ['gabBlack', 'cry'], ['lornaT', 'angry']), kicker: 'Bago siya nagpaalam, may sulat siyang iniwan…' },
};
