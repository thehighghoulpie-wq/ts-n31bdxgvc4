'use strict';
/* =====================================================================
   Avontuur – dingen om aan te raken
   AVD.naam = (vak, o, api) => {...}   een ding waarmee je iets DOET.
   api.klaar(uitkomst)  = het kind is klaar (geeft true terug als het goed is)
   api.zeg(wie, gezicht, tekst) = iemand reageert, zonder dat het ding stopt
   api.knop(tekst, fn)  = de grote knop onder het ding
   Alles kan met slepen EN met tikken.
   ===================================================================== */
const AVD = {};

/* ---------- breuken in woorden (voor het voorlezen) ---------- */
const AVNOEM = { 1: 'hele', 2: 'half', 3: 'derde', 4: 'kwart', 5: 'vijfde', 6: 'zesde', 7: 'zevende', 8: 'achtste', 9: 'negende', 10: 'tiende', 11: 'elfde', 12: 'twaalfde', 14: 'veertiende', 15: 'vijftiende', 16: 'zestiende', 18: 'achttiende', 20: 'twintigste', 100: 'honderdste' };
const AVTEL = ['nul', 'een', 'twee', 'drie', 'vier', 'vijf', 'zes', 'zeven', 'acht', 'negen', 'tien', 'elf', 'twaalf', 'dertien', 'veertien', 'vijftien', 'zestien', 'zeventien', 'achttien', 'negentien', 'twintig'];
const avBrWoord = (t, n) => t === 1 && n === 2 ? 'een half' : n === 2 ? `${AVTEL[t] || t} halven` : `${AVTEL[t] || t} ${AVNOEM[n] || n + 'de'}`;
/** Een breuk zoals op school: teller boven, noemer onder. */
const avBr = (t, n, cls = '') => `<span class="avbr ${cls}" data-z="${typeof t === 'number' && typeof n === 'number' ? avBrWoord(t, n) : 'een breuk'}"><i>${t}</i><i>${n}</i></span>`;

/* ---------- plaatjes ---------- */
const avPunt = (cx, cy, r, a) => [cx + r * Math.sin(a), cy - r * Math.cos(a)];
function avPunt2(cx, cy, r, a) { return avPunt(cx, cy, r, a).map(v => v.toFixed(1)).join(' '); }
function avSector(cx, cy, r, a, b) { return b - a > 6.28 ? `M${cx} ${cy - r} A${r} ${r} 0 1 1 ${cx - .01} ${cy - r}Z` : `M${cx} ${cy} L${avPunt2(cx, cy, r, a)} A${r} ${r} 0 ${b - a > Math.PI ? 1 : 0} 1 ${avPunt2(cx, cy, r, b)}Z`; }
const AVVORM = { pizza: ['#D98B45', '#FFD766', '#E2533F', '#5FA552'], taart: ['#E7A5B8', '#FFF0F4', '#E5446D', '#8FCF7A'], koek: ['#9A623A', '#D9A066', '#5B3621', '#7A4A2A'] };
/** Ronde pizza, taart of koek in n stukken. o.aan = aantal of lijst van stukken die 'mee doen', o.weg = lijst van opgegeten stukken. */
function avRond(n, o = {}) {
  const [rand, vul, top1, top2] = AVVORM[o.vorm || 'pizza'], aan = o.aan == null ? null : Array.isArray(o.aan) ? o.aan : Array.from({ length: o.aan }, (_, i) => i), weg = o.weg || [];
  const stap = 2 * Math.PI / n;
  const stuk = i => {
    if (weg.includes(i)) return `<path d="${avSector(100, 100, 88, i * stap, (i + 1) * stap)}" fill="none" stroke="#C9B9A6" stroke-width="2" stroke-dasharray="5 6"/>`;
    const a = i * stap, b = a + stap, md = a + stap / 2, t = [];
    const pep = (r, h, s, c) => { const [x, y] = avPunt(100, 100, r, h); t.push(`<circle cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="${s}" fill="${c}"/>`); };
    if (n === 1) for (let q = 0; q < 8; q++) pep(q % 2 ? 58 : 36, q * .785, 9, q % 3 ? top1 : top2);
    else { const s = Math.min(9.5, 34 * Math.sin(stap / 2)); pep(60, md, s, top1); if (n < 9) { pep(66, md - stap * .3, s * .62, top2); pep(37, md + stap * .14, s * .66, top1); } if (n < 4) { pep(68, md + stap * .3, s * .8, top1); pep(50, md - stap * .34, s * .7, top1); pep(30, md - stap * .2, s * .6, top2); } }
    const uit = aan && !aan.includes(i);
    return `<g class="av-stuk ${uit ? 'uit' : ''} ${aan && !uit ? 'aan' : ''}" data-i="${i}" ${o.los && n > 1 ? `style="transform:translate(${avPunt(0, 0, o.los, md).map(v => v.toFixed(1) + 'px').join(',')})"` : ''}><path d="${avSector(100, 100, 90, a, b)}" fill="${rand}"/><path d="${avSector(100, 100, 79, a, b)}" fill="${vul}"/>${t.join('')}<path d="${avSector(100, 100, 90, a, b)}" fill="none" stroke="#7A3F1C" stroke-width="${n === 1 ? 2.5 : 2.2}" stroke-linejoin="round"/></g>`;
  };
  return `<svg class="av-rond ${o.cls || ''}" viewBox="0 0 200 200" role="img" aria-label="${o.vorm || 'pizza'} in ${n} ${n === 1 ? 'stuk' : 'stukken'}"><circle cx="100" cy="104" r="93" fill="#000" opacity=".1"/>${o.bord === false ? '' : '<circle cx="100" cy="100" r="97" fill="#fff" stroke="#E4DAF5" stroke-width="3"/>'}${Array.from({ length: n }, (_, i) => stuk(i)).join('')}</svg>`;
}
/** Reep in n gelijke stukken, k gekleurd. */
function avReep(n, k = 0, o = {}) {
  return `<span class="av-reep ${o.cls || ''}" style="--rk:${o.kleur || '#8A5432'};--n:${n}" role="img" aria-label="reep in ${n} stukken">${Array.from({ length: n }, (_, i) => `<i class="${i + 1 <= k + 1e-9 ? 'aan' : i < k ? 'deels' : ''}"${i < k && i + 1 > k + 1e-9 ? ` style="--d:${Math.round((k - i) * 100)}%"` : ''} data-i="${i}">${o.tekst ? o.tekst(i) : ''}</i>`).join('')}</span>`;
}
/** Getallenlijn. o: van, tot, delen (per heel), merk: [[waarde, tekst, kleur]], alle: bijschrift bij elk streepje */
function avLijnVis(o) {
  const W = 640, x = v => 40 + (v - o.van) / (o.tot - o.van) * (W - 80), st = [], tot = Math.round((o.tot - o.van) * o.delen);
  for (let i = 0; i <= tot; i++) { const v = o.van + i / o.delen, gr = o.delen < 1, h = gr ? i === 0 || i === tot : Math.abs(v - Math.round(v)) < 1e-6; st.push(`<path d="M${x(v)} ${h ? 44 : gr && i * 2 === tot ? 47 : 52} V${h ? 84 : gr && i * 2 === tot ? 82 : 76}" stroke="#4B34C4" stroke-width="${h ? 5 : 3}" stroke-linecap="round"/>${h || o.alle ? `<text x="${x(v)}" y="110" text-anchor="middle" font-size="${h ? 24 : 17}">${h ? (gr ? fmtBig : fmt)(Math.round(v) * (o.maal || 1)) : o.alle(i)}</text>` : ''}`); }
  return `<svg class="av-lijn" viewBox="0 0 ${W} 124" role="img" aria-label="getallenlijn"><path d="M30 64 H${W - 30}" stroke="#4B34C4" stroke-width="5" stroke-linecap="round"/>${(o.sprong || []).map(([a, b, c]) => `<path d="M${x(a)} 60 Q${(x(a) + x(b)) / 2} ${8} ${x(b)} 60" fill="none" stroke="${c || '#FF6B9A'}" stroke-width="5" stroke-linecap="round"/>`).join('')}<g fill="#1F1B3A" font-family="Fredoka, sans-serif" font-weight="600">${st.join('')}${(typeof o.merk === 'number' ? [[o.merk, '⭐']] : o.merk || []).map(([v, t, c]) => `<circle cx="${x(v)}" cy="64" r="12" fill="${c || '#FF5E8E'}" stroke="#fff" stroke-width="4"/><text x="${x(v)}" y="34" text-anchor="middle" font-size="22" fill="${c || '#D62F68'}">${t}</text>`).join('')}</g></svg>`;
}
/** n dingen in groepjes van per. aan = hoeveel groepjes 'meedoen'. */
function avGroepen(groepen, per, aan = 0, em = '🍪') { return `<span class="av-groepen">${Array.from({ length: groepen }, (_, g) => `<span class="av-groep ${g < aan ? 'aan' : ''}">${Array.from({ length: per }, () => `<i>${em}</i>`).join('')}</span>`).join('')}</span>`; }
const avRij = (...x) => `<div class="av-rij">${x.join('')}</div>`;
const avKol = (h, bij) => `<figure class="av-kol">${h}<figcaption>${bij}</figcaption></figure>`;

/* ---------- slepen of tikken ---------- */
function avSleep(el, o) {
  let x0 = 0, y0 = 0, op = 0, be = false;
  el.style.touchAction = 'none';
  el.addEventListener('pointerdown', e => { if (o.mag && !o.mag()) return; op = 1; be = false; x0 = e.clientX; y0 = e.clientY; try { el.setPointerCapture(e.pointerId); } catch (x) { } el.classList.add('sleept'); if (o.pak) o.pak(); e.preventDefault(); });
  el.addEventListener('pointermove', e => { if (!op) return; const dx = e.clientX - x0, dy = e.clientY - y0; if (Math.hypot(dx, dy) > 9) be = true; if (be) { el.style.translate = `${dx / (o.schaal ? o.schaal() : 1)}px ${dy / (o.schaal ? o.schaal() : 1)}px`; if (o.doelen) o.doelen().forEach(d => d.classList.toggle('boven', avRaak(d, e.clientX, e.clientY))); } });
  const los = e => {
    if (!op) return; op = 0; el.classList.remove('sleept');
    const d = o.doelen ? o.doelen() : []; d.forEach(x => x.classList.remove('boven'));
    const raak = be ? d.find(x => avRaak(x, e.clientX, e.clientY)) : null;
    el.style.translate = '';
    if (!be) { if (o.tik) o.tik(); } else if (raak) o.los(raak); else if (o.mis) o.mis();
  };
  el.addEventListener('pointerup', los); el.addEventListener('pointercancel', () => { op = 0; el.classList.remove('sleept'); el.style.translate = ''; });
}
function avRaak(d, x, y) { const r = d.getBoundingClientRect(), m = 26; return x > r.left - m && x < r.right + m && y > r.top - m && y < r.bottom + m; }

/* ---------- 1. vrij snijden: veeg met je vinger ---------- */
AVD.vrijsnij = (vak, o, api) => {
  let sneden = []; const doel = o.stukken;          // doel 2, 4 of 8
  vak.innerHTML = `<div class="avd-snij"><svg viewBox="0 0 200 200" class="av-rond groot">${avRond(1, { vorm: o.vorm }).replace(/<svg[^>]*>|<\/svg>/g, '')}<g class="sn"></g><path class="mes" d="" stroke="#fff" stroke-width="3" stroke-dasharray="7 6"/></svg><div class="avd-tip" aria-hidden="true"><span class="vinger">👆</span></div></div>`;
  const svg = $('svg', vak), sn = $('.sn', vak), mes = $('.mes', vak), pt = e => { const r = svg.getBoundingClientRect(); return [(e.clientX - r.left) / r.width * 200, (e.clientY - r.top) / r.height * 200]; };
  let p0 = null, bezig = false;
  const lijn = (h, d = 0, cls = '') => { const c = [100 + Math.cos(h + Math.PI / 2) * d, 100 + Math.sin(h + Math.PI / 2) * d], l = Math.sqrt(Math.max(0, 90 * 90 - d * d)); return `<path class="${cls}" d="M${c[0] - Math.cos(h) * l} ${c[1] - Math.sin(h) * l} L${c[0] + Math.cos(h) * l} ${c[1] + Math.sin(h) * l}"/>`; };
  const toon = () => { sn.innerHTML = `<g stroke="#7A3F1C" stroke-width="7" stroke-linecap="round">${sneden.map(h => lijn(h)).join('')}</g><g stroke="#FFF6DD" stroke-width="3" stroke-linecap="round">${sneden.map(h => lijn(h)).join('')}</g>`; };
  const snij = (a, b) => {
    if (bezig) return; const dx = b[0] - a[0], dy = b[1] - a[1], len = Math.hypot(dx, dy); if (len < 55) { api.zeg(o.wie || 'knal', 'blij', 'Iets langer vegen! Van de ene kant <b>helemaal</b> naar de andere kant.'); return; }
    $('.avd-tip', vak).remove && $('.avd-tip', vak) && $('.avd-tip', vak).classList.add('weg');
    let h = Math.atan2(dy, dx); if (h < 0) h += Math.PI; if (h >= Math.PI) h -= Math.PI;
    const d = (100 - a[0]) * -dy / len + (100 - a[1]) * dx / len;     // afstand van het midden tot de snede
    AVG.snij(); avFx('kruim', svg, 8);
    const scheef = msg => { bezig = true; sn.insertAdjacentHTML('beforeend', `<g stroke="#E5484D" stroke-width="6" stroke-linecap="round">${lijn(h, -d)}</g>`); AVG.boing(); shake(svg); api.zeg('mek', 'schrik', msg); setTimeout(() => { bezig = false; if (api.leeft()) toon(); }, 1500); };
    if (Math.abs(d) > 20) return scheef(kies(['Hé! Jij krijgt een heel bord en ik krijg… een <b>kruimel</b>?! Niet eerlijk! Snijd door het <b>midden</b>.', 'Dat ene stuk is reusachtig! De stukken moeten <b>even groot</b> zijn. Door het midden graag!']));
    if (sneden.length) {
      const per = Math.PI / (sneden.length * 2), wens = sneden.length === 1 ? [sneden[0] + Math.PI / 2] : [sneden[0] + per, sneden[1] + per];
      const af = (x, y) => { let q = Math.abs(x - y) % Math.PI; return Math.min(q, Math.PI - q); };
      if (sneden.length === 3) { const rest = [0, 1, 2, 3].map(i => sneden[0] + i * Math.PI / 4).filter(w => !sneden.some(s => af(s, w) < .1)); wens.splice(0, 9, ...rest); }
      const w = wens.sort((x, y) => af(h, x) - af(h, y))[0];
      if (sneden.some(s => af(s, h) < .12)) { api.zeg('knal', 'oeps', 'Daar zit al een snee! Snijd een andere kant op.'); return; }
      if (af(h, w) > .5) return scheef('Twee dikke stukken en twee dunne! Ik ben klein, maar niet <b>dom</b>. Snijd er een <b>kruis</b> van.');
      h = w % Math.PI;
    }
    sneden.push(h); toon(); AVG.plop();
    const n = sneden.length * 2;
    if (n >= doel) { bezig = true; setTimeout(() => { if (!api.leeft()) return; svg.outerHTML = avRond(n, { vorm: o.vorm, los: 5, cls: 'groot plop' }); api.klaar({ n }); }, 380); }
    else api.zeg('mek', 'blij', `Al ${n} stukken! ${doel === 4 ? 'Nu nog één keer snijden, dan zijn het er 4.' : 'Ga door!'}`);
  };
  svg.style.touchAction = 'none';
  const veld = $('.avd-snij', vak);      // ook een veeg die net náást de pizza begint, telt
  veld.addEventListener('pointerdown', e => { p0 = pt(e); try { veld.setPointerCapture(e.pointerId); } catch (x) { } e.preventDefault(); });
  veld.addEventListener('pointercancel', () => { p0 = null; mes.setAttribute('d', ''); });
  veld.addEventListener('pointermove', e => { if (p0) { const p = pt(e); mes.setAttribute('d', `M${p0[0]} ${p0[1]} L${p[0]} ${p[1]}`); } });
  veld.addEventListener('pointerup', e => { if (!p0) return; const a = p0; p0 = null; mes.setAttribute('d', ''); snij(a, pt(e)); });
  AVD._test = { snij };
};

/* ---------- 2. de snijmachine: kies in hoeveel stukken ---------- */
AVD.machine = (vak, o, api) => {
  let n = o.start || 2; const gezien = new Set();
  const teken = () => { $('.avm-uit', vak).innerHTML = avRond(n, { vorm: o.vorm, los: n > 1 ? 3 : 0, cls: 'groot' }); $('.avm-n', vak).textContent = n; move($('.avm-uit svg', vak), 'jelly', { duration: 380 }); };
  vak.innerHTML = `<div class="avd-machine"><div class="avm-uit"></div><div class="avm-knop"><button class="avm-b" data-d="-1" aria-label="minder stukken">−</button><div class="avm-meter"><b class="avm-n"></b><small>stukken</small></div><button class="avm-b" data-d="1" aria-label="meer stukken">+</button></div></div>`;
  teken(); gezien.add(n);
  $$('.avm-b', vak).forEach(b => b.onclick = () => {
    const m = n + +b.dataset.d; if (m < (o.min || 1) || m > (o.max || 12)) { AVG.boing(); shake(vak.firstElementChild); if (m > 12) api.zeg('knal', 'oeps', 'KNARS… kleiner kan mijn machine niet. Dit zijn al bijna kruimels!'); return; }
    n = m; gezien.add(n); AVG.draai(); setTimeout(AVG.snij, 60); teken(); if (o.bij) o.bij(n, gezien, api);
    if (o.vrij && gezien.size >= o.vrij && !$('.av-actie', api.knoppen)) api.knop(o.knop || 'Ik zie het!', () => api.klaar({ n, gezien: gezien.size }));
  });
  if (!o.vrij) api.knop(o.knop || 'Snijd!', () => api.klaar({ n }));
};

/* ---------- 3. een breuk maken: snijden en voeren ---------- */
AVD.maak = (vak, o, api) => {
  let n = o.n || 2, gesneden = !!o.n, op = []; const vorm = o.vorm || 'pizza', eter = o.eter || 'mek', lang = vorm === 'reep';
  const beeld = () => lang ? avReep(n, 0, { cls: 'groot los' }) : avRond(n, { vorm, weg: op, los: gesneden && n > 1 ? 5 : 0, cls: 'groot' });
  vak.innerHTML = `<div class="avd-maak ${lang ? 'lang' : ''}"><div class="avk-links"><div class="avk-eten"></div><div class="avk-snij"></div></div><div class="avk-mond" role="button" tabindex="0" aria-label="${esc(AVWIE[eter].n)}">${avFig(eter, 'blij')}<div class="avk-op" aria-live="polite"></div></div></div>`;
  const eten = $('.avk-eten', vak), mond = $('.avk-mond', vak), sn = $('.avk-snij', vak);
  const eet = i => {
    if (op.includes(i) || !gesneden) return; op.push(i); AVG.hap(); avFx('kruim', $('.av-fig', mond), 12); move($('.av-lijf', mond), 'jelly', { duration: 360 }); teken();
    if (o.telmee) api.zeg(eter, 'lach', `${['Eén', 'Twee', 'Drie', 'Vier', 'Vijf', 'Zes', 'Zeven', 'Acht', 'Negen', 'Tien', 'Elf', 'Twaalf'][op.length - 1]}!`, 1);
  };
  const teken = () => {
    eten.innerHTML = beeld();
    if (lang) $$('.av-reep i', eten).forEach((x, i) => x.classList.toggle('weg', op.includes(i)));
    $('.avk-op', vak).innerHTML = op.length ? `<span>${Array.from({ length: op.length }, () => `<i class="v-${vorm}"></i>`).join('')}</span><button class="avk-terug" aria-label="één stuk terug">↩</button>` : `<small>${gesneden ? 'Sleep of tik de stukken' : 'Mmm…'}</small>`;
    if ($('.avk-terug', vak)) $('.avk-terug', vak).onclick = e => { e.stopPropagation(); op.pop(); AVG.plop(); teken(); };
    if (gesneden) (lang ? $$('.av-reep i', eten) : $$('.av-stuk', eten)).forEach(g => { const i = +g.dataset.i; if (!op.includes(i)) avSleep(g, { doelen: () => [mond], los: () => eet(i), tik: () => eet(i), schaal: () => lang ? 1 : (eten.firstElementChild.getBoundingClientRect().width / 200) }); });
  };
  const knoppen = () => {
    api.knoppen.innerHTML = '';
    if (!gesneden) {
      sn.innerHTML = `<div class="avm-knop"><button class="avm-b" data-d="-1" aria-label="minder stukken">−</button><div class="avm-meter"><b class="avm-n">${n}</b><small>stukken</small></div><button class="avm-b" data-d="1" aria-label="meer stukken">+</button></div>`;
      $$('.avm-b', sn).forEach(b => b.onclick = () => { const m = n + +b.dataset.d; if (m < 2 || m > 12) return AVG.boing(); n = m; AVG.draai(); $('.avm-n', sn).textContent = n; teken(); });
      api.knop('🔪 Snijd!', () => {
        const r = o.bijSnij ? o.bijSnij(n) : true; if (r !== true) { AVG.boing(); (api.mis && api.mis(), api.zeg(...r)); return; }
        gesneden = true; AVG.snij(); avFx('kruim', eten, 16); sn.innerHTML = ''; teken(); knoppen(); move(eten.firstElementChild, 'jelly'); if (o.naSnij) api.zeg(...o.naSnij);
      });
    } else {
      api.knop(o.knop || 'Klaar!', () => { if (!op.length) { api.zeg(eter, 'sip', 'Mijn buik is nog leeg… Sleep een stuk naar mij toe!'); return; } api.klaar({ n, k: op.length }, () => { op = []; if (!o.n) gesneden = false; teken(); knoppen(); }); });
    }
  };
  teken(); knoppen();
};

/* ---------- 4. twee repen naast elkaar: wat is groter? ---------- */
AVD.twee = (vak, o, api) => {
  const n = [o.a || 2, o.b || 2]; let keer = 0; const kl = ['#8A5432', '#E0567A'];
  const teken = () => $$('.avt-reep', vak).forEach((x, i) => { x.innerHTML = avReep(n[i], 1, { cls: 'groot', kleur: kl[i] }); $$('.avm-n', vak)[i].innerHTML = avBr(1, n[i]); });
  vak.innerHTML = `<div class="avd-twee">${[0, 1].map(i => `<div class="avt-rij"><div class="avt-reep"></div><div class="avm-knop klein"><button class="avm-b" data-w="${i}" data-d="-1" aria-label="minder stukken">−</button><b class="avm-n"></b><button class="avm-b" data-w="${i}" data-d="1" aria-label="meer stukken">+</button></div></div>`).join('')}</div>`;
  teken();
  $$('.avm-b', vak).forEach(b => b.onclick = () => { const w = +b.dataset.w, m = n[w] + +b.dataset.d; if (m < 1 || m > 12) return AVG.boing(); n[w] = m; keer++; AVG.draai(); teken(); if (o.bij) o.bij(n, api); if (keer >= (o.vrij || 4) && !$('.av-actie', api.knoppen)) api.knop('Ik zie het!', () => api.klaar({ n: [...n] })); });
};

/* ---------- 5. vol maken: hoeveel past er nog bij? ---------- */
AVD.vul = (vak, o, api) => {
  let bij = 0; const n = o.n, k = o.k;
  vak.innerHTML = `<div class="avd-vul"><div class="avv-bak"></div><div class="avv-hoop">${Array.from({ length: Math.min(n, n - k + 3) }, (_, i) => `<i class="avv-los" data-i="${i}"></i>`).join('')}</div></div>`;
  const bak = $('.avv-bak', vak);
  const teken = () => { bak.style.setProperty('--n', n); bak.innerHTML = Array.from({ length: Math.max(n, k + bij) }, (_, i) => `<i class="${i < k ? 'vast' : i < k + bij ? (i >= n ? 'over' : 'bij') : ''}"></i>`).join(''); bak.classList.toggle('vol', k + bij === n); $$('.avv-los', vak).forEach((x, i) => x.classList.toggle('weg', i < bij)); };
  const erbij = () => { if (bij >= $$('.avv-los', vak).length) return; bij++; AVG.leg(); teken(); if (k + bij === n) { AVG.tover(); avFx('vonk', bak, 14); } if (k + bij > n) { AVG.boing(); shake(bak); api.zeg('mek', 'oeps', 'Ho! Er steekt er eentje uit. Dat is meer dan <b>één hele</b>.'); } };
  $$('.avv-los', vak).forEach(x => avSleep(x, { doelen: () => [bak], los: erbij, tik: erbij }));
  bak.onclick = () => { if (bij) { bij--; AVG.plop(); teken(); } };
  teken(); api.knop('Klaar!', () => api.klaar({ bij }));
};

/* ---------- 6. eerlijk verdelen over borden ---------- */
AVD.deel = (vak, o, api) => {
  let borden = o.borden || 2, uit = 0, gekozen = []; const N = o.totaal, em = o.em || '🍪'; let fase = o.borden ? 'deel' : 'bord';
  const teken = () => {
    const op = uit * borden, rest = N - op;
    vak.innerHTML = `<div class="avd-deel"><div class="avl-hoop">${Array.from({ length: rest }, () => `<i>${em}</i>`).join('') || '<small>Alles is verdeeld!</small>'}</div>
      <div class="avl-borden">${Array.from({ length: borden }, (_, b) => `<button class="avl-bord ${gekozen.includes(b) ? 'aan' : ''}" data-b="${b}" aria-label="bord ${b + 1}">${Array.from({ length: uit }, () => `<i>${em}</i>`).join('')}</button>`).join('')}</div>
      ${fase === 'bord' ? `<div class="avm-knop"><button class="avm-b" data-d="-1">−</button><div class="avm-meter"><b>${borden}</b><small>borden</small></div><button class="avm-b" data-d="1">+</button></div>` : ''}</div>`;
    $$('.avm-b', vak).forEach(b => b.onclick = () => { const m = borden + +b.dataset.d; if (m < 2 || m > 10) return AVG.boing(); borden = m; AVG.draai(); teken(); });
    $$('.avl-bord', vak).forEach(b => b.onclick = () => { if (fase !== 'kies') { if (fase === 'deel') deel(); return; } const i = +b.dataset.b; gekozen = gekozen.includes(i) ? gekozen.filter(x => x !== i) : [...gekozen, i]; AVG.plop(); teken(); });
    api.knoppen.innerHTML = '';
    if (fase === 'bord') api.knop('Borden klaar!', () => { const r = o.bijBord ? o.bijBord(borden) : true; if (r !== true) { AVG.boing(); return (api.mis && api.mis(), api.zeg(...r)); } fase = 'deel'; AVG.leg(); teken(); });
    else if (fase === 'deel') api.knop(`Deel uit! ${em}`, deel);
    else api.knop('Klaar!', () => { if (o.kies && !gekozen.length) return api.mis && api.mis(), api.zeg('mek', 'denk', 'Tik op de borden die meedoen.'); api.klaar({ borden, per: uit, gekozen: gekozen.length, samen: gekozen.length * uit }); });
  };
  const deel = () => {
    if (N - uit * borden < borden) return; uit++; AVG.leg(); setTimeout(AVG.leg, 70); teken(); stagger($$('.avl-bord i:last-child', vak), 'pop', 40);
    if (N - uit * borden < borden) { fase = o.kies ? 'kies' : 'klaar'; teken(); if (N - uit * borden === 0) avFx('vonk', $('.avl-borden', vak), 12); if (o.naDeel) api.zeg(...o.naDeel(uit)); if (!o.kies && !o.wacht) { api.knoppen.innerHTML = ''; setTimeout(() => api.leeft() && api.klaar({ borden, per: uit, rest: N - uit * borden }), 900); } }
  };
  teken();
};

/* ---------- 7. de lijn: zet de ster op de goede plek ---------- */
AVD.lijn = (vak, o, api) => {
  const W = 640, tot = Math.round((o.tot - o.van) * o.delen); let i = o.start || 0;
  vak.innerHTML = `<div class="avd-lijn">${avLijnVis(o)}<button class="avi-ster" aria-label="schuif de ster">${o.ding || '⭐'}</button></div>`;
  const doos = $('.avd-lijn', vak), svg = $('svg', vak), ster = $('.avi-ster', vak);
  const zet = () => { const r = (40 + i / tot * (W - 80)) / W; ster.style.left = (r * 100) + '%'; };
  let op = false; const van = e => { const r = svg.getBoundingClientRect(), v = ((e.clientX - r.left) / r.width * W - 40) / (W - 80), j = Math.max(0, Math.min(tot, Math.round(v * tot))); if (j !== i) { i = j; AVG.draai(); zet(); } };
  doos.style.touchAction = 'none';
  doos.addEventListener('pointerdown', e => { op = true; try { doos.setPointerCapture(e.pointerId); } catch (x) { } van(e); e.preventDefault(); });
  doos.addEventListener('pointermove', e => { if (op) van(e); }); doos.addEventListener('pointerup', () => { if (op) { op = false; AVG.leg(); } });
  ster.onkeydown = e => { if (e.key === 'ArrowRight') i = Math.min(tot, i + 1); else if (e.key === 'ArrowLeft') i = Math.max(0, i - 1); else return; zet(); };
  zet(); api.knop('Hier!', () => api.klaar({ i, w: o.van + i / o.delen }));
};

/* ---------- 8. meerdere taarten verdelen (3 pizza's voor 4) ---------- */
AVD.eerlijk = (vak, o, api) => {
  let n = o.vast || 2, fase = o.vast ? 'deel' : 'snij', op = 0; const P = o.taarten, K = o.kinderen, wie = o.eters || ['mek', 'zap', 'blik', 'knal', 'slijm', 'koko'].slice(0, K);
  const teken = () => {
    const tot = P * n;
    vak.innerHTML = `<div class="avd-eerlijk"><div class="ave-taart">${Array.from({ length: P }, (_, p) => avRond(fase === 'snij' ? n : n, { vorm: o.vorm, bord: false, weg: Array.from({ length: n }, (_, i) => i).filter(i => p * n + i < op), los: 3 })).join('')}</div>
      ${fase === 'snij' ? `<div class="avm-knop"><button class="avm-b" data-d="-1">−</button><div class="avm-meter"><b>${n}</b><small>stukken per ${o.vorm || 'pizza'}</small></div><button class="avm-b" data-d="1">+</button></div>` : ''}
      <div class="ave-wie">${wie.map((w, i) => { const k = Math.floor(op / K) + (i < op % K ? 1 : 0); return `<div class="ave-k">${avFig(w, k ? 'lach' : 'blij', 'mini')}<div class="ave-b">${k ? avRond(n, { vorm: o.vorm, bord: false, aan: k, cls: 'mini' }) : ''}</div></div>`; }).join('')}</div></div>`;
    $$('.avm-b', vak).forEach(b => b.onclick = () => { const m = n + +b.dataset.d; if (m < 1 || m > 8) return AVG.boing(); n = m; AVG.draai(); teken(); });
    api.knoppen.innerHTML = '';
    if (fase === 'snij') api.knop('🔪 Snijd!', () => { AVG.snij(); if (P * n % K) { api.zeg('blik', 'boos', `Dat zijn ${P * n} stukken voor ${K} mensen. Dan krijgt de één meer dan de ander! Dat wordt <b>ruzie</b>. Probeer een ander aantal.`); shake($('.ave-taart', vak)); return; } fase = 'deel'; teken(); api.zeg('zap', 'blij', `${P * n} stukken. Dat kan eerlijk! Deel maar uit.`); });
    else if (op < tot) api.knop('Geef iedereen een stuk!', () => { op = Math.min(tot, op + K); AVG.leg(); setTimeout(AVG.hap, 120); teken(); });
    else api.klaar({ n, per: tot / K });
  };
  teken();
};

/* ---------- 9. op volgorde tikken (klein naar groot, zinnen bouwen, stappen) ---------- */
AVD.volgorde = (vak, o, api) => {
  const it = o.items, volg = o.los ? it.map((_, i) => i) : shuffle(it.map((_, i) => i)); let rij = [];
  const teken = () => {
    vak.innerHTML = `<div class="avd-volg ${o.zin ? 'zin' : ''}"><div class="avo-rij">${it.map((_, p) => `<button class="avo-plek ${rij[p] != null ? 'vol' : p === rij.length ? 'nu' : ''}" data-p="${p}">${rij[p] != null ? it[rij[p]].h : (o.zin ? '' : p + 1)}</button>`).join(o.zin ? '' : '<i class="avo-pijl">›</i>')}</div>
      <div class="avo-bank">${volg.map(i => `<button class="avo-t ${rij.includes(i) ? 'weg' : ''}" data-i="${i}">${it[i].h}</button>`).join('')}</div></div>`;
    $$('.avo-t', vak).forEach(b => b.onclick = () => { const i = +b.dataset.i; if (rij.includes(i)) return; rij.push(i); AVG.leg(); teken(); });
    $$('.avo-plek', vak).forEach(b => b.onclick = () => { const p = +b.dataset.p; if (rij[p] == null) return; rij.splice(p, 1); AVG.plop(); teken(); });
    api.knoppen.innerHTML = ''; if (rij.length === it.length) api.knop('Klaar!', () => api.klaar({ rij: rij.map(i => it[i].v), txt: rij.map(i => strip(it[i].h)).join(' ') }));
  };
  teken();
};
