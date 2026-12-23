'use strict';
/* =====================================================================
   De Sterrenploeg – bijrollen: kleermaker Knip, Wela, de Etui-bende
   (de boefjes van Baron Gum) en de acht huisdieren. Zie FIGUREN.md.
   ===================================================================== */

/* ---------- KNIP, de kleermaker (winkel en streken) ----------
   Een krab met echte scharen. Raar ding: hij knipt alles doormidden, maar nooit eerlijk. */
{
  const rood = '#FF6348', rs = '#D63A2B', geel = '#FFD84A';
  const schaar = (x, y, h, hs, kant) => `<g transform="translate(${x} ${y}) rotate(${hs === 'wijs' ? 58 : /wang|borst|kin/.test(hs) ? kant * -24 : kant * 5})"><g class="f-schaar">
    ${vorm('M-5 0 L-25 -40 Q-25 -51 -17 -49 L6 -8Z', '#E6EDFA', { s: 'M-8 -20 L-18 -50 L-10 -46 L8 -6Z', sk: '#A9B8DA', w: 3.2 })}${vorm('M5 0 L25 -40 Q25 -51 17 -49 L-6 -8Z', '#E6EDFA', { s: 'M8 -18 L27 -46 V-32 L5 0Z', sk: '#A9B8DA', w: 3.2 })}
    ${vorm(ell(0, 4, 13, 12), rood, { s: 'M-14 8 Q0 18 14 8 V18 H-14Z', sk: rs })}<circle cy="-3" r="3.400" fill="${geel}" stroke="${PL}" stroke-width="2"/></g></g>`;
  const klauw = { a: 'schaar' };
  FIG.knip = {
    n: 'Knip', sch: 76, st: { blij: klauw, stil: klauw, sip: klauw, slaap: klauw, hik: klauw, praat: klauw },
    g: { o: { x1: 77, x2: 123, y: 116, s: 1.14, kl: '#1C8F8A', by: 24, bk: rs }, m: { x: 100, y: 148, s: 1 } },
    arm: { sx: 54, sy: 144, w: 10, kl: rood, hand: schaar, k: .8, kin: [34, 152], borst: [26, 168], wang: [66, 120] },
    teken: () => ({
      achter: [[44, 172, 22, 190, 26, 212], [54, 184, 38, 200, 46, 216], [66, 190, 58, 204, 66, 218]].map(([a, b, c, d, e, f]) => { const p = `M${a} ${b} Q${c} ${d} ${e} ${f}`; const q = pstreep(p, 12) + pstreep(p, 5, rs); return q + spiegel(q); }).join(''),
      lijf: `${vorm('M100 100 C142 100 168 120 168 150 C168 180 140 198 100 198 C60 198 32 180 32 150 C32 120 58 100 100 100Z', rood, { s: 'M30 160 Q60 188 100 188 Q142 188 170 158 V202 H30Z', sk: rs, l: 'M44 134 Q54 116 74 110 Q60 122 54 140Z', lo: .5, in: '<circle cx="50" cy="160" r="4" fill="#FF9A80"/><circle cx="58" cy="172" r="3" fill="#FF9A80"/><circle cx="150" cy="162" r="4" fill="#FF9A80"/><circle cx="142" cy="174" r="3" fill="#FF9A80"/>' })}`,
      kopAchter: `${vorm(ell(77, 114, 21, 24), rood)}${vorm(ell(123, 114, 21, 24), rood)}${vlak('M60 118 H140 V136 H60Z', rood)}`,
      hoofd: bloos(60, 140, 142, .95, '#FFC1A8', .7),
      kopVoor: `<g transform="rotate(-10 104 82)">${vorm('M72 88 C66 62 84 50 104 50 C124 50 142 62 136 88 Q104 98 72 88Z', '#8A5BE8', { s: 'M110 46 H142 V98 H104 Q124 76 110 46Z', sk: '#6238BD', l: 'M80 74 Q84 60 98 57 Q88 64 86 76Z' })}${pstreep('M104 51 Q92 70 92 92 M104 51 Q118 70 118 92', 2.4, '#6238BD')}
        ${[[84, 54, 74, 34, '#FFD84A'], [102, 50, 100, 26, '#4FD1C5'], [122, 54, 134, 32, '#FF7CA8']].map(([a, b, c, d, k]) => pstreep(`M${a} ${b} L${c} ${d}`, 3) + `<circle cx="${c}" cy="${d}" r="5.500" fill="${k}" stroke="${PL}" stroke-width="2.600"/>`).join('')}</g>`,
      voor: `<g class="f-lint">${[['M52 170 Q100 200 148 170', 0], ['M140 172 q10 14 4 34', 0]].map(([d]) => pstreep(d, 17) + pstreep(d, 10.500, geel)).join('')}${pstreep('M66 177 l-3 5 M78 182 l-2 5 M90 185 v5 M102 186 v5 M114 184 l1 5 M126 180 l2 5 M138 175 l3 5 M142 192 h6 M141 201 h6', 2)}</g>`
    })
  };
}

/* ---------- WELA (oma aan de telefoon) ----------
   Raar ding: ze houdt de telefoon altijd veel te dichtbij. Je ziet vooral haar voorhoofd. */
{
  const huid = '#B0744A', hs = '#8F5733', jurk = '#FFB01F', js = '#DE8410';
  FIG.wela = {
    n: 'Wela', sch: 58,
    g: { o: { x1: 74, x2: 126, y: 94, s: 1.2, kl: '#5A3A22', by: 27, bk: '#D9D6EA' }, m: { x: 100, y: 125, s: .9 } },
    arm: { sx: 36, sy: 162, w: 12, kl: huid, mouw: jurk, k: .86, kin: [20, 146], borst: [16, 178], wang: [50, 124],
      hand: (x, y, h, hs2, kant) => (kant > 0 ? `<g transform="translate(${x} ${y - 14}) rotate(12)">${vorm('M-13 -22 Q-13 -26 -9 -26 H9 Q13 -26 13 -22 V20 Q13 24 9 24 H-9 Q-13 24 -13 20Z', '#3A2C6B', { in: '<rect x="-9" y="-20" width="18" height="34" rx="2" fill="#8FE8FF"/><path d="M-4 -6 h2 M3 -6 h2 M-4 2 q4 4 8 0" stroke="#2B1B4D" stroke-width="2.4" stroke-linecap="round" fill="none"/>' })}</g>` : '') + wantje(huid)(x, y, h, hs2) },
    teken: () => ({
      lijf: `${[82, 118].map(x => vorm(`M${x - 13} 206 H${x + 13} Q${x + 16} 219 ${x + 12} 219 H${x - 12} Q${x - 16} 219 ${x - 13} 206Z`, '#FF7CA8')).join('')}
        ${vorm('M74 144 Q100 134 126 144 C142 164 150 186 154 206 Q100 218 46 206 C50 186 58 164 74 144Z', jurk, { s: 'M44 198 Q100 212 156 196 V220 H44Z M70 142 H130 V154 Q100 166 70 154Z', sk: js, in: [[74, 178], [102, 192], [128, 172], [58, 200], [138, 200], [98, 166]].map(([x, y]) => [0, 1, 2, 3, 4].map(i => `<circle cx="${pf(x + 5 * Math.cos(i * 1.257))}" cy="${pf(y + 5 * Math.sin(i * 1.257))}" r="3.400" fill="#fff"/>`).join('') + `<circle cx="${x}" cy="${y}" r="2.800" fill="#F0506E"/>`).join('') })}
        ${vorm('M70 146 Q100 160 130 146 L136 158 Q100 176 64 158Z', '#8E6BFF', { w: 3.2 })}`,
      kopAchter: `${vorm(bobbels(100, 82, 53, 48, 13, .2), '#F4F2FA', { s: 'M40 96 Q100 60 160 96 V140 H40Z', sk: '#CFCBE2' })}${vorm(ell(50, 98, 8, 11), huid)}${vorm(ell(150, 98, 8, 11), huid)}
        ${[50, 150].map(x => `<circle cx="${x}" cy="117" r="7" fill="none" stroke="${PL}" stroke-width="7"/><circle cx="${x}" cy="117" r="7" fill="none" stroke="#FFC533" stroke-width="3.200"/>`).join('')}`,
      hoofd: `${vorm('M100 48 C132 48 150 68 150 96 C150 124 130 142 100 142 C70 142 50 124 50 96 C50 68 68 48 100 48Z', huid, { s: 'M50 110 Q62 137 100 136 Q138 137 150 108 V146 H50Z', sk: hs })}
        ${vorm(krul([[48, 82], [46, 64], [60, 48], [80, 40], [100, 37], [120, 40], [140, 48], [154, 64], [152, 82]]) + ' C146 72 138 66 128 66 Q100 56 72 66 C62 66 54 72 48 82Z', '#F4F2FA', { s: 'M48 84 Q70 56 100 58 Q130 56 152 84 L140 58 Q100 44 60 58Z', sk: '#CFCBE2' })}
        ${[[100, 34, 0], [66, 45, -28], [134, 45, 28]].map(([x, y, r]) => `<g transform="rotate(${r} ${x} ${y})">${vorm(`M${x - 15} ${y - 9} H${x + 15} Q${x + 19} ${y} ${x + 15} ${y + 9} H${x - 15} Q${x - 19} ${y} ${x - 15} ${y - 9}Z`, '#FF7CA8', { s: `M${x - 20} ${y + 2} H${x + 20} V${y + 10} H${x - 20}Z`, w: 3 })}${pstreep(`M${x - 7} ${y - 8} v16 M${x + 1} ${y - 8} v16 M${x + 9} ${y - 8} v16`, 2, '#C93B70')}</g>`).join('')}
        ${bloos(62, 138, 117, .9, '#FF6B4D', .45)}${pstreep('M97 108 q3 3 6 0', 2.8, hs)}${pstreep('M54 92 l-4 -3 M146 92 l4 -3', 2.2, hs)}`,
      kopVoor: `<g fill="none" stroke="${PL}" stroke-width="8"><circle cx="74" cy="94" r="24"/><circle cx="126" cy="94" r="24"/></g><g fill="none" stroke="#19B5A5" stroke-width="4"><circle cx="74" cy="94" r="24"/><circle cx="126" cy="94" r="24"/><path d="M97 92 h6"/></g><path d="M56 88 Q60 76 70 74 M108 88 Q112 76 122 74" stroke="#fff" stroke-width="3.400" fill="none" stroke-linecap="round" opacity=".85"/>`
    })
  };
}

/* ---------- DE ETUI-BENDE (de boefjes van Baron Gum) ---------- */
{
  const been = (x1, x2, y0, kl) => [x1, x2].map(x => pstreep(`M${x} ${y0} V210`, 10) + pstreep(`M${x} ${y0} V210`, 4, kl) + vorm(`M${x - 11} 219 Q${x - 12} 206 ${x} 206 Q${x + 12} 206 ${x + 11} 219Z`, kl, { w: 3.2 })).join('');
  const bol = kl => (x, y) => vorm(ell(x, y, 8), kl, { w: 3.2 });
  const puntig = (id, F) => { FIG[id] = F; };

  puntig('prop', {   // een prop papier: verkreukeld en verkreukelig
    n: 'Prop', sch: 52, g: { o: { x1: 80, x2: 124, y: 104, s: 1.14, kl: '#E0483C', by: 23 }, m: { x: 102, y: 136, s: 1 } },
    arm: { sx: 56, sy: 142, w: 5, kl: '#A9C8F2', hand: bol('#FFFDF5'), k: .95, kin: [30, 146], borst: [24, 162], wang: [60, 116] },
    teken: () => ({
      lijf: `${been(82, 118, 184, '#FF5A4D')}${vorm('M46 98 L60 62 L88 44 L116 54 L146 46 L168 84 L160 112 L174 144 L150 180 L118 192 L88 184 L58 192 L38 160 L46 130Z', '#FFFDF5', { s: 'M38 160 L70 164 L96 178 L128 166 L174 144 L150 182 L118 194 L58 194Z M116 54 L128 72 L168 84 L146 44Z M46 98 L62 86 L60 62Z', sk: '#D9DEEF', in: `<g stroke="#9CC3F5" stroke-width="2.200" fill="none"><path d="M40 84 L92 66 L170 74 M40 116 L70 108 M140 100 L176 108 M36 146 L70 150 L176 134 M40 176 L90 172 L170 160"/></g><path d="M66 40 L72 90 L60 130 L74 196" stroke="#FF8A8A" stroke-width="2.200" fill="none"/>` })}
        ${pstreep('M88 44 L96 68 L116 54 M62 86 L46 98 M160 112 L142 104 M38 160 L64 158 M150 180 L138 162 M88 184 L96 170', 2.6, '#9AA3C4')}`,
      hoofd: bloos(64, 142, 128, .8)
    })
  });
  puntig('vlek', {   // een inktvlek die overal afdrukken maakt
    n: 'Vlek', sch: 50, g: { o: { x1: 78, x2: 124, y: 104, s: 1.3, kl: '#19B5A5', by: 23, bk: '#8E96FF' }, m: { x: 101, y: 138, s: 1.05 } },
    teken: () => ({
      achter: [[24, 72, 7], [178, 66, 6], [182, 176, 7], [18, 178, 5]].map(([x, y, r]) => vorm(ell(x, y, r), '#3D44E0', { w: 3 })).join(''),
      lijf: vorm('M100 38 C112 38 116 56 128 56 C142 54 150 42 162 52 C172 64 154 76 158 90 C164 104 186 102 186 118 C186 134 164 132 158 146 C154 160 170 176 158 188 C146 196 134 182 122 188 C114 194 116 214 100 214 C86 214 88 192 76 188 C64 184 52 198 42 188 C30 176 46 162 42 148 C36 134 14 136 14 120 C14 104 36 106 42 92 C46 78 30 66 40 54 C52 44 60 56 74 56 C86 56 88 38 100 38Z', '#3D44E0', { s: 'M30 150 Q100 186 172 144 L190 220 H20Z', sk: '#262BA8', l: 'M54 86 Q58 68 76 66 Q64 76 62 92Z M94 48 Q100 42 106 50 Q100 50 96 56Z', lo: .6 }),
      hoofd: bloos(56, 146, 128, 1, '#FF7CA8', .7)
    })
  });
  puntig('poef', {   // een krijtspookje uit de bordenwisser
    n: 'Poef', sch: 62, g: { o: { x1: 78, x2: 122, y: 92, s: 1.2, kl: '#8A5BE8', by: 24, bk: '#9C8AD0' }, m: { x: 100, y: 124, s: 1 } },
    arm: { sx: 50, sy: 132, w: 12, kl: '#FFFFFF', hand: bol('#FFFFFF'), k: .8, kin: [26, 134], borst: [22, 150], wang: [56, 108] },
    teken: () => ({
      achter: `${vorm('M34 194 H166 V206 H34Z', '#4A3A78')}${vorm('M30 202 H170 V219 H30Z', '#E8A85C', { s: 'M28 212 H172 V222 H28Z', sk: '#B97A34' })}`,
      lijf: `${vorm('M100 34 A30 30 0 0 1 144 54 A28 28 0 0 1 158 96 A26 26 0 0 1 164 138 A24 24 0 0 1 162 178 A20 20 0 0 1 132 192 A20 20 0 0 1 100 194 A20 20 0 0 1 68 192 A20 20 0 0 1 38 178 A24 24 0 0 1 36 138 A26 26 0 0 1 42 96 A28 28 0 0 1 56 54 A30 30 0 0 1 100 34Z', '#FBF7FF', { s: 'M24 158 Q100 196 178 150 V204 H24Z', sk: '#D8CCF5', in: '<g fill="none" stroke-width="7" stroke-linecap="round" opacity=".75"><path d="M46 150 q14 -14 28 0 t28 0" stroke="#FFB3D1"/><path d="M98 172 q12 -12 24 0 t24 0" stroke="#A8E6FF"/><path d="M118 52 q10 -8 18 4" stroke="#FFE58A"/></g>' })}`,
      hoofd: bloos(56, 144, 116, 1), voor: `<g class="fx-zweef" fill="#fff" stroke="${PL}" stroke-width="2.600"><circle cx="26" cy="96" r="6"/><circle cx="176" cy="78" r="8"/><circle cx="184" cy="100" r="4"/></g>`
    })
  });
  puntig('plak', {   // een rol plakband die aan alles blijft plakken
    n: 'Plak', sch: 54, g: { o: { x1: 76, x2: 124, y: 66, s: 1.12, kl: '#D9429B', by: 21, bk: '#1583A8' }, m: { x: 100, y: 130, s: 1 } },
    arm: { sx: 74, sy: 134, w: 6, kl: '#2BB7DD', hand: bol('#8DEBFF'), k: .7, kin: [40, 150], borst: [30, 170], wang: [70, 90] },
    teken: st => ({
      achter: vorm('M118 46 Q160 44 172 8 L180 18 L190 12 L194 24 Q190 66 160 78Z', '#8DEBFF', { s: 'M150 60 Q186 44 190 14 L200 30 V84 H140Z', sk: '#5CC4DE' }),
      lijf: `${been(80, 120, 192, '#2BB7DD')}${vorm(ell(100, 118, 78), '#5CD6F2', { s: 'M20 130 Q40 188 100 188 Q160 188 180 130 V202 H20Z', sk: '#2BA9CF', l: 'M36 100 Q42 62 76 48 Q54 68 50 104Z', lo: .6 })}<circle cx="100" cy="118" r="66" fill="none" stroke="#2BA9CF" stroke-width="2.400"/>`,
      hoofd: `${vorm(ell(100, 132, 41), '#E0A35A')}${vorm(ell(100, 132, 32), '#4A1440', { in: `<path d="M68 122 L76 110 L84 118 L92 106 L100 116 L108 106 L116 118 L124 110 L132 122 V94 H68Z" fill="#fff"/>` })}${bloos(48, 152, 92, .9, '#FF7CA8', .7)}`,
      mond: `<g class="f-tong">${vorm(/oeps|sip|geraakt|zweet/.test(st.naam) ? 'M84 144 H116 V158 L110 154 L104 159 L98 154 L92 159 L86 154 L84 156Z' : 'M84 142 H116 L118 196 L112 190 L106 197 L100 190 L94 197 L88 190 L82 196Z', '#8DEBFF', { s: 'M106 140 H120 V200 H106Z', sk: '#5CC4DE', w: 3.2 })}</g>`
    })
  });
  puntig('knoop', {   // een veter die altijd in de knoop zit
    n: 'Knoop', sch: 54, g: { o: { x1: 78, x2: 124, y: 112, s: 1.18, kl: '#8A3BE0', by: 23, bk: '#5E8A0C' }, m: { x: 101, y: 144, s: 1 } },
    teken: st => {
      const v = (d, w = 15) => pstreep(d, w + 7) + pstreep(d, w, '#B9E334') + pstreep(d, 2.2, '#8DB51A', 'stroke-dasharray="1 7"');
      const op = /juich|dans|aanval/.test(st.a), eind = (x, y, r) => `<g transform="translate(${x} ${y}) rotate(${r})">${vorm('M-7 -4 H7 L5 20 H-5Z', '#FF6B3D', { w: 3.2 })}</g>`;
      return {
        achter: `${v('M88 74 C40 10 14 44 44 66 C60 78 80 76 92 78')}${v('M112 74 C160 10 186 44 156 66 C140 78 120 76 108 78')}
          ${op ? v('M52 138 Q20 128 18 84') + eind(18, 82, 180) + v('M148 138 Q180 128 182 84') + eind(182, 82, 180) : v('M52 142 Q24 150 24 184') + eind(24, 188, 0) + v('M148 142 Q176 150 176 184') + eind(176, 188, 0)}`,
        lijf: `${vorm(ell(100, 142, 62, 58), '#9CC41F')}${v('M50 172 Q100 218 152 170')}${v('M42 150 Q60 196 116 198')}${v('M158 148 Q142 196 84 198')}${v('M46 118 Q70 74 118 88')}${v('M154 118 Q132 76 84 86')}
          ${[78, 122].map(x => vorm(`M${x - 12} 219 Q${x - 13} 204 ${x} 204 Q${x + 13} 204 ${x + 12} 219Z`, '#B9E334', { w: 3.2 })).join('')}`,
        hoofd: `${vorm('M100 90 C134 90 148 106 148 126 C148 152 128 168 100 168 C72 168 52 152 52 126 C52 106 66 90 100 90Z', '#CBEF52', { s: 'M50 142 Q66 164 100 163 Q136 163 150 140 V172 H50Z', sk: '#A6D028' })}${bloos(62, 140, 136, .85, '#FF7CA8', .6)}`
      };
    }
  });
  puntig('nietes', {   // een nietmachine die overal "Nietes!" op zegt
    n: 'Nietes', sch: 78, st: { feral: { m: 'geen' } },
    teken: st => {
      const h = { geraakt: -8, verlies: -4, slaap: -8, sip: -10, feral: -34, aanval: -36, lach: -28 }[st.naam] || -20, R = b => `<g class="f-kaak" style="transform-origin:42px 176px"><g transform="rotate(${h} 42 176)">${b}</g></g>`;
      const O = { kl: '#1C6FD6', lid: '#FF7A3D' };
      return {
        lijf: `${[52, 152].map(x => vorm(`M${x - 13} 219 Q${x - 14} 206 ${x} 206 Q${x + 14} 206 ${x + 13} 219Z`, '#C23B16', { w: 3.2 })).join('')}
          ${vorm('M20 192 Q20 184 30 184 H176 Q188 184 188 196 V208 H20Z', '#B8C4E0', { s: 'M18 200 H190 V212 H18Z', sk: '#7F8DB5' })}${pstreep('M158 190 h18', 4, '#5C6A95')}`,
        hoofd: R(`${vorm('M40 158 H182 L188 180 H46Z', '#8A1F3E', { in: '<path d="M46 162 H188 V168 H46Z" fill="#5A1030"/>' })}${[...Array(6)].map((_, i) => vorm(`M${92 + i * 15} 172 h11 v12 l-5.500 6 l-5.500 -6Z`, '#EEF3FF', { w: 2.6 })).join('')}
          ${vorm('M28 170 V134 Q28 92 72 90 L164 98 Q192 102 192 134 V166 Q192 172 184 172 H34 Q28 172 28 170Z', '#FF7A3D', { s: 'M26 154 H194 V176 H26Z', sk: '#D9521B', l: 'M44 118 Q52 100 78 99 H120 Q70 104 56 122Z', lo: .5 })}<circle cx="44" cy="158" r="6.500" fill="#FFD84A" stroke="${PL}" stroke-width="2.800"/>${bloos(78, 168, 150, .85, '#FFE0C0', .6)}`),
        ogen: R(`<g class="f-ogen">${oog(102, 128, 1.12, O.kl, st.o, -1, O)}${oog(148, 130, 1.12, O.kl, st.o, 1, O)}</g>`),
        brauw: R(brauw(102, 103, 1, st.b || 'boos', -1) + brauw(148, 105, 1, st.b || 'boos', 1)), mond: ''
      };
    }
  });
  puntig('scherp', {   // een puntenslijper met haaientanden
    n: 'Scherp', sch: 56, st: { blij: { m: 'feral', b: 'boos' }, stil: { m: 'grom' }, praat: { m: 'feral', b: 'boos' } }, g: { o: { x1: 78, x2: 122, y: 104, s: 1.08, kl: '#E08A00', by: 21, lid: '#E04FD0' }, m: { x: 100, y: 142, s: 1.35 } },
    arm: { sx: 60, sy: 150, w: 7, kl: '#A928A0', hand: bol('#FF8FEF'), k: .9, kin: [36, 156], borst: [30, 172], wang: [64, 120] },
    teken: () => ({
      achter: vorm('M96 74 C96 40 116 18 150 14 C140 34 142 54 150 76Z', '#DDE6F7', { s: 'M126 10 H156 V80 H130 Q138 44 126 10Z', sk: '#93A3CC' }),
      lijf: `${been(78, 122, 190, '#A928A0')}
        ${vorm('M58 66 H142 Q152 66 154 76 L164 186 Q164 196 154 196 H46 Q36 196 36 186 L46 76 Q48 66 58 66Z', '#E04FD0', { s: 'M134 60 H168 V200 H126 Q148 130 134 60Z', sk: '#A928A0', l: 'M56 84 Q58 74 72 74 H92 Q66 78 62 100Z' })}
        ${pstreep('M44 128 l10 0 M43 140 l10 0 M42 152 l10 0 M156 128 l-10 0 M157 140 l-10 0 M158 152 l-10 0', 3.4, '#7A1673')}
        ${[...Array(8)].map((_, i) => vorm(`M${40 + i * 15} 188 q7.500 -7 15 0 l-4 ${i % 2 ? 14 : 18} l-3.500 -5 l-3.500 5Z`, i % 2 ? '#FFE3B0' : '#F5C983', { w: 2.6 })).join('')}`,
      hoofd: `<circle cx="118" cy="50" r="6" fill="#FFD84A" stroke="${PL}" stroke-width="2.600"/>${pstreep('M115 47 l6 6', 2)}`
    })
  });
  puntig('rinkel', {   // een wekker die altijd op het foute moment afgaat
    n: 'Rinkel', sch: 56, g: { o: { x1: 77, x2: 123, y: 106, s: 1.16, kl: '#D9429B', by: 23 }, m: { x: 100, y: 144, s: 1 } },
    arm: { sx: 62, sy: 134, w: 6, kl: '#0E8F86', hand: bol('#FFD84A'), k: .85, kin: [34, 150], borst: [28, 168], wang: [66, 116] },
    teken: () => ({
      achter: `${pstreep('M100 58 V34', 10)}${pstreep('M100 58 V34', 4, '#B8C4E0')}<g class="f-hamer" style="transform-origin:100px 56px">${vorm('M84 26 H116 V38 H84Z', '#FF5A4D')}</g>
        ${[[-1, 58], [1, 142]].map(([k, x]) => `<g transform="rotate(${k * 30} ${x} 54)"><g class="f-bel" style="transform-origin:${x}px 70px">${vorm(`M${x - 28} 62 C${x - 28} 28 ${x + 28} 28 ${x + 28} 62Z`, '#FFD84A', { s: `M${x + 6} 30 H${x + 32} V66 H${x + 2}Z`, sk: '#E0A21F', l: `M${x - 19} 54 Q${x - 16} 42 ${x - 4} 39 Q${x - 11} 46 ${x - 12} 55Z`, lo: .7 })}<circle cx="${x}" cy="33" r="5" fill="#FF5A4D" stroke="${PL}" stroke-width="2.600"/></g></g>`).join('')}
        ${pstreep('M62 186 L46 212 M138 186 L154 212', 15)}${pstreep('M62 186 L46 212 M138 186 L154 212', 8, '#0E8F86')}`,
      lijf: `${vorm(ell(100, 128, 70), '#19C2B2', { s: 'M28 140 Q50 194 100 194 Q152 194 172 138 V206 H28Z', sk: '#0E8F86' })}${vorm(ell(100, 128, 55), '#FFF9E8', { s: 'M44 142 Q62 178 100 178 Q140 178 156 140 V190 H44Z', sk: '#EADFC2', w: 3 })}
        <g stroke="${PL}" stroke-width="3.600" stroke-linecap="round">${[...Array(12)].map((_, i) => { const a = i * Math.PI / 6; return `<path d="M${pf(100 + 50 * Math.sin(a))} ${pf(128 - 50 * Math.cos(a))} L${pf(100 + (i % 3 ? 47 : 43) * Math.sin(a))} ${pf(128 - (i % 3 ? 47 : 43) * Math.cos(a))}"/>`; }).join('')}</g>`,
      hoofd: `${bloos(62, 138, 130, .85)}<g class="f-wijzer" style="transform-origin:100px 128px">${pstreep('M100 128 L100 116 M100 128 L109 132', 4, '#FF5A4D')}<circle cx="100" cy="128" r="3.600" fill="#FF5A4D" stroke="${PL}" stroke-width="2"/></g>`
    })
  });
}

/* ---------- DE HUISDIEREN (200×200, de grond ligt op 190) ---------- */
{
  const D0 = (id, n, F) => { FIG[id] = Object.assign({ n, vb: '0 0 200 200', gy: 190, sch: 50, dier: 1 }, F); };
  const poot = (x, y, b, kl) => vorm(`M${x - b} ${y} Q${x - b - 2} ${y - 15} ${x} ${y - 15} Q${x + b + 2} ${y - 15} ${x + b} ${y}Z`, kl, { w: 3.2 });

  D0('kat', 'Rek', {   // harmonicakat: rekt zich uit als een trekharmonica
    g: { o: { x1: 77, x2: 123, y: 72, s: 1.12, kl: '#F09A1F', by: 24, bk: '#1B7F78' }, m: { x: 100, y: 95, s: .9 } },
    teken: st => ({
      achter: `${pstreep('M130 176 C176 184 186 150 168 134 C156 124 146 138 158 146', 19)}${pstreep('M130 176 C176 184 186 150 168 134 C156 124 146 138 158 146', 12, '#2FBFB0')}`,
      lijf: `<g class="f-rek">${[178, 162, 146, 130].map((y, i) => vorm(`M${62 + i * 2} ${y} Q${54 + i * 2} ${y - 10} ${64 + i * 2} ${y - 18} H${136 - i * 2} Q${146 - i * 2} ${y - 10} ${138 - i * 2} ${y}Z`, i % 2 ? '#FFF1D9' : '#2FBFB0', { s: `M${50} ${y - 7} H150 V${y + 2} H50Z`, sk: i % 2 ? '#E3C99B' : '#1F958A' })).join('')}</g>${poot(76, 190, 15, '#FFF1D9')}${poot(124, 190, 15, '#FFF1D9')}`,
      kopAchter: '', hoofd: `${vorm('M48 60 C40 34 42 16 50 10 C62 12 76 24 84 34 Q100 30 116 34 C124 24 138 12 150 10 C158 16 160 34 152 60 C160 90 138 114 100 114 C62 114 40 90 48 60Z', '#2FBFB0', { s: 'M44 84 Q62 110 100 108 Q140 110 156 82 V118 H44Z', sk: '#1F958A', in: `<path d="M52 20 L70 38 L54 50Z M148 20 L130 38 L146 50Z" fill="#FFB3C6"/><path d="M92 30 h5 v16 h-5Z M103 30 h5 v16 h-5Z M80 34 h5 v9 h-5Z M115 34 h5 v9 h-5Z" fill="#1F958A"/>` })}${rond(100, 96, 24, 13, '#FFF1D9')}${bloos(58, 142, 92, .85)}${vlak('M94 85 h12 l-6 7Z', PL)}${pstreep('M50 86 l-20 -4 M50 94 l-19 3 M150 86 l20 -4 M150 94 l19 3', 2.4)}`
    })
  });
  D0('flamingo', 'Strik', {   // de hals zit in een strik
    vb: '-6 -12 212 212',
    g: { o: { x1: 84, x2: 118, y: 40, s: .94, kl: '#2F6BFF', by: 20, bk: '#C9376F', wimper: 1 }, m: { x: 101, y: 62, s: .01 } },
    teken: st => {
      const h = (d, w = 13) => pstreep(d, w + 7) + pstreep(d, w, '#FF8DB4');
      return {
        achter: `${pstreep('M88 162 V188 H76', 9)}${pstreep('M88 162 V188 H76', 3.4, '#FF6B3D')}${pstreep('M112 162 L130 176 L112 180', 9)}${pstreep('M112 162 L130 176 L112 180', 3.4, '#FF6B3D')}${vorm('M140 132 C160 116 182 120 186 134 C176 132 174 138 180 146 C168 144 160 152 150 152Z', '#FF6FA0')}`,
        lijf: `${h('M100 122 V96')}${vorm('M52 138 C52 116 74 108 104 110 C136 110 154 124 152 142 C150 162 126 170 100 170 C70 170 52 160 52 138Z', '#FF8DB4', { s: 'M50 146 Q76 166 110 162 Q142 160 154 138 V174 H50Z', sk: '#E0588A' })}${vorm('M90 132 C108 120 138 126 142 138 C132 152 104 154 90 132Z', '#FFC2D6', { w: 3 })}
          ${h('M98 94 C60 62 28 74 34 96 C40 116 76 108 98 94')}${h('M102 94 C140 62 172 74 166 96 C160 116 124 108 102 94')}${vorm(ell(100, 94, 13, 12), '#FF6FA0')}`,
        kopAchter: h('M100 86 V70'),
        hoofd: `${vorm('M101 6 C126 6 138 22 138 40 C138 60 122 70 101 70 C80 70 64 60 64 40 C64 22 76 6 101 6Z', '#FF8DB4', { s: 'M62 48 Q76 68 101 65 Q128 66 140 46 V74 H62Z', sk: '#E0588A' })}${bloos(72, 130, 54, .7)}<g class="f-kuif">${pstreep('M100 8 q-6 -10 -14 -6 M104 8 q2 -12 12 -9', 4, '#C9376F')}</g>
          ${vorm(/groot|feral|o|praat|gil/.test(st.m) ? 'M88 56 Q101 48 114 56 Q112 66 101 68 Q90 66 88 56Z M92 68 Q101 72 110 68 Q108 80 101 80 Q94 80 92 68Z' : 'M88 56 Q101 48 114 56 Q114 68 101 76 Q88 68 88 56Z', '#FFC533', { s: 'M92 68 Q101 72 110 68 L104 82 H96Z', sk: PL, w: 3 })}`, mond: ''
      };
    }
  });
  D0('leguaan', 'Dutje', {   // altijd bijna in slaap
    sch: 72, st: { blij: { o: 'half' }, praat: { o: 'half' }, wijs: { o: 'half' }, stil: { o: 'slaap' } },
    g: { o: { x1: 62, x2: 106, y: 116, s: 1.12, kl: '#C2541B', by: 23, bk: '#4F8A12', lid: '#A6D93B' }, m: { x: 84, y: 146, s: .9 } },
    teken: () => ({
      achter: `${pstreep('M140 168 C190 176 194 128 168 122 C152 120 150 138 164 140', 21)}${pstreep('M140 168 C190 176 194 128 168 122 C152 120 150 138 164 140', 14, '#A6D93B')}${[[116, 116, 20], [134, 122, 30], [148, 134, 44]].map(([x, y, r]) => `<g transform="translate(${x} ${y}) rotate(${r})">${vorm('M-11 6 L0 -18 L11 6Z', '#FF9A3D', { w: 3.2 })}</g>`).join('')}`,
      lijf: `${vorm('M84 134 C120 116 158 134 160 164 Q160 184 142 184 H90Z', '#A6D93B', { s: 'M84 172 Q130 180 162 162 V190 H84Z', sk: '#79AB1E', in: '<circle cx="132" cy="146" r="5" fill="#79AB1E"/><circle cx="146" cy="158" r="4" fill="#79AB1E"/><circle cx="122" cy="158" r="3.500" fill="#79AB1E"/>' })}
        ${vorm('M18 176 Q14 160 34 162 H132 Q150 160 148 176 Q150 192 132 190 H34 Q14 192 18 176Z', '#8E6BFF', { s: 'M14 180 H152 V194 H14Z', sk: '#6A47D9' })}${zster(34, 176, 5, '#FFE58A')}${zster(132, 176, 5, '#FFE58A')}`,
      hoofd: `${[[52, 80, -18], [72, 70, -6], [94, 70, 6], [114, 80, 18]].map(([x, y, r]) => `<g transform="translate(${x} ${y}) rotate(${r})">${vorm('M-11 10 L0 -20 L11 10Z', '#FF9A3D', { w: 3.2 })}</g>`).join('')}
        ${vorm('M84 76 C118 76 136 96 136 124 C136 152 114 168 84 168 C54 168 32 152 32 124 C32 96 50 76 84 76Z', '#A6D93B', { s: 'M30 140 Q50 164 84 162 Q120 163 138 136 V172 H30Z', sk: '#79AB1E', l: 'M44 104 Q52 88 70 84 Q58 94 54 110Z' })}${bloos(46, 122, 142, .9, '#FF7CA8', .6)}<circle cx="80" cy="134" r="1.800" fill="${PL}"/><circle cx="89" cy="134" r="1.800" fill="${PL}"/>
        <g transform="rotate(-6 84 88)">${pstreep('M36 98 Q84 72 132 98', 5)}${vorm('M46 84 Q84 66 122 84 Q124 100 108 100 Q92 100 84 92 Q76 100 60 100 Q44 100 46 84Z', '#FF7CA8', { w: 3.2 })}${pstreep('M58 88 q7 5 14 0 M96 88 q7 5 14 0', 2.8)}</g>`
    })
  });
  D0('uil', 'Flap', {   // een vleermuis die altijd ondersteboven hangt
    draai: 98, sch: .1, g: { o: { x1: 78, x2: 122, y: 82, s: 1.16, kl: '#FFB01F', by: 22, bk: '#2C2F80' }, m: { x: 100, y: 108, s: .95 } },
    teken: st => {
      const wijd = /juich|dans|zwaai|aanval/.test(st.a), V = wijd ? 'M66 124 C34 96 14 96 2 108 C12 114 14 124 12 136 C24 130 32 134 36 144 C46 136 58 138 68 150Z' : 'M64 118 C44 122 36 146 46 176 C54 168 62 168 70 174 C76 164 84 160 90 162 L84 122Z';
      return {
        achter: `${pstreep('M88 172 V190 M112 172 V190', 8)}<g>${pstreep('M20 192 Q100 184 184 193', 17)}${pstreep('M20 192 Q100 184 184 193', 10, '#B9773A')}${vorm('M150 190 q14 10 26 2 q-10 -12 -26 -2Z', '#58C96B', { w: 3 })}</g>`,
        lijf: `${vorm('M100 108 C128 108 140 126 138 148 C136 170 120 180 100 180 C80 180 64 170 62 148 C60 126 72 108 100 108Z', '#5A5FC7', { s: 'M60 156 Q100 180 140 152 V186 H60Z', sk: '#3E4299' })}${rond(100, 148, 22, 22, '#FFD9B8')}<g class="f-vleugel">${vorm(V, '#3E4299', { l: 'M50 140 Q52 130 60 126 Q56 140 56 150Z', lo: .25 })}</g>${spiegel(`<g class="f-vleugel">${vorm(V, '#3E4299')}</g>`)}`,
        hoofd: `${[0, 1].map(i => { const o = vorm('M58 62 C38 40 36 14 46 4 C64 8 82 24 88 42Z', '#5A5FC7', { in: '<path d="M58 54 C46 38 44 22 49 14 C62 20 72 30 78 42Z" fill="#FF9EBB"/>' }); return i ? spiegel(o) : o; }).join('')}
          ${vorm('M100 34 C134 34 152 54 152 80 C152 108 132 124 100 124 C68 124 48 108 48 80 C48 54 66 34 100 34Z', '#5A5FC7', { s: 'M46 92 Q62 120 100 118 Q140 120 154 90 V128 H46Z', sk: '#3E4299', in: '<path d="M100 60 C112 44 146 52 146 82 C146 106 126 120 100 120 C74 120 54 106 54 82 C54 52 88 44 100 60Z" fill="#FFD9B8"/>' })}${bloos(60, 140, 102, .85)}${vlak('M95 97 q5 -4 10 0 q-1 5 -5 5 q-4 0 -5 -5Z', PL)}`,
        kopVoor: vlak('M90 107 l3 7 l3 -6Z M110 107 l-3 7 l-3 -6Z', '#fff')
      };
    }
  });
  D0('wolk', 'Wiebel', {   // een zwevend kwalletje
    sch: 34, g: { o: { x1: 76, x2: 124, y: 78, s: 1.16, kl: '#7A3BE0', by: 24, bk: '#4A8FD9' }, m: { x: 100, y: 102, s: .95 } },
    teken: () => ({
      achter: `<g class="f-slier">${[['M58 112 q-14 16 0 30 t-4 30', '#FF9EC9'], ['M80 116 q-12 18 2 34 t-2 28', '#A88CFF'], ['M100 118 q12 16 0 32 t2 32', '#FF9EC9'], ['M120 116 q12 18 -2 34 t4 26', '#A88CFF'], ['M142 112 q14 16 0 30 t6 26', '#FF9EC9']].map(([d, k]) => pstreep(d, 15) + pstreep(d, 8, k)).join('')}</g>`,
      lijf: '', hoofd: `${vorm('M100 18 C146 18 170 52 168 98 A17 17 0 0 1 134 114 A17 17 0 0 1 100 118 A17 17 0 0 1 66 114 A17 17 0 0 1 32 98 C30 52 54 18 100 18Z', '#A9DCFF', { s: 'M28 96 Q100 126 172 92 V130 H28Z', sk: '#6FB4F0', l: 'M46 70 Q52 38 84 30 Q62 46 60 74Z', lo: .75, in: '<circle cx="136" cy="42" r="7" fill="#fff" opacity=".6"/><circle cx="150" cy="60" r="4" fill="#fff" opacity=".6"/>' })}${bloos(54, 146, 98, 1)}`
    })
  });
  D0('schildpad', 'Palmpje', {   // op zijn schild ligt een heel klein eiland
    sch: 70, g: { o: { x1: 40, x2: 78, y: 120, s: 1.04, kl: '#8A4A1E', by: 22, bk: '#1F7F63' }, m: { x: 59, y: 144, s: .85 } },
    teken: () => ({
      achter: `<g class="f-palm">${pstreep('M128 92 Q120 62 134 34', 15)}${pstreep('M128 92 Q120 62 134 34', 8, '#C98A4B')}${pstreep('M124 78 h8 M124 66 h7 M126 54 h7', 2.2)}${['M134 36 C116 14 92 20 86 40 C102 34 116 36 134 36Z', 'M134 36 C152 14 178 22 182 44 C166 36 152 36 134 36Z', 'M134 36 C112 34 100 50 104 68 C114 54 122 46 134 36Z', 'M134 36 C156 34 168 50 162 70 C154 56 146 46 134 36Z', 'M134 36 C122 16 130 2 146 0 C142 12 142 24 134 36Z'].map((d, i) => vorm(d, i % 2 ? '#3FBF5F' : '#58D978', { w: 3.2 })).join('')}<circle cx="128" cy="42" r="5.500" fill="#8A4A1E" stroke="${PL}" stroke-width="2.600"/><circle cx="140" cy="44" r="5.500" fill="#8A4A1E" stroke="${PL}" stroke-width="2.600"/></g>
        ${vorm('M180 166 q16 0 14 12 q-10 4 -20 -2Z', '#3FC79A')}`,
      lijf: `${vorm('M96 168 h26 v14 q0 8 -13 8 q-13 0 -13 -8Z', '#2BA57C')}${vorm('M150 168 h26 v14 q0 8 -13 8 q-13 0 -13 -8Z', '#2BA57C')}
        ${vorm('M70 172 C64 118 92 88 128 88 C166 88 190 120 186 172 Q128 184 70 172Z', '#FFE0A3', { s: 'M66 156 Q128 178 190 152 V188 H66Z', sk: '#23A6D9', in: '<path d="M66 154 q8 -7 16 0 t16 0 t16 0 t16 0 t16 0 t16 0 t16 0 t16 0" stroke="#fff" stroke-width="4" fill="none"/><path d="M104 118 l3 6 6 1 -4.500 4 1 6 -5.500 -3 -5.500 3 1 -6 -4.500 -4 6 -1Z" fill="#FF7A5C"/><circle cx="150" cy="124" r="5" fill="#fff"/><circle cx="162" cy="136" r="3" fill="#E8B968"/><circle cx="132" cy="136" r="3" fill="#E8B968"/>' })}`,
      hoofd: `${vorm('M60 84 C88 84 102 102 102 126 C102 150 84 164 60 164 C36 164 16 150 16 126 C16 102 32 84 60 84Z', '#4FD9A8', { s: 'M14 138 Q30 160 60 158 Q90 159 104 134 V168 H14Z', sk: '#2BA57C', l: 'M26 110 Q32 96 48 92 Q38 100 36 114Z' })}${bloos(28, 90, 142, .8)}`,
      voor: vorm('M40 190 Q36 172 54 172 Q72 172 70 190Z', '#2BA57C')
    })
  });
  D0('eenhoorn', 'Softie', {   // de hoorn is een ijsje, en het smelt
    vb: '-5 -10 210 210',
    g: { o: { x1: 78, x2: 122, y: 92, s: 1.16, kl: '#D9429B', by: 24, bk: '#C98AB0', wimper: 1 }, m: { x: 100, y: 122, s: .82 } },
    teken: () => ({
      achter: vorm('M134 156 C166 138 186 156 178 182 C172 170 164 170 158 180 C152 172 144 174 138 180Z', '#8FE8D0', { s: 'M150 150 H190 V190 H160Z', sk: '#57C7A8' }),
      lijf: `${vorm('M100 124 C126 124 140 142 140 162 Q140 182 124 182 H76 Q60 182 60 162 C60 142 74 124 100 124Z', '#FFF7EC', { s: 'M58 168 Q100 180 142 164 V188 H58Z', sk: '#EAD2C4' })}${poot(78, 190, 14, '#FF8DB4')}${poot(122, 190, 14, '#FF8DB4')}`,
      kopAchter: `${[0, 1].map(i => { const o = vorm('M58 66 C42 52 42 36 50 30 C64 34 74 44 78 56Z', '#FFF7EC', { in: '<path d="M58 60 C50 50 49 42 52 38 C62 42 68 48 72 56Z" fill="#FFB3C6"/>' }); return i ? spiegel(o) : o; }).join('')}
        ${vorm('M146 60 A15 15 0 0 1 164 82 A15 15 0 0 1 166 108 A14 14 0 0 1 156 130 A12 12 0 0 1 138 128 L132 66Z', '#8FE8D0', { s: 'M150 60 H176 V136 H146Z', sk: '#57C7A8' })}`,
      hoofd: `${vorm('M100 48 C134 48 152 66 152 92 C152 122 132 138 100 138 C68 138 48 122 48 92 C48 66 66 48 100 48Z', '#FFF7EC', { s: 'M46 106 Q62 133 100 132 Q140 133 154 104 V142 H46Z', sk: '#EAD2C4' })}${rond(100, 122, 30, 14, '#FFE1D6')}<circle cx="91" cy="115" r="1.900" fill="${PL}"/><circle cx="109" cy="115" r="1.900" fill="${PL}"/>${bloos(58, 142, 112, .9)}`,
      kopVoor: `<g class="f-ijs">${vorm('M80 50 L100 -2 L120 50 Q100 60 80 50Z', '#F5B95F', { s: 'M104 -4 H124 V60 H108Z', sk: '#D98F2E', in: '<path d="M84 40 L108 16 M92 52 L114 30 M116 40 L92 16 M108 52 L86 30" stroke="#C77F22" stroke-width="2.200"/>' })}
        ${vorm('M66 62 C62 44 82 38 100 40 C118 38 138 44 134 62 C134 76 126 78 124 68 C122 62 116 62 114 68 C112 82 102 82 101 70 C100 64 94 62 92 68 C90 76 82 74 80 68 C76 62 74 78 68 74 Q64 70 66 62Z', '#FF9EC9', { s: 'M64 58 Q100 72 136 56 V84 H64Z', sk: '#E86FA5', l: 'M76 52 Q84 45 96 45 Q86 50 82 57Z', lo: .7 })}<path d="M88 50 l4 3 M108 48 l5 -1 M100 56 l1 4 M120 54 l3 3 M78 60 l4 -1" stroke-width="3" stroke-linecap="round" stroke="#5B8DEF"/><path d="M96 48 l4 -1 M114 57 l3 -2" stroke-width="3" stroke-linecap="round" stroke="#FFD84A"/></g>`
    })
  });
  D0('draak', 'Peper', {   // een peperdraak die bellen hikt in plaats van vuur
    g: { o: { x1: 78, x2: 122, y: 90, s: 1.16, kl: '#2E9E4A', by: 23, bk: '#A81C22' }, m: { x: 100, y: 118, s: 1 } },
    teken: st => ({
      achter: `<g class="f-vleugel">${vorm('M52 112 C26 86 8 90 4 104 C14 106 16 116 14 126 C26 120 34 126 36 136 C44 130 52 132 58 138Z', '#FFD84A', { s: 'M20 124 L58 120 V142 H30Z', sk: '#E8A61F' })}</g>${spiegel(`<g class="f-vleugel">${vorm('M52 112 C26 86 8 90 4 104 C14 106 16 116 14 126 C26 120 34 126 36 136 C44 130 52 132 58 138Z', '#FFD84A')}</g>`)}
        ${vorm('M132 160 C160 170 176 160 176 140 C188 152 188 182 158 184 C146 184 136 180 128 176Z', '#F0383E', { s: 'M134 176 Q170 180 184 150 V190 H130Z', sk: '#B81D2C' })}`,
      lijf: `${vorm('M100 40 C120 32 152 42 154 82 C156 112 146 134 142 152 C138 174 124 184 100 184 C76 184 62 174 58 152 C54 134 44 112 46 82 C48 42 80 32 100 40Z', '#F0383E', { s: 'M54 144 Q100 176 146 142 V190 H54Z M124 40 Q140 84 126 140 L160 130 V40Z', sk: '#B81D2C', l: 'M58 78 Q60 54 78 50 Q68 62 68 84Z', lo: .6 })}${vorm('M100 134 C118 134 126 146 124 158 C122 172 114 178 100 178 C86 178 78 172 76 158 C74 146 82 134 100 134Z', '#FFE3A8', { w: 3 })}${pstreep('M82 150 q18 6 36 0 M81 163 q19 6 38 0', 2.4, '#D9A24A')}${poot(76, 190, 14, '#B81D2C')}${poot(124, 190, 14, '#B81D2C')}`,
      hoofd: `<g class="f-steel">${vorm('M66 46 C74 34 88 34 94 36 C92 24 98 12 114 8 L118 18 C108 22 106 30 108 36 C118 34 130 38 134 48 C122 46 118 52 112 58 C108 50 100 50 94 58 C88 50 78 44 66 46Z', '#46B85A', { s: 'M66 50 Q100 40 134 52 V62 H66Z', sk: '#2A8A3E' })}</g>${bloos(58, 142, 112, .95, '#FFB08A', .7)}<circle cx="94" cy="106" r="2" fill="${PL}"/><circle cx="106" cy="106" r="2" fill="${PL}"/>`,
      voor: `<g class="fx-zweef" fill="#CFF3FF" fill-opacity=".7" stroke="${PL}" stroke-width="2.400"><circle cx="160" cy="70" r="10"/><circle cx="176" cy="46" r="7"/><circle cx="162" cy="30" r="4.500"/></g>`
    })
  });
}
