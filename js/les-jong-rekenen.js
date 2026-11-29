'use strict';
/* Leerschool-inhoud: jonge rekenonderwerpen (groep 1-5) + Toverlab + Eindtoets.
   Alle antwoorden worden berekend in de helpers. Eén vaste aanpak per onderwerp (aanpak.stappen), letterlijk hergebruikt in hints. */
{
  // ---------- helpers ----------
  const GE = (k, d) => ({ gen: 'rekenen/' + k, diff: d });
  const rij = (e, n, per = 5) => { let h = ''; for (let i = 0; i < n; i += per) h += `<div>${e.repeat(Math.min(per, n - i))}</div>`; return `<div class="emorows big">${h}</div>`; };
  const tk = html => ({ model: 'tekst', st: { html } });
  const SC = (say, m, jouw) => jouw ? { say, model: m.model, st: m.st, jouw } : { say, model: m.model, st: m.st };
  const J = (vraag, opties, goed) => ({ vraag, opties, goed });
  const P = (vraag, opties, goed) => ({ vraag, opties, goed });
  const dot = (v, c = 'a', label) => ({ v, label: label === undefined ? String(v) : label, c });
  const labs = (lo, hi) => { const s = hi - lo <= 10 ? 1 : hi - lo <= 25 ? 5 : 10; const a = []; for (let v = lo; v <= hi; v += s) a.push(v); return a; };
  const bg = (lo, hi, dots = [], hops = []) => ({ model: 'brug', st: { lo, hi, step: 1, labels: labs(lo, hi), dots, hops } });
  const win = (n, dots, hops, m = 4) => bg(Math.max(0, n - m), n + m, dots, hops);
  let rot = 0;
  const mx = (good, wrongs) => { const g = String(good), a = [g]; wrongs.forEach(w => { w = String(w); if (!a.includes(w)) a.push(w); }); const k = rot++ % a.length; const r = a.slice(k).concat(a.slice(0, k)); return { choices: r, answer: r.indexOf(g) }; };
  const clean = o => { Object.keys(o).forEach(k => o[k] === undefined && delete o[k]); return o; };
  const C = (text, good, wrongs, o = {}) => { const m = mx(good, wrongs); return clean({ kind: 'choice', text, choices: m.choices, answer: m.answer, big: true, hint: o.hint, explain: o.explain, fouten: o.fouten, beeld: o.beeld, trick: o.trick }); };
  const N = (text, answer, o = {}) => clean({ kind: 'num', text, answer, unit: o.unit, big: true, hint: o.hint, explain: o.explain, fouten: o.fouten, beeld: o.beeld, trick: o.trick });
  const S3 = (stappen, qs) => qs.map((q, i) => {
    q = Object.assign({}, q);
    if (i === 1 && q.hint) q.hint = q.hint.split(/(?<=[.?!])\s/)[0];
    if (i === 2) { q.hint = stappen.join(' – '); if (q.beeld && q.beeld.model === 'brug') delete q.beeld; }
    return { stap: ['Alle stappen, samen met Pip', 'Minder hulp: ' + stappen[0], 'Zelf: ' + stappen[stappen.length - 1]][i], q };
  });
  const kies = (a, i) => a[i % a.length];
  const EMO = ['🐢', '🐟', '🐚', '⭐', '🍎', '🥥', '🦀'];
  const rev = n => +String(n).split('').reverse().join('');
  const BIG = n => tk(`<b style="font-size:3.5em">${n}</b>`);

  // ================= TELLEN =================
  {
    const st = ['Wijs elk plaatje aan', 'Tel hardop mee', 'Zeg: zo veel!'];
    const hint = `${st[0]}. ${st[1]}.`;
    const tel = (n, i = 0, per = 5) => {
      const e = kies(EMO, i), fo = {};
      fo[n + 1] = `Bijna! Je telde er één te veel. ${st[0]}, elk plaatje één keer.`;
      if (n > 1) fo[n - 1] = `Kijk nog eens… Je telde er één te weinig. ${st[0]}.`;
      return C(`Hoeveel ${e} zie je?`, n, n > 1 ? [n + 1, n - 1] : [n + 1, n + 2], { beeld: tk(rij(e, n, per)), hint, explain: `${st[1]}: het zijn er ${n}. Zeg: zo veel! ${n}.`, fouten: fo });
    };
    registerLes('rekenen/tellen', {
      aanpak: { naam: 'De Wijs-Tel-Zeg-aanpak', ezel: 'Wijs – Tel – Zeg', stappen: st,
        voorbeeld: { som: '🐢🐢🐢🐢', regels: ['Wijs: elke 🐢 één keer', 'Tel: 1, 2, 3, 4', 'Zeg: 4 schildpadden!'] } },
      lessen: [
        { id: 'tellen-1', titel: 'Tellen tot 5', doel: 'Ik kan tot 5 tellen.',
          warm: [GE('tellen', 'easy'), GE('tellen', 'easy')],
          film: [SC('Kijk, drie schildpadden op het strand.', tk(rij('🐢', 3))),
            SC('Wijs elk plaatje aan. Eén voor één.', tk(rij('🐢', 3)), J('Hoeveel zijn het?', ['2', '3', '4'], 1)),
            SC('Tel hardop mee: 1, 2, 3.', bg(0, 5, [dot(1, 'a'), dot(2, 'a'), dot(3, 'ok')])),
            SC('Zeg: zo veel! Drie schildpadden.', tk(rij('🐢', 3) + '<b>3</b>'))],
          samen: S3([st[0], st[1], st[2]], [tel(2, 0), tel(4, 1), tel(5, 2)]),
          check: [tel(3, 3), tel(1, 4), tel(5, 5)],
          extra: { film: [SC('Eén ding: tel 1.', tk(rij('🐚', 1))), SC('Twee dingen: 1, 2.', tk(rij('🐚', 2)))], q: [tel(1, 2), tel(2, 3), tel(3, 4)] },
          zelf: { gen: 'rekenen/tellen', diff: 'easy', n: 6 },
          pip: P('Wat doe je eerst bij tellen?', ['Elk plaatje aanwijzen', 'Raden', 'Je ogen dicht'], 0), trucs: ['X06'] },
        { id: 'tellen-2', titel: 'Tellen tot 10', doel: 'Ik tel tot 10, in een rij van 5.',
          warm: [GE('tellen', 'easy'), tel(4, 6)],
          film: [SC('Veel appels! Eerst een rij van vijf.', tk(rij('🍎', 5))),
            SC('Nog drie erbij. Wijs ze aan.', tk(rij('🍎', 8)), J('Hoeveel in de tweede rij?', ['3', '5', '8'], 0)),
            SC('Tel hardop mee: vijf, zes, zeven, acht.', bg(0, 10, [dot(5, 'a'), dot(8, 'ok')], [{ from: 5, to: 8, label: '+3' }])),
            SC('Zeg: zo veel! Acht appels.', tk(rij('🍎', 8) + '<b>8</b>'))],
          samen: S3(st, [tel(6, 4), tel(8, 3), tel(10, 1)]),
          check: [tel(7, 0), tel(9, 5), tel(10, 2)],
          extra: { film: [SC('Een rij van vijf is al klaar.', tk(rij('⭐', 5))), SC('Nog twee: vijf, zes, zeven.', tk(rij('⭐', 7)))], q: [tel(6, 3), tel(7, 1), tel(8, 2)] },
          zelf: { gen: 'rekenen/tellen', diff: 'medium', n: 6 },
          pip: P('Hoe tel je snel 8 appels?', ['Rij van 5 en dan 3', 'Alles raden', 'Alleen kijken'], 0), trucs: ['X04'] },
        { id: 'tellen-3', titel: 'Tellen tot 20', doel: 'Ik tel groepjes van 5 en 10.',
          warm: [GE('tellen', 'medium'), tel(9, 2)],
          film: [SC('Veel schelpen! Maak rijen van vijf.', tk(rij('🐚', 12))),
            SC('Twee volle rijen is tien.', tk(rij('🐚', 10)), J('Hoeveel is twee rijen van 5?', ['10', '5', '7'], 0)),
            SC('Tien, en nog twee: elf, twaalf.', bg(0, 20, [dot(10, 'a'), dot(12, 'ok')], [{ from: 10, to: 12, label: '+2' }])),
            SC('Zeg: zo veel! Twaalf schelpen.', tk(rij('🐚', 12) + '<b>12</b>'))],
          samen: S3(st, [tel(12, 2), tel(15, 3), tel(17, 4)]),
          check: [tel(13, 0), tel(16, 1), tel(20, 5)],
          extra: { film: [SC('Tel eerst de rij van tien.', tk(rij('🍎', 10))), SC('Dan de rest: elf, twaalf, dertien.', tk(rij('🍎', 13)))], q: [tel(11, 4), tel(13, 5), tel(14, 6)] },
          zelf: { gen: 'rekenen/tellen', diff: 'hard', n: 6 },
          pip: P('Waarom maken we rijen van 5?', ['Dan tel je sneller', 'Dat mag niet anders', 'Voor de kleur'], 0), trucs: ['X04', 'X06'] }
      ],
      proef: { n: 8, gen: ['rekenen/tellen'], mix: ['rekenen/cijfers', 'rekenen/erna'], items: [tel(5, 1), tel(9, 4), tel(14, 2)] }
    });
  }

  // ================= CIJFERS =================
  {
    const U = ['nul', 'een', 'twee', 'drie', 'vier', 'vijf', 'zes', 'zeven', 'acht', 'negen', 'tien', 'elf', 'twaalf', 'dertien', 'veertien', 'vijftien', 'zestien', 'zeventien', 'achttien', 'negentien'];
    const TT = ['', '', 'twintig', 'dertig', 'veertig', 'vijftig', 'zestig', 'zeventig', 'tachtig', 'negentig'];
    const wd = n => n < 20 ? U[n] : n === 100 ? 'honderd' : n % 10 === 0 ? TT[n / 10] : U[n % 10] + (n % 10 === 2 || n % 10 === 3 ? 'ën' : 'en') + TT[Math.floor(n / 10)];
    const st = ['Zeg het woord hardop', 'Zoek het cijfer op de lijn', 'Schrijf het cijfer op'];
    const hint = `${st[0]}. ${st[1]}.`;
    const wr = n => { const w = []; const r = rev(n); if (r !== n && r > 0) w.push(r); w.push(n < 10 ? n + 10 : n < 20 ? n - 10 : n % 10 ? n % 10 : n - 10); w.push(n + 1); return [...new Set(w)].slice(0, 2); };
    const foR = n => { const fo = {}; const r = rev(n); if (r !== n && r > 0 && n >= 10) fo[r] = `Bijna! Je draaide de cijfers om. In ${wd(n)} hoor je de eenheid eerst, maar je schrijft het tiental eerst.`; return fo; };
    const cf = n => C(`Welk getal is <b>${wd(n)}</b>?`, n, wr(n), { beeld: win(n, [dot(n, 'ok')], [], n < 10 ? 5 : 3), hint, explain: `${st[0]}: ${wd(n)}. ${st[2]}: <b>${n}</b>.`, fouten: foR(n) });
    const sc = n => N(`Schrijf met cijfers: <b>${wd(n)}</b>`, n, { hint, explain: `${wd(n)} schrijf je als <b>${n}</b>.`, fouten: foR(n) });
    const zeg = n => { const w = [n < 10 ? n + 1 : rev(n) !== n ? rev(n) : n + 10, n < 20 ? n + 10 : n - 10].map(wd); return C(`Hoe zeg je <b>${n}</b>?`, wd(n), w, { hint: `${st[1]}. ${st[0]}.`, explain: `${n} zeg je als ${wd(n)}.` }); };
    registerLes('rekenen/cijfers', {
      aanpak: { naam: 'De Zeg-Zoek-Schrijf-aanpak', ezel: 'Zeg – Zoek – Schrijf', stappen: st,
        voorbeeld: { som: 'zeven', regels: ['Zeg: zeven', 'Zoek: 7 op de lijn', 'Schrijf: 7'] } },
      lessen: [
        { id: 'cijfers-1', titel: 'Cijfers 0 tot 10', doel: 'Ik schrijf de cijfers tot 10.',
          warm: [GE('cijfers', 'easy'), GE('cijfers', 'easy')],
          film: [SC('Zeg het woord: vier.', bg(0, 10, [])), SC('Zoek het cijfer op de lijn.', bg(0, 10, [dot(4, 'ok')]), J('Welk cijfer is vier?', ['4', '6', '14'], 0)),
            SC('Schrijf het cijfer op: 4.', BIG(4)), SC('Zeg: negen. Zoek 9. Schrijf 9.', bg(0, 10, [dot(9, 'ok')]))],
          samen: S3(st, [cf(3), cf(8), sc(6)]),
          check: [cf(5), cf(9), sc(2)],
          extra: { film: [SC('Tel van nul tot vijf.', bg(0, 5, [dot(5, 'ok')])), SC('Vijf schrijf je als 5.', BIG(5))], q: [cf(1), cf(2), cf(4)] },
          zelf: { gen: 'rekenen/cijfers', diff: 'easy', n: 6 },
          pip: P('Wat doe je eerst?', ['Het woord hardop zeggen', 'Het cijfer schrijven', 'Raden'], 0), trucs: ['X04'] },
        { id: 'cijfers-2', titel: 'Cijfers 11 tot 20', doel: 'Ik schrijf de getallen tot 20.',
          warm: [cf(7), GE('cijfers', 'medium')],
          film: [SC('Zeg: dertien. Je hoort eerst drie.', bg(10, 20, [])), SC('Zoek 13 op de lijn.', bg(10, 20, [dot(13, 'ok')])),
            SC('Schrijf eerst de 1 van tien.', BIG(1)), SC('Dan de 3: dertien is 13.', BIG(13), J('Welk cijfer staat voorop?', ['1', '3'], 0))],
          samen: S3(st, [cf(12), cf(15), sc(17)]),
          check: [cf(14), cf(19), sc(16)],
          extra: { film: [SC('Tien is 1 tien en 0 eenheden.', BIG(10)), SC('Elf, twaalf, dertien… tel verder.', bg(10, 20, [dot(11), dot(12), dot(13, 'ok')]))], q: [cf(11), cf(12), cf(13)] },
          zelf: { gen: 'rekenen/cijfers', diff: 'medium', n: 6 },
          pip: P('Bij dertien: welk cijfer schrijf je eerst?', ['De 1 van tien', 'De 3'], 0), trucs: ['X06'] },
        { id: 'cijfers-3', titel: 'Getallen tot 100', doel: 'Ik schrijf getallen tot 100.',
          warm: [cf(18), GE('cijfers', 'hard')],
          film: [SC('Twintig, dertig, veertig: tientallen.', { model: 'brug', st: { lo: 0, hi: 100, step: 10, labels: labs(0, 100), dots: [dot(20), dot(30), dot(40, 'ok')], hops: [] } }),
            SC('Zeg: zevenentwintig. Je hoort zeven eerst.', tk('<b style="font-size:2em">zeven-en-twintig</b>')),
            SC('Zoek eerst twintig, dan zeven erbij.', bg(20, 30, [dot(20), dot(27, 'ok')], [{ from: 20, to: 27, label: '+7' }])),
            SC('Schrijf het tiental eerst: 27.', { model: 'plaats', st: { getal: '27', uit: true } }, J('Hoeveel tientallen?', ['2', '7'], 0))],
          samen: S3(st, [cf(24), cf(37), sc(52)]),
          check: [cf(45), cf(68), sc(73)],
          extra: { film: [SC('Twintig is 2 tientallen.', { model: 'plaats', st: { getal: '20', uit: true } }), SC('Tel er zeven bij: 27.', bg(20, 30, [dot(27, 'ok')]))], q: [cf(21), cf(30), sc(23)] },
          zelf: { gen: 'rekenen/cijfers', diff: 'hard', n: 6 },
          pip: P('Hoe schrijf je zevenentwintig?', ['27', '72', '727'], 0), trucs: ['G24'] }
      ],
      proef: { n: 8, gen: ['rekenen/cijfers'], mix: ['rekenen/tellen', 'rekenen/erna'], items: [cf(6), cf(16), zeg(14), sc(35)] }
    });
  }

  // ================= ERNA =================
  {
    const st = ['Zoek het getal op de lijn', 'Eén stap naar rechts: erna', 'Eén stap naar links: ervoor'];
    const na = n => N(`Welk getal komt <b>na</b> ${n}?`, n + 1, { beeld: win(n, [dot(n, 'a'), dot(n + 1, 'ok', '?')], [{ from: n, to: n + 1, label: '+1' }]), hint: `${st[0]}. ${st[1]}.`,
      explain: n % 10 === 9 ? `${st[1]}: na ${n} begint een nieuw tiental: <b>${n + 1}</b>.` : `${st[1]}: na ${n} komt <b>${n + 1}</b>.`,
      fouten: { [n - 1]: 'Bijna! Dat is het getal ervoor. Eén stap naar rechts is erna.', [n + 2]: 'Kijk nog eens… Doe maar één stap naar rechts.' } });
    const voor = n => N(`Welk getal komt <b>voor</b> ${n}?`, n - 1, { beeld: win(n, [dot(n, 'a'), dot(n - 1, 'ok', '?')], [{ from: n, to: n - 1, label: '−1' }]), hint: `${st[0]}. ${st[2]}.`,
      explain: n % 10 === 0 ? `${st[2]}: voor ${n} komt het tiental ervoor: <b>${n - 1}</b>.` : `${st[2]}: voor ${n} komt <b>${n - 1}</b>.`,
      fouten: { [n + 1]: 'Bijna! Dat is het getal erna. Eén stap naar links is ervoor.', [n - 2]: 'Kijk nog eens… Doe maar één stap naar links.' } });
    const tus = n => N(`Welk getal zit <b>tussen</b> ${n} en ${n + 2}?`, n + 1, { beeld: win(n + 1, [dot(n), dot(n + 2), dot(n + 1, 'ok', '?')], []), hint: `${st[0]}. ${st[1]} vanaf ${n}.`, explain: `Vanaf ${n} één stap naar rechts: <b>${n + 1}</b>.`, fouten: { [n]: 'Bijna! Dat is het eerste getal zelf.', [n + 2]: 'Bijna! Dat is het laatste getal zelf.' } });
    registerLes('rekenen/erna', {
      aanpak: { naam: 'De Rechts-Links-aanpak', ezel: 'Rechts is erna, links is ervoor', stappen: st,
        voorbeeld: { som: 'Wat komt na 6?', regels: ['Zoek: 6 op de lijn', 'Eén stap naar rechts: 7', 'Erna komt 7'] } },
      lessen: [
        { id: 'erna-1', titel: 'Erna en ervoor tot 10', doel: 'Ik weet wat na en voor komt.',
          warm: [GE('erna', 'easy'), GE('erna', 'easy')],
          film: [SC('Een rij getallen, zoals een trap.', bg(0, 10, [])), SC('Zoek de 6 op de lijn.', bg(0, 10, [dot(6)])),
            SC('Eén stap naar rechts: erna. Zeven!', bg(0, 10, [dot(6), dot(7, 'ok')], [{ from: 6, to: 7, label: '+1' }]), J('Wat komt na 6?', ['5', '7'], 1)),
            SC('Eén stap naar links: ervoor. Vijf!', bg(0, 10, [dot(6), dot(5, 'ok')], [{ from: 6, to: 5, label: '−1' }]))],
          samen: S3(st, [na(3), voor(8), na(9)]),
          check: [na(4), voor(5), na(7)],
          extra: { film: [SC('Tel mee: 1, 2, 3.', bg(0, 5, [dot(1), dot(2), dot(3, 'ok')])), SC('Na 3 komt 4.', bg(0, 5, [dot(3), dot(4, 'ok')]))], q: [na(1), na(2), voor(3)] },
          zelf: { gen: 'rekenen/erna', diff: 'easy', n: 6 },
          pip: P('Welke kant op is erna?', ['Naar rechts', 'Naar links'], 0), trucs: ['G25'] },
        { id: 'erna-2', titel: 'Erna en ervoor tot 20', doel: 'Ik kijk goed bij het volgende tiental.',
          warm: [na(8), voor(6)],
          film: [SC('Zoek de 19 op de lijn.', bg(14, 24, [dot(19)])), SC('Eén stap naar rechts. Twintig!', bg(14, 24, [dot(19), dot(20, 'ok')], [{ from: 19, to: 20, label: '+1' }]), J('Wat komt na 19?', ['110', '20'], 1)),
            SC('Zoek de 10. Eén stap naar links.', bg(5, 15, [dot(10), dot(9, 'ok')], [{ from: 10, to: 9, label: '−1' }])), SC('Voor tien komt negen.', bg(5, 15, [dot(9, 'ok')]))],
          samen: S3(st, [na(14), voor(11), na(19)]),
          check: [na(17), voor(20), na(12)],
          extra: { film: [SC('Tel mee: 18, 19, 20.', bg(16, 22, [dot(18), dot(19), dot(20, 'ok')])), SC('Na 19 begint een nieuw tiental.', bg(16, 22, [dot(19), dot(20, 'ok')]))], q: [na(15), voor(13), na(18)] },
          zelf: { gen: 'rekenen/erna', diff: 'medium', n: 6 },
          pip: P('Wat komt na 19?', ['20', '110', '18'], 0), trucs: ['G25'] },
        { id: 'erna-3', titel: 'Erna, ervoor en ertussen', doel: 'Ik vind buurgetallen tot 100.',
          warm: [na(29), voor(40)],
          film: [SC('Zoek de 39 op de lijn.', bg(34, 44, [dot(39)])), SC('Eén stap naar rechts: veertig.', bg(34, 44, [dot(39), dot(40, 'ok')], [{ from: 39, to: 40, label: '+1' }]), J('Wat komt na 39?', ['40', '310'], 0)),
            SC('Tussen 47 en 49 zit de 48.', bg(44, 52, [dot(47), dot(49), dot(48, 'ok', '?')])), SC('Na 99 komt honderd.', bg(95, 100, [dot(99), dot(100, 'ok')]))],
          samen: S3(st, [na(59), voor(70), tus(47)]),
          check: [na(79), voor(100), tus(63)],
          extra: { film: [SC('Tel mee: 38, 39, 40.', bg(36, 42, [dot(38), dot(39), dot(40, 'ok')])), SC('Eén stap naar rechts.', bg(36, 42, [dot(39), dot(40, 'ok')]))], q: [na(49), voor(60), tus(18)] },
          zelf: { gen: 'rekenen/erna', diff: 'hard', n: 6 },
          pip: P('Wat komt voor 40?', ['39', '30', '41'], 0), trucs: ['G25'] }
      ],
      proef: { n: 8, gen: ['rekenen/erna'], mix: ['rekenen/cijfers', 'rekenen/groterkleiner'], items: [na(9), voor(15), tus(32), na(99)] }
    });
  }

  // ================= GROTERKLEINER =================
  {
    const st = ['Zet ze op de getallenlijn', 'Verder rechts is groter', 'Zeg: groter of kleiner'];
    const lijn = (a, b) => bg(Math.max(0, Math.min(a, b) - 2), Math.max(a, b) + 2, [dot(Math.min(a, b), 'a'), dot(Math.max(a, b), 'b')]);
    const gr = (a, b, groter = true) => {
      const hi = Math.max(a, b), lo = Math.min(a, b), good = groter ? hi : lo, bad = groter ? lo : hi;
      return C(`Welk getal is <b>${groter ? 'groter' : 'kleiner'}</b>: ${a} of ${b}?`, good, [bad], { beeld: lijn(a, b), hint: `${st[0]}. ${st[1]}.`,
        explain: `${st[1]}: ${hi} staat verder rechts. ${hi} is groter, ${lo} is kleiner.`,
        fouten: { [bad]: groter ? `Bijna! ${bad} staat verder links, dus kleiner. ${st[1]}.` : `Bijna! ${bad} staat verder rechts, dus groter. ${st[1]}.` } });
    };
    const tek = (a, b) => { const g = a > b ? '>' : a < b ? '<' : '='; return C(`Welk teken past? <b>${a} … ${b}</b>`, g, ['>', '<', '='].filter(x => x !== g),
      { beeld: lijn(a, b), hint: `${st[0]}. De krokodil eet het grootste getal.`, explain: g === '=' ? `${a} en ${b} staan op dezelfde plek: gelijk.` : `${st[1]}: de krokodil eet het grootste getal, dus ${a} ${g} ${b}.`,
        fouten: { [g === '>' ? '<' : '>']: 'Bijna! De mond van de krokodil staat open naar het grootste getal.' } }); };
    registerLes('rekenen/groterkleiner', {
      aanpak: { naam: 'De Rechts-is-groter-aanpak', ezel: 'Rechts is groter. De krokodil eet de grootste!', stappen: st,
        voorbeeld: { som: '4 en 7', regels: ['Zet ze op de getallenlijn', '7 staat verder rechts', '7 is groter, 4 is kleiner'] } },
      lessen: [
        { id: 'groterkleiner-1', titel: 'Groter en kleiner tot 10', doel: 'Ik zie welk getal groter is.',
          warm: [GE('groterkleiner', 'easy'), GE('erna', 'easy')],
          film: [SC('Twee getallen: vier en zeven.', bg(0, 10, [dot(4, 'a'), dot(7, 'b')])),
            SC('Verder rechts is groter. Dat is zeven.', bg(0, 10, [dot(4, 'a'), dot(7, 'ok')]), J('Welk getal is groter?', ['4', '7'], 1)),
            SC('Vier staat links. Vier is kleiner.', bg(0, 10, [dot(4, 'ok'), dot(7, 'b')])),
            SC('Stapel de blokjes: de hoge is groter.', { model: 'blokken', st: { stapels: [4, 7], gelijk: false } })],
          samen: S3(st, [gr(3, 8), gr(9, 5, false), gr(2, 6)]),
          check: [gr(7, 4), gr(1, 9, false), gr(5, 10)],
          extra: { film: [SC('Twee stapels: één en drie.', { model: 'blokken', st: { stapels: [1, 3], gelijk: false } }), SC('Drie is hoger, dus groter.', bg(0, 5, [dot(1), dot(3, 'ok')]))], q: [gr(1, 2), gr(2, 5), gr(4, 3, false)] },
          zelf: { gen: 'rekenen/groterkleiner', diff: 'easy', n: 6 },
          pip: P('Welk getal is groter?', ['Het getal verder rechts', 'Het getal verder links'], 0), trucs: ['G27'] },
        { id: 'groterkleiner-2', titel: 'Groter en kleiner tot 100', doel: 'Ik kijk eerst naar de tientallen.',
          warm: [gr(8, 3), GE('groterkleiner', 'medium')],
          film: [SC('Twee getallen: 38 en 83.', bg(30, 90, [dot(38, 'a'), dot(83, 'b')])),
            SC('Kijk eerst naar de tientallen. Drie of acht?', { model: 'plaats', st: { getal: '83', uit: true } }, J('Welk tiental is groter?', ['3', '8'], 1)),
            SC('Acht tientallen is meer. 83 is groter.', bg(30, 90, [dot(38, 'a'), dot(83, 'ok')])),
            SC('Zelfde cijfers, andere plek, ander getal.', tk('<b style="font-size:2.5em">38 ≠ 83</b>'))],
          samen: S3(st, [gr(24, 73), gr(61, 16, false), gr(45, 49)]),
          check: [gr(52, 25), gr(90, 19, false), gr(67, 76)],
          extra: { film: [SC('Tien is meer dan negen.', bg(5, 15, [dot(9), dot(10, 'ok')])), SC('Twee tientallen is meer dan één.', bg(0, 30, [dot(19), dot(21, 'ok')]))], q: [gr(12, 21), gr(15, 9), gr(30, 13, false)] },
          zelf: { gen: 'rekenen/groterkleiner', diff: 'medium', n: 6 },
          pip: P('Waar kijk je eerst naar bij 38 en 83?', ['De tientallen', 'De eenheden'], 0), trucs: ['G27'] },
        { id: 'groterkleiner-3', titel: 'De krokodil: > en <', doel: 'Ik gebruik de tekens groter, kleiner, gelijk.',
          warm: [gr(14, 41), GE('groterkleiner', 'hard')],
          film: [SC('Een krokodil eet altijd het grootste.', tk('<div style="font-size:3em">🐊 &gt; 🐟</div>')),
            SC('Zijn mond staat open naar de grootste.', tk('<div style="font-size:2.5em">9 &gt; 4</div>'), J('Waar wijst de open mond heen?', ['Naar 9', 'Naar 4'], 0)),
            SC('Naar de kleinste wijst de punt.', tk('<div style="font-size:2.5em">4 &lt; 9</div>')),
            SC('Even groot? Dan zet je een is-gelijk-teken.', tk('<div style="font-size:2.5em">6 = 6</div>'))],
          samen: S3(st, [tek(8, 5), tek(3, 9), tek(7, 7)]),
          check: [tek(12, 21), tek(50, 15), tek(33, 33)],
          extra: { film: [SC('Eerst op de lijn: wie staat rechts?', bg(0, 10, [dot(2), dot(6, 'ok')])), SC('Zes is groter: 6 > 2.', tk('<div style="font-size:2.5em">6 &gt; 2</div>'))], q: [tek(5, 2), tek(1, 4), tek(8, 8)] },
          zelf: [GE('groterkleiner', 'hard'), tek(18, 81), tek(46, 64), tek(70, 17), tek(29, 29), gr(35, 53, false)],
          pip: P('Naar welk getal wijst de open mond?', ['Het grootste', 'Het kleinste'], 0), trucs: ['G27'] }
      ],
      proef: { n: 8, gen: ['rekenen/groterkleiner'], mix: ['rekenen/erna', 'rekenen/volgorde'], items: [gr(6, 9), tek(14, 41), gr(72, 27, false)] }
    });
  }

  // ================= MEERMINDER =================
  {
    const st = ['Tel links', 'Tel rechts', 'Zeg: meer, minder of evenveel'];
    const tw = (e, a, b) => tk(`<div class="twobox"><div class="box2">${rij(e, a)}</div><div class="box2">${rij(e, b)}</div></div>`);
    const mm = (a, b, i = 0, meer = true) => {
      const e = kies(['🍌', '🍎', '🐚', '🐟', '🥥'], i);
      const good = a === b ? 'Evenveel' : (a > b) === meer ? 'Links' : 'Rechts';
      const o = ['Links', 'Rechts', 'Evenveel'].filter(x => x !== good), fo = {};
      o.forEach(x => fo[x] = 'Kijk nog eens… Tel links en tel rechts. Welke kant heeft er ' + (meer ? 'meer' : 'minder') + '?');
      return C(`Waar zijn er <b>${meer ? 'meer' : 'minder'}</b>?`, good, o, { beeld: tw(e, a, b), hint: `${st[0]}. ${st[1]}. Zeg dan.`, explain: `Links ${a}, rechts ${b}. ${a === b ? 'Evenveel!' : `Er zijn ${meer ? 'meer' : 'minder'} ${good === 'Links' ? 'links' : 'rechts'}.`}`, fouten: fo });
    };
    const vs = (a, b, i = 0) => N(`Hoeveel <b>meer</b> zijn er rechts dan links?`, b - a, { beeld: tw(kies(['🍌', '🍎', '🐚', '🐟'], i), a, b), hint: `${st[0]}. ${st[1]}. Hoeveel zit ertussen?`,
      explain: `Links ${a}, rechts ${b}. ${b} − ${a} = <b>${b - a}</b> meer.`, fouten: { [a + b]: 'Bijna! Je telde alles bij elkaar. Zoek hoeveel er extra zijn.', [b]: 'Kijk nog eens… Dat is alles rechts. Hoeveel meer dan links?' } });
    const ev = (a, b, i = 0) => N(`Links ${a}, rechts ${b}. Hoeveel moet er <b>links erbij</b> voor evenveel?`, b - a, { beeld: tw(kies(['🥥', '🍌', '🐚'], i), a, b), hint: `${st[0]}. ${st[1]}. Hoeveel ontbreekt links?`,
      explain: `${a} + ${b - a} = ${b}. Dus <b>${b - a}</b> erbij.`, fouten: { [b]: 'Bijna! Dat is het getal rechts. Hoeveel moet er erbij?' } });
    registerLes('rekenen/meerminder', {
      aanpak: { naam: 'De Links-Rechts-aanpak', ezel: 'Links tellen, rechts tellen, dan zeggen', stappen: st,
        voorbeeld: { som: '🍌🍌🍌 en 🍌🍌🍌🍌🍌', regels: ['Tel links: 3', 'Tel rechts: 5', 'Zeg: rechts meer, links minder'] } },
      lessen: [
        { id: 'meerminder-1', titel: 'Meer en minder', doel: 'Ik zie waar meer of minder is.',
          warm: [GE('meerminder', 'easy'), GE('tellen', 'easy')],
          film: [SC('Twee manden met bananen.', tw('🍌', 3, 5)), SC('Tel links: drie. Tel rechts: vijf.', { model: 'blokken', st: { stapels: [3, 5], gelijk: false } }, J('Waar zijn er meer?', ['Links', 'Rechts'], 1)),
            SC('Rechts meer, links minder.', tw('🍌', 3, 5)), SC('Even hoog? Dan is het evenveel.', { model: 'blokken', st: { stapels: [4, 4], gelijk: true } })],
          samen: S3(st, [mm(2, 4), mm(5, 3, 1), mm(4, 4, 2)]),
          check: [mm(1, 3, 3), mm(5, 2, 4, false), mm(3, 3)],
          extra: { film: [SC('Eén appel en drie appels.', tw('🍎', 1, 3)), SC('Rechts is meer.', { model: 'blokken', st: { stapels: [1, 3], gelijk: false } })], q: [mm(1, 2), mm(3, 1, 2), mm(2, 2, 3)] },
          zelf: { gen: 'rekenen/meerminder', diff: 'easy', n: 6 },
          pip: P('Wat doe je eerst?', ['Links en rechts tellen', 'Gokken', 'Alleen links kijken'], 0), trucs: ['X04'] },
        { id: 'meerminder-2', titel: 'Hoeveel meer?', doel: 'Ik zeg hoeveel meer er is.',
          warm: [mm(6, 4), GE('meerminder', 'medium')],
          film: [SC('Links vier, rechts zeven.', tw('🐚', 4, 7)), SC('Leg ze naast elkaar. Drie blijven over.', { model: 'blokken', st: { stapels: [4, 7], gelijk: false } }, J('Hoeveel meer is rechts?', ['3', '7'], 0)),
            SC('Vier plus drie is zeven.', bg(0, 10, [dot(4), dot(7, 'ok')], [{ from: 4, to: 7, label: '+3' }])), SC('Dus: drie meer rechts.', tw('🐚', 4, 7))],
          samen: S3(st, [vs(2, 5), vs(4, 9, 1), vs(6, 7, 2)]),
          check: [vs(3, 8, 3), vs(5, 6), vs(1, 9, 1)],
          extra: { film: [SC('Twee en vijf. Hoeveel zit ertussen?', bg(0, 6, [dot(2), dot(5, 'ok')], [{ from: 2, to: 5, label: '+3' }])), SC('Het verschil is drie.', tw('🍎', 2, 5))], q: [vs(1, 3), vs(2, 6, 2), vs(3, 4)] },
          zelf: [GE('meerminder', 'medium'), vs(3, 7), vs(5, 9, 1), vs(2, 8, 2), mm(7, 4, 3), mm(2, 6, 0, false)],
          pip: P('Hoe vind je hoeveel meer?', ['Tel hoeveel erbij moet', 'Tel alles op'], 0), trucs: ['G09'] },
        { id: 'meerminder-3', titel: 'Evenveel maken', doel: 'Ik maak twee kanten even groot.',
          warm: [ev(3, 5), GE('meerminder', 'medium')],
          film: [SC('Links acht, rechts vijf.', tw('🥥', 8, 5)), SC('Hoeveel moet er rechts bij?', { model: 'blokken', st: { stapels: [8, 5], gelijk: false } }, J('Hoeveel erbij rechts?', ['3', '8'], 0)),
            SC('Vijf plus drie is acht. Evenveel!', { model: 'blokken', st: { stapels: [8, 8], gelijk: true } }), SC('Nu staat het gelijk.', tw('🥥', 8, 8))],
          samen: S3(st, [ev(4, 7), ev(5, 9, 1), ev(7, 12, 2)]),
          check: [ev(6, 8, 1), ev(9, 14, 2), vs(8, 11)],
          extra: { film: [SC('Links twee, rechts vier.', tw('🐚', 2, 4)), SC('Links twee erbij: evenveel.', tw('🐚', 4, 4))], q: [ev(1, 3), ev(2, 5, 1), ev(3, 6, 2)] },
          zelf: { gen: 'rekenen/meerminder', diff: 'hard', n: 6 },
          pip: P('Links 6, rechts 9. Hoeveel erbij links?', ['3', '9', '15'], 0), trucs: ['G09'] }
      ],
      proef: { n: 8, gen: ['rekenen/meerminder'], mix: ['rekenen/groterkleiner', 'rekenen/tot20'], items: [mm(3, 6), mm(7, 7), vs(4, 7), ev(5, 8)] }
    });
  }

  // ================= PATROON =================
  {
    const st = ['Zeg het patroon hardop', 'Zoek het stukje dat terugkomt', 'Ga door met dat stukje'];
    const EX = ['🟣', '🍎', '🐢'];
    const patHtml = seq => `<div class="patrow">${seq.map(x => `<span>${x}</span>`).join('')}<span class="patq">?</span></div>`;
    const pat = (unit, reps, extra = 0) => {
      let seq = []; for (let r = 0; r < reps; r++) seq = seq.concat(unit); seq = seq.concat(unit.slice(0, extra));
      const next = unit[seq.length % unit.length], uniq = [...new Set(unit)];
      const wrongs = uniq.filter(x => x !== next).concat(EX.filter(x => !uniq.includes(x))).slice(0, 2);
      const fo = {}; wrongs.forEach(w => fo[w] = uniq.includes(w) ? 'Bijna! Dat hoort wel bij het patroon, maar nu is een ander plaatje aan de beurt.' : `Kijk nog eens… ${st[0]}. ${st[1]}?`);
      return C('Wat komt er <b>daarna</b>?', next, wrongs, { beeld: tk(patHtml(seq)), hint: `${st[0]}. ${st[1]}.`, explain: `Het stukje ${unit.join('')} komt steeds terug. ${st[2]}: <b>${next}</b>.`, fouten: fo });
    };
    const gp = (start, step, len = 5) => {
      const seq = []; for (let i = 0; i < len; i++) seq.push(start + i * step);
      const last = seq[len - 1], ans = last + step, fo = {};
      if (Math.abs(step) !== 1) { fo[last + 1] = `Bijna! De sprong is steeds ${Math.abs(step)}, niet 1.`; fo[last + step * 2] = 'Kijk nog eens… Maar één sprong verder.'; }
      else fo[last + 2] = 'Kijk nog eens… Maar één sprong verder.';
      const lo = Math.max(0, Math.min(...seq, ans) - 1), hi = Math.max(...seq, ans) + 1;
      const hops = seq.slice(1).map((v, i) => ({ from: seq[i], to: v, label: (step > 0 ? '+' : '−') + Math.abs(step) }));
      return N(`Het patroon: <b>${seq.join(', ')}, ?</b>`, ans, { beeld: bg(lo, hi, seq.map(v => dot(v)), hops), hint: `${st[0]}. ${st[1]}: hoe groot is de sprong?`,
        explain: `De sprong is steeds ${step > 0 ? '+' : '−'}${Math.abs(step)}. ${st[2]}: ${last} ${step > 0 ? '+' : '−'} ${Math.abs(step)} = <b>${ans}</b>.`, fouten: fo });
    };
    registerLes('rekenen/patroon', {
      aanpak: { naam: 'De Klap-Stamp-aanpak', ezel: 'Klap – stamp, klap – stamp!', stappen: st,
        voorbeeld: { som: '🟢🔵🟢🔵🟢 ?', regels: ['Zeg: groen, blauw, groen, blauw, groen', 'Stukje: groen – blauw', 'Ga door: nu komt 🔵'] } },
      lessen: [
        { id: 'patroon-1', titel: 'Patronen met twee', doel: 'Ik maak een patroon van twee af.',
          warm: [GE('patroon', 'easy'), GE('patroon', 'easy')],
          film: [SC('Kijk: groen, blauw, groen, blauw.', tk(patHtml(['🟢', '🔵', '🟢', '🔵']))), SC('Zeg het patroon hardop. Klap, stamp!', tk(patHtml(['🟢', '🔵', '🟢', '🔵', '🟢']))),
            SC('Het stukje groen-blauw komt terug.', tk('<div style="font-size:3em">🟢🔵 | 🟢🔵 | 🟢</div>'), J('Wat komt er nu?', ['🟢', '🔵'], 1)), SC('Ga door: blauw!', tk(patHtml(['🟢', '🔵', '🟢', '🔵', '🟢', '🔵']).replace('?', '✔')))],
          samen: S3(st, [pat(['🟢', '🔵'], 2, 1), pat(['🐟', '🐚'], 3), pat(['🌺', '🟡'], 2, 1)]),
          check: [pat(['🍎', '🐢'], 2, 1), pat(['⭐', '🌙'], 3), pat(['🔴', '🟡'], 3, 1)],
          extra: { film: [SC('Twee plaatjes, steeds hetzelfde.', tk(patHtml(['🍎', '🐢', '🍎']))), SC('Klap, stamp, klap, stamp.', tk(patHtml(['🍎', '🐢', '🍎', '🐢'])))], q: [pat(['🍎', '🐢'], 1, 1), pat(['⭐', '🌙'], 2), pat(['🟢', '🔵'], 1, 1)] },
          zelf: { gen: 'rekenen/patroon', diff: 'easy', n: 6 },
          pip: P('Wat zoek je in een patroon?', ['Het stukje dat terugkomt', 'Het mooiste plaatje'], 0), trucs: ['X04'] },
        { id: 'patroon-2', titel: 'Patronen met drie', doel: 'Ik maak langere patronen af.',
          warm: [pat(['🌺', '🌺', '⭐'], 2), GE('patroon', 'medium')],
          film: [SC('Twee bloemen, één ster. Steeds weer.', tk(patHtml(['🌺', '🌺', '⭐', '🌺', '🌺', '⭐']))), SC('Zeg het hardop: bloem, bloem, ster.', tk(patHtml(['🌺', '🌺', '⭐', '🌺']))),
            SC('Het stukje is drie lang.', tk('<div style="font-size:3em">🌺🌺⭐ | 🌺🌺⭐ | 🌺</div>'), J('Wat komt er nu?', ['🌺', '⭐'], 0)), SC('Ga door met dat stukje.', tk(patHtml(['🌺', '🌺', '⭐', '🌺', '🌺']).replace('?', '⭐')))],
          samen: S3(st, [pat(['🌺', '🌺', '⭐'], 2, 1), pat(['🐟', '🐚', '🐚'], 2, 2), pat(['🍎', '🐢', '⭐'], 2, 2)]),
          check: [pat(['🔴', '🔴', '🟡'], 2, 2), pat(['🐢', '🐟', '🐟'], 2, 1), pat(['⭐', '🌙', '🌙'], 2)],
          extra: { film: [SC('Bloem, bloem, ster.', tk(patHtml(['🌺', '🌺', '⭐']))), SC('Dan begint het opnieuw.', tk(patHtml(['🌺', '🌺', '⭐', '🌺'])))], q: [pat(['🌺', '🌺', '⭐'], 1, 1), pat(['🐢', '🐟', '🐟'], 1, 2), pat(['⭐', '⭐', '🌙'], 2)] },
          zelf: { gen: 'rekenen/patroon', diff: 'medium', n: 6 },
          pip: P('Hoe lang is het stukje 🌺🌺⭐?', ['3', '2', '6'], 0), trucs: ['X04'] },
        { id: 'patroon-3', titel: 'Getallenpatronen', doel: 'Ik zie de sprong in een getallenrij.',
          warm: [pat(['🍎', '🐢', '⭐'], 2, 1), GE('patroon', 'hard')],
          film: [SC('Een patroon met getallen: 2, 4, 6.', bg(0, 12, [dot(2), dot(4), dot(6)], [{ from: 2, to: 4, label: '+2' }, { from: 4, to: 6, label: '+2' }])), SC('Zeg het hardop. Elke sprong is twee.', bg(0, 12, [dot(2), dot(4), dot(6), dot(8)], [{ from: 6, to: 8, label: '+2' }]), J('Hoe groot is de sprong?', ['2', '4'], 0)),
            SC('Ga door: acht, tien.', bg(0, 12, [dot(8), dot(10, 'ok')], [{ from: 8, to: 10, label: '+2' }])), SC('Dit zijn ook de sprongen van de tafel van 2.', bg(0, 12, [dot(2), dot(4), dot(6), dot(8), dot(10)]))],
          samen: S3(st, [gp(2, 2), gp(5, 5), gp(10, 10)]),
          check: [gp(1, 3), gp(20, -2), gp(3, 3)],
          extra: { film: [SC('Tel in sprongen van één.', bg(0, 8, [dot(1), dot(2), dot(3)], [{ from: 1, to: 2, label: '+1' }, { from: 2, to: 3, label: '+1' }])), SC('Nu in sprongen van twee.', bg(0, 8, [dot(2), dot(4), dot(6)]))], q: [gp(1, 1, 4), gp(2, 2, 4), gp(0, 5, 4)] },
          zelf: [GE('patroon', 'hard'), gp(4, 4), gp(7, 2), gp(30, -5), gp(100, 100), gp(6, 3)],
          pip: P('Wat is de sprong bij 5, 10, 15?', ['5', '10', '15'], 0), trucs: ['G25', 'T17'], verbinding: 'keer-sprongen' }
      ],
      proef: { n: 8, gen: ['rekenen/patroon'], mix: ['rekenen/erna', 'rekenen/volgorde'], items: [pat(['🟢', '🔵'], 3), pat(['🌺', '🌺', '⭐'], 2, 2), gp(3, 2), gp(50, -10)] }
    });
  }

  // ================= VORMEN =================
  {
    const st = ['Kijk naar de rand', 'Tel de hoeken', 'Noem de vorm'];
    const KL = { geel: '#F7D21E', paars: '#8B5CF6', roze: '#FF8FB8', blauw: '#4A90E2', rood: '#E5484D', groen: '#3CB371', oranje: '#FF9F40' };
    const SH = { cirkel: c => `<circle cx="50" cy="50" r="42" fill="${c}"/>`, driehoek: c => `<path d="M50 10 L90 86 L10 86Z" fill="${c}"/>`, vierkant: c => `<rect x="14" y="14" width="72" height="72" rx="3" fill="${c}"/>`,
      rechthoek: c => `<rect x="4" y="28" width="92" height="44" rx="3" fill="${c}"/>`, zeshoek: c => `<polygon points="50,6 88,28 88,72 50,94 12,72 12,28" fill="${c}"/>` };
    const HK = { cirkel: 0, driehoek: 3, vierkant: 4, rechthoek: 4, zeshoek: 6 };
    const DET = { cirkel: 'de', driehoek: 'de', vierkant: 'het', rechthoek: 'de', zeshoek: 'de' };
    const VORMEN = Object.keys(SH);
    const fig = (v, k) => tk(`<svg class="shapebig" viewBox="0 0 100 100" style="width:150px;height:150px" aria-hidden="true">${SH[v](KL[k])}</svg>`);
    const vorm = (v, k = 'geel') => {
      const o = VORMEN.filter(x => x !== v && (v === 'vierkant' ? x !== 'zeshoek' : true)).sort((a, b) => Math.abs(HK[a] - HK[v]) - Math.abs(HK[b] - HK[v])).slice(0, 2);
      const fo = {}; if (v === 'vierkant') fo.rechthoek = 'Bijna! Bij een vierkant zijn alle vier de zijden even lang.'; if (v === 'rechthoek') fo.vierkant = 'Bijna! Een rechthoek heeft lange en korte zijden.';
      return C('Welke <b>vorm</b> is dit?', v, o, { beeld: fig(v, k), hint: `${st[0]}. ${st[1]}.`, explain: `${st[1]}: ${HK[v]} hoeken${v === 'cirkel' ? ' (rond)' : ''}. ${st[2]}: <b>${v}</b>.`, fouten: fo });
    };
    const kl = (v, k) => C(`Welke <b>kleur</b> heeft ${DET[v]} ${v}?`, k, Object.keys(KL).filter(x => x !== k).slice(k === 'geel' ? 1 : 0, (k === 'geel' ? 1 : 0) + 2), { beeld: fig(v, k), hint: 'Kijk goed naar de kleur.', explain: `${DET[v][0].toUpperCase() + DET[v].slice(1)} ${v} is <b>${k}</b>.` });
    const hk = v => N(`Hoeveel hoeken heeft ${DET[v]} <b>${v}</b>?`, HK[v], { beeld: fig(v, 'blauw'), hint: `${st[0]}. ${st[1]}.`, explain: v === 'cirkel' ? 'Een cirkel is rond: 0 hoeken.' : `${st[1]}: ${DET[v]} ${v} heeft <b>${HK[v]}</b> hoeken.`, fouten: { [HK[v] + 1]: 'Bijna! Tel de hoeken nog eens, één voor één.', [HK[v] - 1]: 'Kijk nog eens… Je telde er één te weinig.' } });
    const welke = h => { const v = VORMEN.find(x => HK[x] === h); return C(`Welke vorm heeft <b>${h === 0 ? 'geen hoeken' : h + ' hoeken'}</b>?`, v, VORMEN.filter(x => HK[x] !== h && x !== 'rechthoek').slice(0, 2), { hint: `${st[1]}.`, explain: `${st[2]}: <b>${v}</b>.` }); };
    registerLes('rekenen/vormen', {
      aanpak: { naam: 'De Kijk-Tel-Noem-aanpak', ezel: 'Kijk – Tel – Noem', stappen: st,
        voorbeeld: { som: 'een driehoek', regels: ['Kijk: de rand heeft rechte stukken', 'Tel: 3 hoeken', 'Noem: een driehoek'] } },
      lessen: [
        { id: 'vormen-1', titel: 'Cirkel, driehoek, vierkant', doel: 'Ik ken de eerste drie vormen.',
          warm: [GE('vormen', 'easy'), GE('vormen', 'easy')],
          film: [SC('Een zon is rond. Dat is een cirkel.', fig('cirkel', 'geel')), SC('Drie hoeken? Dat is een driehoek.', fig('driehoek', 'oranje'), J('Hoeveel hoeken?', ['3', '4'], 0)),
            SC('Vier even lange zijden: een vierkant.', fig('vierkant', 'blauw')), SC('Kijk, tel, noem!', fig('driehoek', 'roze'))],
          samen: S3(st, [vorm('cirkel', 'rood'), vorm('driehoek', 'paars'), vorm('vierkant', 'groen')]),
          check: [vorm('driehoek', 'geel'), vorm('cirkel', 'blauw'), vorm('vierkant', 'roze')],
          extra: { film: [SC('Rond zonder hoeken: cirkel.', fig('cirkel', 'oranje')), SC('Drie punten: driehoek.', fig('driehoek', 'geel'))], q: [vorm('cirkel', 'geel'), vorm('driehoek', 'blauw'), hk('driehoek')] },
          zelf: { gen: 'rekenen/vormen', diff: 'easy', n: 6 },
          pip: P('Hoeveel hoeken heeft een driehoek?', ['3', '4', '0'], 0), trucs: ['X04'] },
        { id: 'vormen-2', titel: 'Rechthoek en zeshoek', doel: 'Ik tel hoeken en zijden.',
          warm: [vorm('vierkant', 'paars'), GE('vormen', 'medium')],
          film: [SC('Een rechthoek: twee lange, twee korte zijden.', fig('rechthoek', 'roze')), SC('Tel de hoeken: vier.', fig('rechthoek', 'roze'), J('Hoeveel hoeken?', ['4', '6'], 0)),
            SC('Een zeshoek heeft zes hoeken.', fig('zeshoek', 'groen')), SC('Vierkant: alle zijden even lang.', fig('vierkant', 'oranje'))],
          samen: S3(st, [vorm('rechthoek', 'blauw'), vorm('zeshoek', 'oranje'), hk('rechthoek')]),
          check: [vorm('zeshoek', 'paars'), vorm('rechthoek', 'geel'), hk('zeshoek')],
          extra: { film: [SC('Vier hoeken: vierkant of rechthoek.', fig('vierkant', 'blauw')), SC('Zijden even lang? Vierkant.', fig('vierkant', 'blauw'))], q: [vorm('vierkant', 'rood'), hk('vierkant'), hk('cirkel')] },
          zelf: { gen: 'rekenen/vormen', diff: 'medium', n: 6 },
          pip: P('Wat is een vierkant?', ['4 even lange zijden', '3 hoeken', 'Rond'], 0), trucs: ['X04'] },
        { id: 'vormen-3', titel: 'Vormen en kleuren', doel: 'Ik noem vorm en kleur samen.',
          warm: [hk('driehoek'), GE('vormen', 'medium')],
          film: [SC('Een gele driehoek. Eerst de vorm.', fig('driehoek', 'geel')), SC('Dan de kleur: geel.', fig('driehoek', 'geel'), J('Welke kleur?', ['geel', 'blauw'], 0)),
            SC('Een blauwe cirkel.', fig('cirkel', 'blauw')), SC('Welke vorm heeft zes hoeken?', fig('zeshoek', 'paars'))],
          samen: S3(st, [kl('driehoek', 'geel'), welke(6), welke(3)]),
          check: [kl('cirkel', 'blauw'), welke(0), vorm('zeshoek', 'rood')],
          extra: { film: [SC('Kijk eerst naar de vorm.', fig('vierkant', 'groen')), SC('Kijk dan naar de kleur: groen.', fig('vierkant', 'groen'))], q: [kl('vierkant', 'groen'), kl('rechthoek', 'oranje'), vorm('driehoek', 'rood')] },
          zelf: { gen: 'rekenen/vormen', diff: 'hard', n: 6 },
          pip: P('Welke vorm is rond?', ['Cirkel', 'Vierkant', 'Driehoek'], 0), trucs: ['M24'] }
      ],
      proef: { n: 8, gen: ['rekenen/vormen'], mix: ['rekenen/patroon', 'rekenen/tellen'], items: [vorm('driehoek', 'oranje'), vorm('rechthoek', 'blauw'), hk('zeshoek'), kl('cirkel', 'rood')] }
    });
  }

  // ================= VOLGORDE =================
  {
    const st = ['Zoek het kleinste getal', 'Zet het vooraan', 'Herhaal met de rest'];
    const asc = a => a.slice().sort((x, y) => x - y), dsc = a => asc(a).reverse();
    const lijst = a => a.join(', ');
    const ord = (a, klein = true) => { const g = klein ? asc(a) : dsc(a), s = klein ? dsc(a) : asc(a);
      const sw = g.slice(); [sw[0], sw[1]] = [sw[1], sw[0]];
      return C(`Welke rij staat van <b>${klein ? 'klein naar groot' : 'groot naar klein'}</b>?`, lijst(g), [lijst(s), lijst(sw)], { beeld: { model: 'blokken', st: { stapels: a, gelijk: false } },
        hint: `${st[0]}. ${st[1]}. ${st[2]}.`, explain: `${st[0]}: ${klein ? g[0] : g[g.length - 1]}. ${st[1]}. ${st[2]}: <b>${lijst(g)}</b>.`,
        fouten: { [lijst(s)]: `Bijna! Dit is precies andersom. ${klein ? 'Het kleinste getal moet vooraan.' : 'Het grootste getal moet vooraan.'}` } }); };
    const eerst = a => N(`Je zet <b>${lijst(a)}</b> van klein naar groot. Welk getal staat <b>vooraan</b>?`, asc(a)[0], { hint: `${st[0]}.`, explain: `${st[0]}: <b>${asc(a)[0]}</b>. ${st[1]}.`, fouten: { [dsc(a)[0]]: 'Bijna! Dat is het grootste getal. Zoek het kleinste.' } });
    const mid = a => N(`Je zet <b>${lijst(a)}</b> van klein naar groot. Welk getal staat in het <b>midden</b>?`, asc(a)[1], { hint: `${st[0]}. ${st[1]}. ${st[2]}.`, explain: `Op volgorde: ${lijst(asc(a))}. In het midden staat <b>${asc(a)[1]}</b>.`, fouten: { [asc(a)[0]]: 'Bijna! Dat staat vooraan. Zet ze eerst allemaal op volgorde.', [asc(a)[2]]: 'Bijna! Dat staat achteraan. Zet ze eerst allemaal op volgorde.' } });
    registerLes('rekenen/volgorde', {
      aanpak: { naam: 'De Treintjes-aanpak', ezel: 'Kleinste eerst: de trein rijdt van klein naar groot', stappen: st,
        voorbeeld: { som: '5, 2, 8', regels: ['Zoek het kleinste getal: 2', 'Zet het vooraan: 2', 'Herhaal met de rest: 5, dan 8', 'Klaar: 2, 5, 8'] } },
      lessen: [
        { id: 'volgorde-1', titel: 'Klein naar groot tot 10', doel: 'Ik zet getallen van klein naar groot.',
          warm: [GE('volgorde', 'easy'), GE('erna', 'easy')],
          film: [SC('Drie wagons: 5, 2 en 8.', { model: 'blokken', st: { stapels: [5, 2, 8], gelijk: false } }), SC('Zoek het kleinste getal. Dat is 2.', { model: 'blokken', st: { stapels: [2, 5, 8], gelijk: false } }, J('Welk is het kleinst?', ['2', '5', '8'], 0)),
            SC('Zet het vooraan. Herhaal met de rest.', bg(0, 10, [dot(2), dot(5), dot(8)])), SC('Klaar: 2, 5, 8. De trein rijdt!', tk('<div style="font-size:2.5em">🚂 2 – 5 – 8</div>'))],
          samen: S3(st, [ord([5, 2, 8]), eerst([7, 3, 9]), ord([4, 1, 6])]),
          check: [ord([9, 3, 6]), eerst([8, 2, 5]), GE('volgorde', 'easy')],
          extra: { film: [SC('Twee getallen: 4 en 1.', bg(0, 5, [dot(4), dot(1)])), SC('Eerst 1, dan 4.', bg(0, 5, [dot(1, 'ok'), dot(4)]))], q: [ord([3, 1]), eerst([6, 2, 4]), ord([2, 5])] },
          zelf: { gen: 'rekenen/volgorde', diff: 'easy', n: 6 },
          pip: P('Wie staat vooraan, van klein naar groot?', ['Het kleinste getal', 'Het grootste getal'], 0), trucs: ['G27'] },
        { id: 'volgorde-2', titel: 'Groot naar klein', doel: 'Ik zet getallen van groot naar klein.',
          warm: [ord([6, 2, 9]), GE('volgorde', 'medium')],
          film: [SC('Nu andersom: groot naar klein.', { model: 'blokken', st: { stapels: [8, 3, 6], gelijk: false } }), SC('Zoek het grootste getal. Dat is 8.', { model: 'blokken', st: { stapels: [8, 6, 3], gelijk: false } }, J('Wie staat nu vooraan?', ['3', '8'], 1)),
            SC('Zet het vooraan. Herhaal met de rest.', bg(0, 10, [dot(8), dot(6), dot(3)])), SC('Klaar: 8, 6, 3. De trein gaat terug.', tk('<div style="font-size:2.5em">🚂 8 – 6 – 3</div>'))],
          samen: S3(st, [ord([8, 3, 6], false), ord([12, 5, 9], false), mid([4, 9, 1])]),
          check: [ord([7, 2, 5], false), mid([6, 2, 8]), ord([11, 4, 17], false)],
          extra: { film: [SC('Groot naar klein: begin bij het grootste.', { model: 'blokken', st: { stapels: [5, 2], gelijk: false } }), SC('Eerst 5, dan 2.', bg(0, 6, [dot(5, 'ok'), dot(2)]))], q: [ord([2, 5], false), ord([1, 3, 2], false), mid([1, 3, 2])] },
          zelf: [GE('volgorde', 'medium'), GE('volgorde', 'medium'), ord([10, 4, 7], false), mid([13, 20, 15]), ord([9, 14, 6]), eerst([15, 8, 11])],
          pip: P('Groot naar klein: wie staat vooraan?', ['Het grootste getal', 'Het kleinste getal'], 0), trucs: ['G27'] },
        { id: 'volgorde-3', titel: 'Op volgorde tot 100', doel: 'Ik zet grote getallen op volgorde.',
          warm: [mid([14, 3, 9]), GE('volgorde', 'medium')],
          film: [SC('Vier getallen: 47, 12, 89, 30.', bg(0, 100, [dot(47), dot(12), dot(89), dot(30)])), SC('Zoek het kleinste getal: 12.', bg(0, 100, [dot(12, 'ok'), dot(30), dot(47), dot(89)]), J('Wat is het kleinste?', ['12', '30'], 0)),
            SC('Zet het vooraan. Herhaal met de rest.', bg(0, 100, [dot(12), dot(30, 'ok'), dot(47), dot(89)])), SC('Klaar: 12, 30, 47, 89.', tk('<div style="font-size:2em">🚂 12 – 30 – 47 – 89</div>'))],
          samen: S3(st, [ord([47, 12, 89, 30]), eerst([64, 28, 91]), ord([35, 80, 19, 52], false)]),
          check: [ord([73, 37, 55]), mid([41, 14, 60]), GE('volgorde', 'hard')],
          extra: { film: [SC('Kijk eerst naar de tientallen.', bg(0, 100, [dot(24), dot(52)])), SC('24 is kleiner dan 52.', bg(0, 100, [dot(24, 'ok'), dot(52)]))], q: [ord([40, 20, 30]), eerst([50, 15, 33]), ord([8, 18, 80])] },
          zelf: { gen: 'rekenen/volgorde', diff: 'hard', n: 6 },
          pip: P('Welke rij staat van klein naar groot?', ['12, 30, 47', '47, 30, 12', '30, 12, 47'], 0), trucs: ['G27'] }
      ],
      proef: { n: 8, gen: ['rekenen/volgorde'], mix: ['rekenen/groterkleiner', 'rekenen/erna'], items: [ord([6, 1, 4]), eerst([9, 5, 12]), ord([20, 70, 40], false)] }
    });
  }

  // ================= TOT20 =================
  {
    const st = ['Maak eerst 10', 'Hoeveel blijft er over?', 'Tel die erbij (bij min: eraf)'];
    const hint = `${st[0]}. ${st[1]}`;
    const pl = (a, b) => N(`${a} + ${b} =`, a + b, { beeld: { model: 'blokken', st: { rijen: 1, kolommen: a + b, kleur: 'a', split: a } }, hint: 'Begin bij het grootste getal en tel verder.', explain: `${a} + ${b} = <b>${a + b}</b>.`,
      fouten: { [a + b + 1]: 'Bijna! Je telde er één te veel. Tel nog eens rustig.', [a + b - 1]: 'Kijk nog eens… Je telde er één te weinig.' } });
    const m10 = a => N(`${a} + ? = 10`, 10 - a, { beeld: bg(0, 10, [dot(a), dot(10, 'b')], [{ from: a, to: 10, label: '+?' }]), hint: `${st[0]}. Hoeveel is er nodig?`, explain: `${a} + ${10 - a} = 10. Dus <b>${10 - a}</b>.`, fouten: { ...(a !== 10 - a ? { [a]: 'Bijna! Dat is het getal zelf. Hoeveel moet er bij tot 10?' } : {}), 10: 'Bijna! 10 is het doel. Hoeveel moet er erbij?', [a + 10]: 'Kijk nog eens… Je telde op. Hoeveel moet er erbij tot 10?' } });
    const po = (a, b) => { const x = 10 - a, r = b - x, s = a + b;
      return N(`${a} + ${b} =`, s, { beeld: bg(0, 20, [dot(a), dot(10, 'b'), dot(s, 'ok', '?')], [{ from: a, to: 10, label: '+' + x }, { from: 10, to: s, label: '+' + r }]), hint,
        explain: `${st[0]}: ${a} + ${x} = 10. ${st[1]} ${b} − ${x} = ${r}. ${st[2]}: 10 + ${r} = <b>${s}</b>. Check: ${s} − ${b} = ${a} ✓`,
        fouten: { 10: `Bijna! Je bent bij 10. ${st[1]} Tel die erbij.`, [s + 1]: 'Kijk nog eens… Je telde er één te veel.', [s - 1]: 'Kijk nog eens… Je telde er één te weinig.' }, trick: 'G28' }); };
    const mo = (a, b) => { const x = a - 10, r = b - x, s = a - b;
      return N(`${a} − ${b} =`, s, { beeld: bg(0, 20, [dot(a), dot(10, 'b'), dot(s, 'ok', '?')], [{ from: a, to: 10, label: '−' + x }, { from: 10, to: s, label: '−' + r }]), hint: `${st[0]} (terug naar 10). ${st[1]}`,
        explain: `${st[0]}: ${a} − ${x} = 10. ${st[1]} ${b} − ${x} = ${r}. Haal die eraf: 10 − ${r} = <b>${s}</b>. Check: ${s} + ${b} = ${a} ✓`,
        fouten: { 10: `Bijna! Je bent bij 10. ${st[1]} Haal die eraf.`, [s + 1]: 'Kijk nog eens… Je ging één te weinig terug.', [s - 1]: 'Kijk nog eens… Je ging één te ver terug.' }, trick: 'G28' }); };
    const vp = (a, b, i = 0) => { const t = [`Op het strand liggen ${a} schelpen. Je vindt er ${b} bij. Hoeveel nu?`, `In de bus zitten ${a} kinderen. Er stappen er ${b} in. Hoeveel nu?`, `Op de markt koop je ${a} mango's en ${b} bananen. Hoeveel samen?`][i % 3];
      return N(t, a + b, { hint, explain: `${a} + ${b}: ${st[0]}, ${st[1]}, ${st[2]}. Antwoord: <b>${a + b}</b>.`, fouten: { 10: 'Bijna! Je bent bij 10. Hoeveel blijft er over? Tel die erbij.' } }); };
    const vm = (a, b, i = 0) => { const t = [`Je hebt ${a} stickers en geeft er ${b} weg. Hoeveel houd je over?`, `Er liggen ${a} schelpen. De golf neemt er ${b} mee. Hoeveel blijven er?`, `Er zijn ${a} ballonnen. ${b} knappen er. Hoeveel blijven er?`][i % 3];
      return N(t, a - b, { hint: `${st[0]}. ${st[1]}`, explain: `${a} − ${b}: ${st[0]}, ${st[1]}, haal die eraf. Antwoord: <b>${a - b}</b>.`, fouten: { 10: 'Bijna! Je bent bij 10. Hoeveel blijft er over? Haal die eraf.' } }); };
    registerLes('rekenen/tot20', {
      aanpak: { naam: 'De Eerst-naar-10-aanpak', ezel: 'Eerst naar tien, dan verder', stappen: st,
        voorbeeld: { som: '8 + 5', regels: ['Maak eerst 10: 8 + 2 = 10', 'Hoeveel blijft er over? 5 − 2 = 3', 'Tel die erbij: 10 + 3 = 13', 'Check: 13 − 5 = 8 ✓'] } },
      lessen: [
        { id: 'tot20-1', titel: 'Plus tot 10 en maatjes', doel: 'Ik tel op tot 10 en ken de maatjes.',
          warm: [GE('tot20', 'easy'), GE('tot20', 'easy')],
          film: [SC('Zes blokjes. Hoeveel erbij voor tien?', { model: 'blokken', st: { rijen: 1, kolommen: 10, kleur: 'a', split: 6 } }, J('6 + ? = 10', ['4', '6'], 0)),
            SC('Zes en vier zijn samen tien.', bg(0, 10, [dot(6), dot(10, 'ok')], [{ from: 6, to: 10, label: '+4' }])), SC('Zo vind je alle maatjes van tien.', tk('<div style="font-size:2.2em">1+9 · 2+8 · 3+7 · 4+6 · 5+5</div>'))],
          samen: S3(st, [m10(7), pl(4, 3), m10(2)]),
          check: [m10(6), pl(5, 4), pl(3, 6)],
          extra: { film: [SC('Vijf en vijf is tien.', { model: 'blokken', st: { rijen: 1, kolommen: 10, kleur: 'a', split: 5 } }), SC('Twee handen, tien vingers.', tk('<div style="font-size:3em">🖐️🖐️</div>'))], q: [m10(5), m10(9), pl(2, 2)] },
          zelf: { gen: 'rekenen/tot20', diff: 'easy', n: 6 },
          pip: P('Welk getal past bij 7 voor 10?', ['3', '7', '17'], 0), trucs: ['G11'] },
        { id: 'tot20-2', titel: 'Over de 10 heen: plus', doel: 'Ik tel op over de tien.',
          warm: [m10(4), GE('tot20', 'medium')],
          film: [SC('Acht plus vijf. Eerst naar tien.', bg(0, 20, [dot(8)])), SC('Maak eerst 10: acht plus twee.', bg(0, 20, [dot(8), dot(10, 'b')], [{ from: 8, to: 10, label: '+2' }]), J('Hoeveel blijft er over van de 5?', ['3', '5'], 0)),
            SC('Hoeveel blijft er over? Drie. Tel die erbij.', bg(0, 20, [dot(8), dot(10, 'b'), dot(13, 'ok')], [{ from: 8, to: 10, label: '+2' }, { from: 10, to: 13, label: '+3' }])), SC('Acht plus vijf is dertien.', tk('<div style="font-size:3em">8 + 5 = 13</div>'))],
          samen: S3(st, [po(8, 5), po(9, 4), po(7, 6)]),
          check: [po(6, 7), po(9, 8), po(8, 9)],
          extra: { film: [SC('Negen plus twee. Eerst naar tien.', bg(5, 15, [dot(9), dot(10, 'b')], [{ from: 9, to: 10, label: '+1' }])), SC('Nog één erbij: elf.', bg(5, 15, [dot(10, 'b'), dot(11, 'ok')], [{ from: 10, to: 11, label: '+1' }]))], q: [po(9, 2), po(8, 3), po(7, 5)] },
          zelf: { gen: 'rekenen/tot20', diff: 'medium', n: 6 },
          pip: P('Wat doe je eerst bij 8 + 5?', ['Maak eerst 10', 'Tel 5 eraf', 'Raden'], 0), trucs: ['G28'] },
        { id: 'tot20-3', titel: 'Over de 10 heen: min', doel: 'Ik trek af over de tien.',
          warm: [po(7, 4), GE('tot20', 'medium')],
          film: [SC('Dertien min vijf. Eerst naar tien.', bg(0, 20, [dot(13)])), SC('Maak eerst 10: dertien min drie.', bg(0, 20, [dot(13), dot(10, 'b')], [{ from: 13, to: 10, label: '−3' }]), J('Hoeveel blijft er over van de 5?', ['2', '5'], 0)),
            SC('Hoeveel blijft er over? Twee. Haal die eraf.', bg(0, 20, [dot(13), dot(10, 'b'), dot(8, 'ok')], [{ from: 13, to: 10, label: '−3' }, { from: 10, to: 8, label: '−2' }])), SC('Dertien min vijf is acht.', tk('<div style="font-size:3em">13 − 5 = 8</div>'))],
          samen: S3(st, [mo(13, 5), mo(15, 7), mo(12, 4)]),
          check: [mo(14, 6), mo(16, 9), mo(17, 8)],
          extra: { film: [SC('Twaalf min drie. Eerst naar tien.', bg(5, 15, [dot(12), dot(10, 'b')], [{ from: 12, to: 10, label: '−2' }])), SC('Nog één eraf: negen.', bg(5, 15, [dot(10, 'b'), dot(9, 'ok')], [{ from: 10, to: 9, label: '−1' }]))], q: [mo(12, 3), mo(11, 2), mo(14, 5)] },
          zelf: { gen: 'rekenen/tot20', diff: 'hard', n: 6 },
          pip: P('Check bij 13 − 5 = 8: wat reken je?', ['8 + 5 = 13', '8 − 5', '13 + 5'], 0), trucs: ['G28', 'G19'], verbinding: 'plus-min-omkeren' },
        { id: 'tot20-4', titel: 'Verhaaltjes tot 20', doel: 'Ik los verhaaltjes tot 20 op.',
          warm: [mo(15, 8), po(9, 6)],
          film: [SC('Op het strand liggen negen schelpen.', tk(rij('🐚', 9))), SC('Je vindt er zes bij. Eerst naar tien.', tk(rij('🐚', 10)), J('Hoeveel schelpen nu?', ['15', '14'], 0)),
            SC('Negen plus een is tien, plus vijf is vijftien.', bg(0, 20, [dot(9), dot(10, 'b'), dot(15, 'ok')], [{ from: 9, to: 10, label: '+1' }, { from: 10, to: 15, label: '+5' }])), SC('Er zijn nu vijftien schelpen.', tk(rij('🐚', 15) + '<b>15</b>'))],
          samen: S3(st, [vp(9, 6), vm(14, 6), vp(8, 7, 1)]),
          check: [vm(16, 9, 1), vp(7, 8, 2), vm(15, 7, 2)],
          extra: { film: [SC('Acht plus vier. Eerst naar tien.', bg(5, 15, [dot(8), dot(10, 'b'), dot(12, 'ok')])), SC('Er zijn twaalf.', tk(rij('🥭', 12)))], q: [vp(8, 4), vm(13, 4), vp(6, 6, 1)] },
          zelf: [GE('tot20', 'hard'), vp(8, 6, 1), vm(17, 9), vp(9, 9, 2), vm(12, 5, 1), GE('tot20', 'hard')],
          pip: P('Welke som hoort bij: 9 schelpen en 6 erbij?', ['9 + 6', '9 − 6', '6 − 9'], 0), trucs: ['G28', 'X01'], verbinding: 'plus-min-omkeren' }
      ],
      proef: { n: 8, gen: ['rekenen/tot20'], mix: ['rekenen/splitsen', 'rekenen/meerminder'], items: [po(8, 6), mo(14, 8), vp(7, 9), vm(18, 9)] }
    });
  }

  // ================= SPLITSEN =================
  {
    const st = ['Teken de hele rij', 'Pak er een stuk af', 'Tel wat overblijft'];
    const hint = `${st[0]}. ${st[1]}. ${st[2]}.`;
    const bl = (n, a) => ({ model: 'blokken', st: { rijen: 1, kolommen: n, kleur: 'a', split: a } });
    const sp = (n, a) => N(`Splits <b>${n}</b>: ${a} en ?`, n - a, { beeld: bl(n, a), hint, explain: `${st[0]}: ${n}. ${st[1]}: ${a}. ${st[2]}: <b>${n - a}</b>. Check: ${a} + ${n - a} = ${n} ✓`,
      fouten: { [n]: `Bijna! ${n} is de hele rij. ${st[1]}, tel dan wat overblijft.`, ...(n - a !== a ? { [a]: 'Kijk nog eens… Dat stuk heb je al. Tel wat overblijft.' } : {}) } });
    const m10 = a => N(`<b>Verliefde harten</b>: ${a} + ? = 10`, 10 - a, { beeld: bl(10, a), hint: `${st[0]}: tien. ${st[1]}. ${st[2]}.`, explain: `${a} en ${10 - a} zijn verliefde harten: samen 10. Dus <b>${10 - a}</b>.`, fouten: { ...(a !== 10 - a ? { [a]: 'Bijna! Dat is het stuk dat je al hebt. Tel wat overblijft tot 10.' } : {}), 10: 'Bijna! 10 is de hele rij. Tel wat overblijft.', [a + 10]: 'Kijk nog eens… Je telde op. Tel wat overblijft tot 10.' }, trick: 'G11' });
    const sl = (n, a) => { const x = 10 - a; return N(`Splits <b>${n}</b>: ${a} en ?`, n - a, { beeld: bg(0, 20, [dot(a), dot(10, 'b'), dot(n, 'ok')], [{ from: a, to: 10, label: '+' + x }, { from: 10, to: n, label: '+' + (n - 10) }]), hint: `${st[0]}. ${st[1]}: eerst naar 10. ${st[2]}.`,
      explain: `${a} + ${x} = 10, en nog ${n - 10} tot ${n}. Samen ${x} + ${n - 10} = <b>${n - a}</b>. Check: ${a} + ${n - a} = ${n} ✓`, fouten: { [n - 10]: `Bijna! Dat is alleen het stuk na de 10. Tel ook ${x} tot 10.`, [n]: 'Bijna! Dat is de hele rij.' } }); };
    const t10 = n => N(`<b>${n}</b> is 10 en ?`, n - 10, { beeld: bl(n, 10), hint: `${st[0]}. ${st[1]}: 10. ${st[2]}.`, explain: `${n} = 10 + ${n - 10}. Dus <b>${n - 10}</b>.`, fouten: { [n]: 'Bijna! Dat is de hele rij.', 10: 'Bijna! Dat is het stuk dat je al hebt.' } });
    registerLes('rekenen/splitsen', {
      aanpak: { naam: 'De Pak-een-stuk-aanpak', ezel: 'Verliefde harten: samen altijd 10!', stappen: st,
        voorbeeld: { som: 'Splits 7', regels: ['Teken de hele rij: 7 bolletjes', 'Pak er een stuk af: 3', 'Tel wat overblijft: 4', 'Check: 3 + 4 = 7 ✓'] } },
      lessen: [
        { id: 'splitsen-1', titel: 'Splitsen tot 5', doel: 'Ik splits de getallen tot 5.',
          warm: [GE('splitsen', 'easy'), GE('tellen', 'easy')],
          film: [SC('Vijf bolletjes in een rij.', bl(5, 0)), SC('Pak er twee af.', bl(5, 2), J('Hoeveel blijven er over?', ['3', '2', '5'], 0)),
            SC('Tel wat overblijft: drie.', bl(5, 2)), SC('Twee en drie zijn samen vijf.', tk('<div style="font-size:3em">2 + 3 = 5</div>'))],
          samen: S3(st, [sp(5, 1), sp(4, 3), sp(5, 4)]),
          check: [sp(5, 2), sp(3, 1), sp(4, 2)],
          extra: { film: [SC('Drie bolletjes. Pak er één af.', bl(3, 1)), SC('Er blijven twee over.', bl(3, 1))], q: [sp(3, 2), sp(2, 1), sp(4, 1)] },
          zelf: { gen: 'rekenen/splitsen', diff: 'easy', n: 6 },
          pip: P('Wat doe je als je 5 splitst?', ['Een stuk afpakken', 'Alles optellen'], 0), trucs: ['X04'] },
        { id: 'splitsen-2', titel: 'Splitsen tot 10', doel: 'Ik splits de getallen tot 10.',
          warm: [sp(5, 3), GE('splitsen', 'medium')],
          film: [SC('Zeven bolletjes in een rij.', bl(7, 0)), SC('Pak er drie af.', bl(7, 3), J('Hoeveel blijven er over?', ['4', '3', '7'], 0)),
            SC('Tel wat overblijft: vier.', bl(7, 3)), SC('Drie en vier zijn samen zeven.', tk('<div style="font-size:3em">3 + 4 = 7</div>'))],
          samen: S3(st, [sp(7, 3), sp(8, 5), sp(9, 2)]),
          check: [sp(6, 4), sp(10, 7), sp(9, 6)],
          extra: { film: [SC('Zes bolletjes. Pak er twee af.', bl(6, 2)), SC('Vier blijven er over.', bl(6, 2))], q: [sp(6, 2), sp(7, 5), sp(8, 4)] },
          zelf: { gen: 'rekenen/splitsen', diff: 'medium', n: 6 },
          pip: P('Splits 8: 5 en hoeveel?', ['3', '5', '8'], 0), trucs: ['G19'] },
        { id: 'splitsen-3', titel: 'Verliefde harten van 10', doel: 'Ik ken alle maatjes van 10.',
          warm: [sp(10, 4), GE('splitsen', 'medium')],
          film: [SC('Twee harten horen bij elkaar: samen tien.', tk('<div style="font-size:3em">❤️ 3 + 7 ❤️</div>')), SC('Drie zoekt zeven. Samen tien!', bl(10, 3), J('Welk hartje past bij 4?', ['6', '4'], 0)),
            SC('Zo zijn er vijf paren.', tk('<div style="font-size:2.2em">1+9 · 2+8 · 3+7 · 4+6 · 5+5</div>')), SC('Tien min drie is ook zeven.', bg(0, 10, [dot(10), dot(7, 'ok')], [{ from: 10, to: 7, label: '−3' }]))],
          samen: S3(st, [m10(6), m10(8), m10(1)]),
          check: [m10(3), m10(9), m10(4)],
          extra: { film: [SC('Vijf en vijf zijn twee gelijke harten.', bl(10, 5)), SC('Samen precies tien.', bl(10, 5))], q: [m10(5), m10(2), m10(7)] },
          zelf: [GE('splitsen', 'medium'), m10(7), m10(3), m10(5), sp(10, 6), sp(10, 8)],
          pip: P('Wat is het verliefde hartje van 4?', ['6', '4', '10'], 0), trucs: ['G11', 'G13'], verbinding: 'plus-min-omkeren' },
        { id: 'splitsen-4', titel: 'Splitsen tot 20', doel: 'Ik splits getallen tot 20 via 10.',
          warm: [m10(2), GE('splitsen', 'hard')],
          film: [SC('Vijftien is tien en vijf.', bl(15, 10)), SC('Splits vijftien: zeven en?', bg(0, 20, [dot(7), dot(15, 'b')]), J('Wat doe je eerst?', ['Naar 10', 'Naar 20'], 0)),
            SC('Zeven plus drie is tien. Dan nog vijf.', bg(0, 20, [dot(7), dot(10, 'b'), dot(15, 'ok')], [{ from: 7, to: 10, label: '+3' }, { from: 10, to: 15, label: '+5' }])), SC('Drie en vijf is acht. Zeven en acht.', tk('<div style="font-size:3em">7 + 8 = 15</div>'))],
          samen: S3(st, [t10(14), sl(15, 7), sl(13, 8)]),
          check: [t10(17), sl(16, 9), sl(12, 7)],
          extra: { film: [SC('Veertien is tien en vier.', bl(14, 10)), SC('Tien erbij tellen is makkelijk.', bg(0, 20, [dot(10), dot(14, 'ok')]))], q: [t10(12), t10(18), sl(11, 8)] },
          zelf: { gen: 'rekenen/splitsen', diff: 'hard', n: 6 },
          pip: P('Splits 15: 7 en?', ['8', '7', '22'], 0), trucs: ['G28'], verbinding: 'plus-min-omkeren' }
      ],
      proef: { n: 8, gen: ['rekenen/splitsen'], mix: ['rekenen/tot20', 'rekenen/meerminder'], items: [sp(6, 2), sp(9, 4), m10(7), sl(14, 6)] }
    });
  }

  // ================= BLOKKEN =================
  {
    const st = ['Zoek de plaats van elk cijfer', 'Links is het grootst: tientallen', 'Rechts zijn de losse eenheden'];
    const hint = `${st[0]}. ${st[1]}. ${st[2]}.`;
    const pl = n => ({ model: 'plaats', st: { getal: String(n), uit: true } });
    const tn = n => N(`Hoeveel <b>tientallen</b> zitten er in ${n}?`, Math.floor(n / 10), { beeld: pl(n), hint: `${st[0]}. ${st[1]}.`, explain: `${st[1]}: in ${n} zijn het <b>${Math.floor(n / 10)}</b> tientallen.`, fouten: { [n % 10]: 'Bijna! Dat zijn de eenheden. Links zijn de tientallen.' } });
    const en = n => N(`Hoeveel <b>eenheden</b> zitten er in ${n}?`, n % 10, { beeld: pl(n), hint: `${st[0]}. ${st[2]}.`, explain: `${st[2]}: in ${n} zijn het <b>${n % 10}</b> eenheden.`, fouten: { [Math.floor(n / 10)]: 'Bijna! Dat zijn de tientallen. Rechts zijn de losse eenheden.' } });
    const bw = (t, e) => { const n = t * 10 + e; return N(`Welk getal is <b>${t} tientallen en ${e} eenheden</b>?`, n, { beeld: pl(n), hint, explain: `${t} tientallen = ${t * 10}, plus ${e} = <b>${n}</b>.`, fouten: { [e * 10 + t]: 'Bijna! Je draaide ze om. De tientallen staan links.' } }); };
    const hn = n => N(`Hoeveel <b>honderdtallen</b> zitten er in ${n}?`, Math.floor(n / 100), { beeld: pl(n), hint: `${st[0]}. Het eerste cijfer is het grootst.`, explain: `In ${n} is het eerste cijfer ${Math.floor(n / 100)}: <b>${Math.floor(n / 100)}</b> honderdtallen.`, fouten: { [Math.floor(n / 10) % 10]: 'Bijna! Dat zijn de tientallen. Honderdtallen staan helemaal links.' } });
    const b3 = (h, t, e) => { const n = h * 100 + t * 10 + e, fo = {}; if (t === 0) fo[h * 10 + e] = 'Bijna! Er zijn 0 tientallen. Schrijf toch een 0 op die plek.'; fo[e * 100 + t * 10 + h] = 'Bijna! Je draaide de cijfers om. Honderdtallen staan links.';
      return N(`Welk getal is <b>${h} honderdtallen, ${t} tientallen en ${e} eenheden</b>?`, n, { beeld: pl(n), hint, explain: `${h * 100} + ${t * 10} + ${e} = <b>${n}</b>.`, fouten: fo }); };
    registerLes('rekenen/blokken', {
      aanpak: { naam: 'De Plaats-aanpak', ezel: 'Tien-staaf links, losse blokjes rechts', stappen: st,
        voorbeeld: { som: '47', regels: ['Zoek de plaats: 4 en 7', 'Links: 4 tientallen = 40', 'Rechts: 7 eenheden', '40 + 7 = 47 ✓'] } },
      lessen: [
        { id: 'blokken-1', titel: 'Tientallen en eenheden', doel: 'Ik zie tientallen en eenheden in een getal.',
          warm: [GE('blokken', 'easy'), tn(30)],
          film: [SC('Tien blokjes zijn één staaf.', { model: 'blokken', st: { rijen: 1, kolommen: 10, kleur: 'a' } }), SC('Het getal 47. Links staat de vier.', pl(47), J('Wat is de 4 in 47?', ['4 tientallen', '4 eenheden'], 0)),
            SC('Vier staven is veertig.', { model: 'blokken', st: { rijen: 4, kolommen: 10, kleur: 'a' } }), SC('Rechts: zeven losse blokjes.', tk('<div style="font-size:2.5em">40 + 7 = 47</div>'))],
          samen: S3(st, [tn(47), en(47), tn(62)]),
          check: [tn(38), en(94), tn(70)],
          extra: { film: [SC('Twintig is twee staven.', { model: 'blokken', st: { rijen: 2, kolommen: 10, kleur: 'a' } }), SC('Tel er zes losse bij: 26.', pl(26))], q: [tn(20), tn(35), en(26)] },
          zelf: { gen: 'rekenen/blokken', diff: 'easy', n: 6 },
          pip: P('Wat is de 6 in 63?', ['6 tientallen', '6 eenheden'], 0), trucs: ['G01'] },
        { id: 'blokken-2', titel: 'Getallen bouwen tot 100', doel: 'Ik bouw getallen met blokjes.',
          warm: [tn(52), GE('blokken', 'medium')],
          film: [SC('Bouw 36: eerst de tientallen.', { model: 'blokken', st: { rijen: 3, kolommen: 10, kleur: 'a' } }), SC('Drie staven is dertig.', pl(36), J('Hoeveel losse blokjes?', ['6', '3'], 0)),
            SC('Dan zes losse blokjes erbij.', pl(36)), SC('Dertig plus zes is zesendertig.', tk('<div style="font-size:2.5em">30 + 6 = 36</div>'))],
          samen: S3(st, [bw(3, 6), bw(5, 2), bw(8, 0)]),
          check: [bw(7, 4), bw(2, 9), GE('blokken', 'medium')],
          extra: { film: [SC('Twee staven en drie blokjes.', pl(23)), SC('Dat is 23.', pl(23))], q: [bw(2, 3), bw(4, 1), bw(6, 0)] },
          zelf: { gen: 'rekenen/blokken', diff: 'medium', n: 6 },
          pip: P('3 tientallen en 6 eenheden is?', ['36', '63', '9'], 0), trucs: ['G01'] },
        { id: 'blokken-3', titel: 'Honderdtallen erbij', doel: 'Ik bouw getallen tot 1000.',
          warm: [bw(4, 8), GE('blokken', 'medium')],
          film: [SC('Honderd blokjes is een grote plaat.', { model: 'blokken', st: { rijen: 10, kolommen: 10, kleur: 'a' } }), SC('Het getal 728. Links de zeven.', pl(728), J('Wat is de 7 in 728?', ['700', '70'], 0)),
            SC('Zeven platen, twee staven, acht blokjes.', pl(728)), SC('Zevenhonderd plus twintig plus acht.', tk('<div style="font-size:2.2em">700 + 20 + 8 = 728</div>'))],
          samen: S3(st, [hn(728), b3(3, 5, 1), b3(8, 0, 1)]),
          check: [hn(459), b3(6, 2, 7), b3(5, 0, 4)],
          extra: { film: [SC('Twee platen is tweehonderd.', pl(200)), SC('Tel er vijftien bij: 215.', pl(215))], q: [hn(300), b3(1, 2, 3), b3(4, 0, 0)] },
          zelf: { gen: 'rekenen/blokken', diff: 'hard', n: 6 },
          pip: P('Welk getal: 8 honderdtallen en 1 eenheid?', ['801', '81', '810'], 0), trucs: ['G24'] }
      ],
      proef: { n: 8, gen: ['rekenen/blokken'], mix: ['rekenen/cijfers', 'rekenen/groterkleiner'], items: [tn(84), en(58), bw(6, 7), b3(2, 4, 9)] }
    });
  }

  // ================= POORTGETAL =================
  {
    const st = ['Lees: groter of kleiner?', 'Zet ze op de lijn', 'Kies het goede poortje'];
    const pl4 = () => ({ model: 'plaats', st: { getal: '84', uit: true } });
    const gp = (a, b, groter = true) => { const hi = Math.max(a, b), lo = Math.min(a, b), good = groter ? hi : lo, bad = groter ? lo : hi;
      return C(`Poort! Welk getal is <b>${groter ? 'groter' : 'kleiner'}</b>: ${a} of ${b}?`, good, [bad], { beeld: bg(Math.max(0, lo - 2), hi + 2, [dot(lo), dot(hi)]), hint: `${st[0]} ${st[1]}.`,
        explain: `${st[1]}: ${hi} staat verder rechts. ${hi} is groter, ${lo} is kleiner. ${st[2]}: <b>${good}</b>.`, fouten: { [bad]: `Bijna! Lees nog eens: ${groter ? 'groter' : 'kleiner'}? ${bad} staat ${groter ? 'verder links' : 'verder rechts'}.` } }); };
    registerLes('rekenen/poortgetal', {
      aanpak: { naam: 'De Poort-aanpak', ezel: 'Lees, kijk op de lijn, kies', stappen: st,
        voorbeeld: { som: 'Welk getal is groter: 5 of 8?', regels: ['Lees: groter!', 'Zet ze op de lijn: 8 staat rechts', 'Kies het goede poortje: 8'] } },
      lessen: [
        { id: 'poortgetal-1', titel: 'Poortjes tot 10', doel: 'Ik kies het goede poortje tot 10.',
          warm: [GE('poortgetal', 'easy'), GE('groterkleiner', 'easy')],
          film: [SC('Een poortje vraagt: welk getal is groter?', tk('<div style="font-size:2.5em">🚪 5 of 8</div>')), SC('Lees eerst: groter of kleiner?', tk('<div style="font-size:2.5em">🚪 groter?</div>')),
            SC('Zet ze op de lijn. 8 staat rechts.', bg(0, 10, [dot(5), dot(8, 'ok')]), J('Welk poortje?', ['5', '8'], 1)), SC('Kies het goede poortje. Door!', tk('<div style="font-size:2.5em">🏃 8 ✔</div>'))],
          samen: S3(st, [gp(5, 8), gp(9, 4, false), gp(2, 7)]),
          check: [gp(3, 6), gp(8, 1, false), GE('poortgetal', 'easy')],
          extra: { film: [SC('Lees goed: kleiner!', tk('<div style="font-size:2.5em">🚪 kleiner?</div>')), SC('Het kleinste staat links.', bg(0, 6, [dot(2, 'ok'), dot(5)]))], q: [gp(1, 3), gp(4, 2, false), gp(2, 5)] },
          zelf: { gen: 'rekenen/poortgetal', diff: 'easy', n: 6 },
          pip: P('Wat lees je bij elke poort eerst?', ['Groter of kleiner?', 'De kleur'], 0), trucs: ['G27'] },
        { id: 'poortgetal-2', titel: 'Poortjes tot 20', doel: 'Ik kies de poortjes tot 20.',
          warm: [gp(4, 9), GE('poortgetal', 'medium')],
          film: [SC('Poort: 13 of 17, welk is kleiner?', tk('<div style="font-size:2.5em">🚪 13 of 17</div>')), SC('Lees: kleiner! Zet ze op de lijn.', bg(10, 20, [dot(13), dot(17)]), J('Welk staat links?', ['13', '17'], 0)),
            SC('Links is kleiner. Kies 13.', bg(10, 20, [dot(13, 'ok'), dot(17)])), SC('Door het poortje!', tk('<div style="font-size:2.5em">🏃 13 ✔</div>'))],
          samen: S3(st, [gp(13, 17, false), gp(19, 11), gp(12, 20, false)]),
          check: [gp(15, 8), gp(16, 14, false), GE('poortgetal', 'medium')],
          extra: { film: [SC('Tien en elf: elf is groter.', bg(8, 13, [dot(10), dot(11, 'ok')])), SC('Bij tien begint een nieuw tiental.', bg(8, 13, [dot(9), dot(10, 'ok')]))], q: [gp(11, 12), gp(15, 10, false), gp(18, 9)] },
          zelf: { gen: 'rekenen/poortgetal', diff: 'medium', n: 6 },
          pip: P('Welk getal is kleiner: 13 of 17?', ['13', '17'], 0), trucs: ['G27'] },
        { id: 'poortgetal-3', titel: 'Poortjes tot 100', doel: 'Ik kijk eerst naar de tientallen.',
          warm: [gp(14, 41), GE('poortgetal', 'hard')],
          film: [SC('Poort: 48 of 84, welk is groter?', tk('<div style="font-size:2.5em">🚪 48 of 84</div>')), SC('Lees: groter! Kijk naar de tientallen.', pl4(), J('Welk tiental is groter?', ['4', '8'], 1)),
            SC('Zet ze op de lijn. 84 staat rechts.', bg(40, 90, [dot(48), dot(84, 'ok')])), SC('Kies het goede poortje: 84.', tk('<div style="font-size:2.5em">🏃 84 ✔</div>'))],
          samen: S3(st, [gp(48, 84), gp(63, 36, false), gp(75, 79)]),
          check: [gp(27, 72), gp(91, 19, false), GE('poortgetal', 'hard')],
          extra: { film: [SC('Eerst de tientallen vergelijken.', bg(0, 60, [dot(25), dot(52, 'ok')])), SC('Zelfde tiental? Kijk naar de eenheden.', bg(30, 40, [dot(34), dot(37, 'ok')]))], q: [gp(21, 12), gp(55, 45, false), gp(33, 38)] },
          zelf: { gen: 'rekenen/poortgetal', diff: 'hard', n: 6 },
          pip: P('Waar kijk je eerst naar bij 48 en 84?', ['De tientallen', 'De eenheden'], 0), trucs: ['G27'] }
      ],
      proef: { n: 8, gen: ['rekenen/poortgetal'], mix: ['rekenen/groterkleiner', 'rekenen/volgorde'], items: [gp(6, 9), gp(14, 18, false), gp(52, 25), gp(67, 76, false)] }
    });
  }

  // ================= ECHO =================
  {
    const st = ['Luister goed naar de klanken', 'Zeg de kleuren zacht na', 'Speel ze in dezelfde volgorde'];
    const COL = ['rood', 'oranje', 'groen', 'blauw'], BOL = ['🔴', '🟠', '🟢', '🔵'], ORD = ['eerste', 'tweede', 'derde', 'vierde', 'vijfde', 'zesde'];
    const sh = seq => tk(`<div class="patrow">${seq.map(i => `<span>${BOL[i]}</span>`).join('')}</div>`);
    const nm = seq => seq.map(i => COL[i]).join(' – ');
    const ek = (seq, k) => { const g = COL[seq[k]], fo = {};
      if (k > 0 && COL[seq[k - 1]] !== g) fo[COL[seq[k - 1]]] = 'Bijna! Dat is de klank ervoor. Zeg de kleuren zacht na.';
      return C(`Je hoort: <b>${nm(seq)}</b>. Welke klank is de <b>${ORD[k]}</b>?`, g, [...(k > 0 && COL[seq[k - 1]] !== g ? [COL[seq[k - 1]]] : []), ...COL.filter(c => c !== g && !(k > 0 && c === COL[seq[k - 1]]))].slice(0, 2), { beeld: sh(seq), hint: `${st[1]}. Tel mee tot de ${ORD[k]}.`, explain: `${nm(seq)}: de ${ORD[k]} is <b>${g}</b>.`, fouten: fo }); };
    const el = seq => N(`Je hoort: <b>${nm(seq)}</b>. Hoeveel klanken zijn dat?`, seq.length, { beeld: sh(seq), hint: `${st[0]}. ${st[1]}.`, explain: `Er zijn <b>${seq.length}</b> klanken.`, fouten: { [seq.length + 1]: 'Bijna! Tel nog eens, één voor één.', [seq.length - 1]: 'Kijk nog eens… Je telde er één te weinig.' } });
    const gr = seq => N(`Je hoort <b>${seq.length}</b> klanken. Zet ze in groepjes van 2. Hoeveel groepjes?`, seq.length / 2, { beeld: sh(seq), hint: `${st[1]}: twee, twee, twee.`, explain: `${seq.length} klanken in groepjes van 2 is <b>${seq.length / 2}</b> groepjes.`, fouten: { [seq.length]: 'Bijna! Dat zijn alle klanken. Hoeveel groepjes van 2?' } });
    registerLes('rekenen/echo', {
      aanpak: { naam: 'De Echo-aanpak', ezel: 'Luister – Zeg – Speel', stappen: st,
        voorbeeld: { som: '🔴🟢🔵', regels: ['Luister: drie klanken', 'Zeg zacht na: rood, groen, blauw', 'Speel: rood, groen, blauw'] } },
      lessen: [
        { id: 'echo-1', titel: 'Echo met drie klanken', doel: 'Ik speel drie klanken na.',
          warm: [GE('echo', 'easy'), GE('patroon', 'easy')],
          film: [SC('Luister goed: rood, groen, blauw.', sh([0, 2, 3])), SC('Zeg de kleuren zacht na.', sh([0, 2, 3]), J('Wat was de tweede klank?', ['groen', 'blauw'], 0)), SC('Speel ze in dezelfde volgorde.', sh([0, 2, 3])), SC('Een echo klinkt precies hetzelfde.', tk('<div style="font-size:3em">🏔️ 🔴🟢🔵 …🔴🟢🔵</div>'))],
          samen: S3(st, [ek([0, 2, 3], 1), ek([1, 1, 3], 2), el([2, 0, 3])]),
          check: [ek([3, 0, 1], 0), ek([2, 2, 0], 2), GE('echo', 'easy')],
          extra: { film: [SC('Twee klanken: rood, oranje.', sh([0, 1])), SC('Zeg na: rood, oranje.', sh([0, 1]))], q: [ek([0, 1], 1), ek([2, 3], 0), el([1, 2])] },
          zelf: { gen: 'rekenen/echo', diff: 'easy', n: 6 },
          pip: P('Wat doe je eerst bij de echo?', ['Goed luisteren', 'Meteen spelen'], 0), trucs: ['X06'] },
        { id: 'echo-2', titel: 'Langere echo en groepjes', doel: 'Ik onthoud vier klanken in groepjes.',
          warm: [ek([1, 3, 0], 1), GE('echo', 'medium')],
          film: [SC('Vier klanken: rood, oranje, groen, blauw.', sh([0, 1, 2, 3])), SC('Maak groepjes van twee.', tk('<div style="font-size:3em">🔴🟠 | 🟢🔵</div>'), J('Hoeveel groepjes?', ['2', '4'], 0)),
            SC('Zeg zacht na: eerst een groepje, dan het volgende.', tk('<div style="font-size:3em">🔴🟠 … 🟢🔵</div>')), SC('Speel ze in dezelfde volgorde.', sh([0, 1, 2, 3]))],
          samen: S3(st, [ek([0, 1, 2, 3], 3), gr([3, 3, 0, 1]), el([2, 1, 0, 3, 1])]),
          check: [ek([1, 0, 3, 2], 2), gr([0, 0, 2, 2, 1, 1]), GE('echo', 'medium')],
          extra: { film: [SC('Drie klanken zijn makkelijk.', sh([0, 1, 2])), SC('Een vierde erbij: groepje maken.', sh([0, 1, 2, 3]))], q: [ek([0, 1, 2, 3], 0), el([3, 3, 1, 0]), gr([0, 1, 2, 3])] },
          zelf: { gen: 'rekenen/echo', diff: 'medium', n: 6 },
          pip: P('Hoe onthoud je vier klanken?', ['In groepjes van twee', 'Niet zeggen'], 0), trucs: ['X04'] },
        { id: 'echo-3', titel: 'Echo met zes klanken', doel: 'Ik speel zes klanken precies na.',
          warm: [gr([2, 0, 1, 3]), GE('echo', 'hard')],
          film: [SC('Zes klanken. Dat lijkt veel!', sh([3, 1, 2, 0, 3, 0])), SC('Maak drie groepjes van twee.', tk('<div style="font-size:2.5em">🔵🟠 | 🟢🔴 | 🔵🔴</div>'), J('Hoeveel groepjes?', ['3', '6'], 0)),
            SC('Zeg de groepjes zacht na.', tk('<div style="font-size:2.5em">🔵🟠 … 🟢🔴 … 🔵🔴</div>')), SC('Speel ze in dezelfde volgorde.', sh([3, 1, 2, 0, 3, 0]))],
          samen: S3(st, [ek([3, 1, 2, 0, 3, 0], 4), gr([3, 1, 2, 0, 3, 0]), el([0, 2, 1, 3, 3, 2])]),
          check: [ek([2, 0, 3, 1, 1, 0], 5), gr([1, 0, 2, 3, 0, 3]), GE('echo', 'hard')],
          extra: { film: [SC('Vier klanken in twee groepjes.', sh([0, 1, 2, 3])), SC('Dan nog één groepje erbij.', sh([0, 1, 2, 3, 0, 1]))], q: [ek([0, 1, 2, 3, 0, 1], 4), gr([0, 1, 2, 3, 0, 1]), el([3, 2, 1, 0, 1])] },
          zelf: { gen: 'rekenen/echo', diff: 'hard', n: 6 },
          pip: P('Zes klanken in groepjes van 2: hoeveel groepjes?', ['3', '2', '6'], 0), trucs: ['X04', 'X06'] }
      ],
      proef: { n: 8, gen: ['rekenen/echo'], mix: ['rekenen/patroon', 'rekenen/tellen'], items: [ek([0, 3, 1], 1), el([1, 2, 0, 3]), gr([2, 2, 3, 0]), ek([3, 0, 2, 1, 1], 3)] }
    });
  }

  // ================= PAREN =================
  {
    const st = ['Zoek het makkelijkste paar', 'Leg dat paar weg', 'Zoek in wat overblijft'];
    const hint = `${st[0]}. ${st[1]}. ${st[2]}.`;
    const PICS = [['🐟', 'vis'], ['🐝', 'bij'], ['🍐', 'peer'], ['🥚', 'ei'], ['🐮', 'koe'], ['🚌', 'bus'], ['🌳', 'boom'], ['🧦', 'sok'], ['🐱', 'kat'], ['🌙', 'maan'], ['🐭', 'muis']];
    const pw = i => { const [p, w] = PICS[i % PICS.length]; return C(`Welk woord hoort bij ${p}?`, w, [PICS[(i + 3) % PICS.length][1], PICS[(i + 7) % PICS.length][1]], { beeld: tk(`<div style="font-size:4em">${p}</div>`), hint, explain: `${p} = <b>${w}</b>.` }); };
    const hf = n => N(`Welk getal hoort bij <b>helft van ${n}</b>?`, n / 2, { hint: `${st[0]}. Verdeel ${n} eerlijk in twee.`, explain: `De helft van ${n} is <b>${n / 2}</b>, want ${n / 2} + ${n / 2} = ${n}.`, fouten: { [n * 2]: 'Bijna! Dat is het dubbele. Je zoekt de helft.' } });
    const db = n => N(`Welk getal hoort bij <b>dubbel van ${n}</b>?`, n * 2, { hint: `${st[0]}. Tel ${n} twee keer.`, explain: `Dubbel ${n} is ${n} + ${n} = <b>${n * 2}</b>.`, fouten: { [n / 2]: 'Bijna! Dat is de helft. Je zoekt het dubbele.' } });
    const sm = (t, a) => C(`Welke som hoort bij <b>${t}</b>?`, `${a} + ${t - a}`, [`${a} + ${t - a + 1}`, `${a + 1} + ${t - a + 1}`], { hint, explain: `${a} + ${t - a} = ${t}. ${st[1]}.`, fouten: {} });
    registerLes('rekenen/paren', {
      aanpak: { naam: 'De Makkelijk-eerst-aanpak', ezel: 'Makkelijk eerst, de rest volgt vanzelf', stappen: st,
        voorbeeld: { som: '🐟 🐝 🍐 en vis, bij, peer', regels: ['Zoek het makkelijkste paar: 🐟 = vis', 'Leg dat paar weg', 'Zoek in wat overblijft: 🐝 = bij, 🍐 = peer'] } },
      lessen: [
        { id: 'paren-1', titel: 'Plaatje en woord', doel: 'Ik zoek bij elk plaatje het woord.',
          warm: [GE('paren', 'easy'), pw(0)],
          film: [SC('Vijf plaatjes en vijf woorden.', tk('<div style="font-size:2.5em">🐟 🐝 🍐 | vis bij peer</div>')), SC('Zoek het makkelijkste paar. Vis!', tk('<div style="font-size:2.5em">🐟 = vis</div>'), J('Welk woord hoort bij 🐝?', ['bij', 'peer'], 0)),
            SC('Leg dat paar weg.', tk('<div style="font-size:2.5em">🐝 🍐 | bij peer</div>')), SC('Zoek in wat overblijft. Het wordt makkelijker.', tk('<div style="font-size:2.5em">🐝 = bij · 🍐 = peer</div>'))],
          samen: S3(st, [pw(1), pw(5), pw(8)]),
          check: [pw(2), pw(4), GE('paren', 'easy')],
          extra: { film: [SC('Twee plaatjes, twee woorden.', tk('<div style="font-size:2.5em">🐱 🐮 | koe kat</div>')), SC('Eén paar weg, het laatste volgt.', tk('<div style="font-size:2.5em">🐱 = kat · 🐮 = koe</div>'))], q: [pw(3), pw(6), pw(9)] },
          zelf: { gen: 'rekenen/paren', diff: 'easy', n: 6 },
          pip: P('Waar begin je bij paren?', ['Het makkelijkste paar', 'Het moeilijkste paar'], 0), trucs: ['X06'] },
        { id: 'paren-2', titel: 'Dubbel en helft', doel: 'Ik zoek dubbel en helft samen.',
          warm: [pw(10), GE('paren', 'medium')],
          film: [SC('Dubbel van 4 hoort bij 8.', tk('<div style="font-size:2.5em">dubbel 4 = 8</div>')), SC('Zoek het makkelijkste paar.', tk('<div style="font-size:2.5em">helft van 10 = ?</div>'), J('Wat is de helft van 10?', ['5', '20'], 0)),
            SC('Leg dat paar weg.', tk('<div style="font-size:2.5em">helft 10 = 5 ✔</div>')), SC('Zoek in wat overblijft.', tk('<div style="font-size:2.5em">dubbel 4 = 8 ✔</div>'))],
          samen: S3(st, [hf(10), db(6), hf(14)]),
          check: [db(7), hf(18), db(9)],
          extra: { film: [SC('Dubbel is twee keer hetzelfde.', tk('<div style="font-size:2.5em">3 + 3 = 6</div>')), SC('Helft is eerlijk delen.', tk('<div style="font-size:2.5em">6 : 2 = 3</div>'))], q: [hf(6), db(4), hf(8)] },
          zelf: { gen: 'rekenen/paren', diff: 'medium', n: 6 },
          pip: P('Wat is de helft van 12?', ['6', '24', '10'], 0), trucs: ['T15'] },
        { id: 'paren-3', titel: 'Sommen en uitkomsten', doel: 'Ik zoek sommen die bij elkaar horen.',
          warm: [hf(16), GE('paren', 'hard')],
          film: [SC('Welke som hoort bij tien?', tk('<div style="font-size:2.5em">6 + 4 | 7 + 4</div>')), SC('Zoek het makkelijkste paar.', tk('<div style="font-size:2.5em">6 + 4 = 10</div>'), J('Welke som is samen 10?', ['6 + 4', '7 + 4'], 0)),
            SC('Leg dat paar weg.', tk('<div style="font-size:2.5em">6 + 4 ✔ = 10</div>')), SC('Zoek in wat overblijft.', tk('<div style="font-size:2.5em">7 + 4 = 11</div>'))],
          samen: S3(st, [sm(10, 6), sm(12, 7), sm(15, 8)]),
          check: [sm(9, 5), sm(14, 6), hf(20)],
          extra: { film: [SC('Vijf plus vijf is tien.', tk('<div style="font-size:2.5em">5 + 5 = 10</div>')), SC('Vijf plus zes is elf.', tk('<div style="font-size:2.5em">5 + 6 = 11</div>'))], q: [sm(8, 3), sm(10, 2), sm(7, 4)] },
          zelf: { gen: 'rekenen/paren', diff: 'hard', n: 6 },
          pip: P('Welke som hoort bij 12?', ['7 + 5', '7 + 6', '8 + 5 + 1'], 0), trucs: ['G22'] }
      ],
      proef: { n: 8, gen: ['rekenen/paren'], mix: ['rekenen/splitsen', 'rekenen/patroon'], items: [pw(2), hf(12), db(8), sm(11, 4)] }
    });
  }

  // ================= VERBIND =================
  {
    const st = ['Zeg de tafel hardop', 'Zoek het kleinste getal', 'Verbind met het volgende getal'];
    const hint = `${st[0]}. ${st[1]}.`;
    const vt = (n, k = 3) => { const seq = []; for (let i = 1; i <= k; i++) seq.push(n * i); const last = n * k, ans = n * (k + 1);
      const hops = seq.map((v, i) => ({ from: i ? seq[i - 1] : 0, to: v, label: '+' + n }));
      return N(`Tafel van ${n}: <b>${seq.join(', ')}, ?</b>`, ans, { beeld: bg(0, ans, seq.map(v => dot(v)), hops), hint: `${st[0]}: ${n}, ${n * 2}, ${n * 3}…`, explain: `${st[0]}. Elke stap is +${n}. ${last} + ${n} = <b>${ans}</b>.`,
        fouten: { [last + 1]: `Bijna! Elke stap is ${n}, niet 1.`, [ans + n]: 'Kijk nog eens… Maar één stap verder.' } }); };
    const niet = n => { const odd = n * 3 + 1; return C(`Welk getal hoort <b>niet</b> bij de tafel van ${n}?`, odd, [n * 2, n * 3, n * 4], { hint, explain: `${st[0]}: ${n}, ${n * 2}, ${n * 3}, ${n * 4}. ${odd} zit er niet tussen: <b>${odd}</b>.`, fouten: {} }); };
    registerLes('rekenen/verbind', {
      aanpak: { naam: 'De Tafel-sprong-aanpak', ezel: 'Spring met de tafel, van klein naar groot', stappen: st,
        voorbeeld: { som: 'Tafel van 5', regels: ['Zeg de tafel: 5, 10, 15, 20', 'Zoek het kleinste getal: 5', 'Verbind met het volgende getal: 10'] } },
      lessen: [
        { id: 'verbind-1', titel: 'De tafels van 10 en 5', doel: 'Ik verbind de tafel van 10 en 5.',
          warm: [GE('verbind', 'easy'), vt(10, 2)],
          film: [SC('De tafel van tien springt met tien.', bg(0, 40, [dot(10), dot(20), dot(30)], [{ from: 0, to: 10, label: '+10' }, { from: 10, to: 20, label: '+10' }, { from: 20, to: 30, label: '+10' }])), SC('Zeg de tafel hardop: 10, 20, 30.', bg(0, 40, [dot(10), dot(20), dot(30)]), J('Wat komt na 30?', ['40', '31'], 0)),
            SC('Zoek het kleinste getal. Verbind met het volgende.', bg(0, 40, [dot(10, 'ok'), dot(20), dot(30), dot(40)])), SC('Tafel van vijf springt met vijf.', bg(0, 25, [dot(5), dot(10), dot(15), dot(20), dot(25)]))],
          samen: S3(st, [vt(10), vt(5), niet(5)]),
          check: [vt(10, 4), vt(5, 4), niet(10)],
          extra: { film: [SC('Tien, twintig, dertig…', bg(0, 40, [dot(10), dot(20), dot(30)])), SC('Elke sprong is tien.', bg(0, 40, [dot(10), dot(20, 'ok')], [{ from: 10, to: 20, label: '+10' }]))], q: [vt(10, 2), vt(5, 2), vt(10, 3)] },
          zelf: { gen: 'rekenen/verbind', diff: 'easy', n: 6 },
          pip: P('Wat komt na 15 in de tafel van 5?', ['20', '16', '25'], 0), trucs: ['T06', 'T17'] },
        { id: 'verbind-2', titel: 'De tafels van 2 en 3', doel: 'Ik verbind de tafel van 2 en 3.',
          warm: [vt(5, 3), GE('verbind', 'medium')],
          film: [SC('De tafel van twee springt met twee.', bg(0, 12, [dot(2), dot(4), dot(6)], [{ from: 0, to: 2, label: '+2' }, { from: 2, to: 4, label: '+2' }, { from: 4, to: 6, label: '+2' }])), SC('Zeg de tafel hardop: 2, 4, 6.', bg(0, 12, [dot(2), dot(4), dot(6)]), J('Wat komt na 6?', ['8', '7'], 0)),
            SC('Zoek het kleinste getal. Verbind met het volgende.', bg(0, 15, [dot(3, 'ok'), dot(6), dot(9), dot(12)])), SC('Tafel van drie springt met drie.', bg(0, 15, [dot(3), dot(6), dot(9), dot(12), dot(15)]))],
          samen: S3(st, [vt(2), vt(3), niet(3)]),
          check: [vt(2, 5), vt(3, 4), niet(2)],
          extra: { film: [SC('Twee, vier, zes, acht.', bg(0, 10, [dot(2), dot(4), dot(6), dot(8)])), SC('Elke sprong is twee.', bg(0, 10, [dot(6), dot(8, 'ok')], [{ from: 6, to: 8, label: '+2' }]))], q: [vt(2, 2), vt(3, 2), vt(2, 4)] },
          zelf: { gen: 'rekenen/verbind', diff: 'medium', n: 6 },
          pip: P('Wat komt na 9 in de tafel van 3?', ['12', '10', '18'], 0), trucs: ['T12'] },
        { id: 'verbind-3', titel: 'De tafels van 4 en 6', doel: 'Ik verbind grotere tafels.',
          warm: [vt(3, 5), GE('verbind', 'hard')],
          film: [SC('De tafel van vier springt met vier.', bg(0, 20, [dot(4), dot(8), dot(12)], [{ from: 0, to: 4, label: '+4' }, { from: 4, to: 8, label: '+4' }, { from: 8, to: 12, label: '+4' }])), SC('Zeg de tafel hardop: 4, 8, 12.', bg(0, 20, [dot(4), dot(8), dot(12)]), J('Wat komt na 12?', ['16', '14'], 0)),
            SC('Dubbel dubbel: vier is twee keer twee.', tk('<div style="font-size:2.5em">3 × 4 = dubbel dubbel 3 = 12</div>')), SC('Zoek het kleinste getal. Verbind met het volgende.', bg(0, 24, [dot(6, 'ok'), dot(12), dot(18), dot(24)]))],
          samen: S3(st, [vt(4), vt(6), niet(4)]),
          check: [vt(4, 5), vt(6, 4), niet(6)],
          extra: { film: [SC('Vier, acht, twaalf.', bg(0, 16, [dot(4), dot(8), dot(12)])), SC('Elke sprong is vier.', bg(0, 16, [dot(12), dot(16, 'ok')], [{ from: 12, to: 16, label: '+4' }]))], q: [vt(4, 2), vt(6, 2), vt(4, 4)] },
          zelf: { gen: 'rekenen/verbind', diff: 'hard', n: 6 },
          pip: P('Wat komt na 18 in de tafel van 6?', ['24', '20', '21'], 0), trucs: ['T08', 'T10'], verbinding: 'keer-sprongen' }
      ],
      proef: { n: 8, gen: ['rekenen/verbind'], mix: ['rekenen/patroon', 'rekenen/tot20'], items: [vt(5), vt(3, 4), niet(4), vt(10, 5)] }
    });
  }

  // ================= LAB (groep 5-8) =================
  {
    const st = ['Hoeveel vakjes in totaal?', 'Wat is het deel?', 'Kleur of plaats het deel'];
    const hint = `${st[0]} ${st[1]}`;
    const RS = { 100: [10, 10], 50: [5, 10], 20: [4, 5], 40: [4, 10] };
    const rooster = (tot, k) => ({ model: 'blokken', st: { rijen: RS[tot][0], kolommen: RS[tot][1], kleur: 'a', split: k } });
    const pr = (p, tot = 100) => { const a = tot * p / 100, fo = {}; if (a !== p) fo[p] = 'Bijna! Dat is het percentage. Reken uit hoeveel vakjes dat is van dit rooster.';
      return N(`Een rooster heeft ${tot} vakjes. Je kleurt ${p}%. Hoeveel vakjes kleur je?`, a, { beeld: rooster(tot, 1), hint, explain: `${st[0]} ${tot}. ${st[1]} ${p}% = ${p} van elke 100, dus ${a} van ${tot}. ${st[2]}: <b>${a}</b> vakjes.`, fouten: fo }); };
    const fr = (t, n, tot) => { const a = tot / n * t;
      return N(`Een rooster heeft ${tot} vakjes. Je kleurt ${t}/${n}. Hoeveel vakjes kleur je?`, a, { beeld: rooster(tot, 1), hint, explain: `${st[0]} ${tot}. ${st[1]} ${tot} : ${n} = ${tot / n} is 1/${n}. Keer ${t} = <b>${a}</b>.`, fouten: { ...(t > 1 ? { [tot / n]: `Bijna! Dat is maar 1/${n}. Je moet er ${t} kleuren.` } : {}), ...(t !== a ? { [t]: 'Bijna! Dat is de teller. Hoeveel vakjes is dat in dit rooster?' } : {}), [n]: 'Bijna! Dat is de noemer. Deel het rooster in zo veel gelijke stukken.', [tot]: 'Bijna! Dat is het hele rooster. Je kleurt maar een deel.' } }); };
    const fp = (t, n) => N(`${t}/${n} van het rooster is hoeveel procent?`, 100 * t / n, { unit: '%', beeld: tk(`<div style="font-size:2em">${t}/${n} = ?%</div>`), hint: `${st[0]} 100. ${st[1]}`, explain: `100 : ${n} = ${100 / n} is 1/${n}. Keer ${t} = <b>${100 * t / n}%</b>.`, trick: 'B12' });
    const hs = v => { const txt = v % 10 === 0 ? `0,${v / 10}` : `0,${String(v).padStart(2, '0')}`; return N(`${txt} is hoeveel honderdsten?`, v, { beeld: { model: 'strook', st: { stroken: [{ n: 10, kleur: Array.from({ length: Math.floor(v / 10) }, (_, i) => i), label: txt }], onder: ['0', '1'] } }, hint: `${st[0]} 100. ${st[1]}`, explain: `${txt} = ${v}/100. Dus <b>${v}</b> honderdsten.`, fouten: { [v / 10]: 'Bijna! Dat zijn de tienden. Je zoekt de honderdsten.' } }); };
    const gd = (a, b) => { const A = a.toString().replace('.', ','), B = b.toString().replace('.', ','), big = Math.max(a, b), sm = Math.min(a, b), g = big.toString().replace('.', ','), s = sm.toString().replace('.', ',');
      return C(`Welk getal is groter: ${A} of ${B}?`, g, [s], { hint: 'Schrijf ze met evenveel cijfers achter de komma.', explain: `${g} is groter dan ${s}.`, fouten: { [s]: 'Bijna! Maak ze even lang met een nul: 0,4 = 0,40. Dan zie je het.' }, trick: 'B01' }); };
    registerLes('rekenen/lab', {
      aanpak: { naam: 'De Totaal-Deel-Kleur-aanpak', ezel: 'Totaal – Deel – Kleur', stappen: st,
        voorbeeld: { som: '25% van 20 vakjes', regels: ['Totaal: 20 vakjes', 'Deel: 25% = 1/4, dus 20 : 4 = 5', 'Kleur of plaats het deel: 5 vakjes', 'Check: 4 × 5 = 20 ✓'] } },
      lessen: [
        { id: 'lab-1', titel: 'Procenten op het rooster', doel: 'Ik kleur procenten op een rooster.',
          warm: [GE('lab', 'easy'), pr(50)],
          film: [SC('Een rooster van 100 vakjes. Dat is het totaal.', { model: 'blokken', st: { rijen: 10, kolommen: 10, kleur: 'a' } }), SC('Eén procent is één vakje van de honderd.', { model: 'blokken', st: { rijen: 10, kolommen: 10, kleur: 'a', split: 1 } }, J('Hoeveel vakjes is 30%?', ['30', '3'], 0)),
            SC('Bij 50 vakjes is 50% de helft: 25.', { model: 'blokken', st: { rijen: 5, kolommen: 10, kleur: 'a', split: 5 } }), SC('Kleur het deel. Check: tel de vakjes.', { model: 'blokken', st: { rijen: 10, kolommen: 10, kleur: 'a', split: 3 } })],
          samen: S3(st, [pr(30), pr(25, 20), pr(50, 40)]),
          check: [pr(60), pr(10, 50), GE('lab', 'easy')],
          extra: { film: [SC('Honderd vakjes: 10% is tien.', { model: 'blokken', st: { rijen: 10, kolommen: 10, kleur: 'a', split: 1 } }), SC('Eén rij van tien is 10%.', { model: 'blokken', st: { rijen: 10, kolommen: 10, kleur: 'a', split: 1 } })], q: [pr(10), pr(20), pr(50, 20)] },
          zelf: { gen: 'rekenen/lab', diff: 'easy', n: 6 },
          pip: P('Hoeveel vakjes is 40% van 100?', ['40', '4', '60'], 0), trucs: ['B22', 'B12'] },
        { id: 'lab-2', titel: 'Breuken op het rooster', doel: 'Ik kleur breuken en zeg het procent.',
          warm: [pr(20), GE('lab', 'medium')],
          film: [SC('Een taart in vier stukken. Dat is het totaal.', { model: 'taart', st: { n: 4, kleur: [] } }), SC('Het deel: drie van de vier.', { model: 'taart', st: { n: 4, kleur: [0, 1, 2] } }, J('Hoeveel procent is 3/4?', ['75%', '34%'], 0)),
            SC('Eén kwart is 25%. Drie kwart is 75%.', { model: 'taart', st: { n: 4, kleur: [0, 1, 2] } }), SC('Kleur het deel: 3/4 van 20 is 15 vakjes.', { model: 'blokken', st: { rijen: 4, kolommen: 5, kleur: 'a', split: 3 } })],
          samen: S3(st, [fr(1, 4, 20), fr(3, 4, 40), fp(1, 2)]),
          check: [fr(2, 5, 50), fp(3, 4), fp(1, 5)],
          extra: { film: [SC('Een halve taart is 50%.', { model: 'taart', st: { n: 2, kleur: [0] } }), SC('Een kwart taart is 25%.', { model: 'taart', st: { n: 4, kleur: [0] } })], q: [fp(1, 2), fp(1, 4), fr(1, 2, 20)] },
          zelf: { gen: 'rekenen/lab', diff: 'medium', n: 6 },
          pip: P('Hoeveel procent is 1/4?', ['25%', '14%', '40%'], 0), trucs: ['B12', 'B22'] },
        { id: 'lab-3', titel: 'Kommagetallen op de lijn', doel: 'Ik plaats kommagetallen tussen 0 en 1.',
          warm: [hs(50), GE('lab', 'medium')],
          film: [SC('Een lijn van 0 tot 1. Dat is het totaal.', { model: 'strook', st: { stroken: [{ n: 10, kleur: [], label: '' }], onder: ['0', '1'] } }), SC('Het deel: 0,3 is drie tienden.', { model: 'strook', st: { stroken: [{ n: 10, kleur: [0, 1, 2], label: '0,3' }], onder: ['0', '1'] } }, J('Hoeveel honderdsten is 0,3?', ['30', '3'], 0)),
            SC('0,3 is 30 honderdsten. Plaats het deel.', { model: 'strook', st: { stroken: [{ n: 10, kleur: [0, 1, 2], label: '0,3 = 30/100' }], onder: ['0', '1'] } }), SC('Met een nul erbij zie je wie groter is.', tk('<div style="font-size:2em">0,4 = 0,40 &gt; 0,35</div>'))],
          samen: S3(st, [hs(30), hs(25), gd(0.4, 0.35)]),
          check: [hs(70), hs(5), gd(0.6, 0.58)],
          extra: { film: [SC('Een tiende is één stukje van tien.', { model: 'strook', st: { stroken: [{ n: 10, kleur: [0], label: '0,1' }], onder: ['0', '1'] } }), SC('Vijf tienden is de helft: 0,5.', { model: 'strook', st: { stroken: [{ n: 10, kleur: [0, 1, 2, 3, 4], label: '0,5' }], onder: ['0', '1'] } })], q: [hs(10), hs(40), gd(0.2, 0.19)] },
          zelf: { gen: 'rekenen/lab', diff: 'hard', n: 6 },
          pip: P('Wat is groter: 0,4 of 0,35?', ['0,4', '0,35'], 0), trucs: ['B13', 'B21'] }
      ],
      proef: { n: 10, gen: ['rekenen/lab'], mix: ['rekenen/breuken', 'rekenen/procenten'], items: [pr(30), fr(3, 4, 40), fp(1, 4), hs(60), gd(0.7, 0.65)] }
    });
  }

  // ================= EINDTOETS (groep 7-8) =================
  {
    const st = ['Lees de vraag twee keer', 'Schat het antwoord', 'Reken in stappen', 'Check met de omgekeerde som'];
    const rd = n => Math.round(n / 10) * 10;
    const delen = b => [Math.floor(b / 100) * 100, Math.floor(b % 100 / 10) * 10, b % 10].filter(x => x > 0);
    const ps = (a, b) => { let c = a; const r = delen(b).map(d => { c += d; return `+ ${d} = ${c}`; });
      return N(`${a} + ${b} =`, a + b, { hint: `${st[1]}: ${rd(a)} + ${rd(b)} ≈ ${rd(a) + rd(b)}. ${st[2]}.`, explain: `${st[1]}: ongeveer ${rd(a) + rd(b)}. ${st[2]}: ${a} ${r.join(' ')}. ${st[3]}: ${a + b} − ${b} = ${a} ✓`,
        fouten: { [a + b + 10]: 'Bijna! Check met de omgekeerde som: je zit 10 te hoog.', [a + b - 10]: 'Bijna! Check met de omgekeerde som: je zit 10 te laag.', [a + b + 100]: 'Bijna! Schat eerst: je zit 100 te hoog.' }, trick: 'G02' }); };
    const ms = (a, b) => { let c = a; const r = delen(b).map(d => { c -= d; return `− ${d} = ${c}`; });
      return N(`${a} − ${b} =`, a - b, { hint: `${st[1]}: ${rd(a)} − ${rd(b)} ≈ ${rd(a) - rd(b)}. ${st[2]}.`, explain: `${st[1]}: ongeveer ${rd(a) - rd(b)}. ${st[2]}: ${a} ${r.join(' ')}. ${st[3]}: ${a - b} + ${b} = ${a} ✓`,
        fouten: { [a - b + 10]: 'Bijna! Check met de omgekeerde som: je zit 10 te hoog.', [a - b - 10]: 'Bijna! Check met de omgekeerde som: je zit 10 te laag.' }, trick: 'G03' }); };
    const km = (a, t) => N(`${a} × ${t} =`, a * t, { hint: `${st[2]}: ${a} × ${t / 10} en dan × 10.`, explain: `${st[2]}: ${a} × ${t / 10} = ${a * t / 10}, dan × 10 = <b>${a * t}</b>. ${st[3]}: ${a * t} : ${t} = ${a} ✓`, fouten: { [a * t / 10]: 'Bijna! Je liet een nul weg. Check met schatten.', [a * t * 10]: 'Bijna! Eén nul te veel. Check met schatten.' }, trick: 'T19' });
    const gem = arr => { const s = arr.reduce((x, y) => x + y, 0), g = s / arr.length;
      return N(`Zo veel kilometer fietste Nova in ${arr.length} dagen: <b>${arr.join(', ')}</b>. Wat is het <b>gemiddelde</b>?`, g, { hint: `${st[2]}: alles optellen, dan delen door ${arr.length}.`, explain: `${arr.join(' + ')} = ${s}. ${s} : ${arr.length} = <b>${g}</b>. ${st[3]}: ${g} × ${arr.length} = ${s} ✓`, fouten: { [s]: `Bijna! Dat is het totaal. Deel nog door ${arr.length}.` }, trick: 'G31' }); };
    const kans = (r, b) => C(`In een zak zitten <b>${r}</b> rode en <b>${b}</b> blauwe knikkers. Je pakt er één zonder te kijken. Wat is de kans op <b>rood</b>?`, `${r} van de ${r + b}`, [`${r} van de ${b}`, `${b} van de ${r + b}`], { hint: `${st[2]}: tel eerst alle knikkers.`, explain: `Totaal ${r + b}. Rood ${r}. Kans: <b>${r} van de ${r + b}</b>.` });
    const wg = (k, p, bet) => N(`Je koopt ${k} flessen water van € ${p} per fles. Je betaalt met € ${bet}. Hoeveel wisselgeld krijg je?`, bet - k * p, { unit: '€', hint: `${st[2]}: eerst ${k} × ${p}, dan tel op vanaf de prijs.`, explain: `${k} × ${p} = ${k * p}. ${bet} − ${k * p} = <b>${bet - k * p}</b>. ${st[3]}: ${k * p} + ${bet - k * p} = ${bet} ✓`, fouten: { [k * p]: 'Bijna! Dat is wat je betaalt. Hoeveel krijg je terug?' }, trick: 'M18' });
    const eh = (k, naar) => naar === 'g' ? N(`${k} kg = ? gram`, k * 1000, { unit: 'g', hint: '1 kg = 1000 gram.', explain: `${k} × 1000 = <b>${k * 1000}</b> gram.`, fouten: { [k * 100]: 'Bijna! 1 kilo is 1000 gram, niet 100.' }, trick: 'M03' }) : N(`${k} uur = ? minuten`, k * 60, { unit: 'min', hint: '1 uur = 60 minuten.', explain: `${k} × 60 = <b>${k * 60}</b> minuten.`, fouten: { [k * 100]: 'Bijna! Een uur heeft 60 minuten, niet 100.' }, trick: 'M12' });
    const kl = (h, m, plus) => { const t = h * 60 + m + plus, H = Math.floor(t / 60) % 12 || 12, M = t % 60, f = (x, y) => `${x}:${String(y).padStart(2, '0')}`, g = f(H, M);
      return C(`Het is ${f(h, m)}. Hoe laat is het over <b>${plus} minuten</b>?`, g, [f(h, (m + plus) % 60), f(H, (M + 30) % 60)], { beeld: { model: 'klok', st: { h, m } }, hint: `${st[2]}: eerst naar het hele uur, dan de rest.`, explain: `${f(h, m)} + ${plus} min = <b>${g}</b>.`, trick: 'M14' }); };
    const gl = list => { const s = list.reduce((x, y) => x + y, 0) / 100; return N(`Hoeveel euro is dit samen?`, s, { unit: '€', beeld: { model: 'geld', st: { centen: list } }, hint: `${st[2]}: grootste eerst, dan optellen.`, explain: `${list.map(c => c / 100).join(' + ')} = <b>${s}</b> euro.` }); };
    registerLes('rekenen/eindtoets', {
      aanpak: { naam: 'De Eindtoets-aanpak', ezel: 'Lees – Schat – Reken – Check', stappen: st,
        voorbeeld: { som: '348 + 125', regels: ['Lees de vraag twee keer', 'Schat: 350 + 130 ≈ 480', 'Reken in stappen: 348 + 100 = 448, + 20 = 468, + 5 = 473', 'Check met de omgekeerde som: 473 − 125 = 348 ✓'] } },
      lessen: [
        { id: 'eindtoets-1', titel: 'Hoofdrekenen als toets', doel: 'Ik reken slim en check mijn antwoord.',
          warm: [GE('eindtoets', 'medium'), ps(246, 135)],
          film: [SC('Lees de vraag twee keer: 348 + 125.', bg(300, 500, [dot(348)])), SC('Schat het antwoord: ongeveer 480.', bg(300, 500, [dot(350, 'b'), dot(480, 'ok', '≈')]), J('Is 473 een slim antwoord?', ['Ja, dicht bij 480', 'Nee'], 0)),
            SC('Reken in stappen: honderd, twintig, vijf.', bg(300, 500, [dot(348), dot(448), dot(468), dot(473, 'ok')], [{ from: 348, to: 448, label: '+100' }, { from: 448, to: 468, label: '+20' }, { from: 468, to: 473, label: '+5' }])), SC('Check met de omgekeerde som: 473 − 125.', tk('<div style="font-size:2em">473 − 125 = 348 ✓</div>'))],
          samen: S3(st, [ps(348, 125), ms(503, 178), km(6, 40)]),
          check: [ps(467, 235), ms(812, 346), km(7, 300)],
          extra: { film: [SC('Kleine som, grote som: 6 × 4 = 24.', tk('<div style="font-size:2em">6 × 4 = 24</div>')), SC('Dus 6 × 40 = 240.', tk('<div style="font-size:2em">6 × 40 = 240</div>'))], q: [ps(120, 35), ms(250, 40), km(5, 20)] },
          zelf: [GE('eindtoets', 'hard'), GE('eindtoets', 'hard'), ps(589, 247), ms(700, 256), km(8, 50), GE('eindtoets', 'medium')],
          pip: P('Wat doe je als laatste stap?', ['Check met de omgekeerde som', 'Niets meer'], 0), trucs: ['G02', 'G06', 'G16', 'G19'], verbinding: 'analogie-nullen' },
        { id: 'eindtoets-2', titel: 'Meten, tijd en geld', doel: 'Ik reken met kilo, uur en euro.',
          warm: [eh(3, 'g'), GE('eindtoets', 'medium')],
          film: [SC('Lees de vraag twee keer: 3 uur in minuten.', { model: 'klok', st: { h: 3, m: 0 } }), SC('Schat het antwoord: ongeveer 200 minuten.', { model: 'klok', st: { h: 3, m: 0, sector: { van: 0, tot: 0 } } }, J('Hoeveel minuten is 1 uur?', ['60', '100'], 0)),
            SC('Reken in stappen: drie keer zestig.', tk('<div style="font-size:2em">3 × 60 = 180</div>')), SC('Check met de omgekeerde som: 180 : 60.', tk('<div style="font-size:2em">180 : 60 = 3 ✓</div>'))],
          samen: S3(st, [eh(4, 'm'), kl(3, 45, 30), gl([500, 200, 200, 100])]),
          check: [eh(7, 'g'), kl(2, 50, 25), gl([1000, 500, 200, 50])].map((q, i) => i === 2 ? gl([1000, 500, 200, 100]) : q),
          extra: { film: [SC('Een kilo is duizend gram.', tk('<div style="font-size:2em">1 kg = 1000 g</div>')), SC('Een uur is zestig minuten.', { model: 'klok', st: { h: 12, m: 0 } })], q: [eh(2, 'g'), eh(2, 'm'), kl(4, 15, 15)] },
          zelf: [GE('eindtoets', 'hard'), eh(5, 'm'), kl(5, 40, 35), gl([2000, 500, 500, 200]), wg(3, 2, 10), GE('eindtoets', 'medium')],
          pip: P('Hoeveel minuten is 2 uur?', ['120', '200', '60'], 0), trucs: ['M12', 'M14', 'M18'] },
        { id: 'eindtoets-3', titel: 'Gemiddelde, kans en verhaal', doel: 'Ik los gemengde toetsvragen op.',
          warm: [kans(2, 3), GE('eindtoets', 'medium')],
          film: [SC('Lees de vraag twee keer: gemiddelde van 4, 6, 8.', { model: 'blokken', st: { stapels: [4, 6, 8], gelijk: false } }), SC('Schat het antwoord: ongeveer 6.', { model: 'blokken', st: { stapels: [4, 6, 8], gelijk: false } }, J('Past 6 in het midden?', ['Ja', 'Nee'], 0)),
            SC('Reken in stappen: optellen en delen. 18 : 3.', { model: 'blokken', st: { stapels: [6, 6, 6], gelijk: true } }), SC('Check met de omgekeerde som: 6 × 3 = 18.', tk('<div style="font-size:2em">6 × 3 = 18 ✓</div>'))],
          samen: S3(st, [gem([4, 6, 8]), kans(3, 5), wg(4, 3, 20)]),
          check: [gem([12, 15, 18, 15]), kans(4, 6), wg(3, 4, 20)],
          extra: { film: [SC('Gemiddelde is eerlijk delen.', { model: 'blokken', st: { stapels: [2, 6], gelijk: false } }), SC('Twee en zes wordt vier en vier.', { model: 'blokken', st: { stapels: [4, 4], gelijk: true } })], q: [gem([2, 6]), kans(1, 3), wg(2, 3, 10)] },
          zelf: [GE('eindtoets', 'hard'), gem([70, 80, 90, 80, 80]), kans(5, 7), wg(6, 3, 20), GE('eindtoets', 'hard'), GE('eindtoets', 'medium')],
          pip: P('Gemiddelde van 2 en 6?', ['4', '8', '3'], 0), trucs: ['G31', 'X01', 'X02'], verbinding: 'plus-min-omkeren' }
      ],
      proef: { n: 10, gen: ['rekenen/eindtoets'], mix: ['rekenen/plusmin', 'rekenen/verhaal'], items: [ps(376, 248), ms(900, 463), km(9, 60), gem([8, 10, 12]), wg(3, 6, 20)] }
    });
  }
}
