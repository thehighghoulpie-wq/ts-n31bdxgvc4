'use strict';
/* =====================================================================
   Toverschool Sterrenlicht – de ploeg (cast v3)
   Iedereen die in de app rondloopt staat hier: naam, kleur, werk, karakter
   en stem. De tekeningen zelf staan in ploeg-figuren.js en ploeg-bijrollen.js,
   de bewegingen in css/ploeg.css. De volledige gids staat in FIGUREN.md.
   Teksten: [nl, pap, en]. pap = null betekent: Nederlands tonen (Papiamentu
   moet eerst nagekeken worden: needs family check).
   stem = [toonhoogte, tempo] voor de voorleesstem, toon = piepje bij het praten.
   ===================================================================== */

/* Oude namen -> nieuwe. Nodig om oude bewaarde spellen (eiland, strips) goed over te zetten. */
const OUD = { pip: 'mek', kiko: 'knal', maanlicht: 'slijm', yuana: 'koko', nova: 'zap', dax: 'blik', frommel: 'sok', warboel: 'gum', meeuw: 'knip' };

const PLOEG = [
  { id: 'mek', groep: 'ploeg', name: 'Mek', col: '#6C4CF0', subject: null, stem: [1.35, 1], toon: 520,
    job: ['Sterrengeit. Jouw gids op school', null, 'Star goat. Your guide at school'],
    line: ['Mèèè-ga leuk dat je er bent! Heb je iets te eten? Een komma is ook goed.', null, 'Meee-ga nice to see you! Got a snack? A comma is fine too.'],
    dol: 'Alles wat je kunt eten. En alles wat je niet kunt eten.', bang: 'Een leeg bord.', gewoonte: 'Eet je huiswerk op. Per ongeluk. Elke dag.',
    grap: 'In zijn buik woont een ster. Die heet Pit. Als Mek boert, knippert het licht op zijn buik.', maatje: 'Pit, de ster in zijn buik' },
  { id: 'knal', groep: 'ploeg', name: 'Professor Knal', kort: 'Knal', col: '#E4572E', subject: 'rekenen', stem: [1.1, 1.12], toon: 330,
    job: ['Professor van rekenen en breuken', null, 'Teacher of numbers and fractions'],
    line: ['Welkom in mijn lab! Ik ben voor driekwart blij en voor een kwart ontploft.', null, 'Welcome to my lab! I am three quarters happy and one quarter exploded.'],
    dol: 'Proefjes. Vooral proefjes die BOEM doen.', bang: 'Stilte. Dan is er vast iets mis.', gewoonte: 'Drukt op elke knop. Ook als er "niet drukken" op staat.',
    grap: 'Haar snor leeft. Hij heet Harrie en hij is precies een breukstreep lang.', maatje: 'Harrie, de levende snor' },
  { id: 'slijm', groep: 'ploeg', name: 'Juf Slijm', kort: 'Slijm', col: '#0E8F72', subject: 'taal', stem: [.82, .78], toon: 240,
    job: ['Juf van taal en rare woorden', null, 'Teacher of language and odd words'],
    line: ['Goedemorgen… Neem… rustig… de… tijd. Mmm. "Rustig". Wat een smakelijk woord.', null, 'Good… morning. Take… your… time. Mmm. "Time". What a tasty word.'],
    dol: 'Rare woorden. Ze proeft ze: "kaboutervoeten" smaakt naar aardbei.', bang: 'Zout. En het woord "snel".', gewoonte: 'Begint een zin op maandag en is op woensdag klaar.',
    grap: 'Overal waar ze loopt, blijft een slijmspoor van letters liggen.', maatje: 'Haar huisje: er past een hele bibliotheek in' },
  { id: 'koko', groep: 'ploeg', name: 'Tio Koko', kort: 'Koko', col: '#0A8FB5', subject: 'papiamentu', stem: [.9, .95], toon: 280,
    job: ['Oom van het Papiamentu en de snacks', null, 'Uncle of Papiamentu and snacks'],
    line: ['Bon bini! Kom binnen, ga zitten, eet wat. Eerst eten, dan leren.', 'Bon bini!', 'Bon bini! Come in, sit down, eat something. Food first, then learning.'],
    dol: 'Eten uitdelen. Muziek. En iedereen "dushi" noemen, ook de stoel.', bang: 'Dat iemand honger heeft.', gewoonte: 'Draagt altijd een pan eten op zijn hoofd. Voor als iemand honger krijgt.',
    grap: 'De plaatjes op zijn hemd bewegen als hij even niet kijkt.', maatje: 'Zijn hemd' },
  { id: 'zap', groep: 'ploeg', name: 'Zap', col: '#D6247F', subject: null, stem: [1.3, 1.3], toon: 460,
    job: ['Koerier van de toverdrank en het oefenen', null, 'Courier of potions and practice'],
    line: ['Hoi! Klaar? Ik ook! Gaan! O wacht. Waarheen?', null, 'Hi! Ready? Me too! Go! Oh wait. Where to?'],
    dol: 'Hard rijden. Bochten. Nog harder rijden.', bang: 'Wachten. Zelfs drie tellen. Eén… nee, kan niet.', gewoonte: 'Brengt pakjes weg voordat er iets in zit.',
    grap: 'Haar kapsel verandert van kleur en vorm als haar humeur verandert.', maatje: 'Haar racestoel. Die heeft echte vlammen' },
  { id: 'blik', groep: 'ploeg', name: 'Ridder Blik', kort: 'Blik', col: '#4C6A92', subject: null, stem: [.7, .95], toon: 200,
    job: ['Ridder van de moeilijke uitdagingen', null, 'Knight of the hard challenges'],
    line: ['Ik ben Ridder Blik en ik ben nergens voor bang! Alleen voor blikopeners. Die zijn zo eng en zo lang!', null, 'I am Sir Tin and I never fear! Except… eek, a tin opener is here!'],
    dol: 'Rijmen. Ook als het niet lukt.', bang: 'Blikopeners. En regen, want dan roest hij.', gewoonte: 'Praat ALTIJD net iets te hard.',
    grap: 'In het blik zit een kleiner blik. En daarin nog een. Niemand weet waar het stopt.', maatje: 'De kleinere Blik in zijn buik' },
  { id: 'sok', groep: 'ploeg', name: 'Sok', col: '#C4660F', subject: null, stem: [1.5, 1.05], toon: 610,
    job: ['Snapt nog niks. Jij bent zijn juf of meester', null, 'Understands nothing yet. You are his teacher'],
    line: ['Ik weet alles! Een vis is een natte vogel. Logisch toch?', null, 'I know everything! A fish is a wet bird. Makes sense, right?'],
    dol: 'Gelijk hebben. Dat is nog nooit gebeurd.', bang: 'De wasmachine. Daar raakte hij zijn broer kwijt.', gewoonte: 'Zegt "logisch toch?" na alles wat niet klopt.',
    grap: 'Hij is de helft van een paar. Als jij hem iets uitlegt, groeit er een gat in hem dicht.', maatje: 'Zijn verdwenen broer, ook Sok' },
  { id: 'knip', groep: 'ploeg', name: 'Knip', col: '#D8392B', subject: null, stem: [1.05, 1.1], toon: 380,
    job: ['Kleermaker van de toverkast', null, 'Tailor of the magic wardrobe'],
    line: ['Knip knip! Twee precies gelijke stukken. Dit grote is voor mij.', null, 'Snip snip! Two exactly equal pieces. This big one is mine.'],
    dol: 'Stof, knopen en andermans koekjes.', bang: 'Een lineaal. Dan zie je dat het scheef is.', gewoonte: 'Loopt zijwaarts weg als er een koekje mist.',
    grap: 'Alles wat hij knipt is "precies gelijk". Het is nooit gelijk.', maatje: 'Zijn meetlint' },
  { id: 'wela', groep: 'ploeg', name: 'Wela', col: '#B0447A', subject: null, stem: [.95, .85], toon: 300,
    job: ['Belt je om een praatje te maken', null, 'Calls you for a chat'],
    line: ['Hallo? Hallo! Zie je mij? Ik zie alleen mijn eigen voorhoofd.', null, 'Hello? Hello! Can you see me? I only see my own forehead.'],
    dol: 'Bellen. En vragen of je al gegeten hebt.', bang: 'Dat ene knopje op haar telefoon.', gewoonte: 'Houdt de telefoon veel te dichtbij.',
    grap: 'Haar bril staat op haar hoofd. Ze zoekt al een week.', maatje: 'Haar telefoon' },
  { id: 'gum', groep: 'boef', name: 'Baron Gum', kort: 'Gum', col: '#C9306B', subject: null, stem: [.55, .85], toon: 120,
    job: ['De grote boef: hij gumt alles uit', null, 'The big villain: he rubs everything out'],
    line: ['Mwa-ha-ha! Ik gum all s uit! Eh… all_s. Wie heeft mijn letter?', null, 'Mwah-ha-ha! I rub out ev rything! Er… who took my letter?'],
    dol: 'Lege bladzijden.', bang: 'Kinderen die iets écht snappen. Dat krijgt hij niet uitgegumd.', gewoonte: 'Gumt per ongeluk letters uit zijn eigen zinnen.',
    grap: 'Bij elk goed antwoord slijt hij een stukje. Straks past hij in een etui.', maatje: 'De Etui-bende' },
  { id: 'prop', groep: 'boef', name: 'Prop', col: '#8D86A8', stem: [1.2, 1.1], toon: 420, job: ['Etui-bende: een boze prop papier', null, 'Pencil Case Gang: an angry paper ball'],
    line: ['Ik was vroeger een tekening. Niemand hing mij op!', null, 'I used to be a drawing. Nobody hung me up!'], grap: 'Kan niet boos blijven: als je hem gladstrijkt, giechelt hij.' },
  { id: 'vlek', groep: 'boef', name: 'Vlek', col: '#2F4BC4', stem: [.9, .8], toon: 180, job: ['Etui-bende: een inktvlek die overal zit', null, 'Pencil Case Gang: an ink blot on everything'],
    line: ['Oeps. Dat was ik. Dat ook. En dat daar.', null, 'Oops. That was me. That too. And that.'], grap: 'Verstopt zich altijd op een witte trui.' },
  { id: 'poef', groep: 'boef', name: 'Poef', col: '#7FA3C7', stem: [1.4, .9], toon: 540, job: ['Etui-bende: een spookje van krijtstof', null, 'Pencil Case Gang: a chalk dust ghost'],
    line: ['Boe! Schrok je? Ik wel. Van mezelf.', null, 'Boo! Scared? I was. Of myself.'], grap: 'Moet steeds niezen en is dan even weg.' },
  { id: 'plak', groep: 'boef', name: 'Plak', col: '#C99A1E', stem: [.95, .9], toon: 260, job: ['Etui-bende: een rol plakband die niet loslaat', null, 'Pencil Case Gang: tape that will not let go'],
    line: ['Laat me los! O nee. Ik plak zelf.', null, 'Let me go! Oh no. I am the sticky one.'], grap: 'Zit vast aan de stoel. Al sinds dinsdag.' },
  { id: 'knoop', groep: 'boef', name: 'Knoop', col: '#D14B8F', stem: [1.1, 1.2], toon: 400, job: ['Etui-bende: een veter in de war', null, 'Pencil Case Gang: a muddled shoelace'],
    line: ['Links over rechts, en dan… wie ben ik?', null, 'Left over right, and then… who am I?'], grap: 'Struikelt over zichzelf. Letterlijk.' },
  { id: 'nietes', groep: 'boef', name: 'Nietes', col: '#C23A3A', stem: [.8, 1.2], toon: 220, job: ['Etui-bende: een nietmachine die nee zegt', null, 'Pencil Case Gang: a stapler that says no'],
    line: ['Nietes! Nietes! Nietes!', null, 'Is not! Is not! Is not!'], grap: 'Als je "nietes" tegen hem zegt, raakt hij in de war en zegt hij "welles".' },
  { id: 'scherp', groep: 'boef', name: 'Scherp', col: '#3E8F9E', stem: [.65, 1], toon: 150, job: ['Etui-bende: een puntenslijper met trek', null, 'Pencil Case Gang: a hungry sharpener'],
    line: ['Heb jij een potlood? Heel klein hapje maar.', null, 'Got a pencil? Just a tiny bite.'], grap: 'Lijkt eng, maar huilt bij zielige films.' },
  { id: 'rinkel', groep: 'boef', name: 'Rinkel', col: '#D9621E', stem: [1.25, 1.35], toon: 700, job: ['Etui-bende: een wekker die altijd fout loopt', null, 'Pencil Case Gang: an alarm that is always wrong'],
    line: ['TRRRING! Opstaan! O, het is pas nacht. TRRRING!', null, 'BRRRING! Wake up! Oh, it is night. BRRRING!'], grap: 'Valt zelf in slaap als het echt ochtend is.' },
  { id: 'kat', groep: 'dier', name: 'Rek', col: '#B4540F', toon: 480, job: ['Harmonicakat. Rekt zich heel ver uit', null, 'Accordion cat. Stretches very far'], line: ['Miauw-ie-auw-ie-auw!', null, 'Mee-ow-ow-ow!'], grap: 'Zijn kop is al binnen als zijn staart nog buiten staat.' },
  { id: 'flamingo', groep: 'dier', name: 'Strik', col: '#E8548C', toon: 560, job: ['Flamingo met een strik in de nek', null, 'Flamingo with a bow in the neck'], line: ['Wie kan dit losmaken?', null, 'Can anyone undo this?'], grap: 'Zijn nek zit in de knoop. Hij vindt het chic.' },
  { id: 'leguaan', groep: 'dier', name: 'Dutje', col: '#4E9A3B', toon: 230, job: ['Leguaan die altijd bijna slaapt', null, 'Iguana, nearly asleep'], line: ['Ik ben wakk… zzz.', null, 'I am awa… zzz.'], grap: 'Won een keer een wedstrijd. Slapend.' },
  { id: 'schildpad', groep: 'dier', name: 'Palmpje', col: '#2F9C86', toon: 260, job: ['Schildpad met een eiland op de rug', null, 'Turtle with an island on its back'], line: ['Ik ben altijd op vakantie.', null, 'I am always on holiday.'], grap: 'Op zijn rug past precies één strandstoel.' },
  { id: 'uil', groep: 'dier', name: 'Flap', col: '#5A5FC7', toon: 640, job: ['Vleermuis die alles op zijn kop ziet', null, 'Bat who sees everything upside down'], line: ['Waarom hangen jullie allemaal ondersteboven?', null, 'Why are you all upside down?'], grap: 'Drinkt zijn thee ondersteboven. Dat gaat nooit goed.' },
  { id: 'wolk', groep: 'dier', name: 'Wiebel', col: '#8C6BE0', toon: 600, job: ['Kwalletje dat door de lucht zweeft', null, 'Little jellyfish that floats in the air'], line: ['Blub. Ik bedoel: hallo.', null, 'Blub. I mean: hello.'], grap: 'Trilt als een pudding wanneer je lacht.' },
  { id: 'eenhoorn', groep: 'dier', name: 'Softie', col: '#E58BB8', toon: 580, job: ['Eenhoorn met een smeltend ijsje', null, 'Unicorn with a melting ice cream'], line: ['Snel! Lik! Het druppelt!', null, 'Quick! Lick! It is dripping!'], grap: 'Mag niet te lang in de zon. Dan wordt hij een paard.' },
  { id: 'draak', groep: 'dier', name: 'Peper', col: '#D93A2B', toon: 440, job: ['Peperdraak die bellen hikt', null, 'Pepper dragon who hiccups bubbles'], line: ['Pas op, vuur! Hik. O. Weer een bel.', null, 'Look out, fire! Hic. Oh. Another bubble.'], grap: 'Wil heel graag vuur spuwen. Het worden steeds zeepbellen.' }
];
const WIE = {}; PLOEG.forEach(c => { WIE[c.id] = c; if (!c.kort) c.kort = c.name; });
const CAST2 = PLOEG.filter(c => ['knal', 'slijm', 'koko', 'zap', 'blik', 'sok', 'knip'].includes(c.id));   // figuren die je op je eiland en in strips kunt zetten (Mek stond daar al)
const DIERNAAM = id => (WIE[id] || {}).name || '';

/* ---------- tekeningen opvragen ---------- */
const wieId = id => OUD[id] || id;
/** Een leraar of vriend. stand = stemming (zie STAND in ploeg-motor.js). */
function castImg(id, cls = '', stand = 'blij', o) { return figuur(wieId(id), stand, 'teacher cast-img ' + cls, o); }
function teacherSVG(id, cls = '', stand = 'blij', o) { return castImg(id, cls, stand, o); }
function mekSVG(mood = 'blij', cls = '', o) { return figuur('mek', mood, 'mek mood-' + mood + ' ' + cls, o); }
function petSVG(id, cls = '', stand = 'blij', o) {
  return figuur(id, stand, 'pet ' + cls, o) || `<svg class="pet ${cls}" viewBox="0 0 200 200" aria-hidden="true"><text x="100" y="124" text-anchor="middle" font-size="70" fill="#B9A7E8">?</text></svg>`;
}

/* ---------- een figuur van stemming laten wisselen ---------- */
/** Tekent een figuur opnieuw met een andere stemming en houdt zijn klassen en stijl. */
function figZet(el, stand, o) {
  if (!el || !el.dataset || !el.dataset.fig) return el;
  const cls = [...el.classList].filter(c => !/^(fig|p-.+|s-.+|mood-.+|talk)$/.test(c)).join(' ');
  const opt = Object.assign(el.dataset.o ? JSON.parse(el.dataset.o) : {}, o || {});
  const d = document.createElement('div'); d.innerHTML = figuur(el.dataset.fig, stand, cls, opt);
  const n = d.firstElementChild; n.style.cssText = el.style.cssText; if (el.id) n.id = el.id;
  if (el.classList.contains('talk')) n.classList.add('talk');
  el.replaceWith(n); return n;
}
/** Even een andere stemming, en dan weer terug. */
function figEven(el, stand, ms = 1800, terug = 'blij') {
  const n = figZet(el, stand); if (!n || !n.dataset || !n.dataset.fig) return n;
  setTimeout(() => { if (n.isConnected && n.dataset.stand === stand) figZet(n, terug); }, ms);
  return n;
}

/* ---------- niemand is een sticker: af en toe doet iemand iets geks ---------- */
function figLeven() {
  if (document.hidden || typeof motionOK !== 'function' || !motionOK()) return;
  const kan = $$('.screen.active .fig[data-stand="blij"], .modal.show .fig[data-stand="blij"]').filter(f => {
    if (f.closest('.nogek, .dstage, #strip, .praat') || f.classList.contains('talk')) return false;
    const r = f.getBoundingClientRect(); return r.width > 44 && r.bottom > 0 && r.top < innerHeight;
  });
  if (kan.length) figEven(kies(kan), 'gek', 2600);
}
setInterval(figLeven, 7000);

/* ---------- de ploeg leren kennen ---------- */
const GROEPEN = [['ploeg', ['De ploeg', null, 'The squad']], ['dier', ['De beestenboel', null, 'The pets']], ['boef', ['De boeven', null, 'The villains']]];
function openFriends() {
  const el = $('#friends');
  el.innerHTML = backbar('🧙 ' + t('friendsTitle')) + `<div class="wrap">${ploegStrip()}<p class="muted center">${t('friendsSub')}</p>
    ${GROEPEN.map(([g, n]) => `<h2 class="ploegkop">${tri(n)}</h2><div class="friends g-${g}">${PLOEG.filter(c => c.groep === g).map(c => `<button class="friend card" data-id="${c.id}" style="--fc:${c.col}">
      ${castImg(c.id, 'fimg')}<b>${esc(c.name)}</b><span class="fjob">${esc(tri(c.job))}</span>${D.maat === c.id ? '<i class="fav" aria-label="Jouw favoriet">💜</i>' : ''}</button>`).join('')}</div>`).join('')}
    <p class="center"><button class="btn ghost" id="niesweer">🤧 ${tri(['Kijk De Grote Nies nog eens', null, 'Watch The Big Sneeze again'])}</button></p></div>`;
  bindCommon(el); show('friends');
  $('#niesweer', el).onclick = () => { SND.click(); startNies(); };
  $$('.friend', el).forEach(b => b.onclick = () => { SND.click(); openWie(b.dataset.id); });
  stagger($$('.friend', el), 'pop', 40, 60);
}
/** De kaart van één figuur. Tik erop, dan doet het figuur steeds iets anders. */
function openWie(id) {
  const c = WIE[id]; if (!c) return;
  const boef = c.groep === 'boef' && id !== 'gum', rij = boef ? ['aanval', 'geraakt', 'verlies', 'vriend', 'gek'] : ['feral', 'gek', 'denk', 'wijs', 'lach', 'troost', 'schrik', 'dans'];
  const r = (ico, kop, tx) => tx ? `<p><b>${ico} ${kop}</b> ${esc(tx)}</p>` : '';
  modal(`<div class="wiekaart" style="--fc:${c.col}"><button class="wiefig" id="wiefig" aria-label="Tik op ${esc(c.name)}">${castImg(id, 'groot')}</button>
    <h2>${esc(c.name)}</h2><p class="fjob">${esc(tri(c.job))}</p><div class="bubble">${esc(tri(c.line))}</div>
    <div class="wielijst">${r('💛', 'Dol op:', c.dol)}${r('😱', 'Bang voor:', c.bang)}${r('🙈', 'Rare gewoonte:', c.gewoonte)}${r('😂', 'Wist je dit?', c.grap)}${r('🤝', 'Maatje:', c.maatje)}</div></div>`, [...(c.groep === 'ploeg' && D.maat !== id ? [{ label: '💜 ' + tri(['Mijn favoriet', null, 'My favourite']), cls: 'ghost', fn: () => { D.maat = id; save(); SND.fanfare(); if (current === 'friends') openFriends(); toast(`💜 <b>${esc(c.name)}</b> ${tri(['staat nu bij jou op het eiland!', null, 'now stands next to you on the island!'])}`); } }] : []), { label: tri(['Leuk!', null, 'Nice!']), cls: 'primary' }]);
  let i = 0; const kn = $('#wiefig'); if (kn) kn.onclick = () => { const s = rij[i++ % rij.length]; tone([c.toon || 400, (c.toon || 400) * 1.3], .06, 'triangle', .03); const n = figEven($('.fig', kn), s, 1700); move(n, s === 'feral' || s === 'dans' ? 'hop' : 'jelly'); };
}

/* ---------- wat doen die gekken vandaag? elke dag een ander mini-stripje ---------- */
const PLOEGDAG = [
  [['mek', 'oeps', 'Ik heb je huiswerk niet opgegeten.'], ['slijm', 'denk', 'Er… steekt… een… hoekje uit je mond.'], ['mek', 'hik', 'Dat is sla.']],
  [['zap', 'zwaai', 'Pakje! Voor jou! Doei!'], ['knal', 'oeps', 'Er zit niks in.'], ['zap', 'wow', 'O! Vergeten! Ik ben te snel!']],
  [['blik', 'trots', 'Ik vrees geen draak, ik vrees geen beer!'], ['koko', 'zwaai', 'Wil iemand soep uit blik?'], ['blik', 'schrik', 'IK BEN HIER NIET MEER!']],
  [['sok', 'zeker', 'De zon is een lamp. Iemand doet hem elke avond uit.'], ['zap', 'denk', 'Wie dan?'], ['sok', 'wijs', 'De conciërge. Logisch toch?']],
  [['knip', 'blij', 'Ik heb de taart eerlijk verdeeld.'], ['knal', 'boos', 'Dat stuk is drie keer zo groot!'], ['knip', 'oeps', 'Dat is… een optisch koekje.']],
  [['slijm', 'zeker', 'Ik daag je uit… voor… een… hardloop…'], ['zap', 'dans', 'Klaar! Ik ben al terug!'], ['slijm', 'trots', '…wedstrijd.']],
  [['koko', 'lach', 'Dushi, eet nog wat.'], ['mek', 'slaap', 'Ik kan niet meer.'], ['koko', 'schrik', 'Mek kan niet meer?! Bel een dokter!']],
  [['knal', 'idee', 'Harrie en ik hebben iets uitgevonden!'], ['blik', 'wow', 'Wat dan?'], ['knal', 'feral', 'Een deur die ontploft als je klopt!']],
  [['wela', 'blij', 'Hallo? Ik zie een neus.'], ['mek', 'lach', 'Dat is uw eigen neus, Wela.'], ['wela', 'trots', 'Mooie neus.']],
  [['gum', 'boos', 'Ik ga jullie rekensch ift uitgummen!'], ['slijm', 'denk', 'Je mist… de r.'], ['gum', 'schrik', 'Niet WÉÉ !']],
  [['sok', 'blij', 'Ik heb mijn broer gevonden!'], ['blik', 'denk', 'Dat is een handschoen.'], ['sok', 'zeker', 'Mijn neef dan.']],
  [['mek', 'hik', 'Hap. Lekker.'], ['knal', 'schrik', 'Dat was mijn liniaal!'], ['mek', 'denk', 'Dertig centimeter. Precies goed.']],
  [['zap', 'snap', 'Mijn haar is blauw! Ik ben vast rustig!'], ['slijm', 'hart', 'Mooi… zo…'], ['zap', 'feral', 'KLAAR! Nu is het weer roze!']],
  [['koko', 'wijs', 'Ik vertel even een kort verhaal.'], ['blik', 'slaap', 'Zzz… rrr… blik…'], ['koko', 'lach', '…en dat was de eerste zin.']],
  [['knip', 'trots', 'Ik heb een jas voor je gemaakt, Slijm.'], ['slijm', 'denk', 'Hij heeft… drie… mouwen.'], ['knip', 'zeker', 'Eén voor als je jarig bent.']],
  [['blik', 'zweet', 'Het regent! Straks roest mijn knie!'], ['sok', 'wijs', 'Trek mij aan! Ik ben waterdicht!'], ['sok', 'sip', 'Ik ben niet waterdicht.']],
  [['knal', 'denk', 'Waarom is het hier zo stil?'], ['mek', 'oeps', 'Ik heb de bel opgegeten.'], ['mek', 'hik', 'Tring.']],
  [['gum', 'zeker', 'Vandaag gum ik de tafel van 5 uit!'], ['zap', 'lach', 'Te laat! Die zit al in ons hoofd!'], ['gum', 'sip', 'Ik haat hoofden.']],
  [['slijm', 'hart', 'Ik vond vandaag het woord… "slagroomtaart".'], ['mek', 'wow', 'Waar? WAAR?'], ['slijm', 'zeker', 'Het is een woord, Mek.']],
  [['wela', 'denk', 'Waar is mijn bril?'], ['zap', 'wijs', 'Op uw hoofd!'], ['wela', 'wow', 'Dan zoek ik nu mijn hoofd.']],
  [['blik', 'cool', 'In mij zit nog een Blik, dat weet ieder kind.'], ['sok', 'denk', 'En in die?'], ['blik', 'oeps', 'Dat durf ik niet te kijken, want ik ben bang wat ik vind.']]
];
/** Het stripje van vandaag. */
const ploegVandaag = (d = new Date()) => PLOEGDAG[Math.floor((d - new Date(d.getFullYear(), 0, 0)) / 864e5) % PLOEGDAG.length];
function ploegStrip() { return `<div class="dagstrip">${ploegVandaag().map(([w, m, z]) => `<div class="ds-p"><div class="ds-b">${esc(z)}</div>${castImg(w, 'ds-f', m)}</div>`).join('')}</div>`; }
