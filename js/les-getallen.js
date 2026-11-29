'use strict';
/* Leerschool: getallen en verbanden. Lessen als data (zie SPEC: registerLes).
   Rekenen: plusmin, groot, onder0, verhaal, gemiddelde, grafiek, balans, sorteergetal, kans.
   Kale sommen komen uit K() en zijn dus altijd berekend; de rest is nagerekend. */
{
  let HINT = '';
  let DOT = false;
  const F = n => (Math.abs(n) >= (DOT ? 1000 : 10000) ? String(n).replace(/\B(?=(\d{3})+(?!\d))/g, '.') : String(n));
  const T = n => (n < 0 ? '−' + F(-n) : F(n));            // met echt minteken
  const N = (text, answer, o) => Object.assign({ kind: 'num', text, answer }, o || {});
  const C = (text, choices, answer, o) => Object.assign({ kind: 'choice', text, choices, answer }, o || {});
  const K = (a, op, b, o) => { const r = op === '+' ? a + b : op === '−' ? a - b : op === '×' ? a * b : a / b; return N(`${T(a)} ${op} ${T(b)} =`, r, Object.assign({ hint: HINT, explain: `${T(a)} ${op} ${T(b)} = ${T(r)}.` }, o || {})); };
  const G = (gen, diff) => ({ gen, diff });
  const GN = (n, diff, gen) => Array.from({ length: n }, () => ({ gen, diff }));
  const sc = (say, model, st, jouw) => (jouw ? { say, model, st, jouw } : { say, model, st });
  const J = (vraag, opties, goed) => ({ vraag, opties, goed });
  const html = (say, h, jouw) => sc(say, 'tekst', { html: h }, jouw);
  const br = (lo, hi, step, labels, dots, hops) => ({ lo, hi, step, labels, dots: dots || [], hops: hops || [] });
  const FADE = d => { (d.lessen || []).forEach(l => { const s = l.samen; if (!s || s.length < 3) return; const q0 = s[0].q, q1 = s[1].q, q2 = s[2].q; if (!q0.beeld && l.film && l.film[0]) q0.beeld = { model: l.film[0].model, st: l.film[0].st }; if (q1.hint) q1.hint = q1.hint.split('. ')[0].replace(/\.$/, '') + '.'; q2.hint = s[2].stap; }); return d; };
  const PM = 'rekenen/plusmin';

  // ===================================================== PLUS EN MIN
  HINT = 'Lees de som, schat het antwoord, reken slim en check met de omgekeerde som.';
  registerLes('rekenen/plusmin', FADE({
    aanpak: {
      naam: 'De Sprongen-aanpak',
      ezel: 'Lees – Schat – Reken slim – Check',   // eigen ezelsbrug
      stappen: ['Lees de som', 'Schat het antwoord', 'Reken slim: spring, vul aan, compenseer', 'Check met de omgekeerde som'],
      voorbeeld: { som: '346 + 125', regels: ['Lees de som: 346 + 125', 'Schat het antwoord: 350 + 120 = 470', 'Reken slim, spring: 346 + 100 = 446', '446 + 20 = 466', '466 + 5 = 471', 'Check met de omgekeerde som: 471 − 125 = 346 ✓'] }
    },
    lessen: [
      { id: 'plusmin-1', titel: 'Analogie: een kleine som helpt', doel: 'Ik gebruik een kleine som voor een grote som.',
        warm: [G(PM, 'easy'), K(14, '−', 6)],
        film: [
          sc('Op de markt liggen 75 mango’s. Er komen er 8 bij.', 'brug', br(70, 90, 1, [70, 75, 80, 83, 90], [{ v: 75, label: '75', c: 'a' }])),
          sc('Reken slim, spring: eerst naar 80, dan nog 3. Samen 83.', 'brug', br(70, 90, 1, [70, 75, 80, 83, 90], [{ v: 75, label: '75', c: 'a' }, { v: 83, label: '83', c: 'ok' }], [{ from: 75, to: 80, label: '+5' }, { from: 80, to: 83, label: '+3' }])),
          sc('Nu zijn het 7500 mango’s. Elk cijfer schuift een plek op.', 'plaats', { getal: '7500', uit: true }),
          sc('Lees de som: 7500 + 800. Het zijn honderden! 75 honderd + 8 honderd.', 'brug', br(7000, 9000, 100, [7000, 7500, 8300, 9000], [{ v: 7500, label: '7500', c: 'a' }]),
            J('Wat is 14 − 6 = 8 dan voor 1400 − 600?', ['800', '80', '8000'], 0)),
          sc('Dus 8300. Check met de omgekeerde som: 8300 − 800.', 'brug', br(7000, 9000, 100, [7000, 7500, 8300, 9000], [{ v: 7500, label: '7500', c: 'a' }, { v: 8300, label: '8300', c: 'ok' }], [{ from: 7500, to: 8300, label: '+800' }]))
        ],
        samen: [
          { stap: 'Lees de som', q: K(4200, '+', 300, { hint: 'Lees de som: 42 honderd + 3 honderd. De kleine som is 42 + 3.', explain: '42 + 3 = 45, dus 4200 + 300 = 4500.', fouten: { 450: 'Kijk nog eens naar de nullen: het zijn honderden, dus 4500.', 45000: 'Bijna! Je zette een nul te veel. 45 honderd is 4500.' } }) },
          { stap: 'Schat het antwoord', q: K(6500, '−', 900, { hint: 'Schat het antwoord: 6500 − 1000 = 5500, dus iets meer. Kleine som: 65 − 9.', explain: '65 − 9 = 56, dus 6500 − 900 = 5600.', fouten: { 560: 'Kijk nog eens naar de nullen: 56 honderd is 5600.', 5500: 'Bijna! Dat is de schatting. 900 is 100 minder dan 1000, dus 100 meer: 5600.' } }) },
          { stap: 'Check met de omgekeerde som', q: K(7000, '−', 2400, { hint: 'Kleine som: 70 − 24. Check met de omgekeerde som: plus 2400.', explain: '70 − 24 = 46, dus 7000 − 2400 = 4600. Check met de omgekeerde som: 4600 + 2400 = 7000.', fouten: { 460: 'Kijk nog eens naar de nullen. Het zijn honderden.', 5400: 'Bijna! Check met de omgekeerde som: 5400 + 2400 is niet 7000.' } }) }
        ],
        check: [
          K(240, '+', 50, { hint: 'Kleine som: 24 + 5. Dan weer een nul erbij.', explain: '24 + 5 = 29, dus 240 + 50 = 290.', fouten: { 245: 'Bijna! Het zijn 24 tientallen en 5 tientallen: 290.' } }),
          K(5600, '−', 700, { hint: 'Lees de som: 56 honderd min 7 honderd. Kleine som: 56 − 7.', explain: '56 − 7 = 49, dus 5600 − 700 = 4900.', fouten: { 4000: 'Kijk nog eens: 56 − 7 = 49, dus 4900.', 490: 'Kijk nog eens naar de nullen: 49 honderd is 4900.' } }),
          N('Bij de carnavalsoptocht lopen 450 kinderen en 90 volwassenen mee. Hoeveel mensen zijn dat?', 540, { hint: 'Kleine som: 45 + 9 = 54. Het zijn tientallen.', explain: '45 + 9 = 54, dus 450 + 90 = 540 mensen.', unit: 'mensen', fouten: { 459: 'Bijna! 9 tientallen zijn 90. 450 + 90 = 540.', 5400: 'Kijk nog eens naar de nullen: 54 tientallen is 540.' } })
        ],
        extra: {
          film: [
            sc('Eerst klein: 6 + 3 = 9. Je springt 3 vanaf 6.', 'brug', br(0, 10, 1, [0, 3, 6, 9, 10], [{ v: 6, label: '6', c: 'a' }, { v: 9, label: '9', c: 'ok' }], [{ from: 6, to: 9, label: '+3' }])),
            sc('Nu 60 + 30 = 90. Zelfde som, elk getal tien keer groter.', 'brug', br(0, 100, 10, [0, 30, 60, 90, 100], [{ v: 60, label: '60', c: 'a' }, { v: 90, label: '90', c: 'ok' }], [{ from: 60, to: 90, label: '+30' }]))
          ],
          q: [G(PM, 'easy'), G(PM, 'easy'), K(30, '+', 40)]
        },
        zelf: [G(PM, 'easy'), K(3200, '+', 500, { hint: 'Kleine som: 32 + 5.', explain: '32 + 5 = 37, dus 3200 + 500 = 3700.' }), G(PM, 'medium'), K(8000, '−', 3000, { hint: 'Kleine som: 8 − 3, dan duizendtallen.', explain: '8 − 3 = 5, dus 8000 − 3000 = 5000.' }), G(PM, 'medium'), G(PM, 'medium')],
        pip: { vraag: 'Hoe gebruik je 42 + 3 voor 4200 + 300?', opties: ['42 + 3 = 45, dus 4500', 'Ik zet gewoon een nul erbij', 'Ik tel alle cijfers op'], goed: 0 },
        trucs: ['G06', 'G07'], verbinding: 'analogie-nullen' },

      { id: 'plusmin-2', titel: 'Aanvullen tot 100 en 1000', doel: 'Ik vul aan tot een rond getal.',
        warm: [G(PM, 'easy'), N('Hoeveel moet erbij bij 60 om 100 te maken?', 40, { hint: '6 + 4 = 10, dus 60 + 40 = 100.', explain: '60 + 40 = 100.' })],
        film: [
          sc('Een boek kost 63 euro. Je betaalt met een briefje van 100 euro.', 'brug', br(60, 100, 10, [60, 70, 80, 90, 100], [{ v: 63, label: '63', c: 'a' }, { v: 100, label: '100', c: 'b' }])),
          sc('Schat het antwoord: ongeveer 40. Spring eerst naar het tiental.', 'brug', br(60, 100, 10, [60, 70, 80, 90, 100], [{ v: 63, label: '63', c: 'a' }, { v: 100, label: '100', c: 'b' }], [{ from: 63, to: 70, label: '+7' }])),
          sc('Reken slim, spring: van 70 naar 100 is nog 30.', 'brug', br(60, 100, 10, [60, 70, 80, 90, 100], [{ v: 63, label: '63', c: 'a' }, { v: 100, label: '100', c: 'b' }], [{ from: 63, to: 70, label: '+7' }, { from: 70, to: 100, label: '+30' }]),
            J('Hoeveel is het van 70 naar 100?', ['30', '40', '37'], 0)),
          sc('7 + 30 = 37. Check met de omgekeerde som: 63 + 37.', 'brug', br(60, 100, 10, [60, 70, 80, 90, 100], [{ v: 63, label: '63', c: 'a' }, { v: 100, label: '100 ✓', c: 'ok' }], [{ from: 63, to: 100, label: '+37' }])),
          sc('Ook bij 1000: van 678 naar 700 is 22. Dan nog 300. Samen 322.', 'brug', br(600, 1000, 100, [600, 700, 800, 900, 1000], [{ v: 678, label: '678', c: 'a' }, { v: 1000, label: '1000', c: 'b' }], [{ from: 678, to: 700, label: '+22' }, { from: 700, to: 1000, label: '+300' }]))
        ],
        samen: [
          { stap: 'Reken slim: spring, vul aan, compenseer', q: K(100, '−', 37, { hint: 'Reken slim, spring: van 37 naar 40 is 3, van 40 naar 100 is 60.', explain: '3 + 60 = 63. Check met de omgekeerde som: 37 + 63 = 100.', fouten: { 73: 'Bijna! Je haalde maar 27 eraf. Reken slim, spring: 37 → 40 → 100.', 67: 'Bijna! Je haalde 33 eraf, maar het is 37. Reken slim, spring: 37 → 40 → 100.' } }) },
          { stap: 'Schat het antwoord', q: K(1000, '−', 678, { hint: 'Schat het antwoord: 1000 − 700 = 300. Reken slim, spring: 678 → 700 → 1000.', explain: '22 + 300 = 322. Check met de omgekeerde som: 678 + 322 = 1000.', fouten: { 332: 'Bijna! Van 678 naar 700 is 22, niet 32.', 422: 'Kijk nog eens: van 700 naar 1000 is 300, niet 400.' } }) },
          { stap: 'Check met de omgekeerde som', q: K(1000, '−', 425, { hint: 'Reken slim, spring: 425 → 500 → 1000.', explain: '75 + 500 = 575. Check met de omgekeerde som: 425 + 575 = 1000.', fouten: { 625: 'Bijna! Van 425 naar 500 is 75, niet 25.', 585: 'Kijk nog eens: 425 + 585 is niet 1000. Check met de omgekeerde som.' } }) }
        ],
        check: [
          N('Mila heeft 100 stickers nodig. Ze heeft er 58. Hoeveel moeten er nog bij?', 42, { hint: 'Reken slim, spring: 58 → 60 → 100.', explain: '2 + 40 = 42. Check met de omgekeerde som: 58 + 42 = 100.', unit: 'stickers', fouten: { 48: 'Bijna! Van 58 naar 60 is 2, niet 8.', 52: 'Kijk nog eens: van 60 naar 100 is 40.' } }),
          K(1000, '−', 845, { hint: 'Reken slim, spring: 845 → 900 → 1000.', explain: '55 + 100 = 155. Check met de omgekeerde som: 845 + 155 = 1000.', fouten: { 165: 'Bijna! Van 845 naar 900 is 55, niet 65.', 255: 'Kijk nog eens: van 900 naar 1000 is 100.' } }),
          C('Welk getal vult 65 aan tot 100?', ['25', '35', '45'], 1, { hint: 'Reken slim, spring: 65 + 5 = 70, en 70 + 30 = 100.', explain: '5 + 30 = 35. Check met de omgekeerde som: 65 + 35 = 100.', fouten: { 25: 'Bijna! 65 + 25 = 90. Er moet nog 10 bij.', 45: 'Kijk nog eens: 65 + 45 = 110, dat is te veel.' } })
        ],
        extra: {
          film: [
            sc('Aanvullen tot 10: je hebt 7. Hoeveel moet erbij?', 'brug', br(0, 10, 1, [0, 7, 10], [{ v: 7, label: '7', c: 'a' }, { v: 10, label: '10', c: 'b' }], [{ from: 7, to: 10, label: '+3' }])),
            sc('Zo ook bij 100: van 70 naar 100 is 30.', 'brug', br(0, 100, 10, [0, 70, 100], [{ v: 70, label: '70', c: 'a' }, { v: 100, label: '100', c: 'b' }], [{ from: 70, to: 100, label: '+30' }]))
          ],
          q: [G(PM, 'easy'), K(100, '−', 90), K(100, '−', 75)]
        },
        zelf: [G(PM, 'easy'), K(100, '−', 46, { hint: 'Reken slim, spring: 46 → 50 → 100.', explain: '4 + 50 = 54. Check met de omgekeerde som: 46 + 54 = 100.' }), G(PM, 'medium'), K(1000, '−', 760, { hint: 'Reken slim, spring: 760 → 800 → 1000.', explain: '40 + 200 = 240. Check met de omgekeerde som: 760 + 240 = 1000.' }), G(PM, 'medium'), G(PM, 'medium')],
        pip: { vraag: 'Hoe reken je 1000 − 678 het snelst?', opties: ['Aanvullen: 678 → 700 → 1000', 'Alles onder elkaar met lenen', 'Eerst 1000 − 600 en dan 8 erbij'], goed: 0 },
        trucs: ['G08', 'G11', 'G12', 'G13'] },

      { id: 'plusmin-3', titel: 'Rijgen: springen in stukjes', doel: 'Ik reken slim bij plus en min.',
        warm: [G(PM, 'easy'), K(240, '+', 60)],
        film: [
          sc('Op het strandfeest zijn 346 mensen. Er komen er 125 bij.', 'brug', br(340, 480, 10, [340, 380, 420, 460], [{ v: 346, label: '346', c: 'a' }])),
          sc('Lees de som. Schat het antwoord: 350 + 120 is ongeveer 470.', 'brug', br(340, 480, 10, [340, 380, 420, 460], [{ v: 346, label: '346', c: 'a' }, { v: 470, label: '≈ 470', c: 'ijs' }])),
          sc('Reken slim, spring: eerst de honderdtallen, 346 + 100 = 446.', 'brug', br(340, 480, 10, [340, 380, 420, 460], [{ v: 346, label: '346', c: 'a' }, { v: 470, label: '≈ 470', c: 'ijs' }], [{ from: 346, to: 446, label: '+100' }])),
          sc('Dan de tientallen, +20, en de eenheden, +5. Dat is 471.', 'brug', br(340, 480, 10, [340, 380, 420, 460], [{ v: 346, label: '346', c: 'a' }, { v: 471, label: '471', c: 'ok' }], [{ from: 346, to: 446, label: '+100' }, { from: 446, to: 466, label: '+20' }, { from: 466, to: 471, label: '+5' }])),
          sc('Check met de omgekeerde som: 471 − 125 = 346. Klopt!', 'brug', br(340, 480, 10, [340, 380, 420, 460], [{ v: 346, label: '346 ✓', c: 'ok' }, { v: 471, label: '471', c: 'a' }], [{ from: 471, to: 346, label: '−125' }])),
          sc('Bij min spring je ook in stukjes. 503 − 178: eerst 100 terug.', 'brug', br(320, 520, 10, [320, 360, 400, 440, 480, 520], [{ v: 503, label: '503', c: 'a' }], [{ from: 503, to: 403, label: '−100' }]),
            J('Wat is 503 − 100?', ['403', '493', '413'], 0)),
          sc('Dan −70 en −8. Reken slim, spring: grootste stuk eerst. Antwoord 325.', 'brug', br(320, 520, 10, [320, 360, 400, 440, 480, 520], [{ v: 503, label: '503', c: 'a' }, { v: 325, label: '325', c: 'ok' }], [{ from: 503, to: 403, label: '−100' }, { from: 403, to: 333, label: '−70' }, { from: 333, to: 325, label: '−8' }]))
        ],
        samen: [
          { stap: 'Reken slim: spring, vul aan, compenseer', q: K(238, '+', 145, { hint: 'Reken slim, spring: 238 + 100 = 338, dan +40, dan +5.', explain: '238 + 100 = 338, 338 + 40 = 378, 378 + 5 = 383. Check met de omgekeerde som: 383 − 145 = 238.', fouten: { 373: 'Bijna! Je vergat de 5 eenheden: 378 + 5 = 383.', 393: 'Kijk nog eens: 238 + 100 = 338, dan +40 = 378, dan +5.' } }) },
          { stap: 'Schat het antwoord', q: K(467, '+', 232, { hint: 'Schat het antwoord: 470 + 230 = 700. Reken slim, spring: +200, +30, +2.', explain: '467 + 200 = 667, +30 = 697, +2 = 699. Past bij de schatting 700.', fouten: { 689: 'Bijna! 667 + 30 = 697, niet 687.', 799: 'Kijk nog eens naar de schatting: dat is ongeveer 700.' } }) },
          { stap: 'Check met de omgekeerde som', q: K(603, '−', 247, { hint: 'Reken slim, spring: 603 − 200, dan −40, dan −7.', explain: '603 − 200 = 403, 403 − 40 = 363, 363 − 7 = 356. Check met de omgekeerde som: 356 + 247 = 603.', fouten: { 444: 'Bijna! Bij 3 − 7 draai je de cijfers niet om. Reken slim, spring: 603 − 200 = 403, −40, −7.', 456: 'Kijk nog eens: 603 − 247 is niet 456. Check met de omgekeerde som: 456 + 247 = 703.' } }) }
        ],
        check: [
          K(512, '+', 289, { hint: 'Reken slim, spring: 512 + 200, +80, +9.', explain: '512 + 200 = 712, +80 = 792, +9 = 801.', fouten: { 791: 'Bijna! Je vergat de 9 eenheden: 792 + 9 = 801.', 701: 'Kijk nog eens: je telde de 80 niet mee.' } }),
          K(704, '−', 356, { hint: 'Reken slim, spring: 704 − 300, dan −50, dan −6.', explain: '704 − 300 = 404, −50 = 354, −6 = 348. Check met de omgekeerde som: 348 + 356 = 704.', fouten: { 452: 'Bijna! Je draaide 4 − 6 om tot 2. Dat mag niet: reken slim.', 358: 'Kijk nog eens: 354 − 6 = 348.' } }),
          N('In de bioscoop zaten ’s ochtends 468 mensen en ’s middags 275. Hoeveel mensen waren er samen?', 743, { unit: 'mensen', hint: 'Reken slim, spring: 468 + 200, +70, +5.', explain: '468 + 200 = 668, +70 = 738, +5 = 743.', fouten: { 738: 'Bijna! Je vergat de 5 eenheden.' } })
        ],
        extra: {
          film: [
            sc('28 + 15: eerst +10, dan +5. Begin met het grootste stuk.', 'brug', br(20, 50, 1, [20, 28, 38, 43, 50], [{ v: 28, label: '28', c: 'a' }], [{ from: 28, to: 38, label: '+10' }])),
            sc('Dan +5: 43. Check met de omgekeerde som: 43 − 15 = 28.', 'brug', br(20, 50, 1, [20, 28, 38, 43, 50], [{ v: 28, label: '28', c: 'a' }, { v: 43, label: '43', c: 'ok' }], [{ from: 28, to: 38, label: '+10' }, { from: 38, to: 43, label: '+5' }]))
          ],
          q: [G(PM, 'easy'), G(PM, 'easy'), K(35, '+', 24)]
        },
        zelf: [G(PM, 'medium'), G(PM, 'medium'), K(809, '−', 365, { hint: 'Reken slim, spring: 809 − 300, −60, −5.', explain: '809 − 300 = 509, −60 = 449, −5 = 444.' }), G(PM, 'medium'), G(PM, 'hard'), G(PM, 'medium')],
        pip: { vraag: 'Hoe spring je bij 346 + 125?', opties: ['Eerst +100, dan +20, dan +5', 'Alles tegelijk in één sprong', 'Eerst +5, dan raden'], goed: 0 },
        trucs: ['G02', 'G03', 'G22'] },

      { id: 'plusmin-4', titel: 'Compenseren: bijna een rond getal', doel: 'Ik tel een rond getal en pas het aan.',
        warm: [G(PM, 'easy'), K(48, '+', 40)],
        film: [
          sc('Sam heeft 48 knikkers. Hij krijgt er 39 bij.', 'brug', br(40, 100, 10, [40, 60, 80, 100], [{ v: 48, label: '48', c: 'a' }])),
          sc('Lees de som: 39 is bijna 40. Reken slim, spring: eerst +40, naar 88.', 'brug', br(40, 100, 10, [40, 60, 80, 100], [{ v: 48, label: '48', c: 'a' }, { v: 88, label: '88', c: 'b' }], [{ from: 48, to: 88, label: '+40' }])),
          sc('Je telde 1 te veel erbij. Dus 1 eraf: 87.', 'brug', br(40, 100, 10, [40, 60, 80, 100], [{ v: 48, label: '48', c: 'a' }, { v: 87, label: '87', c: 'ok' }], [{ from: 48, to: 88, label: '+40' }, { from: 88, to: 87, label: '−1' }])),
          sc('Check met de omgekeerde som: 87 − 39 = 48. Klopt.', 'brug', br(40, 100, 10, [40, 60, 80, 100], [{ v: 48, label: '48 ✓', c: 'ok' }, { v: 87, label: '87', c: 'a' }], [{ from: 87, to: 48, label: '−39' }])),
          sc('Bij min: 83 − 29. Trek 30 af, dat is 1 te veel.', 'brug', br(40, 90, 10, [40, 50, 60, 70, 80, 90], [{ v: 83, label: '83', c: 'a' }], [{ from: 83, to: 53, label: '−30' }]),
            J('Je trekt 30 af in plaats van 29. Wat doe je dan?', ['Er 1 bij', 'Er 1 af', 'Niets'], 0)),
          sc('Je haalde 1 te veel weg. Geef 1 terug: 54.', 'brug', br(40, 90, 10, [40, 50, 60, 70, 80, 90], [{ v: 83, label: '83', c: 'a' }, { v: 54, label: '54', c: 'ok' }], [{ from: 83, to: 53, label: '−30' }, { from: 53, to: 54, label: '+1' }])),
          html('Te veel genomen? Geef terug. Plus: er 1 af. Min: er 1 bij.', '<b>Plus</b>: te veel erbij → er weer <b>af</b><br><b>Min</b>: te veel eraf → er weer <b>bij</b>')
        ],
        samen: [
          { stap: 'Lees de som', q: K(57, '+', 39, { hint: 'Lees de som: 39 is 40 min 1. Dus 57 + 40 − 1.', explain: '57 + 40 = 97, dan 1 eraf: 96. Check met de omgekeerde som: 96 − 39 = 57.', fouten: { 98: 'Bijna! Je telde 40 erbij: dat is 1 te veel. Dan ga je 1 terug, niet 1 verder.', 97: 'Kijk nog eens: 57 + 40 = 97, maar je telde 1 te veel. Haal die 1 eraf.' } }) },
          { stap: 'Reken slim: spring, vul aan, compenseer', q: K(142, '−', 58, { hint: 'Reken slim, spring: 142 − 60. Je haalde 2 te veel weg.', explain: '142 − 60 = 82, dan 2 terug: 84. Check met de omgekeerde som: 84 + 58 = 142.', fouten: { 80: 'Bijna! Je haalde 2 te veel weg. Dan geef je 2 terug (erbij), je haalt er niet nog 2 af.', 82: 'Kijk nog eens: 60 is 2 meer dan 58. Geef die 2 terug.' } }) },
          { stap: 'Check met de omgekeerde som', q: K(365, '+', 198, { hint: 'Compenseren: 198 is 200 min 2.', explain: '365 + 200 = 565, dan 2 eraf: 563. Check met de omgekeerde som: 563 − 198 = 365.', fouten: { 567: 'Bijna! Je telde 200 erbij: 2 te veel. Dus 2 eraf, niet erbij.', 565: 'Kijk nog eens: je telde 2 te veel. Haal ze eraf.' } }) }
        ],
        check: [
          K(76, '+', 49, { hint: 'Compenseren: 49 is 50 min 1.', explain: '76 + 50 = 126, dan 1 eraf: 125.', fouten: { 127: 'Bijna! Je telde 50 erbij: dat is 1 te veel. Dus 1 eraf.', 126: 'Kijk nog eens: je telde 1 te veel. Haal die eraf.' } }),
          K(205, '−', 99, { hint: 'Compenseren: 99 is 100 min 1. Trek 100 af en geef 1 terug.', explain: '205 − 100 = 105, dan 1 terug: 106. Check met de omgekeerde som: 106 + 99 = 205.', fouten: { 104: 'Bijna! Je haalde 1 te veel weg. Dus 1 erbij, niet nog 1 eraf.', 105: 'Kijk nog eens: je haalde 100 eraf, dat is 1 te veel.' } }),
          N('Een broek kost € 49 en een riem € 29. Hoeveel kosten ze samen?', 78, { prefix: '€', hint: 'Compenseren: 49 is 50 min 1 en 29 is 30 min 1.', explain: '50 + 30 = 80, dan 2 eraf: 78. Check met de omgekeerde som: 78 − 29 = 49.', fouten: { 80: 'Bijna! 50 + 30 is 80, maar je telde er 2 te veel bij. Haal ze eraf.', 76: 'Kijk nog eens: haal precies 2 eraf, 80 − 2 = 78.' } })
        ],
        extra: {
          film: [
            sc('26 + 9: 9 is bijna 10. Spring +10 naar 36.', 'brug', br(20, 40, 1, [20, 26, 35, 36, 40], [{ v: 26, label: '26', c: 'a' }, { v: 36, label: '36', c: 'b' }], [{ from: 26, to: 36, label: '+10' }])),
            sc('1 te veel, dus 1 eraf: 35. Check met de omgekeerde som.', 'brug', br(20, 40, 1, [20, 26, 35, 36, 40], [{ v: 26, label: '26', c: 'a' }, { v: 35, label: '35', c: 'ok' }], [{ from: 26, to: 36, label: '+10' }, { from: 36, to: 35, label: '−1' }]))
          ],
          q: [G(PM, 'easy'), G(PM, 'easy'), K(35, '+', 9)]
        },
        zelf: [G(PM, 'medium'), K(305, '+', 298, { hint: 'Compenseren: 298 is 300 min 2.', explain: '305 + 300 = 605, dan 2 eraf: 603.' }), G(PM, 'medium'), K(512, '−', 199, { hint: 'Compenseren: 199 is 200 min 1.', explain: '512 − 200 = 312, dan 1 terug: 313.' }), G(PM, 'medium'), G(PM, 'hard')],
        pip: { vraag: 'Hoe reken je 83 − 29 handig?', opties: ['83 − 30, dan 1 erbij', '83 − 30, dan 1 eraf', '83 − 20 en dan 3 erbij'], goed: 0 },
        trucs: ['G04', 'G05', 'G29'] },

      { id: 'plusmin-5', titel: 'Verschil: de afstand tussen twee getallen', doel: 'Ik bepaal een verschil door aan te vullen.',
        warm: [G(PM, 'easy'), K(100, '−', 60)],
        film: [
          sc('Sam woont 62 km van school. Noa woont 38 km van school.', 'brug', br(30, 70, 10, [30, 40, 50, 60, 70], [{ v: 38, label: 'Noa 38', c: 'a' }, { v: 62, label: 'Sam 62', c: 'b' }])),
          sc('Het verschil is de afstand tussen de twee getallen. Spring van 38 naar 40.', 'brug', br(30, 70, 10, [30, 40, 50, 60, 70], [{ v: 38, label: 'Noa 38', c: 'a' }, { v: 62, label: 'Sam 62', c: 'b' }], [{ from: 38, to: 40, label: '+2' }])),
          sc('Dan +20 en +2. Samen 2 + 20 + 2 = 24 km.', 'brug', br(30, 70, 10, [30, 40, 50, 60, 70], [{ v: 38, label: 'Noa 38', c: 'a' }, { v: 62, label: 'Sam 62', c: 'ok' }], [{ from: 38, to: 40, label: '+2' }, { from: 40, to: 60, label: '+20' }, { from: 60, to: 62, label: '+2' }])),
          sc('Liggen de getallen dicht bij elkaar? Tel het stukje ertussen. 4003 − 3998.', 'brug', br(3995, 4005, 1, [3995, 3998, 4000, 4003, 4005], [{ v: 3998, label: '3998', c: 'a' }, { v: 4003, label: '4003', c: 'b' }], [{ from: 3998, to: 4003, label: '+5' }]),
            J('Wat is het verschil tussen 3998 en 4003?', ['5', '15', '995'], 0)),
          html('Kies slim: dichtbij? Aanvullen. Het tweede getal klein? Aftrekken.', '802 − 795: <b>aanvullen</b> = 7<br>802 − 5: <b>aftrekken</b> = 797'),
        ],
        samen: [
          { stap: 'Lees de som', q: K(91, '−', 68, { hint: 'Verschil bepalen: tel van 68 omhoog. 68 → 70, dan → 90, dan → 91.', explain: '2 + 20 + 1 = 23. Check met de omgekeerde som: 68 + 23 = 91.', fouten: { 37: 'Bijna! 1 − 8 kan niet, en je draait de cijfers niet om. Tel aan vanaf 68.', 33: 'Kijk nog eens: van 68 naar 70 is 2, niet 8.' } }) },
          { stap: 'Reken slim: spring, vul aan, compenseer', q: K(4003, '−', 3996, { hint: 'De getallen liggen dichtbij elkaar: tel het stukje ertussen. 3996 → 4000 → 4003.', explain: '4 + 3 = 7. Check met de omgekeerde som: 3996 + 7 = 4003.', fouten: { 1007: 'Bijna! Dicht bij elkaar? Tel het stukje ertussen, dan hoef je niet te cijferen.', 17: 'Kijk nog eens: van 3996 naar 4000 is 4, dan nog 3.' } }) },
          { stap: 'Check met de omgekeerde som', q: N('De ene toren is 1198 cm hoog, de andere 1250 cm. Wat is het verschil?', 52, { unit: 'cm', hint: 'Tel van 1198 naar 1200, dan naar 1250.', explain: '2 + 50 = 52. Check met de omgekeerde som: 1198 + 52 = 1250.', fouten: { 152: 'Bijna! Van 1198 naar 1250 is 52. Check met de omgekeerde som: 1198 + 152 is te veel.', 62: 'Kijk nog eens: van 1200 naar 1250 is 50, plus 2.' } }) }
        ],
        check: [
          K(5002, '−', 4997, { hint: 'Verschil bepalen: dicht bij elkaar, tel het stukje ertussen.', explain: '3 + 2 = 5. Check met de omgekeerde som: 4997 + 5 = 5002.', fouten: { 995: 'Bijna! De getallen liggen dichtbij elkaar. Tel het stukje ertussen.' } }),
          K(802, '−', 5, { hint: 'Het tweede getal is klein: aftrekken is slim.', explain: '802 − 2 = 800, 800 − 3 = 797. Check met de omgekeerde som: 797 + 5 = 802.', fouten: { 807: 'Bijna! Het is min, dus je gaat omlaag: 797.', 803: 'Kijk nog eens: 802 min 5 is minder dan 802.' } }),
          N('Op maandag verkocht de kiosk 1204 ijsjes, op dinsdag 1196. Hoeveel meer op maandag?', 8, { unit: 'ijsjes', hint: 'Verschil bepalen: tel van 1196 naar 1200 en dan naar 1204.', explain: '4 + 4 = 8. Check met de omgekeerde som: 1196 + 8 = 1204.', fouten: { 12: 'Bijna! Van 1196 naar 1200 is 4, dan nog 4 naar 1204.', 108: 'Kijk nog eens: de getallen liggen heel dicht bij elkaar.' } })
        ],
        extra: {
          film: [
            sc('Verschil tussen 5 en 8: tel de sprong. Het is 3.', 'brug', br(0, 10, 1, [0, 5, 8, 10], [{ v: 5, label: '5', c: 'a' }, { v: 8, label: '8', c: 'b' }], [{ from: 5, to: 8, label: '+3' }])),
            sc('Ook bij 17 en 20: de sprong is 3. Het verschil is de afstand.', 'brug', br(10, 25, 1, [10, 17, 20, 25], [{ v: 17, label: '17', c: 'a' }, { v: 20, label: '20', c: 'b' }], [{ from: 17, to: 20, label: '+3' }]))
          ],
          q: [G(PM, 'easy'), G(PM, 'easy'), K(20, '−', 17)]
        },
        zelf: [G(PM, 'medium'), G(PM, 'medium'), K(2001, '−', 1995, { hint: 'Dichtbij: tel het stukje ertussen.', explain: '5 + 1 = 6. Check met de omgekeerde som: 1995 + 6 = 2001.' }), G(PM, 'medium'), N('Op de markt kost een zak mango’s € 72. Vorige week was het € 69. Hoeveel duurder is het nu?', 3, { prefix: '€', hint: 'Verschil bepalen: tel van 69 naar 72.', explain: '1 + 2 = 3. Check met de omgekeerde som: 69 + 3 = 72.' }), G(PM, 'hard')],
        pip: { vraag: 'Hoe vind je het verschil tussen 3998 en 4003?', opties: ['Tel het stukje ertussen: 5', 'Cijferen met lenen over drie nullen', 'Ze bij elkaar optellen'], goed: 0 },
        trucs: ['G09', 'G10'], verbinding: 'verschil-afstand' },

      { id: 'plusmin-6', titel: 'Schatten en controleren', doel: 'Ik controleer mijn antwoord met schatten en omkeren.',
        warm: [G(PM, 'easy'), K(54, '+', 29)],
        film: [
          sc('Een minsom kun je controleren met een plussom. Eerst 83 − 29 = 54.', 'brug', br(50, 90, 10, [50, 60, 70, 80, 90], [{ v: 83, label: '83', c: 'a' }, { v: 54, label: '54', c: 'ok' }], [{ from: 83, to: 54, label: '−29' }])),
          sc('Check met de omgekeerde som: 54 + 29 = 83. Klopt!', 'brug', br(50, 90, 10, [50, 60, 70, 80, 90], [{ v: 83, label: '83 ✓', c: 'ok' }, { v: 54, label: '54', c: 'a' }], [{ from: 54, to: 83, label: '+29' }])),
          sc('Schat het antwoord eerst: 83 − 29 is ongeveer 80 − 30 = 50.', 'brug', br(40, 90, 10, [40, 50, 60, 70, 80, 90], [{ v: 50, label: '≈ 50', c: 'ijs' }, { v: 54, label: '54', c: 'ok' }]),
            J('Je antwoord is 154. De schatting is 50. Wat nu?', ['Nog eens rekenen', 'Het is goed', 'Een nul weghalen'], 0)),
          html('Check het laatste cijfer: 7 + 8 = 15, dus 5. Anders: fout.', '347 + 288 = 635<br>7 + 8 = 1<b>5</b> → eindigt op <b>5</b> ✓<br>Klopt het laatste cijfer niet, dan is het fout.<br>Klopt het wel? Schat dan ook.'),
          html('Beide getallen omhoog afgerond? Dan is het echte antwoord kleiner.', '38 + 47 ≈ 40 + 50 = 90<br>Echt: 38 + 47 = 85 (kleiner)',
            J('Je rondt 38 en 47 omhoog af. Is het echte antwoord groter of kleiner dan 90?', ['kleiner', 'groter'], 0))
        ],
        samen: [
          { stap: 'Schat het antwoord', q: C('Schat: 398 + 503 is ongeveer…', ['800', '900', '1000'], 1, { hint: 'Schat het antwoord: 398 is bijna 400 en 503 is bijna 500.', explain: '400 + 500 = 900. (Echt: 901.)', fouten: { 800: 'Bijna! 400 + 500 is 900, niet 800.', 1000: 'Kijk nog eens: 503 is bijna 500, niet 600.' } }) },
          { stap: 'Check met de omgekeerde som', q: N('Mila rekent 603 − 247 = 346. Check met de omgekeerde som: 346 + 247 =', 593, { hint: 'Reken 346 + 247 uit. Komt er 603 uit?', explain: '346 + 247 = 593, dat is niet 603. Dus 346 klopt niet: 603 − 247 = 356.', fouten: { 603: 'Bijna! 346 + 247 is 593. Dat is niet 603, dus Mila moet nog eens rekenen.' } }) },
          { stap: 'Check het laatste cijfer', q: N('Het antwoord op 466 + 378 eindigt op welk cijfer?', 4, { hint: 'Alleen de eenheden: 6 + 8 = 14.', explain: '6 + 8 = 14, dus het antwoord eindigt op 4 (844).', fouten: { 14: 'Bijna! Je schrijft alleen de 4 op, de 1 gaat naar de tientallen.', 2: 'Kijk nog eens: 6 + 8, niet 8 − 6.' } }) }
        ],
        check: [
          C('Je rondt beide getallen van 38 + 47 omhoog af. Het echte antwoord is dan…', ['kleiner dan de schatting', 'groter dan de schatting', 'precies gelijk'], 0, { hint: 'Schat het antwoord: je telde in de schatting extra bij.', explain: '40 + 50 = 90, maar je telde 2 + 3 extra. Echt: 85.' }),
          N('Ruben rekent 504 − 237 = 277. Check met de omgekeerde som: 277 + 237 =', 514, { hint: 'Reken 277 + 237. Komt er 504 uit?', explain: '277 + 237 = 514, dat is niet 504. Dus 277 klopt niet. Goed: 504 − 237 = 267.', fouten: { 504: 'Bijna! 277 + 237 is 514, dus het past niet bij 504.' } }),
          C('Het antwoord op 347 + 288 eindigt op…', ['5', '4', '6'], 0, { hint: 'Check het laatste cijfer. 7 + 8 = 15.', explain: '7 + 8 = 15, dus het antwoord eindigt op 5. Het is 635.', fouten: { 4: 'Bijna! 7 + 8 = 15, dus 5.', 6: 'Kijk nog eens: 7 + 8 = 15.' } })
        ],
        extra: {
          film: [
            sc('Een plussom en een minsom horen bij elkaar: 5 + 3 = 8.', 'brug', br(0, 10, 1, [0, 3, 5, 8, 10], [{ v: 5, label: '5', c: 'a' }, { v: 8, label: '8', c: 'ok' }], [{ from: 5, to: 8, label: '+3' }])),
            sc('Check met de omgekeerde som: 8 − 3 = 5. Je komt weer terug.', 'brug', br(0, 10, 1, [0, 3, 5, 8, 10], [{ v: 5, label: '5 ✓', c: 'ok' }, { v: 8, label: '8', c: 'a' }], [{ from: 8, to: 5, label: '−3' }]))
          ],
          q: [G(PM, 'easy'), G(PM, 'easy'), K(8, '−', 3)]
        },
        zelf: [G(PM, 'medium'), G(PM, 'medium'), C('Schat: 6 + 98 is ongeveer…', ['100', '10', '1000'], 0, { hint: 'Schat het antwoord: 98 is bijna 100.', explain: '98 ≈ 100, dus 6 + 98 is ongeveer 100. Echt: 104.' }), G(PM, 'medium'), G(PM, 'hard'), N('Noa rekent 1250 − 398 = 852. Check met de omgekeerde som: 852 + 398 =', 1250, { hint: 'Reken 852 + 398 uit.', explain: '852 + 398 = 1250. Het klopt!' })],
        pip: { vraag: 'Hoe check je 83 − 29 = 54?', opties: ['54 + 29 = 83', '83 + 29 = 54', '54 − 29 = 83'], goed: 0 },
        trucs: ['G19', 'G21', 'G16', 'G17'], verbinding: 'plus-min-omkeren' },

      { id: 'plusmin-7', titel: 'Cijferen: onder elkaar, met uitleg', doel: 'Ik cijfer netjes en weet waarom.',
        warm: [G(PM, 'easy'), K(8, '+', 9)],
        film: [
          sc('Een sponsorloop levert € 4768 en € 2859 op. Elk cijfer heeft een plek.', 'plaats', { getal: '4768', uit: true }),
          html('Lees de som en schat het antwoord: 4800 + 2900 is ongeveer 7700.', '<b>4768 + 2859</b><br>Schat: 4800 + 2900 ≈ 7700'),
          html('Reken slim: kolommen, rechts beginnen. 8 + 9 = 17: onthoud 1.', '<b>Kolommen: rechts beginnen, onthoud 1</b><pre>  4768\n+ 2859\n     7</pre>onthoud 1', J('Wat schrijf je op bij 8 + 9 = 17?', ['7 en onthoud 1', '17', '1 en onthoud 7'], 0)),
          html('Tientallen: 6 + 5 + 1 = 12. Schrijf 2, onthoud 1.', '<pre>  4768\n+ 2859\n    27</pre>'),
          html('Honderdtallen 16, duizendtallen 7. Antwoord 7627.', '<pre>  4768\n+ 2859\n  7627</pre>Check: 7627 ≈ 7700 ✓'),
          html('Bij min is het bovenste cijfer soms te klein. Leen 10 van links.', '<pre>  462\n− 238\n  224</pre>2 − 8 kan niet → 12 − 8 = 4'),
          html('Check met de omgekeerde som: 224 + 238 = 462. Klopt!', '224 + 238 = 462 ✓')
        ],
        samen: [
          { stap: 'Schat het antwoord', q: C('Schat: 3482 + 2519 is ongeveer…', ['6000', '5000', '7000'], 0, { hint: 'Schat het antwoord: 3500 + 2500.', explain: '3500 + 2500 = 6000. (Echt: 6001.)', fouten: { 5000: 'Bijna! 3500 + 2500 is 6000, niet 5000.', 7000: 'Kijk nog eens: 2519 is bijna 2500.' } }) },
          { stap: 'Reken slim: kolommen, rechts beginnen, onthoud 1', q: K(3468, '+', 2975, { hint: 'Begin rechts: 8 + 5 = 13, schrijf 3, onthoud 1. Dan de tientallen.', explain: '13 → 3 (onthoud 1); 6 + 7 + 1 = 14 → 4; 4 + 9 + 1 = 14 → 4; 3 + 2 + 1 = 6. Antwoord 6443.', fouten: { 6433: 'Bijna! Je vergat de 1 die je onthield bij 8 + 5 = 13.', 5443: 'Kijk nog eens: bij de honderdtallen 4 + 9 + 1 = 14, schrijf 4 en onthoud 1.' } }) },
          { stap: 'Check met de omgekeerde som', q: K(6043, '−', 2587, { hint: 'Leen 10 van het cijfer links. Draai de cijfers nooit om. Check met de omgekeerde som: plus 2587.', explain: '6043 − 2587 = 3456. Check met de omgekeerde som: 3456 + 2587 = 6043.', fouten: { 4544: 'Bijna! Bij 3 − 7 draaide je om. Leen 10 van het tiental links.', 3556: 'Kijk nog eens: check met de omgekeerde som: 3556 + 2587 is niet 6043.' } }) }
        ],
        check: [
          K(2748, '+', 1885, { hint: 'Begin rechts en onthoud de 1.', explain: '8 + 5 = 13, 4 + 8 + 1 = 13, 7 + 8 + 1 = 16, 2 + 1 + 1 = 4. Antwoord 4633.', fouten: { 4523: 'Bijna! Je vergat de onthoud-1 bij de tientallen en honderdtallen.', 3633: 'Kijk nog eens: 2 + 1 + 1 = 4 duizend.' } }),
          K(5230, '−', 1478, { hint: 'Leen 10 van links als het bovenste cijfer te klein is.', explain: '5230 − 1478 = 3752. Check met de omgekeerde som: 3752 + 1478 = 5230.', fouten: { 4248: 'Bijna! Je draaide de cijfers om bij 0 − 8. Leen 10.', 3852: 'Kijk nog eens: check met de omgekeerde som: 3852 + 1478 is niet 5230.' } }),
          N('Groep 5 haalde € 1865 op bij de sponsorloop en groep 6 € 2347. Hoeveel samen?', 4212, { prefix: '€', hint: 'Cijferen: begin rechts, onthoud de 1.', explain: '5 + 7 = 12, 6 + 4 + 1 = 11, 8 + 3 + 1 = 12, 1 + 2 + 1 = 4. Antwoord € 4212.', fouten: { 3112: 'Bijna! Je vergat te onthouden.', 4112: 'Kijk nog eens: 8 + 3 + 1 = 12, schrijf 2 en onthoud 1.' } })
        ],
        extra: {
          film: [
            html('Eerst klein: 47 + 26. Eenheden eerst: 7 + 6 = 13.', '<pre>  47\n+ 26\n   3</pre>onthoud 1'),
            html('Tientallen: 7. Antwoord 73. Check met de omgekeerde som: 73 − 26.', '<pre>  47\n+ 26\n  73</pre>')
          ],
          q: [G(PM, 'easy'), G(PM, 'easy'), K(36, '+', 27)]
        },
        zelf: [G(PM, 'medium'), G(PM, 'medium'), G(PM, 'medium'), K(7013, '−', 4258, { hint: 'Leen 10 van links. Check met de omgekeerde som: plus 4258.', explain: '7013 − 4258 = 2755. Check met de omgekeerde som: 2755 + 4258 = 7013.' }), G(PM, 'hard'), G(PM, 'hard')],
        pip: { vraag: 'Wat doe je bij 8 + 9 = 17 in de eenhedenkolom?', opties: ['Schrijf 7, onthoud 1', 'Schrijf 17 op', 'Schrijf 1, onthoud 7'], goed: 0 },
        trucs: ['G30', 'G21', 'G16'], verbinding: 'schatten-controleren' },

      { id: 'plusmin-8', titel: 'Kassabon en wisselgeld', doel: 'Ik reken met prijzen en wisselgeld.',
        warm: [G(PM, 'easy'), K(100, '−', 80)],
        film: [
          sc('Op de markt koop je mango’s voor € 13,45. Je betaalt met € 20.', 'brug', br(13, 21, 1, [13, 14, 20], [{ v: 13.45, label: '13,45', c: 'a' }, { v: 20, label: '20', c: 'b' }])),
          sc('Tel op vanaf de prijs. Spring eerst naar 13,50: +0,05.', 'brug', br(13, 21, 1, [13, 14, 20], [{ v: 13.45, label: '13,45', c: 'a' }, { v: 20, label: '20', c: 'b' }], [{ from: 13.45, to: 13.5, label: '+0,05' }])),
          sc('Dan +0,50 naar 14. Dan +6 naar 20. Reken slim.', 'brug', br(13, 21, 1, [13, 14, 20], [{ v: 13.45, label: '13,45', c: 'a' }, { v: 20, label: '20', c: 'ok' }], [{ from: 13.45, to: 13.5, label: '+0,05' }, { from: 13.5, to: 14, label: '+0,50' }, { from: 14, to: 20, label: '+6' }])),
          sc('Je krijgt 5 cent, 50 cent, 1 euro en 5 euro. Samen € 6,55.', 'geld', { centen: [5, 50, 100, 500] }),
          sc('Schat het antwoord: ongeveer 7. Check met de omgekeerde som: 13,45 + 6,55.', 'geld', { centen: [5, 50, 100, 500] }),
          html('Een kassabon tel je op: eerst de hele euro’s, dan de centen.', 'brood 2,50<br>melk 1,20<br>appels 0,80<br><b>totaal 4,50</b>', J('Hoeveel is 1,20 + 0,80?', ['2,00', '1,90', '2,10'], 0))
        ],
        samen: [
          { stap: 'Schat het antwoord', q: C('Een boek kost € 8,95. Je betaalt € 10. Het wisselgeld is ongeveer…', ['€ 1', '€ 2', '€ 0,50'], 0, { hint: 'Schat het antwoord: 9 tot 10 is 1.', explain: '€ 8,95 is bijna € 9, dus ongeveer € 1. (Echt: € 1,05.)', fouten: { '€ 2': 'Bijna! 10 − 9 = 1, niet 2.' } }) },
          { stap: 'Reken slim: spring, vul aan, compenseer', q: N('Een ijsje kost € 2,35. Je betaalt € 5. Hoeveel wisselgeld krijg je?', 2.65, { prefix: '€', hint: 'Reken slim, spring: 2,35 → 2,40 → 3 → 5.', explain: '0,05 + 0,60 + 2 = € 2,65. Check met de omgekeerde som: 2,35 + 2,65 = 5.', fouten: { '3,65': 'Bijna! Je trok € 1,35 af. Spring: 2,35 → 2,40 → 3 → 5.', '2,75': 'Kijk nog eens: van 2,35 naar 2,40 is 0,05.' } }) },
          { stap: 'Check met de omgekeerde som', q: N('Op de bon staat € 3,45 + € 2,80 + € 1,25. Hoeveel is het totaal?', 7.5, { prefix: '€', hint: 'Tel eerst 3,45 + 2,80 = 6,25. Dan nog 1,25.', explain: '6,25 + 1,25 = € 7,50. Check met de omgekeerde som: 7,50 − 1,25 = 6,25.', fouten: { '7,40': 'Bijna! 6,25 + 1,25 is 7,50.', '6,50': 'Kijk nog eens: je vergat de € 1,25 bij te tellen.' } }) }
        ],
        check: [
          N('Een broodje kost € 4,80. Je betaalt € 10. Hoeveel wisselgeld krijg je?', 5.2, { prefix: '€', hint: 'Reken slim, spring: 4,80 → 5 → 10.', explain: '0,20 + 5 = € 5,20. Check met de omgekeerde som: 4,80 + 5,20 = 10.', fouten: { '6,20': 'Bijna! 4,80 is bijna 5: 0,20 + 5 = 5,20.', '5,80': 'Kijk nog eens: van 4,80 naar 5 is 0,20.' } }),
          N('Twee T-shirts kosten € 12,50 en € 7,95. Hoeveel samen?', 20.45, { prefix: '€', hint: 'Compenseren: 7,95 is 8 min 0,05.', explain: '12,50 + 8 = 20,50, dan 0,05 eraf: € 20,45.', fouten: { '20,55': 'Bijna! Je telde 0,05 te veel bij. Haal ze eraf, niet erbij.', '19,45': 'Kijk nog eens: 12,50 + 8 = 20,50.' } }),
          N('Je koopt voor € 37 en betaalt met € 50. Hoeveel wisselgeld krijg je?', 13, { prefix: '€', hint: 'Reken slim, spring: 37 → 40 → 50.', explain: '3 + 10 = € 13. Check met de omgekeerde som: 37 + 13 = 50.', fouten: { 17: 'Bijna! Van 37 naar 40 is 3, niet 7.', 23: 'Kijk nog eens: van 40 naar 50 is 10.' } })
        ],
        extra: {
          film: [
            sc('Het brood kost 3 euro. Je betaalt met 5 euro.', 'geld', { centen: [500] }),
            sc('Aanvullen van 3 naar 5: je krijgt 2 euro terug.', 'brug', br(0, 6, 1, [0, 3, 5], [{ v: 3, label: '3', c: 'a' }, { v: 5, label: '5', c: 'ok' }], [{ from: 3, to: 5, label: '+2' }]))
          ],
          q: [G(PM, 'easy'), G(PM, 'easy'), N('Een appel kost € 2. Je betaalt € 5. Hoeveel wisselgeld?', 3, { prefix: '€', hint: 'Reken slim, spring: 2 → 5.', explain: '5 − 2 = € 3.' })]
        },
        zelf: [G(PM, 'medium'), N('Een pannenkoek kost € 3,60. Je betaalt € 5. Hoeveel wisselgeld?', 1.4, { prefix: '€', hint: 'Reken slim, spring: 3,60 → 4 → 5.', explain: '0,40 + 1 = € 1,40.' }), G(PM, 'medium'), N('Brood kost € 2,75 en kaas € 4,25. Hoeveel samen?', 7, { prefix: '€', hint: '0,75 + 0,25 = 1. Dan 2 + 4.', explain: '2,75 + 4,25 = € 7,00.' }), G(PM, 'medium'), G(PM, 'hard')],
        pip: { vraag: 'Hoe reken je wisselgeld uit?', opties: ['Tel op vanaf de prijs', 'Tel de prijs en het bedrag bij elkaar op', 'Vermenigvuldig de prijs'], goed: 0 },
        trucs: ['M18', 'G29', 'G22'], verbinding: 'wisselgeld-aanvullen' }
    ],
    proef: { n: 10, gen: ['rekenen/plusmin'], mix: ['rekenen/geld', 'rekenen/verhaal'], items: [
      K(4500, '+', 300, { hint: 'Kleine som: 45 + 3.', explain: '45 + 3 = 48, dus 4500 + 300 = 4800.' }),
      K(100, '−', 63, { hint: 'Reken slim, spring: 63 → 70 → 100.', explain: '7 + 30 = 37.' }),
      K(487, '+', 298, { hint: 'Compenseren: 298 is 300 min 2.', explain: '487 + 300 = 787, dan 2 eraf: 785.' }),
      K(4001, '−', 3994, { hint: 'Dicht bij elkaar: tel het stukje ertussen.', explain: '6 + 1 = 7.' }),
      N('Sam heeft 346 stickers en krijgt er 125 bij. Hoeveel heeft hij nu?', 471, { unit: 'stickers', hint: 'Reken slim, spring: +100, +20, +5.', explain: '346 + 125 = 471.' }),
      N('Een shirt kost € 27,50. Je betaalt € 50. Hoeveel wisselgeld?', 22.5, { prefix: '€', hint: 'Reken slim, spring: 27,50 → 30 → 50.', explain: '2,50 + 20 = € 22,50.' }),
      K(3468, '+', 2975, { hint: 'Cijferen: begin rechts en onthoud de 1.', explain: '3468 + 2975 = 6443.' }),
      N('Op zaterdag zijn 1204 mango’s verkocht en op vrijdag 1196. Hoeveel meer op zaterdag?', 8, { unit: 'mango’s', hint: 'Tel het stukje tussen 1196 en 1204.', explain: '4 + 4 = 8.' })
    ] }
  }));

  // ===================================================== GROTE GETALLEN
  const GR = 'rekenen/groot';
  HINT = 'Lees in groepjes van drie en zoek de plaats van het cijfer.';
  DOT = true;
  registerLes('rekenen/groot', FADE({
    aanpak: {
      naam: 'De Plaats-aanpak',
      ezel: 'Groepjes – Plaats – Links – Rechts – Schat',   // eigen ezelsbrug
      stappen: ['Lees in groepjes van drie', 'Zoek de plaats van het cijfer', 'Vergelijk van links naar rechts', 'Rond af: kijk naar rechts', 'Check met schatten'],
      voorbeeld: { som: '40.305', regels: ['Lees in groepjes van drie: 40 | 305', 'Zoek de plaats van het cijfer: de 3 = 300', 'Vergelijk van links naar rechts: 40.305 < 40.350', 'Rond af: kijk naar rechts: de 0 → 40.000', 'Check met schatten: ongeveer 40 duizend ✓'] }
    },
    lessen: [
      { id: 'groot-1', titel: 'Plaatswaarde tot 100.000', doel: 'Ik lees en schrijf getallen tot 100.000.',
        warm: [G(GR, 'easy'), N('Hoeveel is de 5 waard in 1.250?', 50, { hint: 'De 5 staat op de tientallen.', explain: 'De 5 staat op de tientallen: 50.' })],
        film: [
          sc('Het stadion heeft 48.305 plaatsen. Lees in groepjes van drie.', 'plaats', { getal: '48305', uit: false }),
          sc('Zoek de plaats van het cijfer: de 8 staat op de duizendtallen.', 'plaats', { getal: '48305', uit: true }),
          sc('Elke plek is tien keer zo groot als de plek rechts ervan.', 'plaats', { getal: '48305', uit: true }, J('Hoeveel is de 3 waard in 48.305?', ['300', '3', '3.000'], 0)),
          html('Schrijf het als som: 40.000 + 8.000 + 300 + 5.', '48.305 = 40.000 + 8.000 + 300 + <s>0</s> + 5<br><small>De 0 op de tientallen laat zien: hier staat niets.</small>'),
          html('Check met schatten: 48.305 is ongeveer 48 duizend.', '48.305 ≈ 48.000')
        ],
        samen: [
          { stap: 'Lees in groepjes van drie', q: N('In 40.305: welk cijfer staat op de honderdtallen?', 3, { hint: 'Lees in groepjes van drie: 40 | 305. Honderdtallen is het eerste cijfer van 305.', explain: '40.305: de 3 staat op de honderdtallen.', fouten: { 0: 'Bijna! De 0 staat op de tientallen. De honderdtallen is het cijfer ervoor.', 4: 'Kijk nog eens: de 4 staat op de tienduizendtallen.' } }) },
          { stap: 'Zoek de plaats van het cijfer', q: N('Hoeveel is de 7 waard in 27.540?', 7000, { hint: 'Zoek de plaats van het cijfer: 27 | 540. De 7 is het laatste cijfer van 27.', explain: 'De 7 staat op de duizendtallen: 7.000.', fouten: { 700: 'Bijna! De 7 staat op de duizendtallen, niet op de honderdtallen.', 70000: 'Kijk nog eens: 70.000 zou het cijfer 7 vóór de 2 zijn.' } }) },
          { stap: 'Check met schatten', q: C('Welk getal is 30.000 + 4.000 + 50 + 6?', ['34.056', '30.456', '34.506'], 0, { hint: 'Zet elk cijfer op zijn plek. Op de honderdtallen staat een 0.', explain: '30.000 + 4.000 = 34.000, + 50 + 6 = 34.056.', fouten: { '30.456': 'Bijna! De 4 hoort bij 4.000, de duizendtallen.', '34.506': 'Kijk nog eens: 50 is 5 tientallen, niet 5 honderdtallen.' } }) }
        ],
        check: [
          N('60.000 + 300 + 20 + 5 =', 60325, { hint: 'Zoek de plaats van het cijfer: op de duizendtallen staat een 0.', explain: '60.000 + 300 + 20 + 5 = 60.325.', fouten: { 6325: 'Bijna! Je vergat de 0 op de duizendtallen. Het is 60.325.', 60352: 'Kijk nog eens: 20 is tientallen, 5 eenheden.' } }),
          N('In het stadion passen 48.305 mensen. Welk cijfer staat op de tientallen?', 0, { hint: 'Lees in groepjes van drie: 48 | 305. De tientallen is het middelste cijfer van 305.', explain: 'Op de tientallen staat de 0.', fouten: { 3: 'Bijna! De 3 staat op de honderdtallen.', 5: 'Kijk nog eens: de 5 staat op de eenheden.' } }),
          C('Hoe schrijf je “zesendertigduizend vierhonderdvijf”?', ['36.405', '36.450', '360.405'], 0, { hint: 'Lees in groepjes van drie: 36 duizend en 405.', explain: '36.000 + 405 = 36.405.', fouten: { '36.450': 'Bijna! Vierhonderdvijf is 405, niet 450.', '360.405': 'Kijk nog eens: zesendertig duizend is 36.000.' } })
        ],
        extra: {
          film: [
            sc('Eerst klein: 345. De 3 staat op de honderdtallen.', 'plaats', { getal: '345', uit: true }),
            sc('Met duizendtallen erbij: 2.345. De 2 is 2.000.', 'plaats', { getal: '2.345', uit: true })
          ],
          q: [G(GR, 'easy'), G(GR, 'easy'), N('In 345: welk cijfer staat op de tientallen?', 4, { hint: 'Lees in groepjes van drie: 3 | 4 | 5.', explain: 'De 4 staat op de tientallen.' })]
        },
        zelf: [G(GR, 'easy'), G(GR, 'easy'), G(GR, 'medium'), N('50.000 + 6.000 + 70 + 8 =', 56078, { hint: 'Op de honderdtallen staat een 0.', explain: '50.000 + 6.000 = 56.000, + 70 + 8 = 56.078.' }), G(GR, 'medium'), G(GR, 'medium')],
        pip: { vraag: 'Hoeveel is de 3 waard in 48.305?', opties: ['300', '3', '3.000'], goed: 0 },
        trucs: ['G24'] },

      { id: 'groot-2', titel: 'Springen met tienen, honderden en duizenden', doel: 'Ik spring met 10, 100 en 1.000.',
        warm: [G(GR, 'easy'), K(4870, '+', 100)],
        film: [
          sc('Bij +100 verandert alleen het honderdtal. 4.870 + 100 = 4.970.', 'brug', br(4800, 5200, 100, [4800, 4900, 5000, 5100, 5200], [{ v: 4870, label: '4.870', c: 'a' }, { v: 4970, label: '4.970', c: 'ok' }], [{ from: 4870, to: 4970, label: '+100' }])),
          sc('Nog een keer +100: 5.070. De rest blijft staan.', 'brug', br(4800, 5200, 100, [4800, 4900, 5000, 5100, 5200], [{ v: 4970, label: '4.970', c: 'a' }, { v: 5070, label: '5.070', c: 'ok' }], [{ from: 4970, to: 5070, label: '+100' }])),
          sc('Let op bij de 9! 9.950 + 100 = 10.050. Het getal wordt langer.', 'brug', br(9900, 10100, 50, [9900, 10000, 10100], [{ v: 9950, label: '9.950', c: 'a' }, { v: 10050, label: '10.050', c: 'ok' }], [{ from: 9950, to: 10050, label: '+100' }]),
            J('Wat is 9.950 + 100?', ['10.050', '9.060', '10.950'], 0)),
          sc('Springen met 1.000 kan ook: 35.800 + 10.000 = 45.800.', 'brug', br(30000, 50000, 5000, [30000, 40000, 50000], [{ v: 35800, label: '35.800', c: 'a' }, { v: 45800, label: '45.800', c: 'ok' }], [{ from: 35800, to: 45800, label: '+10.000' }]))
        ],
        samen: [
          { stap: 'Lees in groepjes van drie', q: N('Wat is 100 meer dan 4.870?', 4970, { hint: 'Alleen het honderdtal verandert.', explain: '4.870 + 100 = 4.970.', fouten: { 4880: 'Bijna! Dat is +10. Bij +100 verandert het honderdtal.', 5870: 'Kijk nog eens: dat is +1.000.' } }) },
          { stap: 'Zoek de plaats van het cijfer', q: N('Wat is 10.000 meer dan 35.800?', 45800, { hint: 'Zoek de plaats van het cijfer: de tienduizendtallen is de 3.', explain: '35.800 + 10.000 = 45.800.', fouten: { 36800: 'Bijna! Dat is +1.000. Bij +10.000 verandert de 3 in een 4.', 35900: 'Kijk nog eens: +10.000 is een grote stap.' } }) },
          { stap: 'Check met schatten', q: N('Wat is 1.000 minder dan 20.300?', 19300, { hint: 'Over de nul heen: 20.300 − 1.000 = 19.300. Check met schatten: ongeveer 20 duizend min 1 duizend.', explain: '20.300 − 1.000 = 19.300.', fouten: { 20200: 'Bijna! Dat is −100. Bij −1.000 verandert het duizendtal.', 10300: 'Kijk nog eens: dat is −10.000.' } }) }
        ],
        check: [
          N('Wat is 100 minder dan 5.050?', 4950, { hint: 'Over de nul heen: 5.050 − 100 = 4.950.', explain: '5.050 − 100 = 4.950.', fouten: { 4050: 'Bijna! Dat is −1.000.', 5040: 'Kijk nog eens: −10 is te klein. Je moet 100 eraf.' } }),
          N('Wat is 1.000 meer dan 49.500?', 50500, { hint: 'De 9 wordt 10: het getal wordt een stap groter.', explain: '49.500 + 1.000 = 50.500.', fouten: { 59500: 'Bijna! De 9 wordt een 0 en de 4 een 5.', 49600: 'Kijk nog eens: dat is +100.' } }),
          N('Op de teller van de brug staan 9.990 auto’s. Er rijden er nog 20 voorbij. Wat staat er dan?', 10010, { hint: 'Spring eerst naar 10.000. Dan nog 10.', explain: '9.990 + 20 = 10.010.', fouten: { 9110: 'Bijna! Het getal wordt langer: 10.010.', 10200: 'Kijk nog eens: 20 is twee tientallen.' } })
        ],
        extra: {
          film: [
            sc('Eerst +10: 340 + 10 = 350. Alleen het tiental verandert.', 'brug', br(300, 400, 10, [300, 350, 400], [{ v: 340, label: '340', c: 'a' }, { v: 350, label: '350', c: 'ok' }], [{ from: 340, to: 350, label: '+10' }])),
            sc('Nu +100: 340 + 100 = 440. Alleen het honderdtal verandert.', 'brug', br(300, 500, 100, [300, 400, 500], [{ v: 340, label: '340', c: 'a' }, { v: 440, label: '440', c: 'ok' }], [{ from: 340, to: 440, label: '+100' }]))
          ],
          q: [G(GR, 'easy'), G(GR, 'easy'), K(340, '+', 100)]
        },
        zelf: [G(GR, 'easy'), G(GR, 'medium'), K(7650, '+', 1000), G(GR, 'medium'), K(30000, '−', 1), G(GR, 'medium')],
        pip: { vraag: 'Wat verandert er bij 4.870 + 100?', opties: ['Het honderdtal: 4.970', 'Het tiental: 4.880', 'Alle cijfers'], goed: 0 },
        trucs: ['G25', 'G24'] },

      { id: 'groot-3', titel: 'Vergelijken en ordenen', doel: 'Ik vergelijk en orden grote getallen.',
        warm: [G(GR, 'easy'), C('Welk getal is groter?', ['4.500', '4.050'], 0, { hint: 'Van links naar rechts.', explain: '4.500 > 4.050.' })],
        film: [
          sc('Welk getal is groter: 4.809 of 4.890? Vergelijk van links naar rechts.', 'brug', br(4800, 4900, 10, [4800, 4850, 4900], [{ v: 4809, label: '4.809', c: 'a' }, { v: 4890, label: '4.890', c: 'b' }])),
          html('Stop bij het eerste verschil: 0 is kleiner dan 9.', '4 8 <b>0</b> 9<br>4 8 <b>9</b> 0<br><b>4.809 &lt; 4.890</b>', J('Welk getal is groter: 4.809 of 4.890?', ['4.890', '4.809'], 0)),
          sc('Meer cijfers betekent groter. 9.999 is kleiner dan 10.000.', 'brug', br(9900, 10100, 50, [9900, 10000, 10100], [{ v: 9999, label: '9.999', c: 'a' }, { v: 10000, label: '10.000', c: 'b' }])),
          sc('Het midden van 240 en 380? De afstand is 140. De helft is 70.', 'brug', br(200, 400, 20, [200, 240, 310, 380, 400], [{ v: 240, label: '240', c: 'a' }, { v: 380, label: '380', c: 'b' }, { v: 310, label: '310', c: 'ok' }], [{ from: 240, to: 310, label: '+70' }]))
        ],
        samen: [
          { stap: 'Vergelijk van links naar rechts', q: C('Welk getal is het grootst?', ['48.090', '48.900', '48.009'], 1, { hint: 'Vergelijk van links naar rechts. 48 is gelijk; kijk dan naar de honderdtallen.', explain: '48.900 heeft 9 honderdtallen. De rest heeft 0.', fouten: { '48.090': 'Bijna! Hier staat 0 op de honderdtallen, bij 48.900 staat een 9.', '48.009': 'Kijk nog eens: ook hier 0 honderdtallen.' } }) },
          { stap: 'Vergelijk van links naar rechts', q: C('Welk teken hoort tussen 35.670 en 35.760?', ['<', '>', '='], 0, { hint: 'Eerste verschil: de honderdtallen. 6 tegen 7.', explain: '6 honderdtallen is minder dan 7 honderdtallen: 35.670 < 35.760.', fouten: { '>': 'Bijna! 6 is kleiner dan 7, dus het eerste getal is kleiner.' } }) },
          { stap: 'Check met schatten', q: N('Welk getal ligt precies in het midden van 240 en 380?', 310, { hint: 'Het verschil is 140. De helft is 70. Tel 70 bij 240.', explain: '380 − 240 = 140; 140 : 2 = 70; 240 + 70 = 310. Check met schatten: tussen 240 en 380 ✓.', fouten: { 140: 'Bijna! Dat is het verschil. Neem de helft en tel op bij 240.', 70: 'Kijk nog eens: 70 is de halve afstand. Tel die bij 240.' } }) }
        ],
        check: [
          C('Welk getal is het kleinst?', ['6.499', '6.500', '6.490'], 2, { hint: 'Vergelijk van links naar rechts: 6 en 4 zijn gelijk, dan tientallen.', explain: '6.490 is kleiner dan 6.499 en 6.500.', fouten: { '6.499': 'Bijna! 6.490 is nog kleiner: 9 tientallen tegen 9 en 9 eenheden.' } }),
          N('Welk getal ligt in het midden van 4.000 en 4.600?', 4300, { hint: 'Het verschil is 600; de helft is 300.', explain: '4.000 + 300 = 4.300.', fouten: { 300: 'Bijna! Dat is de halve afstand. Tel die bij 4.000.', 4600: 'Kijk nog eens: dat is het eindpunt.' } }),
          C('Welke rij gaat van klein naar groot?', ['9.990 – 10.000 – 10.010', '10.010 – 9.990 – 10.000', '10.000 – 9.990 – 10.010'], 0, { hint: 'Zet ze op de getallenlijn. 9.990 ligt links van 10.000.', explain: '9.990 < 10.000 < 10.010.' })
        ],
        extra: {
          film: [
            sc('Welk getal is groter: 45 of 54? Kijk eerst naar de tientallen.', 'brug', br(40, 60, 5, [40, 45, 50, 54, 60], [{ v: 45, label: '45', c: 'a' }, { v: 54, label: '54', c: 'b' }])),
            sc('4 tientallen is minder dan 5 tientallen: 45 < 54.', 'brug', br(40, 60, 5, [40, 45, 50, 54, 60], [{ v: 45, label: '45', c: 'a' }, { v: 54, label: '54', c: 'ok' }], [{ from: 45, to: 54, label: '+9' }]))
          ],
          q: [G(GR, 'easy'), G(GR, 'easy'), C('Welk getal is groter?', ['73', '37'], 0, { hint: 'Kijk eerst naar de tientallen.', explain: '73 heeft 7 tientallen, 37 maar 3.' })]
        },
        zelf: [G(GR, 'medium'), G(GR, 'medium'), C('Welk getal is het grootst?', ['100.000', '99.999', '90.000'], 0, { hint: 'Meer cijfers is groter.', explain: '100.000 heeft zes cijfers.' }), G(GR, 'hard'), G(GR, 'hard'), G(GR, 'medium')],
        pip: { vraag: 'Hoe vergelijk je 4.809 en 4.890?', opties: ['Van links naar rechts, stop bij het eerste verschil', 'Van rechts naar links', 'Alleen naar de laatste cijfers kijken'], goed: 0 },
        trucs: ['G27', 'G26'] },

      { id: 'groot-4', titel: 'Afronden', doel: 'Ik rond getallen af op tientallen, honderden, duizenden.',
        warm: [G(GR, 'easy'), N('Wat is het dichtstbij: 70 of 80, voor 78?', 80, { hint: '78 is 2 van 80.', explain: '78 ligt dichter bij 80.' })],
        film: [
          sc('Een school heeft 3.472 boeken. Rond af op honderdtallen.', 'brug', br(3400, 3600, 10, [3400, 3500, 3600], [{ v: 3472, label: '3.472', c: 'a' }])),
          sc('Welk rond getal ligt het dichtstbij: 3.400 of 3.500?', 'brug', br(3400, 3600, 10, [3400, 3500, 3600], [{ v: 3472, label: '3.472', c: 'a' }, { v: 3400, label: '3.400', c: 'b' }, { v: 3500, label: '3.500', c: 'b' }]),
            J('Welk ronde getal ligt het dichtstbij 3.472?', ['3.500', '3.400'], 0)),
          sc('Rond af: kijk naar rechts. De 7 is 5 of meer: omhoog. 3.500.', 'brug', br(3400, 3600, 10, [3400, 3500, 3600], [{ v: 3472, label: '3.472', c: 'a' }, { v: 3500, label: '3.500', c: 'ok' }], [{ from: 3472, to: 3500, label: 'omhoog' }])),
          sc('Op duizendtallen: kijk naar de 4. Dat is minder dan 5: omlaag. 3.000.', 'brug', br(3000, 4000, 100, [3000, 3500, 4000], [{ v: 3472, label: '3.472', c: 'a' }, { v: 3000, label: '3.000', c: 'ok' }], [{ from: 3472, to: 3000, label: 'omlaag' }])),
          sc('Precies in het midden? Altijd omhoog. 2.350 wordt 2.400.', 'brug', br(2300, 2400, 10, [2300, 2350, 2400], [{ v: 2350, label: '2.350', c: 'a' }, { v: 2400, label: '2.400', c: 'ok' }], [{ from: 2350, to: 2400, label: 'omhoog' }]))
        ],
        samen: [
          { stap: 'Zoek de plaats van het cijfer', q: N('Rond 4.628 af op honderdtallen.', 4600, { hint: 'Zoek de plaats van het cijfer: honderdtallen is de 6. Rond af: kijk naar rechts, de 2.', explain: 'De 2 is kleiner dan 5: omlaag. 4.628 ≈ 4.600.', fouten: { 4700: 'Bijna! De 2 is kleiner dan 5, dus omlaag.', 5000: 'Kijk nog eens: afronden op honderdtallen, niet op duizendtallen.' } }) },
          { stap: 'Rond af: kijk naar rechts', q: N('Rond 7.850 af op duizendtallen.', 8000, { hint: 'Rond af: kijk naar rechts. Rechts van de duizendtallen staat de 8.', explain: '8 is 5 of meer: omhoog. 7.850 ≈ 8.000.', fouten: { 7000: 'Bijna! De 8 is groter dan 5, dus omhoog.', 7900: 'Kijk nog eens: op duizendtallen eindigt het getal op 000.' } }) },
          { stap: 'Check met schatten', q: N('Rond 35.450 af op honderdtallen.', 35500, { hint: 'Precies in het midden gaat altijd omhoog.', explain: '50 is precies het midden: omhoog. 35.450 ≈ 35.500. Check met schatten: dichtbij 35.450 ✓.', fouten: { 35400: 'Bijna! Precies in het midden gaat het omhoog.', 35000: 'Kijk nog eens: afronden op honderdtallen.' } }) }
        ],
        check: [
          N('Rond 6.499 af op honderdtallen.', 6500, { hint: 'Rond af: kijk naar rechts. Rechts van de honderdtallen staat de 9.', explain: '9 is 5 of meer: omhoog. 6.499 ≈ 6.500.', fouten: { 6400: 'Bijna! De 9 is groter dan 5, dus omhoog.' } }),
          N('Rond 12.340 af op duizendtallen.', 12000, { hint: 'Rond af: kijk naar rechts. Rechts van de duizendtallen staat de 3.', explain: '3 is kleiner dan 5: omlaag. 12.340 ≈ 12.000.', fouten: { 13000: 'Bijna! De 3 is kleiner dan 5, dus omlaag.' } }),
          N('Het stadion heeft 48.305 plaatsen. Rond af op duizendtallen.', 48000, { hint: 'Rond af: kijk naar rechts. Rechts van de duizendtallen staat de 3.', explain: '3 is kleiner dan 5: omlaag. 48.305 ≈ 48.000.', fouten: { 49000: 'Bijna! De 3 is kleiner dan 5, dus omlaag.', 48300: 'Kijk nog eens: afronden op duizendtallen.' } })
        ],
        extra: {
          film: [
            sc('Rond 47 af op tientallen. Is het dichter bij 40 of 50?', 'brug', br(40, 50, 1, [40, 45, 50], [{ v: 47, label: '47', c: 'a' }, { v: 40, label: '40', c: 'b' }, { v: 50, label: '50', c: 'b' }])),
            sc('De 7 is 5 of meer: omhoog. 47 wordt 50.', 'brug', br(40, 50, 1, [40, 45, 50], [{ v: 47, label: '47', c: 'a' }, { v: 50, label: '50', c: 'ok' }], [{ from: 47, to: 50, label: 'omhoog' }]))
          ],
          q: [G(GR, 'easy'), G(GR, 'easy'), N('Rond 63 af op tientallen.', 60, { hint: 'Rond af: kijk naar rechts. De 3.', explain: '3 is kleiner dan 5: 60.' })]
        },
        zelf: [G(GR, 'medium'), G(GR, 'medium'), N('Rond 2.350 af op honderdtallen.', 2400, { hint: 'Precies in het midden: omhoog.', explain: '2.350 ≈ 2.400.' }), G(GR, 'hard'), G(GR, 'medium'), G(GR, 'hard')],
        pip: { vraag: 'Wat doe je met 2.350 als je afrondt op honderdtallen?', opties: ['Omhoog: 2.400', 'Omlaag: 2.300', 'Dat mag je kiezen'], goed: 0 },
        trucs: ['G14', 'G15'] },

      { id: 'groot-5', titel: 'Schatten met afronden', doel: 'Ik schat een som met afgeronde getallen.',
        warm: [G(GR, 'easy'), N('Rond 48 af op tientallen.', 50, { hint: 'Rond af: kijk naar rechts.', explain: '8 is 5 of meer: 50.' })],
        film: [
          html('De bus reed 71.399 km en daarna 19.391 km. Schat het totaal.', '71.399 + 19.391 ≈ ?'),
          html('Rond af op tienduizendtallen: 70.000 en 20.000.', '71.399 ≈ 70.000<br>19.391 ≈ 20.000'),
          html('Check met schatten: 70.000 + 20.000 = 90.000 km.', '70.000 + 20.000 = <b>90.000</b>'),
          html('Bij keer: 99 × 61 is bijna 100 × 61.', '99 × 61 ≈ 100 × 61 = 6.100<br>Echt: 6.039 (iets minder)', J('Je rondt 99 omhoog af naar 100. Is het echte antwoord groter of kleiner dan 6.100?', ['kleiner', 'groter'], 0)),
          html('“Ongeveer” betekent: schatten mag. Je hoeft niet precies te rekenen.', 'Zie je <b>ongeveer</b>? Rond af en reken.')
        ],
        samen: [
          { stap: 'Rond af: kijk naar rechts', q: C('Schat: 4.980 + 3.020 is ongeveer…', ['8.000', '7.000', '9.000'], 0, { hint: 'Rond af: kijk naar rechts. 4.980 ≈ 5.000 en 3.020 ≈ 3.000.', explain: '5.000 + 3.000 = 8.000.', fouten: { 7000: 'Bijna! 5.000 + 3.000 is 8.000.', 9000: 'Kijk nog eens: 3.020 is bijna 3.000.' } }) },
          { stap: 'Check met schatten', q: N('Een bus rijdt 4.870 km op maandag en 3.120 km op dinsdag. Ongeveer hoeveel km samen? Rond af op duizendtallen.', 8000, { hint: '4.870 ≈ 5.000 en 3.120 ≈ 3.000.', explain: '5.000 + 3.000 = 8.000 km.', fouten: { 7000: 'Bijna! 4.870 rond je omhoog af naar 5.000.', 80000: 'Kijk nog eens naar de nullen: 8 duizend is 8.000.' } }) },
          { stap: 'Check met schatten', q: C('Schat: 99 × 61. De uitkomst is…', ['iets minder dan 6.100', 'iets meer dan 6.100', 'precies 6.100'], 0, { hint: '99 is net minder dan 100.', explain: '100 × 61 = 6.100, en 99 is net minder, dus iets minder.', fouten: { 'iets meer dan 6.100': 'Bijna! 99 is kleiner dan 100, dus de uitkomst is kleiner.' } }) }
        ],
        check: [
          N('1.995 + 3.010 is ongeveer… (op duizendtallen)', 5000, { hint: 'Rond af: 1.995 ≈ 2.000 en 3.010 ≈ 3.000.', explain: '2.000 + 3.000 = 5.000.', fouten: { 4000: 'Bijna! 1.995 is bijna 2.000.' } }),
          N('Er passen 48.305 mensen in het stadion. Er zijn 21.980 kaartjes verkocht. Ongeveer hoeveel plaatsen zijn nog leeg? (op duizendtallen)', 26000, { hint: '48.305 ≈ 48.000 en 21.980 ≈ 22.000. Dan min.', explain: '48.000 − 22.000 = 26.000.', fouten: { 70000: 'Bijna! Je telde op, maar je zoekt wat er nog leeg is: min.', 27000: 'Kijk nog eens: 21.980 is bijna 22.000.' } }),
          C('Wat is een goede schatting voor 4.012 − 1.989?', ['2.000', '3.000', '1.000'], 0, { hint: 'Rond af: 4.000 − 2.000.', explain: '4.000 − 2.000 = 2.000. (Echt: 2.023.)', fouten: { 3000: 'Bijna! 1.989 is bijna 2.000, dus 4.000 − 2.000.' } })
        ],
        extra: {
          film: [
            html('Schat 19 + 31. Rond af: 20 + 30.', '19 + 31 ≈ 20 + 30 = 50'),
            html('Check met schatten: echt 50. Dicht bij elkaar!', '19 + 31 = 50 ✓')
          ],
          q: [G(GR, 'easy'), G(GR, 'easy'), N('Schat 19 + 31 op tientallen.', 50, { hint: 'Rond af: 20 + 30.', explain: '20 + 30 = 50.' })]
        },
        zelf: [G(GR, 'medium'), G(GR, 'hard'), N('Schat 398 + 503 (op honderdtallen).', 900, { hint: 'Rond af: 400 + 500.', explain: '400 + 500 = 900.' }), G(GR, 'hard'), G(GR, 'medium'), G(GR, 'hard')],
        pip: { vraag: 'Wat is een goede schatting voor 398 + 503?', opties: ['400 + 500 = 900', '300 + 400 = 700', '4.000 + 5.000'], goed: 0 },
        trucs: ['G16', 'G17', 'G18', 'X03'], verbinding: 'schatten-controleren' }
    ],
    proef: { n: 10, gen: ['rekenen/groot'], mix: ['rekenen/plusmin', 'rekenen/meten'], items: [
      N('In 56.078: welk cijfer staat op de duizendtallen?', 6, { hint: 'Lees in groepjes van drie: 56 | 078.', explain: '56 | 078: de 6 staat op de duizendtallen.' }),
      C('Welk getal is het grootst?', ['48.090', '48.900', '48.009'], 1, { hint: 'Vergelijk van links naar rechts.', explain: '48.900 is het grootst.' }),
      N('Wat is 1.000 meer dan 49.500?', 50500, { hint: 'De 9 wordt 10.', explain: '49.500 + 1.000 = 50.500.' }),
      N('Rond 7.850 af op duizendtallen.', 8000, { hint: 'Kijk naar rechts: de 8.', explain: '8 is 5 of meer: omhoog.' }),
      N('Rond 2.350 af op honderdtallen.', 2400, { hint: 'Precies in het midden: omhoog.', explain: '2.350 ≈ 2.400.' }),
      N('Het stadion heeft 48.305 plaatsen. Rond af op duizendtallen.', 48000, { hint: 'Kijk naar rechts: de 3.', explain: '3 is kleiner dan 5: omlaag.' }),
      C('Schat: 71.399 + 19.391 is ongeveer…', ['90.000', '900.000', '110.000'], 0, { hint: 'Rond af op tienduizendtallen.', explain: '70.000 + 20.000 = 90.000.' }),
      N('Welk getal ligt in het midden van 240 en 380?', 310, { hint: 'De helft van het verschil erbij.', explain: '140 : 2 = 70; 240 + 70 = 310.' })
    ] }
  }));

  // ===================================================== ONDER NUL
  const O0 = 'rekenen/onder0';
  const th = (val, extra) => Object.assign({ lo: -10, hi: 10, val, labels: [-10, -5, 0, 5, 10] }, extra || {});
  HINT = 'Teken de thermometer, zet de startgraad en spring omhoog of omlaag.';
  DOT = false;
  registerLes('rekenen/onder0', FADE({
    aanpak: {
      naam: 'De Thermometer-aanpak',
      ezel: 'Teken – Start – Spring – Kijk',   // eigen ezelsbrug
      stappen: ['Teken de thermometer', 'Zet de startgraad', 'Spring omhoog of omlaag', 'Check: kouder of warmer?'],
      voorbeeld: { som: '−3 + 5', regels: ['Teken de thermometer: hij loopt door onder 0', 'Zet de startgraad: −3', 'Spring omhoog of omlaag: 3 omhoog naar 0, nog 2 omhoog', 'Check: kouder of warmer? Warmer, dus hoger: 2 ✓'] }
    },
    lessen: [
      { id: 'onder0-1', titel: 'De thermometer is een rechtopstaande lijn', doel: 'Ik weet wat kouder en warmer is onder nul.',
        warm: [G(O0, 'easy'), K(7, '−', 3)],
        film: [
          sc('Een thermometer is een getallenlijn die rechtop staat.', 'thermo', th(5)),
          sc('Teken de thermometer: onder de nul loopt hij gewoon door.', 'thermo', th(0)),
          sc('In Nederland vriest het in de winter soms. Het is −3 graden.', 'thermo', th(-3)),
          sc('Hoe lager op de thermometer, hoe kouder. −7 is kouder dan −3.', 'thermo', th(-7), J('Wat is kouder: −7 of −3?', ['−7', '−3'], 0)),
          sc('Zet de startgraad en kijk: 2 is warmer dan −3, want het staat hoger.', 'thermo', th(2)),
          sc('Let op: bij min is een groter cijfer kouder. −9 is kouder dan −2.', 'thermo', th(-9), J('Wat is kouder: −9 of −2?', ['−9', '−2'], 0))
        ],
        samen: [
          { stap: 'Teken de thermometer', q: C('Wat is kouder?', ['−2 °C', '−6 °C', '0 °C'], 1, { hint: 'Teken de thermometer: wat staat het laagst?', explain: '−6 staat lager dan −2 en 0, dus het is het koudst.', fouten: { '−2 °C': 'Bijna! −6 staat lager op de thermometer, dus kouder.', '0 °C': 'Kijk nog eens: 0 staat boven −6.' } }) },
          { stap: 'Zet de startgraad', q: C('Welk getal staat het laagst op de thermometer?', ['−4', '−1', '3'], 0, { hint: 'Zet de startgraad: onder nul, lager is groter cijfer.', explain: '−4 staat het laagst.', fouten: { '−1': 'Bijna! −4 staat nog lager dan −1.', 3: 'Kijk nog eens: 3 staat boven 0.' } }) },
          { stap: 'Check: kouder of warmer?', q: C('Welke rij gaat van koudst naar warmst?', ['−8, −3, 0, 4', '0, −3, −8, 4', '4, 0, −3, −8'], 0, { hint: 'Check: kouder of warmer? Begin onderaan de thermometer.', explain: '−8 is het koudst, dan −3, dan 0, dan 4.', fouten: { '4, 0, −3, −8': 'Bijna! Dat is van warmst naar koudst.' } }) }
        ],
        check: [
          C('Wat is warmer: −5 °C of −1 °C?', ['−1 °C', '−5 °C', 'even warm'], 0, { hint: 'Teken de thermometer: −1 staat hoger.', explain: '−1 staat hoger dan −5, dus warmer.', fouten: { '−5 °C': 'Bijna! Bij min is een groter cijfer kouder, −5 is kouder.' } }),
          C('Welk getal is groter?', ['−2', '−9'], 0, { hint: 'Check: kouder of warmer? Hoger is groter.', explain: '−2 staat hoger dan −9, dus −2 is groter.', fouten: { '−9': 'Bijna! −9 is kouder en dus kleiner.' } }),
          N('Het is 0 °C en het wordt 3 graden kouder. Wat is de temperatuur?', -3, { hint: 'Zet de startgraad 0. Spring omlaag.', explain: '0 min 3 = −3.', unit: '°C', fouten: { 3: 'Bijna! Kouder is omlaag, onder nul: −3.' } })
        ],
        extra: {
          film: [
            sc('Boven nul is het eenvoudig. 5 graden is warm, 2 graden is koud.', 'thermo', th(5)),
            sc('Onder nul gaat de thermometer verder naar beneden. −2 is kouder dan 2.', 'thermo', th(-2))
          ],
          q: [G(O0, 'easy'), G(O0, 'easy'), C('Wat is kouder: 4 of −4?', ['−4', '4'], 0, { hint: 'Teken de thermometer. Onder nul is het kouder.', explain: '−4 staat onder de nul, dus kouder.' })]
        },
        zelf: [G(O0, 'easy'), C('Wat is kouder: −3 of −8?', ['−8', '−3'], 0, { hint: 'Hoe lager, hoe kouder.', explain: '−8 staat lager.' }), G(O0, 'easy'), C('Welk getal is het kleinst?', ['−7', '−2', '0', '5'], 0, { hint: 'Zoek het laagste getal.', explain: '−7 staat het laagst.' }), G(O0, 'medium'), G(O0, 'medium')],
        pip: { vraag: 'Welke is kouder: −7 of −3?', opties: ['−7', '−3', 'Even koud'], goed: 0 },
        trucs: ['G32', 'M22'], verbinding: 'onder-nul-thermometer' },

      { id: 'onder0-2', titel: 'Over nul springen', doel: 'Ik tel en trek af over nul heen.',
        warm: [G(O0, 'easy'), C('Wat is kouder: −2 of −5?', ['−5', '−2'], 0, { hint: 'Lager is kouder.', explain: '−5 staat lager.' })],
        film: [
          sc('Het is −3 graden. Het wordt 5 graden warmer.', 'thermo', th(-3)),
          sc('Zet de startgraad: −3. Spring omhoog naar 0: dat zijn 3 graden.', 'thermo', th(0)),
          sc('Nog 2 omhoog, want 3 + 2 = 5. Dan is het 2 graden.', 'thermo', th(2), J('Hoeveel moet je nog omhoog na 0?', ['2', '3', '5'], 0)),
          sc('Nu min. Het is 2 graden en het wordt 5 graden kouder.', 'thermo', th(2)),
          sc('Eerst 2 omlaag naar 0. Dan nog 3 omlaag.', 'thermo', th(0)),
          sc('Het is −3 graden. Check: kouder, dus lager. 2 − 5 = −3.', 'thermo', th(-3))
        ],
        samen: [
          { stap: 'Zet de startgraad', q: K(-3, '+', 5, { hint: 'Zet de startgraad: −3. Spring omhoog: eerst 3 naar 0, dan nog 2.', explain: '−3 + 5 = 2. Eerst 3 omhoog naar 0, dan 2.', fouten: { 8: 'Bijna! −3 is onder nul: je telt niet bij 3 op. Spring omhoog vanaf −3.', '-8': 'Kijk nog eens: warmer is omhoog, niet omlaag.' } }) },
          { stap: 'Spring omhoog of omlaag', q: K(2, '−', 5, { hint: 'Spring omhoog of omlaag: eerst 2 naar 0, dan nog 3 omlaag.', explain: '2 − 5 = −3. Eerst 2 omlaag naar 0, dan 3 onder nul.', fouten: { 3: 'Bijna! Het wordt kouder dan 0, dus het is −3.', '-7': 'Kijk nog eens: eerst 2 omlaag naar 0, dan nog 3: samen 5.' } }) },
          { stap: 'Check: kouder of warmer?', q: K(-2, '−', 4, { hint: 'Zet de startgraad: −2. 4 graden kouder: omlaag.', explain: '−2 − 4 = −6. Check: kouder, dus lager dan −2 ✓.', fouten: { 2: 'Bijna! Kouder is omlaag, dus lager dan −2.', '-2': 'Kijk nog eens: je moet 4 omlaag springen.', 6: 'Kijk nog eens: onder nul schrijf je het min-teken.' } }) }
        ],
        check: [
          K(-4, '+', 9, { hint: 'Zet de startgraad −4. Eerst 4 naar 0, dan 5.', explain: '−4 + 9 = 5.', fouten: { 13: 'Bijna! Je startte bij 4 in plaats van −4.', '-13': 'Kijk nog eens: warmer is omhoog.' } }),
          K(3, '−', 8, { hint: 'Eerst 3 omlaag naar 0, dan nog 5.', explain: '3 − 8 = −5.', fouten: { 5: 'Bijna! Het wordt kouder dan 0: −5.', '-11': 'Kijk nog eens: 3 omlaag naar 0, dan nog 5.' } }),
          N('Het vriest −6 °C en het wordt 3 graden warmer. Hoeveel graden is het dan?', -3, { unit: '°C', hint: 'Zet de startgraad −6. Spring 3 omhoog.', explain: '−6 + 3 = −3. Het is nog steeds onder nul.', fouten: { 3: 'Bijna! Je komt niet boven 0: −6 + 3 = −3.', '-9': 'Kijk nog eens: warmer is omhoog.' } })
        ],
        extra: {
          film: [
            sc('Eerst zonder nul. Het is 5 graden en 3 graden kouder wordt 2.', 'thermo', th(2)),
            sc('Nu 3 graden. Het wordt 3 kouder: 0. Check: kouder, dus lager.', 'thermo', th(0))
          ],
          q: [G(O0, 'easy'), G(O0, 'easy'), K(3, '−', 3)]
        },
        zelf: [G(O0, 'easy'), K(-1, '+', 6), G(O0, 'medium'), K(4, '−', 7, { hint: 'Eerst 4 naar 0, dan nog 3.', explain: '4 − 7 = −3.' }), G(O0, 'medium'), G(O0, 'medium')],
        pip: { vraag: 'Hoe reken je 2 − 5 op de thermometer?', opties: ['Eerst 2 naar 0, dan 3 verder: −3', 'Het is 3', 'Het is −7'], goed: 0 },
        trucs: ['G32', 'M22'], verbinding: 'lijn-onder-nul' },

      { id: 'onder0-3', titel: 'Hoeveel warmer of kouder?', doel: 'Ik bepaal het verschil over nul heen.',
        warm: [G(O0, 'easy'), K(-3, '+', 3)],
        film: [
          sc('’s Ochtends is het −4 graden. ’s Middags is het 6 graden.', 'thermo', th(-4)),
          sc('Teken de thermometer. Spring van −4 naar 0: dat zijn 4 graden.', 'thermo', th(0)),
          sc('Dan van 0 naar 6: nog 6 graden omhoog.', 'thermo', th(6)),
          sc('Samen 4 + 6 = 10 graden warmer. Check: een lange sprong over nul.', 'thermo', th(6), J('Hoeveel graden is het warmer geworden?', ['10', '2', '6'], 0)),
          sc('Hetzelfde terug: van 6 naar −4 is 10 graden kouder.', 'thermo', th(-4))
        ],
        samen: [
          { stap: 'Teken de thermometer', q: N('Het is −5 °C en later 1 °C. Hoeveel graden is het warmer geworden?', 6, { unit: 'graden', hint: 'Teken de thermometer. Eerst van −5 naar 0, dan naar 1.', explain: '5 + 1 = 6 graden.', fouten: { 4: 'Bijna! Je trok 1 af van 5. Je springt over de nul: 5 + 1.', '-4': 'Kijk nog eens: het is warmer geworden, dus een positief getal.' } }) },
          { stap: 'Spring omhoog of omlaag', q: N('Op de bergtop is het −7 °C. In het dal is het 2 °C. Hoeveel verschil?', 9, { unit: 'graden', hint: 'Spring omhoog of omlaag: van −7 naar 0 is 7, van 0 naar 2 is 2.', explain: '7 + 2 = 9 graden.', fouten: { 5: 'Bijna! Je trok 2 van 7 af. Je springt over de nul: 7 + 2.', 14: 'Kijk nog eens: 7 + 7 is te veel.' } }) },
          { stap: 'Check: kouder of warmer?', q: N('Het is 4 °C. Later is het −3 °C. Hoeveel graden is het kouder geworden?', 7, { unit: 'graden', hint: 'Van 4 naar 0 is 4, van 0 naar −3 is 3.', explain: '4 + 3 = 7 graden kouder.', fouten: { 1: 'Bijna! Je trok 3 van 4 af. Je springt over de nul: 4 + 3.' } }) }
        ],
        check: [
          N('Het is −2 °C en later 8 °C. Hoeveel graden is het warmer geworden?', 10, { unit: 'graden', hint: 'Van −2 naar 0 is 2, dan nog 8.', explain: '2 + 8 = 10 graden.', fouten: { 6: 'Bijna! Je trok 2 van 8 af. Je springt over de nul: 2 + 8.' } }),
          N('Het is 5 °C en later −4 °C. Hoeveel graden is het kouder geworden?', 9, { unit: 'graden', hint: 'Van 5 naar 0 is 5, van 0 naar −4 is 4.', explain: '5 + 4 = 9 graden.', fouten: { 1: 'Bijna! Je trok 4 af van 5. Je springt over de nul: 5 + 4.' } }),
          N('De laagste temperatuur is −6 °C en de hoogste 3 °C. Wat is het verschil?', 9, { unit: 'graden', hint: 'Van −6 naar 0 is 6, van 0 naar 3 is 3.', explain: '6 + 3 = 9 graden.', fouten: { 3: 'Bijna! Je trok af. Over nul tel je de twee stukken bij elkaar op.' } })
        ],
        extra: {
          film: [
            sc('Zonder nul: van 2 naar 7 is 5 graden warmer.', 'thermo', th(7)),
            sc('Over nul: van −2 naar 3 is 2 + 3 = 5 graden warmer.', 'thermo', th(3))
          ],
          q: [G(O0, 'easy'), G(O0, 'easy'), N('Van −1 naar 2: hoeveel graden warmer?', 3, { hint: 'Eerst 1 naar 0, dan 2.', explain: '1 + 2 = 3.' })]
        },
        zelf: [G(O0, 'medium'), G(O0, 'medium'), N('In de winter was het −5 °C en in de zomer 25 °C. Wat is het verschil?', 30, { unit: 'graden', hint: 'Van −5 naar 0 is 5, dan nog 25.', explain: '5 + 25 = 30.' }), G(O0, 'hard'), G(O0, 'hard'), G(O0, 'medium')],
        pip: { vraag: 'Hoe vind je het verschil tussen −4 en 6?', opties: ['4 + 6 = 10: eerst naar 0, dan verder', '6 − 4 = 2', '4 − 6'], goed: 0 },
        trucs: ['G32', 'G09'], verbinding: 'lijn-onder-nul' },

      { id: 'onder0-4', titel: 'Lift en garage', doel: 'Ik gebruik min-getallen voor verdiepingen en diepte.',
        warm: [G(O0, 'easy'), K(-2, '+', 2)],
        film: [
          sc('In een gebouw is 0 de begane grond. De garage is −1 en −2.', 'thermo', { lo: -3, hi: 5, val: 0, labels: [-3, -2, -1, 0, 1, 2, 3, 4, 5] }),
          sc('Je staat op verdieping 2. De lift gaat 4 verdiepingen omlaag.', 'thermo', { lo: -3, hi: 5, val: 2, labels: [-3, -2, -1, 0, 1, 2, 3, 4, 5] }),
          sc('Spring omlaag: 2 naar 0, dan 2 onder nul. Je staat op −2.', 'thermo', { lo: -3, hi: 5, val: -2, labels: [-3, -2, -1, 0, 1, 2, 3, 4, 5] }, J('Waar sta je na 2 − 4?', ['−2', '2', '−6'], 0)),
          sc('Een duiker zit op −8 meter. Hij zwemt 3 meter omhoog.', 'thermo', { lo: -10, hi: 2, val: -8, labels: [-10, -8, -5, 0] }),
          sc('Spring omhoog: de duiker zit nu op −5 meter. Check: hoger, dus minder diep.', 'thermo', { lo: -10, hi: 2, val: -5, labels: [-10, -8, -5, 0] })
        ],
        samen: [
          { stap: 'Teken de thermometer', q: K(2, '−', 4, { hint: 'Teken de thermometer: de lift als lijn. 2 naar 0, dan 2 onder.', explain: '2 − 4 = −2.', fouten: { 2: 'Bijna! Je gaat onder de begane grond: −2.', 6: 'Kijk nog eens: omlaag, niet omhoog.' } }) },
          { stap: 'Zet de startgraad', q: N('De lift staat op −1 en gaat 3 verdiepingen omhoog. Op welke verdieping komt hij?', 2, { hint: 'Zet de startgraad −1. Spring 3 omhoog: eerst naar 0.', explain: '−1 + 3 = 2.', fouten: { 4: 'Bijna! Je startte op 1 in plaats van −1.', '-4': 'Kijk nog eens: omhoog is positief.' } }) },
          { stap: 'Check: kouder of warmer?', q: N('Een snorkelaar zit op −8 meter en zwemt 3 meter omhoog. Op welke diepte zit hij nu?', -5, { unit: 'm', hint: 'Spring omhoog van −8 met 3. Check: omhoog is minder diep.', explain: '−8 + 3 = −5. Hij zit op 5 meter diepte.', fouten: { 5: 'Bijna! Hij zit nog onder het water, dus −5.', '-11': 'Kijk nog eens: omhoog is naar boven, niet dieper.' } }) }
        ],
        check: [
          K(1, '−', 3, { hint: 'Spring omlaag: eerst 1 naar 0, dan nog 2.', explain: '1 − 3 = −2.', fouten: { 2: 'Bijna! Onder de begane grond schrijf je −2.' } }),
          N('De lift staat op −2 en gaat 5 verdiepingen omhoog. Waar komt hij?', 3, { hint: 'Zet de startgraad −2. Eerst 2 naar 0, dan 3.', explain: '−2 + 5 = 3.', fouten: { 7: 'Bijna! Je startte op 2 in plaats van −2.', 5: 'Kijk nog eens: eerst 2 naar de nul.' } }),
          N('Een duiker zit op −6 m en zwemt 9 m omhoog. Waar zit hij dan? (boven water is positief)', 3, { unit: 'm', hint: 'Eerst 6 omhoog naar 0, dan 3 erboven.', explain: '−6 + 9 = 3. Hij is nu boven water.', fouten: { '-3': 'Bijna! 9 omhoog is meer dan 6, dus hij komt boven water.', 15: 'Kijk nog eens: je startte onder water.' } })
        ],
        extra: {
          film: [
            sc('Op de begane grond is het 0. Een verdieping hoger is 1.', 'thermo', { lo: -3, hi: 5, val: 1, labels: [-3, -2, -1, 0, 1, 2, 3, 4, 5] }),
            sc('Een verdieping lager is −1: de garage.', 'thermo', { lo: -3, hi: 5, val: -1, labels: [-3, -2, -1, 0, 1, 2, 3, 4, 5] })
          ],
          q: [G(O0, 'easy'), G(O0, 'easy'), K(1, '−', 2)]
        },
        zelf: [G(O0, 'medium'), K(3, '−', 5), G(O0, 'medium'), N('Een lift staat op −3 en gaat 2 omhoog. Waar komt hij?', -1, { hint: 'Zet de startgraad −3. 2 omhoog.', explain: '−3 + 2 = −1.' }), G(O0, 'medium'), G(O0, 'hard')],
        pip: { vraag: 'Wat betekent −2 in een lift?', opties: ['Twee verdiepingen onder de begane grond', 'Twee verdiepingen erboven', 'De lift is kapot'], goed: 0 },
        trucs: ['G32', 'M22'], verbinding: 'onder-nul-lift' },

      { id: 'onder0-5', titel: 'Een schuld is min', doel: 'Ik gebruik min-getallen voor geld dat je tekortkomt.',
        warm: [G(O0, 'easy'), K(-5, '+', 5)],
        film: [
          sc('Noa heeft 3 euro. Ze koopt iets van 5 euro.', 'thermo', th(3)),
          sc('Teken de thermometer. 3 euro uitgeven brengt je bij 0.', 'thermo', th(0)),
          sc('Ze mist nog 2 euro. Ze heeft een schuld: −2 euro.', 'thermo', th(-2), J('Noa heeft −2 euro. Wat betekent dat?', ['Ze moet nog 2 euro betalen', 'Ze heeft 2 euro over'], 0)),
          sc('Later krijgt ze 5 euro zakgeld. Spring omhoog: eerst 2 naar 0.', 'thermo', th(0)),
          sc('Dan nog 3 omhoog. Noa heeft 3 euro. Check: warmer, ze heeft meer.', 'thermo', th(3))
        ],
        samen: [
          { stap: 'Teken de thermometer', q: N('Noa heeft € 4 en betaalt € 9. Hoe staat haar rekening?', -5, { prefix: '€', hint: 'Teken de thermometer: 4 omlaag naar 0, dan nog 5.', explain: '4 − 9 = −5. Ze heeft € 5 schuld.', fouten: { 5: 'Bijna! Ze heeft te weinig, dus een schuld: −5.', 13: 'Kijk nog eens: je betaalt, dus je gaat omlaag.' } }) },
          { stap: 'Zet de startgraad', q: N('Sam heeft € 3 schuld (−3) en krijgt € 5. Hoeveel heeft hij dan?', 2, { prefix: '€', hint: 'Zet de startgraad −3. Eerst 3 naar 0, dan nog 2.', explain: '−3 + 5 = 2.', fouten: { 8: 'Bijna! Je startte bij 3 in plaats van −3.', '-2': 'Kijk nog eens: hij krijgt geld, dus omhoog.' } }) },
          { stap: 'Check: kouder of warmer?', q: C('Wie staat er het slechtst voor?', ['−7 euro', '−2 euro', '0 euro'], 0, { hint: 'Check: kouder of warmer? Het laagste getal is de grootste schuld.', explain: '−7 staat het laagst: de grootste schuld.', fouten: { '−2 euro': 'Bijna! −7 staat nog lager dan −2.' } }) }
        ],
        check: [
          N('Lien heeft € 2 en koopt een ijsje van € 5. Hoe staat haar rekening?', -3, { prefix: '€', hint: 'Spring omlaag: eerst 2 naar 0, dan nog 3.', explain: '2 − 5 = −3. Een schuld van € 3.', fouten: { 3: 'Bijna! Het is een schuld: −3.' } }),
          N('Ruben heeft −4 euro schuld en krijgt € 10. Hoeveel heeft hij dan?', 6, { prefix: '€', hint: 'Zet de startgraad −4. Eerst 4 naar 0, dan nog 6.', explain: '−4 + 10 = 6.', fouten: { 14: 'Bijna! Je startte bij 4 in plaats van −4.', '-6': 'Kijk nog eens: hij krijgt geld, dus omhoog.' } }),
          C('Wat is beter: −5 euro of −2 euro?', ['−2 euro', '−5 euro', 'even goed'], 0, { hint: 'Hoger is beter. Teken de thermometer.', explain: '−2 staat hoger: kleinere schuld.', fouten: { '−5 euro': 'Bijna! Bij min is een groter cijfer een grotere schuld.' } })
        ],
        extra: {
          film: [
            sc('Heb je 5 euro en geef je 5 euro uit? Dan heb je 0.', 'thermo', th(0)),
            sc('Geef je 6 euro uit? Dan is het −1: 1 euro tekort.', 'thermo', th(-1))
          ],
          q: [G(O0, 'easy'), G(O0, 'easy'), K(5, '−', 6)]
        },
        zelf: [G(O0, 'medium'), K(2, '−', 7), G(O0, 'medium'), N('Mila heeft −3 euro en krijgt € 3. Hoeveel heeft ze?', 0, { prefix: '€', hint: 'Spring omhoog van −3.', explain: '−3 + 3 = 0.' }), G(O0, 'hard'), G(O0, 'hard')],
        pip: { vraag: 'Wat betekent −5 euro op je rekening?', opties: ['Je moet nog 5 euro betalen', 'Je hebt 5 euro', 'Je bent rijk'], goed: 0 },
        trucs: ['G32', 'M22', 'X04'], verbinding: 'onder-nul-schuld' }
    ],
    proef: { n: 10, gen: ['rekenen/onder0'], mix: ['rekenen/plusmin', 'rekenen/geld'], items: [
      C('Wat is kouder: −7 °C of −3 °C?', ['−7 °C', '−3 °C'], 0, { hint: 'Hoe lager, hoe kouder.', explain: '−7 staat lager dan −3.' }),
      K(-3, '+', 5, { hint: 'Zet de startgraad −3.', explain: '−3 + 5 = 2.' }),
      K(2, '−', 5, { hint: 'Eerst 2 naar 0, dan nog 3.', explain: '2 − 5 = −3.' }),
      N('Het is −4 °C en later 6 °C. Hoeveel graden is het warmer geworden?', 10, { unit: 'graden', hint: 'Over nul: 4 + 6.', explain: '4 + 6 = 10.' }),
      N('Het is 4 °C en later −3 °C. Hoeveel graden kouder?', 7, { unit: 'graden', hint: 'Over nul: 4 + 3.', explain: '4 + 3 = 7.' }),
      N('Een lift staat op −1 en gaat 3 omhoog. Waar komt hij?', 2, { hint: 'Zet de startgraad −1.', explain: '−1 + 3 = 2.' }),
      N('Noa heeft € 4 en betaalt € 9. Hoe staat haar rekening?', -5, { prefix: '€', hint: 'Spring omlaag over nul.', explain: '4 − 9 = −5.' }),
      C('Welke rij gaat van koudst naar warmst?', ['−8, −3, 0, 4', '0, −3, −8, 4', '4, 0, −3, −8'], 0, { hint: 'Begin onderaan de thermometer.', explain: '−8, −3, 0, 4.' })
    ] }
  }));

  // ===================================================== VERHAALTJESSOMMEN
  const VH = 'rekenen/verhaal';
  HINT = 'Lees het verhaal twee keer en teken een strook.';
  registerLes('rekenen/verhaal', FADE({
    aanpak: {
      naam: 'De Verhaal-aanpak',
      ezel: 'Lees – Teken – Reken – Check',   // eigen ezelsbrug
      stappen: ['Lees het verhaal twee keer', 'Teken een strook', 'Kies de som en reken', 'Check: past het antwoord?'],
      voorbeeld: { som: 'Emma heeft 51 stickers en krijgt er 25 bij.', regels: ['Lees het verhaal twee keer: wat weet je? 51 en 25. Wat zoek je? Samen.', 'Teken een strook: [51 | 25] = ?', 'Kies de som en reken: erbij = plus: 51 + 25 = 76', 'Check: past het antwoord? 76 is meer dan 51 ✓'] }
    },
    lessen: [
      { id: 'verhaal-1', titel: 'Lees: wat weet je, wat zoek je?', doel: 'Ik haal de som uit een verhaal.',
        warm: [G(VH, 'easy'), K(51, '+', 25)],
        film: [
          sc('Emma heeft 51 stickers. Op een feestje krijgt ze er 25 bij.', 'tekst', { html: 'Emma: <b>51</b> stickers<br>Erbij: <b>25</b>' }),
          sc('Lees het verhaal twee keer. Wat weet je? 51 en 25. Wat zoek je?', 'tekst', { html: 'Weet: 51 en 25<br>Zoek: <b>hoeveel nu?</b>' }),
          sc('Teken een strook: een stuk van 51 en een stuk van 25.', 'tekst', { html: '<div style="display:flex;gap:2px"><span style="flex:51;background:#9cf;padding:8px">51</span><span style="flex:25;background:#fc9;padding:8px">25</span></div>? samen' }),
          sc('Kies de som en reken: erbij is plus. 51 + 25 = 76.', 'tekst', { html: '51 + 25 = <b>76</b>' }, J('Welke som hoort bij “krijgt er 25 bij”?', ['51 + 25', '51 − 25'], 0)),
          sc('Check: past het antwoord? 76 is meer dan 51. Ja!', 'tekst', { html: '76 &gt; 51 ✓' })
        ],
        samen: [
          { stap: 'Lees het verhaal twee keer', q: C('Een bus is vol met 48 mensen. Er stappen 19 mensen uit. Welke som hoort erbij?', ['48 − 19', '48 + 19', '19 − 48'], 0, { hint: 'Lees het verhaal twee keer. Uitstappen: er gaan mensen weg.', explain: 'Er gaan mensen weg, dus min: 48 − 19.', fouten: { '48 + 19': 'Bijna! Er gaan mensen weg, dus het wordt minder: min.' } }) },
          { stap: 'Teken een strook', q: N('Een bus is vol met 48 mensen. Er stappen 19 mensen uit. Hoeveel mensen zitten er nog in?', 29, { hint: 'Teken een strook: 48 in totaal, 19 gaan eraf.', explain: '48 − 19 = 29 mensen.', unit: 'mensen', fouten: { 67: 'Bijna! Uitstappen is min, niet plus.', 39: 'Kijk nog eens: 48 − 20 = 28, en dan 1 terug.' } }) },
          { stap: 'Check: past het antwoord?', q: N('Tim heeft 34 stickers, Noa heeft er 52. Hoeveel meer heeft Noa?', 18, { hint: 'Kies de som en reken: “hoeveel meer” is het verschil. Tel van 34 naar 52.', explain: '52 − 34 = 18. Check: past het antwoord? 34 + 18 = 52 ✓', unit: 'stickers', fouten: { 86: 'Bijna! “Hoeveel meer” is het verschil, dus min.', 22: 'Kijk nog eens: 34 + 22 is 56, niet 52.' } }) }
        ],
        check: [
          C('Sam had 40 knikkers en verloor er 12. Welke som hoort erbij?', ['40 − 12', '40 + 12', '12 − 40'], 0, { hint: 'Lees het verhaal twee keer: verliezen is minder.', explain: 'Verliezen is min: 40 − 12 = 28.', fouten: { '40 + 12': 'Bijna! Verloren betekent weg, dus min.' } }),
          N('In de klas zitten 27 kinderen. Er zijn er 9 naar het strand. Hoeveel kinderen zijn er nog?', 18, { unit: 'kinderen', hint: 'Teken een strook: 27 totaal, 9 eraf.', explain: '27 − 9 = 18.', fouten: { 36: 'Bijna! Weggaan is min.', 17: 'Kijk nog eens: 27 − 10 = 17, dan 1 terug.' } }),
          N('Een boom is 245 cm hoog en groeit 38 cm. Hoe hoog is de boom nu?', 283, { unit: 'cm', hint: 'Kies de som en reken: groeien is erbij.', explain: '245 + 38 = 283 cm. Check: past het antwoord? 283 is meer dan 245 ✓', fouten: { 207: 'Bijna! Groeien is erbij, plus.', 273: 'Kijk nog eens: 245 + 30 = 275, dan nog 8.' } })
        ],
        extra: {
          film: [
            sc('Mila heeft 3 appels. Ze krijgt er 2 bij.', 'tekst', { html: '🍎🍎🍎 + 🍎🍎 = ?' }),
            sc('Teken een strook: 3 + 2 = 5. Check: meer dan 3.', 'tekst', { html: '3 + 2 = <b>5</b>' })
          ],
          q: [G(VH, 'easy'), G(VH, 'easy'), N('Mila heeft 4 appels en eet er 1 op. Hoeveel appels heeft ze nog?', 3, { hint: 'Teken een strook: 4, en 1 eraf.', explain: '4 − 1 = 3.' })]
        },
        zelf: [G(VH, 'easy'), G(VH, 'easy'), G(VH, 'medium'), N('De winkel had 320 flessen. Er zijn er 85 verkocht. Hoeveel flessen blijven er over?', 235, { hint: 'Kies de som en reken: verkocht is eraf.', explain: '320 − 85 = 235.' }), G(VH, 'medium'), G(VH, 'medium')],
        pip: { vraag: 'Wat doe je als eerste bij een verhaaltjessom?', opties: ['Het verhaal twee keer lezen', 'Meteen gaan rekenen', 'Alle getallen optellen'], goed: 0 },
        trucs: ['X02', 'X04'] },

      { id: 'verhaal-2', titel: 'Keer en deel in een strook', doel: 'Ik herken keer- en deelverhalen.',
        warm: [G(VH, 'easy'), K(6, '×', 4)],
        film: [
          sc('In een doos liggen 6 rijen met 4 eieren.', 'blokken', { rijen: 6, kolommen: 4, kleur: 'a' }),
          sc('Lees het verhaal twee keer: rijen met steeds evenveel. Dat is keer.', 'blokken', { rijen: 6, kolommen: 4, kleur: 'a' }),
          sc('Kies de som en reken: 6 × 4 = 24 eieren.', 'blokken', { rijen: 6, kolommen: 4, kleur: 'a', split: 2 }, J('Welke som hoort bij 6 rijen met 4 eieren?', ['6 × 4', '6 + 4'], 0)),
          sc('Eerlijk verdelen is delen. Teken een strook: 24 koekjes, 3 kinderen.', 'strook', { stroken: [{ n: 3, kleur: [0], label: '24 koekjes' }], onder: ['8', '8', '8'] }),
          sc('24 : 3 = 8. Check: past het antwoord? 3 × 8 = 24.', 'strook', { stroken: [{ n: 3, kleur: [0, 1, 2], label: '24 koekjes' }], onder: ['8', '8', '8'] })
        ],
        samen: [
          { stap: 'Lees het verhaal twee keer', q: C('Er zijn 5 tafels met elk 4 stoelen. Welke som past?', ['5 × 4', '5 + 4', '5 − 4'], 0, { hint: 'Lees het verhaal twee keer: “elk” betekent steeds evenveel.', explain: '5 groepen van 4: 5 × 4 = 20.', fouten: { '5 + 4': 'Bijna! “Elk” betekent steeds evenveel: keer.' } }) },
          { stap: 'Teken een strook', q: N('24 koekjes worden eerlijk verdeeld over 3 kinderen. Hoeveel koekjes krijgt elk kind?', 8, { hint: 'Teken een strook van 24 in 3 gelijke stukken.', explain: '24 : 3 = 8. Check: past het antwoord? 3 × 8 = 24.', unit: 'koekjes', fouten: { 72: 'Bijna! Eerlijk verdelen is delen, niet keer.', 21: 'Kijk nog eens: 24 − 3 is geen delen.' } }) },
          { stap: 'Check: past het antwoord?', q: N('Een bak heeft 7 vakjes met in elk vakje 6 plaatjes. Hoeveel plaatjes zijn dat?', 42, { hint: 'Kies de som en reken: 7 vakjes met 6.', explain: '7 × 6 = 42. Check: past het antwoord? 42 : 7 = 6 ✓', unit: 'plaatjes', fouten: { 13: 'Bijna! Elk vakje heeft er 6: dat is keer.', 36: 'Kijk nog eens: 6 × 6 = 36, maar het zijn 7 vakjes.' } }) }
        ],
        check: [
          N('Er staan 8 tafels met elk 4 stoelen. Hoeveel stoelen zijn dat?', 32, { unit: 'stoelen', hint: 'Teken een strook of blokken: 8 groepen van 4.', explain: '8 × 4 = 32.', fouten: { 12: 'Bijna! Elk betekent keer.', 24: 'Kijk nog eens: 6 × 4 = 24, maar het zijn 8 tafels.' } }),
          N('Er zijn 36 knikkers. In elk zakje gaan er 9. Hoeveel zakjes heb je nodig?', 4, { unit: 'zakjes', hint: 'Kies de som en reken: hoe vaak past 9 in 36?', explain: '36 : 9 = 4. Check: past het antwoord? 4 × 9 = 36 ✓', fouten: { 27: 'Bijna! Hoe vaak past 9 in 36? Dat is delen.', 324: 'Kijk nog eens: het antwoord is kleiner dan 36.' } }),
          C('Wanneer gebruik je meestal keer of delen?', ['Bij “elk”, “per” en “eerlijk verdelen”', 'Bij “erbij” en “eraf”', 'Altijd'], 0, { hint: 'Lees het verhaal twee keer: let op “elk”, “per”, “verdelen”.', explain: 'Steeds evenveel: keer. Eerlijk verdelen: delen.' })
        ],
        extra: {
          film: [
            sc('3 zakjes met elk 2 snoepjes. Teken ze: 2, 2, 2.', 'blokken', { rijen: 3, kolommen: 2, kleur: 'a' }),
            sc('3 × 2 = 6 snoepjes. Check: past het antwoord? Ja.', 'blokken', { rijen: 3, kolommen: 2, kleur: 'a' })
          ],
          q: [G(VH, 'easy'), G(VH, 'easy'), K(3, '×', 2)]
        },
        zelf: [G(VH, 'easy'), G(VH, 'medium'), N('Een pak heeft 12 eieren. Hoeveel eieren zitten er in 5 pakken?', 60, { hint: 'Teken een strook: 5 stukken van 12.', explain: '5 × 12 = 60.' }), G(VH, 'medium'), G(VH, 'medium'), G(VH, 'medium')],
        pip: { vraag: 'Welk woord wijst op delen?', opties: ['eerlijk verdelen', 'erbij', 'in totaal erbij'], goed: 0 },
        trucs: ['X04', 'T23'], verbinding: 'tafel-rechthoek' },

      { id: 'verhaal-3', titel: 'Twee stappen', doel: 'Ik los verhalen in twee stappen op.',
        warm: [G(VH, 'easy'), K(3, '×', 2)],
        film: [
          sc('Jesse koopt 3 pakken sap van € 2 en chips van € 2,35.', 'tekst', { html: '3 × € 2,00 + € 2,35 = ?' }),
          sc('Lees het verhaal twee keer. Er zijn twee stappen: eerst het sap.', 'tekst', { html: 'Stap 1: 3 × € 2,00 = € 6,00' }, J('Wat reken je eerst uit?', ['de pakken sap', 'de chips'], 0)),
          sc('Teken een strook: € 6,00 voor het sap, € 2,35 voor de chips.', 'tekst', { html: '<div style="display:flex;gap:2px"><span style="flex:6;background:#9cf;padding:8px">€ 6,00</span><span style="flex:2.35;background:#fc9;padding:8px">€ 2,35</span></div>' }),
          sc('Kies de som en reken: € 6,00 + € 2,35 = € 8,35.', 'tekst', { html: 'Stap 2: 6,00 + 2,35 = <b>€ 8,35</b>' }),
          sc('Check: past het antwoord? Ongeveer 6 + 2 = 8 ✓', 'tekst', { html: '≈ 6 + 2 = 8 ✓' })
        ],
        samen: [
          { stap: 'Lees het verhaal twee keer', q: N('Jesse koopt 3 pakken sap van € 2,00 en chips van € 2,35. Hoeveel betaalt hij?', 8.35, { prefix: '€', hint: 'Stap 1: 3 × 2,00. Stap 2: erbij 2,35.', explain: '6,00 + 2,35 = € 8,35.', fouten: { '6': 'Bijna! Je vergat de chips.', '5,35': 'Kijk nog eens: 3 × 2 = 6, niet 3.' } }) },
          { stap: 'Teken een strook', q: N('Mila koopt 2 boeken van € 6 en betaalt met € 20. Hoeveel wisselgeld krijgt ze?', 8, { prefix: '€', hint: 'Teken een strook: 20 totaal, 2 × 6 eraf.', explain: '2 × 6 = 12; 20 − 12 = € 8.', fouten: { 14: 'Bijna! Je trok maar één boek af.', 32: 'Kijk nog eens: wisselgeld is min, niet plus.' } }) },
          { stap: 'Check: past het antwoord?', q: N('Een bus rijdt 4 ritten van 25 km en daarna nog 18 km. Hoeveel km is dat samen?', 118, { unit: 'km', hint: 'Kies de som en reken: 4 × 25 = 100, dan + 18.', explain: '100 + 18 = 118 km. Check: past het antwoord? Meer dan 100 ✓', fouten: { 43: 'Bijna! 4 ritten is keer: 4 × 25 = 100.', 100: 'Kijk nog eens: je vergat de laatste 18 km.' } }) }
        ],
        check: [
          N('Je koopt 5 kaartjes van € 3 en een ijsje van € 2. Hoeveel betaal je samen?', 17, { prefix: '€', hint: 'Stap 1: 5 × 3. Stap 2: erbij 2.', explain: '15 + 2 = € 17.', fouten: { 10: 'Bijna! 5 kaartjes is 5 × 3 = 15.', 15: 'Kijk nog eens: je vergat het ijsje.' } }),
          N('Sam heeft € 30. Hij koopt 3 shirts van € 8. Hoeveel geld heeft hij nog?', 6, { prefix: '€', hint: 'Stap 1: 3 × 8. Stap 2: 30 min dat.', explain: '24; 30 − 24 = € 6.', fouten: { 22: 'Bijna! Je trok maar één shirt af.', 54: 'Kijk nog eens: dat is plus; je geeft geld uit.' } }),
          N('Twee pizza’s kosten € 9 per stuk en een drankje € 3,50. Hoeveel is het samen?', 21.5, { prefix: '€', hint: 'Stap 1: 2 × 9 = 18. Stap 2: + 3,50.', explain: '18 + 3,50 = € 21,50.', fouten: { '12,50': 'Bijna! Twee pizza’s is 2 × 9 = 18.', '18': 'Kijk nog eens: je vergat het drankje.' } })
        ],
        extra: {
          film: [
            sc('Eerst één stap: 2 koekjes van 3 cent. 2 × 3 = 6.', 'tekst', { html: '2 × 3 = 6' }),
            sc('Nu twee stappen: dan nog 4 erbij. 6 + 4 = 10.', 'tekst', { html: '2 × 3 + 4 = 10' })
          ],
          q: [G(VH, 'easy'), G(VH, 'easy'), N('Je koopt 2 appels van € 1 en een peer van € 2. Hoeveel is het samen?', 4, { prefix: '€', hint: '2 × 1, daarna + 2.', explain: '2 + 2 = 4.' })]
        },
        zelf: [G(VH, 'medium'), G(VH, 'medium'), N('Op de markt koop je 4 mango’s van € 1,50 en een ananas van € 3. Hoeveel is het samen?', 9, { prefix: '€', hint: 'Stap 1: 4 × 1,50 = 6.', explain: '6 + 3 = € 9.' }), G(VH, 'hard'), G(VH, 'hard'), G(VH, 'medium')],
        pip: { vraag: 'Wat doe je bij een verhaal met twee stappen?', opties: ['Eerst stap 1 uitrekenen, dan stap 2', 'Alles tegelijk rekenen', 'Alleen de laatste som doen'], goed: 0 },
        trucs: ['X02', 'X04'], verbinding: 'tabel-prijs' },

      { id: 'verhaal-4', titel: 'Rest, afronden en maten', doel: 'Ik let op rest en eenheden in een verhaal.',
        warm: [G(VH, 'easy'), N('Hoeveel is 1 m in cm?', 100, { hint: '1 m = 100 cm.', explain: '1 m = 100 cm.' })],
        film: [
          sc('25 kinderen gaan mee. In elke auto passen 4 kinderen.', 'tekst', { html: '25 kinderen, 4 per auto' }),
          sc('Teken een strook: 6 auto’s vol is 24. Er blijft 1 kind over.', 'strook', { stroken: [{ n: 7, kleur: [0, 1, 2, 3, 4, 5], label: '25 kinderen' }], onder: ['4', '4', '4', '4', '4', '4', '1'] }),
          sc('25 : 4 = 6 rest 1. Dat kind heeft ook een auto nodig.', 'tekst', { html: '25 : 4 = 6 rest 1<br>Antwoord: <b>7 auto’s</b>' }, J('Hoeveel auto’s zijn er nodig?', ['7', '6'], 0)),
          sc('Let op de eenheden! Een lint van 5 meter, stukken van 25 centimeter.', 'tekst', { html: '5 m = <b>500 cm</b>' }),
          sc('Kies de som en reken: 500 : 25 = 20. Check: 20 × 25.', 'tekst', { html: '500 : 25 = <b>20</b> ✓' })
        ],
        samen: [
          { stap: 'Lees het verhaal twee keer', q: N('30 kinderen gaan met de bus. In elke bus zijn 8 plaatsen. Hoeveel bussen zijn er nodig?', 4, { hint: '30 : 8 = 3 rest 6. Die 6 kinderen hebben ook een bus nodig.', explain: '3 bussen zijn niet genoeg: 3 × 8 = 24. Dus 4 bussen.', unit: 'bussen', fouten: { 3: 'Bijna! Er blijven 6 kinderen over. Die hebben nog een bus nodig.' } }) },
          { stap: 'Teken een strook', q: N('Een lint is 2 meter lang. Je knipt stukken van 50 cm. Hoeveel stukken?', 4, { hint: 'Maak eerst van de meters centimeters: 2 m = 200 cm.', explain: '200 : 50 = 4 stukken.', unit: 'stukken', fouten: { 0: 'Bijna! Maak eerst van meters centimeters.', 40: 'Kijk nog eens: 2 m is 200 cm, niet 2000.' } }) },
          { stap: 'Check: past het antwoord?', q: N('Een fles bevat 2 liter. In een glas gaat 25 cl. Hoeveel glazen kun je vullen?', 8, { hint: '2 liter = 200 cl.', explain: '200 : 25 = 8 glazen. Check: past het antwoord? 8 × 25 = 200 ✓', unit: 'glazen', fouten: { 80: 'Bijna! 2 liter is 200 cl, niet 2000.', 12: 'Kijk nog eens: 2 liter is 200 cl.' } }) }
        ],
        check: [
          N('Er gaan 26 kinderen mee. In elke auto passen er 5. Hoeveel auto’s zijn nodig?', 6, { unit: 'auto’s', hint: '26 : 5 = 5 rest 1.', explain: '5 auto’s vol is 25. Het laatste kind heeft een zesde auto nodig.', fouten: { 5: 'Bijna! Er blijft 1 kind over: dat heeft ook een auto nodig.' } }),
          N('Een touw is 3 meter. Je knipt stukken van 20 cm. Hoeveel stukken?', 15, { unit: 'stukken', hint: '3 m = 300 cm.', explain: '300 : 20 = 15.', fouten: { 150: 'Bijna! 3 m is 300 cm, niet 3000.', 0: 'Kijk nog eens: maak van meters centimeters.' } }),
          N('Een fles heeft 1,5 liter. In een glas gaat 20 cl. Hoeveel volle glazen?', 7, { unit: 'glazen', hint: '1,5 liter = 150 cl. 150 : 20 = 7 rest 10.', explain: '7 glazen zijn vol, de rest van 10 cl is geen volledig glas.', fouten: { 8: 'Bijna! Het achtste glas wordt niet vol.', 75: 'Kijk nog eens: 1,5 liter is 150 cl.' } })
        ],
        extra: {
          film: [
            sc('7 appels, 2 per kind. 3 kinderen krijgen 2, er blijft 1 over.', 'tekst', { html: '7 : 2 = 3 rest 1' }),
            sc('Voor 7 appels in doosjes van 2 heb je 4 doosjes nodig.', 'tekst', { html: '4 doosjes' })
          ],
          q: [G(VH, 'easy'), G(VH, 'easy'), N('7 appels, 2 per doosje. Hoeveel doosjes zijn nodig?', 4, { hint: '7 : 2 = 3 rest 1.', explain: '3 doosjes zijn vol; voor de rest nog 1: 4.' })]
        },
        zelf: [G(VH, 'medium'), G(VH, 'hard'), N('Een rol lint is 4 meter. Je knipt stukken van 25 cm. Hoeveel stukken?', 16, { hint: '4 m = 400 cm.', explain: '400 : 25 = 16.' }), G(VH, 'hard'), G(VH, 'medium'), G(VH, 'hard')],
        pip: { vraag: 'Je hebt 25 kinderen en 4 per auto. Hoeveel auto’s?', opties: ['7, want er blijft 1 kind over', '6, dat is genoeg', '25'], goed: 0 },
        trucs: ['X02', 'M01', 'T26'], verbinding: 'rest-breuk' },

      { id: 'verhaal-5', titel: 'Klopt het antwoord?', doel: 'Ik controleer of mijn antwoord past.',
        warm: [G(VH, 'easy'), K(8, '+', 7)],
        film: [
          sc('Mila is 9 jaar. Ze koopt 3 broodjes van € 2 en een appel.', 'tekst', { html: 'Mila: 9 jaar<br>3 × € 2 + € 1' }),
          sc('Lees het verhaal twee keer. Niet elk getal doet mee. De 9 niet.', 'tekst', { html: '<s>9 jaar</s> telt niet mee' }, J('Welk getal heb je niet nodig?', ['9 (jaar)', '2 (euro)'], 0)),
          sc('Kies de som en reken: 3 × 2 + 1 = 7 euro.', 'tekst', { html: '3 × 2 + 1 = <b>7</b>' }),
          sc('Check: past het antwoord? Schat: ongeveer 3 × 2 = 6, plus 1. Ja!', 'tekst', { html: '≈ 6 + 1 = 7 ✓' }),
          sc('Kijk ook naar de eenheid: euro, kilometer, liter. Staat die in je antwoord?', 'tekst', { html: '7 <b>euro</b> ✓' })
        ],
        samen: [
          { stap: 'Lees het verhaal twee keer', q: C('Mila is 9 jaar. Ze koopt 3 broodjes van € 2 en een appel van € 1. Welke som past?', ['3 × 2 + 1', '9 × 3', '9 + 3 + 2 + 1'], 0, { hint: 'Lees het verhaal twee keer. Welke getallen zijn prijzen?', explain: 'Alleen de prijzen tellen: 3 × 2 + 1 = 7.', fouten: { '9 × 3': 'Bijna! Haar leeftijd hoort niet bij de som.' } }) },
          { stap: 'Kies de som en reken', q: N('Een fiets kost € 120. Sam heeft € 85 gespaard. Hoeveel moet er nog bij?', 35, { prefix: '€', hint: 'Teken een strook: 120 totaal, 85 heb je al.', explain: '120 − 85 = 35. Check: 85 + 35 = 120 ✓', fouten: { 205: 'Bijna! Je zoekt wat er nog bij moet: min.', 45: 'Kijk nog eens: van 85 naar 100 is 15, dan 20.' } }) },
          { stap: 'Check: past het antwoord?', q: C('Lien zegt: “3 pakken van € 2 kosten € 60.” Past dat?', ['Nee, het is € 6', 'Ja', 'Nee, het is € 5'], 0, { hint: 'Check: past het antwoord? Schat: 3 × 2.', explain: '3 × 2 = 6. € 60 is te veel.', fouten: { Ja: 'Bijna! 3 pakken van € 2 is veel minder dan € 60.' } }) }
        ],
        check: [
          N('Noa is 10 jaar. Ze koopt 4 stickers van € 2 en een boek van € 7. Hoeveel betaalt ze samen?', 15, { prefix: '€', hint: 'Welke getallen doen mee? Niet de 10.', explain: '4 × 2 = 8; 8 + 7 = € 15.', fouten: { 25: 'Bijna! Haar leeftijd telt niet mee.', 9: 'Kijk nog eens: je vergat het boek van € 7.' } }),
          C('Sam zegt dat 4 × 25 km = 29 km. Past dat?', ['Nee, het is 100 km', 'Ja', 'Nee, het is 50 km'], 0, { hint: 'Check: past het antwoord? 4 × 25.', explain: '4 × 25 = 100. Hij telde op in plaats van keer.', fouten: { Ja: 'Bijna! 4 ritten van 25 is veel meer dan 29.' } }),
          N('Een bus rijdt 2 uur met 60 km per uur. Hoeveel km is dat?', 120, { unit: 'km', hint: 'Kies de som en reken: 2 × 60.', explain: '2 × 60 = 120 km.', fouten: { 62: 'Bijna! Per uur betekent keer.', 30: 'Kijk nog eens: dat is delen.' } })
        ],
        extra: {
          film: [
            sc('Lien zegt: 5 × 2 = 7. Check: past het antwoord?', 'tekst', { html: '5 × 2 = ?' }),
            sc('5 keer 2 is 10, niet 7. Dan reken je opnieuw.', 'tekst', { html: '5 × 2 = <b>10</b>' })
          ],
          q: [G(VH, 'easy'), G(VH, 'easy'), K(5, '×', 2)]
        },
        zelf: [G(VH, 'medium'), G(VH, 'medium'), N('Een emmer is 12 liter. Er gaat 3 liter uit en 5 liter in. Hoeveel liter zit er nu in?', 14, { hint: 'Twee stappen: eraf, erbij.', explain: '12 − 3 = 9; 9 + 5 = 14.' }), G(VH, 'hard'), G(VH, 'hard'), G(VH, 'medium')],
        pip: { vraag: 'Wat doe je als laatste stap?', opties: ['Check: past het antwoord?', 'Een nieuw verhaal zoeken', 'Niets, klaar'], goed: 0 },
        trucs: ['X01', 'X02', 'X06'], verbinding: 'schatten-controleren' }
    ],
    proef: { n: 10, gen: ['rekenen/verhaal'], mix: ['rekenen/geld', 'rekenen/delen'], items: [
      N('Emma heeft 51 stickers en krijgt er 25 bij. Hoeveel heeft ze nu?', 76, { hint: 'Erbij is plus.', explain: '51 + 25 = 76.' }),
      N('Tim heeft 34 stickers, Noa 52. Hoeveel meer heeft Noa?', 18, { hint: 'Verschil.', explain: '52 − 34 = 18.' }),
      N('24 koekjes eerlijk over 3 kinderen. Hoeveel krijgt elk kind?', 8, { hint: 'Eerlijk verdelen is delen.', explain: '24 : 3 = 8.' }),
      N('Jesse koopt 3 pakken sap van € 2,00 en chips van € 2,35. Hoeveel betaalt hij?', 8.35, { prefix: '€', hint: 'Twee stappen.', explain: '6,00 + 2,35 = 8,35.' }),
      N('25 kinderen, 4 per auto. Hoeveel auto’s?', 7, { hint: 'Let op de rest.', explain: '25 : 4 = 6 rest 1, dus 7.' }),
      N('Een lint is 2 meter. Je knipt stukken van 50 cm. Hoeveel stukken?', 4, { hint: 'Maak er eerst cm van.', explain: '200 : 50 = 4.' })
    ] }
  }));

  // ===================================================== GEMIDDELDE
  const GM = 'rekenen/gemiddelde';
  HINT = 'Tel alles bij elkaar op, tel hoeveel getallen het zijn en deel.';
  registerLes('rekenen/gemiddelde', FADE({
    aanpak: {
      naam: 'De Eerlijk-delen-aanpak',
      ezel: 'Optellen – Tellen – Delen – Check',   // eigen ezelsbrug
      stappen: ['Tel alles bij elkaar op', 'Tel hoeveel getallen het zijn', 'Deel de som door dat aantal', 'Check: tussen klein en groot?'],
      voorbeeld: { som: '6, 8 en 10', regels: ['Tel alles bij elkaar op: 6 + 8 + 10 = 24', 'Tel hoeveel getallen het zijn: 3', 'Deel de som door dat aantal: 24 : 3 = 8', 'Check: tussen klein en groot? 8 ligt tussen 6 en 10 ✓'] }
    },
    lessen: [
      { id: 'gemiddelde-1', titel: 'Gemiddelde is eerlijk delen', doel: 'Ik leg uit wat een gemiddelde is.',
        warm: [G(GM, 'easy'), K(24, ':', 3)],
        film: [
          sc('Drie kinderen sparen: 6, 8 en 10 euro.', 'blokken', { stapels: [6, 8, 10], gelijk: false }),
          sc('Eerlijk delen: wie te veel heeft, geeft aan wie te weinig heeft.', 'blokken', { stapels: [7, 8, 9], gelijk: false }),
          sc('Nu heeft iedereen 8. Dat is het gemiddelde.', 'blokken', { stapels: [8, 8, 8], gelijk: true }, J('Hoeveel heeft ieder kind na eerlijk delen?', ['8', '6', '10'], 0)),
          sc('Tel alles bij elkaar op: 24. Het zijn 3 getallen.', 'tekst', { html: '6 + 8 + 10 = <b>24</b><br>3 kinderen' }),
          sc('Deel de som door dat aantal: 24 : 3 = 8. Klopt.', 'tekst', { html: '24 : 3 = <b>8</b><br>6 &lt; 8 &lt; 10 ✓' })
        ],
        samen: [
          { stap: 'Tel alles bij elkaar op', q: N('Drie kinderen sparen 6, 8 en 10 euro. Hoeveel is dat samen?', 24, { prefix: '€', hint: 'Tel alles bij elkaar op: 6 + 8 + 10.', explain: '6 + 8 + 10 = 24.', fouten: { 8: 'Bijna! Dat is het gemiddelde. Eerst alles samen: 24.' } }) },
          { stap: 'Deel de som door dat aantal', q: N('Samen 24 euro, 3 kinderen. Hoeveel krijgt ieder kind bij eerlijk delen?', 8, { prefix: '€', hint: 'Deel de som door dat aantal: 24 : 3.', explain: '24 : 3 = 8.', fouten: { 72: 'Bijna! Eerlijk delen is delen, niet keer.', 3: 'Kijk nog eens: 24 gedeeld door 3 is groter dan 3.' } }) },
          { stap: 'Check: tussen klein en groot?', q: C('Het gemiddelde van 4, 6 en 8 is…', ['6', '18', '8'], 0, { hint: 'Tel alles bij elkaar op: 18. Deel door 3.', explain: '4 + 6 + 8 = 18; 18 : 3 = 6. Check: 6 ligt tussen 4 en 8 ✓', fouten: { 18: 'Bijna! Dat is de som. Deel die door 3.', 8: 'Kijk nog eens: het gemiddelde is niet het grootste getal.' } }) }
        ],
        check: [
          C('Het gemiddelde van 5, 9 en 7 is…', ['7', '21', '9'], 0, { hint: 'Tel alles bij elkaar op: 21. Deel door 3.', explain: '5 + 9 + 7 = 21; 21 : 3 = 7.', fouten: { 21: 'Bijna! Dat is de som. Deel die door 3.', 9: 'Kijk nog eens: het gemiddelde is niet het grootste getal.' } }),
          C('Mila heeft 4 en Noa heeft 8. Hoeveel hebben ze na eerlijk delen allebei?', ['6', '12', '4'], 0, { hint: 'Tel alles bij elkaar op: 12. Deel door 2.', explain: '12 : 2 = 6.', fouten: { 12: 'Bijna! Dat is samen. Verdeel over 2.' } }),
          C('Kan het gemiddelde van 3, 5 en 9 gelijk zijn aan 12?', ['Nee, het ligt tussen 3 en 9', 'Ja', 'Soms'], 0, { hint: 'Check: tussen klein en groot?', explain: 'Het gemiddelde ligt altijd tussen het kleinste en het grootste getal.' })
        ],
        extra: {
          film: [
            sc('Twee stapels: 2 en 4. Haal 1 van de grote en leg die erbij.', 'blokken', { stapels: [2, 4], gelijk: false }),
            sc('Nu zijn beide 3. Het gemiddelde is 3.', 'blokken', { stapels: [3, 3], gelijk: true })
          ],
          q: [G(GM, 'easy'), G(GM, 'easy'), N('Het gemiddelde van 2 en 4 is…', 3, { hint: 'Tel op: 6. Deel door 2.', explain: '6 : 2 = 3.' })]
        },
        zelf: [G(GM, 'easy'), G(GM, 'easy'), G(GM, 'medium'), N('Het gemiddelde van 10, 20 en 30 is…', 20, { hint: 'Tel op: 60. Deel door 3.', explain: '60 : 3 = 20.' }), G(GM, 'medium'), G(GM, 'medium')],
        pip: { vraag: 'Wat is het gemiddelde van 6, 8 en 10?', opties: ['8', '24', '10'], goed: 0 },
        trucs: ['G31'], verbinding: 'gemiddelde-eerlijk' },

      { id: 'gemiddelde-2', titel: 'Het gemiddelde uitrekenen', doel: 'Ik reken een gemiddelde uit met de vaste aanpak.',
        warm: [G(GM, 'easy'), K(15, '+', 18)],
        film: [
          sc('Lisa liep 4, 7 en 10 kilometer in drie dagen.', 'tekst', { html: '4 km, 7 km, 10 km' }),
          sc('Tel alles bij elkaar op: 4 + 7 + 10 = 21.', 'tekst', { html: '4 + 7 + 10 = <b>21</b>' }),
          sc('Tel hoeveel getallen het zijn: 3 dagen.', 'tekst', { html: '3 dagen' }),
          sc('Deel de som door dat aantal: 21 : 3 = 7 kilometer per dag.', 'tekst', { html: '21 : 3 = <b>7</b>' }, J('Wat is het gemiddelde van 4, 7 en 10?', ['7', '21', '10'], 0)),
          sc('Check: tussen klein en groot? 7 ligt tussen 4 en 10. Klopt!', 'tekst', { html: '4 &lt; 7 &lt; 10 ✓' })
        ],
        samen: [
          { stap: 'Tel alles bij elkaar op', q: N('Lisa liep 12, 15, 18 en 15 minuten. Hoeveel is dat samen?', 60, { hint: 'Tel alles bij elkaar op.', explain: '12 + 15 + 18 + 15 = 60.', fouten: { 45: 'Bijna! Je vergat een getal.' } }) },
          { stap: 'Tel hoeveel getallen het zijn', q: N('Hoeveel getallen zijn dit: 12, 15, 18 en 15?', 4, { hint: 'Tel ze: 4 dagen.', explain: 'Het zijn 4 getallen, dus je deelt straks door 4.', fouten: { 3: 'Bijna! Er zijn vier getallen, ook al staat de 15 twee keer.' } }) },
          { stap: 'Deel de som door dat aantal', q: N('Het gemiddelde van 12, 15, 18 en 15 is…', 15, { hint: 'Deel de som door dat aantal: 60 : 4.', explain: '60 : 4 = 15. Check: tussen klein en groot? 15 ligt tussen 12 en 18 ✓', fouten: { 20: 'Bijna! Er zijn 4 getallen, niet 3: 60 : 4.', 60: 'Kijk nog eens: je moet nog delen.' } }) }
        ],
        check: [
          N('Het gemiddelde van 20, 24, 28 en 32 is…', 26, { hint: 'Tel op: 104. Deel door 4.', explain: '104 : 4 = 26.', fouten: { 104: 'Bijna! Dat is de som. Deel door 4.', 34: 'Kijk nog eens: de som is 104, niet 136.' } }),
          N('Noa spaarde 3, 7 en 14 euro in 3 dagen. Wat is het gemiddelde per dag?', 8, { prefix: '€', hint: 'Tel op: 24. Deel door 3.', explain: '24 : 3 = 8.', fouten: { 24: 'Bijna! Dat is de som. Deel door 3.', 14: 'Kijk nog eens: het gemiddelde is niet het grootste getal.' } }),
          N('Op 5 dagen werden 9, 11, 10, 12 en 8 ijsjes verkocht. Wat is het gemiddelde?', 10, { hint: 'Tel op: 50. Deel door 5.', explain: '50 : 5 = 10.', fouten: { 50: 'Bijna! Dat is de som. Deel door 5.', 12: 'Kijk nog eens: het gemiddelde is niet het grootste getal.' } })
        ],
        extra: {
          film: [
            sc('Het gemiddelde van 2, 4 en 6. Tel op: 12.', 'tekst', { html: '2 + 4 + 6 = 12' }),
            sc('Deel door 3: 12 : 3 = 4.', 'tekst', { html: '12 : 3 = <b>4</b>' })
          ],
          q: [G(GM, 'easy'), G(GM, 'easy'), N('Het gemiddelde van 3, 5 en 7 is…', 5, { hint: 'Tel op: 15. Deel door 3.', explain: '15 : 3 = 5.' })]
        },
        zelf: [G(GM, 'medium'), G(GM, 'medium'), G(GM, 'medium'), G(GM, 'hard'), G(GM, 'hard'), N('Het gemiddelde van 61, 74, 70, 74 en 71 is…', 70, { hint: 'Tel op: 350. Deel door 5.', explain: '350 : 5 = 70.' })],
        pip: { vraag: 'Waarom deel je bij vijf getallen door 5?', opties: ['Je verdeelt de som eerlijk over 5', 'Omdat 5 mooi is', 'Dat hoeft niet'], goed: 0 },
        trucs: ['G31', 'G26'], verbinding: 'gemiddelde-eerlijk' },

      { id: 'gemiddelde-3', titel: 'Welk getal ontbreekt?', doel: 'Ik zoek een ontbrekend getal bij een gemiddelde.',
        warm: [G(GM, 'easy'), K(8, '×', 3)],
        film: [
          sc('Het gemiddelde van drie dagen is 8. Twee dagen: 6 en 8.', 'tekst', { html: '6, 8 en ?  gemiddelde 8' }),
          sc('Eerst de som: 3 dagen × gemiddeld 8 = 24 in totaal.', 'tekst', { html: '3 × 8 = <b>24</b>' }),
          sc('Tel alles bij elkaar op wat je al hebt: 6 + 8 = 14.', 'tekst', { html: '6 + 8 = 14' }),
          sc('Het ontbrekende getal is 24 − 14 = 10.', 'tekst', { html: '24 − 14 = <b>10</b>' }, J('Wat is het ontbrekende getal?', ['10', '8', '14'], 0)),
          sc('Check: tussen klein en groot? 24 : 3 = 8.', 'tekst', { html: '24 : 3 = 8 ✓' })
        ],
        samen: [
          { stap: 'Tel alles bij elkaar op', q: N('Het gemiddelde van 4 getallen is 5. Hoeveel is alles samen?', 20, { hint: 'Gemiddelde keer aantal.', explain: '4 × 5 = 20.', fouten: { 9: 'Bijna! Het is keer: 4 × 5.' } }) },
          { stap: 'Deel de som door dat aantal', q: N('Gemiddeld 8 over 3 dagen. Twee dagen: 6 en 8. Hoeveel was de derde dag?', 10, { hint: 'Totaal 24; al gehad 14.', explain: '24 − 14 = 10.', fouten: { 8: 'Bijna! Dat is het gemiddelde, niet de derde dag.', 14: 'Kijk nog eens: 14 is wat je al had.' } }) },
          { stap: 'Check: tussen klein en groot?', q: N('Het gemiddelde van 5, 7 en een getal is 7. Welk getal?', 9, { hint: 'Totaal 21. Al gehad 12.', explain: '3 × 7 = 21; 21 − 12 = 9. Check: (5 + 7 + 9) : 3 = 7 ✓', fouten: { 7: 'Bijna! Kijk naar het totaal: 21 min 12.', 12: 'Kijk nog eens: 12 is wat je al had.' } }) }
        ],
        check: [
          N('Het gemiddelde van 3 getallen is 6. Twee getallen zijn 4 en 5. Wat is het derde?', 9, { hint: 'Totaal 18; al gehad 9.', explain: '18 − 9 = 9.', fouten: { 6: 'Bijna! Dat is het gemiddelde, niet het derde getal.', 18: 'Kijk nog eens: 18 is het totaal.' } }),
          N('Noa wil gemiddeld 8 punten halen voor 4 toetsen. Ze had 7, 9 en 6. Hoeveel moet de laatste toets zijn?', 10, { hint: 'Totaal 32; al gehad 22.', explain: '4 × 8 = 32; 32 − 22 = 10.', fouten: { 8: 'Bijna! Reken met het totaal: 32 min 22.', 32: 'Kijk nog eens: 32 is het totaal.' } }),
          N('Het gemiddelde van 2 getallen is 15. Het ene is 10. Wat is het andere?', 20, { hint: 'Totaal 30.', explain: '2 × 15 = 30; 30 − 10 = 20.', fouten: { 15: 'Bijna! 15 is het gemiddelde.', 5: 'Kijk nog eens: reken met het totaal 30.' } })
        ],
        extra: {
          film: [
            sc('Twee getallen, gemiddeld 4. Samen 8. Het ene is 3.', 'tekst', { html: '2 × 4 = 8; 8 − 3 = 5' }),
            sc('Het andere getal is 5. Check: 3 + 5 = 8.', 'tekst', { html: '(3 + 5) : 2 = 4 ✓' })
          ],
          q: [G(GM, 'easy'), G(GM, 'easy'), N('Gemiddeld 4 bij 2 getallen. Het ene is 3. Het andere?', 5, { hint: 'Totaal 8.', explain: '8 − 3 = 5.' })]
        },
        zelf: [G(GM, 'medium'), N('Gemiddeld 10 bij 3 getallen. Twee zijn 8 en 9. Het derde?', 13, { hint: 'Totaal 30.', explain: '30 − 17 = 13.' }), G(GM, 'medium'), G(GM, 'hard'), G(GM, 'hard'), G(GM, 'medium')],
        pip: { vraag: 'Hoe vind je een ontbrekend getal bij een gemiddelde?', opties: ['Gemiddelde × aantal = totaal, dan aftrekken wat je hebt', 'Het gemiddelde invullen', 'Alles optellen'], goed: 0 },
        trucs: ['G31', 'X05'] },

      { id: 'gemiddelde-4', titel: 'Gemiddelde in de echte wereld', doel: 'Ik gebruik gemiddelden uit tabellen.',
        warm: [G(GM, 'easy'), K(26, '+', 28)],
        film: [
          sc('In Willemstad was het deze week 28, 30, 31, 29 en 27 graden.', 'tekst', { html: 'ma 28 · di 30 · wo 31 · do 29 · vr 27' }),
          sc('Tel alles bij elkaar op: samen 145.', 'tekst', { html: 'Totaal: <b>145</b>' }),
          sc('Tel hoeveel getallen het zijn: 5 dagen. Deel de som door dat aantal.', 'tekst', { html: '145 : 5 = <b>29</b>' }, J('Wat is het gemiddelde?', ['29', '145', '31'], 0)),
          sc('Check: tussen klein en groot? 29 ligt tussen 27 en 31.', 'tekst', { html: '27 &lt; 29 &lt; 31 ✓' })
        ],
        samen: [
          { stap: 'Tel alles bij elkaar op', q: N('Temperaturen: 28, 30, 31, 29 en 27 graden. Hoeveel is dat samen?', 145, { hint: 'Tel alles bij elkaar op.', explain: '28 + 30 + 31 + 29 + 27 = 145.', fouten: { 29: 'Bijna! Dat is het gemiddelde.' } }) },
          { stap: 'Deel de som door dat aantal', q: N('Wat is het gemiddelde van 28, 30, 31, 29 en 27 graden?', 29, { unit: 'graden', hint: '145 : 5.', explain: '145 : 5 = 29 graden.', fouten: { 145: 'Bijna! Nog delen door 5.', 31: 'Kijk nog eens: het gemiddelde is niet de hoogste dag.' } }) },
          { stap: 'Check: tussen klein en groot?', q: N('In 4 dagen verkocht de kiosk 40, 50, 60 en 50 ijsjes. Gemiddeld per dag?', 50, { hint: 'Tel op: 200. Deel door 4.', explain: '200 : 4 = 50. Check: tussen 40 en 60 ✓', fouten: { 200: 'Bijna! Nog delen door 4.', 60: 'Kijk nog eens: dat is het grootste getal.' } }) }
        ],
        check: [
          N('Drie toetsen: 6, 8 en 7 punten. Wat is het gemiddelde?', 7, { hint: 'Tel op: 21. Deel door 3.', explain: '21 : 3 = 7.', fouten: { 21: 'Bijna! Nog delen door 3.' } }),
          N('Vijf kinderen zijn 9, 10, 10, 11 en 10 jaar. Gemiddelde leeftijd?', 10, { unit: 'jaar', hint: 'Tel op: 50. Deel door 5.', explain: '50 : 5 = 10.', fouten: { 50: 'Bijna! Nog delen door 5.' } }),
          N('De spaarpot: ma € 4, di € 6, wo € 8, do € 10. Gemiddeld per dag?', 7, { prefix: '€', hint: 'Tel op: 28. Deel door 4.', explain: '28 : 4 = 7.', fouten: { 28: 'Bijna! Nog delen door 4.', 10: 'Kijk nog eens: dat is het grootste getal.' } })
        ],
        extra: {
          film: [
            sc('Twee dagen: 20 en 30 graden. Samen 50.', 'tekst', { html: '20 + 30 = 50' }),
            sc('Deel door 2: 25 graden gemiddeld.', 'tekst', { html: '50 : 2 = <b>25</b>' })
          ],
          q: [G(GM, 'easy'), G(GM, 'easy'), N('Het gemiddelde van 20 en 30 is…', 25, { hint: 'Tel op: 50. Deel door 2.', explain: '50 : 2 = 25.' })]
        },
        zelf: [G(GM, 'medium'), G(GM, 'medium'), G(GM, 'hard'), G(GM, 'hard'), N('Een bus reed 4 dagen 60, 70, 80 en 90 km. Gemiddeld per dag?', 75, { unit: 'km', hint: 'Tel op: 300. Deel door 4.', explain: '300 : 4 = 75.' }), G(GM, 'medium')],
        pip: { vraag: 'Waarom is het gemiddelde van een week nuttig?', opties: ['Het laat zien hoe het meestal ging', 'Het is altijd het hoogste getal', 'Het is de som'], goed: 0 },
        trucs: ['G31', 'M23'], verbinding: 'gemiddelde-eerlijk' },

      { id: 'gemiddelde-5', titel: 'Slim schatten bij gemiddelden', doel: 'Ik schat een gemiddelde en controleer het.',
        warm: [G(GM, 'easy'), K(30, '+', 40)],
        film: [
          sc('Getallen: 6, 7, 8. Wat is het gemiddelde ongeveer? Kijk naar het midden.', 'tekst', { html: '6 · 7 · 8 → ongeveer <b>7</b>' }),
          sc('Eén heel groot getal trekt het gemiddelde omhoog: 6, 7 en 17.', 'tekst', { html: '6 + 7 + 17 = 30; 30 : 3 = <b>10</b>' }),
          sc('Check: tussen klein en groot? 10 ligt tussen 6 en 17. Ja.', 'tekst', { html: '6 &lt; 10 &lt; 17 ✓' }, J('Kan het gemiddelde van 6, 7 en 17 gelijk zijn aan 20?', ['Nee', 'Ja'], 0)),
          sc('Staan de getallen gelijkmatig? Dan is het midden het gemiddelde.', 'tekst', { html: '10, 20, 30 → 20' })
        ],
        samen: [
          { stap: 'Check: tussen klein en groot?', q: C('Welk getal kan het gemiddelde zijn van 6, 7 en 8?', ['7', '9', '3'], 0, { hint: 'Check: tussen klein en groot?', explain: '7 ligt tussen 6 en 8.', fouten: { 9: 'Bijna! 9 is groter dan alle getallen.', 3: 'Kijk nog eens: 3 is kleiner dan alle getallen.' } }) },
          { stap: 'Tel alles bij elkaar op', q: N('Wat is het gemiddelde van 6, 7 en 17?', 10, { hint: 'Tel op: 30.', explain: '30 : 3 = 10.', fouten: { 7: 'Bijna! Het grote getal telt mee.', 30: 'Kijk nog eens: nog delen door 3.' } }) },
          { stap: 'Deel de som door dat aantal', q: N('Wat is het gemiddelde van 100, 100 en 100?', 100, { hint: 'Tel op: 300. Deel door 3.', explain: '300 : 3 = 100.', fouten: { 300: 'Bijna! Nog delen door 3.' } }) }
        ],
        check: [
          C('Welk getal kan het gemiddelde zijn van 10, 12 en 20?', ['14', '21', '9'], 0, { hint: 'Check: tussen klein en groot?', explain: '14 ligt tussen 10 en 20.', fouten: { 21: 'Bijna! 21 is groter dan alle getallen.' } }),
          N('Wat is het gemiddelde van 9, 9, 9 en 9?', 9, { hint: 'Gelijke getallen: het gemiddelde is hetzelfde.', explain: '36 : 4 = 9.', fouten: { 36: 'Bijna! Nog delen door 4.' } }),
          N('Wat is het gemiddelde van 2, 4 en 12?', 6, { hint: 'Tel op: 18.', explain: '18 : 3 = 6.', fouten: { 4: 'Bijna! Het grote getal 12 trekt het omhoog.', 18: 'Kijk nog eens: nog delen door 3.' } })
        ],
        extra: {
          film: [
            sc('Twee even grote stapels: 5 en 5. Het gemiddelde is 5.', 'blokken', { stapels: [5, 5], gelijk: true }),
            sc('Een stapel van 5 en een van 7: gemiddeld 6, in het midden.', 'blokken', { stapels: [5, 7], gelijk: false })
          ],
          q: [G(GM, 'easy'), G(GM, 'easy'), N('Het gemiddelde van 5 en 7 is…', 6, { hint: 'Tel op: 12. Deel door 2.', explain: '12 : 2 = 6.' })]
        },
        zelf: [G(GM, 'medium'), G(GM, 'hard'), G(GM, 'hard'), G(GM, 'hard'), G(GM, 'medium'), G(GM, 'medium')],
        pip: { vraag: 'Waar ligt het gemiddelde van 6, 7 en 17?', opties: ['Tussen 6 en 17', 'Boven 17', 'Onder 6'], goed: 0 },
        trucs: ['G31', 'G26', 'X01'], verbinding: 'gemiddelde-eerlijk' }
    ],
    proef: { n: 10, gen: ['rekenen/gemiddelde'], mix: ['rekenen/grafiek', 'rekenen/plusmin'], items: [
      N('Het gemiddelde van 6, 8 en 10 is…', 8, { hint: 'Tel op en deel door 3.', explain: '24 : 3 = 8.' }),
      N('Het gemiddelde van 12, 15, 18 en 15 is…', 15, { hint: 'Tel op: 60. Deel door 4.', explain: '60 : 4 = 15.' }),
      N('Gemiddeld 8 over 3 dagen. Twee dagen: 6 en 8. De derde dag?', 10, { hint: 'Totaal 24.', explain: '24 − 14 = 10.' }),
      N('Wat is het gemiddelde van 28, 30, 31, 29 en 27 graden?', 29, { hint: 'Tel op: 145.', explain: '145 : 5 = 29.' }),
      C('Welk getal kan het gemiddelde zijn van 10, 12 en 20?', ['14', '21', '9'], 0, { hint: 'Tussen klein en groot.', explain: '14 ligt tussen 10 en 20.' }),
      N('Wat is het gemiddelde van 2, 4 en 12?', 6, { hint: 'Tel op: 18.', explain: '18 : 3 = 6.' })
    ] }
  }));

  // ===================================================== TABELLEN EN GRAFIEKEN
  const GF = 'rekenen/grafiek';
  const fruit = { type: 'staaf', punten: [[0, 12], [1, 18], [2, 6], [3, 9]], xl: ['banaan', 'mango', 'aardbei', 'appel'], yl: [0, 5, 10, 15, 20], titel: 'Lievelingsfruit van groep 6' };
  const temp = (n) => ({ type: 'lijn', punten: [[0, 27], [1, 29], [2, 31], [3, 32], [4, 30]].slice(0, n), xl: ['8u', '10u', '12u', '14u', '16u'], yl: [26, 28, 30, 32], titel: 'Temperatuur op Curaçao (°C)' });
  HINT = 'Lees de titel en kijk naar de assen.';
  registerLes('rekenen/grafiek', FADE({
    aanpak: {
      naam: 'De Grafiek-aanpak',
      ezel: 'Titel – Assen – Hokje – Lees',   // eigen ezelsbrug
      stappen: ['Lees de titel', 'Kijk naar de assen', 'Wat is één hokje waard?', 'Lees af en reken'],
      voorbeeld: { som: 'Staafdiagram: lievelingsfruit', regels: ['Lees de titel: lievelingsfruit van groep 6', 'Kijk naar de assen: onder fruit, links aantal kinderen', 'Wat is één hokje waard? Stappen van 5', 'Lees af en reken: mango 18, aardbei 6 → verschil 12'] }
    },
    lessen: [
      { id: 'grafiek-1', titel: 'Een tabel lezen', doel: 'Ik lees een tabel met rijen en kolommen.',
        warm: [G(GF, 'easy'), K(17, '+', 14)],
        film: [
          html('In de kantine zijn ijsjes verkocht. Lees de titel van de tabel.', '<b>Verkochte ijsjes</b><table border="1" cellpadding="6"><tr><th></th><th>ma</th><th>di</th><th>wo</th><th>do</th><th>vr</th></tr><tr><td>ijsjes</td><td>17</td><td>14</td><td>10</td><td>8</td><td>19</td></tr></table>'),
          html('Kijk naar de assen: bovenaan de dagen, links wat er verkocht is.', 'rij = <b>ijsjes</b><br>kolom = <b>dag</b>'),
          html('Lees af en reken: op vrijdag 19. Dat is het meest.', 'meeste: <b>vrijdag (19)</b>', J('Op welke dag is het minst verkocht?', ['donderdag', 'vrijdag', 'maandag'], 0)),
          html('Vrijdag min donderdag: 19 − 8 = 11 ijsjes.', '19 − 8 = <b>11</b>'),
          html('Samen 68 ijsjes in de week.', 'totaal: <b>68</b>')
        ],
        samen: [
          { stap: 'Lees de titel', q: N('Hoeveel ijsjes zijn er op dinsdag verkocht? (ma 17, di 14, wo 10, do 8, vr 19)', 14, { hint: 'Lees de titel en zoek de kolom dinsdag.', explain: 'Dinsdag: 14.', fouten: { 17: 'Bijna! Dat is maandag.' } }) },
          { stap: 'Kijk naar de assen', q: N('Hoeveel meer ijsjes op vrijdag (19) dan op woensdag (10)?', 9, { hint: 'Lees af en reken: 19 − 10.', explain: '19 − 10 = 9.', fouten: { 29: 'Bijna! “Meer” is een verschil: min.', 19: 'Kijk nog eens: reken het verschil uit.' } }) },
          { stap: 'Lees af en reken', q: N('Hoeveel ijsjes zijn er in de hele week verkocht? (17, 14, 10, 8, 19)', 68, { hint: 'Tel alles op.', explain: '17 + 14 + 10 + 8 + 19 = 68.', fouten: { 58: 'Bijna! Tel nog eens alle dagen op.' } }) }
        ],
        check: [
          N('In een tabel staan op ma 12, di 15 en wo 9. Op welke dag is het meeste? Geef het aantal.', 15, { hint: 'Lees af: welk getal is het grootst?', explain: 'Dinsdag, 15.', fouten: { 12: 'Bijna! 15 is groter dan 12.' } }),
          N('Maandag 17 en donderdag 8 ijsjes. Hoeveel minder op donderdag?', 9, { hint: 'Lees af en reken: 17 − 8.', explain: '17 − 8 = 9.', fouten: { 25: 'Bijna! “Minder” is een verschil: min.' } }),
          C('In welke rij staat de naam van de dagen?', ['Bovenste rij', 'Onderste rij', 'Beide'], 0, { hint: 'Lees de titel en kijk naar de assen.', explain: 'De dagen staan bovenaan, de aantallen daaronder.' })
        ],
        extra: { film: [html('Een kleine tabel: 2 appels op ma, 3 op di.', 'ma 2 · di 3'), html('Samen: 2 + 3 = 5 appels.', '2 + 3 = 5')], q: [G(GF, 'easy'), G(GF, 'easy'), N('Ma 2 appels, di 3 appels. Samen?', 5, { hint: 'Tel op.', explain: '2 + 3 = 5.' })] },
        zelf: [G(GF, 'easy'), G(GF, 'easy'), G(GF, 'medium'), G(GF, 'medium'), G(GF, 'medium'), G(GF, 'medium')],
        pip: { vraag: 'Wat kijk je eerst in een tabel?', opties: ['De titel en de koppen', 'Het laatste getal', 'Niets'], goed: 0 },
        trucs: ['M23'], verbinding: 'tabel-grafiek' },

      { id: 'grafiek-2', titel: 'Een staafdiagram lezen', doel: 'Ik lees af wat een staaf waard is.',
        warm: [G(GF, 'easy'), K(18, '−', 6)],
        film: [
          sc('Lees de titel: lievelingsfruit van groep 6.', 'grafiek', fruit),
          sc('Kijk naar de assen: onder het fruit, links het aantal kinderen.', 'grafiek', fruit),
          sc('Wat is één hokje waard? De stappen zijn 5.', 'grafiek', fruit, J('Een staaf is tussen 15 en 20, bij mango. Wat lees je af?', ['18', '15', '20'], 0)),
          sc('Lees af en reken: mango 18, aardbei 6. Verschil 12.', 'grafiek', fruit),
          sc('Samen: 12 + 18 + 6 + 9 = 45 kinderen.', 'grafiek', fruit)
        ],
        samen: [
          { stap: 'Wat is één hokje waard?', q: N('In de grafiek is de staaf van banaan 12. Hoeveel kinderen kiezen banaan?', 12, { unit: 'kinderen', hint: 'Wat is één hokje waard? Lees links af.', explain: 'Banaan: 12.', fouten: { 10: 'Bijna! De staaf gaat verder dan 10.', 15: 'Kijk nog eens: de staaf blijft onder 15.' } }) },
          { stap: 'Lees af en reken', q: N('Mango 18, aardbei 6. Hoeveel meer kinderen kiezen mango?', 12, { hint: 'Verschil bepalen: 18 − 6.', explain: '18 − 6 = 12.', fouten: { 24: 'Bijna! “Meer” is een verschil: min.' } }) },
          { stap: 'Lees af en reken', q: N('Banaan 12, mango 18, aardbei 6, appel 9. Hoeveel kinderen zijn er samen?', 45, { hint: 'Tel alles bij elkaar op.', explain: '12 + 18 + 6 + 9 = 45.', fouten: { 35: 'Bijna! Tel nog eens alle vier op.' } }) }
        ],
        check: [
          N('Een staaf is net boven 10, bij 13. De stappen zijn 5. Hoeveel is dat?', 13, { hint: 'Wat is één hokje waard? Tel 3 boven 10.', explain: '10 + 3 = 13.', fouten: { 15: 'Bijna! De staaf haalt de 15 niet.' } }),
          N('Appel 9 en banaan 12. Hoeveel minder kinderen kiezen appel?', 3, { hint: 'Lees af en reken: 12 − 9.', explain: '12 − 9 = 3.', fouten: { 21: 'Bijna! “Minder” is een verschil: min.' } }),
          C('Welk fruit kiezen de meeste kinderen?', ['mango', 'banaan', 'appel'], 0, { hint: 'De hoogste staaf.', explain: 'Mango is het hoogst: 18.', fouten: { banaan: 'Bijna! De mango-staaf is hoger.' } })
        ],
        extra: { film: [sc('Een staaf met 3 blokjes hoog is 3.', 'blokken', { rijen: 3, kolommen: 1, kleur: 'a' }), sc('Een staaf met 5 blokjes is 5. Lees af.', 'blokken', { rijen: 5, kolommen: 1, kleur: 'a' })], q: [G(GF, 'easy'), G(GF, 'easy'), K(5, '−', 3)] },
        zelf: [G(GF, 'easy'), G(GF, 'medium'), G(GF, 'medium'), G(GF, 'medium'), G(GF, 'hard'), G(GF, 'hard')],
        pip: { vraag: 'Een staaf eindigt tussen 15 en 20. Wat doe je?', opties: ['Kijk hoeveel hokjes erboven, en lees af', 'Neem altijd 20', 'Neem altijd 15'], goed: 0 },
        trucs: ['M23'], verbinding: 'tabel-grafiek' },

      { id: 'grafiek-3', titel: 'Beelddiagram en cirkeldiagram', doel: 'Ik lees een beeld- en cirkeldiagram.',
        warm: [G(GF, 'easy'), K(5, '×', 2)],
        film: [
          html('Een beelddiagram: één plaatje is 2 kinderen. Let op de sleutel!', '🙂 = 2 kinderen<br>mango: 🙂🙂🙂🙂🙂'),
          html('Lees af en reken: 5 plaatjes × 2 = 10 kinderen.', '5 × 2 = <b>10</b>', J('Een plaatje is 2 kinderen. Er staan 4 plaatjes. Hoeveel kinderen?', ['8', '4', '6'], 0)),
          sc('Een cirkeldiagram deelt de groep in stukken. Een kwart is 1 van 4.', 'taart', { n: 4, kleur: [0] }),
          sc('De helft koos mango: 2 van de 4 stukken. Dat is 12 kinderen.', 'taart', { n: 4, kleur: [0, 1] }),
          sc('Lees af en reken: 24 : 2 = 12 kinderen.', 'taart', { n: 4, kleur: [0, 1] })
        ],
        samen: [
          { stap: 'Lees de titel', q: N('Beelddiagram: 🙂 = 2 kinderen. Bij appel staan 3 plaatjes. Hoeveel kinderen?', 6, { hint: 'Kijk naar de sleutel: één plaatje is 2.', explain: '3 × 2 = 6.', fouten: { 3: 'Bijna! Eén plaatje is 2 kinderen.' } }) },
          { stap: 'Wat is één hokje waard?', q: N('Cirkeldiagram, 24 kinderen. De helft kiest mango. Hoeveel kinderen?', 12, { hint: 'Helft is delen door 2.', explain: '24 : 2 = 12.', fouten: { 48: 'Bijna! De helft is delen door 2.' } }) },
          { stap: 'Lees af en reken', q: N('Cirkeldiagram, 24 kinderen. Een kwart kiest banaan. Hoeveel kinderen?', 6, { hint: 'Een kwart is delen door 4.', explain: '24 : 4 = 6.', fouten: { 12: 'Bijna! Dat is de helft. Een kwart is delen door 4.' } }) }
        ],
        check: [
          N('🙂 = 5 kinderen. Er staan 4 plaatjes. Hoeveel kinderen?', 20, { hint: 'Wat is één plaatje waard? 5.', explain: '4 × 5 = 20.', fouten: { 9: 'Bijna! Het is keer, niet plus.' } }),
          N('Cirkeldiagram, 20 kinderen. De helft kiest voetbal. Hoeveel kinderen?', 10, { hint: 'Delen door 2.', explain: '20 : 2 = 10.', fouten: { 5: 'Bijna! Dat is een kwart.' } }),
          C('Een cirkeldiagram heeft 4 gelijke stukken. 1 stuk is…', ['een kwart', 'de helft', 'drie kwart'], 0, { hint: 'Hoeveel gelijke stukken?', explain: '1 van 4 is een kwart.' })
        ],
        extra: { film: [html('Eén plaatje is 1. Tel de plaatjes: 3.', '🙂🙂🙂 = 3'), html('Eén plaatje is 2? Dan is het 6.', '3 × 2 = 6')], q: [G(GF, 'easy'), G(GF, 'easy'), K(3, '×', 2)] },
        zelf: [G(GF, 'medium'), G(GF, 'medium'), N('🙂 = 10 kinderen en er staan 3 plaatjes. Hoeveel kinderen?', 30, { hint: 'Kijk naar de sleutel.', explain: '3 × 10 = 30.' }), G(GF, 'medium'), G(GF, 'hard'), G(GF, 'hard')],
        pip: { vraag: 'Wat kijk je eerst bij een beelddiagram?', opties: ['Wat één plaatje waard is', 'Hoeveel plaatjes er in totaal zijn', 'De kleur'], goed: 0 },
        trucs: ['M23', 'B07'], verbinding: 'tabel-grafiek' },

      { id: 'grafiek-4', titel: 'Een lijngrafiek vertelt een verhaal', doel: 'Ik lees een lijngrafiek als een verhaal.',
        warm: [G(GF, 'easy'), K(32, '−', 27)],
        film: [
          sc('Lees de titel: de temperatuur op Curaçao.', 'grafiek', temp(1)),
          sc('Om 8 uur is het 27 graden. Om 10 uur 29.', 'grafiek', temp(2)),
          sc('De lijn stijgt: het wordt warmer. Om 14 uur is het 32 graden.', 'grafiek', temp(4), J('Wanneer is het het warmst?', ['14 uur', '8 uur', '16 uur'], 0)),
          sc('Daarna daalt de lijn: om 16 uur is het 30.', 'grafiek', temp(5)),
          sc('Lees af en reken: van 8 naar 14 uur wordt het 5 graden warmer.', 'grafiek', temp(5))
        ],
        samen: [
          { stap: 'Kijk naar de assen', q: N('Hoeveel graden is het om 12 uur? (8u 27, 10u 29, 12u 31, 14u 32, 16u 30)', 31, { hint: 'Zoek 12u onderaan.', explain: 'Om 12 uur: 31.', fouten: { 29: 'Bijna! Dat is 10 uur.' } }) },
          { stap: 'Wat is één hokje waard?', q: N('Hoeveel graden warmer is het om 14 uur (32) dan om 8 uur (27)?', 5, { hint: 'Lees af en reken: 32 − 27.', explain: '32 − 27 = 5.', fouten: { 59: 'Bijna! Het verschil is min.' } }) },
          { stap: 'Lees af en reken', q: C('Wat betekent een dalende lijn?', ['Het wordt kouder', 'Het wordt warmer', 'Het blijft gelijk'], 0, { hint: 'Daalt de lijn: lager getal.', explain: 'Een dalende lijn betekent: de waarde wordt kleiner.', fouten: { 'Het wordt warmer': 'Bijna! Dalen is lager worden.' } }) }
        ],
        check: [
          N('Om 16 uur is het 30 graden, om 14 uur 32. Hoeveel graden kouder?', 2, { hint: 'Lees af en reken: 32 − 30.', explain: '32 − 30 = 2.', fouten: { 62: 'Bijna! Het verschil is min.' } }),
          C('Een lijn die vlak blijft betekent…', ['het blijft gelijk', 'het stijgt', 'het daalt'], 0, { hint: 'Kijk naar de lijn.', explain: 'Vlak: de waarde verandert niet.' }),
          N('Bij de bakker staan 20, 25 en 30 broodjes op ma, di en wo. Hoeveel meer op woensdag dan maandag?', 10, { hint: 'Verschil: 30 − 20.', explain: '30 − 20 = 10.', fouten: { 50: 'Bijna! Meer is een verschil: min.' } })
        ],
        extra: { film: [sc('Een lijn die omhoog gaat: stijgen.', 'grafiek', temp(2)), sc('Een lijn die omlaag gaat: dalen.', 'grafiek', temp(5))], q: [G(GF, 'easy'), G(GF, 'easy'), K(30, '−', 28)] },
        zelf: [G(GF, 'medium'), G(GF, 'medium'), G(GF, 'hard'), G(GF, 'hard'), G(GF, 'medium'), G(GF, 'hard')],
        pip: { vraag: 'Wat vertelt een stijgende lijn?', opties: ['Het wordt meer', 'Het wordt minder', 'Niets'], goed: 0 },
        trucs: ['M23', 'G32'], verbinding: 'grafiek-verhaal' },

      { id: 'grafiek-5', titel: 'Vergelijken en rekenen met grafieken', doel: 'Ik beantwoord vragen over grafieken.',
        warm: [G(GF, 'easy'), K(12, '+', 18)],
        film: [
          sc('Lees de titel en kijk naar de assen. Dan pas de vraag.', 'grafiek', fruit),
          sc('Hoeveel meer kiest mango dan appel? 18 − 9 = 9.', 'grafiek', fruit, J('Hoeveel meer is mango dan appel?', ['9', '27', '3'], 0)),
          sc('Hoeveel samen banaan en appel? 12 + 9 = 21.', 'grafiek', fruit),
          sc('Past het antwoord? Het totaal is 45, dus 21 kan.', 'grafiek', fruit)
        ],
        samen: [
          { stap: 'Lees de titel', q: N('Hoeveel kinderen kiezen mango of appel samen? (mango 18, appel 9)', 27, { hint: 'Tel op.', explain: '18 + 9 = 27.', fouten: { 9: 'Bijna! Samen is plus.' } }) },
          { stap: 'Lees af en reken', q: N('Hoeveel kinderen kiezen niet mango? (45 in totaal, mango 18)', 27, { hint: '45 − 18.', explain: '45 − 18 = 27.', fouten: { 63: 'Bijna! Niet mango is min.' } }) },
          { stap: 'Lees af en reken', q: C('Hoeveel is de aardbeien-staaf als die de helft van de banaan-staaf is? (banaan 12)', ['6', '24', '12'], 0, { hint: 'De helft van 12.', explain: '12 : 2 = 6.', fouten: { 24: 'Bijna! De helft is delen door 2.' } }) }
        ],
        check: [
          N('Banaan 12 en aardbei 6. Hoeveel kinderen samen?', 18, { hint: 'Tel op.', explain: '12 + 6 = 18.' }),
          N('Mango 18 en banaan 12. Hoeveel meer is mango?', 6, { hint: '18 − 12.', explain: '18 − 12 = 6.', fouten: { 30: 'Bijna! Meer is een verschil.' } }),
          C('Als je een grafiek leest, wat doe je eerst?', ['Titel en assen lezen', 'Het hoogste getal kiezen', 'Gokken'], 0, { hint: 'Titel – Assen – Hokje – Lees.', explain: 'Altijd eerst de titel en de assen.' })
        ],
        extra: { film: [html('Twee getallen uit een grafiek: 5 en 3.', '5 · 3'), html('Verschil: 5 − 3 = 2.', '5 − 3 = 2')], q: [G(GF, 'easy'), G(GF, 'easy'), K(5, '−', 3)] },
        zelf: [G(GF, 'medium'), G(GF, 'medium'), G(GF, 'hard'), G(GF, 'hard'), G(GF, 'hard'), G(GF, 'medium')],
        pip: { vraag: 'Wat zegt “hoeveel meer” in een grafiek?', opties: ['Reken het verschil: min', 'Tel alles op', 'Neem het grootste'], goed: 0 },
        trucs: ['M23', 'X01'], verbinding: 'tabel-grafiek' }
    ],
    proef: { n: 10, gen: ['rekenen/grafiek'], mix: ['rekenen/gemiddelde', 'rekenen/plusmin'], items: [
      N('Ma 17, di 14, wo 10, do 8, vr 19 ijsjes. Hoeveel samen?', 68, { hint: 'Tel op.', explain: '68.' }),
      N('Mango 18 en aardbei 6 kinderen. Hoeveel meer is mango?', 12, { hint: 'Verschil.', explain: '18 − 6 = 12.' }),
      N('🙂 = 2 kinderen en er staan 5 plaatjes. Hoeveel kinderen?', 10, { hint: 'Sleutel lezen.', explain: '5 × 2 = 10.' }),
      N('Cirkeldiagram van 24 kinderen. Een kwart kiest banaan. Hoeveel?', 6, { hint: 'Delen door 4.', explain: '24 : 4 = 6.' }),
      N('Om 8 uur 27 graden en om 14 uur 32. Hoeveel warmer?', 5, { hint: 'Verschil.', explain: '32 − 27 = 5.' }),
      C('Een dalende lijn betekent…', ['het wordt minder', 'het wordt meer', 'niets'], 0, { hint: 'Lager worden.', explain: 'Dalen is minder worden.' })
    ] }
  }));

  // ===================================================== WEEGSCHAAL
  const BA = 'rekenen/balans';
  HINT = 'Reken eerst de linkerkant uit.';
  registerLes('rekenen/balans', FADE({
    aanpak: {
      naam: 'De Evenwicht-aanpak',
      ezel: 'Links – Rechts – Gelijk – Check',   // eigen ezelsbrug
      stappen: ['Reken de linkerkant uit', 'Reken de rechterkant uit', 'Maak beide kanten gelijk', 'Check: evenveel?'],
      voorbeeld: { som: '5 + 3 = ? + 2', regels: ['Reken de linkerkant uit: 5 + 3 = 8', 'Reken de rechterkant uit: ? + 2', 'Maak beide kanten gelijk: ? = 6', 'Check: evenveel? 6 + 2 = 8 ✓'] }
    },
    lessen: [
      { id: 'balans-1', titel: 'In balans: links is rechts', doel: 'Ik maak twee kanten even zwaar.',
        warm: [G(BA, 'easy'), K(5, '+', 3)],
        film: [
          html('Een weegschaal is in balans als links en rechts evenveel wegen.', '<b>5 + 3</b> ⚖️ <b>? + 2</b>'),
          html('Reken de linkerkant uit: 5 + 3 = 8.', 'links = <b>8</b>'),
          html('Maak beide kanten gelijk: rechts moet ook 8. Wat plus 2 is 8?', '? + 2 = 8', J('Wat plus 2 is 8?', ['6', '10', '8'], 0)),
          html('Check: evenveel? 6 + 2 = 8. In balans!', '8 = 8 ✓')
        ],
        samen: [
          { stap: 'Reken de linkerkant uit', q: N('5 + 3 = ? + 2. Hoeveel is links?', 8, { hint: 'Reken de linkerkant uit.', explain: '5 + 3 = 8.' }) },
          { stap: 'Maak beide kanten gelijk', q: N('5 + 3 = ? + 2. Welk getal moet er staan?', 6, { hint: 'Rechts moet ook 8: wat plus 2?', explain: '6 + 2 = 8.', fouten: { 8: 'Bijna! 8 + 2 is 10, links is 8.', 10: 'Kijk nog eens: 10 + 2 is 12.' } }) },
          { stap: 'Check: evenveel?', q: N('9 + 4 = ? + 3. Welk getal?', 10, { hint: 'Links is 13. Rechts ook 13: 10 + 3.', explain: '9 + 4 = 13; 10 + 3 = 13. Check: evenveel? ✓', fouten: { 13: 'Bijna! 13 + 3 is 16, links is 13.' } }) }
        ],
        check: [
          N('6 + 6 = ? + 4', 8, { hint: 'Reken de linkerkant uit: 12.', explain: '12 − 4 = 8.', fouten: { 12: 'Bijna! 12 + 4 is 16.' } }),
          N('10 + 5 = 8 + ?', 7, { hint: 'Links 15, rechts 8 + ?.', explain: '15 − 8 = 7.', fouten: { 15: 'Bijna! 8 + 15 is veel te veel.' } }),
          C('Links 7 + 3, rechts 5 + ?. Welk getal maakt het in balans?', ['5', '3', '10'], 0, { hint: 'Links is 10. Wat plus 5 is 10?', explain: '5 + 5 = 10.' })
        ],
        extra: { film: [html('Links 2 + 2, rechts ? + 1.', '4 = ? + 1'), html('Rechts: 3 + 1 = 4. In balans.', '3 + 1 = 4 ✓')], q: [G(BA, 'easy'), G(BA, 'easy'), N('2 + 2 = ? + 1', 3, { hint: 'Links is 4.', explain: '3 + 1 = 4.' })] },
        zelf: [G(BA, 'easy'), G(BA, 'easy'), G(BA, 'medium'), G(BA, 'medium'), G(BA, 'medium'), G(BA, 'hard')],
        pip: { vraag: 'Wanneer is een weegschaal in balans?', opties: ['Als links en rechts evenveel zijn', 'Als links groter is', 'Als er iets op ligt'], goed: 0 },
        trucs: ['X01'], verbinding: 'plus-min-omkeren' },
      { id: 'balans-2', titel: 'Het ontbrekende getal', doel: 'Ik zoek het getal dat in balans maakt.',
        warm: [G(BA, 'easy'), K(15, '−', 7)],
        film: [
          html('Welk getal ontbreekt? ? + 7 = 15. Reken de linkerkant uit: niet mogelijk.', '? + 7 = 15'),
          html('Maak beide kanten gelijk: 15 min 7 is wat er ontbreekt.', '15 − 7 = <b>8</b>', J('Wat is ? + 7 = 15?', ['8', '22', '7'], 0)),
          html('Check: evenveel? 8 + 7 = 15 ✓.', '8 + 7 = 15 ✓')
        ],
        samen: [
          { stap: 'Maak beide kanten gelijk', q: N('? + 7 = 15', 8, { hint: '15 − 7.', explain: '15 − 7 = 8.', fouten: { 22: 'Bijna! Je zoekt wat erbij moet: min.' } }) },
          { stap: 'Maak beide kanten gelijk', q: N('20 − ? = 12', 8, { hint: '20 min wat is 12?', explain: '20 − 8 = 12.', fouten: { 32: 'Bijna! Je zoekt wat eraf gaat.' } }) },
          { stap: 'Check: evenveel?', q: N('? × 4 = 36', 9, { hint: '36 : 4.', explain: '9 × 4 = 36. Check: evenveel? ✓', fouten: { 144: 'Bijna! Keer en deel zijn elkaars omgekeerde.' } }) }
        ],
        check: [N('? + 12 = 30', 18, { hint: '30 − 12.', explain: '30 − 12 = 18.', fouten: { 42: 'Bijna! Je zoekt wat erbij moet: min.' } }), N('50 − ? = 35', 15, { hint: '50 − 35.', explain: '50 − 15 = 35.' }), N('? × 5 = 45', 9, { hint: '45 : 5.', explain: '9 × 5 = 45.', fouten: { 225: 'Bijna! Het is delen.' } })],
        extra: { film: [html('? + 1 = 3.', '3 − 1 = 2'), html('Check: 2 + 1 = 3 ✓', '2 + 1 = 3')], q: [G(BA, 'easy'), G(BA, 'easy'), N('? + 1 = 3', 2, { hint: '3 − 1.', explain: '2.' })] },
        zelf: [G(BA, 'medium'), G(BA, 'medium'), N('? − 6 = 9', 15, { hint: '9 + 6.', explain: '15 − 6 = 9.' }), G(BA, 'medium'), G(BA, 'hard'), G(BA, 'hard')],
        pip: { vraag: 'Hoe vind je ? in ? + 7 = 15?', opties: ['15 − 7', '15 + 7', '7 − 15'], goed: 0 },
        trucs: ['G19', 'T23'], verbinding: 'keer-deel-omkeren' },
      { id: 'balans-3', titel: 'Sommen aan beide kanten', doel: 'Ik reken beide kanten uit en vergelijk.',
        warm: [G(BA, 'easy'), K(4, '×', 9)],
        film: [
          html('Links ligt 4 × 9 + 11. Reken de linkerkant uit.', '4 × 9 + 11 = 36 + 11 = <b>47</b>'),
          html('Rechts ligt ? + 20. Maak beide kanten gelijk.', '? + 20 = 47', J('Wat is ? + 20 = 47?', ['27', '67', '20'], 0)),
          html('Check: evenveel? 27 + 20 = 47 ✓.', '27 + 20 = 47')
        ],
        samen: [
          { stap: 'Reken de linkerkant uit', q: N('Links: 4 × 9 + 11. Hoeveel is dat?', 47, { hint: 'Eerst keer, dan plus.', explain: '36 + 11 = 47.', fouten: { 135: 'Bijna! Eerst 4 × 9, dan + 11.' } }) },
          { stap: 'Maak beide kanten gelijk', q: N('4 × 9 + 11 = ? + 20', 27, { hint: '47 − 20.', explain: '47 − 20 = 27.', fouten: { 67: 'Bijna! Je zoekt wat erbij moet.' } }) },
          { stap: 'Check: evenveel?', q: N('3 × 6 = ? + 8', 10, { hint: 'Links is 18.', explain: '18 − 8 = 10.', fouten: { 26: 'Bijna! Je zoekt wat erbij moet.' } }) }
        ],
        check: [N('5 × 4 = ? + 12', 8, { hint: 'Links is 20.', explain: '20 − 12 = 8.' }), N('2 × 8 + 4 = ? × 4', 5, { hint: 'Links is 20.', explain: '20 : 4 = 5.', fouten: { 80: 'Bijna! Het is delen.' } }), N('100 − 40 = ? + 35', 25, { hint: 'Links is 60.', explain: '60 − 35 = 25.' })],
        extra: { film: [html('Links: 2 + 2 + 2 = 6.', '= 6'), html('Rechts: 3 × ? = 6, dus ? = 2.', '3 × 2 = 6')], q: [G(BA, 'easy'), G(BA, 'easy'), N('3 × ? = 6', 2, { hint: '6 : 3.', explain: '2.' })] },
        zelf: [G(BA, 'medium'), G(BA, 'hard'), G(BA, 'hard'), N('9 + 9 = ? × 3', 6, { hint: '18 : 3.', explain: '6 × 3 = 18.' }), G(BA, 'hard'), G(BA, 'hard')],
        pip: { vraag: 'Wat doe je eerst bij 4 × 9 + 11 = ? + 20?', opties: ['De linkerkant uitrekenen', 'Raden', 'Rechts 20 optellen'], goed: 0 },
        trucs: ['G19', 'T33'], verbinding: 'keer-deel-omkeren' }
    ],
    proef: { n: 10, gen: ['rekenen/balans'], mix: ['rekenen/plusmin', 'rekenen/tafels'], items: [N('5 + 3 = ? + 2', 6, { hint: 'Links is 8.', explain: '6 + 2 = 8.' }), N('? + 7 = 15', 8, { hint: '15 − 7.', explain: '8.' }), N('? × 4 = 36', 9, { hint: '36 : 4.', explain: '9.' }), N('4 × 9 + 11 = ? + 20', 27, { hint: 'Links 47.', explain: '47 − 20 = 27.' })] }
  }));

  // ===================================================== SORTEERBAND (GETALLEN)
  const SG = 'rekenen/sorteergetal';
  HINT = 'Lees de regel en kijk naar het laatste cijfer.';
  registerLes('rekenen/sorteergetal', FADE({
    aanpak: {
      naam: 'De Sorteer-aanpak',
      ezel: 'Regel – Cijfer – Test – Check',   // eigen ezelsbrug
      stappen: ['Lees de regel', 'Kijk naar het laatste cijfer', 'Test met een tafelsom', 'Check de uitzondering'],
      voorbeeld: { som: 'Is 3476 even of oneven?', regels: ['Lees de regel: even = deelbaar door 2', 'Kijk naar het laatste cijfer: 6', 'Test met een tafelsom: 6 staat in de tafel van 2', 'Check de uitzondering: nul telt als even ✓'] }
    },
    lessen: [
      { id: 'sorteergetal-1', titel: 'Even en oneven', doel: 'Ik zie aan het laatste cijfer of het even is.',
        warm: [G(SG, 'easy'), K(7, '+', 9)],
        film: [
          sc('Even getallen vormen paren. Oneven blijft er één over.', 'blokken', { rijen: 2, kolommen: 4, kleur: 'a' }),
          sc('Kijk naar het laatste cijfer: 0, 2, 4, 6 of 8 is even.', 'tekst', { html: 'even: 0 2 4 6 8<br>oneven: 1 3 5 7 9' }, J('Is 3476 even of oneven?', ['even', 'oneven'], 0)),
          sc('Oneven plus oneven is even: 7 + 9 = 16.', 'tekst', { html: '7 + 9 = <b>16</b> (even)' })
        ],
        samen: [
          { stap: 'Lees de regel', q: C('Is 28 even of oneven?', ['even', 'oneven'], 0, { hint: 'Kijk naar het laatste cijfer: 8.', explain: '8 is even, dus 28 is even.', fouten: { oneven: 'Bijna! Een 8 aan het eind is even.' } }) },
          { stap: 'Kijk naar het laatste cijfer', q: C('Is 3475 even of oneven?', ['oneven', 'even'], 0, { hint: 'Het laatste cijfer is 5.', explain: '5 is oneven.', fouten: { even: 'Bijna! Het laatste cijfer is 5.' } }) },
          { stap: 'Check de uitzondering', q: C('Is 0 even of oneven?', ['even', 'oneven'], 0, { hint: '0 is deelbaar door 2.', explain: '0 : 2 = 0, dus 0 is even.' }) }
        ],
        check: [C('Is 12.340 even of oneven?', ['even', 'oneven'], 0, { hint: 'Laatste cijfer 0.', explain: '0 is even.' }), C('Oneven + oneven is…', ['even', 'oneven'], 0, { hint: '3 + 5 = 8.', explain: 'Twee losse blokjes vormen een paar.' }), C('Welk getal is oneven?', ['137', '138', '140'], 0, { hint: 'Kijk naar het laatste cijfer.', explain: '7 is oneven.' })],
        extra: { film: [sc('4 is even: 2 paren.', 'blokken', { rijen: 2, kolommen: 2, kleur: 'a' }), sc('5 is oneven: één blijft over.', 'blokken', { rijen: 1, kolommen: 5, kleur: 'a' })], q: [G(SG, 'easy'), G(SG, 'easy'), C('Is 6 even?', ['ja', 'nee'], 0, { hint: 'Paren van 2.', explain: '6 = 3 paren.' })] },
        zelf: [G(SG, 'easy'), G(SG, 'easy'), G(SG, 'medium'), G(SG, 'medium'), G(SG, 'hard'), G(SG, 'hard')],
        pip: { vraag: 'Waar kijk je naar bij even of oneven?', opties: ['Het laatste cijfer', 'Het eerste cijfer', 'Alle cijfers'], goed: 0 },
        trucs: ['G20', 'T28'] },
      { id: 'sorteergetal-2', titel: 'Staat het in de tafel?', doel: 'Ik test of een getal in een tafel past.',
        warm: [G(SG, 'easy'), K(7, '×', 8)],
        film: [
          sc('Staat 56 in de tafel van 7? Test: 7 × 8 = 56.', 'tekst', { html: '7 × 8 = <b>56</b> ✓' }),
          sc('Springen helpt: 7, 14, 21, 28, 35, 42, 49, 56.', 'brug', br(0, 60, 7, [0, 14, 28, 42, 56], [{ v: 56, label: '56', c: 'ok' }])),
          sc('54 staat niet in de tafel van 8: 8 × 7 = 56.', 'tekst', { html: '54 ligt tussen 48 en 56', }, J('Staat 54 in de tafel van 8?', ['nee', 'ja'], 0))
        ],
        samen: [
          { stap: 'Lees de regel', q: C('Staat 63 in de tafel van 7?', ['ja', 'nee'], 0, { hint: 'Test met een tafelsom: 7 × 9.', explain: '7 × 9 = 63.', fouten: { nee: 'Bijna! 7 × 9 = 63.' } }) },
          { stap: 'Test met een tafelsom', q: C('Staat 54 in de tafel van 8?', ['nee', 'ja'], 0, { hint: '8 × 6 = 48, 8 × 7 = 56.', explain: '54 zit tussen 48 en 56.', fouten: { ja: 'Bijna! 54 zit tussen 48 en 56.' } }) },
          { stap: 'Check de uitzondering', q: C('In welke tafel staat 24?', ['de tafel van 6', 'de tafel van 5', 'de tafel van 7'], 0, { hint: 'Test met een tafelsom.', explain: '6 × 4 = 24.' }) }
        ],
        check: [C('Staat 42 in de tafel van 6?', ['ja', 'nee'], 0, { hint: '6 × 7.', explain: '6 × 7 = 42.' }), C('Staat 35 in de tafel van 4?', ['nee', 'ja'], 0, { hint: '4 × 8 = 32, 4 × 9 = 36.', explain: '35 zit tussen 32 en 36.' }), C('Staat 72 in de tafel van 9?', ['ja', 'nee'], 0, { hint: '9 × 8.', explain: '9 × 8 = 72.' })],
        extra: { film: [sc('Tel in sprongen van 2: 2, 4, 6, 8.', 'brug', br(0, 10, 2, [0, 2, 4, 6, 8, 10], [{ v: 8, label: '8', c: 'ok' }])), sc('8 staat in de tafel van 2.', 'tekst', { html: '2 × 4 = 8' })], q: [G(SG, 'easy'), G(SG, 'easy'), C('Staat 10 in de tafel van 5?', ['ja', 'nee'], 0, { hint: '5 × 2.', explain: '10.' })] },
        zelf: [G(SG, 'medium'), G(SG, 'medium'), G(SG, 'hard'), G(SG, 'hard'), G(SG, 'hard'), G(SG, 'hard')],
        pip: { vraag: 'Hoe test je of 56 in de tafel van 7 staat?', opties: ['Is er een x met 7 × x = 56?', 'Kijk naar het laatste cijfer', 'Tel 56 + 7'], goed: 0 },
        trucs: ['T23', 'T28'], verbinding: 'tabel-tafels' },
      { id: 'sorteergetal-3', titel: 'Deelbaar door 2, 5 en 10', doel: 'Ik zie aan het laatste cijfer waar het deelbaar door is.',
        warm: [G(SG, 'easy'), K(3, '×', 7)],
        film: [
          sc('Laatste cijfer 0 of 5? Dan deelbaar door 5.', 'tekst', { html: '35, 70, 3475 → door <b>5</b>' }),
          sc('Laatste cijfer even? Dan deelbaar door 2. Eindigt op 0? Ook door 10.', 'tekst', { html: '3470: door <b>2, 5 en 10</b>' }, J('Is 3470 deelbaar door 10?', ['ja', 'nee'], 0)),
          sc('Check de uitzondering: 3472 is even, maar niet deelbaar door 5.', 'tekst', { html: '3472 → door 2, niet door 5' })
        ],
        samen: [
          { stap: 'Kijk naar het laatste cijfer', q: C('Is 3470 deelbaar door 5?', ['ja', 'nee'], 0, { hint: 'Kijk naar het laatste cijfer: 0. Dat is 0 of 5.', explain: 'Het laatste cijfer is 0, dus deelbaar door 5.', fouten: { nee: 'Bijna! Een 0 aan het eind kan door 5.' } }) },
          { stap: 'Test met een tafelsom', q: C('Is 3472 deelbaar door 2?', ['ja', 'nee'], 0, { hint: 'Het laatste cijfer is 2.', explain: '2 staat in de tafel van 2, dus ja.', fouten: { nee: 'Bijna! Een even laatste cijfer kan door 2.' } }) },
          { stap: 'Check de uitzondering', q: C('Is 3475 deelbaar door 10?', ['nee', 'ja'], 0, { hint: 'Check de uitzondering.', explain: 'Door 10 moet het laatste cijfer 0 zijn. Hier is het 5.', fouten: { ja: 'Bijna! Door 5 wel, door 10 niet: het laatste cijfer is 5, geen 0.' } }) }
        ],
        check: [
          C('Is 3472 deelbaar door 5?', ['nee', 'ja'], 0, { hint: 'Kijk naar het laatste cijfer: 2.', explain: 'Door 5 moet het eindigen op 0 of 5.', fouten: { ja: 'Bijna! Het laatste cijfer is 2.' } }),
          C('Is 120 deelbaar door 10?', ['ja', 'nee'], 0, { hint: 'Laatste cijfer 0.', explain: '120 : 10 = 12.', fouten: { nee: 'Bijna! Het laatste cijfer is 0.' } }),
          C('Welk getal is deelbaar door 5 én door 10?', ['3470', '3475', '3472'], 0, { hint: 'Het laatste cijfer moet 0 zijn.', explain: '3470 eindigt op 0.', fouten: { 3475: 'Bijna! Door 10 moet het eindigen op 0.', 3472: 'Kijk nog eens: het laatste cijfer is 2.' } })
        ],
        extra: { film: [sc('Eindigt het op 0? Dan door 10.', 'tekst', { html: '70 → ja' }), sc('Eindigt het op 5? Dan door 5.', 'tekst', { html: '35 → ja' })], q: [G(SG, 'easy'), G(SG, 'easy'), C('Is 40 deelbaar door 10?', ['ja', 'nee'], 0, { hint: 'Laatste cijfer 0.', explain: '40 : 10 = 4.' })] },
        zelf: [G(SG, 'medium'), G(SG, 'medium'), G(SG, 'hard'), G(SG, 'hard'), G(SG, 'hard'), C('Uitdaging: is 123 deelbaar door 3? Tel de cijfers op.', ['ja', 'nee'], 0, { hint: '1 + 2 + 3 = 6. Dat staat in de tafel van 3.', explain: '123 : 3 = 41. Kun je dit ook voor 9?', fouten: { nee: 'Bijna! De cijfersom is 6, dat staat in de tafel van 3.' } })],
        pip: { vraag: 'Hoe weet je of een getal deelbaar is door 5?', opties: ['Het laatste cijfer is 0 of 5', 'Het eerste cijfer is 5', 'Het is even'], goed: 0 },
        trucs: ['T28', 'T29'] }
    ],
    proef: { n: 10, gen: ['rekenen/sorteergetal'], mix: ['rekenen/tafels', 'rekenen/delen'], items: [C('Is 3476 even of oneven?', ['even', 'oneven'], 0, { hint: 'Laatste cijfer.', explain: '6 is even.' }), C('Staat 63 in de tafel van 7?', ['ja', 'nee'], 0, { hint: '7 × 9.', explain: '63.' }), C('Is 3472 deelbaar door 5?', ['nee', 'ja'], 0, { hint: 'Laatste cijfer 2.', explain: 'Nee.' }), C('Is 3470 deelbaar door 5?', ['ja', 'nee'], 0, { hint: 'Laatste cijfer 0.', explain: 'Ja.' })] }
  }));

  // ===================================================== KANS
  const KA = 'rekenen/kans';
  HINT = 'Tel de goede knikkers en tel alle knikkers.';
  registerLes('rekenen/kans', FADE({
    aanpak: {
      naam: 'De Knikker-aanpak',
      ezel: 'Goed – Alles – Zeg – Check',   // eigen ezelsbrug
      stappen: ['Tel de goede knikkers', 'Tel alle knikkers', 'Zeg: goede van alle', 'Check: past het bij de zak?'],
      voorbeeld: { som: '3 rode en 2 blauwe knikkers, kans op rood', regels: ['Tel de goede knikkers: 3 rode', 'Tel alle knikkers: 3 + 2 = 5', 'Zeg: goede van alle: 3 van de 5', 'Check: past het bij de zak? Meer rood dan blauw, dus een grote kans ✓'] }
    },
    lessen: [
      { id: 'kans-1', titel: 'Zeker, onmogelijk, kans', doel: 'Ik weet wat een kleine of grote kans is.',
        warm: [G(KA, 'easy'), K(2, '+', 3)],
        film: [
          sc('In een zak zitten alleen rode knikkers. Je pakt er één.', 'taart', { n: 4, kleur: [0, 1, 2, 3] }),
          sc('De kans op rood is zeker. De kans op blauw is onmogelijk.', 'taart', { n: 4, kleur: [0, 1, 2, 3] }, J('Kans op blauw als alles rood is?', ['onmogelijk', 'zeker'], 0)),
          sc('Rood en blauw erin? Dan is het een kans. Meer rood: grotere kans.', 'taart', { n: 5, kleur: [0, 1, 2] })
        ],
        samen: [
          { stap: 'Tel de goede knikkers', q: N('In de zak zitten 4 rode en 6 blauwe knikkers. Hoeveel rode knikkers zijn er?', 4, { hint: 'Tel de goede knikkers: de rode.', explain: '4 rode knikkers.', fouten: { 6: 'Bijna! Dat zijn de blauwe.', 10: 'Kijk nog eens: dat zijn alle knikkers.' } }) },
          { stap: 'Tel alle knikkers', q: N('In de zak zitten 4 rode en 6 blauwe knikkers. Hoeveel knikkers zijn er in totaal?', 10, { hint: 'Tel alle knikkers.', explain: '4 + 6 = 10.', fouten: { 4: 'Bijna! Tel ook de blauwe.' } }) },
          { stap: 'Check: past het bij de zak?', q: C('Er zijn 9 rode en 1 blauwe knikker. Kans op blauw?', ['kleine kans', 'grote kans', 'zeker'], 0, { hint: 'Hoeveel blauw?', explain: '1 van de 10 is een kleine kans.', fouten: { 'grote kans': 'Bijna! Er is maar 1 blauwe knikker.' } }) }
        ],
        check: [C('In een zak zitten 5 rode en 5 blauwe. Kans op rood?', ['even groot als blauw', 'groter dan blauw', 'onmogelijk'], 0, { hint: 'Even veel van elk.', explain: '5 van de 10, even groot.' }), C('Kans op regen op Curaçao in de droge tijd is…', ['klein', 'zeker'], 0, { hint: 'Denk aan het weer.', explain: 'Het regent dan weinig.' }), C('Je gooit een dobbelsteen. Kans op een 7?', ['onmogelijk', 'zeker'], 0, { hint: 'Zit 7 op de dobbelsteen?', explain: 'Een dobbelsteen heeft 1 t/m 6.' })],
        extra: { film: [sc('Alle knikkers zijn rood: zeker rood.', 'taart', { n: 2, kleur: [0, 1] }), sc('Geen blauwe: onmogelijk blauw.', 'taart', { n: 2, kleur: [0, 1] })], q: [G(KA, 'easy'), G(KA, 'easy'), C('Alle rood: kans op rood?', ['zeker', 'onmogelijk'], 0, { hint: 'Alles rood.', explain: 'Zeker.' })] },
        zelf: [G(KA, 'easy'), G(KA, 'easy'), G(KA, 'medium'), G(KA, 'medium'), G(KA, 'medium'), G(KA, 'hard')],
        pip: { vraag: 'Alle knikkers zijn rood. Kans op rood?', opties: ['Zeker', 'Onmogelijk', 'Kleine kans'], goed: 0 },
        trucs: ['X04'] },
      { id: 'kans-2', titel: 'Kans als breuk: goede van alle', doel: 'Ik zeg de kans als “goede van alle”.',
        warm: [G(KA, 'easy'), K(3, '+', 2)],
        film: [
          sc('In een zak zitten 3 rode en 2 blauwe knikkers.', 'taart', { n: 5, kleur: [0, 1, 2] }),
          sc('Tel de goede knikkers: 3 rode. Tel alle knikkers: 5.', 'taart', { n: 5, kleur: [0, 1, 2] }),
          sc('Zeg: goede van alle. De kans op rood is 3 van de 5.', 'taart', { n: 5, kleur: [0, 1, 2] }, J('Kans op blauw?', ['2 van de 5', '3 van de 5', '2 van de 3'], 0)),
          sc('Check: past het bij de zak? Meer rood, dus grotere kans op rood.', 'taart', { n: 5, kleur: [0, 1, 2] })
        ],
        samen: [
          { stap: 'Tel de goede knikkers', q: N('3 rode, 2 blauwe knikkers. Hoeveel rode zijn goed voor rood?', 3, { hint: 'Tel de rode.', explain: '3.' }) },
          { stap: 'Tel alle knikkers', q: N('3 rode en 2 blauwe knikkers. Hoeveel knikkers zijn er in totaal?', 5, { hint: 'Tel alle knikkers.', explain: '3 + 2 = 5.', fouten: { 3: 'Bijna! Tel ook de blauwe.' } }) },
          { stap: 'Zeg: goede van alle', q: C('4 rode, 4 blauwe, 3 groene. Kans op rood?', ['4 van de 11', '4 van de 8', '3 van de 11'], 0, { hint: 'Tel alle knikkers: 11.', explain: '4 van de 11.', fouten: { '4 van de 8': 'Bijna! Tel ook de groene mee: 11.' } }) }
        ],
        check: [C('5 rode en 3 blauwe. Kans op blauw?', ['3 van de 8', '3 van de 5', '5 van de 8'], 0, { hint: 'Alle knikkers: 8.', explain: '3 van de 8.', fouten: { '3 van de 5': 'Bijna! Het totaal is 8.' } }), C('2 rode en 6 blauwe. Kans op rood?', ['2 van de 8', '2 van de 6', '6 van de 8'], 0, { hint: 'Totaal 8.', explain: '2 van de 8.' }), C('1 groene en 9 rode. Kans op groen?', ['1 van de 10', '1 van de 9', '9 van de 10'], 0, { hint: 'Totaal 10.', explain: '1 van de 10.' })],
        extra: { film: [sc('1 rode, 1 blauwe: 1 van de 2.', 'taart', { n: 2, kleur: [0] }), sc('Dat is de helft: even groot.', 'taart', { n: 2, kleur: [0] })], q: [G(KA, 'easy'), G(KA, 'easy'), C('1 rode, 1 blauwe. Kans op rood?', ['1 van de 2', '2 van de 1'], 0, { hint: 'Totaal 2.', explain: '1 van de 2.' })] },
        zelf: [G(KA, 'medium'), G(KA, 'medium'), G(KA, 'hard'), G(KA, 'hard'), G(KA, 'medium'), G(KA, 'hard')],
        pip: { vraag: '3 rood en 2 blauw. Kans op rood?', opties: ['3 van de 5', '3 van de 2', '2 van de 5'], goed: 0 },
        trucs: ['B04'], verbinding: 'breuk-verhouding' },
      { id: 'kans-3', titel: 'Welke zak is het beste?', doel: 'Ik vergelijk kansen en kies eerlijk.',
        warm: [G(KA, 'easy'), K(6, '+', 4)],
        film: [
          sc('Zak A heeft 2 rode van 5. Zak B heeft 3 rode van 5.', 'taart', { n: 5, kleur: [0, 1] }),
          sc('Zelfde totaal: meer rood is grotere kans. B is beter.', 'taart', { n: 5, kleur: [0, 1, 2] }, J('Welke zak geeft de grootste kans op rood?', ['B', 'A'], 0)),
          sc('Een dobbelsteen: even is 3 van de 6. Oneven ook. Dat is eerlijk.', 'tekst', { html: 'even 2 4 6 · oneven 1 3 5<br>3 van de 6 = 3 van de 6' })
        ],
        samen: [
          { stap: 'Zeg: goede van alle', q: C('Zak A: 2 van de 5. Zak B: 3 van de 5. Welke is beter voor rood?', ['B', 'A', 'allebei even goed'], 0, { hint: 'Zelfde totaal, meer goed.', explain: '3 van de 5 is meer dan 2 van de 5.', fouten: { A: 'Bijna! 3 is meer dan 2.' } }) },
          { stap: 'Zeg: goede van alle', q: C('Dobbelsteen: kans op even?', ['3 van de 6', '2 van de 6', '4 van de 6'], 0, { hint: 'Even: 2, 4, 6.', explain: '3 van de 6.' }) },
          { stap: 'Check: past het bij de zak?', q: C('Is het spel eerlijk als je wint bij even en je vriend bij oneven?', ['ja, 3 van de 6 allebei', 'nee'], 0, { hint: 'Tel even en oneven.', explain: 'Allebei 3 van de 6.' }) }
        ],
        check: [C('Zak A: 1 van de 4. Zak B: 1 van de 2. Welke is beter?', ['B', 'A'], 0, { hint: 'Grotere stukken.', explain: '1 van de 2 is meer dan 1 van de 4.' }), C('Dobbelsteen: kans op een 6?', ['1 van de 6', '6 van de 6'], 0, { hint: 'Eén zesje.', explain: '1 van de 6.' }), C('Dobbelsteen: kans op meer dan 4?', ['2 van de 6', '4 van de 6'], 0, { hint: '5 en 6.', explain: '2 van de 6.' })],
        extra: { film: [sc('Munt: kop of munt. 1 van de 2 elk.', 'taart', { n: 2, kleur: [0] }), sc('Dat is eerlijk.', 'taart', { n: 2, kleur: [0] })], q: [G(KA, 'easy'), G(KA, 'easy'), C('Munt: kans op kop?', ['1 van de 2', '2 van de 1'], 0, { hint: 'Twee kanten.', explain: '1 van de 2.' })] },
        zelf: [G(KA, 'medium'), G(KA, 'medium'), G(KA, 'hard'), G(KA, 'hard'), G(KA, 'hard'), G(KA, 'medium')],
        pip: { vraag: 'Wanneer is een spel eerlijk?', opties: ['Als iedereen even veel kans heeft', 'Als jij wint', 'Als er veel knikkers zijn'], goed: 0 },
        trucs: ['B05'], verbinding: 'breuk-verhouding' }
    ],
    proef: { n: 10, gen: ['rekenen/kans'], mix: ['rekenen/breuken', 'rekenen/gemiddelde'], items: [C('3 rode en 2 blauwe. Kans op rood?', ['3 van de 5', '3 van de 2', '2 van de 5'], 0, { hint: 'Goed van alle.', explain: '3 van de 5.' }), C('Alles is rood. Kans op blauw?', ['onmogelijk', 'zeker'], 0, { hint: 'Zit er blauw in?', explain: 'Onmogelijk.' }), C('Dobbelsteen: kans op even?', ['3 van de 6', '2 van de 6'], 0, { hint: '2, 4, 6.', explain: '3 van de 6.' }), C('Zak A: 2 van de 5, zak B: 3 van de 5. Beste voor rood?', ['B', 'A'], 0, { hint: 'Meer goed.', explain: 'B.' })] }
  }));
}
