'use strict';
/* =====================================================================
   Wereld – de Sterrenlicht-eilanden
   Baron Gum heeft de kleuren weggegumd. Elk hoofdstuk dat af is, brengt
   kleur terug en zet een nieuw gebouw neer.
   - wereldKaart()      de zee op het beginscherm: drie eilanden + het Gumkasteel
   - openWereld(vak)    alle avonturen van een vak, elk op een eigen eilandje
   - wding(naam, k=>..) een gebouw of ding tekenen (vak van 100 x 100, bodem op y=94)
     k(kleur) geeft de kleur terug, of grijs als het nog niet verdiend is
   ===================================================================== */
const WDING = {};
function wding(naam, fn) { WDING[naam] = fn; }

/* ---------- 1. kleur weg en kleur terug ---------- */
const wvHex = h => { h = h.replace('#', ''); if (h.length === 3) h = [...h].map(c => c + c).join(''); return [0, 2, 4].map(i => parseInt(h.slice(i, i + 2), 16)); };
/** p = 0: helemaal weggegumd, p = 1: volle kleur */
const wvK = p => h => { const [r, g, b] = wvHex(h), l = 128 + (.3 * r + .59 * g + .11 * b) * .42, w = [l * .97, l * .95, Math.min(255, l * 1.05)]; return '#' + [r, g, b].map((v, i) => Math.round(w[i] + (v - w[i]) * p).toString(16).padStart(2, '0')).join(''); };
const WVVOL = h => h, WVSCHIM = () => '#A79FC6';
const wvDing = (naam, k = WVVOL) => (WDING[naam] || WDING.vlag)(k);
/** Los plaatje van een verdiend ding (voor "Nieuw in jouw wereld!"). */
const wereldDing = naam => `<svg class="wv-los" viewBox="-6 -12 112 116" aria-hidden="true">${wvDing(naam)}</svg>`;

wding('vlag', k => `<rect x="44" y="14" width="7" height="80" rx="3" fill="${k('#8A5A3C')}"/><path d="M51 18 Q70 8 92 20 Q74 32 92 46 Q70 38 51 48Z" fill="${k('#FF5E8E')}"/>`);
wding('oven', k => `<path d="M12 94 V56 Q12 22 50 22 Q88 22 88 56 V94Z" fill="${k('#D9694B')}"/><path d="M30 94 V68 Q30 48 50 48 Q70 48 70 68 V94Z" fill="${k('#5B2A26')}"/><path d="M36 92 Q38 70 47 78 Q52 60 60 76 Q66 80 65 92Z" fill="${k('#FFB13D')}"/><rect x="60" y="2" width="15" height="28" rx="3" fill="${k('#B94F36')}"/><circle cx="68" cy="-3" r="6" fill="#fff" opacity=".8"/><path d="M14 56 h22 M64 56 h22 M22 40 h14 M62 38 h16" stroke="${k('#F3A27F')}" stroke-width="4" stroke-linecap="round"/>`);
wding('chocoboom', k => `<path d="M42 94 Q48 66 44 50 H56 Q54 68 60 94Z" fill="${k('#8A5A3C')}"/><circle cx="50" cy="30" r="29" fill="${k('#5CC48B')}"/><circle cx="27" cy="42" r="18" fill="${k('#48B179')}"/><circle cx="74" cy="42" r="18" fill="${k('#6ED39B')}"/>${[[26, 36], [48, 18], [66, 36], [44, 46]].map(([x, y]) => `<rect x="${x}" y="${y}" width="15" height="11" rx="2.5" fill="${k('#6B3A22')}"/><path d="M${x + 7.5} ${y} v11 M${x} ${y + 5.5} h15" stroke="${k('#A8693F')}" stroke-width="1.6"/>`).join('')}`);
wding('ketel', k => `<path d="M14 46 H86 Q96 94 50 94 Q4 94 14 46Z" fill="${k('#3E3A63')}"/><ellipse cx="50" cy="46" rx="40" ry="11" fill="${k('#57528A')}"/><ellipse cx="50" cy="46" rx="33" ry="7.5" fill="${k('#8BE36B')}"/><circle cx="38" cy="32" r="7" fill="${k('#8BE36B')}"/><circle cx="58" cy="22" r="9" fill="${k('#B4F29A')}"/><circle cx="47" cy="8" r="5" fill="${k('#8BE36B')}"/><path d="M24 66 Q30 82 44 86" stroke="${k('#8580BD')}" stroke-width="5" fill="none" stroke-linecap="round"/>`);
wding('kantoor', k => `<rect x="14" y="42" width="72" height="52" rx="5" fill="${k('#FFE9C9')}"/><path d="M6 46 L18 20 H82 L94 46Z" fill="${k('#F2643D')}"/><path d="M18 20 L12 46 M34 20 L31 46 M50 20 V46 M66 20 L69 46 M82 20 L88 46" stroke="#fff" stroke-width="5" opacity=".75"/><rect x="40" y="62" width="21" height="32" rx="4" fill="${k('#9A5B35')}"/><circle cx="26" cy="66" r="8" fill="${k('#8FDCF5')}"/><circle cx="75" cy="66" r="8" fill="${k('#8FDCF5')}"/><path d="M42 6 q-10 -8 -8 6 q2 8 12 6 M58 6 q10 -8 8 6 q-2 8 -12 6" fill="none" stroke="${k('#F2643D')}" stroke-width="5" stroke-linecap="round"/>`);
wding('tafel', k => `<rect x="4" y="54" width="92" height="12" rx="6" fill="${k('#C98A5B')}"/><path d="M16 66 V94 M84 66 V94" stroke="${k('#96613C')}" stroke-width="8" stroke-linecap="round"/><path d="M28 54 Q30 30 50 30 Q70 30 72 54Z" fill="${k('#FFB9CF')}"/><path d="M28 44 q6 8 11 0 q6 8 11 0 q6 8 11 0 q6 8 11 0" stroke="#fff" stroke-width="6" fill="none"/><rect x="47" y="10" width="6" height="20" rx="3" fill="${k('#FFD23F')}"/><path d="M50 -2 q8 8 0 13 q-8 -5 0 -13" fill="${k('#FF8A2F')}"/><circle cx="14" cy="47" r="7" fill="${k('#7ED0F5')}"/><circle cx="86" cy="47" r="7" fill="${k('#7ED09A')}"/>`);
wding('schat', k => `<path d="M12 56 Q12 28 50 28 Q88 28 88 56Z" fill="${k('#B4713F')}"/><rect x="10" y="54" width="80" height="40" rx="6" fill="${k('#8F5430')}"/><path d="M26 54 q4 -26 13 -9 q3 -18 14 -6 q7 -14 13 3 q8 -6 9 12Z" fill="${k('#FF7FA8')}"/><path d="M34 54 q3 -16 9 -7 M58 54 q4 -18 10 -6" stroke="#fff" stroke-width="4" fill="none"/><rect x="42" y="52" width="17" height="17" rx="4" fill="${k('#FFD23F')}"/><circle cx="50.500" cy="60" r="3" fill="${k('#6B3A22')}"/>`);

/* ---------- 2. de drie grote eilanden ---------- */
const WV = [
  { v: 'rekenen', naam: ['De Getalleneilanden', null, 'The Number Islands'], gids: 'knal', gras: '#7BD389', gras2: '#57BC74',
    zin: ['KNAL! Hier zijn alle getallen door elkaar geblazen. Help je mij opruimen?', 'Harrie zegt dat jij het kan. Harrie is een snor. Harrie heeft <b>altijd</b> gelijk.', 'Kies een eilandje! Die met de vraagtekens zijn het spannendst.'],
    top: k => `<path d="M172 176 V66 H248 V176Z" fill="${k('#A98BF5')}"/><path d="M162 72 L210 6 L258 72Z" fill="${k('#6C4CF0')}"/><path d="M210 6 V-14" stroke="${k('#8A5A3C')}" stroke-width="5"/><path d="M212 -14 q18 -6 30 4 q-14 6 -30 10Z" fill="${k('#FFC93C')}"/><g fill="#fff" stroke="${k('#6C4CF0')}" stroke-width="4"><circle cx="210" cy="98" r="17"/></g><path d="M210 98 V88 M210 98 l8 4" stroke="${k('#3B2A78')}" stroke-width="3.500" stroke-linecap="round"/><path d="M198 176 V150 q0 -13 12 -13 q12 0 12 13 V176Z" fill="${k('#5A3AC9')}"/><g font-family="Fredoka,sans-serif" font-weight="700" font-size="21" fill="${k('#FFE27A')}" text-anchor="middle"><text x="186" y="136">7</text><text x="234" y="136">3</text></g><path d="M172 66 h76" stroke="${k('#D9CBFF')}" stroke-width="7"/>` },
  { v: 'taal', naam: ['Het Woordenwoud', null, 'The Word Wood'], gids: 'slijm', gras: '#6CC9A0', gras2: '#43AB82',
    zin: ['Welkom… in… het… woud. Hier… groeien… woorden… aan… de… bomen.', 'Neem… rustig… de… tijd. Ik… ben… al… sinds… dinsdag… onderweg… naar… die… boom.', 'Mmm. Proef… je… dat? Verse… werkwoorden.'],
    top: k => `<path d="M186 178 Q196 120 180 92 H240 Q226 122 238 178Z" fill="${k('#9A6A48')}"/><circle cx="210" cy="50" r="58" fill="${k('#F58FB8')}"/><circle cx="160" cy="74" r="36" fill="${k('#EE74A6')}"/><circle cx="262" cy="74" r="36" fill="${k('#FBA8C8')}"/><path d="M198 178 v-22 q0 -12 12 -12 q12 0 12 12 v22Z" fill="${k('#5E3B26')}"/><g font-family="Fredoka,sans-serif" font-weight="700" fill="#fff" text-anchor="middle"><text x="188" y="46" font-size="30">a</text><text x="230" y="66" font-size="26">b</text><text x="212" y="22" font-size="20">c</text><text x="158" y="84" font-size="22">z</text><text x="266" y="86" font-size="22">s</text></g><path d="M112 178 v-34 q14 -8 28 0 q14 -8 28 0 v34 q-14 -8 -28 0 q-14 -8 -28 0Z" fill="#fff" stroke="${k('#C94F86')}" stroke-width="4"/><path d="M140 144 v34" stroke="${k('#C94F86')}" stroke-width="3"/>` },
  { v: 'papiamentu', naam: ['Kunuku Papiamentu', 'Kunuku Papiamentu', 'Kunuku Papiamentu'], gids: 'koko', gras: '#F4D58A', gras2: '#E3B75C',
    zin: ['Bon bini! De soep staat op. En praten? Dat leer je bij mij met je <b>mond vol</b>.', 'Kom erin, kom erin! Mijn hemd heeft ook al honger.', 'Papiamentu is een taal die <b>danst</b>. Voel je je voeten al?'],
    top: k => `<path d="M136 178 V120 H238 V178Z" fill="${k('#FFF1D2')}"/><path d="M120 126 Q186 56 254 126 Q186 108 120 126Z" fill="${k('#D79A4B')}"/><path d="M132 118 Q186 72 242 118" stroke="${k('#F0BE74')}" stroke-width="6" fill="none"/><rect x="174" y="138" width="26" height="40" rx="4" fill="${k('#14A6A6')}"/><rect x="146" y="138" width="18" height="18" rx="3" fill="${k('#FF7A59')}"/><rect x="211" y="138" width="18" height="18" rx="3" fill="${k('#FF7A59')}"/><path d="M286 178 Q282 128 292 104" stroke="${k('#8A5A3C')}" stroke-width="11" fill="none" stroke-linecap="round"/><path d="M286 116 Q296 74 366 84 Q388 90 366 102 Q330 100 292 122Z" fill="${k('#3FAE72')}"/><path d="M92 178 V112 q0 -11 10 -11 q10 0 10 11 V178 M92 150 q-20 0 -20 -26 M112 142 q18 0 18 -20" stroke="${k('#2F9E6A')}" stroke-width="13" fill="none" stroke-linecap="round"/>` }
];
const WVVAK = Object.fromEntries(WV.map(w => [w.v, w]));
const wvAv = vak => Object.values(AVON).filter(d => d.key.startsWith(vak + '/') && (typeof topicFits !== 'function' || !TOPIC[d.key] || topicFits(TOPIC[d.key])));
const wvTel = vak => { const h = wvAv(vak).flatMap(d => d.h); return { n: h.length, k: h.filter(x => avKlaarH(x.id)).length }; };
const wvAlles = () => WV.reduce((s, w) => { const t = wvTel(w.v); return { n: s.n + t.n, k: s.k + t.k }; }, { n: 0, k: 0 });

const WVMIST = '<path d="M30 220 q-6 -34 34 -34 q14 -34 54 -20 q30 -30 62 0 q44 -14 52 22 q40 -4 34 34 q-6 24 -50 20 q-36 20 -76 4 q-50 14 -72 -6 q-36 4 -38 -20Z"/>';
/** Een groot eiland op de kaart. Kleur en mist hangen af van hoeveel er af is. */
function wvEiland(w) {
  const { n, k: af } = wvTel(w.v), p = n ? af / n : 0, k = wvK(Math.min(1, .3 + p * .9)), plek = [[34, 158], [300, 150], [84, 186], [258, 192], [330, 186], [170, 198], [12, 190], [222, 158]];
  const dingen = wvAv(w.v).flatMap(d => d.h).filter(h => avKlaarH(h.id)).slice(-8);
  return `<svg class="wv-svg" viewBox="0 -24 420 316" aria-hidden="true"><ellipse cx="210" cy="262" rx="196" ry="22" fill="#fff" opacity=".35"/>
    <path d="M22 206 Q30 262 120 270 Q210 286 304 270 Q392 260 400 206Z" fill="${k('#D9A86C')}"/><path d="M22 206 Q30 238 120 246 Q210 260 304 246 Q392 236 400 206Z" fill="${k('#F2CF94')}"/>
    <path d="M14 200 Q20 166 110 166 Q210 146 310 166 Q400 166 408 200 Q398 230 304 232 Q210 246 116 232 Q22 230 14 200Z" fill="${k(w.gras2)}"/><path d="M14 196 Q22 162 110 162 Q210 142 310 162 Q400 162 408 196 Q396 222 304 224 Q210 238 116 224 Q24 222 14 196Z" fill="${k(w.gras)}"/>
    <g>${w.top(k)}</g>${dingen.map((h, i) => `<g transform="translate(${plek[i][0]} ${plek[i][1] - 44}) scale(.62)">${wvDing(h.prijs)}</g>`).join('')}
    ${p < .6 ? `<g fill="#fff" class="wv-mist" opacity="${(.75 - p).toFixed(2)}"><g transform="translate(-20 24)"><g>${WVMIST}</g></g><g transform="translate(196 6) scale(.86)"><g class="b">${WVMIST}</g></g></g>` : ''}</svg>`;
}
/** Het kasteel van Baron Gum: een gum met potloodtorens. Hoe meer jij kunt, hoe kleiner het wordt. */
function wvKasteel(p) {
  const pot = (x, y, h, c, c2) => `<g transform="translate(${x} ${y})"><rect y="0" width="34" height="${h}" fill="${c}"/><rect x="11" width="12" height="${h}" fill="${c2}"/><path d="M0 0 L17 -40 L34 0Z" fill="#F7D9AE"/><path d="M11 -26 L17 -40 L23 -26Z" fill="#3B3560"/></g>`;
  return `<svg class="wv-svg" viewBox="0 0 320 230" aria-hidden="true"><path d="M20 214 Q160 176 300 214 Q290 230 160 230 Q30 230 20 214Z" fill="#6F6796"/>
    ${pot(44, 92, 122, '#8B7BD8', '#A698EA')}${pot(242, 92, 122, '#8B7BD8', '#A698EA')}${pot(84, 66, 140, '#6A5BB8', '#8476D0')}${pot(202, 66, 140, '#6A5BB8', '#8476D0')}
    <path d="M100 212 V98 Q100 84 116 84 H204 Q220 84 220 98 V212Z" fill="#F7A8BE"/><path d="M100 150 H220 V212 H100Z" fill="#6E8BD8"/><path d="M100 146 H220 V156 H100Z" fill="#fff"/><path d="M138 212 v-26 q0 -20 22 -20 q22 0 22 20 v26Z" fill="#2E2752"/><path d="M146 212 v-24 M160 212 v-28 M174 212 v-24" stroke="#5A5090" stroke-width="4"/>
    <g fill="#FFE27A"><path d="M118 104 h22 v20 h-22z M180 104 h22 v20 h-22z"/></g><g fill="#2B1B4D"><circle cx="131" cy="115" r="5"/><circle cx="191" cy="115" r="5"/></g><path d="M116 98 l24 8 M204 98 l-24 8" stroke="#2B1B4D" stroke-width="5" stroke-linecap="round"/>
    <g fill="#CFC8E8" class="wv-mist" opacity="${(.85 - p * .7).toFixed(2)}"><g transform="translate(-10 26) scale(1.1 .84)"><g>${WVMIST}</g></g></g></svg>`;
}

/* ---------- 3. de volgende stap: één grote knop ---------- */
function wvNu() {
  const vakken = WV.map(w => w.v), laatst = AVON[D.av.laatst];
  if (laatst && wvAv(laatst.key.split('/')[0]).includes(laatst)) { const h = avVolgende(laatst.key); if (h) return { soort: 'av', h, bezig: !!(D.av.h[h.id] && D.av.h[h.id].s) }; }
  const lv = laatst ? vakken.indexOf(laatst.key.split('/')[0]) : -1;
  for (let i = 1; i <= vakken.length; i++) { const d = wvAv(vakken[(lv + i + vakken.length) % vakken.length]).find(x => avVolgende(x.key)); if (d) { const h = avVolgende(d.key); return { soort: 'av', h, bezig: !!(D.av.h[h.id] && D.av.h[h.id].s) }; } }
  return null;
}
const WVMOED = {
  mek: ['Mèèè! Kom mee! Ik heb al een hap van de kaart genomen, dus we moeten opschieten.', 'Zullen we? Ik heb mijn beste poten aan.'],
  knal: ['KNAL! Alles staat klaar! Bijna niets staat in brand!', 'Harrie trilt. Dat betekent: het wordt een goeie.'],
  slijm: ['Ik… ben… er… klaar… voor. Al… sinds… gisteren.', 'Samen… is… het… niet… zo… ver.'],
  koko: ['Eerst een hapje, dan een hoofdstuk. Of andersom!', 'Mijn hemd wil weten hoe het verdergaat. Ik ook!'],
  zap: ['Kom op! Ik heb mijn wielen al opgewarmd!', 'Jij en ik. Volle vaart. Klaar?'],
  blik: ['Ik ga voorop! …Nee, jij. Jij gaat voorop. Ik bewaak de achterkant.', 'Een ridder is nooit bang. Hou je wel even mijn hand vast?'],
  sok: ['Ik weet <b>zeker</b> waar we heen moeten. Dus we gaan de andere kant op.', 'Ik snap er niks van. Leuk hè? Kom!'],
  knip: ['Ik loop alvast vooruit. Zijwaarts, maar toch.', 'Mijn schaar heeft er zin in!'], wela: ['Ik kijk mee vanaf mijn schermpje, dushi. Zet hem op!', 'Heb je al gegeten? Mooi. Dan kun jij alles.'], gum: ['Ik ben alleen hier omdat het raam openstond.', 'Pfff. Ga maar leren. Zie ik jou bij mijn kasteel wel weer.']
};
const wvMaat = () => WIE[D.maat] && AVWIE[D.maat] ? D.maat : 'mek';
function verderHTML() {
  const n = wvNu(), m = wvMaat(), terug = avTerugNu(); let h = '';
  if (n) {
    const st = D.av.h[n.h.id], stap = st && st.s ? AVSTAP[Math.min(5, st.s)] : null, d = AVON[n.h.key];
    h += `<button class="wv-verder" id="wvverder" style="--wc:${AVWIE[m].c}"><span class="wv-vf">${figuur(m, 'zwaai')}</span><span class="wv-vt"><small>${kies(WVMOED[m] || WVMOED.mek)}</small><b>${n.h.ico} ${esc(n.h.titel)}</b><i>${esc(d.titel)}${stap ? ` · je was bij ${stap[0]} ${stap[1]}` : ''}</i></span><span class="wv-vk">▶ ${n.bezig ? 'Verder' : 'Start'}</span></button>`;
  }
  if (terug.length) h += `<button class="wv-terug" id="wvterug"><span>${figuur('sok', 'war')}</span><span><b>Sok is iets vergeten!</b><small>Help hem herinneren. Duurt 3 minuten.</small></span><i>🔁</i></button>`;
  return h ? `<div class="wv-nu ${n && terug.length ? 'twee' : ''}">${h}</div>` : '';
}

/* ---------- 4. de kaart op het beginscherm ---------- */
const WVFLES = [
  ['Wat heeft vier poten en kan toch niet lopen?', 'Een tafel. Knal heeft het geprobeerd. Met wielen. En vuur.'], ['Wat wordt natter hoe meer het droogt?', 'Een handdoek!'], ['Wat gaat de hele wereld rond, maar blijft altijd in een hoekje?', 'Een postzegel!'], ['Welke letter kun je drinken?', 'De T. (Thee!)'], ['Wat heeft wel tanden, maar bijt nooit?', 'Een kam. Zap heeft er al zeven kapotgemaakt.'],
  ['Hoe noem je een boemerang die niet terugkomt?', 'Een stok.'], ['Wat kun je vasthouden zonder het aan te raken?', 'Je adem!'], ['Wat wordt groter als je er iets van afhaalt?', 'Een gat. Vraag maar aan Sok.'], ['Wat heeft een nek, maar geen hoofd?', 'Een fles. Zoals deze!'], ['Hoeveel maanden hebben 28 dagen?', 'Allemaal! Sommige hebben er nog een paar meer.'],
  ['Wat is van jou, maar gebruiken anderen vaker dan jij?', 'Je naam!'], ['Waarom heeft een krab nooit haast?', 'Hij komt altijd zijdelings ter zake. (Knip wil dat we hierom lachen.)'], ['Wat zit er midden in de zee?', 'De letter e!'], ['Welk dier kan het hoogst springen: een kikker of een huis?', 'De kikker. Een huis kan niet springen.']
];
const WVFLESVG = '<svg viewBox="0 0 90 60" aria-hidden="true"><g transform="rotate(-24 45 30)"><rect x="18" y="18" width="46" height="26" rx="12" fill="#9FE6D2"/><rect x="60" y="24" width="18" height="14" rx="3" fill="#9FE6D2"/><rect x="76" y="25" width="8" height="12" rx="2" fill="#B9774A"/><rect x="27" y="23" width="26" height="16" rx="3" fill="#FFF3D0"/><path d="M32 29 h16 M32 34 h10" stroke="#C79A55" stroke-width="2"/></g></svg>';
const wvDagNr = () => Math.floor(Date.now() / 864e5);
function wereldKaart() {
  const t = wvAlles(), p = t.n ? t.k / t.n : 0, nu = wvNu(), bij = nu ? nu.h.key.split('/')[0] : '', fles = D.av.fles !== today();
  return `<div class="wv-zee" id="wvzee"><svg class="wv-golven" viewBox="0 0 1200 600" preserveAspectRatio="xMidYMid slice" aria-hidden="true"><g fill="#fff" opacity=".55"><path d="M120 66 q14 -34 54 -26 q22 -28 56 -6 q42 -8 40 32z"/><path d="M930 54 q12 -28 46 -20 q18 -24 46 -4 q36 -6 34 24z"/></g><g class="wv-g1" fill="none" stroke="#fff" stroke-opacity=".34" stroke-width="6" stroke-linecap="round">${[[60, 190], [330, 250], [800, 210], [1050, 300], [180, 430], [520, 330], [900, 470], [80, 550], [640, 560], [1090, 550]].map(([x, y]) => `<path d="M${x} ${y} q18 -13 36 0 t36 0"/>`).join('')}</g></svg>
    <button class="wv-e wv-kas" data-kas="1"><span class="wv-dein">${wvKasteel(p)}</span><span class="wv-bord boef"><b>Het Gumkasteel</b><small>${typeof bsNieuw === 'function' && bsNieuw() >= 0 ? '🚪 Er piept een deur…' : D.av.baas && D.av.baas.gewonnen ? `${D.av.baas.gewonnen}× verslagen` : 'Baron Gum woont hier'}</small></span></button>
    ${WV.map(w => { const { n, k } = wvTel(w.v); return `<button class="wv-e wv-${w.v}" data-v="${w.v}"><span class="wv-dein">${wvEiland(w)}</span>${bij === w.v ? `<span class="wv-boot"><svg viewBox="0 0 120 130" aria-hidden="true"><svg x="26" y="-2" width="72" height="84" viewBox="0 0 200 230">${figuur(wvMaat(), 'blij')}</svg><path d="M8 78 H112 Q104 112 60 112 Q16 112 8 78Z" fill="#C9743F"/><path d="M8 78 H112 L110 88 H10Z" fill="#E89A62"/><path d="M2 114 q14 -9 28 0 t28 0 t28 0 t28 0" stroke="#fff" stroke-width="6" fill="none" stroke-linecap="round"/></svg></span>` : ''}<span class="wv-bord"><b>${tri(w.naam)}</b><small>${n ? `${k} van ${n} ${k === n ? '✨' : 'terug in kleur'}` : t2('oefenen')}</small></span></button>`; }).join('')}
    ${fles ? '<button class="wv-fles" id="wvfles" aria-label="Flessenpost">' + WVFLESVG + '</button>' : ''}</div>`;
}
const t2 = s => s === 'oefenen' ? tri(['kom oefenen', null, 'come and practise']) : s;
function wereldBind(el) {
  $$('.wv-e[data-v]', el).forEach(b => b.onclick = () => { SND.click(); openWereld(b.dataset.v); });
  const kas = $('.wv-kas', el); if (kas) kas.onclick = () => { SND.click(); openBaas(); };
  const v = $('#wvverder', el); if (v) v.onclick = () => { SND.click(); const n = wvNu(); if (n) avStart(n.h.id); };
  const te = $('#wvterug', el); if (te) te.onclick = () => { SND.click(); avTerugStart(); };
  const f = $('#wvfles', el); if (f) f.onclick = () => {
    SND.pop(); D.av.fles = today(); save(); const [q, a] = WVFLES[wvDagNr() % WVFLES.length]; move(f, 'hop'); setTimeout(() => f.remove(), 500);
    modal(`<div class="wv-brief">${WVFLESVG}</div><h2>Flessenpost!</h2><p>In de fles zit een briefje:</p><p class="wv-raad"><b>${q}</b></p>`, [{ label: 'Ik geef het op! Wat is het?', cls: 'primary', fn: () => setTimeout(() => modal(`<div class="m-ico">${figuur(kies(['mek', 'zap', 'koko', 'blik']), 'lach', 'mcast')}</div><h2>${a}</h2><p>Morgen drijft er weer een nieuwe fles voorbij.</p>`, [{ label: 'Haha!', cls: 'primary' }]), 60) }]);
  };
}

/* ---------- 5. alle avonturen van een vak ---------- */
function wvEilandje(d, w) {
  const n = d.h.length, af = d.h.filter(h => avKlaarH(h.id)).length, k = wvK(.35 + .65 * af / n), stap = n > 1 ? 372 / (n - 1) : 0;
  return `<svg class="wv-svg" viewBox="0 0 520 226" aria-hidden="true"><ellipse cx="260" cy="206" rx="246" ry="16" fill="#fff" opacity=".4"/><path d="M16 158 Q26 208 150 214 Q260 224 376 214 Q496 206 504 158Z" fill="${k('#E2B374')}"/>
    <path d="M8 150 Q20 112 150 108 Q260 96 376 108 Q500 112 512 150 Q498 184 376 188 Q260 198 146 188 Q22 184 8 150Z" fill="${k(w.gras)}"/><path d="M60 158 Q160 ${n > 2 ? 118 : 150} 260 154 T462 146" stroke="${k('#FBE7B8')}" stroke-width="16" fill="none" stroke-linecap="round" stroke-dasharray="2 24"/>
    ${d.h.map((h, i) => { const x = n > 1 ? 74 + i * stap : 260, y = i % 2 ? 118 : 156, kl = avKlaarH(h.id); return `<g transform="translate(${(x - 46).toFixed(0)} ${y - 88}) scale(.92)"><ellipse cx="50" cy="95" rx="40" ry="8" fill="#1E3A2A" opacity=".18"/><g class="wv-ding ${kl ? 'vol' : 'leeg'}" data-h="${h.id}">${wvDing(h.prijs, kl ? WVVOL : WVSCHIM)}${kl ? '' : '<circle cx="50" cy="52" r="19" fill="#fff"/><text x="50" y="63" text-anchor="middle" font-family="Fredoka,sans-serif" font-weight="700" font-size="30" fill="#6C4CF0">?</text>'}</g></g>`; }).join('')}</svg>`;
}
function openWereld(vak) {
  const w = WVVAK[vak] || WV[0], s = SUBJECT[w.v], el = $('#wereld'), l = wvAv(w.v), t = wvTel(w.v), nieuw = AVR.nieuw, vol = t.n && t.k === t.n; AVR.nieuw = null; L.subject = w.v;
  el.innerHTML = backbar(tri(w.naam)) + `<div class="wv-lucht" style="--sc:${s.color};--sl:${s.light};--sd:${s.dark}"><div class="wrap"><div class="wv-kop"><div class="wv-gids">${figuur(w.gids, nieuw ? 'feral' : 'zwaai')}</div><div class="bubble big">${nieuw ? `Kijk nou! <b>${esc(AVH[nieuw].prijsnaam || 'Iets nieuws')}</b> staat op het eiland! Baron Gum zal balen.` : vol ? 'Alles is terug in kleur! Jij hebt dit <b>hele</b> eiland gered. Ik huil. Van blijdschap.' : kies(w.zin)}<div class="who">— ${AVWIE[w.gids].n}</div></div></div>
    <div class="wv-lijst">${l.map(d => { const n = d.h.length, af = d.h.filter(h => avKlaarH(h.id)).length; return `<button class="wv-kaart ${af === n ? 'vol' : ''}" data-a="${d.key}">${wvEilandje(d, w)}<span class="wv-kt"><b>${d.ico} ${esc(d.titel)}</b><small>${af === n ? 'Helemaal terug in kleur!' : af ? `${af} van ${n} terug in kleur` : 'Nog helemaal grijs. Durf jij?'}</small></span><i class="wv-go">${af === n ? '↻' : '▶'}</i></button>`; }).join('')}</div>
    <button class="wv-school" id="wvklas"><span>✨</span><span><b>Alle oefeningen en lessen</b><small>Kies zelf wat je wilt oefenen bij ${esc(s.teacherName || AVWIE[w.gids].n)}.</small></span><i>▶</i></button></div></div>`;
  bindCommon(el); $$('.wv-kaart', el).forEach(b => b.onclick = () => { SND.click(); openAvontuur(b.dataset.a); }); $('#wvklas').onclick = () => { SND.click(); openClass(w.v); };
  show('wereld'); stagger($$('.wv-kaart', el), 'inUp', 60, 60);
  if (nieuw) { const g = $(`.wv-ding[data-h="${nieuw}"]`, el); if (g) { g.closest('.wv-kaart').scrollIntoView({ block: 'center' }); g.classList.add('nieuw'); setTimeout(() => { if (current === 'wereld') { AVG.feest(); avFx('feest', g, 60); } }, 700); } }
}
PARENT.wereld = 'map'; PARENT.class = PARENT.class || 'map';
PARENT.avboek = 'wereld';
Object.assign(STR, {
  tourV: ['Hoi! Ik ben Mek! Dit is de belangrijkste knop. Tik erop en we gaan <b>verder</b> waar je was.', null, 'Hi! I’m Mek! This is the most important button. Tap it and we carry on where you left off.'],
  tourW: ['Dit zijn onze eilanden. Baron Gum heeft de kleur weggegumd! Elk hoofdstuk dat jij haalt, brengt kleur en iets nieuws terug.', null, 'These are our islands. Baron Gum rubbed out the colours! Every chapter you finish brings back colour and something new.']
});
