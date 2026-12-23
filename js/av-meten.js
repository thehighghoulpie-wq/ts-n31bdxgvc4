'use strict';
/* =====================================================================
   Avonturen: klok (kl1-kl3), meten (me1-me3) en grafieken (gf1)
   Tijden zijn overal minuten: 0-719 op de ronde klok, 0-1439 op de dag.
   Elke vraag heeft q.som: tools/check-av.js rekent het antwoord los na.
   ===================================================================== */
const klN = m => ((m % 720) + 720) % 720, klT = m => { m = klN(m); return avTijd(Math.floor(m / 60), m % 60); };
const klD = m => { m = ((m % 1440) + 1440) % 1440; return avDig(Math.floor(m / 60), m % 60); };
const klS = m => { m = ((m % 1440) + 1440) % 1440; return `${Math.floor(m / 60)}:${String(m % 60).padStart(2, '0')}`; };
const klDeel = m => m < 360 ? "'s nachts" : m < 720 ? "'s ochtends" : m < 1080 ? "'s middags" : "'s avonds";
/** Trapje met maten: ['km','m','dm','cm','mm'], [1000,10,10,10], van, naar */
const meTrap = (n, k, a, b) => `<div class="av-trap">${n.map((x, i) => `${i ? `<i>×${fmtBig(k[i - 1])}</i>` : ''}<b class="${x === a || x === b ? 'aan' : ''}">${x}</b>`).join('')}</div>`;
const MEL = ['km', 'm', 'dm', 'cm', 'mm'], MELK = [1000, 10, 10, 10], MEI = ['l', 'dl', 'cl', 'ml'], MEIK = [10, 10, 10];

wding('koekoek', k => `<path d="M10 40L50 8L90 40Z" fill="${k('#B4532A')}"/><rect x="18" y="38" width="64" height="44" rx="6" fill="${k('#E39A54')}"/><circle cx="50" cy="60" r="18" fill="#fff" stroke="${k('#7A3A17')}" stroke-width="4"/><path d="M50 60V48M50 60L59 64" stroke="${k('#D8396F')}" stroke-width="4" stroke-linecap="round"/><circle cx="50" cy="28" r="7" fill="${k('#4B34C4')}"/><path d="M34 82v8M66 82v8" stroke="${k('#7A3A17')}" stroke-width="3"/><circle cx="34" cy="91" r="4" fill="${k('#FFC93C')}"/><circle cx="66" cy="91" r="4" fill="${k('#FFC93C')}"/>`);
wding('bus', k => `<rect x="6" y="30" width="88" height="50" rx="12" fill="${k('#FF8A3D')}"/><rect x="14" y="38" width="18" height="18" rx="4" fill="#DFF3FF"/><rect x="37" y="38" width="18" height="18" rx="4" fill="#DFF3FF"/><rect x="60" y="38" width="27" height="24" rx="4" fill="#DFF3FF"/><path d="M6 66H94" stroke="${k('#fff')}" stroke-width="5"/><circle cx="28" cy="82" r="11" fill="${k('#2B2257')}"/><circle cx="72" cy="82" r="11" fill="${k('#2B2257')}"/><circle cx="28" cy="82" r="4.5" fill="#fff"/><circle cx="72" cy="82" r="4.5" fill="#fff"/><rect x="30" y="18" width="40" height="14" rx="5" fill="${k('#14213B')}"/><path d="M37 25h26" stroke="#7CF7C4" stroke-width="4" stroke-dasharray="7 4"/>`);
wding('taart', k => `<ellipse cx="50" cy="88" rx="44" ry="7" fill="${k('#C9B7F5')}"/><path d="M12 56h76v26q-38 14-76 0Z" fill="${k('#F2C078')}"/><path d="M12 50q38-14 76 0v12q-6 10-12 0t-13 2-13 0-13 0-13-2-12 0Z" fill="${k('#FF8FB8')}"/><path d="M50 44V22" stroke="${k('#4FA3E3')}" stroke-width="6"/><path d="M50 20q-8-8 0-16 8 8 0 16" fill="${k('#FFB22E')}"/><circle cx="28" cy="50" r="4" fill="${k('#D8396F')}"/><circle cx="72" cy="50" r="4" fill="${k('#D8396F')}"/>`);
wding('worm', k => `<rect x="4" y="74" width="92" height="20" rx="5" fill="${k('#FFD978')}"/>${[12, 24, 36, 48, 60, 72, 84].map(x => `<path d="M${x} 74v9" stroke="#7A5A1E" stroke-width="3"/>`).join('')}<path d="M16 66Q26 34 40 56T64 52T80 34" fill="none" stroke="${k('#FF8FB8')}" stroke-width="16" stroke-linecap="round"/><circle cx="77" cy="32" r="3" fill="#2B2257"/><circle cx="85" cy="34" r="3" fill="#2B2257"/><path d="M76 41q5 4 9 0" stroke="#2B2257" stroke-width="2.6" fill="none" stroke-linecap="round"/><path d="M70 24L80 6L90 24Z" fill="${k('#6C4CF0')}"/>`);
wding('tuin', k => `<rect x="8" y="40" width="84" height="54" rx="6" fill="${k('#7FD08A')}"/><circle cx="34" cy="70" r="6" fill="${k('#FF8FB8')}"/><circle cx="58" cy="60" r="6" fill="${k('#FFC93C')}"/><circle cx="68" cy="78" r="6" fill="${k('#fff')}"/>${[6, 22, 38, 54, 70, 86].map(x => `<path d="M${x} 94V36l5-8 5 8V94Z" fill="${k('#FFF3D6')}" stroke="${k('#C99A5B')}" stroke-width="2"/>`).join('')}<path d="M4 54H98M4 78H98" stroke="${k('#E9CF9E')}" stroke-width="5"/>`);
wding('soep', k => `<path d="M12 48H88L82 88Q50 98 18 88Z" fill="${k('#5B8DEF')}"/><ellipse cx="50" cy="48" rx="40" ry="11" fill="${k('#FF9F43')}"/><circle cx="36" cy="47" r="5" fill="${k('#D8396F')}"/><circle cx="58" cy="50" r="5" fill="${k('#54C98E')}"/><path d="M12 56H2M88 56h10" stroke="${k('#3C64B8')}" stroke-width="7" stroke-linecap="round"/><path d="M34 32q-7-8 0-15t0-13M54 32q-7-8 0-15t0-13" stroke="${k('#B9C6E8')}" stroke-width="5" fill="none" stroke-linecap="round"/>`);
wding('staven', k => `<path d="M8 6V94H96" stroke="${k('#4B34C4')}" stroke-width="6" fill="none" stroke-linecap="round" stroke-linejoin="round"/><rect x="18" y="58" width="18" height="33" rx="5" fill="${k('#FF8FB8')}"/><rect x="43" y="26" width="18" height="65" rx="5" fill="${k('#FFC93C')}"/><rect x="68" y="44" width="18" height="47" rx="5" fill="${k('#54C98E')}"/><path d="M52 2l4 8 9 1-6 6 1 9-8-4-8 4 1-9-6-6 9-1Z" fill="${k('#F08A24')}"/>`);

avMis({
  'kl-wissel': { ouder: 'Haalt de grote en de kleine wijzer door elkaar.', tip: 'Dek de lange wijzer af. Vraag: "Hoe laat is het ongeveer?" De korte wijzer vertelt het meeste.', uit: [
    q => ({ w: 'slijm', m: 'denk', t: 'Je hebt de wijzers… verwisseld. De <b>korte dikke</b> zegt het uur. De <b>lange dunne</b> zegt de minuten.', vis: q.kl != null ? avKlokVis(q.kl, { kort: 1 }) : '' }),
    () => ({ w: 'blik', m: 'lach', t: 'De korte is net als ik: klein, traag en <b>heel belangrijk</b>. Hij doet er een heel uur over om één cijfer verder te komen.', vis: '' }),
    () => ({ w: 'zap', m: 'idee', t: 'De lange wijzer is een racer. Hij doet een heel rondje, en in die tijd kruipt de korte <b>één</b> cijfer verder. Kijk dus eerst waar de slak staat!', vis: '' })] },
  'kl-half': { ouder: 'Denkt dat "half acht" half negen (8:30) is, een uur te laat of te vroeg.', tip: 'Zeg er steeds bij: "half acht is half op weg náár acht".', uit: [
    q => ({ w: 'slijm', m: 'wijs', t: '"Half acht" betekent… <b>half op weg naar acht</b>. Het is dus nog geen acht. Het uur is nog <b>zeven</b>.', vis: avRij(avKol(avKlokVis(450, { cls: 'klein' }), 'half acht'), avKol(avDig(7, 30), '')) }),
    () => ({ w: 'mek', m: 'idee', t: 'Stel, ik heb een halve koek gegeten van mijn <b>achtste</b> koek. Dan heb ik er 7 op, en een halve. Geen 8 en een halve! Zo werkt half acht ook.', vis: '' }),
    () => ({ w: 'zap', m: 'denk', t: 'Kijk naar de korte wijzer. Staat hij tussen de 7 en de 8? Dan is het half <b>acht</b>: het getal waar hij naartoe rijdt.', vis: avKlokVis(450, { kort: 1 }) })] },
  'kl-voor': { ouder: 'Verwisselt "voor" en "over" op de klok.', tip: 'Loop met een vinger over de klok. Rechts: "over". Links: "voor".', uit: [
    q => ({ w: 'slijm', m: 'denk', t: 'Bijna. <b>Over</b> is: het uur is al geweest. <b>Voor</b> is: het uur moet nog komen.', vis: q.kl != null ? avKlokVis(q.kl, { half: 1 }) : avKlokVis(0, { half: 1 }) }),
    () => ({ w: 'zap', m: 'idee', t: 'Rechts op de klok ben je net <b>voorbij</b> het uur: "over". Links ben je er <b>bijna</b>: "voor". Aan welke kant staat de lange wijzer?', vis: avKlokVis(0, { half: 1, kort: 1 }) }),
    () => ({ w: 'koko', m: 'lach', t: 'Vijf over drie: het feest is al begonnen, je mist de hapjes. Vijf voor drie: mooi, ik sta vooraan. <b>Voor</b> is altijd beter bij hapjes!', vis: '' })] },
  'kl-uur': { ouder: 'Leest het verkeerde uur af als de korte wijzer tussen twee cijfers staat.', tip: 'Vraag: "Welk cijfer is de korte wijzer het laatst voorbij gegaan?"', uit: [
    q => ({ w: 'slijm', m: 'denk', t: 'De minuten zijn goed. Maar het <b>uur</b> niet. Tussen welke twee cijfers staat de korte wijzer?', vis: q.kl != null ? avKlokVis(q.kl, { kort: 1 }) : '' }),
    () => ({ w: 'zap', m: 'idee', t: 'De korte wijzer kruipt langzaam mee. Om kwart voor vier is hij al <b>bijna</b> bij de 4. Maar hij is er nog niet!', vis: avKlokVis(225, {}) }),
    () => ({ w: 'blik', m: 'denk', t: 'Bij "over" kijk ik naar het uur dat <b>geweest</b> is. Bij "voor" en "half" kijk ik naar het uur dat nog <b>komt</b>.', vis: '' })] },
  'kl-24': { ouder: 'Rekent de 24-uurstijd verkeerd om (19:00 wordt 9 uur in plaats van 7 uur).', tip: 'Na 12 uur \'s middags telt de klok door. 19 uur: 19 − 12 = 7 uur. Oefen met het tv-programma.', uit: [
    q => ({ w: 'zap', m: 'idee', t: 'De dag heeft <b>24 uur</b>, maar de ronde klok telt maar tot 12. Daarna begint hij opnieuw. Dus haal er <b>12</b> af, geen 10!', vis: avRij(avKol(avDig(19, 0), 'op je tablet'), avKol(avKlokVis(420, { cls: 'klein' }), '19 − 12 = 7')) }),
    () => ({ w: 'blik', m: 'snap', t: 'Na 12 uur \'s middags telt de klok gewoon <b>door</b>: 13 is 1 uur, 14 is 2 uur, 15 is 3 uur… Tel maar mee op je vingers. In mijn geval: op mijn ijzer.', vis: avS('13 → 1 &nbsp; 14 → 2 &nbsp; 15 → 3') }),
    () => ({ w: 'mek', m: 'denk', t: '20:00 is <b>acht</b> uur \'s avonds. Dan moet ik naar bed. Dat onthoud ik heel goed, helaas. Vanaf daar kun je verder tellen!', vis: avS('20:00 = 8 uur') })] },
  'kl-60': { ouder: 'Rekent met tijd alsof er 100 minuten in een uur gaan.', tip: 'Tel in stukken: eerst naar het hele uur, dan de rest.', uit: [
    () => ({ w: 'koko', m: 'schrik', t: 'Een uur heeft geen 100 minuten, maar <b>60</b>! Is het uur vol, dan begint het volgende.', vis: avS('60 minuten = 1 uur') }),
    q => ({ w: 'zap', m: 'idee', t: 'Spring eerst naar het <b>hele uur</b>. Dan verder. Van 15:40 naar 16:00 is 20 minuten.', vis: avSprongVis([940, 960, 985], { gelijk: 1, f: klS, lab: ['20 min', '25 min'] }) }),
    () => ({ w: 'mek', m: 'denk', t: 'Ik heb nog nooit een klok gezien waar 15:85 op stond. En ik heb er al best veel <b>opgegeten</b>.', vis: avDig(15, 85) })] },
  'kl-dag': { ouder: 'Vergist zich in dagen, weken en maanden.', tip: 'Hang een kalender op en tel samen af naar iets leuks.', uit: [
    () => ({ w: 'slijm', m: 'wijs', t: 'Een week heeft <b>7 dagen</b>. Na 7 dagen is het weer… dezelfde dag. Haal dus eerst de hele weken eraf.', vis: avS('7 dagen later = zelfde dag') }),
    () => ({ w: 'blik', m: 'idee', t: 'Maak vuisten! Tel de maanden op je knokkels. Een <b>knokkel</b> heeft er 31. Een <b>kuiltje</b> 30. En februari doet altijd raar: 28, en soms 29.', vis: '<div class="brem">✊✊</div>' }),
    () => ({ w: 'mek', m: 'denk', t: 'Begin niet bij vandaag te tellen. <b>Morgen</b> is dag 1. Vandaag ben je er al!', vis: '' })] },
  'me-nul': { ouder: 'Leest alleen het eindpunt op de liniaal, en vergeet waar het begint.', tip: 'Leg een potlood expres bij de 3 en vraag hoe lang het is.', uit: [
    q => ({ w: 'blik', m: 'oeps', t: 'Je leest waar hij <b>ophoudt</b>. Maar waar <b>begint</b> hij? Niet bij de 0! Tel alleen het stuk eronder.', vis: q.van != null ? avLiniaalVis(q.van, q.van + q.len) : avLiniaalVis(3, 8) }),
    () => ({ w: 'zap', m: 'idee', t: 'Spring van het begin naar het eind. Elke sprong is 1 cm. Of doe: <b>eind min begin</b>.', vis: avS('8 − 3 = 5 cm') }),
    () => ({ w: 'knal', m: 'lach', t: 'Als ik op een stoel ga staan, ben ik niet ineens langer! Mijn voeten beginnen alleen hoger. De stoel moet je er <b>aftrekken</b>.', vis: '' })] },
  'me-maat': { ouder: 'Gebruikt het verkeerde getal bij het omrekenen van maten (10, 100 of 1000).', tip: 'Zoek samen iets van 1 mm, 1 cm, 1 dm en 1 m. Een echt voorbeeld blijft beter hangen dan een rijtje.', uit: [
    q => ({ w: 'knip', m: 'idee', t: 'Loop de trap af. Elke tree is <b>keer 10</b>. Alleen van km naar m is een reuzenstap: <b>keer 1.000</b>! Tel de treden.', vis: q.trap || meTrap(MEL, MELK) }),
    () => ({ w: 'zap', m: 'denk', t: 'Denk aan echte dingen. Een centimeter: je <b>vingernagel</b>. Een meter: een grote <b>stap</b>. Hoeveel nagels passen er in een stap? Honderd!', vis: avS('1 m = 100 cm') }),
    () => ({ w: 'blik', m: 'snap', t: 'Kijk naar het begin van het woord. <b>Kilo</b> is duizend. <b>Centi</b> is een honderdste. <b>Milli</b> een duizendste. Zo weet ik het altijd!', vis: avS('kilo = 1.000') })] },
  'me-richting': { ouder: 'Deelt waar vermenigvuldigd moet worden, of andersom (3 m wordt 0,3 cm).', tip: 'Vraag eerst: "Worden het er meer of minder?" Kleine stukjes: daar heb je er veel van nodig.', uit: [
    () => ({ w: 'knip', m: 'denk', t: 'Kleine maat? Dan heb je er <b>veel</b> van nodig. Grote maat? Dan <b>weinig</b>. Wordt jouw getal de goede kant op groter of kleiner?', vis: avS('klein stukje → groot getal') }),
    () => ({ w: 'mek', m: 'idee', t: 'Een kilo snoep is 1.000 gram. Dat is evenveel snoep! Maar 1.000 klinkt véél lekkerder. Kleine maat, groot getal.', vis: '' }),
    q => ({ w: 'blik', m: 'snap', t: 'De trap <b>af</b>: keer. De trap <b>op</b>: delen. Welke kant ga jij op?', vis: q.trap || meTrap(MEL, MELK) })] },
  'me-omopp': { ouder: 'Haalt omtrek (eromheen) en oppervlakte (erin) door elkaar.', tip: 'Loop om het vloerkleed heen: omtrek. Leg er blaadjes op: oppervlakte.', uit: [
    q => ({ w: 'wela', m: 'denk', t: 'Je rekende de verkeerde uit. <b>Omtrek</b>: óm het hele ding heen lopen, langs het hek. <b>Oppervlakte</b>: hoeveel vakjes erín passen.', vis: q.pts ? avVorm(q.pts, { ruit: q.wat === 'opp' ? 1 : 0 }) : '' }),
    () => ({ w: 'mek', m: 'blij', t: 'Het <b>gras</b> dat ik eet, dat is de oppervlakte. Het <b>hek</b> dat mij moet tegenhouden, dat is de omtrek. Allebei prima. Eén van de twee smaakt.', vis: '' }),
    () => ({ w: 'blik', m: 'snap', t: 'Om-trek: ik <b>trek</b> een lijn eromheen. Plus, plus, plus. Oppervlakte: ik leg het <b>vlak</b> vol. Rijen keer hokjes.', vis: avRij(avKol(avVorm(avRecht(4, 2), { ruit: 0, c: 26, maat: 0, kl: '#fff' }), 'omtrek'), avKol(avVorm(avRecht(4, 2), { c: 26, maat: 0 }), 'oppervlakte')) })] },
  'me-twee': { ouder: 'Telt bij omtrek maar twee kanten, of slaat een kant over.', tip: 'Laat elke kant een streepje geven zodra hij geteld is.', uit: [
    q => ({ w: 'wela', m: 'oeps', t: 'Er zit een gat in je hek! Je moet <b>alle</b> kanten tellen. Ook die waar geen getal bij staat.', vis: q.pts ? avVorm(q.pts, { ruit: 0 }) : avVorm(avRecht(5, 3), { ruit: 0 }) }),
    () => ({ w: 'mek', m: 'lach', t: 'Een hek met twee kanten? Dankjewel! Dan wandel ik er zó omheen. Een rechthoek heeft er <b>vier</b>.', vis: '' }),
    () => ({ w: 'zap', m: 'idee', t: 'Rijd met je vinger een heel rondje. Begin bij een hoek. Stop pas als je <b>weer bij die hoek</b> bent.', vis: '' })] },
  'gf-streep': { ouder: 'Leest een grafiek onnauwkeurig af, vooral tussen twee lijnen.', tip: 'Laat een liniaal van de bovenkant van de staaf naar de getallen leggen.', uit: [
    q => ({ w: 'zap', m: 'denk', t: `Leg je vinger op de <b>bovenkant</b> van de staaf. Schuif recht naar links. ${q.st ? `Let op: elke lijn is hier ${q.st} meer.` : 'Bij welk getal kom je uit?'}`, vis: '' }),
    () => ({ w: 'knal', m: 'idee', t: 'Stopt hij <b>tussen</b> twee lijnen? Dan is het ook een getal ertussenin. Precies in het midden van 10 en 20 is 15.', vis: avLijnVis({ van: 10, tot: 20, delen: 1, merk: 15, alle: i => i === 0 || i === 10 ? 10 + i : '' }) }),
    () => ({ w: 'blik', m: 'snap', t: 'Kijk eerst naar de getallen aan de zijkant. Gaan ze met 1 omhoog? Met 2? Met 10? <b>Dan</b> pas aflezen.', vis: '' })] },
  'gf-vraag': { ouder: 'Leest de grafiek goed af, maar geeft antwoord op een andere vraag.', tip: 'Laat je kind de vraag in eigen woorden herhalen.', uit: [
    () => ({ w: 'slijm', m: 'denk', t: 'Dat getal staat er wel… maar het is niet wat er <b>gevraagd</b> wordt. Lees de vraag nog eens. Heel langzaam. Zoals ik.', vis: '' }),
    () => ({ w: 'zap', m: 'idee', t: '"Hoeveel <b>meer</b>" is een verschil: min. "Hoeveel <b>samen</b>" is plus. Welk woord zie jij?', vis: avS('meer dan → −<br>samen → +') }),
    () => ({ w: 'mek', m: 'lach', t: 'Als iemand vraagt "hoe laat is het?" en jij zegt "kaas", dan is dat een prima woord. Maar niet het <b>antwoord</b>.', vis: '' })] }
});

/* =====================================================================
   KLOK 1. De theeklok van Juf Slijm: ronde klok
   ===================================================================== */
const klFout = m => { const u = Math.floor(m / 60), x = m % 60, w = klN((x / 5 % 12) * 60 + u % 12 * 5), sp = x === 0 ? null : x < 20 ? u * 60 - x : x < 45 && x !== 30 ? u * 60 + 60 - x : x === 30 ? null : (u + 1) * 60 + 60 - x; return [[sp == null ? null : klN(sp), 'kl-voor'], [x >= 20 && x <= 40 ? klN(m - 60) : klN(m + 60), x >= 20 && x <= 40 ? 'kl-half' : 'kl-uur'], [w, 'kl-wissel'], [klN(x >= 20 && x <= 40 ? m + 60 : m - 60), 'kl-uur'], [klN(m + 30), 'kl-half']].filter(f => f[0] !== m); };
const klUitleg = m => { const x = m % 60, u = Math.floor(m / 60), k = AVUUR[u % 12], n = AVUUR[(u + 1) % 12]; return [[`Kijk eerst naar de <b>korte</b> wijzer. Hij staat ${x ? `tussen ${k} en ${n}` : `precies op ${k}`}.`, avKlokVis(m, { kort: 1 })], [`Dan de <b>lange</b>. ${x === 0 ? 'Recht omhoog: een heel uur.' : x === 30 ? 'Recht naar beneden: half op weg naar het volgende uur.' : x < 20 ? `Rechtsboven: <b>over</b> ${k}.` : x < 30 ? `Net vóór half ${n}.` : x < 45 ? `Net óver half ${n}.` : `Linksboven: <b>voor</b> ${n}.`}`, avKlokVis(m, { lang: 1, min: 1 })], [`Dus: <b>${klT(m)}</b>.`, avKlokVis(m)]]; };
const KLH1 = {
  id: 'kl1', titel: 'De theeklok van Juf Slijm', ico: '🕰️', kan: 'De ronde klok lezen: uur, half, kwart en alles ertussen.', decor: 'keuken', prijs: 'koekoek', prijsnaam: 'De koekoeksklok',
  async verhaal(a) {
    a.figuren(['slijm', 'blij'], ['zap', 'blij']);
    await a.zeg('slijm', 'blij', 'Zap… kom je bij mij… op de thee? Om… <b>half acht</b>.', { toon: '<span class="brem groot">🫖</span>' });
    await a.zeg('zap', 'cool', 'Half acht! Komt goed, juf. Ik ben de snelste. Ik ben <b>nooit</b> te laat.');
    await a.zeg('zap', 'trots', 'TADAA! Hier ben ik. Acht uur… en een halfje erbij. <b>8:30</b>. Perfect op tijd!', { toon: avKlokVis(510), geluid: 'trom' });
    await a.zeg('slijm', 'sip', 'De thee is… koud. De koekjes zijn… op. Ik begon ze al om <b>half acht</b> op te eten. Ik ben nét klaar.', { toon: avRij(avKol(avKlokVis(450), 'half acht'), avKol(avKlokVis(510), 'Zap kwam')) });
    await a.zeg('zap', 'schrik', 'Wát? Ik was een <b>heel uur</b> te laat? Ik? ZAP?!', { geluid: 'donder', schud: 1 });
    await a.zeg('gum', 'gek', 'Hihi. Mensen en klokken. Mijn lievelingsruzie.');
    await a.zeg('zap', 'boos', 'Dit gebeurt me nooit meer. Leer mij die klok lezen. En snel graag!', { toon: '' });
  },
  async ontdek(a) {
    await a.doe('klok', { m: 0, stap: 5, wie: 'slijm', vraag: 'Draai de lange wijzer… <b>één heel rondje</b>. Tot het <b>1 uur</b> is. Kijk goed wat de korte doet.', goed: u => u.m === 60 ? true : ['slijm', 'denk', u.m === 0 ? 'Hij staat nog op twaalf uur. Eén heel rondje… rechtsom.' : 'Nog niet. De lange moet weer helemaal naar boven. En de korte op de 1.'] });
    await a.kies('slijm', 'denk', 'Wat deed de korte wijzer… toen de lange een heel rondje ging?', [['Hij kroop één cijfer verder.', true, ['slijm', 'hart', 'Ja! Hij gaat bijna net zo langzaam als ik. Ik vind hem… <b>geweldig</b>.']], ['Hij ging ook een heel rondje.', false, ['zap', 'lach', 'Dan zou de dag voorbij vliegen! Nee, hij kroop van de 12 naar de 1.']]]);
    await a.doe('klok', { m: 420, stap: 5, wie: 'zap', half: 1, vraag: 'Het is nu 7 uur. Zet hem op <b>half acht</b>. Half op weg naar acht dus!', goed: u => u.m === 450 ? true : u.m === 510 ? ['slijm', 'lach', 'Dat is half negen. Dat was precies… jouw foutje van daarnet!'] : ['zap', 'denk', `Dit is ${klT(u.m)}. De korte moet halverwege de 7 en de 8 staan.`] });
    await a.zeg('slijm', 'wijs', 'Zie je? De korte staat <b>tussen 7 en 8</b>. Hij is half op weg… naar de acht. Dus: half acht.', { toon: avKlokVis(450, { half: 1 }) });
    await a.doe('klok', { m: 180, stap: 5, wie: 'slijm', half: 1, woord: 1, vraag: 'Speel maar. Lees mee wat er staat… En zet hem dan op <b>kwart voor vier</b>.', goed: u => u.m === 225 ? true : u.m === 195 ? ['slijm', 'denk', 'Dat is kwart <b>over</b> drie. Vóór vier is aan de andere kant.'] : ['slijm', 'denk', `Nu is het ${klT(u.m)}.`] });
  },
  async kijk(a) {
    const m = 460;
    await a.zeg('slijm', 'blij', 'Zo lees ik… een moeilijke. Ik kijk <b>altijd</b> eerst naar de korte.', { toon: avKlokVis(m) });
    await a.zeg('slijm', 'denk', 'De korte is de 7 voorbij, en nog niet bij de 8. Het is dus… <b>zeven uur en nog wat</b>.', { toon: avKlokVis(m, { kort: 1 }), geluid: 'plop' });
    await a.zeg('slijm', 'denk', 'Nu de lange. Die staat op de 8. Elk cijfer is <b>5 minuten</b>. Dus 8 × 5 = <b>40 minuten</b>.', { toon: avKlokVis(m, { lang: 1, min: 1 }), geluid: 'plop' });
    await a.zeg('slijm', 'trots', 'Bij 30 was het half acht. Nu is het 10 minuten later: <b>tien over half acht</b>.', { toon: avRij(avKol(avKlokVis(m), 'tien over half acht'), avDig(7, 40)), geluid: 'tover' });
    await a.kies('zap', 'denk', 'Waarom zeg je niet gewoon "twintig voor acht"?', [['Dat betekent hetzelfde. Maar rond het halve uur zeggen we meestal "over half" of "voor half".', true, ['slijm', 'lach', 'Precies. Het is allebei 7:40. Onze taal is… een beetje eigenwijs.']], ['Omdat dat een andere tijd is.', false, ['slijm', 'denk', 'Reken maar na: 20 minuten vóór 8 uur… is 7:40. Net als tien over half acht.']]]);
  },
  async samen(a) {
    await a.vraag(avK('Hoe laat is het?', 195, [[165, 'kl-voor'], [255, 'kl-uur'], [900 % 720, 'kl-wissel']], { w: 'slijm', kl: 195, f: klT, vis: avKlokVis(195, { half: 1 }), stappen: klUitleg(195), waarom: 'De korte is net voorbij de 3. De lange staat op een kwart.' }));
    await a.vraag(avK('En nu? Kijk goed naar de korte wijzer.', 330, [[270, 'kl-half'], [390, 'kl-uur'], [klN(6 * 60 + 25), 'kl-wissel']], { w: 'slijm', kl: 330, f: klT, vis: avKlokVis(330), stappen: klUitleg(330), waarom: 'Tussen 5 en 6: half op weg naar zes.' }));
    await a.doe('klok', { m: 60, stap: 5, wie: 'zap', vraag: 'Zonder hulp! Zet hem op <b>tien voor drie</b>.', goed: u => u.m === 170 ? true : u.m === 190 ? ['slijm', 'denk', 'Dat is tien <b>over</b> drie. Ervóór graag.'] : u.m === 230 ? ['slijm', 'denk', 'Dat is tien voor vier. Een uur te laat, Zap…'] : ['zap', 'denk', `Dit is ${klT(u.m)}. Drie uur moet nog nét komen.`] });
    a.figuren(['slijm', 'hart'], ['zap', 'trots']);
    await a.zeg('slijm', 'hart', 'Nieuwe afspraak, Zap. Morgen… om <b>half vier</b>.', { toon: avKlokVis(210), geluid: 'feest' });
    await a.zeg('zap', 'trots', '3:30! Half op weg naar vier! Ik kom om kwart over drie. Voor de zekerheid. En voor de <b>koekjes</b>.');
  },
  gen(niv) {
    const u = rnd(0, 11), x = niv <= 1 ? kies([0, 30, 30, 15, 45]) : niv === 2 ? kies([5, 10, 20, 25, 35, 40, 50, 55]) : rnd(0, 11) * 5, m = u * 60 + x, w = klT(m), basis = { w: 'slijm', kl: m, som: `${u}*60+${x}`, stappen: klUitleg(m), waarom: `De korte is ${x ? `tussen ${AVUUR[u]} en ${AVUUR[(u + 1) % 12]}` : `op ${AVUUR[u]}`}. Het is ${w}.` };
    if (niv <= 2) return avK('Hoe laat is het?', m, klFout(m), { ...basis, f: klT, vis: avKlokVis(m, { half: niv <= 1 ? 1 : 0, min: niv === 2 ? 1 : 0 }) });
    if (niv === 3) return avK(`Welke klok staat op <b>${w}</b>?`, m, klFout(m), { ...basis, f: t => avKlokVis(t, { cls: 'klein' }) });
    return { t: `Het is <b>${w}</b>. Hoe schrijf je dat in cijfers? (Voor 12 uur 's middags.)`, w: 'slijm', kl: m, k: 'vak', vak: [{ l: 2, n: '<b>:</b>' }, { l: 2 }], a: [u || 12, x], ok: g => (g[0] % 12) === u && g[1] === x, som: `${u || 12};${x}`, mis: g => g[1] !== x ? (g[1] === 60 - x ? 'kl-voor' : g[1] % 12 === u ? 'kl-wissel' : 'kl-uur') : 'kl-half', stappen: klUitleg(m), waarom: `${w} is ${klS(u ? m : m + 720)}.` };
  },
  leguit: () => [
    { f: 'Half drie. Dat is 3 uur en dan nog een half. Dus 3:30!', vis: avKlokVis(150), kies: [['Nee, half op weg náár drie. Dus 2:30.', true, 'Naar drie toe! Dus ik kom altijd een uur te laat. Dat verklaart al die lege feestzalen.'], ['Ja, 3:30.', false, 'Mooi. Dan ga ik om 3:30 naar het feest van half drie. Waarom zijn ze al aan het opruimen?'], ['Half drie is 1:30.', false, 'Dan ben ik er een uur te vroeg. Sta ik daar. Eén sok. Alleen.']] },
    { f: 'De lange wijzer staat op de 4. Dus het is 4 uur.', vis: avKlokVis(500), kies: [['De lange is voor de minuten. 4 × 5 is 20 minuten.', true, 'Elk cijfer is er 5! Dus die 4 is stiekem een 20. Wat een geheimzinnig type.'], ['Klopt, 4 uur.', false, 'Dan is de korte zeker voor de sier? Hij staat ergens bij de 8 te zwaaien…'], ['Het is 4 minuten.', false, 'Vier van die kleine streepjes? Maar er zitten er vijf tussen elk cijfer. Ik heb ze gevoeld.']] },
    { f: 'Ik naai het in mijn boord:', zin: 'De [] wijzer zegt het uur. Half zes is half op weg naar [].', stukjes: ['korte', 'zes'], extra: ['luie', 'bed'], ja: 'Korte en zes. Half op weg naar bed ben ik namelijk altijd.' }
  ],
  async slot(a) { a.figuren(['zap', 'zweet'], ['slijm', 'lach']); await a.zeg('zap', 'trots', 'Kwart over drie! Ik ben er! Eindelijk op tijd! Waar is de thee?'); await a.zeg('slijm', 'oeps', 'O… nu al? Ik ben net… op weg… naar de keuken.'); await a.zeg('zap', 'zweet', 'Hoe ver is dat?'); await a.zeg('slijm', 'lach', 'Twee meter. Ik ben er… om <b>half vijf</b>.', { geluid: 'boing' }); }
};

/* =====================================================================
   KLOK 2. De nachtbus: digitale tijd, 24 uur
   ===================================================================== */
const dgU = u => `${AVUUR[u % 12]} uur ${klDeel(u * 60)}`;
const dgSt = m => { const u = Math.floor(m / 60); return u > 12 ? [[`Voor de dubbele punt staat ${u}. Dat is meer dan 12, dus het is na de middag.`, klD(m)], [`Haal er 12 af: ${u} − 12 = <b>${u - 12}</b>.`, avRij(klD(m), avKlokVis(klN(m), { cls: 'klein' }))], [`Dus: <b>${klT(m)}</b> ${klDeel(m)}.`]] : [[`Voor de dubbele punt staat het uur: <b>${u}</b>. Niet meer dan 12, dus je hoeft niks om te rekenen.`, klD(m)], [`Dus: <b>${klT(m)}</b> ${klDeel(m)}.`]]; };
const KLH2 = {
  id: 'kl2', titel: 'De nachtbus', ico: '🚌', kan: 'Digitale tijd lezen, ook 17:45 en 20:10.', decor: 'nacht', prijs: 'bus', prijsnaam: 'De nachtbus',
  async verhaal(a) {
    a.figuren(['blik', 'blij'], ['mek', 'slaap']);
    await a.zeg('blik', 'blij', 'Vandaag gaan we met de <b>bus</b> naar de kermis! Op het bord staat 17:45. Dat is… zeventien… kwart voor… iets.', { toon: avDig(17, 45) });
    await a.zeg('blik', 'zeker', 'Ik haal er gewoon de 1 af! <b>7:45</b>. Kwart voor acht \'s ochtends. Dus zijn we er nu. Slim hè?');
    await a.zeg('mek', 'slaap', 'Het is nog donker, Blik. Er is hier niemand. Alleen een duif. En die kijkt <b>raar</b>.');
    await a.zeg('zap', 'lach', 'Blik! 17:45 is <b>vanmiddag</b>! Over tien uur pas!');
    await a.zeg('blik', 'schrik', 'TIEN UUR?! Maar ik heb mijn boterhammen al op!', { geluid: 'boing', schud: 1 });
    await a.zeg('mek', 'denk', 'Waarom telt die klok zo raar? Op onze klok staat niet eens een 17!', { toon: avRij(avDig(17, 45), avKlokVis(345, { cls: 'klein' })) });
  },
  async ontdek(a) {
    await a.zeg('zap', 'idee', 'Een dag heeft <b>24 uur</b>. De ronde klok doet dus twee rondjes. De digitale klok telt gewoon <b>door</b>.', { toon: avS('12 uur + 12 uur = 24 uur') });
    await a.doe('klok', { m: 0, stap: 15, dig: 1, pm: 1, wie: 'zap', vraag: 'Het is 12 uur \'s middags. Draai door naar <b>3 uur \'s middags</b>, en kijk naar het schermpje!', goed: u => u.m === 180 ? true : ['zap', 'denk', `Nu is het ${klT(u.m)}. Draai naar 3 uur.`] });
    await a.kies('blik', 'wow', '15:00! Hoe kom je van 15 naar 3?', [['12 eraf halen.', true, ['blik', 'snap', '15 − 12 = 3. Geen 1 weghalen, maar <b>12</b> eraf. Arme duif. Ik moet mijn excuses aanbieden.']], ['De 1 weghalen.', false, ['zap', 'denk', 'Dan zou 15:00 vijf uur zijn. Kijk op de ronde klok: hij staat op 3!']]]);
    await a.doe('sorteer', { wie: 'zap', bakken: [{ h: '☀️ overdag', v: 'd' }, { h: '🌙 avond of nacht', v: 'n' }], items: [{ h: '08:30', v: 'd' }, { h: '20:30', v: 'n', m: ['zap', 'denk', '20 − 12 = 8. Half negen, maar dan \'s avonds!'] }, { h: '14:15', v: 'd', m: ['zap', 'denk', '14 − 12 = 2. Kwart over twee \'s middags.'] }, { h: '23:00', v: 'n' }, { h: '02:10', v: 'n', m: ['mek', 'slaap', 'Tien over twee, en er staat een 0 voor. Dat is midden in de nacht. Dan snurk ik.'] }, { h: '11:45', v: 'd' }], vraag: 'Is het dan <b>dag</b> of <b>nacht</b>? Gooi ze in de goede bak.', goed: () => true });
  },
  async kijk(a) {
    await a.zeg('zap', 'blij', 'Let op: <b>19:35</b>. Zo lees ik hem.', { toon: avDig(19, 35) });
    await a.zeg('zap', 'denk', '19 is meer dan 12. Dus ik haal er 12 af. 19 − 12 = <b>7</b>. Het is zeven uur en nog wat.', { toon: avRij(avDig(19, 35), avS('19 − 12 = 7')), geluid: 'plop' });
    await a.zeg('zap', 'denk', '35 minuten. Dat is <b>5 over half</b>. En half… op weg naar <b>acht</b>.', { toon: avRij(avDig(19, 35), avKlokVis(455, { cls: 'klein', half: 1 })), geluid: 'plop' });
    await a.zeg('zap', 'trots', 'Vijf over half acht, \'s avonds!', { toon: avKlokVis(455), geluid: 'tover' });
    await a.kies('sok', 'zeker', 'En 24:00, dat is het tijdstip waarop de klok ontploft.', [['Nee, dan is het middernacht. Hij begint opnieuw bij 00:00.', true, ['sok', 'wow', 'Weer bij nul! Net als ik na de was.']], ['Ja, KNAL!', false, ['knal', 'lach', 'Riep iemand mij? Nee hoor. Na 23:59 wordt het 00:00. Een nieuwe dag!']]]);
  },
  async samen(a) {
    await a.vraag(avNN('Reken om naar de ronde klok.', [['14:00 is', 2, "uur 's middags"], ['18:00 is', 6, "uur 's avonds"], ['21:00 is', 9, "uur 's avonds"]], { w: 'zap', mis: () => 'kl-24', waarom: 'Steeds 12 eraf.' }));
    await a.vraag(avK('Hoe zeg je dit?', 1005, [[945, 'kl-uur'], [885, 'kl-24'], [975, 'kl-voor']], { w: 'zap', kl: 285, f: klT, vis: avDig(16, 45), stappen: dgSt(1005), waarom: '16 − 12 = 4. En 45 is kwart voor vijf.' }));
    await a.vraag({ t: 'De bus terug gaat om <b>half negen \'s avonds</b>. Wat staat er op het bord?', w: 'blik', k: 'vak', vak: [{ l: 2, n: '<b>:</b>' }, { l: 2 }], a: [20, 30], mis: g => g[0] === 21 ? 'kl-half' : 'kl-24', waarom: 'Half negen is 8:30. \'s Avonds: 8 + 12 = 20.' });
    a.figuren(['mek', 'blij'], ['blik', 'trots']);
    await a.zeg('blik', 'trots', '17:45! De bus! Hij is er! Dag duif, tot morgen!', { geluid: 'feest', toon: '<span class="brem groot">🚌💨</span>' });
    await a.zeg('mek', 'lach', 'Blik… we hebben hier tien uur gewacht. Heb jij de <b>kaartjes</b>?');
    await a.zeg('blik', 'stil', '…');
  },
  gen(niv) {
    if (niv <= 1) { const u = rnd(13, 23); if (Math.random() < .5) return avK(`Hoe laat is <b>${u}:00</b>?`, u - 12, [[u - 10, 'kl-24'], [u - 11, 'kl-24'], [u - 13, 'kl-24'], [u - 14, 'kl-24']], { w: 'zap', f: x => dgU((x % 12) + 12), max: 3, som: `${u}-12`, vis: avDig(u, 0), stappen: dgSt(u * 60), waarom: `${u} − 12 = ${u - 12}.` }); return avN(`Wat zegt de digitale klok om <b>${dgU(u)}</b>?`, u, { w: 'zap', na: ':00', l: 2, som: `${u - 12}+12`, mis: avM(u, [[u - 12, 'kl-24'], [u - 2, 'kl-24']], 'kl-24'), waarom: `${u - 12} + 12 = ${u}.`, stappen: [[`Het is na de middag. Tel er <b>12</b> bij op.`], [`${u - 12} + 12 = <b>${u}</b>.`, avDig(u, 0)]] }); }
    const u = niv === 2 ? rnd(13, 23) : rnd(6, 23), x = niv === 2 ? kies([15, 30, 45, 0]) : rnd(0, 11) * 5, m = u * 60 + x, r = klN(m);
    if (niv === 2) return avK('Hoe zeg je deze tijd?', r, [[klN(m + 120), 'kl-24'], ...klFout(r)], { w: 'zap', kl: r, f: klT, vis: klD(m), som: `(${u}*60+${x})%720`, stappen: dgSt(m), waarom: `${u} − 12 = ${u - 12}. Het is ${klT(m)}.` });
    if (niv === 3) return { t: `Het is <b>${klT(m)}</b> ${klDeel(m)}. Wat staat er op de digitale klok?`, w: 'zap', kl: r, k: 'vak', vak: [{ l: 2, n: '<b>:</b>' }, { l: 2 }], a: [u, x], som: `${u};${x}`, mis: g => g[1] === x ? (x >= 20 && x <= 40 && (g[0] - u) % 12 === 1 ? 'kl-half' : (g[0] + 12 === u || g[0] - 12 === u || g[0] + 10 === u || g[0] + 2 === u) ? 'kl-24' : 'kl-uur') : g[1] === 60 - x ? 'kl-voor' : 'kl-uur', stappen: [[`${cap(klT(m))}: op de ronde klok is dat ${klS(r < 60 ? r + 720 : r)}.`, avKlokVis(r)], [u > 12 ? `Het is ${klDeel(m)}, dus tel er 12 uur bij op: ${u - 12} + 12 = <b>${u}</b>.` : `Het is ${klDeel(m)}, dus er komt niks bij.`, klD(m)]], waarom: `Het is ${klS(m)}.` };
    const l = shuffle([rnd(84, 140) * 5, rnd(150, 200) * 5, rnd(215, 280) * 5]).slice(0, 3), g = Math.max(...l), vr = Math.random() < .5, a = vr ? Math.min(...l) : g; return { t: `Welke tijd is het <b>${vr ? 'vroegst' : 'laatst'}</b> op de dag?`, w: 'blik', m: 'denk', k: 'kies', op: l.map((t, i) => ({ h: i === 1 ? klS(t) : `${klT(t)} ${klDeel(t)}`, v: t, mis: 'kl-24' })), a, som: `Math.${vr ? 'min' : 'max'}(${l.join(',')})`, waarom: `Alles op de digitale klok: ${l.map(klS).join(', ')}.`, stappen: [['Zet ze allemaal om naar de digitale klok.', avRij(...l.map(t => klD(t)))], [`Dan zie je het zo: <b>${klS(a)}</b>.`]] };
  },
  leguit: () => [
    { f: '18:00. De 1 is lucht. Dus het is 8 uur.', vis: avDig(18, 0), kies: [['Je moet er 12 afhalen. Het is 6 uur \'s avonds.', true, 'Zes uur! Etenstijd! Dus daarom was mijn bord om 8 uur al leeg.'], ['Klopt, 8 uur.', false, 'En 13:00 is dan 3 uur? En 10:00 is… 0 uur? Mijn hoofd draait. Rechtsom.'], ['Het is 18 uur in de ochtend.', false, 'Zo laat in de ochtend al! Dan mag ik zeker wel uitslapen?']] },
    { f: 'De digitale klok zegt 07:15. Het is dus kwart over zeven \'s avonds.', vis: avDig(7, 15), kies: [['Nee, \'s ochtends. \'s Avonds zou er 19:15 staan.', true, 'Dus ik kan gewoon naar school? Ik had mijn pyjama net aan.'], ['Ja, tijd om te slapen.', false, 'Welterusten! …Waarom is die maan zo geel en warm?'], ['Het is 7 minuten over 15.', false, 'Zit het uur dan achteraan? En wie zit er dan voorop?']] },
    { f: 'Voor op mijn wekker:', zin: 'Een dag heeft [] uur. Is het getal groter dan 12? Dan haal ik er [] af.', stukjes: ['24', '12'], extra: ['100', 'slagroom'], ja: '24 en 12. Slagroom haal ik er ook altijd af. Als eerste.' }
  ],
  async slot(a) { a.figuren(['mek', 'slaap'], ['blik', 'zweet']); await a.zeg('blik', 'zweet', 'Ik heb een kaartje. Voor de bus van <b>05:45</b>.'); await a.zeg('mek', 'slaap', 'Dat is kwart voor zes…'); await a.zeg('blik', 'sip', '…\'s ochtends. Duif? Schuif eens op.', { geluid: 'boing' }); }
};

/* =====================================================================
   KLOK 3. De taart in de oven: hoe lang duurt het? + kalender
   ===================================================================== */
const DAGEN = ['maandag', 'dinsdag', 'woensdag', 'donderdag', 'vrijdag', 'zaterdag', 'zondag'], MAANDEN = ['januari', 'februari', 'maart', 'april', 'mei', 'juni', 'juli', 'augustus', 'september', 'oktober', 'november', 'december'], MDAG = [31, 28, 31, 30, 31, 30, 31, 31, 30, 31, 30, 31];
const duSprong = (a, b, o = {}) => { const h = Math.ceil(a / 60) * 60, s = h > a && h < b ? [a, h, b] : [a, b]; if (b - h > 60 && h < b && b % 60) s.splice(s.length - 1, 0, Math.floor(b / 60) * 60); const u = [...new Set(s)]; return avSprongVis(u, { gelijk: 1, f: klS, lab: u.slice(1).map((x, i) => o.leeg ? '?' : duT(x - u[i])) }); };
const duT = n => n < 60 ? `${n} min` : n % 60 ? `${Math.floor(n / 60)} u ${n % 60} min` : `${n / 60} uur`;
const KLH3 = {
  id: 'kl3', titel: 'De taart in de oven', ico: '🎂', kan: 'Uitrekenen hoe lang iets duurt, en met de kalender werken.', decor: 'keuken', prijs: 'taart', prijsnaam: 'De niet-verbrande taart',
  async verhaal(a) {
    a.figuren(['koko', 'blij'], ['wela', 'blij']);
    await a.zeg('koko', 'blij', 'Wela is bijna jarig! Ik bak de allergrootste taart. Hij gaat om <b>15:40</b> de oven in.', { toon: avDig(15, 40) });
    await a.zeg('wela', 'wijs', 'En hij moet er <b>45 minuten</b> in, jongen. Niet meer, niet minder. Hoor je me?');
    await a.zeg('koko', 'zeker', 'Ja ja! 40 plus 45 is 85. Dus hij is klaar om… <b>15:85</b>.', { toon: avDig(15, 85) });
    await a.zeg('koko', 'denk', '…Het is nu 15:59. Zo meteen 15:60. Toch? …Huh? <b>16:00</b>? Waar zijn mijn minuten gebleven?!', { toon: avDig(16, 0), geluid: 'boing' });
    await a.zeg('koko', 'schrik', 'RUIK JIJ OOK IETS?!', { fx: 'rook', fxn: 60, geluid: 'donder', schud: 1, toon: '<span class="brem groot">🔥</span>' });
    await a.zeg('wela', 'lach', 'Rustig maar. We bakken een nieuwe. Maar eerst leren we <b>rekenen met tijd</b>.', { toon: '' });
  },
  async ontdek(a) {
    await a.doe('klok', { m: 220, stap: 5, dig: 1, pm: 1, wie: 'wela', vraag: 'Het is 15:40. Draai <b>45 minuten</b> verder. Hoe laat is de taart klaar?', goed: u => u.m === 265 ? true : ['wela', 'denk', u.m < 265 ? `Je bent nu ${u.m - 220 > 0 ? u.m - 220 : 0} minuten verder. Het moeten er 45 zijn.` : `Dat is ${u.m - 220} minuten verder. Een beetje terug!`] });
    await a.kies('koko', 'wow', '16:25! Wat gebeurde er toen de lange wijzer bovenaan was?', [['Het uur was vol. Er begon een nieuw uur bij 00.', true, ['koko', 'snap', '60 minuten is vol! Net als een doos eieren. Dan pak je een nieuwe doos.']], ['Niks bijzonders.', false, ['wela', 'denk', 'Kijk nog eens. Van 15:55 ging hij naar 16:<b>00</b>. Niet naar 15:60!']]]);
    await a.doe('sprong', { van: 940, naar: 985, spr: [20, 10, 5], f: klS, g: s => `${s} min`, wie: 'zap', m: 'idee', vraag: 'Nu met sprongen. Van <b>15:40</b> naar <b>16:25</b>. Spring eerst naar het hele uur!', goed: u => u.som === 45 });
    await a.zeg('zap', 'feral', 'Eerst 20 minuten naar 16:00. Dan nog 25. Samen <b>45 minuten</b>!', { toon: duSprong(940, 985) });
  },
  async kijk(a) {
    await a.zeg('wela', 'blij', 'Mijn feest begint om <b>14:30</b> en stopt om <b>17:15</b>. Hoe lang is dat?', { toon: avRij(avDig(14, 30), '→', avDig(17, 15)) });
    await a.zeg('wela', 'denk', 'Eerst naar het hele uur: 14:30 naar 15:00. Dat is <b>30 minuten</b>.', { toon: avSprongVis([870, 900, 1020, 1035], { gelijk: 1, f: klS, lab: ['30 min', '?', '?'] }), geluid: 'plop' });
    await a.zeg('wela', 'denk', 'Dan de hele uren: 15:00 naar 17:00. Dat is <b>2 uur</b>. En nog <b>15 minuten</b>.', { toon: duSprong(870, 1035), geluid: 'plop' });
    await a.zeg('wela', 'trots', '2 uur en 45 minuten feest! En dan ga ik in mijn stoel zitten en <b>zeg ik niks meer</b>.', { geluid: 'tover' });
    await a.zeg('wela', 'idee', 'En de kalender? Een week is <b>7 dagen</b>. Over 7 dagen is het precies dezelfde dag.', { toon: avS('7 dagen = 1 week<br>12 maanden = 1 jaar') });
    await a.kies('koko', 'denk', 'Vandaag is het dinsdag. Wela is over 9 dagen jarig. Welke dag is dat?', [['Donderdag', true, ['wela', 'hart', '7 dagen later is het weer dinsdag. En dan nog 2. Donderdag! Neem taart mee.']], ['Woensdag', false, ['wela', 'denk', 'Na 7 dagen is het weer dinsdag. Hoeveel dagen heb je dan nog over van de 9?']]]);
  },
  async samen(a) {
    await a.vraag(avNN('Van 9:50 tot 10:30. Hoe lang duurt dat?', [['9:50 → 10:00:', 10, 'min'], ['10:00 → 10:30:', 30, 'min'], ['samen:', 40, 'min']], { w: 'zap', vis: duSprong(590, 630, { leeg: 1 }), mis: g => g[2] === 80 ? 'kl-60' : 'kl-60', waarom: '10 + 30 = 40 minuten.' }));
    await a.vraag({ t: 'Een nieuwe taart gaat om <b>16:35</b> de oven in, <b>45 minuten</b> lang. Hoe laat moet hij eruit?', w: 'koko', m: 'zweet', k: 'vak', vak: [{ l: 2, n: '<b>:</b>' }, { l: 2 }], a: [17, 20], mis: () => 'kl-60', stappen: [['Tot 17:00 is het 25 minuten.', duSprong(995, 1040, { leeg: 1 })], ['Van de 45 zijn er dan nog 20 over: <b>17:20</b>.', duSprong(995, 1040)]], waarom: '25 minuten tot 17:00, en dan nog 20.' });
    await a.vraag(avK('Het is maart. Wela is over <b>5 maanden</b> jarig. Welke maand is dat?', 7, [[8, 'kl-dag'], [6, 'kl-dag'], [4, 'kl-dag']], { w: 'wela', f: i => MAANDEN[i], max: 3, waarom: 'april, mei, juni, juli, augustus: dat zijn er 5.' }));
    a.figuren(['koko', 'trots'], ['wela', 'hart']);
    await a.zeg('koko', 'trots', 'TING! 17:20! Precies goudbruin. Niks verbrand. Alleen mijn <b>snor</b>. Een beetje.', { geluid: 'feest', toon: '<span class="brem groot">🎂</span>', fx: 'vonk', fxn: 50 });
    await a.zeg('wela', 'hart', 'Prachtig, jongen. Hoeveel kaarsjes heb je erop gezet?');
    await a.zeg('koko', 'zweet', 'Eh… <b>ongeveer</b> genoeg.');
  },
  gen(niv) {
    if (niv <= 1) { const s = rnd(16, 38) * 30, d = kies([30, 60, 90, 120]), e = s + d; if (e >= 1440) return KLH3.gen(niv); return { t: `Het is <b>${klS(s)}</b>. ${kies(['De film', 'De voorstelling', 'Het feest', 'De les'])} duurt <b>${duT(d).replace(' u ', ' uur en ').replace('min', 'minuten')}</b>. Hoe laat is het klaar?`, w: 'wela', k: 'vak', vak: [{ l: 2, n: '<b>:</b>' }, { l: 2 }], a: [Math.floor(e / 60), e % 60], som: `Math.floor((${s}+${d})/60);(${s}+${d})%60`, mis: g => g[1] > 59 ? 'kl-60' : 'kl-uur', stappen: [[`Begin bij ${klS(s)}. Spring ${duT(d)} verder.`, duSprong(s, e)], [`Dan is het <b>${klS(e)}</b>.`]], waarom: `${klS(s)} plus ${duT(d)} is ${klS(e)}.` }; }
    if (niv === 2) { const s = rnd(8, 19) * 60 + rnd(5, 11) * 5, d = rnd(4, 11) * 5, e = s + d; if (Math.floor(s / 60) === Math.floor(e / 60)) return KLH3.gen(niv); const [t, w] = kies([['De taart gaat om # in de oven, @ lang. Hoe laat moet hij eruit?', 'koko'], ['Zap vertrekt om #. Hij rijdt @. Hoe laat komt hij aan?', 'zap'], ['De les begint om # en duurt @. Hoe laat is de les klaar?', 'slijm']]); return { t: t.replace('#', `<b>${klS(s)}</b>`).replace('@', `<b>${d} minuten</b>`), w, k: 'vak', vak: [{ l: 2, n: '<b>:</b>' }, { l: 2 }], a: [Math.floor(e / 60), e % 60], som: `Math.floor((${s}+${d})/60);(${s}+${d})%60`, mis: g => 'kl-60', stappen: [[`Tot ${klS(Math.ceil(s / 60) * 60)} is het ${60 - s % 60} minuten.`, duSprong(s, e, { leeg: 1 })], [`Van de ${d} zijn er dan nog ${d - 60 + s % 60} over: <b>${klS(e)}</b>.`, duSprong(s, e)]], waarom: `Een uur is vol bij 60 minuten.` }; }
    if (niv === 3) { const s = rnd(8, 19) * 60 + rnd(1, 11) * 5, d = rnd(5, 17) * 5, e = s + d; if (Math.floor(s / 60) === Math.floor(e / 60) || e >= 1440) return KLH3.gen(niv); const f = (Math.floor(e / 60) * 100 + e % 60) - (Math.floor(s / 60) * 100 + s % 60); return avN(`Van <b>${klS(s)}</b> tot <b>${klS(e)}</b>. Hoeveel minuten duurt dat?`, d, { w: 'zap', na: 'minuten', l: 3, som: `${e}-${s}`, mis: avM(d, [[f, 'kl-60']], 'kl-60'), stappen: [['Spring eerst naar het hele uur.', duSprong(s, e, { leeg: 1 })], [`Tel de sprongen op: <b>${d} minuten</b>.`, duSprong(s, e)]], waarom: `Van ${klS(s)} naar ${klS(e)} is ${d} minuten.` }); }
    const s = rnd(1, 4);
    if (s === 1) { const d = rnd(0, 6), n = rnd(8, 20); return avK(`Vandaag is het <b>${DAGEN[d]}</b>. Welke dag is het over <b>${n} dagen</b>?`, (d + n) % 7, [[(d + n + 6) % 7, 'kl-dag'], [(d + n + 1) % 7, 'kl-dag'], [(d + n + 3) % 7, 'kl-dag']], { w: 'wela', f: i => DAGEN[i], som: `(${d}+${n})%7`, waarom: `Na ${n - n % 7} dagen is het weer ${DAGEN[d]}. Dan nog ${n % 7}.`, stappen: [[`Haal de hele weken eraf. ${n - n % 7} dagen is ${(n - n % 7) / 7} ${n < 14 ? 'week' : 'weken'}. Dan is het weer ${DAGEN[d]}.`], [`Nog ${n % 7} ${n % 7 === 1 ? 'dag' : 'dagen'} verder: <b>${DAGEN[(d + n) % 7]}</b>.`]] }); }
    if (s === 2) { const m = rnd(0, 11); return avK(`Hoeveel dagen heeft <b>${MAANDEN[m]}</b>${m === 1 ? ' in een gewoon jaar' : ''}?`, MDAG[m], [[31, 'kl-dag'], [30, 'kl-dag'], [28, 'kl-dag'], [29, 'kl-dag']], { w: 'blik', max: 3, som: `new Date(2025,${m}+1,0).getDate()`, waarom: `${cap(MAANDEN[m])} heeft er ${MDAG[m]}.`, stappen: [['Tel op je knokkels: januari is een knokkel, februari een kuiltje, maart een knokkel… Bij juli begin je opnieuw met een knokkel.', '<div class="brem">✊✊</div>'], [`${cap(MAANDEN[m])} heeft <b>${MDAG[m]}</b> dagen.`]] }); }
    if (s === 3) { const [n, a, k, b] = kies([[rnd(2, 6), 'weken', 7, 'dagen'], [rnd(2, 5), 'uur', 60, 'minuten'], [rnd(2, 6), 'minuten', 60, 'seconden'], [rnd(2, 5), 'jaar', 12, 'maanden'], [2, 'dagen', 24, 'uur'], [rnd(2, 6), 'eeuwen', 100, 'jaar'], [rnd(2, 4), 'kwartalen', 3, 'maanden']]); return avN(`Hoeveel ${b} zijn <b>${n} ${a}</b>?`, n * k, { w: 'slijm', na: b, l: 4, som: `${n}*${k}`, mis: avM(n * k, [[n * 10, k === 60 ? 'kl-60' : 'kl-dag'], [n * 100, k === 60 ? 'kl-60' : 'kl-dag'], [n + k, 'ta-plus']], k === 60 ? 'kl-60' : 'kl-dag'), waarom: `${n} × ${k} = ${n * k}.`, stappen: [[`${{ weken: 'Een week is 7 dagen', uur: 'Een uur is 60 minuten', minuten: 'Een minuut is 60 seconden', jaar: 'Een jaar is 12 maanden', dagen: 'Een dag is 24 uur', eeuwen: 'Een eeuw is 100 jaar', kwartalen: 'Een kwartaal is 3 maanden' }[a]}.`], [`${n} × ${k} = <b>${n * k}</b>.`]] }); }
    const y = rnd(2021, 2060), ja = y % 4 === 0; return avKT(`Een schrikkeljaar kun je delen door 4. Is <b>${y}</b> een schrikkeljaar?`, ja ? 'Ja, dan heeft februari 29 dagen.' : 'Nee, dan heeft februari 28 dagen.', [[ja ? 'Nee, dan heeft februari 28 dagen.' : 'Ja, dan heeft februari 29 dagen.', 'kl-dag']], { w: 'wela', som: `new Date(${y},2,0).getDate()===29?'Ja, dan heeft februari 29 dagen.':'Nee, dan heeft februari 28 dagen.'`, waarom: `${y % 100} : 4 ${ja ? 'gaat precies' : 'gaat niet precies'}.`, stappen: [[`Kijk alleen naar de laatste twee cijfers: ${String(y % 100).padStart(2, '0')}.`], [`${y % 100} : 4 komt ${ja ? 'precies uit. <b>Schrikkeljaar!</b>' : 'niet precies uit. <b>Gewoon jaar.</b>'}`]] });
  },
  leguit: () => [
    { f: 'Het is 10:50. Over 20 minuten is het 10:70.', vis: avDig(10, 70), kies: [['Bij 60 is het uur vol. Het is dan 11:10.', true, '11:10! De minuten stroomden over de rand. Net als mijn badje.'], ['Klopt, 10:70.', false, 'Ik wacht nu al uren op 10:70. De klok weigert.'], ['Het is dan 12:10.', false, 'Zo laat al? Dan heb ik een uur geslapen zonder het te merken. Kan best.']] },
    { f: 'Over 7 dagen is het een heel andere dag. Want er zijn dan zó veel dagen voorbij!', kies: [['Een week heeft 7 dagen. Dan is het weer dezelfde dag.', true, 'Dus elke dag komt terug? Ook badderdag? Bah.'], ['Ja, 7 is veel.', false, 'Vandaag woensdag, volgende week… vrijdag? Mijn kalender begint te huilen.'], ['Na 5 dagen is het dezelfde dag.', false, 'Alleen de schooldagen dus. En waar laat ik dan het weekend?']] },
    { f: 'Voor op de ovendeur:', zin: 'Een uur is vol bij [] minuten. Spring eerst naar het hele [].', stukjes: ['60', 'uur'], extra: ['100', 'brood'], ja: 'Zestig en uur. Ik sprong eerst naar het hele brood. Dat was ook fijn.' }
  ],
  async slot(a) { a.figuren(['wela', 'lach'], ['koko', 'blij']); await a.zeg('koko', 'blij', 'Wela, hoe oud word je eigenlijk?'); await a.zeg('wela', 'cool', 'In een schrikkeljaar of in een gewoon jaar?'); await a.zeg('koko', 'denk', 'Eh… maakt dat uit?'); await a.zeg('wela', 'lach', 'Nee. Maar nu ben je <b>vergeten</b> wat je vroeg.', { geluid: 'boing' }); }
};
avontuur('rekenen/klok', { titel: 'Het klokavontuur', ico: '🕰️', gids: 'slijm', intro: 'Hallo… ik ben Juf Slijm. Ik ben <b>nooit</b> te laat. Ik vertrek gewoon… heel vroeg. Zal ik je leren… hoe laat het is?', h: [KLH1, KLH2, KLH3] });

/* =====================================================================
   METEN 1. De langste worm: lengte
   ===================================================================== */
const meR = [['km', 'm', 1000], ['m', 'cm', 100], ['m', 'dm', 10], ['cm', 'mm', 10], ['dm', 'cm', 10], ['m', 'mm', 1000]];
const meV = (a, x, k, r) => avM(a, [[x * k * 10, 'me-maat'], [x * k / 10, 'me-maat'], [x * k * 100, 'me-maat'], [x * k / 100, 'me-maat'], [x / k, 'me-richting'], [x, 'me-maat']], 'me-maat');
const MEH1 = {
  id: 'me1', titel: 'De langste worm', ico: '🪱', kan: 'Meten met een liniaal, en rekenen met km, m, cm en mm.', decor: 'bos', prijs: 'worm', prijsnaam: 'Willem de worm',
  async verhaal(a) {
    a.figuren(['blik', 'trots'], ['mek', 'blij']);
    await a.zeg('blik', 'trots', 'Welkom bij de <b>Grote Wormenrace</b>! Maar dan zonder rennen. De langste wint. Dit is mijn worm: Willem.', { toon: avLiniaalVis(4, 10) });
    await a.zeg('blik', 'zeker', 'Kijk maar op de liniaal: <b>TIEN centimeter</b>! Een wereldrecord!');
    await a.zeg('mek', 'denk', 'Mijn worm heet Sliert. Sliert is maar 8. Jammer, Sliert.', { toon: avLiniaalVis(0, 8, { kl: '#9BE0B0' }) });
    await a.zeg('knip', 'denk', 'Ho ho ho. Ik ben kleermaker. Ik meet de <b>hele dag</b>. Hier klopt iets niet. Leg ze eens onder elkaar?');
    await a.zeg('knip', 'wow', 'Zie je dat? Sliert is <b>langer</b>! Maar Blik zegt 10 en Mek zegt 8…', { toon: avLiniaalVis(4, 10) + avLiniaalVis(0, 8, { kl: '#9BE0B0' }), geluid: 'trom' });
    await a.zeg('blik', 'zweet', 'Willem… is misschien een beetje… opgeschoven.');
  },
  async ontdek(a) {
    await a.doe('liniaal', { len: 6, start: 4, max: 12, wie: 'knip', vraag: 'Schuif Willem zo dat je zijn lengte <b>meteen</b> kunt aflezen.', goed: u => u.p === 0 ? true : ['knip', 'denk', `Nu begint hij bij ${fmt(u.p)}. Waar moet een worm beginnen op een liniaal?`] });
    await a.zeg('knip', 'trots', '<b>6 centimeter!</b> Je begint bij de <b>nul</b>. Niet bij de 1, en zeker niet bij de 4.', { toon: avLiniaalVis(0, 6) });
    await a.kies('blik', 'denk', 'En als ik Willem niet wil storen, omdat hij slaapt? Hij ligt van 4 tot 10.', [['Dan doe je 10 − 4 = 6.', true, ['blik', 'snap', 'Eind min begin! Slaap zacht, Willem. Je bent precies lang genoeg voor mij.']], ['Dan is hij gewoon 10.', false, ['knip', 'denk', 'Tel de centimeters ónder hem maar. Het stuk van 0 tot 4 is leeg.']]]);
    await a.doe('volgorde', { items: [{ h: '1 mm', v: 1 }, { h: '1 cm', v: 2 }, { h: '1 m', v: 3 }, { h: '1 km', v: 4 }], los: 1, wie: 'knip', vraag: 'Van klein naar groot! Een zandkorrel, een vingernagel, een grote stap en een kwartier lopen. Welke maat hoort waar?', goed: u => u.rij.join() === '1,2,3,4' ? true : ['knip', 'denk', 'Bijna. Milli is het kleinste. Kilo is duizend keer een meter!'] });
  },
  async kijk(a) {
    await a.zeg('knip', 'blij', 'Nu de <b>maattrap</b>. Elke tree naar beneden is keer 10. Alleen de bovenste is een reuzentree.', { toon: meTrap(MEL, MELK) });
    await a.zeg('knip', 'denk', 'Een jurk van <b>2 meter</b>. Hoeveel centimeter? Van m naar cm zijn <b>twee treden</b>. Keer 10, keer 10. Dus keer 100.', { toon: meTrap(MEL, MELK, 'm', 'cm'), geluid: 'plop' });
    await a.zeg('knip', 'trots', '2 × 100 = <b>200 cm</b>. En klopt dat? Centimeters zijn klein, dus je hebt er <b>veel</b> nodig. Ja!', { toon: avS('2 m = 200 cm'), geluid: 'tover' });
    await a.zeg('knip', 'denk', 'En terug? 350 cm naar meters. De trap <b>op</b>. Dan deel ik door 100: 3 hele meters en nog 50 cm. Dat is <b>3,5 m</b>.', { toon: avS('350 cm = 3,5 m') });
    await a.kies('sok', 'zeker', 'Ik ben 15 meter lang!', [['Een sok is ongeveer 15 centimeter.', true, ['sok', 'oeps', 'Centimeter! O. Dan pas ik toch in de la.']], ['Kan best.', false, ['knip', 'schrik', '15 meter is zo hoog als een flat! Dan heb ik niet genoeg wol.']]]);
  },
  async samen(a) {
    await a.vraag(avN('Hoe lang is deze worm?', 5, { w: 'knip', na: 'cm', van: 3, len: 5, vis: avLiniaalVis(3, 8, { kl: '#7CC7F5' }), mis: avM(5, [[8, 'me-nul'], [6, 'me-nul']], 'me-nul'), waarom: '8 − 3 = 5.' }));
    await a.vraag(avNN('Loop de trap af.', [['3 m =', 300, 'cm'], ['4 cm =', 40, 'mm'], ['2 km =', 2000, 'm']], { w: 'knip', trap: meTrap(MEL, MELK), vis: meTrap(MEL, MELK), mis: () => 'me-maat', waarom: 'm → cm: ×100. cm → mm: ×10. km → m: ×1.000.' }));
    await a.vraag(avN('Knip maakt een sjaal van <b>1 m en 35 cm</b>. Hoeveel cm is dat?', 135, { w: 'knip', na: 'cm', trap: meTrap(MEL, MELK, 'm', 'cm'), mis: avM(135, [[36, 'me-maat'], [1035, 'me-maat'], [45, 'me-maat']], 'me-maat'), waarom: '100 + 35 = 135.' }));
    a.figuren(['mek', 'trots'], ['blik', 'sip']);
    await a.zeg('mek', 'trots', 'Sliert wint! Met <b>2 centimeter</b>! Hoera voor Sliert!', { geluid: 'feest', fx: 'vonk', fxn: 40, toon: avLiniaalVis(0, 8, { kl: '#9BE0B0' }) });
    await a.zeg('blik', 'hart', 'Willem krijgt de prijs voor <b>de liefste</b>. Die reik ik zelf uit. Aan Willem.');
    await a.zeg('knip', 'oeps', 'Mek? Sliert is een <b>spaghettisliert</b>.', { geluid: 'boing' });
  },
  gen(niv) {
    if (niv <= 1) { const van = Math.random() < .35 ? 0 : rnd(1, 5), len = rnd(2, 11 - van); return avN('Hoe lang is deze worm?', len, { w: 'knip', na: 'cm', van, len, vis: avLiniaalVis(van, van + len, { kl: kies(['#FF8FB8', '#9BE0B0', '#7CC7F5', '#FFC27A']) }), som: `${van + len}-${van}`, mis: avM(len, [[van ? van + len : null, 'me-nul'], [len + 1, 'me-nul']], 'me-nul'), waarom: `${van + len} − ${van} = ${len}.`, stappen: [[`Hij begint bij <b>${van}</b> en stopt bij <b>${van + len}</b>.`, avLiniaalVis(van, van + len)], [`${van + len} − ${van} = <b>${len} cm</b>.`]] }); }
    if (niv === 2) { const [g, k, f] = kies(meR), x = rnd(2, 9), tr = meTrap(MEL, MELK, g, k); if (Math.random() < .3) return avN(`${fmtBig(x * f)} ${k} = … ${g}`, x, { w: 'knip', na: g, l: 7, trap: tr, som: `${x * f}/${f}`, mis: avM(x, [[x * 10, 'me-maat'], [x * 100, 'me-maat'], [x * f * f, 'me-richting']], 'me-maat'), waarom: `${fmtBig(f)} ${k} is 1 ${g}.`, stappen: [[`Van ${k} naar ${g}: de trap op. Dus delen door ${fmtBig(f)}.`, tr], [`${fmtBig(x * f)} : ${fmtBig(f)} = <b>${x}</b>.`]] }); return avN(`<b>${x} ${g}</b> = … ${k}`, x * f, { w: 'knip', na: k, l: 6, trap: tr, som: `${x}*${f}`, mis: meV(x * f, x, f), waarom: `1 ${g} is ${fmtBig(f)} ${k}.`, stappen: [[`Van ${g} naar ${k}: de trap af. Dat is keer ${fmtBig(f)}.`, tr], [`${x} × ${fmtBig(f)} = <b>${fmtBig(x * f)} ${k}</b>.`]] }); }
    if (niv === 3) { const [g, k, f] = kies([meR[0], meR[1], meR[1], meR[3]]), x = rnd(1, 7), r = f === 1000 ? rnd(2, 19) * 50 : f === 100 ? kies([rnd(1, 9), rnd(11, 95)]) : rnd(1, 9), a = x * f + r, tr = meTrap(MEL, MELK, g, k); return avN(`<b>${x} ${g} en ${r} ${k}</b> = … ${k}`, a, { w: 'knip', na: k, l: 6, trap: tr, som: `${x}*${f}+${r}`, mis: avM(a, [[+(String(x) + r), 'me-maat'], [x + r, 'me-maat'], [x * f * 10 + r, 'me-maat'], [x * f / 10 + r, 'me-maat']], 'me-maat'), waarom: `${fmtBig(x * f)} + ${r} = ${fmtBig(a)}.`, stappen: [[`Eerst ${x} ${g}: dat is ${x} × ${fmtBig(f)} = <b>${fmtBig(x * f)} ${k}</b>.`, tr], [`Dan ${r} ${k} erbij: <b>${fmtBig(a)} ${k}</b>.`]] }); }
    if (Math.random() < .4) { const [d, g, f1, f2] = kies([['een deur', '2 meter', '2 centimeter', '20 meter'], ['een potlood', '18 centimeter', '18 meter', '18 millimeter'], ['een mier', '5 millimeter', '5 centimeter', '5 meter'], ['een bed', '2 meter', '20 centimeter', '2 kilometer'], ['een fiets', '170 centimeter', '17 centimeter', '170 meter'], ['een uur lopen', '5 kilometer', '5 meter', '500 kilometer'], ['een voetbalveld', '100 meter', '100 centimeter', '100 kilometer'], ['een muntje dik', '2 millimeter', '2 centimeter', '2 decimeter']]); return avKT(`Hoe lang is ${d} ongeveer?`, g, [[f1, 'me-maat'], [f2, 'me-maat']], { w: 'blik', m: 'denk', som: `'${g}'`, waarom: `${cap(d)}: ongeveer ${g}.`, stappen: [['Zie het voor je. Een millimeter: een puntje. Een centimeter: je vingernagel. Een meter: een grote stap.'], [`Dus <b>${g}</b>.`]] }); }
    const [g, k, f] = kies([meR[0], meR[1], meR[3]]), h = rnd(1, 8), d = rnd(1, 9), x = h + d / 10, tr = meTrap(MEL, MELK, g, k); return avN(`<b>${fmt(x)} ${g}</b> = … ${k}`, Math.round(x * f), { w: 'knip', na: k, l: 6, trap: tr, som: `Math.round(${x}*${f})`, mis: avM(Math.round(x * f), [[h * f + d, 'ko-tien'], [Math.round(x * 10), 'me-maat'], [Math.round(x * f * 10), 'me-maat'], [Math.round(x * f / 10), 'me-maat']], 'me-maat'), waarom: `${h} ${g} is ${fmtBig(h * f)} ${k}. En 0,${d} ${g} is ${fmtBig(d * f / 10)} ${k}.`, stappen: [[`${h} hele ${g}: <b>${fmtBig(h * f)} ${k}</b>.`, tr], [`0,${d} is ${d} tienden. Een tiende van ${fmtBig(f)} is ${fmtBig(f / 10)}. Dus ${d} × ${fmtBig(f / 10)} = <b>${fmtBig(d * f / 10)}</b>.`], [`Samen <b>${fmtBig(Math.round(x * f))} ${k}</b>.`]] });
  },
  leguit: () => [
    { f: 'Ik heb een draadje gemeten. Het begint bij 2 en stopt bij 7. Het is dus 7 lang.', vis: avLiniaalVis(2, 7, { gezicht: 0, kl: '#6C4CF0' }), kies: [['Het begint bij 2, dus 7 − 2 = 5 cm.', true, 'Vijf! Ik had de lucht ervoor meegeteld. Lucht is gratis, dus dat dacht ik.'], ['Klopt, 7.', false, 'En als ik het bij 20 laat beginnen, is het 25? Dan word ik draadjesmiljonair!'], ['Het is 9 cm.', false, '7 plus 2? Nu groeit het. Moet ik het water geven?']] },
    { f: '5 meter is 50 centimeter.', vis: meTrap(MEL, MELK, 'm', 'cm'), kies: [['Een meter is 100 cm. Dus 500 cm.', true, 'Twee treden! Ik sloeg er eentje over en viel op mijn hiel.'], ['Klopt.', false, 'Dan past een auto van 5 meter in mijn la van 50 centimeter? *DUW* …Hij past niet.'], ['Het is 5.000 cm.', false, 'Zo veel? Dan ben ik drie treden naar beneden gerold.']] },
    { f: 'Op het meetlint van Knip:', zin: 'Meten begint bij de []. En 1 kilometer is [] meter.', stukjes: ['nul', '1.000'], extra: ['deur', '12'], ja: 'Nul en duizend. Ik begon altijd bij de deur. Het tochtte.' }
  ],
  async slot(a) { a.figuren(['blik', 'hart'], ['knip', 'lach']); await a.zeg('blik', 'hart', 'Knip, kun je een sjaal maken voor Willem? Hij is 6 cm.'); await a.zeg('knip', 'lach', 'Voor een worm? Hij heeft geen nek!'); await a.zeg('blik', 'denk', '…Of hij is er één <b>helemaal</b>.', { geluid: 'boing' }); }
};

/* =====================================================================
   METEN 2. Mek en het gras: omtrek en oppervlakte
   ===================================================================== */
const oL = (A, B, c, d) => [[0, 0], [A - c, 0], [A - c, d], [A, d], [A, B], [0, B]];
const MEH2 = {
  id: 'me2', titel: 'Mek en het gras', ico: '🌱', kan: 'Omtrek (eromheen) en oppervlakte (erin) uitrekenen.', decor: 'bos', prijs: 'tuin', prijsnaam: 'Wela\'s tuin',
  async verhaal(a) {
    a.figuren(['wela', 'trots'], ['mek', 'hart']);
    await a.zeg('wela', 'trots', 'Eindelijk! Mijn nieuwe tuin. Vers gras. Zacht, groen, sappig…');
    await a.zeg('mek', 'hart', '*smak* Ga verder. Je zei "sappig".');
    await a.zeg('wela', 'boos', 'O nee. Jij niet. Ik laat een <b>hek</b> maken. Blik! Kom eens hier met je hamer.');
    await a.zeg('blik', 'zeker', 'Uw tuin is 5 bij 3. Dat is 5 keer 3… <b>15 meter</b> hek! Komt eraan!', { toon: avVorm(avRecht(5, 3), { eh: 'm' }) });
    await a.zeg('blik', 'zweet', 'Klaar! Eh… er zit nog een <b>gat</b> van een meter in. Hoe kan dat nou? 5 keer 3 is toch 15?', { geluid: 'boing' });
    await a.zeg('mek', 'feral', 'EEN GAT!', { geluid: 'trom', schud: 1, fx: 'kruim', fxn: 40, toon: '' });
    await a.zeg('wela', 'schrik', 'MIJN GRAS!');
  },
  async ontdek(a) {
    await a.doe('zijden', { pts: avRecht(5, 3), eh: 'm', wie: 'blik', m: 'zweet', vraag: 'Loop om de tuin heen. Tik op <b>alle</b> kanten. Hoeveel meter hek had ik moeten maken?', goed: u => u.som === 16 });
    await a.zeg('wela', 'idee', 'Zestien! Eromheen lopen, dat heet de <b>omtrek</b>. Dat is plus, plus, plus.', { toon: avS('5 + 3 + 5 + 3 = 16 m') });
    await a.doe('veld', { r: 1, k: 1, maxR: 5, maxK: 8, em: '🌱', wie: 'mek', m: 'hart', vraag: 'Nu mijn deel! Trek een grasveld van <b>5 breed en 3 hoog</b>. Hoeveel vakjes gras zijn dat? Ik vraag het voor een vriend.', goed: u => u.r * u.k === 15 && (u.r === 3 || u.r === 5) ? true : ['mek', 'denk', `Dit is ${u.k} breed en ${u.r} hoog. Het moet 5 bij 3 zijn.`] });
    await a.kies('wela', 'denk', 'Er passen 15 vakjes in. Hoe noemen we dat, wat erín past?', [['De oppervlakte.', true, ['wela', 'trots', 'Ja! Rijen keer hokjes. En we meten in <b>vierkante meters</b>: m². Tegeltjes van 1 bij 1.']], ['De omtrek.', false, ['blik', 'snap', 'Nee, die kwam ik net tegen toen ik erom<b>heen</b> liep. Dit is wat er ín zit.']]]);
  },
  async kijk(a) {
    const p = oL(6, 4, 2, 2);
    await a.zeg('wela', 'blij', 'De tuin van mijn buurvrouw heeft een rare hoek. Maar daar schrik ik niet van.', { toon: avVorm(p, {}) });
    await a.zeg('wela', 'denk', '<b>Omtrek</b>: ik loop een heel rondje. 4 + 2 + 2 + 2 + 6 + 4 = <b>20 meter</b>.', { toon: avVorm(p, { ruit: 0, kl: '#EAF8EC' }), geluid: 'plop' });
    await a.zeg('wela', 'denk', '<b>Oppervlakte</b>: ik knip hem in twee stukken. Links 4 bij 4, dat is 16. Rechts 2 bij 2, dat is 4.', { toon: avRij(avKol(avVorm(avRecht(4, 4), { c: 30 }), '4 × 4 = 16'), avKol(avVorm(avRecht(2, 2), { c: 30, kl: '#FFD27A' }), '2 × 2 = 4')), geluid: 'snij' });
    await a.zeg('wela', 'trots', '16 + 4 = <b>20 m²</b>.', { toon: avVorm(p, {}), geluid: 'tover' });
    await a.kies('blik', 'wow', '20 en 20! Dus omtrek en oppervlakte zijn altijd hetzelfde?', [['Nee, dat is hier toeval. Bij 5 bij 3 was het 16 en 15.', true, ['blik', 'oeps', 'O ja. Dat gat. Ik zie Mek er nog doorheen vliegen.']], ['Ja, altijd.', false, ['wela', 'denk', 'Denk eens aan mijn tuin: 16 meter hek, maar 15 vakjes gras.']]]);
  },
  async samen(a) {
    const p = avRecht(6, 2);
    await a.vraag(avNN('Een tuin van 6 bij 2 meter.', [['6 + 2 + 6 + 2 =', 16, 'm hek'], ['6 × 2 =', 12, 'm² gras']], { w: 'wela', pts: p, vis: avVorm(p, { eh: 'm' }), mis: g => g[0] === 12 || g[1] === 16 ? 'me-omopp' : g[0] === 8 ? 'me-twee' : 'telfout', waarom: 'Eromheen is 16. Erin is 12.' }));
    await a.vraag(avN('Er staan maar twee getallen bij. Wat is de <b>omtrek</b>?', 22, { w: 'blik', na: 'm', pts: avRecht(7, 4), wat: 'om', vis: avVorm(avRecht(7, 4), { ruit: 0, eh: 'm', maat: [0, 1] }), mis: avM(22, [[28, 'me-omopp'], [11, 'me-twee'], [18, 'me-twee'], [15, 'me-twee']], 'me-twee'), waarom: '7 + 4 + 7 + 4 = 22.' }));
    await a.vraag(avN('Knip legt tapijt in een kamer van <b>8 bij 5 meter</b>. Hoeveel m² tapijt heeft hij nodig?', 40, { w: 'knip', na: 'm²', pts: avRecht(8, 5), wat: 'opp', mis: avM(40, [[26, 'me-omopp'], [13, 'me-twee']], 'me-omopp'), waarom: 'Tapijt ligt erin: 8 × 5 = 40.' }));
    a.figuren(['wela', 'trots'], ['mek', 'sip']);
    await a.zeg('wela', 'trots', '16 meter hek. Helemaal dicht. Geen geit komt erin!', { toon: '<span class="brem groot">🌱</span>', geluid: 'feest' });
    await a.zeg('mek', 'sip', 'Eh… Wela? Ik zit er al <b>in</b>.');
    await a.zeg('wela', 'schrik', '…BLIK! MAAK HET WEER OPEN!', { geluid: 'boing', schud: 1 });
  },
  gen(niv) {
    const om = Math.random() < .5;
    if (niv <= 2) { const l = rnd(3, niv <= 1 ? 7 : 9), b = rnd(2, niv <= 1 ? 4 : 6), p = avRecht(l, b), a = om ? 2 * (l + b) : l * b; return avN(om ? 'Hoeveel meter hek past er omheen? (de <b>omtrek</b>)' : 'Hoeveel vakjes van 1 m² passen erin? (de <b>oppervlakte</b>)', a, { w: om ? 'blik' : 'mek', na: om ? 'm' : 'm²', l: 3, pts: p, wat: om ? 'om' : 'opp', vis: avVorm(p, niv <= 1 ? { ruit: om ? 0 : 1, eh: 'm' } : { ruit: 0, eh: 'm', maat: [0, 1] }), som: om ? `${l}+${b}+${l}+${b}` : `${l}*${b}`, mis: avM(a, [[om ? l * b : 2 * (l + b), 'me-omopp'], [l + b, om ? 'me-twee' : 'ta-plus'], [2 * l + b, 'me-twee'], [l + 2 * b, 'me-twee']], om ? 'me-twee' : 'me-omopp'), ab: [l, b], waarom: om ? `${l} + ${b} + ${l} + ${b} = ${a}.` : `${b} rijen van ${l}: ${a}.`, stappen: om ? [['Omtrek is eromheen. Alle vier de kanten!', avVorm(p, { ruit: 0, eh: 'm' })], [`${l} + ${b} + ${l} + ${b} = <b>${a} m</b>.`]] : [[`Oppervlakte is erin. ${b} rijen van ${l} vakjes.`, avVorm(p, {})], [`${l} × ${b} = <b>${a} m²</b>.`]] }); }
    if (niv === 3) { const A = rnd(4, 7), B = rnd(3, 5), c = rnd(1, A - 2), d = rnd(1, B - 1), p = oL(A, B, c, d), a = om ? 2 * (A + B) : A * B - c * d; return avN(om ? 'Een tuin met een hap eruit. Wat is de <b>omtrek</b>?' : 'Een tuin met een hap eruit. Wat is de <b>oppervlakte</b>?', a, { w: om ? 'wela' : 'mek', na: om ? 'm' : 'm²', l: 3, pts: p, wat: om ? 'om' : 'opp', vis: avVorm(p, { ruit: om ? 0 : 1, eh: 'm', c: 34 }), som: om ? `${A - c}+${d}+${c}+${B - d}+${A}+${B}` : `${A - c}*${B}+${c}*${B - d}`, mis: avM(a, [[om ? A * B - c * d : 2 * (A + B), 'me-omopp'], [A * B, om ? 'me-omopp' : 'me-twee'], [om ? A + B : null, 'me-twee'], [2 * (A + B) - d, 'me-twee'], [2 * (A + B) - c, 'me-twee']], om ? 'me-twee' : 'me-omopp'), waarom: om ? `${A - c} + ${d} + ${c} + ${B - d} + ${A} + ${B} = ${a}.` : `${A - c} × ${B} + ${c} × ${B - d} = ${a}.`, stappen: om ? [['Loop een heel rondje. Zes kanten!', avVorm(p, { ruit: 0, eh: 'm' })], [`${A - c} + ${d} + ${c} + ${B - d} + ${A} + ${B} = <b>${a} m</b>.`]] : [['Knip hem in twee rechthoeken.', avRij(avVorm(avRecht(A - c, B), { c: 28 }), avVorm(avRecht(c, B - d), { c: 28, kl: '#FFD27A' }))], [`${A - c} × ${B} = ${(A - c) * B}. En ${c} × ${B - d} = ${c * (B - d)}. Samen <b>${a} m²</b>.`]] }); }
    if (Math.random() < .35) { const l = rnd(4, 10), b = rnd(3, 9), o = l * b; return avN(`Een tapijt is <b>${o} m²</b>. Het is <b>${l} meter</b> lang. Hoe breed is het?`, b, { w: 'knip', na: 'm', som: `${o}/${l}`, mis: avM(b, [[o - l, 'mi-plus'], [o, 'me-omopp']], 'me-omopp'), waarom: `${l} × ${b} = ${o}.`, stappen: [[`Lengte keer breedte is de oppervlakte: ${l} × … = ${o}.`], [`${o} : ${l} = <b>${b} m</b>.`, avVorm(avRecht(l, b), { c: 24 })]] }); }
    const l = rnd(4, 12), b = rnd(3, 8), [t, w, o] = kies([[`Zap rijdt één rondje om een veld van ${l} bij ${b} meter. Hoeveel meter rijdt hij?`, 'zap', 1], [`Blik zet lampjes langs de hele rand van een dak van ${l} bij ${b} meter. Hoeveel meter lampjes?`, 'blik', 1], [`Knip naait een lint om een kleed van ${l} bij ${b} meter. Hoeveel meter lint?`, 'knip', 1], [`Tio Koko legt tegels van 1 m² op een plein van ${l} bij ${b} meter. Hoeveel tegels?`, 'koko', 0], [`Mek eet een grasveld van ${l} bij ${b} meter helemaal op. Hoeveel m² gras is dat?`, 'mek', 0], [`Juf Slijm verft een muur van ${l} bij ${b} meter. Hoeveel m² moet ze verven?`, 'slijm', 0]]), a = o ? 2 * (l + b) : l * b, p = avRecht(l, b); return avN(t, a, { w, na: o ? 'm' : 'm²', l: 3, pts: p, wat: o ? 'om' : 'opp', ab: [l, b], som: o ? `2*(${l}+${b})` : `${l}*${b}`, mis: avM(a, [[o ? l * b : 2 * (l + b), 'me-omopp'], [l + b, 'me-twee']], 'me-omopp'), waarom: o ? `Eromheen: ${l} + ${b} + ${l} + ${b} = ${a}.` : `Erin: ${l} × ${b} = ${a}.`, stappen: [[o ? 'Gaat het <b>eromheen</b> of <b>erin</b>? Eromheen! Dus omtrek.' : 'Gaat het <b>eromheen</b> of <b>erin</b>? Het hele vlak! Dus oppervlakte.', avVorm(p, { ruit: o ? 0 : 1, c: 22 })], [o ? `${l} + ${b} + ${l} + ${b} = <b>${a} m</b>.` : `${l} × ${b} = <b>${a} m²</b>.`]] });
  },
  leguit: () => [
    { f: 'Ik wil een lijstje om mijn tekening. 4 keer 3 is 12. Dus 12 cm lijst.', vis: avVorm(avRecht(4, 3), { ruit: 0, eh: 'cm' }), kies: [['Een lijst gaat eromheen. 4 + 3 + 4 + 3 = 14 cm.', true, 'Eromheen! Dat scheelt 2 cm. Anders valt mijn kunstwerk eruit. Het is een aardappel.'], ['Klopt, 12.', false, 'Er zit een gaatje in de hoek. Mijn aardappel rolt weg!'], ['Het is 7 cm.', false, 'Twee kanten maar? Dan is het geen lijst, maar een boemerang.']] },
    { f: 'Oppervlakte is altijd groter dan omtrek. Want vlakken zijn groot.', kies: [['Dat hoeft niet. Bij 5 bij 3 is de omtrek 16 en de oppervlakte 15.', true, 'Dus het hangt ervan af. Ik hou niet van "het hangt ervan af". Ik hang liever aan de waslijn.'], ['Ja, altijd.', false, 'Eén tegeltje: 1 vakje erin, maar 4 kanten eromheen. O. O jee. 4 is meer dan 1.'], ['Nee, juist altijd kleiner.', false, '10 bij 10: 40 eromheen, 100 erin. Dat is niet bepaald kleiner.']] },
    { f: 'Op een bordje in de tuin:', zin: 'De omtrek loop je [] de tuin heen. De oppervlakte is wat [] past.', stukjes: ['om', 'erin'], extra: ['door', 'lekker'], ja: 'Om en erin. Dat bordje is trouwens opgegeten. Door raad eens wie.' }
  ],
  async slot(a) { a.figuren(['mek', 'dans'], ['wela', 'lach']); await a.zeg('wela', 'lach', 'Weet je wat? Jij mag blijven. Maar je bent nu mijn <b>grasmaaier</b>.'); await a.zeg('mek', 'dans', 'Een BAAN! Ik krijg betaald om te eten! Dit is de mooiste dag van mijn leven!', { geluid: 'feest' }); await a.zeg('wela', 'cool', 'Ik zei niks over <b>betaald</b>.'); }
};

/* =====================================================================
   METEN 3. De soepramp: gewicht en inhoud
   ===================================================================== */
const inR = [['l', 'dl', 10], ['l', 'cl', 100], ['l', 'ml', 1000], ['dl', 'cl', 10], ['cl', 'ml', 10], ['dl', 'ml', 100]];
const inT = (g, k) => g === 'kg' ? meTrap(['kg', 'g'], [1000], 'kg', 'g') : meTrap(MEI, MEIK, g, k);
const MEH3 = {
  id: 'me3', titel: 'De soepramp', ico: '🍲', kan: 'Rekenen met kilo en gram, en met liter, dl, cl en ml.', decor: 'keuken', prijs: 'soep', prijsnaam: 'De perfecte soep',
  async verhaal(a) {
    a.figuren(['blik', 'hart'], ['koko', 'blij']);
    await a.zeg('blik', 'hart', 'Ik ga soep maken. Voor mij is soep… <b>familie</b>. Ik heb het recept van tante Tomaat.', { toon: '<div class="av-kaart">Tomatensoep<br>• 1 liter water<br>• 500 gram tomaten<br>• 5 ml zout</div>' });
    await a.zeg('koko', 'blij', 'Mooi recept! Eén theelepeltje zout. 5 ml. Dat is bijna niks.');
    await a.zeg('blik', 'zeker', 'Vijf… em… el. M-L. Dat betekent vast: <b>Mega Liter</b>.');
    await a.zeg('koko', 'schrik', 'Blik. Wat doe je met die <b>vijf emmers</b> zout?', { geluid: 'trom' });
    await a.zeg('blik', 'trots', 'Gewoon het recept volgen!', { geluid: 'donder', schud: 1, fx: 'water', fxn: 90, toon: '<span class="brem groot">🧂🌊</span>' });
    await a.zeg('mek', 'gek', 'Ik proefde één hapje. Nu smaakt mijn <b>tong</b> naar zee.', { toon: '' });
  },
  async ontdek(a) {
    await a.doe('maat', { doel: 1000, max: 1000, schep: [{ h: '1 dl', w: 100 }, { h: '1 cl', w: 10 }], str: 10, labels: x => x === 1000 ? '1 l' : x / 100 + ' dl', wie: 'koko', vraag: 'Vul de beker tot precies <b>1 liter</b>. Hoeveel dl heb je nodig?', over: 'Hij loopt <b>over</b>! De beker is al vol.', goed: u => u.w === 1000 ? true : ['koko', 'denk', `Er zit nu ${fmt(u.w / 100)} dl in. Vul door tot 1 liter.`] });
    await a.zeg('koko', 'idee', '10 dl is 1 liter. Een <b>dl</b> is een klein glaasje. Een <b>cl</b> is een slokje. Een <b>ml</b> is een paar druppels.', { toon: meTrap(MEI, MEIK) });
    await a.doe('maat', { soort: 'weeg', doel: 1000, max: 2000, ding: '🍍', schep: [{ h: '500 g', w: 500 }, { h: '200 g', w: 200 }, { h: '100 g', w: 100 }], wie: 'koko', vraag: 'Deze ananas weegt <b>1 kilo</b>. Maak de weegschaal recht met gewichtjes.', over: 'Ho! Dat is veel te zwaar.', goed: u => u.w === 1000 ? true : ['koko', 'denk', u.w < 1000 ? `Er ligt ${u.w} gram. De ananas is nog zwaarder!` : `Er ligt ${fmtBig(u.w)} gram. Nu is jouw kant te zwaar.`] });
    await a.kies('blik', 'snap', 'Hoeveel gram gaat er dus in een kilo?', [['1.000 gram', true, ['blik', 'wow', '<b>Kilo</b> is duizend! Kilometer, kilogram… Het is gewoon familie van elkaar. Net als blikken.']], ['100 gram', false, ['koko', 'denk', 'Kijk op de weegschaal. 500 en nog eens 500. Dat is…?']]]);
  },
  async kijk(a) {
    await a.zeg('koko', 'blij', 'Een liter limonade. Hoeveel <b>cl</b> is dat? Ik pak de trap.', { toon: meTrap(MEI, MEIK) });
    await a.zeg('koko', 'denk', 'Van l naar cl: twee treden. Keer 10, keer 10. Dus <b>100 cl</b>.', { toon: meTrap(MEI, MEIK, 'l', 'cl'), geluid: 'plop' });
    await a.zeg('koko', 'denk', 'En een halve liter? Dat is de helft: 50 cl. Of 5 dl. Of 500 ml. Allemaal <b>evenveel</b>!', { toon: avRij(avKol(avBeker(500, 1000, { str: 10, lab: x => x / 100 + ' dl' }), '½ liter'), avS('5 dl<br>50 cl<br>500 ml')), geluid: 'tover' });
    await a.kies('mek', 'denk', 'Wat is zwaarder: een kilo veren of een kilo stenen?', [['Even zwaar. Allebei een kilo!', true, ['mek', 'wow', 'Maar… stenen… veren… O. OOOH. Een kilo is een kilo! Mijn hoofd is er nu ook eentje.']], ['De stenen.', false, ['koko', 'lach', 'Iedereen trapt erin! Lees nog eens: allebei één <b>kilo</b>. Het is alleen een grotere berg veren.']]]);
  },
  async samen(a) {
    await a.vraag(avN('Hoeveel dl zit erin?', 7, { w: 'koko', na: 'dl', vis: avBeker(700, 1000, { str: 10, lab: x => x === 1000 ? '1 l' : x / 100 + '' }), mis: avM(7, [[70, 'me-maat'], [700, 'me-maat'], [5, 'gf-streep']], 'gf-streep'), waarom: 'Tel de streepjes boven de 5: nog 2.' }));
    await a.vraag(avNN('Loop de trap af.', [['3 kg =', 3000, 'g'], ['2 l =', 20, 'dl'], ['4 dl =', 40, 'cl']], { w: 'koko', trap: meTrap(MEI, MEIK), vis: meTrap(MEI, MEIK), mis: () => 'me-maat', waarom: 'kg → g: ×1.000. l → dl: ×10. dl → cl: ×10.' }));
    await a.vraag(avN('Een pak weegt <b>1 kg en 250 g</b>. Hoeveel gram is dat?', 1250, { w: 'blik', na: 'g', trap: inT('kg', 'g'), mis: avM(1250, [[251, 'me-maat'], [350, 'me-maat'], [10250, 'me-maat']], 'me-maat'), waarom: '1.000 + 250.' }));
    a.figuren(['blik', 'trots'], ['mek', 'zweet']);
    await a.zeg('blik', 'trots', 'Nieuwe soep! <b>5 milliliter</b> zout. Eén theelepeltje. Proef maar, Mek.', { toon: '<span class="brem groot">🍲</span>', geluid: 'feest' });
    await a.zeg('mek', 'hart', '…Dit is het lekkerste wat ik ooit heb gegeten. En ik heb een <b>deurmat</b> gegeten.');
    await a.zeg('blik', 'hart', 'Tante Tomaat zou trots zijn. *snif*');
  },
  gen(niv) {
    if (niv <= 1) { const n = rnd(1, 10); if (Math.random() < .5) return avN('Hoeveel dl zit er in de beker?', n, { w: 'koko', na: 'dl', vis: avBeker(n * 100, 1000, { str: 10, lab: x => x / 100 + '', kl: kies(['#7CC7F5', '#FFB25B', '#FF9CC1']) }), som: `${n * 100}/100`, mis: avM(n, [[n * 10, 'me-maat'], [n * 100, 'me-maat']], 'gf-streep'), waarom: `Het staat bij ${n}.`, stappen: [['Kijk tot welk streepje het komt. Elk streepje is 1 dl.', avBeker(n * 100, 1000, { str: 10, lab: x => x / 100 + '' })], [`Het is <b>${n} dl</b>.`]] }); const [d, g, f1, f2] = kies([['een appel', '150 gram', '150 kilo', '1 gram'], ['een kat', '4 kilo', '4 gram', '400 kilo'], ['een glas water', '2 dl', '2 liter', '2 ml'], ['een emmer water', '10 liter', '10 ml', '10 cl'], ['een pak melk', '1 liter', '1 dl', '1 ml'], ['een brief', '20 gram', '20 kilo', '2 kilo'], ['een theelepel siroop', '5 ml', '5 liter', '5 dl'], ['een volle schooltas', '5 kilo', '5 gram', '500 kilo'], ['een bad vol water', '150 liter', '150 ml', '15 dl']]); return avKT(`Wat past het best bij <b>${d}</b>?`, g, [[f1, 'me-maat'], [f2, 'me-maat']], { w: 'blik', m: 'denk', som: `'${g}'`, waarom: `${cap(d)}: ongeveer ${g}.`, stappen: [['Denk aan een pak melk: dat is 1 liter en weegt ongeveer 1 kilo. Is dit meer of minder?'], [`Dus <b>${g}</b>.`]] }); }
    const alle = [['kg', 'g', 1000], ['kg', 'g', 1000], ...inR];
    if (niv === 2) { const [g, k, f] = kies(alle), x = rnd(2, 9); return avN(`<b>${x} ${g}</b> = … ${k}`, x * f, { w: 'koko', na: k, l: 6, trap: inT(g, k), som: `${x}*${f}`, mis: meV(x * f, x, f), waarom: `1 ${g} is ${fmtBig(f)} ${k}.`, stappen: [[`1 ${g} is <b>${fmtBig(f)} ${k}</b>.`, inT(g, k)], [`${x} × ${fmtBig(f)} = <b>${fmtBig(x * f)} ${k}</b>.`]] }); }
    if (niv === 3) { const [g, k, f] = kies([['kg', 'g', 1000], ['kg', 'g', 1000], inR[0], inR[1], inR[2]]), x = rnd(1, 6), r = f === 1000 ? rnd(1, 19) * 50 : f === 100 ? rnd(2, 19) * 5 : rnd(1, 9), a = x * f + r; if (Math.random() < .3) { const [t, v] = kies([['een halve kilo', 500], ['een kwart kilo', 250], ['drie kwart kilo', 750], ['anderhalve kilo', 1500], ['twee en een halve kilo', 2500]]); return avN(`Hoeveel gram is <b>${t}</b>?`, v, { w: 'koko', na: 'g', l: 6, trap: inT('kg', 'g'), som: `1000*${v / 1000}`, mis: avM(v, [[v / 10, 'me-maat'], [v * 10, 'me-maat']], 'me-maat'), waarom: 'Een hele kilo is 1.000 gram.', stappen: [['Een hele kilo is <b>1.000 gram</b>. Een halve is 500. Een kwart is 250.'], [`Dus <b>${fmtBig(v)} gram</b>.`]] }); } return avN(`<b>${x} ${g} en ${r} ${k}</b> = … ${k}`, a, { w: 'koko', na: k, l: 6, trap: inT(g, k), som: `${x}*${f}+${r}`, mis: avM(a, [[+(String(x) + r), 'me-maat'], [x + r, 'me-maat'], [x * f * 10 + r, 'me-maat'], [x * f / 10 + r, 'me-maat']], 'me-maat'), waarom: `${fmtBig(x * f)} + ${r} = ${fmtBig(a)}.`, stappen: [[`${x} ${g} is <b>${fmtBig(x * f)} ${k}</b>.`, inT(g, k)], [`${r} erbij: <b>${fmtBig(a)} ${k}</b>.`]] }); }
    const s = rnd(1, 3);
    if (s === 1) { const [ml, gl] = kies([[1000, 200], [1000, 250], [1500, 250], [2000, 250], [2000, 200], [1000, 100], [1500, 300], [3000, 250], [3000, 500]]); return avN(`Een kan limonade van <b>${fmt(ml / 1000)} liter</b>. In een glas past <b>${gl} ml</b>. Hoeveel glazen kun je vullen?`, ml / gl, { w: 'mek', na: 'glazen', som: `${ml}/${gl}`, mis: avM(ml / gl, [[ml / gl * 10, 'me-maat'], [ml / gl / 10, 'me-maat']], 'me-maat'), waarom: `${fmtBig(ml)} : ${gl} = ${ml / gl}.`, stappen: [[`Maak eerst alles <b>ml</b>: ${fmt(ml / 1000)} liter is ${fmtBig(ml)} ml.`, inT('l', 'ml')], [`Hoe vaak past ${gl} in ${fmtBig(ml)}? <b>${ml / gl} keer</b>.`]] }); }
    if (s === 2) { const h = rnd(1, 5), d = rnd(1, 9), x = h + d / 10, [g, k, f] = kies([['kg', 'g', 1000], inR[0], inR[1], inR[2]]), a = Math.round(x * f); return avN(`<b>${fmt(x)} ${g}</b> = … ${k}`, a, { w: 'koko', na: k, l: 6, trap: inT(g, k), som: `Math.round(${x}*${f})`, mis: avM(a, [[f > 10 ? h * f + d : null, 'ko-tien'], [a * 10, 'me-maat'], [a / 10, 'me-maat'], [a / 100, 'me-maat']], 'me-maat'), waarom: `${h} ${g} is ${fmtBig(h * f)}. En 0,${d} is ${fmtBig(d * f / 10)}.`, stappen: [[`${h} hele ${g}: ${fmtBig(h * f)} ${k}.`, inT(g, k)], [`0,${d} ${g}: ${d} tienden van ${fmtBig(f)} is ${fmtBig(d * f / 10)}. Samen <b>${fmtBig(a)} ${k}</b>.`]] }); }
    const d = kies([[[1500, '1,5 kg'], [1050, '1.050 g'], [950, '950 g']], [[2000, '2 kg'], [2100, '2.100 g'], [1900, '1 kg en 900 g']], [[800, '8 dl'], [750, '75 cl'], [500, 'een halve liter']], [[250, '25 cl'], [200, '2 dl'], [300, '300 ml']], [[1200, '1,2 liter'], [1100, '11 dl'], [1000, '100 cl']]]), m = Math.max(...d.map(x => x[0])); return { t: 'Wat is het <b>meest</b>?', w: 'mek', m: 'hart', k: 'kies', op: shuffle(d).map(([v, h]) => ({ h, v, mis: 'me-maat' })), a: m, som: `Math.max(${d.map(x => x[0]).join(',')})`, waarom: 'Maak overal dezelfde maat van.', stappen: [[`Zet alles om naar ${d === d && /g/.test(d[1][1]) && !/l/.test(d[1][1]) ? 'gram' : 'ml'}: ${d.map(([v, h]) => `${h} = ${fmtBig(v)}`).join(' &nbsp; ')}.`], [`Het meest is <b>${d.find(x => x[0] === m)[1]}</b>.`]] };
  },
  leguit: () => [
    { f: '2 kilo is 200 gram. Lekker makkelijk, twee nulletjes erachter.', vis: inT('kg', 'g'), kies: [['Een kilo is 1.000 gram. Dus 2.000 gram.', true, 'Kilo is duizend! Drie nulletjes. Ze passen net op mijn teen.'], ['Klopt, 200.', false, 'Mooi, dan is mijn baby-olifant van 90 kilo maar 9.000 gram. Ik til hem wel ev— AU.'], ['Het is 20 gram.', false, 'Zo licht? Dat is een brief. Ik wou 2 kilo aardbeien.']] },
    { f: '30 cl is meer dan 4 dl. Want 30 is meer dan 4!', vis: meTrap(MEI, MEIK, 'dl', 'cl'), kies: [['4 dl is 40 cl. Dus 4 dl is meer.', true, 'Eerst dezelfde maat maken! Anders vergelijk ik appels met… slokjes.'], ['Ja, 30 is meer.', false, 'En 100 centen is meer dan 2 euro? Wacht. Hier ben ik eerder ingetrapt.'], ['Ze zijn gelijk.', false, 'Zelfs mijn tong proeft verschil. En die is van stof.']] },
    { f: 'Op het zoutvaatje:', zin: 'In een liter gaan [] dl. In een kilo gaan [] gram.', stukjes: ['10', '1.000'], extra: ['3', 'zilte'], ja: 'Tien en duizend. En ml is géén megaliter. Zeg dat vooral tegen Blik.' }
  ],
  async slot(a) { a.figuren(['mek', 'blij'], ['blik', 'schrik']); await a.zeg('mek', 'blij', 'Blik, je moet vaker koken! Mag ik nog een kom?'); await a.zeg('blik', 'trots', 'Tuurlijk! Hoeveel wil je?'); await a.zeg('mek', 'cool', 'Vijf <b>megaliter</b>.', { geluid: 'boing' }); }
};
avontuur('rekenen/meten', { titel: 'Het meetavontuur', ico: '📏', gids: 'knip', intro: 'Knip knip! Ik ben Knip. Ik meet alles <b>twee keer</b> en knip één keer. Behalve op maandag. Ga je mee meten?', h: [MEH1, MEH2, MEH3] });

/* =====================================================================
   GRAFIEKEN. De grote toetjesstrijd
   ===================================================================== */
const gfZet = (n, st, half) => { const l = new Set(); while (l.size < n) l.add(rnd(1, 9) * (half ? st / 2 : st)); return [...l]; };
const GFL = [['Welk toetje kozen ze?', ['ijs', 'vla', 'taart', 'fruit'], 'kinderen', 'mek'], ['Medailles van Blik', ['ma', 'di', 'wo', 'do'], 'medailles', 'blik'], ['Verkochte kokosnoten', ['ma', 'di', 'wo', 'do'], 'kokosnoten', 'koko'], ['Rondjes van Zap', ['do', 'vr', 'za', 'zo'], 'rondjes', 'zap'], ['Boeken geleend', ['jan', 'feb', 'mrt', 'apr'], 'boeken', 'slijm']];
const GFH1 = {
  id: 'gf1', titel: 'De grote toetjesstrijd', ico: '📊', kan: 'Tabellen en grafieken lezen, en er zelf een maken.', decor: 'markt', prijs: 'staven', prijsnaam: 'De gouden grafiek',
  async verhaal(a) {
    a.figuren(['mek', 'feral'], ['blik', 'boos']);
    await a.zeg('mek', 'feral', 'IJS is het lekkerste toetje!');
    await a.zeg('blik', 'boos', 'Niet! <b>VLA</b>! Vla is soep, maar dan voor feestdagen!');
    await a.zeg('zap', 'zweet', 'Ze doen dit al <b>drie dagen</b>. Ik slaap niet meer.');
    await a.zeg('knal', 'idee', 'KNAL! Waarom vragen we het niet aan de <b>hele school</b>? Iedereen mag stemmen!', { geluid: 'trom' });
    await a.zeg('knal', 'zweet', 'Zo. Alle briefjes zijn binnen. Eh… wie kan hier wijs uit?', { toon: '<div class="av-kaart">ijs vla ijs taart ijs fruit vla ijs taart ijs vla ijs vla fruit ijs taart vla ijs vla taart</div>' });
    await a.zeg('slijm', 'wijs', 'Dit is geen antwoord… dit is een <b>rommeltje</b>. We maken er een <b>tabel</b> van. En dan een <b>grafiek</b>.');
  },
  async ontdek(a) {
    await a.zeg('slijm', 'wijs', 'Ik heb geteld. In een <b>tabel</b> staat alles netjes op een rij.', { toon: tableHTML(['toetje', 'stemmen'], [['ijs', 8], ['vla', 6], ['taart', 4], ['fruit', 2]]) });
    await a.doe('staaf', { lab: ['ijs', 'vla', 'taart', 'fruit'], max: 10, stap: 1, streep: 2, wie: 'slijm', vraag: 'Trek de staven omhoog: <b>ijs 8, vla 6, taart 4, fruit 2</b>.', goed: u => u.w.join() === '8,6,4,2' ? true : ['slijm', 'denk', `Nu staat er: ijs ${u.w[0]}, vla ${u.w[1]}, taart ${u.w[2]}, fruit ${u.w[3]}. Het moet 8, 6, 4, 2 zijn.`] });
    await a.kies('blik', 'denk', 'Waarom is dit handiger dan die berg briefjes?', [['Je ziet in één keer wat het meest is.', true, ['blik', 'sip', 'Dat klopt. Ik zie in één keer dat ik verlies. Dankjewel, grafiek.']], ['Omdat er kleurtjes in zitten.', false, ['slijm', 'lach', 'Kleurtjes zijn fijn. Maar kijk eens hoe snel je de winnaar ziet!']]]);
  },
  async kijk(a) {
    const c = (o) => barChart(['ijs', 'vla', 'taart', 'fruit'], [40, 25, 30, 15], { max: 50, step: 10, ...o });
    await a.zeg('knal', 'blij', 'Nu stemt het <b>hele dorp</b>! Let op, hier zit een valkuil in.', { toon: c() });
    await a.zeg('knal', 'denk', 'Ik kijk eerst naar de getallen <b>links</b>. Ze gaan met <b>10</b> omhoog. Niet met 1!');
    await a.zeg('knal', 'denk', 'Vla stopt <b>tussen</b> 20 en 30. Precies in het midden. Dus 25.', { geluid: 'plop' });
    await a.zeg('knal', 'trots', 'En hoeveel stemmen heeft ijs <b>meer</b> dan vla? 40 − 25 = <b>15</b>.', { geluid: 'tover' });
    await a.kies('gum', 'zeker', 'Ik heb een grafiek waarin <b>gum</b> wint! Ik heb gewoon de getallen aan de zijkant… weggegumd.', [['Zonder getallen weet je niet hoeveel het is.', true, ['gum', 'boos', 'Grrr. Dit kind is te slim. Ik ga huilen in mijn etui.']], ['Wow, gum wint!', false, ['slijm', 'denk', 'Een hoge staaf zonder getallen… zegt niks. Misschien is hij wel 1 stem hoog.']]]);
  },
  async samen(a) {
    const c = barChart(['ijs', 'vla', 'taart', 'fruit'], [16, 12, 7, 10], { max: 20, step: 2 });
    await a.vraag(avN('Hoeveel kinderen kozen <b>vla</b>?', 12, { w: 'slijm', vis: c, st: 2, mis: avM(12, [[16, 'gf-vraag'], [6, 'gf-streep'], [10, 'gf-vraag']], 'gf-streep'), waarom: 'De staaf stopt bij 12.' }));
    await a.vraag(avN('En hoeveel kozen <b>taart</b>? Kijk goed waar hij stopt.', 7, { w: 'knal', vis: c, st: 2, mis: avM(7, [[6, 'gf-streep'], [8, 'gf-streep']], 'gf-streep'), waarom: 'Tussen 6 en 8: dus 7.' }));
    await a.vraag(avN('Hoeveel <b>meer</b> kinderen kozen ijs dan fruit?', 6, { w: 'mek', vis: c, st: 2, mis: avM(6, [[16, 'gf-vraag'], [26, 'gf-vraag'], [10, 'gf-vraag']], 'gf-vraag'), waarom: '16 − 10 = 6.' }));
    a.figuren(['mek', 'dans'], ['blik', 'sip']);
    await a.zeg('mek', 'dans', 'IJS WINT! IJS WINT! De grafiek heeft gesproken!', { geluid: 'feest', fx: 'feest', fxn: 60 });
    await a.zeg('koko', 'idee', 'Blik, niet verdrietig zijn. Proef dit eens. <b>IJs met vla</b>.', { toon: '<span class="brem groot">🍨</span>' });
    await a.zeg('blik', 'hart', '…Drie dagen ruzie. Voor <b>niks</b>.');
  },
  gen(niv) {
    const [kop, lab, eh, w] = kies(GFL), h = `<small>${kop}</small>`;
    if (niv <= 1) { const st = kies([1, 2, 5]), v = gfZet(4, st), i = rnd(0, 3), c = barChart(lab, v, { max: 10 * st, step: st }); return avN(`Hoeveel ${eh} zie je bij <b>${lab[i]}</b>?`, v[i], { w, st, vis: h + c, som: `[${v}][${i}]`, mis: avM(v[i], [...v.filter((_, j) => j !== i).map(x => [x, 'gf-vraag']), [v[i] / st, 'gf-streep']], 'gf-streep'), waarom: `De staaf bij ${lab[i]} stopt bij ${v[i]}.`, stappen: [[`Zoek <b>${lab[i]}</b> onderaan. Ga naar de bovenkant van de staaf.`, c], [`Schuif naar links: <b>${v[i]}</b>.`]] }); }
    if (niv === 2) { const st = kies([10, 20, 2]), v = gfZet(4, st, 1), i = rnd(0, 3), c = barChart(lab, v, { max: st * 5, step: st }); if (Math.random() < .4) { const m = Math.random() < .5, a = m ? Math.max(...v) : Math.min(...v), j = v.indexOf(a); return { t: `Waar zie je de <b>${m ? 'meeste' : 'minste'}</b> ${eh}?`, w, st, k: 'kies', vis: h + c, op: lab.map((l, k) => ({ h: l, v: k, mis: 'gf-streep' })), a: j, som: `[${v}].indexOf(Math.${m ? 'max' : 'min'}(${v}))`, waarom: `De ${m ? 'hoogste' : 'laagste'} staaf is ${lab[j]}.`, stappen: [[`Zoek de <b>${m ? 'hoogste' : 'laagste'}</b> staaf.`, c], [`Dat is <b>${lab[j]}</b>.`]] }; } return avN(`Hoeveel ${eh} zie je bij <b>${lab[i]}</b>?`, v[i], { w, st, l: 3, vis: h + c, som: `[${v}][${i}]`, mis: avM(v[i], v.filter((_, j) => j !== i).map(x => [x, 'gf-vraag']), 'gf-streep'), waarom: `De staaf stopt bij ${v[i]}.`, stappen: [[`Elke lijn is ${st} meer. ${v[i] % st ? 'Deze staaf stopt precies <b>tussen</b> twee lijnen.' : 'Deze staaf stopt op een lijn.'}`, c], [`Dus <b>${v[i]}</b>.`]] }); }
    if (niv === 3) { const st = kies([5, 10]), v = gfZet(4, st), [i, j] = shuffle([0, 1, 2, 3]), hg = v[i] > v[j] ? i : j, lg = hg === i ? j : i, pl = Math.random() < .5, a = pl ? v[i] + v[j] : v[hg] - v[lg], tab = Math.random() < .4, c = tab ? tableHTML([kop.split(' ')[0] === 'Welk' ? 'toetje' : 'wanneer', eh], lab.map((l, k) => [l, v[k]])) : barChart(lab, v, { max: 10 * st, step: st }); return avN(pl ? `Hoeveel ${eh} zijn <b>${lab[i]}</b> en <b>${lab[j]}</b> samen?` : `Hoeveel ${eh} <b>meer</b> zie je bij ${lab[hg]} dan bij ${lab[lg]}?`, a, { w, st, l: 4, vis: h + c, som: pl ? `${v[i]}+${v[j]}` : `${v[hg]}-${v[lg]}`, mis: avM(a, [[pl ? Math.abs(v[i] - v[j]) : v[i] + v[j], 'gf-vraag'], [v[i], 'gf-vraag'], [v[j], 'gf-vraag']], 'gf-streep'), waarom: pl ? `${v[i]} + ${v[j]} = ${a}.` : `${v[hg]} − ${v[lg]} = ${a}.`, stappen: [[`Lees eerst allebei af: ${lab[i]} is ${v[i]}, ${lab[j]} is ${v[j]}.`, c], [pl ? `Samen: ${v[i]} + ${v[j]} = <b>${a}</b>.` : `Verschil: ${v[hg]} − ${v[lg]} = <b>${a}</b>.`]] }); }
    const t = ['8u', '10u', '12u', '14u', '16u'], v = [rnd(4, 9) * 2]; for (let i = 1; i < 5; i++) v.push(Math.max(2, Math.min(28, v[i - 1] + kies([2, 4, 6, -2, -4])))); const c = lineChart(t, v, { max: 30, min: 0, step: 2 * 5 }), c2 = lineChart(t, v, { max: 30, min: 0, step: 2 }), soort = rnd(1, 3), k = '<small>Temperatuur in graden</small>';
    if (soort === 1) { const m = Math.max(...v); return avN('Hoe warm was het op het <b>warmste</b> moment?', m, { w: 'koko', na: 'graden', st: 2, vis: k + c2, som: `Math.max(${v})`, mis: avM(m, v.filter(x => x !== m).map(x => [x, 'gf-vraag']), 'gf-streep'), waarom: `De lijn komt het hoogst bij ${m}.`, stappen: [['Zoek het <b>hoogste</b> puntje van de lijn.', c2], [`Schuif naar links: <b>${m} graden</b>.`]] }); }
    if (soort === 2) { const i = rnd(0, 4); return avN(`Hoe warm was het om <b>${parseInt(t[i])} uur</b>?`, v[i], { w: 'koko', na: 'graden', st: 2, vis: k + c2, som: `[${v}][${i}]`, mis: avM(v[i], v.filter((_, j) => j !== i).map(x => [x, 'gf-vraag']), 'gf-streep'), waarom: `Bij ${t[i]} staat het puntje op ${v[i]}.`, stappen: [[`Zoek <b>${t[i]}</b> onderaan. Ga recht omhoog naar het puntje.`, c2], [`Dat is <b>${v[i]} graden</b>.`]] }); }
    const i = rnd(0, 3), d = v[i + 1] - v[i], a = d > 0 ? 'warmer' : d < 0 ? 'kouder' : 'even warm'; return avKT(`Wat gebeurde er tussen <b>${parseInt(t[i])} uur en ${parseInt(t[i + 1])} uur</b>?`, 'Het werd ' + (d ? a : 'niet warmer of kouder') + '.', [['Het werd warmer.', 'gf-streep'], ['Het werd kouder.', 'gf-streep'], ['Het werd niet warmer of kouder.', 'gf-streep']], { w: 'koko', st: 2, vis: k + c, som: `${v[i + 1]}>${v[i]}?'Het werd warmer.':${v[i + 1]}<${v[i]}?'Het werd kouder.':'Het werd niet warmer of kouder.'`, waarom: `Van ${v[i]} naar ${v[i + 1]} graden.`, stappen: [['Gaat de lijn daar omhoog, omlaag of recht?', c2], [`Van ${v[i]} naar ${v[i + 1]}. <b>Het werd ${d ? a : 'niet warmer of kouder'}.</b>`]] });
  },
  leguit: () => [
    { f: 'Deze staaf stopt tussen 10 en 20. Dan kies ik 20, want die is mooier.', vis: barChart(['sok', 'mek'], [15, 20], { max: 30, step: 10 }), kies: [['Hij stopt in het midden. Dus 15.', true, 'Ertussenin mag ook! Ik dacht dat getallen alleen op de lijntjes mochten wonen.'], ['20 is prima.', false, 'Mooi, dan heb ik er net zoveel als Mek. Waarom is zijn staaf dan hoger?'], ['Dan is het 10.', false, 'Dan ben ik 5 stemmen kwijt. Van mijn eigen familie!']] },
    { f: 'Vla heeft 6 en ijs heeft 8. Dus ijs heeft 8 méér dan vla.', kies: [['Nee, 8 − 6 = 2 meer.', true, 'Het verschil! Alleen dat stukje dat erbovenuit steekt. Net als mijn teen.'], ['Klopt, 8.', false, 'Dan had vla er nul. Arme vla. Er stonden er nog 6 te zwaaien.'], ['14 meer.', false, 'Dat zijn ze allemaal samen. Een groepsknuffel, geen verschil.']] },
    { f: 'Voor bij het stembureau:', zin: 'Eerst kijk je met hoeveel de getallen [] gaan. "Hoeveel meer" is een []-som.', stukjes: ['omhoog', 'min'], extra: ['naar huis', 'toetjes'], ja: 'Omhoog en min. Een toetjessom bestaat niet. Nog niet.' }
  ],
  async slot(a) { a.figuren(['knal', 'blij'], ['mek', 'zeker']); await a.zeg('knal', 'blij', 'Volgende vraag voor het dorp: hond of kat?'); await a.zeg('mek', 'zeker', '<b>GEIT.</b>'); await a.zeg('blik', 'zeker', '<b>SOEP.</b>'); await a.zeg('knal', 'zweet', 'Dit gaat weer drie dagen duren.', { geluid: 'boing' }); }
};
avontuur('rekenen/grafiek', { titel: 'Het grafiekavontuur', ico: '📊', gids: 'slijm', intro: 'Twee kibbelaars, een berg briefjes… en één <b>grafiek</b> die alles oplost. Kom je… mee tellen?', h: [GFH1] });
