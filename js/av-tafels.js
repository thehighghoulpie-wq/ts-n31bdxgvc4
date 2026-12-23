'use strict';
/* =====================================================================
   Avonturen: tafels (ta1-ta3) en delen (de1-de3)
   Elke vraag heeft q.som: tools/check-av.js rekent het antwoord los na.
   ===================================================================== */
const avS = t => `<div class="av-som">${t}</div>`;
/** Meer vakjes onder elkaar: rijen = [[tekst ervoor, antwoord, tekst erna], ...] */
const avNN = (t, rijen, o = {}) => ({ t, k: 'vak', vak: rijen.map(([v, a, n], i) => ({ v, n, l: String(a).length + 1, nl: i > 0 })), a: rijen.map(r => r[1]), ...o });
const taF = q => q.ab || [4, 6];

/* ---------- de gebouwen die je verdient ---------- */
wding('fabriek', k => `<path d="M8 94V52L30 36V52L52 36V52L74 36V94Z" fill="${k('#F2A65A')}"/><rect x="70" y="14" width="15" height="80" rx="3" fill="${k('#C8553D')}"/><circle cx="80" cy="6" r="7" fill="#fff" opacity=".9"/><circle cx="91" cy="-3" r="5" fill="#fff" opacity=".7"/>${[15, 36, 55].map(x => `<rect x="${x}" y="62" width="12" height="13" rx="3" fill="${k('#FFF2B8')}"/>`).join('')}<path d="M14 90q9-12 18 0ZM38 90q9-12 18 0Z" fill="${k('#E9C46A')}" stroke="${k('#A86B1E')}" stroke-width="2"/>`);
wding('muur', k => `<rect x="8" y="26" width="84" height="68" rx="5" fill="${k('#6C4CF0')}"/>${[0, 1, 2, 3].map(y => [0, 1, 2, 3, 4].map(x => `<rect x="${13 + x * 15.4}" y="${31 + y * 15.4}" width="12.6" height="12.6" rx="3" fill="${k(['#FFD166', '#7CE0C3', '#FF9CC1', '#8FD0FF'][(x + y) % 4])}"/>`).join('')).join('')}<path d="M8 26L50 6L92 26Z" fill="${k('#4B34C4')}"/>`);
wding('koek', k => `<rect x="46" y="60" width="9" height="34" fill="${k('#8A5A3C')}"/><circle cx="50" cy="42" r="37" fill="${k('#DDA15E')}"/><circle cx="50" cy="42" r="37" fill="none" stroke="${k('#B87333')}" stroke-width="4"/>${[[34, 28], [58, 22], [70, 44], [46, 48], [28, 52], [58, 64]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="5.4" fill="${k('#5B3420')}"/>`).join('')}`);
wding('wortel', k => `<path d="M50 94L26 38Q50 24 74 38Z" fill="${k('#F68B1F')}"/><path d="M36 54h14M46 68h14M42 80h8" stroke="${k('#C96A0A')}" stroke-width="3" stroke-linecap="round"/><path d="M50 34Q26 22 32 4Q46 10 50 28Q48 6 56-2Q66 12 54 28Q66 8 78 12Q74 30 50 34Z" fill="${k('#3FAE6B')}"/>`);
wding('boot', k => `<path d="M8 66H92L78 92H22Z" fill="${k('#D8396F')}"/><path d="M12 72H88" stroke="#fff" stroke-width="4"/><rect x="47" y="8" width="6" height="58" fill="${k('#8A5A3C')}"/><path d="M56 12Q88 34 86 60H56Z" fill="${k('#FFF6DC')}"/><path d="M44 20Q18 40 18 60H44Z" fill="${k('#8FD0FF')}"/>`);
wding('post', k => `<rect x="22" y="22" width="56" height="54" rx="12" fill="${k('#E0457B')}"/><rect x="44" y="74" width="12" height="20" fill="${k('#8A5A3C')}"/><rect x="31" y="36" width="38" height="7" rx="3" fill="${k('#5B1431')}"/><rect x="36" y="28" width="28" height="15" rx="2" fill="#fff"/><path d="M36 28l14 9 14-9" stroke="#B9AAF0" stroke-width="2.4" fill="none"/><path d="M78 34V16h14v10H81" fill="${k('#FFC93C')}"/>`);

/* ---------- de fouten, en drie manieren om ze uit te leggen ---------- */
avMis({
  'ta-plus': { ouder: 'Telt de twee getallen op in plaats van keer te doen (4 × 6 = 10).', tip: 'Leg 4 bordjes neer met 6 druiven op elk. Vraag: "Zijn dat samen 10 druiven?"', uit: [
    q => { const [a, b] = taF(q); return { w: 'koko', m: 'lach', t: `Aha! Jij deed ${a} <b>plus</b> ${b}. Maar er staat <b>keer</b>. Dat betekent: ${a} hele rijen, en in élke rij zitten er ${b}. Kijk hoeveel dat er zijn!`, vis: a <= 10 && b <= 10 ? avVeldVis(a, b) : avVeldVis(4, 6) }; },
    () => ({ w: 'mek', m: 'wow', t: '3 zakken met 5 chipjes. Is dat 8 chipjes? Nee joh! Dan maak je zak 1 open: 5. Zak 2: wéér 5. Zak 3: wéér 5. Ik word blij van keer.', vis: avGroepen(3, 5, 3, '🍪') }),
    q => { const [a, b] = taF(q); return { w: 'zap', m: 'idee', t: `Zeg het teken × eens als <b>"groepjes van"</b>. ${a} groepjes van ${b}. Nu hoor je dat het veel meer is dan ${a} en ${b} bij elkaar.`, vis: avS(`${a} <small>groepjes van</small> ${b}`) }; }] },
  'ta-rij': { ouder: 'Telt bij de tafels één rij te veel of te weinig.', tip: 'Laat bij het springen de vingers meetellen: elke sprong is één vinger.', uit: [
    q => { const [a, b] = taF(q); return { w: 'zap', m: 'idee', t: `Superdichtbij! Je hebt één rij te veel of te weinig. Steek bij elke sprong van ${b} <b>één vinger</b> op. Stop bij ${a} vingers.`, vis: a <= 10 && b <= 10 ? avVeldVis(a, b) : '' }; },
    () => ({ w: 'blik', m: 'oeps', t: 'Dat had ik ook! Ik begin altijd met tellen <b>vóór</b> de eerste sprong. De eerste rij is <b>1 keer</b>. Niet nul keer.', vis: avRij(avKol(avVeldVis(1, 6), '1 × 6'), avKol(avVeldVis(2, 6), '2 × 6')) }),
    q => { const [a, b] = taF(q); return { w: 'knal', m: 'denk', t: `Controleer het met een buursom. Weet je 5 × ${b}? Loop vandaar rij voor rij naar ${a} × ${b}. Elke rij is er <b>${b}</b> bij of af.`, vis: avS(`5 × ${b} → ${a} × ${b}`) }; }] },
  'ta-cijfer': { ouder: 'Draait de cijfers van een antwoord om (45 en 54).', tip: 'Laat het antwoord hardop zeggen: "vierenvijftig". Vraag dan: "Hoeveel tientallen hoor je?"', uit: [
    q => ({ w: 'slijm', m: 'wijs', t: 'Je hebt de goede cijfers… maar ze staan… <b>achterstevoren</b>. In het Nederlands zeggen we eerst het laatste cijfer. Dat is… verwarrend.', vis: avS('vier-en-vijftig = <b>5</b>4') }),
    () => ({ w: 'zap', m: 'idee', t: 'Check of het kan! 6 × 9 moet een beetje <b>minder</b> zijn dan 6 × 10. Dus vlak onder de 60. Klopt jouw getal daarmee?', vis: avS('6 × 10 = 60') }),
    () => ({ w: 'mek', m: 'war', t: 'Vijfenveertig, vierenvijftig… Mijn tong ligt in de knoop. Ik schrijf eerst de <b>tientallen</b> op. Dat is het stuk met "tig".', vis: avS('…en<b>veertig</b> → <b>4</b>…') })] },
  'ta-half': { ouder: 'Knipt een keersom goed in tweeën, maar vergeet het tweede stuk.', tip: 'Schrijf bij het splitsen twee pijltjes onder het getal. Pas klaar als er bij allebei iets staat.', uit: [
    q => { const [a, b] = taF(q), c = b > 10 ? Math.floor(b / 10) * 10 : 5; return { w: 'zap', m: 'oeps', t: 'Goed geknipt! Maar er ligt nog een stuk op de grond. Reken <b>allebei</b> de stukken uit en doe ze samen.', vis: b > c ? avVlak(a, [c, b - c]) : '' }; },
    () => ({ w: 'mek', m: 'sip', t: 'Als je mijn boterham doormidden snijdt en me maar één helft geeft, dan mis ik iets. De som mist ook iets! Waar is de <b>andere helft</b>?', vis: avVeldVis(3, 7, { knip: 5 }) }),
    () => ({ w: 'knal', m: 'idee', t: 'Ik zet altijd twee streepjes klaar. Eén voor elk stuk. Pas als ze <b>allebei</b> vol zijn, tel ik op.', vis: avS('6 × 14<br><small>6 × 10 = __ &nbsp; 6 × 4 = __</small>') })] },
  'ta-tien': { ouder: 'Haalt bij de truc van 9 er maar 1 af in plaats van een hele rij.', tip: 'Leg 10 rijtjes van 4 knopen neer en haal er samen één rijtje af. Hoeveel knopen pak je dan weg?', uit: [
    q => { const b = taF(q).find(x => x !== 9) || 9; return { w: 'zap', m: 'denk', t: `Goed idee, via 10! Maar je haalt niet 1 weg. Je haalt een hele <b>rij</b> weg. En in een rij zitten er ${b}.`, vis: avVeldVis(10, Math.min(10, b), { rij: 9 }) }; },
    () => ({ w: 'koko', m: 'lach', t: 'Tien platen met 6 pastechi\'s. Eén plaat valt op de grond. Ben ik dan 1 pastechi kwijt? Nee man! <b>Zes</b>!', vis: avVeldVis(10, 6, { rij: 9 }) }),
    q => { const b = taF(q).find(x => x !== 9) || 9; return { w: 'knal', m: 'idee', t: `Zeg het zo: "Tien keer ${b}, min één keer ${b}." Dan hoor je vanzelf wat eraf gaat.`, vis: avS(`10 × ${b} − <b>1 × ${b}</b>`) }; }] },
  'ta-nul': { ouder: 'Vergeet een nul bij sommen als 60 × 7, of zet er een te veel.', tip: 'Vraag: "Hoeveel briefjes van 100 zijn het?" 6 × 7 briefjes van 100 is 42 briefjes van 100.', uit: [
    q => ({ w: 'knal', m: 'idee', t: 'De cijfers kloppen! Alleen de <b>nullen</b> zijn zoek of er is er een te veel. Tel de nullen in de vraag. Zoveel zet je er ook in het antwoord achter.', vis: avS('4 × 2 = 8<br>4 × 2<b>0</b> = 8<b>0</b><br>4 × 2<b>00</b> = 8<b>00</b>') }),
    () => ({ w: 'koko', m: 'idee', t: 'Doe alsof het briefjes van 100 zijn. 3 × 2 <b>briefjes</b> is 6 briefjes. En 6 briefjes van 100, dat is 600 euro. Rijk!', vis: avBlokVis('h', [6], { kaal: 1 }) }),
    () => ({ w: 'blik', m: 'denk', t: 'Schat eerst! 7 kinderen krijgen elk 60 snoepjes. Dat zijn er toch véél meer dan 42? Een nul weglaten is <b>tien keer</b> te weinig snoep.', vis: avS('42 of 420?') })] },
  'de-keer': { ouder: 'Doet keer of min in plaats van delen.', tip: 'Zeg: "We beginnen met de hele berg. Wordt een stapeltje groter of kleiner dan de berg?"', uit: [
    q => ({ w: 'blik', m: 'denk', t: 'Hm. Je begint met een <b>berg</b> en je deelt hem uit. Dan krijgt iedereen een <b>kleiner</b> stapeltje. Is jouw getal kleiner dan de berg?', vis: avGroepen(3, 4, 0, '🥕') }),
    () => ({ w: 'zap', m: 'idee', t: 'De dubbele punt <b>:</b> zegt: "Verdeel eerlijk." 12 : 3 betekent: 12 dingen, 3 bakjes. Hoeveel in elk bakje?', vis: avS('12 <small>verdeeld over</small> 3') }),
    () => ({ w: 'mek', m: 'lach', t: 'Delen is keer, maar dan achteruit! Bij 12 : 3 denk ik: 3 keer <b>wat</b> is 12? Dan zoek ik in de tafel van 3.', vis: avS('3 × ? = 12') })] },
  'de-tafel': { ouder: 'Zit bij een deelsom één tafelstap ernaast.', tip: 'Laat het antwoord terugrekenen: "Jij zegt 24 : 6 = 5. Hoeveel is 5 × 6 dan?"', uit: [
    q => { const [a, b] = taF(q); return { w: 'zap', m: 'idee', t: `Reken eens terug! Doe jouw antwoord <b>keer ${b}</b>. Kom je precies op ${a} uit? Zo weet je het zeker.`, vis: avS(`? × ${b} = ${a}`) }; },
    q => { const [a, b] = taF(q); return { w: 'knal', m: 'denk', t: `Loop de tafel van ${b} af: ${b}, ${2 * b}, ${3 * b}… Steek bij elk getal een vinger op. Stop bij ${a}. Hoeveel vingers?`, vis: avS(`${b} · ${2 * b} · ${3 * b} · …`) }; },
    () => ({ w: 'blik', m: 'trots', t: 'Riddertruc: begin bij <b>5 keer</b> of <b>10 keer</b>. Dat weet ik altijd. Daarna loop ik een stapje verder of terug.', vis: avS('5 × 6 = 30 → 6 × 6 = 36') })] },
  'de-rest': { ouder: 'Vergeet de rest, of de rest is te groot.', tip: 'Verdeel samen 13 druiven over 4 mensen. "Kan iedereen er nog één krijgen? Nee? Dan is dat de rest."', uit: [
    q => { const [a, b] = taF(q); return { w: 'mek', m: 'schrik', t: `Wacht! En <b>mijn restje</b>? Eerst zoek je het grootste getal uit de tafel van ${b} dat nog past in ${a}. Wat er dan overblijft, is de rest. Voor mij.`, vis: avS(`${a} − ? × ${b} = 🍪`) }; },
    q => { const b = taF(q)[1]; return { w: 'zap', m: 'denk', t: `De rest is altijd <b>kleiner</b> dan ${b}. Heb je er nog ${b} of meer over? Dan kan iedereen er nog eentje krijgen!`, vis: avGroepen(3, 4, 3, '🍪') }; },
    () => ({ w: 'koko', m: 'idee', t: 'Ik doe 17 kokosnoten in kratten van 5. Drie kratten vol, dat is 15. Van 15 naar 17 is 2. Dus: 3 kratten, <b>rest 2</b>.', vis: avRij(avGroepen(3, 5, 3, '🥥'), '+ 🥥🥥') })] },
  'de-boot': { ouder: 'Vergeet dat de mensen in de rest ook mee moeten (naar boven afronden).', tip: 'Speel het na: 9 knuffels, 4 per auto. "Mag die ene knuffel alleen achterblijven?"', uit: [
    () => ({ w: 'koko', m: 'schrik', t: 'En de kinderen die over zijn? Die staan nog op de <b>kade</b> te zwaaien! Die willen ook mee. Dus…?', vis: avRij('<span class="brem">⛵⛵⛵</span>', '<span class="brem">🧒🧒</span>') }),
    () => ({ w: 'zap', m: 'idee', t: 'Bij een verhaaltje kijk je wat je met de <b>rest</b> moet. Mensen mogen niet blijven staan. Dan heb je een extra boot nodig, ook al is die niet vol.', vis: '' }),
    () => ({ w: 'mek', m: 'sip', t: 'Ik was een keer de rest. Ik stond helemaal alleen op het schoolplein. Er had nog <b>één auto</b> bij gemoeten.', vis: avFig('mek', 'sip', 'brmek') })] },
  'de-hap': { ouder: 'Neemt goede happen bij een grote deelsom, maar telt ze niet goed bij elkaar.', tip: 'Schrijf naast elke hap hoeveel keer het was: 10 keer, 4 keer. Tel die kolom op.', uit: [
    q => { const [a, b] = taF(q); return { w: 'slijm', m: 'denk', t: `Schrijf bij elke hap… hoeveel <b>keer</b> ${b} het was. Eerst 10 keer. En dan de rest. Tel die… keren… bij elkaar.`, vis: avS(`${a}<br><small>10 × ${b} = ${10 * b} &nbsp;…en dan nog ${a - 10 * b > 0 ? a - 10 * b : '?'}</small>`) }; },
    () => ({ w: 'mek', m: 'lach', t: 'Happen tellen is mijn vak. Grote hap: 10 keer. Kleine hap: 4 keer. Samen 14 keer gehapt. En een buikje.', vis: avSprongVis([0, 60, 84], { lab: ['10 × 6', '4 × 6'] }) }),
    q => { const [a, b] = taF(q); return { w: 'zap', m: 'idee', t: `Reken terug: jouw antwoord <b>keer ${b}</b>. Is dat ${a}? Te weinig? Dan mis je nog een hapje.`, vis: avS(`? × ${b} = ${a}`) }; }] }
});

/* ---------- hulp voor de vragen ---------- */
const taOm = n => n > 10 && n % 10 ? +String(n).split('').reverse().join('') : null;
const taM = (a, b) => avM(a * b, [[a + b, 'ta-plus'], [taOm(a * b), 'ta-cijfer'], [a * b + a, 'ta-rij'], [a * b - a, 'ta-rij'], [a * b + b, 'ta-rij'], [a * b - b, 'ta-rij'], [a === 9 ? 10 * b - 1 : b === 9 ? 10 * a - 1 : null, 'ta-tien'], [a * 5, 'ta-half']]);
const taRij = (a, b) => Array.from({ length: a }, (_, i) => (i + 1) * b).join(', ');
const taStap = (a, b) => b > 5 && b < 10 && a <= 10 ? [[`Ik knip de ${b} in <b>5</b> en <b>${b - 5}</b>. Dan heb ik twee makkelijke sommen.`, avVeldVis(a, b, { knip: 5 })], [`${a} × 5 = <b>${a * 5}</b>. En ${a} × ${b - 5} = <b>${a * (b - 5)}</b>.`, avVlak(a, [5, b - 5])], [`Samen: ${a * 5} + ${a * (b - 5)} = <b>${a * b}</b>.`]] : [[`${a} rijen van ${b}. Ik spring met sprongen van ${b}.`, a <= 10 && b <= 10 ? avVeldVis(a, b) : ''], [`${taRij(a, b)}. Dat zijn ${a} sprongen. Dus <b>${a * b}</b>.`]];
const taSplit = (a, b) => { const t = Math.floor(b / 10) * 10, e = b % 10; return [[`${b} is <b>${t}</b> en <b>${e}</b>.`, avVlak(a, [t, e])], [`${a} × ${t} = <b>${a * t}</b>. En ${a} × ${e} = <b>${a * e}</b>.`], [`${a * t} + ${a * e} = <b>${a * b}</b>.`]]; };
const TAVERH = [(a, b) => [`Tio Koko bakt ${a} platen met op elke plaat ${b} pastechi's. Hoeveel pastechi's zijn dat?`, 'koko'], (a, b) => [`Zap rijdt ${a} rondjes. Elk rondje heeft ${b} bochten. Hoeveel bochten neemt Zap?`, 'zap'], (a, b) => [`Knip heeft ${a} jassen genaaid. Op elke jas zitten ${b} knopen. Hoeveel knopen zijn dat?`, 'knip'], (a, b) => [`Er staan ${a} tafels. Aan elke tafel zitten ${b} kinderen. Hoeveel kinderen zijn er?`, 'slijm'], (a, b) => [`Mek eet ${a} dagen lang elke dag ${b} appels. Hoeveel appels zijn dat?`, 'mek'], (a, b) => [`Blik heeft ${a} rijen met ${b} medailles van karton. Hoeveel medailles heeft Blik?`, 'blik']];

/* =====================================================================
   TAFELS 1. De pastechi-fabriek: keer = rijen van even veel
   ===================================================================== */
const TAH1 = {
  id: 'ta1', titel: 'De pastechi-fabriek', ico: '🥟', kan: 'Snappen wat keer betekent: rijen van even veel.', decor: 'keuken', prijs: 'fabriek', prijsnaam: 'De pastechi-fabriek',
  async verhaal(a) {
    a.figuren(['koko', 'blij'], ['mek', 'wow']);
    await a.zeg('koko', 'blij', 'Bon dia! Welkom in mijn <b>pastechi-fabriek</b>. Een pastechi is een knapperig gebakken flapje met lekkers erin. Vandaag is er een groot feest!');
    await a.zeg('koko', 'trots', 'Er moeten 7 volle platen naar het feest. Op elke plaat liggen er 8. Blik, tel jij even hoeveel dat zijn?', { toon: avVeldVis(7, 8, { kaal: 1 }) });
    a.figuren(['blik', 'zeker'], ['mek', 'denk']);
    await a.zeg('blik', 'zeker', 'Makkie. Eén. Twee. Drie. Vier. Vijf…');
    await a.zeg('mek', 'feral', '*HAP*', { geluid: 'hap', fx: 'kruim', fxn: 30 });
    await a.zeg('blik', 'boos', 'Mek! Nu moet ik opnieuw! Eén. Twee. Drie…');
    await a.zeg('mek', 'lach', '*HAP* Sorry. Hij keek naar me.', { geluid: 'hap', fx: 'kruim', fxn: 30 });
    await a.zeg('koko', 'zweet', 'Zo zijn we volgende week nog bezig! We moeten sneller tellen dan Mek kan happen. Help jij?', { toon: '' });
  },
  async ontdek(a) {
    await a.doe('veld', { em: '🥟', maxR: 6, maxK: 8, uit: 0, wie: 'koko', vraag: 'Dit is een bakplaat. Sleep aan de paarse knop. Maak <b>3 rijen</b> met in elke rij <b>4</b> pastechi\'s.', goed: u => u.r === 3 && u.k === 4 ? true : u.r === 4 && u.k === 3 ? ['koko', 'lach', 'Bijna! Dit zijn 4 rijen van 3. Een rij ligt <b>plat</b>, van links naar rechts.'] : ['koko', 'denk', `Nu heb je ${u.r} ${u.r === 1 ? 'rij' : 'rijen'} van ${u.k}. Ik wil 3 rijen van 4.`] });
    await a.zeg('koko', 'wow', 'Mooi! 4 en 4 en 4. Dat zijn er 12. Ik hoef ze niet één voor één te tellen!', { toon: avRij(avVeldVis(3, 4), '4 + 4 + 4') });
    await a.doe('veld', { em: '🥟', maxR: 6, maxK: 8, r: 3, k: 4, wie: 'mek', m: 'denk', vraag: 'Draai hem eens om! Maak <b>4 rijen</b> van <b>3</b>. Zijn het er dan meer? Ik hoop het.', goed: u => u.r === 4 && u.k === 3 ? true : ['mek', 'denk', '4 rijen naar beneden. En 3 in elke rij.'] });
    await a.kies('mek', 'denk', 'En? Zijn 4 rijen van 3 er <b>meer</b> dan 3 rijen van 4?', [['Nee, het zijn er evenveel.', true, ['mek', 'sip', 'Echt? Nog steeds 12? Je draait de plaat om en er komt niks bij? Wat een oneerlijke wereld.']], ['Ja, 4 rijen is meer.', false, ['koko', 'lach', 'Er liggen meer rijen, maar in elke rij liggen er minder. Tel ze maar eens na!']]]);
    await a.doe('veld', { em: '🥟', maxR: 6, maxK: 8, uit: 1, wie: 'koko', m: 'idee', vraag: 'Nu mag jij kiezen. Maak een plaat met precies <b>20</b> pastechi\'s. Hoe je dat doet, maakt mij niet uit!', goed: u => u.r * u.k === 20 ? true : ['koko', 'denk', `Nu zijn het er ${u.r * u.k}. Trek de plaat groter of kleiner tot er 20 staat.`] });
  },
  async kijk(a) {
    await a.zeg('koko', 'blij', 'Kijk hoe ik 5 rijen van 6 tel. Ik tel niet tot 6 en dan weer verder. Ik spring met een <b>hele rij</b> tegelijk.', { toon: avVeldVis(5, 6, { rij: 0 }) });
    await a.zeg('koko', 'idee', 'Eén rij: 6. Twee rijen: 12. Drie rijen: 18…', { toon: avVeldVis(5, 6, { rij: 2 }), geluid: 'plop' });
    await a.zeg('koko', 'trots', 'Vier rijen: 24. Vijf rijen: <b>30</b>! Dat schrijf ik zo op: <b>5 × 6 = 30</b>. Vijf <b>keer</b> zes.', { toon: avRij(avVeldVis(5, 6, { rij: 4 }), avS('5 × 6 = 30')), geluid: 'plop' });
    await a.kies('blik', 'zeker', '5 en 6, dat is samen toch 11? Dus 5 × 6 is 11!', [['Nee. Het zijn 5 rijen, en in elke rij zitten er 6.', true, ['blik', 'oeps', 'Ohhh. Dus ik had de tweede tot en met de vijfde rij gewoon… vergeten. Oeps. Dat zijn véél pastechi\'s.']], ['Ja, dat klopt.', false, ['mek', 'schrik', 'Elf? Dan ben ik er 19 kwijt! Kijk nog eens naar de plaat.']]]);
  },
  async samen(a) {
    await a.vraag(avNN('We doen 4 rijen van 7. Spring rij voor rij!', [['1 rij:', 7], ['2 rijen:', 14], ['4 rijen:', 28]], { w: 'koko', ab: [4, 7], vis: avVeldVis(4, 7), mis: g => g[1] === 9 ? 'ta-plus' : 'ta-rij', waarom: '4 × 7 = 28.' }));
    await a.vraag(avKT('Welke som hoort bij deze plaat?', '3 × 8', [['3 + 8', 'ta-plus'], ['8 × 8', 'ta-rij'], ['4 × 8', 'ta-rij']], { w: 'koko', ab: [3, 8], vis: avVeldVis(3, 8, { kaal: 1 }), waarom: 'Het zijn 3 rijen van 8.' }));
    await a.vraag(avN('Nu zonder plaatje. Denk aan de rijen in je hoofd!', 30, { w: 'koko', ab: [6, 5], v: '6 × 5 =', mis: taM(6, 5), waarom: '5, 10, 15, 20, 25, 30!', stappen: taStap(6, 5) }));
    a.figuren(['koko', 'trots'], ['mek', 'wow']);
    await a.doe('veld', { em: '🥟', maxR: 8, maxK: 8, uit: 0, wie: 'koko', m: 'trots', vraag: 'En nu de grote bestelling! Maak <b>7 rijen</b> van <b>8</b>. Snel, voor Mek hapt!', goed: u => u.r === 7 && u.k === 8 ? true : ['koko', 'zweet', `Dit zijn er ${u.r} van ${u.k}. We hebben 7 rijen van 8 nodig!`] });
    await a.zeg('koko', 'feral', '7 × 8 is <b>56</b>! In één keer geteld! Inpakken en wegwezen!', { geluid: 'trom', fx: 'vonk', fxn: 40 });
    await a.zeg('mek', 'dans', 'Zesenvijftig?! Eh… ik tel er 55. *slik* Raar hè?', { geluid: 'hap' });
  },
  gen(niv) {
    if (niv <= 1) { const a = rnd(2, 6), b = kies([2, 3, 4, 5, 6]), v = kies([0, 1]); if (v) return avKT('Welke keersom hoort bij deze plaat?', `${a} × ${b}`, [[`${a} + ${b}`, 'ta-plus'], [`${a + 1} × ${b}`, 'ta-rij'], [`${a} × ${b + 1}`, 'ta-rij']], { ab: [a, b], w: 'koko', vis: avVeldVis(a, b, { kaal: 1 }), som: `'${a} × ${b}'`, waarom: `${a} rijen van ${b}.`, stappen: [[`Tel eerst de <b>rijen</b>: ${a}.`, avVeldVis(a, b, { kaal: 1 })], [`In elke rij zitten er <b>${b}</b>. Dus ${a} × ${b}.`]] }); return avN(`Hoeveel pastechi's liggen er op de plaat?`, a * b, { ab: [a, b], w: 'koko', v: `${a} × ${b} =`, vis: avVeldVis(a, b), som: `${a}*${b}`, mis: taM(a, b), stappen: taStap(a, b), waarom: `${taRij(a, b)}.` }); }
    if (niv === 2) { const a = rnd(2, 10), b = kies([2, 3, 4, 5, 6, 10]); return avN('Spring met hele rijen tegelijk!', a * b, { ab: [a, b], w: 'koko', v: `${a} × ${b} =`, som: `${a}*${b}`, mis: taM(a, b), stappen: taStap(a, b), waarom: `${a} rijen van ${b}.` }); }
    if (niv === 3) { const a = rnd(3, 9), b = rnd(3, 8), [t, w] = kies(TAVERH)(a, b); return avN(t, a * b, { ab: [a, b], w, som: `${a}*${b}`, mis: taM(a, b), stappen: taStap(a, b), waarom: `${a} × ${b} = ${a * b}.` }); }
    const a = rnd(3, 9), b = rnd(4, 9);
    if (Math.random() < .5) return avN('Er is een getal zoek! Hoeveel rijen zijn het?', a, { ab: [a, b], w: 'blik', na: `× ${b} = ${a * b}`, som: `${a * b}/${b}`, mis: avM(a, [[a * b - b, 'de-keer'], [a * b, 'de-keer']], 'ta-rij'), stappen: [[`Ik spring met sprongen van ${b} tot ik bij ${a * b} ben.`, avS(taRij(a, b))], [`Dat zijn <b>${a}</b> sprongen.`]], waarom: `${a} × ${b} = ${a * b}.` });
    let c = rnd(3, 9), d = rnd(3, 9); while (c * d === a * b) d = d % 9 + 1; const m = Math.max(a * b, c * d);
    return { t: 'Op welke plaat liggen de <b>meeste</b> pastechi\'s?', w: 'mek', m: 'wow', ab: [a, b], k: 'kies', op: [{ h: `${a} × ${b}`, v: a * b, mis: 'ta-rij' }, { h: `${c} × ${d}`, v: c * d, mis: 'ta-rij' }], a: m, som: `Math.max(${a}*${b},${c}*${d})`, waarom: `${a} × ${b} = ${a * b} en ${c} × ${d} = ${c * d}.`, stappen: [[`${a} × ${b} = <b>${a * b}</b>.`], [`${c} × ${d} = <b>${c * d}</b>. De grootste is ${m}.`]] };
  },
  leguit: () => [
    { f: '3 × 5, dat is 3 en 5. Dus 8. Klaar!', vis: avS('3 × 5'), kies: [['Het zijn 3 rijen van 5. Dus 5 en 5 en 5.', true, 'Vijf en vijf en vijf… dat is 15! Ik was er zeven vergeten. Die liggen vast onder mijn bed.'], ['Ja hoor, 8.', false, 'Fijn! Dan bestel ik 3 dozen met 5 sokken en krijg ik 8 sokken. Hé… er komen er veel meer uit de doos!'], ['Je moet 5 min 3 doen.', false, 'Twee? Dus als ik MEER rijen heb, krijg ik minder? Mijn tenen krullen ervan.']] },
    { f: 'Als ik de plaat omdraai, liggen er ineens meer koekjes op. Handig!', vis: avRij(avVeldVis(2, 5), '↻', avVeldVis(5, 2)), kies: [['Nee, 2 × 5 en 5 × 2 zijn evenveel.', true, 'Dus ik heb voor niks de hele middag met die plaat staan draaien.'], ['Ja, want er zijn meer rijen.', false, 'Ik draai, ik draai… Ik tel er nog steeds tien. En nu ben ik duizelig.'], ['Er vallen er juist af.', false, 'Alleen bij Mek in de buurt.']] },
    { f: 'Ik schrijf het op mijn zool. Dan loop ik er altijd op.', zin: 'Keer betekent: [] van even veel. Je springt met een hele [] tegelijk.', stukjes: ['rijen', 'rij'], extra: ['sokken', 'banaan'], ja: 'Rijen van even veel. En ik ben geen banaan. Twee dingen geleerd!' }
  ],
  async slot(a) { a.figuren(['koko', 'hart'], ['mek', 'blij']); await a.zeg('koko', 'hart', 'Het feest is gered! En omdat jij zo snel telt, hebben we <b>één</b> pastechi over. Voor jou.'); await a.zeg('mek', 'feral', '*HAP*', { geluid: 'hap', fx: 'kruim' }); await a.zeg('mek', 'oeps', '…Oh. Voor <b>jou</b>. Ik dacht dat je mij aankeek.'); }
};

/* =====================================================================
   TAFELS 2. Baron Gum gumt de tafelmuur: ankers gebruiken
   ===================================================================== */
const TAH2 = {
  id: 'ta2', titel: 'De gegumde tafelmuur', ico: '🧱', kan: 'Moeilijke tafels uitrekenen met makkelijke: ×5, ×2 en ×10.', decor: 'toren', prijs: 'muur', prijsnaam: 'De tafelmuur',
  async verhaal(a) {
    a.figuren(['zap', 'trots'], ['blik', 'blij']);
    await a.zeg('zap', 'trots', 'Kijk! De grote <b>tafelmuur</b>. Alle tafels staan erop. Ik spiek hier al jaren.', { toon: `<div class="av-kaart">${[1, 2, 5, 6, 7, 8, 9, 10].map(n => `<span>${n} × 7 = ${n * 7}</span>`).join(' &nbsp; ')}</div>` });
    await a.zeg('gum', 'gek', 'Mwah-ha-ha! Alle antwoorden zijn <b>WEG</b>! Gum, gum, gum!', { geluid: 'donder', schud: 1, toon: `<div class="av-kaart">${[1, 2, 5, 6, 7, 8, 9, 10].map(n => `<span>${n} × 7 = ${[1, 2, 5, 10].includes(n) ? n * 7 : '░░'}</span>`).join(' &nbsp; ')}</div>` });
    await a.zeg('gum', 'oeps', '…Hee. Die van 1, 2, 5 en 10 gaan er niet af. Die zijn te <b>makkelijk</b>. Die zitten vast in jullie hoofd. Bah!');
    a.figuren(['blik', 'schrik'], ['zap', 'denk']);
    await a.zeg('blik', 'schrik', 'We zijn verloren! Ik ken 8 × 7 niet! Zonder 8 × 7 kan ik niet leven!');
    await a.zeg('zap', 'idee', 'Rustig, Blik. We hebben 5 × 7 nog. En 2 × 7. Daar kunnen we <b>alles</b> mee bouwen. Let op!');
  },
  async ontdek(a) {
    const g = k => u => [5, 2].includes(u.c) || [5, 2].includes(u.rest) ? true : ['zap', 'denk', `Nu heb je 8 × ${u.c} en 8 × ${u.rest}. Kan het makkelijker? Zoek een stuk van <b>5</b> breed.`];
    await a.doe('knip', { r: 8, k: 7, start: 3, wie: 'zap', vraag: 'Dit is 8 × 7. Te moeilijk! Schuif de snee en <b>knip</b> hem in twee stukken die je wél weet.', goed: g(7) });
    await a.zeg('zap', 'feral', 'KNIP! 8 × 5 is 40. En 8 × 2 is 16. Dat wist je al!', { toon: avVeldVis(8, 7, { knip: 5 }), geluid: 'snij' });
    await a.kies('blik', 'denk', 'En nu? Waar is 8 × 7 gebleven?', [['40 en 16 bij elkaar: 56.', true, ['blik', 'wow', 'ZESENVIJFTIG! 8 × 7 zat gewoon <b>verstopt</b> in twee makkelijke sommen!']], ['8 × 7 is 40.', false, ['zap', 'lach', 'Je vergeet het paarse stuk! Dat hoort er ook bij.']]]);
    await a.doe('knip', { r: 6, k: 8, start: 2, wie: 'zap', m: 'idee', vraag: 'Nog eentje: 6 × 8. Knip hem weer bij een makkelijk getal.', goed: u => [5].includes(u.c) || [5].includes(u.rest) || u.c === 4 ? true : ['zap', 'denk', 'Dat kan, maar de tafel van 5 kan je dromen. Knip daar eens!'] });
    await a.zeg('zap', 'cool', '6 × 5 = 30 en 6 × 3 = 18. Samen 48. Of 6 × 4 en nog eens 6 × 4: 24 en 24. Ook 48. Er zijn meer wegen!');
  },
  async kijk(a) {
    await a.zeg('zap', 'blij', 'Nu de tafel van <b>9</b>. Daar heb ik een geheime truc voor. Kijk: 9 × 6.', { toon: avVeldVis(9, 6) });
    await a.zeg('zap', 'idee', 'Negen is bijna tien! Ik doe net of het <b>10</b> rijen zijn. 10 × 6 = 60. Pats, zo gedaan.', { toon: avVeldVis(10, 6), geluid: 'plop' });
    await a.zeg('zap', 'wijs', 'Maar nu heb ik één rij te veel. In die rij zitten er 6. Die haal ik eraf.', { toon: avVeldVis(10, 6, { rij: 9 }) });
    await a.zeg('zap', 'trots', '60 − 6 = <b>54</b>. Dus 9 × 6 = 54. Zonder zweten!', { toon: avS('10 × 6 − 6 = 54'), geluid: 'tover' });
    await a.kies('sok', 'zeker', 'Dus bij 9 × 4 doe ik 40 en dan 1 eraf. Dat is 39!', [['Er gaat een hele rij af. Dat zijn er 4.', true, ['sok', 'snap', 'Een hele rij! 40 min 4 is 36. Ik had bijna 3 gratis.']], ['Klopt, 39.', false, ['zap', 'denk', 'Kijk naar de roze rij. Zit daar er maar 1 in?']]]);
  },
  async samen(a) {
    await a.vraag(avNN('Ik heb al geknipt. Reken de stukken uit!', [['7 × 5 =', 35], ['7 × 1 =', 7], ['7 × 6 =', 42]], { w: 'zap', ab: [7, 6], vis: avVeldVis(7, 6, { knip: 5 }), mis: g => g[2] === g[0] ? 'ta-half' : 'ta-rij', waarom: '35 + 7 = 42.' }));
    await a.vraag(avNN('Nu met de truc van 10. Wat is 9 × 8?', [['10 × 8 =', 80], ['9 × 8 =', 72]], { w: 'zap', ab: [9, 8], vis: avVeldVis(10, 8, { rij: 9 }), mis: g => g[1] === 79 ? 'ta-tien' : 'ta-rij', waarom: '80 − 8 = 72.' }));
    await a.vraag(avN('Helemaal zelf. Knip in je hoofd!', 56, { w: 'zap', ab: [7, 8], v: '7 × 8 =', mis: taM(7, 8), stappen: taStap(7, 8), waarom: '7 × 5 = 35 en 7 × 3 = 21. Samen 56.' }));
    a.figuren(['zap', 'feral'], ['blik', 'trots']);
    await a.zeg('gum', 'schrik', 'Wat? Staat 7 × 8 er weer? Ik had hem net <b>weg</b>! Hoe kan dat?!', { geluid: 'boing' });
    await a.zeg('zap', 'cool', 'Je kan een muur gummen, Baron. Maar niet een <b>hoofd</b>.', { fx: 'vonk', fxn: 40, geluid: 'tover' });
  },
  gen(niv) {
    if (niv <= 1) { const b = rnd(3, 9), a = kies([5, 2, 10, 5]); return avN('Een anker! Die moet je snel kunnen vinden.', a * b, { ab: [a, b], w: 'zap', v: Math.random() < .5 ? `${a} × ${b} =` : `${b} × ${a} =`, som: `${a}*${b}`, mis: taM(a, b), waarom: a === 5 ? `De helft van 10 × ${b}.` : `${a} × ${b} = ${a * b}.`, stappen: a === 5 ? [[`10 × ${b} = <b>${10 * b}</b>.`], [`5 is de helft van 10. Dus de helft van ${10 * b}: <b>${5 * b}</b>.`]] : a === 2 ? [[`2 × ${b} is ${b} en nog eens ${b}: <b>${2 * b}</b>.`]] : [[`10 × ${b}: zet een nul achter de ${b}. <b>${10 * b}</b>.`]] }); }
    if (niv === 2) { const a = rnd(3, 9); if (Math.random() < .35) { const b = rnd(3, 9); return avNN(`Reken 9 × ${b} uit via de 10.`, [[`10 × ${b} =`, 10 * b], [`9 × ${b} =`, 9 * b]], { ab: [9, b], w: 'zap', som: `10*${b};9*${b}`, mis: g => g[1] === 10 * b - 1 ? 'ta-tien' : 'ta-rij', waarom: `${10 * b} − ${b} = ${9 * b}.`, stappen: [[`10 × ${b} = <b>${10 * b}</b>.`, avVeldVis(10, b, { rij: 9 })], [`Eén rij eraf. In een rij zitten er ${b}: ${10 * b} − ${b} = <b>${9 * b}</b>.`]] }); } const b = rnd(6, 8); return avNN('Reken eerst de twee stukken uit.', [[`${a} × 5 =`, a * 5], [`${a} × ${b - 5} =`, a * (b - 5)], [`${a} × ${b} =`, a * b]], { ab: [a, b], w: 'zap', vis: avVeldVis(a, b, { knip: 5 }), som: `${a}*5;${a}*${b - 5};${a}*${b}`, mis: g => g[2] === a * 5 ? 'ta-half' : 'ta-rij', waarom: `${a * 5} + ${a * (b - 5)} = ${a * b}.`, stappen: taStap(a, b) }); }
    if (niv === 3) { const a = rnd(4, 9), b = rnd(6, 9); if (Math.random() < .3) { const [t, w] = kies(TAVERH)(a, b); return avN(t, a * b, { ab: [a, b], w, som: `${a}*${b}`, mis: taM(a, b), stappen: taStap(a, b), waarom: `${a} × ${b} = ${a * b}.` }); } return avN('Knip hem in je hoofd!', a * b, { ab: [a, b], w: 'zap', v: `${a} × ${b} =`, som: `${a}*${b}`, mis: taM(a, b), stappen: b === 9 ? [[`10 × ${a} = <b>${10 * a}</b>.`], [`Eén rij van ${a} eraf: <b>${9 * a}</b>.`]] : taStap(a, b), waarom: b === 9 ? `${10 * a} − ${a} = ${9 * a}.` : `${a * 5} + ${a * (b - 5)} = ${a * b}.` }); }
    if (Math.random() < .5) { const a = rnd(6, 9), b = rnd(6, 9), c = b - 5; return avKT(`Hoe kun je ${a} × ${b} knippen?`, `${a} × 5 + ${a} × ${c}`, [[`${a} × 5 + ${c}`, 'ta-half'], [`${a} × 5 + 5 × ${c}`, 'ta-half'], [`${a} × 5 + ${a}`, c === 1 ? 'ta-rij' : 'ta-half']].filter(x => !(c === 1 && x[0].endsWith(`+ ${a}`))), { ab: [a, b], w: 'knal', som: `'${a} × 5 + ${a} × ${c}'`, waarom: `5 en ${c} is samen ${b}.`, stappen: [[`${b} is 5 en ${c}.`, avVeldVis(a, b, { knip: 5 })], [`Dus ${a} × 5 en ${a} × ${c}.`]] }); }
    const a = rnd(3, 9), b = rnd(11, 15); return avN('Groter dan de tafels! Knip bij de 10.', a * b, { ab: [a, b], w: 'knal', v: `${a} × ${b} =`, som: `${a}*${b}`, mis: avM(a * b, [[a + b, 'ta-plus'], [a * 10, 'ta-half'], [a * 10 + b - 10, 'ta-half']], 'ta-rij'), stappen: taSplit(a, b), waarom: `${a * 10} + ${a * (b - 10)} = ${a * b}.` });
  },
  leguit: () => [
    { f: '6 × 7 kan ik niet. Dus dan doe ik gewoon 6 × 5. Klaar, 30!', vis: avVeldVis(6, 7, { knip: 5 }), kies: [['Je moet het paarse stuk nog erbij doen: 6 × 2.', true, '30 en 12 is 42! Dat paarse stuk lag er gewoon naast. Ik dacht dat het een tapijtje was.'], ['Prima, 30 is dichtbij genoeg.', false, 'Mooi! Dan geef ik je 30 euro in plaats van 42. Hé, waarom kijk je zo?'], ['Je moet 6 × 7 uit je hoofd weten, anders mag het niet.', false, 'Maar mijn hoofd is een teen!']] },
    { f: '9 × 8. Dat is 80 min 1. Dus 79!', vis: avVeldVis(10, 8, { rij: 9 }), kies: [['Je haalt een hele rij van 8 weg. Dus 72.', true, 'Een hele rij! Het zijn geen losse kruimels. Ik snap het tot in mijn zool.'], ['Goed zo, 79.', false, 'Ik tel de rijen na… Er liggen er nu 9 en nog 7 kruimels. Dat is geen net veldje.'], ['Er moet 8 bij: 88.', false, 'Dus 9 rijen is méér dan 10 rijen? Dan wil ik altijd minder.']] },
    { f: 'Dit borduur ik in mijn boord.', zin: 'Een moeilijke keersom knip je in twee [] sommen. Daarna doe je ze [].', stukjes: ['makkelijke', 'samen'], extra: ['stinkende', 'weg'], ja: 'Makkelijke. Samen. Er stond bijna "stinkende sommen" op mijn sok.' }
  ],
  async slot(a) { a.figuren(['blik', 'trots'], ['zap', 'lach']); await a.zeg('blik', 'trots', 'De muur is weer vol! Ik heb er zelf ook een som bij gezet. <b>Blik × 10 = nog mooier.</b>'); await a.zeg('zap', 'lach', 'Dat is geen som, Blik.'); await a.zeg('blik', 'zeker', 'Wel. De uitkomst is: heel veel Blik.'); }
};

/* =====================================================================
   TAFELS 3. De reuzenkoekjesmachine: 7 × 48 en 600 × 7
   ===================================================================== */
const TAH3 = {
  id: 'ta3', titel: 'De koekjeskanon-machine', ico: '🍪', kan: 'Grote keersommen splitsen, zoals 7 × 48 en 600 × 7.', decor: 'werk', prijs: 'koek', prijsnaam: 'De reuzenkoek',
  async verhaal(a) {
    a.figuren(['knal', 'trots'], ['mek', 'wow']);
    await a.zeg('knal', 'trots', 'Aanschouw: mijn <b>koekjeskanon</b>! Je tikt een getal in en… KNAL! Zoveel koekjes.');
    await a.zeg('knal', 'denk', 'Er komen 48 kinderen. Ieder kind krijgt 7 koekjes. Hoeveel moet ik dan intikken?', { toon: avS('7 × 48') });
    await a.zeg('blik', 'zeker', 'Weet ik niet. Tik gewoon een miljoen.', { geluid: 'tik' });
    await a.zeg('knal', 'schrik', 'NEE! NIET DE ROOIE KNOP!', { schud: 1 });
    await a.zeg('mek', 'feral', '<b>HET REGENT KOEKJES!</b> Dit is de mooiste dag van mijn leven!', { toon: '<span class="brem groot">🍪🍪🍪</span>', geluid: 'donder', fx: 'kruim', fxn: 80, schud: 1 });
    await a.zeg('knal', 'zweet', 'Ik sta tot mijn oren in de kruimels. Harrie proest! Volgende keer rekenen we het <b>precies</b> uit. Doe je mee?', { toon: '' });
  },
  async ontdek(a) {
    await a.doe('knip', { r: 7, k: 48, vlak: 1, start: 20, stap: 10, wie: 'knal', vraag: '7 × 48 is een reus. Schuif de snee. Knip hem zo dat je een stuk krijgt met zoveel mogelijk <b>hele tientallen</b>.', goed: u => u.c === 40 ? true : ['knal', 'denk', `Nu is het stuk rechts nog ${u.rest}. Daar zit nog een tiental in! Schuif verder.`] });
    await a.zeg('knal', 'feral', 'KNAL! 7 × 40 en 7 × 8. Eén reus is nu <b>twee dwergen</b>!', { toon: avVlak(7, [40, 8]), geluid: 'snij' });
    await a.doe('blokken', { p: 'ht', begin: [0, 0], wie: 'knal', m: 'idee', toon: 1, vraag: 'Nu 3 × 40. Dat zijn 3 keer 4 <b>tienstaven</b>. Leg ze maar neer!', knop: 'Dit is 3 × 40', goed: u => u.n === 120 ? true : ['knal', 'denk', `Nu ligt er ${u.n}. 3 keer 4 staven, dat zijn 12 staven. Meer dan 10? Dan kun je wisselen voor een honderd.`] });
    await a.zeg('knal', 'snap', '12 tientallen, dat is <b>120</b>. Dus 3 × 40 is gewoon 3 × 4, maar dan met tientallen. Daarom staat er een nul achter!', { toon: avS('3 × 4 = 12<br>3 × 4<b>0</b> = 12<b>0</b>') });
  },
  async kijk(a) {
    await a.zeg('knal', 'blij', 'Daar gaan we: 7 × 48. Ik teken twee vakken.', { toon: avVlak(7, [40, 8], { leeg: 1 }) });
    await a.zeg('knal', 'denk', 'Eerst het grote vak. 7 × 4 = 28. Maar het waren <b>tientallen</b>, dus 7 × 40 = <b>280</b>.', { toon: avVlak(7, [40, 8]), geluid: 'plop' });
    await a.zeg('knal', 'denk', 'Dan het kleine vak. 7 × 8 = <b>56</b>.', { geluid: 'plop' });
    await a.zeg('knal', 'trots', 'Samen: 280 + 56 = <b>336</b>. Eerst intikken, dan pas op de knop!', { toon: avRij(avVlak(7, [40, 8], { uit: 1 }), avS('280 + 56 = 336')), geluid: 'tover' });
    await a.kies('blik', 'denk', 'Kan het niet sneller? 7 × 40 is 280 en dan doe ik er gewoon 8 bij. 288!', [['Nee, die 8 moet ook 7 keer.', true, ['blik', 'oeps', 'O ja. Alle 7 rijen hebben een staartje van 8. Niet alleen de eerste.']], ['Ja, handig!', false, ['knal', 'schrik', 'Dan krijgen maar 8 kinderen hun koekje. En de rest gaat huilen. Kijk naar het paarse vak!']]]);
  },
  async samen(a) {
    await a.vraag(avNN('Vul de vakken in!', [['4 × 30 =', 120], ['4 × 6 =', 24], ['4 × 36 =', 144]], { w: 'knal', ab: [4, 36], vis: avVlak(4, [30, 6]), mis: g => g[0] === 12 ? 'ta-nul' : g[2] === g[0] || g[2] === 126 ? 'ta-half' : 'ta-rij', waarom: '120 + 24 = 144.' }));
    await a.vraag(avN('Let op de nullen!', 3000, { w: 'knal', ab: [5, 600], v: '5 × 600 =', mis: avM(3000, [[300, 'ta-nul'], [30, 'ta-nul'], [30000, 'ta-nul'], [605, 'ta-plus']]), l: 5, waarom: '5 × 6 = 30. Dan nog de twee nullen: 3000.', stappen: [['5 × 6 = <b>30</b>.'], ['Er stonden twee nullen achter de 6. Die komen erachter: 30<b>00</b>.']] }));
    await a.vraag(avN('Nu helemaal zelf.', 162, { w: 'knal', ab: [6, 27], v: '6 × 27 =', mis: avM(162, [[33, 'ta-plus'], [120, 'ta-half'], [127, 'ta-half'], [54, 'ta-nul']], 'ta-rij'), stappen: taSplit(6, 27), waarom: '120 + 42 = 162.' }));
    a.figuren(['knal', 'feral'], ['mek', 'wow']);
    await a.zeg('knal', 'feral', '7 × 48 is 336. Ingetikt! Alle kinderen klaar? Eén… twee…', { toon: avS('3 3 6'), geluid: 'trom' });
    await a.zeg('knal', 'wow', '<b>KNAL!</b> Precies 336! Ieder kind 7 koekjes. Geen kruimel te veel!', { geluid: 'feest', fx: 'kruim', fxn: 60, toon: '' });
    await a.zeg('mek', 'sip', 'Geen kruimel te veel? …Kan Blik niet nog één keer op de rode knop drukken?');
  },
  gen(niv) {
    if (niv <= 1) { const a = rnd(2, 9), t = rnd(2, 9), b = t * 10; return avN('Reken met tientallen!', a * b, { ab: [a, b], w: 'knal', v: `${a} × ${b} =`, som: `${a}*${b}`, mis: avM(a * b, [[a * t, 'ta-nul'], [a * b * 10, 'ta-nul'], [a + b, 'ta-plus']], 'ta-rij'), waarom: `${a} × ${t} = ${a * t}, en dan de nul.`, stappen: [[`${a} × ${t} = <b>${a * t}</b>.`], [`Maar het zijn tientallen. Zet de nul erachter: <b>${a * b}</b>.`]] }); }
    if (niv === 2) { const a = rnd(3, 6), t = rnd(1, 4), e = rnd(2, 6), b = t * 10 + e; return avNN('Reken de vakken uit en doe ze samen.', [[`${a} × ${t * 10} =`, a * t * 10], [`${a} × ${e} =`, a * e], [`${a} × ${b} =`, a * b]], { ab: [a, b], w: 'knal', vis: avVlak(a, [t * 10, e]), som: `${a}*${t * 10};${a}*${e};${a}*${b}`, mis: g => g[0] === a * t ? 'ta-nul' : g[2] === a * t * 10 + e || g[2] === a * t * 10 ? 'ta-half' : 'ta-rij', waarom: `${a * t * 10} + ${a * e} = ${a * b}.`, stappen: taSplit(a, b) }); }
    if (niv === 3) { const a = rnd(3, 9), b = rnd(2, 9) * 10 + rnd(2, 9); const [t, w] = Math.random() < .35 ? kies([[`In een doos zitten ${b} koekjes. Knal heeft ${a} dozen. Hoeveel koekjes zijn dat?`, 'knal'], [`Een schoolreisje kost ${b} euro per kind. Er gaan ${a} kinderen mee. Hoeveel euro is dat samen?`, 'slijm'], [`Zap rijdt ${a} dagen lang elke dag ${b} kilometer. Hoeveel kilometer is dat?`, 'zap']]) : ['Teken in je hoofd twee vakken.', 'knal']; return avN(t, a * b, { ab: [a, b], w, v: t.startsWith('Teken') ? `${a} × ${b} =` : '', som: `${a}*${b}`, mis: avM(a * b, [[a + b, 'ta-plus'], [a * (b - b % 10), 'ta-half'], [a * (b - b % 10) + b % 10, 'ta-half']], 'ta-rij'), stappen: taSplit(a, b), waarom: `${a * (b - b % 10)} + ${a * (b % 10)} = ${a * b}.` }); }
    if (Math.random() < .5) { const a = rnd(3, 9), t = rnd(2, 9), n = kies([100, 1000]), b = t * n; return avN('Tel de nullen!', a * b, { ab: [a, b], w: 'knal', v: `${fmtBig(b)} × ${a} =`, som: `${a}*${b}`, l: 6, mis: avM(a * b, [[a * b / 10, 'ta-nul'], [a * b * 10, 'ta-nul'], [a * t, 'ta-nul'], [a * b / 100, 'ta-nul'], [a + b, 'ta-plus']], 'ta-rij'), waarom: `${t} × ${a} = ${t * a}, en dan ${n === 100 ? 'twee' : 'drie'} nullen.`, stappen: [[`${t} × ${a} = <b>${t * a}</b>.`], [`Er staan ${n === 100 ? 'twee' : 'drie'} nullen achter de ${t}. Die komen er weer achter: <b>${fmtBig(a * b)}</b>.`]] }); }
    const a = rnd(3, 7), h = rnd(1, 3), t = rnd(1, 9), e = rnd(1, 9), b = h * 100 + t * 10 + e; return avNN('Nu drie vakken!', [[`${a} × ${h * 100} =`, a * h * 100], [`${a} × ${t * 10} =`, a * t * 10], [`${a} × ${e} =`, a * e], [`${a} × ${b} =`, a * b]], { ab: [a, b], w: 'knal', som: `${a}*${h * 100};${a}*${t * 10};${a}*${e};${a}*${b}`, mis: g => g[0] === a * h || g[1] === a * t ? 'ta-nul' : g[3] < a * h * 100 + a * t * 10 ? 'ta-half' : 'ta-rij', waarom: `${a * h * 100} + ${a * t * 10} + ${a * e} = ${a * b}.`, stappen: [[`Knip ${b} in ${h * 100}, ${t * 10} en ${e}.`, avVlak(a, [h * 100, t * 10, e])], [`${a * h * 100}, ${a * t * 10} en ${a * e}.`], [`Samen <b>${a * b}</b>.`]] });
  },
  leguit: () => [
    { f: '5 × 23. Dat is 5 × 20 = 100. En dan nog 3 erbij. 103!', vis: avVlak(5, [20, 3]), kies: [['Die 3 moet ook 5 keer: 15. Dus 115.', true, 'Alle rijen hebben een staartje! Ik had er vier afgeknipt. Sorry, staartjes.'], ['Klopt, 103.', false, 'Mooi. 5 kinderen krijgen 23 knikkers… en er zijn er 12 te weinig. Ze kijken allemaal naar mij.'], ['Je moet 5 + 23 doen.', false, 'Achtentwintig? Voor 5 zakken met 23? Die zakken hebben gaten.']] },
    { f: '80 × 6 is 48. Want 8 × 6 is 48. Nullen zijn toch niks waard!', vis: avS('80 × 6'), kies: [['Het zijn tientallen. Dus 48 tientallen: 480.', true, 'Een nul is dus niet niks! Een nul is de baas van de tientallen. Buiging voor de nul.'], ['Klopt, een nul is niks.', false, 'Mag ik dan jouw 100 euro ruilen voor 1 euro? Dat scheelt maar twee nullen!'], ['Dan moet er 800 uit komen.', false, 'Dat is 80 × 10. Nu heb ik veel te veel sokken besteld.']] },
    { f: 'Schrijf maar op mijn grote teen.', zin: 'Een groot getal knip je in tientallen en []. Dan reken je [] vakken uit.', stukjes: ['losse', 'alle'], extra: ['dikke', 'geen'], ja: 'Losse en alle. Mijn teen is nu heel slim.' }
  ],
  async slot(a) { a.figuren(['knal', 'lach'], ['blik', 'blij']); await a.zeg('knal', 'lach', 'Alle kinderen hebben koek. En ik heb de rode knop een <b>slotje</b> gegeven.'); await a.zeg('blik', 'zeker', 'Slim! De sleutel ligt onder de deurmat.'); await a.zeg('mek', 'feral', '…Onder de deurmat, zei je?', { geluid: 'trom' }); }
};
avontuur('rekenen/tafels', { titel: 'Het tafelavontuur', ico: '🥟', gids: 'zap', intro: 'Hoi, ik ben Zap! Vergeet saaie rijtjes. In dit boek <b>knip</b> je de moeilijkste keersommen doormidden.', h: [TAH1, TAH2, TAH3] });

/* =====================================================================
   DELEN 1. Ridderschool: eerlijk delen en deeltafels
   ===================================================================== */
const deSt = (a, b) => [[`Ik zoek: hoe vaak past ${b} in ${a}? Dat is de tafel van ${b}.`, avS(`? × ${b} = ${a}`)], [`${taRij(a / b, b)}. Dat zijn ${a / b} sprongen.`], [`Dus ${a} : ${b} = <b>${a / b}</b>.`]];
const deM = (a, b) => avM(a / b, [[a * b, 'de-keer'], [a - b, 'de-keer'], [a + b, 'de-keer'], [a / b + 1, 'de-tafel'], [a / b - 1, 'de-tafel']], 'de-tafel');
const DEH1 = {
  id: 'de1', titel: 'De wortelridders', ico: '🥕', kan: 'Eerlijk verdelen, en delen met de tafels.', decor: 'bos', prijs: 'wortel', prijsnaam: 'De wortel der ridders',
  async verhaal(a) {
    a.figuren(['blik', 'trots'], ['mek', 'blij']);
    await a.zeg('blik', 'trots', 'Welkom op mijn <b>ridderschool</b>! Vandaag krijgt iedere ridder een zwaard. Een echt zwaard. Van wortel.');
    await a.zeg('blik', 'zeker', 'Ik heb 24 wortelzwaarden en 6 ridders. Dat verdeel ik héél eerlijk. Eén voor jou. Eén voor jou. Eén voor jou. En… <b>negentien</b> voor mij.', { toon: '<span class="brem">🥕🥕🥕</span>' });
    await a.zeg('zap', 'boos', 'Blik! Dat is niet eerlijk!');
    await a.zeg('blik', 'denk', 'Niet? Ik heb toch iedereen <b>iets</b> gegeven?');
    await a.zeg('zap', 'idee', 'Eerlijk is: iedereen <b>evenveel</b>. Kom, we doen het opnieuw. En Mek: afblijven.', { toon: '' });
    await a.zeg('mek', 'oeps', '*knars knars* Wat? Ik slijp het zwaard. Met mijn tanden.', { geluid: 'hap' });
  },
  async ontdek(a) {
    const d = (t, b) => ({ totaal: t, borden: b, em: '🥕' });
    await a.doe('deel', { ...d(12, 3), wie: 'blik', vraag: 'We oefenen eerst. Verdeel <b>12</b> wortels <b>eerlijk</b> over 3 ridders.', goed: u => (u.per === 4 && !u.rest) || true });
    await a.zeg('zap', 'blij', 'Iedereen heeft er 4. Niemand is boos. <b>12 : 3 = 4</b>. Die twee puntjes betekenen: verdelen over.', { toon: avRij(avGroepen(3, 4, 3, '🥕'), avS('12 : 3 = 4')) });
    await a.kies('blik', 'denk', 'Kan ik het ook weten zónder uit te delen? Mijn armen zijn moe.', [['Ja! Denk: 3 keer wat is 12?', true, ['blik', 'wow', 'De tafel van 3! 3 × 4 = 12. Dus delen is keer, maar dan <b>achteruit</b>!']], ['Nee, je moet altijd uitdelen.', false, ['zap', 'lach', 'Ook als het er 300 zijn? Dan sta je er morgen nog. Er is een snellere manier!']]]);
    await a.doe('veld', { em: '🥕', maxR: 6, maxK: 8, k: 1, r: 6, uit: 1, wie: 'zap', m: 'idee', vraag: 'Nu de echte som. 6 ridders, dus <b>6 rijen</b>. Maak de rijen langer tot je op <b>24</b> wortels bent.', goed: u => u.r === 6 && u.k === 4 ? true : u.r * u.k === 24 ? ['zap', 'denk', 'Wel 24, maar er zijn 6 ridders. Dus 6 rijen!'] : ['zap', 'denk', `Nu zijn het er ${u.r * u.k}. We hebben 6 rijen en samen 24 nodig.`] });
  },
  async kijk(a) {
    await a.zeg('zap', 'blij', 'Kijk, zo doe ik 35 : 5. Ik ga echt geen 35 wortels uitdelen.', { toon: avS('35 : 5') });
    await a.zeg('zap', 'denk', 'Ik draai hem om. 5 keer <b>wat</b> is 35?', { toon: avS('5 × ? = 35') });
    await a.zeg('zap', 'idee', '5, 10, 15, 20, 25, 30, <b>35</b>. Dat zijn 7 sprongen.', { toon: avSprongVis([0, 5, 10, 15, 20, 25, 30, 35], { lab: Array(7).fill('5') }), geluid: 'plop' });
    await a.zeg('zap', 'trots', 'Dus 35 : 5 = <b>7</b>. En ik check het: 5 × 7 = 35. Klopt!', { toon: avS('35 : 5 = 7'), geluid: 'plop' });
    await a.kies('mek', 'denk', 'Als er <b>minder</b> ridders zijn, krijgt iedereen dan minder of meer wortels?', [['Meer, want je deelt met minder ridders.', true, ['mek', 'feral', 'Dus als ik de énige ben, krijg ik ALLES? Ik hou van delen door 1!']], ['Minder.', false, ['zap', 'denk', '24 wortels voor 2 ridders of voor 6 ridders. Bij wie ligt de hoogste stapel?']]]);
  },
  async samen(a) {
    await a.vraag(avN('4 ridders delen eerlijk. Hoeveel krijgt iedereen?', 5, { w: 'blik', ab: [20, 4], vis: '<span class="av-som">🥕 20</span>', v: '20 : 4 =', mis: deM(20, 4), stappen: deSt(20, 4), waarom: '4 × 5 = 20.' }));
    await a.vraag(avNN('Twee sommen met hetzelfde geheim!', [['6 × ? = 42 &nbsp; ? =', 7], ['42 : 6 =', 7]], { w: 'zap', ab: [42, 6], mis: () => 'de-tafel', waarom: 'Delen is keer, maar dan achteruit.' }));
    await a.vraag(avN('Zelf de tafel zoeken!', 9, { w: 'zap', ab: [27, 3], v: '27 : 3 =', mis: deM(27, 3), stappen: deSt(27, 3), waarom: '3 × 9 = 27.' }));
    a.figuren(['blik', 'trots'], ['zap', 'blij']);
    await a.zeg('blik', 'trots', '6 ridders, ieder <b>4</b> zwaarden! In elke hand één, en… hm. Een ridder heeft maar twee handen.', { geluid: 'trom', toon: avGroepen(6, 4, 6, '🥕') });
    await a.zeg('mek', 'feral', 'Dan help ik wel! *KNARS KNARS KNARS*', { geluid: 'hap', fx: 'kruim', fxn: 50 });
  },
  gen(niv) {
    const mens = kies(['ridders', 'kinderen', 'geitjes', 'tovenaars']), [em, wat] = kies([['🥕', 'wortels'], ['🍓', 'aardbeien'], ['🍪', 'koekjes'], ['🥜', 'pinda\'s']]);
    if (niv <= 1) { const b = rnd(2, 5), c = rnd(2, 5), a = b * c; return avN(`Verdeel ${a} ${wat} eerlijk over ${b} ${mens}. Hoeveel krijgt ieder?`, c, { ab: [a, b], w: 'blik', vis: `<div class="brem klein">${em.repeat(a)}</div>`, v: `${a} : ${b} =`, som: `${a}/${b}`, mis: deM(a, b), stappen: deSt(a, b), waarom: `${b} × ${c} = ${a}.` }); }
    if (niv === 2) { const b = kies([2, 3, 4, 5, 6, 10]), c = rnd(2, 10), a = b * c; return avN('Denk aan de tafel!', c, { ab: [a, b], w: 'zap', v: `${a} : ${b} =`, som: `${a}/${b}`, mis: deM(a, b), stappen: deSt(a, b), waarom: `${b} × ${c} = ${a}.` }); }
    if (niv === 3) { const b = rnd(3, 9), c = rnd(3, 9), a = b * c, [t, w] = kies([[`Knip heeft ${a} knopen. Op elke jas moeten er ${b}. Hoeveel jassen kan Knip maken?`, 'knip'], [`${a} kinderen maken groepjes van ${b}. Hoeveel groepjes zijn er?`, 'slijm'], [`Tio Koko verdeelt ${a} mango's over ${b} manden. Hoeveel mango's liggen er in elke mand?`, 'koko'], [`Zap rijdt ${a} rondjes in ${b} dagen. Elke dag evenveel. Hoeveel rondjes per dag?`, 'zap']]); return avN(t, c, { ab: [a, b], w, som: `${a}/${b}`, mis: deM(a, b), stappen: deSt(a, b), waarom: `${a} : ${b} = ${c}.` }); }
    const b = rnd(4, 9), c = rnd(4, 9), a = b * c; if (Math.random() < .5) return avN('Welk getal is weg?', a, { ab: [a, b], w: 'gum', m: 'gek', na: `: ${b} = ${c}`, som: `${b}*${c}`, mis: avM(a, [[b + c, 'ta-plus'], [a + b, 'ta-rij'], [a - b, 'ta-rij']]), stappen: [[`Draai hem om: ${c} × ${b}.`], [`${c} × ${b} = <b>${a}</b>.`]], waarom: `${c} × ${b} = ${a}.` });
    return avKT(`Welke som hoort bij ${b} × ${c} = ${a}?`, `${a} : ${b} = ${c}`, [[`${b} : ${c} = ${a}`, 'de-keer'], [`${a} − ${b} = ${c}`, 'de-keer'], [`${c} : ${a} = ${b}`, 'de-keer']], { ab: [a, b], w: 'knal', som: `'${a} : ${b} = ${c}'`, waarom: 'Bij delen begin je met het grootste getal.', stappen: [[`Bij delen begin je met de hele berg: <b>${a}</b>.`], [`${a} : ${b} = ${c}.`]] });
  },
  leguit: () => [
    { f: '12 snoepjes, 4 vriendjes. Ieder krijgt er 48!', vis: avS('12 : 4'), kies: [['Dat is keer. Je moet verdelen: ieder krijgt er 3.', true, 'Aha. Ik dacht al, waar haal ik die andere snoepjes vandaan?'], ['Ja, 12 keer 4 is 48.', false, 'Ik deel uit, ik deel uit… de zak is leeg en pas één vriendje is blij.'], ['Ieder krijgt er 8.', false, 'Dan kan ik maar één vriendje en een half vriendje geven. Welke helft?']] },
    { f: 'Bij 30 : 6 ga ik 30 bonen uitdelen. Eén voor één. Tot morgen!', vis: avS('30 : 6'), kies: [['Denk: 6 keer wat is 30? Dat is 5.', true, 'De tafel achteruit! Nu heb ik tijd over. Wat doen mensen met tijd?'], ['Goed plan, tot morgen!', false, 'Boon één… boon twee… *gaap* …waar was ik?'], ['Doe 30 min 6.', false, '24 bonen per bakje? Dan is bakje twee al leeg.']] },
    { f: 'In mijn schriftje ermee!', zin: 'Delen is [] verdelen. Je kunt het uitrekenen met de [], maar dan achteruit.', stukjes: ['eerlijk', 'tafels'], extra: ['stiekem', 'stoelen'], ja: 'Eerlijk, met de tafels. Niet stiekem met de stoelen. Dat was vroeger.' }
  ],
  async slot(a) { a.figuren(['blik', 'blij'], ['mek', 'oeps']); await a.zeg('blik', 'blij', 'Mijn ridders zijn klaar voor de strijd! Waar zijn de zwaarden?'); await a.zeg('mek', 'oeps', '*boer* …Welke zwaarden?', { geluid: 'boer' }); await a.zeg('blik', 'idee', 'Volgende keer: zwaarden van <b>steen</b>.'); }
};

/* =====================================================================
   DELEN 2. Meks restje: delen met rest
   ===================================================================== */
const deR = (a, b) => { const c = Math.floor(a / b), r = a % b; return [[`Ik loop de tafel van ${b} af tot vlak bij ${a}: ${taRij(c, b)}. Nog één sprong is te veel.`, avS(`${c} × ${b} = ${c * b}`)], [`Van ${c * b} naar ${a} is <b>${r}</b>. Dat is de rest.`], [`Dus ${a} : ${b} = <b>${c} rest ${r}</b>.`]]; };
const deRM = (a, b) => g => { const c = Math.floor(a / b), r = a % b; return g[0] === c && g[1] !== r ? 'de-rest' : g[1] >= b ? 'de-rest' : g[0] === c + 1 || g[0] === c - 1 ? 'de-tafel' : g[0] === r && g[1] === c ? 'de-rest' : 'de-keer'; };
const deRV = (t, a, b, o = {}) => { const c = Math.floor(a / b), r = a % b; return { t, k: 'vak', vak: [{ v: `${a} : ${b} =`, l: 3 }, { v: 'rest', l: 2 }], a: [c, r], ab: [a, b], som: `Math.floor(${a}/${b});${a}%${b}`, mis: deRM(a, b), stappen: deR(a, b), waarom: `${c} × ${b} = ${c * b}. En nog ${r} over.`, ...o }; };
const DEH2 = {
  id: 'de2', titel: 'Meks restje', ico: '⛵', kan: 'Delen met rest, en weten wat je met de rest moet doen.', decor: 'strand', prijs: 'boot', prijsnaam: 'De boot met de extra stoel',
  async verhaal(a) {
    a.figuren(['mek', 'lach'], ['koko', 'blij']);
    await a.zeg('mek', 'lach', 'Mag ik je mijn lievelingswoord leren? <b>Rest</b>. Dat is wat er overblijft als je eerlijk deelt. En weet je voor wie de rest is?');
    await a.zeg('mek', 'feral', 'Voor <b>MIJ</b>!', { geluid: 'trom', fx: 'vonk' });
    await a.zeg('koko', 'blij', 'Ik heb 13 koekjes voor 4 kinderen. Ieder evenveel, en ze moeten heel blijven.', { toon: `<div class="brem klein">${'🍪'.repeat(13)}</div>` });
    await a.zeg('mek', 'zeker', 'Ik help wel met delen. Eén voor jou, één voor jou, één voor jou, één voor jou. En <b>negen</b> rest! Wat een pech. Voor jullie.');
    await a.zeg('koko', 'lach', 'Ho ho, geitje! Dat is geen rest, dat is roof! Wie laat Mek zien hoe het echt moet?', { toon: '' });
  },
  async ontdek(a) {
    await a.doe('deel', { totaal: 13, borden: 4, em: '🍪', wie: 'koko', vraag: 'Verdeel de <b>13</b> koekjes eerlijk over 4 kinderen. Ga door tot het niet meer kan.', goed: u => u.rest < 4 ? true : ['koko', 'denk', `Er liggen er nog ${u.rest}. Kan ieder kind er nog eentje krijgen? Ja toch!`] });
    await a.zeg('mek', 'sip', '3 voor ieder. En maar <b>1</b> over? Dat is een zielig restje.', { toon: avRij(avGroepen(4, 3, 4, '🍪'), '+ 🍪'), geluid: 'boing' });
    await a.kies('mek', 'zeker', 'Ik wil een grotere rest! Kan ik bij 4 kinderen een rest van <b>5</b> krijgen?', [['Nee, dan kan ieder kind er nog één krijgen.', true, ['mek', 'boos', 'Grmbl. Dus de rest is altijd <b>kleiner</b> dan het aantal kinderen. Wie heeft dat bedacht?']], ['Ja, als het er genoeg zijn.', false, ['koko', 'lach', '5 over, en 4 kinderen die naar je kijken met grote ogen? Dan deel je nog een rondje!']]]);
    await a.doe('deel', { totaal: 17, borden: 5, em: '🍓', wie: 'mek', m: 'idee', vraag: 'Nieuwe kans! <b>17</b> aardbeien voor 5 kinderen. Misschien wordt het nu een dikke rest!', goed: u => u.rest < 5 ? true : ['koko', 'lach', 'Nee Mek, er kan nog een rondje!'] });
    await a.zeg('mek', 'feral', 'TWEE! Een rest van twee! *HAP HAP*', { geluid: 'hap', fx: 'kruim', toon: avS('17 : 5 = 3 <small>rest</small> 2') });
  },
  async kijk(a) {
    await a.zeg('koko', 'blij', 'Kijk, 29 : 6. Ik deel niks uit. Ik zoek in de tafel van 6.', { toon: avS('29 : 6') });
    await a.zeg('koko', 'denk', '6, 12, 18, 24… 30. Oei, 30 is te veel! Dus ik stop bij <b>24</b>. Dat is 4 keer.', { toon: avS('4 × 6 = 24'), geluid: 'plop' });
    await a.zeg('koko', 'idee', 'Van 24 naar 29 is nog <b>5</b>. Dat is de rest.', { toon: avSprongVis([0, 24, 29], { lab: ['4 × 6', 'rest 5'] }), geluid: 'plop' });
    await a.zeg('koko', 'trots', '29 : 6 = <b>4 rest 5</b>. En 5 is kleiner dan 6. Klopt dus!', { toon: avS('29 : 6 = 4 <small>rest</small> 5') });
    a.figuren(['koko', 'denk'], ['zap', 'blij']);
    await a.zeg('koko', 'denk', 'Nu iets geks. 14 kinderen willen varen. In elke boot passen er 4. Hoeveel boten heb ik nodig?', { toon: '<span class="brem">⛵ 🧒🧒🧒🧒</span>' });
    await a.kies('zap', 'denk', '14 : 4 = 3 rest 2. Dus?', [['4 boten, want die 2 moeten ook mee.', true, ['koko', 'hart', 'Precies! Mensen laat je niet staan. Dan maar een boot met twee lege plekken. Voor Mek en zijn koekjes.']], ['3 boten.', false, ['koko', 'schrik', 'Dan staan er 2 kinderen te huilen op de kade!']], ['3 boten rest 2.', false, ['koko', 'lach', 'Een rest-boot? Heb ik nog nooit in de haven gezien. Moeten die 2 kinderen mee of niet?']]]);
  },
  async samen(a) {
    await a.vraag(deRV('Verdeel eerlijk. Wat houdt Mek over?', 11, 3, { w: 'mek', m: 'hart', vis: `<div class="brem klein">${'🍪'.repeat(11)}</div>` }));
    await a.vraag(deRV('Zoek in de tafel van 7. Stop vóór het te veel is.', 38, 7, { w: 'koko' }));
    await a.vraag(avK('22 kinderen gaan met de auto. In elke auto passen er 5. Hoeveel auto\'s zijn er nodig?', 5, [[4, 'de-boot'], [17, 'de-keer'], [27, 'de-keer']], { w: 'koko', ab: [22, 5], waarom: '4 auto\'s zijn vol. De laatste 2 kinderen willen ook mee.' }));
    a.figuren(['mek', 'wow'], ['koko', 'blij']);
    await a.zeg('koko', 'blij', 'Iedereen aan boord! Alleen… er is nog één plekje vrij in de laatste boot.');
    await a.zeg('mek', 'hart', 'Dus… <b>ik</b> ben de rest? Voor het eerst van mijn leven ben ik zélf een restje. Wat een eer.', { fx: 'vonk', fxn: 40, geluid: 'feest' });
  },
  gen(niv) {
    if (niv <= 1) { const b = rnd(2, 5), c = rnd(2, 4), r = rnd(1, b - 1), a = b * c + r; return deRV(`${a} koekjes, ${b} kinderen. Hoeveel krijgt ieder? En wat is de rest?`, a, b, { w: 'mek', vis: `<div class="brem klein">${'🍪'.repeat(a)}</div>` }); }
    if (niv === 2) { const b = rnd(3, 6), c = rnd(3, 9), r = rnd(1, b - 1); return deRV('Stop vóór het te veel is!', b * c + r, b, { w: 'koko' }); }
    if (niv === 3) { const b = rnd(4, 8), c = rnd(3, 9), r = rnd(1, b - 1), a = b * c + r; if (Math.random() < .5) { const [t, w] = kies([[`${a} kinderen gaan varen. In elke boot passen er ${b}. Hoeveel boten zijn er nodig?`, 'koko'], [`Juf Slijm heeft ${a} boeken. In een doos passen er ${b}. Hoeveel dozen heeft ze nodig voor álle boeken?`, 'slijm'], [`${a} mensen willen met de lift. Er mogen er ${b} tegelijk in. Hoe vaak moet de lift omhoog?`, 'zap']]); return avK(t, c + 1, [[c, 'de-boot'], [a - b, 'de-keer'], [c + 2, 'de-tafel']], { ab: [a, b], w, som: `Math.ceil(${a}/${b})`, waarom: `${c} keer vol is ${c * b}. Voor de laatste ${r} is er nog één nodig.`, stappen: [...deR(a, b).slice(0, 2), [`Die ${r} moeten ook mee. Dus één extra: <b>${c + 1}</b>.`]] }); } const [t, w] = kies([[`Knip heeft ${a} knopen. Voor een jas zijn er ${b} nodig. Hoeveel hele jassen kan Knip maken?`, 'knip'], [`Je hebt ${a} euro. Een kaartje kost ${b} euro. Hoeveel kaartjes kun je kopen?`, 'koko']]); return avK(t, c, [[c + 1, 'de-rest'], [a - b, 'de-keer'], [r === c ? null : r, 'de-rest']], { ab: [a, b], w, som: `Math.floor(${a}/${b})`, waarom: `${c} × ${b} = ${c * b}. Voor nog één heb je te weinig.`, stappen: [...deR(a, b).slice(0, 2), [`Met ${r} kun je niet nog één maken. Dus <b>${c}</b>.`]] }); }
    if (Math.random() < .5) { const b = rnd(6, 9), c = rnd(5, 9), r = rnd(1, b - 1); return deRV('Een grote! Zoek de goede tafel.', b * c + r, b, { w: 'zap' }); }
    const b = rnd(4, 9); return avN(`Mek deelt met ${b} vrienden een berg noten. Wat is de <b>grootste</b> rest die er kan overblijven?`, b - 1, { ab: [b * 4 + b - 1, b], w: 'mek', m: 'idee', som: `${b}-1`, mis: () => 'de-rest', waarom: `Bij een rest van ${b} kan iedereen er nog één krijgen.`, stappen: [[`Stel, er zijn er ${b} over. Dan kan iedereen er nog één krijgen.`], [`Dus de rest is hooguit <b>${b - 1}</b>.`]] });
  },
  leguit: () => [
    { f: '15 : 4 = 2 rest 7. Kijk, 2 × 4 is 8, en 8 plus 7 is 15. Klopt precies!', vis: avRij(avGroepen(4, 2, 4, '🍪'), '+ 7'), kies: [['Met 7 over kan iedereen er nog één krijgen. Dus 3 rest 3.', true, 'O! Ze kregen te weinig en ik had een berg. Ik leek Mek wel!'], ['Klopt, want 8 + 7 = 15.', false, 'De som klopt… maar vier kinderen kijken heel hard naar die 7 koekjes.'], ['De rest moet 0 zijn.', false, 'Dan moet ik er 7 opeten. Oké, ik offer me op.']] },
    { f: '10 kinderen, 3 per auto. Dus 3 auto\'s. En dat ene kind? Dat past wel in de kofferbak.', vis: '<span class="brem">🚗🚗🚗 🧒</span>', kies: [['Nee! Dan heb je 4 auto\'s nodig.', true, 'Vier! Eén kind in een eigen auto. Dat is geen rest, dat is een koning.'], ['Kofferbak is prima.', false, 'Ik lag een keer in een kofferbak. Tussen de voetbalschoenen. Dat wens ik niemand toe.'], ['Dan moet dat kind lopen.', false, 'Helemaal naar de dierentuin? Dan zijn de apen al naar bed.']] },
    { f: 'Voor op de koekjestrommel:', zin: 'De rest is altijd [] dan het getal waardoor je deelt. Bij een verhaaltje kijk je wat je met de rest moet [].', stukjes: ['kleiner', 'doen'], extra: ['lekkerder', 'poetsen'], ja: 'Kleiner. En lekkerder ook, zegt Mek. Maar dat staat niet in de regel.' }
  ],
  async slot(a) { a.figuren(['mek', 'blij'], ['koko', 'lach']); await a.zeg('koko', 'lach', 'En Mek? Heb je iets geleerd?'); await a.zeg('mek', 'trots', 'Ja! De rest is altijd kleiner dan het aantal kinderen. Dus…'); await a.zeg('mek', 'idee', '…ik moet delen met <b>meer kinderen</b>! Dan wordt mijn rest groter! HONDERD kinderen!', { geluid: 'boing' }); }
};

/* =====================================================================
   DELEN 3. De slakkenpost: grote deelsommen in happen
   ===================================================================== */
const deH = (a, b) => { const c = a / b, g = c >= 10 ? Math.floor(c / 10) * 10 : 0, r = c - g; return g ? [[`Ik neem een grote hap: ${g} × ${b} = <b>${g * b}</b>.`, avSprongVis([0, g * b, ...(r ? [a] : [])], { lab: [`${g} × ${b}`, `? × ${b}`] })], ...(r ? [[`Er is nog ${a} − ${g * b} = <b>${a - g * b}</b>. Dat is ${r} × ${b}.`]] : []), [`Samen ${r ? `${g} + ${r} = ` : ''}<b>${c}</b> keer.`]] : deSt(a, b); };
const DEH3 = {
  id: 'de3', titel: 'De slakkenpost', ico: '📮', kan: 'Grote deelsommen in happen doen, zoals 84 : 6 en 3600 : 90.', decor: 'markt', prijs: 'post', prijsnaam: 'De snelste brievenbus',
  async verhaal(a) {
    a.figuren(['slijm', 'blij'], ['zap', 'denk']);
    await a.zeg('slijm', 'blij', 'Hallo… lieverd. Ik breng… de <b>post</b> rond. Er zijn 84 brieven. En in elke tas… passen er 6.');
    await a.zeg('zap', 'blij', 'En hoe ver bent u, juf?');
    await a.zeg('slijm', 'trots', 'Heel ver! Tas één… is bijna vol. Ik begon… <b>vorige winter</b>.', { toon: '<span class="brem">✉️ 🎒</span>' });
    await a.zeg('zap', 'schrik', 'VORIGE WINTER? Dus dit is… een <b>sneeuwpoppenkaart</b>?');
    await a.zeg('slijm', 'oeps', 'Oh jee. Dan komen de paaskaarten… ook niet op tijd.');
    await a.zeg('zap', 'feral', 'Niet één tas tegelijk, juf! We nemen <b>GROTE HAPPEN</b>! Tien tassen in één keer!', { fx: 'vonk', geluid: 'trom', toon: '' });
  },
  async ontdek(a) {
    await a.doe('sprong', { van: 0, naar: 84, spr: [60, 30, 6], lab: ['10 tassen<br><small>60</small>', '5 tassen<br><small>30</small>', '1 tas<br><small>6</small>'], waarde: [10, 5, 1], telt: 'tassen', wie: 'zap', vraag: 'Er moeten <b>84</b> brieven weg. Elke tas is er 6. Pak happen tot je precies bij de vlag bent.', teVer: 'Zoveel brieven zijn er niet meer! Neem een <b>kleinere</b> hap.', goed: u => u.n === 14 });
    await a.zeg('slijm', 'wow', 'Veertien… tassen. Nu al! Dus <b>84 : 6 = 14</b>. Mijn schelp… duizelt ervan.', { toon: avS('84 : 6 = 14') });
    await a.kies('zap', 'idee', 'Wat was de slimste eerste hap?', [['10 tassen tegelijk: 60 brieven.', true, ['zap', 'feral', 'BAM! De grootste hap eerst. Dan blijft er nog maar een klein beetje over.']], ['1 tas tegelijk.', false, ['slijm', 'lach', 'Dat is hoe ík het deed. En kijk… hoe dat afliep.']]]);
    await a.doe('sprong', { van: 0, naar: 96, spr: [80, 40, 8], lab: ['10 × 8<br><small>80</small>', '5 × 8<br><small>40</small>', '1 × 8<br><small>8</small>'], waarde: [10, 5, 1], telt: 'keer', wie: 'zap', m: 'cool', vraag: 'Nu 96 kranten in stapels van 8. Hoe vaak past 8 in <b>96</b>?', goed: u => u.n === 12 });
  },
  async kijk(a) {
    await a.zeg('zap', 'blij', '78 : 3. Dat lijkt eng. Kijk hoe ik hem opeet.', { toon: avS('78 : 3') });
    await a.zeg('zap', 'denk', '10 × 3 = 30. Kan het groter? 20 × 3 = <b>60</b>. Dat past in 78. En 30 × 3 = 90 is te veel. Dus: hap van 60!', { toon: avSprongVis([0, 60, 78], { lab: ['20 × 3', '?'] }), geluid: 'hap' });
    await a.zeg('zap', 'idee', 'Nog 18 over. 18 : 3 = <b>6</b>. Hap, weg.', { toon: avSprongVis([0, 60, 78], { lab: ['20 × 3', '6 × 3'] }), geluid: 'hap' });
    await a.zeg('zap', 'trots', '20 keer en nog 6 keer. Samen <b>26</b>. Dus 78 : 3 = 26.', { toon: avS('78 : 3 = 26'), geluid: 'tover' });
    await a.zeg('knal', 'idee', 'En heel grote? 360 : 9. Dat is 36 <b>tientallen</b> gedeeld door 9. 4 tientallen dus: 40!', { toon: avS('36 : 9 = 4<br>36<b>0</b> : 9 = 4<b>0</b>') });
    await a.kies('blik', 'denk', 'Dus 2.400 : 6 is…?', [['400', true, ['knal', 'feral', 'KNAL! 24 honderdtallen gedeeld door 6 is 4 honderdtallen.']], ['4', false, ['knal', 'denk', '24 : 6 is 4. Maar het waren 24 <b>honderdtallen</b>. Waar zijn de nullen gebleven?']], ['40', false, ['knal', 'denk', 'Er ging een nul verloren onderweg. Reken terug: 40 × 6 is maar 240.']]]);
  },
  async samen(a) {
    await a.vraag(avNN('Deel 65 in happen van 5.', [['10 × 5 =', 50], ['nog over:', 15], ['65 : 5 =', 13]], { w: 'zap', ab: [65, 5], vis: avSprongVis([0, 50, 65], { lab: ['10 × 5', '?'] }), mis: g => g[2] === 10 || g[2] === 3 ? 'de-hap' : 'de-tafel', waarom: '10 keer en 3 keer is 13 keer.' }));
    await a.vraag(avN('Nullen niet vergeten!', 80, { w: 'knal', ab: [560, 7], v: '560 : 7 =', mis: avM(80, [[8, 'ta-nul'], [800, 'ta-nul']], 'de-tafel'), waarom: '56 : 7 = 8, en dan de nul.', stappen: [['56 : 7 = <b>8</b>.'], ['Het zijn 56 tientallen. Dus 8 tientallen: <b>80</b>.']] }));
    await a.vraag(avN('Nu helemaal zelf. Neem eerst een grote hap!', 16, { w: 'zap', ab: [64, 4], v: '64 : 4 =', mis: avM(16, [[10, 'de-hap'], [6, 'de-hap'], [15, 'de-tafel'], [17, 'de-tafel']], 'de-hap'), stappen: deH(64, 4), waarom: '40 en 24. 10 keer en 6 keer.' }));
    a.figuren(['slijm', 'wow'], ['zap', 'trots']);
    await a.zeg('slijm', 'wow', 'Alle post is… weg! In één <b>middag</b>! Dit is de snelste dag… van mijn leven.', { geluid: 'feest', fx: 'vonk', fxn: 50 });
    await a.zeg('zap', 'lach', 'Snel hè? We zijn nog geen seizoen verder!');
  },
  gen(niv) {
    if (niv <= 1) { const b = rnd(2, 5), c = rnd(11, 15), a = b * c; return avNN(`Neem eerst een hap van 10 × ${b}.`, [[`10 × ${b} =`, 10 * b], ['nog over:', a - 10 * b], [`${a} : ${b} =`, c]], { ab: [a, b], w: 'zap', som: `10*${b};${a}-10*${b};${a}/${b}`, mis: g => g[2] === c - 10 || g[2] === 10 ? 'de-hap' : 'de-tafel', stappen: deH(a, b), waarom: `10 keer en nog ${c - 10} keer.` }); }
    if (niv === 2) { const b = rnd(3, 9), t = rnd(2, 9), n = kies([10, 10, 100]), a = b * t * n; return avN('Denk in tientallen of honderdtallen.', t * n, { ab: [a, b], w: 'knal', v: `${fmtBig(a)} : ${b} =`, som: `${a}/${b}`, mis: avM(t * n, [[t, 'ta-nul'], [t * n / 10, 'ta-nul'], [t * n * 10, 'ta-nul']], 'de-tafel'), waarom: `${b * t} : ${b} = ${t}, en dan de ${n === 10 ? 'nul' : 'twee nullen'}.`, stappen: [[`${b * t} : ${b} = <b>${t}</b>.`], [`Zet de ${n === 10 ? 'nul' : 'nullen'} er weer achter: <b>${t * n}</b>.`]] }); }
    if (niv === 3) { const b = rnd(3, 8), c = rnd(12, 29), a = b * c, [t, w] = Math.random() < .4 ? kies([[`${a} kinderen gaan in groepjes van ${b}. Hoeveel groepjes?`, 'slijm'], [`Tio Koko doet ${a} eieren in doosjes van ${b}. Hoeveel doosjes zijn dat?`, 'koko']]) : ['Neem een grote hap!', 'zap']; return avN(t, c, { ab: [a, b], w, v: t.startsWith('Neem') ? `${a} : ${b} =` : '', som: `${a}/${b}`, mis: avM(c, [[10, 'de-hap'], [20, 'de-hap'], [c - 10, 'de-hap'], [c + 1, 'de-tafel'], [c - 1, 'de-tafel'], [a - b, 'de-keer']], 'de-hap'), stappen: deH(a, b), waarom: `${c} × ${b} = ${a}.` }); }
    if (Math.random() < .5) { const b = rnd(3, 9), t = rnd(2, 9), a = b * t * 100; return avN('Allebei met nullen! Streep er samen eentje weg.', t * 10, { ab: [a, b * 10], w: 'knal', v: `${fmtBig(a)} : ${b * 10} =`, som: `${a}/${b * 10}`, mis: avM(t * 10, [[t, 'ta-nul'], [t * 100, 'ta-nul']], 'de-tafel'), waarom: `${fmtBig(a / 10)} : ${b} = ${t * 10}.`, stappen: [[`Haal bij allebei één nul weg: ${fmtBig(a / 10)} : ${b}. Dat is even veel!`], [`${b * t} : ${b} = ${t}. Dus ${fmtBig(a / 10)} : ${b} = <b>${t * 10}</b>.`]] }); }
    const b = rnd(3, 8), c = rnd(12, 24), r = rnd(1, b - 1), a = b * c + r; return deRV('Grote hap, kleine hap… en een restje voor Mek!', a, b, { w: 'mek', m: 'hart', mis: g => g[0] === c ? 'de-rest' : 'de-hap', stappen: [...deH(a - r, b).slice(0, 2), [`Dat is ${c} keer. En er blijft <b>${r}</b> over.`]] });
  },
  leguit: () => [
    { f: '72 : 6. Ik hap 60 weg, dat is 10 keer. Klaar! Antwoord: 10.', vis: avSprongVis([0, 60, 72], { lab: ['10 × 6', '?'] }), kies: [['Er zijn er nog 12 over. Dat is 2 keer. Dus 12.', true, 'Er lagen nog 12 brieven onder mijn hiel! Gelukkig, het was de verjaardagskaart van oma Sok.'], ['Klopt, 10.', false, 'En die 12 brieven die daar liggen? Die hou ik als kussentje.'], ['Het is 60.', false, 'Zestig tassen? Ik heb maar één rug.']] },
    { f: '4.800 : 8 is 6. Want 48 : 8 is 6. Sok is slim!', vis: avS('4.800 : 8'), kies: [['Het zijn 48 honderdtallen. Dus 600.', true, 'Sok is bijna slim! Ik was twee nullen kwijt. Ze waren weggerold.'], ['Heel goed, 6.', false, 'Dan krijgen 8 mensen elk 6 euro van mijn 4.800 euro. Waar is de rest? BLIK?!'], ['Het is 60.', false, 'Ik reken terug: 60 × 8 is 480. Hm. Dat past tien keer in 4.800.']] },
    { f: 'Tip voor de slakkenpost:', zin: 'Neem eerst een zo [] mogelijke hap. Daarna doe je de [] ook nog.', stukjes: ['groot', 'rest'], extra: ['vies', 'deur'], ja: 'Groot en rest! Ik ga juf Slijm helpen. Ik word postsok.' }
  ],
  async slot(a) { a.figuren(['slijm', 'hart'], ['zap', 'blij']); await a.zeg('slijm', 'hart', 'Voor jou… heb ik ook een brief.'); await a.zeg('zap', 'blij', 'Wat staat erin?', { toon: '<span class="brem groot">💌</span>' }); await a.zeg('slijm', 'lach', '"Gefeliciteerd met je <b>eerste verjaardag</b>." …Hij was iets te laat.', { geluid: 'boing' }); }
};
avontuur('rekenen/delen', { titel: 'Het deelavontuur', ico: '🥕', gids: 'blik', intro: 'Ik ben Ridder Blik, de eerlijkste verdeler van het land. Eén voor jou, negentien voor mij. …Hoezo is dat niet eerlijk?', h: [DEH1, DEH2, DEH3] });
