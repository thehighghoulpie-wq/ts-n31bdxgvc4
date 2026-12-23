'use strict';
/* =====================================================================
   De Leerschool: lessen met uitlegfilmpjes, de Vaste aanpak, Meesterproef,
   Trucjesboek en Verbindingen.
   Inhoud staat in js/les-*.js en js/verbindingen.js (registerLes / registerVerbinding).
   Dit bestand is alleen de motor. Opbouw:
     1. register + teksten + voortgang (D.lijn)
     2. Vaste aanpak (kaart + hulp bij fouten)
     3. modellen (SVG): brug, thermo, strook, taart, blokken, plaats, tabel, klok, geld, grafiek, woord, zin, kaart, tekst
     4. filmspeler (spreekt elke scene, beweegt sleutelstukjes van de ene scene naar de volgende)
     5. vragen stellen (hergebruikt renderInput / checkAnswer van app.js)
     6. les, Meesterproef, afsluiting
     7. schermen: Leerschool per onderwerp, Trucjesboek, Verbindingen, kaartje "Volgende stap", ouderhoek
   ===================================================================== */

/* ---------- 1. register ---------- */
var LES = {};
var VERBINDINGEN = {};
function registerLes(key, d) { d.key = key; LES[key] = d; return d; }
function registerVerbinding(id, d) { d.id = id; VERBINDINGEN[id] = d; return d; }

/* teksten: [nl, pap, en]; pap = null laat het Nederlands zien (Papiamentu moet eerst nagekeken zijn) */
const LSTR = {
  leerschool: ['Leerschool', null, 'Learning school'],
  aanpak: ['Vaste aanpak', null, 'Fixed method'],
  aanpakH: ['Zo pak je het altijd aan', null, 'This is how you always do it'],
  hier: ['let hier op', null, 'watch this step'],
  stap: ['stap', null, 'step'],
  start: ['Start', null, 'Start'],
  begrepen: ['Ik snap het, start!', null, 'Got it, start!'],
  doel: ['Doel', null, 'Goal'],
  b_aanpak: ['Aanpak', null, 'Method'], b_warm: ['Warm-up', null, 'Warm-up'], b_film: ['Kijk', null, 'Watch'], b_samen: ['Samen', null, 'Together'],
  b_check: ['Check', null, 'Check'], b_extra: ['Extra uitleg', null, 'Extra help'], b_zelf: ['Zelf', null, 'On my own'], b_klaar: ['Klaar', null, 'Done'],
  warmTxt: ['Even opwarmen met iets wat je al kunt.', null, 'A quick warm-up with something you already know.'],
  samenTxt: ['Nu doen we het samen, stap voor stap.', null, 'Now we do it together, step by step.'],
  checkTxt: ['Een kleine check: ben je klaar voor zelf doen?', null, 'A small check: are you ready to do it yourself?'],
  zelfTxt: ['Nu jij! Je mag hulp vragen.', null, 'Your turn! You may ask for help.'],
  hint: ['Hint', null, 'Hint'], skip: ['Sla over', null, 'Skip'], ok: ['Klaar', null, 'Done'], next: ['Verder', null, 'Next'], again: ['Probeer nog eens', null, 'Try again'],
  show: ['Laat zien', null, 'Show me'], cast: ['Klaar', null, 'Done'],
  netNiet: ['Dat was het nog niet. Kijk met mij mee.', null, 'Not that one yet. Let us look together.'],
  probeer: ['Kijk nog eens goed. Je mag het opnieuw proberen.', null, 'Look again. You may try once more.'],
  antw: ['Het antwoord is', null, 'The answer is'],
  jouwZei: ['Jij koos', null, 'You chose'],
  stapNaam: ['Let op bij de aanpak', null, 'Remember the method'],
  playFilm: ['Start het filmpje', null, 'Play the film'],
  prev: ['Vorige scène', null, 'Previous scene'], nextScene: ['Volgende scène', null, 'Next scene'], replay: ['Deze scène opnieuw', null, 'Replay this scene'],
  play: ['Afspelen', null, 'Play'], pause: ['Pauzeren', null, 'Pause'], readOnly: ['Alleen lezen', null, 'Read only'], readOnlyOn: ['Alleen lezen staat aan', null, 'Read only is on'],
  volgende: ['Volgende', null, 'Next'], filmEnd: ['Klaar met kijken', null, 'Done watching'], filmAgain: ['Nog een keer kijken', null, 'Watch again'], filmSkip: ['Sla het filmpje over', null, 'Skip the film'],
  jouwBeurt: ['Jouw beurt', null, 'Your turn'], jaHoor: ['Ja, dat klopt!', null, 'Yes, that is right!'], jouwNee: ['Kijk nog eens naar het plaatje.', null, 'Look at the picture again.'], doorgaan: ['Ga door', null, 'Carry on'],
  stageAlt: ['Plaatje bij de uitleg', null, 'Picture for the explanation'], noVoice: ['Geen stem op dit toestel: lees mee en tik op Volgende.', null, 'No voice on this device: read along and tap Next.'],
  gate: ['We bewaren dit voor morgen', null, 'We will keep this for tomorrow'],
  gateTxt: ['Dit was nog lastig. Dat is helemaal goed. Morgen komt het terug in de Toverdrank, dan oefenen we het rustig nog eens.', null, 'This was still tricky, and that is fine. It comes back in the Magic Potion tomorrow.'],
  checkOn: ['Goed gedaan, je bent klaar voor zelf doen!', null, 'Well done, you are ready to do it yourself!'],
  checkExtra: ['Wil je het nog een keer rustig zien? Ik laat het makkelijker zien.', null, 'Shall I show it once more, a bit easier?'],
  extraH: ['Extra uitleg', null, 'Extra help'],
  zelfDone: ['Goed gewerkt!', null, 'Good work!'], zelfOf: ['{n} van {m} goed', null, '{n} of {m} right'],
  stopNu: ['Stoppen voor nu', null, 'Stop for now'], afsluiten: ['Afsluiten met Mek', null, 'Finish with Mek'],
  stopSub: ['Je mag nu stoppen. Je werk is bewaard.', null, 'You may stop now. Your work is saved.'],
  mekVraag: ['Mek vraagt', null, 'Mek asks'], mekGoed: ['Ja! Zo is het.', null, 'Yes! That is it.'], mekOpnieuw: ['Bijna dichtbij. Kijk nog eens, tik een ander antwoord.', null, 'Look again and tap another answer.'],
  trucsH: ['Handige trucjes', null, 'Handy tricks'], trucNieuw: ['In je Trucjesboek', null, 'In your Trick book'],
  verbH: ['Een verbinding!', null, 'A connection!'], verbVraag: ['Welke past erbij?', null, 'Which one fits?'], verbKaart: ['Verbindingskaart', null, 'Connection card'], verbKijk: ['Bekijk het filmpje', null, 'Watch the film'], verbAl: ['Je kende deze verbinding al.', null, 'You already knew this connection.'],
  lesKlaar: ['Les klaar!', null, 'Lesson done!'], volgLes: ['Volgende les', null, 'Next lesson'], terugLessen: ['Naar de lessen', null, 'Back to the lessons'], naarProef: ['Meesterproef proberen', null, 'Try the Master test'],
  proef: ['Meesterproef', null, 'Master test'], proefSub: ['Laat zien wat je al kunt. Zonder klok. Overslaan mag.', null, 'Show what you can do. No clock. Skipping is fine.'],
  proefSlot: ['Doe eerst de helft van de lessen, of oefen tot het onderwerp goed gaat.', null, 'Do half of the lessons first, or practise until the topic goes well.'],
  proefStart: ['Start de Meesterproef', null, 'Start the Master test'], proefOpnieuw: ['Nog een keer proberen', null, 'Try again'],
  meester: ['Meester!', null, 'Master!'], proefNog: ['Dit oefenen we nog', null, 'We will practise this some more'], kunJeAl: ['Dit kun je al', null, 'You can already do this'],
  nogOef: ['Hier gaan we mee oefenen', null, 'We will practise these'], lees: ['Lees voor', null, 'Read aloud'],
  tikAntw: ['Tik om het antwoord te zien', null, 'Tap to see the answer'], proefMeld: ['Je hebt dit onderwerp nu op Gaat goed gezet.', null, 'This topic is now set to Going well.'],
  proefBewaard: ['De opgaven die nog lastig waren komen terug in de Toverdrank.', null, 'The tricky ones come back in the Magic Potion.'],
  geenGoed: ['Dit hoeft niet vandaag. We oefenen samen verder.', null, 'This does not have to be today. We keep practising together.'],
  nieuw: ['Nieuw', null, 'New'], verder2: ['Ga verder', null, 'Continue'], vanBegin: ['Van het begin', null, 'From the start'], klaar: ['Klaar', null, 'Done'],
  nu: ['Nu aan de beurt', null, 'Up next'], oudeUitleg: ['Oude uitleg bekijken', null, 'See the old explanation'], oefenen: ['Oefenen', null, 'Practise'],
  trucjes: ['Trucjesboek', null, 'Trick book'], zoek: ['Zoek een truc', null, 'Search a trick'], alle: ['Alles', null, 'All'], geenTruc: ['Geen truc gevonden. Probeer een ander woord.', null, 'No trick found. Try another word.'],
  voorbeeld: ['Voorbeeld', null, 'Example'], waarom: ['Waarom het werkt', null, 'Why it works'], gevonden: ['gevonden in een les', null, 'found in a lesson'],
  verbs: ['Verbindingen', null, 'Connections'], verbSub: ['Onderwerpen hangen aan elkaar. Ontdek hoe.', null, 'Topics are connected. Discover how.'], verbSlot: ['Nog te ontdekken', null, 'Still to discover'], verbSlotSub: ['Maak de lessen van beide onderwerpen om dit te ontdekken.', null, 'Finish lessons of both topics to find this.'],
  volgStap: ['Volgende stap', null, 'Next step'], volgDrank: ['De Toverdrank staat klaar', null, 'The Magic Potion is ready'], volgDrankSub: ['Een paar oude vragen komen terug.', null, 'A few old questions come back.'],
  volgProef: ['Meesterproef', null, 'Master test'],
  stempel: ['Stempel', null, 'Stamp'], lesGedaan: ['Les gedaan', null, 'Lesson done'],
  parTitel: ['Leerschool', null, 'Learning school'], parOp: ['Op school nu', null, 'At school now'],
  parOpInfo: ['Kies het onderwerp dat de klas nu doet. De Leerschool stelt dat onderwerp als eerste voor.', null, 'Pick the topic the class is doing now. The Learning school suggests it first.'],
  parGeen: ['Geen keuze', null, 'No choice'], parProef: ['Meesterproef', null, 'Master test'], parStempels: ['Stempels', null, 'Stamps'], aan: ['Aan', null, 'On'], uit: ['Uit', null, 'Off'],
  parStempelsInfo: ['Stempels zijn de plaatjes na een les of Meesterproef.', null, 'Stamps are the pictures after a lesson or Master test.'],
  terug: ['Terug', null, 'Back'], tijdelijk: ['Je voortgang is bewaard.', null, 'Your progress is saved.']
};
const ls = (k, v) => { let s = tri(LSTR[k]) || k; if (v) for (const n in v) s = s.split('{' + n + '}').join(v[n]); return s; };
const lsBeats = [['aanpak', 'b_aanpak'], ['warm', 'b_warm'], ['film', 'b_film'], ['samen', 'b_samen'], ['check', 'b_check'], ['zelf', 'b_zelf'], ['klaar', 'b_klaar']];

/* ---------- voortgang: D.lijn ---------- */
function lijn() {
  const L0 = D.lijn || (D.lijn = {});
  for (const [k, v] of [['done', {}], ['proef', {}], ['pos', {}], ['links', {}], ['trucs', {}]]) if (!L0[k] || typeof L0[k] !== 'object') L0[k] = v;
  if (typeof L0.op !== 'string') L0.op = '';
  return L0;
}
const lsDone = (key, id) => (lijn().done[key] || []).includes(id);
const lsCount = key => ((LES[key] && LES[key].lessen) || []).filter(l => lsDone(key, l.id)).length;
const lsNextLes = key => ((LES[key] && LES[key].lessen) || []).find(l => !lsDone(key, l.id)) || null;
const lsLes = (key, id) => ((LES[key] && LES[key].lessen) || []).find(l => l.id === id) || null;
const lsList = x => Array.isArray(x) ? x : x ? [x] : [];
const lsAnimOK = () => typeof motionOK === 'function' && motionOK() && !document.body.classList.contains('noanim');
const lsHash = s => { let h = 7; for (const c of String(s)) h = (h * 31 + c.charCodeAt(0)) >>> 0; return h.toString(36).slice(0, 7); };
const lsProefOpen = key => { const d = LES[key]; if (!d || !d.proef) return false; const st = topicStatus(key); return lsCount(key) >= Math.ceil(d.lessen.length / 2) || st === 'goed' || st === 'super'; };
const STATUS_RANK = { nieuw: 0, oefenen: 1, goed: 2, super: 3 };

/* een onderwerp op "goed" zetten na een geslaagde Meesterproef (tuin, Route en overzicht kijken naar dezelfde cijfers) */
// een geslaagde Meesterproef staat in D.lijn.proef[key].passed; tuin, Route en "Ik kan" lezen topicStatus(),
// dus die geeft daarna minstens "goed" terug (er worden geen antwoorden verzonnen in D.topics)
function lsRaiseStatus(key) { const P = lijn().proef[key]; if (P) P.passed = 1; }
if (typeof topicStatus === 'function') {
  const _topicStatus = topicStatus;
  topicStatus = function (key) {
    const st = _topicStatus(key), P = D.lijn && D.lijn.proef && D.lijn.proef[key];
    return P && P.passed && st !== 'goed' && st !== 'super' ? 'goed' : st;
  };
}

/* ---------- 2. Vaste aanpak ---------- */
function aanpakHTML(key, active) {
  const a = LES[key] && LES[key].aanpak; if (!a) return '';
  const ex = a.voorbeeld;
  return `<div class="ls-aanpak"><div class="ls-ap-h"><span aria-hidden="true">🪄</span> ${esc(a.naam || ls('aanpak'))}</div>
    ${a.ezel ? `<div class="ls-ezel">${esc(a.ezel)}</div>` : ''}
    <ol class="ls-steps">${(a.stappen || []).map((s, i) => `<li class="${active === i ? 'now' : ''}"><b>${i + 1}</b><span>${esc(s)}</span>${active === i ? `<em class="ls-here">← ${ls('hier')}</em>` : ''}</li>`).join('')}</ol>
    ${ex ? `<div class="ls-ex"><b>${esc(ex.som || '')}</b><ul>${(ex.regels || []).map(r => `<li>${esc(r)}</li>`).join('')}</ul></div>` : ''}</div>`;
}
// welke stap hoort bij een soort fout? zoek op woorden uit de stappen, anders de laatste stap
function lsPickStep(key, words) {
  const a = LES[key] && LES[key].aanpak; if (!a || !a.stappen || !a.stappen.length) return -1;
  for (const w of words) { const i = a.stappen.findIndex(s => s.toLowerCase().includes(w)); if (i >= 0) return i; }
  return a.stappen.length - 1;
}
// speciale foutmeldingen: eerst q.fouten[gegeven], dan algemene herkenning; nooit het woord "fout"
function lsMistake(q, g, key) {
  if (!g || g.skip) return null;
  const fo = q.fouten, mk = (t, words) => ({ text: t, step: lsPickStep(key, words) });
  const fromFo = v => v == null ? null : typeof v === 'string' ? { text: v, step: lsPickStep(key, ['check', 'controleer']) } : { text: v.t || v.text || '', step: v.stap != null ? v.stap : lsPickStep(key, ['check', 'controleer']) };
  if (fo) {
    const c = [];
    if (q.kind === 'choice') { const ch = q.choices[g.choice]; c.push(ch, strip(String(ch)), String(g.choice)); }
    else if (q.kind === 'num') { const raw = String(g.a == null ? '' : g.a), v = parseDec(raw); c.push(raw, raw.replace(',', '.')); if (!isNaN(v)) c.push(String(v), fmt(v), fmt(v).replace('−', '-')); }
    else if (q.kind === 'rest') c.push(`${g.a} rest ${g.r || 0}`, `${g.a}r${g.r || 0}`);
    else if (q.kind === 'order') c.push((g.order || []).join(' '));
    else if (q.kind === 'tap') c.push((g.sel || []).slice().sort((x, y) => x - y).join(','));
    for (const k of c) if (k != null && fo[k] != null) { const r = fromFo(fo[k]); if (r && r.text) return r; }
  }
  if (q.kind === 'num' && g.a != null && g.a !== '') {
    const raw = String(g.a), v = parseDec(raw), ans = q.answer;
    if (isNaN(v) || !isFinite(ans) || v === ans) return null;
    const gs = String(Math.abs(v)).replace(/\D/g, ''), as = String(Math.abs(ans)).replace(/\D/g, '');
    const txt = strip(q.text || '');
    if (/uur|minuten|\bmin\b/i.test(txt) && (/:/.test(raw) ? +raw.split(':')[1] >= 60 : (v >= 100 && v % 100 >= 60))) return mk(tri(['Een uur heeft 60 minuten, geen 100. Kijk nog eens naar de minuten.', null, 'An hour has 60 minutes, not 100. Look at the minutes again.']), ['lees', 'check']);
    if (gs.length > 1 && gs.length === as.length && gs.split('').reverse().join('') === as) return mk(tri(['Kijk nog eens: je cijfers staan andersom. Welk cijfer hoort vooraan?', null, 'Look again: your digits are the other way round. Which digit goes first?']), ['lees', 'kijk']);
    const m = /(\d[\d.]*(?:,\d+)?)\s*([+−×x:÷-])\s*(\d[\d.]*(?:,\d+)?)/.exec(txt.replace(/ /g, ' '));
    if (m) {
      const A = parseDec(m[1].replace(/\./g, '')), B = parseDec(m[3].replace(/\./g, '')), op = m[2];
      if (op === '+' && v === A - B) return mk(tri(['Kijk nog eens naar het teken: dit is een plussom, jij trok eraf.', null, 'Look at the sign again: this is a plus sum, you subtracted.']), ['lees']);
      if ((op === '−' || op === '-') && v === A + B) return mk(tri(['Kijk nog eens naar het teken: dit is een minsom, jij telde erbij.', null, 'Look at the sign again: this is a minus sum, you added.']), ['lees']);
      if ((op === '×' || op === 'x') && v === A + B) return mk(tri(['Kijk nog eens naar het teken: dit is keer, jij telde op.', null, 'Look at the sign again: this is times, you added.']), ['lees']);
    }
    const d = Math.abs(v - ans);
    if (v !== 0 && ans !== 0 && (v / ans === 10 || ans / v === 10 || v / ans === 100 || ans / v === 100)) return mk(tri(['Kijk nog eens naar de nullen: staat er een nul te veel of te weinig?', null, 'Look at the zeros again: is there one too many or too few?']), ['schat', 'check', 'controleer']);
    if (d === 10 || d === 100 || d === 1000) return mk(tri(['Kijk nog eens naar de tientallen en honderdtallen: staat elk cijfer op de goede plek?', null, 'Look at the tens and hundreds again: is each digit in the right place?']), ['schat', 'check', 'controleer']);
    if (d === 1) return mk(tri(['Je zat er heel dichtbij. Tel nog een keer rustig na.', null, 'You were very close. Count once more, slowly.']), ['check', 'controleer']);
  }
  return null;
}

/* ---------- 3. modellen (SVG, viewBox 640 x 340) ---------- */
const MW = 640, MH = 340, SVGNS = 'http://www.w3.org/2000/svg';
const f1 = n => Math.round(n * 10) / 10;
const nf = v => typeof v === 'number' ? fmt(v) : String(v);
/* sleutelstukje: data-k = naam, data-t = de transform (alleen translate / rotate / scale: dat is wat kan bewegen) */
function kg(k, x, y, inner, o = {}) {
  const tr = `translate(${f1(x)}px,${f1(y)}px)` + (o.rot != null ? ` rotate(${f1(o.rot)}deg)` : '') + (o.sy != null ? ` scale(1,${Math.round(o.sy * 1000) / 1000})` : '');
  return `<g class="k ${o.cls || ''}" data-k="${esc(String(k))}" data-t="${tr}" style="transform:${tr};${o.org ? 'transform-origin:' + o.org + ';' : ''}">${inner}</g>`;
}
const tx = (x, y, s, cls = '', a = 'middle') => `<text x="${f1(x)}" y="${f1(y)}" class="ls-t ${cls}" text-anchor="${a}">${esc(s)}</text>`;
// breuk als staande breuk, anders gewone tekst
function lbl(x, y, s, cls = '', a = 'middle') {
  const m = /^(−?\d+)\s*\/\s*(\d+)$/.exec(String(s));
  if (!m) return tx(x, y, nf(s), cls, a);
  const w = Math.max(String(m[1]).length, String(m[2]).length) * 11 + 6, x0 = a === 'middle' ? x : a === 'start' ? x + w / 2 : x - w / 2;
  return `<g class="ls-frac ${cls}">${tx(x0, y - 8, m[1], cls)}<line x1="${f1(x0 - w / 2)}" x2="${f1(x0 + w / 2)}" y1="${f1(y - 5)}" y2="${f1(y - 5)}"/>${tx(x0, y + 15, m[2], cls)}</g>`;
}
const polar = (cx, cy, r, deg) => [cx + r * Math.sin(deg * Math.PI / 180), cy - r * Math.cos(deg * Math.PI / 180)];
let lsUid = 0;

const MODELS = {};
MODELS.brug = st => {
  const lo = st.lo != null ? st.lo : 0, hi = st.hi != null ? st.hi : 10, span = (hi - lo) || 1, x0 = 50, x1 = 590, y = 214, X = v => x0 + (v - lo) / span * (x1 - x0);
  let stp = st.step || span / 10; if (span / stp > 80) stp = span / 80;
  let o = '';
  for (let i = 0; i < 6; i++) { const a = x0 - 10 + i * (x1 - x0 + 20) / 6, b = a + (x1 - x0 + 20) / 6; o += `<path class="ls-arch" d="M${f1(a)} ${y + 6} Q${f1((a + b) / 2)} ${y + 46} ${f1(b)} ${y + 6}"/>`; }
  o += `<path class="ls-deck" d="M${x0 - 24} ${y} H${x1 + 24}"/>`;
  for (let v = lo, n = 0; v <= hi + 1e-9 && n < 90; v += stp, n++) o += `<path class="ls-tick" d="M${f1(X(v))} ${y - 6} V${y + 6}"/>`;
  (st.labels || [lo, hi]).forEach(v => { o += kg('lab' + v, X(v), y + 34, lbl(0, 0, v, 'ls-num')); });
  (st.hops || []).forEach((h, i) => {
    const a = X(h.from), b = X(h.to), dx = b - a, up = 56 + Math.min(30, Math.abs(dx) / 8), ang = Math.atan2(up, dx / 2) * 180 / Math.PI;
    o += kg('hop' + i, a, y - 38, `<path class="ls-hop draw" pathLength="1" d="M0 0 Q${f1(dx / 2)} ${-up} ${f1(dx)} 0"/><g class="tip"><path class="ls-tip" d="M0 0 L-11 -6 L-11 6 Z" transform="translate(${f1(dx)} 0) rotate(${f1(ang)})"/>${h.label != null ? tx(dx / 2, -up / 2 - 10, h.label, 'ls-hoplbl') : ''}</g>`);
  });
  (st.dots || []).forEach((d, i) => {
    const c = d.c || 'a', shape = c === 'b' ? `<rect class="ls-dot c-${c}" x="-12" y="-12" width="24" height="24" rx="5" transform="rotate(45)"/>` : `<circle class="ls-dot c-${c}" r="14"/>`;
    const glyph = c === 'ok' ? tx(0, 5, '✓', 'ls-dotg') : c === 'ijs' ? tx(0, 5, '❄', 'ls-dotg') : '';
    o += kg('d:' + (d.label != null ? d.label : i), X(d.v), y, shape + glyph + (d.label != null ? tx(0, -26, d.label, 'ls-dotlbl') : ''));
  });
  return o;
};
MODELS.thermo = st => {
  const lo = st.lo != null ? st.lo : -10, hi = st.hi != null ? st.hi : 10, span = (hi - lo) || 1, top = 26, bot = 312, cx = 270, tw = 46, Y = v => bot - (v - lo) / span * (bot - top), id = 'lsc' + (++lsUid), val = st.val != null ? st.val : lo;
  let o = `<defs><clipPath id="${id}"><rect x="${cx - tw / 2 + 7}" y="${top}" width="${tw - 14}" height="${bot - top + 14}" rx="12"/></clipPath></defs>`;
  o += `<rect class="ls-tube" x="${cx - tw / 2}" y="${top - 10}" width="${tw}" height="${bot - top + 34}" rx="23"/><circle class="ls-tube" cx="${cx}" cy="${bot + 18}" r="${tw / 2 + 8}"/>`;
  o += `<g clip-path="url(#${id})">${kg('merc', 0, Y(val), `<rect class="ls-merc ${val < 0 ? 'cold' : 'warm'}" x="${cx - tw / 2 + 7}" y="0" width="${tw - 14}" height="${bot - top + 60}"/>`)}</g>`;
  o += `<circle class="ls-merc ${val < 0 ? 'cold' : 'warm'}" cx="${cx}" cy="${bot + 18}" r="${tw / 2 + 2}"/>`;
  if (lo < 0 && hi > 0) o += `<path class="ls-zero" d="M${cx - 80} ${f1(Y(0))} H${cx + 120}"/>`;
  (st.labels || [lo, hi]).forEach(v => { o += `<path class="ls-tick" d="M${cx + tw / 2} ${f1(Y(v))} h12"/>` + kg('lab' + v, cx + tw / 2 + 20, Y(v) + 6, tx(0, 0, nf(v), 'ls-num', 'start')); });
  o += kg('val', cx - tw / 2 - 12, Y(val), `<path class="ls-tip" d="M0 0 L-14 -8 L-14 8 Z" transform="translate(0 0) rotate(0)"/>` + tx(-22, 7, fmt(val) + '°', 'ls-valbig', 'end'));
  o += tx(cx + 150, top + 8, '↑ ' + tri(['warmer', null, 'warmer']), 'ls-small', 'start') + tx(cx + 150, bot + 22, '↓ ' + tri(['kouder', null, 'colder']), 'ls-small', 'start');
  return o;
};
MODELS.strook = st => {
  const bars = st.stroken || [], n = bars.length || 1, bh = n > 3 ? 42 : 58, gap = n > 3 ? 30 : 42, x0 = 60, w = 520, total = n * bh + (n - 1) * gap, y0 = Math.max(50, (MH - total) / 2 - (st.onder ? 14 : 0));
  let o = '';
  bars.forEach((b, i) => {
    const y = y0 + i * (bh + gap), nn = Math.max(1, b.n || 1), cw = w / nn;
    (b.kleur || []).forEach(j => { o += kg(`fill${i}_${j}`, x0 + j * cw, y, `<rect class="ls-fill" width="${f1(cw)}" height="${bh}"/>`); });
    o += `<rect class="ls-bar" x="${x0}" y="${y}" width="${w}" height="${bh}" rx="6"/>`;
    for (let j = 1; j < nn; j++) o += kg(`cut${i}_${j}_${nn}`, x0 + j * cw, y, `<path class="ls-cut" d="M0 0 V${bh}"/>`);
    if (b.label != null) o += kg('lab' + i, x0, y - 10, lbl(0, 0, b.label, 'ls-barlbl', 'start'));
  });
  const on = st.onder || [], by = y0 + total + 30;
  on.forEach((s, j) => { o += kg('on' + j, on.length > 1 ? x0 + j * w / (on.length - 1) : x0 + w / 2, by, lbl(0, 0, s, 'ls-num')); });
  return o;
};
MODELS.taart = st => {
  const n = Math.max(1, st.n || 1), cx = 320, cy = 172, r = 128, col = new Set(st.kleur || []);
  const slice = (j, cls) => {
    if (n === 1) return `<circle class="${cls}" cx="${cx}" cy="${cy}" r="${r}"/>`;
    const [x1, y1] = polar(cx, cy, r, j * 360 / n), [x2, y2] = polar(cx, cy, r, (j + 1) * 360 / n);
    return `<path class="${cls}" d="M${cx} ${cy} L${f1(x1)} ${f1(y1)} A${r} ${r} 0 ${360 / n > 180 ? 1 : 0} 1 ${f1(x2)} ${f1(y2)} Z"/>`;
  };
  let o = `<circle class="ls-crust" cx="${cx}" cy="${cy}" r="${r + 9}"/>`;
  for (let j = 0; j < n; j++) o += kg('sl' + j + '_' + n, 0, 0, slice(j, 'ls-slice'));
  for (let j = 0; j < n; j++) if (col.has(j)) o += kg('fc' + j + '_' + n, 0, 0, slice(j, 'ls-slicefill'));
  if (st.label != null) o += kg('lab', 540, cy, lbl(0, 0, st.label, 'ls-valbig'));
  return o;
};
MODELS.blokken = st => {
  let o = '';
  if (st.stapels) {
    const S0 = st.stapels, n = S0.length || 1, tot = S0.reduce((a, b) => a + b, 0), avg = tot / n, mx = Math.max(...S0, avg, 1), u = Math.min(30, 250 / mx), bw = Math.min(64, 500 / n - 10), gap = 12, tw = n * bw + (n - 1) * gap, x0 = (MW - tw) / 2, base = 296;
    const cols = S0.map(h => []); let id = 0; S0.forEach((h, i) => { for (let j = 0; j < h; j++) cols[i].push(id++); });
    if (st.gelijk) {
      const spare = []; cols.forEach(c => { while (c.length > Math.ceil(avg)) spare.push(c.pop()); });
      cols.forEach(c => { while (c.length < Math.floor(avg) && spare.length) c.push(spare.shift()); });
      cols.forEach(c => { if (spare.length && c.length < Math.ceil(avg)) c.push(spare.shift()); });
      while (spare.length) cols.reduce((m, c) => c.length < m.length ? c : m, cols[0]).push(spare.shift());
    }
    cols.forEach((c, i) => c.forEach((b, j) => { o += kg('b' + b, x0 + i * (bw + gap), base - (j + 1) * u, `<rect class="ls-blok ${i % 2 ? 'b' : 'a'}" width="${f1(bw)}" height="${f1(Math.max(u * .7, u - 3))}" rx="${u < 8 ? 1 : 4}"/>`); }));
    o += `<path class="ls-deck" d="M${x0 - 20} ${base + 2} H${x0 + tw + 20}"/>`;
    if (st.gelijk) o += kg('avg', 0, base - avg * u, `<path class="ls-zero" d="M${x0 - 24} 0 H${x0 + tw + 24}"/>` + tx(x0 + tw + 30, 5, tri(['gemiddelde', null, 'average']) + ' ' + fmt(avg), 'ls-small', 'start'));
    return o;
  }
  const R = Math.max(1, st.rijen || 1), C = Math.max(1, st.kolommen || 1), cs = Math.min(44, 480 / C, 250 / R), sp = st.split != null ? 26 : 0, tw = C * cs + sp, x0 = (MW - tw) / 2, y0 = (MH - R * cs) / 2;
  for (let r = 0; r < R; r++) for (let c = 0; c < C; c++) {
    const right = st.split != null && c >= st.split;
    o += kg(`b${r}_${c}`, x0 + c * cs + (right ? sp : 0), y0 + r * cs, `<rect class="ls-blok ${right ? 'b' : (st.kleur || 'a')}" width="${f1(cs - 3)}" height="${f1(cs - 3)}" rx="4"/>`);
  }
  return o;
};
MODELS.plaats = st => {
  const s = String(st.getal).replace(/\./g, ''), ci = s.indexOf(','), ip = ci < 0 ? s : s.slice(0, ci), dp = ci < 0 ? '' : s.slice(ci + 1), digs = (ip + dp).split(''), L = ip.length;
  const NM = { 0: 'eenheden', 1: 'tientallen', 2: 'honderdtallen', 3: 'duizendtallen', 4: 'tienduizendtallen', 5: 'honderdduizendtallen', 6: 'miljoenen', '-1': 'tienden', '-2': 'honderdsten', '-3': 'duizendsten' };
  const n = digs.length, cw = Math.min(78, 580 / n) * (st.uit ? 1 : .9), step = st.uit ? Math.min(96, 600 / n) : cw + 4, x0 = (MW - (n - 1) * step) / 2;
  let o = '';
  digs.forEach((d, i) => {
    const e = L - 1 - i, x = x0 + i * step, name = NM[e] || '';
    o += kg('d' + i, x, st.uit ? 96 : 120, `<rect class="ls-card" x="${-cw / 2}" y="-42" width="${f1(cw)}" height="84" rx="14"/>` + tx(0, 20, d, 'ls-digit'));
    o += kg('n' + i, x, st.uit ? 176 : 200, tx(0, 0, name, 'ls-pname'), { cls: 'ls-vert' });
    if (st.uit) {
      const v = +d * Math.pow(10, e);
      o += kg('v' + i, x, 236, tx(0, 0, fmt(v), 'ls-pval') + tx(0, 26, `${d} × ${fmt(Math.pow(10, e))}`, 'ls-small'));
      if (i < n - 1) o += kg('p' + i, x + step / 2, 238, tx(0, 0, '+', 'ls-plus'));
    }
  });
  if (ci >= 0) o += kg('komma', x0 + (L - 1) * step + step / 2, st.uit ? 140 : 150, tx(0, 0, ',', 'ls-digit'));
  return o;
};
MODELS.tabel = st => {
  const rows = st.rijen || [], nc = Math.max(1, ...rows.map(r => r.length - 1)), cw = Math.min(104, 470 / nc), lw = 76, rh = 54, tw = lw + nc * cw, x0 = (MW - tw) / 2, y0 = 120;
  let o = '';
  rows.forEach((r, ri) => {
    const y = y0 + ri * (rh + 8);
    o += kg('u' + ri, x0, y, `<rect class="ls-cell unit" width="${lw - 6}" height="${rh}" rx="10"/>` + tx((lw - 6) / 2, rh / 2 + 8, r[0], 'ls-celltxt'));
    for (let c = 1; c < r.length; c++) o += kg(`c${ri}_${c}`, x0 + lw + (c - 1) * cw, y, `<rect class="ls-cell" width="${f1(cw - 6)}" height="${rh}" rx="10"/>` + tx((cw - 6) / 2, rh / 2 + 8, nf(r[c]), 'ls-celltxt'));
  });
  const ybot = y0 + rows.length * (rh + 8) - 8, cxOf = idx => x0 + lw + (idx - 1) * cw + (cw - 6) / 2;
  (st.pijlen || []).forEach((p, i) => {
    const a = cxOf(p.van), b = cxOf(p.naar), dx = b - a, h = 40;
    o += kg('up' + i, a, y0 - 6, `<path class="ls-hop draw" pathLength="1" d="M0 0 Q${f1(dx / 2)} ${-h * 1.6} ${f1(dx)} 0"/><g class="tip"><path class="ls-tip" d="M0 0 L-10 -6 L-10 6 Z" transform="translate(${f1(dx)} 0) rotate(${f1(Math.atan2(h * 1.6, dx / 2) * 180 / Math.PI)})"/>${tx(dx / 2, -h * .8 - 8, p.label || '', 'ls-hoplbl')}</g>`);
    o += kg('dn' + i, a, ybot + 6, `<path class="ls-hop draw" pathLength="1" d="M0 0 Q${f1(dx / 2)} ${h * 1.6} ${f1(dx)} 0"/><g class="tip"><path class="ls-tip" d="M0 0 L-10 -6 L-10 6 Z" transform="translate(${f1(dx)} 0) rotate(${f1(-Math.atan2(h * 1.6, dx / 2) * 180 / Math.PI)})"/>${tx(dx / 2, h * .8 + 20, p.label || '', 'ls-hoplbl')}</g>`);
  });
  return o;
};
MODELS.klok = (st, ctx) => {
  const cx = 320, cy = 170, r = 128, h = st.h || 0, m = st.m || 0, ha = (h % 12) * 30 + m * .5, ma = m * 6;
  const ang = (id, to) => { ctx = ctx || {}; const A = ctx.ang || (ctx.ang = {}); if (A[id] == null) { A[id] = to; return to; } let d = ((to - A[id]) % 360 + 540) % 360 - 180; A[id] += d; return A[id]; };
  let o = `<circle class="ls-face" cx="${cx}" cy="${cy}" r="${r}"/>`;
  for (let i = 0; i < 60; i++) { const [x1, y1] = polar(cx, cy, r - (i % 5 ? 6 : 14), i * 6), [x2, y2] = polar(cx, cy, r - 2, i * 6); o += `<path class="ls-tick ${i % 5 ? '' : 'big'}" d="M${f1(x1)} ${f1(y1)} L${f1(x2)} ${f1(y2)}"/>`; }
  for (let i = 1; i <= 12; i++) { const [x, y] = polar(cx, cy, r - 32, i * 30); o += tx(x, y + 8, i, 'ls-clknum'); }
  if (st.sector && st.sector.tot !== st.sector.van) {
    const a1 = st.sector.van * 6, a2 = st.sector.tot * 6, span = ((a2 - a1) % 360 + 360) % 360 || 360, [x1, y1] = polar(cx, cy, r - 18, a1), [x2, y2] = polar(cx, cy, r - 18, a1 + span);
    o += kg('sec', 0, 0, `<path class="ls-sector" d="M${cx} ${cy} L${f1(x1)} ${f1(y1)} A${r - 18} ${r - 18} 0 ${span > 180 ? 1 : 0} 1 ${f1(x2)} ${f1(y2)} Z"/>`);
  }
  o += kg('hh', 0, 0, `<path class="ls-hand hour" d="M${cx} ${cy + 10} L${cx} ${cy - 66}"/>`, { rot: ang('hh', ha), org: `${cx}px ${cy}px` });
  o += kg('mh', 0, 0, `<path class="ls-hand min" d="M${cx} ${cy + 14} L${cx} ${cy - 104}"/>`, { rot: ang('mh', ma), org: `${cx}px ${cy}px` });
  o += `<circle class="ls-hub" cx="${cx}" cy="${cy}" r="7"/>` + (st._ask ? '' : kg('dig', 530, 178, tx(0, 0, tstr(h, m), 'ls-valbig')));
  return o;
};
MODELS.geld = st => {
  const cs = st.centen || [], sum = cs.reduce((a, b) => a + b, 0), info = c => c >= 500 ? { w: 84, h: 46, note: 1 } : { w: 56, h: 56, note: 0 };
  const rows = []; let cur = [], cw = 0;
  cs.forEach((c, i) => { const w = info(c).w + 12; if (cw + w > 560 && cur.length) { rows.push(cur); cur = []; cw = 0; } cur.push({ c, i, w }); cw += w; });
  if (cur.length) rows.push(cur);
  let o = ''; const rh = 70, y0 = Math.max(46, 150 - rows.length * rh / 2);
  rows.forEach((row, ri) => {
    const tw = row.reduce((a, b) => a + b.w, 0); let x = (MW - tw) / 2;
    row.forEach(e => {
      const inf = info(e.c), name = e.c < 100 ? e.c + ' ct' : e.c % 100 ? euro(e.c) : '€ ' + e.c / 100, cls = e.c >= 500 ? 'note' : e.c >= 100 ? 'coin2' : e.c === 50 ? 'coin1' : 'coin0';
      o += kg('m' + e.i, x + inf.w / 2, y0 + ri * rh + 30, (inf.note ? `<rect class="ls-money ${cls}" x="${-inf.w / 2}" y="${-inf.h / 2}" width="${inf.w}" height="${inf.h}" rx="7"/>` : `<circle class="ls-money ${cls}" r="${inf.w / 2}"/>`) + tx(0, 6, name, 'ls-mtxt'));
      x += e.w;
    });
  });
  if (st.totaal !== false && !st._ask) o += kg('tot', MW / 2, 318, tx(0, 0, tri(['Samen', null, 'Total']) + ': ' + euro(sum), 'ls-valbig'));
  return o;
};
MODELS.grafiek = st => {
  const P = st.punten || [], n = P.length || 1, L0 = 80, R0 = 604, T0 = 56, B0 = 270, ys = P.map(p => +p[1]), yln = (st.yl || []).map(Number), numYl = yln.length >= 2 && yln.every(isFinite);
  const ymin = numYl ? Math.min(...yln) : 0, ymax = numYl ? Math.max(...yln, ...ys) : (Math.max(...ys, 1) * 1.1), Y = v => B0 - (v - ymin) / ((ymax - ymin) || 1) * (B0 - T0);
  const bar = st.type === 'staaf', xs = P.map(p => +p[0]), numX = !bar && xs.every(isFinite) && Math.max(...xs) > Math.min(...xs), xmin = Math.min(...xs), xmax = Math.max(...xs);
  const X = i => bar || !numX ? L0 + 40 + (n > 1 ? i * (R0 - L0 - 80) / (n - 1) : (R0 - L0 - 80) / 2) : L0 + 30 + (xs[i] - xmin) / (xmax - xmin) * (R0 - L0 - 60);
  let o = st.titel ? tx(MW / 2, 28, st.titel, 'ls-gtitle') : '';
  const yl = st.yl || [];
  yl.forEach((v, i) => { const y = numYl ? Y(+v) : B0 - i * (B0 - T0) / Math.max(1, yl.length - 1); o += `<path class="ls-grid" d="M${L0} ${f1(y)} H${R0}"/>` + tx(L0 - 10, y + 6, nf(v), 'ls-num', 'end'); });
  o += `<path class="ls-axis" d="M${L0} ${T0 - 8} V${B0} H${R0 + 10}"/>`;
  const xl = st.xl || []; xl.forEach((v, i) => { const x = xl.length === n ? X(i) : L0 + 30 + i * (R0 - L0 - 60) / Math.max(1, xl.length - 1); o += tx(x, B0 + 28, nf(v), 'ls-num'); });
  if (bar) { const bw = Math.min(56, (R0 - L0) / n * .6); P.forEach((p, i) => { const h = Math.max(0, B0 - Y(+p[1])); o += kg('bar' + i, X(i), B0, `<rect class="ls-gbar" x="${-bw / 2}" y="-100" width="${f1(bw)}" height="100" rx="5"/>`, { sy: h / 100 }) + kg('vl' + i, X(i), Y(+p[1]) - 10, tx(0, 0, nf(+p[1]), 'ls-small')); }); }
  else {
    o += kg('line', 0, 0, `<path class="ls-gline draw" pathLength="1" d="${P.map((p, i) => (i ? 'L' : 'M') + f1(X(i)) + ' ' + f1(Y(+p[1]))).join(' ')}"/>`);
    P.forEach((p, i) => { o += kg('p' + i, X(i), Y(+p[1]), '<circle class="ls-gdot" r="7"/>') + kg('vl' + i, X(i), Y(+p[1]) - 16, tx(0, 0, nf(+p[1]), 'ls-small')); });
  }
  return o;
};
MODELS.woord = st => {
  const parts = st.delen || [], kleur = st.kleur || {}, label = st.label || {}, klap = !!st.klap, gap = klap ? 36 : 14, ws = parts.map(p => String(p).length * 38 + 34);
  let tot = ws.reduce((a, b) => a + b, 0) + (parts.length - 1) * gap, sc = Math.min(1, 580 / (tot || 1)), x = (MW - tot * sc) / 2;
  const NAME = { stam: 'stam', klank: 'klank', regel: 'regel', let: 'let op' };
  let o = '';
  parts.forEach((p, i) => {
    const w = ws[i] * sc, k = kleur[i], lab = label[i] != null ? label[i] : k ? NAME[k] : '';
    o += kg('p' + i, x, 100, `<rect class="ls-wpart ${k ? 'k-' + k : ''}" width="${f1(w)}" height="96" rx="16"/><text x="${f1(w / 2)}" y="66" class="ls-t ls-wtxt" text-anchor="middle" style="font-size:${f1(54 * sc)}px">${esc(p)}</text>` + (lab ? tx(w / 2, 124, lab, 'ls-wlab') : '') + (klap ? tx(w / 2, -16, '👏 ' + (i + 1), 'ls-wclap') : ''));
    x += w + gap * sc;
  });
  return o;
};
MODELS.zin = st => {
  const W0 = st.woorden || [], rol = st.rol || {}, ws = W0.map(w => String(w).length * 17 + 40), gap = 16, loc = 70, tot = ws.reduce((a, b) => a + b, 0) + W0.length * gap + loc, sc = Math.min(1, 600 / tot);
  const RN = { pv: 'pv', ow: 'ow', wg: 'wg', ander: '' }, FULL = { pv: 'persoonsvorm', ow: 'onderwerp', wg: 'werkwoordelijk gezegde' };
  let x = (MW - tot * sc) / 2, o = kg('loc', x, 150, `<g transform="scale(${sc})"><rect class="ls-loco" x="0" y="-34" width="62" height="56" rx="10"/><rect class="ls-loco" x="38" y="-56" width="24" height="26" rx="4"/><circle class="ls-wheel" cx="14" cy="26" r="11"/><circle class="ls-wheel" cx="48" cy="26" r="11"/></g>`);
  x += loc * sc; const used = new Set();
  W0.forEach((w, i) => {
    const r = rol[i] || 'ander', wd = ws[i] * sc; used.add(r);
    o += kg('w' + i, x, 150, `<g transform="scale(${sc})"><path class="ls-conn" d="M-${gap} 0 H0"/><rect class="ls-wagon r-${r}" x="0" y="-34" width="${ws[i]}" height="56" rx="10"/><circle class="ls-wheel" cx="${f1(ws[i] * .25)}" cy="26" r="9"/><circle class="ls-wheel" cx="${f1(ws[i] * .75)}" cy="26" r="9"/></g>` + `<text x="${f1(wd / 2)}" y="${f1(-4 * sc)}" class="ls-t ls-ztxt" text-anchor="middle" style="font-size:${f1(30 * sc)}px">${esc(w)}</text>`);
    if (RN[r]) o += kg('r' + i, x + wd / 2, 226, `<rect class="ls-badge r-${r}" x="-26" y="-22" width="52" height="34" rx="17"/>` + tx(0, 2, RN[r], 'ls-badgetxt'));
    x += (ws[i] + gap) * sc;
  });
  const leg = [...used].filter(r => FULL[r]).map(r => `${RN[r]} = ${FULL[r]}`).join('  ·  ');
  return o + (leg ? tx(MW / 2, 300, leg, 'ls-small') : '');
};
MODELS.kaart = st => {
  const w = st.w || 6, h = st.h || 5, all = [...(st.items || []), ...(st.route || []).map(p => ({ x: p[0], y: p[1] }))];
  const base1 = all.length && all.every(p => p.x >= 1 && p.y >= 1) && all.some(p => p.x === w || p.y === h) ? 1 : (all.length && all.every(p => p.x >= 1 && p.y >= 1) && !all.some(p => p.x === 0 || p.y === 0) ? 1 : 0);
  const cs = Math.min(460 / w, 262 / h), gx = 34 + (MW - 34 - w * cs) / 2 - 40, gy = 40, C = (px, py) => [gx + (px - base1 + .5) * cs, gy + (py - base1 + .5) * cs];
  let o = `<rect class="ls-map" x="${f1(gx)}" y="${gy}" width="${f1(w * cs)}" height="${f1(h * cs)}" rx="8"/>`;
  for (let i = 0; i <= w; i++) o += `<path class="ls-grid" d="M${f1(gx + i * cs)} ${gy} V${f1(gy + h * cs)}"/>`;
  for (let j = 0; j <= h; j++) o += `<path class="ls-grid" d="M${f1(gx)} ${f1(gy + j * cs)} H${f1(gx + w * cs)}"/>`;
  for (let i = 0; i < w; i++) o += tx(gx + (i + .5) * cs, gy - 10, String.fromCharCode(65 + i), 'ls-num');
  for (let j = 0; j < h; j++) o += tx(gx - 14, gy + (j + .5) * cs + 7, String(j + 1), 'ls-num');
  if (st.route && st.route.length > 1) o += kg('route', 0, 0, `<path class="ls-route draw" pathLength="1" d="${st.route.map((p, i) => { const [x, y] = C(p[0], p[1]); return (i ? 'L' : 'M') + f1(x) + ' ' + f1(y); }).join(' ')}"/>`);
  (st.items || []).forEach((it, i) => { const [x, y] = C(it.x, it.y); o += kg('i' + i, x, y, tx(0, 8, it.ico || '📍', 'ls-ico', 'middle') + (it.label ? tx(0, cs * .5 + 14, it.label, 'ls-small') : '')); });
  if (st.kompas) o += kg('kompas', 586, 76, `<circle class="ls-face" r="34"/><path class="ls-tip" d="M0 -26 L7 0 L-7 0 Z"/>` + tx(0, -38, 'N', 'ls-small') + tx(0, 52, 'Z', 'ls-small') + tx(46, 5, 'O', 'ls-small') + tx(-46, 5, 'W', 'ls-small'));
  return o;
};
MODELS.tekst = st => `<div class="ls-tekst-in">${st.html || ''}</div>`;

const MODEL_ALT = { brug: 'getallenlijn als brug', thermo: 'thermometer', strook: 'breukstrook', taart: 'taart in stukken', blokken: 'blokken', plaats: 'plaatswaarde', tabel: 'verhoudingstabel', klok: 'klok', geld: 'geld', grafiek: 'grafiek', woord: 'woord in stukjes', zin: 'zin als trein', kaart: 'kaart', tekst: 'tekst' };
// los plaatje (zonder beweging): voor vragen met beeld
function modelSVG(model, st, cls = '') {
  if (!MODELS[model]) return '';
  if (model === 'tekst') return `<div class="ls-tekst-in ${cls}">${MODELS.tekst(st || {})}</div>`;
  let inner = ''; try { inner = MODELS[model](st || {}, {}); } catch (e) { inner = ''; }
  return `<svg class="ls-mini ${cls}" viewBox="0 0 ${MW} ${MH}" role="img" aria-label="${esc(MODEL_ALT[model] || model)}">${inner}</svg>`;
}

/* ---------- 4. filmspeler ---------- */
const lsShuf = (opts, goed) => { const idx = shuffle(opts.map((_, i) => i)); return { opts: idx.map(i => opts[i]), goed: idx.indexOf(goed) }; };
const FP = { scenes: [], i: 0, playing: false, token: 0, timer: 0, opts: null, stil: false, noVoice: false, resume: false };
function lsStopFilm() { FP.token++; clearTimeout(FP.timer); FP.playing = false; FP.resume = false; try { stopSpeech(); } catch (e) { } }
// een uitspraak per scene; "klaar" komt van het einde van de stem (dat is het enige wat de Tover Sleutel doorgeeft)
function lsSpeak(text, done, fail) {
  try {
    const ss = window.speechSynthesis; if (!ss || !text) return false;
    const v = typeof pickNlVoice === 'function' ? pickNlVoice() : null;
    if (!v && ss.getVoices().length) return false;
    ss.cancel();
    const u = new SpeechSynthesisUtterance(text); if (v) { u.voice = v; u.lang = v.lang; } else u.lang = 'nl-NL'; u.rate = .9;
    u.onend = () => done && done();
    u.onerror = e => { if (e && (e.error === 'interrupted' || e.error === 'canceled')) return; fail && fail(); };
    ss.speak(u); return true;
  } catch (e) { return false; }
}
const lsCanSpeak = () => !FP.stil && !FP.noVoice && typeof canRead === 'function' && canRead() && !!window.speechSynthesis;

function lsCapture(layer) { const m = new Map(); $$('[data-k]', layer).forEach(e => m.set(e.dataset.k, { t: e.dataset.t, html: e.outerHTML })); return m; }
function lsFlip(layer, prev) {
  const seen = new Set(), EASE = 'cubic-bezier(.4,0,.2,1)';
  $$('[data-k]', layer).forEach(el => {
    const k = el.dataset.k, o = prev.get(k); seen.add(k);
    try {
      if (o) { if (o.t !== el.dataset.t) el.animate([{ transform: o.t }, { transform: el.dataset.t }], { duration: 650, easing: EASE }); }
      else {
        const dr = $$('.draw', el);
        if (dr.length) { dr.forEach(p => p.animate([{ strokeDashoffset: 1 }, { strokeDashoffset: 0 }], { duration: 750, easing: 'ease-out', fill: 'backwards' })); $$('.tip', el).forEach(p => p.animate([{ opacity: 0 }, { opacity: 1 }], { duration: 300, delay: 650, fill: 'backwards' })); }
        else el.animate([{ opacity: 0 }, { opacity: 1 }], { duration: 450, delay: 200, fill: 'backwards' });
      }
    } catch (e) { }
  });
  prev.forEach((o, k) => {
    if (seen.has(k)) return;
    layer.insertAdjacentHTML('beforeend', `<g class="ghost">${o.html}</g>`);
    const g = layer.lastElementChild;
    try { g.animate([{ opacity: 1 }, { opacity: 0 }], { duration: 350 }).onfinish = () => g.remove(); } catch (e) { g.remove(); }
    setTimeout(() => { if (g.isConnected) g.remove(); }, 700);
  });
}
function lsMakeLayer(model) {
  if (model === 'tekst') return `<div class="ls-layer ls-tekst" data-model="tekst"></div>`;
  return `<svg class="ls-layer" data-model="${model}" viewBox="0 0 ${MW} ${MH}" preserveAspectRatio="xMidYMid meet" aria-hidden="true"></svg>`;
}
function lsStage(stage, sc, anim) {
  if (!MODELS[sc.model]) return;
  $$('.ls-layer.out', stage).forEach(x => x.remove());
  const cur = $('.ls-layer', stage);
  if (cur && cur.dataset.model === sc.model && sc.model !== 'tekst') {
    const prev = lsCapture(cur); cur._ctx = cur._ctx || {};
    cur.innerHTML = MODELS[sc.model](sc.st || {}, cur._ctx);
    if (anim) lsFlip(cur, prev);
    return;
  }
  stage.insertAdjacentHTML('beforeend', lsMakeLayer(sc.model));
  const lay = stage.lastElementChild; lay._ctx = {};
  lay.innerHTML = MODELS[sc.model](sc.st || {}, lay._ctx);
  if (cur) {
    cur.classList.add('out');
    if (anim) { try { cur.animate([{ opacity: 1 }, { opacity: 0 }], { duration: 450 }).onfinish = () => cur.remove(); lay.animate([{ opacity: 0 }, { opacity: 1 }], { duration: 450, fill: 'backwards' }); } catch (e) { cur.remove(); } setTimeout(() => { if (cur.isConnected) cur.remove(); }, 700); }
    else cur.remove();
  }
}

function lsFilmOpen(host, scenes, opts) {
  scenes = (scenes || []).filter(s => s && MODELS[s.model]);
  Object.assign(FP, { scenes, i: 0, playing: false, opts: opts || {}, token: FP.token + 1, resume: false });
  clearTimeout(FP.timer);
  FP.stil = !!lijn().stil; FP.noVoice = false;
  host.innerHTML = `<div class="ls-film">
    <div class="ls-stage" id="lsstage" aria-hidden="true"></div>
    <div class="ls-cap" id="lscap" aria-live="polite"></div>
    <div class="ls-jouw" id="lsjouw"></div>
    <div class="ls-fdots" id="lsfdots" aria-hidden="true"></div>
    <div class="ls-ctl" id="lsctl"></div></div>`;
  lsFilmGo(0, false, false);
}
function lsFilmCtl() {
  const c = $('#lsctl'); if (!c) return;
  const last = FP.i >= FP.scenes.length - 1, canV = lsCanSpeak(), eo = FP.opts, ae = document.activeElement, focusId = ae && c.contains(ae) ? ae.id : '';
  c.innerHTML =`<button class="ls-cbtn" id="fprev" aria-label="${ls('prev')}" ${FP.i === 0 ? 'disabled' : ''}>◀</button>
    ${canV ? `<button class="ls-cbtn main" id="fplay" aria-label="${FP.playing ? ls('pause') : ls('play')}" aria-pressed="${FP.playing}">${FP.playing ? '⏸' : '▶'}<span>${FP.playing ? ls('pause') : ls('play')}</span></button>` : ''}
    <button class="ls-cbtn" id="freplay" aria-label="${ls('replay')}">⟲</button>
    <button class="ls-cbtn ${canV ? '' : 'main'} ${last ? 'fin' : ''}" id="fnext" aria-label="${last ? esc(eo.endLabel || ls('filmEnd')) : ls('nextScene')}">${last ? '✓ ' + esc(eo.endLabel || ls('filmEnd')) : ls('volgende') + ' ▶'}</button>
    <button class="ls-cbtn small" id="fstil" aria-pressed="${FP.stil}" aria-label="${ls('readOnly')}">📖 <span>${ls('readOnly')}${FP.stil ? ' ✓' : ''}</span></button>`;
  $('#fprev').onclick = () => lsFilmGo(FP.i - 1, true, FP.playing);
  if ($('#fplay')) $('#fplay').onclick = lsFilmToggle;
  $('#freplay').onclick = () => lsFilmGo(FP.i, false, true);
  $('#fnext').onclick = () => { if (last) { lsStopFilm(); eo.onEnd && eo.onEnd(); } else lsFilmGo(FP.i + 1, true, FP.playing); };
  $('#fstil').onclick = () => { FP.stil = !FP.stil; lijn().stil = FP.stil; save(); lsStopFilm(); lsFilmCtl(); };
  if (focusId) { const f = $('#' + focusId, c); if (f && !f.disabled) f.focus({ preventScroll: true }); }
}
function lsFilmToggle() {
  if (FP.playing) { FP.playing = false; FP.resume = false; FP.token++; clearTimeout(FP.timer); try { stopSpeech(); } catch (e) { } lsFilmCtl(); return; }
  FP.playing = true;
  if (FP.i >= FP.scenes.length - 1 && !lsJouwOpen(FP.scenes[FP.i])) { lsFilmGo(0, true, true); return; }
  lsFilmGo(FP.i, false, true);
}
function lsJouwOpen(sc) { return !!(sc && sc.jouw && sc.jouw.opties && !sc.jouw._done); }
function lsCapHTML(t) { return `<span class="ls-capt">${esc(t || '')}</span>${FP.noVoice && !FP.stil ? `<small class="ls-novoice">${ls('noVoice')}</small>` : ''}`; }
function lsFilmGo(i, anim, speak) {
  if (i < 0 || i >= FP.scenes.length) return;
  FP.token++; clearTimeout(FP.timer); try { stopSpeech(); } catch (e) { }
  FP.i = i; const sc = FP.scenes[i], stage = $('#lsstage'); if (!stage) return;
  if (sc.jouw) sc.jouw._done = false;
  // Een "jouw beurt"-scene toont eerst de vorige stand (zonder het antwoord) en laat het antwoord pas zien nadat het kind gekozen heeft.
  const asking = lsJouwOpen(sc), prev = asking && i > 0 ? FP.scenes[i - 1] : null, shown = prev || sc;
  lsStage(stage, asking ? Object.assign({}, shown, { st: Object.assign({}, shown.st || {}, { _ask: true }) }) : shown, anim && lsAnimOK());   // _ask: modellen verbergen het antwoord (digitale tijd, totaal)
  stage.setAttribute('aria-hidden', sc.model === 'tekst' ? 'false' : 'true');   // het plaatje is sier; het onderschrift (aria-live) vertelt het
  $('#lscap').innerHTML = lsCapHTML(asking ? (prev ? prev.say : '') : sc.say);
  $('#lsfdots').innerHTML = FP.scenes.map((_, k) => `<span class="${k === i ? 'on' : k < i ? 'done' : ''}"></span>`).join('') + `<small>${i + 1} / ${FP.scenes.length}</small>`;
  lsFilmJouw(sc);
  lsFilmCtl();
  if (speak) lsFilmSpeak();
}
function lsFilmSpeak() {
  const sc = FP.scenes[FP.i], my = FP.token; if (!lsCanSpeak()) return;
  const asking = lsJouwOpen(sc);
  const ok = lsSpeak(asking ? (sc.jouw.vraag || '') : (sc.say || ''), () => {
    if (my !== FP.token) return;
    FP.timer = setTimeout(() => {
      if (my !== FP.token || !FP.playing) return;
      if (asking) { FP.playing = false; FP.resume = true; lsFilmCtl(); return; }   // jouw beurt: even stil, maar niets blokkeert
      if (!lsAnimOK()) { FP.playing = false; lsFilmCtl(); return; }                 // Rustig: stap voor stap
      if (FP.i < FP.scenes.length - 1) lsFilmGo(FP.i + 1, true, true); else { FP.playing = false; lsFilmCtl(); }
    }, 700);
  }, () => { if (my !== FP.token) return; FP.noVoice = true; FP.playing = false; lsFilmGo(FP.i, false, false); });
  if (!ok) { FP.noVoice = true; FP.playing = false; lsFilmCtl(); }
}
function lsFilmReveal() {
  const sc = FP.scenes[FP.i], stage = $('#lsstage'); if (!sc || !sc.jouw || !stage) return;
  sc.jouw._done = true;
  lsStage(stage, sc, lsAnimOK());
  $('#lscap').innerHTML = lsCapHTML(sc.say);
  if (FP.resume && lsCanSpeak()) { FP.resume = false; FP.playing = true; FP.token++; clearTimeout(FP.timer); try { stopSpeech(); } catch (e) { } lsFilmCtl(); lsFilmSpeak(); }
  else lsFilmCtl();
}
function lsFilmJouw(sc) {
  const box = $('#lsjouw'); if (!box) return;
  if (!sc.jouw || !sc.jouw.opties) { box.innerHTML = ''; return; }
  const J = sc.jouw; if (!J._s) J._s = lsShuf(J.opties, J.goed);
  box.innerHTML = `<div class="ls-jouwin"><b>🙋 ${ls('jouwBeurt')}</b><p>${esc(J.vraag || '')}</p><div class="ls-opts">${J._s.opts.map((o, k) => `<button class="ls-opt" data-o="${k}">${esc(o)}</button>`).join('')}</div><div class="ls-jmsg" id="ljmsg" aria-live="polite"></div></div>`;
  $$('.ls-opt', box).forEach(b => b.onclick = () => {
    const k = +b.dataset.o, msg = $('#ljmsg');
    if (k === J._s.goed) {
      b.classList.add('right'); b.insertAdjacentHTML('beforeend', ' ✓'); $$('.ls-opt', box).forEach(x => x.disabled = true); msg.textContent = ls('jaHoor'); SND.ok();
      const my = FP.token; setTimeout(() => { if (my === FP.token && FP.scenes[FP.i] === sc) lsFilmReveal(); }, 450);
    } else { b.classList.add('tried'); b.disabled = true; b.insertAdjacentHTML('beforeend', ' ↻'); msg.textContent = ls('jouwNee'); SND.click(); }
  });
}
document.addEventListener('visibilitychange', () => { if (document.hidden && FP.playing) lsFilmToggle(); });

/* ---------- 5. vragen stellen (hergebruikt renderInput, currentGuess, checkAnswer, answerText van app.js) ---------- */
const LEER = { key: null, les: null, beat: '', ask: null, active: false, used: null, extraDone: false, bad: [] };
const BEAT_ALIAS = { extra: 'check', bewaar: 'check', stop: 'klaar', proef: 'zelf' };

function lsFrame(body, o = {}) {
  const el = $('#leerles'), tp = TOPIC[LEER.key], s = SUBJECT[tp.subject];
  const cur = BEAT_ALIAS[LEER.beat] || LEER.beat, bi = lsBeats.findIndex(b => b[0] === cur);
  el.innerHTML = `<div class="topbar"><button class="iconbtn" data-act="lback" aria-label="${ls('terug')}">←</button><div class="tb-title">${tp.ico} ${esc(LEER.les ? LEER.les.titel : ls('proef'))}</div>
    <div class="tb-stats"><span class="pill star">⭐ <b class="starcount">${D.stars}</b></span></div></div>
    <div class="wrap narrow ls" style="--sc:${s.color};--sl:${s.light};--sd:${s.dark}">
    ${o.nobeats || !LEER.les ? '' : `<nav class="ls-beats" aria-label="Onderdelen van de les">${lsBeats.map((b, i) => `<span class="${i < bi ? 'done' : i === bi ? 'now' : ''}" ${i === bi ? 'aria-current="step"' : ''}>${i < bi ? '✓ ' : ''}${ls(b[1])}</span>`).join('')}</nav>`}
    ${body}</div>`;
  $('[data-act="lback"]', el).onclick = leerBack;
  show('leerles'); window.scrollTo(0, 0);
}
function lsMsg(o) {
  lsFrame(`<div class="card ls-msg center">${mekSVG(o.mood || 'blij')}<h2>${o.title}</h2>${o.text ? `<p>${o.text}</p>` : ''}${o.html || ''}<div class="ls-btns">${o.btns.map((b, i) => `<button class="btn ${b.cls || 'primary'} huge" data-i="${i}">${b.label}</button>`).join('')}</div></div>`, o);
  $$('.ls-btns .btn', $('#leerles')).forEach(b => b.onclick = () => { SND.click(); o.btns[+b.dataset.i].fn(); });
}
function lsStamp(text, kind) {
  if (lijn().stempels === false) return `<div class="ls-stamptxt">${esc(text)}</div>`;
  return `<svg class="ls-stamp ${kind || ''}" viewBox="0 0 160 160" role="img" aria-label="${esc(ls('stempel'))}: ${esc(text)}"><circle class="o" cx="80" cy="80" r="72"/><circle class="i" cx="80" cy="80" r="60"/><text x="80" y="76" text-anchor="middle" class="s1">⭐</text><text x="80" y="108" text-anchor="middle" class="s2">${esc(text)}</text></svg>`;
}

/* een vraag klaarmaken: GEN (via de generator van het onderwerp) of een vaste vraag */
function lsPrep(raw, used) {
  const key = LEER.key; if (raw && raw.q && !raw.kind && !raw.gen) raw = raw.q;
  let q;
  if (raw && raw.gen) {
    const tp = TOPIC[raw.gen] || TOPIC[key];
    for (let n = 0; n < 10; n++) { q = tp.gen(raw.diff || 'medium'); const k = q.key || strip(q.text || ''); if (!used || !used.has(k)) { if (used) used.add(k); break; } }
    q.topic = tp;
  } else {
    q = Object.assign({}, raw); const tp = TOPIC[key]; q.topic = tp;
    if (q.kind === 'num' && !Number.isInteger(q.answer) && tp.comma === false) q.topic = Object.assign({}, tp, { comma: true });
    if (q.kind === 'choice' && !q.noshuffle && Array.isArray(q.choices)) { const sh = lsShuf(q.choices, q.answer); q.choices = sh.opts; q.answer = sh.goed; }
  }
  return q;
}
function lsToReview(q, tag) {
  const tp = q.topic; if (!tp || !TOPIC[tp.key] || typeof tp.gen !== 'function') return;
  let item = q.item;
  if (item == null) { try { const g = tp.gen('medium'); if (g && g.item != null) item = g.item; } catch (e) { } }
  if (item == null) item = 'l' + lsHash(strip(q.text || '') + (tag || ''));
  D.review[tp.key + '|' + item] = { topic: tp.key, item, box: 1, due: addDays(1) };
}
function lsRecord(q, ok) {
  const tp = q.topic; if (!tp || !TOPIC[tp.key]) return;
  const ts = topicStats(tp.key); ts.answered++; ts.recent.push(ok ? 1 : 0); if (ts.recent.length > 20) ts.recent.shift(); D.counters.answered++;
  if (ok) { ts.correct++; D.counters.correct++; if (tp.subject === 'papiamentu') D.counters.pap++; }
  logDay(10, ok);
  if (!D.days.includes(today())) D.days.push(today());
  if (q.item != null) srRecord(q, ok); else if (!ok) lsToReview(q);
  if (!ok) D.recentWrong = [{ k: tp.key, q: strip(q.text || '').slice(0, 90), a: strip(answerText(q) || '').slice(0, 40), d: today() }, ...(D.recentWrong || [])].slice(0, 12);
  save();
}

/* cfg: { q, label, stap, hint: 'auto'|'knop'|'geen', retry, skip, neutral, rec, onDone } */
function lsAsk(cfg) {
  const q = cfg.q, key = LEER.key, ap = LES[key] && LES[key].aanpak;
  clearTimeout(LEER.ask && LEER.ask.auto);
  LEER.ask = cfg; Object.assign(cfg, { tries: 0, first: null, fin: false, hints: 0, skipped: false });
  Object.assign(S, { q, input: { a: '', r: '', field: 'a' }, sel: new Set(), order: [], ext: {}, poolFor: null, pool: null, locked: false, mode: 'practice', challenge: null, potion: false });
  const hasHint = cfg.hint !== 'geen' && (q.hint || ap);
  lsFrame(`<div class="card ls-q">
    <div class="ls-qlab">${esc(cfg.label || '')}</div>
    ${cfg.stap ? `<div class="ls-stap">${ls('stap')}: <b>${esc(cfg.stap)}</b></div>` : ''}
    <div class="qtext ${q.long ? 'long' : ''}" id="qtext">${q.text}</div>
    ${q.visual ? `<div class="qvis">${q.visual}</div>` : ''}
    ${q.beeld && q.beeld.model ? `<div class="ls-beeld">${modelSVG(q.beeld.model, q.beeld.st)}</div>` : ''}
    <div class="ls-help">${hasHint && q.hint ? `<button class="btn small ghost" id="lshint">💡 ${ls('hint')}</button>` : ''}${hasHint && ap ? `<button class="btn small ghost" id="lsap">🪄 ${ls('aanpak')}</button>` : ''}${cfg.skip ? `<button class="btn small ghost" id="lsskip">${ls('skip')}</button>` : ''}${typeof canRead === 'function' && canRead() && q.long ? `<button class="btn small ghost" id="lsread" aria-label="${ls('lees')}">🔊 ${ls('lees')}</button>` : ''}</div>
    <div class="hintbox" id="hintbox"></div></div>
    <div class="qinput" id="qinput"></div><div class="ls-fb" id="lsfb" aria-live="polite"></div>`, { nobeats: cfg.nobeats });
  const hb = $('#hintbox'), showBox = (what) => {
    cfg.hints++; hb.innerHTML = (what === 'ap' || what === 'both' ? aanpakHTML(key) : '') + (what === 'hint' || what === 'both' ? `<div class="ls-hint">💡 ${q.hint || ''}</div>` : ''); hb.classList.add('show');
  };
  if ($('#lshint')) $('#lshint').onclick = () => showBox('hint');
  if ($('#lsap')) $('#lsap').onclick = () => showBox('ap');
  if ($('#lsskip')) $('#lsskip').onclick = lsSkip;
  if ($('#lsread')) $('#lsread').onclick = () => speakNL(strip(q.text));
  if (cfg.hint === 'auto' && hasHint) showBox(q.hint && ap ? 'both' : q.hint ? 'hint' : 'ap');
  renderInput();
}
// app.js roept submit() aan vanuit de invoer; in de Leerschool nakijken we hier
if (typeof submit === 'function') { const _sub = submit; submit = function (c) { if (LEER.ask && current === 'leerles') return lsSubmit(c); return _sub(c); }; }
function lsSubmit(choiceIdx) {
  if (S.locked || !LEER.ask) return;
  const q = S.q, g = currentGuess(choiceIdx);
  if (KINDS[q.kind] && KINDS[q.kind].empty(g)) { shake($('.xk')); return; }
  if (['num', 'time', 'rest'].includes(q.kind) && !g.a) { shake($('#ansrow')); return; }
  if (q.kind === 'time' && !parseTime(g.a)) { shake($('#ansrow')); toast(t('timeFormat')); return; }
  lsGrade(checkAnswer(q, g), g, choiceIdx);
}
function lsSkip() {
  const cfg = LEER.ask; if (!cfg || S.locked) return;
  S.locked = true; cfg.skipped = true; cfg.tries++; if (cfg.first == null) cfg.first = false; cfg.g = { skip: true };
  if (cfg.neutral) return lsDoneQ();
  lsReveal(cfg, S.q, { skip: true });
}
function lsMark(q, g, ci, neutral) {
  if (q.kind === 'choice') $$('#qinput .choice').forEach((b, i) => { b.disabled = true; if (neutral) { if (i === ci) b.classList.add('picked'); } else if (i === q.answer) b.classList.add('right'); else if (i === ci) b.classList.add('wrong'); });
  if (!neutral && KINDS[q.kind] && KINDS[q.kind].mark) try { KINDS[q.kind].mark(q, g && g.skip && KINDS[q.kind].guess ? KINDS[q.kind].guess() || g : g); } catch (e) { /* overgeslagen: niets om te kleuren */ }
  if (q.kind === 'tap') $$('.tw').forEach(b => { const i = +b.dataset.t; b.disabled = true; if (!neutral) { if (q.answer.includes(i)) b.classList.add('right'); else if (S.sel.has(i)) b.classList.add('wrong'); } });
  $$('#qinput button').forEach(b => { b.disabled = true; });
}
function lsGrade(ok, g, ci) {
  const cfg = LEER.ask, q = S.q; S.locked = true; cfg.tries++; cfg.g = g;
  if (cfg.first == null) cfg.first = ok;
  lsMark(q, g, ci, cfg.neutral);
  const fb = $('#lsfb');
  if (cfg.neutral) {
    const auto = lsAnimOK();
    fb.innerHTML = `<div class="ls-fbneutral">✓ ${ls('ok')}</div>${auto ? '' : `<button class="btn primary huge" id="lsnext">${ls('next')} →</button>`}`;
    if (auto) cfg.auto = setTimeout(lsDoneQ, 450); else $('#lsnext').onclick = lsDoneQ;
    return;
  }
  if (ok) {
    SND.ok(); sparkleBurst($('#qinput'), 8, glitterSyms ? glitterSyms() : undefined);
    fb.innerHTML = `<div class="ls-fbok"><b>✓ ${kies(tList(PRAISE, PRAISE_I18N))}</b></div><button class="btn primary huge" id="lsnext">${ls('next')} →</button>`;
    fb.className = 'ls-fb show ok'; $('#lsnext').onclick = lsDoneQ; if (lsAnimOK()) cfg.auto = setTimeout(lsDoneQ, 1500);
    return;
  }
  SND.boing();
  if (cfg.retry && cfg.tries === 1) {
    const m = lsMistake(q, g, LEER.key);
    fb.innerHTML = `<div class="ls-fbbad"><div class="ls-fb-h">${ls('probeer')}</div>${m ? `<p class="ls-note">${m.text}</p>${lsStepLine(m.step)}` : (q.hint ? `<p class="ls-note">💡 ${q.hint}</p>` : '')}
      <div class="ls-btns"><button class="btn primary" id="lsretry">${ls('again')}</button><button class="btn ghost" id="lsshow">${ls('show')}</button></div></div>`;
    fb.className = 'ls-fb show bad';
    $('#lsretry').onclick = () => lsRetry(ci); $('#lsshow').onclick = () => lsReveal(cfg, q, g);
    return;
  }
  lsReveal(cfg, q, g);
}
function lsStepLine(si) {
  const a = LES[LEER.key] && LES[LEER.key].aanpak; if (!a || !a.stappen || si == null || si < 0 || !a.stappen[si]) return '';
  return `<div class="ls-stepline">🪄 ${ls('stapNaam')}: <b>${si + 1}. ${esc(a.stappen[si])}</b></div>`;
}
function lsReveal(cfg, q, g) {
  const fb = $('#lsfb'), m = lsMistake(q, g, LEER.key), a = LES[LEER.key] && LES[LEER.key].aanpak;
  const si = m ? m.step : (a && a.stappen ? lsPickStep(LEER.key, ['check', 'controleer']) : -1);
  lsMark(q, g, g.choice, false);
  fb.innerHTML = `<div class="ls-fbbad"><div class="ls-fb-h">${ls('netNiet')}</div>${m ? `<p class="ls-note">${m.text}</p>` : ''}
    <p>${ls('antw')}: <b class="ans">${answerText(q)}</b></p>${q.explain ? `<div class="ls-fb-exp">${q.explain}</div>` : (q.hint ? `<div class="ls-fb-exp">${q.hint}</div>` : '')}${lsStepLine(si)}
    <button class="btn primary huge" id="lsnext">${ls('next')} →</button></div>`;
  fb.className = 'ls-fb show bad'; $('#lsnext').onclick = lsDoneQ;
  setTimeout(() => fb.scrollIntoView({ behavior: lsAnimOK() ? 'smooth' : 'auto', block: 'nearest' }), 60);
}
function lsRetry(ci) {
  const q = S.q; Object.assign(S, { input: { a: '', r: '', field: 'a' }, sel: new Set(), order: [], ext: {}, poolFor: null, pool: null, locked: false });
  $('#lsfb').innerHTML = ''; $('#lsfb').className = 'ls-fb';
  renderInput();
  if (q.kind === 'choice' && ci != null) { const b = $$('#qinput .choice')[ci]; if (b) { b.disabled = true; b.classList.add('gone'); } }
}
function lsDoneQ() {
  const cfg = LEER.ask; if (!cfg || cfg.fin) return; cfg.fin = true; clearTimeout(cfg.auto);
  try { stopSpeech(); } catch (e) { }
  cfg.onDone({ ok: !!cfg.first, skipped: cfg.skipped, q: cfg.q, g: cfg.g, hints: cfg.hints });
}
function lsRun(list, mk, done) {
  const res = []; let i = 0;
  const step = () => {
    if (i >= list.length) return done(res);
    const cfg = mk(list[i], i, list.length);
    cfg.onDone = r => { if (cfg.rec) lsRecord(r.q, r.ok); res.push(r); i++; step(); };
    lsAsk(cfg);
  };
  step();
}

/* ---------- 6. de les ---------- */
function lsSavePos(beat) {
  if (!LEER.les) return;
  if (!['aanpak', 'warm', 'film', 'samen', 'check', 'extra', 'zelf'].includes(beat)) return;
  lijn().pos[LEER.key] = { les: LEER.les.id, beat }; save();
}
function lsBeat(name) {
  LEER.beat = name; lsStopFilm(); lsSavePos(name);
  ({ aanpak: lsBAanpak, warm: lsBWarm, film: lsBFilm, samen: lsBSamen, check: lsBCheck, extra: lsBExtra, zelf: lsBZelf, klaar: lsBKlaar })[name]();
}
function lsOpenLesson(key, id, fromStart) {
  const d = LES[key]; if (!d || !d.lessen || !d.lessen.length) return;
  const les = lsLes(key, id) || lsNextLes(key) || d.lessen[0], tp = TOPIC[key];
  Object.assign(LEER, { key, les, active: true, used: new Set(), extraDone: false, bad: [], ask: null });
  L.subject = tp.subject; $('#quiz').innerHTML = '';
  const pos = lijn().pos[key]; let beat = 'aanpak';
  if (!fromStart && pos && pos.les === les.id && pos.beat) beat = pos.beat;
  lsBeat(beat);
}
function lsBAanpak() {
  const les = LEER.les;
  lsFrame(`<div class="card ls-intro"><div class="ls-goal">🎯 ${ls('doel')}: <b>${esc(les.doel || '')}</b></div>${aanpakHTML(LEER.key)}<button class="btn primary huge" id="lsgo">${ls('begrepen')}</button></div>`);
  $('#lsgo').onclick = () => { SND.click(); lsBeat('warm'); };
}
function lsBWarm() {
  const items = lsList(LEER.les.warm); if (!items.length) return lsBeat('film');
  lsRun(items, (it, i, n) => ({ q: lsPrep(it, LEER.used), label: `${ls('b_warm')} · ${i + 1}/${n}`, hint: 'knop', skip: true }), () => lsBeat('film'));
}
function lsOldSlides() {
  const tp = TOPIC[LEER.key];
  return (tp.lesson || []).map(s => ({ say: strip(s.h || '').split(/(?<=[.!?])\s/).slice(0, 2).join(' '), model: 'tekst', st: { html: `<h3>${s.t || ''}</h3><p>${s.h || ''}</p>${s.v || ''}` } }));
}
function lsBFilm() {
  let scenes = LEER.les.film; if (!scenes || !scenes.length) scenes = lsOldSlides();
  if (!scenes.length) return lsBeat('samen');
  lsFrame(`<div class="card ls-filmcard"><div id="lsfilm"></div></div>
    <details class="card ls-det"><summary>🪄 ${ls('aanpak')}</summary>${aanpakHTML(LEER.key)}</details>
    <div class="ls-skiprow"><button class="btn ghost" id="lsskipf">${ls('filmSkip')} →</button></div>`);
  lsFilmOpen($('#lsfilm'), scenes, { endLabel: ls('filmEnd'), onEnd: () => lsBeat('samen') });
  $('#lsskipf').onclick = () => lsBeat('samen');
}
function lsBSamen() {
  const items = lsList(LEER.les.samen); if (!items.length) return lsBeat('check');
  lsRun(items, (it, i, n) => ({ q: lsPrep(it, LEER.used), label: `${ls('b_samen')} · ${i + 1}/${n}`, stap: it.stap, hint: i === 0 ? 'auto' : 'knop', retry: true, skip: true }), () => lsBeat('check'));
}
function lsBCheck() {
  const items = lsList(LEER.les.check); if (!items.length) return lsBeat('zelf');
  lsRun(items, (it, i, n) => ({ q: lsPrep(it, LEER.used), label: `${ls('b_check')} · ${i + 1}/${n}`, hint: 'geen', skip: true }), res => {
    LEER.bad = res.filter(r => !r.ok).map(r => r.q);
    const need = Math.min(2, items.length);
    if (res.filter(r => r.ok).length >= need) return lsMsg({ title: ls('checkOn'), btns: [{ label: ls('b_zelf') + ' →', fn: () => lsBeat('zelf') }] });
    if (!LEER.extraDone && LEER.les.extra) return lsMsg({ mood: 'oeps', title: ls('extraH'), text: ls('checkExtra'), btns: [{ label: ls('b_extra') + ' →', fn: () => lsBeat('extra') }] });
    lsBewaar();
  });
}
function lsBExtra() {
  const ex = LEER.les.extra || {}, qs = lsList(ex.q);
  const asks = () => {
    if (!qs.length) { LEER.extraDone = true; return lsBeat('zelf'); }
    lsRun(qs, (it, i, n) => ({ q: lsPrep(it, LEER.used), label: `${ls('b_extra')} · ${i + 1}/${n}`, hint: 'auto', retry: true, skip: true }), res => {
      LEER.extraDone = true; LEER.bad = LEER.bad.concat(res.filter(r => !r.ok).map(r => r.q));
      if (res.filter(r => r.ok).length >= Math.min(2, qs.length)) lsMsg({ title: ls('checkOn'), btns: [{ label: ls('b_zelf') + ' →', fn: () => lsBeat('zelf') }] }); else lsBewaar();
    });
  };
  if (!lsList(ex.film).length) return asks();
  lsFrame(`<div class="card ls-filmcard"><div id="lsfilm"></div></div>`);
  lsFilmOpen($('#lsfilm'), ex.film, { endLabel: ls('filmEnd'), onEnd: asks });
}
function lsBewaar() {
  LEER.bad.forEach(q => lsToReview(q, 'b')); delete lijn().pos[LEER.key]; save();
  lsMsg({ mood: 'blij', title: ls('gate'), text: ls('gateTxt'), btns: [{ label: ls('terugLessen'), fn: () => openLeerschool(LEER.key) }, { label: ls('oefenen'), cls: 'ghost', fn: () => openSetup(LEER.key) }] });
}
function lsZelfItems() {
  const z = LEER.les.zelf;
  if (Array.isArray(z)) return z.slice(0, 8);
  const n = (z && z.n) || 6; return Array.from({ length: n }, () => ({ gen: z.gen, diff: z.diff || 'medium' }));
}
function lsBZelf() {
  const items = lsZelfItems(); if (!items.length) return lsComplete([]);
  lsRun(items, (it, i, n) => ({ q: lsPrep(it, LEER.used), label: `${ls('b_zelf')} · ${i + 1}/${n}`, hint: 'knop', skip: true, rec: true }), lsComplete);
}
function lsComplete(res) {
  const key = LEER.key, les = LEER.les, J = lijn(), first = !lsDone(key, les.id), good = res.filter(r => r.ok).length;
  if (first) { (J.done[key] = J.done[key] || []).push(les.id); addStars(1); }
  delete J.pos[key]; D.counters.lessonRuns++;
  if (!D.days.includes(today())) D.days.push(today());
  if (LES[key].lessen.every(l => lsDone(key, l.id)) && !D.lessons[key]) D.lessons[key] = Date.now();
  save(); checkBadges();
  setTimeout(() => { if (typeof questsCheck === 'function') { questsCheck(); stickersCheck(); costumeCheck(); } }, 700);
  LEER.beat = 'stop'; lsStopFilm();
  lsMsg({ mood: 'lach', title: ls('zelfDone'), html: `<div class="ls-stampwrap">${lsStamp(ls('lesGedaan'), 'les')}</div>${first ? '<p class="ls-star">+1 ⭐</p>' : ''}<p class="muted">${ls('stopSub')}</p>`,
    btns: [{ label: ls('afsluiten') + ' ✨', fn: () => lsBeat('klaar') }, { label: ls('stopNu'), cls: 'ghost', fn: () => openLeerschool(key) }] });
  if (lsAnimOK() && first) { confetti(60); SND.fanfare(); }
}

/* afsluiting: Mek-vraag, trucjes, verbinding */
function lsPuzzle(o) {   // kan niet mislukken: fout = zacht opnieuw, na twee keer wijst hij het goede aan
  const sh = lsShuf(o.opties, o.goed); let wrong = 0;
  lsFrame(`<div class="card ls-puz">${o.head ? `<div class="ls-qlab">${o.head}</div>` : ''}<div class="ls-mekq">${mekSVG('blij', 'tiny')}<div class="qtext">${esc(o.vraag || '')}</div></div>
    <div class="ls-opts big">${sh.opts.map((x, i) => `<button class="ls-opt" data-o="${i}">${esc(x)}</button>`).join('')}</div><div class="ls-jmsg" id="lpmsg" aria-live="polite"></div>
    <button class="btn primary huge hidden" id="lpnext">${ls('next')} →</button></div>`);
  const fin = () => { $$('.ls-opt').forEach(b => b.disabled = true); $('#lpnext').classList.remove('hidden'); $('#lpnext').onclick = o.onDone; };
  $$('.ls-opt').forEach(b => b.onclick = () => {
    const i = +b.dataset.o;
    if (i === sh.goed) { b.classList.add('right'); b.insertAdjacentHTML('beforeend', ' ✓'); $('#lpmsg').textContent = ls('mekGoed'); SND.ok(); fin(); return; }
    wrong++; b.classList.add('tried'); b.disabled = true; b.insertAdjacentHTML('beforeend', ' ↻'); SND.click();
    if (wrong >= 2) { const g = $$('.ls-opt')[sh.goed]; g.classList.add('right'); g.insertAdjacentHTML('beforeend', ' ✓'); $('#lpmsg').textContent = ls('mekGoed'); fin(); } else $('#lpmsg').textContent = ls('mekOpnieuw');
  });
}
function lsBKlaar() {
  const les = LEER.les, steps = [];
  if (les.mek && les.mek.opties) steps.push(next => lsPuzzle({ head: ls('mekVraag'), vraag: les.mek.vraag, opties: les.mek.opties, goed: les.mek.goed, onDone: next }));
  const tr = lsList(les.trucs).filter(id => TRUC[id]);
  if (tr.length) steps.push(next => {
    tr.forEach(id => { lijn().trucs[id] = 1; }); save();
    lsFrame(`<div class="card ls-trucs"><h2>${ls('trucsH')}</h2>${tr.map(id => lsTrucCard(id)).join('')}<p class="muted">📔 ${ls('trucNieuw')}</p><button class="btn primary huge" id="lsnx">${ls('next')} →</button></div>`);
    $('#lsnx').onclick = next;
  });
  const V = les.verbinding && VERBINDINGEN[les.verbinding];
  if (V) steps.push(next => {
    const known = !!lijn().links[V.id];
    const card = () => { lijn().links[V.id] = lijn().links[V.id] || Date.now(); save(); lsVerbCard(V, known, next); };
    if (known || !V.puzzel) return card();
    lsPuzzle({ head: ls('verbH'), vraag: V.puzzel.vraag, opties: V.puzzel.opties, goed: V.puzzel.goed, onDone: card });
  });
  const go = i => { if (i < steps.length) steps[i](() => go(i + 1)); else lsEnd(); };
  go(0);
}
function lsTrucCard(id) {
  const x = TRUC[id]; return `<div class="ls-truc"><b>${esc(x.truc)}</b><div class="ls-trex">${ls('voorbeeld')}: ${esc(x.voorbeeld)}</div><small>${esc(x.waarom)}</small></div>`;
}
function lsTopicName(k) { return TOPIC[k] ? `${TOPIC[k].ico} ${esc(tTopic(TOPIC[k]))}` : esc(k); }
function lsVerbCard(V, known, next) {
  lsFrame(`<div class="card ls-vcard"><div class="ls-qlab">🔗 ${ls('verbKaart')}</div><div class="ls-vab"><span>${lsTopicName(V.a)}</span><b aria-hidden="true">↔</b><span>${lsTopicName(V.b)}</span></div>
    <p class="ls-vzin">${esc(V.zin)}</p>${known ? `<p class="muted">${ls('verbAl')}</p>` : ''}
    ${lsList(V.film).length ? `<div id="lsvfilm"></div><button class="btn ghost" id="lsvk">🎬 ${ls('verbKijk')}</button>` : ''}
    <button class="btn primary huge" id="lsnx">${ls('next')} →</button></div>`);
  if ($('#lsvk')) $('#lsvk').onclick = () => { $('#lsvk').remove(); lsFilmOpen($('#lsvfilm'), V.film, { endLabel: ls('filmEnd'), onEnd: () => { lsStopFilm(); $('#lsvfilm').innerHTML = ''; } }); };
  $('#lsnx').onclick = () => { lsStopFilm(); next(); };
}
function lsEnd() {
  const key = LEER.key, nx = lsNextLes(key), btns = [];
  if (nx) btns.push({ label: ls('volgLes') + ' →', fn: () => lsOpenLesson(key, nx.id, true) });
  if (lijn().proefOn !== false && lsProefOpen(key) && !(lijn().proef[key] || {}).passed) btns.push({ label: '🏅 ' + ls('naarProef'), cls: 'ghost', fn: () => lsProef(key) });
  btns.push({ label: ls('terugLessen'), cls: 'ghost', fn: () => openLeerschool(key) });
  lsMsg({ mood: 'lach', title: ls('lesKlaar'), html: `<div class="ls-stampwrap">${lsStamp(ls('lesGedaan'), 'les')}</div>`, btns });
}

/* ---------- Meesterproef ---------- */
function lsProefItems(d, key) {
  const P = d.proef, n = P.n || 10, gens = lsList(P.gen), mixes = lsList(P.mix), items = shuffle(lsList(P.items));
  const nMix = mixes.length ? Math.min(2, n) : 0;
  let nGen = gens.length ? Math.max(0, Math.ceil(n / 2) - nMix) : 0, nIt = Math.min(items.length, n - nGen - nMix);
  if (nGen + nMix + nIt < n && gens.length) nGen += n - nGen - nMix - nIt;
  const dif = k => { const x = typeof autoDiff === 'function' ? autoDiff(k) : 'medium'; return x === 'easy' ? 'medium' : x; };
  const out = [];
  for (let i = 0; i < nGen; i++) { const g = gens[i % gens.length]; out.push({ gen: g, diff: dif(g) }); }
  for (let i = 0; i < nMix; i++) out.push({ gen: mixes[i % mixes.length], diff: 'medium' });
  items.slice(0, nIt).forEach(x => out.push(x));
  return shuffle(out);
}
function lsProef(key) {
  const d = LES[key]; if (!d || !d.proef) return;
  Object.assign(LEER, { key, les: null, beat: 'proef', active: true, used: new Set(), ask: null, bad: [] });
  L.subject = TOPIC[key].subject; $('#quiz').innerHTML = '';
  lsMsg({ mood: 'blij', title: `🏅 ${ls('proef')}`, text: ls('proefSub'), btns: [{ label: ls('proefStart'), fn: () => lsProefRun(key) }, { label: ls('terug'), cls: 'ghost', fn: () => openLeerschool(key) }] });
}
function lsProefRun(key) {
  const d = LES[key], list = lsProefItems(d, key);
  lsRun(list, (it, i, n) => ({ q: lsPrep(it, LEER.used), label: `${ls('proef')} · ${i + 1} / ${n}`, hint: 'knop', neutral: true, skip: true, rec: true, nobeats: true }), res => lsProefResult(key, res));
}
function lsProefResult(key, res) {
  const J = lijn(), P = J.proef[key] || (J.proef[key] = { best: 0, n: 0, passed: 0, tries: 0, hints: 0, at: 0 });
  const n = res.length, score = res.filter(r => r.ok).length, need = Math.ceil(n * .8), pass = score >= need, firstPass = pass && !P.passed;
  P.tries++; P.best = Math.max(P.best, score); P.n = n; P.at = Date.now(); P.hints += res.reduce((a, r) => a + (r.hints || 0), 0);
  if (pass) { P.passed = 1; lsRaiseStatus(key); }
  if (firstPass) addStars(3);
  save(); checkBadges();
  const snip = r => esc(strip(r.q.text || '').replace(/\s+/g, ' ').slice(0, 80));
  const good = res.filter(r => r.ok), bad = res.filter(r => !r.ok);
  const html = `${pass && lijn().stempels !== false ? `<div class="ls-stampwrap">${lsStamp(ls('meester'), 'meester')}</div>` : ''}
    ${firstPass ? '<p class="ls-star">+3 ⭐</p>' : ''}${pass ? `<p class="muted">${ls('proefMeld')}</p>` : `<p>${ls('geenGoed')}</p>`}
    ${good.length ? `<div class="ls-list ok"><h3>✓ ${ls('kunJeAl')}</h3><ul>${good.map(r => `<li>${snip(r)}</li>`).join('')}</ul></div>` : ''}
    ${bad.length ? `<div class="ls-list nog"><h3>↻ ${ls('nogOef')}</h3>${bad.map(r => `<details><summary>${snip(r)} <small>${ls('tikAntw')}</small></summary><p><b>${answerText(r.q)}</b></p>${r.q.explain ? `<p>${r.q.explain}</p>` : ''}</details>`).join('')}<p class="muted">${ls('proefBewaard')}</p></div>` : ''}`;
  lsMsg({ mood: pass ? 'lach' : 'blij', title: pass ? ls('meester') : ls('proefNog'), html,
    btns: [{ label: ls('terugLessen'), fn: () => openLeerschool(key) }, ...(pass ? [] : [{ label: ls('proefOpnieuw'), cls: 'ghost', fn: () => lsProef(key) }, { label: ls('oefenen'), cls: 'ghost', fn: () => openSetup(key) }])], nobeats: true });
  if (pass && lsAnimOK()) { confetti(120); SND.fanfare(); }
}
function leerBack() {
  lsStopFilm(); if (LEER.ask) { clearTimeout(LEER.ask.auto); LEER.ask = null; } LEER.active = false;
  if (LEER.key && LES[LEER.key]) openLeerschool(LEER.key); else openMap();
}

/* ---------- 7. schermen ---------- */
PARENT.leerschool = 'class'; PARENT.trucs = 'progress'; PARENT.verbind = 'progress';
// "Leren": de Leerschool als er lessen zijn, anders de oude uitleg
function openLeren(key, from) {
  if (typeof AVON !== 'undefined' && AVON[key] && from !== 'quiz') return openAvontuur(key);   // nieuw: het avontuur in 7 stappen
  if (LES[key] && LES[key].lessen && LES[key].lessen.length) openLeerschool(key); else openLesson(key, 0, from || 'class');
}
function openLeerschool(key) {
  const d = LES[key], tp = TOPIC[key]; if (!d || !tp) return openMap();
  const s = SUBJECT[tp.subject], el = $('#leerschool'), J = lijn(), nx = lsNextLes(key), pos = J.pos[key], pr = J.proef[key] || {};
  L.subject = tp.subject; LEER.key = key; LEER.active = false; LEER.ask = null; lsStopFilm();
  const n = d.lessen.length, k = lsCount(key);
  el.innerHTML = backbar(`${tp.ico} ${esc(tTopic(tp))}`) + `<div class="wrap narrow ls" style="--sc:${s.color};--sl:${s.light};--sd:${s.dark}">
    <div class="classhead">${teacherSVG(s.teacher)}<div class="bubble big"><b>${ls('leerschool')}</b>: ${esc(tp.sub || '')}<div class="who">${k} / ${n} ${tri(['lessen klaar', null, 'lessons done'])}</div></div></div>
    <details class="card ls-det" open><summary>🪄 ${ls('aanpakH')}</summary>${aanpakHTML(key)}</details>
    <div class="ls-leslist">${d.lessen.map((l, i) => {
      const done = lsDone(key, l.id), isNext = nx && nx.id === l.id, has = pos && pos.les === l.id;
      return `<div class="card ls-les ${done ? 'done' : ''} ${isNext ? 'next' : ''}"><div class="ls-lnum" aria-hidden="true">${done ? '✓' : i + 1}</div>
        <div class="ls-lbody"><b>${esc(l.titel)}</b><small>${esc(l.doel || '')}</small><span class="spill ${done ? 'super' : isNext ? 'goed' : 'nieuw'}">${done ? ls('klaar') : has ? ls('verder2') : isNext ? ls('nu') : ls('nieuw')}</span></div>
        <div class="ls-lbtns"><button class="btn" data-les="${esc(l.id)}" aria-label="${esc(ls('start') + ': ' + l.titel)}">${has ? ls('verder2') : done ? '↻' : ls('start')}</button>${has ? `<button class="btn small ghost" data-vb="${esc(l.id)}">${ls('vanBegin')}</button>` : ''}</div></div>`;
    }).join('')}</div>
    ${d.proef && J.proefOn !== false ? `<div class="card ls-proefcard ${pr.passed ? 'done' : ''}"><div class="ls-lnum" aria-hidden="true">🏅</div><div class="ls-lbody"><b>${ls('proef')}</b><small>${lsProefOpen(key) ? ls('proefSub') : ls('proefSlot')}</small>${pr.passed ? `<span class="spill super">${ls('meester')}</span>` : ''}</div>
      <div class="ls-lbtns"><button class="btn" id="lsproef" ${lsProefOpen(key) ? '' : 'disabled'}>${pr.tries ? ls('proefOpnieuw') : ls('start')}</button></div></div>` : ''}
    <div class="ls-btns"><button class="btn ghost" id="lsoef">✨ ${ls('oefenen')}</button>${tp.lesson && tp.lesson.length ? `<button class="btn ghost" id="lsold">📖 ${ls('oudeUitleg')}</button>` : ''}</div></div>`;
  bindCommon(el);
  $$('[data-les]', el).forEach(b => b.onclick = () => { SND.click(); lsOpenLesson(key, b.dataset.les, false); });
  $$('[data-vb]', el).forEach(b => b.onclick = () => { SND.click(); lsOpenLesson(key, b.dataset.vb, true); });
  if ($('#lsproef')) $('#lsproef').onclick = () => { SND.click(); lsProef(key); };
  $('#lsoef').onclick = () => { SND.click(); openSetup(key); };
  if ($('#lsold')) $('#lsold').onclick = () => { SND.click(); openLesson(key, 0, 'class'); };
  if (typeof stagger === 'function') stagger($$('.ls-les', el), 'inUp', 40, 100);
  show('leerschool');
}

/* Trucjesboek */
let trucSec = '';
function openTrucs() {
  const el = $('#trucs'), J = lijn(), found = Object.keys(J.trucs).length;
  el.innerHTML = backbar('📔 ' + ls('trucjes')) + `<div class="wrap narrow ls"><p class="muted center">${found} / ${TRUCS.length} ${ls('gevonden')}</p>
    <input id="trq" class="nameinp" type="search" placeholder="${esc(ls('zoek'))}" aria-label="${esc(ls('zoek'))}" autocomplete="off">
    <div class="chips" role="group" aria-label="Onderdelen"><button class="chip ${trucSec === '' ? 'on' : ''}" data-sec="" aria-pressed="${trucSec === ''}">${ls('alle')}</button>${Object.keys(TRUC_SECTIES).map(k => `<button class="chip ${trucSec === k ? 'on' : ''}" data-sec="${k}" aria-pressed="${trucSec === k}">${esc(TRUC_SECTIES[k])}</button>`).join('')}</div>
    <div id="trlist"></div></div>`;
  bindCommon(el);
  const draw = () => {
    const q = $('#trq', el).value.trim().toLowerCase(); let h = '';
    for (const k of Object.keys(TRUC_SECTIES)) {
      if (trucSec && trucSec !== k) continue;
      const rows = TRUCS.filter(r => r[0][0] === k && (!q || (r.join(' ') + ' ' + TRUC_SECTIES[k]).toLowerCase().includes(q)));
      if (!rows.length) continue;
      h += `<h2 class="ls-sech">${esc(TRUC_SECTIES[k])}</h2>` + rows.map(r => `<div class="card ls-truc big ${J.trucs[r[0]] ? 'seen' : ''}"><div class="ls-trh"><span class="ls-trid">${r[0]}</span>${J.trucs[r[0]] ? '<span aria-label="gevonden">⭐</span>' : ''}</div><b>${esc(r[1])}</b><div class="ls-trex">${ls('voorbeeld')}: ${esc(r[2])}</div><small>${ls('waarom')}: ${esc(r[3])}</small></div>`).join('');
    }
    $('#trlist', el).innerHTML = h || `<div class="card center">${ls('geenTruc')}</div>`;
  };
  $('#trq', el).oninput = draw;
  $$('[data-sec]', el).forEach(b => b.onclick = () => { trucSec = b.dataset.sec; $$('[data-sec]', el).forEach(x => { x.classList.toggle('on', x === b); x.setAttribute('aria-pressed', x === b); }); draw(); });
  draw(); show('trucs');
}

/* Verbindingen-album */
function openVerbindingen() {
  const el = $('#verbind'), J = lijn(), ids = Object.keys(VERBINDINGEN), found = ids.filter(i => J.links[i]).length;
  el.innerHTML = backbar('🔗 ' + ls('verbs')) + `<div class="wrap narrow ls"><p class="muted center">${ls('verbSub')} <b>${found} / ${ids.length}</b></p>
    ${ids.map(id => { const V = VERBINDINGEN[id], on = !!J.links[id];
      return on ? `<div class="card ls-vcard"><div class="ls-vab"><span>${lsTopicName(V.a)}</span><b aria-hidden="true">↔</b><span>${lsTopicName(V.b)}</span></div><p class="ls-vzin">${esc(V.zin)}</p>${lsList(V.film).length ? `<div id="vf-${esc(id)}"></div><button class="btn small ghost" data-vf="${esc(id)}">🎬 ${ls('verbKijk')}</button>` : ''}</div>`
        : `<div class="card ls-vcard locked"><div class="ls-vab"><span>❔</span><b aria-hidden="true">↔</b><span>❔</span></div><p><b>${ls('verbSlot')}</b></p><small>${ls('verbSlotSub')}</small></div>`; }).join('')}</div>`;
  bindCommon(el);
  $$('[data-vf]', el).forEach(b => b.onclick = () => { const V = VERBINDINGEN[b.dataset.vf], host = $(`[id="vf-${b.dataset.vf}"]`, el); b.remove(); lsFilmOpen(host, V.film, { endLabel: ls('filmEnd'), onEnd: () => { lsStopFilm(); host.innerHTML = ''; } }); });
  show('verbind');
}

/* kaartje "Volgende stap" op de schoolkaart: precies een suggestie */
function lsNextStep() {
  const J = lijn(), keys = Object.keys(LES).filter(k => TOPIC[k] && LES[k].lessen && LES[k].lessen.length);
  if (J.op && LES[J.op] && TOPIC[J.op]) { const l = lsNextLes(J.op); if (l) return { kind: 'les', key: J.op, les: l }; }
  if (typeof srDue === 'function' && srDue().length && D.potion.last !== today()) return { kind: 'drank' };
  for (const k of keys) { if (!topicFits(TOPIC[k])) continue; const l = lsNextLes(k); if (l) return { kind: 'les', key: k, les: l }; }
  if (J.proefOn !== false) for (const k of keys) if (LES[k].proef && topicFits(TOPIC[k]) && lsProefOpen(k) && !(J.proef[k] || {}).passed) return { kind: 'proef', key: k };
  return null;
}
function leerNextHTML() {
  const r = lsNextStep(); if (!r) return '';
  let ico, title, sub, lab;
  if (r.kind === 'drank') { ico = '🧪'; title = ls('volgDrank'); sub = ls('volgDrankSub'); lab = ls('start'); }
  else { const tp = TOPIC[r.key]; ico = tp.ico; title = r.kind === 'les' ? r.les.titel : ls('proef'); sub = tTopic(tp); lab = ls('start'); }
  return `<div class="card ls-nextcard"><div class="ls-lnum" aria-hidden="true">${ico}</div><div class="ls-lbody"><small>${ls('volgStap')}</small><b>${esc(title)}</b><small>${esc(sub)}</small></div><button class="btn" id="lsnextgo" aria-label="${esc(ls('volgStap') + ': ' + title)}">${lab}</button></div>`;
}
function leerNextBind(el) {
  const b = $('#lsnextgo', el); if (!b) return;
  b.onclick = () => { SND.click(); const r = lsNextStep(); if (!r) return; if (r.kind === 'drank') startPotion(); else if (r.kind === 'proef') lsProef(r.key); else lsOpenLesson(r.key, r.les.id, false); };
}

/* de knop "Vaste aanpak" bij gewoon oefenen */
function leerAanpakBtn(q) {
  const old = $('#qaanpak'); if (old) old.remove();
  const key = q && q.topic && q.topic.key; if (!key || !LES[key] || !LES[key].aanpak || S.mode === 'timed' || S.challenge) return;
  const h = $('.qhelp'); if (!h) return;
  h.insertAdjacentHTML('beforeend', `<button class="btn small ghost" id="qaanpak">🪄 ${ls('aanpak')}</button>`);
  $('#qaanpak').onclick = () => { S.hintUsed = true; const hb = $('#hintbox'); hb.innerHTML = aanpakHTML(key); hb.classList.add('show'); };
}

/* ouderhoek */
function leerParentHTML() {
  const keys = Object.keys(LES).filter(k => TOPIC[k]), J = lijn();
  const opts = SUBJECTS.map(s => { const ks = keys.filter(k => TOPIC[k].subject === s.id); return ks.length ? `<optgroup label="${esc(t('subj_' + s.id))}">${ks.map(k => `<option value="${k}" ${J.op === k ? 'selected' : ''}>${esc(tTopic(TOPIC[k]))}</option>`).join('')}</optgroup>` : ''; }).join('');
  const tog = (id, on) => `<span class="chips"><button class="chip ${on ? 'on' : ''}" aria-pressed="${on}" data-ls="${id}:1">${ls('aan')}</button><button class="chip ${!on ? 'on' : ''}" aria-pressed="${!on}" data-ls="${id}:0">${ls('uit')}</button></span>`;
  return `<label class="lbl">🎓 ${ls('parTitel')}: ${ls('parOp')}</label><p class="muted">${ls('parOpInfo')}</p>
    <select id="lsop" class="nameinp" aria-label="${esc(ls('parOp'))}"><option value="">${ls('parGeen')}</option>${opts}</select>
    <div class="nivrow"><b>🏅 ${ls('parProef')}</b>${tog('proef', J.proefOn !== false)}</div>
    <div class="nivrow"><b>⭐ ${ls('parStempels')}</b>${tog('stempels', J.stempels !== false)}</div><p class="muted">${ls('parStempelsInfo')}</p>
    <details class="card pad"><summary><b>📋 ${tri(['Voortgang per leerlijn', null, 'Progress per learning line'])}</b></summary>
    <table class="dtable"><tr><th>${tri(['Onderwerp', null, 'Topic'])}</th><th>${tri(['Lessen', null, 'Lessons'])}</th><th>${ls('parProef')}</th></tr>${keys.map(k => { const P = J.proef[k]; return `<tr><td>${esc(tTopic(TOPIC[k]))}</td><td>${lsCount(k)} / ${LES[k].lessen.length}</td><td>${P && P.tries ? `${P.best} / ${P.n}${P.passed ? ' ✓' : ''} · ${P.tries}× · ${tri(['hints', null, 'hints'])} ${P.hints}` : '–'}</td></tr>`; }).join('')}</table></details>`;
}
function leerParentBind(el, redraw) {
  const sel = $('#lsop', el); if (sel) sel.onchange = () => { lijn().op = sel.value; save(); redraw(); };
  $$('[data-ls]', el).forEach(b => b.onclick = () => { const [k, v] = b.dataset.ls.split(':'); lijn()[k === 'proef' ? 'proefOn' : 'stempels'] = v === '1'; save(); redraw(); });
}
