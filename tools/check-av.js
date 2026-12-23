// Controle van de avonturen. Draai: node tools/check-av.js [aantal] [hoofdstuk-id]
// Maakt per hoofdstuk en per niveau honderden vragen en rekent elk antwoord na, los van de code die de vraag maakte.
'use strict';
const fs = require('fs'), path = require('path'), vm = require('vm'), ROOT = path.join(__dirname, '..');
function stub() { const f = function () { return stub(); }; return new Proxy(f, { get: (t, k) => k === Symbol.toPrimitive ? () => '' : k === 'length' ? 0 : k === Symbol.iterator ? function* () { } : k === 'then' ? undefined : stub(), set: () => true, apply: () => stub(), construct: () => stub() }); }
const sb = { console, Math, Date, JSON, setTimeout: () => 0, clearTimeout() { }, setInterval: () => 0, clearInterval() { }, requestAnimationFrame: () => 0, localStorage: { getItem: () => null, setItem() { }, removeItem() { } }, navigator: stub(), location: { protocol: 'file:' }, matchMedia: () => ({ matches: false, addEventListener() { } }), MutationObserver: function () { return { observe() { } }; }, Event: function () { }, Audio: stub(), Image: stub(), indexedDB: undefined, speechSynthesis: undefined, performance: { now: () => 0 }, getComputedStyle: () => stub() };
sb.document = stub(); sb.window = sb; sb.self = sb; sb.history = stub(); sb.addEventListener = () => { }; sb.removeEventListener = () => { }; sb.scrollTo = () => { }; sb.innerWidth = 1024; sb.innerHeight = 768; vm.createContext(sb);
const html = fs.readFileSync(path.join(ROOT, 'index.html'), 'utf8');
for (const f of [...html.matchAll(/<script src="([^"]+)"/g)].map(m => m[1]).filter(s => !/sw-register|js\/start|animatie|duel|js\/leerschool|les-/.test(s))) try { vm.runInContext(fs.readFileSync(path.join(ROOT, f), 'utf8'), sb, { filename: f }); } catch (e) { if (/js\/av|avontuur/.test(f)) { console.log(`LAADFOUT ${f}: ${e.message}`); process.exitCode = 1; } }
const get = x => vm.runInContext(x, sb), AVON = get('AVON'), AVMIS = get('AVMIS'), voor = get('avVoor'), antw = get('avAntw');
const N = +process.argv[2] || 400, alleen = process.argv[3];
const br = h => [...String(h || '').matchAll(/<span class="avbr[^>]*><i[^>]*>(\d+)<\/i><i[^>]*>(\d+)<\/i>/g)].map(m => [+m[1], +m[2]]);
const geh = h => { const m = /class="brgem">(\d+)/.exec(h), b = br(h)[0]; return b ? (m ? +m[1] : 0) + b[0] / b[1] : null; };
const kaal = h => String(h).replace(/<svg[\s\S]*?<\/svg>/g, '').replace(/<span class="avbr[\s\S]*?<\/i><\/span>/g, ' ').replace(/<[^>]*>/g, ' ');
const getallen = h => (kaal(h).match(/\d+(?:[.,]\d+)*/g) || []).map(x => +x.replace(/\.(?=\d{3})/g, '').replace(',', '.'));
const telVis = v => ({ aan: (v.match(/class="av-stuk\s+aan"/g) || []).length + (v.match(/<i class="aan" data-i/g) || []).length, tot: (v.match(/class="av-stuk/g) || []).length + (v.match(/<i class="(?:aan)?" data-i/g) || []).length + (v.match(/stroke-dasharray="5 6"/g) || []).length, weg: (v.match(/stroke-dasharray="5 6"/g) || []).length });
const ok = (a, b) => Math.abs(a - b) < 1e-9, waarde = q => q.k === 'kies' ? geh((q.op.find(o => o.v === q.a) || {}).h) : Array.isArray(q.breuk) ? (q.breuk[0] == null ? q.a[0] / q.breuk[1] : q.breuk[0] / q.a[0]) : q.breuk ? q.a[0] / q.a[1] : q.a[0];
const doeOk = q => { const d = q.o.delen, tot = (q.o.tot - q.o.van) * d, r = []; for (let i = 0; i <= tot; i++) if (q.goed({ i }) === true) r.push(i); return r.length === 1 ? q.o.van + r[0] / d : NaN; };
/* per hoofdstuk: reken het antwoord na uit de tekst en het plaatje. true = klopt, null = niet na te rekenen */
const ikVorm = w => { let s = w.replace(/en$/, ''); if (/([^aeiou])\1$/.test(s)) return s.slice(0, -1); if (/(^|[^aeiou])[aeiou][^aeiouj]$/.test(s) && !/ij.$/.test(s)) s = s.slice(0, -1) + s.slice(-2, -1) + s.slice(-1); return s.replace(/v$/, 'f').replace(/z$/, 's'); };
const wW = q => Array.isArray(q.a) ? q.a[0] : q.a;
const dtNa = q => { const s = ikVorm(q.ww); if (s !== q.st) return false; const erna = /tl-gat.*(jij|je )/.test(q.vis || '') || /^(jij|je) /.test(q.na || ''), w = q.wie.toLowerCase(); let g; if (w === 'ik') g = s; else if (/^(wij|jullie|de kippen|mek en blik|twee draken|alle juffen)$/.test(w)) g = q.ww; else if (w === 'jij' && erna) g = s; else g = s.endsWith('t') ? s : s + 't'; return wW(q) === g; };
const meerv = b => /([aeiou])\1.$/.test(b) ? b.slice(0, -2) + b.slice(-1) + 'en' : b + b.slice(-1) + 'en';
/* woordenschat: zoek het antwoord op via de zichtbare tekst; er mag maar één woord bij passen */
const WOA = () => get('WOALLE'), wnaam = w => (w.d ? w.d + ' ' : '') + w.w, kz = s => String(s || '').replace(/<[^>]*>/g, '');
const woNa = q => { if (typeof q.a === 'string') q = { ...q, a: q.a.replace(/<\/?span>/g, '') }; const L = WOA(), W = q.wo, zoek = f => L.filter(f), een = (l, a) => l.length === 1 && a(l[0]) === q.a, vis = q.vis || '';
  if (q.op && q.op.some(o => o.v !== q.a && L.some(w => W.n.includes(w.w) && [w.w, wnaam(w), w.b].includes(o.v)))) return false;
  if (q.typ === 'plaat') return een(zoek(w => vis.includes(w.b) && vis.includes(w.e)), wnaam);
  if (q.typ === 'betek') return een(zoek(w => q.t.includes('<b>' + wnaam(w) + '</b>')), w => w.b);
  if (q.typ === 'gat') return een(zoek(w => [w.z, w.g].some(z => vis.includes(z.replace('~', '<span class="tl-gat"></span>')))), w => w.w);
  if (q.typ === 'sit') return een(zoek(w => vis.includes(w.s)), wnaam) && !kz(vis).toLowerCase().includes(W.w);
  if (q.typ === 'rel') return q.a === W.r[1] && !q.op.some(o => o.v === W.w);
  if (q.typ === 'zin') return [W.z, W.g].some(z => z.replace('~', '<b>' + W.w + '</b>') === q.a) && q.op.length === 3;
  if (q.typ === 'typ') return een(zoek(w => vis.includes(w.b)), w => w.w) && q.a.length <= 14 && !kz(q.t + q.vis).includes(W.w); return null; };
/* Papiamentu: antwoord opzoeken in de basislijst van js/papiamentu.js, los van js/av-pap.js; elk woord op een knop moet nagekeken zijn */
const PLIJST = () => Object.values(get('PAP')).flat(), PV = () => get('PAP_VERIFIED'), tag = h => [...String(h || '').matchAll(/<i class="pap">(.*?)<\/i>/g)].map(m => m[1]);
const PGET = { un: 1, dos: 2, tres: 3, kuater: 4, sinku: 5, seis: 6, shete: 7, ocho: 8, nuebe: 9, dies: 10, binti: 20, shen: 100, mil: 1000 }, pg = w => PGET[w] || (/^dies./.test(w) ? 10 + PGET[w.slice(4)] : NaN);
const PFAM = { 'de moeder van je mama': 'wela', 'de vader van je papa': 'welo', 'de zus van je papa': 'tanta', 'de zus van je mama': 'tanta', 'de broer van je mama': 'tio', 'de broer van je papa': 'tio', 'de zoon van je tante': 'primo', 'de dochter van je oom': 'prima', 'het andere kind van je papa en mama': 'ruman', 'de man van je oma': 'welo', 'de vrouw van je opa': 'wela' };
const pvOk = w => { const V = PV(), s = w.replace(/[!".,]/g, '').trim(); if (V.has(w) || V.has(s) || V.has(s + '?')) return true; let r = ' ' + s.replace(/\?/g, '') + ' '; for (const x of [...V].map(x => x.replace(/\?/g, '')).sort((a, b) => b.length - a.length)) r = r.split(' ' + x + ' ').join('  ').split(' ' + x.toLowerCase() + ' ').join('  '); return !r.replace(/\b(Zap|Sok|Mek|Koko|Wela)\b/g, '').trim(); };
const ppNa = q => { const alle = [q.t, q.vis, q.antw, ...(q.op || []).map(o => o.h), ...((q.o && q.o.items) || []).map(o => o.h)].flatMap(tag), W = q.wo, a = tag(q.a)[0] || q.a, nl = w => (PLIJST().find(x => x[0].replace(/[?!.]/g, '').toLowerCase() === w.replace(/[?!.]/g, '').toLowerCase()) || [])[1];
  const mis = alle.filter(w => !pvOk(w)); if (mis.length) { console.log('  niet nagekeken woord:', mis[0]); return false; }
  if (q.som) return eval(q.som) === q.a[0] && tag(q.t).slice(0, 2).every((w, i) => pg(w) === +q.som.split(/[+-]/)[i]); if (q.typ === 'som') return eval(q.psom) === pg(a) && q.psom.split(/[+-]/).map(Number).every((n, i) => pg(tag(q.t)[i]) === n); if (q.typ === 'rij') return pg(a) === W.g && q.rijtje.every((n, i) => n === q.rijtje[0] + i);
  if (q.typ === 'lees') return pg(tag(q.t)[0]) === q.a[0]; if (q.typ === 'bouw') return pg(a) === +kz(q.t).match(/\d+/)[0]; if (q.typ === 'uur') { const u = +kz(q.t).match(/\d+/)[0]; return a === (u < 12 ? 'Bon dia' : u < 18 ? 'Bon tardi' : 'Bon nochi'); }
  if (q.typ === 'fam') return PFAM[q.fam] === a; if (q.typ === 'klds') { const [d, k] = q.dk; return q.a.replace(/<[^>]*>/g, '') === d + ' ' + k && !!nl(d) && !!nl(k); }
  if (W && ['plaat', 'nl', 'typ', 'gat'].includes(q.typ)) { const n = W.g ? String(pg(W.w)) : nl(W.w); if (n === undefined) { console.log('  staat niet in PAP:', W.w); return null; } const eig = W.b.split(/[ (,]/)[0].toLowerCase(), ok1 = W.g ? n === W.b : n.toLowerCase().includes(eig) || W.b.toLowerCase().includes(n.toLowerCase()); if (!ok1) { console.log('  andere betekenis:', W.w, '|', W.b, '|', n); return false; } return (q.typ === 'nl' ? q.a === W.b : q.typ === 'typ' ? q.a[0] === W.w && q.a.every(x => x.length <= 14) : a === W.w); } return null; };
const NA = {
  pp1: ppNa, pp2: ppNa, pp3: ppNa, pp4: ppNa, pp5: ppNa, pp6: ppNa, pp7: ppNa, pp8: ppNa,
  wo1: woNa, wo2: woNa, wo3: woNa, wo4: woNa, wo5: woNa, wo6: woNa,
  dt1: dtNa, dt2: dtNa, dt3: q => q.ww ? dtNa(q) : null,
  du1: q => q.du && q.k === 'woord' ? wW(q) === meerv(q.du.b) : null, du2: q => q.du && q.k === 'woord' ? wW(q) === meerv(q.du.b) : null,
  zi2: q => { if (q.ding !== 'tikstuk') return null; const w = q.o.stukken, kaalz = x => x.replace(/<[^>]*>/g, '').toLowerCase().replace(/[.?!]/g, '').split(' '), t = kaalz(q.tijd), weg = w.filter(x => !t.includes(x.toLowerCase().replace(/[.]/g, ''))), g = w.filter((x, i) => q.goed({ i, v: x })); return g.length === 1 && weg.includes(g[0]) && weg.length <= 2 && kaalz(q.vrg)[0] === g[0].toLowerCase(); },
  br1: q => { if (q.k === 'doe') { const [t, n] = br(q.t)[0]; let g = 0; for (let a = 2; a <= 12; a++) for (let k = 1; k <= a; k++) { const u = q.goed({ n: a, k }); if (u !== ok(k / a, t / n)) return false; g++; } return true; }
    if (/Op welk plaatje/.test(q.t)) { const [t, n] = br(q.t)[0], g = q.op.filter(o => { const v = telVis(o.h); return ok(v.aan / v.tot, t / n); }); return g.length === 1 && g[0].v === q.a; }
    if (/Welk deel .*over/.test(q.t.replace(/<[^>]*>/g, ''))) { const v = telVis(q.vis); return ok(waarde(q), (v.tot - v.weg) / v.tot); }
    if (/samen/.test(q.t)) { const [n, a, b] = getallen(q.t); return ok(waarde(q), (a + b) / n) && telVis(q.vis).tot === n && a + b < n; }
    if (/felle|is fel/.test(q.t)) { const v = telVis(q.vis); return ok(waarde(q), v.aan / v.tot); }
    if (/fluistert/.test(q.t)) return kaal(q.t).includes(get('avBrWoord')(...q.a)); if (/écht/.test(q.t)) { const n = br(q.t)[0][1], v = telVis(q.op.find(o => o.v === q.a).h); return v.aan === 1 && v.tot === n; } return /eet .* van een pizza/.test(kaal(q.t)) ? true : null; },
  br2: q => { if (q.k === 'doe') { const g = q.o.items.map(i => i.v).sort((a, b) => eval(a) - eval(b)); return q.goed({ rij: g }) === true && q.goed({ rij: [...g].reverse() }) === false; } if (/helft/.test(q.t)) { const [t, n] = br(q.t)[0]; return q.a === (t / n > .5 ? 1 : 0) && !ok(t / n, .5); } const w = q.op.map(o => geh(o.h)); return waarde(q) === Math.max(...w) && new Set(w.map(x => x.toFixed(6))).size === w.length; },
  br3: q => { if (/in één hele/.test(q.t)) return q.a[0] === q.breuk[1]; const s = q.voor ? br(q.voor) : [br(q.t)[0]]; return ok(s.reduce((x, [t, n]) => x + t / n, 0) + waarde(q), 1); },
  br4: q => { const g = getallen(q.t), b = br(q.t)[0]; if (/hele.*hoop/.test(kaal(q.t))) return ok(q.a[0] * b[0] / b[1], g[0]); const d = g[0] * b[0] / b[1]; return Number.isInteger(q.a[0]) && ok(q.a[0], /over/.test(q.t) ? g[0] - d : d); },
  br5: q => { if (/Raadsel/.test(q.t)) { const [t, n] = br(q.t)[0], g = getallen(q.op.find(o => o.v === q.a).h); return g[0] === t && g[1] === n; } const v = q.vis || ''; const p = v ? (v.match(/av-rond/g) || []).length : getallen(q.t)[0], k = v ? (v.split('class="kd"')[1].match(/<i>/g) || []).length : getallen(q.t)[1]; return ok(waarde(q), p / k); },
  br6: q => { if (q.k === 'doe') return ok(doeOk(q), geh(q.t)); if (/dezelfde plek/.test(kaal(q.t))) return ok(waarde(q), geh(q.t)) && q.op.filter(o => ok(geh(o.h), geh(q.t))).length === 1; const x = +/<circle cx="([\d.]+)"/.exec(q.vis)[1], max = Math.max(...[...q.vis.matchAll(/font-size="24">(\d+)/g)].map(m => +m[1])); return Math.abs((x - 40) / 560 * max - waarde(q)) < 1e-6; }
};
/* algemene som-controle: een vraag mag q.som = '348+275' meegeven; die rekenen we hier zelf uit */
function som(q) { if (!q.som) return null; const u = q.som.split(';').map(s => vm.runInNewContext(s, { Math })); const g = q.k === 'kies' ? [q.a] : Array.isArray(q.a) ? q.a : [q.a]; if (!u.every((x, i) => typeof x === 'number' ? ok(x, +g[i]) : x === g[i])) return false; return true; }
let fout = 0, tel = 0, nagerekend = 0; const meld = (h, n, w, q) => { if (fout++ < 25) console.log(`✗ ${h} niv ${n}: ${w}\n   ${voor(q ? q.t : '')} → ${q ? voor(String(antw(q))) : ''}`); };
const slecht = s => /undefined|NaN|\[object|\bnull\b/.test(String(s));
for (const [key, d] of Object.entries(AVON)) for (const h of d.h) {
  if (alleen && !h.id.startsWith(alleen)) continue; const uniek = [0, 0, 0, 0, 0]; let na = 0, hier = 0;
  for (let niv = 1; niv <= 4; niv++) { const zien = new Set();
    for (let i = 0; i < N; i++) { let q; try { q = h.gen(niv); } catch (e) { meld(h.id, niv, 'crasht: ' + e.message); break; } tel++; hier++;
      const v = [q.t, q.vis, q.hint, q.waarom, q.voor, q.na, ...(q.op || []).map(o => o.h), ...(q.stappen || []).flat()]; if (v.filter(x => x != null).some(slecht)) { meld(h.id, niv, 'undefined of NaN in de tekst', q); break; }
      zien.add(q.t + (q.voor || '') + (q.na || '') + (q.vis || '') + JSON.stringify(q.o || '') + (q.op || []).map(o => o.h).sort().join());
      if (q.k === 'kies') { const g = q.op.filter(o => o.v === q.a); if (g.length !== 1) { meld(h.id, niv, `${g.length} goede knoppen`, q); break; } if (q.op.length < 2) { meld(h.id, niv, 'maar 1 knop', q); break; } if (new Set(q.op.map(o => o.h)).size !== q.op.length) { meld(h.id, niv, 'twee dezelfde knoppen: ' + q.op.map(o => voor(o.h)).join(' | '), q); break; } for (const o of q.op) if (o.mis && !AVMIS[o.mis]) { meld(h.id, niv, 'onbekende fout ' + o.mis, q); break; } }
      if (q.k === 'vak') { if (!Array.isArray(q.a) || q.a.length !== q.vak.length) { meld(h.id, niv, 'aantal vakken klopt niet', q); break; } q.a.forEach((x, j) => { if (String(x).replace('.', ',').length > (q.vak[j].l || 4)) meld(h.id, niv, `antwoord ${x} past niet in het vak`, q); if (!Number.isInteger(x) && !q.vak[j].d) meld(h.id, niv, `komma-antwoord ${x} zonder kommatoets`, q); if (x < 0) meld(h.id, niv, 'negatief antwoord', q); }); }
      if (q.mis && (q.k !== 'vak' && q.k !== 'kies' || Array.isArray(q.a))) { const g0 = q.k === 'doe' ? { i: 1, n: 3, k: 1, rij: [], bij: 1, gekozen: 1 } : q.k === 'woord' ? 'xx' : q.a.map(x => x + 1); for (const g of q.k === 'vak' ? [g0, q.a.map(() => 1), [...q.a].reverse()] : [g0]) { const m = q.mis(g); if (m && !AVMIS[m]) { meld(h.id, niv, 'onbekende fout ' + m, q); break; } } }
      const c = q.som ? som(q) : NA[h.id] ? NA[h.id](q) : null; if (c === false) { meld(h.id, niv, 'HET ANTWOORD KLOPT NIET', q); break; } if (c === true) { na++; nagerekend++; }
    } uniek[niv] = zien.size; }
  let kl = 0; const lg = h.leguit ? h.leguit() : []; lg.forEach((u, i) => { if (u.kies && u.kies.filter(k => k[1] === true).length !== 1) meld(h.id, 0, `leguit ${i + 1}: niet precies 1 goed`); if (u.zin && (u.zin.match(/\[\]/g) || []).length !== u.stukjes.length) meld(h.id, 0, `leguit ${i + 1}: gaten kloppen niet`); if (slecht(JSON.stringify(u).replace(/null/g, ''))) meld(h.id, 0, 'leguit bevat undefined'); kl++; });
  for (const st of ['verhaal', 'ontdek', 'kijk', 'samen']) if (typeof h[st] !== 'function') meld(h.id, 0, 'stap ontbreekt: ' + st);
  console.log(`${h.id.padEnd(10)} ${h.titel.padEnd(34)} verschillend ${uniek.slice(1).join('/')}  nagerekend ${Math.round(na / Math.max(1, hier) * 100)}%  leguit ${kl}`);
}
const qv = { t: 'x', vis: '', br: [2, 5], k: 'kies', op: [], a: 1 }; for (const [n, m] of Object.entries(AVMIS)) { if (!m.ouder || !m.tip) meld(n, 0, 'mist ouder of tip'); if (m.uit.length < 3) meld(n, 0, `maar ${m.uit.length} uitleg`); m.uit.forEach((f, i) => { for (const b of [[2, 5], [3, 4], [1, 2]]) try { const u = f({ ...qv, br: b }, [1, 1]); if (!u) continue; if (slecht(u.t) || slecht(u.vis || '') || slecht(u.t2 || '') || slecht(u.vis2 || '')) meld(n, i, 'undefined in uitleg'); } catch (e) { meld(n, i, 'uitleg crasht: ' + e.message); } }); }
console.log(`\n${tel} vragen gemaakt, ${nagerekend} antwoorden los nagerekend, ${Object.keys(AVMIS).length} soorten fouten, ${fout} problemen`); if (fout) process.exitCode = 1;
