'use strict';
/* =====================================================================
   TAAL-AVONTUREN: d/t (dt1-3), één of twee letters (du1-2),
   zinnen (zi1-2) en lezen (le1-2). Zelfde zeven stappen als bij rekenen.
   ===================================================================== */

/* ---------- 1. nieuw speelgoed ---------- */
/** Stempel de t achter het werkwoord. rijen: [{ wie, st, na, t: hoort er een t bij?, vis }]; live = meteen zien of het klopt. */
AVD.stempel = (vak, o, api) => {
  const st = o.rijen.map(() => 0), L = o.letter || 't';
  vak.innerHTML = `<div class="avd-stem"><button class="st-stempel" aria-label="stempel met de letter ${L}"><i>${L}</i></button><div class="st-rijen">${o.rijen.map((r, i) => `<div class="st-rij" data-i="${i}"><em>${r.vis || ''}</em><span>${r.wie}</span><b>${r.st}</b><button class="st-gat" data-i="${i}" aria-label="plek voor de letter"></button><span>${r.na || ''}</span></div>`).join('')}</div></div>`;
  const rij = i => $(`.st-rij[data-i="${i}"]`, vak);
  const zet = i => {
    st[i] = st[i] ? 0 : 1; const r = o.rijen[i], el = rij(i), g = $('.st-gat', el); g.textContent = st[i] ? L : ''; g.classList.toggle('vol', !!st[i]); AVG[st[i] ? 'leg' : 'plop'](); if (st[i]) move(g, 'pop');
    if (o.live) { const ok = !!r.t === !!st[i]; el.classList.toggle('ok', ok && !!st[i]); el.classList.toggle('mis', !ok && !!st[i]); if (st[i]) { if (ok) { AVG.tover(); avFx('vonk', el, 8); move($('em', el), 'hop'); if (r.ja) api.zeg(...r.ja); } else { AVG.pfff(); shake(el); if (r.nee) api.zeg(...r.nee); } } }
  };
  $$('.st-gat', vak).forEach(b => b.onclick = () => zet(+b.dataset.i));
  const s = $('.st-stempel', vak); avSleep(s, { doelen: () => $$('.st-gat', vak), los: d => { if (!st[+d.dataset.i]) zet(+d.dataset.i); }, tik: () => { AVG.tik(); api.zeg(o.wie || 'zap', 'idee', `Sleep de <b>${L}</b> naar een vakje. Of tik op een vakje.`); } });
  api.knop('Klaar!', () => api.klaar({ rij: [...st] }));
};
AVD.stempel.robot = o => Array.from({ length: 2 ** o.rijen.length }, (_, n) => ({ rij: o.rijen.map((_, i) => n >> i & 1) }));
const stGoed = r => u => u.rij.every((x, i) => !!x === !!r[i].t);

/** Hak een woord in stukken: tik tussen twee letters. => { i: na hoeveel letters } */
AVD.hak = (vak, o, api) => {
  const w = [...o.woord]; let i = o.begin || 0;
  const teken = () => {
    vak.innerHTML = `<div class="avd-hak"><div class="hk-w">${w.map((c, k) => `<b class="${i && k < i ? 'l' : i ? 'r' : ''} ${/[aeiou]/.test(c) ? 'kl' : ''}">${c}</b>${k < w.length - 1 ? `<button class="hk-gat ${i === k + 1 ? 'om' : ''}" data-i="${k + 1}" aria-label="hak na letter ${k + 1}">${i === k + 1 ? '🪓' : ''}</button>` : ''}`).join('')}</div><small>Tik tussen twee letters om te hakken.</small></div>`;
    $$('.hk-gat', vak).forEach(b => b.onclick = () => { i = +b.dataset.i; AVG.snij(); teken(); avFx('kruim', $('.hk-gat.om', vak), 6); if (!api.knoppen.firstChild) api.knop('Hak!', () => api.klaar({ i })); });
  }; teken();
};
AVD.hak.robot = o => Array.from({ length: o.woord.length - 1 }, (_, i) => ({ i: i + 1 }));

/** Tik het goede stuk van een tekst aan (woord of zin). stukken: [html...] => { i } */
AVD.tikstuk = (vak, o, api) => {
  let i = -1; vak.innerHTML = `<div class="avd-tik ${o.zinnen ? 'zinnen' : ''}">${o.kop ? `<strong>${o.kop}</strong>` : ''}${o.stukken.map((s, k) => `<button data-i="${k}">${s}</button>`).join(' ')}</div>`;
  $$('button', vak).forEach(b => b.onclick = () => { i = +b.dataset.i; $$('button', vak).forEach(x => x.classList.toggle('aan', x === b)); AVG.plop(); if (!api.knoppen.firstChild) api.knop('Deze!', () => api.klaar({ i, v: strip(o.stukken[i]) })); });
};
AVD.tikstuk.robot = o => o.stukken.map((s, i) => ({ i, v: strip(s) }));

/* ---------- 2. plaatjes ---------- */
const tlW = (st, t = '', voor = '', na = '') => `<div class="tl-w">${voor ? `<span>${voor}</span>` : ''}<b>${st}</b>${t ? `<i>${t}</i>` : ''}${na ? `<span>${na}</span>` : ''}</div>`;
const tlRij = (...r) => `<div class="tl-rijen">${r.join('')}</div>`;
const tlHak = (a, b, sub = '') => `<div class="tl-hak"><b>${a}</b><i>🪓</i><b>${b}</b>${sub ? `<small>${sub}</small>` : ''}</div>`;
const tlK = h => `<div class="av-kaart">${h}</div>`;
const tlEm = (e, bij = '') => avKol(`<div class="brem groot">${e}</div>`, bij);

/* =====================================================================
   3. WERKWOORDEN: d, t of dt
   ===================================================================== */
const DTG = [['lopen', 'loop', 'achterstevoren naar school'], ['werken', 'werk', 'bij de sokkenfabriek'], ['fietsen', 'fiets', 'dwars door de soep'], ['bakken', 'bak', 'een taart van modder'], ['lachen', 'lach', 'om een banaan'], ['dansen', 'dans', 'met een bezem'], ['slapen', 'slaap', 'in een soeppan'], ['zwemmen', 'zwem', 'in een bad vol pudding'], ['zingen', 'zing', 'heel hard onder de douche'], ['koken', 'kook', 'een pan vol veters'], ['maken', 'maak', 'een kasteel van kaas'], ['spelen', 'speel', 'schaak met een kip'], ['dromen', 'droom', 'over vliegende worsten']];
const DTL = [['leven', 'leef', 'op een wolk'], ['lezen', 'lees', 'een boek over sokken'], ['schrijven', 'schrijf', 'een brief aan de maan'], ['geven', 'geef', 'de plant een koekje'], ['blazen', 'blaas', 'bellen van kauwgom'], ['kiezen', 'kies', 'de grootste pannenkoek']];
const DTT = [['eten', 'eet', 'spaghetti met een lepel'], ['zitten', 'zit', 'op een cactus'], ['praten', 'praat', 'tegen een steen'], ['wachten', 'wacht', 'op een pratende bus'], ['zetten', 'zet', 'een hoed op de koe'], ['groeten', 'groet', 'elke lantaarnpaal']];
const DTD = [['worden', 'word', 'onzichtbaar'], ['vinden', 'vind', 'een schat in de wasmand'], ['rijden', 'rijd', 'op een varken'], ['houden', 'houd', 'van pannenkoeken met augurk'], ['antwoorden', 'antwoord', 'in geheimtaal'], ['landen', 'land', 'op het dak van de school'], ['snijden', 'snijd', 'de taart in honderd stukjes'], ['redden', 'red', 'een goudvis uit de soep'], ['raden', 'raad', 'het geheime woord'], ['wedden', 'wed', 'om een koekje'], ['laden', 'laad', 'een kar vol kussens']];
const DTE = ['Mek', 'Blik', 'Zap', 'Sok', 'Juf Slijm', 'Tio Koko', 'De draak', 'Het spook', 'De koning', 'Mijn oom', 'Hij', 'Een dappere kip'], DTM = ['Wij', 'Jullie', 'De kippen', 'Mek en Blik', 'Twee draken', 'Alle juffen'];
const DTB = ['je broer', 'je zus', 'je oma', 'je kat', 'je buurman'];
const dtT = s => /t$/.test(s) ? s : s + 't';
/** Wat hoort er? soort: ik, hij, jij (jij ervoor), na (jij erachter), je (je broer erachter), meer */
const dtGoed = (v, s) => s === 'meer' ? v[0] : s === 'ik' || s === 'na' ? v[1] : dtT(v[1]);
const dtNaam = (v, s) => g0 => {
  const g = String(g0).toLowerCase().trim(), st = v[1]; if (g === v[0]) return 'dt-meer'; if (s === 'meer') return 'dt-een';
  if (/d$/.test(st) && g === st.slice(0, -1) + 't') return 'dt-d'; if (/t$/.test(st) && g === st + 't') return 'dt-tt';
  if (g === st + 't') return s === 'na' ? 'dt-jij' : 'dt-ik'; if (g === st) return s === 'je' ? 'dt-je' : 'dt-t'; return 'dt-stam';
};
const dtHoofd = w => w[0].toUpperCase() + w.slice(1);
function dtVraag(v, s, typ, o = {}) {
  const goed = dtGoed(v, s), st = v[1], achter = s === 'na' || s === 'je', wie = o.wie2 || (s === 'ik' ? 'Ik' : s === 'jij' ? 'Jij' : s === 'na' ? 'jij' : s === 'je' ? kies(DTB) : s === 'meer' ? kies(DTM) : kies(DTE));
  const naam = dtNaam(v, s), vz = { v: 'f', z: 's' }, hard = v[0].replace(/en$/, '').slice(-1), raar = vz[hard] ? st.slice(0, -1) + hard + 't' : '';
  const waarom = s === 'ik' ? `Bij <b>ik</b> schrijf je alleen de ik-vorm: <b>${st}</b>.` : s === 'na' ? `<b>Jij</b> staat erachter. Dan verdwijnt de t: <b>${st}</b> jij.` : s === 'meer' ? `Het zijn er meer. Dan schrijf je het hele werkwoord: <b>${v[0]}</b>.` : /t$/.test(st) ? `De ik-vorm is <b>${st}</b>. Daar staat al een t. Eén t is genoeg.` : `Ik-vorm <b>${st}</b> + <b>t</b> = <b>${goed}</b>.`;
  const stappen = [[`Zoek eerst de <b>ik-vorm</b>. Zeg: ik… <b>${st}</b>.`, tlW(st, '', 'ik')], s === 'ik' ? ['Wie doet het? <b>Ik</b> zelf! Dan ben je al klaar.', tlW(st, '', 'ik')] : s === 'na' ? ['Wie doet het? <b>Jij</b>. Maar jij staat <b>achter</b> het werkwoord. Dan gaat de t weg.', tlW(dtHoofd(st), '', '', 'jij')] : s === 'meer' ? [`Wie doet het? <b>${wie}</b>. Dat zijn er <b>meer</b>. Dan pak je het hele werkwoord.`, tlW(v[0], '', wie)] : [`Wie doet het? <b>${wie}</b>. Eén iemand, en niet ik. Dan komt er een <b>t</b> bij.`, tlW(st, /t$/.test(st) ? '' : 't', achter ? '' : wie, achter ? wie : '')], [`Dus je schrijft <b>${goed}</b>.`, tlW(goed)]];
  const uit = { w: o.w || kies(['zap', 'slijm', 'mek', 'blik']), m: 'blij', ww: v[0], st, wie, srt: s, goedw: goed, antw: goed, waarom, stappen, hint: `Zeg eerst: ik <b>${st}</b>. En kijk dan wie het doet.`, som: s === 'meer' ? `'${v[0]}'` : s === 'ik' || s === 'na' ? `'${st}'` : `(s => s + (s.endsWith('t') ? '' : 't'))('${st}')` };
  if (typ) return { ...uit, t: `Typ het goede woord. Het hele werkwoord is <b>${v[0]}</b>.`, k: 'woord', a: s === 'ik' || s === 'na' ? ({ houd: ['houd', 'hou'], rijd: ['rijd', 'rij'] }[st] || goed) : goed, som: undefined, voor: achter ? '' : wie, na: achter ? `${wie} ${v[2]}?` : `${v[2]}.`, mis: naam };
  let f = [st, st + 't', v[0], /d$/.test(st) ? st.slice(0, -1) + 't' : '', raar].filter((x, i, l) => x && x !== goed && l.indexOf(x) === i); f = shuffle(f); const moet = { ik: st + 't', na: st + 't', hij: st, jij: st, je: st, meer: st + 't' }[s]; f.sort((a, b) => (b === moet || b === raar) - (a === moet || a === raar)); f = f.slice(0, o.op || 2);
  const H = x => achter ? dtHoofd(x) : x;
  return { ...uit, t: 'Welk woord hoort op de streep?', vis: tlK(achter ? `<span class="tl-gat"></span> ${wie} ${v[2]}?` : `${wie} <span class="tl-gat"></span> ${v[2]}.`), k: 'kies', op: shuffle([goed, ...f].map(x => ({ h: `<span class="tl-op">${H(x)}</span>`, v: x, mis: x === goed ? undefined : naam(x) }))), a: goed };
}
const dtS = q => q.st || 'loop', dtWie = q => q.wie || 'Blik';
avMis({
  'dt-ik': { ouder: 'Zet een t achter het werkwoord bij "ik" (ik loopt).', tip: 'Zeg samen drie zinnen die met "ik" beginnen. Hoor je een t? Nooit!', uit: [
    q => ({ w: 'slijm', m: 'denk', t: `Zeg het eens… hardop. "Ik ${dtS(q)}t." Klinkt… vreemd… hè? Ik ben klein en simpel. Bij <b>ik</b> komt er… niks… bij.`, vis: tlW(dtS(q), '', 'ik') }),
    q => ({ w: 'mek', m: 'lach', t: `De <b>t</b> is een staart. Die plak je achter <b>iemand anders</b>. Aan jezelf plak je geen staart. Of wel? Ik heb er al een.`, vis: tlRij(tlW(dtS(q), '', 'ik'), tlW(dtS(q), /t$/.test(dtS(q)) ? '' : 't', 'hij')) }),
    q => ({ w: 'blik', m: 'wijs', t: `Vergelijk: <b>ik loop</b>. Niemand zegt "ik loopt". Dus ook niet: "ik ${dtS(q)}t". Zelfs ik niet, en ik zeg veel.`, vis: tlRij(tlW('loop', '', 'ik'), tlW(dtS(q), '', 'ik')) })] },
  'dt-t': { ouder: 'Vergeet de t bij hij, zij, jij of een naam.', tip: 'Laat haar het woord vervangen door "lopen". Hoor je "loopt"? Dan een t.', uit: [
    q => ({ w: 'zap', m: 'idee', t: `Er doet iemand <b>anders</b> iets: ${dtWie(q)}. Dan komt er een <b>t</b> achter de ik-vorm. Altijd. Ook als je hem niet goed hoort.`, vis: tlW(dtS(q), 't', dtWie(q)) }),
    q => ({ w: 'mek', m: 'snap', t: `Ik heb een truc. Ruil het woord om voor <b>lopen</b>. Je zegt: ${dtWie(q)} loop<b>t</b>. Je hoort een t! Dan moet hij bij dit woord ook.`, vis: tlRij(tlW('loop', 't', dtWie(q)), tlW(dtS(q), 't', dtWie(q))) }),
    q => ({ w: 'slijm', m: 'wijs', t: `Twee… vakjes. In het eerste vakje: de ik-vorm, <b>${dtS(q)}</b>. Het tweede vakje is nog… leeg. En ${dtWie(q)} is niet "ik". Dus… vul maar.`, vis: tlW(dtS(q), '?', dtWie(q)) })] },
  'dt-d': { ouder: 'Schrijft wat ze hoort (hij wort) en vergeet de d van de ik-vorm.', tip: 'Zoek het hele werkwoord: worden. Je hoort de d. Dus die blijft staan.', uit: [
    q => ({ w: 'zap', m: 'denk', t: `Je schrijft wat je <b>hoort</b>. Slim, maar hier foppen je oren je. Zeg het hele werkwoord: <b>${q.ww || 'worden'}</b>. Hoor je de <b>d</b>? Die moet blijven!`, vis: tlRij(tlW(q.ww || 'worden'), tlW(q.st || 'word', '', 'ik')) }),
    q => ({ w: 'slijm', m: 'wijs', t: `Eerst… de ik-vorm: <b>${q.st || 'word'}</b>. Die laat je… heel. Pas daarna kijk je of er nog een t bij moet.`, vis: tlW(q.st || 'word', '?') }),
    q => ({ w: 'blik', m: 'schrik', t: `Zonder de d werd ik een <b>wort</b>eltje! Dat wil je me toch niet nog een keer aandoen? De ik-vorm is <b>${q.st || 'word'}</b>. Met een d!`, vis: avRij(tlEm('🥕', 'Blik, zonder d'), tlEm('🥫', 'Blik, mét d')) })] },
  'dt-meer': { ouder: 'Gebruikt het hele werkwoord bij één persoon.', tip: 'Vraag: "Is het er één, of zijn het er meer?"', uit: [
    q => ({ w: 'zap', m: 'denk', t: `<b>${q.ww || 'lopen'}</b> gebruik je als het er <b>meer</b> zijn: wij ${q.ww || 'lopen'}. Tel eens: hoeveel zijn het er nu?`, vis: avRij(tlEm('🐔', 'eentje'), tlEm('🐔🐔🐔', 'meer')) }),
    q => ({ w: 'mek', m: 'lach', t: `"Ik ${q.ww || 'lopen'} naar huis." Zo praat mijn opa met zijn mond vol. Bij één iemand haal je <b>en</b> eraf.`, vis: tlRij(tlW(q.ww || 'lopen', '', 'wij'), tlW(dtS(q), '', 'ik')) }),
    q => ({ w: 'slijm', m: 'wijs', t: `Begin… bij de ik-vorm: ik <b>${dtS(q)}</b>. Van daaruit kun je… verder. Het hele werkwoord is voor… een groepje.`, vis: tlW(dtS(q), '', 'ik') })] },
  'dt-een': { ouder: 'Gebruikt de vorm voor één persoon als het er meer zijn.', tip: 'Wijs aan: wie doen het? Meer dan één? Dan het hele werkwoord.', uit: [
    q => ({ w: 'zap', m: 'idee', t: `Kijk wie het doet: <b>${q.wie || 'de kippen'}</b>. Dat zijn er meer! Dan gebruik je het hele werkwoord.`, vis: tlW(q.ww || 'lopen', '', q.wie || 'de kippen') }),
    () => ({ w: 'mek', m: 'lach', t: 'Eén kip loopt. Twee kippen lopen. Drie kippen lopen ook. En duizend kippen? Dan loop <b>ik</b>. Heel hard.', vis: avRij(tlEm('🐔', 'loopt'), tlEm('🐔🐔', 'lopen')) }),
    q => ({ w: 'blik', m: 'denk', t: `Probeer het met <b>wij</b>. "Wij ${q.ww || 'lopen'}." Past dat? Dan is het goed.`, vis: tlW(q.ww || 'lopen', '', 'wij') })] },
  'dt-tt': { ouder: 'Schrijft twee t\'s aan het eind (hij zitt).', tip: 'Aan het eind van een woord staan in het Nederlands nooit twee dezelfde letters.', uit: [
    q => ({ w: 'zap', m: 'denk', t: `De ik-vorm is <b>${/t$/.test(q.st || '') ? q.st : 'zit'}</b>. Daar staat al een t aan het eind. Nog eentje erbij? Vol is vol!`, vis: tlW(/t$/.test(q.st || '') ? q.st : 'zit') }),
    () => ({ w: 'mek', m: 'lach', t: 'Twee t\'s op één stoeltje, dat past niet. Eén valt eraf. Boem. Au, zegt de t.', vis: avRij(tlEm('🪑', 'plek voor één')) }),
    () => ({ w: 'slijm', m: 'wijs', t: 'Een woord eindigt… nooit… op twee dezelfde letters. Kijk maar: zi<b>t</b>, ka<b>t</b>, po<b>t</b>. Altijd… eentje.', vis: tlRij(tlW('zit', '', 'ik'), tlW('zit', '', 'hij')) })] },
  'dt-stam': { ouder: 'Vindt de ik-vorm nog lastig (leven wordt ik leef).', tip: 'Zeg de zin eerst met "ik" en luister naar de laatste letter.', uit: [
    q => ({ w: 'zap', m: 'denk', t: `Eerst de ik-vorm. Zeg: ik… <b>${dtS(q)}</b>. Schrijf precies wat je dan hoort. Aan het eind staat nooit een v of een z.`, vis: tlRij(tlW('leef', '', 'ik'), tlW('lees', '', 'ik')) }),
    q => ({ w: 'slijm', m: 'wijs', t: `Proef het woord… <b>${dtS(q)}</b>. Mmm. Daar begin je mee. Pas daarna denk je aan de… t.`, vis: tlW(dtS(q), '', 'ik') }),
    () => ({ w: 'mek', m: 'idee', t: 'De <b>v</b> en de <b>z</b> zijn bang voor de rand. Aan het eind van een woord veranderen ze snel in <b>f</b> en <b>s</b>. Leven, ik lee<b>f</b>. Lezen, ik lee<b>s</b>.', vis: tlRij(tlW('leef', '', 'ik'), tlW('leef', 't', 'hij')) })] },
  'dt-jij': { ouder: 'Schrijft een t als "jij" achter het werkwoord staat (loopt jij).', tip: 'Zeg de vraag hardop met lopen: "Loop jij?" Je hoort geen t.', uit: [
    q => ({ w: 'zap', m: 'idee', t: 'Kijk waar <b>jij</b> staat. Erachter! Dan rent de t weg. Zeg maar: "Loop jij mee?" Niet: "Loopt jij mee?"', vis: tlRij(tlW('Loop', '', '', 'jij?'), tlW(dtHoofd(dtS(q)), '', '', 'jij?')) }),
    () => ({ w: 'mek', m: 'lach', t: 'De t is verlegen. Staat het woordje jij <b>voor</b> hem? Prima, dan blijft hij rustig zitten. Staat jij vlak <b>achter</b> hem? Weg is de t. Hij zit nu onder mijn hoed.', vis: tlRij(tlW('loop', 't', 'jij'), tlW('Loop', '', '', 'jij?')) }),
    q => ({ w: 'blik', m: 'wijs', t: `Draai de zin om. Eerst: "Jij ${dtS(q)}${/t$/.test(dtS(q)) ? '' : 't'}." En nu de vraag: "${dtHoofd(dtS(q))} jij?" Bij het omdraaien valt de t eraf. Net als mijn deksel.`, vis: tlW(dtHoofd(dtS(q)), '', '', 'jij?') })] },
  'dt-je': { ouder: 'Denkt dat "je broer" hetzelfde is als "jij".', tip: 'Vraag: "Kun je er jouw van maken?" Dan doet iemand anders het, dus een t.', uit: [
    q => ({ w: 'zap', m: 'denk', t: `Valkuil! Wie doet het? Niet jij, maar <b>${/^je /.test(q.wie || '') ? q.wie : 'je broer'}</b>. Dat is een <b>hij</b> of een <b>zij</b>. Dan blijft de t gewoon staan.`, vis: tlRij(tlW('Loop', 't', '', 'hij?'), tlW('Loop', 't', '', 'je broer?')) }),
    () => ({ w: 'slijm', m: 'wijs', t: 'Kun je van <b>je</b>… <b>jouw</b> maken? Jouw broer… ja, dat kan. Dan is het van jou, maar jij… doet het niet.', vis: tlRij(tlW('je broer'), tlW('jouw broer')) }),
    () => ({ w: 'mek', m: 'lach', t: 'De t rent alleen weg voor <b>jij</b>. Niet voor je broer. Niet voor je kat. Voor je kat zou ik ook blijven staan. Doodstil.', vis: avRij(tlEm('🐈', 'je kat')) })] }
});

/* ---------- dt1: de ik-vorm en de t ---------- */
const DTH1 = {
  id: 'dt1', titel: 'Het Doe-bord', ico: '🪄', kan: 'weten wanneer er een t achter een werkwoord komt', decor: 'toren', prijs: 'doebord', prijsnaam: 'Het Doe-bord',
  async verhaal(a) {
    a.figuren(['blik', 'trots'], ['mek', 'wow']);
    await a.zeg('blik', 'trots', 'Kijk eens wat ik op zolder vond! Het <b>Doe-bord</b>. Wat je erop schrijft, dat <b>gebeurt</b>!', { geluid: 'tover' });
    await a.zeg('blik', 'zeker', 'Let op. Ik schrijf: <b>Ik vlieg.</b>', { toon: tlK('Ik vlieg.') });
    await a.zeg('blik', 'schrik', '<b>KLONK!</b> Au. Dat was het plafond.', { schud: 1, geluid: 'boing', toon: tlEm('💥', 'Blik, in het plafond') });
    await a.zeg('mek', 'feral', 'Ik ook! Ik ook! Schrijf <b>mij</b> op! Ik wil naar de keuken vliegen!');
    await a.zeg('blik', 'denk', 'Goed dan. <b>Mek vlieg.</b> Klaar. Nu moet jij opstijgen.', { toon: tlK('Mek vlieg.') });
    await a.zeg('knal', 'schrik', 'HELP! Mijn <b>snor</b> vliegt weg! Harrie! Kom terug! Harrie, niet uit het raam!', { schud: 1, geluid: 'boing' });
    await a.zeg('mek', 'war', 'Het bord snapt niet <b>wie</b> er moet vliegen! Nu pakt het zomaar iemand. Of iets. Er mist een klein dingetje.');
    await a.zeg('zap', 'zeker', 'Een heel klein dingetje. Eén letter. Kom, we redden Harrie. Jij hebt de stempel.');
  },
  async ontdek(a) {
    const r = [{ wie: 'Ik', st: 'vlieg', na: 'weg.', t: 0, vis: '🧒', nee: ['zap', 'oeps', 'Pfff… "Ik vliegt"? Het bord hoest. Tik de t maar weer weg.'] }, { wie: 'Mek', st: 'vlieg', na: 'weg.', t: 1, vis: '🐐', ja: ['mek', 'feral', 'WIEEE! Ik vlieg! Waar is de rem?'] }, { wie: 'Harrie', st: 'kom', na: 'terug.', t: 1, vis: '🥸', ja: ['knal', 'blij', 'Harrie! Je bent terug! En je ruikt naar wolk.'] }];
    await a.doe('stempel', { rijen: r, live: 1, wie: 'zap', vraag: 'Stempel de <b>t</b> achter een werkwoord. Kijk wat het bord doet. Er kan niks stuk. Bijna niks.', goed: u => stGoed(r)(u) ? true : u.rij[0] ? ['zap', 'denk', 'Bij <b>ik</b> hoest het bord nog steeds. Haal daar de t weg.'] : ['zap', 'denk', 'Er zit er nog eentje op de grond. Wie heeft nog geen t?'] });
    await a.kies('zap', 'denk', 'Bij wie wilde het bord <b>geen</b> t?', [['bij ik', true, ['mek', 'snap', 'Ik krijg niks. Alle anderen krijgen een t. Zielig voor ik!']], ['bij Mek', false, ['mek', 'oeps', 'Ik vloog juist mét een t. Kijk, daar is mijn afdruk in het plafond.']], ['bij Harrie', false, ['knal', 'lach', 'Harrie kwam juist terug dóór de t!']]]);
    const r2 = [{ wie: 'Ik', st: 'slaap', na: 'in een pan.', t: 0, vis: '🧒' }, { wie: 'Zap', st: 'dans', na: 'op het dak.', t: 1, vis: '⚡' }, { wie: 'De koning', st: 'kook', na: 'soep.', t: 1, vis: '🤴' }, { wie: 'Jij', st: 'lach', na: 'om alles.', t: 1, vis: '🫵' }];
    await a.doe('stempel', { rijen: r2, wie: 'mek', vraag: 'En nu zonder hulp van het bord. Wie krijgt een t?', goed: u => stGoed(r2)(u) ? true : u.rij[0] ? ['mek', 'denk', '"Ik slaapt"? Dat zegt alleen mijn opa als hij al slaapt.'] : !u.rij[3] ? ['mek', 'denk', 'Zeg eens: "Jij lach om alles." Mist daar niet iets?'] : ['mek', 'denk', 'Lees elke zin hardop. Bij eentje hoor je dat er iets mist.'] });
  },
  async kijk(a) {
    a.figuren(['slijm', 'wijs']);
    await a.zeg('slijm', 'blij', 'Hallo… ik ben juf Slijm. Ik doe alles… langzaam. Daarom zie ik… <b>alles</b>. Kijk maar mee.');
    await a.zeg('slijm', 'denk', 'Ik wil schrijven: "Mek … op de tafel." Met het werkwoord <b>lopen</b>. Eerst zeg ik het met <b>ik</b>. Ik… loop. Dat heet de <b>ik-vorm</b>.', { toon: tlW('loop', '', 'ik') });
    await a.zeg('slijm', 'denk', 'Dan vraag ik: <b>wie</b> doet het? Ben ik het zelf? Nee… het is Mek. Hij staat met zijn hoeven in de boter.', { toon: tlW('loop', '?', 'Mek') });
    await a.zeg('slijm', 'idee', 'Iemand anders. Dan komt er een <b>t</b> bij. Waarom? Dan weet iedereen… dat ik het <b>niet</b> ben. Mek loop<b>t</b>.', { toon: tlW('loop', 't', 'Mek') });
    await a.zeg('slijm', 'wijs', 'En als het er <b>meer</b> zijn? Wij, of twee geiten? Dan neem ik het hele werkwoord: <b>lopen</b>.', { toon: tlRij(tlW('loop', '', 'ik'), tlW('loop', 't', 'Mek'), tlW('lopen', '', 'wij')) });
    await a.kies('slijm', 'denk', 'Waar begin je… altijd mee?', [['met de ik-vorm', true, ['slijm', 'hart', 'Mmm. Dat smaakt naar… goed onthouden.']], ['met de t', false, ['slijm', 'denk', 'De t komt als laatste. Hij wacht… netjes in de rij.']], ['met gokken', false, ['blik', 'oeps', 'Dat doe ik. Ik hing net in het plafond.']]]);
  },
  async samen(a) {
    await a.vraag(dtVraag(DTG[0], 'hij', 0, { wie2: 'Blik', w: 'zap' })); await a.vraag(dtVraag(DTG[6], 'ik', 0, { w: 'mek' })); await a.vraag(dtVraag(DTG[3], 'hij', 1, { wie2: 'Tio Koko', w: 'zap' }));
    await a.zeg('knal', 'feral', 'Harrie is weer helemaal gewend! Hij heeft wel een vogelnestje meegenomen. Met een ei.');
  },
  gen(n) {
    if (n === 1) return dtVraag(kies(DTG), kies(['ik', 'hij', 'hij']), 0);
    if (n === 2) return dtVraag(kies(DTG), kies(['ik', 'hij', 'jij', 'meer']), 0, { op: 3 });
    if (n === 3) return Math.random() < .5 ? dtVraag(kies([...DTL, ...DTT]), kies(['hij', 'hij', 'ik', 'jij']), 0, { op: 3 }) : dtVraag(kies(DTG), kies(['ik', 'hij', 'meer']), 1);
    return dtVraag(kies([...DTL, ...DTT, ...DTG.slice(0, 4)]), kies(['hij', 'hij', 'jij', 'ik', 'meer']), 1);
  },
  leguit: () => [
    { f: 'Ik weet het zeker: achter elk werkwoord hoort een t. Ik loopt, ik slaapt, ik eett. Zo chic!', vis: tlW('loop', 't', 'ik'), kies: [['Bij <b>ik</b> komt er geen t. Ik loop.', true, 'O! Dus als ik over mezelf praat, blijft het kaal. Net als mijn grote teen.'], ['Er moeten twee t\'s achter.', false, 'Ik looptt. Ik looptttt. Nu struikel ik over mijn eigen t\'s.'], ['Een t mag alleen op dinsdag.', false, 'Het is geen dinsdag. Dus nu mag ik niet praten?']] },
    { f: 'Dus: hij <b>loop</b>. Ook zonder t. Dat is eerlijk.', vis: tlW('loop', '', 'hij'), kies: [['Hij is iemand anders. Dan komt er een t bij: hij loopt.', true, 'Aha! De t wijst naar iemand anders. Als een vinger!'], ['Klopt. Eerlijk is eerlijk.', false, 'Zeg het dan hardop: "Hij loop." Hmm. Nu klink ik als een baby-sok.'], ['Dan moet het hij lopen zijn.', false, 'Hij lopen? Is hij dan met z\'n tweeën in één broek?']] },
    { f: 'Vat het nog één keer samen. Voor in mijn teen.', zin: 'Ik begin met de [] . Doet iemand anders het? Dan komt er een [] bij.', stukjes: ['ik-vorm', 't'], extra: ['punt', 'sok'], ja: 'Ik-vorm, en dan een t voor een ander. Ik weet het zeker. En het klopt!' }],
  async slot(a) { a.figuren(['mek', 'feral'], ['blik', 'oeps']); await a.zeg('mek', 'feral', 'Ik heb nog één zin geschreven. "De koelkast lachT."', { toon: tlK('De koelkast lacht.') }); await a.zeg('blik', 'schrik', 'Mek… waarom? Nu durf ik geen melk meer te pakken. Hij <b>giechelt</b>.', { geluid: 'hik' }); }
};

/* ---------- dt2: de stille d ---------- */
const DTH2 = {
  id: 'dt2', titel: 'Blik wordt een wortel', ico: '🥕', kan: 'weten wanneer je word en wanneer je wordt schrijft', decor: 'toren', prijs: 'wortel', prijsnaam: 'De wortel van Blik',
  async verhaal(a) {
    a.figuren(['blik', 'trots']);
    await a.zeg('blik', 'trots', 'Vandaag schrijf ik mijn mooiste zin op het Doe-bord. <b>Blik wordt koning.</b>', { toon: tlK('Blik wordt koning.') });
    await a.zeg('gum', 'lach', 'Hihihi. Wat een lelijke <b>d</b>. Die hoor je niet eens. <i>Gum, gum, gum.</i>', { geluid: 'pfff', toon: tlK('Blik wor<s>d</s>t koning.') });
    await a.zeg('blik', 'war', 'Ik voel iets. Word ik al koning? Waarom is mijn kroon… groen? En waarom heb ik… blaadjes?', { toon: tlK('Blik wort koning.') });
    await a.zeg('mek', 'feral', 'WORT… WORTEL! Hij is een <b>wortel</b>! Blik! Je ruikt heerlijk!', { schud: 1, geluid: 'boing', toon: tlEm('🥕', 'Koning Blik de Eerste') });
    await a.zeg('blik', 'schrik', 'NIET BIJTEN! MEK! DAT IS MIJN ELLEBOOG!', { geluid: 'hap' });
    await a.zeg('gum', 'trots', 'Je <b>hoort</b> hem niet, dus hij mag weg. Dat is toch logisch? Hihihi!');
    await a.zeg('zap', 'zeker', 'Mooi niet. Er zit een d in, ook als je hem niet hoort. Ik weet hoe je hem vindt. Snel, vóór Mek trek krijgt.');
  },
  async ontdek(a) {
    await a.kies('zap', 'idee', 'Eerst een oortest. Zeg hardop: <b>ik word</b>. En dan: <b>hij wordt</b>. Hoor je verschil?', [['Nee, precies hetzelfde', true, ['zap', 'lach', 'Klopt! Je oren kunnen dit niet. Niemands oren. Dus gebruiken we een truc.']], ['Ja, een beetje', null, ['zap', 'lach', 'Je mond weet het stiekem. Maar je oren horen beide keren keer <b>wort</b>. Daarom gebruiken we een truc.']]]);
    await a.doe('sorteer', { wie: 'mek', vraag: 'De <b>loop-truc</b>. Ruil het woord om voor lopen. Past er <b>loop</b> of <b>loopt</b>?', bakken: [{ h: 'loop', v: 0 }, { h: 'loopt', v: 1 }], vast: 1, items: [{ h: 'Ik … ziek.', v: 0, ja: ['mek', 'snap', 'Ik loop. Zonder t. Dus ook: ik <b>word</b>.'] }, { h: 'Blik … boos.', v: 1, ja: ['mek', 'feral', 'Blik loopt. Mét t! Dus: Blik <b>wordt</b>.'] }, { h: 'De soep … koud.', v: 1, ja: ['mek', 'wow', 'De soep loopt! Weg! Nee wacht, dat is de truc. De soep <b>wordt</b>.'] }, { h: 'Ik … een held.', v: 0, ja: ['mek', 'trots', 'Ik loop. Dus: ik <b>word</b> een held. Dat vond ik altijd al.'] }], mis: ['mek', 'denk', 'Zeg de zin eens hardop met <b>loop</b> en dan met <b>loopt</b>. Eentje klinkt gek.'], goed: () => true });
    const r = [{ wie: 'Ik', st: 'word', na: 'groot.', t: 0, vis: '🧒' }, { wie: 'Blik', st: 'word', na: 'weer een ridder.', t: 1, vis: '🥕' }, { wie: 'Zap', st: 'vind', na: 'de d.', t: 1, vis: '⚡' }];
    await a.doe('stempel', { rijen: r, wie: 'zap', vraag: 'Kijk, de d staat er weer! Wie krijgt er nu ook nog een <b>t</b> achter?', goed: u => stGoed(r)(u) ? true : ['zap', 'denk', 'Doe de loop-truc. <b>Ik loop</b>, <b>Blik loopt</b>, <b>Zap loopt</b>. Hoor je waar een t zit?'] });
    a.figuren(['blik', 'blij'], ['mek', 'oeps']); await a.zeg('blik', 'blij', 'Ik heb mijn blik terug! Er mist wel een hapje uit mijn elleboog. Ik kijk niemand aan. Mek.');
  },
  async kijk(a) {
    await a.zeg('slijm', 'blij', 'Het woord is <b>worden</b>. Ik wil schrijven: "De kikker … een prins." Ik ga… rustig zitten.', { toon: tlK('De kikker <span class="tl-gat"></span> een prins.') });
    await a.zeg('slijm', 'denk', 'Eerst het hele werkwoord: wor<b>d</b>en. Daar <b>hoor</b> ik de d. Hebbes. Die laat ik… nooit meer los.', { toon: tlW('worden') });
    await a.zeg('slijm', 'denk', 'Nu de ik-vorm: ik <b>word</b>. Met de d. Want die zat erin.', { toon: tlW('word', '', 'ik') });
    await a.zeg('slijm', 'idee', 'Wie doet het? De kikker. Loop-truc: de kikker loop<b>t</b>. Ik hoor een t. Dus die komt er… bij.', { toon: tlRij(tlW('loop', 't', 'de kikker'), tlW('word', 't', 'de kikker')) });
    await a.zeg('slijm', 'trots', 'Word + t. Eerst de d van word<b>en</b>, dan de t van de ander. Samen: <b>dt</b>. Geen toverij. Gewoon… twee letters met elk een eigen baan.', { toon: tlW('word', 't', 'de kikker') });
    await a.kies('slijm', 'denk', 'Waarom staat er… een d in <b>hij wordt</b>?', [['omdat de ik-vorm word is', true, ['slijm', 'hart', 'Precies. De d hoort bij het woord zelf.']], ['omdat je hem hoort', false, ['slijm', 'denk', 'Je hoort juist… een t. De d is stil. Net als ik.']], ['omdat dt mooier staat', false, ['mek', 'lach', 'Ik schrijf mijn naam voortaan Mekdt. Chic.']]]);
  },
  async samen(a) {
    await a.vraag(dtVraag(DTD[0], 'hij', 0, { wie2: 'Mijn oom', w: 'zap' })); await a.vraag(dtVraag(DTD[1], 'ik', 0, { w: 'blik' })); await a.vraag(dtVraag(DTD[1], 'hij', 1, { wie2: 'De draak', w: 'zap' }));
    await a.zeg('gum', 'boos', 'Die letters zijn van MIJ! O nee. Ik word weer kleiner. Ik wor<b>d</b>… zie je nou, nu zeg ik het zelf ook goed!', { geluid: 'pfff' });
  },
  gen(n) {
    if (n === 1) return dtVraag(kies(DTD.slice(0, 5)), kies(['ik', 'hij']), 0);
    if (n === 2) return dtVraag(kies(DTD), kies(['ik', 'hij', 'jij', 'meer']), 0, { op: 3 });
    if (n === 3) return dtVraag(kies(DTD), kies(['ik', 'hij', 'jij']), Math.random() < .6);
    return dtVraag(kies([...DTD, ...DTD, ...DTT, ...DTL]), kies(['ik', 'hij', 'hij', 'jij', 'meer']), 1);
  },
  leguit: () => [
    { f: 'Ik weet het zeker. Je schrijft: hij <b>wort</b>. Want dat hoor je. Oren liegen niet!', vis: tlW('wort', '', 'hij'), kies: [['De ik-vorm is word. Die d blijft staan. Dus: hij wordt.', true, 'De d is er dus wél, maar hij is stil. Een spookletter! Hoi, spook-d!'], ['Klopt, je schrijft wat je hoort.', false, 'Dan word ik zo een wortel. Mek kijkt al naar mij. MEK KIJKT AL.'], ['Je schrijft: hij word.', false, 'Zeg het met lopen: "hij loop". Hmm, er mist nog iets aan het eind.']] },
    { f: 'Oké. Dan schrijf ik voor de zekerheid altijd dt. Ik <b>wordt</b> een held!', vis: tlW('word', 't', 'ik'), kies: [['Bij ik geen t. Je zegt ook niet: ik loopt. Dus: ik word.', true, 'Ik loop, ik word. De loop-truc! Ik ga hem in mijn hiel borduren.'], ['Goed idee, altijd dt!', false, 'Ik loopdt naar huisdt. Nu klink ik alsof ik verkouden ben.'], ['Bij ik schrijf je wort.', false, 'Ik wort? Ik wortel? NEE. Daar trap ik niet meer in.']] },
    { f: 'Nog één keer voor mijn moeder, de maillot.', zin: 'Ik ruil het woord om voor [] . Hoor ik loopt? Dan komt er een [] achter.', stukjes: ['lopen', 't'], extra: ['slapen', 'd'], ja: 'De loop-truc! Mijn moeder heeft twee benen, dus zij loopt dubbel zo goed.' }],
  async slot(a) { a.figuren(['blik', 'cool'], ['mek', 'denk']); await a.zeg('blik', 'cool', 'Vanaf nu ben ik nooit meer een groente.'); await a.zeg('mek', 'feral', 'Jammer. Ik had al dressing.', { geluid: 'hap' }); }
};

/* ---------- dt3: jij erachter ---------- */
const DTH3 = {
  id: 'dt3', titel: 'De verlegen t', ico: '🙈', kan: 'weten wat er met de t gebeurt als jij achter het werkwoord staat', decor: 'nacht', prijs: 'verlegent', prijsnaam: 'De verlegen t',
  async verhaal(a) {
    a.figuren(['sok', 'zeker'], ['zap', 'blij']);
    await a.zeg('sok', 'zeker', 'Ik ga een vraaggesprek doen. Voor de Sokkenkrant. Eerste vraag, Zap: <b>Loopt jij</b> graag?', { toon: tlK('Loopt jij graag?') });
    await a.zeg('zap', 'war', 'Loopt… jij? Het kriebelt in mijn oren. En trouwens: ik rol. Kijk. Wielen.');
    await a.zeg('sok', 'zeker', 'Het is juist goed! Kijk: "Jij loop<b>t</b>." Met een t. Dat heb ik geleerd. Dus "Loop<b>t</b> jij" ook. Ik weet het zeker.');
    await a.zeg('mek', 'schrik', 'Eh, jongens? Er zit een piepklein <b>lettertje</b> onder mijn hoed. Het trilt.', { geluid: 'hik', toon: tlEm('🎩', 'er beweegt iets') });
    await a.zeg('mek', 'hart', 'Het is de t. Hij is <b>verlegen</b>. Hij fluistert: "Is dat woordje <b>jij</b> al weg?"', { toon: tlW('', 't') });
    await a.zeg('zap', 'idee', 'Aha! Dus daarom! Als <b>jij</b> achter hem komt staan, dan rent hij weg. Kom, we gaan kijken hoe dat werkt.');
  },
  async ontdek(a) {
    const r = [{ wie: 'Jij', st: 'loop', na: 'hard.', t: 1, vis: '👉', ja: ['mek', 'blij', 'Jij staat ervóór. De t ziet hem niet. Hij blijft rustig zitten.'] }, { wie: '', st: 'Loop', na: 'jij hard?', t: 0, vis: '👈', nee: ['mek', 'schrik', 'IEEP! Jij staat er vlak achter! De t springt terug onder mijn hoed!'] }, { wie: 'Jij', st: 'word', na: 'nat.', t: 1, vis: '👉', ja: ['mek', 'blij', 'Mooi. De t zit goed.'] }, { wie: '', st: 'Word', na: 'jij nat?', t: 0, vis: '👈', nee: ['mek', 'schrik', 'IEEP! Weg is hij weer. Mijn hoed kriebelt.'] }];
    await a.doe('stempel', { rijen: r, live: 1, wie: 'mek', vraag: 'Probeer de t overal eens. Waar blijft hij zitten? En waar <b>vlucht</b> hij?', goed: u => stGoed(r)(u) ? true : u.rij[1] || u.rij[3] ? ['mek', 'oeps', 'Er zit nog een bibberende t vlak voor jij. Tik hem weg, arm ding.'] : ['mek', 'denk', 'Er is nog een zin waar de t wél durft. Eentje waar jij <b>vooraan</b> staat.'] });
    await a.kies('zap', 'denk', 'Wanneer gaat de t weg?', [['als jij achter het werkwoord staat', true, ['zap', 'feral', 'Ja! Loop jij? Word jij? Vind jij? Allemaal zonder t.']], ['als het een lang woord is', false, ['zap', 'denk', '"Jij antwoordt." Lang woord, en toch een t. Daar ligt het niet aan.']], ['als het regent', false, ['mek', 'lach', 'Hij heeft een heel klein parapluutje. Dus nee.']]]);
    await a.kies('sok', 'zeker', 'Dan schrijf ik ook: <b>Loop</b> hij? Want hij staat er ook achter!', [['Nee. Alleen bij jij (en je).', true, ['mek', 'lach', 'De t is alleen verlegen voor <b>jij</b>. Van hij is hij niet bang. "Loop<b>t</b> hij?"']], ['Ja, dat klopt', false, ['zap', 'denk', 'Zeg het hardop: "Loop hij mee?" Dat klinkt niet. Het is: "Loop<b>t</b> hij mee?"']]]);
  },
  async kijk(a) {
    await a.zeg('slijm', 'blij', 'Ik schrijf een vraag aan jou: "… jij dit leuk?" Met het werkwoord <b>vinden</b>.', { toon: tlK('<span class="tl-gat"></span> jij dit leuk?') });
    await a.zeg('slijm', 'denk', 'Stap één, zoals altijd: de ik-vorm. Ik… <b>vind</b>.', { toon: tlW('vind', '', 'ik') });
    await a.zeg('slijm', 'denk', 'Stap twee: wie doet het? <b>Jij</b>. Dus… een t? Wacht. Ik kijk eerst… <b>waar</b> jij staat.', { toon: tlW('Vind', '?', '', 'jij') });
    await a.zeg('slijm', 'idee', 'Jij staat <b>achter</b> het werkwoord. Dan gaat de t weg. "Vind jij dit leuk?" De loop-truc zegt het ook: "Loop jij?"', { toon: tlRij(tlW('Loop', '', '', 'jij'), tlW('Vind', '', '', 'jij')) });
    await a.zeg('slijm', 'wijs', 'Nu een… valkuil. "… je broer dit leuk?" Kijk goed. Wie doet het? Niet jij, maar <b>je broer</b>. Dat is een hij. Dan blijft de t staan: Vind<b>t</b> je broer.', { toon: tlRij(tlW('Vind', '', '', 'jij?'), tlW('Vind', 't', '', 'je broer?')) });
    await a.kies('slijm', 'denk', 'Welke is… goed?', [['Word jij boos?', true, ['slijm', 'hart', 'Nee hoor… ik word nooit boos. Dat duurt mij te lang.']], ['Wordt jij boos?', false, ['mek', 'schrik', 'IEEP! Mijn hoed! De t is weer binnen!']], ['Wort jij boos?', false, ['blik', 'schrik', 'NIET DAT WOORD. Ik voel mijn blaadjes weer groeien.']]]);
  },
  async samen(a) {
    await a.vraag(dtVraag(DTG[0], 'na', 0, { w: 'zap' })); await a.vraag(dtVraag(DTD[0], 'na', 0, { w: 'mek' })); await a.vraag(dtVraag(DTD[2], 'hij', 1, { wie2: 'Je opa', w: 'zap' }));
    await a.zeg('mek', 'hart', 'De t durft weer uit mijn hoed. Hij heeft er wel een gordijntje opgehangen.');
  },
  gen(n) {
    if (n === 1) return dtVraag(kies(DTG), kies(['jij', 'na']), 0);
    if (n === 2) return dtVraag(kies([...DTG, ...DTD]), kies(['jij', 'na', 'na', 'hij']), 0, { op: 3 });
    if (n === 3) return dtVraag(kies(DTD), kies(['na', 'je', 'hij', 'ik']), Math.random() < .4, { op: 3 });
    return dtVraag(kies([...DTD, ...DTD, ...DTL]), kies(['na', 'je', 'jij', 'hij', 'ik']), 1);
  },
  leguit: () => [
    { f: 'Het is "jij wordt". Dus het is ook "wordt jij". Dezelfde woorden, alleen andersom. Ik weet het zeker!', vis: tlRij(tlW('word', 't', 'jij'), tlW('Word', 't', '', 'jij')), kies: [['Als jij erachter staat, gaat de t weg. Word jij?', true, 'O! Dus omdraaien laat de t eraf vallen. Net als muntjes uit een broekzak.'], ['Ja, andersom blijft alles hetzelfde.', false, 'Dan is "sok in schoen" hetzelfde als "schoen in sok". Au. AU. Past niet.'], ['Je moet dan twee t\'s schrijven.', false, 'Wordtt jij? Nu zijn er twee letters verlegen. Ze zitten allebei in mij.']] },
    { f: 'En "Vind je zus dit eng?" Ook zonder t, want er staat <b>je</b>!', vis: tlK('Vind… je zus dit eng?'), kies: [['Je zus doet het, niet jij. Dat is een zij. Dus: vindt je zus.', true, 'Wacht. "Je zus" is "jouw zus"! Dat is iemand anders. Dan durft de t!'], ['Klopt, bij je nooit een t.', false, 'Ik vroeg het aan jouw zus. Zij zei: "Pardon, ik ben jij niet."'], ['Je zus zijn er meer, dus vinden.', false, 'Heeft ze zich dan gesplitst? Brrr. Dít vind ik eng.']] },
    { f: 'Nu ik, helemaal zelf. Bijna.', zin: 'Staat het woordje jij [] het werkwoord? Dan gaat de [] weg.', stukjes: ['achter', 't'], extra: ['voor', 'd'], ja: 'Achter? Dan weg. Ik schrijf het in de Sokkenkrant. Voorpagina!' }],
  async slot(a) { a.figuren(['sok', 'trots'], ['zap', 'lach']); await a.zeg('sok', 'zeker', 'Laatste vraag voor de krant: <b>Vind jij mij slim?</b>', { toon: tlK('Vind jij mij slim?') }); await a.zeg('zap', 'hart', 'Zonder t, helemaal goed. Dus ja, Sok. Behoorlijk slim.'); }
};
avontuur('taal/dt', { titel: 'Het Doe-bord', ico: '🪄', gids: 'slijm', intro: 'Wat je op dit bord schrijft, gebeurt echt. Eén verkeerde letter en Blik is een wortel.', h: [DTH1, DTH2, DTH3] });

/* =====================================================================
   4. EEN OF TWEE LETTERS
   ===================================================================== */
const DUL = [['boom', '🌳'], ['raam', '🪟'], ['been', '🦵'], ['maan', '🌙'], ['vuur', '🔥'], ['boot', '⛵'], ['haan', '🐓'], ['peer', '🍐'], ['muur', '🧱'], ['school', '🏫'], ['beer', '🐻'], ['schaap', '🐑'], ['brood', '🍞'], ['oor', '👂'], ['taart', '', 1]].filter(x => !x[2]);
const DUK = [['bal', '⚽'], ['kat', '🐈'], ['bus', '🚌'], ['vis', '🐟'], ['jas', '🧥'], ['sok', '🧦'], ['kip', '🐔'], ['pan', '🍳'], ['bed', '🛏️'], ['ster', '⭐'], ['brug', '🌉'], ['pet', '🧢'], ['bril', '👓'], ['krab', '🦀']];
const DUWL = ['loop', 'slaap', 'praat', 'maak', 'eet', 'speel', 'droom', 'kook'], DUWK = ['zwem', 'bak', 'zit', 'klop', 'ren', 'val', 'was', 'stop'];
/** Alles over een woord: { b: boom, goed: bomen, l: lange klank?, s: [bo, men], fl: boomen, fd: bommen, ... } */
function duW(b) {
  const [, , v, , c] = b.match(/^([^aeiou]*)(([aeiou])\3?)([^aeiou])$/);
  const lang = v.length === 2, e = v[0], dub = v[0] === 'i' ? 'ie' : e + e, goed = lang ? b.replace(v, e) + 'en' : b + c + 'en';
  const vr = b.slice(0, b.length - v.length - 1);
  return { b, l: lang, e, c, goed, s: lang ? [vr + e, c + 'en'] : [b, c + 'en'], fl: vr + dub + c + 'en', fd: vr + e + c + c + 'en', fe: vr + e + c + 'en' };
}
const duSom = w => w.l ? `'${w.b}'.replace(/([aeiou])\\1/, '$1') + 'en'` : `'${w.b}' + '${w.b}'.slice(-1) + 'en'`;
const duMis = w => g0 => { const g = String(g0).toLowerCase().trim(); return g === w.fl ? 'du-klinker' : w.l && g === w.fd ? 'du-dubbel' : !w.l && g === w.fe ? 'du-een' : /en$/.test(g) ? 'du-hak' : 'du-en'; };
const duUit = w => w.l ? `Hak maar: <b>${w.s.join('-')}</b>. De ${w.e} staat aan het eind van een stukje. Dan is één ${w.e} genoeg.` : `Hak maar: <b>${w.s.join('-')}</b>. Je hoort een korte ${w.e}. Die moet een <b>${w.c}</b> achter zich houden, dus schrijf je er twee.`;
const duStap = w => [[`Zeg het langzaam en hak: <b>${w.s.join('… ')}</b>.`, tlHak(...w.s)], w.l ? [`Luister naar het eerste stukje: <b>${w.s[0]}</b>. Je hoort een lange ${w.e}${w.e}. Hij staat aan de rand, dus één ${w.e} is genoeg.`, tlHak(...w.s, 'lange klank')] : [`Luister naar het eerste stukje: <b>${w.s[0]}</b>. Je hoort een korte ${w.e}. De deur zit dicht met een <b>${w.c}</b>. Het tweede stukje begint ook met een ${w.c}.`, tlHak(...w.s, 'korte klank')], [`Plak ze aan elkaar: <b>${w.goed}</b>.`, tlW(w.goed)]];
function duVraag(b, e, typ, ww) {
  const w = duW(b), basis = { w: kies(['zap', 'slijm', 'mek', 'blik']), m: 'blij', du: w, waarom: duUit(w), stappen: duStap(w), hint: `Hak het woord in twee stukjes: ${w.s[0]}…`, antw: w.goed, som: duSom(w) };
  const vis = ww ? tlRij(tlW(b, '', 'ik'), tlW('?', '', 'wij')) : avRij(tlEm(e, `één ${b}`), tlEm(`${e}${e}`, 'twee …'));
  if (typ) return { ...basis, som: undefined, t: ww ? `Ik <b>${b}</b>. En wij? Typ het woord.` : `Eén <b>${b}</b>. En twee? Typ het woord.`, vis: ww ? '' : vis, k: 'woord', a: w.goed, voor: ww ? 'wij' : 'twee', mis: duMis(w) };
  const f = [[w.fl, 'du-klinker'], w.l ? [w.fd, 'du-dubbel'] : [w.fe, 'du-een']];
  return avKT(ww ? `Ik ${b}, wij…` : `Eén ${b}, twee…`, w.goed, f, { ...basis, vis });
}
function duHakV(b) { const w = duW(b), g = w.s.join(' – '), l = w.goed.length, a = w.s[0].length, f = [a - 1, a + 1].filter(x => x > 0 && x < l).map(x => [w.goed.slice(0, x) + ' – ' + w.goed.slice(x), 'du-hak']); return avKT(`Hoe hak je <b>${w.goed}</b> in twee stukjes?`, g, f, { w: 'slijm', m: 'denk', du: w, waarom: duUit(w), stappen: duStap(w), hint: 'Zeg het woord hardop en klap erbij.', som: w.l ? `'${w.goed}'.slice(0, -3) + ' – ' + '${w.goed}'.slice(-3)` : `'${w.b}' + ' – ' + '${w.goed}'.slice(${w.b.length})` }); }
function duTerug(b, e) { const w = duW(b), kort = w.l ? b.replace(w.e + w.e, w.e) : w.goed.replace(/en$/, ''); return avKT(`Twee <b>${w.goed}</b>. En hoeveel is dit? Eén…`, b, [[kort === b ? b + w.c : kort, w.l ? 'du-terug' : 'du-eind'], [w.l ? b + 'e' : w.fl.replace(/en$/, ''), 'du-terug']], { w: 'zap', m: 'blij', vis: tlEm(e), du: w, waarom: w.l ? `Je hoort een lange klank en er staat een ${w.c} achter. Dan schrijf je <b>twee</b> klinkers: ${b}.` : `Aan het eind van een woord staat nooit twee keer dezelfde letter: ${b}.`, stappen: [[`Zeg het hardop: <b>${b}</b>. Hoor je een lange of een korte klank?`, tlEm(e)], [w.l ? `Een lange ${w.e}${w.e}. De ${w.c} doet de deur dicht. Dan moet de ${w.e} met z'n tweeën zijn: <b>${b}</b>.` : `Een korte ${w.e}. Dan is één ${w.e} genoeg, en één ${w.c} ook: <b>${b}</b>.`, tlW(b)]], som: `'${b}'` }); }
const duX = q => q.du || duW('boom'), duKx = q => q.du && !q.du.l ? q.du : duW('bal'), duLx = q => q.du && q.du.l ? q.du : duW('boom');
avMis({
  'du-klinker': { ouder: 'Schrijft twee klinkers waar één genoeg is (boomen).', tip: 'Klap het woord samen: bo-men. Hoor je de o aan het eind van een klap? Dan is één o genoeg.', uit: [
    q => { const w = duX(q); return { w: 'slijm', m: 'denk', t: `Hak het… woord. <b>${w.s[0]}</b>… <b>${w.s[1]}</b>. Kijk naar het eerste stukje. Hoeveel ${w.e}'s heb je nodig?`, vis: tlHak(...w.s) }; },
    q => { const w = duX(q); return { w: 'mek', m: 'lach', t: w.l ? `De ${w.e} staat aan de <b>rand</b> van een stukje. Daar kan hij heel hard zijn eigen naam roepen: ${w.e.toUpperCase().repeat(4)}! Hij heeft geen hulp nodig.` : `Dit is een <b>korte</b> klank. Kort is kort. Eén ${w.e}, meer niet.`, vis: tlHak(...w.s, w.l ? 'de deur staat open' : 'de deur is dicht') }; },
    () => ({ w: 'blik', m: 'wijs', t: 'Kijk naar een woord dat je al kent: <b>lo-pen</b>. Niemand schrijft "loopen". Doe deze net zo.', vis: tlHak('lo', 'pen') })] },
  'du-dubbel': { ouder: 'Verdubbelt de medeklinker bij een lange klank (bommen in plaats van bomen).', tip: 'Lees het foute woord hardop. "Twee bommen" is echt iets anders dan twee bomen!', uit: [
    q => { const w = duLx(q); return { w: 'zap', m: 'schrik', t: `Lees eens hardop wat er dan staat: <b>${w.fd}</b>. Hoor je dat? De klank is ineens <b>kort</b>. Dat is niet wat je bedoelt!`, vis: tlHak(w.b.replace(w.e + w.e, w.e), w.s[1]) }; },
    q => { const w = duLx(q); return { w: 'mek', m: 'feral', t: `Twee ${w.c}'s duwen de ${w.e} plat. Splat! Dan kan hij niet meer lang klinken. Haal er eentje weg.`, vis: tlHak(...w.s, 'lekker lang') }; },
    () => ({ w: 'slijm', m: 'wijs', t: 'Onthoud… deze twee. <b>Bomen</b> groeien in het bos. <b>Bommen</b> zeggen boem. Eén m verschil. Ik loop liever tussen… de bomen.', vis: avRij(tlEm('🌳🌳', 'bomen'), tlEm('💣💣', 'bommen')) })] },
  'du-een': { ouder: 'Vergeet de tweede medeklinker bij een korte klank (balen in plaats van ballen).', tip: 'Laat haar het eerste stukje zeggen: bal. En dan len. Twee keer een l.', uit: [
    q => { const w = duKx(q); return { w: 'zap', m: 'denk', t: `Lees eens wat er dan staat: <b>${w.fe}</b>. Nu klinkt de ${w.e} ineens <b>lang</b>. Maar je wilt een korte. Wat moet erbij?`, vis: tlHak(w.fe.slice(0, -3), w.fe.slice(-3)) }; },
    q => { const w = duKx(q); return { w: 'mek', m: 'snap', t: `De korte ${w.e} is een beetje bang. Hij wil de deur <b>dicht</b>. Die deur is de <b>${w.c}</b>. En het volgende stukje wil er óók eentje.`, vis: tlHak(...w.s, 'de deur is dicht') }; },
    q => { const w = duKx(q); return { w: 'slijm', m: 'wijs', t: `Klap… mee. <b>${w.s[0]}</b>. Klap. <b>${w.s[1]}</b>. Klap. Hoor je de ${w.c} aan het eind van de eerste klap? En aan het begin van de tweede? Dat zijn er… twee.`, vis: tlHak(...w.s) }; }] },
  'du-hak': { ouder: 'Vindt het lastig om een woord in klankstukken te verdelen.', tip: 'Klap samen woorden: je naam, je straat, alles in de keuken. Eén klap per stukje.', uit: [
    q => { const w = duX(q); return { w: 'slijm', m: 'denk', t: 'Doe je hand onder je… kin. Zeg het woord. Elke keer dat je kin zakt, is er een nieuw stukje.', vis: tlHak(...w.s) }; },
    q => { const w = duX(q); return { w: 'zap', m: 'idee', t: `Klap in je handen: <b>${w.s[0]}</b> (klap) <b>${w.s[1]}</b> (klap). Hak waar de tweede klap begint.`, vis: tlHak(...w.s) }; },
    () => ({ w: 'mek', m: 'lach', t: 'Ik hak ook altijd. Koekjes. De regel is: elk stukje moet een <b>klinker</b> hebben. En het tweede stukje begint graag met een gewone letter.', vis: tlHak('koek', 'jes') })] },
  'du-en': { ouder: 'Vergeet de uitgang -en.', tip: 'Vraag: "En hoe zeg je het als het er twee zijn?"', uit: [
    q => ({ w: 'zap', m: 'denk', t: `Het zijn er <b>meer</b>. Dan hoor je <b>en</b> aan het eind. ${duX(q).b}… en dan?`, vis: tlW(duX(q).s[0], '…') }), q => ({ w: 'mek', m: 'lach', t: 'Eén koekje: jammer. Twee koekjes: beter. Zeg het woord alsof er een heleboel zijn!', vis: tlHak(...duX(q).s) }), q => ({ w: 'slijm', m: 'wijs', t: `Twee stukjes… het eerste is <b>${duX(q).s[0]}</b>. Nu jij het tweede.`, vis: tlHak(duX(q).s[0], '…') })] },
  'du-terug': { ouder: 'Vergeet de tweede klinker als het weer om één gaat (bom in plaats van boom).', tip: 'Lees samen hardop wat er staat. Klopt de klank?', uit: [
    q => { const w = duX(q); return { w: 'zap', m: 'denk', t: `Lees hardop wat je koos. Klinkt dat als het plaatje? Je zoekt een ${w.l ? 'lange' : 'korte'} klank.`, vis: q.vis || '' }; },
    q => { const w = duX(q); return { w: 'mek', m: 'lach', t: w.l ? `Er staat nu een <b>${w.c}</b> achter. De deur is dicht! Dan heeft de ${w.e} een vriendje nodig om lang te klinken.` : `De klank is kort. Dan heeft de ${w.e} geen vriendje nodig.`, vis: avRij(tlW('bom'), tlW('boom')) }; },
    () => ({ w: 'blik', m: 'wijs', t: 'Een <b>bom</b> zegt boem. Een <b>boom</b> zegt niks. Eén o of twee o\'s: dat scheelt een ontploffing.', vis: avRij(tlEm('💣', 'bom'), tlEm('🌳', 'boom')) })] },
  'du-eind': { ouder: 'Schrijft twee dezelfde letters aan het eind van een woord (ball).', tip: 'Een Nederlands woord eindigt nooit op twee dezelfde medeklinkers.', uit: [
    () => ({ w: 'slijm', m: 'wijs', t: 'Aan het eind… van een woord… staat nooit twee keer dezelfde letter. Kat, bal, vis. Rustig… en netjes.', vis: tlRij(tlW('kat'), tlW('bal')) }), () => ({ w: 'zap', m: 'denk', t: 'De tweede letter was er alleen voor het <b>volgende</b> stukje. Bal-<b>l</b>en. Is er geen tweede stukje? Dan is hij niet nodig.', vis: tlHak('bal', 'len') }), () => ({ w: 'mek', m: 'lach', t: 'Eén deur is dicht. Twee deuren achter elkaar? Dan kom ik mijn huis niet meer in.', vis: tlEm('🚪', 'één is genoeg') })] }
});

const DUH1 = {
  id: 'du1', titel: 'De letterwinkel', ico: '🌳', kan: 'snappen waarom je bomen met één o schrijft', decor: 'bos', prijs: 'letterbijl', prijsnaam: 'De letterbijl',
  async verhaal(a) {
    a.figuren(['mek', 'schrik'], ['knip', 'wijs']);
    await a.zeg('knip', 'wijs', 'Welkom in mijn letterwinkel! Elke letter kost één koekje. Wat wil je op je bord?');
    await a.zeg('mek', 'trots', 'Ik heb een bos! Er moet een bord bij: <b>PAS OP: BOOMEN</b>. Want ik liep er zes keer tegenaan.', { toon: tlK('PAS OP: BOOMEN') });
    await a.zeg('knip', 'denk', 'B, O, O, M, E, N. Zes koekjes.');
    await a.zeg('mek', 'schrik', 'Ik heb er maar <b>vijf</b>! En aan eentje heb ik gelikt!', { geluid: 'hap' });
    await a.zeg('slijm', 'denk', 'Mek… lief kind. Je koopt een letter… te veel. Dat hoeft… niet.');
    await a.zeg('mek', 'war', 'Te veel? Maar één b<b>oo</b>m heeft twee o\'s! Dan hebben twee bomen er toch minstens drie?');
    await a.zeg('knip', 'lach', 'Ik verkoop ze graag, hoor. Knip-knip. Maar ik ben een eerlijke krab. Pak de <b>letterbijl</b> eens.');
  },
  async ontdek(a) {
    const hk = (woord, i, e) => a.doe('hak', { woord, wie: 'knip', m: 'wijs', vraag: `Hak <b>${woord}</b> in twee stukjes. Zeg het hardop. Waar begint de tweede klap? ${e}`, goed: u => u.i === i ? true : ['knip', 'denk', `Dan staat er: <b>${woord.slice(0, u.i)}</b>… <b>${woord.slice(u.i)}</b>. Zeg dat eens hardop. Klopt dat ritme?`] });
    await hk('bomen', 2, '🌳'); await a.zeg('knip', 'blij', '<b>Bo</b>. En dan <b>men</b>. Zie je waar de o staat?', { toon: tlHak('bo', 'men', 'de o staat aan de rand') });
    await hk('ramen', 2, '🪟');
    await a.zeg('mek', 'wow', 'De <b>a</b> staat ook aan de rand! Er zit niks achter! Hij kan zo naar buiten!', { toon: tlHak('ra', 'men', 'de a staat aan de rand') });
    await a.doe('sorteer', { wie: 'slijm', vraag: 'Luister naar het <b>eerste</b> stukje. Klinkt het lang… of kort?', bakken: [{ h: 'lange klank', v: 1 }, { h: 'korte klank', v: 0 }], vast: 1, items: [{ h: 'bo', v: 1, ja: ['mek', 'feral', 'BOOOOO! Lang!'] }, { h: 'bom', v: 0, ja: ['mek', 'schrik', 'Bom. Kort. Boem. Ook kort.'] }, { h: 'ma', v: 1, ja: ['slijm', 'hart', 'Maaaa. Zoals in ma-nen.'] }, { h: 'man', v: 0, ja: ['slijm', 'blij', 'Man. De n doet de deur dicht.'] }], mis: ['slijm', 'denk', 'Zeg het hardop. Kun je de klank… uitrekken? Dan is hij lang.'], goed: () => true });
  },
  async kijk(a) {
    await a.zeg('slijm', 'blij', 'Eén <b>haan</b>. Nu komen er… twee. Hoe schrijf ik dat?', { toon: avRij(tlEm('🐓', 'één haan'), tlEm('🐓🐓', 'twee …')) });
    await a.zeg('slijm', 'denk', 'Ik zeg het langzaam. Dat kan ik… goed. <b>Ha</b>… <b>nen</b>. Ik hak.', { toon: tlHak('ha', 'nen') });
    await a.zeg('slijm', 'denk', 'Het eerste stukje is <b>ha</b>. De a staat aan de rand. Er staat niks achter hem. De deur is… <b>open</b>.', { toon: tlHak('ha', 'nen', 'de deur is open') });
    await a.zeg('slijm', 'idee', 'Als de deur open is, klinkt een klinker vanzelf <b>lang</b>. Haaaa. Dan heb ik maar… één a nodig. Hanen.', { toon: tlW('hanen') });
    await a.zeg('slijm', 'wijs', 'En bij één haan? Daar staat een <b>n</b> achter. De deur is dicht. Dan moeten ze met z\'n tweeën duwen: h<b>aa</b>n.', { toon: tlRij(tlW('haan'), tlW('ha', '', '', '- nen')) });
    await a.kies('slijm', 'denk', 'Waarom heeft <b>hanen</b> maar… één a?', [['de a staat aan de rand van een stukje', true, ['mek', 'snap', 'Dan roept hij vanzelf hard. AAAA! Net als ik bij de tandarts.']], ['de andere a was op', false, ['knip', 'lach', 'Ik heb er nog driehonderd. In de aanbieding.']], ['hanen zijn klein', false, ['slijm', 'lach', 'Reuzen heeft ook… geen twee u\'s. Daar ligt het niet aan.']]]);
  },
  async samen(a) {
    await a.vraag(duVraag('boom', '🌳')); await a.vraag(duHakV('peer')); await a.vraag(duVraag('maan', '🌙', 1));
    await a.zeg('mek', 'feral', 'PAS OP: BOMEN. Vijf letters, vijf koekjes! Eén gelikt. Verkocht!', { toon: tlK('PAS OP: BOMEN') });
    await a.zeg('mek', 'oeps', '<b>BONK.</b> Ik liep tegen het bord.', { schud: 1, geluid: 'boing' });
  },
  gen(n) {
    const [b, e] = kies(DUL);
    if (n === 1) return duVraag(b, e);
    if (n === 2) return Math.random() < .4 ? duHakV(kies(Math.random() < .7 ? DUL : DUK)[0]) : Math.random() < .5 ? duVraag(kies(DUWL), '', 0, 1) : duVraag(b, e);
    if (n === 3) return Math.random() < .5 ? duVraag(b, e, 1) : Math.random() < .5 ? duTerug(b, e) : duVraag(...kies(DUK));
    return Math.random() < .5 ? duVraag(kies(DUWL), '', 1, 1) : duVraag(b, e, 1);
  },
  leguit: () => [
    { f: 'Eén boom heeft twee o\'s. Dus twee bomen hebben er <b>vier</b>. Booooomen! Ik weet het zeker.', vis: tlW('boooomen'), kies: [['Hak het: bo-men. De o staat aan de rand, dus één is genoeg.', true, 'Bo. Men. De o staat bij de open deur! Dan hoort iedereen hem al.'], ['Nee, het zijn er drie.', false, 'Booomen. Dat klinkt als een koe die in een put valt.'], ['Ja! En in een bos wel honderd.', false, 'Dan is het woord langer dan het bos. Ik ben verdwaald. In een woord.']] },
    { f: 'Dan schrijf ik voortaan overal één o. Eén <b>bom</b>. Lekker zuinig.', vis: tlW('bom', '', 'één'), kies: [['Bij één boom staat er een m achter. De deur is dicht. Dan schrijf je twee o\'s.', true, 'Deur open: één. Deur dicht: twee. Dat past precies in mijn hiel!'], ['Prima, lekker zuinig.', false, 'Er staat nu een BOM in de tuin. Iedereen rent. Ik ren ook. Zonder been.'], ['Dan moet je bome schrijven.', false, 'Bome. Dat is wat mijn oma zegt als ze haar gebit kwijt is.']] },
    { f: 'Schrijf jij het op? Mijn handschrift is niet zo best. Ik heb geen hand.', zin: 'Ik [] het woord in stukjes. Staat de klinker aan de [] ? Dan schrijf ik er maar één.', stukjes: ['hak', 'rand'], extra: ['eet', 'taart'], ja: 'Hakken en naar de rand kijken. Voorzichtig. Ik kan er zo afvallen.' }],
  async slot(a) { a.figuren(['knip', 'blij'], ['mek', 'denk']); await a.zeg('knip', 'oeps', 'Nu verkoop ik dus minder letters. Hm. Had ik dit wel moeten vertellen?'); await a.zeg('mek', 'feral', 'Ik wil nog een bord! PAS OP: BORD.', { toon: tlK('PAS OP: BORD') }); }
};
const DUH2 = {
  id: 'du2', titel: 'De bange korte klank', ico: '⚽', kan: 'weten wanneer je de medeklinker dubbel schrijft', decor: 'markt', prijs: 'deurklink', prijsnaam: 'De dubbele deur',
  async verhaal(a) {
    a.figuren(['blik', 'trots'], ['koko', 'blij']);
    await a.zeg('blik', 'trots', 'Ik heb een briefje geschreven aan Tio Koko. "Koop voor mij <b>twee balen</b>." Voor de voetbalwedstrijd!', { toon: tlK('Koop voor mij twee balen.') });
    await a.zeg('koko', 'blij', 'Hier zijn ze, dushi! <b>Twee balen</b> stro! Ik heb ze helemaal van het strand gesleept!', { schud: 1, geluid: 'donder', toon: tlEm('🌾🌾', 'twee balen stro') });
    await a.zeg('blik', 'schrik', 'Stro? Ik wilde <b>ballen</b>! Ronde! Van die stuiterdingen!', { toon: avRij(tlEm('🌾', 'een baal'), tlEm('⚽', 'een bal')) });
    await a.zeg('mek', 'lach', 'Ik heb al een schop tegen de baal gegeven. Hij stuitert niet. Hij smaakt wel lekker.', { geluid: 'hap' });
    await a.zeg('koko', 'lach', 'Er stond <b>balen</b>. Met één l. Ik kook, ik lees, ik breng. Klaar!');
    await a.zeg('zap', 'zeker', 'Eén lettertje te weinig, en je hebt een boerderij. Dit fixen we. Waar is de letterbijl?');
  },
  async ontdek(a) {
    const hk = (woord, i, v) => a.doe('hak', { woord, wie: 'zap', vraag: v, goed: u => u.i === i ? true : ['zap', 'denk', `<b>${woord.slice(0, u.i)}</b>… <b>${woord.slice(u.i)}</b>? Klap het eens. Waar valt de tweede klap?`] });
    await hk('balen', 2, 'Hak eerst wat Blik schreef: <b>balen</b>.'); await a.zeg('zap', 'denk', '<b>Ba</b>-len. De a staat aan de rand. De deur is open. Dus hij klinkt <b>lang</b>: baaaa-len. Stro dus.', { toon: tlHak('ba', 'len', 'lange klank') });
    await hk('ballen', 3, 'En nu wat hij <b>bedoelde</b>: <b>ballen</b>.'); await a.zeg('zap', 'idee', '<b>Bal</b>-len. Zie je dat? De ene l doet de deur <b>dicht</b>. De andere l begint het nieuwe stukje.', { toon: tlHak('bal', 'len', 'korte klank') });
    await a.kies('mek', 'denk', 'Dus waarom staan er twee l\'en?', [['één voor elk stukje', true, ['mek', 'snap', 'Bal wil een l. En len wil een l. Eerlijk delen!']], ['omdat een bal rond is', false, ['mek', 'lach', 'Een pannenkoek is ook rond. Die heeft geen l. Ik heb gekeken. En toen gegeten.']], ['omdat het er veel zijn', false, ['zap', 'denk', '"Bomen" zijn er ook veel. Daar staat maar één m.']]]);
    await a.doe('sorteer', { wie: 'zap', vraag: 'Zeg het woord. Is de eerste klank <b>lang</b> (deur open) of <b>kort</b> (deur dicht)?', bakken: [{ h: 'deur open', v: 1 }, { h: 'deur dicht', v: 0 }], vast: 1, items: [{ h: 'katten 🐈', v: 0 }, { h: 'boten ⛵', v: 1 }, { h: 'sokken 🧦', v: 0, ja: ['sok', 'trots', 'Dat ben ik! Kort maar krachtig.'] }, { h: 'peren 🍐', v: 1 }], mis: ['zap', 'denk', 'Rek het uit. Kun je er lang op zingen? Dan staat de deur open.'], goed: () => true });
  },
  async kijk(a) {
    await a.zeg('slijm', 'blij', 'Eén <b>kip</b>. Twee… kippen. Hoeveel p\'s zijn dat?', { toon: avRij(tlEm('🐔', 'één kip'), tlEm('🐔🐔', 'twee …')) });
    await a.zeg('slijm', 'denk', 'Ik luister eerst. Kip. Een <b>korte</b> i. Ik kan hem niet uitrekken. Ki-i-i-p. Nee. Dat is… een deurbel.', { toon: tlW('kip') });
    await a.zeg('slijm', 'denk', 'Een korte klank is een beetje bang. Hij wil dat de deur <b>dicht</b> is. Dus het eerste stukje is ki<b>p</b>, mét p.', { toon: tlHak('kip', '…', 'de deur is dicht') });
    await a.zeg('slijm', 'idee', 'Het tweede stukje hoor ik ook met een p: <b>pen</b>. Kip… pen. Twee stukjes, twee p\'s. <b>Kippen</b>.', { toon: tlHak('kip', 'pen', 'de deur is dicht') });
    await a.zeg('slijm', 'wijs', 'Wat als ik er maar één schrijf? Ki-pen. Dan valt de deur open. En de kippen… lopen weg.', { toon: tlHak('ki', 'pen', 'de deur staat open!') });
    await a.kies('slijm', 'denk', 'Hoe schrijf je er… twee van: <b>jas</b>?', [['jassen', true, ['slijm', 'hart', 'Jas-sen. Korte klank, twee s\'en. Mmm.']], ['jasen', false, ['knip', 'schrik', 'Ja-sen? Lange a? Zo kan ik ze niet verkopen!']], ['jaassen', false, ['slijm', 'denk', 'Eén a is genoeg. De klank is… kort.']]]);
  },
  async samen(a) {
    await a.vraag(duVraag('bal', '⚽')); await a.vraag(duVraag('sok', '🧦')); await a.vraag(duVraag('vis', '🐟', 1));
    await a.zeg('koko', 'feral', 'Dushi! Hier zijn je <b>ballen</b>! Gehaktballen! Tweehonderd!', { geluid: 'boing', toon: tlEm('🧆🧆🧆', 'ballen') }); await a.zeg('blik', 'schrik', 'Ik geef het op. We spelen gewoon met Mek zijn baal.');
  },
  gen(n) {
    const [b, e] = kies(Math.random() < .6 ? DUK : DUL), ww = kies(Math.random() < .6 ? DUWK : DUWL);
    if (n === 1) return duVraag(...kies(Math.random() < .75 ? DUK : DUL));
    if (n === 2) return Math.random() < .3 ? duHakV(b) : Math.random() < .5 ? duVraag(ww, '', 0, 1) : duVraag(b, e);
    if (n === 3) return Math.random() < .6 ? duVraag(b, e, 1) : duTerug(b, e);
    return Math.random() < .6 ? duVraag(ww, '', 1, 1) : duVraag(b, e, 1);
  },
  leguit: () => [
    { f: 'Ik zoek mijn broertjes. Ik heb een briefje opgehangen: "Wie heeft mijn <b>soken</b> gezien?"', vis: tlHak('so', 'ken'), kies: [['Je klinkt kort: sok. Dan schrijf je twee k\'s: sokken.', true, 'Sok-ken! Daarom belde er niemand! Ze zochten een sook!'], ['Goed briefje! Hang het hoog.', false, 'Er belde iemand. Die had een "sook" gevonden. Het was een natte eend.'], ['Het moet sooken zijn.', false, 'Sooken? Is dat iets met een zwemband?']] },
    { f: 'Oké. Dan schrijf ik voortaan alles dubbel. <b>Bommen</b> in het bos!', vis: tlHak('bom', 'men'), kies: [['Alleen bij een korte klank. Bo-men klinkt lang, dus één m.', true, 'Kort: dubbel. Lang: niet dubbel. En het bos blijft heel. Fijn voor het bos.'], ['Ja, dubbel is altijd veilig.', false, 'BOEM. Nee. Dit was níét veilig. Mijn teen rookt.'], ['Je moet de o dubbel schrijven.', false, 'Boomen? Dat kost Mek zes koekjes. Hij huilt al.']] },
    { f: 'Zeg het nog één keer, dan stop ik het in mijn gat. Het gat in mijn hiel, bedoel ik.', zin: 'Hoor ik een [] klank? Dan schrijf ik de letter erachter [] keer.', stukjes: ['korte', 'twee'], extra: ['lange', 'nul'], ja: 'Kort is twee keer. Sok-ken. Ik ben eindelijk goed gespeld!' }],
  async slot(a) { a.figuren(['blik', 'trots'], ['mek', 'feral']); await a.zeg('blik', 'trots', 'De wedstrijd gaat door! Ik sta in het doel. Kom maar op met die bal!'); await a.zeg('mek', 'oeps', 'De bal? Die was gehakt. Dat zei niemand tegen mij.', { geluid: 'hap' }); }
};
avontuur('taal/dubbel', { titel: 'De letterwinkel', ico: '🪓', gids: 'slijm', intro: 'Elke letter kost een koekje. Koop er dus geen te veel. En ook niet te weinig, want dan krijg je stro.', h: [DUH1, DUH2] });

/* =====================================================================
   5. ZINNEN BOUWEN
   ===================================================================== */
const ZI3 = [['De draak', 'niest', 'vuur.'], ['Mijn oma', 'breit', 'een trui.'], ['De kip', 'danst', 'op tafel.'], ['Blik', 'poetst', 'zijn helm.'], ['Een spook', 'verstopt', 'de sleutel.'], ['De juf', 'vertelt', 'een grap.'], ['Onze kat', 'slaapt', 'in de wasbak.'], ['De reus', 'eet', 'een boterham.'], ['Tio Koko', 'roert', 'in de soep.'], ['Het konijn', 'verslaat', 'de tovenaar.'], ['De heks', 'zoekt', 'haar bril.'], ['Een slak', 'wint', 'de race.'], ['Opa', 'verft', 'de schutting roze.'], ['De kok', 'struikelt', 'over een wortel.'], ['Mijn zus', 'fluit', 'onder water.'], ['De maan', 'gaapt', 'heel lang.'], ['Het monster', 'leent', 'een tandenborstel.'], ['Sok', 'kietelt', 'de grote teen.'], ['De bus', 'stopt', 'bij het kasteel.'], ['Een ridder', 'aait', 'de draak.']];
const ZI4 = [['De koning', 'zoekt', 'elke ochtend', 'zijn kroon.'], ['Zap', 'racet', 'zonder remmen', 'naar school.'], ['Mijn buurman', 'praat', 'heel vaak', 'met zijn planten.'], ['Het spook', 'oefent', 'elke nacht', 'nieuwe geluiden.'], ['De draak', 'blaast', 'voorzichtig', 'de kaarsjes uit.'], ['Blik', 'valt', 'altijd', 'van de trap.'], ['De bakker', 'verkoopt', 'vandaag', 'vierkante taarten.'], ['Een muis', 'draagt', 'stiekem', 'de hele kaas weg.'], ['Mijn tante', 'bakt', 'elke zondag', 'blauwe pannenkoeken.'], ['De hond', 'begraaft', 'stiekem', 'de afstandsbediening.'], ['Een pinguïn', 'glijdt', 'op zijn buik', 'door de gang.'], ['De meester', 'zoekt', 'al een uur', 'zijn eigen bril.'], ['De heks', 'vliegt', 'vandaag', 'met de bus.'], ['Het monster', 'poetst', 'heel netjes', 'al zijn tanden.'], ['De piraat', 'leert', 'eindelijk', 'zwemmen.'], ['Een wolk', 'regent', 'per ongeluk', 'op mijn taart.'], ['De klok', 'loopt', 'alweer', 'vijf minuten achter.'], ['Mijn schoen', 'verdwijnt', 'altijd', 'onder de bank.']];
const ZIV = [['Eet', 'Mek', 'alweer', 'een koekje?'], ['Heeft', 'de draak', 'zijn tanden', 'gepoetst?'], ['Woont', 'er', 'een spook', 'op zolder?'], ['Wil', 'jij', 'met mij', 'op avontuur?'], ['Waarom', 'draagt', 'de koe', 'een hoed?'], ['Wanneer', 'gaan', 'wij', 'naar de maan?'], ['Waar', 'heeft', 'Blik', 'zijn deksel verstopt?'], ['Kan', 'een sok', 'ook', 'niezen?'], ['Heb', 'jij', 'mijn andere sok', 'gezien?'], ['Mag', 'de draak', 'vannacht', 'binnen slapen?'], ['Hoe', 'past', 'een reus', 'in een bus?'], ['Wie', 'heeft', 'de laatste pannenkoek', 'opgegeten?'], ['Slaapt', 'een vleermuis', 'echt', 'ondersteboven?'], ['Waarom', 'zingt', 'de koelkast', 'zo hard?'], ['Kunnen', 'vissen', 'ook', 'dorst krijgen?'], ['Wanneer', 'landt', 'het ruimteschip', 'op het schoolplein?'], ['Waar', 'woont', 'de heks', 'in de zomer?'], ['Moet', 'de koning', 'vandaag', 'zelf afwassen?']];
const ZIA = [['Morgen', 'vliegt', 'Mek', 'naar de maan.'], ['In het bos', 'woont', 'een verlegen reus', 'met zijn kat.'], ['Gisteren', 'at', 'de draak', 'drie pannen soep.'], ['Blik huilt,', 'omdat', 'zijn deksel', 'klemt.'], ['Zap lacht,', 'omdat', 'Mek', 'in de vijver viel.'], ['Elke avond', 'telt', 'de tovenaar', 'zijn sterren.'], ['Onder het bed', 'slaapt', 'een heel klein monster', 'met een knuffel.'], ['Wij blijven binnen,', 'omdat', 'het buiten', 'kikkers regent.'], ['Vanavond', 'kookt', 'opa', 'spaghetti met sprinkels.'], ['Op het dak', 'zit', 'een boze kip', 'met een zonnebril.'], ['Vorige week', 'verloor', 'de ridder', 'zijn linkerschoen.'], ['In de soep', 'zwemt', 'een kleine eend', 'met een snorkel.'], ['De juf lacht,', 'omdat', 'haar stoel', 'een scheetgeluid maakt.'], ['De heks moppert,', 'omdat', 'haar bezem', 'kapot is.'], ['Ik fluister,', 'omdat', 'het monster', 'nog slaapt.'], ['Straks', 'gaat', 'de tovenaar', 'naar de kapper.'], ['Achter de deur', 'wacht', 'een enorme taart', 'op ons.'], ['Om middernacht', 'dansen', 'de schoenen', 'in de gang.']];
const ziItems = z => z.map((h, i) => ({ h, v: i }));
function ziVraag(z, soort) {
  const juist = z.map((_, i) => i).join(), hele = z.join(' ');
  return { t: soort === 'vraag' ? 'Bouw de <b>vraag</b>. Tik de stukken in de goede volgorde.' : 'Bouw de zin. Tik de stukken in de goede volgorde.', w: kies(['slijm', 'zap', 'mek']), m: 'blij', k: 'doe', ding: 'volgorde', o: { items: ziItems(z), zin: 1 }, goed: u => u.rij.join() === juist, zn: z, srt: soort, antw: hele, hint: 'Zoek eerst het stuk met de <b>hoofdletter</b>. En dan het stuk met de punt.', waarom: '',
    mis: u => { const r = (u && u.rij) || []; return r[0] !== 0 || r[r.length - 1] !== z.length - 1 ? 'zi-rand' : soort === 'vraag' ? 'zi-vraag' : soort === 'omdat' ? 'zi-omdat' : 'zi-doe'; },
    stappen: [[`Waar begint de zin? Bij de hoofdletter: <b>${z[0]}</b>`, tlK(z[0] + ' …')], [`Wat komt daarna? <b>${z[1]}</b>`, tlK(z.slice(0, 2).join(' ') + ' …')], [`En de rest erachter: <b>${hele}</b>`, tlK(hele)]] };
}
const ziZ = q => q.zn || ZI3[0];
avMis({
  'zi-rand': { ouder: 'Let nog niet op de hoofdletter en de punt bij het bouwen van een zin.', tip: 'Wijs in een boek de hoofdletter en de punt aan: daartussen woont één zin.', uit: [
    q => ({ w: 'zap', m: 'idee', t: `Twee stukken verklappen zelf waar ze horen! De <b>hoofdletter</b> begint: "${ziZ(q)[0]}". De <b>punt</b> of het vraagteken sluit af.`, vis: tlK(`${ziZ(q)[0]} … ${ziZ(q)[ziZ(q).length - 1]}`) }),
    () => ({ w: 'mek', m: 'lach', t: 'Een zin is een trein. De hoofdletter is de <b>locomotief</b>. De punt is het <b>rode lampje</b> achteraan. Een lampje vooraan? Dan rijd je achteruit!', vis: avRij(tlEm('🚂', 'Hoofdletter'), tlEm('🚃', '…'), tlEm('🔴', 'punt')) }),
    q => ({ w: 'slijm', m: 'wijs', t: 'Lees je zin… hardop. Waar haalt je stem adem? Daar hoort… de punt.', vis: tlK(`… ${ziZ(q)[ziZ(q).length - 1]}`) })] },
  'zi-doe': { ouder: 'Zet het werkwoord nog niet op de tweede plaats.', tip: 'Maak samen gekke zinnen die met "Morgen" beginnen. Het doe-woord komt er direct achter.', uit: [
    q => ({ w: 'slijm', m: 'wijs', t: `Zoek het… <b>doe-woord</b>. Hier is dat <b>${ziZ(q)[1]}</b>. In een gewone zin staat het… op plek <b>twee</b>.`, vis: tlK(`${ziZ(q)[0]} <mark>${ziZ(q)[1]}</mark> …`) }),
    () => ({ w: 'zap', m: 'idee', t: 'Zeg hem hardop. "Morgen Mek vliegt naar de maan." Zo praat een robot. Het doe-woord wil meteen op plek twee.', vis: tlK('Morgen <mark>vliegt</mark> Mek naar de maan.') }),
    () => ({ w: 'mek', m: 'lach', t: 'Plek één mag van alles zijn. Ik, een draak, morgen. Maar plek <b>twee</b> is altijd bezet. Daar zit het doe-woord. Met zijn handdoekje.', vis: avRij(tlEm('1️⃣', 'maakt niet uit'), tlEm('2️⃣', 'doe-woord')) })] },
  'zi-vraag': { ouder: 'Vindt de volgorde in een vraagzin nog lastig.', tip: 'Draai samen gewone zinnen om tot een vraag: "Mek eet." wordt "Eet Mek?"', uit: [
    q => ({ w: 'zap', m: 'idee', t: `Een vraag begint met het doe-woord, of met een vraagwoord en dán het doe-woord. Hier staat vooraan: <b>${ziZ(q)[0]} ${ziZ(q)[1]}</b>…`, vis: tlK(`<mark>${ziZ(q)[0]}</mark> ${ziZ(q)[1]} …`) }),
    () => ({ w: 'mek', m: 'lach', t: 'Ik maak zo een vraag: ik pak een gewone zin en laat twee stukken van plek <b>ruilen</b>. "Mek eet" wordt "Eet Mek". Het antwoord is altijd ja.', vis: tlRij(tlW('Mek eet.'), tlW('Eet Mek?')) }),
    () => ({ w: 'slijm', m: 'wijs', t: 'Zeg het alsof je het… écht wilt weten. Je stem gaat aan het eind… omhoog. Welke volgorde klinkt goed?', vis: tlEm('❓') })] },
  'zi-omdat': { ouder: 'Zet het werkwoord na "omdat" nog niet achteraan.', tip: 'Vraag vaak "Waarom?" en laat haar antwoorden met "omdat…".', uit: [
    () => ({ w: 'slijm', m: 'wijs', t: 'Na <b>omdat</b> is alles… anders. Dan wacht het doe-woord tot het… <b>laatst</b>. Heel geduldig. Ik ben er fan van.', vis: tlK('… omdat zijn deksel <mark>klemt</mark>.') }),
    () => ({ w: 'zap', m: 'denk', t: '"Omdat klemt zijn deksel." Dat klinkt als een kapotte radio. Eerst <b>wie</b>, en pas daarna wat er gebeurt.', vis: tlK('omdat + wie + … + doe-woord') }),
    () => ({ w: 'mek', m: 'lach', t: 'Geef eens antwoord op de vraag: "Waarom huilt Blik?" Precies zoals je het zegt, zo schrijf je het ook.', vis: tlEm('😭🥫', 'waarom?') })] },
  'zi-pv': { ouder: 'Vindt de persoonsvorm (het doe-woord dat verandert) nog lastig.', tip: 'Zet samen een zin in een andere tijd. Het woord dat verandert, is de persoonsvorm.', uit: [
    q => ({ w: 'slijm', m: 'wijs', t: `Doe de <b>tijd-truc</b>. Zet de zin in een andere tijd: ${q.tijd || 'Vandaag danst de koning. Gisteren danste de koning.'} Welk woord… veranderde?`, vis: tlK(q.tijd || 'Vandaag <mark>danst</mark> de koning. Gisteren <mark>danste</mark> de koning.') }),
    q => ({ w: 'zap', m: 'idee', t: 'Of de <b>vraag-truc</b>. Maak er een ja-of-nee-vraag van. Het woord dat dan <b>vooraan</b> springt, dat is hem!', vis: tlK(q.vrg || '<mark>Danst</mark> de koning?') }),
    () => ({ w: 'mek', m: 'lach', t: 'De persoonsvorm is een <b>doe-woord</b>. Kun je het <b>zijn</b>? Kun je het <b>vastpakken</b>? Dan is het hem niet. Een taart is geen persoonsvorm. Helaas.', vis: avRij(tlEm('🍰', 'nee'), tlEm('🏃', 'ja')) })] },
  'zi-ond': { ouder: 'Vindt het onderwerp van de zin nog lastig.', tip: 'Vraag bij een zin: "Wie of wat doet dit?" Het antwoord is het onderwerp.', uit: [
    q => ({ w: 'zap', m: 'idee', t: `Stel de vraag: <b>Wie of wat ${q.pv || 'danst'}?</b> Het antwoord is het onderwerp. Niet meer, niet minder.`, vis: tlK(`Wie of wat <mark>${q.pv || 'danst'}</mark>?`) }),
    () => ({ w: 'blik', m: 'trots', t: 'Het onderwerp is de <b>baas</b> van de zin. Die doet het! Waar of wanneer het gebeurt, dat is niet de baas. Dat is maar versiering.', vis: avRij(tlEm('👑', 'wie doet het?'), tlEm('📍', 'waar?')) }),
    () => ({ w: 'slijm', m: 'wijs', t: 'Het onderwerp staat niet… altijd vooraan. "Morgen vliegt <b>Mek</b>." Morgen vliegt niet. Mek wel.', vis: tlK('Morgen vliegt <mark>Mek</mark>.') })] }
});
const ZIH1 = {
  id: 'zi1', titel: 'De taart eet Blik', ico: '🍰', kan: 'zinnen en vragen in de goede volgorde bouwen', decor: 'keuken', prijs: 'zinnentrein', prijsnaam: 'De zinnentrein',
  async verhaal(a) {
    a.figuren(['blik', 'blij'], ['koko', 'trots']);
    await a.zeg('koko', 'trots', 'Een taart voor jou, Blik! En er staat een <b>zin</b> op. Van slagroom!', { toon: tlK('Blik eet de taart.') });
    await a.zeg('gum', 'lach', 'Hihihi. Wat staan die woorden saai. Ik <b>schud</b> ze even.', { schud: 1, geluid: 'boing', toon: tlK('De taart eet Blik.') });
    await a.zeg('blik', 'schrik', 'Dat zijn dezelfde woorden. Dus er kan niks… waarom krijgt die taart <b>tanden</b>?', { toon: tlEm('🍰👄', 'hap') });
    await a.zeg('blik', 'schrik', 'HIJ HAPT! DE TAART HAPT IN MIJN BEEN!', { schud: 1, geluid: 'hap' });
    await a.zeg('mek', 'wow', 'Dezelfde woorden, andere <b>volgorde</b>. En nu is het toetje boos! Dit is de beste dag van mijn leven.');
    await a.zeg('zap', 'zeker', 'Volgorde is dus alles. Help, we zetten de zin terug. Vóór er alleen nog een deksel over is.');
  },
  async ontdek(a) {
    const wat = { '0,1,2': ['mek', 'lach', 'De hond bijt de worst. Heel gewoon. Zielig voor de worst.'], '2,1,0': ['mek', 'feral', 'De <b>worst</b> bijt de <b>hond</b>! Ren, hond, ren!'] };
    const speel = v => a.doe('volgorde', { zin: 1, items: [{ h: 'de hond', v: 0 }, { h: 'bijt', v: 1 }, { h: 'de worst', v: 2 }], wie: 'mek', vraag: v, goed: u => wat[u.rij.join()] ? true : ['mek', 'war', `"${u.txt}." Ik snap er niks van. Wie bijt nou wie?`] });
    const r = await speel('Bouw maar een zin. Het mag een <b>gekke</b> zijn. Als ik maar snap wie wie bijt!'); await a.zeg(...wat[r.rij.join()], { geluid: 'hap', toon: tlEm(r.rij[0] ? '🌭👉🐕' : '🐕👉🌭') });
    const r2 = await speel('En nu de <b>andere</b> zin, met dezelfde drie stukken!'); await a.zeg(...wat[r2.rij.join()], { geluid: 'boing', toon: tlEm(r2.rij[0] ? '🌭👉🐕' : '🐕👉🌭') });
    await a.kies('zap', 'denk', 'Wat stond bij allebei op dezelfde plek?', [['bijt', true, ['zap', 'feral', 'Ja! Het <b>doe-woord</b>. Dat zat steeds in het midden, op plek twee.']], ['de hond', false, ['zap', 'denk', 'De hond stond de ene keer vooraan en de andere keer achteraan.']], ['de worst', false, ['mek', 'oeps', 'De worst is van plek veranderd. En nu is hij helemaal weg. Sorry.']]]);
    await a.doe('volgorde', { zin: 1, items: ziItems(['Blik', 'eet', 'de taart.']), wie: 'blik', vraag: 'Schiet op! Zet mijn zin terug! Hij zit al bij mijn <b>knie</b>!', goed: u => u.rij.join() === '0,1,2' ? true : ['blik', 'schrik', `"${u.txt}" NEE! Let op de hoofdletter en de punt!`] });
    await a.zeg('blik', 'cool', 'Hap. Slik. Wie eet er nu wie, hè? Lekker met slagroom.', { geluid: 'hap' });
  },
  async kijk(a) {
    await a.zeg('slijm', 'blij', 'Hier liggen vier stukken… door elkaar. Ik word er niet zenuwachtig van. Ik word… nergens zenuwachtig van.', { toon: tlRij(tlW('naar de maan.'), tlW('vliegt'), tlW('Morgen'), tlW('Mek')) });
    await a.zeg('slijm', 'denk', 'Eerst zoek ik de <b>hoofdletter</b>. "Morgen" heeft er een. "Mek" ook… maar dat is een naam. Hmm. Dus die moet ik goed bekijken.', { toon: tlRij(tlW('Morgen'), tlW('Mek')) });
    await a.zeg('slijm', 'denk', 'Dan de <b>punt</b>. "naar de maan<b>.</b>" Dat is de staart. Die gaat… achteraan.', { toon: tlK('… naar de maan.') });
    await a.zeg('slijm', 'idee', 'Nu het <b>doe-woord</b>: vliegt. Dat wil op plek <b>twee</b>. "Morgen vliegt Mek naar de maan." Dat klinkt goed!', { toon: tlK('Morgen <mark>vliegt</mark> Mek naar de maan.') });
    await a.zeg('slijm', 'wijs', 'En "Mek vliegt morgen"? Mag ook! Maar het doe-woord blijft… op plek twee. Altijd. Alleen in een ja-of-nee-<b>vraag</b> gaat hij voorop: "Vliegt Mek?"', { toon: tlRij(tlW('Mek vliegt.'), tlW('Vliegt Mek?')) });
    await a.kies('slijm', 'denk', 'Waar zit het doe-woord… in een gewone zin?', [['op plek twee', true, ['mek', 'lach', 'Met zijn handdoekje. Bezet!']], ['achteraan', false, ['slijm', 'denk', '"Mek naar de maan vliegt." Dat klinkt als een oude… tovenaar.']], ['dat maakt niet uit', false, ['blik', 'schrik', 'ZEG DAT NIET. Mijn knie heeft nog een afdruk van een taart.']]]);
  },
  async samen(a) {
    await a.vraag(ziVraag(ZI3[0])); await a.vraag(ziVraag(ZI4[1])); await a.vraag(ziVraag(ZIV[0], 'vraag'));
    await a.zeg('mek', 'feral', 'Het antwoord is ja. Het antwoord is altijd ja.', { geluid: 'hap' });
  },
  gen: n => n === 1 ? ziVraag(kies(ZI3)) : n === 2 ? ziVraag(kies(ZI4)) : n === 3 ? ziVraag(kies(ZIV), 'vraag') : (z => ziVraag(z, z[1] === 'omdat' ? 'omdat' : ''))(kies(ZIA)),
  leguit: () => [
    { f: 'De volgorde maakt niks uit. "De kat aait Sok." "Sok aait de kat." Precies hetzelfde! Ik weet het zeker.', vis: tlRij(tlW('De kat aait Sok.'), tlW('Sok aait de kat.')), kies: [['Nee. Wie vooraan staat, doet het. Dus er aait iemand anders.', true, 'O! In de ene zin word ik geaaid. En in de andere heb ik haar op mijn hak.'], ['Klopt, dezelfde woorden is dezelfde zin.', false, 'Dan is "de taart eet Blik" ook oké. Vraag dat maar eens aan zijn been.'], ['Een kat kan niet aaien, dus de zin is fout.', false, 'Mijn buurkat aait mij elke dag. Met haar nagels. Au.']] },
    { f: '"Morgen ik ga zwemmen." Mooie zin. Dieper dan het zwembad.', vis: tlK('Morgen ik ga zwemmen.'), kies: [['Het doe-woord moet op plek twee: Morgen ga ik zwemmen.', true, 'Morgen… ga… ik zwemmen! Het doe-woord schoof naar voren. Glijbaan!'], ['De punt moet vooraan.', false, '.Morgen. Nu begint mijn zin met een pukkel.'], ['Er mag geen morgen in een zin.', false, 'Dan kan ik dus alleen nog vandaag zwemmen. Ik ben zo een natte sok.']] },
    { f: 'Vertel het nog eens aan mijn andere teen. Die sliep.', zin: 'De zin begint met een [] . Het doe-woord staat op plek [] .', stukjes: ['hoofdletter', 'twee'], extra: ['punt', 'honderd'], ja: 'Hoofdletter, plek twee, punt! Alle tenen zijn wakker.' }],
  async slot(a) { a.figuren(['koko', 'lach'], ['blik', 'oeps']); await a.zeg('koko', 'lach', 'Volgende keer schrijf ik gewoon "Dushi" op de taart. Eén woord. Kan niks misgaan.'); await a.zeg('blik', 'schrik', 'Hij knipoogde. Die taart <b>knipoogde</b> naar mij.', { geluid: 'hik' }); }
};
/* persoonsvorm en onderwerp: [woorden, index van de persoonsvorm, onderwerp, zin in de andere tijd, ja-nee-vraag] */
const ZIP = [
  [1, 'De koning|danst|in de keuken.', 1, 'De koning', 'De koning <mark>danste</mark> in de keuken.', '<mark>Danst</mark> de koning in de keuken?'],
  [1, 'Mijn zus|bouwt|een hut.', 1, 'Mijn zus', 'Mijn zus <mark>bouwde</mark> een hut.', '<mark>Bouwt</mark> mijn zus een hut?'],
  [1, 'De kat|slaapt|op de piano.', 1, 'De kat', 'De kat <mark>sliep</mark> op de piano.', '<mark>Slaapt</mark> de kat op de piano?'],
  [1, 'Een draak|zoekt|zijn bril.', 1, 'Een draak', 'Een draak <mark>zocht</mark> zijn bril.', '<mark>Zoekt</mark> een draak zijn bril?'],
  [2, 'Morgen|bakt|de juf|een taart.', 1, 'de juf', 'Gisteren <mark>bakte</mark> de juf een taart.', '<mark>Bakt</mark> de juf morgen een taart?'],
  [2, 'Op zolder|woont|een vrolijk spook.', 1, 'een vrolijk spook', 'Op zolder <mark>woonde</mark> een vrolijk spook.', '<mark>Woont</mark> er een vrolijk spook op zolder?'],
  [2, 'Elke nacht|zingt|de maan|een liedje.', 1, 'de maan', 'Elke nacht <mark>zong</mark> de maan een liedje.', '<mark>Zingt</mark> de maan elke nacht een liedje?'],
  [2, 'In de vijver|zwemmen|drie eenden.', 1, 'drie eenden', 'In de vijver <mark>zwommen</mark> drie eenden.', '<mark>Zwemmen</mark> drie eenden in de vijver?'],
  [3, 'De ridder|wil|zijn helm|poetsen.', 1, 'De ridder', 'De ridder <mark>wilde</mark> zijn helm poetsen.', '<mark>Wil</mark> de ridder zijn helm poetsen?'],
  [3, 'Vandaag|heeft|mijn opa|heel hard gelachen.', 1, 'mijn opa', 'Gisteren <mark>had</mark> mijn opa heel hard gelachen.', '<mark>Heeft</mark> mijn opa vandaag hard gelachen?'],
  [3, 'Wij|kunnen|de schat|niet vinden.', 1, 'Wij', 'Wij <mark>konden</mark> de schat niet vinden.', '<mark>Kunnen</mark> wij de schat niet vinden?'],
  [3, 'Straks|gaat|de hele klas|zwemmen.', 1, 'de hele klas', 'Gisteren <mark>ging</mark> de hele klas zwemmen.', '<mark>Gaat</mark> de hele klas straks zwemmen?']];
function ziPv(z, s) {
  const [, zin, i, ond, tijd, vrg] = z, st = zin.split('|'), pv = st[i], b = { w: kies(['slijm', 'zap']), m: 'denk', pv, tijd, vrg, zn: st, som: undefined };
  if (s === 'pv') { const w = zin.split('|').join(' ').split(' '), k = w.indexOf(pv); return { ...b, t: 'Tik de <b>persoonsvorm</b> aan. Dat is het doe-woord dat verandert als je de tijd verandert.', k: 'doe', ding: 'tikstuk', o: { stukken: w }, goed: u => u.i === k, antw: pv, mis: () => 'zi-pv', hint: 'Zet de zin in een andere tijd. Welk woord verandert?', stappen: [['Ik zet de zin in een andere tijd. Kijk welk woord verandert.', tlRij(tlK(w.map(x => x === pv ? `<mark>${x}</mark>` : x).join(' ')), tlK(tijd))], [`Alleen <b>${pv}</b> veranderde. Dat is de persoonsvorm.`, tlW(pv)]] }; }
  const f = st.filter((x, k) => k !== i).map(x => x.replace(/[.]$/, '')).filter(x => x !== ond);
  return avKT(`Wat is het <b>onderwerp</b>? Vraag: wie of wat <b>${pv}</b>?`, ond, [...f.map(x => [x, 'zi-ond']), [pv, 'zi-ond']].slice(0, 3), { ...b, vis: tlK(st.join(' ')), antw: ond, som: `'${ond}'`, waarom: `Wie of wat ${pv}? <b>${dtHoofd(ond)}</b>!`, hint: `Vraag: wie of wat ${pv}?`, stappen: [[`Eerst de persoonsvorm: <b>${pv}</b>.`, tlK(st.map(x => x === pv ? `<mark>${x}</mark>` : x).join(' '))], [`Dan de vraag: wie of wat ${pv}? Het antwoord: <b>${ond}</b>.`, tlW(ond)]] });
}
const ZIH2 = {
  id: 'zi2', titel: 'Wie is hier de baas?', ico: '👑', kan: 'de persoonsvorm en het onderwerp van een zin vinden', decor: 'toren', prijs: 'zinkroon', prijsnaam: 'De zinnenkroon',
  async verhaal(a) {
    a.figuren(['blik', 'boos'], ['sok', 'zeker']);
    await a.zeg('blik', 'zeker', 'Er is een brief van de koningin! "In de tuin verstopte de kabouter mijn kroon." EEN DIEF! Maar wie? Wie heeft het gedaan?', { toon: tlK('In de tuin verstopte de kabouter mijn kroon.') });
    await a.zeg('sok', 'zeker', 'De <b>tuin</b> heeft het gedaan. Die staat vooraan in de zin. Ik weet het zeker. Pak hem!');
    await a.zeg('blik', 'boos', 'TUIN! JE BENT GEARRESTEERD! Handen omhoog! Of… takken!', { schud: 1, geluid: 'trom', toon: tlEm('🌳🚨', 'de tuin zegt niks') });
    await a.zeg('mek', 'lach', 'Hij werkt niet erg mee, die tuin. Hij ritselt alleen maar.');
    await a.zeg('zap', 'denk', 'Een tuin kan niks verstoppen. In elke zin zit een <b>baas</b>. Die doet het. En die staat niet altijd vooraan.');
    await a.zeg('zap', 'zeker', 'We lezen de brief nog eens. Als echte speurders. Eerst: welk woord zegt wat er <b>gebeurt</b>?');
  },
  async ontdek(a) {
    const s = ['In de tuin', 'verstopte', 'de kabouter', 'mijn kroon.'];
    await a.doe('tikstuk', { stukken: s, wie: 'zap', vraag: 'Tik het stukje aan dat zegt wat er <b>gebeurt</b>.', goed: u => u.i === 1 ? true : ['zap', 'denk', u.i === 0 ? 'Dat zegt <b>waar</b> het gebeurde. Wat werd er gedaan?' : u.i === 2 ? 'Dat is een <b>wie</b>. Wat deed hij?' : 'Dat is een <b>ding</b>. Wat gebeurde ermee?'] });
    await a.zeg('zap', 'feral', 'Verstopte! Dat is het doe-woord. In de les heet het de <b>persoonsvorm</b>. Moeilijk woord voor iets simpels.');
    await a.doe('tikstuk', { stukken: s, wie: 'zap', vraag: 'En nu de grote vraag: <b>wie of wat verstopte?</b>', goed: u => u.i === 2 ? true : u.i === 0 ? ['sok', 'zeker', 'Zie je wel, de tuin! …O. Tuinen hebben geen zakken. Probeer een ander.'] : ['zap', 'denk', u.i === 1 ? 'Dat is wat er gebeurt. Wie <b>deed</b> het?' : 'De kroon werd verstopt. Die deed zelf niks.'] });
    await a.zeg('blik', 'oeps', 'De <b>kabouter</b>! Sorry, tuin. Hier is je tak terug.', { toon: tlEm('🧙‍♂️👑', 'de dader') });
    await a.kies('zap', 'denk', 'Hoe vonden we de baas van de zin?', [['we vroegen: wie of wat verstopte?', true, ['zap', 'feral', 'Ja! Die baas heet het <b>onderwerp</b>.']], ['we pakten het eerste woord', false, ['blik', 'oeps', 'Dat deed ik. En nu heb ik ruzie met een struik.']], ['we pakten het langste stuk', false, ['zap', 'denk', 'Dat zou soms per ongeluk goed gaan. Maar er is een vraag die altijd werkt.']]]);
  },
  async kijk(a) {
    await a.zeg('slijm', 'blij', '"Straks bakt de draak een ei." Ik zoek eerst de… persoonsvorm.', { toon: tlK('Straks bakt de draak een ei.') });
    await a.zeg('slijm', 'denk', 'Ik doe de <b>tijd-truc</b>. Van straks maak ik… gisteren. "Gisteren <b>bakte</b> de draak een ei." Welk woord veranderde? Bakt… werd bakte.', { toon: tlRij(tlK('Straks <mark>bakt</mark> de draak een ei.'), tlK('Gisteren <mark>bakte</mark> de draak een ei.')) });
    await a.zeg('slijm', 'idee', 'Alleen de persoonsvorm verandert mee met de tijd. De draak blijft een draak. Het ei… blijft een ei.', { toon: tlW('bakt') });
    await a.zeg('slijm', 'denk', 'Nu de baas. Ik vraag: <b>wie of wat bakt?</b> Straks? Nee, straks heeft geen pan. Het ei? Dat wordt gebakken. <b>De draak!</b>', { toon: tlK('Straks bakt <mark>de draak</mark> een ei.') });
    await a.zeg('slijm', 'wijs', 'Persoonsvorm: tijd-truc. Onderwerp: wie of wat-vraag. Altijd… in die volgorde.', { toon: tlRij(tlW('1. andere tijd'), tlW('2. wie of wat …?')) });
    await a.kies('slijm', 'denk', '"In de soep zwemt een vlieg." Wat is… het onderwerp?', [['een vlieg', true, ['koko', 'schrik', 'IN MIJN SOEP? Eruit! Of betaal!']], ['in de soep', false, ['slijm', 'denk', 'Dat zegt waar. Kan de soep zelf… zwemmen?']], ['zwemt', false, ['slijm', 'denk', 'Dat is de persoonsvorm. Wíé zwemt er?']]]);
  },
  async samen(a) {
    await a.vraag(ziPv(ZIP[0], 'pv')); await a.vraag(ziPv(ZIP[1], 'ond')); await a.vraag(ziPv(ZIP[4], 'ond'));
    await a.zeg('sok', 'zeker', 'Ik ben vandaag ook een onderwerp. "Sok staat hier." Zie je? <b>Ik ben de baas.</b> Eindelijk.');
  },
  gen: n => ziPv(kies(ZIP.filter(z => n === 4 ? z[0] >= 2 : n === 3 ? z[0] >= 2 : z[0] <= n)), n === 1 ? kies(['pv', 'ond']) : Math.random() < .5 ? 'pv' : 'ond'),
  leguit: () => [
    { f: 'Het onderwerp is altijd het <b>eerste</b> woord. "Vanavond eet de reus spinazie." Dus Vanavond is de baas. Hoi, baas Vanavond!', vis: tlK('Vanavond eet de reus spinazie.'), kies: [['Vraag: wie of wat eet? De reus. Die is het onderwerp.', true, 'Vanavond heeft geen mond! De reus wel. Een grote. Met spinazie ertussen.'], ['Klopt, het eerste woord wint altijd.', false, 'Dan heeft Vanavond een heel bord spinazie op. Waar laat hij het?'], ['Het is spinazie, want dat is groen.', false, 'Spinazie eet zichzelf op? Nu durf ik niet meer naar mijn bord te kijken.']] },
    { f: 'En de persoonsvorm? Dat is een persoon. Dus: <b>de reus</b>! Persoon. Vorm. Reus heeft een grote vorm.', vis: tlK('Vanavond eet de reus spinazie.'), kies: [['Zet de zin in een andere tijd. Eet wordt at. Dus eet is de persoonsvorm.', true, 'Eet… at! Het woord veranderde! De reus bleef gewoon een reus!'], ['Ja, een persoon is een persoonsvorm.', false, 'Dan ben ik een sokvorm. En jij een kindvorm. Alles heet nu vorm.'], ['Het is het langste woord.', false, 'Spinazie wint. Alweer. Die spinazie wil té graag.']] },
    { f: 'Goed. Voor in mijn speurboekje.', zin: 'De persoonsvorm vind ik met een andere [] . Het onderwerp vind ik met de vraag [] of wat.', stukjes: ['tijd', 'wie'], extra: ['kleur', 'waar'], ja: 'Speurneus Sok. Sokneus Speur. Ik weet het zeker, en ik kan het bewijzen!' }],
  async slot(a) { a.figuren(['blik', 'oeps'], ['mek', 'lach']); await a.zeg('blik', 'zeker', 'De zaak is gesloten. De kabouter heeft de kroon teruggegeven.'); await a.zeg('mek', 'feral', 'En de tuin krijgt een bosje bloemen. Van zichzelf.', { toon: tlEm('💐🌳') }); }
};
avontuur('taal/zinsdelen', { titel: 'De zinnentrein', ico: '🚂', gids: 'slijm', intro: 'Zet woorden in de verkeerde volgorde, en je toetje bijt terug.', h: [ZIH1, ZIH2] });

/* =====================================================================
   6. LEZEN: verhalen met vragen
   Tekst: { t: titel, e: plaatje, z: [zinnen], q: [[niveau, vraag, goed, [[fout, soort]...], in welke zin staat het bewijs]] }
   ===================================================================== */
const LE1T = [
  { t: 'De kip van de conciërge', e: '🐔', z: ['Op maandag liep er ineens een kip door de gang van de school.', 'Ze heette Truus en ze was van de conciërge, meneer Bol.', 'Haar hok was kapot gewaaid door de storm.', 'Truus stapte klas zes binnen en ging op de computer zitten.', 'De juf wilde haar wegjagen, maar toen legde Truus een ei op het toetsenbord.', 'Op het scherm stond: kkkkkkkkk.', '"Ze leert al schrijven", zei de juf.'],
    q: [[1, 'Van wie was de kip?', 'van meneer Bol', [['van de juf', 'le-woord'], ['van een boer', 'le-raad']], 1], [1, 'Waar legde Truus haar ei?', 'op het toetsenbord', [['in het hok', 'le-woord'], ['op een stoel', 'le-raad']], 4], [2, 'Waarom liep de kip in de school?', 'Haar hok was kapot.', [['Ze wilde leren schrijven.', 'le-woord'], ['Ze had honger.', 'le-raad']], 2], [3, 'Wanneer liep de kip door de gang?', 'op maandag', [['tijdens de storm', 'le-woord'], ['in de gang', 'le-soort']], 0]] },
  { t: 'Een spin is geen insect', e: '🕷️', z: ['Veel mensen denken dat een spin een insect is.', 'Dat klopt niet, want een insect heeft zes poten en een spin heeft er acht.', 'De meeste spinnen maken een web van dunne draad.', 'Die draad is heel sterk en komt uit het achterlijf van de spin.', 'Vliegt er een vlieg in het web? Dan voelt de spin de draden trillen.', 'Zo weet ze precies waar haar eten zit.', 'De meeste spinnen in Nederland zijn niet gevaarlijk voor mensen.'],
    q: [[1, 'Hoeveel poten heeft een spin?', 'acht', [['zes', 'le-woord'], ['tien', 'le-raad']], 1], [2, 'Hoe weet een spin dat er een vlieg in het web zit?', 'De draden trillen.', [['Ze ruikt de vlieg.', 'le-raad'], ['De draad is sterk.', 'le-woord']], 4], [2, 'Waar komt de draad vandaan?', 'uit het achterlijf', [['uit een web', 'le-woord'], ['uit de bek', 'le-raad']], 3], [3, 'Waarom is een spin geen insect?', 'Ze heeft acht poten in plaats van zes.', [['Ze maakt een web.', 'le-woord'], ['Ze kan niet vliegen.', 'le-raad']], 1]] },
  { t: 'De langzaamste race', e: '🐌', z: ['Juf Slijm en meneer Schildpad hielden een wedstrijd.', 'Wie het laatst bij de grote eik was, had gewonnen.', 'Na een uur waren ze allebei nog geen meter verder.', 'Meneer Schildpad deed een dutje en Juf Slijm at een blaadje.', 'Toen begon het te regenen.', 'Slakken zijn dol op regen, dus Juf Slijm ging per ongeluk sneller.', 'Zo kwam ze als eerste aan en had ze verloren.'],
    q: [[1, 'Waar was het eind van de race?', 'bij de grote eik', [['bij het blaadje', 'le-woord'], ['bij de vijver', 'le-raad']], 1], [2, 'Wat deed meneer Schildpad tijdens de race?', 'een dutje', [['een blaadje eten', 'le-woord'], ['een liedje zingen', 'le-raad']], 3], [3, 'Wie had er gewonnen?', 'meneer Schildpad', [['Juf Slijm', 'le-woord'], ['niemand', 'le-raad']], 1], [3, 'Waardoor ging Juf Slijm sneller?', 'door de regen', [['door het dutje', 'le-woord'], ['door de wind', 'le-raad']], 5]] },
  { t: 'Zelf een vulkaan maken', e: '🌋', z: ['Je hebt nodig: een bakje, zand, bakpoeder, azijn en rode limonade.', 'Zet eerst het bakje op een dienblad, anders wordt de tafel vies.', 'Maak daarna een berg van zand om het bakje heen.', 'Doe drie lepels bakpoeder in het bakje.', 'Meng in een beker de azijn met de rode limonade.', 'Giet als laatste de beker leeg in het bakje.', 'Doe snel een stap achteruit, want nu gaat het schuimen!'],
    q: [[1, 'Hoeveel lepels bakpoeder heb je nodig?', 'drie', [['twee', 'le-raad'], ['één beker', 'le-soort']], 3], [2, 'Waarom zet je het bakje op een dienblad?', 'Anders wordt de tafel vies.', [['Dan gaat het schuimen.', 'le-woord'], ['Dan wordt de berg hoger.', 'le-raad']], 1], [3, 'Wat doe je als laatste, vóór je achteruit stapt?', 'De beker leeggieten in het bakje.', [['Een berg van zand maken.', 'le-woord'], ['De azijn en limonade mengen.', 'le-woord']], 5], [2, 'Waar meng je de azijn met de limonade?', 'in een beker', [['in het bakje', 'le-woord'], ['in het zand', 'le-woord']], 4]] },
  { t: 'Het briefje van opa', e: '✉️', z: ['Lieve kleindochter, morgen kom ik logeren!', 'Ik kom met de trein van tien uur.', 'Wil jij mijn bed bij het raam zetten? Dan kan ik de vogels zien.', 'Ik neem mijn trompet mee, maar vertel dat nog niet aan je moeder.', 'De vorige keer speelde ik om zes uur \'s ochtends.', 'De buren hebben me toen een taart gegeven, als ik zou stoppen.', 'Tot morgen! Opa Toeter'],
    q: [[1, 'Hoe komt opa?', 'met de trein', [['met de auto', 'le-raad'], ['om tien uur', 'le-soort']], 1], [2, 'Waarom moet het bed bij het raam?', 'Dan kan hij de vogels zien.', [['Dan kan hij trompet spelen.', 'le-woord'], ['Dan is het lekker fris.', 'le-raad']], 2], [2, 'Wat mag moeder nog niet weten?', 'dat opa zijn trompet meeneemt', [['dat opa komt logeren', 'le-woord'], ['dat de buren boos zijn', 'le-raad']], 3], [3, 'Wanneer kreeg opa een taart?', 'toen hij zou stoppen met spelen', [['op zijn verjaardag', 'le-raad'], ['toen hij met de trein kwam', 'le-woord']], 5]] }
];
const LE2T = [
  { t: 'De dichte deur', e: '🚪', z: ['Zap rolde naar binnen en schudde haar haar uit.', 'De druppels vlogen tot aan het plafond.', '"Waarom deed niemand open?" riep ze. "Ik heb tien minuten geklopt!"', 'Mek haalde langzaam twee wortels uit zijn oren.', '"Hè? Zei je iets?" vroeg hij.', 'Hij wees trots naar de tafel, waar Blik op zijn trommel zat.', 'Zap begon te lachen en pakte ook twee wortels.'],
    q: [[1, 'Wat voor weer was het buiten?', 'Het regende.', [['Het was warm.', 'le-raad'], ['Het sneeuwde wortels.', 'le-letter']], 1], [2, 'Waarom had Mek wortels in zijn oren?', 'Het getrommel van Blik was hard.', [['Hij had honger.', 'le-raad'], ['Zijn oren waren koud.', 'le-raad']], 5], [3, 'Waarom pakte Zap ook twee wortels?', 'Om ze in haar oren te stoppen.', [['Om soep te koken.', 'le-raad'], ['Om ze aan Mek te geven.', 'le-raad']], 6], [2, '"Zijn trommel." Van wie is die trommel?', 'van Blik', [['van Mek', 'le-verwijs'], ['van Zap', 'le-verwijs']], 5]] },
  { t: 'Nieuw in de klas', e: '🎒', z: ['Yara bleef in de deuropening staan.', 'Haar vingers knepen in de riem van haar nieuwe tas.', 'Zesentwintig gezichten keken haar aan.', 'De meester wees naar een lege stoel, naast een jongen met een krokodil op zijn trui.', '"Hij bijt niet", fluisterde de jongen. "Alleen op dinsdag."', 'Yara keek op het bord. Daar stond: dinsdag.', 'Ze proestte het uit en ging zitten.'],
    q: [[1, 'Hoe voelde Yara zich toen ze in de deur stond?', 'zenuwachtig', [['boos', 'le-raad'], ['slaperig', 'le-raad']], 1], [2, '"Hij bijt niet." Wie is hij?', 'de krokodil op de trui', [['de meester', 'le-verwijs'], ['de jongen', 'le-verwijs']], 3], [2, 'Wat betekent "ze proestte het uit"?', 'Ze moest ineens hard lachen.', [['Ze moest niezen.', 'le-letter'], ['Ze begon te huilen.', 'le-raad']], 6], [3, 'Waarom moest Yara lachen?', 'Het wás dinsdag.', [['De trui was te klein.', 'le-raad'], ['De meester vertelde een mop.', 'le-raad']], 5]] },
  { t: 'Het lege blik', e: '🥫', z: ['Wie had de koekjes opgegeten?', 'Tio Koko keek in het lege blik en trok zijn wenkbrauwen op.', '"Ik was het niet", zei Mek snel.', 'Er zaten kruimels in zijn sik.', '"Vreemd", zei Tio Koko. "Ik heb nog niet eens verteld wat er weg is."', 'Mek werd zo rood als een tomaat.', '"Het waren er maar elf", fluisterde hij.'],
    q: [[1, 'Wie heeft de koekjes opgegeten?', 'Mek', [['Tio Koko', 'le-woord'], ['een muis', 'le-raad']], 3], [2, 'Waarom werd Mek rood?', 'Hij schaamde zich.', [['Hij had het warm.', 'le-raad'], ['Hij had tomaten gegeten.', 'le-letter']], 5], [3, 'Hoe verraadde Mek zichzelf?', 'Hij praatte over iets wat hij niet kon weten.', [['Hij deelde de koekjes uit.', 'le-raad'], ['Hij gooide het blik om.', 'le-raad']], 4], [2, 'Wat betekent "hij trok zijn wenkbrauwen op"?', 'Hij geloofde het niet helemaal.', [['Hij plukte aan zijn haar.', 'le-letter'], ['Hij was moe.', 'le-raad']], 1]] },
  { t: 'De slimme kraai', e: '🐦‍⬛', z: ['Kraaien horen bij de slimste vogels die er zijn.', 'In een proef kreeg een kraai een hoge buis met water.', 'Er dreef een lekkere worm in, maar het water stond te laag.', 'De kraai kon er met zijn snavel niet bij.', 'Toen pakte hij steentjes en liet die één voor één in de buis vallen.', 'Het water kwam steeds hoger.', 'Even later zat er geen worm meer in de buis.'],
    q: [[1, 'Waar is de worm gebleven?', 'De kraai heeft hem opgegeten.', [['Hij is weggezwommen.', 'le-raad'], ['Hij ligt onder de steentjes.', 'le-raad']], 6], [2, 'Waarom liet de kraai steentjes vallen?', 'Dan kwam het water hoger.', [['Hij wilde de worm raken.', 'le-raad'], ['Hij vond het een leuk spel.', 'le-raad']], 5], [2, '"Hij liet die in de buis vallen." Wat is die?', 'de steentjes', [['de wormen', 'le-verwijs'], ['de snavel', 'le-verwijs']], 4], [3, 'Waaraan zie je dat de kraai slim is?', 'Hij bedacht zelf een oplossing.', [['Hij heeft een grote snavel.', 'le-letter'], ['Hij lust graag wormen.', 'le-letter']], 4]] },
  { t: 'De nacht van Sok', e: '🧦', z: ['Sok lag in bed en luisterde.', 'Tik. Tik. Tik. Er tikte iets tegen het raam.', 'Hij trok het laken tot over zijn teen.', '"Ik ben nergens bang voor", zei hij hardop. Zijn stem piepte.', 'Tik. Tik. "Sok? Ben je wakker?" riep Mek van buiten.', '"Je hebt mijn sleutel. En het is hier best koud!"', 'Sok voelde in zijn hiel. Daar lag iets hards en kouds.'],
    q: [[1, 'Wat tikte er tegen het raam?', 'Mek', [['een spook', 'le-raad'], ['de regen', 'le-raad']], 4], [2, 'Was Sok echt nergens bang voor?', 'Nee, zijn stem piepte.', [['Ja, dat zei hij zelf.', 'le-letter'], ['Ja, hij sliep gewoon.', 'le-raad']], 3], [3, 'Wat voelde Sok in zijn hiel?', 'de sleutel van Mek', [['een ijsblokje', 'le-raad'], ['zijn teen', 'le-letter']], 6], [2, 'Waarom kon Mek niet naar binnen?', 'Hij had geen sleutel.', [['Hij was te dik voor de deur.', 'le-raad'], ['Sok wilde hem niet zien.', 'le-raad']], 5]] }
];
const leKaart = (T, m = -1, r = 0) => `<div class="av-lees"><strong>${T.e} ${T.t}</strong><p>${T.z.map((z, i) => i === m ? `<mark>${z}</mark>` : r && Math.abs(i - m) <= 1 ? `<u>${z}</u>` : z).join(' ')}</p></div>`;
const leQ = (T, x, o = {}) => { const [niv, v, g, f, b] = x; return avKT(v, g, f, { w: kies(['slijm', 'zap', 'mek']), m: 'denk', vis: leKaart(T), tk: T, bew: b, lnv: niv, som: `'${g.replace(/'/g, "\\'")}'`, waarom: `Kijk maar: "${T.z[b]}"`, hint: 'Zoek de zin in de tekst waar het over gaat.', stappen: [['Eerst de vraag. Wat willen ze weten?', tlK(v)], ['Dan zoek ik in de tekst. <b>Hier</b> gaat het erover.', leKaart(T, b)], [`Dus het antwoord is: <b>${g}</b>`, leKaart(T, b)]], ...o }); };
/** Drie vragen bij dezelfde tekst, dan een nieuwe tekst. De vraag past bij het niveau. */
const leMaak = L => { const s = { i: -1, q: [], n: 0 }; return niv => { if (!s.q.length) { let i; do i = rnd(0, L.length - 1); while (i === s.i); s.i = i; s.q = shuffle([...L[i].q]); s.n = 0; } let b = 0; s.q.forEach((x, k) => { if (Math.abs(x[0] - niv) < Math.abs(s.q[b][0] - niv)) b = k; }); const x = s.q.splice(b, 1)[0], T = L[s.i]; if (++s.n >= 3) s.q = []; return leQ(T, x); }; };
const leT = q => q.tk || LE1T[0], leB = q => q.bew != null ? q.bew : 1;
avMis({
  'le-woord': { ouder: 'Kiest iets dat wel in de tekst staat, maar geen antwoord is op de vraag.', tip: 'Laat haar de zin aanwijzen waar het antwoord staat. "Laat eens zien!" werkt beter dan "fout".', uit: [
    q => ({ w: 'zap', m: 'denk', t: 'Dat woord staat er wel, maar bij iets <b>anders</b>. Lees de zin eromheen nog eens. In dit stukje moet je zijn.', vis: leKaart(leT(q), leB(q), 1) }),
    q => ({ w: 'mek', m: 'lach', t: 'Ik doe dat ook. Ik zie een bekend woord en ik hap. Hap! Maar kijk wat er in <b>deze</b> zin staat.', vis: leKaart(leT(q), leB(q)) }),
    q => ({ w: 'slijm', m: 'wijs', t: 'Zet jouw antwoord… achter de vraag. Lees het samen hardop. Past het? Of… wringt het?', vis: leKaart(leT(q), leB(q), 1) })] },
  'le-raad': { ouder: 'Bedenkt een antwoord dat niet in de tekst staat.', tip: 'Vraag: "Waar staat dat?" Kan ze het niet aanwijzen, dan is het een gok.', uit: [
    q => ({ w: 'zap', m: 'denk', t: 'Dat zóú kunnen. Maar kun je het <b>aanwijzen</b> in de tekst? Ik niet. Zoek in dit stukje.', vis: leKaart(leT(q), leB(q), 1) }),
    q => ({ w: 'blik', m: 'oeps', t: 'Ik verzin ook altijd dingen. Daarom ben ik geen detective. Een detective zoekt <b>bewijs</b>. Hier ligt het!', vis: leKaart(leT(q), leB(q)) }),
    q => ({ w: 'slijm', m: 'wijs', t: 'Vergeet even wat jij… denkt. Wat zegt het verhaal? Lees de gele zin… langzaam.', vis: leKaart(leT(q), leB(q)) })] },
  'le-soort': { ouder: 'Let nog niet goed op het vraagwoord (wie, waar, wanneer, waarom).', tip: 'Onderstreep samen het vraagwoord voordat ze gaat zoeken.', uit: [
    () => ({ w: 'zap', m: 'idee', t: 'Kijk naar het <b>vraagwoord</b>. Wie? Dan zoek je iemand. Waar? Een plek. Wanneer? Een tijd. Hoeveel? Een getal.', vis: avRij(tlEm('🧍', 'wie'), tlEm('📍', 'waar'), tlEm('⏰', 'wanneer')) }),
    q => ({ w: 'mek', m: 'lach', t: 'Iemand vraagt mij <b>hoe laat</b> het is, en ik zeg: "Een koekje." Lekker, maar geen antwoord. Wat vragen ze hier precies?', vis: leKaart(leT(q), leB(q)) }),
    q => ({ w: 'slijm', m: 'wijs', t: 'Zeg de vraag… in je eigen woorden. Wat voor antwoord verwacht je? Zoek dan pas.', vis: leKaart(leT(q), leB(q), 1) })] },
  'le-tussen': { ouder: 'Vindt het lastig om iets te snappen dat niet letterlijk in de tekst staat.', tip: 'Vraag tijdens het voorlezen: "Hoe zou hij zich nu voelen? Hoe weet je dat?"', uit: [
    q => ({ w: 'zap', m: 'idee', t: 'Het staat er niet precies. Maar er staat wel een <b>aanwijzing</b>. Wat moet er gebeurd zijn, als je dit leest?', vis: leKaart(leT(q), leB(q)) }), q => ({ w: 'mek', m: 'denk', t: 'Speel het na in je hoofd, als een film. Wat <b>zie</b> je bij de gele zin?', vis: leKaart(leT(q), leB(q)) }), q => ({ w: 'slijm', m: 'wijs', t: 'Wat er staat… plus wat jij al weet… is samen het antwoord.', vis: leKaart(leT(q), leB(q)) })] },
  'le-verwijs': { ouder: 'Weet nog niet altijd naar wie woorden als hij, zij en die verwijzen.', tip: 'Stop bij "hij" of "die" en vraag: "Over wie gaat het nu?"', uit: [
    q => ({ w: 'zap', m: 'idee', t: 'Kleine woordjes zoals <b>hij</b>, <b>zijn</b> en <b>die</b> wijzen terug. Kijk wie of wat er <b>vlak ervoor</b> stond.', vis: leKaart(leT(q), leB(q), 1) }),
    q => ({ w: 'mek', m: 'lach', t: 'Zet jouw antwoord op de plek van het kleine woordje. Lees de zin dan hardop. Klopt het verhaal nog? Of wordt het een heel raar verhaal?', vis: leKaart(leT(q), leB(q)) }),
    q => ({ w: 'slijm', m: 'wijs', t: 'Volg met je vinger… terug. Van het kleine woordje… naar de naam die erbij hoort.', vis: leKaart(leT(q), leB(q), 1) })] },
  'le-letter': { ouder: 'Neemt een uitdrukking letterlijk.', tip: 'Verzamel samen gekke uitdrukkingen: "met de deur in huis vallen". Teken ze letterlijk!', uit: [
    q => ({ w: 'mek', m: 'lach', t: 'Zo las ik het ook! Maar soms betekent een zin iets <b>anders</b> dan de woorden. Wat gebeurt er in het verhaal?', vis: leKaart(leT(q), leB(q), 1) }),
    q => ({ w: 'zap', m: 'denk', t: 'Kijk wat iemand <b>doet</b>, niet alleen wat er staat. Past dat bij jouw antwoord?', vis: leKaart(leT(q), leB(q)) }),
    q => ({ w: 'slijm', m: 'wijs', t: 'Lees ook de zin… ervoor. En de zin… erna. Samen vertellen ze wat er echt bedoeld wordt.', vis: leKaart(leT(q), leB(q), 1) })] }
});
const LEH1 = {
  id: 'le1', titel: 'De koekjesdief', ico: '🔍', kan: 'het antwoord op een vraag terugvinden in een tekst', decor: 'keuken', prijs: 'leesbril', prijsnaam: 'De speurbril',
  async verhaal(a) {
    a.figuren(['koko', 'boos'], ['blik', 'zeker']);
    await a.zeg('koko', 'boos', 'Iemand heeft mijn <b>pastechi</b> opgegeten! De laatste! Die met kaas!', { geluid: 'trom' });
    await a.zeg('blik', 'zeker', 'Geen paniek. Detective Blik is er. Hier ligt een <b>briefje</b>. Van de dader! Het is een lang briefje. Pff.', { toon: tlEm('📜', 'een lang briefje') });
    await a.zeg('blik', 'zeker', 'Ik lees alleen het eerste woord. Dat scheelt tijd. Er staat: <b>"De"</b>. Dus de dader heet… De! PAK MENEER DE!', { schud: 1 });
    await a.zeg('koko', 'schrik', 'Meneer De is de <b>postbode</b>! Laat die arme man los!');
    await a.zeg('zap', 'denk', 'Blik. Lees nou eens het hele briefje. Het antwoord staat er gewoon <b>in</b>.');
    await a.zeg('zap', 'zeker', 'Weet je wat? Wij doen het. Jij en ik. Speurbril op.');
  },
  async ontdek(a) {
    const z = ['De keuken rook vannacht heerlijk.', 'Ik lag wakker in mijn mand, onder de tafel.', 'Eerst telde ik schaapjes, maar die leken op oliebollen.', 'Om twaalf uur at ik de pastechi op.', 'Het spijt me een beetje. Groetjes, een geit met een hoed.'], T = { t: 'Het briefje', e: '📜', z };
    await a.zeg('zap', 'blij', 'Lees het briefje rustig. Geen haast. De pastechi is toch al op.', { toon: leKaart(T) });
    const zoek = (v, i, h) => a.doe('tikstuk', { zinnen: 1, kop: '📜 Het briefje', stukken: z, wie: 'zap', vraag: v, goed: u => u.i === i ? true : ['zap', 'denk', h] });
    await zoek('Tik de zin aan die vertelt <b>wanneer</b> de pastechi verdween.', 3, 'Wanneer is een <b>tijd</b>. Zoek een zin met een tijd én de pastechi.');
    await zoek('En nu de zin die vertelt <b>wie</b> de dader is!', 4, 'Wie is een <b>persoon</b>. Of een dier. Met een hoed, misschien.');
    a.figuren(['mek', 'oeps'], ['koko', 'boos']); await a.zeg('mek', 'oeps', 'Een geit met een hoed? Dat kan <b>iedereen</b> zijn.', { geluid: 'hik' });
    await a.kies('koko', 'boos', 'MEK. Hoe wisten wij dat jij het was?', [['Het stond in de tekst.', true, ['mek', 'oeps', 'Waarom heb ik dat dan ook opgeschreven? Volgende keer schrijf ik: "Groetjes, niemand."']], ['We hebben geraden.', false, ['zap', 'denk', 'Nee hoor. Je wees de zin zelf aan. Dat is <b>bewijs</b>.']]]);
  },
  async kijk(a) {
    const T = LE1T[0]; await a.zeg('slijm', 'blij', 'Ik lees een tekst… zo. Eerst helemaal. Van het begin tot het eind. Niet… rennen.', { toon: leKaart(T) });
    await a.zeg('slijm', 'denk', 'Dan de vraag: <b>"Waarom liep de kip in de school?"</b> Ik kijk naar het vraagwoord. Waa<b>rom</b>. Ik zoek dus… een reden.', { toon: tlK('<mark>Waarom</mark> liep de kip in de school?') });
    await a.zeg('slijm', 'denk', 'Nu ga ik terug naar de tekst. Ja, terug. Dat is geen spieken. Dat is… <b>slim</b>. Ik zoek waar het over haar huis gaat.', { toon: leKaart(T, 2, 1) });
    await a.zeg('slijm', 'idee', 'Hier! "Haar hok was kapot gewaaid." Dát is de reden. Daarom liep ze… binnen.', { toon: leKaart(T, 2) });
    await a.zeg('slijm', 'wijs', 'Als laatste zet ik het achter de vraag. Waarom liep de kip in de school? Haar hok was kapot. Past… precies.', { toon: tlK('Haar hok was kapot. ✓') });
    await a.kies('slijm', 'denk', 'Mag je teruglezen in de tekst?', [['Ja, altijd', true, ['slijm', 'hart', 'Goede lezers doen het… de hele tijd.']], ['Nee, dat is spieken', false, ['slijm', 'lach', 'Nee hoor. Het antwoord woont in de tekst. Je mag gewoon… aanbellen.']], ['Alleen als de juf niet kijkt', false, ['slijm', 'lach', 'Ik kijk wel. En ik vind het… prima.']]]);
  },
  async samen(a) { const T = LE1T[2]; a.toon(leKaart(T)); await a.zeg('zap', 'blij', 'Lees dit verhaal eerst helemaal. Daarna komen er drie vragen. De tekst blijft gewoon staan.', { toon: leKaart(T) }); await a.vraag(leQ(T, T.q[0], { w: 'zap' })); await a.vraag(leQ(T, T.q[1], { w: 'slijm' })); await a.vraag(leQ(T, T.q[2], { w: 'zap' })); await a.zeg('slijm', 'trots', 'Ik heb verloren omdat ik te <b>snel</b> was. Dat zet ik… op mijn slakkenhuis.'); },
  zelfIn: a => a.zeg('zap', 'blij', 'Nu jij. Lees eerst de tekst. Bij elke tekst horen een paar vragen. Teruglezen mag <b>altijd</b>.', { toon: avSterRij() }),
  gen: leMaak(LE1T.filter((_, i) => i !== 2)),
  leguit: () => [
    { f: 'Ik lees nooit de hele tekst. Ik lees de eerste zin, en de rest <b>raad</b> ik. Scheelt een halve dag!', kies: [['Lees eerst alles. En wijs dan aan waar het antwoord staat.', true, 'Aanwijzen! Met mijn teen! Dan weet ik het écht zeker, in plaats van zomaar zeker.'], ['Slim, dat doe ik ook.', false, 'Ik dacht dat het boek over een prins ging. Het was de gids van de wasmachine.'], ['Lees alleen de laatste zin.', false, '"Tot ziens." Dat was de laatste zin. Nu weet ik dat iemand weg is. Maar wie?']] },
    { f: 'De vraag was: "<b>Waar</b> woont de beer?" Ik zei: "In de winter." Tien punten voor mij!', vis: tlK('Waar woont de beer?'), kies: [['Waar vraagt naar een plek. In de winter is een tijd.', true, 'Waar… is een plek! Dan was het: in een grot. En hij wil niet gestoord worden.'], ['Goed antwoord, het is er koud.', false, 'Ik stuurde een kaartje aan: Beer, De Winter. De postbode huilt.'], ['Een beer woont nergens.', false, 'Dan is hij zielig! Mag hij in mij wonen?']] },
    { f: 'Oké, mijn speurplan. Vul jij de gaten? Ik heb er al genoeg.', zin: 'Ik kijk eerst naar het [] . Daarna zoek ik het bewijs in de [] .', stukjes: ['vraagwoord', 'tekst'], extra: ['plafond', 'koelkast'], ja: 'Vraagwoord, tekst, bewijs. Speurneus Sok is er klaar voor!' }],
  async slot(a) { a.figuren(['koko', 'lach'], ['mek', 'feral']); await a.zeg('koko', 'lach', 'Ik heb nieuwe pastechi\'s gemaakt. En een briefje erbij: <b>"Niet voor geiten."</b>', { toon: tlK('Niet voor geiten.') }); await a.zeg('mek', 'zeker', 'Ik heb het gelezen. Helemaal. Er staat niks over <b>halve</b> geiten.', { geluid: 'hap' }); }
};
const LEH2 = {
  id: 'le2', titel: 'Tussen de regels', ico: '🕵️', kan: 'snappen wat er bedoeld wordt, ook als het er niet precies staat', decor: 'nacht', prijs: 'zaklamp', prijsnaam: 'De tussen-de-regels-lamp',
  async verhaal(a) {
    a.figuren(['blik', 'zeker'], ['mek', 'blij']);
    await a.zeg('mek', 'zeker', 'Ik heb een verhaal geschreven. Er staat <b>niet</b> in wat ik gisteren deed. Dat blijft geheim!');
    await a.zeg('mek', 'trots', '"Ik kwam thuis. Mijn hoeven waren nat. Er zat een kikker in mijn hoed. En ik rook naar vijver." Einde.', { toon: tlK('Mijn hoeven waren nat. Er zat een kikker in mijn hoed. En ik rook naar vijver.') });
    await a.zeg('zap', 'lach', 'Je bent in de <b>vijver</b> gevallen.');
    await a.zeg('mek', 'schrik', 'WAT? Hoe weet jij dat? Dat stond er <b>niet</b>! Kun jij door papier heen kijken?', { schud: 1, geluid: 'boing' });
    await a.zeg('blik', 'wow', 'Ze leest <b>tussen de regels</b>! Ik heb gekeken. Tussen de regels is het wit. Er staat niks!');
    await a.zeg('zap', 'zeker', 'Er staan <b>aanwijzingen</b>. Natte hoeven, een kikker, vijverlucht. Tel ze op en je weet het. Kom, ik leer het je.');
  },
  async ontdek(a) {
    const T = { t: 'Het raadsel van Blik', e: '🥫', z: ['Blik kwam de keuken in met een pleister op zijn helm.', 'Hij keek heel boos naar de ladder.', '"Die lamp vervang ik morgen wel", mompelde hij.'] };
    await a.zeg('zap', 'denk', 'Er staat nergens wat er gebeurd is. Lees goed.', { toon: leKaart(T) });
    await a.doe('sorteer', { wie: 'zap', vraag: 'Staat dit er <b>letterlijk</b>, of moet je het <b>zelf bedenken</b>?', bakken: [{ h: 'staat er', v: 1 }, { h: 'bedacht ik', v: 0 }], vast: 1, items: [{ h: 'Blik heeft een pleister.', v: 1 }, { h: 'Blik is gevallen.', v: 0, ja: ['zap', 'feral', 'Ja! Pleister plus boze blik naar de ladder. Dat staat er niet, maar je <b>weet</b> het.'] }, { h: 'Blik kijkt boos.', v: 1 }, { h: 'De lamp is stuk.', v: 0, ja: ['zap', 'snap', 'Slim! Een lamp vervang je alleen als hij kapot is.'] }], mis: ['zap', 'denk', 'Zoek het in de tekst. Staan die woorden er echt? Dan "staat er".'], goed: () => true });
    await a.kies('zap', 'denk', 'Hoe wist je dan dat hij gevallen was?', [['door de aanwijzingen', true, ['blik', 'oeps', 'Ik ben niet gevallen. Ik ben snel naar beneden gegaan.']], ['ik was erbij', false, ['zap', 'lach', 'Haha, was je dat? Dan had je hem kunnen vangen!']], ['het stond er letterlijk', false, ['zap', 'denk', 'Kijk nog eens. Het woord "gevallen" staat nergens.']]]);
  },
  async kijk(a) {
    const T = LE2T[1]; await a.zeg('slijm', 'blij', 'Een verhaal over… een nieuw meisje. Lees maar rustig mee.', { toon: leKaart(T) });
    await a.zeg('slijm', 'denk', 'De vraag: <b>"Hoe voelde Yara zich in de deuropening?"</b> Het staat er niet. Ik zoek het woord… niet. Ik zoek een <b>aanwijzing</b>.', { toon: leKaart(T, 1, 1) });
    await a.zeg('slijm', 'denk', '"Haar vingers knepen in de riem van haar tas." Hmm. Wanneer knijp ik… in iets? Ik heb geen vingers. Maar als ik ze had… als ik het <b>spannend</b> vond.', { toon: leKaart(T, 1) });
    await a.zeg('slijm', 'idee', 'Wat er staat… plus wat ik zelf al weet. Samen: ze is <b>zenuwachtig</b>. Dat is tussen de regels lezen.', { toon: tlRij(tlW('wat er staat'), tlW('+'), tlW('wat ik al weet')) });
    await a.zeg('slijm', 'wijs', 'En pas op met kleine woordjes. "<b>Hij</b> bijt niet." Wie is hij? Ik ga met mijn vinger… terug. De krokodil! Die op de trui.', { toon: leKaart(T, 3, 1) });
    await a.kies('slijm', 'denk', '"Papa gaapte en keek op de klok." Wat weet je nu… óók?', [['Papa is moe.', true, ['slijm', 'hart', 'Het staat er niet. En toch… weet je het.']], ['Papa is boos.', false, ['slijm', 'denk', 'Wanneer moet jij… gapen?']], ['Papa heeft een klok gekocht.', false, ['mek', 'lach', 'Voor het gapen zeker. Een gaapklok.']]]);
  },
  async samen(a) { const T = LE2T[2]; await a.zeg('zap', 'blij', 'Lees dit verhaal eerst helemaal. Daarna drie vragen.', { toon: leKaart(T) }); await a.vraag(leQ(T, T.q[0], { w: 'zap' })); await a.vraag(leQ(T, T.q[1], { w: 'slijm' })); await a.vraag(leQ(T, T.q[2], { w: 'zap' })); await a.zeg('mek', 'oeps', 'Elf is trouwens niet veel. Voor een geit. Voor een <b>groeiende</b> geit.', { geluid: 'hap' }); },
  zelfIn: a => a.zeg('zap', 'blij', 'Jouw beurt, speurder. Soms staat het antwoord er niet letterlijk. Zoek dan de <b>aanwijzing</b>.', { toon: avSterRij() }),
  gen: leMaak(LE2T.filter((_, i) => i !== 2)),
  leguit: () => [
    { f: 'Tussen de regels lezen? Ik heb gekeken. Met een vergrootglas. Daar is het <b>wit</b>. Er staat niks!', kies: [['Je zoekt aanwijzingen, en je denkt erbij wat je al weet.', true, 'Dus het antwoord zit half in het boek en half in mijn hoofd! Eh… teen.'], ['Je moet het papier tegen het licht houden.', false, 'Ik zie nu de achterkant. In spiegelschrift. Nu heb ik hoofdpijn in mijn hiel.'], ['Dan staat er dus niks.', false, 'Maar Zap wist het van de vijver! Is zij een heks?']] },
    { f: '"Ze had vlinders in haar buik." Iiieuw! Wie eet er nou <b>vlinders</b>?', vis: tlK('Ze had vlinders in haar buik.'), kies: [['Ze vond iets heel spannend. Het is een uitdrukking.', true, 'O! Het <b>kriebelt</b> alleen zo! Dat heb ik ook, met een echte mier.'], ['Ze had honger.', false, 'Dan neem je een boterham. Geen dier met een patroontje.'], ['De vlinders vlogen per ongeluk naar binnen.', false, 'Ik houd mijn gat nu dicht. Voor de zekerheid.']] },
    { f: 'Ik ben er bijna. Vul in, partner.', zin: 'Staat het er niet letterlijk? Dan zoek ik een [] en ik denk aan wat ik al [] .', stukjes: ['aanwijzing', 'weet'], extra: ['ladder', 'eet'], ja: 'Aanwijzing plus wat ik weet. Ik weet niet veel, maar ik zoek wel goed!' }],
  async slot(a) { a.figuren(['mek', 'zeker'], ['zap', 'lach']); await a.zeg('mek', 'zeker', 'Mijn nieuwe verhaal: "Er staat <b>helemaal niks</b> op mijn neus." Einde.', { toon: tlK('Er staat helemaal niks op mijn neus.') }); await a.zeg('zap', 'lach', 'Je hebt slagroom op je neus, Mek.', { geluid: 'hap' }); }
};
avontuur('taal/lezen', { titel: 'De speurbril', ico: '🔍', gids: 'slijm', intro: 'Het antwoord woont in de tekst. Soms doet het meteen open. Soms moet je goed luisteren aan de deur.', h: [LEH1, LEH2] });

/* ---------- 7. de prijzen op het eiland ---------- */
wding('doebord', k => `<rect x="14" y="26" width="72" height="50" rx="8" fill="${k('#7A4A2A')}"/><rect x="20" y="32" width="60" height="38" rx="5" fill="${k('#2E6B57')}"/><path d="M28 46h22M28 58h34" stroke="${k('#fff')}" stroke-width="4" stroke-linecap="round"/><circle cx="68" cy="46" r="6" fill="${k('#FFC93C')}"/><path d="M28 76L20 94M72 76l8 18" stroke="${k('#7A4A2A')}" stroke-width="6" stroke-linecap="round"/>`);
wding('wortel', k => `<path d="M34 46q16-12 32 0L52 92q-2 4-4 0z" fill="${k('#F28A2E')}"/><path d="M40 58h9M50 70h8" stroke="${k('#C96612')}" stroke-width="3" stroke-linecap="round"/><path d="M50 44q-16-10-14-28 12 4 14 18 0-18 10-24 6 14-2 26 8-8 18-6-4 14-26 14z" fill="${k('#3FAE5A')}"/><circle cx="45" cy="54" r="2.6" fill="${k('#2B2257')}"/><circle cx="57" cy="54" r="2.6" fill="${k('#2B2257')}"/>`);
wding('verlegent', k => `<ellipse cx="50" cy="90" rx="30" ry="5" fill="${k('#D9CFEF')}"/><path d="M26 56q24-26 48 0l6 6q-30 12-60 0z" fill="${k('#5B3FD6')}"/><path d="M34 52q16-34 32 0" fill="${k('#6C4CF0')}"/><path d="M34 50h32" stroke="${k('#FFC93C')}" stroke-width="5"/><path d="M50 66v18q0 6 7 5M42 72h17" stroke="${k('#FF6F91')}" stroke-width="7" stroke-linecap="round" fill="none"/><circle cx="47" cy="78" r="1.8" fill="${k('#2B2257')}"/><circle cx="54" cy="78" r="1.8" fill="${k('#2B2257')}"/>`);
wding('letterbijl', k => `<rect x="24" y="72" width="52" height="22" rx="6" fill="${k('#A9713F')}"/><ellipse cx="50" cy="73" rx="26" ry="7" fill="${k('#D9A56B')}"/><path d="M50 70L70 22" stroke="${k('#7A4A2A')}" stroke-width="7" stroke-linecap="round"/><path d="M62 18q22-2 26 18-14 4-28-6z" fill="${k('#B9C6D6')}"/><path d="M62 18q22-2 26 18" stroke="${k('#fff')}" stroke-width="3" fill="none"/>`);
wding('deurklink', k => `<path d="M20 94V34q0-16 14-16t14 16v60z" fill="${k('#D9634F')}"/><path d="M52 94V34q0-16 14-16t14 16v60z" fill="${k('#3E8FD0')}"/><circle cx="41" cy="60" r="4" fill="${k('#FFC93C')}"/><circle cx="59" cy="60" r="4" fill="${k('#FFC93C')}"/><circle cx="34" cy="36" r="5" fill="${k('#FFE9B0')}"/><circle cx="66" cy="36" r="5" fill="${k('#FFE9B0')}"/>`);
wding('zinnentrein', k => `<path d="M6 92h88" stroke="${k('#8A7A6A')}" stroke-width="4"/><rect x="54" y="54" width="34" height="28" rx="5" fill="${k('#F2A63B')}"/><rect x="60" y="60" width="22" height="10" rx="3" fill="${k('#FFF6DC')}"/><path d="M10 82V60h18V44h18v38z" fill="${k('#D9434F')}"/><rect x="31" y="49" width="11" height="11" rx="2" fill="${k('#CFEBFF')}"/><rect x="14" y="48" width="7" height="13" fill="${k('#2B2257')}"/><circle cx="18" cy="38" r="6" fill="${k('#EDE8F7')}"/><circle cx="20" cy="86" r="7" fill="${k('#2B2257')}"/><circle cx="38" cy="86" r="7" fill="${k('#2B2257')}"/><circle cx="62" cy="86" r="6" fill="${k('#2B2257')}"/><circle cx="80" cy="86" r="6" fill="${k('#2B2257')}"/><path d="M46 78h8" stroke="${k('#2B2257')}" stroke-width="4"/>`);
wding('zinkroon', k => `<rect x="24" y="74" width="52" height="20" rx="8" fill="${k('#8E5BD0')}"/><path d="M24 72L18 36l18 14 14-24 14 24 18-14-6 36z" fill="${k('#FFC93C')}"/><circle cx="50" cy="58" r="6" fill="${k('#E0457B')}"/><circle cx="34" cy="62" r="4" fill="${k('#3E8FD0')}"/><circle cx="66" cy="62" r="4" fill="${k('#3FAE5A')}"/>`);
wding('leesbril', k => `<path d="M12 82q18-10 38 0 20-10 38 0v12q-18-10-38 0-20-10-38 0z" fill="${k('#FFF6DC')}" stroke="${k('#B98A4A')}" stroke-width="3"/><circle cx="32" cy="48" r="17" fill="${k('#CFEBFF')}" stroke="${k('#D9434F')}" stroke-width="6"/><circle cx="70" cy="48" r="17" fill="${k('#CFEBFF')}" stroke="${k('#D9434F')}" stroke-width="6"/><path d="M49 46q2-4 4 0" stroke="${k('#D9434F')}" stroke-width="5" fill="none"/><path d="M24 42l8-6M62 42l8-6" stroke="${k('#fff')}" stroke-width="4" stroke-linecap="round"/>`);
wding('zaklamp', k => `<path d="M50 40L20 8h60z" fill="${k('#FFF1A8')}" opacity=".8"/><path d="M34 34h32l-6 16H40z" fill="${k('#FFC93C')}"/><rect x="40" y="50" width="20" height="44" rx="6" fill="${k('#2E6B9E')}"/><rect x="45" y="60" width="10" height="12" rx="4" fill="${k('#D9434F')}"/>`);
