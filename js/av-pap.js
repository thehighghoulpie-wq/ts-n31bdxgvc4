'use strict';
/* Kunuku Papiamentu: groeten, bellen met Wela, familie, eten, getallen, dieren en kleuren (hoofdstukken pp1 t/m pp8).

   REGEL: hier staan alleen woorden uit PAP_VERIFIED (js/papiamentu.js). Curaçaose spelling.
   Nieuw woord? Eerst een bron zoeken en in PAP_VERIFIED zetten. Niet zeker? Dan op notes/papiamentu-familie-check.md.
   Zinnen in het Papiamentu maken we hier bijna niet: we stoppen het woord in een Nederlandse zin.
   Een opname van de familie (Ouderhoek → Stemmen) gaat altijd voor de computerstem.

   Per woord:  w = Papiamentu, b = Nederlands, e = plaatje, z = Nederlandse zin (~ = het woord),
               h = ezelsbruggetje, n = woorden die er te veel op lijken om als fout antwoord te tonen. */

/* ---------- 1. de woorden ---------- */
const PPKL = { kòrá: '#E5484D', blou: '#2F7DF6', hel: '#FFD23C', bèrdè: '#2FA84F', pretu: '#33323F', blanku: '#FFFFFF', maron: '#8A5A33', oraño: '#FF8A1F', shinishi: '#9AA3AF' };
const ppVerf = k => `<span class="pp-verf" style="--k:${PPKL[k]}"></span>`;
const PPT = {
  groet: [
    { w: 'Bon dia', b: 'goedemorgen', e: '☀️', z: 'De zon komt net op. De bakker roept: "~!"', h: 'Dia is dag. De dag begint, dus: Bon dia!' },
    { w: 'Bon tardi', b: 'goedemiddag', e: '🌤️', z: 'Het is drie uur in de middag. De poort zegt: "~!"', h: 'Tardi lijkt op… taart. Taart eet je in de middag.' },
    { w: 'Bon nochi', b: 'goedenavond', e: '🌙', z: 'Het is donker. De maan schijnt. Koko zegt: "~!"', h: 'Nochi en nacht beginnen allebei met een n. En dan is het donker.' },
    { w: 'Bon bini', b: 'welkom', e: '🚪', z: 'Koko doet de deur open voor zijn gasten: "~! Kom binnen!"', h: 'Bini, binnen! Bon bini: kom maar binnen.', n: ['Bon dia', 'Bon tardi', 'Bon nochi'] },
    { w: 'Por fabor', b: 'alsjeblieft (als je iets vraagt)', e: '🥺', z: 'Mek wil nog een koekje. Hij vraagt netjes: "Mag dat, ~?"', h: 'Fabor lijkt op favoriet. Mijn favoriete woord als er koek is.' },
    { w: 'Danki', b: 'dank je', e: '🙏', z: 'Je krijgt een kom soep. Je zegt: "~!"', h: 'Dank-ie. Die kun je al bijna!', n: ['Masha danki'] },
    { w: 'Masha danki', b: 'heel erg bedankt', e: '💖', z: 'Koko maakt een taart zo groot als een auto, speciaal voor jou! Je roept: "~!"', h: 'Masha maakt het groter. Danki met slagroom.', n: ['Danki'] },
    { w: 'Ayó', b: 'dag, doei', e: '👋', z: 'De gasten gaan naar huis. Ze zwaaien: "~!"', h: 'A-joooo! Je kunt het lekker lang maken als je wegloopt.', n: ['Te aworo'] },
  ],
  bel: [
    { w: 'Kon ta bai?', b: 'hoe gaat het?', e: '🙂', z: 'Wela wil weten of je je goed voelt. Ze vraagt: "~"', h: 'Dit vraagt Wela altijd als eerste. Nou ja, na de vraag of je al gegeten hebt.' },
    { w: 'Mi ta bon', b: 'het gaat goed met mij', e: '👍', z: 'Je voelt je prima. Je zegt tegen Wela: "~."', h: 'Mi lijkt op mij. Bon is goed. Met mij: goed!' },
    { w: 'Kon bo yama?', b: 'hoe heet je?', e: '❓', z: 'Wela ziet een nieuw gezicht op haar scherm. Ze vraagt: "~"', h: 'Hoor je yama? Dan gaat het over een naam.', n: ['Mi yama'] },
    { w: 'Mi yama', b: 'ik heet', e: '📛', z: 'Iemand vraagt je naam. Zap zegt: "~ Zap."', h: 'Mi ben ik. Yama is heten. En dan je naam erachter.', n: ['Kon bo yama?'] },
    { w: 'Mi tin hamber', b: 'ik heb honger', e: '😋', z: 'Je buik knort harder dan een bromfiets. Je zegt: "~!"', h: 'Hamber lijkt op hamburger. Daar krijg ik er nou honger van!' },
    { w: 'Te aworo', b: 'tot straks', e: '⏳', z: 'Wela gaat even koken en belt zo terug. Ze zegt: "~!"', h: 'Dit zeg je als je elkaar vandaag nog ziet.', n: ['Ayó'] },
    { w: 'Mi stima bo', b: 'ik hou van jou', e: '💕', z: 'Wela stuurt honderd kusjes door de telefoon. Ze zegt: "~."', h: 'Dit mag je zo vaak zeggen als je wilt. Het raakt nooit op.' },
    { w: 'Dushi', b: 'lief of lekker', e: '🍯', z: 'De soep is heerlijk en jij bent ook heel lief. Eén woord past bij allebei: ~!', h: 'Ik noem alles dushi. De soep. De buurvrouw. Deze stoel.' },
  ],
  fam: [
    { w: 'mama', b: 'mama', e: '👩', z: 'In twee talen precies hetzelfde: ~!', h: 'Deze kon je al toen je één was. Knap hoor.', ez: 1 },
    { w: 'tata', b: 'papa', e: '👨', z: 'De man van mama is mijn ~.', h: 'Ta-ta-TAAA! Trompetten! Daar komt papa binnen.' },
    { w: 'wela', b: 'oma', e: '👵', z: 'De moeder van mijn moeder is mijn ~.', h: 'Wela eindigt op een a, net als oma.' },
    { w: 'welo', b: 'opa', e: '👴', z: 'De vader van mijn vader is mijn ~.', h: 'Welo is de man van wela. De a werd een o.' },
    { w: 'ruman', b: 'broer of zus', e: '🧒', z: 'Mijn ouders hebben nog een kind. Dat is mijn ~.', h: 'Eén woord voor allebei. Lekker makkelijk.', n: ['bebi', 'yu'] },
    { w: 'tanta', b: 'tante', e: '👩‍🦱', z: 'De zus van mijn papa is mijn ~.', h: 'Tante, maar dan met een a aan het eind.' },
    { w: 'tio', b: 'oom', e: '👨‍🦱', z: 'De broer van mijn mama is mijn ~.', h: 'Net als ik! Tio Koko. Oom Koko dus.' },
    { w: 'primo', b: 'neef', e: '👦', z: 'De zoon van mijn tante is mijn ~.', h: 'Eindigt op een o: een jongen.' },
    { w: 'prima', b: 'nicht', e: '👧', z: 'De dochter van mijn oom is mijn ~.', h: 'Eindigt op een a: een meisje. Het betekent dus níét "goed zo"!' },
    { w: 'yu', b: 'kind (zoon of dochter)', e: '🧑', z: 'Een moeder en vader hebben een ~.', h: 'Je zegt: joe. Zo roep je een kind: joehoe!', n: ['bebi', 'ruman'] },
    { w: 'bebi', b: 'baby', e: '👶', z: 'Hij slaapt, huilt, drinkt melk en kan nog niet lopen: de ~.', h: 'Bebi, baby. Zeg ze snel achter elkaar en je bent zelf een baby.', n: ['yu', 'ruman'] },
  ],
  eten: [
    { w: 'pan', b: 'brood', e: '🍞', z: 'Je smeert jam op je ~.', h: 'Pas op! Een pan is hier geen pan. Je kunt hem opeten.' },
    { w: 'keshi', b: 'kaas', e: '🧀', z: 'Een muis is dol op ~.', h: 'Lach eens naar het vogeltje. Zeg eens: KEEEESHI!' },
    { w: 'awa', b: 'water', e: '💧', z: 'Uit de kraan komt ~.', h: 'A-wa! Dat roep je ook als de douche te koud is.' },
    { w: 'lechi', b: 'melk', e: '🥛', z: 'De koe geeft ~.', h: 'Lechi lekt uit het pak. Lek, lek, lechi.' },
    { w: 'webu', b: 'ei', e: '🥚', z: 'De kip legt een ~.', h: 'We-BOE! Er zit een spookje in het ei.' },
    { w: 'aros', b: 'rijst', e: '🍚', z: 'Kleine witte korrels op je bord: dat is ~.', h: 'A-ros. Aros en rijst: allebei een r en een s.' },
    { w: 'piská', b: 'vis', e: '🐟', z: 'De visser haalt een ~ uit de zee.', h: 'Er zit een streepje op de a. Daar leg je de klem: pi-SKÁ!' },
    { w: 'sòpi', b: 'soep', e: '🍲', z: 'Pas op, heet! Uit een kom lepel je ~.', h: 'Soep met een i. Een soepie!' },
    { w: 'bakoba', b: 'banaan', e: '🍌', z: 'Krom en geel, en je pelt hem eerst: de ~.', h: 'Ba-ko-ba. Drie stukjes, drie happen.', n: ['fruta'] },
    { w: 'patia', b: 'watermeloen', e: '🍉', z: 'Groen van buiten, rood van binnen, vol pitten: de ~.', h: 'Nee Mek, geen patat. Patia! Veel natter.', n: ['fruta'] },
    { w: 'galiña', b: 'kip', e: '🍗', z: 'Een vogel die tokt en die eieren legt: de ~.', h: 'Het golfje op de n maakt er nj van: ga-lie-nja.' },
    { w: 'pastechi', b: 'gevuld pasteitje', e: '🥟', z: 'Een krokant pasteitje met een vulling heet een ~.', h: 'Pasteitje, pastechi. Mek kan dit woord dromen. En doet dat ook.' },
  ],
  tel: ['un', 'dos', 'tres', 'kuater', 'sinku', 'seis', 'shete', 'ocho', 'nuebe', 'dies', 'diesun', 'diesdos'].map((w, i) => ({
    w, b: String(i + 1), g: i + 1, e: `<span class="pp-cijf">${i + 1}</span>`,
    z: ['Een eenhoorn heeft ~ hoorn.', 'Een fiets heeft ~ wielen.', 'Een driehoek heeft ~ hoeken.', 'Een geit heeft ~ poten.', 'Aan één hand zitten ~ vingers.', 'Een dobbelsteen heeft ~ kanten.', 'Een week heeft ~ dagen.', 'Een spin heeft ~ poten.', 'Eén minder dan tien is ~.', 'Twee handen hebben samen ~ vingers.', 'Eén meer dan tien is ~.', 'Een jaar heeft ~ maanden.'][i],
    h: ['Un. De u klinkt als oe: oen.', 'Dos lijkt op duo. Dat zijn er twee.', 'Tres en drie: allebei met een r erin.', 'Kuater lijkt op kwartet. Dat zijn er vier.', 'Is het schip lek? Alle vijf eruit, anders zinkt het: sinku!', 'Seis, zes. Bijna hetzelfde!', 'Shete, zeven. Ze beginnen allebei met gesis.', 'Ocho, octopus. Acht armen!', 'Nuebe, negen. Allebei met een n.', 'Dies. Onthoud deze goed! Die heb je straks nog nodig.', 'Dies en un, aan elkaar geplakt. Tien en één!', 'Dies en dos, aan elkaar geplakt. Tien en twee!'][i],
  })),
  groot: [['diestres', 13], ['dieskuater', 14], ['diessinku', 15], ['diesseis', 16], ['diesshete', 17], ['diesocho', 18], ['diesnuebe', 19], ['binti', 20], ['shen', 100], ['mil', 1000]].map(([w, g]) => ({
    w, b: String(g), g, e: `<span class="pp-cijf">${g}</span>`, z: g < 20 ? `Tien plus ${g - 10} is ~.` : g === 20 ? 'Al je vingers en al je tenen samen: ~.' : g === 100 ? 'In één meter passen ~ centimeters.' : 'In één kilometer passen ~ meters.',
    h: g < 20 ? `Dies is tien. En dan nog ${g - 10} erbij geplakt.` : g === 20 ? 'Binti lijkt op bijna twintig. Maar het ís twintig.' : g === 100 ? 'Shen. Je zegt sjen. Kort woord, groot getal.' : 'Mil lijkt op millimeter. Daarvan zitten er duizend in een meter.',
  })),
  dier: [
    { w: 'kachó', b: 'hond', e: '🐶', z: 'Hij blaft en kwispelt met zijn staart: de ~.', h: 'Ka-TSJOO! Gezondheid, hond.' },
    { w: 'kabritu', b: 'geit', e: '🐐', z: 'Hij heeft hoorns, zegt "mèèèh" en eet alles op: de ~.', h: 'Dat ben ik! Een kabritu. Heel knap en altijd trek.' },
    { w: 'baka', b: 'koe', e: '🐄', z: 'Zij zegt "boe" en geeft melk: de ~.', h: 'Uit de baka komt een bak vol melk.' },
    { w: 'kabai', b: 'paard', e: '🐴', z: 'Je kunt erop rijden en hij hinnikt: het ~.', h: 'Kabai. Rijd je weg? Dan zwaai je ka-BAI!' },
    { w: 'para', b: 'vogel', e: '🐦', z: 'Hij heeft veren en fluit in de boom: de ~.', h: 'Nee, geen paraplu. Para! Hij vliegt wel weg als het waait.' },
    { w: 'kangreu', b: 'krab', e: '🦀', z: 'Hij loopt opzij over het strand en heeft scharen: de ~.', h: 'Net als Knip. Die krabbelt ook zo raar opzij.' },
    { w: 'makaku', b: 'aap', e: '🐒', z: 'Hij slingert door de bomen en pikt je banaan: de ~.', h: 'Ma-ka-koe. Klinkt al als een aap die lacht.' },
    { w: 'kolebra', b: 'slang', e: '🐍', z: 'Hij heeft geen poten en zegt "sssss": de ~.', h: 'Lang woord, lang beest.' },
    { w: 'raton', b: 'muis', e: '🐭', z: 'Klein, grijs en dol op kaas: de ~.', h: 'Lijkt op rat, maar het is de muis. De muis is gevleid.' },
    { w: 'piská', b: 'vis', e: '🐟', z: 'Hij zwemt en ademt met kieuwen: de ~.', h: 'Pi-SKÁ! Het streepje zegt waar je harder praat.' },
    { w: 'galiña', b: 'kip', e: '🐔', z: 'Zij zegt "tok tok" en legt eieren: de ~.', h: 'Ga-lie-nja. Het golfje op de n maakt nj.', n: ['para'] },
    { w: 'flamingo', b: 'flamingo', e: '🦩', z: 'Roze, en hij staat op één poot: de ~.', h: 'Hetzelfde woord! Op Curaçao zie je ze bij de zoutpannen.', ez: 1, n: ['para'] },
  ],
  kleur: [
    { w: 'kòrá', b: 'rood', z: 'Een tomaat is ~.', h: 'Kòrá lijkt op koraal. Rood koraal!' },
    { w: 'blou', b: 'blauw', z: 'De lucht en de zee zijn ~.', h: 'Blou, blauw. Dezelfde kleur, andere letters.' },
    { w: 'hel', b: 'geel', z: 'Een banaan is van buiten ~.', h: 'Hel. Denk aan héél fel zonlicht. Dat is geel.' },
    { w: 'bèrdè', b: 'groen', z: 'Gras en sla zijn ~.', h: 'De streepjes zijn net twee grassprietjes: bèrdè.' },
    { w: 'pretu', b: 'zwart', z: 'De nacht zonder maan is ~.', h: 'Zwarte drop, en dan pret. Pret-toe!' },
    { w: 'blanku', b: 'wit', z: 'Melk en sneeuw zijn ~.', h: 'Een blanco blaadje is wit. Blanku!' },
    { w: 'maron', b: 'bruin', z: 'Chocola en koffie zijn ~.', h: 'Maron lijkt op macaron. Doe mij de chocoladebruine.' },
    { w: 'oraño', b: 'oranje', z: 'Een wortel is ~.', h: 'Oraño, oranje. Hoor je het? Alleen de staart is anders.' },
    { w: 'shinishi', b: 'grijs', z: 'Een olifant en een regenwolk zijn ~.', h: 'Sjie-nie-sjie. Fluister het als een grijs muisje.' },
  ].map(k => ({ ...k, e: ppVerf(k.w) })),
};
const PPW = {}; Object.entries(PPT).forEach(([th, l]) => l.forEach(w => { Object.assign(w, { th, pp: 1, n: w.n || [], k: 'pap:' + w.w }); if (!PPW[w.w]) { PPW[w.w] = w; WOW[w.k] = w; } }));
const PPG = Object.fromEntries([...PPT.tel, ...PPT.groot].map(w => [w.g, w])), PPSTUK = 'òèñáó';

/* ---------- 2. laten zien en laten horen ---------- */
/** Hoe het ongeveer klinkt, in Nederlandse letters. De spelling van Curaçao is precies: u = oe, ch = tsj, sh = sj, y = j, ñ = nj. */
const PPZEG = { dies: 'die-es', diesun: 'die-es-oen', diesdos: 'die-es-dos', dia: 'die-ja', bai: 'baj', yama: 'jaama', aworo: 'aworo', famia: 'famie-ja', patia: 'patie-ja', tio: 'tie-jo', kangreu: 'kan-gree-oe', piská: 'pi-skaa', sòpi: 'soppie', nuebe: 'noe-e-be' };
const papZeg = p => { const s = String(p).toLowerCase(), k = s.replace(/[^a-zñáéíóúòèùü]/g, ''); return / /.test(s.trim()) ? s.split(' ').map(papZeg).join(' ') : PPZEG[k] ? s.replace(k, PPZEG[k]) : /^dies./.test(k) ? 'die-es-' + papZeg(s.slice(4)) : ppLees(s); };
const ppLees = s => s.replace(/ch/g, 'tsj').replace(/sh/g, 'sj').replace(/ñ/g, 'nj').replace(/y/g, 'j').replace(/ku(?=[aeo])/g, 'kw').replace(/(^|[^o])u/g, '$1oe').replace(/([^ae]|^)i/g, '$1ie').replace(/ò/g, 'o').replace(/è/g, 'e').replace(/ó/g, 'oo').replace(/á/g, 'aa').replace(/é/g, 'ee');
const ppP = w => `<i class="pap">${typeof w === 'string' ? w : w.w}</i>`;
/** Luisterknop: de stem van de familie als die er is, anders de computerstem (ongeveer). */
const ppOor = w => typeof VOICE_KEYS !== 'undefined' && VOICE_KEYS.has(w.w) ? voiceBtn(w.w) : woOor(papZeg(w.w));
const ppKaart = w => `<div class="wo-kaart pp"><em>${w.e}</em><strong>${ppP(w)} ${ppOor(w)}</strong><p>${w.b}</p><small>klinkt ongeveer als: ${papZeg(w.w)}</small></div>`;
const ppGroot = w => `<div class="wo-kaart pp groot"><strong>${ppP(w)} ${ppOor(w)}</strong></div>`;
const ppZ = w => w.z.replace('~', ppP(w)), ppL = (...l) => l.map(w => PPW[w]);
const ppRij = (...l) => `<div class="av-rij pp-rij">${l.map(w => avKol(`<div class="brem">${PPW[w].e}</div>`, ppP(w))).join('')}</div>`;

/** De poort van de kunuku. m = dicht, open of boos. */
const ppPoort = (m, t = '') => avKol(`<svg class="pp-poort" viewBox="0 0 220 170" width="260" aria-hidden="true"><path d="M8 168V40q0-14 14-14t14 14v128zM184 168V40q0-14 14-14t14 14v128z" fill="#C98A4A"/><path d="M8 60h28M8 100h28M184 60h28M184 100h28" stroke="#A86F36" stroke-width="5"/>${m === 'open'
  ? '<path d="M38 46l30 14v96l-30 12zM182 46l-30 14v96l30 12z" fill="#19B3A6"/><circle cx="53" cy="92" r="5" fill="#2B2257"/><circle cx="167" cy="92" r="5" fill="#2B2257"/><path d="M92 168q18-60 0-96h36q-18 36 0 96z" fill="#FFE9B0"/>'
  : `<rect x="38" y="46" width="144" height="122" rx="10" fill="#19B3A6"/><path d="M74 46v122M110 46v122M146 46v122" stroke="#12897F" stroke-width="4"/><circle cx="82" cy="92" r="15" fill="#fff"/><circle cx="138" cy="92" r="15" fill="#fff"/><circle cx="84" cy="94" r="7" fill="#2B2257"/><circle cx="136" cy="94" r="7" fill="#2B2257"/>${m === 'boos' ? '<path d="M64 72l28 10M156 72l-28 10" stroke="#2B2257" stroke-width="6" stroke-linecap="round"/><path d="M88 136q22-18 44 0" stroke="#2B2257" stroke-width="6" fill="none" stroke-linecap="round"/>' : '<path d="M90 130h40" stroke="#2B2257" stroke-width="6" stroke-linecap="round"/>'}`}</svg>`, t);
/** Wela op het scherm van een telefoon. */
const ppBel = (m, t = '') => avKol(`<div class="pp-tel"><div class="pp-scherm">${avFig('wela', m)}</div><i></i></div>`, t);

/* Zes dieren die je kunt verven (eigen tekeningen). */
const PPDIER = {
  piská: k => `<path d="M112 52l34-26v52z" fill="${k}"/><ellipse cx="72" cy="52" rx="52" ry="32" fill="${k}"/><path d="M66 22q14-18 30 2M64 82q14 12 26 0" fill="${k}"/><path d="M44 28q12 24 0 48" class="ppl"/><path d="M84 40q8 12 0 24M100 42q6 10 0 20" class="ppl"/><circle cx="36" cy="46" r="7" fill="#fff"/><circle cx="35" cy="47" r="3.6" fill="#2B2257"/><path d="M24 62q6 5 13 2" class="ppl"/>`,
  para: k => `<path d="M112 58l32-12-6 26z" fill="${k}"/><path d="M28 48q4-28 34-28 22 0 26 20 24 2 30 20-8 28-44 28-46 0-46-40z" fill="${k}"/><path d="M30 42L8 50l22 8z" fill="#FFA62B"/><path d="M66 54q24-4 34 12-20 16-34-12z" class="ppl" fill="rgba(43,34,87,.12)"/><circle cx="46" cy="42" r="7" fill="#fff"/><circle cx="45" cy="43" r="3.6" fill="#2B2257"/><path d="M66 88v12M84 87v13" stroke="#E8863A" stroke-width="5" stroke-linecap="round"/>`,
  kangreu: k => `<path d="M30 62l-20 14M34 74l-18 18M120 62l20 14M116 74l18 18M46 82l-8 18M104 82l8 18" stroke="${k}" stroke-width="8" stroke-linecap="round"/><path d="M34 48Q10 42 12 18q12 0 12 10 8-12 16-8 0 18-6 28zM116 48q24-6 22-30-12 0-12 10-8-12-16-8 0 18 6 28z" fill="${k}"/><ellipse cx="75" cy="62" rx="46" ry="30" fill="${k}"/><path d="M62 36v-10M88 36v-10" stroke="${k}" stroke-width="6"/><circle cx="62" cy="22" r="8" fill="#fff"/><circle cx="88" cy="22" r="8" fill="#fff"/><circle cx="63" cy="23" r="4" fill="#2B2257"/><circle cx="87" cy="23" r="4" fill="#2B2257"/><path d="M62 66q13 11 26 0" class="ppl"/>`,
  kolebra: k => `<path d="M136 86q-14 14-28 0t-28 0-28 0-22-10q-10-16 4-26t4-24" stroke="${k}" stroke-width="20" fill="none" stroke-linecap="round" stroke-linejoin="round"/><ellipse cx="34" cy="24" rx="24" ry="17" fill="${k}"/><path d="M10 28l-10 4 6 2-4 4" stroke="#E5484D" stroke-width="3" fill="none"/><circle cx="26" cy="18" r="6.5" fill="#fff"/><circle cx="25" cy="19" r="3.4" fill="#2B2257"/><path d="M66 82l8 8M94 82l8 8M122 82l6 8" class="ppl"/>`,
  raton: k => `<path d="M118 78q30 6 24-22" stroke="${k}" stroke-width="6" fill="none" stroke-linecap="round"/><path d="M18 72q18-34 54-36 48 0 50 44 0 12-16 12H42Q20 90 18 72z" fill="${k}"/><circle cx="58" cy="32" r="17" fill="${k}"/><circle cx="82" cy="28" r="17" fill="${k}"/><circle cx="58" cy="32" r="9" fill="#FFC2D1"/><circle cx="82" cy="28" r="9" fill="#FFC2D1"/><circle cx="16" cy="72" r="5" fill="#FF7A9A"/><circle cx="44" cy="58" r="6.5" fill="#fff"/><circle cx="43" cy="59" r="3.4" fill="#2B2257"/><path d="M26 76l-14 6M28 80l-12 10" class="ppl"/>`,
  kabritu: k => `<path d="M44 74v26M58 76v24M98 76v24M112 74v26" stroke="${k}" stroke-width="10" stroke-linecap="round"/><rect x="34" y="44" width="88" height="40" rx="20" fill="${k}"/><path d="M118 50q14-6 12-18" stroke="${k}" stroke-width="8" fill="none" stroke-linecap="round"/><path d="M34 14Q22 0 14 8M50 14q4-14 16-10" stroke="#D9A14A" stroke-width="7" fill="none" stroke-linecap="round"/><ellipse cx="40" cy="34" rx="24" ry="22" fill="${k}"/><path d="M60 28l18 2-14 10z" fill="${k}"/><path d="M26 54l6 14 8-12z" fill="#fff" class="ppl"/><circle cx="34" cy="30" r="6.5" fill="#fff"/><circle cx="33" cy="31" r="3.4" fill="#2B2257"/><path d="M20 44q8 6 16 2" class="ppl"/>`,
};
const ppDier = (d, k, cls = '') => `<svg class="pp-dier ${cls}" viewBox="-4 -4 158 110" aria-hidden="true"><g class="ppo">${PPDIER[d](PPKL[k] || '#E9E6F2')}</g></svg>`;

AVDECOR.kunuku = () => `<rect width="1200" height="800" fill="#AEE6F5"/><circle cx="1010" cy="120" r="66" fill="#FFE07A"/><g fill="#fff" opacity=".85"><ellipse cx="240" cy="120" rx="90" ry="24"/><ellipse cx="310" cy="100" rx="60" ry="22"/><ellipse cx="720" cy="90" rx="80" ry="20"/></g>
  <path d="M0 470Q220 360 470 450T900 420T1200 460V800H0Z" fill="#CFE0A0"/><path d="M0 560Q400 500 780 560T1200 550V800H0Z" fill="#EBC887"/><path d="M0 640Q500 590 1200 640V800H0Z" fill="#DDB06A"/>
  <g transform="translate(70 330)"><rect x="20" y="90" width="230" height="140" rx="8" fill="#FFF1D2"/><path d="M-6 104Q134-40 276 104Q134 66-6 104Z" fill="#D79A4B"/><path d="M20 92Q134-12 250 92" stroke="#F0BE74" stroke-width="8" fill="none"/><rect x="112" y="140" width="50" height="90" rx="6" fill="#19B3A6"/><rect x="48" y="132" width="38" height="38" rx="6" fill="#FF7A59"/><rect x="188" y="132" width="38" height="38" rx="6" fill="#FF7A59"/></g>
  <g transform="translate(900 300)" fill="#4FA66B"><rect x="0" y="0" width="44" height="270" rx="22"/><path d="M-60 90a18 18 0 0 1 36 0v50h30v36h-40q-26 0-26-26zM106 60a18 18 0 0 0-36 0v60H40v36h40q26 0 26-26z"/><rect x="140" y="110" width="36" height="160" rx="18"/></g>
  <path d="M700 560Q688 440 716 380" stroke="#8A5A3C" stroke-width="20" fill="none" stroke-linecap="round"/><path d="M704 404Q730 300 880 326 930 340 880 364 800 360 716 414Z" fill="#3FAE72"/>`;

/* ---------- 3. speelgoed ---------- */
/** Kaartjes: voorkant plaatje + Nederlands, achterkant Papiamentu + klank + ezelsbrug. */
AVD.ppkaart = (vak, o, api) => {
  const open = new Set(), L = o.woorden;
  vak.innerHTML = `<div class="avd-krt pp">${L.map((w, i) => `<button class="krt" data-i="${i}"><span class="krt-v"><em>${w.e}</em><strong>${w.b}</strong><small>tik mij</small></span><span class="krt-a"><strong>${ppP(w)} ${ppOor(w)}</strong><i>${w.b}</i><small>klinkt ongeveer als:<br>${papZeg(w.w)}</small><q>${w.h}</q></span></button>`).join('')}</div>`;
  $$('.krt', vak).forEach(b => b.onclick = () => {
    const om = b.classList.toggle('om'); AVG[om ? 'draai' : 'tik'](); move(b, 'jelly'); if (!om) return; const w = L[+b.dataset.i];
    if (!open.has(w)) { open.add(w); avFx('vonk', b, 6); } if (D.av.stem) { if (typeof VOICE_KEYS !== 'undefined' && VOICE_KEYS.has(w.w)) voicePlay(w.w); else speakNL(papZeg(w.w), b); }
    if (open.size === L.length && !api.knoppen.firstChild) api.knop('Alle kaartjes gezien!', () => { stopSpeech(); api.klaar({ open: L.length }); });
  });
};
AVD.ppkaart.robot = o => [{ open: o.woorden.length }];

/** Schuif de zon door de dag en luister wat Koko's hemd roept. => { zien } */
AVD.zon = (vak, o, api) => {
  const zien = new Set(); let u = 5, oud = '';
  vak.innerHTML = `<div class="pp-zon"><svg viewBox="0 0 600 260" aria-hidden="true"><rect class="lucht" width="600" height="260" rx="22"/><g class="ster" fill="#fff">${[[70, 40], [150, 80], [250, 34], [370, 64], [470, 30], [540, 90]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="3.4"/>`).join('')}</g><g class="bol"></g><path d="M0 200Q150 150 300 196T600 186V238q0 22-22 22H22q-22 0-22-22Z" fill="#8CC98A"/><path d="M250 214v-44h100v44zM238 174q62-52 124 0-62-18-124 0z" fill="#FFF1D2"/><path d="M238 174q62-52 124 0-62-18-124 0z" fill="#D79A4B"/><rect x="288" y="184" width="24" height="30" fill="#19B3A6"/></svg><b class="pz-tijd"></b><div class="pz-roep"></div><input type="range" min="5" max="23" step="1" value="5" aria-label="Schuif de tijd van de dag"><div class="pz-pit">${['Bon dia', 'Bon tardi', 'Bon nochi'].map(g => `<i data-g="${g}"></i>`).join('')}</div></div>`;
  const teken = () => {
    const g = u < 12 ? 'Bon dia' : u < 19 ? 'Bon tardi' : 'Bon nochi', nacht = u >= 19, p = nacht ? (u - 19) / 5 + .12 : (u - 5) / 14, x = 50 + p * 500, y = 190 - Math.sin(Math.min(1, p) * Math.PI) * 140;
    $('.lucht', vak).style.fill = nacht ? '#2B2566' : u < 8 ? '#FFD3A8' : u >= 17 ? '#FFB98A' : '#9BDDF5'; $('.ster', vak).style.opacity = nacht ? 1 : 0; $('.bol', vak).innerHTML = nacht ? `<path d="M${x} ${y - 26}a26 26 0 1 0 26 34 21 21 0 0 1-26-34z" fill="#FFF3C4"/>` : `<circle cx="${x}" cy="${y}" r="28" fill="#FFD23C"/>`;
    $('.pz-tijd', vak).textContent = `${u} uur`; if (g !== oud) { oud = g; $('.pz-roep', vak).innerHTML = `${ppP(g)} ${ppOor(PPW[g])} <small>${PPW[g].b}</small>`; move($('.pz-roep', vak), 'pop'); }
  };
  const telt = () => { const g = oud; if (zien.has(g)) return; zien.add(g); $(`[data-g="${g}"]`, vak).classList.add('aan'); AVG.goed(zien.size); avFx('vonk', $('.pz-roep', vak), 8); if (zien.size === 3) api.knop('Ik heb ze alle drie!', () => api.klaar({ zien: 3 })); };
  $('input', vak).oninput = e => { u = +e.target.value; AVG.tik(); teken(); telt(); }; teken();
};
AVD.zon.robot = () => [{ zien: 3 }];

/** Koko roept een woord, jij pakt (tik of sleep) het goede ding. Een fout ding zegt zelf hoe het heet. => { fout } */
const PPDOEL = {
  pan: '<svg viewBox="0 0 220 120" aria-hidden="true"><path d="M20 40h180q0 70-40 70H60Q20 110 20 40z" fill="#5B6B8C"/><rect x="12" y="30" width="196" height="16" rx="8" fill="#7F90B3"/><path d="M8 50q-10 14 6 20M212 50q10 14-6 20" stroke="#7F90B3" stroke-width="8" fill="none" stroke-linecap="round"/></svg>',
  hek: '<svg viewBox="0 0 220 120" aria-hidden="true"><path d="M14 112V34l12-14 12 14v78zM98 112V34l12-14 12 14v78zM182 112V34l12-14 12 14v78z" fill="#C98A4A"/><path d="M6 54h208M6 88h208" stroke="#E0A766" stroke-width="12" stroke-linecap="round"/></svg>',
};
AVD.vang = (vak, o, api) => {
  const w0 = o.w || 'koko', alles = shuffle([...o.roep, ...(o.los || [])]); let i = 0, fout = 0;
  vak.innerHTML = `<div class="pp-vang ${o.doel}"><div class="pv-doel"><div class="pv-roep"></div><div class="pv-in"></div>${PPDOEL[o.doel]}</div><div class="pv-vrij">${alles.map((w, k) => `<button data-w="${w.w}" style="--d:${-(k % 5) * .37}s" aria-label="${w.b}"><em>${w.e}</em></button>`).join('')}</div></div>`;
  const doel = $('.pv-doel', vak), zet = () => { const w = o.roep[i]; $('.pv-roep', vak).innerHTML = `${ppP(w)} ${ppOor(w)}`; move($('.pv-roep', vak), 'pop'); if (D.av.stem) speakNL(papZeg(w.w), doel); };
  const pak = b => {
    const w = PPT[o.th || o.roep[0].th].find(x => x.w === b.dataset.w), d = o.roep[i]; if (!d || b.disabled) return;
    if (w === d) { b.disabled = true; b.classList.add('weg'); $('.pv-in', vak).insertAdjacentHTML('beforeend', `<span>${w.e}</span>`); AVG[o.doel === 'pan' ? 'plop' : 'boing'](); AVG.goed(++i); avFx('vonk', doel, 10); move(doel, 'jelly'); if (i === o.roep.length) { $('.pv-roep', vak).innerHTML = '⭐'; setTimeout(() => api.leeft() && api.klaar({ fout }), 800); } else zet(); }
    else { fout++; AVG.boing(); shake(b); api.zeg(w0, 'denk', `Dat is ${ppP(w)}: ${w.b}. Ook leuk! Maar ik zoek ${ppP(d)}. ${fout % 2 ? d.h : ''}`); }
  };
  $$('.pv-vrij button', vak).forEach(b => avSleep(b, { doelen: () => [doel], los: () => pak(b), tik: () => pak(b), mag: () => !b.disabled })); zet();
};
AVD.vang.robot = () => [{ fout: 0 }];

/** Krabben met een Papiamentu-getal op hun schild: tik ze van klein naar groot. => { fout } */
AVD.telrij = (vak, o, api) => {
  const L = shuffle(o.getallen.slice()), rij = o.getallen.slice().sort((a, b) => a.g - b.g); let i = 0, fout = 0;
  vak.innerHTML = `<div class="pp-telrij"><div class="pt-rij">${rij.map(w => `<i data-r="${w.g}">${w.g}</i>`).join('')}</div><div class="pt-krab">${L.map((w, k) => `<button data-g="${w.g}" style="--d:${-(k % 4) * .4}s"><em>🦀</em><b>${ppP(w)}</b></button>`).join('')}</div></div>`;
  $$('.pt-krab button', vak).forEach(b => b.onclick = () => {
    const w = PPG[+b.dataset.g], d = rij[i]; if (b.disabled) return;
    if (w === d) { b.disabled = true; b.classList.add('weg'); const p = $(`[data-r="${w.g}"]`, vak); p.innerHTML = `${w.g}<small>${w.w}</small>`; p.classList.add('aan'); move(p, 'pop'); AVG.goed(++i); if (D.av.stem) speakNL(papZeg(w.w), p); if (i === rij.length) { avFx('feest', vak, 16); setTimeout(() => api.leeft() && api.klaar({ fout }), 800); } }
    else { fout++; AVG.boing(); shake(b); api.zeg('knip', 'denk', `Klik klak. Ik ben ${ppP(w)}, nummer ${w.g}. Eerst moet nummer <b>${d.g}</b>. ${d.h}`); }
  });
};
AVD.telrij.robot = () => [{ fout: 0 }];

/** Bouw 11 t/m 19 van twee treinwagons: dies + de rest. => { fout } */
AVD.dies = (vak, o, api) => {
  let i = 0, fout = 0; const kies9 = PPT.tel.slice(0, 9);
  const teken = klaar => { const d = o.doelen[i], r = d - 10; vak.innerHTML = `<div class="pp-dies"><div class="pd-getal">${d}<small>${i + 1} van ${o.doelen.length}</small></div><div class="pd-trein"><span class="wagon">${ppP('dies')}<small>10</small></span><span class="wagon ${klaar ? '' : 'leeg'}">${klaar ? ppP(PPG[r]) : '?'}<small>${klaar ? r : ''}</small></span></div>${klaar ? `<div class="pd-woord">${ppP(PPG[d])} ${ppOor(PPG[d])}</div>` : `<div class="pd-bank">${kies9.map(w => `<button data-g="${w.g}">${ppP(w)}</button>`).join('')}</div>`}</div>`;
    $$('.pd-bank button', vak).forEach(b => b.onclick = () => { const g = +b.dataset.g; if (g === r) { AVG.leg(); AVG.goed(i + 1); teken(1); move($('.pd-woord', vak), 'pop'); avFx('vonk', $('.pd-woord', vak), 12); if (i + 1 < o.doelen.length) api.knop('Volgende trein', () => { api.knoppen.innerHTML = ''; i++; teken(); }); else api.knop('Tuut tuut!', () => api.klaar({ fout })); } else { fout++; AVG.boing(); shake(b); api.zeg('koko', 'denk', `Dies en ${ppP(PPG[g])}: dat is 10 + ${g} = <b>${10 + g}</b>. Wij willen ${d}. Hoeveel moet er dan bij tien?`); } }); };
  teken();
};
AVD.dies.robot = () => [{ fout: 0 }];

/** Hang de naamkaartjes in de stamboom. leeg = woorden die nog moeten. => { fout } */
const PPBOOM = [['wela', 'welo'], ['mama', 'tata', 'tanta', 'tio'], ['ruman', 'ik', 'primo', 'prima']], PPROL = { wela: 'oma', welo: 'opa', mama: 'mama', tata: 'papa', tanta: 'tante', tio: 'oom', ruman: 'broer of zus', primo: 'neef', prima: 'nicht' };
AVD.boom = (vak, o, api) => {
  let nu = null, fout = 0, klaar = 0; const L = shuffle(o.leeg.slice());
  vak.innerHTML = `<div class="pp-boom">${PPBOOM.map(r => `<div class="pb-rij">${r.map(w => w === 'ik' ? '<div class="pb-w ik"><em>⭐</em><b>jij</b></div>' : `<button class="pb-w ${o.leeg.includes(w) ? 'leeg' : ''}" data-w="${w}"><em>${PPW[w].e}</em><small>${PPROL[w]}</small><b>${o.leeg.includes(w) ? '?' : ppP(w)}</b></button>`).join('')}</div>`).join('')}<div class="pb-bank">${L.map(w => `<button class="av-tegel" data-n="${w}">${ppP(w)}</button>`).join('')}</div></div>`;
  const pak = b => { nu = b; $$('.av-tegel', vak).forEach(x => x.classList.toggle('aan', x === b)); };
  const hang = (b, d) => { if (!b || !d.classList.contains('leeg')) return; const w = b.dataset.n, x = d.dataset.w; if (w === x) { klaar++; b.classList.add('weg'); b.disabled = true; d.classList.remove('leeg'); d.classList.add('goed'); $('b', d).innerHTML = ppP(w); AVG.goed(klaar); avFx('vonk', d, 10); move(d, 'pop'); pak(null); if (klaar === L.length) setTimeout(() => api.leeft() && api.klaar({ fout }), 800); } else { fout++; AVG.boing(); shake(d); pak(null); api.zeg('wela', 'lach', `Nee dushi, ${ppP(w)} is ${PPW[w].b}. ${PPW[w].h}`); } };
  $$('.av-tegel', vak).forEach(b => avSleep(b, { doelen: () => $$('.pb-w.leeg', vak), los: d => hang(b, d), tik: () => { AVG.tik(); pak(nu === b ? null : b); }, mag: () => !b.disabled }));
  $$('button.pb-w', vak).forEach(d => d.onclick = () => { if (!d.classList.contains('leeg')) { AVG.tik(); speakNL(papZeg(d.dataset.w), d); return; } if (nu) hang(nu, d); else { AVG.tik(); api.zeg('wela', 'praat', 'Pak eerst een naamkaartje, dushi. En hang het dan bij de goede foto.'); } });
};
AVD.boom.robot = () => [{ fout: 0 }];

/** Geef de dieren hun kleur terug. opdracht = [[dier, kleur], …] => { fout } */
AVD.verf = (vak, o, api) => {
  let i = 0, fout = 0, k = null; const af = {}, ds = shuffle(o.opdracht.map(x => x[0])), kl = shuffle([...new Set([...o.opdracht.map(x => x[1]), ...(o.extra || [])])]);
  vak.innerHTML = `<div class="pp-verfd"><div class="pv-roep"></div><div class="pvd-dieren">${ds.map(d => `<button data-d="${d}" aria-label="${PPW[d].b}">${ppDier(d)}</button>`).join('')}</div><div class="pvd-pot">${kl.map(c => `<button data-k="${c}" style="--k:${PPKL[c]}" aria-label="${PPW[c].b}"><i></i></button>`).join('')}</div></div>`;
  const zet = () => { const [d, c] = o.opdracht[i]; $('.pv-roep', vak).innerHTML = `${ppP(d + ' ' + c)} ${woOor(papZeg(d) + ' ' + papZeg(c))}`; move($('.pv-roep', vak), 'pop'); };
  const kiesK = c => { k = c; $$('.pvd-pot button', vak).forEach(x => x.classList.toggle('aan', x.dataset.k === c)); };
  const smeer = (c, el) => { const d = el.dataset.d, [gd, gk] = o.opdracht[i] || []; if (!gd || af[d]) return; if (!c) { AVG.tik(); api.zeg('koko', 'praat', 'Pak eerst een pot verf. Tik dan op het dier.'); return; }
    if (d === gd && c === gk) { af[d] = 1; el.innerHTML = ppDier(d, c, 'nat'); AVG.plop(); AVG.goed(++i); avFx('vonk', el, 14); move(el, 'dance'); kiesK(null); if (i === o.opdracht.length) { $('.pv-roep', vak).innerHTML = '🎨'; setTimeout(() => api.leeft() && api.klaar({ fout }), 900); } else zet(); }
    else { fout++; AVG.boing(); shake(el); api.zeg('koko', 'lach', d !== gd ? `Dat is de ${ppP(d)}, de ${PPW[d].b}. We zoeken de ${ppP(gd)}! Dat is het <b>eerste</b> woord.` : `Het dier klopt! Maar deze verf is ${ppP(c)}. We willen ${ppP(gk)}. ${PPW[gk].h}`); } };
  $$('.pvd-pot button', vak).forEach(b => avSleep(b, { doelen: () => $$('.pvd-dieren button', vak).filter(x => !af[x.dataset.d]), los: el => smeer(b.dataset.k, el), tik: () => { AVG.tik(); kiesK(k === b.dataset.k ? null : b.dataset.k); } }));
  $$('.pvd-dieren button', vak).forEach(el => el.onclick = () => smeer(k, el)); zet();
};
AVD.verf.robot = () => [{ fout: 0 }];

/* ---------- 4. de vragen ---------- */
const ppStap = w => [[`${ppP(w)} betekent: <b>${w.b}</b>. Zeg het eens hardop.`, ppKaart(w)], [w.h, ppKaart(w)]];
const ppAnder = (w, n, l = PPT[w.th]) => shuffle(l.filter(x => x !== w && x.b !== w.b && !w.n.includes(x.w) && !x.n.includes(w.w))).slice(0, n);
const ppGelijk = w => w.replace(/[òó]/g, 'o').replace(/è/g, 'e').replace(/á/g, 'a').replace(/ñ/g, 'n');
function ppQ(w, typ) {
  const b = { w: 'koko', m: 'denk', wo: w, typ, waarom: `${ppP(w)} betekent: <b>${w.b}</b>.`, stappen: ppStap(w), hint: w.h };
  if (typ === 'nl') return avKT(`Wat betekent ${ppP(w)}?`, w.b, ppAnder(w, 2).map(x => [x.b, 'pp-betek']), { ...b, antw: w.b, vis: ppGroot(w) });
  if (typ === 'gat') return avKT('Welk woord past in de zin?', ppP(w), ppAnder(w, 2).map(x => [ppP(x), 'pp-betek']), { ...b, antw: ppP(w), vis: tlK(w.z.replace('~', '<span class="tl-gat"></span>')) });
  if (typ === 'typ') return { ...b, t: 'Typ het in het <b>Papiamentu</b>.', vis: avKol(`<div class="brem groot">${w.e}</div>`, w.b), k: 'woord', a: [...new Set([w.w, ppGelijk(w.w)])], antw: ppP(w), extra: PPSTUK, voor: '', na: '', hint: `Het begint met <b>${w.w.slice(0, 2)}</b> en heeft ${w.w.replace(/ /g, '').length} letters. Streepjes op letters mag je vergeten.`, mis: () => 'pp-typ' };
  return avKT('Hoe zeg je dit in het <b>Papiamentu</b>?', ppP(w), ppAnder(w, 2).map(x => [ppP(x), 'pp-betek']), { ...b, typ: 'plaat', antw: ppP(w), vis: avKol(`<div class="brem groot">${w.e}</div>`, w.b) });
}
const PPZAK = {}, ppPak = (th, f = () => true) => { if (!PPZAK[th] || !PPZAK[th].length) PPZAK[th] = shuffle(PPT[th].slice()); let w = PPZAK[th].pop(); while (!f(w)) { if (!PPZAK[th].length) PPZAK[th] = shuffle(PPT[th].slice()); w = PPZAK[th].pop(); } return w; };
const ppTyp = w => w.w.length <= 11 && !/\?/.test(w.w);
/** De gewone mix per niveau. extra(n) = een vraag die alleen bij dit hoofdstuk hoort. */
function ppGen(th, n, extra) {
  if (extra && Math.random() < [0, .2, .4, .5, .5][n]) { const q = extra(n); if (q) return q; }
  if (n === 1) return ppQ(ppPak(th, w => !w.ez), kies(['plaat', 'nl'])); if (n === 2) return ppQ(ppPak(th), kies(['nl', 'gat', 'plaat'])); if (n === 3) return ppQ(ppPak(th), 'gat');
  return ppQ(ppPak(th, ppTyp), kies(['typ', 'typ', 'gat']));
}
/* groeten: hoe laat is het? */
const PPUUR = [7, 8, 9, 10, 11, 13, 14, 15, 16, 17, 20, 21, 22], ppDeel = u => u < 12 ? 'Bon dia' : u < 19 ? 'Bon tardi' : 'Bon nochi';
function ppKlokQ() { const u = kies(PPUUR), g = PPW[ppDeel(u)]; return avKT(`Het is <b>${u} uur</b>. Wat zeg je tegen de poort?`, ppP(g), ['Bon dia', 'Bon tardi', 'Bon nochi'].filter(x => x !== g.w).map(x => [ppP(x), 'pp-tijd']), { w: 'koko', m: 'denk', wo: g, uur: u, typ: 'uur', vis: avDig(u, 0), antw: ppP(g), hint: 'Is de zon al over het hoogste punt? Of is het al donker?', waarom: `Om ${u} uur is het ${u < 12 ? 'ochtend' : u < 19 ? 'middag' : 'avond'}. Dus: ${ppP(g)}!`, stappen: [['Van de ochtend tot 12 uur: ' + ppP('Bon dia') + '. Van 12 uur tot het donker wordt: ' + ppP('Bon tardi') + '. Is het donker? ' + ppP('Bon nochi') + '.', ppRij('Bon dia', 'Bon tardi', 'Bon nochi')], [`${u} uur is ${u < 12 ? 'vóór 12 uur' : u < 19 ? 'na 12 uur, en het is nog licht' : 'als het donker is'}.`, avDig(u, 0)]] }); }
/* bellen: wat zeg je terug? */
const PPBEL = [['Kon ta bai?', 'Mi ta bon, danki.', ['Mi yama Zap.', 'Bon bini!'], 'Ze vraagt hoe het met je gaat.'], ['Kon bo yama?', 'Mi yama Zap.', ['Mi ta bon.', 'Mi tin hamber.'], 'Ze vraagt hoe je heet.'], ['Bon dia!', 'Bon dia, Wela!', ['Te aworo!', 'Mi yama Zap.'], 'Ze groet je in de ochtend. Dan groet jij terug.'], ['Bon nochi!', 'Bon nochi, Wela!', ['Bon dia, Wela!', 'Por fabor!'], 'Het is avond. Ze groet je.'], ['Bon tardi!', 'Bon tardi, Wela!', ['Bon nochi, Wela!', 'Mi tin hamber.'], 'Het is middag. Ze groet je.'], ['Te aworo!', 'Ayó, Wela!', ['Bon bini, Wela!', 'Kon bo yama?'], 'Ze gaat ophangen. Tot straks!'], ['Mi stima bo.', 'Mi stima bo, Wela!', ['Mi tin hamber.', 'Kon bo yama?'], 'Ze zegt dat ze van je houdt.'], ['Bon bini!', 'Danki, Wela!', ['Ayó, Wela!', 'Mi yama Zap.'], 'Ze heet je welkom.']];
function ppBelQ() { const [v, g, f, n] = kies(PPBEL); return avKT(`Wela zegt: ${ppP('"' + v + '"')} Wat zeg jij terug?`, ppP(g), f.map(x => [ppP(x), 'pp-gesp']), { w: 'wela', m: 'praat', typ: 'bel', bel: v, vis: ppBel('zwaai', ppP(v)), antw: ppP(g), hint: n, waarom: `${n} Dus zeg je: ${ppP(g)}`, stappen: [[`${n}`, ppBel('praat', ppP(v))], [`Dan past dit antwoord: ${ppP(g)}`, tlK(ppP(g))]] }); }
const PPPRAAT = [['Bon dia!', 'Bon dia! Kon ta bai?', 'Mi ta bon, danki.', 'Te aworo!'], ['Bon bini! Kon bo yama?', 'Mi yama Sok.', 'Kon ta bai, Sok?', 'Mi ta bon, danki. Ayó!'], ['Bon nochi, Wela!', 'Bon nochi! Kon ta bai?', 'Mi ta bon. Mi tin hamber!', 'Bon bini!']];
function ppPraatQ() { const g = kies(PPPRAAT), juist = g.join('|'); return { t: 'Zet het gesprekje in de goede volgorde.', w: 'wela', m: 'denk', typ: 'praat', k: 'doe', ding: 'volgorde', o: { items: g.map((x, i) => ({ h: `${i % 2 ? '🟣' : '🟠'} ${ppP(x)}`, v: x })) }, goed: u => u.rij.join('|') === juist, antw: g.map(x => ppP(x)).join(' › '), std: 'pp-gesp', hint: 'Eerst zeg je hallo. Dan komt een vraag, en daarna pas het antwoord. Doei komt op het laatst.', waarom: 'Hallo, vraag, antwoord, doei. Zo gaat bijna elk gesprek.', stappen: g.map((x, i) => [['Eerst de groet.', 'Dan iets terug, of een vraag.', 'Daarna het antwoord.', 'En het laatste stukje.'][i], tlK(ppP(x))]) }; }
/* familie: van wie ben jij de wat? */
const PPFAM = [['de moeder van je mama', 'wela', ['tanta', 'prima']], ['de vader van je papa', 'welo', ['tio', 'primo']], ['de zus van je papa', 'tanta', ['prima', 'wela']], ['de zus van je mama', 'tanta', ['wela', 'prima']], ['de broer van je mama', 'tio', ['primo', 'welo']], ['de broer van je papa', 'tio', ['welo', 'primo']], ['de zoon van je tante', 'primo', ['tio', 'prima']], ['de dochter van je oom', 'prima', ['primo', 'tanta']], ['het andere kind van je papa en mama', 'ruman', ['primo', 'tio']], ['de man van je oma', 'welo', ['tata', 'tio']], ['de vrouw van je opa', 'wela', ['mama', 'tanta']]];
const PPFNL = { mama: 'mama', papa: 'tata', tante: 'tanta', oom: 'tio', oma: 'wela', opa: 'welo' };
function ppFamQ(n) { const [s, g, f] = kies(PPFAM), w = PPW[g], pap = n >= 3, zin = pap ? s.replace(/\b(mama|papa|tante|oom|oma|opa)\b/g, m => ppP(PPFNL[m])) : s; return avKT(`Wie is dat: <b>${zin}</b>?`, ppP(g), f.map(x => [ppP(x), 'pp-fam']), { w: 'wela', m: 'denk', wo: w, typ: 'fam', fam: s, antw: ppP(g), hint: `Dat is in het Nederlands je ${PPROL[g]}.`, waarom: `${dtHoofd(s)} is je ${PPROL[g]}. En dat is: ${ppP(g)}.`, stappen: [[`Zoek het eerst op in het Nederlands. ${dtHoofd(s)}: dat is je <b>${PPROL[g]}</b>.`, ppBoomVis(g)], [`${dtHoofd(PPROL[g])} heet in het Papiamentu ${ppP(g)}. ${w.h}`, ppKaart(w)]] }); }
const ppBoomVis = g => `<div class="pp-boom mini">${PPBOOM.map(r => `<div class="pb-rij">${r.map(w => w === 'ik' ? '<div class="pb-w ik"><em>⭐</em></div>' : `<div class="pb-w ${w === g ? 'goed' : ''}"><em>${PPW[w].e}</em><small>${PPROL[w]}</small></div>`).join('')}</div>`).join('')}</div>`;
/* eten: wat hoort erbij? */
const PPSOORT = [['Wat kun je <b>drinken</b>?', ['awa', 'lechi'], ['pan', 'keshi', 'webu', 'bakoba', 'aros'], 'drinken'], ['Wat is <b>fruit</b>?', ['bakoba', 'patia'], ['keshi', 'pan', 'piská', 'webu', 'galiña'], 'fruit'], ['Wat komt uit de <b>zee</b>?', ['piská'], ['pan', 'galiña', 'patia', 'keshi'], 'uit de zee'], ['Wat komt uit een <b>kip</b>?', ['webu'], ['lechi', 'patia', 'pan', 'aros'], 'uit een kip'], ['Mek wil een boterham smeren. Wat heeft hij <b>eerst</b> nodig?', ['pan'], ['awa', 'sòpi', 'patia', 'aros'], 'een boterham']];
function ppSoortQ() { const [t, g, f, s] = kies(PPSOORT), a = kies(g), w = PPW[a]; return avKT(t, ppP(a), shuffle(f.slice()).slice(0, 2).map(x => [ppP(x), x === 'awa' && a === 'pan' ? 'pp-vals' : 'pp-betek']), { w: 'koko', m: 'denk', wo: w, typ: 'soort', srt: s, antw: ppP(a), hint: w.h, waarom: `${ppP(a)} betekent ${w.b}. Dat hoort bij: ${s}.`, stappen: ppStap(w) }); }
/* getallen: sommen in het Papiamentu */
function ppSomQ(n) {
  const a = rnd(1, n < 3 ? 4 : 6), b = rnd(1, n < 3 ? 4 : 6), min = n >= 3 && Math.random() < .5, x = min ? a + b : a, y = b, g = min ? a : a + b, W = PPG[g], som = `${x}${min ? '-' : '+'}${y}`, t = `${ppP(PPG[x])} ${min ? '−' : '+'} ${ppP(PPG[y])} = ?`;
  const u = { w: 'zap', m: 'denk', wo: W, typ: 'som', psom: som, hint: `Maak er eerst cijfers van. ${PPG[x].w} is ${x}.`, waarom: `${x} ${min ? '−' : '+'} ${y} = ${g}, en ${g} is ${ppP(W)}.`, antw: ppP(W), stappen: [[`${ppP(PPG[x])} is ${x}. ${ppP(PPG[y])} is ${y}.`, tlK(`${x} ${min ? '−' : '+'} ${y}`)], [`Samen is dat ${g}. En ${g} heet ${ppP(W)}.`, ppKaart(W)]] };
  if (n === 1 || Math.random() < .35) return avN(`Hoeveel is <b>${t.replace(' = ?', '')}</b>? Typ het cijfer.`, g, { ...u, som, antw: String(g), std: 'pp-tel' });
  const f = [...new Set([g + 1, g - 1, g + 2, y, x])].filter(z => z >= 1 && z <= 12 && z !== g).slice(0, 4); return avKT(`<b>${t}</b>`, ppP(W), shuffle(f).slice(0, 2).map(z => [ppP(PPG[z]), 'pp-tel']), u);
}
function ppVolgQ() { const s = rnd(1, 9), na = Math.random() < .6, W = PPG[na ? s + 3 : s], l = [s, s + 1, s + 2, s + 3], h = l.map(z => z === W.g ? '<span class="tl-gat"></span>' : ppP(PPG[z])).join(' · '); return avKT('Welke krab ontbreekt in de rij?', ppP(W), shuffle(PPT.tel.map(x => x.g).filter(z => !l.includes(z))).sort((x, y) => Math.abs(x - W.g) - Math.abs(y - W.g)).slice(0, 2).map(z => [ppP(PPG[z]), 'pp-tel']), { w: 'knip', m: 'denk', wo: W, typ: 'rij', rijtje: l, vis: tlK(h), antw: ppP(W), hint: 'Tel hardop mee vanaf <b>un</b>. Dan rolt hij er vanzelf uit.', waarom: `${l.join(', ')}. Dus nummer ${W.g}: ${ppP(W)}.`, stappen: [[`Maak er cijfers van: ${l.map(z => z === W.g ? '?' : z).join(', ')}.`, tlK(l.map(z => z === W.g ? '?' : z).join(' · '))], [`Er mist een ${W.g}. ${W.h}`, ppKaart(W)]] }); }
function ppGrootQ(n) {
  if (n >= 3 && Math.random() < .4) { const [s, g] = kies([['shen+shen', 200], ['binti+binti', 40], ['shen+dies', 110], ['mil+shen', 1100], ['binti+dies', 30], ['mil+mil', 2000], ['shen+binti', 120]]), [x, y] = s.split('+'); return avN(`Hoeveel is <b>${ppP(x)} + ${ppP(y)}</b>? Typ het getal.`, g, { l: 5, w: 'zap', m: 'denk', typ: 'gsom', som: `${PPW[x].g}+${PPW[y].g}`, std: 'pp-tel', antw: String(g), hint: `${ppP(x)} is ${PPW[x].g}.`, waarom: `${PPW[x].g} + ${PPW[y].g} = ${g}.`, stappen: [[`${ppP(x)} is ${PPW[x].g} en ${ppP(y)} is ${PPW[y].g}.`, tlK(`${PPW[x].g} + ${PPW[y].g}`)]] }); }
  const g = rnd(13, 19), r = g - 10, W = PPG[g]; if (n === 1 || Math.random() < .4) return avN(`Welk getal is ${ppP(W)}? Typ het cijfer.`, g, { w: 'koko', m: 'denk', wo: W, typ: 'lees', pgetal: g, std: 'pp-dies', antw: String(g), vis: ppGroot(W), hint: `Hoor je <b>dies</b>? Dat is 10. En dan ${ppP(PPG[r])} erbij.`, waarom: `dies = 10, ${PPG[r].w} = ${r}. Samen ${g}.`, stappen: [['Knip het woord in twee wagons.', tlRij(tlW('dies', PPG[r].w))], [`10 en ${r}. Dat is ${g}.`, tlK(`10 + ${r} = <b>${g}</b>`)]] });
  return avKT(`Welk woord is <b>${g}</b>?`, ppP(W), shuffle([13, 14, 15, 16, 17, 18, 19].filter(z => z !== g)).slice(0, 2).map(z => [ppP(PPG[z]), 'pp-dies']), { w: 'koko', m: 'denk', wo: W, typ: 'bouw', pgetal: g, vis: `<div class="brem groot">${W.e}</div>`, antw: ppP(W), hint: `Hoeveel is het meer dan tien? Plak dat achter ${ppP('dies')}.`, waarom: `${g} is 10 + ${r}. Dus dies + ${PPG[r].w}.`, stappen: [[`${g} is 10 en nog ${r}.`, tlK(`10 + ${r}`)], [`10 is dies, ${r} is ${PPG[r].w}. Plak ze aan elkaar.`, tlRij(tlW('dies', PPG[r].w))]] });
}
/* dieren + kleuren: eerst het dier, dan de kleur */
function ppKlQ(n) {
  const d = kies(Object.keys(PPDIER)), ks = shuffle(Object.keys(PPKL).filter(x => x !== 'blanku')), k = ks[0], k2 = ks[1], g = `${d} ${k}`, D2 = PPW[d], K = PPW[k];
  const o = { w: 'koko', m: 'denk', wo: K, typ: 'klds', dk: [d, k], hint: 'Eerst het <b>dier</b>. Daarna pas de <b>kleur</b>.', waarom: `Eerst het dier (${ppP(d)}), dan de kleur (${ppP(k)}). ${ppP(g)}!`, stappen: [[`Welk dier is het? Een ${D2.b}: ${ppP(d)}. Die zeg je eerst.`, ppDier(d)], [`En de kleur? ${dtHoofd(K.b)}: ${ppP(k)}. Die komt erachter.`, ppDier(d, k)]] };
  if (n < 3 || Math.random() < .4) { const a2 = kies(Object.keys(PPDIER).filter(x => x !== d)); return avKT(`Welk plaatje is ${ppP(g)}?`, 'A', [], { ...o, antw: ppDier(d, k), k: 'kies', a: g, op: shuffle([[g, d, k], [`${d} ${k2}`, d, k2], [`${a2} ${k}`, a2, k]]).map(([v, x, y]) => ({ v, h: ppDier(x, y), mis: 'pp-betek' })) }); }
  return avKT('Hoe heet dit dier, met zijn kleur erbij?', ppP(g), [[ppP(`${k} ${d}`), 'pp-kleur'], [ppP(`${d} ${k2}`), 'pp-betek']], { ...o, vis: ppDier(d, k), antw: ppP(g) });
}

/** Een oud Papiamentu-woord tussendoor in een andere les. */
async function ppTussen(a, w, b) {
  a.figuren(['koko', 'zwaai']); await a.zeg('koko', 'zwaai', kies(['Psst! Even pauze. Ik kwam langs met soep, en met één oud woord.', 'Stop, stop! Mijn hemd is een woord vergeten. Weet jij het nog?', 'Eerst een hap, dan een woord, dan mag je weer verder. Zo hoort het.']), { toon: '' });
  const r = await a.vraag(ppQ(w, b < 1 ? 'plaat' : b < 2 ? 'nl' : b < 3 || !ppTyp(w) ? 'gat' : 'typ'));
  if (a.leeft()) await a.zeg('koko', r.ok ? 'hart' : 'troost', r.ok ? 'Ja! Je hebt het bewaard. Hier, een denkbeeldige pastechi. Ga maar gauw verder!' : 'Geeft niks, dushi. Ik kom morgen weer langs. Met hetzelfde woord, en nieuwe soep.', { toon: ppKaart(w) });
}

/* ---------- 5. welke fout is het, en drie keer anders uitleggen ---------- */
const ppWq = q => (q && q.wo && q.wo.pp ? q.wo : PPW['Bon dia']), ppG0 = q => (q && q.pgetal) || (q && q.wo && q.wo.g > 10 && q.wo.g < 20 ? q.wo.g : 14);
avMis({
  'pp-betek': { ouder: 'Weet nog niet zeker wat sommige woorden in het Papiamentu betekenen.', tip: 'Gebruik drie woorden vandaag echt, bijvoorbeeld aan tafel: "Mag ik de awa?" Heeft de familie een woord al ingesproken in de Ouderhoek? Dan hoort je kind jullie stem.', uit: [
    q => ({ w: 'koko', m: 'troost', t: `Geeft niks, dushi. Kijk en zeg het na: ${ppP(ppWq(q))}. Dat is <b>${ppWq(q).b}</b>.`, vis: ppKaart(ppWq(q)) }),
    q => ({ w: 'mek', m: 'idee', t: `Ik onthoud het met iets raars: <i>${ppWq(q).h}</i>`, vis: ppKaart(ppWq(q)) }),
    q => ({ w: 'zap', m: 'denk', t: 'Zet het woord in een zin. Dan snap je het vanzelf.', vis: tlK(ppZ(ppWq(q))) })] },
  'pp-tijd': { ouder: 'Haalt goedemorgen, goedemiddag en goedenavond in het Papiamentu nog door elkaar.', tip: 'Groet elkaar vandaag drie keer: bij het ontbijt, na school en voor het slapen.', uit: [
    () => ({ w: 'koko', m: 'wijs', t: `Kijk naar buiten. Ochtend: ${ppP('Bon dia')}. Middag: ${ppP('Bon tardi')}. Donker: ${ppP('Bon nochi')}.`, vis: ppRij('Bon dia', 'Bon tardi', 'Bon nochi') }),
    () => ({ w: 'mek', m: 'lach', t: 'Denk aan mijn eten! Ontbijt is bon dia. Een stuk taart is bon tardi. En in het donker sluip ik naar de koelkast: bon nochi.', vis: tlEm('🥣 🍰 🌙', 'ontbijt, taart, koelkast') }),
    q => ({ w: 'zap', m: 'idee', t: `Vergelijk met <b>12 uur</b>. Ervoor is ochtend. Erna is middag, tot het donker wordt.${q && q.uur ? ` En nu is het ${q.uur} uur.` : ''}`, vis: q && q.uur ? avDig(q.uur, 0) : avDig(12, 0) })] },
  'pp-gesp': { ouder: 'Zoekt nog welk antwoord bij welke vraag past in een gesprekje.', tip: 'Speel telefoontje: jij bent Wela en vraagt "Kon ta bai?". Draai daarna de rollen om.', uit: [
    q => ({ w: 'wela', m: 'lach', t: `Hihi, dat past niet bij mijn vraag! ${(PPBEL.find(x => q && x[0] === q.bel) || PPBEL[0])[3]} Wat zou je dan in het Nederlands zeggen?`, vis: ppBel('lach') }),
    () => ({ w: 'koko', m: 'wijs', t: `Let op één woord. Hoor je ${ppP('yama')}? Dan gaat het over een naam. Hoor je ${ppP('bon')}? Dan gaat het over goed.`, vis: tlRij(tlW('yama', '', '', 'naam'), tlW('bon', '', '', 'goed')) }),
    () => ({ w: 'zap', m: 'idee', t: 'Een gesprek is pingpong. Hallo, hallo terug. Vraag, antwoord. Doei, doei terug. Welk balletje sla jij terug?', vis: tlEm('🏓', 'ping, pong') })] },
  'pp-fam': { ouder: 'Haalt familieleden in het Papiamentu nog door elkaar.', tip: 'Pak een familiefoto en noem iedereen: wela, welo, tio, tanta, primo, prima.', uit: [
    q => ({ w: 'wela', m: 'wijs', t: `Loop met je vinger door de boom, dushi. Begin bij de ster, dat ben jij. ${q && q.fam ? `Zoek ${q.fam}.` : ''}`, vis: ppBoomVis(ppWq(q).th === 'fam' ? ppWq(q).w : 'wela') }),
    () => ({ w: 'koko', m: 'idee', t: `De laatste letter verklapt het! Een <b>o</b> is een man of jongen: ${ppP('welo')}, ${ppP('tio')}, ${ppP('primo')}. Een <b>a</b> is een vrouw of meisje: ${ppP('wela')}, ${ppP('tanta')}, ${ppP('prima')}.`, vis: tlRij(tlW('wel', 'o', '👴'), tlW('wel', 'a', '👵')) }),
    q => ({ w: 'mek', m: 'denk', t: `Eerst in het Nederlands. Dat is je <b>${ppWq(q).th === 'fam' ? ppWq(q).b : 'oma'}</b>. En hoe heette die ook alweer?`, vis: ppWq(q).th === 'fam' ? ppKaart(ppWq(q)) : ppKaart(PPW.wela) })] },
  'pp-vals': { ouder: 'Trapt nog in woorden die op Nederlands lijken, maar iets anders betekenen (zoals pan = brood).', tip: 'Maak samen een lijstje van nep-vrienden: pan is brood, para is vogel, prima is nicht.', uit: [
    () => ({ w: 'koko', m: 'lach', t: `Een nep-vriend! ${ppP('pan')} klinkt als een pan, maar je kunt het opeten. Het is <b>brood</b>.`, vis: ppKaart(PPW.pan) }),
    () => ({ w: 'mek', m: 'oeps', t: 'Ik heb ook eens in een echte pan gebeten. Nu weet ik het voor altijd. Mijn tand ook.', vis: tlEm('🍞', 'dit is pan') }),
    () => ({ w: 'zap', m: 'idee', t: `Dit zijn de grootste foppers. Leer ze uit je hoofd.`, vis: ppRij('pan', 'para', 'prima') })] },
  'pp-tel': { ouder: 'Moet de getallen in het Papiamentu nog oefenen.', tip: 'Tel samen de trap op: un, dos, tres… En terug naar beneden.', uit: [
    () => ({ w: 'knip', m: 'wijs', t: 'Klik klak, tel mee op je scharen! Eh, vingers.', vis: `<div class="pp-tabel">${PPT.tel.slice(0, 10).map(w => `<span><b>${w.g}</b>${ppP(w)}</span>`).join('')}</div>` }),
    q => ({ w: 'zap', m: 'idee', t: `Maak er eerst gewone cijfers van. ${q && q.psom ? `Hier staat: <b>${q.psom.replace('-', ' − ').replace('+', ' + ')}</b>.` : 'Dan is het een gewone som.'} Reken dat uit. En dan pas terug naar het Papiamentu.`, vis: q && q.psom ? tlK(q.psom.replace('-', ' − ').replace('+', ' + ') + ' = ?') : tlEm('🔢') }),
    q => ({ w: 'mek', m: 'lach', t: `Mijn trucje: ${ppWq(q).g ? ppWq(q).h : PPG[4].h}`, vis: ppWq(q).g ? ppKaart(ppWq(q)) : ppKaart(PPG[4]) })] },
  'pp-dies': { ouder: 'Ziet nog niet goed dat 11 tot en met 19 bestaan uit "dies" (10) plus een klein getal.', tip: 'Zeg een getal tussen 10 en 20. Je kind zegt eerst hoeveel er bij tien komt, en daarna het woord.', uit: [
    q => ({ w: 'koko', m: 'wijs', t: `Het is een treintje. Voorop rijdt ${ppP('dies')}, tien. Erachter hangt hoeveel er nog bij komt.`, vis: tlRij(tlW('dies', PPG[ppG0(q) - 10].w)) }),
    q => ({ w: 'zap', m: 'denk', t: `Haal <b>dies</b> eraf. Wat hou je over? ${ppP(PPG[ppG0(q) - 10])}. Dat is ${ppG0(q) - 10}.`, vis: tlK(`10 + ${ppG0(q) - 10}`) }),
    () => ({ w: 'knal', m: 'lach', t: 'KNAL! In het Nederlands zeg je drie-tien, achterstevoren! Hier staat de tien netjes voorop. Dies-tres. Tien-drie. Prachtig!', vis: tlRij(tlW('drie', 'tien', '🇳🇱'), tlW('dies', 'tres', '🇨🇼')) })] },
  'pp-kleur': { ouder: 'Zet de kleur nog voor het woord. In het Papiamentu komt de kleur erachter.', tip: 'Wijs dingen aan en zeg ze op z\'n Papiamentu\'s: eerst het ding, dan de kleur.', uit: [
    () => ({ w: 'koko', m: 'wijs', t: 'In het Nederlands zeg je: <b>blauwe</b> krab. Bij ons komt de krab eerst! Dan pas de kleur.', vis: tlRij(tlW('blauwe', 'krab', '🇳🇱'), tlW('kangreu', 'blou', '🇨🇼')) }),
    () => ({ w: 'mek', m: 'lach', t: 'Je ziet éérst het beest en roept: AAAH, EEN SLANG! Daarna pas denk je: o, hij is groen.', vis: ppDier('kolebra', 'bèrdè') }),
    q => ({ w: 'zap', m: 'idee', t: `Dier, kleur. Dier, kleur. Klap erbij!${q && q.dk ? ` ${ppP(q.dk[0])}, klap, ${ppP(q.dk[1])}, klap.` : ''}`, vis: q && q.dk ? ppDier(...q.dk) : ppDier('piská', 'kòrá') })] },
  'pp-typ': { ouder: 'Kent het woord, maar de spelling in het Papiamentu is nog lastig.', tip: 'Papiamentu schrijf je bijna zoals je het hoort: u is oe, sh is sj, ch is tsj.', uit: [
    q => ({ w: 'koko', m: 'troost', t: `Bijna! Kijk goed naar elke letter: ${ppP(ppWq(q))}.`, vis: ppKaart(ppWq(q)) }),
    () => ({ w: 'zap', m: 'idee', t: 'Schrijf je oe? Dan is het <b>u</b>. Schrijf je sj? Dan is het <b>sh</b>. En tsj is <b>ch</b>.', vis: tlRij(tlW('u', '', '', 'oe'), tlW('sh', '', '', 'sj'), tlW('ch', '', '', 'tsj')) }),
    q => ({ w: 'mek', m: 'feral', t: `Ik heb er een hap uit genomen. Zo was het: ${ppP(ppWq(q))}.`, vis: tlRij(tlW(ppWq(q).w.slice(0, 3), '…'), tlW(ppWq(q).w)) })] },
});

/* ---------- 6. de hoofdstukken ---------- */
const ppSamen = (th, o) => async a => {
  const l = o.woorden ? ppL(...o.woorden) : shuffle(PPT[th].filter(w => !w.ez)).slice(0, 2); a.figuren([o.maat || 'zap', 'blij']); await a.zeg(o.maat || 'zap', 'blij', o.start);
  await a.vraag({ ...ppQ(l[0], 'plaat'), w: o.maat || 'zap' }); await a.vraag({ ...ppQ(l[1], 'gat'), w: o.maat || 'zap' }); if (o.derde) await a.vraag(o.derde());
  const u = await a.doe('gekzin', { delen: o.gek, wie: 'mek', vraag: 'Maak je <b>eigen</b> gekke zin. Tik op de vakjes. Fout bestaat hier niet.', goed: () => true, stil: 1 }); if (!a.leeft() || !u) return;
  await a.zeg('mek', 'lach', o.gekna, { toon: tlK(`"${u.txt}"`), geluid: 'feest' });
};
const ppK = (...l) => l.map(w => ppP(w));

const PPHG = [
  { id: 'pp1', ico: '🚪', titel: 'De poort die alleen groeten lust', kan: 'iemand groeten, bedanken en gedag zeggen in het Papiamentu', decor: 'kunuku', prijs: 'groetpoort', prijsnaam: 'De beleefde poort',
    async verhaal(a) {
      a.figuren(['koko', 'zwaai'], ['mek', 'blij']);
      await a.zeg('koko', 'zwaai', `${ppP('Bon bini')}! Welkom op mijn kunuku. Dat is een lapje grond met een huisje, een geit en een pan soep.`, { toon: '' });
      await a.zeg('mek', 'feral', 'SOEP? Waar? Aan de kant, ik ruik wortel!', { geluid: 'hap' });
      await a.zeg('koko', 'schrik', 'Wacht! Er staat een poort voor. En die is nogal… deftig.', { toon: ppPoort('dicht', 'de poort') });
      await a.zeg('mek', 'blij', 'Hoi poort. Doe eens open.');
      await a.zeg('koko', 'oeps', 'De poort zegt: NEE. Hij vindt "hoi" geen groet.', { toon: ppPoort('boos', 'NEE.'), geluid: 'boing', schud: 1 });
      await a.zeg('blik', 'zeker', 'Aan de kant! Poort! Ik, ridder Blik, beveel je: OPEN!');
      await a.zeg('koko', 'lach', 'Nu zegt hij: NEE, en je deksel zit scheef.', { toon: ppPoort('boos', 'NEE. En je deksel zit scheef.'), geluid: 'boing' });
      await a.zeg('koko', 'wijs', 'Hij spreekt alleen <b>Papiamentu</b>. Groet hem netjes, en hij gaat open. Help jij Mek? Hij kauwt al op het hek.');
    },
    async ontdek(a) {
      await a.doe('zon', { wie: 'koko', vraag: 'Schuif de zon door de dag. Kijk wat mijn hemd roept!', goed: () => true, stil: 1 });
      await a.zeg('koko', 'blij', `Zie je? De groet draait mee met de zon. Nu nog vier woorden die elke poort lust.`, { toon: '' });
      await a.doe('ppkaart', { woorden: ppL('Por fabor', 'Danki', 'Masha danki', 'Ayó'), wie: 'koko', vraag: 'Draai de kaartjes om. Zeg ze hardop, dan luistert de poort mee.', goed: () => true, stil: 1 });
      await a.doe('koppel', { pp: 'koko', woorden: ppL('Bon dia', 'Bon tardi', 'Bon nochi', 'Bon bini'), wie: 'koko', vraag: 'Hang elke groet bij wat hij betekent.', goed: () => true });
      await a.doe('koppel', { pp: 'koko', woorden: ppL('Por fabor', 'Danki', 'Masha danki', 'Ayó'), wie: 'mek', m: 'feral', vraag: 'En deze! Snel, de soep wordt koud!', goed: () => true });
    },
    async kijk(a) {
      await a.zeg('koko', 'denk', 'Kijk, ik doe het voor. Ik sta voor de poort. Eerst kijk ik… naar boven. Waar staat de zon?', { toon: ppPoort('dicht') });
      await a.zeg('koko', 'idee', `Hij is over het hoogste punt heen. Het is drie uur. Dus geen ochtend meer. Middag! ${ppP('Bon tardi')}, poort!`, { toon: avDig(15, 0) });
      await a.zeg('koko', 'blij', `Ik wil iets van hem. Dan plak ik er ${ppP('por fabor')} achter. Dat is de smeerolie van een gesprek.`, { toon: tlK(`Doe je open, ${ppP('por fabor')}?`) });
      await a.zeg('koko', 'trots', `Hij gaat open! En nu niet weglopen. Eerst ${ppP('danki')}. Want ik moet er ook nog een keer uit.`, { toon: ppPoort('open', 'Kom erin.'), geluid: 'tover' });
      await a.kies('koko', 'praat', 'Het is nu negen uur in de avond. De maan schijnt. Wat zeg je tegen de poort?', [[ppP('Bon nochi'), true, ['koko', 'hart', 'Ja! Donker is nochi. De poort bloost ervan.']], [ppP('Bon dia'), false, ['koko', 'lach', 'Dan denkt hij dat hij zich verslapen heeft! Kijk nog eens naar de maan.']], [ppP('Ayó'), false, ['koko', 'denk', 'Dat is doei. Je bent er net! Hoe groet je als het donker is?']]]);
    },
    samen: ppSamen('groet', { woorden: ['Danki', 'Bon dia'], maat: 'koko', start: 'De poort heeft nog twee vragen. En daarna een som over de zon. Ik sta naast je.', derde: ppKlokQ, gek: [ppK('Bon dia', 'Bon tardi', 'Ayó'), ',', ['lieve stoel', 'kleine wolk', 'boze sok'], '!', ppK('Danki', 'Masha danki'), 'voor', ['de soep', 'je deksel', 'die harde boer'], '.'], gekna: 'HAHA! Zo praat ik voortaan tegen al mijn meubels.' }),
    gen: n => ppGen('groet', n, ppKlokQ),
    leguit: () => [
      { f: `Ik zeg altijd ${ppP('Bon dia')}. Ook als ik ga slapen. Want ik ken er maar één. Slim hè?`, vis: tlEm('🧦🌙', 'Sok, 22 uur'), kies: [[`Als het donker is, zeg je ${ppP('Bon nochi')}.`, true, 'Dus de maan heeft een eigen groet? Dat had iemand die maan weleens mogen vertellen!'], ['Klopt, dat mag altijd.', false, 'Zie je! Maar waarom keek de uil mij dan zo raar aan? Om middernacht?'], [`Dan zeg je ${ppP('Danki')}.`, false, 'Danki, maan! … Hij zegt niks terug. Volgens mij klopt dit niet.']] },
      { f: `Ik kreeg een cadeau en riep heel blij: ${ppP('Ayó')}! Toen liep iedereen weg.`, vis: tlEm('🎁👋', 'waarom gaan ze weg?'), kies: [[`Voor een cadeau zeg je ${ppP('Danki')}. ${ppP('Ayó')} is doei.`, true, 'O! Ik stuurde ze dus zelf naar huis. En ze deden het nog ook.'], [`${ppP('Ayó')} betekent bedankt.`, false, 'Dus bedankt voor het weglopen? Hmm. Dat voelt niet goed.'], ['Je had harder moeten roepen.', false, 'AYÓ!!! … Nu zijn de buren óók weg.']] },
      { f: 'Schrijf jij het briefje voor op de poort?', zin: 'Is het ochtend? Zeg []. Wil je iets? Vergeet dan niet: [].', stukjes: ['Bon dia', 'Por fabor'], extra: ['Bon nochi', 'Ayó'], ja: 'Ik hang het op! Met een punaise. Au. In mezelf.' }],
    async slot(a) { a.figuren(['mek', 'feral'], ['koko', 'lach']); await a.zeg('mek', 'blij', `${ppP('Bon tardi')}, poort! ${ppP('Por fabor')}? … ${ppP('Danki')}!`, { toon: ppPoort('open', 'Eindelijk. Manieren.'), geluid: 'tover' }); await a.zeg('koko', 'trots', 'Hij gaat open! Kom, de soep is klaar. Pak een… Mek? Waar is de poortknop?'); await a.zeg('mek', 'oeps', 'Die smaakte naar beleefdheid.', { geluid: 'boer' }); } },

  { id: 'pp2', ico: '📞', titel: 'Wela belt! En ze ziet alles', kan: 'een klein gesprekje voeren: hoe gaat het, hoe heet je, tot straks', decor: 'keuken', prijs: 'belwela', prijsnaam: 'De telefoon van Wela',
    async verhaal(a) {
      a.figuren(['mek', 'blij'], ['zap', 'blij']);
      await a.zeg('zap', 'schrik', 'TRRRING! De telefoon! Het is Wela. Videobellen!', { toon: ppBel('praat', 'TRRRING!'), geluid: 'trom' });
      await a.zeg('wela', 'zwaai', `Hallo? Hallo! Zie je mij? Ik zie alleen mijn eigen voorhoofd. ${ppP('Kon ta bai?')}`, { toon: ppBel('zwaai', 'veel te dichtbij') });
      await a.zeg('mek', 'schrik', 'Ze vraagt iets! Wat zeg ik? Eh… JA! KAAS! DINSDAG!');
      await a.zeg('wela', 'schrik', 'Kaas dinsdag? O nee. Het kind is ziek. Ik kom eraan. Met soep. En twaalf truien.', { toon: ppBel('schrik', 'twaalf truien') });
      await a.zeg('zap', 'oeps', 'Twaalf truien! Het is dertig graden buiten!');
      await a.zeg('koko', 'lach', 'Haha! Als je Wela goed antwoordt, is ze gerust. Zeg je iets geks? Dan komen de truien.');
      await a.zeg('zap', 'feral', 'Oké. We leren terugpraten. Nu. Voor het te warm wordt!');
    },
    async ontdek(a) {
      await a.doe('ppkaart', { woorden: PPT.bel.slice(0, 4), wie: 'koko', vraag: 'Dit zijn de vier zinnetjes die altijd langskomen. Draai ze om.', goed: () => true, stil: 1 });
      await a.doe('koppel', { pp: 'koko', woorden: PPT.bel.slice(0, 4), wie: 'koko', vraag: 'Welk zinnetje hoort waar?', goed: () => true });
      await a.zeg('wela', 'blij', 'Heb je al gegeten? Je ziet er zo dun uit. O, dat is de telefoon. Die staat op zijn kant.', { toon: ppBel('blij', 'op zijn kant') });
      await a.doe('ppkaart', { woorden: PPT.bel.slice(4), wie: 'koko', vraag: 'En nog vier. Deze zijn extra lief.', goed: () => true, stil: 1 });
      await a.doe('koppel', { pp: 'koko', woorden: PPT.bel.slice(4), wie: 'wela', vraag: 'Laat maar eens zien, dushi.', goed: () => true });
    },
    async kijk(a) {
      await a.zeg('koko', 'wijs', 'Kijk hoe ik het doe. Wela belt. Ik hoor een heel lang stuk. Geen paniek. Ik luister naar <b>één</b> woord.', { toon: ppBel('praat', ppP('Kon bo yama?')) });
      await a.zeg('koko', 'idee', `Ik hoor ${ppP('yama')}. Dat gaat over een naam! Ze vraagt dus hoe ik heet.`, { toon: tlK(`Kon bo <mark>yama</mark>?`) });
      await a.zeg('koko', 'blij', `Dan draai ik het om. Niet ${ppP('bo')}, dat is jij. Maar ${ppP('mi')}, dat ben ik. ${ppP('Mi yama Koko')}!`, { toon: tlRij(tlW('bo', ' yama?', '👉'), tlW('mi', ' yama Koko', '🙋')) });
      await a.zeg('wela', 'lach', 'Koko! Dat wist ik toch allang. Ik ben je zus. Zet je bril op.', { toon: ppBel('lach', 'haar bril staat op haar hoofd') });
      await a.kies('koko', 'denk', `Nu vraagt ze: ${ppP('"Kon ta bai?"')} Wat zeg je terug?`, [[ppP('Mi ta bon, danki.'), true, ['wela', 'hart', 'Aaah, het gaat goed. Dan leg ik elf truien terug. Eentje neem ik mee.']], [ppP('Mi yama Mek.'), false, ['wela', 'denk', 'Dat vroeg ik niet, dushi. Ik wil weten hoe het <b>gaat</b>.']], [ppP('Ayó!'), false, ['wela', 'schrik', 'Nu al doei? Je bent vast ziek. Waar zijn mijn truien?']]]);
    },
    samen: ppSamen('bel', { woorden: ['Mi yama', 'Mi tin hamber'], maat: 'koko', start: 'Wela belt zo terug. We oefenen snel nog even samen.', derde: ppBelQ, gek: [ppK('Bon dia', 'Bon nochi'), '! ', ['De kip', 'Mijn schoen', 'De koning'], 'belt en zegt:', ppK('Mi tin hamber', 'Mi stima bo', 'Te aworo'), '!'], gekna: 'Ik zou meteen opnemen!' }),
    gen: n => n >= 3 && Math.random() < .25 ? ppPraatQ() : ppGen('bel', n, ppBelQ),
    leguit: () => [
      { f: `Iemand vroeg: ${ppP('"Kon ta bai?"')} Bai! Dat is toch Engels voor doei? Dus ik ging weg.`, vis: tlEm('🧦💨', 'Sok, onderweg'), kies: [['Ze vroegen hoe het met je gaat.', true, 'O! Ze wilden weten hoe het gíng. Het ging hard. Ik was al bij de bushalte.'], ['Ja, bai is doei.', false, 'Dan loop ik nog even door. Ik ben nu bij de zee. Ze roepen nog steeds.'], ['Ze vroegen je naam.', false, 'Sok! SOK! … Ze schudden nee. Het was iets anders.']] },
      { f: `Wela zei ${ppP('Te aworo')}. Ik heb meteen heel verdrietig gezwaaid, want nu zie ik haar nooit meer.`, vis: tlEm('😭👋', 'dramatisch'), kies: [[`Nee hoor, ${ppP('Te aworo')} is: tot straks.`, true, 'STRAKS? Dan was ik wel erg dramatisch. Ik had al een gedicht geschreven.'], ['Klopt, dat is voor altijd.', false, 'Snik. Maar… waarom belt ze nu alweer?'], ['Het betekent: ik heb honger.', false, 'Heeft ze honger? Dan stuur ik een boterham. Door de telefoon. Hij blijft steken.']] },
      { f: 'Mijn eerste gesprek. Vul jij aan?', zin: 'Kon bo yama? [] Sok. Kon ta bai? [], danki.', stukjes: ['Mi yama', 'Mi ta bon'], extra: ['Te aworo', 'Dushi'], ja: 'Ik heb een echt gesprek! Met mezelf, in de spiegel. Hij was heel aardig.' }],
    async slot(a) { a.figuren(['mek', 'trots'], ['zap', 'blij']); await a.zeg('mek', 'trots', `${ppP('Bon dia, Wela! Mi ta bon, danki.')}`, { toon: ppBel('hart', 'heel trots') }); await a.zeg('wela', 'hart', `Wat praat je mooi! ${ppP('Mi stima bo.')} Ik kom toch even langs. Niet omdat je ziek bent. Gewoon, met soep.`); await a.zeg('zap', 'lach', 'En de truien?'); await a.zeg('wela', 'zeker', 'Dertien.', { geluid: 'trom' }); } },
];

const PPHF = [
  { id: 'pp3', ico: '👨‍👩‍👧', titel: 'De foto zonder namen', kan: 'je familie benoemen: wela, tio, prima en de rest', decor: 'keuken', prijs: 'familieboom', prijsnaam: 'De familieboom',
    async verhaal(a) {
      a.figuren(['wela', 'blij'], ['koko', 'blij']);
      await a.zeg('wela', 'blij', 'Kijk, dushi! Mijn fotoboek. Hier staat de hele familie in, met alle namen erond… HÉ!', { toon: tlEm('📖✨', 'het fotoboek') });
      await a.zeg('gum', 'lach', 'Ik was hier even. Namen zijn zo druk. Nu is het lekker <b>leeg</b>.', { toon: ppRij('welo', 'tio', 'prima').replace(/<figcaption>.*?<\/figcaption>/g, '<figcaption>???</figcaption>'), geluid: 'boing' });
      await a.zeg('mek', 'zeker', 'Geen probleem. Ik weet nog wie dit is. Dat is… de postbode?');
      await a.zeg('wela', 'schrik', 'Dat is mijn MOEDER!');
      await a.zeg('koko', 'lach', 'Mek, hoe gaat het met je hoofd?');
      await a.zeg('mek', 'blij', '<b>Prima!</b>');
      await a.zeg('koko', 'war', `Je nicht? Waar? ${ppP('Prima')} betekent <b>nicht</b>!`, { toon: ppKaart(PPW.prima) });
      await a.zeg('mek', 'war', 'Nee, het gaat prima.');
      await a.zeg('koko', 'war', 'Gaat je nicht weg? Ze is er net!');
      await a.zeg('zap', 'lach', 'STOP! We leren eerst de familie. Anders duurt dit tot morgen.');
    },
    async ontdek(a) {
      const F = l => ppL(...l);
      await a.doe('ppkaart', { woorden: F(['wela', 'welo', 'tata', 'ruman']), wie: 'wela', vraag: 'Draai de foto\'s om. Dan vertel ik wie het is.', goed: () => true, stil: 1 });
      await a.doe('boom', { leeg: ['wela', 'welo', 'tata', 'ruman'], wie: 'wela', vraag: 'Hang de namen in de boom. De ster ben jij!', goed: () => true });
      await a.zeg('koko', 'trots', 'En nu mijn kant van de familie. De leukste kant. De kant met de snacks.', { toon: '' });
      await a.doe('ppkaart', { woorden: F(['tanta', 'tio', 'primo', 'prima']), wie: 'koko', vraag: 'Let op de laatste letter. Die verklapt iets.', goed: () => true, stil: 1 });
      await a.doe('boom', { leeg: ['tanta', 'tio', 'primo', 'prima', 'wela', 'welo'], wie: 'wela', vraag: 'Nu bijna de hele boom! Pas op bij primo en prima.', goed: () => true });
    },
    async kijk(a) {
      await a.zeg('koko', 'denk', `Hoe weet ik nou wie wie is? Kijk eens naar deze twee: ${ppP('wela')} en ${ppP('welo')}.`, { toon: tlRij(tlW('wel', 'a', '👵'), tlW('wel', 'o', '👴')) });
      await a.zeg('koko', 'idee', 'Alleen de laatste letter is anders. Een <b>a</b> bij de vrouw. Een <b>o</b> bij de man. Zou dat vaker zo zijn?');
      await a.zeg('koko', 'blij', `Ik test het. ${ppP('Prima')} met een a: nicht, een meisje. ${ppP('Primo')} met een o: neef, een jongen. Het klopt!`, { toon: tlRij(tlW('prim', 'a', '👧'), tlW('prim', 'o', '👦')) });
      await a.zeg('koko', 'wijs', `Maar niet altijd. ${ppP('Tata')} eindigt op een a en dat is papa. Dus: handig trucje, geen wet. En ${ppP('ruman')} is een broer óf een zus.`, { toon: ppRij('tata', 'ruman') });
      await a.kies('koko', 'denk', 'De zoon van je tante. Een jongen dus. Wie is dat?', [[ppP('primo'), true, ['wela', 'hart', 'Ja! Mijn kleinzoon. Die met die grote oren. Niet zeggen dat ik dat zei.']], [ppP('prima'), false, ['koko', 'denk', 'Die eindigt op een a. Dat is de nicht. We zoeken een jongen.']], [ppP('tio'), false, ['koko', 'lach', 'Dat ben ik! Een oom. De zóón van je tante is jonger, en minder knap.']]]);
    },
    samen: ppSamen('fam', { woorden: ['tio', 'wela'], maat: 'wela', start: 'Er zijn nog drie foto\'s zonder naam. Ik weet het wel, hoor. Ik wil kijken of jíj het weet.', derde: () => ppFamQ(1), gek: ['Mijn', ppK('tio', 'wela', 'prima', 'ruman'), 'slaapt in', ['een pan soep', 'de brievenbus', 'een boom'], 'met', ppK('tata', 'tanta', 'bebi'), '.'], gekna: 'Die foto wil ik zien! Ingelijst!' }),
    gen: n => ppGen('fam', n, ppFamQ),
    leguit: () => [
      { f: `Iemand vroeg hoe het ging. Ik zei: ${ppP('prima')}. Nu zoekt iedereen mijn nicht. Ik héb geen nicht. Ik ben een sok.`, vis: tlEm('🧦🔍', 'de zoektocht'), kies: [[`In het Papiamentu is ${ppP('prima')} een nicht.`, true, 'Dus ik heb per ongeluk een nicht gemaakt! Hallo nicht. Ze is onzichtbaar.'], [`${ppP('Prima')} is gewoon goed.`, false, 'Dat zei ik ook! Maar ze zoeken nu al met zaklampen.'], [`${ppP('Prima')} is een oma.`, false, 'Een oma? Dan moet ik beter mijn best doen. Oma\'s zien alles.']] },
      { f: `Een ${ppP('ruman')} is altijd een broer. Want er zit <b>man</b> in. Ru-MAN. Ik ben zó slim.`, vis: tlK('ru<mark>man</mark>'), kies: [['Het kan een broer én een zus zijn.', true, 'Eén woord voor allebei? Dat scheelt de helft van het onthouden! Wat een taal!'], ['Klopt, het is altijd een man.', false, 'Ik zei het tegen iemands zus. Ze gooide een slipper.'], ['Het is je opa.', false, 'Opa! … Hij zegt dat hij zeven is. Dit klopt niet.']] },
      { f: 'Bij de foto van Wela en Welo.', zin: 'De moeder van mijn mama heet mijn []. Haar man is mijn [].', stukjes: ['wela', 'welo'], extra: ['primo', 'bebi'], ja: 'Ik plak het eronder. Met spuug. Ik heb geen spuug. Met jam dan.' }],
    async slot(a) { a.figuren(['wela', 'hart'], ['mek', 'blij']); await a.zeg('wela', 'hart', 'Alle namen staan er weer. En weet je wat ik er nog bij schrijf? <b>Jou.</b> Je hoort er nu ook bij.', { toon: ppBoomVis('wela') }); await a.zeg('mek', 'blij', 'En ik? Ben ik er ook bij?'); await a.zeg('wela', 'lach', 'Jij stond er al in, dushi. Kijk. Hier. Dat is de hap die eruit is.', { geluid: 'boer' }); } },
];

const PPHE = [
  { id: 'pp4', ico: '🍲', titel: 'De soep van Tio Koko', kan: 'twaalf woorden voor eten en drinken in het Papiamentu', decor: 'keuken', prijs: 'soeppan', prijsnaam: 'De pan van Tio Koko',
    async verhaal(a) {
      a.figuren(['koko', 'blij'], ['mek', 'feral']);
      await a.zeg('koko', 'blij', 'Vandaag maken we de beroemdste soep van het eiland. Mek, lees jij mijn briefje? Dan pak ik een lepel.', { toon: `<div class="av-kaart pp-brief">${ppP('sòpi')}<hr>${ppP('piská')}<br>${ppP('awa')}<br>${ppP('patia')}</div>` });
      await a.zeg('mek', 'zeker', 'Natuurlijk kan ik lezen. Hier staat… piskrat, een wagen, en patat.');
      await a.zeg('koko', 'schrik', 'WAT gooi je daar in mijn soep?!', { toon: tlEm('🚗🍟🍲', 'een wagen en patat'), geluid: 'plop', schud: 1 });
      await a.zeg('koko', 'zweet', `Goed. Rustig. Snij jij maar wat ${ppP('pan')} voor erbij.`);
      await a.zeg('mek', 'feral', 'Een pan snijden? KRRRRAK.', { toon: tlEm('🍳🪚', 'dat was de pan'), geluid: 'snij' });
      await a.zeg('koko', 'schrik', `Mijn hoed! Nee! ${ppP('Pan')} is <b>brood</b>!`, { toon: ppKaart(PPW.pan) });
      await a.zeg('zap', 'lach', 'Als Mek het briefje blijft lezen, eten we vanavond een auto. We leren die woorden. Nu!');
    },
    async ontdek(a) {
      const e = PPT.eten;
      await a.doe('ppkaart', { woorden: ppL('pan', 'keshi', 'awa', 'lechi'), wie: 'koko', vraag: 'Eerst wat er op tafel staat. Draai om en proef het woord.', goed: () => true, stil: 1 });
      await a.doe('vang', { roep: shuffle(ppL('pan', 'keshi', 'awa', 'lechi')), los: ppL('webu', 'bakoba'), th: 'eten', doel: 'pan', wie: 'koko', vraag: 'Ik roep, jij gooit! Sleep of tik het goede in de pan.', goed: () => true });
      await a.zeg('mek', 'feral', 'Dit is de beste les van mijn leven. Alles is eetbaar.', { toon: '', geluid: 'hap' });
      await a.doe('ppkaart', { woorden: ppL('webu', 'aros', 'piská', 'sòpi'), wie: 'koko', vraag: 'Nog vier. Pas op, eentje spookt.', goed: () => true, stil: 1 });
      await a.doe('ppkaart', { woorden: ppL('bakoba', 'patia', 'galiña', 'pastechi'), wie: 'mek', vraag: 'En deze zijn van MIJ. Kijken mag.', goed: () => true, stil: 1 });
      await a.doe('vang', { roep: shuffle(e.slice(4)).slice(0, 6), los: ppL('pan', 'awa'), th: 'eten', doel: 'pan', wie: 'koko', vraag: 'De grote soep! Zes dingen. Kijk goed wat ik vraag.', goed: () => true });
    },
    async kijk(a) {
      await a.zeg('koko', 'denk', `Een nieuw briefje. Hier staat ${ppP('webu')}. Ik ken dat woord niet, zeg maar. Wat doe ik dan?`, { toon: `<div class="av-kaart pp-brief">${ppP('webu')}</div>` });
      await a.zeg('koko', 'wijs', 'Eerst zeg ik het hardop. De u klinkt als oe. We-BOE! Dat klinkt als een spook.', { toon: tlK('we<mark>bu</mark> → weboe') });
      await a.zeg('koko', 'idee', 'Een spook is wit. En rond. Net als… een ei! Met een spookje erin. Dat plaatje vergeet ik nooit meer.', { toon: tlEm('👻 → 🥚', 'boe!') });
      await a.zeg('koko', 'blij', 'Zo onthou je elk woord: zeg het hardop, en maak er een <b>raar plaatje</b> bij. Hoe raarder, hoe beter het plakt.', { toon: ppKaart(PPW.webu) });
      await a.kies('koko', 'praat', `Er staat ${ppP('pan')} op het briefje. Wat pak je?`, [['Brood 🍞', true, ['koko', 'hart', 'Dankjewel! Mijn hoed is veilig.']], ['Een koekenpan 🍳', false, ['koko', 'schrik', 'Nee! Blijf van mijn hoed af! Pan is een nep-vriend. Wat smeer je met jam?']], ['Water 💧', false, ['koko', 'denk', `Dat is ${ppP('awa')}. Pan kun je smeren.`]]]);
    },
    samen: ppSamen('eten', { woorden: ['keshi', 'awa'], maat: 'koko', start: 'De gasten komen zo. Nog drie bestellingen!', derde: ppSoortQ, gek: ['Ik wil graag', ppK('sòpi', 'pan', 'aros'), 'met', ppK('bakoba', 'keshi', 'webu', 'patia'), 'en', ['een oude laars', 'drie sokken', 'heel veel glitter'], '.'], gekna: 'Dat eet ik. Dat eet ik METEEN.' }),
    gen: n => ppGen('eten', n, ppSoortQ),
    leguit: () => [
      { f: `Voor ${ppP('pan')} heb ik een hele keukenkast leeggehaald. Ik heb er nu negen. Wie wil er een hap?`, vis: tlEm('🍳🍳🍳', 'krak'), kies: [[`${ppP('Pan')} is brood.`, true, 'BROOD! Dat verklaart waarom die eerste zo hard was. En warm.'], ['Neem een kleinere pan.', false, 'Ook hard. Mijn draadjes doen pijn.'], [`${ppP('Pan')} is water.`, false, 'Ik probeer eruit te drinken. Hij is leeg. Hmm.']] },
      { f: `Ik was me elke dag met ${ppP('lechi')}. Lekker fris uit de kraan!`, vis: tlEm('🧦🥛', 'plakkerig'), kies: [[`Uit de kraan komt ${ppP('awa')}. ${ppP('Lechi')} is melk.`, true, 'Dus dáárom lopen er drie katten achter mij aan.'], ['Klopt, lechi is water.', false, 'Maar ik word er zo plakkerig van. En ik ruik naar yoghurt.'], [`${ppP('Lechi')} is soep.`, false, 'Een soepbad? Met balletjes? Dat lijkt me ook fout.']] },
      { f: 'Mijn eigen recept. Voor spookontbijt.', zin: 'Doe een [] in de pan en snij wat [] voor erbij. Drink er lechi bij.', stukjes: ['webu', 'pan'], extra: ['sok', 'piská'], ja: 'Een ei en brood! Dit is gewoon normaal ontbijt. Ik ben een kok!' }],
    async slot(a) { a.figuren(['koko', 'trots'], ['mek', 'blij']); await a.zeg('koko', 'trots', 'De soep is perfect. Proef eens, dushi!', { toon: ppRij('sòpi', 'pan') }); await a.zeg('mek', 'hart', 'SLUUUURP. Mmm. En wat zit er in die witte pan daar?', { geluid: 'hap' }); await a.zeg('koko', 'schrik', 'Dat is mijn afwas.'); await a.zeg('mek', 'blij', 'Pittig.', { geluid: 'boer' }); } },
];

const PPHT = [
  { id: 'pp5', ico: '🦀', titel: 'Tel de krabben. Snel!', kan: 'tellen van 1 tot en met 12 in het Papiamentu', decor: 'strand', prijs: 'krabrij', prijsnaam: 'De krab met nummer un',
    async verhaal(a) {
      a.figuren(['knip', 'zeker'], ['mek', 'denk']);
      await a.zeg('knip', 'trots', 'Klik klak! Vandaag is de Grote Krabbenrace. Mijn hele familie doet mee.', { toon: tlEm('🦀🦀🦀🦀', 'familie Knip') });
      await a.zeg('mek', 'blij', 'Ik ben de scheidsrechter! Ik heb een fluitje. Nou ja, hád.', { geluid: 'hap' });
      await a.zeg('knip', 'zweet', 'Elke krab heeft een nummer op zijn schild. Maar… de nummers zijn in het Papiamentu.');
      await a.zeg('mek', 'zeker', 'Makkelijk. Krab Tres, krab Ocho en krab… Meneer Shete.');
      await a.zeg('knip', 'schrik', 'Dat zijn geen NAMEN! Dat zijn GETALLEN! Nu staan ze verkeerd om aan de start!', { schud: 1, geluid: 'boing' });
      await a.zeg('knip', 'schrik', 'Ze lopen al opzij! Tegen elkaar op! Het is één grote knoop van poten!', { toon: tlEm('🦀💥🦀', 'opstopping') });
      await a.zeg('zap', 'feral', 'Een race die niet kan starten? Niet met mij erbij! Kom, we leren tellen.');
    },
    async ontdek(a) {
      const t = PPT.tel;
      await a.doe('ppkaart', { woorden: t.slice(0, 5), wie: 'koko', vraag: 'Eén hand vol. Un tot en met sinku. Draai om en tel mee!', goed: () => true, stil: 1 });
      await a.doe('telrij', { getallen: t.slice(0, 5), wie: 'knip', vraag: 'Zet mijn neefjes in de rij. Tik ze aan van 1 tot 5.', goed: () => true });
      await a.zeg('knip', 'blij', 'Vijf krabben op hun plek. Nu de grote jongens. Die knijpen soms.', { toon: '' });
      await a.doe('ppkaart', { woorden: t.slice(5, 10), wie: 'koko', vraag: 'De andere hand: 6 tot en met 10.', goed: () => true, stil: 1 });
      await a.doe('telrij', { getallen: t.slice(0, 10), wie: 'knip', vraag: 'Alle tien door elkaar! Tik van 1 naar 10.', goed: () => true });
    },
    async kijk(a) {
      await a.zeg('zap', 'denk', `Ik zie ${ppP('dos')} + ${ppP('tres')}. Dat kan ik niet uitrekenen. Of… kan ik dat wel?`, { toon: tlK(`${ppP('dos')} + ${ppP('tres')} = ?`) });
      await a.zeg('zap', 'idee', 'Ik maak er eerst cijfers van. Dos is 2, want een duo is met z\'n tweeën. Tres is 3.', { toon: tlK('2 + 3 = ?') });
      await a.zeg('zap', 'blij', '2 + 3 = 5. Dat is een gewone som! Nu weer terug. Vijf, dan zinkt het schip… <b>sinku</b>!', { toon: ppKaart(PPW.sinku) });
      await a.zeg('koko', 'trots', `Heen, rekenen, terug. En kijk dit eens: ${ppP('diesun')}. Hoor je wat daarin zit? ${ppP('Dies')} en ${ppP('un')}. Tien en één!`, { toon: tlRij(tlW('dies', 'un', '11'), tlW('dies', 'dos', '12')) });
      await a.kies('knip', 'denk', `Klik klak. Hoeveel krabben zijn ${ppP('un')} + ${ppP('tres')}?`, [[ppP('kuater'), true, ['knip', 'hart', 'Vier! Een kwartet. Precies genoeg voor een krabbenbandje.']], [ppP('sinku'), false, ['zap', 'denk', 'Dat is 5. Maak er eerst cijfers van: 1 + 3.']], [ppP('dos'), false, ['zap', 'denk', 'Dat is 2, dus dan haal je eraf. Er komen er juist bij: 1 + 3.']]]);
    },
    samen: ppSamen('tel', { woorden: ['kuater', 'shete'], maat: 'knip', start: 'Nog drie dingen checken voor de race. Klik klak!', derde: () => ppSomQ(2), gek: ['Ik zag', ppK('dos', 'kuater', 'ocho', 'dies'), ['dansende geiten', 'boze taarten', 'pratende sokken'], 'en', ppK('un', 'tres', 'sinku'), ['juf', 'ridder', 'wolk'], '(en).'], gekna: 'Ik zag ze OOK! Volgens mij waren het er meer.' }),
    gen: n => n >= 2 && Math.random() < .25 ? ppVolgQ() : ppGen('tel', n, ppSomQ),
    leguit: () => [
      { f: `${ppP('Kuater')}. Dat is een kater, dus een poes. Er staat een poes op het schild van die krab!`, vis: tlEm('🦀🐱', 'kater?'), kies: [[`${ppP('Kuater')} is vier. Denk aan een kwartet.`, true, 'Vier! Dus geen poes. Dan heb ik die krab voor niks geaaid. Au.'], ['Ja, het is een poes.', false, 'Poes poes poes! … Hij knijpt. Poezen knijpen toch niet?'], [`${ppP('Kuater')} is een kwart.`, false, 'Een kwart krab? Dat is zielig. En hij loopt nog.']] },
      { f: `${ppP('Dos')} + ${ppP('dos')} is <b>dosdos</b>. Gewoon plakken. Ik ben een rekenwonder.`, vis: tlK(`${ppP('dos')} + ${ppP('dos')}`), kies: [[`2 + 2 = 4, en dat is ${ppP('kuater')}.`, true, 'Eerst cijfers, dan rekenen, dan terug. Ik voel mijn draadjes gloeien!'], ['Klopt, gewoon plakken.', false, 'Dan heb ik dosdos sokken. Hoeveel is dat? Niemand weet het. Ik ook niet.'], [`Dat is ${ppP('dies')}.`, false, 'Tien? Ik tel mijn vingers na. Ik heb geen vingers.']] },
      { f: 'Voor op het startbord.', zin: 'Tel mee: un, dos, []. Na kuater komt [].', stukjes: ['tres', 'sinku'], extra: ['ocho', 'dies'], ja: 'KLAAR VOOR DE START! Ik doe ook mee. Ik ben nummer sok.' }],
    async slot(a) { a.figuren(['knip', 'zeker'], ['zap', 'feral']); await a.zeg('knip', 'trots', `Klaar? ${ppP('Tres… dos… un…')} KLIK KLAK! START!`, { toon: tlEm('🦀💨 🦀💨', 'opzij, opzij!'), geluid: 'trom' }); await a.zeg('zap', 'wow', 'Ze gaan allemaal… opzij. De zee in.'); await a.zeg('knip', 'trots', 'Prachtig. Dat was mijn plan. Iedereen heeft gewonnen.'); } },

  { id: 'pp6', ico: '🚂', titel: 'De trein die dies heet', kan: 'de getallen 13 tot en met 20, 100 en 1000 in het Papiamentu', decor: 'markt', prijs: 'diestrein', prijsnaam: 'De dies-trein',
    async verhaal(a) {
      a.figuren(['koko', 'denk'], ['blik', 'zeker']);
      await a.zeg('blik', 'zeker', 'Ik ga op reis! Met de trein! Welke is de mijne? Op mijn kaartje staat… <b>diesseis</b>.', { toon: tlK(ppP('diesseis')) });
      await a.zeg('mek', 'schrik', 'DIES? Er moet diesel in! Ik zoek een benzinepomp!');
      await a.zeg('blik', 'schrik', 'Moet ik… mijn eigen trein TANKEN? Een ridder tankt niet!');
      await a.zeg('koko', 'lach', `Haha! Nee, nee. Je kent ${ppP('dies')} toch al? Dat is tien. Er hangt gewoon nog iets achter.`, { toon: tlRij(tlW('dies', '???', '🚂')) });
      await a.zeg('blik', 'denk', 'Er hangt iets achter? Aan mijn kaartje? Ik zie niets hangen.');
      await a.zeg('koko', 'blij', 'Het woord is zelf een treintje. Wagon één: tien. Wagon twee: de rest.');
      await a.zeg('zap', 'feral', 'TUUT TUUT! De trein vertrekt zo! Snel, bouwen!', { geluid: 'trom' });
    },
    async ontdek(a) {
      await a.doe('dies', { doelen: [13, 16, 18], wie: 'koko', vraag: 'Hang de goede wagon achter <b>dies</b>. Zo bouw je het getal.', goed: () => true });
      await a.zeg('blik', 'trots', `${ppP('Diesseis')} is zestien! Spoor zestien! Ik wist het al. Ik wilde kijken of jullie het wisten.`, { toon: tlRij(tlW('dies', 'seis', '16')) });
      await a.doe('dies', { doelen: shuffle([14, 15, 17, 19]), wie: 'zap', vraag: 'Nog vier treinen. Volle kracht vooruit!', goed: () => true });
      await a.doe('ppkaart', { woorden: ppL('binti', 'shen', 'mil'), wie: 'koko', vraag: 'En dan de grote stations. Deze zijn geen treintje. Die moet je gewoon kennen.', goed: () => true, stil: 1 });
      await a.doe('koppel', { pp: 'koko', woorden: ppL('binti', 'shen', 'mil', 'diestres'), wie: 'koko', vraag: 'Welk getal hoort bij welk station?', goed: () => true });
    },
    async kijk(a) {
      await a.zeg('koko', 'denk', `Op dit bord staat ${ppP('diesshete')}. Dat is lang! Ik word niet bang. Ik pak mijn schaar.`, { toon: tlK(ppP('diesshete')) });
      await a.zeg('koko', 'wijs', `Knip! Voorop staat ${ppP('dies')}. Dat is altijd tien. Mooi, die heb ik.`, { toon: tlRij(tlW('dies', 'shete')), geluid: 'snij' });
      await a.zeg('koko', 'idee', `Er blijft ${ppP('shete')} over. Dat is zeven. Tien en zeven… <b>zeventien</b>!`, { toon: tlK('10 + 7 = 17') });
      await a.zeg('knal', 'wow', 'KNAL! En in het Nederlands zeg je zeven-tien. Achterstevoren! Hier staat de tien netjes voorop, net als in het cijfer!', { toon: tlRij(tlW('zeven', 'tien', '🇳🇱'), tlW('dies', 'shete', '🇨🇼')) });
      await a.kies('koko', 'denk', `Hoeveel is ${ppP('diesnuebe')}?`, [['19', true, ['koko', 'hart', 'Tien en negen. Je bent een echte machinist!']], ['9', false, ['koko', 'denk', 'Dat is alleen de tweede wagon. Wat staat er vóór?']], ['90', false, ['koko', 'denk', 'Niet tien kéér negen. Tien en negen erbij.']]]);
    },
    samen: async a => { a.figuren(['koko', 'blij'], ['blik', 'blij']); await a.zeg('koko', 'blij', 'Drie treinen te gaan. We doen ze samen.'); await a.vraag(ppGrootQ(1)); await a.vraag(ppGrootQ(2)); await a.vraag({ ...ppQ(PPW.shen, 'plaat'), w: 'koko' }); const u = await a.doe('gekzin', { delen: ['Mijn trein heeft', ppK('diestres', 'binti', 'shen', 'mil'), ['wagons', 'wielen', 'neuzen'], 'en rijdt op', ppP('sòpi'), '!'], wie: 'mek', vraag: 'Bouw je <b>eigen</b> trein. Alles mag.', goed: () => true, stil: 1 }); if (!a.leeft() || !u) return; await a.zeg('mek', 'lach', 'Instappen! Ik zit bij de soep.', { toon: tlK(`"${u.txt}"`), geluid: 'feest' }); },
    gen: n => Math.random() < .72 ? ppGrootQ(n) : ppQ(n === 4 ? kies(PPT.groot) : kies(ppL('binti', 'shen', 'mil')), n === 4 ? 'typ' : n === 1 ? 'plaat' : 'gat'),
    leguit: () => [
      { f: `${ppP('Dieskuater')}: dat is tien keer vier. Veertig! Ik heb veertig treinkaartjes gekocht.`, vis: tlEm('🎫🎫🎫', 'veel'), kies: [['Het is tien én vier. Dus veertien.', true, 'Oeps. Wil iemand zesentwintig treinkaartjes? Bijna nieuw.'], ['Klopt, veertig.', false, 'Dan mogen al mijn vrienden mee. Dat zijn er drie. Ik houd er wat over.'], ['Het is vier.', false, 'Vier? En die dies dan? Die staat er toch niet voor de sier?']] },
      { f: `${ppP('Mil')} is een millimeter. Dat is heel klein. Dus iets van mil euro is bijna gratis!`, vis: tlEm('💶', 'mil euro'), kies: [[`${ppP('Mil')} is duizend.`, true, 'DUIZEND? Leg die gouden sok maar terug. Heel voorzichtig.'], ['Ja, bijna gratis.', false, 'Ik neem er twee! Waarom valt de verkoper flauw?'], [`${ppP('Mil')} is honderd.`, false, `Honderd was toch ${ppP('shen')}? Of zei ik dat verkeerd?`]] },
      { f: 'Het bordje voor op het station.', zin: 'Vijftien is dies en []. Twee keer tien is [].', stukjes: ['sinku', 'binti'], extra: ['shen', 'un'], ja: 'TUUT! Ik ben nu stationschef. Mijn pet is een theemuts.' }],
    async slot(a) { a.figuren(['blik', 'trots'], ['koko', 'zwaai']); await a.zeg('blik', 'trots', `Spoor ${ppP('diesseis')}! Daar is mijn trein! Vaarwel, vrienden! Ik ga ver, ver weg!`, { toon: tlEm('🚂💨', 'spoor 16') }); await a.zeg('koko', 'zwaai', `${ppP('Ayó')}, Blik! … Zeg, waar gaat die trein eigenlijk heen?`); await a.zeg('zap', 'lach', 'Rondje om het plein. Hij is over twee minuten terug.', { geluid: 'feest' }); } },
];

const PPHD = [
  { id: 'pp7', ico: '🐐', titel: 'Alle dieren zijn los!', kan: 'twaalf dieren bij hun Papiamentu-naam roepen', decor: 'kunuku', prijs: 'dierenhek', prijsnaam: 'Het hek met de hond',
    async verhaal(a) {
      a.figuren(['koko', 'blij'], ['mek', 'oeps']);
      await a.zeg('mek', 'oeps', 'Koko? Dat hek van de dieren. Was dat… belangrijk?');
      await a.zeg('koko', 'schrik', 'WAS?!', { geluid: 'trom', schud: 1 });
      await a.zeg('mek', 'oeps', 'Het was van knapperig hout.', { geluid: 'boer' });
      await a.zeg('koko', 'zweet', 'Alle dieren zijn los! De koe zit in de keuken! De aap heeft mijn hoed!', { toon: tlEm('🐄 🐒 🐔 💨', 'overal') });
      await a.zeg('blik', 'zeker', 'Ik vang ze wel. HOND! HIER! … Hij luistert niet. HAAA… HAAA… KA-TSJOE!');
      await a.zeg('blik', 'schrik', 'Nu zit de hond op mijn schoot! Waarom?', { toon: tlEm('🐶', 'kwispel kwispel') });
      await a.zeg('koko', 'lach', `Omdat je ${ppP('kachó')} niesde! Dat is <b>hond</b>! Mijn dieren luisteren alleen naar hun naam in het Papiamentu.`, { toon: ppKaart(PPW.kachó) });
      await a.zeg('zap', 'feral', 'Dan leren we roepen. Of heel goed niezen.');
    },
    async ontdek(a) {
      const f = (...l) => ppL(...l).map(w => PPT.dier.find(x => x.w === w.w));
      await a.doe('ppkaart', { woorden: f('kachó', 'kabritu', 'baka', 'kabai'), wie: 'koko', vraag: 'De grote vier van de kunuku. Draai om!', goed: () => true, stil: 1 });
      await a.doe('vang', { roep: shuffle(f('kachó', 'kabritu', 'baka', 'kabai')), los: f('makaku', 'raton'), th: 'dier', doel: 'hek', wie: 'koko', vraag: 'Ik roep, jij vangt! Sleep of tik het goede dier naar het hek.', goed: () => true });
      await a.zeg('blik', 'zweet', 'De hond wil niet van mijn schoot. Ik moet weer… haaa… niet doen, Blik… haaa…', { toon: '' });
      await a.doe('ppkaart', { woorden: f('para', 'kangreu', 'makaku', 'kolebra'), wie: 'mek', vraag: 'Deze zijn sneller. En eentje heeft geen poten.', goed: () => true, stil: 1 });
      await a.doe('ppkaart', { woorden: f('raton', 'piská', 'galiña', 'flamingo'), wie: 'koko', vraag: 'De laatste vier. Eentje ken je al!', goed: () => true, stil: 1 });
      await a.doe('vang', { roep: shuffle(f('para', 'kangreu', 'makaku', 'kolebra', 'raton', 'galiña')), los: f('piská', 'kabai'), th: 'dier', doel: 'hek', wie: 'koko', vraag: 'De grote vangst! Zes dieren. Luister goed wie ik roep.', goed: () => true });
    },
    async kijk(a) {
      await a.zeg('koko', 'denk', `Ik zoek de ${ppP('para')}. Mek brengt mij een paraplu. Waarom?`, { toon: tlEm('☂️', 'fout beest') });
      await a.zeg('koko', 'wijs', 'Omdat het woord <b>lijkt</b> op iets anders. Dat is een nep-vriend. Daar moet je even extra op letten.', { toon: ppRij('para', 'pan', 'prima') });
      await a.zeg('koko', 'idee', 'Mijn trucje: ik maak er één raar plaatje van. Een vogel, met een paraplu, in de regen. Zo onthou ik allebei!', { toon: tlEm('🐦☂️', 'para met een paraplu') });
      await a.zeg('koko', 'blij', `En ${ppP('raton')}? Lijkt op rat, maar het is een muis. Dus: een muis die stoer doet alsof hij een rat is.`, { toon: tlEm('🐭💪', 'raton') });
      await a.kies('koko', 'praat', `Ik roep: ${ppP('kabritu')}! Wie komt er aanrennen?`, [['De geit 🐐', true, ['mek', 'blij', 'Hier ben ik! Riep iemand mij? Is er eten?']], ['De koe 🐄', false, ['koko', 'denk', `Dat is ${ppP('baka')}. Wie eet er altijd alles op?`]], ['De krab 🦀', false, ['knip', 'boos', `Klik klak, ik ben een ${ppP('kangreu')}! Heel iets anders!`]]]);
    },
    samen: ppSamen('dier', { woorden: ['kachó', 'baka'], maat: 'koko', start: 'Er zitten er nog een paar in het maïsveld. Samen roepen!', derde: () => ppQ(kies(PPT.dier.filter(w => !w.ez)), 'nl'), gek: ['De', ppK('kachó', 'baka', 'kolebra', 'makaku'), 'danst met een', ppK('galiña', 'kabritu', 'raton'), 'op', ['het dak', 'een taart', 'de maan'], '.'], gekna: 'Dat was vorige week dinsdag. Echt waar. Vraag maar aan de kip.' }),
    gen: n => ppGen('dier', n),
    leguit: () => [
      { f: `Het regende. Koko riep: ${ppP('para')}! Dus ik hield de vogel boven mijn hoofd.`, vis: tlEm('🌧️🐦🧦', 'nat en boos'), kies: [[`${ppP('Para')} is vogel, geen paraplu.`, true, 'Dan bied ik de vogel mijn excuses aan. Hij wil ook nooit meer mijn vriend zijn.'], ['Je moet hem openklappen.', false, 'Hij klapt zelf wel. Met zijn vleugels. In mijn gezicht.'], [`${ppP('Para')} is een kip.`, false, 'Een kip boven je hoofd? Die lekt ook. En legt.']] },
      { f: `Ik nies en ik nies, en er komt steeds een hond. Ben ik een tovenaar?`, vis: tlEm('🤧 → 🐶', 'elke keer'), kies: [[`Het klinkt als ${ppP('kachó')}. Dat is hond!`, true, 'KA-TSJOO! Hij is er weer. Hij heet nu Snotje.'], ['Ja, jij kunt toveren.', false, 'Dan tover ik nu een koe! HATSJOE! … Hond. Alweer.'], ['Honden houden van verkouden sokken.', false, 'Dat vind ik een beetje vies. Zelfs voor mij.']] },
      { f: 'Het bordje bij het hek.', zin: 'Pas op! De [] geeft melk en de [] eet dit bordje op.', stukjes: ['baka', 'kabritu'], extra: ['piská', 'para'], ja: 'Klaar! Hé, waar is het bordje? … Mek.' }],
    async slot(a) { a.figuren(['koko', 'trots'], ['blik', 'zweet']); await a.zeg('koko', 'trots', 'Iedereen weer binnen! Koe, paard, aap, kip… en Mek.'); await a.zeg('mek', 'war', 'Waarom zit ik ook achter het hek?', { toon: tlEm('🐐', ppP('kabritu')) }); await a.zeg('koko', 'lach', `Ik riep ${ppP('kabritu')}. Jij kwam.`); await a.zeg('blik', 'schrik', 'Haaa… haaa… niet weer… KA-TSJOE!', { geluid: 'boing' }); await a.zeg('zap', 'lach', 'Daar gaat de hond.'); } },
];

const PPHK = [
  { id: 'pp8', ico: '🎨', titel: 'Baron Gum was hier', kan: 'negen kleuren noemen, en de kleur op de goede plek zetten', decor: 'kunuku', prijs: 'verfpotten', prijsnaam: 'De verfpotten van de kunuku',
    async verhaal(a) {
      a.figuren(['koko', 'schrik'], ['mek', 'schrik']);
      await a.zeg('koko', 'schrik', 'Mijn dieren! Ze zijn… GRIJS? Nee, erger. Ze zijn van niks!', { toon: `<div class="av-rij pp-rij">${ppDier('piská')}${ppDier('para')}${ppDier('kangreu')}</div>`, geluid: 'boing' });
      await a.zeg('gum', 'trots', 'Mooi, hè? Kleuren zijn zo… aanwezig. Ik heb ze allemaal uitgegumd. Rustig.');
      await a.zeg('mek', 'boos', 'Zelfs mijn neef is leeg! Kijk dan!', { toon: ppDier('kabritu') });
      await a.zeg('koko', 'zeker', 'Geen paniek. In mijn schuur staat toververf. Maar die werkt alleen als je de kleur in het <b>Papiamentu</b> noemt.');
      await a.zeg('mek', 'feral', 'BLAUW! ROOD! SPIKKELTJES! … Hij doet niks.');
      await a.zeg('gum', 'lach', 'Haha. En jullie zeggen het ook nog in de verkeerde <b>volgorde</b>. Succes ermee.');
      await a.zeg('zap', 'feral', 'Volgorde? Die gaan we uitzoeken. Kom, Mek. En lik niet aan de verf.');
      await a.zeg('mek', 'oeps', 'Te laat.', { geluid: 'hap' });
    },
    async ontdek(a) {
      await a.doe('ppkaart', { woorden: PPT.kleur.slice(0, 5), wie: 'koko', vraag: 'Vijf potten. Draai ze om en noem de kleur.', goed: () => true, stil: 1 });
      await a.doe('koppel', { pp: 'koko', woorden: PPT.kleur.slice(0, 5), wie: 'koko', vraag: 'Welke kleur is dat?', goed: () => true });
      await a.doe('verf', { opdracht: [['piská', 'kòrá'], ['kangreu', 'blou'], ['kolebra', 'bèrdè']], extra: ['hel'], wie: 'koko', vraag: 'Lees wat er staat. Pak de goede pot en verf het goede dier.', goed: () => true });
      await a.zeg('mek', 'wow', 'Ze leven weer! Doe mij ook! Met strepen!', { toon: `<div class="av-rij pp-rij">${ppDier('piská', 'kòrá')}${ppDier('kangreu', 'blou')}${ppDier('kolebra', 'bèrdè')}</div>` });
      await a.doe('ppkaart', { woorden: PPT.kleur.slice(5), wie: 'koko', vraag: 'De laatste potten van de plank.', goed: () => true, stil: 1 });
      await a.doe('verf', { opdracht: [['para', 'oraño'], ['raton', 'shinishi'], ['kabritu', 'maron']], extra: ['kòrá', 'hel'], wie: 'koko', vraag: 'Nog drie dieren! Kijk goed welk woord <b>eerst</b> komt.', goed: () => true });
    },
    async kijk(a) {
      await a.zeg('koko', 'denk', 'Is het je opgevallen? Hier zie je een blauwe krab. In het Nederlands zeg je de kleur eerst.', { toon: `<div class="av-rij pp-rij">${avKol(ppDier('kangreu', 'blou'), '<b>blauwe</b> krab')}</div>` });
      await a.zeg('koko', 'wijs', `Maar op mijn verfbriefje stond: ${ppP('kangreu blou')}. Wat staat daar vooraan?`, { toon: tlRij(tlW('kangreu', ' blou')) });
      await a.zeg('koko', 'idee', 'De <b>krab</b>! Eerst zeg je wát het is. Dan pas welke kleur. Precies andersom dus.', { toon: tlRij(tlW('blauwe', ' krab', '🇳🇱'), tlW('kangreu', ' blou', '🇨🇼')) });
      await a.zeg('koko', 'blij', `En de kleur blijft altijd hetzelfde woord. Niet blauw, blauwe. Gewoon ${ppP('blou')}. Lekker rustig.`);
      await a.kies('koko', 'praat', 'Hoe zeg je dit?', [[ppP('piská hel'), true, ['koko', 'hart', 'Eerst de vis, dan geel. Baron Gum krijgt er de kriebels van!']], [ppP('hel piská'), false, ['koko', 'denk', 'Alle woorden goed! Maar op z\'n Nederlands. Wat zie je het eerst: de kleur of de vis? Bij ons komt de vis eerst.']], [ppP('piská pretu'), false, ['koko', 'denk', `Vis klopt, en hij staat goed. Maar ${ppP('pretu')} is zwart.`]]]);
    },
    samen: ppSamen('kleur', { woorden: ['kòrá', 'bèrdè'], maat: 'koko', start: 'Er zit nog verf in de potten. Samen verder!', derde: () => ppKlQ(3), gek: ['Ik droomde over een', ppK('kabritu', 'piská', 'kolebra', 'para'), ppK('hel', 'pretu', 'oraño', 'blanku'), 'met', ['een hoed', 'drie snorren', 'rolschaatsen'], '.'], gekna: 'Teken hem! Teken hem NU! Ik eet hem niet op. Misschien.' }),
    gen: n => ppGen('kleur', n, ppKlQ),
    leguit: () => [
      { f: `Een rode vis is dus ${ppP('kòrá piská')}. Eerst de kleur, want die zie je het best.`, vis: ppDier('piská', 'kòrá'), kies: [[`Andersom: ${ppP('piská kòrá')}. Eerst de vis.`, true, 'Eerst wat het is, dan de kleur! Dus ik ben… sok roze. Dat klinkt deftig.'], ['Ja, zo hoort het.', false, 'De verf doet niks. De vis kijkt mij verwijtend aan.'], ['Laat de kleur maar weg.', false, 'Dan lijkt het of Baron Gum heeft gewonnen. Dat gaan we niet doen.']] },
      { f: `${ppP('Hel')} is een enge plek met vuur. Dus een ${ppP('para hel')} is een vuurvogel! Rennen!`, vis: ppDier('para', 'hel'), kies: [[`${ppP('Hel')} is geel.`, true, 'O. Het is gewoon een kanariepietje. Ik kom weer onder het bed vandaan.'], ['Ja, ren!', false, 'Ik ren al! … Waarom zit hij nu op mijn hoofd te fluiten?'], [`${ppP('Hel')} is wit.`, false, 'Wit? Ik zie toch echt een banaankleur.']] },
      { f: 'Voor in het verfboek.', zin: 'In het Papiamentu zeg je eerst het [] en daarna de [].', stukjes: ['dier', 'kleur'], extra: ['vuur', 'getal'], ja: 'Dier, kleur. Dier, kleur. Sok, roze. Ik val in herhaling.' }],
    async slot(a) { a.figuren(['koko', 'trots'], ['gum', 'sip']); await a.zeg('koko', 'trots', 'Kijk nou! Mijn hele kunuku in kleur!', { toon: `<div class="av-rij pp-rij">${ppDier('kabritu', 'oraño')}${ppDier('para', 'hel')}${ppDier('raton', 'blou')}</div>`, geluid: 'tover' }); await a.zeg('gum', 'denk', 'Hmpf. Die gele vogel is… best… nou ja. Hij mag blijven.'); await a.zeg('mek', 'schrik', 'Koko? Mijn tong is nu bèrdè.'); await a.zeg('koko', 'lach', 'Dat komt ervan als je verf likt, dushi.', { geluid: 'boer' }); } },
];

avontuur('papiamentu/groeten', { titel: 'De poort van de kunuku', ico: '🚪', gids: 'koko', intro: 'De poort van Tio Koko gaat alleen open als je netjes groet. In het Papiamentu. En achter die poort staat soep.', h: PPHG });
avontuur('papiamentu/familie', { titel: 'Het fotoboek van Wela', ico: '📷', gids: 'wela', intro: 'Baron Gum heeft alle namen uit Wela\'s fotoboek gegumd. Mek denkt dat haar moeder de postbode is.', h: PPHF });
avontuur('papiamentu/eten', { titel: 'De keuken van Tio Koko', ico: '🍲', gids: 'koko', intro: 'Mek leest het recept voor. Er zit nu een auto in de soep.', h: PPHE });
avontuur('papiamentu/getallen', { titel: 'Krabben en treinen', ico: '🦀', gids: 'knip', intro: 'Klik klak! De krabben staan verkeerd om aan de start. Wie kan er tellen in het Papiamentu?', h: PPHT });
avontuur('papiamentu/dieren', { titel: 'Los op de kunuku', ico: '🐄', gids: 'koko', intro: 'Mek heeft het hek opgegeten. Alle dieren zijn los, en ze luisteren alleen naar Papiamentu.', h: PPHD });
avontuur('papiamentu/kleuren', { titel: 'De toververf', ico: '🎨', gids: 'koko', intro: 'Alle dieren zijn hun kleur kwijt. De verf werkt alleen als je het goed zegt. In de goede volgorde.', h: PPHK });

/* ---------- 7. de prijzen voor op het eiland ---------- */
wding('groetpoort', k => `<path d="M12 94V30q0-8 8-8t8 8v64zM72 94V30q0-8 8-8t8 8v64z" fill="${k('#C98A4A')}"/><path d="M28 38l16 8v42l-16 6zM72 38l-16 8v42l16 6z" fill="${k('#19B3A6')}"/><path d="M18 24q32-26 64 0" stroke="${k('#FF7A59')}" stroke-width="7" fill="none" stroke-linecap="round"/><circle cx="36" cy="60" r="3" fill="${k('#2B2257')}"/><circle cx="64" cy="60" r="3" fill="${k('#2B2257')}"/><path d="M46 94q8-22 0-36h8q-8 14 0 36z" fill="${k('#FFE9B0')}"/>`);
wding('belwela', k => `<rect x="24" y="8" width="52" height="86" rx="10" fill="${k('#2B2257')}"/><rect x="29" y="16" width="42" height="64" rx="4" fill="${k('#BFE7F5')}"/><circle cx="50" cy="52" r="16" fill="${k('#A8693F')}"/><path d="M32 48q0-20 18-20t18 20q-8-8-18-8t-18 8z" fill="${k('#E9E6F2')}"/><circle cx="43" cy="53" r="6" fill="none" stroke="${k('#19B3A6')}" stroke-width="3"/><circle cx="57" cy="53" r="6" fill="none" stroke="${k('#19B3A6')}" stroke-width="3"/><path d="M44 62q6 5 12 0" stroke="${k('#2B2257')}" stroke-width="2.4" fill="none" stroke-linecap="round"/><circle cx="50" cy="87" r="3.4" fill="${k('#FF7A59')}"/>`);
wding('familieboom', k => `<path d="M46 94q4-22 0-40h9q-4 18 1 40z" fill="${k('#8A5A3C')}"/><circle cx="50" cy="34" r="29" fill="${k('#4FB477')}"/><circle cx="27" cy="46" r="17" fill="${k('#5CC486')}"/><circle cx="74" cy="46" r="17" fill="${k('#5CC486')}"/><g fill="${k('#FFF1D2')}" stroke="${k('#D79A4B')}" stroke-width="2.5"><rect x="42" y="12" width="16" height="18" rx="3"/><rect x="18" y="38" width="16" height="18" rx="3"/><rect x="66" y="38" width="16" height="18" rx="3"/><rect x="42" y="42" width="16" height="18" rx="3"/></g><g fill="${k('#FF7A9A')}"><circle cx="50" cy="21" r="4"/><circle cx="26" cy="47" r="4"/><circle cx="74" cy="47" r="4"/><circle cx="50" cy="51" r="4"/></g>`);
wding('soeppan', k => `<path d="M34 34q-6-8 0-14t0-12M50 32q-6-8 0-14t0-12M66 34q-6-8 0-14t0-12" stroke="${k('#fff')}" stroke-width="4" fill="none" stroke-linecap="round"/><path d="M14 48h72q0 46-22 46H36Q14 94 14 48z" fill="${k('#5B6B8C')}"/><ellipse cx="50" cy="48" rx="37" ry="9" fill="${k('#7F90B3')}"/><ellipse cx="50" cy="48" rx="30" ry="6" fill="${k('#FF9F45')}"/><circle cx="40" cy="47" r="4" fill="${k('#FFE07A')}"/><path d="M56 49q8-8 14-2-6 5-14 2z" fill="${k('#8FD3F0')}"/><path d="M12 56q-8 8 2 14M88 56q8 8-2 14" stroke="${k('#7F90B3')}" stroke-width="5" fill="none" stroke-linecap="round"/>`);
wding('krabrij', k => `<path d="M24 74l-14 8M28 82l-10 12M76 74l14 8M72 82l10 12" stroke="${k('#E5484D')}" stroke-width="5" stroke-linecap="round"/><path d="M26 62Q8 58 10 40q9 0 9 8 6-9 12-6 0 13-5 20zM74 62q18-4 16-22-9 0-9 8-6-9-12-6 0 13 5 20z" fill="${k('#E5484D')}"/><ellipse cx="50" cy="72" rx="30" ry="21" fill="${k('#F2605F')}"/><path d="M42 54V44M58 54V44" stroke="${k('#E5484D')}" stroke-width="4"/><circle cx="42" cy="41" r="6" fill="${k('#fff')}"/><circle cx="58" cy="41" r="6" fill="${k('#fff')}"/><circle cx="43" cy="42" r="3" fill="${k('#2B2257')}"/><circle cx="57" cy="42" r="3" fill="${k('#2B2257')}"/><circle cx="50" cy="74" r="12" fill="${k('#FFF1D2')}"/><path d="M47 69l4-2v14" stroke="${k('#2B2257')}" stroke-width="3.4" fill="none" stroke-linecap="round"/>`);
wding('diestrein', k => `<path d="M2 92h96" stroke="${k('#8A5A3C')}" stroke-width="4" stroke-linecap="round"/><path d="M8 82V52h12V38h20v44z" fill="${k('#E5484D')}"/><rect x="24" y="44" width="11" height="11" rx="2" fill="${k('#BFE7F5')}"/><rect x="10" y="40" width="7" height="14" fill="${k('#2B2257')}"/><rect x="48" y="50" width="44" height="32" rx="5" fill="${k('#19B3A6')}"/><path d="M40 74h8" stroke="${k('#2B2257')}" stroke-width="4"/><g fill="${k('#FFC93C')}"><circle cx="16" cy="84" r="8"/><circle cx="33" cy="84" r="8"/><circle cx="58" cy="84" r="8"/><circle cx="82" cy="84" r="8"/></g><path d="M58 70v-12l-4 3M66 64a5 6 0 1 0 10 0 5 6 0 1 0-10 0" stroke="${k('#fff')}" stroke-width="3.4" fill="none" stroke-linecap="round"/><circle cx="14" cy="28" r="6" fill="${k('#fff')}"/><circle cx="24" cy="18" r="8" fill="${k('#fff')}"/>`);
wding('dierenhek', k => `<path d="M34 72V50q0-12 14-12h6q14 0 14 12v22z" fill="${k('#B9774A')}"/><path d="M34 46q-10 2-9 18 9 0 11-10zM68 46q10 2 9 18-9 0-11-10z" fill="${k('#8A5A3C')}"/><circle cx="44" cy="52" r="3" fill="${k('#2B2257')}"/><circle cx="58" cy="52" r="3" fill="${k('#2B2257')}"/><ellipse cx="51" cy="60" rx="5" ry="4" fill="${k('#2B2257')}"/><path d="M8 94V66l7-9 7 9v28zM43 94V66l7-9 7 9v28zM78 94V66l7-9 7 9v28z" fill="${k('#E0A766')}"/><path d="M3 74h94M3 87h94" stroke="${k('#C98A4A')}" stroke-width="6" stroke-linecap="round"/>`);
wding('verfpotten', k => `<g><path d="M8 58h28v32q0 4-4 4H12q-4 0-4-4z" fill="${k('#E9E6F2')}"/><ellipse cx="22" cy="58" rx="14" ry="5" fill="${k('#E5484D')}"/><path d="M14 60v14q3 5 6 0V62z" fill="${k('#E5484D')}"/></g><g><path d="M64 58h28v32q0 4-4 4H68q-4 0-4-4z" fill="${k('#E9E6F2')}"/><ellipse cx="78" cy="58" rx="14" ry="5" fill="${k('#2F7DF6')}"/><path d="M80 62v18q3 5 6 0V60z" fill="${k('#2F7DF6')}"/></g><g><path d="M34 46h32v44q0 4-4 4H38q-4 0-4-4z" fill="${k('#fff')}"/><ellipse cx="50" cy="46" rx="16" ry="6" fill="${k('#FFD23C')}"/><path d="M40 50v20q4 6 8 0V52z" fill="${k('#FFD23C')}"/><path d="M58 44L76 10" stroke="${k('#8A5A3C')}" stroke-width="6" stroke-linecap="round"/><path d="M52 48l4-12 10 6-6 8z" fill="${k('#FFD23C')}"/></g>`);
