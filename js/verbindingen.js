/* Verbindingen: laat zien dat twee onderwerpen hetzelfde idee zijn (een "morph"-filmpje).
   Elk filmpje: hetzelfde voorwerp verandert in het andere (M1-M12 uit de art-direction).
   Puzzel kan niet mislukken: 2-3 opties, een duidelijk goed. Zie SPEC.md. */
{
  const S = (model, say, st, jouw) => jouw ? { say, model, st, jouw } : { say, model, st };
  const T = (say, html) => S('tekst', say, { html });
  const V = (id, a, b, zin, vraag, opties, hint, film) =>
    registerVerbinding(id, { a, b, zin, puzzel: { vraag, opties, goed: 0, hint }, film });
  const B = (lo, hi, step, labels, dots, hops) => ({ lo, hi, step, labels, dots, hops });

  // ---- M6 plus en min, keer en deel: dezelfde weg ----
  V('plus-min-omkeren', 'rekenen/plusmin', 'rekenen/verhaal',
    'Plus en min zijn dezelfde weg: heen en weer.',
    'Je weet: 58 + 27 = 85. Wat is dan 85 − 27?', ['58', '112', '27'], 'Spring dezelfde sprong terug.',
    [S('brug', 'We springen van 58 vooruit met 27 en komen op 85.', B(50, 90, 10, [50, 60, 70, 80, 90], [{ v: 58, label: '58', c: 'a' }, { v: 85, label: '85', c: 'b' }], [{ from: 58, to: 85, label: '+27' }])),
     S('brug', 'Dezelfde sprong terug: 85 min 27 is 58.', B(50, 90, 10, [50, 60, 70, 80, 90], [{ v: 58, label: '58', c: 'ok' }, { v: 85, label: '85', c: 'b' }], [{ from: 85, to: 58, label: '−27' }])),
     T('Plus en min zijn elkaars omgekeerde. Handig voor de check!', '<b>58 + 27 = 85</b><br><b>85 − 27 = 58</b>')]);

  V('verschil-afstand', 'rekenen/plusmin', 'rekenen/meten',
    'Het verschil tussen twee getallen is de afstand ertussen.',
    'Hoe ver is het van 58 naar 83?', ['25', '141', '5'], 'Tel de sprong van 58 naar 83.',
    [S('brug', 'Twee getallen op de lijn: 58 en 83.', B(50, 90, 10, [50, 60, 70, 80, 90], [{ v: 58, label: '58', c: 'a' }, { v: 83, label: '83', c: 'b' }], [])),
     S('brug', 'De afstand ertussen is de sprong: 25.', B(50, 90, 10, [50, 60, 70, 80, 90], [{ v: 58, label: '58', c: 'a' }, { v: 83, label: '83', c: 'b' }], [{ from: 58, to: 83, label: '25' }])),
     T('Verschil is afstand. 83 min 58 is 25.', '<b>83 − 58 = 25</b>')]);

  V('keer-deel-omkeren', 'rekenen/tafels', 'rekenen/delen',
    'Keer en deel zijn elkaars omgekeerde, net als plus en min.',
    '3 × 6 = 18. Wat is dan 18 : 6?', ['3', '12', '24'], 'Hoeveel rijen van 6 passen in 18?',
    [S('blokken', '3 rijen van 6 blokjes. Samen zijn dat 18.', { rijen: 3, kolommen: 6, kleur: 'a' }),
     S('blokken', 'Verdeel de 18 weer in rijen van 6. Dat zijn 3 rijen.', { rijen: 3, kolommen: 6, kleur: 'a', split: 3 }),
     T('Keer en deel horen bij elkaar.', '<b>3 × 6 = 18</b><br><b>18 : 6 = 3</b>')]);

  V('keer-sprongen', 'rekenen/tafels', 'rekenen/plusmin',
    'Keersommen zijn gewoon sprongen van dezelfde grootte.',
    '4 sprongen van 3. Waar kom je uit?', ['12', '7', '34'], 'Tel in 3-sprongen: 3, 6, 9, ...',
    [S('brug', 'Eén sprong van 3, nog een sprong van 3.', B(0, 15, 3, [0, 3, 6, 9, 12, 15], [{ v: 0, label: '0', c: 'a' }], [{ from: 0, to: 3, label: '3' }, { from: 3, to: 6, label: '3' }])),
     S('brug', 'Vier sprongen van 3. Dat is 4 × 3 = 12.', B(0, 15, 3, [0, 3, 6, 9, 12, 15], [{ v: 0, label: '0', c: 'a' }, { v: 12, label: '12', c: 'ok' }], [{ from: 0, to: 3, label: '3' }, { from: 3, to: 6, label: '3' }, { from: 6, to: 9, label: '3' }, { from: 9, to: 12, label: '3' }]))]);

  // ---- M1 getallenlijn naar thermometer, onder nul ----
  V('lijn-onder-nul', 'rekenen/onder0', 'rekenen/plusmin',
    'De getallenlijn gaat links van de 0 gewoon door.',
    'Wat is 2 − 5?', ['−3', '3', '7'], 'Eerst 2 naar 0, dan nog 3 verder.',
    [S('brug', 'We beginnen op 2 en gaan 5 terug.', B(-6, 6, 1, [-6, -3, 0, 3, 6], [{ v: 2, label: '2', c: 'a' }], [])),
     S('brug', 'Eerst 2 terug naar de 0.', B(-6, 6, 1, [-6, -3, 0, 3, 6], [{ v: 2, label: '2', c: 'a' }, { v: 0, label: '0', c: 'ok' }], [{ from: 2, to: 0, label: '−2' }])),
     S('brug', 'Dan nog 3 terug: je komt onder de nul, op −3.', B(-6, 6, 1, [-6, -3, 0, 3, 6], [{ v: 2, label: '2', c: 'a' }, { v: -3, label: '−3', c: 'ijs' }], [{ from: 2, to: 0, label: '−2' }, { from: 0, to: -3, label: '−3' }]))]);

  V('onder-nul-thermometer', 'rekenen/onder0', 'rekenen/meten',
    'Een thermometer is een getallenlijn die rechtop staat.',
    'Het is −3 graden. Het wordt 5 graden warmer. Hoe warm is het dan?', ['2 graden', '−8 graden', '8 graden'], 'Spring van −3 vijf omhoog.',
    [S('brug', 'Op de getallenlijn staat −3 links van de nul.', B(-5, 5, 1, [-5, 0, 5], [{ v: -3, label: '−3', c: 'ijs' }], [])),
     S('thermo', 'Draai de lijn rechtop: −3 is nu 3 graden onder nul.', { lo: -5, hi: 5, val: -3, labels: [-5, 0, 5] }),
     S('thermo', 'Het wordt 5 graden warmer: −3 plus 5 is 2.', { lo: -5, hi: 5, val: 2, labels: [-5, 0, 5] })]);

  V('onder-nul-lift', 'rekenen/onder0', 'rekenen/verhaal',
    'Een lift is een getallenlijn: beneden de begane grond is onder nul.',
    'Je staat op verdieping 2 en gaat 3 omlaag. Waar kom je uit?', ['−1', '5', '1'], 'Eerst 2 omlaag naar 0, dan nog 1.',
    [S('thermo', 'De lift staat op verdieping 2. De begane grond is 0.', { lo: -3, hi: 5, val: 2, labels: [-3, 0, 5] }),
     S('thermo', 'Drie verdiepingen omlaag: 2 min 3 is −1.', { lo: -3, hi: 5, val: -1, labels: [-3, 0, 5] }),
     T('Min één is de parkeergarage onder de grond.', '<b>2 − 3 = −1</b>')]);

  V('onder-nul-schuld', 'rekenen/onder0', 'rekenen/geld',
    'Als je te weinig geld hebt, kom je onder nul uit.',
    'Je hebt 5 euro en betaalt 8 euro. Hoeveel euro mis je?', ['3 euro', '13 euro', '5 euro'], 'Loop van 5 naar 0 en dan verder.',
    [S('geld', 'Je hebt 5 euro in je zak.', { centen: [500] }),
     S('brug', 'Het boek kost 8 euro. Je springt 8 terug vanaf 5.', B(-5, 5, 1, [-5, 0, 5], [{ v: 5, label: '5', c: 'a' }, { v: -3, label: '−3', c: 'ijs' }], [{ from: 5, to: -3, label: '−8' }])),
     T('Je komt 3 euro tekort. Dat is −3.', '<b>5 − 8 = −3</b>')]);

  V('thermometer-komma', 'rekenen/meten', 'rekenen/breuken',
    'Tussen twee hele graden zitten kommagetallen.',
    'Welk getal ligt in het midden tussen 27 en 28?', ['27,5', '27,2', '28,5'], 'Het midden is een half.',
    [S('thermo', 'De thermometer staat tussen 27 en 28 graden.', { lo: 20, hi: 30, val: 27.5, labels: [20, 25, 30] }),
     S('brug', 'Zoom in: het midden tussen 27 en 28 is 27,5.', B(27, 28, 0.1, [27, 27.5, 28], [{ v: 27.5, label: '27,5', c: 'ok' }], [])),
     T('Kommagetallen liggen tussen de hele getallen in.', '<b>27 &lt; 27,5 &lt; 28</b>')]);

  // ---- M5 rechthoek, tafels, splitsen ----
  V('tafel-rechthoek', 'rekenen/tafels', 'rekenen/opp',
    'Een keersom is een rechthoek vol blokjes.',
    '4 rijen van 6 blokjes. Hoeveel blokjes?', ['24', '10', '46'], 'Dat is 4 × 6.',
    [S('blokken', 'Vier rijen van zes blokjes.', { rijen: 4, kolommen: 6, kleur: 'a' }),
     S('blokken', 'Schuif ze tegen elkaar: een rechthoek van 4 bij 6.', { rijen: 4, kolommen: 6, kleur: 'a' }),
     T('Het aantal blokjes is 4 × 6 = 24.', '<b>4 × 6 = 24</b>')]);

  V('rechthoek-splitsen', 'rekenen/tafels', 'rekenen/splitsen',
    'Een moeilijke keersom knip je in twee makkelijke rechthoeken.',
    '12 × 4 = 10 × 4 + 2 × 4. Wat is dat samen?', ['48', '24', '80'], '40 plus 8.',
    [S('blokken', '4 rijen van 12 blokjes is een grote rechthoek.', { rijen: 4, kolommen: 12, kleur: 'a' }),
     S('blokken', 'Knip na 10: 10 × 4 is 40 en 2 × 4 is 8.', { rijen: 4, kolommen: 12, kleur: 'a', split: 10 }),
     T('Samen 40 plus 8 is 48.', '<b>12 × 4 = 40 + 8 = 48</b>')]);

  V('rechthoek-breuk', 'rekenen/opp', 'rekenen/breuken',
    'Een rechthoek in gelijke stukken is een breuk.',
    'Een rechthoek is in 4 gelijke delen gesneden. Wat is 1 deel?', ['1/4', '1/5', '4/1'], 'Het onderste getal is het aantal delen.',
    [S('blokken', 'Een rechthoek van 2 rijen en 4 kolommen.', { rijen: 2, kolommen: 4, kleur: 'a', split: 1 }),
     S('strook', 'Leg hem plat als strook: 4 gelijke delen, 1 deel gekleurd.', { stroken: [{ n: 4, kleur: [0], label: '1/4' }], onder: [] }),
     T('Eén van de vier gelijke delen is 1/4.', '<b>1/4</b>')]);

  V('keer25-kwart', 'rekenen/tafels', 'rekenen/geld',
    'Keer 25 is een kwart van keer 100.',
    'Wat is 8 × 25?', ['200', '100', '33'], '4 keer 25 is 100. Dus 8 keer is twee keer zoveel.',
    [S('geld', 'Vier munten van 25 cent zijn samen 100 cent.', { centen: [25, 25, 25, 25] }),
     S('tabel', '4 × 25 = 100, dus 8 × 25 is twee keer zoveel.', { rijen: [['munten', 4, 8], ['cent', 100, 200]], pijlen: [{ van: 1, naar: 2, label: '×2' }] }),
     T('25 is een kwart van 100.', '<b>8 × 25 = 200</b>')]);

  V('analogie-nullen', 'rekenen/tafels', 'rekenen/groot',
    'Met nullen erbij blijft het hetzelfde sommetje.',
    '3 × 4 = 12. Wat is 300 × 4?', ['1200', '312', '120'], 'Zet de twee nullen erachter.',
    [S('tabel', '3 × 4 is 12. Maak de 3 tien keer groter: 30 × 4.', { rijen: [['getal', 3, 30, 300], ['× 4', 12, 120, 1200]], pijlen: [{ van: 1, naar: 2, label: '×10' }] }),
     S('tabel', 'Nog eens tien keer groter: 300 × 4 is 1200.', { rijen: [['getal', 3, 30, 300], ['× 4', 12, 120, 1200]], pijlen: [{ van: 2, naar: 3, label: '×10' }] }),
     T('Dezelfde tafelsom, alleen nullen erbij.', '<b>3 × 4 = 12 &rarr; 300 × 4 = 1200</b>')]);

  V('schatten-controleren', 'rekenen/tafels', 'rekenen/groot',
    'Schatten laat zien of je antwoord kan kloppen.',
    'Je schat 100 × 60 = 6000. Welk antwoord op 99 × 61 past daarbij?', ['6.039', '603', '60.390'], 'Het antwoord ligt dicht bij 6000.',
    [T('Schat eerst: 99 is bijna 100 en 61 is bijna 60.', '<b>100 × 60 = 6000</b>'),
     S('brug', 'Het echte antwoord ligt vlak bij je schatting.', B(5900, 6100, 50, [5900, 6000, 6100], [{ v: 6000, label: 'schat', c: 'a' }, { v: 6039, label: '6039', c: 'ok' }], [])),
     T('99 × 61 is 6039. Dat past bij je schatting.', '<b>99 × 61 = 6039</b>')]);

  // ---- M2/M3/M7 strook, breuk, komma, geld, meten, procent ----
  V('breuk-delen', 'rekenen/breuken', 'rekenen/delen',
    'Een breuk van een getal is eerst delen, dan keer.',
    '3/4 van 12: eerst 12 : 4 = 3. Wat is dan 3 × 3?', ['9', '7', '12'], 'Drie delen van 3.',
    [S('strook', 'Een strook van 12 in 4 gelijke delen. Elk deel is 3.', { stroken: [{ n: 4, kleur: [], label: '12' }], onder: ['3', '3', '3', '3'] }),
     S('strook', 'Neem 3 van de 4 delen: 3 keer 3 is 9.', { stroken: [{ n: 4, kleur: [0, 1, 2], label: '3/4' }], onder: ['3', '3', '3', '3'] }),
     T('3/4 van 12 is 9.', '<b>12 : 4 = 3, 3 × 3 = 9</b>')]);

  V('breuk-komma', 'rekenen/taart', 'rekenen/breuken',
    'Een breuk en een kommagetal kunnen dezelfde plek op de lijn hebben.',
    'Welk kommagetal is 1/4?', ['0,25', '0,4', '1,4'], '1 gedeeld door 4.',
    [S('taart', 'Een taart in 4 gelijke punten. Eén punt is 1/4.', { n: 4, kleur: [0] }),
     S('strook', 'Leg de punten als strook op de lijn van 0 tot 1.', { stroken: [{ n: 4, kleur: [0], label: '1/4' }], onder: [] }),
     S('brug', 'Op de lijn staat 1/4 op 0,25. Zelfde plek, andere naam.', B(0, 1, 0.25, [0, 0.25, 0.5, 0.75, 1], [{ v: 0.25, label: '0,25', c: 'ok' }], []))]);

  V('komma-geld', 'rekenen/breuken', 'rekenen/geld',
    'Bij 3,25 is elk cijfer een soort munt.',
    'Hoeveel cent is 3,25 euro?', ['325', '35', '3025'], '3 euro is 300 cent.',
    [S('plaats', 'Het getal 3,25 uit elkaar: 3 hele, 2 tienden, 5 honderdsten.', { getal: '3,25', uit: true }),
     S('geld', 'Dezelfde stukjes als munten: 2 euro, 1 euro, 20 cent, 5 cent.', { centen: [200, 100, 20, 5] }),
     T('3 euro en 25 cent is 325 cent.', '<b>3,25 euro = 325 cent</b>')]);

  V('komma-meten', 'rekenen/breuken', 'rekenen/meten',
    'Bij 2,37 meter is elk cijfer een stukje van de meter.',
    '2,37 m is 2 m en hoeveel cm?', ['37 cm', '3,7 cm', '237 cm'], 'Twee cijfers achter de komma zijn centimeters.',
    [S('plaats', '2,37 uit elkaar: 2 meter, 3 decimeter, 7 centimeter.', { getal: '2,37', uit: true }),
     S('brug', 'Op de meetlat ligt 2,37 tussen 2 en 3.', B(2, 3, 0.1, [2, 2.5, 3], [{ v: 2.37, label: '2,37', c: 'ok' }], [])),
     T('2,37 m is 2 m en 37 cm.', '<b>2,37 m = 2 m 37 cm</b>')]);

  V('gewicht-komma', 'rekenen/meten', 'rekenen/breuken',
    'Een half kilo is 0,5 kilo en ook 500 gram.',
    '1,5 kg is hoeveel gram?', ['1500', '150', '15'], '1 kg is 1000 gram, een half kg is 500.',
    [S('plaats', '1,5 kilo: 1 heel kilo en 5 tienden.', { getal: '1,5', uit: true }),
     S('brug', 'Op de lijn van 1 tot 2 kilo ligt 1,5 in het midden.', B(1, 2, 0.5, [1, 1.5, 2], [{ v: 1.5, label: '1,5', c: 'ok' }], [])),
     T('1000 gram plus 500 gram is 1500 gram.', '<b>1,5 kg = 1500 g</b>')]);

  V('breuk-verhouding', 'rekenen/breuken', 'rekenen/verhouding',
    '4 van de 5 is hetzelfde als de breuk 4/5.',
    '4 van de 5 punten van de taart zijn gegeten. Welke breuk is dat?', ['4/5', '5/4', '1/5'], 'Eerst het deel, dan het geheel.',
    [S('taart', 'De taart heeft 5 punten. Er zijn er 4 gegeten.', { n: 5, kleur: [0, 1, 2, 3] }),
     S('strook', 'Op een strook zie je het ook: 4 van de 5 delen.', { stroken: [{ n: 5, kleur: [0, 1, 2, 3], label: '4/5' }], onder: [] }),
     T('4 van de 5 schrijf je als 4/5.', '<b>4 van de 5 = 4/5</b>')]);

  V('verhouding-procent', 'rekenen/verhouding', 'rekenen/procenten',
    'Alvast voor groep 7: 80 van 100 noem je 80%.',
    '4 van de 5 is hetzelfde als … van de 100.', ['80', '45', '20'], 'Maak 5 tot 100: keer 20.',
    [S('tabel', 'Alvast voor groep 7: 4 van de 5. Alles keer 20 erbij.', { rijen: [['gegeten', 4, 80], ['alles', 5, 100]], pijlen: [{ van: 1, naar: 2, label: '×20' }] }),
     T('4 van de 5 is 80 van de 100. Dat heet 80 procent.', '<b>4/5 = 80 van 100 = 80%</b>')]);

  V('vier-namen-half', 'rekenen/breuken', 'rekenen/procenten',
    'Een half heeft vier namen: 1/2, 0,5, 50 van 100 en 50%.',
    'Welk getal is hetzelfde als 1/2?', ['0,5', '0,2', '2,1'], 'Een half is de helft van 1.',
    [S('strook', 'Een strook in 2 gelijke delen. Eén deel is 1/2.', { stroken: [{ n: 2, kleur: [0], label: '1/2' }], onder: [] }),
     S('brug', 'Op de lijn van 0 tot 1 staat het in het midden: 0,5.', B(0, 1, 0.5, [0, 0.5, 1], [{ v: 0.5, label: '0,5', c: 'ok' }], [])),
     T('Alvast voor groep 7: ook 50 van de 100 is 50%.', '<b>1/2 = 0,5 = 50 van 100 = 50%</b>')]);

  // ---- M4 verhoudingstabel ----
  V('tabel-tafels', 'rekenen/verhouding', 'rekenen/tafels',
    'Een verhoudingstabel is een rij tafelsommen.',
    '1 zakje heeft 6 snoepjes. Hoeveel snoepjes zitten in 4 zakjes?', ['24', '10', '64'], '4 keer 6.',
    [S('tabel', '1 zakje, 6 snoepjes. Bij 2 zakjes is alles keer 2.', { rijen: [['zakjes', 1, 2, 4], ['snoepjes', 6, 12, 24]], pijlen: [{ van: 1, naar: 2, label: '×2' }] }),
     S('tabel', 'Nog eens keer 2: 4 zakjes en 24 snoepjes.', { rijen: [['zakjes', 1, 2, 4], ['snoepjes', 6, 12, 24]], pijlen: [{ van: 1, naar: 2, label: '×2' }, { van: 2, naar: 3, label: '×2' }] })]);

  V('tabel-prijs', 'rekenen/verhouding', 'rekenen/geld',
    'Een verhoudingstabel rekent prijzen uit: zoveel kilo, zoveel euro.',
    '1 kg kost 1,50. Wat kosten 4 kg?', ['6 euro', '5,50 euro', '1,54 euro'], '4 keer 1,50.',
    [S('tabel', '1 kilo kost 1,50. Twee kilo kost twee keer zoveel.', { rijen: [['kg', 1, 2, 4], ['€', 1.5, 3, 6]], pijlen: [{ van: 1, naar: 2, label: '×2' }] }),
     S('tabel', 'Vier kilo is weer keer 2: 6 euro.', { rijen: [['kg', 1, 2, 4], ['€', 1.5, 3, 6]], pijlen: [{ van: 1, naar: 2, label: '×2' }, { van: 2, naar: 3, label: '×2' }] }),
     S('geld', 'Je betaalt met 5 euro en 1 euro. Samen 6 euro.', { centen: [500, 100] })]);

  V('tabel-schaal', 'rekenen/verhouding', 'rekenen/schaal',
    'Een schaal is een verhoudingstabel: kaart en echt.',
    '1 cm op de kaart is 5 m echt. Hoeveel m is 4 cm?', ['20 m', '9 m', '45 m'], '4 keer 5.',
    [S('tabel', '1 cm op de kaart is 5 meter echt.', { rijen: [['kaart cm', 1, 2, 4], ['echt m', 5, 10, 20]], pijlen: [{ van: 1, naar: 2, label: '×2' }] }),
     S('tabel', 'Vier cm op de kaart is 20 meter in het echt.', { rijen: [['kaart cm', 1, 2, 4], ['echt m', 5, 10, 20]], pijlen: [{ van: 1, naar: 2, label: '×2' }, { van: 2, naar: 3, label: '×2' }] })]);

  V('tabel-breuk', 'rekenen/verhouding', 'rekenen/breuken',
    'Een breuk van een getal vul je in een verhoudingstabel in.',
    '1/4 van 12 is 3. Wat is 3/4 van 12?', ['9', '7', '15'], '3 keer 3.',
    [S('tabel', '1/4 van 12 is 3. Twee kwart is twee keer zoveel.', { rijen: [['kwarten', 1, 2, 3], ['van 12', 3, 6, 9]], pijlen: [{ van: 1, naar: 2, label: '×2' }] }),
     S('tabel', 'Drie kwart is drie keer 3: dat is 9.', { rijen: [['kwarten', 1, 2, 3], ['van 12', 3, 6, 9]], pijlen: [{ van: 1, naar: 3, label: '×3' }] })]);

  V('snelheid-tabel', 'rekenen/snelheid', 'rekenen/verhouding',
    'Snelheid is een verhoudingstabel: kilometers per uur.',
    'Een bus rijdt 60 km per uur. Hoeveel km in 2 uur?', ['120', '62', '30'], '2 keer 60.',
    [S('tabel', '60 km in 1 uur. Na 2 uur is het twee keer zoveel.', { rijen: [['uur', 1, 2, 3], ['km', 60, 120, 180]], pijlen: [{ van: 1, naar: 2, label: '×2' }] }),
     S('tabel', 'Na 3 uur ben je 180 km verder.', { rijen: [['uur', 1, 2, 3], ['km', 60, 120, 180]], pijlen: [{ van: 1, naar: 3, label: '×3' }] })]);

  V('rest-breuk', 'rekenen/delen', 'rekenen/breuken',
    'Een rest bij delen is een stukje van een heel: een breuk.',
    '14 : 4 = 3 rest 2. Hoe schrijf je het met een breuk?', ['3 2/4', '3 4/2', '2 3/4'], 'De rest 2 verdeel je over 4.',
    [T('14 koekjes eerlijk over 4 kinderen: ieder krijgt 3, rest 2.', '<b>14 : 4 = 3 rest 2</b>'),
     S('taart', 'De 2 koekjes die overblijven deel je nog in 4 stukken: 2/4.', { n: 4, kleur: [0, 1] }),
     T('Dus ieder krijgt 3 en 2/4. Dat is 3 en een half.', '<b>14 : 4 = 3 2/4</b>')]);

  // ---- klok ----
  V('klok-breuk', 'rekenen/klok', 'rekenen/breuken',
    'Een kwartier is een kwart van een uur.',
    'Een kwartier is welk deel van een uur?', ['1/4', '1/2', '1/15'], 'Een uur heeft 60 minuten, een kwartier 15.',
    [S('klok', 'Een hele ronde van de grote wijzer is een uur.', { h: 3, m: 0, sector: { van: 0, tot: 60 } }),
     S('klok', 'Kwart over drie: de wijzer is 15 minuten opgeschoven.', { h: 3, m: 15, sector: { van: 0, tot: 15 } }),
     S('taart', 'De klok is een taart. Een kwartier is 1 punt van de 4.', { n: 4, kleur: [0] })]);

  V('klok-graden', 'rekenen/klok', 'rekenen/meten',
    'Voor de grote wijzer is een kwartier 90 graden.',
    'Hoeveel graden draait de grote wijzer in een kwartier?', ['90', '15', '60'], 'Een kwart van de ronde van 360 graden.',
    [S('klok', 'Een hele ronde van de wijzer is 360 graden.', { h: 12, m: 0, sector: { van: 0, tot: 60 } }),
     S('klok', 'Vijf minuten is 30 graden. Twaalf keer 30 is 360.', { h: 12, m: 5, sector: { van: 0, tot: 5 } }),
     S('klok', 'Een kwartier is 3 keer 30 graden, dus 90 graden.', { h: 12, m: 15, sector: { van: 0, tot: 15 } })]);

  V('klok-lijn', 'rekenen/klok', 'rekenen/plusmin',
    'Tijd uitrekenen werkt als springen op de getallenlijn.',
    'Van 8:45 tot 9:30: hoeveel minuten?', ['45', '15', '85'], 'Eerst naar het hele uur, dan verder.',
    [S('klok', 'Het is 8:45. We willen weten hoe lang het duurt tot 9:30.', { h: 8, m: 45, sector: { van: 45, tot: 60 } }),
     S('brug', 'Spring eerst naar 9:00: 15 minuten. Dan nog 30.', B(0, 60, 15, [0, 15, 30, 45, 60], [{ v: 0, label: '8:45', c: 'a' }, { v: 15, label: '9:00', c: 'b' }, { v: 45, label: '9:30', c: 'ok' }], [{ from: 0, to: 15, label: '15 min' }, { from: 15, to: 45, label: '30 min' }])),
     T('15 plus 30 is 45 minuten.', '<b>15 + 30 = 45 min</b>')]);

  // ---- M10, M9, M11, grafiek ----
  V('gemiddelde-eerlijk', 'rekenen/gemiddelde', 'rekenen/delen',
    'Het gemiddelde is eerlijk verdelen.',
    'Stapels van 2, 4, 6 en 8 worden even hoog. Hoe hoog?', ['5', '4', '20'], 'Alles bij elkaar is 20, verdeeld over 4.',
    [S('blokken', 'Vier stapels van verschillende hoogte: 2, 4, 6 en 8.', { stapels: [2, 4, 6, 8], gelijk: false }),
     S('blokken', 'Verdeel eerlijk: elke stapel wordt 5 hoog.', { stapels: [5, 5, 5, 5], gelijk: true }),
     T('Totaal gedeeld door het aantal stapels.', '<b>20 : 4 = 5</b>')]);

  V('grafiek-verhaal', 'rekenen/grafiek', 'rekenen/snelheid',
    'Een grafiek vertelt een verhaal: stilstaan is vlak.',
    'Wat zie je in de grafiek als je stilstaat?', ['Een vlak stuk', 'Een steile lijn', 'Een gat'], 'Dan wordt de afstand niet groter.',
    [S('kaart', 'Je fietst van huis naar het strand en rust onderweg.', { w: 6, h: 3, items: [{ x: 0, y: 1, ico: '🏠', label: 'thuis' }, { x: 5, y: 1, ico: '🏖️', label: 'strand' }], route: [[0, 1], [2, 1], [5, 1]] }),
     S('grafiek', 'Dezelfde fietstocht als lijn: afstand tegen tijd.', { type: 'lijn', punten: [[0, 0], [10, 2], [20, 2], [30, 5]], xl: ['0', '10', '20', '30'], yl: ['0', '2', '5'], titel: 'Fietstocht (min, km)' }),
     T('Rusten is vlak. Hoe steiler de lijn, hoe sneller.', '<b>Vlak = stilstaan</b>')]);

  V('tabel-grafiek', 'rekenen/grafiek', 'rekenen/verhouding',
    'De getallen van een tabel zijn de stippen van een grafiek.',
    'Hoeveel km is het na 3 uur?', ['12', '7', '3'], 'Elk uur komt er 4 km bij.',
    [S('tabel', 'Een fietser rijdt 4 km per uur. Dat staat in de tabel.', { rijen: [['uur', 1, 2, 3], ['km', 4, 8, 12]], pijlen: [{ van: 1, naar: 2, label: '×2' }] }),
     S('grafiek', 'Elk paar uit de tabel is een stip in de grafiek.', { type: 'lijn', punten: [[1, 4], [2, 8], [3, 12]], xl: ['1', '2', '3'], yl: ['0', '4', '8', '12'], titel: 'km per uur' })]);

  // ---- omtrek, oppervlakte ----
  V('omtrek-opp', 'rekenen/opp', 'rekenen/plusmin',
    'Omtrek tel je langs de rand, oppervlakte tel je binnenin.',
    'Een rechthoek is 3 bij 5. Hoe lang is de omtrek?', ['16', '15', '8'], 'Tel 5 + 3 + 5 + 3.',
    [S('blokken', 'Binnenin liggen 3 rijen van 5: 15 blokjes. Dat is de oppervlakte.', { rijen: 3, kolommen: 5, kleur: 'a' }),
     T('De rand loop je rond: 5 plus 3 plus 5 plus 3.', '<b>5 + 3 + 5 + 3 = 16</b>')]);

  V('m2-keer', 'rekenen/opp', 'rekenen/tafels',
    'Oppervlakte is lengte keer breedte, een tafelsom.',
    'Een tuin is 6 m bij 4 m. Hoeveel vierkante meter?', ['24 m²', '10 m²', '20 m'], 'Dat is 4 × 6.',
    [S('blokken', 'Elk blokje is 1 vierkante meter. 4 rijen van 6.', { rijen: 4, kolommen: 6, kleur: 'a' }),
     T('4 keer 6 is 24 vierkante meter.', '<b>4 × 6 = 24 m²</b>')]);

  // ---- geld en meten ----
  V('wisselgeld-aanvullen', 'rekenen/geld', 'rekenen/plusmin',
    'Wisselgeld teruggeven is springen op de lijn naar het bedrag.',
    'Je betaalt 20 euro voor 13,50. Hoeveel krijg je terug?', ['6,50', '7,50', '6,05'], 'Eerst naar 14, dan naar 20.',
    [S('brug', 'Je koopt iets van 13,50 en betaalt 20 euro.', B(13, 20, 1, [13, 14, 15, 20], [{ v: 13.5, label: '13,50', c: 'a' }, { v: 20, label: '20', c: 'b' }], [])),
     S('brug', 'Aanvullen: eerst 0,50 naar 14, dan 6 naar 20.', B(13, 20, 1, [13, 14, 15, 20], [{ v: 13.5, label: '13,50', c: 'a' }, { v: 14, label: '14', c: 'ok' }, { v: 20, label: '20', c: 'b' }], [{ from: 13.5, to: 14, label: '+0,50' }, { from: 14, to: 20, label: '+6' }])),
     S('geld', 'Je krijgt 6 euro en 50 cent terug.', { centen: [500, 100, 50] })]);

  // ---- spelling en taal ----
  V('ij-ee', 'taal/eiij', 'taal/vorm',
    'Hoor je ee in de verleden tijd, dan schrijf je ij.',
    'Bleef heeft ee. Hoe schrijf je het hele werkwoord?', ['blijven (met ij)', 'bleiven (met ei)'], 'ee in de verleden tijd wordt ij.',
    [S('woord', 'Je twijfelt bij blijven: ei of ij?', { delen: ['bl', 'ij', 'ven'], kleur: { 1: 'let' }, label: {} }),
     S('woord', 'Maak de verleden tijd: ik bleef. Je hoort ee!', { delen: ['bl', 'ee', 'f'], kleur: { 1: 'klank' }, label: { 1: 'ee' } }),
     T('Pas op: andersom werkt het niet. Lijnen, lijnde blijft ij.', '<b>bleef (ee) &rarr; blijven (ij)</b>')]);

  V('heid-lijk', 'taal/eiij', 'taal/woordsoort',
    '-heid schrijf je altijd met ei, -lijk en -erij met ij.',
    'Schrijf je -heid met ei of met ij?', ['ei', 'ij'], 'Ezelsbrug: -heid altijd ei.',
    [S('woord', 'Gezondheid: -heid heeft altijd ei.', { delen: ['ge', 'zond', 'heid'], kleur: { 1: 'stam' }, label: { 2: 'altijd ei' } }),
     S('woord', 'Gewoonlijk: -lijk heeft altijd ij.', { delen: ['ge', 'woon', 'lijk'], kleur: { 1: 'stam' }, label: { 2: 'altijd ij' } }),
     S('woord', 'Bakkerij: ook -erij heeft altijd ij.', { delen: ['bak', 'ker', 'ij'], kleur: { 0: 'stam' }, label: { 2: 'altijd ij' } })]);

  V('lettergreep-dubbel', 'taal/dubbel', 'taal/hop',
    'De klinker in de lettergreep bepaalt of je een letter verdubbelt.',
    'Bij bommen klinkt de o kort. Hoeveel m-en schrijf je?', ['twee m-en', 'één m'], 'Korte klank: dubbele medeklinker.',
    [S('woord', 'Bomen: de o is lang, de lettergreep bo is open.', { delen: ['bo', 'men'], kleur: { 0: 'klank' }, label: { 0: 'open' } }),
     S('woord', 'Bommen: de o is kort. De dubbele m sluit de deur.', { delen: ['bom', 'men'], kleur: { 0: 'klank' }, label: { 0: 'dicht' } })]);

  V('langer-dt', 'taal/dt', 'taal/meervoud',
    'Maak het woord langer en je hoort welke letter erbij hoort.',
    'Honden heeft een d. Welke letter schrijf je aan het eind van hond?', ['d', 't'], 'Maak langer: hond, honden.',
    [S('woord', 'Hond of hont? Maak het woord langer.', { delen: ['hon', 'd'], kleur: { 1: 'let' }, label: {} }),
     S('woord', 'Honden: nu hoor je de d duidelijk.', { delen: ['hon', 'den'], kleur: { 1: 'klank' }, label: { 1: 'd' } }),
     T('Dit werkt voor d en t, en ook voor b en p.', '<b>hond &rarr; honden (d)</b><br><b>krab &rarr; krabben (b)</b>')]);

  V('nooit-v-z', 'taal/dt', 'taal/meervoud',
    'Nederlandse woorden eindigen nooit op v of z.',
    'Huizen heeft een z. Hoe schrijf je één huis?', ['huis', 'huiz'], 'Een woord eindigt nooit op z.',
    [S('woord', 'Meervoud: huizen, met een z.', { delen: ['hui', 'zen'], kleur: { 1: 'klank' }, label: { 1: 'z' } }),
     S('woord', 'Eén huis: de z wordt een s.', { delen: ['huis'], kleur: { 0: 'let' }, label: { 0: 'eindigt op s' } }),
     S('woord', 'Brieven wordt één brief: de v wordt een f.', { delen: ['brie', 'f'], kleur: { 1: 'let' }, label: { 1: 'f, niet v' } })]);

  V('stam-t', 'taal/dt', 'taal/vorm',
    'Bij hij, zij en het zet je een t achter de stam.',
    'Ik loop. Hij …', ['loopt', 'loop', 'loopte'], 'Stam plus t.',
    [S('woord', 'Ik loop. De stam is loop.', { delen: ['loop'], kleur: { 0: 'stam' }, label: {} }),
     S('woord', 'Hij loopt: stam plus t.', { delen: ['loop', 't'], kleur: { 0: 'stam' }, label: { 1: 'hij + t' } }),
     S('zin', 'Dezelfde stam, en de t hoort bij hij.', { woorden: ['Hij', 'loopt'], rol: { 0: 'ow', 1: 'pv' } })]);

  V('kofschip-stam', 'taal/kofschip', 'taal/dt',
    "De stam bepaalt de verleden tijd: 't kofschip.",
    'De stam is fiets. Eindigt op s, dus: ik …', ['fietste', 'fietsde'], "s zit in 't kofschip.",
    [S('woord', 'Werken: de stam is werk. Eindigt op k.', { delen: ['werk', 'te'], kleur: { 0: 'stam' }, label: { 1: "k zit in 't kofschip: -te" } }),
     S('woord', 'Spelen: de stam is speel. De l zit er niet in.', { delen: ['speel', 'de'], kleur: { 0: 'stam' }, label: { 1: 'dus -de' } }),
     S('woord', 'Fietsen: de stam is fiets. De s zit in kofschip!', { delen: ['fiets', 'te'], kleur: { 0: 'stam' }, label: { 1: '-te' } })]);

  V('woordfamilie', 'taal/woorden', 'taal/dt',
    'Een familielid van het woord helpt bij de spelling.',
    'Kinderen heeft een d. Waarmee eindigt kind?', ['d', 't'], 'Zoek een familielid dat langer is.',
    [S('woord', 'Kind of kint? Zoek de woordfamilie.', { delen: ['kin', 'd'], kleur: { 1: 'let' }, label: {} }),
     S('woord', 'Kinderen: daar hoor je de d.', { delen: ['kin', 'de', 'ren'], kleur: { 1: 'klank' }, label: { 1: 'd' } }),
     S('woord', 'Ook kindje hoort erbij: kind met een d.', { delen: ['kind', 'je'], kleur: { 0: 'stam' }, label: {} })]);

  V('signaal-tijd', 'taal/vorm', 'taal/kofschip',
    'Een signaalwoord vertelt in welke tijd de zin staat.',
    'Bij het woord gisteren gebruik je de …', ['verleden tijd', 'tegenwoordige tijd'], 'Gisteren is al voorbij.',
    [S('zin', 'Gisteren speelden wij op het strand.', { woorden: ['Gisteren', 'speelden', 'wij'], rol: { 0: 'wg', 1: 'pv', 2: 'ow' } }),
     S('zin', 'Nu spelen wij op het strand.', { woorden: ['Nu', 'spelen', 'wij'], rol: { 0: 'wg', 1: 'pv', 2: 'ow' } }),
     T('Gisteren en vroeger: verleden tijd.', '<b>gisteren &rarr; speelden</b><br><b>nu &rarr; spelen</b>')]);

  V('signaal-tekst', 'taal/lezen', 'taal/woorden',
    'Signaalwoorden laten zien in welke volgorde dingen gebeuren.',
    'Welk woord laat de volgorde zien?', ['daarna', 'banaan', 'groen'], 'Het woord zegt wat later komt.',
    [S('zin', 'Eerst, daarna, tot slot: zo loopt het verhaal.', { woorden: ['Eerst', 'daarna', 'tot slot'], rol: { 0: 'wg', 1: 'wg', 2: 'wg' } }),
     T('Let op deze woorden als je een tekst leest.', '<b>eerst &middot; daarna &middot; tot slot</b>')]);

  V('pv-onderwerp', 'taal/zinsdelen', 'taal/vorm',
    'De persoonsvorm past zich aan het onderwerp aan.',
    'Het onderwerp is "de honden". Welke persoonsvorm?', ['blaffen', 'blaft'], 'Meer dan één: de honden blaffen.',
    [S('zin', 'De hond blaft: één hond, dus blaft.', { woorden: ['De', 'hond', 'blaft'], rol: { 0: 'ow', 1: 'ow', 2: 'pv' } }),
     S('zin', 'De honden blaffen: meer honden, dus blaffen.', { woorden: ['De', 'honden', 'blaffen'], rol: { 0: 'ow', 1: 'ow', 2: 'pv' } })]);

  V('vraag-vraagteken', 'taal/zinsdelen', 'taal/lezen',
    'In een vraag staat de persoonsvorm voorop, daarna het vraagteken.',
    'Welk teken zet je achter een vraag?', ['?', '.', '!'], 'Een vraag eindigt met een vraagteken.',
    [S('zin', 'Heb jij honger? De persoonsvorm heb staat vooraan.', { woorden: ['Heb', 'jij', 'honger'], rol: { 0: 'pv', 1: 'ow', 2: 'ander' } }),
     T('Achter een vraag hoort een vraagteken.', '<b>Heb jij honger?</b>')]);

  V('samenstelling-meervoud', 'taal/meervoud', 'taal/woorden',
    'Het meervoud van een samenstelling maak je aan het laatste woord.',
    'Wat is het meervoud van schoolboek?', ['schoolboeken', 'scholenboek'], 'Alleen het laatste deel verandert.',
    [S('woord', 'Schoolboek is school plus boek.', { delen: ['school', 'boek'], kleur: { 1: 'stam' }, label: {} }),
     S('woord', 'Meervoud: het laatste woord krijgt -en.', { delen: ['school', 'boeken'], kleur: { 1: 'stam' }, label: { 1: 'meervoud' } })]);

  V('achtervoegsel-woordsoort', 'taal/woordsoort', 'taal/woorden',
    'Een achtervoegsel kan van een woord een ander soort woord maken.',
    'Snel + -heid = snelheid. Wat voor woord is snelheid?', ['zelfstandig naamwoord', 'werkwoord'], 'Je kunt er "de" voor zetten.',
    [S('woord', 'Snel vertelt hoe iets is, een bijvoeglijk naamwoord.', { delen: ['snel', 'heid'], kleur: { 0: 'stam' }, label: { 0: 'bijvoeglijk' } }),
     S('woord', 'Met -heid wordt het een zelfstandig naamwoord: de snelheid.', { delen: ['snel', 'heid'], kleur: { 0: 'stam' }, label: { 1: 'zelfstandig' } }),
     S('woord', 'Ook vrij wordt vrijheid, een ding in je gedachten.', { delen: ['vrij', 'heid'], kleur: { 0: 'stam' }, label: { 1: 'zelfstandig' } })]);

  V('context-woord', 'taal/woorden', 'taal/lezen',
    'De zin om een moeilijk woord heen helpt je de betekenis te raden.',
    'Wat betekent sloom in: Hij is sloom en slaapt de hele dag?', ['langzaam en moe', 'heel snel', 'heel boos'], 'Kijk naar slaapt de hele dag.',
    [T('Je kent een woord niet: sloom.', '<b>Hij is <u>sloom</u> en slaapt de hele dag.</b>'),
     T('Lees de rest van de zin: hij slaapt de hele dag.', '<b>slaapt de hele dag</b> &rarr; moe en langzaam'),
     T('Sloom betekent langzaam en moe.', '<b>sloom = langzaam, moe</b>')]);

  V('hoofdletter-punt', 'taal/zinsdelen', 'taal/lezen',
    'Een zin begint met een hoofdletter en eindigt met een punt.',
    'Hoe begint een zin?', ['met een hoofdletter', 'met een punt'], 'De eerste letter is groot.',
    [S('zin', 'Op Curaçao schijnt de zon. Begin met een hoofdletter.', { woorden: ['Op', 'Curaçao', 'schijnt', 'de', 'zon', '.'], rol: { 0: 'ander', 1: 'ander', 2: 'pv', 3: 'ow', 4: 'ow', 5: 'ander' } }),
     T('Hoofdletter voorop, punt achteraan. Namen krijgen ook een hoofdletter.', '<b>Op Curaçao schijnt de zon.</b>')]);

  // ---- Papiamentu ----
  // pap: needs family check (idee: geen werkwoordsuitgangen, meervoud -nan, schrijven zoals je hoort)
  V('pap-geen-uitgang', 'papiamentu/grammatika', 'taal/vorm',
    'In het Papiamentu blijft het werkwoord altijd hetzelfde.', // pap: needs family check
    'Mi ta kome, bo ta kome. Verandert kome?', ['Nee, kome blijft kome', 'Ja, er komt een t achter'], 'Kijk naar mi en bo.',
    [S('zin', 'Mi ta kome: ik eet. Kome is het werkwoord.', { woorden: ['Mi', 'ta', 'kome'], rol: { 0: 'ow', 1: 'pv', 2: 'ander' } }), // pap: needs family check
     S('zin', 'Bo ta kome: jij eet. Kome blijft precies hetzelfde.', { woorden: ['Bo', 'ta', 'kome'], rol: { 0: 'ow', 1: 'pv', 2: 'ander' } }), // pap: needs family check
     T('In het Nederlands verandert het: ik eet, wij eten.', '<b>Nederlands: eet &rarr; eten</b><br><b>Papiamentu: kome &rarr; kome</b>')]); // pap: needs family check

  V('pap-meervoud', 'papiamentu/grammatika', 'taal/meervoud',
    'In het Papiamentu maak je het meervoud met -nan.', // pap: needs family check
    'Hoe maak je meervoud in het Papiamentu?', ['Zet -nan erachter', 'Zet -s erachter'], 'Denk aan nan.',
    [S('woord', 'Kachó is hond, één dier.', { delen: ['kachó'], kleur: { 0: 'stam' }, label: {} }), // kachó is verified
     S('woord', 'Meer dan één: kachó krijgt -nan erachter.', { delen: ['kachó', 'nan'], kleur: { 0: 'stam' }, label: { 1: 'meervoud' } }), // pap: needs family check (kachónan)
     T('In het Nederlands zet je -en of -s erachter.', '<b>hond &rarr; honden</b><br><b>kachó &rarr; kachónan</b>')]); // pap: needs family check

  V('leenwoord-klank', 'papiamentu/zinnen', 'taal/klank',
    'Papiamentu leent woorden en schrijft ze zoals je ze hoort.', // pap: needs family check
    'Hoe schrijf je school in het Papiamentu?', ['skol', 'school'], 'Schrijf wat je hoort.',
    [S('woord', 'Het Nederlandse woord school.', { delen: ['sch', 'ool'], kleur: { 0: 'let' }, label: {} }),
     S('woord', 'Papiamentu schrijft het zoals je het hoort: skol.', { delen: ['sk', 'ol'], kleur: { 0: 'klank', 1: 'klank' }, label: { 0: 'klank' } }), // pap: needs family check
     S('zin', 'Mi ta bai skol: ik ga naar school.', { woorden: ['Mi', 'ta', 'bai', 'skol'], rol: { 0: 'ow', 1: 'pv', 2: 'ander', 3: 'ander' } })]); // pap: needs family check (zin staat ook in papiamentu.js)

  V('pap-klank', 'papiamentu/typpap', 'taal/dictee',
    'Papiamentu schrijf je zoals je het hoort.', // pap: needs family check
    'Hoe schrijf je Papiamentu?', ['zoals je het hoort', 'zoals in het Nederlands'], 'Luister goed naar de klanken.',
    [S('woord', 'Je hoort ka-chó. Je schrijft het dan ook zo.', { delen: ['ka', 'chó'], kleur: { 0: 'klank', 1: 'klank' }, label: {} }), // kachó is verified
     T('Luister naar de klanken en schrijf ze op.', '<b>ka-chó &rarr; kachó</b>')]);
}
