'use strict';
/* =====================================================================
   Avonturen: grote getallen, plus en min (gr1-gr4) en geld (ge1-ge2)
   Elke vraag heeft q.som: tools/check-av.js rekent het antwoord los na.
   ===================================================================== */
const geC = (a, b, op) => `<div class="av-som">${columnCalc(a, b, op, {}).html}</div>`;
const geP = (n, k = 4, hi) => `<div class="av-plek">${placeChart(n, k, hi)}</div>`;
const geK = c => (c / 100).toFixed(2).replace('.', ',');
const gePm = (a, b, op) => { const c = columnCalc(a, b, op, {}); return [[`Zet ze netjes onder elkaar. Begin <b>rechts</b>, bij de eenheden.`, ''], ...c.steps.slice(0, 4).map(s => [s, '']), [`Klaar! Er staat <b>${fmtBig(op === '+' ? a + b : a - b)}</b>.`, geC(a, b, op)]]; };

wding('flat', k => `<rect x="18" y="8" width="64" height="86" rx="6" fill="${k('#4FA3E3')}"/>${[0, 1, 2, 3].map(y => [0, 1, 2].map(x => `<rect x="${26 + x * 17.5}" y="${16 + y * 17}" width="13" height="12" rx="2.5" fill="${k((x + y) % 3 ? '#FFF2B8' : '#FFC93C')}"/>`).join('')).join('')}<rect x="41" y="82" width="18" height="12" rx="3" fill="${k('#1B4F8A')}"/><path d="M14 10H86L78 0H22Z" fill="${k('#D8396F')}"/>`);
wding('toren', k => `${[[8, 70], [38, 70], [68, 70], [23, 46], [53, 46], [38, 22]].map(([x, y], i) => `<rect x="${x}" y="${y}" width="27" height="24" rx="4" fill="${k(['#E0457B', '#FFC93C', '#54C98E', '#6C4CF0', '#F08A24', '#4FA3E3'][i])}"/><path d="M${x} ${y + 7}h27" stroke="#fff" stroke-width="3" opacity=".75"/>`).join('')}<path d="M51 22V4l14 6-14 6" fill="${k('#D8396F')}" stroke="${k('#7A1F45')}" stroke-width="2.4"/>`);
wding('berg', k => `<path d="M2 94Q50 60 98 94Z" fill="${k('#F3D9A0')}"/>${[[30, 78], [50, 80], [70, 78], [40, 62], [60, 62], [50, 46]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="11.5" fill="${k('#8A5A3C')}"/><circle cx="${x - 3}" cy="${y - 3}" r="1.7" fill="#2B1A10"/><circle cx="${x + 3}" cy="${y - 3}" r="1.7" fill="#2B1A10"/><circle cx="${x}" cy="${y + 2}" r="1.7" fill="#2B1A10"/>`).join('')}<path d="M50 34Q34 12 18 20Q32 20 50 34Q52 10 72 8Q60 18 50 34" fill="${k('#3FAE6B')}"/>`);
wding('hoed', k => `<path d="M50 94V60" stroke="${k('#8A5A3C')}" stroke-width="7"/><path d="M30 94H70" stroke="${k('#8A5A3C')}" stroke-width="7" stroke-linecap="round"/><path d="M12 54Q50 74 88 54Q80 46 70 46L64 22Q50 14 36 22L30 46Q20 46 12 54Z" fill="${k('#B98A5A')}"/><path d="M31 42Q50 52 69 42L67 34Q50 42 33 34Z" fill="${k('#5B3FD0')}"/><circle cx="72" cy="74" r="12" fill="#DFF3FF" stroke="${k('#4B34C4')}" stroke-width="5"/><path d="M80 83l10 10" stroke="${k('#4B34C4')}" stroke-width="6" stroke-linecap="round"/>`);
wding('kikker', k => `<path d="M6 94Q50 72 94 94Z" fill="${k('#5CC6E8')}"/><ellipse cx="50" cy="66" rx="27" ry="22" fill="${k('#F2A20C')}"/><circle cx="37" cy="44" r="10" fill="${k('#F2A20C')}"/><circle cx="63" cy="44" r="10" fill="${k('#F2A20C')}"/><circle cx="37" cy="43" r="5" fill="#fff"/><circle cx="63" cy="43" r="5" fill="#fff"/><circle cx="38" cy="43" r="2.6" fill="#2B2257"/><circle cx="62" cy="43" r="2.6" fill="#2B2257"/><path d="M38 66Q50 78 62 66" stroke="#7A3F00" stroke-width="3.4" fill="none" stroke-linecap="round"/><path d="M72 74q14 2 10 18" stroke="${k('#D98200')}" stroke-width="9" fill="none" stroke-linecap="round"/>`);
wding('kassa', k => `<rect x="12" y="52" width="76" height="42" rx="8" fill="${k('#D8396F')}"/><path d="M22 52L30 26H70L78 52Z" fill="${k('#F27CA3')}"/><rect x="34" y="8" width="32" height="20" rx="5" fill="${k('#2B2257')}"/><path d="M41 18h18" stroke="#7CF0C0" stroke-width="5" stroke-linecap="round"/>${[36, 46, 56, 64].map(x => `<circle cx="${x}" cy="40" r="3.6" fill="#fff"/>`).join('')}<rect x="20" y="66" width="60" height="17" rx="4" fill="${k('#8E1F4B')}"/><circle cx="50" cy="74" r="4" fill="${k('#FFC93C')}"/>`);

avMis({
  'ge-plaats': { ouder: 'Weet niet goed hoeveel een cijfer waard is op zijn plek (de 3 in 4.352 is 300).', tip: 'Schrijf een getal van 4 cijfers op en vraag: "Hoeveel euro is dit cijfer waard?"', uit: [
    q => ({ w: 'knal', m: 'idee', t: 'Een cijfer is net een bewoner. Hoe <b>verder naar links</b> hij woont, hoe rijker hij is! Kijk in welke kamer hij zit.', vis: q.n ? geP(q.n, String(q.n).length) : geP(4352) }),
    () => ({ w: 'koko', m: 'lach', t: 'Denk aan geld. 4.352 euro: dat zijn 4 briefjes van duizend, <b>3 briefjes van honderd</b>, 5 van tien en 2 losse euro\'s.', vis: avBlokN(4352) }),
    () => ({ w: 'blik', m: 'snap', t: 'Vervang alle cijfers erachter door een <b>nul</b>. In 4.<b>3</b>52 wordt dat 4.<b>3</b>00. Dus die 3 is 300 waard!', vis: avS('4.<b>3</b>52 → <b>300</b>') })] },
  'ge-nul': { ouder: 'Vergeet de nul als er ergens "niks" zit (vierduizend tweeënvijftig = 4.052).', tip: 'Dicteer getallen met een gat erin: 3.008, 5.060. Laat eerst vier streepjes zetten.', uit: [
    q => ({ w: 'knal', m: 'schrik', t: 'Er is een kamer leeg, en nu schuift <b>iedereen op</b>! Zet een <b>nul</b> in de lege kamer. Die houdt de plek vrij.', vis: q.n ? geP(q.n, String(q.n).length) : geP(4052) }),
    () => ({ w: 'zap', m: 'idee', t: 'Zet eerst streepjes neer: één voor elke plek. Duizend, honderd, tien, één. Vul ze van links naar rechts. Leeg? Dan een nul.', vis: avS('4 . <u>0</u> 5 2') }),
    () => ({ w: 'mek', m: 'oeps', t: 'Ik at een keer een nul op. Toen was 4.052 ineens 452. Mijn verjaardagsgeld was op slag <b>tien keer kleiner</b>. Nooit meer doen.', vis: avS('4.052 ≠ 452') })] },
  'ge-omdraai': { ouder: 'Schrijft de cijfers in de volgorde waarin je ze hoort (vijfendertig = 53).', tip: 'Speel dictee met getallen onder de 100. Laat eerst de tientallen opschrijven, met een leeg plekje erachter.', uit: [
    () => ({ w: 'slijm', m: 'wijs', t: 'Onze taal is… een beetje gek. We zeggen eerst de <b>vijf</b> en dan de <b>dertig</b>. Maar je schrijft… eerst de dertig.', vis: avS('vijf-en-<b>dertig</b> → <b>3</b>5') }),
    () => ({ w: 'zap', m: 'idee', t: 'Wacht met schrijven tot je het <b>hele</b> woord hebt gehoord. Zoek dan het stuk met "tig". Dat komt vooraan.', vis: avS('…en<b>zestig</b> → <b>6</b>_') }),
    () => ({ w: 'blik', m: 'lach', t: 'Bij mij komt mijn helm eerst en dan mijn hoofd. Bij getallen is het net zo gek: je <b>hoort</b> het achterste cijfer het eerst.', vis: '' })] },
  'pl-wissel': { ouder: 'Vergeet bij optellen het onthouden (de 1 die doorschuift).', tip: 'Reken samen 48 + 37 met munten van 1 en briefjes van 10. Wissel echt tien munten in.', uit: [
    q => ({ w: 'zap', m: 'schrik', t: 'Er raakte een doos kwijt! Had je ergens <b>10 of meer</b>? Dan wissel je 10 kleintjes voor <b>1 grote</b>. Die schuift naar links en telt daar mee.', vis: avS('8 + 5 = 13 → <b>1</b> doos en 3 losse') }),
    () => ({ w: 'blik', m: 'sip', t: 'Ik vergat het ook. Ik schreef 3 op en gooide de 1 weg. Maar die 1, dat was een hele <b>tien</b>! Dat waren mijn beste blikken.', vis: avBlokVis('te', [1, 3]) }),
    q => ({ w: 'knal', m: 'idee', t: 'Zet het kleine eentje <b>bovenaan</b> in de volgende rij. Meteen! Dan kan je hoofd het niet vergeten.', vis: geC(148, 235, '+') })] },
  'pl-deel': { ouder: 'Telt bij grote getallen een stuk niet mee.', tip: 'Laat eerst schatten: 348 + 275 is ongeveer 300 + 300. Past het antwoord daarbij?', uit: [
    () => ({ w: 'zap', m: 'denk', t: 'Schat eens: is jouw antwoord wel groot genoeg? Tel de honderdtallen, de tientallen <b>én</b> de losse.', vis: '' }),
    () => ({ w: 'knal', m: 'idee', t: 'Zet alles recht onder elkaar. Losse onder losse, tienen onder tienen. Dan zie je meteen wat je nog niet hebt gehad.', vis: geC(326, 141, '+') }),
    () => ({ w: 'mek', m: 'denk', t: 'Ik doe het in hapjes. Eerst de honderden erbij, dan de tientallen, dan de kruimels. Heb jij <b>alle</b> hapjes op?', vis: avSprongVis([326, 426, 466, 467], { gelijk: 1 }) })] },
  'mi-klein': { ouder: 'Trekt per rij het kleine cijfer van het grote af, ook als het grote onderaan staat (503 − 278 = 375).', tip: 'Leg 5 briefjes van 100 neer en vraag er 78 uit te betalen. Dan moet je wel wisselen.', uit: [
    () => ({ w: 'koko', m: 'denk', t: 'Je draaide een stukje om! De bovenste is wat je <b>hebt</b>. De onderste gaat <b>weg</b>. Heb je er 3 en moeten er 8 weg? Dan moet je er eentje van links openbreken.', vis: geC(52, 38, '-') }),
    () => ({ w: 'mek', m: 'oeps', t: 'Ik heb 3 koekjes. Jij wilt er 8. Ik kan toch niet doen alsof jíj er 8 hebt en ik er 3 wil? Haal eerst een <b>nieuw pak</b> van 10.', vis: '<div class="brem klein">🍪🍪🍪</div>' }),
    () => ({ w: 'zap', m: 'idee', t: 'Controleer het met plus: jouw antwoord <b>plus</b> wat eraf ging. Kom je weer uit bij waar je begon?', vis: avS('antwoord + eraf = begin') })] },
  'mi-leen': { ouder: 'Leent bij min een tiental, maar haalt het er niet af.', tip: 'Laat bij het lenen het cijfer echt doorstrepen en het nieuwe cijfer erboven zetten.', uit: [
    () => ({ w: 'koko', m: 'idee', t: 'Je hebt geleend bij de buurman. Goed! Maar dan heeft die er wel <b>één minder</b>. Streep zijn cijfer door.', vis: geC(63, 28, '-') }),
    () => ({ w: 'blik', m: 'denk', t: 'Als ik een pak koek openmaak, heb ik geen dicht pak meer. Logisch toch? Heb jij het pak ook <b>weggestreept</b>?', vis: avBlokVis('te', [5, 13]) }),
    () => ({ w: 'zap', m: 'idee', t: 'Doe het eens andersom: tel <b>door</b> van het kleine naar het grote getal. Dan hoef je nooit te lenen!', vis: avSprongVis([28, 30, 60, 63]) })] },
  'mi-plus': { ouder: 'Telt op terwijl het een min-som is.', tip: 'Vraag altijd eerst: "Wordt het meer of minder?"', uit: [
    () => ({ w: 'koko', m: 'lach', t: 'Ho ho! Er rollen er een heleboel <b>weg</b>. Kan ik er dan méér hebben dan daarvoor? Was het maar waar!', vis: '' }),
    () => ({ w: 'zap', m: 'denk', t: 'Kijk nog eens naar het teken. Een <b>−</b> is een streep door je geld. Een <b>+</b> is erbij.', vis: avS('<b>−</b> = eraf') }),
    () => ({ w: 'mek', m: 'denk', t: 'Ik vraag altijd: word ik voller of leger? Bij min word ik leger. Jammer, maar waar.', vis: '' })] },
  'af-kant': { ouder: 'Rondt de verkeerde kant op af.', tip: 'Vraag: "Welk honderdtal ligt het dichtste bij?" Een getallenlijn helpt.', uit: [
    q => ({ w: 'zap', m: 'denk', t: 'Bijna! Kijk welke van de twee het <b>dichtst bij</b> is. Het getal zit tussen twee ronde getallen in. Bij wie is het kortste stukje lopen?', vis: q.n && q.r ? avLijnVis({ van: Math.floor(q.n / q.r) * q.r, tot: Math.floor(q.n / q.r) * q.r + q.r, delen: 10 / q.r, merk: q.n }) : '' }),
    () => ({ w: 'mek', m: 'idee', t: 'Ik sta tussen twee kraampjes. Welke is dichterbij? Daar ga ik heen! Sta ik <b>precies in het midden</b>? Dan ga ik naar de <b>volgende</b>.', vis: avS('5 of meer → omhoog') }),
    () => ({ w: 'blik', m: 'snap', t: 'Kijk naar het cijfer <b>rechts</b> ernaast. Is dat 0, 1, 2, 3 of 4? Naar beneden. Is dat 5, 6, 7, 8 of 9? Naar boven.', vis: avS('0-4 ⬇ &nbsp; 5-9 ⬆') })] },
  'af-tien': { ouder: 'Rondt af op de verkeerde plek (tientallen in plaats van honderdtallen).', tip: 'Laat eerst de twee ronde getallen noemen waar het tussenin ligt.', uit: [
    q => ({ w: 'knal', m: 'denk', t: `Netjes afgerond, maar op de verkeerde plek. We zoeken een getal dat eindigt op ${q.r === 1000 ? '<b>drie</b> nullen' : q.r === 100 ? '<b>twee</b> nullen' : '<b>één</b> nul'}.`, vis: '' }),
    () => ({ w: 'zap', m: 'idee', t: 'Zeg eerst tussen welke twee ronde getallen het ligt. Bijvoorbeeld: 462 ligt tussen <b>400</b> en <b>500</b>. Pas dan kiezen!', vis: avLijnVis({ van: 400, tot: 500, delen: .1, merk: 462 }) }),
    () => ({ w: 'koko', m: 'lach', t: 'Honderdtallen, dat zijn briefjes van 100. Hoeveel briefjes van 100 zou jij ongeveer neerleggen? Geen kleingeld, hè!', vis: avBlokVis('h', [5], { kaal: 1 }) })] },
  'ko-lang': { ouder: 'Denkt dat een kommagetal met meer cijfers altijd groter is (0,25 groter dan 0,3).', tip: 'Schrijf er een nul achter: 0,3 wordt 0,30. Vergelijk dan 30 cent met 25 cent.', uit: [
    () => ({ w: 'koko', m: 'idee', t: 'Maak er geld van! 0,3 is € 0,<b>30</b>. En 0,25 is € 0,<b>25</b>. Waar koop je het meeste van?', vis: avRij(avKol(avGeldVis([10, 10, 10]), '0,30'), avKol(avGeldVis([10, 10, 5]), '0,25')) }),
    () => ({ w: 'mek', m: 'sip', t: 'Ik trapte er ook in! Ik dacht: 25 is meer dan 3. Maar je kijkt eerst naar het <b>eerste</b> cijfer achter de komma. Dat zijn de grote stukken.', vis: avRij(avKol(avReep(10, 3), '0,3'), avKol(avReep(10, 2.5), '0,25')) }),
    () => ({ w: 'zap', m: 'idee', t: 'Maak ze even lang: plak er een <b>nul</b> achter. Dan kun je gewoon vergelijken. Die nul achteraan verandert niks!', vis: avS('0,3 = 0,3<b>0</b>') })] },
  'ko-tien': { ouder: 'Haalt tienden en honderdsten door elkaar (3,5 en 3,05).', tip: 'Vraag: "Is 3 euro 5 hetzelfde als 3 euro 50?"', uit: [
    () => ({ w: 'koko', m: 'denk', t: 'Pas op met de plek! 0,<b>5</b> zijn 5 dubbeltjes: 50 cent. 0,0<b>5</b> zijn 5 losse centen. Dat scheelt een heel ijsje!', vis: avRij(avKol(avGeldVis([10, 10, 10, 10, 10]), '0,50'), avKol(avGeldVis([5]), '0,05')) }),
    () => ({ w: 'knal', m: 'idee', t: 'Eerste plek achter de komma: <b>tienden</b>. Tweede plek: <b>honderdsten</b>. Tienden zijn de dikke stukken, honderdsten de kruimels.', vis: avS('3,<b>5</b>2 → 5 tienden') }),
    () => ({ w: 'zap', m: 'idee', t: 'Tel eens mee op de lijn: 0,8 … 0,9 … en dan? Geen 0,10, maar <b>1</b>! Want 10 tienden is een hele.', vis: avLijnVis({ van: 0, tot: 1, delen: 10, merk: .9 }) })] },
  'ko-komma': { ouder: 'Vergeet de komma of zet hem op de verkeerde plek.', tip: 'Schat eerst zonder komma: "Kost een appel 60 cent of 60 euro?"', uit: [
    () => ({ w: 'koko', m: 'schrik', t: 'Oeps, de komma is weggehopt! Nu is het <b>veel te veel</b> of veel te weinig. Kijk nog eens: hoeveel hele euro\'s zijn het?', vis: avS('€ 3<b>,</b>60') }),
    () => ({ w: 'zap', m: 'idee', t: 'Schat eerst. Is het ongeveer 3, of ongeveer 30? Dan weet je waar de komma moet zitten.', vis: '' }),
    () => ({ w: 'knal', m: 'idee', t: 'Zet de komma\'s <b>recht onder elkaar</b>. Hele onder hele, tienden onder tienden. Dan kan hij niet ontsnappen.', vis: avS('2,5<br>1,3') })] },
  'wi-euro': { ouder: 'Geeft een euro te veel wisselgeld (10 − 3,60 = 7,40).', tip: 'Speel winkeltje en tel hardop door: van 3,60 naar 4 euro, en van 4 naar 10.', uit: [
    q => ({ w: 'knip', m: 'oeps', t: 'Daar gaat mijn winst! Je geeft precies <b>één euro te veel</b> terug. Tel eens door: eerst naar de volgende hele euro. Dan verder.', vis: avSprongVis([360, 400, 1000], { f: c => geK(c) }) }),
    () => ({ w: 'koko', m: 'idee', t: 'Met de centen maak je de euro vol. Die euro is dan <b>op</b>! Van 3,60 kom je op 4. Van 4 naar 10 is nog maar 6.', vis: avS('3,60 → 4 → 10') }),
    () => ({ w: 'zap', m: 'idee', t: 'Controle! Tel de prijs en jouw wisselgeld bij elkaar. Kom je <b>precies</b> uit op wat er betaald is? Of net een euro erboven?', vis: avS('prijs + terug = betaald') })] }
});

/* =====================================================================
   GROTE GETALLEN 1. De getallenflat: plaatswaarde
   ===================================================================== */
const geNul = n => { const s = String(n).replace(/0/g, ''); return s ? +s : null; };
const GEH1 = {
  id: 'gr1', titel: 'De getallenflat', ico: '🏢', kan: 'Grote getallen lezen en schrijven, tot 100.000.', decor: 'nacht', prijs: 'flat', prijsnaam: 'De getallenflat',
  async verhaal(a) {
    a.figuren(['knal', 'trots'], ['blik', 'blij']);
    await a.zeg('knal', 'trots', 'Welkom in de <b>getallenflat</b>! Elk cijfer heeft zijn eigen kamer. Hoe verder naar links, hoe rijker de bewoner.', { toon: geP(4052) });
    await a.zeg('blik', 'zeker', 'Dat is mijn getal! Ik heb <b>4.052</b> medailles. Vierduizend tweeënvijftig. Van karton. Zelf geknipt.');
    await a.zeg('gum', 'gek', 'Wat doet die <b>nul</b> daar? Nul is niks! Niks kan weg! Gum, gum, gum!', { geluid: 'donder', schud: 1 });
    await a.zeg('blik', 'schrik', 'Hé! Alles schuift op! Nu heb ik nog maar… <b>452</b> medailles?!', { toon: geP(452, 3) });
    await a.zeg('knal', 'boos', 'Zie je wel! Nul dóét niks. Maar nul houdt wel de <b>kamer bezet</b>. Zonder nul stort de hele flat in!');
    await a.zeg('gum', 'lach', 'Mwah-ha-ha! Van niks kan ik zo véél stuk maken! Wat een prachtige dag.');
  },
  async ontdek(a) {
    await a.doe('blokken', { p: 'dhte', begin: [0, 0, 0, 0], wie: 'knal', vraag: 'Bouw het getal <b>2.314</b>. Hoeveel duizendtallen, honderdtallen, tientallen en eenheden?', goed: u => u.n === 2314 ? true : ['knal', 'denk', `Nu staat er ${fmtBig(u.n)}. Lees 2.314 van links naar rechts: 2 duizendtallen, 3 honderdtallen…`] });
    await a.zeg('knal', 'feral', 'KNAL! Dezelfde cijfers, maar ieder is iets anders <b>waard</b>. De 3 is hier 300!', { toon: avRij(avBlokN(2314)) });
    await a.doe('blokken', { p: 'dhte', begin: [4, 4, 5, 2], wie: 'blik', m: 'sip', vraag: 'Nu mijn medailles! Maak er weer <b>4.052</b> van. Welke kamer moet leeg?', goed: u => u.n === 4052 ? true : ['blik', 'denk', `Dit is ${fmtBig(u.n)}. Vierduizend… en dan? Ik hoor nergens "honderd"!`] });
    await a.kies('blik', 'wow', 'De honderden-kamer is leeg! Wat schrijf ik daar dan op?', [['Een nul. Die houdt de plek vrij.', true, ['blik', 'hart', 'Lieve nul. Ik zal nooit meer zeggen dat jij niks bent.']], ['Niks, gewoon overslaan.', false, ['knal', 'schrik', 'Dan schuift alles op en heb je er weer 452!']]]);
  },
  async kijk(a) {
    await a.zeg('knal', 'blij', 'Nu een grote. <b>Zesendertigduizend vijfhonderdvier</b>. Niet schrikken. Knip het bij <b>duizend</b>.', { toon: avS('zesendertig<b>duizend</b> ✂️ vijfhonderdvier') });
    await a.zeg('knal', 'denk', 'Voor "duizend" hoor ik zesendertig. Dus <b>36</b>. Dan een punt.', { toon: avS('36.'), geluid: 'plop' });
    await a.zeg('knal', 'denk', 'Na de punt horen altijd <b>drie</b> cijfers. Vijfhonderd… vier. Geen tientallen, dus daar komt een nul: <b>504</b>.', { toon: avS('36.504'), geluid: 'plop' });
    await a.kies('sok', 'zeker', 'Dus negenduizend zeven schrijf je als 9.7!', [['Na de punt komen drie cijfers: 9.007.', true, ['sok', 'wow', 'Twee nullen als kussentjes! Dan ligt die 7 lekker zacht.']], ['Ja, knap.', false, ['knal', 'denk', 'Negen komma zeven… dat is nog geen tien! Na de punt horen altijd drie kamers.']]]);
  },
  async samen(a) {
    await a.vraag(avNN('Kijk naar 3.528. Hoeveel is elk cijfer waard?', [['de 3:', 3000], ['de 5:', 500], ['de 2:', 20]], { w: 'knal', n: 3528, vis: geP(3528), mis: () => 'ge-plaats', waarom: '3.528 = 3000 + 500 + 20 + 8.' }));
    await a.vraag(avN('Schrijf in cijfers: <b>vijfduizend zestig</b>.', 5060, { w: 'knal', n: 5060, l: 6, mis: avM(5060, [[560, 'ge-nul'], [506, 'ge-nul'], [5600, 'ge-nul'], [5006, 'ge-nul'], [500060, 'ge-nul']], 'ge-nul'), waarom: 'Geen honderdtallen en geen losse: 5.060.' }));
    await a.vraag(avK('Welk getal is <b>achtenveertigduizend driehonderdtwaalf</b>?', 48312, [[84312, 'ge-omdraai'], [4812, 'ge-nul'], [48000312, 'ge-nul']], { w: 'slijm', n: 48312, waarom: 'Achtenveertig duizend, punt, 312.' }));
    a.figuren(['blik', 'trots'], ['gum', 'boos']);
    await a.zeg('blik', 'trots', '4.052 medailles! Allemaal terug! En kijk, ik heb er één voor <b>Nul</b> gemaakt.', { toon: '<span class="brem groot">🏅</span>', geluid: 'feest', fx: 'vonk', fxn: 40 });
    await a.zeg('gum', 'sip', 'Verslagen… door <b>niks</b>. Mijn moeder mag dit nooit weten.');
  },
  gen(niv) {
    const nm = ['eenheden', 'tientallen', 'honderdtallen', 'duizendtallen', 'tienduizendtallen'];
    if (niv <= 1) { const n = rnd(1001, 9999), i = rnd(0, 3), s = [...String(n)].reverse(), d = +s[i]; if (!d || String(n).split(s[i]).length > 2) return GEH1.gen(niv); return avK(`Hoeveel is de <b>${d}</b> waard in ${fmtBig(n)}?`, d * 10 ** i, [[d * 10 ** ((i + 1) % 4), 'ge-plaats'], [d * 10 ** ((i + 2) % 4), 'ge-plaats'], [d * 10 ** ((i + 3) % 4), 'ge-plaats']], { n, w: 'knal', som: `${d}*Math.pow(10,${i})`, waarom: `De ${d} staat bij de ${nm[i]}.`, stappen: [[`Zet het getal in de kamers.`, geP(n)], [`De ${d} woont bij de <b>${nm[i]}</b>. Dus ${d * 10 ** i === d ? `gewoon ${d}` : fmtBig(d * 10 ** i)}.`]] }); }
    if (niv === 2) { const d = rnd(2, 9), g = kies([[0, rnd(1, 9), rnd(1, 9)], [rnd(1, 9), 0, rnd(1, 9)], [rnd(1, 9), rnd(1, 9), 0], [0, 0, rnd(1, 9)], [0, rnd(1, 9), 0]]), n = d * 1000 + g[0] * 100 + g[1] * 10 + g[2]; const om = d * 1000 + g[0] * 100 + g[2] * 10 + g[1]; return avN(`Schrijf in cijfers: <b>${nlWords(n)}</b>.`, n, { n, w: 'slijm', l: 6, som: `${d}*1000+${g[0]}*100+${g[1]}*10+${g[2]}`, mis: avM(n, [[om, 'ge-omdraai'], [geNul(n), 'ge-nul']], 'ge-nul'), waarom: `Lege kamers krijgen een nul: ${fmtBig(n)}.`, stappen: [[`Voor "duizend" hoor je <b>${nlWords(d)}</b>. Dus ${d} en dan drie cijfers.`, avS(`${d} . _ _ _`)], [`${g[0] ? `${g[0]} honderdtallen` : 'Geen honderdtallen: 0'}, ${g[1] ? `${g[1]} tientallen` : 'geen tientallen: 0'}, ${g[2] ? `${g[2]} losse` : 'geen losse: 0'}.`, geP(n)], [`Dus <b>${fmtBig(n)}</b>.`]] }); }
    if (niv === 3) { const n = rnd(11, 98) * 1000 + kies([rnd(1, 9), rnd(10, 99), rnd(100, 999)]); if (Math.random() < .5) { const s = String(n), om = +(s[1] + s[0] + s.slice(2)); return avK(`Welk getal is <b>${nlWords(n)}</b>?`, n, [[om, 'ge-omdraai'], [geNul(n), 'ge-nul'], [Math.floor(n / 1000) * 100 + n % 1000, 'ge-nul']], { n, w: 'slijm', som: `${Math.floor(n / 1000)}*1000+${n % 1000}`, waarom: `${nlWords(Math.floor(n / 1000))} duizend, punt, en dan drie cijfers.`, stappen: [[`Knip bij duizend. Ervoor: <b>${Math.floor(n / 1000)}</b>.`], [`Erachter, met drie cijfers: <b>${String(n % 1000).padStart(3, '0')}</b>. Dus ${fmtBig(n)}.`]] }); } const st = kies([10, 100, 1000]), op = Math.random() < .6; const m = op ? n + st : n - st; return avN(`Welk getal is <b>${fmtBig(st)}</b> ${op ? 'meer' : 'minder'} dan ${fmtBig(n)}?`, m, { n, w: 'knal', l: 6, som: `${n}${op ? '+' : '-'}${st}`, mis: avM(m, [[n + (op ? 1 : -1) * st * 10, 'ge-plaats'], [n + (op ? 1 : -1) * st / 10, 'ge-plaats'], [op ? n - st : n + st, 'mi-plus']], 'ge-plaats'), waarom: `Alleen bij de ${nm[Math.log10(st)]} verandert er iets.`, stappen: [[`${fmtBig(st)} zit bij de <b>${nm[Math.round(Math.log10(st))]}</b>.`, geP(n, 5)], [`Daar ${op ? 'komt er één bij' : 'gaat er één af'}: <b>${fmtBig(m)}</b>.`, geP(m, 5)]] }); }
    if (Math.random() < .5) { const b = rnd(11, 89) * 1000, set = new Set(); while (set.size < 3) set.add(b + kies([rnd(1, 9) * 10, rnd(1, 9) * 100, rnd(1, 9), rnd(1, 9) * 1000])); const l = [...set], m = Math.max(...l); return { t: 'Welk getal is het <b>grootst</b>?', w: 'blik', n: m, k: 'kies', op: l.map(x => ({ h: fmtBig(x), v: x, mis: 'ge-plaats' })), a: m, som: `Math.max(${l.join(',')})`, waarom: 'Vergelijk van links naar rechts.', stappen: [['Kijk eerst helemaal links: de tienduizendtallen en duizendtallen.', geP(m, 5)], [`Zijn die gelijk? Dan de volgende kamer. De grootste is <b>${fmtBig(m)}</b>.`]] }; }
    const h = rnd(11, 39), n = h * 100, z = rnd(1, 9); return avN(`Hoeveel is <b>${h} honderdtallen</b> en ${z} losse?`, n + z, { n: n + z, w: 'knal', l: 6, som: `${h}*100+${z}`, mis: avM(n + z, [[h * 10 + z, 'ge-nul'], [h * 1000 + z, 'ge-nul']], 'ge-plaats'), waarom: `10 honderdtallen is al duizend. Dus ${fmtBig(n)} en ${z}.`, stappen: [[`${h} honderdtallen: zet twee nullen achter ${h}. Dat is ${fmtBig(n)}.`], [`Plus ${z}: <b>${fmtBig(n + z)}</b>.`, geP(n + z)]] });
  },
  leguit: () => [
    { f: 'Zevenduizend acht. Dat schrijf ik als 78. Lekker kort!', vis: avS('zevenduizend acht'), kies: [['Er moeten nullen in de lege kamers: 7.008.', true, 'Twee nullen ertussen! Net twee knoopjes in een boord.'], ['Prima, 78.', false, 'Mooi, dan betaal ik 78 euro voor die auto van 7.008. Waarom rent de verkoper achter me aan?'], ['Het is 7.800.', false, 'Dat hoor ik toch: zevenduizend áchthonderd. Er was maar één acht. Een kleintje.']] },
    { f: 'In 2.946 is de 9 gewoon 9. Een negen is een negen. Punt.', vis: geP(2946), kies: [['Hij staat bij de honderdtallen. Hij is 900 waard.', true, 'Dus een cijfer wordt rijk door te verhuizen? Ik ga vanavond nog naar links!'], ['Klopt, 9 is 9.', false, 'Dan is die 2 vooraan ook maar 2? Arme 2. Hij had zo\'n mooie kamer.'], ['Hij is 9.000 waard.', false, 'Zo rijk? Nee, daar woont de 2 al. Die deed net open in zijn badjas.']] },
    { f: 'Voor op mijn deur:', zin: 'In een lege kamer schrijf je een []. Na de punt komen altijd [] cijfers.', stukjes: ['nul', 'drie'], extra: ['briefje', 'natte'], ja: 'Nul en drie. En geen natte cijfers. Die lopen uit.' }
  ],
  async slot(a) { a.figuren(['blik', 'trots'], ['knal', 'lach']); await a.zeg('blik', 'trots', 'Ik zet voortaan overal nullen achter! Ik ben 9 jaar? Nee, <b>900</b> jaar!'); await a.zeg('knal', 'lach', 'Dan ben je de oudste ridder ter wereld.'); await a.zeg('blik', 'oeps', '…Au. Mijn rug. Haal ze er maar weer af.', { geluid: 'boing' }); }
};

/* =====================================================================
   GROTE GETALLEN 2. Het blikkenpakhuis: plus met inwisselen
   ===================================================================== */
const plM = (a, b) => { const s = a + b, zonder = +String([...String(a).padStart(5, '0')].map((x, i) => (+x + +String(b).padStart(5, '0')[i]) % 10).join('')); return avM(s, [[zonder, 'pl-wissel'], [s - 10, 'pl-wissel'], [s - 100, 'pl-wissel'], [s - 110, 'pl-wissel'], [s - 1000, 'pl-wissel'], [Math.abs(a - b), 'mi-plus']], 'pl-deel'); };
const GEH2 = {
  id: 'gr2', titel: 'Het blikkenpakhuis', ico: '🥫', kan: 'Grote getallen optellen, ook als je moet inwisselen.', decor: 'markt', prijs: 'toren', prijsnaam: 'De blikkentoren',
  async verhaal(a) {
    a.figuren(['blik', 'hart'], ['zap', 'blij']);
    await a.zeg('blik', 'hart', 'Vandaag is het <b>familiefeest</b>! Mijn hele familie komt. Alle soepblikken van de wereld!');
    await a.zeg('zap', 'wow', 'Hoeveel komen er dan?');
    await a.zeg('blik', 'trots', 'Van moeders kant <b>348</b>. Van vaders kant <b>275</b>. En oom Kapucijner, maar die komt altijd te laat.', { toon: avRij(avKol(avBlokN(348, { kaal: 1 }), '348'), avKol(avBlokN(275, { kaal: 1 }), '275')) });
    await a.zeg('zap', 'denk', 'We moeten ze kunnen opbergen. 10 blikken in een <b>doos</b>. 10 dozen in een <b>kist</b>. Hoeveel zijn het er samen?');
    await a.zeg('blik', 'zeker', 'Dat tel ik zó. Dag tante Tomaat! Dag tante Kip! Dag tante… hé, waar was ik?', { geluid: 'boing' });
    await a.zeg('blik', 'schrik', 'Er valt er een om! En nog een! <b>TANTE GROENTE, PAS OP!</b>', { geluid: 'donder', schud: 1, toon: '<span class="brem groot">🥫🥫🥫</span>' });
  },
  async ontdek(a) {
    await a.doe('blokken', { p: 'hte', begin: [5, 11, 13], soort: 'plus', wie: 'zap', vraag: 'Ik heb alles op één hoop gelegd: <b>348 en 275</b>. Maar er mogen er nooit meer dan 9 in een vak! Tik op <b>10 voor 1</b> om in te wisselen.', goed: u => u.n === 623 });
    await a.zeg('zap', 'feral', '623! 10 losse blikken werden 1 doos. En 10 dozen werden 1 kist. Er is geen blik <b>bij of af</b> gegaan!', { toon: avBlokN(623) });
    await a.kies('blik', 'denk', 'Waarom wissel je eigenlijk in?', [['Omdat er in één vakje maar één cijfer past.', true, ['blik', 'snap', 'Dus 13 past niet in één vakje. De 3 blijft, en de 10 gaat als één doos naar links!']], ['Omdat dozen mooier zijn.', false, ['zap', 'lach', 'Dat ook. Maar probeer eens 13 op te schrijven in één vakje. Lukt niet!']]]);
    await a.doe('blokken', { p: 'dhte', begin: [1, 12, 10, 6], soort: 'plus', wie: 'zap', m: 'cool', vraag: 'Nog een berg. Nu ook met <b>duizend</b>. Wissel tot alles past!', goed: u => u.n === 2306 });
    await a.zeg('zap', 'blij', 'Er staan 0 dozen, dus daar komt een nul: 2.306. Dag nul, we kennen elkaar nog!', { toon: avBlokN(2306) });
  },
  async kijk(a) {
    const c = columnCalc(467, 385, '+', {});
    await a.zeg('zap', 'blij', 'Zonder blokken kan het ook. 467 + 385. Ik zet ze recht onder elkaar en begin <b>rechts</b>.', { toon: `<div class="av-som">${columnCalc(467, 385, '+', { reveal: 0 }).html}</div>` });
    await a.zeg('zap', 'denk', '7 + 5 = 12. Ik schrijf de <b>2</b> op. De 10 gaat als <b>1</b> naar de tientallen.', { toon: `<div class="av-som">${columnCalc(467, 385, '+', { reveal: 1 }).html}</div>`, geluid: 'plop' });
    await a.zeg('zap', 'denk', '6 + 8 = 14, en die ene van net erbij is <b>15</b>. Ik schrijf de 5 op. En weer 1 naar links.', { toon: `<div class="av-som">${columnCalc(467, 385, '+', { reveal: 2 }).html}</div>`, geluid: 'plop' });
    await a.zeg('zap', 'trots', '4 + 3 = 7, en eentje erbij is <b>8</b>. Dus 852!', { toon: geC(467, 385, '+'), geluid: 'tover' });
    await a.kies('blik', 'denk', 'Waarom begin je rechts en niet links?', [['Omdat er van rechts een 1 kan bijkomen.', true, ['zap', 'trots', 'Ja! Als je links begint, moet je later weer gaan gummen. En gummen, dat laten we aan de Baron over.']], ['Omdat rechts mooier is.', false, ['blik', 'lach', 'Mijn rechterkant is ook mijn mooiste kant! Maar denk eens aan die 1 die naar links schuift.']]]);
  },
  async samen(a) {
    await a.vraag(avNN('We doen het samen. 256 + 178.', [['6 + 8 =', 14], ['50 + 70 + 10 =', 130], ['256 + 178 =', 434]], { w: 'zap', mis: g => g[2] === 324 || g[2] === 424 || g[2] === 334 ? 'pl-wissel' : 'pl-deel', waarom: '14, dan 130, dan 300. Samen… 4 + 30 + 400 = 434.' }));
    await a.vraag(avN('Let op: moet je inwisselen?', 582, { w: 'zap', v: '345 + 237 =', mis: plM(345, 237), stappen: gePm(345, 237, '+'), waarom: '5 + 7 = 12. Daar komt een doos bij.' }));
    await a.vraag(avN('Helemaal zelf!', 1325, { w: 'blik', v: '768 + 557 =', mis: plM(768, 557), stappen: gePm(768, 557, '+'), waarom: 'Drie keer inwisselen!' }));
    a.figuren(['blik', 'hart'], ['zap', 'lach']);
    await a.zeg('blik', 'hart', '348 en 275 is <b>623</b> familieleden! Allemaal netjes in kisten. Groepsfoto! Iedereen: SOEEEEP!', { geluid: 'feest', fx: 'vonk', fxn: 50, toon: '<span class="brem groot">🥫📸🥫</span>' });
    await a.zeg('zap', 'lach', 'Er klopt iemand op de deur.');
    await a.zeg('blik', 'schrik', '…<b>OOM KAPUCIJNER!</b> 624! We zijn met 624!');
  },
  gen(niv) {
    if (niv <= 1) { const a = rnd(12, 89) * 10 + rnd(1, 9), e = rnd(1, 9), b = kies([e, rnd(1, 9) * 10, rnd(1, 4) * 100]); if (a + b > 999) return GEH2.gen(niv); return avN('Wat komt erbij: losse, tientallen of honderdtallen?', a + b, { w: 'zap', v: `${a} + ${b} =`, som: `${a}+${b}`, mis: avM(a + b, [[a + b * 10, 'ge-plaats'], [a + b / 10, 'ge-plaats'], [a - b, 'mi-plus'], [a + b - 10, 'pl-wissel'], [a + b - 100, 'pl-wissel']], 'pl-deel'), waarom: `${a} + ${b} = ${a + b}.`, stappen: [[`Kijk op welke plek de ${b} erbij komt.`, geP(a, 3)], [`${a} + ${b} = <b>${a + b}</b>.`, geP(a + b, 3)]] }); }
    if (niv === 2) { const a = rnd(120, 580), b = rnd(110, 390); return avN('Tel op. Begin rechts!', a + b, { w: 'zap', v: `${a} + ${b} =`, som: `${a}+${b}`, mis: plM(a, b), stappen: gePm(a, b, '+'), waarom: `${a} + ${b} = ${a + b}.` }); }
    if (niv === 3) { const a = rnd(245, 899), b = rnd(178, 899); if (Math.random() < .45) { const [t, w] = kies([[`Op zaterdag kwamen er ${a} mensen naar de kermis. Op zondag kwamen er ${b}. Hoeveel mensen waren dat samen?`, 'koko'], [`Zap reed vorige week ${a} meter en vandaag ${b} meter. Hoeveel meter is dat samen?`, 'zap'], [`Juf Slijm heeft ${a} boeken in de kast en ${b} boeken op zolder. Hoeveel boeken heeft ze?`, 'slijm']]); return avN(t, a + b, { w, l: 5, som: `${a}+${b}`, mis: plM(a, b), stappen: gePm(a, b, '+'), waarom: `${a} + ${b} = ${fmtBig(a + b)}.` }); } return avN('Kijk goed waar je moet inwisselen.', a + b, { w: 'zap', l: 5, v: `${a} + ${b} =`, som: `${a}+${b}`, mis: plM(a, b), stappen: gePm(a, b, '+'), waarom: `${a} + ${b} = ${fmtBig(a + b)}.` }); }
    if (Math.random() < .4) { const a = rnd(12, 69) * 10 + 9 - rnd(0, 1), k = kies([1, 2, 3]) * 100, d = kies([1, 2]), b = k - d; return avN(`Slim rekenen! ${b} is bijna ${k}.`, a + b, { w: 'mek', m: 'idee', v: `${a} + ${b} =`, som: `${a}+${b}`, mis: avM(a + b, [[a + k + d, 'pl-deel'], [a + k, 'pl-deel']], 'pl-deel'), waarom: `${a} + ${k} = ${a + k}, en dan ${d} eraf.`, stappen: [[`Doe er eerst <b>${k}</b> bij: ${a + k}.`], [`Dat is ${d} te veel. Haal die eraf: <b>${a + b}</b>.`]] }); }
    const a = rnd(1245, 5899), b = rnd(1178, 3899); return avN('Duizendtallen! Zelfde truc.', a + b, { w: 'zap', l: 6, v: `${fmtBig(a)} + ${fmtBig(b)} =`, som: `${a}+${b}`, mis: plM(a, b), stappen: gePm(a, b, '+'), waarom: `${fmtBig(a)} + ${fmtBig(b)} = ${fmtBig(a + b)}.` });
  },
  leguit: () => [
    { f: '58 + 27. 8 en 7 is 15. 5 en 2 is 7. Dus het is 715! Wat een groot getal!', vis: avS('58 + 27'), kies: [['Van de 15 gaat er een tien naar links. Dan is het 85.', true, 'Die 1 moest verhuizen! Hij zat te krap in de losse-kamer.'], ['Wow, 715!', false, '58 is ongeveer 60. 27 is ongeveer 30. En samen 715? Mijn boord begint te kriebelen.'], ['Het is 75.', false, 'Dan is er een hele doos van 10 kwijt. Zit hij onder jouw bed?']] },
    { f: 'Bij grote getallen begin ik altijd links. Want links is waar ik begin met lezen.', vis: geC(48, 36, '+'), kies: [['Begin rechts. Dan kun je de 1 doorschuiven.', true, 'Rechts! Dan komt die 1 gezellig mee naar de buren.'], ['Ja, links is goed.', false, 'Ik schrijf 7… oh wacht, er komt nog eentje bij… kras kras… nu is mijn blaadje zwart.'], ['Begin in het midden.', false, 'Bij een sok is het midden de hiel. Die ruikt.']] },
    { f: 'Ik verf het op mijn doos:', zin: '10 losse wissel je in voor 1 []. En je begint altijd [].', stukjes: ['tiental', 'rechts'], extra: ['worst', 'morgen'], ja: 'Tiental, rechts. Niet: worst, morgen. Al klinkt dat ook goed.' }
  ],
  async slot(a) { a.figuren(['blik', 'blij'], ['mek', 'oeps']); await a.zeg('mek', 'oeps', 'Blik? Ik had een beetje trek. En er lag daar een blik kapucijners…'); await a.zeg('blik', 'schrik', 'MEK. NEE.', { geluid: 'trom' }); await a.zeg('mek', 'lach', 'Grapje! Hij zit naast me. We delen een appel. Aardige kerel, jouw oom.'); }
};

/* =====================================================================
   GROTE GETALLEN 3. De rollende kokosnoten: min met lenen en aanvullen
   ===================================================================== */
const miM = (a, b) => { const A = String(a).padStart(5, '0'), B = String(b).padStart(5, '0'), om = +[...A].map((x, i) => Math.abs(+x - +B[i])).join(''); return avM(a - b, [[om, 'mi-klein'], [a - b + 10, 'mi-leen'], [a - b + 100, 'mi-leen'], [a - b + 110, 'mi-leen'], [a - b + 1000, 'mi-leen'], [a + b, 'mi-plus']], 'mi-leen'); };
const miA = (a, b) => { const st = [b], t = Math.ceil(b / 10) * 10, h = Math.ceil(b / 100) * 100, g = Math.floor(a / 100) * 100; if (t !== b && t <= a) st.push(t); if (h !== t && h <= a) st.push(h); if (g > h) st.push(g); if (st[st.length - 1] !== a) st.push(a); return st; };
const miS = (a, b) => { const s = miA(a, b), d = s.slice(1).map((x, i) => x - s[i]); return [[`Ik tel <b>door</b> van ${fmtBig(b)} naar ${fmtBig(a)}. Dan hoef ik niet te lenen!`, avSprongVis(s, { gelijk: 1, lab: d.map(() => '?') })], [`De sprongen zijn ${d.map(x => `<b>${fmtBig(x)}</b>`).join(' en ')}.`, avSprongVis(s, { gelijk: 1 })], [`Samen is dat <b>${fmtBig(a - b)}</b>.`]]; };
const GEH3 = {
  id: 'gr3', titel: 'De rollende kokosnoten', ico: '🥥', kan: 'Aftrekken met grote getallen: openbreken of doortellen.', decor: 'strand', prijs: 'berg', prijsnaam: 'De kokosnotenberg',
  async verhaal(a) {
    a.figuren(['koko', 'trots'], ['mek', 'blij']);
    await a.zeg('koko', 'trots', 'Kijk eens, mijn kokosnotenberg! <b>503</b> stuks. Precies geteld. Allemaal opgestapeld tot één mooie berg.', { toon: '<span class="brem groot">🥥</span>' });
    await a.zeg('mek', 'denk', 'Mag ik er eentje?');
    await a.zeg('koko', 'lach', 'Tuurlijk, geitje! Pak er maar één. Maar <b>niet</b> van onderen, hoor.');
    await a.zeg('mek', 'oeps', '…Van onderen?', { geluid: 'boing' });
    await a.zeg('koko', 'schrik', '<b>NEEEE!</b>', { geluid: 'donder', schud: 1, fx: 'kruim', fxn: 80, toon: '<span class="brem groot">🥥🥥🥥🥥</span>' });
    await a.zeg('koko', 'zweet', 'Er rolden er <b>278</b> de zee in. Eén heeft er al een hoedje op. Hoeveel heb ik er nog? Ik moet het weten voor de markt!', { toon: '' });
  },
  async ontdek(a) {
    await a.doe('blokken', { p: 'te', begin: [5, 2], soort: 'min', af: [2, 7], wie: 'koko', vraag: 'We oefenen klein. Ik heb er <b>52</b>, en er moeten er <b>27</b> weg. Tik op een vak om iets weg te halen. Te weinig losse? <b>Breek</b> dan een tiental open!', goed: u => u.n === 25 });
    await a.zeg('koko', 'wow', '25! Eén tiental werd 10 losse. Ik heb er niks bij gekregen. Ze zitten alleen <b>los</b>.', { toon: avS('52 − 27 = 25') });
    await a.kies('mek', 'denk', 'Er lagen maar 2 losse. En er moesten er 7 weg. Kan ik niet gewoon 7 min 2 doen?', [['Nee, je hebt er 2 en er moeten er 7 weg. Je moet openbreken.', true, ['mek', 'snap', 'Je mag de som niet omdraaien. Snap ik. Ik kan ook geen 7 koekjes eten als er 2 liggen. Helaas.']], ['Ja, dat is handiger.', false, ['koko', 'lach', 'Dan draai je de hele boel om! Wat je hébt staat boven. Wat wéggaat staat onder.']]]);
    await a.doe('sprong', { van: 278, naar: 503, spr: [2, 20, 200, 3], wie: 'zap', m: 'idee', vraag: 'Er is nog een manier. Spring van <b>278</b> naar <b>503</b>. Alles wat je springt, is het verschil!', goed: u => u.som === 225 });
    await a.zeg('zap', 'feral', '225! Zonder één keer te lenen. Doortellen is <b>magisch</b> als er nullen in het getal zitten.', { toon: avS('503 − 278 = 225') });
  },
  async kijk(a) {
    const r = n => `<div class="av-som">${columnCalc(634, 258, '-', { reveal: n }).html}</div>`;
    await a.zeg('koko', 'blij', 'Kijk, zo doe ik het op papier. 634 − 258. Ik begin rechts.', { toon: r(0) });
    await a.zeg('koko', 'denk', '4 − 8? Dat gaat niet. Ik breek een tiental open. Nu heb ik <b>14</b> losse. 14 − 8 = <b>6</b>. En de buurman heeft er één <b>minder</b>!', { toon: r(1), geluid: 'plop' });
    await a.zeg('koko', 'denk', 'Bij de tientallen staat nu geen 3 meer, maar <b>2</b>. 2 − 5 kan niet. Weer breken! 12 − 5 = <b>7</b>.', { toon: r(2), geluid: 'plop' });
    await a.zeg('koko', 'trots', 'Van de 6 honderdtallen zijn er nog 5 over. 5 − 2 = <b>3</b>. Dus 376!', { toon: geC(634, 258, '-'), geluid: 'tover' });
    await a.kies('blik', 'denk', 'Welke som doe je lekker met <b>doortellen</b>?', [['1.000 − 996', true, ['zap', 'trots', 'Ja! Van 996 naar 1.000 is 4 stapjes. Klaar in één seconde. Openbreken duurt daar een eeuw.']], ['875 − 342', false, ['koko', 'denk', 'Kan! Maar daar hoef je niks open te breken: 8−3, 7−4, 5−2. Welke liggen er héél dicht bij elkaar?']]]);
  },
  async samen(a) {
    await a.vraag(avNN('Tel door van 385 naar 500.', [['385 → 390:', 5], ['390 → 400:', 10], ['400 → 500:', 100], ['500 − 385 =', 115]], { w: 'zap', vis: avSprongVis([385, 390, 400, 500], { gelijk: 1, lab: ['?', '?', '?'] }), mis: g => g[3] === 225 ? 'mi-klein' : 'mi-leen', waarom: '5 + 10 + 100 = 115.' }));
    await a.vraag(avN('Nu op papier. Let op: openbreken!', 128, { w: 'koko', v: '352 − 224 =', mis: miM(352, 224), stappen: gePm(352, 224, '-'), waarom: '12 − 4 = 8. En dan is er één tiental minder.' }));
    await a.vraag(avN('Kies zelf je manier.', 247, { w: 'koko', v: '605 − 358 =', mis: miM(605, 358), stappen: miS(605, 358), waarom: 'Van 358 naar 400 is 42. Van 400 naar 605 is 205.' }));
    a.figuren(['koko', 'blij'], ['mek', 'zweet']);
    await a.zeg('koko', 'blij', 'Dus ik heb er nog <b>225</b>! Genoeg voor de markt. En Mek? Die gaat die andere 278 uit het water vissen.', { geluid: 'feest' });
    await a.zeg('mek', 'zweet', 'Eén… *plons* …twee… *plons* …Er zit een krab op deze. Hij wil hem niet teruggeven.', { fx: 'water', fxn: 50, geluid: 'plop' });
  },
  gen(niv) {
    if (niv <= 1) { const a = rnd(24, 89) * 10 + rnd(1, 9), b = kies([rnd(1, 9), rnd(1, 9) * 10, rnd(1, 2) * 100]); return avN('Wat gaat eraf: losse, tientallen of honderdtallen?', a - b, { w: 'koko', v: `${a} − ${b} =`, som: `${a}-${b}`, mis: avM(a - b, [[a + b, 'mi-plus'], [a - b * 10, 'ge-plaats'], [a - b / 10, 'ge-plaats'], [a - b + 10, 'mi-leen'], [a - b + 100, 'mi-leen']], 'mi-klein'), waarom: `${a} − ${b} = ${a - b}.`, stappen: [[`Kijk op welke plek de ${b} eraf gaat.`, geP(a, 3)], [`${a} − ${b} = <b>${a - b}</b>.`, geP(a - b, 3)]] }); }
    if (niv === 2) { const b = rnd(112, 480), a = b + rnd(65, 390); return avN('Moet je openbreken?', a - b, { w: 'koko', v: `${a} − ${b} =`, som: `${a}-${b}`, mis: miM(a, b), stappen: gePm(a, b, '-'), waarom: `${a} − ${b} = ${a - b}.` }); }
    if (niv === 3) { const a = kies([300, 400, 500, 600, 700, 800, 900, 1000]) + kies([0, 0, rnd(1, 9)]), b = rnd(118, Math.min(a - 60, 690)); if (Math.random() < .5) { const [t, w] = kies([[`Er stonden ${fmtBig(a)} stoelen. Er zijn er ${b} bezet. Hoeveel stoelen zijn er nog vrij?`, 'slijm'], [`Een boek heeft ${fmtBig(a)} bladzijden. Je bent op bladzijde ${b}. Hoeveel bladzijden moet je nog?`, 'slijm'], [`Blik wil ${fmtBig(a)} medailles. Hij heeft er al ${b}. Hoeveel moet hij er nog knippen?`, 'blik']]); return avN(t, a - b, { w, som: `${a}-${b}`, mis: miM(a, b), stappen: miS(a, b), waarom: `${fmtBig(a)} − ${b} = ${a - b}.` }); } return avN('Nullen! Misschien wil je doortellen?', a - b, { w: 'zap', v: `${fmtBig(a)} − ${b} =`, som: `${a}-${b}`, mis: miM(a, b), stappen: miS(a, b), waarom: `${fmtBig(a)} − ${b} = ${a - b}.` }); }
    if (Math.random() < .4) { const a = kies([1000, 2000, 3000, 5000, 1003, 4002]), d = rnd(3, 28), b = a - d; return avN('Kijk goed! Dit kan supersnel.', d, { w: 'mek', m: 'idee', v: `${fmtBig(a)} − ${fmtBig(b)} =`, som: `${a}-${b}`, mis: avM(d, [[a + b, 'mi-plus'], [d + 10, 'mi-leen'], [d + 100, 'mi-leen'], [d + 1000, 'mi-leen']], 'mi-klein'), waarom: `Van ${fmtBig(b)} naar ${fmtBig(a)} is maar ${d}.`, stappen: [['Ze liggen vlak bij elkaar! Dus tel door.', avSprongVis(miA(a, b), { gelijk: 1, lab: miA(a, b).slice(1).map(() => '?') })], [`Van ${fmtBig(b)} naar ${fmtBig(a)} is <b>${d}</b>.`]] }); }
    const b = rnd(1245, 3899), a = b + rnd(1178, 4899); return avN('Een joekel. Zelfde truc!', a - b, { w: 'koko', l: 6, v: `${fmtBig(a)} − ${fmtBig(b)} =`, som: `${a}-${b}`, mis: miM(a, b), stappen: gePm(a, b, '-'), waarom: `${fmtBig(a)} − ${fmtBig(b)} = ${fmtBig(a - b)}.` });
  },
  leguit: () => [
    { f: '42 − 18. Dan doe ik 8 min 2, dat is 6. En 4 min 1 is 3. Dus 36!', vis: avS('42 − 18'), kies: [['Je mag niet omdraaien. Breek een tiental open: 24.', true, '12 min 8 is 4. En dan nog 3 min 1 is 2. Vierentwintig! Ik stond op mijn kop.'], ['Klopt, 36.', false, 'Even checken: 36 plus 18 is… 54. Hé, ik begon met 42! Ik heb er kokosnoten bij getoverd!'], ['Het is 60.', false, 'Dan zijn er meer dan eerst. Rollen ze nou de berg óp?']] },
    { f: '1.000 − 998. Oef, drie keer openbreken. Ik ben klaar rond etenstijd.', vis: avS('1.000 − 998'), kies: [['Tel gewoon door: 998, 999, 1.000. Het is 2.', true, 'TWEE?! Ik had al een kampeerstoel klaargezet.'], ['Succes, tot vanavond.', false, 'Breek… leen… streep… Waar is mijn blaadje? O, ik zit erop.'], ['Het is 1.998.', false, 'Dat is plus. Dan heb ik ineens twee bergen kokosnoten.']] },
    { f: 'Ik leg dit in de zon te drogen:', zin: 'Te weinig losse? Dan [] je een tiental open. Je kunt ook [] van klein naar groot.', stukjes: ['breek', 'doortellen'], extra: ['kus', 'weglopen'], ja: 'Breken of doortellen. Kussen helpt niet. Heb ik geprobeerd.' }
  ],
  async slot(a) { a.figuren(['mek', 'trots'], ['koko', 'lach']); await a.zeg('mek', 'trots', 'Klaar! Alle 278 terug. En ik heb een nieuwe vriend: de krab van nummer 41.'); await a.zeg('koko', 'lach', 'Mooi. Zet deze laatste er maar bovenop. Voorzichtig…'); await a.zeg('mek', 'schrik', '*hatsjoe*', { geluid: 'donder', schud: 1, fx: 'kruim', fxn: 60 }); }
};

/* =====================================================================
   GROTE GETALLEN 4. Detective Zap: afronden en schatten
   ===================================================================== */
const afR = (n, r) => Math.round(n / r) * r, afT = r => r === 10 ? 'tientallen' : r === 100 ? 'honderdtallen' : 'duizendtallen';
const afSt = (n, r) => { const l = Math.floor(n / r) * r; return [[`${fmtBig(n)} ligt tussen <b>${fmtBig(l)}</b> en <b>${fmtBig(l + r)}</b>.`, avLijnVis({ van: l, tot: l + r, delen: 10 / r, merk: n })], [`Het midden is ${fmtBig(l + r / 2)}. ${n >= l + r / 2 ? `${fmtBig(n)} zit ${n === l + r / 2 ? 'er precies op. Dan gaan we naar boven' : 'erboven'}` : `${fmtBig(n)} zit eronder`}.`], [`Dus: <b>${fmtBig(afR(n, r))}</b>.`]]; };
const GEH4 = {
  id: 'gr4', titel: 'Detective Zap', ico: '🕵️', kan: 'Afronden en schatten, zodat je merkt dat iets niet kan kloppen.', decor: 'nacht', prijs: 'hoed', prijsnaam: 'De speurhoed',
  async verhaal(a) {
    a.figuren(['zap', 'cool'], ['knip', 'sip']);
    await a.zeg('zap', 'cool', 'Mijn naam is Zap. <b>Detective</b> Zap. Het was nacht. Het regende. In mijn hoofd, want buiten was het droog.');
    await a.zeg('knip', 'sip', 'Detective! Ik kocht stof bij een nieuwe winkel. Rood voor <b>398</b> cent. Blauw voor <b>203</b> cent. En toen moest ik <b>901</b> cent betalen!', { toon: `<div class="av-kaart">rood … 398<br>blauw … 203<br><b>samen … 901</b></div>` });
    await a.zeg('knip', 'denk', 'Er klopt iets niet. Maar ik heb geen papier bij me. En ik knip altijd mijn pennen doormidden.');
    await a.zeg('zap', 'idee', 'Je hebt geen papier nodig. 398 is <b>bijna 400</b>. 203 is <b>bijna 200</b>. Dat is samen ongeveer…');
    await a.zeg('knip', 'schrik', 'ZESHONDERD! Geen negenhonderd! Ik ben <b>opgelicht</b>!', { geluid: 'trom', schud: 1 });
    await a.zeg('gum', 'oeps', '…Wie heeft het licht aangedaan?', { toon: '<span class="brem groot">🔦</span>', geluid: 'boing' });
  },
  async ontdek(a) {
    await a.doe('lijn', { van: 300, tot: 400, delen: .1, start: 2, wie: 'zap', vraag: 'Zet de ster op <b>380</b>. Kijk dan goed: bij welk rond getal is hij het dichtst in de buurt?', goed: u => Math.abs(u.w - 380) < 1e-6 ? true : ['zap', 'denk', `Dit is ${Math.round(u.w)}. Elk streepje is 10.`] });
    await a.kies('zap', 'denk', 'Waar loopt 380 het snelst naartoe?', [['Naar 400. Dat is maar 20 ver.', true, ['zap', 'cool', 'En naar 300 is het 80. Dus 380 is <b>ongeveer 400</b>. Dat heet <b>afronden</b>.']], ['Naar 300.', false, ['zap', 'denk', 'Naar 300 is het 80 stappen. Naar 400 maar 20. Mijn wielen gaan voor kort.']]]);
    await a.doe('sorteer', { wie: 'zap', bakken: [{ h: 'ongeveer 300', v: 3 }, { h: 'ongeveer 400', v: 4 }], items: [{ h: '312', v: 3 }, { h: '389', v: 4 }, { h: '349', v: 3, m: ['zap', 'denk', '349 zit nét onder het midden. Het midden is 350.'] }, { h: '361', v: 4 }, { h: '350', v: 4, m: ['zap', 'idee', 'Precies in het midden! De afspraak is: dan ga je naar <b>boven</b>.'], ja: ['zap', 'trots', 'Precies in het midden gaat naar boven. Dat is de afspraak!'] }, { h: '408', v: 4, m: ['zap', 'lach', '408 is al over de 400 heen. Maar er heel dichtbij!'] }], vraag: 'Ruim deze getallen op. Bij welk <b>rond</b> getal horen ze?', goed: () => true });
  },
  async kijk(a) {
    await a.zeg('zap', 'cool', 'Een zaak. Iemand zegt: 612 + 289 = <b>1.901</b>. Kan dat?', { toon: avS('612 + 289 = 1.901 ?') });
    await a.zeg('zap', 'denk', '612 is ongeveer <b>600</b>. 289 is ongeveer <b>300</b>.', { toon: avS('600 + 300'), geluid: 'plop' });
    await a.zeg('zap', 'trots', 'Samen ongeveer 900. En hij zegt 1.901? <b>Betrapt!</b> Ik weet nog niet wat het wél is. Maar dit is het zeker niet.', { toon: avS('≈ 900'), geluid: 'trom' });
    await a.zeg('zap', 'idee', 'Dat golfje <b>≈</b> betekent: "is ongeveer". Schatten is geen gokken. Het is <b>slim</b> ongeveer.');
    await a.kies('blik', 'denk', 'Wanneer moet je het <b>precies</b> weten, en mag je niet schatten?', [['Als je bij de bakker moet betalen.', true, ['blik', 'lach', '"Hier is ongeveer 3 euro." Dat zei ik een keer. De bakker gaf me ongeveer een brood.']], ['Als je wilt weten of je genoeg geld bij je hebt.', false, ['zap', 'denk', 'Dan is ongeveer juist handig! Denk aan iets waarbij elke cent telt.']]]);
  },
  async samen(a) {
    const n = (t, n, r, w) => avK(t, afR(n, r), [[Math.floor(n / r) * r + (afR(n, r) > n ? 0 : r), 'af-kant'], [afR(n, r / 10), 'af-tien'], [afR(n, r * 10), 'af-tien']], { n, r, w: w || 'zap', max: 3, waarom: `${fmtBig(n)} ligt het dichtst bij ${fmtBig(afR(n, r))}.`, stappen: afSt(n, r) });
    await a.vraag({ ...n('Rond 467 af op <b>honderdtallen</b>.', 467, 100), vis: avLijnVis({ van: 400, tot: 500, delen: .1, merk: 467 }) });
    await a.vraag(n('Rond 2.350 af op <b>honderdtallen</b>. Let op, een lastige!', 2350, 100));
    await a.vraag(avK('Ongeveer hoeveel is 497 + 308?', 800, [[700, 'af-kant'], [900, 'af-kant'], [8000, 'ge-nul']], { w: 'zap', n: 497, r: 100, f: x => '≈ ' + fmtBig(x), waarom: '500 + 300 = 800.' }));
    a.figuren(['zap', 'cool'], ['gum', 'zweet']);
    await a.zeg('zap', 'cool', 'Zaak gesloten. De dader is… <b>Baron Gum</b>. Hij gumde de 6 en schreef er een 9 voor in de plaats!', { geluid: 'trom', fx: 'vonk' });
    await a.zeg('gum', 'zweet', 'Ik had hem alleen maar… <b>ondersteboven</b> gehouden!');
    await a.zeg('knip', 'lach', 'Drie-nul-nul centen terug, meneer. En geen cent <b>ongeveer</b>.');
  },
  gen(niv) {
    const maak = (n, r, w) => avK(`Rond <b>${fmtBig(n)}</b> af op ${afT(r)}.`, afR(n, r), [[afR(n, r) > n ? Math.floor(n / r) * r : Math.ceil(n / r) * r, 'af-kant'], [r > 10 ? afR(n, r / 10) : null, 'af-tien'], [n > r * 10 ? afR(n, r * 10) : null, 'af-tien'], [afR(n, r) + r, 'af-kant']], { n, r, w: w || 'zap', som: `Math.floor(${n}/${r}+0.5)*${r}`, waarom: `Het dichtstbij is ${fmtBig(afR(n, r))}.`, stappen: afSt(n, r) });
    if (niv <= 1) { const r = kies([10, 100]), n = r === 10 ? rnd(12, 98) : rnd(120, 980); if (n % r === 0) return GEH4.gen(niv); return { ...maak(n, r), vis: avLijnVis({ van: Math.floor(n / r) * r, tot: Math.floor(n / r) * r + r, delen: 10 / r, merk: n }) }; }
    if (niv === 2) { const r = kies([100, 100, 1000]), n = r === 100 ? rnd(210, 4890) : rnd(1200, 9400); if (n % r === 0) return GEH4.gen(niv); return maak(n, r); }
    if (niv === 3) { const x = rnd(2, 7) * 100, y = rnd(1, 4) * 100, dx = kies([-1, 1]) * rnd(2, 18), dy = kies([-1, 1]) * rnd(2, 18), min = Math.random() < .4 && x > y + 100, a = min ? x - y : x + y; const [t, w] = kies([[`Ongeveer hoeveel is <b>${x + dx} ${min ? '−' : '+'} ${y + dy}</b>?`, 'zap'], min ? [`Je hebt ${x + dx} cent. Je koopt iets van ${y + dy} cent. Hoeveel hou je <b>ongeveer</b> over?`, 'knip'] : [`Rode stof kost ${x + dx} cent. Blauwe stof kost ${y + dy} cent. Hoeveel is dat <b>ongeveer</b> samen?`, 'knip']]); return avK(t, a, [[min ? x + y : Math.abs(x - y), min ? 'mi-plus' : 'mi-plus'], [a + 100, 'af-kant'], [a - 100, 'af-kant'], [a * 10, 'ge-nul']], { n: x + dx, r: 100, w, f: v => '≈ ' + fmtBig(v), som: `Math.round(${x + dx}/100)*100${min ? '-' : '+'}Math.round(${y + dy}/100)*100`, waarom: `${x} ${min ? '−' : '+'} ${y} = ${a}.`, stappen: [[`${x + dx} is ongeveer <b>${x}</b>. ${y + dy} is ongeveer <b>${y}</b>.`], [`${x} ${min ? '−' : '+'} ${y} = <b>${a}</b>.`]] }); }
    if (Math.random() < .5) { const x = rnd(3, 8) * 100 - rnd(1, 9), y = rnd(2, 6) * 100 + rnd(1, 9), s = x + y; return { t: `Detective! Reken niet precies. Welk antwoord <b>kan</b> kloppen? <b>${x} + ${y}</b>`, w: 'zap', m: 'cool', n: x, r: 100, k: 'kies', op: shuffle([{ h: fmtBig(s), v: s }, { h: fmtBig(s + 1000), v: s + 1000, mis: 'af-kant' }, { h: fmtBig(s - 300), v: s - 300, mis: 'af-kant' }]), a: s, som: `${x}+${y}`, waarom: `Ongeveer ${afR(x, 100)} + ${afR(y, 100)} = ${afR(x, 100) + afR(y, 100)}.`, stappen: [[`${x} is bijna ${afR(x, 100)}. ${y} is bijna ${afR(y, 100)}.`], [`Samen ongeveer <b>${afR(x, 100) + afR(y, 100)}</b>. Alleen ${fmtBig(s)} ligt daar vlakbij.`]] }; }
    const a = rnd(3, 9), t = rnd(2, 9) * 10, d = kies([-2, -1, 1, 2]), b = t + d; return avK(`Ongeveer hoeveel is <b>${a} × ${b}</b>?`, a * t, [[a * t / 10, 'ta-nul'], [a * t * 10, 'ta-nul'], [a + t, 'ta-plus']], { n: b, r: 10, ab: [a, b], w: 'zap', f: v => '≈ ' + fmtBig(v), som: `${a}*Math.round(${b}/10)*10`, waarom: `${b} is ongeveer ${t}. ${a} × ${t} = ${a * t}.`, stappen: [[`${b} is bijna <b>${t}</b>.`], [`${a} × ${t} = <b>${a * t}</b>.`]] });
  },
  leguit: () => [
    { f: '290 rond ik af op 200. Want er staat een 2 vooraan!', vis: avLijnVis({ van: 200, tot: 300, delen: .1, merk: 290 }), kies: [['290 ligt veel dichter bij 300.', true, 'Nog maar 10 stappen! Ik liep bijna helemaal terug. Mijn zool was er niet blij mee.'], ['Klopt, 200.', false, 'Dan loop ik 90 stappen terug, terwijl er 10 stappen verderop een ijskraam staat?'], ['Je mag 290 niet afronden.', false, 'Alles mag afgerond. Kijk naar mijn teen. Prachtig rond.']] },
    { f: '199 + 204 = 703. Heb ik uitgerekend. Met mijn ogen dicht.', vis: avS('199 + 204 = 703 ?'), kies: [['Dat kan niet. Het is ongeveer 200 + 200 = 400.', true, '403! Ik zie het nu ook. Dat komt doordat mijn ogen open zijn.'], ['Ziet er goed uit.', false, 'Mooi! Dan betaal jij, goed? 703 graag.'], ['Dat weet je pas als je het precies uitrekent.', false, 'Maar detective Zap zag het meteen… Zou die magische ogen hebben? Of een truc?']] },
    { f: 'Voor in mijn detective-boekje:', zin: 'Afronden is kijken welk rond getal het [] bij is. Precies in het midden ga je naar [].', stukjes: ['dichtst', 'boven'], extra: ['lekkerst', 'huis'], ja: 'Dichtst en boven. Ik ben nu detective Sok. Ik loop op kousenvoeten.' }
  ],
  async slot(a) { a.figuren(['zap', 'cool'], ['blik', 'denk']); await a.zeg('blik', 'denk', 'Detective? Hoeveel fans heb ik? Ongeveer?'); await a.zeg('zap', 'cool', 'Je moeder, tante Tomaat en jijzelf. Dat is 3. Afgerond op tientallen…'); await a.zeg('blik', 'sip', '…<b>nul</b>.', { geluid: 'boing' }); await a.zeg('zap', 'hart', 'Grapje. Ik ben er ook eentje. En dit kind ook.'); }
};
avontuur('rekenen/plusmin', { titel: 'Het grote-getallenavontuur', ico: '🏢', gids: 'knal', intro: 'KNAL! Ik ben professor Knal, en dit is Harrie, mijn snor. Wij houden van <b>grote</b> getallen. Hoe groter, hoe harder de knal.', h: [GEH1, GEH2, GEH3, GEH4] });

/* =====================================================================
   GELD 1. De kommakikker: kommagetallen
   ===================================================================== */
const koF = x => fmt(+x.toFixed(2));
const koM = a => g => { const x = g[0]; return Math.abs(x - a * 10) < 1e-6 || Math.abs(x - a * 100) < 1e-6 || Math.abs(x - a / 10) < 1e-6 ? 'ko-komma' : 'ko-tien'; };
const GEH5 = {
  id: 'ge1', titel: 'De kommakikker', ico: '🐸', kan: 'Kommagetallen snappen: tienden en honderdsten.', decor: 'keuken', prijs: 'kikker', prijsnaam: 'De kommakikker',
  async verhaal(a) {
    a.figuren(['koko', 'blij'], ['mek', 'wow']);
    await a.zeg('koko', 'blij', 'Ik heb cocada gemaakt! Dat is zoete kokos. Mek, jij mag kiezen. Wil je <b>0,3</b> plaat of <b>0,25</b> plaat?', { toon: avS('0,3 &nbsp; of &nbsp; 0,25') });
    await a.zeg('mek', 'zeker', 'Makkie. Drie of vijfentwintig? <b>VIJFENTWINTIG</b> natuurlijk! Ik ben geen domme geit.');
    await a.zeg('mek', 'schrik', '…Hé. Waarom is mijn stuk <b>kleiner</b> dan dat van Blik?!', { toon: avRij(avKol(avReep(10, 3), 'Blik: 0,3'), avKol(avReep(10, 2.5), 'Mek: 0,25')), geluid: 'boing' });
    await a.zeg('blik', 'lach', 'Hihi. Ik snapte het ook niet. Maar ik had geluk.');
    await a.zeg('koko', 'lach', 'Die komma is een <b>kikker</b>, jongen. Een oranje. Hij springt tussen de hele stukken en de kruimels. Je moet hem in de gaten houden!');
    await a.zeg('mek', 'boos', 'Een kikker heeft mijn toetje gestolen. Dit is oorlog. Leer mij <b>alles</b> over komma\'s.', { toon: '' });
  },
  async ontdek(a) {
    await a.doe('lijn', { van: 0, tot: 1, delen: 10, start: 1, wie: 'koko', vraag: 'Tussen 0 en 1 zitten <b>10 sprongen</b>. Elke sprong is <b>0,1</b>. Zet de ster op <b>0,3</b>.', goed: u => u.i === 3 ? true : ['koko', 'denk', `Dit is ${koF(u.i / 10)}. Tel de sprongen vanaf 0.`] });
    await a.zeg('koko', 'idee', '0,1 is één stuk als je iets in <b>10</b> gelijke stukken snijdt. Net als een dubbeltje: 10 cent van een euro!', { toon: avRij(avReep(10, 1), avGeldVis([10])) });
    await a.doe('blokken', { p: 'EDc', geld: 1, begin: [0, 0, 0], wie: 'koko', m: 'idee', vraag: 'Leg <b>2,35</b> neer. Hele euro\'s, dan dubbeltjes, dan losse centen.', goed: u => u.n === 235 ? true : ['koko', 'denk', `Nu ligt er ${geK(u.n)}. Voor de komma: euro's. Direct erachter: dubbeltjes. Dan pas de centen.`] });
    await a.kies('mek', 'denk', 'Dus het eerste cijfer achter de komma, dat zijn…?', [['Tienden. De dubbeltjes.', true, ['mek', 'wow', 'De grote stukken komen eerst! En daarna pas de kruimels. O. OOOH. 0,<b>3</b> is dus méér dan 0,<b>2</b>5!']], ['Honderdsten. De centen.', false, ['koko', 'denk', 'Kijk naar 2,35. Je legde 3 dubbeltjes en toen 5 centen.']]]);
  },
  async kijk(a) {
    await a.zeg('koko', 'blij', 'Welke is groter: <b>0,4</b> of <b>0,36</b>?', { toon: avS('0,4 ? 0,36') });
    await a.zeg('koko', 'idee', 'Ik maak ze even lang. Achter 0,4 plak ik een nul. Dat <b>verandert niks</b>: 4 dubbeltjes is 40 cent.', { toon: avS('0,4<b>0</b> ? 0,36'), geluid: 'plop' });
    await a.zeg('koko', 'trots', 'Nu zie ik het zo: 40 is meer dan 36. Dus 0,4 is <b>groter</b>.', { toon: avRij(avKol(avReep(10, 4), '0,40'), avKol(avReep(10, 3.6), '0,36')), geluid: 'tover' });
    await a.zeg('mek', 'denk', 'En optellen? 0,8 + 0,5. Is dat 0,13?', { toon: avS('0,8 + 0,5 = 0,13 ?') });
    await a.kies('koko', 'denk', 'Wat vind jij? 8 dubbeltjes en 5 dubbeltjes…', [['13 dubbeltjes. Dat is 1,3.', true, ['mek', 'wow', '10 dubbeltjes is een hele euro! En dan nog 3. Eén komma drie. De kikker is een plekje opgesprongen!']], ['0,13 klopt.', false, ['koko', 'schrik', 'Dan heb je 13 cent. Terwijl je begon met 80 cent! Waar is je geld gebleven?']]]);
  },
  async samen(a) {
    await a.vraag(avN('Welk getal hoort bij de ster?', .7, { w: 'koko', d: 1, vis: avLijnVis({ van: 0, tot: 1, delen: 10, merk: .7 }), mis: koM(.7), waarom: '7 sprongen van 0,1.' }));
    await a.vraag({ t: 'Welke is het <b>grootst</b>?', w: 'mek', m: 'denk', k: 'kies', op: [{ h: '0,6', v: .6 }, { h: '0,45', v: .45, mis: 'ko-lang' }, { h: '0,09', v: .09, mis: 'ko-tien' }], a: .6, waarom: '0,60 is meer dan 0,45 en 0,09.' });
    await a.vraag(avN('Tel de tienden. Wat gebeurt er bij 10?', 1.2, { w: 'koko', d: 1, v: '0,7 + 0,5 =', mis: g => Math.abs(g[0] - .12) < 1e-9 ? 'ko-tien' : koM(1.2)(g), waarom: '12 tienden is 1 hele en 2 tienden.' }));
    a.figuren(['mek', 'trots'], ['koko', 'blij']);
    await a.zeg('koko', 'blij', 'Nieuwe kans, Mek. Wil je <b>0,5</b> plaat of <b>0,48</b> plaat?', { toon: avS('0,5 &nbsp; of &nbsp; 0,48') });
    await a.zeg('mek', 'cool', 'Pfff. 0,50 of 0,48? Nul komma <b>VIJF</b>, alstublieft. *HAP*', { geluid: 'hap', fx: 'kruim', fxn: 50 });
    await a.zeg('mek', 'hart', 'Wraak smaakt naar kokos.');
  },
  gen(niv) {
    if (niv <= 1) { const van = rnd(0, 3), i = rnd(1, 9), x = van + i / 10; if (Math.random() < .5) return avN('Welk getal hoort bij de ster?', x, { w: 'koko', d: 1, vis: avLijnVis({ van, tot: van + 1, delen: 10, merk: x }), som: `${van}+${i}/10`, mis: koM(x), waarom: `${van} en ${i} tienden.`, stappen: [[`Links staat <b>${van}</b>. Elke sprong is 0,1.`], [`Tel de sprongen: ${i}. Dus <b>${koF(x)}</b>.`]] }); return avK(`Welk getal is <b>${van ? van + ' hele en ' : ''}${i} ${i === 1 ? 'tiende' : 'tienden'}</b>?`, x, [[van + i / 100, 'ko-tien'], [van * 10 + i, 'ko-komma'], [i + van / 10, 'ko-komma']], { f: koF, max: 3, w: 'koko', som: `${van}+${i}/10`, waarom: 'Tienden staan direct achter de komma.', stappen: [[`Voor de komma staan de hele: <b>${van}</b>.`], [`Direct erachter de tienden: <b>${koF(x)}</b>.`]] }); }
    if (niv === 2) { const h = rnd(0, 4), a = rnd(2, 9), b = (rnd(1, a - 1) * 10 + rnd(1, 9)) / 100, c = rnd(1, 9) / 100, l = [h + a / 10, h + b, h + c]; const m = Math.max(...l); return { t: `Welke is het <b>grootst</b>?`, w: 'mek', m: 'denk', k: 'kies', op: shuffle([{ h: koF(l[0]), v: l[0] }, { h: koF(l[1]), v: l[1], mis: 'ko-lang' }, { h: koF(l[2]), v: l[2], mis: 'ko-tien' }]), a: m, som: `Math.max(${l.join(',')})`, waarom: 'Kijk eerst naar het cijfer direct achter de komma.', stappen: [[`Maak ze even lang: ${l.map(x => x.toFixed(2).replace('.', ',')).join(' &nbsp; ')}.`], [`Vergelijk ze als geld. De meeste centen heeft <b>${koF(m)}</b>.`]] }; }
    if (niv === 3) { const x = rnd(3, 48), y = rnd(3, 48), min = x > y + 2 && Math.random() < .4, a = (min ? x - y : x + y) / 10; return avN(min ? 'Trek de tienden eraf.' : 'Tel de tienden op. Let op de komma!', a, { w: 'koko', d: 1, v: `${koF(x / 10)} ${min ? '−' : '+'} ${koF(y / 10)} =`, som: `(${x}${min ? '-' : '+'}${y})/10`, mis: g => Math.abs(g[0] - a * 10) < 1e-6 ? 'ko-komma' : 'ko-tien', waarom: `${x} tienden ${min ? 'min' : 'plus'} ${y} tienden is ${min ? x - y : x + y} tienden.`, stappen: [[`${koF(x / 10)} is ${x} tienden. ${koF(y / 10)} is ${y} tienden.`], [`${x} ${min ? '−' : '+'} ${y} = <b>${min ? x - y : x + y}</b> tienden.`], [`10 tienden is een hele. Dus <b>${koF(a)}</b>.`]] }); }
    if (Math.random() < .5) { const [t, n, v] = kies([[1, 2, .5], [1, 4, .25], [3, 4, .75], [1, 10, .1], [3, 10, .3], [7, 10, .7], [1, 5, .2], [2, 5, .4], [3, 5, .6], [4, 5, .8]]); return avK(`Welk kommagetal is even veel als ${avBr(t, n)}?`, v, [[n >= 10 ? t / 100 : t + n / 10, 'ko-tien'], [+(n / 10).toFixed(2) === v ? .9 : +(n > 9 ? .01 * n : n / 10).toFixed(2), 'ko-komma'], [v > .5 ? v - .5 + .05 : v + .35, 'ko-lang']], { f: koF, br: [t, n], w: 'mek', m: 'denk', vis: avReep(n, t), som: `${t}/${n}`, waarom: `${t} van de ${n} stukken van 1 euro is ${geK(v * 100)}.`, stappen: [[`Verdeel 1 euro in ${n} stukken. Elk stuk is ${geK(100 / n)}.`, avReep(n, t)], [`${t === 1 ? 'Eén stuk' : `${t} stukken`}: <b>${koF(v)}</b>.`]] }); }
    const a = rnd(1, 9), s = kies([.1, .01]), x = rnd(1, 5) + (s === .1 ? .9 : a / 10 + .09), y = +(x + s).toFixed(2); return avN(`Welk getal komt er <b>${koF(s)}</b> na ${koF(x)}?`, y, { w: 'koko', d: 1, som: `Math.round(${x.toFixed(2)}*100+${s}*100)/100`, mis: koM(y), waarom: `10 ${s === .1 ? 'tienden is een hele' : 'honderdsten is een tiende'}.`, stappen: [[`${koF(x)} heeft een 9 op die plek. Eentje erbij wordt 10.`], [`Die 10 schuift door naar links: <b>${koF(y)}</b>.`]] });
  },
  leguit: () => [
    { f: '1,5 en 1,50. Die tweede is groter. Er staat een heel cijfer extra!', vis: avS('1,5 &nbsp;&nbsp; 1,50'), kies: [['Ze zijn even veel. 1 euro 50 is 1 euro 50.', true, 'Een nul achteraan doet niks! Vooraan of in het midden wel. Wat een ingewikkeld type, die nul.'], ['Ja, 1,50 is groter.', false, 'Dan schrijf ik 1,5000000 op mijn spaarpot. RIJK! …Er zit nog steeds hetzelfde in.'], ['1,5 is juist groter.', false, 'Omdat hij korter is? Ik ben ook kort. Ben ik dan een reus?']] },
    { f: '0,9 + 0,1 = 0,10. Want 9 en 1 is 10!', vis: avLijnVis({ van: 0, tot: 1, delen: 10, merk: .9 }), kies: [['10 tienden is een hele. Dus het is 1.', true, 'Een hele! De kikker sprong een plekje op. Kwaak.'], ['Goed gerekend.', false, 'Ik had 90 cent, ik kreeg 10 cent… en nu heb ik 10 cent? Ik ben beroofd!'], ['Het is 0,91.', false, 'Dat is maar één cent erbij. Terwijl ik een heel dubbeltje gaf!']] },
    { f: 'Kwaak dit na:', zin: 'Direct achter de komma staan de []. Daarna komen de [].', stukjes: ['tienden', 'honderdsten'], extra: ['kikkers', 'toetjes'], ja: 'Tienden, honderdsten. En ergens ertussen een kikker.' }
  ],
  async slot(a) { a.figuren(['mek', 'blij'], ['koko', 'lach']); await a.zeg('mek', 'blij', 'Ik heb vrede gesloten met de kommakikker. Hij woont nu in mijn cape.'); await a.zeg('koko', 'lach', 'En hoe heet hij?'); await a.zeg('mek', 'trots', '<b>Komma Vijf.</b> Hij is namelijk nog maar half zo groot als een echte kikker.', { geluid: 'boing' }); }
};

/* =====================================================================
   GELD 2. De winkel van Knip: betalen en wisselgeld
   ===================================================================== */
const wiStops = (p, b) => { const s = [p], d = Math.ceil(p / 10) * 10, e = Math.ceil(p / 100) * 100; if (d !== p) s.push(d); if (e !== d && e < b) s.push(e); s.push(b); return s; };
const wiSt = (p, b) => { const s = wiStops(p, b), d = s.slice(1).map((x, i) => x - s[i]); return [[`Ik tel door van ${euro(p)} naar ${euro(b)}. Eerst de euro vol maken.`, avSprongVis(s, { gelijk: 1, f: geK, lab: d.map(() => '?') })], [`De sprongen: ${d.map(x => `<b>${geK(x)}</b>`).join(' en ')}.`, avSprongVis(s, { gelijk: 1, f: geK })], [`Samen <b>${euro(b - p)}</b>.`]]; };
const wiM = (p, b) => g => { const x = Math.round(g[0] * 100), a = b - p; return x === a + 100 ? 'wi-euro' : x === a * 100 || x === a * 10 ? 'ko-komma' : x === b + p ? 'mi-plus' : x === a + 10 ? 'wi-euro' : 'mi-leen'; };
const WIDING = [['een knoop met een gezichtje', 'knip'], ['een strik voor Mek', 'mek'], ['een cape voor een cavia', 'knip'], ['een doos glitters', 'knal'], ['een kokosijsje', 'koko'], ['een helm-poetsdoek', 'blik'], ['een boekenlegger', 'slijm'], ['een bel voor op je fiets', 'zap']];
const GEH6 = {
  id: 'ge2', titel: 'De winkel van Knip', ico: '🛍️', kan: 'Betalen met euro\'s en centen, en wisselgeld uitrekenen.', decor: 'markt', prijs: 'kassa', prijsnaam: 'De eerlijke kassa',
  async verhaal(a) {
    a.figuren(['knip', 'blij'], ['zap', 'blij']);
    await a.zeg('knip', 'blij', 'Knip knip! Mijn nieuwe winkel is open. Ik ben heel goed met scharen. Met de <b>kassa</b> iets minder.');
    await a.zeg('zap', 'blij', 'Ik wil deze strik. Hij kost € 3,60. Hier is een briefje van 10.', { toon: avRij('<span class="brem">🎀 € 3,60</span>', avGeldVis([1000])) });
    await a.zeg('gum', 'zeker', 'Goedendag. Ik ben de nieuwe… eh… <b>kassameneer</b>. Dat is dan 40 cent terug. Dank u, tot ziens!', { toon: avGeldVis([20, 20]) });
    await a.zeg('zap', 'boos', 'Wacht eens even! Ik gaf <b>TIEN euro</b>!');
    await a.zeg('gum', 'oeps', 'O? Is dat meer dan vier?', { geluid: 'boing' });
    await a.zeg('knip', 'schrik', 'Baron! ERUIT! …Oh nee. Nu moet ik het wisselgeld zelf doen. En ik knip briefjes altijd <b>doormidden</b>. Help je mij?', { toon: '' });
  },
  async ontdek(a) {
    await a.doe('geld', { munten: [500, 200, 100, 50, 20, 10], toon: 1, wie: 'knip', vraag: 'Eerst betalen. Deze hoed kost <b>€ 7,80</b>. Leg het gepast neer.', goed: u => u.c === 780 ? true : ['knip', 'denk', u.c > 780 ? `Dat is ${euro(u.c)}. Te veel! Tik op een munt om hem terug te pakken.` : `Dat is ${euro(u.c)}. Er moet nog wat bij.`] });
    await a.kies('knip', 'denk', 'En als een klant met een briefje van 10 betaalt? Moet ik dan geld teruggeven?', [['Ja, het verschil tussen 10 euro en de prijs.', true, ['knip', 'snap', 'Wat hij te veel gaf, krijgt hij terug. Dat heet <b>wisselgeld</b>!']], ['Nee, dat is fooi.', false, ['zap', 'lach', 'Dan komt er morgen niemand meer. Eerlijk is eerlijk!']]]);
    await a.doe('sprong', { van: 360, naar: 1000, spr: [500, 100, 20, 10], f: geK, g: geK, wie: 'zap', m: 'idee', vraag: 'Zaps strik: € 3,60. Betaald: € 10. Spring van <b>3,60</b> naar <b>10,00</b>. Maak eerst de euro vol!', goed: u => u.som === 640 });
    await a.zeg('zap', 'feral', '€ 6,40 terug! Ik heb niks afgetrokken. Alleen maar <b>doorgeteld</b>.', { toon: avSprongVis([360, 400, 1000], { f: geK }) });
  },
  async kijk(a) {
    await a.zeg('zap', 'blij', 'Kijk hoe een echte winkelier het doet. Prijs: € 12,35. Betaald: € 20.', { toon: avS('12,35 → 20,00') });
    await a.zeg('zap', 'denk', 'Van 12,35 naar 12,40 is <b>5 cent</b>. Van 12,40 naar 13 is <b>60 cent</b>.', { toon: avSprongVis([1235, 1240, 1300, 2000], { gelijk: 1, f: geK, lab: ['0,05', '0,60', '?'] }), geluid: 'plop' });
    await a.zeg('zap', 'denk', 'En van 13 naar 20 is <b>7 euro</b>.', { toon: avSprongVis([1235, 1240, 1300, 2000], { gelijk: 1, f: geK, lab: ['0,05', '0,60', '7,00'] }), geluid: 'plop' });
    await a.zeg('zap', 'trots', 'Samen: <b>€ 7,65</b>. Klopt het? 12,35 + 7,65 = 20. Ja!', { toon: avGeldVis([500, 200, 50, 10, 5]), geluid: 'tover' });
    await a.kies('knip', 'denk', 'Als iets € 4,70 kost en je betaalt met € 10, geef ik € 6,30 terug. Toch?', [['Nee, € 5,30. Van 4,70 naar 5 is al een stuk van die euro.', true, ['knip', 'wow', 'De euro was al volgemaakt met de centen! Zo gaf ik elke klant een euro te veel. Daarom was ik zo <b>populair</b>.']], ['Klopt.', false, ['zap', 'denk', '4,70 plus 6,30 is… 11 euro! Er was maar 10 betaald.']]]);
  },
  async samen(a) {
    await a.vraag(avNN('Prijs € 2,40. Betaald € 5. In centen en euro\'s:', [['2,40 → 3,00:', 60, 'cent'], ['3,00 → 5,00:', 2, 'euro']], { w: 'knip', vis: avSprongVis([240, 300, 500], { gelijk: 1, f: geK, lab: ['?', '?'] }), mis: g => g[1] === 3 ? 'wi-euro' : 'mi-leen', waarom: 'Samen € 2,60 terug.' }));
    await a.vraag(avN('Een knoop kost <b>€ 1,85</b>. Je betaalt met <b>€ 5</b>. Hoeveel krijg je terug?', 3.15, { w: 'knip', d: 1, v: '€', mis: wiM(185, 500), stappen: wiSt(185, 500), waarom: '0,15 en 3 euro.' }));
    await a.doe('geld', { munten: [500, 200, 100, 50, 20, 10, 5], toon: 0, wie: 'knip', m: 'zweet', vraag: 'Een echte klant! De cape kost <b>€ 13,45</b>. Juf Slijm betaalt met <b>€ 20</b>. Leg het wisselgeld neer.', goed: u => u.c === 655 ? true : ['knip', 'denk', u.c === 755 ? 'Dat is een euro te veel. Met de centen heb je de 13 al vol gemaakt tot 14!' : `Er ligt nu ${euro(u.c)}. Tel door: 13,45 … 13,50 … 14 … 20.`] });
    a.figuren(['slijm', 'hart'], ['knip', 'trots']);
    await a.zeg('slijm', 'hart', 'Precies… goed. Wat een… eerlijke winkel.', { geluid: 'feest', fx: 'vonk', fxn: 40 });
    await a.zeg('knip', 'trots', 'En ik heb geen <b>enkel</b> briefje doorgeknipt! …Behalve dit ene. En die daar. En uw bonnetje.', { geluid: 'snij' });
  },
  gen(niv) {
    const [ding, w] = kies(WIDING);
    if (niv <= 1) { const l = makeChange(rnd(3, 19) * 50 + rnd(0, 4) * 10), c = l.reduce((a, b) => a + b, 0); return avN('Hoeveel geld ligt hier?', c / 100, { w: 'koko', d: 1, v: '€', vis: avGeldVis(shuffle(l)), som: `(${l.join('+')})/100`, mis: g => Math.abs(g[0] - c) < 1e-6 ? 'ko-komma' : 'ko-tien', waarom: `Samen ${euro(c)}.`, stappen: [[`Begin met het grootste: ${l.filter(x => x >= 100).map(euro).join(', ') || 'er zijn geen hele euro\'s'}.`, avGeldVis(l)], [`Dan de centen erbij. Samen <b>${euro(c)}</b>.`]] }); }
    if (niv === 2) { const b = kies([200, 500, 1000]), p = rnd(6, b / 10 - 3) * 10; if (p % 100 === 0) return GEH6.gen(niv); return avN(`Je koopt ${ding} van <b>${euro(p)}</b>. Je betaalt met <b>${euro(b)}</b>. Hoeveel krijg je terug?`, (b - p) / 100, { w, d: 1, v: '€', som: `(${b}-${p})/100`, mis: wiM(p, b), stappen: wiSt(p, b), waarom: `${euro(p)} + ${euro(b - p)} = ${euro(b)}.` }); }
    if (niv === 3) { const b = kies([1000, 2000, 5000]), p = rnd(Math.floor(b * .3 / 5), Math.floor(b * .95 / 5)) * 5; if (p % 100 === 0) return GEH6.gen(niv); if (Math.random() < .4) { const a = b - p; return avK(`${euro(p)} betaald met ${euro(b)}. Wat krijg je terug?`, a, [[a + 100, 'wi-euro'], [a + 10, 'wi-euro'], [a > 100 ? a - 100 : a + 200, 'mi-leen']], { w: 'knip', f: euro, som: `${b}-${p}`, waarom: `${euro(p)} + ${euro(a)} = ${euro(b)}.`, stappen: wiSt(p, b) }); } return avN(`Je koopt ${ding} van <b>${euro(p)}</b>. Je betaalt met <b>${euro(b)}</b>. Hoeveel krijg je terug?`, (b - p) / 100, { w, d: 1, v: '€', som: `(${b}-${p})/100`, mis: wiM(p, b), stappen: wiSt(p, b), waarom: `${euro(p)} + ${euro(b - p)} = ${euro(b)}.` }); }
    const n = rnd(2, 4), p = rnd(4, 24) * 10 + 5 * rnd(0, 1), b = 1000, a = b - n * p; if (Math.random() < .5) return avN(`Je koopt <b>${n} ijsjes</b> van <b>${euro(p)}</b> per stuk. Hoeveel kost dat samen?`, n * p / 100, { w: 'koko', d: 1, v: '€', som: `${n}*${p}/100`, mis: g => Math.abs(g[0] - n * p) < 1e-6 ? 'ko-komma' : 'ko-tien', waarom: `${n} × ${euro(p)} = ${euro(n * p)}.`, stappen: [[`Reken in centen: ${n} × ${p} = <b>${n * p}</b> cent.`], [`Dat is <b>${euro(n * p)}</b>.`]] });
    return avN(`Je koopt <b>${n} ijsjes</b> van <b>${euro(p)}</b> per stuk. Je betaalt met <b>€ 10</b>. Hoeveel krijg je terug?`, a / 100, { w: 'koko', d: 1, v: '€', som: `(1000-${n}*${p})/100`, mis: g => Math.abs(g[0] * 100 - (b - p)) < 1e-6 ? 'mi-leen' : wiM(n * p, b)(g), waarom: `${n} × ${euro(p)} = ${euro(n * p)}. Van € 10 blijft ${euro(a)} over.`, stappen: [[`Eerst: wat kost alles samen? ${n} × ${p} cent = <b>${euro(n * p)}</b>.`], ...wiSt(n * p, b).slice(1)] });
  },
  leguit: () => [
    { f: 'Iets kost € 6,20. Ik betaal met 10 euro. 10 min 6 is 4. En dan 80 cent. Dus € 4,80 terug!', vis: avS('€ 10 − € 6,20'), kies: [['Met die 80 cent maak je de 7 euro vol. Dan nog 3. Dus € 3,80.', true, 'Ik rekende die euro twee keer! Wat zonde, ik had bijna winst.'], ['Klopt, € 4,80.', false, '6,20 plus 4,80 is… 11 euro. Hé! Ik gaf er maar 10. De winkel huilt.'], ['Je krijgt € 16,20 terug.', false, 'Meer dan ik gaf? Ik kom hier elke dag!']] },
    { f: '€ 2,05 is hetzelfde als € 2,50. Zelfde cijfers, zelfde geld.', vis: avRij(avKol(avGeldVis([200, 5]), '€ 2,05'), avKol(avGeldVis([200, 50]), '€ 2,50')), kies: [['Nee, 5 cent of 50 cent is een groot verschil.', true, 'Die nul zat ervoor! Hij duwde de 5 naar de kruimels.'], ['Ja hoor.', false, 'Fijn. Hier heb je mijn munt van 5 cent. Geef jij mij die van 50?'], ['€ 2,05 is meer.', false, 'Omdat hij een nul in zijn midden heeft? Ik heb een gat in mijn midden. Ben ik rijk?']] },
    { f: 'Voor op het bonnetje:', zin: 'Wisselgeld reken je uit door door te [] van de prijs naar wat je [] hebt.', stukjes: ['tellen', 'betaald'], extra: ['knippen', 'gegeten'], ja: 'Tellen en betaald. Knippen laat ik aan Knip over.' }
  ],
  async slot(a) { a.figuren(['knip', 'blij'], ['gum', 'sip']); await a.zeg('gum', 'sip', 'Mag ik misschien… heel eventjes… iets kopen? Echt betalen. Beloofd.'); await a.zeg('knip', 'blij', 'Natuurlijk! Wat wil je hebben?'); await a.zeg('gum', 'hart', '…Een <b>etui</b>. Ik slaap altijd op een kale tafel.', { geluid: 'plop' }); }
};
avontuur('rekenen/geld', { titel: 'Het geldavontuur', ico: '🛍️', gids: 'koko', intro: 'Bon dia! Wil je leren tellen met <b>centen en komma\'s</b>? Dan word je nooit meer beet genomen. Ook niet door een geit.', h: [GEH5, GEH6] });
