'use strict';
/* =====================================================================
   De Leerschool - lessen: breuken & kommagetallen, verhoudingen, procenten, taartpunten
   Alleen data. Alle antwoorden zijn uitgerekend.
   ===================================================================== */
{
  // ---------- kleine bouwstenen (alleen in dit blok) ----------
  const f = (n, d) => frac(n, d);
  const N = (text, answer, hint, explain, o) => Object.assign({ kind: 'num', text, answer, hint, explain }, o || {});
  const C = (text, goed, fout, hint, explain, o) => {
    o = o || {}; const pos = o.pos || 0; const choices = fout.slice(); choices.splice(pos, 0, goed);
    const q = Object.assign({ kind: 'choice', text, choices, answer: pos, hint, explain }, o); delete q.pos; return q;
  };
  const S = (say, model, st, jouw) => jouw ? { say, model, st, jouw } : { say, model, st };
  const J = (vraag, opties, goed) => ({ vraag, opties, goed });
  const SK = (n, kleur, label) => ({ n, kleur, label });
  const strook = (say, stroken, jouw) => S(say, 'strook', { stroken, onder: [] }, jouw);
  const tab = (say, rijen, pijlen, jouw) => S(say, 'tabel', { rijen, pijlen: pijlen || [] }, jouw);
  const tt = (say, n, kleur, jouw) => S(say, 'taart', { n, kleur }, jouw);
  const brug = (say, st, jouw) => S(say, 'brug', Object.assign({ step: 1, labels: [], dots: [], hops: [] }, st), jouw);
  const tekst = (say, html) => S(say, 'tekst', { html });
  const bs = (n, kleur, label) => ({ model: 'strook', st: { stroken: [SK(n, kleur, label)], onder: [] } });
  const G = (gen, diff) => ({ gen, diff });
  // afbouwen van hulp in 'samen': 1 = beeld + volle hint, 2 = korte hint, 3 = alleen het staplabel
  const fade = (lessen, beelden) => lessen.forEach(l => {
    const sm = l.samen; if (!sm || sm.length < 3) return;
    if (beelden[l.id] && !sm[0].q.beeld) sm[0].q.beeld = beelden[l.id];
    sm[1].q.hint = String(sm[1].q.hint).split(/. /)[0].replace(/.$/, '') + '.';
    sm[2].q.hint = sm[2].stap;
  });
  const tb = rijen => ({ model: 'tabel', st: { rijen, pijlen: [] } });
  const BR = 'rekenen/breuken';
  const K = 'Even lang – Plek – Vergelijk';   // vaste routine voor kommagetallen (eigen ezelsbrug)
  const DN = 'Deel door de noemer';
  // de vaste aanpak-stappen van breuken, letterlijk hergebruikt
  const H = { tek: 'Teken een strook', noem: 'Gelijke stukken: dat is de noemer', tel: 'Kleur: dat is de teller', del: 'Reken: eerst delen, dan keer', chk: 'Check met de strook' };

  /* ===================================================================
     REKENEN / BREUKEN (en kommagetallen)
     =================================================================== */
  const breuken = [];

  // ---- 1. gelijke stukken: noemer en teller ----
  breuken.push({
    id: 'breuken-1', titel: 'Gelijke stukken: noemer en teller', doel: 'Ik zeg wat de noemer en de teller zijn.',
    warm: [G('rekenen/delen', 'easy'), G('rekenen/tafels', 'easy')],
    film: [
      tt('Pip en Sem delen een pizza. Eerlijk delen: alle stukken even groot.', 8, []),
      strook(`${H.tek}: dezelfde pizza, plat gelegd. Acht gelijke stukken.`, [SK(8, [], '8 gelijke stukken')]),
      strook(`${H.noem}. Er zijn 8 stukken. De noemer is 8.`, [SK(8, [], 'noemer 8')]),
      strook(`${H.tel}. Pip eet 3 stukken. De teller is 3.`, [SK(8, [0, 1, 2], '3/8')]),
      strook(`${H.chk}: 3 van de 8 gelijke stukken. Dus drie achtste.`, [SK(8, [0, 1, 2], '3/8')], J('Wat is de noemer van 3/8?', ['8', '3'], 0)),
      tekst('Ongelijke stukken? Dan is het geen breuk. Ze moeten gelijk zijn.', '<div style="display:flex;gap:3px;height:44px;max-width:320px;margin:auto"><div style="flex:5;background:#9D7CF2;border-radius:6px"></div><div style="flex:1;background:#FFD36E;border-radius:6px"></div><div style="flex:2;background:#58C98A;border-radius:6px"></div><div style="flex:1;background:#F29A4B;border-radius:6px"></div></div>')
    ],
    samen: [
      { stap: H.noem, q: N(`Een taart is in 8 gelijke stukken gesneden. Hoeveel stukken zijn er in totaal?`, 8, `${H.noem}: tel alle stukken.`, `Alle stukken tellen: de noemer is <b>8</b>.`, { beeld: bs(8, [0, 1, 2], '3/8') }) },
      { stap: H.tel, q: N(`Op de strook zijn 3 van de 8 stukken gekleurd. Wat is de teller?`, 3, `${H.tel}: tel alleen de gekleurde stukken.`, `Drie gekleurde stukken: de teller is <b>3</b>.`, { beeld: bs(8, [0, 1, 2], '3/8') }) },
      { stap: H.chk, q: C(`Welke breuk is gekleurd?`, '3/8', ['8/3', '3/5'], `${H.noem}, daarna ${H.tel}. Teller boven, noemer onder.`, `${f(3, 8)}: 3 van de 8 gelijke stukken.`, { beeld: bs(8, [0, 1, 2], '3/8'), pos: 1, fouten: { '8/3': 'Bijna! De noemer staat onder: dat is het totaal, 8. De teller staat boven: 3.', '3/5': 'Kijk nog eens: de noemer telt álle stukken (8), ook de witte.' } }) }
    ],
    check: [
      C(`Een reep is in 5 gelijke stukken verdeeld. 2 stukken zijn gekleurd. Welke breuk is dat?`, '2/5', ['5/2', '2/3'], `${H.noem}: alle stukken tellen. ${H.tel}: de gekleurde.`, `5 gelijke stukken, 2 gekleurd: ${f(2, 5)}.`, { beeld: bs(5, [0, 1], '2/5'), fouten: { '2/3': 'Kijk nog eens: de noemer telt álle stukken (5), niet alleen de witte.', '5/2': 'Bijna! Teller boven (gekleurd), noemer onder (alle stukken).' } }),
      C(`Een reep is in 4 stukken gebroken: 1 groot en 3 klein. Is elk stuk een kwart?`, 'Nee, de stukken zijn niet gelijk', ['Ja, 4 stukken zijn 4 kwarten'], `Eerst de vraag: is alles gelijk verdeeld? ${H.chk}.`, `Kwarten moeten even groot zijn. Hier zijn ze dat niet.`, { fouten: { 'Ja, 4 stukken zijn 4 kwarten': 'Kijk nog eens: een kwart is een van 4 <b>gelijke</b> stukken.' } }),
      N(`Je neemt 1/8 van een pizza. In hoeveel gelijke stukken is de pizza gesneden?`, 8, `${H.noem}: de noemer onder de streep.`, `De noemer is 8, dus 8 gelijke stukken.`)
    ],
    extra: {
      film: [
        strook(`Een reep chocola heeft 4 gelijke stukken. ${H.noem}: 4.`, [SK(4, [], 'noemer 4')]),
        strook(`Je pakt 1 stuk. ${H.tel}: 1. Dus een kwart.`, [SK(4, [0], '1/4')])
      ],
      q: [G('rekenen/taart', 'easy'), G('rekenen/taart', 'easy'), G('rekenen/taart', 'easy')]
    },
    zelf: [
      C(`Welke breuk past bij 5 van de 6 gelijke stukken?`, '5/6', ['6/5', '5/1'], `${H.noem}: 6. ${H.tel}: 5.`, `${f(5, 6)}.`, { pos: 2 }),
      N(`Een pizza is in 12 gelijke stukken gesneden. Je eet er 5. Wat is de noemer?`, 12, `${H.noem}.`, `Alle stukken: <b>12</b>.`),
      N(`Een taart is in 10 gelijke stukken gesneden. Je eet er 4. Wat is de teller?`, 4, `${H.tel}.`, `Je eet 4 stukken: de teller is <b>4</b>.`),
      G(BR, 'easy'), G('rekenen/taart', 'easy'), G('rekenen/taart', 'medium')
    ],
    pip: { vraag: 'Wat betekent de 4 in 3/4?', opties: ['Het geheel is in 4 gelijke stukken verdeeld', 'Je hebt 4 stukken', 'Er zijn 4 pizza\'s'], goed: 0 },
    trucs: ['B04'], verbinding: 'rechthoek-breuk'
  });

  // ---- 2. op de getallenlijn, maatbeker en meer dan een heel ----
  breuken.push({
    id: 'breuken-2', titel: 'Op de lijn en meer dan een heel', doel: 'Ik zet breuken op de lijn en schrijf 2¼ als 9/4.',
    warm: [N(`Een pizza heeft 8 gelijke stukken. Jij eet er 5. Wat is de noemer?`, 8, `${H.noem}.`, `Alle stukken: <b>8</b>.`), G('rekenen/taart', 'easy')],
    film: [
      brug('De getallenlijn is een strook die recht ligt. Van 0 tot 1.', { lo: 0, hi: 1, labels: [0, 1] }),
      brug(`${H.tek}: 4 gelijke stappen van 0 naar 1. De noemer is 4.`, { lo: 0, hi: 1, labels: [0, 1], dots: [{ v: 0.25, label: '1/4', c: 'a' }, { v: 0.5, label: '2/4', c: 'a' }, { v: 0.75, label: '3/4', c: 'a' }] }),
      brug(`${H.tel}: 3 stappen vanaf 0. Dat is drie vierde.`, { lo: 0, hi: 1, labels: [0, 1], dots: [{ v: 0.75, label: '3/4', c: 'ok' }], hops: [{ from: 0, to: 0.75, label: '3 stappen' }] }, J('Waar staat 2/4?', ['Op de helft', 'Bij 1'], 0)),
      S('Een maatbeker is een lijn die rechtop staat: drie vierde liter.', 'thermo', { lo: 0, hi: 1, val: 0.75, labels: [0, 1] }),
      brug('De lijn gaat door na de 1. Hier staat 2¼.', { lo: 0, hi: 3, labels: [0, 1, 2, 3], dots: [{ v: 2.25, label: '2¼', c: 'a' }] }),
      brug('Elke hele is 4/4. Twee hele is 8/4, plus 1/4 is 9/4.', { lo: 0, hi: 3, labels: [0, 1, 2, 3], dots: [{ v: 2.25, label: '9/4', c: 'ok' }], hops: [{ from: 0, to: 1, label: '4/4' }, { from: 1, to: 2, label: '4/4' }, { from: 2, to: 2.25, label: '1/4' }] }, J('Hoeveel vierde is 2 hele?', ['8/4', '6/4', '2/4'], 0))
    ],
    samen: [
      { stap: `${H.tek}: gelijke stappen`, q: C(`Tussen 0 en 1 zijn 5 gelijke stappen. Welke breuk hoort bij de 3e streep?`, '3/5', ['3/6', '5/3'], `${H.tek}. ${H.noem}: 5 stappen.`, `5 stappen, dus noemer 5. De 3e streep is ${f(3, 5)}.`, { pos: 1, fouten: { '3/6': 'Bijna! Er zijn 5 gelijke stappen, dus de noemer is 5, niet 6.', '5/3': 'Kijk nog eens: noemer onder (5), teller boven (3).' } }) },
      { stap: `${H.noem}: hoeveel vierde is een heel?`, q: N(`Een heel is 4/4. Hoeveel vierde zijn 2 hele taarten?`, 8, `${H.noem}: 1 hele = 4 vierde. Dan 2 × 4.`, `2 × 4 = <b>8</b> vierde.`) },
      { stap: `${H.tel}: de hele erbij`, q: N(`Schrijf 2¼ als x/4. Wat is x?`, 9, `Eerst de hele: 2 × 4 = 8. ${H.tel}: nog 1 erbij.`, `8 + 1 = <b>9</b>, dus ${f(9, 4)}.`, { fouten: { '8': 'Bijna! 2 hele is 8/4. Het kwartje erbij maakt 9.', '6': 'Kijk nog eens: 1 hele is 4/4, niet 3/4. 2 × 4 = 8, en dan 1 erbij.' } }) }
    ],
    check: [
      C(`Een maatbeker heeft 10 gelijke streepjes tussen 0 en 1 liter. Het water staat op streepje 7. Hoeveel liter is dat?`, '7/10', ['7/7', '10/7'], `${H.tek}: 10 stappen. ${H.noem}: 10. ${H.tel}: 7.`, `${f(7, 10)} liter.`, { fouten: { '10/7': 'Bijna! De noemer (onder) is het aantal streepjes: 10.', '7/7': 'Kijk nog eens: de noemer is 10, want er zijn 10 gelijke streepjes.' } }),
      N(`Schrijf 1⅓ als x/3. Wat is x?`, 4, `Een heel is 3/3. ${H.tel}: nog 1 erbij.`, `3 + 1 = <b>4</b>, dus ${f(4, 3)}.`, { fouten: { '3': 'Bijna! Een heel is 3/3, en het derde deel erbij maakt 4.', '13': 'Kijk nog eens: je moet de hele omzetten naar derde: 3 + 1 = 4.' } }),
      C(`Welk gemengd getal is 11/4?`, '2¾', ['2¼', '3¼'], `Een heel is 4/4. Hoeveel hele passen in 11/4?`, `8/4 is 2 hele. Er blijft 3/4 over: 2¾.`, { pos: 2, fouten: { '3¼': 'Bijna! 3¼ is 13/4. Bij 11/4 passen 2 hele (8/4) en blijft 3/4 over.', '2¼': 'Kijk nog eens: 2¼ is 9/4. Bij 11/4 blijft 3/4 over.' } })
    ],
    extra: {
      film: [
        brug('Een hele taart is 4 kwart. Tel de kwarten: 1, 2, 3, 4.', { lo: 0, hi: 2, labels: [0, 1, 2], dots: [{ v: 1, label: '4/4', c: 'ok' }], hops: [{ from: 0, to: 1, label: '4 kwart' }] }),
        brug('Nog een kwart erbij: 1¼ is 5 kwart.', { lo: 0, hi: 2, labels: [0, 1, 2], dots: [{ v: 1.25, label: '5/4', c: 'ok' }], hops: [{ from: 1, to: 1.25, label: '1 kwart' }] })
      ],
      q: [N(`Hoeveel vierde is 1 hele taart?`, 4, `1 hele = 4 kwart.`, `<b>4</b> vierde.`), N(`Hoeveel vierde zijn 2 hele taarten?`, 8, `2 × 4.`, `<b>8</b> vierde.`), N(`Schrijf 1¼ als x/4. Wat is x?`, 5, `1 hele = 4/4, nog 1 erbij.`, `4 + 1 = <b>5</b>.`)]
    },
    zelf: [
      N(`Schrijf 2½ als x/2. Wat is x?`, 5, `Een heel is 2/2. ${H.tek}.`, `2 × 2 = 4, plus 1 = <b>5</b>.`),
      N(`Schrijf 3¼ als x/4. Wat is x?`, 13, `3 × 4 = 12, nog 1 erbij.`, `12 + 1 = <b>13</b>.`),
      N(`Schrijf 1⅔ als x/3. Wat is x?`, 5, `1 hele = 3/3.`, `3 + 2 = <b>5</b>.`),
      C(`Welk gemengd getal is 7/4?`, '1¾', ['1¼', '2¾'], `Een heel is 4/4.`, `4/4 + 3/4 = 1¾.`, { pos: 1 }),
      N(`17/4 = ? hele en nog 1/4. Hoeveel hele passen erin?`, 4, `Een heel is 4/4. 4 × 4 = 16.`, `16/4 = 4 hele, en 1/4 blijft over: 4¼.`),
      G(BR, 'medium')
    ],
    pip: { vraag: 'Hoe schrijf je 2¼ als breuk?', opties: ['9/4', '2/4', '8/4'], goed: 0 },
    trucs: ['B21', 'B14'], verbinding: 'komma-meten'
  });

  // ---- 3. vergelijken en gelijke breuken ----
  breuken.push({
    id: 'breuken-3', titel: 'Vergelijken en gelijke breuken', doel: 'Ik vergelijk breuken en vind gelijke breuken.',
    warm: [G(BR, 'easy'), G('rekenen/tafels', 'easy')],
    film: [
      strook('De helft is je maatstaf. Vergelijk altijd eerst met een half.', [SK(2, [0], '1/2')]),
      strook(`${H.tek} voor elke breuk. 3/8 is kleiner dan een half.`, [SK(8, [0, 1, 2], '3/8'), SK(2, [0], '1/2')]),
      strook('Zelfde noemer: de grootste teller wint. 5/8 is meer dan 3/8.', [SK(8, [0, 1, 2, 3, 4], '5/8'), SK(8, [0, 1, 2], '3/8')]),
      strook('Zelfde teller: hoe groter de noemer, hoe kleiner het stuk.', [SK(3, [0], '1/3'), SK(5, [0], '1/5')], J('Wat is meer: 1/3 of 1/5?', ['1/3', '1/5'], 0)),
      strook('Gelijke breuken: snijd elk stuk in twee. 1/2 wordt 2/4.', [SK(2, [0], '1/2'), SK(4, [0, 1], '2/4')]),
      strook('Teller én noemer keer hetzelfde getal. De strook blijft even groot.', [SK(2, [0], '1/2'), SK(4, [0, 1], '2/4'), SK(8, [0, 1, 2, 3], '4/8')])
    ],
    samen: [
      { stap: 'Zelfde noemer: grootste teller', q: C(`Wat is meer: 3/7 of 5/7?`, '5/7', ['3/7'], `${H.tek}: allebei zevenden. Wie heeft de meeste stukken?`, `Zelfde noemer: 5 stukken is meer dan 3.`, { pos: 1, fouten: { '3/7': 'Bijna! Beide zijn zevenden. 5 stukken is meer dan 3 stukken.' } }) },
      { stap: 'Zelfde teller: kleinste noemer = grootste stukken', q: C(`Wat is meer van dezelfde reep: 1/4 of 1/6?`, '1/4', ['1/6'], `${H.tek}: 4 stukken of 6 stukken? Wat zijn grotere stukken?`, `Hoe groter de noemer, hoe kleiner het stuk. 1/4 is meer.`, { fouten: { '1/6': 'Bijna! Een groter getal onder de streep geeft kleinere stukjes. 6 stukjes zijn kleiner dan 4.' } }) },
      { stap: 'Gelijke breuk: teller én noemer keer 4', q: N(`1/2 = ?/8`, 4, `2 × 4 = 8. Doe dan de teller ook × 4. ${H.chk}.`, `1 × 4 = <b>4</b>, dus ${f(1, 2)} = ${f(4, 8)}.`) }
    ],
    check: [
      C(`Welke breuk is groter dan een half?`, '5/8', ['3/8', '2/6'], `Een half van 8 is 4/8. ${H.chk}.`, `5/8 is meer dan 4/8, dus meer dan een half.`, { fouten: { '3/8': 'Kijk nog eens: een half is 4/8. 3/8 is minder.', '2/6': 'Bijna! Een half van 6 is 3/6. 2/6 is minder.' } }),
      C(`Welke breuk is het grootst?`, '1/3', ['1/5', '1/8'], `Zelfde teller: bekijk de stukken. ${H.tek}.`, `Zelfde teller: de kleinste noemer geeft de grootste stukken. 1/3 is het grootst.`, { pos: 1, fouten: { '1/8': 'Bijna! Een groter getal onder de streep geeft kleinere stukjes.', '1/5': 'Kijk nog eens: 3 stukken zijn groter dan 5 stukken.' } }),
      N(`3/4 = ?/12`, 9, `4 × 3 = 12. Doe de teller ook × 3.`, `3 × 3 = <b>9</b>, dus ${f(3, 4)} = ${f(9, 12)}.`, { fouten: { '11': 'Bijna! Je telde 8 bij de teller op. Keer 3: 3 × 3 = 9.' } })
    ],
    extra: {
      film: [
        strook('Een halve pizza en een kwart pizza. Welke is meer?', [SK(2, [0], '1/2'), SK(4, [0], '1/4')]),
        strook('Een half is 2 kwart. Dus 1/2 = 2/4.', [SK(2, [0], '1/2'), SK(4, [0, 1], '2/4')])
      ],
      q: [C(`Wat is meer: 1/2 of 1/4 pizza?`, '1/2', ['1/4'], `${H.tek}.`, `Een half is groter dan een kwart.`), N(`1/2 = ?/4`, 2, `${H.tek}: 4 stukken.`, `<b>2</b> kwart is een half.`), C(`Wat is meer: 2/4 of 3/4?`, '3/4', ['2/4'], `Zelfde noemer.`, `3 stukken is meer dan 2.`, { pos: 1 })]
    },
    zelf: [
      C(`Wat is meer: 3/5 of 3/8?`, '3/5', ['3/8'], `Zelfde teller: kleinste noemer is het grootst.`, `Vijfden zijn groter dan achtsten.`, { pos: 1 }),
      N(`2/3 = ?/9`, 6, `3 × 3 = 9. Teller ook × 3.`, `2 × 3 = <b>6</b>.`),
      N(`1/2 = 5/?`, 10, `5 is 1 × 5. Noemer ook × 5.`, `2 × 5 = <b>10</b>.`),
      G(BR, 'medium'), G(BR, 'medium'), G(BR, 'medium')
    ],
    pip: { vraag: 'Waarom is 1/8 kleiner dan 1/4?', opties: ['De stukjes zijn kleiner: 8 stukjes in plaats van 4', '8 is kleiner dan 4', 'Er is geen verschil'], goed: 0 },
    trucs: ['B05', 'B06', 'B11'], verbinding: 'vier-namen-half'
  });

  // ---- 4. breuk van een hoeveelheid ----
  breuken.push({
    id: 'breuken-4', titel: 'Een breuk van een hoeveelheid', doel: 'Ik reken een breuk van een getal uit.',
    warm: [G('rekenen/delen', 'easy'), G('rekenen/tafels', 'medium')],
    film: [
      strook('Er zijn 24 knikkers. Pip geeft drie achtste weg. Hoeveel is dat?', [SK(8, [], '24 knikkers')]),
      strook(`${H.tek}: 8 gelijke stukken voor 24 knikkers.`, [SK(8, [], '24 : 8')]),
      strook(`${DN}: 24 : 8 = 3 per stuk.`, [SK(8, [], '3 per stuk')]),
      strook(`${H.tel}: 3 stukken. Dan keer: 3 × 3 = 9.`, [SK(8, [0, 1, 2], '9')]),
      strook(`${H.chk}: 8 stukken van 3 is 24. Het klopt.`, [SK(8, [0, 1, 2], '9')], J('Hoeveel is 1/8 van 24?', ['3', '8', '9'], 0)),
      strook('Terug naar het geheel: 9 kinderen zijn een derde van de klas.', [SK(3, [0], '9 kinderen')]),
      strook('Eén stuk is 9, dus 3 stukken zijn 27. De klas heeft 27 kinderen.', [SK(3, [0, 1, 2], '27')])
    ],
    samen: [
      { stap: 'Eerst delen', q: N(`Wat is 1/5 van 40?`, 8, `${H.del}: eerst 40 : 5.`, `40 : 5 = <b>8</b>.`) },
      { stap: 'Dan keer de teller', q: N(`Wat is 3/5 van 40?`, 24, `${H.del}: 40 : 5 = 8. Dan 3 × 8.`, `40 : 5 = 8, en 3 × 8 = <b>24</b>.`, { fouten: { '8': 'Bijna! 8 is maar 1 stuk (1/5). Je hebt 3 stukken: dan keer de teller.' } }) },
      { stap: 'Terug naar het geheel', q: N(`4 kinderen zijn 1/6 van de groep. Hoeveel kinderen heeft de groep?`, 24, `${H.tek}: 6 stukken van 4.`, `6 × 4 = <b>24</b> kinderen.`) }
    ],
    check: [
      N(`Wat is 3/8 van 24?`, 9, `${H.del}: 24 : 8, dan 3 ×.`, `24 : 8 = 3, en 3 × 3 = <b>9</b>.`, { fouten: { '3': 'Bijna! 3 is 1/8 van 24. Je moet nog keer de teller doen: 3 × 3.', '8': `Kijk nog eens: ${H.del}: 24 : 8 = 3, dan keer 3.` } }),
      N(`Er zijn 36 gasten op het feest. 2/3 zijn kinderen. Hoeveel kinderen zijn dat?`, 24, `${DN}: 36 : 3. Dan keer de teller 2.`, `36 : 3 = 12, en 2 × 12 = <b>24</b>.`, { fouten: { '12': 'Bijna! 12 is 1/3. Je hebt 2 stukken: keer de teller.' } }),
      N(`Noor heeft 3/5 van haar stickers geplakt. Dat zijn 15 stickers. Hoeveel stickers heeft ze in totaal?`, 25, `${H.tek}: 3 stukken zijn samen 15. Eén stuk is?`, `15 : 3 = 5 per stuk, en 5 stukken is 5 × 5 = <b>25</b>.`, { fouten: { '9': 'Kijk nog eens: 15 zijn 3 stukken. Eén stuk is 5, het geheel is 5 stukken: 25.' } })
    ],
    extra: {
      film: [
        strook('Een kwart van 12 koekjes. Teken een strook van 4 stukken.', [SK(4, [], '12 koekjes')]),
        strook('12 : 4 = 3. Een kwart van 12 is 3.', [SK(4, [0], '3')])
      ],
      q: [N(`Wat is 1/2 van 10?`, 5, `${H.del}: 10 : 2.`, `<b>5</b>.`), N(`Wat is 1/4 van 20?`, 5, `20 : 4.`, `<b>5</b>.`), N(`Wat is 1/3 van 12?`, 4, `12 : 3.`, `<b>4</b>.`)]
    },
    zelf: [
      N(`Wat is 2/5 van 35?`, 14, `35 : 5 = 7. Dan keer 2.`, `<b>14</b>.`),
      N(`Een klas heeft 28 kinderen. 3/4 gaat zwemmen. Hoeveel kinderen zwemmen?`, 21, `${DN}: 28 : 4.`, `28 : 4 = 7, en 3 × 7 = <b>21</b>.`),
      N(`5 kinderen zijn 1/4 van de groep. Hoeveel kinderen heeft de groep?`, 20, `4 stukken van 5.`, `4 × 5 = <b>20</b>.`),
      G(BR, 'medium'), G(BR, 'medium'), G(BR, 'hard')
    ],
    pip: { vraag: 'Wat doe je eerst bij 3/8 van 24?', opties: ['Delen door 8', 'Keer 3', 'Delen door 3'], goed: 0 },
    trucs: ['B07', 'B08', 'B09'], verbinding: 'keer25-kwart'
  });

  // ---- 5. eerlijk delen en aanvullen tot 1 ----
  breuken.push({
    id: 'breuken-5', titel: 'Eerlijk delen en aanvullen tot 1', doel: 'Ik deel eerlijk en vul aan tot een heel.',
    warm: [G(BR, 'easy'), G('rekenen/delen', 'easy')],
    film: [
      strook('Twee pizza\'s voor vijf kinderen. Iedereen krijgt evenveel.', [SK(5, [], 'pizza 1'), SK(5, [], 'pizza 2')]),
      strook(`${H.tek}: snijd elke pizza in 5 gelijke stukken.`, [SK(5, [], 'pizza 1'), SK(5, [], 'pizza 2')]),
      strook(`${H.noem}: 5. Elk kind: 1 stuk per pizza.`, [SK(5, [0], 'pizza 1'), SK(5, [0], 'pizza 2')]),
      strook(`${H.tel}: 2 stukjes. Elk kind krijgt twee vijfde pizza.`, [SK(5, [0], '1/5'), SK(5, [0], '1/5')]),
      strook(`${H.chk}: 5 kinderen krijgen elk 2/5. Samen 2 hele pizza's.`, [SK(5, [0], '2/5'), SK(5, [0], '2/5')]),
      strook('Aanvullen tot 1: een heel is 10/10. Hoeveel mist er?', [SK(10, [0, 1, 2], '3/10')]),
      strook('Siroop is 3/10 van het glas. Water: 10/10 min 3/10 is 7/10.', [SK(10, [3, 4, 5, 6, 7, 8, 9], '7/10 water')], J('Hoeveel tiende is het water?', ['7/10', '3/10', '13/10'], 0))
    ],
    samen: [
      { stap: `${H.tek}: 3 pizza's, 4 kinderen`, q: N(`3 pizza's voor 4 kinderen. Elk kind krijgt x/4 pizza. Wat is x?`, 3, `${H.tek}: elke pizza in 4 stukken. ${H.tel}.`, `Elke pizza in kwarten, elk kind 1 kwart van elke pizza: 3 kwart. x = <b>3</b>.`) },
      { stap: `${H.noem}: 6 kinderen`, q: C(`1 pizza voor 6 kinderen. Hoeveel krijgt elk kind?`, '1/6', ['6/1', '1/5'], `${H.noem}: 6 kinderen, dus 6 gelijke stukken.`, `${f(1, 6)} pizza.`, { fouten: { '6/1': 'Bijna! De pizza (1) staat boven, het aantal kinderen (6) onder.', '1/5': 'Kijk nog eens: 6 kinderen betekent 6 gelijke stukken.' } }) },
      { stap: 'Aanvullen tot 1', q: N(`Een glas is voor 2/5 vol sap. De rest is water. Hoeveel vijfde is water?`, 3, `Een heel is 5/5. ${H.chk}.`, `5/5 − 2/5 = 3/5. Het antwoord is <b>3</b>.`) }
    ],
    check: [
      C(`2 pizza's voor 4 kinderen. Hoeveel pizza krijgt elk kind?`, '2/4', ['4/2', '2/6'], `Pizza's boven (teller), kinderen onder (noemer).`, `${f(2, 4)} is een halve pizza.`, { fouten: { '4/2': 'Bijna! Het aantal pizza\'s is de teller (boven), het aantal kinderen de noemer (onder).', '2/6': 'Kijk nog eens: 4 kinderen, dus de noemer is 4.' } }),
      N(`Een taart heeft 12 stukken. 5/12 is op. Hoeveel twaalfde is er over?`, 7, `Aanvullen tot 1: een heel is 12/12.`, `12 − 5 = <b>7</b>.`, { fouten: { '5': 'Bijna! 5/12 is op. Er is nog 12/12 − 5/12 over.' } }),
      N(`Siroop is 1/10 van het glas. Hoeveel tiende is het water?`, 9, `Een heel glas is 10/10.`, `10 − 1 = <b>9</b>, dus 9/10.`)
    ],
    extra: {
      film: [
        strook('Een reep heeft 4 stukken. Je eet 1. Hoeveel kwart is er over?', [SK(4, [0], '1/4 op')]),
        strook('4/4 min 1/4 is 3/4. Aanvullen tot 1.', [SK(4, [1, 2, 3], '3/4 over')])
      ],
      q: [N(`Een reep heeft 4 stukken. Je eet er 1. Hoeveel kwart is er over?`, 3, `Een heel is 4/4.`, `<b>3</b> kwart.`), N(`2 pizza's voor 2 kinderen. Hoeveel hele pizza krijgt elk kind?`, 1, `2 : 2.`, `<b>1</b> pizza.`), N(`10/10 − 4/10 = ?/10`, 6, `Een heel is 10/10.`, `<b>6</b>.`)]
    },
    zelf: [
      C(`1 pizza voor 8 kinderen. Hoeveel krijgt elk kind?`, '1/8', ['8/1', '1/7'], `${H.noem}: 8 kinderen.`, `${f(1, 8)}.`, { pos: 1 }),
      N(`3 pizza's voor 5 kinderen. Elk kind krijgt x/5 pizza. Wat is x?`, 3, `Pizza's zijn de teller.`, `<b>3</b>.`),
      N(`Een tank is 7/10 vol. Hoeveel tiende mist er tot vol?`, 3, `Aanvullen tot 1: 10/10.`, `10 − 7 = <b>3</b>.`),
      G(BR, 'medium'), G(BR, 'medium'), G(BR, 'easy')
    ],
    pip: { vraag: 'Hoeveel pizza krijgt een kind bij 2 pizza\'s voor 5 kinderen?', opties: ['2/5', '5/2', '2/7'], goed: 0 },
    trucs: ['B19', 'B10'], verbinding: 'breuk-delen'
  });

  // ---- 6. kommagetallen: tienden en honderdsten ----
  breuken.push({
    id: 'breuken-6', titel: 'Kommagetallen: tienden en honderdsten', doel: 'Ik splits een kommagetal in plekken.',
    warm: [G('rekenen/geld', 'easy'), G(BR, 'easy')],
    film: [
      strook(`${H.tek} van 10 stukken. Eén stuk is een tiende: 0,1.`, [SK(10, [0], '0,1')]),
      strook('Deel dat stuk weer in 10. Dat zijn honderdsten: 0,01.', [SK(10, [0], '0,1 = 10 × 0,01')]),
      S('Dit getal is 3,25. Elke plek is 10 keer kleiner.', 'plaats', { getal: '3,25', uit: false }),
      S('Splits: 3 hele, 2 tienden en 5 honderdsten.', 'plaats', { getal: '3,25', uit: true }),
      tekst(`Onze routine voor kommagetallen: ${K}.`, `<b>Even lang</b>: nullen erachter<br><b>Plek</b>: hele, tienden, honderdsten<br><b>Vergelijk</b>: plek voor plek`),
      S('Dus 3,25 = 3 + 0,2 + 0,05. Zoals € 3,25 aan geld.', 'geld', { centen: [100, 100, 100, 10, 10, 5] }),
      S('Keer 10: elk cijfer schuift een plek. 2,35 keer 10 is 23,5.', 'plaats', { getal: '23,5', uit: true }),
      S('Geen nul erachter! 2,5 keer 10 is 25, niet 2,50.', 'plaats', { getal: '25', uit: true }, J('Wat is 2,5 × 10?', ['25', '2,50', '2,15'], 0))
    ],
    samen: [
      { stap: 'Plek: splits in plekken', q: N(`4,37 = 4 + 0,3 + ?`, 0.07, `${H.tek}: tienden, dan honderdsten. De 7 staat op de honderdsten.`, `7 honderdsten is <b>0,07</b>.`, { fouten: { '0,7': 'Bijna! 0,7 is 7 tienden. De 7 in 4,37 staat op de plek van de honderdsten: 0,07.' } }) },
      { stap: 'Plek: bouw het getal op', q: N(`Welk getal is 6 + 0,4 + 0,03?`, 6.43, `Eerst de hele, dan tienden, dan honderdsten.`, `6 + 0,4 + 0,03 = <b>6,43</b>.`, { fouten: { '6,34': 'Bijna! Eerst de tienden (4), dan de honderdsten (3): 6,43.' } }) },
      { stap: 'Keer 10: cijfers schuiven', q: N(`Wat is 3,4 × 10?`, 34, `Elk cijfer schuift een plek op naar links.`, `3,4 × 10 = <b>34</b>.`, { fouten: { '3,40': 'Bijna! Een nul erachter doet niets: 3,40 is nog steeds 3,4. De cijfers schuiven een plek op.' } }) }
    ],
    check: [
      N(`Welk getal is 2 + 0,7 + 0,01?`, 2.71, `Eerst de tienden (7), dan de honderdsten (1).`, `2 + 0,7 + 0,01 = <b>2,71</b>.`, { fouten: { '2,17': 'Bijna! De tienden komen eerst: 7 tienden en 1 honderdste is 0,71.' } }),
      C(`Wat betekent het cijfer 3 in 0,3?`, '3 tienden', ['3 honderdsten', '30 tienden'], `De eerste plek achter de komma is tienden.`, `0,3 = 3 tienden = ${f(3, 10)}.`, { fouten: { '3 honderdsten': 'Kijk nog eens: de eerste plek achter de komma is tienden, de tweede honderdsten.' } }),
      N(`Wat is 2,5 × 10?`, 25, `De cijfers schuiven een plek op.`, `2,5 × 10 = <b>25</b>.`, { fouten: { '2,50': 'Bijna! 2,50 is hetzelfde getal als 2,5. Keer 10 maakt het 10 keer zo groot: 25.' } })
    ],
    extra: {
      film: [
        S('Een euro is 100 cent. 0,25 is 25 cent.', 'geld', { centen: [20, 5] }),
        S('€ 3,05 is 3 euro en 5 cent. De nul staat op de dubbeltjes.', 'geld', { centen: [100, 100, 100, 5] })
      ],
      q: [N(`Hoeveel cent is € 0,45?`, 45, `100 cent is 1 euro.`, `<b>45</b> cent.`, { comma: false }), N(`3,2 = 3 + ?`, 0.2, `Eerste plek: tienden.`, `2 tienden = <b>0,2</b>.`), N(`Hoeveel euro is 3 euro en 5 cent?`, 3.05, `5 cent = 0,05 euro.`, `<b>3,05</b>.`, { prefix: '€' })]
    },
    zelf: [
      N(`Welk getal is 5 + 0,6 + 0,04?`, 5.64, `Tienden, dan honderdsten.`, `<b>5,64</b>.`),
      N(`Wat is 4,8 × 10?`, 48, `Cijfers schuiven een plek op.`, `<b>48</b>.`),
      N(`Wat is 63,5 : 10?`, 6.35, `Cijfers schuiven een plek naar rechts.`, `<b>6,35</b>.`),
      G(BR, 'medium'), G(BR, 'medium'), G(BR, 'hard')
    ],
    pip: { vraag: 'Wat staat er direct achter de komma?', opties: ['Tienden', 'Honderdsten', 'Hele'], goed: 0 },
    trucs: ['B23', 'B24'], verbinding: 'komma-geld'
  });

  // ---- 7. kommagetallen vergelijken en afronden ----
  breuken.push({
    id: 'breuken-7', titel: 'Kommagetallen vergelijken en afronden', doel: 'Ik vergelijk en rond kommagetallen af.',
    warm: [G(BR, 'easy'), G('rekenen/geld', 'easy')],
    film: [
      brug('Zet 2,9 en 2,11 op de lijn tussen 2 en 3.', { lo: 2, hi: 3, labels: [2, 3], dots: [{ v: 2.11, label: '2,11', c: 'a' }, { v: 2.9, label: '2,9', c: 'b' }] }),
      S(`${K}: eerst even lang. 2,9 wordt 2,90.`, 'plaats', { getal: '2,90', uit: true }),
      brug('Vergelijk: 90 honderdsten is meer dan 11 honderdsten.', { lo: 2, hi: 3, labels: [2, 3], dots: [{ v: 2.11, label: '2,11', c: 'a' }, { v: 2.9, label: '2,90', c: 'ok' }] }, J('Wat is groter?', ['2,9', '2,11'], 0)),
      S('Denk aan geld: € 0,70 is meer dan € 0,07.', 'geld', { centen: [50, 20] }),
      brug('Afronden: kijk naar het cijfer erna. 4,6 ligt dichter bij 5.', { lo: 4, hi: 5, labels: [4, 5], dots: [{ v: 4.6, label: '4,6', c: 'a' }, { v: 5, label: '5', c: 'ok' }], hops: [{ from: 4.6, to: 5, label: '0,4' }] }),
      brug('4,49 ligt dichter bij 4. Dichtstbij is de regel.', { lo: 4, hi: 5, labels: [4, 5], dots: [{ v: 4.49, label: '4,49', c: 'a' }, { v: 4, label: '4', c: 'ok' }] })
    ],
    samen: [
      { stap: 'Even lang, dan Vergelijk', q: C(`Welk getal is groter?`, '0,8', ['0,75'], `0,8 = 0,80. Vergelijk 80 en 75 honderdsten.`, `0,80 is meer dan 0,75. Langer is niet groter!`, { fouten: { '0,75': 'Bijna! Maak ze even lang: 0,8 = 0,80, en 0,80 is meer dan 0,75.' } }) },
      { stap: 'Afronden: kijk naar het volgende cijfer', q: N(`Rond 4,6 af op hele.`, 5, `Het cijfer na de komma is 6: omhoog.`, `4,6 ligt dichter bij <b>5</b>.`, { fouten: { '4': 'Bijna! Bij 5 of hoger ga je omhoog. 6 is hoger dan 5.' } }) },
      { stap: 'Afronden: omlaag', q: N(`Rond 3,49 af op hele.`, 3, `Het cijfer na de komma is 4: omlaag.`, `3,49 ligt dichter bij <b>3</b>.`, { fouten: { '4': 'Kijk nog eens: 3,49 is minder dan 3,5, dus ronden we af naar 3.' } }) }
    ],
    check: [
      C(`Welk getal is groter?`, '2,9', ['2,11'], `${K}: Even lang: 2,9 = 2,90.`, `2,90 is meer dan 2,11.`, { pos: 1, fouten: { '2,11': 'Bijna! Langer is niet groter. 2,9 = 2,90, en 90 honderdsten is meer dan 11.' } }),
      C(`Welk getal ligt tussen 2,4 en 2,5?`, '2,45', ['2,6', '2,35'], `Schrijf 2,4 als 2,40 en 2,5 als 2,50.`, `2,40 < 2,45 < 2,50.`, { pos: 1, fouten: { '2,6': 'Kijk nog eens: 2,6 is groter dan 2,5.', '2,35': 'Bijna! 2,35 is kleiner dan 2,4 (2,40).' } }),
      N(`Rond 6,5 af op hele.`, 7, `Bij 5 of hoger ga je omhoog.`, `6,5 → <b>7</b>.`, { fouten: { '6': 'Bijna! Bij een 5 of hoger ga je omhoog.' } })
    ],
    extra: {
      film: [
        S('Een euro tien is meer dan een euro en een cent.', 'geld', { centen: [100, 10] }),
        S('€ 1,10 is meer dan € 1,01. Het dubbeltje is meer dan de cent.', 'geld', { centen: [100, 1] })
      ],
      q: [C(`Wat is meer: € 0,70 of € 0,07?`, '€ 0,70', ['€ 0,07'], `70 cent of 7 cent?`, `70 cent is meer.`), N(`Rond 4,2 af op hele.`, 4, `Eerst kijken: 2 is minder dan 5.`, `<b>4</b>.`), C(`Wat is meer: 1,5 of 1,05?`, '1,5', ['1,05'], `1,5 = 1,50.`, `1,50 is meer dan 1,05.`)]
    },
    zelf: [
      C(`Welk getal is groter: 5,6 of 5,60?`, 'Even groot', ['5,6', '5,60'], `Een nul erachter verandert niets.`, `5,6 = 5,60.`, { pos: 2, fouten: { '5,6': 'Kijk nog eens: een nul erachter verandert niets.', '5,60': 'Kijk nog eens: een nul erachter verandert niets.' } }),
      N(`Rond 9,51 af op hele.`, 10, `5 of hoger: omhoog.`, `<b>10</b>.`),
      N(`Rond 15,49 af op hele.`, 15, `4 is lager dan 5: omlaag.`, `<b>15</b>.`),
      G(BR, 'medium'), G(BR, 'hard'), G(BR, 'medium')
    ],
    pip: { vraag: 'Welk getal is groter: 2,9 of 2,11?', opties: ['2,9', '2,11', 'Even groot'], goed: 0 },
    trucs: ['B01', 'B02', 'B03', 'B26'], verbinding: 'thermometer-komma'
  });

  // ---- 8. breuk = komma = geld, en komma onder komma ----
  breuken.push({
    id: 'breuken-8', titel: 'Breuk = komma = geld', doel: 'Ik wissel breuk, komma en geld om.',
    warm: [G(BR, 'easy'), G('rekenen/geld', 'medium')],
    film: [
      S('Een halve euro is 50 cent. Een half is 0,5.', 'geld', { centen: [50] }),
      S('Een kwart euro is 25 cent. Een kwart is 0,25.', 'geld', { centen: [20, 5] }),
      tekst('Vaste vriendjes: leer ze uit je hoofd.', '½ = 0,5<br>¼ = 0,25<br>¾ = 0,75<br>1/10 = 0,1<br>1/5 = 0,2'),
      strook('Een andere breuk? Maak er tienden van. 3/5 is 6/10 is 0,6.', [SK(5, [0, 1, 2], '3/5'), SK(10, [0, 1, 2, 3, 4, 5], '6/10 = 0,6')]),
      tekst('Optellen: even lang, dan plek onder plek.', '<b>2,50</b><br>+ <b>0,75</b><br>= <b>3,25</b>'),
      S('50 + 75 is 125 cent. Dat is 1,25. Samen met 2: 3,25.', 'geld', { centen: [200, 50, 50, 20, 5] }),
      strook('Pas op: een kwart plus een kwart is twee kwart, niet twee achtste.', [SK(4, [0, 1], '2/4 = 1/2')], J('Wat is 1/4 + 1/4?', ['2/4', '2/8', '1/8'], 0))
    ],
    samen: [
      { stap: 'Vaste vriendjes', q: N(`Schrijf 3/4 als kommagetal.`, 0.75, `3/4 euro is 75 cent.`, `${f(3, 4)} = <b>0,75</b>.`, { fouten: { '0,34': 'Bijna! Een kwart is 0,25. Drie kwart is 3 × 0,25 = 0,75.' } }) },
      { stap: 'Via tienden', q: N(`3/5 = 6/10 = ?`, 0.6, `${H.tek}: 5 × 2 = 10, teller ook × 2.`, `3/5 = 6/10 = <b>0,6</b>.`) },
      { stap: 'Even lang, dan Plek onder Plek', q: N(`Wat is 1,25 + 2,5?`, 3.75, `Even lang: 2,5 = 2,50. Plek onder plek.`, `1,25 + 2,50 = <b>3,75</b>.`, { fouten: { '3,30': 'Bijna! 2,5 is 2,50, niet 2,05. Komma onder komma: 1,25 + 2,50 = 3,75.' } }) }
    ],
    check: [
      C(`Welke breuk is 0,25?`, '1/4', ['1/25', '2/5'], `Denk aan een kwart euro: 25 cent.`, `${f(1, 4)} = 0,25.`, { fouten: { '1/25': 'Bijna! 25 cent is een kwart euro: 1/4.' } }),
      N(`Wat is € 4,60 + € 2,75?`, 7.35, `Komma onder komma. 60 + 75 = 135 cent.`, `4 + 2 = 6, plus 1,35 is <b>€ 7,35</b>.`, { prefix: '€', fouten: { '6,35': 'Bijna! 60 + 75 is 135 cent: 1 euro erbij. Dus 7,35.' } }),
      C(`Wat is 1/4 + 1/4?`, '2/4', ['2/8', '1/8'], `De stukken blijven kwarten. ${H.chk}.`, `Teller + teller, noemer blijft: ${f(2, 4)} = een half.`, { fouten: { '2/8': 'Bijna! De stukken blijven even groot (kwarten). Alleen de teller telt op: 2/4.', '1/8': 'Kijk nog eens: 1 kwart + 1 kwart is 2 kwarten.' } })
    ],
    extra: {
      film: [
        S('Een halve euro plus een halve euro is een hele euro.', 'geld', { centen: [50, 50] }),
        S('0,5 + 0,5 = 1. Een half plus een half is een heel.', 'geld', { centen: [100] })
      ],
      q: [N(`Hoeveel euro is een halve euro? Schrijf als kommagetal.`, 0.5, `50 cent.`, `<b>0,5</b>.`, { prefix: '€' }), N(`Hoeveel cent is 1/4 euro?`, 25, `100 : 4.`, `<b>25</b> cent.`, { comma: false }), N(`Wat is 0,5 + 0,5?`, 1, `Een half plus een half.`, `<b>1</b>.`)]
    },
    zelf: [
      N(`Wat is 3/4 + 1/4? Schrijf als hele getal.`, 1, `Zelfde noemer: teller + teller. 4/4 is een heel.`, `<b>1</b>.`),
      N(`Wat is € 3,40 + € 1,85?`, 5.25, `Komma onder komma.`, `<b>€ 5,25</b>.`, { prefix: '€' }),
      C(`Welke breuk is 0,75?`, '3/4', ['7/5', '75/10'], `75 cent is drie kwart euro.`, `0,75 = ${f(3, 4)}.`, { pos: 1 }),
      G(BR, 'medium'), G(BR, 'hard'), G(BR, 'medium')
    ],
    pip: { vraag: 'Hoe schrijf je een kwart als kommagetal?', opties: ['0,25', '0,4', '0,14'], goed: 0 },
    trucs: ['B12', 'B13', 'B25'], verbinding: 'breuk-komma'
  });

  fade(breuken, {"breuken-2":{"model":"brug","st":{"lo":0,"hi":1,"step":0.2,"labels":[0,1],"dots":[{"v":0.2,"label":"1/5","c":"a"},{"v":0.4,"label":"2/5","c":"a"},{"v":0.6,"label":"3/5","c":"a"},{"v":0.8,"label":"4/5","c":"a"}],"hops":[]}},"breuken-3":{"model":"strook","st":{"stroken":[{"n":7,"kleur":[0,1,2,3,4],"label":"5/7"},{"n":7,"kleur":[0,1,2],"label":"3/7"}],"onder":[]}},"breuken-4":{"model":"strook","st":{"stroken":[{"n":5,"kleur":[0],"label":"40 : 5"}],"onder":[]}},"breuken-5":{"model":"strook","st":{"stroken":[{"n":4,"kleur":[],"label":"3 pizza's, 4 kinderen"}],"onder":[]}},"breuken-6":{"model":"plaats","st":{"getal":"4,37","uit":true}},"breuken-7":{"model":"brug","st":{"lo":0,"hi":1,"step":0.1,"labels":[0,1],"dots":[{"v":0.75,"label":"0,75","c":"a"},{"v":0.8,"label":"0,8","c":"b"}],"hops":[]}},"breuken-8":{"model":"geld","st":{"centen":[50,25]}}});
  registerLes('rekenen/breuken', {
    aanpak: {
      naam: 'De Strook-aanpak',
      ezel: 'Noemer = Naam van het stuk, Teller = Telt de stukken',   // eigen ezelsbrug
      stappen: [H.tek, H.noem, H.tel, H.del, H.chk],
      voorbeeld: { som: '3/4 van 20', regels: [`${H.tek}: 4 gelijke stukken`, `${DN}: 20 : 4 = 5 per stuk`, `${H.tel}: 3 stukken`, `${H.del}: 3 × 5 = 15`, `${H.chk}: 4 × 5 = 20 ✓`] }
    },
    lessen: breuken,
    proef: {
      n: 10, gen: [BR], mix: ['rekenen/geld', 'rekenen/meten'],
      items: [
        N(`Wat is 2/3 van 18?`, 12, `${H.del}: 18 : 3, dan keer 2.`, `18 : 3 = 6 en 2 × 6 = <b>12</b>.`),
        C(`Welke breuk is groter: 3/5 of 3/8?`, '3/5', ['3/8'], `Zelfde teller: kijk naar de stukken. ${H.tek}.`, `Vijfden zijn groter dan achtsten.`, { pos: 1, fouten: { '3/8': 'Bijna! Een groter getal onder de streep geeft kleinere stukken.' } }),
        N(`Tess heeft 20 snoepjes. Ze geeft 1/4 weg. Hoeveel snoepjes geeft ze weg?`, 5, `${DN}: 20 : 4.`, `20 : 4 = <b>5</b>.`),
        N(`Schrijf 3 + 0,4 + 0,06 als kommagetal.`, 3.46, `Tienden, dan honderdsten.`, `<b>3,46</b>.`),
        C(`Welk getal is groter: 1,4 of 1,38?`, '1,4', ['1,38'], `1,4 = 1,40. Maak ze even lang.`, `1,40 is meer dan 1,38.`, { fouten: { '1,38': 'Bijna! Langer is niet groter. 1,4 = 1,40.' } }),
        N(`Mila koopt een boek van € 2,75 en een pen van € 1,50. Hoeveel betaalt ze samen?`, 4.25, `Komma onder komma.`, `<b>€ 4,25</b>.`, { prefix: '€' }),
        N(`Schrijf 2¾ als x/4. Wat is x?`, 11, `2 hele is 8/4. ${H.tel}: nog 3 erbij.`, `8 + 3 = <b>11</b>.`),
        C(`2 pizza's voor 4 kinderen. Hoeveel pizza krijgt elk kind?`, '2/4', ['4/2', '2/6'], `Pizza's boven, kinderen onder.`, `${f(2, 4)} is een halve pizza.`, { pos: 1 }),
        N(`9 kinderen zijn 1/3 van de klas. Hoeveel kinderen heeft de klas?`, 27, `${H.tek}: 3 stukken van 9.`, `3 × 9 = <b>27</b>.`),
        N(`Rond 8,47 af op hele.`, 8, `4 is lager dan 5: omlaag.`, `<b>8</b>.`)
      ]
    }
  });

  /* ===================================================================
     REKENEN / VERHOUDING (de Toverlift)
     =================================================================== */
  const VH = 'rekenen/verhouding';
  const V = { zet: 'Zet de tabel neer', kies: 'Kies: ×, : of naar 1', hz: 'Boven én onder hetzelfde', kol: 'Kolommen optellen', chk: 'Check met de prijs van 1' };
  const vh = [];

  // ---- 1. de tabel opbouwen ----
  vh.push({
    id: 'verhouding-1', titel: 'De Toverlift: de tabel opbouwen', doel: 'Ik bouw een verhoudingstabel met halveren en verdubbelen.',
    warm: [G('rekenen/tafels', 'easy'), G('rekenen/delen', 'easy')],
    film: [
      tab('De Toverlift: wat boven gebeurt, gebeurt onder ook.', [['kg', 4], ['€', 6]]),
      tab(`${V.zet}: 4 kg kost € 6.`, [['kg', 4], ['€', 6]]),
      tab(`${V.kies}: halveren. 2 kg kost € 3.`, [['kg', 4, 2], ['€', 6, 3]], [{ van: 1, naar: 2, label: ':2' }]),
      tab(`${V.kol}: 4 kg plus 2 kg is 6 kg.`, [['kg', 4, 2, 6], ['€', 6, 3, 9]]),
      tab('€ 6 plus € 3 is € 9. Dus 6 kg kost € 9.', [['kg', 4, 2, 6], ['€', 6, 3, 9]], [], J('Wat kosten 8 kg?', ['€ 12', '€ 14', '€ 10'], 0)),
      tab(`1 kg is € 1,50. 6 kg is € 9.`, [['kg', 4, 2, 6, 1], ['€', 6, 3, 9, '1,50']]),
      tab('2 kg erbij is niet € 2 erbij. Keer, geen plus!', [['kg', 4, 6], ['€', 6, '?']])
    ],
    samen: [
      { stap: `${V.zet}, ${V.kies}`, q: N(`3 kg kost € 9. Hoeveel kost 6 kg?`, 18, `${V.zet}. ${V.kies}: 3 × 2 = 6, dus € 9 × 2.`, `${V.hz}: 9 × 2 = <b>18</b>.`, { prefix: '€' }) },
      { stap: 'Halveren', q: N(`6 zakjes kosten € 12. Hoeveel kosten 3 zakjes?`, 6, `${V.kies}: halveren. ${V.hz}.`, `12 : 2 = <b>6</b>.`, { prefix: '€' }) },
      { stap: V.kol, q: N(`2 kaartjes kosten € 6 en 4 kaartjes € 12. Hoeveel kosten 6 kaartjes?`, 18, `${V.kol}: 2 + 4 = 6 kaartjes.`, `6 + 12 = <b>18</b>.`, { prefix: '€' }) }
    ],
    check: [
      N(`4 kg kost € 8. Hoeveel kost 6 kg?`, 12, `${V.hz}: 4 kg → 2 kg, dan ${V.kol}.`, `2 kg kost 4. 8 + 4 = <b>€ 12</b>.`, { prefix: '€', fouten: { '10': 'Bijna! Je telde 2 erbij. Boven én onder hetzelfde: 2 kg is € 4, samen € 12.' } }),
      N(`Op de markt kosten 5 mango's € 10. Hoeveel kosten 10 mango's?`, 20, `${V.kies}: 5 × 2 = 10.`, `10 × 2 = <b>€ 20</b>.`, { prefix: '€' }),
      N(`6 kg kost € 18. Hoeveel kost 1 kg?`, 3, `${V.kies}: naar 1, dus delen door 6.`, `18 : 6 = <b>€ 3</b>.`, { prefix: '€' })
    ],
    extra: {
      film: [
        tab('Eén ijsje kost € 2. Twee ijsjes kosten € 4.', [['ijsjes', 1, 2], ['€', 2, 4]], [{ van: 1, naar: 2, label: '×2' }]),
        tab('Vier ijsjes: nog eens verdubbelen. € 8.', [['ijsjes', 1, 2, 4], ['€', 2, 4, 8]], [{ van: 2, naar: 3, label: '×2' }])
      ],
      q: [N(`1 ijsje kost € 2. Hoeveel kosten 3 ijsjes?`, 6, `${V.kol}: 1 + 2 = 3.`, `<b>€ 6</b>.`, { prefix: '€' }), N(`2 ijsjes kosten € 4. Hoeveel kosten 4 ijsjes?`, 8, `${V.kies}: ×2.`, `<b>€ 8</b>.`, { prefix: '€' }), N(`2 ijsjes kosten € 4. Hoeveel kosten 6 ijsjes?`, 12, `${V.kies}: ×3.`, `<b>€ 12</b>.`, { prefix: '€' })]
    },
    zelf: { gen: VH, diff: 'easy', n: 6 },
    pip: { vraag: 'Wat doe je in een verhoudingstabel?', opties: ['Boven én onder hetzelfde doen', 'Alleen boven rekenen', 'Altijd optellen'], goed: 0 },
    trucs: ['B15'], verbinding: 'tabel-tafels'
  });

  // ---- 2. naar 1 en kolommen optellen ----
  vh.push({
    id: 'verhouding-2', titel: 'Eerst naar 1, kolommen optellen', doel: 'Ik ga eerst naar 1 of tel kolommen op.',
    warm: [G(VH, 'easy'), G('rekenen/tafels', 'medium')],
    film: [
      tab(`${V.zet}: 5 pennen kosten € 10.`, [['pennen', 5], ['€', 10]]),
      tab(`Naar 1: 1 pen kost € 10 : 5 = € 2.`, [['pennen', 5, 1], ['€', 10, 2]], [{ van: 1, naar: 2, label: ':5' }]),
      tab(`${V.hz}: keer 8. 8 pennen kosten € 16.`, [['pennen', 5, 1, 8], ['€', 10, 2, 16]], [{ van: 2, naar: 3, label: '×8' }]),
      tab(`Of ${V.kol}: 3 liter € 6 plus 5 liter € 10.`, [['liter', 3, 5, 8], ['€', 6, 10, 16]]),
      tab(`1 liter is € 2. 8 × € 2 = € 16. Klopt.`, [['liter', 3, 5, 8], ['€', 6, 10, 16]], [], J('Wat kost 1 liter als 3 liter € 6 kost?', ['€ 2', '€ 3', '€ 6'], 0))
    ],
    samen: [
      { stap: 'Eerst naar 1', q: N(`4 boeken kosten € 20. Hoeveel kost 1 boek?`, 5, `${V.kies}: naar 1, dus 20 : 4.`, `<b>€ 5</b>.`, { prefix: '€' }) },
      { stap: 'Dan keer', q: N(`4 boeken kosten € 20. Hoeveel kosten 7 boeken?`, 35, `Naar 1: € 5. ${V.hz}: 7 × 5.`, `7 × 5 = <b>€ 35</b>.`, { prefix: '€' }) },
      { stap: V.kol, q: N(`3 liter kost € 6 en 5 liter € 10. Hoeveel kost 8 liter?`, 16, `${V.kol}: 3 + 5 = 8.`, `6 + 10 = <b>€ 16</b>.`, { prefix: '€' }) }
    ],
    check: [
      N(`6 mandjes kosten € 24. Hoeveel kosten 9 mandjes?`, 36, `${V.kies}: naar 1 (24 : 6 = 4), dan × 9.`, `9 × 4 = <b>€ 36</b>.`, { prefix: '€', fouten: { '27': 'Bijna! Je telde 3 erbij. Naar 1: € 4 per mandje, 9 × 4 = 36.' } }),
      N(`3 kg kost € 9. Hoeveel kosten 5 kg?`, 15, `${V.chk}: 1 kg is € 3.`, `5 × 3 = <b>€ 15</b>.`, { prefix: '€' }),
      N(`Sem betaalt € 21 voor 7 zakjes. Hoeveel kosten 4 zakjes?`, 12, `${V.kies}: naar 1, dus 21 : 7.`, `1 zakje € 3, dus 4 × 3 = <b>€ 12</b>.`, { prefix: '€' })
    ],
    extra: {
      film: [
        tab('2 kilo kost € 10. Eén kilo kost € 5.', [['kg', 2, 1], ['€', 10, 5]], [{ van: 1, naar: 2, label: ':2' }]),
        tab('Vier kilo: 4 × € 5 is € 20.', [['kg', 2, 1, 4], ['€', 10, 5, 20]], [{ van: 2, naar: 3, label: '×4' }])
      ],
      q: [N(`2 kg kost € 10. Hoeveel kost 1 kg?`, 5, `Delen door 2.`, `<b>€ 5</b>.`, { prefix: '€' }), N(`2 kg kost € 10. Hoeveel kosten 4 kg?`, 20, `Verdubbelen.`, `<b>€ 20</b>.`, { prefix: '€' }), N(`2 kg kost € 10. Hoeveel kosten 5 kg?`, 25, `Naar 1: € 5.`, `<b>€ 25</b>.`, { prefix: '€' })]
    },
    zelf: { gen: VH, diff: 'medium', n: 6 },
    pip: { vraag: 'Wat is een handig tussenstation in de tabel?', opties: ['Eerst naar 1', 'Eerst naar 100', 'Eerst optellen'], goed: 0 },
    trucs: ['B16', 'B17']
  });

  // ---- 3. recepten ----
  vh.push({
    id: 'verhouding-3', titel: 'Recepten groter en kleiner', doel: 'Ik maak een recept groter of kleiner met de tabel.',
    warm: [G(VH, 'easy'), G('rekenen/delen', 'easy')],
    film: [
      tab('Pannenkoeken voor 4 personen: 200 gram bloem.', [['personen', 4], ['g bloem', 200]]),
      tab(`${V.kies}: halveren. Voor 2 personen is het 100 gram.`, [['personen', 4, 2], ['g bloem', 200, 100]], [{ van: 1, naar: 2, label: ':2' }]),
      tab(`${V.kol}: 4 + 2 = 6 personen. 200 + 100 = 300 gram.`, [['personen', 4, 2, 6], ['g bloem', 200, 100, 300]]),
      tab('Pas op: 2 personen erbij is niet 2 gram erbij!', [['personen', 4, 6], ['g bloem', 200, '?']]),
      tab('Elk ingrediënt heeft zijn eigen rij. Eieren: 2, 1, 3.', [['personen', 4, 2, 6], ['eieren', 2, 1, 3]])
    ],
    samen: [
      { stap: V.kies, q: N(`Voor 4 personen is 200 g bloem nodig. Hoeveel gram voor 8 personen?`, 400, `${V.kies}: 4 × 2 = 8.`, `200 × 2 = <b>400</b> gram.`, { unit: 'gram' }) },
      { stap: 'Halveren', q: N(`Voor 4 personen is 200 g bloem nodig. Hoeveel gram voor 2 personen?`, 100, `${V.kies}: halveren.`, `200 : 2 = <b>100</b> gram.`, { unit: 'gram' }) },
      { stap: V.kol, q: N(`Voor 4 personen is 200 g bloem nodig. Hoeveel gram voor 6 personen?`, 300, `${V.kol}: 4 + 2 = 6.`, `200 + 100 = <b>300</b> gram.`, { unit: 'gram', fouten: { '202': 'Bijna! 2 personen erbij is niet 2 gram erbij. Boven én onder hetzelfde: 100 gram erbij.' } }) }
    ],
    check: [
      N(`Limonade voor 3 kinderen: 6 dl sap. Hoeveel dl sap voor 9 kinderen?`, 18, `${V.kies}: 3 × 3 = 9.`, `6 × 3 = <b>18</b> dl.`, { unit: 'dl' }),
      N(`Een recept voor 5 personen heeft 10 aardappels. Hoeveel voor 15 personen?`, 30, `${V.kies}: 5 × 3 = 15.`, `10 × 3 = <b>30</b>.`),
      N(`Rijst voor 3 personen: 150 g. Hoeveel gram voor 5 personen?`, 250, `${V.kies}: naar 1 (150 : 3 = 50), dan × 5.`, `5 × 50 = <b>250</b> gram.`, { unit: 'gram', fouten: { '152': 'Bijna! 2 personen erbij is niet 2 gram erbij. 1 persoon is 50 g.' } })
    ],
    extra: {
      film: [
        tab('Voor 2 personen: 100 gram. Voor 4 personen: 200 gram.', [['personen', 2, 4], ['g', 100, 200]], [{ van: 1, naar: 2, label: '×2' }]),
        tab('Voor 6 personen: 3 keer zoveel. 300 gram.', [['personen', 2, 4, 6], ['g', 100, 200, 300]])
      ],
      q: [N(`Voor 2 personen is 100 g nodig. Hoeveel voor 4 personen?`, 200, `Verdubbelen.`, `<b>200</b> g.`, { unit: 'gram' }), N(`Voor 2 personen zijn 2 eieren nodig. Hoeveel voor 6 personen?`, 6, `${V.kies}: ×3.`, `<b>6</b>.`), N(`Voor 1 persoon is 50 g nodig. Hoeveel voor 3 personen?`, 150, `${V.kies}: ×3.`, `<b>150</b> g.`, { unit: 'gram' })]
    },
    zelf: [
      N(`Voor 4 personen is 8 dl melk nodig. Hoeveel dl voor 6 personen?`, 12, `${V.kol}: 4 + 2 = 6.`, `8 + 4 = <b>12</b> dl.`, { unit: 'dl' }),
      N(`Voor 6 personen is 12 eieren nodig. Hoeveel voor 2 personen?`, 4, `${V.kies}: 6 : 3 = 2.`, `12 : 3 = <b>4</b>.`),
      N(`Voor 5 personen is 250 g rijst nodig. Hoeveel voor 2 personen?`, 100, `Naar 1: 250 : 5 = 50.`, `2 × 50 = <b>100</b> g.`, { unit: 'gram' }),
      G(VH, 'easy'), G(VH, 'medium'), G(VH, 'medium')
    ],
    pip: { vraag: 'Voor 4 personen 200 g bloem. Hoeveel g voor 6 personen?', opties: ['300 g', '202 g', '250 g'], goed: 0 },
    trucs: ['B18']
  });

  // ---- 4. prijs per kg of meter ----
  vh.push({
    id: 'verhouding-4', titel: 'Prijs per kilo of meter', doel: 'Ik reken de prijs van een deel uit.',
    warm: [G(VH, 'easy'), G('rekenen/geld', 'medium')],
    film: [
      tab(`${V.zet}: stof kost € 18 per meter.`, [['cm', 100], ['€', 18]]),
      tab(`Halveren: 50 cm kost € 9, 25 cm € 4,50.`, [['cm', 100, 50, 25], ['€', 18, 9, '4,50']], [{ van: 1, naar: 2, label: ':2' }, { van: 2, naar: 3, label: ':2' }]),
      tab(`${V.kol}: 75 cm kost € 9 + € 4,50 = € 13,50.`, [['cm', 100, 50, 25, 75], ['€', 18, 9, '4,50', '13,50']]),
      tab(`75 cm is drie kwart meter. Drie kwart van € 18.`, [['cm', 100, 25, 75], ['€', 18, '4,50', '13,50']], [], J('Wat kost 50 cm?', ['€ 9', '€ 18', '€ 8'], 0)),
      tab(`5 kg kost € 15. Eerst naar 1 kg: € 3.`, [['kg', 5, 1], ['€', 15, 3]], [{ van: 1, naar: 2, label: ':5' }]),
      tab('Dan keer 2: 2 kg kost € 6. Naar 1 is een handig station.', [['kg', 5, 1, 2], ['€', 15, 3, 6]], [{ van: 2, naar: 3, label: '×2' }])
    ],
    samen: [
      { stap: V.kies, q: N(`1 m lint kost € 8. Hoeveel kost 50 cm?`, 4, `${V.kies}: 50 cm is de helft van 100 cm.`, `8 : 2 = <b>€ 4</b>.`, { prefix: '€' }) },
      { stap: V.kies, q: N(`1 m kost € 12. Hoeveel kost 25 cm?`, 3, `25 cm is een kwart: halveren, nog eens halveren.`, `12 : 4 = <b>€ 3</b>.`, { prefix: '€' }) },
      { stap: V.kies, q: N(`5 kg kost € 20. Hoeveel kosten 3 kg?`, 12, `Naar 1: 20 : 5 = 4.`, `3 × 4 = <b>€ 12</b>.`, { prefix: '€' }) }
    ],
    check: [
      N(`1 m touw kost € 10. Hoeveel kost 50 cm?`, 5, `${V.kies}: halveren.`, `<b>€ 5</b>.`, { prefix: '€' }),
      C(`Stof kost € 18 per meter. Hoeveel kost 75 cm?`, '€ 13,50', ['€ 13', '€ 14,50'], `${V.kol}: 50 cm (€ 9) plus 25 cm (€ 4,50).`, `9 + 4,50 = <b>€ 13,50</b>.`, { pos: 1, fouten: { '€ 13': 'Bijna! € 4,50 hoort erbij: 9 + 4,50 = 13,50.', '€ 14,50': 'Kijk nog eens: 25 cm is een kwart van € 18, dat is € 4,50. 9 + 4,50 = 13,50.' } }),
      N(`4 kg kost € 12. Hoeveel kosten 7 kg?`, 21, `${V.chk}: 1 kg is € 3.`, `7 × 3 = <b>€ 21</b>.`, { prefix: '€' })
    ],
    extra: {
      film: [
        tab('1 kilo kost € 4. Drie kilo kosten € 12.', [['kg', 1, 3], ['€', 4, 12]], [{ van: 1, naar: 2, label: '×3' }]),
        tab('Een halve kilo kost € 2.', [['kg', 1, '½'], ['€', 4, 2]], [{ van: 1, naar: 2, label: ':2' }])
      ],
      q: [N(`1 kg kost € 4. Hoeveel kosten 3 kg?`, 12, `${V.kies}: ×3.`, `<b>€ 12</b>.`, { prefix: '€' }), N(`2 kg kost € 8. Hoeveel kost 1 kg?`, 4, `Delen door 2.`, `<b>€ 4</b>.`, { prefix: '€' }), N(`1 m kost € 6. Hoeveel kost 50 cm?`, 3, `Halveren.`, `<b>€ 3</b>.`, { prefix: '€' })]
    },
    zelf: [
      N(`1 liter sap kost € 4. Hoeveel kost 500 ml?`, 2, `500 ml is een halve liter.`, `<b>€ 2</b>.`, { prefix: '€' }),
      N(`6 m kost € 30. Hoeveel kost 1 m?`, 5, `Naar 1: 30 : 6.`, `<b>€ 5</b>.`, { prefix: '€' }),
      C(`1 m kost € 20. Hoeveel kost 25 cm?`, '€ 5', ['€ 25', '€ 10'], `25 cm is een kwart meter.`, `20 : 4 = <b>€ 5</b>.`, { pos: 2 }),
      G(VH, 'medium'), G(VH, 'medium'), G(VH, 'hard')
    ],
    pip: { vraag: '75 cm is welk deel van een meter?', opties: ['3/4', '7/5', '1/75'], goed: 0 },
    trucs: ['B16', 'B17'], verbinding: 'tabel-prijs'
  });

  // ---- 5. verhouding of breuk ----
  vh.push({
    id: 'verhouding-5', titel: 'Verhouding of breuk?', doel: 'Ik zet "4 van de 5" om in een breuk.',
    warm: [G(BR, 'easy'), G(VH, 'easy')],
    film: [
      strook('In de klas zijn 4 van de 5 kinderen aanwezig.', [SK(5, [0, 1, 2, 3], '4 van de 5')]),
      strook('4 van de 5 schrijf je als 4/5. Het geheel is 5.', [SK(5, [0, 1, 2, 3], '4/5')]),
      strook('1 op de 3 is 1/3. Dat is minder dan de helft.', [SK(3, [0], '1/3'), SK(2, [0], '1/2')]),
      strook('Siroop: 1 deel siroop op 4 delen water. Hoeveel delen in totaal?', [SK(5, [0], 'siroop')]),
      strook('Het geheel is 1 + 4 = 5 delen. Siroop is 1/5, niet 1/4.', [SK(5, [0], '1/5')], J('Hoeveel delen is het geheel?', ['5', '4', '3'], 0)),
      tab('Met de tabel: 1 siroop, 4 water, 5 glas. Keer 2, keer 3.', [['siroop', 1, 2, 3], ['water', 4, 8, 12], ['glas', 5, 10, 15]])
    ],
    samen: [
      { stap: 'Vergelijk met de helft', q: C(`1 op de 3 kinderen heeft een hond. Is dat meer of minder dan de helft?`, 'Minder dan de helft', ['Meer dan de helft', 'Precies de helft'], `${H.tek}: 1/3 tegen 1/2.`, `1/3 is kleiner dan 1/2.`, { fouten: { 'Meer dan de helft': 'Bijna! 1/3 is kleiner dan 1/2: een derde stuk is kleiner dan een half stuk.' } }) },
      { stap: H.noem, q: C(`3 van de 4 kinderen zwemmen. Welke breuk is dat?`, '3/4', ['4/3', '3/1'], `${H.noem}: het geheel is 4.`, `${f(3, 4)}.`, { pos: 1 }) },
      { stap: 'Het geheel is delen samen', q: N(`1 deel siroop op 3 delen water. Hoeveel delen is het geheel?`, 4, `Tel siroop én water.`, `1 + 3 = <b>4</b>.`, { fouten: { '3': 'Bijna! Tel siroop én water: 1 + 3 = 4.' } }) }
    ],
    check: [
      C(`2 op de 5 kinderen is jarig in juni. Welke breuk is dat?`, '2/5', ['2/3', '5/2'], `${H.noem}: het geheel is álle 5 kinderen.`, `${f(2, 5)}.`, { fouten: { '2/3': 'Bijna! Het geheel is álle 5 kinderen, niet alleen de anderen.', '5/2': 'Kijk nog eens: 2 van de 5 is 2/5, teller boven.' } }),
      N(`Verf: 2 delen geel op 3 delen blauw. Hoeveel delen groen in totaal?`, 5, `Tel alle delen.`, `2 + 3 = <b>5</b>.`),
      C(`1 op de 4 kinderen is links. Is dat meer of minder dan de helft?`, 'Minder dan de helft', ['Meer dan de helft', 'Precies de helft'], `Vergelijk 1/4 met 1/2.`, `1/4 is kleiner dan 1/2.`, { pos: 2 })
    ],
    extra: {
      film: [
        strook('1 rode op 2 witte knikkers. Samen 3 knikkers.', [SK(3, [0], '1 rood, 2 wit')]),
        strook('Rood is 1/3 van alle knikkers.', [SK(3, [0], '1/3')])
      ],
      q: [N(`1 rode op 2 witte knikkers. Hoeveel knikkers samen?`, 3, `1 + 2.`, `<b>3</b>.`), C(`Is 3 van de 4 meer dan de helft?`, 'Ja', ['Nee'], `3/4 tegen 2/4.`, `3/4 is meer dan 2/4.`), N(`2 van de 4 is evenveel als 1 van de ...`, 2, `2/4 = 1/2.`, `<b>2</b>.`)]
    },
    zelf: [
      C(`Siroop: 1 op 4 water. Welk deel van het glas is siroop?`, '1/5', ['1/4', '4/1'], `Het geheel is 1 + 4.`, `${f(1, 5)}.`, { pos: 1, fouten: { '1/4': 'Bijna! Het geheel is 1 + 4 = 5 delen. Siroop is 1/5.' } }),
      N(`Een mix: 2 delen cacao op 6 delen melk. Hoeveel delen zijn het samen?`, 8, `Tel alle delen.`, `2 + 6 = <b>8</b>.`),
      N(`3 delen geel op 7 delen blauw. Hoeveel delen samen?`, 10, `Tel alle delen.`, `<b>10</b>.`),
      G(VH, 'easy'), G(VH, 'medium'), G(BR, 'easy')
    ],
    pip: { vraag: 'Siroop 1 op 4 water: welk deel van het glas is siroop?', opties: ['1/5', '1/4', '4/1'], goed: 0 },
    trucs: ['B20'], verbinding: 'breuk-verhouding'
  });

  // ---- 6. snelheid en schaal ----
  vh.push({
    id: 'verhouding-6', titel: 'Snelheid en schaal', doel: 'Ik reken snelheid en schaal met de tabel.',
    warm: [G(VH, 'medium'), G('rekenen/tafels', 'medium')],
    film: [
      tab('Snelheid is ook een tabel: kilometers per uur.', [['uur', 1, 2, 3], ['km', 40, 80, 120]], [{ van: 1, naar: 2, label: '×2' }]),
      tab(`${V.hz}: in 2 uur rijdt de bus 80 km.`, [['uur', 1, 2], ['km', 40, 80]], [{ van: 1, naar: 2, label: '×2' }]),
      tab('Een half uur is halveren: 20 km.', [['min', 60, 30], ['km', 40, 20]], [{ van: 1, naar: 2, label: ':2' }]),
      tab('Schaal 1 op 100: 1 cm op de tekening is 100 cm echt.', [['tekening cm', 1, 3, 5], ['echt cm', 100, 300, 500]]),
      tab('3 cm op de tekening is 300 cm echt: 3 meter.', [['tekening cm', 1, 3, 5], ['echt cm', 100, 300, 500]], [], J('Hoeveel meter is 5 cm op de tekening?', ['5 m', '50 m', '500 m'], 0))
    ],
    samen: [
      { stap: V.kies, q: N(`Een fiets rijdt 15 km per uur. Hoeveel km in 3 uur?`, 45, `${V.zet}: 1 uur 15 km. ${V.kies}: ×3.`, `3 × 15 = <b>45</b> km.`, { unit: 'km' }) },
      { stap: 'Halveren', q: N(`Een bus rijdt 40 km per uur. Hoeveel km in een half uur?`, 20, `${V.kies}: halveren.`, `40 : 2 = <b>20</b> km.`, { unit: 'km' }) },
      { stap: 'Schaal 1 op 100', q: N(`Schaal 1 op 100. De tekening is 4 cm. Hoeveel meter is dat echt?`, 4, `4 cm → 400 cm. 100 cm is 1 meter.`, `400 cm = <b>4</b> meter.`, { unit: 'm', fouten: { '400': 'Bijna! 400 cm is 4 meter. De vraag is in meter.' } }) }
    ],
    check: [
      N(`Een trein rijdt 90 km per uur. Hoeveel km in 2 uur?`, 180, `${V.kies}: ×2.`, `<b>180</b> km.`, { unit: 'km' }),
      N(`Een boot vaart 20 km per uur. Hoeveel km in een half uur?`, 10, `Halveren.`, `<b>10</b> km.`, { unit: 'km' }),
      N(`Schaal 1 op 100. De tafel is op de plattegrond 2 cm. Hoeveel cm is dat echt?`, 200, `${V.kies}: ×100.`, `2 × 100 = <b>200</b> cm.`, { unit: 'cm' })
    ],
    extra: {
      film: [
        tab('Een auto rijdt 50 km per uur. Twee uur: 100 km.', [['uur', 1, 2], ['km', 50, 100]], [{ van: 1, naar: 2, label: '×2' }]),
        tab('Schaal 1 op 100: 1 cm is 100 cm echt.', [['tekening cm', 1], ['echt cm', 100]])
      ],
      q: [N(`Een auto rijdt 50 km per uur. Hoeveel km in 2 uur?`, 100, `${V.kies}: ×2.`, `<b>100</b> km.`, { unit: 'km' }), N(`Een fiets rijdt 10 km per uur. Hoeveel km in 3 uur?`, 30, `×3.`, `<b>30</b> km.`, { unit: 'km' }), N(`Schaal 1 op 100. 1 cm op de tekening is hoeveel cm echt?`, 100, `1 op 100.`, `<b>100</b> cm.`, { unit: 'cm' })]
    },
    zelf: [
      N(`Een bus rijdt 60 km per uur. Hoeveel km in 3 uur?`, 180, `${V.kies}: ×3.`, `<b>180</b> km.`, { unit: 'km' }),
      N(`Schaal 1 op 100. De kamer is 6 cm op de tekening. Hoeveel meter is dat echt?`, 6, `600 cm is 6 meter.`, `<b>6</b> m.`, { unit: 'm' }),
      N(`Een trein rijdt 80 km per uur. Hoeveel km in een half uur?`, 40, `Halveren.`, `<b>40</b> km.`, { unit: 'km' }),
      G('rekenen/snelheid', 'easy'), G('rekenen/schaal', 'easy'), G(VH, 'medium')
    ],
    pip: { vraag: 'Een bus rijdt 40 km per uur. Hoeveel km in 2 uur?', opties: ['80', '42', '20'], goed: 0 },
    trucs: ['B15'], verbinding: 'snelheid-tabel'
  });

  fade(vh, { 'verhouding-1': tb([['kg', 3], ['€', 9]]), 'verhouding-2': tb([['boeken', 4], ['€', 20]]), 'verhouding-3': tb([['personen', 4], ['g bloem', 200]]), 'verhouding-4': tb([['cm', 100], ['€', 8]]), 'verhouding-5': { model: 'strook', st: { stroken: [{ n: 4, kleur: [0, 1, 2], label: '3 van de 4' }], onder: [] } }, 'verhouding-6': tb([['uur', 1], ['km', 15]]) });
  registerLes('rekenen/verhouding', {
    aanpak: {
      naam: 'De Toverlift-aanpak',
      ezel: 'Wat de lift boven doet, doet hij onder ook',   // eigen ezelsbrug
      stappen: [V.zet, V.kies, V.hz, V.kol, V.chk],
      voorbeeld: { som: '4 kg kost € 6. Wat kost 6 kg?', regels: [`${V.zet}: 4 kg → € 6`, `${V.kies}: halveren, 2 kg → € 3`, `${V.hz}: 4 + 2 = 6 kg`, `${V.kol}: € 6 + € 3 = € 9`, `${V.chk}: 1 kg € 1,50, 6 × 1,50 = 9 ✓`] }
    },
    lessen: vh,
    proef: {
      n: 10, gen: [VH], mix: ['rekenen/snelheid', 'rekenen/schaal'],
      items: [
        N(`4 kg kost € 6. Hoeveel kost 6 kg?`, 9, `${V.hz}: halveren, dan ${V.kol}.`, `6 + 3 = <b>€ 9</b>.`, { prefix: '€' }),
        N(`5 pennen kosten € 10. Hoeveel kosten 8 pennen?`, 16, `${V.kies}: naar 1.`, `8 × 2 = <b>€ 16</b>.`, { prefix: '€' }),
        N(`Voor 4 personen is 200 g bloem nodig. Hoeveel gram voor 6 personen?`, 300, `${V.kol}: 4 + 2.`, `<b>300</b> g.`, { unit: 'gram' }),
        C(`Stof kost € 18 per meter. Hoeveel kost 75 cm?`, '€ 13,50', ['€ 13', '€ 14,50'], `${V.kol}: 50 cm + 25 cm.`, `9 + 4,50 = <b>€ 13,50</b>.`, { pos: 1 }),
        C(`1 op de 3 kinderen heeft een hond. Is dat meer of minder dan de helft?`, 'Minder dan de helft', ['Meer dan de helft', 'Precies de helft'], `1/3 tegen 1/2.`, `1/3 is kleiner dan 1/2.`),
        C(`Siroop: 1 op 4 water. Welk deel is siroop?`, '1/5', ['1/4', '4/1'], `Het geheel is 1 + 4.`, `<b>1/5</b>.`, { pos: 1 }),
        N(`Een bus rijdt 40 km per uur. Hoeveel km in 3 uur?`, 120, `${V.kies}: ×3.`, `<b>120</b> km.`, { unit: 'km' }),
        N(`Schaal 1 op 100. Een muur is 5 cm op de tekening. Hoeveel meter is dat echt?`, 5, `500 cm is 5 m.`, `<b>5</b> m.`, { unit: 'm' })
      ]
    }
  });

  /* ===================================================================
     REKENEN / PROCENTEN (groep 7-8)
     =================================================================== */
  const PC = 'rekenen/procenten';
  const P = { van: 'Procent = van de 100', beg: 'Begin bij 50%, 25% of 10%', bouw: 'Bouw het procent op', chk: 'Check met de strook' };
  const pc = [];

  // ---- 1. wat is procent ----
  pc.push({
    id: 'procenten-1', titel: 'Procent is van de honderd', doel: 'Ik weet: ½ is 50% en ¼ is 25%.',
    warm: [G(BR, 'easy'), G('rekenen/delen', 'easy')],
    film: [
      strook(`${P.van}. Honderd procent is alles.`, [SK(10, [0, 1, 2, 3, 4, 5, 6, 7, 8, 9], '100%')]),
      strook('De helft is 50 van de 100: 50 procent.', [SK(2, [0], '1/2 = 50%')]),
      strook('Een kwart is 25 van de 100: 25 procent.', [SK(4, [0], '1/4 = 25%')]),
      strook('Een tiende is 10 van de 100: 10 procent.', [SK(10, [0], '1/10 = 10%')]),
      strook('Een vijfde is 20 procent.', [SK(5, [0], '1/5 = 20%')]),
      strook('Drie kwart is 75 procent.', [SK(4, [0, 1, 2], '3/4 = 75%')], J('Hoeveel procent is 3/4?', ['75%', '34%', '3%'], 0))
    ],
    samen: [
      { stap: P.van, q: C(`Hoeveel procent is de helft?`, '50%', ['5%', '100%'], `${P.van}: de helft is 50 van de 100.`, `De helft is <b>50%</b>.`, { pos: 1 }) },
      { stap: P.beg, q: N(`1/4 = ?%`, 25, `${P.beg}: 100 : 4.`, `100 : 4 = <b>25</b>%.`, { comma: false }) },
      { stap: P.beg, q: N(`1/10 = ?%`, 10, `100 : 10.`, `<b>10</b>%.`, { comma: false }) }
    ],
    check: [
      C(`Welke breuk is 25%?`, '1/4', ['1/25', '2/5'], `${P.van}: 25 van de 100 is een kwart.`, `25% = ${f(1, 4)}.`, { fouten: { '1/25': 'Bijna! 25 van de 100 is een kwart: 1/4.' } }),
      N(`1/5 = ?%`, 20, `100 : 5.`, `<b>20</b>%.`, { comma: false }),
      C(`Welk percentage is 3/4?`, '75%', ['34%', '3%'], `Een kwart is 25%. Drie kwart?`, `3 × 25 = <b>75%</b>.`, { pos: 1, fouten: { '34%': 'Bijna! Een kwart is 25%, dus drie kwart is 3 × 25 = 75%.' } })
    ],
    extra: {
      film: [
        strook('Een hele taart is 100 procent. De helft is 50 procent.', [SK(2, [0], '50%')]),
        strook('Een kwart taart is 25 procent.', [SK(4, [0], '25%')])
      ],
      q: [N(`Hoeveel procent is een hele taart?`, 100, `${P.van}.`, `<b>100</b>%.`, { comma: false }), N(`1/2 = ?%`, 50, `De helft.`, `<b>50</b>%.`, { comma: false }), N(`1/4 = ?%`, 25, `Een kwart.`, `<b>25</b>%.`, { comma: false })]
    },
    zelf: [
      N(`3/4 = ?%`, 75, `3 × 25.`, `<b>75</b>%.`, { comma: false }),
      N(`2/10 = ?%`, 20, `2 × 10.`, `<b>20</b>%.`, { comma: false }),
      C(`Welke breuk is 50%?`, '1/2', ['1/5', '5/1'], `De helft.`, `${f(1, 2)}.`, { pos: 1 }),
      G(PC, 'easy'), G(PC, 'easy'), G(BR, 'easy')
    ],
    pip: { vraag: 'Wat betekent procent?', opties: ['Van de honderd', 'Van de tien', 'Van de duizend'], goed: 0 },
    trucs: ['B22'], verbinding: 'vier-namen-half'
  });

  // ---- 2. procent van een getal ----
  pc.push({
    id: 'procenten-2', titel: 'Procent van een getal', doel: 'Ik reken 50%, 25% en 10% van een getal uit.',
    warm: [G(BR, 'easy'), G('rekenen/delen', 'medium')],
    film: [
      strook(`${P.beg}: 50% van 80 is de helft, 40.`, [SK(2, [0], '40')]),
      strook('25% van 80 is een kwart: 80 : 4 = 20.', [SK(4, [0], '20')]),
      strook('10% van 80: deel door 10. Dat is 8.', [SK(10, [0], '8')]),
      strook(`${P.bouw}: 30% van 80 is 3 keer 8, dus 24.`, [SK(10, [0, 1, 2], '24')]),
      strook(`${P.chk}: 50% is 40, dus 24 is minder. Klopt.`, [SK(10, [0, 1, 2], '24'), SK(2, [0], '40')], J('Hoeveel is 10% van 80?', ['8', '10', '80'], 0))
    ],
    samen: [
      { stap: P.beg, q: N(`Wat is 50% van 60?`, 30, `${P.beg}: de helft.`, `<b>30</b>.`) },
      { stap: P.beg, q: N(`Wat is 10% van 90?`, 9, `Deel door 10.`, `<b>9</b>.`) },
      { stap: P.bouw, q: N(`Wat is 30% van 90?`, 27, `10% is 9. ${P.bouw}: 3 × 9.`, `3 × 9 = <b>27</b>.`, { fouten: { '9': 'Bijna! 9 is maar 10%. Voor 30% doe je 3 × 9.' } }) }
    ],
    check: [
      N(`Wat is 25% van 200?`, 50, `${P.beg}: een kwart.`, `200 : 4 = <b>50</b>.`, { fouten: { '25': 'Bijna! 25% is een kwart van 200: 200 : 4 = 50.' } }),
      N(`Wat is 20% van 50?`, 10, `10% is 5. ${P.bouw}: 2 × 5.`, `<b>10</b>.`),
      N(`Wat is 10% van 350?`, 35, `Deel door 10.`, `<b>35</b>.`)
    ],
    extra: {
      film: [
        strook('50 procent van 20 is de helft: 10.', [SK(2, [0], '10')]),
        strook('10 procent van 50 is 5.', [SK(10, [0], '5')])
      ],
      q: [N(`Wat is 50% van 20?`, 10, `De helft.`, `<b>10</b>.`), N(`Wat is 10% van 50?`, 5, `Deel door 10.`, `<b>5</b>.`), N(`Wat is 25% van 40?`, 10, `Een kwart.`, `<b>10</b>.`)]
    },
    zelf: { gen: PC, diff: 'easy', n: 6 },
    pip: { vraag: 'Hoe vind je 10% van 80?', opties: ['Delen door 10', 'Keer 10', 'Delen door 100'], goed: 0 },
    trucs: ['B22']
  });

  // ---- 3. korting ----
  pc.push({
    id: 'procenten-3', titel: 'Korting', doel: 'Ik reken uit wat ik na korting betaal.',
    warm: [G(PC, 'easy'), G('rekenen/geld', 'medium')],
    film: [
      strook('Een fiets kost € 80. Korting: 25%.', [SK(4, [], '€ 80')]),
      strook(`25% is een kwart. 80 : 4 = 20 euro korting.`, [SK(4, [0], 'korting € 20')]),
      strook('Je betaalt 80 min 20 is 60 euro.', [SK(4, [1, 2, 3], 'betalen € 60')]),
      strook(`${P.chk}: 60 is iets minder dan 80. Klopt.`, [SK(4, [1, 2, 3], '€ 60')], J('Wat betaal je bij 50% korting op € 80?', ['€ 40', '€ 50', '€ 30'], 0))
    ],
    samen: [
      { stap: 'Eerst de korting', q: N(`Een spel kost € 60. Er is 50% korting. Hoeveel euro korting is dat?`, 30, `${P.beg}: de helft.`, `<b>€ 30</b> korting.`, { prefix: '€' }) },
      { stap: 'Dan wat je betaalt', q: N(`Een tas kost € 20. Er is 10% korting. Hoeveel betaal je?`, 18, `10% van 20 is 2. Dan 20 min 2.`, `20 − 2 = <b>€ 18</b>.`, { prefix: '€', fouten: { '2': 'Bijna! € 2 is de korting. Je betaalt € 20 − € 2.' } }) },
      { stap: 'Check met de strook', q: N(`Schoenen kosten € 80. Er is 25% korting. Hoeveel betaal je?`, 60, `25% is een kwart: 80 : 4 = 20 korting.`, `80 − 20 = <b>€ 60</b>.`, { prefix: '€', fouten: { '20': 'Bijna! € 20 is de korting. Je betaalt € 80 − € 20.' } }) }
    ],
    check: [
      N(`Een jas kost € 100. Er is 20% korting. Hoeveel betaal je?`, 80, `10% is 10. Dus 20% is 20 korting.`, `100 − 20 = <b>€ 80</b>.`, { prefix: '€' }),
      N(`Een boek kost € 30. Er is 10% korting. Hoeveel euro korting is dat?`, 3, `Deel door 10.`, `<b>€ 3</b>.`, { prefix: '€' }),
      C(`Winkel A: een bal van € 50 met 50% korting. Winkel B: dezelfde bal voor € 40. Waar is het goedkoper?`, 'Winkel A', ['Winkel B', 'Even duur'], `Reken A uit: 50% van 50.`, `A: € 25. B: € 40. A is goedkoper.`, { fouten: { 'Winkel B': 'Bijna! In A betaal je € 50 − € 25 = € 25.' } })
    ],
    extra: {
      film: [
        strook('Een shirt van € 40 met 50% korting. Korting: € 20.', [SK(2, [0], 'korting € 20')]),
        strook('Je betaalt de andere helft: € 20.', [SK(2, [1], 'betalen € 20')])
      ],
      q: [N(`Een shirt kost € 40. Er is 50% korting. Hoeveel betaal je?`, 20, `De helft.`, `<b>€ 20</b>.`, { prefix: '€' }), N(`Een pet kost € 10. Er is 10% korting. Hoeveel euro korting is dat?`, 1, `Deel door 10.`, `<b>€ 1</b>.`, { prefix: '€' }), N(`Een ijs kost € 8. Er is 25% korting. Hoeveel euro korting?`, 2, `Een kwart.`, `<b>€ 2</b>.`, { prefix: '€' })]
    },
    zelf: [
      N(`Een fiets kost € 200. Er is 10% korting. Hoeveel betaal je?`, 180, `10% is 20.`, `<b>€ 180</b>.`, { prefix: '€' }),
      N(`Een tas kost € 40. Er is 25% korting. Hoeveel betaal je?`, 30, `Een kwart is 10.`, `<b>€ 30</b>.`, { prefix: '€' }),
      N(`Een spel kost € 70. Er is 30% korting. Hoeveel euro korting?`, 21, `10% is 7. 3 × 7.`, `<b>€ 21</b>.`, { prefix: '€' }),
      G(PC, 'medium'), G(PC, 'medium'), G(PC, 'easy')
    ],
    pip: { vraag: 'Een fiets van € 80 heeft 25% korting. Hoeveel betaal je?', opties: ['€ 60', '€ 20', '€ 55'], goed: 0 },
    trucs: ['B22']
  });

  // ---- 4. procent, breuk en komma ----
  pc.push({
    id: 'procenten-4', titel: 'Procent, breuk en komma', doel: 'Ik wissel procent, breuk en komma om.',
    warm: [G(PC, 'easy'), G(BR, 'medium')],
    film: [
      tekst('Drie namen voor hetzelfde: breuk, komma, procent.', '1/2 = 0,5 = 50%<br>1/4 = 0,25 = 25%<br>3/4 = 0,75 = 75%<br>1/10 = 0,1 = 10%'),
      strook('12 van de 48 kinderen is jarig in de zomer. Welk deel is dat?', [SK(4, [0], '12 van 48')]),
      strook('12 van 48 is een kwart, want 4 × 12 = 48.', [SK(4, [0], '1/4')]),
      strook(`${P.beg}: een kwart is 25%. Dus 25% is jarig.`, [SK(4, [0], '25%')], J('Hoeveel procent is 0,5?', ['50%', '5%', '0,5%'], 0))
    ],
    samen: [
      { stap: P.van, q: N(`0,5 = ?%`, 50, `0,5 is een half.`, `<b>50</b>%.`, { comma: false }) },
      { stap: P.beg, q: N(`20 van de 80 leerlingen zijn op reis. Hoeveel procent is dat?`, 25, `20 van 80 is een kwart.`, `<b>25</b>%.`, { comma: false }) },
      { stap: P.chk, q: C(`75% = ?`, '3/4', ['7/5', '1/75'], `75 van de 100.`, `${f(3, 4)}.`, { pos: 1 }) }
    ],
    check: [
      N(`0,1 = ?%`, 10, `0,1 is een tiende.`, `<b>10</b>%.`, { comma: false }),
      N(`In een klas van 20 kinderen zijn er 5 jarig in november. Hoeveel procent is dat?`, 25, `5 van 20 is een kwart.`, `<b>25</b>%.`, { comma: false }),
      C(`Wat is het grootst: 1/2, 30% of 0,4?`, '1/2', ['30%', '0,4'], `Zet alles om naar procent.`, `1/2 = 50%, 30%, 0,4 = 40%. Het grootst is 1/2.`, { fouten: { '0,4': 'Bijna! 0,4 is 40%, en 1/2 is 50%.', '30%': 'Kijk nog eens: 1/2 is 50%.' } })
    ],
    extra: {
      film: [
        tekst('Een half is 50 procent en 0,5.', '1/2 = 50% = 0,5'),
        tekst('Een kwart is 25 procent en 0,25.', '1/4 = 25% = 0,25')
      ],
      q: [N(`1/2 = ?%`, 50, `De helft.`, `<b>50</b>%.`, { comma: false }), N(`1/4 = ?%`, 25, `Een kwart.`, `<b>25</b>%.`, { comma: false }), N(`0,25 = ?%`, 25, `Een kwart.`, `<b>25</b>%.`, { comma: false })]
    },
    zelf: [
      N(`0,75 = ?%`, 75, `Drie kwart.`, `<b>75</b>%.`, { comma: false }),
      N(`10 van de 40 kinderen zwemmen. Hoeveel procent is dat?`, 25, `Een kwart.`, `<b>25</b>%.`, { comma: false }),
      C(`Wat is meer: 1/4 of 30%?`, '30%', ['1/4'], `1/4 is 25%.`, `30% is meer dan 25%.`),
      G(PC, 'medium'), G(PC, 'medium'), G(BR, 'medium')
    ],
    pip: { vraag: 'Hoeveel procent is 1/4?', opties: ['25%', '14%', '4%'], goed: 0 },
    trucs: ['B12', 'B22'], verbinding: 'verhouding-procent'
  });

  fade(pc, { 'procenten-1': { model: 'strook', st: { stroken: [{ n: 2, kleur: [0], label: '50%' }], onder: [] } }, 'procenten-2': { model: 'strook', st: { stroken: [{ n: 2, kleur: [0], label: '30' }], onder: [] } }, 'procenten-3': { model: 'strook', st: { stroken: [{ n: 2, kleur: [0], label: '50% korting' }], onder: [] } }, 'procenten-4': { model: 'strook', st: { stroken: [{ n: 2, kleur: [0], label: '0,5 = 1/2' }], onder: [] } } });
  registerLes('rekenen/procenten', {
    aanpak: {
      naam: 'De Honderd-aanpak',
      ezel: '50 = half, 25 = kwart, 10 = tiende',   // eigen ezelsbrug
      stappen: [P.van, P.beg, P.bouw, P.chk],
      voorbeeld: { som: '30% van 70', regels: [`${P.van}: 30 van de 100`, `${P.beg}: 10% van 70 = 7`, `${P.bouw}: 3 × 7 = 21`, `${P.chk}: 50% is 35, 21 is minder ✓`] }
    },
    lessen: pc,
    proef: {
      n: 10, gen: [PC], mix: [BR, 'rekenen/geld'],
      items: [
        N(`Wat is 50% van 80?`, 40, `${P.beg}.`, `<b>40</b>.`),
        N(`Wat is 25% van 120?`, 30, `Een kwart.`, `<b>30</b>.`),
        N(`Wat is 10% van 450?`, 45, `Deel door 10.`, `<b>45</b>.`),
        N(`Een fiets kost € 80. Korting: 25%. Hoeveel betaal je?`, 60, `25% van 80 is 20.`, `<b>€ 60</b>.`, { prefix: '€' }),
        N(`Een spel kost € 30. Er is 10% korting. Hoeveel euro korting is dat?`, 3, `Deel door 10.`, `<b>€ 3</b>.`, { prefix: '€' }),
        N(`3/4 = ?%`, 75, `Drie kwart.`, `<b>75</b>%.`, { comma: false }),
        N(`Wat is 30% van 60?`, 18, `10% is 6. ${P.bouw}.`, `3 × 6 = <b>18</b>.`),
        N(`15 van de 60 kinderen fietsen naar school. Hoeveel procent is dat?`, 25, `15 van 60 is een kwart.`, `<b>25</b>%.`, { comma: false })
      ]
    }
  });

  /* ===================================================================
     REKENEN / TAART (taartpunten)
     =================================================================== */
  const TA = 'rekenen/taart';
  const T = { tek: 'Teken de taart', noem: 'Noemer: alle gelijke stukken', tel: 'Teller: gekleurde stukken', chk: 'Check: zijn alle stukken gelijk?' };
  const bt = (n, kleur) => ({ model: 'taart', st: { n, kleur } });
  const ta = [];

  // ---- 1. een stuk van de taart ----
  ta.push({
    id: 'taart-1', titel: 'Een stuk van de taart', doel: 'Ik schrijf de gekleurde taartpunten als breuk.',
    warm: [G('rekenen/delen', 'easy'), G('rekenen/tafels', 'easy')],
    film: [
      tt(`${T.tek}: een taart in 8 punten.`, 8, []),
      tt(`${T.noem}: 8 punten, dus de noemer is 8.`, 8, []),
      tt(`${T.tel}: 3 gekleurd, dus de teller is 3.`, 8, [0, 1, 2]),
      tt(`${T.chk} Ja, allemaal even groot. Drie achtste.`, 8, [0, 1, 2], J('Wat is de noemer?', ['8', '3'], 0)),
      tt('Meer gekleurd? 5 van 8 is vijf achtste.', 8, [0, 1, 2, 3, 4])
    ],
    samen: [
      { stap: T.noem, q: N(`De taart heeft 6 gelijke punten. Wat is de noemer?`, 6, `${T.noem}.`, `<b>6</b>.`, { beeld: bt(6, [0, 1, 2, 3]) }) },
      { stap: T.tel, q: N(`Hoeveel punten zijn gekleurd? Dat is de teller.`, 4, `${T.tel}.`, `<b>4</b>.`, { beeld: bt(6, [0, 1, 2, 3]) }) },
      { stap: 'Schrijf de breuk', q: C(`Welke breuk is gekleurd?`, '4/6', ['6/4', '4/10'], `Teller boven, noemer onder.`, `${f(4, 6)}.`, { beeld: bt(6, [0, 1, 2, 3]), pos: 1, fouten: { '6/4': 'Bijna! De teller (gekleurd) staat boven, de noemer onder.', '4/10': 'Kijk nog eens: de noemer telt alle punten: 6.' } }) }
    ],
    check: [
      C(`Welke breuk is gekleurd?`, '3/8', ['3/5', '5/8'], `${T.noem}. ${T.tel}.`, `${f(3, 8)}.`, { beeld: bt(8, [0, 1, 2]), fouten: { '3/5': 'Kijk nog eens: de noemer telt álle punten (8), ook de witte.', '5/8': 'Bijna! Dat zijn de witte punten. Je telt de gekleurde: 3.' } }),
      C(`Een taart is in 4 stukken gesneden: 1 groot, 3 klein. Je eet de 3 kleine. Is dat 3/4?`, 'Nee, de stukken zijn niet gelijk', ['Ja, 3 van de 4 stukken'], `${T.chk}`, `Breuken hebben gelijke stukken nodig.`, { fouten: { 'Ja, 3 van de 4 stukken': 'Kijk nog eens: de stukken zijn niet even groot, dus het is geen kwart.' } }),
      N(`Hoeveel punten zijn niet gekleurd?`, 3, `Noemer min teller: 5 − 2.`, `5 − 2 = <b>3</b>.`, { beeld: bt(5, [0, 1]) })
    ],
    extra: {
      film: [tt('Een taart in 4 punten. Eén gekleurd: een kwart.', 4, [0]), tt('Twee gekleurd: twee kwart, een half.', 4, [0, 1])],
      q: [G(TA, 'easy'), G(TA, 'easy'), G(TA, 'easy')]
    },
    zelf: { gen: TA, diff: 'easy', n: 6 },
    pip: { vraag: 'Wat zegt de noemer?', opties: ['In hoeveel gelijke punten de taart is verdeeld', 'Hoeveel punten je eet', 'Hoeveel taarten er zijn'], goed: 0 },
    trucs: ['B04']
  });

  // ---- 2. optellen en aftrekken van taartpunten ----
  ta.push({
    id: 'taart-2', titel: 'Taartpunten erbij en eraf', doel: 'Ik tel breuken met dezelfde noemer op.',
    warm: [G(TA, 'easy'), G(BR, 'easy')],
    film: [
      tt('Pip eet 1/8 van de taart. Sem eet 2/8.', 8, [0, 1, 2]),
      tt('De punten blijven achtsten. De noemer blijft 8.', 8, [0, 1, 2]),
      tt(`${T.tel}: 1 + 2 = 3. Samen 3/8.`, 8, [0, 1, 2], J('Wat is 1/8 + 2/8?', ['3/8', '3/16', '2/8'], 0)),
      tt('Pas op: 1/4 + 1/4 is 2/4, niet 2/8.', 4, [0, 1]),
      tt('Aftrekken: 5/8 min 2/8 is 3/8.', 8, [0, 1, 2]),
      tt('Een hele taart is 8/8. 8/8 min 3/8 is 5/8.', 8, [3, 4, 5, 6, 7])
    ],
    samen: [
      { stap: T.tel, q: N(`1/8 + 2/8 = ?/8`, 3, `De noemer blijft. ${T.tel}: tel 1 + 2.`, `<b>3</b>.`) },
      { stap: T.noem, q: C(`Wat is 1/4 + 1/4?`, '2/4', ['2/8', '1/8'], `${T.noem}: kwarten blijven kwarten.`, `${f(2, 4)}.`, { fouten: { '2/8': 'Bijna! De stukken blijven even groot (kwarten). Alleen de teller telt op.', '1/8': 'Kijk nog eens: 1 kwart plus 1 kwart is 2 kwart.' } }) },
      { stap: 'Aftrekken', q: N(`7/8 − 3/8 = ?/8`, 4, `De noemer blijft. 7 − 3.`, `<b>4</b>.`) }
    ],
    check: [
      C(`Wat is 2/6 + 3/6?`, '5/6', ['5/12', '5/36'], `${T.noem}: zesden blijven zesden.`, `${f(5, 6)}.`, { fouten: { '5/12': 'Bijna! Alleen de tellers tellen op: 2 + 3 = 5. De noemer blijft 6.', '5/36': 'Kijk nog eens: de noemer blijft 6.' } }),
      N(`Een taart heeft 10 punten. 3/10 is gegeten. Hoeveel tiende is er over?`, 7, `Een hele is 10/10.`, `10 − 3 = <b>7</b>.`),
      N(`5/12 + 4/12 = ?/12`, 9, `De noemer blijft 12.`, `<b>9</b>.`)
    ],
    extra: {
      film: [tt('1/4 en nog 1/4 taart. Samen 2/4.', 4, [0, 1]), tt('Een half is 2/4.', 4, [0, 1])],
      q: [N(`1/4 + 2/4 = ?/4`, 3, `Noemer blijft.`, `<b>3</b>.`), N(`3/8 + 3/8 = ?/8`, 6, `Noemer blijft.`, `<b>6</b>.`), N(`4/4 − 1/4 = ?/4`, 3, `Een heel is 4/4.`, `<b>3</b>.`)]
    },
    zelf: [
      N(`2/9 + 4/9 = ?/9`, 6, `Noemer blijft.`, `<b>6</b>.`),
      N(`9/10 − 4/10 = ?/10`, 5, `Noemer blijft.`, `<b>5</b>.`),
      C(`Wat is 3/5 + 1/5?`, '4/5', ['4/10', '3/10'], `Noemer blijft 5.`, `${f(4, 5)}.`, { pos: 1 }),
      G(TA, 'medium'), G(BR, 'medium'), G(TA, 'medium')
    ],
    pip: { vraag: 'Wat gebeurt er met de noemer bij 1/4 + 1/4?', opties: ['Die blijft 4', 'Die wordt 8', 'Die verdwijnt'], goed: 0 },
    trucs: ['B04', 'B10']
  });

  // ---- 3. taarten vergelijken en de klok ----
  ta.push({
    id: 'taart-3', titel: 'Taarten vergelijken en de klok', doel: 'Ik vergelijk taartpunten en lees de klok als breuk.',
    warm: [G(TA, 'easy'), G('rekenen/klok', 'easy')],
    film: [
      tt(`${T.tek}: een halve taart.`, 2, [0]),
      tt('3/8 is kleiner dan een half. 4/8 is een half.', 8, [0, 1, 2]),
      tt('Hoe meer punten, hoe kleiner elke punt: achtsten zijn klein.', 8, [0]),
      S('Een klok is ook een taart. Een kwartier is 1/4 uur: 15 minuten.', 'klok', { h: 3, m: 0, sector: { van: 0, tot: 15 } }, J('Hoeveel minuten is een half uur?', ['30', '15', '45'], 0)),
      S('Drie kwartier is 3/4 uur: 45 minuten.', 'klok', { h: 3, m: 0, sector: { van: 0, tot: 45 } })
    ],
    samen: [
      { stap: 'Vergelijk met een half', q: C(`Wat is meer: 1/2 of 3/8?`, '1/2', ['3/8'], `Een half is 4/8.`, `4/8 is meer dan 3/8.`, { fouten: { '3/8': 'Bijna! Een half is 4/8. Dat is meer dan 3/8.' } }) },
      { stap: 'De klok als taart', q: N(`Hoeveel minuten is 3/4 uur?`, 45, `1/4 uur is 15 minuten. 3 × 15.`, `<b>45</b> minuten.`, { comma: false }) },
      { stap: 'Zelfde teller', q: C(`Wat is meer: 2/6 of 2/4?`, '2/4', ['2/6'], `Zelfde teller: kleinere noemer is groter.`, `Kwarten zijn groter dan zesden.`, { fouten: { '2/6': 'Bijna! Een groter getal onder de streep geeft kleinere stukken.' } }) }
    ],
    check: [
      C(`Wat is meer: 5/8 of 1/2?`, '5/8', ['1/2'], `Een half is 4/8.`, `5/8 is meer dan 4/8.`, { pos: 1 }),
      N(`Hoeveel minuten is 1/3 uur?`, 20, `Een uur is 60 minuten. 60 : 3.`, `<b>20</b> minuten.`, { comma: false }),
      C(`Welke taartpunt is kleiner: 1/3 of 1/10?`, '1/10', ['1/3'], `Hoe groter de noemer, hoe kleiner de punt.`, `Tiende is de kleinste punt.`, { fouten: { '1/3': 'Bijna! 3 punten zijn groter dan 10 punten.' } })
    ],
    extra: {
      film: [tt('Een halve taart en een kwart taart. Wat is meer?', 4, [0, 1]), S('Een half uur is 30 minuten.', 'klok', { h: 3, m: 0, sector: { van: 0, tot: 30 } })],
      q: [C(`Wat is meer: 1/2 of 1/4?`, '1/2', ['1/4'], `${T.tek}.`, `Een half is meer.`), N(`Hoeveel minuten is een kwartier?`, 15, `1/4 van 60.`, `<b>15</b>.`, { comma: false }), N(`Hoeveel minuten is een half uur?`, 30, `1/2 van 60.`, `<b>30</b>.`, { comma: false })]
    },
    zelf: [
      N(`Hoeveel minuten is 1/6 uur?`, 10, `60 : 6.`, `<b>10</b>.`, { comma: false }),
      C(`Wat is meer: 3/4 of 5/8?`, '3/4', ['5/8'], `3/4 = 6/8.`, `6/8 is meer dan 5/8.`),
      N(`Hoeveel minuten is 2/3 uur?`, 40, `60 : 3 = 20. Dan keer 2.`, `<b>40</b>.`, { comma: false }),
      G(TA, 'medium'), G(BR, 'medium'), G(TA, 'hard')
    ],
    pip: { vraag: 'Hoeveel minuten is een kwart uur?', opties: ['15', '25', '4'], goed: 0 },
    trucs: ['B05', 'B06'], verbinding: 'klok-breuk'
  });

  fade(ta, {});
  registerLes('rekenen/taart', {
    aanpak: {
      naam: 'De Taartpunt-aanpak',
      ezel: 'Noemer = Naam van de punt, Teller = Telt de punten',   // eigen ezelsbrug
      stappen: [T.tek, T.noem, T.tel, T.chk],
      voorbeeld: { som: '3 van de 8 punten gekleurd', regels: [`${T.tek}: 8 punten`, `${T.noem}: 8`, `${T.tel}: 3`, `${T.chk} Ja ✓`, 'Antwoord: 3/8'] }
    },
    lessen: ta,
    proef: {
      n: 10, gen: [TA], mix: [BR],
      items: [
        C(`Welke breuk is gekleurd?`, '3/8', ['3/5', '5/8'], `${T.noem}. ${T.tel}.`, `${f(3, 8)}.`, { beeld: bt(8, [0, 1, 2]) }),
        N(`1/8 + 2/8 = ?/8`, 3, `Noemer blijft.`, `<b>3</b>.`),
        C(`Wat is 1/4 + 1/4?`, '2/4', ['2/8', '1/8'], `Kwarten blijven kwarten.`, `${f(2, 4)}.`),
        N(`Een taart heeft 12 punten. 5/12 is op. Hoeveel twaalfde over?`, 7, `Een heel is 12/12.`, `<b>7</b>.`),
        C(`Wat is meer: 1/2 of 3/8?`, '1/2', ['3/8'], `Een half is 4/8.`, `4/8 is meer.`),
        N(`Hoeveel minuten is 3/4 uur?`, 45, `3 × 15.`, `<b>45</b>.`, { comma: false })
      ]
    }
  });
}
