/* =====================================================================
   HET GUMKASTEEL: gevechten waarin KENNIS het wapen is
   - Acht deuren met de Etui-bende, daarachter de troonzaal van Baron Gum.
   - Elke spreuk is een onderwerp dat het kind al geleerd heeft (AVH + avKlaarH).
     Wat nog wiebelt (D.av.mis) of terug moet komen (avTerugNu) krijgt DUBBELE kracht:
     zo oefent het kind vanzelf wat het nog lastig vindt.
   - Verliezen kan niet. Een fout krijgt dezelfde uitleg als in de hoofdstukken;
     daarna helpt een vriend mee. Een verslagen boef wordt een vriend.
   - Bewaard in D.av.baas (alleen getallen): prop: hoe vaak gewonnen, …, gewonnen, hal,
     nu + hp: een gevecht dat halverwege is gestopt (hp in halve punten).
   Openen: openBaas()  -  testen: bsGevecht(0..8)
   ===================================================================== */

/* ---------- 1. het decor ---------- */
AVDECOR.kasteel = () => { const pot = (x, c, c2) => `<g transform="translate(${x} 0)"><rect y="-10" width="78" height="560" fill="${c}"/><rect x="26" y="-10" width="26" height="560" fill="${c2}"/><path d="M0 550 H78 L39 640Z" fill="#F2D3A6"/><path d="M28 614 H50 L39 640Z" fill="#2E2752"/></g>`, lijst = (x, y, r) => `<g transform="translate(${x} ${y}) rotate(${r})"><rect width="150" height="180" rx="10" fill="#E0B45C"/><rect x="14" y="14" width="122" height="152" fill="#F5F0FF"/><path d="M46 70 q28 -36 58 0 q8 40 -29 54 q-37 -14 -29 -54Z" fill="none" stroke="#CFC4EC" stroke-width="5" stroke-dasharray="9 12"/><path d="M30 150 l92 -120" stroke="#FFC4D3" stroke-width="16" stroke-linecap="round" opacity=".75"/></g>`;
  return `<rect width="1200" height="800" fill="#4B4182"/><g fill="#564B92">${[0, 1, 2, 3, 4].map(r => [0, 1, 2, 3, 4, 5, 6].map(i => `<rect x="${i * 184 - (r % 2) * 92}" y="${r * 112 + 10}" width="172" height="98" rx="10"/>`).join('')).join('')}</g>
    <path d="M480 0 h240 v40 q-120 60 -240 0Z" fill="#F7A8BE"/><path d="M510 0 h40 v58 h-40z M650 0 h40 v58 h-40z" fill="#FFC4D3"/>${lijst(230, 130, -4)}${lijst(830, 120, 3)}${pot(60, '#6A5BB8', '#8476D0')}${pot(1062, '#6A5BB8', '#8476D0')}
    <g><path d="M168 300 h30 l-8 78 h-14z M1008 300 h30 l-8 78 h-14z" fill="#2E2752"/><rect x="160" y="292" width="46" height="16" rx="8" fill="#E0B45C"/><rect x="1000" y="292" width="46" height="16" rx="8" fill="#E0B45C"/></g><path class="av-oven" d="M168 292 q-14 -46 16 -84 q32 40 14 84z M1008 292 q-14 -46 16 -84 q32 40 14 84z" fill="#FFB13D"/><path class="av-oven" d="M176 292 q-6 -26 8 -46 q16 22 6 46z M1016 292 q-6 -26 8 -46 q16 22 6 46z" fill="#FFF0A6"/>
    <rect y="600" width="1200" height="200" fill="#6E5FB4"/><rect y="600" width="1200" height="16" fill="#8B7BD8"/><path d="M430 600 H770 L900 800 H300Z" fill="#E77E9C"/><path d="M462 600 H738 L842 800 H358Z" fill="#F7A8BE"/><g fill="#FFE1E9"><ellipse cx="150" cy="700" rx="44" ry="9"/><ellipse cx="1040" cy="730" rx="56" ry="10"/><ellipse cx="980" cy="672" rx="22" ry="6"/><ellipse cx="232" cy="756" rx="28" ry="7"/></g>`; };

/* ---------- 2. de spreuken: elk onderwerp is een wapen ---------- */
const BSSPREUK = {
  'rekenen/breuken': ['Breukenbliksem', '⚡'], 'rekenen/tafels': ['Tafelturbo', '🚀'], 'rekenen/delen': ['Deeldonder', '🌩️'], 'rekenen/plusmin': ['Plusplof', '💥'], 'rekenen/geld': ['Muntenregen', '🪙'],
  'rekenen/klok': ['Tijdtornado', '🌪️'], 'rekenen/meten': ['Metermagie', '📏'], 'rekenen/grafiek': ['Staafstorm', '📊'], 'rekenen/verhaal': ['Speurdersstraal', '🔎'],
  'taal/dt': ['D-T-dreun', '🥁'], 'taal/dubbel': ['Dubbelknal', '🎆'], 'taal/zinsdelen': ['Zinnenzwaai', '🪄'], 'taal/lezen': ['Leeslawine', '📚'], 'taal/woorden': ['Woordenwervel', '🌀'],
  'papiamentu/groeten': ['Groetgolf', '🌊'], 'papiamentu/familie': ['Familieflits', '📸'], 'papiamentu/eten': ['Soepspetter', '🍲'], 'papiamentu/getallen': ['Krabbenkanon', '🦀'], 'papiamentu/dieren': ['Beestenboel', '🐐'], 'papiamentu/kleuren': ['Kleurenknal', '🎨']
};
const bsNaam = key => BSSPREUK[key] || ['Slimme straal', '✨'];
/** Fouten die het kind bij dit onderwerp vaker maakte, de vaakste eerst. */
const bsMis = key => Object.entries(D.av.mis || {}).filter(([n, m]) => m.k === key && m.n > 0 && AVMIS[n]).sort((x, y) => y[1].n - x[1].n).map(([n]) => n);
/** Alle spreuken die het kind heeft: hoofdstukken die klaar zijn, met hoe wiebelig ze nog zijn. */
function bsSpreuken() {
  const terug = avTerugNu(), week = addDays(-21);
  return Object.values(AVH).filter(h => avKlaarH(h.id)).map(h => {
    const fout = Object.values(D.av.mis || {}).filter(m => m.k === h.key).reduce((s, m) => s + Math.min(5, m.n) * (m.d >= week ? 1 : .4), 0), st = avSt(h.id);
    return { h, w: fout + (terug.includes(h.id) ? 2 : 0) + ((st.ster || 1) < 2 ? 1.5 : 0) };
  });
}
/** Drie kaarten: wat het meest wiebelt, iets dat ook oefening kan gebruiken, en iets dat al goed gaat. */
function bsDrie(vorig) {
  const l = shuffle(bsSpreuken()).sort((x, y) => y.w - x.w), uit = [], neem = f => { const x = l.find(x => !uit.includes(x) && f(x)); if (x) uit.push(x); }, anders = x => !uit.some(u => u.h.key === x.h.key);
  neem(x => x.w >= 2 && x.h.id !== vorig); neem(x => x.w > 0 && x.h.id !== vorig && anders(x));
  const rest = shuffle(l.slice()); [x => anders(x) && x.h.id !== vorig, x => anders(x), x => x.h.id !== vorig, () => true].forEach(f => { while (uit.length < 3) { const x = rest.find(x => !uit.includes(x) && f(x)); if (!x) break; uit.push(x); } });
  return shuffle(uit.slice(0, 3)).map(x => ({ h: x.h, dubbel: x.w >= 2 }));
}
/** Een vraag bij deze spreuk. Het liefst eentje waarin de lastige fout op de loer ligt. */
function bsVraag(h, niv, gehad) {
  const namen = bsMis(h.key); let q = null, reserve = null;
  for (let i = 0; i < 40; i++) { q = h.gen(niv); const s = avSig(q); if (gehad.includes(s)) continue; reserve = reserve || q; if (!namen.length || q.k !== 'kies' && i > 12 || (q.op || []).some(o => namen.includes(o.mis))) { reserve = q; break; } }
  q = reserve || q; gehad.push(avSig(q)); q.lastig = (q.op || []).map(o => o.mis).filter(n => namen.includes(n)); return q;
}
/** Lastige fout nu in één keer goed: hij telt minder zwaar mee (en verdwijnt vanzelf). */
function bsBeter(q, key) { const l = q.lastig && q.lastig.length ? q.lastig : bsMis(key).slice(0, 1); l.forEach(n => { const m = D.av.mis[n]; if (!m) return; m.w = (m.w || 0) + 1; if (--m.n <= 0) delete D.av.mis[n]; }); save(); }

/* ---------- 3. wie wonen er in het kasteel ---------- */
/* op = binnenkomst, plaag = na een klap, weer = nog een keer vechten, stop = [wat er gebeurt, plaatje, aantal, geluid, effect], groot = de aanval aangekondigd */
const BSB = [
  { id: 'prop', kamer: 'De papierkelder', nodig: 1, hp: 6, kleur: '#F0E9D8',
    op: [['prop', 'boos', 'Halt! Ik ben PROP! Ik was vroeger een tekening. En niemand hing mij op!'], ['prop', 'sip', 'Niemand! Zelfs niet op de wc!']],
    plaag: ['Au! Daar zat net een vouw die ik mooi vond!', 'Pas op! Zo word ik nog glad!', 'Hihi. Nee! Niet kietelen! Ik ben BOOS!'],
    weer: 'Ik ben alweer gekreukt. Expres. Nog een keer!', aanval: 'Ik gooi met mijn neefjes! Allemaal!', doe: 'Papieren propjes! Tik ze uit de lucht!', teken: '<svg viewBox="0 0 60 60"><path d="M12 22 L26 8 L44 12 L54 30 L44 50 L22 53 L7 38Z" fill="#FFFDF5" stroke="#2B2257" stroke-width="3.5" stroke-linejoin="round"/><path d="M26 8 L30 28 L12 22 M30 28 L54 30 M30 28 L22 53 M30 28 L44 50" stroke="#CFC4EC" stroke-width="3" fill="none"/></svg>', geluid: 'plop', fx: 'kruim' },
  { id: 'vlek', kamer: 'De inktgang', nodig: 2, hp: 7, kleur: '#7D6BE0',
    op: [['vlek', 'schrik', 'Oeps. Dat was ik. Dat ook. En dat daar… ook.'], ['vlek', 'zweet', 'Ik wil best ophouden met vlekken. Maar dan ben ik… niks. Dan ben ik gewoon weg!']],
    plaag: ['Splets! Nu ben ik mijn linkerkant kwijt. O nee. Daar is hij.', 'Hé! Ik was net droog!', 'Oeps. Ik schrok. Nu zit ik ook op het plafond.'],
    weer: 'Er was een wit laken. Ik kon er niets aan doen. Kom maar op!', aanval: 'Niet schrikken. Als ik zenuwachtig ben, ga ik… SPETTEREN!', doe: 'Inkt! Overal inkt! Veeg het weg!', teken: '<svg viewBox="0 0 60 60"><path d="M30 6 Q44 4 44 18 Q58 20 53 33 Q56 48 41 46 Q34 58 24 49 Q8 52 10 37 Q0 26 13 19 Q16 5 30 6Z" fill="#4B3FA8"/><ellipse cx="23" cy="20" rx="6" ry="4" fill="#9C8FF0"/></svg>', geluid: 'pfff', fx: 'water' },
  { id: 'poef', kamer: 'De stofkamer', nodig: 3, hp: 7, kleur: '#DDE8F4',
    op: [['poef', 'aanval', 'BOE! …Schrok je? Ik wel.'], ['poef', 'zweet', 'Ik ben een heel eng spook van krijtstof. Mijn dokter zegt dat ik minder moet… ha… ha…']],
    plaag: ['HATSJOE! Sorry. Gezondheid voor mij.', 'Je sloeg een stukje lucht uit mij! Dat was mijn beste lucht!', 'Boe? …Boe? Help het? Nee?'],
    weer: 'Boe! Ik heb geoefend voor de spiegel. Ik zag alleen niemand.', aanval: 'Ha… haa… HAAAA…', doe: 'Hij gaat niezen! Snel, prik de stofwolken kapot!', teken: '<svg viewBox="0 0 60 60"><path d="M16 44 Q2 42 6 29 Q4 16 18 17 Q26 4 38 13 Q54 11 53 27 Q60 42 44 45 Q30 54 16 44Z" fill="#fff" stroke="#B9C7DC" stroke-width="3.5"/></svg>', geluid: 'pfff', fx: 'rook' },
  { id: 'plak', kamer: 'De plakzaal', nodig: 4, hp: 8, kleur: '#F6D47A',
    op: [['plak', 'boos', 'Laat me los! …O nee. Wacht. Ik plak zelf.'], ['plak', 'zweet', 'Ik zit al sinds dinsdag aan deze stoel vast. Gewoon doen alsof je niks ziet.']],
    plaag: ['Rrrrtsj! Dat was mijn begin! Nu vind ik mijn begin nooit meer terug!', 'Au! Er zit nu een haar op mij. Van wie is die haar?', 'Je mag best weggaan hoor. Als ik je laat. Dus nee.'],
    weer: 'Je kwam terug! Je blijft aan mij hangen. Dat snap ik.', aanval: 'Plakbandregen! Blijf waar je bent! Voor altijd!', doe: 'Plakband! Trek alles los, rrrtsj!', teken: '<svg viewBox="0 0 60 60"><path d="M6 24 L50 8 L56 32 L12 50Z" fill="#FFE59A" stroke="#D9A92F" stroke-width="3.5" stroke-linejoin="round"/><path d="M18 22 L46 13" stroke="#fff" stroke-width="5" stroke-linecap="round"/></svg>', geluid: 'snij', fx: 'kruim' },
  { id: 'knoop', kamer: 'De knopentrap', nodig: 6, hp: 8, kleur: '#F2929D',
    op: [['knoop', 'boos', 'Ik ben de grote KNOOP! Links over rechts, rechts door het gat, en dan… wie ben ik?'], ['knoop', 'zweet', 'Help. Welk uiteinde praat er nu?']],
    plaag: ['Nu zit er een knoop in mijn knoop!', 'Hé! Dat was mijn arm! …Of mijn been. Ik heb eigenlijk geen van beide.', 'Ik struikel niet. Ik ga gewoon even liggen. Met een klap.'],
    weer: 'Ik heb mezelf losgemaakt. Toen moest ik lachen, en toen was het weer mis.', aanval: 'Lassoooo! Ik vang jou! …Ik vang mezelf!', doe: 'Lussen! Tik ze los voordat iedereen vastzit!', teken: '<svg viewBox="0 0 60 60"><path d="M8 44 Q2 14 28 16 Q56 18 46 38 Q36 52 26 36 Q18 18 52 10" fill="none" stroke="#2B2257" stroke-width="12" stroke-linecap="round"/><path d="M8 44 Q2 14 28 16 Q56 18 46 38 Q36 52 26 36 Q18 18 52 10" fill="none" stroke="#F0607A" stroke-width="7" stroke-linecap="round"/></svg>', geluid: 'plop', fx: 'vonk' },
  { id: 'nietes', kamer: 'De nee-kamer', nodig: 8, hp: 9, kleur: '#EF6F6F',
    op: [['nietes', 'boos', 'Nietes!'], ['mek', 'denk', 'Wij hebben nog helemaal niks gezegd.'], ['nietes', 'aanval', 'NIETES!'], ['mek', 'idee', 'Oké. Jij wint. Wij gaan weg.'], ['nietes', 'schrik', 'Nietes! …Wacht. Wat?']],
    plaag: ['Dat deed geen pijn! Nietes! Au!', 'Welles! Ik bedoel nietes! Ik bedoel… hou op!', 'Klak! Klak! Mijn nietjes zijn op. Nietes! Welles.'],
    weer: 'Jij hebt vorige keer niet gewonnen. Nietes!', aanval: 'Klak-klak-klak-KLAK! Nietjes voor iedereen!', doe: 'Nietjes! Tik ze plat!', teken: '<svg viewBox="0 0 60 60"><path d="M10 46 V18 H50 V46" fill="none" stroke="#2B2257" stroke-width="13" stroke-linejoin="round" stroke-linecap="round"/><path d="M10 46 V18 H50 V46" fill="none" stroke="#D5DCEB" stroke-width="7" stroke-linejoin="round" stroke-linecap="round"/></svg>', geluid: 'tik', fx: 'vonk' },
  { id: 'scherp', kamer: 'De slijperij', nodig: 10, hp: 9, kleur: '#7FC6D9',
    op: [['scherp', 'aanval', 'Hallo. Heb jij toevallig een potlood bij je? Heel klein hapje maar.'], ['blik', 'schrik', 'Mijn zwaard IS een potlood! Wegwezen! Ik bedoel: vooruit! Ik sta achter je. Ver achter je.']],
    plaag: ['Au, mijn tand! Dat was mijn lekkerste tand!', 'Ik huil niet. Er zit slijpsel in mijn oog.', 'Mmm. Jouw spreuk smaakt naar… winnen. Bah.'],
    weer: 'Ik eet nu alleen nog kleurpotloden. Dat is bijna fruit.', aanval: 'Honger! HONGER! Ik slijp er een hele krullenstorm van!', doe: 'Krullen! Ze kriebelen! Tik ze weg!', teken: '<svg viewBox="0 0 60 60"><path d="M8 34 A22 22 0 0 1 52 30 L42 34 A12 12 0 0 0 20 36Z" fill="#F2D3A6" stroke="#2B2257" stroke-width="3.5" stroke-linejoin="round"/><path d="M8 34 A22 22 0 0 1 52 30" fill="none" stroke="#F0607A" stroke-width="6"/></svg>', geluid: 'snij', fx: 'kruim' },
  { id: 'rinkel', kamer: 'De klokkentoren', nodig: 12, hp: 10, kleur: '#FFC36B',
    op: [['rinkel', 'aanval', 'TRRRING! Opstaan! Opstaan! …O. Het is half drie.'], ['rinkel', 'schrik', 'Of kwart over woensdag. TRRRING! Voor de zekerheid!']],
    plaag: ['Tik… tak… tok? Dat hoort er niet bij.', 'Ik liep al fout. Nu loop ik de ANDERE kant op fout!', 'Snurk… Wat? Ik was wakker! TRRRING!'],
    weer: 'Je bent te laat! Of te vroeg! Of precies op tijd! Ik weet het echt niet!', aanval: 'WEKKERALARM! Iedereen wakker! Ook de buren!', doe: 'Zet ze uit! Allemaal! Mijn oren!', teken: '<svg viewBox="0 0 60 60"><circle cx="16" cy="13" r="8" fill="#F0607A"/><circle cx="44" cy="13" r="8" fill="#F0607A"/><circle cx="30" cy="33" r="21" fill="#fff" stroke="#2B2257" stroke-width="4"/><path d="M30 20 V33 L40 38" stroke="#2B2257" stroke-width="4.5" fill="none" stroke-linecap="round"/></svg>', geluid: 'boing', fx: 'vonk' },
  { id: 'gum', kamer: 'De troonzaal', nodig: 14, hp: 14, kleur: '#F7A8BE',
    op: [['gum', 'aanval', 'Mwa-ha-ha! Ik ben BARON GUM! Ik gum all_s uit! …Eh. All_s. Wie heeft mijn letter?'], ['gum', 'boos', 'Alles wat jij hebt geleerd, veeg ik zo weg! Eén veeg! Kijk maar!'], ['gum', 'zweet', '*veeg veeg*… Hmm. Het gaat er niet af. Waarom gaat het er niet af?'], ['zap', 'feral', 'Omdat het in een HOOFD zit, Baron! Niet op papier! Kom op, laat hem zien wat jij kunt!']],
    plaag: ['Dat was maar een kruimel van mij! Ik heb er nog honderden! Negentig. Zeventig!', 'Mijn mantel! Dat was ruitjespapier van héél goede kwaliteit!', 'Onmogelijk! Dat had ik gisteren nog uitgegumd!', 'Stop! Jij snapt dingen! Dat is tegen de regels!'],
    weer: '', aanval: 'Genoeg! Ik gum jullie vloer uit! En de muren! En… o nee, mijn eigen schoen!', doe: 'Gumkruimels! Veeg ze op!', teken: '<svg viewBox="0 0 60 60"><path d="M10 38 Q8 20 26 18 Q40 10 50 24 Q58 42 38 46 Q20 54 10 38Z" fill="#F7A8BE" stroke="#2B2257" stroke-width="3.5"/><path d="M20 30 q8 -6 14 -2" stroke="#fff" stroke-width="4" fill="none" stroke-linecap="round"/></svg>', geluid: 'pfff', fx: 'kruim' }];
const BSVAL = { gum: ['De Baron is nog maar zo klein als het gummetje op een potlood! Zijn mantel is nu een deken.', ''] };
DUEL_FOES.forEach(f => { BSVAL[f.id] = [f.val, f.dank]; });
/** Waarom de Baron er toch weer is. Elke keer een andere smoes. */
const BSSMOES = ['Ik ben alleen terug om mijn mantel op te halen. En om te winnen. Vooral dat tweede.', 'Ik heb de hele nacht nagedacht. Ik ben niet slecht. Ik ben… OPRUIMERIG. En nu ben jij aan de beurt!', 'Mijn troon mist mij. Echt. Hij zei het zelf. Kom maar op!', 'Ik heb een cursus gevolgd: "Beter gummen in drie dagen". Ik heb hem na één dag uitgegumd.', 'Nee, ik ben NIET teruggekomen omdat het hier gezellig is. Hou op met glimlachen.', 'Vorige keer had ik een kruimel in mijn oog. Dat telt niet.'];
const bsWin = i => D.av.baas[BSB[i].id] || 0, bsHoofd = () => Object.keys(AVH).filter(avKlaarH).length;
/** Mag deze deur open? De vorige moet verslagen zijn en het kind kent genoeg spreuken. */
const bsOpen = i => bsWin(i) > 0 || (i === 0 || bsWin(i - 1) > 0) && bsHoofd() >= BSB[i].nodig;
/** Is er een nieuwe deur open waar nog niemand is geweest? (bordje op het beginscherm) */
const bsNieuw = () => BSB.findIndex((b, i) => !bsWin(i) && bsOpen(i));

/* ---------- 4. de hal met deuren ---------- */
function bsDeur(i) {
  const b = BSB[i], win = bsWin(i), open = bsOpen(i), gum = b.id === 'gum';
  return `<button class="bs-deur ${win ? 'win' : open ? 'open' : 'slot'} ${gum ? 'troon' : ''}" data-i="${i}" style="--k:${b.kleur}" aria-label="${b.kamer}"><span class="bs-gat">${win ? figuur(b.id, 'vriend', '', gum ? { rest: .45 } : {}) : open ? figuur(b.id, 'aanval') : '<i class="bs-ogen"><u></u><u></u></i>'}</span><b>${b.kamer}</b><small>${win ? (win > 1 ? `${win}× gewonnen` : 'Vriend!') : open ? 'Klop klop…' : i && !bsWin(i - 1) && bsHoofd() >= b.nodig ? 'Nog dicht' : `Nog ${b.nodig - bsHoofd()} ${b.nodig - bsHoofd() === 1 ? 'hoofdstuk' : 'hoofdstukken'}`}</small></button>`;
}
function openBaas() {
  let na = openMap;
  return avScene('🏰 Het Gumkasteel', async a => {
    a.decor('kasteel'); const n = bsHoofd();
    if (!n) {
      const nu = wvNu(); a.toon('<div class="bs-luik"><i class="bs-ogen"><u></u><u></u></i></div>');
      await a.zeg('gum', 'boos', 'Wie klopt daar op mijn kasteel? …Ken jij al een spreuk? Nee? Geen enkele?', { geluid: 'trom' });
      await a.zeg('gum', 'aanval', 'Dan doe ik niet open. Leer eerst <b>één ding</b>. Dan heb je een wapen. En dan… eh… wacht. Waarom help ik jou eigenlijk?');
      const k = await a.kies('zap', 'idee', 'Hij heeft gelijk. Hier vecht je met wat je <b>weet</b>. Zullen we je eerste spreuk gaan halen?', [['✨ Ja, mijn eerste spreuk!', null], ['Later', null]]);
      if (!k && nu) na = () => avStart(nu.h.id); return;
    }
    if (!D.av.baas.hal) {
      a.figuren(['gum', 'aanval']); await a.zeg('gum', 'aanval', 'Mwa-ha-ha! Welkom in het GUMKASTEEL! Ik gum alle kleuren weg! Alle letters! Alle toetjes!', { geluid: 'trom', schud: 1 });
      await a.zeg('mek', 'boos', 'Alle TOETJES?!', { geluid: 'hik' });
      a.figuren(['zap', 'feral'], ['mek', 'boos'], ['blik', 'zweet']); await a.zeg('zap', 'wijs', 'Zwaarden helpen hier niet. Alles wat je <b>echt snapt</b> kan hij niet uitgummen. Jouw hoofd is je wapen!');
      await a.zeg('blik', 'sip', 'Dus ik heb dit zwaard voor niks gepoetst.'); D.av.baas.hal = 1; save();
    }
    const i = await bsHal(a); if (i < 0) return; na = () => bsGevecht(i);
  }, () => na());
}
function bsHal(a) {
  const nw = bsNieuw(), klaar = BSB.filter((b, i) => bsWin(i)).length, keys = [...new Set(bsSpreuken().map(x => x.h.key))];
  $('#avspel').innerHTML = `<div class="bs-hal">${BSB.map((b, i) => bsDeur(i)).join('')}</div>`; stagger($$('.bs-deur'), 'pop', 45);
  $('#avknop').innerHTML = `<div class="bs-rek" aria-label="Jouw spreuken">${keys.map(k => `<span>${bsNaam(k)[1]} ${bsNaam(k)[0]}</span>`).join('')}</div>`;
  if (nw >= 0) a.reageer('zap', 'feral', nw === 8 ? 'De troonzaal staat open. De <b>troonzaal</b>! Hier heb je al die tijd voor geleerd.' : `Hoor je dat? Achter <b>${esc(BSB[nw].kamer.replace(/^De /, 'de '))}</b> scharrelt iemand. Tik op de deur!`);
  else if (klaar === 9) a.reageer('gum', 'sip', 'Alle deuren open. Iedereen lacht. Verschrikkelijk. Kom je nog een keer tegen mij vechten? Ik verveel me.');
  else a.reageer('mek', 'denk', klaar ? 'De volgende deur zit nog dicht. Leer iets nieuws, dan gaat hij open! Of daag een oude boef nog eens uit.' : 'Tik op een deur. Jij eerst.');
  return new Promise(res => $$('.bs-deur').forEach(d => d.onclick = () => {
    const i = +d.dataset.i, b = BSB[i]; if (!a.leeft()) return;
    if (!bsOpen(i)) { AVG.boing(); shake(d); const m = b.nodig - bsHoofd(); a.reageer('blik', 'zweet', m > 0 ? `Op slot! Hij gaat open als je nog <b>${m} ${m === 1 ? 'hoofdstuk' : 'hoofdstukken'}</b> kunt. Ik vind dat niet erg. Helemaal niet erg.` : 'Eerst die andere deur! Netjes op volgorde. Zo ben ik opgevoed.'); return; }
    AVG.trom(); d.classList.add('gaat'); setTimeout(() => { if (a.leeft()) res(i); }, D.settings.anim ? 420 : 30);
  }));
}

/* ---------- 5. de boef op het toneel ---------- */
const BSN = { i: 0, hp: 0, max: 1, stand: 'blij', t: 0 };
function bsBoef(b, hp) {
  let el = $('.bs-boef'); if (!el) { el = document.createElement('div'); el.className = 'bs-boef'; $('.av').appendChild(el); }
  Object.assign(BSN, { b, hp, max: b.hp }); el.style.setProperty('--k', b.kleur); $('.av').dataset.boef = b.id;
  el.innerHTML = `<div class="bs-lijf">${figuur(b.id, 'aanval', '', b.id === 'gum' ? { rest: bsRest() } : {})}</div><div class="bs-bord"><b>${esc(WIE[b.id].name)}</b><span class="bs-hp" role="img"><i></i></span></div>`; bsHp(); move(el, 'inUp', { duration: 480 });
}
const bsRest = () => .3 + .7 * Math.max(0, BSN.hp) / BSN.max;
function bsHp() {
  const el = $('.bs-boef'); if (!el) return; const p = Math.max(0, BSN.hp) / BSN.max; $('.bs-hp i', el).style.width = (p * 100).toFixed(0) + '%'; $('.bs-hp', el).setAttribute('aria-label', `kracht van ${WIE[BSN.b.id].name}: ${Math.ceil(p * 100)} procent`);
  el.style.setProperty('--s', (BSN.b.id === 'gum' ? .4 + .6 * p : .72 + .28 * p).toFixed(2)); if (BSN.b.id === 'gum') AVR.warRest = bsRest();
}
/** Andere stemming voor de boef; na ms terug naar gewoon. */
function bsStand(m, ms) {
  const el = $('.bs-lijf'); if (!el) return; clearTimeout(BSN.t); el.innerHTML = figuur(BSN.b.id, m, '', BSN.b.id === 'gum' ? { rest: bsRest() } : {});
  if (ms) BSN.t = setTimeout(() => { if (el.isConnected) el.innerHTML = figuur(BSN.b.id, BSN.hp / BSN.max < .4 ? 'zweet' : 'boos', '', BSN.b.id === 'gum' ? { rest: bsRest() } : {}); }, ms);
}
/** De spreuk vliegt van het kind naar de boef en raakt. */
async function bsRaak(a, teken, dmg, tekst) {
  const b = $('.bs-boef'), van = $('.av-wie'); if (!b || !van) return; $('#avspel').innerHTML = ''; $('#avknop').innerHTML = '';
  a.reageer(wvMaat(), 'feral', tekst); AVG.tover();
  if (D.settings.anim && motionOK() && b.animate) {
    const p = document.createElement('div'); p.className = 'bs-spreuk ' + (dmg >= 2 ? 'groot' : ''); p.innerHTML = teken; $('.av').appendChild(p); const r = van.getBoundingClientRect(), d = $('.bs-lijf').getBoundingClientRect(), x0 = r.left + r.width / 2, y0 = r.top, x1 = d.left + d.width / 2, y1 = d.top + d.height / 2;
    p.animate([{ translate: `${x0}px ${y0}px`, scale: .3, rotate: '0deg' }, { translate: `${(x0 + x1) / 2}px ${Math.min(y0, y1) - 90}px`, scale: 1.25, rotate: '300deg', offset: .55 }, { translate: `${x1}px ${y1}px`, scale: 1, rotate: '720deg' }], { duration: 620, easing: 'cubic-bezier(.4,.1,.7,1)', fill: 'forwards' }); await a.wacht(600); p.remove();
  }
  BSN.hp = Math.max(0, BSN.hp - dmg); D.av.baas.hp = Math.round(BSN.hp * 2); save(); AVG[dmg >= 2 ? 'donder' : 'boing'](); buzz(dmg >= 2 ? [20, 30, 40] : 22); bsStand('geraakt', 1500); bsHp(); avFx(dmg >= 2 ? 'vuur' : 'vonk', b, dmg >= 2 ? 34 : 18); shake($('.bs-lijf'));
  if (D.settings.anim) { const n = document.createElement('b'); n.className = 'bs-min'; n.textContent = dmg >= 3 ? 'MEGA!' : dmg >= 2 ? 'DUBBEL!' : dmg >= 1 ? 'RAAK!' : 'tik!'; b.appendChild(n); setTimeout(() => n.remove(), 1100); if (dmg >= 2) { const x = $('.av'); x.classList.remove('beef'); void x.offsetWidth; x.classList.add('beef'); } }
  await a.wacht(1050);
}

/* ---------- 6. het gevecht ---------- */
/** Kies een spreuk uit drie kaarten. */
function bsKies(a, l, eerste) {
  a.reageer(wvMaat(), 'wijs', eerste ? (l.some(x => x.dubbel) ? 'Kies je spreuk! Een spreuk die nog een beetje <b>wiebelt</b> slaat dubbel zo hard.' : 'Kies je spreuk! Elke spreuk is iets dat jij hebt geleerd.') : kies(['Welke spreuk nu?', 'Jouw beurt! Kies maar.', 'Laad je hoofd op en kies!', 'Snel, terwijl hij nog duizelig is!']));
  $('#avknop').innerHTML = ''; $('#avspel').innerHTML = `<div class="bs-kaarten n${l.length}">${l.map((x, i) => `<button class="bs-kaart ${x.dubbel ? 'dubbel' : ''}" data-i="${i}"><em>${bsNaam(x.h.key)[1]}</em><b>${bsNaam(x.h.key)[0]}</b><small>${esc(x.h.titel)}</small><i>${x.dubbel ? '⚡⚡ dubbele kracht' : '⚡ gewone kracht'}</i></button>`).join('')}</div>`;
  stagger($$('.bs-kaart'), 'pop', 70);
  return new Promise(res => $$('.bs-kaart').forEach(k => k.onclick = () => { if (!a.leeft()) return; AVG.draai(); buzz(12); res(l[+k.dataset.i]); }));
}
/** De laatste klap: tik de bol vol. Geen klok, je mag er zo lang over doen als je wilt. */
function bsSuper(a) {
  const N = 9; let n = 0; a.reageer('zap', 'feral', '<b>SUPERSPREUK!</b> Alles wat je weet in één bol! Tik, tik, TIK!'); $('#avknop').innerHTML = '';
  $('#avspel').innerHTML = '<button class="bs-bol" aria-label="Tik de bol vol"><i></i><span>TIK!</span></button>'; const b = $('.bs-bol');
  return new Promise(res => b.onclick = () => { if (!a.leeft() || n >= N) return; n++; AVG.goed(n); buzz(10 + n * 2); b.style.setProperty('--g', (n / N).toFixed(2)); avFx('vonk', b, 5 + n * 2); $('span', b).textContent = n < N ? kies(['TIK!', 'MEER!', 'JA!', 'HUP!']) : '✨'; if (n >= N) setTimeout(() => { if (a.leeft()) res(); }, D.settings.anim ? 350 : 20); });
}
const BSHULP = [['mek', 'feral', 'Ik neem een hap uit hem! Mmm. Smaakt naar… schoolspullen.'], ['blik', 'trots', 'Ik prik hem! Met mijn potlood! Heel voorzichtig!'], ['zap', 'feral', 'Deze doen we samen. Ik rij over zijn teen!'], ['knip', 'lach', 'Klik klak! Eén klein knipje erbij van mij.'], ['koko', 'zeker', 'Hier, dushi. Een lepel hete soep. Voor hém, niet voor jou.']];
function bsGevecht(i) {
  const b = BSB[i], S = D.av.baas, weer = bsWin(i) > 0, verder = S.nu === i + 1 && S.hp > 0, gum = b.id === 'gum';
  return avScene(`⚔️ ${b.kamer}`, async a => {
    a.decor('kasteel'); bsBoef(b, verder ? Math.min(b.hp, S.hp / 2) : b.hp); if (!verder) { S.nu = i + 1; S.hp = b.hp * 2; save(); }
    const gehad = [], niv = {}, gebruikt = {}; let ronde = 0, reeks = 0, vorig = '', goed = 0, fase = Math.ceil(3 * BSN.hp / b.hp);
    if (verder) await a.zeg(b.id, 'zweet', 'Daar ben je weer! Ik was net een beetje bijgekomen. Een heel klein beetje.');
    else if (weer) await a.zeg(b.id, 'aanval', gum ? BSSMOES[(bsWin(i) - 1) % BSSMOES.length] : b.weer, { geluid: 'trom' });
    else for (const [w, m, t] of b.op) { if (w === b.id) bsStand(m); await a.zeg(w, m, t, m === 'aanval' ? { geluid: 'trom', schud: gum ? 1 : 0 } : {}); }
    bsStand('boos');
    while (BSN.hp > 0) {
      const k = await bsKies(a, bsDrie(vorig), !ronde), h = k.h, sp = bsNaam(h.key); vorig = h.id; a.key = h.key; a.hid = h.id;
      const nv = niv[h.id] = niv[h.id] || Math.max(1, Math.min(4, (avSt(h.id).niv || 2) - (k.dubbel ? 1 : 0))), q = bsVraag(h, nv, gehad);
      bsStand('blij'); const r = await a.vraag(q); ronde++; gebruikt[sp[0]] = (gebruikt[sp[0]] || 0) + 1; let dmg = .5;
      if (r.eerste) { goed++; reeks++; dmg = (k.dubbel ? 2 : 1) + (reeks % 3 === 0 ? 1 : 0); niv[h.id] = Math.min(4, nv + 1); bsBeter(q, h.key); } else { reeks = 0; if (r.ok) dmg = 1; else niv[h.id] = Math.max(1, nv - 1); }
      if (ronde > 11) dmg = Math.max(dmg, 2);
      if (r.ok) await bsRaak(a, sp[1], dmg, dmg >= 3 ? `Drie op een rij! <b>MEGA-${sp[0].toUpperCase()}!</b>` : r.eerste ? `<b>${sp[0].toUpperCase()}!</b>` : `Eerst nadenken, dan <b>${sp[0].toLowerCase()}</b>. Zo doen de groten het!`);
      else { const u = kies(BSHULP); await bsRaak(a, '💫', dmg, 'Samen gekraakt telt óók! Zet hem op, iedereen!'); if (BSN.hp > 0) await a.zeg(...u); }
      if (BSN.hp <= 0) break;
      const f2 = Math.ceil(3 * BSN.hp / b.hp);
      if (gum && f2 < fase) { fase = f2; bsStand('schrik', 2600); await a.zeg('gum', f2 === 2 ? 'schrik' : 'sip', f2 === 2 ? 'Wacht. Waarom wordt de kamer groter? O nee. IK word kleiner! Dat was mijn GROTE helft!' : 'Ik ben nog steeds eng, hoor. Kijk maar. <small>Boe.</small> …Hoorde je dat? Het kwam uit mijn tenen.', { geluid: 'draai' }); }
      else if (ronde % 3 === 2) { bsStand('aanval'); a.toon(''); await a.zeg(b.id, 'aanval', b.aanval, { geluid: 'trom', schud: 1 }); await a.tikweg(kies(['mek', 'blik']), 'schrik', b.doe, b.teken, gum ? 8 : 6, b.geluid, b.fx); await a.zeg(wvMaat(), 'lach', kies(['Alles weg! Dat was zijn beste aanval. Zielig eigenlijk.', 'Ha! Niks geraakt. Alleen mijn waardigheid.', 'Mooi weggetikt! Nu zijn wij weer.'])); }
      else if (Math.random() < .55) await a.zeg(b.id, 'geraakt', b.plaag[ronde % b.plaag.length]);
    }
    // de laatste klap
    BSN.hp = .01; bsHp(); BSN.hp = 0; bsStand('zweet'); await bsSuper(a); await bsRaak(a, '🌟', 3, '<b>BOEEEEM!</b>'); avFx('feest', null, 120); AVG.feest(); bsStand('verlies');
    await a.zeg('mek', 'wow', BSVAL[b.id][0]);
    if (gum) await bsGumSlot(a, weer); else { bsStand('vriend'); await a.zeg(b.id, 'vriend', BSVAL[b.id][1] ? kies(['Oké. Jullie zijn eigenlijk best… aardig.', 'Mag ik bij jullie horen? Ik neem mezelf mee.', 'Is het nu klaar? Mooi. Ik was heel moe van het boos zijn.']) : ''); await a.zeg('zap', 'hart', BSVAL[b.id][1]); }
    // klaar
    S[b.id] = Math.min(9999, bsWin(i) + 1); S.nu = 0; S.hp = 0; if (gum) S.gewonnen = (S.gewonnen || 0) + 1; const winst = (AVR.sterren || 0) + (weer ? 5 : gum ? 40 : 15); AVR.sterren = 0; addStars(winst); D.counters.games++; save(); checkBadges(); AVR.warRest = null;
    const top = Object.entries(gebruikt).sort((x, y) => y[1] - x[1])[0]; const bb = $('.bs-boef'); if (bb) bb.remove(); delete $('.av').dataset.boef;
    $('#avspel').innerHTML = `<div class="av-klaar bs-klaar"><div class="av-lint">${gum ? 'Het kasteel is van jou!' : weer ? 'Weer gewonnen!' : 'Deur veroverd!'}</div><div class="bs-vriend">${figuur(b.id, 'vriend', '', gum ? { rest: .45 } : {})}</div><h2>${esc(WIE[b.id].name)} ${gum ? 'geeft zich over. Voor vandaag.' : 'is nu je vriend'}</h2><p class="av-kan">${goed ? `✓ ${goed}× in één keer raak` : '✓ Volgehouden tot het einde'}${top ? ` · meest gebruikt: ${top[0]}` : ''}</p><p class="av-winst">+${winst} ⭐</p></div>`; move($('.av-klaar'), 'pop');
    const nw = bsNieuw(); await a.kies('mek', 'dans', nw >= 0 ? 'Ik hoor alweer een <b>nieuwe deur</b> piepen…' : gum ? 'Wij hebben gewonnen van een BARON! Vertel dat maar eens aan tafel.' : 'Knap gedaan! Als je iets nieuws leert, gaat er weer een deur open.', [['🏰 Terug naar het kasteel', null]]);
  }, openBaas);
}
/** Het einde bij de Baron: niet uitlachen, maar hem een plekje geven. */
async function bsGumSlot(a, weer) {
  if (weer) { await a.zeg('gum', 'sip', kies(['Alwéér. Jullie worden steeds slimmer. Dat is héél vervelend. …Kom je morgen weer?', 'Goed. Jij wint. Maar mijn mantel is nog steeds mooier.', 'Ik gum deze nederlaag gewoon uit. *veeg veeg* …Hij blijft staan. Alles blijft bij jou altijd staan.'])); return; }
  await a.zeg('gum', 'sip', 'Nou. Dat was het dan. Lach maar. Iedereen lacht altijd.'); await a.zeg('zap', 'troost', 'Wij lachen niet, Baron. Waarom gum je eigenlijk alles uit?');
  await a.zeg('gum', 'sip', 'Omdat… iedereen op papier staat. Tekeningen. Namen. Verhaaltjes. En ík? Mij gebruiken ze alleen als er iets <b>fout</b> is.');
  await a.kies('mek', 'denk', 'O. Dat is eigenlijk best verdrietig. Wat doen we?', [['🎨 Hem een tekening geven', null, ['gum', 'schrik', 'Ben ik dat? Met een lach? En… vrienden erbij? Deze gum ik NIET uit.']], ['🍪 Hem een koekje geven', null, ['gum', 'schrik', 'Voor mij? Zonder dat ik het gestolen heb? Hij smaakt meteen heel anders.']], ['🎲 Vragen of hij meespeelt', null, ['gum', 'schrik', 'Meespelen? Ik? Met jullie? Ik… moet even in mijn agenda kijken. Hij is leeg.']]]);
  bsStand('vriend'); await a.zeg('gum', 'hart', 'Ik huil niet. Er zit een kruimel in mijn oog. Van mezelf.', { fx: 'feest' }); await a.zeg('gum', 'zeker', 'Maar morgen ben ik weer slecht, hoor! Om… drie uur. Niet te laat komen.'); await a.zeg('blik', 'trots', 'Ik wist het de hele tijd al. Achter jou staan was mijn plan.');
}
