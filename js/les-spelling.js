'use strict';
/* Leerschool: spelling (ei/ij, au/ou, g/ch, dubbel, d/t, meervoud, kofschip, werkwoordsvormen, de/het).
   Alles is data: de vragen worden uit woordlijsten opgebouwd, het goede antwoord volgt uit het woord zelf.
   Elke les gebruikt de woorden van de Vaste aanpak van zijn onderwerp (Klap, Hoor, Regel, Schrijf, Check, ...). */
{
let ctr = 0;
const rot = n => (ctr++) % n;
const cap = s => s.charAt(0).toUpperCase() + s.slice(1);
// meerkeuzevraag; fb = tekst voor alle foute keuzes of { foutekeuze: tekst }
const K = (text, goed, fout, hint, explain, fb, extra) => {
  const ch = fout.slice(), p = rot(ch.length + 1); ch.splice(p, 0, goed);
  const q = { kind: 'choice', text, choices: ch, answer: p, hint, explain };
  if (fb) q.fouten = typeof fb === 'string' ? Object.fromEntries(fout.map(f => [f, fb])) : fb;
  return Object.assign(q, extra || {});
};
const G = (gen, diff) => ({ gen, diff: diff || 'medium' });
const J = (vraag, opties, goed) => ({ vraag, opties, goed });
const W = (say, delen, kleur, label, klap, jouw) => { const s = { say, model: 'woord', st: { delen, kleur: kleur || {}, label: label || {}, klap: !!klap } }; if (jouw) s.jouw = jouw; return s; };
const Z = (say, woorden, rol, jouw) => { const s = { say, model: 'zin', st: { woorden, rol: rol || {} } }; if (jouw) s.jouw = jouw; return s; };
const mk = (fn, pool, from, n) => Array.from({ length: n }, (_, i) => fn(...pool[(from + i) % pool.length]));
const S = (stap, q) => ({ stap, q });

/* ============================ ei of ij ============================ */
// [woord, zin met ~, welke ei/ij in het woord (0 = eerste), eigen tip]
const EI = (w, zin, i = 0, tip) => {
  const m = [...w.matchAll(/ei|ij/g)][i], t = m[0], o = t === 'ei' ? 'ij' : 'ei', p = m.index;
  const gap0 = w.slice(0, p) + '__' + w.slice(p + 2), gap = /(^|[.!?]s)~/.test(zin) ? cap(gap0) : gap0;
  let regel, fb, hint = 'Klap het woord. Hoor het eind: -heid, -lijk of -erij? Geen van drie? Dan is het een weetwoord.';
  if (/heid$/.test(w) && p === w.length - 3) { regel = '-heid is altijd ei'; fb = 'Kijk nog eens: Hoor je -heid aan het eind? Regel: -heid is altijd ei.'; }
  else if (/lijk$/.test(w) && p === w.length - 3) { regel = '-lijk is altijd ij'; fb = 'Kijk nog eens: Hoor je -lijk aan het eind? Regel: -lijk is altijd ij.'; }
  else if (/erij$/.test(w) && p === w.length - 2) { regel = '-erij is altijd ij'; fb = 'Kijk nog eens: Hoor je -erij aan het eind? Regel: -erij is altijd ij.'; }
  else { regel = `weetwoord: ${w} schrijf je met ${t}${tip ? '. ' + tip : ''}`; fb = `Bijna! ${w} is een weetwoord: je schrijft het met ${t}.${tip ? ' ' + tip : ''}`; hint = 'Geen -heid, -lijk of -erij aan het eind? Dan is het een weetwoord. Heb je een familielid van het woord?'; }
  return K(`Vul in: ${zin.replace('~', '<b>' + gap + '</b>')}`, t, [o], hint, `${cap(w)}. Klap, Hoor, Regel: ${regel}. Schrijf: ${w}.`, fb);
};
const HEID = [['gezondheid', 'Ik wens je veel ~.'], ['waarheid', 'Vertel altijd de ~.'], ['snelheid', 'De ~ van de trein is hoog.'], ['zekerheid', 'Ik weet het met ~.'], ['vrijheid', 'Vogels houden van ~.', 1],
  ['veiligheid', 'Voor je ~ draag je een helm.', 1], ['schoonheid', 'De ~ van het strand is bijzonder.'], ['gezelligheid', 'Kerst is vol ~.'], ['eerlijkheid', 'Zeg het met ~.', 1], ['vriendelijkheid', 'Bedank iemand met ~.', 1]];
const LIJK = [['vrolijk', 'Pip zingt een ~ liedje.'], ['eerlijk', 'Het is ~ om te delen.'], ['vriendelijk', 'De juf is heel ~.'], ['mogelijk', 'Is dat ~?'], ['gevaarlijk', 'Dat is ~: blijf weg!'],
  ['natuurlijk', 'Mag ik mee? ~!'], ['hartelijk', 'We bedanken je ~.'], ['gemakkelijk', 'Dit is een ~ sommetje.'], ['moeilijk', 'Deze spreuk is ~.', 1], ['eigenlijk', 'Wat wilde je ~ zeggen?', 1]];
const ERIJ = [['bakkerij', 'In de ~ ruikt het naar brood.'], ['slagerij', 'Bij de ~ koopt mama worst.'], ['wasserij', 'De kleren gaan naar de ~.'], ['drukkerij', 'In de ~ worden boeken gedrukt.'],
  ['boerderij', 'Op de ~ wonen koeien.'], ['schilderij', 'Dat ~ hangt aan de muur.']];
const WEET = [['trein', 'De ~ vertrekt om acht uur.', 0, 'Trein, plein en klein rijmen op -ein.'], ['prijs', 'Wat is de ~ van dit boek?'], ['klein', 'Pip is een heel ~ draakje.'], ['tijd', 'Het is ~ om te gaan.'],
  ['plein', 'We spelen tikkertje op het ~.'], ['lijn', 'Teken een rechte ~.'], ['geit', 'De ~ eet het gras op.'], ['blij', 'Ik ben ~ met mijn cadeau.'], ['meisje', 'Het ~ draagt een tovermantel.'],
  ['fijn', 'Wat een ~e vakantie!'], ['eiland', 'Curaçao is een mooi ~.'], ['pijl', 'De ~ wijst naar links.'], ['steil', 'De berg is heel ~.'], ['rijst', 'We eten ~ met kip.'], ['reis', 'We maken een lange ~.'], ['krijt', 'De juf schrijft met ~ op het bord.']];
const MIX_EI = [HEID[0], LIJK[0], WEET[1], ERIJ[0], WEET[2], HEID[4], LIJK[2], WEET[5], ERIJ[1], HEID[2], WEET[8], LIJK[8]];
// werkwoord: verleden tijd met ee? dan ij
const EE = (inf, vt, uitz) => {
  const ij = inf.includes('ij'), alt = ij ? inf.replace('ij', 'ei') : inf.replace('ei', 'ij');
  const ex = uitz ? ` Let op: ${vt} heeft geen ee en toch ij. Meestal werkt de truc, maar niet altijd andersom.` : '';
  const expl = uitz ? `Klap, Hoor, Regel: ${inf} blijft ij.${ex}`
    : ij ? `Check: de verleden tijd is ${vt}. Je hoort ee, dus ij: ${inf}.` : `Check: de verleden tijd is ${vt}. Geen ee, dus ei: ${inf}.`;
  return K(`Verleden tijd: <b>${vt}</b>. Hoe schrijf je het werkwoord?`, inf, [alt], 'Check: zet het werkwoord in de verleden tijd. Hoor je ee? Dan ij.',
    expl, uitz ? `Kijk nog eens: ${vt} heeft geen ee, maar ${inf} is een uitzondering: ij.` : ij ? `Bijna! In ${vt} hoor je ee. Dan schrijf je ij: ${inf}.` : `Bijna! In ${vt} hoor je geen ee. Dan schrijf je ei: ${inf}.`);
};
const EEIJ = [['kijken', 'keek'], ['blijven', 'bleef'], ['schrijven', 'schreef'], ['rijden', 'reed'], ['glijden', 'gleed'], ['wijzen', 'wees'], ['stijgen', 'steeg'], ['zwijgen', 'zweeg'], ['snijden', 'sneed'], ['bijten', 'beet'], ['blijken', 'bleek'], ['prijzen', 'prees']];
const EEEI = [['reizen', 'reisde'], ['leiden', 'leidde'], ['zeilen', 'zeilde'], ['eindigen', 'eindigde'], ['weigeren', 'weigerde'], ['pleiten', 'pleitte']];
const EEEX = [['lijnen', 'lijnde', 1], ['twijfelen', 'twijfelde', 1], ['rijmen', 'rijmde', 1]];
const EEMIX = [EEIJ[0], EEEI[0], EEIJ[2], EEEI[1], EEIJ[3], EEEX[0], EEIJ[1], EEEI[2], EEIJ[5], EEEX[2]];
const FAM = [
  K('Familie van <b>prijs</b>: wat is het meervoud?', 'prijzen', ['preizen', 'prijsen'], 'Check: schrijf een familielid. Prijs heeft ij, dus ook prijzen.', 'Prijs en prijzen horen bij elkaar: ij.', 'Bijna! Prijs heeft ij en prijzen ook.'),
  K('Familie van <b>reis</b>: iemand die reist is een …', 'reiziger', ['rijziger', 'reisiger'], 'Reis en reizen hebben ei. Dan ook de reiziger.', 'Reis, reizen, reiziger: de hele familie heeft ei.', 'Kijk nog eens: reis heeft ei. Dan heeft de hele familie ei.'),
  K('Familie van <b>lijn</b>: hoe schrijf je het werkwoord?', 'lijnen', ['leinen', 'lijnnen'], 'Lijn heeft ij. Het werkwoord uit de familie ook.', 'Lijn, lijnen, lijntje: ij.', 'Kijk nog eens: lijn heeft ij, dus ook lijnen.'),
  K('Familie van <b>tijd</b>: wat is het meervoud?', 'tijden', ['teiden', 'tijen'], 'Tijd heeft ij. Dan heeft tijden ook ij.', 'Tijd en tijden: ij, met een d.', 'Bijna! Tijd heeft ij, dus tijden ook.'),
  K('Familie van <b>pijn</b>: pijnlijk of peinlijk?', 'pijnlijk', ['peinlijk', 'pijnlijg'], 'Pijn heeft ij. En -lijk is altijd ij.', 'Pijn heeft ij en -lijk heeft ij: pijnlijk.', 'Kijk nog eens: pijn heeft ij en -lijk is altijd ij.'),
  K('Familie van <b>klein</b>: het woord voor "kleiner" is …', 'kleiner', ['klijner', 'kleinder'], 'Klein heeft ei. Kleiner hoort bij dezelfde familie.', 'Klein en kleiner: ei.', 'Bijna! Klein heeft ei, dus kleiner ook.'),
  K('Familie van <b>zeil</b>: wat doe je op een boot met een zeil?', 'zeilen', ['zijlen', 'zeillen'], 'Zeil heeft ei. Dan zeilen ook.', 'Zeil en zeilen: ei.', 'Kijk nog eens: zeil heeft ei, dus zeilen ook.'),
  K('Familie van <b>vrij</b>: hoe schrijf je vrij + heid?', 'vrijheid', ['vrijhijd', 'vreiheid'], 'Vrij is een weetwoord met ij. En -heid is altijd ei.', 'Vrij-heid: ij van vrij, ei van -heid.', 'Bijna! Vrij heeft ij en -heid heeft ei.')
];
const VAST = 'Klap het woord in lettergrepen';

registerLes('taal/eiij', {
  aanpak: {
    naam: 'De Klap-Hoor-Regel-aanpak',
    ezel: 'Klap – Hoor – Regel – Schrijf – Check',
    stappen: [VAST, 'Hoor het eind: -heid, -lijk, -erij?', 'Regel: kies ei of ij', 'Schrijf het woord op', 'Check: verleden tijd of familie'],
    voorbeeld: { som: 'vrolijk', regels: ['Klap: vro-lijk', 'Hoor: het eindigt op -lijk', 'Regel: -lijk is altijd ij', 'Schrijf: vrolijk', 'Check: familie: vrolijkheid ✓'] }
  },
  lessen: [
    { id: 'eiij-1', titel: 'Ei en ij klinken hetzelfde', doel: 'Ik weet dat ik ei en ij niet hoor.',
      warm: [G('taal/eiij', 'easy'), G('taal/eiij', 'easy')],
      film: [
        W('Ei en ij klinken precies hetzelfde.', ['tr', 'ei', 'n'], { 1: 'klank' }, { 1: 'ei' }),
        W('Je hoort het verschil niet. Je hebt een aanpak nodig.', ['pr', 'ij', 's'], { 1: 'klank' }, { 1: 'ij' }),
        W('Stap een: Klap het woord in lettergrepen.', ['ei', 'land'], { 0: 'klank' }, { 0: 'ei' }, true),
        W('Stap twee: Hoor het eind. Staat er -heid, -lijk of -erij?', ['vro', 'lijk'], { 1: 'regel' }, { 1: '-lijk' }),
        W('Geen regel? Dan is het een weetwoord. Schrijf het goed op.', ['tr', 'ei', 'n'], { 1: 'klank' }, { 1: 'weetwoord' }, false, J('Hoor je het verschil tussen ei en ij?', ['Nee, ze klinken hetzelfde', 'Ja, ij klinkt langer'], 0))
      ],
      samen: [S('Klap: pak het woord', WEET.slice(0, 1).map(a => EI(...a))[0]), S('Hoor: weetwoord of regel?', EI(...WEET[1])), S('Schrijf en Check', EI(...WEET[2]))],
      check: mk(EI, WEET, 3, 3),
      extra: { film: [W('Kijk goed naar de letters. Zie je e-i of i-j?', ['kl', 'ei', 'n'], { 1: 'klank' }, { 1: 'e-i' }, true), W('Prijs heeft i-j. Schrijf het woord drie keer.', ['pr', 'ij', 's'], { 1: 'klank' }, { 1: 'i-j' }, true)], q: mk(EI, WEET, 0, 3) },
      zelf: [...mk(EI, WEET, 6, 4), G('taal/eiij', 'medium'), G('taal/eiij', 'medium')],
      pip: { vraag: 'Je hoort ei en ij niet. Wat doe je?', opties: ['Ik gebruik de aanpak: Klap, Hoor, Regel', 'Ik gok maar', 'Ik schrijf altijd ij'], goed: 0 },
      trucs: [] },
    { id: 'eiij-2', titel: '-heid is altijd ei', doel: 'Ik schrijf -heid altijd met ei.',
      warm: mk(EI, WEET, 4, 2),
      film: [
        W('Veel woorden eindigen op -heid. Zoals gezondheid.', ['gezond', 'heid'], { 1: 'regel' }, { 1: '-heid' }),
        W('Hoor het eind: -heid. Regel: dat is altijd ei.', ['h', 'ei', 'd'], { 1: 'klank' }, { 1: 'ei' }),
        // eigen ezelsbrug
        W('Ezelsbrug: heid zegt hei! Dus hei-d heeft ei.', ['hei', 'd'], { 0: 'regel' }, { 0: 'hei!' }, true),
        W('Let op: soms zit er nog een ij of ei voor.', ['vr', 'ij', 'heid'], { 1: 'let', 2: 'regel' }, { 1: 'weetwoord', 2: '-heid: ei' }),
        W('Klap: vrij-heid. Hoor: -heid. Regel: ei. Schrijf. Check!', ['vrij', 'heid'], { 1: 'regel' }, {}, true, J('Welk eind schrijf je altijd met ei?', ['-heid', '-lijk'], 0))
      ],
      samen: [S('Klap: waar-heid', EI(...HEID[1])), S('Hoor: het eind is -heid', EI(...HEID[2])), S('Regel: -heid is ei', EI(...HEID[4]))],
      check: mk(EI, HEID, 5, 3),
      extra: { film: [W('Eindigt het op -heid? Dan staat er ei.', ['ge', 'zond', 'heid'], { 2: 'regel' }, { 2: 'ei' }), W('Waar-heid, snel-heid: steeds ei aan het eind.', ['snel', 'heid'], { 1: 'regel' }, { 1: 'ei' }, true)], q: mk(EI, HEID, 0, 3) },
      zelf: [...mk(EI, HEID, 3, 4), G('taal/eiij', 'medium'), G('taal/eiij', 'medium')],
      pip: { vraag: 'Welk eind schrijf je altijd met ei?', opties: ['-heid', '-lijk', '-erij'], goed: 0 },
      trucs: [] },
    { id: 'eiij-3', titel: '-lijk is altijd ij', doel: 'Ik schrijf -lijk altijd met ij.',
      warm: mk(EI, HEID, 6, 2),
      film: [
        W('Veel woorden eindigen op -lijk. Zoals vrolijk.', ['vro', 'lijk'], { 1: 'regel' }, { 1: '-lijk' }),
        W('Hoor het eind: -lijk. Regel: dat is altijd ij.', ['l', 'ij', 'k'], { 1: 'klank' }, { 1: 'ij' }),
        // eigen ezelsbrug
        W('Ezelsbrug: vrolijk, eerlijk, vriendelijk: de ij maakt je blij!', ['vrol', 'ij', 'k'], { 1: 'klank' }, { 1: 'blij!' }),
        W('Soms hoor je -luk. Toch schrijf je -lijk.', ['vriende', 'lijk'], { 1: 'regel' }, { 1: 'klinkt als -luk' }, true),
        W('Klap: eer-lijk. Hoor: -lijk. Regel: ij. Schrijf. Check!', ['eer', 'lijk'], { 1: 'regel' }, {}, true, J('Welk eind schrijf je altijd met ij?', ['-lijk', '-heid'], 0))
      ],
      samen: [S('Klap: eer-lijk', EI(...LIJK[1])), S('Hoor: het eind is -lijk', EI(...LIJK[2])), S('Regel: -lijk is ij', EI(...LIJK[4]))],
      check: mk(EI, LIJK, 5, 3),
      extra: { film: [W('Eindigt het op -lijk? Dan staat er ij.', ['mog', 'e', 'lijk'], { 2: 'regel' }, { 2: 'ij' }), W('Vrolijk en gevaarlijk: steeds ij aan het eind.', ['gevaar', 'lijk'], { 1: 'regel' }, { 1: 'ij' }, true)], q: mk(EI, LIJK, 0, 3) },
      zelf: [...mk(EI, LIJK, 3, 4), G('taal/eiij', 'medium'), G('taal/eiij', 'medium')],
      pip: { vraag: 'Je hoort -luk aan het eind. Wat schrijf je?', opties: ['-lijk', '-heid', '-erij'], goed: 0 },
      trucs: ['S12'] },
    { id: 'eiij-4', titel: '-erij en alle regels samen', doel: 'Ik kies tussen -heid, -lijk en -erij.',
      warm: [...mk(EI, HEID, 1, 1), ...mk(EI, LIJK, 1, 1)],
      film: [
        W('Bakkerij, slagerij, wasserij: ze eindigen op -erij.', ['bakk', 'er', 'ij'], { 1: 'stam', 2: 'regel' }, { 2: '-erij: ij' }),
        W('Regel: -erij is altijd ij. Net als -lijk.', ['slag', 'er', 'ij'], { 2: 'regel' }, { 2: 'ij' }),
        W('Maar -heid is altijd ei. Hoor goed het eind!', ['waar', 'heid'], { 1: 'regel' }, { 1: 'ei' }),
        W('-lijk en -erij: ij. -heid: ei.', ['-lijk', '-erij', '-heid'], { 0: 'regel', 1: 'regel', 2: 'regel' }, { 0: 'ij', 1: 'ij', 2: 'ei' }, false, J('Wat hoort bij ij: -erij, -lijk of -heid?', ['-erij en -lijk', 'alleen -heid'], 0)), 
        W('Klap. Hoor het eind. Regel. Schrijf. Check. Elke keer.', ['Klap', 'Hoor', 'Regel', 'Schrijf', 'Check'], { 0: 'regel', 1: 'regel', 2: 'regel', 3: 'regel', 4: 'regel' })
      ],
      samen: [S('Hoor het eind: -erij', EI(...ERIJ[0])), S('Hoor het eind: -heid of -lijk?', EI(...MIX_EI[1])), S('Regel kiezen', EI(...MIX_EI[4]))],
      check: mk(EI, MIX_EI, 6, 3),
      extra: { film: [W('-lijk en -erij: ij. -heid: ei.', ['-lijk', '-erij', '-heid'], { 0: 'regel', 1: 'regel', 2: 'regel' }, { 0: 'ij', 1: 'ij', 2: 'ei' }), W('Klap en Hoor eerst. Dan weet je de Regel.', ['bak', 'ke', 'rij'], { 2: 'regel' }, { 2: 'ij' }, true)], q: [...mk(EI, ERIJ, 1, 2), EI(...HEID[0])] },
      zelf: [...mk(EI, MIX_EI, 0, 4), G('taal/eiij', 'medium'), G('taal/eiij', 'hard')],
      pip: { vraag: 'Welk eind heeft géén ij?', opties: ['-heid', '-lijk', '-erij'], goed: 0 },
      trucs: ['S02', 'S12'], verbinding: 'heid-lijk' },
    { id: 'eiij-5', titel: 'Twijfel je? Verleden tijd', doel: 'Ik hoor ee in de verleden tijd.',
      warm: mk(EI, MIX_EI, 2, 2),
      film: [
        W('Een werkwoord zonder -heid of -lijk? Dan doe je de Check.', ['k', 'ij', 'ken'], { 1: 'klank' }, { 1: 'ei of ij?' }),
        W('Zet het in de verleden tijd: keek. Hoor je ee?', ['k', 'ee', 'k'], { 1: 'klank' }, { 1: 'ee' }),
        W('Hoor je ee? Dan schrijf je ij: kijken.', ['keek', 'kijken'], { 1: 'regel' }, { 0: 'ee', 1: 'ij' }),
        W('Bleef, schreef, reed: steeds ee. Dus blijven, schrijven, rijden.', ['bl', 'ij', 'ven'], { 1: 'klank' }, { 1: 'bleef: ee' }),
        W('Reizen wordt reisde: geen ee. Dus ei.', ['r', 'ei', 'zen'], { 1: 'klank' }, { 1: 'reisde' }),
        W('Let op: dit werkt meestal. Lijnen wordt lijnde, toch ij.', ['lijn', 'de'], { 0: 'let' }, { 0: 'uitzondering' }, false, J('Hoor je ee in de verleden tijd? Wat schrijf je?', ['ij', 'ei'], 0))
      ],
      samen: [S('Check: de verleden tijd is keek', EE(...EEIJ[0])), S('Check: hoor je ee?', EE(...EEEI[0])), S('Check: ee? dan ij', EE(...EEIJ[1]))],
      check: [EE(...EEIJ[2]), EE(...EEEI[1]), EE(...EEIJ[3])],
      extra: { film: [W('Keek heeft ee. Dus kijken heeft ij.', ['keek', 'kijken'], { 0: 'klank', 1: 'regel' }, { 0: 'ee', 1: 'ij' }), W('Reisde heeft geen ee. Dus reizen heeft ei.', ['reisde', 'reizen'], { 1: 'regel' }, { 0: 'geen ee', 1: 'ei' })], q: [EE(...EEIJ[4]), EE(...EEIJ[5]), EE(...EEEI[2])] },
      zelf: [...mk(EE, EEMIX, 0, 6)],
      pip: { vraag: 'Je twijfelt bij een werkwoord. Wat doe je?', opties: ['Check: verleden tijd. Ee? Dan ij', 'Ik kies ei', 'Ik kijk naar de lengte'], goed: 0 },
      trucs: ['S01'], verbinding: 'ij-ee' },
    { id: 'eiij-6', titel: 'Woordfamilies en ezelsbruggen', doel: 'Ik gebruik een familielid als Check.',
      warm: [EE(...EEIJ[6]), EI(...MIX_EI[3])],
      film: [
        W('Woorden uit één familie schrijf je op dezelfde manier.', ['reis', 'reizen', 'reiziger'], { 0: 'stam', 1: 'stam', 2: 'stam' }, { 0: 'ei', 1: 'ei', 2: 'ei' }),
        W('Check: ken je een familielid? Dan weet je het.', ['prijs', 'prijzen'], { 0: 'stam', 1: 'stam' }, { 0: 'ij', 1: 'ij' }),
        W('Lijn, lijnen, lijntje: altijd ij. Lijnde is geen ee-woord.', ['lijn', 'en', 'tje'], { 0: 'stam' }, { 0: 'ij' }),
        // eigen ezelsbrug
        W('Ezelsbrug: het meisje reist met de trein naar het eiland.', ['meisje', 'reist', 'trein', 'eiland'], { 0: 'klank', 1: 'klank', 2: 'klank', 3: 'klank' }, { 0: 'ei', 1: 'ei', 2: 'ei', 3: 'ei' }),
        W('Klap. Hoor. Regel. Schrijf. Check. Nu ken je de aanpak!', ['Klap', 'Hoor', 'Regel', 'Schrijf', 'Check'], {}, {}, false, J('Wat is een goede Check?', ['Een woord uit dezelfde familie', 'Het langste woord kiezen'], 0))
      ],
      samen: [S('Check: familie van prijs', FAM[0]), S('Check: familie van reis', FAM[1]), S('Check: familie van lijn', FAM[2])],
      check: [FAM[3], FAM[4], FAM[5]],
      extra: { film: [W('Prijs en prijzen: samen één familie, samen ij.', ['prijs', 'prijzen'], { 0: 'stam', 1: 'stam' }, { 0: 'ij', 1: 'ij' }), W('Zeil en zeilen: samen één familie, samen ei.', ['zeil', 'zeilen'], { 0: 'stam', 1: 'stam' }, { 0: 'ei', 1: 'ei' })], q: [FAM[6], FAM[7], FAM[3]] },
      zelf: [FAM[0], FAM[1], FAM[6], FAM[7], G('taal/eiij', 'medium'), G('taal/eiij', 'hard')],
      pip: { vraag: 'Wat helpt als je twijfelt tussen ei en ij?', opties: ['Een woord uit dezelfde familie', 'De langste letter', 'Een munt opgooien'], goed: 0 },
      trucs: ['S01', 'S02'], verbinding: 'woordfamilie' }
  ],
  proef: { n: 10, gen: ['taal/eiij'], mix: ['taal/dubbel'], items: [EI(...HEID[0]), EI(...HEID[4]), EI(...LIJK[1]), EI(...LIJK[8]), EI(...ERIJ[2]), EI(...WEET[1]), EE(...EEIJ[0]), EE(...EEEI[0]),
    K('Welk woord is niet goed geschreven?', 'gezelligheijd', ['gezelligheid', 'vrolijk', 'bakkerij'], 'Klap en Hoor het eind van elk woord. Welk eind klopt niet?', 'Bij -heid hoort ei: gezelligheid.', 'Kijk nog eens: dit woord is goed. Zoek het woord waar het eind niet klopt.'),
    K('Welk woord is niet goed geschreven?', 'eerleik', ['eerlijk', 'prijs', 'trein'], 'Hoor het eind: -lijk is altijd ij.', 'Eerlijk: -lijk is altijd ij.', 'Kijk nog eens: dit woord is goed. Zoek het woord waar het eind niet klopt.')] }
});

/* ============================ au of ou ============================ */
const AU = (w, zin) => {
  const t = w.match(/au|ou/)[0], o = t === 'au' ? 'ou' : 'au', gap = w.replace(t, '__');
  const regel = /ouw/.test(w) ? 'ouw-woorden: vrouw, touw, bouwen, vouwen' : /auw/.test(w) ? 'auw-woorden: blauw, gauw, flauw, rauw'
    : t === 'ou' && /ou[dt]/.test(w) ? 'ou voor d of t (meestal): oud, goud, hout, zout, koud' : t === 'au' ? `leenwoord${w === 'astronaut' ? ' (astronaut komt uit het Grieks)' : ''}: vaak au, zoals auto, pauze, saus` : 'weetwoord met ou';
  return K(`Vul in: ${zin.replace('~', '<b>' + gap + '</b>')}`, t, [o], 'Au en ou klinken gelijk. Zit het woord in een groepje? Ouw, auw, leenwoord, ou voor d of t.',
    `${cap(w)}. Klap, Hoor, Regel: ${regel}. Schrijf: ${w}.`, `Kijk nog eens: ${w} hoort bij de groep "${regel}". Je schrijft ${t}.`);
};
const AU_LEEN = [['auto', 'De ~ is rood.'], ['pauze', 'In de ~ eten we fruit.'], ['saus', 'Wil je ~ op je patat?'], ['astronaut', 'De ~ vliegt naar de maan.'], ['dinosaurus', 'Een ~ leefde heel lang geleden.'], ['augustus', 'Mijn verjaardag is in ~.']];
const AU_OUDT = [['oud', 'Opa is al heel ~.'], ['goud', 'De schat is van ~.'], ['hout', 'De tafel is van ~.'], ['zout', 'Zeewater is ~.'], ['koud', 'In de winter is het ~.'], ['fout', 'Een ~ maken is niet erg.'],
  ['schouder', 'Pip zit op mijn ~.'], ['kabouter', 'De ~ heeft een rode muts.'], ['houden', 'Wij ~ van pastechi.']];
const AU_UW = [['blauw', 'De zee is heel ~.'], ['gauw', 'Kom ~ binnen!'], ['flauw', 'Dat is een ~e grap.'], ['rauw', 'Wortels kun je ~ eten.'], ['pauw', 'De ~ laat zijn veren zien.'], ['vrouw', 'De ~ zwaait naar ons.'],
  ['touw', 'We springen over het ~.'], ['mouw', 'Mijn ~ is nat.'], ['bouwen', 'We ~ een zandkasteel.'], ['vouwen', 'Ik kan een vliegtuigje ~.'], ['trouwen', 'Ze gaan ~ in de kerk.'], ['kauwgom', 'Er plakt ~ onder mijn schoen.']];
const AU_MIX = [AU_LEEN[0], AU_OUDT[1], AU_UW[0], AU_UW[5], AU_LEEN[2], AU_OUDT[2], AU_UW[8], AU_OUDT[4], AU_LEEN[1], AU_UW[2], AU_OUDT[0], AU_UW[6]];
const FAMAU = [
  K('Familie van <b>goud</b>: een ring van goud is een … ring.', 'gouden', ['gauden', 'goude'], 'Check: schrijf een familielid. Goud heeft ou, dus gouden ook.', 'Goud en gouden: ou voor d.', 'Kijk nog eens: goud heeft ou, dus gouden ook.'),
  K('Familie van <b>hout</b>: een tafel van hout is een … tafel.', 'houten', ['hauten', 'houte'], 'Hout heeft ou. Dan houten ook.', 'Hout en houten: ou voor t.', 'Kijk nog eens: hout heeft ou, dus houten ook.'),
  K('Familie van <b>vrouw</b>: twee vrouwen. Hoe schrijf je het?', 'vrouwen', ['vrauwen', 'vrouen'], 'Check: vrouw is een ouw-woord.', 'Vrouw en vrouwen: ouw.', 'Bijna! Vrouw is een ouw-woord: ook vrouwen.'),
  K('Familie van <b>blauw</b>: een … jas.', 'blauwe', ['blouwe', 'blauve'], 'Blauw is een auw-woord. Ook blauwe.', 'Blauw en blauwe: auw.', 'Bijna! Blauw is een auw-woord: ook blauwe.'),
  K('Familie van <b>oud</b>: opa is ouder dan Pip. Hoe schrijf je ouder?', 'ouder', ['auder', 'ouwer'], 'Oud heeft ou. Ouder ook.', 'Oud en ouder: ou voor d.', 'Kijk nog eens: oud heeft ou, dus ouder ook.'),
  K('Het zout in een heel klein bakje is een …', 'zoutje', ['zautje', 'zouwtje'], 'Zout heeft ou, ook zoutje.', 'Zout en zoutje: ou voor t.', 'Kijk nog eens: zout heeft ou, dus zoutje ook.')
];
registerLes('taal/auou', {
  aanpak: {
    naam: 'De Klap-Hoor-Regel-aanpak',
    ezel: 'Klap – Hoor – Regel – Schrijf – Check',
    stappen: [VAST, 'Hoor: au en ou klinken gelijk', 'Regel: ouw, auw, leenwoord, ou+d/t meestal', 'Schrijf het woord op', 'Check: schrijf een familielid'],
    voorbeeld: { som: 'vrouw', regels: ['Klap: vrouw', 'Hoor: au en ou klinken gelijk', 'Regel: -ouw: vrouw, touw, bouwen', 'Schrijf: vrouw', 'Check: familie: vrouwen ✓'] }
  },
  lessen: [
    { id: 'auou-1', titel: 'Au en ou: leenwoorden', doel: 'Ik weet dat au vaak in leenwoorden zit.',
      warm: [G('taal/auou', 'easy'), G('taal/auou', 'easy')],
      film: [
        W('Au en ou klinken precies hetzelfde.', ['au', 'to'], { 0: 'klank' }, { 0: 'au' }),
        W('Klap: au-to. Hoor: je hoort het verschil niet.', ['au', 'to'], { 0: 'klank' }, { 0: 'au' }, true),
        W('Regel: veel au-woorden komen uit een andere taal. Leenwoorden!', ['pau', 'ze'], { 0: 'regel' }, { 0: 'leenwoord' }),
        W('Auto, pauze, saus, astronaut: vaak au.', ['sa', 'us'], { 1: 'regel' }, { 1: 'au' }),
        W("Auto's, pauzes en astronauten komen uit het buitenland.", ['au', 'to'], { 0: 'regel' }, { 0: 'au' }, false, J('Welk woord is een leenwoord?', ['pauze', 'zout'], 0))
      ],
      samen: [S('Klap: pau-ze', AU(...AU_LEEN[1])), S('Regel: leenwoord? Dan vaak au', AU(...AU_LEEN[2])), S('Schrijf en Check', AU(...AU_LEEN[3]))],
      check: [AU(...AU_LEEN[0]), AU(...AU_LEEN[4]), AU(...AU_LEEN[5])],
      extra: { film: [W('Auto, pauze, saus: schrijf het woord drie keer.', ['auto', 'pauze', 'saus'], { 0: 'regel', 1: 'regel', 2: 'regel' }, {}), W('Check: in leenwoorden staat vaak au.', ['pau', 'ze'], { 0: 'regel' }, { 0: 'au' }, true)], q: [AU(...AU_LEEN[0]), AU(...AU_LEEN[1]), AU(...AU_LEEN[2])] },
      zelf: [...mk(AU, AU_LEEN, 0, 4), G('taal/auou', 'medium'), G('taal/auou', 'medium')],
      pip: { vraag: 'Waar zit au vaak in?', opties: ['In leenwoorden zoals auto en pauze', 'In alle woorden', 'Nergens'], goed: 0 },
      trucs: ['S07'], verbinding: 'leenwoord-klank' },
    { id: 'auou-2', titel: 'Ou voor d of t', doel: 'Ik schrijf oud, goud, hout met ou.',
      warm: mk(AU, AU_LEEN, 2, 2),
      film: [
        W('Hoor: au en ou klinken gelijk. Dus we hebben een Regel nodig.', ['ou', 'd'], { 0: 'klank' }, { 0: 'ou' }),
        W('Regel: vóór een d of t staat meestal ou.', ['h', 'ou', 't'], { 1: 'regel' }, { 1: 'ou' }),
        // eigen ezelsbrug
        W('Ezelsbrug: opa is oud en zijn goud is koud.', ['oud', 'goud', 'koud'], { 0: 'regel', 1: 'regel', 2: 'regel' }, { 0: 'ou', 1: 'ou', 2: 'ou' }),
        W('Ook hout en zout. Vaste groep: ou voor d of t.', ['hout', 'zout'], { 0: 'regel', 1: 'regel' }, {}),
        W('Klap: kou-d. Hoor het eind: d. Regel: ou. Schrijf. Check!', ['kou', 'd'], { 0: 'regel' }, {}, true, J('Welk woord heeft ou voor een d?', ['koude', 'blauwe'], 0))
      ],
      samen: [S('Hoor het eind: d of t?', AU(...AU_OUDT[0])), S('Regel: ou voor d of t', AU(...AU_OUDT[2])), S('Schrijf en Check', AU(...AU_OUDT[3]))],
      check: mk(AU, AU_OUDT, 4, 3),
      extra: { film: [W('Oud, goud, hout: ou voor de d of t.', ['oud', 'goud', 'hout'], { 0: 'regel', 1: 'regel', 2: 'regel' }, {}), W('Schrijf het woord op en kijk naar de ou.', ['k', 'ou', 'd'], { 1: 'regel' }, { 1: 'ou' }, true)], q: mk(AU, AU_OUDT, 0, 3) },
      zelf: [...mk(AU, AU_OUDT, 3, 4), G('taal/auou', 'medium'), G('taal/auou', 'medium')],
      pip: { vraag: 'Welke groep schrijf je meestal met ou?', opties: ['Woorden met ou voor d of t', 'Alle leenwoorden', 'Woorden met een k'], goed: 0 },
      trucs: ['S07'] },
    { id: 'auou-3', titel: '-ouw of -auw?', doel: 'Ik ken -ouw en -auw woorden.',
      warm: mk(AU, AU_OUDT, 1, 2),
      film: [
        W('Veel woorden hebben een w achter au of ou.', ['vr', 'ou', 'w'], { 1: 'klank', 2: 'regel' }, { 2: 'w' }),
        W('Regel: vrouw, touw, bouwen, vouwen: ouw.', ['vr', 'ou', 'w'], { 1: 'regel' }, { 1: 'ou' }),
        W('Regel: blauw, flauw, rauw, gauw: auw.', ['bl', 'au', 'w'], { 1: 'regel' }, { 1: 'au' }),
        // eigen ezelsbrug
        W('Ezelsbrug: de vrouw bouwt, vouwt en trouwt.', ['bouwt', 'vouwt', 'trouwt'], { 0: 'regel', 1: 'regel', 2: 'regel' }, {}),
        // eigen ezelsbrug
        W('Ezelsbrug: gauw naar de blauwe pauw.', ['gauw', 'blauwe', 'pauw'], { 0: 'regel', 1: 'regel', 2: 'regel' }, { 0: 'auw', 1: 'auw', 2: 'auw' }),
        W('Klap: blauw. Hoor het eind. Regel: auw. Schrijf. Check!', ['blauw'], { 0: 'regel' }, {}, false, J('Welk woord schrijf je met auw?', ['blauw', 'vrouw'], 0))
      ],
      samen: [S('Klap: vrouw', AU(...AU_UW[5])), S('Regel: -auw of -ouw?', AU(...AU_UW[0])), S('Schrijf en Check', AU(...AU_UW[8]))],
      check: [AU(...AU_UW[1]), AU(...AU_UW[7]), AU(...AU_UW[3])],
      extra: { film: [W('Vrouw, touw, mouw: ouw. Schrijf ze na.', ['vrouw', 'touw', 'mouw'], { 0: 'regel', 1: 'regel', 2: 'regel' }, {}), W('Blauw, gauw, flauw: auw. Schrijf ze na.', ['blauw', 'gauw', 'flauw'], { 0: 'regel', 1: 'regel', 2: 'regel' }, {})], q: [AU(...AU_UW[6]), AU(...AU_UW[4]), AU(...AU_UW[9])] },
      zelf: [...mk(AU, AU_UW, 2, 4), G('taal/auou', 'medium'), G('taal/auou', 'medium')],
      pip: { vraag: 'Welk woord schrijf je met ouw?', opties: ['vrouw', 'blauw', 'pauw'], goed: 0 },
      trucs: ['S07'] },
    { id: 'auou-4', titel: 'Alles samen en familie', doel: 'Ik gebruik een familielid als Check.',
      warm: [AU(...AU_UW[1]), AU(...AU_OUDT[2])],
      film: [
        W('Klap. Hoor: au en ou klinken gelijk. Dan komt de Regel.', ['Klap', 'Hoor', 'Regel'], { 0: 'regel', 1: 'regel', 2: 'regel' }, {}),
        W('Regel: ouw, auw, leenwoord, of ou voor d en t.', ['ouw', 'auw', 'leenwoord', 'ou+d/t'], { 0: 'regel', 1: 'regel', 2: 'regel', 3: 'regel' }, {}),
        W('Schrijf het woord op. Dan de Check: een familielid.', ['hout', 'houten'], { 0: 'stam', 1: 'stam' }, { 0: 'ou', 1: 'ou' }),
        W('Goud en gouden: samen ou. Vrouw en vrouwen: samen ouw.', ['goud', 'gouden'], { 0: 'stam', 1: 'stam' }, { 0: 'ou', 1: 'ou' }, false, J('Welk woord past bij een ring van goud?', ['gouden', 'houten'], 0))
      ],
      samen: [S('Check: familie van goud', FAMAU[0]), S('Check: familie van hout', FAMAU[1]), S('Check: familie van vrouw', FAMAU[2])],
      check: [FAMAU[3], FAMAU[4], FAMAU[5]],
      extra: { film: [W('Hout en houten: samen ou.', ['hout', 'houten'], { 0: 'stam', 1: 'stam' }, {}), W('Blauw en blauwe: samen auw.', ['blauw', 'blauwe'], { 0: 'stam', 1: 'stam' }, {})], q: [FAMAU[0], FAMAU[2], FAMAU[4]] },
      zelf: [...mk(AU, AU_MIX, 0, 4), FAMAU[1], FAMAU[3]],
      pip: { vraag: 'Je twijfelt bij hout. Wat doe je als Check?', opties: ['Ik schrijf houten', 'Ik kies au', 'Ik sla het over'], goed: 0 },
      trucs: ['S07'], verbinding: 'woordfamilie' }
  ],
  proef: { n: 10, gen: ['taal/auou'], mix: ['taal/eiij'], items: [...mk(AU, AU_MIX, 0, 6),
    K('Welk woord is niet goed geschreven?', 'blouw', ['vrouw', 'goud', 'auto'], 'Klap en Hoor. Zit het woord in een groep? Ouw, auw, leenwoord, ou+d/t.', 'Blauw is een auw-woord.', 'Kijk nog eens: dit woord is goed. Zoek het woord waar het niet klopt.'),
    K('Welk woord is niet goed geschreven?', 'hauten', ['gouden', 'vrouwen', 'pauze'], 'Check: hout heeft ou, dus houten ook.', 'Houten: ou, net als hout.', 'Kijk nog eens: dit woord is goed. Zoek het woord waar het niet klopt.')] }
});

/* ============================ g of ch (en d/t, b/p, f/s) ============================ */
const PAAR = { d: 't', t: 'd', b: 'p', p: 'b', f: 'v', s: 'z', g: 'ch', ch: 'g' };
// gap met _, antwoord, langere vorm ('' = cht-regel), zin met ~
const LQ = (gap, ans, long, zin) => {
  const word = gap.replace('_', ans), o = PAAR[ans], vis = gap.replace('_', '__');
  const cht = ans === 'ch' && /_t$/.test(gap) && !long;
  let expl, fb;
  if (cht) { expl = `Klap, Hoor: er staat een t achter. Regel: vóór een t schrijf je ch. Schrijf: ${word}.`; fb = 'Kijk nog eens: staat er een t achter? Regel: vóór de t staat ch (cht).'; }
  else if (ans === 'f' || ans === 's') { expl = `Check: maak het langer: ${long}. Je hoort ${o}, maar een woord eindigt nooit op ${o}. Schrijf: ${word}.`; fb = `Bijna! Een woord eindigt nooit op ${o}. Maak het langer: ${long}. Aan het eind schrijf je ${ans}.`; }
  else { expl = `Check: maak het langer: ${long}. Je hoort een ${ans}. Schrijf: ${word}.`; fb = `Kijk nog eens: maak het woord langer: ${long}. Hoor je een ${ans}?`; }
  const hint = cht ? 'Hoor je een t achter de klank? Dan staat er ch. Klap en Hoor.' : 'Check: maak het woord langer, of zeg het hele werkwoord. Welke letter hoor je dan?';
  return K(`Vul in: ${zin.replace('~', '<b>' + vis + '</b>')}`, ans, [o], hint, expl, fb);
};
const G_LANG = [['da_', 'g', 'dagen', 'Wat een mooie ~!'], ['ber_', 'g', 'bergen', 'We klimmen op een hoge ~.'], ['vla_', 'g', 'vlaggen', 'De ~ van Curaçao is blauw en geel.'], ['we_', 'g', 'wegen', 'De ~ naar school is lang.'],
  ['bru_', 'g', 'bruggen', 'De boot vaart onder de ~ door.'], ['vraa_', 'g', 'vragen', 'Mag ik een ~ stellen?'], ['ploe_', 'g', 'ploegen', 'Onze ~ heeft gewonnen!'], ['oo_', 'g', 'ogen', 'Ik doe één ~ dicht.'],
  ['la_', 'ch', 'lachen', 'Wat een grappige ~!'], ['ku_', 'ch', 'kuchen', 'Opa geeft een ~je.']];
const G_CHT = [['lu_t', 'ch', '', 'De ~ is blauw.'], ['na_t', 'ch', '', 'In de ~ zie je sterren.'], ['li_t', 'ch', '', 'Doe het ~ aan, het is donker.'], ['kra_t', 'ch', '', 'Een draak heeft veel ~.'], ['a_t', 'ch', '', 'Een spin heeft ~ poten.'],
  ['gra_t', 'ch', '', 'Door de ~ varen bootjes.'], ['za_t', 'ch', '', 'Het kussen is heel ~.'], ['di_t', 'ch', '', 'Doe de deur ~.'], ['sle_t', 'ch', '', 'Wat een ~ weer!'], ['e_t', 'ch', '', 'Is dat ~ waar?'], ['to_t', 'ch', '', 'We maken een ~ door het bos.']];
const G_VERB = [['vraa_t', 'g', 'vragen', 'Hij ~ om hulp.'], ['draa_t', 'g', 'dragen', 'Mama ~ de tas.'], ['ze_t', 'g', 'zeggen', 'Pip ~ dank je wel.'], ['le_t', 'g', 'leggen', 'Zij ~ het boek neer.'], ['zwij_t', 'g', 'zwijgen', 'De kat ~ en luistert.']];
const G_MIX = [G_LANG[0], G_CHT[0], G_VERB[0], G_LANG[8], G_CHT[1], G_LANG[1], G_VERB[2], G_CHT[3], G_LANG[3], G_CHT[6], G_VERB[1], G_LANG[9]];
const IGQ = w => K('Welk woord schrijf je goed?', w, [w.replace(/ig$/, 'ug'), w.replace(/ig$/, 'ich')], 'Hoor je -ug? Schrijf -ig. Check: maak het langer: ' + w + 'e.',
  `Regel: hoor je -ug, schrijf dan -ig. Check: ${w}e heeft een g. Schrijf: ${w}.`, `Kijk nog eens: ${w}e heeft een g in het langere woord. Dus ${w}.`);
const LKQ = w => K('Welk woord schrijf je goed?', w, [w.replace(/lijk$/, 'luk'), w.replace(/lijk$/, 'lijg')], 'Hoor je -luk? Schrijf -lijk.', `Regel: hoor je -luk, schrijf dan -lijk. Schrijf: ${w}.`, `Kijk nog eens: -luk schrijf je als -lijk: ${w}.`);
const IGLK = [IGQ('aardig'), LKQ('vriendelijk'), IGQ('lastig'), LKQ('eerlijk'), IGQ('gezellig'), LKQ('vrolijk')];
registerLes('taal/gch', {
  aanpak: {
    naam: 'De Klap-Hoor-Regel-aanpak',
    ezel: 'Klap – Hoor – Regel – Schrijf – Check',
    stappen: [VAST, 'Hoor: staat er een t achter?', 'Regel: cht, anders maak langer', 'Schrijf het woord op', 'Check: zeg het langere woord'],
    voorbeeld: { som: 'dag', regels: ['Klap: dag', 'Hoor: geen t erachter', 'Regel: maak het langer: dagen', 'Schrijf: dag', 'Check: da-gen heeft een g ✓'] }
  },
  lessen: [
    { id: 'gch-1', titel: 'Maak het langer: g of ch', doel: 'Ik maak het woord langer en hoor g of ch.',
      warm: [G('taal/gch', 'easy'), G('taal/gch', 'easy')],
      film: [
        W('Aan het eind van een woord klinken g en ch soms gelijk.', ['da', 'g'], { 1: 'klank' }, { 1: 'g of ch?' }),
        W('Klap het woord. Hoor: geen t erachter. Dan maak je het langer.', ['da', 'gen'], { 0: 'stam', 1: 'klank' }, { 1: 'g!' }, true),
        W('Dag wordt dagen. Je hoort een g. Dus dag met g.', ['da', 'g', 'en'], { 1: 'klank' }, { 1: 'g' }),
        W('Lach wordt lachen. Je hoort ch. Dus lach met ch.', ['la', 'ch', 'en'], { 1: 'klank' }, { 1: 'ch' }),
        W('Check: zeg het langere woord hardop en luister.', ['ber', 'gen'], { 1: 'klank' }, { 1: 'g' }, true, J('Berg wordt bergen. Welke letter hoor je?', ['g', 'ch'], 0))
      ],
      samen: [S('Klap: da-gen. Check: dagen', LQ(...G_LANG[0])), S('Regel: maak het langer', LQ(...G_LANG[1])), S('Schrijf en Check', LQ(...G_LANG[8]))],
      check: [LQ(...G_LANG[3]), LQ(...G_LANG[9]), LQ(...G_LANG[5])],
      extra: { film: [W('Berg, bergen. Je hoort een g.', ['berg', 'bergen'], { 0: 'stam', 1: 'stam' }, { 1: 'g' }), W('Lach, lachen. Je hoort een ch.', ['lach', 'lachen'], { 0: 'stam', 1: 'stam' }, { 1: 'ch' })], q: [LQ(...G_LANG[0]), LQ(...G_LANG[2]), LQ(...G_LANG[8])] },
      zelf: [...mk(LQ, G_LANG, 2, 4), G('taal/gch', 'medium'), G('taal/gch', 'medium')],
      pip: { vraag: 'Je hoort g of ch niet. Wat doe je?', opties: ['Ik maak het woord langer', 'Ik kies ch', 'Ik kies g'], goed: 0 },
      trucs: ['S08'] },
    { id: 'gch-2', titel: 'Vóór de t staat ch', doel: 'Ik schrijf lucht, nacht, licht met ch.',
      warm: mk(LQ, G_LANG, 6, 2),
      film: [
        W('Hoor: staat er een t achter de klank?', ['lu', 'ch', 't'], { 1: 'klank', 2: 'regel' }, { 2: 't' }),
        W('Regel: vóór een t schrijf je ch. Lucht, nacht, licht.', ['lu', 'cht'], { 1: 'regel' }, { 1: 'cht' }),
        // eigen ezelsbrug
        W('Ezelsbrug: de ch en de t zijn vrienden. Ze zitten samen.', ['na', 'cht'], { 1: 'regel' }, { 1: 'ch+t' }),
        W('Nacht, kracht, licht, acht, zacht, slecht.', ['na', 'cht'], { 1: 'regel' }, { 1: 'cht' }),
        W('Klap: lucht. Hoor de t. Regel: ch. Schrijf: lucht. Check!', ['lucht'], { 0: 'regel' }, {}, false, J('Welke letters staan vóór een t in lucht?', ['ch', 'g'], 0))
      ],
      samen: [S('Hoor: een t erachter', LQ(...G_CHT[0])), S('Regel: cht', LQ(...G_CHT[1])), S('Schrijf en Check', LQ(...G_CHT[2]))],
      check: mk(LQ, G_CHT, 3, 3),
      extra: { film: [W('Lucht, nacht, licht: een t erachter, dus ch.', ['lucht', 'nacht', 'licht'], { 0: 'regel', 1: 'regel', 2: 'regel' }, {}), W('Schrijf de ch en de t samen op.', ['kra', 'cht'], { 1: 'regel' }, { 1: 'ch+t' }, true)], q: mk(LQ, G_CHT, 0, 3) },
      zelf: [...mk(LQ, G_CHT, 6, 4), G('taal/gch', 'medium'), G('taal/gch', 'hard')],
      pip: { vraag: 'Wat zit er vóór de t in nacht?', opties: ['ch', 'g', 'k'], goed: 0 },
      trucs: ['S08'] },
    { id: 'gch-3', titel: 'Hoor je -ug? Schrijf -ig', doel: 'Ik schrijf -ig en -lijk goed.',
      warm: mk(LQ, G_CHT, 7, 2),
      film: [
        W('Soms hoor je -ug aan het eind. Zoals aardug.', ['aard', 'ug'], { 1: 'let' }, { 1: 'klinkt als -ug' }),
        W('Hoor: -ug. Regel: dan schrijf je -ig.', ['aard', 'ig'], { 1: 'regel' }, { 1: '-ig' }),
        W('Check: aardig wordt aardige. Je hoort een g.', ['aardi', 'ge'], { 1: 'klank' }, { 1: 'g' }),
        W('Hoor je -luk? Dan schrijf je -lijk.', ['vriende', 'lijk'], { 1: 'regel' }, { 1: '-lijk' }),
        W('Klap: aar-dig. Hoor -ug. Regel: -ig. Schrijf. Check!', ['aar', 'dig'], { 1: 'regel' }, {}, true, J('Je hoort -ug. Wat schrijf je?', ['-ig', '-ug'], 0))
      ],
      samen: [S('Hoor: -ug klinkt als -ig', IGQ('aardig')), S('Regel: -ug? Dan -ig', IGQ('lastig')), S('Check: hoor -luk? Dan -lijk', LKQ('vrolijk'))],
      check: [IGQ('rustig'), LKQ('eerlijk'), IGQ('gezellig')],
      extra: { film: [W('Aardig, lastig, rustig: eindig op -ig.', ['aardig', 'lastig', 'rustig'], { 0: 'regel', 1: 'regel', 2: 'regel' }, {}), W('Vrolijk, eerlijk: -lijk, niet -luk.', ['vrolijk', 'eerlijk'], { 0: 'regel', 1: 'regel' }, {})], q: [IGQ('zonnig'), LKQ('vriendelijk'), IGQ('jarig')] },
      zelf: [...IGLK],
      pip: { vraag: 'Je hoort -luk aan het eind. Wat schrijf je?', opties: ['-lijk', '-heid', '-erij'], goed: 0 },
      trucs: ['S12'] },
    { id: 'gch-4', titel: 'Hij zegt, zij vraagt', doel: 'Ik gebruik het hele werkwoord als Check.',
      warm: [LQ(...G_CHT[4]), IGQ('zonnig')],
      film: [
        W('Ook werkwoorden hebben soms g voor de t. Hij zegt.', ['ze', 'g', 't'], { 1: 'klank', 2: 'regel' }, { 1: 'g?' }),
        W('Klap. Hoor: g of ch? Check: zeg het hele werkwoord.', ['zeg', 'gen'], { 0: 'stam', 1: 'klank' }, { 1: 'g' }, true),
        W('Zeggen heeft een g. Dus hij zegt, met g.', ['zeg', 't'], { 0: 'stam', 1: 'regel' }, { 0: 'g' }),
        W('Vragen wordt vraagt. Dragen wordt draagt.', ['vraag', 't'], { 0: 'stam', 1: 'regel' }, { 0: 'g' }),
        W('Maar na een korte klank staat cht: de nacht. Check altijd.', ['na', 'cht'], { 1: 'regel' }, {}, false, J('Hij zegt: welke letter staat vóór de t?', ['g', 'ch'], 0))
      ],
      samen: [S('Check: zeggen heeft een g', LQ(...G_VERB[2])), S('Check: vragen heeft een g', LQ(...G_VERB[0])), S('Check: dragen heeft een g', LQ(...G_VERB[1]))],
      check: [LQ(...G_VERB[3]), LQ(...G_VERB[4]), LQ(...G_CHT[7])],
      extra: { film: [W('Zeggen, hij zegt. Je hoort een g in zeggen.', ['zeggen', 'zegt'], { 0: 'stam', 1: 'stam' }, { 0: 'g', 1: 'g' }), W('Dragen, zij draagt: ook een g.', ['dragen', 'draagt'], { 0: 'stam', 1: 'stam' }, { 0: 'g', 1: 'g' })], q: [LQ(...G_VERB[0]), LQ(...G_VERB[2]), LQ(...G_CHT[1])] },
      zelf: mk(LQ, G_MIX, 0, 6),
      pip: { vraag: 'Hij zegt het zacht. Welke Check helpt?', opties: ['Zeggen: ik hoor een g', 'Zacht: dat zegt het zelf', 'Ik gok'], goed: 0 },
      trucs: ['S08'] }
  ],
  proef: { n: 10, gen: ['taal/gch'], mix: ['taal/dt'], items: [...mk(LQ, G_MIX, 0, 7), IGQ('aardig'), LKQ('vriendelijk'),
    K('Welk woord is niet goed geschreven?', 'lugt', ['nacht', 'dagen', 'aardig'], 'Klap en Hoor: staat er een t achter? Dan ch.', 'Lucht: vóór de t staat ch.', 'Kijk nog eens: dit woord is goed. Zoek het woord waar het niet klopt.')] }
});

/* ============================ eén of twee letters ============================ */
const isOpen = hy => /[aeiou]$/.test(hy.split('-')[0]);
// base, klap met streepje, foute vormen, werkwoord?
const D = (base, hy, wr, verb) => {
  const good = hy.replace('-', ''), open = isOpen(hy);
  return K(verb ? 'Welk werkwoord is goed geschreven?' : `Wat is het meervoud van <b>${base}</b>?`, good, wr.split('|'),
    'Klap het woord. Hoor: lange of korte klank in het eerste stukje? Lang = één letter, kort = twee.',
    `Klap: ${hy}. Hoor: ${open ? 'lange klank, het stukje is open' : 'korte klank, het stukje is gesloten'}. Regel: ${open ? 'lang = één klinker' : 'kort = twee medeklinkers'}. Schrijf: ${good}.`,
    `Kijk nog eens: Klap: ${hy}. Is het eerste stukje open (lange klank) of gesloten (korte klank)?`);
};
const OG = hy => K(`Klap <b>${hy.replace('-', '')}</b>: ${hy}. Is het eerste stukje open of gesloten?`, isOpen(hy) ? 'open' : 'gesloten', [isOpen(hy) ? 'gesloten' : 'open'],
  'Open: het stukje eindigt op een klinker (ma-). Gesloten: het eindigt op een medeklinker (man-).', `${hy}: het eerste stukje eindigt op een ${isOpen(hy) ? 'klinker, dus open: lange klank' : 'medeklinker, dus gesloten: korte klank'}.`,
  `Kijk nog eens: ${hy.split('-')[0]} eindigt op een ${isOpen(hy) ? 'klinker' : 'medeklinker'}.`);
const D_OPEN = [['maan', 'ma-nen', 'maanen|mannen'], ['boom', 'bo-men', 'boomen|bommen'], ['raam', 'ra-men', 'raamen|rammen'], ['been', 'be-nen', 'beenen|bennen'], ['haan', 'ha-nen', 'haanen|hannen'], ['zaak', 'za-ken', 'zaaken|zakken'],
  ['taak', 'ta-ken', 'taaken|takken'], ['peer', 'pe-ren', 'peeren|perren'], ['buur', 'bu-ren', 'buuren|burren'], ['boot', 'bo-ten', 'booten|botten']];
const D_KORT = [['man', 'man-nen', 'manen|maannen'], ['bom', 'bom-men', 'bomen|boommen'], ['ram', 'ram-men', 'ramen|raammen'], ['zak', 'zak-ken', 'zaken|zaakken'], ['tak', 'tak-ken', 'taken|taakken'], ['kat', 'kat-ten', 'katen|kaaten'],
  ['bal', 'bal-len', 'balen|baallen'], ['pop', 'pop-pen', 'popen|poopen'], ['bus', 'bus-sen', 'busen|buussen'], ['kam', 'kam-men', 'kamen|kaamen'], ['vis', 'vis-sen', 'visen|viesen'], ['jas', 'jas-sen', 'jasen|jaassen'], ['ster', 'ster-ren', 'steren|steeren']];
const D_PAAR = [D_OPEN[0], D_KORT[0], D_OPEN[1], D_KORT[1], D_OPEN[2], D_KORT[2], D_OPEN[5], D_KORT[3], D_OPEN[6], D_KORT[4]];
const D_VERB = [['lopen', 'lo-pen', 'loopen|loppen', 1], ['maken', 'ma-ken', 'maaken|makken', 1], ['slapen', 'sla-pen', 'slaapen|slappen', 1], ['praten', 'pra-ten', 'praaten|pratten', 1], ['eten', 'e-ten', 'eeten|etten', 1],
  ['zwemmen', 'zwem-men', 'zwemen|zweemen', 1], ['stoppen', 'stop-pen', 'stopen|stoopen', 1], ['kloppen', 'klop-pen', 'klopen|kloopen', 1], ['zitten', 'zit-ten', 'ziten|zieten', 1], ['rennen', 'ren-nen', 'renen|reenen', 1]];
const OGP = ['ma-nen', 'man-nen', 'bo-men', 'bom-men', 'kat-ten', 'ha-nen', 'bal-len', 'pe-ren', 'kam-men', 'lo-pen', 'zwem-men', 'ma-ken'];
const D_ALLES = [D_OPEN[3], D_KORT[5], D_VERB[0], D_KORT[8], D_OPEN[7], D_VERB[5], D_KORT[9], D_VERB[2], D_OPEN[9], D_KORT[7]];
registerLes('taal/dubbel', {
  aanpak: {
    naam: 'De Klap-aanpak',
    ezel: 'Klap – Hoor – Regel – Schrijf – Check',
    stappen: ['Klap het woord in lettergrepen', 'Hoor: lange of korte klank?', 'Regel: lang één, kort twee', 'Schrijf het woord op', 'Check: lees het hardop'],
    voorbeeld: { som: 'meervoud van maan', regels: ['Klap: ma-nen', 'Hoor: lange klank in ma-', 'Regel: lang = één letter', 'Schrijf: manen', 'Check: ma-nen, hardop gelezen ✓'] }
  },
  lessen: [
    { id: 'dubbel-1', titel: 'Klap het woord: open of dicht', doel: 'Ik klap een woord in lettergrepen.',
      warm: [G('taal/dubbel', 'easy'), G('taal/dubbel', 'easy')],
      film: [
        W('Klap het woord in lettergrepen. Zo hoor je de stukjes.', ['ma', 'nen'], { 0: 'klank' }, {}, true),
        W('Eindigt het stukje op een klinker? Dan is het open.', ['ma', 'nen'], { 0: 'regel' }, { 0: 'open' }, true),
        // eigen ezelsbrug
        W('Ezelsbrug: een open stukje is een open deur. Lange klank.', ['bo', 'men'], { 0: 'regel' }, { 0: 'open deur' }, true),
        W('Eindigt het stukje op een medeklinker? Dan is het gesloten.', ['man', 'nen'], { 0: 'regel' }, { 0: 'gesloten' }, true),
        W('Gesloten is een dichte deur. Korte klank. Hoor: man-nen.', ['bom', 'men'], { 0: 'regel' }, { 0: 'dichte deur' }, true, J('Is ma-nen open of gesloten?', ['open', 'gesloten'], 0))
      ],
      samen: [S('Klap: ma-nen', OG('ma-nen')), S('Hoor: korte klank?', OG('man-nen')), S('Regel: open of gesloten', OG('bo-men'))],
      check: [OG('bom-men'), OG('ha-nen'), OG('kat-ten')],
      extra: { film: [W('Klap het woord: ma-nen. Twee klappen.', ['ma', 'nen'], { 0: 'klank' }, {}, true), W('Ma- eindigt op een klinker. Dus open.', ['ma'], { 0: 'regel' }, { 0: 'open' })], q: [OG('pe-ren'), OG('bal-len'), OG('lo-pen')] },
      zelf: mk(OG, OGP.map(x => [x]), 3, 6),
      pip: { vraag: 'Wat is bo- in bo-men?', opties: ['Een open stukje: lange klank', 'Een gesloten stukje', 'Een korte klank'], goed: 0 },
      trucs: ['S03'] },
    { id: 'dubbel-2', titel: 'Lange klank: één letter', doel: 'Bij een lange klank schrijf ik één klinker.',
      warm: mk(OG, OGP.map(x => [x]), 0, 2),
      film: [
        W('Maan krijgt -en erbij. Klap: ma-nen.', ['ma', 'nen'], { 0: 'klank' }, {}, true),
        W('Hoor: ma- is een lange klank. Het stukje is open.', ['ma'], { 0: 'regel' }, { 0: 'lang' }),
        W('Regel: lang = één letter. Dus niet maanen.', ['ma', 'nen'], { 0: 'regel' }, { 0: 'één a' }, true),
        W('Schrijf: manen. Check: lees ma-nen hardop.', ['ma', 'nen'], { 0: 'stam', 1: 'stam' }, {}, true),
        W('Ook bomen, ramen, benen: lang en open. Check!', ['bo', 'men'], { 0: 'regel' }, { 0: 'één o' }, true, J('Hoeveel a\'s heeft manen?', ['één', 'twee'], 0))
      ],
      samen: [S('Klap: bo-men', D(...D_OPEN[1])), S('Hoor: lange klank, open', D(...D_OPEN[2])), S('Regel: lang = één', D(...D_OPEN[3]))],
      check: mk(D, D_OPEN, 4, 3),
      extra: { film: [W('Bo-men: bo- is open. Eén o.', ['bo', 'men'], { 0: 'regel' }, { 0: 'één o' }, true), W('Be-nen: be- is open. Eén e.', ['be', 'nen'], { 0: 'regel' }, { 0: 'één e' }, true)], q: mk(D, D_OPEN, 0, 3) },
      zelf: [...mk(D, D_OPEN, 3, 4), G('taal/dubbel', 'medium'), G('taal/dubbel', 'medium')],
      pip: { vraag: 'Lange klank in een open stukje. Hoeveel klinkers?', opties: ['Eén', 'Twee'], goed: 0 },
      trucs: ['S03'] },
    { id: 'dubbel-3', titel: 'Korte klank: verdubbel', doel: 'Bij een korte klank schrijf ik twee medeklinkers.',
      warm: mk(D, D_OPEN, 6, 2),
      film: [
        W('Man krijgt -en erbij. Klap: man-nen.', ['man', 'nen'], { 0: 'klank' }, {}, true),
        W('Hoor: man- is een korte klank. Het stukje is gesloten.', ['man'], { 0: 'regel' }, { 0: 'kort' }),
        W('Regel: kort = twee medeklinkers. Dus niet manen.', ['man', 'nen'], { 0: 'regel' }, { 0: 'nn' }, true),
        // eigen ezelsbrug
        W('Ezelsbrug: een korte klank wil een dichte deur: twee letters.', ['kat', 'ten'], { 0: 'regel' }, { 0: 'dichte deur' }, true),
        W('Schrijf: mannen. Check: lees man-nen hardop. Ook katten, ballen!', ['bal', 'len'], { 0: 'regel' }, { 0: 'll' }, true, J('Hoeveel n\'s heeft mannen?', ['twee', 'één'], 0))
      ],
      samen: [S('Klap: kat-ten', D(...D_KORT[5])), S('Hoor: korte klank, gesloten', D(...D_KORT[6])), S('Regel: kort = twee', D(...D_KORT[7]))],
      check: mk(D, D_KORT, 8, 3),
      extra: { film: [W('Kat-ten: kat is kort. Twee t\'s.', ['kat', 'ten'], { 0: 'regel' }, { 0: 'tt' }, true), W('Bal-len: bal is kort. Twee l\'s.', ['bal', 'len'], { 0: 'regel' }, { 0: 'll' }, true)], q: mk(D, D_KORT, 0, 3) },
      zelf: [...mk(D, D_KORT, 3, 4), G('taal/dubbel', 'medium'), G('taal/dubbel', 'medium')],
      pip: { vraag: 'Korte klank, gesloten stukje. Wat doe je?', opties: ['Twee medeklinkers', 'Eén medeklinker', 'Twee klinkers'], goed: 0 },
      trucs: ['S04'] },
    { id: 'dubbel-4', titel: 'Maan of man? Bomen of bommen?', doel: 'Ik kies tussen manen en mannen.',
      warm: [D(...D_OPEN[0]), D(...D_KORT[0])],
      film: [
        W('Maan en man klinken bijna gelijk. Klap ze allebei.', ['ma', 'nen'], { 0: 'klank' }, {}, true),
        W('Maan: lange klank. Open. Eén a: ma-nen.', ['ma', 'nen'], { 0: 'regel' }, { 0: 'open' }, true),
        W('Man: korte klank. Gesloten. Twee n\'s: man-nen.', ['man', 'nen'], { 0: 'regel' }, { 0: 'dicht' }, true),
        W('Ook bomen en bommen. Boom is lang, bom is kort.', ['bo', 'men'], { 0: 'regel' }, { 0: 'boom' }, true),
        W('Klap. Hoor. Regel. Schrijf. Check. Steeds hetzelfde!', ['Klap', 'Hoor', 'Regel', 'Schrijf', 'Check'], {}, {}, false, J('Welke past bij een korte klank?', ['bommen', 'bomen'], 0))
      ],
      samen: [S('Hoor: lang of kort?', D(...D_PAAR[0])), S('Hoor: lang of kort?', D(...D_PAAR[1])), S('Regel: kies één of twee', D(...D_PAAR[2]))],
      check: [D(...D_PAAR[3]), D(...D_PAAR[4]), D(...D_PAAR[5])],
      extra: { film: [W('Boom: lang. Bomen met één o.', ['bo', 'men'], { 0: 'regel' }, {}, true), W('Bom: kort. Bommen met twee m\'s.', ['bom', 'men'], { 0: 'regel' }, {}, true)], q: [D(...D_PAAR[6]), D(...D_PAAR[7]), D(...D_PAAR[9])] },
      zelf: [...mk(D, D_PAAR, 6, 6)],
      pip: { vraag: 'Wat is het meervoud van bom?', opties: ['bommen', 'bomen'], goed: 0 },
      trucs: ['S03', 'S04'], verbinding: 'lettergreep-dubbel' },
    { id: 'dubbel-5', titel: 'Werkwoorden: lopen of loppen?', doel: 'Ik pas de aanpak toe op werkwoorden.',
      warm: [D(...D_PAAR[4]), D(...D_PAAR[7])],
      film: [
        W('Ook werkwoorden volgen de aanpak. Klap: lo-pen.', ['lo', 'pen'], { 0: 'klank' }, {}, true),
        W('Hoor: lo- is lang en open. Eén o: lopen.', ['lo', 'pen'], { 0: 'regel' }, { 0: 'één o' }, true),
        W('Klap: zwem-men. Hoor: korte klank. Twee m\'s.', ['zwem', 'men'], { 0: 'regel' }, { 0: 'mm' }, true),
        W('Maken, slapen, eten: lang. Stoppen, zitten, rennen: kort.', ['ma', 'ken'], { 0: 'regel' }, {}, true),
        W('Schrijf. Check: lees het werkwoord hardop in stukjes.', ['stop', 'pen'], { 0: 'regel' }, { 0: 'pp' }, true, J('Welke is goed?', ['stoppen', 'stopen'], 0))
      ],
      samen: [S('Klap: lo-pen', D(...D_VERB[0])), S('Hoor: lang of kort?', D(...D_VERB[5])), S('Regel: kies één of twee', D(...D_VERB[6]))],
      check: [D(...D_VERB[3]), D(...D_VERB[8]), D(...D_VERB[4])],
      extra: { film: [W('Lo-pen: lang, één o.', ['lo', 'pen'], { 0: 'regel' }, {}, true), W('Zit-ten: kort, twee t\'s.', ['zit', 'ten'], { 0: 'regel' }, {}, true)], q: [D(...D_VERB[1]), D(...D_VERB[7]), D(...D_VERB[9])] },
      zelf: [...mk(D, D_ALLES, 0, 6)],
      pip: { vraag: 'Welke werkwoorden hebben twee medeklinkers?', opties: ['zwemmen en stoppen', 'lopen en maken', 'eten en slapen'], goed: 0 },
      trucs: ['S03', 'S04'] }
  ],
  proef: { n: 10, gen: ['taal/dubbel'], mix: ['taal/dt'], items: [...mk(D, D_ALLES, 0, 7), OG('bom-men'), OG('ma-ken'),
    K('Welk woord is niet goed geschreven?', 'maanen', ['mannen', 'bomen', 'katten'], 'Klap, Hoor: lang of kort? Lang = één, kort = twee.', 'Maan: lang, dus manen.', 'Kijk nog eens: dit woord is goed. Zoek het woord waar het niet klopt.')] }
});

/* ============================ d of t, b of p, nooit v of z, werkwoord ============================ */
const DT_E = [['hon_', 'd', 'honden', 'De ~ blaft.'], ['han_', 'd', 'handen', 'Steek je ~ op.'], ['paar_', 'd', 'paarden', 'Het ~ galoppeert.'], ['kaar_', 't', 'kaarten', 'Ik stuur oma een ~.'], ['be_', 'd', 'bedden', 'Mijn ~ is lekker zacht.'],
  ['broo_', 'd', 'broden', 'De bakker bakt ~.'], ['kran_', 't', 'kranten', 'Opa leest de ~.'], ['plan_', 't', 'planten', 'De ~ heeft water nodig.'], ['fees_', 't', 'feesten', 'Wat een leuk ~!'], ['woor_', 'd', 'woorden', 'Dat ~ is moeilijk.'],
  ['tan_', 'd', 'tanden', 'Mijn ~ wiebelt.'], ['hoe_', 'd', 'hoeden', 'De tovenaar draagt een ~.'], ['voe_', 't', 'voeten', 'Mijn ~ is koud.'], ['vrien_', 'd', 'vrienden', 'Pip is mijn beste ~.'], ['poor_', 't', 'poorten', 'De ~ van het kasteel is dicht.']];
const DT_BP = [['kra_', 'b', 'krabben', 'De ~ loopt zijwaarts.'], ['we_', 'b', 'webben', 'De spin maakt een ~.'], ['lam_', 'p', 'lampen', 'De ~ geeft licht.'], ['kam_', 'p', 'kampen', 'Wij slapen in een ~.'],
  ['knoo_', 'p', 'knopen', 'Ik naai een ~ aan mijn jas.'], ['ri_', 'b', 'ribben', 'Een ~ zit in je lijf.'], ['schaa_', 'p', 'schapen', 'Het ~ staat in de wei.']];
const DT_FS = [['brie_', 'f', 'brieven', 'Ik schrijf een ~ aan oma.'], ['wol_', 'f', 'wolven', 'De ~ huilt naar de maan.'], ['lie_', 'f', 'lieve', 'Pip is een ~ draakje.'], ['gra_', 'f', 'graven', 'De ~ woont in een kasteel.'],
  ['dui_', 'f', 'duiven', 'De ~ vliegt weg.'], ['boe_', 'f', 'boeven', 'De ~ is gevangen.'], ['hui_', 's', 'huizen', 'Het ~ is wit.'], ['mui_', 's', 'muizen', 'De ~ eet kaas.'], ['rei_', 's', 'reizen', 'Het is een lange ~.'],
  ['haa_', 's', 'hazen', 'De ~ rent hard.'], ['roo_', 's', 'rozen', 'De ~ ruikt lekker.'], ['neu_', 's', 'neuzen', 'Mijn ~ is koud.'], ['prij_', 's', 'prijzen', 'De ~ is te hoog.']];
// werkwoord: inf, stam, kind (ik | hij | inv), zin met ~
const VT = (inf, stam, kind, zin) => {
  const tEnd = /t$/.test(stam), dEnd = /d$/.test(stam), good0 = kind === 'hij' ? (tEnd ? stam : stam + 't') : stam, up = kind === 'inv', good = up ? cap(good0) : good0;
  const wr = [...new Set([stam, stam + 't', stam.replace(/d$/, 't')].filter(x => x !== good0))].slice(0, 2).map(x => up ? cap(x) : x);
  const ver = dEnd ? ` Verleng: wij ${inf}, je hoort een d.` : '';
  const expl = kind === 'ik' ? `Lees: het gaat om ik. Stam: ${stam}. Schrijf: ik ${stam}, zonder t.${ver}`
    : kind === 'hij' ? (tEnd ? `Lees: het gaat om hij of zij. Stam: ${stam}. De stam eindigt al op t, dus er komt niet nog een t bij: ${stam}.`
      : `Lees: het gaat om hij of zij. Stam: ${stam}. Schrijf: stam + t = ${stam}t.${ver}`)
      : `Check: jij staat erachter, dus geen t. Schrijf: ${cap(stam)} jij?${ver}`;
  const fb = kind === 'ik' ? `Kijk nog eens: bij ik schrijf je alleen de stam: ${stam}.` : kind === 'hij' ? `Kijk nog eens: bij hij of zij schrijf je stam + t: ${good0}.` : `Kijk nog eens: staat jij erachter? Dan geen t: ${cap(stam)} jij?`;
  return K(`Welke vorm past? ${zin.replace('~', '<b>___</b>')} <small>(${inf})</small>`, good, wr, 'Lees: wie doet het? Haal -en weg voor de stam. Ik = stam, hij = stam + t. Staat jij erachter? Geen t.', expl, fb);
};
const V_IK = [['lopen', 'loop', 'ik', 'Ik ~ naar school.'], ['vinden', 'vind', 'ik', 'Ik ~ de sleutel onder de mat.'], ['worden', 'word', 'ik', 'Ik ~ heel goed in toveren.'], ['werken', 'werk', 'ik', 'Ik ~ hard aan een spreuk.'],
  ['antwoorden', 'antwoord', 'ik', 'Ik ~ heel snel.'], ['landen', 'land', 'ik', 'Ik ~ zachtjes op het dak.']];
const V_HIJ = [['lopen', 'loop', 'hij', 'Hij ~ naar de toren.'], ['werken', 'werk', 'hij', 'Pip ~ hard aan een spreuk.'], ['spelen', 'speel', 'hij', 'Het meisje ~ buiten.'], ['zingen', 'zing', 'hij', 'Hij ~ een liedje.'],
  ['wachten', 'wacht', 'hij', 'Hij ~ op de bus.'], ['praten', 'praat', 'hij', 'Hij ~ met een pratende kat.'], ['zitten', 'zit', 'hij', 'Pip ~ op een wolkje.'], ['eten', 'eet', 'hij', 'Hij ~ een maankoekje.']];
const V_D = [['vinden', 'vind', 'hij', 'Pip ~ de sleutel onder de mat.'], ['worden', 'word', 'hij', 'Het meisje ~ heel goed in toveren.'], ['houden', 'houd', 'hij', 'Pip ~ van pastechi.'], ['rijden', 'rijd', 'hij', 'De tovenaar ~ op een bezem.'],
  ['raden', 'raad', 'hij', 'Hij ~ het geheime woord.'], ['landen', 'land', 'hij', 'De draak ~ op het dak.'], ['antwoorden', 'antwoord', 'hij', 'Pip ~ vriendelijk.']];
const V_INV = [['lopen', 'loop', 'inv', '~ jij mee naar het strand?'], ['vinden', 'vind', 'inv', '~ jij het leuk?'], ['worden', 'word', 'inv', '~ jij ook zo moe?'], ['werken', 'werk', 'inv', '~ jij hard?'],
  ['houden', 'houd', 'inv', '~ jij van pastechi?'], ['wachten', 'wacht', 'inv', '~ jij op de bus?'], ['spelen', 'speel', 'inv', '~ jij mee?'], ['rijden', 'rijd', 'inv', '~ jij op een fiets?']];
const V_MIX = [V_IK[0], V_HIJ[0], V_D[0], V_INV[0], V_D[1], V_IK[2], V_HIJ[4], V_INV[1], V_D[2], V_IK[1], V_HIJ[5], V_INV[4]];
registerLes('taal/dt', {
  aanpak: {
    naam: 'De Langer-aanpak',
    ezel: 'Lees – Verleng – Hoor – Schrijf – Check',
    stappen: ['Lees: wat moet er staan?', 'Verleng: maak langer, of zeg "wij"', 'Hoor: welke letter hoor je?', 'Schrijf: hij = stam + t', 'Check: staat jij erachter? Geen t'],
    voorbeeld: { som: 'De ho_ blaft', regels: ['Lees: d of t aan het eind?', 'Verleng: honden', 'Hoor: ik hoor een d', 'Schrijf: hond', 'Check: lees de zin: de hond blaft ✓'] }
  },
  lessen: [
    { id: 'dt-1', titel: 'Maak het langer: d of t', doel: 'Ik maak het woord langer voor d of t.',
      warm: [G('taal/dt', 'easy'), G('taal/dt', 'easy')],
      film: [
        W('Aan het eind van een woord hoor je altijd een t.', ['hon', 'd'], { 1: 'klank' }, { 1: 'd of t?' }),
        W('Lees het woord. Verleng: maak het langer. Honden!', ['hon', 'den'], { 0: 'stam', 1: 'klank' }, { 1: 'd!' }, true),
        W('Hoor: in honden hoor je een d. Schrijf: hond.', ['hon', 'd'], { 1: 'klank' }, { 1: 'd' }),
        W('Kaart wordt kaarten. Hoor je een t. Schrijf: kaart.', ['kaar', 't', 'en'], { 1: 'klank' }, { 1: 't' }),
        W('Check: lees de zin nog eens. De hond blaft. Klopt!', ['De', 'hond', 'blaft'], { 1: 'klank' }, {}, false, J('Honden: welke letter hoor je?', ['d', 't'], 0))
      ],
      samen: [S('Verleng: honden', LQ(...DT_E[0])), S('Hoor: d of t?', LQ(...DT_E[3])), S('Schrijf en Check', LQ(...DT_E[4]))],
      check: mk(LQ, DT_E, 5, 3),
      extra: { film: [W('Hond, honden: ik hoor een d.', ['hond', 'honden'], { 0: 'stam', 1: 'stam' }, { 0: 'd' }), W('Kaart, kaarten: ik hoor een t.', ['kaart', 'kaarten'], { 0: 'stam', 1: 'stam' }, { 0: 't' })], q: mk(LQ, DT_E, 0, 3) },
      zelf: [...mk(LQ, DT_E, 8, 4), G('taal/dt', 'medium'), G('taal/dt', 'medium')],
      pip: { vraag: 'Je hoort aan het eind een t. Wat doe je?', opties: ['Ik maak het woord langer', 'Ik schrijf altijd t', 'Ik schrijf altijd d'], goed: 0 },
      trucs: ['S05'], verbinding: 'langer-dt' },
    { id: 'dt-2', titel: 'Ook b of p', doel: 'Ik maak het langer voor b of p.',
      warm: mk(LQ, DT_E, 10, 2),
      film: [
        W('Dezelfde truc werkt ook voor b en p.', ['kra', 'b'], { 1: 'klank' }, { 1: 'b of p?' }),
        W('Lees. Verleng: krabben. Hoor: ik hoor een b.', ['kra', 'b', 'ben'], { 1: 'klank' }, { 1: 'b' }),
        W('Lamp wordt lampen. Hoor: ik hoor een p.', ['lam', 'p', 'en'], { 1: 'klank' }, { 1: 'p' }),
        W('Schrijf: krab en lamp. Check: lees de zin nog eens.', ['krab', 'lamp'], { 0: 'stam', 1: 'stam' }, {}),
        W('Let op: de truc werkt voor d/t en b/p. Niet voor alle letters.', ['d/t', 'b/p'], { 0: 'regel', 1: 'regel' }, {}, false, J('Voor welke letters werkt langermaken?', ['d/t en b/p', 'alle letters'], 0))
      ],
      samen: [S('Verleng: krabben', LQ(...DT_BP[0])), S('Hoor: b of p?', LQ(...DT_BP[2])), S('Schrijf en Check', LQ(...DT_BP[4]))],
      check: [LQ(...DT_BP[1]), LQ(...DT_BP[3]), LQ(...DT_BP[5])],
      extra: { film: [W('Krab, krabben: ik hoor een b.', ['krab', 'krabben'], { 0: 'stam', 1: 'stam' }, {}), W('Lamp, lampen: ik hoor een p.', ['lamp', 'lampen'], { 0: 'stam', 1: 'stam' }, {})], q: [LQ(...DT_BP[0]), LQ(...DT_BP[2]), LQ(...DT_BP[6])] },
      zelf: [...mk(LQ, DT_BP, 0, 4), LQ(...DT_E[2]), G('taal/dt', 'medium')],
      pip: { vraag: 'Je hoort aan het eind een p. Wat doe je?', opties: ['Ik verleng: lampen, krabben', 'Ik schrijf altijd p', 'Ik schrijf altijd b'], goed: 0 },
      trucs: ['S06'] },
    { id: 'dt-3', titel: 'Nooit een v of z aan het eind', doel: 'Ik schrijf f of s aan het eind.',
      warm: [LQ(...DT_E[1]), LQ(...DT_BP[3])],
      film: [
        W('Brieven heeft een v. Maar aan het eind staat geen v.', ['brie', 'f'], { 1: 'let' }, { 1: 'f, niet v' }),
        W('Lees. Verleng: brieven. Hoor: ik hoor een v.', ['brie', 'ven'], { 0: 'stam', 1: 'klank' }, { 1: 'v' }),
        W('Regel: een woord eindigt nooit op v of z. Dus f.', ['brie', 'f'], { 1: 'regel' }, { 1: 'f' }),
        W('Huizen heeft een z. Aan het eind: huis, met s.', ['hui', 's'], { 1: 'regel' }, { 1: 's' }),
        W('Check: lees de zin nog eens. Een brief, een huis.', ['brief', 'huis'], { 0: 'stam', 1: 'stam' }, {}, false, J('Welke letter staat aan het eind van brief?', ['f', 'v'], 0))
      ],
      samen: [S('Verleng: brieven', LQ(...DT_FS[0])), S('Hoor: v? Schrijf f', LQ(...DT_FS[3])), S('Verleng: huizen', LQ(...DT_FS[6]))],
      check: [LQ(...DT_FS[1]), LQ(...DT_FS[7]), LQ(...DT_FS[2])],
      extra: { film: [W('Wolven: ik hoor v. Aan het eind: wolf.', ['wolf', 'wolven'], { 0: 'stam', 1: 'stam' }, { 0: 'f' }), W('Muizen: ik hoor z. Aan het eind: muis.', ['muis', 'muizen'], { 0: 'stam', 1: 'stam' }, { 0: 's' })], q: [LQ(...DT_FS[4]), LQ(...DT_FS[8]), LQ(...DT_FS[10])] },
      zelf: [...mk(LQ, DT_FS, 3, 6)],
      pip: { vraag: 'Welke letter staat nooit aan het eind van een woord?', opties: ['v en z', 'f en s', 'd en t'], goed: 0 },
      trucs: ['S05'], verbinding: 'nooit-v-z' },
    { id: 'dt-4', titel: 'Ik loop, hij loopt', doel: 'Ik schrijf ik = stam, hij = stam + t.',
      warm: mk(LQ, DT_E, 12, 2),
      film: [
        Z('Lees: wie doet het? Ik loop naar school.', ['Ik', 'loop', 'naar', 'school'], { 1: 'pv' }),
        Z('Stam: haal -en weg. Lopen wordt loop.', ['lopen', '→', 'loop'], { 2: 'pv' }),
        Z('Schrijf: ik loop. Bij ik alleen de stam.', ['Ik', 'loop'], { 1: 'pv' }),
        Z('Schrijf: hij loopt. Bij hij is het stam + t.', ['Hij', 'loopt'], { 1: 'pv' }),
        Z('Ook jij, zij en het meisje: stam + t. Zij loopt, jij loopt.', ['Jij', 'loopt'], { 1: 'pv' }, J('Hoe schrijf je: Pip … (werken)?', ['werkt', 'werk'], 0))
      ],
      samen: [S('Lees: wie? Ik. Stam!', VT(...V_IK[0])), S('Lees: wie? Hij. Stam + t', VT(...V_HIJ[0])), S('Schrijf: stam + t', VT(...V_HIJ[2]))],
      check: [VT(...V_IK[3]), VT(...V_HIJ[1]), VT(...V_HIJ[3])],
      extra: { film: [Z('Ik werk. Hij werkt. Ik niets erbij, hij + t.', ['Ik', 'werk', 'Hij', 'werkt'], { 1: 'pv', 3: 'pv' }), Z('Ik speel. Zij speelt. Altijd de stam eerst.', ['Ik', 'speel', 'Zij', 'speelt'], { 1: 'pv', 3: 'pv' })], q: [VT(...V_IK[0]), VT(...V_HIJ[0]), VT(...V_HIJ[2])] },
      zelf: [...mk(VT, V_IK, 0, 2), ...mk(VT, V_HIJ, 0, 4)],
      pip: { vraag: 'Hoe schrijf je: Hij … (zingen)?', opties: ['zingt', 'zing', 'zingen'], goed: 0 },
      trucs: ['S18'], verbinding: 'stam-t' },
    { id: 'dt-5', titel: 'Hij vindt, hij wordt; loop jij?', doel: 'Ik gebruik Verleng bij stam op d en jij.',
      warm: [VT(...V_IK[0]), VT(...V_HIJ[0])],
      film: [
        Z('Stam op d: vind. Verleng: wij vinden. Hoor je een d!', ['vinden', '→', 'vind'], { 2: 'pv' }),
        Z('Schrijf: ik vind. Bij ik alleen de stam, met d.', ['Ik', 'vind'], { 1: 'pv' }),
        Z('Schrijf: hij vindt. Stam + t: d en t samen.', ['Hij', 'vindt'], { 1: 'pv' }),
        Z('Staat de stam al op t? Dan geen tweede t. Hij praat.', ['Hij', 'praat'], { 1: 'pv' }),
        Z('Check: staat jij erachter? Dan geen t. Vind jij het leuk?', ['Vind', 'jij', 'het', 'leuk'], { 0: 'pv' }, J('Hoe schrijf je: ... jij mee? (lopen)', ['Loop', 'Loopt'], 0))
      ],
      samen: [S('Verleng: wij vinden, d', VT(...V_D[0])), S('Schrijf: stam + t = wordt', VT(...V_D[1])), S('Check: jij erachter? Geen t', VT(...V_INV[0]))],
      check: [VT(...V_D[3]), VT(...V_INV[3]), VT(...V_HIJ[4])],
      extra: { film: [Z('Hij houdt. De stam is houd, plus t.', ['Hij', 'houdt'], { 1: 'pv' }), Z('Houd jij van pastechi? Geen t, want jij staat erachter.', ['Houd', 'jij', 'van', 'pastechi'], { 0: 'pv' })], q: [VT(...V_D[2]), VT(...V_INV[4]), VT(...V_HIJ[5])] },
      zelf: mk(VT, V_MIX, 0, 6),
      pip: { vraag: 'Staat jij achter het werkwoord. Krijgt het een t?', opties: ['Nee: Loop jij?', 'Ja: Loopt jij?'], goed: 0 },
      trucs: ['S18', 'L05'] }
  ],
  proef: { n: 10, gen: ['taal/dt'], mix: ['taal/vorm'], items: [LQ(...DT_E[0]), LQ(...DT_E[3]), LQ(...DT_BP[0]), LQ(...DT_FS[0]), LQ(...DT_FS[6]), VT(...V_IK[0]), VT(...V_HIJ[0]), VT(...V_D[0]), VT(...V_INV[1]),
    K('Welk woord is niet goed geschreven?', 'hont', ['kaart', 'brief', 'lamp'], 'Lees. Verleng: honden. Hoor: een d.', 'Hond: honden heeft een d.', 'Kijk nog eens: dit woord is goed. Zoek het woord waar het niet klopt.')] }
});

/* ============================ meervoud en verkleinwoord ============================ */
// base, goed (met - voor hak), foute vormen
const M = (base, hy, wr) => {
  const good = hy.replace('-', ''), ap = /'s$/.test(good);
  let regel;
  if (hy.includes('-')) regel = isOpen(hy) ? `Klap: ${hy}. Lange klank, open: één klinker. Regel: -en` : `Klap: ${hy}. Korte klank, gesloten: twee medeklinkers. Regel: -en`;
  else if (/eren$|^steden$/.test(good)) regel = 'uitzondering: leer deze woorden uit je hoofd (kinderen, eieren, liederen, steden)';
  else if (ap) regel = `${base} eindigt op een klinker (a, i, o, u, y), dus 's`;
  else if (/s$/.test(good)) regel = 'woorden op -el, -er, -em, -en krijgen meestal -s';
  else regel = 'meestal gewoon -en';
  return K(`Wat is het meervoud van <b>${base}</b>?`, good, wr.split('|'), "Klap het woord. Hoor: eindigt het op een klinker? Dan 's. Op -el, -er, -em, -en? Meestal -s. Anders -en.",
    `Klap, Hoor, Regel: ${regel}. Schrijf: ${good}.`, `Kijk nog eens: ${regel}.`);
};
const C = (base, good, wr) => K(`Wat is het meervoud van <b>${base}</b>? Kijk naar het laatste stukje.`, good, wr.split('|'), 'Het laatste stukje van het woord krijgt het meervoud. Klap het samengestelde woord.',
  `Klap: ${base}. Het laatste stukje bepaalt het meervoud. Schrijf: ${good}.`, `Kijk nog eens: neem het laatste stukje van ${base} en maak daar het meervoud van.`);
const M_EN = [['boek', 'boeken', 'boeks|boekken'], ['boom', 'bo-men', 'boomen|bommen'], ['kat', 'kat-ten', 'katen|kats'], ['kast', 'kasten', 'kastten|kasts'], ['hond', 'honden', 'honds|hondden'], ['bal', 'bal-len', 'balen|balls'],
  ['haan', 'ha-nen', 'haanen|hannen'], ['vis', 'vis-sen', 'visen|viss'], ['raam', 'ra-men', 'raamen|rammen'], ['stok', 'stok-ken', 'stoken|stoks']];
const M_S = [['tafel', 'tafels', 'tafelen|tafel\'s'], ['appel', 'appels', 'appelen|appel\'s'], ['lepel', 'lepels', 'lepelen|lepeln'], ['bezem', 'bezems', 'bezemen|bezem\'s'], ['vogel', 'vogels', 'vogelen|vogeln'],
  ['vader', 'vaders', 'vaderen|vader\'s'], ['bakker', 'bakkers', 'bakkeren|bakker\'s'], ['kind', 'kinderen', 'kinden|kinds'], ['ei', 'eieren', 'eien|eis'], ['lied', 'liederen', 'lieden|lieds'], ['stad', 'steden', 'stadden|stads']];
const M_AP = [['auto', "auto's", 'autos|autoos'], ['foto', "foto's", 'fotos|fotoën'], ['oma', "oma's", 'omas|omaas'], ['baby', "baby's", 'babys|babies'], ['paraplu', "paraplu's", 'paraplus|parapluen'], ['taxi', "taxi's", 'taxis|taxies'], ['zebra', "zebra's", 'zebras|zebraas']];
const M_SAM = [['schooltas', 'schooltassen', 'schooltasen|schooltassens'], ['fietsband', 'fietsbanden', 'fietsbands|fietsbanen'], ['voetbal', 'voetballen', 'voetbalen|voetbals'], ['strandstoel', 'strandstoelen', 'strandstoels|strandstoelens'],
  ['schoolboek', 'schoolboeken', 'schoolboeks|schoolboekken'], ['zwembad', 'zwembaden', 'zwembads|zwembadden']];
const M_MIX = [M_EN[0], M_S[0], M_AP[0], M_EN[2], M_S[7], M_AP[3], M_EN[1], M_S[5], M_AP[4], M_EN[8], M_S[1], M_AP[2]];
// verkleinwoord
const VK = (base, good, wr) => {
  const regel = /etje$/.test(good) ? '-etje: korte klank + l, n, r, m of ng' : /pje$/.test(good) ? '-pje: lange klank + m' : /kje$/.test(good) ? '-kje: na -ing met de klemtoon vooraan' : /tje$/.test(good) ? '-tje: na een lange klank, of na l, n, r, w' : '-je: na andere letters';
  return K(`Wat is het verkleinwoord van <b>${base}</b>?`, good, wr.split('|'), 'Klap het woord. Hoor: lange of korte klank? Welke letter staat aan het eind? Dan kies je -je, -tje, -pje of -etje.',
    `Klap, Hoor, Regel: ${regel}. Schrijf: ${good}.`, `Kijk nog eens: ${regel}.`);
};
const V_JE = [['boek', 'boekje', 'boektje|boeketje'], ['vis', 'visje', 'vistje|visetje'], ['huis', 'huisje', 'huistje|huizetje'], ['kat', 'katje', 'kattje|katetje'], ['dag', 'dagje', 'dagtje|dagetje'], ['hand', 'handje', 'handtje|handetje'],
  ['bank', 'bankje', 'banktje|banketje'], ['wolk', 'wolkje', 'wolktje|wolketje'], ['lamp', 'lampje', 'lampetje|lamptje']];
const V_TJE = [['stoel', 'stoeltje', 'stoelje|stoeletje'], ['deur', 'deurtje', 'deurje|deuretje'], ['been', 'beentje', 'beenje|beenetje'], ['tuin', 'tuintje', 'tuinje|tuinetje'], ['ei', 'eitje', 'eije|eietje'],
  ['tafel', 'tafeltje', 'tafelje|tafeletje'], ['auto', 'autootje', 'autotje|autoje'], ['oma', 'omaatje', 'omatje|omaje']];
const V_PE = [['boom', 'boompje', 'boomtje|boomje'], ['bloem', 'bloempje', 'bloemtje|bloemje'], ['raam', 'raampje', 'raamtje|raamje'], ['bal', 'balletje', 'baltje|balje'], ['man', 'mannetje', 'mantje|manje'],
  ['zon', 'zonnetje', 'zontje|zonje'], ['ster', 'sterretje', 'stertje|sterje'], ['kam', 'kammetje', 'kamtje|kamje'], ['ring', 'ringetje', 'ringje|ringtje'], ['pen', 'pennetje', 'pentje|penje'], ['koning', 'koninkje', 'koningje|koningetje']];
const V_MIX2 = [V_JE[0], V_TJE[0], V_PE[0], V_PE[3], V_JE[2], V_TJE[3], V_PE[4], V_JE[6], V_TJE[2], V_PE[1]];
registerLes('taal/meervoud', {
  aanpak: {
    naam: 'De Klap-Hoor-Regel-aanpak',
    ezel: 'Klap – Hoor – Regel – Schrijf – Check',
    stappen: [VAST, 'Hoor: eindigt het op een klinker?', "Regel: -en, -s, 's of -tje", 'Schrijf het woord op', 'Check: zeg het hardop'],
    voorbeeld: { som: 'meervoud van auto', regels: ['Klap: au-to', 'Hoor: het eindigt op een o', "Regel: na a, i, o, u, y komt 's", "Schrijf: auto's", "Check: zeg auto's hardop ✓"] }
  },
  lessen: [
    { id: 'mv-1', titel: 'Meestal -en', doel: 'Ik maak een meervoud met -en.',
      warm: [G('taal/meervoud', 'easy'), G('taal/meervoud', 'easy')],
      film: [
        W('Meestal krijgt een woord -en voor het meervoud.', ['boek', 'en'], { 0: 'stam', 1: 'regel' }, { 1: '-en' }),
        W('Klap het woord. Hoor: lange of korte klank?', ['bo', 'men'], { 0: 'klank' }, {}, true),
        W('Regel: lange klank, open: één klinker. Bomen.', ['bo', 'men'], { 0: 'regel' }, { 0: 'één o' }, true),
        W('Regel: korte klank, gesloten: twee letters. Katten.', ['kat', 'ten'], { 0: 'regel' }, { 0: 'tt' }, true),
        W('Schrijf het meervoud. Check: zeg het hardop.', ['hon', 'den'], { 0: 'stam', 1: 'regel' }, {}, true, J('Meervoud van kat?', ['katten', 'katen'], 0))
      ],
      samen: [S('Klap: boe-ken. Regel: -en', M(...M_EN[0])), S('Hoor: lange klank, één o', M(...M_EN[1])), S('Hoor: korte klank, twee t\'s', M(...M_EN[2]))],
      check: [M(...M_EN[3]), M(...M_EN[5]), M(...M_EN[6])],
      extra: { film: [W('Boek wordt boeken. Gewoon -en erbij.', ['boek', 'en'], { 0: 'stam', 1: 'regel' }, {}), W('Hond wordt honden. Gewoon -en erbij.', ['hond', 'en'], { 0: 'stam', 1: 'regel' }, {})], q: [M(...M_EN[0]), M(...M_EN[4]), M(...M_EN[9])] },
      zelf: [...mk(M, M_EN, 4, 4), G('taal/meervoud', 'medium'), G('taal/meervoud', 'medium')],
      pip: { vraag: 'Welk meervoud hoort bij een open stukje?', opties: ['manen', 'mannen'], goed: 0 },
      trucs: ['S04'] },
    { id: 'mv-2', titel: '-s, -eren en samengestelde woorden', doel: 'Ik weet wanneer het meervoud -s krijgt.',
      warm: mk(M, M_EN, 6, 2),
      film: [
        W('Woorden op -el, -er, -em, -en krijgen meestal -s.', ['tafel', 's'], { 0: 'stam', 1: 'regel' }, { 1: '-s' }),
        W('Hoor het eind: -el. Regel: -s. Tafels, appels.', ['ta', 'fel', 's'], { 1: 'stam', 2: 'regel' }, { 2: '-s' }, true),
        W('Uitzondering: kind, ei, lied krijgen -eren.', ['kind', 'er', 'en'], { 1: 'regel' }, { 1: 'uitzondering' }),
        W('Samengesteld? Het laatste stukje bepaalt: schooltas, schooltassen.', ['school', 'tas', 'sen'], { 1: 'stam', 2: 'regel' }, {}, true),
        W('Klap. Hoor. Regel. Schrijf. Check. Dan klopt het meervoud.', ['Klap', 'Hoor', 'Regel', 'Schrijf', 'Check'], {}, {}, false, J('Meervoud van tafel?', ['tafels', 'tafelen'], 0))
      ],
      samen: [S('Hoor het eind: -el', M(...M_S[0])), S('Regel: -er krijgt -s', M(...M_S[5])), S('Regel: uitzondering', M(...M_S[7]))],
      check: [M(...M_S[3]), M(...M_S[8]), C(...M_SAM[0])],
      extra: { film: [W('Appel, appels. Lepel, lepels. Gewoon -s.', ['appel', 's'], { 0: 'stam', 1: 'regel' }, {}), W('Kind wordt kinderen. Dat leer je uit je hoofd.', ['kind', 'eren'], { 1: 'regel' }, {})], q: [M(...M_S[1]), M(...M_S[4]), M(...M_S[9])] },
      zelf: [M(...M_S[2]), M(...M_S[6]), M(...M_S[10]), C(...M_SAM[1]), C(...M_SAM[2]), C(...M_SAM[4])],
      pip: { vraag: 'Welke woorden krijgen meestal -s?', opties: ['Woorden op -el, -er, -em, -en', 'Woorden op -t', 'Alle woorden'], goed: 0 },
      trucs: ['S15'], verbinding: 'samenstelling-meervoud' },
    { id: 'mv-3', titel: "'s na a, i, o, u of y", doel: "Ik schrijf 's na een klinker.",
      warm: mk(M, M_S, 0, 2),
      film: [
        W('Auto eindigt op een o. Hoor: lange klank aan het eind.', ['au', 'to'], { 1: 'klank' }, { 1: 'o' }, true),
        // eigen ezelsbrug
        W("Ezelsbrug: a, i, o, u, y: de apostrof houdt de klank lang.", ['a', 'i', 'o', 'u', 'y'], { 0: 'regel', 1: 'regel', 2: 'regel', 3: 'regel', 4: 'regel' }, {}),
        W("Regel: na a, i, o, u of y komt 's. Auto's, oma's.", ['auto', "'s"], { 0: 'stam', 1: 'regel' }, { 1: "'s" }),
        W("Taxi's, baby's, paraplu's: ook met 's.", ['taxi', "'s"], { 0: 'stam', 1: 'regel' }, {}),
        W("Schrijf: foto's. Check: zeg het hardop.", ['foto', "'s"], { 0: 'stam', 1: 'regel' }, {}, false, J("Meervoud van oma?", ["oma's", 'omas'], 0))
      ],
      samen: [S('Hoor: een klinker aan het eind', M(...M_AP[0])), S("Regel: 's", M(...M_AP[2])), S('Schrijf en Check', M(...M_AP[3]))],
      check: [M(...M_AP[1]), M(...M_AP[4]), M(...M_AP[5])],
      extra: { film: [W("Auto wordt auto's. Een o eindigt, dus 's.", ['auto', "'s"], { 1: 'regel' }, {}), W("Oma wordt oma's. Een a eindigt, dus 's.", ['oma', "'s"], { 1: 'regel' }, {})], q: [M(...M_AP[0]), M(...M_AP[2]), M(...M_AP[6])] },
      zelf: [...mk(M, M_AP, 0, 4), M(...M_S[0]), M(...M_EN[0])],
      pip: { vraag: "Welke letters krijgen 's?", opties: ['a, i, o, u en y', 'alleen e', 'alle letters'], goed: 0 },
      trucs: ['S11'] },
    { id: 'mv-4', titel: 'Verkleinwoord: -je en -tje', doel: 'Ik kies tussen -je en -tje.',
      warm: [M(...M_EN[0]), M(...M_S[0])],
      film: [
        W('Een verkleinwoord maakt iets klein. Boek wordt boekje.', ['boek', 'je'], { 0: 'stam', 1: 'regel' }, { 1: '-je' }),
        W('Hoor het eind. Staat er een gewone letter? Dan -je.', ['vis', 'je'], { 0: 'stam', 1: 'regel' }, { 1: '-je' }),
        W('Lange klank of l, n, r, w erachter? Dan -tje.', ['tuin', 'tje'], { 0: 'stam', 1: 'regel' }, { 1: '-tje' }),
        W('Stoel, deur, been, ei: allemaal -tje.', ['stoel', 'tje'], { 0: 'stam', 1: 'regel' }, {}),
        W('Schrijf het verkleinwoord. Check: zeg het hardop.', ['boek', 'je'], { 0: 'stam', 1: 'regel' }, {}, false, J('Verkleinwoord van tuin?', ['tuintje', 'tuinje'], 0))
      ],
      samen: [S('Hoor het eind: k, dus -je', VK(...V_JE[0])), S('Regel: s, dus -je', VK(...V_JE[1])), S('Regel: lange klank, -tje', VK(...V_TJE[0]))],
      check: [VK(...V_JE[3]), VK(...V_TJE[1]), VK(...V_TJE[3])],
      extra: { film: [W('Huis wordt huisje. Boek wordt boekje.', ['huis', 'je'], { 0: 'stam', 1: 'regel' }, {}), W('Stoel wordt stoeltje. Deur wordt deurtje.', ['stoel', 'tje'], { 0: 'stam', 1: 'regel' }, {})], q: [VK(...V_JE[2]), VK(...V_TJE[2]), VK(...V_TJE[4])] },
      zelf: [...mk(VK, V_JE, 3, 3), ...mk(VK, V_TJE, 4, 3)],
      pip: { vraag: 'Welk eind hoort bij tuin?', opties: ['-tje', '-je'], goed: 0 },
      trucs: ['S13'] },
    { id: 'mv-5', titel: 'Verkleinwoord: -pje en -etje', doel: 'Ik schrijf boompje en balletje.',
      warm: mk(VK, V_JE, 5, 2),
      film: [
        W('Lange klank + m: dan -pje. Boom wordt boompje.', ['boom', 'pje'], { 0: 'stam', 1: 'regel' }, { 1: '-pje' }),
        W('Bloem, raam, boom: lange klank + m, dus -pje.', ['bloem', 'pje'], { 0: 'stam', 1: 'regel' }, {}),
        W('Korte klank + l, n, r, m of ng: dan -etje.', ['bal', 'letje'], { 0: 'regel', 1: 'regel' }, { 1: '-etje' }, true),
        W('Bal wordt balletje, man wordt mannetje, ster wordt sterretje.', ['man', 'netje'], { 0: 'regel', 1: 'regel' }, {}, true),
        W('Schrijf het verkleinwoord. Check: zeg het hardop.', ['ring', 'etje'], { 0: 'stam', 1: 'regel' }, {}, false, J('Verkleinwoord van bal?', ['balletje', 'baltje'], 0))
      ],
      samen: [S('Hoor: lange klank + m', VK(...V_PE[0])), S('Regel: korte klank + l, -etje', VK(...V_PE[3])), S('Schrijf en Check', VK(...V_PE[4]))],
      check: [VK(...V_PE[1]), VK(...V_PE[6]), VK(...V_PE[5])],
      extra: { film: [W('Boom wordt boompje. Lange klank + m.', ['boom', 'pje'], { 0: 'stam', 1: 'regel' }, {}), W('Zon wordt zonnetje. Korte klank + n.', ['zon', 'netje'], { 0: 'regel', 1: 'regel' }, {}, true)], q: [VK(...V_PE[2]), VK(...V_PE[7]), VK(...V_PE[8])] },
      zelf: [...mk(VK, V_MIX2, 0, 6)],
      pip: { vraag: 'Welk eind hoort bij zon?', opties: ['-etje', '-tje'], goed: 0 },
      trucs: ['S13', 'S14'] }
  ],
  proef: { n: 10, gen: ['taal/meervoud'], mix: ['taal/dubbel'], items: [...mk(M, M_MIX, 0, 4), ...mk(VK, V_MIX2, 0, 4), C(...M_SAM[5]),
    K('Welk woord is niet goed geschreven?', 'autos', ['foto\'s', 'tafels', 'katten'], "Klap, Hoor: eindigt het op een klinker? Dan 's.", "Auto eindigt op een o, dus auto's.", 'Kijk nog eens: dit woord is goed. Zoek het woord waar het niet klopt.')] }
});

/* ============================ 't kofschip (groep 6-8) ============================ */
const KOFL = ['ch', 't', 'k', 'f', 's', 'p'];
const MEER = /^(Wij|Jullie|De kinderen)$/;
// werkwoord, stam (zoals je die nu schrijft), rest van de zin, wie
const KO = (inf, stam, rest, wie = 'Hij', when = 'gisteren') => {
  const is = inf.replace(/en$/, ''), end = KOFL.find(x => is.endsWith(x)), uit = end ? 'te' : 'de', plural = MEER.test(wie), l = end || is.slice(-1);
  const goed = stam + uit + (plural ? 'n' : ''), fout = stam + (end ? 'de' : 'te') + (plural ? 'n' : '');
  return K(`${wie} <b>___</b> ${when} ${rest}. <small>(${inf})</small>`, goed, [fout], "Hele werkwoord: haal -en weg. Zit de laatste letter in 't kofschip (t, k, f, s, ch, p)? Ja -te, nee -de.",
    `Hele werkwoord: ${inf} min -en is ${is}. Kofschip: de ${l} ${end ? 'zit erin' : 'zit er niet in'}. Uitgang: -${uit}. Schrijf: ${stam} + ${uit}${plural ? ' + n' : ''} = ${goed}.`,
    `Kijk nog eens: kijk naar het hele werkwoord ${inf}. De ${l} ${end ? 'zit in' : 'zit niet in'} 't kofschip, dus -${uit}.`);
};
const STQ = (inf, stam) => K(`Wat is de stam van <b>${inf}</b>?`, stam, [...new Set([inf, inf.replace(/en$/, ''), stam + 't'].filter(x => x !== stam))].slice(0, 2), 'Hele werkwoord: haal -en weg. Let op: lange klank? Dan twee klinkers (maken: maak).',
  `Hele werkwoord: ${inf}. Haal -en weg en let op de klank: ${stam}.`, `Kijk nog eens: haal -en weg van ${inf} en let op de klank. De stam is ${stam}.`);
const KLQ = (l, ja) => K(`Zit de letter <b>${l}</b> in 't kofschip?`, ja ? 'ja' : 'nee', [ja ? 'nee' : 'ja'], "'t kofschip: t, k, f, s, ch, p.", `'t kofschip is t, k, f, s, ch, p. De ${l} ${ja ? 'zit erin' : 'zit er niet in'}.`,
  `Kijk nog eens naar 't kofschip: t, k, f, s, ch, p. Zit de ${l} erin?`);
const KST = [['werken', 'werk'], ['spelen', 'speel'], ['maken', 'maak'], ['stoppen', 'stop'], ['lopen', 'loop'], ['praten', 'praat'], ['zitten', 'zit'], ['eten', 'eet'], ['zwemmen', 'zwem'], ['tekenen', 'teken'], ['bakken', 'bak'], ['wonen', 'woon']];
const KOS = [['werken', 'werk', 'hard'], ['fietsen', 'fiets', 'naar school'], ['praten', 'praat', 'met Pip'], ['maken', 'maak', 'een tekening'], ['hopen', 'hoop', 'op zon'], ['lachen', 'lach', 'om de grap'], ['koken', 'kook', 'rijst'],
  ['dansen', 'dans', 'op het feest'], ['stoppen', 'stop', 'bij het stoplicht'], ['poetsen', 'poets', 'de ramen']];
const KOD = [['spelen', 'speel', 'buiten'], ['wonen', 'woon', 'op Curaçao'], ['horen', 'hoor', 'een vogel'], ['leren', 'leer', 'de tafels'], ['bouwen', 'bouw', 'een zandkasteel'], ['huilen', 'huil', 'bij de film'],
  ['tekenen', 'teken', 'een vis'], ['bellen', 'bel', 'met oma'], ['roeien', 'roei', 'naar het eiland'], ['luisteren', 'luister', 'naar muziek']];
const KOH = [['reizen', 'reis', 'naar Aruba'], ['leven', 'leef', 'op een eiland'], ['verven', 'verf', 'de deur'], ['geloven', 'geloof', 'in sprookjes'], ['verhuizen', 'verhuis', 'naar Willemstad'], ['wiegen', 'wieg', 'de pop'], ['zwaaien', 'zwaai', 'naar oma'], ['beloven', 'beloof', 'iets moois']];
const KOMIX = [KOS[0], KOD[0], KOH[0], KOS[1], KOH[1], KOD[2], KOS[5], KOH[2], KOD[4], KOS[3], KOH[3], KOD[6]];
const WIEN = ['Ik', 'Jij', 'Hij', 'Pip'], WIEM = ['Wij', 'Jullie', 'De kinderen'];
const kos = (arr, from, n, pl) => Array.from({ length: n }, (_, i) => { const a = arr[(from + i) % arr.length]; return KO(a[0], a[1], a[2], (pl ? WIEM : WIEN)[(from + i) % (pl ? 3 : 4)]); });
registerLes('taal/kofschip', {
  aanpak: {
    naam: "De Kofschip-aanpak",
    ezel: "'t kofschip: t, k, f, s, ch, p – ja -te, nee -de",
    stappen: ['Hele werkwoord: haal -en weg', 'Kofschip: zit de laatste letter erin?', 'Uitgang: ja -te, nee -de', 'Schrijf: stam + -te of -de', 'Check: meer mensen? Plak -n erachter'],
    voorbeeld: { som: 'werken – gisteren …', regels: ['Hele werkwoord: werken → werk', "Kofschip: de k zit erin", 'Uitgang: ja, dus -te', 'Schrijf: werk + te = werkte', 'Check: wij werkten ✓'] }
  },
  lessen: [
    { id: 'kof-1', titel: 'Eerst de stam', doel: 'Ik haal -en weg en vind de stam.',
      warm: [G('taal/kofschip', 'easy'), G('taal/kofschip', 'easy')],
      film: [
        W('Bij de verleden tijd begin je met het hele werkwoord.', ['wer', 'ken'], { 0: 'stam', 1: 'let' }, { 0: 'stam', 1: '-en' }, true),
        W('Hele werkwoord: haal -en weg. Werken wordt werk.', ['werk', 'en'], { 0: 'stam', 1: 'let' }, { 0: 'stam', 1: 'weg' }),
        W('Let op de klank. Maken wordt maak, met twee a\'s.', ['maak', 'en'], { 0: 'stam', 1: 'let' }, { 0: 'maak' }),
        W('Korte klank? Eén letter. Stoppen wordt stop.', ['stop', 'pen'], { 0: 'stam', 1: 'let' }, { 0: 'stop' }),
        W('Dat is je stam. Daar bouw je de verleden tijd mee.', ['werk', 'speel', 'maak'], { 0: 'stam', 1: 'stam', 2: 'stam' }, {}, false, J('Wat is de stam van lopen?', ['loop', 'lop'], 0))
      ],
      samen: [S('Hele werkwoord: werken', STQ('werken', 'werk')), S('Haal -en weg: spelen', STQ('spelen', 'speel')), S('Let op de klank: maken', STQ('maken', 'maak'))],
      check: [STQ('stoppen', 'stop'), STQ('lopen', 'loop'), STQ('zitten', 'zit')],
      extra: { film: [W('Werken min -en is werk.', ['werk', 'en'], { 0: 'stam', 1: 'let' }, {}), W('Spelen min -en is spel. Lange klank: speel.', ['speel', 'en'], { 0: 'stam', 1: 'let' }, {})], q: [STQ('werken', 'werk'), STQ('maken', 'maak'), STQ('eten', 'eet')] },
      zelf: [...mk(STQ, KST, 3, 6)],
      pip: { vraag: 'Wat is de stam van maken?', opties: ['maak', 'mak', 'maakt'], goed: 0 },
      trucs: ['S17'], verbinding: 'kofschip-stam' },
    { id: 'kof-2', titel: "'t kofschip: -te of -de", doel: "Ik kies -te of -de met 't kofschip.",
      warm: mk(STQ, KST, 0, 2),
      film: [
        W("'t Kofschip: t, k, f, s, ch, p. Ken je ze?", ['t', 'k', 'f', 's', 'ch', 'p'], { 0: 'regel', 1: 'regel', 2: 'regel', 3: 'regel', 4: 'regel', 5: 'regel' }, {}),
        W("Zit de laatste letter van het hele werkwoord erin? Dan -te.", ['werk', 'te'], { 0: 'stam', 1: 'regel' }, { 0: 'k: ja', 1: '-te' }),
        W("Zit de letter er niet in? Dan -de. Speel wordt speelde.", ['speel', 'de'], { 0: 'stam', 1: 'regel' }, { 0: 'l: nee', 1: '-de' }),
        W("Schrijf: stam + -te of -de. Fiets wordt fietste.", ['fiets', 'te'], { 0: 'stam', 1: 'regel' }, { 0: 's: ja' }),
        W("Check: lees de zin. Gisteren werkte ik hard.", ['Ik', 'werkte'], { 1: 'regel' }, {}, false, J('Zit de k in \'t kofschip?', ['ja', 'nee'], 0))
      ],
      samen: [S('Kofschip: zit de letter erin?', KLQ('k', true)), S('Uitgang: ja -te', KO(...KOS[0], 'Ik')), S('Uitgang: nee -de', KO(...KOD[0], 'Jij'))],
      check: [KO(...KOS[1], 'Hij'), KO(...KOD[1], 'Pip'), KLQ('l', false)],
      extra: { film: [W("Werk: de k zit in 't kofschip. Werkte.", ['werk', 'te'], { 0: 'stam', 1: 'regel' }, {}), W("Woon: de n zit er niet in. Woonde.", ['woon', 'de'], { 0: 'stam', 1: 'regel' }, {})], q: [KLQ('p', true), KLQ('n', false), KO(...KOS[2], 'Ik')] },
      zelf: [KLQ('s', true), KLQ('d', false), ...kos(KOS, 3, 2, false), ...kos(KOD, 3, 2, false)],
      pip: { vraag: "Welke letters zitten in 't kofschip?", opties: ['t, k, f, s, ch, p', 'a, e, i, o, u', 'b, d, g, l, m, n'], goed: 0 },
      trucs: ['S17'] },
    { id: 'kof-3', titel: 'Meer mensen: -ten en -den', doel: 'Ik plak -n achter -te of -de.',
      warm: kos(KOS, 0, 1, false).concat(kos(KOD, 0, 1, false)),
      film: [
        W('Bij ik, jij, hij: werkte. Bij meer mensen: werkten.', ['werk', 'te', 'n'], { 0: 'stam', 1: 'regel', 2: 'let' }, { 2: '+n' }),
        W('Hele werkwoord, Kofschip, Uitgang: eerst hetzelfde.', ['werk', 'te'], { 0: 'stam', 1: 'regel' }, {}),
        W('Check: meer mensen? Plak -n erachter. Wij werkten.', ['Wij', 'werkten'], { 1: 'regel' }, {}),
        W('Ook bij -de: Wij speelden, jullie speelden.', ['Wij', 'speel', 'den'], { 1: 'stam', 2: 'regel' }, {}),
        W('Pip speelde. De kinderen speelden. Zie je het verschil?', ['speel', 'de', 'n'], { 0: 'stam', 1: 'regel', 2: 'let' }, { 2: '+n' }, false, J('Wij … gisteren. (dansen)', ['dansten', 'danste'], 0))
      ],
      samen: [S('Uitgang: ja -te, plus -n', KO(...KOS[7], 'Wij')), S('Uitgang: nee -de, plus -n', KO(...KOD[4], 'Jullie')), S('Check: meer mensen? -n', KO(...KOS[5], 'De kinderen'))],
      check: kos(KOMIX, 1, 3, true),
      extra: { film: [W('Ik werkte. Wij werkten. Plak een n erachter.', ['werk', 'te', 'n'], { 0: 'stam', 1: 'regel', 2: 'let' }, {}), W('Ik speelde. Wij speelden. Ook een n erachter.', ['speel', 'de', 'n'], { 0: 'stam', 1: 'regel', 2: 'let' }, {})], q: kos(KOS, 0, 3, true) },
      zelf: [...kos(KOS, 4, 3, true), ...kos(KOD, 4, 3, true)],
      pip: { vraag: 'Wij … (werken). Wat past?', opties: ['werkten', 'werkte', 'werkden'], goed: 0 },
      trucs: ['S17'] },
    { id: 'kof-4', titel: 'Kijk naar het hele werkwoord', doel: 'Ik kijk naar reizen, leven en verven.',
      warm: kos(KOMIX, 5, 2, false),
      film: [
        W('Soms is de stam anders dan het hele werkwoord.', ['reis', 'en'], { 0: 'stam' }, { 0: 'reis' }),
        W('Hele werkwoord: reizen. Daar staat een z. Reis klinkt als s.', ['rei', 'z', 'en'], { 1: 'let' }, { 1: 'z' }),
        W("Kofschip: de z zit er niet in. Uitgang: -de. Reisde!", ['reis', 'de'], { 0: 'stam', 1: 'regel' }, { 1: '-de' }),
        W('Leven: de v zit er niet in. Leefde, met -de.', ['leef', 'de'], { 0: 'stam', 1: 'regel' }, { 1: '-de' }),
        W('Kijk altijd naar het hele werkwoord. Verven wordt verfde.', ['verf', 'de'], { 0: 'stam', 1: 'regel' }, {}, false, J('Reizen: staat de z in \'t kofschip?', ['nee, dus reisde', 'ja, dus reiste'], 0))
      ],
      samen: [S('Hele werkwoord: reizen', KO(...KOH[0], 'Ik')), S('Hele werkwoord: leven', KO(...KOH[1], 'Pip')), S('Hele werkwoord: verven', KO(...KOH[2], 'Wij'))],
      check: [KO(...KOH[3], 'Hij'), KO(...KOH[4], 'De kinderen'), KO(...KOH[5], 'Ik')],
      extra: { film: [W('Reizen heeft een z. Dus reisde.', ['reis', 'de'], { 0: 'stam', 1: 'regel' }, {}), W('Geloven heeft een v. Dus geloofde.', ['geloof', 'de'], { 0: 'stam', 1: 'regel' }, {})], q: [KO(...KOH[0], 'Jij'), KO(...KOH[6], 'Hij'), KO(...KOH[7], 'Ik')] },
      zelf: mk((i, s, r) => KO(i, s, r, WIEN[Math.floor(Math.random() * 0)]), KOMIX, 0, 6),
      pip: { vraag: 'Waarom schrijf je reisde en niet reiste?', opties: ['Reizen heeft een z, en die zit niet in \'t kofschip', 'Reisde klinkt mooier', 'Dat is toeval'], goed: 0 },
      trucs: ['S17'] }
  ],
  proef: { n: 10, gen: ['taal/kofschip'], mix: ['taal/vorm'], items: [...kos(KOMIX, 0, 6, false), ...kos(KOMIX, 6, 2, true), STQ('maken', 'maak'), KLQ('f', true)] }
});

/* ============================ werkwoordsvormen ============================ */
// werkwoord, stam, wie, soort (0 ik, 1 jij/hij, 2 wij, 3 jij erachter), rest
const VQ = (inf, stam, wie, soort, rest) => {
  const good0 = soort === 1 ? (/t$/.test(stam) ? stam : stam + 't') : soort === 2 ? inf : stam, up = soort === 3;
  const wr = [stam, stam + 't', inf].filter(x => x !== good0), mkx = x => up ? cap(x) : x;
  const expl = soort === 0 ? `Wie: ik. Stam: ${stam}. Uitgang: niets erbij. Schrijf: ${stam}.`
    : soort === 1 ? `Wie: ${wie}. Stam: ${stam}. Uitgang: + t. Schrijf: ${good0}.`
      : soort === 2 ? `Wie: ${wie}, meer mensen. Schrijf: wij = hele werkwoord: ${inf}.` : `Check: jij staat erachter, dus geen t. Schrijf: ${cap(stam)} jij?`;
  const fb = soort === 0 ? `Kijk nog eens: bij ik is de uitgang niets: ${stam}.` : soort === 1 ? `Kijk nog eens: bij ${wie} is het stam + t: ${good0}.`
    : soort === 2 ? `Kijk nog eens: bij meer mensen schrijf je het hele werkwoord: ${inf}.` : `Kijk nog eens: staat jij erachter? Dan geen t: ${cap(stam)} jij?`;
  const text = soort === 3 ? `<b>___</b> jij ${rest}? <small>(${inf})</small>` : `${wie} <b>___</b> ${rest}. <small>(${inf})</small>`;
  return K(`Welke vorm past? ${text}`, mkx(good0), wr.map(mkx), 'Wie doet het? Stam: haal -en weg. Ik: niets erbij. Hij: + t. Wij: hele werkwoord. Staat jij erachter? Geen t.', expl, fb);
};
const VV = ['spelen:speel:buiten', 'lopen:loop:naar school', 'werken:werk:hard', 'fietsen:fiets:naar het strand', 'zingen:zing:een liedje', 'dansen:dans:op het feest', 'tekenen:teken:een draak', 'lezen:lees:een boek', 'wonen:woon:op Curaçao', 'bellen:bel:met oma', 'schrijven:schrijf:een brief', 'kijken:kijk:naar de vogels'].map(s => s.split(':'));
const vq = (from, n, soort, wies) => Array.from({ length: n }, (_, i) => { const v = VV[(from + i) % VV.length]; return VQ(v[0], v[1], wies[(from + i) % wies.length], soort, v[2]); });
const VIK = (f, n) => vq(f, n, 0, ['Ik']), VHIJ = (f, n) => vq(f, n, 1, ['Hij', 'Pip', 'Jij', 'Het meisje', 'Mila']), VWIJ = (f, n) => vq(f, n, 2, ['Wij', 'Jullie', 'De kinderen']), VINV = (f, n) => vq(f, n, 3, ['jij']);
const VALLES = [...VIK(0, 2), ...VHIJ(2, 2), ...VWIJ(4, 2), ...VINV(6, 2), ...VHIJ(8, 1), ...VWIJ(9, 1)];
registerLes('taal/vorm', {
  aanpak: {
    naam: 'De Wie-aanpak',
    ezel: 'Wie – Stam – Uitgang – Schrijf – Check',
    stappen: ['Wie doet het? Zoek het onderwerp', 'Stam: haal -en weg', 'Uitgang: ik niets, hij + t', 'Schrijf: wij = hele werkwoord', 'Check: staat jij erachter? Geen t'],
    voorbeeld: { som: 'Pip … (spelen)', regels: ['Wie doet het? Pip, één persoon', 'Stam: spelen → speel', 'Uitgang: hij + t', 'Schrijf: speelt', 'Check: jij erachter? Nee, dus met t ✓'] }
  },
  lessen: [
    { id: 'vorm-1', titel: 'Ik: alleen de stam', doel: 'Ik schrijf bij ik alleen de stam.',
      warm: [G('taal/vorm', 'easy'), G('taal/vorm', 'easy')],
      film: [
        Z('Wie doet het? Ik speel buiten.', ['Ik', 'speel', 'buiten'], { 1: 'pv' }),
        Z('Stam: haal -en weg. Spelen wordt speel.', ['spelen', '→', 'speel'], { 2: 'pv' }),
        Z('Uitgang: bij ik niets erbij. Ik speel.', ['Ik', 'speel'], { 1: 'pv' }),
        Z('Straks zie je ook: Loop jij? naast Jij loopt. Samen kijken!', ['Loop', 'jij?', '/', 'Jij', 'loopt'], { 0: 'pv', 4: 'pv' }),
        Z('Ik loop, ik werk, ik zing. Altijd de stam.', ['Ik', 'loop', 'werk', 'zing'], { 1: 'pv', 2: 'pv', 3: 'pv' }),
        Z('Schrijf en Check: ik speel, zonder t.', ['Ik', 'speel'], { 1: 'pv' }, J('Hoe schrijf je: Ik … (lopen)?', ['loop', 'loopt'], 0))
      ],
      samen: [S('Wie? Ik. Stam: speel', VIK(0, 1)[0]), S('Stam: loop. Uitgang: niets', VIK(1, 1)[0]), S('Schrijf en Check', VIK(2, 1)[0])],
      check: VIK(3, 3),
      extra: { film: [Z('Ik speel. Niets erachter.', ['Ik', 'speel'], { 1: 'pv' }), Z('Ik werk. Niets erachter.', ['Ik', 'werk'], { 1: 'pv' })], q: VIK(6, 3) },
      zelf: [...VIK(0, 4), G('taal/vorm', 'medium'), G('taal/vorm', 'medium')],
      pip: { vraag: 'Ik … (zingen). Wat past?', opties: ['zing', 'zingt', 'zingen'], goed: 0 },
      trucs: ['S18'] },
    { id: 'vorm-2', titel: 'Jij en hij: stam + t', doel: 'Ik schrijf bij hij stam + t.',
      warm: VIK(4, 2),
      film: [
        Z('Wie doet het? Pip speelt buiten.', ['Pip', 'speelt', 'buiten'], { 1: 'pv' }),
        Z('Stam: speel. Uitgang: hij + t. Dus speelt.', ['speel', '+', 't'], { 0: 'pv' }),
        Z('Hij loopt, zij werkt, het meisje zingt.', ['Hij', 'loopt', 'zij', 'werkt'], { 1: 'pv', 3: 'pv' }),
        Z('Ook jij speelt. Jij en hij: stam + t.', ['Jij', 'speelt'], { 1: 'pv' }),
        Z('Schrijf en Check: Hij speelt, met t.', ['Hij', 'speelt'], { 1: 'pv' }, J('Hoe schrijf je: Pip … (werken)?', ['werkt', 'werk'], 0))
      ],
      samen: [S('Wie? Hij. Stam: loop', VHIJ(0, 1)[0]), S('Uitgang: hij + t', VHIJ(1, 1)[0]), S('Schrijf en Check', VHIJ(2, 1)[0])],
      check: VHIJ(3, 3),
      extra: { film: [Z('Hij speelt. Stam + t.', ['Hij', 'speelt'], { 1: 'pv' }), Z('Pip werkt. Stam + t.', ['Pip', 'werkt'], { 1: 'pv' })], q: VHIJ(6, 3) },
      zelf: [...VHIJ(0, 3), ...VIK(5, 1), G('taal/vorm', 'medium'), G('taal/vorm', 'medium')],
      pip: { vraag: 'Pip … (dansen). Wat past?', opties: ['danst', 'dans', 'dansen'], goed: 0 },
      trucs: ['S18'] },
    { id: 'vorm-3', titel: 'Wij, jullie, zij: het hele werkwoord', doel: 'Ik schrijf bij wij het hele werkwoord.',
      warm: [...VIK(7, 1), ...VHIJ(7, 1)],
      film: [
        Z('Wie doet het? Wij spelen buiten.', ['Wij', 'spelen', 'buiten'], { 1: 'pv' }),
        Z('Meer mensen? Dan schrijf je het hele werkwoord.', ['Wij', 'spelen'], { 1: 'pv' }),
        Z('Jullie lopen. De kinderen zingen. Allemaal -en.', ['Jullie', 'lopen', 'De kinderen', 'zingen'], { 1: 'pv', 3: 'pv' }),
        Z('Vergelijk: ik speel, hij speelt, wij spelen.', ['ik', 'speel', 'hij', 'speelt', 'wij', 'spelen'], { 1: 'pv', 3: 'pv', 5: 'pv' }),
        Z('Schrijf en Check: Wij spelen, met -en.', ['Wij', 'spelen'], { 1: 'pv' }, J('Hoe schrijf je: De kinderen … (zingen)?', ['zingen', 'zingt'], 0))
      ],
      samen: [S('Wie? Wij. Meer mensen', VWIJ(0, 1)[0]), S('Schrijf: hele werkwoord', VWIJ(1, 1)[0]), S('Check: jullie, zij, de kinderen', VWIJ(2, 1)[0])],
      check: VWIJ(3, 3),
      extra: { film: [Z('Wij spelen. Het hele werkwoord.', ['Wij', 'spelen'], { 1: 'pv' }), Z('Jullie werken. Het hele werkwoord.', ['Jullie', 'werken'], { 1: 'pv' })], q: VWIJ(6, 3) },
      zelf: [...VWIJ(0, 3), ...VHIJ(4, 1), ...VIK(8, 1), G('taal/vorm', 'medium')],
      pip: { vraag: 'Jullie … (lezen). Wat past?', opties: ['lezen', 'leest', 'lees'], goed: 0 },
      trucs: ['S18'] },
    { id: 'vorm-4', titel: 'Staat jij erachter? Geen t', doel: 'Ik laat de t weg als jij erachter staat.',
      warm: [...VHIJ(0, 1), ...VWIJ(0, 1)],
      film: [
        Z('Jij speelt buiten. Daar hoort een t bij.', ['Jij', 'speelt', 'buiten'], { 1: 'pv' }),
        Z('Maar draai om: Speel jij buiten? Nu geen t.', ['Speel', 'jij', 'buiten'], { 0: 'pv' }),
        Z('Check: staat jij erachter? Dan geen t. Loop jij mee?', ['Loop', 'jij', 'mee'], { 0: 'pv' }),
        Z('Staat jij ervoor? Wel een t. Jij loopt mee.', ['Jij', 'loopt', 'mee'], { 1: 'pv' }),
        Z('Wie – Stam – Uitgang – Schrijf – Check. Altijd hetzelfde!', ['Wie', 'Stam', 'Uitgang', 'Schrijf', 'Check'], {}, J('Hoe schrijf je: … jij mee? (lopen)', ['Loop', 'Loopt'], 0))
      ],
      samen: [S('Check: jij erachter? Geen t', VINV(0, 1)[0]), S('Check: jij ervoor? Wel een t', VHIJ(1, 1)[0]), S('Check: jij erachter?', VINV(1, 1)[0])],
      check: [...VINV(2, 2), VHIJ(5, 1)[0]],
      extra: { film: [Z('Speel jij mee? Jij erachter, geen t.', ['Speel', 'jij', 'mee'], { 0: 'pv' }), Z('Jij speelt mee. Jij ervoor, wel een t.', ['Jij', 'speelt', 'mee'], { 1: 'pv' })], q: VINV(5, 3) },
      zelf: [...VINV(0, 3), ...VALLES.slice(2, 5)],
      pip: { vraag: 'Staat jij achter het werkwoord. Wat schrijf je?', opties: ['Loop jij?', 'Loopt jij?'], goed: 0 },
      trucs: ['S18', 'L05'] }
  ],
  proef: { n: 10, gen: ['taal/vorm'], mix: ['taal/dt'], items: [...VALLES.slice(0, 8)] }
});

/* ============================ de of het ============================ */
// woord, lidwoord, soort
const DH = (w, art, soort) => {
  const regel = { verkl: 'een verkleinwoord op -je is altijd het', eind: '-heid en -erij zijn altijd de, -ing bijna altijd', meer: 'bij meer dan één is het altijd de', taal: 'een taal, kleur of stof is bijna altijd het', weet: 'dit is een weetwoord: oefen het', de: 'de meeste woorden zijn de' }[soort];
  return K(`Welk lidwoord past? <b>___ ${w}</b>`, art, [art === 'de' ? 'het' : 'de'], 'Eind -je? Het. Eind -heid, -erij? De. Eind -ing? Bijna altijd de. Taal, kleur of stof? Bijna altijd het.',
    `Regel: ${regel}. Schrijf: ${art} ${w}.`, `Kijk nog eens: ${regel}.`);
};
const DH_VK = [['boekje', 'het', 'verkl'], ['meisje', 'het', 'verkl'], ['huisje', 'het', 'verkl'], ['kaartje', 'het', 'verkl'], ['katje', 'het', 'verkl'], ['ijsje', 'het', 'verkl'], ['tasje', 'het', 'verkl'], ['stoeltje', 'het', 'verkl'], ['bloempje', 'het', 'verkl'], ['hondje', 'het', 'verkl']];
const DH_DE = [['gezondheid', 'de', 'eind'], ['vrijheid', 'de', 'eind'], ['snelheid', 'de', 'eind'], ['tekening', 'de', 'eind'], ['wandeling', 'de', 'eind'], ['oefening', 'de', 'eind'], ['bakkerij', 'de', 'eind'], ['slagerij', 'de', 'eind'],
  ['boerderij', 'de', 'eind'], ['waarheid', 'de', 'eind'], ['stoel', 'de', 'de'], ['tafel', 'de', 'de']];
const DH_HET = [['Nederlands', 'het', 'taal'], ['Engels', 'het', 'taal'], ['Papiamentu', 'het', 'taal'], ['Spaans', 'het', 'taal'], ['rood', 'het', 'taal'], ['blauw', 'het', 'taal'], ['groen', 'het', 'taal'], ['goud', 'het', 'taal'],
  ['hout', 'het', 'taal'], ['glas', 'het', 'taal'], ['zout', 'het', 'taal'], ['papier', 'het', 'taal'], ['zand', 'het', 'taal'], ['ijzer', 'het', 'taal']];
const DH_WEET = [['huis', 'het', 'weet'], ['boek', 'het', 'weet'], ['paard', 'het', 'weet'], ['brood', 'het', 'weet'], ['raam', 'het', 'weet'], ['eiland', 'het', 'weet'], ['strand', 'het', 'weet'], ['dier', 'het', 'weet'],
  ['hond', 'de', 'weet'], ['boom', 'de', 'weet'], ['maan', 'de', 'weet'], ['zon', 'de', 'weet'], ['school', 'de', 'weet'], ['bus', 'de', 'weet']];
const DH_MIX = [DH_VK[0], DH_DE[0], DH_HET[0], DH_WEET[0], DH_VK[3], DH_DE[6], DH_HET[7], DH_WEET[9], DH_VK[8], DH_DE[3], DH_HET[4], DH_WEET[5]];
registerLes('taal/dehet', {
  aanpak: {
    naam: 'De Eind-aanpak',
    ezel: 'Eind -je = het, -heid/-erij = de, -ing bijna altijd de',
    stappen: ['Eind -je? Dan altijd het', 'Eind -heid, -erij? Altijd de', 'Eind -ing? Bijna altijd de', 'Taal, kleur, stof? Bijna altijd het', 'Check: meer dan één? Altijd de'],
    voorbeeld: { som: '___ boekje', regels: ['Eind -je? Ja: het', 'Eind -heid, -erij of -ing? Nee', 'Soort: niet nodig', 'Schrijf: het boekje', 'Check: de boekjes ✓'] }
  },
  lessen: [
    { id: 'dehet-1', titel: 'Verkleinwoorden zijn het', doel: 'Ik zeg het bij elk verkleinwoord.',
      warm: [G('taal/dehet', 'easy'), G('taal/dehet', 'easy')],
      film: [
        W('De of het? Je kunt het soms aan het eind zien.', ['boek', 'je'], { 0: 'stam', 1: 'regel' }, { 1: '-je' }),
        W('Eind -je? Dan altijd het. Het boekje, het meisje.', ['boek', 'je'], { 0: 'stam', 1: 'regel' }, { 1: 'het!' }),
        W('Ook het huisje, het katje, het ijsje.', ['huis', 'je'], { 0: 'stam', 1: 'regel' }, {}),
        W('Check: meer dan één? Altijd de. De boekjes.', ['boek', 'jes'], { 0: 'stam', 1: 'regel' }, {}),
        W('Schrijf: het boekje. Check: de boekjes.', ['het', 'boekje'], { 0: 'regel' }, {}, false, J('Welk lidwoord hoort bij ijsje?', ['het', 'de'], 0))
      ],
      samen: [S('Eind -je? Dan het', DH(...DH_VK[0])), S('Eind -je? Dan het', DH(...DH_VK[1])), S('Schrijf: de of het', DH(...DH_VK[2]))],
      check: mk(DH, DH_VK, 3, 3),
      extra: { film: [W('Een -je woord is altijd het.', ['kat', 'je'], { 0: 'stam', 1: 'regel' }, {}), W('Het katje, het hondje, het tasje.', ['hond', 'je'], { 0: 'stam', 1: 'regel' }, {})], q: mk(DH, DH_VK, 0, 3) },
      zelf: [...mk(DH, DH_VK, 5, 4), DH(...DH_DE[10]), DH(...DH_WEET[8])],
      pip: { vraag: 'Welk lidwoord hoort bij een verkleinwoord?', opties: ['het', 'de'], goed: 0 },
      trucs: ['L07'] },
    { id: 'dehet-2', titel: 'Eind -heid, -ing, -erij: de', doel: 'Ik zeg de bij -heid, -ing en -erij.',
      warm: mk(DH, DH_VK, 8, 2),
      film: [
        W('-heid, -erij: altijd de. -ing: bijna altijd de.', ['gezond', 'heid'], { 0: 'stam', 1: 'regel' }, { 1: 'de!' }),
        W('De gezondheid, de vrijheid, de snelheid.', ['snel', 'heid'], { 0: 'stam', 1: 'regel' }, {}),
        W('De tekening, de wandeling, de oefening.', ['teken', 'ing'], { 0: 'stam', 1: 'regel' }, { 1: 'de!' }),
        W('De bakkerij, de slagerij, de boerderij.', ['bakk', 'er', 'ij'], { 0: 'stam', 2: 'regel' }, { 2: 'de!' }),
        W('Schrijf: de bakkerij. Check: de bakkerijen.', ['de', 'bakkerij'], { 0: 'regel' }, {}, false, J('Welk lidwoord hoort bij tekening?', ['de', 'het'], 0))
      ],
      samen: [S('Eind -heid? Dan de', DH(...DH_DE[0])), S('Eind -ing? Bijna altijd de', DH(...DH_DE[3])), S('Eind -erij? Dan de', DH(...DH_DE[6]))],
      check: [DH(...DH_DE[2]), DH(...DH_DE[5]), DH(...DH_DE[8])],
      extra: { film: [W('-heid, -erij: altijd de. -ing: bijna altijd.', ['heid', 'ing', 'erij'], { 0: 'regel', 1: 'regel', 2: 'regel' }, {}), W('De waarheid, de oefening, de slagerij.', ['waar', 'heid'], { 0: 'stam', 1: 'regel' }, {})], q: [DH(...DH_DE[1]), DH(...DH_DE[4]), DH(...DH_DE[7])] },
      zelf: [...mk(DH, DH_DE, 5, 4), DH(...DH_VK[4]), DH(...DH_VK[6])],
      pip: { vraag: 'Welk eind hoort bij de?', opties: ['-heid en -erij', '-je', 'geen enkel'], goed: 0 },
      trucs: ['L07'] },
    { id: 'dehet-3', titel: 'Talen, kleuren en materialen: het', doel: 'Ik zeg het bij taal, kleur en materiaal.',
      warm: [DH(...DH_VK[5]), DH(...DH_DE[1])],
      film: [
        W('Naam van een taal, kleur of stof? Bijna altijd het.', ['Nederlands'], { 0: 'regel' }, { 0: 'taal' }),
        W('Het Nederlands, het Engels, het Papiamentu.', ['Papia', 'mentu'], { 0: 'regel' }, {}),
        W('Het rood, het blauw, het groen.', ['blauw'], { 0: 'regel' }, { 0: 'kleur' }),
        W('Het goud, het hout, het glas, het zout, het zand.', ['hout'], { 0: 'regel' }, { 0: 'stof' }),
        W('Weet je het niet? Check: leer het woord uit je hoofd.', ['het', 'huis'], { 0: 'regel' }, {}, false, J('Welk lidwoord hoort bij goud?', ['het', 'de'], 0))
      ],
      samen: [S('Soort: taal? Het', DH(...DH_HET[0])), S('Soort: kleur? Het', DH(...DH_HET[4])), S('Soort: materiaal? Het', DH(...DH_HET[7]))],
      check: [DH(...DH_HET[2]), DH(...DH_HET[9]), DH(...DH_HET[5])],
      extra: { film: [W('Het Engels. Het blauw. Het hout.', ['blauw'], { 0: 'regel' }, {}), W('Taal, kleur, stof: bijna altijd het.', ['taal', 'kleur', 'materiaal'], { 0: 'regel', 1: 'regel', 2: 'regel' }, {})], q: [DH(...DH_HET[1]), DH(...DH_HET[3]), DH(...DH_HET[10])] },
      zelf: mk(DH, DH_MIX, 0, 6),
      pip: { vraag: 'Welk lidwoord hoort bij hout?', opties: ['het', 'de'], goed: 0 },
      trucs: ['L07'] }
  ],
  proef: { n: 10, gen: ['taal/dehet'], mix: ['taal/meervoud', 'taal/woordsoort'], items: [...mk(DH, DH_MIX, 0, 8)] }
});
}
