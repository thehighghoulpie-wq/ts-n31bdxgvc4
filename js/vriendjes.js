'use strict';
/* =====================================================================
   De ploeg doet overal mee
   Elk figuur kan van stemming wisselen (figEven in cast.js). Zo leven ze mee:
   - quiz: de leraar van het vak staat naast je. Goed? Dan gaat die helemaal los.
     Fout? Dan is er troost, en daarna uitleg. Nooit uitlachen, nooit teleurgesteld.
     (Zap bij de Toverdrank, Ridder Blik bij een Uitdaging)
   - uitslag: Zap viert mee, of de leraar troost en moedigt aan
   - kaart: Mek staat op de brug en vertelt grapjes
   - Mijn Eiland: de hele ploeg kun je neerzetten
   Bij "minder beweging" wisselen de gezichten nog wel, maar springt er niemand.
   ===================================================================== */

const CAST_SUBJ = { rekenen: 'knal', taal: 'slijm', papiamentu: 'koko' };
// wat de rest van de app vraagt -> [stemming, hoe lang, en dan], beweging
const CAST_STAND = { cheer: ['feral', 1500, 'trots'], lach: ['feral', 1500, 'lach'], blij: ['lach', 1300], oeps: ['troost', 2600, 'wijs'], denk: ['denk', 2600], wow: ['wow', 1500], slaap: ['slaap', 4000], hart: ['hart', 2200] };

function castReact(box, mood) {
  const img = box && $('.cast-img', box); if (!img) return;
  const [st, ms, dan] = CAST_STAND[mood] || [mood, 1700];
  const n = figZet(img, st); clearTimeout(box._fig);
  box._fig = setTimeout(() => {
    const x = $('.cast-img', box); if (!x || !x.isConnected || x.dataset.stand !== st) return;
    const y = figZet(x, dan || 'blij'); if (dan) box._fig = setTimeout(() => { if (y.isConnected && y.dataset.stand === dan) figZet(y, 'blij'); }, 1500);
  }, ms);
  if (st === 'troost') move(n, 'think'); else if (st !== 'feral') move(n, 'pop');
}
// overal waar Mek een bui kreeg: staat daar iemand van de ploeg, dan reageert die
{ const _pr = mekReact; mekReact = (box, mood, how) => { if (box && $('.cast-img', box)) return castReact(box, mood); return _pr(box, mood, how); }; }

/* ---------- quiz ---------- */
const castForQuiz = () => S.challenge ? 'blik' : S.potion || !S.subject ? 'zap' : CAST_SUBJ[S.subject] || 'zap';
function castQuizSwap() {
  const b = $('#qmek'); if (!b) return;
  const id = castForQuiz();
  if (b.dataset.cast !== id || !$('.cast-img', b)) { b.innerHTML = castImg(id, 'qcast cast-idle'); b.dataset.cast = id; }
}
{ const _rq = renderQuestion; renderQuestion = () => { _rq(); castQuizSwap(); if (S.i === 1) qRoep('hoi'); else if (Math.random() < .35) qRoep('weet'); }; }
/** De leraar op het podium roept iets terug. Bij een fout: altijd lief, nooit lachen om het kind. */
function qRoep(soort) {
  const b = $('#qroep'), set = QROEP[castForQuiz()]; if (!b || !set) return;
  let z; do z = kies(set[soort]); while (set[soort].length > 1 && z === qRoep.vorig); qRoep.vorig = z;
  b.textContent = z; b.classList.add('aan'); move(b, 'pop');
  const f = $('#qmek .fig'); if (f) { f.classList.add('talk'); setTimeout(() => $$('#qmek .fig').forEach(x => x.classList.remove('talk')), Math.min(2600, 500 + z.length * 38)); }
}
{ const _fb = feedback; feedback = (ok, g, ci) => { _fb(ok, g, ci); qRoep(ok ? 'goed' : 'fout'); }; }

/* ---------- uitslag ---------- */
{
  const _rr = renderResults;
  renderResults = r => {
    _rr(r);
    const el = $('#results'), p = $('.mekline .mek', el); if (!p) return;
    const line0 = $('.mekline', el);
    if (r.stars === 3) { setTimeout(() => mekReact(line0, 'feral'), 600); return; }   // drie sterren: Mek zelf komt juichen
    const id = castForQuiz();
    p.outerHTML = castImg(id, 'tiny cast-idle');
    const line = $('.mekline', el);
    setTimeout(() => castReact(line, r.stars >= 2 ? 'cheer' : 'oeps'), 600);
  };
}

/* ---------- Mijn Eiland: de ploeg neerzetten ---------- */
CAST2.forEach(c => { const it = { id: c.id, cat: 'vrienden', zone: 'land', name: c.kort, cast: c.id, act: 'hop' }; EI_ITEMS.push(it); EI_BY[c.id] = it; });
{ const _ea = eiArt; eiArt = (it, cell) => it.cast ? `<span class="ei-av">${castImg(it.cast, 'ei-cast')}</span>` : _ea(it, cell); }
