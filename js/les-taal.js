'use strict';
/* =====================================================================
   De Leerschool: Taal. Vaste aanpak + lessen voor
   lezen, woorden, woordsoort, zinsdelen, spreuk, gesprek, spreek, sorteertaal
   en het nieuwe onderwerp leestekens.
   Alles staat als data. Nieuwe les? Voeg een object toe aan 'lessen' van het onderwerp.
   Alle hulpjes staan in één blok, zodat er geen nieuwe globals ontstaan.
   ===================================================================== */
{
  /* ---------- hulpjes ---------- */
  let teller = 0;
  // Vraag met het goede antwoord als eerste; de plek wisselt vast af (geen gokpatroon, geen indexfouten).
  const Q = (text, good, wrongs, hint, explain, fouten, extra) => {
    const k = teller++ % (wrongs.length + 1), ch = wrongs.slice(); ch.splice(k, 0, good);
    return Object.assign({ kind: 'choice', text, choices: ch, answer: k, hint, explain }, fouten ? { fouten } : {}, extra || {});
  };
  const G = (gen, diff) => ({ gen, diff: diff || 'medium' });
  const J = (vraag, opties, goed) => ({ vraag, opties, goed });
  const sc = (say, model, st, jouw) => Object.assign({ say, model, st }, jouw ? { jouw } : {});
  const tk = (say, html, jouw) => sc(say, 'tekst', { html }, jouw);
  const zs = (say, woorden, rol, jouw) => sc(say, 'zin', { woorden, rol }, jouw);
  const wd = (say, delen, kleur, label, jouw) => sc(say, 'woord', { delen, kleur, label: label || {}, klap: true }, jouw);
  const SS = (stap, q) => ({ stap, q });
  const rd = T => `<div class="readtext"><h4>${T.t}</h4>${T.p.map(p => `<p>${p}</p>`).join('')}</div>`;
  const QT = (T, text, good, wrongs, hint, explain, fouten) => Q(text, good, wrongs, hint, explain, fouten, { visual: rd(T), long: true });
  const kaart = html => `<div style="font-size:1.25em;line-height:1.5;text-align:center">${html}</div>`;

  /* =====================================================================
     NIEUW ONDERWERP: leestekens
     ===================================================================== */
  const LT_STAT = ['Het is warm op het strand', 'Mila fietst naar school', 'De brug gaat open', 'Wij eten pastechi', 'De flamingo staat in het water', 'Papa bakt een taart', 'Het regent vandaag niet', 'Mijn oma woont in Willemstad'];
  const LT_VRAAG = ['Waar woon jij', 'Hoe laat begint de les', 'Wie wil er een ijsje', 'Kom je ook naar de markt', 'Heb jij mijn pen gezien', 'Wat eten we vanavond', 'Mag ik een pastechi', 'Is de brug al open'];
  const LT_ROEP = ['Pas op voor de auto', 'Wat een mooie vlinder', 'Hoera, ik ben jarig', 'Kijk uit voor die hond', 'Stop, het licht is rood', 'Wat een prachtige regenboog'];
  const LT_OPS = [['Mila pakt', 'een pet', 'een handdoek', 'zonnebrand'], ['In de tas zitten', 'een boek', 'een appel', 'een fles water'], ["Op het eiland zie je", "flamingo's", 'leguanen', 'geiten'], ['Papa koopt', 'brood', 'kaas', 'melk'], ['Op de markt liggen', 'mango\'s', 'bananen', 'ananas']];
  const LT_HL = [['Het regent.', 'We blijven binnen.'], ['Waar is mijn tas?', 'Ik zie hem nergens.'], ['Kijk uit!', 'De fiets komt eraan.'], ['Het is vakantie.', 'Wij gaan naar het strand.'], ['Wie komt er mee?', 'Noor wil graag.'], ['Hoera!', 'Morgen ben ik jarig.']];
  const LT_RB = [['Pip', 'riep', 'Hier is het strand', '!'], ['Mila', 'zei', 'Ik heb honger', '.'], ['De juf', 'vroeg', 'Wie weet het antwoord', '?'], ['Opa', 'riep', 'Het eten is klaar', '!'], ['Sem', 'vroeg', 'Mag ik meespelen', '?']];
  const LT_DP = [['Ik neem drie dingen mee', 'een pet, een handdoek en water.'], ['Dit heb ik nodig', 'een schep, een emmer en een zeef.'], ['Pip zei', '“Kom maar!”'], ['De juf vroeg', '“Wie weet het antwoord?”'], ['Er zijn twee kleuren', 'rood en blauw.']];
  const LT_JA = [['Ja', 'ik kom zo'], ['Nee', 'dat wil ik niet'], ['Nou', 'dat is een mooie tekening'], ['Hoi', 'wat leuk dat je er bent']];
  const lc = s => s.charAt(0).toLowerCase() + s.slice(1);
  const ltEind = () => {
    const t = kies(['.', '?', '!']), z = kies(t === '.' ? LT_STAT : t === '?' ? LT_VRAAG : LT_ROEP);
    const uit = { '.': 'Dit is een gewone mededeling: sluit af met een <b>punt</b>.', '?': 'Dit is een vraag: sluit af met een <b>vraagteken</b>.', '!': 'Hier wordt geroepen of gewaarschuwd: sluit af met een <b>uitroepteken</b>.' }[t];
    return { kind: 'choice', big: true, text: `Welk teken hoort aan het eind?<br><b>${z} ▢</b>`, choices: ['.', '?', '!'], answer: ['.', '?', '!'].indexOf(t), key: 'lte' + z,
      hint: 'Lees de zin hardop. Vertelt hij iets, vraagt hij iets of roept iemand?', explain: uit };
  };
  const ltOps = () => {
    const [intro, a, b, c] = kies(LT_OPS), good = `${intro} ${a}, ${b} en ${c}.`;
    const c3 = mkChoice(good, [`${intro} ${a} ${b} en ${c}.`, `${intro} ${a}, ${b}, en ${c}.`], 3);
    return Object.assign(c3, { text: 'Welke zin heeft de komma\'s op de goede plek?', key: 'lto' + intro + a,
      hint: 'In een opsomming zet je een komma tussen de rijtjes. Voor "en" komt geen komma.', explain: `Tussen de dingen komt een komma, maar vóór <b>en</b> niet: <b>${good}</b>` });
  };
  const ltHoofd = () => {
    const [a, b] = kies(LT_HL), good = `${a} ${b}`;
    const c3 = mkChoice(good, [`${a} ${lc(b)}`], 2);
    return Object.assign(c3, { text: 'Welke tekst is goed geschreven?', key: 'lth' + a, trick: 'S16',
      hint: 'Wat komt er na een punt, vraagteken of uitroepteken? Een nieuwe zin begint ...', explain: 'Na een <b>punt, vraagteken of uitroepteken</b> begint een nieuwe zin. Die begint met een <b>hoofdletter</b>.' });
  };
  const ltDp = () => {
    const [a, b] = kies(LT_DP), c = { kind: 'choice', big: true, text: `Welk teken hoort op de plek van ▢?<br><b>${a}▢ ${b}</b>`, choices: [':', ',', '.'], answer: 0, key: 'ltd' + a,
      hint: 'Komt er een opsomming of een gesproken zin? Dan kondigt een teken die aan.', explain: 'De <b>dubbele punt</b> kondigt iets aan: een opsomming of woorden die iemand zegt.' };
    return c;
  };
  const ltAanh = () => {
    const [w, v, z, t] = kies(LT_RB);
    if (Math.random() < .35) return Object.assign(mkChoice(z, [`${w} ${v}`, `${w} ${v}: ${z}`], 3), { text: `${w} ${v}: <b>“${z}${t}”</b><br>Welke woorden zegt ${w}?`, key: 'ltq' + z, trick: 'S20',
      hint: 'Wat tussen de aanhalingstekens staat, wordt hardop gezegd.', explain: `Tussen de aanhalingstekens staat wat ${w} zegt: <b>${z}</b>.` });
    const good = `${w} ${v}: “${z}${t}”`;
    return Object.assign(mkChoice(good, [`${w} ${v}: ${z}${t}`, `“${w} ${v}: ${z}${t}”`, `${w} ${v}: “${z}”${t}`], 4), { text: 'Welke zin met directe rede is goed geschreven?', key: 'lta' + z, trick: 'S20',
      hint: 'De dubbele punt kondigt aan. Alleen de gesproken woorden komen tussen aanhalingstekens, met het eindteken erbij.', explain: `Voor de gesproken woorden komt een <b>dubbele punt</b>. Alleen wat er gezegd wordt, staat tussen <b>aanhalingstekens</b>, met het eindteken binnen de tekens: <b>${good}</b>` });
  };
  const ltJa = () => {
    const [w, r] = kies(LT_JA), rs = r.split(' '), good = `${w}, ${r}.`;
    return Object.assign(mkChoice(good, [`${w} ${r}.`, `${w} ${rs[0]}, ${rs.slice(1).join(' ')}.`], 3), { text: 'Welke zin heeft de komma op de goede plek?', key: 'ltj' + w,
      hint: 'Een los woordje zoals ja, nee of hoi staat apart. Zeg de zin hardop: waar pauzeer je?', explain: `Na een los woordje als <b>${w}</b> komt een komma: <b>${good}</b>` });
  };
  function genLeestekens(diff) {
    const pool = diff === 'easy' ? [ltEind, ltEind, ltHoofd] : diff === 'medium' ? [ltEind, ltHoofd, ltOps, ltDp, ltJa] : [ltOps, ltDp, ltAanh, ltAanh, ltJa, ltEind, ltHoofd];
    return kies(pool)();
  }
  registerTopic('taal', { id: 'leestekens', name: 'Leestekens', sub: '. ? ! , " :', ico: '❗', grades: [5, 8], gen: genLeestekens, comma: false, pace: { easy: 5, medium: 4, hard: 3.5 }, lesson: [
    { t: 'Leestekens helpen je lezen', h: 'Een <b>punt</b> sluit een mededeling af. Een <b>vraagteken</b> hoort bij een vraag. Een <b>uitroepteken</b> hoort bij roepen. Na elk van die drie begint een nieuwe zin met een hoofdletter.' },
    { t: 'Komma, aanhalingstekens en dubbele punt', h: 'Een <b>komma</b> staat tussen dingen in een rijtje (maar niet voor "en"). <b>Aanhalingstekens</b> staan om gesproken woorden. De <b>dubbele punt</b> kondigt iets aan: Pip zei: “Kom maar!”' }
  ] });

  /* ---------- teksten voor begrijpend lezen (origineel, informatief, nagekeken) ---------- */
  const T_FLAM = { t: 'Roze vogels op Curaçao', p: [
    "Op Curaçao wonen flamingo's. Je ziet ze vaak in ondiep, zout water, bijvoorbeeld bij de zoutmeren van het eiland. Flamingo's hebben lange poten en een lange nek. Ze zijn roze, maar jonge flamingo's zijn grijs.",
    "Waarom zijn flamingo's roze? Dat komt door hun eten. Ze eten kleine garnaaltjes en algen. Daarin zit een stof die de veren langzaam roze kleurt. Eet een flamingo weinig van dat eten, dan wordt hij bleker.",
    "Flamingo's staan vaak op één poot. Zo houden ze hun lichaam warm, want in het water verliezen ze snel warmte. Hun bek is gebogen. Daarmee zeven ze eten uit het water, met hun kop ondersteboven.",
    "Flamingo's leven in grote groepen. Dat is veilig, want met veel ogen zie je een gevaar sneller. Daarom blijven ze bij elkaar."] };
  const T_FIETS = { t: 'De fiets: slim vervoer', p: [
    "In Nederland zijn er meer fietsen dan mensen. Veel kinderen fietsen elke dag naar school. Daarom zijn er veel fietspaden: wegen die alleen voor fietsers zijn.",
    "Een fiets is goed voor jou en voor de wereld. Je beweegt veel en je gebruikt geen benzine. Daarom rijden er minder auto's als veel mensen fietsen. De lucht blijft dan schoner.",
    "Toch moet je opletten. Bij een kruispunt kijk je altijd eerst goed om je heen. In het donker moet je lamp aan, want anders zien anderen je niet.",
    "Een goede fiets heeft ook een bel en remmen die werken. Dat controleer je voor je op weg gaat."] };
  const T_BRUG = { t: 'De brug die opendraait', p: [
    "In Willemstad kun je lopen over de Koningin Emmabrug. Deze brug ligt sinds 1888 over de Sint Annabaai. De brug verbindt twee wijken: Punda en Otrobanda.",
    "De brug staat niet op pijlers, maar drijft op boten. Zo'n brug heet een pontonbrug. Daardoor kan de brug opendraaien. Komt er een schip aan? Dan draait een motor de brug open, als een deur. Het schip kan er dan door.",
    "Terwijl de brug openstaat, kunnen voetgangers niet oversteken. Daarom is er een pont die mensen kan overzetten. Is het schip voorbij, dan draait de brug weer dicht.",
    "Door haar manier van bewegen heeft de brug een bijnaam gekregen: de Swinging Old Lady."] };
  const T_NEST = { t: 'Schildpadden op het strand', p: [
    "Op sommige stranden van Curaçao komen zeeschildpadden hun eieren leggen. Dat doet een moeder alleen 's nachts, als het rustig is. Ze kruipt het strand op en graaft een kuil in het zand.",
    "In de kuil legt ze tientallen eieren, soms wel honderd of meer. Daarna dekt ze de kuil af met zand en gaat ze terug naar zee. Ze blijft niet bij haar eieren.",
    "Na ongeveer twee maanden komen de kleine schildpadjes uit het zand. Ze kruipen naar zee, meestal 's nachts. Dan is het koeler en zijn er minder vijanden. Ze volgen het licht van de maan op het water.",
    "Helaas verwarren felle lampen de schildpadjes. Ze lopen dan de verkeerde kant op. Daarom doen mensen soms de lampen uit bij een nest. Zo vinden de schildpadjes de zee."] };
  const T_ZEE = { t: 'Schildpadden in zee', p: [
    "Zeeschildpadden brengen bijna hun hele leven door in de zee. Ze hebben geen kieuwen, dus ze moeten naar boven om lucht te halen. Als ze rusten, kunnen ze wel een paar uur onder water blijven.",
    "Wat eten ze? Dat hangt af van de soort. De groene zeeschildpad eet als volwassen dier vooral zeegras en algen. Andere soorten eten krabben, sponzen of kwallen. Daarom is schoon zeewater belangrijk.",
    "Een zeeschildpad kan heel ver zwemmen. Sommige schildpadden zwemmen duizenden kilometers van hun eetplek naar het strand waar ze zelf geboren zijn. Daar leggen ze later hun eigen eieren."] };
  const T_ZWEM = { t: 'Elk kind moet leren zwemmen!', p: [
    "Ik vind dat elk kind op Curaçao moet leren zwemmen. Je woont op een eiland, dus overal is water. Wie kan zwemmen, is veiliger en heeft meer plezier op het strand.",
    "Bij zwemschool De Blauwe Golf krijg je de beste les van het eiland. Alle kinderen zijn na tien lessen echte zwemmers! Kom snel, want er zijn nog maar een paar plekken vrij.",
    "Zwemmen is ook gezond. Je beweegt veel en je spieren worden sterker. Kies daarom voor De Blauwe Golf."] };

  const LS = ['Voor: kijk titel en voorspel', 'Tijdens: lees, markeer signaalwoorden', 'Zoek terug: vinger op de regel', 'Na: hoofdgedachte in één zin'];
  const OWN = 'Zoek het terug in de tekst: je eigen kennis kan anders zijn dan wat de schrijver vertelt.';

  /* =====================================================================
     TAAL / LEZEN: de Leesroute (Voor – Tijdens – Na)
     ===================================================================== */
  const TT = { visual: rd(T_NEST) + rd(T_ZEE), long: true };
  registerLes('taal/lezen', {
    aanpak: { naam: 'De Leesroute', ezel: 'Voor – Tijdens – Na', stappen: LS,
      voorbeeld: { som: 'Tekst: “De fiets: slim vervoer”', regels: ['Voor: titel “De fiets” → ik denk: over fietsen', 'Tijdens: “Daarom” toont een reden', "Zoek terug: alinea 2 zegt waarom er minder auto's rijden", 'Na: fietsen is goed voor jou en de wereld'] } },
    lessen: [
      { id: 'lezen-1', titel: 'Voor het lezen: voorspellen', doel: 'Ik voorspel waar een tekst over gaat.',
        warm: [Q('Waar staat de titel van een tekst?', 'bovenaan de tekst', ['onderaan de tekst', 'in de laatste zin'], 'Kijk waar de grote letters staan.', 'De titel staat bovenaan.'), G('taal/lezen')],
        film: [
          tk('Elke tekst heeft een titel. Kijk daar eerst naar.', kaart('<b>Roze vogels op Curaçao</b>')),
          tk('Stap één is: Voor: kijk titel en voorspel.', kaart('Voor – Tijdens – Na<br><b>Voor</b>: kijk titel en voorspel')),
          tk('Titel en plaatje geven een tip. Wat denk jij?', kaart('🦩 <b>Roze vogels op Curaçao</b><br><i>Ik denk dat de tekst gaat over …</i>'), J('Waar gaat de tekst waarschijnlijk over?', ["flamingo's", "auto's"], 0)),
          tk('Zeg het hardop: ik denk dat de tekst over vogels gaat.', kaart('Ik denk dat de tekst over <b>vogels</b> gaat.')),
          tk('Tijdens het lezen check je: klopte mijn voorspelling?', kaart('Voorspelling: vogels ✓<br>Tijdens: lees verder en check'))],
        samen: [SS('Voor: kijk titel en voorspel', Q('Titel: “Schildpadden op het strand”. Waar gaat de tekst waarschijnlijk over?', 'zeeschildpadden die op het strand komen', ['vliegtuigen op het vliegveld', 'groente op de markt'], 'Voor: kijk titel en voorspel. Welke woorden staan in de titel?', 'In de titel staan schildpadden en strand.', { 'vliegtuigen op het vliegveld': 'Kijk nog eens naar de titel: er staat schildpadden en strand, niets over vliegtuigen.' })),
          SS('Voor: kijk titel en voorspel', Q('Titel: “De brug die opendraait”. Wat verwacht je in de tekst?', 'uitleg over een brug die kan bewegen', ['een recept voor pannenkoeken', 'een verhaal over een voetbalwedstrijd'], 'Voor: kijk titel en voorspel. Wat is een brug die opendraait?', 'De titel zegt dat het over een brug gaat.')),
          SS('Voor: kijk titel en voorspel', Q('Wat helpt het meest bij voorspellen?', 'de titel en het plaatje bekijken', ['meteen de laatste zin lezen', 'de vragen overslaan'], 'Welke stap komt Voor het lezen?', 'Voor het lezen kijk je naar de titel en het plaatje.'))],
        check: [Q('Titel: “De fiets: slim vervoer”. Waar gaat de tekst waarschijnlijk over?', 'fietsen', ['zwemmen', 'koken'], 'Voor: kijk titel en voorspel.', 'In de titel staat het woord fiets.'),
          Q('Titel: “Roze vogels op Curaçao”. Wat past het beste bij die titel?', 'een plaatje van een flamingo', ['een plaatje van een tractor', 'een plaatje van een sneeuwpop'], 'Voor: kijk titel en voorspel. Welke vogel is roze?', "Roze vogels op Curaçao zijn flamingo's."),
          Q('Je voorspelde: “De tekst gaat over honden.” De tekst gaat over katten. Wat doe je?', 'je voorspelling aanpassen', ['de tekst weggooien', 'alles overslaan'], 'Tijdens het lezen check je je voorspelling.', 'Een voorspelling mag veranderen als je meer leest.')],
        extra: { film: [tk('Een titel is een kleine tip. Zoek de belangrijke woorden.', kaart('<b>Schildpadden</b> op het <b>strand</b>')), tk('Wat denk je nu? Dat de tekst over schildpadden gaat.', kaart('🐢 🏖️ → schildpadden op het strand'))],
          q: [Q('Titel: “Schildpadden op het strand”. Welke woorden zijn belangrijk?', 'schildpadden en strand', ['op en het', 'alleen het'], 'Zoek de woorden die iets betekenen.', 'Schildpadden en strand zeggen waar het over gaat.'), G('taal/lezen'), G('taal/lezen')] },
        zelf: [Q('Titel: “Zwemmen is gezond”. Waar gaat de tekst waarschijnlijk over?', 'waarom zwemmen goed is voor je', ['hoe je een taart bakt', 'hoe een vliegtuig werkt'], 'Voor: kijk titel en voorspel.', 'Gezond en zwemmen staan in de titel.'),
          Q('Titel: “Een dag op de markt”. Wat verwacht je?', 'kraampjes, fruit en mensen', ['sterren en raketten', 'sneeuw en schaatsen'], 'Voor: kijk titel en voorspel.', 'Op de markt zijn kraampjes met fruit en mensen.'), G('taal/lezen'), G('taal/lezen'), G('taal/lezen'), G('taal/lezen')],
        pip: { vraag: 'Wat doe je bij “Voor”?', opties: ['Titel bekijken en voorspellen', 'Meteen de vragen maken', 'Alleen de laatste zin lezen'], goed: 0 }, trucs: ['L04', 'X02'] },

      { id: 'lezen-2', titel: 'Signaalwoorden: daarom, want, maar', doel: 'Ik zie wat signaalwoorden in een tekst doen.',
        warm: [Q('Welk woord laat een reden zien?', 'omdat', ['maar', 'daarna'], 'Zoek het woord dat “waarom” beantwoordt.', 'Omdat geeft een reden.'), Q('Welk woord laat een tegenstelling zien?', 'maar', ['dus', 'want'], 'Een tegenstelling is “anders dan je denkt”.', 'Maar laat een tegenstelling zien.')],
        film: [
          tk('Signaalwoorden laten zien hoe zinnen bij elkaar horen.', kaart('<b>daarom · want · maar · daarna</b>')),
          tk('Tijdens: lees, markeer signaalwoorden. Dat is stap twee.', kaart('Voor – <b>Tijdens</b> – Na<br>Markeer de signaalwoorden')),
          tk('Dus, daarom, want en omdat laten een reden zien.', kaart('Het regent, <b>dus</b> ik blijf thuis.<br>reden → gevolg')),
          tk('Maar en toch laten een tegenstelling zien.', kaart('Ik wil zwemmen, <b>maar</b> het is koud.'), J('Welk woord laat een tegenstelling zien?', ['maar', 'dus'], 0)),
          tk('Eerst, daarna en toen laten de volgorde zien.', kaart('<b>Eerst</b> eten we. <b>Daarna</b> spelen we.'))],
        samen: [SS('Tijdens: lees, markeer signaalwoorden', QT(T_FIETS, 'Welk signaalwoord in alinea 3 laat een tegenstelling zien?', 'Toch', ['want', 'daarom'], 'Tijdens: lees, markeer signaalwoorden. Zoek in alinea 3.', 'Toch moet je opletten: dat is anders dan je verwacht.')),
          SS('Tijdens: lees, markeer signaalwoorden', QT(T_FIETS, 'Welk woord in alinea 3 geeft de reden dat de lamp aan moet?', 'want', ['toch', 'altijd'], 'Zoek terug: vinger op de regel. Waarom moet de lamp aan?', 'Want anders zien anderen je niet: want geeft de reden.')),
          SS('Zoek terug: vinger op de regel', QT(T_FIETS, 'Waarom zijn er in Nederland veel fietspaden?', 'Omdat veel mensen fietsen', ["Omdat er weinig auto's zijn", 'Omdat fietsen duur zijn'], 'Zoek terug: vinger op de regel. Zoek het woord daarom in alinea 1.', 'In alinea 1: “Daarom zijn er veel fietspaden”. De reden staat ervoor: veel kinderen fietsen.', { "Omdat er weinig auto's zijn": 'Kijk nog eens: dat staat niet in de tekst. Zoek het terug in de tekst bij het woord daarom.' }))],
        check: [QT(T_NEST, 'Welke woorden in alinea 3 laten de tijd zien?', 'Na ongeveer twee maanden', ['Helaas', 'Daarom'], 'Zoek een tijdwoord in alinea 3.', 'Na ongeveer twee maanden laat de volgorde in de tijd zien.'),
          QT(T_NEST, 'Waarom lopen schildpadjes soms de verkeerde kant op?', 'Felle lampen verwarren ze', ['Ze willen naar het hotel', 'Ze zijn te moe'], 'Zoek terug: vinger op de regel. Alinea 4, na het woord helaas.', 'In alinea 4 staat: felle lampen verwarren de schildpadjes.'),
          QT(T_FLAM, "Waarom is een groep flamingo's veilig? Zoek het woord want.", 'Met veel ogen zie je gevaar sneller', ["Flamingo's zijn snel", "Flamingo's zijn groot"], 'Zoek terug: vinger op de regel. Laatste alinea.', 'Want geeft de reden: met veel ogen zie je een gevaar sneller.')],
        extra: { film: [tk('Een signaalwoord is een wegwijzer in de tekst.', kaart('➡️ <b>daarom</b> = hierdoor')), tk('Na daarom staat wat er gebeurt. Ervoor staat de reden.', kaart('Het regent. <b>Daarom</b> blijf ik thuis.'))],
          q: [Q('Maak af: Ik ben moe, ___ ik ga slapen.', 'dus', ['maar', 'want'], 'Past er een gevolg? Ik ga slapen omdat ik moe ben.', 'Dus laat een gevolg zien.'), G('taal/lezen'), G('taal/lezen')] },
        zelf: [QT(T_BRUG, 'Waarom is er een pont nodig als de brug openstaat?', 'Voetgangers kunnen dan niet oversteken', ['De pont is sneller', 'Het schip is te groot'], 'Zoek terug: vinger op de regel. Alinea 3, zoek het woord daarom.', 'In alinea 3 staat: terwijl de brug openstaat, kunnen voetgangers niet oversteken. Daarom is er een pont.'),
          QT(T_ZEE, 'Welk woord in alinea 2 geeft het gevolg?', 'Daarom', ['Dat', 'Andere'], 'Tijdens: lees, markeer signaalwoorden.', 'Daarom is schoon zeewater belangrijk: het gevolg van wat ervoor staat.'), G('taal/lezen'), G('taal/lezen'), G('taal/lezen'), G('taal/lezen')],
        pip: { vraag: 'Wat betekent het signaalwoord “daarom”?', opties: ['Hierdoor gebeurt het', 'Het is andersom', 'Het is voorbij'], goed: 0 }, trucs: ['L01', 'X02'], verbinding: 'signaal-tekst' },

      { id: 'lezen-3', titel: 'Verwijswoorden: wie of wat bedoelt “ze”?', doel: 'Ik zoek terug naar wie een verwijswoord bedoelt.',
        warm: [Q('Mila pakt haar fiets. Ze fietst weg. Wie is “ze”?', 'Mila', ['de fiets', 'haar'], 'Zoek terug: wie fietst?', 'Ze verwijst naar Mila.'), G('taal/lezen')],
        film: [
          tk('Verwijswoorden zijn korte woordjes voor iemand of iets.', kaart('<b>ze · hij · het · daar · die</b>')),
          tk('Een verwijswoord wijst terug naar een eerder woord.', kaart('Mila pakt haar fiets. <b>Ze</b> fietst weg.<br>Ze → Mila')),
          tk('Zoek terug: vinger op de regel. Wie of wat bedoelt het?', kaart('👆 Terug in de tekst:<br>wie is <b>ze</b>?'), J('Mila pakt haar fiets. Ze fietst weg. Wie fietst weg?', ['Mila', 'de fiets'], 0)),
          tk('Daar betekent soms een plek. Zoek de plek in de zin ervoor.', kaart('We gaan naar Curaçao. <b>Daar</b> is het warm.<br>Daar → Curaçao')),
          tk('Zo weet je wie of wat het woord bedoelt.', kaart('Vervang het woordje door wat het bedoelt.'))],
        samen: [SS('Zoek terug: vinger op de regel', QT(T_FLAM, 'In alinea 2 staat: “Daarin zit een stof”. Waarin?', 'in de garnaaltjes en algen', ['in het water', 'in de poten'], 'Zoek terug: vinger op de regel. Wat at de flamingo vlak ervoor?', 'Daarin wijst terug naar de garnaaltjes en algen.')),
          SS('Zoek terug: vinger op de regel', QT(T_FLAM, 'Alinea 3: “Daarmee zeven ze eten uit het water.” Waarmee?', 'met hun gebogen bek', ['met hun poten', 'met hun veren'], 'Zoek terug: vinger op de regel. Lees de zin ervoor.', 'Daarmee wijst terug naar de gebogen bek.')),
          SS('Zoek terug: vinger op de regel', QT(T_NEST, 'In alinea 1: “Ze kruipt het strand op.” Wie is “ze”?', 'de schildpadmoeder', ['de schildpadjes', 'de mensen'], 'Zoek terug: vinger op de regel. Wie komt eieren leggen?', 'Ze bedoelt de moeder die eieren komt leggen.'))],
        check: [QT(T_NEST, 'Alinea 3: “Ze volgen het licht van de maan.” Wie volgen het licht?', 'de kleine schildpadjes', ['de moeder', 'de mensen'], 'Zoek terug: vinger op de regel. Lees de zin ervoor.', 'Ze bedoelt de kleine schildpadjes.'),
          QT(T_BRUG, 'Alinea 2: “Daardoor kan de brug opendraaien.” Waardoor?', 'doordat de brug op boten drijft', ['doordat er schepen komen', 'doordat het donker is'], 'Zoek terug: vinger op de regel.', 'Daardoor wijst terug naar: de brug drijft op boten.'),
          QT(T_ZEE, 'Alinea 3: “Daar leggen ze later hun eigen eieren.” Waar?', 'op het strand waar ze geboren zijn', ['bij de eetplek', 'in het diepe water'], 'Zoek terug: vinger op de regel.', 'Daar bedoelt het strand waar ze zelf geboren zijn.')],
        extra: { film: [tk('Een verwijswoord is een plakkertje met een pijl terug.', kaart('Noor lacht. <b>Zij</b> is blij.<br>↩ Zij = Noor')), tk('Zet het woord uit de zin ervoor in de plaats.', kaart('<b>Noor</b> is blij.'))],
          q: [Q('Sem heeft een bal. Hij gooit hem. Wie gooit?', 'Sem', ['de bal', 'niemand'], 'Zoek terug: wie heeft de bal?', 'Hij verwijst naar Sem.'), G('taal/lezen'), G('taal/lezen')] },
        zelf: [QT(T_FIETS, 'Alinea 1: “Daarom zijn er veel fietspaden.” Waarom?', 'omdat veel kinderen elke dag fietsen', ['omdat het regent', "omdat auto's kapot zijn"], 'Zoek terug: vinger op de regel.', 'Daarom wijst terug naar de zin ervoor.'),
          QT(T_BRUG, 'Alinea 3: “Is het schip voorbij, dan draait de brug weer dicht.” Welke brug?', 'de Koningin Emmabrug', ['de brug van een ander land', 'een nieuwe brug'], 'Zoek terug: vinger op de regel.', 'De brug uit alinea 1 is de Koningin Emmabrug.'), G('taal/lezen'), G('taal/lezen'), G('taal/lezen'), G('taal/lezen')],
        pip: { vraag: 'Wat doe je met een verwijswoord als “ze”?', opties: ['Terugzoeken wie of wat het is', 'Het overslaan', 'Het vooruit zoeken'], goed: 0 }, trucs: ['L02', 'X02'] },

      { id: 'lezen-4', titel: 'Opzoekvragen: skim en zoek terug', doel: 'Ik vind het antwoord snel terug in de tekst.',
        warm: [Q('Hoe vind je een antwoord snel in een tekst?', 'zoek woorden uit de vraag', ['lees alles opnieuw trager', 'gok maar'], 'Wat staat er in de vraag?', 'Zoek woorden uit de vraag in de tekst.'), G('taal/lezen')],
        film: [
          tk('Bij een opzoekvraag staat het antwoord in de tekst.', kaart('<b>Zoek terug</b>: vinger op de regel')),
          tk('Skim eerst: kijk snel naar woorden uit de vraag.', kaart('Vraag: <i>Hoe lang duurt het?</i><br>Zoek: <b>twee maanden</b>')),
          tk('Zet je vinger op de regel en lees die zin goed.', kaart('👆 “Na ongeveer <b>twee maanden</b> komen ze uit.”'), J('Je weet het antwoord al uit jezelf. Wat doe je?', ['Toch terugzoeken in de tekst', 'Meteen antwoorden'], 0)),
          tk('Het antwoord uit de tekst telt, niet je eigen kennis.', kaart('Tekst zegt: <b>tientallen eieren</b><br>Antwoord uit de tekst!')),
          tk('Check: staat het echt zo in de tekst?', kaart('✔ gevonden in alinea 2'))],
        samen: [SS('Zoek terug: vinger op de regel', QT(T_NEST, 'Hoe lang duurt het voordat de schildpadjes uit het zand komen?', 'ongeveer twee maanden', ['ongeveer twee dagen', 'ongeveer twee jaar'], 'Zoek terug: vinger op de regel. Zoek een tijdwoord in alinea 3.', 'In alinea 3 staat: na ongeveer twee maanden.', { 'ongeveer twee dagen': 'Kijk nog eens: zoek het woord maanden. Zoek het terug in de tekst.' })),
          SS('Zoek terug: vinger op de regel', QT(T_BRUG, 'Sinds welk jaar ligt de brug er?', '1888', ['1788', '1988'], 'Zoek terug: vinger op de regel. Zoek een getal in alinea 1.', 'In alinea 1: de brug ligt sinds 1888 over de Sint Annabaai.', { '1988': 'Kijk nog eens naar het getal in de tekst. Zoek het terug in de tekst.' })),
          SS('Zoek terug: vinger op de regel', QT(T_FLAM, "Waarvan krijgen flamingo's hun roze veren?", 'garnaaltjes en algen', ['gras en bladeren', 'vis en brood'], 'Zoek terug: vinger op de regel. Alinea 2.', 'Alinea 2: ze eten kleine garnaaltjes en algen.'))],
        check: [QT(T_BRUG, 'Welke twee wijken verbindt de brug?', 'Punda en Otrobanda', ['Punda en Pietermaai', 'Otrobanda en Scharloo'], 'Zoek terug: vinger op de regel. Alinea 1.', 'In alinea 1 staan Punda en Otrobanda.'),
          QT(T_ZEE, 'Wat eet de groene zeeschildpad als volwassen dier vooral?', 'zeegras en algen', ['krabben en kwallen', 'sponzen en vis'], 'Zoek terug: vinger op de regel. Alinea 2.', 'Alinea 2: vooral zeegras en algen. Krabben, sponzen en kwallen eten andere soorten.', { 'krabben en kwallen': 'Kijk nog eens: dat eten andere soorten. Zoek het terug in de tekst.' }),
          QT(T_FIETS, 'Waar zijn de fietspaden voor?', 'alleen voor fietsers', ["voor auto's en fietsers", 'alleen voor lopers'], 'Zoek terug: vinger op de regel. Alinea 1.', 'In alinea 1: wegen die alleen voor fietsers zijn.')],
        extra: { film: [tk('Kijk naar het vraagwoord: wie, wat, waar, wanneer, waarom?', kaart('<b>Wanneer</b> → een tijd<br><b>Waar</b> → een plek')), tk('Zoek dat soort woord in de tekst.', kaart('Wanneer? → ’s nachts, na twee maanden'))],
          q: [Q("Vraag: “Waar wonen flamingo's?” Welk soort woord zoek je?", 'een plek', ['een tijd', 'een getal'], 'Waar vraagt naar een plek.', 'Waar vraagt naar een plek.'), G('taal/lezen'), G('taal/lezen')] },
        zelf: [QT(T_FLAM, "Waarom staan flamingo's vaak op één poot?", 'om hun lichaam warm te houden', ['om te slapen op een tak', 'om sneller te vliegen'], 'Zoek terug: vinger op de regel. Alinea 3.', 'In alinea 3: zo houden ze hun lichaam warm.', { 'om te slapen op een tak': 'Kijk nog eens: zoek het terug in de tekst. Je eigen idee staat er niet in.' }),
          QT(T_NEST, 'Wat doen mensen soms bij een nest?', 'de lampen uitdoen', ['een hek bouwen', 'eten neerleggen'], 'Zoek terug: vinger op de regel. Alinea 4.', 'In alinea 4: mensen doen soms de lampen uit.'), G('taal/lezen'), G('taal/lezen'), G('taal/lezen'), G('taal/lezen')],
        pip: { vraag: 'Je weet het antwoord al. Wat doe je toch?', opties: ['Terugzoeken in de tekst', 'Meteen aanklikken', 'De vraag overslaan'], goed: 0 }, trucs: ['L03', 'X02'] },

      { id: 'lezen-5', titel: 'Na het lezen: de hoofdgedachte', doel: 'Ik zeg waar de tekst over gaat in één zin.',
        warm: [Q('Wat is de hoofdgedachte?', 'waar de tekst vooral over gaat', ['het eerste woord van de tekst', 'de moeilijkste zin'], 'Het is het belangrijkste van de hele tekst.', 'De hoofdgedachte vertelt waar de tekst vooral over gaat.'), G('taal/lezen')],
        film: [
          tk('Na het lezen zeg je de tekst in één zin.', kaart('Voor – Tijdens – <b>Na</b><br>Na: hoofdgedachte in één zin')),
          tk('De titel en de eerste en laatste zin helpen.', kaart('<b>titel</b> + eerste zin + laatste zin')),
          tk('Laat details weg. Zeg alleen het belangrijkste.', kaart('Brug: drijft op boten, draait open, bijnaam…<br>→ <b>de brug draait open voor schepen</b>'), J('Wat is een goede hoofdgedachte over de brug?', ['De brug draait open voor schepen', 'De brug heet Punda'], 0)),
          tk('Een goede hoofdgedachte is kort en past bij de hele tekst.', kaart('✔ kort · ✔ hele tekst · ✘ details')),
          tk('Zeg het in eigen woorden: dat is samenvatten.', kaart('Ik zeg: de tekst gaat over …'))],
        samen: [SS('Na: hoofdgedachte in één zin', QT(T_FLAM, 'Wat is de hoofdgedachte van de tekst?', "Flamingo's zijn bijzondere roze vogels", ["Flamingo's eten garnaaltjes", "Flamingo's staan op één poot"], 'Na: hoofdgedachte in één zin. Past de zin bij de hele tekst?', "De tekst gaat over kleur, poten en groepen. Dat past bij: flamingo's zijn bijzondere roze vogels.", { "Flamingo's eten garnaaltjes": 'Kijk nog eens: dat is maar één detail. De hoofdgedachte past bij de hele tekst.' })),
          SS('Na: hoofdgedachte in één zin', QT(T_BRUG, 'Welke zin vat de tekst het beste samen?', 'De Emmabrug is een brug die kan opendraaien', ['De brug heet de Swinging Old Lady', 'In 1888 lag er een brug'], 'Na: hoofdgedachte in één zin. Wat is het belangrijkste?', 'Het draait om de brug die opendraait. De bijnaam en het jaar zijn details.')),
          SS('Na: hoofdgedachte in één zin', QT(T_NEST, 'Welke titel past het beste bij de hele tekst?', 'Schildpadjes helpen naar zee', ['Lampen in het hotel', 'Eieren in de kuil'], 'Na: hoofdgedachte in één zin. Wat gebeurt er van begin tot eind?', 'Van de eieren tot het vinden van de zee: schildpadjes helpen naar zee.'))],
        check: [QT(T_FIETS, 'Wat is de hoofdgedachte?', 'Fietsen is slim, voor jou en voor de wereld', ['Fietsers hebben een bel nodig', 'In Nederland zijn veel fietsen'], 'Na: hoofdgedachte in één zin.', 'De tekst legt uit waarom fietsen slim is. Details zoals de bel zijn bijzaken.'),
          QT(T_ZEE, 'Welke zin is de beste samenvatting?', 'Zeeschildpadden leven in de zee en zwemmen ver', ['Schildpadden eten sponzen', 'Schildpadden hebben geen kieuwen'], 'Na: hoofdgedachte in één zin.', 'De hele tekst gaat over het leven van zeeschildpadden in zee.'),
          QT(T_FLAM, 'Welk stukje is geen hoofdgedachte maar een detail?', "Jonge flamingo's zijn grijs", ["Flamingo's zijn bijzondere vogels", "De tekst gaat over flamingo's"], 'Een detail komt maar één keer voor.', "Dat jonge flamingo's grijs zijn, is een detail.")],
        extra: { film: [tk('Begin met: de tekst gaat over …', kaart('De tekst gaat over <b>…</b>')), tk('Maak die zin af met het belangrijkste.', kaart('… <b>een brug die opendraait</b>.'))],
          q: [Q('Wat laat je weg in een hoofdgedachte?', 'kleine details', ['de titel', 'het onderwerp'], 'Zeg alleen het belangrijkste.', 'Details laat je weg.'), G('taal/lezen'), G('taal/lezen')] },
        zelf: [QT(T_NEST, 'Wat is de hoofdgedachte van alinea 1 en 2?', 'De schildpadmoeder legt eieren in het zand', ['Schildpadjes volgen de maan', 'Er zijn felle lampen'], 'Na: hoofdgedachte in één zin. Lees alleen alinea 1 en 2.', 'Alinea 1 en 2 gaan over het leggen van de eieren.'),
          QT(T_BRUG, 'Welke zin past niet bij de hoofdgedachte?', 'De bijnaam is Swinging Old Lady', ['De brug draait open', 'Schepen kunnen erdoor'], 'Welke zin is maar een detail?', 'De bijnaam is een detail, de rest gaat over het opendraaien.'), G('taal/lezen'), G('taal/lezen'), G('taal/lezen'), G('taal/lezen')],
        pip: { vraag: 'Wat is een goede hoofdgedachte?', opties: ['Eén zin die bij de hele tekst past', 'Het eerste woord', 'Alle details achter elkaar'], goed: 0 }, trucs: ['L03', 'X05'] },

      { id: 'lezen-6', titel: 'Twee teksten vergelijken', doel: 'Ik vergelijk wat twee teksten vertellen.',
        warm: [Q('Wat betekent vergelijken?', 'kijken wat gelijk en anders is', ['alles vergeten', 'één tekst kiezen'], 'Zoek verschillen en overeenkomsten.', 'Vergelijken is gelijkenissen en verschillen zoeken.'), G('taal/lezen')],
        film: [
          tk('Bij twee teksten zoek je: wat is hetzelfde, wat anders?', kaart('Tekst A ⇄ Tekst B')),
          tk('Doe de Leesroute voor allebei de teksten.', kaart('Voor – Tijdens – Na<br>voor <b>A</b> en voor <b>B</b>')),
          tk('Zoek terug: wat zegt tekst A? En wat zegt tekst B?', kaart('A: schildpadden op het <b>strand</b><br>B: schildpadden in <b>zee</b>'), J('Over welk dier gaan allebei de teksten?', ['zeeschildpadden', "flamingo's"], 0)),
          tk('Hetzelfde onderwerp, maar andere informatie.', kaart('A: eieren, nest, lampen<br>B: eten, zwemmen, lucht')),
          tk('Na: schrijf in één zin wat allebei vertellen.', kaart('Beide teksten gaan over zeeschildpadden.'))],
        samen: [SS('Voor: kijk titel en voorspel', Q('Tekst A (strand) en tekst B (zee). Waar gaan allebei over?', 'zeeschildpadden', ["flamingo's", 'de Emmabrug'], 'Voor: kijk titel en voorspel. Lees beide titels.', 'Allebei gaan over zeeschildpadden.', null, TT)),
          SS('Zoek terug: vinger op de regel', Q('Welke tekst vertelt over het eten van schildpadden?', 'tekst B (in zee)', ['tekst A (op het strand)', 'geen van beide'], 'Zoek terug: vinger op de regel. Zoek het woord eten.', 'Over zeegras, krabben en kwallen staat iets in tekst B.', { 'tekst A (op het strand)': 'Kijk nog eens: zoek het terug in de tekst. Tekst A gaat over eieren en lampen.' }, TT)),
          SS('Zoek terug: vinger op de regel', Q('Welke tekst vertelt iets over lampen?', 'tekst A (op het strand)', ['tekst B (in zee)', 'allebei'], 'Zoek terug: vinger op de regel. Zoek het woord lampen.', 'Lampen staan alleen in tekst A.', null, TT))],
        check: [Q('Wat staat in allebei de teksten?', 'Zeeschildpadden leggen eieren op het strand', ['Zeeschildpadden eten alleen vlees', 'Zeeschildpadden slapen op het strand'], 'Zoek terug: vinger op de regel. Zoek het woord eieren.', 'Tekst A vertelt over het leggen van eieren. Tekst B zegt: daar leggen ze later hun eigen eieren.', null, TT),
          Q('Wat is het verschil tussen de teksten?', 'A gaat over het strand, B over het leven in zee', ['A gaat over vogels, B over schepen', 'A en B zijn precies gelijk'], 'Voor: kijk titel en voorspel. Vergelijk de titels.', 'A: schildpadden op het strand. B: schildpadden in zee.', null, TT),
          Q('Je wilt weten wat een zeeschildpad eet. Welke tekst lees je?', 'tekst B', ['tekst A', 'geen van beide'], 'Zoek terug: vinger op de regel.', 'Het eten staat in tekst B.', null, TT)],
        extra: { film: [tk('Maak twee kolommen: A en B.', kaart('<b>A</b>: strand, eieren<br><b>B</b>: zee, eten')), tk('Wat staat in allebei? Dat is de overeenkomst.', kaart('Allebei: zeeschildpadden'))],
          q: [Q('Twee teksten over honden: één over eten, één over spelen. Zijn ze hetzelfde?', 'nee, ze vertellen andere dingen', ['ja, precies hetzelfde', 'ja, allebei over katten'], 'Wat vertelt elke tekst?', 'Het onderwerp is gelijk, de informatie niet.'), G('taal/lezen'), G('taal/lezen')] },
        zelf: [Q('Welke tekst vertelt hoe lang ze onder water blijven?', 'tekst B', ['tekst A', 'allebei'], 'Zoek terug: vinger op de regel. Zoek een paar uur.', 'Dat staat in tekst B, alinea 1.', null, TT),
          Q('Welk woord staat in allebei de teksten?', 'zeeschildpadden', ['kuil', 'kwallen'], 'Zoek terug: vinger op de regel.', 'Zeeschildpadden staat in beide teksten.', null, TT), G('taal/lezen'), G('taal/lezen'), G('taal/lezen'), G('taal/lezen')],
        pip: { vraag: 'Wat zoek je bij twee teksten?', opties: ['Wat hetzelfde en wat anders is', 'Welke tekst langer is', 'Welke tekst mooier is'], goed: 0 }, trucs: ['L03', 'X02'] },

      { id: 'lezen-7', titel: 'Evalueren: waarom is deze tekst geschreven?', doel: 'Ik zie wat de schrijver wil en wat klopt.',
        warm: [Q('Welk doel heeft een recept?', 'laten zien hoe je iets maakt', ['laten lachen', 'overtuigen'], 'Een recept vertelt stap voor stap.', 'Een recept is een instructie.'), G('taal/lezen')],
        film: [
          tk('Een schrijver heeft altijd een doel met zijn tekst.', kaart('informeren · overtuigen · vermaken · uitleggen hoe')),
          tk('Informeren: je leert iets. Overtuigen: de schrijver wil iets van je.', kaart('Ik vind dat … · Kom snel! · de beste')),
          tk('Zoek terug: staan er meningen en grote woorden in?', kaart('“de <b>beste</b> les van het eiland”<br>“<b>alle</b> kinderen”'), J('Is “de beste les van het eiland” een feit?', ['Nee, een mening', 'Ja, een feit'], 0)),
          tk('Na: past de tekst bij wat ik weet en wat ik vind?', kaart('Feit: kun je nagaan.<br>Mening: iemand vindt het.')),
          tk('Zo oordeel je: is de tekst betrouwbaar?', kaart('Bewijs? Bron? Of alleen “de beste”?'))],
        samen: [SS('Na: hoofdgedachte in één zin', QT(T_ZWEM, 'Wat wil de schrijver van deze tekst?', 'je overtuigen om zwemles te nemen', ['alleen vertellen wat zwemmen is', 'je laten lachen'], 'Na: hoofdgedachte in één zin. Welke woorden proberen je over te halen?', 'Kom snel, de beste: de schrijver wil dat je zwemles neemt.', { 'alleen vertellen wat zwemmen is': 'Kijk nog eens: de schrijver zegt ook “Kies daarom”. Zoek het terug in de tekst.' })),
          SS('Zoek terug: vinger op de regel', QT(T_ZWEM, 'Welke zin is een mening?', 'Je krijgt de beste les van het eiland', ['Zwemmen is gezond', 'Je woont op een eiland'], 'Zoek terug: vinger op de regel. Wat kun je niet meten?', 'De beste les is wat iemand vindt. Dat is een mening.')),
          SS('Tijdens: lees, markeer signaalwoorden', QT(T_ZWEM, 'Welk signaalwoord in alinea 1 geeft een gevolg?', 'dus', ['maar', 'daarna'], 'Tijdens: lees, markeer signaalwoorden. Alinea 1.', 'Je woont op een eiland, dus overal is water: dus geeft het gevolg.'))],
        check: [QT(T_FLAM, "Wat is het doel van de tekst over flamingo's?", 'informeren', ['overtuigen', 'laten lachen'], 'Staan er meningen of feiten?', "De tekst geeft feiten over flamingo's: informeren."),
          QT(T_ZWEM, 'Waarom is deze tekst niet helemaal betrouwbaar?', 'Er staan grote woorden zoals “de beste” en “alle” in', ['Er staan getallen in', 'Het is een lange tekst'], 'Zoek terug: vinger op de regel.', 'De beste en alle kinderen zijn grote woorden: dat is meer reclame dan bewijs.'),
          QT(T_ZWEM, 'Welke zin is een feit?', 'Je woont op een eiland', ['Je krijgt de beste les', 'Alle kinderen zijn echte zwemmers'], 'Een feit kun je nagaan.', 'Dat je op een eiland woont, kun je nagaan.')],
        extra: { film: [tk('Feit of mening? Een feit kun je nagaan.', kaart('Curaçao is een eiland → feit<br>Curaçao is het mooist → mening')), tk('Een mening hoort bij: ik vind, de beste, het leukst.', kaart('<b>ik vind</b> · <b>de beste</b> · <b>het leukst</b>'))],
          q: [Q('“Ijs smaakt het lekkerst.” Feit of mening?', 'mening', ['feit', 'allebei'], 'Kun je het nagaan?', 'Smaak is wat iemand vindt.'), G('taal/lezen'), G('taal/lezen')] },
        zelf: [QT(T_ZWEM, 'Wie heeft deze tekst waarschijnlijk geschreven?', 'iemand van een zwemschool', ['een dokter', 'een weerman'], 'Zoek terug: vinger op de regel. Wie wordt genoemd?', 'In alinea 2 wordt zwemschool De Blauwe Golf genoemd: dat is reclame.'),
          QT(T_FIETS, 'Welke zin is een feit?', 'In Nederland zijn meer fietsen dan mensen', ['Fietsen is het leukste vervoer', 'Iedereen houdt van fietsen'], 'Kun je het nagaan?', 'Het aantal fietsen en mensen kun je tellen.'), G('taal/lezen'), G('taal/lezen'), G('taal/lezen'), G('taal/lezen')],
        pip: { vraag: 'Welk woord hoort bij een mening?', opties: ['de beste', '1888', 'garnaaltjes'], goed: 0 }, trucs: ['L01', 'X02'] }
    ],
    proef: { n: 10, gen: ['taal/lezen'], mix: ['taal/woorden', 'taal/leestekens'], items: [
      QT(T_FLAM, 'Wat is de hoofdgedachte?', "Flamingo's zijn bijzondere roze vogels", ["Flamingo's eten garnaaltjes", "Flamingo's zijn grijs"], 'Na: hoofdgedachte in één zin.', "De tekst gaat over meer dan één ding: flamingo's als bijzondere roze vogels."),
      QT(T_FLAM, "Waarom worden flamingo's bleker?", 'Ze eten te weinig garnaaltjes en algen', ['Ze staan te lang in het water', 'Ze worden oud'], 'Zoek terug: vinger op de regel. Alinea 2.', 'Alinea 2: eet een flamingo weinig van dat eten, dan wordt hij bleker.'),
      QT(T_BRUG, 'Wat betekent “pontonbrug”?', 'een brug die op boten drijft', ['een brug van steen', 'een brug in de lucht'], 'Zoek terug: vinger op de regel. Alinea 2.', "De brug drijft op boten: zo'n brug heet een pontonbrug."),
      QT(T_BRUG, 'Wat gebeurt er als er een schip aankomt?', 'De brug draait open', ['De brug zakt weg', 'De brug wordt voor altijd gesloten'], 'Zoek terug: vinger op de regel.', 'Een motor draait de brug open.'),
      QT(T_NEST, "Waarom komen schildpadjes meestal 's nachts uit het zand?", 'Het is koeler en er zijn minder vijanden', ['Ze slapen overdag', 'De maan is te fel'], 'Zoek terug: vinger op de regel. Alinea 3.', 'Alinea 3 noemt koeler en minder vijanden.'),
      QT(T_NEST, 'Wie bedoelt “Ze” in: “Ze volgen het licht van de maan”?', 'de kleine schildpadjes', ['de moeder', 'de eieren'], 'Zoek terug: vinger op de regel.', 'De kleine schildpadjes volgen het licht.'),
      QT(T_FIETS, 'Welk signaalwoord laat een tegenstelling zien?', 'Toch', ['Daarom', 'Want'], 'Tijdens: lees, markeer signaalwoorden.', 'Toch moet je opletten: dat is een tegenstelling.'),
      QT(T_ZWEM, 'Wat is het doel van de tekst?', 'overtuigen', ['informeren', 'vermaken'], 'Na: past de tekst bij wat ik weet en wat ik vind?', 'De schrijver wil dat je naar De Blauwe Golf komt.'),
      Q('Twee teksten: A over schildpadden die eieren leggen, B over wat ze eten. Welk onderwerp is gelijk?', 'zeeschildpadden', ['kwallen', 'de maan'], 'Voor: kijk titel en voorspel.', 'Allebei gaan over zeeschildpadden.'),
      QT(T_ZEE, 'Waarom moeten zeeschildpadden naar boven?', 'Ze halen lucht en hebben geen kieuwen', ['Ze willen zon', 'Ze eten dan zeegras'], 'Zoek terug: vinger op de regel. Alinea 1.', 'Ze hebben geen kieuwen, dus moeten ze lucht halen.')
    ] }
  });

  /* =====================================================================
     TAAL / WOORDEN: de Woordenroute (Lees – Hint – Wissel – Check)
     ===================================================================== */
  const WS = ['Lees de hele zin', 'Zoek een hint in de zin', 'Probeer een ander woord', 'Check: klopt de zin nog?'];
  registerLes('taal/woorden', {
    aanpak: { naam: 'De Woordenroute', ezel: 'Lees – Hint – Wissel – Check', stappen: WS,
      voorbeeld: { som: 'Na de wandeling was ik uitgeput.', regels: ['Lees de hele zin', 'Hint: na een wandeling ben je moe', 'Probeer een ander woord: heel erg moe', 'Check: Na de wandeling was ik heel erg moe ✓'] } },
    lessen: [
      { id: 'woorden-1', titel: 'Synoniemen: woorden met dezelfde betekenis', doel: 'Ik vind een woord dat hetzelfde betekent.',
        warm: [G('taal/woorden', 'easy'), Q('Wat is het tegenovergestelde van warm?', 'koud', ['heet', 'lauw'], 'Het woord dat precies andersom is.', 'Warm en koud zijn tegenstellingen.')],
        film: [
          tk('Sommige woorden betekenen bijna hetzelfde. Dat zijn synoniemen.', kaart('blij = <b>vrolijk</b><br>snel = <b>vlug</b>')),
          tk('Stap één: Lees de hele zin.', kaart('Ik ben <b>blij</b> met mijn cadeau.')),
          tk('Probeer een ander woord. Past vrolijk in de zin?', kaart('Ik ben <b>vrolijk</b> met mijn cadeau.'), J('Past “vrolijk” goed in de zin?', ['ja, bijna hetzelfde', 'nee'], 0)),
          tk('Check: klopt de zin nog? Zo vind je een synoniem.', kaart('Lees – Hint – Wissel – Check<br>✔ de zin klopt nog'))],
        samen: [SS('Lees de hele zin', Q('Welk woord betekent bijna hetzelfde als vlug?', 'snel', ['langzaam', 'stil'], 'Probeer een ander woord in de zin: Hij loopt vlug.', 'Vlug en snel betekenen hetzelfde.', { langzaam: 'Kijk nog eens: langzaam is het tegenovergestelde. We zoeken hetzelfde.' })),
          SS('Probeer een ander woord', Q('Welk woord betekent bijna hetzelfde als prachtig?', 'mooi', ['lelijk', 'klein'], 'Probeer een ander woord: een prachtig huis, een ... huis.', 'Prachtig en mooi zijn synoniemen.', { lelijk: 'Kijk nog eens: lelijk is het tegenovergestelde.' })),
          SS('Check: klopt de zin nog?', Q('“Mila is boos.” Welk woord kan in plaats van boos?', 'kwaad', ['blij', 'moe'], 'Check: klopt de zin nog? Mila is ... past dan nog.', 'Boos en kwaad betekenen hetzelfde.'))],
        check: [Q('Welk woord betekent bijna hetzelfde als huis?', 'woning', ['tuin', 'dak'], 'Lees – Hint – Wissel – Check.', 'Een huis is een woning.'),
          Q('Welk woord past in plaats van rennen?', 'hollen', ['lopen', 'zwemmen'], 'Probeer een ander woord in de zin.', 'Rennen en hollen betekenen hetzelfde.'),
          Q('Welk woord betekent bijna hetzelfde als enorm?', 'reusachtig', ['piepklein', 'dun'], 'Het is heel groot.', 'Enorm en reusachtig: heel groot.')],
        extra: { film: [tk('Een synoniem past in dezelfde zin.', kaart('Het huis is <b>groot</b> / <b>enorm</b>.')), tk('Zeg de zin twee keer. Klopt hij allebei?', kaart('✔ groot ✔ enorm'))],
          q: [Q('Welk woord past in de zin: “Het eten is lekker = het eten is ...”?', 'heerlijk', ['koud', 'duur'], 'Probeer een ander woord.', 'Lekker en heerlijk: bijna hetzelfde.'), G('taal/woorden', 'easy'), G('taal/woorden', 'easy')] },
        zelf: [Q('Welk woord betekent bijna hetzelfde als praten?', 'babbelen', ['zwijgen', 'slapen'], 'Lees de hele zin.', 'Praten en babbelen: bijna hetzelfde.'), Q('Welk woord betekent hetzelfde als moe?', 'vermoeid', ['wakker', 'sterk'], 'Probeer een ander woord.', 'Moe en vermoeid zijn synoniemen.'), G('taal/woorden'), G('taal/woorden'), G('taal/woorden'), G('taal/woorden')],
        pip: { vraag: 'Wat is een synoniem?', opties: ['Een woord met bijna dezelfde betekenis', 'Een woord met een andere betekenis', 'Een rijmwoord'], goed: 0 }, trucs: ['L11', 'X02'] },

      { id: 'woorden-2', titel: 'Tegenstellingen', doel: 'Ik vind het woord dat precies andersom is.',
        warm: [Q('Welk woord betekent bijna hetzelfde als vrolijk?', 'blij', ['boos', 'bang'], 'Probeer een ander woord.', 'Vrolijk en blij zijn synoniemen.'), G('taal/woorden', 'easy')],
        film: [
          tk('Een tegenstelling is precies andersom.', kaart('warm ↔ <b>koud</b><br>dapper ↔ <b>bang</b>')),
          tk('Lees de hele zin. Zoek een hint.', kaart('De soep is <b>heet</b>. Straks is hij ...')),
          tk('Probeer een ander woord: het tegenovergestelde van heet.', kaart('heet ↔ <b>koud</b>'), J('Wat is de tegenstelling van vol?', ['leeg', 'groot'], 0)),
          tk('Check: klopt de zin nog? Dat is de Woordenroute.', kaart('✔ precies andersom'))],
        samen: [SS('Lees de hele zin', Q('Wat is het tegenovergestelde van dapper?', 'bang', ['sterk', 'stoer'], 'Lees de hele zin: Hij is dapper, hij is niet ...', 'Dapper en bang zijn tegenstellingen.', { sterk: 'Kijk nog eens: sterk is geen tegenstelling van dapper. Bedenk wat precies andersom is.' })),
          SS('Probeer een ander woord', Q('Wat is het tegenovergestelde van vroeg?', 'laat', ['snel', 'gisteren'], 'Probeer een ander woord: te vroeg ↔ te ...', 'Vroeg en laat zijn tegenstellingen.')),
          SS('Check: klopt de zin nog?', Q('Wat is het tegenovergestelde van dun?', 'dik', ['lang', 'zacht'], 'Check: klopt de zin nog? Een dun boek ↔ een ... boek.', 'Dun en dik zijn tegenstellingen.'))],
        check: [Q('Wat is het tegenovergestelde van hoog?', 'laag', ['lang', 'groot'], 'Lees – Hint – Wissel – Check.', 'Hoog ↔ laag.'), Q('Wat is het tegenovergestelde van begin?', 'einde', ['midden', 'start'], 'Precies andersom.', 'Begin ↔ einde. Start is een synoniem van begin.', { start: 'Kijk nog eens: start betekent hetzelfde als begin.' }),
          Q('Wat is het tegenovergestelde van sterk?', 'zwak', ['groot', 'zwaar'], 'Probeer een ander woord.', 'Sterk ↔ zwak.')],
        extra: { film: [tk('Met een kleine truc: zet niet ervoor.', kaart('mogelijk ↔ <b>on</b>mogelijk')), tk('Niet alles heeft zo’n paar. Zoek het beste woord.', kaart('groot ↔ klein'))],
          q: [Q('Wat is het tegenovergestelde van vol?', 'leeg', ['groot', 'rond'], 'Probeer een ander woord.', 'Vol ↔ leeg.'), G('taal/woorden', 'easy'), G('taal/woorden', 'easy')] },
        zelf: [Q('Wat is het tegenovergestelde van snel?', 'langzaam', ['vlug', 'hard'], 'Lees de hele zin.', 'Snel ↔ langzaam.'), Q('Wat is het tegenovergestelde van blij?', 'verdrietig', ['vrolijk', 'boos'], 'Probeer een ander woord.', 'Blij ↔ verdrietig.'), G('taal/woorden'), G('taal/woorden'), G('taal/woorden'), G('taal/woorden')],
        pip: { vraag: 'Wat is een tegenstelling?', opties: ['Een woord dat precies andersom is', 'Een woord dat hetzelfde betekent', 'Een woord met twee delen'], goed: 0 }, trucs: ['L11', 'L10'] },

      { id: 'woorden-3', titel: 'Categorieën: wat hoort bij elkaar?', doel: 'Ik zeg welk woord bij een groep hoort.',
        warm: [Q('Welk woord hoort bij fruit?', 'mango', ['stoel', 'fiets'], 'Wat kun je eten en is zoet?', 'Een mango is fruit.'), G('taal/woorden', 'easy')],
        film: [
          tk('Woorden die bij elkaar horen, vormen een groep.', kaart('mango · banaan · ananas<br>→ <b>fruit</b>')),
          tk('Lees de hele zin. Welke woorden horen bij elkaar?', kaart('hond · kat · konijn · <b>tafel</b>')),
          tk('Probeer een ander woord: welk woord is de verzamelnaam?', kaart('hond · kat · konijn → <b>dieren</b>'), J('Welk woord hoort niet bij de groep?', ['tafel', 'konijn'], 0)),
          tk('Check: klopt de groep nog als je het woord erbij zet?', kaart('Een tafel is geen dier. Eruit!'))],
        samen: [SS('Lees de hele zin', Q('Welk woord hoort er niet bij: banaan, mango, stoel, ananas?', 'stoel', ['mango', 'ananas'], 'Welke is geen fruit?', 'Banaan, mango en ananas zijn fruit. Een stoel niet.')),
          SS('Probeer een ander woord', Q('Wat is de verzamelnaam van bus, trein en boot?', 'vervoermiddelen', ['gebouwen', 'kleren'], 'Probeer een ander woord: waar reis je mee?', 'Bus, trein en boot zijn vervoermiddelen.')),
          SS('Check: klopt de zin nog?', Q('Wat is de verzamelnaam van rood, geel en groen?', 'kleuren', ['vruchten', 'getallen'], 'Check: klopt de zin nog?', 'Rood, geel en groen zijn kleuren.'))],
        check: [Q('Welk woord hoort er niet bij: hond, kat, vis, tafel?', 'tafel', ['vis', 'kat'], 'Lees – Hint – Wissel – Check.', 'De rest zijn dieren.'), Q('Wat is de verzamelnaam van gitaar, trommel en fluit?', 'muziekinstrumenten', ['speelgoed', 'meubels'], 'Wat maakt muziek?', 'Het zijn muziekinstrumenten.'),
          Q('Welk woord hoort er niet bij: trui, broek, jurk, appel?', 'appel', ['trui', 'jurk'], 'Wat draag je niet?', 'Trui, broek en jurk zijn kleren.')],
        extra: { film: [tk('Een groep heeft een naam, zoals dieren of kleren.', kaart('🐕 🐈 🐇 = <b>dieren</b>')), tk('Zoek wat niet past.', kaart('🐕 🐈 🪑 ← de stoel past niet'))],
          q: [Q('Welke groep: appel, peer, sinaasappel?', 'fruit', ['groente', 'dieren'], 'Wat kun je eten?', 'Appel, peer en sinaasappel zijn fruit.'), G('taal/woorden', 'easy'), G('taal/woorden', 'easy')] },
        zelf: [Q('Welk woord hoort er niet bij: papegaai, flamingo, meeuw, haai?', 'haai', ['meeuw', 'papegaai'], 'Welke is geen vogel?', 'Papegaai, flamingo en meeuw zijn vogels. Een haai is een vis.'), Q('Wat is de verzamelnaam van fiets, auto en bus?', 'vervoermiddelen', ['planten', 'eten'], 'Probeer een ander woord.', 'Het zijn vervoermiddelen.'), G('taal/woorden'), G('taal/woorden'), G('taal/woorden'), G('taal/woorden')],
        pip: { vraag: 'Wat is een verzamelnaam?', opties: ['Een naam voor een hele groep', 'Een naam van één persoon', 'Een rijmwoord'], goed: 0 }, trucs: ['L11', 'X04'] },

      { id: 'woorden-4', titel: 'Betekenis uit de context', doel: 'Ik raad een nieuw woord uit de zin.',
        warm: [Q('Wat doe je als je een woord niet kent?', 'de hele zin lezen', ['het woord overslaan', 'stoppen met lezen'], 'Wat staat er om het woord heen?', 'De zin eromheen geeft hints.'), G('taal/woorden')],
        film: [
          tk('Ken je een woord niet? Dan helpt de zin eromheen.', kaart('Na de wandeling was ik <b>uitgeput</b>.')),
          tk('Lees de hele zin. Zoek een hint: wandeling.', kaart('Hint: <b>wandeling</b> → je wordt moe')),
          tk('Probeer een ander woord: heel erg moe.', kaart('Ik was <b>heel erg moe</b>.'), J('Wat betekent “uitgeput”?', ['heel erg moe', 'heel blij'], 0)),
          tk('Check: klopt de zin nog? Ja, dat past.', kaart('✔ Na de wandeling was ik heel erg moe.'))],
        samen: [SS('Zoek een hint in de zin', Q('Het water was helder: je zag de vissen op de bodem. Wat is helder?', 'doorzichtig en schoon', ['donker en vies', 'heel diep'], 'Zoek een hint in de zin: je ziet de vissen.', 'Je ziet de vissen op de bodem, dus het water is doorzichtig.', { 'donker en vies': 'Kijk nog eens: als het water donker was, zag je de vissen niet. Zoek een hint in de zin.' })),
          SS('Lees de hele zin', Q('De flamingo is zeldzaam: je ziet er maar een paar. Wat is zeldzaam?', 'je ziet het niet vaak', ['je ziet het overal', 'het is heel groot'], 'Zoek een hint in de zin: maar een paar.', 'Je ziet er maar een paar, dus zeldzaam is niet vaak.')),
          SS('Probeer een ander woord', Q('De kapitein stuurde het schip behendig tussen de rotsen. Wat betekent behendig?', 'handig en vaardig', ['langzaam', 'bang'], 'Probeer een ander woord in de zin.', 'Tussen rotsen sturen lukt alleen als je handig en vaardig bent.'))],
        check: [Q('Mila was verbaasd: zo’n grote taart had ze niet verwacht. Wat is verbaasd?', 'verrast', ['boos', 'moe'], 'Zoek een hint in de zin: niet verwacht.', 'Je had het niet verwacht, dus je bent verrast.'), Q('Het was enorm druk: overal stonden mensen. Wat is enorm druk?', 'heel erg druk', ['heel stil', 'een beetje leeg'], 'Zoek een hint in de zin: overal stonden mensen.', 'Overal mensen: heel erg druk.'),
          Q('Hij was gretig en at alles op. Wat betekent gretig?', 'hij wil heel graag', ['hij is bang', 'hij heeft geen zin'], 'Zoek een hint in de zin: at alles op.', 'Wie alles opeet, wil heel graag.')],
        extra: { film: [tk('Een hint kan voor of na het woord staan.', kaart('Het is <b>glad</b>, ik glijd uit.')), tk('Zeg wat je denkt dat het betekent. Check daarna.', kaart('glad = je glijdt uit'))],
          q: [Q('Het is heet: ik smelt bijna. Wat is heet?', 'heel warm', ['heel koud', 'heel nat'], 'Zoek een hint in de zin: ik smelt.', 'Je smelt bijna: het is heel warm.'), G('taal/woorden', 'easy'), G('taal/woorden', 'easy')] },
        zelf: [Q('De trap was steil: ik moest hard klimmen. Wat is steil?', 'heel schuin omhoog', ['heel plat', 'heel breed'], 'Zoek een hint in de zin: hard klimmen.', 'Steil betekent heel schuin omhoog.'), Q('De juf was tevreden: iedereen had goed gewerkt. Wat is tevreden?', 'blij met iets', ['boos', 'moe'], 'Zoek een hint in de zin: goed gewerkt.', 'Goed gewerkt: de juf is blij.'), G('taal/woorden'), G('taal/woorden'), G('taal/woorden'), G('taal/woorden')],
        pip: { vraag: 'Je kent een woord niet. Wat doe je eerst?', opties: ['De hele zin lezen en een hint zoeken', 'Het woord overslaan', 'Stoppen met lezen'], goed: 0 }, trucs: ['L11', 'X02'], verbinding: 'context-woord' },

      { id: 'woorden-5', titel: 'Woorddelen: on-, -heid, -ing', doel: 'Ik haal een woord uit elkaar en snap het.',
        warm: [Q('Wat betekent “onmogelijk”?', 'niet mogelijk', ['heel mogelijk', 'bijna mogelijk'], 'Het begint met on-.', 'On- betekent: niet.'), G('taal/woorden')],
        film: [
          wd('Veel woorden bestaan uit delen. Haal ze uit elkaar.', ['on', 'mogelijk'], { 0: 'regel', 1: 'stam' }, { 0: 'niet', 1: 'hoofddeel' }),
          wd('On- betekent niet. Onmogelijk is niet mogelijk.', ['on', 'waar'], { 0: 'regel', 1: 'stam' }, { 0: 'niet', 1: 'waar' }, J('Wat betekent “ongelukkig”?', ['niet gelukkig', 'heel gelukkig'], 0)),
          wd('Het achtervoegsel -heid maakt van een bijvoeglijk woord een zelfstandig woord.', ['snel', 'heid'], { 0: 'stam', 1: 'regel' }, { 0: 'bn', 1: 'zn' }),
          wd('Het achtervoegsel -ing maakt van een werkwoord een zelfstandig woord.', ['wandel', 'ing'], { 0: 'stam', 1: 'regel' }, { 0: 'ww', 1: 'zn' }),
          tk('Lees – Hint – Wissel – Check: haal het woord uit elkaar.', kaart('on + mogelijk = <b>niet</b> mogelijk'))],
        samen: [SS('Lees de hele zin', Q('Wat betekent “onwaar”?', 'niet waar', ['heel waar', 'bijna waar'], 'Haal het woord uit elkaar: on + waar.', 'On- betekent niet.')),
          SS('Probeer een ander woord', Q('Welk woord hoort bij -heid: gezond___ ?', 'gezondheid', ['gezonding', 'ongezond'], 'Probeer een ander woord: gezond is een bijvoeglijk woord.', 'Gezond + heid = gezondheid.', { gezonding: 'Kijk nog eens: -ing hoort bij een werkwoord. Gezond is geen werkwoord.' })),
          SS('Check: klopt de zin nog?', Q('Welk woord hoort bij -ing: wandel___ ?', 'wandeling', ['wandelheid', 'onwandel'], 'Wandelen is een werkwoord. Welk achtervoegsel past?', 'Wandel + ing = wandeling.'))],
        check: [Q('Wat betekent “ongevaarlijk”?', 'niet gevaarlijk', ['heel gevaarlijk', 'een beetje gevaarlijk'], 'Haal het woord uit elkaar.', 'On- betekent niet.'), Q('Welk woord is een zelfstandig naamwoord?', 'vrijheid', ['vrij', 'onvrij'], 'Past “de” of “het” ervoor?', 'De vrijheid: dat is een zelfstandig naamwoord.'),
          Q('Welk woord hoort bij: oefen___ ?', 'oefening', ['oefenheid', 'onoefen'], 'Oefenen is een werkwoord.', 'Oefen + ing = oefening.')],
        extra: { film: [wd('Haal het woord uit elkaar: wat blijft er over?', ['on', 'veilig'], { 0: 'regel', 1: 'stam' }, { 0: 'niet', 1: 'veilig' }), tk('Onveilig is niet veilig.', kaart('on + veilig = <b>niet</b> veilig'))],
          q: [Q('Wat betekent “onzeker”?', 'niet zeker', ['heel zeker', 'altijd zeker'], 'Haal het woord uit elkaar.', 'On + zeker = niet zeker.'), G('taal/woorden', 'easy'), G('taal/woorden', 'easy')] },
        zelf: [Q('Welk woord past: blij___ ?', 'blijheid', ['blijing', 'onblij'], 'Blij is een bijvoeglijk woord.', 'Blij + heid = blijheid.'), Q('Welk woord past: teken___ ?', 'tekening', ['tekenheid', 'ontekeen'], 'Tekenen is een werkwoord.', 'Teken + ing = tekening.'), G('taal/woorden'), G('taal/woorden'), G('taal/woorden'), G('taal/woorden')],
        pip: { vraag: 'Wat betekent on- voor een woord?', opties: ['niet', 'heel erg', 'weer'], goed: 0 }, trucs: ['L10', 'S02'], verbinding: 'woordfamilie' }
    ],
    proef: { n: 10, gen: ['taal/woorden'], mix: ['taal/woordsoort', 'taal/spreuk'], items: [
      Q('Welk woord betekent bijna hetzelfde als enorm?', 'reusachtig', ['piepklein', 'dun'], 'Probeer een ander woord.', 'Enorm en reusachtig: heel groot.'),
      Q('Wat is het tegenovergestelde van dapper?', 'bang', ['stoer', 'sterk'], 'Lees – Hint – Wissel – Check.', 'Dapper ↔ bang.'),
      Q('Welk woord hoort er niet bij: mango, banaan, stoel, ananas?', 'stoel', ['mango', 'ananas'], 'Welke is geen fruit?', 'De rest is fruit.'),
      Q('Het water was helder: je zag de vissen op de bodem. Wat is helder?', 'doorzichtig', ['donker', 'diep'], 'Zoek een hint in de zin.', 'Je ziet de vissen, dus het water is doorzichtig.'),
      Q('Wat betekent “onmogelijk”?', 'niet mogelijk', ['heel mogelijk', 'bijna mogelijk'], 'Haal het woord uit elkaar.', 'On- betekent niet.'),
      Q('Welk woord past: snel___ ?', 'snelheid', ['sneling', 'onsnel'], 'Snel is een bijvoeglijk woord.', 'Snel + heid = snelheid.'),
      Q('Hij was gretig en at alles op. Wat betekent gretig?', 'hij wil heel graag', ['hij is bang', 'hij heeft geen zin'], 'Zoek een hint in de zin.', 'Wie alles opeet, wil heel graag.'),
      Q('Welk woord betekent hetzelfde als boos?', 'kwaad', ['blij', 'moe'], 'Probeer een ander woord.', 'Boos en kwaad zijn synoniemen.'),
      Q('Wat is de verzamelnaam van bus, trein en boot?', 'vervoermiddelen', ['kleren', 'gebouwen'], 'Waar reis je mee?', 'Het zijn vervoermiddelen.'),
      Q('Welk woord hoort bij: wandel___ ?', 'wandeling', ['wandelheid', 'onwandel'], 'Wandelen is een werkwoord.', 'Wandel + ing = wandeling.')
    ] }
  });

  /* =====================================================================
     TAAL / WOORDSOORT: DE – TIJD – EEN – ZIN
     ===================================================================== */
  const WSO = ['De of het ervoor? Zelfstandig', 'Een naam? Ook zelfstandig', 'Verleden tijd kan? Werkwoord', 'Tussen een en zn? Bijvoeglijk', 'Check in de hele zin'];
  registerLes('taal/woordsoort', {
    aanpak: { naam: 'De Woordsoortenroute', ezel: 'DE – TIJD – EEN – ZIN', // eigen ezelsbrug
      stappen: WSO, voorbeeld: { som: 'Pip eet een lekkere pastechi.', regels: ['Pastechi: de pastechi → zelfstandig', 'eet: at kan → werkwoord', 'lekkere: een lekkere pastechi → bijvoeglijk', 'Check in de hele zin ✓'] } },
    lessen: [
      { id: 'woordsoort-1', titel: 'Zelfstandig naamwoord: de of het ervoor', doel: 'Ik herken een zelfstandig naamwoord met de of het.',
        warm: [G('taal/woordsoort', 'easy'), Q('Welk woord is een dier?', 'hond', ['loopt', 'groot'], 'Wat kun je zien en aaien?', 'Een hond is een dier.')],
        film: [
          tk('Een zelfstandig naamwoord is een mens, dier, ding of plaats.', kaart('de <b>kat</b> · het <b>huis</b> · <b>Curaçao</b>')),
          tk('Stap één: De of het ervoor? Zelfstandig.', kaart('de fiets ✔<br>het boek ✔<br>de loopt ✘')),
          zs('Pip eet een pastechi. Welke woorden passen met de of het?', ['Pip', 'eet', 'een', 'pastechi'], {}, J('Welk woord kan met “de” ervoor?', ['pastechi', 'eet'], 0)),
          tk('Een naam? Ook zelfstandig: Pip en Curaçao horen erbij.', kaart('<b>Pip</b>, <b>Curaçao</b>, <b>Willemstad</b>')),
          tk('Check in de hele zin: klopt het nog?', kaart('✔ de pastechi'))],
        samen: [SS('De of het ervoor? Zelfstandig', Q('Welk woord is een zelfstandig naamwoord?', 'tafel', ['rennen', 'groot'], 'De of het ervoor? Zelfstandig. De tafel past.', 'De tafel: dus een zelfstandig naamwoord.', { rennen: 'Kijk nog eens: de rennen past niet. Rennen is een werkwoord.' })),
          SS('De of het ervoor? Zelfstandig', Q('Welk woord is een zelfstandig naamwoord in: “De kat springt op de tafel.”?', 'kat', ['springt', 'op'], 'De of het ervoor? Zelfstandig.', 'De kat past. Springt is een werkwoord.')),
          SS('Check in de hele zin', Q('Welke woorden zijn zelfstandig in: “Mila leest een boek.”?', 'Mila en boek', ['leest en een', 'Mila en leest'], 'De of het ervoor? Zelfstandig. Mila is een naam.', 'Mila is een naam en het boek is een ding.'))],
        check: [Q('Welk woord is een zelfstandig naamwoord?', 'strand', ['lopen', 'mooi'], 'De of het ervoor? Zelfstandig.', 'Het strand: zelfstandig.'), Q('In welke zin staat een zelfstandig naamwoord?', 'De hond blaft.', ['Hij rent snel.', 'Wij zingen mooi.'], 'Zoek een woord met de of het ervoor.', 'De hond: hond is zelfstandig.'),
          Q('Welk woord is geen zelfstandig naamwoord?', 'fietsen', ['fiets', 'school'], 'De of het ervoor? Zelfstandig.', 'Fietsen is een werkwoord. De fiets en de school zijn zelfstandig.')],
        extra: { film: [tk('Kun je het zien of aanraken? Dan is het vaak zelfstandig.', kaart('🐕 🏠 🌴')), tk('Zeg: de ... of het ... Past het?', kaart('de hond ✔ · het huis ✔'))],
          q: [Q('Past “de” of “het” voor boom?', 'ja: de boom', ['nee', 'alleen een'], 'Zeg het hardop.', 'De boom: zelfstandig.'), G('taal/woordsoort', 'easy'), G('taal/woordsoort', 'easy')] },
        zelf: [G('taal/woordsoort', 'easy'), G('taal/woordsoort', 'easy'), G('taal/woordsoort'), G('taal/woordsoort'), G('taal/woordsoort'), G('taal/sorteertaal', 'easy')],
        pip: { vraag: 'Hoe herken je een zelfstandig naamwoord?', opties: ['Je kunt “de” of “het” ervoor zetten', 'Je kunt “ik” ervoor zetten', 'Het staat altijd vooraan'], goed: 0 }, trucs: ['L07', 'X02'] },

      { id: 'woordsoort-2', titel: 'Werkwoord: verleden tijd', doel: 'Ik herken een werkwoord met de verleden tijd.',
        warm: [Q('Welk woord past met “de” ervoor?', 'kat', ['loopt', 'groot'], 'De of het ervoor? Zelfstandig.', 'De kat: zelfstandig.'), G('taal/woordsoort', 'easy')],
        film: [
          tk('Een werkwoord zegt wat je doet of wat er gebeurt.', kaart('<b>fietsen · eten · regenen</b>')),
          tk('Stap twee: Verleden tijd kan? Werkwoord.', kaart('Pip fietst → Pip <b>fietste</b>')),
          zs('Pip eet. Verander de tijd: Pip at.', ['Pip', 'eet', 'een', 'pastechi'], {}, J('Welk woord kan in de verleden tijd?', ['eet', 'pastechi'], 0)),
          tk('Een zelfstandig woord kun je niet in de verleden tijd zetten.', kaart('de pastechi → ✘ de pastechite')),
          tk('Check in de hele zin: klopt het nog?', kaart('Pip at een pastechi ✔'))],
        samen: [SS('Verleden tijd kan? Werkwoord', Q('Welk woord kan in de verleden tijd?', 'loopt', ['mooi', 'strand'], 'Verleden tijd kan? Werkwoord. Loopt → liep.', 'Loopt wordt liep: werkwoord.', { mooi: 'Kijk nog eens: mooi kun je niet in de verleden tijd zetten.' })),
          SS('Verleden tijd kan? Werkwoord', Q('Welk woord is het werkwoord in: “De kinderen spelen buiten.”?', 'spelen', ['kinderen', 'buiten'], 'Verleden tijd kan? Werkwoord. Spelen → speelden.', 'Spelen wordt speelden: werkwoord.')),
          SS('Check in de hele zin', Q('Welk woord is geen werkwoord?', 'huis', ['wonen', 'zingen'], 'Verleden tijd kan? Werkwoord.', 'Huis blijft huis: een zelfstandig naamwoord. Wonen en zingen veranderen in de verleden tijd.'))],
        check: [Q('Welk woord is een werkwoord?', 'springen', ['springplank', 'kleine'], 'Verleden tijd kan? Werkwoord.', 'Springen is het werkwoord (sprong is al verleden tijd).', { kleine: 'Kijk nog eens: kleine is een bijvoeglijk naamwoord.' }), Q('In welke zin zit een werkwoord?', 'De zon schijnt.', ['De grote zon.', 'Een blauwe zee.'], 'Verleden tijd kan? Werkwoord.', 'Schijnt wordt scheen: werkwoord.'),
          Q('Wat is de verleden tijd van lopen?', 'liep', ['loopte', 'lopte'], 'Verleden tijd kan? Werkwoord.', 'Lopen is een sterk werkwoord: liep.')],
        extra: { film: [tk('Zeg “gisteren” ervoor. Past de zin dan nog?', kaart('<b>Gisteren</b> speelde Noor.')), tk('Past het? Dan is het een werkwoord.', kaart('speelt → speelde ✔'))],
          q: [Q('Welk woord zegt wat je doet?', 'zwemmen', ['water', 'nat'], 'Verleden tijd kan? Werkwoord.', 'Zwemmen is een werkwoord.'), G('taal/woordsoort', 'easy'), G('taal/woordsoort', 'easy')] },
        zelf: [G('taal/woordsoort'), G('taal/woordsoort'), G('taal/woordsoort'), G('taal/woordsoort'), G('taal/sorteertaal', 'easy'), G('taal/sorteertaal')],
        pip: { vraag: 'Hoe herken je een werkwoord?', opties: ['Je kunt de tijd veranderen', 'Er kan “de” voor', 'Het staat altijd achteraan'], goed: 0 }, trucs: ['L08', 'L05'] },

      { id: 'woordsoort-3', titel: 'Bijvoeglijk naamwoord: tussen een en zn', doel: 'Ik herken een bijvoeglijk naamwoord.',
        warm: [Q('Welk woord kan in de verleden tijd?', 'zingt', ['mooi', 'strand'], 'Verleden tijd kan? Werkwoord.', 'Zingt wordt zong.'), G('taal/woordsoort', 'easy')],
        film: [
          tk('Een bijvoeglijk naamwoord zegt hoe iets is.', kaart('een <b>leuke</b> fiets<br>een <b>rode</b> bal')),
          tk('Stap drie: Tussen een en zn? Bijvoeglijk.', kaart('een [ ... ] fiets<br>een <b>snelle</b> fiets ✔')),
          zs('Lees de zin. Past leuke tussen een en fiets?', ['Mila', 'heeft', 'een', 'leuke', 'fiets'], {}, J('Past “leuke” tussen “een” en “fiets”?', ['ja', 'nee'], 0)),
          tk('Een bijvoeglijk woord krijgt vaak een -e erbij.', kaart('een leuk huis · een leuk<b>e</b> fiets')),
          tk('Check in de hele zin: klopt het nog?', kaart('✔ Mila heeft een leuke fiets'))],
        samen: [SS('Tussen een en zn? Bijvoeglijk', Q('Welk woord past tussen “een” en “huis”?', 'groot', ['rennen', 'huis'], 'Tussen een en zn? Bijvoeglijk. Een groot huis.', 'Een groot huis: groot is bijvoeglijk.', { rennen: 'Kijk nog eens: een rennen huis past niet.' })),
          SS('Tussen een en zn? Bijvoeglijk', Q('Welk woord is bijvoeglijk in: “Het kleine konijn huppelt.”?', 'kleine', ['konijn', 'huppelt'], 'Tussen een en zn? Bijvoeglijk. Het kleine konijn.', 'Kleine zegt hoe het konijn is.')),
          SS('Check in de hele zin', Q('Welk woord is geen bijvoeglijk naamwoord?', 'schelp', ['mooie', 'glimmende'], 'Tussen een en zn? Bijvoeglijk.', 'Een schelp is een ding: zelfstandig.'))],
        check: [Q('Welk woord is bijvoeglijk?', 'spannend', ['boek', 'lezen'], 'Tussen een en zn? Bijvoeglijk.', 'Een spannend boek.'), Q('Welke zin heeft een bijvoeglijk naamwoord?', 'Een rode bal rolt weg.', ['Mila rent snel.', 'Noor en Sem spelen.'], 'Zoek: een ... bal.', 'Rode is bijvoeglijk.'),
          Q('Welk woord past tussen “een” en “taart”?', 'lekkere', ['bakken', 'tafel'], 'Tussen een en zn? Bijvoeglijk.', 'Een lekkere taart.')],
        extra: { film: [tk('Bijvoeglijke woorden zijn de kleuren en eigenschappen.', kaart('rood · groot · mooi · nat')), tk('Probeer: een ... fiets. Past het?', kaart('een <b>rode</b> fiets ✔'))],
          q: [Q('Welk woord zegt hoe iets is?', 'groen', ['rennen', 'tafel'], 'Tussen een en zn? Bijvoeglijk.', 'Een groene boom.'), G('taal/woordsoort', 'easy'), G('taal/woordsoort', 'easy')] },
        zelf: [G('taal/woordsoort'), G('taal/woordsoort'), G('taal/woordsoort'), G('taal/woordsoort'), G('taal/woordsoort'), G('taal/woordsoort', 'hard')],
        pip: { vraag: 'Welk woord past tussen “een” en “bal”?', opties: ['rode', 'rolt', 'strand'], goed: 0 }, trucs: ['L09', 'S02'], verbinding: 'achtervoegsel-woordsoort' },

      { id: 'woordsoort-4', titel: 'Lidwoord en alle soorten samen', doel: 'Ik gebruik de, het en een en kies de soort.',
        warm: [Q('Welk woord is bijvoeglijk?', 'groot', ['loopt', 'hond'], 'Tussen een en zn? Bijvoeglijk.', 'Een groot huis.'), G('taal/woordsoort', 'easy')],
        film: [
          tk('De, het en een heten lidwoorden. Ze staan voor een zelfstandig woord.', kaart('<b>de</b> hond · <b>het</b> huis · <b>een</b> huis')),
          tk('De of het ervoor? Dan is het woord zelfstandig.', kaart('de, het → zelfstandig')),
          zs('Gebruik alle stappen: de, tijd, een, zin.', ['De', 'kleine', 'kat', 'springt'], {}, J('Welk woord is bijvoeglijk?', ['kleine', 'springt'], 0)),
          tk('Eerst De, dan Tijd, dan Een, dan Zin. Dat is de route.', kaart('DE – TIJD – EEN – ZIN')),
          tk('Check in de hele zin: klopt alles samen?', kaart('de kat (zn) · kleine (bn) · springt (ww)'))],
        samen: [SS('De of het ervoor? Zelfstandig', Q('Welk woord is een lidwoord?', 'het', ['springt', 'groot'], 'De of het ervoor? Zelfstandig.', 'Het is een lidwoord bij een zelfstandig woord.')),
          SS('Verleden tijd kan? Werkwoord', Q('Welke soort is “springt” in: “De kleine kat springt.”?', 'werkwoord', ['bijvoeglijk', 'zelfstandig'], 'Verleden tijd kan? Werkwoord. Springt → sprong.', 'Springt wordt sprong: werkwoord.')),
          SS('Check in de hele zin', Q('Welke soort is “kleine”?', 'bijvoeglijk', ['werkwoord', 'zelfstandig'], 'Tussen een en zn? Bijvoeglijk. Een kleine kat.', 'Kleine zegt hoe de kat is.'))],
        check: [Q('De grote vogel vliegt. Welk woord is zelfstandig?', 'vogel', ['grote', 'vliegt'], 'De of het ervoor? Zelfstandig.', 'De vogel: zelfstandig.'), Q('Wij eten een lekkere mango. Welk woord is bijvoeglijk?', 'lekkere', ['eten', 'mango'], 'Tussen een en zn? Bijvoeglijk.', 'Een lekkere mango.'),
          Q('Mila tekent een bloem. Welk woord is het werkwoord?', 'tekent', ['Mila', 'bloem'], 'Verleden tijd kan? Werkwoord.', 'Tekent wordt tekende.')],
        extra: { film: [tk('Kleuren in je hoofd: zn groen, ww rood, bn blauw.', kaart('<b>zn</b> · <b>ww</b> · <b>bn</b>')), tk('Zo houd je ze uit elkaar.', kaart('DE – TIJD – EEN – ZIN'))],
          q: [Q('Welke soort is “de”?', 'lidwoord', ['werkwoord', 'bijvoeglijk'], 'De, het en een heten ...', 'De is een lidwoord.'), G('taal/woordsoort', 'easy'), G('taal/woordsoort', 'easy')] },
        zelf: [G('taal/woordsoort'), G('taal/woordsoort'), G('taal/woordsoort'), G('taal/woordsoort', 'hard'), G('taal/woordsoort', 'hard'), G('taal/sorteertaal')],
        pip: { vraag: 'Welke volgorde van de route klopt?', opties: ['DE – TIJD – EEN – ZIN', 'ZIN – DE – TIJD – EEN', 'TIJD – ZIN – EEN – DE'], goed: 0 }, trucs: ['L07', 'L08', 'L09'] }
    ],
    proef: { n: 10, gen: ['taal/woordsoort'], mix: ['taal/zinsdelen', 'taal/woorden'], items: [
      Q('Welk woord is een zelfstandig naamwoord?', 'tafel', ['rennen', 'groot'], 'De of het ervoor? Zelfstandig.', 'De tafel.'),
      Q('Welk woord is een werkwoord?', 'zwemmen', ['water', 'nat'], 'Verleden tijd kan? Werkwoord.', 'Zwemmen → zwom.'),
      Q('Welk woord is bijvoeglijk?', 'spannend', ['boek', 'lezen'], 'Tussen een en zn? Bijvoeglijk.', 'Een spannend boek.'),
      Q('De kleine kat springt. Welk woord is bijvoeglijk?', 'kleine', ['kat', 'springt'], 'Tussen een en zn? Bijvoeglijk.', 'Een kleine kat.'),
      Q('Welk woord is geen werkwoord?', 'huis', ['wonen', 'zingen'], 'Verleden tijd kan? Werkwoord.', 'Huis blijft huis.'),
      Q('Mila tekent een bloem. Welk woord is zelfstandig?', 'bloem', ['tekent', 'een'], 'De of het ervoor? Zelfstandig.', 'De bloem.'),
      Q('Welk woord is een lidwoord?', 'het', ['hij', 'huis'], 'De, het en een.', 'Het is een lidwoord.'),
      Q('Wij eten een lekkere mango. Welk woord is het werkwoord?', 'eten', ['lekkere', 'mango'], 'Verleden tijd kan? Werkwoord.', 'Eten → aten.'),
      Q('Welk woord past tussen “een” en “taart”?', 'lekkere', ['bakken', 'tafel'], 'Tussen een en zn? Bijvoeglijk.', 'Een lekkere taart.'),
      Q('Welke soort is “kat” in: “De kat slaapt.”?', 'zelfstandig naamwoord', ['werkwoord', 'bijvoeglijk naamwoord'], 'De of het ervoor? Zelfstandig.', 'De kat: zelfstandig.')
    ] }
  });

  /* =====================================================================
     TAAL / ZINSDELEN: de Treinaanpak (de persoonsvorm is de locomotief)
     ===================================================================== */
  const ZS = ['Maak er een vraag van', 'Eerste woord: persoonsvorm', 'Vraag: wie of wat + pv?', 'Check: verander de tijd'];
  registerLes('taal/zinsdelen', {
    aanpak: { naam: 'De Treinaanpak', ezel: 'Eerst de locomotief: de persoonsvorm!', // eigen ezelsbrug
      stappen: ZS, voorbeeld: { som: 'De hond blaft.', regels: ['Vraag: Blaft de hond?', 'Eerste woord: blaft = persoonsvorm', 'Wie of wat blaft? De hond = onderwerp', 'Check: De hond blafte ✓'] } },
    lessen: [
      { id: 'zinsdelen-1', titel: 'De persoonsvorm: maak er een vraag van', doel: 'Ik vind de persoonsvorm met een vraag.',
        warm: [Q('Welk woord is een werkwoord?', 'zingen', ['mooi', 'tafel'], 'Verleden tijd kan? Werkwoord.', 'Zingen wordt zong.'), G('taal/woordsoort', 'easy')],
        film: [
          zs('Een zin is als een trein. De locomotief trekt hem.', ['De', 'hond', 'blaft'], { 2: 'pv' }),
          tk('De locomotief heet de persoonsvorm.', kaart('🚂 <b>persoonsvorm</b> = werkwoord dat de zin trekt')),
          tk('Stap één: Maak er een vraag van.', kaart('De hond blaft.<br>→ <b>Blaft</b> de hond?')),
          zs('Het eerste woord van de vraag is de persoonsvorm.', ['Blaft', 'de', 'hond', '?'], { 0: 'pv' }, J('Welk woord is de persoonsvorm in “Pip eet een koekje”?', ['eet', 'koekje'], 0)),
          tk('Zo vind je de locomotief altijd.', kaart('Eet Pip een koekje? → <b>eet</b>'))],
        samen: [SS('Maak er een vraag van', Q('Wat is de persoonsvorm in: “De kat springt op de tafel.”?', 'springt', ['kat', 'tafel'], 'Maak er een vraag van: Springt de kat op de tafel?', 'Springt staat vooraan in de vraag: persoonsvorm.', { kat: 'Kijk nog eens: maak er een vraag van. Het eerste woord is springt.' })),
          SS('Eerste woord: persoonsvorm', Q('Wat is de persoonsvorm in: “Mila heeft een rode fiets.”?', 'heeft', ['rode', 'fiets'], 'Maak er een vraag van: Heeft Mila een rode fiets?', 'Heeft staat vooraan: persoonsvorm.')),
          SS('Eerste woord: persoonsvorm', Q('Wat is de persoonsvorm in: “Wij hebben een taart gebakken.”?', 'hebben', ['gebakken', 'taart'], 'Maak er een vraag van: Hebben wij een taart gebakken?', 'Hebben staat vooraan in de vraag. Gebakken blijft achteraan.', { gebakken: 'Kijk nog eens: maak er een vraag van. Het eerste woord is hebben.' }))],
        check: [Q('Wat is de persoonsvorm in: “Noor leest een boek.”?', 'leest', ['boek', 'een'], 'Maak er een vraag van.', 'Leest Noor een boek? Leest is de persoonsvorm.'), Q('Wat is de persoonsvorm in: Kun jij mij helpen?', 'Kun', ['helpen', 'mij'], 'De zin is al een vraag.', 'Kun staat vooraan: persoonsvorm. Helpen is het tweede werkwoord.', { helpen: 'Kijk nog eens: het eerste werkwoord vooraan is de persoonsvorm.' }),
          Q('Wat is de persoonsvorm in: “De zon schijnt.”?', 'schijnt', ['zon', 'de'], 'Maak er een vraag van: Schijnt de zon?', 'Schijnt is de persoonsvorm.')],
        extra: { film: [tk('Draai de zin om: maak er een vraag van.', kaart('Mila rent. → <b>Rent</b> Mila?')), tk('Wat vooraan staat, is de locomotief.', kaart('🚂 Rent')) ],
          q: [Q('Wat is de persoonsvorm in: “Pip lacht.”?', 'lacht', ['Pip', 'de'], 'Maak er een vraag van: Lacht Pip?', 'Lacht staat vooraan.'), G('taal/zinsdelen', 'easy'), G('taal/zinsdelen', 'easy')] },
        zelf: [G('taal/zinsdelen', 'easy'), G('taal/zinsdelen', 'easy'), G('taal/zinsdelen'), G('taal/zinsdelen'), G('taal/zinsdelen'), G('taal/zinsdelen')],
        pip: { vraag: 'Hoe vind je de persoonsvorm met een vraag?', opties: ['Het eerste woord van de vraag', 'Het laatste woord', 'Het grootste woord'], goed: 0 }, trucs: ['L05', 'X02'], verbinding: 'vraag-vraagteken' },

      { id: 'zinsdelen-2', titel: 'De persoonsvorm: verander de tijd', doel: 'Ik check de persoonsvorm met een andere tijd.',
        warm: [Q('Maak een vraag: Pip eet een koekje. Wat staat vooraan?', 'Eet', ['Pip', 'Koekje'], 'Maak er een vraag van.', 'Eet Pip een koekje?'), G('taal/zinsdelen', 'easy')],
        film: [
          zs('Nog een manier: verander de tijd van de zin.', ['Pip', 'eet', 'een', 'koekje'], { 1: 'pv' }),
          zs('Pip at een koekje. Alleen eet veranderde.', ['Pip', 'at', 'een', 'koekje'], { 1: 'pv' }, J('Welk woord veranderde?', ['eet → at', 'koekje'], 0)),
          tk('Stap vier: Check: verander de tijd.', kaart('Het woord dat verandert is de <b>persoonsvorm</b>.')),
          zs('Bij twee werkwoorden verandert alleen de persoonsvorm.', ['Wij', 'hebben', 'gebakken'], { 1: 'pv' }),
          zs('Wij hadden gebakken. Hebben werd hadden.', ['Wij', 'hadden', 'gebakken'], { 1: 'pv' })],
        samen: [SS('Check: verander de tijd', Q('Verander de tijd: De kat springt. Welk woord verandert?', 'springt', ['kat', 'de'], 'Check: verander de tijd. Springt → sprong.', 'Springt wordt sprong: dat is de persoonsvorm.')),
          SS('Check: verander de tijd', Q('Verander de tijd: Noor loopt naar school. Welk woord verandert?', 'loopt', ['school', 'naar'], 'Check: verander de tijd. Loopt → liep.', 'Loopt wordt liep.')),
          SS('Check: verander de tijd', Q('Wij hebben een taart gebakken. Welk woord verandert als je de tijd verandert?', 'hebben', ['gebakken', 'taart'], 'Check: verander de tijd. Wij hadden een taart gebakken.', 'Hebben wordt hadden, gebakken blijft.', { gebakken: 'Kijk nog eens: verander de tijd. Gebakken blijft staan.' }))],
        check: [Q('Welk woord verandert: Mila fietst naar huis → gisteren ...?', 'fietst', ['huis', 'naar'], 'Check: verander de tijd.', 'Fietst wordt fietste.'), Q('Welk woord verandert: Gisteren vond Yara een schelp → nu ...?', 'vond', ['schelp', 'een'], 'Check: verander de tijd.', 'Vond wordt vindt.'),
          Q('Wat is de persoonsvorm in: “De juf leest een verhaal.”?', 'leest', ['verhaal', 'juf'], 'Check: verander de tijd. De juf las een verhaal.', 'Leest wordt las.')],
        extra: { film: [zs('Doe de tijd-truc: gisteren of morgen ervoor.', ['Gisteren', 'speelde', 'Noor'], { 1: 'pv' }), tk('Het woord dat meeverandert, is de locomotief.', kaart('speelt → speelde'))],
          q: [Q('Welk woord verandert: Pip lacht → Pip ...?', 'lachte', ['lachend', 'gelachen'], 'Check: verander de tijd.', 'Lacht wordt lachte.'), G('taal/zinsdelen', 'easy'), G('taal/zinsdelen', 'easy')] },
        zelf: [G('taal/zinsdelen', 'easy'), G('taal/zinsdelen'), G('taal/zinsdelen'), G('taal/zinsdelen'), G('taal/zinsdelen', 'hard'), G('taal/zinsdelen', 'hard')],
        pip: { vraag: 'Wat verandert als je de tijd verandert?', opties: ['De persoonsvorm', 'Het onderwerp', 'Het koekje'], goed: 0 }, trucs: ['L05', 'L08'] },

      { id: 'zinsdelen-3', titel: 'Het onderwerp: wie of wat + pv?', doel: 'Ik vind het onderwerp met wie of wat.',
        warm: [Q('Wat is de persoonsvorm in: “De hond blaft.”?', 'blaft', ['hond', 'de'], 'Maak er een vraag van: Blaft de hond?', 'Blaft.'), G('taal/zinsdelen', 'easy')],
        film: [
          zs('De locomotief is gevonden. Nu de wagon erachter.', ['De', 'hond', 'blaft'], { 2: 'pv' }),
          tk('Stap drie: Vraag: wie of wat + pv?', kaart('Wie of wat <b>blaft</b>?')),
          zs('Antwoord: de hond. Dat is het onderwerp.', ['De', 'hond', 'blaft'], { 0: 'ow', 1: 'ow', 2: 'pv' }, J('Wie of wat blaft?', ['de hond', 'blaft'], 0)),
          tk('Let op: ook “Het regent” heeft een onderwerp.', kaart('Wat regent? <b>Het</b>.')),
          tk('Check: verander de tijd. Het onderwerp blijft staan.', kaart('De hond blafte ✔'))],
        samen: [SS('Vraag: wie of wat + pv?', Q('Wat is het onderwerp in: “De kat springt op de tafel.”?', 'de kat', ['de tafel', 'springt'], 'Vraag: wie of wat + pv? Wie springt?', 'Wie springt? De kat.', { 'de tafel': 'Kijk nog eens: vraag wie of wat springt. De tafel springt niet.' })),
          SS('Vraag: wie of wat + pv?', Q('Wat is het onderwerp in: “Mila heeft een rode fiets.”?', 'Mila', ['een rode fiets', 'heeft'], 'Vraag: wie of wat + pv? Wie heeft?', 'Wie heeft? Mila.')),
          SS('Vraag: wie of wat + pv?', Q('Wat is het onderwerp in: “Het regent.”?', 'Het', ['regent', 'niets'], 'Vraag: wie of wat + pv? Wat regent?', 'Wat regent? Het.'))],
        check: [Q('Wat is het onderwerp in: “Noor leest een boek.”?', 'Noor', ['een boek', 'leest'], 'Vraag: wie of wat + pv? Wie leest?', 'Wie leest? Noor.'), Q('Wat is het onderwerp in: “Papa bakt pannenkoeken.”?', 'Papa', ['pannenkoeken', 'bakt'], 'Vraag: wie of wat + pv? Wie bakt?', 'Wie bakt? Papa.'),
          Q('Wat is het onderwerp in: “De flamingo staat op één poot.”?', 'de flamingo', ['één poot', 'staat'], 'Vraag: wie of wat + pv? Wie staat?', 'Wie staat? De flamingo.')],
        extra: { film: [tk('Eerst de locomotief, dan vraag je: wie of wat?', kaart('🚂 blaft → 🐕 de hond')), tk('Zo vind je het onderwerp.', kaart('onderwerp = de hond'))],
          q: [Q('Wie loopt in: “Pip loopt naar school.”?', 'Pip', ['school', 'loopt'], 'Wie loopt?', 'Pip loopt.'), G('taal/zinsdelen', 'easy'), G('taal/zinsdelen', 'easy')] },
        zelf: [G('taal/zinsdelen'), G('taal/zinsdelen'), G('taal/zinsdelen'), G('taal/zinsdelen'), G('taal/zinsdelen', 'hard'), G('taal/zinsdelen', 'hard')],
        pip: { vraag: 'Hoe vind je het onderwerp?', opties: ['Wie of wat + persoonsvorm?', 'Het eerste woord pakken', 'Het langste woord pakken'], goed: 0 }, trucs: ['L06', 'L05'], verbinding: 'pv-onderwerp' },

      { id: 'zinsdelen-4', titel: 'Het onderwerp staat niet altijd vooraan', doel: 'Ik vind het onderwerp ook midden in de zin.',
        warm: [Q('Wie of wat staat er in: “Mila fietst.”?', 'Mila', ['fietst', 'niets'], 'Vraag: wie of wat + pv?', 'Wie fietst? Mila.'), G('taal/zinsdelen', 'easy')],
        film: [
          zs('Morgen gaan wij naar het strand. Waar staat het onderwerp?', ['Morgen', 'gaan', 'wij', 'naar het strand'], { 1: 'pv' }),
          tk('Vraag: wie of wat + pv? Wie gaan?', kaart('Wie <b>gaan</b>? <b>Wij</b>.')),
          zs('Wij is het onderwerp, midden in de zin.', ['Morgen', 'gaan', 'wij', 'naar het strand'], { 1: 'pv', 2: 'ow' }, J('Wie gaan er naar het strand?', ['wij', 'morgen'], 0)),
          zs('Het onderwerp kan uit meer woorden bestaan.', ['De', 'kinderen', 'van', 'groep 6', 'spelen', 'buiten'], { 0: 'ow', 1: 'ow', 2: 'ow', 3: 'ow', 4: 'pv' }),
          tk('Altijd: eerst de persoonsvorm, dan wie of wat.', kaart('🚂 → 👥'))],
        samen: [SS('Vraag: wie of wat + pv?', Q('Wat is het onderwerp in: “Gisteren vond Yara een schelp.”?', 'Yara', ['Gisteren', 'een schelp'], 'Vraag: wie of wat + pv? Wie vond?', 'Wie vond? Yara.', { Gisteren: 'Kijk nog eens: gisteren zegt wanneer, niet wie. Vraag wie of wat + vond.' })),
          SS('Vraag: wie of wat + pv?', Q('Wat is het onderwerp in: “Op zaterdag gaat de familie naar de markt.”?', 'de familie', ['Op zaterdag', 'de markt'], 'Vraag: wie of wat + pv? Wie gaat?', 'Wie gaat? De familie.')),
          SS('Vraag: wie of wat + pv?', Q('Wat is het onderwerp in: “De kinderen van groep 6 spelen buiten.”?', 'De kinderen van groep 6', ['buiten', 'groep 6 spelen'], 'Vraag: wie of wat + pv? Wie spelen?', 'Wie spelen? De kinderen van groep 6.'))],
        check: [Q('Wat is het onderwerp in: “Vanavond kijken wij naar de sterren.”?', 'wij', ['Vanavond', 'de sterren'], 'Vraag: wie of wat + pv? Wie kijken?', 'Wie kijken? Wij.'), Q('Wat is het onderwerp in: Kun jij mij helpen?', 'jij', ['mij', 'helpen'], 'Vraag: wie of wat + pv? Wie kun?', 'Wie kan helpen? Jij.', { mij: 'Kijk nog eens: wie kun? Jij kunt, niet mij.' }),
          Q('Wat is het onderwerp in: “In de zomer zwemmen de kinderen in de zee.”?', 'de kinderen', ['In de zomer', 'in de zee'], 'Vraag: wie of wat + pv? Wie zwemmen?', 'Wie zwemmen? De kinderen.')],
        extra: { film: [tk('Begin de zin met iets anders? Het onderwerp schuift op.', kaart('<b>Wij</b> gaan morgen. / Morgen gaan <b>wij</b>.')), tk('Het onderwerp blijft hetzelfde.', kaart('Wie gaan? Wij.'))],
          q: [Q('Wie is het onderwerp in: Morgen komt Noor?', 'Noor', ['Morgen', 'komt'], 'Vraag: wie of wat + pv? Wie komt?', 'Noor komt.'), G('taal/zinsdelen', 'easy'), G('taal/zinsdelen', 'easy')] },
        zelf: [G('taal/zinsdelen'), G('taal/zinsdelen'), G('taal/zinsdelen', 'hard'), G('taal/zinsdelen', 'hard'), G('taal/zinsdelen', 'hard'), G('taal/zinsdelen', 'hard')],
        pip: { vraag: 'Waar staat het onderwerp?', opties: ['Het kan overal staan', 'Altijd vooraan', 'Altijd achteraan'], goed: 0 }, trucs: ['L06', 'L05'] },

      { id: 'zinsdelen-5', titel: 'De zin als trein: alles samen', doel: 'Ik gebruik de hele Treinaanpak voor een zin.',
        warm: [Q('Wat is het onderwerp in: “De kat slaapt.”?', 'de kat', ['slaapt', 'niets'], 'Vraag: wie of wat + pv?', 'Wie slaapt? De kat.'), G('taal/zinsdelen', 'easy')],
        film: [
          zs('Zin 1: Maak er een vraag van.', ['De', 'kleine', 'kat', 'springt', 'op de tafel'], {}),
          zs('Springt de kleine kat op de tafel? Springt is de locomotief.', ['De', 'kleine', 'kat', 'springt', 'op de tafel'], { 3: 'pv' }),
          zs('Wie of wat springt? De kleine kat.', ['De', 'kleine', 'kat', 'springt', 'op de tafel'], { 0: 'ow', 1: 'ow', 2: 'ow', 3: 'pv' }, J('Welke woorden zijn het onderwerp?', ['De kleine kat', 'op de tafel'], 0)),
          zs('Op de tafel hoort bij de trein als wagon.', ['De', 'kleine', 'kat', 'springt', 'op de tafel'], { 0: 'ow', 1: 'ow', 2: 'ow', 3: 'pv', 4: 'wg' }),
          tk('Check: verander de tijd. De kleine kat sprong.', kaart('✔ De kleine kat sprong op de tafel.'))],
        samen: [SS('Maak er een vraag van', Q('Wat is de persoonsvorm in: “Pip eet een grote pastechi.”?', 'eet', ['grote', 'pastechi'], 'Maak er een vraag van: Eet Pip een grote pastechi?', 'Eet is de persoonsvorm.')),
          SS('Vraag: wie of wat + pv?', Q('Wat is het onderwerp in die zin?', 'Pip', ['een grote pastechi', 'eet'], 'Vraag: wie of wat + pv? Wie eet?', 'Wie eet? Pip.', null, { visual: kaart('Pip eet een grote pastechi.') })),
          SS('Check: verander de tijd', Q('Verander de tijd: Pip eet een grote pastechi. Wat wordt het?', 'Pip at een grote pastechi', ['Pip eet een groot pastechi', 'Pip heeft eet'], 'Check: verander de tijd. Eet → at.', 'Eet wordt at: Pip at een grote pastechi.'))],
        check: [Q('Wat is de persoonsvorm in: “De juf leest een spannend verhaal.”?', 'leest', ['juf', 'spannend'], 'Maak er een vraag van.', 'Leest de juf een spannend verhaal?'), Q('Wat is het onderwerp in: “De juf leest een spannend verhaal.”?', 'De juf', ['een spannend verhaal', 'leest'], 'Vraag: wie of wat + pv?', 'Wie leest? De juf.'),
          Q('Verander de tijd: De juf leest een spannend verhaal. Wat wordt het?', 'De juf las een spannend verhaal', ['De juf leest las', 'De juf leesde'], 'Check: verander de tijd.', 'Leest wordt las.')],
        extra: { film: [tk('Drie stappen: vraag, wie of wat, tijd.', kaart('1 vraag · 2 wie of wat · 3 tijd')), tk('Doe ze altijd in dezelfde volgorde.', kaart('🚂 → 👥 → ⏪'))],
          q: [Q('Wat doe je eerst bij een zin?', 'er een vraag van maken', ['het onderwerp raden', 'de tijd vergeten'], 'Maak er een vraag van.', 'Eerst de locomotief vinden.'), G('taal/zinsdelen', 'easy'), G('taal/zinsdelen', 'easy')] },
        zelf: [G('taal/zinsdelen'), G('taal/zinsdelen'), G('taal/zinsdelen'), G('taal/zinsdelen', 'hard'), G('taal/zinsdelen', 'hard'), G('taal/woordsoort')],
        pip: { vraag: 'Welk onderdeel van de zin is de locomotief?', opties: ['De persoonsvorm', 'Het onderwerp', 'Het punt'], goed: 0 }, trucs: ['L05', 'L06'], verbinding: 'hoofdletter-punt' }
    ],
    proef: { n: 10, gen: ['taal/zinsdelen'], mix: ['taal/woordsoort', 'taal/leestekens'], items: [
      Q('Wat is de persoonsvorm in: “De hond blaft.”?', 'blaft', ['hond', 'de'], 'Maak er een vraag van.', 'Blaft de hond?'),
      Q('Wat is het onderwerp in: “De hond blaft.”?', 'de hond', ['blaft', 'niets'], 'Vraag: wie of wat + pv?', 'Wie blaft? De hond.'),
      Q('Wat is de persoonsvorm in: “Wij hebben een taart gebakken.”?', 'hebben', ['gebakken', 'taart'], 'Maak er een vraag van.', 'Hebben wij een taart gebakken?'),
      Q('Wat is het onderwerp in: “Morgen gaan wij naar het strand.”?', 'wij', ['Morgen', 'het strand'], 'Vraag: wie of wat + pv?', 'Wie gaan? Wij.'),
      Q('Verander de tijd: Noor loopt. Wat wordt het?', 'Noor liep', ['Noor loopde', 'Noor gelopen'], 'Check: verander de tijd.', 'Loopt wordt liep.'),
      Q('Wat is de persoonsvorm in: Kun jij mij helpen?', 'Kun', ['helpen', 'jij'], 'De zin is al een vraag.', 'Kun is het eerste werkwoord.'),
      Q('Wat is het onderwerp in: “Het regent.”?', 'Het', ['regent', 'niets'], 'Vraag: wie of wat + pv?', 'Wat regent? Het.'),
      Q('Wat is het onderwerp in: “De kinderen van groep 6 spelen buiten.”?', 'De kinderen van groep 6', ['buiten', 'spelen'], 'Vraag: wie of wat + pv?', 'Wie spelen? De kinderen van groep 6.'),
      Q('Welk woord verandert als je de tijd verandert in: Pip eet een koekje?', 'eet', ['koekje', 'een'], 'Check: verander de tijd.', 'Eet wordt at.'),
      Q('Hoe vind je de persoonsvorm?', 'er een vraag van maken', ['het langste woord pakken', 'het laatste woord pakken'], 'Maak er een vraag van.', 'Het eerste woord van de vraag is de persoonsvorm.')
    ] }
  });

  /* =====================================================================
     TAAL / SPREUK: de Plaatjes-aanpak
     ===================================================================== */
  const PS = ['Lees de hele uitdrukking', 'Zie het plaatje in je hoofd', 'Kan dat echt? Bedenk de bedoeling', 'Check in een eigen zin'];
  registerLes('taal/spreuk', {
    aanpak: { naam: 'De Plaatjes-aanpak', ezel: 'Plaatje – Past het? – Bedoeld', // eigen ezelsbrug
      stappen: PS, voorbeeld: { som: 'Het regent pijpenstelen.', regels: ['Lees de hele uitdrukking', 'Plaatje: pijpen vallen uit de lucht', 'Kan dat echt? Nee: het regent hard', 'Check: “Gisteren regende het pijpenstelen.” ✓'] } },
    lessen: [
      { id: 'spreuk-1', titel: 'Letterlijk of bedoeld?', doel: 'Ik zie het verschil tussen letterlijk en bedoeld.',
        warm: [G('taal/spreuk', 'easy'), Q('Wat betekent “snel” ?', 'vlug', ['langzaam', 'stil'], 'Probeer een ander woord.', 'Snel en vlug zijn synoniemen.')],
        film: [
          tk('Een uitdrukking zegt iets anders dan er staat.', kaart('“Het regent pijpenstelen”')),
          tk('Stap twee: Zie het plaatje in je hoofd.', kaart('🌧️ ⏐ ⏐ ⏐ pijpen uit de lucht?')),
          tk('Kan dat echt? Nee. Bedenk de bedoeling.', kaart('Bedoeld: het regent <b>heel hard</b>'), J('Valt er echt een pijp uit de lucht?', ['nee', 'ja'], 0)),
          tk('Check in een eigen zin: gisteren regende het pijpenstelen.', kaart('✔ Het regent heel hard.')),
          tk('Dat is de Plaatjes-aanpak.', kaart('Plaatje – Past het? – Bedoeld'))],
        samen: [SS('Zie het plaatje in je hoofd', Q('Wat betekent: Het regent pijpenstelen?', 'Het regent heel hard', ['Er vallen pijpjes', 'Het is koud'], 'Kan dat echt? Bedenk de bedoeling.', 'Het is een uitdrukking voor heel harde regen.', { 'Er vallen pijpjes': 'Kijk nog eens: het plaatje klopt niet echt. Bedenk de bedoeling.' })),
          SS('Kan dat echt? Bedenk de bedoeling', Q('Wat betekent: Een gat in de lucht springen?', 'Heel erg blij zijn', ['Een gat maken', 'Heel hoog springen'], 'Kan dat echt? Bedenk de bedoeling.', 'Het betekent heel erg blij zijn.')),
          SS('Check in een eigen zin', Q('Welke zin past bij: Uit je slof schieten?', 'Mila werd ineens boos', ['Mila deed haar sloffen uit', 'Mila ging slapen'], 'Check in een eigen zin.', 'Uit je slof schieten: ineens boos worden.'))],
        check: [Q('Wat betekent: Met de deur in huis vallen?', 'Meteen zeggen waar het om gaat', ['Struikelen over de deur', 'Een huis verlaten'], 'Zie het plaatje in je hoofd. Past dat echt?', 'Je zegt meteen waar het om gaat.'), Q('Wat betekent: Iets onder de knie hebben?', 'Iets goed kunnen', ['Iets verstoppen', 'Pijn in je knie'], 'Kan dat echt? Bedenk de bedoeling.', 'Je kunt iets goed.'),
          Q('Wat betekent: Kippenvel krijgen?', 'Rillen van spanning of kou', ['Veren krijgen', 'Een kip kopen'], 'Zie het plaatje in je hoofd.', 'Je krijgt bobbeltjes op je huid.')],
        extra: { film: [tk('Soms is het plaatje grappig. Dat helpt onthouden.', kaart('🐔 kip zonder kop')), tk('Zeg wat ze echt bedoelen.', kaart('druk rondrennen'))],
          q: [Q('Wat betekent: Hij is een haantje de voorste?', 'Hij wil altijd de eerste zijn', ['Hij is een haan', 'Hij is bang'], 'Zie het plaatje in je hoofd.', 'Haantje de voorste: altijd eerst willen zijn.'), G('taal/spreuk', 'easy'), G('taal/spreuk', 'easy')] },
        zelf: [G('taal/spreuk', 'easy'), G('taal/spreuk'), G('taal/spreuk'), G('taal/spreuk'), G('taal/spreuk', 'hard'), G('taal/spreuk', 'hard')],
        pip: { vraag: 'Wat is een uitdrukking?', opties: ['Iets dat iets anders bedoelt dan er staat', 'Een lang woord', 'Een rekensom'], goed: 0 }, trucs: ['X04', 'X05'] },

      { id: 'spreuk-2', titel: 'Dieren in uitdrukkingen', doel: 'Ik begrijp uitdrukkingen met dieren.',
        warm: [Q('Wat betekent: Het regent pijpenstelen?', 'Het regent heel hard', ['Het is droog', 'Het is koud'], 'Kan dat echt? Bedenk de bedoeling.', 'Heel harde regen.'), G('taal/spreuk', 'easy')],
        film: [
          tk('Veel uitdrukkingen hebben een dier.', kaart('🐔 🐱 🐓')),
          tk('Lees de hele uitdrukking: de kat uit de boom kijken.', kaart('🐱🌳 kijken of het veilig is')),
          tk('Kan dat echt? Bedenk de bedoeling: eerst afwachten.', kaart('Bedoeld: <b>eerst rustig afwachten</b>'), J('Wat betekent “de kat uit de boom kijken”?', ['eerst afwachten', 'een kat redden'], 0)),
          tk('Als een kip zonder kop: druk rondrennen zonder nadenken.', kaart('🐔 ➜ 💨')),
          tk('Check in een eigen zin: gebruik de uitdrukking zelf.', kaart('“Sem keek de kat uit de boom.”'))],
        samen: [SS('Zie het plaatje in je hoofd', Q('Wat betekent: Als een kip zonder kop rondrennen?', 'Druk rondrennen zonder nadenken', ['Een kip zoeken', 'Heel stil zijn'], 'Zie het plaatje in je hoofd. Past dat echt?', 'Druk rondrennen zonder na te denken.')),
          SS('Kan dat echt? Bedenk de bedoeling', Q('Wat betekent: De kat uit de boom kijken?', 'Eerst rustig afwachten wat er gebeurt', ['Een kat redden', 'Naar een boom kijken'], 'Kan dat echt? Bedenk de bedoeling.', 'Eerst afwachten.')),
          SS('Check in een eigen zin', Q('Welke zin past bij: haantje de voorste?', 'Daan wil altijd de eerste zijn', ['Daan houdt van eieren', 'Daan is bang voor hanen'], 'Check in een eigen zin.', 'Haantje de voorste: altijd eerst willen zijn.'))],
        check: [Q('Wat betekent: Twee vliegen in één klap slaan?', 'Twee dingen tegelijk voor elkaar krijgen', ['Twee vliegen vangen', 'Heel hard klappen'], 'Zie het plaatje in je hoofd.', 'Twee dingen in één keer.'), Q('Wat betekent: Iemand in de maling nemen?', 'Iemand voor de gek houden', ['Iemand in een molen stoppen', 'Iemand helpen'], 'Kan dat echt? Bedenk de bedoeling.', 'Voor de gek houden.'),
          Q('Wat betekent: Er geen kaas van gegeten hebben?', 'Er niets van weten', ['Geen zin in kaas hebben', 'Honger hebben'], 'Kan dat echt? Bedenk de bedoeling.', 'Je weet er niets van.')],
        extra: { film: [tk('Teken in je hoofd het plaatje. Dan de bedoeling.', kaart('plaatje → bedoeling')), tk('Het plaatje is meestal gek. Dan is het een uitdrukking.', kaart('🤪 → ✔ bedoeld'))],
          q: [Q('Wat betekent: Kippenvel krijgen?', 'Rillen van spanning of kou', ['Een kip kopen', 'Veren krijgen'], 'Zie het plaatje in je hoofd.', 'Rillen van spanning, kou of ontroering.'), G('taal/spreuk', 'easy'), G('taal/spreuk', 'easy')] },
        zelf: [G('taal/spreuk'), G('taal/spreuk'), G('taal/spreuk'), G('taal/spreuk'), G('taal/spreuk', 'hard'), G('taal/spreuk', 'hard')],
        pip: { vraag: 'Wat doe je eerst bij een uitdrukking?', opties: ['Het plaatje in je hoofd zien', 'Het woord overslaan', 'Een rekensom maken'], goed: 0 }, trucs: ['X04', 'X05'] },

      { id: 'spreuk-3', titel: 'Spreekwoorden: wijze lessen', doel: 'Ik snap een spreekwoord en gebruik het.',
        warm: [Q('Wat betekent: Een gat in de lucht springen?', 'Heel erg blij zijn', ['Heel hoog springen', 'Een gat maken'], 'Kan dat echt? Bedenk de bedoeling.', 'Heel blij.'), G('taal/spreuk', 'easy')],
        film: [
          tk('Een spreekwoord is een wijze les in een korte zin.', kaart('Oefening baart kunst')),
          tk('Lees de hele uitdrukking. Zie het plaatje.', kaart('✏️ oefenen → 🎨 kunst')),
          tk('Kan dat echt? Bedenk de bedoeling: door oefenen word je goed.', kaart('Bedoeld: <b>oefenen helpt</b>'), J('Wat leert “Oefening baart kunst”?', ['oefenen maakt je beter', 'kunst is duur'], 0)),
          tk('Een ander: Wie niet waagt, die niet wint.', kaart('Bedoeld: durf iets te proberen')),
          tk('Check in een eigen zin: gebruik het spreekwoord.', kaart('“Probeer het maar: wie niet waagt, die niet wint.”'))],
        samen: [SS('Kan dat echt? Bedenk de bedoeling', Q('Wat betekent: Oefening baart kunst?', 'Door veel te oefenen word je er goed in', ['Kunst is moeilijk', 'Oefenen kost geld'], 'Kan dat echt? Bedenk de bedoeling.', 'Door oefenen word je beter.')),
          SS('Kan dat echt? Bedenk de bedoeling', Q('Wat betekent: Wie niet waagt, die niet wint?', 'Je moet iets durven om iets te bereiken', ['Wie wint, wint niet', 'Je moet altijd winnen'], 'Kan dat echt? Bedenk de bedoeling.', 'Durf iets te proberen.')),
          SS('Check in een eigen zin', Q('Welke zin past bij: Al doende leert men?', 'Door het te doen leer je het', ['Je leert alleen uit boeken', 'Je leert nooit iets'], 'Check in een eigen zin.', 'Door iets te doen, leer je het.'))],
        check: [Q('Wat betekent: Oost west, thuis best?', 'Thuis is het het fijnst', ['Oost is beter dan west', 'Thuis is ver weg'], 'Kan dat echt? Bedenk de bedoeling.', 'Thuis is het fijnst.'), Q('Wat betekent: Zo vader, zo zoon?', 'Kinderen lijken vaak op hun ouders', ['Vader en zoon dragen hetzelfde', 'Vader is groter'], 'Kan dat echt? Bedenk de bedoeling.', 'Kinderen lijken vaak op hun ouders.'),
          Q('Wat betekent: Hoge bomen vangen veel wind?', 'Wie opvalt, krijgt veel kritiek', ['Bomen zijn handig voor vliegers', 'Het waait hoog'], 'Kan dat echt? Bedenk de bedoeling.', 'Wie opvalt, krijgt veel kritiek.')],
        extra: { film: [tk('Een spreekwoord geeft raad. Wat raadt het aan?', kaart('oefen · durf · blijf thuis')), tk('Zeg het in je eigen woorden.', kaart('“Oefenen helpt.”'))],
          q: [Q('Wat raadt “Oefening baart kunst” je aan?', 'veel oefenen', ['niet oefenen', 'kunst kopen'], 'Kan dat echt? Bedenk de bedoeling.', 'Oefenen helpt.'), G('taal/spreuk', 'easy'), G('taal/spreuk', 'easy')] },
        zelf: [G('taal/spreuk'), G('taal/spreuk'), G('taal/spreuk'), G('taal/spreuk'), G('taal/spreuk', 'hard'), G('taal/spreuk', 'hard')],
        pip: { vraag: 'Wat is een spreekwoord?', opties: ['Een wijze les in een korte zin', 'Een lang verhaal', 'Een grap zonder eind'], goed: 0 }, trucs: ['X04', 'X06'] }
    ],
    proef: { n: 10, gen: ['taal/spreuk'], mix: ['taal/woorden', 'taal/gesprek'], items: [
      Q('Wat betekent: Het regent pijpenstelen?', 'Het regent heel hard', ['Er vallen pijpjes', 'Het is koud'], 'Kan dat echt? Bedenk de bedoeling.', 'Heel harde regen.'),
      Q('Wat betekent: Met de deur in huis vallen?', 'Meteen zeggen waar het om gaat', ['Struikelen over de deur', 'Een huis verlaten'], 'Zie het plaatje in je hoofd.', 'Meteen zeggen waar het om gaat.'),
      Q('Wat betekent: De kat uit de boom kijken?', 'Eerst afwachten', ['Een kat redden', 'Een boom beklimmen'], 'Kan dat echt? Bedenk de bedoeling.', 'Eerst rustig afwachten.'),
      Q('Wat betekent: Uit je slof schieten?', 'Ineens boos worden', ['Je sloffen wegschoppen', 'Gaan slapen'], 'Zie het plaatje in je hoofd.', 'Ineens boos worden.'),
      Q('Wat betekent: Iets onder de knie hebben?', 'Iets goed kunnen', ['Iets verstoppen', 'Pijn hebben'], 'Kan dat echt? Bedenk de bedoeling.', 'Goed kunnen.'),
      Q('Wat betekent: Oefening baart kunst?', 'Door oefenen word je goed', ['Kunst is lastig', 'Oefenen is duur'], 'Kan dat echt? Bedenk de bedoeling.', 'Oefenen helpt.'),
      Q('Wat betekent: Een gat in de lucht springen?', 'Heel erg blij zijn', ['Een gat maken', 'Hoog springen'], 'Zie het plaatje in je hoofd.', 'Heel blij.'),
      Q('Wat betekent: Twee vliegen in één klap slaan?', 'Twee dingen tegelijk voor elkaar krijgen', ['Vliegen meppen', 'Heel hard klappen'], 'Kan dat echt? Bedenk de bedoeling.', 'Twee dingen in één keer.'),
      Q('Wat betekent: Er geen kaas van gegeten hebben?', 'Er niets van weten', ['Geen kaas lusten', 'Honger hebben'], 'Kan dat echt? Bedenk de bedoeling.', 'Je weet er niets van.'),
      Q('Wat betekent: Zo vader, zo zoon?', 'Kinderen lijken op hun ouders', ['Vader is groter', 'Zoon is oud'], 'Kan dat echt? Bedenk de bedoeling.', 'Kinderen lijken vaak op hun ouders.')
    ] }
  });

  /* =====================================================================
     TAAL / GESPREK: de Gesprekaanpak
     ===================================================================== */
  const GS = ['Wie praat er?', 'Wat vraagt of zegt hij?', 'Kies het antwoord dat past', 'Check: klinkt het vriendelijk?'];
  const chat = (...r) => kaart(r.map(([w, t]) => `<b>${w}:</b> ${t}`).join('<br>'));
  registerLes('taal/gesprek', {
    aanpak: { naam: 'De Gesprekaanpak', ezel: 'Wie – Wat – Past – Vriendelijk', // eigen ezelsbrug
      stappen: GS, voorbeeld: { som: '“Hoe laat is het?”', regels: ['Wie praat er? Een kind op school', 'Wat vraagt hij? De tijd', 'Kies: “Het is vier uur.”', 'Check: klinkt het vriendelijk? ✓'] } },
    lessen: [
      { id: 'gesprek-1', titel: 'Begroeten en voorstellen', doel: 'Ik kies een passend antwoord bij een begroeting.',
        warm: [G('taal/gesprek', 'easy'), Q('Wat zeg je als iemand “Goedemorgen” zegt?', 'Goedemorgen!', ['Tot ziens!', 'Het is half vier.'], 'Wie praat er? Wat zegt hij?', 'Je groet terug.')],
        film: [
          tk('Bij een gesprek hoort een antwoord dat past.', kaart('<b>Vraag</b> → <b>Antwoord</b>')),
          tk('Stap één: Wie praat er? Een kind dat je ontmoet.', chat(['Sam', 'Hallo! Hoe heet jij?'])),
          tk('Stap twee: Wat vraagt hij? Je naam.', chat(['Sam', 'Hallo! Hoe heet jij?'], ['Jij', 'Ik heet Mila.']), J('Wat past bij “Hoe heet jij?”', ['Ik heet Mila.', 'Het is vier uur.'], 0)),
          tk('Check: klinkt het vriendelijk? Zeg ook leuk je te zien.', chat(['Jij', 'Ik heet Mila. Leuk je te ontmoeten!'])),
          tk('Dat is de Gesprekaanpak.', kaart('Wie – Wat – Past – Vriendelijk'))],
        samen: [SS('Wat vraagt of zegt hij?', Q('“Hoe heet jij?” Wat past?', 'Ik heet Pip.', ['Ik ben tien jaar.', 'Het regent.'], 'Wat vraagt hij? Je naam.', 'Bij hoe heet jij hoort een naam.', { 'Ik ben tien jaar.': 'Kijk nog eens: hij vraagt je naam, niet je leeftijd.' })),
          SS('Kies het antwoord dat past', Q('“Hoe gaat het met je?” Wat past?', 'Goed, dank je!', ['Op de fiets.', 'Dertig.'], 'Wat vraagt hij? Hoe het gaat.', 'Een vriendelijk antwoord op hoe het gaat.')),
          SS('Check: klinkt het vriendelijk?', Q('“Dag! Tot morgen!” Wat past?', 'Tot morgen!', ['Goedemorgen, hoe heet je?', 'Ik heb een hond.'], 'Wie praat er? Iemand die weggaat.', 'Je zegt ook gedag.'))],
        check: [Q('“Hallo! Ik ben Sam.” Wat past?', 'Hallo Sam, ik ben Noor.', ['Het is half vier.', 'Ik heb honger.'], 'Wat zegt hij?', 'Je stelt jezelf ook voor.'), Q('“Wat leuk je te zien!” Wat past?', 'Ik vind het ook leuk!', ['Het is groen.', 'Twee en twee.'], 'Wat zegt hij?', 'Je antwoordt vriendelijk.'),
          Q('“Waar woon je?” Wat past?', 'Ik woon op Curaçao.', ['Ik ben blij.', 'Om acht uur.'], 'Wat vraagt hij? Een plaats.', 'Bij waar hoort een plaats.')],
        extra: { film: [tk('Een goed antwoord gaat over wat de ander vraagt.', chat(['Sam', 'Hoe oud ben je?'], ['Jij', 'Ik ben negen.'])), tk('Als hij een plaats vraagt, geef je een plaats.', kaart('Waar? → een plaats'))],
          q: [Q('“Hoe heet je?” Welk soort antwoord?', 'een naam', ['een tijd', 'een kleur'], 'Wat vraagt hij?', 'Een naam.'), G('taal/gesprek', 'easy'), G('taal/gesprek', 'easy')] },
        zelf: [G('taal/gesprek', 'easy'), G('taal/gesprek'), G('taal/gesprek'), G('taal/gesprek'), G('taal/gesprek', 'hard'), G('taal/gesprek', 'hard')],
        pip: { vraag: 'Wat doe je eerst in een gesprek?', opties: ['Luisteren wie wat vraagt', 'Meteen iets roepen', 'Weglopen'], goed: 0 }, trucs: ['X02', 'X05'] },

      { id: 'gesprek-2', titel: 'Vragen en passende antwoorden', doel: 'Ik kies het antwoord dat bij de vraag past.',
        warm: [Q('“Hoe laat is het?” Wat past?', 'Het is vier uur.', ['Ik heet Pip.', 'Ja, graag!'], 'Wat vraagt hij? De tijd.', 'Een tijd.'), G('taal/gesprek', 'easy')],
        film: [
          tk('Elk vraagwoord vraagt om een ander soort antwoord.', kaart('<b>Wie</b> → een persoon<br><b>Waar</b> → een plek<br><b>Hoe laat</b> → een tijd')),
          tk('Stap twee: Wat vraagt hij? Kijk naar het vraagwoord.', chat(['Sam', 'Waar woon je?'])),
          tk('Het antwoord geeft een plek.', chat(['Sam', 'Waar woon je?'], ['Jij', 'In Willemstad.']), J('Welk antwoord past bij “Waar woon je?”', ['In Willemstad.', 'Om acht uur.'], 0)),
          tk('Bij “wil je...?” past ja of nee.', chat(['Sam', 'Wil je een ijsje?'], ['Jij', 'Ja, graag!'])),
          tk('Check: klinkt het vriendelijk? Zeg graag of dank je.', kaart('Ja, <b>graag</b>! · Nee, <b>dank je</b>.'))],
        samen: [SS('Wat vraagt of zegt hij?', Q('“Wie wil er een ijsje?” Wat past?', 'Ik wil een ijsje!', ['Het is groen.', 'Om vijf uur.'], 'Wat vraagt hij? Wie wil?', 'Een persoon zegt dat hij wil.')),
          SS('Kies het antwoord dat past', Q('“Wanneer begint de les?” Wat past?', 'Om negen uur.', ['In Willemstad.', 'Mijn oma.'], 'Wat vraagt hij? Een tijd.', 'Bij wanneer hoort een tijd.', { 'In Willemstad.': 'Kijk nog eens: wanneer vraagt naar een tijd, niet naar een plaats.' })),
          SS('Check: klinkt het vriendelijk?', Q('“Mag ik het boek lenen?” Wat past?', 'Ja hoor, alsjeblieft.', ['Het regent.', 'Om half vier.'], 'Wat vraagt hij? Toestemming.', 'Een vriendelijk ja.'))],
        check: [Q('“Wil je een ijsje?” Wat past?', 'Ja, graag!', ['Het is blauw.', 'Tot morgen!'], 'Wat vraagt hij?', 'Ja, graag.'), Q('“Waar is mijn tas?” Wat past?', 'Op de stoel.', ['Om vier uur.', 'Heel lekker.'], 'Wat vraagt hij? Een plek.', 'Een plaats.'),
          Q('“Hoe laat gaan we eten?” Wat past?', 'Om zes uur.', ['In de keuken.', 'Mijn vader.'], 'Wat vraagt hij? Een tijd.', 'Een tijd.')],
        extra: { film: [tk('Waar, wie en wanneer vragen elk iets anders.', kaart('plek · persoon · tijd')), tk('Zoek het vraagwoord eerst.', kaart('<b>Wanneer</b> begint de les?'))],
          q: [Q('“Wie is dat?” Welk antwoord past?', 'Dat is mijn buurjongen.', ['Dat is om vier uur.', 'Dat is in huis.'], 'Wat vraagt hij? Een persoon.', 'Wie vraagt om een persoon.'), G('taal/gesprek', 'easy'), G('taal/gesprek', 'easy')] },
        zelf: [G('taal/gesprek'), G('taal/gesprek'), G('taal/gesprek'), G('taal/gesprek'), G('taal/gesprek', 'hard'), G('taal/gesprek', 'hard')],
        pip: { vraag: 'Welk antwoord past bij “Waar woon je?”', opties: ['Op Curaçao', 'Om negen uur', 'Mijn zus'], goed: 0 }, trucs: ['X02', 'X06'] },

      { id: 'gesprek-3', titel: 'Beleefd vragen, bedanken en afscheid', doel: 'Ik gebruik vriendelijke woorden in een gesprek.',
        warm: [Q('“Alsjeblieft!” Wat zeg je terug?', 'Dank je wel!', ['Het is warm.', 'Ik weet het niet.'], 'Wat zegt hij?', 'Je bedankt.'), G('taal/gesprek', 'easy')],
        film: [
          tk('Vriendelijk zijn hoort bij een goed gesprek.', kaart('graag · alsjeblieft · dank je wel')),
          tk('Stap vier: Check: klinkt het vriendelijk?', kaart('✔ alsjeblieft · ✔ dank je')),
          tk('Als je iets wilt, zeg je alsjeblieft.', chat(['Jij', 'Mag ik een pastechi, alsjeblieft?']), J('Welk woord maakt het vriendelijker?', ['alsjeblieft', 'nu'], 0)),
          tk('Krijg je iets? Zeg dank je wel.', chat(['Verkoper', 'Alsjeblieft!'], ['Jij', 'Dank je wel!'])),
          tk('Ga je weg? Zeg gedag.', chat(['Sam', 'Dag! Tot morgen!'], ['Jij', 'Tot morgen!']))],
        samen: [SS('Check: klinkt het vriendelijk?', Q('Je wilt een ijsje kopen. Wat is het vriendelijkst?', 'Mag ik een ijsje, alsjeblieft?', ['Geef mij een ijsje!', 'IJsje!'], 'Check: klinkt het vriendelijk?', 'Met alsjeblieft en een vraag klinkt het vriendelijk.', { 'Geef mij een ijsje!': 'Kijk nog eens: dat klinkt als bevelen. Check: klinkt het vriendelijk?' })),
          SS('Kies het antwoord dat past', Q('Je krijgt een cadeautje. Wat zeg je?', 'Dank je wel!', ['Tot morgen!', 'Hoe laat is het?'], 'Wat zegt hij? Hij geeft je iets.', 'Je bedankt.')),
          SS('Wie praat er?', Q('Je gaat naar huis. Wat zeg je tegen de juf?', 'Dag juf, tot morgen!', ['Wat is dat?', 'Ik heet Pip.'], 'Wie praat er? De juf.', 'Je zegt gedag.'))],
        check: [Q('Je botst per ongeluk tegen iemand. Wat zeg je?', 'Sorry!', ['Wat leuk!', 'Het is warm.'], 'Check: klinkt het vriendelijk?', 'Je zegt sorry.'), Q('Iemand helpt je. Wat zeg je?', 'Dank je wel!', ['Dat zeg ik niet.', 'Ik weet het al.'], 'Check: klinkt het vriendelijk?', 'Bedanken is vriendelijk.'),
          Q('Je wilt iets lenen. Wat is vriendelijk?', 'Mag ik dit even lenen?', ['Geef!', 'Dat is van mij.'], 'Check: klinkt het vriendelijk?', 'Een vraag met mag ik.')],
        extra: { film: [tk('Kleine woorden maken het vriendelijk.', kaart('alsjeblieft · graag · dank je')), tk('Zeg ze met een lach.', kaart('😊'))],
          q: [Q('Welk woord hoort bij vragen?', 'alsjeblieft', ['nu', 'meteen'], 'Check: klinkt het vriendelijk?', 'Alsjeblieft.'), G('taal/gesprek', 'easy'), G('taal/gesprek', 'easy')] },
        zelf: [G('taal/gesprek'), G('taal/gesprek'), G('taal/gesprek'), G('taal/gesprek'), G('taal/gesprek', 'hard'), G('taal/gesprek', 'hard')],
        pip: { vraag: 'Welk zinnetje klinkt vriendelijk?', opties: ['Mag ik alsjeblieft een pen?', 'Geef die pen!', 'Pen!'], goed: 0 }, trucs: ['X05', 'X06'] }
    ],
    proef: { n: 10, gen: ['taal/gesprek'], mix: ['taal/spreek', 'taal/spreuk'], items: [
      Q('“Hoe heet jij?” Wat past?', 'Ik heet Noor.', ['Het is vier uur.', 'In de keuken.'], 'Wat vraagt hij?', 'Een naam.'),
      Q('“Hoe gaat het met je?” Wat past?', 'Goed, dank je!', ['Op de fiets.', 'Dertig.'], 'Wat vraagt hij?', 'Hoe het gaat.'),
      Q('“Waar woon je?” Wat past?', 'Op Curaçao.', ['Om acht uur.', 'Ik ben blij.'], 'Wat vraagt hij?', 'Een plek.'),
      Q('“Hoe laat is het?” Wat past?', 'Het is vier uur.', ['Ik heet Pip.', 'Ja, graag!'], 'Wat vraagt hij?', 'Een tijd.'),
      Q('“Wil je een ijsje?” Wat past?', 'Ja, graag!', ['Het is blauw.', 'Tot morgen!'], 'Wat vraagt hij?', 'Ja of nee.'),
      Q('Je krijgt iets. Wat zeg je?', 'Dank je wel!', ['Tot morgen!', 'Hoe laat is het?'], 'Check: klinkt het vriendelijk?', 'Je bedankt.'),
      Q('Je gaat weg. Wat zeg je?', 'Dag, tot morgen!', ['Wie is dat?', 'Hoe heet je?'], 'Wie praat er?', 'Je zegt gedag.'),
      Q('Welk zinnetje is vriendelijk?', 'Mag ik alsjeblieft een pen?', ['Geef die pen!', 'Pen!'], 'Check: klinkt het vriendelijk?', 'Met mag ik en alsjeblieft.'),
      Q('“Wie wil er helpen?” Wat past?', 'Ik wil graag helpen.', ['Om negen uur.', 'In de tuin.'], 'Wat vraagt hij?', 'Een persoon.'),
      Q('“Mag ik het boek lenen?” Wat past?', 'Ja hoor, alsjeblieft.', ['Het regent.', 'Om half vier.'], 'Wat vraagt hij?', 'Toestemming.')
    ] }
  });

  /* =====================================================================
     TAAL / SPREEK: de Spreekroute (opnemen mag, maar hoeft nooit)
     ===================================================================== */
  const SPS = ['Luister goed', 'Zeg het zacht na', 'Zeg het hardop', 'Luister naar jezelf'];
  registerLes('taal/spreek', {
    aanpak: { naam: 'De Spreekroute', ezel: 'Luister – Fluister – Zeg – Hoor', // eigen ezelsbrug
      stappen: SPS, voorbeeld: { som: 'Het woord: “Goedemorgen”', regels: ['Luister goed: hoor je de klanken', 'Zeg het zacht na: goe-de-mor-gen', 'Zeg het hardop', 'Luister naar jezelf: klinkt het gelijk? ✓'] } },
    lessen: [
      { id: 'spreek-1', titel: 'Woorden hardop zeggen', doel: 'Ik luister naar een woord en zeg het na.',
        warm: [G('taal/spreek', 'easy'), Q('Wat doe je eerst met een nieuw woord?', 'goed luisteren', ['meteen schreeuwen', 'niets doen'], 'Luister goed.', 'Eerst luisteren.')],
        film: [
          tk('Spreken kun je oefenen, net als rekenen.', kaart('🎤 oefenen, geen cijfer')),
          tk('Stap één: Luister goed naar het woord.', kaart('👂 <b>goedemorgen</b>')),
          wd('Hak het woord in stukjes: goe-de-mor-gen.', ['goe', 'de', 'mor', 'gen'], { 0: 'klank', 1: 'klank', 2: 'klank', 3: 'klank' }, {}, J('Hoeveel stukjes heeft goedemorgen?', ['vier', 'twee'], 0)),
          tk('Zeg het zacht na, dan hardop.', kaart('🤫 zacht → 🔊 hardop')),
          tk('Luister naar jezelf. Je hoeft niets op te nemen.', kaart('Alleen als je het zelf wilt.'))],
        samen: [SS('Luister goed', Q('Hoeveel klankdelen heeft “fietsen”?', 'twee: fiet-sen', ['drie', 'één'], 'Luister goed: fiet-sen.', 'Fietsen heeft twee delen.', { één: 'Kijk nog eens: zeg het zacht na en klap mee.' })),
          SS('Zeg het zacht na', Q('Wat doe je als een woord moeilijk is?', 'het in stukjes zeggen', ['het overslaan', 'het heel snel zeggen'], 'Zeg het zacht na, stukje voor stukje.', 'Stukjes helpen.')),
          SS('Luister naar jezelf', Q('Waarom luister je naar jezelf?', 'om te horen of het goed klinkt', ['om een cijfer te krijgen', 'om te winnen'], 'Luister naar jezelf.', 'Zo oefen je. Er is geen cijfer.'))],
        check: [Q('Wat doe je eerst: zeggen of luisteren?', 'luisteren', ['zeggen', 'schreeuwen'], 'Luister goed.', 'Eerst luisteren.'), Q('Hoeveel stukjes heeft “vlinder”?', 'twee: vlin-der', ['drie', 'vier'], 'Klap mee.', 'Vlin-der.'),
          Q('Wat is genoeg om te oefenen?', 'zacht na te zeggen', ['alleen te kijken', 'het te vergeten'], 'Zeg het zacht na.', 'Zacht nazeggen is oefenen.')],
        extra: { film: [tk('Klap de stukjes mee met je handen.', kaart('👏 goe 👏 de 👏 mor 👏 gen')), tk('Dan zeg je het zonder haast.', kaart('rustig en duidelijk'))],
          q: [Q('Wat helpt bij een lang woord?', 'klappen per stukje', ['sneller praten', 'stoppen'], 'Zeg het zacht na.', 'Klappen helpt.'), G('taal/spreek', 'easy'), G('taal/spreek', 'easy')] },
        zelf: [G('taal/spreek', 'easy'), G('taal/spreek', 'easy'), G('taal/spreek'), G('taal/spreek'), G('taal/spreek'), G('taal/spreek')],
        pip: { vraag: 'Moet je jezelf opnemen?', opties: ['Nee, het mag maar hoeft niet', 'Ja, altijd', 'Ja, voor een cijfer'], goed: 0 }, trucs: ['X05', 'X06'] },

      { id: 'spreek-2', titel: 'Zinnen met pauzes', doel: 'Ik zeg een zin met een rustige pauze.',
        warm: [Q('Wat is een leesteken dat een pauze geeft?', 'de komma', ['de hoofdletter', 'het cijfer'], 'Luister goed.', 'Een komma is een korte pauze.'), G('taal/spreek', 'easy')],
        film: [
          tk('Een zin zeg je met rust. Bij een komma pauzeer je kort.', kaart('Ik koop mango’s, bananen en ananas.')),
          tk('Stap één: Luister goed naar de pauzes.', kaart('mango’s <b>|</b> bananen <b>|</b> ananas')),
          tk('Bij een punt pauzeer je langer.', kaart('Het is warm. <b>||</b> We gaan zwemmen.'), J('Wanneer pauzeer je het langst?', ['bij een punt', 'bij een komma'], 0)),
          tk('Zeg het hardop, met pauzes.', kaart('🔊')),
          tk('Luister naar jezelf: klinkt het rustig?', kaart('✔ rustig en duidelijk'))],
        samen: [SS('Luister goed', Q('Waar pauzeer je in: Pip, kom je mee?', 'na Pip', ['na kom', 'na mee'], 'Luister goed: waar is de komma?', 'Na de komma pauzeer je kort.')),
          SS('Zeg het hardop', Q('Hoe zeg je een vraag?', 'met je stem omhoog aan het eind', ['heel zacht', 'zonder te kijken'], 'Zeg het hardop: Kom je mee?', 'Bij een vraag gaat je stem vaak omhoog.')),
          SS('Luister naar jezelf', Q('Wat past bij een uitroep?', 'een luidere stem', ['fluisteren', 'niets zeggen'], 'Luister naar jezelf.', 'Bij een uitroep praat je luider.'))],
        check: [Q('Wat doe je bij een punt?', 'een langere pauze', ['geen pauze', 'schreeuwen'], 'Luister goed.', 'Bij een punt pauzeer je langer.'), Q('Wat doe je bij een komma?', 'een korte pauze', ['stoppen', 'harder praten'], 'Luister goed.', 'Korte pauze.'),
          Q('Hoe klinkt een vraag?', 'je stem gaat omhoog', ['je stem gaat omlaag', 'je stem is plat'], 'Zeg het hardop.', 'Omhoog.')],
        extra: { film: [tk('Kijk naar de leestekens, ze helpen je.', kaart('. , ? !')), tk('Elk teken zegt iets over je stem.', kaart('punt: stil · vraag: omhoog'))],
          q: [Q('Welk teken hoort bij een roep?', 'uitroepteken', ['komma', 'punt'], 'Luister goed.', 'Een uitroepteken.'), G('taal/spreek', 'easy'), G('taal/spreek', 'easy')] },
        zelf: [G('taal/spreek'), G('taal/spreek'), G('taal/spreek'), G('taal/spreek'), G('taal/spreek'), G('taal/spreek', 'hard')],
        pip: { vraag: 'Wat doe je bij een komma?', opties: ['Even korte pauze', 'Stoppen en weglopen', 'Heel hard roepen'], goed: 0 }, trucs: ['S20', 'X05'] },

      { id: 'spreek-3', titel: 'Vertel in drie zinnen', doel: 'Ik vertel kort wat ik heb gedaan.',
        warm: [Q('Wat is de volgorde van een verhaal?', 'begin, midden, eind', ['eind, begin', 'alleen midden'], 'Luister goed.', 'Begin, midden, eind.'), G('taal/spreek', 'easy')],
        film: [
          tk('Een kort verhaal heeft drie delen: begin, midden, eind.', kaart('1 begin · 2 midden · 3 eind')),
          tk('Denk eerst: wat zeg ik als begin?', kaart('<i>Gisteren ging ik naar het strand.</i>')),
          tk('Dan het midden: wat gebeurde er?', kaart('<i>Ik vond een mooie schelp.</i>'), J('Wat hoort bij het eind?', ['Daarna ging ik naar huis.', 'Ik vond een schelp.'], 0)),
          tk('Zeg alle drie zinnen hardop, rustig.', kaart('🔊 begin → midden → eind')),
          tk('Luister naar jezelf: was het duidelijk?', kaart('✔ drie zinnen'))],
        samen: [SS('Luister goed', Q('Welke zin is een begin?', 'Gisteren ging ik naar het strand.', ['Daarna ging ik naar huis.', 'Dat was mooi.'], 'Een begin vertelt waar het begint.', 'Het begin zegt wanneer en waar.')),
          SS('Zeg het zacht na', Q('Welke zin is een eind?', 'Daarna ging ik naar huis.', ['Gisteren ging ik naar school.', 'Ik zie een vis.'], 'Het eind sluit af.', 'Het eind sluit het verhaal af.')),
          SS('Luister naar jezelf', Q('Hoeveel zinnen vertel je in dit verhaaltje?', 'drie', ['één', 'tien'], 'Begin, midden en eind.', 'Drie.'))],
        check: [Q('Wat vertel je in het midden?', 'wat er gebeurde', ['alleen je naam', 'niets'], 'Begin, midden, eind.', 'Het midden vertelt wat er gebeurde.'), Q('Welk woord helpt bij de volgorde?', 'daarna', ['kleur', 'groot'], 'Luister goed.', 'Daarna laat de volgorde zien.'),
          Q('Hoe zeg je je verhaal?', 'rustig en duidelijk', ['heel snel', 'fluisterend'], 'Zeg het hardop.', 'Rustig en duidelijk.')],
        extra: { film: [tk('Begin met gisteren, eerst of toen.', kaart('gisteren · eerst · toen')), tk('Eindig met daarna of ten slotte.', kaart('daarna · ten slotte'))],
          q: [Q('Welk woord kun je als begin gebruiken?', 'gisteren', ['hond', 'groen'], 'Luister goed.', 'Gisteren.'), G('taal/spreek', 'easy'), G('taal/spreek', 'easy')] },
        zelf: [G('taal/spreek'), G('taal/spreek'), G('taal/spreek'), G('taal/spreek'), G('taal/spreek', 'hard'), G('taal/spreek', 'hard')],
        pip: { vraag: 'Welke delen heeft een kort verhaal?', opties: ['Begin, midden, eind', 'Alleen een eind', 'Alleen een titel'], goed: 0 }, trucs: ['L01', 'X05'] }
    ],
    proef: { n: 10, gen: ['taal/spreek'], mix: ['taal/gesprek', 'taal/leestekens'], items: [
      Q('Wat doe je eerst met een nieuw woord?', 'goed luisteren', ['schreeuwen', 'niets'], 'Luister goed.', 'Eerst luisteren.'),
      Q('Wat helpt bij een lang woord?', 'in stukjes zeggen', ['het overslaan', 'heel snel zeggen'], 'Zeg het zacht na.', 'Stukjes helpen.'),
      Q('Hoe klinkt een vraag?', 'je stem gaat omhoog', ['je stem gaat omlaag', 'je stem is plat'], 'Zeg het hardop.', 'Omhoog.'),
      Q('Wat doe je bij een punt?', 'een langere pauze', ['geen pauze', 'schreeuwen'], 'Luister goed.', 'Langere pauze.'),
      Q('Wat doe je bij een komma?', 'een korte pauze', ['stoppen', 'harder praten'], 'Luister goed.', 'Korte pauze.'),
      Q('Moet je jezelf opnemen?', 'nee, het mag maar hoeft niet', ['ja, altijd', 'ja, voor een cijfer'], 'Luister naar jezelf.', 'Je oefent zonder cijfer.'),
      Q('Welke volgorde heeft een kort verhaal?', 'begin, midden, eind', ['eind, begin', 'midden, eind'], 'Luister goed.', 'Begin, midden, eind.'),
      Q('Hoeveel stukjes heeft “vlinder”?', 'twee', ['drie', 'vier'], 'Klap mee.', 'Vlin-der.'),
      Q('Welk woord helpt bij de volgorde?', 'daarna', ['groen', 'hond'], 'Luister goed.', 'Daarna.'),
      Q('Hoe zeg je een verhaaltje?', 'rustig en duidelijk', ['heel snel', 'fluisterend'], 'Zeg het hardop.', 'Rustig en duidelijk.')
    ] }
  });

  /* =====================================================================
     TAAL / SORTEERTAAL: de Sorteeraanpak
     ===================================================================== */
  const SOS = ['Pak één woord', 'De of het ervoor? Zelfstandig', 'Past ik ervoor? Werkwoord', 'Leg het in het goede vak'];
  registerLes('taal/sorteertaal', {
    aanpak: { naam: 'De Sorteeraanpak', ezel: 'Pak – De/het – Ik – Leg', // eigen ezelsbrug
      stappen: SOS, voorbeeld: { som: 'Woord: fiets', regels: ['Pak één woord: fiets', 'De of het ervoor? de fiets → zelfstandig', 'Past ik ervoor? Ik fiets → ook werkwoord!', 'Leg het in het goede vak: kijk naar de zin'] } },
    lessen: [
      { id: 'sorteertaal-1', titel: 'De of het sorteren', doel: 'Ik sorteer woorden in de- en het-woorden.',
        warm: [G('taal/sorteertaal', 'easy'), Q('Welk woord past bij “de”?', 'hond', ['huis', 'boek'], 'Zeg het hardop.', 'De hond.')],
        film: [
          tk('Woorden sorteren is als spullen in vakken leggen.', kaart('🗃️ de | het')),
          tk('Stap één: Pak één woord. Zeg het hardop met de of het.', kaart('<b>hond</b> → de hond')),
          tk('Het huis, het boek, het raam: dat zijn het-woorden.', kaart('het huis · het boek · het raam'), J('Welk woord past bij “het”?', ['huis', 'hond'], 0)),
          tk('Een verkleinwoord op -je is altijd een het-woord.', kaart('het boek<b>je</b> · het meis<b>je</b>')),
          tk('Meervoud is altijd de: de huizen.', kaart('het huis → <b>de</b> huizen'))],
        samen: [SS('De of het ervoor? Zelfstandig', Q('Welk woord is een het-woord?', 'raam', ['tafel', 'fiets'], 'De of het ervoor? Zelfstandig. Zeg het hardop.', 'Het raam.', { tafel: 'Kijk nog eens: de tafel hoort bij de.' })),
          SS('Pak één woord', Q('Welk woord is een de-woord?', 'bloem', ['paard', 'water'], 'Pak één woord en zeg: de of het?', 'De bloem.')),
          SS('Leg het in het goede vak', Q('Een verkleinwoord op -je is altijd...?', 'een het-woord', ['een de-woord', 'een werkwoord'], 'Leg het in het goede vak.', 'Het boekje, het meisje.'))],
        check: [Q('Welk woord is een het-woord?', 'brood', ['school', 'zee'], 'Pak één woord. De of het ervoor?', 'Het brood.'), Q('Welk woord is een de-woord?', 'school', ['kind', 'huis'], 'Pak één woord. De of het ervoor?', 'De school.'),
          Q('Hoe zeg je het meervoud van huis?', 'de huizen', ['het huizen', 'de huisen'], 'Meervoud is altijd de.', 'De huizen.', { 'het huizen': 'Kijk nog eens: meervoud is altijd de.' })],
        extra: { film: [tk('Zeg het hardop: wat klinkt goed?', kaart('de huis? het huis!')), tk('Onthoud het.', kaart('het huis, het boek, het kind'))],
          q: [Q('Welk woord past bij “het”?', 'boek', ['hond', 'tafel'], 'Zeg het hardop.', 'Het boek.'), G('taal/sorteertaal', 'easy'), G('taal/sorteertaal', 'easy')] },
        zelf: [G('taal/sorteertaal', 'easy'), G('taal/sorteertaal', 'easy'), G('taal/sorteertaal'), G('taal/sorteertaal'), G('taal/sorteertaal'), G('taal/sorteertaal')],
        pip: { vraag: 'Welk woord is altijd een het-woord?', opties: ['boekje', 'boeken', 'boom'], goed: 0 }, trucs: ['L07', 'X02'] },

      { id: 'sorteertaal-2', titel: 'Zelfstandig naamwoord of werkwoord?', doel: 'Ik sorteer zelfstandige woorden en werkwoorden.',
        warm: [Q('Welk woord is een het-woord?', 'huis', ['hond', 'tafel'], 'Zeg het hardop.', 'Het huis.'), G('taal/sorteertaal', 'easy')],
        film: [
          tk('Nu twee vakken: zelfstandig naamwoord en werkwoord.', kaart('🗃️ zelfstandig | werkwoord')),
          tk('De of het ervoor? Dan is het zelfstandig.', kaart('de tafel ✔ · het raam ✔')),
          tk('Past ik ervoor? Dan is het een werkwoord.', kaart('ik loop ✔ · ik zing ✔'), J('Welk woord past bij “ik ...”?', ['spring', 'tafel'], 0)),
          tk('Sommige woorden kunnen allebei: fiets en bel.', kaart('de fiets / ik fiets')),
          tk('Leg het in het goede vak: kijk naar de zin.', kaart('De fiets staat hier. / Ik fiets naar school.'))],
        samen: [SS('De of het ervoor? Zelfstandig', Q('In welk vak hoort “tafel”?', 'zelfstandig naamwoord', ['werkwoord', 'geen van beide'], 'De of het ervoor? Zelfstandig.', 'De tafel.')),
          SS('Past ik ervoor? Werkwoord', Q('In welk vak hoort “zingen”?', 'werkwoord', ['zelfstandig naamwoord', 'geen van beide'], 'Past ik ervoor? Ik zing.', 'Ik zing: werkwoord.')),
          SS('Leg het in het goede vak', Q('“De fiets staat hier.” Welke soort is fiets?', 'zelfstandig naamwoord', ['werkwoord', 'bijvoeglijk naamwoord'], 'Leg het in het goede vak. Past “de”?', 'De fiets: zelfstandig.'))],
        check: [Q('In welk vak hoort “lopen”?', 'werkwoord', ['zelfstandig naamwoord', 'lidwoord'], 'Past ik ervoor? Werkwoord.', 'Ik loop.'), Q('In welk vak hoort “strand”?', 'zelfstandig naamwoord', ['werkwoord', 'tegenstelling'], 'De of het ervoor? Zelfstandig.', 'Het strand.'),
          Q('“Ik fiets naar school.” Welke soort is fiets?', 'werkwoord', ['zelfstandig naamwoord', 'bijvoeglijk naamwoord'], 'Past ik ervoor? Werkwoord.', 'Ik fiets: werkwoord.')],
        extra: { film: [tk('Ik ervoor? Werkwoord. De ervoor? Zelfstandig.', kaart('ik ... | de ...')), tk('Test elk woord twee keer.', kaart('test 1 · test 2'))],
          q: [Q('Welk woord past bij “ik ...”?', 'eet', ['eten', 'etend'], 'Past ik ervoor?', 'Ik eet.'), G('taal/sorteertaal', 'easy'), G('taal/sorteertaal', 'easy')] },
        zelf: [G('taal/sorteertaal'), G('taal/sorteertaal'), G('taal/sorteertaal'), G('taal/sorteertaal'), G('taal/sorteertaal', 'hard'), G('taal/woordsoort', 'easy')],
        pip: { vraag: 'Welke test geeft een werkwoord?', opties: ['Past “ik” ervoor?', 'Past “de” ervoor?', 'Past “een” ervoor?'], goed: 0 }, trucs: ['L07', 'L08'] },

      { id: 'sorteertaal-3', titel: 'Alles mixen en sorteren', doel: 'Ik sorteer gemengde woorden snel en goed.',
        warm: [Q('In welk vak hoort “zingen”?', 'werkwoord', ['zelfstandig naamwoord', 'de-woord'], 'Past ik ervoor?', 'Ik zing.'), G('taal/sorteertaal', 'easy')],
        film: [
          tk('Nu mix je alles. Eén woord tegelijk.', kaart('🗃️ + 🗃️')),
          tk('Stap één: Pak één woord. Eerst de test met de of het.', kaart('de, het → zelfstandig')),
          tk('Dan de test met ik. Past die, dan werkwoord.', kaart('ik → werkwoord'), J('Hoort “springen” bij het zelfstandige vak?', ['nee, bij werkwoord', 'ja'], 0)),
          tk('Leg het in het goede vak. Twijfel? Lees de zin.', kaart('Lees de hele zin.')),
          tk('Zo sorteer je rustig en goed.', kaart('Pak – De/het – Ik – Leg'))],
        samen: [SS('Pak één woord', Q('Sorteer: boom, lopen, hond. Hoeveel zijn werkwoorden?', 'één: lopen', ['twee', 'drie'], 'Pak één woord. Past ik ervoor?', 'Alleen lopen.')),
          SS('De of het ervoor? Zelfstandig', Q('Sorteer: school, zingen, bal. Hoeveel zijn zelfstandig?', 'twee: school en bal', ['één', 'drie'], 'De of het ervoor? Zelfstandig.', 'School en bal.')),
          SS('Leg het in het goede vak', Q('Welk woord hoort er niet bij het werkwoord-vak?', 'tafel', ['lezen', 'zwemmen'], 'Past ik ervoor? Werkwoord.', 'Tafel is zelfstandig.'))],
        check: [Q('Sorteer: kat, rennen, huis. Wat is het werkwoord?', 'rennen', ['kat', 'huis'], 'Past ik ervoor? Werkwoord.', 'Ik ren.'), Q('Sorteer: appel, dansen, tuin. Hoeveel zijn zelfstandig?', 'twee', ['één', 'drie'], 'De of het ervoor? Zelfstandig.', 'Appel en tuin.'),
          Q('Welk woord is een het-woord?', 'raam', ['stoel', 'bloem'], 'Zeg het hardop.', 'Het raam.')],
        extra: { film: [tk('Neem de tijd. Eén woord, één keer testen.', kaart('1 woord · 2 testen')), tk('Niet gokken: testen.', kaart('✔ test'))],
          q: [Q('Welk woord past bij “ik ...”?', 'zing', ['zang', 'zanger'], 'Past ik ervoor?', 'Ik zing.'), G('taal/sorteertaal', 'easy'), G('taal/sorteertaal', 'easy')] },
        zelf: [G('taal/sorteertaal'), G('taal/sorteertaal'), G('taal/sorteertaal'), G('taal/sorteertaal', 'hard'), G('taal/sorteertaal', 'hard'), G('taal/sorteertaal', 'hard')],
        pip: { vraag: 'Wat doe je als je twijfelt?', opties: ['De hele zin lezen', 'Gokken', 'Overslaan'], goed: 0 }, trucs: ['L07', 'L08', 'X01'] }
    ],
    proef: { n: 10, gen: ['taal/sorteertaal'], mix: ['taal/woordsoort', 'taal/zinsdelen'], items: [
      Q('Welk woord is een het-woord?', 'raam', ['tafel', 'fiets'], 'Zeg het hardop.', 'Het raam.'),
      Q('Welk woord is een de-woord?', 'bloem', ['paard', 'water'], 'Zeg het hardop.', 'De bloem.'),
      Q('Een verkleinwoord op -je is altijd...?', 'een het-woord', ['een de-woord', 'een werkwoord'], 'Leg het in het goede vak.', 'Het boekje.'),
      Q('Hoe zeg je het meervoud van huis?', 'de huizen', ['het huizen', 'de huisen'], 'Meervoud is altijd de.', 'De huizen.'),
      Q('In welk vak hoort “zingen”?', 'werkwoord', ['zelfstandig naamwoord', 'geen van beide'], 'Past ik ervoor?', 'Ik zing.'),
      Q('In welk vak hoort “strand”?', 'zelfstandig naamwoord', ['werkwoord', 'geen van beide'], 'De of het ervoor?', 'Het strand.'),
      Q('Sorteer: boom, lopen, hond. Hoeveel zijn werkwoorden?', 'één', ['twee', 'drie'], 'Past ik ervoor?', 'Alleen lopen.'),
      Q('Welke test geeft een werkwoord?', 'past “ik” ervoor?', ['past “de” ervoor?', 'past “een” ervoor?'], 'Pak één woord.', 'Ik loop.'),
      Q('Wat doe je als je twijfelt?', 'de hele zin lezen', ['gokken', 'overslaan'], 'Leg het in het goede vak.', 'In de zin zie je de soort.'),
      Q('Welk woord is altijd een het-woord?', 'boekje', ['boeken', 'boom'], 'Verkleinwoorden zijn altijd het.', 'Het boekje.')
    ] }
  });

  /* =====================================================================
     TAAL / LEESTEKENS: de Leesteken-aanpak
     ===================================================================== */
  const LTS = ['Lees de zin hardop', 'Vraag, roep of mededeling?', 'Pauze of rijtje? Komma', 'Gesproken woorden? Aanhalingstekens', 'Begin hoofdletter, eind teken'];
  registerLes('taal/leestekens', {
    aanpak: { naam: 'De Leesteken-aanpak', ezel: 'Hoor – Teken – Pauze – Spreek – Hoofdletter', // eigen ezelsbrug
      stappen: LTS, voorbeeld: { som: 'Pip riep hier is het strand', regels: ['Lees de zin hardop', 'Roep: uitroepteken aan het eind', 'Gesproken woorden: tussen aanhalingstekens', 'Pip riep: “Hier is het strand!” ✓'] } },
    lessen: [
      { id: 'leestekens-1', titel: 'Punt, vraagteken, uitroepteken', doel: 'Ik kies het teken aan het eind van een zin.',
        warm: [Q('Welk woord begint een vraag?', 'Waar', ['Het', 'Een'], 'Lees de zin hardop.', 'Waar vraagt iets.'), G('taal/leestekens', 'easy')],
        film: [
          tk('Leestekens zijn verkeersborden voor je ogen.', kaart('. ? ! , “ ” :')),
          tk('Stap twee: Vraag, roep of mededeling?', kaart('Het is warm → <b>.</b><br>Is het warm → <b>?</b><br>Pas op → <b>!</b>')),
          tk('Een vraag krijgt een vraagteken.', kaart('Waar woon jij<b>?</b>'), J('Welk teken hoort bij “Heb je mijn pen gezien”?', ['?', '.'], 0)),
          tk('Een roep of waarschuwing krijgt een uitroepteken.', kaart('Kijk uit<b>!</b>')),
          tk('Alles wat je gewoon vertelt, krijgt een punt.', kaart('Wij eten pastechi<b>.</b>'))],
        samen: [SS('Vraag, roep of mededeling?', Q('Welk teken hoort aan het eind: Waar woon jij ▢', '?', ['.', '!'], 'Lees de zin hardop: is het een vraag?', 'Het is een vraag: vraagteken.', { '.': 'Bijna! Het is een vraag, dus een vraagteken.' })),
          SS('Vraag, roep of mededeling?', Q('Welk teken hoort aan het eind: Mijn oma woont in Willemstad ▢', '.', ['?', '!'], 'Lees de zin hardop: vertelt hij iets?', 'Een mededeling: punt.')),
          SS('Vraag, roep of mededeling?', Q('Welk teken hoort aan het eind: Pas op voor de auto ▢', '!', ['.', '?'], 'Lees de zin hardop: roept iemand?', 'Een waarschuwing: uitroepteken.'))],
        check: [Q('Welk teken: Hoe laat begint de les ▢', '?', ['.', '!'], 'Lees de zin hardop.', 'Een vraag.'), Q('Welk teken: De brug gaat open ▢', '.', ['?', '!'], 'Lees de zin hardop.', 'Een mededeling.'), Q('Welk teken: Stop, het licht is rood ▢', '!', ['.', '?'], 'Lees de zin hardop.', 'Een roep.')],
        extra: { film: [tk('Hoor je je stem omhoog gaan? Dan een vraag.', kaart('Kom je? ↗')), tk('Roep je het? Dan uitroepteken.', kaart('Kijk uit! ❗'))],
          q: [Q('Welk teken hoort aan het eind: Wat eten we vanavond ▢', '?', ['.', '!'], 'Lees de zin hardop.', 'Een vraag.'), G('taal/leestekens', 'easy'), G('taal/leestekens', 'easy')] },
        zelf: [G('taal/leestekens', 'easy'), G('taal/leestekens', 'easy'), G('taal/leestekens', 'easy'), G('taal/leestekens'), G('taal/leestekens'), G('taal/leestekens')],
        pip: { vraag: 'Welk teken hoort bij een vraag?', opties: ['?', '.', '!'], goed: 0 }, trucs: ['L05', 'S20'], verbinding: 'vraag-vraagteken' },

      { id: 'leestekens-2', titel: 'Hoofdletter na punt, vraagteken en uitroepteken', doel: 'Ik begin een nieuwe zin met een hoofdletter.',
        warm: [Q('Welk teken sluit een vraag af?', '?', ['.', ','], 'Lees de zin hardop.', 'Een vraagteken.'), G('taal/leestekens', 'easy')],
        film: [
          tk('Na een punt begint een nieuwe zin. Met een hoofdletter!', kaart('Het regent. <b>W</b>e blijven binnen.')),
          tk('Stap vijf: Begin hoofdletter, eind teken.', kaart('<b>H</b>et is warm<b>.</b>')),
          tk('Ook na een vraagteken of uitroepteken: hoofdletter.', kaart('Waar is mijn tas? <b>I</b>k zie hem niet.'), J('Welke is goed?', ['Kijk uit! De fiets komt.', 'Kijk uit! de fiets komt.'], 0)),
          tk('Namen en plaatsen hebben altijd een hoofdletter.', kaart('<b>M</b>ila · <b>W</b>illemstad · <b>C</b>uraçao')),
          tk('Dagen en maanden niet: maandag, juli.', kaart('maandag · juli'))],
        samen: [SS('Begin hoofdletter, eind teken', Q('Welke tekst is goed?', 'Het regent. We blijven binnen.', ['Het regent. we blijven binnen.', 'het regent. We blijven binnen.'], 'Begin hoofdletter, eind teken.', 'Na een punt hoofdletter, en ook aan het begin.', { 'Het regent. we blijven binnen.': 'Kijk nog eens: na een punt begint een nieuwe zin met een hoofdletter.' })),
          SS('Begin hoofdletter, eind teken', Q('Welke tekst is goed?', 'Wie komt er mee? Noor wil graag.', ['Wie komt er mee? noor wil graag.', 'Wie komt er mee? Noor wil graag'], 'Begin hoofdletter, eind teken. Namen krijgen een hoofdletter.', 'Een nieuwe zin en een naam: hoofdletter.')),
          SS('Begin hoofdletter, eind teken', Q('Welke tekst is goed?', 'Hoera! Morgen ben ik jarig.', ['Hoera! morgen ben ik jarig.', 'hoera! Morgen ben ik jarig.'], 'Begin hoofdletter, eind teken.', 'Na een uitroepteken weer een hoofdletter.'))],
        check: [Q('Welke tekst is goed?', 'Het is vakantie. Wij gaan naar het strand.', ['Het is vakantie. wij gaan naar het strand.', 'het is vakantie. Wij gaan naar het strand.'], 'Begin hoofdletter, eind teken.', 'Hoofdletter na de punt.'), Q('Welk woord krijgt een hoofdletter?', 'Willemstad', ['maandag', 'strand'], 'Namen van plaatsen krijgen een hoofdletter.', 'Willemstad.'),
          Q('Welke tekst is goed?', 'Waar is mijn tas? Ik zie hem nergens.', ['Waar is mijn tas? ik zie hem nergens.', 'waar is mijn tas? Ik zie hem nergens.'], 'Begin hoofdletter, eind teken.', 'Hoofdletter na het vraagteken.')],
        extra: { film: [tk('Zie je een punt? Kijk naar de letter erna.', kaart('. <b>H</b>')), tk('Is die klein? Maak hem groot.', kaart('. h → . <b>H</b>'))],
          q: [Q('Welk woord begint met een hoofdletter?', 'Curaçao', ['juli', 'woensdag'], 'Namen en plaatsen.', 'Curaçao.'), G('taal/leestekens', 'easy'), G('taal/leestekens', 'easy')] },
        zelf: [G('taal/leestekens', 'easy'), G('taal/leestekens', 'easy'), G('taal/leestekens'), G('taal/leestekens'), G('taal/leestekens'), G('taal/leestekens')],
        pip: { vraag: 'Wat komt er na een punt?', opties: ['Een hoofdletter', 'Een kleine letter', 'Een cijfer'], goed: 0 }, trucs: ['S16', 'X02'], verbinding: 'hoofdletter-punt' },

      { id: 'leestekens-3', titel: 'De komma in een rijtje en na ja of nee', doel: 'Ik zet een komma in een rijtje en na ja.',
        warm: [Q('Welk woord krijgt een hoofdletter?', 'Mila', ['strand', 'fiets'], 'Namen krijgen een hoofdletter.', 'Mila.'), G('taal/leestekens', 'easy')],
        film: [
          tk('Een komma is een kleine pauze in een zin.', kaart('Ik koop mango’s<b>,</b> bananen en ananas.')),
          tk('Stap drie: Pauze of rijtje? Komma.', kaart('rijtje → komma tussen de dingen')),
          tk('Voor het woord “en” staat geen komma.', kaart('mango’s, bananen <b>en</b> ananas'), J('Waar staat de komma goed?', ['mango’s, bananen en ananas', 'mango’s, bananen, en ananas'], 0)),
          tk('Na ja, nee of hoi komt ook een komma.', kaart('Ja<b>,</b> ik kom zo.')),
          tk('Zeg de zin hardop: waar pauzeer je? Daar de komma.', kaart('🔊 pauze → ,'))],
        samen: [SS('Pauze of rijtje? Komma', Q('Welke zin is goed?', 'Papa koopt brood, kaas en melk.', ['Papa koopt brood kaas en melk.', 'Papa koopt brood, kaas, en melk.'], 'Pauze of rijtje? Komma tussen de dingen, niet voor en.', 'Komma’s tussen de dingen, niet voor en.', { 'Papa koopt brood, kaas, en melk.': 'Kijk nog eens: voor het woord en komt geen komma.' })),
          SS('Pauze of rijtje? Komma', Q('Welke zin is goed?', 'Ja, ik kom zo.', ['Ja ik, kom zo.', 'Ja ik kom, zo.'], 'Pauze of rijtje? Na ja komt een komma.', 'Na ja een komma.')),
          SS('Lees de zin hardop', Q('Waar pauzeer je in: Nee dat wil ik niet?', 'na Nee', ['na wil', 'na ik'], 'Lees de zin hardop.', 'Na nee pauzeer je: Nee, dat wil ik niet.'))],
        check: [Q('Welke zin is goed?', 'In de tas zitten een boek, een appel en een fles water.', ['In de tas zitten een boek een appel en een fles water.', 'In de tas zitten een boek, een appel, en een fles water.'], 'Pauze of rijtje? Komma.', 'Komma’s tussen de dingen, niet voor en.'), Q('Welke zin is goed?', 'Nee, dat wil ik niet.', ['Nee dat, wil ik niet.', 'Nee dat wil, ik niet.'], 'Pauze of rijtje? Komma.', 'Na nee een komma.'),
          Q('Voor welk woord staat meestal geen komma in een rijtje?', 'en', ['kaas', 'brood'], 'Pauze of rijtje? Komma.', 'Voor en staat geen komma.')],
        extra: { film: [tk('Tel de dingen in het rijtje.', kaart('1, 2 en 3')), tk('Komma, komma, en.', kaart('a<b>,</b> b <b>en</b> c'))],
          q: [Q('Waar komt de komma: Op het eiland zie je flamingo’s leguanen en geiten.', 'na flamingo’s', ['na zie', 'na geiten'], 'Pauze of rijtje? Komma.', 'Flamingo’s, leguanen en geiten.'), G('taal/leestekens', 'easy'), G('taal/leestekens', 'easy')] },
        zelf: [G('taal/leestekens'), G('taal/leestekens'), G('taal/leestekens'), G('taal/leestekens'), G('taal/leestekens', 'hard'), G('taal/leestekens', 'hard')],
        pip: { vraag: 'Waar staat geen komma in een rijtje?', opties: ['Voor “en”', 'Tussen twee dingen', 'Na “ja”'], goed: 0 }, trucs: ['S20', 'X02'] },

      { id: 'leestekens-4', titel: 'Aanhalingstekens bij gesproken woorden', doel: 'Ik zet aanhalingstekens om gesproken woorden.',
        warm: [Q('Welk teken staat in een rijtje tussen de dingen?', 'de komma', ['de punt', 'het vraagteken'], 'Pauze of rijtje? Komma.', 'De komma.'), G('taal/leestekens', 'easy')],
        film: [
          tk('Als iemand iets zegt, zet je dat tussen aanhalingstekens.', kaart('Pip zei: <b>“</b>Kom maar!<b>”</b>')),
          tk('Stap vier: Gesproken woorden? Aanhalingstekens.', kaart('wie praat + : + “woorden”')),
          tk('Voor de gesproken woorden staat een dubbele punt.', kaart('Mila zei<b>:</b> “Ik heb honger.”'), J('Welke is goed?', ['Pip riep: “Hier is het strand!”', 'Pip riep: Hier is het strand!'], 0)),
          tk('Het eindteken staat binnen de tekens.', kaart('“Kom je mee<b>?</b>”')),
          tk('Alleen de gesproken woorden komen erin.', kaart('“<b>Wie weet het?</b>” vroeg de juf.'))],
        samen: [SS('Gesproken woorden? Aanhalingstekens', Q('Welke zin is goed?', 'Mila zei: “Ik heb honger.”', ['Mila zei: Ik heb honger.', '“Mila zei: Ik heb honger.”'], 'Gesproken woorden? Aanhalingstekens.', 'De gesproken woorden staan tussen aanhalingstekens.', { 'Mila zei: Ik heb honger.': 'Kijk nog eens: gesproken woorden krijgen aanhalingstekens.' })),
          SS('Gesproken woorden? Aanhalingstekens', Q('Welke woorden zegt de juf in: De juf vroeg: “Wie weet het antwoord?”', 'Wie weet het antwoord', ['De juf vroeg', 'De juf vroeg wie'], 'Gesproken woorden? Aanhalingstekens.', 'Wat tussen de tekens staat, wordt gezegd.')),
          SS('Begin hoofdletter, eind teken', Q('Welke zin is goed?', 'Opa riep: “Het eten is klaar!”', ['Opa riep: “het eten is klaar!”', 'Opa riep “Het eten is klaar!”'], 'Begin hoofdletter, eind teken. Na de dubbele punt begint de zin met een hoofdletter.', 'Dubbele punt, tekens, hoofdletter.'))],
        check: [Q('Welke zin is goed?', 'Sem vroeg: “Mag ik meespelen?”', ['Sem vroeg: Mag ik meespelen?', '“Sem vroeg: Mag ik meespelen?”'], 'Gesproken woorden? Aanhalingstekens.', 'Aanhalingstekens om de vraag.'), Q('Wat staat voor de gesproken woorden?', 'een dubbele punt', ['een punt', 'een uitroepteken'], 'Gesproken woorden? Aanhalingstekens.', 'Een dubbele punt kondigt aan.'),
          Q('Welke woorden zegt Pip: Pip riep: “Hier is het strand!”', 'Hier is het strand', ['Pip riep', 'Pip riep hier'], 'Gesproken woorden? Aanhalingstekens.', 'Wat tussen de tekens staat.')],
        extra: { film: [tk('Tekens open, woorden, tekens dicht.', kaart('“ woorden ”')), tk('Wie praat er? Dat staat erbuiten.', kaart('Pip riep: “…”'))],
          q: [Q('Wat staat tussen aanhalingstekens?', 'wat iemand zegt', ['wat iemand doet', 'de titel'], 'Gesproken woorden? Aanhalingstekens.', 'De gesproken woorden.'), G('taal/leestekens', 'easy'), G('taal/leestekens', 'easy')] },
        zelf: [G('taal/leestekens'), G('taal/leestekens'), G('taal/leestekens', 'hard'), G('taal/leestekens', 'hard'), G('taal/leestekens', 'hard'), G('taal/leestekens', 'hard')],
        pip: { vraag: 'Wat staat tussen aanhalingstekens?', opties: ['De gesproken woorden', 'De hele zin', 'Alleen de naam'], goed: 0 }, trucs: ['S20', 'S16'] },

      { id: 'leestekens-5', titel: 'De dubbele punt en alles samen', doel: 'Ik gebruik de dubbele punt en alle tekens.',
        warm: [Q('Wat staat voor gesproken woorden?', 'een dubbele punt', ['een punt', 'een komma'], 'Gesproken woorden? Aanhalingstekens.', 'Een dubbele punt.'), G('taal/leestekens', 'easy')],
        film: [
          tk('De dubbele punt kondigt iets aan.', kaart('Ik neem mee<b>:</b> een pet, een handdoek en water.')),
          tk('Na de dubbele punt komt een rijtje of iemands woorden.', kaart('rijtje <b>of</b> “woorden”'), J('Welk teken kondigt een rijtje aan?', ['de dubbele punt', 'het vraagteken'], 0)),
          tk('Nu alles samen. Lees de zin hardop.', kaart('Pip vroeg: “Neem jij pet, handdoek en water mee?”')),
          tk('Doe de stappen: vraag, komma, tekens, hoofdletter.', kaart('✔ ✔ ✔ ✔')),
          tk('Dat is de Leesteken-aanpak.', kaart('Hoor – Teken – Pauze – Spreek – Hoofdletter'))],
        samen: [SS('Lees de zin hardop', Q('Welk teken: Ik neem drie dingen mee▢ een pet, een handdoek en water.', ':', [',', '.'], 'Lees de zin hardop: er komt een rijtje.', 'Een dubbele punt kondigt het rijtje aan.', { '.': 'Bijna! Na een punt zou een nieuwe zin beginnen, maar hier komt een rijtje.' })),
          SS('Gesproken woorden? Aanhalingstekens', Q('Welk teken: De juf vroeg▢ “Wie weet het antwoord?”', ':', [',', '.'], 'Lees de zin hardop.', 'Een dubbele punt voor gesproken woorden.')),
          SS('Begin hoofdletter, eind teken', Q('Welke zin is helemaal goed?', 'Noor zei: “Ik wil een ijsje.”', ['Noor zei: ik wil een ijsje', 'Noor zei “ik wil een ijsje.”'], 'Begin hoofdletter, eind teken.', 'Dubbele punt, tekens, hoofdletter en punt.'))],
        check: [Q('Welk teken: Dit heb ik nodig▢ een schep, een emmer en een zeef.', ':', [',', '?'], 'Lees de zin hardop.', 'Dubbele punt.'), Q('Welke zin is goed?', 'Mila vroeg: “Kom je ook naar de markt?”', ['Mila vroeg “Kom je ook naar de markt”.', 'mila vroeg: “kom je ook naar de markt?”'], 'Begin hoofdletter, eind teken.', 'Alles klopt hier.'),
          Q('Welk teken staat aan het eind van een vraag?', 'een vraagteken', ['een komma', 'een dubbele punt'], 'Vraag, roep of mededeling?', 'Een vraagteken.')],
        extra: { film: [tk('Neem de stappen één voor één.', kaart('1 hardop · 2 teken · 3 komma')), tk('Dan ben je klaar.', kaart('4 tekens · 5 hoofdletter'))],
          q: [Q('Welk teken kondigt iets aan?', 'de dubbele punt', ['de komma', 'de punt'], 'Lees de zin hardop.', 'De dubbele punt.'), G('taal/leestekens', 'easy'), G('taal/leestekens', 'easy')] },
        zelf: [G('taal/leestekens'), G('taal/leestekens'), G('taal/leestekens', 'hard'), G('taal/leestekens', 'hard'), G('taal/leestekens', 'hard'), G('taal/leestekens', 'hard')],
        pip: { vraag: 'Welk teken kondigt een rijtje aan?', opties: ['De dubbele punt', 'Het vraagteken', 'De punt'], goed: 0 }, trucs: ['S20', 'S16', 'X02'] }
    ],
    proef: { n: 10, gen: ['taal/leestekens'], mix: ['taal/zinsdelen', 'taal/lezen'], items: [
      Q('Welk teken: Waar woon jij ▢', '?', ['.', '!'], 'Lees de zin hardop.', 'Een vraag.'),
      Q('Welk teken: Pas op voor de auto ▢', '!', ['.', '?'], 'Lees de zin hardop.', 'Een waarschuwing.'),
      Q('Welke tekst is goed?', 'Het regent. We blijven binnen.', ['Het regent. we blijven binnen.', 'het regent. We blijven binnen.'], 'Begin hoofdletter, eind teken.', 'Hoofdletter na de punt.'),
      Q('Welke zin is goed?', 'Papa koopt brood, kaas en melk.', ['Papa koopt brood kaas en melk.', 'Papa koopt brood, kaas, en melk.'], 'Pauze of rijtje? Komma.', 'Voor en geen komma.'),
      Q('Welke zin is goed?', 'Ja, ik kom zo.', ['Ja ik, kom zo.', 'Ja ik kom, zo.'], 'Pauze of rijtje? Komma.', 'Na ja een komma.'),
      Q('Welke zin is goed?', 'Pip riep: “Hier is het strand!”', ['Pip riep: Hier is het strand!', '“Pip riep: Hier is het strand!”'], 'Gesproken woorden? Aanhalingstekens.', 'Tekens om de gesproken woorden.'),
      Q('Welke woorden zegt de juf: De juf vroeg: “Wie weet het antwoord?”', 'Wie weet het antwoord', ['De juf vroeg', 'De juf vroeg wie'], 'Gesproken woorden? Aanhalingstekens.', 'Wat tussen de tekens staat.'),
      Q('Welk teken: Ik neem drie dingen mee▢ een pet, een handdoek en water.', ':', [',', '.'], 'Lees de zin hardop.', 'Dubbele punt.'),
      Q('Welk woord krijgt een hoofdletter?', 'Willemstad', ['maandag', 'strand'], 'Namen en plaatsen.', 'Willemstad.'),
      Q('Welk teken sluit een vraag af?', 'een vraagteken', ['een komma', 'een punt'], 'Vraag, roep of mededeling?', 'Een vraagteken.')
    ] }
  });
}
