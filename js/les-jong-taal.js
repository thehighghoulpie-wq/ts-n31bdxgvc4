'use strict';
/* Leerschool: taal voor groep 1-5 (klank, rijmen, hop, letters, luister, woordlezen, boekjes, dictee, poorttaal).
   Elke topic heeft ONE vaste aanpak; de stapwoorden komen letterlijk terug in film, samen, hints en uitleg. */
{
  const c = (text, choices, answer, hint, explain, fouten, extra) => Object.assign({ kind: 'choice', text, choices, answer, hint, explain }, fouten ? { fouten } : {}, extra || {});
  const T = (say, html, jouw) => Object.assign({ say, model: 'tekst', st: { html } }, jouw ? { jouw } : {});
  const Wd = (say, delen, kleur, label, klap, jouw) => Object.assign({ say, model: 'woord', st: Object.assign({ delen, kleur: kleur || {} }, label ? { label } : {}, klap ? { klap: true } : {}) }, jouw ? { jouw } : {});
  const J = (vraag, opties, goed) => ({ vraag, opties, goed });
  const G = (gen, diff) => ({ gen: 'taal/' + gen, diff });
  const E = e => `<div class="bigemo">${e}</div>`;
  const L = (id, titel, doel, o) => Object.assign({ id, titel, doel }, o);
  const ST = (stap, q) => ({ stap, q });

  /* ====================== KLANK: Zeg – Hoor – Kies ====================== */
  const kl = (w, e, goed, fout, pos) => { const ch = fout.slice(); ch.splice(pos || 0, 0, goed); return ch; };
  registerLes('taal/klank', {
    aanpak: { naam: 'De Klank-aanpak', ezel: 'Zeg – Hoor – Kies', stappen: ['Zeg het woord langzaam', 'Hoor de klank', 'Kies de letter'],
      voorbeeld: { som: '🌙 maan', regels: ['Zeg: mmm – aaa – n', 'Hoor: eerste klank mmm', 'Kies: de m ✓'] } },
    lessen: [
      L('klank-1', 'De eerste klank horen', 'Ik hoor de eerste klank van een woord.', {
        warm: [G('klank', 'easy'), G('klank', 'easy')],
        film: [T('Dit is een maan. Zeg: maan.', E('🌙')),
          Wd('Zeg langzaam: mmm – aaa – n.', ['m', 'aa', 'n'], { 0: 'klank' }, null, true),
          Wd('Hoor de eerste klank: mmm. Dat is de m.', ['m', 'aa', 'n'], { 0: 'klank' }, { 0: 'eerste klank' }),
          T('Zeg – Hoor – Kies: de m!', E('m'), J('Met welke letter begint vis?', ['v', 's'], 0))],
        samen: [ST('Zeg het woord langzaam', c('🐱 Zeg het woord. Welk woord is het?', ['kat', 'bal', 'zon'], 0, 'Zeg – Hoor – Kies: zeg het woord langzaam.', 'Het plaatje is een <b>kat</b>.')),
          ST('Hoor de klank', c('Welk woord begint met mmm?', ['vis', 'maan', 'kat'], 1, 'Zeg – Hoor – Kies: hoor de eerste klank.', '<b>Maan</b> begint met mmm.', { vis: 'Kijk nog eens… Hoor de eerste klank: mmm.' })),
          ST('Kies de letter', c('🐟 Met welke letter begint vis?', ['z', 'w', 'v'], 2, 'Zeg – Hoor – Kies: vvv-is.', 'De eerste letter is de <b>v</b>.'))],
        check: [c('☀️ Met welke letter begint zon?', ['z', 's', 't'], 0, 'Zeg – Hoor – Kies.', 'Zzz-on. De eerste letter is de <b>z</b>.'), c('🐘 Met welke letter begint olifant?', ['a', 'o', 'l'], 1, 'Zeg – Hoor – Kies.', 'Ooo-lifant. De eerste letter is de <b>o</b>.'), G('klank', 'easy')],
        extra: { film: [T('Pip zegt: bbb. Wat hoor je? Een b!', E('⚽')), Wd('Zeg – Hoor – Kies. Eerst de b.', ['b', 'al'], { 0: 'klank' }, { 0: 'eerste' })], q: [G('klank', 'easy'), G('klank', 'easy'), G('klank', 'easy')] },
        zelf: { gen: 'taal/klank', diff: 'medium', n: 6 },
        pip: { vraag: 'Welke klank hoor je eerst in bal?', opties: ['b', 'l', 'a'], goed: 0 } }),
      L('klank-2', 'De laatste klank horen', 'Ik hoor ook de klank aan het eind.', {
        warm: [G('klank', 'easy'), G('rijmen', 'easy')],
        film: [T('Een woord heeft een begin en een eind.', E('🐱')),
          Wd('Zeg langzaam: k – a – t.', ['k', 'a', 't'], { 0: 'klank' }, { 0: 'begin' }, true),
          Wd('Hoor het eind: ttt. Dat is de t.', ['k', 'a', 't'], { 2: 'klank' }, { 2: 'eind' }),
          T('Zeg – Hoor – Kies: nu het eind!', E('t'), J('Met welke letter eindigt bal?', ['l', 'b'], 0))],
        samen: [ST('Zeg het woord langzaam', c('🐱 Zeg kat langzaam. Hoeveel klanken hoor je?', ['2', '3', '4'], 1, 'Zeg – Hoor – Kies: k – a – t.', 'K – a – t: <b>3</b> klanken.', { 2: 'Kijk nog eens… Zeg het woord langzaam: k – a – t.' })),
          ST('Hoor de klank', c('Welk woord eindigt op de klank sss?', ['kat', 'bus', 'maan'], 1, 'Zeg – Hoor – Kies: hoor de laatste klank.', 'Bu-<b>s</b>: <b>bus</b> eindigt op de s.')),
          ST('Kies de letter', c('🌙 Met welke letter eindigt maan?', ['m', 'a', 'n'], 2, 'Zeg – Hoor – Kies: hoor de laatste klank.', 'Maa-n: aan het eind hoor je de <b>n</b>.', { m: 'Bijna! De m is het begin.' }))],
        check: [c('☀️ Met welke letter eindigt zon?', ['n', 'z', 'o'], 0, 'Zeg – Hoor – Kies.', 'Zo-n: de laatste letter is de <b>n</b>.'), c('🚌 Met welke letter eindigt bus?', ['b', 's', 'u'], 1, 'Zeg – Hoor – Kies.', 'Bu-s: de laatste letter is de <b>s</b>.'),
          c('Welk woord begint met dezelfde klank als bal? ⚽', ['bus', 'kat', 'zon'], 0, 'Zeg – Hoor – Kies: bal begint met b.', 'Bal en bus beginnen allebei met de <b>b</b>.')],
        extra: { film: [T('Pip tikt bij elke klank. Eerste, tweede, laatste.', E('🚌')), Wd('Zeg – Hoor – Kies. Het eind is de s.', ['b', 'u', 's'], { 2: 'klank' }, { 2: 'eind' })], q: [c('🐱 Met welke letter eindigt kat?', ['t', 'k'], 0, 'Zeg – Hoor – Kies.', 'Aan het eind hoor je de <b>t</b>.'), c('🌙 Met welke letter eindigt maan?', ['n', 'm'], 0, 'Zeg – Hoor – Kies.', 'Aan het eind hoor je de <b>n</b>.'), G('klank', 'easy')] },
        zelf: [G('klank', 'medium'), c('🪑 Met welke letter eindigt stoel?', ['l', 's', 'e'], 0, 'Zeg – Hoor – Kies: stoe-l.', 'Aan het eind hoor je de <b>l</b>.'), G('klank', 'medium'), c('🚲 Met welke letter eindigt fiets?', ['f', 's', 't'], 1, 'Zeg – Hoor – Kies: fie-ts. Hoor de laatste klank.', 'Aan het eind hoor je de <b>s</b>.'), G('klank', 'medium'), G('klank', 'hard')],
        pip: { vraag: 'Waar hoor je de laatste klank?', opties: ['Aan het eind van het woord', 'Aan het begin van het woord'], goed: 0 } }),
      L('klank-3', 'Twee klanken vooraan', 'Ik hoor de eerste letter bij sl en tr.', {
        warm: [G('klank', 'easy'), G('klank', 'medium')],
        film: [T('Soms staan er twee klanken vooraan.', E('🐌')),
          Wd('Zeg langzaam: sss – lll – ak.', ['s', 'l', 'ak'], { 0: 'klank' }, { 0: 'eerste', 1: 'tweede' }, true),
          Wd('Hoor eerst de sss. Dat is de s.', ['s', 'l', 'ak'], { 0: 'klank' }, { 0: 'eerste' }),
          T('Zeg – Hoor – Kies: de eerste is de s!', E('s'), J('Met welke letter begint trein?', ['t', 'r'], 0))],
        samen: [ST('Zeg het woord langzaam', c('🐌 Zeg slak langzaam. Welke klanken hoor je eerst?', ['s – l', 'l – s', 'k – a'], 0, 'Zeg – Hoor – Kies: sss-lak.', 'Je hoort eerst <b>s – l</b>.', { 'l – s': 'Bijna! Je hoort eerst sss, dan lll.' })),
          ST('Hoor de klank', c('Welk woord begint met t – r?', ['deur', 'trein', 'raket'], 1, 'Zeg – Hoor – Kies: ttt-rrr.', '<b>Trein</b> begint met t – r.')),
          ST('Kies de letter', c('🚆 Met welke letter begint trein?', ['r', 'n', 't'], 2, 'Zeg – Hoor – Kies: ttt-rein.', 'De eerste letter is de <b>t</b>.', { r: 'Bijna! Je hoort t-r. De eerste klank is de t.' }))],
        check: [c('🐌 Met welke letter begint slak?', ['z', 's', 'l'], 1, 'Zeg – Hoor – Kies.', 'S-l-ak: de eerste letter is de <b>s</b>.'), c('🚆 Met welke letter begint trein?', ['t', 'd', 'r'], 0, 'Zeg – Hoor – Kies.', 'T-r-ein: de eerste letter is de <b>t</b>.'), G('klank', 'medium')],
        extra: { film: [T('Zeg het woord heel langzaam. Hoor je het begin?', E('🚆')), Wd('Zeg – Hoor – Kies: eerst de t.', ['t', 'r', 'ein'], { 0: 'klank' }, { 0: 'eerste' })], q: [G('klank', 'easy'), G('klank', 'easy'), G('klank', 'medium')] },
        zelf: { gen: 'taal/klank', diff: 'hard', n: 6 },
        pip: { vraag: 'Met welke letter begint slak?', opties: ['s', 'l', 'k'], goed: 0 } })
    ],
    proef: { n: 8, gen: ['taal/klank'], mix: ['taal/rijmen', 'taal/hop'], items: [c('🐱 Met welke letter begint kat?', ['k', 'c', 'm'], 0, 'Zeg – Hoor – Kies.', 'De eerste letter is de <b>k</b>.'), c('🌙 Met welke letter eindigt maan?', ['n', 'm', 'a'], 0, 'Zeg – Hoor – Kies.', 'Aan het eind hoor je de <b>n</b>.'), c('🐌 Met welke letter begint slak?', ['s', 'l', 'z'], 0, 'Zeg – Hoor – Kies.', 'De eerste letter is de <b>s</b>.'), c('Welk woord begint met dezelfde klank als zon? ☀️', ['zak', 'bal', 'kat'], 0, 'Zeg – Hoor – Kies.', 'Zon en zak beginnen met de <b>z</b>.')] }
  });

  /* ====================== RIJMEN: Zeg – Luister – Vergelijk ====================== */
  registerLes('taal/rijmen', {
    aanpak: { naam: 'De Rijm-aanpak', ezel: 'Zeg – Luister – Vergelijk', stappen: ['Zeg beide woorden', 'Luister naar het eind', 'Vergelijk de eindjes'],
      voorbeeld: { som: '🏠 huis – 🐭 muis', regels: ['Zeg: huis, muis', 'Luister: -uis, -uis', 'Vergelijk: gelijk, dus rijm ✓'] } },
    lessen: [
      L('rijmen-1', 'Wat is rijmen?', 'Ik hoor wanneer woorden rijmen.', {
        warm: [G('klank', 'easy'), G('rijmen', 'easy')],
        film: [T('Huis en muis. Zeg ze allebei.', E('🏠 🐭')),
          Wd('Luister naar het eind: -uis.', ['h', 'uis'], { 1: 'klank' }, { 1: 'eind' }),
          Wd('Muis eindigt ook op -uis.', ['m', 'uis'], { 1: 'klank' }, { 1: 'eind' }),
          T('Zeg – Luister – Vergelijk: rijm!', E('🏠 = 🐭'), J('Rijmen huis en muis?', ['ja', 'nee'], 0))],
        samen: [ST('Zeg beide woorden', c('Zeg: maan, kraan. Rijmen ze?', ['ja', 'nee'], 0, 'Zeg – Luister – Vergelijk: maan, kraan.', 'Maan en kraan eindigen op <b>-aan</b>: rijm!', { nee: 'Kijk nog eens… Luister naar het eind van maan.' })),
          ST('Luister naar het eind', c('Welk eind hoor je in sok?', ['-as', '-ok', '-ip'], 1, 'Zeg – Luister – Vergelijk: sok, rok.', 'Sok eindigt op <b>-ok</b>.')),
          ST('Vergelijk de eindjes', c('Wat rijmt op 🐔 kip?', ['kat', 'bus', 'schip'], 2, 'Zeg – Luister – Vergelijk: kip, schip.', 'Kip en schip eindigen op <b>-ip</b>.', { kat: 'Bijna! Kat begint hetzelfde, maar rijmen gaat om het eind.' }))],
        check: [G('rijmen', 'easy'), c('Rijmen hond en mond?', ['ja', 'nee'], 0, 'Zeg – Luister – Vergelijk.', 'Hond en mond eindigen op <b>-ond</b>: rijm!'), c('Rijmen kat en kip?', ['ja', 'nee'], 1, 'Zeg – Luister – Vergelijk.', 'Kat eindigt op -at, kip op -ip: geen rijm.')],
        extra: { film: [T('Zon en ton klinken aan het eind hetzelfde.', E('☀️ 🛢️')), Wd('Zeg – Luister – Vergelijk: -on en -on.', ['z', 'on'], { 1: 'klank' }, { 1: '-on' })], q: [G('rijmen', 'easy'), G('rijmen', 'easy'), G('rijmen', 'easy')] },
        zelf: { gen: 'taal/rijmen', diff: 'medium', n: 6 },
        pip: { vraag: 'Wanneer rijmen twee woorden?', opties: ['Als het eind hetzelfde klinkt', 'Als het begin hetzelfde klinkt', 'Als ze even lang zijn'], goed: 0 } }),
      L('rijmen-2', 'Welk woord rijmt niet?', 'Ik vind het woord dat niet rijmt.', {
        warm: [G('rijmen', 'easy'), G('klank', 'easy')],
        film: [T('Drie woorden. Twee rijmen, één niet.', E('🧦 👗 🎒')),
          Wd('Zeg: sok. Luister: -ok.', ['s', 'ok'], { 1: 'klank' }, { 1: '-ok' }),
          Wd('Zeg: rok. Ook -ok. Dat rijmt!', ['r', 'ok'], { 1: 'klank' }, { 1: '-ok' }),
          T('Tas eindigt anders. Tas rijmt niet.', E('🎒'), J('Rijmt tas op sok?', ['ja', 'nee'], 1))],
        samen: [ST('Zeg beide woorden', c('Zeg: zon, ton. Rijmen ze?', ['ja', 'nee'], 0, 'Zeg – Luister – Vergelijk: zon, ton.', 'Zon en ton eindigen op <b>-on</b>: rijm!', { nee: 'Kijk nog eens… Luister naar het eind van zon en ton.' })),
          ST('Luister naar het eind', c('Welk eind hoor je in beer en peer?', ['-eur', '-eer', '-ier'], 1, 'Zeg – Luister – Vergelijk: beer, peer.', 'Beer en peer eindigen op <b>-eer</b>.')),
          ST('Vergelijk de eindjes', c('Welk woord rijmt niet? koek – boek – bal', ['koek', 'boek', 'bal'], 2, 'Zeg – Luister – Vergelijk.', 'Koek en boek eindigen op <b>-oek</b>. Bal niet.', { koek: 'Bijna! Koek en boek rijmen wel. Vergelijk de eindjes.' }))],
        check: [c('Welk woord rijmt niet? huis – muis – bus', ['huis', 'muis', 'bus'], 2, 'Zeg – Luister – Vergelijk.', 'Huis en muis rijmen op <b>-uis</b>. Bus niet.'), c('Welk woord rijmt niet? jas – tas – vis', ['jas', 'tas', 'vis'], 2, 'Zeg – Luister – Vergelijk.', 'Jas en tas rijmen op <b>-as</b>.'), G('rijmen', 'medium')],
        extra: { film: [T('Pip zegt drie woorden. Welk past niet?', E('🐶 👄 🌙')), Wd('Hond en mond: -ond. Maan niet.', ['h', 'ond'], { 1: 'klank' }, { 1: '-ond' })], q: [G('rijmen', 'easy'), G('rijmen', 'easy'), G('rijmen', 'easy')] },
        zelf: { gen: 'taal/rijmen', diff: 'hard', n: 6 },
        pip: { vraag: 'Welk woord rijmt niet? kip – schip – bal', opties: ['kip', 'schip', 'bal'], goed: 2 } }),
      L('rijmen-3', 'Een rijmpje afmaken', 'Ik maak een rijmpje af.', {
        warm: [G('rijmen', 'easy'), G('rijmen', 'medium')],
        film: [T('Een rijmpje eindigt met een rijmwoord.', E('🐱 🧶')),
          Wd('De kat zit op de mat.', ['kat', 'mat'], { 0: 'klank', 1: 'klank' }, { 0: '-at', 1: '-at' }),
          Wd('Zeg – Luister – Vergelijk: -at en -at.', ['kat', 'mat'], { 0: 'klank', 1: 'klank' }, { 0: 'rijm', 1: 'rijm' }),
          T('Welk woord past op het eind?', E('🐶'), J('Pip heeft een hond met een grote …', ['mond', 'neus'], 0))],
        samen: [ST('Zeg het woord', c('Zeg: kat – mat. Rijmen ze?', ['ja', 'nee'], 0, 'Zeg – Luister – Vergelijk: kat, mat.', 'Kat en mat eindigen op <b>-at</b>: rijm!', { nee: 'Kijk nog eens… Luister naar het eind van kat en mat.' })),
          ST('Luister naar het eind', c('Welk eind hoor je in jas en tas?', ['-as', '-es', '-os'], 0, 'Zeg – Luister – Vergelijk: jas, tas.', 'Jas en tas eindigen op <b>-as</b>.')),
          ST('Vergelijk de eindjes', c('Pip heeft een hond met een grote … .', ['neus', 'hand', 'mond'], 2, 'Zeg – Luister – Vergelijk: hond, mond.', 'Hond en mond rijmen op <b>-ond</b>.'))],
        check: [c('Op het strand zie ik een … . Het rijmt op been.', ['steen', 'zon', 'boot'], 0, 'Zeg – Luister – Vergelijk: been, steen.', 'Been en steen rijmen op <b>-een</b>.'), c('Ik eet een peer en zie een … . Het rijmt op peer.', ['bus', 'beer', 'vis'], 1, 'Zeg – Luister – Vergelijk.', 'Peer en beer rijmen op <b>-eer</b>.'), G('rijmen', 'medium')],
        extra: { film: [T('Pip maakt een rijm: zon, ton.', E('☀️ 🛢️')), Wd('Zeg – Luister – Vergelijk: zon, ton.', ['z', 'on'], { 1: 'klank' }, { 1: '-on' })], q: [G('rijmen', 'easy'), G('rijmen', 'easy'), G('rijmen', 'easy')] },
        zelf: { gen: 'taal/rijmen', diff: 'hard', n: 6 },
        pip: { vraag: 'Wat rijmt op kat?', opties: ['mat', 'kip', 'kam'], goed: 0 } })
    ],
    proef: { n: 8, gen: ['taal/rijmen'], mix: ['taal/klank', 'taal/hop'], items: [c('Wat rijmt op 🏠 huis?', ['muis', 'hond', 'boom'], 0, 'Zeg – Luister – Vergelijk.', 'Huis en muis rijmen op <b>-uis</b>.'), c('Welk woord rijmt niet? zon – ton – kat', ['zon', 'ton', 'kat'], 2, 'Zeg – Luister – Vergelijk.', 'Kat rijmt niet op zon en ton.'), c('De kat zit op de … .', ['mat', 'bal', 'peer'], 0, 'Zeg – Luister – Vergelijk.', 'Kat en mat rijmen.'), c('Rijmen rok en sok?', ['ja', 'nee'], 0, 'Zeg – Luister – Vergelijk.', 'Rok en sok eindigen op <b>-ok</b>.')] }
  });

  /* ====================== HOP: Zeg – Klap – Tel ====================== */
  registerLes('taal/hop', {
    aanpak: { naam: 'De Klap-Tel-aanpak', ezel: 'Zeg – Klap – Tel', stappen: ['Zeg het woord', 'Klap bij elk stukje', 'Tel de klappen'],
      voorbeeld: { som: '🍌 banaan', regels: ['Zeg: banaan', 'Klap: ba – naan', 'Tel: 2 klappen ✓'] } },
    lessen: [
      L('hop-1', 'Klappen: één of twee', 'Ik klap woorden met 1 of 2 klappen.', {
        warm: [G('klank', 'easy'), G('hop', 'easy')],
        film: [T('Zeg het woord: banaan.', E('🍌')),
          Wd('Klap bij elk stukje: ba – naan.', ['ba', 'naan'], { 0: 'klank', 1: 'klank' }, null, true),
          Wd('Twee klappen, dus twee lettergrepen.', ['ba', 'naan'], { 0: 'klank', 1: 'klank' }, { 0: '1', 1: '2' }),
          T('Zeg – Klap – Tel: 2!', E('👏 👏'), J('Hoeveel klappen heeft vis?', ['1', '2'], 0))],
        samen: [ST('Zeg het woord', c('🐟 Hoeveel lettergrepen heeft vis?', ['1', '2', '3'], 0, 'Zeg – Klap – Tel: vis.', 'Vis: <b>1</b> klap.', { 2: 'Kijk nog eens… Zeg het woord en klap bij elk stukje.' })),
          ST('Klap bij elk stukje', c('🪑 Hoeveel lettergrepen heeft tafel?', ['1', '2', '3'], 1, 'Zeg – Klap – Tel: ta – fel.', 'Ta – fel: <b>2</b> klappen.')),
          ST('Tel de klappen', c('🍌 Hoeveel lettergrepen heeft banaan?', ['2', '3', '1'], 0, 'Zeg – Klap – Tel: ba – naan.', 'Ba – naan: <b>2</b> klappen.'))],
        check: [c('🚲 Hoeveel lettergrepen heeft fiets?', ['1', '2', '3'], 0, 'Zeg – Klap – Tel.', 'Fiets: <b>1</b> klap.'), c('🐢 Hoeveel lettergrepen heeft schildpad?', ['1', '2', '3'], 1, 'Zeg – Klap – Tel: schild – pad.', 'Schild – pad: <b>2</b> klappen.'), c('🦋 Hoeveel lettergrepen heeft vlinder?', ['2', '1', '3'], 0, 'Zeg – Klap – Tel: vlin – der.', 'Vlin – der: <b>2</b> klappen.')],
        extra: { film: [T('Klap met Pip: één klap voor een korte tik.', E('👏')), Wd('Zeg – Klap – Tel: vis, één klap.', ['vis'], { 0: 'klank' }, { 0: '1' })], q: [G('hop', 'easy'), G('hop', 'easy'), G('hop', 'easy')] },
        zelf: { gen: 'taal/hop', diff: 'easy', n: 6 },
        pip: { vraag: 'Hoeveel klappen heeft tafel?', opties: ['2', '1', '3'], goed: 0 } }),
      L('hop-2', 'Drie klappen', 'Ik klap woorden met drie klappen.', {
        warm: [G('hop', 'easy'), G('hop', 'easy')],
        film: [T('Een lang woord: olifant.', E('🐘')),
          Wd('Zeg – Klap – Tel: o – li – fant.', ['o', 'li', 'fant'], { 0: 'klank', 1: 'klank', 2: 'klank' }, null, true),
          Wd('Drie klappen, drie lettergrepen.', ['o', 'li', 'fant'], { 0: 'klank', 1: 'klank', 2: 'klank' }, { 0: '1', 1: '2', 2: '3' }),
          T('Lange woorden hebben meer klappen.', E('👏 👏 👏'), J('Hoeveel klappen heeft paraplu?', ['2', '3'], 1))],
        samen: [ST('Zeg het woord', c('🐘 Hoeveel lettergrepen heeft olifant?', ['2', '3', '4'], 1, 'Zeg – Klap – Tel: o – li – fant.', 'O – li – fant: <b>3</b> klappen.', { 2: 'Kijk nog eens… Zeg – Klap – Tel, en klap niet te vaak.' })),
          ST('Klap bij elk stukje', c('☂️ Hoeveel lettergrepen heeft paraplu?', ['3', '2', '1'], 0, 'Zeg – Klap – Tel: pa – ra – plu.', 'Pa – ra – plu: <b>3</b> klappen.')),
          ST('Tel de klappen', c('🏝️ Hoeveel lettergrepen heeft eiland?', ['3', '1', '2'], 2, 'Zeg – Klap – Tel: ei – land.', 'Ei – land: <b>2</b> klappen.'))],
        check: [c('🦩 Hoeveel lettergrepen heeft flamingo?', ['2', '3', '4'], 1, 'Zeg – Klap – Tel: fla – min – go.', 'Fla – min – go: <b>3</b> klappen.'), c('🍍 Hoeveel lettergrepen heeft ananas?', ['3', '2', '1'], 0, 'Zeg – Klap – Tel: a – na – nas.', 'A – na – nas: <b>3</b> klappen.'), c('🐰 Hoeveel lettergrepen heeft konijn?', ['3', '2', '1'], 1, 'Zeg – Klap – Tel: ko – nijn.', 'Ko – nijn: <b>2</b> klappen.')],
        extra: { film: [T('Klap stap voor stap: één, twee, drie.', E('🌈')), Wd('Zeg – Klap – Tel: re – gen – boog.', ['re', 'gen', 'boog'], { 0: 'klank', 1: 'klank', 2: 'klank' }, { 0: '1', 1: '2', 2: '3' })], q: [G('hop', 'easy'), G('hop', 'medium'), G('hop', 'medium')] },
        zelf: { gen: 'taal/hop', diff: 'medium', n: 6 },
        pip: { vraag: 'Hoeveel klappen heeft regenboog?', opties: ['3', '2', '4'], goed: 0 } }),
      L('hop-3', 'Waar valt de klap?', 'Ik hoor waar de klap in het woord valt.', {
        warm: [G('hop', 'medium'), G('hop', 'medium')],
        film: [T('Klap het woord: sok – ken.', E('🧦 🧦')),
          Wd('Zeg – Klap – Tel: sok – ken.', ['sok', 'ken'], { 0: 'klank', 1: 'klank' }, null, true),
          Wd('Na een korte klank schrijf je twee k’s.', ['sok', 'ken'], { 0: 'regel' }, { 0: 'kort' }),
          Wd('Bij ma – ken hoor je een lange klank.', ['ma', 'ken'], { 0: 'regel' }, { 0: 'lang' }),
          T('Kort: twee letters. Lang: één letter.', E('✍️'), J('Hoe schrijf je kat – ten?', ['katten', 'katen'], 0))],
        samen: [ST('Zeg het woord', c('Ik hoor sok – ken. Hoe schrijf je het? 🧦', ['soken', 'sokken'], 1, 'Zeg – Klap – Tel: sok – ken. Kort stukje, dus twee k’s.', 'Sok – ken: korte klank, dus <b>sokken</b>.', { soken: 'Bijna! Zeg – Klap – Tel: sok – ken. Na een korte klank komen twee letters.' })),
          ST('Klap bij elk stukje', c('Ik hoor ma – ken. Hoe schrijf je het?', ['makken', 'maken'], 1, 'Zeg – Klap – Tel: ma – ken. Lange klank.', 'Ma – ken: lange klank, dus <b>maken</b>.', { makken: 'Kijk nog eens… In ma – ken hoor je een lange klank. Dan één k.' })),
          ST('Tel de klappen', c('Ik hoor kat – ten. Hoe schrijf je het? 🐱', ['katen', 'katten'], 1, 'Zeg – Klap – Tel: kat – ten.', 'Kat – ten: korte klank, dus <b>katten</b>.'))],
        check: [c('Ik hoor bal – len. Hoe schrijf je het? ⚽', ['balen', 'ballen'], 1, 'Zeg – Klap – Tel: bal – len.', 'Bal – len: korte klank, dus <b>ballen</b>.'), c('Ik hoor ko – ken. Hoe schrijf je het?', ['koken', 'kokken'], 0, 'Zeg – Klap – Tel: ko – ken.', 'Ko – ken: lange klank, dus <b>koken</b>.'), c('Ik hoor ap – pel. Hoe schrijf je het? 🍎', ['apel', 'appel'], 1, 'Zeg – Klap – Tel: ap – pel.', 'Ap – pel: korte klank, dus <b>appel</b>.')],
        extra: { film: [T('Hoor je een korte of een lange klank?', E('👂')), Wd('Zeg – Klap – Tel: bel – len.', ['bel', 'len'], { 0: 'regel' }, { 0: 'kort' })], q: [c('Ik hoor pen – nen. Hoe schrijf je het? 🖊️', ['penen', 'pennen'], 1, 'Zeg – Klap – Tel: pen – nen.', 'Pen – nen: korte klank, dus <b>pennen</b>.'), c('Ik hoor ro – zen. Hoe schrijf je het? 🌹', ['rozen', 'rozzen'], 0, 'Zeg – Klap – Tel: ro – zen.', 'Ro – zen: lange klank, dus <b>rozen</b>.'), G('hop', 'medium')] },
        zelf: [G('hop', 'medium'), c('Ik hoor bel – len. Hoe schrijf je het? 🔔', ['belen', 'bellen'], 1, 'Zeg – Klap – Tel: bel – len.', 'Korte klank, dus <b>bellen</b>.'), c('Ik hoor la – chen. Hoe schrijf je het?', ['lachen', 'lacchen'], 0, 'Zeg – Klap – Tel: la – chen.', 'Lange klank, dus <b>lachen</b>.'), G('hop', 'hard'), c('Ik hoor man – nen. Hoe schrijf je het?', ['manen', 'mannen'], 1, 'Zeg – Klap – Tel: man – nen.', 'Korte klank, dus <b>mannen</b>.'), G('hop', 'hard')],
        pip: { vraag: 'Bij een korte klank in sok – ken schrijf je …', opties: ['twee k’s', 'één k'], goed: 0 }, trucs: ['S03', 'S04'], verbinding: 'lettergreep-dubbel' })
    ],
    proef: { n: 8, gen: ['taal/hop'], mix: ['taal/klank', 'taal/letters'], items: [c('🐘 Hoeveel lettergrepen heeft olifant?', ['3', '2', '4'], 0, 'Zeg – Klap – Tel.', 'O – li – fant: <b>3</b> klappen.'), c('🐟 Hoeveel lettergrepen heeft vis?', ['1', '2', '3'], 0, 'Zeg – Klap – Tel.', 'Vis: <b>1</b> klap.'), c('Ik hoor sok – ken. Hoe schrijf je het? 🧦', ['sokken', 'soken'], 0, 'Zeg – Klap – Tel.', 'Korte klank, dus <b>sokken</b>.'), c('Ik hoor ma – ken. Hoe schrijf je het?', ['maken', 'makken'], 0, 'Zeg – Klap – Tel.', 'Lange klank, dus <b>maken</b>.')] }
  });

  /* ====================== LETTERS: Zeg – Hak – Leg ====================== */
  registerLes('taal/letters', {
    aanpak: { naam: 'De Letter-aanpak', ezel: 'Zeg – Hak – Leg', stappen: ['Zeg het woord', 'Hak in klanken', 'Leg letter voor klank'],
      voorbeeld: { som: '🐱 kat', regels: ['Zeg: kat', 'Hak: k – a – t', 'Leg: k, a, t ✓'] } },
    lessen: [
      L('letters-1', 'Een woord van drie letters', 'Ik leg een woord van drie letters.', {
        warm: [G('klank', 'easy'), G('letters', 'easy')],
        film: [T('Zeg het woord: kat.', E('🐱')),
          Wd('Hak: k – a – t. Drie klanken.', ['k', 'a', 't'], { 0: 'klank', 1: 'klank', 2: 'klank' }, null, true),
          Wd('Leg letter voor klank: k, a, t.', ['k', 'a', 't'], { 0: 'let', 1: 'let', 2: 'let' }, { 0: 'k', 1: 'a', 2: 't' }),
          T('Zeg – Hak – Leg: kat!', E('🐱'), J('Hoeveel klanken heeft zon?', ['3', '2'], 0))],
        samen: [ST('Zeg het woord', c('🐱 Welk woord leg je?', ['tak', 'kat', 'kta'], 1, 'Zeg – Hak – Leg: k – a – t.', 'K – a – t: <b>kat</b>.', { tak: 'Bijna! Hak het woord: k – a – t. De k komt eerst.' })),
          ST('Hak in klanken', c('☀️ Welk woord leg je?', ['zon', 'noz', 'zno'], 0, 'Zeg – Hak – Leg: z – o – n.', 'Z – o – n: <b>zon</b>.')),
          ST('Leg letter voor klank', c('🚌 Welk woord leg je?', ['bsu', 'sub', 'bus'], 2, 'Zeg – Hak – Leg: b – u – s.', 'B – u – s: <b>bus</b>.', { sub: 'Bijna! Hak het woord: b – u – s. Begin met de b.' }))],
        check: [c('🐟 Welk woord leg je?', ['vis', 'siv', 'ivs'], 0, 'Zeg – Hak – Leg: v – i – s.', 'V – i – s: <b>vis</b>.'), c('🧦 Welk woord leg je?', ['kos', 'sok', 'oks'], 1, 'Zeg – Hak – Leg: s – o – k.', 'S – o – k: <b>sok</b>.'), G('letters', 'easy')],
        extra: { film: [T('Pip legt letters op een rij. Eerst de k.', E('🔠')), Wd('Zeg – Hak – Leg: z – o – n.', ['z', 'o', 'n'], { 0: 'let', 1: 'let', 2: 'let' }, { 0: '1', 1: '2', 2: '3' })], q: [G('letters', 'easy'), G('letters', 'easy'), G('letters', 'easy')] },
        zelf: { gen: 'taal/letters', diff: 'easy', n: 6 },
        pip: { vraag: 'Wat doe je bij Hak?', opties: ['Je zegt de klanken los', 'Je klapt in je handen', 'Je kijkt naar het plaatje'], goed: 0 } }),
      L('letters-2', 'Lange klanken: aa, ee, oo, uu', 'Ik leg woorden met een lange klank.', {
        warm: [G('letters', 'easy'), G('klank', 'easy')],
        film: [T('Zeg het woord: maan.', E('🌙')),
          Wd('Hak: m – aa – n. Drie klanken!', ['m', 'aa', 'n'], { 0: 'klank', 1: 'klank', 2: 'klank' }, null, true),
          Wd('Een lange klank leg je met twee letters.', ['m', 'aa', 'n'], { 1: 'regel' }, { 1: 'aa' }),
          T('Zeg – Hak – Leg: m, aa, n.', E('🌙'), J('Hoeveel klanken heeft boom?', ['3', '4'], 0))],
        samen: [ST('Zeg het woord', c('🌙 Hoeveel klanken hoor je in maan? Hak: m – aa – n.', ['4', '3', '2'], 1, 'Zeg – Hak – Leg: m – aa – n.', 'M – aa – n: <b>3</b> klanken, maar 4 letters.', { 4: 'Bijna! De aa is één klank. Zeg – Hak – Leg: m – aa – n.' })),
          ST('Hak in klanken', c('🌳 Welk woord leg je?', ['boon', 'boom', 'bom'], 1, 'Zeg – Hak – Leg: b – oo – m.', 'B – oo – m: <b>boom</b>.', { bom: 'Kijk nog eens… Je hoort een lange oo: twee letters.' })),
          ST('Leg letter voor klank', c('🌙 Welk woord leg je?', ['man', 'maan', 'mann'], 1, 'Zeg – Hak – Leg: m – aa – n.', 'M – aa – n: <b>maan</b>.', { man: 'Bijna! Je hoort een lange aa. Leg twee a’s.' }))],
        check: [c('🍐 Welk woord leg je?', ['per', 'peer', 'pere'], 1, 'Zeg – Hak – Leg: p – ee – r.', 'P – ee – r: <b>peer</b>.'), c('☀️ Hoeveel klanken hoor je in zon?', ['3', '2', '4'], 0, 'Zeg – Hak – Leg: z – o – n.', 'Z – o – n: <b>3</b> klanken.'), G('letters', 'medium')],
        extra: { film: [T('Een lange klank rekt zich uit: aaa.', E('🌙')), Wd('Zeg – Hak – Leg: b – oo – m.', ['b', 'oo', 'm'], { 1: 'regel' }, { 1: 'oo' })], q: [G('letters', 'easy'), G('letters', 'easy'), G('letters', 'medium')] },
        zelf: { gen: 'taal/letters', diff: 'medium', n: 6 },
        pip: { vraag: 'Hoeveel klanken zitten er in maan?', opties: ['3', '4', '2'], goed: 0 } }),
      L('letters-3', 'Twee letters, één klank', 'Ik leg woorden met ei, ij, ie, oe, ui.', {
        warm: [G('letters', 'medium'), G('woordlezen', 'easy')],
        film: [T('Zeg het woord: ijs.', E('🍦')),
          Wd('Hak: ij – s. Twee klanken.', ['ij', 's'], { 0: 'klank', 1: 'klank' }, null, true),
          Wd('Twee letters, één klank: ij.', ['ij', 's'], { 0: 'regel' }, { 0: 'ij' }),
          T('Zeg – Hak – Leg: ij, s.', E('🍦'), J('Hoeveel klanken heeft boek?', ['3', '4'], 0))],
        samen: [ST('Zeg het woord', c('🍦 Welk woord leg je?', ['is', 'ijs', 'iis'], 1, 'Zeg – Hak – Leg: ij – s.', 'Ij – s: <b>ijs</b>.', { is: 'Bijna! Je hoort ij. Zeg – Hak – Leg: ij – s.' })),
          ST('Hak in klanken', c('🚲 Welk woord leg je?', ['fiets', 'fits', 'fiits'], 0, 'Zeg – Hak – Leg: f – ie – ts.', 'F – ie – ts: <b>fiets</b>.')),
          ST('Leg letter voor klank', c('📖 Welk woord leg je?', ['bok', 'boek', 'boik'], 1, 'Zeg – Hak – Leg: b – oe – k.', 'B – oe – k: <b>boek</b>.', { bok: 'Kijk nog eens… Je hoort oe. Leg twee letters voor één klank.' }))],
        check: [c('🏠 Welk woord leg je?', ['hus', 'huis', 'huus'], 1, 'Zeg – Hak – Leg: h – ui – s.', 'H – ui – s: <b>huis</b>.'), c('🐮 Welk woord leg je?', ['koe', 'ko', 'kou'], 0, 'Zeg – Hak – Leg: k – oe.', 'K – oe: <b>koe</b>.'), G('letters', 'medium')],
        extra: { film: [T('Soms schrijf je één klank met twee letters.', E('🔠')), Wd('Zeg – Hak – Leg: ie.', ['f', 'ie', 'ts'], { 1: 'regel' }, { 1: 'ie' })], q: [G('letters', 'easy'), G('letters', 'medium'), G('letters', 'medium')] },
        zelf: { gen: 'taal/letters', diff: 'hard', n: 6 },
        pip: { vraag: 'Welke letters horen bij de klank in huis?', opties: ['ui', 'oe', 'ie'], goed: 0 } })
    ],
    proef: { n: 8, gen: ['taal/letters'], mix: ['taal/klank', 'taal/woordlezen'], items: [c('🐱 Welk woord leg je?', ['kat', 'tak', 'kta'], 0, 'Zeg – Hak – Leg.', 'K – a – t: <b>kat</b>.'), c('🌙 Hoeveel klanken hoor je in maan?', ['3', '4', '2'], 0, 'Zeg – Hak – Leg.', 'M – aa – n: <b>3</b> klanken.'), c('🍦 Welk woord leg je?', ['ijs', 'is', 'iis'], 0, 'Zeg – Hak – Leg.', 'Ij – s: <b>ijs</b>.'), c('📖 Welk woord leg je?', ['boek', 'bok', 'boik'], 0, 'Zeg – Hak – Leg.', 'B – oe – k: <b>boek</b>.')] }
  });

  /* ====================== LUISTER: Luister – Zeg na – Kies ====================== */
  const lu = (say, choices, answer, explain, fouten) => c('Luister goed. Welk plaatje hoort erbij? 🔊', choices, answer, `Luister – Zeg na – Kies. Zeg het na: ${say}.`, explain, fouten, { say });
  registerLes('taal/luister', {
    aanpak: { naam: 'De Luister-aanpak', ezel: 'Luister – Zeg na – Kies', stappen: ['Luister goed', 'Zeg het na', 'Kies het plaatje'],
      voorbeeld: { som: '🔔 bel', regels: ['Luister: b – e – l', 'Zeg na: bel', 'Kies: 🔔 ✓'] } },
    lessen: [
      L('luister-1', 'Luister naar een woord', 'Ik luister en kies het plaatje.', {
        warm: [G('luister', 'easy'), G('klank', 'easy')],
        film: [T('Pip zegt een woord. Luister goed.', E('👂')),
          T('Luister: kat. Zeg het na: kat.', E('🐱')),
          T('Kies het plaatje dat past.', E('🐱 🚌 🌙'), J('Welk plaatje hoort bij kat?', ['🐱', '🚌'], 0)),
          T('Luister – Zeg na – Kies!', E('👂 🗣️ 👆'))],
        samen: [ST('Luister goed', lu('kat', ['🐱', '🚌', '🌙'], 0, 'Je hoorde <b>kat</b> 🐱.', { '🚌': 'Kijk nog eens… Luister – Zeg na – Kies. Tik 🔊 nog eens.' })),
          ST('Zeg het na', lu('bus', ['🌙', '🐟', '🚌'], 2, 'Je hoorde <b>bus</b> 🚌.')),
          ST('Kies het plaatje', lu('maan', ['🌙', '☀️', '⚽'], 0, 'Je hoorde <b>maan</b> 🌙.', { '☀️': 'Bijna! Zon klinkt anders dan maan. Luister nog eens.' }))],
        check: [lu('vis', ['🐟', '🐱', '🚲'], 0, 'Je hoorde <b>vis</b> 🐟.'), lu('fiets', ['🚌', '🚲', '🌙'], 1, 'Je hoorde <b>fiets</b> 🚲.'), G('luister', 'easy')],
        extra: { film: [T('Luister: zon. Zzz-on.', E('☀️')), T('Luister – Zeg na – Kies: de zon!', E('☀️ 🐱'))], q: [G('luister', 'easy'), G('luister', 'easy'), G('luister', 'easy')] },
        zelf: { gen: 'taal/luister', diff: 'easy', n: 6 },
        pip: { vraag: 'Wat doe je als je het woord niet goed hoorde?', opties: ['Tik 🔊 en luister nog eens', 'Raad maar'], goed: 0 } }),
      L('luister-2', 'Bijna dezelfde woorden', 'Ik hoor het verschil tussen twee woorden.', {
        warm: [G('luister', 'easy'), G('rijmen', 'easy')],
        film: [T('Bal en bel klinken bijna hetzelfde.', E('⚽ 🔔')),
          Wd('Luister goed naar de klinker: a of e.', ['b', 'a', 'l'], { 1: 'klank' }, { 1: 'a' }),
          Wd('Bij bel hoor je een e.', ['b', 'e', 'l'], { 1: 'klank' }, { 1: 'e' }),
          T('Luister – Zeg na – Kies: let op het midden!', E('👂'), J('Bel is een …', ['🔔', '⚽'], 0))],
        samen: [ST('Luister goed', lu('bal', ['🔔', '⚽'], 1, 'Je hoorde <b>bal</b> ⚽, niet bel.', { '🔔': 'Bijna! Luister goed naar het midden: bal heeft een a.' })),
          ST('Zeg het na', lu('pen', ['🧢', '🖊️'], 1, 'Je hoorde <b>pen</b> 🖊️, niet pet.')),
          ST('Kies het plaatje', lu('bus', ['🚌', '🌳'], 0, 'Je hoorde <b>bus</b> 🚌, niet bos.'))],
        check: [lu('bel', ['⚽', '🔔'], 1, 'Je hoorde <b>bel</b> 🔔.'), lu('maan', ['👨', '🌙'], 1, 'Je hoorde <b>maan</b> 🌙, niet man.'), lu('pet', ['🧢', '🖊️'], 0, 'Je hoorde <b>pet</b> 🧢.')],
        extra: { film: [T('Pip zegt twee woorden. Hoor je het verschil?', E('👂 👂')), T('Luister – Zeg na – Kies. Langzaam!', E('🐢'))], q: [G('luister', 'easy'), G('luister', 'medium'), G('luister', 'medium')] },
        zelf: { gen: 'taal/luister', diff: 'medium', n: 6 },
        pip: { vraag: 'Waar let je op bij bal en bel?', opties: ['Op de klank in het midden', 'Op de kleur'], goed: 0 } }),
      L('luister-3', 'Luister naar een zin', 'Ik luister naar een korte zin.', {
        warm: [G('luister', 'medium'), G('luister', 'easy')],
        film: [T('Nu hoor je een hele zin.', E('🗣️')),
          T('Luister: Pip eet een appel.', E('🍎')),
          T('Zeg na: Pip eet een appel.', E('🗣️'), J('Wat eet Pip?', ['🍎', '🍌'], 0)),
          T('Luister – Zeg na – Kies: de appel!', E('🍎 🍌 🍐'))],
        samen: [ST('Luister goed', c('Luister naar de zin. Welk plaatje past? 🔊', ['🍎', '🍌', '🍐'], 0, 'Luister – Zeg na – Kies. De zin is: Pip eet een appel.', 'Pip eet een <b>appel</b> 🍎.', { '🍌': 'Kijk nog eens… Luister – Zeg na – Kies: Pip eet een appel.' }, { say: 'Pip eet een appel.' })),
          ST('Zeg het na', c('Luister naar de zin. Welk plaatje past? 🔊', ['🐭', '🐘', '🦒'], 1, 'Luister – Zeg na – Kies. De zin is: Ik zie een olifant.', 'Ik zie een <b>olifant</b> 🐘.', null, { say: 'Ik zie een olifant.' })),
          ST('Kies het plaatje', c('Luister naar de zin. Welk plaatje past? 🔊', ['⛵', '🚌', '🚲'], 0, 'Luister – Zeg na – Kies. De zin is: Mila zwaait naar de boot.', 'Mila zwaait naar de <b>boot</b> ⛵.', null, { say: 'Mila zwaait naar de boot.' }))],
        check: [c('Luister naar de zin. Welk plaatje past? 🔊', ['🏖️', '🏫', '🏠'], 0, 'Luister – Zeg na – Kies. De zin is: We gaan naar het strand.', 'We gaan naar het <b>strand</b> 🏖️.', null, { say: 'We gaan naar het strand.' }), c('Luister naar de zin. Welk plaatje past? 🔊', ['🌧️', '☀️', '🌙'], 1, 'Luister – Zeg na – Kies. De zin is: De zon schijnt.', 'De <b>zon</b> schijnt ☀️.', null, { say: 'De zon schijnt.' }), G('luister', 'medium')],
        extra: { film: [T('Een zin is een rijtje woorden.', E('🧩')), T('Luister – Zeg na – Kies: kleine stukjes.', E('🐱'))], q: [G('luister', 'easy'), G('luister', 'medium'), G('luister', 'medium')] },
        zelf: { gen: 'taal/luister', diff: 'hard', n: 6 },
        pip: { vraag: 'Wat is de eerste stap bij Luister – Zeg na – Kies?', opties: ['Luister goed', 'Kies het plaatje'], goed: 0 } })
    ],
    proef: { n: 8, gen: ['taal/luister'], mix: ['taal/klank', 'taal/woordlezen'], items: [lu('kat', ['🐱', '🚌', '🌙'], 0, 'Je hoorde <b>kat</b> 🐱.'), lu('bal', ['🔔', '⚽'], 1, 'Je hoorde <b>bal</b> ⚽.'), lu('maan', ['👨', '🌙'], 1, 'Je hoorde <b>maan</b> 🌙.'), c('Luister naar de zin. Welk plaatje past? 🔊', ['🐘', '🐭', '🦒'], 0, 'Luister – Zeg na – Kies. De zin is: Ik zie een olifant.', 'Ik zie een <b>olifant</b> 🐘.', null, { say: 'Ik zie een olifant.' })] }
  });

  /* ====================== WOORDLEZEN: Kijk – Klank – Woord ====================== */
  const wl = (w, e, fout) => c(`Lees: <b>${w}</b>. Welk plaatje hoort erbij?`, [e].concat(fout), 0, `Kijk – Klank – Woord: ${w.split('').join(' – ')}.`, `Je las <b>${w}</b> ${e}.`);
  registerLes('taal/woordlezen', {
    aanpak: { naam: 'De Plak-aanpak', ezel: 'Kijk – Klank – Woord', stappen: ['Kijk naar de letters', 'Zeg elke klank', 'Plak tot een woord'],
      voorbeeld: { som: 'vis', regels: ['Kijk: v – i – s', 'Klank: vvv – iii – sss', 'Woord: vis 🐟 ✓'] } },
    lessen: [
      L('woordlezen-1', 'Korte woorden lezen', 'Ik lees een kort woord van drie letters.', {
        warm: [G('klank', 'easy'), G('woordlezen', 'easy')],
        film: [T('Kijk naar het woord: vis.', '<div class="bigemo">vis</div>'),
          Wd('Zeg elke klank: v – i – s.', ['v', 'i', 's'], { 0: 'klank', 1: 'klank', 2: 'klank' }, null, true),
          Wd('Plak ze aan elkaar: vis!', ['vis'], { 0: 'klank' }, { 0: 'vis' }),
          T('Kijk – Klank – Woord: een vis!', E('🐟'), J('Wat staat er: kat?', ['🐱', '🐟'], 0))],
        samen: [ST('Kijk naar de letters', c('Lees: <b>kat</b>. Welk plaatje hoort erbij?', ['🐱', '🐟', '🚌'], 0, 'Kijk – Klank – Woord: k – a – t.', 'K – a – t: <b>kat</b> 🐱.', { '🐟': 'Kijk nog eens… Zeg elke klank en plak tot een woord.' })),
          ST('Zeg elke klank', c('Lees: <b>bus</b>. Welk plaatje hoort erbij?', ['🐟', '🚌', '⚽'], 1, 'Kijk – Klank – Woord: b – u – s.', 'B – u – s: <b>bus</b> 🚌.')),
          ST('Plak tot een woord', c('Lees: <b>sok</b>. Welk plaatje hoort erbij?', ['🧦', '🎒', '👗'], 0, 'Kijk – Klank – Woord: s – o – k.', 'S – o – k: <b>sok</b> 🧦.'))],
        check: [wl('bal', '⚽', ['🔔', '🐱']), wl('tas', '🎒', ['🧦', '🚌']), G('woordlezen', 'easy')],
        extra: { film: [T('Lees heel langzaam, letter voor letter.', '<div class="bigemo">kat</div>'), Wd('Kijk – Klank – Woord: k – a – t.', ['k', 'a', 't'], { 0: 'klank', 1: 'klank', 2: 'klank' })], q: [G('woordlezen', 'easy'), G('woordlezen', 'easy'), G('woordlezen', 'easy')] },
        zelf: { gen: 'taal/woordlezen', diff: 'easy', n: 6 },
        pip: { vraag: 'Wat doe je bij Plak?', opties: ['Je plakt de klanken aan elkaar', 'Je plakt een plaatje'], goed: 0 } }),
      L('woordlezen-2', 'Woorden met een lange klank', 'Ik lees woorden met aa, oo, ee, ui en oe.', {
        warm: [G('woordlezen', 'easy'), G('letters', 'easy')],
        film: [T('Kijk naar het woord: maan.', '<div class="bigemo">maan</div>'),
          Wd('Zeg elke klank: m – aa – n.', ['m', 'aa', 'n'], { 0: 'klank', 1: 'klank', 2: 'klank' }, { 1: 'aa = één klank' }, true),
          Wd('Plak ze aan elkaar: maan!', ['maan'], { 0: 'klank' }, { 0: 'maan' }),
          T('Kijk – Klank – Woord: de maan!', E('🌙'), J('Wat staat er: boom?', ['🌳', '🌙'], 0))],
        samen: [ST('Kijk naar de letters', c('Lees: <b>maan</b>. Welk plaatje hoort erbij?', ['🌙', '👨', '☀️'], 0, 'Kijk – Klank – Woord: m – aa – n.', 'M – aa – n: <b>maan</b> 🌙.', { '👨': 'Bijna! Man heeft één a, maan heeft twee: een lange klank.' })),
          ST('Zeg elke klank', c('Lees: <b>boom</b>. Welk plaatje hoort erbij?', ['🌳', '⛵', '🐭'], 0, 'Kijk – Klank – Woord: b – oo – m.', 'B – oo – m: <b>boom</b> 🌳.')),
          ST('Plak tot een woord', c('Lees: <b>muis</b>. Welk plaatje hoort erbij?', ['🐭', '🏠', '🐮'], 0, 'Kijk – Klank – Woord: m – ui – s.', 'M – ui – s: <b>muis</b> 🐭.'))],
        check: [wl('peer', '🍐', ['🐻', '🌳']), wl('koe', '🐮', ['🐱', '🐭']), wl('bij', '🐝', ['🐟', '🚌'])],
        extra: { film: [T('Twee letters kunnen één klank zijn.', E('🔠')), Wd('Kijk – Klank – Woord: k – oe.', ['k', 'oe'], { 0: 'klank', 1: 'klank' })], q: [G('woordlezen', 'easy'), G('woordlezen', 'medium'), G('woordlezen', 'medium')] },
        zelf: { gen: 'taal/woordlezen', diff: 'medium', n: 6 },
        pip: { vraag: 'Hoeveel klanken zitten er in maan?', opties: ['3', '4'], goed: 0 } }),
      L('woordlezen-3', 'Lange woorden in stukjes', 'Ik lees een lang woord in stukjes.', {
        warm: [G('woordlezen', 'medium'), G('hop', 'easy')],
        film: [T('Een lang woord: zonnebloem.', '<div class="bigemo">zonnebloem</div>'),
          Wd('Kijk – Klank – Woord: zon – ne – bloem.', ['zon', 'ne', 'bloem'], { 0: 'klank', 1: 'klank', 2: 'klank' }, null, true),
          Wd('Er zitten twee woorden in: zon en bloem.', ['zonne', 'bloem'], { 0: 'stam', 1: 'stam' }, { 0: 'zon', 1: 'bloem' }),
          T('Lees stukje voor stukje, plak dan.', E('🌻'), J('Welk woord zit in strandbal?', ['strand', 'tand'], 0))],
        samen: [ST('Kijk naar de letters', c('Lees: <b>strandbal</b>. Welke woorden zitten erin?', ['strand en bal', 'stra en dbal', 'tand en bal'], 0, 'Kijk – Klank – Woord: strand – bal.', 'Strand + bal: <b>strandbal</b>.', { 'tand en bal': 'Bijna! Kijk naar de letters: er staat strand, met de s-t-r.' })),
          ST('Zeg elke klank', c('Lees: <b>regenboog</b>. Welke woorden zitten erin?', ['reg en enboog', 'regen en boog', 'rege en nboog'], 1, 'Kijk – Klank – Woord: re – gen – boog.', 'Regen + boog: <b>regenboog</b> 🌈.')),
          ST('Plak tot een woord', c('Lees: <b>voetbal</b>. Welke woorden zitten erin?', ['voet en bal', 'vo en etbal', 'boet en bal'], 0, 'Kijk – Klank – Woord: voet – bal.', 'Voet + bal: <b>voetbal</b> ⚽.'))],
        check: [c('Lees: <b>schoolbus</b>. Welke woorden zitten erin?', ['school en bos', 'scho en olbus', 'school en bus'], 2, 'Kijk – Klank – Woord: school – bus.', 'School + bus: <b>schoolbus</b> 🚌.'), c('Lees: <b>ijsbeer</b>. Welke woorden zitten erin?', ['ijs en beer', 'ij en sbeer', 'ijs en bier'], 0, 'Kijk – Klank – Woord: ijs – beer.', 'IJs + beer: <b>ijsbeer</b>.'), G('woordlezen', 'hard')],
        extra: { film: [T('Pip knipt het woord in twee stukken.', E('✂️')), Wd('Kijk – Klank – Woord: voet – bal.', ['voet', 'bal'], { 0: 'stam', 1: 'stam' }, { 0: 'voet', 1: 'bal' })], q: [G('woordlezen', 'medium'), G('woordlezen', 'medium'), G('woordlezen', 'medium')] },
        zelf: { gen: 'taal/woordlezen', diff: 'hard', n: 6 },
        pip: { vraag: 'Welke woorden zitten in zonnebloem?', opties: ['zon en bloem', 'zo en nnebloem', 'zon en loem'], goed: 0 }, verbinding: 'woordfamilie' })
    ],
    proef: { n: 8, gen: ['taal/woordlezen'], mix: ['taal/letters', 'taal/luister'], items: [c('Lees: <b>kat</b>. Welk plaatje hoort erbij?', ['🐱', '🐟', '🚌'], 0, 'Kijk – Klank – Woord.', 'K – a – t: <b>kat</b> 🐱.'), c('Lees: <b>maan</b>. Welk plaatje hoort erbij?', ['🌙', '👨', '☀️'], 0, 'Kijk – Klank – Woord.', 'M – aa – n: <b>maan</b> 🌙.'), c('Lees: <b>strandbal</b>. Welke woorden zitten erin?', ['strand en bal', 'tand en bal', 'stra en dbal'], 0, 'Kijk – Klank – Woord.', 'Strand + bal.'), c('Lees: <b>muis</b>. Welk plaatje hoort erbij?', ['🐭', '🏠', '🐮'], 0, 'Kijk – Klank – Woord.', 'M – ui – s: <b>muis</b> 🐭.')] }
  });

  /* ====================== BOEKJES: Lees – Vraag – Zoek – Kies ====================== */
  const bk = (tekst, vraag, choices, answer, explain, fouten) => c(`${tekst}<br><b>${vraag}</b>`, choices, answer, 'Zoek in de tekst: welk stukje past bij de vraag?', explain, fouten, { say: `${tekst.replace(/<[^>]*>/g, ' ')} ${vraag}` });
  registerLes('taal/boekjes', {
    aanpak: { naam: 'De Zoek-aanpak', ezel: 'Lees – Vraag – Zoek – Kies', stappen: ['Lees de tekst', 'Lees de vraag', 'Zoek in de tekst', 'Kies het antwoord'],
      voorbeeld: { som: 'Mila bouwt een zandkasteel. Wat bouwt Mila?', regels: ['Lees: Mila bouwt een zandkasteel.', 'Vraag: Wat bouwt Mila?', 'Zoek in de tekst: bouwt een zandkasteel', 'Kies: een zandkasteel ✓'] } },
    lessen: [
      L('boekjes-1', 'Een kort verhaal lezen', 'Ik lees een kort verhaal en antwoord.', {
        warm: [G('boekjes', 'easy'), G('woordlezen', 'medium')],
        film: [T('Mila gaat naar het strand. Ze bouwt een zandkasteel.', E('🏖️')),
          T('Lees de vraag: Wat bouwt Mila?', E('❓')),
          T('Zoek in de tekst: bouwt een zandkasteel.', '<div class="booktext">Mila gaat naar het strand. Ze <b>bouwt een zandkasteel</b>.</div>'),
          T('Lees – Vraag – Zoek – Kies: een zandkasteel!', E('🏰'), J('Waar gaat Mila heen?', ['naar het strand', 'naar school'], 0))],
        samen: [ST('Lees de tekst', bk('Pip heeft een schildpad. Hij heet Tuf. Tuf eet sla.', 'Wat eet Tuf?', ['sla', 'vis', 'brood'], 0, 'Zoek in de tekst: <b>Tuf eet sla</b>.', { vis: 'Kijk nog eens… Zoek in de tekst: wat eet Tuf?' })),
          ST('Lees de vraag', bk('Noa fietst naar school. Ze heeft een rode fiets.', 'Welke kleur heeft de fiets?', ['blauw', 'rood', 'groen'], 1, 'Zoek in de tekst: <b>een rode fiets</b>.')),
          ST('Zoek in de tekst', bk('Het is warm. Pip drinkt een glas water.', 'Wat drinkt Pip?', ['melk', 'sap', 'water'], 2, 'Zoek in de tekst: <b>een glas water</b>.'))],
        check: [bk('Op het strand liggen schelpen. Mila pakt een roze schelp.', 'Wat pakt Mila?', ['een roze schelp', 'een bal', 'een emmer'], 0, 'Zoek in de tekst: <b>een roze schelp</b>.'), bk('De bus rijdt naar de markt. Er stappen drie kinderen in.', 'Waar rijdt de bus naartoe?', ['naar school', 'naar de markt', 'naar het strand'], 1, 'Zoek in de tekst: <b>naar de markt</b>.'), G('boekjes', 'easy')],
        extra: { film: [T('Lees één zin tegelijk. Dan weet je het.', E('📖')), T('Lees – Vraag – Zoek – Kies. Stap voor stap.', E('🔎'))], q: [bk('Pip heeft een bal. De bal is geel.', 'Welke kleur heeft de bal?', ['geel', 'rood'], 0, 'Zoek in de tekst: <b>de bal is geel</b>.'), bk('Mila eet een mango. Het is een zoete mango.', 'Wat eet Mila?', ['een mango', 'een appel'], 0, 'Zoek in de tekst: <b>Mila eet een mango</b>.'), G('boekjes', 'easy')] },
        zelf: { gen: 'taal/boekjes', diff: 'easy', n: 4 },
        pip: { vraag: 'Waar zoek je het antwoord?', opties: ['In de tekst', 'In mijn hoofd'], goed: 0 } }),
      L('boekjes-2', 'Wie, wat en waar?', 'Ik vind wie, wat of waar in de tekst.', {
        warm: [G('boekjes', 'easy'), G('boekjes', 'easy')],
        film: [T('Een vraag begint met wie, wat of waar.', E('❓')),
          T('Wie? Zoek een naam of een dier.', E('🧒 🐶')),
          T('Waar? Zoek een plek, zoals het strand.', E('📍')),
          T('Lees – Vraag – Zoek – Kies: let op het eerste woord!', E('🔎'), J('Bij Waar zoek je een …', ['plek', 'kleur'], 0))],
        samen: [ST('Lees de vraag', bk('Noa en Pip fietsen naar de markt. Daar kopen ze mango’s.', 'Wie fietsen er?', ['Noa en Pip', 'Mila', 'Tuf'], 0, 'Zoek in de tekst: <b>Noa en Pip fietsen</b>.', { Mila: 'Kijk nog eens… Lees de vraag: wie fietsen er?' })),
          ST('Zoek in de tekst', bk('Noa en Pip fietsen naar de markt. Daar kopen ze mango’s.', 'Wat kopen ze?', ['brood', 'mango’s', 'vis'], 1, 'Zoek in de tekst: <b>kopen ze mango’s</b>.')),
          ST('Kies het antwoord', bk('Noa en Pip fietsen naar de markt. Daar kopen ze mango’s.', 'Waar kopen ze mango’s?', ['op school', 'op het strand', 'op de markt'], 2, 'Zoek in de tekst: <b>naar de markt</b>.'))],
        check: [bk('In Willemstad staan gekleurde huizen. Veel huizen zijn geel of blauw.', 'Waar staan gekleurde huizen?', ['in Willemstad', 'in het bos', 'op de maan'], 0, 'Zoek in de tekst: <b>in Willemstad</b>.'), bk('Mila speelt met Tuf. Tuf kruipt langzaam.', 'Wie kruipt langzaam?', ['Mila', 'Tuf', 'Pip'], 1, 'Zoek in de tekst: <b>Tuf kruipt</b>.'), bk('De vogel zit op het dak. Hij zingt een liedje.', 'Wat doet de vogel?', ['hij zingt', 'hij slaapt', 'hij zwemt'], 0, 'Zoek in de tekst: <b>hij zingt een liedje</b>.')],
        extra: { film: [T('Maak de vraag klein: wie, wat of waar?', E('🔎')), T('Zoek in de tekst. Het staat erin!', E('📖'))], q: [bk('Pip woont op een eiland. Het eiland heet Curaçao.', 'Waar woont Pip?', ['op een eiland', 'in de stad'], 0, 'Zoek in de tekst: <b>op een eiland</b>.'), bk('Noa heeft een hond. De hond heet Max.', 'Wie heet Max?', ['de hond', 'Noa'], 0, 'Zoek in de tekst: <b>de hond heet Max</b>.'), G('boekjes', 'easy')] },
        zelf: { gen: 'taal/boekjes', diff: 'medium', n: 4 },
        pip: { vraag: 'Waar vraagt Waar naar?', opties: ['Een plek', 'Een naam', 'Een kleur'], goed: 0 } }),
      L('boekjes-3', 'Waarom? Zoek het omdat', 'Ik zoek het antwoord op een waarom-vraag.', {
        warm: [G('boekjes', 'easy'), G('boekjes', 'medium')],
        film: [T('Waarom vraagt naar een reden.', E('❓')),
          T('Noa draagt een pet, omdat de zon schijnt.', E('🧢 ☀️')),
          T('Zoek in de tekst: het woord omdat.', '<div class="booktext">Noa draagt een pet, <b>omdat</b> de zon schijnt.</div>'),
          T('Lees – Vraag – Zoek – Kies: omdat de zon schijnt!', E('☀️'), J('Waarom draagt Noa een pet?', ['De zon schijnt', 'Het regent'], 0))],
        samen: [ST('Lees de vraag', bk('Pip pakt zijn jas, omdat het regent.', 'Waarom pakt Pip zijn jas?', ['het regent', 'het is warm', 'hij gaat slapen'], 0, 'Zoek in de tekst: <b>omdat het regent</b>.', { 'het is warm': 'Kijk nog eens… Zoek in de tekst naar het woord omdat.' })),
          ST('Zoek in de tekst', bk('Mila rent naar de bus, omdat ze te laat is.', 'Waarom rent Mila?', ['ze is te laat', 'ze heeft zin', 'ze is moe'], 0, 'Zoek in de tekst: <b>omdat ze te laat is</b>.')),
          ST('Kies het antwoord', bk('Noa pakt een paraplu, omdat het regent.', 'Waarom pakt Noa een paraplu?', ['het is warm', 'het regent', 'ze is blij'], 1, 'Zoek in de tekst: <b>omdat het regent</b>.'))],
        check: [bk('Tuf zit in de schaduw, omdat het heet is.', 'Waarom zit Tuf in de schaduw?', ['het is heet', 'hij is moe', 'het regent'], 0, 'Zoek in de tekst: <b>omdat het heet is</b>.'), bk('Pip eet een ijsje, omdat het warm is.', 'Waarom eet Pip een ijsje?', ['het is koud', 'het is warm', 'hij heeft honger'], 1, 'Zoek in de tekst: <b>omdat het warm is</b>.'), G('boekjes', 'medium')],
        extra: { film: [T('Zoek eerst het woord omdat.', E('🔎')), T('Het stukje erna is het antwoord.', E('👉'))], q: [bk('Mila lacht, omdat de grap leuk is.', 'Waarom lacht Mila?', ['de grap is leuk', 'ze is boos'], 0, 'Zoek in de tekst: <b>omdat de grap leuk is</b>.'), bk('Pip doet een trui aan, omdat het koud is.', 'Waarom doet Pip een trui aan?', ['het is koud', 'het is warm'], 0, 'Zoek in de tekst: <b>omdat het koud is</b>.'), G('boekjes', 'easy')] },
        zelf: { gen: 'taal/boekjes', diff: 'hard', n: 4 },
        pip: { vraag: 'Welk woord helpt je bij een waarom-vraag?', opties: ['omdat', 'maar', 'en'], goed: 0 } })
    ],
    proef: { n: 8, gen: ['taal/boekjes'], mix: ['taal/woordlezen', 'taal/luister'], items: [bk('Pip heeft een schildpad. Hij heet Tuf. Tuf eet sla.', 'Wat eet Tuf?', ['sla', 'vis', 'brood'], 0, 'Zoek in de tekst: <b>Tuf eet sla</b>.'), bk('Noa en Pip fietsen naar de markt. Daar kopen ze mango’s.', 'Waar kopen ze mango’s?', ['op de markt', 'op school', 'op het strand'], 0, 'Zoek in de tekst: <b>naar de markt</b>.'), bk('Pip pakt zijn jas, omdat het regent.', 'Waarom pakt Pip zijn jas?', ['het regent', 'het is warm', 'hij gaat slapen'], 0, 'Zoek in de tekst: <b>omdat het regent</b>.'), bk('Mila gaat naar het strand. Ze bouwt een zandkasteel.', 'Wie bouwt een zandkasteel?', ['Mila', 'Pip', 'Tuf'], 0, 'Zoek in de tekst: <b>Ze bouwt een zandkasteel</b>, en ze is Mila.')] }
  });

  /* ====================== DICTEE: Zeg – Hak – Schrijf ====================== */
  const gat = (zin, opt, ans, hint, explain, fouten) => c(zin, opt, ans, hint, explain, fouten);
  const dcSpell = [
    gat('Op school zingen we in een k… .', ['eer', 'oor', 'eur'], 1, 'Zeg – Hak – Schrijf: k – oo – r.', 'K – oo – r: <b>koor</b>.'),
    gat('De bloemen hebben een lekkere g… .', ['eur', 'eer', 'oor'], 0, 'Zeg – Hak – Schrijf: g – eu – r.', 'G – eu – r: <b>geur</b>.'),
    gat('Er zijn v… vissen in de zee.', ['eer', 'eel', 'oor'], 1, 'Zeg – Hak – Schrijf: v – ee – l.', 'V – ee – l: <b>veel</b>.')
  ];
  registerLes('taal/dictee', {
    aanpak: { naam: 'De Hak-aanpak', ezel: 'Zeg – Hak – Schrijf', stappen: ['Zeg het woord', 'Hak in klanken', 'Schrijf elke klank'],
      voorbeeld: { som: '🐶 hond', regels: ['Zeg: hond', 'Hak: h – o – n – d (maak langer: honden)', 'Schrijf: hond ✓'] } },
    lessen: [
      L('dictee-1', 'Schrijf wat je hoort', 'Ik schrijf een woord zoals ik het hoor.', {
        warm: [G('dictee', 'easy'), G('letters', 'easy')],
        film: [T('Zeg het woord: hond.', E('🐶')),
          Wd('Hak het woord: h – o – n – d?', ['hon', 'd'], { 1: 'regel' }, { 1: 'd of t?' }, true),
          Wd('Maak het langer: hon – den. Je hoort de d.', ['hon', 'den'], { 1: 'regel' }, { 1: 'd' }),
          T('Zeg – Hak – Schrijf: hond!', E('🐶'), J('Schrijf je kat of kad?', ['kat', 'kad'], 0))],
        samen: [ST('Zeg het woord', gat('🍽️ Maak het langer: bor – den. Schrijf het woord.', ['bort', 'bord'], 1, 'Zeg – Hak – Schrijf. Maak het langer: borden.', 'Bor – den: je hoort de d, dus <b>bord</b>.', { bort: 'Bijna! Zeg – Hak – Schrijf, en maak het langer: borden. Daar hoor je de d.' })),
          ST('Hak in klanken', gat('🐴 Maak het langer: paar – den. Schrijf het woord.', ['paart', 'paard'], 1, 'Zeg – Hak – Schrijf. Maak het langer: paarden.', 'Paar – den: je hoort de d, dus <b>paard</b>.')),
          ST('Schrijf elke klank', gat('⛵ Maak het langer: bo – ten. Schrijf het woord.', ['bood', 'boot'], 1, 'Zeg – Hak – Schrijf. Maak het langer: boten.', 'Bo – ten: je hoort de t, dus <b>boot</b>.', { bood: 'Kijk nog eens… Maak het langer: boten. Hoor je een t?' }))],
        check: [gat('🐶 Maak het langer: hon – den. Schrijf het woord.', ['hond', 'hont'], 0, 'Zeg – Hak – Schrijf. Maak het langer: honden.', 'Hon – den: je hoort de d, dus <b>hond</b>.'), gat('🐱 Maak het langer: kat – ten. Schrijf het woord.', ['kad', 'kat'], 1, 'Zeg – Hak – Schrijf. Maak het langer: katten.', 'Kat – ten: je hoort de t, dus <b>kat</b>.'), gat('🍞 Maak het langer: bro – den. Schrijf het woord.', ['broot', 'brood'], 1, 'Zeg – Hak – Schrijf. Maak het langer: broden.', 'Bro – den: je hoort de d, dus <b>brood</b>.')],
        extra: { film: [T('Zeg het woord en maak het langer.', E('🔎')), Wd('Zeg – Hak – Schrijf: kat, katten.', ['kat', 'ten'], { 0: 'klank' })], q: [G('dictee', 'easy'), G('dictee', 'easy'), G('dictee', 'easy')] },
        zelf: [G('dictee', 'medium'), gat('🧸 Maak het langer: bed – den. Schrijf het woord.', ['bet', 'bed'], 1, 'Zeg – Hak – Schrijf. Maak het langer: bedden.', 'Bed – den: je hoort de d, dus <b>bed</b>.'), G('dictee', 'medium'), gat('🧦 Maak het langer: sok – ken. Schrijf het woord.', ['sok', 'sog'], 0, 'Zeg – Hak – Schrijf. Maak het langer: sokken.', 'Sok – ken: je hoort de k, dus <b>sok</b>.'), G('dictee', 'hard'), G('dictee', 'hard')],
        pip: { vraag: 'Hoe weet je of er een d of een t staat?', opties: ['Maak het woord langer', 'Raad maar', 'Kijk naar de kleur'], goed: 0 },
        trucs: ['S05'], verbinding: 'langer-dt' }),
      L('dictee-2', 'ng, nk en cht', 'Ik schrijf ng, nk en cht goed.', {
        warm: [G('dictee', 'easy'), G('dictee', 'medium')],
        film: [T('Zeg het woord: ring.', E('💍')),
          Wd('Hak: r – i – ng. Hoor je een k? Nee.', ['r', 'i', 'ng'], { 2: 'regel' }, { 2: 'ng' }, true),
          Wd('Hak: b – a – nk. Hoor je een k? Ja!', ['b', 'a', 'nk'], { 2: 'regel' }, { 2: 'nk' }),
          Wd('Zeg – Hak – Schrijf: nacht heeft cht.', ['na', 'cht'], { 1: 'regel' }, { 1: 'cht' }, false, J('Schrijf je nacht of nagt?', ['nacht', 'nagt'], 0))],
        samen: [ST('Zeg het woord', gat('💍 Hak het woord: r – i – ng. Schrijf het woord.', ['rink', 'ring', 'rinc'], 1, 'Zeg – Hak – Schrijf: je hoort geen k.', 'R – i – ng: geen k, dus <b>ring</b>.', { rink: 'Bijna! Zeg – Hak – Schrijf. Hoor je een k na de ng? Hier niet.' })),
          ST('Hak in klanken', gat('🪑 Ik zit op de … .', ['bang', 'bank', 'bangk'], 1, 'Zeg – Hak – Schrijf: ban-k. Hoor je een k? Dan nk.', 'Ba – nk: je hoort een k, dus <b>bank</b>.', { bang: 'Kijk nog eens… Hier hoor je ook een k: nk.' })),
          ST('Schrijf elke klank', gat('🌙 De … is donker.', ['nacht', 'nagt', 'nakt'], 0, 'Zeg – Hak – Schrijf: na – cht.', 'Na – cht: ch en dan t, dus <b>nacht</b>.', { nagt: 'Bijna! Je hoort ch en dan een t. Schrijf cht.' }))],
        check: [gat('☁️ In de … vliegen vogels.', ['lugt', 'lucht', 'luct'], 1, 'Zeg – Hak – Schrijf: luch-t.', 'Lu – cht: <b>lucht</b>.'), gat('🎤 Mila … een liedje.', ['zinkt', 'zingt', 'zinkd'], 1, 'Zeg – Hak – Schrijf: zing-t. Hoor je een k?', 'Zing – t: <b>zingt</b>.'), gat('🥤 Pip … een glas sap.', ['drinkt', 'dringt', 'drinkd'], 0, 'Zeg – Hak – Schrijf: drink-t. Hoor je een k?', 'Drink – t: je hoort een k, dus <b>drinkt</b>.')],
        extra: { film: [T('Hoor je na ng nog een k?', E('👂')), Wd('Zeg – Hak – Schrijf: ring, geen k.', ['ri', 'ng'], { 1: 'regel' }, { 1: 'ng' })], q: [gat('💡 Het … is aan.', ['licht', 'ligt', 'lickt'], 0, 'Zeg – Hak – Schrijf: lich-t.', 'Li – cht: <b>licht</b>.'), G('dictee', 'easy'), G('dictee', 'easy')] },
        zelf: [G('dictee', 'medium'), gat('🔔 Ik hoor een … .', ['ring', 'rink'], 0, 'Zeg – Hak – Schrijf.', 'Geen k: <b>ring</b>.'), G('dictee', 'medium'), gat('Het is acht uur. Hoe schrijf je acht?', ['acht', 'agt', 'akt'], 0, 'Zeg – Hak – Schrijf: ach-t.', 'A – cht: <b>acht</b>.'), G('dictee', 'hard'), G('dictee', 'hard')],
        pip: { vraag: 'Hoor je een k na de ng? Dan schrijf je …', opties: ['nk', 'ng'], goed: 0 }, trucs: ['S08'] }),
      L('dictee-3', 'Klanken met meer letters', 'Ik schrijf eer, oor, eur, eel, aai, ooi, oei, eeuw, ieuw.', {
        warm: [G('dictee', 'medium'), G('dictee', 'medium')],
        film: [T('Zeg het woord: leeuw.', E('🦁')),
          Wd('Hak: l – eeuw. Eén lange klank!', ['l', 'eeuw'], { 1: 'regel' }, { 1: 'eeuw' }, true),
          Wd('Ook aai, ooi en oei zijn één klank.', ['kr', 'aai'], { 1: 'regel' }, { 1: 'aai' }),
          T('Zeg – Hak – Schrijf: eer, oor, eur, eel!', E('🦁 🐦 👂'), J('Schrijf je leeuw of leeuv?', ['leeuw', 'leeuv'], 0))],
        samen: [ST('Zeg het woord', gat('De b… eet honing. 🐻', ['oor', 'eer', 'eur'], 1, 'Zeg – Hak – Schrijf: b – eer.', 'B – eer: <b>beer</b>.', { oor: 'Kijk nog eens… Zeg – Hak – Schrijf. Je hoort ee, dan r.' })),
          ST('Hak in klanken', gat('De kr… zit op het dak. 🐦', ['ooi', 'oei', 'aai'], 2, 'Zeg – Hak – Schrijf: kr – aai.', 'Kr – aai: <b>kraai</b>.')),
          ST('Schrijf elke klank', gat('De l… brult. 🦁', ['ieuw', 'eeuw', 'euw'], 1, 'Zeg – Hak – Schrijf: l – eeuw.', 'L – eeuw: <b>leeuw</b>.', { ieuw: 'Bijna! Bij leeuw hoor je ee. Schrijf eeuw.' }))],
        check: [gat('Wat een m… dag! 🌞', ['aai', 'ooi', 'oei'], 1, 'Zeg – Hak – Schrijf: m – ooi.', 'M – ooi: <b>mooi</b>.'), gat('Mila heeft een n… jas.', ['eeuw', 'ieuw', 'euw'], 1, 'Zeg – Hak – Schrijf: n – ieuw.', 'N – ieuw: <b>nieuw</b>. Dit is een weetwoord.'), gat('Pip gaat r…en in de boot. ⛵', ['aai', 'ooi', 'oei'], 2, 'Zeg – Hak – Schrijf: r – oei – en.', 'R – oei – en: <b>roeien</b>.')],
        extra: { film: [T('Pip hakt het woord in stukjes.', E('🪓')), Wd('Zeg – Hak – Schrijf: d – eur.', ['d', 'eur'], { 1: 'regel' }, { 1: 'eur' })], q: dcSpell },
        zelf: [dcSpell[0], G('dictee', 'medium'), dcSpell[1], gat('Mila zw…t naar Pip. 👋', ['ooi', 'aai', 'oei'], 1, 'Zeg – Hak – Schrijf: zw – aai – t.', 'Zw – aai – t: <b>zwaait</b>.'), dcSpell[2], G('dictee', 'hard')],
        pip: { vraag: 'Hoe schrijf je de brullende dieren? 🦁', opties: ['leeuw', 'leeuv', 'lieuw'], goed: 0 } })
    ],
    proef: { n: 8, gen: ['taal/dictee'], mix: ['taal/letters', 'taal/hop'], items: [gat('🐶 Maak het langer: hon – den. Schrijf het woord.', ['hond', 'hont'], 0, 'Zeg – Hak – Schrijf.', 'Hon – den: <b>hond</b>.'), gat('🪑 Ik zit op de … .', ['bank', 'bang'], 0, 'Zeg – Hak – Schrijf.', 'Je hoort een k: <b>bank</b>.'), gat('De l… brult. 🦁', ['eeuw', 'ieuw', 'euw'], 0, 'Zeg – Hak – Schrijf.', '<b>leeuw</b>.'), gat('De kr… zit op het dak. 🐦', ['aai', 'ooi', 'oei'], 0, 'Zeg – Hak – Schrijf.', '<b>kraai</b>.')] }
  });

  /* ====================== POORTTAAL: Zeg – Die of dat – Kies ====================== */
  const dh = (woord, ans, regel, extraTekst) => c(`Welk lidwoord past? … ${woord}${extraTekst || ''}`, ['de', 'het'], ans, `Zeg het woord en zeg: die of dat? Zeg: ${ans === 0 ? 'die' : 'dat'} ${woord}.`, `${ans === 0 ? 'Die' : 'Dat'} ${woord}: ${ans === 0 ? 'de' : 'het'} ${woord}. ${regel || ''}`.trim(),
    { [ans === 0 ? 'het' : 'de']: `Bijna! Zeg – Die of dat – Kies. Zeg: ${ans === 0 ? 'die' : 'dat'} ${woord}. Dan kies je ${ans === 0 ? 'de' : 'het'}.` });
  registerLes('taal/poorttaal', {
    aanpak: { naam: 'De Poort-aanpak', ezel: 'Zeg – Die of dat – Kies', stappen: ['Zeg het woord', 'Zeg: die of dat?', 'Kies de of het'],
      voorbeeld: { som: 'huis', regels: ['Zeg: huis', 'Dat huis, dus dat', 'Kies: het huis ✓'] } },
    lessen: [
      L('poorttaal-1', 'De of het bij dingen', 'Ik kies de of het bij één ding.', {
        warm: [G('poorttaal', 'easy'), G('woordlezen', 'easy')],
        film: [T('Bij elk woord hoort de of het.', E('🚪 🚪')),
          T('Zeg: huis. Dat huis. Dus het huis.', E('🏠')),
          T('Zeg: stoel. Die stoel. Dus de stoel.', E('🪑')),
          T('Zeg – Die of dat – Kies. Dat is de poort!', E('🚪'), J('Dat boek, dus …', ['het boek', 'de boek'], 0))],
        samen: [ST('Zeg het woord', dh('bord', 1, 'Dat bord, dus het.')),
          ST('Zeg: die of dat?', dh('stoel', 0, 'Die stoel, dus de.')),
          ST('Kies de of het', dh('huis', 1, 'Dat huis, dus het.'))],
        check: [dh('tafel', 0), dh('raam', 1), dh('bal', 0)],
        extra: { film: [T('Pip wijst naar een ding. Die of dat?', E('👉')), T('Zeg – Die of dat – Kies: dat raam, het raam.', E('🪟'))], q: [dh('ijs', 1), dh('fiets', 0), dh('brood', 1)] },
        zelf: { gen: 'taal/poorttaal', diff: 'medium', n: 6 },
        pip: { vraag: 'Welke stap kies je bij Zeg – Die of dat – Kies?', opties: ['Zeg: die of dat?', 'Gooi een dobbelsteen'], goed: 0 }, trucs: ['L07'] }),
      L('poorttaal-2', 'Kleine woordjes zijn het', 'Ik weet dat een woord op -je altijd het is.', {
        warm: [G('poorttaal', 'easy'), G('poorttaal', 'easy')],
        film: [T('Een klein ding krijgt vaak -je erachter.', E('🏠 ➡️ 🏡')),
          Wd('Huis wordt huisje. Het is klein.', ['huis', 'je'], { 0: 'stam', 1: 'regel' }, { 1: '-je' }),
          Wd('Op -je zeg je altijd: dat. Dus het.', ['huis', 'je'], { 0: 'stam', 1: 'regel' }, { 1: 'het' }),
          T('Klein is het. Dat is een eigen ezelsbrug!', E('🔎'), J('Het meisje of de meisje?', ['het meisje', 'de meisje'], 0))],
        samen: [ST('Zeg het woord', dh('huisje', 1, 'Een woord op -je is klein, dus het.')),
          ST('Zeg: die of dat?', dh('poppetje', 1, 'Dat poppetje, dus het.')),
          ST('Kies de of het', dh('boompje', 1, 'Dat boompje, dus het.'))],
        check: [dh('meisje', 1), dh('stoeltje', 1), dh('balletje', 1)],
        extra: { film: [T('Bal wordt balletje. Het blijft klein.', E('⚽ ➡️ 🏐')), T('Zeg – Die of dat – Kies: dat balletje.', E('🏐'))], q: [dh('kopje', 1), dh('hondje', 1), dh('bloemetje', 1)] },
        zelf: [dh('visje', 1), G('poorttaal', 'medium'), dh('kindje', 1), dh('tafeltje', 1), G('poorttaal', 'medium'), G('poorttaal', 'hard')],
        pip: { vraag: 'Welk lidwoord hoort bij een woord op -je?', opties: ['het', 'de'], goed: 0 } }),
      L('poorttaal-3', 'Meer dan één: altijd de', 'Ik weet: bij meer dan één zeg ik de.', {
        warm: [G('poorttaal', 'medium'), G('poorttaal', 'easy')],
        film: [T('Eén huis is het huis.', E('🏠')),
          T('Twee huizen? Zeg: die huizen. Dus de!', E('🏠 🏠')),
          T('Bij meer dan één is het altijd de.', E('🏠 🏠 🏠')),
          T('Zeg – Die of dat – Kies: die huizen!', E('🚪'), J('Het of de borden?', ['de borden', 'het borden'], 0))],
        samen: [ST('Zeg het woord', dh('huizen', 0, 'Meer dan één: altijd de.')),
          ST('Zeg: die of dat?', dh('boeken', 0, 'Meer dan één: altijd de.')),
          ST('Kies de of het', dh('borden', 0, 'Meer dan één: altijd de.'))],
        check: [dh('ballen', 0), dh('strand', 1, 'Dat strand, dus het.'), dh('kinderen', 0)],
        extra: { film: [T('Tel de dingen. Meer dan één?', E('🔢')), T('Zeg – Die of dat – Kies: de of het.', E('🚪'))], q: [dh('fietsen', 0), dh('eiland', 1), dh('schepen', 0)] },
        zelf: [G('poorttaal', 'medium'), dh('water', 1, 'Dat water, dus het.'), dh('bussen', 0), G('poorttaal', 'hard'), dh('paard', 1, 'Dat paard, dus het.'), G('poorttaal', 'hard')],
        pip: { vraag: 'Bij meer dan één kies je …', opties: ['de', 'het'], goed: 0 } })
    ],
    proef: { n: 8, gen: ['taal/poorttaal'], mix: ['taal/boekjes', 'taal/dictee'], items: [dh('huis', 1), dh('stoel', 0), dh('meisje', 1, 'Op -je is het altijd het.'), dh('boeken', 0, 'Meer dan één: altijd de.')] }
  });
}
