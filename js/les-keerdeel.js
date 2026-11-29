'use strict';
/* =====================================================================
   LESSEN: KEER EN DEEL  (rekenen/tafels en rekenen/delen)
   Alleen data + kleine bouwhulpjes. Antwoorden worden uitgerekend, niet getypt.
   ===================================================================== */
{
  // ---- bouwhulpjes (blijven in dit blok) ----
  const K = (text, answer, hint, explain, fouten, o) => Object.assign({ kind: 'num', text, answer, hint, explain }, fouten ? { fouten } : {}, o || {});
  // het goede antwoord staat niet altijd bovenaan: de opties draaien rond (vast patroon)
  let cnt = 0;
  const rotate = (opts, goed) => { const r = (cnt++) % opts.length; return { opts: opts.slice(r).concat(opts.slice(0, r)), goed: (goed - r + opts.length) % opts.length }; };
  const CH = (text, choices, goed, hint, explain, fouten) => { const R = rotate(choices, goed); return Object.assign({ kind: 'choice', text, choices: R.opts, answer: R.goed, hint, explain }, fouten ? { fouten } : {}); };
  const draai = o => { const R = rotate(o.opties, o.goed); o.opties = R.opts; o.goed = R.goed; return o; };
  const klaar = d => { d.lessen.forEach(l => { l.film.concat(l.extra.film || []).forEach(sx => sx.jouw && draai(sx.jouw)); draai(l.pip); }); return d; };
  const sc = (say, model, st, jouw) => Object.assign({ say, model, st }, jouw ? { jouw } : {});
  const jw = (vraag, opties, goed) => ({ vraag, opties, goed });
  const B = (rijen, kolommen, split) => ({ model: 'blokken', st: Object.assign({ rijen, kolommen, kleur: 'a' }, split != null ? { split } : {}) });
  const bs = (say, b, jouw) => sc(say, b.model, b.st, jouw);
  const OFF = 'Bijna! Je zit één groepje ernaast. Kijk nog eens naar Bouw: reken stukje voor stukje.';
  const nab = (a, b) => { const p = a * b, f = {}; [p + a, p - a, p + b, p - b].forEach(v => { if (v > 0 && v !== p) f[v] = OFF; }); return f; };
  const tm = (a, b, hint, expl, extra) => K(`${a} × ${b} =`, a * b, hint, expl || `${a} × ${b} = <b>${a * b}</b>.`, Object.assign(nab(a, b), extra || {}));
  const dt = (a, b, hint) => K(`${a * b} : ${a} =`, b, hint || `Keer: ${a} × ? = ${a * b}. Denk aan de tafel van ${a}.`, `${a} × ${b} = ${a * b}, dus ${a * b} : ${a} = <b>${b}</b>.`,
    a !== b ? { [a]: `Bijna! ${a} is de deler zelf. Vraag je af: ${a} × ? = ${a * b}.` } : null);
  // 'n × b met zin eromheen'
  const ctx = (tekst, a, b, hint, expl, extra) => K(tekst, a * b, hint, expl || `${a} × ${b} = <b>${a * b}</b>.`, Object.assign(nab(a, b), extra || {}));
  const h5 = n => `Bekend: 10 × ${n} = ${10 * n}. Bouw: de helft is ${5 * n}.`;
  const h9 = n => `Bekend: 10 × ${n} = ${10 * n}. Bouw: haal één keer ${n} eraf.`;
  const t5 = n => tm(5, n, h5(n), `10 × ${n} = ${10 * n}. De helft is <b>${5 * n}</b>.`);
  const t9 = n => tm(9, n, h9(n), `10 × ${n} = ${10 * n}. Min ${n} is <b>${9 * n}</b>.`, { [10 * n + n]: `Bijna! Je telde ${n} erbij. Bij ×9 haal je ${n} er juist af.`, [10 * n]: 'Bijna! Negen keer is één groepje minder dan tien keer.' });
  const t6 = n => tm(6, n, `Bekend: 5 × ${n} = ${5 * n}. Bouw: nog één keer ${n} erbij.`, `5 × ${n} = ${5 * n}, plus ${n} is <b>${6 * n}</b>.`);
  const t4 = n => tm(4, n, `Bekend: 2 × ${n} = ${2 * n}. Bouw: nog een keer verdubbelen.`, `${n} → ${2 * n} → <b>${4 * n}</b> (dubbel, dubbel).`);
  const t8 = n => tm(8, n, `Bekend: ${n} → ${2 * n} → ${4 * n}. Bouw: nog een keer verdubbelen.`, `${n} → ${2 * n} → ${4 * n} → <b>${8 * n}</b> (drie keer verdubbelen).`);
  // splitsen: a × (t + e)
  const sp = (a, b) => { const t = Math.floor(b / 10) * 10, e = b - t, p = a * b;
    return K(`${a} × ${b} =`, p, `Bekend: splits ${b} in ${t} en ${e}. Bouw: ${a} × ${t} en ${a} × ${e}, dan samen.`,
      `${a} × ${t} = ${a * t} en ${a} × ${e} = ${a * e}. Samen <b>${p}</b>.`,
      Object.assign({ [a * t + e]: `Bijna! Je vergat ${e} ook ${a} keer te nemen. Reken ${a} × ${e} = ${a * e}.`, [a * t]: `Bijna! Er hoort nog een stukje bij: ${a} × ${e} = ${a * e}.` }, nab(a, b))); };
  // analogie met nullen: (a·10^x) × (b·10^y)
  const an = (a, b, x, y) => { const A = a * 10 ** x, Bb = b * 10 ** y, p = A * Bb, base = a * b, z = x + y;
    return K(`${A} × ${Bb} =`, p, `Bekend: ${a} × ${b} = ${base}. Bouw: tel de nullen en zet ze erachter.`,
      `${a} × ${b} = ${base}. Er zijn ${z} ${z === 1 ? 'nul' : 'nullen'} bij, dus <b>${p}</b>.`,
      { [base]: `Bijna! Je liet de ${z === 1 ? 'nul' : 'nullen'} vallen. Zet ${z === 1 ? 'hem' : 'ze'} er weer achter.`, [p * 10]: 'Bijna! Dat zijn te veel nullen. Tel ze nog eens.', [p / 10]: 'Bijna! Er ontbreekt een nul. Tel ze nog eens.' }); };
  // delen
  const dq = (n, d) => { const q = Math.floor(n / d), r = n - q * d; return K(r ? `${n} : ${d} = ? rest ${r}` : `${n} : ${d} =`, q, `Keer: ${d} × ? = ${n}. Hap: neem grote happen.`, r ? `${d} × ${q} = ${d * q}, rest ${r}. Dus ${n} : ${d} = ${q} rest ${r}: <b>${q}</b> hele keren.` : `${d} × ${q} = ${n}, dus ${n} : ${d} = <b>${q}</b>.`); };
  const drest = (n, d) => { const q = Math.floor(n / d), r = n - q * d;
    return K(`${n} : ${d} = ${q} rest ?`, r, `Hap: ${d} × ${q} = ${d * q}. Rest: kijk wat er overblijft van ${n}.`, `${d} × ${q} = ${d * q}. ${n} − ${d * q} = <b>${r}</b>. De rest is kleiner dan ${d}.`,
      { [r + d]: `Bijna! Rest ${r + d} is niet kleiner dan ${d}: er past nog een hap in. Neem nog een hap.` }); };
  // happend delen: n : d via twee happen
  const happen = (n, d, h1) => { const q = n / d, r1 = n - h1 * d, h2 = r1 / d;
    return K(`${n} : ${d} =`, q, `Keer: ${d} × ? = ${n}. Hap: begin met ${d} × ${h1} = ${d * h1}. Rest: ${r1}.`, `${d} × ${h1} = ${d * h1}, rest ${r1}. ${r1} : ${d} = ${h2}. ${h1} + ${h2} = <b>${q}</b>.`,
      { [Number(String(h1) + String(h2))]: `Bijna! ${h1} en ${h2} plak je niet aan elkaar. Tel ze op.`, [h1]: `Bijna! Je nam één hap. Er blijft ${r1} over: ${r1} : ${d} = ${h2}. Tel op.` }); };
  // splitsen bij delen
  const spd = (n, d, a, b) => K(`${n} : ${d} =`, n / d, `Hap: splits ${n} in ${a} en ${b}. Dan ${a} : ${d} en ${b} : ${d}.`, `${a} : ${d} = ${a / d} en ${b} : ${d} = ${b / d}. Samen <b>${n / d}</b>.`,
    { [Number(String(a / d) + String(b / d))]: `Bijna! ${a / d} en ${b / d} plak je niet aan elkaar. Tel ze op.`, [a / d]: `Bijna! Je deelde maar één stukje. Deel ook ${b} : ${d} = ${b / d}.` });
  // delen met nullen
  const dn = (a, b, x, y) => { const A = a * b * 10 ** x, D = b * 10 ** y, q = a * 10 ** (x - y), A0 = A / 10 ** y, D0 = b;
    const hint = y ? `Keer: schrap evenveel nullen boven en onder. Dan ${A0} : ${D0}.` : `Keer: reken eerst ${a * b} : ${b}. Zet daarna ${x} ${x === 1 ? 'nul' : 'nullen'} erbij.`;
    const expl = y ? `Schrap ${y} ${y === 1 ? 'nul' : 'nullen'}: ${A} : ${D} = ${A0} : ${D0} = <b>${q}</b>.` : `${a * b} : ${b} = ${a}. Dan ${x} ${x === 1 ? 'nul' : 'nullen'} erbij: <b>${q}</b>.`;
    return K(`${A} : ${D} =`, q, hint, expl,
      Object.assign(a !== q ? { [a]: y ? `Bijna! Je schrapte te veel nullen. Controleer: ${q} × ${D} = ${A}?` : `Bijna! Je liet de nullen weg. Controleer: ${q} × ${D} = ${A}?` } : {}, { [q * 10]: `Bijna! Dat zijn te veel nullen. Controleer: ${q * 10} × ${D} = ${q * 10 * D}.` })); };
  /* ======================================================================
     TAFELS
     ====================================================================== */
  registerLes('rekenen/tafels', klaar({
    aanpak: {
      naam: 'De Vier-B-aanpak',
      ezel: 'Blok – Bekend – Bouw – Bekijk (de vier B\'s)', // eigen ezelsbrug
      stappen: ['Blok: maak een rechthoek', 'Bekend: zoek een bekende tafel', 'Bouw: reken stukje voor stukje', 'Bekijk: check met schatten'],
      voorbeeld: { som: '7 × 38', regels: ['Blok: 7 rijen van 38', 'Bekend: 7 × 30 en 7 × 8', 'Bouw: 210 + 56 = 266', 'Bekijk: 7 × 40 = 280, iets minder ✓'] }
    },
    lessen: [
      /* ---------- 1. rechthoek ---------- */
      {
        id: 'tafels-1', titel: 'Tafels zijn rechthoeken', doel: 'Ik zie een tafelsom als rechthoek van blokjes.',
        warm: [{ gen: 'rekenen/tafels', diff: 'easy' }, K('2 × 8 =', 16, 'Dubbel van 8.', '8 + 8 = <b>16</b>.', nab(2, 8))],
        film: [
          bs('Blok: maak een rechthoek. Drie rijen van vier blokjes is 3 × 4.', B(3, 4), jw('Hoeveel blokjes zijn het?', ['12', '7', '34'], 0)),
          bs('Tel in sprongen van vier: 4, 8, 12. Dus 3 × 4 = 12.', B(3, 4)),
          bs('Draai de rechthoek: vier rijen van drie. Ook twaalf!', B(4, 3)),
          bs('Verwisselen mag: 4 × 3 is hetzelfde als 3 × 4.', B(4, 3)),
          bs('Nu 4 × 6. Bekend: 4 × 5 is twintig. Dat is dit blok.', B(4, 6, 5)),
          bs('Bouw: twintig plus nog één rij van vier is 24.', B(4, 6, 5), jw('Wat is 4 × 6?', ['24', '20', '10'], 0)),
          bs('Bekijk: 4 × 6 is bijna 5 × 6 = 30. Dus 24 klopt.', B(4, 6))
        ],
        samen: [
          { stap: 'Blok: maak een rechthoek', q: K('Een rechthoek heeft 5 rijen van 6 blokjes. Hoeveel blokjes?', 30, 'Blok: 5 rijen van 6 is 5 × 6. Bekend: 5 × 6 is de helft van 10 × 6.', '5 × 6 = <b>30</b>.', nab(5, 6), { beeld: B(5, 6) }) },
          { stap: 'Bekend: zoek een bekende tafel', q: K('Je weet 5 × 7 = 35. Wat is 6 × 7?', 42, 'Bekend: 5 × 7 = 35. Bouw: er komt één rij van 7 bij.', '35 + 7 = <b>42</b>.', { 35: 'Bijna! Dat is 5 × 7. Er komt nog één rij van 7 bij.', 49: 'Bijna! Dat is 7 × 7. Je hebt maar één rij erbij.' }, { beeld: B(6, 7, 5) }) },
          { stap: 'Bouw en Bekijk', q: tm(7, 4, 'Blok: 7 rijen van 4. Bekend: 7 × 2 = 14, dubbel dat. Bekijk: bijna 7 × 5 = 35.', '7 × 2 = 14, dubbel is <b>28</b>. Check: 7 × 5 = 35, iets minder ✓.') }
        ],
        check: [tm(8, 3, 'Blok: 8 rijen van 3. Bekend: 8 × 2 = 16, plus nog 8.', '8 × 3 = <b>24</b>. Verwisselen: 3 × 8 is ook 24.'),
          K('Hoeveel blokjes: 4 rijen van 9?', 36, 'Blok: maak een rechthoek van 4 bij 9. Bekend: 4 × 10 = 40, min 4.', '4 × 9 = <b>36</b>.', nab(4, 9)),
          CH('Welke som is hetzelfde als 6 × 3?', ['3 × 6', '6 + 3', '3 × 3'], 0, 'Blok: draai de rechthoek om.', '6 rijen van 3 en 3 rijen van 6 zijn allebei 18. Verwisselen mag bij keer.', { '6 + 3': 'Bijna! Plus is iets anders dan keer. Draai de rechthoek om.', '3 × 3': 'Kijk nog eens: je hebt 6 en 3 nodig, niet 3 en 3.' })],
        extra: {
          film: [bs('Eerst één rij: 4 blokjes. Twee rijen: 8. Drie rijen: 12.', B(3, 4)), bs('Drie rijen van vier: 3 × 4 = 12. Eerst plaatje, dan som.', B(3, 4))],
          q: [K('2 rijen van 5 blokjes. Hoeveel?', 10, 'Blok: 5 + 5.', '5 + 5 = <b>10</b>.', nab(2, 5), { beeld: B(2, 5) }), K('3 rijen van 5 blokjes. Hoeveel?', 15, 'Blok: 5 + 5 + 5.', '3 × 5 = <b>15</b>.', nab(3, 5), { beeld: B(3, 5) }), tm(4, 5, 'Blok: 4 rijen van 5. Tel in vijven.', '5, 10, 15, <b>20</b>.')]
        },
        zelf: [{ gen: 'rekenen/tafels', diff: 'easy' }, tm(6, 4, 'Blok: 6 rijen van 4. Bekend: 5 × 4 = 20.', '5 × 4 = 20, plus 4 is <b>24</b>.'), ctx('Op de markt liggen 7 rijen met 4 mango\'s. Hoeveel mango\'s liggen er?', 7, 4, 'Blok: 7 rijen van 4. Bekend: 7 × 2 = 14, dubbel dat.', '7 × 4 = <b>28</b>.'),
          { gen: 'rekenen/tafels', diff: 'medium' }, ctx('In de bioscoop zijn 8 rijen met 6 stoelen. Hoeveel stoelen?', 8, 6, 'Blok: 8 rijen van 6. Bekend: 8 × 5 = 40, plus 8.', '8 × 5 = 40, plus 8 is 48. Dus 8 × 6 = <b>48</b>.'), { gen: 'rekenen/tafels', diff: 'medium' }],
        pip: { vraag: 'Waarom is 3 × 8 hetzelfde als 8 × 3?', opties: ['Je draait dezelfde rechthoek om', 'Omdat de getallen klein zijn', 'Dat is toeval'], goed: 0 },
        trucs: ['T20', 'T23', 'X04'], verbinding: 'tafel-rechthoek'
      },
      /* ---------- 2. x5 en x9 ---------- */
      {
        id: 'tafels-2', titel: 'Handig: ×5 en ×9', doel: 'Ik reken ×5 en ×9 met een slimme omweg.',
        warm: [{ gen: 'rekenen/tafels', diff: 'easy' }, tm(10, 7, 'Keer 10: zet een 0 achter.', '10 × 7 = <b>70</b>.')],
        film: [
          bs('Bekend: 8 × 10 is tachtig. Tien kolommen van acht.', B(8, 10)),
          bs('Bouw: vijf kolommen is de helft. De helft van 80 is 40.', B(8, 10, 5), jw('Wat is 5 × 8?', ['40', '80', '13'], 0)),
          bs('Nu 9 × 7. Bekend: 10 × 7 is zeventig. Haal één kolom weg.', B(7, 10, 9)),
          bs('Bouw: 70 min 7 is 63. Dus 9 × 7 = 63.', B(7, 10, 9), jw('Wat is 9 × 7?', ['63', '77', '16'], 0)),
          bs('Bekijk: 63 ligt net onder 70. Dat klopt bij ×9.', B(7, 9)),
          sc('Ezelsbrug: bij ×9 tellen de cijfers samen 9. Bij 63: 6 + 3.', 'tekst', { html: '<b>9 × 7 = 63</b><br>6 + 3 = 9' })
        ],
        samen: [
          { stap: 'Bekend: tien keer, daarna de helft', q: t5(8) },
          { stap: 'Bekend: tien keer, Bouw: min één keer', q: t9(6) },
          { stap: 'Bouw en Bekijk', q: t9(8) }
        ],
        check: [t5(6), t9(7), ctx('Een kraam verkoopt 9 dozen met elk 5 mango\'s. Hoeveel mango\'s?', 9, 5, h9(5), '10 × 5 = 50, min 5 is 45. Dus 9 × 5 = <b>45</b>. Of de helft van 90.')],
        extra: {
          film: [bs('5 × 6: tien kolommen van zes is 60. De helft is 30.', B(6, 10, 5)), bs('9 × 4: 10 × 4 = 40. Min één keer 4 is 36.', B(4, 10, 9))],
          q: [t5(4), t9(3), t5(7)]
        },
        zelf: [t5(9), t9(5), t9(9), ctx('Op een rij staan 9 emmers met elk 4 schelpen. Hoeveel schelpen?', 9, 4, h9(4), '10 × 4 = 40, min 4 is 36. Dus 9 × 4 = <b>36</b>.'), { gen: 'rekenen/tafels', diff: 'medium' }, { gen: 'rekenen/tafels', diff: 'medium' }],
        pip: { vraag: 'Hoe reken je 9 × 6 handig?', opties: ['10 × 6 = 60, min één keer 6', '10 × 6 = 60, plus 6', 'Gewoon raden'], goed: 0 },
        trucs: ['T01', 'T02', 'T03', 'T06', 'T07'], verbinding: 'keer-sprongen'
      },
      /* ---------- 3. x6 x4 x8 ---------- */
      {
        id: 'tafels-3', titel: 'Handig: ×6, ×4 en ×8', doel: 'Ik gebruik ×5 en verdubbelen voor ×6, ×4, ×8.',
        warm: [{ gen: 'rekenen/tafels', diff: 'easy' }, t5(7)],
        film: [
          bs('Blok: zes kolommen van zeven. Bekend: vijf kolommen is 5 × 7.', B(7, 6, 5), jw('Wat is 5 × 7?', ['35', '12', '42'], 0)),
          bs('Bouw: 35 plus nog één kolom van zeven is 42.', B(7, 6, 5)),
          sc('Voor ×4 verdubbel je twee keer. 4 × 7: 7, dan 14, dan 28.', 'brug', { lo: 0, hi: 30, step: 7, labels: [0, 7, 14, 28], dots: [{ v: 7, label: '7' }, { v: 14, label: '14' }, { v: 28, label: '28', c: 'ok' }], hops: [{ from: 7, to: 14, label: '×2' }, { from: 14, to: 28, label: '×2' }] }),
          sc('Voor ×8 verdubbel je drie keer: 7, 14, 28, 56.', 'brug', { lo: 0, hi: 60, step: 7, labels: [0, 7, 14, 28, 56], dots: [{ v: 7, label: '7' }, { v: 14, label: '14' }, { v: 28, label: '28' }, { v: 56, label: '56', c: 'ok' }], hops: [{ from: 7, to: 14, label: '×2' }, { from: 14, to: 28, label: '×2' }, { from: 28, to: 56, label: '×2' }] }, jw('Wat is 8 × 7?', ['56', '49', '64'], 0)),
          sc('Bekijk: 8 × 8 is 64. Dus 8 × 7 = 56 klopt.', 'brug', { lo: 0, hi: 70, step: 7, labels: [0, 56, 64], dots: [{ v: 56, label: '8×7', c: 'ok' }, { v: 64, label: '8×8', c: 'b' }] })
        ],
        samen: [
          { stap: 'Bekend: ×5 plus één keer', q: t6(8) },
          { stap: 'Bekend: dubbel, dubbel', q: t4(6) },
          { stap: 'Bouw: drie keer verdubbelen', q: t8(6) }
        ],
        check: [t6(9), t4(8), ctx('Een speeltuin heeft 8 rijen van 7 schommels. Hoeveel schommels?', 8, 7, 'Blok: 8 rijen van 7. Bekend: 7 → 14 → 28. Bouw: drie keer verdubbelen.', '7 → 14 → 28 → <b>56</b>.')],
        extra: {
          film: [bs('6 × 4: 5 × 4 is twintig. Plus 4 is 24.', B(4, 6, 5)), sc('4 × 3: 3, dan 6, dan 12. Twee keer verdubbeld.', 'brug', { lo: 0, hi: 14, step: 3, labels: [0, 3, 6, 12], dots: [{ v: 3, label: '3' }, { v: 6, label: '6' }, { v: 12, label: '12', c: 'ok' }], hops: [{ from: 3, to: 6, label: '×2' }, { from: 6, to: 12, label: '×2' }] })],
          q: [t6(4), t4(5), t8(3)]
        },
        zelf: [t6(7), t4(9), t8(7), t6(6), ctx('Een carnavalswagen heeft 8 rijen van 8 lampjes. Hoeveel lampjes?', 8, 8, 'Bekend: 8 → 16 → 32. Bouw: nog een keer verdubbelen.', '8 → 16 → 32 → <b>64</b>.'), { gen: 'rekenen/tafels', diff: 'hard' }],
        pip: { vraag: 'Hoe kom je van 3 × 7 naar 6 × 7?', opties: ['Verdubbelen: 21 + 21', 'Er 3 bij optellen', '7 min 3'], goed: 0 },
        trucs: ['T08', 'T09', 'T10', 'T11', 'T12'], verbinding: 'keer-sprongen'
      },
      /* ---------- 4. analogie ---------- */
      {
        id: 'tafels-4', titel: 'Tafels met nullen', doel: 'Ik gebruik 6 × 7 voor 600 × 7.',
        warm: [{ gen: 'rekenen/tafels', diff: 'medium' }, tm(6, 7, 'Bekend: 5 × 7 = 35. Bouw: plus 7.', '35 + 7 = <b>42</b>.')],
        film: [
          bs('Blok: zes rijen van zeven blokjes. 6 × 7 = 42.', B(6, 7)),
          sc('Elk blokje wordt tien keer groter: 6 × 70. Dat is 420.', 'tabel', { rijen: [['rekensom', '6 × 7', '6 × 70', '6 × 700'], ['uitkomst', 42, 420, 4200]], pijlen: [{ van: 1, naar: 2, label: '×10' }, { van: 2, naar: 3, label: '×10' }] }),
          sc('Bekend: 6 × 7 = 42. Tel de nullen: één nul erbij, dus 420.', 'tabel', { rijen: [['rekensom', '6 × 7', '6 × 70'], ['uitkomst', 42, 420]], pijlen: [{ van: 1, naar: 2, label: '+ 1 nul' }] }, jw('Wat is 6 × 70?', ['420', '42', '4200'], 0)),
          sc('Bouw: bij 60 × 70 zijn het twee nullen. Dus 4200.', 'tabel', { rijen: [['rekensom', '6 × 7', '60 × 70'], ['uitkomst', 42, 4200]], pijlen: [{ van: 1, naar: 2, label: '+ 2 nullen' }] }),
          sc('Bekijk: 60 × 70 is ongeveer 6 tientallen keer 7 tientallen. 4200 past.', 'tekst', { html: '<b>6 × 7 = 42</b><br>600 × 7 = 4200<br>60 × 70 = 4200' })
        ],
        samen: [
          { stap: 'Bekend: de tafel zonder nullen', q: an(8, 3, 1, 0) },
          { stap: 'Bouw: tel de nullen', q: an(6, 7, 2, 0) },
          { stap: 'Bekijk: tel ze nog een keer', q: an(4, 9, 1, 1) }
        ],
        check: [an(7, 8, 0, 1), an(5, 6, 2, 0), ctx('Een doos heeft 300 kralen. Pip koopt 4 dozen. Hoeveel kralen?', 3, 400, 'Bekend: 3 × 4 = 12. Bouw: twee nullen erachter.', '3 × 4 = 12. Met twee nullen: <b>1200</b>.')],
        extra: {
          film: [sc('4 × 3 = 12. Dus 4 × 30 = 120.', 'tabel', { rijen: [['rekensom', '4 × 3', '4 × 30'], ['uitkomst', 12, 120]], pijlen: [{ van: 1, naar: 2, label: '+ 1 nul' }] }), sc('En 4 × 300 is 1200. Twee nullen erbij.', 'tabel', { rijen: [['rekensom', '4 × 3', '4 × 300'], ['uitkomst', 12, 1200]], pijlen: [{ van: 1, naar: 2, label: '+ 2 nullen' }] })],
          q: [an(2, 4, 1, 0), an(3, 5, 1, 0), an(2, 3, 2, 0)]
        },
        zelf: [an(9, 4, 1, 0), an(6, 6, 2, 0), an(8, 7, 1, 1), an(7, 5, 0, 2), ctx('Een bus rijdt 5 keer per dag een rondje van 80 km. Hoeveel km per dag?', 5, 80, 'Bekend: 5 × 8 = 40. Bouw: één nul erbij.', '5 × 8 = 40, met één nul: <b>400</b> km.'), { gen: 'rekenen/tafels', diff: 'hard' }],
        pip: { vraag: 'Hoe reken je 60 × 70 uit?', opties: ['6 × 7 = 42, dan twee nullen erbij', '6 × 7 = 42, dan één nul erbij', '60 + 70'], goed: 0 },
        trucs: ['T19', 'T17', 'G06'], verbinding: 'analogie-nullen'
      },
      /* ---------- 5. splitsen ---------- */
      {
        id: 'tafels-5', titel: 'Splitsen: een grote rechthoek knippen', doel: 'Ik splits 7 × 38 in twee makkelijke sommen.',
        warm: [{ gen: 'rekenen/tafels', diff: 'medium' }, tm(7, 3, 'Bekend: 7 × 2 = 14, plus 7.', '14 + 7 = <b>21</b>.')],
        film: [
          bs('Blok: een rechthoek van 4 rijen en 13 kolommen. 4 × 13 is lastig.', B(4, 13)),
          bs('Bekend: knip hem bij tien. Links 4 × 10, rechts 4 × 3.', B(4, 13, 10)),
          bs('Bouw: 4 × 10 = 40 en 4 × 3 = 12. Samen 52.', B(4, 13, 10), jw('Wat is 4 × 13?', ['52', '43', '412'], 0)),
          sc('Nu 7 × 38. Blok: splits 38 in 30 en 8.', 'brug', { lo: 0, hi: 280, step: 70, labels: [0, 210, 266], dots: [{ v: 210, label: '7×30' }, { v: 266, label: '7×38', c: 'ok' }], hops: [{ from: 0, to: 210, label: '7 × 30' }, { from: 210, to: 266, label: '7 × 8' }] }),
          sc('Bouw: 7 × 30 = 210 en 7 × 8 = 56. Samen 266.', 'brug', { lo: 0, hi: 280, step: 70, labels: [0, 210, 266], dots: [{ v: 210, label: '210' }, { v: 266, label: '266', c: 'ok' }], hops: [{ from: 0, to: 210, label: '210' }, { from: 210, to: 266, label: '+ 56' }] }),
          sc('Bekijk: 7 × 40 = 280. Dus 266 is iets minder. Klopt!', 'brug', { lo: 0, hi: 290, step: 70, labels: [0, 266, 280], dots: [{ v: 266, label: '7×38', c: 'ok' }, { v: 280, label: '7×40', c: 'b' }] })
        ],
        samen: [
          { stap: 'Blok en Bekend: knip bij het tiental', q: sp(3, 26) },
          { stap: 'Bouw: twee makkelijke sommen', q: sp(6, 34) },
          { stap: 'Bekijk: schat met een rond getal', q: sp(7, 38) }
        ],
        check: [sp(5, 27), sp(8, 42), ctx('Een klas plant 6 rijen met 35 bloemen. Hoeveel bloemen? (splits 35)', 6, 35, 'Bekend: 35 = 30 + 5. Bouw: 6 × 30 en 6 × 5.', '6 × 30 = 180 en 6 × 5 = 30. Samen <b>210</b>.', { 215: 'Bijna! Je vergat de 5 ook 6 keer te nemen.' })],
        extra: {
          film: [bs('3 × 14: knip bij tien. 30 en 12.', B(3, 14, 10)), bs('Bouw: 30 + 12 = 42. Dus 3 × 14 = 42.', B(3, 14, 10))],
          q: [sp(2, 13), sp(3, 15), sp(4, 21)]
        },
        zelf: [sp(7, 38), sp(4, 27), sp(9, 23), sp(6, 45), ctx('Op het strand liggen 12 rijen met 15 ligbedden. Hoeveel ligbedden?', 12, 15, 'Bekend: 12 × 10 en 12 × 5. Bouw: tel op.', '12 × 10 = 120 en 12 × 5 = 60. Samen <b>180</b>.', { 135: 'Bijna! Je liet een stukje weg. Reken 12 × 10 en 12 × 5.' }), { gen: 'rekenen/tafels', diff: 'hard' }],
        pip: { vraag: 'Hoe reken je 7 × 38 met splitsen?', opties: ['7 × 30 + 7 × 8', '7 × 30 + 8', '7 + 38'], goed: 0 },
        trucs: ['T14', 'T21', 'T22'], verbinding: 'rechthoek-splitsen'
      },
      /* ---------- 6. compenseren / verwisselen / schatten ---------- */
      {
        id: 'tafels-6', titel: 'Bijna 100 keer, en slim verwisselen', doel: 'Ik reken 12 × 99 via 12 × 100 en schat.',
        warm: [{ gen: 'rekenen/tafels', diff: 'medium' }, K('12 × 100 =', 1200, 'Bij ×100 schuiven de cijfers twee plaatsen op.', '12 × 100 = <b>1200</b>.', { 120: 'Bijna! ×100 is twee nullen erachter, niet één.' })],
        film: [
          sc('Blok: 12 rijen van 99. Dat is bijna 12 rijen van 100.', 'brug', { lo: 1100, hi: 1220, step: 20, labels: [1100, 1200], dots: [{ v: 1200, label: '12×100', c: 'b' }] }),
          sc('Bekend: 12 × 100 = 1200. Maar je hebt één keer te veel.', 'brug', { lo: 1100, hi: 1220, step: 20, labels: [1100, 1188, 1200], dots: [{ v: 1200, label: '12×100', c: 'b' }, { v: 1188, label: '?', c: 'a' }] }, jw('Wat doe je met die 12?', ['Eraf', 'Erbij'], 0)),
          sc('Bouw: 1200 min 12 is 1188. Dus 12 × 99 = 1188.', 'brug', { lo: 1100, hi: 1220, step: 20, labels: [1100, 1188, 1200], dots: [{ v: 1200, label: '1200', c: 'b' }, { v: 1188, label: '1188', c: 'ok' }], hops: [{ from: 1200, to: 1188, label: '− 12' }] }),
          sc('Bekijk: 61 × 99 schat je als 61 × 100 = 6100.', 'brug', { lo: 6000, hi: 6120, step: 20, labels: [6000, 6039, 6100], dots: [{ v: 6100, label: '61×100', c: 'b' }] }),
          sc('Je nam 99 en dat is minder dan 100. Dus iets onder 6100: 6039.', 'brug', { lo: 6000, hi: 6120, step: 20, labels: [6000, 6039, 6100], dots: [{ v: 6100, label: '6100', c: 'b' }, { v: 6039, label: '6039', c: 'ok' }], hops: [{ from: 6100, to: 6039, label: '− 61' }] }),
          sc('Slim verwisselen: 25 × 7 × 4. Doe eerst 25 × 4 = 100.', 'tekst', { html: '<b>25 × 7 × 4</b><br>= 25 × 4 × 7<br>= 100 × 7 = <b>700</b>' })
        ],
        samen: [
          { stap: 'Bekend: reken met 100', q: K('7 × 99 =', 693, 'Bekend: 7 × 100 = 700. Bouw: min één keer 7.', '700 − 7 = <b>693</b>.', { 707: 'Bijna! Je telde 7 erbij. Je nam te veel, dus je haalt 7 eraf.', 699: 'Bijna! Je haalde 1 eraf, maar het is 7 keer 1 te veel.' }) },
          { stap: 'Bouw: haal het teveel eraf', q: K('12 × 99 =', 1188, 'Bekend: 12 × 100 = 1200. Bouw: haal 12 eraf.', '1200 − 12 = <b>1188</b>.', { 1212: 'Bijna! Je telde 12 erbij. 99 is minder dan 100, dus 12 eraf.', 1199: 'Bijna! Je haalde 1 eraf, maar het zijn 12 keer 1.' }) },
          { stap: 'Bekijk: schat eerst', q: K('Schat 61 × 99. Dat is bijna 6100. Wat is 61 × 99?', 6039, 'Bekijk: 61 × 100 = 6100. Bouw: min 61.', '6100 − 61 = <b>6039</b>. Iets onder 6100 ✓.', { 6161: 'Bijna! Je telde 61 erbij. Het moet er juist af.', 6099: 'Bijna! Je haalde 1 eraf. Het zijn 61 keer 1.' }) }
        ],
        check: [K('6 × 98 =', 588, 'Bekend: 6 × 100 = 600. Bouw: 98 is 2 minder, dus 6 × 2 = 12 eraf.', '600 − 12 = <b>588</b>.', { 612: 'Bijna! Je telde erbij. Het moet er juist af.', 598: 'Bijna! Je haalde 2 eraf, maar het zijn 6 keer 2.' }),
          K('25 × 9 × 4 =', 900, 'Blok: verwissel. Bekend: 25 × 4 = 100.', '25 × 4 = 100, dan 100 × 9 = <b>900</b>.', { 225: 'Bijna! Verwissel naar 25 × 4 = 100 en reken dan × 9.' }),
          ctx('Een doos heeft 99 stickers. Mila heeft 8 dozen. Hoeveel stickers? (schat: bijna 800)', 8, 99, 'Bekend: 8 × 100 = 800. Bouw: min 8.', '800 − 8 = <b>792</b>.', { 808: 'Bijna! 99 is minder dan 100, dus 8 eraf.' })],
        extra: {
          film: [sc('3 × 99: 3 × 100 = 300. Eén teveel keer 3: min 3.', 'brug', { lo: 280, hi: 310, step: 10, labels: [280, 297, 300], dots: [{ v: 300, label: '300', c: 'b' }, { v: 297, label: '297', c: 'ok' }], hops: [{ from: 300, to: 297, label: '− 3' }] }), sc('Dus 3 × 99 = 297. Check: bijna 300 maar iets minder.', 'brug', { lo: 280, hi: 310, step: 10, labels: [280, 297, 300], dots: [{ v: 297, label: '297', c: 'ok' }] })],
          q: [K('2 × 99 =', 198, 'Bekend: 2 × 100 = 200. Bouw: min 2.', '200 − 2 = <b>198</b>.', { 202: 'Bijna! Het moet er juist af.' }), K('4 × 99 =', 396, 'Bekend: 4 × 100 = 400. Bouw: min 4.', '400 − 4 = <b>396</b>.', { 404: 'Bijna! Het moet er juist af.' }), K('5 × 98 =', 490, 'Bekend: 5 × 100 = 500. Bouw: min 5 × 2 = 10.', '500 − 10 = <b>490</b>.', { 510: 'Bijna! Het moet er juist af.' })]
        },
        zelf: [K('9 × 99 =', 891, 'Bekend: 9 × 100 = 900. Bouw: min 9.', '900 − 9 = <b>891</b>.', { 909: 'Bijna! Het moet er juist af.', 899: 'Bijna! Je haalde 1 eraf, maar het zijn 9 keer 1.' }), K('15 × 99 =', 1485, 'Bekend: 15 × 100 = 1500. Bouw: min 15.', '1500 − 15 = <b>1485</b>.', { 1515: 'Bijna! Het moet er juist af.' }),
          K('8 × 98 =', 784, 'Bekend: 8 × 100 = 800. Bouw: 8 × 2 = 16 eraf.', '800 − 16 = <b>784</b>.', { 816: 'Bijna! Het moet er juist af.' }), K('4 × 17 × 25 =', 1700, 'Blok: verwissel. Bekend: 4 × 25 = 100.', '4 × 25 = 100, dan 100 × 17 = <b>1700</b>.'),
          CH('Bekijk: 99 × 61 is ...', ['iets minder dan 6100', 'iets meer dan 6100', 'precies 6100'], 0, 'Bekijk: 99 is 1 minder dan 100.', '99 × 61 is net minder dan 100 × 61 = 6100. Het antwoord is 6039.', { 'iets meer dan 6100': 'Bijna! 99 is minder dan 100, dus ook de uitkomst.', 'precies 6100': 'Bijna! 99 is niet 100.' }), { gen: 'rekenen/tafels', diff: 'hard' }],
        pip: { vraag: 'Waarom doe je bij 12 × 99 min 12 en niet plus 12?', opties: ['Want 99 is minder dan 100', 'Want 12 is groot', 'Dat is toeval'], goed: 0 },
        trucs: ['T16', 'T20', 'G18', 'X01'], verbinding: 'schatten-controleren'
      },
      /* ---------- 7. verdubbelen-halveren ---------- */
      {
        id: 'tafels-7', titel: 'Verdubbelen en halveren', doel: 'Ik maak 18 × 25 makkelijk met 9 × 50.',
        warm: [{ gen: 'rekenen/tafels', diff: 'medium' }, K('25 × 4 =', 100, 'Vier kwartjes: 25 + 25 + 25 + 25.', '25 × 4 = <b>100</b>.', { 29: 'Bijna! Dat is plus. Het is keer: vier keer 25.' })],
        film: [
          bs('Blok: een rechthoek van 4 rijen en 6 kolommen. Dat is 24.', B(4, 6)),
          bs('Halveer de rijen, verdubbel de kolommen: 2 bij 12. Nog steeds 24!', B(2, 12)),
          sc('Hetzelfde met 18 × 25: halveer 18 naar 9, verdubbel 25 naar 50.', 'tabel', { rijen: [['rekensom', '18 × 25', '9 × 50'], ['uitkomst', 450, 450]], pijlen: [{ van: 1, naar: 2, label: ': 2 en × 2' }] }, jw('Wat is 9 × 50?', ['450', '225', '59'], 0)),
          sc('Bouw: 9 × 50 is de helft van 900. Dus 450.', 'tekst', { html: '<b>18 × 25 = 9 × 50</b><br>9 × 50 = 900 : 2 = <b>450</b>' }),
          sc('Bij ×25: keer 100, dan delen door 4.', 'tabel', { rijen: [['rekensom', '25 × 36', '100 × 36', '3600 : 4'], ['uitkomst', 900, 3600, 900]], pijlen: [{ van: 1, naar: 2, label: '× 4' }, { van: 2, naar: 3, label: ': 4' }] }),
          sc('Bekijk: 20 × 25 = 500. Dus 450 past.', 'tekst', { html: '<b>20 × 25 = 500</b><br>18 × 25 = <b>450</b>' })
        ],
        samen: [
          { stap: 'Blok en Bekend: halveer en verdubbel', q: K('16 × 25 = 8 × ?', 50, 'Bekend: halveer 16, verdubbel 25.', '16 : 2 = 8 en 25 × 2 = <b>50</b>.', { 25: 'Bijna! 25 blijft niet staan: je verdubbelt hem.' }) },
          { stap: 'Bouw: reken de makkelijke som', q: K('18 × 25 =', 450, 'Bekend: 18 × 25 = 9 × 50. Bouw: 9 × 50 = 900 : 2.', '9 × 50 = <b>450</b>.', { 225: 'Bijna! Je halveerde maar je verdubbelde de 25 niet. Het is 9 × 50.', 900: 'Bijna! 900 is 9 × 100. Het is 9 × 50.' }) },
          { stap: 'Bekijk: schat met een rond getal', q: K('25 × 36 =', 900, 'Bekend: 25 × 4 = 100. Of 36 × 100 : 4.', '36 × 100 = 3600, en 3600 : 4 = <b>900</b>.', { 3600: 'Bijna! Je vergat te delen door 4.', 90: 'Bijna! Er ontbreken nullen. 3600 : 4 = 900.' }) }
        ],
        check: [K('14 × 25 =', 350, 'Bekend: 7 × 50. Bouw: de helft van 700.', '14 × 25 = 7 × 50 = <b>350</b>.', { 175: 'Bijna! Je verdubbelde de 25 niet. Het is 7 × 50.'}), K('22 × 50 =', 1100, 'Bekend: 11 × 100.', '22 × 50 = 11 × 100 = <b>1100</b>.', { 110: 'Bijna! Het is 11 × 100, dus twee nullen.' }),
          ctx('Een kraam verkoopt 24 zakjes met elk 25 pinda. Hoeveel pinda in totaal? (Denk: 12 × 50)', 24, 25, 'Bekend: halveer 24 naar 12, verdubbel 25 naar 50.', '12 × 50 = <b>600</b>.', { 300: 'Bijna! Je verdubbelde de 25 niet.' })],
        extra: {
          film: [bs('2 rijen van 8 is 16. 4 rijen van 4 is ook 16.', B(2, 8)), bs('Halveren en verdubbelen verandert de uitkomst niet.', B(4, 4))],
          q: [K('4 × 6 = 2 × ?', 12, 'Halveer 4, verdubbel 6.', '4 : 2 = 2 en 6 × 2 = <b>12</b>.'), K('6 × 50 = 3 × ?', 100, 'Halveer 6, verdubbel 50.', '3 × <b>100</b> = 300 = 6 × 50.'), K('4 × 25 =', 100, 'Vier kwartjes.', '25 × 4 = <b>100</b>.')]
        },
        zelf: [K('12 × 25 =', 300, 'Bekend: 6 × 50. Bouw: de helft van 600.', '12 × 25 = 6 × 50 = <b>300</b>.', { 150: 'Bijna! Je verdubbelde de 25 niet.' }), K('16 × 25 =', 400, 'Bekend: 4 × 100.', '16 × 25 = 4 × 100 = <b>400</b>.'), K('25 × 44 =', 1100, 'Bekend: 44 × 100 : 4.', '4400 : 4 = <b>1100</b>.'),
          K('32 × 25 =', 800, 'Bekend: 8 × 100.', '32 × 25 = 8 × 100 = <b>800</b>.'), ctx('Een zaal heeft 18 rijen met 25 stoelen. Hoeveel stoelen?', 18, 25, 'Bekend: 9 × 50 = 900 : 2.', '18 × 25 = 9 × 50 = <b>450</b>.', { 225: 'Bijna! Je verdubbelde de 25 niet.' }), { gen: 'rekenen/tafels', diff: 'hard' }],
        pip: { vraag: 'Waarom blijft 18 × 25 gelijk aan 9 × 50?', opties: ['De helft zo breed en dubbel zo hoog is dezelfde rechthoek', 'Omdat 9 bij 18 hoort', 'Dat is toeval'], goed: 0 },
        trucs: ['T15', 'T13', 'T18', 'T06'], verbinding: 'keer25-kwart'
      },
      /* ---------- 8. vlot ---------- */
      {
        id: 'tafels-8', titel: 'Tafels en deeltafels vlot', doel: 'Ik ken de tafels en deeltafels vlot.',
        warm: [{ gen: 'rekenen/tafels', diff: 'easy' }, dt(6, 7)],
        film: [
          bs('Zes rijen van acht. 6 × 8 = 48. Deze ken je als blok.', B(6, 8)),
          bs('Draai om: 8 × 6 = 48. Dezelfde rechthoek.', B(8, 6)),
          bs('Deeltafel: 48 : 6 = 8. Hoeveel kolommen? Acht.', B(6, 8), jw('Wat is 48 : 8?', ['6', '8', '40'], 0)),
          sc('Weet je een som niet? Zoek een bekende tafel in de tabel.', 'tabel', { rijen: [['aantal', 1, 2, 5, 6], ['keer 8', 8, 16, 40, 48]], pijlen: [{ van: 3, naar: 4, label: '+ 1 keer' }] }),
          sc('De lastige vijf: 6×7, 6×8, 7×8, 7×9, 8×9. Maak ze vaak.', 'tekst', { html: '<b>6 × 7 = 42</b> · <b>6 × 8 = 48</b><br><b>7 × 8 = 56</b> · <b>7 × 9 = 63</b><br><b>8 × 9 = 72</b>' })
        ],
        samen: [
          { stap: 'Blok: zie de rechthoek', q: tm(6, 8, 'Bekend: 5 × 8 = 40. Bouw: plus 8.', '40 + 8 = <b>48</b>.') },
          { stap: 'Bekend: deeltafel uit keertafel', q: dt(7, 8, 'Keer: 7 × ? = 56. Denk aan 7 × 8.') },
          { stap: 'Bekijk: controle met keer', q: dt(9, 7, 'Keer: 9 × ? = 63. Check: 9 × 7 = 63.') }
        ],
        check: [tm(7, 8, 'Bekend: 5 × 8 = 40, plus 2 × 8 = 16.', '40 + 16 = <b>56</b>.'), dt(8, 9), tm(9, 9, h9(9), '90 − 9 = <b>81</b>.', { 99: 'Bijna! Je telde erbij. Bij ×9 haal je 9 eraf.' })],
        extra: {
          film: [bs('3 × 4 = 12. Dus 12 : 3 = 4.', B(3, 4)), bs('12 : 4 = 3. Ook uit hetzelfde blok.', B(3, 4))],
          q: [dt(3, 4), dt(5, 6), tm(2, 9, 'Bekend: 9 + 9.', '9 + 9 = <b>18</b>.')]
        },
        zelf: [{ gen: 'rekenen/tafels', diff: 'medium' }, { gen: 'rekenen/tafels', diff: 'hard' }, dt(6, 9), dt(7, 7), tm(8, 8, 'Bekend: 8 → 16 → 32 → 64.', '<b>64</b>.'), { gen: 'rekenen/delen', diff: 'easy' }],
        pip: { vraag: 'Hoe vind je 56 : 7 als je 7 × 8 kent?', opties: ['Omdraaien: 7 × 8 = 56, dus 56 : 7 = 8', '56 + 7', '56 − 7'], goed: 0 },
        trucs: ['T23', 'T02', 'T09'], verbinding: 'tabel-tafels'
      }
    ],
    proef: {
      n: 10, gen: ['rekenen/tafels'], mix: ['rekenen/verhaal', 'rekenen/geld'],
      items: [
        tm(7, 8, 'Bekend: 5 × 8 = 40, plus 2 × 8.', '40 + 16 = <b>56</b>.'), t9(7), an(6, 7, 1, 1), sp(6, 34), K('12 × 99 =', 1188, 'Bekend: 12 × 100 = 1200. Bouw: haal 12 eraf.', '1200 − 12 = <b>1188</b>.', { 1212: 'Bijna! Je telde 12 erbij. 99 is minder dan 100, dus 12 eraf.' }),
        K('18 × 25 =', 450, 'Bekend: 9 × 50.', '9 × 50 = <b>450</b>.', { 225: 'Bijna! Verdubbel de 25 ook.' }),
        ctx('Een boot heeft 7 rijen met 38 stoelen. Hoeveel stoelen?', 7, 38, 'Bekend: 7 × 30 en 7 × 8.', '210 + 56 = <b>266</b>.', { 218: 'Bijna! Je vergat de 8 ook 7 keer te nemen.' }),
        ctx('Een kraam verkoopt 6 dozen met 70 mango\'s. Hoeveel mango\'s?', 6, 70, 'Bekend: 6 × 7 = 42. Bouw: één nul erbij.', '6 × 7 = 42, dus <b>420</b>.', { 42: 'Bijna! De nul is weg. Zet hem terug.', 4200: 'Bijna! Dat zijn te veel nullen.' }),
        CH('61 × 99 schat je als ...', ['iets minder dan 6100', 'iets meer dan 6100', 'ongeveer 600'], 0, 'Bekijk: 99 is bijna 100.', '99 × 61 = 6039, iets onder 6100.', { 'iets meer dan 6100': 'Bijna! 99 is minder dan 100.', 'ongeveer 600': 'Kijk nog eens: 100 × 61 is veel meer dan 600.' }),
        dt(8, 7)
      ]
    }
  }));

  /* ======================================================================
     DELEN
     ====================================================================== */
  const BUS = { model: 'blokken', st: { stapels: [40, 40, 40, 5], gelijk: false } };
  registerLes('rekenen/delen', klaar({
    aanpak: {
      naam: 'De Pip-hap-aanpak',
      ezel: 'Keer – Hap – Rest – Check: Pip hapt eerst groot!', // eigen ezelsbrug
      stappen: ['Keer: maak er een keersom van', 'Hap: neem grote happen', 'Rest: kijk wat overblijft', 'Check: keer terug en plus rest'],
      voorbeeld: { som: '361 : 7', regels: ['Keer: 7 × ? = 361', 'Hap: 7 × 50 = 350, nog 11', 'Hap: 7 × 1 = 7, nog 4', 'Rest: 51 rest 4', 'Check: 51 × 7 + 4 = 361 ✓'] }
    },
    lessen: [
      /* ---------- 1. eerlijk delen ---------- */
      {
        id: 'delen-1', titel: 'Eerlijk delen en deeltafels', doel: 'Ik deel eerlijk en gebruik de keertafel.',
        warm: [{ gen: 'rekenen/tafels', diff: 'easy' }, tm(4, 6, 'Bekend: 4 × 5 = 20, plus 4.', '20 + 4 = <b>24</b>.')],
        film: [
          bs('Twaalf blokjes eerlijk verdelen over 3 rijen.', B(3, 4), jw('Hoeveel per rij?', ['4', '9', '36'], 0)),
          bs('Keer: 3 × 4 = 12. Dus 12 : 3 = 4.', B(3, 4)),
          bs('Draai om: 12 : 4 = 3. Dezelfde rechthoek, andere vraag.', B(4, 3)),
          bs('Ook 56 : 7. Keer: 7 × 8 = 56. Dus 8.', B(7, 8)),
          bs('Check: 8 × 7 = 56. Delen en keer zijn elkaars omgekeerde.', B(7, 8), jw('Wat is 56 : 7?', ['8', '7', '49'], 0))
        ],
        samen: [
          { stap: 'Keer: maak er een keersom van', q: dt(4, 6) },
          { stap: 'Hap: ken je een bekende tafel?', q: dt(5, 7) },
          { stap: 'Check: keer terug', q: K('Je weet 8 × 6 = 48. Wat is 48 : 6?', 8, 'Check: omdraaien: 48 : 6 = 8 want 8 × 6 = 48.', '8 × 6 = 48, dus 48 : 6 = <b>8</b>.', { 6: 'Bijna! Dat is de deler. Vraag je af: 6 × ? = 48.' }) }
        ],
        check: [dt(7, 6), dt(9, 8), K('36 snoepjes eerlijk over 4 kinderen. Hoeveel krijgt ieder?', 9, 'Keer: 4 × ? = 36. Bekend: 4 × 9.', '4 × 9 = 36, dus 36 : 4 = <b>9</b>.', { 32: 'Bijna! Dat is min. Delen is: 4 × ? = 36.', 40: 'Bijna! Dat is plus. Delen is: 4 × ? = 36.' })],
        extra: {
          film: [bs('6 blokjes over 2 rijen: 3 per rij. 6 : 2 = 3.', B(2, 3)), bs('Check: 2 × 3 = 6. Klopt.', B(2, 3))],
          q: [dt(2, 5), dt(3, 4), dt(5, 5)]
        },
        zelf: [dt(6, 7), dt(8, 8), dt(9, 6), K('54 koekjes in 6 gelijke dozen. Hoeveel per doos?', 9, 'Keer: 6 × ? = 54. Denk aan 6 × 9.', '6 × 9 = 54, dus 54 : 6 = <b>9</b>.', { 48: 'Bijna! Delen is niet min. Vraag: 6 × ? = 54.' }), { gen: 'rekenen/delen', diff: 'easy' }, { gen: 'rekenen/delen', diff: 'easy' }],
        pip: { vraag: 'Hoe vind je 42 : 6 als je 6 × 7 kent?', opties: ['6 × 7 = 42, dus 42 : 6 = 7', '42 − 6', '42 + 6'], goed: 0 },
        trucs: ['T23', 'T33'], verbinding: 'keer-deel-omkeren'
      },
      /* ---------- 2. rest ---------- */
      {
        id: 'delen-2', titel: 'Delen met rest', doel: 'Ik deel met rest en reken de rest uit.',
        warm: [{ gen: 'rekenen/delen', diff: 'easy' }, dt(4, 7)],
        film: [
          bs('Blok: 25 blokjes over 4 rijen. Het past niet precies.', B(4, 6)),
          sc('Hap: 4 × 6 = 24. Dat is een grote hap van 25.', 'brug', { lo: 0, hi: 28, step: 4, labels: [0, 24, 25], dots: [{ v: 24, label: '24' }, { v: 25, label: '25', c: 'a' }], hops: [{ from: 0, to: 24, label: '6 × 4' }] }, jw('Hoeveel blijft er over?', ['1', '6', '24'], 0)),
          sc('Rest: 25 min 24 is 1. Dus 25 : 4 = 6 rest 1.', 'brug', { lo: 0, hi: 28, step: 4, labels: [0, 24, 25], dots: [{ v: 24, label: '24' }, { v: 25, label: 'rest 1', c: 'ok' }], hops: [{ from: 0, to: 24, label: '6 × 4' }, { from: 24, to: 25, label: 'rest 1' }] }),
          sc('De rest is altijd kleiner dan de deler. Hier 1 is kleiner dan 4.', 'tekst', { html: '<b>25 : 4 = 6 rest 1</b><br>rest 1 &lt; deler 4' }),
          sc('Check: 6 × 4 = 24 en plus 1 is 25. Klopt!', 'tekst', { html: '<b>6 × 4 + 1 = 25 ✓</b>' })
        ],
        samen: [
          { stap: 'Keer en Hap: grootste tafelsom eronder', q: dq(29, 6) },
          { stap: 'Rest: kijk wat overblijft', q: drest(29, 6) },
          { stap: 'Check: keer terug en plus rest', q: K('Check: 4 × 6 + 5 = ?', 29, 'Check: eerst keer, dan de rest erbij.', '24 + 5 = <b>29</b>. Dat is het getal waar je mee begon.') }
        ],
        check: [dq(47, 5), drest(47, 5), K('Sem zegt: 30 : 7 = 3 rest 9. Wat is de rest echt?', 2, 'Hap: 7 × 4 = 28. De rest is kleiner dan 7.', '30 : 7 = 4 rest <b>2</b>, want 7 × 4 = 28. Rest 9 is te groot.', { 9: 'Bijna! Rest 9 is groter dan 7. Neem een hap meer.' })],
        extra: {
          film: [bs('13 blokjes over 4 rijen: 4 × 3 = 12. Er blijft 1 over.', B(4, 3)), bs('Dus 13 : 4 = 3 rest 1.', B(4, 3))],
          q: [dq(13, 4), drest(13, 4), drest(17, 5)]
        },
        zelf: [drest(38, 6), dq(52, 8), drest(52, 8), K('25 : 6 = 4 rest ?', 1, 'Hap: 6 × 4 = 24. Rest: 25 − 24.', '25 − 24 = <b>1</b>.', { 7: 'Bijna! Rest 7 is groter dan 6. Neem een hap meer.' }), { gen: 'rekenen/delen', diff: 'medium' }, { gen: 'rekenen/delen', diff: 'medium' }],
        pip: { vraag: 'Waarom kan bij delen door 6 de rest nooit 6 zijn?', opties: ['Dan past er nog een hap in', 'Omdat 6 een even getal is', 'Dat mag niet van de juf'], goed: 0 },
        trucs: ['T26', 'T27'], verbinding: 'keer-deel-omkeren'
      },
      /* ---------- 3. betekenis rest ---------- */
      {
        id: 'delen-3', titel: 'Wat betekent de rest?', doel: 'Ik weet wat ik met de rest doe in een verhaal.',
        warm: [{ gen: 'rekenen/delen', diff: 'medium' }, drest(23, 5)],
        film: [
          sc('125 kinderen gaan met bussen. In elke bus passen 40.', BUS.model, { stapels: [40, 40, 40], gelijk: false }),
          sc('Hap: 3 volle bussen is 120. Rest: 5 kinderen staan nog.', BUS.model, BUS.st, jw('Hoeveel bussen heb je nodig?', ['4', '3', '5'], 0)),
          sc('Die 5 kinderen nemen een vierde bus. De rest rond je omhoog: 4.', BUS.model, BUS.st),
          sc('Anders: 23 koekjes eerlijk over 5 kinderen. Ieder krijgt 4.', 'taart', { n: 5, kleur: [0, 1, 2, 3] }),
          sc('De 3 koekjes die overblijven, krijgt niemand. De rest laat je weg: 4.', 'taart', { n: 5, kleur: [0, 1, 2] }),
          sc('Soms deel je de rest ook. 7 repen over 3 kinderen: 2 rest 1.', 'taart', { n: 3, kleur: [0] }),
          sc('Het laatste stuk deel je in 3. Iedereen krijgt 2 en een derde.', 'taart', { n: 3, kleur: [0] })
        ],
        samen: [
          { stap: 'Keer en Hap: deel eerst', q: K('125 kinderen, per bus passen er 40. 125 : 40 = 3 rest 5. Hoeveel bussen heb je nodig?', 4, 'Rest: 5 kinderen blijven staan. Zij hebben ook een bus nodig.', '3 volle bussen en 5 kinderen over: ze nemen een vierde bus. <b>4</b> bussen.', { 3: 'Bijna! De 5 kinderen met de rest moeten ook mee. Dat is een bus erbij.' }) },
          { stap: 'Rest: wat doe je met de rest?', q: K('23 koekjes, 5 kinderen eerlijk. Hoeveel krijgt ieder (hele koekjes)?', 4, 'Rest: de 3 koekjes die overblijven kun je niet eerlijk geven.', '23 : 5 = 4 rest 3. Ieder krijgt <b>4</b>.', { 5: 'Bijna! Voor 5 koekjes per kind heb je 25 nodig.' }) },
          { stap: 'Check: past het bij het verhaal?', q: CH('7 repen eerlijk over 3 kinderen. Hoeveel krijgt ieder?', ['2 en een derde', '2 rest 1', '3'], 0, 'Rest: de rest 1 deel je ook in 3 stukjes.', '7 : 3 = 2 rest 1. De rest 1 deel je in 3: ieder krijgt <b>2⅓</b>.', { '2 rest 1': 'Bijna! Bij repen mag je delen. De rest 1 verdeel je ook over 3.', '3': 'Bijna! 3 × 3 = 9, dat zijn meer repen dan je hebt.' }) }
        ],
        check: [K('50 eieren, in een doos passen 6. Hoeveel dozen heb je nodig?', 9, 'Keer: 50 : 6 = 8 rest 2. Rest: twee eieren hebben ook een doos nodig.', '8 volle dozen en 2 eieren over: dozen. <b>9</b>.', { 8: 'Bijna! De 2 eieren die overblijven hebben ook een doos nodig.' }),
          K('Mila heeft 50 euro. Een boekje kost 6 euro. Hoeveel boekjes kan ze kopen?', 8, 'Keer: 50 : 6 = 8 rest 2. Rest: voor een negende boekje is 2 euro te weinig.', '8 × 6 = 48. Met de rest 2 kun je er geen kopen: <b>8</b>.', { 9: 'Bijna! Voor een negende boekje heeft ze maar 2 euro over.' }),
          CH('Hoe ga je om met rest bij 125 : 40 (bussen)?', ['Omhoog afronden: een bus erbij', 'Weglaten', 'Rest is altijd nul'], 0, 'Rest: de rest kinderen moeten ook mee.', '125 : 40 = 3 rest 5. Die 5 kinderen hebben nog een bus nodig.', { Weglaten: 'Bijna! Die kinderen blijven dan achter. Ze moeten mee.', 'Rest is altijd nul': 'Kijk nog eens: 3 × 40 = 120, niet 125.' })],
        extra: {
          film: [sc('11 appels, tassen van 4: twee vol, rest 3. Drie tassen.', 'blokken', { stapels: [4, 4, 3], gelijk: false }), sc('De rest 3 krijgt ook een tas. Omhoog afronden.', 'blokken', { stapels: [4, 4, 3], gelijk: false })],
          q: [K('11 appels, in een tas passen 4. Hoeveel tassen?', 3, 'Rest: 11 : 4 = 2 rest 3. De rest heeft ook een tas nodig.', '2 volle tassen en 3 appels: <b>3</b> tassen.', { 2: 'Bijna! De 3 appels die overblijven hebben ook een tas nodig.' }), K('11 koekjes, 4 kinderen. Hoeveel hele koekjes elk?', 2, 'Rest: 11 : 4 = 2 rest 3.', '4 × 2 = 8. Ieder krijgt <b>2</b> hele koekjes.', { 3: 'Bijna! 4 × 3 = 12, dat zijn meer koekjes dan je hebt.' }), K('13 kinderen, auto\'s met 4 plekken. Hoeveel auto\'s?', 4, 'Rest: 13 : 4 = 3 rest 1. Ook dat kind moet mee.', '3 volle auto\'s en 1 kind: <b>4</b> auto\'s.', { 3: 'Bijna! Dat ene kind moet ook mee.' })]
        },
        zelf: [K('361 kinderen varen in boten van 7. Hoeveel boten heb je nodig?', 52, 'Keer: 361 : 7 = 51 rest 4. Rest: 4 kinderen hebben ook een boot nodig.', '51 volle boten en 4 kinderen over: <b>52</b> boten.', { 51: 'Bijna! De 4 kinderen met de rest moeten ook in een boot.' }),
          K('Een lint van 100 cm. Je knipt stukken van 30 cm. Hoeveel hele stukken?', 3, 'Rest: 100 : 30 = 3 rest 10. De rest is te kort voor een stuk.', '3 × 30 = 90. Er blijft 10 cm over: <b>3</b> stukken.', { 4: 'Bijna! Het laatste stukje is maar 10 cm. Dat is geen heel stuk.' }),
          K('Een busje vervoert 8 mensen. Hoeveel busjes voor 50 mensen?', 7, 'Keer: 50 : 8 = 6 rest 2. De rest moet ook mee.', '6 volle busjes en 2 mensen: <b>7</b> busjes.', { 6: 'Bijna! De 2 mensen die overblijven moeten ook mee.' }),
          K('17 stickers eerlijk over 5 kinderen. Hoeveel stickers over?', 2, 'Hap: 5 × 3 = 15. Rest: 17 − 15.', '17 − 15 = <b>2</b> stickers over.', { 3: 'Bijna! Dat is het aantal stickers per kind. De rest is wat overblijft.' }), { gen: 'rekenen/delen', diff: 'medium' }, { gen: 'rekenen/verhaal', diff: 'medium' }],
        pip: { vraag: 'Wanneer rond je de rest omhoog af?', opties: ['Als alles mee moet, zoals kinderen in bussen', 'Altijd', 'Nooit'], goed: 0 },
        trucs: ['T26', 'T27', 'X02'], verbinding: 'rest-breuk'
      },
      /* ---------- 4. analogie ---------- */
      {
        id: 'delen-4', titel: 'Delen met nullen', doel: 'Ik gebruik 36 : 9 voor 3600 : 90.',
        warm: [{ gen: 'rekenen/delen', diff: 'easy' }, dt(9, 4)],
        film: [
          sc('Keer: 36 : 9 = 4. Dat is 9 × 4 = 36.', 'tabel', { rijen: [['getal', 36], [': 9', 4]], pijlen: [] }),
          sc('Hap: 360 : 9 is tien keer zoveel. 360 : 9 = 40.', 'tabel', { rijen: [['getal', 36, 360], [': 9', 4, 40]], pijlen: [{ van: 1, naar: 2, label: '× 10' }] }),
          sc('Nog tien keer: 3600 : 9 = 400.', 'tabel', { rijen: [['getal', 36, 360, 3600], [': 9', 4, 40, 400]], pijlen: [{ van: 1, naar: 2, label: '× 10' }, { van: 2, naar: 3, label: '× 10' }] }),
          sc('Nu 3600 : 90. Schrap evenveel nullen boven en onder.', 'tekst', { html: '<b>3600 : 90</b><br>= 360 : 9<br>= <b>40</b>' }, jw('Wat is 3600 : 90?', ['40', '4', '400'], 0)),
          sc('Check: 40 × 90 = 3600. Klopt!', 'tekst', { html: '<b>40 × 90 = 3600 ✓</b>' })
        ],
        samen: [
          { stap: 'Keer: de tafel zonder nullen', q: dn(5, 4, 1, 0) },
          { stap: 'Hap: schrap evenveel nullen', q: dn(6, 7, 2, 1) },
          { stap: 'Check: keer terug', q: dn(4, 9, 2, 1) }
        ],
        check: [dn(8, 5, 2, 0), dn(3, 6, 2, 1), K('2400 pennen in dozen van 60. Hoeveel dozen?', 40, 'Keer: 24 : 6 = 4. Schrap een nul boven en onder.', '2400 : 60 = 240 : 6 = <b>40</b>.', { 4: 'Bijna! Je schrapte te veel nullen. Check: 4 × 60 = 240, niet 2400.', 400: 'Bijna! Check: 400 × 60 is veel meer dan 2400.' })],
        extra: {
          film: [sc('6 : 3 = 2. Dus 60 : 3 = 20.', 'tabel', { rijen: [['getal', 6, 60], [': 3', 2, 20]], pijlen: [{ van: 1, naar: 2, label: '× 10' }] }), sc('En 600 : 3 = 200. Twee nullen erbij.', 'tabel', { rijen: [['getal', 6, 60, 600], [': 3', 2, 20, 200]], pijlen: [{ van: 1, naar: 2, label: '× 10' }, { van: 2, naar: 3, label: '× 10' }] })],
          q: [K('60 : 2 =', 30, 'Keer: 6 : 2 = 3. Zet een nul erbij.', '6 : 2 = 3, dus 60 : 2 = <b>30</b>.', { 3: 'Bijna! Je liet de nul vallen.' }), K('800 : 4 =', 200, 'Keer: 8 : 4 = 2. Twee nullen erbij.', '8 : 4 = 2, dus 800 : 4 = <b>200</b>.', { 20: 'Bijna! Er ontbreekt een nul.' }), K('200 : 20 =', 10, 'Schrap een nul boven en onder: 20 : 2.', '20 : 2 = <b>10</b>.', { 1: 'Bijna! Controleer: 1 × 20 = 20, niet 200.' })]
        },
        zelf: [dn(8, 4, 2, 1), dn(7, 6, 1, 0), dn(9, 5, 2, 1), dn(6, 8, 1, 1), K('Een toren van 2400 blokjes in stapels van 60. Hoeveel stapels?', 40, 'Keer: 24 : 6 = 4. Schrap de nul.', '2400 : 60 = <b>40</b> stapels.', { 4: 'Bijna! Je schrapte te veel nullen.' }), { gen: 'rekenen/delen', diff: 'hard' }],
        pip: { vraag: 'Hoe reken je 3600 : 90 uit?', opties: ['Schrap een nul boven en onder: 360 : 9 = 40', 'Schrap alleen boven een nul', '36 : 9 = 4 en klaar'], goed: 0 },
        trucs: ['T24', 'T19', 'T33'], verbinding: 'analogie-nullen'
      },
      /* ---------- 5. splitsen ---------- */
      {
        id: 'delen-5', titel: 'Delen met splitsen', doel: 'Ik splits 165 : 3 in twee makkelijke stukken.',
        warm: [{ gen: 'rekenen/delen', diff: 'medium' }, dn(3, 5, 1, 0)],
        film: [
          sc('Keer: 165 : 3. Zoek twee stukken die je makkelijk deelt.', 'brug', { lo: 0, hi: 170, step: 30, labels: [0, 150, 165], dots: [{ v: 165, label: '165', c: 'a' }] }),
          sc('Hap: splits 165 in 150 en 15. Beide deel je met 3.', 'brug', { lo: 0, hi: 170, step: 30, labels: [0, 150, 165], dots: [{ v: 150, label: '150' }, { v: 165, label: '15 erbij', c: 'a' }], hops: [{ from: 0, to: 150, label: '150' }, { from: 150, to: 165, label: '15' }] }),
          sc('150 : 3 = 50 en 15 : 3 = 5.', 'tekst', { html: '150 : 3 = <b>50</b><br>15 : 3 = <b>5</b>' }, jw('Wat doe je dan?', ['50 + 5 optellen', '50 en 5 aan elkaar plakken'], 0)),
          sc('Tel op: 50 + 5 = 55. Dus 165 : 3 = 55.', 'tekst', { html: '<b>165 : 3 = 55</b>' }),
          sc('Check: 55 × 3 = 165. Klopt!', 'tekst', { html: '<b>55 × 3 = 165 ✓</b>' })
        ],
        samen: [
          { stap: 'Hap: splits in handige stukken', q: spd(84, 4, 80, 4) },
          { stap: 'Keer en Hap: tientallen en eenheden', q: spd(96, 3, 90, 6) },
          { stap: 'Check: keer terug', q: spd(165, 3, 150, 15) }
        ],
        check: [spd(78, 6, 60, 18), spd(144, 4, 120, 24), K('156 kinderen in 6 gelijke groepen. Hoeveel per groep? (splits 120 + 36)', 26, 'Hap: 120 : 6 = 20 en 36 : 6 = 6.', '20 + 6 = <b>26</b>.', { 206: 'Bijna! Plak 20 en 6 niet aan elkaar. Tel op.' })],
        extra: {
          film: [sc('48 : 4: splits 40 en 8. Dat is 10 en 2.', 'tekst', { html: '48 = 40 + 8<br>10 + 2 = <b>12</b>' }), sc('Dus 48 : 4 = 12. Check: 12 × 4 = 48.', 'tekst', { html: '<b>12 × 4 = 48 ✓</b>' })],
          q: [spd(48, 4, 40, 8), spd(63, 3, 60, 3), spd(55, 5, 50, 5)]
        },
        zelf: [spd(84, 7, 70, 14), spd(132, 4, 120, 12), spd(225, 5, 200, 25), spd(168, 8, 160, 8), K('Een lint van 192 cm in 6 gelijke stukken. Hoe lang is elk stuk? (splits 180 + 12)', 32, 'Hap: 180 : 6 = 30 en 12 : 6 = 2.', '30 + 2 = <b>32</b> cm.', { 302: 'Bijna! Plak 30 en 2 niet aan elkaar. Tel op.' }), { gen: 'rekenen/delen', diff: 'hard' }],
        pip: { vraag: 'Hoe splits je 165 : 3 handig?', opties: ['150 : 3 en 15 : 3, dan optellen', '100 : 3 en 65 : 3', '165 − 3'], goed: 0 },
        trucs: ['T25', 'T31', 'T32'], verbinding: 'rechthoek-splitsen'
      },
      /* ---------- 6. happend delen ---------- */
      {
        id: 'delen-6', titel: 'Happend delen', doel: 'Ik deel 252 : 6 met grote happen.',
        warm: [{ gen: 'rekenen/delen', diff: 'medium' }, drest(46, 7)],
        film: [
          sc('Keer: 6 × ? = 252. Hap: begin groot, 6 × 40 = 240.', 'brug', { lo: 0, hi: 260, step: 60, labels: [0, 240, 252], dots: [{ v: 240, label: '240' }, { v: 252, label: '252', c: 'a' }], hops: [{ from: 0, to: 240, label: '40 × 6' }] }),
          sc('Rest: 252 min 240 is 12. Nog een hap: 6 × 2 = 12.', 'brug', { lo: 0, hi: 260, step: 60, labels: [0, 240, 252], dots: [{ v: 240, label: '240' }, { v: 252, label: '252', c: 'ok' }], hops: [{ from: 0, to: 240, label: '40 × 6' }, { from: 240, to: 252, label: '2 × 6' }] }, jw('Hoeveel happen samen?', ['40 + 2', '40 en 2 aan elkaar'], 0)),
          sc('40 plus 2 is 42. Dus 252 : 6 = 42.', 'tekst', { html: '<b>252 : 6 = 42</b>' }),
          sc('Met rest: 361 : 7. Hap: 7 × 50 = 350. Rest 11.', 'brug', { lo: 0, hi: 370, step: 70, labels: [0, 350, 357, 361], dots: [{ v: 350, label: '350' }, { v: 357, label: '357' }, { v: 361, label: '361', c: 'a' }], hops: [{ from: 0, to: 350, label: '50 × 7' }] }),
          sc('Nog een hap: 7 × 1 = 7. Rest 4. Dus 51 rest 4.', 'brug', { lo: 0, hi: 370, step: 70, labels: [0, 350, 357, 361], dots: [{ v: 350, label: '350' }, { v: 357, label: '357' }, { v: 361, label: 'rest 4', c: 'ok' }], hops: [{ from: 0, to: 350, label: '50 × 7' }, { from: 350, to: 357, label: '1 × 7' }, { from: 357, to: 361, label: 'rest 4' }] }),
          sc('Check: 51 × 7 = 357. Plus rest 4 is 361. Klopt!', 'tekst', { html: '<b>51 × 7 + 4 = 361 ✓</b>' })
        ],
        samen: [
          { stap: 'Hap: de grote hap eerst', q: happen(252, 6, 40) },
          { stap: 'Rest: tweede hap', q: happen(195, 5, 30) },
          { stap: 'Check: keer terug en plus rest', q: K('361 : 7 = 51 rest 4. Check: 51 × 7 + 4 = ?', 361, 'Check: 51 × 7 = 357 (50 × 7 + 7).', '357 + 4 = <b>361</b> ✓.') }
        ],
        check: [happen(336, 8, 40), K('361 : 7 = ... (hele deel)', 51, 'Hap: 7 × 50 = 350. Rest 11: nog 7 × 1.', '51 rest 4. Het hele deel is <b>51</b>.', { 50: 'Bijna! Na 350 blijft 11 over. Daar past nog een 7 in.', 52: 'Bijna! 52 × 7 = 364, dat is meer dan 361.' }), ctx('In een tuin staan 6 rijen met 42 plantjes. Hoeveel plantjes? Check met 252 : 6.', 6, 42, 'Bekend: 6 × 40 en 6 × 2.', '240 + 12 = <b>252</b>. Check: 252 : 6 = 42.')],
        extra: {
          film: [sc('96 : 4: 20 × 4 = 80. Rest 16.', 'brug', { lo: 0, hi: 100, step: 20, labels: [0, 80, 96], dots: [{ v: 80, label: '80' }, { v: 96, label: '96', c: 'ok' }], hops: [{ from: 0, to: 80, label: '20 × 4' }, { from: 80, to: 96, label: '4 × 4' }] }), sc('20 plus 4 is 24. Dus 96 : 4 = 24.', 'tekst', { html: '<b>96 : 4 = 24</b>' })],
          q: [happen(96, 4, 20), happen(75, 3, 20), happen(84, 6, 10)]
        },
        zelf: [happen(252, 6, 40), happen(378, 9, 40), happen(224, 7, 30), dq(361, 7), drest(361, 7), { gen: 'rekenen/delen', diff: 'hard' }],
        pip: { vraag: 'Waarom begin je bij happend delen met een grote hap?', opties: ['Dan blijven er maar weinig happen over', 'Omdat het moet', 'Een grote hap is altijd goed'], goed: 0 },
        trucs: ['T26', 'T27', 'T33'], verbinding: 'breuk-delen'
      },
      /* ---------- 7. controleren ---------- */
      {
        id: 'delen-7', titel: 'Keer en deel controleren', doel: 'Ik check een deelsom met keer en rest.',
        warm: [{ gen: 'rekenen/delen', diff: 'medium' }, tm(8, 7, 'Bekend: 8 → 16 → 32 → 56.', '<b>56</b>.')],
        film: [
          bs('Keer en deel zijn elkaars omgekeerde. 7 × 8 = 56.', B(7, 8)),
          bs('Dus 56 : 7 = 8 en 56 : 8 = 7.', B(7, 8), jw('Wat is 56 : 8?', ['7', '8', '48'], 0)),
          sc('Check: keer terug. Stel 7 × 48 = 336. Check met 336 : 7.', 'tekst', { html: '<b>7 × 48 = 336</b><br>336 : 7 = 48 ✓' }),
          sc('47 : 5 = 9 rest 2. Check: 45 + 2 = 47.', 'tekst', { html: '<b>47 : 5 = 9 rest 2</b><br>9 × 5 + 2 = 47 ✓' }),
          sc('Rest 7? Dan past er nog een hap in. Rest is kleiner.', 'tekst', { html: 'rest <b>&lt;</b> deler<br>2 &lt; 5 ✓' })
        ],
        samen: [
          { stap: 'Keer: maak de omgekeerde som', q: K('7 × 48 = 336. Wat is 336 : 7?', 48, 'Keer: omgekeerde som. 336 : 7 = 48 want 48 × 7 = 336.', '336 : 7 = <b>48</b>.', { 7: 'Bijna! Dat is de deler. De uitkomst is 48.' }) },
          { stap: 'Rest: past de rest bij de deler?', q: CH('Welke uitkomst kan niet kloppen?', ['23 : 5 = 3 rest 8', '23 : 5 = 4 rest 3'], 0, 'Rest: de rest moet kleiner zijn dan 5.', 'Rest 8 is groter dan 5. Dus 23 : 5 = 4 rest 3.', { '23 : 5 = 4 rest 3': 'Bijna! Check: 4 × 5 + 3 = 23. Dat klopt wel.' }) },
          { stap: 'Check: keer terug en plus rest', q: CH('Welke uitkomst klopt: 52 : 6?', ['8 rest 4', '8 rest 6', '9 rest 4'], 0, 'Check: 8 × 6 + 4 = 52.', '8 × 6 = 48 en 48 + 4 = 52. Dus 8 rest 4.', { '8 rest 6': 'Bijna! Rest 6 is niet kleiner dan de deler 6.', '9 rest 4': 'Bijna! 9 × 6 + 4 = 58, dat is niet 52.' }) }
        ],
        check: [K('9 × 24 = 216. Wat is 216 : 9?', 24, 'Keer: omgekeerde som.', '216 : 9 = <b>24</b>.', { 9: 'Bijna! Dat is de deler.' }), CH('Welke uitkomst klopt: 47 : 5?', ['9 rest 2', '8 rest 7', '9 rest 7'], 0, 'Check: 9 × 5 + 2 = 47.', '9 × 5 = 45 en 45 + 2 = 47. Rest 2 is kleiner dan 5.', { '8 rest 7': 'Bijna! Rest 7 is groter dan 5.', '9 rest 7': 'Bijna! Rest 7 is groter dan 5.' }), K('Check: 15 × 8 + 3 = ?', 123, 'Check: 15 × 8 = 120.', '120 + 3 = <b>123</b>. Dus 123 : 8 = 15 rest 3.')],
        extra: {
          film: [bs('4 × 3 = 12. Dus 12 : 3 = 4.', B(4, 3)), bs('En 12 : 4 = 3. Keer en deel horen bij elkaar.', B(4, 3))],
          q: [K('6 × 4 = 24. Wat is 24 : 6?', 4, 'Keer: omgekeerde som.', '24 : 6 = <b>4</b>.', { 6: 'Bijna! Dat is de deler.' }), K('5 × 9 = 45. Wat is 45 : 5?', 9, 'Keer: omgekeerde som.', '45 : 5 = <b>9</b>.', { 5: 'Bijna! Dat is de deler.' }), drest(11, 3)]
        },
        zelf: [K('8 × 17 = 136. Wat is 136 : 8?', 17, 'Keer: omgekeerde som.', '136 : 8 = <b>17</b>.', { 8: 'Bijna! Dat is de deler.' }), CH('Welke uitkomst klopt: 83 : 9?', ['9 rest 2', '8 rest 11', '10 rest 2'], 0, 'Check: 9 × 9 + 2 = 83.', '9 × 9 = 81 en 81 + 2 = 83.', { '8 rest 11': 'Bijna! Rest 11 is groter dan 9.', '10 rest 2': 'Bijna! 10 × 9 + 2 = 92, niet 83.' }), K('Check: 12 × 6 + 5 = ?', 77, 'Check: 12 × 6 = 72.', '72 + 5 = <b>77</b>.'), dq(77, 6), drest(77, 6), { gen: 'rekenen/delen', diff: 'hard' }],
        pip: { vraag: 'Hoe check je 252 : 6 = 42?', opties: ['42 × 6 = 252', '252 + 6', '42 + 6'], goed: 0 },
        trucs: ['T33', 'T27', 'T23', 'X01'], verbinding: 'keer-deel-omkeren'
      },
      /* ---------- 8. vlot ---------- */
      {
        id: 'delen-8', titel: 'Deeltafels vlot', doel: 'Ik ken de deeltafels vlot, ook met rest.',
        warm: [{ gen: 'rekenen/delen', diff: 'easy' }, dt(6, 8)],
        film: [
          bs('Elke keertafel geeft twee deeltafels. 6 × 8 = 48.', B(6, 8)),
          bs('Dus 48 : 6 = 8 en 48 : 8 = 6.', B(6, 8), jw('Wat is 48 : 6?', ['8', '6', '42'], 0)),
          sc('Een som vergeten? Zoek de tafel in de tabel.', 'tabel', { rijen: [['aantal', 1, 2, 5, 6], ['keer 7', 7, 14, 35, 42]], pijlen: [{ van: 3, naar: 4, label: '+ 1 keer' }] }),
          sc('Ligt het getal er tussenin? Dan is er een rest.', 'tabel', { rijen: [['aantal', 5, 6, 7], ['keer 7', 35, 42, 49]], pijlen: [] }),
          sc('Voorbeeld: 45 : 7. Tussen 42 en 49. Dus 6 rest 3.', 'tekst', { html: '<b>45 : 7</b><br>6 × 7 = 42, rest 3' })
        ],
        samen: [
          { stap: 'Keer: maak er een keersom van', q: dt(7, 9) },
          { stap: 'Hap: grootste tafelsom eronder', q: dq(45, 7) },
          { stap: 'Rest: kijk wat overblijft', q: drest(45, 7) }
        ],
        check: [dt(8, 6), dq(60, 9), drest(60, 9)],
        extra: {
          film: [bs('2 × 5 = 10. Dus 10 : 2 = 5.', B(2, 5)), bs('Elke keersom heeft twee deelsommen.', B(2, 5))],
          q: [dt(2, 6), dt(5, 8), drest(14, 4)]
        },
        zelf: [{ gen: 'rekenen/delen', diff: 'easy' }, { gen: 'rekenen/delen', diff: 'medium' }, dt(9, 9), dt(8, 7), drest(53, 8), { gen: 'rekenen/delen', diff: 'medium' }],
        pip: { vraag: 'Welke deelsommen horen bij 6 × 7 = 42?', opties: ['42 : 6 = 7 en 42 : 7 = 6', '42 : 6 = 6', '42 : 7 = 7'], goed: 0 },
        trucs: ['T23', 'T26', 'T28'], verbinding: 'tabel-tafels'
      }
    ],
    proef: {
      n: 10, gen: ['rekenen/delen'], mix: ['rekenen/verhaal', 'rekenen/geld'],
      items: [
        dt(7, 8), dq(47, 5), drest(47, 5), dn(6, 4, 2, 1), spd(165, 3, 150, 15), happen(252, 6, 40),
        K('125 kinderen, per bus passen er 40. Hoeveel bussen?', 4, 'Rest: 125 : 40 = 3 rest 5. De 5 kinderen moeten ook mee.', '3 bussen en nog 5 kinderen: <b>4</b> bussen.', { 3: 'Bijna! De 5 kinderen met de rest moeten ook mee.' }),
        K('23 koekjes eerlijk over 5 kinderen. Hoeveel hele koekjes elk?', 4, 'Rest: 23 : 5 = 4 rest 3.', '4 × 5 = 20. Ieder krijgt <b>4</b>.', { 5: 'Bijna! Voor 5 elk heb je 25 koekjes nodig.' }),
        CH('Welke uitkomst klopt: 52 : 6?', ['8 rest 4', '8 rest 6', '9 rest 4'], 0, 'Check: 8 × 6 + 4 = 52.', '8 × 6 = 48 en 48 + 4 = 52.', { '8 rest 6': 'Bijna! De rest is niet kleiner dan de deler.', '9 rest 4': 'Bijna! 9 × 6 + 4 = 58.' }),
        K('3600 : 90 =', 40, 'Keer: schrap een nul boven en onder. 360 : 9.', '360 : 9 = <b>40</b>.', { 4: 'Bijna! Je schrapte te veel nullen. Check: 4 × 90 = 360.', 400: 'Bijna! Check: 400 × 90 is veel te veel.' })
      ]
    }
  }));
}
