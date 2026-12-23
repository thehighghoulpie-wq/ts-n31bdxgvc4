'use strict';
/* =====================================================================
   Avontuur – kunst en geluid
   Figuren op het toneel (getekend in ploeg-figuren.js), decors,
   vonken en kruimels, en knapperige geluiden.
   Alles wordt hier getekend of uitgerekend: geen plaatjes of geluiden van buiten.
   ===================================================================== */

/* ---------- 1. wie doet er mee ---------- */
// naam, kleur en piepstem komen uit het register van de ploeg (cast.js)
const AVWIE = Object.fromEntries(PLOEG.map(p => [p.id, { n: p.name, c: p.col, toon: p.toon }]));

/** Het figuur w in stemming m. o = extra's (Sok gladder, Baron Gum kleiner, Harrie groen…). */
function avFig(w, m = 'blij', cls = '', o = {}) {
  const extra = Object.assign(w === 'sok' ? { glad: (D.av && D.av.glad) || 0 } : w === 'gum' && AVR.warRest != null ? { rest: AVR.warRest } : {}, o);
  return `<div class="av-fig wie-${w} m-${m} ${cls}"><div class="av-lijf">${w === 'ik' ? avatarSVG(look(), m === 'lach' ? 'lach' : 'blij') : figuur(w, m, '', extra)}</div></div>`;
}

/* ---------- 2. decors ---------- */
const AVDECOR = {
  keuken: () => `<rect width="1200" height="800" fill="#FFE3C2"/><g fill="#FFD6A8">${[0, 1, 2, 3, 4, 5].map(i => `<rect x="${i * 210}" width="105" height="560"/>`).join('')}</g>
    <rect x="90" y="70" width="250" height="220" rx="24" fill="#fff"/><rect x="106" y="86" width="218" height="188" rx="14" fill="#8FDCF5"/><circle cx="270" cy="130" r="26" fill="#FFD95A"/><path d="M106 230 Q170 196 230 232 T324 224 V274 H106Z" fill="#5FC98F"/><path d="M215 86 v188 M106 180 h218" stroke="#fff" stroke-width="10"/><path d="M84 66 Q130 130 92 200 L84 66 M346 66 Q300 130 338 200Z" fill="#FF8A8A"/>
    <g><rect x="860" y="60" width="290" height="16" rx="8" fill="#B9774A"/><rect x="884" y="14" width="40" height="46" rx="8" fill="#F26D6D"/><rect x="938" y="0" width="34" height="60" rx="8" fill="#5BB7E8"/><rect x="988" y="20" width="50" height="40" rx="8" fill="#FFC94D"/><path d="M1062 60 q-6 -46 24 -46 q30 0 24 46z" fill="#7ED09A"/></g>
    <g transform="translate(880 250)"><rect width="260" height="330" rx="30" fill="#D9694B"/><rect x="24" y="100" width="212" height="170" rx="80" fill="#6B2F26"/><path class="av-oven" d="M60 262 Q70 190 100 222 Q110 160 140 214 Q166 180 200 262Z" fill="#FFB13D"/><path d="M88 262 Q98 220 124 240 Q140 206 168 262Z" fill="#FFE27A"/><rect x="-14" y="66" width="288" height="26" rx="13" fill="#F3A27F"/></g>
    <rect y="560" width="1200" height="240" fill="#C98A5B"/><rect y="560" width="1200" height="22" fill="#E6B07C"/><g stroke="#B27547" stroke-width="6">${[1, 2, 3, 4, 5].map(i => `<path d="M${i * 220 - 60} 582 L${i * 250 - 160} 800"/>`).join('')}</g>`,
  markt: () => `<rect width="1200" height="800" fill="#7FD6F2"/><circle cx="1010" cy="110" r="58" fill="#FFE07A"/><path d="M0 420 Q300 380 600 420 T1200 410 V800 H0Z" fill="#33B7C9"/>
    ${[['#F9A03F', 60], ['#F0608A', 250], ['#58C08B', 440], ['#6C8CF0', 630], ['#F7C948', 820], ['#E8743B', 1010]].map(([c, x], i) => `<g transform="translate(${x} ${i % 2 ? 190 : 220})"><path d="M0 60 Q20 50 26 26 Q40 10 76 6 Q112 10 126 26 Q132 50 152 60Z" fill="#fff"/><rect y="60" width="152" height="330" fill="${c}"/><path d="M8 60 h136" stroke="#fff" stroke-width="9"/>${[0, 1].map(r => [0, 1].map(k => `<g transform="translate(${24 + k * 64} ${92 + r * 100})"><rect width="40" height="58" rx="5" fill="#fff"/><rect x="6" y="6" width="28" height="46" fill="#3B6FA8"/><path d="M20 6 v46" stroke="#fff" stroke-width="4"/></g>`).join('')).join('')}</g>`).join('')}
    <rect y="570" width="1200" height="230" fill="#F2D9A8"/><rect y="570" width="1200" height="16" fill="#fff" opacity=".6"/><g fill="#E3C48B">${[80, 330, 610, 860, 1090].map((x, i) => `<ellipse cx="${x}" cy="${660 + (i % 2) * 60}" rx="60" ry="10"/>`).join('')}</g>`,
  strand: () => `<rect width="1200" height="800" fill="#8FE0F7"/><circle cx="180" cy="120" r="64" fill="#FFE58A"/><g fill="#fff" opacity=".9"><path d="M700 130 q20 -46 66 -34 q22 -34 62 -8 q50 -8 46 42z"/><path d="M380 210 q16 -36 50 -26 q18 -26 48 -6 q38 -6 36 32z"/></g>
    <path d="M0 360 H1200 V620 H0Z" fill="#2FB4CC"/><g class="av-golf" fill="none" stroke="#BDF0F5" stroke-width="9" stroke-linecap="round"><path d="M60 410 q30 -18 60 0 t60 0 M520 440 q30 -18 60 0 t60 0 M930 400 q30 -18 60 0 t60 0"/></g><path d="M0 560 Q300 500 640 560 T1200 540 V800 H0Z" fill="#FCE4AE"/><path d="M0 560 Q300 500 640 560 T1200 540 V566 Q900 590 640 586 T0 588Z" fill="#fff" opacity=".7"/>
    <g transform="translate(1010 170)"><path d="M58 430 Q20 240 76 40 L100 46 Q66 240 96 430Z" fill="#A8744A"/>${[-150, -100, -40, 20].map(r => `<path d="M88 44 Q150 -14 220 26 Q150 24 88 60Z" transform="rotate(${r} 88 48)" fill="#3DAE6E"/>`).join('')}<circle cx="78" cy="66" r="14" fill="#7A4A2A"/><circle cx="104" cy="70" r="14" fill="#8A5632"/></g><g fill="#F6A6B8"><path d="M130 690 l12 -28 l12 28 l28 2 l-22 18 l8 28 l-26 -16 l-26 16 l8 -28 l-22 -18z"/></g>`,
  werk: () => `<rect width="1200" height="800" fill="#CDE9DC"/><g fill="#BFE0D1">${[0, 1, 2, 3, 4, 5, 6].map(i => `<rect x="${i * 180}" y="${(i % 2) * 60}" width="150" height="90" rx="10"/>`).join('')}</g>
    <g transform="translate(80 90)"><rect width="330" height="230" rx="18" fill="#2F6B55"/><rect x="-10" y="-10" width="350" height="250" rx="22" fill="none" stroke="#C08A55" stroke-width="18"/><g fill="none" stroke="#fff" stroke-width="5" stroke-linecap="round" opacity=".85"><path d="M40 60 h70 M75 26 v68"/><circle cx="210" cy="70" r="36"/><path d="M210 70 V34 M210 70 l28 18"/><path d="M40 170 q30 -50 60 0 t60 0 t60 0"/></g></g>
    <g class="av-tandwiel" transform="translate(1040 150)"><g fill="#F2B84B">${[0, 45, 90, 135].map(r => `<rect x="-18" y="-96" width="36" height="192" rx="8" transform="rotate(${r})"/>`).join('')}<circle r="74"/></g><circle r="30" fill="#CDE9DC"/></g>
    <g transform="translate(820 330)"><path d="M40 0 h60 v70 l50 110 q10 30 -24 30 h-112 q-34 0 -24 -30 l50 -110z" fill="#fff" opacity=".85"/><path d="M14 130 h112 l24 50 q8 26 -24 26 h-112 q-32 0 -24 -26z" fill="#8C6BF0"/><g class="av-bub" fill="#fff" opacity=".8"><circle cx="56" cy="160" r="8"/><circle cx="90" cy="176" r="6"/><circle cx="74" cy="138" r="5"/></g></g>
    <rect y="560" width="1200" height="240" fill="#A9774F"/><rect y="548" width="1200" height="30" rx="8" fill="#C99466"/>`,
  toren: () => `<rect width="1200" height="800" fill="#3E3378"/><g fill="#4A3D8C">${[0, 1, 2, 3, 4, 5].map(i => `<path d="M${i * 210 + 20} 560 V170 q0 -90 85 -90 q85 0 85 90 V560Z"/>`).join('')}</g>
    ${[60, 270, 690, 900].map((x, j) => `<g transform="translate(${x} 200)">${[0, 1, 2].map(r => `<rect y="${r * 116 + 92}" width="230" height="14" fill="#B47A4D"/>${[0, 1, 2, 3, 4, 5].map(b => `<rect x="${8 + b * 36}" y="${r * 116 + 92 - 60 - ((b * 7 + r * 5 + j) % 4) * 7}" width="28" height="${60 + ((b * 7 + r * 5 + j) % 4) * 7}" rx="4" fill="${['#F0716B', '#5BB7E8', '#FFC94D', '#7ED09A', '#C58CF0', '#F59BC1'][(b + r + j) % 6]}"/>`).join('')}`).join('')}</g>`).join('')}
    <circle cx="595" cy="210" r="112" fill="#FFE9B0"/><circle cx="640" cy="184" r="96" fill="#5748A6"/><g fill="#fff"><circle cx="660" cy="170" r="5"/><circle cx="700" cy="220" r="4"/><circle cx="640" cy="250" r="4"/></g><circle cx="595" cy="210" r="118" fill="none" stroke="#B47A4D" stroke-width="16"/>
    <rect y="560" width="1200" height="240" fill="#6A4FA8"/><ellipse cx="600" cy="660" rx="520" ry="80" fill="#8465C9"/><ellipse cx="600" cy="660" rx="430" ry="58" fill="none" stroke="#FFD97A" stroke-width="6" stroke-dasharray="4 26" stroke-linecap="round"/>`,
  bos: () => `<rect width="1200" height="800" fill="#BFEBD0"/><g fill="#8AD1A6"><path d="M0 330 Q200 200 420 320 T860 300 T1200 330 V600 H0Z"/></g>${[90, 330, 860, 1090].map((x, i) => `<g transform="translate(${x} ${i % 2 ? 90 : 140})"><path d="M-22 480 Q-8 300 -26 200 L30 200 Q14 300 28 480Z" fill="#96694A"/><circle cx="0" cy="130" r="112" fill="#4DB37C"/><circle cx="-70" cy="180" r="70" fill="#43A570"/><circle cx="76" cy="176" r="74" fill="#5AC18A"/><g fill="#FFD86B"><circle cx="-40" cy="110" r="7"/><circle cx="36" cy="80" r="6"/><circle cx="66" cy="170" r="7"/></g></g>`).join('')}
    <path d="M0 570 Q400 520 760 570 T1200 560 V800 H0Z" fill="#6CC98C"/><path d="M430 800 Q560 660 540 560 L640 560 Q680 680 800 800Z" fill="#F0DDAF"/><g>${[[200, 640], [980, 660], [300, 730]].map(([x, y]) => `<g transform="translate(${x} ${y})"><path d="M-10 0 h20 v26 h-20z" fill="#fff"/><path d="M-32 2 Q0 -48 32 2Z" fill="#F26D6D"/><circle cx="-10" cy="-14" r="5" fill="#fff"/><circle cx="10" cy="-10" r="4" fill="#fff"/></g>`).join('')}</g>`,
  nacht: () => `<rect width="1200" height="800" fill="#1E1A4B"/><rect y="300" width="1200" height="300" fill="#2E2670" opacity=".7"/><g fill="#fff">${Array.from({ length: 46 }, (_, i) => `<circle cx="${(i * 271) % 1200}" cy="${(i * 97) % 480}" r="${1.5 + (i % 4)}" opacity="${.4 + (i % 5) * .12}"/>`).join('')}</g><circle cx="930" cy="150" r="80" fill="#FFEFB8"/><circle cx="966" cy="130" r="68" fill="#1E1A4B"/>
    <g transform="translate(600 640)"><path d="M-470 0 Q0 -90 470 0 Q300 130 0 150 Q-300 130 -470 0Z" fill="#4C3F9B"/><path d="M-470 0 Q0 -90 470 0 Q0 70 -470 0Z" fill="#6FBF8E"/></g><g fill="#fff" opacity=".12"><path d="M60 520 q40 -80 120 -56 q50 -60 110 -8 q80 -4 70 64z"/><path d="M850 480 q30 -66 100 -46 q40 -50 90 -8 q66 -4 60 54z"/></g>`
};
const avDecor = n => `<svg class="av-decor" viewBox="0 0 1200 800" preserveAspectRatio="xMidYMax slice" aria-hidden="true">${(AVDECOR[n] || AVDECOR.werk)()}</svg>`;

/* ---------- 3. vonken, kruimels en confetti ---------- */
const AVFX = { d: [], raf: 0 };
function avFx(soort, el, n) {
  if (!D.settings.anim) return;
  let cv = $('#avfx'); if (!cv) { cv = document.createElement('canvas'); cv.id = 'avfx'; cv.setAttribute('aria-hidden', 'true'); document.body.appendChild(cv); }
  if (cv.width !== innerWidth || cv.height !== innerHeight) { cv.width = innerWidth; cv.height = innerHeight; }
  const r = el && el.getBoundingClientRect ? el.getBoundingClientRect() : { left: innerWidth / 2, top: innerHeight * .4, width: 0, height: 0 };
  const x0 = r.left + r.width / 2, y0 = r.top + r.height / 2;
  const P = {
    kruim: [14, ['#E7B26A', '#C9853D', '#FFD98A'], 5, .32, 8], vonk: [20, ['#FFD23F', '#FFF1A8', '#FF9EC4', '#8FD3FF'], 8, .12, 7], vuur: [22, ['#FF7A2F', '#FFB13D', '#FFE27A', '#F2513B'], 6, -.16, 9],
    feest: [90, ['#FF5E8E', '#FFC93C', '#4FC8A4', '#6C8CF0', '#B18CF0', '#fff'], 15, .3, 9], rook: [10, ['#C9C3DC', '#E4DFF2'], 2.4, -.05, 16], water: [16, ['#6CC8F5', '#BDEBFF'], 6, .3, 6]
  }[soort] || [12, ['#FFD23F'], 6, .2, 6];
  const m = Math.min(n || P[0], 140);
  for (let i = 0; i < m; i++) { const a = Math.random() * 6.283, v = P[2] * (.35 + Math.random()); AVFX.d.push({ x: x0 + (Math.random() - .5) * r.width * .5, y: y0 + (Math.random() - .5) * r.height * .4, vx: Math.cos(a) * v, vy: Math.sin(a) * v - (soort === 'feest' ? 7 : 2), g: P[3], s: P[4] * (.5 + Math.random() * .8), c: kies(P[1]), l: 1, f: .014 + Math.random() * .014, r: Math.random() * 6, w: (Math.random() - .5) * .3, k: soort }); }
  if (AVFX.d.length > 320) AVFX.d.splice(0, AVFX.d.length - 320);
  if (AVFX.raf) return;
  const g = cv.getContext('2d'), stap = () => {
    g.clearRect(0, 0, cv.width, cv.height);
    AVFX.d = AVFX.d.filter(p => (p.l -= p.f) > 0 && p.y < cv.height + 30);
    for (const p of AVFX.d) {
      p.x += p.vx; p.y += p.vy; p.vy += p.g; p.vx *= .985; p.r += p.w; g.globalAlpha = Math.min(1, p.l * 1.8); g.fillStyle = p.c;
      g.save(); g.translate(p.x, p.y); g.rotate(p.r);
      if (p.k === 'feest') g.fillRect(-p.s / 2, -p.s / 3, p.s, p.s * .66);
      else if (p.k === 'vonk') { g.beginPath(); for (let i = 0; i < 8; i++) { const q = i * .785, t = i % 2 ? p.s * .35 : p.s; g.lineTo(Math.cos(q) * t, Math.sin(q) * t); } g.fill(); }
      else { g.beginPath(); g.arc(0, 0, p.s * (p.k === 'rook' ? 1.6 - p.l * .6 : p.k === 'vuur' ? p.l : 1), 0, 6.283); g.fill(); }
      g.restore();
    }
    g.globalAlpha = 1; AVFX.raf = AVFX.d.length ? requestAnimationFrame(stap) : 0; if (!AVFX.raf) g.clearRect(0, 0, cv.width, cv.height);
  };
  AVFX.raf = requestAnimationFrame(stap);
}

/* ---------- 4. geluid (alles uitgerekend, geen bestanden) ---------- */
const AVG = (() => {
  let ruis = null;
  const c = () => { if (!D.settings.sound) return null; try { if (!AC) AC = new (window.AudioContext || window.webkitAudioContext)(); if (AC.state === 'suspended') AC.resume(); return AC; } catch (e) { return null; } };
  const noot = (f, t = 0, d = .2, vol = .08, type = 'triangle', f2) => {
    const x = c(); if (!x) return; const o = x.createOscillator(), g = x.createGain(), s = x.currentTime + t;
    o.type = type; o.frequency.setValueAtTime(f, s); if (f2) o.frequency.exponentialRampToValueAtTime(f2, s + d);
    g.gain.setValueAtTime(.0001, s); g.gain.exponentialRampToValueAtTime(vol, s + .008); g.gain.exponentialRampToValueAtTime(.0001, s + d); o.connect(g).connect(x.destination); o.start(s); o.stop(s + d + .02);
  };
  const zucht = (t, d, f, q, vol, f2, type = 'bandpass') => {
    const x = c(); if (!x) return; if (!ruis) { ruis = x.createBuffer(1, x.sampleRate, x.sampleRate); const b = ruis.getChannelData(0); for (let i = 0; i < b.length; i++) b[i] = Math.random() * 2 - 1; }
    const n = x.createBufferSource(), fl = x.createBiquadFilter(), g = x.createGain(), s = x.currentTime + t; n.buffer = ruis; n.loop = true;
    fl.type = type; fl.Q.value = q; fl.frequency.setValueAtTime(f, s); if (f2) fl.frequency.exponentialRampToValueAtTime(f2, s + d);
    g.gain.setValueAtTime(.0001, s); g.gain.exponentialRampToValueAtTime(vol, s + .01); g.gain.exponentialRampToValueAtTime(.0001, s + d); n.connect(fl).connect(g).connect(x.destination); n.start(s, Math.random()); n.stop(s + d + .02);
  };
  const bel = (f, t, vol = .07) => { noot(f, t, .5, vol, 'sine'); noot(f * 2, t, .28, vol * .4, 'sine'); noot(f * 3.01, t, .12, vol * .2, 'sine'); };
  return {
    tik: () => { zucht(0, .03, 2600, 2, .12); noot(520, 0, .05, .04); },
    plop: () => noot(260, 0, .11, .1, 'sine', 720),
    snij: () => { zucht(0, .16, 1200, 3, .22, 6500); noot(1900, .05, .1, .025, 'sawtooth', 900); },
    hap: () => { [0, .09, .17].forEach((t, i) => zucht(t, .07, 1100 - i * 180, 1.4, .3)); noot(140, .02, .09, .07, 'sine', 90); },
    hik: () => { noot(330, 0, .1, .11, 'sine', 980); noot(700, .1, .07, .05, 'sine', 300); },
    vuur: () => { zucht(0, .5, 300, .8, .28, 1500, 'lowpass'); },
    pfff: () => zucht(0, .35, 3000, 1, .14, 500),
    draai: () => { zucht(0, .025, 1800, 4, .16); noot(240, 0, .03, .04, 'square'); },
    leg: () => { noot(190, 0, .08, .11, 'sine', 120); zucht(0, .04, 900, 1, .12); },
    goed: (n = 1) => { const b = 523 * Math.pow(1.0595, Math.min(7, n - 1)); [1, 1.26, 1.5, 2].forEach((k, i) => bel(b * k, i * .07)); zucht(.2, .3, 5000, 1, .03, 9000); },
    bijna: () => { noot(392, 0, .16, .07, 'triangle'); noot(330, .14, .24, .07, 'triangle'); },
    boing: () => { noot(160, 0, .32, .1, 'sine', 420); noot(420, .12, .2, .05, 'sine', 200); },
    tover: () => [659, 784, 988, 1175, 1319, 1568].forEach((f, i) => bel(f, i * .055, .045)),
    trom: () => { for (let i = 0; i < 12; i++) zucht(i * .055, .05, 320, 1, .05 + i * .012); },
    feest: () => { [[523, 0], [523, .12], [523, .24], [698, .36], [880, .54], [784, .7], [1047, .86]].forEach(([f, t]) => { noot(f, t, .26, .07, 'square'); noot(f / 2, t, .26, .07, 'triangle'); bel(f, t, .04); }); zucht(.86, .7, 6000, .7, .07, 3000); },
    boer: () => { for (let i = 0; i < 9; i++) noot(95 + (i % 3) * 14, i * .06, .08, .1, 'sawtooth', 70); },
    donder: () => { zucht(0, .7, 220, .6, .32, 60, 'lowpass'); noot(70, 0, .5, .12, 'sine', 38); }
  };
})();
