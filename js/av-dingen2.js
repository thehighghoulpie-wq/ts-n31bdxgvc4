'use strict';
/* =====================================================================
   Speelgoed deel 2, voor rekenen en taal
   veld · knip · blokken · sprong · klok · geld · zijden · liniaal · maat · staaf · markeer · sorteer
   Elk ding: AVD.naam = (vak, opties, api). api.klaar({...}) geeft de uitkomst terug.
   ===================================================================== */

/* ---------- vragen maken ---------- */
/** Een getal intikken. o: v (ervoor), na (erachter), d (komma mag), mis, som, waarom, stappen, vis */
const avN = (t, a, o = {}) => { const { v, na, l, d, ...r } = o, len = d ? 6 : Math.max(2, String(a).length + 1); return { t, k: 'vak', vak: [{ l: l || len, v, n: na, d }], a: [a], ...r }; };
/** Kiezen uit getallen: fouten = [[getal, 'naam van de fout'], ...]. Dubbele en onmogelijke knoppen vallen weg. */
function avK(t, a, fouten, o = {}) {
  const f = o.f || fmtBig, op = [{ h: f(a), v: a }];
  for (const [x, mis] of [...fouten, [a + 1, 'telfout'], [a + 2, 'telfout'], [a + 3, 'telfout']]) { if (op.length >= (o.max || 4)) break; if (x == null || !isFinite(x) || x < 0 || op.some(p => p.h === f(x))) continue; op.push({ h: f(x), v: x, mis }); }
  const { f: _, max: __, ...r } = o; return { t, k: 'kies', op: shuffle(op), a, ...r };
}
/** Kiezen uit teksten: [[tekst, naam van de fout], ...] */
const avKT = (t, goed, fouten, o = {}) => ({ t, k: 'kies', op: shuffle([{ h: goed, v: goed }, ...fouten.filter(f => f[0] !== goed).map(([h, mis]) => ({ h, v: h, mis }))]), a: goed, ...o });
/** Welke fout hoort bij het ingetikte getal? lijst = [[getal, 'naam'], ...] */
const avM = (a, lijst, std) => g => (lijst.find(x => x[0] != null && Math.abs(x[0] - g[0]) < 1e-9) || [])[1] || (Math.abs(g[0] - a) <= 2 ? 'telfout' : std || 'zomaar');
const AVMENS = [['Mek', 'mek'], ['Zap', 'zap'], ['Blik', 'blik'], ['Knip', 'knip'], ['Tio Koko', 'koko'], ['Juf Slijm', 'slijm'], ['Professor Knal', 'knal']];

/* ---------- plaatjes ---------- */
/** Tegelveld van r rijen en k kolommen. knip = de eerste zoveel kolommen krijgen een andere kleur */
function avVeldVis(r, k, o = {}) {
  const c = o.c || Math.min(34, 380 / k, 230 / r), W = k * c, H = r * c, kl = o.kl || '#FFB547', k2 = o.k2 || '#8B6CF0', kn = o.knip == null ? k : o.knip, gat = o.knip != null && o.knip < k && o.knip > 0 ? 12 : 0; let s = '';
  for (let y = 0; y < r; y++) for (let x = 0; x < k; x++) s += `<rect x="${(x * c + (x >= kn ? gat : 0) + 1.5).toFixed(1)}" y="${(y * c + 1.5).toFixed(1)}" width="${(c - 3).toFixed(1)}" height="${(c - 3).toFixed(1)}" rx="${(c * .22).toFixed(1)}" fill="${x < kn ? kl : k2}" ${o.rij === y ? 'stroke="#C42F6B" stroke-width="3"' : ''}/>`;
  const L = (x, y, t, kleur) => `<text x="${x}" y="${y}" text-anchor="middle" font-family="Fredoka,sans-serif" font-weight="700" font-size="22" fill="${kleur || '#2B2257'}">${t}</text>`;
  return `<svg class="av-veld" style="width:min(74vw,${Math.round((W + gat + 60) * 1.15)}px)" viewBox="-34 -28 ${W + gat + 44} ${H + 36}" role="img" aria-label="${r} rijen van ${k}">${s}${o.kaal ? '' : L(-18, H / 2 + 7, r) + (gat ? L(kn * c / 2, -8, kn, '#B86E00') + L(kn * c + gat + (k - kn) * c / 2, -8, k - kn, '#5B3FD0') : L(W / 2, -8, k))}</svg>`;
}
/** Een groot veld als vlakken: r × (a + b), met de getallen erin */
function avVlak(r, delen, o = {}) {
  const tot = delen.reduce((a, b) => a + b, 0), kl = ['#FFB547', '#8B6CF0', '#4FC8BA'], W = 430; let x = 0;
  return `<svg class="av-veld" style="width:min(80vw,470px)" viewBox="-40 -30 ${W + 60} 140" role="img" aria-label="${r} keer ${delen.join(' plus ')}">${delen.map((d, i) => { const w = Math.max(70, d / tot * (W - 70 * 0)); const b = Math.min(w, W - x - 74 * (delen.length - 1 - i)), s = `<rect x="${x}" y="0" width="${b - 6}" height="100" rx="14" fill="${kl[i % 3]}"/><text x="${x + b / 2 - 3}" y="-9" text-anchor="middle" font-family="Fredoka" font-weight="700" font-size="22" fill="#2B2257">${fmtBig(d)}</text><text x="${x + b / 2 - 3}" y="60" text-anchor="middle" font-family="Fredoka" font-weight="700" font-size="${b < 100 ? 19 : 25}" fill="#2B2257">${o.uit ? fmtBig(r * d) : o.leeg ? '?' : `${r}×${fmtBig(d)}`}</text>`; x += b; return s; }).join('')}<text x="-20" y="60" text-anchor="middle" font-family="Fredoka" font-weight="700" font-size="24" fill="#2B2257">${r}</text></svg>`;
}
const AVBLOK = { d: ['duizend', 'duizendtallen', 1000], h: ['honderd', 'honderdtallen', 100], t: ['tien', 'tientallen', 10], e: ['één', 'eenheden', 1], E: ['euro', "euro's", 100], D: ['dubbeltje', 'dubbeltjes', 10], c: ['cent', 'centen', 1] };
/** Getal in blokken: avBlokVis('hte', [2, 3, 5]) */
const avBlokVis = (p, tel, o = {}) => `<div class="av-blokken">${[...p].map((x, i) => `<div class="bk-kol"><div class="bk-hoop">${`<i class="bk ${x}"></i>`.repeat(tel[i])}</div>${o.kaal ? '' : `<b>${tel[i]}</b><small>${AVBLOK[x][1]}</small>`}</div>`).join('')}</div>`;
const avCijfers = (n, len) => String(n).padStart(len || 0, '0').split('').map(Number);
const avBlokN = (n, o) => { const s = avCijfers(n), p = 'dhte'.slice(-s.length); return avBlokVis(p, s, o); };
/** Klok: m = minuten vanaf 12 uur. o.half: kleur 'over' en 'voor'; o.kort / o.lang: alleen die wijzer laten opvallen */
function avKlokVis(m, o = {}) {
  const pt = (a, r) => [100 + r * Math.sin(a * Math.PI / 180), 100 - r * Math.cos(a * Math.PI / 180)]; let s = '';
  for (let i = 0; i < 60; i++) { const g = i % 5 === 0, [a, b] = pt(i * 6, g ? 82 : 87), [c, d] = pt(i * 6, 92); s += `<path d="M${a.toFixed(1)} ${b.toFixed(1)}L${c.toFixed(1)} ${d.toFixed(1)}" stroke="#4B3F7A" stroke-width="${g ? 3.4 : 1.3}" stroke-linecap="round"/>`; }
  for (let i = 1; i <= 12; i++) { const [x, y] = pt(i * 30, 69); s += `<text x="${x.toFixed(1)}" y="${(y + 6.5).toFixed(1)}" text-anchor="middle" font-family="Fredoka,sans-serif" font-weight="700" font-size="18" fill="#2B2257">${i}</text>`; if (o.min) { const [p, q] = pt(i * 30, 110); s += `<text x="${p.toFixed(1)}" y="${(q + 4.5).toFixed(1)}" text-anchor="middle" font-family="Fredoka" font-weight="600" font-size="11.5" fill="#1B6FAF">${(i * 5) % 60}</text>`; } }
  const uur = m / 2, mi = (m % 60) * 6;
  return `<svg class="av-klok ${o.cls || ''}" viewBox="${o.min ? '-20 -20 240 240' : '0 0 200 200'}" role="img" aria-label="klok"><circle cx="100" cy="100" r="97" fill="#4B34C4"/><circle cx="100" cy="100" r="92" fill="#fff"/>${o.half ? '<path d="M100 100V10A90 90 0 0 1 100 190Z" fill="#CFF3E4"/><path d="M100 100V10A90 90 0 0 0 100 190Z" fill="#FFE3C2"/>' : ''}${s}
    <g class="kk-u" transform="rotate(${uur} 100 100)" ${o.lang ? 'opacity=".18"' : ''}><path d="M100 112V56" stroke="#D8396F" stroke-width="10" stroke-linecap="round"/><path d="M100 44l-9 16h18z" fill="#D8396F"/></g>
    <g class="kk-m" transform="rotate(${mi} 100 100)" ${o.kort ? 'opacity=".18"' : ''}><path d="M100 116V24" stroke="#1B7FC4" stroke-width="6" stroke-linecap="round"/><path d="M100 14l-7 14h14z" fill="#1B7FC4"/></g><circle cx="100" cy="100" r="8" fill="#2B2257"/></svg>`;
}
const avDig = (u, m) => `<span class="av-dig">${String(u).padStart(2, '0')}<i>:</i>${String(m).padStart(2, '0')}</span>`;
const AVUUR = ['twaalf', 'één', 'twee', 'drie', 'vier', 'vijf', 'zes', 'zeven', 'acht', 'negen', 'tien', 'elf'];
/** Zeg de tijd in het Nederlands: (7, 30) => half acht */
function avTijd(u, m) {
  const a = AVUUR[u % 12], b = AVUUR[(u + 1) % 12], T = { 1: 'één', 5: 'vijf', 10: 'tien', 20: 'twintig', 25: 'vijf' };
  if (m === 0) return `${a} uur`; if (m === 15) return `kwart over ${a}`; if (m === 30) return `half ${b}`; if (m === 45) return `kwart voor ${b}`;
  const w = n => T[n] || AVTEL[n];
  if (m < 15) return `${w(m)} over ${a}`; if (m < 30) return `${w(30 - m)} voor half ${b}`; if (m < 45) return `${w(m - 30)} over half ${b}`; return `${w(60 - m)} voor ${b}`;
}
const avGeldVis = l => `<div class="av-geld">${l.map(moneyItem).join('')}</div>`;
/** Doorlopende sprongen op een lijn */
function avSprongVis(stops, o = {}) {
  const W = innerWidth < 720 ? 420 : 640, R = W - 40, a = stops[0], b = o.tot || stops[stops.length - 1], f = o.f || fmtBig, n = stops.length - 1, X = i => o.gelijk || b === a ? 40 + i / Math.max(1, n) * (R - 40) : 40 + (stops[i] - a) / (b - a) * (R - 40), xs = stops.map((_, i) => X(i));
  for (let i = 1; i < xs.length; i++) if (xs[i] - xs[i - 1] < 58) xs[i] = xs[i - 1] + 58; const te = xs[n] > R ? (R - 40) / (xs[n] - 40) : 1; const x = xs.map(v => 40 + (v - 40) * te);
  return `<svg class="av-lijn" viewBox="0 0 ${W} 132" role="img" aria-label="sprongen van ${f(a)} naar ${f(stops[n])}"><path d="M16 88H${W - 16}" stroke="#4B34C4" stroke-width="7" stroke-linecap="round"/>${x.slice(1).map((v, i) => { const p = x[i], h = Math.min(58, 24 + (v - p) * .3), t = (o.lab && o.lab[i]) || '+' + f(stops[i + 1] - stops[i]); return `<path d="M${p} 84Q${(p + v) / 2} ${84 - h * 1.5} ${v} 84" fill="none" stroke="${['#E0457B', '#1B9E77', '#F08A24', '#6C4CF0'][i % 4]}" stroke-width="5" stroke-linecap="round"/><text x="${(p + v) / 2}" y="${84 - h * .75 - 9}" text-anchor="middle" font-family="Fredoka" font-weight="700" font-size="19" fill="#2B2257">${t}</text>`; }).join('')}${x.map((v, i) => `<circle cx="${v}" cy="88" r="8" fill="#fff" stroke="#4B34C4" stroke-width="5"/><text x="${v}" y="120" text-anchor="middle" font-family="Fredoka" font-weight="700" font-size="19" fill="#2B2257">${f(stops[i])}</text>`).join('')}</svg>`;
}
/** Liniaal met iets erop. van/tot in cm */
function avLiniaalVis(van, tot, o = {}) {
  const max = o.max || 12, c = 44, W = max * c + 50; let s = ''; for (let i = 0; i <= max * 10; i++) { const x = 25 + i * c / 10; s += `<path d="M${x.toFixed(1)} 70v${i % 10 === 0 ? 26 : i % 5 === 0 ? 18 : 11}" stroke="#7A5A1E" stroke-width="${i % 10 === 0 ? 3 : 1.4}"/>${i % 10 === 0 ? `<text x="${x}" y="116" text-anchor="middle" font-family="Fredoka" font-weight="700" font-size="17" fill="#5B3F0A">${i / 10}</text>` : ''}`; }
  const a = 25 + van * c, b = 25 + tot * c;
  return `<svg class="av-lijn lini" viewBox="0 0 ${W} 128" role="img" aria-label="liniaal"><rect x="6" y="70" width="${W - 12}" height="54" rx="9" fill="#FFD978" stroke="#C99A2E" stroke-width="3"/>${s}<g><rect x="${a}" y="30" width="${b - a}" height="30" rx="15" fill="${o.kl || '#FF8FB8'}" stroke="#A8325F" stroke-width="3"/>${o.gezicht === 0 ? '' : `<circle cx="${b - 15}" cy="41" r="4" fill="#2B2257"/><path d="M${b - 20} 50q6 5 11 0" stroke="#2B2257" stroke-width="2.6" fill="none"/>`}<path d="M${a} 26V72M${b} 26V72" stroke="#C42F6B" stroke-width="2.4" stroke-dasharray="4 4"/></g></svg>`;
}
/** Rechthoek of hoekig figuur op ruitjes. pts in ruitjes; maten onder elke zijde */
function avVorm(pts, o = {}) {
  const c = o.c || 36, mx = Math.max(...pts.map(p => p[0])), my = Math.max(...pts.map(p => p[1])), n = pts.length, eh = o.eh || ''; let ruit = '';
  if (o.ruit !== 0) for (let x = 0; x < mx; x++) for (let y = 0; y < my; y++) { const bin = avBinnen(pts, x + .5, y + .5); if (bin) ruit += `<rect x="${x * c + 1.5}" y="${y * c + 1.5}" width="${c - 3}" height="${c - 3}" rx="5" fill="${o.kl || '#9BE0B0'}"/>`; }
  const zij = pts.map((p, i) => { const q = pts[(i + 1) % n], len = Math.abs(p[0] - q[0]) + Math.abs(p[1] - q[1]), hx = (p[0] + q[0]) / 2 * c, hy = (p[1] + q[1]) / 2 * c, hor = p[1] === q[1], naar = hor ? (avBinnen(pts, (p[0] + q[0]) / 2, p[1] - .3) ? 1 : -1) : (avBinnen(pts, p[0] - .3, (p[1] + q[1]) / 2) ? 1 : -1); return { p, q, len, x: hx + (hor ? 0 : naar * 25), y: hy + (hor ? naar * 20 : 0) }; });
  return `<svg class="av-vorm ${o.cls || ''}" style="width:min(70vw,${Math.round((mx * c + 110) * 1.05)}px)" viewBox="-56 -42 ${mx * c + 112} ${my * c + 84}" role="img" aria-label="figuur op ruitjes">${ruit}${o.ruit === 0 ? `<path d="M${pts.map(p => p[0] * c + ' ' + p[1] * c).join('L')}Z" fill="${o.kl || '#9BE0B0'}"/>` : ''}${zij.map((z, i) => `<g class="zij" data-i="${i}"><path d="M${z.p[0] * c} ${z.p[1] * c}L${z.q[0] * c} ${z.q[1] * c}" stroke="#2B2257" stroke-width="6" stroke-linecap="round"/>${o.maat === 0 || (o.maat && !o.maat.includes(i)) ? '' : `<text x="${z.x}" y="${z.y + 7}" text-anchor="middle" font-family="Fredoka" font-weight="700" font-size="20" fill="#C42F6B">${z.len * (o.keer || 1)}${eh ? ' ' + eh : ''}</text>`}</g>`).join('')}</svg>`;
}
function avBinnen(pts, x, y) { let b = false; for (let i = 0, j = pts.length - 1; i < pts.length; j = i++) { const [xi, yi] = pts[i], [xj, yj] = pts[j]; if ((yi > y) !== (yj > y) && x < (xj - xi) * (y - yi) / (yj - yi) + xi) b = !b; } return b; }
const avRecht = (l, b) => [[0, 0], [l, 0], [l, b], [0, b]];
/** Maatbeker of weegschaal */
function avBeker(w, max, o = {}) {
  const h = Math.min(1, w / max) * 150, n = o.str || 10;
  return `<svg class="av-beker" viewBox="0 0 170 200" role="img" aria-label="maatbeker"><path d="M22 14H138L130 186H30Z" fill="#fff" stroke="#4B34C4" stroke-width="5" stroke-linejoin="round"/><path d="M${30 - h / 172 * 8 + .5} ${184 - h}H${130 + h / 172 * 8 - .5}L128.5 183.5H31.5Z" fill="${o.kl || '#7CC7F5'}"/>${Array.from({ length: n }, (_, i) => { const y = 184 - (i + 1) * 150 / n, g = (i + 1) % (n / 2) === 0 || n <= 5; return `<path d="M${g ? 92 : 108} ${y}H132" stroke="#4B34C4" stroke-width="${g ? 3.6 : 2}"/>${g ? `<text x="${88}" y="${y + 6}" text-anchor="end" font-family="Fredoka" font-weight="700" font-size="15" fill="#2B2257">${o.lab ? o.lab((i + 1) * max / n) : (i + 1) * max / n}</text>` : ''}`; }).join('')}<path d="M138 40q28 4 24 44t-28 44" fill="none" stroke="#4B34C4" stroke-width="7"/></svg>`;
}
function avWeeg(links, rechts, ding = '🎃') {
  const d = Math.max(-14, Math.min(14, (rechts - links) / Math.max(links, 1) * 26)), r = Math.abs(rechts - links) < 1e-9 ? 0 : d || 3;
  return `<svg class="av-weeg" viewBox="0 0 320 210" role="img" aria-label="weegschaal"><path d="M160 60V186M112 190H208" stroke="#4B34C4" stroke-width="11" stroke-linecap="round"/><g style="rotate:${r}deg;transform-origin:160px 60px;transition:rotate .4s"><path d="M40 60H280" stroke="#6C4CF0" stroke-width="10" stroke-linecap="round"/><g style="rotate:${-r}deg;transform-origin:50px 60px;transition:rotate .4s"><path d="M50 60L22 122H78Z" fill="none" stroke="#4B34C4" stroke-width="3"/><path d="M14 122H86Q80 144 50 144T14 122Z" fill="#FFC93C"/><text x="50" y="121" text-anchor="middle" font-size="46">${ding}</text></g><g style="rotate:${-r}deg;transform-origin:270px 60px;transition:rotate .4s"><path d="M270 60L242 122H298Z" fill="none" stroke="#4B34C4" stroke-width="3"/><path d="M234 122H306Q300 144 270 144T234 122Z" fill="#FFC93C"/>${rechts ? `<rect x="250" y="${100 - Math.min(20, rechts / links * 14)}" width="40" height="${22 + Math.min(20, rechts / links * 14)}" rx="6" fill="#57528A"/>` : ''}</g></g><circle cx="160" cy="60" r="9" fill="#2B2257"/></svg>`;
}

/* ---------- 10. veld: trek een tegelveld open ---------- */
AVD.veld = (vak, o, api) => {
  let r = o.r || 1, k = o.k || 1; const MR = o.maxR || 10, MK = o.maxK || 10;
  vak.innerHTML = `<div class="avd-veld"><div class="ve-bak" style="width:min(84vw,${Math.round(Math.min(560, 62 * MK))}px,${Math.round(44 * MK / MR)}vh)"><div class="ve-raster" style="--k:${MK};--r:${MR}">${Array.from({ length: MR * MK }, () => '<i></i>').join('')}</div><button class="ve-greep" aria-label="sleep de hoek">⤡</button></div><div class="ve-som" aria-live="polite"></div></div>`;
  const ras = $('.ve-raster', vak), greep = $('.ve-greep', vak), cel = $$('i', ras);
  const teken = () => { cel.forEach((c, i) => { const y = Math.floor(i / MK), x = i % MK, aan = y < r && x < k; c.className = aan ? 'aan' : ''; c.textContent = aan && o.em ? o.em : ''; }); greep.style.left = k / MK * 100 + '%'; greep.style.top = r / MR * 100 + '%'; $('.ve-som', vak).innerHTML = `<b>${r}</b> ${r === 1 ? 'rij' : 'rijen'} van <b>${k}</b>${o.uit === 0 ? '' : ` <span>${r} × ${k}${o.uit ? ' = ' + r * k : ''}</span>`}`; };
  const zet = (a, b) => { a = Math.max(1, Math.min(MR, a)); b = Math.max(1, Math.min(MK, b)); if (a === r && b === k) return; r = a; k = b; AVG.leg(); teken(); if (o.bij) o.bij(r, k, api); };
  let op = false; const van = e => { const q = ras.getBoundingClientRect(); zet(Math.ceil((e.clientY - q.top) / q.height * MR - .15), Math.ceil((e.clientX - q.left) / q.width * MK - .15)); };
  const bak = $('.ve-bak', vak); bak.style.touchAction = 'none';
  bak.addEventListener('pointerdown', e => { op = true; try { bak.setPointerCapture(e.pointerId); } catch (x) { } van(e); e.preventDefault(); }); bak.addEventListener('pointermove', e => { if (op) van(e); }); ['pointerup', 'pointercancel'].forEach(n => bak.addEventListener(n, () => { op = false; }));
  greep.onkeydown = e => { const d = { ArrowUp: [-1, 0], ArrowDown: [1, 0], ArrowLeft: [0, -1], ArrowRight: [0, 1] }[e.key]; if (d) { zet(r + d[0], k + d[1]); e.preventDefault(); } };
  teken(); api.knop(o.knop || 'Klaar!', () => api.klaar({ r, k }));
};

/* ---------- 11. knip: snijd een veld in twee makkelijke stukken ---------- */
AVD.knip = (vak, o, api) => {
  let c = o.start || Math.floor(o.k / 2) || 1;
  const teken = () => { vak.innerHTML = `<div class="avd-knip">${o.vlak ? avVlak(o.r, [c, o.k - c]) : avVeldVis(o.r, o.k, { knip: c })}<div class="avm-knop"><button class="avm-b" data-d="-1" aria-label="snee naar links">◀</button><div class="ve-som"><b>${o.r} × ${c}</b> en <b>${o.r} × ${o.k - c}</b></div><button class="avm-b" data-d="1" aria-label="snee naar rechts">▶</button></div></div>`; $$('.avm-b', vak).forEach(b => b.onclick = () => { const m = c + +b.dataset.d * (o.stap || 1); if (m < 1 || m >= o.k) return AVG.boing(); c = m; AVG.snij(); teken(); }); };
  teken(); api.knop(o.knop || '🔪 Hier knippen!', () => api.klaar({ c, rest: o.k - c }));
};

/* ---------- 12. blokken: bouwen, samenvoegen, inwisselen, weghalen ---------- */
AVD.blokken = (vak, o, api) => {
  const P = [...(o.p || 'hte')], L = P.length, W = P.map(x => AVBLOK[x][2]), tel = P.map((_, i) => (o.begin || [])[i] || 0), af = o.af ? [...o.af] : null, soort = o.soort || 'bouw'; let klaar = false;
  const som = () => tel.reduce((s, x, i) => s + x * W[i], 0), naam = (i, n) => AVBLOK[P[i]][n === 1 ? 0 : 1];
  const teken = () => {
    vak.innerHTML = `<div class="avd-blok"><div class="av-blokken groot">${P.map((x, i) => `<div class="bk-kol ${tel[i] >= 10 ? 'vol' : ''} ${af && af[i] ? 'weg' : ''}" data-i="${i}"><div class="bk-hoop">${`<i class="bk ${x}"></i>`.repeat(tel[i])}</div><b>${tel[i]}</b><small>${AVBLOK[x][1]}</small>${af && af[i] ? `<em>nog ${af[i]} weg</em>` : ''}${soort === 'bouw' ? `<span class="bk-pm"><button data-m="${i}" aria-label="één ${AVBLOK[x][0]} minder">−</button><button data-p="${i}" aria-label="één ${AVBLOK[x][0]} erbij">+</button></span>` : ''}${tel[i] >= 10 && i ? `<button class="bk-w" data-w="${i}">10 voor 1 ◀</button>` : ''}${soort === 'min' && tel[i] && i < L - 1 && af.slice(i + 1).some(Boolean) ? `<button class="bk-w br" data-b="${i}">▶ breek er 1</button>` : ''}</div>`).join('')}</div>${o.toon ? `<div class="ve-som">${o.geld ? euro(som()) : fmtBig(som())}</div>` : ''}</div>`;
    $$('[data-p]', vak).forEach(b => b.onclick = () => { const i = +b.dataset.p; if (tel[i] >= 14) return AVG.boing(); tel[i]++; AVG.leg(); teken(); });
    $$('[data-m]', vak).forEach(b => b.onclick = () => { const i = +b.dataset.m; if (!tel[i]) return AVG.boing(); tel[i]--; AVG.plop(); teken(); });
    $$('[data-w]', vak).forEach(b => b.onclick = e => { e.stopPropagation(); const i = +b.dataset.w; tel[i] -= 10; tel[i - 1]++; AVG.tover(); avFx('vonk', b, 14); teken(); move($(`.bk-kol[data-i="${i - 1}"]`, vak), 'jelly'); check(); });
    $$('[data-b]', vak).forEach(b => b.onclick = e => { e.stopPropagation(); const i = +b.dataset.b; tel[i]--; tel[i + 1] += 10; AVG.snij(); avFx('kruim', b, 14); teken(); move($(`.bk-kol[data-i="${i + 1}"]`, vak), 'jelly'); });
    if (af) $$('.bk-kol', vak).forEach(k => k.onclick = () => { const i = +k.dataset.i; if (!af[i]) return; if (!tel[i]) { AVG.boing(); shake(k); api.zeg(o.wie || 'zap', 'denk', `Hier zijn geen ${naam(i)} meer. Breek er eentje van <b>links</b>!`); return; } tel[i]--; af[i]--; AVG.hap(); teken(); check(); });
  };
  const check = () => { if (klaar) return; if (soort === 'plus' && tel.every((x, i) => x < 10 || !i)) { klaar = true; setTimeout(() => api.leeft() && api.klaar({ n: som(), tel }), 700); } if (soort === 'min' && af.every(x => !x)) { klaar = true; setTimeout(() => api.leeft() && api.klaar({ n: som(), tel }), 700); } };
  teken(); if (soort === 'bouw') api.knop(o.knop || 'Klaar!', () => { const i = tel.findIndex((x, j) => x >= 10 && j); if (i > 0) { AVG.boing(); api.zeg(o.wie || 'knal', 'schrik', `Je hebt ${tel[i]} ${naam(i)}. Dat past niet in één vakje! Wissel er <b>10</b> om voor <b>1 ${naam(i - 1, 1)}</b>.`); return; } api.klaar({ n: som(), tel: [...tel] }); });
};

/* ---------- 13. sprong: spring over de lijn naar het doel ---------- */
AVD.sprong = (vak, o, api) => {
  let l = [o.van], n = 0; const f = o.f || fmtBig, hist = [];
  const teken = () => {
    const p = l[l.length - 1];
    vak.innerHTML = `<div class="avd-sprong"><div class="sp-kop"><span>🚩 ${f(o.naar)}</span>${o.telt ? `<span>${o.telt}: <b>${n}</b></span>` : `<span>gesprongen: <b>${o.g ? o.g(p - o.van) : f(p - o.van)}</b></span>`}</div>${avSprongVis(l.length > 7 ? [l[0], ...l.slice(-6)] : l, { tot: o.naar, f, lab: l.length > 7 ? ['…', ...hist.slice(-5)] : hist })}<div class="sp-kn">${o.spr.map((s, i) => `<button class="avm-b lang" data-i="${i}">${(o.lab || [])[i] || '+' + (o.g ? o.g(s) : f(s))}</button>`).join('')}<button class="avm-b terug" aria-label="sprong terug">↩</button></div></div>`;
    $$('[data-i]', vak).forEach(b => b.onclick = () => { const i = +b.dataset.i, m = p + o.spr[i]; if (m > o.naar) { AVG.boing(); shake($('.av-lijn', vak)); api.zeg(o.wie || 'mek', 'oeps', o.teVer || `Hoooo! Dan spring je voorbij de vlag. Neem een <b>kleinere</b> sprong.`); return; } l.push(m); hist.push(strip((o.lab || [])[i] || '+' + (o.g ? o.g(o.spr[i]) : f(o.spr[i])))); n += o.waarde ? o.waarde[i] : 1; AVG.plop(); teken(); if (m === o.naar || (o.rest && o.naar - m < Math.min(...o.spr))) { $$('button', vak).forEach(x => x.disabled = true); AVG.tover(); setTimeout(() => api.leeft() && api.klaar({ som: m - o.van, n, sprongen: l.length - 1, rest: o.naar - m }), 900); } });
    $('.terug', vak).onclick = () => { if (l.length < 2) return AVG.boing(); const h = l.pop(), i = o.spr.indexOf(h - l[l.length - 1]); hist.pop(); n -= o.waarde ? o.waarde[i] : 1; AVG.tik(); teken(); };
  };
  teken();
};

/* ---------- 14. klok: draai aan de grote wijzer ---------- */
AVD.klok = (vak, o, api) => {
  let m = o.m || 0; const stap = o.stap || 5;
  vak.innerHTML = `<div class="avd-klok"><div class="kl-doos">${avKlokVis(m, { min: o.min, half: o.half, cls: 'groot' })}</div><div class="kl-r">${o.dig ? '<div class="kl-dig"></div>' : ''}${o.woord ? '<div class="kl-w"></div>' : ''}<div class="avm-knop"><button class="avm-b" data-d="-${stap}" aria-label="terug">↺</button><button class="avm-b" data-d="${stap}" aria-label="vooruit">↻</button></div><small>Draai aan de <b>blauwe</b> wijzer</small></div></div>`;
  const svg = $('svg', vak), doos = $('.kl-doos', vak), zet = () => { $('.kk-u', svg).setAttribute('transform', `rotate(${m / 2} 100 100)`); $('.kk-m', svg).setAttribute('transform', `rotate(${m % 60 * 6} 100 100)`); const u = Math.floor(m / 60); if (o.dig) $('.kl-dig', vak).innerHTML = avDig((o.pm ? (u % 12) + 12 : u || 12), m % 60); if (o.woord) $('.kl-w', vak).textContent = avTijd(u, m % 60); };
  const naar = v => { v = ((v % 720) + 720) % 720; if (v === m) return; if (Math.floor(v / 60) !== Math.floor(m / 60)) AVG.plop(); else AVG.draai(); m = v; zet(); if (o.bij) o.bij(m, api); };
  let op = false; const van = e => { const r = svg.getBoundingClientRect(), a = (Math.atan2(e.clientX - r.left - r.width / 2, -(e.clientY - r.top - r.height / 2)) * 30 / Math.PI + 60) % 60; let d = Math.round(a / stap) * stap - m % 60; if (d > 30) d -= 60; if (d < -30) d += 60; if (d) naar(m + d); };
  doos.style.touchAction = 'none'; doos.addEventListener('pointerdown', e => { op = true; try { doos.setPointerCapture(e.pointerId); } catch (x) { } van(e); e.preventDefault(); }); doos.addEventListener('pointermove', e => { if (op) van(e); }); ['pointerup', 'pointercancel'].forEach(n => doos.addEventListener(n, () => { op = false; }));
  $$('.avm-b', vak).forEach(b => b.onclick = () => naar(m + +b.dataset.d)); zet(); api.knop(o.knop || 'Zo staat hij goed!', () => api.klaar({ m }));
};

/* ---------- 15. geld: leg munten en briefjes neer ---------- */
AVD.geld = (vak, o, api) => {
  let l = []; const som = () => l.reduce((a, b) => a + b, 0);
  const teken = () => {
    vak.innerHTML = `<div class="avd-geld"><div class="gl-bord" aria-label="toonbank">${l.map((c, i) => `<button data-x="${i}" aria-label="leg terug">${moneyItem(c)}</button>`).join('') || '<small>Tik op het geld om te betalen</small>'}</div>${o.toon ? `<div class="ve-som">${euro(som())}</div>` : ''}<div class="gl-beurs">${o.munten.map(c => `<button data-c="${c}" aria-label="${euro(c)}">${moneyItem(c)}</button>`).join('')}</div></div>`;
    $$('[data-c]', vak).forEach(b => b.onclick = () => { if (l.length >= 24) return AVG.boing(); l.push(+b.dataset.c); l.sort((a, b) => b - a); AVG.leg(); teken(); }); $$('[data-x]', vak).forEach(b => b.onclick = () => { l.splice(+b.dataset.x, 1); AVG.plop(); teken(); });
  };
  teken(); api.knop(o.knop || 'Zo klopt het!', () => { if (!l.length) return api.zeg(o.wie || 'koko', 'lach', 'Er ligt nog niks! Van lucht kan ik geen kokosnoot kopen.'); api.klaar({ c: som(), l: [...l] }); });
};

/* ---------- 16. zijden: loop om een figuur heen ---------- */
AVD.zijden = (vak, o, api) => {
  const n = o.pts.length, gehad = []; const len = o.pts.map((p, i) => { const q = o.pts[(i + 1) % n]; return (Math.abs(p[0] - q[0]) + Math.abs(p[1] - q[1])) * (o.keer || 1); });
  vak.innerHTML = `<div class="avd-zij">${avVorm(o.pts, { ...o, cls: 'tik' })}<div class="ve-som">Tik op alle kanten</div></div>`;
  $$('.zij', vak).forEach(z => { z.querySelector('path').insertAdjacentHTML('beforebegin', `<path d="${z.querySelector('path').getAttribute('d')}" stroke="transparent" stroke-width="34"/>`); z.onclick = () => { const i = +z.dataset.i; if (gehad.includes(i)) return AVG.boing(); gehad.push(i); z.classList.add('aan'); AVG.leg(); $('.ve-som', vak).innerHTML = `${gehad.map(j => len[j]).join(' + ')}${gehad.length > 1 ? ` = <b>${gehad.reduce((a, j) => a + len[j], 0)}</b>` : ''}`; if (gehad.length === n) { AVG.tover(); avFx('vonk', vak, 16); setTimeout(() => api.leeft() && api.klaar({ som: len.reduce((a, b) => a + b, 0) }), 900); } }; });
};

/* ---------- 17. liniaal: leg iets goed neer ---------- */
AVD.liniaal = (vak, o, api) => {
  let p = o.start == null ? 2 : o.start; const max = o.max || 12;
  const teken = () => { $('.li-b', vak).innerHTML = avLiniaalVis(p, p + o.len, { max }); };
  vak.innerHTML = `<div class="avd-lini"><div class="li-b"></div><div class="avm-knop"><button class="avm-b" data-d="-1" aria-label="naar links">◀</button><small>Schuif de worm</small><button class="avm-b" data-d="1" aria-label="naar rechts">▶</button></div></div>`; teken();
  const naar = v => { v = Math.max(0, Math.min(max - o.len, Math.round(v * 2) / 2)); if (v !== p) { p = v; AVG.draai(); teken(); } };
  const b = $('.li-b', vak); let x0 = null, p0 = 0; b.style.touchAction = 'none'; b.addEventListener('pointerdown', e => { x0 = e.clientX; p0 = p; try { b.setPointerCapture(e.pointerId); } catch (x) { } e.preventDefault(); }); b.addEventListener('pointermove', e => { if (x0 != null) naar(p0 + (e.clientX - x0) / b.getBoundingClientRect().width * (max + 1.1)); }); ['pointerup', 'pointercancel'].forEach(n => b.addEventListener(n, () => { x0 = null; }));
  $$('.avm-b', vak).forEach(k => k.onclick = () => naar(p + +k.dataset.d * .5)); api.knop(o.knop || 'Zo ligt hij goed!', () => api.klaar({ p }));
};

/* ---------- 18. maat: vullen of wegen ---------- */
AVD.maat = (vak, o, api) => {
  let l = []; const som = () => l.reduce((a, i) => a + o.schep[i].w, 0);
  const teken = () => { vak.innerHTML = `<div class="avd-maat">${o.soort === 'weeg' ? avWeeg(o.doel, som(), o.ding) : avBeker(som(), o.max, { str: o.str, lab: o.labels, kl: o.kl })}<div class="ma-r"><div class="ma-l">${o.schep.map((s, i) => { const n = l.filter(x => x === i).length; return n ? `<span>${n} × ${s.h}</span>` : ''; }).join('') || '<span>nog leeg</span>'}</div><div class="sp-kn">${o.schep.map((s, i) => `<button class="avm-b lang" data-i="${i}">+ ${s.h}</button>`).join('')}<button class="avm-b terug" aria-label="laatste terug">↩</button></div></div></div>`; $$('[data-i]', vak).forEach(b => b.onclick = () => { const i = +b.dataset.i; if (som() + o.schep[i].w > (o.max || o.doel * 2)) { AVG.boing(); shake(vak.firstElementChild); api.zeg(o.wie || 'knal', 'schrik', o.over || 'Hij loopt <b>over</b>! Neem een kleinere.'); return; } l.push(i); AVG[o.soort === 'weeg' ? 'leg' : 'plop'](); teken(); }); $('.terug', vak).onclick = () => { if (!l.length) return AVG.boing(); l.pop(); AVG.tik(); teken(); }; };
  teken(); api.knop(o.knop || 'Klaar!', () => api.klaar({ w: som(), n: l.length }));
};

/* ---------- 19. staaf: trek de staven omhoog ---------- */
AVD.staaf = (vak, o, api) => {
  const w = o.lab.map(() => o.begin || 0), max = o.max, st = o.stap || 1, n = max / (o.streep || st * 2);
  vak.innerHTML = `<div class="avd-staaf"><div class="st-as">${Array.from({ length: n + 1 }, (_, i) => `<span style="bottom:${i / n * 100}%">${i * max / n}</span>`).join('')}</div><div class="st-veld" style="--n:${n}">${o.lab.map((l, i) => `<div class="st-k" data-i="${i}"><div class="st-b" style="--kl:${BARCOL[i % 6]}"><b></b></div></div>`).join('')}</div><div class="st-l">${o.lab.map(l => `<span>${l}</span>`).join('')}</div></div>`;
  const zet = i => { const b = $$('.st-b', vak)[i]; b.style.height = w[i] / max * 100 + '%'; $('b', b).textContent = w[i] || ''; }; w.forEach((_, i) => zet(i));
  $$('.st-k', vak).forEach((k, i) => { let op = false; const van = e => { const r = k.getBoundingClientRect(), v = Math.max(0, Math.min(max, Math.round((r.bottom - e.clientY) / r.height * max / st) * st)); if (v !== w[i]) { w[i] = v; AVG.draai(); zet(i); } }; k.style.touchAction = 'none'; k.addEventListener('pointerdown', e => { op = true; try { k.setPointerCapture(e.pointerId); } catch (x) { } van(e); e.preventDefault(); }); k.addEventListener('pointermove', e => { if (op) van(e); }); ['pointerup', 'pointercancel'].forEach(q => k.addEventListener(q, () => { op = false; })); });
  AVD._staaf = (i, v) => { w[i] = v; zet(i); }; api.knop('Klaar!', () => api.klaar({ w: [...w] }));
};

/* ---------- 20. markeer: kleur het verhaal (wat weet ik, wat vragen ze, wat is onzin?) ---------- */
AVD.markeer = (vak, o, api) => {
  const K = { weet: ['🟡', 'Wat weet ik?'], vraag: ['🩷', 'Wat vragen ze?'], onzin: ['⚪', 'Wat is onzin?'] }, fasen = (o.fasen || ['weet', 'vraag']).filter(f => o.zin.some(z => z[1] === f)); let f = 0; const aan = {};
  const teken = () => { const s = fasen[f]; vak.innerHTML = `<div class="avd-mark"><div class="mk-fase">${fasen.map((x, i) => `<span class="${i === f ? 'nu ' + x : i < f ? 'af' : ''}">${K[x][0]} ${K[x][1]}</span>`).join('')}</div><p class="mk-v">${o.zin.map((z, i) => `<button class="mk ${aan[i] || ''}" data-i="${i}">${z[0]}</button>`).join(' ')}</p></div>`;
    $$('.mk', vak).forEach(b => b.onclick = () => { const i = +b.dataset.i, z = o.zin[i]; if (aan[i]) return; if (z[1] !== s) { AVG.boing(); shake(b); const m = z[2] || (s === 'weet' ? (z[1] === 'vraag' ? 'Dat is juist de <b>vraag</b>! Die kleuren we straks roze. Zoek eerst wat je al <b>weet</b>.' : 'Leuk om te lezen, maar daar kun je niet mee <b>rekenen</b>. Zoek de stukjes met een getal.') : s === 'vraag' ? 'Dat weet je al. Zoek de zin met het <b>vraagteken</b>.' : 'Dit stukje heb je juist <b>nodig</b>. Zoek iets dat er niet toe doet.'); api.zeg(o.wie || 'zap', 'denk', m); return; } aan[i] = s; AVG.leg(); if (o.zin.every((q, j) => q[1] !== s || aan[j])) { AVG.tover(); f++; if (f >= fasen.length) { f = fasen.length - 1; teken(); $$('.mk', vak).forEach(x => x.disabled = true); setTimeout(() => api.leeft() && api.klaar({ ok: 1 }), 800); return; } if (o.na && o.na[s]) api.zeg(...o.na[s]); } teken(); }); };
  teken();
};

/* ---------- 21. sorteer: in welke bak hoort het? ---------- */
AVD.sorteer = (vak, o, api) => {
  const it = o.vast ? [...o.items] : shuffle(o.items); let i = 0, fout = 0; const in_ = o.bakken.map(() => []);
  const naar = b => { const x = it[i]; if (!x) return; const B = $$('.so-bak', vak)[b]; if (o.bakken[b].v !== x.v) { fout++; AVG.boing(); shake(B); api.zeg(...(x.m || o.mis || ['zap', 'denk', 'Hm, die spuugt hij weer uit. Probeer de andere bak.'])); return; } in_[b].push(x.h); AVG.leg(); avFx('vonk', B, 10); i++; if (x.ja) api.zeg(...x.ja); teken(); if (i >= it.length) { AVG.tover(); setTimeout(() => api.leeft() && api.klaar({ fout, n: it.length }), 700); } };
  const teken = () => { const x = it[i]; vak.innerHTML = `<div class="avd-sort"><div class="so-nu">${x ? `<button class="so-ding">${x.h}</button><small>${i + 1} van ${it.length}</small>` : '<b>Alles zit erin!</b>'}</div><div class="so-bakken">${o.bakken.map((b, j) => `<button class="so-bak" data-b="${j}"><b>${b.h}</b><span>${in_[j].map(h => `<i>${h}</i>`).join('')}</span></button>`).join('')}</div></div>`; $$('.so-bak', vak).forEach(b => b.onclick = () => naar(+b.dataset.b)); const d = $('.so-ding', vak); if (d) { avSleep(d, { doelen: () => $$('.so-bak', vak), los: b => naar(+b.dataset.b), tik: () => move(d, 'jelly') }); move(d, 'pop'); } };
  teken();
};
