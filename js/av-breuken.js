'use strict';
/* =====================================================================
   Avontuur: breuken (groep 6)
   1 Mek heeft de hik      gelijke stukken, teller en noemer
   2 Wie krijgt meer?      breuken vergelijken
   3 Boem in de ketel      aanvullen tot één hele
   4 De Koekjesbelasting   een deel van een hoeveelheid
   5 Drie pizza's, vier vrienden   eerlijk delen
   6 De sokkenschat        breuken op de lijn, meer dan 1, zelfde plek
   Alle antwoorden worden uitgerekend. Zie tools/check-av.js voor de controle.
   ===================================================================== */

/* ---------- hulpjes ---------- */
const brG = (t, n) => `<span class="avbr groot" data-z="${typeof t === 'number' && typeof n === 'number' ? avBrWoord(t, n) : ''}"><i class="t ${t === '?' ? 'leeg' : ''}">${t}</i><i class="n ${n === '?' ? 'leeg' : ''}">${n}</i></span>`;
const brGem = (h, t, n) => `<span class="brgem">${h}${avBr(t, n).replace('data-z="', 'data-z="en ')}</span>`;
const brV = (t, n) => t + '/' + n;
const brWie = () => kies(['Mek', 'Blik', 'Zap', 'Professor Knal', 'Juf Slijm', 'Tio Koko']);
/** Keuzevraag met breuken: fouten = [[t, n, 'naam van de fout'], ...]. Gelijke waarden vallen weg. */
function brKies(goed, fouten, max = 4) {
  const op = [{ h: avBr(goed[0], goed[1]), v: brV(...goed), t: goed }];
  for (const [t, n, mis] of fouten) { if (op.length >= max) break; if (t < 1 || n < 1 || op.some(o => o.t[0] * n === t * o.t[1])) continue; op.push({ h: avBr(t, n), v: brV(t, n), mis, t: [t, n] }); }
  return { op: shuffle(op), a: brV(...goed) };
}
/** Welke fout zit er achter een ingetypte breuk? */
const brMis = (t, n) => g => g[0] === n && g[1] === t ? 'br-omgekeerd' : g[1] === n && g[0] === n - t ? 'br-rest' : g[0] === t && g[1] === n - t ? 'br-deel' : g[0] > g[1] ? 'br-omgekeerd' : 'telfout';
const brGelijk = (t, n) => g => g[1] > 0 && g[0] * n === g[1] * t;
/** Een taart die NIET eerlijk gesneden is. */
function brScheef(n, vorm = 'taart', aan = 1) {
  const [rand, vul, top1] = AVVORM[vorm], w = Array.from({ length: n }, (_, i) => i === 0 ? .42 : i % 2 ? 1.75 : .85), som = w.reduce((a, b) => a + b, 0); let h = .3, s = '';
  for (let i = 0; i < n; i++) { const b = h + w[i] / som * 2 * Math.PI, uit = i >= aan, m = (h + b) / 2, [x, y] = avPunt(100, 100, 58, m); s += `<g class="av-stuk ${uit ? 'uit' : 'aan'}"><path d="${avSector(100, 100, 90, h, b)}" fill="${rand}"/><path d="${avSector(100, 100, 79, h, b)}" fill="${vul}"/><circle cx="${x}" cy="${y}" r="6" fill="${top1}"/><path d="${avSector(100, 100, 90, h, b)}" fill="none" stroke="#7A3F1C" stroke-width="2.4"/></g>`; h = b; }
  return `<svg class="av-rond klein" viewBox="0 0 200 200" role="img" aria-label="${vorm} in ${n} ongelijke stukken"><circle cx="100" cy="100" r="97" fill="#fff" stroke="#E4DAF5" stroke-width="3"/>${s}</svg>`;
}
/** Plaatje van t van de n stukken, in een vorm. los = de stukken liggen door elkaar */
function brPlaat(t, n, vorm, los) {
  const aan = los ? shuffle(Array.from({ length: n }, (_, i) => i)).slice(0, t) : t;
  return vorm === 'reep' ? avReep(n, t) : avRond(n, { vorm, aan });
}
const brVb = q => kies([[2, 5], [3, 4], [2, 3], [3, 5], [1, 4]].filter(([t, n]) => !q.br || t !== q.br[0] || n !== q.br[1]));

/* ---------- de fouten, met steeds een andere uitleg ---------- */
avMis({
  telfout: { ouder: 'Telt soms één te veel of te weinig.', tip: 'Laat elk stukje aanwijzen met een vinger en hardop meetellen.', uit: [
    q => ({ w: 'zap', m: 'idee', t: 'Heel dichtbij! Je bent alleen een beetje de <b>tel</b> kwijtgeraakt. Zet je vinger op het eerste stuk en tel nog eens rustig.', vis: q.vis }),
    q => ({ w: 'blik', m: 'denk', t: 'Rondjes tellen is gemeen. Ik weet nooit meer waar ik begon! Mijn truc: ik kies één stuk als <b>startstuk</b>. Ben ik daar weer? Stop!', vis: q.vis }),
    q => ({ w: 'knal', m: 'idee', t: 'Tik, tik, tik. Ik leg alles even op een rechte rij. Dat telt veel makkelijker.', vis: q.br ? avReep(q.br[1], q.br[0]) : q.vis })] },
  'br-omgekeerd': { ouder: 'Draait de teller en de noemer om (schrijft 4/3 in plaats van 3/4).', tip: 'Snijd samen een boterham in 4 stukken, eet er 1 op en vraag: "In hoeveel stukken was hij gesneden? Dat komt onder. Hoeveel zijn er op? Dat komt boven."', uit: [
    q => { const [t, n] = brVb(q); return { w: 'knal', m: 'idee', t: `Goede getallen, maar ze staan op hun kop! Kijk naar deze. Ik <b>snijd eerst</b>: ${n} stukken. Dat komt <b>onder</b>.`, vis: avRij(avRond(n), brG('?', n)), t2: `Dan pas tel ik wie er wat krijgt: ${t}. Dat komt <b>boven</b>. Nu jij weer, met jouw plaatje.`, vis2: avRij(avRond(n, { aan: t }), brG(t, n)) }; },
    q => { const [t, n] = brVb(q); return { w: 'mek', m: 'schrik', t: `Wacht. ${avBr(n, t)}? Dan is de pizza in ${t} ${t === 1 ? 'stuk' : 'stukken'} gesneden, en moet ik er ${n} van opeten? Zoveel <b>zijn</b> er niet eens! Ik kan veel, maar geen pizza eten die niet bestaat.`, vis: avRij(avRond(t), avFig('mek', 'schrik', 'pasp')) }; },
    () => ({ w: 'blik', m: 'trots', t: 'Riddertruc! <b>Onder</b> staat de <b>tafel</b>, daar ligt álles op. <b>Boven</b> zit de <b>mond</b>, die eet er een paar van. De mond eet nooit meer dan er op tafel ligt.', vis: avRij(`<div class="brtruc"><span>👄 hoeveel krijg je?</span><hr><span>🍽️ hoeveel zijn er in totaal?</span></div>`) })] },
  'br-rest': { ouder: 'Telt de stukken die juist níet meedoen.', tip: 'Vraag vóór het tellen: "Welke stukken zoeken we? De stukken die op zijn, of die over zijn?"', uit: [
    q => ({ w: 'zap', m: 'denk', t: 'Jij hebt goed geteld… maar de <b>andere</b> stukken! Lees de vraag nog eens. Welke stukken zoeken we?', vis: q.vis }),
    () => ({ w: 'mek', m: 'denk', t: `Kijk, hier eet ik 2 van de 5 stukken. Dan heb ik ${avBr(2, 5)} <b>op</b>. En ${avBr(3, 5)} is <b>over</b>. Twee verschillende vragen!`, vis: avRij(avKol(avRond(5, { aan: 2 }), 'op'), avKol(avRond(5, { aan: [2, 3, 4] }), 'over')) }),
    q => ({ w: 'knal', m: 'idee', t: 'Doe één oog dicht en wijs met je vinger alleen de stukken aan die meedoen. Tik, tik, tik. Die tel je. De rest laat je met rust.', vis: q.vis })] },
  'br-deel': { ouder: 'Vergeet dat onder de streep álle stukken tellen, ook de gekleurde.', tip: 'Tel samen eerst alle stukken van het geheel en schrijf dat onder. Tel daarna pas de gekleurde stukken.', uit: [
    () => ({ w: 'knal', m: 'idee', t: 'Aha! Onder heb je alleen de lichte stukken geteld. Maar onder komen <b>alle</b> stukken. Ook die al bij Mek horen! Kijk: hier zijn er 5 in het totaal, dus onder staat een 5.', vis: avRij(avRond(5, { aan: 2 }), brG(2, 5)) }),
    () => ({ w: 'mek', m: 'oeps', t: 'Er waren 4 stukken pizza. Ik heb er 1 opgegeten. Hoeveel stukken waren er? Nog steeds <b>4</b>! Dat ene stuk zit in mijn buik, maar het telt wél mee.', vis: avRij(avRond(4, { weg: [0] }), brG(1, 4)) }),
    () => ({ w: 'zap', m: 'idee', t: 'Loop met je vinger van het begin tot het <b>eind</b>: 1, 2, 3, 4, 5. Het laatste getal is het totaal. Dat komt onder.', vis: avRij(avReep(5, 2, { tekst: i => i + 1 }), brG(2, 5)) })] },
  'br-ongelijk': { ouder: 'Let nog niet op of de stukken wel even groot zijn.', tip: 'Snijd een boterham expres scheef in twee en vraag: "Is dit eerlijk de helft?"', uit: [
    () => ({ w: 'mek', m: 'boos', t: 'Dat ene stuk is een reus en dat andere is een kruimel! Bij een breuk moeten alle stukken <b>even groot</b> zijn. Anders krijg ik altijd de kruimel. Ik ken dat.', vis: avRij(avKol(brScheef(3), 'niet eerlijk'), avKol(avRond(3, { vorm: 'taart', aan: 1, cls: 'klein' }), 'eerlijk')) }),
    () => ({ w: 'zap', m: 'denk', t: 'Twee zusjes delen een taart. De één krijgt bijna alles. De ander krijgt een likje slagroom. Kregen ze allebei de <b>helft</b>? Vraag het maar aan het zusje met het likje.', vis: brScheef(2) }),
    () => ({ w: 'knal', m: 'idee', t: 'De stapelproef! Leg de stukken in gedachten <b>op elkaar</b>. Steekt er iets uit? Dan zijn het geen eerlijke stukken en is het geen echte breuk.', vis: avRij(avRond(4, { vorm: 'taart', los: 6 })) })] },
  'br-groot': { ouder: 'Denkt dat 1/8 meer is dan 1/2, omdat 8 een groter getal is. Dit is de meest voorkomende breukenfout.', tip: 'Vraag: "Wil je een reep delen met 2 mensen of met 8 mensen? Wanneer krijg je het meest?"', uit: [
    () => ({ w: 'mek', m: 'schrik', t: 'Daar trapte Blik ook in! 8 is een groter <b>getal</b> dan 2. Maar kijk eens naar de <b>stukken</b>. Welk stuk wil jij?', vis: avRij(avKol(avReep(2, 1, { cls: 'smal' }), avBr(1, 2)), avKol(avReep(8, 1, { cls: 'smal' }), avBr(1, 8))) }),
    () => ({ w: 'blik', m: 'sip', t: 'Feestje! Met 2 kinderen krijg je een halve taart. Met 10 kinderen krijg je een plakje waar je <b>doorheen</b> kunt kijken. Meer kinderen, kleiner stuk. Ik heb gehuild.', vis: avRij(avKol(avRond(2, { vorm: 'taart', aan: 1 }), '2 kinderen'), avKol(avRond(10, { vorm: 'taart', aan: 1 }), '10 kinderen')) }),
    () => ({ w: 'knal', m: 'idee', t: 'Kijk, een trap! Steeds één keer vaker snijden. Zie je dat het stuk elke keer <b>krimpt</b>? Onder een groter getal, dan een kleiner stuk.', vis: `<div class="brtrap">${[2, 3, 4, 6, 8].map(n => `<div>${avBr(1, n)}${avReep(n, 1, { cls: 'smal' })}</div>`).join('')}</div>` }),
    () => ({ w: 'zap', m: 'idee', t: 'Het onderste getal zegt niet hoevéél je hebt. Het zegt hoe vaak er <b>gesneden</b> is. Snijd, snijd, snijd… en je stuk wordt een piepstukje.', vis: avRij(avRond(3, { aan: 1 }), avRond(12, { aan: 1 })) })] },
  'br-teller': { ouder: 'Kijkt bij vergelijken alleen naar het bovenste getal.', tip: 'Vraag: "Wat is meer: 3 druiven of 2 watermeloenen?" Het gaat ook om hoe groot de stukken zijn.', uit: [
    () => ({ w: 'mek', m: 'denk', t: 'Wat is meer eten: <b>3 druiven</b> of <b>2 watermeloenen</b>? Precies. Niet alleen tellen hoeveel stukken, ook kijken hoe <b>groot</b> ze zijn!', vis: avRij('<span class="brem">🍇</span>', '<span class="brem groot">🍉🍉</span>') }),
    () => ({ w: 'knal', m: 'idee', t: `${avBr(3, 10)} en ${avBr(2, 3)}. Drie is meer dan twee. Maar tienden zijn <b>piepklein</b> en derden zijn dik. Kijk maar.`, vis: avRij(avKol(avReep(10, 3, { cls: 'smal' }), avBr(3, 10)), avKol(avReep(3, 2, { cls: 'smal' }), avBr(2, 3))) }),
    () => ({ w: 'zap', m: 'idee', t: 'Stel jezelf twee vragen. Eén: hoe <b>groot</b> zijn de stukken? (onder) Twee: hoeveel <b>heb</b> ik er? (boven) Allebei doen mee.', vis: `<div class="brtruc"><span>hoeveel stukken?</span><hr><span>hoe groot zijn ze?</span></div>` })] },
  'br-heel': { ouder: 'Weet nog niet zeker wanneer iets precies één hele is (5/5, 8/8).', tip: 'Zeg samen: "Vijf vijfde is één hele, acht achtste is één hele." Vraag: "Hoeveel mist er nog?"', uit: [
    () => ({ w: 'knal', m: 'idee', t: `Wanneer is een pot vol? Bij vijfden heb je <b>5</b> stukken nodig: ${avBr(5, 5)} is precies één hele. Het onderste getal verklapt dus hoeveel stukken er in een volle pot gaan!`, vis: avReep(5, 5, { kleur: '#7ACB5B', tekst: i => i + 1 }) }),
    () => ({ w: 'mek', m: 'denk', t: 'Een pizza van 8 stukken. Ik heb er 6 op. Dan liggen er nog… 2. Eerst 6, dan 7, 8, <b>leeg</b>! Tel door tot het onderste getal.', vis: avRond(8, { weg: [0, 1, 2, 3, 4, 5] }) }),
    () => ({ w: 'zap', m: 'idee', t: 'Vraag jezelf af: hoeveel stukken heb ik <b>al</b>? En hoeveel zijn er in <b>totaal</b>? Van het eerste getal spring je naar het tweede. Die sprong is je antwoord.', vis: avReep(7, 4, { kleur: '#7ACB5B', tekst: i => i < 4 ? '✓' : '?' }) })] },
  'br-plus': { ouder: 'Verandert het onderste getal, terwijl de stukken even groot blijven.', tip: 'Leg uit: "3 appels en 4 appels zijn 7 appels. 3 achtsten en 4 achtsten zijn 7 achtsten. De naam blijft hetzelfde."', uit: [
    () => ({ w: 'knal', m: 'idee', t: 'Ho, de noemer is veranderd! De noemer is de <b>naam</b> van de stukken. Je gooit er stukken bij, maar ze worden niet kleiner of groter. Dus de naam blijft hetzelfde.', vis: avReep(8, 5, { kleur: '#7ACB5B' }) }),
    () => ({ w: 'blik', m: 'denk', t: '3 koeien en 2 koeien zijn 5 <b>koeien</b>. Niet 5 dubbelkoeien. 3 achtsten en 2 achtsten zijn 5 <b>achtsten</b>. Snap je? Boe.', vis: '<span class="brem">🐄🐄🐄 + 🐄🐄</span>' }),
    () => ({ w: 'zap', m: 'idee', t: 'Snijd jij de pizza opnieuw als je er een stuk bij pakt? Nee toch! Er zijn nog steeds evenveel snijlijnen. Het onderste getal blijft <b>staan</b>.', vis: avRij(avRond(6, { aan: 2 }), '➜', avRond(6, { aan: 4 })) })] },
  'br-een': { ouder: 'Pakt één groepje en vergeet dat er meer groepjes nodig zijn (bij 3/4 van 12 pakt je kind alleen 1/4).', tip: 'Doe het in twee stappen: eerst verdelen, dan kijken hoeveel groepjes je mag pakken.', uit: [
    () => ({ w: 'knip', m: 'boos', t: 'HO! Dat is maar <b>één</b> groepje. Kijk naar het bovenste getal. Dat zegt hoeveel groepjes ik krijg. Ik kan toevallig wél tellen!', vis: avGroepen(4, 2, 3) }),
    () => ({ w: 'knal', m: 'idee', t: 'Je bent halverwege! Stap 1 is goed: <b>verdelen</b>. Nu stap 2: pak er zoveel als het <b>bovenste</b> getal zegt.', vis: '<div class="brtruc"><span>2. pak zoveel groepjes</span><hr><span>1. verdeel in zoveel groepjes</span></div>' }),
    () => ({ w: 'zap', m: 'idee', t: `${avBr(2, 5)} van 10. Eén vijfde is 2. Maar ik wil <b>twee</b> vijfden. Dus 2 en nog eens 2, dat is 4. Doe jij dat nu ook met jouw som?`, vis: avGroepen(5, 2, 2) })] },
  'br-af': { ouder: 'Haalt het onderste getal eraf (12 − 4) in plaats van te verdelen in 4 groepjes.', tip: 'Leg 12 knopen neer en verdeel ze echt over 4 bordjes. "Een kwart van 12 is wat er op één bordje ligt."', uit: [
    () => ({ w: 'zap', m: 'denk', t: `Je hebt er iets <b>afgehaald</b>. Maar ${avBr(1, 4)} betekent niet "vier eraf". Het betekent: maak <b>4 gelijke groepjes</b> en pak er één.`, vis: avGroepen(4, 2, 1) }),
    () => ({ w: 'knip', m: 'denk', t: 'Breuk ruikt naar <b>breken</b>. Dus breek de hoop in stukken! Vier borden neerzetten. Eerlijk uitdelen. En dan één bord voor mij. Mmm.', vis: avGroepen(4, 3, 1) }),
    () => ({ w: 'knal', m: 'idee', t: 'Het streepje in de breuk is een stiekem <b>deelteken</b>. Een derde van 6? Dat is 6 gedeeld door 3.', vis: avRij(avGroepen(3, 2, 1), '6 : 3 = 2') })] },
  'br-noemer': { ouder: 'Geeft het aantal groepjes als antwoord, in plaats van hoeveel er in een groepje zit.', tip: 'Vraag: "Hoeveel groepjes maak je? En hoeveel zitten er in één groepje? Welke van de twee willen we weten?"', uit: [
    () => ({ w: 'zap', m: 'denk', t: 'Dat is hoeveel <b>groepjes</b> er zijn. Maar we willen weten hoeveel er <b>in</b> een groepje zitten. Tel maar eens in één groepje.', vis: avGroepen(5, 3, 1) }),
    () => ({ w: 'mek', m: 'denk', t: 'Er zijn 3 borden. Op elk bord liggen 4 koekjes. Wat eet ik? De borden? Nee! De <b>koekjes</b>. (Eén keer een bord geprobeerd. Niet doen.)', vis: avGroepen(3, 4, 1) }),
    () => ({ w: 'knal', m: 'idee', t: 'Totaal gedeeld door het onderste getal. De <b>uitkomst</b> van die deelsom is één groepje.', vis: avRij(avGroepen(4, 2, 1), '8 : 4 = 2') })] },
  'br-enkel': { ouder: 'Vergeet bij eerlijk delen dat iedereen van élke pizza een stukje krijgt.', tip: 'Deel samen 3 boterhammen met 4 personen. Snijd elke boterham in 4 en deel uit.', uit: [
    () => ({ w: 'mek', m: 'schrik', t: 'Van één pizza krijg ik inderdaad één stukje. Maar er zijn <b>meer</b> pizza\'s! Van elke pizza krijg ik er eentje. Tel ze bij elkaar!', vis: avRij(avRond(4, { aan: 1 }), avRond(4, { aan: 1 }), avRond(4, { aan: 1 })) }),
    () => ({ w: 'blik', m: 'idee', t: '2 pizza\'s en 5 ridders. We snijden elke pizza in 5. Eén stuk van pizza één, en één stuk van pizza twee. Dan heb ik 2 stukken. Dat voel je ook aan je buik.', vis: avRij(avRond(5, { aan: 1 }), avRond(5, { aan: 1 }), '➜', brG(2, 5)) }),
    () => ({ w: 'knal', m: 'idee', t: 'Geheime streepjeskracht! Het breukstreepje betekent <b>gedeeld door</b>. Boven: wat je verdeelt. Onder: met hoeveel je bent.', vis: '<div class="brtruc"><span>🍕 hoeveel pizza\'s?</span><hr><span>🧒 hoeveel kinderen?</span></div>' })] },
  'br-lijn': { ouder: 'Telt op de getallenlijn de streepjes in plaats van de sprongen.', tip: 'Teken een lijn van 0 tot 1, spring met je vinger en tel de sprongen, niet de streepjes.', uit: [
    () => ({ w: 'zap', m: 'idee', t: 'Tel de <b>sprongen</b>, niet de streepjes! Bij 0 sta je nog stil. Pas ná de eerste sprong heb je er één.', vis: avLijnVis({ van: 0, tot: 1, delen: 5, sprong: [[0, .2], [.2, .4]], merk: [[.4, '2 sprongen', '#D62F68']] }) }),
    () => ({ w: 'mek', m: 'denk', t: 'Ik sta op de stoep. Ik spring één tegel. Waar ben ik? Op tegel 1. Niet op tegel 2! De tegel waar ik <b>begon</b>, telt niet mee.', vis: avLijnVis({ van: 0, tot: 1, delen: 4, sprong: [[0, .25]], merk: [[.25, 'Mek', '#7A55EE']] }) }),
    () => ({ w: 'knal', m: 'idee', t: 'Eerst kijken: in hoeveel sprongen is het stuk van 0 tot 1 verdeeld? Dat komt onder. Dan: hoeveel sprongen heb ik gedaan? Dat komt boven.', vis: avRij(avLijnVis({ van: 0, tot: 1, delen: 6, sprong: [[0, 1 / 6], [1 / 6, 2 / 6], [2 / 6, .5], [.5, 4 / 6], [4 / 6, 5 / 6]] }), brG(5, 6)) })] },
  'br-heleweg': { ouder: 'Vergeet de hele bij getallen zoals 1 1/4.', tip: 'Zeg het hardop: "één hele én een kwart".', uit: [
    () => ({ w: 'zap', m: 'idee', t: `Let op: er staat ook een <b>hele</b> voor! ${brGem(1, 1, 2)} is één hele stap, en dán nog een halve erbij.`, vis: avLijnVis({ van: 0, tot: 2, delen: 2, sprong: [[0, 1, '#5B8DEF'], [1, 1.5]] }) }),
    () => ({ w: 'mek', m: 'lach', t: `${brGem(2, 1, 4)} pizza: dat zijn 2 <b>hele</b> pizza's en nog een kwart. Vergeet die twee hele niet, want die zijn het lekkerst!`, vis: avRij(avRond(1), avRond(1), avRond(4, { aan: 1 })) }),
    () => ({ w: 'blik', m: 'idee', t: 'Ik loop altijd eerst naar het grote getal. Daar rust ik uit. En <b>dan</b> doe ik de kleine sprongetjes.', vis: avLijnVis({ van: 0, tot: 3, delen: 3, sprong: [[0, 1, '#5B8DEF'], [1, 2, '#5B8DEF'], [2, 7 / 3]] }) })] }
});

/* =====================================================================
   1. Mek heeft de hik
   ===================================================================== */
const BRH1 = {
  id: 'br1', titel: 'Mek heeft de hik', ico: '🍕', kan: 'Een breuk lezen en maken: wat zegt het getal boven en onder de streep?', decor: 'keuken', prijs: 'oven', prijsnaam: 'De pizza-oven van Mek',
  async verhaal(a) {
    a.figuren(['mek', 'blij'], ['knal', 'blij']);
    await a.zeg('mek', 'blij', 'Hoi! Ik ben Mek. Ik ben een sterrengeit. Ik eet alles. Gisteren at ik per ongeluk een <b>hete</b> ster. En nu heb ik een heel klein probleempje. Ik heb de…');
    await a.zeg('mek', 'hik', '<b>HIK!</b>', { geluid: 'hik', fx: 'vuur', fxn: 40, schud: 1 });
    await a.zeg('knal', 'schrik', 'KNAL! Een vlam uit jouw neus! <b>Harrie staat in brand!</b> O. Harrie is mijn snor. Hij leeft. Vertel ik later.', { geluid: 'vuur' });
    await a.tikweg('knal', 'schrik', 'De gordijnen! De broodjes! Mijn sokken! <b>Tik alle vlammen uit!</b>', '🔥', 7);
    a.figuren(['mek', 'sip'], ['knal', 'denk']);
    await a.zeg('mek', 'sip', 'Sorry. Andere kinderen zeggen gewoon "hik". Ik zeg "hik" en dan moet de keuken opnieuw geverfd worden.');
    await a.zeg('knal', 'denk', 'Van Harrie is nog maar de <b>helft</b> over. Hij is boos. Dit moet stoppen. Even kijken in mijn grote toverboek…');
    await a.zeg('knal', 'idee', 'Gevonden! Een medicijn tegen vuurhik!', { toon: `<div class="av-boek"><b>Medicijn tegen vuurhik</b><span>Eet precies ${brG(3, 4)} pizza.</span><small>Niet meer. Niet minder. Anders ontploft de geit.</small></div>`, geluid: 'tover' });
    await a.zeg('mek', 'wow', 'Een 3, een streepje, en een 4. Is dat… <b>34 pizza\'s</b>?! JA GRAAG!');
    await a.zeg('knal', 'schrik', 'NEE! Dan ontplof je! Dit is een <b>breuk</b>. Een breuk is een stukje van iets. Maar hoeveel precies…');
    await a.zeg('mek', 'hik', '<b>HIK!</b> Schiet op! Mijn staart begint te roken!', { geluid: 'hik', fx: 'vuur', schud: 1 });
    await a.zeg('zap', 'blij', 'Rustig, Mek. En jij daar: weet je nog niets van breuken? <b>Perfect.</b> Dan ontdekken we het samen. Pak je mes!', { toon: '' });
  },
  async ontdek(a) {
    await a.doe('vrijsnij', { stukken: 4, vorm: 'pizza', wie: 'knal', vraag: 'Hier is de pizza. Snijd hem in <b>4 stukken</b>. Veeg met je vinger van de ene kant <b>helemaal</b> naar de andere kant.' });
    await a.zeg('mek', 'wow', 'Vier stukken. En ze zijn allemaal <b>even groot</b>. Dat is belangrijk, want anders pakt Blik altijd de grootste.');
    await a.doe('machine', { vorm: 'pizza', wie: 'knal', start: 4, min: 2, vrij: 5, vraag: 'Ik heb ook een snijmachine gebouwd! Draai aan de knoppen. Probeer weinig stukken en probeer véél stukken. <b>Wat gebeurt er met de stukken?</b>', knop: 'Ik weet het!',
      bij: (n, s, api) => { if (n === 12) api.zeg('mek', 'sip', 'Twaalf! Dat zijn geen stukken, dat is <b>confetti</b>!'); else if (n === 2) api.zeg('mek', 'lach', 'Twee! Kijk hoe <b>dik</b>! Dit is mijn lievelingsgetal.'); else if (n === 8) api.zeg('mek', 'denk', 'Acht. Ze worden wel steeds dunner, hè?'); } });
    await a.kies('knal', 'denk', 'Zeg eens, wat zag jij gebeuren?', [['Meer stukken? Dan worden ze <b>kleiner</b>.', true, ['knal', 'snap', 'Precies! De pizza groeit niet mee. Vaker snijden is dus <b>kleinere</b> stukken.']], ['Meer stukken? Dan worden ze <b>groter</b>.', false, ['mek', 'sip', 'Was het maar waar! Kijk nog eens in je hoofd: bij 12 stukken had ik confetti.']]]);
    await a.doe('maak', { n: 4, eter: 'mek', telmee: true, wie: 'mek', m: 'lach', vraag: 'En nu: HAPJES! De pizza is in 4 stukken. Geef mij er <b>3</b>. Sleep ze in mijn mond, of tik erop.', knop: 'Genoeg!', goed: u => u.k === 3 ? true : u.k > 3 ? ['mek', 'schrik', 'Oei, oei, dat is álles. Ik zei 3! Mijn buik is geen koffer. Opnieuw!'] : ['mek', 'denk', `Ik heb er nu ${u.k}. Ik wilde er 3. Nog een beetje! We beginnen opnieuw.`] });
    await a.zeg('zap', 'idee', 'Onthoud dit goed: <b>4</b> gelijke stukken. En Mek kreeg er <b>3</b>. Dat ga je zo terugzien!', { toon: avRond(4, { aan: 3 }) });
  },
  async kijk(a) {
    a.decor('werk');
    await a.zeg('knal', 'blij', 'Kijk mee. Ik schrijf op wat jij net deed, in geheimschrift. Eerst zet ik een <b>streepje</b>. Dat streepje is het <b>mes</b>.', { toon: avRij(avRond(4, { aan: 3 }), brG('&nbsp;', '&nbsp;')) });
    await a.zeg('knal', 'idee', 'Onder het streepje: in hoeveel stukken is de <b>hele</b> pizza gesneden? Een, twee, drie, <b>vier</b>.', { toon: avRij(avRond(4, { los: 6 }), brG('&nbsp;', 4)), geluid: 'plop' });
    await a.zeg('knal', 'denk', '<b>Waarom</b> doe ik eerst de onderste? Omdat ik dan weet hoe <b>groot</b> de stukken zijn. Die 4 fluistert: "dit zijn kwarten".');
    await a.zeg('knal', 'idee', 'En nu boven het streepje: hoeveel stukken krijgt Mek? Een, twee, <b>drie</b>.', { toon: avRij(avRond(4, { aan: 3 }), brG(3, 4)), geluid: 'plop' });
    await a.zeg('knal', 'trots', `Klaar! Ik lees het zo: <b>drie kwart</b>. Je mag ook "drie vierde" zeggen. Dat is precies hetzelfde.`);
    await a.zeg('blik', 'zeker', 'Makkelijk. Onderste getal is hoeveel <b>ik</b> krijg. Doe mij onderaan maar een 100!', { toon: avRij(brG(1, 100)) });
    await a.kies('blik', 'zeker', 'Dan krijg ik toch 100 stukken? Of niet soms?', [['Nee! Dan is de pizza in 100 stukjes gesneden en krijg jij er 1.', true, ['blik', 'schrik', 'Eén van de HONDERD? Dat is een kruimel! Van een kruimel! Neem terug, neem terug!']], ['Ja, dan krijg je er 100.', false, ['knal', 'denk', 'Hmm. Het onderste getal was het <b>mes</b>, weet je nog? Wat vertelt het mes?']]]);
    await a.zeg('slijm', 'blij', 'De getallen hebben ook een naam. Ssst, luister. Boven staat de <b>teller</b>. Die <b>telt</b> hoeveel stukken je krijgt.', { toon: `<div class="brnamen">${brG(3, 4)}<div><span class="t">← teller: telt</span><span class="n">← noemer: noemt</span></div></div>` });
    await a.zeg('slijm', 'idee', 'En onder staat de <b>noemer</b>. Die <b>noemt</b> wat voor stukken het zijn. Vierden, zesden, achtsten…');
    await a.zeg('blik', 'denk', 'Boven de teller, en onder de… <b>onderbroek</b>?'); await a.zeg('slijm', 'oeps', 'De noemer, Blik. De <b>noemer</b>.');
  },
  async samen(a) {
    await a.zeg('zap', 'blij', 'Nu samen! Ik doe een stukje, jij doet de rest.', { toon: '' });
    await a.vraag({ w: 'knal', br: [2, 5], t: 'Ik heb de <b>teller</b> al: 2 felle stukken. Vul jij de <b>noemer</b> in? In hoeveel stukken is de hele pizza gesneden?', vis: avRond(5, { aan: 2 }), k: 'vak', breuk: [2, null], vak: [{ l: 2 }], a: [5], mis: g => g[0] === 3 ? 'br-deel' : 'telfout', waarom: 'Vijf stukken in totaal.' });
    await a.vraag({ w: 'knal', br: [5, 6], t: 'Nu heb ik de <b>noemer</b> al. Hoeveel stukken zijn er fel? Vul jij de <b>teller</b> in.', vis: avRond(6, { aan: 5, vorm: 'taart' }), k: 'vak', breuk: [null, 6], vak: [{ l: 2 }], a: [5], mis: g => g[0] === 1 ? 'br-rest' : 'telfout', waarom: 'Vijf van de zes.' });
    await a.vraag({ w: 'zap', br: [3, 8], t: 'Een chocoladereep! Nu mag jij <b>allebei</b> de getallen doen. Eerst onder, dan boven, of andersom.', vis: avReep(8, 3), k: 'vak', breuk: true, vak: [{ l: 2 }, { l: 2 }], a: [3, 8], mis: brMis(3, 8), waarom: 'Drie achtste reep.' });
    a.decor('keuken');
    await a.zeg('mek', 'hik', '<b>HIK!</b> Vergeet je mij niet? Mijn oren roken al!', { toon: avFig('mek', 'hik', 'brmek'), geluid: 'hik', fx: 'vuur', schud: 1 });
    await a.doe('maak', { eter: 'mek', wie: 'knal', m: 'schrik', vraag: `Snel, het medicijn! Mek moet <b>precies</b> ${avBr(3, 4)} pizza. Kies eerst in hoeveel stukken je snijdt.`, knop: 'Slik door!',
      bijSnij: n => n === 4 ? true : ['knal', 'denk', `${n} stukken? Kijk nog eens in het boek: ${avBr(3, 4)}. Welk getal vertelt hoe je moet <b>snijden</b>?`], naSnij: ['knal', 'idee', 'Vier stukken, klopt! En hoeveel krijgt Mek er nu van? Kijk naar de <b>teller</b>.'],
      goed: u => u.k === 3 ? true : ['mek', 'schrik', `Ik kreeg ${u.k} ${u.k === 1 ? 'stuk' : 'stukken'}. Er rommelt iets in mijn buik… Kijk nog eens naar het bovenste getal!`] });
    await a.wacht(300);
    await a.zeg('mek', 'denk', 'Ik voel iets… Het komt eraan… Het komt…', { toon: avFig('mek', 'denk', 'brmek'), geluid: 'trom' });
    await a.zeg('mek', 'lach', '<b>BUUUUUURP!</b> …Pardon.', { geluid: 'boer', schud: 1, fx: 'rook', fxn: 24 });
    await a.zeg('mek', 'trots', 'De hik is WEG! Jij hebt mij gered! Met een <b>breuk</b>!', { toon: avFig('mek', 'feral', 'brmek'), geluid: 'feest', fx: 'feest' });
  },
  gen(niv) {
    const vorm = kies(['pizza', 'taart', 'koek']), wie = brWie();
    if (niv <= 1) {
      const n = rnd(2, 6), t = rnd(1, n - 1);
      if (Math.random() < .35) { const f = [[t, n], [n - t, n], [t, n + 1], [t, Math.max(2, n - 1)], [Math.max(1, t - 1), n]].filter(([x, y], i) => x < y && (i === 0 || x * n !== t * y)).filter(([x, y], i, l) => l.findIndex(z => z[0] * y === x * z[1]) === i).slice(0, 3); return { br: [t, n], t: `Op welk plaatje zie je ${avBr(t, n)}?`, k: 'kies', groot: 1, op: shuffle(f.map(([x, y]) => ({ h: avRond(y, { vorm, aan: x, cls: 'klein' }), v: brV(x, y), mis: y === n && x === n - t ? 'br-rest' : 'telfout' }))), a: brV(t, n), waarom: `${t} van de ${n} stukken.`, stappen: brStap(t, n, vorm) }; }
      return { br: [t, n], vis: avRond(n, { vorm, aan: t }), t: `De felle stukken zijn voor ${wie}. Welk deel van de ${vorm} is dat?`, k: 'kies', ...brKies([t, n], [[n, t, 'br-omgekeerd'], [n - t, n, 'br-rest'], [t, n - t, 'br-deel'], [t + 1, n + 1, 'telfout'], [t, n + 2, 'telfout']]), waarom: `${t} van de ${n} stukken.`, stappen: brStap(t, n, vorm) };
    }
    if (niv === 2) { const reep = Math.random() < .4, n = rnd(3, 8), t = rnd(1, n - 1), v = reep ? 'reep' : vorm; return { br: [t, n], vis: brPlaat(t, n, v, !reep && n > 4), t: `Welk deel van de ${v} is fel? Schrijf de breuk.`, k: 'vak', breuk: true, vak: [{ l: 2 }, { l: 2 }], a: [t, n], ok: brGelijk(t, n), mis: brMis(t, n), waarom: `${t} van de ${n}.`, stappen: brStap(t, n, v) }; }
    if (niv === 3) {
      if (Math.random() < .5) { const n = rnd(3, 8), t = rnd(2, n - 1), eter = kies(['mek', 'blik', 'zap', 'knal']); return { br: [t, n], w: eter, t: `Ik wil ${avBr(t, n)} ${vorm}. Snijden en geven maar!`, k: 'doe', ding: 'maak', o: { vorm, eter }, goed: u => u.k * n === t * u.n, a: 1, antw: avBr(t, n), mis: u => u.n === t && u.k === n ? 'br-omgekeerd' : u.n === n && u.k === n - t ? 'br-rest' : u.n !== n ? 'br-omgekeerd' : 'telfout', waarom: `${n} stukken snijden, ${t} geven.`, stappen: brStap(t, n, vorm) }; }
      const n = rnd(4, 9), op = rnd(1, n - 2), t = n - op; return { br: [t, n], vis: avRond(n, { vorm, weg: Array.from({ length: op }, (_, i) => i) }), t: `${wie} heeft al een paar stukken op. Welk deel van de ${vorm} is er nog <b>over</b>?`, k: 'vak', breuk: true, vak: [{ l: 2 }, { l: 2 }], a: [t, n], ok: brGelijk(t, n), mis: g => g[0] === op && g[1] === n ? 'br-rest' : g[0] === t && g[1] === t || g[1] === t ? 'br-deel' : brMis(t, n)(g), waarom: `Er waren ${n} stukken, en er liggen er nog ${t}.`, stappen: [[`Hoeveel stukken waren er in het begin? Tel ook de lege plekken: <b>${n}</b>. Dat komt onder.`], [`Hoeveel liggen er nog? <b>${t}</b>. Dat komt boven: ${avBr(t, n)}.`]] };
    }
    const x = rnd(1, 4);
    if (x === 1) { const n = rnd(3, 5); return { br: [1, n], t: `Op welke taart zie je écht ${avBr(1, n)}?`, k: 'kies', groot: 1, op: shuffle([{ h: avRond(n, { vorm: 'taart', aan: 1, cls: 'klein' }), v: 'g' }, { h: brScheef(n), v: 's', mis: 'br-ongelijk' }, { h: avRond(n + 1, { vorm: 'taart', aan: 1, cls: 'klein' }), v: 'n', mis: 'telfout' }]), a: 'g', waarom: 'De stukken zijn allemaal even groot.', stappen: [[`Eerst kijken: welke taarten hebben <b>gelijke</b> stukken? Die scheve valt af.`], [`Nu tellen: welke is in <b>${n}</b> stukken gesneden? Die is het!`]] }; }
    if (x === 2) { const n = kies([3, 5, 6, 7, 8, 9, 10]), t = rnd(2, n - 1); return { br: [t, n], t: `Juf Slijm fluistert: "<b>${avBrWoord(t, n)}</b>". Schrijf die breuk op.`, w: 'slijm', k: 'vak', breuk: true, vak: [{ l: 2 }, { l: 2 }], a: [t, n], ok: brGelijk(t, n), mis: brMis(t, n), waarom: `${avBrWoord(t, n)}: boven ${t}, onder ${n}.`, stappen: [[`"${AVNOEM[n]}" is de naam van de stukken. Dus onder komt een <b>${n}</b>.`], [`En hoeveel zijn het er? <b>${t}</b>. Die komt boven: ${avBr(t, n)}.`]] }; }
    if (x === 3) { const n = rnd(6, 10), p = rnd(1, n - 4), q = rnd(1, n - p - 1), t = p + q; return { br: [t, n], vis: avRond(n, { vorm }), t: `Deze ${vorm} is in ${n} stukken. Zap eet er ${p} op en Blik ${q}. Welk deel is er <b>samen</b> op?`, k: 'vak', breuk: true, vak: [{ l: 2 }, { l: 2 }], a: [t, n], ok: brGelijk(t, n), mis: g => g[1] === 2 * n ? 'br-plus' : brMis(t, n)(g), waarom: `${p} en ${q} is ${t} stukken, van de ${n}.`, stappen: [[`Hoeveel stukken zijn er samen op? ${p} + ${q} = <b>${t}</b>. Dat komt boven.`], [`De pizza of taart was in <b>${n}</b> stukken. Dat komt onder: ${avBr(t, n)}.`]] }; }
    const n = rnd(3, 9); return { br: [n, n], t: `Mek eet ${avBr(n, n)} van een pizza. Hoeveel is dat?`, w: 'mek', k: 'kies', op: shuffle([{ h: 'De hele pizza', v: 'h' }, { h: `${n} pizza's`, v: 'n', mis: 'br-heel' }, { h: 'Een klein stukje', v: 'k', mis: 'br-heel' }]), a: 'h', waarom: `Alle ${n} stukken van de ${n}. Burp!`, stappen: [[`De pizza is in ${n} stukken. Mek eet er ${n}. Wat ligt er nog?`, avRond(n, { weg: Array.from({ length: n }, (_, i) => i) })], ['Niks! Alles is op. Dat is dus één <b>hele</b> pizza.']] };
  },
  leguit: () => [
    { f: `${avBr(3, 4)}? Dat zijn drie pizza's en vier borden. Ik weet het <b>zeker</b>.`, vis: brG(3, 4), kies: [
      ['Eén pizza in 4 gelijke stukken, en je krijgt er 3.', true, 'ÉÉN pizza maar? En ik stond al in de rij met vier borden! Maar… nu snap ik het wel.'],
      ['Vier pizza\'s, en je eet er drie op.', false, 'Oké! Ik bestel vier pizza\'s. …De bezorger huilt. En ik ook. Klopt dit wel?'],
      ['Je hebt 3 stukken en je krijgt er 4 bij.', false, 'Dan heb ik er zeven. Dus drie kwart is zeven. Zie je wel, ik ben een… hé, wacht eens.']] },
    { f: 'Ik heb een taart in 2 stukken gesneden. Dus jij krijgt de helft. Kijk maar!', vis: brScheef(2), kies: [
      ['Dat is geen helft. De stukken moeten even groot zijn.', true, 'Even GROOT? Oooh. Daarom kijkt iedereen altijd zo boos op mijn verjaardag.'],
      ['Klopt, twee stukken is altijd de helft.', false, 'Fijn! Dan neem ik voortaan altijd het grote. Voor de rest van jouw leven. Goed?'],
      ['Je moet hem in nog meer stukken snijden.', false, 'Hak hak hak! Nu is het taartsoep. Ik geloof niet dat dit het was.']] },
    { f: 'Ik ga het opschrijven. Help je mij met de moeilijke woorden?', zin: 'De [] staat boven en telt hoeveel stukken je []. De [] staat onder en zegt in hoeveel [] stukken alles is gesneden.', stukjes: ['teller', 'krijgt', 'noemer', 'gelijke'], extra: ['onderbroek', 'lekkere'], ja: 'Teller telt! Noemer noemt! Ik ga het op mijn rug schrijven. O nee, wacht. Ik BEN papier. Handig!' }
  ],
  async slot(a) { a.figuren(['mek', 'blij'], ['knal', 'hik']); await a.zeg('mek', 'blij', 'Ik ben helemaal beter! Dank je wel! Kom, professor, we gaan…'); await a.zeg('knal', 'hik', '<b>HIK!</b> …O nee. Het is <b>besmettelijk</b>.', { geluid: 'hik', schud: 1 }); }
};
function brStap(t, n, vorm) { const v = vorm === 'reep' ? avReep(n, 0) : avRond(n, { vorm, los: 5 }); return [[`Eerst het <b>mes</b>. In hoeveel stukken is alles gesneden? <b>${n}</b>. Dat komt onder.`, avRij(v, brG('?', n))], [`Dan tellen we de stukken die meedoen: <b>${t}</b>. Dat komt boven.`, avRij(brPlaat(t, n, vorm), brG(t, n))]]; }

/* =====================================================================
   2. Wie krijgt meer?
   ===================================================================== */
const BRH2 = {
  id: 'br2', titel: 'Wie krijgt meer?', ico: '🍫', kan: 'Zien welke breuk groter is, zonder dat je erin trapt.', decor: 'strand', prijs: 'chocoboom', prijsnaam: 'De chocoladeboom',
  async verhaal(a) {
    a.figuren(['blik', 'trots'], ['zap', 'blij'], ['mek', 'blij']);
    await a.zeg('zap', 'blij', 'Kijk eens wat er is aangespoeld op het strand! Een toverreep <b>chocola</b>. Eén voor Blik, en één voor Mek.');
    await a.zeg('zap', 'idee', `Jullie mogen kiezen. Wil je ${avBr(1, 2)} van de reep, of ${avBr(1, 8)} van de reep?`, { toon: avRij(brG(1, 2), 'of', brG(1, 8)) });
    await a.zeg('blik', 'zeker', 'HA! Ik ben niet dom. 8 is meer dan 2. Dus ik neem een <b>achtste</b>! Pech, Mek!');
    await a.zeg('mek', 'denk', 'Oké. Dan neem ik de helft.');
    await a.zeg('zap', 'lach', 'Alsjeblieft, Blik. Jouw achtste.', { toon: avRij(avKol(avReep(8, 1), 'Blik'), avKol(avReep(2, 1), 'Mek')), geluid: 'plop' });
    await a.zeg('blik', 'schrik', 'Is dit… is dit <b>ALLES</b>? Dit is geen chocola! Dit is een chocoladevlekje!', { schud: 1, geluid: 'donder' });
    await a.zeg('mek', 'lach', 'Mmmm. Mjam. Smak. Lekker groot hoor, zo\'n helft.', { geluid: 'hap' });
    await a.zeg('blik', 'boos', 'Dit is bedrog! 8 is meer dan 2! Dat weet een <b>baby</b>! De getallen liegen!');
    await a.zeg('zap', 'idee', 'De getallen liegen niet, Blik. Maar ze maken wel een grapje. Bijna iedereen trapt erin. Zullen wij uitzoeken hoe het zit?', { toon: '' });
  },
  async ontdek(a) {
    await a.doe('twee', { a: 2, b: 2, vrij: 5, wie: 'zap', m: 'idee', vraag: 'Twee repen, even lang. Snijd ze in meer of minder stukken met + en −. <b>Kijk goed naar het gekleurde stuk.</b> Wat doet het?', bij: (n, api) => { if (n[0] === 12 || n[1] === 12) api.zeg('blik', 'schrik', 'Een twaalfde! Dat is nog minder dan mijn vlekje!'); else if (n[0] === 1 || n[1] === 1) api.zeg('mek', 'wow', 'Eén eende! Dat is gewoon de HELE reep! Die wil ik!'); } });
    await a.kies('zap', 'denk', 'En? Het onderste getal wordt groter. Wat doet het stuk?', [['Het stuk wordt <b>kleiner</b>.', true, ['zap', 'snap', 'Jaaa! Groot getal onder, klein stukje. <b>Dat</b> is het grapje.']], ['Het stuk wordt <b>groter</b>.', false, ['blik', 'sip', 'Dat dacht ik ook. En toen kreeg ik een vlekje. Denk nog eens aan de repen.']]]);
    await a.doe('twee', { a: 4, b: 4, vrij: 99, wie: 'blik', m: 'zeker', vraag: 'Laat mij ook winnen! Maak de <b>onderste</b> reep zo, dat mijn roze stuk <b>groter</b> is dan het bruine.', bij: (n, api) => { if (n[1] < n[0] && !$('.av-actie', api.knoppen)) api.knop('Zo!', () => api.klaar({ n: [...n] })); else if (n[1] >= n[0]) { const b = $('.av-actie', api.knoppen); if (b) b.remove(); if (n[1] > n[0]) api.zeg('blik', 'boos', 'Nee joh, nu is mijn stuk juist kleiner! Andere kant op!'); } } });
    await a.zeg('blik', 'snap', 'Dus ik wil een zo <b>klein</b> mogelijk getal onder. Dit verandert alles. Ik ga mijn hele leven opnieuw plannen.');
  },
  async kijk(a) {
    const trap = n => `<div class="brtrap">${n.map(x => `<div>${avBr(1, x)}${avReep(x, 1, { cls: 'smal' })}</div>`).join('')}</div>`;
    await a.zeg('knal', 'blij', 'Hopla! Eén reep, 2 vrienden. Ieder krijgt een half. Dat is een flink stuk.', { toon: trap([2]) });
    await a.zeg('knal', 'denk', 'Er komt iemand bij. En nog iemand! Dezelfde reep, maar meer monden. Dus het stuk <b>krimpt</b>.', { toon: trap([2, 3, 4]), geluid: 'plop' });
    await a.zeg('knal', 'idee', '<b>Waarom?</b> Omdat de reep niet groter wordt. Je moet hem met meer mensen delen. Regel 1: <b>groot getal onder = klein stukje</b>.', { toon: trap([2, 3, 4, 6, 8]), geluid: 'plop' });
    await a.zeg('knal', 'denk', `En nu deze: ${avBr(2, 6)} en ${avBr(5, 6)}. Onder staat hetzelfde getal. De stukken zijn dus <b>even groot</b>. Dan kijk ik gewoon wie er de meeste heeft.`, { toon: avRij(avKol(avReep(6, 2, { cls: 'smal' }), avBr(2, 6)), avKol(avReep(6, 5, { cls: 'smal' }), avBr(5, 6))) });
    await a.kies('knal', 'denk', 'Dus welke is meer?', [[avBr(5, 6), true, ['knal', 'trots', 'Vijf stukken is meer dan twee, als de stukken even groot zijn. Regel 2!']], [avBr(2, 6), false, ['knal', 'denk', 'Tel de gekleurde stukken eens. Ze zijn allemaal even groot.']]]);
    await a.zeg('knal', 'idee', `Nu een gemene: ${avBr(2, 3)} of ${avBr(2, 5)}. Allebei <b>twee</b> stukken. Maar derden zijn dikker dan vijfden. Dus twee derde wint.`, { toon: avRij(avKol(avReep(3, 2, { cls: 'smal' }), avBr(2, 3)), avKol(avReep(5, 2, { cls: 'smal' }), avBr(2, 5))) });
    await a.zeg('mek', 'lach', 'Mijn truc: ik denk altijd aan <b>eten</b>. Welk bord wil ik? Dan weet mijn buik het antwoord al.');
  },
  async samen(a) {
    await a.zeg('zap', 'blij', 'Samen! Bij de eerste krijg je nog plaatjes. Daarna moet je ze in je hoofd maken.', { toon: '' });
    const V = (x, y, vis, t, waarom, mis) => a.vraag({ br: x, t, vis, k: 'kies', op: shuffle([{ h: avBr(...x), v: brV(...x), mis }, { h: avBr(...y), v: brV(...y), mis }]), a: x[0] / x[1] > y[0] / y[1] ? brV(...x) : brV(...y), waarom });
    await V([1, 3], [1, 6], avRij(avReep(3, 1, { cls: 'smal' }), avReep(6, 1, { cls: 'smal' })), 'Welke breuk is <b>groter</b>?', 'Derden zijn dikker dan zesden.', 'br-groot');
    await V([1, 10], [1, 4], avRij(avReep(10, 0, { cls: 'smal' }), avReep(4, 0, { cls: 'smal' })), 'De repen zijn gesneden, maar nog niet gekleurd. Welke breuk is <b>groter</b>?', 'Met 4 delen is beter dan met 10 delen.', 'br-groot');
    await V([3, 7], [6, 7], '', 'Zonder plaatje! Kijk eerst naar het getal <b>onder</b>. Welke is groter?', 'Even grote stukken, dus wie er de meeste heeft, wint.', 'br-teller');
    await a.vraag({ br: [1, 2], t: 'Blik mag opnieuw kiezen. Welke moet hij nemen als hij het <b>meeste</b> wil?', w: 'blik', k: 'kies', op: shuffle([[1, 2], [1, 5], [1, 8]].map(([t, n]) => ({ h: avBr(t, n), v: brV(t, n), mis: 'br-groot' }))), a: '1/2', naGoed: ['blik', 'wow', 'De HELFT! Voor MIJ! Ik ga hem inlijsten! …Oeps, al op.'] });
  },
  gen(niv) {
    const twee = (x, y, o) => ({ br: x, k: 'kies', op: shuffle([x, y].map(z => ({ h: avBr(...z), v: brV(...z), mis: o.mis }))), a: brV(...(x[0] * y[1] > y[0] * x[1] ? x : y)), ...o });
    const stap = (x, y) => [[`Zo ziet ${avBr(...x)} eruit.`, avReep(x[1], x[0])], [`En dit is ${avBr(...y)}. Leg ze onder elkaar. Welke is langer?`, `<div class="brtrap"><div>${avBr(...x)}${avReep(x[1], x[0])}</div><div>${avBr(...y)}${avReep(y[1], y[0])}</div></div>`], [`${avBr(...(x[0] * y[1] > y[0] * x[1] ? x : y))} is langer, dus <b>groter</b>.`]];
    if (niv <= 1) { const a = rnd(2, 5), b = rnd(a + 1, 9), x = [1, a], y = [1, b]; return twee(x, y, { t: kies(['Welke breuk is <b>groter</b>?', 'Je hebt honger. Welk stuk reep wil je?', 'Van welke krijg je het <b>meest</b>?']), vis: avRij(avReep(a, 1, { cls: 'smal' }), avReep(b, 1, { cls: 'smal' })), mis: 'br-groot', waarom: `Met ${a} delen geeft een groter stuk dan met ${b} delen.`, stappen: stap(x, y) }); }
    if (niv === 2) {
      if (Math.random() < .5) { let a = rnd(2, 12), b = rnd(2, 12); while (b === a) b = rnd(2, 12); const x = [1, a], y = [1, b]; return twee(x, y, { t: `${brWie()} mag kiezen. Welk stuk taart is het <b>grootst</b>?`, mis: 'br-groot', waarom: 'Kleiner getal onder, groter stuk.', stappen: stap(x, y) }); }
      const n = rnd(4, 12); let p = rnd(1, n - 1), q = rnd(1, n - 1); while (p === q) q = rnd(1, n - 1); return twee([p, n], [q, n], { t: 'Welke breuk is <b>groter</b>?', mis: 'br-teller', waarom: 'De stukken zijn even groot, dus de meeste stukken wint.', stappen: stap([p, n], [q, n]) });
    }
    if (niv === 3) {
      if (Math.random() < .5) { const t = rnd(2, 4); let a = rnd(t + 1, 10), b = rnd(t + 1, 10); while (a === b) b = rnd(t + 1, 10); return twee([t, a], [t, b], { t: 'Allebei evenveel stukken. Welke breuk is <b>groter</b>?', mis: 'br-groot', waarom: `Allebei ${t} stukken, maar die van de ${a < b ? AVNOEM[a] : AVNOEM[b]} zijn dikker.`, stappen: stap([t, a], [t, b]) }); }
      const ns = shuffle([2, 3, 4, 5, 6, 8, 10]).slice(0, 3), goed = [...ns].sort((x, y) => y - x).map(n => brV(1, n)); return { br: [1, ns[0]], t: 'Zet op volgorde: van <b>klein</b> naar <b>groot</b>.', k: 'doe', ding: 'volgorde', o: { items: ns.map(n => ({ h: avBr(1, n), v: brV(1, n) })) }, goed: u => u.rij.join() === goed.join(), a: 1, antw: goed.map(g => avBr(...g.split('/').map(Number))).join(' › '), mis: () => 'br-groot', waarom: 'Het grootste getal onder is het kleinste stukje.', stappen: [[`Wie is de kleinste? Die met het <b>grootste</b> getal onder: ${avBr(...goed[0].split('/').map(Number))}.`, `<div class="brtrap">${goed.map(g => { const n = +g.split('/')[1]; return `<div>${avBr(1, n)}${avReep(n, 1, { cls: 'smal' })}</div>`; }).join('')}</div>`]] };
    }
    const k = rnd(1, 3);
    if (k === 1) { const n = kies([5, 6, 7, 8, 9, 10, 12]); let t = rnd(1, n - 1); while (2 * t === n) t = rnd(1, n - 1); const meer = 2 * t > n; return { br: [t, n], t: `Is ${avBr(t, n)} meer of minder dan de <b>helft</b>?`, k: 'kies', op: [{ h: 'Meer dan de helft', v: 1, mis: 'br-teller' }, { h: 'Minder dan de helft', v: 0, mis: 'br-teller' }], a: meer ? 1 : 0, waarom: `De helft van ${n} is ${fmt(n / 2)}. En ${t} is ${meer ? 'meer' : 'minder'}.`, stappen: [[`Alles is ${avBr(n, n)}. De helft van ${n} is <b>${fmt(n / 2)}</b>.`, avReep(n, t)], [`Wij hebben ${t} stukken. Dat is ${meer ? '<b>meer</b>' : '<b>minder</b>'} dan ${fmt(n / 2)}.`]] }; }
    if (k === 2) { const a = rnd(2, 6), b = rnd(a + 1, 9); return twee([a - 1, a], [b - 1, b], { t: 'Pas op, een strikvraag! Welke breuk is <b>groter</b>?', mis: 'br-groot', waarom: `Bij allebei mist er 1 stukje. Bij ${avBr(b - 1, b)} mist het kleinste stukje.`, stappen: stap([a - 1, a], [b - 1, b]) }); }
    const [x, y] = kies([[[1, 2], [3, 4]], [[1, 4], [1, 2]], [[2, 3], [1, 2]], [[1, 5], [3, 4]], [[1, 10], [1, 2]], [[1, 3], [3, 4]]]); return twee(x, y, { t: `Blik heeft dorst. In welke beker zit het <b>meeste</b>: ${avBr(...x)} liter of ${avBr(...y)} liter?`, w: 'blik', mis: 'br-groot', waarom: 'Slurp! Die is voller.', stappen: stap(x, y) });
  },
  leguit: () => [
    { f: `${avBr(1, 100)} is de grootste breuk die er is. Want 100 is een <b>rijk</b> getal.`, vis: avRij(brG(1, 100)), kies: [
      ['Als je in 100 stukken snijdt, is één stukje heel klein.', true, 'Dus rijk zijn is… een kruimel krijgen? Dan ben ik liever een half!'],
      ['Klopt, want 100 is meer dan 2.', false, 'Joepie! Ik ruil mijn halve taart voor een honderdste. …Waar is mijn taart? Ik zie niks. Heb jij een vergrootglas?'],
      ['Dat hangt van de kleur af.', false, 'Blauwe taart dus. Genoteerd. Hm, dat voelt niet goed.']] },
    { f: `${avBr(2, 7)} en ${avBr(5, 7)}? Allebei zevenden. Dus precies even veel. Ik weet het zeker.`, vis: avRij(avReep(7, 2, { cls: 'smal' }), avReep(7, 5, { cls: 'smal' })), kies: [
      ['De stukken zijn even groot, maar 5 stukken is meer dan 2.', true, 'O ja! Eén knikker is ook niet evenveel als tien knikkers. Dat heb ik geleerd op het schoolplein. Met verlies.'],
      ['Ja, het onderste getal is hetzelfde, dus gelijk.', false, 'Mooi! Dan neem jij er 2 en ik neem er 5. Eerlijk is eerlijk. …Waarom kijk je zo?'],
      ['Twee zevende is meer.', false, 'Oké, dan krijg jij 2 en ik… hé, jij huilt. Doe ik iets fout?']] },
    { f: 'Borduur jij het op mijn hiel? Dan vergeet ik het nooit meer.', zin: 'Hoe [] het getal onder de streep, hoe [] het stuk.', stukjes: ['groter', 'kleiner'], extra: ['lekkerder', 'blauwer'], ja: 'Groter, kleiner. Net als ik in de wasmachine!' }
  ],
  async slot(a) { a.figuren(['blik', 'trots'], ['mek', 'blij']); await a.zeg('blik', 'trots', 'Ik ben nu een breukenmeester. Mek, jij mag kiezen: een half of een honderdste?'); await a.zeg('mek', 'cool', 'Een half.'); await a.zeg('blik', 'boos', '…Dat was niet de bedoeling.', { geluid: 'boing' }); }
};

/* =====================================================================
   3. Boem in de ketel – aanvullen tot één hele
   ===================================================================== */
const BRH3 = {
  id: 'br3', titel: 'Boem in de ketel', ico: '🧪', kan: 'Uitrekenen hoeveel er nog bij moet tot één hele.', decor: 'werk', prijs: 'ketel', prijsnaam: 'De borrelende toverketel',
  async verhaal(a) {
    a.figuren(['knal', 'trots'], ['blik', 'blij']);
    await a.zeg('knal', 'trots', 'Dit is <b>Harrie</b>, mijn snor. Hij leeft! En hij wil groter worden. Een soort… <b>super-Harrie</b>. Daarom brouw ik vandaag <b>snorrengroeidrank</b>!');
    await a.zeg('knal', 'idee', `Mijn ketel is al ${avBr(3, 5)} vol. Hij werkt alleen als hij <b>precies</b> vol is. Niet een druppel meer!`, { toon: avReep(5, 3, { kleur: '#7ACB5B' }) });
    await a.zeg('blik', 'zeker', 'Precies vol? Ik gooi er gewoon <b>alles</b> in. Meer is beter!', { geluid: 'trom' });
    await a.zeg('knal', 'schrik', 'NEE BLIK WACHT!', { schud: 1 });
    await a.zeg('zap', 'schrik', '<b>KABOEM!</b>', { toon: '<span class="brem groot">💥</span>', geluid: 'donder', fx: 'rook', fxn: 60, schud: 1 });
    await a.zeg('knal', 'sip', 'Harrie? <b>HARRIE!</b> Hij is… <b>groen</b>. En hij <b>zingt</b>.', { toon: avFig('knal', 'schrik', 'brmek', { harrie: 'groen' }) });
    await a.zeg('blik', 'sip', 'Hij zingt wel mooi, professor.');
    await a.zeg('knal', 'idee', 'We moeten uitrekenen hoeveel er nog <b>bij</b> moet tot de ketel precies vol is. Precies één <b>hele</b>. Help jij?', { toon: '' });
  },
  async ontdek(a) {
    const g = (n, k) => u => u.bij === n - k ? true : u.bij > n - k ? ['knal', 'schrik', 'Hij loopt over! Straks zingt mijn neus ook! Haal er iets uit. Tik op de ketel.'] : ['knal', 'denk', 'Er is nog ruimte. Vul alle lege vakjes!'];
    await a.doe('vul', { n: 5, k: 3, wie: 'knal', vraag: 'Dit is de ketel. Er passen <b>5</b> blokjes in. Er zitten er al 3. Sleep of tik roze blokjes erbij tot hij <b>precies</b> vol is.', goed: g(5, 3) });
    await a.zeg('knal', 'snap', `Drie vijfde zat erin. Jij deed er twee vijfde bij. Samen <b>vijf vijfde</b>. En dat is precies één hele!`, { toon: avRij(avBr(3, 5), '+', avBr(2, 5), '=', avBr(5, 5), '= 1') });
    await a.doe('vul', { n: 8, k: 3, wie: 'knal', m: 'idee', vraag: 'Een grotere ketel, met <b>8</b> vakjes. Er zitten er 3 in. Maak hem precies vol!', goed: g(8, 3) });
    await a.kies('knal', 'denk', 'Wanneer is een ketel met <b>8</b> vakjes helemaal vol?', [[`Bij ${avBr(8, 8)}`, true, ['knal', 'trots', 'Ja! Boven en onder hetzelfde getal: dan heb je alles. Eén hele!']], [`Bij ${avBr(1, 8)}`, false, ['blik', 'denk', 'Eén vakje van de 8? Dat is een bodempje.']], [`Bij ${avBr(10, 10)}`, false, ['knal', 'denk', 'Dat is ook één hele, maar dan van een ketel met 10 vakjes. Deze heeft er 8.']]]);
  },
  async kijk(a) {
    await a.zeg('knal', 'blij', `Kijk hoe ik het doe zonder te tellen. In de ketel zit ${avBr(2, 7)}. Hoeveel moet erbij?`, { toon: avRij(avBr(2, 7), '+', avBr('?', '?'), '= 1') });
    await a.zeg('knal', 'denk', 'Eerst kijk ik naar de <b>noemer</b>: 7. Er passen dus 7 stukken in een volle ketel.', { toon: avReep(7, 2, { kleur: '#7ACB5B' }) });
    await a.zeg('knal', 'idee', 'Ik heb er al 2. Van 2 naar 7, dat is een sprong van <b>5</b>. Dus er moeten 5 stukken bij.', { toon: avReep(7, 2, { kleur: '#7ACB5B', tekst: i => i < 2 ? '' : '+1' }), geluid: 'plop' });
    await a.zeg('knal', 'trots', `Dus: ${avBr(5, 7)}. Klaar!`, { toon: avRij(avBr(2, 7), '+', avBr(5, 7), '=', avBr(7, 7), '= 1'), geluid: 'plop' });
    await a.kies('blik', 'denk', `Waarom blijft er een <b>7</b> onder staan? Ik zou er 14 van maken. 7 en 7 is 14!`, [['Omdat de stukken even groot blijven.', true, ['knal', 'trots', 'Precies! Je gooit er zevenden bij. Dan zijn het nog steeds <b>zevenden</b>.']], ['Omdat 7 een geluksgetal is.', false, ['blik', 'trots', 'Dat vind ik een heel goede reden. Maar professor Knal schudt haar hoofd. En Harrie zingt "neeee".']]]);
  },
  async samen(a) {
    const V = (k, n, br, vis, t) => a.vraag({ w: 'knal', br: [n - k, n], t, vis, k: 'vak', breuk: br, voor: `${avBr(k, n)} +`, na: '= 1', vak: br === true ? [{ l: 2 }, { l: 2 }] : [{ l: 2 }], a: br === true ? [n - k, n] : [n - k], ok: br === true ? brGelijk(n - k, n) : null, mis: g => br === true && g[1] === 2 * n ? 'br-plus' : g[0] === k ? 'br-rest' : g[0] === n ? 'br-heel' : 'br-heel', waarom: `${k} en ${n - k} is samen ${n}.` });
    await V(4, 6, [null, 6], avReep(6, 4, { kleur: '#7ACB5B' }), 'Kijk naar de lege vakjes. Hoeveel moet erbij?');
    await V(3, 9, [null, 9], '', 'Zonder plaatje. De noemer heb ik voor je ingevuld. Hoeveel moet erbij?');
    await V(1, 8, true, '', 'Nu doe jij <b>allebei</b> de getallen.');
    a.figuren(['knal', 'trots'], ['blik', 'blij']);
    await a.doe('vul', { n: 5, k: 3, wie: 'knal', m: 'trots', vraag: 'En nu echt. De snorrengroeidrank! Precies vol. <b>Precies</b>, hoor je me?', goed: u => u.bij === 2 ? true : ['knal', 'schrik', 'Stop! Tel nog eens hoeveel vakjes er leeg zijn!'] });
    await a.zeg('knal', 'wow', '*slurp* …Het groen is weg! Harrie groeit! Hij groeit… en groeit… <b>TE HARD</b>! HELP, IK STRUIKEL OVER MIJN EIGEN SNOR!', { toon: avFig('knal', 'wow', 'brmek breed', { harrie: 'lang', vb: '-70 0 340 230' }), geluid: 'tover', fx: 'vonk', fxn: 50 });
  },
  gen(niv) {
    const n = niv <= 1 ? rnd(3, 6) : niv === 2 ? rnd(5, 10) : rnd(4, 12), k = rnd(1, n - 1), r = n - k, stappen = [[`In een hele zitten <b>${n}</b> stukken, want onder staat ${n}.`, avReep(n, k, { kleur: '#7ACB5B' })], [`We hebben er ${k}. Van ${k} naar ${n} is <b>${r}</b>. Dus ${avBr(r, n)}.`]];
    const mis = g => (g.length > 1 && g[1] === 2 * n) ? 'br-plus' : g[0] === k ? 'br-rest' : g.length > 1 && g[1] !== n ? 'br-plus' : 'br-heel';
    if (niv <= 1) return { br: [r, n], w: 'knal', vis: avReep(n, k, { kleur: '#7ACB5B' }), t: 'Hoeveel moet er nog bij tot de ketel <b>precies vol</b> is?', k: 'vak', breuk: [null, n], voor: `${avBr(k, n)} +`, na: '= 1', vak: [{ l: 2 }], a: [r], mis, waarom: `${k} en ${r} is ${n}.`, stappen };
    if (niv === 2) return { br: [r, n], w: 'knal', t: 'Maak er precies <b>één hele</b> van.', k: 'vak', breuk: Math.random() < .5 ? [null, n] : true, voor: `${avBr(k, n)} +`, na: '= 1', get vak() { return this.breuk === true ? [{ l: 2 }, { l: 2 }] : [{ l: 2 }]; }, get a() { return this.breuk === true ? [r, n] : [r]; }, get ok() { return this.breuk === true ? brGelijk(r, n) : null; }, mis, waarom: `Eén hele is ${avBr(n, n)}.`, stappen };
    if (niv === 3) { const [wie, ww, wat, t] = kies([['Blik', 'drinkt', 'de fles limonade', 'Welk deel zit er nog in?'], ['Mek', 'eet', 'de watermeloen', 'Welk deel is er nog over?'], ['Zap', 'leest', 'het toverboek', 'Welk deel moet Zap nog lezen?'], ['Tio Koko', 'verft', 'de boot', 'Welk deel is nog niet geverfd?'], ['Juf Slijm', 'breit', 'een sjaal', 'Welk deel moet nog?']]); return { br: [r, n], t: `${wie} ${ww} ${avBr(k, n)} van ${wat}. ${t}`, k: 'vak', breuk: true, vak: [{ l: 2 }, { l: 2 }], a: [r, n], ok: brGelijk(r, n), mis, waarom: `Van ${avBr(n, n)} is ${avBr(k, n)} weg.`, stappen }; }
    const x = rnd(1, 3);
    if (x === 1) { const m = rnd(3, 12); return { br: [m, m], t: `Hoeveel ${AVNOEM[m] ? AVNOEM[m] + (m === 2 ? 'en' : m === 4 ? 'en' : 'n') : m + 'den'} zitten er in één hele?`.replace('kwarten', 'kwarten'), k: 'vak', vis: '', breuk: [null, m], voor: '1 =', vak: [{ l: 2 }], a: [m], mis: () => 'br-heel', waarom: `${avBr(m, m)} is één hele.`, stappen: [[`Onder staat ${m}. Dus alles is in ${m} stukken gesneden.`, avReep(m, 0)], [`Je hebt ze allemaal nodig: <b>${m}</b>.`]] }; }
    if (x === 2) { const m = rnd(6, 12), p = rnd(1, m - 4), q = rnd(1, m - p - 2), s = m - p - q; return { br: [s, m], w: 'knal', t: 'Drie scheppen in de ketel. Samen precies <b>vol</b>. Hoe groot is de laatste schep?', k: 'vak', breuk: [null, m], voor: `${avBr(p, m)} + ${avBr(q, m)} +`, na: '= 1', vak: [{ l: 2 }], a: [s], mis: () => 'br-heel', waarom: `${p} + ${q} + ${s} = ${m}.`, stappen: [[`Er zit al ${p} + ${q} = <b>${p + q}</b> in.`, avReep(m, p + q, { kleur: '#7ACB5B' })], [`Van ${p + q} naar ${m} is <b>${s}</b>.`]] }; }
    return { br: [r, n], w: 'blik', t: `Blik zegt: "Er zit ${avBr(k, n)} in, dus er moet nog ${avBr(n, n)} bij." Wat moet er <b>echt</b> bij?`, k: 'kies', ...brKies([r, n], [[n, n, 'br-heel'], [k, n, 'br-rest'], [r, 2 * n, 'br-plus'], [r + 1, n, 'telfout'], [r, n + 1, 'br-plus']]), waarom: `${k} en ${r} is ${n}.`, stappen };
  },
  leguit: () => [
    { f: `In mijn emmer zit ${avBr(3, 8)}. Vol is 8. Dus er moet nog ${avBr(8, 8)} bij!`, vis: avReep(8, 3, { kleur: '#7ACB5B' }), kies: [
      ['Er zitten er al 3 in. Van 3 naar 8 is 5. Dus vijf achtste.', true, 'O jaaa, die drie waren er al! Ik tel altijd mijn eigen voeten niet mee.'],
      ['Klopt, acht achtste erbij.', false, 'GLOEP GLOEP… Help! Mijn emmer loopt over! Ik ben kletsnat! En ik BEN een sok! Ken jij iets ergers dan een natte sok?'],
      ['Er hoeft niks bij.', false, 'Oké, dan drink ik een… halflege emmer. Mijn plantje kijkt me verdrietig aan.']] },
    { f: `Twee zevende en vijf zevende is samen ${avBr(7, 14)}. Gewoon alles optellen!`, vis: avRij(avBr(2, 7), '+', avBr(5, 7)), kies: [
      ['De stukken blijven zevenden. Samen is het zeven zevende: één hele.', true, 'De naam blijft hetzelfde! Net als ik: ik eet een boterham en ik heet nog steeds Sok.'],
      ['Ja, 2 + 5 is 7 en 7 + 7 is 14.', false, 'Zeven veertiende… dat is maar een halve ketel! En ik had er zo veel in gegooid. Waar is het gebleven?'],
      ['Je moet ze van elkaar aftrekken.', false, 'Dan wordt het minder als ik er iets bij doe. Is dat toverij? Of ben ik weer in de war?']] },
    { f: 'Dit stop ik in mijn geheime plek. In mijn teen. Daar kijkt nooit iemand.', zin: 'Eén hele is: het getal boven is [] aan het getal onder. Wat er nog bij moet, tel je [] tot het onderste getal.', stukjes: ['gelijk', 'door'], extra: ['boos', 'achterstevoren'], ja: 'Gelijk en doortellen. Mijn emmer is trots op mij.' }
  ],
  async slot(a) { a.toon(`<div class="av-podium">${avFig('knal', 'trots')}${avFig('knip', 'trots')}${avFig('blik', 'lach')}</div>`, null); await a.zeg('knal', 'trots', 'Knip heeft hem bijgeknipt. Harrie is weer Harrie. Eén prachtige, <b>hele</b> snor. Van oor tot oor!'); await a.zeg('blik', 'lach', 'Professor… hij zingt nog steeds.'); await a.zeg('knal', 'hart', 'Ja! <b>Tweestemmig</b>. Links zingt hoog en rechts zingt laag. La la laaa!', { geluid: 'tover' }); }
};

/* =====================================================================
   4. De Koekjesbelasting – een deel van een hoeveelheid
   ===================================================================== */
const brVanStap = (t, n, tot, em) => { const p = tot / n; return [[`Stap 1: het getal <b>onder</b>. Verdeel ${tot} in <b>${n}</b> groepjes. ${tot} : ${n} = <b>${p}</b>.`, tot <= 40 ? avGroepen(n, p, 0, em) : `${tot} : ${n} = ${p}`], [`Stap 2: het getal <b>boven</b>. Pak ${t} ${t === 1 ? 'groepje' : 'groepjes'}: ${t} × ${p} = <b>${t * p}</b>.`, tot <= 40 ? avGroepen(n, p, t, em) : `${t} × ${p} = ${t * p}`]]; };
const brVanMis = (t, n, tot) => g => { const x = g[0], p = tot / n; return x === p && t > 1 ? 'br-een' : x === tot - n || x === tot - t ? 'br-af' : x === n ? 'br-noemer' : x === tot - t * p ? 'br-rest' : 'zomaar'; };
const BRH4 = {
  id: 'br4', titel: 'De Koekjesbelasting', ico: '🍪', kan: 'Een breuk van een hoeveelheid uitrekenen, zoals 3/4 van 12.', decor: 'markt', prijs: 'kantoor', prijsnaam: 'Het kantoortje van Knip',
  async verhaal(a) {
    a.figuren(['mek', 'trots'], ['zap', 'blij']);
    await a.zeg('mek', 'trots', 'Kijk! Ik heb helemaal zelf <b>12 koekjes</b> gebakken! Met mijn neus! Geen een is zwart. Bijna geen een.', { toon: avGroepen(1, 12) });
    await a.zeg('zap', 'schrik', 'Wat is dat voor geluid?', { geluid: 'boing' });
    a.figuren(['knip', 'zeker'], ['mek', 'schrik']);
    await a.zeg('knip', 'zeker', 'KRAA! Goedemiddag. Knip, van de <b>Koekjesbelasting</b>.');
    await a.zeg('mek', 'schrik', 'De koekjes-WAT?');
    await a.zeg('knip', 'trots', `Wie bakt, die betaalt. Zo is de wet. Ik heb hem zelf geschreven. Vanmorgen. Ik krijg ${avBr(1, 4)} <b>van</b> jullie 12 koekjes.`, { toon: `<div class="av-boek"><b>REKENING</b><span>${avBr(1, 4)} van 12 koekjes</span><small>Te laat betalen? Dan alles.</small></div>` });
    await a.zeg('mek', 'sip', 'Een kwart van twaalf? Hoeveel is dat? Ik kan een pizza in vieren snijden. Maar een <b>hoop koekjes</b>?');
    await a.zeg('knip', 'zeker', 'Weten jullie het niet? Mooi. Dan neem ik ze <b>allemaal</b>.', { geluid: 'trom' });
    await a.zeg('zap', 'boos', 'Niets daarvan! Wij rekenen het uit. Precies een kwart, en geen kruimel meer!', { toon: '' });
  },
  async ontdek(a) {
    await a.doe('deel', { totaal: 12, borden: 0, kies: true, wie: 'zap', m: 'idee', vraag: `${avBr(1, 4)} van 12. Een breuk is <b>eerlijk verdelen</b>. Hoeveel borden zet je neer? Kijk naar het getal onder.`,
      bijBord: b => b === 4 ? true : ['zap', 'denk', `${b} borden? Het gaat om een <b>vierde</b>. Welk getal staat er onder de streep?`], naDeel: u => ['zap', 'idee', u === 3 ? `Alles is op! Hoeveel liggen er op één bord? Tik nu op <b>één</b> bord voor Knip.` : 'Er is nog meer. Deel door!'],
      goed: u => u.gekozen === 1 ? true : ['zap', 'denk', `Knip krijgt ${avBr(1, 4)}. Dat is maar <b>één</b> van de vier borden.`] });
    await a.zeg('zap', 'snap', `Eén bord is <b>3</b> koekjes. Dus ${avBr(1, 4)} van 12 is <b>3</b>!`, { toon: avGroepen(4, 3, 1), geluid: 'goed' });
    await a.zeg('knip', 'boos', `Hmpf. Dan verander ik de wet. Ik wil nu ${avBr(3, 4)}!`, { toon: brG(3, 4), geluid: 'donder' });
    await a.doe('deel', { totaal: 12, borden: 4, kies: true, wie: 'mek', m: 'schrik', vraag: `${avBr(3, 4)} van 12! De vier borden staan al klaar. Deel uit en tik de borden aan die Knip nu krijgt.`, naDeel: u => ['mek', 'denk', u === 3 ? 'Tik nu de borden aan. Hoeveel zegt het getal <b>boven</b>?' : 'Nog meer uitdelen!'], goed: u => u.gekozen === 3 ? true : ['mek', 'denk', `${u.gekozen === 1 ? 'Dat is 1 bord' : `Dat zijn ${u.gekozen} borden`}. Boven de streep staat een 3!`] });
    await a.kies('zap', 'denk', 'Drie borden met elk 3 koekjes. Hoeveel is dat samen?', [['9', true, ['mek', 'sip', 'Negen van mijn twaalf koekjes… Mijn arme, arme koekjes.']], ['3', false, ['zap', 'denk', 'Dat is één bord. Hij krijgt er drie!']], ['12', false, ['knip', 'lach', 'Alles? Graag! KRAA! Nee? Jammer.']]]);
  },
  async kijk(a) {
    await a.zeg('knal', 'blij', `KNAL, daar ben ik! Ik help even. Stel: ${avBr(2, 3)} van 15 schelpen. Ik doe het in <b>twee stappen</b>.`, { toon: avRij(avBr(2, 3, 'mid'), 'van 15') });
    await a.zeg('knal', 'idee', 'Stap 1: het getal <b>onder</b>. Maak 3 groepjes. 15 gedeeld door 3 is <b>5</b>. In elk groepje zitten er 5.', { toon: avGroepen(3, 5, 0, '🐚'), geluid: 'plop' });
    await a.zeg('knal', 'denk', '<b>Waarom delen?</b> Omdat een derde betekent: eerlijk in drieën. Dat ís delen!');
    await a.zeg('knal', 'idee', 'Stap 2: het getal <b>boven</b>. Ik pak 2 van die groepjes. 2 keer 5 is <b>10</b>.', { toon: avGroepen(3, 5, 2, '🐚'), geluid: 'plop' });
    await a.zeg('knal', 'trots', 'Dus: <b>delen door onder, keer boven</b>. Zeg het maar drie keer hardop. Dan plakt het.', { toon: '<div class="brtruc"><span>2. keer dit getal</span><hr><span>1. delen door dit getal</span></div>' });
    await a.kies('knip', 'zeker', `Dus ${avBr(1, 5)} van 20 is 20 min 5. Dat is 15. Geef maar hier!`, [['Nee! 20 gedeeld door 5. Dat is 4.', true, ['knip', 'oeps', 'Eh… dat wist ik natuurlijk. Ik testte jullie. KRAA.']], ['Klopt, 15.', false, ['zap', 'schrik', 'Wacht! Een vijfde is niet "5 eraf". Het is verdelen in 5 groepjes!']]]);
  },
  async samen(a) {
    await a.vraag({ w: 'zap', br: [1, 3], t: `${avBr(1, 3)} van 12 koekjes. Ik heb de groepjes al gemaakt. Hoeveel is dat?`, vis: avGroepen(3, 4, 0), k: 'vak', vak: [{ n: 'koekjes', l: 3 }], a: [4], mis: brVanMis(1, 3, 12), waarom: '12 : 3 = 4.', stappen: brVanStap(1, 3, 12) });
    await a.vraag({ w: 'knal', br: [2, 5], t: `${avBr(2, 5)} van 20. We doen het in twee stappen. Eerst één vijfde, dan twee.`, vis: avGroepen(5, 4, 0), k: 'vak', vak: [{ v: '20 : 5 =', l: 2 }, { v: 'en dan 2 × dat =', l: 2 }], a: [4, 8], mis: g => g[0] !== 4 ? 'br-af' : 'br-een', antw: '4 en 8', waarom: '20 : 5 = 4, en 2 × 4 = 8.', stappen: brVanStap(2, 5, 20) });
    await a.vraag({ w: 'knip', m: 'zeker', br: [3, 4], t: `Belasting! ${avBr(3, 4)} van 16 vissen. Hoeveel krijg ik? Nu zonder plaatje. KRAA!`, k: 'vak', vak: [{ n: 'vissen', l: 3 }], a: [12], mis: brVanMis(3, 4, 16), waarom: '16 : 4 = 4, en 3 × 4 = 12.', stappen: brVanStap(3, 4, 16, '🐟') });
    a.figuren(['knip', 'wow'], ['mek', 'blij']);
    await a.zeg('knip', 'wow', 'Jullie rekenen… <b>precies</b>. Geen kruimel te veel. Dat is mij nog nooit overkomen.');
    await a.zeg('knip', 'hart', 'Weet je wat? Bewaar die koekjes maar. Ik was eigenlijk gewoon… <b>alleen</b>. En ik had trek.'); await a.zeg('mek', 'hart', 'Dan kom je toch gewoon gezellig mee-eten, gek! Je hoeft geen belasting te zijn om een koekje te krijgen.', { fx: 'vonk' });
  },
  gen(niv) {
    const [em, wat] = kies([['🍪', 'koekjes'], ['🐟', 'vissen'], ['🐚', 'schelpen'], ['🍓', 'aardbeien'], ['⭐', 'sterren'], ['🥭', 'mango\'s']]);
    if (niv <= 1) { const n = rnd(2, 5), p = rnd(2, 5), tot = n * p; return { br: [1, n], t: `Hoeveel is ${avBr(1, n)} van ${tot} ${wat}?`, vis: avGroepen(n, p, 0, em), k: 'vak', vak: [{ n: wat, l: 3 }], a: [p], mis: brVanMis(1, n, tot), waarom: `${tot} : ${n} = ${p}.`, stappen: brVanStap(1, n, tot, em) }; }
    if (niv === 2) { const n = kies([2, 3, 4, 5, 6, 8, 10]), p = rnd(2, 9), tot = n * p; return { br: [1, n], w: Math.random() < .4 ? 'knip' : 'zap', t: kies([`Hoeveel is ${avBr(1, n)} van ${tot}?`, `In de mand liggen ${tot} ${wat}. ${avBr(1, n)} is voor Mek. Hoeveel krijgt Mek?`]), k: 'vak', vak: [{ l: 3 }], a: [p], mis: brVanMis(1, n, tot), waarom: `${tot} : ${n} = ${p}.`, stappen: brVanStap(1, n, tot, em) }; }
    if (niv === 3) { const n = kies([3, 4, 5, 6, 8, 10]), t = rnd(2, n - 1), p = rnd(2, 6), tot = n * p; return { br: [t, n], w: Math.random() < .4 ? 'knip' : 'zap', t: kies([`Hoeveel is ${avBr(t, n)} van ${tot}?`, `Er zijn ${tot} ${wat}. Knip krijgt ${avBr(t, n)}. Hoeveel ${wat} zijn dat?`, `Van de ${tot} ${wat} is ${avBr(t, n)} al op. Hoeveel zijn er op?`]), k: 'vak', vak: [{ l: 3 }], a: [t * p], mis: brVanMis(t, n, tot), waarom: `${tot} : ${n} = ${p}, en ${t} × ${p} = ${t * p}.`, stappen: brVanStap(t, n, tot, em) }; }
    const x = rnd(1, 3);
    if (x === 1) { const n = kies([3, 4, 5, 6, 8]), t = rnd(2, n - 1), p = 10 * rnd(1, 6), tot = n * p; return { br: [t, n], t: `Pittig! Hoeveel is ${avBr(t, n)} van ${tot}?`, k: 'vak', vak: [{ l: 4 }], a: [t * p], mis: brVanMis(t, n, tot), waarom: `${tot} : ${n} = ${p}, en ${t} × ${p} = ${t * p}.`, stappen: brVanStap(t, n, tot, em) }; }
    if (x === 2) { const n = rnd(3, 6), p = rnd(2, 9); return { br: [1, n], w: 'blik', t: `Omgekeerd! ${p} ${wat} is ${avBr(1, n)} van de hele hoop. Hoe groot is de <b>hele</b> hoop?`, k: 'vak', vak: [{ n: wat, l: 3 }], a: [p * n], mis: () => 'zomaar', hint: `Teken ${n} vakjes. In elk vakje zitten er ${p}.`, waarom: `${n} groepjes van ${p} is ${n * p}.`, stappen: [[`${avBr(1, n)} betekent: er zijn <b>${n}</b> even grote groepjes.`, avGroepen(n, p, 1, em)], [`In elk groepje zitten er ${p}. ${n} × ${p} = <b>${n * p}</b>.`]] }; }
    const n = kies([3, 4, 5, 6]), t = rnd(1, n - 1), p = rnd(2, 6), tot = n * p, r = tot - t * p; return { br: [t, n], t: `Er zijn ${tot} ${wat}. ${avBr(t, n)} is op. Hoeveel zijn er nog <b>over</b>?`, k: 'vak', vak: [{ n: wat, l: 3 }], a: [r], mis: g => g[0] === t * p ? 'br-rest' : brVanMis(t, n, tot)(g) === 'br-rest' ? 'zomaar' : brVanMis(t, n, tot)(g), waarom: `Op: ${t * p}. Over: ${tot} − ${t * p} = ${r}.`, stappen: [...brVanStap(t, n, tot, em), [`Dat is <b>op</b>. Over is dus ${tot} − ${t * p} = <b>${r}</b>.`]] };
  },
  leguit: () => [
    { f: `${avBr(1, 4)} van 12 is 8. Want 12 min 4 is 8. Ik weet het zeker.`, vis: avGroepen(1, 12), kies: [
      ['Verdeel de 12 in 4 groepjes. In één groepje zitten er 3.', true, 'VERDELEN! Niet weggooien! Ik had al vier koekjes uit het raam gegooid. De knip was er blij mee.'],
      ['Klopt, je haalt het onderste getal eraf.', false, 'Dan is een tiende van 10… nul? Een stukje van mijn taart is NIKS? Dit bevalt me niet.'],
      ['Je doet 12 keer 4.', false, 'Achtenveertig! Ik begin met 12 koekjes en krijg er 48! Zijn koekjes… konijnen?']] },
    { f: `En ${avBr(3, 4)} van 12 is dan óók 3. Een groepje is een groepje!`, vis: avGroepen(4, 3, 1), kies: [
      ['Je mag 3 groepjes pakken. 3 keer 3 is 9.', true, 'Drie groepjes! Het bovenste getal is dus hoeveel handen ik mag gebruiken. Zoiets.'],
      ['Ja, het blijft 3.', false, 'Dus een kwart en drie kwart zijn hetzelfde? Dan neem ik drie kwart en jij… hé! Dat voelt gemeen.'],
      ['Nee, dan is het 3 + 4 = 7.', false, 'Zeven… maar er liggen drie koekjes op elk bord. Moet ik er eentje breken? Nu heb ik kruimels in mijn teen.']] },
    { f: 'Zet je het op mijn achterkant? Voor als ik omwaai.', zin: 'Eerst [] door het getal onder. Daarna [] het getal boven.', stukjes: ['delen', 'keer'], extra: ['dansen', 'min'], ja: 'Delen door onder, keer boven! Ik ga het zingen in de wind.' }
  ],
  async slot(a) { a.figuren(['knip', 'lach'], ['mek', 'blij']); await a.zeg('knip', 'lach', 'Ik stop met de Koekjesbelasting. Ik heb een nieuwe baan!'); await a.zeg('mek', 'blij', 'O leuk! Wat dan?'); await a.zeg('knip', 'trots', '<b>Limonadebelasting.</b> KRAA!', { geluid: 'boing' }); }
};

/* =====================================================================
   5. Drie pizza's, vier vrienden – eerlijk delen
   ===================================================================== */
const brFeest = (p, k) => `<div class="brfeest"><div>${Array.from({ length: p }, () => avRond(1, { bord: false, cls: 'mini' })).join('')}</div><div class="kd">${Array.from({ length: k }, (_, i) => `<i>${['🧒🏾', '👧🏼', '🧒🏻', '👧🏿', '👦🏽', '👧🏾', '🧒🏼', '👦🏿', '👧🏽', '👦🏻'][i % 10]}</i>`).join('')}</div></div>`;
const brDeelStap = (p, k) => [[`Snijd elke pizza in <b>${k}</b> stukken, want er zijn ${k} kinderen. Iedereen krijgt van elke pizza 1 stuk.`, avRij(...Array.from({ length: Math.min(p, 5) }, () => avRond(k, { aan: 1, cls: 'klein' })))], [`Er ${p === 1 ? 'is' : 'zijn'} ${p} ${p === 1 ? 'pizza' : 'pizza\'s'}, dus ieder krijgt <b>${p}</b> ${p === 1 ? 'stuk' : 'stukken'} van ${avBr(1, k)}. Samen ${avBr(p, k)}.`]];
const BRH5 = {
  id: 'br5', titel: 'Drie pizza\'s, vier vrienden', ico: '🎂', kan: 'Eerlijk delen als het niet precies uitkomt.', decor: 'bos', prijs: 'tafel', prijsnaam: 'De eerlijke feesttafel',
  async verhaal(a) {
    a.figuren(['mek', 'blij'], ['zap', 'blij'], ['blik', 'blij'], ['knal', 'blij']);
    await a.zeg('zap', 'blij', 'Feest in het bos! Wij zijn met z\'n <b>vieren</b>. En Mek heeft pizza\'s gebakken!');
    await a.zeg('mek', 'oeps', 'Eh… ik heb er drie. Er waren er vier. Maar één keek me zo lekker aan.', { toon: avRij(avRond(1), avRond(1), avRond(1)) });
    await a.zeg('blik', 'zeker', 'Drie pizza\'s, vier vrienden. Simpel. Eén voor mij, één voor mij, en één voor mij.');
    await a.zeg('knal', 'boos', 'En wij dan?'); await a.zeg('blik', 'trots', 'Jullie mogen <b>kijken</b>. Dat is ook gezellig.');
    await a.zeg('mek', 'boos', 'Drie voor vier, dat kan niet eerlijk! Er is er altijd eentje die huilt. Meestal ik.', { geluid: 'boing' });
    await a.zeg('zap', 'idee', 'Het kan wél eerlijk. Je hebt alleen een <b>mes</b> nodig… en een breuk.', { toon: '' });
  },
  async ontdek(a) {
    await a.doe('eerlijk', { taarten: 2, kinderen: 4, vorm: 'pizza', wie: 'zap', vraag: 'We oefenen eerst. <b>2 pizza\'s voor 4 vrienden.</b> In hoeveel stukken snijd je elke pizza? Probeer het maar!' });
    await a.zeg('mek', 'blij', 'Iedereen evenveel. Niemand huilt. Wat is dit voor magie?');
    await a.doe('eerlijk', { taarten: 3, kinderen: 4, vorm: 'pizza', wie: 'zap', m: 'idee', vraag: 'En nu de echte: <b>3 pizza\'s voor 4 vrienden</b>. In hoeveel stukken snijd je elke pizza, zodat het eerlijk kan?' });
    await a.zeg('blik', 'wow', 'Kijk op mijn bord! Allemaal hetzelfde stuk van de cirkel. Bijna een hele. Hoeveel is dit precies?', { toon: avRond(4, { aan: 3 }) });
    await a.kies('blik', 'denk', 'Welk deel van een pizza heb ik?', [[avBr(3, 4), true, ['blik', 'trots', 'Drie kwart! Drie pizza\'s, vier vrienden, <b>drie vierde</b>. Hé… dat zijn dezelfde getallen!']], [avBr(4, 3), false, ['zap', 'denk', 'Dan zou je meer dan één hele pizza hebben. Kijk op je bord.']], [avBr(1, 4), false, ['blik', 'sip', 'Eén stukje maar? Nee hoor, ik heb er 3 op mijn bord!']]]);
  },
  async kijk(a) {
    const drie = k => avRij(avRond(4, { aan: k > 0 ? 1 : 0 }), avRond(4, { aan: k > 1 ? 1 : 0 }), avRond(4, { aan: k > 2 ? 1 : 0 }));
    await a.zeg('knal', 'blij', 'Zo doe ik het altijd, dan gaat het nooit mis. We zijn met <b>4</b>. Dus snijd ik elke pizza in 4.', { toon: avRij(avRond(4), avRond(4), avRond(4)), geluid: 'snij' });
    await a.zeg('knal', 'denk', '<b>Waarom 4?</b> Dan kan ik elke pizza eerlijk uitdelen: iedereen één stuk. Niemand kan boos worden. Zelfs Blik niet.');
    await a.zeg('knal', 'idee', 'Pizza 1: ik krijg een kwart. Pizza 2: nog een kwart. Pizza 3: nog een kwart.', { toon: drie(3), geluid: 'plop' });
    await a.zeg('knal', 'trots', `Drie keer een kwart is ${avBr(3, 4)}. Dus 3 pizza's gedeeld door 4 vrienden = ${avBr(3, 4)}!`, { toon: avRij('3 : 4 =', brG(3, 4)) });
    await a.zeg('knal', 'wow', 'En nu het grote geheim. Harrie, tromgeroffel graag… Het breukstreepje is stiekem een <b>deelteken</b>! Boven: wat je verdeelt. Onder: met hoeveel je bent.', { toon: '<div class="brtruc"><span>🍕 hoeveel pizza\'s?</span><hr><span>🧒 hoeveel kinderen?</span></div>', geluid: 'tover' });
    await a.zeg('blik', 'snap', 'Dus als ik alléén ben met 3 pizza\'s, krijg ik drie eende. Dat is… ALLES. Zie je wel. Mijn plan was gewoon wiskunde.');
  },
  async samen(a) {
    const V = (p, k, br, vis, t, w) => a.vraag({ w: w || 'zap', br: [p, k], t, vis, k: 'vak', breuk: br, vak: br === true ? [{ l: 2 }, { l: 2 }] : [{ l: 2 }], a: br === true ? [p, k] : br[0] == null ? [p] : [k], ok: br === true ? brGelijk(p, k) : null, mis: g => br === true ? (g[0] === k && g[1] === p ? 'br-omgekeerd' : g[0] === 1 ? 'br-enkel' : 'zomaar') : g[0] === 1 ? 'br-enkel' : 'zomaar', hint: 'Boven: hoeveel pizza\'s. Onder: hoeveel kinderen.', waarom: `${p} verdelen met z'n ${k === 5 ? 'vijven' : k + 'en'}.`.replace('3en', 'drieën').replace('8en', 'achten').replace('4en', 'vieren').replace('6en', 'zessen'), stappen: brDeelStap(p, k) });
    await V(2, 3, [2, null], brFeest(2, 3), '2 pizza\'s, 3 kinderen. De teller staat er al. Wat komt er <b>onder</b>?');
    await V(2, 5, [null, 5], brFeest(2, 5), '2 pizza\'s, 5 kinderen. Wat komt er <b>boven</b>?');
    await V(5, 6, true, brFeest(5, 6), 'Nu helemaal jij. Welk deel van een pizza krijgt ieder kind?', 'knal');
    await V(3, 8, true, '', 'Zonder plaatje: <b>3</b> taarten voor <b>8</b> kinderen. Welk deel krijgt ieder?', 'blik');
  },
  gen(niv) {
    const eten = kies([['pizza', 'pizza\'s'], ['taart', 'taarten'], ['meloen', 'meloenen'], ['reep', 'repen'], ['cake', 'cakes']]), mis = (p, k) => g => g[0] === k && g[1] === p ? 'br-omgekeerd' : g[0] === 1 && p > 1 ? 'br-enkel' : g[0] > g[1] ? 'br-omgekeerd' : 'zomaar', hint = 'Boven: hoeveel je verdeelt. Onder: met hoeveel je bent.';
    if (niv <= 1) { const k = rnd(2, 6), p = Math.random() < .5 ? 1 : 2; if (p >= k) return this.gen(1); return { br: [p, k], vis: brFeest(p, k), t: `${p} ${p === 1 ? 'pizza' : 'pizza\'s'} eerlijk delen met ${k} kinderen. Welk deel krijgt <b>ieder</b>?`, k: 'kies', ...brKies([p, k], [[k, p, 'br-omgekeerd'], [1, k, 'br-enkel'], [p, k + 1, 'telfout'], [p, p + k, 'br-deel'], [1, k + 2, 'telfout']], 3), waarom: `${p} : ${k}.`, stappen: brDeelStap(p, k) }; }
    if (niv === 2) { const k = rnd(3, 7), p = rnd(1, k - 1); return { br: [p, k], vis: brFeest(p, k), t: 'Eerlijk delen! Welk deel van een pizza krijgt <b>ieder kind</b>?', k: 'vak', breuk: true, vak: [{ l: 2 }, { l: 2 }], a: [p, k], ok: brGelijk(p, k), mis: mis(p, k), hint, waarom: `${p} pizza${p > 1 ? '\'s' : ''} voor ${k} kinderen.`, stappen: brDeelStap(p, k) }; }
    if (niv === 3) { const k = rnd(3, 10), p = rnd(2, k - 1); return { br: [p, k], w: kies(['zap', 'blik', 'mek', 'knal']), t: `${p} ${eten[1]} voor ${k} kinderen. Welk deel van een ${eten[0]} krijgt ieder kind?`, k: 'vak', breuk: true, vak: [{ l: 2 }, { l: 2 }], a: [p, k], ok: brGelijk(p, k), mis: mis(p, k), hint, waarom: `${p} gedeeld door ${k}.`, stappen: brDeelStap(p, k) }; }
    if (Math.random() < .5) { const k = rnd(3, 9), p = rnd(2, k - 1); return { br: [p, k], w: 'blik', t: `Raadsel! Na het feest zegt Blik: "Ik kreeg precies ${avBr(p, k)} taart." Wat kan er gebeurd zijn?`, k: 'kies', op: shuffle([{ h: `${p} taarten voor ${k} kinderen`, v: 1 }, { h: `${k} taarten voor ${p} kinderen`, v: 2, mis: 'br-omgekeerd' }, { h: `1 taart voor ${p + k} kinderen`, v: 3, mis: 'br-deel' }]), a: 1, waarom: 'Boven de taarten, onder de kinderen.', stappen: brDeelStap(p, k) }; }
    const k = rnd(2, 5), r = rnd(1, k - 1), h = rnd(1, 2), p = h * k + r; return { br: [r, k], vis: brFeest(p, k), t: `Een feest met véél pizza! ${p} pizza's voor ${k} kinderen. Hoeveel krijgt <b>ieder</b>?`, k: 'kies', op: shuffle([{ h: brGem(h, r, k), v: 'g' }, { h: avBr(k, p), v: 'o', mis: 'br-omgekeerd' }, { h: avBr(r, k), v: 'r', mis: 'br-heleweg' }, { h: brGem(p, 1, k), v: 'p', mis: 'zomaar' }]), a: 'g', hint: 'Deel eerst de hele pizza\'s uit. Snijd dan pas de rest.', waarom: `Eerst ${h} hele, en dan nog ${avBr(r, k)}.`, stappen: [[`Deel eerst <b>hele</b> pizza's uit. Ieder krijgt er ${h}. Dan zijn er ${h * k} weg.`], [`Er ${r === 1 ? 'is' : 'zijn'} nog ${r} over voor ${k} kinderen. Dat is ${avBr(r, k)}. Samen ${brGem(h, r, k)}.`]] };
  },
  leguit: () => [
    { f: 'Drie pizza\'s voor vier vrienden? Dan krijgt er één niks. Zielig, maar zo is het leven.', vis: brFeest(3, 4), kies: [
      ['Snijd elke pizza in 4. Iedereen krijgt van elke pizza een stuk.', true, 'Van ELKE pizza! Dus niemand huilt! Ik word er warm van tot in mijn boord.'],
      ['Ja, dan heeft er iemand pech.', false, 'Oké, ik loot. …Ik heb verloren. IK krijg niks? Bij nader inzien vind ik dit een slecht plan.'],
      ['Gooi één pizza weg.', false, 'Weg ermee! …Nu huilt iedereen. Zelfs de pizza.']] },
    { f: `Twee taarten, vijf kinderen. Dat is ${avBr(5, 2)}. De meeste kinderen bovenop!`, vis: brFeest(2, 5), kies: [
      ['De taarten boven, de kinderen onder: twee vijfde.', true, 'Taart boven! Natuurlijk! Als de kinderen bovenop de taart zitten, is hij plat.'],
      ['Klopt, het grootste getal staat altijd boven.', false, 'Dan krijgt ieder kind TWEE EN EEN HALVE taart. Van twee taarten. Ik geloof dat ik de wereld kapot heb gemaakt.'],
      ['Je moet 5 + 2 doen.', false, 'Zeven! Zeven wat? Taartkinderen? Ik ben nu een beetje bang.']] },
    { f: 'Snel, zeg het voordat het door een gat naar buiten valt!', zin: 'Het breukstreepje betekent []. Boven staat wat je [], onder staat met hoeveel je bent.', stukjes: ['gedeeld door', 'verdeelt'], extra: ['einde', 'opeet'], ja: 'Gedeeld door! Dat streepje deed al die tijd gewoon zijn werk. En ik dacht dat het lag te slapen.' }
  ],
  async slot(a) { a.figuren(['blik', 'blij'], ['mek', 'lach'], ['zap', 'blij']); await a.zeg('blik', 'blij', 'Eerlijk delen is eigenlijk best leuk. Iedereen lacht. Raar hè?'); await a.zeg('mek', 'lach', 'Er is nog één olijf over. Eén. Voor vier vrienden.'); await a.zeg('blik', 'zeker', '…<b>HAAL HET MES!</b>', { geluid: 'snij', schud: 1 }); }
};

/* =====================================================================
   6. De sokkenschat – breuken op de lijn
   ===================================================================== */
const brLijnMis = (t, n) => u => u.i === t + 1 || u.i === t - 1 ? 'br-lijn' : u.i === n - t ? 'br-rest' : 'br-lijn';
const brLijnStap = (t, n) => [[`Van 0 tot 1 zijn <b>${n}</b> sprongen. Dat klopt met het getal onder.`, avLijnVis({ van: 0, tot: 1, delen: n })], [`We doen er <b>${t}</b>, want dat staat boven. Tel mee!`, avLijnVis({ van: 0, tot: 1, delen: n, sprong: Array.from({ length: t }, (_, i) => [i / n, (i + 1) / n]) })]];
const BRH6 = {
  id: 'br6', titel: 'De sokkenschat', ico: '🗺️', kan: 'Breuken op een getallenlijn zetten, ook als het meer dan 1 is.', decor: 'strand', prijs: 'schat', prijsnaam: 'De schatkist vol sokken',
  async verhaal(a) {
    a.figuren(['blik', 'wow'], ['koko', 'blij']);
    await a.zeg('blik', 'wow', 'Een SCHATKAART! Gevonden in een fles! Eindelijk word ik rijk!', { geluid: 'tover' });
    await a.zeg('koko', 'denk', `Laat eens zien. "Begin bij de palmboom. Loop ${avBr(3, 4)} <b>kilometer</b> naar de vuurtoren. Graaf!"`, { toon: `<div class="av-boek"><b>SCHATKAART</b><span>Loop ${brG(3, 4)} kilometer</span></div>` });
    await a.zeg('blik', 'zeker', 'Drie, vier… Ik loop gewoon drie-en-een-beetje stappen. HIER is het!', { toon: avFig('blik', 'zeker', 'brmek') });
    await a.zeg('blik', 'denk', '*graaf graaf graaf*', { geluid: 'hap', fx: 'kruim', fxn: 40 });
    await a.zeg('blik', 'sip', 'Een sok.', { toon: '<span class="brem groot">🧦</span>', geluid: 'boing' });
    await a.zeg('koko', 'lach', 'Hij ruikt naar kaas.');
    await a.zeg('blik', 'boos', 'Ik wil geen kaassok! Ik wil GOUD! Waar is drie kwart kilometer? Er ligt hier nergens een stukje pizza om te tellen!');
    await a.zeg('koko', 'idee', 'Een breuk is niet altijd een stuk pizza. Een breuk kan ook een <b>plek</b> zijn. Kijk, ik teken een lijn in het zand.', { toon: avLijnVis({ van: 0, tot: 1, delen: 1 }) });
  },
  async ontdek(a) {
    await a.doe('lijn', { van: 0, tot: 1, delen: 4, ding: '🧭', wie: 'koko', vraag: `Bij 0 staat de palmboom. Bij 1 staat de vuurtoren. De weg is in <b>4</b> gelijke stukken verdeeld. Loop <b>3</b> stukken! Sleep het kompas of tik op de lijn.`, goed: u => u.i === 3 ? true : u.i === 4 ? ['koko', 'denk', 'Dat is de hele weg. Je bent tegen de vuurtoren gelopen. Boing! Iets terug.'] : ['koko', 'denk', `Je hebt ${u.i} ${u.i === 1 ? 'stuk' : 'stukken'} gelopen. We zoeken er 3.`] });
    await a.zeg('blik', 'trots', 'GRAVEN! *graaf graaf*', { toon: '<span class="brem groot">🧦🧦</span>', geluid: 'hap', fx: 'kruim', fxn: 40 });
    await a.zeg('blik', 'boos', 'TWEE sokken?! Maar we zaten goed!'); await a.zeg('koko', 'blij', 'Op de achterkant staat nog een aanwijzing. Er zijn meer plekken!');
    await a.doe('lijn', { van: 0, tot: 1, delen: 8, ding: '🧭', wie: 'koko', vraag: `Nu is de weg in <b>8</b> stukken verdeeld. Ga naar ${avBr(6, 8)}.`, goed: u => u.i === 6 ? true : ['koko', 'denk', `Tel de sprongen vanaf 0. De noemer is 8, de teller is 6. Jij staat nu bij ${u.i}.`] });
    await a.zeg('blik', 'war', 'Wacht eens. Dat is <b>precies</b> dezelfde plek als net! Daar ligt mijn kuil nog!', { toon: `<div class="brtrap">${avLijnVis({ van: 0, tot: 1, delen: 4, merk: [[.75, '3/4', '#D62F68']] })}${avLijnVis({ van: 0, tot: 1, delen: 8, merk: [[.75, '6/8', '#1B7FC4']] })}</div>` });
    await a.zeg('koko', 'trots', `Goed gezien! ${avBr(3, 4)} en ${avBr(6, 8)} zijn twee namen voor <b>dezelfde plek</b>. Kleinere sprongen, maar dan wel meer.`);
  },
  async kijk(a) {
    await a.zeg('koko', 'blij', `Zo zoek ik altijd een plek. Stel: ${avBr(2, 5)}. Ik kijk eerst <b>onder</b>: 5. Dus van 0 tot 1 maak ik 5 even grote sprongen.`, { toon: avLijnVis({ van: 0, tot: 1, delen: 5 }) });
    await a.zeg('koko', 'idee', 'Dan <b>boven</b>: 2. Ik begin bij 0 en spring twee keer. Hop, hop. Hier!', { toon: avLijnVis({ van: 0, tot: 1, delen: 5, sprong: [[0, .2], [.2, .4]], merk: [[.4, '2/5', '#D62F68']] }), geluid: 'boing' });
    await a.zeg('koko', 'denk', '<b>Waarom</b> tel ik sprongen en geen streepjes? Omdat ik bij 0 nog niet gesprongen heb. Het eerste streepje is de start.');
    await a.zeg('blik', 'zeker', 'En als ik door de vuurtoren heen ren? Voorbij de 1?', { toon: avLijnVis({ van: 0, tot: 2, delen: 4 }) });
    await a.zeg('koko', 'lach', `Dat kan! Dan heb je één hele weg gelopen, en nog een stukje. Bijvoorbeeld ${brGem(1, 1, 4)}: <b>één hele en een kwart</b>.`, { toon: avLijnVis({ van: 0, tot: 2, delen: 4, sprong: [[0, 1, '#5B8DEF'], [1, 1.25]], merk: [[1.25, '1 en 1/4', '#D62F68']] }), geluid: 'plop' });
    await a.kies('blik', 'denk', `Dus waar ligt ${brGem(2, 1, 2)}?`, [['Tussen 2 en 3, precies in het midden', true, ['blik', 'trots', 'Twee hele en een halve. Dat is ver lopen op kaassokken.']], ['Tussen 0 en 1', false, ['koko', 'denk', 'Er staat een 2 voor. Je moet dus eerst 2 <b>hele</b> stukken lopen.']]]);
  },
  async samen(a) {
    const L = (t, n, tx, extra) => a.vraag({ w: 'koko', br: [t, n], t: tx, k: 'doe', ding: 'lijn', o: { van: 0, tot: 1, delen: n, ding: '🧭', ...extra }, goed: u => u.i === t, a: 1, antw: avBr(t, n), mis: brLijnMis(t, n), waarom: `${t} sprongen van de ${n}.`, stappen: brLijnStap(t, n) });
    await L(2, 3, `De lijn is al verdeeld in derden. Ga naar ${avBr(2, 3)}. Twee sprongen!`);
    await L(4, 6, `Ga naar ${avBr(4, 6)}. Tel je sprongen zachtjes mee.`);
    await a.vraag({ w: 'blik', br: [5, 8], t: 'Omgekeerd! Ik sta bij de stip. Welke breuk is dat?', vis: avLijnVis({ van: 0, tot: 1, delen: 8, merk: [[5 / 8, '?', '#D62F68']] }), k: 'vak', breuk: true, vak: [{ l: 2 }, { l: 2 }], a: [5, 8], ok: brGelijk(5, 8), mis: g => g[0] === 6 || g[1] === 9 ? 'br-lijn' : brMis(5, 8)(g), waarom: '8 sprongen tot de 1, en ik deed er 5.', stappen: brLijnStap(5, 8) });
    await a.vraag({ w: 'koko', br: [1, 4], t: `De laatste aanwijzing! De schat ligt op ${brGem(1, 3, 4)}.`, k: 'doe', ding: 'lijn', o: { van: 0, tot: 2, delen: 4, ding: '🧭' }, goed: u => u.i === 7, a: 1, antw: brGem(1, 3, 4), mis: u => u.i === 3 ? 'br-heleweg' : 'br-lijn', waarom: 'Eén hele, en dan nog drie kwart.', stappen: [[`Loop eerst naar de <b>1</b>.`, avLijnVis({ van: 0, tot: 2, delen: 4, sprong: [[0, 1, '#5B8DEF']] })], ['En dan nog <b>3</b> kleine sprongen.', avLijnVis({ van: 0, tot: 2, delen: 4, sprong: [[0, 1, '#5B8DEF'], [1, 1.25], [1.25, 1.5], [1.5, 1.75]] })]] });
    await a.zeg('blik', 'wow', '*GRAAF GRAAF GRAAF* …KLONK! Ik raak iets hards! Een KIST!', { toon: '<span class="brem groot">🧰</span>', geluid: 'trom', schud: 1 });
    await a.zeg('blik', 'schrik', '…Hij zit vol <b>sokken</b>.', { toon: '<span class="brem groot">🧦🧦🧦🧦🧦</span>', geluid: 'boing' });
    await a.zeg('koko', 'lach', 'Maar kijk, Blik! Elke sok heeft een <b>maatje</b>. Dít is waar alle kwijtgeraakte sokken van de hele wereld naartoe gaan!'); await a.zeg('blik', 'hart', 'Mijn blauwe! Mijn blauwe sok! Ik zoek je al twee jaar!', { fx: 'feest', geluid: 'feest' });
  },
  gen(niv) {
    if (niv <= 1) { const n = rnd(3, 6), t = rnd(1, n - 1); return { br: [t, n], w: 'koko', t: `Zet het kompas op ${avBr(t, n)}.`, k: 'doe', ding: 'lijn', o: { van: 0, tot: 1, delen: n, ding: '🧭' }, goed: u => u.i === t, a: 1, antw: avBr(t, n), mis: brLijnMis(t, n), waarom: `${t} sprongen van de ${n}.`, stappen: brLijnStap(t, n) }; }
    if (niv === 2) { const n = rnd(4, 10), t = rnd(1, n - 1); return { br: [t, n], w: 'blik', t: 'Ik sta bij de stip. Bij welke <b>breuk</b> sta ik?', vis: avLijnVis({ van: 0, tot: 1, delen: n, merk: [[t / n, '?', '#D62F68']] }), k: 'vak', breuk: true, vak: [{ l: 2 }, { l: 2 }], a: [t, n], ok: brGelijk(t, n), mis: g => g[0] === t + 1 || g[1] === n + 1 ? 'br-lijn' : brMis(t, n)(g) === 'telfout' ? 'br-lijn' : brMis(t, n)(g), waarom: `${n} sprongen tot de 1, en ${t} gedaan.`, stappen: brLijnStap(t, n) }; }
    if (niv === 3) { const n = rnd(2, 5), h = rnd(1, 2), t = rnd(1, n - 1), i = h * n + t; const st = [[`Loop eerst naar de <b>${h}</b>. Dat zijn de hele stappen.`, avLijnVis({ van: 0, tot: 3, delen: n, sprong: Array.from({ length: h }, (_, j) => [j, j + 1, '#5B8DEF']) })], [`En dan nog <b>${t}</b> kleine ${t === 1 ? 'sprong' : 'sprongen'}.`, avLijnVis({ van: 0, tot: 3, delen: n, sprong: [...Array.from({ length: h }, (_, j) => [j, j + 1, '#5B8DEF']), ...Array.from({ length: t }, (_, j) => [h + j / n, h + (j + 1) / n])] })]];
      if (Math.random() < .5) return { br: [t, n], w: 'koko', t: `De schat ligt op ${brGem(h, t, n)}. Zet het kompas goed.`, k: 'doe', ding: 'lijn', o: { van: 0, tot: 3, delen: n, ding: '🧭' }, goed: u => u.i === i, a: 1, antw: brGem(h, t, n), mis: u => u.i === t ? 'br-heleweg' : 'br-lijn', waarom: `${h} hele, en dan nog ${t} ${t === 1 ? 'sprong' : 'sprongen'}.`, stappen: st };
      return { br: [t, n], w: 'blik', t: 'Waar sta ik nu? Kies het goede getal.', vis: avLijnVis({ van: 0, tot: 3, delen: n, merk: [[h + t / n, '?', '#D62F68']] }), k: 'kies', op: shuffle([{ h: brGem(h, t, n), v: 'g' }, { h: avBr(t, n), v: 'w', mis: 'br-heleweg' }, { h: brGem(h, t, n + 1), v: 's', mis: 'br-lijn' }, { h: brGem(h === 1 ? 2 : 1, t, n), v: 'h', mis: 'br-heleweg' }]), a: 'g', waarom: `Voorbij de ${h}, en dan nog ${avBr(t, n)}.`, stappen: st }; }
    const m = kies([[1, 2], [1, 3], [2, 3], [1, 4], [3, 4], [1, 5]]), f = m[1] <= 2 ? rnd(2, 5) : rnd(2, m[1] >= 5 ? 2 : 3), n = m[1] * f, t = m[0] * f, st = [[`De lijn heeft ${n} kleine sprongen. Voor ${avBr(...m)} verdeel ik hem in <b>${m[1]}</b> grote stukken. Elk groot stuk is ${f} kleine sprongen.`, avLijnVis({ van: 0, tot: 1, delen: n, sprong: Array.from({ length: m[1] }, (_, i) => [i / m[1], (i + 1) / m[1], '#5B8DEF']) })], [`We hebben ${m[0]} ${m[0] === 1 ? 'groot stuk' : 'grote stukken'} nodig. Dat zijn <b>${t}</b> kleine sprongen. ${avBr(...m)} = ${avBr(t, n)}.`]];
    if (Math.random() < .5) return { br: m, w: 'koko', t: `Gemeen! De lijn is in ${n} stukken verdeeld, maar de schat ligt op ${avBr(...m)}. Waar is dat?`, k: 'doe', ding: 'lijn', o: { van: 0, tot: 1, delen: n, ding: '🧭' }, goed: u => u.i === t, a: 1, antw: avBr(t, n), mis: () => 'br-zelfde', waarom: `${avBr(...m)} is dezelfde plek als ${avBr(t, n)}.`, stappen: st };
    return { br: [t, n], w: 'blik', t: `Welke breuk ligt op <b>dezelfde plek</b> als ${avBr(...m)}?`, k: 'kies', ...brKies([t, n], [[m[0], n, 'br-zelfde'], [t + 1, n, 'br-zelfde'], [m[0] + f, m[1] + f, 'br-zelfde'], [n - t, n, 'br-rest'], [Math.max(1, t - 1), n, 'br-zelfde']]), waarom: `Alles is ${f} keer zo vaak gesneden: ${avBr(t, n)}.`, stappen: st };
  },
  leguit: () => [
    { f: `Ik zet ${avBr(1, 2)} op de lijn tussen 1 en 2. Want er staat een 1 en een 2 in!`, vis: avLijnVis({ van: 0, tot: 2, delen: 2, merk: [[1.5, 'Sok', '#D98A2B']] }), kies: [
      ['Een half is minder dan 1. Het ligt midden tussen 0 en 1.', true, 'Minder dan één! Natuurlijk! Een halve boterham is minder dan een boterham. Ik voel me een halve gare.'],
      ['Klopt, precies tussen 1 en 2.', false, 'Dus als ik een halve taart bestel, krijg ik anderhalve taart? Dit is… geweldig. Maar de bakker zegt nee.'],
      ['Een half ligt bij de 12.', false, 'Oké, ik loop door. En door. En door. Mijn voetjes zijn op. Waar is de 12?']] },
    { f: `${avBr(2, 4)} is veel meer dan ${avBr(1, 2)}. Kijk maar, alle getallen zijn groter!`, vis: `<div class="brtrap">${avReep(2, 1)}${avReep(4, 2)}</div>`, kies: [
      ['Het is even veel. De stukken zijn kleiner, maar je hebt er meer.', true, 'Even VEEL? Dus een half heeft een geheime naam? Ik wil ook een geheime naam! Noem mij… Knisper.'],
      ['Klopt, want 4 is meer dan 2.', false, 'Ik leg ze op elkaar en… ze zijn even lang. Mijn hoofd maakt een raar geluidje.'],
      ['Een half is altijd het meest.', false, 'Meer dan alles? Meer dan een hele? Ik ga even liggen.']] },
    { f: 'Nog één keer opschrijven, voor in de schatkist!', zin: 'Op de lijn tel je de [], niet de streepjes. Je begint altijd bij [].', stukjes: ['sprongen', 'nul'], extra: ['sokken', 'tien'], ja: 'Sprongen vanaf nul. En sokken bewaar je in een kist. Ik heb vandaag veel geleerd.' }
  ],
  async slot(a) { a.figuren(['blik', 'trots'], ['koko', 'lach'], ['mek', 'blij']); await a.zeg('blik', 'trots', 'Ik ben officieel <b>rijk</b>. Sokkenrijk.'); await a.zeg('mek', 'wow', 'Jij hebt álle breuken-hoofdstukken gedaan! Weet je wat dat betekent? Jij kan pizza, chocola, soep, koekjes, taart én sokken eerlijk verdelen!'); await a.zeg('koko', 'hart', 'Masha danki! Dat is Papiaments voor: heel erg bedankt!', { geluid: 'feest', fx: 'feest' }); }
};
avMis({ 'br-zelfde': { ouder: 'Ziet nog niet dat 1/2 en 2/4 even veel zijn.', tip: 'Vouw een papiertje in tweeën en kleur de helft. Vouw het nog eens dubbel: nu is 2/4 gekleurd. Er is niets bijgekomen!', uit: [
  () => ({ w: 'koko', m: 'idee', t: 'Twee breuken kunnen op <b>dezelfde plek</b> liggen. Kijk maar: ik snijd elk stuk in tweeën. Er zijn meer stukjes, maar het gekleurde deel is even lang gebleven.', vis: `<div class="brtrap">${avReep(3, 1)}${avReep(6, 2)}</div>` }),
  () => ({ w: 'mek', m: 'lach', t: 'Ik krijg een halve pizza. Mama snijdt mijn helft nog een keer door. Heb ik nu <b>meer</b> pizza? Nee! Wel meer stukken. Ik ben er al zo vaak ingetrapt.', vis: avRij(avRond(2, { aan: 1 }), '=', avRond(4, { aan: 2 })) }),
  () => ({ w: 'knal', m: 'idee', t: 'Snijd je alles <b>2 keer</b> zo vaak? Dan heb je ook <b>2 keer</b> zoveel stukjes. Boven keer 2, onder keer 2. Dan blijft het even veel.', vis: avRij(avBr(2, 5, 'mid'), '=', avBr(4, 10, 'mid')) })] } });

avontuur('rekenen/breuken', { titel: 'Het breukenavontuur', ico: '🍕', gids: 'mek', intro: 'Hik! Ik ben Mek. In dit boek red je een geit, een snor en een hele kist koekjes. Met breuken!', h: [BRH1, BRH2, BRH3, BRH4, BRH5, BRH6] });
