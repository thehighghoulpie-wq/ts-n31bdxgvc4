'use strict';
/* =====================================================================
   Tekeningen: eigen chibi-tovenaarsleerling, huisdieren, Mek en de leraren.
   Alles is zelf getekend in SVG (geen bestaande figuren).
   ===================================================================== */
function shade(hex, amt) {
  const n = parseInt(hex.slice(1), 16);
  let r = n >> 16, g = (n >> 8) & 255, b = n & 255;
  const f = v => Math.max(0, Math.min(255, Math.round(amt < 0 ? v * (1 + amt) : v + (255 - v) * amt)));
  return '#' + [f(r), f(g), f(b)].map(v => v.toString(16).padStart(2, '0')).join('');
}

/* ---------- keuzes voor het personage ---------- */
const SKINS = ['#FFE3CF', '#F6CDA8', '#E2A97E', '#C68A5E', '#9C6644', '#74462C', '#5A3420', '#FFF0E6', '#D9A877', '#3F2417'];
const SKIN_ORDER = [7, 0, 1, 2, 8, 3, 4, 5, 6, 9];   // van licht naar donker (nieuwe kleuren staan achteraan in SKINS)
const HAIRCOLORS = ['#2B1D1A', '#5A3825', '#9A5B2E', '#E8B455', '#E9604F', '#F48FC0', '#7E8CF4', '#58C9B9', '#B18CF0', '#F2F2F7'];
const EYECOLORS = ['#5B3A29', '#2F6FD6', '#2E9E6A', '#8B5CF6', '#E0567A', '#D4952B'];
const HAIRSTYLES = [
  { id: 'staarten', name: 'Twee staarten' }, { id: 'lang', name: 'Lang' }, { id: 'puffs', name: 'Puffs' },
  { id: 'vlechten', name: 'Vlechten' }, { id: 'knot', name: 'Knotje' }, { id: 'krullen', name: 'Krullen' },
  { id: 'kort', name: 'Bobje' }, { id: 'stekel', name: 'Kort & stoer' },
  { id: 'afro', name: 'Afro' }, { id: 'afropuf', name: 'Hoge puf' }, { id: 'cornrows', name: 'Cornrows' }, { id: 'boxbraids', name: 'Box braids' },
  { id: 'locs', name: 'Locs' }, { id: 'zijstaart', name: 'Zijstaart' }, { id: 'spacebuns', name: 'Space buns' }, { id: 'pixie', name: 'Pixie' },
  { id: 'buzz', name: 'Opgeschoren' }, { id: 'scheiding', name: 'Zijscheiding' }, { id: 'krulkop', name: 'Krullenbol kort' },
  { id: 'bob', name: 'Echte bob' }, { id: 'golf', name: 'Lange golven' }, { id: 'kuif', name: 'Kuif' }
];
const EYESHAPES = ['rond', 'sprank', 'slaperig', 'kat', 'groot', 'druppel', 'ster', 'hart'];
const BROWS = ['zacht', 'recht', 'boog', 'dik'];
const GLASSES = ['geen', 'rond', 'ster', 'hart'];
const EARRINGS = ['geen', 'knopje', 'ring', 'ster', 'gehoor'];   // gehoor = gehoorapparaatje
const BEARDS = ['geen', 'stoppel', 'snor', 'baard'];
const AHOGE = ['staarten', 'lang', 'golf', 'bob', 'pixie', 'knot', 'spacebuns', 'zijstaart', 'vlechten', 'kort', 'puffs'];   // het plukje dat omhoog steekt
const LEGS = ['geen', 'been'];   // been = prothese
const WINGS = ['geen', 'vlinder', 'engel', 'draak', 'fee'];
const TAILS = ['geen', 'kat', 'vos', 'draak', 'pluim'];
const CAPES = ['geen', 'kort', 'lang'];
const VORMEN = ['smal', 'normaal', 'breed'];
const COLKEYS = ['skin', 'hair', 'eyes', 'robe', 'trim', 'extra', 'cape', 'outline'];   // kleurplekken die je zelf mag kiezen
// eigen kleur (uit het kleurenwiel) of de standaardkleur
const colOf = (L, k, fb) => (L.col && typeof L.col[k] === 'string' && /^#[0-9a-fA-F]{6}$/.test(L.col[k])) ? L.col[k] : fb;
// omlijning: aan of uit, en één eigen kleur voor alles
let OLX = { on: true, c: null };
// dezelfde dikke inktlijn als de ploeg (PL uit ploeg-motor.js); zelf een lijnkleur kiezen kan nog steeds
const ol = (c, w) => OLX.on ? `stroke="${OLX.c || PL}" stroke-width="${(w * 2).toFixed(1)}" stroke-linejoin="round"` : 'stroke="none"';
const CLIPS = ['geen', 'strikjes', 'sterren', 'bloem', 'haarband', 'hoofddoek'];
const ROBECOLS = ['#8B6CF0', '#4D6BDB', '#14A3C7', '#4FC8A4', '#FFB547', '#E85D5D', '#FF8FB8', '#2A2366'];
const TEKENS = [['ster', '⭐'], ['maan', '🌙'], ['zee', '🌊'], ['zon', '☀️']];

/* ---------- winkel: kleding, hoeden, toverstokken, huisdieren ---------- */
const ITEMS = {
  outfit: [
    { id: 'paars', name: 'Leerlingenmantel', price: 0, c: '#8B6CF0', t: '#FFD36E', e: 'ster' },
    { id: 'roze', name: 'Hartjesjurk', price: 25, c: '#FF8FB8', t: '#FFFFFF', e: 'hart' },
    { id: 'blauw', name: 'Maanmantel', price: 30, c: '#4D6BDB', t: '#C9D6FF', e: 'maan' },
    { id: 'mint', name: 'Blaadjescape', price: 35, c: '#4FC8A4', t: '#E9FFF6', e: 'blad' },
    { id: 'zon', name: 'Zonnestraal', price: 40, c: '#FFB547', t: '#FFF3C4', e: 'zon' },
    { id: 'curacao', name: 'Eilandmantel', price: 60, c: '#1E4FB8', t: '#FFD200', e: 'vlag' },
    { id: 'feest', name: 'Feestjurk', price: 75, c: '#E85D9E', t: '#FFE15A', e: 'confetti' },
    { id: 'regenboog', name: 'Regenboogmantel', price: 100, c: 'url(#rb)', t: '#FFFFFF', e: 'ster' },
    { id: 'nacht', name: 'Sterrennacht', price: 150, c: '#2A2366', t: '#FFD36E', e: 'sterren' },
    { id: 'karnaval', name: 'Karnavalsjurk', price: null, piece: 2, c: '#E8402A', t: '#FFD21F', e: 'pailletten' },
    { id: 'hoodie', name: 'Toverhoodie', price: 25, c: '#3A6FD0', t: '#FFD36E', e: 'bliksem' },
    { id: 'eilandshirt', name: 'Eilandshirt', price: 35, c: '#1E4FB8', t: '#FFD21F', e: 'streep' },
    { id: 'sterrenjas', name: 'Sterrenjas', price: 50, c: '#2F7D3A', t: '#FFD36E', e: 'knopen' }
  ],
  hat: [
    { id: 'geen', name: 'Geen hoed', price: 0 },
    { id: 'puntmuts', name: 'Tovermuts', price: 0 },
    { id: 'strik', name: 'Grote strik', price: 15 },
    { id: 'bloem', name: 'Hibiscusbloem', price: 20 },
    { id: 'kattenoren', name: 'Kattenoortjes', price: 35 },
    { id: 'zonnehoed', name: 'Strohoed', price: 40 },
    { id: 'heks', name: 'Krulhoed', price: 55 },
    { id: 'kroon', name: 'Sterrenkroon', price: 90 },
    { id: 'karnaval', name: 'Verentooi', price: null, piece: 1 },
    { id: 'pet', name: 'Toverpet', price: 15 }
  ],
  wand: [
    { id: 'ster', name: 'Sterrenstaf', price: 0 },
    { id: 'hart', name: 'Hartjesstaf', price: 20 },
    { id: 'maan', name: 'Maanstaf', price: 30 },
    { id: 'schelp', name: 'Schelpstaf', price: 40 },
    { id: 'kristal', name: 'Kristalstaf', price: 60 },
    { id: 'regenboog', name: 'Regenboogstaf', price: 90 },
    { id: 'karnaval', name: 'Verenstaf', price: null, piece: 3 }
  ],
  pet: [
    { id: 'geen', name: 'Nog geen huisdier', price: 0 },
    { id: 'kat', name: 'Rek de harmonicakat', price: 40 },
    { id: 'flamingo', name: 'Strik de flamingo', price: 50 },
    { id: 'leguaan', name: 'Dutje de leguaan', price: 50 },
    { id: 'uil', name: 'Flap de vleermuis', price: 60 },
    { id: 'wolk', name: 'Wiebel de luchtkwal', price: 70 },
    { id: 'schildpad', name: 'Palmpje de schildpad', price: 80 },
    { id: 'eenhoorn', name: 'Softie de eenhoorn', price: 120 },
    { id: 'draak', name: 'Peper de draak', price: 150 }
  ]
};
const ITEM = {}; for (const k in ITEMS) for (const it of ITEMS[k]) ITEM[k + ':' + it.id] = it;

const DEFAULT_LOOK = { skin: 3, hair: 'staarten', hairColor: 0, eyes: 0, outfit: 'paars', hat: 'puntmuts', wand: 'ster', pet: 'geen',
  tips: -1, eyeShape: 'rond', lashes: false, brows: 'zacht', sproet: false, blush: 1, bril: 'geen', oorbel: 'geen', clip: 'geen', robeColor: 0, teken: 'ster', bg: 'geen', glitter: 'staf', body: 'meisje', tint: 0, baard: 'geen', prothese: 'geen', col: {}, outline: true, hatBack: false, vorm: 'normaal', wings: 'geen', staart: 'geen', cape: 'geen' };
// Jongen of meisje: bepaalt alleen de vorm van de kleding (broek en tuniek, of mantel) en een begin-look.
// Alle kapsels, kleren en spullen blijven voor iedereen te kiezen.
const BODIES = [['meisje', '🧙'], ['jongen', '🧥']];   // alleen de tekenstijl van de kleding (wijde mantel of tuniek met broek)
// kant-en-klare startpersonages: niemand hoeft te kiezen "wie ben jij", iedereen kiest een gezicht dat past
const STARTERS = [
  { id: 'zap', name: 'Lila', look: { body: 'meisje', skin: 3, hair: 'staarten', hairColor: 0, eyes: 0, lashes: true, brows: 'zacht', blush: 1 } },
  { id: 'kai', name: 'Kai', look: { body: 'jongen', skin: 4, hair: 'scheiding', hairColor: 0, eyes: 1, lashes: false, brows: 'recht', blush: 0 } },
  { id: 'zuri', name: 'Zuri', look: { body: 'meisje', skin: 6, hair: 'afro', hairColor: 0, eyes: 0, lashes: true, brows: 'zacht', blush: 0 } },
  { id: 'milo', name: 'Milo', look: { body: 'jongen', skin: 1, hair: 'krulkop', hairColor: 2, eyes: 2, lashes: false, brows: 'recht', blush: 1, sproet: true } },
  { id: 'luna', name: 'Luna', look: { body: 'meisje', skin: 7, hair: 'boxbraids', hairColor: 8, eyes: 3, lashes: true, brows: 'zacht', blush: 1 } },
  { id: 'jay', name: 'Jay', look: { body: 'jongen', skin: 5, hair: 'cornrows', hairColor: 0, eyes: 1, lashes: false, brows: 'recht', blush: 0 } },
  { id: 'sunny', name: 'Sunny', look: { body: 'meisje', skin: 2, hair: 'pixie', hairColor: 3, eyes: 2, lashes: true, brows: 'zacht', blush: 1 } },
  { id: 'rio', name: 'Rio', look: { body: 'jongen', skin: 8, hair: 'stekel', hairColor: 1, eyes: 0, lashes: false, brows: 'recht', blush: 0 } },
  { id: 'opa', name: 'Opa Tobi', look: { body: 'jongen', skin: 4, hair: 'kort', hairColor: 9, eyes: 1, lashes: false, brows: 'recht', blush: 0, baard: 'baard', bril: 'rond' } },
  { id: 'oma', name: 'Oma Lien', look: { body: 'meisje', skin: 6, hair: 'pixie', hairColor: 9, eyes: 0, lashes: true, brows: 'zacht', blush: 1, bril: 'rond' } },
  { id: 'tess', name: 'Tess', look: { body: 'meisje', skin: 2, hair: 'staarten', hairColor: 2, eyes: 3, lashes: true, brows: 'zacht', blush: 1, oorbel: 'gehoor' } },
  { id: 'sam', name: 'Sam', look: { body: 'jongen', skin: 5, hair: 'locs', hairColor: 0, eyes: 2, lashes: false, brows: 'recht', blush: 0, prothese: 'been' } }
];
const BODY_PRESET = { meisje: { hair: 'staarten', lashes: true, brows: 'zacht', blush: 1 }, jongen: { hair: 'scheiding', lashes: false, brows: 'recht', blush: 0, clip: 'geen', oorbel: 'geen' } };
const BOY_HAIR = ['scheiding', 'buzz', 'krulkop', 'stekel', 'kort', 'afro', 'cornrows', 'locs', 'pixie', 'boxbraids', 'kuif'];
// Toverspiegel 3.0: achtergrond achter de spiegel, kleur van de glitters, poses en gezichtjes om te proberen
const MIRROR_BGS = [['geen', '🪞'], ['sterren', '✨'], ['strand', '🏖️'], ['haven', '🏘️'], ['regenboog', '🌈'], ['nacht', '🌙']];
const GLITTERS = [['staf', '🪄'], ['goud', '⭐'], ['roze', '💖'], ['blauw', '💙'], ['regenboog', '🌈']];
const POSES = [['zwaai', '👋'], ['spring', '🦘'], ['draai', '🌀'], ['pose', '⭐']];
const FACES = [['blij', '😊'], ['lach', '😄'], ['wow', '😮'], ['knipoog', '😉'], ['sterogen', '🤩'], ['hartogen', '😍'], ['verlegen', '🥰'], ['slaap', '😴']];
// "Verras me!": een willekeurig maar mooi personage
function randomLook(L) {
  const boy = L.body === 'jongen';
  return Object.assign({}, L, { skin: rnd(0, SKINS.length - 1), hair: boy ? kies(BOY_HAIR) : kies(HAIRSTYLES).id, hairColor: rnd(0, HAIRCOLORS.length - 1), eyes: rnd(0, EYECOLORS.length - 1),
    tips: Math.random() < .25 ? rnd(0, HAIRCOLORS.length - 1) : -1, eyeShape: kies(EYESHAPES), lashes: boy ? false : Math.random() < .5, brows: kies(BROWS), sproet: Math.random() < .3,
    blush: rnd(0, 2), bril: Math.random() < .25 ? kies(GLASSES.slice(1)) : 'geen', oorbel: boy ? (Math.random() < .2 ? 'knopje' : 'geen') : kies(EARRINGS.filter(e => e !== 'gehoor')), clip: boy ? (Math.random() < .15 ? 'haarband' : 'geen') : Math.random() < .5 ? kies(CLIPS.slice(1)) : 'geen',
    robeColor: rnd(0, ROBECOLS.length - 1), teken: kies(TEKENS)[0],
    col: {}, outline: true, hatBack: false, vorm: kies(VORMEN), wings: Math.random() < .15 ? kies(WINGS.slice(1)) : 'geen', staart: Math.random() < .15 ? kies(TAILS.slice(1)) : 'geen', cape: Math.random() < .12 ? kies(CAPES.slice(1)) : 'geen' });
}

/* ---------- ogen en gezichtjes (gedeeld) ---------- */
/* de tovenaar kijkt met dezelfde ogen en lacht met dezelfde mond als de ploeg */
const OOGMOOD = { lach: 'boog', sterogen: 'ster', hartogen: 'hart', slaap: 'slaap', oeps: 'sip', wow: 'groot' };
const MONDMOOD = { wow: 'o', oeps: 'golf', verlegen: 'klein', slaap: 'oo', lach: 'groot', sterogen: 'groot', hartogen: 'groot' };
function avatarOog(x, y, col, mood, o = {}) {
  const kant = x > 100 ? 1 : -1, sh = o.shape || 'rond', S1 = 1.02;
  const soort = OOGMOOD[mood] || (sh === 'slaperig' ? 'half' : sh === 'groot' ? 'groot' : 'open'), dicht = /boog|slaap/.test(soort);
  const X = dicht || mood === 'sterogen' || mood === 'hartogen' ? '' : sh === 'kat' ? `<path d="M${x + kant * 13} ${y - 7} L${x + kant * 22} ${y - 14}" stroke="${PL}" stroke-width="4.4" stroke-linecap="round"/>`
    : sh === 'sprank' ? sparkle(x - 4, y + 6, 5.4, '#fff') : sh === 'ster' ? `<path d="${starPath(x - 4, y + 6, 5)}" fill="#FFE27A"/>` : sh === 'hart' ? `<path d="${heartPath(x - 4, y + 6, .8)}" fill="#FFB3D1"/>` : '';
  return `<g${sh === 'druppel' ? ` transform="translate(${x} ${y}) scale(.86 1.08) translate(${-x} ${-y})"` : ''}>${oog(x, y, S1, col, soort, kant, { wimper: o.lashes && !dicht, lid: o.lid })}${X}</g>`;
}
const blush = (x1, x2, y, s = 1, op = .38) => op ? `<ellipse cx="${x1}" cy="${y}" rx="${9 * s}" ry="${5 * s}" fill="#FF7FA8" opacity="${op}"/><ellipse cx="${x2}" cy="${y}" rx="${9 * s}" ry="${5 * s}" fill="#FF7FA8" opacity="${op}"/>` : '';
const sparkle = (x, y, r, col = '#FFE27A') => `<path d="M${x} ${y - r} Q${x + r * .18} ${y - r * .18} ${x + r} ${y} Q${x + r * .18} ${y + r * .18} ${x} ${y + r} Q${x - r * .18} ${y + r * .18} ${x - r} ${y} Q${x - r * .18} ${y - r * .18} ${x} ${y - r}Z" fill="${col}"/>`;
const starPath = (cx, cy, R, r = R * .45) => { let d = ''; for (let i = 0; i < 10; i++) { const a = -Math.PI / 2 + i * Math.PI / 5, q = i % 2 ? r : R; d += (i ? 'L' : 'M') + (cx + q * Math.cos(a)).toFixed(1) + ' ' + (cy + q * Math.sin(a)).toFixed(1); } return d + 'Z'; };
const heartPath = (x, y, s) => `M${x} ${y + 4 * s} C${x - 9 * s} ${y - 3 * s} ${x - 5 * s} ${y - 10 * s} ${x} ${y - 5 * s} C${x + 5 * s} ${y - 10 * s} ${x + 9 * s} ${y - 3 * s} ${x} ${y + 4 * s}Z`;

/* ---------- haar ---------- */
const hairTone = (H, a) => H.startsWith('url') ? H : shade(H, a);   // haarkleur mag ook een verloop zijn (gekleurde puntjes)
function hairBack(style, H) {
  const Hd = hairTone(H, -.18);
  const shortBack = `<path d="M32 92 C30 40 66 20 100 20 C134 20 170 40 168 92 C170 122 166 142 156 152 L44 152 C34 142 30 122 32 92Z" fill="${Hd}"/>`;
  switch (style) {
    case 'bob': return `<path d="M30 92 C28 40 66 20 100 20 C134 20 172 40 170 92 L168 150 Q100 170 32 150Z" fill="${Hd}"/>`;
    case 'golf': return hairBack('lang', H) + [[44, 150], [72, 178], [112, 170], [140, 196]].map(([x, y]) => `<path d="M${x} ${y} q10 8 20 0 t20 0" stroke="${hairTone(H, .16)}" stroke-width="2.4" fill="none" stroke-linecap="round" opacity=".6"/>`).join('');
    case 'lang': return `<path d="M32 90 C28 38 66 18 100 18 C134 18 172 38 168 90 C174 140 176 196 162 222 C140 232 60 232 38 222 C24 196 26 140 32 90Z" fill="${Hd}"/>`;
    case 'staarten': return shortBack + `<path d="M44 66 C8 74 -2 150 18 214 C26 186 30 160 40 140 C44 172 40 196 50 214 C56 170 58 120 58 96Z" fill="${H}"/><path d="M156 66 C192 74 202 150 182 214 C174 186 170 160 160 140 C156 172 160 196 150 214 C144 170 142 120 142 96Z" fill="${H}"/>`;
    case 'knot': return shortBack + `<circle cx="100" cy="20" r="26" fill="${H}"/><path d="M84 12 Q100 2 116 12" stroke="${Hd}" stroke-width="3" fill="none"/>`;
    case 'puffs': return `<circle cx="42" cy="42" r="32" fill="${H}"/><circle cx="158" cy="42" r="32" fill="${H}"/>` +
      [[26, 30], [40, 20], [56, 30], [30, 52], [52, 54], [144, 30], [160, 20], [174, 30], [148, 54], [170, 52]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="9" fill="${Hd}" opacity=".35"/>`).join('') +
      `<path d="M34 96 C30 44 66 24 100 24 C134 24 170 44 166 96 C166 118 160 132 154 140 L46 140 C40 132 34 118 34 96Z" fill="${Hd}"/>`;
    case 'vlechten': return shortBack;
    case 'krullen': return [[40, 70, 30], [30, 112, 28], [40, 152, 26], [160, 70, 30], [170, 112, 28], [160, 152, 26], [64, 34, 30], [100, 24, 32], [136, 34, 30], [56, 176, 22], [144, 176, 22]].map(([x, y, r]) => `<circle cx="${x}" cy="${y}" r="${r}" fill="${Hd}"/>`).join('');
    case 'kort': return shortBack;
    case 'buzz': return `<path d="M38 92 C36 50 66 30 100 30 C134 30 164 50 162 92 C162 104 158 110 154 114 L46 114 C42 110 38 104 38 92Z" fill="${Hd}"/>`;
    case 'stekel': case 'pixie': case 'scheiding': case 'krulkop': return `<path d="M36 92 C34 46 66 26 100 26 C134 26 166 46 164 92 C164 108 160 116 154 122 L46 122 C40 116 36 108 36 92Z" fill="${Hd}"/>`;
    case 'afro': return `<path d="${bobbels(100, 84, 80, 76, 13, .2)}" fill="${H}"/>` + [[44, 40], [30, 76], [170, 76], [156, 40], [40, 122], [160, 122]].map(([x, y]) => `<path d="M${x - 9} ${y + 3} q9 -12 18 0" fill="none" stroke="#fff" stroke-opacity=".2" stroke-width="4" stroke-linecap="round"/>`).join('');
    case 'afropuf': return `<circle cx="100" cy="4" r="40" fill="${H}"/>` + [[78, -10], [100, -24], [122, -10], [86, 16], [114, 16]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="9" fill="${Hd}" opacity=".35"/>`).join('') +
      `<path d="M36 94 C34 50 64 30 100 30 C136 30 166 50 164 94 C164 112 160 124 154 130 L46 130 C40 124 36 112 36 94Z" fill="${Hd}"/>`;
    case 'cornrows': return `<path d="M36 94 C34 50 64 30 100 30 C136 30 166 50 164 94 C164 112 160 124 154 130 L46 130 C40 124 36 112 36 94Z" fill="${Hd}"/>`;
    case 'boxbraids': case 'locs': {
      const w = style === 'locs' ? 11 : 7, end = style === 'locs' ? 206 : 226;
      let b = `<path d="M34 92 C30 44 66 22 100 22 C134 22 170 44 166 92 L166 130 L34 130Z" fill="${Hd}"/>`;
      for (let x = 30, i = 0; x <= 170; x += style === 'locs' ? 14 : 10, i++) if (x < 62 || x > 138) b += `<rect x="${x - w / 2}" y="80" width="${w}" height="${end - 80 - Math.abs(x - 100) * .2}" rx="${w / 2}" fill="${i % 2 ? H : Hd}"/>`;
      return b;
    }
    case 'zijstaart': return shortBack + `<path d="M150 70 C196 84 198 160 176 214 C170 180 164 150 152 130Z" fill="${H}"/>`;
    case 'spacebuns': return shortBack + `<circle cx="52" cy="30" r="25" fill="${H}"/><circle cx="148" cy="30" r="25" fill="${H}"/><path d="M38 24 Q52 12 66 24 M134 24 Q148 12 162 24" stroke="${Hd}" stroke-width="3" fill="none"/>`;
  }
  return shortBack;
}
function hairFront(style, H) {
  const Hl = hairTone(H, .22);
  const bangs = `<path d="M36 98 C32 50 62 26 100 26 C138 26 168 50 164 98 C158 86 152 78 146 72 C142 84 134 88 128 90 C126 78 120 70 114 66 C108 80 98 86 86 88 C90 78 90 72 88 66 C80 76 70 82 58 84 C60 78 60 74 60 72 C50 80 42 88 36 98Z" fill="${H}"/>` +
    `<path d="M70 40 Q90 32 108 36" stroke="${Hl}" stroke-width="5" fill="none" stroke-linecap="round" opacity=".7"/>` +
    `<path d="M74 80 Q76 64 86 52 M100 74 Q102 60 108 50 M126 80 Q126 66 118 54 M52 86 Q52 70 62 58" stroke="${hairTone(H, -.32)}" stroke-width="1.7" fill="none" stroke-linecap="round" opacity=".55"/>` +
    `<path d="M56 64 Q64 46 86 40 M120 40 Q142 46 148 64" stroke="${Hl}" stroke-width="6" fill="none" stroke-linecap="round" opacity=".4"/>`;
  const locks = `<path d="M36 96 C34 124 38 146 46 160 C50 138 50 120 50 102Z" fill="${H}"/><path d="M164 96 C166 124 162 146 154 160 C150 138 150 120 150 102Z" fill="${H}"/>`;
  switch (style) {
    case 'puffs': return `<path d="M36 94 C34 50 64 30 100 30 C136 30 166 50 164 94 C152 70 130 58 100 58 C70 58 48 70 36 94Z" fill="${H}"/><path d="M70 44 Q90 38 108 41" stroke="${Hl}" stroke-width="5" fill="none" stroke-linecap="round" opacity=".6"/>`;
    case 'staarten': return bangs + locks + `<circle cx="46" cy="70" r="7" fill="#FF6FA8"/><circle cx="154" cy="70" r="7" fill="#FF6FA8"/>`;
    case 'vlechten': {
      let s = bangs;
      for (const side of [-1, 1]) {
        const bx = 100 + side * 58;
        for (let i = 0; i < 6; i++) s += `<ellipse cx="${bx - side * i * .8}" cy="${136 + i * 16}" rx="10" ry="11" fill="${i % 2 ? hairTone(H, -.08) : H}"/>`;
        s += `<circle cx="${bx - side * 5}" cy="${232}" r="5" fill="#FFB547"/><path d="M${bx - side * 5} 236 l-6 10 M${bx - side * 5} 236 l6 10" stroke="${H}" stroke-width="5" stroke-linecap="round"/>`;
      }
      return s;
    }
    case 'knot': return bangs + `<circle cx="100" cy="0" r="0"/>` + `<path d="M84 4 Q100 -4 116 4" stroke="#FF6FA8" stroke-width="5" fill="none" stroke-linecap="round"/>`;
    case 'krullen': return bangs + [[44, 84], [58, 70], [142, 70], [156, 84]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="10" fill="${H}"/>`).join('');
    case 'lang': return bangs + locks;
    case 'golf': return bangs + locks;
    case 'bob': return bangs + `<path d="M36 96 C34 124 38 146 44 156 C52 140 52 120 50 100Z" fill="${H}"/><path d="M164 96 C166 124 162 146 156 156 C148 140 148 120 150 100Z" fill="${H}"/>`;
    case 'kuif': return `<path d="M36 98 C30 50 62 22 106 20 C128 18 142 26 150 36 C152 46 146 54 138 56 C134 42 118 34 100 36 C76 36 56 52 58 72 C50 80 42 88 36 98Z" fill="${H}"/><path d="M84 30 Q112 22 134 38" stroke="${Hl}" stroke-width="5" fill="none" stroke-linecap="round" opacity=".7"/><path d="M70 44 Q76 36 88 32 M96 38 Q110 34 124 42" stroke="${hairTone(H, -.3)}" stroke-width="1.8" fill="none" stroke-linecap="round" opacity=".6"/>`;
    case 'stekel': return `<path d="M36 96 C30 52 60 24 100 24 C140 24 170 52 164 96 L156 80 L150 92 L142 70 L132 86 L122 64 L110 82 L100 60 L90 82 L78 64 L68 86 L58 70 L50 92 L44 80Z" fill="${H}"/>`;
    case 'afro': return `<path d="M34 96 C28 44 62 22 100 22 C138 22 172 44 166 96 C160 84 156 80 150 78 C146 70 136 66 128 70 C120 62 110 62 100 66 C90 62 80 62 72 70 C64 66 54 70 50 78 C44 80 40 84 34 96Z" fill="${H}"/>`;
    case 'afropuf': case 'cornrows': {
      let f = `<path d="M36 94 C34 50 64 30 100 30 C136 30 166 50 164 94 C152 72 130 62 100 62 C70 62 48 72 36 94Z" fill="${H}"/>`;
      if (style === 'cornrows') for (const x of [60, 80, 100, 120, 140]) f += `<path d="M${x} 66 Q${100 + (x - 100) * .55} 44 ${100 + (x - 100) * .35} 28" stroke="${hairTone(H, -.25)}" stroke-width="3" fill="none" stroke-dasharray="5 3"/>`;
      return f + `<path d="M70 44 Q90 38 108 41" stroke="${Hl}" stroke-width="5" fill="none" stroke-linecap="round" opacity=".6"/>`;
    }
    case 'boxbraids': case 'locs': {
      const w = style === 'locs' ? 11 : 7;
      let f = `<path d="M36 96 C32 50 62 26 100 26 C138 26 168 50 164 96 C156 76 136 62 104 60 L100 40 L96 60 C64 62 44 76 36 96Z" fill="${H}"/>`;
      [42, 52, 148, 158].forEach((x, i) => { f += `<rect x="${x - w / 2}" y="84" width="${w}" height="${style === 'locs' ? 96 : 110}" rx="${w / 2}" fill="${i % 2 ? hairTone(H, -.1) : H}"/>`; });
      return f;
    }
    case 'zijstaart': return bangs + `<circle cx="156" cy="74" r="8" fill="#FF6FA8"/>`;
    case 'spacebuns': return bangs + locks;
    case 'buzz': return `<path d="M38 94 C34 54 64 32 100 32 C136 32 166 54 162 94 C150 74 128 64 100 64 C72 64 50 74 38 94Z" fill="${H}"/>` +
      [[64, 50], [80, 42], [100, 40], [120, 42], [136, 50], [72, 58], [128, 58]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="1.6" fill="${hairTone(H, -.25)}" opacity=".6"/>`).join('');
    case 'scheiding': return `<path d="M36 98 C32 52 62 26 100 26 C140 26 170 52 164 98 C160 84 154 76 146 70 C124 68 102 60 84 48 C76 62 58 76 40 92Z" fill="${H}"/>` +
      `<path d="M84 48 Q80 38 76 30" stroke="${hairTone(H, -.3)}" stroke-width="2.4" fill="none" stroke-linecap="round"/><path d="M96 40 Q124 34 146 52" stroke="${Hl}" stroke-width="5" fill="none" stroke-linecap="round" opacity=".7"/>`;
    case 'krulkop': return `<path d="M36 94 C34 54 64 30 100 30 C136 30 166 54 164 94 C152 74 130 64 100 64 C70 64 48 74 36 94Z" fill="${H}"/>` +
      [[48, 66], [62, 46], [82, 34], [104, 30], [126, 34], [144, 46], [154, 66]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="12" fill="${H}"/><path d="M${x - 5} ${y} q5 -6 10 0" stroke="${Hl}" stroke-width="2.4" fill="none" opacity=".7"/>`).join('');
    case 'pixie': return `<path d="M36 100 C30 52 62 24 102 24 C140 24 170 50 164 98 C160 84 152 74 140 68 C120 76 90 80 54 74 C46 80 40 90 36 100Z" fill="${H}"/><path d="M76 40 Q100 30 124 38" stroke="${Hl}" stroke-width="5" fill="none" stroke-linecap="round" opacity=".7"/>`;
  }
  return bangs + locks;
}

/* ---------- hoeden ---------- */
function hatSVG(id, robe) {
  switch (id) {
    case 'puntmuts': return `<g><path d="M60 48 L100 -26 Q106 -32 112 -26 L140 48Z" fill="#5B47C9"/><ellipse cx="100" cy="48" rx="56" ry="11" fill="#4A39AE"/>
      <path d="${starPath(104, 14, 9)}" fill="#FFD36E"/><circle cx="90" cy="34" r="3" fill="#FFD36E"/><circle cx="120" cy="30" r="2.4" fill="#FFD36E"/><path d="M66 44 Q100 34 134 44" stroke="#FFD36E" stroke-width="5" fill="none"/></g>`;
    case 'heks': return `<g><path d="M58 48 Q84 10 96 -14 Q104 -30 124 -26 Q140 -22 136 -10 Q128 -18 118 -14 Q112 4 142 48Z" fill="#3C2A6E"/><ellipse cx="100" cy="48" rx="62" ry="12" fill="#2E2058"/>
      <path d="M68 42 Q100 32 136 42 L136 32 Q100 22 70 32Z" fill="#FF8FB8"/><path d="${starPath(100, 32, 6)}" fill="#FFD36E"/></g>`;
    case 'kroon': return `<g><path d="M58 40 L66 8 L82 26 L100 -2 L118 26 L134 8 L142 40 Q100 30 58 40Z" fill="#FFD36E" stroke="#E0A92A" stroke-width="2"/>
      <circle cx="100" cy="14" r="5" fill="#FF6FA8"/><circle cx="76" cy="28" r="4" fill="#58C9B9"/><circle cx="124" cy="28" r="4" fill="#7E8CF4"/>${sparkle(150, 4, 7, '#fff')}</g>`;
    case 'strik': return `<g transform="translate(132 34) rotate(18)"><path d="M0 0 L-30 -16 Q-36 0 -30 16Z M0 0 L30 -16 Q36 0 30 16Z" fill="#FF6FA8"/><circle r="8" fill="#FF8FB8"/><path d="M-22 -8 L-26 0 M22 -8 L26 0" stroke="#fff" stroke-width="3" stroke-linecap="round" opacity=".6"/></g>`;
    case 'bloem': return `<g transform="translate(150 64)">${[0, 72, 144, 216, 288].map(a => `<ellipse rx="10" ry="16" cy="-12" fill="#FF4F6E" transform="rotate(${a})"/>`).join('')}<circle r="6" fill="#FFD36E"/><path d="M0 0 L10 -14" stroke="#FFD36E" stroke-width="2.5"/></g>`;
    case 'kattenoren': return `<g><path d="M42 54 L44 6 L84 34Z" fill="#2B2140"/><path d="M50 44 L52 18 L74 34Z" fill="#FF9EC4"/><path d="M158 54 L156 6 L116 34Z" fill="#2B2140"/><path d="M150 44 L148 18 L126 34Z" fill="#FF9EC4"/></g>`;
    case 'karnaval': return `<g>${[['#E8402A', -50], ['#FFB547', -30], ['#FFD21F', -10], ['#4FC8A4', 10], ['#4D6BDB', 30], ['#B18CF0', 50]].map(([c, a]) => `<ellipse cx="100" cy="6" rx="9" ry="30" fill="${c}" transform="rotate(${a} 100 46)"/>`).join('')}
      <path d="M48 50 Q100 30 152 50 L152 58 Q100 40 48 58Z" fill="#FFD21F"/>${[64, 82, 100, 118, 136].map((x, i) => `<circle cx="${x}" cy="${48 - (i === 2 ? 4 : 1)}" r="3.6" fill="${['#E8402A', '#4D6BDB', '#fff', '#4D6BDB', '#E8402A'][i]}"/>`).join('')}</g>`;
    case 'pet': return `<g><path d="M44 60 C42 22 72 8 100 8 C128 8 158 22 156 60 Q100 46 44 60Z" fill="#E8402A"/><path d="M150 54 Q188 50 198 64 Q176 70 150 64Z" fill="#B5321F"/>` +
      `<circle cx="100" cy="10" r="5" fill="#B5321F"/><path d="${starPath(100, 34, 9)}" fill="#FFD36E"/></g>`;
    case 'zonnehoed': return `<g><ellipse cx="100" cy="44" rx="84" ry="18" fill="#F1CF7A"/><path d="M58 44 Q60 4 100 2 Q140 4 142 44Z" fill="#E9BF5C"/><path d="M58 38 Q100 28 142 38 L142 44 Q100 34 58 44Z" fill="#FF6FA8"/>
      <path d="M30 44 Q100 58 170 44" stroke="#D9AE4A" stroke-width="2" fill="none"/><g transform="translate(130 32)">${[0, 72, 144, 216, 288].map(a => `<ellipse rx="5" ry="8" cy="-6" fill="#FF4F6E" transform="rotate(${a})"/>`).join('')}<circle r="3" fill="#FFD36E"/></g></g>`;
  }
  return '';
}


/* ---------- vleugels, staart en cape (kleur: plek "extra" / "cape") ---------- */
function wingsSVG(L) {
  const id = L.wings; if (!id || id === 'geen') return '';
  const c = colOf(L, 'extra', { vlinder: '#FF8FD0', engel: '#FFFFFF', draak: '#7C5CD6', fee: '#9FE6F5' }[id] || '#FFFFFF'), d = shade(c, -.22), l = shade(c, .3);
  let w = '';
  if (id === 'vlinder') w = `<path d="M72 164 C30 100 4 128 22 168 C28 180 50 180 68 174Z" fill="${c}"/><path d="M68 178 C36 176 20 204 44 214 C58 218 68 200 72 186Z" fill="${d}"/><circle cx="36" cy="146" r="7" fill="${l}"/><circle cx="48" cy="198" r="5" fill="${l}"/>`;
  if (id === 'engel') w = `<path d="M72 160 C34 112 6 128 12 170 C16 186 32 188 42 182 C44 196 60 198 70 190Z" fill="${c}"/><path d="M26 150 C22 164 24 176 30 182 M40 136 C32 152 30 166 36 178" stroke="${d}" stroke-width="2" fill="none"/>`;
  if (id === 'draak') w = `<path d="M72 166 L16 112 L28 154 L8 164 L34 182 L22 206 L70 188Z" fill="${c}"/><path d="M72 166 L18 118 M72 168 L30 156 M72 172 L36 184 M72 176 L26 204" stroke="${d}" stroke-width="2.4" fill="none" stroke-linecap="round"/>`;
  if (id === 'fee') w = `<ellipse cx="44" cy="150" rx="26" ry="14" fill="${c}" opacity=".75" transform="rotate(-30 44 150)"/><ellipse cx="46" cy="186" rx="20" ry="10" fill="${c}" opacity=".7" transform="rotate(20 46 186)"/>${sparkle(26, 134, 6, '#fff')}`;
  return `<g class="wings" ${ol('#2B2147', 1.4, .45)}>${w}<g transform="translate(200 0) scale(-1 1)">${w}</g></g>`;
}
function tailSVG(L) {
  const id = L.staart; if (!id || id === 'geen') return '';
  const c = colOf(L, 'extra', { kat: '#9D7CF2', vos: '#F29A4B', draak: '#58C98A', pluim: '#FF8FB8' }[id] || '#9D7CF2'), d = shade(c, -.22), l = shade(c, .35);
  let t = '';
  if (id === 'kat') t = `<path d="M118 224 Q176 236 166 196 Q162 180 150 188" stroke="${c}" stroke-width="12" fill="none" stroke-linecap="round"/><path d="M118 224 Q176 236 166 196 Q162 180 150 188" stroke="${l}" stroke-width="4" fill="none" stroke-linecap="round" opacity=".5"/>`;
  if (id === 'vos') t = `<path d="M116 222 C170 238 190 196 168 176 C160 200 140 208 116 210Z" fill="${c}"/><path d="M168 176 C180 188 178 208 164 218 C172 204 172 190 168 176Z" fill="#fff"/>`;
  if (id === 'draak') t = `<path d="M116 226 Q168 240 170 204 Q172 184 156 176" stroke="${c}" stroke-width="11" fill="none" stroke-linecap="round"/><path d="M146 166 L162 170 L158 188 L146 184Z" fill="${d}"/>`;
  if (id === 'pluim') t = `<path d="M118 222 C160 232 188 210 176 172 C168 190 150 198 118 206Z" fill="${c}"/><path d="M122 216 C150 214 168 200 172 180" stroke="${l}" stroke-width="2" fill="none"/>`;
  return `<g class="tail" ${ol('#2B2147', 1.4, .45)}>${t}</g>`;
}
function capeSVG(L) {
  const id = L.cape; if (!id || id === 'geen') return '';
  const c = colOf(L, 'cape', '#B8323F'), d = shade(c, -.25), len = id === 'lang' ? 238 : 208, w = id === 'lang' ? 156 : 146, w2 = id === 'lang' ? 44 : 54;
  return `<g class="cape" ${ol('#2B2147', 1.4, .45)}><path d="M66 158 Q100 148 134 158 L${w} ${len} Q100 ${len + 14} ${w2} ${len}Z" fill="${c}"/><path d="M66 158 Q100 148 134 158" stroke="#FFD36E" stroke-width="2.4" fill="none"/><path d="M100 160 L100 ${len + 6}" stroke="${d}" stroke-width="2" opacity=".5"/></g>`;
}

/* ---------- toverstokken ---------- */
function wandTip(id, x, y) {
  switch (id) {
    case 'hart': return `<path d="${heartPath(x, y, 1.5)}" fill="#FF5E8E"/>`;
    case 'maan': return `<path d="M${x + 4} ${y - 12} A12 12 0 1 0 ${x + 4} ${y + 12} A9 9 0 1 1 ${x + 4} ${y - 12}Z" fill="#FFE27A"/>`;
    case 'schelp': return `<path d="M${x} ${y + 8} L${x - 12} ${y - 4} Q${x} ${y - 18} ${x + 12} ${y - 4}Z" fill="#FFB8A8"/><path d="M${x} ${y + 8} L${x - 6} ${y - 10} M${x} ${y + 8} L${x} ${y - 12} M${x} ${y + 8} L${x + 6} ${y - 10}" stroke="#E98A78" stroke-width="1.6"/>`;
    case 'kristal': return `<path d="M${x} ${y - 16} L${x + 9} ${y - 2} L${x} ${y + 10} L${x - 9} ${y - 2}Z" fill="#7FE3F0"/><path d="M${x} ${y - 16} L${x + 3} ${y - 2} L${x} ${y + 10}" fill="#C8F6FF"/>`;
    case 'karnaval': return `<path d="M${x} ${y + 10} Q${x - 14} ${y - 6} ${x + 2} ${y - 24} Q${x + 12} ${y - 6} ${x} ${y + 10}Z" fill="#E8402A"/><path d="M${x} ${y + 10} Q${x - 6} ${y - 6} ${x + 2} ${y - 20}" stroke="#FFD21F" stroke-width="2" fill="none"/>`;
    case 'regenboog': return `<g>${['#FF5E5E', '#FFB547', '#FFE15A', '#6FD38A', '#6DB8F7', '#B18CF0'].map((c, i) => `<path d="M${x - 16 + i * 2} ${y + 4} A${16 - i * 2} ${16 - i * 2} 0 0 1 ${x + 16 - i * 2} ${y + 4}" stroke="${c}" stroke-width="2.4" fill="none"/>`).join('')}</g>`;
  }
  return `<path d="${starPath(x, y, 13)}" fill="#FFD36E" stroke="#F2B53A" stroke-width="1.5"/>`;
}

/* ---------- mantel ---------- */
// de leerlingenmantel krijgt de kleur en het teken dat je zelf kiest
let robeCol = L => colOf(L, 'robe', L.outfit === 'paars' ? ROBECOLS[L.robeColor || 0] : (ITEM['outfit:' + L.outfit] || ITEMS.outfit[0]).c);
function robeSVG(L) {
  const it = ITEM['outfit:' + L.outfit] || ITEMS.outfit[0];
  const c = robeCol(L), t = colOf(L, 'trim', it.t);
  let emb = '';
  const e = L.outfit === 'paars' ? ({ ster: 'ster', maan: 'maan', zon: 'zon', zee: 'golf' })[L.teken] || 'ster' : it.e;
  switch (e) {
    case 'golf': emb = `<path d="M86 194 q4 -6 8 0 t8 0 t8 0 M86 201 q4 -6 8 0 t8 0 t8 0" stroke="${t}" stroke-width="3" fill="none" stroke-linecap="round"/>`; break;
    case 'ster': emb = `<path d="${starPath(100, 192, 9)}" fill="${t}"/>`; break;
    case 'hart': emb = `<path d="${heartPath(100, 192, 1.4)}" fill="${t}"/>`; break;
    case 'maan': emb = `<path d="M104 182 A10 10 0 1 0 104 202 A7.5 7.5 0 1 1 104 182Z" fill="${t}"/>`; break;
    case 'blad': emb = `<path d="M92 200 Q92 184 110 182 Q110 198 92 200Z" fill="${t}"/>`; break;
    case 'zon': emb = `<circle cx="100" cy="192" r="7" fill="${t}"/>` + [0, 45, 90, 135, 180, 225, 270, 315].map(a => `<line x1="100" y1="181" x2="100" y2="177" stroke="${t}" stroke-width="2.5" transform="rotate(${a} 100 192)"/>`).join(''); break;
    case 'vlag': emb = `<rect x="60" y="206" width="80" height="7" fill="${t}"/><path d="${starPath(86, 186, 5)}" fill="#fff"/><path d="${starPath(100, 178, 6.5)}" fill="#fff"/>`; break;
    case 'confetti': emb = [[80, 180, '#FFE15A'], [112, 186, '#7FE3F0'], [94, 204, '#FFE15A'], [120, 210, '#fff'], [76, 214, '#7FE3F0']].map(([x, y, cc]) => `<rect x="${x}" y="${y}" width="5" height="5" fill="${cc}" transform="rotate(30 ${x} ${y})"/>`).join(''); break;
    case 'pailletten': emb = [[78, 178, '#FFD21F'], [96, 184, '#4FC8A4'], [116, 178, '#fff'], [84, 198, '#4D6BDB'], [108, 200, '#FFD21F'], [124, 214, '#4FC8A4'], [72, 212, '#fff'], [98, 216, '#B18CF0']].map(([x, y, cc]) => `<circle cx="${x}" cy="${y}" r="3.2" fill="${cc}"/>`).join(''); break;
    case 'bliksem': emb = `<path d="M104 174 L90 196 L101 196 L94 214 L112 188 L101 188 L108 174Z" fill="${t}"/>`; break;
    case 'streep': emb = `<rect x="62" y="182" width="76" height="6" fill="${t}"/><rect x="60" y="194" width="80" height="6" fill="#FFFFFF"/><path d="${starPath(100, 172, 5)}" fill="#FFFFFF"/>`; break;
    case 'knopen': emb = [178, 192, 206].map(y => `<circle cx="100" cy="${y}" r="3.4" fill="${t}"/>`).join('') + `<path d="M100 170 L100 214" stroke="${shade(c.startsWith('url') ? '#8B6CF0' : c, -.25)}" stroke-width="2"/>`; break;
    case 'sterren': emb = [[84, 182, 4], [112, 178, 5], [100, 200, 6], [76, 210, 3.5], [124, 206, 4]].map(([x, y, r]) => `<path d="${starPath(x, y, r)}" fill="${t}"/>`).join(''); break;
  }
  const frill = `<path d="M52 226 ${'q4.8 9 9.6 0 '.repeat(10)}L148 226Z" fill="#FFF8F2" ${ol('#2B2147', 1.2, .4)}/>`;
  const shadeR = L.body === 'jongen' ? `<path d="M58 198 Q100 208 142 198 L142 212 Q100 222 58 212Z" fill="#000" opacity=".12"/><path d="M84 176 Q80 196 74 210 M116 176 Q120 196 126 210" stroke="#fff" stroke-opacity=".22" stroke-width="2.4" fill="none" stroke-linecap="round"/>` : `<path d="M54 208 Q100 218 146 208 L148 228 Q100 240 52 228Z" fill="#000" opacity=".12"/><path d="M84 178 Q80 204 72 228 M116 178 Q120 204 128 228" stroke="#fff" stroke-opacity=".22" stroke-width="2.4" fill="none" stroke-linecap="round"/>`;
  const bottle = `<g transform="translate(70 206)"><rect x="-5" y="-8" width="10" height="14" rx="4" fill="#7FE3F0" ${ol('#2B2147', 1.2, .55)}/><rect x="-3" y="-12.5" width="6" height="5" rx="1.5" fill="#B8864A"/><path d="${starPath(0, -1, 3.2)}" fill="#fff" opacity=".9"/></g>`;
  const gear = `<rect x="72" y="199" width="56" height="5" rx="2" fill="#6B4A2E" opacity=".9"/><rect x="95" y="197.5" width="10" height="8" rx="2" fill="#FFD36E" stroke="#C99A2A" stroke-width="1"/>`;
  const collar = `<path d="M66 158 Q100 148 134 158 L128 175 Q100 186 72 175Z" fill="#fff" fill-opacity=".22" stroke="#FFD36E" stroke-width="2"/><path d="${starPath(100, 178, 6)}" fill="#FFD36E" stroke="#C99A2A" stroke-width="1"/>`;
  if (L.body === 'jongen') return `<path d="M70 158 Q100 146 130 158 L142 212 Q100 222 58 212Z" fill="${c}"/>
    <path d="M59 206 Q100 216 141 206 L142 212 Q100 222 58 212Z" fill="${t}" opacity=".9"/><path d="M58 212 Q100 222 142 212" stroke="#FFD36E" stroke-width="2.2" fill="none"/>
    <path d="M86 152 L100 170 L114 152Z" fill="${t}"/>${gear}${emb}${shadeR}${collar}${bottle}`;
  return frill + `<path d="M70 158 Q100 146 130 158 L148 228 Q100 240 52 228Z" fill="${c}"/>
    <path d="M53 222 Q100 234 147 222 L148 228 Q100 240 52 228Z" fill="${t}" opacity=".9"/><path d="M52 228 Q100 240 148 228" stroke="#FFD36E" stroke-width="2.4" fill="none"/>
    <path d="M86 152 L100 170 L114 152Z" fill="${t}"/>${gear}${emb}${shadeR}${collar}${bottle}`;
}

/* ---------- wenkbrauwen, bril, oorbellen, haarspeldjes ---------- */
function browSVG(id, c) {
  const one = x => {
    if (id === 'recht') return `<path d="M${x - 10} 84 L${x + 10} 83" stroke="${c}" stroke-width="3.4" stroke-linecap="round"/>`;
    if (id === 'boog') return `<path d="M${x - 11} 86 Q${x} 74 ${x + 11} 84" stroke="${c}" stroke-width="3" fill="none" stroke-linecap="round"/>`;
    return `<path d="M${x - 10} 86 Q${x} 79 ${x + 10} 85" stroke="${c}" stroke-width="${id === 'dik' ? 5.5 : 3}" fill="none" stroke-linecap="round"/>`;
  };
  return `<g opacity=".92">${one(76)}${one(124)}</g>`;
}
function glassesSVG(id) {
  if (!id || id === 'geen') return '';
  const fr = '#3A2E5C', bridge = `<path d="M92 104 Q100 98 108 104" stroke="${fr}" stroke-width="3" fill="none"/>`;
  if (id === 'ster') return `<g fill="#fff" fill-opacity=".25" stroke="#F2B53A" stroke-width="3.5"><path d="${starPath(76, 106, 20, 11)}"/><path d="${starPath(124, 106, 20, 11)}"/></g>${bridge}`;
  if (id === 'hart') return `<g fill="#FF8FB8" fill-opacity=".25" stroke="#E85D9E" stroke-width="3.5"><path d="${heartPath(76, 108, 2.6)}"/><path d="${heartPath(124, 108, 2.6)}"/></g>${bridge}`;
  return `<g fill="#fff" fill-opacity=".2" stroke="${fr}" stroke-width="3.5"><circle cx="76" cy="106" r="17"/><circle cx="124" cy="106" r="17"/></g>${bridge}`;
}
function earSVG(id) {
  if (!id || id === 'geen') return '';
  if (id === 'gehoor') return `<path d="M30 98 Q17 100 19 116 Q21 125 30 123" fill="none" stroke="#C9A58C" stroke-width="5" stroke-linecap="round"/><circle cx="31" cy="112" r="3.6" fill="#E8C9B0"/>`;
  const one = x => id === 'ring' ? `<circle cx="${x}" cy="118" r="5" fill="none" stroke="#F2B53A" stroke-width="2.4"/>`
    : id === 'ster' ? `<path d="${starPath(x, 118, 5.5)}" fill="#FFD36E"/>` : `<circle cx="${x}" cy="115" r="3.2" fill="#7FE3F0"/>`;
  return one(34) + one(166);
}
function beardSVG(id, H) {
  if (!id || id === 'geen') return '';
  const band = 'M46 112 Q44 168 100 176 Q156 168 154 112 Q150 150 100 152 Q50 150 46 112Z';
  if (id === 'stoppel') return `<path d="${band}" fill="${H}" opacity=".28"/>`;
  if (id === 'snor') return `<path d="M80 121 Q100 111 120 121 Q100 126 80 121Z" fill="${H}"/>`;
  return `<path d="${band}" fill="${H}"/><path d="M80 121 Q100 111 120 121 Q100 126 80 121Z" fill="${H}"/>`;
}
function clipSVG(id) {
  switch (id) {
    case 'strikjes': return [54, 146].map(x => `<g transform="translate(${x} 62)"><path d="M0 0 L-11 -7 Q-13 0 -11 7Z M0 0 L11 -7 Q13 0 11 7Z" fill="#FF6FA8"/><circle r="3.5" fill="#FF8FB8"/></g>`).join('');
    case 'sterren': return `<path d="${starPath(58, 64, 8)}" fill="#FFD36E"/><path d="${starPath(70, 52, 5)}" fill="#FFD36E"/>`;
    case 'bloem': return `<g transform="translate(150 66)">${[0, 72, 144, 216, 288].map(a => `<ellipse rx="7" ry="11" cy="-8" fill="#FF4F6E" transform="rotate(${a})"/>`).join('')}<circle r="4" fill="#FFD36E"/></g>`;
    case 'haarband': return `<path d="M38 74 Q100 22 162 74" stroke="#58C9B9" stroke-width="9" fill="none" stroke-linecap="round"/><circle cx="148" cy="58" r="6" fill="#FFD36E"/>`;
    case 'hoofddoek': return `<path d="M34 86 C30 34 66 14 100 14 C134 14 170 34 166 86 C150 66 128 56 100 56 C72 56 50 66 34 86Z" fill="#E85D5D"/>
      <path d="M50 64 Q100 30 150 64" stroke="#FFD36E" stroke-width="4" fill="none" stroke-dasharray="2 7" stroke-linecap="round"/>
      <path d="M88 14 C76 -10 100 -14 100 6 C100 -14 124 -10 112 14Z" fill="#C94848"/>`;
  }
  return '';
}

/* ---------- het hele personage ---------- */
// look: zie DEFAULT_LOOK; mood: blij | lach | wow | oeps
let avatarN = 0;
function avatarSVG(look = DEFAULT_LOOK, mood = 'blij', cls = '') {
  const gid = 'rb' + (++avatarN);
  return avatarSVG0(look, mood, cls).replace(/id="(rb|tp|fc|lit)"/g, `id="$1${gid}"`).replace(/url\(#(rb|tp|fc|lit)\)/g, `url(#$1${gid})`);
}
function avatarSVG0(look, mood, cls) {
  const L = Object.assign({}, DEFAULT_LOOK, look), wink = mood === 'knipoog';
  if (wink) mood = 'blij';
  OLX = { on: L.outline !== false, c: colOf(L, 'outline', null) };
  const skin = shade(colOf(L, 'skin', SKINS[L.skin] || SKINS[3]), (L.tint || 0) * .05), skinD = shade(skin, -.12);
  const H = colOf(L, 'hair', HAIRCOLORS[L.hairColor] || HAIRCOLORS[0]), eye = colOf(L, 'eyes', EYECOLORS[L.eyes] || EYECOLORS[0]), tip = L.tips >= 0 ? HAIRCOLORS[L.tips] : '';
  const vormT = `translate(100 0) scale(${({ smal: .88, breed: 1.14 })[L.vorm] || 1} 1) translate(-100 0)`;
  const HT = 'translate(100 152) scale(1.1) translate(-100 -152)';   // groter hoofd: dat maakt het een echt personage
  const lit = false, LA = lit ? ' filter="url(#lit)"' : '';
  const LITDEF = lit ? `<filter id="lit" x="-4%" y="-4%" width="108%" height="108%" color-interpolation-filters="sRGB"><feGaussianBlur in="SourceAlpha" stdDeviation="2.8" result="b"/><feSpecularLighting in="b" surfaceScale="3" specularConstant=".52" specularExponent="24" lighting-color="#fff" result="s"><feDistantLight azimuth="235" elevation="58"/></feSpecularLighting><feComposite in="s" in2="SourceAlpha" operator="in" result="s2"/><feComposite in="SourceGraphic" in2="s2" operator="arithmetic" k1="0" k2="1" k3=".6" k4="0"/></filter>` : '';
  const hatBlock = `<g${LA} ${ol('#2B2147', 1.6, .5)}>${hatSVG(L.hat)}</g>`;
  const wandHand = mood === 'oeps' ? '' : `<g class="wand"><line x1="146" y1="196" x2="172" y2="150" stroke="#7A4E2D" stroke-width="5" stroke-linecap="round"/>${wandTip(L.wand, 174, 146)}</g>`;
  return `<svg class="avatar ${cls}" viewBox="-6 -50 212 300" role="img" aria-label="Jouw tovenaarsleerling">
    <defs>${LITDEF}<radialGradient id="fc" cx=".5" cy=".38" r=".72"><stop offset=".55" stop-color="${skin}"/><stop offset="1" stop-color="${skinD}"/></radialGradient><linearGradient id="rb" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#FF7A9C"/><stop offset=".33" stop-color="#FFC75A"/><stop offset=".66" stop-color="#6FD3B0"/><stop offset="1" stop-color="#7E8CF4"/></linearGradient>
      ${tip ? `<linearGradient id="tp" gradientUnits="userSpaceOnUse" x1="0" y1="90" x2="0" y2="230"><stop offset="0" stop-color="${tip}" stop-opacity="0"/><stop offset="1" stop-color="${tip}"/></linearGradient>` : ''}</defs>
    <ellipse cx="100" cy="242" rx="56" ry="7" fill="#000" opacity=".1"/>
    <g${LA}>${wingsSVG(L)}${tailSVG(L)}${capeSVG(L)}
    <g transform="${HT}"><g class="hair hair-b" ${ol(hairTone(H, -.55), 1.5)}>${hairBack(L.hair, H)}${tip ? hairBack(L.hair, 'url(#tp)') : ''}</g></g>
    ${legsSVG(L, skin, skinD)}
    <g ${ol('#2B2147', 1.4, .45)} transform="${vormT}">${bodySVG(L)}
    ${armsSVG(L, skin, wandHand)}</g>
    ${L.prothese === 'been' ? `<rect x="${L.body === 'jongen' ? 103 : 105}" y="214" width="8" height="22" rx="3" fill="#B9C2D0"/><rect x="101" y="232" width="16" height="5" rx="2" fill="#7D8798"/>` : ''}
    <rect x="92" y="140" width="16" height="16" rx="6" fill="${skinD}"/>${neckSVG(L)}
    <g transform="${HT}">
    ${L.hatBack ? hatBlock : ''}
    <g ${ol('#2B2147', 1.6)}><circle cx="36" cy="104" r="10" fill="${skin}"/><circle cx="164" cy="104" r="10" fill="${skin}"/></g>${earSVG(L.oorbel)}
    <ellipse cx="100" cy="94" rx="64" ry="60" fill="url(#fc)" ${ol(shade(skin, -.42), 1.6)}/>
    <path d="M44 106 Q100 178 156 106 Q150 152 100 157 Q50 152 44 106Z" fill="${skinD}" opacity=".2"/>
    ${blush(60, 140, 126, 1, mood === 'verlegen' ? .75 : [0, .38, .62][L.blush == null ? 1 : L.blush])}${L.blush || mood === 'verlegen' ? `<path d="M57 121 l3 -4 M62 122 l3 -4 M67 121 l3 -4 M133 121 l3 -4 M138 122 l3 -4 M143 121 l3 -4" stroke="#FF5F8F" stroke-width="1.4" stroke-linecap="round" opacity=".6"/>` : ''}<path d="M97.5 117 q2.5 2.6 5 0" stroke="${shade(skin, -.4)}" stroke-width="1.8" fill="none" stroke-linecap="round"/>
    ${L.blush || mood === 'verlegen' ? '<circle cx="57" cy="124" r="2.2" fill="#fff" opacity=".55"/><circle cx="143" cy="124" r="2.2" fill="#fff" opacity=".55"/>' : ''}
    ${L.sproet ? [[58, 116], [66, 120], [62, 124], [134, 116], [142, 120], [138, 124]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="1.8" fill="${shade(skin, -.35)}"/>`).join('') : ''}
    </g></g>
    <g transform="${HT}"><g class="eyes">${avatarOog(74, 108, eye, mood, { shape: L.eyeShape, lashes: L.lashes, lid: skin })}${avatarOog(126, 108, eye, wink ? 'lach' : mood, { shape: L.eyeShape, lashes: L.lashes, lid: skin })}</g>
    ${beardSVG(L.baard, H)}${mond(100, 132, .82, MONDMOOD[mood] || 'lachje')}${maskSVG(L)}
    ${mood === 'oeps' ? `<path d="M156 66 q6 10 0 14 q-6 -4 0 -14Z" fill="#7FD3F7"/>` : ''}
    <path d="M42 80 Q100 60 158 80 L158 98 Q100 78 42 98Z" fill="${skinD}" opacity=".22"/>
    <g class="hair hair-f"${LA} ${ol(hairTone(H, -.55), 1.5)}>${hairFront(L.hair, H)}</g>
    <g transform="translate(0 -5)">${browSVG(L.brows, shade(H, -.2))}</g>${glassesSVG(L.bril)}${clipSVG(L.clip)}
    ${AHOGE.includes(L.hair) ? `<path d="M100 38 C90 8 128 0 114 26" stroke="${H}" stroke-width="5.5" fill="none" stroke-linecap="round"/>` : ''}
    ${L.hatBack ? '' : hatBlock}
    </g>
  </svg>`;
}

/* ---------- huisdieren (viewBox 100×100) ---------- */
const MEK_MOODS = ['blij', 'lach', 'oeps', 'slaap', 'wow', 'hart', 'cool', 'zwaai', 'trots', 'dans', 'zweet'];

function placeArt(id) {
  // nieuwe plaatjes (v6): dikke vormen, lichte kant, donkere onderkant en een dun donker randje
  const O = 'stroke="#2B2147" stroke-opacity=".5" stroke-width="2.2" stroke-linejoin="round" stroke-linecap="round"';
  const gl = (x, y, rx, ry, r = 0) => `<ellipse cx="${x}" cy="${y}" rx="${rx}" ry="${ry}" fill="#fff" opacity=".38" transform="rotate(${r} ${x} ${y})"/>`;
  const win = (x, y, w = 8, h = 11) => `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${w / 2}" fill="#FFE27A" ${O}/><path d="M${x + w / 2} ${y} V${y + h}" stroke="#C99A2A" stroke-width="1.2"/>`;
  const A = {
    toren: `<ellipse cx="50" cy="86" rx="30" ry="4" fill="#2B2147" opacity=".15"/><path d="M30 86 L34 34 H66 L70 86Z" fill="#8B6CF0" ${O}/><path d="M34 34 L36 86 H44 L42 34Z" fill="#fff" opacity=".22"/><path d="M30 86 H70 L69.4 80 H30.6Z" fill="#5B47C9" opacity=".6"/>
      <path d="M28 36 L50 4 L72 36Z" fill="#FF8FB8" ${O}/><path d="M50 4 L72 36 H58Z" fill="#E85D9E" opacity=".55"/><path d="${starPath(50, 22, 6.5)}" fill="#FFE27A" ${O}/>
      <path d="M44 86 V68 Q50 58 56 68 V86Z" fill="#3C2A6E" ${O}/>${win(37, 44, 7, 10)}${win(56, 44, 7, 10)}<circle cx="50" cy="50" r="6" fill="#FFF3C4" ${O}/><text x="50" y="53.4" font-size="9" text-anchor="middle" font-weight="900" font-family="sans-serif" fill="#5B47C9">7</text>
      <path class="a-flag" d="M72 18 V4 L86 8 L72 12" fill="#FFB020" ${O}/>${gl(40, 42, 3, 10, 6)}`,
    bieb: `<ellipse cx="50" cy="86" rx="38" ry="4" fill="#2B2147" opacity=".15"/><rect x="14" y="40" width="72" height="46" rx="6" fill="#FF8FB8" ${O}/><path d="M14 74 H86 V80 Q86 86 80 86 H20 Q14 86 14 80Z" fill="#E85D9E" opacity=".5"/>
      <path d="M8 42 L50 12 L92 42Z" fill="#B18CF0" ${O}/><path d="M50 12 L92 42 H66Z" fill="#8B6CF0" opacity=".5"/><circle cx="50" cy="30" r="6" fill="#FFF3C4" ${O}/><path d="${starPath(50, 30, 4)}" fill="#FFB020"/>
      ${[22, 36, 50, 64, 78].map((x, i) => `<rect x="${x - 4.5}" y="${50 + (i % 2) * 2}" width="9" height="${24 - (i % 2) * 2}" rx="2" fill="${['#FFE27A', '#7FE3F0', '#fff', '#B18CF0', '#7BD88F'][i]}" ${O}/>`).join('')}
      <rect x="12" y="74" width="76" height="5" rx="2" fill="#B8864A" ${O}/>${gl(30, 56, 4, 8, 8)}`,
    strand: `<rect x="0" y="0" width="100" height="92" fill="none"/><circle class="a-sun" cx="76" cy="22" r="13" fill="#FFD36E" ${O}/><circle cx="76" cy="22" r="19" fill="#FFD36E" opacity=".25"/>
      <path d="M0 58 Q25 50 50 58 T100 58 V92 H0Z" fill="#5BC8F0" ${O}/><path d="M0 66 Q25 60 50 66 T100 66" stroke="#fff" stroke-width="2.4" fill="none" opacity=".6"/>
      <path d="M0 74 Q30 64 62 72 T100 70 V92 H0Z" fill="#FFE2A8" ${O}/>
      <path d="M30 80 Q32 50 28 28" stroke="#9A6B3E" stroke-width="6" fill="none" stroke-linecap="round"/><path class="a-sway" d="M28 28 Q10 24 6 36 M28 28 Q46 16 54 28 M28 28 Q22 12 10 12 M28 28 Q46 32 48 44" stroke="#4FB35A" stroke-width="7" fill="none" stroke-linecap="round"/>
      <circle cx="29" cy="30" r="4" fill="#B8864A"/><path d="M66 82 q6 -10 12 0 q-6 4 -12 0Z" fill="#FFB8A8" ${O}/>`,
    kast: `<ellipse cx="50" cy="86" rx="28" ry="4" fill="#2B2147" opacity=".15"/><rect x="22" y="10" width="56" height="74" rx="8" fill="#C99A68" ${O}/><path d="M22 70 H78 V76 Q78 84 70 84 H30 Q22 84 22 76Z" fill="#9A6B3E" opacity=".5"/>
      <rect x="27" y="15" width="21" height="62" rx="5" fill="#E8C292" ${O}/><rect x="52" y="15" width="21" height="62" rx="5" fill="#E8C292" ${O}/>
      <rect x="31" y="21" width="13" height="22" rx="4" fill="#BFEFFF" ${O}/>${gl(35, 27, 2.4, 7, 14)}<path d="${starPath(66, 30, 6)}" fill="#FFD36E" ${O}/>
      <circle cx="46" cy="52" r="2.6" fill="#FFD36E" ${O}/><circle cx="54" cy="52" r="2.6" fill="#FFD36E" ${O}/>
      <path d="M62 62 L70 74 H54Z" fill="#8B6CF0" ${O}/><path class="a-twinkle" d="M16 14 l3 7 l7 3 l-7 3 l-3 7 l-3 -7 l-7 -3 l7 -3Z" fill="#FFE27A" ${O}/>`,
    sterren: `<ellipse cx="50" cy="86" rx="30" ry="4" fill="#2B2147" opacity=".15"/><rect x="26" y="46" width="48" height="40" rx="6" fill="#4B3A8C" ${O}/><path d="M26 46 A24 24 0 0 1 74 46Z" fill="#8B6CF0" ${O}/><path d="M32 44 A20 20 0 0 1 48 28" stroke="#fff" stroke-width="3" fill="none" opacity=".4" stroke-linecap="round"/>
      <path d="M52 30 L84 12 L88 22 L56 40Z" fill="#E4E7EE" ${O}/><rect x="80" y="8" width="12" height="9" rx="3" transform="rotate(28 86 12)" fill="#FFD36E" ${O}/>
      <path d="M44 86 V68 Q50 58 56 68 V86Z" fill="#2B2147" ${O}/>${[[14, 20, 5], [26, 10, 3.5], [88, 50, 4], [10, 52, 3]].map(([x, y, r], i) => `<path class="a-twinkle${i % 2 ? ' t2' : ''}" d="${starPath(x, y, r)}" fill="#FFE27A"/>`).join('')}<circle cx="38" cy="58" r="2.4" fill="#FFE27A"/><circle cx="62" cy="58" r="2.4" fill="#FFE27A"/>`,
    speel: `<ellipse cx="50" cy="82" rx="36" ry="5" fill="#2B2147" opacity=".15"/><path d="M14 56 C14 40 24 32 36 32 H64 C76 32 86 40 86 56 C86 70 80 80 72 80 C66 80 64 70 58 66 H42 C36 70 34 80 28 80 C20 80 14 70 14 56Z" fill="#4FC8BA" ${O}/>
      <path d="M20 50 C22 40 28 36 36 36 H64" stroke="#fff" stroke-width="4" fill="none" opacity=".4" stroke-linecap="round"/><path d="M42 66 H58 C64 70 66 80 72 80 C66 82 62 76 58 70 H42 C38 76 34 82 28 80 C34 80 36 70 42 66Z" fill="#2E9E92" opacity=".5"/>
      <rect x="27" y="50" width="16" height="5" rx="2.5" fill="#fff" ${O}/><rect x="32.5" y="44.5" width="5" height="16" rx="2.5" fill="#fff" ${O}/><circle cx="66" cy="46" r="4.6" fill="#FF8FB8" ${O}/><circle cx="74" cy="54" r="4.6" fill="#FFE27A" ${O}/><circle cx="58" cy="54" r="4.6" fill="#7FB8FF" ${O}/>
      <path class="a-twinkle" d="M16 22 l2.6 6 l6 2.6 l-6 2.6 l-2.6 6 l-2.6 -6 l-6 -2.6 l6 -2.6Z" fill="#FFE27A" ${O}/><path class="a-twinkle t2" d="M84 18 l2 4.6 l4.6 2 l-4.6 2 l-2 4.6 l-2 -4.6 l-4.6 -2 l4.6 -2Z" fill="#FF8FB8" ${O}/>`,
    weide: `<path d="M0 60 Q30 38 62 52 T100 48 V92 H0Z" fill="#8BD88A" ${O}/><path d="M0 72 Q36 58 70 68 T100 66 V92 H0Z" fill="#6FC46A" opacity=".7"/>
      <path d="M8 74 V50 M22 74 V50 M36 74 V50 M6 56 H38 M6 66 H38" stroke="#B8864A" stroke-width="4.4" stroke-linecap="round"/><path d="M8 74 V50 M22 74 V50 M36 74 V50 M6 56 H38 M6 66 H38" stroke="#E8C292" stroke-width="1.6" stroke-linecap="round"/>
      <g transform="translate(56 36)"><path d="M0 14 L3 -4 L12 6Z M34 14 L31 -4 L22 6Z" fill="#9D7CF2" ${O}/><ellipse cx="17" cy="20" rx="20" ry="17" fill="#AE90F5" ${O}/>${gl(10, 12, 7, 3.4, -20)}<ellipse cx="9" cy="22" rx="3.2" ry="4.4" fill="#2B2140"/><ellipse cx="25" cy="22" rx="3.2" ry="4.4" fill="#2B2140"/><circle cx="10" cy="20.4" r="1.2" fill="#fff"/><circle cx="26" cy="20.4" r="1.2" fill="#fff"/><path d="M14 28 q3 3 6 0" stroke="#2B2140" stroke-width="1.8" fill="none" stroke-linecap="round"/><path d="${starPath(17, 8, 4)}" fill="#FFD36E"/></g>
      <circle cx="22" cy="34" r="6" fill="#fff" opacity=".0"/>`,
    zolder: `<ellipse cx="50" cy="86" rx="34" ry="4" fill="#2B2147" opacity=".15"/><rect x="20" y="42" width="60" height="44" rx="5" fill="#FFD9A0" ${O}/><path d="M10 46 L50 8 L90 46Z" fill="#FFB547" ${O}/><path d="M50 8 L90 46 H64Z" fill="#E8932A" opacity=".5"/>
      <circle cx="50" cy="34" r="12" fill="#fff" ${O}/><path d="M44 31 q2.4 -3.4 5 0 M52 31 q2.4 -3.4 5 0" stroke="#2B2147" stroke-width="2.2" fill="none" stroke-linecap="round"/><path d="M43 37 Q50 47 57 37Z" fill="#7A2E3A"/><path d="M46 41 Q50 44 54 41" fill="#FF8FA3"/>
      <rect x="40" y="62" width="20" height="24" rx="10" fill="#B8864A" ${O}/><circle cx="56" cy="75" r="1.8" fill="#FFD36E"/>${win(25, 58, 10, 12)}${win(66, 58, 10, 12)}<path d="M10 46 H90" stroke="#E8932A" stroke-width="3" opacity=".5"/>`,
    tuin: `<path d="M0 62 Q50 50 100 62 V92 H0Z" fill="#7BD88F" ${O}/><path d="M0 76 Q50 66 100 76 V92 H0Z" fill="#4FB35A" opacity=".55"/>
      ${[[18, 50, '#FF4F6E', 22], [40, 40, '#FFD36E', 24], [62, 48, '#FF8FB8', 20], [84, 42, '#B18CF0', 22]].map(([x, y, c, h]) => `<path d="M${x} ${y + 10} V${y + h + 14}" stroke="#3E9A4A" stroke-width="3.4" stroke-linecap="round"/><path d="M${x} ${y + h} q-8 -4 -10 -10 q8 0 10 10Z" fill="#4FB35A"/><g class="a-sway" style="animation-delay:${(x % 7) * .2}s"><g transform="translate(${x} ${y})">${[0, 72, 144, 216, 288].map(a => `<ellipse rx="6" ry="9" cy="-8" fill="${c}" ${O} transform="rotate(${a})"/>`).join('')}<circle r="5" fill="#FFB020" ${O}/></g></g>`).join('')}
      <circle cx="50" cy="14" r="9" fill="#FFE27A" opacity=".8"/>`,
    feest: `<path d="M6 16 Q50 44 94 16" stroke="#8B6CF0" stroke-width="2.4" fill="none" stroke-linecap="round"/>${[16, 32, 50, 68, 84].map((x, i) => { const y = 20 + [4, 12, 16, 12, 4][i]; return `<path d="M${x - 6} ${y} L${x + 6} ${y} L${x} ${y + 14}Z" fill="${['#FF8FB8', '#FFE27A', '#7FE3F0', '#B18CF0', '#7BD88F'][i]}" ${O}/>`; }).join('')}
      <path d="M22 86 V58 L50 40 L78 58 V86Z" fill="#FFF3C4" ${O}/><path d="M16 60 L50 36 L84 60Z" fill="#E85D5D" ${O}/><path d="M50 36 L84 60 H66Z" fill="#B8323F" opacity=".5"/>
      <path d="M42 86 V68 Q50 58 58 68 V86Z" fill="#B18CF0" ${O}/><circle class="a-balloon" cx="14" cy="74" r="8" fill="#FF8FB8" ${O}/>${gl(11.6, 71.6, 2.4, 3.6, 20)}<path d="M14 82 Q16 90 12 92" stroke="#2B2147" stroke-opacity=".4" fill="none"/><circle class="a-balloon b2" cx="88" cy="70" r="8" fill="#7FE3F0" ${O}/>${gl(85.6, 67.6, 2.4, 3.6, 20)}<path d="M88 78 Q86 86 90 90" stroke="#2B2147" stroke-opacity=".4" fill="none"/>`,
    eiland: `<ellipse cx="50" cy="84" rx="44" ry="6" fill="#5BC8F0" ${O}/><path d="M10 76 Q50 58 90 76 Q80 86 50 86 Q20 86 10 76Z" fill="#FFE2A8" ${O}/><path d="M20 78 Q50 68 80 78" stroke="#fff" stroke-width="2" fill="none" opacity=".6"/>
      <path d="M36 70 Q40 44 34 26" stroke="#9A6B3E" stroke-width="6" fill="none" stroke-linecap="round"/><path class="a-sway" d="M34 26 Q18 22 14 34 M34 26 Q52 14 60 26 M34 26 Q28 10 16 10 M34 26 Q52 30 54 42" stroke="#4FB35A" stroke-width="7" fill="none" stroke-linecap="round"/><circle cx="35" cy="28" r="4" fill="#B8864A"/>
      <rect x="58" y="52" width="22" height="20" rx="3" fill="#F2B8C6" ${O}/><path d="M54 54 L69 38 L84 54Z" fill="#C8553D" ${O}/><rect x="64" y="60" width="9" height="12" rx="4.5" fill="#3C2A6E" ${O}/><path class="a-twinkle" d="${starPath(76, 20, 6)}" fill="#FFE27A" ${O}/>`
  };
  return `<svg viewBox="0 0 100 92" aria-hidden="true">${A[id] || ''}</svg>`;
}
const STARICO = (on = true) => `<svg viewBox="0 0 24 24" aria-hidden="true"><path class="${on ? 's-on' : 's-off'}" d="M12 2.4l2.95 6 6.6.95-4.78 4.65 1.13 6.57L12 17.47l-5.9 3.1 1.13-6.57L2.45 9.35l6.6-.95z"/></svg>`;
