'use strict';
/* =====================================================================
   De Grote Nies – waarom er een nieuwe ploeg is
   Speelt één keer: D.ploeg wordt 1. Wie al speelde, zwaait eerst de oude ploeg uit
   (met taart). Wie nieuw is, begint bij de nies. Niemand raakt iets kwijt.
   ===================================================================== */
const nsLijn = 'stroke="#2B1B4D" stroke-width="6" stroke-linejoin="round" stroke-linecap="round"';
/** Een reiskoffer met een sticker. */
const nsKoffer = (k = '#F2784B', st = '#FFD94A') => `<svg class="ns-koffer" viewBox="0 0 120 120" aria-hidden="true"><path d="M44 34 V20 q0 -8 8 -8 h16 q8 0 8 8 v14" fill="none" ${nsLijn}/><rect x="12" y="34" width="96" height="70" rx="14" fill="${k}" ${nsLijn}/><path d="M34 35 V103 M86 35 V103" ${nsLijn} opacity=".35"/><path d="${starPath(60, 68, 17)}" fill="${st}" stroke="#2B1B4D" stroke-width="4" stroke-linejoin="round"/><circle cx="30" cy="110" r="6" fill="#2B1B4D"/><circle cx="90" cy="110" r="6" fill="#2B1B4D"/></svg>`;
/** De afscheidstaart. hap = hoeveel er al weg is (0..3). */
const nsTaart = (hap = 0) => `<svg class="ns-taart" viewBox="0 0 260 220" role="img" aria-label="Een taart met Dank je wel"><ellipse cx="130" cy="196" rx="116" ry="16" fill="#fff" ${nsLijn}/><path d="M36 112 H224 V178 Q224 192 210 192 H50 Q36 192 36 178Z" fill="#F7B8D0" ${nsLijn}/><path d="M36 112 H224 V132 q-12 18 -24 0 q-12 18 -24 0 q-12 18 -24 0 q-12 18 -24 0 q-12 18 -24 0 q-12 18 -24 0 q-12 18 -24 0 q-12 18 -24 0 q-6 9 -8 0Z" fill="#fff" ${nsLijn}/>
  ${[74, 130, 186].map((x, i) => `<g><rect x="${x - 6}" y="70" width="12" height="42" rx="4" fill="${['#7CC8F2', '#FFD94A', '#8FD694'][i]}" ${nsLijn}/><path class="ns-vlam" d="M${x} 40 q14 18 0 28 q-14 -10 0 -28Z" fill="#FF9D2E" stroke="#2B1B4D" stroke-width="4"/></g>`).join('')}<text x="130" y="176" text-anchor="middle" font-family="Fredoka" font-weight="700" font-size="25" fill="#2B1B4D">Dank je wel!</text>
  ${hap > 0 ? '<path d="M240 96 H182 q-4 18 14 20 q-10 20 10 26 q-6 20 12 24 q-2 14 22 18Z" fill="var(--nsbg,#2A2460)"/>' : ''}${hap > 1 ? '<path d="M20 96 H88 q6 18 -12 22 q10 18 -10 26 q6 18 -12 24 q0 14 -34 20Z" fill="var(--nsbg,#2A2460)"/>' : ''}</svg>`;
/** Het toverportaal: open (draaiend), dicht (deur) of nies (barst open). */
const nsPortaal = s => `<svg class="ns-portaal ${s}" viewBox="0 0 300 330" aria-hidden="true"><path d="M30 316 V150 Q30 24 150 24 Q270 24 270 150 V316Z" fill="#8E7BD6" ${nsLijn}/>${[[44, 210], [40, 262], [256, 210], [260, 262], [60, 108], [240, 108], [104, 58], [196, 58]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="7" fill="#C9BBF7"/>`).join('')}
  ${s === 'dicht' ? `<path d="M66 316 V158 Q66 62 150 62 Q234 62 234 158 V316Z" fill="#B9774A" ${nsLijn}/><path d="M108 74 V316 M150 62 V316 M192 74 V316" stroke="#2B1B4D" stroke-width="4" opacity=".35"/><circle cx="210" cy="206" r="10" fill="#FFD94A" ${nsLijn}/><g transform="rotate(-5 150 150)"><rect x="90" y="126" width="120" height="50" rx="8" fill="#fff" ${nsLijn}/><text x="150" y="160" text-anchor="middle" font-family="Fredoka" font-weight="700" font-size="24" fill="#2B1B4D">Vakantie!</text></g>`
    : `<path d="M66 316 V158 Q66 62 150 62 Q234 62 234 158 V316Z" fill="${s === 'nies' ? '#FFE27A' : '#2FB4CC'}" ${nsLijn}/><g class="ns-draai"><path d="M150 180 m-58 0 a58 58 0 1 1 58 58 a40 40 0 1 1 40 -40 a24 24 0 1 1 -24 -24" fill="none" stroke="#fff" stroke-width="10" stroke-linecap="round" opacity=".85"/></g>`}<path d="${starPath(150, 26, 26)}" fill="#FFD94A" ${nsLijn}/></svg>`;

function startNies() {
  if (!D.profile) return; const oud = D.counters.answered > 0 || D.starsTotal > 0;
  D.ploeg = 1; save();                       // ook na stoppen niet nog een keer; terugkijken kan bij Vriendjes
  return avScene('De Grote Nies', a => nsVerhaal(a, oud));
}
async function nsVerhaal(a, oud) {
  const p = (s, ...l) => `<div class="ns-toneel">${nsPortaal(s)}<div class="ns-naast">${l.join('')}</div></div>`;
  a.decor('nacht');
  if (oud) {
    await a.zeg('mek', 'zwaai', 'Psst! Hoi! Ik ben <b>Mek</b>. Half geit, half ster. Er is vannacht iets <b>geks</b> gebeurd. Ik vertel het je, maar niet boos worden, hè?', { toon: p('open', avFig('mek', 'zweet')) });
    await a.zeg('mek', 'wijs', 'Jouw oude ploeg heeft heel hard gewerkt. Pip, Kiko, Maanlicht, Yuana, Nova en Dax kregen dus <b>vakantie</b>. En een grote taart!', { toon: p('open', nsTaart(0)), geluid: 'tover' });
    await a.zeg('mek', 'oeps', 'Van die taart heb ik alleen even geproefd. Eén hapje.', { toon: p('open', nsTaart(1)), geluid: 'hap' });
    await a.zeg('mek', 'hik', 'Oké. <b>Negen</b> hapjes. Maar kleine!', { toon: p('open', nsTaart(2)), geluid: 'hap' });
    a.toon(p('open'), null);
    await a.tikweg('mek', 'hart', 'Kijk, daar gaan hun koffers. Help jij ze door het portaal? <b>Tik op elke koffer!</b>', nsKoffer('#F2784B'), 6, 'plop', 'vonk');
    await a.zeg('mek', 'zwaai', 'Dag lieve ploeg! Dank je wel voor <b>alles</b>! Stuur je een kaartje?', { geluid: 'tover', fx: 'feest' });
    await a.zeg('mek', 'wow', 'En toen… lag er nog een <b>sterretje</b> op de grond. Zo\'n glimmend sterretje. Dus wat doet een geit dan?');
  } else await a.zeg('mek', 'zwaai', 'Welkom op de toverschool! Kijk, dit is het <b>toverportaal</b>. Hier komen de juffen en meesters straks uit. En kijk, er ligt een sterretje op de grond…', { toon: p('open', avFig('mek', 'wow')) });
  await a.zeg('mek', 'oeps', 'Hap. Ik at het op. En nu… kriebelt… mijn… neus…', { toon: p('open', avFig('mek', 'oeps')), geluid: 'hap' });
  await a.tikweg('mek', 'hik', 'Ha… HA… Hij wil er niet uit! <b>Tik op de kriebels</b>, dan komt hij vanzelf!', '<span class="ns-kriebel">✨</span>', 6, 'hik', 'vonk');
  a.reageer('mek', 'schrik', 'Ha… HAAA… HAAAAAA…'); AVG.trom(); await a.wacht(900);
  await a.zeg('mek', 'feral', '<b>HATSJIEEEEE!</b>', { toon: p('nies'), schud: 1, geluid: 'donder', fx: 'rook', fxn: 70 });
  a.toon('<div class="ns-hoop">' + [['knal', 'schrik'], ['zap', 'wow'], ['koko', 'lach'], ['blik', 'oeps'], ['slijm', 'denk'], ['sok', 'war']].map(([w, m]) => avFig(w, m)).join('') + '</div>', null); AVG.boing(); avFx('feest', null, 60); stagger($$('.ns-hoop .av-fig'), 'release', 110);
  await a.zeg('zap', 'wow', 'AU! Ik was net een pakje aan het bezorgen! Met tweehonderd per uur! Mijn <b>racerolstoel</b> rookt ervan! Waar ben ik nu weer?');
  await a.zeg('knal', 'schrik', 'KNAL! O. Nee. Dat was ik deze keer <b>niet</b>. Ik ben professor Knal. En dit is Harrie. Harrie is mijn snor.');
  await a.zeg('slijm', 'blij', 'Hal… lo… Ik ben… juf Slijm. Ik ben… er… bijna.');
  await a.zeg('koko', 'lach', 'Bon bini! Ik ben tio Koko. Wie heeft er honger? <b>Iedereen?</b> Dat dacht ik al.');
  await a.zeg('blik', 'trots', 'Ik ben Ridder Blik, zo sterk als een beer! Er zat ooit soep in mij. Nu niet meer.');
  await a.zeg('sok', 'zeker', 'Rustig maar. Ik weet precies waar we zijn. Dit is de maan. <b>Logisch toch?</b>');
  await a.zeg('mek', 'oeps', 'Dus… ik niesde in het portaal. Zij vielen eruit. En toen klapte de deur dicht.', { toon: p('dicht', avFig('mek', 'oeps')), geluid: 'leg' });
  await a.zeg('mek', 'hik', 'De sleutel? Die… hik… heb ik ook opgegeten. Dus nu wonen ze <b>hier</b>!');
  const dier = look().pet; if (oud && dier && dier !== 'geen') await a.zeg('mek', 'hart', `En jouw maatje? Die stond naast mij toen ik niesde. Je maatje heet nu <b>${esc(DIERNAAM(dier))}</b> en ziet er anders uit. Maar het is nog steeds <b>jouw</b> maatje!`, { toon: `<div class="ns-dier">${petSVG(dier, 'av-dier', 'blij')}</div>`, geluid: 'tover' });
  if (oud) await a.zeg('mek', 'wijs', 'Al je sterren, kleren en stickers zijn er nog. Ik heb er <b>niet</b> aan geknabbeld. Eén hoedje. Grapje!', { toon: '' });
  const wie = ['knal', 'slijm', 'koko', 'zap', 'blik', 'sok', 'mek'];
  a.toon(`<div class="ns-kies">${wie.map(w => `<button data-w="${w}" aria-label="${esc(WIE[w].name)}">${avFig(w, 'blij')}<b>${esc(WIE[w].kort || WIE[w].name)}</b></button>`).join('')}</div>`, null); stagger($$('.ns-kies button'), 'pop', 70);
  a.reageer('zap', 'idee', 'Wie vind jij het <b>leukst</b>? Tik maar! Die komt bij jou op het eiland staan. Je mag later altijd wisselen.');
  const k = await new Promise(r => $$('.ns-kies button').forEach(b => b.onclick = () => r(b.dataset.w))); D.maat = k; save();
  a.toon(avFig(k, 'feral', 'ns-groot')); AVG.feest(); avFx('feest', null, 90);
  await a.zeg(k, 'feral', { knal: 'IK? KNAL! Harrie, wij zijn GEKOZEN! Harrie, hou op met kriebelen!', slijm: 'Ik…? O… wat… <b>lief</b>. Ik ga nu juichen. Let op. Joe… pie…', koko: 'Dushi! Dan kook ik vandaag voor twee. Nee, voor tien. Je weet maar nooit.', zap: 'JAAA! Kijk naar mijn haar! Mijn haar juicht mee!', blik: 'Jij kiest mij? Wat ben ik blij! Ik rammel van geluk, hoor jij?', sok: 'Logisch toch? Ik ben ook de slimste. En ik ruik bijna niet meer.', mek: 'Mèèè! Ik wist het! Ik ga je NIET opeten. Beloofd.' }[k], { geluid: 'goed' });
  await a.zeg('mek', 'blij', 'Kom! Dan laat ik je zien waar je allemaal heen kunt. Niet te hard rennen, juf Slijm moet ook mee.');
}
