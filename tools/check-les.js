// Leerschool content check. Run: node tools/check-les.js [js/les-getallen.js ...]
// Loads the app's topic files in a sandbox (DOM is stubbed), then the content files,
// and checks the structure, word limits, references, and that GEN items produce questions.
'use strict';
const fs = require('fs'), path = require('path'), vm = require('vm');
const ROOT = path.join(__dirname, '..');

// permissive stub: any property is a function that returns another stub
function stub() {
  const f = function () { return stub(); };
  return new Proxy(f, {
    get: (t, k) => k === Symbol.toPrimitive ? () => '' : k === 'length' ? 0 : k === Symbol.iterator ? function* () {} : k === 'then' ? undefined : stub(),
    set: () => true, apply: () => stub(), construct: () => stub()
  });
}
const sandbox = { console, Math, Date, JSON, setTimeout: () => 0, clearTimeout() {}, setInterval: () => 0, clearInterval() {},
  requestAnimationFrame: () => 0, localStorage: { getItem: () => null, setItem() {}, removeItem() {} }, navigator: stub(), location: { protocol: 'file:' },
  matchMedia: () => ({ matches: false, addEventListener() {} }), MutationObserver: function () { return { observe() {} }; }, Event: function () {}, Audio: stub(), Image: stub(),
  indexedDB: undefined, speechSynthesis: undefined, performance: { now: () => 0 }, getComputedStyle: () => stub() };
sandbox.document = stub(); sandbox.window = sandbox; sandbox.self = sandbox; sandbox.history = stub();
sandbox.addEventListener = () => {}; sandbox.removeEventListener = () => {}; sandbox.scrollTo = () => {}; sandbox.innerWidth = 1024; sandbox.innerHeight = 768;
vm.createContext(sandbox);

const html = fs.readFileSync(path.join(ROOT, 'index.html'), 'utf8');
const order = [...html.matchAll(/<script src="([^"]+)"/g)].map(m => m[1]).filter(s => !/sw-register|js\/start|animatie|duel|av-baas|ouder/.test(s));
const extra = process.argv.slice(2);
const content = extra.length ? extra : fs.readdirSync(path.join(ROOT, 'js')).filter(f => /^les-.*\.js$/.test(f) || f === 'verbindingen.js').map(f => 'js/' + f);
// a minimal registerLes if the engine is not loaded yet
const pre = `var LES = typeof LES !== 'undefined' ? LES : {}; if (typeof registerLes === 'undefined') { var registerLes = function (k, d) { LES[k] = d; return d; }; }
var VERBINDINGEN = typeof VERBINDINGEN !== 'undefined' ? VERBINDINGEN : {}; if (typeof registerVerbinding === 'undefined') { var registerVerbinding = function (id, d) { d.id = id; VERBINDINGEN[id] = d; return d; }; }`;
let loadErr = 0;
function load(f) {
  const p = path.join(ROOT, f);
  if (!fs.existsSync(p)) return;
  try { vm.runInContext(fs.readFileSync(p, 'utf8'), sandbox, { filename: f }); }
  catch (e) { loadErr++; console.log(`LOAD ERROR ${f}: ${e.message}`); }
}
vm.runInContext(pre, sandbox);   // stand-ins for registerLes/registerVerbinding (the engine itself needs a real DOM)
for (const f of order) if (!content.includes(f) && f !== 'js/trucs.js' && !/leerschool/.test(f) && !/les-|verbindingen/.test(f)) load(f);
load('js/trucs.js');
if (!content.includes('js/verbindingen.js')) load('js/verbindingen.js');
for (const f of content) load(f);

const S = sandbox, TOPIC = vm.runInContext('TOPIC', S), LES = vm.runInContext('LES', S), TRUC = vm.runInContext('typeof TRUC!=="undefined"?TRUC:{}', S);
const VB = vm.runInContext('VERBINDINGEN', S);
const MODELS = ['brug', 'thermo', 'strook', 'taart', 'blokken', 'plaats', 'tabel', 'klok', 'geld', 'grafiek', 'woord', 'zin', 'kaart', 'tekst'];
const words = s => String(s || '').replace(/<[^>]*>/g, ' ').trim().split(/\s+/).filter(Boolean).length;
let errs = 0, warns = 0, nLes = 0, nQ = 0;
const E = (k, m) => { errs++; console.log(`  ✗ ${k}: ${m}`); };
const W = (k, m) => { warns++; console.log(`  ! ${k}: ${m}`); };
const BAD = /\bfout!|\bdom\b|stom|oorlog|wapen/i;

function checkQ(where, q, lezen) {
  if (!q) return E(where, 'empty item');
  if (q.gen) {
    if (!TOPIC[q.gen]) return E(where, `gen '${q.gen}' is not a topic`);
    try { const g = TOPIC[q.gen].gen(q.diff || 'medium'); if (!g || !g.kind) E(where, `gen '${q.gen}' gave no question`); } catch (e) { E(where, `gen '${q.gen}' threw ${e.message}`); }
    nQ++; return;
  }
  nQ++;
  if (!q.kind) return E(where, 'question without kind');
  if (!q.text) E(where, 'question without text');
  if (!lezen && words(q.text) > 40) W(where, `text ${words(q.text)} words (max 40)`);
  if (q.kind === 'choice') {
    if (!Array.isArray(q.choices) || q.choices.length < 2) E(where, 'choice needs ≥2 choices');
    else if (!(q.answer >= 0 && q.answer < q.choices.length)) E(where, 'choice answer index out of range');
    else if (new Set(q.choices.map(String)).size !== q.choices.length) E(where, 'duplicate choices');
  } else if (q.kind === 'num') {
    if (typeof q.answer !== 'number' || !isFinite(q.answer)) E(where, 'num answer must be a number');
  }
  if (!q.hint) W(where, 'no hint');
  if (!q.explain) W(where, 'no explain');
  if (q.trick && !TRUC[q.trick]) E(where, `unknown trick ${q.trick}`);
  if (BAD.test(strip(q.text) + ' ' + (q.hint || '') + ' ' + (q.explain || ''))) E(where, 'unkind or unsafe wording');
  if (q.beeld) checkScene(where + '.beeld', q.beeld, true);
}
const strip = s => String(s || '').replace(/<[^>]*>/g, '');
function checkScene(where, sc, noSay) {
  if (!MODELS.includes(sc.model)) E(where, `unknown model '${sc.model}'`);
  if (!sc.st || typeof sc.st !== 'object') E(where, 'scene without st');
  if (!noSay) { if (!sc.say) E(where, 'scene without say'); else if (words(sc.say) > 14) W(where, `say ${words(sc.say)} words (max 14)`); }
  if (sc.jouw && !(sc.jouw.opties && sc.jouw.goed >= 0 && sc.jouw.goed < sc.jouw.opties.length)) E(where, 'jouw needs opties + goed index');
}
// A "jouw" question must not be answered by what the child sees BEFORE answering (the previous scene's picture/caption).
function checkLeak(where, sc, prev) {
  if (!sc.jouw || !sc.jouw.opties) return;
  if (!prev) return W(where, 'jouw question on the first scene (nothing to show before the answer)');
  const ans = String(sc.jouw.opties[sc.jouw.goed]).replace(/^[€\s]+/, '').replace(/\s*(cm|mm|dm|km|kg|ml|dl|g|m|l|uur|min|ct|cent|graden?|euro)\b.*$/i, '').trim();
  if (ans.length < 2) return;
  const seen = (prev.say || '') + ' ' + JSON.stringify(prev.st || {});
  const esc = ans.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
  if (new RegExp('(^|[^0-9,.])' + esc + '([^0-9]|$)').test(seen)) W(where, `answer "${sc.jouw.opties[sc.jouw.goed]}" already visible in the previous scene` + (process.env.LEAKV ? ` | Q: ${sc.jouw.vraag} | prev: ${prev.say}` : ''));
}
const list = x => Array.isArray(x) ? x : x ? [x] : [];

for (const [key, d] of Object.entries(LES)) {
  console.log(`${key}`);
  if (!TOPIC[key]) E(key, 'not a registered topic');
  const lezen = /lezen/.test(key);
  const a = d.aanpak;
  if (!a || !a.naam || !Array.isArray(a.stappen) || a.stappen.length < 2 || a.stappen.length > 5) E(key, 'aanpak needs naam + 2–5 stappen');
  else { a.stappen.forEach((s, i) => words(s) > 6 && W(key, `aanpak stap ${i + 1} has ${words(s)} words (max 6)`)); if (!a.ezel) W(key, 'aanpak without ezel'); if (!a.voorbeeld) W(key, 'aanpak without voorbeeld'); }
  const ls = d.lessen || [];
  if (ls.length < 3) W(key, `only ${ls.length} lessons (aim 3–8)`);
  const ids = new Set();
  ls.forEach((l, i) => {
    nLes++; const w = `${key} les${i + 1}`;
    if (!l.id || ids.has(l.id)) E(w, 'missing or duplicate id'); ids.add(l.id);
    if (!l.titel) E(w, 'no titel'); if (!l.doel) E(w, 'no doel'); else if (words(l.doel) > 12) W(w, `doel ${words(l.doel)} words`);
    list(l.warm).forEach((q, j) => checkQ(`${w}.warm${j}`, q, lezen));
    if (!Array.isArray(l.film) || l.film.length < 2) E(w, 'film needs ≥2 scenes'); else { l.film.forEach((s, j) => { checkScene(`${w}.film${j}`, s); checkLeak(`${w}.film${j}`, s, l.film[j - 1]); }); if (l.film.filter(s => s.jouw).length > 2) W(w, 'more than 2 jouw pauses'); }
    const sm = list(l.samen); if (sm.length < 2) E(w, 'samen needs ≥2 items'); sm.forEach((s, j) => { if (s.stap && words(s.stap) > 12) W(`${w}.samen${j}`, 'stap too long'); checkQ(`${w}.samen${j}`, s.q || s, lezen); });
    const ck = list(l.check); if (ck.length < 3) E(w, 'check needs 3 items'); ck.forEach((q, j) => checkQ(`${w}.check${j}`, q, lezen));
    if (!l.extra) E(w, 'no extra uitleg'); else { list(l.extra.film).forEach((s, j) => checkScene(`${w}.extra.film${j}`, s)); list(l.extra.q).forEach((q, j) => checkQ(`${w}.extra${j}`, q, lezen)); }
    if (!l.zelf) E(w, 'no zelf'); else if (Array.isArray(l.zelf)) l.zelf.forEach((q, j) => checkQ(`${w}.zelf${j}`, q, lezen)); else checkQ(`${w}.zelf`, l.zelf, lezen);
    if (!l.mek || !l.mek.opties || !(l.mek.goed >= 0 && l.mek.goed < l.mek.opties.length)) E(w, 'mek needs vraag/opties/goed');
    list(l.trucs).forEach(t => TRUC[t] || E(w, `unknown trick ${t}`));
    if (l.verbinding && Object.keys(VB).length && !VB[l.verbinding]) W(w, `verbinding '${l.verbinding}' not (yet) in verbindingen.js`);
  });
  if (!d.proef) E(key, 'no proef'); else { list(d.proef.gen).forEach(g => TOPIC[g] || E(key, `proef gen '${g}' not a topic`)); list(d.proef.mix).forEach(g => TOPIC[g] || E(key, `proef mix '${g}' not a topic`)); list(d.proef.items).forEach((q, j) => checkQ(`${key}.proef${j}`, q, lezen)); }
}
for (const [id, v] of Object.entries(VB)) {
  if (!v.a || !v.b) E('verbinding ' + id, 'needs a and b topic keys');
  else { [v.a, v.b].forEach(k => TOPIC[k] || W('verbinding ' + id, `topic ${k} unknown`)); }
  if (!v.zin) E('verbinding ' + id, 'needs zin');
  if (!v.puzzel || !v.puzzel.opties || !(v.puzzel.goed >= 0)) E('verbinding ' + id, 'needs puzzel {vraag, opties, goed}');
  list(v.film).forEach((s, j) => checkScene(`verbinding ${id}.film${j}`, s));
}
console.log(`\n${Object.keys(LES).length} topics, ${nLes} lessons, ${nQ} items, ${Object.keys(VB).length} verbindingen — ${errs} errors, ${warns} warnings${loadErr ? `, ${loadErr} load errors` : ''}`);
process.exit(errs || loadErr ? 1 : 0);
