'use strict';
/* =====================================================================
   LEERSCHOOL – Papiamentu (Eilandmagie)
   Elke Papiamentu-regel eindigt op  // pap: verified  of  // pap: needs family check
   verified = staat in PAP_VERIFIED (js/papiamentu.js) of is bevestigd in een betrouwbare bron.
   Alles anders = needs family check (zie papiamentu-familie-check.md).
   ===================================================================== */
{
const up = s => s.charAt(0).toUpperCase() + s.slice(1);
const lo = s => s.charAt(0).toLowerCase() + s.slice(1);
const flat = a => [].concat(...a);
const plain = s => String(s).replace(/<[^>]*>/g, '');
// zet het goede antwoord op plek pos tussen de foute
const place = (good, wrongs, pos) => { const c = wrongs.slice(); c.splice(pos % (c.length + 1), 0, good); return { choices: c, answer: c.indexOf(good) }; };
const foMap = (wrongs, f) => wrongs.reduce((o, w) => { o[w] = f(w); return o; }, {});
const Qc = (text, good, wrongs, pos, hint, explain, fouten, cls) => {
  const q = Object.assign({ kind: 'choice', text, hint, explain }, place(good, wrongs, pos));
  if (fouten) q.fouten = fouten;
  if (cls) q.choiceCls = cls;
  return q;
};
// k andere items uit een lijst (nooit het item zelf)
const pick = (P, i, k, off) => { const o = []; for (let j = 1; j <= P.length && o.length < k; j++) { const x = P[(i + off + j) % P.length]; if (x !== P[i]) o.push(x); } return o; };
const card = (emo, txt) => `<div style="text-align:center;font-size:46px">${emo}</div><div style="text-align:center;font-size:22px;margin-top:8px">${txt}</div>`;
const tekst = (say, emo, txt) => ({ say, model: 'tekst', st: { html: card(emo, txt) } });
const jouwOf = (vraag, good, wrongs, pos) => { const c = place(good, wrongs, pos); return { vraag, opties: c.choices, goed: c.answer }; };
const jouwQ = q => ({ vraag: plain(q.text), opties: q.choices, goed: q.answer });
const LS = (id, titel, doel, warm, film, samen, check, exF, exQ, zelf, pip, vb) => {
  const l = { id, titel, doel, warm, film, samen, check, extra: { film: exF, q: exQ }, zelf, pip };
  if (vb) l.verbinding = vb;
  return l;
};

/* ---------------------------------------------------------------
   1. WOORDENLIJST-ONDERWERPEN: leren, in een zin, mixen
   --------------------------------------------------------------- */
const mkPN = T => (i, o = {}) => {
  const [p, n, e] = T.P[i], W = pick(T.P, i, o.k || 2, o.off || 0);
  return Qc(`${o.vis ? e + ' ' : ''}Wat betekent <b class="pap">${p}</b>?`, n, W.map(x => x[1]), o.pos == null ? i : o.pos,
    `${T.m.a}: <b class="pap">${p}</b>. ${T.m.b}. ${T.m.c}.`, `<b class="pap">${p}</b> ${e} betekent <b>${n}</b>. ${T.m.d}!`,
    foMap(W.map(x => x[1]), w => `Bijna! ${w} is <b class="pap">${W.find(x => x[1] === w)[0]}</b>. Kijk nog eens naar het plaatje.`));
};
const mkNP = T => (i, o = {}) => {
  const [p, n, e] = T.P[i], W = pick(T.P, i, o.k || 2, o.off || 0);
  return Qc(`${o.vis ? e + ' ' : ''}Hoe zeg je <b>${n}</b> in het Papiamentu?`, p, W.map(x => x[0]), o.pos == null ? i + 1 : o.pos,
    `${T.m.a}, ${lo(T.m.b)} en ${lo(T.m.c)}.`, `<b>${n}</b> is <b class="pap">${p}</b> ${e}. ${T.m.d}!`,
    foMap(W.map(x => x[0]), w => `Bijna! <b class="pap">${w}</b> betekent ${W.find(x => x[0] === w)[1]}. Kijk nog eens naar het plaatje.`), 'pap');
};
// zin met een gat: S = [zin, Nederlands, woord]; het woord staat in Wd (of P)
const mkGap = T => (j, o = {}) => {
  const Wd = T.Wd || T.P, [s, nl, w] = T.S[j % T.S.length], wi = Wd.findIndex(x => lo(x[0]) === lo(w)), W = pick(Wd, wi, o.k || 2, o.off || 0);
  const ix = s.toLowerCase().indexOf(w.toLowerCase()), gap = s.slice(0, ix) + '___' + s.slice(ix + w.length);
  return Qc(`Vul het woordje in: <b class="pap">${gap}</b><br>${nl}`, lo(Wd[wi][0]), W.map(x => lo(x[0])), o.pos == null ? j : o.pos,
    `${T.m.a}: de zin. ${T.m.d}: ${nl}`, `<b class="pap">${s}</b> betekent: ${nl}`,
    foMap(W.map(x => lo(x[0])), v => `Bijna! <b class="pap">${v}</b> betekent ${W.find(x => lo(x[0]) === v)[1]}. Lees de Nederlandse zin nog eens.`), 'pap');
};
const mkZPN = T => (j, o = {}) => {
  const S = T.S, [s, nl] = S[j % S.length], oth = S.filter(x => x[0] !== s), W = [];
  for (let d = 0; d < (o.k || 2); d++) W.push(oth[(j + d) % oth.length]);
  return Qc(`Wat betekent <b class="pap">${s}</b>?`, nl, W.map(x => x[1]), o.pos == null ? j + 1 : o.pos,
    `${T.m.a}: de zin. ${T.m.b}.`, `<b class="pap">${s}</b> betekent: ${nl}. ${T.m.d}!`,
    foMap(W.map(x => x[1]), w => `Bijna! ${w} is <b class="pap">${W.find(x => x[1] === w)[0]}</b>. Lees de zin nog eens, woordje voor woordje.`));
};
const mkZNP = T => (j, o = {}) => {
  const S = T.S, [s, nl] = S[j % S.length], oth = S.filter(x => x[0] !== s), W = [];
  for (let d = 0; d < (o.k || 2); d++) W.push(oth[(j + d + 1) % oth.length]);
  return Qc(`Hoe zeg je <b>${nl}</b> in het Papiamentu?`, s, W.map(x => x[0]), o.pos == null ? j + 2 : o.pos,
    `${T.m.a}, ${lo(T.m.b)} en ${lo(T.m.c)}.`, `<b>${nl}</b> is in het Papiamentu: <b class="pap">${s}</b>. ${T.m.d}!`,
    foMap(W.map(x => x[0]), w => `Bijna! <b class="pap">${w}</b> betekent: ${W.find(x => x[0] === w)[1]}. Lees nog eens.`), 'pap');
};
const defScn = T => (x, jouw) => {
  const [p, n, e] = x;
  return [{ say: `${T.m.a}: ${p}. ${T.m.b}.`, model: 'woord', st: { delen: [p], kleur: { 0: 'klank' } } },
    Object.assign({ say: `${T.m.c}. ${T.m.d}: ${n}.`, model: 'woord', st: { delen: [p], kleur: { 0: 'klank' }, label: { 0: `${e} ${n}` } } }, jouw ? { jouw } : {})];
};
const zWoorden = s => s.replace(/[.!?,]/g, '').split(' ');
const zinScn = T => (x, jouw) => {
  const [p, n] = x, st = { woorden: zWoorden(p), rol: {} };
  return [{ say: `${T.m.a}: de zin. ${T.m.b}.`, model: 'zin', st },
    Object.assign({ say: `${T.m.c}. ${T.m.d}: ${n}`, model: 'zin', st }, jouw ? { jouw } : {})];
};

const wordTopic = (key, T) => {
  const tk = 'papiamentu/' + key, m = T.m, P = T.P;
  const A = T.qa || mkPN(T), B = T.qb || mkNP(T), scn = T.scn || defScn(T);
  const gap = mkGap(T), zpn = mkZPN(T), znp = mkZNP(T);
  const S1 = (j, o) => T.S ? gap(j, o) : A(j + 4, o);
  const S2 = (j, o) => T.S ? zpn(j, o) : B(j + 4, o);
  const S3 = (j, o) => T.S ? znp(j, o) : A(j + 3, o);
  const ezel = [m.a, m.b, m.c, m.d].map(s => s.split(' ')[0]).join(' – ');
  const warm1 = key === 'groeten' ? 'papiamentu/getallen' : 'papiamentu/groeten';
  const jw = i => jouwQ(A(i));
  const words = (idx, jIdx) => flat(idx.map((i, a) => scn(P[i], jIdx.includes(a) ? jw(i) : null)));
  const ex = i => ({ film: [tekst(`${m.c}. Dit is ${P[i][0]}.`, P[i][2], P[i][0]), scn(P[i])[1]], q: [A(i, { k: 1, vis: true }), B((i + 1) % P.length, { k: 1, vis: true }), A((i + 2) % P.length, { k: 1, vis: true })] });
  const vb = n => (T.vb && T.vb[n]) || undefined;
  const mix = T.M ? mkPN({ P: T.M, m }) : null;
  const l1 = LS(`${key}-1`, T.t[0], `Ik ken vier woordjes bij ${T.naam}.`,
    [{ gen: warm1, diff: 'easy' }, { gen: warm1, diff: 'easy' }],
    [tekst(T.intro, P.slice(0, 4).map(x => x[2]).join(' '), ezel), ...words([0, 1, 2], [1, 2])],
    [{ stap: m.a, q: A(0, { vis: true }) }, { stap: m.c, q: B(1, { vis: true }) }, { stap: m.d, q: A(3, { vis: true }) }],
    [A(2), B(3), A(1, { off: 1 })], ex(0).film, ex(0).q,
    { gen: tk, diff: 'easy', n: 6 },
    { vraag: `Wat is de eerste stap van ${ezel}?`, opties: [m.a, m.d, m.c], goed: 0 }, vb(1));
  const l2film = T.S
    ? [tekst(T.intro2 || 'Nu gebruiken we de woordjes in een zin.', P.slice(4, 8).map(x => x[2]).join(' '), 'Lees de zin.'),
      ...flat([0, 1, 2].map(a => zinScn(T)(T.S[a], a > 0 ? jouwOf('Wat betekent deze zin?', T.S[a][1], T.S.filter(x => x !== T.S[a]).slice(0, 2).map(x => x[1]), a) : null)))]
    : [tekst(T.intro2 || 'Nu leren we nog meer woordjes.', P.slice(4, 8).map(x => x[2]).join(' '), ezel), ...words([4, 5, 6], [1, 2])];
  const l2 = LS(`${key}-2`, T.t[1], T.S ? 'Ik gebruik de woordjes in een zin.' : 'Ik ken vier woordjes erbij.',
    [{ gen: tk, diff: 'easy' }, { gen: tk, diff: 'easy' }],
    l2film,
    [{ stap: m.a, q: S1(0, { vis: false }) }, { stap: m.b, q: S2(1) }, { stap: m.d, q: S3(2) }],
    [S1(1), S2(2), S3(3)],
    T.S ? [tekst(`${m.a}: de zin. ${T.S[0][0]}`, P[4][2], T.S[0][0]), zinScn(T)(T.S[0])[1]] : ex(4).film,
    T.S ? [S1(0, { k: 1 }), S2(1, { k: 1 }), S3(2, { k: 1 })] : ex(4).q,
    [S1(0), S1(1), S1(2), S1(3), { gen: tk, diff: 'medium' }, { gen: tk, diff: 'medium' }],
    { vraag: `Wat doe je na "${m.a}"?`, opties: [m.b, m.d, 'Stoppen'], goed: 0 }, vb(2));
  const l3idx = T.S ? [4, 5, 6] : [7, 3, 0];
  const l3 = LS(`${key}-3`, T.t[2], 'Ik mix en ken alle woordjes.',
    [{ gen: tk, diff: 'easy' }, { gen: tk, diff: 'medium' }],
    [tekst('Nu mixen we alle woordjes. Zelfde aanpak als altijd!', P.slice(0, 8).map(x => x[2]).join(' '), ezel), ...words(l3idx, [1, 2])],
    [{ stap: m.a, q: A(4, { k: 3 }) }, { stap: m.c, q: S1(2, { k: 3 }) }, { stap: m.d, q: B(5, { k: 3 }) }],
    [A(7, { k: 3 }), mix ? mix(0, { k: 3 }) : B(2, { k: 3 }), S3(1, { k: 3 })],
    ex(6).film, ex(6).q,
    { gen: tk, diff: 'medium', n: 6 },
    { vraag: 'Wat is de laatste stap?', opties: [m.d, m.a, m.b], goed: 0 }, vb(3));
  const items = T.S
    ? [A(0, { k: 3 }), B(1, { k: 3 }), A(2, { k: 3 }), B(3, { k: 3 }), A(4, { k: 3 }), gap(0, { k: 3 }), zpn(1, { k: 3 }), znp(2, { k: 3 }), gap(3, { k: 3 }), zpn(0, { k: 3 })]
    : [A(0, { k: 3 }), B(1, { k: 3 }), A(2, { k: 3 }), B(3, { k: 3 }), A(4, { k: 3 }), B(5, { k: 3 }), A(6, { k: 3 }), B(7, { k: 3 }), A(5, { k: 3 }), B(4, { k: 3 })];
  registerLes(tk, {
    aanpak: { naam: T.aanpakNaam || 'De Lees-Zeg-Zie-Check-aanpak', ezel, stappen: [m.a, m.b, m.c, m.d],
      voorbeeld: { som: P[0][0], regels: [`${m.a}: ${P[0][0]}`, `${m.b}: spreek het uit`, `${m.c}: ${P[0][2]}`, `${m.d}: ${P[0][1]} ✓`] } },
    lessen: [l1, l2, l3],
    proef: { n: 10, gen: [tk], mix: [key === 'zinnen' ? 'papiamentu/groeten' : 'papiamentu/zinnen'], items }
  });
};
const M0 = { a: 'Lees het woord', b: 'Zeg het hardop', c: 'Zie het plaatje', d: 'Check het Nederlands' };

wordTopic('groeten', { naam: 'groeten', m: M0, t: ['Bon dia zeggen', 'Groeten in een zin', 'Alle groeten mixen'], intro: 'Vandaag leren we groeten. Zo begroet je iemand op Curaçao.',
  P: [
    ['Bon dia', 'Goedemorgen', '☀️'], // pap: verified
    ['Bon tardi', 'Goedemiddag', '🌤️'], // pap: verified
    ['Bon nochi', 'Goedenavond / goedenacht', '🌙'], // pap: needs family check
    ['Danki', 'Dank je', '🙏'], // pap: verified
    ['Masha danki', 'Heel erg bedankt', '💖'], // pap: needs family check
    ['Ayó', 'Dag! / Doei!', '👋'], // pap: verified
    ['Bon bini', 'Welkom', '🎉'], // pap: needs family check
    ['Por fabor', 'Alsjeblieft', '🥺'] // pap: needs family check
  ],
  S: [
    ['Bon dia, wela! Kon ta bai?', 'Goedemorgen, oma! Hoe gaat het?', 'Bon dia'], // pap: needs family check
    ['Mi ta bon, danki.', 'Goed, dank je.', 'danki'], // pap: needs family check
    ['Masha danki, wela!', 'Heel erg bedankt, oma!', 'Masha danki'], // pap: needs family check
    ['Bon nochi, tata!', 'Goedenavond, papa!', 'Bon nochi'] // pap: needs family check
  ] });

wordTopic('getallen', { naam: 'getallen', m: M0, t: ['Tellen van 1 tot 10', 'Getallen in een zin', 'Alle getallen mixen'], intro: 'Vandaag tellen we in het Papiamentu. Gebruik je vingers!',
  P: [
    ['un', '1', '1️⃣'], // pap: verified
    ['dos', '2', '2️⃣'], // pap: verified
    ['tres', '3', '3️⃣'], // pap: verified
    ['kuater', '4', '4️⃣'], // pap: verified
    ['sinku', '5', '5️⃣'], // pap: verified
    ['seis', '6', '6️⃣'], // pap: verified
    ['shete', '7', '7️⃣'], // pap: verified
    ['ocho', '8', '8️⃣'], // pap: verified
    ['nuebe', '9', '9️⃣'], // pap: verified
    ['dies', '10', '🔟'] // pap: verified
  ],
  S: [
    ['Mi tin dies aña.', 'Ik ben tien jaar.', 'dies'], // pap: needs family check
    ['Mi tin dos ruman.', 'Ik heb twee broers of zussen.', 'dos'], // pap: needs family check
    ['Mi tin sinku buki.', 'Ik heb vijf boeken.', 'sinku'], // pap: needs family check
    ['Mi tin kuater kabritu.', 'Ik heb vier geiten.', 'kuater'] // pap: needs family check
  ] });

wordTopic('kleuren', { naam: 'kleuren', m: M0, t: ['De kleuren leren', 'Kleuren in een zin', 'Alle kleuren mixen'], intro: 'Vandaag leren we kleuren, net als de huizen van Willemstad.',
  intro2: 'In het Papiamentu komt de kleur áchter het woord.',
  P: [
    ['kòrá', 'rood', '🔴'], // pap: verified
    ['blou', 'blauw', '🔵'], // pap: verified
    ['hel', 'geel', '🟡'], // pap: verified
    ['bèrdè', 'groen', '🟢'], // pap: verified
    ['pretu', 'zwart', '⚫'], // pap: verified
    ['blanku', 'wit', '⚪'], // pap: verified
    ['maron', 'bruin', '🟤'], // pap: verified
    ['oraño', 'oranje', '🟠'] // pap: verified
  ],
  S: [
    ['Un kachó pretu.', 'Een zwarte hond.', 'pretu'], // pap: needs family check
    ['Un flor kòrá.', 'Een rode bloem.', 'kòrá'], // pap: needs family check
    ['Un kas blanku.', 'Een wit huis.', 'blanku'], // pap: needs family check
    ['Un buriku maron.', 'Een bruine ezel.', 'maron'] // pap: needs family check
  ] });

wordTopic('familie', { naam: 'familie', m: M0, t: ['Mijn familie', 'Familie in een zin', 'Alle familie mixen'], intro: 'Vandaag leren we de woordjes voor je familie.',
  P: [
    ['mama', 'mama', '👩'], // pap: verified
    ['tata', 'papa', '👨'], // pap: verified
    ['wela', 'oma', '👵'], // pap: verified
    ['welo', 'opa', '👴'], // pap: verified
    ['tanta', 'tante', '👩‍🦱'], // pap: verified
    ['tio', 'oom', '👨‍🦱'], // pap: verified
    ['ruman', 'broer of zus', '🧒'], // pap: verified
    ['bebi', 'baby', '👶'] // pap: verified
  ],
  S: [
    ['Mi tin un ruman.', 'Ik heb een broer of zus.', 'ruman'], // pap: needs family check
    ['Mi wela ta biba na Kòrsou.', 'Mijn oma woont op Curaçao.', 'wela'], // pap: needs family check
    ['Mi stima mi mama.', 'Ik hou van mijn mama.', 'mama'], // pap: needs family check
    ['Mi tata ta kontentu.', 'Mijn papa is blij.', 'tata'] // pap: needs family check
  ] });

wordTopic('eten', { naam: 'eten en drinken', m: M0, t: ['Lekker eten', 'Eten in een zin', 'Alle eten mixen'], intro: 'Vandaag leren we woordjes over eten en drinken. Dushi!',
  P: [
    ['pan', 'brood', '🍞'], // pap: verified
    ['keshi', 'kaas', '🧀'], // pap: verified
    ['piská', 'vis', '🐟'], // pap: verified
    ['aros', 'rijst', '🍚'], // pap: verified
    ['funchi', 'maïspap', '🌽'], // pap: verified
    ['pastechi', 'gevuld pasteitje', '🥟'], // pap: verified
    ['awa', 'water', '💧'], // pap: verified
    ['lechi', 'melk', '🥛'] // pap: verified
  ],
  S: [
    ['Mi ke awa, por fabor.', 'Ik wil water, alsjeblieft.', 'awa'], // pap: needs family check
    ['Mi ta kome pastechi.', 'Ik eet pastechi.', 'pastechi'], // pap: needs family check
    ['Mi ta bebe lechi.', 'Ik drink melk.', 'lechi'], // pap: needs family check
    ['Mi ta kome funchi ku piská.', 'Ik eet funchi met vis.', 'piská'] // pap: needs family check
  ] });

wordTopic('dieren', { naam: 'dieren', m: M0, t: ['Dieren van het eiland', 'Dieren in een zin', 'Alle dieren mixen'], intro: 'Vandaag leren we dieren die je op Curaçao ziet.',
  P: [
    ['kachó', 'hond', '🐶'], // pap: verified
    ['kabritu', 'geit', '🐐'], // pap: verified
    ['baka', 'koe', '🐄'], // pap: verified
    ['kabai', 'paard', '🐴'], // pap: verified
    ['yuana', 'leguaan', '🦎'], // pap: verified
    ['buriku', 'ezel', '🫏'], // pap: verified
    ['kangreu', 'krab', '🦀'], // pap: verified
    ['flamingo', 'flamingo', '🦩'] // pap: verified
  ],
  S: [
    ['Mi tin un kachó.', 'Ik heb een hond.', 'kachó'], // pap: needs family check
    ['E kabritu ta kome.', 'De geit eet.', 'kabritu'], // pap: needs family check
    ['Un buriku ta drumi.', 'Een ezel slaapt.', 'buriku'], // pap: needs family check
    ['Mi tin un kabai.', 'Ik heb een paard.', 'kabai'] // pap: needs family check
  ] });

wordTopic('dagen', { naam: 'dagen en tijd', m: M0, t: ['De dagen van de week', 'Dagen in een zin', 'Dagen en maanden mixen'], intro: 'Vandaag leren we de dagen. Ze beginnen allemaal met dja.',
  intro2: 'Nu gebruiken we dagen in een zin.',
  P: [
    ['djaluna', 'maandag', '🌙'], // pap: verified
    ['djamars', 'dinsdag', '📘'], // pap: verified
    ['djarason', 'woensdag', '📗'], // pap: verified
    ['djaweps', 'donderdag', '📙'], // pap: verified
    ['djabièrnè', 'vrijdag', '🎈'], // pap: verified
    ['djasabra', 'zaterdag', '🎉'], // pap: verified
    ['djadumingu', 'zondag', '☀️'], // pap: verified
    ['awe', 'vandaag', '📍'], // pap: verified
    ['ayera', 'gisteren', '⬅️'], // pap: verified
    ['mañan', 'morgen', '➡️'] // pap: verified
  ],
  M: [
    ['yanüari', 'januari', '❄️'], // pap: verified
    ['mart', 'maart', '🌱'], // pap: verified
    ['aprel', 'april', '🌷'], // pap: verified
    ['mei', 'mei', '🌸'], // pap: verified
    ['yüni', 'juni', '🌞'], // pap: verified
    ['desèmber', 'december', '🎄'] // pap: verified
  ],
  S: [
    ['Awe ta djaluna.', 'Vandaag is het maandag.', 'djaluna'], // pap: needs family check
    ['Mañan ta djamars.', 'Morgen is het dinsdag.', 'djamars'], // pap: needs family check
    ['Ayera mi a hunga.', 'Gisteren heb ik gespeeld.', 'ayera'], // pap: needs family check
    ['Djasabra nos ta hunga.', 'Op zaterdag spelen wij.', 'djasabra'] // pap: needs family check
  ] });

wordTopic('zinnen', { naam: 'zinnetjes', m: M0, t: ['Zinnetjes voor thuis', 'Het woordje in de zin', 'Alle zinnetjes mixen'], intro: 'Vandaag leren we hele zinnetjes. Verras je familie ermee!',
  intro2: 'Nu zoeken we het belangrijke woordje in de zin.',
  P: [
    ['Mi stima bo.', 'Ik hou van jou.', '💕'], // pap: needs family check
    ['Mi tin hamber.', 'Ik heb honger.', '🍽️'], // pap: needs family check
    ['Mi tin sed.', 'Ik heb dorst.', '🥤'], // pap: needs family check
    ['Mi ta kontentu.', 'Ik ben blij.', '😄'], // pap: needs family check
    ['Mi ta kansá.', 'Ik ben moe.', '😴'], // pap: needs family check
    ['Ban hunga!', 'Laten we spelen!', '⚽'], // pap: needs family check
    ['Mi no sa.', 'Ik weet het niet.', '🤷'], // pap: needs family check
    ['Unda bo ta?', 'Waar ben je?', '📍'] // pap: needs family check
  ],
  Wd: [
    ['hamber', 'honger'], // pap: needs family check
    ['sed', 'dorst'], // pap: needs family check
    ['kansá', 'moe'], // pap: needs family check
    ['kontentu', 'blij'], // pap: needs family check
    ['hunga', 'spelen'] // pap: needs family check
  ],
  S: [
    ['Mi tin hamber.', 'Ik heb honger.', 'hamber'], // pap: needs family check
    ['Mi tin sed.', 'Ik heb dorst.', 'sed'], // pap: needs family check
    ['Mi ta kansá.', 'Ik ben moe.', 'kansá'], // pap: needs family check
    ['Ban hunga!', 'Laten we spelen!', 'hunga'] // pap: needs family check
  ] });

/* ---------------------------------------------------------------
   2. GRAMMATIKA: Wie – Wanneer – Wat
   --------------------------------------------------------------- */
const PRN = [
  ['mi', 'ik', '🙋'], // pap: needs family check
  ['bo', 'jij', '👉'], // pap: needs family check
  ['e', 'hij of zij', '🧑'], // pap: needs family check
  ['nos', 'wij', '👭'], // pap: needs family check
  ['boso', 'jullie', '🫵'], // pap: needs family check
  ['nan', 'zij (meer mensen)', '👥'] // pap: needs family check
];
// [Papiamentu, hele werkwoord, ik-vorm, voltooid deelwoord]
const VB = [
  ['kome', 'eten', 'eet', 'gegeten'], // pap: needs family check
  ['bebe', 'drinken', 'drink', 'gedronken'], // pap: needs family check
  ['hunga', 'spelen', 'speel', 'gespeeld'], // pap: needs family check
  ['kanta', 'zingen', 'zing', 'gezongen'], // pap: needs family check
  ['lesa', 'lezen', 'lees', 'gelezen'], // pap: needs family check
  ['drumi', 'slapen', 'slaap', 'geslapen'], // pap: needs family check
  ['baila', 'dansen', 'dans', 'gedanst'] // pap: needs family check
];
const TM = [
  ['ta', 'nu'], // pap: needs family check
  ['a', 'al gebeurd'], // pap: needs family check
  ['lo', 'straks'], // pap: needs family check
  ['tabata', 'was bezig'] // pap: needs family check
];
const PLUR = [
  ['kachó', 'hond', 'honden'], // pap: verified (kachó); -nan needs family check
  ['buki', 'boek', 'boeken'], // pap: needs family check
  ['mucha', 'kind', 'kinderen'], // pap: needs family check
  ['kas', 'huis', 'huizen'], // pap: needs family check
  ['baka', 'koe', 'koeien'], // pap: verified (baka); -nan needs family check
  ['para', 'vogel', 'vogels'] // pap: verified (para); -nan needs family check
];
const NOUN = [
  ['kachó', 'hond', 'de'], // pap: verified
  ['kas', 'huis', 'het'], // pap: needs family check
  ['flor', 'bloem', 'de'], // pap: needs family check
  ['buriku', 'ezel', 'de'], // pap: verified
  ['kabai', 'paard', 'het'] // pap: verified
];
const COL = [
  ['pretu', 'zwart', 'zwarte'], // pap: verified
  ['blanku', 'wit', 'witte'], // pap: verified
  ['kòrá', 'rood', 'rode'], // pap: verified
  ['blou', 'blauw', 'blauwe'], // pap: verified
  ['maron', 'bruin', 'bruine'], // pap: verified
  ['bèrdè', 'groen', 'groene'] // pap: verified
];
const pzin = (pr, V, tm) => `${up(pr)} ${tm} ${V[0]}`; // pap: needs family check (patroon Wie – Wanneer – Wat)
const nzin = (pr, V, tm) => {
  const ik = pr === 'mi';
  if (tm === 'ta') return `${ik ? 'ik' : 'wij'} ${ik ? V[2] : V[1]}`;
  if (tm === 'a') return `${ik ? 'ik heb' : 'wij hebben'} ${V[3]}`;
  if (tm === 'lo') return `${ik ? 'ik ga' : 'wij gaan'} ${V[1]}`;
  return `${ik ? 'ik was' : 'wij waren'} aan het ${V[1]}`;
};
const GH = 'Wie? Zoek het voornaamwoord. Wanneer? Zoek het tijdwoord. Wat? Het werkwoord blijft gelijk.';
const gWho = (i, vi, pos, k) => {
  const [p, n] = PRN[i], V = VB[vi], W = pick(PRN, i, k || 2, 0);
  return Qc(`Wie is bedoeld in <b class="pap">${up(p)} ta ${V[0]}</b>?`, n, W.map(x => x[1]), pos,
    'Wie? Zoek het voornaamwoord: mi, bo, e, nos, boso of nan.', `Wie? <b class="pap">${p}</b> betekent <b>${n}</b>.`,
    foMap(W.map(x => x[1]), w => `Bijna! ${w} is <b class="pap">${W.find(x => x[1] === w)[0]}</b>. Wie? Kijk nog eens naar het eerste woordje.`));
};
const gNp = (i, pos, k) => {
  const [p, n] = PRN[i], W = pick(PRN, i, k || 2, 1);
  return Qc(`Hoe zeg je <b>${n}</b>?`, p, W.map(x => x[0]), pos, 'Wie? Denk aan mi, bo, e, nos, boso en nan.', `Wie? <b>${n}</b> is <b class="pap">${p}</b>.`,
    foMap(W.map(x => x[0]), w => `Bijna! <b class="pap">${w}</b> betekent ${W.find(x => x[0] === w)[1]}. Wie? Kijk nog eens.`), 'pap');
};
const gTijd = (pr, vi, tm, pos) => {
  const V = VB[vi], oth = TM.map(x => x[0]).filter(x => x !== tm && !(tm === 'lo' && x === 'ta')).slice(0, 2);
  return Qc(`Hoe zeg je: <b>${nzin(pr, V, tm)}</b>?`, pzin(pr, V, tm), oth.map(t => pzin(pr, V, t)), pos,
    'Wanneer? Zoek het tijdwoord: ta = nu, a = al gebeurd, lo = straks, tabata = was bezig.',
    `Wie? <b class="pap">${pr}</b>. Wanneer? <b class="pap">${tm}</b>. Wat? <b class="pap">${V[0]}</b>. Dus: <b class="pap">${pzin(pr, V, tm)}</b>.`,
    foMap(oth.map(t => pzin(pr, V, t)), w => { const t = w.split(' ')[1]; return `Bijna! <b class="pap">${w}</b> betekent: ${nzin(pr, V, t)}. Wanneer? Kijk nog eens naar het tijdwoord.`; }), 'pap');
};
const gWelke = (pr, vi, tm, pos) => {
  const V = VB[vi], t = TM.find(x => x[0] === tm), W = TM.filter(x => x[0] !== tm).slice(0, 2);
  return Qc(`<b class="pap">${pzin(pr, V, tm)}</b><br>Wanneer gebeurt dit?`, t[1], W.map(x => x[1]), pos,
    'Wanneer? Zoek het tijdwoord vóór het werkwoord.', `Wanneer? <b class="pap">${tm}</b> betekent: ${t[1]}. Dus: ${nzin(pr, V, tm)}.`,
    foMap(W.map(x => x[1]), w => `Bijna! ${w} hoort bij <b class="pap">${W.find(x => x[1] === w)[0]}</b>. Wanneer? Zoek het tijdwoord.`));
};
const gUitg = (vi, pos) => {
  const v = VB[vi][0];
  return Qc(`<b class="pap">Mi ta ${v}, bo ta ${v}, nos ta ${v}.</b><br>Wat valt op bij het werkwoord?`, 'Het werkwoord blijft hetzelfde', ['Het werkwoord krijgt een uitgang', 'Het werkwoord valt weg'], pos,
    'Wat? Kijk naar het werkwoord. Verandert het?', `Wat? <b class="pap">${v}</b> blijft altijd <b class="pap">${v}</b>. Alleen Wie en Wanneer veranderen.`,
    { 'Het werkwoord krijgt een uitgang': 'Bijna! In het Nederlands wel (eet, eten), in het Papiamentu niet. Kijk nog eens naar kome, kome, kome.', 'Het werkwoord valt weg': 'Kijk nog eens… het werkwoord staat er drie keer in.' });
};
const gNo = (pr, vi, pos) => {
  const V = VB[vi], ik = pr === 'mi', good = `${up(pr)} no ta ${V[0]}`, w1 = `${up(pr)} ta no ${V[0]}`, w2 = `No ${pr} ta ${V[0]}`;
  return Qc(`Hoe zeg je: <b>${ik ? 'ik' : 'wij'} ${ik ? V[2] : V[1]} niet</b>?`, good, [w1, w2], pos, 'Wie? Wanneer? Wat? Zet no vóór het tijdwoord.',
    `<b class="pap">${good}</b>. Het woordje <b class="pap">no</b> staat vóór het tijdwoord <b class="pap">ta</b>.`,
    { [w1]: 'Bijna! no staat vóór ta, niet erna. Wie – no – Wanneer – Wat.', [w2]: 'Bijna! no staat niet helemaal vooraan, maar vóór het tijdwoord.' }, 'pap');
};
const gMeer = (i, pos) => {
  const [ev, nl, nlm] = PLUR[i], good = ev + 'nan', w1 = 'nan ' + ev, w2 = ev;
  return Qc(`<b class="pap">${ev}</b> = ${nl}. Hoe zeg je <b>${nlm}</b>?`, good, [w1, w2], pos, 'Meer dan één? Plak er -nan áchter.',
    `<b class="pap">${good}</b> = ${nlm}. Je plakt <b class="pap">-nan</b> achter het woord.`,
    { [w1]: 'Bijna! nan staat áchter het woord, niet ervoor.', [w2]: 'Bijna! Dat is nog maar één. Plak er -nan achter.' }, 'pap');
};
const gKleur = (ni, ci, pos) => {
  const n = NOUN[ni], c = COL[ci], nlA = n[2] === 'het' ? c[1] : c[2], good = `un ${n[0]} ${c[0]}`, w1 = `un ${c[0]} ${n[0]}`, w2 = `e ${n[0]} ${c[0]}`;
  return Qc(`Hoe zeg je: <b>een ${nlA} ${n[1]}</b>?`, good, [w1, w2], pos, 'In het Papiamentu komt het bijvoeglijk naamwoord áchter het zelfstandig naamwoord.',
    `<b class="pap">${good}</b>. De kleur staat áchter het woord. <b class="pap">un</b> = een.`,
    { [w1]: 'Bijna! In het Nederlands staat de kleur voor het woord, in het Papiamentu áchter.', [w2]: 'Bijna! e betekent de of het. Je zoekt een: un.' }, 'pap');
};
const zs = (say, w, jouw, rol) => Object.assign({ say, model: 'zin', st: { woorden: w, rol: rol || { 0: 'ow' } } }, jouw ? { jouw } : {});
const gw = ['papiamentu/groeten', 'papiamentu/familie'];
const warmG = [{ gen: gw[0], diff: 'easy' }, { gen: gw[1], diff: 'easy' }];

const g1 = LS('gram-1', 'Wie? mi, bo, e, nos, boso, nan', 'Ik ken de zes voornaamwoorden.', warmG,
  [tekst('Elke zin begint met de vraag: Wie?', '🙋', 'Wie?'),
    zs('Wie? Mi betekent ik. Mi ta kome: ik eet.', ['Mi', 'ta', 'kome']), // pap: needs family check
    zs('Wie? Bo betekent jij.', ['Bo', 'ta', 'kome']), // pap: needs family check
    zs('Wie? E betekent hij of zij.', ['E', 'ta', 'kome']), // pap: needs family check
    zs('Wie? Nos betekent wij.', ['Nos', 'ta', 'kome']), // pap: needs family check
    zs('Wie? Boso betekent jullie.', ['Boso', 'ta', 'kome'], jouwOf('Wat betekent boso?', 'jullie', ['wij', 'ik'], 0)), // pap: needs family check
    zs('Wie? Nan betekent zij, met meer mensen.', ['Nan', 'ta', 'kome'], jouwOf('Hoe zeg je wij?', 'nos', ['nan', 'mi'], 1))], // pap: needs family check
  [{ stap: 'Wie? Zoek het voornaamwoord', q: gWho(0, 0, 0) }, { stap: 'Wie? Zoek het voornaamwoord', q: gWho(3, 1, 1) }, { stap: 'Wie? Zoek het voornaamwoord', q: gNp(4, 2) }],
  [gWho(1, 2, 0), gNp(5, 1), gWho(2, 3, 2)],
  [tekst('Wie? Mi is ik. Jij zegt het over jezelf.', '🙋', 'mi = ik'), zs('Wie? Mi is ik. Mi ta kome.', ['Mi', 'ta', 'kome'])], // pap: needs family check
  [gWho(0, 0, 0, 1), gNp(3, 1, 1), gWho(1, 1, 1, 1)],
  { gen: 'papiamentu/grammatika', diff: 'easy', n: 6 },
  { vraag: 'Wat is de eerste vraag van Wie – Wanneer – Wat?', opties: ['Wie?', 'Wanneer?', 'Wat?'], goed: 0 });

const g2 = LS('gram-2', 'Wanneer? ta, a, lo en tabata', 'Ik kies het goede tijdwoordje.', warmG,
  [tekst('Na Wie komt Wanneer. Een klein woordje vertelt het.', '⏰', 'Wanneer?'),
    zs('Wie? Mi. Wanneer? Ta: nu. Wat? Kome: eten.', ['Mi', 'ta', 'kome']), // pap: needs family check
    zs('Wanneer? A: al gebeurd. Kome blijft kome.', ['Mi', 'a', 'kome']), // pap: needs family check
    zs('Wanneer? Lo: straks. Ik ga eten.', ['Mi', 'lo', 'kome']), // pap: needs family check
    zs('Wanneer? Tabata: ik was bezig met eten.', ['Mi', 'tabata', 'kome']), // pap: needs family check
    zs('Wie? Nos. Wat? Nog steeds kome. Het verandert niet!', ['Nos', 'ta', 'kome'], jouwOf('Wat verandert er aan kome?', 'Niets', ['Het krijgt -en', 'Het wordt eet'], 0)), // pap: needs family check
    tekst('Nederlands: ik eet, wij eten. Papiamentu: kome, kome.', '🎉', 'Wat? Geen uitgang!')], // pap: needs family check
  [{ stap: 'Wanneer? Zoek het tijdwoord', q: gTijd('mi', 0, 'ta', 0) }, { stap: 'Wanneer? Zoek het tijdwoord', q: gWelke('mi', 5, 'a', 1) }, { stap: 'Wat? Het werkwoord blijft gelijk', q: gUitg(0, 2) }],
  [gTijd('nos', 2, 'lo', 1), gWelke('nos', 3, 'tabata', 2), gTijd('mi', 4, 'a', 0)],
  [tekst('Wanneer? Ta is nu. A is al gebeurd.', '⏰', 'ta = nu, a = al gebeurd'), zs('Wanneer? A: al gebeurd.', ['Mi', 'a', 'kome'])], // pap: needs family check
  [gTijd('mi', 0, 'ta', 0), gWelke('mi', 0, 'lo', 1), gTijd('mi', 1, 'a', 2)],
  [{ gen: 'papiamentu/grammatika', diff: 'easy', n: 3 }, { gen: 'papiamentu/grammatika', diff: 'medium', n: 3 }],
  { vraag: 'Wat verandert er bij kome in: mi ta kome, nos ta kome?', opties: ['Niets, kome blijft kome', 'Kome krijgt -en', 'Kome wordt eet'], goed: 0 }, 'pap-geen-uitgang'); // pap: needs family check

const g3 = LS('gram-3', 'Niet: no voor het tijdwoord', 'Ik zeg met no dat iets niet gebeurt.', warmG,
  [tekst('Wil je zeggen dat iets niet gebeurt? Dan komt no erbij.', '🚫', 'no = niet'),
    zs('Wie? Mi. Wanneer? Ta. Wat? Kome.', ['Mi', 'ta', 'kome']), // pap: needs family check
    zs('Niet? Zet no vóór het tijdwoord ta.', ['Mi', 'no', 'ta', 'kome']), // pap: needs family check
    zs('Wie? Mi. Niet? No. Wanneer? A. Wat? Drumi.', ['Mi', 'no', 'a', 'drumi'], jouwOf('Waar staat no?', 'vóór het tijdwoord', ['achter het werkwoord', 'helemaal vooraan'], 0)), // pap: needs family check
    tekst('Nederlands: ik eet niet. Niet staat achter eet.', '🇳🇱', 'Papiamentu: no komt eerder'),
    zs('Wie? Nos. Niet? No. Wanneer? Ta. Wat? Hunga.', ['Nos', 'no', 'ta', 'hunga'])], // pap: needs family check
  [{ stap: 'Wie? Zoek het voornaamwoord', q: gWho(3, 2, 1) }, { stap: 'Wanneer? Zoek het tijdwoord', q: gNo('mi', 0, 0) }, { stap: 'Wat? Het werkwoord blijft gelijk', q: gNo('nos', 5, 2) }],
  [gNo('mi', 3, 1), gNo('nos', 1, 0), gTijd('mi', 5, 'ta', 2)],
  [tekst('Niet? Zet no vóór het tijdwoord.', '🚫', 'Mi no ta kome'), zs('Niet? No staat vóór ta.', ['Mi', 'no', 'ta', 'kome'])], // pap: needs family check
  [gNo('mi', 0, 0), gNo('mi', 4, 1), gNo('nos', 6, 2)],
  { gen: 'papiamentu/grammatika', diff: 'medium', n: 6 },
  { vraag: 'Waar staat no in: Mi no ta kome?', opties: ['Vóór het tijdwoord', 'Achter het werkwoord', 'Helemaal vooraan'], goed: 0 }); // pap: needs family check

const g4 = LS('gram-4', 'Meer dan één: -nan', 'Ik maak een meervoud met -nan.', warmG,
  [tekst('Meer dan één? In het Papiamentu plak je er -nan achter.', '🐶🐶', 'meervoud'),
    { say: 'Eén hond is kachó.', model: 'woord', st: { delen: ['kachó'], kleur: { 0: 'klank' } } }, // pap: verified
    { say: 'Meer honden? Kachó plus nan: kachónan.', model: 'woord', st: { delen: ['kachó', 'nan'], kleur: { 0: 'klank', 1: 'regel' }, label: { 1: 'meer dan één' } } }, // pap: needs family check
    { say: 'Eén boek is buki. Boeken zijn bukinan.', model: 'woord', st: { delen: ['buki', 'nan'], kleur: { 0: 'klank', 1: 'regel' }, label: { 1: 'meer dan één' } }, jouw: jouwOf('Hoe zeg je kinderen?', 'muchanan', ['nan mucha', 'mucha'], 0) }, // pap: needs family check
    tekst('Nederlands: hond, honden. Boek, boeken. Papiamentu: altijd -nan.', '🇳🇱', 'honden, boeken, kinderen'),
    zs('Wie? Nan. Wanneer? Ta. Wat? Drumi: de kachónan slapen.', ['E', 'kachónan', 'ta', 'drumi'], jouwOf('Welk woord is meer dan één?', 'kachónan', ['kachó', 'drumi'], 1), {}), // pap: needs family check
    tekst('Let op: na een getal zoals dos blijft het woord vaak gelijk.', '2️⃣', 'dos kachó')], // pap: needs family check
  [{ stap: 'Wie? Zoek het voornaamwoord', q: gMeer(0, 0) }, { stap: 'Wat? Het werkwoord blijft gelijk', q: gMeer(1, 1) }, { stap: 'Wie? Zoek het voornaamwoord', q: gMeer(2, 2) }],
  [gMeer(3, 1), gMeer(4, 2), gMeer(5, 0)],
  [tekst('Meer dan één? Plak er -nan achter.', '🐶🐶', 'kachó → kachónan'), { say: 'Kachó wordt kachónan.', model: 'woord', st: { delen: ['kachó', 'nan'], kleur: { 0: 'klank', 1: 'regel' } } }], // pap: needs family check
  [gMeer(0, 0), gMeer(1, 1), gMeer(4, 2)],
  [gMeer(0, 1), gMeer(2, 0), gMeer(3, 2), gMeer(5, 1), { gen: 'papiamentu/grammatika', diff: 'medium', n: 2 }],
  { vraag: 'Hoe maak je van kachó meer honden?', opties: ['kachónan', 'nan kachó', 'kachós'], goed: 0 }, 'pap-meervoud'); // pap: needs family check

const g5 = LS('gram-5', 'De kleur komt erachter', 'Ik bouw zinnen met een kleurwoord.', warmG,
  [tekst('Een kleur komt in het Papiamentu áchter het woord.', '🎨', 'un kachó pretu'), // pap: needs family check
    zs('Een zwarte hond: un kachó pretu.', ['Un', 'kachó', 'pretu'], null, { 1: 'ow' }), // pap: needs family check
    zs('Een rode bloem: un flor kòrá.', ['Un', 'flor', 'kòrá'], null, { 1: 'ow' }), // pap: needs family check
    zs('Nederlands zegt eerst de kleur. Papiamentu zegt hem erachter.', ['Un', 'kas', 'blanku'], jouwOf('Hoe zeg je een wit huis?', 'un kas blanku', ['un blanku kas', 'e kas blanku'], 0), { 1: 'ow' }), // pap: needs family check
    zs('Wie? E kachó pretu. Wanneer? Ta. Wat? Drumi.', ['E', 'kachó', 'pretu', 'ta', 'drumi'], null, { 1: 'ow' }), // pap: needs family check
    zs('Wie? Nos. Wanneer? A. Wat? Hunga. Alles samen!', ['Nos', 'a', 'hunga'], jouwOf('Wat betekent a?', 'al gebeurd', ['straks', 'nu'], 0), { 0: 'ow' })], // pap: needs family check
  [{ stap: 'Wie? Zoek het voornaamwoord', q: gKleur(0, 0, 0) }, { stap: 'Wanneer? Zoek het tijdwoord', q: gTijd('nos', 2, 'a', 1) }, { stap: 'Wat? Het werkwoord blijft gelijk', q: gKleur(2, 2, 2) }],
  [gKleur(1, 1, 1), gKleur(3, 4, 2), gTijd('mi', 5, 'lo', 0)],
  [tekst('De kleur komt áchter het woord.', '🎨', 'un kachó pretu'), zs('Un kachó pretu.', ['Un', 'kachó', 'pretu'], null, { 1: 'ow' })], // pap: needs family check
  [gKleur(0, 0, 0), gKleur(2, 2, 1), gKleur(4, 4, 2)],
  [{ gen: 'papiamentu/grammatika', diff: 'medium', n: 3 }, { gen: 'papiamentu/grammatika', diff: 'hard', n: 3 }],
  { vraag: 'Welke zin is goed voor een rode bloem?', opties: ['un flor kòrá', 'un kòrá flor', 'e flor kòrá'], goed: 0 }); // pap: needs family check

registerLes('papiamentu/grammatika', {
  aanpak: { naam: 'De Wie – Wanneer – Wat-aanpak', ezel: 'Wie – Wanneer – Wat',
    stappen: ['Wie? Zoek het voornaamwoord', 'Wanneer? Zoek het tijdwoord', 'Wat? Het werkwoord blijft gelijk'],
    voorbeeld: { som: 'Mi a kome pastechi', regels: ['Wie? mi = ik', 'Wanneer? a = al gebeurd', 'Wat? kome = eten (blijft kome)', 'Dus: ik heb pastechi gegeten ✓'] } }, // pap: needs family check
  lessen: [g1, g2, g3, g4, g5],
  proef: { n: 10, gen: ['papiamentu/grammatika'], mix: ['papiamentu/woordbank', 'papiamentu/zinnen'],
    items: [gWho(3, 0, 0), gNp(4, 1), gTijd('mi', 0, 'a', 2), gTijd('nos', 2, 'lo', 0), gWelke('mi', 4, 'tabata', 1), gUitg(2, 0), gNo('mi', 5, 1), gMeer(0, 2), gMeer(2, 0), gKleur(2, 2, 1)] }
});

/* ---------------------------------------------------------------
   3. WEETJES OVER CURAÇAO
   Bronnen: bestaande weetjes in de app; Britannica en Wikipedia (vlag: 2 juli 1984, twee sterren);
   Rijksdienst voor het Cultureel Erfgoed en Structurae (Emmabrug 1888, drijvende zwaaibrug).
   --------------------------------------------------------------- */
const WF = [
  ['Wat is de hoofdstad van Curaçao?', 'Willemstad', ['Oranjestad', 'Kralendijk'], 'De hoofdstad is Willemstad. Oranjestad ligt op Aruba en Kralendijk op Bonaire.', '🏙️', 'De hoofdstad van Curaçao is Willemstad.'],
  ['Welke eilanden noemen we de ABC-eilanden?', 'Aruba, Bonaire en Curaçao', ['Amerika, Brazilië en Canada', 'Ameland, Borkum en Cadzand'], 'A van Aruba, B van Bonaire en C van Curaçao.', '🏝️', 'Aruba, Bonaire en Curaçao heten samen de ABC-eilanden.'],
  ['In welke zee ligt Curaçao?', 'de Caraïbische Zee', ['de Noordzee', 'de Middellandse Zee'], 'Curaçao ligt in de warme Caraïbische Zee, vlak bij Venezuela.', '🌊', 'Curaçao ligt in de warme Caraïbische Zee.'],
  ['Hoe heet Curaçao in het Papiamentu?', 'Kòrsou', ['Dushi', 'Pastechi'], 'In het Papiamentu heet Curaçao Kòrsou.', '🗺️', 'In het Papiamentu heet Curaçao Kòrsou.'], // pap: needs family check
  ['Welke kleuren heeft de vlag van Curaçao?', 'blauw met een gele streep en witte sterren', ['rood, wit en blauw', 'groen, geel en rood'], 'De vlag is blauw met een gele streep en twee witte sterren.', '🏳️', 'De vlag van Curaçao is blauw met een gele streep.'],
  ['Waar staan de twee witte sterren meestal voor?', 'Curaçao en Klein Curaçao', ['de zon en de maan', 'papa en mama'], 'Meestal wordt uitgelegd dat de sterren staan voor Curaçao en het kleine eiland Klein Curaçao.', '⭐', 'De twee witte sterren staan meestal voor Curaçao en Klein Curaçao.'],
  ['Wanneer is Dia di Bandera, de dag van de vlag?', '2 juli', ['25 december', '1 januari'], 'Op 2 juli 1984 werd de vlag van Curaçao ingevoerd. Daarom vieren ze Dia di Bandera op 2 juli.', '🎌', 'Op 2 juli is het Dia di Bandera, de vlagdag.'], // pap: needs family check
  ['Wat is bijzonder aan de Koningin Emmabrug?', 'Hij drijft en zwaait open voor schepen', ['Hij is van glas', 'Hij loopt onder water'], 'De Emmabrug is een drijvende brug tussen Punda en Otrobanda. De eerste brug werd in 1888 gebouwd.', '🌉', 'De Emmabrug drijft en zwaait open voor schepen.'],
  ['Welk roze dier staat vaak in ondiep zout water op Curaçao?', 'de flamingo', ['de papegaai', 'de roze olifant'], 'Flamingo\'s staan graag in ondiep zout water.', '🦩', 'Flamingo\'s staan graag in ondiep zout water.'], // pap: verified (flamingo)
  ['Welke boom groeit scheef door de wind?', 'de watapana (dividivi)', ['de appelboom', 'de kerstboom'], 'De passaatwind waait steeds uit dezelfde hoek. Daardoor groeit de watapana scheef.', '🌳', 'De watapana, ook dividivi, groeit scheef door de wind.'], // pap: needs family check
  ['Waar wordt funchi van gemaakt?', 'maïsmeel', ['rijst', 'kaas'], 'Funchi is een stevige pap van maïsmeel. Je eet het bij soep of vis.', '🌽', 'Funchi is een stevige pap van maïsmeel.'], // pap: verified (funchi)
  ['Wat is Klein Curaçao?', 'een klein eiland waar niemand woont', ['een kleine stad', 'een snoepje'], 'Klein Curaçao is een eilandje zonder inwoners, met een vuurtoren en strand.', '🏖️', 'Klein Curaçao is een klein eiland waar niemand woont.'],
  ['Wat betekent het woord dushi?', 'lekker, lief of schatje', ['heel snel', 'goedemorgen'], 'Dushi is het bekendste woordje: eten is dushi, en jij ook!', '🍬', 'Dushi betekent lekker, lief of schatje.'], // pap: needs family check
  ['Wat is een pastechi?', 'een gevuld deegpasteitje', ['een soort dans', 'een vis'], 'Een pastechi is een krokant pasteitje met bijvoorbeeld kaas, kip of vlees erin.', '🥟', 'Een pastechi is een gevuld deegpasteitje.'] // pap: verified (pastechi)
];
const fq = (i, pos) => {
  const [v, good, W, uitleg] = WF[i];
  return Qc(v, good, W, pos, 'Lees het weetje. Vertel het in eigen woorden.', `${cap0(good)}. ${uitleg}`, foMap(W, () => `Bijna! Kijk nog eens naar het weetje. ${uitleg}`));
};
const cap0 = s => up(s);
const fsc = (i, jouw) => Object.assign(tekst(WF[i][5], WF[i][4], 'Lees – Vertel – Check'), jouw ? { jouw } : {});
const fj = (i, pos) => { const q = fq(i, pos); return jouwQ(q); };
const wl = (id, titel, doel, intro, emo, f, s, c, ex, z, pip, warm) => LS(id, titel, doel, warm || [{ gen: 'papiamentu/weetjes', diff: 'easy' }, { gen: 'papiamentu/weetjes', diff: 'easy' }],
  [tekst(intro, emo, 'Lees – Vertel – Check'), ...f.map((i, a) => fsc(i, a >= f.length - 2 ? fj(i, a) : null))],
  s.map((i, a) => ({ stap: ['Lees het weetje', 'Vertel het in eigen woorden', 'Check met het plaatje'][a], q: fq(i, a) })),
  c.map((i, a) => fq(i, a + 1)),
  [tekst(`Lees het weetje. ${WF[ex][5]}`, WF[ex][4], WF[ex][1]), fsc(ex)], [fq(ex, 0), fq(s[0], 1), fq(s[1], 2)],
  z.map((i, a) => fq(i, a)).concat([{ gen: 'papiamentu/weetjes', diff: 'medium', n: 3 }]), pip);
registerLes('papiamentu/weetjes', {
  aanpak: { naam: 'De Lees-Vertel-Check-aanpak', ezel: 'Lees – Vertel – Check', stappen: ['Lees het weetje', 'Vertel het in eigen woorden', 'Check met het plaatje'],
    voorbeeld: { som: 'De hoofdstad van Curaçao', regels: ['Lees het weetje: Willemstad', 'Vertel het in eigen woorden: daar staan kleurige huizen', 'Check met het plaatje 🏙️ ✓'] } },
  lessen: [
    wl('weetjes-1', 'Het eiland Curaçao', 'Ik weet waar Curaçao ligt.', 'Vandaag leren we weetjes over het eiland Curaçao.', '🏝️', [0, 1, 2, 3], [0, 1, 2], [3, 0, 2], 0, [0, 1, 2, 3, 1, 2],
      { vraag: 'Wat is de eerste stap van Lees – Vertel – Check?', opties: ['Lees het weetje', 'Check met het plaatje', 'Gokken'], goed: 0 }),
    wl('weetjes-2', 'De vlag en de brug', 'Ik ken de vlag en de Emmabrug.', 'Nu de vlag en de beroemde brug van Willemstad.', '🌉', [4, 5, 6, 7], [4, 5, 6], [7, 4, 6], 7, [4, 5, 6, 7, 5, 4],
      { vraag: 'Wat doe je na "Lees het weetje"?', opties: ['Vertel het in eigen woorden', 'Check met het plaatje', 'Stoppen'], goed: 0 }),
    wl('weetjes-3', 'Dieren, bomen en eten', 'Ik ken weetjes over natuur en eten.', 'Tot slot: flamingo, watapana, funchi en meer.', '🦩', [8, 9, 10, 11], [11, 12, 13], [8, 9, 10], 11, [8, 9, 10, 11, 12, 13],
      { vraag: 'Wat is de laatste stap?', opties: ['Check met het plaatje', 'Lees het weetje', 'Vertel het in eigen woorden'], goed: 0 })
  ],
  proef: { n: 10, gen: ['papiamentu/weetjes'], mix: ['papiamentu/eten', 'papiamentu/dieren'], items: [fq(0, 1), fq(1, 0), fq(2, 2), fq(4, 1), fq(6, 0), fq(7, 2), fq(8, 1), fq(9, 0), fq(11, 2), fq(13, 1)] }
});

/* ---------------------------------------------------------------
   4. ZINNEN BOUWEN (woordbank): Wie – Wanneer – Wat
   --------------------------------------------------------------- */
const ordQ = (s, n) => { const w = s.split(' '); return { kind: 'order', tokens: w, answer: w, text: `Maak de zin: <b>${n}</b>`, hint: `Wie? Wanneer? Wat? Het eerste woord is <b class="pap">${w[0]}</b>.`, explain: `<b class="pap">${s}</b> betekent: ${n}`, answerText: s }; };
const WB1 = [
  ['Mi ta kome pastechi', 'Ik eet pastechi.'], // pap: needs family check
  ['Nos ta hunga ku e kachó', 'Wij spelen met de hond.'], // pap: needs family check
  ['E kachó pretu ta drumi', 'De zwarte hond slaapt.'], // pap: needs family check
  ['Mi ta bebe awa', 'Ik drink water.'] // pap: needs family check
];
const WB2 = [
  ['Mi a kome pastechi', 'Ik heb pastechi gegeten.'], // pap: needs family check
  ['Lo mi bai na Kòrsou', 'Ik ga naar Curaçao.'], // pap: needs family check
  ['Nan tabata baila', 'Zij waren aan het dansen.'], // pap: needs family check
  ['Ayera mi a lesa un buki', 'Gisteren heb ik een boek gelezen.'] // pap: needs family check
];
const WB3 = [
  ['Mi no ta kansá', 'Ik ben niet moe.'], // pap: needs family check
  ['Mi no a drumi', 'Ik heb niet geslapen.'], // pap: needs family check
  ['Nos no ta hunga', 'Wij spelen niet.'], // pap: needs family check
  ['Mi no ta kome', 'Ik eet niet.'] // pap: needs family check
];
const bouw = (say, w, jouw) => Object.assign({ say, model: 'zin', st: { woorden: w, rol: { 0: 'ow' } } }, jouw ? { jouw } : {});
const wbWarm = [{ gen: 'papiamentu/grammatika', diff: 'easy' }, { gen: 'papiamentu/woordbank', diff: 'easy' }];
const wb1 = LS('woordbank-1', 'Een zin in drie stukjes', 'Ik bouw een zin met Wie – Wanneer – Wat.', wbWarm,
  [tekst('Een zin bouw je in drie stukjes. Eerst Wie.', '🧱', 'Wie – Wanneer – Wat'),
    bouw('Wie? Mi: ik.', ['Mi']), // pap: needs family check
    bouw('Wanneer? Ta: nu.', ['Mi', 'ta']), // pap: needs family check
    bouw('Wat? Kome: eten.', ['Mi', 'ta', 'kome']), // pap: needs family check
    bouw('Klaar! Mi ta kome pastechi: ik eet pastechi.', ['Mi', 'ta', 'kome', 'pastechi']), // pap: needs family check
    bouw('Wie? Nos. Wanneer? Ta. Wat? Hunga.', ['Nos', 'ta', 'hunga'], jouwOf('Wat is Wie in deze zin?', 'nos', ['ta', 'hunga'], 0)), // pap: needs family check
    bouw('Pas op: sommige woordjes horen er niet bij!', ['Nos', 'ta', 'hunga', 'ku', 'e', 'kachó'], jouwOf('Wat betekent ta?', 'nu', ['gisteren', 'niet'], 1))], // pap: needs family check
  [{ stap: 'Wie? Zoek het voornaamwoord', q: ordQ(...WB1[0]) }, { stap: 'Wanneer? Zoek het tijdwoord', q: gTijd('mi', 0, 'ta', 1) }, { stap: 'Wat? Het werkwoord blijft gelijk', q: ordQ(...WB1[1]) }],
  [ordQ(...WB1[2]), gTijd('nos', 2, 'ta', 0), ordQ(...WB1[3])],
  [tekst('Wie? Wanneer? Wat? Drie stukjes.', '🧱', 'Mi ta kome'), bouw('Mi ta kome: Wie, Wanneer, Wat.', ['Mi', 'ta', 'kome'])], // pap: needs family check
  [ordQ('Mi ta kome', 'Ik eet.'), gWho(0, 0, 1, 1), ordQ('Mi ta bebe', 'Ik drink.')], // pap: needs family check
  { gen: 'papiamentu/woordbank', diff: 'easy', n: 6 },
  { vraag: 'Welk stukje komt eerst in Wie – Wanneer – Wat?', opties: ['Wie', 'Wat', 'Wanneer'], goed: 0 });
const wb2 = LS('woordbank-2', 'Gisteren, nu en straks', 'Ik bouw zinnen in verschillende tijden.', wbWarm,
  [tekst('Bij Wanneer kies je ta, a, lo of tabata.', '⏰', 'Wanneer?'),
    bouw('Wie? Mi. Wanneer? A: al gebeurd. Wat? Kome.', ['Mi', 'a', 'kome', 'pastechi']), // pap: needs family check
    bouw('Wanneer? Lo: straks. Wie? Mi. Wat? Bai.', ['Lo', 'mi', 'bai', 'na', 'Kòrsou']), // pap: needs family check
    bouw('Wie? Nan. Wanneer? Tabata: was bezig. Wat? Baila.', ['Nan', 'tabata', 'baila'], jouwOf('Wat betekent tabata?', 'was bezig', ['straks', 'nu'], 0)), // pap: needs family check
    bouw('Ayera betekent gisteren. Dus a: Ayera mi a lesa un buki.', ['Ayera', 'mi', 'a', 'lesa', 'un', 'buki'], jouwOf('Welk tijdwoord hoort bij ayera?', 'a', ['lo', 'ta'], 0))], // pap: needs family check
  [{ stap: 'Wie? Zoek het voornaamwoord', q: ordQ(...WB2[0]) }, { stap: 'Wanneer? Zoek het tijdwoord', q: gTijd('mi', 0, 'a', 0) }, { stap: 'Wat? Het werkwoord blijft gelijk', q: ordQ(...WB2[1]) }],
  [ordQ(...WB2[2]), gTijd('nos', 3, 'lo', 1), ordQ(...WB2[3])],
  [tekst('Wanneer? Kies ta, a of lo.', '⏰', 'ta, a, lo, tabata'), bouw('Wanneer? A: al gebeurd.', ['Mi', 'a', 'kome'])], // pap: needs family check
  [ordQ('Mi a kome', 'Ik heb gegeten.'), gTijd('mi', 1, 'a', 2), ordQ('Lo mi kome', 'Ik ga eten.')], // pap: needs family check
  { gen: 'papiamentu/woordbank', diff: 'medium', n: 6 },
  { vraag: 'Welk woordje betekent al gebeurd?', opties: ['a', 'lo', 'ta'], goed: 0 }); // pap: needs family check
const wb3 = LS('woordbank-3', 'Zinnen met no', 'Ik bouw zinnen met no.', wbWarm,
  [tekst('Niet? Dan komt no vóór het tijdwoord.', '🚫', 'Wie – no – Wanneer – Wat'),
    bouw('Wie? Mi. Wanneer? Ta. Wat? Kome.', ['Mi', 'ta', 'kome']), // pap: needs family check
    bouw('Niet? No komt vóór ta.', ['Mi', 'no', 'ta', 'kome']), // pap: needs family check
    bouw('Wie? Mi. Niet? No. Wanneer? A. Wat? Drumi.', ['Mi', 'no', 'a', 'drumi'], jouwOf('Waar staat no?', 'vóór het tijdwoord', ['achter het werkwoord', 'helemaal vooraan'], 0)), // pap: needs family check
    bouw('Wie? Nos. Niet? No. Wanneer? Ta. Wat? Hunga.', ['Nos', 'no', 'ta', 'hunga'])], // pap: needs family check
  [{ stap: 'Wie? Zoek het voornaamwoord', q: ordQ(...WB3[0]) }, { stap: 'Wanneer? Zoek het tijdwoord', q: gNo('mi', 0, 1) }, { stap: 'Wat? Het werkwoord blijft gelijk', q: ordQ(...WB3[1]) }],
  [ordQ(...WB3[2]), gNo('nos', 2, 0), ordQ(...WB3[3])],
  [tekst('Niet? No vóór het tijdwoord.', '🚫', 'Mi no ta kome'), bouw('Wie – no – Wanneer – Wat.', ['Mi', 'no', 'ta', 'kome'])], // pap: needs family check
  [ordQ('Mi no ta kome', 'Ik eet niet.'), gNo('mi', 1, 2), ordQ('Mi no a bebe', 'Ik heb niet gedronken.')], // pap: needs family check
  { gen: 'papiamentu/woordbank', diff: 'hard', n: 6 },
  { vraag: 'Waar zet je no in een zin?', opties: ['Vóór het tijdwoord', 'Achter het werkwoord', 'Helemaal vooraan'], goed: 0 });
registerLes('papiamentu/woordbank', {
  aanpak: { naam: 'De Wie – Wanneer – Wat-aanpak', ezel: 'Wie – Wanneer – Wat',
    stappen: ['Wie? Zoek het voornaamwoord', 'Wanneer? Zoek het tijdwoord', 'Wat? Het werkwoord blijft gelijk'],
    voorbeeld: { som: 'Ik heb pastechi gegeten', regels: ['Wie? mi', 'Wanneer? a', 'Wat? kome pastechi', 'Mi a kome pastechi ✓'] } }, // pap: needs family check
  lessen: [wb1, wb2, wb3],
  proef: { n: 10, gen: ['papiamentu/woordbank'], mix: ['papiamentu/grammatika', 'papiamentu/zinnen'],
    items: [ordQ(...WB1[0]), ordQ(...WB1[3]), gTijd('mi', 0, 'ta', 0), ordQ(...WB2[0]), ordQ(...WB2[2]), gTijd('nos', 1, 'lo', 1), ordQ(...WB3[0]), ordQ(...WB3[1]), gNo('mi', 2, 2), gWho(3, 2, 0)] }
});

/* ---------------------------------------------------------------
   5. LETTERS LEGGEN (letterspap): Zeg – Zoek – Leg – Check
   --------------------------------------------------------------- */
const MK = { a: 'Zeg het woord', b: 'Zoek de klank', c: 'Leg de letters', d: 'Check hardop' };
const KL = { sh: 'sj', ch: 'tsj', dj: 'dj', 'ñ': 'nj', y: 'j' }; // pap: needs family check (uitspraakregels uit de app)
const KS = ['sh', 'ch', 'dj', 'ñ', 'y']; // pap: needs family check
const LP = [
  ['shete', '7', '7️⃣', 'sh', ['sh', 'e', 'te']], // pap: verified (woord); uitspraak needs family check
  ['ocho', '8', '8️⃣', 'ch', ['o', 'ch', 'o']], // pap: verified (woord); uitspraak needs family check
  ['djaluna', 'maandag', '🌙', 'dj', ['dj', 'a', 'lu', 'na']], // pap: verified (woord); uitspraak needs family check
  ['mañan', 'morgen', '➡️', 'ñ', ['ma', 'ñ', 'an']], // pap: verified (woord); uitspraak needs family check
  ['yuana', 'leguaan', '🦎', 'y', ['y', 'ua', 'na']], // pap: verified (woord); uitspraak needs family check
  ['pastechi', 'gevuld pasteitje', '🥟', 'ch', ['pas', 'te', 'ch', 'i']], // pap: verified (woord); uitspraak needs family check
  ['shen', '100', '💯', 'sh', ['sh', 'en']], // pap: verified (woord); uitspraak needs family check
  ['kachó', 'hond', '🐶', 'ch', ['ka', 'ch', 'ó']] // pap: verified (woord); uitspraak needs family check
];
const lettersQ = (i, o = {}) => {
  const [p, n, e, d] = LP[i], ix = p.indexOf(d), gap = p.slice(0, ix) + '__' + p.slice(ix + d.length), s = i % 3, W = KS.filter(x => x !== d).slice(s, s + (o.k || 2));
  return Qc(`Welke letters ontbreken in <b class="pap">${gap}</b>? (${n}) ${e}`, d, W, o.pos == null ? i : o.pos, `${MK.a}. ${MK.b}: ${e} ${n}.`,
    `<b class="pap">${p}</b>: ${d} klinkt als ${KL[d]}. ${MK.d}!`, foMap(W, w => `Bijna! ${w} klinkt als ${KL[w]}. Zeg het woord en zoek de klank.`), 'pap');
};
wordTopic('letterspap', { naam: 'letters leggen', aanpakNaam: 'De Zeg-Zoek-Leg-Check-aanpak', m: MK, P: LP, qa: lettersQ, vb: { 1: 'pap-klank' },
  t: ['Klanken: sh, ch, dj', 'Nog meer klanken', 'Alle woorden mixen'], intro: 'Vandaag leggen we letters. Sommige klanken schrijf je anders dan in het Nederlands.',
  scn: (x, jouw) => {
    const [p, , , d, dl] = x, k = {}, lab = {}, ix = Math.max(0, dl.indexOf(d));
    k[ix] = 'klank'; lab[ix] = `klinkt als ${KL[d]}`;
    return [jouw ? { say: `${MK.a}: ${p}. ${MK.b}.`, model: 'woord', st: { delen: dl } }   // vóór de vraag: de klank nog niet verklappen
      : { say: `${MK.a}: ${p}. ${MK.b}: ${d}.`, model: 'woord', st: { delen: dl, kleur: k } },
      Object.assign({ say: `${MK.c}. ${MK.d}: ${d} klinkt als ${KL[d]}.`, model: 'woord', st: { delen: dl, kleur: k, label: lab } }, jouw ? { jouw } : {})];
  } });

/* ---------------------------------------------------------------
   6. TYP HET WOORD (typpap): Lees – Zoek – Typ – Check
   --------------------------------------------------------------- */
const MT = { a: 'Lees het Nederlandse woord', b: 'Zoek het Papiamentu woord', c: 'Typ letter voor letter', d: 'Check de letters' };
const TP = [
  ['kachó', 'hond', '🐶', 'kacho'], // pap: verified
  ['kòrá', 'rood', '🔴', 'kora'], // pap: verified
  ['bèrdè', 'groen', '🟢', 'berde'], // pap: verified
  ['piská', 'vis', '🐟', 'piska'], // pap: verified
  ['sòpi', 'soep', '🍲', 'sopi'], // pap: verified
  ['ayó', 'doei', '👋', 'ayo'], // pap: verified (Ayó)
  ['kangreu', 'krab', '🦀', 'kangreu'], // pap: verified
  ['pastechi', 'gevuld pasteitje', '🥟', 'pastechi'] // pap: verified
];
const typA = (i, o = {}) => {
  const [p, n, e, t] = TP[i], W = pick(TP, i, o.k || 2, o.off || 0);
  return Qc(`Typ het Papiamentu woord voor <b>${n}</b> ${e}. Welke letters typ je?`, t, W.map(x => x[3]), o.pos == null ? i : o.pos,
    `${MT.a}: ${n}. ${MT.b}. Accenten hoef je niet te typen.`, `<b>${n}</b> is <b class="pap">${p}</b>. Je typt: <b>${t}</b>. ${MT.d}!`,
    foMap(W.map(x => x[3]), w => `Bijna! ${w} is het woord voor ${W.find(x => x[3] === w)[1]}. ${MT.a} nog eens.`), 'pap');
};
const typB = (i, o = {}) => {
  const [p, n, e, t] = TP[i], W = pick(TP, i, o.k || 2, o.off || 0);
  return Qc(`Je typt <b>${t}</b>. Welk Papiamentu woord is bedoeld?`, p, W.map(x => x[0]), o.pos == null ? i + 1 : o.pos,
    `${MT.b}. Denk aan de accenten.`, `<b>${t}</b> typ je voor <b class="pap">${p}</b> (${n}) ${e}. ${MT.d}!`,
    foMap(W.map(x => x[0]), w => `Bijna! <b class="pap">${w}</b> typ je als ${W.find(x => x[0] === w)[3]}. ${MT.d}.`), 'pap');
};
wordTopic('typpap', { naam: 'typen', aanpakNaam: 'De Lees-Zoek-Typ-Check-aanpak', m: MT, P: TP, qa: typA, qb: typB,
  t: ['Typen zonder accenten', 'Meer woorden typen', 'Alle woorden mixen'], intro: 'Vandaag typen we Papiamentu woorden. Accenten hoef je niet te typen.',
  scn: (x, jouw) => {
    const [p, n, e, t] = x;
    return [{ say: `${MT.a}: ${n}. ${MT.b}.`, model: 'woord', st: { delen: [n], kleur: {} } },
      Object.assign({ say: `${MT.c}: ${t}. ${MT.d}!`, model: 'woord', st: { delen: [t], kleur: { 0: 'klank' }, label: { 0: `${e} ${p}` } } }, jouw ? { jouw } : {})];
  } });

/* ---------------------------------------------------------------
   7. WOORDPAREN (woordparen): Lees – Zoek – Zie – Check
   --------------------------------------------------------------- */
wordTopic('woordparen', { naam: 'woordparen', aanpakNaam: 'De Lees-Zoek-Zie-Check-aanpak', m: { a: 'Lees het woord', b: 'Zoek het paartje', c: 'Zie het plaatje', d: 'Check het Nederlands' },
  t: ['Paartjes zoeken', 'Meer paartjes', 'Alle paartjes mixen'], intro: 'Vandaag zoeken we paartjes: een Nederlands woord en een Papiamentu woord.',
  P: [
    ['kachó', 'hond', '🐶'], // pap: verified
    ['kòrá', 'rood', '🔴'], // pap: verified
    ['pan', 'brood', '🍞'], // pap: verified
    ['mama', 'mama', '👩'], // pap: verified
    ['luna', 'maand', '🌕'], // pap: verified
    ['dos', '2', '2️⃣'], // pap: verified
    ['awa', 'water', '💧'], // pap: verified
    ['wela', 'oma', '👵'] // pap: verified
  ] });

/* ---------------------------------------------------------------
   8. PRAAT MET WELA (gesprekpap): Lees – Denk – Kies
   --------------------------------------------------------------- */
const DP = [
  ['Bon dia!', 'Goedemorgen!', 'Bon dia!', 'Goedemorgen!'], // pap: verified
  ['Bon tardi!', 'Goedemiddag!', 'Bon tardi!', 'Goedemiddag!'], // pap: verified
  ['Ayó!', 'Doei!', 'Ayó!', 'Doei!'], // pap: verified
  ['Bon nochi!', 'Goedenavond!', 'Bon nochi!', 'Goedenavond!'], // pap: needs family check
  ['Kon ta bai?', 'Hoe gaat het?', 'Mi ta bon, danki.', 'Goed, dank je.'], // pap: needs family check
  ['Danki!', 'Dank je!', 'Di nada.', 'Graag gedaan.'], // pap: needs family check
  ['Mi stima bo.', 'Ik hou van jou.', 'Mi stima bo tambe.', 'Ik hou ook van jou.'] // pap: needs family check
];
const MG = { a: 'Lees wat Wela zegt', b: 'Denk: wat past erbij?', c: 'Kies het antwoord', d: 'Zeg het hardop' };
const gpQ = (i, o = {}) => {
  const [w, nw, a, na] = DP[i], W = pick(DP, i, o.k || 2, o.off || 0);
  return Qc(`Wela zegt: <b class="pap">${w}</b> (${nw})<br>Wat zeg je terug?`, a, W.map(x => x[2]), o.pos == null ? i : o.pos,
    `${MG.a}. ${MG.b}`, `Op <b class="pap">${w}</b> zeg je <b class="pap">${a}</b> (${na}). ${MG.d}!`,
    foMap(W.map(x => x[2]), v => `Bijna! <b class="pap">${v}</b> zeg je als Wela <b class="pap">${W.find(x => x[2] === v)[0]}</b> zegt. ${MG.a} nog eens.`), 'pap');
};
const gpScn = (i, jouw) => {
  const [w, nw, a, na] = DP[i];
  return [tekst(`${MG.a}: ${w} ${nw}`, '👵', w),
    Object.assign(tekst(`${MG.b} ${MG.c}: ${a} ${MG.d}!`, '🧒', `${a} (${na})`), jouw ? { jouw } : {})];
};
const gpLes = (id, titel, doel, idx, intro, pip) => LS(id, titel, doel,
  [{ gen: 'papiamentu/groeten', diff: 'easy' }, { gen: 'papiamentu/gesprekpap', diff: 'easy' }],
  [tekst(intro, '👵💬', 'Lees – Denk – Kies'), ...flat(idx.slice(0, 3).map((i, a) => gpScn(i, a > 0 ? jouwQ(gpQ(i)) : null)))],
  [{ stap: MG.a, q: gpQ(idx[0]) }, { stap: MG.b, q: gpQ(idx[1]) }, { stap: MG.c, q: gpQ(idx[2]) }],
  [gpQ(idx[3]), gpQ(idx[0], { off: 1 }), gpQ(idx[1], { off: 2 })],
  gpScn(idx[0]), [gpQ(idx[0], { k: 1 }), gpQ(idx[1], { k: 1 }), gpQ(idx[2], { k: 1 })],
  { gen: 'papiamentu/gesprekpap', diff: 'easy', n: 6 }, pip);
registerLes('papiamentu/gesprekpap', {
  aanpak: { naam: 'De Lees-Denk-Kies-aanpak', ezel: 'Lees – Denk – Kies', stappen: [MG.a, MG.b, MG.c],
    voorbeeld: { som: 'Bon dia!', regels: ['Lees wat Wela zegt: Bon dia!', 'Denk: wat past erbij? Een groet.', 'Kies het antwoord: Bon dia!', 'Zeg het hardop ✓'] } }, // pap: verified
  lessen: [
    gpLes('gesprekpap-1', 'Groeten met Wela', 'Ik groet Wela op het goede moment.', [0, 1, 2, 3], 'Wela groet jou. Wat zeg je terug?', { vraag: 'Wat doe je eerst?', opties: [MG.a, MG.c, 'Raden'], goed: 0 }),
    gpLes('gesprekpap-2', 'Vragen en bedanken', 'Ik antwoord op een vraag en bedank.', [4, 5, 6, 0], 'Wela vraagt iets of zegt iets liefs. Wat past?', { vraag: 'Wat doe je na "Lees wat Wela zegt"?', opties: [MG.b, MG.c, 'Stoppen'], goed: 0 }),
    gpLes('gesprekpap-3', 'Alles mixen', 'Ik praat met Wela over alles.', [2, 4, 5, 6], 'Nu mixen we alle gesprekjes met Wela.', { vraag: 'Wat is de laatste stap?', opties: [MG.c, MG.a, MG.b], goed: 0 })
  ],
  proef: { n: 10, gen: ['papiamentu/gesprekpap'], mix: ['papiamentu/groeten', 'papiamentu/zinnen'],
    items: [0, 1, 2, 3, 4, 5, 6, 0, 4, 5].map((i, a) => gpQ(i, { k: 3, off: a })) }
});
}
