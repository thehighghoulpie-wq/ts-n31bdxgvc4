/* =====================================================================
   OUDERPAGINA IN 30 SECONDEN + MIJN WOORDEN
   ouderKort(): drie blokjes in gewone taal: wat gaat goed, wat is lastig, wat kun je samen doen.
   Alles komt uit het eigen spel op dit apparaat (D.av.h, D.av.mis, D.topics). Er gaat niets naar buiten.
   openWoorden(): alle woorden die het kind al heeft geleerd, met plaatje, betekenis en stem.
   ===================================================================== */
const OUDAG = 864e5;
const ouZin = s => { const t = String(s || '').trim().replace(/\.$/, ''); return t.charAt(0).toUpperCase() + t.slice(1); };
const ouDagen = d => Math.round((new Date(today() + 'T12:00') - new Date(d + 'T12:00')) / OUDAG);

/** Wat gaat goed: net afgemaakte hoofdstukken met 2 of 3 sterren, daarna onderwerpen die 'super' staan. */
function ouGoed() {
  const h = Object.entries(D.av.h || {}).filter(([id, r]) => AVH[id] && r.klaar && r.ster >= 2).sort((a, b) => b[1].ster - a[1].ster || b[1].at - a[1].at)
    .map(([id]) => ({ i: AVH[id].ico || TOPIC[AVH[id].key].ico, t: ouZin(AVH[id].kan), k: AVH[id].key }));
  const uit = [], gehad = new Set();
  h.forEach(x => { if (!gehad.has(x.k) && uit.length < 3) { gehad.add(x.k); uit.push(x); } });
  h.forEach(x => { if (uit.length < 3 && !uit.includes(x)) uit.push(x); });
  Object.values(TOPIC).filter(tp => topicStatus(tp.key) === 'super' && !gehad.has(tp.key)).forEach(tp => { if (uit.length < 3) uit.push({ i: tp.ico, t: tTopic(tp), k: tp.key }); });
  return uit;
}
/** Wat is lastig: fouten die vaker dan één keer en in de laatste drie weken zijn gemaakt. */
function ouLastig() {
  const l = Object.entries(D.av.mis || {}).filter(([k, m]) => AVMIS[k] && k !== 'zomaar' && m.n >= 2 && m.d && ouDagen(m.d) <= 21)
    .sort((a, b) => (b[1].n - ouDagen(b[1].d) / 7) - (a[1].n - ouDagen(a[1].d) / 7))
    .map(([k, m]) => ({ i: (TOPIC[m.k] || {}).ico || '🌱', t: ouZin(AVMIS[k].ouder), tip: AVMIS[k].tip, k: m.k }));
  if (l.length < 2) Object.values(TOPIC).filter(tp => topicStatus(tp.key) === 'oefenen' && !l.some(x => x.k === tp.key)).forEach(tp => { if (l.length < 2) l.push({ i: tp.ico, t: tTopic(tp), k: tp.key }); });
  return l.slice(0, 2);
}
/** Wat samen doen: de tip bij de lastigste fout. Geen fouten? Dan mag het kind jou iets leren. */
function ouSamen(lastig, goed) {
  const m = lastig.find(x => x.tip); if (m) return m.tip;
  if (goed.length) return `Laat je kind jou iets leren. Vraag: "Hoe werkt dat ook alweer?" bij: ${goed[0].t.charAt(0).toLowerCase() + goed[0].t.slice(1)}. Uitleggen is de beste oefening.`;
  return 'Maak samen het eerste hoofdstuk. Jij hoeft niets uit te leggen, dat doet Mek. Lach vooral mee.';
}
function ouderKort() {
  const logs = Array.from({ length: 7 }, (_, i) => D.daylog[addDays(i - 6)]).filter(l => l && l.q), min = Math.round(logs.reduce((s, l) => s + l.sec, 0) / 60);
  const goed = ouGoed(), lastig = ouLastig(), nu = wvNu();
  const kop = logs.length ? `Deze week ${logs.length === 1 ? '1 dag' : logs.length + ' dagen'} geoefend, samen ${min < 1 ? 'nog geen minuut' : min === 1 ? '1 minuut' : min + ' minuten'}.` : 'Deze week nog niet geoefend. Dat is niet erg, alles staat nog klaar.';
  const rij = l => l.map(x => `<li><span>${x.i}</span><b>${esc(x.t)}</b></li>`).join('');
  return `<p class="ou-kop">${kop}</p>
    <div class="ou-blok goed"><h3>🌟 Dit gaat goed</h3>${goed.length ? `<ul>${rij(goed)}</ul>` : '<p>Nog te vroeg om te zeggen. Na het eerste hoofdstuk staat hier iets.</p>'}</div>
    <div class="ou-blok lastig"><h3>🌱 Dit is nog lastig</h3>${lastig.length ? `<ul>${rij(lastig)}</ul>` : '<p>Er springt niets uit. Mooi zo.</p>'}</div>
    <div class="ou-blok samen"><h3>🤝 Doe dit samen (5 minuten)</h3><p>${esc(ouSamen(lastig, goed))}</p></div>
    ${nu && nu.h ? `<p class="ou-nu">Hierna in de app: <b>${esc(nu.h.titel)}</b>. ${esc(ouZin(nu.h.kan))}${/[?!]$/.test(ouZin(nu.h.kan)) ? '' : '.'}</p>` : ''}`;
}

/* ---------- mijn woorden ---------- */
PARENT.woordboek = 'progress';
let ouVak = 'nl';
const ouWoorden = pap => Object.keys(D.av.woord || {}).map(k => WOW[k]).filter(w => w && !!w.pp === pap).sort((a, b) => a.w.localeCompare(b.w, 'nl'));
function openWoorden() {
  const el = $('#woordboek'), nl = ouWoorden(false), pp = ouWoorden(true); if (!nl.length && pp.length) ouVak = 'pp'; if (!pp.length) ouVak = 'nl'; const l = ouVak === 'pp' ? pp : nl;
  const hoor = w => w.pp ? VOICE_KEYS.has(w.w) : typeof canRead === 'function' && canRead();
  el.innerHTML = backbar('📕 Mijn woorden') + `<div class="wrap narrow">
    <div class="mekline">${teacherSVG(ouVak === 'pp' ? 'koko' : 'slijm', 'tiny')}<span>${l.length ? (ouVak === 'pp' ? `Al ${l.length} woorden in de pan! Gebruik er vandaag eentje, dushi.` : `Al... ${l.length}... ${l.length === 1 ? 'woord' : 'woorden'}. Ik word er... helemaal glibberig van.`) : 'Nog leeg... Elk woord dat je leert... komt hier wonen.'}</span></div>
    ${nl.length && pp.length ? `<div class="tabs"><button class="tab ${ouVak === 'nl' ? 'on' : ''}" data-wv="nl">Nederlands (${nl.length})</button><button class="tab ${ouVak === 'pp' ? 'on' : ''}" data-wv="pp">Papiamentu (${pp.length})</button></div>` : ''}
    <div class="ou-woorden">${l.map((w, i) => `<div class="ou-w ${w.pp ? 'pp' : ''}"><em>${w.e || '💬'}</em><div><strong>${w.pp ? esc(w.w) : woN(w)}</strong><p>${w.b}</p>${w.z ? `<small>${woZ(w.z, w)}</small>` : ''}</div>${hoor(w) ? `<button class="btn small ghost" data-hoor="${i}" aria-label="Luister">🔊</button>` : ''}</div>`).join('')}</div>
    ${l.length ? '' : `<button class="btn wide" id="ouleer">Naar de woorden</button>`}</div>`;
  bindCommon(el); $$('[data-wv]', el).forEach(b => b.onclick = () => { SND.click(); ouVak = b.dataset.wv; openWoorden(); });
  $$('[data-hoor]', el).forEach(b => b.onclick = () => { const w = l[+b.dataset.hoor]; w.pp ? voicePlay(w.w) : speakNL(`${woN(w)}. ${strip(w.b)}`, b); });
  if ($('#ouleer')) $('#ouleer').onclick = () => { SND.click(); openAvontuur('taal/woorden'); }; show('woordboek');
}
