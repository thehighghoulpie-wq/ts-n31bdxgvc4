'use strict';
/* =====================================================================
   Avontuur – "dit heb ik nog nooit gezien"
   Elk nieuw onderwerp gaat in 7 stappen:
   1 Verhaal   een grappig verhaal waarin je deze kunst NODIG hebt
   2 Ontdek    zelf slepen, snijden, stapelen (nog geen regels)
   3 Kijk      een figuur doet het voor en zegt hardop WAAROM
   4 Samen     de app doet een stuk, jij de rest; de hulp verdwijnt langzaam
   5 Zelf      eerst makkelijk, dan moeilijker (past zich live aan)
   6 Leg uit   jij legt het uit aan Sok, die alles fout begrijpt
   7 Terug     morgen, over 3 dagen, over een week, over 3 weken

   Een onderwerp aanmelden:
   avontuur('rekenen/breuken', { titel, ico, h: [hoofdstuk, ...] })
   hoofdstuk = { id, titel, ico, kan: 'dit kun je straks', decor,
     verhaal: async a => {...}, ontdek: async a => {...}, kijk: async a => {...}, samen: async a => {...},
     gen: niv => vraag (niv 1..4), leguit: () => [uitlegvraag, ...], slot: async a => {...}, prijs: 'plek in de wereld' }
   vraag = { t, vis, k: 'kies'|'vak'|'doe', ... zie avVraag }
   Een fout antwoord krijgt een naam (mis) en AVMIS[naam] legt DIE fout uit, elke keer op een andere manier.
   ===================================================================== */
const AVON = {}, AVH = {}, AVMIS = {};
const AVR = { run: 0, key: null, h: null, stap: 0, warRest: null, terug: null };
const AVSTAP = [['📖', 'Verhaal'], ['🖐️', 'Ontdek'], ['👀', 'Kijk'], ['🤝', 'Samen'], ['⚡', 'Zelf'], ['🗣️', 'Leg uit'], ['🎉', 'Klaar']];
const AVTERUG = [1, 3, 7, 21, 60];          // dagen tot het onderwerp terugkomt

function avontuur(key, d) { d.key = key; AVON[key] = d; d.h.forEach((h, i) => { h.key = key; h.i = i; AVH[h.id] = h; }); }
/** Fouten met naam. ouder = wat papa of mama ziet, tip = samen oefenen, uit = steeds een andere uitleg (q, g) => ({ w, m, t, vis }) */
function avMis(o) { Object.assign(AVMIS, o); }
const avSt = id => D.av.h[id] || (D.av.h[id] = { s: 0, klaar: 0, ster: 0, n: 0, at: 0 });
const avKlaarH = id => !!(D.av.h[id] && D.av.h[id].klaar);
const avVolgende = key => AVON[key] && (AVON[key].h.find(h => !avKlaarH(h.id)) || null);
const avTerugNu = () => Object.entries(D.av.terug).filter(([id, r]) => AVH[id] && r.due <= today()).map(([id]) => id);

/* ---------- 1. voorlezen ---------- */
function avVoor(h) {
  return String(h).replace(/<i class="pap">(.*?)<\/i>/g, (m, p) => typeof papZeg === 'function' ? strip(p).split(' ').map(x => papZeg(x)).join(' ') : p).replace(/<span class="avbr[^"]*" data-z="([^"]*)">.*?<\/span>/g, ' $1 ').replace(/<br\s*\/?>|<\/(p|li|div)>/g, '. ').replace(/<svg[\s\S]*?<\/svg>/g, ' ').replace(/<[^>]*>/g, '')
    .replace(/&[a-z]+;/g, ' ').replace(/€\s?(\d+),(\d\d)/g, (m, a, b) => +b ? `${a} euro ${+b}` : `${a} euro`).replace(/(\d)\s*×\s*(\d)/g, '$1 keer $2').replace(/(\d)\s*:\s*(\d)/g, '$1 gedeeld door $2').replace(/\s[−-]\s(?=\d)/g, ' min ').replace(/\s*=\s*/g, ' is ').replace(/\s\+\s/g, ' plus ')
    .replace(/(\d)\.(\d{3})/g, '$1$2').replace(/[\u{1F000}-\u{1FFFF}\u2190-\u2BFF\uFE0F]/gu, ' ').replace(/\s+/g, ' ').trim();
}
const avLees = (h, el) => { if (typeof canRead === 'function' && canRead()) speakNL(avVoor(h), el); };

/* ---------- 2. het toneel ---------- */
function avToneel() {
  const el = $('#avontuur');
  el.innerHTML = `<div class="av"><div class="av-bg"></div>
    <div class="av-top"><button class="av-x" aria-label="Stoppen">✕</button><div class="av-stappen" role="img"></div><button class="av-stem" aria-label="Voorlezen aan of uit"></button></div>
    <div class="av-spel" id="avspel"></div><div class="av-knoppen" id="avknop"></div>
    <div class="av-praat"><div class="av-wie"></div><div class="av-ballon" id="avballon" role="button" tabindex="0"><div class="av-naam"></div><div class="av-tekst" aria-live="polite"></div><button class="av-spk" aria-label="Lees voor">🔊</button><button class="av-verder" aria-label="Verder">▶</button></div></div>
    <div class="av-win" id="avwin" aria-hidden="true"></div></div>`;
  $('.av-x', el).onclick = avStopVraag;
  const st = $('.av-stem', el), stem = () => { st.textContent = D.av.stem ? '🔊' : '🔇'; st.classList.toggle('aan', !!D.av.stem); };
  stem(); st.onclick = () => { D.av.stem = D.av.stem ? 0 : 1; save(); stem(); AVG.tik(); if (D.av.stem) avLees(AVR.tekst || '', $('#avballon')); else stopSpeech(); toast(D.av.stem ? 'Ik lees alles voor.' : 'Voorlezen is uit.'); };
  $('.av-spk', el).onclick = e => { e.stopPropagation(); avLees(AVR.tekst || '', $('#avballon')); };
  const bal = $('#avballon'); bal.onclick = () => avTik(); bal.onkeydown = e => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); avTik(); } };
  show('avontuur'); document.body.classList.add('in-av');
}
function avBalk() {
  const b = $('.av-stappen'); if (!b) return; const S0 = AVR.terug ? [] : AVSTAP;
  b.innerHTML = AVR.kop ? `<span class="av-kop">${AVR.kop}</span>` : S0.map(([i, n], k) => `<span class="${k < AVR.stap ? 'op' : k === AVR.stap ? 'nu' : ''}"><i>${k < AVR.stap ? '✓' : i}</i>${k === AVR.stap ? `<b>${n}</b>` : ''}</span>`).join('');
  b.setAttribute('aria-label', AVR.kop ? strip(AVR.kop) : `Stap ${AVR.stap + 1} van 7: ${AVSTAP[AVR.stap][1]}`);
}
function avTik() { if (AVR.typ) { AVR.typ(); return; } if (AVR.wacht) { const f = AVR.wacht; AVR.wacht = null; AVG.tik(); f(); } }
/** Zet een tekst in de ballon. */
function avZet(w, m, txt, verder) {
  const W = AVWIE[w] || AVWIE.zap, box = $('.av-wie'), bal = $('#avballon'); if (!bal) return;
  if (AVR.w !== w || AVR.m !== m) { box.innerHTML = avFig(w, m); if (AVR.w !== w) move(box.firstElementChild, 'inUp', { duration: 380 }); else if (m === 'hik' || m === 'schrik' || m === 'wow') move($('.av-lijf', box), 'hop', { duration: 420 }); }
  AVR.w = w; AVR.m = m; AVR.tekst = txt; bal.style.setProperty('--wc', W.c); $('.av-naam', bal).textContent = W.n; $('.av-spk', bal).classList.toggle('hidden', !(typeof canRead === 'function' && canRead()));
  const el = $('.av-tekst', bal); clearInterval(AVR.typT); el.innerHTML = txt; bal.classList.toggle('kan', !!verder); box.classList.add('praat');
  const klaar = () => { clearInterval(AVR.typT); AVR.typ = null; $$('.tl', el).forEach(x => x.classList.add('zie')); bal.classList.remove('typt'); setTimeout(() => box.classList.remove('praat'), 250); };
  if (D.settings.anim && motionOK()) {     // woord voor woord laten verschijnen
    const loop = n => { [...n.childNodes].forEach(c => { if (c.nodeType === 3) { const f = document.createDocumentFragment(); c.textContent.split(/(\s+)/).forEach(s => { if (!s.trim()) f.append(s); else { const x = document.createElement('span'); x.className = 'tl'; x.textContent = s; f.append(x); } }); c.replaceWith(f); } else if (c.classList && c.classList.contains('avbr')) c.classList.add('tl'); else if (c.nodeType === 1 && c.tagName !== 'svg') loop(c); }); };
    loop(el); const ws = $$('.tl', el); let i = 0; bal.classList.add('typt'); AVR.typ = klaar;
    AVR.typT = setInterval(() => { if (i >= ws.length) return klaar(); ws[i++].classList.add('zie'); if (i % 3 === 1) avPiep(w); }, 48);
  } else klaar();
  if (D.av.stem) avLees(txt, bal);
}
/** Laat een plaatje meegroeien met het scherm (alleen als er geen vraag of toetsen bij staan). */
function avPas(sp) { const v = sp.firstElementChild; if (!v || v.querySelector('.av-podium, .av-sok, .brmek, .brtruc')) return; const b = v.offsetWidth, h = v.offsetHeight; if (!b || !h) return; const f = Math.min(1.75, (sp.clientWidth - 20) * .86 / b, (sp.clientHeight - 20) * .8 / h); if (f > 1.06) v.style.zoom = f.toFixed(2); }
function avPiep(w) { if (!D.av.stem) tone([((AVWIE[w] || {}).toon || 440) * (1 + Math.random() * .18)], .035, 'triangle', .018); }

/** Alles wat een hoofdstuk kan doen. */
function avApi(run) {
  const leeft = () => AVR.run === run && current === 'avontuur', nooit = () => new Promise(() => { });
  const spel = () => $('#avspel'), knop = () => $('#avknop');
  const a = {
    leeft,
    decor(n) { $('.av-bg').innerHTML = avDecor(n); $('.av').dataset.decor = n; },
    toon(h, anim = 'pop') { if (!leeft()) return; spel().innerHTML = h ? `<div class="av-vis">${h}</div>` : ''; if (h) avPas(spel()); if (h && anim) move(spel().firstElementChild, anim); },
    figuren(...l) { a.toon(`<div class="av-podium">${l.map(([w, m]) => avFig(w, m)).join('')}</div>`, null); stagger($$('.av-fig', spel()), 'inUp', 90); },
    /** Iemand zegt iets; het kind tikt om verder te gaan. */
    async zeg(w, m, t, o = {}) {
      if (!leeft()) return nooit(); if (o.toon) a.toon(o.toon); if (o.geluid) AVG[o.geluid](); if (o.fx) avFx(o.fx, $('.av-fig', spel()) || $('.av-wie'), o.fxn);
      if (o.schud) { const x = $('.av'); x.classList.remove('beef'); void x.offsetWidth; x.classList.add('beef'); }
      avZet(w, m, t, true); await new Promise(r => { AVR.wacht = r; }); return leeft() ? undefined : nooit();
    },
    reageer(w, m, t) { if (leeft()) avZet(w, m, t, false); },
    async wacht(ms) { await new Promise(r => setTimeout(r, D.settings.anim ? ms : Math.min(ms, 60))); if (!leeft()) return nooit(); },
    /** Iets doen met een ding. o.vraag = opdracht, o.wie/o.m = wie het vraagt, o.goed(uit) => true of [wie, gezicht, tekst] */
    doe(ding, o = {}) {
      if (!leeft()) return nooit(); AVR.wacht = null; let mis = 0;
      return new Promise(res => {
        spel().innerHTML = '<div class="av-ding"></div>'; knop().innerHTML = '';
        let af = 0; const nood = () => {        // drie keer mis: nooit vast blijven zitten, samen verder
          if (af || !leeft() || $('.av-nood', spel())) return; const b = document.createElement('button'); b.className = 'btn ghost av-actie av-nood'; b.textContent = '💛 Samen verder'; spel().appendChild(b); move(b, 'pop');
          b.onclick = async () => { af = 1; AVG.tik(); knop().innerHTML = ''; b.remove(); if ($('.av-ding', spel())) $('.av-ding', spel()).inert = true; await a.zeg('zap', 'hart', kies(['Dit proefje is een taaie! Geeft niks. We gaan <b>samen</b> verder. Straks snap je hem vast.', 'Goed dat je om hulp vraagt. Dat doen slimme tovenaars ook! Kom, we kijken <b>samen</b> verder.'])); if (leeft()) res(null); };
        };
        const api = {
          leeft, get knoppen() { return af ? document.createElement('div') : knop(); }, zeg: (w, m, t) => { if (!af) a.reageer(w, m, t); }, mis() { if (++mis >= 3) setTimeout(nood, 60); },
          knop(t, fn) { const b = document.createElement('button'); b.className = 'btn av-actie'; b.innerHTML = t; b.onclick = () => { AVG.tik(); fn(); }; if (!af) { knop().appendChild(b); move(b, 'pop'); } return b; },
          klaar(uit, opnieuw) {
            if (af) return false;
            const r = o.goed ? o.goed(uit, mis) : true; if (r !== true) { mis++; AVG.bijna(); shake(spel().firstElementChild); a.reageer(...r); if (opnieuw) opnieuw(); if (mis >= 3) setTimeout(nood, 60); return false; }
            af = 1; const nb = $('.av-nood', spel()), dg = $('.av-ding', spel()); if (nb) nb.remove(); if (dg) dg.inert = true; knop().innerHTML = ''; if (o.stil !== true) { AVG.goed(); avFx('vonk', spel(), 16); } setTimeout(() => { if (leeft()) res(uit); }, D.settings.anim ? 650 : 60); return true;
          }
        };
        a.reageer(o.wie || 'zap', o.m || 'blij', o.vraag || ''); AVD[ding](spel().firstElementChild, o, api); move(spel().firstElementChild, 'inUp', { duration: 380 });
      });
    },
    vraag: (q, o) => leeft() ? avVraag(a, q, o || {}) : nooit(),
    /** Snelle keuze zonder goed of fout (of met: [tekst, goed?, reactie]). Voor in het verhaal en bij het kijken. */
    kies(w, m, t, opties) {
      if (!leeft()) return nooit(); AVR.wacht = null; a.reageer(w, m, t);
      return new Promise(res => {
        knop().innerHTML = `<div class="av-kort">${opties.map((o, i) => `<button class="btn ghost" data-i="${i}">${o[0]}</button>`).join('')}</div>`; stagger($$('button', knop()), 'pop', 60);
        $$('button', knop()).forEach(b => b.onclick = async () => {
          const o = opties[+b.dataset.i]; if (o[1] === false) { AVG.boing(); b.disabled = true; b.classList.add('fout'); a.reageer(...(o[2] || ['zap', 'denk', 'Kijk nog eens goed.'])); return; }
          AVG[o[1] === true ? 'goed' : 'plop'](); if (o[1] === true) avFx('vonk', b, 12); knop().innerHTML = ''; if (o[2]) await a.zeg(...o[2]); res(+b.dataset.i);
        });
      });
    },
    /** Tik alles weg (vlammen, wolkjes, bellen). */
    tikweg(w, m, t, teken, n, geluid = 'pfff', fx = 'water') {
      if (!leeft()) return nooit(); AVR.wacht = null; a.reageer(w, m, t); knop().innerHTML = '';
      return new Promise(res => {
        const host = document.createElement('div'); host.className = 'av-weg'; spel().appendChild(host); let over = n;
        for (let i = 0; i < n; i++) { const b = document.createElement('button'); b.className = 'av-ding1'; b.innerHTML = teken; b.setAttribute('aria-label', 'tik weg'); b.style.left = (12 + (i * 76 / Math.max(1, n - 1)) + rnd(-4, 4)) + '%'; b.style.top = rnd(12, 66) + '%'; b.style.animationDelay = (i * .13) + 's';
          b.onclick = () => { AVG[geluid](); avFx(fx, b, 12); b.remove(); if (!--over) { host.remove(); res(); } }; host.appendChild(b); }
      });
    }
  };
  return a;
}

/* ---------- 3. een vraag, met uitleg die past bij de fout ---------- */
/* vraag: { t: tekst, w/m: wie vraagt het, vis: plaatje,
     k: 'kies'  op: [{ h: html, v: waarde, mis: 'naam' }], a: goede waarde
     k: 'vak'   vak: [{ v: 'voor', n: 'na', l: aantal cijfers, d: true (komma mag) }], a: [getal, ...], breuk: true (boven elkaar)
     k: 'doe'   ding, o (opties), goed: uit => true/false
     mis: g => 'naam' (bij vak en doe), stappen: [uitleg in stapjes voor als het echt niet lukt], fout: [[wie, gezicht, tekst, vis], ...] eigen uitleg } */
const AVPRIJS = ['Raak!', 'Precies goed!', 'Knap hoor!', 'Dat zag je scherp!', 'Hoppa!', 'Tover-goed!', 'Jaaa!', 'Helemaal juist!', 'Klinkt als toveren!'];
const AVPRIJS2 = [['mek', 'dans', 'Mèèè! Ik doe een dansje! Kijk! Dit is mijn beste poot.'], ['knal', 'feral', 'KNAL! Zelfs Harrie krult ervan omhoog!'], ['blik', 'wow', 'Dat wist ik óók. Bijna. Oké, niet.'], ['zap', 'feral', 'BAM! Voor jou doe ik een rondje op één wiel!'], ['mek', 'trots', 'Als ik later groot ben, wil ik jou zijn.'], ['slijm', 'hart', 'Mmm… "precies goed". Wat… smaakt… dat… lekker.'], ['koko', 'lach', 'Dushi! Daar hoort een kom soep bij!'], ['blik', 'trots', 'Een ridderbuiging voor jou. Krak. Au, mijn deksel.'], ['sok', 'wow', 'Hoe DOE je dat? Heb jij stiekem twee hoofden?'], ['knip', 'trots', 'Netjes! Hier, een halve koekje. De andere helft is… ook… op.']];
function avGelijk(g, a) { return Array.isArray(a) ? a.every((x, i) => Math.abs(g[i] - x) < 1e-9) : g === a; }
function avVraag(a, q, o) {
  const run = AVR.run, spel = $('#avspel'), kn = $('#avknop'); let pog = 0, dicht = false, laatst = 0, snel = 0; const gehad = [], t0 = Date.now(); AVR.wacht = null; AVR.q = q;
  return new Promise(res => {
    const vraagTekst = () => a.reageer(q.w || 'zap', q.m || 'blij', q.t);
    const einde = async ok => {
      if (AVR.run !== run) return; kn.innerHTML = '';
      const eerste = ok && pog === 0; if (!o.stil) avTel(eerste, a.key || AVR.key, q, Date.now() - t0, a.hid);
      res({ ok, eerste, pog, ms: Date.now() - t0 });
    };
    const goed = async el => {
      dicht = true; AVR.reeks = pog === 0 ? (AVR.reeks || 0) + 1 : 1; AVG.goed(AVR.reeks); avFx('vonk', el || spel, 18); buzz(18); avWin(pog === 0 ? AVR.reeks : 0);
      if (q.naGoed) { await a.wacht(350); await a.zeg(...q.naGoed); }
      else if (AVR.reeks === 3 || AVR.reeks === 6) { await a.wacht(300); await a.zeg(...kies(AVPRIJS2)); }
      else { a.reageer(q.w || 'zap', kies(['feral', 'lach', 'dans', 'snap']), kies(AVPRIJS) + (q.waarom ? ' ' + q.waarom : '')); await a.wacht(q.waarom ? 1900 : 900); }
      einde(true);
    };
    const fout = async (g, el) => {
      dicht = true; const nu = Date.now(); snel = nu - laatst < 1400 ? snel + 1 : 0; laatst = nu; AVR.reeks = 0;
      AVG.bijna(); shake(el || spel); buzz([8, 40, 8]);
      if (snel >= 2) { snel = 0; await a.wacht(300); await a.zeg('mek', 'schrik', 'Ho ho! Mijn oren tuten! Je vingers zijn sneller dan je ogen. Haal even adem… en <b>kijk</b> eerst.', { geluid: 'hik' }); }
      const naam = (q.k === 'kies' ? (q.op.find(x => x.v === g) || {}).mis : q.mis && q.mis(g)) || q.std || 'zomaar'; pog++;
      if (pog === 1 && !o.stil) avFout(naam, q, g, a.key || AVR.key);
      if (pog >= 3) { await stapje(); return einde(false); }
      const u = avUitleg(naam, q, g, gehad); await a.wacht(260); kn.innerHTML = '';
      if (u.vis) a.toon(u.vis);
      await a.zeg(u.w || 'zap', u.m || 'denk', u.t); if (u.t2) await a.zeg(u.w || 'zap', u.m2 || 'idee', u.t2, u.vis2 ? { toon: u.vis2 } : {});
      dicht = false; teken(g);
    };
    const stapje = async () => {        // het lukt echt niet: samen, in kleine stapjes
      kn.innerHTML = ''; const st = q.stappen || [];
      await a.zeg('zap', 'hart', 'Dit is een lastige. Geeft niks! We doen hem <b>samen</b>.', { toon: q.vis || '' });
      for (const s of st) { const [t, vis] = Array.isArray(s) ? s : [s]; await a.zeg('zap', 'idee', t, vis ? { toon: vis } : {}); }
      if (!st.length) await a.zeg('zap', 'idee', `Het goede antwoord is <b>${avAntw(q)}</b>. ${q.waarom || ''}`);
      AVG.tover(); await a.zeg('mek', 'blij', kies(['Zo hebben we hem <b>samen</b> gekraakt. Straks komt er nog zo eentje. Die is van jou!', 'Nu snap ik hem ook. Dank je wel dat je bij me bleef!']));
    };
    const teken = vorig => {
      if (AVR.run !== run) return; vraagTekst(); kn.innerHTML = '';
      if (q.k === 'doe') {
        spel.innerHTML = '<div class="av-ding"></div>';
        const api = { leeft: a.leeft, get knoppen() { return dicht ? document.createElement('div') : kn; }, zeg: (w, m, t) => { if (!dicht) a.reageer(w, m, t); }, knop(t, fn) { const b = document.createElement('button'); b.className = 'btn av-actie'; b.innerHTML = t; b.onclick = () => { AVG.tik(); fn(); }; if (!dicht) kn.appendChild(b); return b; },
          klaar(u) { if (dicht) return false; const r = q.goed(u); if (spel.firstElementChild) spel.firstElementChild.inert = true; if (r === true) { goed(); return true; } fout(u); return false; } };
        AVD[q.ding](spel.firstElementChild, q.o || {}, api); return;
      }
      if (q.k === 'kies') {
        q.op.forEach(x => { if (vorig != null && x.v === vorig) x.weg = 1; });
        spel.innerHTML = `${q.vis ? `<div class="av-vis">${q.vis}</div>` : ''}<div class="av-opties n${q.op.length} ${q.groot ? 'groot' : ''}">${q.op.map((x, i) => `<button class="av-op ${x.weg ? 'weg' : ''}" data-i="${i}" ${x.weg ? 'disabled' : ''}>${x.h}</button>`).join('')}</div>`;
        stagger($$('.av-op', spel), 'pop', 50); $$('.av-op', spel).forEach(b => b.onclick = () => { if (dicht) return; const x = q.op[+b.dataset.i]; if (x.v === q.a) { b.classList.add('goed'); goed(b); } else { b.classList.add('fout'); fout(x.v, b); } }); return;
      }
      if (q.k === 'woord') return avWoordVak(q, spel, kn, () => dicht, g => fout(g), goed, a);
      avVakken(q, spel, kn, () => dicht, fout, goed);
    };
    teken();
  });
}
/** Wat staat er al in de breuk? [teller, noemer]; null = zelf invullen. q.breuk = true: allebei zelf. */
const avBv = q => Array.isArray(q.breuk) ? q.breuk : [null, null];
/** Getallen invullen met grote toetsen. */
function avVakken(q, spel, kn, dicht, fout, goed) {
  const w = q.vak.map(() => ''); let nu = 0; const komma = q.vak.some(v => v.d);
  const vak = (v, i) => `${v.nl ? '<em class="nl"></em>' : ''}${v.v ? `<span>${v.v}</span>` : ''}<button class="av-vak" data-i="${i}" aria-label="vak ${i + 1}"></button>${v.n ? `<span>${v.n}</span>` : ''}`;
  spel.innerHTML = `${q.vis ? `<div class="av-vis">${q.vis}</div>` : ''}<div class="av-invul ${q.breuk ? 'breuk' : ''}">${q.breuk ? `${q.voor ? `<span>${q.voor}</span>` : ''}<div class="av-brvak">${avBv(q).map((x, i, l) => `<div>${x == null ? vak(q.vak[l[0] == null ? i : 0], l[0] == null ? i : 0) : `<b>${x}</b>`}</div>`).join('<hr>')}</div>${q.na ? `<span>${q.na}</span>` : ''}` : q.vak.map(vak).join('')}</div>`;
  kn.innerHTML = `<div class="av-toets ${komma ? 'k' : ''}">${[1, 2, 3, 4, 5, 6, 7, 8, 9, 0].map(d => `<button data-t="${d}">${d}</button>`).join('')}${komma ? '<button data-t=",">,</button>' : ''}<button data-t="<" aria-label="wis">⌫</button><button data-t="ok" class="ok">Klaar!</button></div>`;
  const teken = () => $$('.av-vak', spel).forEach((b, i) => { b.textContent = w[i]; b.classList.toggle('nu', i === nu); b.classList.toggle('vol', w[i] !== ''); });
  $$('.av-vak', spel).forEach(b => b.onclick = () => { if (!dicht()) { nu = +b.dataset.i; AVG.tik(); teken(); } });
  const druk = t => {
    if (dicht()) return; const v = q.vak[nu], max = v.l || 4;
    if (t === '<') { if (w[nu] === '' && nu) nu--; w[nu] = w[nu].slice(0, -1); AVG.tik(); }
    else if (t === 'ok') { const leeg = w.findIndex(x => x === '' || x === ','); if (leeg >= 0) { const was = nu; nu = leeg; teken(); if (was === leeg) { AVG.boing(); shake($$('.av-vak', spel)[leeg]); } else AVG.tik(); return; } const g = w.map(x => parseFloat(x.replace(',', '.'))); if ((avGelijk(g, q.a) || (q.ok && q.ok(g)))) { $$('.av-vak', spel).forEach(b => b.classList.add('goed')); goed($('.av-invul', spel)); } else fout(g, $('.av-invul', spel)); return; }
    else { if (t === ',' && (!v.d || w[nu].includes(',') || w[nu] === '')) return; if (w[nu].length >= max) { if (nu < w.length - 1) nu++; else return AVG.boing(); } w[nu] += t; AVG.tik(); if (w[nu].length >= max && nu < w.length - 1) nu++; }
    teken();
  };
  $$('[data-t]', kn).forEach(b => b.onclick = () => druk(b.dataset.t)); AVR.druk = druk; teken();
}
document.addEventListener('keydown', e => { if (current !== 'avontuur' || !AVR.druk || !$('.av-toets, .av-letters')) return; if ($('.av-letters')) { const t = e.key === 'Backspace' ? '<' : e.key === 'Enter' ? 'ok' : e.key.toLowerCase(); if ($(`.av-letters [data-t="${/^[a-z <]$|^ok$/.test(t) ? t : '~'}"]`)) { AVR.druk(t); e.preventDefault(); } return; } const k = e.key === 'Backspace' ? '<' : e.key === 'Enter' ? 'ok' : e.key === '.' ? ',' : e.key; if (/^[0-9,<]$|^ok$/.test(k) && (k !== ',' || $('.av-toets.k'))) { AVR.druk(k); e.preventDefault(); } });

/** Een woord typen met grote letters. q.a = woord (of lijst van goede woorden), q.vast = hoofdletters doen mee */
function avWoordVak(q, spel, kn, dicht, fout, goed) {
  let w = '', hoofd = false; const max = q.max || 14, goede = Array.isArray(q.a) ? q.a : [q.a];
  spel.innerHTML = `${q.vis ? `<div class="av-vis">${q.vis}</div>` : ''}<div class="av-invul woord">${q.voor ? `<span>${q.voor}</span>` : ''}<button class="av-vak nu breed" aria-label="jouw woord"></button>${q.na ? `<span>${q.na}</span>` : ''}</div>`;
  kn.innerHTML = `<div class="av-letters">${['qwertyuiop', 'asdfghjkl', 'zxcvbnm'].map((r, i) => `<div>${i === 2 && q.hoofd ? '<button data-t="^" aria-label="hoofdletter">⇧</button>' : ''}${[...r].map(c => `<button data-t="${c}">${c}</button>`).join('')}${i === 2 ? '<button data-t="<" aria-label="wis">⌫</button>' : ''}</div>`).join('')}<div>${(q.extra || '').split('').map(c => `<button data-t="${c}">${c}</button>`).join('')}<button data-t=" " class="spatie" aria-label="spatie">spatie</button><button data-t="ok" class="ok">Klaar!</button></div></div>`;
  const v = $('.av-vak', spel), teken = () => { v.textContent = w; v.classList.toggle('vol', !!w); kn.classList.toggle('hoofd', hoofd); };
  const druk = t => { if (dicht()) return; if (t === '^') hoofd = !hoofd; else if (t === '<') w = w.slice(0, -1); else if (t === 'ok') { const g = w.trim(); if (!g) { AVG.boing(); shake(v); return; } if (goede.some(x => q.hoofd ? x === g : x.toLowerCase() === g.toLowerCase())) { v.classList.add('goed'); goed(v); } else fout(g); return; } else if (w.length < max) { w += hoofd ? t.toUpperCase() : t; hoofd = false; } AVG.tik(); teken(); };
  $$('[data-t]', kn).forEach(b => b.onclick = () => druk(b.dataset.t)); AVR.druk = druk; teken();
}
const avAntw = q => q.antw || (q.k === 'kies' ? (q.op.find(x => x.v === q.a) || {}).h : q.breuk ? avBr(...(b => b[0] != null ? [b[0], q.a[0]] : b[1] != null ? [q.a[0], b[1]] : q.a)(avBv(q))) : Array.isArray(q.a) ? q.a.map(x => fmt(x)).join(' ') : q.a);
/** Kies de volgende uitleg voor deze fout: eerst die je nog nooit zag. Nooit twee keer dezelfde achter elkaar. */
function avUitleg(naam, q, g, gehad) {
  const eigen = (q.fout || []).map(f => () => ({ w: f[0], m: f[1], t: f[2], vis: f[3] })), M = AVMIS[naam] || AVMIS.zomaar, lijst = [...(eigen.length && (!AVMIS[naam] || naam === 'zomaar') ? eigen : []), ...M.uit];
  const start = (D.av.uit[naam] || 0) % lijst.length; let i = start;
  for (let k = 0; k < lijst.length; k++) { const j = (start + k) % lijst.length, x = lijst[j](q, g); if (x && !gehad.includes(naam + j)) { gehad.push(naam + j); D.av.uit[naam] = j + 1; return x; } i = j; }
  return lijst[i](q, g) || AVMIS.zomaar.uit[0](q, g);
}
avMis({
  zomaar: { ouder: 'Maakt af en toe een slordig foutje.', tip: 'Vraag: "Hoe heb je dit bedacht?" en luister alleen maar.', uit: [
    q => ({ w: 'zap', m: 'denk', t: 'Hmm, net niet. Lees de vraag nog eens <b>langzaam</b>. Wat willen ze precies weten?', vis: q.vis }),
    q => ({ w: 'knal', m: 'idee', t: 'Poef! Een proefje dat mislukt, is ook een proefje. ' + (q.hint || 'Kijk goed naar het plaatje en wijs met je vinger mee.'), vis: q.vis }),
    q => ({ w: 'blik', m: 'denk', t: 'Ik gok altijd. Ik zit er altijd naast. Doe jij het beter dan ik: ' + (q.hint || 'streep eerst weg wat zéker niet kan.'), vis: q.vis })] }
});

/* ---------- 4. tellen, onthouden en vieren ---------- */
function avTel(ok, key, q, ms, hid) {
  if (!TOPIC[key]) return; const ts = topicStats(key); ts.answered++; ts.recent.push(ok ? 1 : 0); if (ts.recent.length > 20) ts.recent.shift(); D.counters.answered++;
  if (ok) { ts.correct++; D.counters.correct++; if (key.startsWith('papiamentu')) D.counters.pap++; AVR.sterren = (AVR.sterren || 0) + 1; D.counters.bestStreak = Math.max(D.counters.bestStreak, AVR.reeks || 0); }
  if (q && q.wo && typeof woTel === 'function') woTel(q, ok); D.subjectsTried[key.split('/')[0]] = 1; logDay(Math.min(90, Math.round(ms / 1000)), ok); save();
}
function avFout(naam, q, g, key) {
  const m = D.av.mis[naam] || (D.av.mis[naam] = { n: 0, d: '', k: key }); m.n++; m.d = today(); m.k = key;
  D.recentWrong = [{ k: key, q: avVoor(q.t).slice(0, 90), a: avVoor(String(avAntw(q) || '')).slice(0, 40), d: today() }, ...(D.recentWrong || [])].slice(0, 12); save();
}
const AVROEP = ['', 'RAAK!', 'LEKKER!', 'DRIE OP RIJ!', 'BAM!', 'VUUR!', 'ONGELOFELIJK!', 'STERRENREGEN!', 'LEGENDE!'];
function avWin(n) {
  const w = $('#avwin'); if (!w || !n || !D.settings.anim) return; const t = AVROEP[Math.min(n, 8)];
  w.innerHTML = `<svg viewBox="0 0 400 220"><path d="${Array.from({ length: 28 }, (_, i) => { const a = i / 28 * 6.283, r = i % 2 ? 1 : .74; return `${i ? 'L' : 'M'}${(200 + Math.cos(a) * 194 * r).toFixed(0)} ${(110 + Math.sin(a) * 104 * r).toFixed(0)}`; }).join(' ')}Z" fill="${kies(['#FFC93C', '#FF8FB8', '#7FE0C8', '#8FD3FF'])}" stroke="#fff" stroke-width="9" stroke-linejoin="round"/></svg><b>${t}</b>`;
  w.classList.remove('pop'); void w.offsetWidth; w.classList.add('pop'); if (n >= 3) avFx('feest', $('.av-spel'), 30 + n * 8); if (n >= 5) { const x = $('.av'); x.classList.remove('beef'); void x.offsetWidth; x.classList.add('beef'); }
}

/* ---------- 5. stap 5: zelf (past zich live aan) ---------- */
/** Vingerafdruk van een vraag, zodat dezelfde som niet twee keer in een rondje komt. */
const avSig = q => [avVoor(q.t), avVoor(q.voor || ''), (q.vis || '').length, JSON.stringify(q.k === 'kies' ? (q.op || []).map(o => avVoor(o.h)).sort() : q.k === 'doe' ? [q.br, q.o && q.o.items && q.o.items.map(i => i.v)] : q.a)].join('|');
const avSterRij = (n = 6) => `<div class="av-sterrij">${Array.from({ length: n }, () => `<i>${STARICO(false)}</i>`).join('')}</div>`;
async function avZelf(a, h, o = {}) {
  const st = avSt(h.id), doel = o.doel || 6; let vol = 0, niv = o.niv || 1, goedRij = 0, n = 0, eersteGoed = 0; const max = o.max || 12, her = [], vorigeT = [];
  const meter = () => { let m = $('.av-meter'); if (!m) { m = document.createElement('div'); m.className = 'av-meter'; $('.av').appendChild(m); } m.innerHTML = Array.from({ length: doel }, (_, i) => `<i class="${i < vol ? 'aan' : ''}">${STARICO(i < vol)}</i>`).join(''); m.setAttribute('aria-label', `${vol} van ${doel} sterren`); };
  meter();
  while (vol < doel && n < max) {
    let q; if (her.length && her[0].op <= n) q = h.gen(her.shift().niv); else { q = h.gen(niv); for (let i = 0; i < 12 && vorigeT.includes(avSig(q)); i++) q = h.gen(niv); }
    vorigeT.push(avSig(q)); const r = await a.vraag(q); n++;
    if (r.eerste) { eersteGoed++; goedRij++; const plus = niv >= 3 && r.ms < 15000 ? 2 : 1; vol = Math.min(doel, vol + plus); meter(); if (plus === 2) toast('⚡ Moeilijk én snel: dubbele ster!'); if (goedRij >= 2 && niv < 4) { niv++; goedRij = 0; if (niv === 3) toast('🚀 Oké, jij kan dit. Nu wordt het echt spannend!'); } }
    else { goedRij = 0; if (r.ok) { vol = Math.min(doel, vol + 1); meter(); } else { niv = Math.max(1, niv - 1); her.push({ niv, op: n + 1 }); } if (r.pog >= 2) niv = Math.max(1, niv - 1); }
  }
  const m = $('.av-meter'); if (m) m.remove(); st.niv = niv; return { n, eersteGoed, acc: n ? eersteGoed / n : 0 };
}

/* ---------- 6. stap 6: leg het uit aan Sok ---------- */
/* { f: wat Sok denkt, vis, kies: [[tekst, goed?, wat Sok dan zegt]], } of { f, vis, zin: 'Het [] getal ...', stukjes: [goede volgorde], extra: [verkeerde], ja: slotzin } */
async function avLeg(a, h) {
  D.av.glad = 0; a.decor('nacht'); const l = h.leguit();
  a.figuren(['sok', 'zeker']);
  await a.zeg('sok', 'zeker', kies(['Hoi! Ik ben Sok. Ik heb jaren in een schooltas gewoond. Dus ik weet <b>alles</b>.', 'Daar ben ik weer! Sok! Ik weet het <b>zeker</b>. Dat zeg ik altijd.', 'Psst. Sok hier. Ik ga jou iets leren. Let op, want ik ben <b>heel</b> slim.']));
  for (let i = 0; i < l.length; i++) {
    const u = l[i]; a.toon(`<div class="av-sok">${avFig('sok', 'zeker')}${u.vis ? `<div class="av-frvis">${u.vis}</div>` : ''}</div>`);
    await a.zeg('sok', 'zeker', u.f);
    if (u.kies) {
      const op = shuffle(u.kies.map((x, k) => ({ x, k }))); let klaar = false;
      while (!klaar) { const i2 = await avLegKies(a, u, op); const x = op[i2].x; if (x[1]) { klaar = true; AVG.goed(3); avFx('vonk', $('.av-sok'), 20); D.av.glad = Math.min(3, i + 1); await a.zeg('sok', 'snap', x[2]); } else { op[i2].weg = 1; AVG.boing(); await a.zeg('sok', 'war', x[2]); } }
    } else if (u.zin) { await avLegZin(a, u); D.av.glad = Math.min(3, i + 1); await a.zeg('sok', 'snap', u.ja, { geluid: 'tover' }); }
  }
  D.av.glad = 3; a.figuren(['sok', 'blij']); AVG.feest(); avFx('feest');
  await a.zeg('sok', 'blij', kies(['Er is een gat in mij <b>dichtgegroeid</b>! Voel maar! Dank je wel, juf of meester Jij!', 'Dus zó zit het! Mag ik dit aan mijn moeder vertellen? Zij is een maillot.', 'Ik weet het zeker! En deze keer klopt het <b>echt</b>!'])); D.av.glad = 0;
  D.av.sok = (D.av.sok || 0) + 1; save();
}
function avLegKies(a, u, op) {
  a.reageer('zap', 'denk', u.v || 'Oei. Leg jij het Sok uit? Wat zeg je tegen hem?'); const kn = $('#avknop');
  return new Promise(res => { kn.innerHTML = `<div class="av-uitleg">${op.map((o, i) => `<button class="av-op tekst ${o.weg ? 'weg' : ''}" ${o.weg ? 'disabled' : ''} data-i="${i}">${o.x[0]}</button>`).join('')}</div>`; stagger($$('.av-op', kn), 'inUp', 60); $$('.av-op', kn).forEach(b => b.onclick = () => { kn.innerHTML = ''; res(+b.dataset.i); }); });
}
function avLegZin(a, u) {
  const kn = $('#avknop'), n = u.stukjes.length; let gelegd = [], slot = false, keer = 0;      // slot: Sok leest de zin, dan even niet tikken
  a.reageer('zap', 'idee', 'Maak de uitleg af voor Sok. Tik de woorden op de goede plek.');
  return new Promise(res => {
    const bank = shuffle([...u.stukjes, ...(u.extra || [])]);
    const lok = w => keer >= 3 && !u.stukjes.includes(w), tip = i => keer >= 4 && !gelegd.includes(i) && bank[i] === u.stukjes[gelegd.length];
    const teken = () => {
      let k = 0; kn.innerHTML = `<div class="av-zin">${u.zin.replace(/\[\]/g, () => { const i = k++; return `<button class="av-gat ${gelegd[i] != null ? 'vol' : i === gelegd.length ? 'nu' : ''}" data-g="${i}">${gelegd[i] != null ? bank[gelegd[i]] : '…'}</button>`; })}</div><div class="av-bank">${bank.map((w, i) => `<button class="av-tegel ${gelegd.includes(i) || lok(w) ? 'weg' : ''} ${tip(i) ? 'tip' : ''}" data-b="${i}" ${lok(w) ? 'disabled' : ''}>${w}</button>`).join('')}</div>`;
      $$('.av-tegel', kn).forEach(b => b.onclick = () => { if (slot || gelegd.length >= n) return; gelegd.push(+b.dataset.b); AVG.leg(); teken(); if (gelegd.length === n) { slot = true; setTimeout(kijk, 350); } });
      $$('.av-gat', kn).forEach(b => b.onclick = () => { const i = +b.dataset.g; if (slot || gelegd[i] == null) return; gelegd = gelegd.slice(0, i); AVG.plop(); teken(); });
    };
    const kijk = () => { if (!a.leeft()) return; const mis = gelegd.findIndex((g, i) => bank[g] !== u.stukjes[i]); if (mis < 0) { AVG.goed(2); avFx('vonk', kn, 18); setTimeout(() => { kn.innerHTML = ''; res(); }, 700); return; } AVG.boing(); shake($('.av-zin', kn)); const W = `"<b>${bank[gelegd[mis]]}</b>"`; keer++; a.reageer(...(keer === 1 ? ['sok', 'war', `${W}? Nu snap ik er nog minder van. Mijn gaten krijgen gaten!`] : keer === 2 ? ['zap', 'denk', `Lees de zin eens <b>hardop</b>, van voor naar achter. Past ${W} daar echt?`] : keer === 3 ? ['zap', 'idee', 'Ik help even. De woorden die er <b>niet</b> bij horen, haal ik weg.'] : ['zap', 'hart', kies(['Zie je het woord dat <b>gloeit</b>? Dat is de volgende. Samen leggen we het Sok uit!', 'Volg het <b>gloeiende</b> woord. En lees de zin daarna nog één keer hardop.'])])); gelegd = gelegd.slice(0, mis); setTimeout(() => { slot = false; if (a.leeft()) teken(); }, 500); };
    teken();
  });
}

/* ---------- 7. het hele hoofdstuk ---------- */
function avStart(hid, stap) {
  const h = AVH[hid]; if (!h) return; const st = avSt(hid); AVR.key = h.key; AVR.h = h; AVR.kop = ''; AVR.terug = null; AVR.stap = stap != null ? stap : st.klaar ? 0 : Math.min(5, st.s); AVR.reeks = 0; AVR.sterren = 0; AVR.w = null; AVR.warRest = null;
  D.av.laatst = h.key; stopSpeech(); avToneel(); avLoop();
}
async function avLoop() {
  const run = ++AVR.run, h = AVR.h, a = avApi(run), st = avSt(h.id); a.key = h.key; a.hid = h.id;
  const doe = [() => h.verhaal(a), () => h.ontdek(a), () => h.kijk(a), () => h.samen(a), async () => { a.decor(h.decor || 'werk'); if (h.zelfIn) await h.zelfIn(a); else await a.zeg('zap', 'lach', kies(['Nu jij! Ik begin makkelijk. Vul alle sterren.', 'Jouw beurt! Zes sterren wachten op je.']), { toon: avSterRij() }); AVR.uitslag = await avZelf(a, h); }, () => avLeg(a, h)];
  for (; AVR.stap < 6; AVR.stap++) { avBalk(); $('#avknop').innerHTML = ''; $('#avspel').innerHTML = ''; a.decor(h.decor || 'werk'); if (!st.klaar) st.s = AVR.stap; save(); await doe[AVR.stap](); if (!a.leeft()) return; if (AVR.stap === 3 && typeof woTussen === 'function') { await woTussen(a, h); if (!a.leeft()) return; } }
  avBalk(); a.decor(h.decor || 'werk'); if (h.slot) await h.slot(a); avKlaar(h, a, AVR.uitslag);
}
/** Hoofdstuk klaar: sterren, een nieuw stukje wereld en de afspraak om terug te komen. */
function avKlaar(h, a, u) {
  const st = avSt(h.id), nieuw = !st.klaar, acc = u ? u.acc : 1; const ster = acc >= .85 ? 3 : acc >= .6 ? 2 : 1;
  st.klaar = 1; st.s = 6; st.n++; st.at = Date.now(); st.ster = Math.max(st.ster || 0, ster); AVR.uitslag = null;
  D.av.terug[h.id] = { b: 0, due: addDays(AVTERUG[0]) }; const winst = (AVR.sterren || 0) + (nieuw ? 10 : 4); addStars(winst); D.counters.quizzes++; save(); checkBadges();
  const nx = avVolgende(h.key), vak = h.key.split('/')[0]; AVG.feest(); avFx('feest', null, 120);
  $('#avspel').innerHTML = `<div class="av-klaar"><div class="av-lint">${nieuw ? 'Nieuw hoofdstuk gekraakt!' : 'Weer gelukt!'}</div><h2>${esc(h.titel)}</h2><div class="bigstars">${[1, 2, 3].map(i => `<span class="${i <= ster ? 'on' : ''}">${STARICO(i <= ster)}</span>`).join('')}</div>
    <p class="av-kan">✓ ${h.kan}</p>${nieuw && h.prijs ? `<p class="av-prijs">${typeof wereldDing === 'function' ? wereldDing(h.prijs) : '🎁'}<span><b>${esc(h.prijsnaam || 'Iets nieuws')}</b><br>staat nu in jouw wereld!</span></p>` : ''}<p class="av-winst">+${winst} ⭐</p></div>`;
  move($('.av-klaar'), 'pop'); $$('.bigstars .on').forEach((s, i) => move(s, 'starIn', { delay: 250 + i * 240 }));
  $('#avknop').innerHTML = `<div class="av-kort"><button class="btn" id="avwereld">🗺️ Bekijk mijn wereld</button>${nx ? `<button class="btn ghost" id="avnx">Volgende: ${esc(nx.titel)}</button>` : ''}</div>`;
  $('#avwereld').onclick = () => { AVG.tik(); AVR.nieuw = nieuw ? h.id : null; avUit(); if (typeof openWereld === 'function') openWereld(vak); else openAvontuur(h.key); }; if ($('#avnx')) $('#avnx').onclick = () => { AVG.tik(); avStart(nx.id); };
  a.reageer('zap', 'lach', nieuw ? 'Dit kun jij nu! Morgen vraag ik er nog eens naar, dan <b>blijft</b> het in je hoofd plakken.' : 'Zo blijft het lekker vast in je hoofd zitten!');
}
function avUit() { AVR.run++; AVR.wacht = null; AVR.typ = null; AVR.druk = null; clearInterval(AVR.typT); stopSpeech(); document.body.classList.remove('in-av'); const c = $('#avfx'); if (c) { AVFX.d = []; } $('#avontuur').innerHTML = ''; }
function avStopVraag() {
  AVG.tik(); if ($('.av-klaar')) { const k = AVR.key; avUit(); return k ? openAvontuur(k) : openMap(); }
  modal(`<div class="m-ico">${mekSVG('zwaai')}</div><h2>Even stoppen?</h2><p>Ik leg een ezelsoor in het boek. Je kunt hier straks zo verder.</p>`, [{ label: 'Doorspelen', cls: 'primary' }, { label: 'Stoppen', cls: 'ghost', fn: () => { const k = AVR.key, w = AVR.terug || AVR.baas; if (AVR.sterren) { addStars(AVR.sterren); AVR.sterren = 0; save(); } AVR.baas = null; avUit(); w ? openMap() : openAvontuur(k); } }]);
}

/** "Dit kan ik al!": vier pittige vragen. Goed? Dan is het hoofdstuk meteen klaar. */
async function avSnel(hid) {
  const h = AVH[hid]; AVR.key = h.key; AVR.h = h; AVR.stap = 4; AVR.kop = '⚡ Bliksemproef'; AVR.terug = null; AVR.reeks = 0; AVR.sterren = 0; AVR.w = null; avToneel(); avBalk();
  const run = ++AVR.run, a = avApi(run); a.key = h.key; a.hid = h.id; a.decor(h.decor || 'werk');
  await a.zeg('blik', 'trots', 'Bliksemproef! Vier pittige vragen. Drie keer meteen goed? Dan mag je dit hoofdstuk <b>overslaan</b>.', { geluid: 'trom' });
  let g = 0; for (let i = 0; i < 4; i++) { AVR.kop = `⚡ ${i + 1} van 4`; avBalk(); const r = await a.vraag(h.gen(i < 1 ? 2 : i < 3 ? 3 : 4)); if (r.eerste) g++; }
  if (g >= 3) { AVR.kop = ''; AVR.stap = 6; avBalk(); await a.zeg('blik', 'wow', `${g} van de 4! Jij hoeft dit niet meer te leren. Jij kan dit al. Ik ben <b>niet</b> jaloers. Echt niet.`, { geluid: 'feest', fx: 'feest' }); return avKlaar(h, a, { acc: g / 4 }); }
  await a.zeg('blik', 'hart', 'Dapper geprobeerd! Er zit nog een geheimpje in. Dat laten we je zien in het verhaal. Zin in?'); avStart(hid, 0);
}

/** Een los toneelstukje (verhaal, baas): eigen kop, daarna naar huis. */
async function avScene(kop, fn, na) {
  AVR.key = null; AVR.h = null; AVR.terug = null; AVR.baas = 1; AVR.stap = 0; AVR.kop = kop; AVR.reeks = 0; AVR.sterren = 0; AVR.w = null; AVR.warRest = null; stopSpeech(); avToneel(); avBalk();
  const run = ++AVR.run, a = avApi(run); await fn(a); if (!a.leeft()) return; AVR.kop = ''; AVR.baas = null; avUit(); (na || openMap)();
}

/* ---------- 8. stap 7: het komt terug ---------- */
async function avTerugStart() {
  const ids = shuffle(avTerugNu()).slice(0, 3); if (!ids.length) return; AVR.key = AVH[ids[0]].key; AVR.h = AVH[ids[0]]; AVR.terug = ids; AVR.stap = 4; AVR.reeks = 0; AVR.sterren = 0; AVR.w = null; AVR.kop = '🔁 Help Sok herinneren'; avToneel(); avBalk();
  const run = ++AVR.run, a = avApi(run); a.decor('nacht'); a.figuren(['sok', 'schrik']);
  await a.zeg('sok', 'schrik', kies(['Help! Ik heb vannacht aan de waslijn gehangen en nu ben ik weer <b>dingen vergeten</b>!', 'Oeps! Er zit een nieuw gat in mij. Daar is een stuk kennis uit gevallen!', 'Ik zat in de wasmachine. Nu is mijn hoofd schoon. Helemaal <b>leeg</b>. Help je mij herinneren?']), { geluid: 'boing' });
  for (const id of ids) {
    const h = AVH[id], r = D.av.terug[id]; a.key = h.key; a.hid = id; a.decor(h.decor || 'werk'); await a.zeg('sok', 'denk', `Hoe zat het ook alweer met… <b>${esc(h.titel)}</b>?`, { toon: '' }); let g = 0;
    for (let i = 0; i < 2; i++) { const x = await a.vraag(h.gen(Math.min(4, (avSt(id).niv || 2) + (i ? 0 : -1)) || 1)); if (x.eerste) g++; }
    r.b = g === 2 ? Math.min(AVTERUG.length - 1, r.b + 1) : g === 1 ? r.b : 0; r.due = addDays(AVTERUG[r.b]); save();
    await a.zeg('sok', g ? 'snap' : 'blij', g === 2 ? 'O jaaa! Nu zit het er weer in. Vastgeplakt!' : g === 1 ? 'Ik herinner het me weer! Bijna helemaal.' : 'Fijn dat we het samen nog eens deden. Morgen kijken we weer even.');
  }
  addStars((AVR.sterren || 0) + 5); AVR.terug = null; save(); AVG.feest(); avFx('feest'); a.figuren(['sok', 'blij']); await a.zeg('sok', 'blij', `Mijn hoofd is weer vol! Hier: <b>${(AVR.sterren || 0) + 5} sterren</b>. Tot gauw!`); AVR.kop = ''; avUit(); openMap();
}

/* ---------- 9. het hoofdstukkenboek van een onderwerp ---------- */
function openAvontuur(key) {
  const d = AVON[key], tp = TOPIC[key], el = $('#avboek'); if (!d) return openLeren(key, 'class'); const s = SUBJECT[tp.subject]; L.subject = tp.subject; const nu = avVolgende(key), klaar = d.h.filter(h => avKlaarH(h.id)).length;
  el.innerHTML = backbar(`${d.ico || tp.ico} ${esc(d.titel)}`) + `<div class="wrap narrow avb" style="--sc:${s.color};--sl:${s.light};--sd:${s.dark}">
    <div class="avb-kop">${avFig(d.gids || 'zap', 'blij')}<div class="bubble big"><b>${d.intro}</b><div class="avb-balk" role="img" aria-label="${klaar} van ${d.h.length} klaar"><i style="width:${klaar / d.h.length * 100}%"></i></div><small>${klaar} van ${d.h.length} hoofdstukken klaar</small></div></div>
    <div class="avb-lijst">${d.h.map((h, i) => { const st = D.av.h[h.id] || {}, is = nu === h; return `<div class="avb-h ${st.klaar ? 'klaar' : ''} ${is ? 'nu' : ''}"><div class="avb-n">${st.klaar ? '✓' : h.ico || i + 1}</div><div class="avb-t"><small>Hoofdstuk ${i + 1}</small><b>${esc(h.titel)}</b><span>${h.kan}</span>${st.klaar ? `<span class="tstars">${[1, 2, 3].map(k => STARICO(k <= st.ster)).join('')}</span>` : ''}</div>
      <div class="avb-k"><button class="btn ${is ? '' : 'ghost'}" data-av="${h.id}">${st.klaar ? '↻ Nog eens' : st.s ? '▶ Verder' : is ? '▶ Start' : 'Start'}</button>${!st.klaar ? `<button class="avb-snel" data-snel="${h.id}">⚡ Dit kan ik al</button>` : ''}</div></div>`; }).join('')}</div>
    <div class="avb-extra"><button class="btn ghost" id="avoef">✨ Extra oefenen</button>${LES[key] ? '<button class="btn ghost" id="avles">📚 Alle lessen en tips</button>' : ''}</div></div>`;
  bindCommon(el); $$('[data-av]', el).forEach(b => b.onclick = () => { AVG.tik(); avStart(b.dataset.av); }); $$('[data-snel]', el).forEach(b => b.onclick = () => { AVG.tik(); avSnel(b.dataset.snel); });
  $('#avoef').onclick = () => { AVG.tik(); openSetup(key); }; if ($('#avles')) $('#avles').onclick = () => { AVG.tik(); openLeerschool(key); };
  show('avboek'); stagger($$('.avb-h', el), 'inUp', 50, 80); const n = $('.avb-h.nu', el); if (n && klaar > 2) setTimeout(() => n.scrollIntoView({ block: 'center', behavior: 'smooth' }), 200);
}
PARENT.avboek = 'class';
