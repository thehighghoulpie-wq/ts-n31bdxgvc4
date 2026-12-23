'use strict';
/* =====================================================================
   De Sterrenploeg – tekenmotor
   Alle figuren in de app komen uit deze ene motor, zodat iedereen uit
   dezelfde wereld komt: zelfde lijn, zelfde ogen, zelfde schaduw.
   Een figuur = een functie (stand) => { achter, lijf, hoofd, gezicht, armen, voor }.
   Een stand  = ogen + wenkbrauwen + mond + armen + effect (zie STAND).
   Alles is eigen werk in SVG: scherp op elke tablet, klein, en offline.
   Uitleg per figuur: FIGUREN.md
   ===================================================================== */

const PL = '#2B1B4D';          // de lijnkleur van de hele ploeg
let PN = 0;                    // teller voor unieke id's (verloop, knipvorm)
const pf = v => +(+v).toFixed(1);

/* ---------- 1. standen: wat doet het gezicht en wat doen de armen ---------- */
const STAND = {
  blij: { o: 'open', m: 'lachje', a: 'rust' },
  praat: { o: 'open', b: 'op', m: 'praat', a: 'praat' },
  denk: { o: 'kijk', b: 'een', m: 'scheef', a: 'denk', fx: 'denk' },
  wijs: { o: 'open', b: 'op', m: 'groot', a: 'wijs' },
  feral: { o: 'ster', b: 'op', m: 'feral', a: 'juich', fx: 'feral' },
  troost: { o: 'zacht', b: 'zacht', m: 'klein', a: 'hart', fx: 'hartje' },
  lach: { o: 'boog', b: 'op', m: 'groot', a: 'juich', fx: 'ster' },
  wow: { o: 'groot', b: 'op', m: 'o', a: 'wang', fx: 'ster' },
  oeps: { o: 'kijk', b: 'zorg', m: 'golf', a: 'denk', fx: 'denk' },
  hart: { o: 'hart', b: 'op', m: 'groot', a: 'hart', fx: 'hart' },
  slaap: { o: 'slaap', m: 'oo', a: 'rust', fx: 'zzz' },
  cool: { o: 'half', b: 'een', m: 'scheef', a: 'heup', fx: 'glim' },
  zwaai: { o: 'open', b: 'op', m: 'groot', a: 'zwaai' },
  trots: { o: 'boog', b: 'op', m: 'trots', a: 'heup', fx: 'glim' },
  dans: { o: 'boog', b: 'op', m: 'groot', a: 'dans', fx: 'noot' },
  zweet: { o: 'punt', b: 'zorg', m: 'golf', a: 'wang', fx: 'druppel' },
  boos: { o: 'boos', b: 'boos', m: 'grom', a: 'heup', fx: 'stoom' },
  schrik: { o: 'punt', b: 'op', m: 'gil', a: 'juich', fx: 'roep' },
  sip: { o: 'sip', b: 'zorg', m: 'sip', a: 'rust' },
  zeker: { o: 'half', b: 'een', m: 'trots', a: 'wijs' },
  idee: { o: 'groot', b: 'op', m: 'groot', a: 'wijs', fx: 'lamp' },
  snap: { o: 'ster', b: 'op', m: 'groot', a: 'juich', fx: 'lamp' },
  war: { o: 'draai', b: 'zorg', m: 'golf', a: 'wang', fx: 'denk' },
  stil: { o: 'open', m: 'klein', a: 'rust' },
  hik: { o: 'groot', b: 'op', m: 'o', a: 'rust', fx: 'roep' },
  gek: { o: 'boog', b: 'op', m: 'tong', a: 'dans', gek: 1 },
  // voor de boeven
  aanval: { o: 'boos', b: 'boos', m: 'feral', a: 'aanval', fx: 'stoom' },
  geraakt: { o: 'knijp', b: 'zorg', m: 'gil', a: 'wang', fx: 'klap' },
  verlies: { o: 'kruis', b: 'zorg', m: 'tong', a: 'slap', fx: 'duizel' },
  vriend: { o: 'sip', b: 'zacht', m: 'klein', a: 'zwaai', fx: 'hartje' }
};

/* ---------- 2. bouwstenen ---------- */
// een vorm met strakke schaduw (s) en glans (l), netjes binnen de lijn geknipt
function vorm(d, kl, o = {}) {
  const id = 'pv' + (++PN), s = o.s, l = o.l, x = o.in || '';
  return `<path d="${d}" fill="${kl}"/>${s || l || x ? `<clipPath id="${id}"><path d="${d}"/></clipPath><g clip-path="url(#${id})">${s ? `<path d="${s}" fill="${o.sk || shade(kl, -.15)}"/>` : ''}${x}${l ? `<path d="${l}" fill="#fff" opacity="${o.lo || .4}"/>` : ''}</g>` : ''}<path d="${d}" fill="none" stroke="${o.lk || PL}" stroke-width="${o.w || 3.6}" stroke-linejoin="round" stroke-linecap="round"/>`;
}
const pstreep = (d, w = 3.2, kl = PL, x = '') => `<path d="${d}" fill="none" stroke="${kl}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round" ${x}/>`;
const vlak = (d, kl, op = 1) => `<path d="${d}" fill="${kl}"${op < 1 ? ` opacity="${op}"` : ''}/>`;
const rond = (x, y, rx, ry, kl, op = 1, x2 = '') => `<ellipse cx="${x}" cy="${y}" rx="${rx}" ry="${ry}" fill="${kl}"${op < 1 ? ` opacity="${op}"` : ''} ${x2}/>`;
const ell = (x, y, rx, ry = rx) => `M${pf(x - rx)} ${y}A${rx} ${ry} 0 1 1 ${pf(x + rx)} ${y}A${rx} ${ry} 0 1 1 ${pf(x - rx)} ${y}Z`;   // ellips als pad
const spiegel = s => `<g transform="translate(200 0) scale(-1 1)">${s}</g>`;
// een wolkvorm met n bobbels (haar, baard, rook)
function bobbels(cx, cy, rx, ry, n, draai = 0, dik = 1.06) {
  const p = [...Array(n)].map((_, i) => { const a = draai + i * 2 * Math.PI / n; return [cx + rx * Math.cos(a), cy + ry * Math.sin(a)]; });
  return p.map(([x, y], i) => { const [q, r] = p[(i + n - 1) % n], h = Math.hypot(x - q, y - r) / 2 * dik; return (i ? '' : `M${pf(p[n - 1][0])} ${pf(p[n - 1][1])}`) + `A${pf(h)} ${pf(h)} 0 0 1 ${pf(x)} ${pf(y)}`; }).join('') + 'Z';
}
// een rij bobbels langs punten (haarlijn, wol, schuim)
const krul = (p, dik = 1.06) => p.map(([x, y], i) => { if (!i) return `M${x} ${y}`; const [q, r] = p[i - 1], h = pf(Math.hypot(x - q, y - r) / 2 * dik); return `A${h} ${h} 0 0 1 ${x} ${y}`; }).join('');
// een zachte ster met ronde punten (het teken van de ploeg)
const zster = (x, y, r, kl = '#FFD23F', w = 0) => `<path d="${starPath(x, y, r, r * .54)}" fill="${kl}" stroke="${w ? PL : kl}" stroke-width="${w || r * .22}" stroke-linejoin="round"/>`;

/* ---------- 3. ogen ---------- */
function oog(x, y, s, kl, soort = 'open', kant = 1, o = {}) {
  const T = b => `<g class="f-oog" transform="translate(${x} ${y})"><g class="f-knip"><g transform="scale(${pf(s * kant)} ${s})">${b}</g></g></g>`;
  const L = (d, w = 4.6) => `<path d="${d}" fill="none" stroke="${/boog|slaap|knijp|kruis/.test(soort) && o.lc || PL}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round"/>`;
  if (soort === 'boog') return T(L('M-13 5 Q0 -15 13 5', 5.4));
  if (soort === 'slaap') return T(L('M-12 0 Q0 10 12 0', 4.8) + L('M9 4 l4 4', 3));
  if (soort === 'knijp') return T(L('M11 -9 L-8 1 L11 11', 5.2));
  if (soort === 'kruis') return T(L('M-9 -9 L9 9 M9 -9 L-9 9', 5.6));
  if (soort === 'draai') return T(`<ellipse rx="14" ry="16" fill="#fff" stroke="${PL}" stroke-width="3"/>` + L('M0 0 q4 -3 5 2 q0 6 -7 6 q-8 -2 -6 -9 q3 -8 12 -6', 2.8));
  const rx = soort === 'groot' ? 15.5 : 13.5, ry = soort === 'groot' ? 19 : soort === 'half' ? 16 : 17, id = 'pi' + (++PN);
  const wit = `<ellipse rx="${rx}" ry="${ry}" fill="#fff"/>`;
  if (soort === 'ster') return T(`${wit}<path class="f-ster" d="${starPath(0, 1, 13, 6.4)}" fill="#FFD23F" stroke="#E08A00" stroke-width="2" stroke-linejoin="round"/><circle cx="-3" cy="-4" r="2.6" fill="#fff"/><ellipse rx="${rx}" ry="${ry}" fill="none" stroke="${PL}" stroke-width="3.2"/>`);
  if (soort === 'hart') return T(`${wit}<path d="${heartPath(0, 4.6, 1.75)}" fill="#FF4F81"/><circle cx="-4.5" cy="-3" r="2.6" fill="#fff"/><ellipse rx="${rx}" ry="${ry}" fill="none" stroke="${PL}" stroke-width="3.2"/>`);
  const kx = soort === 'kijk' ? 3.4 * kant : 0, ky = soort === 'kijk' ? -4.5 : soort === 'boos' ? 2 : 1.5;
  const klein = soort === 'punt', ir = klein ? 6 : 10.4, iry = klein ? 6.6 : 13.4;
  const iris = `<linearGradient id="${id}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${shade(kl, -.5)}"/><stop offset=".5" stop-color="${kl}"/><stop offset="1" stop-color="${shade(kl, .5)}"/></linearGradient>
    <g transform="translate(${kx} ${ky})"><ellipse rx="${ir}" ry="${iry}" fill="url(#${id})"/>${klein ? '' : `<ellipse cy="-.5" rx="5" ry="7" fill="#1A1030"/><ellipse cy="8.4" rx="5.4" ry="3" fill="#fff" opacity=".35"/>`}
      <g transform="scale(${kant} 1)"><circle cx="${klein ? -1.8 : -4}" cy="${klein ? -2 : -5.6}" r="${klein ? 2 : 4.4}" fill="#fff"/><circle cx="${klein ? 2 : 4.6}" cy="${klein ? 2 : 5.4}" r="${klein ? 1 : 2.1}" fill="#fff"/>${soort === 'sip' ? '<circle cx="-4.6" cy="6.6" r="2.7" fill="#fff" opacity=".9"/>' : ''}</g></g>`;
  const kid = 'pk' + (++PN);
  const lid = soort === 'half' ? `<rect x="-20" y="-26" width="40" height="24" fill="${o.lid || '#fff'}"/>` : soort === 'boos' ? `<path d="M-20 -30 H22 V-12 L-20 2Z" transform="scale(-1 1)" fill="${o.lid || '#fff'}"/>` : soort === 'zacht' ? `<path d="M-20 12 Q0 5 20 12 V24 H-20Z" fill="${o.lid || '#fff'}"/>` : '';
  const boven = soort === 'half' ? L('M-14.5 -2 H14.5', 5.4) : soort === 'boos' ? L('M15 1 L-13 -11', 5.6) : L(`M${-rx} -5.5 Q${-rx + 2.2} ${-ry} 0 ${-ry} Q${rx - 2.2} ${-ry} ${rx + 1} -5.5`, 4.4);
  const wimper = o.wimper ? L(`M${rx - 1} -9 l6 -5 M${rx - 5} -14 l4.5 -6`, 3) : '';
  return T(`<clipPath id="${kid}"><ellipse rx="${rx}" ry="${ry}"/></clipPath>${wit}<g clip-path="url(#${kid})">${iris}${lid}</g><ellipse rx="${rx}" ry="${ry}" fill="none" stroke="${PL}" stroke-width="2.6"/>${soort === 'zacht' ? L('M-11 11 Q0 5.5 11 11', 2.8) : ''}${boven}${wimper}`);
}
function brauw(x, y, s, soort, kant, kl = PL) {
  if (!soort) return '';
  const d = { op: 'M-11 1 Q0 -8 11 0', zorg: 'M-11 5 Q0 -3 11 -5', zacht: 'M-10 3 Q0 -3 10 -1', boos: 'M-12 -6 L11 5', een: kant > 0 ? 'M-11 -3 Q0 -12 11 -4' : 'M-11 4 Q0 0 11 4' }[soort];
  return `<g class="f-brauw" transform="translate(${x} ${y}) scale(${s * -kant} ${s})">${pstreep(d, 4.4, kl)}</g>`;
}

/* ---------- 4. monden ---------- */
const MB = '#6B1733', MTONG = '#FF7C98';
function mond(x, y, s, soort) {
  const G = (b, k = '') => `<g class="${k}" transform="translate(${x} ${y}) scale(${s})">${b}</g>`, L = (d, w = 3.6) => `<path d="${d}" fill="none" stroke="${PL}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round"/>`;
  const gat = (d, bin, w = 3.2) => { const id = 'pm' + (++PN); return `<clipPath id="${id}"><path d="${d}"/></clipPath><path d="${d}" fill="${MB}"/><g clip-path="url(#${id})">${bin}</g>${L(d, w)}`; };
  const M = {
    lachje: () => gat('M-9 0 Q0 3 9 0 Q8 11 0 11 Q-8 11 -9 0Z', `<ellipse cy="11" rx="6" ry="4.4" fill="${MTONG}"/>`),
    groot: () => gat('M-16 -2 Q0 3 16 -2 Q15 19 0 19 Q-15 19 -16 -2Z', `<path d="M-15 -4 H15 V3 Q0 7 -15 3Z" fill="#fff"/><ellipse cy="17" rx="10" ry="7" fill="${MTONG}"/>`),
    feral: () => gat('M-22 -5 Q0 1 22 -5 Q24 27 0 28 Q-24 27 -22 -5Z', `<path d="M-22 -8 H22 V1 L16 2 L12 10 L7 3 Q0 5 -7 3 L-12 10 L-16 2 L-22 1Z" fill="#fff"/><path d="M-13 30 Q-13 13 0 13 Q13 13 13 30Z" fill="${MTONG}"/><path d="M0 16 V26" stroke="#E0506F" stroke-width="2.4" stroke-linecap="round"/>`),
    praat: () => gat('M-11 -1 Q0 -4 11 -1 Q11 14 0 14 Q-11 14 -11 -1Z', `<path d="M-10 -4 H10 V2 Q0 4 -10 2Z" fill="#fff"/><ellipse cy="13" rx="7" ry="5" fill="${MTONG}"/>`),
    o: () => gat('M-7 5 Q-7 -4 0 -4 Q7 -4 7 5 Q7 14 0 14 Q-7 14 -7 5Z', `<ellipse cy="12" rx="5" ry="4" fill="${MTONG}"/>`),
    oo: () => gat('M-4.5 4 Q-4.5 -1 0 -1 Q4.5 -1 4.5 4 Q4.5 9 0 9 Q-4.5 9 -4.5 4Z', ''),
    gil: () => gat('M-12 -4 Q0 -9 12 -4 Q15 21 0 21 Q-15 21 -12 -4Z', `<ellipse cy="20" rx="9" ry="7" fill="${MTONG}"/>`),
    klein: () => L('M-8 1 Q0 9 8 1'),
    scheef: () => L('M-8 5 Q2 8 9 -1'),
    golf: () => L('M-11 5 q3.7 -6 7.3 0 t7.3 0 t7.3 0'),
    trots: () => L('M-12 0 Q-7 9 0 2 Q7 9 12 0'),
    sip: () => L('M-8 7 Q0 -1 8 7'),
    grom: () => gat('M-14 1 Q0 -5 14 1 Q15 11 0 11 Q-15 11 -14 1Z', `<path d="M-15 -4 H15 V12 H-15Z" fill="#fff"/><path d="M-9 -4 V12 M-3 -4 V12 M3 -4 V12 M9 -4 V12 M-15 4.5 H15" stroke="${PL}" stroke-width="1.8"/>`),
    tong: () => gat('M-13 -1 Q0 4 13 -1 Q12 12 0 12 Q-12 12 -13 -1Z', '') + `<path d="M-2 5 Q9 4 9 14 Q9 22 3 22 Q-3 22 -3 13Z" fill="${MTONG}" stroke="${PL}" stroke-width="2.8" stroke-linejoin="round"/>`,
    geen: () => ''
  };
  return G((M[soort] || M.lachje)(), 'f-m1') + (soort === 'geen' ? '' : G(M.praat(), 'f-m2'));
}
const bloos = (x1, x2, y, s = 1, kl = '#FF6F91', op = .5) => rond(x1, y, 9 * s, 5.4 * s, kl, op) + rond(x2, y, 9 * s, 5.4 * s, kl, op);

/* ---------- 5. armen: een elastische arm met een hand eraan ---------- */
// kies per stand waar de hand heen gaat, gerekend vanaf de schouder (kant: -1 links, 1 rechts)
const ARMEN = {
  rust: [[13, 14, 11, 33], [13, 14, 11, 33]], praat: [[22, 14, 31, 2], [20, 18, 27, 16]], juich: [[24, -4, 30, -40], [24, -4, 30, -40]],
  zwaai: [[24, -2, 28, -42], [13, 14, 11, 33]], denk: [[22, 26, 'kin'], [16, 30, -16, 26]], wijs: [[24, 6, 46, -16, 'wijs'], [25, 14, 8, 30]],
  hart: [[18, 24, 'borst'], [18, 24, 'borst']], wang: [[24, 8, 'wang'], [24, 8, 'wang']], heup: [[27, 12, 6, 30], [27, 12, 6, 30]],
  dans: [[24, -4, 26, -42], [26, 12, 34, 24]], aanval: [[26, -10, 42, -34], [30, 2, 46, -16]], schaar: [[30, 8, 26, -26], [30, 8, 26, -26]], slap: [[8, 18, 16, 42], [8, 18, 16, 42]]
};
function arm(kant, stand, o) {
  const i = kant > 0 ? 0 : 1, p = (ARMEN[stand] || ARMEN.rust)[i], mx = o.cx || 100, sx = mx + kant * o.sx, sy = o.sy, k = o.k || 1;
  let ex, ey, hs = '';
  if (typeof p[2] === 'string') { const doel = { kin: o.kin, borst: o.borst, wang: o.wang }[p[2]] || [14, o.sy + 20]; ex = mx + kant * doel[0]; ey = doel[1]; hs = p[2]; }
  else { ex = sx + kant * p[2] * k; ey = sy + p[3] * k; hs = p[4] || ''; }
  const d = `M${sx} ${sy} Q${pf(sx + kant * p[0] * k)} ${pf(sy + p[1] * k)} ${pf(ex)} ${pf(ey)}`;
  const hoek = Math.atan2(ey - (sy + p[1] * k), ex - (sx + kant * p[0] * k)) * 180 / Math.PI;
  return `<g class="f-arm ${kant > 0 ? 'f-ar' : 'f-al'}" style="transform-origin:${sx}px ${sy}px">${pstreep(d, o.w + 7)}${pstreep(d, o.w, o.kl)}${o.mouw ? mouw(sx, sy, pf(sx + kant * p[0] * k), pf(sy + p[1] * k), ex, ey, o) : ''}${o.hand(pf(ex), pf(ey), hoek, hs, kant)}</g>`;
}
// een (korte) mouw over het eerste stuk van de arm
function mouw(x0, y0, x1, y1, x2, y2, o) {
  const t = o.mt || .5, ax = x0 + (x1 - x0) * t, ay = y0 + (y1 - y0) * t, bx = x1 + (x2 - x1) * t, by = y1 + (y2 - y1) * t, d = `M${x0} ${y0} Q${pf(ax)} ${pf(ay)} ${pf(ax + (bx - ax) * t)} ${pf(ay + (by - ay) * t)}`;
  return `<circle cx="${x0}" cy="${y0}" r="${o.w / 2 + 6}" fill="${PL}"/><path d="${d}" fill="none" stroke="${PL}" stroke-width="${o.w + 12}" stroke-linecap="butt"/><circle cx="${x0}" cy="${y0}" r="${o.w / 2 + 2.5}" fill="${o.mouw}"/><path d="${d}" fill="none" stroke="${o.mouw}" stroke-width="${o.w + 5}" stroke-linecap="butt"/>`;
}
// handen
const wantje = kl => (x, y, h, hs) => hs === 'wijs'
  ? `<g transform="translate(${x} ${y}) rotate(${pf(h)})">${vorm('M-7 -7 Q2 -10 6 -5 L20 -5.5 Q25 -3 20 .5 L8 1 Q10 8 2 9 Q-8 9 -7 -7Z', kl, { w: 3.2 })}</g>`
  : `<g transform="translate(${x} ${y}) rotate(${pf(h)})">${vorm('M-7 -6 Q0 -12 7 -7 Q13 -1 9 5 Q3 11 -5 7 Q-9 1 -7 -6Z', kl, { w: 3.2 })}${pstreep('M1 -9 Q-1 -3 4 -2', 2.4)}</g>`;

/* ---------- 6. effecten om het figuur heen ---------- */
function effect(k) {
  const S = (x, y, r, i = 0, kl = '#FFD23F') => `<g class="fx-pop" style="animation-delay:${i * .12}s;transform-origin:${x}px ${y}px">${zster(x, y, r, kl, 2.2)}</g>`;
  return {
    feral: `<g class="fx-stralen" stroke="#FFD23F" stroke-width="6" stroke-linecap="round">${[...Array(12)].map((_, i) => { const a = i * Math.PI / 6 + .26, r1 = 96, r2 = i % 2 ? 114 : 108; return `<path d="M${pf(100 + Math.cos(a) * r1)} ${pf(108 + Math.sin(a) * r1)} L${pf(100 + Math.cos(a) * r2)} ${pf(108 + Math.sin(a) * r2)}"/>`; }).join('')}</g>${S(18, 40, 11)}${S(184, 34, 13, 1)}${S(12, 150, 8, 2, '#FF7CA8')}${S(190, 146, 9, 3, '#4FD1C5')}`,
    ster: S(20, 38, 10) + S(182, 32, 12, 1) + S(190, 120, 7, 2),
    hartje: `<path class="fx-zweef" d="${heartPath(170, 46, 2)}" fill="#FF5E8E" stroke="${PL}" stroke-width="2.4"/>`,
    hart: [[24, 50, 1.7], [176, 40, 2.1], [184, 96, 1.2]].map(([x, y, s], i) => `<path class="fx-zweef" style="animation-delay:${i * .4}s" d="${heartPath(x, y, s)}" fill="#FF5E8E" stroke="${PL}" stroke-width="2.4"/>`).join(''),
    denk: `<g class="fx-denk" fill="#fff" stroke="${PL}" stroke-width="2.6"><circle cx="160" cy="52" r="4.5"/><circle cx="171" cy="38" r="6.5"/><circle cx="183" cy="18" r="10"/></g>`,
    zzz: `<g class="fx-zweef" fill="none" stroke-linecap="round" stroke-linejoin="round"><path d="M154 44 h17 l-17 19 h17 M176 14 h13 l-13 15 h13" stroke="${PL}" stroke-width="9"/><path d="M154 44 h17 l-17 19 h17 M176 14 h13 l-13 15 h13" stroke="#8FC1FF" stroke-width="4.6"/></g>`,
    glim: `<path class="fx-pop" style="transform-origin:170px 48px" d="M170 30 Q172 46 188 48 Q172 50 170 66 Q168 50 152 48 Q168 46 170 30Z" fill="#fff" stroke="${PL}" stroke-width="2.4"/>`,
    noot: `<g class="fx-zweef" fill="#7A5CFF" stroke="${PL}" stroke-width="2.4"><path d="M20 62 V34 L36 30 V56" fill="none" stroke-width="4"/><circle cx="15" cy="63" r="6"/><circle cx="31" cy="57" r="6"/></g><g class="fx-zweef" style="animation-delay:.5s" fill="#FF7CA8" stroke="${PL}" stroke-width="2.4"><path d="M182 50 V22 q9 4 8 13" fill="none" stroke-width="4"/><circle cx="177" cy="51" r="6"/></g>`,
    druppel: `<path class="fx-drup" d="M160 40 Q173 58 168 68 Q160 78 152 68 Q147 58 160 40Z" fill="#7FD3F7" stroke="${PL}" stroke-width="2.6"/>`,
    stoom: `<g class="fx-pop" fill="#fff" stroke="${PL}" stroke-width="2.8"><path d="M24 58 q-10 -2 -8 -11 q-2 -10 9 -9 q8 -6 12 3 q7 6 -2 13 q-4 6 -11 4Z"/><path d="M176 58 q10 -2 8 -11 q2 -10 -9 -9 q-8 -6 -12 3 q-7 6 2 13 q4 6 11 4Z"/></g>`,
    roep: `<g class="fx-pop" style="transform-origin:178px 40px" fill="#FF4D5E" stroke="${PL}" stroke-width="2.8"><path d="M172 14 h13 l-3 28 h-7Z"/><circle cx="178.500" cy="53" r="5"/></g>`,
    lamp: `<g class="fx-pop" style="transform-origin:176px 32px" stroke="${PL}" stroke-width="2.8" stroke-linejoin="round"><circle cx="176" cy="26" r="15" fill="#FFD23F"/><path d="M169 41 h14 v9 h-14Z" fill="#B9A7E8"/><path d="M171 28 l3 -5 l4 6 l3 -5" fill="none" stroke="#fff"/></g>`,
    klap: `<path class="fx-pop" style="transform-origin:100px 70px" d="M30 44 l10 12 l14 -12 l0 17 l16 4 l-14 9 l7 15 l-16 -5 l-7 15 l-6 -16 l-16 3 l10 -13 l-14 -8 l16 -5Z" fill="#FFD23F" stroke="${PL}" stroke-width="3" stroke-linejoin="round"/>`,
    duizel: `<g class="fx-duizel" style="transform-origin:100px 26px"><ellipse cx="100" cy="26" rx="46" ry="12" fill="none" stroke="#FFD23F" stroke-width="3" stroke-dasharray="5 8"/>${zster(56, 26, 9, '#FFD23F', 2.2)}${zster(140, 32, 9, '#FF7CA8', 2.2)}${zster(108, 14, 7, '#4FD1C5', 2.2)}</g>`
  }[k] || '';
}

/* ---------- 7. samenbouwen ---------- */
const FIG = {};     // id -> { n, teken(st, o), ... } — gevuld in ploeg-figuren.js en ploeg-bijrollen.js
function figuur(id, stand = 'blij', cls = '', o = {}) {
  const F = FIG[id]; if (!F) return '';
  const st = Object.assign({ naam: stand }, STAND[stand] || STAND.blij, (F.st || {})[stand] || {});
  const d = F.teken(st, o), gx = (F.g || {}), O = Object.assign({ x1: 74, x2: 126, y: 92, s: 1.15, kl: '#7A4A1E', by: 24 }, gx.o || {}, d.o || {}), M = Object.assign({ x: 100, y: 120, s: 1 }, gx.m || {}, d.m || {});
  const ogen = d.ogen != null ? d.ogen : `<g class="f-ogen">${oog(O.x1, O.y1 || O.y, O.s1 || O.s, O.kl, st.o, -1, O)}${oog(O.x2, O.y, O.s, O.kl, st.o, 1, O)}</g>`;
  const br = d.brauw != null ? d.brauw : brauw(O.x1, (O.y1 || O.y) - O.by * (O.s1 || O.s), O.s, st.b, -1, O.bk) + brauw(O.x2, O.y - O.by * O.s, O.s, st.b, 1, O.bk);
  const mo = d.mond != null ? d.mond : mond(M.x, M.y, M.s, st.m);
  const A = F.arm && Object.assign({}, F.arm, d.arm || {}), ar = A && !d.armen ? [arm(-1, st.a, A), arm(1, st.a, A)] : d.armen || ['', ''];
  const voorArm = A && A.voor !== false;
  return `<svg class="fig p-${id} s-${stand} ${cls}" data-fig="${id}" data-stand="${stand}"${Object.keys(o).length ? ` data-o='${JSON.stringify(o)}'` : ''} viewBox="${o.vb || F.vb || '0 0 200 230'}" role="img" aria-label="${F.n}">${o.schaduw === 0 ? '' : rond(100, F.gy || 219, F.sch || 48, 6.5, '#1A0F38', .18, 'class="f-grond"')}<g class="f-alles"${F.draai ? ` transform="rotate(180 100 ${F.draai})"` : ''}><g class="f-lijf">${d.achter || ''}${voorArm ? '' : ar.join('')}${d.lijf || ''}${voorArm && st.a !== 'wang' && st.a !== 'denk' ? ar.join('') : ''}</g><g class="f-kop">${d.kopAchter || ''}${d.hoofd || ''}${ogen}${br}${d.voorMond || ''}<g class="f-mond" style="transform-origin:${M.x}px ${M.y}px">${mo}</g>${d.kopVoor || ''}</g>${voorArm && (st.a === 'wang' || st.a === 'denk') ? `<g class="f-lijf">${ar.join('')}</g>` : ''}${d.voor || ''}</g>${st.fx ? `<g class="f-fx">${effect(st.fx)}</g>` : ''}</svg>`;
}
