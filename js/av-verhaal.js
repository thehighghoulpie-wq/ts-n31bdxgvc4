'use strict';
/* =====================================================================
   Avontuur: verhaaltjessommen kraken (vh1-vh3)
   Drie vragen: Wat weet ik? Wat vragen ze? Welke som zit erin?
   Elke som heeft een balkplaatje (vhBalk) en q.som voor de controle.
   ===================================================================== */
const VHT = { '+': '+', '-': '−', '*': '×', '/': ':' };
/** Balkplaatje: o = '+','-','*','/' of 'v' (verschil); ? staat op de plek van het antwoord */
function vhBalk(o, a, b, uit) {
  const W = 520, K = ['#FFC93C', '#7CC7F5', '#FF9CC1', '#8BDCA8'], q = uit == null ? '?' : fmtBig(uit), T = (x, y, s, c = '#2B2257', g = 22) => `<text x="${x}" y="${y}" text-anchor="middle" font-family="Fredoka" font-weight="700" font-size="${g}" fill="${c}">${s}</text>`,
    R = (x, y, w, k, s, x2 = '') => `<rect x="${x}" y="${y}" width="${w}" height="46" rx="10" fill="${k}" stroke="#2B2257" stroke-width="3" ${x2}/>${T(x + w / 2, y + 31, s, s === q ? '#C42F6B' : '#2B2257')}`,
    H = (x1, x2, y, s, op) => `<path d="M${x1} ${y}v${op ? -9 : 9}H${x2}v${op ? 9 : -9}" fill="none" stroke="#6C4CF0" stroke-width="3.5"/>${T((x1 + x2) / 2, op ? y - 16 : y + 32, s, s === q ? '#C42F6B' : '#4B34C4', 24)}`;
  let s = '', h = 120; const L = 20, B = W - 40;
  if (o === '+') { const p = Math.max(.22, Math.min(.78, a / (a + b))) * B; s = R(L, 14, p, K[0], fmtBig(a)) + R(L + p, 14, B - p, K[1], fmtBig(b)) + H(L, L + B, 66, q); }
  else if (o === '-') { const p = Math.max(.22, Math.min(.78, b / a)) * B; h = 124; s = H(L, L + B, 48, fmtBig(a), 1) + R(L, 56, B - p, K[0], q) + R(L + B - p, 56, p, '#D9D5EA', '− ' + fmtBig(b), 'stroke-dasharray="7 6"'); }
  else if (o === 'v') { const p = Math.max(.25, Math.min(.8, b / a)) * B; h = 130; s = R(L, 10, B, K[0], fmtBig(a)) + R(L, 70, p, K[1], fmtBig(b)) + H(L + p, L + B, 74, q); }
  else if (o === '*') { const n = Math.min(a, 8), w = B / n; for (let i = 0; i < n; i++) s += R(L + i * w, 14, w, K[i % 2], a > 8 && i === 6 ? '…' : b); s += H(L, L + B, 66, q) + T(W - 40, 98, a > 8 ? a + ' keer' : '', '#6C4CF0', 16); }
  else { const n = Math.min(b, 8), w = B / n; h = 124; s = H(L, L + B, 48, fmtBig(a), 1); for (let i = 0; i < n; i++) s += R(L + i * w, 56, w, K[i % 2], q); }
  return `<svg class="av-lijn vhb" viewBox="0 0 ${W} ${h}" role="img" aria-label="balk">${s}</svg>`;
}
/** Verdelen in groepjes van b: hoe vaak past het? */
const vhPas = (a, b, uit) => { const n = Math.min(uit, 8), w = 480 / n; return `<svg class="av-lijn vhb" viewBox="0 0 520 130" role="img" aria-label="balk"><path d="M20 40v-9H500v9" fill="none" stroke="#6C4CF0" stroke-width="3.5"/><text x="260" y="24" text-anchor="middle" font-family="Fredoka" font-weight="700" font-size="24" fill="#4B34C4">${fmtBig(a)}</text>${Array.from({ length: n }, (_, i) => `<rect x="${20 + i * w}" y="48" width="${w}" height="46" rx="10" fill="${i % 2 ? '#7CC7F5' : '#FFC93C'}" stroke="#2B2257" stroke-width="3"/><text x="${20 + i * w + w / 2}" y="79" text-anchor="middle" font-family="Fredoka" font-weight="700" font-size="22" fill="#2B2257">${i === n - 1 && n > 2 ? '…' : b}</text>`).join('')}<text x="260" y="122" text-anchor="middle" font-family="Fredoka" font-weight="700" font-size="20" fill="#C42F6B">hoe vaak past ${b} erin?</text></svg>`; };

/** Verhaaltjes met één som. n = [a, b]; z = zinnen; v = vraag; wat = waar het om gaat */
const VH1T = [
  { o: '+', wat: 'hoeveel het er samen zijn', z: (a, b) => [`Mek eet <b>${a}</b> koekjes.`, `Daarna vindt hij er nog <b>${b}</b>, en die gaan ook op.`], v: 'Hoeveel koekjes at Mek in totaal?', eh: 'koekjes', w: 'mek' },
  { o: '+', wat: 'hoeveel het er samen zijn', z: (a, b) => [`Blik heeft <b>${a}</b> medailles.`, `Op zondag krijgt hij er <b>${b}</b> bij.`], v: 'Hoeveel medailles heeft Blik nu?', eh: 'medailles', w: 'blik' },
  { o: '+', wat: 'hoeveel het er samen zijn', z: (a, b) => [`In de zaal zitten <b>${a}</b> kinderen.`, `Er komen nog <b>${b}</b> kinderen binnen.`], v: 'Hoeveel kinderen zitten er nu in de zaal?', eh: 'kinderen', w: 'slijm' },
  { o: '-', wat: 'hoeveel er overblijven', z: (a, b) => [`Op de kar van Koko liggen <b>${a}</b> kokosnoten.`, `Er rollen er <b>${b}</b> af.`], v: 'Hoeveel kokosnoten liggen er nog op de kar?', eh: 'kokosnoten', w: 'koko' },
  { o: '-', wat: 'hoeveel er overblijven', z: (a, b) => [`Het boek van Juf Slijm heeft <b>${a}</b> bladzijden.`, `Ze heeft er al <b>${b}</b> gelezen.`], v: 'Hoeveel bladzijden moet ze nog?', eh: 'bladzijden', w: 'slijm' },
  { o: 'v', wat: 'hoe groot het verschil is', z: (a, b) => [`Zap rijdt <b>${a}</b> rondjes.`, `Blik rent er <b>${b}</b>.`], v: 'Hoeveel rondjes doet Zap meer dan Blik?', eh: 'rondjes', w: 'zap' },
  { o: '*', wat: 'hoeveel het er samen zijn', z: (a, b) => [`Koko vult <b>${a}</b> dozen.`, `In elke doos gaan <b>${b}</b> mango's.`], v: 'Hoeveel mango\'s zijn dat samen?', eh: 'mango\'s', w: 'koko' },
  { o: '*', wat: 'hoeveel het er samen zijn', z: (a, b) => [`Knip maakt <b>${a}</b> jassen.`, `Op elke jas naait hij <b>${b}</b> knopen.`], v: 'Hoeveel knopen heeft hij nodig?', eh: 'knopen', w: 'knip' },
  { o: '*', wat: 'hoeveel het er samen zijn', z: (a, b) => [`Wela koopt <b>${a}</b> kaartjes.`, `Eén kaartje kost <b>${b}</b> euro.`], v: 'Hoeveel euro moet Wela betalen?', eh: 'euro', w: 'wela' },
  { o: '/', wat: 'hoeveel ieder krijgt', z: (a, b) => [`Er zijn <b>${a}</b> aardbeien.`, `<b>${b}</b> vrienden verdelen ze eerlijk.`], v: 'Hoeveel aardbeien krijgt ieder?', eh: 'aardbeien', w: 'mek' },
  { o: '/', wat: 'hoeveel groepjes je kunt maken', pas: 1, z: (a, b) => [`Zap heeft <b>${a}</b> stickers.`, `Op één bladzijde passen er <b>${b}</b>.`], v: 'Hoeveel bladzijden plakt ze vol?', eh: 'bladzijden', w: 'zap' },
  { o: '/', wat: 'hoeveel groepjes je kunt maken', pas: 1, z: (a, b) => [`Professor Knal heeft <b>${a}</b> flesjes.`, `Ze zet ze in rijen van <b>${b}</b>.`], v: 'Hoeveel rijen worden dat?', eh: 'rijen', w: 'knal' }
];
const VHON = [[14, 'Het is vandaag <b>14</b> mei.'], [31, 'Buiten is het <b>31</b> graden.'], [3, 'De helm van Blik weegt <b>3</b> kilo.'], [9, 'De winkel gaat om <b>9</b> uur open.'], [2, 'Sok heeft <b>2</b> gaten.'], [100, 'Het gebeurde <b>100</b> meter van het strand.'], [11, 'Er kwaakten <b>11</b> kikkers.'], [25, 'Harrie de snor is <b>25</b> centimeter lang.']];
const vhU = (o, a, b) => o === '+' ? a + b : o === '-' || o === 'v' ? a - b : o === '*' ? a * b : a / b;
const vhS = (o, a, b) => `${fmtBig(a)} ${VHT[o === 'v' ? '-' : o]} ${fmtBig(b)}`;
const vhB = (t, a, b, uit) => t.pas ? vhPas(a, b, a / b) : vhBalk(t.o, a, b, uit);
function vhGet(o, g) {
  if (o === '*') return [rnd(3, 9), rnd(3, g ? 12 : 9)]; if (o === '/') { const b = rnd(3, 9), q = rnd(3, g ? 12 : 9); return [b * q, b]; }
  if (!g) { const a = rnd(12, 48), b = rnd(4, 11); return [a, b]; } if (o === '+') return [rnd(120, 780), rnd(45, 190)]; const a = rnd(210, 890); return [a, rnd(35, 180)];
}
/** Maak een verhaaltje. o.g groot, o.onzin zin die er niet toe doet */
function vhMaak(o = {}) {
  const t = o.t || kies(o.uit ? VH1T.filter(o.uit) : VH1T), [a, b] = vhGet(t.o, o.g), on = o.onzin ? kies(VHON.filter(x => x[0] !== a && x[0] !== b)) : null, z = t.z(a, b); if (on) z.splice(rnd(0, z.length), 0, on[1]);
  return { t, a, b, on, r: vhU(t.o, a, b), tekst: z.join(' '), som: `${a}${t.o === 'v' ? '-' : t.o}${b}` };
}
const vhStap = s => [[`Wat weet ik? <b>${fmtBig(s.a)}</b> en <b>${fmtBig(s.b)}</b>. Wat vragen ze? ${s.t.v}`], [`Teken het. Je zoekt ${s.t.wat}.`, vhB(s.t, s.a, s.b)], [`Dus: ${vhS(s.t.o, s.a, s.b)} = <b>${fmtBig(s.r)}</b>.`]];
const vhMis = s => avM(s.r, [...['+', '-', '*', '/'].filter(o => VHT[o] !== VHT[s.t.o === 'v' ? '-' : s.t.o]).map(o => [vhU(o, s.a, s.b), 'vh-som']), ...(s.on ? [s.on[0] + s.a, s.on[0] + s.b, s.on[0] + s.r, Math.abs(s.r - s.on[0]), s.on[0] * s.a, s.on[0] * s.b].map(x => [x, 'vh-onzin']) : []), [s.a, 'vh-vraag'], [s.b, 'vh-vraag']], 'telfout');
const vhQ = (s, o = {}) => avN(`${s.tekst} <b class="vh-v">${s.t.v}</b>`, s.r, { w: s.t.w, na: s.t.eh, l: 5, som: s.som, mis: vhMis(s), balk: vhB(s.t, s.a, s.b), onz: s.on && s.on[1], vraagz: s.t.v, waarom: `Je zoekt ${s.t.wat}: ${vhS(s.t.o, s.a, s.b)} = ${fmtBig(s.r)}.`, stappen: vhStap(s), ...o });

wding('loep', k => `<path d="M62 62L88 88" stroke="${k('#7A3A17')}" stroke-width="15" stroke-linecap="round"/><circle cx="42" cy="42" r="32" fill="#DFF3FF" stroke="${k('#FFC93C')}" stroke-width="9"/><path d="M34 36q0-10 9-10 9 0 9 8 0 6-9 11v6M43 60v1" stroke="${k('#D8396F')}" stroke-width="6" fill="none" stroke-linecap="round" stroke-linejoin="round"/>`);
wding('kast', k => `<rect x="12" y="10" width="76" height="80" rx="8" fill="${k('#8A5BD6')}"/><rect x="18" y="16" width="30" height="33" rx="5" fill="${k('#FFC93C')}"/><rect x="52" y="16" width="30" height="33" rx="5" fill="${k('#7CC7F5')}"/><rect x="18" y="53" width="30" height="33" rx="5" fill="${k('#FF9CC1')}"/><rect x="52" y="53" width="30" height="33" rx="5" fill="${k('#8BDCA8')}"/><path d="M33 25v15M25.500 32.500h15M60 32.500h14M27 63l12 13M39 63L27 76" stroke="#2B2257" stroke-width="4.500" stroke-linecap="round"/><circle cx="67" cy="64" r="3" fill="#2B2257"/><circle cx="67" cy="76" r="3" fill="#2B2257"/><path d="M20 90v5M80 90v5" stroke="${k('#5B34A8')}" stroke-width="7"/>`);
wding('koektrommel', k => `<path d="M16 40H84L80 88Q50 98 20 88Z" fill="${k('#E0457B')}"/><rect x="11" y="28" width="78" height="15" rx="7" fill="${k('#B52C5E')}"/><circle cx="50" cy="23" r="7" fill="${k('#FFC93C')}"/><circle cx="50" cy="66" r="15" fill="${k('#E8B46A')}"/><circle cx="45" cy="62" r="2.600" fill="${k('#5B3F0A')}"/><circle cx="55" cy="64" r="2.600" fill="${k('#5B3F0A')}"/><circle cx="48" cy="72" r="2.600" fill="${k('#5B3F0A')}"/>`);

avMis({
  'vh-som': { ouder: 'Kiest bij een verhaaltjessom de verkeerde soort som (bijvoorbeeld plus in plaats van keer).', tip: 'Laat je kind het verhaal eerst natekenen of naspelen met spulletjes. Pas dan rekenen.', uit: [
    q => ({ w: 'slijm', m: 'denk', t: 'Je rekende netjes. Maar het was een… <b>andere soort</b> som. Kijk eens naar het verhaal als plaatje.', vis: q.balk || '' }),
    () => ({ w: 'zap', m: 'idee', t: 'Speel het na! Komt er iets <b>bij</b>? Plus. Gaat er iets <b>weg</b>? Min. Steeds <b>evenveel</b>? Keer. Eerlijk <b>verdelen</b>? Delen.', vis: '' }),
    () => ({ w: 'mek', m: 'lach', t: 'Ik vraag altijd: wordt het <b>meer</b> of <b>minder</b>? Als er koekjes rollen en ik heb er daarna meer… dan klopt er iets niet. Helaas.', vis: '' })] },
  'vh-onzin': { ouder: 'Gebruikt een getal uit het verhaal dat er niet toe doet.', tip: 'Laat je kind onzin-zinnen wegstrepen met een potlood.', uit: [
    q => ({ w: 'zap', m: 'wijs', t: `Je trapte in een <b>nepgetal</b>! ${q.onz ? `"${q.onz}" Leuk om te weten, maar heb je het nodig voor de vraag?` : 'Niet elk getal in een verhaal doet mee.'}`, vis: '' }),
    () => ({ w: 'blik', m: 'zweet', t: 'Ik vertel nu eenmaal graag <b>extra dingen</b>. Hoe zwaar mijn helm is, bijvoorbeeld. Streep alles weg wat niet bij de vraag hoort!', vis: '' }),
    q => ({ w: 'slijm', m: 'denk', t: `Lees eerst de vraag: "${q.vraagz || 'Wat willen ze weten?'}" En zoek dan alleen… de getallen die daar iets over vertellen.`, vis: '' })] },
  'vh-vraag': { ouder: 'Geeft een getal dat wel in het verhaal staat, maar geen antwoord is op de vraag.', tip: 'Laat je kind het antwoord als hele zin zeggen: "Mek at in totaal 17 koekjes."', uit: [
    q => ({ w: 'slijm', m: 'denk', t: `Dat getal… staat al in het verhaal. Maar ze vragen iets <b>nieuws</b>. ${q.vraagz ? `Namelijk: "${q.vraagz}"` : ''}`, vis: q.balk || '' }),
    () => ({ w: 'zap', m: 'idee', t: 'Zeg je antwoord als een <b>hele zin</b>. Klinkt het raar? Dan was dat niet de vraag.', vis: '' }),
    () => ({ w: 'mek', m: 'lach', t: 'Als het antwoord al in het verhaal stond, was het geen som, maar een <b>cadeautje</b>. Zo aardig zijn ze meestal niet.', vis: '' })] },
  'vh-half': { ouder: 'Stopt bij een som met twee stappen al na de eerste stap.', tip: 'Vraag na de eerste som: "Is dit al het antwoord op de vraag?"', uit: [
    q => ({ w: 'zap', m: 'wow', t: `Goed begin! Stap 1 heb je. Maar je bent er nog <b>niet</b>. ${q.vraagz ? `De vraag was: "${q.vraagz}"` : 'Lees de vraag nog eens.'}`, vis: '' }),
    () => ({ w: 'blik', m: 'zweet', t: 'Dit herken ik. Ik stop ook altijd na één schoen. Er was nog een <b>tweede</b>. Welk getal uit het verhaal heb je nog niet gebruikt?', vis: '' }),
    q => ({ w: 'slijm', m: 'denk', t: 'Rustig. Stap één… en dan stap twee. Schrijf het tussenantwoord even op.', vis: q.stap1 ? avS(q.stap1 + '<br>en dan…') : '' })] },
  'vh-rest': { ouder: 'Kijkt bij een deelsom met rest niet wat de rest in het verhaal betekent.', tip: 'Vraag: "Wat gebeurt er met degene die overblijft?"', uit: [
    () => ({ w: 'koko', m: 'schrik', t: 'Er staat nog iemand op de kade te zwaaien! Wie <b>overblijft</b>, wil ook mee. Of niet?', vis: '' }),
    () => ({ w: 'zap', m: 'denk', t: 'Reken eerst uit wat er overblijft. En kijk dan in het verhaal: heb je er <b>eentje extra</b> nodig, of telt de rest <b>niet mee</b>?', vis: '' }),
    () => ({ w: 'mek', m: 'idee', t: 'Mensen kun je niet achterlaten: dan komt er een <b>extra</b> boot. Een half gevulde doos kun je niet verkopen: die telt <b>niet</b>. Een half koekje… geef maar aan mij.', vis: '' })] }
});

/* =====================================================================
   VERHAAL 1. Blik praat te veel: wat weet ik, wat vragen ze?
   ===================================================================== */
const VHH1 = {
  id: 'vh1', titel: 'Blik praat te veel', ico: '🔎', kan: 'Een verhaaltjessom kraken: wat weet ik, en wat vragen ze?', decor: 'markt', prijs: 'loep', prijsnaam: 'De verhalenloep',
  async verhaal(a) {
    a.figuren(['mek', 'feral'], ['blik', 'trots']);
    await a.zeg('mek', 'feral', 'Blik! Jij hebt koekjes gekocht! <b>Hoeveel?!</b>');
    await a.zeg('blik', 'trots', 'Ha! Ga zitten. Het was dinsdag. Buiten was het 31 graden. Mijn helm weegt 3 kilo, dus ik zweette als een otter…');
    await a.zeg('mek', 'zweet', 'De koekjes, Blik.');
    await a.zeg('blik', 'zeker', 'Er vlogen 11 meeuwen. Eentje heette Gerrit. Ik kocht <b>4 zakken</b>. De mevrouw had een rode hoed. In elke zak zaten <b>6 koekjes</b>. Toen kwam er een hond, en…', { geluid: 'trom' });
    await a.zeg('mek', 'war', '31… 3… 11… 4… 6… GERRIT… Mijn hoofd! Het is een <b>getallensoep</b>!', { geluid: 'boing', schud: 1, toon: '<div class="av-kaart">31 &nbsp; 3 &nbsp; 11 &nbsp; 4 &nbsp; 6 &nbsp; 🐦</div>' });
    await a.zeg('zap', 'cool', 'Rustig, Mek. Er zit een som <b>verstopt</b> in dit verhaal. Ik weet hoe je die vindt. Met drie vragen.', { toon: '<div class="av-kaart">1. Wat <b>weet</b> ik?<br>2. Wat <b>vragen</b> ze?<br>3. Welke <b>som</b> zit erin?</div>' });
  },
  async ontdek(a) {
    await a.doe('markeer', { wie: 'zap', fasen: ['vraag', 'weet'], vraag: 'Begin altijd bij de <b>vraag</b>! Tik op het stukje waar ze iets willen weten.', zin: [['Het was dinsdag.', 'onzin'], ['Buiten was het 31 graden.', 'onzin', 'Lekker warm! Maar helpt het je om koekjes te tellen? Nee.'], ['Blik kocht 4 zakken.', 'weet'], ['Er vlogen 11 meeuwen.', 'onzin', 'Gerrit is een prima meeuw. Maar hij is geen koekje.'], ['In elke zak zaten 6 koekjes.', 'weet'], ['Hoeveel koekjes heeft Blik?', 'vraag']], na: { vraag: ['zap', 'blij', 'Nu weet je wat je zoekt: <b>koekjes</b>! Tik dan nu op alles wat over de koekjes gaat.'] }, goed: () => true });
    await a.zeg('zap', 'trots', 'Kijk eens wat er overblijft. Al die soep… en dit is de hele som!', { toon: avS('4 zakken<br>6 koekjes per zak') });
    await a.kies('mek', 'denk', 'Dus… wat deden we met de meeuwen en die 31 graden?', [['Weggestreept. Die heb je niet nodig.', true, ['mek', 'blij', 'Dag Gerrit! Je was een prachtige meeuw. Maar je zat in de weg van mijn koekjes.']], ['Erbij geteld.', false, ['zap', 'lach', '31 graden plus 11 meeuwen is… 42 wat? Graadmeeuwen?']]]);
  },
  async kijk(a) {
    await a.zeg('zap', 'blij', 'Ik doe er eentje hardop.', { toon: '<div class="av-kaart">Koko wordt om 7 uur wakker. Op zijn kar liggen 40 kokosnoten. Er rollen er 12 af. Hoeveel liggen er nog op de kar?</div>' });
    await a.zeg('zap', 'denk', '<b>Wat vragen ze?</b> Hoeveel er nog op de kar liggen. Dat ga ik zoeken.', { toon: '<div class="av-kaart">Koko wordt om 7 uur wakker. Op zijn kar liggen 40 kokosnoten. Er rollen er 12 af. <mark class="vr">Hoeveel liggen er nog op de kar?</mark></div>', geluid: 'plop' });
    await a.zeg('zap', 'denk', '<b>Wat weet ik?</b> 40 op de kar. 12 eraf. En dat hij om 7 uur opstaat? <b>Boeiend</b>. Streep erdoor.', { toon: '<div class="av-kaart"><s>Koko wordt om 7 uur wakker.</s> <mark>Op zijn kar liggen 40 kokosnoten. Er rollen er 12 af.</mark> <mark class="vr">Hoeveel liggen er nog op de kar?</mark></div>', geluid: 'snij' });
    await a.zeg('zap', 'idee', '<b>Welke som?</b> Ik teken het als een balk. Er gaat een stuk af. Dus min!', { toon: vhBalk('-', 40, 12), geluid: 'plop' });
    await a.zeg('zap', 'trots', '40 − 12 = <b>28</b>. En ik zeg het als hele zin: er liggen nog 28 kokosnoten op de kar.', { toon: vhBalk('-', 40, 12, 28), geluid: 'tover' });
    await a.kies('koko', 'denk', 'Waarom moet het in een hele zin?', [['Dan hoor je of je echt de vraag beantwoordt.', true, ['koko', 'snap', '"Er liggen nog 7 uur op de kar." Haha! Ja, dan hoor je het meteen.']], ['Omdat dat netjes is.', false, ['zap', 'blij', 'Ook dat. Maar vooral: als de zin raar klinkt, klopt er iets niet!']]]);
  },
  async samen(a) {
    await a.doe('markeer', { wie: 'zap', fasen: ['vraag', 'weet', 'onzin'], vraag: 'Kraak dit verhaal. Eerst de vraag!', zin: [['Knip is al 2 dagen aan het naaien.', 'onzin', 'Knap van Knip. Maar het gaat over knopen!'], ['Hij maakt 5 jassen.', 'weet'], ['Op elke jas komen 4 knopen.', 'weet'], ['Zijn schaar kostte 8 euro.', 'onzin', 'Een goede koop. Maar geen knoop.'], ['Hoeveel knopen heeft hij nodig?', 'vraag']], na: { vraag: ['zap', 'blij', 'Je zoekt knopen. Wat weet je over knopen?'], weet: ['zap', 'cool', 'En nu de rommel. Tik de <b>onzin</b> weg!'] }, goed: () => true });
    await a.vraag(avN('5 jassen, op elke jas 4 knopen. <b>Hoeveel knopen heeft Knip nodig?</b>', 20, { w: 'knip', na: 'knopen', balk: vhBalk('*', 5, 4), vraagz: 'Hoeveel knopen heeft Knip nodig?', mis: avM(20, [[9, 'vh-som'], [1, 'vh-som'], [40, 'vh-onzin']], 'telfout'), waarom: '5 keer 4 is 20.' }));
    await a.vraag(avN('Het is 14 mei. Zap reed gisteren <b>23</b> rondjes en vandaag <b>9</b>. <b>Hoeveel rondjes reed ze samen?</b>', 32, { w: 'zap', na: 'rondjes', balk: vhBalk('+', 23, 9), onz: 'Het is 14 mei.', vraagz: 'Hoeveel rondjes reed ze samen?', mis: avM(32, [[14, 'vh-som'], [46, 'vh-onzin'], [37, 'vh-onzin']], 'telfout'), waarom: '23 + 9 = 32. De datum doet niet mee.' }));
    a.figuren(['mek', 'feral'], ['blik', 'oeps']);
    await a.zeg('mek', 'feral', '4 zakken van 6. Dat zijn <b>24 KOEKJES</b>! Blik! Waar zijn ze?!', { geluid: 'feest', toon: vhBalk('*', 4, 6, 24) });
    await a.zeg('blik', 'oeps', 'Dat probeerde ik je de hele tijd te vertellen. Gerrit de meeuw…');
    await a.zeg('mek', 'schrik', '…NEE.');
    await a.zeg('blik', 'sip', '…heeft ze <b>opgegeten</b>.', { geluid: 'donder', schud: 1 });
  },
  gen(niv) {
    if (niv <= 1) { const s = vhMaak({ onzin: 1 }), o = [s.on[0], s.a, s.b], g = `${s.a} en ${s.b}`; return avKT(`${s.tekst} <b class="vh-v">${s.t.v}</b><br><br>Welke getallen heb je <b>nodig</b>?`, g, [[`${s.a} en ${o[0]}`, 'vh-onzin'], [`${o[0]} en ${s.b}`, 'vh-onzin']], { w: 'zap', onz: s.on[1], vraagz: s.t.v, som: `'${g}'`, waarom: `"${strip(s.on[1])}" heeft niks met de vraag te maken.`, stappen: [[`De vraag is: ${s.t.v}`], [`"${s.on[1]}" helpt daar niet bij. Weg ermee! Je houdt over: <b>${g}</b>.`]] }); }
    if (niv === 2) { const s = vhMaak({}), w = s.t.wat, an = shuffle(['hoeveel het er samen zijn', 'hoeveel er overblijven', 'hoeveel ieder krijgt', 'hoe groot het verschil is', 'hoeveel groepjes je kunt maken'].filter(x => x !== w)).slice(0, 2); return avKT(`${s.tekst} <b class="vh-v">${s.t.v}</b><br><br>Wat moet je <b>uitrekenen</b>?`, cap(w) + '.', an.map(x => [cap(x) + '.', 'vh-vraag']), { w: s.t.w, balk: vhB(s.t, s.a, s.b), vraagz: s.t.v, som: `'${cap(w)}.'`, waarom: `Ze vragen: ${s.t.v}`, stappen: [[`Lees alleen de vraag: <b>${s.t.v}</b>`], [`Je zoekt dus <b>${w}</b>.`, vhB(s.t, s.a, s.b)]] }); }
    return vhQ(vhMaak({ onzin: niv >= 4 }));
  },
  leguit: () => [
    { f: '"Mek is 5 jaar. Hij eet 3 peren en 2 appels. Hoeveel stuks fruit?" Dat is 5 + 3 + 2 = 10!', kies: [['Zijn leeftijd is geen fruit. 3 + 2 = 5.', true, 'Dus ik mag geen jaren eten? Ze smaakten ook een beetje oud.'], ['Klopt, 10.', false, 'Dan zit er 5 jaar in zijn buik. Dat is vast de reden dat hij zo boert.'], ['Het is 5 − 3.', false, 'Er gaat toch niks weg? Of… keek ik even niet?']] },
    { f: 'Ik begin altijd bij het eerste getal. Dan plus het tweede. De vraag lees ik nooit. Scheelt tijd!', kies: [['Begin juist bij de vraag. Dan weet je wat je zoekt.', true, 'Eerst de vraag! Dat verklaart waarom ik gisteren "blauw" antwoordde op "hoe laat is het".'], ['Slim, dat gaat sneller.', false, 'Snel klaar! En alles fout. Dan ben ik wel als eerste fout.'], ['Begin bij het laatste getal.', false, 'Achterstevoren dan? Zo trek ik mezelf ook aan. Met de hiel voorop.']] },
    { f: 'Op mijn vergrootglas:', zin: 'Eerst lees ik de []. Wat ik niet nodig heb, streep ik [].', stukjes: ['vraag', 'weg'], extra: ['krant', 'roze'], ja: 'Vraag en weg! En Gerrit ook weg. Sorry, Gerrit.' }
  ],
  async slot(a) { a.figuren(['mek', 'boos'], ['blik', 'blij']); await a.zeg('blik', 'blij', 'Weet je wat, Mek? Ik koop nieuwe koekjes. Dat verhaal moet je ook horen!'); await a.zeg('mek', 'boos', 'Alleen het <b>getal</b>, Blik.'); await a.zeg('blik', 'sip', '…Dertig.'); await a.zeg('mek', 'hart', 'Mooiste verhaal dat je ooit verteld hebt.', { geluid: 'feest' }); }
};

/* =====================================================================
   VERHAAL 2. Baron Gum gumt de tekens weg: welke som zit erin?
   ===================================================================== */
const vhRest = () => { const g = kies([4, 5, 6, 8]), q = rnd(3, 8), r = rnd(1, g - 1), n = g * q + r, op = Math.random() < .55; const [t, v, eh, w] = op ? kies([[`<b>${n}</b> kinderen gaan varen. In een boot passen er <b>${g}</b>.`, 'Hoeveel boten zijn er nodig om iedereen mee te nemen?', 'boten', 'koko'], [`Zap wil <b>${n}</b> foto's inplakken. Op een bladzijde passen er <b>${g}</b>.`, 'Hoeveel bladzijden heeft ze nodig voor alle foto\'s?', 'bladzijden', 'zap']]) : kies([[`Koko heeft <b>${n}</b> mango's. In een volle doos gaan er <b>${g}</b>.`, 'Hoeveel volle dozen kan hij maken?', 'dozen', 'koko'], [`Knip heeft <b>${n}</b> knopen. Voor een jas heeft hij er <b>${g}</b> nodig.`, 'Hoeveel jassen kan hij afmaken?', 'jassen', 'knip']]); const a = op ? q + 1 : q; return avN(`${t} <b class="vh-v">${v}</b>`, a, { w, na: eh, vraagz: v, som: `Math.${op ? 'ceil' : 'floor'}(${n}/${g})`, mis: avM(a, [[op ? q : q + 1, 'vh-rest'], [r, 'vh-rest'], [n * g, 'vh-som'], [n - g, 'vh-som'], [n + g, 'vh-som']], 'telfout'), waarom: `${n} : ${g} = ${q} rest ${r}. ${op ? `Die ${r} ${r === 1 ? 'moet' : 'moeten'} ook mee, dus eentje extra.` : `Met de ${r} die ${r === 1 ? 'overblijft' : 'overblijven'}, krijg je er geen meer vol.`}`, stappen: [[`Deel eerst: ${n} : ${g} = ${q} rest ${r}.`], [op ? `Er ${r === 1 ? 'blijft er 1' : `blijven er ${r}`} over. Die ${r === 1 ? 'wil' : 'willen'} ook mee! Dus eentje extra: <b>${a}</b>.` : `Er ${r === 1 ? 'blijft er 1' : `blijven er ${r}`} over. Dat is niet genoeg voor een hele. Dus <b>${a}</b>.`]] }); };
const VHH2 = {
  id: 'vh2', titel: 'De weggegumde tekens', ico: '🧩', kan: 'Zien of een verhaal plus, min, keer of delen is.', decor: 'toren', prijs: 'kast', prijsnaam: 'De sommenkast',
  async verhaal(a) {
    a.figuren(['slijm', 'blij'], ['gum', 'gek']);
    await a.zeg('slijm', 'blij', 'Kinderen… vandaag maken we sommen. Ik heb ze alle honderd… op het bord geschreven. Dat duurde… <b>drie weken</b>.', { toon: avS('12 + 4<br>20 − 5<br>3 × 6') });
    await a.zeg('gum', 'lach', 'Mwoehaha! Wat een mooi bord. Zonde als iemand de… <b>TEKENS</b> eruit zou gummen!', { geluid: 'trom' });
    await a.zeg('gum', 'aanval', '*GUM GUM GUM*', { toon: avS('12 ▢ 4<br>20 ▢ 5<br>3 ▢ 6'), schud: 1, geluid: 'snij', fx: 'rook', fxn: 50 });
    await a.zeg('slijm', 'schrik', 'Mijn… plusjes!');
    await a.zeg('gum', 'gek', 'Nu weet niemand meer of het plus, min, keer of delen is! 12 en 4 kan nu <b>alles</b> zijn! Hihi!', { toon: avS('12 ▢ 4 = 16? 8? 48? 3?') });
    await a.zeg('zap', 'cool', 'Tenzij je het <b>verhaal</b> kent. Het verhaal verklapt altijd welk teken erin hoort. Kom op!');
  },
  async ontdek(a) {
    await a.zeg('slijm', 'wijs', 'Er zijn maar… <b>vier soorten</b> verhalen. Kijk naar de plaatjes.', { toon: avRij(avKol(vhBalk('+', 12, 4), 'erbij: plus'), avKol(vhBalk('-', 12, 4), 'eraf: min')) + avRij(avKol(vhBalk('*', 4, 12), 'steeds evenveel: keer'), avKol(vhBalk('/', 12, 4), 'eerlijk verdelen: delen')) });
    await a.doe('sorteer', { wie: 'zap', bakken: [{ h: '+', v: '+' }, { h: '−', v: '-' }, { h: '×', v: '*' }, { h: ':', v: '/' }], items: [{ h: '12 koekjes, en er komen er 4 bij', v: '+' }, { h: '12 koekjes, Mek eet er 4 op', v: '-', m: ['mek', 'lach', 'Weg zijn ze! Wat er <b>afgaat</b>, is min.'] }, { h: '12 zakken met elk 4 koekjes', v: '*', m: ['zap', 'denk', '"Met elk 4": steeds evenveel. Dus 4 en 4 en 4… Welk teken is dat?'] }, { h: '12 koekjes eerlijk verdelen over 4 kinderen', v: '/', m: ['zap', 'denk', 'Eerlijk <b>verdelen</b>! Het woord zegt het al.'] }, { h: 'Mek heeft er 12, Blik 4. Hoeveel meer?', v: '-', m: ['zap', 'denk', 'Er staat "meer", maar er komt niks bij! Je zoekt het <b>verschil</b>.'] }, { h: '12 koekjes, 4 op elk bord. Hoeveel borden?', v: '/', m: ['zap', 'denk', 'Hoe vaak past 4 in de 12? Dat is ook delen.'] }], vraag: 'Overal zit een 12 en een 4 in. Maar welk <b>teken</b> hoort erbij?', goed: () => true });
    await a.kies('gum', 'boos', 'Pah! "Meer" betekent plus. Dat weet iedereen!', [['Niet altijd. "Hoeveel meer" is een verschil: min.', true, ['gum', 'schrik', 'Grrr! Hoe weet je dat?! Ik word er <b>kleiner</b> van!']], ['Ja, meer is plus.', false, ['zap', 'denk', 'Dat wil hij je laten denken. Mek 12, Blik 4. Heeft Mek er dan 16 meer? Nee toch!']]]);
  },
  async kijk(a) {
    await a.zeg('slijm', 'blij', 'Let op… een lastige.', { toon: '<div class="av-kaart">Zap heeft 24 stickers. Op één bladzijde passen er 6. Hoeveel bladzijden plakt ze vol?</div>' });
    await a.zeg('slijm', 'denk', 'Komt er iets bij? Nee. Gaat er iets weg? Nee, alles wordt… <b>geplakt</b>.');
    await a.zeg('slijm', 'idee', 'Steeds 6 op een blad. Hoe vaak past 6 in 24? Ik <b>teken</b> het.', { toon: vhPas(24, 6, 4), geluid: 'plop' });
    await a.zeg('slijm', 'trots', '24 : 6 = <b>4</b>. Vier volle bladzijden.', { toon: avS('24 : 6 = 4'), geluid: 'tover' });
    await a.kies('slijm', 'denk', 'Ik controleer altijd… met een omgekeerde som. Welke?', [['4 × 6 = 24', true, ['slijm', 'hart', 'Vier bladzijden met elk zes… is precies vierentwintig. Klopt als een bus.']], ['24 + 6 = 30', false, ['zap', 'denk', '30 stickers? Zoveel had ik er niet! Vier bladzijden van zes…']]]);
  },
  async samen(a) {
    const op = (g, ...f) => ({ k: 'kies', op: shuffle([{ h: g, v: 1 }, ...f.map(x => ({ h: x, v: 0, mis: 'vh-som' }))]), a: 1 });
    await a.vraag({ t: 'Koko vult <b>6</b> kratten. In elk krat gaan <b>8</b> flessen. Hoeveel flessen zijn dat? Welke som is het?', w: 'koko', ...op('6 × 8', '6 + 8', '8 − 6'), balk: vhBalk('*', 6, 8), waarom: 'In elk krat evenveel: keer.' });
    await a.vraag({ t: 'Wela is <b>72</b>. Koko is <b>31</b>. Hoeveel jaar ouder is Wela? Welke som is het?', w: 'wela', m: 'lach', ...op('72 − 31', '72 + 31', '31 × 72'), balk: vhBalk('v', 72, 31), waarom: 'Je zoekt het verschil.' });
    await a.vraag(avN('<b>14</b> kinderen gaan varen. In een boot passen er <b>4</b>. Hoeveel boten zijn er nodig voor iedereen?', 4, { w: 'koko', na: 'boten', vraagz: 'Hoeveel boten zijn er nodig voor iedereen?', mis: avM(4, [[3, 'vh-rest'], [2, 'vh-rest'], [10, 'vh-som'], [18, 'vh-som']], 'telfout'), stappen: [['14 : 4 = 3 rest 2. Drie volle boten.'], ['Maar 2 kinderen staan nog op de kant. Er moet een boot bij: <b>4</b>.']], waarom: '3 volle boten, en eentje voor de laatste 2.' }));
    a.figuren(['gum', 'verlies'], ['slijm', 'trots']);
    await a.zeg('gum', 'verlies', 'Nee! De tekens komen <b>terug</b>! Ik krimp! Straks pas ik in een broekzak!', { toon: avS('12 + 4<br>20 − 5<br>3 × 6'), geluid: 'feest', fx: 'vonk', fxn: 60 });
    await a.zeg('slijm', 'cool', 'Dag Baron. Wil je… het bord nog even <b>schoonmaken</b>? Je bent toch een gum.');
    await a.zeg('gum', 'boos', '…Ik haat dat dat een goed idee is.');
  },
  gen(niv) {
    if (niv <= 1) { const s = vhMaak({}), g = vhS(s.t.o, s.a, s.b), m = VHT[s.t.o === 'v' ? '-' : s.t.o], an = ['+', '−', '×', ':'].filter(x => x !== m).map(x => [`${s.a} ${x} ${s.b}`, 'vh-som']); return avKT(`${s.tekst} <b class="vh-v">${s.t.v}</b><br><br>Welke som zit erin?`, g, shuffle(an).slice(0, 3), { w: s.t.w, balk: vhB(s.t, s.a, s.b), vraagz: s.t.v, som: `'${g}'`, waarom: `Je zoekt ${s.t.wat}: ${g}.`, stappen: vhStap(s) }); }
    if (niv === 2) { const t = kies(VH1T.filter(x => !x.pas && x.o !== 'v')), s = vhMaak({ t }), b = t.o === '/' ? s.b : s.a; const pl = { '+': vhBalk('+', s.a, s.b), '-': vhBalk('-', Math.max(s.a, s.b + 1), s.b), '*': t.o === '*' ? vhBalk('*', s.a, s.b) : vhBalk('*', Math.min(8, s.b), s.a), '/': vhBalk('/', s.a, Math.min(8, s.b)) }; return { t: `${s.tekst} <b class="vh-v">${s.t.v}</b><br><br>Welk plaatje past bij dit verhaal?`, w: s.t.w, k: 'kies', op: shuffle([t.o, ...shuffle(['+', '-', '*', '/'].filter(x => x !== t.o)).slice(0, 2)]).map(o => ({ h: pl[o], v: o, mis: 'vh-som' })), a: t.o, som: `'${t.o}'`, vraagz: s.t.v, waarom: `Je zoekt ${t.wat}. Dat is ${vhS(t.o, s.a, s.b)}.`, stappen: [[`Je zoekt <b>${t.wat}</b>.`], [`Dat ziet er zo uit: ${vhS(t.o, s.a, s.b)}.`, pl[t.o]]] }; }
    if (niv === 3) return vhQ(vhMaak({ g: 1 }));
    if (Math.random() < .6) return vhRest();
    const a = rnd(20, 60), b = rnd(3, 15), om = Math.random() < .5, r = om ? a - b : a + b; return avN(`Blik heeft <b>${a}</b> medailles. Dat zijn er <b>${b}</b> ${om ? 'meer' : 'minder'} dan Zap. <b class="vh-v">Hoeveel medailles heeft Zap?</b>`, r, { w: 'blik', na: 'medailles', l: 3, som: `${a}${om ? '-' : '+'}${b}`, vraagz: 'Hoeveel medailles heeft Zap?', mis: avM(r, [[om ? a + b : a - b, 'vh-som'], [a, 'vh-vraag'], [b, 'vh-vraag']], 'telfout'), balk: vhBalk('v', om ? a : r, om ? r : a, b).replace(om ? `>${r}<` : `>${r}<`, '>?<'), waarom: `Blik heeft er ${om ? 'meer' : 'minder'}, dus Zap heeft er ${om ? 'minder' : 'meer'}: ${r}.`, stappen: [[`Wie heeft de meeste? Blik heeft er ${b} ${om ? 'meer. Dus <b>Blik</b>' : 'minder. Dus <b>Zap</b>'}.`], [`Zap heeft er ${b} ${om ? 'minder' : 'meer'} dan Blik: ${a} ${om ? '−' : '+'} ${b} = <b>${r}</b>.`]] });
  },
  leguit: () => [
    { f: 'Ik heb 4 broers. Elke broer heeft 3 gaten. Dus er zijn 4 + 3 = 7 gaten in de familie.', vis: vhBalk('*', 4, 3), kies: [['Elke broer 3: dat is 4 × 3 = 12.', true, 'Twaalf gaten! Dat verklaart de tocht op familiefeestjes.'], ['Klopt, 7.', false, 'Teen Teun heeft er 3. Hiel Hugo ook. En dan zijn er nog 2 broers over met samen… 1 gat?'], ['4 − 3 = 1.', false, 'Eén gat? Voor de hele familie? Moeten we het delen?']] },
    { f: '"Hoeveel heb jij er meer dan ik?" Meer is plus. Klaar.', kies: [['Je zoekt het verschil. Dat is min.', true, 'Dus "meer" is een valstrik! Wat gemeen. Ik ga even boos in de la liggen.'], ['Ja, meer is plus.', false, 'Jij 10, ik 8. Dan heb jij er 18 meer dan ik? Ineens ben je steenrijk.'], ['Dat is keer.', false, '10 keer 8? Nu heb je er 80 meer. Geef mij dan wat!']] },
    { f: 'In de sommenkast:', zin: 'Steeds evenveel erbij is []. Eerlijk verdelen is [].', stukjes: ['keer', 'delen'], extra: ['plus', 'gemeen'], ja: 'Keer en delen! Ik vond eerlijk verdelen altijd gemeen. Maar dat kwam door Mek.' }
  ],
  async slot(a) { a.figuren(['slijm', 'lach'], ['gum', 'boos']); await a.zeg('gum', 'boos', 'Ik kom terug! En dan gum ik… de <b>GETALLEN</b> weg!'); await a.zeg('slijm', 'lach', 'Dat duurt bij mij… weer drie weken. Koekje erbij?'); await a.zeg('gum', 'stil', '…Ja graag.', { geluid: 'boing' }); }
};

/* =====================================================================
   VERHAAL 3. De code van de koektrommel: twee stappen
   ===================================================================== */
const VH2T = [
  () => { const a = rnd(3, 8), b = rnd(4, 9), c = rnd(3, 9); return { w: 'koko', z: [`Koko koopt <b>${a}</b> dozen met elk <b>${b}</b> mango's.`, `Er zijn er <b>${c}</b> rot.`], v: 'Hoeveel goede mango\'s heeft hij?', eh: 'mango\'s', s1: [a, '*', b, 'alle mango\'s'], s2: x => [x, '-', c], r1: 'Eerst alle mango\'s', r2: 'Dan de rotte eraf' }; },
  () => { const a = rnd(3, 6), b = rnd(4, 9), t = a * b + rnd(4, 20); return { w: 'wela', z: [`Wela heeft <b>${t}</b> euro.`, `Ze koopt <b>${a}</b> kaartjes van <b>${b}</b> euro.`], v: 'Hoeveel euro houdt ze over?', eh: 'euro', s1: [a, '*', b, 'de prijs'], s2: x => [t, '-', x], r1: 'Eerst wat het kost', r2: 'Dan wat er overblijft' }; },
  () => { const c = rnd(3, 8), q = rnd(5, 12), t = c * q, a = rnd(4, t - 4); return { w: 'blik', z: [`Blik heeft <b>${a}</b> medailles in een doos en <b>${t - a}</b> onder zijn bed.`, `Hij hangt ze eerlijk verdeeld over <b>${c}</b> planken.`], v: 'Hoeveel medailles komen er op elke plank?', eh: 'medailles', s1: [a, '+', t - a, 'alle medailles'], s2: x => [x, '/', c], r1: 'Eerst alles bij elkaar', r2: 'Dan verdelen' }; },
  () => { const c = rnd(3, 6), q = rnd(4, 9), x = rnd(3, 9), t = c * q + x; return { w: 'zap', z: [`In een doos zitten <b>${t}</b> stickers.`, `Er zijn er <b>${x}</b> kapot.`, `De rest verdelen <b>${c}</b> vrienden eerlijk.`], v: 'Hoeveel stickers krijgt ieder?', eh: 'stickers', s1: [t, '-', x, 'de goede stickers'], s2: y => [y, '/', c], r1: 'Eerst de kapotte eraf', r2: 'Dan verdelen' }; },
  () => { const a = rnd(3, 8), b = rnd(3, 9), t = a * b + rnd(5, 25); return { w: 'knip', z: [`Knip heeft <b>${t}</b> knopen.`, `Hij maakt <b>${a}</b> jassen met elk <b>${b}</b> knopen.`], v: 'Hoeveel knopen zijn er dan nog over?', eh: 'knopen', s1: [a, '*', b, 'knopen op de jassen'], s2: x => [t, '-', x], r1: 'Eerst wat hij gebruikt', r2: 'Dan wat er overblijft' }; },
  () => { const a = rnd(2, 5), b = rnd(3, 8), c = rnd(3, 9); return { w: 'mek', z: [`Mek eet elke dag <b>${b}</b> koeken, <b>${a}</b> dagen lang.`, `Op zondag eet hij er nog <b>${c}</b> extra.`], v: 'Hoeveel koeken at hij in totaal?', eh: 'koeken', s1: [a, '*', b, 'koeken'], s2: x => [x, '+', c], r1: 'Eerst alle gewone dagen', r2: 'Dan de extra koeken erbij' }; }
];
const VH2G = [
  () => { const a = rnd(3, 8), b = rnd(12, 25), t = kies([200, 250, 300, 500]); return { w: 'wela', z: [`Wela neemt <b>${t}</b> euro mee.`, `Ze koopt <b>${a}</b> stoelen van <b>${b}</b> euro.`], v: 'Hoeveel euro houdt ze over?', eh: 'euro', s1: [a, '*', b, 'de prijs'], s2: x => [t, '-', x], r1: 'Eerst wat het kost', r2: 'Dan wat er overblijft' }; },
  () => { const a = rnd(120, 480), b = rnd(60, 190), t = kies([800, 900, 1000]); return { w: 'slijm', z: [`Juf Slijm moet <b>${fmtBig(t)}</b> meter kruipen.`, `'s Ochtends doet ze <b>${a}</b> meter en 's middags <b>${b}</b> meter.`], v: 'Hoeveel meter moet ze nog?', eh: 'meter', s1: [a, '+', b, 'meter gehad'], s2: x => [t, '-', x], r1: 'Eerst wat ze gehad heeft', r2: 'Dan wat er nog moet' }; },
  () => { const a = rnd(3, 6), b = rnd(20, 45), c = rnd(35, 90); return { w: 'koko', z: [`In de zaal staan <b>${a}</b> rijen met elk <b>${b}</b> stoelen.`, `Er zitten al <b>${c}</b> mensen.`], uit: x => x > c + 5, v: 'Hoeveel stoelen zijn er nog vrij?', eh: 'stoelen', s1: [a, '*', b, 'alle stoelen'], s2: x => [x, '-', c], r1: 'Eerst alle stoelen', r2: 'Dan de bezette eraf' }; },
  () => { const c = kies([4, 5, 6, 8]), q = rnd(12, 30), t = c * q, a = rnd(20, t - 20); return { w: 'knal', z: [`Professor Knal heeft <b>${a}</b> rode en <b>${t - a}</b> blauwe flesjes.`, `Ze zet ze allemaal in rekjes van <b>${c}</b>.`], v: 'Hoeveel rekjes krijgt ze vol?', eh: 'rekjes', s1: [a, '+', t - a, 'alle flesjes'], s2: x => [x, '/', c], r1: 'Eerst alle flesjes', r2: 'Dan in rekjes' }; }
];
function vhTwee(o = {}) {
  let s = kies(o.g ? VH2G : VH2T)(), [a, p, b] = s.s1, m = vhU(p, a, b); if (s.uit && !s.uit(m)) return vhTwee(o); const [c, p2, d] = s.s2(m), r = vhU(p2, c, d), ge = [a, b, c, d], on = o.onzin ? kies(VHON.filter(x => !ge.includes(x[0]))) : null; if (on) s.z.splice(rnd(0, s.z.length), 0, on[1]);
  const S1 = `${fmtBig(a)} ${VHT[p]} ${fmtBig(b)}`, S2 = `${fmtBig(c)} ${VHT[p2]} ${fmtBig(d)}`, som1 = `(${a}${p}${b})`, som2 = c === m && d !== m ? `${som1}${p2}${d}` : `${c}${p2}${som1}`, los = d === m ? c : d;
  return { ...s, m, r, S1, S2, som1, som2, on, tekst: s.z.join(' '), mis: avM(r, [[m, 'vh-half'], [a + b + los, 'vh-som'], ...(on ? [r + on[0], Math.abs(r - on[0]), m + on[0]].map(x => [x, 'vh-onzin']) : []), [p2 === '-' ? m + los : p2 === '+' ? m - los : p2 === '/' ? m - los : null, 'vh-som'], [los, 'vh-vraag']], 'telfout'), stappen: [[`Wat vragen ze? <b>${s.v}</b> Dat kan niet in één keer.`], [`${s.r1}: ${S1} = <b>${fmtBig(m)}</b>.`, vhBalk(p, a, b, m)], [`${s.r2}: ${S2} = <b>${fmtBig(r)}</b>.`, vhBalk(p2, c, d, r)]] };
}
const VHH3 = {
  id: 'vh3', titel: 'De code van de koektrommel', ico: '🍪', kan: 'Verhaaltjessommen met twee stappen, ook met nepgetallen erin.', decor: 'keuken', prijs: 'koektrommel', prijsnaam: 'De gekraakte koektrommel',
  async verhaal(a) {
    a.figuren(['mek', 'schrik'], ['wela', 'cool']);
    await a.zeg('mek', 'schrik', 'WELA! Er zit een <b>SLOT</b> op de koektrommel!', { toon: '<span class="brem groot">🔒🍪</span>', geluid: 'donder' });
    await a.zeg('wela', 'cool', 'Klopt. Iemand at vorige week de trommel leeg. <b>Met</b> trommel.');
    await a.zeg('mek', 'stil', '…Dat was een hele andere geit.');
    await a.zeg('wela', 'wijs', 'De code zit in dit briefje. Wie de som kraakt, krijgt een koekje.', { toon: '<div class="av-kaart">Ik bak 5 platen met elk 8 koekjes. Er verbranden er 7. Mijn oven is 12 jaar oud. Hoeveel goede koekjes heb ik?</div>' });
    await a.zeg('mek', 'zeker', 'Makkie! 5 keer 8 is <b>40</b>! Code: 4-0!', { geluid: 'trom' });
    await a.zeg('mek', 'boos', '*PIEP* …Fout?! En hij zegt "bijna". Een trommel die <b>praat</b>. Ik wil naar huis.', { geluid: 'boing', schud: 1 });
  },
  async ontdek(a) {
    await a.doe('markeer', { wie: 'wela', fasen: ['vraag', 'weet', 'onzin'], vraag: 'Drie vragen, weet je nog? Eerst: wat <b>vragen</b> ze?', zin: [['Ik bak 5 platen', 'weet'], ['met elk 8 koekjes.', 'weet'], ['Er verbranden er 7.', 'weet'], ['Mijn oven is 12 jaar oud.', 'onzin', 'Een brave oven! Maar zijn leeftijd is geen koekje.'], ['Hoeveel goede koekjes heb ik?', 'vraag']], na: { vraag: ['wela', 'wijs', '<b>Goede</b> koekjes. Niet alle koekjes! Wat weet je?'], weet: ['wela', 'blij', 'Drie dingen weet je. En wat doet er niet toe?'] }, goed: () => true });
    await a.kies('mek', 'snap', 'Wacht. Ik weet nu <b>drie</b> dingen: 5 platen, 8 per plaat, en 7 verbrand. En ik gebruikte er maar twee!', [['Dan is er nog een tweede stap: de verbrande eraf.', true, ['mek', 'wow', 'Twee sommen in één verhaal! Dat is net een koekje met een koekje <b>erin</b>.']], ['Dan is het gewoon goed.', false, ['wela', 'denk', 'En de verbrande koekjes dan? Wil je die echt opeten? …Wacht, vraag ik dat aan jou?']]]);
    await a.doe('volgorde', { zin: 1, items: [{ h: '5 × 8 = 40', v: 1 }, { h: '40 − 7 = 33', v: 2 }], los: 1, wie: 'wela', vraag: 'Welke som doe je <b>eerst</b>, en welke daarna?', goed: u => u.rij.join() === '1,2' ? true : ['wela', 'denk', 'Kun je de verbrande eraf halen als je nog niet weet hoeveel koekjes er zijn?'] });
  },
  async kijk(a) {
    await a.zeg('wela', 'blij', 'Nog een briefje. Ik denk weer hardop.', { toon: '<div class="av-kaart">Wela heeft 50 euro. Ze koopt 4 kaartjes van 9 euro. Hoeveel houdt ze over?</div>' });
    await a.zeg('wela', 'denk', 'Ze vragen wat er <b>overblijft</b>. Maar ik weet nog niet wat ik kwijt ben! Dat moet ik dus eerst weten.');
    await a.zeg('wela', 'denk', 'Stap 1: 4 kaartjes van 9 euro. 4 × 9 = <b>36 euro</b>.', { toon: vhBalk('*', 4, 9, 36), geluid: 'plop' });
    await a.zeg('wela', 'idee', 'Is dat het antwoord op de vraag? Nee! Dus stap 2: 50 − 36 = <b>14 euro</b>.', { toon: vhBalk('-', 50, 36, 14), geluid: 'plop' });
    await a.zeg('wela', 'trots', 'En dan de hele zin: ik houd 14 euro over. Dat is genoeg voor <b>ijs</b>.', { geluid: 'tover' });
    await a.kies('zap', 'denk', 'Hoe weet je dat er een tweede stap is?', [['Als stap 1 nog geen antwoord geeft op de vraag.', true, ['wela', 'hart', 'Precies. Altijd even terug naar de vraag. Net als ik altijd even terug naar de keuken ga.']], ['Er zijn altijd twee stappen.', false, ['wela', 'denk', 'Nee hoor. Soms is het er één. Vraag je steeds af: ben ik er al?']]]);
  },
  async samen(a) {
    await a.vraag(avNN('Mek vindt <b>3</b> dozen met elk <b>10</b> koeken. Er zitten er <b>4</b> aan de deksel vast. <b class="vh-v">Hoeveel koeken kan hij pakken?</b>', [['Stap 1: 3 × 10 =', 30, ''], ['Stap 2: 30 − 4 =', 26, 'koeken']], { w: 'mek', m: 'hart', mis: () => 'telfout', waarom: 'Eerst alle koeken, dan de vastgeplakte eraf.' }));
    await a.vraag(avN('Zap heeft <b>20</b> stickers en krijgt er <b>16</b> bij. Ze verdeelt ze over <b>4</b> bladzijden. <b class="vh-v">Hoeveel stickers komen er op elke bladzijde?</b>', 9, { w: 'zap', na: 'stickers', vraagz: 'Hoeveel stickers komen er op elke bladzijde?', stap1: '20 + 16 = 36', mis: avM(9, [[36, 'vh-half'], [40, 'vh-som'], [5, 'vh-half'], [4, 'vh-vraag'], [32, 'vh-som']], 'telfout'), stappen: [['Eerst alles bij elkaar: 20 + 16 = <b>36</b>.', vhBalk('+', 20, 16, 36)], ['Dan verdelen: 36 : 4 = <b>9</b>.', vhBalk('/', 36, 4, 9)]], waarom: '20 + 16 = 36. En 36 : 4 = 9.' }));
    await a.vraag(avN('En nu de trommel! <b>5</b> platen met elk <b>8</b> koekjes. Er verbranden er <b>7</b>. De oven is <b>12</b> jaar oud. <b class="vh-v">Hoeveel goede koekjes?</b>', 33, { w: 'wela', m: 'cool', na: 'koekjes', vraagz: 'Hoeveel goede koekjes?', onz: 'De oven is 12 jaar oud.', stap1: '5 × 8 = 40', mis: avM(33, [[40, 'vh-half'], [47, 'vh-som'], [20, 'vh-som'], [21, 'vh-onzin'], [45, 'vh-onzin'], [52, 'vh-onzin']], 'telfout'), stappen: [['Alle koekjes: 5 × 8 = <b>40</b>.', vhBalk('*', 5, 8, 40)], ['De verbrande eraf: 40 − 7 = <b>33</b>.', vhBalk('-', 40, 7, 33)]], waarom: '40 − 7 = 33. En die oven? Die kijkt alleen maar toe.' }));
    a.figuren(['mek', 'hart'], ['wela', 'lach']);
    await a.zeg('mek', 'feral', '3… 3… *KLIK* OPEN! HIJ IS OPEN!', { geluid: 'feest', fx: 'vonk', fxn: 70, toon: '<span class="brem groot">🔓🍪</span>' });
    await a.zeg('mek', 'stil', '…Er zit maar <b>één</b> koekje in.');
    await a.zeg('wela', 'lach', 'Ik zei toch: wie hem kraakt, krijgt <b>een</b> koekje? Goed lezen, jongen!', { geluid: 'boing' });
  },
  gen(niv) {
    const s = vhTwee({ g: niv >= 4, onzin: niv >= 3 && Math.random() < (niv === 3 ? 1 : .5) }), t = `${s.tekst} <b class="vh-v">${s.v}</b>`, o = { w: s.w, vraagz: s.v, onz: s.on && s.on[1], stap1: `${s.S1} = ${fmtBig(s.m)}`, stappen: s.stappen, waarom: `${s.S1} = ${fmtBig(s.m)}. Dan ${s.S2} = ${fmtBig(s.r)}.` };
    if (niv <= 1) return avNN(t, [[`${s.r1}:`, s.m, ''], [`${s.r2}:`, s.r, s.eh]], { ...o, som: `${s.som1};${s.som2}`, mis: g => g[0] !== s.m ? 'vh-som' : s.mis([g[1]]) });
    return avN(t, s.r, { ...o, na: s.eh, l: 5, som: s.som2, mis: s.mis });
  },
  leguit: () => [
    { f: '"3 dozen met 6 eieren. Er breken er 2. Hoeveel hele eieren?" 3 × 6 = 18. Klaar!', kies: [['Nog niet. De 2 kapotte moeten eraf: 16.', true, 'Stap 2! Ik stond er al in. Letterlijk. Het is erg glibberig hier.'], ['Ja, 18.', false, 'Dan bak ik er 18. KRAK. Waarom zitten er twee van die eieren al op de vloer?'], ['3 × 6 × 2 = 36.', false, 'Als je ze laat vallen, worden het er meer? Dan laat ik ook mijn spaarpot vallen!']] },
    { f: 'Ik doe eerst stap 2. Dan ben ik eerder klaar.', kies: [['Voor stap 2 heb je het antwoord van stap 1 nodig.', true, 'O. Zoals eerst de voet, en dan de sok. Ik zat al een uur op een lege stoel.'], ['Goed idee.', false, 'Eerst de kapotte eraf halen… van hoeveel? Van niks? Nu heb ik MIN twee eieren.'], ['Doe ze tegelijk.', false, 'Met links stap 1 en met rechts stap 2? Ik heb geen handen!']] },
    { f: 'Op de deksel van de trommel:', zin: 'Na stap 1 lees ik de [] nog een keer. Ben ik er al? Zo niet, dan doe ik stap [].', stukjes: ['vraag', '2'], extra: ['deksel', '99'], ja: 'Vraag, en stap 2. Bij stap 99 zou ik wel een koekje willen.' }
  ],
  async slot(a) { a.figuren(['mek', 'denk'], ['wela', 'cool']); await a.zeg('mek', 'denk', 'Wela… 33 goede koekjes, en één in de trommel. Waar zijn de andere <b>32</b>?'); await a.zeg('wela', 'cool', 'Kijk eens aan. Nu verzin je zelf al verhaaltjessommen.'); await a.zeg('mek', 'boos', 'WAAR, Wela?'); await a.zeg('wela', 'lach', 'In de trommel met <b>het echte slot</b>.', { geluid: 'feest' }); }
};
avontuur('rekenen/verhaal', { titel: 'Het verhaaltjesavontuur', ico: '🔎', gids: 'zap', intro: 'Hoi! Ik ben Zap. In elk verhaaltje zit een som <b>verstopt</b>. En ik kan niet tegen dingen die zich verstoppen. Speur je mee?', h: [VHH1, VHH2, VHH3] });
