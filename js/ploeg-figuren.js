'use strict';
/* =====================================================================
   De Sterrenploeg – de hoofdrollen
   Elk figuur: eigen vorm, eigen kleuren, één raar ding. Zie FIGUREN.md.
   ===================================================================== */

/* ---------- MEK, de sterrengeit (de gids) ----------
   Raar ding: hij at een ster op. Die woont nu in zijn buik, heet Pit, en doet zijn humeur na. */
{
  const vacht = '#FFF1D9', vs = '#F1D5AE', bruin = '#D9772E', bs = '#B75A1B', hoef = '#5A3A5E', cape = '#12A5A8';
  const hoefje = (x, y, h, hs) => `<g transform="translate(${x} ${y}) rotate(${pf(h)})">${vorm('M-5 -8 L6 -8.500 Q12 -7 12 0 Q12 7 6 8.500 L-5 8Z', hoef, { l: 'M-4 -7 h12 v4 h-12Z', lo: .3 })}${pstreep(hs === 'wijs' ? 'M3 0 H12' : 'M5 0 H12', 2.4)}</g>`;
  FIG.mek = {
    n: 'Mek', sch: 46,
    g: { o: { x1: 73, x2: 127, y: 88, s: 1.22, kl: '#1E8FA8', by: 23, bk: bs }, m: { x: 100, y: 117, s: .95 } },
    arm: { sx: 30, sy: 160, w: 13, kl: vacht, hand: hoefje, kin: [16, 142], borst: [15, 176], wang: [44, 118] },
    teken(st) {
      const pit = { hart: '#FF7CA8', troost: '#FF9EBB', feral: '#FF8A1F', oeps: '#7FC4FF', denk: '#7FC4FF', zweet: '#7FC4FF', sip: '#7FC4FF', slaap: '#C9B6FF', boos: '#FF5A4D' }[st.naam] || '#FFD23F', pid = 'pp' + (++PN);
      const pm = { slaap: 'M96 181 q4 3 8 0', oeps: 'M96 183 q4 -4 8 0', denk: 'M96 182 h8', sip: 'M96 184 q4 -4 8 0', feral: 'M94 179 q6 10 12 0Z' }[st.naam] || 'M95 180 q5 6 10 0';
      const oor = `<g class="f-oor">${vorm('M60 74 C40 58 12 62 3 84 C-3 102 12 110 26 105 C42 99 54 96 62 92Z', bruin, { s: 'M62 88 C44 92 28 98 14 108 L60 112Z', sk: bs })}${vlak('M50 78 C36 70 20 74 13 87 C10 98 20 99 28 95 C38 90 46 90 54 88Z', '#FFB3B8')}</g>`;
      return {
        achter: `<g class="f-staart">${vorm('M132 190 Q150 190 153 170 Q160 176 158 184 Q168 178 168 166 Q178 194 150 204 Q138 206 132 200Z', vacht, { s: 'M132 200 Q152 200 166 182 L172 206Z', sk: vs })}</g>
          <g class="f-cape">${vorm('M66 144 Q100 134 134 144 C146 160 158 178 168 192 Q158 192 154 202 Q144 194 134 203 Q120 196 100 204 Q80 196 66 203 Q56 194 46 202 Q42 192 32 192 C42 178 54 160 66 144Z', cape, { s: 'M66 144 L78 206 H122 L134 144 Q150 200 170 196 V210 H30 V196 Q52 198 66 144Z', in: `${zster(47, 187, 4, '#FFE58A')}${zster(152, 185, 4, '#FFE58A')}` })}</g>`,
        lijf: `${[80, 120].map(x => `<g>${vorm(`M${x - 10} 194 H${x + 10} V208 H${x - 10}Z`, vacht, { s: `M${x - 10} 194 H${x + 10} V201 H${x - 10}Z`, sk: vs })}${vorm(`M${x - 11} 206 H${x + 11} Q${x + 14} 218 ${x + 11} 219 H${x - 11} Q${x - 14} 218 ${x - 11} 206Z`, hoef)}${pstreep(`M${x} 211 V218`, 2.6)}</g>`).join('')}
          ${vorm('M100 140 C124 140 137 158 137 178 C137 200 122 208 100 208 C78 208 63 200 63 178 C63 158 76 140 100 140Z', vacht, { s: 'M60 190 Q100 206 140 184 V214 H60Z M63 140 H137 V158 Q100 172 63 158Z', sk: vs })}
          <radialGradient id="${pid}"><stop offset="0" stop-color="${pit}" stop-opacity=".95"/><stop offset=".55" stop-color="${pit}" stop-opacity=".45"/><stop offset="1" stop-color="${pit}" stop-opacity="0"/></radialGradient>
          <g class="f-pit"><circle cx="100" cy="178" r="29" fill="url(#${pid})"/>${zster(100, 178, 17, pit)}<path d="${starPath(100, 178, 17.500, 9.400)}" fill="none" stroke="#fff" stroke-width="2.200" stroke-linejoin="round" opacity=".85"/>
            ${st.naam === 'slaap' ? pstreep('M91.500 175 q2 2 4 0 M104.500 175 q2 2 4 0', 1.9) : `<circle cx="94.500" cy="175.500" r="1.900" fill="${PL}"/><circle cx="105.500" cy="175.500" r="1.900" fill="${PL}"/>`}<path d="${pm}" fill="${/Z/.test(pm) ? MB : 'none'}" stroke="${PL}" stroke-width="1.900" stroke-linecap="round"/></g>`,
        kopAchter: `${oor}${spiegel(oor)}
          <g class="f-hoorn">${vorm('M62 58 C48 42 46 20 60 5 C66 -1 74 5 71 13 C67 26 74 38 88 46Z', '#F6B93B', { s: 'M62 58 C54 42 56 22 66 6 L40 6 V60Z', sk: '#DE8F1D' })}${pstreep('M53 34 Q62 34 69 28 M53 22 Q61 23 69 17 M58 46 Q68 46 76 39', 2.8)}</g>
          <g class="f-hoorn">${vorm('M138 58 C150 48 158 36 154 24 C168 26 182 20 184 8 C176 12 164 6 152 10 C134 16 132 34 112 46Z', '#F6B93B', { s: 'M138 58 C152 46 160 34 158 24 L184 8 V60Z', sk: '#DE8F1D' })}${pstreep('M131 34 Q138 40 148 40 M139 20 Q144 27 153 27 M157 9 Q158 17 162 23', 2.8)}
            <g transform="rotate(38 141 47)"><rect x="131" y="43" width="20" height="9" rx="4.500" fill="#FF9EBB" stroke="${PL}" stroke-width="2.600"/><circle cx="141" cy="47.500" r="1.400" fill="${PL}"/></g></g>`,
        hoofd: `${vorm('M100 38 C134 38 155 58 155 88 C155 117 132 137 100 137 C68 137 45 117 45 88 C45 58 66 38 100 38Z', vacht, { s: 'M45 104 Q56 132 100 131 Q146 131 155 98 V140 H45Z', sk: vs, in: `<path d="M152 54 C132 48 106 62 106 86 C106 106 124 112 140 108 C152 104 160 92 158 74Z" fill="${bruin}"/><path d="M106 86 C106 106 124 112 140 108 C150 105 158 96 158 84 L158 112 L106 114Z" fill="${bs}" opacity=".45"/>` })}
          ${rond(100, 116, 30, 18.500, '#FFFBF3')}
          ${bloos(61, 139, 110, .9)}
          <g class="f-kuif">${vorm('M72 52 C68 34 84 24 92 34 C94 16 114 14 113 31 C123 23 137 33 127 50 C118 42 112 44 110 54 C104 44 96 46 92 58 C88 48 80 46 72 52Z', bruin, { s: 'M72 52 C80 42 90 44 92 58 C96 46 104 44 110 54 C112 44 120 42 127 50 V60 H72Z', sk: bs })}</g>
          ${vorm('M89 101 Q100 95 111 101 Q111 109 100 113 Q89 109 89 101Z', '#F07A8C', { w: 3, l: 'M92 101 Q97 98 101 99.500 Q97 103 93 103Z', lo: .7 })}`,
        kopVoor: `<g class="f-sik">${vorm('M90 134 Q88 152 102 161 Q101 154 106 152 Q112 146 110 134 Q100 138 90 134Z', bruin, { s: 'M100 134 H112 V162 H100Z', sk: bs })}</g>${st.gek ? `<g class="f-hap"><text x="30" y="60" font-family="Fredoka, sans-serif" font-weight="700" font-size="34" fill="#FFD23F" stroke="${PL}" stroke-width="6" paint-order="stroke" stroke-linejoin="round" transform="rotate(-14 30 60)">HAP</text></g>` : ''}`
      };
    }
  };
}

/* ---------- PROFESSOR KNAL (rekenen) ----------
   Tien driekwart jaar oud. Raar ding: haar snor. Die leeft, heet Harrie en heeft een eigen mening. */
{
  const huid = '#8F5836', hs = '#6E3F25', haar = '#3B2140', hl = '#6A3F70', jas = '#FFFFFF', js = '#D5D3F0', paars = '#7A4BE0', geel = '#FFCF33';
  const flap = (x, y, h, hs2, kant) => `<g transform="translate(${x} ${y}) rotate(${pf(h)})">${hs2 === 'wijs' ? `<g transform="translate(12 0)">${wantje(huid)(0, 0, 0, 'wijs')}</g>${vorm('M-10 -12 L8 -12 Q12 0 8 12 L-10 12Z', jas, { s: 'M-10 3 H12 V14 H-10Z', sk: js })}` : vorm('M-10 -11 L6 -13 L22 -14 Q32 -8 30 2 Q28 13 20 13 L4 12 L-10 11Z', jas, { s: 'M-10 3 L32 4 V16 H-10Z', sk: js }) + pstreep('M8 -12 Q12 0 7 11', 2.6)}</g>`;
  FIG.knal = {
    n: 'Professor Knal', sch: 48,
    g: { o: { x1: 75, x2: 125, y: 96, s: 1.12, kl: '#7A3FC0', by: 23, bk: haar, wimper: 1 }, m: { x: 100, y: 131, s: .74 } },
    arm: { sx: 33, sy: 162, w: 15, kl: jas, hand: flap, k: .84, kin: [22, 146], borst: [18, 178], wang: [54, 124] },
    teken(st, o = {}) {   // o.harrie: 'groen' (mislukte drank) of 'lang' (te hard gegroeid)
      const snor = o.harrie === 'groen' ? '#63C84A' : '#FF7A1F', ss = o.harrie === 'groen' ? '#3A9430' : '#D9540C', lang = o.harrie === 'lang';
      const los = st.gek, H = lang ? 'translate(100 124) scale(1.75 1.45) translate(-100 -120)' : los ? 'translate(4 -92) rotate(-8 100 124)' : { lach: 'translate(0 -3)', feral: 'translate(0 -5)', oeps: 'translate(0 2)' }[st.naam] || '';
      const omh = /lach|feral|trots|hart|zwaai|snap|gek/.test(st.naam), oml = /oeps|sip|zweet|slaap|war/.test(st.naam);
      const punt = omh ? [96, 20] : oml ? [140, 46] : [112, 30];   // Harrie gaat omhoog of omlaag met de bui
      const kant = `C92 111 76 111 64 120 C52 129 40 128 ${punt[1]} ${punt[0]} C${punt[1] - 5} ${punt[0] + (oml ? 10 : 18)} 34 146 56 146 C76 146 92 141 100 131`;
      const spieg = `C108 141 124 146 144 146 C166 146 ${205 - punt[1]} ${punt[0] + (oml ? 10 : 18)} ${200 - punt[1]} ${punt[0]} C160 128 148 129 136 120 C124 111 108 111 100 119Z`;
      const ho = st.naam === 'slaap' ? pstreep('M76 129 q4 3 8 0 M116 129 q4 3 8 0', 2.4) : [80, 120].map(x => `<ellipse cx="${x}" cy="128" rx="5" ry="5.600" fill="#fff" stroke="${PL}" stroke-width="2.200"/><circle cx="${x + (st.a === 'wijs' ? 1.8 : 0)}" cy="128.500" r="2.500" fill="${PL}"/>`).join('');
      return {
        lijf: `${[84, 116].map(x => vorm(`M${x - 9} 196 H${x + 9} V208 Q${x + 17} 210 ${x + 15} 219 H${x - 13} Q${x - 14} 210 ${x - 9} 206Z`, paars, { s: `M${x - 14} 212 H${x + 18} V220 H${x - 14}Z` })).join('')}
          ${vorm('M70 146 Q100 136 130 146 L144 204 Q100 214 56 204Z', jas, { s: 'M56 194 Q100 206 144 194 V214 H56Z M70 144 H130 V156 Q100 166 70 156Z', sk: js })}
          ${vorm('M88 145 Q100 150 112 145 L118 207 Q100 210 82 207Z', geel, { s: 'M88 145 H112 V158 Q100 162 86 158Z', sk: '#E8A613' })}
          <g font-family="Fredoka, sans-serif" font-weight="700" font-size="20" fill="${PL}" text-anchor="middle"><text x="100" y="179">3</text><text x="100" y="201">4</text></g>${pstreep('M91 183.500 H109', 3)}
          ${pstreep('M88 146 L82 158 L88 164 L84 206 M112 146 L118 158 L112 164 L116 206', 3)}<circle cx="70" cy="186" r="2.600" fill="${PL}"/>${pstreep('M126 180 h12 v10', 2.6)}`,
        kopAchter: `<g class="f-kuif">${vorm(bobbels(100, 30, 27, 21, 9, .2), haar, { s: 'M70 36 Q100 62 132 34 V60 H70Z', sk: shade(haar, -.3), l: 'M80 20 Q90 10 104 12 Q92 18 86 28Z', lo: .28 })}</g>${vorm('M80 50 Q100 58 120 50 L122 60 Q100 68 78 60Z', '#2FC6B8')}
          ${vorm(ell(50, 100, 9, 11), huid)}${vorm(ell(150, 100, 9, 11), huid)}`,
        hoofd: `${vorm('M100 52 C132 52 150 70 150 98 C150 126 130 146 100 146 C70 146 50 126 50 98 C50 70 68 52 100 52Z', huid, { s: 'M50 112 Q62 140 100 140 Q140 140 150 108 V150 H50Z M50 84 Q100 62 150 84 V60 H50Z', sk: hs })}
          ${vorm('M46 98 C40 62 66 46 100 46 C134 46 160 62 154 98 C150 92 148 86 146 82 Q138 84 132 74 Q124 80 116 71 Q108 78 100 70 Q92 78 84 71 Q76 80 68 74 Q62 84 54 82 C52 86 50 92 46 98Z', haar, { l: 'M60 68 Q74 52 96 51 Q78 58 68 72Z', lo: .25 })}
          <g>${pstreep('M50 70 Q100 48 150 70', 9)}${pstreep('M50 70 Q100 48 150 70', 4, '#FF7A1F')}${[82, 118].map(x => `<circle cx="${x}" cy="58" r="13.500" fill="#2FC6B8" stroke="${PL}" stroke-width="3.600"/><circle cx="${x}" cy="58" r="9.500" fill="#A8F2EA"/><path d="M${x - 6} 60 L${x + 2} 51" stroke="#fff" stroke-width="4" stroke-linecap="round"/>`).join('')}</g>
          ${bloos(60, 140, 113, .85, '#FF5C4D', .4)}${pstreep('M97 111 q3 3 6 0', 2.6, hs)}`,
        kopVoor: `<g transform="${H}"><g class="f-snor">${vorm(`M100 119 ${kant} ${spieg}`, snor, { s: 'M30 138 Q58 150 100 128 Q142 150 170 138 V152 H30Z', sk: ss, l: 'M60 124 Q74 114 88 116 Q74 118 66 126Z', lo: .5 })}${pstreep('M100 121 V130', 2.6)}${ho}${los ? pstreep('M40 116 q-10 -6 -14 2 M160 116 q10 -6 14 2 M36 108 q-6 -10 -14 -4 M164 108 q6 -10 14 -4', 3) : ''}</g></g>`
      };
    }
  };
}

/* ---------- JUF SLIJM (taal) ----------
   Een slak met een boekenkast als huis. Raar ding: haar slijmspoor schrijft woorden. */
{
  const lila = '#CDB0FF', ls = '#A683E8', huis = '#D93B7C', hs = '#A82460', goud = '#FFC533';
  const handje = (x, y, h, hs2) => hs2 === 'wijs' ? wantje(lila)(x, y, h, 'wijs') : `${vorm(ell(x, y, 7.5), lila, { w: 3.2 })}`;
  FIG.slijm = {
    n: 'Juf Slijm', vb: '0 0 200 238', sch: 74,
    g: { o: { x1: 40, y1: 46, x2: 92, y: 42, s: 1.16, kl: '#3F7BD9', by: 27, bk: ls, wimper: 1 }, m: { x: 66, y: 118, s: .86 } },
    arm: { cx: 66, sx: 25, sy: 158, w: 9, kl: lila, hand: handje, k: .72, kin: [16, 138], borst: [12, 170], wang: [34, 122] },
    teken(st) {
      const zak = st.naam === 'slaap' || st.naam === 'sip' ? 10 : 0, in_ = st.gek;
      const boek = (x, y, b, h, kl, r = 0) => `<g transform="rotate(${r} ${x + b / 2} ${y + h})">${vorm(`M${x} ${y} H${x + b} V${y + h} H${x}Z`, kl, { w: 2.8 })}${pstreep(`M${x + 2.5} ${y + 6} H${x + b - 2.5}`, 2, '#fff')}</g>`;
      return {
        achter: `<path d="M12 219 Q30 208 60 212 H176 Q200 210 199 224 Q196 237 160 236 Q130 236 116 227 H40 Q10 228 12 219Z" fill="#8FF0D0" opacity=".75"/>
          <g>${boek(96, 58, 11, 40, '#2FC6B8', -26)}${boek(110, 46, 13, 44, '#FFC533', -12)}${boek(125, 40, 11, 48, '#5B8DEF', -2)}${boek(138, 46, 14, 44, '#FF7A4D', 9)}${boek(154, 56, 11, 42, '#8E6BFF', 24)}</g>`,
        lijf: `${vorm('M36 112 C34 150 26 176 20 198 Q14 218 34 218 H172 Q194 218 190 206 Q186 198 170 200 C130 204 104 190 100 150 L98 112Z', lila, { s: 'M30 200 Q90 214 192 204 V220 H14Z M78 150 Q84 190 130 200 L100 206 Q72 190 68 150Z', sk: ls })}
          ${pstreep('M48 208 h12 M70 210 h12 M150 210 h14', 2.8, ls)}
          <g class="f-huis">${vorm(ell(138, 136, 52), huis, { s: 'M86 146 A52 52 0 0 0 190 146 V192 H86Z', sk: hs, l: 'M96 112 Q110 90 136 88 Q116 98 106 118Z', lo: .35 })}
            ${vorm(ell(138, 136, 37), '#4A2660', { in: `
              <rect x="98" y="134" width="82" height="6" fill="#F0A84B"/><rect x="98" y="166" width="82" height="12" fill="#F0A84B"/>
              ${[[108, 112, 8, 22, '#FFC533'], [117, 107, 9, 27, '#FF7A4D'], [127, 114, 7, 20, '#8FF0D0'], [135, 105, 10, 29, '#5B8DEF'], [146, 110, 8, 24, '#FF9EBB'], [155, 113, 9, 21, '#CDB0FF'], [106, 146, 9, 20, '#5B8DEF'], [116, 143, 8, 23, '#FF9EBB'], [150, 144, 9, 22, '#FFC533'], [160, 148, 8, 18, '#2FC6B8']].map(([x, y, b, h, k]) => `<rect x="${x}" y="${y}" width="${b}" height="${h}" fill="${k}" stroke="${PL}" stroke-width="1.800"/>`).join('')}
              <g transform="rotate(-20 134 166)"><rect x="126" y="148" width="16" height="7" fill="#fff" stroke="${PL}" stroke-width="1.800"/><rect x="127" y="155" width="15" height="7" fill="#FF7A4D" stroke="${PL}" stroke-width="1.800"/></g>` })}</g>
          ${vorm('M34 146 Q42 158 50 150 Q58 162 66 152 Q74 162 82 150 Q92 158 98 144 L98 134 H36Z', '#fff', { s: 'M34 134 H100 V143 Q66 154 34 143Z', sk: '#DCD3F5' })}<circle cx="66" cy="150" r="5.500" fill="${goud}" stroke="${PL}" stroke-width="2.800"/>`,
        kopAchter: `${[['M54 98 Q44 84 40 60', 0], ['M80 98 Q92 84 92 56', 0]].map(([d]) => pstreep(d, 20) + pstreep(d, 12.6, lila)).join('')}`,
        hoofd: `${vorm('M66 84 C92 84 106 96 106 113 C106 132 90 142 66 142 C42 142 28 132 28 113 C28 96 42 84 66 84Z', lila, { s: 'M28 118 Q40 137 66 136 Q94 137 106 116 V146 H28Z', sk: ls, l: 'M38 104 Q46 92 60 91 Q48 98 44 108Z', lo: .5 })}${bloos(42, 90, 119, .85)}`,
        kopVoor: `<g class="f-bril" fill="none" stroke="${PL}"><circle cx="40" cy="46" r="24" stroke-width="8.600"/><circle cx="92" cy="42" r="24" stroke-width="8.600"/><path d="M63 40 Q66 36 69 39" stroke-width="8.600"/></g><g fill="none" stroke="${goud}" stroke-width="4"><circle cx="40" cy="46" r="24"/><circle cx="92" cy="42" r="24"/><path d="M63 40 Q66 36 69 39"/></g><path d="M22 40 Q26 28 36 26 M74 36 Q78 24 88 22" stroke="#fff" stroke-width="3.400" fill="none" stroke-linecap="round" opacity=".8"/>`,
        voor: `<g class="f-spoor" font-family="Fredoka, sans-serif" font-weight="700" font-size="17" fill="#0E8F72"><text x="150" y="232">${in_ ? 'boe!' : { slaap: 'zzz', feral: 'JAA!', denk: 'hm…', troost: 'lief', lach: 'haha' }[st.naam] || 'slijm'}</text></g>`
      };
    }
  };
}

/* ---------- TIO KOKO (Papiamentu) ----------
   Groot als een deur, zacht als een kussen. Raar ding: de huisjes op zijn hemd leven. Het wordt er dag en nacht. */
{
  const huid = '#6E4329', hs = '#51301C', zilver = '#ECEBF5', zs = '#BDBAD4';
  FIG.koko = {
    n: 'Tio Koko', sch: 70, vb: '0 -34 200 264',
    g: { o: { x1: 78, x2: 122, y: 78, s: 1.02, kl: '#7A4A1E', by: 25, bk: zilver }, m: { x: 100, y: 114, s: .95 } },
    arm: { sx: 60, sy: 146, w: 17, kl: huid, mouw: '#FFFFFF', mt: .46, hand: wantje(huid), k: 1.04, kin: [30, 128], borst: [20, 168], wang: [58, 104] },
    teken(st) {
      const nacht = st.naam === 'slaap', feest = /feral|lach|dans|snap/.test(st.naam), mist = /oeps|sip|zweet|denk/.test(st.naam);
      const lucht = nacht ? '#23286E' : feest ? '#FF9A5C' : mist ? '#A9C4D9' : '#6FD0F7', raam = nacht || feest ? '#FFE58A' : '#FFFFFF';
      const huis = (x, b, h, kl, i) => { const y = 196 - h, m = x + b / 2; return `<g><path d="M${x} 200 V${y} L${x + 3} ${y - 6} Q${m - 6} ${y - 8} ${m} ${y - 17} Q${m + 6} ${y - 8} ${x + b - 3} ${y - 6} L${x + b} ${y} V200Z" fill="${kl}" stroke="${PL}" stroke-width="2.400" stroke-linejoin="round"/><path d="M${x + 4} ${y - 1} H${x + b - 4}" stroke="#fff" stroke-width="2.600"/>${[0, 1].map(r => [0, 1].map(k => `<rect x="${pf(x + b * (.2 + k * .38))}" y="${y + 6 + r * 14}" width="${pf(b * .24)}" height="8.500" rx="1.500" fill="${raam}" stroke="${PL}" stroke-width="1.500"/>`).join('')).join('')}</g>`; };
      const vuur = feest ? [[62, 142, '#FFE58A'], [140, 146, '#FF7CA8'], [102, 140, '#8FF0D0']].map(([x, y, k]) => `<g stroke="${k}" stroke-width="2.600" stroke-linecap="round">${[...Array(8)].map((_, i) => `<path d="M${pf(x + 3 * Math.cos(i * .785))} ${pf(y + 3 * Math.sin(i * .785))} L${pf(x + 9 * Math.cos(i * .785))} ${pf(y + 9 * Math.sin(i * .785))}"/>`).join('')}</g>`).join('') : '';
      // de pan op zijn hoofd: altijd eten bij zich, voor als iemand honger krijgt
      const pan = s => { const los = /feral|wow|schrik|lach|dans/.test(s.naam); return `<g transform="rotate(-5 100 30)">${pstreep('M62 14 H44 Q38 14 38 20 Q38 25 45 25 H62 M138 14 H156 Q162 14 162 20 Q162 25 155 25 H138', 9)}${pstreep('M62 14 H44 Q38 14 38 20 Q38 25 45 25 H62 M138 14 H156 Q162 14 162 20 Q162 25 155 25 H138', 3.6, '#8E97B8')}
        ${vorm('M58 4 H142 L138 34 Q136 44 124 44 H76 Q64 44 62 34Z', '#FF7A4D', { s: 'M58 30 Q100 40 142 28 V48 H58Z', sk: '#D9532B', l: 'M66 9 H78 L80 32 Q72 32 70 28Z', lo: .5 })}${zster(104, 24, 8, '#FFE58A', 2)}
        <g transform="${los ? 'translate(16 -9) rotate(15 100 0)' : 'translate(2 1) rotate(4 100 0)'}"><g class="f-deksel">${vorm('M84 2 C84 -10 108 -14 122 2Z', '#F2B04C', { s: 'M84 0 H122 V6 H84Z', sk: '#C98325', w: 3 })}${vorm('M54 3 C58 -14 78 -20 100 -20 C122 -20 142 -14 146 3 Q100 9 54 3Z', '#FFC533', { s: 'M54 0 Q100 8 146 -2 V10 H54Z', sk: '#E09A1C', l: 'M68 -4 Q76 -14 92 -15 Q80 -10 76 -3Z' })}${vorm(ell(100, -24, 8, 6), '#FF7A4D', { w: 3 })}</g></g></g>`; };
      const baard = 'M50 84 C54 98 64 104 76 101 C86 98 92 97 100 99 C108 97 114 98 124 101 C136 104 146 98 150 84 A10 10 0 0 1 156 101 A11 11 0 0 1 151 120 A11 11 0 0 1 137 134 A11 11 0 0 1 119 143 A11 11 0 0 1 100 146 A11 11 0 0 1 81 143 A11 11 0 0 1 63 134 A11 11 0 0 1 49 120 A11 11 0 0 1 44 101 A10 10 0 0 1 50 84Z';
      return {
        arm: { mouw: lucht },
        lijf: `${[78, 122].map(x => vorm(`M${x - 17} 194 H${x + 17} V208 H${x - 17}Z`, '#E8C48A', { sk: '#C99F5E', s: `M${x - 17} 202 H${x + 17} V210 H${x - 17}Z` }) + vorm(`M${x - 12} 207 H${x + 12} Q${x + 18} 211 ${x + 16} 219 H${x - 16} Q${x - 18} 211 ${x - 12} 207Z`, huid) + pstreep(`M${x - 13} 213 Q${x} 207 ${x + 13} 213`, 4.4, '#FF7A4D')).join('')}
          ${vorm('M52 124 C34 136 24 172 30 202 Q100 214 170 202 C176 172 166 136 148 124 Q100 112 52 124Z', lucht, { s: 'M24 194 Q100 208 176 194 V216 H24Z', sk: '#1C6FA8', in: `
            ${nacht ? `<path d="M130 134 a9 9 0 1 0 9 13 a11 11 0 0 1 -9 -13Z" fill="#FFF3C4"/>${[[60, 138], [84, 146], [112, 138], [150, 150]].map(([x, y]) => zster(x, y, 2.6, '#FFF3C4')).join('')}` : mist ? '' : `<circle cx="138" cy="142" r="9" fill="#FFE58A"/>`}${mist ? '<path d="M44 146 q8 -10 18 -4 q10 -6 14 4Z M120 148 q8 -10 18 -4 q10 -6 14 4Z" fill="#fff" opacity=".9"/>' : ''}${vuur}
            ${huis(30, 25, 24, '#FFC533')}${huis(55, 23, 34, '#F0506E')}${huis(78, 26, 28, '#3FA9F5')}${huis(104, 22, 37, '#FF9A3D')}${huis(126, 24, 27, '#4FD1A5')}${huis(150, 24, 33, '#B58CF5')}
            <path d="M22 198 q8 -5 16 0 t16 0 t16 0 t16 0 t16 0 t16 0 t16 0 t16 0 t16 0 t16 0 V216 H22Z" fill="#1E7FC2"/>` })}
          ${vorm('M74 120 L100 134 L126 120 L134 128 L112 146 L100 134 L88 146 L66 128Z', '#fff', { s: 'M66 128 L88 146 L92 142 L72 126Z M134 128 L112 146 L108 142 L128 126Z', sk: '#D5D3F0' })}`,
        kopAchter: `${vorm(ell(50, 84, 9, 12), huid)}${vorm(ell(150, 84, 9, 12), huid)}<circle cx="150" cy="98" r="4.600" fill="none" stroke="${PL}" stroke-width="5.500"/><circle cx="150" cy="98" r="4.600" fill="none" stroke="#FFC533" stroke-width="2.600"/>`,
        hoofd: `${vorm('M100 32 C132 32 150 50 150 80 C150 108 130 128 100 128 C70 128 50 108 50 80 C50 50 68 32 100 32Z', huid, { l: 'M66 56 Q74 44 88 41 Q76 50 72 62Z', lo: .25 })}
          ${vorm(krul([[50, 78], [43, 60], [50, 42], [66, 28], [86, 20], [108, 19], [130, 26], [147, 40], [157, 58], [150, 78]]) + ' C149 68 146 62 142 59' + krul([[142, 59], [128, 53], [114, 50], [100, 49], [86, 50], [72, 53], [58, 59]]).replace(/^M[\d.]+ [\d.]+/, '') + ' C54 62 51 68 50 78Z', zilver, { s: 'M46 78 C50 58 72 48 100 48 C128 48 150 58 154 78 L150 48 Q100 30 50 48Z', sk: zs, l: 'M60 42 Q74 26 96 25 Q78 32 68 46Z', lo: .9 })}
          ${vorm(baard, zilver, { s: 'M44 116 Q64 138 100 138 Q138 138 156 114 V150 H44Z', sk: zs, l: 'M62 106 Q70 108 78 105 Q72 112 64 112Z', lo: .9 })}
          ${pstreep('M66 122 q5 5 10 1 M124 123 q5 4 10 -1 M88 133 q5 4 9 0', 2.6, zs)}${vlak('M90 90 Q92 84 100 84 Q108 84 110 90 Q108 97 100 96 Q92 97 90 90Z', hs, .8)}${bloos(65, 135, 94, .8, '#FF6B4D', .4)}${pan(st)}`
      };
    }
  };
}

/* ---------- ZAP (herhalen, tempo, toverdrank) ----------
   De snelste koerier van het land, in haar toverracestoel. Raar ding: haar haar verkleurt met haar bui. */
{
  const huid = '#FFD9BF', hs = '#F2B596', jas = '#2F6BFF', js = '#1C48C4', geel = '#FFD23F', donker = '#33265C';
  const HAAR = { hart: '#FF6FA8', troost: '#FF9EBB', denk: '#3FB7E8', oeps: '#5FA8E8', zweet: '#5FA8E8', sip: '#7F9BE0', slaap: '#A48BF0', boos: '#E8322E', wow: '#FFC21F', feral: '#FFD21F', cool: '#19C2A0', idee: '#FFC21F', snap: '#FFC21F', gek: '#3DCB6C' };
  FIG.zap = {
    n: 'Zap', sch: 68,
    g: { o: { x1: 74, x2: 122, y: 92, s: 1.18, kl: '#1FA37A', by: 23, bk: '#C2541B', wimper: 1 }, m: { x: 98, y: 119, s: .95 } },
    arm: { cx: 99, sx: 29, sy: 156, w: 13, kl: jas, hand: wantje(geel), k: .94, kin: [14, 142], borst: [15, 172], wang: [44, 122] },
    teken(st) {
      const h = HAAR[st.naam] || '#F26A21', hd = shade(h, -.2), plat = /slaap|sip|oeps/.test(st.naam), vol = /feral|wow|snap|idee/.test(st.naam);
      const wiel = `<g transform="rotate(9 38 176)"><g class="f-wiel"><ellipse cx="38" cy="176" rx="17" ry="43" fill="${donker}" stroke="${PL}" stroke-width="3.6"/><ellipse cx="36" cy="176" rx="11.500" ry="34" fill="${geel}" stroke="${PL}" stroke-width="2.800"/><path d="M36 142 V210 M25.500 164 L46.500 188 M46.500 164 L25.500 188" stroke="${PL}" stroke-width="2"/><ellipse cx="35" cy="176" rx="6" ry="13" fill="${jas}" stroke="${PL}" stroke-width="2.600"/><path d="M36.500 167 l-4.500 10 h5 l-3.500 8" fill="none" stroke="#fff" stroke-width="2.400" stroke-linejoin="round"/></g></g>`;
      const haar = plat ? 'M46 96 C40 56 62 30 98 30 C136 30 156 54 154 92 C160 108 164 120 176 128 C160 132 150 128 142 120 L52 118 C46 124 38 126 28 122 C38 116 44 108 46 96Z'
        : vol ? 'M46 100 C38 84 36 76 22 66 C36 66 40 62 44 54 C40 44 36 34 24 24 C42 28 52 28 60 30 C62 20 62 12 58 2 C72 10 80 16 88 20 C96 14 104 8 110 -2 C114 10 116 16 120 22 C132 18 144 12 156 2 C152 18 150 26 148 34 C160 34 172 32 186 26 C176 40 168 48 160 56 C168 64 176 70 188 74 C172 80 160 84 152 104Z'
        : 'M46 102 C38 60 60 30 98 26 C116 22 134 18 150 4 C150 18 146 26 140 33 C156 34 174 32 190 22 C184 38 172 48 160 54 C172 60 184 62 196 58 C188 74 172 80 158 80 C166 88 176 94 188 96 C174 106 158 106 150 100 Q100 120 46 102Z';
      return {
        achter: `${wiel}${`<g transform="translate(198 0) scale(-1 1)">${wiel}</g>`}
          ${vorm('M66 142 Q99 134 132 142 L136 196 H62Z', donker)}${pstreep('M64 140 q-10 -2 -12 -10 M134 140 q10 -2 12 -10', 7)}${pstreep('M64 140 q-10 -2 -12 -10 M134 140 q10 -2 12 -10', 2.6, '#FF5A4D')}`,
        lijf: `${pstreep('M58 206 H140', 9)}${pstreep('M58 206 H140', 3.4, '#B9C4E8')}
          ${vorm('M74 140 Q99 132 124 140 Q132 162 130 188 H68 Q66 162 74 140Z', jas, { s: 'M66 176 Q99 188 132 176 V192 H66Z M74 138 H124 V150 Q99 162 74 150Z', sk: js })}
          ${vlak('M107 152 L90 172 H100 L93 189 L113 166 H102Z', PL)}${vlak('M105 155 L93.500 170 H103 L97.500 183 L109.500 168 H100Z', geel)}
          ${[80, 118].map((x, i) => `${vorm(`M${x - 13} 188 Q${x} 178 ${x + 13} 188 L${x + 11} 208 H${x - 11}Z`, donker, { l: `M${x - 9} 188 Q${x} 182 ${x + 6} 186 L${x - 6} 194Z`, lo: .2 })}${vorm(`M${x - 15} 214 Q${x - 16} 199 ${x} 199 Q${x + 16} 199 ${x + 15} 214 Q${x} 221 ${x - 15} 214Z`, '#FF5A4D', { s: `M${x - 17} 211 H${x + 17} V222 H${x - 17}Z`, sk: '#fff' })}${pstreep(`M${x - 5} 204 h10`, 2.4, '#fff')}`).join('')}`,
        kopAchter: `<g class="f-haar">${vorm(haar, h, { s: 'M46 80 Q100 128 200 84 V130 H30Z', sk: hd })}</g>${vorm(ell(50, 96, 8, 10), huid)}${vorm(ell(147, 96, 8, 10), huid)}`,
        hoofd: `${vorm('M98 44 C132 44 148 64 148 92 C148 120 128 138 98 138 C68 138 48 120 48 92 C48 64 66 44 98 44Z', huid, { s: 'M48 108 Q60 133 98 132 Q136 133 148 104 V142 H48Z M50 82 Q90 60 148 84 V60 H50Z', sk: hs })}
          ${bloos(60, 136, 113, .9)}${[[56, 107], [64, 110], [60, 103], [132, 110], [140, 107], [136, 103]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="1.500" fill="#C9743F"/>`).join('')}${pstreep('M96 107 q2.500 2.500 5 0', 2.6, hs)}
          <g class="f-haar">${vorm(plat ? 'M47 92 C44 52 68 36 98 36 C130 36 152 52 149 92 C144 82 138 74 130 70 C126 76 118 78 110 76 C104 72 100 70 96 66 C88 74 74 78 64 76 C56 80 50 86 47 92Z' : 'M46 88 C44 54 66 36 100 36 C134 36 152 56 150 84 C142 74 134 68 122 65 C128 71 130 76 129 81 C114 68 98 63 82 65 C87 70 88 75 86 80 C74 74 58 78 46 88Z', h, { l: 'M60 62 Q74 44 98 43 Q80 50 70 64Z', lo: .4 })}</g>
          <g transform="rotate(-14 62 62)">${vlak('M66 46 L50 66 H59 L53 80 L73 60 H63 L70 46Z', PL)}${vlak('M65 50 L55 63.500 H62.500 L58.500 73 L68 62 H60 L66.500 50Z', geel)}</g>`,
        voor: st.naam === 'feral' || st.naam === 'gek' ? `<g class="fx-pop" fill="${geel}" stroke="${PL}" stroke-width="2.400" stroke-linejoin="round"><path d="M22 214 l-12 -4 l8 -3 l-12 -7 l14 1 l-4 -8 l12 9Z M176 214 l12 -4 l-8 -3 l12 -7 l-14 1 l4 -8 l-12 9Z"/></g>` : ''
      };
    }
  };
}

/* ---------- RIDDER BLIK (uitdagingen) ----------
   Een ridder in een soepblik. Raar ding: in het blik zit altijd weer een kleiner blik. */
{
  const staal = '#C6D2EA', ss = '#8FA0C8', rood = '#EF3E4A', hout = '#E0A35A', handsch = '#8A5A3A';
  const hand = (x, y, h, hs, kant) => {
    const los = hs === 'wang' || hs === 'borst' || hs === 'kin';
    const lepel = `<g transform="translate(${x} ${y}) rotate(${hs === 'wijs' ? 62 : 14})"><g class="f-lepel">${pstreep('M0 10 V-44', 10)}${pstreep('M0 10 V-44', 4.4, hout)}${vorm('M0 -40 C-13 -44 -15 -66 0 -70 C15 -66 13 -44 0 -40Z', hout, { s: 'M0 -40 C13 -44 15 -66 0 -70 C8 -60 8 -48 0 -40Z', sk: '#BF7F38' })}${vlak('M0 -46 C-6 -50 -7 -61 0 -64 C7 -61 6 -50 0 -46Z', '#BF7F38', .7)}</g></g>`;
    const schild = `<g transform="translate(${x - 4} ${y})">${vorm(ell(0, 0, 25), '#5B8DEF', { s: 'M-26 4 Q0 26 26 4 V28 H-26Z', sk: '#3A63C4', l: 'M-18 -8 Q-10 -21 6 -21 Q-6 -15 -11 -4Z' })}<circle r="17" fill="none" stroke="#fff" stroke-width="2.600" opacity=".8"/>${zster(0, 0, 10, '#FFD23F', 2.4)}</g>`;
    return kant > 0 && !los ? lepel + wantje(handsch)(x, y, h, '') : kant < 0 && !los ? schild : wantje(handsch)(x, y, h, '');
  };
  FIG.blik = {
    n: 'Ridder Blik', sch: 54, vb: '0 -26 200 256',
    g: { o: { x1: 80, x2: 120, y: 91, s: .98, kl: '#F0A21F', by: 21, bk: '#FFE9A8', lc: '#FFE9A8' }, m: { x: 100, y: 124, s: .84 } },
    arm: { sx: 46, sy: 146, w: 11, kl: ss, hand, k: .82, kin: [26, 132], borst: [18, 162], wang: [52, 118] },
    teken(st) {
      const open = st.gek ? -44 : /feral|wow|schrik|lach/.test(st.naam) ? -26 : -13;
      const mini = st.gek || /wow|feral/.test(st.naam) ? `<g class="f-mini">${vorm('M80 28 V62 Q100 70 120 62 V28Z', '#E3EAF7', { s: 'M108 24 H122 V70 H108Z', sk: ss })}${vorm(ell(100, 28, 20, 5.5), '#F5F8FF', { w: 3 })}<path d="M83 38 Q100 43 117 38 V50 Q100 55 83 50Z" fill="#241744"/><circle cx="93" cy="46" r="4" fill="#fff"/><circle cx="107" cy="46" r="4" fill="#fff"/><circle cx="93.500" cy="46" r="1.900" fill="${PL}"/><circle cx="106.500" cy="46" r="1.900" fill="${PL}"/></g>` : '';
      return {
        lijf: `${[78, 122].map(x => vorm(`M${x - 12} 194 H${x + 12} V208 Q${x + 18} 212 ${x + 15} 219 H${x - 15} Q${x - 18} 212 ${x - 12} 208Z`, ss, { l: `M${x - 9} 198 h6 v14 h-6Z` })).join('')}
          ${vorm('M52 58 V190 Q56 204 100 204 Q144 204 148 190 V58Z', staal, { s: 'M124 50 H150 V210 H112 Q126 150 124 50Z', sk: ss, l: 'M60 60 H68 V196 H60Z', lo: .75, in: `<path d="M50 138 Q100 152 150 138 V186 Q100 200 50 186Z" fill="${rood}"/><path d="M124 140 L150 134 V190 L118 196Z" fill="#B51F36"/><path d="M50 138 Q100 152 150 138 M50 186 Q100 200 150 186" stroke="#FFE9A8" stroke-width="4.500" fill="none"/>` })}
          <g font-family="Fredoka, sans-serif" font-weight="700" font-size="25" text-anchor="middle"><text x="100" y="179" fill="#FFF6DC" stroke="${PL}" stroke-width="5" paint-order="stroke" stroke-linejoin="round" textLength="66">SOEP</text></g>
          ${pstreep('M135 122 l-8 5 l7 5', 2.6, '#6C7CA8')}${pstreep('M54 130 Q100 143 146 130', 2.4, ss)}`,
        kopAchter: `${vorm(ell(100, 58, 48, 11), '#5A6A98')}${mini}`,
        hoofd: `<g class="f-lid" style="transform-origin:54px 56px"><g transform="rotate(${open} 54 56)">${vorm('M54 57 l6 -8 l8 3 l6 -7 l9 3 l7 -6 l10 4 l9 -5 l9 5 l9 -3 l8 6 l8 -1 l7 9 l-7 7 l-9 0 l-8 5 l-10 -3 l-9 4 l-10 -4 l-10 4 l-8 -4 l-10 2 l-7 -6 l-8 1Z', '#DDE6F6', { s: 'M50 60 Q100 72 152 58 V76 H50Z', sk: ss, w: 3.2 })}
            <g class="f-pluim">${vorm('M98 50 C88 34 92 10 116 4 C142 -4 168 6 174 28 C164 24 158 26 154 32 C148 26 142 28 138 34 C132 30 126 32 124 40 C120 38 114 42 110 50Z', rood, { s: 'M98 50 C104 30 130 18 174 28 L170 44 L110 56Z', sk: '#B51F36', l: 'M102 30 Q108 12 128 10 Q112 18 108 32Z', lo: .5 })}</g>${pstreep('M96 50 q8 -6 16 0', 4)}</g></g>
          ${vorm('M58 72 Q100 82 142 72 Q146 90 142 108 Q100 119 58 108 Q54 90 58 72Z', '#241744')}`
      };
    }
  };
}

/* ---------- SOK (snapt er niks van) ----------
   De helft van een paar. Raar ding: elke keer als jij iets uitlegt, groeit er een gat dicht. */
{
  const roze = '#FF7FA6', rs = '#DB4F80', geel = '#FFD046', paars = '#7B4FD6';
  FIG.sok = {
    n: 'Sok', sch: 70,
    g: { o: { x1: 74, y1: 86, s1: 1.4, x2: 117, y: 92, s: 1, kl: '#5B3FD0', by: 25, bk: '#8E2C5C' }, m: { x: 95, y: 124, s: .95 } },
    arm: { cx: 94, sx: 34, sy: 146, w: 10, kl: roze, hand: wantje(geel), k: .9, kin: [20, 140], borst: [14, 164], wang: [44, 120] },
    teken(st, o) {
      const glad = o.glad == null ? 3 : o.glad;
      const gat = (x, y, r, i, kl) => glad > i ? `<g transform="rotate(${i * 25 - 20} ${x} ${y})">${vorm(`M${x - r} ${y - r} H${x + r} V${y + r} H${x - r}Z`, kl, { w: 2.8 })}<path d="M${x - r - 3} ${y - r / 2} h6 M${x - r - 3} ${y + r / 2} h6 M${x + r - 3} ${y - r / 2} h6 M${x + r - 3} ${y + r / 2} h6" stroke="${PL}" stroke-width="2" stroke-linecap="round"/>${zster(x, y, r * .55, '#fff')}</g>` : `${vorm(bobbels(x, y, r, r * .82, 7, i), '#5A1F47', { w: 3, lk: '#A83A6A' })}<path d="M${x - r * .7} ${y - 2} q${r * .7} 5 ${r * 1.4} 0" stroke="#FFB3CB" stroke-width="1.800" fill="none"/>`;
      return {
        lijf: `${vorm('M58 40 C56 76 63 108 58 142 C54 170 44 184 50 202 Q56 218 84 218 H158 Q186 218 186 194 Q186 172 158 170 C140 169 131 160 130 142 C127 108 134 76 130 40Z', roze, { s: 'M110 40 C118 90 108 130 116 156 Q122 176 150 180 L190 184 V160 L140 160 L136 40Z M44 206 Q110 220 190 204 V224 H44Z', sk: rs, in: `
            <path d="M50 132 Q94 144 136 132 V143 Q94 155 50 143Z M50 151 Q90 164 138 150 V160 Q92 175 46 161Z" fill="${geel}"/><path d="M118 150 L138 148 V160 L126 162Z" fill="#E0A21F"/>
            <circle cx="50" cy="200" r="30" fill="${paars}"/><path d="M158 164 Q148 192 160 222 H192 V164Z" fill="${paars}"/><path d="M160 208 Q176 214 190 200 V222 H162Z M26 206 Q50 214 76 208 V224 H30Z" fill="#5730A8"/>`, l: 'M63 62 Q66 100 64 128 L70 128 Q72 100 70 62Z', lo: .4 })}
          ${gat(106, 192, 11, 0, '#4FD1C5')}${gat(134, 200, 8.5, 1, '#FF9A3D')}${gat(83, 182, 8, 2, '#8FC1FF')}`,
        kopAchter: '',
        hoofd: `<g class="f-boord">${vorm('M50 20 Q94 6 138 20 Q144 36 138 52 Q94 64 50 52 Q44 36 50 20Z', geel, { s: 'M118 8 H146 V64 H112 Q122 36 118 8Z', sk: '#E0A21F' })}${vorm('M52 20 Q94 7 136 20 Q94 32 52 20Z', '#5A1F47', { w: 3 })}${pstreep('M62 27 V52 M75 30 V55 M88 31 V57 M101 31 V57 M114 30 V55 M127 27 V52', 2.4, '#C98A14')}</g>
          <g class="f-draad">${pstreep('M134 24 C148 10 164 16 160 30 C156 42 142 36 148 24 C156 10 176 8 186 20', 7)}${pstreep('M134 24 C148 10 164 16 160 30 C156 42 142 36 148 24 C156 10 176 8 186 20', 2.8, roze)}</g>
          ${bloos(66, 124, 116, .85, '#E8326F', .45)}`
      };
    }
  };
}

/* ---------- BARON GUM (de grote boef) ----------
   Een reusachtige gum. Raar ding: bij elk goed antwoord slijt hij een stukje af (rest 1 → 0). */
{
  const roze = '#FF8FB0', rs = '#D95A86', blauw = '#4E9BE8', huls = '#33225E', goud = '#FFC533';
  FIG.gum = {
    n: 'Baron Gum', sch: 66,
    g: { o: { x1: 78, x2: 122, y: 66, s: 1.1, kl: '#C9302C', by: 20, bk: PL, lid: '#F7799F' }, m: { x: 100, y: 95, s: .92 } },
    arm: { sx: 56, sy: 146, w: 9, kl: huls, hand: wantje(blauw), k: 1, kin: [24, 112], borst: [20, 160], wang: [54, 92] },
    teken(st, o) {
      const rest = o.rest == null ? 1 : Math.max(0, o.rest), af = pf((1 - rest) * 20);
      const t = 14 + af;   // de bovenkant slijt af
      const strook = [...Array(9)].map((_, i) => { const x = 38 + i * 13.8; return vorm(`M${pf(x)} 112 L${pf(x + 6.9)} ${i % 2 ? 131 : 135} L${pf(x + 13.8)} 112 Q${pf(x + 6.9)} 106 ${pf(x)} 112Z`, i % 2 ? '#FFE3B0' : '#F5C983', { w: 2.6 }) + pstreep(`M${pf(x + 1)} 111.500 Q${pf(x + 6.9)} 106.500 ${pf(x + 12.8)} 111.500`, 3, i % 2 ? '#FF5A4D' : '#19B5A5'); }).join('');
      const kruim = [[34, 214, 4], [26, 207, 3], [168, 213, 4.5], [177, 206, 3], [160, 218, 3]].map(([x, y, r]) => `<circle cx="${x}" cy="${y}" r="${r}" fill="${roze}" stroke="${PL}" stroke-width="2"/>`).join('');
      return {
        achter: `<g class="f-cape">${vorm('M54 118 L22 88 Q20 112 28 130 C24 160 18 186 8 212 L26 206 L38 216 L54 206 L74 214 H126 L146 206 L162 216 L174 206 L192 212 C182 186 176 160 172 130 Q180 112 178 88 L146 118Z', '#F7F9FF', { s: 'M60 120 L50 216 H150 L140 120Z', sk: '#C5CFEA', in: `<g stroke="#A9C8F2" stroke-width="1.600">${[...Array(13)].map((_, i) => `<path d="M${4 + i * 16} 80 V220 M0 ${92 + i * 11} H200"/>`).join('')}</g><g font-family="Fredoka, sans-serif" font-weight="700" font-size="15" fill="#8E9CC4"><text x="19" y="172" transform="rotate(8 19 172)">7×</text><text x="158" y="184" transform="rotate(-8 158 184)">=?</text></g>` })}</g>`,
        lijf: `${kruim}${[74, 126].map(x => vorm(`M${x - 11} 202 H${x + 11} L${x + 15} 219 H${x - 15}Z`, blauw, { s: `M${x - 16} 212 H${x + 16} V220 H${x - 16}Z` })).join('')}
          ${vorm('M46 114 H154 L158 200 Q158 208 150 208 H50 Q42 208 42 200Z', huls, { s: 'M126 110 H160 V210 H118Z', sk: '#1F1440', in: `<path d="M40 142 H160 V148 H40Z M40 190 H160 V196 H40Z" fill="${goud}"/>` })}
          <g font-family="Fredoka, sans-serif" font-weight="700" font-size="34" text-anchor="middle" fill="#fff"><text x="72" y="182">G</text><text x="100" y="182" opacity=".28">U</text><text x="129" y="182">M</text></g><path d="M88 158 l24 22 M90 172 l18 14" stroke="${huls}" stroke-width="6" stroke-linecap="round"/>`,
        hoofd: `${vorm(`M44 118 L48 ${t + 26} Q50 ${t + 4} 72 ${t + 2} L88 ${t + 5} L100 ${t} L118 ${t + 4} L132 ${t + 1} Q152 ${t + 4} 152 ${t + 28} L156 118Z`, roze, { s: 'M128 0 H160 V120 H118 Q134 70 128 0Z', sk: rs, l: `M56 ${t + 30} Q58 ${t + 11} 74 ${t + 9} Q64 ${t + 18} 63 ${t + 34}Z`, lo: .6 })}${strook}${bloos(62, 138, 88, .85, '#E8326F', .4)}
          <g transform="translate(0 ${af})"><g class="f-hoedje">${vorm('M88 14 L92 -8 Q104 -14 116 -8 L120 14 Q104 20 88 14Z', goud, { s: 'M108 -14 H124 V20 H106Z', sk: '#D9940F' })}${pstreep('M90 4 Q104 10 118 4', 3)}${vorm('M92 -8 L104 -25 L116 -8 Q104 -13 92 -8Z', '#FFE3B0')}${vlak('M100 -19 L104 -25 L108 -19 Q104 -21 100 -19Z', PL)}</g></g>`,
        kopVoor: `<circle cx="122" cy="66" r="23" fill="none" stroke="${PL}" stroke-width="7.500"/><circle cx="122" cy="66" r="23" fill="none" stroke="${goud}" stroke-width="3.600"/>${pstreep('M144 72 Q158 84 150 112', 2.6, goud)}`
      };
    }, vb: '0 -28 200 258'
  };
}
