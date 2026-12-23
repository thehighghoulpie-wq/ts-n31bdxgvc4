/* =====================================================================
   TOVERDUEL (v25): een vriendelijk spreukengevecht met vragen.
   Geleerd van ons eigen robotspel Bolt Rumble:
   - poses met aanloop, uitstoot en terugveren (zoals tekenfilm-animatie)
   - een korte "hit-stop" en een witte flits op wie geraakt wordt
   - zwevende getallen, een combo-meter en een superspreuk
   - GBA-achtige vensters met een ▶ cursor en tekst die letter voor letter verschijnt
   - geluid en muziek die we zelf maken met Web Audio (geen bestanden)
   Kindvriendelijk: je kunt niet verliezen. Een fout vangt je schild op en je ziet
   meteen het goede antwoord. Een verslagen ondeugniet wordt je vriendje.
   ===================================================================== */
// De Etui-bende: spullen uit een vergeten etui, tot leven gekomen. val = hoe ze verliezen (zo gênant mogelijk), dank = daarna
const DUEL_FOES = [
  { id: 'prop', hp: 4, val: 'O nee! Prop vouwt open. Er staat een tekening van een pony op.', dank: 'Jij hangt hem op de koelkast. Hij huilt van geluk.' },
  { id: 'vlek', hp: 4, val: 'Vlek schrikt zich een hoedje en wordt van schrik… roze met stipjes.', dank: 'Hij vindt het eigenlijk best mooi staan.' },
  { id: 'poef', hp: 5, val: 'HATSJOE! Poef niest zichzelf het lokaal uit.', dank: 'Hij komt terug met een zakdoek. En met sorry.' },
  { id: 'plak', hp: 5, val: 'Plak plakt vast aan zijn eigen neus en rolt zich helemaal af.', dank: 'Jij rolt hem weer netjes op. Hij laat je niet meer los.' },
  { id: 'knoop', hp: 6, val: 'Knoop struikelt over zichzelf en wordt per ongeluk een schattig strikje.', dank: 'Hij durft niet te zeggen dat hij het leuk vindt.' },
  { id: 'nietes', hp: 6, val: '"Nietes! Nietes! WELLES! …Wacht." Nietes heeft van zichzelf verloren.', dank: 'Hij oefent nu op het woord "misschien".' },
  { id: 'scherp', hp: 7, val: 'Scherp hapt in zijn eigen staart. Au. Nu heeft hij een krulletje.', dank: 'Hij slijpt voortaan alleen nog potloden. Beloofd.' },
  { id: 'rinkel', hp: 8, val: 'TRRR… rrr… zzz. Rinkel valt midden in het gevecht in slaap.', dank: 'Jij zet hem goed. Voor het eerst in zijn leven loopt hij gelijk.' }];
DUEL_FOES.forEach(f => { f.name = WIE[f.id].name; });
const foeSVG = (f, stand = 'blij', cls = '') => figuur(f.id, stand, 'pet ' + cls);
const foeStand = (stand, ms) => { const el = $('#dfoe .fig'); if (!el) return; const n = figZet(el, stand); clearTimeout(DS.ft); if (ms) DS.ft = setTimeout(() => { if (n.isConnected) figZet(n, DS.hp <= 1 ? 'zweet' : 'blij'); }, ms); };
const DS = { on: false };   // toestand van het duel

/* ---------- geluid (eigen synth, zacht en in één toonladder) ---------- */
const DSFX = (() => {
  let ac = null, master = null, noiseBuf = null, mus = null, musT = null, step = 0, nextT = 0;
  const ok = () => D.settings.sound !== false;
  const ctx = () => {
    if (!ok()) return null;
    if (!ac) {
      const A = window.AudioContext || window.webkitAudioContext; if (!A) return null;
      ac = new A(); master = ac.createGain(); master.gain.value = .22;
      const comp = ac.createDynamicsCompressor(); master.connect(comp); comp.connect(ac.destination);   // begrenzer: nooit te hard
      noiseBuf = ac.createBuffer(1, ac.sampleRate * .6, ac.sampleRate); const d = noiseBuf.getChannelData(0); for (let i = 0; i < d.length; i++) d[i] = Math.random() * 2 - 1;
    }
    if (ac.state === 'suspended') ac.resume(); return ac;
  };
  const hz = n => 440 * 2 ** ((n - 69) / 12);
  const tone = ({ type = 'triangle', f0 = 440, f1 = f0, dur = .12, vol = .4, at = 0, dest }) => {
    const a = ctx(); if (!a) return; const t = a.currentTime + at, o = a.createOscillator(), g = a.createGain();
    o.type = type; o.frequency.setValueAtTime(f0, t); if (f1 !== f0) o.frequency.exponentialRampToValueAtTime(Math.max(30, f1), t + dur);
    g.gain.setValueAtTime(vol, t); g.gain.exponentialRampToValueAtTime(.001, t + dur); o.connect(g).connect(dest || master); o.start(t); o.stop(t + dur + .03);
  };
  const noise = ({ dur = .2, vol = .3, at = 0, lo = 300, hi = 3000, up = true }) => {
    const a = ctx(); if (!a) return; const t = a.currentTime + at, s = a.createBufferSource(), f = a.createBiquadFilter(), g = a.createGain();
    s.buffer = noiseBuf; f.type = 'bandpass'; f.Q.value = .9; f.frequency.setValueAtTime(up ? lo : hi, t); f.frequency.exponentialRampToValueAtTime(up ? hi : lo, t + dur);
    g.gain.setValueAtTime(vol, t); g.gain.exponentialRampToValueAtTime(.001, t + dur); s.connect(f).connect(g).connect(master); s.start(t); s.stop(t + dur + .03);
  };
  // steelpan-achtig: sinus plus een zachte boventoon, in D groot pentatonisch
  const pan = (n, at = 0, vol = .32, dur = .5) => { tone({ type: 'sine', f0: hz(n), dur, vol, at }); tone({ type: 'sine', f0: hz(n + 12) * 1.004, dur: dur * .5, vol: vol * .25, at }); };
  const PENTA = [62, 64, 66, 69, 71, 74, 76, 78, 81, 83, 86];
  return {
    blip: () => tone({ type: 'square', f0: 1300, dur: .025, vol: .05 }),
    move: () => tone({ f0: 900, f1: 1100, dur: .05, vol: .16 }),
    pick: () => pan(81, 0, .22, .18),
    whoosh: () => noise({ dur: .22, vol: .22, lo: 400, hi: 3200 }),
    cast: (combo = 0) => { const b = Math.min(combo, 5); [0, 1, 2].forEach(i => pan(PENTA[b + i * 2], i * .06, .26, .35)); },
    hit: () => { tone({ type: 'triangle', f0: 180, f1: 60, dur: .2, vol: .45 }); noise({ dur: .12, vol: .18, lo: 800, hi: 4000 }); },
    shield: () => { tone({ type: 'sine', f0: 500, f1: 1100, dur: .3, vol: .2 }); pan(74, .05, .15, .3); },
    puff: () => noise({ dur: .35, vol: .16, lo: 200, hi: 1400, up: false }),
    almost: () => { pan(69, 0, .2, .3); pan(66, .14, .2, .4); },
    superr: () => { [62, 66, 69, 74, 78, 81, 86].forEach((n, i) => pan(n, i * .05, .22, .5)); noise({ dur: .6, vol: .14, lo: 400, hi: 5000 }); },
    poof: () => { noise({ dur: .4, vol: .2, lo: 300, hi: 4000 }); [86, 83, 81, 78].forEach((n, i) => pan(n, .1 + i * .06, .16, .3)); },
    win: () => { [74, 78, 81, 86, 0, 81, 86].forEach((n, i) => n && pan(n, i * .12, .26, .45)); [50, 54, 57].forEach((n, i) => tone({ type: 'triangle', f0: hz(n), dur: .5, vol: .2, at: i * .24 })); },
    music(on) {
      if (mus) { clearInterval(musT); try { mus.gain.setTargetAtTime(0, ac.currentTime, .1); } catch (e) { } mus = null; }
      if (!on) return; const a = ctx(); if (!a) return;
      mus = a.createGain(); mus.gain.value = .5; mus.connect(master); step = 0; nextT = a.currentTime + .1;
      const LEAD = [74, 0, 78, 0, 81, 0, 78, 76, 74, 0, 71, 0, 69, 0, 0, 0, 71, 0, 74, 0, 76, 0, 74, 71, 69, 0, 66, 0, 69, 0, 0, 0], ROOT = [50, 47, 43, 45];
      const sched = () => {
        if (!mus || a.state !== 'running') return; const dt = 60 / 100 / 4;
        if (nextT < a.currentTime - .2) nextT = a.currentTime + .05;
        while (nextT < a.currentTime + .25) {
          const n = LEAD[step % 32], bar = Math.floor(step / 16) % 4;
          if (n) { tone({ type: 'sine', f0: hz(n), dur: dt * 2.2, vol: .09, at: nextT - a.currentTime, dest: mus }); }
          if (step % 4 === 0) tone({ type: 'triangle', f0: hz(ROOT[bar]), dur: dt * 3, vol: .12, at: nextT - a.currentTime, dest: mus });
          if (step % 4 === 2) noise({ dur: .05, vol: .04, lo: 3000, hi: 7000, at: nextT - a.currentTime });
          step++; nextT += dt;
        }
      };
      musT = setInterval(sched, 50); sched();
    }
  };
})();

/* ---------- beweging: eigen kleine tween-motor (alleen transform) ---------- */
const DANIM = () => !!D.settings.anim;
const dwait = ms => new Promise(r => setTimeout(r, DANIM() ? ms : 0));
const EASE = {
  out: q => 1 - (1 - q) * (1 - q), in: q => q * q, inout: q => q * q * (3 - 2 * q),
  back: q => { const c = 1.7; return 1 + (c + 1) * (q - 1) ** 3 + c * (q - 1) ** 2; },
  spring: q => 1 - Math.cos(q * Math.PI * 2.5) * Math.exp(-6 * q)   // schiet iets door en veert terug
};
function actor(el) { return { el, x: 0, y: 0, sx: 1, sy: 1, r: 0, flip: 1 }; }
function paint(a) { a.el.style.transform = `translate(${a.x}px, ${a.y}px) rotate(${a.r}deg) scale(${a.sx * a.flip}, ${a.sy})`; }
function go(a, to, ms = 250, ease = EASE.out) {
  if (!DANIM() || !a.el.isConnected) { Object.assign(a, to); paint(a); return Promise.resolve(); }
  const from = {}; for (const k in to) from[k] = a[k];
  return new Promise(res => {
    const t0 = performance.now();
    const f = now => {
      const q = Math.min(1, (now - t0) / ms), e = ease(q);
      for (const k in to) a[k] = from[k] + (to[k] - from[k]) * e;
      paint(a); if (q < 1 && a.el.isConnected) requestAnimationFrame(f); else res();
    };
    requestAnimationFrame(f);
  });
}
function center(el, stage) { const r = el.getBoundingClientRect(), s = stage.getBoundingClientRect(); return [r.left - s.left + r.width / 2, r.top - s.top + r.height / 2]; }
function floatText(stage, x, y, html, cls = '') {
  const d = document.createElement('div'); d.className = 'dnum ' + cls; d.innerHTML = html; d.style.left = x + 'px'; d.style.top = y + 'px';
  stage.appendChild(d); setTimeout(() => d.remove(), 1200);
}
function sparks(stage, x, y, n = 10, syms = ['✦', '★', '✧']) {
  if (!DANIM()) return;
  for (let i = 0; i < n; i++) {
    const s = document.createElement('i'); s.className = 'dspark'; s.textContent = kies(syms);
    const a = Math.random() * Math.PI * 2, d = 30 + Math.random() * 50;
    s.style.left = x + 'px'; s.style.top = y + 'px'; s.style.setProperty('--dx', Math.cos(a) * d + 'px'); s.style.setProperty('--dy', Math.sin(a) * d + 'px');
    stage.appendChild(s); setTimeout(() => s.remove(), 800);
  }
}
// een spreuk vliegt in een boog van a naar b, met een spoor van sterretjes
function projectile(stage, [x0, y0], [x1, y1], big = false) {
  const p = document.createElement('div'); p.className = 'dproj' + (big ? ' big' : ''); p.textContent = big ? '🌈' : '✨'; stage.appendChild(p);
  const place = (x, y) => { p.style.left = x + 'px'; p.style.top = y + 'px'; };
  if (!DANIM()) { place(x1, y1); return dwait(0).then(() => p.remove()); }
  const ms = big ? 520 : 380, hgt = big ? 90 : 60, t0 = performance.now();
  return new Promise(res => {
    let last = 0;
    const f = now => {
      const q = Math.min(1, (now - t0) / ms), x = x0 + (x1 - x0) * q, y = y0 + (y1 - y0) * q - Math.sin(q * Math.PI) * hgt;
      place(x, y);
      if (now - last > 30) { last = now; const t = document.createElement('i'); t.className = 'dtrail' + (big ? ' big' : ''); t.style.left = x + 'px'; t.style.top = y + 'px'; stage.appendChild(t); setTimeout(() => t.remove(), 500); }
      if (q < 1) requestAnimationFrame(f); else { p.remove(); res(); }
    };
    requestAnimationFrame(f);
  });
}

/* ---------- vragen: elke soort wordt een keuze met 3 knoppen ---------- */
function duelQuestion(subj) {
  const subs = subj === 'mix' ? ['rekenen', 'taal', 'papiamentu'].filter(s => SUBJECT[s]) : [subj];
  for (let tries = 0; tries < 40; tries++) {
    const s = SUBJECT[kies(subs)]; const tops = fitTopics(s); if (!tops.length) continue;
    const tp = kies(tops); let q; try { q = tp.gen(DS.diff); } catch (e) { continue; }
    if (!q || !q.text) continue;
    if (q.kind === 'choice' && Array.isArray(q.choices) && q.choices.length >= 2) {
      const right = q.choices[q.answer], opts = shuffle(q.choices.slice()).slice(0, 3);
      if (!opts.includes(right)) opts[0] = right;
      const sh = shuffle(opts); return { text: q.text, visual: q.visual || '', choices: sh, answer: sh.indexOf(right), ans: right, topic: tp };
    }
    if (q.kind === 'num' && typeof q.answer === 'number' && isFinite(q.answer)) {
      const a = q.answer, st = Math.abs(a) >= 100 ? 10 : 1, wr = new Set();
      for (const d of shuffle([1, 2, 3, -1, -2, -3, 10, -10])) { const v = Math.round((a + d * st) * 100) / 100; if (v >= 0 && v !== a) wr.add(v); if (wr.size >= 2) break; }
      const unit = (q.prefix ? q.prefix + ' ' : '') + '%s' + (q.unit ? ' ' + q.unit : '');
      const opts = shuffle([a, ...wr].map(v => unit.replace('%s', fmt(v)))), right = unit.replace('%s', fmt(a));
      return { text: q.text, visual: q.visual || '', choices: opts, answer: opts.indexOf(right), ans: right, topic: tp };
    }
  }
  const a = rnd(2, 9), b = rnd(2, 9), m = mkChoice(String(a * b), [String(a * b + a), String(a * b - b), String(a * b + 1)]);
  return { text: `${a} × ${b} = ?`, visual: '', choices: m.choices, answer: m.answer, ans: String(a * b) };
}

/* ---------- GBA-achtig venster: tekst letter voor letter, keuzes met ▶ ---------- */
function typeOut(el, html, speed = 18) {
  return new Promise(res => {
    if (!DANIM() || /<[a-z]/i.test(html)) { el.innerHTML = html; return res(); }   // met opmaak: meteen tonen
    el.textContent = ''; let i = 0; const txt = html.replace(/&nbsp;/g, ' ');
    const skip = () => { i = txt.length; };
    el.onclick = skip;
    const f = () => { if (!el.isConnected) return res(); el.textContent = txt.slice(0, ++i); if (i % 2) DSFX.blip(); if (i < txt.length) setTimeout(f, speed); else { el.onclick = null; res(); } };
    f();
  });
}
function gbaMenu(box, items, onPick) {
  let cur = 0;
  box.innerHTML = items.map((it, i) => `<button class="gmi ${i === 0 ? 'on' : ''}" data-i="${i}"><span class="cur">▶</span><span class="lbl">${it}</span></button>`).join('');
  const btns = $$('.gmi', box);
  const sel = i => { cur = (i + btns.length) % btns.length; btns.forEach((b, j) => b.classList.toggle('on', j === cur)); DSFX.move(); };
  btns.forEach((b, i) => { b.onmouseenter = () => cur !== i && sel(i); b.onclick = () => { DSFX.pick(); key && document.removeEventListener('keydown', key); onPick(i, b); }; });
  const key = e => {
    if (!box.isConnected) return document.removeEventListener('keydown', key);
    if (e.key === 'ArrowDown' || e.key === 'ArrowRight') { sel(cur + 1); e.preventDefault(); }
    else if (e.key === 'ArrowUp' || e.key === 'ArrowLeft') { sel(cur - 1); e.preventDefault(); }
    else if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); btns[cur].click(); }
  };
  document.addEventListener('keydown', key);
}

/* ---------- het duel ---------- */
function openDuel() {
  const gd = D.games.duel || {};
  DS.on = false; G.over = true;
  gameShell('⚔️ Toverduel', `<div class="gba win intro">
      <div class="gba-pic">${avatarSVG(look(), 'lach', 'mini')}<span class="vs">VS</span>${foeSVG(DUEL_FOES[Math.min(gd.round || 0, DUEL_FOES.length - 1)], 'aanval')}</div>
      <p class="gba-txt" id="dintro"></p><div class="gba-menu" id="dmenu"></div></div>`);
  $('#gstat').textContent = `🏆 ${gd.wins || 0}`;
  const intro = tri(['De Etui-bende heeft sterren gepikt! Goed antwoord? Dan tover je een spreuk. Fout? Je schild vangt het op. Welk vak kies je?', null, 'The Pencil Case Gang stole stars! A right answer casts a spell. A mistake? Your shield catches it. Which subject?']);
  typeOut($('#dintro'), intro).then(() => { if (!$('#dmenu')) return;
    const subs = [['rekenen', '🔢 ' + tri(['Rekenen', 'Matemátika', 'Maths'])], ['taal', '📖 ' + tri(['Taal', 'Idioma', 'Language'])], ['papiamentu', '🏝️ Papiamentu'], ['mix', '🎲 ' + tri(['Alles door elkaar', 'Tur kos mesklá', 'Mixed'])]].filter(s => s[0] === 'mix' || SUBJECT[s[0]]);
    gbaMenu($('#dmenu'), subs.map(s => s[1]), i => duelStart(subs[i][0]));
  });
}
function duelStart(subj) {
  const gd = D.games.duel || (D.games.duel = { wins: 0, best: 0, round: 0 });
  const foe = DUEL_FOES[Math.min(gd.round || 0, DUEL_FOES.length - 1)];
  Object.assign(DS, { on: true, subj, foe, hp: foe.hp, max: foe.hp, combo: 0, shield: 3, turns: 0, right: 0, diff: gd.round >= 5 ? 'hard' : gd.round >= 2 ? 'medium' : 'easy' });
  G.over = false; G.again = openDuel;
  gameShell('⚔️ Toverduel', `<div class="dstage" id="dstage">
      <div class="dsky" aria-hidden="true"></div>
      <div class="dbar me"><b>${esc(playerName())}</b><span class="dshield" id="dshield"></span></div>
      <div class="dbar foe"><b>${foe.name}</b><span class="dhp" id="dhp"></span></div>
      <div class="dcombo" id="dcombo"></div>
      <div class="dactor me" id="dme">${avatarSVG(look(), 'blij', '')}</div>
      <div class="dactor foe" id="dfoe">${foeSVG(foe, 'blij', 'dfoe-pet')}</div>
      <div class="dground" aria-hidden="true"></div>
    </div>
    <div class="gba win dq"><div class="gba-txt" id="dqtext"></div><div class="dqvis" id="dqvis"></div><div class="gba-menu" id="dqmenu"></div></div>
    <button class="chip dmus" id="dmus" aria-label="muziek">🎵 ${tri(['Muziek', 'Músika', 'Music'])}: ${DS.music ? '✅' : '—'}</button>`);
  $('#gback').onclick = () => { DSFX.music(false); DS.on = false; stopGame(); };
  $('#dmus').onclick = () => { DS.music = !DS.music; DSFX.music(DS.music); $('#dmus').innerHTML = `🎵 ${tri(['Muziek', 'Músika', 'Music'])}: ${DS.music ? '✅' : '—'}`; };
  DSFX.music(!!DS.music);
  DS.me = actor($('#dme')); DS.fo = actor($('#dfoe')); paint(DS.me); paint(DS.fo);
  $('#gstat').textContent = `${tri(['Ronde', 'Ronda', 'Round'])} ${(gd.round || 0) + 1}`;
  duelBars();
  // binnenkomst: beide springen het veld op
  DS.me.x = -120; DS.fo.x = 120; paint(DS.me); paint(DS.fo);
  Promise.all([go(DS.me, { x: 0 }, 500, EASE.back), go(DS.fo, { x: 0 }, 500, EASE.back)]).then(() => { DSFX.whoosh(); duelAsk(); });
}
function duelBars() {
  $('#dhp').innerHTML = Array.from({ length: DS.max }, (_, i) => `<i class="${i < DS.hp ? 'on' : ''}"></i>`).join('');
  $('#dshield').innerHTML = Array.from({ length: 3 }, (_, i) => `<i class="${i < DS.shield ? 'on' : ''}">🛡️</i>`).join('');
  $('#dcombo').innerHTML = DS.combo >= 2 ? `<span>COMBO ×${DS.combo}</span><em style="--p:${Math.min(1, DS.combo / 3)}"></em>` : '';
  $('#dcombo').classList.toggle('ready', DS.combo >= 2);
}
async function duelAsk() {
  if (!DS.on) return;
  const q = DS.q = duelQuestion(DS.subj);
  $('#dqvis').innerHTML = q.visual; $('#dqvis').classList.toggle('empty', !q.visual); $('#dqmenu').innerHTML = '';
  // de ondeugniet wiebelt ongeduldig terwijl je denkt
  $('#dfoe').classList.add('idle'); $('#dme').classList.add('idle');
  await typeOut($('#dqtext'), q.text);
  if (!DS.on) return;
  gbaMenu($('#dqmenu'), q.choices, (i, b) => duelAnswer(i, b));
}
async function duelAnswer(i, btn) {
  if (!DS.on || DS.busy) return; DS.busy = true; DS.turns++;
  const ok = i === DS.q.answer, st = $('#dstage');
  $$('#dqmenu .gmi').forEach((b, j) => { b.disabled = true; if (j === DS.q.answer) b.classList.add('right'); else if (j === i) b.classList.add('wrong'); });
  $('#dfoe').classList.remove('idle'); $('#dme').classList.remove('idle');
  if (ok) {
    DS.right++; DS.combo++; const sup = DS.combo >= 3;
    await duelAttack(st, sup);
    DS.hp = Math.max(0, DS.hp - (sup ? 2 : 1)); if (sup) DS.combo = 0;
    duelBars();
    if (DS.hp <= 0) { DS.busy = false; return duelWin(st); }
  } else {
    DS.combo = 0; duelBars();
    await duelFoeTurn(st);
  }
  await dwait(ok ? 250 : 1300);
  DS.busy = false; duelAsk();
}
// de aanval in vier stappen, net als bij de robots: aanloop, uitstoot, raak, terugveren
async function duelAttack(st, sup) {
  const me = DS.me, fo = DS.fo;
  $('#dme').innerHTML = avatarSVG(look(), sup ? 'sterogen' : 'lach', 'pose-zwaai');
  DSFX.whoosh();
  await go(me, { x: -16, sx: 1.06, sy: .9, r: -6 }, 160, EASE.out);              // aanloop: buig en hurk
  await go(me, { x: 34, sx: .94, sy: 1.08, r: 4 }, 140, EASE.in);                 // uitstoot: rek uit naar voren
  DSFX.cast(DS.combo);
  const [mx, my] = center($('#dme'), st), [fx, fy] = center($('#dfoe'), st);
  if (sup) { st.classList.add('super'); DSFX.superr(); floatText(st, mx, my - 70, tri(['SUPERSPREUK!', 'SÚPER HECHIZO!', 'SUPER SPELL!']), 'super'); }
  await projectile(st, [mx + 40, my - 30], [fx, fy], sup);
  // raak: korte stilstand (hit-stop), witte flits op het doel, terugslag en sterretjes
  DSFX.hit(); foeStand('geraakt', 1100); $('#dfoe').classList.add('hitflash'); sparks(st, fx, fy, sup ? 18 : 10, sup ? ['🌈', '✦', '★', '💖'] : undefined);
  floatText(st, fx, fy - 50, sup ? '−2' : '−1', 'dmg');
  await dwait(90);
  go(fo, { x: sup ? 46 : 26, r: 10, sx: .9, sy: 1.1 }, 120, EASE.out).then(() => go(fo, { x: 0, r: 0, sx: 1, sy: 1 }, 520, EASE.spring));
  setTimeout(() => $('#dfoe') && $('#dfoe').classList.remove('hitflash'), DANIM() ? 160 : 0);
  await go(me, { x: 0, sx: 1, sy: 1, r: 0 }, 480, EASE.spring);                    // terugveren naar huis
  st.classList.remove('super');
  $('#dme').innerHTML = avatarSVG(look(), 'blij', '');
}
async function duelFoeTurn(st) {
  const me = DS.me, fo = DS.fo;
  DSFX.almost(); foeStand('aanval', 1500);
  $('#dqtext').innerHTML = `<b>${tri(['Bijna!', 'Kasi!', 'Almost!'])}</b> ${tri(['Het antwoord is', 'E kontesta ta', 'The answer is'])} <b class="ans">${DS.q.ans}</b>.`;
  await go(fo, { x: 18, sy: .88, sx: 1.08 }, 180, EASE.out);
  await go(fo, { x: -30, sy: 1.08, sx: .94 }, 130, EASE.in);
  const [mx, my] = center($('#dme'), st), [fx, fy] = center($('#dfoe'), st);
  DSFX.puff();
  const p = projectile(st, [fx - 30, fy - 20], [mx + 10, my - 10]);
  $('#dme').classList.add('shieldup'); DSFX.shield();
  await p;
  if (DS.shield > 0) DS.shield--;
  else { DS.shield = 3; floatText(st, mx, my - 90, tri(['Mek geeft je nieuwe schilden!', 'Mek ta duna bo eskudo nobo!', 'Mek gives you new shields!']), 'help'); }
  floatText(st, mx, my - 50, '🛡️', 'block'); sparks(st, mx + 20, my - 10, 8, ['💧', '✧']);
  duelBars();
  go(fo, { x: 0, sx: 1, sy: 1 }, 480, EASE.spring);
  await go(me, { x: -10 }, 100, EASE.out); await go(me, { x: 0 }, 380, EASE.spring);
  setTimeout(() => $('#dme') && $('#dme').classList.remove('shieldup'), DANIM() ? 400 : 0);
}
async function duelWin(st) {
  DS.on = false; DSFX.music(false);
  const fo = DS.fo, [fx, fy] = center($('#dfoe'), st);
  // verliezen doet de bende altijd zo gênant mogelijk; daarna worden ze je vriendje
  foeStand('verlies'); $('#dqvis').classList.add('empty'); $('#dqmenu').innerHTML = ''; typeOut($('#dqtext'), DS.foe.val);
  await dwait(3400); if (!st.isConnected) return;
  await go(fo, { r: 360, sx: .2, sy: .2, y: -30 }, 500, EASE.in);
  DSFX.poof(); sparks(st, fx, fy, 22, ['✦', '★', '💖', '✨']);
  $('#dfoe').innerHTML = foeSVG(DS.foe, 'vriend', 'dfoe-pet friend'); fo.r = 0; paint(fo);
  await go(fo, { sx: 1, sy: 1, y: 0 }, 600, EASE.back);
  floatText(st, fx, fy - 70, '💖', 'block');
  $('#dme').innerHTML = avatarSVG(look(), 'lach', 'pose-spring hopnow');
  DSFX.win();
  const gd = D.games.duel || (D.games.duel = { wins: 0, best: 0, round: 0 }), pct = Math.round(DS.right / DS.turns * 100), stars = 3 + (pct >= 80 ? 2 : 0) + Math.min(3, gd.round || 0);
  gd.wins = (gd.wins || 0) + 1; gd.round = ((gd.round || 0) + 1) % DUEL_FOES.length; G.result = pct; if (pct > (gd.best || 0)) gd.best = pct;
  addStars(stars); save(); confetti(70); checkBadges();
  await dwait(900);
  modal(`<div class="m-ico">${foeSVG(DS.foe, 'vriend')}</div><h2>${tri(['Gewonnen!', 'Bo a gana!', 'You won!'])}</h2>
    <p>${tri([`${DS.foe.name} geeft de sterren terug. ${DS.foe.dank}`, null, `${DS.foe.name} gives the stars back and is your friend now.`])}<br>${DS.right}/${DS.turns} ${tri(['goed', 'bon', 'right'])} · <b>+${stars} ⭐</b></p>`,
    [{ label: tri(['Volgende ronde', 'Siguiente ronda', 'Next round']) + ' ⚔️', cls: 'primary', fn: () => duelStart(DS.subj) }, { label: t('back'), cls: 'ghost', fn: openGames }]);
}

/* ---------- een grote kaart bovenaan de Speelzaal ---------- */
{
  const _og = openGames;
  openGames = function () {
    _og();
    const grid = $('#games .gamegrid'); if (!grid || $('#games .duelcard')) return;
    const gd = D.games.duel || {}, foe = DUEL_FOES[Math.min(gd.round || 0, DUEL_FOES.length - 1)];
    const c = document.createElement('button'); c.className = 'duelcard card';
    c.innerHTML = `<div class="dc-art">${avatarSVG(look(), 'lach', 'mini')}<span class="vs">VS</span>${foeSVG(foe, 'aanval')}</div>
      <div class="dc-txt"><b>⚔️ Toverduel</b><small>${tri(['Tover spreuken met goede antwoorden. Nieuw!', 'Hasi hechizo ku kontesta bon. Nobo!', 'Cast spells with right answers. New!'])}</small>
      <span class="pill">${tri(['Ronde', 'Ronda', 'Round'])} ${(gd.round || 0) + 1} · 🏆 ${gd.wins || 0}</span></div>`;
    c.onclick = () => { SND.click(); openDuel(); };
    grid.parentNode.insertBefore(c, grid);
  };
}

/* ---------- ook in gewone lessen: je personage springt mee en er zweeft een +1 omhoog ---------- */
document.addEventListener('animatie-goed', () => {
  if (!animOK()) return;
  const me = document.querySelector('#qme'); if (me) { me.classList.remove('cheer'); void me.offsetWidth; me.classList.add('cheer'); }
  const b = document.querySelector('#quiz .choice.right'); if (!b) return;
  const r = b.getBoundingClientRect(), d = document.createElement('div');
  d.className = 'dnum qplus'; d.textContent = '+1 ✨'; d.style.position = 'fixed'; d.style.left = (r.left + r.width / 2) + 'px'; d.style.top = r.top + 'px';
  document.body.appendChild(d); setTimeout(() => d.remove(), 1200);
});
