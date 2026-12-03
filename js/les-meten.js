/* Leerschool – meten, geld, klok, omtrek & oppervlakte, schaal, snelheid, kassa, klokzet, meetgereedschap, spiegel, schatkaart.
   Alleen data: registerLes-aanroepen. Hulpjes staan in een blok (geen nieuwe globals). */
{
const eur = v => "€ " + v.toFixed(2).replace(".", ",");
// N = getalvraag, E = bedrag in euro's, C = meerkeuze (opts[0] is het goede antwoord; positie wisselt), Z = bestaande generator
const N = (text, answer, hint, explain, x) => Object.assign({ kind: "num", text, answer, hint, explain }, x || {});
const E = (text, answer, hint, explain, x) => Object.assign({ kind: "num", text, answer, prefix: "€", answerText: eur(answer), hint, explain }, x || {});
const C = (text, opts, hint, explain, x) => { const k = text.length % opts.length, w = opts.slice(1); w.splice(k, 0, opts[0]); return Object.assign({ kind: "choice", text, choices: w, answer: k, hint, explain }, x || {}); };
const Z = (gen, diff, n) => ({ gen: "rekenen/" + gen, diff, n: n || 6 });
// R = registerLes met uitdoving in "samen": item 1 plaatje + volle hint, item 2 korte hint, item 3 alleen de stapnaam
const R = (k, d) => { d.lessen.forEach(l => { const s = l.samen; if (!s || s.length < 3) return; const q1 = s[0].q, q2 = s[1].q, q3 = s[2].q; if (!q1.beeld) { const sc = (l.film || []).slice().reverse().find(x => x.model !== "tekst"); if (sc) q1.beeld = { model: sc.model, st: sc.st }; } if (q2.hint) { const p = q2.hint.split(/(?<=[.:?!]) /)[0]; q2.hint = p.split(" ").length > 9 ? p.split(" ").slice(0, 9).join(" ") + "…" : p; } q3.hint = s[2].stap; }); return registerLes(k, d); };
const U = (u, f) => Object.assign({ unit: u }, f ? { fouten: f } : {});

/* ============================== METEN ============================== */
R("rekenen/meten", {
  aanpak: {
    naam: "De Meetladder-aanpak",
    ezel: "Zelfde eenheid eerst – dan pas rekenen", // eigen ezelsbrug
    stappen: ["Kijk naar de eenheden", "Zelfde eenheid eerst", "Reken of vergelijk", "Zet de eenheid erbij"],
    voorbeeld: { som: "2 m 35 cm + 1,8 m", regels: ["Kijk naar de eenheden: m, cm en m", "Zelfde eenheid eerst: 235 cm + 180 cm", "Reken: 235 + 180 = 415", "Zet de eenheid erbij: 415 cm = 4,15 m", "Check: 2 + 2 is ongeveer 4 ✓"] }
  },
  lessen: [
    { id: "meten-1", titel: "De meetladder", doel: "Ik reken lengtematen om met de meetladder.",
      warm: [N("Wat is 7 × 10?", 70, "Zet een nul erachter.", "7 × 10 = 70."), N("Wat is 300 : 10?", 30, "Haal een nul weg.", "300 : 10 = 30.")],
      film: [
        { say: "Een meetlint van 1 meter heeft 10 stukken: decimeters.", model: "brug", st: { lo: 0, hi: 10, step: 1, labels: [0, 5, 10], dots: [{ v: 10, label: "1 m = 10 dm", c: "a" }] } },
        { say: "Elke decimeter is 10 centimeter. Dus 1 meter is 100 cm.", model: "brug", st: { lo: 0, hi: 10, step: 1, labels: [0, 5, 10], dots: [{ v: 1, label: "1 dm = 10 cm", c: "b" }] } },
        { say: "De ladder: km, hm, m, dm, cm, mm. Elke stap omlaag is keer 10.", model: "tekst", st: { html: "<b>km → hm → m → dm → cm → mm</b><br>omlaag: × 10 · omhoog: : 10" } },
        { say: "Zelfde eenheid eerst: 3 m is 30 dm en 300 cm.", model: "tabel", st: { rijen: [["m", 1, 2, 3], ["dm", 10, 20, 30], ["cm", 100, 200, 300]], pijlen: [{ van: 1, naar: 3, label: "× 3" }] },
          jouw: { vraag: "Hoeveel cm is 3 m?", opties: ["30 cm", "300 cm", "3000 cm"], goed: 1 } }
      ],
      samen: [
        { stap: "Kijk naar de eenheden", q: C("Van m naar cm: omlaag of omhoog op de ladder?", ["Omlaag, dus keer 100", "Omhoog, dus : 100", "Omlaag, dus : 10"], "Kijk naar de eenheden: m naar dm naar cm is twee stappen omlaag.", "Twee stappen omlaag: 10 × 10 = 100.") },
        { stap: "Zelfde eenheid eerst", q: N("Hoeveel cm is 6 m?", 600, "Zelfde eenheid eerst: 1 m is 100 cm.", "6 × 100 = 600 cm.", U("cm", { "60": "Bijna! 1 m is 100 cm, niet 10 cm. Zelfde eenheid eerst.", "6000": "Kijk nog eens: 1 m is 100 cm, dus 6 × 100." })) },
        { stap: "Zet de eenheid erbij", q: N("Hoeveel meter is 4000 mm?", 4, "mm naar m: drie stappen omhoog, drie keer : 10.", "4000 : 1000 = 4. Zet de eenheid erbij: 4 m.", U("m")) }
      ],
      check: [N("Hoeveel dm is 5 m?", 50, "Zelfde eenheid eerst: 1 m is 10 dm.", "5 × 10 = 50 dm.", U("dm")), N("Hoeveel meter is 2 km?", 2000, "1 km is 1000 m.", "2 × 1000 = 2000 m.", U("m")), C("Welke lengte is het langst?", ["1 m", "90 cm", "9 dm"], "Zelfde eenheid eerst: reken alles om naar cm.", "1 m = 100 cm, 90 cm, 9 dm = 90 cm. Dus 1 m is het langst.")],
      extra: { film: [
        { say: "Eén stap omlaag op de ladder is keer 10. 2 m is 20 dm.", model: "brug", st: { lo: 0, hi: 20, step: 1, labels: [0, 10, 20], dots: [{ v: 20, label: "2 m = 20 dm", c: "a" }] } },
        { say: "Nog een stap omlaag: 20 dm is 200 cm.", model: "tabel", st: { rijen: [["m", 1, 2], ["dm", 10, 20], ["cm", 100, 200]], pijlen: [{ van: 1, naar: 2, label: "× 2" }] } }],
        q: [N("Hoeveel dm is 2 m?", 20, "1 m is 10 dm.", "2 × 10 = 20.", U("dm")), N("Hoeveel cm is 1 m?", 100, "1 m is 10 dm en 1 dm is 10 cm.", "10 × 10 = 100.", U("cm")), N("Hoeveel cm is 1 dm?", 10, "Eén stap omlaag: keer 10.", "1 dm = 10 cm.", U("cm"))] },
      zelf: Z("meten", "easy", 6),
      pip: { vraag: "Hoeveel cm is 1 meter?", opties: ["10", "100", "1000"], goed: 1 },
      trucs: ["M01"] },

    { id: "meten-2", titel: "Komma bij lengte", doel: "Ik lees 2,37 m als m, dm en cm.",
      warm: [N("Hoeveel cm is 1 m?", 100, "1 m = 100 cm.", "1 m is 100 cm.", U("cm")), N("Hoeveel dm is 1 m?", 10, "1 m = 10 dm.", "1 m is 10 dm.", U("dm"))],
      film: [
        { say: "Een plank van 2 meter en 37 centimeter. Schrijf: 2,37 m.", model: "brug", st: { lo: 0, hi: 3, step: 1, labels: [0, 1, 2, 3], dots: [{ v: 2.37, label: "2,37 m", c: "a" }] } },
        { say: "Achter de komma staan de stukjes van een meter.", model: "plaats", st: { getal: "2,37", uit: true } },
        { say: "Het eerste cijfer achter de komma zijn dm, het tweede cm.", model: "plaats", st: { getal: "2,37", uit: true } },
        { say: "Dus 2,37 m is 2 m, 3 dm en 7 cm. Samen 237 cm.", model: "tekst", st: { html: "2,37 m = 2 m + 3 dm + 7 cm<br>= <b>237 cm</b>" },
          jouw: { vraag: "Hoeveel cm is 2,37 m?", opties: ["23,7 cm", "237 cm", "2370 cm"], goed: 1 } },
        { say: "Zelfde eenheid eerst: 2,5 m is 2 m en 5 dm, dus 250 cm.", model: "brug", st: { lo: 0, hi: 3, step: 1, labels: [0, 1, 2, 3], dots: [{ v: 2.5, label: "2,5 m = 250 cm", c: "b" }] } }
      ],
      samen: [
        { stap: "Kijk naar de eenheden", q: C("Wat is 1,4 m in m en dm?", ["1 m en 4 dm", "1 m en 4 cm", "14 m"], "Kijk naar de eenheden: het eerste cijfer achter de komma zijn dm.", "1,4 m = 1 m en 4 dm.") },
        { stap: "Zelfde eenheid eerst", q: N("Hoeveel cm is 1,45 m?", 145, "Zelfde eenheid eerst: 1 m is 100 cm, 0,45 m is 45 cm.", "100 + 45 = 145 cm.", U("cm", { "1045": "Bijna! 1,45 m is 1 m en 45 cm, dus 100 + 45 = 145 cm.", "14,5": "Bijna! Zelfde eenheid eerst: 1,45 m is 145 cm." })) },
        { stap: "Zet de eenheid erbij", q: N("Hoeveel meter is 3 m en 6 dm? Schrijf met komma.", 3.6, "6 dm is 0,6 m. Zet de eenheid erbij.", "3 m + 0,6 m = 3,6 m.", U("m")) }
      ],
      check: [N("Hoeveel cm is 3,2 m?", 320, "Zelfde eenheid eerst: 0,2 m is 2 dm is 20 cm.", "3,2 m = 3 m en 2 dm = 300 + 20 = 320 cm.", U("cm", { "32": "Bijna! 0,2 m is 2 dm, en 2 dm is 20 cm. Dus 320 cm." })),
        N("Hoeveel meter is 245 cm? Schrijf met komma.", 2.45, "245 cm = 200 cm + 45 cm.", "2 m en 45 cm = 2,45 m.", U("m")),
        C("Welke plank is het langst?", ["1,6 m", "150 cm", "1,55 m"], "Zelfde eenheid eerst: alles in cm.", "1,6 m = 160 cm, 150 cm, 1,55 m = 155 cm. Dus 1,6 m.")],
      extra: { film: [
        { say: "Eén meter is 100 cm. Een halve meter is 50 cm.", model: "brug", st: { lo: 0, hi: 1, step: 0.1, labels: [0, 0.5, 1], dots: [{ v: 0.5, label: "0,5 m = 50 cm", c: "a" }] } },
        { say: "Dus 1,5 m is 1 m en 50 cm. Dat is 150 cm.", model: "brug", st: { lo: 0, hi: 2, step: 0.5, labels: [0, 1, 2], dots: [{ v: 1.5, label: "1,5 m = 150 cm", c: "b" }] } }],
        q: [N("Hoeveel cm is 0,5 m?", 50, "Een halve meter.", "0,5 m = 50 cm.", U("cm")), N("Hoeveel cm is 1,5 m?", 150, "1 m en een halve meter.", "100 + 50 = 150 cm.", U("cm")), N("Hoeveel cm is 2,1 m?", 210, "2 m en 1 dm.", "200 + 10 = 210 cm.", U("cm"))] },
      zelf: Z("meten", "medium", 6),
      pip: { vraag: "Wat betekent 2,37 m?", opties: ["2 m, 3 dm en 7 cm", "2 m en 37 dm", "237 m"], goed: 0 },
      trucs: ["M02"], verbinding: "komma-meten" },

    { id: "meten-3", titel: "Gewicht: gram en kilo", doel: "Ik vergelijk gram en kilogram eerlijk.",
      warm: [N("Hoeveel gram is 1 kg?", 1000, "1 kg = 1000 g.", "1 kg is 1000 gram.", U("g")), N("Hoeveel gram is een halve kilo?", 500, "De helft van 1000.", "1000 : 2 = 500 g.", U("g"))],
      film: [
        { say: "Een pak suiker weegt 1 kilo. Dat zijn 1000 gram.", model: "tekst", st: { html: "1 kg = <b>1000 g</b>" } },
        { say: "Welke is zwaarder: 1750 gram of 1,7 kilo? Zelfde eenheid eerst.", model: "brug", st: { lo: 1500, hi: 2000, step: 100, labels: [1500, 1700, 2000], dots: [{ v: 1750, label: "1750 g", c: "a" }] } },
        { say: "1,7 kg is 1700 gram. Zet beide op de lijn.", model: "brug", st: { lo: 1500, hi: 2000, step: 100, labels: [1500, 1700, 2000], dots: [{ v: 1750, label: "1750 g", c: "a" }, { v: 1700, label: "1,7 kg = 1700 g", c: "b" }] } },
        { say: "Nu vergelijk je: 1750 is meer dan 1700.", model: "brug", st: { lo: 1500, hi: 2000, step: 100, labels: [1500, 1700, 2000], dots: [{ v: 1750, label: "1750 g", c: "ok" }, { v: 1700, label: "1700 g", c: "b" }], hops: [{ from: 1700, to: 1750, label: "+ 50 g" }] },
          jouw: { vraag: "Wat is zwaarder?", opties: ["1750 g", "1,7 kg"], goed: 0 } },
        { say: "Een kwart kilo is 250 g. Vier kwarten is 1000 g.", model: "strook", st: { stroken: [{ n: 4, kleur: [0], label: "250 g" }], onder: ["1 kg = 1000 g"] } }
      ],
      samen: [
        { stap: "Kijk naar de eenheden", q: C("Hoe reken je 3,5 kg om naar gram?", ["3,5 × 1000", "3,5 : 1000", "3,5 + 1000"], "Kijk naar de eenheden: van kg naar g is een kleinere eenheid, dus keer.", "3,5 × 1000 = 3500 g.") },
        { stap: "Zelfde eenheid eerst", q: N("Hoeveel gram is 2,4 kg?", 2400, "Zelfde eenheid eerst: 1 kg is 1000 g.", "2,4 × 1000 = 2400 g.", U("g", { "240": "Bijna! 1 kg is 1000 g. 0,4 kg is 400 g, dus 2400.", "24": "Kijk nog eens: 2,4 kg is meer dan 2000 g." })) },
        { stap: "Reken of vergelijk", q: C("Wat is zwaarder: 1,9 kg of 1850 g?", ["1,9 kg", "1850 g", "Even zwaar"], "Zet 1,9 kg om naar gram en vergelijk.", "1,9 kg = 1900 g. 1900 is meer dan 1850.") }
      ],
      check: [N("Hoeveel gram is 0,25 kg?", 250, "Zelfde eenheid eerst: een kwart kilo.", "0,25 × 1000 = 250 g.", U("g")), N("Hoeveel kg is 3500 g? Schrijf met komma.", 3.5, "3500 : 1000 = ?", "3500 g = 3 kg en 500 g = 3,5 kg.", U("kg")), C("Wat is het lichtst?", ["950 g", "1 kg", "1,05 kg"], "Zelfde eenheid eerst: alles in gram.", "950 g, 1000 g, 1050 g. Het lichtst is 950 g.")],
      extra: { film: [
        { say: "Vier pakjes van 250 gram wegen samen 1000 gram.", model: "strook", st: { stroken: [{ n: 4, kleur: [0, 1, 2, 3], label: "250 g" }], onder: ["samen 1 kg"] } },
        { say: "Dus 1,5 kg is 1 kilo en 500 gram: 1500 gram.", model: "tekst", st: { html: "1,5 kg = 1000 g + 500 g = <b>1500 g</b>" } }],
        q: [N("Hoeveel gram is 1 kg?", 1000, "1 kg = 1000 g.", "1 kg is 1000 g.", U("g")), N("Hoeveel gram is 1,5 kg?", 1500, "Een kilo en een halve kilo.", "1000 + 500 = 1500 g.", U("g")), N("Hoeveel gram is 2 kg?", 2000, "2 × 1000.", "2 × 1000 = 2000 g.", U("g"))] },
      zelf: Z("meten", "medium", 6),
      pip: { vraag: "Wat is zwaarder: 1750 g of 1,7 kg?", opties: ["1750 g", "1,7 kg", "Even zwaar"], goed: 0 },
      trucs: ["M03"], verbinding: "gewicht-komma" },

    { id: "meten-4", titel: "Inhoud: liter, dl, cl, ml", doel: "Ik reken met liters en deciliters.",
      warm: [N("Hoeveel gram is 1 kg?", 1000, "1 kg = 1000 g.", "1 kg is 1000 g.", U("g")), N("Hoeveel cm is 1 dm?", 10, "Eén stap omlaag: keer 10.", "1 dm = 10 cm.", U("cm"))],
      film: [
        { say: "Een maatbeker lijkt op een thermometer. Hier staat 2 deciliter.", model: "thermo", st: { lo: 0, hi: 10, val: 2, labels: [0, 2, 4, 6, 8, 10] } },
        { say: "Tien dl is 1 liter. Dat is ook 100 cl en 1000 ml.", model: "tekst", st: { html: "1 l = 10 dl = 100 cl = 1000 ml" } },
        { say: "Zelfde eenheid eerst: 0,2 l is 2 dl.", model: "thermo", st: { lo: 0, hi: 10, val: 2, labels: [0, 5, 10] },
          jouw: { vraag: "Hoeveel dl is 0,5 l?", opties: ["5 dl", "50 dl", "0,5 dl"], goed: 0 } },
        { say: "Vijf glazen van 2 dl zijn samen 1 liter.", model: "strook", st: { stroken: [{ n: 5, kleur: [0, 1, 2, 3, 4], label: "2 dl" }], onder: ["samen 1 l"] } }
      ],
      samen: [
        { stap: "Kijk naar de eenheden", q: C("Hoeveel dl past er in 1 liter?", ["10 dl", "100 dl", "1 dl"], "Kijk naar de eenheden: de ladder gaat met stappen van 10.", "1 l = 10 dl.") },
        { stap: "Zelfde eenheid eerst", q: N("Hoeveel dl is 0,3 l?", 3, "Zelfde eenheid eerst: 0,1 l is 1 dl.", "0,3 l = 3 dl.", U("dl", { "30": "Bijna! 0,3 l is 3 dl. 30 dl zou 3 liter zijn." })) },
        { stap: "Zet de eenheid erbij", q: N("Hoeveel ml is 2,5 l?", 2500, "1 l is 1000 ml.", "2,5 × 1000 = 2500 ml.", U("ml")) }
      ],
      check: [N("Hoeveel cl is 0,5 l?", 50, "Zelfde eenheid eerst: 1 l is 100 cl.", "0,5 × 100 = 50 cl.", U("cl")), C("Welke inhoud is het grootst?", ["0,8 l", "5 dl", "70 cl"], "Zelfde eenheid eerst: alles in dl.", "0,8 l = 8 dl, 5 dl, 70 cl = 7 dl. Het grootst is 0,8 l."), N("Hoeveel dl is 1,2 l?", 12, "1 l is 10 dl.", "1,2 × 10 = 12 dl.", U("dl"))],
      extra: { film: [
        { say: "Een glas is ongeveer 2 dl. Vijf glazen is 1 liter.", model: "strook", st: { stroken: [{ n: 5, kleur: [0], label: "2 dl" }], onder: ["5 glazen = 1 l"] } },
        { say: "0,1 l is 1 dl. Dus 0,4 l is 4 dl.", model: "thermo", st: { lo: 0, hi: 10, val: 4, labels: [0, 5, 10] } }],
        q: [N("Hoeveel dl is 1 l?", 10, "1 l = 10 dl.", "1 l = 10 dl.", U("dl")), N("Hoeveel cl is 1 dl?", 10, "Eén stap omlaag.", "1 dl = 10 cl.", U("cl")), N("Hoeveel dl is 0,4 l?", 4, "0,1 l is 1 dl.", "0,4 l = 4 dl.", U("dl"))] },
      zelf: Z("meten", "medium", 6),
      pip: { vraag: "Hoeveel dl is 0,2 liter?", opties: ["2 dl", "20 dl", "0,2 dl"], goed: 0 },
      trucs: ["M04"] },

    { id: "meten-5", titel: "Schatten en de goede eenheid", doel: "Ik kies de goede eenheid en schat slim.",
      warm: [N("Hoeveel meter is 2 km?", 2000, "1 km = 1000 m.", "2 × 1000 = 2000 m.", U("m")), N("Hoeveel gram is 3 kg?", 3000, "1 kg = 1000 g.", "3 × 1000 = 3000 g.", U("g"))],
      film: [
        { say: "Een bekend ding helpt schatten. Een deur is ongeveer 2 meter hoog.", model: "brug", st: { lo: 0, hi: 3, step: 1, labels: [0, 1, 2, 3], dots: [{ v: 2, label: "deur ≈ 2 m", c: "a" }] } },
        { say: "Een pak suiker is 1 kilo. Een glas is ongeveer 2 dl.", model: "tekst", st: { html: "pak suiker ≈ 1 kg<br>glas ≈ 2 dl<br>grote stap ≈ 1 m" } },
        { say: "Kijk naar de eenheden: groot ding, grote eenheid.", model: "tekst", st: { html: "klein: <b>mm, cm</b> · groot: <b>m, km</b>" },
          jouw: { vraag: "Welke eenheid past bij de afstand naar het strand?", opties: ["km", "mm", "cm"], goed: 0 } },
        { say: "Check met je schatting: past het antwoord bij het bekende ding?", model: "tekst", st: { html: "Een bus van 9 <b>cm</b>? Nee, 9 <b>m</b>!" } }
      ],
      samen: [
        { stap: "Kijk naar de eenheden", q: C("Welke eenheid past bij de lengte van een potlood?", ["cm", "km", "dl"], "Kijk naar de eenheden: een potlood is klein.", "Een potlood is ongeveer 18 cm.") },
        { stap: "Zelfde eenheid eerst", q: N("Een fles bevat 1,5 l. Hoeveel dl is dat?", 15, "Zelfde eenheid eerst: 1 l is 10 dl.", "1,5 × 10 = 15 dl.", U("dl")) },
        { stap: "Zet de eenheid erbij", q: C("Een zak rijst weegt ongeveer 2 …", ["kg", "g", "m"], "Een pak suiker is 1 kg. Zet de eenheid erbij.", "Een zak rijst weegt ongeveer 2 kg.") }
      ],
      check: [C("Hoe hoog is een deur ongeveer?", ["2 m", "2 cm", "20 m"], "Een deur is ongeveer zo hoog als twee grote stappen.", "Een deur is ongeveer 2 m."), C("Hoeveel water past in een emmer?", ["10 l", "10 ml", "10 cl"], "Een emmer is veel groter dan een glas.", "In een emmer past ongeveer 10 liter."), C("Hoe lang is het eiland Curaçao ongeveer?", ["60 km", "60 m", "6 cm"], "Kijk naar de eenheden: een eiland is groot.", "Curaçao is ongeveer 60 km lang.")],
      extra: { film: [
        { say: "Een pink is ongeveer 1 cm breed. Een grote stap is 1 m.", model: "brug", st: { lo: 0, hi: 2, step: 1, labels: [0, 1, 2], dots: [{ v: 1, label: "grote stap ≈ 1 m", c: "a" }] } },
        { say: "Een appel weegt ongeveer 150 gram. Een zak rijst 2 kilo.", model: "tekst", st: { html: "appel ≈ 150 g<br>zak rijst ≈ 2 kg" } }],
        q: [N("Een grote stap is ongeveer 1 m. Hoeveel cm is dat?", 100, "1 m = 100 cm.", "1 m is 100 cm.", U("cm")), C("Een glas bevat ongeveer 2 …", ["dl", "l", "km"], "Een glas is klein.", "Een glas bevat ongeveer 2 dl."), C("Een appel weegt ongeveer 150 …", ["g", "kg", "l"], "Een appel is licht.", "Een appel weegt ongeveer 150 g.")] },
      zelf: Z("meten", "medium", 6),
      pip: { vraag: "Welke eenheid past bij een eiland?", opties: ["km", "cm", "ml"], goed: 0 },
      trucs: ["M05"] },

    { id: "meten-6", titel: "De thermometer in tienden", doel: "Ik lees een thermometer af in tienden.",
      warm: [N("Wat is 27 + 0,5?", 27.5, "Een halve erbij.", "27 + 0,5 = 27,5."), N("Wat is 2 + 0,4?", 2.4, "0,4 is vier tienden.", "2 + 0,4 = 2,4.")],
      film: [
        { say: "Een thermometer is een getallenlijn die rechtop staat.", model: "thermo", st: { lo: 26, hi: 30, val: 27, labels: [26, 27, 28, 29, 30] } },
        { say: "Kijk naar de eenheden: graden. Tussen 27 en 28 zitten tien streepjes.", model: "thermo", st: { lo: 26, hi: 30, val: 27.4, labels: [26, 27, 28, 29, 30] } },
        { say: "Eén streepje is 0,1 graad. Vier streepjes na 27 is 27,4.", model: "thermo", st: { lo: 26, hi: 30, val: 27.4, labels: [26, 27, 28, 29, 30] } },
        { say: "De vloeistof staat bij 28 en nog drie streepjes.", model: "thermo", st: { lo: 26, hi: 30, val: 28.3, labels: [26, 27, 28, 29, 30] },
          jouw: { vraag: "Hoeveel graden staat er?", opties: ["28,3", "28,03", "29,3"], goed: 0 } },
        { say: "Onder nul gaat de thermometer door. −0,5 is kouder dan 0.", model: "thermo", st: { lo: -2, hi: 2, val: -0.5, labels: [-2, -1, 0, 1, 2] } }
      ],
      samen: [
        { stap: "Kijk naar de eenheden", q: C("Tussen 20 en 21 zitten 10 streepjes. Hoeveel is één streepje?", ["0,1 graad", "1 graad", "0,01 graad"], "Kijk naar de eenheden: 1 graad in 10 stukjes.", "1 : 10 = 0,1 graad.") },
        { stap: "Reken of vergelijk", q: N("De zee staat op 26 graden en 7 streepjes. Hoeveel graden?", 26.7, "Elk streepje is 0,1.", "26 + 0,7 = 26,7 graden.", U("graden", { "26,07": "Bijna! 7 streepjes is 0,7 en niet 0,07." })) },
        { stap: "Zet de eenheid erbij", q: C("Wat is het warmst?", ["28,5 graden", "28,05 graden", "27,9 graden"], "Vergelijk eerst de hele graden, dan de tienden.", "28,5 is meer dan 28,05 en meer dan 27,9.") }
      ],
      check: [N("Je ziet 27 graden en 2 streepjes. Hoeveel graden is dat?", 27.2, "Elk streepje is 0,1.", "27 + 0,2 = 27,2.", U("graden")), C("Welke temperatuur is het laagst?", ["−0,5 °C", "0,5 °C", "0 °C"], "Onder nul is kouder dan nul.", "−0,5 is kouder dan 0 en dan 0,5."), N("Het zeewater is 27,4 graden en wordt 0,3 graad warmer. Hoeveel nu?", 27.7, "27,4 + 0,3: tel de tienden op.", "4 tienden + 3 tienden = 7 tienden: 27,7.", U("graden"))],
      extra: { film: [
        { say: "Eén graad heeft tien streepjes. Eén streepje is 0,1 graad.", model: "thermo", st: { lo: 20, hi: 22, val: 21, labels: [20, 21, 22] } },
        { say: "Drie streepjes boven 30 is 30,3 graden.", model: "thermo", st: { lo: 29, hi: 32, val: 30.3, labels: [29, 30, 31, 32] } }],
        q: [N("20 graden en 5 streepjes. Hoeveel graden?", 20.5, "5 streepjes is 0,5.", "20 + 0,5 = 20,5.", U("graden")), N("Hoeveel streepjes is 0,7 graad?", 7, "Eén streepje is 0,1.", "0,7 is 7 tienden: 7 streepjes.", U("streepjes")), N("25 graden en 9 streepjes. Hoeveel graden?", 25.9, "9 streepjes is 0,9.", "25 + 0,9 = 25,9.", U("graden"))] },
      zelf: Z("meter", "medium", 6),
      pip: { vraag: "Hoeveel is één streepje als er 10 streepjes in 1 graad zitten?", opties: ["0,1 graad", "1 graad", "10 graden"], goed: 0 },
      trucs: ["M22"], verbinding: "thermometer-komma" },

    { id: "meten-7", titel: "Meten in verhalen", doel: "Ik reken met prijs per meter of kilo.",
      warm: [N("Hoeveel cm is 1 m?", 100, "1 m = 100 cm.", "1 m is 100 cm.", U("cm")), E("Wat is 2 × € 7,50?", 15, "2 × 7 en 2 × 0,50.", "14 + 1 = € 15,00.")],
      film: [
        { say: "Stof kost 18 euro per meter. Twee meter kost 36 euro.", model: "tabel", st: { rijen: [["m", 1, 2, 4], ["€", 18, 36, 72]], pijlen: [{ van: 1, naar: 2, label: "× 2" }] } },
        { say: "Zelfde eenheid eerst: 75 cm is driekwart van een meter.", model: "strook", st: { stroken: [{ n: 4, kleur: [0, 1, 2], label: "75 cm" }], onder: ["1 m = 100 cm"] } },
        { say: "Een kwart meter kost 4,50. Drie kwarten: drie keer zoveel.", model: "tabel", st: { rijen: [["cm", 100, 25, 75], ["€", 18, 4.5, 13.5]], pijlen: [{ van: 2, naar: 3, label: "× 3" }] } },
        { say: "Dus 75 cm kost 13,50. Check: minder dan 18, klopt.", model: "tabel", st: { rijen: [["cm", 100, 25, 75], ["€", 18, 4.5, 13.5]], pijlen: [{ van: 1, naar: 3, label: "× 0,75" }] } }
      ],
      samen: [
        { stap: "Kijk naar de eenheden", q: E("Lint kost € 4 per meter. Wat kost 3 m?", 12, "Kijk naar de eenheden: euro per meter, en je koopt meters.", "3 × 4 = € 12.") },
        { stap: "Zelfde eenheid eerst", q: E("Een touw van 1,5 m kost € 2 per meter. Hoeveel euro?", 3, "Zelfde eenheid eerst: 1,5 m is 1 m en een halve meter.", "2 + 1 = € 3.") },
        { stap: "Reken of vergelijk", q: E("Fruit kost € 6 per kg. Wat kost 500 g?", 3, "Zelfde eenheid eerst: 500 g is een halve kilo.", "De helft van 6 is € 3.") }
      ],
      check: [E("Lint kost € 8 per meter. Wat kost 25 cm?", 2, "Zelfde eenheid eerst: 25 cm is een kwart meter.", "8 : 4 = € 2."), E("Een zak mango weegt 2,5 kg. Een kilo kost € 3. Hoeveel euro?", 7.5, "2 kilo en een halve kilo.", "6 + 1,50 = € 7,50."), C("Hoeveel liter is 8 glazen van 2,5 dl?", ["2 l", "20 l", "0,2 l"], "Zelfde eenheid eerst: reken in dl.", "8 × 2,5 = 20 dl = 2 l.")],
      extra: { film: [
        { say: "Eén kilo kost 4 euro. Twee kilo kost 8 euro.", model: "tabel", st: { rijen: [["kg", 1, 2], ["€", 4, 8]], pijlen: [{ van: 1, naar: 2, label: "× 2" }] } },
        { say: "Een halve kilo kost de helft: 2 euro.", model: "tabel", st: { rijen: [["g", 1000, 500], ["€", 4, 2]], pijlen: [{ van: 1, naar: 2, label: ": 2" }] } }],
        q: [E("1 kg ui kost € 2. Wat kost 3 kg?", 6, "3 × 2.", "3 × 2 = € 6."), E("1 m stof kost € 10. Wat kost een halve meter?", 5, "De helft.", "10 : 2 = € 5."), E("1 l sap kost € 3. Wat kost 2 l?", 6, "2 × 3.", "2 × 3 = € 6.")] },
      zelf: Z("meten", "hard", 6),
      pip: { vraag: "Wat doe je eerst bij 75 cm stof van € 18 per meter?", opties: ["Zelfde eenheid eerst", "Meteen vermenigvuldigen", "Alles optellen"], goed: 0 },
      trucs: ["M05"] }
  ],
  proef: { n: 10, gen: ["rekenen/meten"], mix: ["rekenen/geld", "rekenen/opp"], items: [
    N("Hoeveel cm is 2,37 m?", 237, "Zelfde eenheid eerst.", "2,37 m = 2 m, 3 dm en 7 cm = 237 cm.", U("cm")),
    N("Hoeveel gram is 1,7 kg?", 1700, "Zelfde eenheid eerst: 1 kg = 1000 g.", "1,7 × 1000 = 1700 g.", U("g")),
    N("Hoeveel dl is 0,6 l?", 6, "0,1 l is 1 dl.", "0,6 l = 6 dl.", U("dl")),
    C("Welke is het zwaarst?", ["1,25 kg", "1200 g", "1,1 kg"], "Zelfde eenheid eerst: alles in gram.", "1250 g, 1200 g en 1100 g. Het zwaarst is 1,25 kg."),
    N("Mia zaagt 85 cm van een plank van 2,4 m. Hoeveel cm blijft er over?", 155, "Zelfde eenheid eerst: 2,4 m is 240 cm.", "240 − 85 = 155 cm.", U("cm")),
    N("Een fles bevat 1,5 l. Hoeveel volle glazen van 2 dl kun je schenken?", 7, "Zelfde eenheid eerst: 1,5 l is 15 dl.", "15 : 2 = 7 rest 1. Dus 7 volle glazen.", U("glazen")),
    E("Lint kost € 6 per meter. Wat kost 1,5 m?", 9, "1 m en een halve meter.", "6 + 3 = € 9."),
    N("Het zeewater is 27,6 graden en wordt 0,5 graad warmer. Hoeveel nu?", 28.1, "Tel de tienden op: 6 + 5 = 11 tienden.", "27,6 + 0,5 = 28,1.", U("graden"))
  ] }
});

const G = (gen, diff) => ({ gen: "rekenen/" + gen, diff });
const KL = (h, m) => ({ beeld: { model: "klok", st: { h, m } } });

/* ============================== GELD ============================== */
R("rekenen/geld", {
  aanpak: {
    naam: "De Geldlijn-aanpak",
    ezel: "Tel op zoals de verkoper", // eigen ezelsbrug
    stappen: ["Lees wat er staat", "Groot eerst, dan klein", "Tel op vanaf de prijs", "Check met afronden"],
    voorbeeld: { som: "Wisselgeld bij € 13,45 met € 20", regels: ["Lees wat er staat: prijs € 13,45, betaald € 20", "Groot eerst, dan klein: begin bij de centen", "Tel op vanaf de prijs: 13,45 → 13,50 (5 ct) → 14 (50 ct) → 20 (€ 6)", "Samen: 0,05 + 0,50 + 6 = € 6,55", "Check met afronden: 20 − 13,50 is ongeveer 6,50 ✓"] }
  },
  lessen: [
    { id: "geld-1", titel: "Geld tellen", doel: "Ik tel munten en briefjes van groot naar klein.",
      warm: [N("Wat is 5 + 5 + 2?", 12, "Tel op.", "5 + 5 + 2 = 12."), N("Wat is 50 + 20 + 10?", 80, "Tel de tientallen op.", "50 + 20 + 10 = 80.")],
      film: [
        { say: "Op de markt leg je geld op tafel. Groot eerst, dan klein.", model: "geld", st: { centen: [1000, 500, 200, 100, 50, 20, 5] } },
        { say: "Eerst de briefjes: 10 en 5 is 15 euro.", model: "geld", st: { centen: [1000, 500] } },
        { say: "Dan de euromunten: 2 en 1 erbij. Samen 18 euro.", model: "geld", st: { centen: [1000, 500, 200, 100] } },
        { say: "Dan de centen: 50 en 20 en 5 is 75 cent. Totaal € 18,75.", model: "geld", st: { centen: [1000, 500, 200, 100, 50, 20, 5] },
          jouw: { vraag: "Hoeveel is het samen?", opties: ["€ 18,75", "€ 18,57", "€ 17,75"], goed: 0 } }
      ],
      samen: [
        { stap: "Lees wat er staat", q: C("Hoeveel cent is € 1?", ["100 cent", "10 cent", "1000 cent"], "Lees wat er staat: een euro bestaat uit centen.", "1 euro = 100 cent.") },
        { stap: "Groot eerst, dan klein", q: E("Tel: € 5 + € 2 + 50 cent + 20 cent", 7.7, "Groot eerst, dan klein: eerst 5 en 2, dan de centen.", "5 + 2 = 7. 50 + 20 = 70 cent. Samen € 7,70.") },
        { stap: "Check met afronden", q: C("Wat is ongeveer € 4,95 + € 5,10?", ["€ 10", "€ 9", "€ 11"], "Check met afronden: 4,95 is bijna 5, 5,10 is ongeveer 5.", "5 + 5 = 10. Precies is het € 10,05.") }
      ],
      check: [E("Tel: € 10 + € 5 + € 1 + 20 cent + 5 cent", 16.25, "Groot eerst, dan klein.", "10 + 5 + 1 = 16. 20 + 5 = 25 cent. Samen € 16,25."), N("Hoeveel cent is € 2,35?", 235, "Lees wat er staat: 2 euro is 200 cent.", "200 + 35 = 235 cent.", U("cent", { "2,35": "Bijna! Dit is nog in euro. Je moet cent: € 1 is 100 cent." })), C("Welk bedrag is het grootst?", ["€ 1,50", "€ 1,05", "€ 0,99"], "Lees wat er staat: kijk eerst naar de euro's.", "€ 1,50 heeft 1 euro en 50 cent. Dat is meer dan € 1,05 en € 0,99.")],
      extra: { film: [
        { say: "Twee munten van 50 cent zijn samen 1 euro.", model: "geld", st: { centen: [50, 50] } },
        { say: "Vijf munten van 20 cent zijn ook samen 1 euro.", model: "geld", st: { centen: [20, 20, 20, 20, 20] } }],
        q: [N("Hoeveel cent is € 1?", 100, "1 euro is 100 cent.", "1 euro = 100 cent.", U("cent")), N("Hoeveel cent zijn 2 munten van 50 cent?", 100, "50 + 50.", "50 + 50 = 100 cent.", U("cent")), E("Tel: € 1 + 50 cent + 50 cent", 2, "50 + 50 cent is 1 euro.", "1 + 1 = € 2,00.")] },
      zelf: Z("geld", "easy", 6),
      pip: { vraag: "Hoeveel cent is 1 euro?", opties: ["100", "10", "1000"], goed: 0 },
      trucs: ["M19"], verbinding: "komma-geld" },

    { id: "geld-2", titel: "Zo min mogelijk munten", doel: "Ik betaal met zo min mogelijk munten.",
      warm: [E("Wat is € 5 − € 3,50?", 1.5, "Van 3,50 naar 5.", "3,50 + 1,50 = 5. Dus € 1,50."), N("Hoeveel cent is € 1,20?", 120, "100 + 20.", "€ 1,20 = 120 cent.", U("cent"))],
      film: [
        { say: "Je wilt € 6,35 betalen met zo min mogelijk stukken.", model: "geld", st: { centen: [] } },
        { say: "Groot eerst, dan klein: het grootste stuk dat past is € 5.", model: "geld", st: { centen: [500] } },
        { say: "Er blijft € 1,35 over. Dan past € 1.", model: "geld", st: { centen: [500, 100] } },
        { say: "Nog 35 cent: 20, dan 10, dan 5.", model: "geld", st: { centen: [500, 100, 20, 10, 5] },
          jouw: { vraag: "Hoeveel stukken zijn dat?", opties: ["5", "6", "4"], goed: 0 } }
      ],
      samen: [
        { stap: "Lees wat er staat", q: C("Welk is het grootste stuk dat past in € 3,70?", ["€ 2", "€ 5", "€ 1"], "Lees wat er staat: € 5 is te veel.", "€ 5 is meer dan € 3,70. Het grootste dat past is € 2.") },
        { stap: "Groot eerst, dan klein", q: N("Hoeveel stukken heb je minstens nodig voor € 4,60?", 4, "Groot eerst, dan klein: 2 + 2 + 50 cent + 10 cent.", "€ 2 + € 2 + 50 ct + 10 ct = 4,60. Dat zijn 4 stukken.", U("stukken")) },
        { stap: "Groot eerst, dan klein", q: N("Hoeveel stukken heb je minstens nodig voor 85 cent?", 4, "Groot eerst, dan klein: 50, 20, 10, 5.", "50 + 20 + 10 + 5 = 85. Dat zijn 4 stukken.", U("stukken")) }
      ],
      check: [N("Hoeveel stukken minstens voor € 7,20?", 3, "Groot eerst, dan klein.", "€ 5 + € 2 + 20 ct = 7,20. Dat zijn 3 stukken.", U("stukken")), N("Hoeveel stukken minstens voor € 18,75?", 7, "10, 5, 2, 1, 50 ct, 20 ct, 5 ct.", "10 + 5 + 2 + 1 = 18. 50 + 20 + 5 = 75 cent. Samen 7 stukken.", U("stukken")), N("Hoeveel briefjes en munten minstens voor € 1285?", 7, "Pak steeds het grootste stuk dat past: 500, 500, 200, 50, 20, 10, 5.", "500 + 500 + 200 + 50 + 20 + 10 + 5 = 1285. Dat zijn 7 stukken.", U("stukken"))],
      extra: { film: [
        { say: "Pak steeds het grootste stuk dat past.", model: "geld", st: { centen: [200] } },
        { say: "€ 3,50 is € 2, € 1 en 50 cent. Drie stukken.", model: "geld", st: { centen: [200, 100, 50] } }],
        q: [N("Hoeveel stukken minstens voor € 3,50?", 3, "2 + 1 + 50 cent.", "€ 2 + € 1 + 50 ct. Dat zijn 3 stukken.", U("stukken")), N("Hoeveel stukken minstens voor 30 cent?", 2, "20 + 10.", "20 + 10 = 30. Dat zijn 2 stukken.", U("stukken")), N("Hoeveel stukken minstens voor € 12?", 2, "10 + 2.", "€ 10 + € 2 = € 12. Dat zijn 2 stukken.", U("stukken"))] },
      zelf: Z("geld", "medium", 6),
      pip: { vraag: "Wat pak je eerst voor zo min mogelijk stukken?", opties: ["Het grootste stuk dat past", "Het kleinste stuk", "Alleen munten van 1 cent"], goed: 0 },
      trucs: ["M19"] },

    { id: "geld-3", titel: "Wisselgeld aanvullen", doel: "Ik reken wisselgeld uit door op te tellen.",
      warm: [N("Hoeveel cent is het van 45 naar 50?", 5, "Tel op naar 50.", "45 + 5 = 50.", U("cent")), E("Wat is € 3,50 + € 1,50?", 5, "50 + 50 cent is een euro.", "3 + 1 + 1 = € 5,00.")],
      film: [
        { say: "Een brood kost € 3,45. Je betaalt met € 5.", model: "geld", st: { centen: [500] } },
        { say: "Tel op vanaf de prijs: van 3,45 naar 3,50 is 5 cent.", model: "brug", st: { lo: 3, hi: 5, step: 0.5, labels: [3, 4, 5], dots: [{ v: 3.45, label: "prijs 3,45", c: "a" }], hops: [{ from: 3.45, to: 3.5, label: "+ 5 ct" }] } },
        { say: "Van 3,50 naar 4 is 50 cent.", model: "brug", st: { lo: 3, hi: 5, step: 0.5, labels: [3, 4, 5], dots: [{ v: 3.45, label: "prijs 3,45", c: "a" }], hops: [{ from: 3.45, to: 3.5, label: "+ 5 ct" }, { from: 3.5, to: 4, label: "+ 50 ct" }] } },
        { say: "Van 4 naar 5 is 1 euro. Samen 5 + 50 + 100 cent.", model: "brug", st: { lo: 3, hi: 5, step: 0.5, labels: [3, 4, 5], dots: [{ v: 3.45, label: "prijs 3,45", c: "a" }, { v: 5, label: "betaald 5", c: "b" }], hops: [{ from: 3.45, to: 3.5, label: "+ 5 ct" }, { from: 3.5, to: 4, label: "+ 50 ct" }, { from: 4, to: 5, label: "+ € 1" }] },
          jouw: { vraag: "Hoeveel wisselgeld krijg je?", opties: ["€ 1,55", "€ 2,55", "€ 1,65"], goed: 0 } },
        { say: "Check met afronden: 5 min 3,50 is ongeveer 1,50. Klopt.", model: "tekst", st: { html: "€ 5 − € 3,50 ≈ € 1,50<br>antwoord <b>€ 1,55</b> ✓" } }
      ],
      samen: [
        { stap: "Lees wat er staat", q: N("Prijs € 2,35, betaald € 5. Hoeveel cent is het tot € 2,40?", 5, "Lees wat er staat: tel op vanaf de prijs.", "35 + 5 = 40. Dus 5 cent.", U("cent")) },
        { stap: "Tel op vanaf de prijs", q: E("Prijs € 2,35, je betaalt € 5. Hoeveel wisselgeld?", 2.65, "Tel op vanaf de prijs: 2,35 → 2,40 → 3 → 5.", "5 cent + 60 cent + 2 euro = € 2,65.", { fouten: { "3,65": "Bijna! Je telde één euro te veel. 2,40 → 3 is 60 cent en 3 → 5 is 2 euro." } }) },
        { stap: "Check met afronden", q: C("Prijs € 7,85, betaald € 10. Het wisselgeld is ongeveer…", ["€ 2", "€ 3", "€ 1"], "Check met afronden: 10 − 8 = 2.", "7,85 is bijna 8. 10 − 8 = 2. Precies is het € 2,15.") }
      ],
      check: [E("Prijs € 4,30, betaald € 10. Hoeveel wisselgeld?", 5.7, "Tel op vanaf de prijs: 4,30 → 4,50 → 5 → 10.", "20 ct + 50 ct + 5 euro = € 5,70."), E("Prijs € 12,45, betaald € 20. Hoeveel wisselgeld?", 7.55, "Tel op vanaf de prijs: 12,45 → 12,50 → 13 → 20.", "5 ct + 50 ct + 7 euro = € 7,55."), E("Prijs € 0,85, betaald € 2. Hoeveel wisselgeld?", 1.15, "Tel op vanaf de prijs: 0,85 → 1 → 2.", "15 ct + 1 euro = € 1,15.")],
      extra: { film: [
        { say: "Prijs 90 cent, je geeft € 1. Tel op: 10 cent terug.", model: "geld", st: { centen: [100] } },
        { say: "Prijs € 1,50, betaald € 2: tel op 50 cent.", model: "brug", st: { lo: 1, hi: 2, step: 0.5, labels: [1, 1.5, 2], dots: [{ v: 1.5, label: "prijs 1,50", c: "a" }], hops: [{ from: 1.5, to: 2, label: "+ 50 ct" }] } }],
        q: [N("Prijs 90 cent, betaald € 1. Hoeveel cent terug?", 10, "Tel op naar € 1.", "90 + 10 = 100 cent.", U("cent")), E("Prijs € 1,50, betaald € 2. Wisselgeld?", 0.5, "Tel op naar 2.", "€ 1,50 + 50 ct = € 2."), E("Prijs € 3,80, betaald € 5. Wisselgeld?", 1.2, "Tel op: 3,80 → 4 → 5.", "20 ct + 1 euro = € 1,20.")] },
      zelf: Z("kassa", "medium", 6),
      pip: { vraag: "Prijs € 3,45, betaald € 5. Wat tel je eerst?", opties: ["5 cent naar 3,50", "5 euro eraf", "3,45 + 5"], goed: 0 },
      trucs: ["M18"], verbinding: "wisselgeld-aanvullen" },

    { id: "geld-4", titel: "Kassabon en schatten", doel: "Ik tel een kassabon op en schat het totaal.",
      warm: [E("Wat is € 2,50 + € 2,50?", 5, "Twee halve euro's.", "2 + 2 + 1 = € 5,00."), N("Rond af op hele euro's: € 3,95", 4, "Dichtbij 4.", "€ 3,95 is bijna 4 euro.", U("euro"))],
      film: [
        { say: "Een kassabon: brood € 3,05, melk € 1,10 en mango € 1,95.", model: "tekst", st: { html: "brood &nbsp; € 3,05<br>melk &nbsp;&nbsp; € 1,10<br>mango € 1,95<br><b>totaal ?</b>" } },
        { say: "Lees wat er staat en schat eerst: 3 + 1 + 2 is 6.", model: "tekst", st: { html: "≈ 3 + 1 + 2 = <b>6</b>" } },
        { say: "Groot eerst, dan klein: 5 euro en 110 cent.", model: "tekst", st: { html: "euro's: 5<br>centen: 110 = € 1,10" } },
        { say: "Totaal € 6,10. Check met afronden: ongeveer 6. Klopt.", model: "tekst", st: { html: "5 + 1,10 = <b>€ 6,10</b> ✓" },
          jouw: { vraag: "Wat is het totaal?", opties: ["€ 6,10", "€ 5,10", "€ 7,10"], goed: 0 } }
      ],
      samen: [
        { stap: "Lees wat er staat", q: E("Wat is € 1,95 + € 3,05?", 5, "Lees wat er staat: 95 cent en 5 cent.", "95 + 5 = 100 cent, dus 1 + 3 + 1 = € 5,00.") },
        { stap: "Groot eerst, dan klein", q: E("Tel op: € 5 + € 1,10", 6.1, "Groot eerst, dan klein: eerst de euro's.", "5 + 1 = 6 en dan 10 cent: € 6,10.") },
        { stap: "Check met afronden", q: C("Schat: € 4,90 + € 2,05 + € 3,95 is ongeveer…", ["€ 11", "€ 9", "€ 13"], "Check met afronden: 5 + 2 + 4.", "5 + 2 + 4 = 11. Precies is het € 10,90.") }
      ],
      check: [E("Kassabon: € 2,40 + € 1,60 + € 0,95. Wat is het totaal?", 4.95, "Groot eerst, dan klein: 2,40 + 1,60 = 4.", "2,40 + 1,60 = 4,00. Dan + 0,95 = € 4,95."), C("Je hebt € 10. Past € 3,95 + € 2,95 + € 4,05? Schat.", ["Nee, het is meer dan € 10", "Ja, het is minder dan € 10", "Precies € 10"], "Check met afronden: 4 + 3 + 4.", "4 + 3 + 4 = 11. Dat is meer dan € 10. Precies is het € 10,95."), E("Kassabon: € 12,50 + € 7,25. Wat is het totaal?", 19.75, "Groot eerst, dan klein: 12 + 7 = 19.", "12,50 + 7,25 = € 19,75.")],
      extra: { film: [
        { say: "€ 1,95 is bijna € 2. Rond af voor een snelle schatting.", model: "tekst", st: { html: "€ 1,95 ≈ € 2<br>€ 2,05 ≈ € 2" } },
        { say: "Dus € 1,95 + € 2,05 is ongeveer 4.", model: "tekst", st: { html: "≈ 2 + 2 = <b>4</b>" } }],
        q: [N("Rond af op hele euro's: € 4,95", 5, "Dichtbij 5.", "€ 4,95 ≈ 5 euro.", U("euro")), N("Rond af op hele euro's: € 2,05", 2, "Dichtbij 2.", "€ 2,05 ≈ 2 euro.", U("euro")), N("Schat: € 1,95 + € 2,05. Hoeveel euro ongeveer?", 4, "Rond af: 2 + 2.", "2 + 2 = 4.", U("euro"))] },
      zelf: Z("geld", "medium", 6),
      pip: { vraag: "Waarom schat je eerst?", opties: ["Dan zie je of je antwoord kan kloppen", "Het hoeft niet", "Om sneller te typen"], goed: 0 },
      trucs: ["M18"] },

    { id: "geld-5", titel: "Keer met geld", doel: "Ik reken 3 × € 2,25 met een tabel.",
      warm: [N("Wat is 3 × 2?", 6, "3 groepjes van 2.", "3 × 2 = 6."), N("Wat is 3 × 25?", 75, "25 + 25 + 25.", "3 × 25 = 75.")],
      film: [
        { say: "Drie ijsjes van € 2,25. Wat kost dat samen?", model: "tabel", st: { rijen: [["ijsjes", 1, 3], ["€", 2.25, 6.75]], pijlen: [{ van: 1, naar: 2, label: "× 3" }] } },
        { say: "Lees wat er staat: splits de euro's en de centen.", model: "tabel", st: { rijen: [["ijsjes", 1, 3], ["euro", 2, 6], ["cent", 25, 75]], pijlen: [{ van: 1, naar: 2, label: "× 3" }] } },
        { say: "Groot eerst, dan klein: 6 euro en 75 cent.", model: "tabel", st: { rijen: [["ijsjes", 1, 3], ["euro", 2, 6], ["cent", 25, 75]], pijlen: [{ van: 1, naar: 2, label: "× 3" }] } },
        { say: "Samen € 6,75. Check met afronden: 3 × 2 = 6, klopt.", model: "tabel", st: { rijen: [["ijsjes", 1, 3, 2], ["€", 2.25, 6.75, 4.5]], pijlen: [{ van: 1, naar: 2, label: "× 3" }] },
          jouw: { vraag: "Wat kosten 2 ijsjes?", opties: ["€ 4,50", "€ 4,25", "€ 2,50"], goed: 0 } }
      ],
      samen: [
        { stap: "Lees wat er staat", q: C("3 × € 1,50. Hoe splits je dat?", ["3 × 1 euro en 3 × 50 cent", "3 + 1,50", "1 × 3,50"], "Lees wat er staat: splits euro's en centen.", "3 × 1 = 3 euro en 3 × 50 = 150 cent. Samen € 4,50.") },
        { stap: "Groot eerst, dan klein", q: E("Wat is 4 × € 1,25?", 5, "Groot eerst, dan klein: 4 × 1 en 4 × 25 cent.", "4 + 100 cent = 4 + 1 = € 5,00.") },
        { stap: "Check met afronden", q: C("5 × € 1,98 is ongeveer…", ["€ 10", "€ 5", "€ 20"], "Check met afronden: 1,98 is bijna 2.", "5 × 2 = 10. Precies is het € 9,90.") }
      ],
      check: [E("3 × € 2,25", 6.75, "Groot eerst, dan klein: 3 × 2 en 3 × 25 cent.", "6 euro + 75 cent = € 6,75.", { fouten: { "6,25": "Bijna! 3 × 25 cent is 75 cent, niet 25 cent." } }), E("6 × € 0,75", 4.5, "Tabel: 4 × 75 cent is 3 euro.", "6 × 75 = 450 cent = € 4,50."), E("2 × € 3,40", 6.8, "Groot eerst, dan klein: 2 × 3 en 2 × 40 cent.", "6 + 0,80 = € 6,80.")],
      extra: { film: [
        { say: "Vier keer 25 cent is 1 euro.", model: "tabel", st: { rijen: [["munten", 1, 4], ["cent", 25, 100]], pijlen: [{ van: 1, naar: 2, label: "× 4" }] } },
        { say: "Dus 3 × 25 cent is 75 cent.", model: "tabel", st: { rijen: [["munten", 1, 3], ["cent", 25, 75]], pijlen: [{ van: 1, naar: 2, label: "× 3" }] } }],
        q: [N("Wat is 3 × 25 cent? Typ de cent.", 75, "25 + 25 + 25.", "3 × 25 = 75 cent.", U("cent")), E("2 × € 1,50", 3, "2 × 1 en 2 × 50 cent.", "2 + 1 = € 3,00."), E("3 × € 1,10", 3.3, "3 × 1 en 3 × 10 cent.", "3 + 0,30 = € 3,30.")] },
      zelf: Z("geld", "hard", 6),
      pip: { vraag: "Wat is 3 × € 2,25?", opties: ["€ 6,75", "€ 6,25", "€ 5,75"], goed: 0 },
      trucs: ["M18"], verbinding: "komma-geld" }
  ],
  proef: { n: 10, gen: ["rekenen/geld"], mix: ["rekenen/kassa", "rekenen/meten"], items: [
    E("Tel: € 10 + € 5 + € 2 + 50 cent + 20 cent", 17.7, "Groot eerst, dan klein.", "10 + 5 + 2 = 17. 50 + 20 = 70 cent. Samen € 17,70."),
    N("Hoeveel stukken heb je minstens nodig voor € 6,35?", 5, "Groot eerst, dan klein.", "€ 5 + € 1 + 20 ct + 10 ct + 5 ct. Dat zijn 5 stukken.", U("stukken")),
    E("Prijs € 3,45, betaald € 5. Hoeveel wisselgeld?", 1.55, "Tel op vanaf de prijs.", "5 ct + 50 ct + 1 euro = € 1,55."),
    C("Schat: € 3,95 + € 2,05 + € 5,10 is ongeveer…", ["€ 11", "€ 9", "€ 13"], "Check met afronden: 4 + 2 + 5.", "4 + 2 + 5 = 11."),
    E("Kai koopt 3 pannenkoeken van € 2,25. Wat kost dat samen?", 6.75, "Groot eerst, dan klein: 3 × 2 en 3 × 25 cent.", "6 + 0,75 = € 6,75."),
    E("Een broodje kost € 4,35. Ravi betaalt met € 10. Hoeveel krijgt hij terug?", 5.65, "Tel op vanaf de prijs: 4,35 → 4,50 → 5 → 10.", "15 ct + 50 ct + 5 euro = € 5,65."),
    E("Kassabon: € 6,40 + € 2,95 + € 1,05. Wat is het totaal?", 10.4, "Groot eerst, dan klein.", "6,40 + 2,95 = 9,35. Dan + 1,05 = € 10,40."),
    E("Vier kaartjes voor de bus kosten elk € 3,50. Wat kost dat samen?", 14, "4 × 3 en 4 × 50 cent.", "12 + 2 = € 14,00.")
  ] }
});

/* ============================== KLOK ============================== */
R("rekenen/klok", {
  aanpak: {
    naam: "De Klokrondje-aanpak",
    ezel: "Rond punt eerst, dan de rest", // eigen ezelsbrug
    stappen: ["Lees de tijd", "Zet in één eenheid", "Spring naar een rond punt", "Tel de stukken op"],
    voorbeeld: { som: "14:50 + 1 u 45 min", regels: ["Lees de tijd: 14:50 en 1 u 45 min", "Zet in één eenheid: 1 u 45 min = 60 + 45 min", "Spring naar een rond punt: 14:50 → 15:00 (10 min)", "Tel de stukken op: 15:00 + 1 u = 16:00, nog 35 min = 16:35", "Check: 14:50 + 2 u = 16:50, dus iets eerder ✓"] }
  },
  lessen: [
    { id: "klok-1", titel: "Analoog en digitaal", doel: "Ik lees een klok met wijzers en met cijfers.",
      warm: [N("Wat is 4 × 5?", 20, "Vier vijftallen.", "4 × 5 = 20."), N("Wat is 7 × 5?", 35, "Zeven vijftallen.", "7 × 5 = 35.")],
      film: [
        { say: "De korte wijzer wijst het uur. Hier is het 4 uur.", model: "klok", st: { h: 4, m: 0 } },
        { say: "De lange wijzer telt minuten. Elk cijfer is 5 minuten. Hier zijn het er 15.", model: "klok", st: { h: 4, m: 15, sector: { van: 0, tot: 15 } } },
        { say: "Lees de tijd: de lange wijzer staat op de 4. Dat is 20 minuten.", model: "klok", st: { h: 4, m: 20, sector: { van: 0, tot: 20 } },
          jouw: { vraag: "Hoe laat is het?", opties: ["4:20", "4:04", "5:20"], goed: 0 } },
        { say: "Een hele rondte is 360 graden. Elk cijfer is 30 graden.", model: "klok", st: { h: 3, m: 0, sector: { van: 0, tot: 15 } } },
        { say: "Zet in één eenheid: 3 uur 's middags is 15:00.", model: "tekst", st: { html: "13:00 = 1 uur 's middags<br>15:00 = <b>3 uur 's middags</b><br>tel er 12 bij" } }
      ],
      samen: [
        { stap: "Lees de tijd", q: C("Hoe laat is het?", ["7:10", "7:02", "2:07"], "Lees de tijd: de korte wijzer is vlak na de 7, de lange staat op de 2.", "De lange wijzer op de 2 is 2 × 5 = 10 minuten. Het is 7:10.", Object.assign({ fouten: { "7:02": "Bijna! De lange wijzer op de 2 is 10 minuten, niet 2." } }, KL(7, 10))) },
        { stap: "Lees de tijd", q: N("De lange wijzer staat op de 7. Hoeveel minuten?", 35, "Lees de tijd: tel in vijven. 7 × 5.", "7 × 5 = 35 minuten.", U("minuten")) },
        { stap: "Zet in één eenheid", q: C("Hoe schrijf je 3 uur 's middags in 24-uurs?", ["15:00", "13:00", "03:00"], "Zet in één eenheid: tel er 12 bij.", "3 + 12 = 15. Dus 15:00.") }
      ],
      check: [C("Hoe laat is het?", ["9:25", "5:09", "9:05"], "Lees de tijd: de lange wijzer op de 5 is 25 minuten.", "5 × 5 = 25. Het is 9:25. Let op: de korte wijzer is het uur.", Object.assign({ fouten: { "5:09": "Kijk nog eens: de korte wijzer is het uur, de lange de minuten." } }, KL(9, 25))),
        C("Hoe laat is het?", ["2:50", "10:02", "2:10"], "Lees de tijd: lange wijzer op de 10 is 50 minuten.", "10 × 5 = 50 minuten. Het is 2:50.", KL(2, 50)),
        N("Het is 20:00. Hoe laat is dat op de gewone klok? Typ het uur.", 8, "Zet in één eenheid: haal er 12 af.", "20 − 12 = 8. Dus 8 uur 's avonds.", U("uur"))],
      extra: { film: [
        { say: "Kort is het uur, lang zijn de minuten. Hier is het 3 uur.", model: "klok", st: { h: 3, m: 0 } },
        { say: "Lange wijzer op de 6: dat is 30 minuten.", model: "klok", st: { h: 3, m: 30, sector: { van: 0, tot: 30 } } }],
        q: [N("Lange wijzer op de 6. Hoeveel minuten?", 30, "6 × 5.", "6 × 5 = 30 minuten.", U("minuten")), N("Lange wijzer op de 3. Hoeveel minuten?", 15, "3 × 5.", "3 × 5 = 15 minuten.", U("minuten")), N("Lange wijzer op de 9. Hoeveel minuten?", 45, "9 × 5.", "9 × 5 = 45 minuten.", U("minuten"))] },
      zelf: Z("klok", "easy", 6),
      pip: { vraag: "Welke wijzer vertelt het uur?", opties: ["De korte", "De lange", "Allebei"], goed: 0 },
      trucs: ["M13"], verbinding: "klok-graden" },

    { id: "klok-2", titel: "Half, kwart over, kwart voor", doel: "Ik zeg de tijd met half en kwart.",
      warm: [N("Wat is 60 : 4?", 15, "Een kwart van 60.", "60 : 4 = 15."), N("Wat is 60 : 2?", 30, "De helft van 60.", "60 : 2 = 30.")],
      film: [
        { say: "Een kwartier is een kwart van een uur: 15 minuten.", model: "klok", st: { h: 3, m: 15, sector: { van: 0, tot: 15 } } },
        { say: "Lees de tijd: 3:15 is kwart over drie.", model: "klok", st: { h: 3, m: 15 } },
        { say: "Half vier is 3:30. Half een uur vóór vier!", model: "klok", st: { h: 3, m: 30, sector: { van: 0, tot: 30 } },
          jouw: { vraag: "Hoe laat is half vier?", opties: ["3:30", "4:30", "4:00"], goed: 0 } },
        { say: "3:45 is kwart voor vier: nog een kwartier tot 4 uur.", model: "klok", st: { h: 3, m: 45, sector: { van: 45, tot: 60 } } },
        { say: "Spring naar een rond punt: tien over half vier is 3:40.", model: "klok", st: { h: 3, m: 40, sector: { van: 30, tot: 40 } } }
      ],
      samen: [
        { stap: "Lees de tijd", q: C("Hoe laat is het?", ["kwart over zes", "kwart voor zeven", "half zeven"], "Lees de tijd: de lange wijzer staat op de 3. Dat is 15 minuten.", "6:15 is kwart over zes.", KL(6, 15)) },
        { stap: "Zet in één eenheid", q: N("Hoeveel minuten is een kwartier?", 15, "Zet in één eenheid: 60 : 4.", "60 : 4 = 15 minuten.", U("minuten")) },
        { stap: "Spring naar een rond punt", q: C("Tien over half vier is hoe laat?", ["3:40", "4:40", "3:10"], "Spring naar een rond punt: eerst half vier (3:30), dan 10 erbij.", "Half vier = 3:30. 3:30 + 10 min = 3:40.", { fouten: { "4:40": "Bijna! Half vier is 3:30, niet 4:30.", "3:10": "Kijk nog eens: half vier is 3:30. Dan 10 minuten erbij." } }) }
      ],
      check: [C("Hoe laat is het?", ["half zes", "half vijf", "kwart over vijf"], "Lees de tijd: de lange wijzer op de 6 is half.", "5:30 is half zes.", KL(5, 30)), C("Hoe laat is het?", ["kwart voor negen", "kwart over acht", "half negen"], "Lees de tijd: lange wijzer op de 9 is 45 minuten.", "8:45 is kwart voor negen.", KL(8, 45)), N("Hoeveel minuten zijn 3 kwartier?", 45, "Zet in één eenheid: 3 × 15.", "3 × 15 = 45 minuten.", U("minuten"))],
      extra: { film: [
        { say: "Een half uur is 30 minuten. De helft van 60.", model: "klok", st: { h: 2, m: 30, sector: { van: 0, tot: 30 } } },
        { say: "Twee kwartier is 30 minuten: een half uur.", model: "klok", st: { h: 2, m: 30, sector: { van: 0, tot: 30 } } }],
        q: [N("Een half uur is hoeveel minuten?", 30, "De helft van 60.", "60 : 2 = 30.", U("minuten")), N("Twee kwartier is hoeveel minuten?", 30, "2 × 15.", "2 × 15 = 30.", U("minuten")), C("Half acht is…", ["7:30", "8:30", "8:00"], "Half acht is een half uur vóór acht.", "Half acht = 7:30.")] },
      zelf: Z("klok", "easy", 6),
      pip: { vraag: "Hoe laat is half vier?", opties: ["3:30", "4:30", "4:00"], goed: 0 },
      trucs: ["M11", "M13"], verbinding: "klok-breuk" },

    { id: "klok-3", titel: "Uren en minuten", doel: "Ik reken uren om naar minuten.",
      warm: [N("Wat is 60 + 30?", 90, "Tel op.", "60 + 30 = 90."), N("Wat is 2 × 60?", 120, "Twee keer 60.", "2 × 60 = 120.")],
      film: [
        { say: "Eén uur is 60 minuten. Twee uur is 120 minuten.", model: "tabel", st: { rijen: [["uur", 1, 2], ["min", 60, 120]], pijlen: [{ van: 1, naar: 2, label: "× 2" }] } },
        { say: "Zet in één eenheid: anderhalf uur is 60 plus 30 is 90 minuten.", model: "tabel", st: { rijen: [["uur", 1, 0.5, 1.5], ["min", 60, 30, 90]], pijlen: [{ van: 1, naar: 3, label: "+ 30" }] },
          jouw: { vraag: "Hoeveel minuten is 1,5 uur?", opties: ["90", "150", "105"], goed: 0 } },
        { say: "Let op: 1,5 uur is niet 150 minuten. Een uur heeft 60 minuten.", model: "tekst", st: { html: "1,5 uur = 60 + 30 = <b>90 min</b><br>niet 150!" } },
        { say: "Een kwartier is een kwart van een uur: 60 : 4 = 15 minuten.", model: "tabel", st: { rijen: [["uur", 1, 0.25], ["min", 60, 15]], pijlen: [{ van: 1, naar: 2, label: ": 4" }] } },
        { say: "Tel de stukken op: 95 minuten is 1 uur en 35 minuten.", model: "tekst", st: { html: "95 min = 60 + 35<br>= <b>1 u 35 min</b>" } }
      ],
      samen: [
        { stap: "Zet in één eenheid", q: N("2 uur en 15 minuten is hoeveel minuten?", 135, "Zet in één eenheid: 2 uur is 120 minuten.", "120 + 15 = 135 minuten.", U("minuten")) },
        { stap: "Zet in één eenheid", q: N("Hoeveel minuten is 1,5 uur?", 90, "Zet in één eenheid: 1 uur is 60 minuten, 0,5 uur is 30.", "60 + 30 = 90 minuten.", U("minuten", { "150": "Bijna! Een uur heeft 60 minuten, geen 100. 1,5 uur = 60 + 30 = 90.", "105": "Kijk nog eens: een half uur is 30 minuten, niet 45." })) },
        { stap: "Tel de stukken op", q: N("Een film duurt 75 minuten. Hoeveel minuten is dat meer dan 1 uur?", 15, "Tel de stukken op: 60 + ? = 75.", "75 − 60 = 15 minuten.", U("minuten")) }
      ],
      check: [N("Hoeveel minuten is 1,5 uur?", 90, "Zet in één eenheid: 60 + 30.", "1 uur = 60 en een half uur = 30. Samen 90 minuten.", U("minuten", { "150": "Bijna! Een uur heeft 60 minuten, dus 1,5 uur = 90 minuten." })), C("130 minuten is…", ["2 u 10 min", "1 u 30 min", "1 u 70 min"], "Zet in één eenheid: 130 = 60 + 60 + 10.", "130 min = 2 uur en 10 minuten."), C("Welke tijd bestaat niet?", ["14:75", "14:45", "14:15"], "Een uur heeft 60 minuten.", "Er zijn maar 60 minuten in een uur. 14:75 bestaat niet.")],
      extra: { film: [
        { say: "Een uur is 60 minuten. Een half uur is 30.", model: "tabel", st: { rijen: [["uur", 1, 0.5], ["min", 60, 30]], pijlen: [{ van: 1, naar: 2, label: ": 2" }] } },
        { say: "Anderhalf uur is 60 en 30. Samen 90 minuten.", model: "tekst", st: { html: "60 + 30 = <b>90 min</b>" } }],
        q: [N("Hoeveel minuten is 1 uur?", 60, "Een uur heeft 60 minuten.", "1 uur = 60 minuten.", U("minuten")), N("Hoeveel minuten is een half uur?", 30, "De helft van 60.", "60 : 2 = 30.", U("minuten")), N("Hoeveel minuten is 2 uur?", 120, "2 × 60.", "2 × 60 = 120.", U("minuten"))] },
      zelf: Z("klok", "medium", 6),
      pip: { vraag: "Hoeveel minuten is 1,5 uur?", opties: ["90", "150", "105"], goed: 0 },
      trucs: ["M12", "M11"] },

    { id: "klok-4", titel: "Hoe lang duurt het?", doel: "Ik reken tijdsduur uit met een tijdbalk.",
      warm: [N("Hoeveel minuten van 14:50 naar 15:00?", 10, "Tel op naar het hele uur.", "50 + 10 = 60.", U("minuten")), N("Wat is 60 − 25?", 35, "Wat blijft er over van een uur?", "60 − 25 = 35.")],
      film: [
        { say: "De film begint om 14:50 en duurt 1 uur 45. Wanneer is hij uit?", model: "klok", st: { h: 2, m: 50 } },
        { say: "Spring naar een rond punt: 10 minuten naar 15:00.", model: "brug", st: { lo: 0, hi: 105, step: 5, labels: [0, 10, 70, 105], dots: [{ v: 0, label: "14:50", c: "a" }, { v: 10, label: "15:00", c: "b" }], hops: [{ from: 0, to: 10, label: "+ 10 min" }] } },
        { say: "Tel de stukken op: 1 uur naar 16:00, dan nog 35 minuten.", model: "brug", st: { lo: 0, hi: 105, step: 5, labels: [0, 10, 70, 105], dots: [{ v: 0, label: "14:50", c: "a" }, { v: 10, label: "15:00", c: "b" }, { v: 70, label: "16:00", c: "b" }, { v: 105, label: "16:35", c: "ok" }], hops: [{ from: 0, to: 10, label: "+ 10 min" }, { from: 10, to: 70, label: "+ 1 u" }, { from: 70, to: 105, label: "+ 35 min" }] } ,
          jouw: { vraag: "Hoe laat is de film uit?", opties: ["16:35", "16:95", "15:95"], goed: 0 } },
        { say: "Het is 16:35. Check: bijna 2 uur na 14:50, dus kort voor 16:50.", model: "klok", st: { h: 4, m: 35 } }
      ],
      samen: [
        { stap: "Spring naar een rond punt", q: N("Van 9:45 naar 10:00. Hoeveel minuten?", 15, "Spring naar een rond punt: 45 + 15 = 60.", "9:45 + 15 min = 10:00.", U("minuten")) },
        { stap: "Tel de stukken op", q: N("Hoeveel minuten is het van 9:45 tot 11:20?", 95, "Tel de stukken op: 15 + 60 + 20.", "15 + 60 + 20 = 95 minuten.", U("minuten")) },
        { stap: "Lees de tijd", q: C("Een les begint om 10:40 en duurt 50 minuten. Hoe laat is hij uit?", ["11:30", "10:90", "11:10"], "Spring naar een rond punt: 10:40 + 20 = 11:00, dan nog 30.", "20 + 30 = 50 minuten. Het is 11:30.", { fouten: { "10:90": "Kijk nog eens: een uur heeft 60 minuten. 10:90 bestaat niet. Spring eerst naar 11:00." } }) }
      ],
      check: [C("Begin 13:25, duur 2 uur 50. Hoe laat is het afgelopen?", ["16:15", "15:75", "16:25"], "Spring naar een rond punt: 13:25 + 2 uur = 15:25, dan 35 min naar 16:00.", "15:25 + 35 min = 16:00, dan nog 15 min. Dat is 16:15.", { fouten: { "15:75": "Kijk nog eens: 15:75 bestaat niet. Spring eerst naar 16:00." } }), C("Hoe lang is het van 8:50 tot 10:15?", ["1 u 25 min", "1 u 65 min", "2 u 25 min"], "Tel de stukken op: 10 + 60 + 15.", "8:50 → 9:00 (10), → 10:00 (60), → 10:15 (15). Samen 85 min = 1 u 25 min."), N("Hoeveel minuten is het van 11:35 tot 12:10?", 35, "Spring naar een rond punt: 11:35 → 12:00.", "25 + 10 = 35 minuten.", U("minuten"))],
      extra: { film: [
        { say: "Van 7:50 naar 8:00 zijn het 10 minuten.", model: "brug", st: { lo: 0, hi: 70, step: 5, labels: [0, 10, 70], dots: [{ v: 0, label: "7:50", c: "a" }, { v: 10, label: "8:00", c: "b" }], hops: [{ from: 0, to: 10, label: "+ 10 min" }] } },
        { say: "Nog een uur erbij: 9:00. Samen 70 minuten.", model: "brug", st: { lo: 0, hi: 70, step: 5, labels: [0, 10, 70], dots: [{ v: 0, label: "7:50", c: "a" }, { v: 10, label: "8:00", c: "b" }, { v: 70, label: "9:00", c: "ok" }], hops: [{ from: 0, to: 10, label: "+ 10 min" }, { from: 10, to: 70, label: "+ 1 u" }] } }],
        q: [N("Van 7:50 naar 8:00. Hoeveel minuten?", 10, "50 + 10 = 60.", "10 minuten.", U("minuten")), N("Van 7:50 tot 8:30. Hoeveel minuten?", 40, "10 + 30.", "7:50 → 8:00 is 10, dan 30. Samen 40.", U("minuten")), N("Van 7:50 tot 9:00. Hoeveel minuten?", 70, "10 + 60.", "7:50 → 8:00 is 10, dan 60. Samen 70.", U("minuten"))] },
      zelf: Z("klok", "hard", 6),
      pip: { vraag: "Wat doe je eerst bij een tijdsduur?", opties: ["Spring naar een rond punt", "Alles aftrekken", "Minuten bij uren tellen"], goed: 0 },
      trucs: ["M14"], verbinding: "klok-lijn" },

    { id: "klok-5", titel: "De kalender", doel: "Ik lees de kalender en ken het schrikkeljaar.",
      warm: [N("Hoeveel dagen heeft een week?", 7, "Maandag tot en met zondag.", "Een week heeft 7 dagen.", U("dagen")), N("Hoeveel maanden heeft een jaar?", 12, "Januari tot en met december.", "Een jaar heeft 12 maanden.", U("maanden"))],
      film: [
        { say: "Knokkels zijn 31 dagen, kuiltjes zijn 30 dagen.", model: "tekst", st: { html: "knokkel = <b>31</b> dagen<br>kuiltje = <b>30</b> dagen<br>februari: 28 of 29" } },
        { say: "Lees de tijd: juli en augustus zijn allebei een knokkel.", model: "tekst", st: { html: "jan ✊ feb · mrt ✊ apr ⌄ mei ✊ jun ⌄<br>jul ✊ aug ✊ sep ⌄ okt ✊ nov ⌄ dec ✊" } },
        { say: "Februari heeft 28 dagen. Elk vierde jaar heeft hij 29: schrikkeljaar.", model: "tekst", st: { html: "gewoon jaar: 365 dagen<br>schrikkeljaar: <b>366</b> dagen" },
          jouw: { vraag: "Is 2028 een schrikkeljaar?", opties: ["Ja, 2028 : 4 gaat op", "Nee"], goed: 0 } },
        { say: "Spring naar een rond punt: van 25 maart naar 31 maart zijn 6 dagen.", model: "brug", st: { lo: 25, hi: 35, step: 1, labels: [25, 31, 35], dots: [{ v: 25, label: "25 mrt", c: "a" }, { v: 31, label: "31 mrt", c: "b" }, { v: 35, label: "4 apr", c: "ok" }], hops: [{ from: 25, to: 31, label: "+ 6" }, { from: 31, to: 35, label: "+ 4" }] } }
      ],
      samen: [
        { stap: "Lees de tijd", q: C("Hoeveel dagen heeft juli?", ["31", "30", "28"], "Lees de tijd: juli is een knokkel.", "Juli is een knokkelmaand: 31 dagen.") },
        { stap: "Zet in één eenheid", q: N("3 weken is hoeveel dagen?", 21, "Zet in één eenheid: 1 week is 7 dagen.", "3 × 7 = 21 dagen.", U("dagen")) },
        { stap: "Spring naar een rond punt", q: N("Hoeveel dagen is het van 25 maart tot 4 april?", 10, "Spring naar een rond punt: eerst naar 31 maart.", "25 → 31 maart is 6 dagen, dan nog 4. Samen 10 dagen.", U("dagen")) }
      ],
      check: [C("Welk jaar is een schrikkeljaar?", ["2028", "2026", "2027"], "Elk vierde jaar. Past 4 in het jaartal?", "2028 : 4 = 507. Dat gaat precies op."), N("Hoeveel dagen heeft een schrikkeljaar?", 366, "Een gewoon jaar heeft 365 dagen. Er komt er één bij.", "365 + 1 = 366 dagen.", U("dagen")), C("Welke maand heeft 30 dagen?", ["april", "mei", "augustus"], "Zoek het kuiltje op je knokkels.", "April is een kuiltje: 30 dagen.")],
      extra: { film: [
        { say: "Knokkel is 31 dagen, kuiltje is 30. Loop langs je hand.", model: "tekst", st: { html: "✊ ⌄ ✊ ⌄ ✊ ⌄ ✊ | ✊ ⌄ ✊ ⌄ ✊" } },
        { say: "Een gewone februari heeft 28 dagen. Vier weken precies.", model: "tekst", st: { html: "4 × 7 = <b>28</b>" } }],
        q: [N("Hoeveel dagen heeft februari in een gewoon jaar?", 28, "Vier weken.", "4 × 7 = 28 dagen.", U("dagen")), N("Hoeveel dagen zijn 2 weken?", 14, "2 × 7.", "2 × 7 = 14 dagen.", U("dagen")), C("Welke maand heeft 31 dagen?", ["oktober", "november", "juni"], "Oktober is een knokkel.", "Oktober heeft 31 dagen.")] },
      zelf: [C("Welke maand heeft 31 dagen?", ["maart", "april", "juni"], "Zoek de knokkel.", "Maart is een knokkelmaand: 31 dagen."), C("Welk jaar is een schrikkeljaar?", ["2024", "2025", "2023"], "Elk vierde jaar.", "2024 : 4 = 506. Dat gaat op."), N("Hoeveel dagen zijn 5 weken?", 35, "5 × 7.", "5 × 7 = 35 dagen.", U("dagen")), G("klok", "medium"), G("klok", "medium"), G("klok", "medium")],
      pip: { vraag: "Wanneer is het een schrikkeljaar?", opties: ["Elk vierde jaar", "Elk jaar", "Elk tiende jaar"], goed: 0 },
      trucs: ["M15", "M16"] },

    { id: "klok-6", titel: "Kwartaal, decennium, eeuw", doel: "Ik ken kwartaal, decennium en eeuw.",
      warm: [N("Wat is 4 × 3?", 12, "Vier drietallen.", "4 × 3 = 12."), N("Wat is 10 × 10?", 100, "Tien tientallen.", "10 × 10 = 100.")],
      film: [
        { say: "Een jaar heeft 12 maanden. Een kwartaal is 3 maanden.", model: "strook", st: { stroken: [{ n: 4, kleur: [0], label: "3 maanden" }], onder: ["1 jaar = 12 maanden"] } },
        { say: "Zet in één eenheid: vier kwartalen is 12 maanden, dus 1 jaar.", model: "strook", st: { stroken: [{ n: 4, kleur: [0, 1, 2, 3], label: "kwartaal" }], onder: ["4 kwartalen = 1 jaar"] } },
        { say: "Een decennium is 10 jaar. Een eeuw is 100 jaar.", model: "brug", st: { lo: 2000, hi: 2030, step: 10, labels: [2000, 2010, 2020, 2030], dots: [{ v: 2010, label: "decennium = 10 jaar", c: "a" }] },
          jouw: { vraag: "Hoeveel decennia is een eeuw?", opties: ["10", "100", "5"], goed: 0 } },
        { say: "Spring naar een rond punt: van 1998 naar 2000, dan naar 2025.", model: "brug", st: { lo: 1995, hi: 2030, step: 5, labels: [1995, 2000, 2025], dots: [{ v: 1998, label: "1998", c: "a" }, { v: 2000, label: "2000", c: "b" }, { v: 2025, label: "2025", c: "ok" }], hops: [{ from: 1998, to: 2000, label: "+ 2" }, { from: 2000, to: 2025, label: "+ 25" }] } }
      ],
      samen: [
        { stap: "Lees de tijd", q: C("Een kwartaal is…", ["3 maanden", "4 maanden", "1 maand"], "Lees de tijd: een kwart van 12 maanden.", "12 : 4 = 3 maanden.") },
        { stap: "Zet in één eenheid", q: N("2 decennia is hoeveel jaar?", 20, "Zet in één eenheid: 1 decennium is 10 jaar.", "2 × 10 = 20 jaar.", U("jaar")) },
        { stap: "Tel de stukken op", q: N("Hoeveel jaar is het van 1998 tot 2025?", 27, "Spring naar een rond punt: 1998 → 2000, dan 25.", "2 + 25 = 27 jaar.", U("jaar")) }
      ],
      check: [N("Hoeveel kwartalen heeft een jaar?", 4, "12 maanden : 3.", "12 : 3 = 4 kwartalen.", U("kwartalen")), N("Hoeveel jaar zijn 3 decennia?", 30, "3 × 10.", "3 × 10 = 30 jaar.", U("jaar")), N("Een eeuw is hoeveel decennia?", 10, "100 : 10.", "100 : 10 = 10 decennia.", U("decennia"))],
      extra: { film: [
        { say: "Een decennium is 10 jaar. Tien jaar op de tijdbalk.", model: "brug", st: { lo: 2000, hi: 2020, step: 10, labels: [2000, 2010, 2020], dots: [{ v: 2010, label: "+ 10 jaar", c: "a" }] } },
        { say: "Een kwartaal is 3 maanden. Vier kwartalen is een jaar.", model: "strook", st: { stroken: [{ n: 4, kleur: [0], label: "3 maanden" }], onder: ["4 kwartalen = 1 jaar"] } }],
        q: [N("Een decennium is hoeveel jaar?", 10, "Decennium betekent tien jaar.", "Een decennium is 10 jaar.", U("jaar")), N("Een kwartaal is hoeveel maanden?", 3, "12 : 4.", "12 : 4 = 3 maanden.", U("maanden")), N("Een eeuw is hoeveel jaar?", 100, "Eeuw betekent honderd jaar.", "Een eeuw is 100 jaar.", U("jaar"))] },
      zelf: [N("Hoeveel maanden zijn 2 kwartalen?", 6, "2 × 3.", "2 × 3 = 6 maanden.", U("maanden")), N("Hoeveel jaar zijn 5 decennia?", 50, "5 × 10.", "5 × 10 = 50 jaar.", U("jaar")), N("Hoeveel jaar zijn 2 eeuwen?", 200, "2 × 100.", "2 × 100 = 200 jaar.", U("jaar")), G("klok", "hard"), G("klok", "hard"), G("klok", "hard")],
      pip: { vraag: "Hoeveel jaar is een eeuw?", opties: ["100", "10", "1000"], goed: 0 },
      trucs: ["M17"] }
  ],
  proef: { n: 10, gen: ["rekenen/klok"], mix: ["rekenen/meten", "rekenen/geld"], items: [
    C("Hoe laat is het?", ["4:20", "4:04", "5:20"], "Lees de tijd: lange wijzer op de 4 is 20 minuten.", "4 × 5 = 20. Het is 4:20.", KL(4, 20)),
    N("Hoeveel minuten is 1,5 uur?", 90, "Zet in één eenheid: 60 + 30.", "60 + 30 = 90 minuten.", U("minuten", { "150": "Bijna! Een uur heeft 60 minuten, dus 1,5 uur = 90 minuten." })),
    C("14:50 + 1 uur 45 minuten is…", ["16:35", "15:95", "16:05"], "Spring naar een rond punt: 14:50 → 15:00.", "10 min + 1 uur + 35 min = 16:35."),
    C("Welk jaar is een schrikkeljaar?", ["2028", "2027", "2030"], "Elk vierde jaar.", "2028 : 4 = 507. Dat gaat op."),
    C("De film begint om 19:20 en duurt 1 uur 50. Hij is uit om…", ["21:10", "20:70", "21:20"], "Spring naar een rond punt: 19:20 + 40 = 20:00.", "20:00 + 1 u 10 min = 21:10."),
    N("Een les duurt van 10:40 tot 11:25. Hoeveel minuten?", 45, "Spring naar een rond punt: 11:00.", "20 + 25 = 45 minuten.", U("minuten")),
    N("Een bus rijdt elk kwartier. Hoe vaak rijdt hij in 2 uur?", 8, "Zet in één eenheid: 2 uur is 120 minuten.", "120 : 15 = 8 keer.", U("keer")),
    N("Een zwemles duurt 3 kwartier. Hoeveel minuten is dat?", 45, "3 × 15.", "3 × 15 = 45 minuten.", U("minuten"))
  ] }
});

/* ====================== OMTREK & OPPERVLAKTE ====================== */
const BL = (r, k, split) => ({ model: "blokken", st: Object.assign({ rijen: r, kolommen: k, kleur: "a" }, split === undefined ? {} : { split }) });
R("rekenen/opp", {
  aanpak: {
    naam: "De Hokjes-aanpak",
    ezel: "Rand = omtrek, hokjes = oppervlakte", // eigen ezelsbrug
    stappen: ["Rand of hokjes?", "Schrijf de maten op", "Reken met 2×(l+b) of l×b", "Eenheid en check"],
    voorbeeld: { som: "Rechthoek van 8 bij 5 cm", regels: ["Rand of hokjes? We willen allebei weten", "Schrijf de maten op: l = 8, b = 5", "Rand: 2 × (8 + 5) = 26 cm", "Hokjes: 8 × 5 = 40 cm²", "Eenheid en check: cm en cm², 40 is groter dan 26 ✓"] }
  },
  lessen: [
    { id: "opp-1", titel: "Omtrek is de rand", doel: "Ik reken de omtrek van een rechthoek uit.",
      warm: [N("Wat is 6 + 4 + 6 + 4?", 20, "Tel alle vier op.", "6 + 4 + 6 + 4 = 20."), N("Wat is 2 × 9?", 18, "9 + 9.", "2 × 9 = 18.")],
      film: [
        Object.assign({ say: "Een mier loopt rond de tuin. Dat rondje is de omtrek." }, BL(3, 5)),
        Object.assign({ say: "Rand of hokjes? Nu telt alleen de rand." }, BL(3, 5)),
        Object.assign({ say: "Schrijf de maten op: lengte 5, breedte 3." }, BL(3, 5)),
        Object.assign({ say: "Twee lange, twee korte zijden: 5 + 3 + 5 + 3 = 16.", jouw: { vraag: "Hoeveel zijden loopt de mier?", opties: ["4", "2", "3"], goed: 0 } }, BL(3, 5)),
        { say: "Korter: 2 × (5 + 3) = 16. Eerst optellen, dan verdubbelen.", model: "tekst", st: { html: "omtrek = 2 × (l + b)<br>2 × (5 + 3) = <b>16</b>" } }
      ],
      samen: [
        { stap: "Rand of hokjes?", q: C("Hek om een tuin: omtrek of oppervlakte?", ["Omtrek", "Oppervlakte"], "Rand of hokjes? Een hek staat op de rand.", "Een hek staat langs de rand. Dat is de omtrek.") },
        { stap: "Schrijf de maten op", q: N("Een rechthoek is 7 bij 2. Wat is 7 + 2?", 9, "Schrijf de maten op: lengte plus breedte.", "7 + 2 = 9. Dat is de helft van de omtrek.") },
        { stap: "Reken met 2×(l+b) of l×b", q: N("Wat is de omtrek van 7 bij 2?", 18, "Reken met 2 × (l + b): 2 × 9.", "2 × 9 = 18.", U("cm")) }
      ],
      check: [N("Wat is de omtrek van een rechthoek van 6 bij 4 cm?", 20, "Reken met 2 × (l + b).", "2 × (6 + 4) = 20 cm.", U("cm", { "10": "Bijna! Een rechthoek heeft vier zijden. Verdubbel: 2 × (6 + 4).", "24": "Kijk nog eens: 24 is de oppervlakte. De omtrek is de rand." })), N("Een veldje is 20 m lang en 10 m breed. Hoeveel meter hek rondom?", 60, "Rand of hokjes? Hek is de rand.", "2 × (20 + 10) = 60 m.", U("m")), N("Wat is de omtrek van een rechthoek van 8 bij 5 cm?", 26, "Reken met 2 × (l + b). Vergeet niet te verdubbelen.", "2 × (8 + 5) = 26 cm.", U("cm", { "21": "Bijna! Je verdubbelde alleen de 8: 2 × 8 + 5. Verdubbel ook de 5.", "13": "Kijk nog eens: 13 is maar de helft. Verdubbel het." }))],
      extra: { film: [
        Object.assign({ say: "Tel de vier zijden na: 3, 2, 3 en 2." }, BL(2, 3)),
        Object.assign({ say: "Samen 10. Of kort: 2 × (3 + 2).", }, BL(2, 3))],
        q: [N("Omtrek van 3 bij 2?", 10, "2 × (3 + 2).", "2 × 5 = 10.", U("cm")), N("Omtrek van 4 bij 4?", 16, "2 × (4 + 4).", "2 × 8 = 16.", U("cm")), N("Omtrek van 5 bij 1?", 12, "2 × (5 + 1).", "2 × 6 = 12.", U("cm"))] },
      zelf: Z("opp", "easy", 6),
      pip: { vraag: "Hoeveel zijden heeft de omtrek van een rechthoek?", opties: ["4", "2", "6"], goed: 0 },
      trucs: ["M07"] },

    { id: "opp-2", titel: "Oppervlakte zijn de hokjes", doel: "Ik reken de oppervlakte met rijen en kolommen.",
      warm: [N("Wat is 3 × 4?", 12, "3 groepjes van 4.", "3 × 4 = 12."), N("Wat is 5 × 6?", 30, "5 × 5 + 5.", "5 × 6 = 30.")],
      film: [
        Object.assign({ say: "Een vloer met tegels van 1 bij 1 meter." }, BL(3, 4)),
        Object.assign({ say: "Rand of hokjes? Nu tellen de tegels op de vloer." }, BL(3, 4)),
        Object.assign({ say: "Schrijf de maten op: 3 rijen, in elke rij 4 tegels." }, BL(3, 4, 1)),
        Object.assign({ say: "Reken: 3 × 4 = 12 tegels. De oppervlakte is 12 m².", jouw: { vraag: "Hoeveel tegels bij 5 rijen van 6?", opties: ["30", "11", "22"], goed: 0 } }, BL(3, 4)),
        { say: "Waarom lengte keer breedte? Elke rij is even lang. Dus keer.", model: "tekst", st: { html: "4 + 4 + 4 = 3 × 4<br>oppervlakte = <b>l × b</b>" } }
      ],
      samen: [
        { stap: "Rand of hokjes?", q: C("Tegels leggen: omtrek of oppervlakte?", ["Oppervlakte", "Omtrek"], "Rand of hokjes? Tegels vullen de binnenkant.", "Tegels vullen de vloer. Dat is de oppervlakte.") },
        { stap: "Schrijf de maten op", q: N("Een vloer heeft 4 rijen van 5 tegels. Hoeveel tegels?", 20, "Schrijf de maten op: 4 rijen, 5 per rij.", "4 × 5 = 20 tegels.", U("tegels")) },
        { stap: "Reken met 2×(l+b) of l×b", q: N("Wat is de oppervlakte van 6 bij 4 cm?", 24, "Reken met l × b.", "6 × 4 = 24 cm².", U("cm²")) }
      ],
      check: [N("Wat is de oppervlakte van 7 bij 3 cm?", 21, "Reken met l × b.", "7 × 3 = 21 cm².", U("cm²", { "20": "Bijna! 20 is de omtrek. Oppervlakte is 7 × 3." })), N("Een tuin is 9 m bij 4 m. Hoeveel m² gras?", 36, "Rand of hokjes? Gras is de binnenkant.", "9 × 4 = 36 m².", U("m²")), N("Een vloer heeft 5 rijen van 8 tegels. Hoeveel tegels?", 40, "5 × 8.", "5 × 8 = 40 tegels.", U("tegels"))],
      extra: { film: [
        Object.assign({ say: "Tel de hokjes: 2 rijen van 3." }, BL(2, 3)),
        Object.assign({ say: "Twee keer drie is zes hokjes." }, BL(2, 3, 1))],
        q: [N("Oppervlakte van 2 bij 3?", 6, "2 × 3.", "2 × 3 = 6.", U("cm²")), N("Oppervlakte van 4 bij 5?", 20, "4 × 5.", "4 × 5 = 20.", U("cm²")), N("Oppervlakte van 3 bij 3?", 9, "3 × 3.", "3 × 3 = 9.", U("cm²"))] },
      zelf: Z("opp", "easy", 6),
      pip: { vraag: "Waarom is oppervlakte lengte × breedte?", opties: ["Elke rij is even lang, dus keer", "Zo hoort het gewoon", "Omdat je moet optellen"], goed: 0 },
      trucs: ["M08"], verbinding: "tafel-rechthoek" },

    { id: "opp-3", titel: "Omtrek of oppervlakte?", doel: "Ik houd omtrek en oppervlakte uit elkaar.",
      warm: [N("Wat is 2 × (5 + 3)?", 16, "Eerst de haakjes.", "5 + 3 = 8, 2 × 8 = 16."), N("Wat is 4 × 4?", 16, "4 groepjes van 4.", "4 × 4 = 16.")],
      film: [
        Object.assign({ say: "Rand of hokjes? Dat zijn twee verschillende vragen." }, BL(3, 5)),
        Object.assign({ say: "3 bij 5: omtrek 16, oppervlakte 15." }, BL(3, 5)),
        Object.assign({ say: "4 bij 4: ook omtrek 16, maar oppervlakte 16.", jouw: { vraag: "Heeft 4 bij 4 ook omtrek 16?", opties: ["Ja", "Nee"], goed: 0 } }, BL(4, 4)),
        Object.assign({ say: "Nu andersom: oppervlakte 12 kan 3 bij 4 zijn, omtrek 14." }, BL(3, 4)),
        Object.assign({ say: "Of 2 bij 6: ook oppervlakte 12, maar omtrek 16." }, BL(2, 6))
      ],
      samen: [
        { stap: "Rand of hokjes?", q: C("3 bij 4 en 2 bij 6. Wat is bij beide gelijk?", ["De oppervlakte", "De omtrek", "Allebei"], "Rand of hokjes? Reken beide uit.", "3 × 4 = 12 en 2 × 6 = 12. De omtrek is 14 en 16.") },
        { stap: "Reken met 2×(l+b) of l×b", q: N("Wat is de omtrek van 2 bij 6?", 16, "Reken met 2 × (l + b).", "2 × (2 + 6) = 16.", U("cm")) },
        { stap: "Eenheid en check", q: N("Wat is de omtrek van 3 bij 4?", 14, "Eenheid en check: cm, want het is een rand.", "2 × (3 + 4) = 14 cm.", U("cm")) }
      ],
      check: [C("Rechthoek A is 3 bij 5, rechthoek B is 4 bij 4. Welke heeft de grootste oppervlakte?", ["B", "A", "Even groot"], "Rand of hokjes? Reken de hokjes uit.", "A: 3 × 5 = 15. B: 4 × 4 = 16. B is groter."), N("Een tuin heeft oppervlakte 12 m² en is 6 m lang. Hoe breed is hij?", 2, "Welk getal keer 6 is 12?", "6 × 2 = 12. Dus 2 m.", U("m")), N("Een rechthoek heeft omtrek 20 cm en is 6 cm lang. Hoe breed?", 4, "Omtrek 20: l + b = 10.", "20 : 2 = 10. 10 − 6 = 4 cm.", U("cm"))],
      extra: { film: [
        Object.assign({ say: "Dezelfde omtrek kan een andere oppervlakte hebben." }, BL(2, 6)),
        Object.assign({ say: "Reken altijd allebei apart uit." }, BL(3, 4))],
        q: [N("Omtrek van 1 bij 12?", 26, "2 × (1 + 12).", "2 × 13 = 26.", U("cm")), N("Omtrek van 3 bij 4?", 14, "2 × (3 + 4).", "2 × 7 = 14.", U("cm")), N("Oppervlakte van 2 bij 6?", 12, "2 × 6.", "2 × 6 = 12.", U("cm²"))] },
      zelf: Z("opp", "medium", 6),
      pip: { vraag: "Hebben rechthoeken met dezelfde omtrek altijd dezelfde oppervlakte?", opties: ["Nee, niet altijd", "Ja, altijd"], goed: 0 },
      trucs: ["M09"], verbinding: "omtrek-opp" },

    { id: "opp-4", titel: "m², dm² en cm²", doel: "Ik reken vierkante maten om.",
      warm: [N("Wat is 10 × 10?", 100, "Tien tientallen.", "10 × 10 = 100."), N("Hoeveel cm is 1 dm?", 10, "Eén stap omlaag.", "1 dm = 10 cm.", U("cm"))],
      film: [
        Object.assign({ say: "Een vierkant van 1 meter bij 1 meter is 1 m²." }, BL(10, 10)),
        Object.assign({ say: "Schrijf de maten op: elke zijde is 10 dm." }, BL(10, 10)),
        Object.assign({ say: "Tien rijen van tien hokjes: 100 dm².", jouw: { vraag: "Hoeveel dm² is 1 m²?", opties: ["100", "10", "1000"], goed: 0 } }, BL(10, 10, 5)),
        { say: "Je telt in twee richtingen: keer 10 én keer 10.", model: "tekst", st: { html: "10 × 10 = <b>100</b><br>1 m² = 100 dm²" } },
        { say: "Een dm² is 10 cm bij 10 cm: 100 cm².", model: "tekst", st: { html: "1 dm² = 100 cm²<br>1 m² = 100 × 100 = <b>10.000 cm²</b>" } }
      ],
      samen: [
        { stap: "Schrijf de maten op", q: C("1 m is hoeveel dm?", ["10 dm", "100 dm", "1 dm"], "Schrijf de maten op: de ladder gaat met stappen van 10.", "1 m = 10 dm.") },
        { stap: "Reken met 2×(l+b) of l×b", q: N("Hoeveel dm² is 3 m²?", 300, "Reken met 100 per m², want je telt in twee richtingen.", "3 × 100 = 300 dm².", U("dm²", { "30": "Bijna! Je telt in twee richtingen: keer 10 én keer 10, dus keer 100." })) },
        { stap: "Eenheid en check", q: N("Hoeveel cm² is 1 dm²?", 100, "Eenheid en check: 10 cm × 10 cm.", "10 × 10 = 100 cm².", U("cm²")) }
      ],
      check: [N("Hoeveel dm² is 5 m²?", 500, "5 × 100.", "5 × 100 = 500 dm².", U("dm²")), N("Hoeveel cm² is 2 dm²?", 200, "2 × 100.", "2 × 100 = 200 cm².", U("cm²")), N("Hoeveel cm² is 1 m²?", 10000, "1 m² = 100 dm² en 1 dm² = 100 cm².", "100 × 100 = 10.000 cm².", U("cm²", { "100": "Kijk nog eens: 1 m² is 100 dm², en elke dm² is 100 cm². Dus 100 × 100.", "1000": "Bijna! Je telt in twee richtingen. 100 × 100 = 10.000." }))],
      extra: { film: [
        Object.assign({ say: "Een vierkant van 2 dm bij 2 dm heeft 4 hokjes." }, BL(2, 2)),
        Object.assign({ say: "Dus 2 dm bij 2 dm is 4 dm²." }, BL(2, 2, 1))],
        q: [N("Een vierkant van 2 dm bij 2 dm. Hoeveel dm²?", 4, "2 × 2.", "2 × 2 = 4 dm².", U("dm²")), N("Hoeveel dm² is 4 m²?", 400, "4 × 100.", "4 × 100 = 400 dm².", U("dm²")), N("Hoeveel cm is 1 m?", 100, "10 dm van 10 cm.", "1 m = 100 cm.", U("cm"))] },
      zelf: [N("Hoeveel dm² is 2 m²?", 200, "2 × 100.", "2 × 100 = 200 dm².", U("dm²")), N("Hoeveel cm² is 3 dm²?", 300, "3 × 100.", "3 × 100 = 300 cm².", U("cm²")), N("Een kamer is 4 m bij 3 m. Hoeveel m²?", 12, "l × b.", "4 × 3 = 12 m².", U("m²")), N("Een kaart is 20 cm bij 10 cm. Hoeveel cm²?", 200, "l × b.", "20 × 10 = 200 cm².", U("cm²")), G("opp", "medium"), G("opp", "medium")],
      pip: { vraag: "Hoeveel dm² is 1 m²?", opties: ["100", "10", "1000"], goed: 0 },
      trucs: ["M10"], verbinding: "m2-keer" },

    { id: "opp-5", titel: "Figuren omvormen", doel: "Ik reken met een L-vorm door te omvormen.",
      warm: [N("Wat is 6 × 5?", 30, "6 groepjes van 5.", "6 × 5 = 30."), N("Wat is 30 − 4?", 26, "30 min 4.", "30 − 4 = 26.")],
      film: [
        Object.assign({ say: "Een L-vorm. Maak er in gedachten een rechthoek van." }, BL(5, 6)),
        Object.assign({ say: "Schrijf de maten op: de grote rechthoek is 6 bij 5." }, BL(5, 6)),
        Object.assign({ say: "Grote rechthoek: 6 × 5 = 30 hokjes." }, BL(5, 6)),
        Object.assign({ say: "Het lege stuk is 2 bij 2: 4 hokjes.", jouw: { vraag: "Wat is 30 − 4?", opties: ["26", "34", "24"], goed: 0 } }, BL(2, 2)),
        { say: "De omtrek van de L is gelijk aan die van de grote rechthoek: 22.", model: "tekst", st: { html: "oppervlakte: 30 − 4 = <b>26 cm²</b><br>omtrek: 2 × (6 + 5) = <b>22 cm</b>" } }
      ],
      samen: [
        { stap: "Rand of hokjes?", q: C("Een L-vorm. Wat doe je voor de oppervlakte?", ["Grote rechthoek min het lege stuk", "Alle zijden keer twee", "Alleen de lange zijde"], "Rand of hokjes? Hokjes: maak er een rechthoek van.", "Grote rechthoek min het lege stuk.") },
        { stap: "Reken met 2×(l+b) of l×b", q: N("Grote rechthoek 8 bij 5, lege hoek 3 bij 2. Oppervlakte?", 34, "Reken met l × b voor allebei.", "40 − 6 = 34 cm².", U("cm²")) },
        { stap: "Eenheid en check", q: N("Omtrek van de L met grote rechthoek 8 bij 5?", 26, "Eenheid en check: de hoek verandert de omtrek niet.", "2 × (8 + 5) = 26 cm.", U("cm")) }
      ],
      check: [N("Rechthoek 10 bij 6, hoek van 4 bij 3 eruit. Oppervlakte?", 48, "Grote rechthoek min het lege stuk.", "60 − 12 = 48.", U("cm²")), N("Een tuin is 9 m bij 7 m en heeft een hoek van 3 m bij 2 m eruit. Hoeveel m²?", 57, "63 min het lege stuk.", "63 − 6 = 57 m².", U("m²")), N("Wat is de omtrek van die tuin met de hoek eruit?", 32, "Net zo lang als de grote rechthoek.", "2 × (9 + 7) = 32 m.", U("m"))],
      extra: { film: [
        Object.assign({ say: "Eerst de grote rechthoek: 4 bij 3 is 12." }, BL(3, 4)),
        Object.assign({ say: "Haal één hokje weg: 11 hokjes over." }, BL(3, 4))],
        q: [N("Rechthoek 4 bij 3 min 1 hokje. Oppervlakte?", 11, "12 − 1.", "12 − 1 = 11.", U("cm²")), N("Rechthoek 5 bij 5 min hoek van 2 bij 2?", 21, "25 − 4.", "25 − 4 = 21.", U("cm²")), N("Rechthoek 6 bij 4 min hoek van 2 bij 1?", 22, "24 − 2.", "24 − 2 = 22.", U("cm²"))] },
      zelf: Z("opp", "hard", 6),
      pip: { vraag: "Wat doe je bij een L-vorm?", opties: ["Rechthoek maken en het lege stuk eraf", "Alleen de rand tellen", "Alle zijden optellen en verdubbelen"], goed: 0 },
      trucs: ["M07", "M08"] },

    { id: "opp-6", titel: "Tuin, hek en tegels", doel: "Ik kies omtrek of oppervlakte in een verhaal.",
      warm: [N("Wat is 8 × 5?", 40, "8 groepjes van 5.", "8 × 5 = 40."), N("Wat is 2 × (8 + 5)?", 26, "Eerst de haakjes.", "2 × 13 = 26.")],
      film: [
        Object.assign({ say: "Een tuin van 8 m bij 5 m. Een hek of gras?" }, BL(5, 8)),
        Object.assign({ say: "Rand of hokjes? Een hek loopt langs de rand." }, BL(5, 8)),
        Object.assign({ say: "Rand: 2 × (8 + 5) = 26 meter hek." }, BL(5, 8)),
        Object.assign({ say: "Hokjes: 8 × 5 = 40. Gras voor 40 m².", jouw: { vraag: "Welke eenheid hoort bij gras?", opties: ["m²", "m"], goed: 0 } }, BL(5, 8, 3))
      ],
      samen: [
        { stap: "Rand of hokjes?", q: C("Tegels voor een terras: m of m²?", ["m²", "m"], "Rand of hokjes? Tegels vullen de binnenkant.", "Tegels vullen het terras: m².") },
        { stap: "Reken met 2×(l+b) of l×b", q: N("Een hek om een tuin van 6 m bij 4 m. Hoeveel meter?", 20, "Reken met 2 × (l + b).", "2 × (6 + 4) = 20 m.", U("m")) },
        { stap: "Eenheid en check", q: N("Een terras van 5 m bij 3 m. Hoeveel tegels van 1 m²?", 15, "Reken met l × b.", "5 × 3 = 15 tegels.", U("tegels")) }
      ],
      check: [E("Een tuin is 6 m bij 5 m. Gras kost € 2 per m². Wat kost het?", 60, "Hokjes: 6 × 5 = 30 m².", "30 × 2 = € 60."), N("Een tuin is 12 m bij 9 m. Hoeveel meter hek rondom?", 42, "Reken met 2 × (l + b).", "2 × (12 + 9) = 42 m.", U("m")), C("Welke eenheid hoort bij verf voor een muur?", ["m²", "m", "dl"], "Rand of hokjes? Verf bedekt een vlak.", "Een muur is een vlak. Dus m².")],
      extra: { film: [
        Object.assign({ say: "Hek is rand, gras is hokjes." }, BL(3, 4)),
        Object.assign({ say: "Meter voor de rand, vierkante meter voor het vlak." }, BL(3, 4))],
        q: [N("Een tuin 4 m bij 3 m. Meter hek?", 14, "2 × (4 + 3).", "2 × 7 = 14.", U("m")), N("Een tuin 4 m bij 3 m. Hoeveel m² gras?", 12, "4 × 3.", "4 × 3 = 12.", U("m²")), C("Een bord is 2 m bij 1 m. Welke eenheid hoort bij de verf?", ["m²", "m"], "Verf bedekt een vlak.", "Een vlak meet je in m².")] },
      zelf: Z("opp", "medium", 6),
      pip: { vraag: "Welke eenheid hoort bij oppervlakte?", opties: ["m²", "m", "l"], goed: 0 },
      trucs: ["M07", "M08"] }
  ],
  proef: { n: 10, gen: ["rekenen/opp"], mix: ["rekenen/meten", "rekenen/geld"], items: [
    N("Wat is de omtrek van een rechthoek van 8 bij 5 cm?", 26, "Reken met 2 × (l + b).", "2 × 13 = 26 cm.", U("cm", { "21": "Bijna! Verdubbel ook de 5." })),
    N("Wat is de oppervlakte van een rechthoek van 7 bij 6 cm?", 42, "Reken met l × b.", "7 × 6 = 42 cm².", U("cm²")),
    N("Hoeveel dm² is 3 m²?", 300, "Je telt in twee richtingen.", "3 × 100 = 300 dm².", U("dm²")),
    N("Een rechthoek van 10 bij 6 heeft een hoek van 4 bij 3 eruit. Oppervlakte?", 48, "Grote rechthoek min het lege stuk.", "60 − 12 = 48 cm².", U("cm²")),
    N("Een schoolplein is 30 m lang en 20 m breed. Hoeveel meter hek rondom?", 100, "Rand of hokjes? Hek is de rand.", "2 × (30 + 20) = 100 m.", U("m")),
    N("Een zaal is 12 m bij 8 m. Hoeveel tegels van 1 m² passen erin?", 96, "Rand of hokjes? Tegels zijn hokjes.", "12 × 8 = 96 tegels.", U("tegels")),
    E("Een tuin is 7 m bij 4 m. Gras kost € 3 per m². Wat kost het?", 84, "7 × 4 = 28 m².", "28 × 3 = € 84."),
    C("Rechthoek A is 3 bij 8, rechthoek B is 5 bij 5. Welke heeft de grootste oppervlakte?", ["B", "A", "Even groot"], "Rand of hokjes? Reken de hokjes uit.", "A: 3 × 8 = 24. B: 5 × 5 = 25. B is groter.")
  ] }
});

/* ============================== SCHAAL (groep 7-8) ============================== */
const TBS = (a, b) => ({ model: "tabel", st: { rijen: [["tekening", ...a], ["echt", ...b]], pijlen: [{ van: 1, naar: a.length, label: "× " + (b[0] / a[0]) }] } });
R("rekenen/schaal", {
  aanpak: {
    naam: "De Schaal-aanpak",
    ezel: "Tekening keer schaal is echt", // eigen ezelsbrug
    stappen: ["Lees de schaal", "Meet op de tekening", "Keer de schaal", "Zet om en check"],
    voorbeeld: { som: "3 cm op de tekening, schaal 1 : 100", regels: ["Lees de schaal: 1 cm is 100 cm echt", "Meet op de tekening: 3 cm", "Keer de schaal: 3 × 100 = 300 cm", "Zet om: 300 cm = 3 m", "Check: een kamer van 3 m kan ✓"] }
  },
  lessen: [
    { id: "schaal-1", titel: "Wat is schaal?", doel: "Ik reken van tekening naar echt.",
      warm: [N("Wat is 4 × 100?", 400, "Zet twee nullen erachter.", "4 × 100 = 400."), N("Wat is 3 × 50?", 150, "3 × 5 = 15, dan een nul.", "3 × 50 = 150.")],
      film: [
        { say: "Op een plattegrond is alles kleiner. De schaal zegt hoeveel.", model: "tekst", st: { html: "plattegrond van het klaslokaal<br>schaal <b>1 : 100</b>" } },
        Object.assign({ say: "Lees de schaal: 1 cm op papier is 100 cm echt." }, TBS([1, 2, 3], [100, 200, 300])),
        Object.assign({ say: "Meet 3 cm. Keer de schaal: 3 × 100 = 300.", jouw: { vraag: "Hoeveel cm is dat echt?", opties: ["300", "103", "30"], goed: 0 } }, TBS([1, 2, 3], [100, 200, 300])),
        { say: "Zet om en check: 300 cm is 3 m. Dat kan.", model: "tekst", st: { html: "300 cm = <b>3 m</b> ✓" } }
      ],
      samen: [
        { stap: "Lees de schaal", q: C("Schaal 1 : 50. Wat is 1 cm op de tekening?", ["50 cm echt", "50 mm echt", "5 cm echt"], "Lees de schaal: het getal na de dubbele punt is de factor.", "1 : 50 betekent 1 cm op papier is 50 cm echt.") },
        { stap: "Keer de schaal", q: N("Schaal 1 : 100. De tekening is 4 cm. Hoeveel cm echt?", 400, "Keer de schaal: 4 × 100.", "4 × 100 = 400 cm.", U("cm", { "104": "Bijna! Je telt niet op, maar keer de schaal.", "40": "Kijk nog eens: schaal 1 : 100, dus keer 100." })) },
        { stap: "Zet om en check", q: N("Hoeveel meter is 300 cm?", 3, "Zet om en check: 100 cm is 1 m.", "300 : 100 = 3 m.", U("m")) }
      ],
      check: [N("Schaal 1 : 10. De tekening is 7 cm. Hoeveel cm echt?", 70, "Keer de schaal.", "7 × 10 = 70 cm.", U("cm")), N("Schaal 1 : 50. De tekening is 5 cm. Hoeveel cm echt?", 250, "Keer de schaal: 5 × 50.", "5 × 50 = 250 cm.", U("cm")), N("Schaal 1 : 100. De tekening is 6 cm. Hoeveel meter echt?", 6, "6 × 100 = 600 cm. Zet om.", "600 cm = 6 m.", U("m"))],
      extra: { film: [Object.assign({ say: "Schaal 1 : 10: 1 cm op papier is 10 cm echt." }, TBS([1, 2], [10, 20])), Object.assign({ say: "Twee cm op papier is dan 20 cm echt." }, TBS([1, 2], [10, 20]))],
        q: [N("Schaal 1 : 100. Tekening 2 cm. Echt?", 200, "2 × 100.", "2 × 100 = 200 cm.", U("cm")), N("Schaal 1 : 10. Tekening 3 cm. Echt?", 30, "3 × 10.", "3 × 10 = 30 cm.", U("cm")), N("Schaal 1 : 50. Tekening 2 cm. Echt?", 100, "2 × 50.", "2 × 50 = 100 cm.", U("cm"))] },
      zelf: Z("schaal", "easy", 6),
      pip: { vraag: "Schaal 1 : 100. Wat is 1 cm op de tekening echt?", opties: ["100 cm", "10 cm", "1000 cm"], goed: 0 },
      trucs: ["M21"] },

    { id: "schaal-2", titel: "Schaal met een tabel", doel: "Ik gebruik een tabel en reken om naar meters.",
      warm: [N("Wat is 5 × 200?", 1000, "5 × 2 = 10, dan twee nullen.", "5 × 200 = 1000."), N("Hoeveel meter is 1000 cm?", 10, "100 cm is 1 m.", "1000 : 100 = 10 m.", U("m"))],
      film: [
        { say: "Schaal 1 : 200. Maak een tabel met tekening en echt.", model: "tabel", st: { rijen: [["tekening", 1, 3, 5], ["echt", 200, 600, 1000]], pijlen: [{ van: 1, naar: 3, label: "× 5" }] } },
        { say: "Meet op de tekening: 5 cm. Keer de schaal: 5 × 200.", model: "tabel", st: { rijen: [["tekening", 1, 3, 5], ["echt", 200, 600, 1000]], pijlen: [{ van: 1, naar: 3, label: "× 5" }] } },
        { say: "Zet om: 1000 cm is 10 meter.", model: "tekst", st: { html: "1000 cm : 100 = <b>10 m</b>" }, jouw: { vraag: "Hoeveel m is 600 cm?", opties: ["6 m", "60 m", "600 m"], goed: 0 } },
        { say: "Check: een schoolplein van 10 meter kan best.", model: "tekst", st: { html: "10 m ≈ tien grote stappen ✓" } }
      ],
      samen: [
        { stap: "Lees de schaal", q: C("Schaal 1 : 200. Wat is 3 cm op de tekening?", ["600 cm echt", "203 cm echt", "60 cm echt"], "Lees de schaal: 1 cm is 200 cm.", "3 × 200 = 600 cm.") },
        { stap: "Keer de schaal", q: N("Schaal 1 : 200. De tekening is 5 cm. Hoeveel meter echt?", 10, "Keer de schaal en zet om.", "5 × 200 = 1000 cm = 10 m.", U("m", { "1000": "Bijna! Dat is in cm. Zet om: deel door 100 voor meters." })) },
        { stap: "Zet om en check", q: N("Schaal 1 : 25. De tekening is 4 cm. Hoeveel cm echt?", 100, "Keer de schaal: 4 × 25.", "4 × 25 = 100 cm.", U("cm")) }
      ],
      check: [N("Schaal 1 : 500. De tekening is 2 cm. Hoeveel meter echt?", 10, "2 × 500 = 1000 cm. Zet om.", "1000 cm = 10 m.", U("m")), N("Schaal 1 : 1000. De tekening is 3 cm. Hoeveel meter echt?", 30, "3 × 1000 = 3000 cm. Zet om.", "3000 cm = 30 m.", U("m")), N("Schaal 1 : 50. De tekening is 8 cm. Hoeveel meter echt?", 4, "8 × 50 = 400 cm.", "400 cm = 4 m.", U("m"))],
      extra: { film: [Object.assign({ say: "Schaal 1 : 100: 4 cm op papier is 400 cm echt." }, TBS([1, 4], [100, 400])), { say: "Zet om: 400 cm is 4 meter.", model: "tekst", st: { html: "400 cm = <b>4 m</b>" } }],
        q: [N("Schaal 1 : 100. Tekening 4 cm. Hoeveel meter echt?", 4, "4 × 100 = 400 cm.", "400 cm = 4 m.", U("m")), N("Schaal 1 : 100. Tekening 7 cm. Hoeveel meter echt?", 7, "7 × 100 = 700 cm.", "700 cm = 7 m.", U("m")), N("Schaal 1 : 50. Tekening 6 cm. Hoeveel meter echt?", 3, "6 × 50 = 300 cm.", "300 cm = 3 m.", U("m"))] },
      zelf: Z("schaal", "medium", 6),
      pip: { vraag: "Wat doe je na de keersom met cm?", opties: ["Zet om naar meter als dat handig is", "Niets", "Tel de schaal erbij op"], goed: 0 },
      trucs: ["M21"], verbinding: "tabel-schaal" },

    { id: "schaal-3", titel: "Van echt naar tekening", doel: "Ik reken terug van echt naar de tekening.",
      warm: [N("Wat is 600 : 100?", 6, "Haal twee nullen weg.", "600 : 100 = 6."), N("Wat is 400 : 50?", 8, "40 : 5.", "400 : 50 = 8.")],
      film: [
        { say: "Nu andersom. Een kamer is 5 meter. Schaal 1 : 100.", model: "tekst", st: { html: "echt: 5 m<br>schaal 1 : 100" } },
        { say: "Zet om: 5 meter is 500 cm.", model: "tabel", st: { rijen: [["tekening", 1, 5], ["echt", 100, 500]], pijlen: [{ van: 1, naar: 2, label: "× 5" }] } },
        { say: "Deel door de schaal: 500 : 100 = 5 cm op papier.", model: "tabel", st: { rijen: [["tekening", 1, 5], ["echt", 100, 500]], pijlen: [{ van: 2, naar: 1, label: ": 100" }] },
          jouw: { vraag: "Hoeveel cm op papier?", opties: ["5", "500", "50"], goed: 0 } },
        { say: "Check: 5 cm past op een blaadje.", model: "tekst", st: { html: "5 cm op papier ✓" } }
      ],
      samen: [
        { stap: "Lees de schaal", q: C("Echt 8 m, schaal 1 : 100. Wat reken je eerst?", ["8 m naar 800 cm", "8 × 100 meteen", "8 + 100"], "Lees de schaal en zet om naar cm.", "8 m = 800 cm.") },
        { stap: "Keer de schaal", q: N("Echt 800 cm, schaal 1 : 100. Hoeveel cm op papier?", 8, "Nu delen: 800 : 100.", "800 : 100 = 8 cm.", U("cm")) },
        { stap: "Zet om en check", q: N("Echt 12 m, schaal 1 : 200. Hoeveel cm op papier?", 6, "12 m = 1200 cm. Dan delen door 200.", "1200 : 200 = 6 cm.", U("cm")) }
      ],
      check: [N("Echt 4 m, schaal 1 : 50. Hoeveel cm op papier?", 8, "400 cm : 50.", "400 : 50 = 8 cm.", U("cm")), N("Echt 6 m, schaal 1 : 100. Hoeveel cm op papier?", 6, "600 cm : 100.", "600 : 100 = 6 cm.", U("cm")), N("Echt 20 m, schaal 1 : 500. Hoeveel cm op papier?", 4, "2000 cm : 500.", "2000 : 500 = 4 cm.", U("cm"))],
      extra: { film: [{ say: "Echt 3 meter is 300 cm. Schaal 1 : 100.", model: "tabel", st: { rijen: [["tekening", 1, 3], ["echt", 100, 300]], pijlen: [{ van: 2, naar: 1, label: ": 100" }] } }, { say: "Op papier is dat 3 cm.", model: "tekst", st: { html: "300 : 100 = <b>3 cm</b>" } }],
        q: [N("Echt 2 m, schaal 1 : 100. Op papier?", 2, "200 : 100.", "200 : 100 = 2 cm.", U("cm")), N("Echt 5 m, schaal 1 : 50. Op papier?", 10, "500 : 50.", "500 : 50 = 10 cm.", U("cm")), N("Echt 1 m, schaal 1 : 10. Op papier?", 10, "100 : 10.", "100 : 10 = 10 cm.", U("cm"))] },
      zelf: Z("schaal", "hard", 6),
      pip: { vraag: "Van echt naar tekening: keer of deel je door de schaal?", opties: ["Deel", "Keer"], goed: 0 },
      trucs: ["M21"] }
  ],
  proef: { n: 10, gen: ["rekenen/schaal"], mix: ["rekenen/meten", "rekenen/snelheid"], items: [
    N("Schaal 1 : 100. De tekening is 6 cm. Hoeveel cm echt?", 600, "Keer de schaal.", "6 × 100 = 600 cm.", U("cm")),
    N("Schaal 1 : 50. De tekening is 4 cm. Hoeveel cm echt?", 200, "Keer de schaal.", "4 × 50 = 200 cm.", U("cm")),
    N("Op een plattegrond is de gang 5 cm. Schaal 1 : 200. Hoeveel meter is de gang echt?", 10, "5 × 200 = 1000 cm.", "1000 cm = 10 m.", U("m")),
    N("Een speeltuin is echt 20 m lang. Schaal 1 : 500. Hoeveel cm op papier?", 4, "20 m = 2000 cm. Dan delen.", "2000 : 500 = 4 cm.", U("cm")),
    N("Schaal 1 : 1000. De tekening is 3 cm. Hoeveel meter echt?", 30, "3 × 1000 = 3000 cm.", "3000 cm = 30 m.", U("m")),
    N("Een tafel is echt 150 cm. Schaal 1 : 50. Hoeveel cm op papier?", 3, "Deel door de schaal.", "150 : 50 = 3 cm.", U("cm"))
  ] }
});

/* ============================== SNELHEID (groep 7-8) ============================== */
const TBV = (u, a, b, lab, van, naar) => ({ model: "tabel", st: { rijen: [["uur", ...a], ["km", ...b]], pijlen: [{ van: van || 1, naar: naar || a.length, label: lab }] } });
R("rekenen/snelheid", {
  aanpak: {
    naam: "De Snelheidstabel-aanpak",
    ezel: "Per uur, dan keer de uren", // eigen ezelsbrug
    stappen: ["Lees snelheid en tijd", "Zet de tijd in uren", "Maak een tabel", "Keer en check"],
    voorbeeld: { som: "15 km per uur, 2,5 uur", regels: ["Lees snelheid en tijd: 15 km per uur, 2,5 uur", "Zet de tijd in uren: 2,5 = 2 en een half", "Maak een tabel: 1 u = 15 km, 2 u = 30 km, 0,5 u = 7,5 km", "Keer en check: 30 + 7,5 = 37,5 km; 3 × 15 = 45 is iets meer ✓"] }
  },
  lessen: [
    { id: "snelheid-1", titel: "Kilometers per uur", doel: "Ik reken afstand uit met snelheid en tijd.",
      warm: [N("Wat is 3 × 5?", 15, "3 groepjes van 5.", "3 × 5 = 15."), N("Wat is 2 × 15?", 30, "15 + 15.", "2 × 15 = 30.")],
      film: [
        Object.assign({ say: "Een wandelaar loopt ongeveer 5 km per uur." }, TBV("", [1, 2, 3], [5, 10, 15], "× 3")),
        Object.assign({ say: "Een fietser rijdt ongeveer 15 km per uur." }, TBV("", [1, 2, 3], [15, 30, 45], "× 3")),
        Object.assign({ say: "Lees snelheid en tijd: 15 km per uur, 2 uur. Maak een tabel.", jouw: { vraag: "Hoeveel km in 2 uur?", opties: ["30", "17", "15"], goed: 0 } }, TBV("", [1, 2, 3], [15, 30, 45], "× 2", 1, 2)),
        { say: "Keer en check: 2 × 15 = 30 km. Een fietser komt dus ver.", model: "tekst", st: { html: "2 × 15 = <b>30 km</b> ✓" } }
      ],
      samen: [
        { stap: "Lees snelheid en tijd", q: C("Een fietser rijdt 15 km per uur. Hoe ver in 1 uur?", ["15 km", "30 km", "1 km"], "Lees snelheid en tijd: per uur is in 1 uur.", "In 1 uur 15 km.") },
        { stap: "Maak een tabel", q: N("Een wandelaar loopt 5 km per uur. Hoeveel km in 3 uur?", 15, "Maak een tabel: 1 uur 5 km, 2 uur 10 km.", "3 × 5 = 15 km.", U("km")) },
        { stap: "Keer en check", q: N("Een bus rijdt 40 km per uur. Hoeveel km in 2 uur?", 80, "Keer en check: 2 × 40.", "2 × 40 = 80 km.", U("km", { "42": "Bijna! Je telt op. Per uur 40 km: keer het aantal uren." })) }
      ],
      check: [N("Een fietser rijdt 15 km per uur. Hoeveel km in 2 uur?", 30, "Maak een tabel.", "2 × 15 = 30 km.", U("km")), N("Een boot vaart 20 km per uur. Hoeveel km in 3 uur?", 60, "Keer en check: 3 × 20.", "3 × 20 = 60 km.", U("km")), C("Hoe ver loopt een wandelaar in 2 uur ongeveer?", ["ongeveer 10 km", "ongeveer 100 km", "ongeveer 1 km"], "Een wandelaar loopt ongeveer 5 km per uur.", "2 × 5 = 10 km.")],
      extra: { film: [Object.assign({ say: "In 1 uur 10 km. In 2 uur dubbel zoveel." }, TBV("", [1, 2], [10, 20], "× 2")), { say: "Keer het aantal uren: 2 × 10 = 20 km.", model: "tekst", st: { html: "2 × 10 = <b>20 km</b>" } }],
        q: [N("10 km per uur. Hoeveel km in 2 uur?", 20, "2 × 10.", "2 × 10 = 20.", U("km")), N("5 km per uur. Hoeveel km in 2 uur?", 10, "2 × 5.", "2 × 5 = 10.", U("km")), N("30 km per uur. Hoeveel km in 3 uur?", 90, "3 × 30.", "3 × 30 = 90.", U("km"))] },
      zelf: Z("snelheid", "easy", 6),
      pip: { vraag: "Hoeveel km loop je ongeveer in 1 uur?", opties: ["5", "50", "500"], goed: 0 },
      trucs: ["M06"] },

    { id: "snelheid-2", titel: "Halve uren en een tabel", doel: "Ik reken met halve uren in een tabel.",
      warm: [N("Wat is de helft van 60?", 30, "60 : 2.", "60 : 2 = 30."), N("Wat is de helft van 20?", 10, "20 : 2.", "20 : 2 = 10.")],
      film: [
        { say: "Een auto rijdt 60 km per uur. Hoe ver in anderhalf uur?", model: "tabel", st: { rijen: [["uur", 1, 0.5, 1.5], ["km", 60, 30, 90]], pijlen: [{ van: 1, naar: 2, label: ": 2" }] } },
        { say: "Zet de tijd in uren: 1,5 uur is 1 uur plus een half uur.", model: "tabel", st: { rijen: [["uur", 1, 0.5, 1.5], ["km", 60, 30, 90]], pijlen: [{ van: 1, naar: 2, label: ": 2" }] } },
        { say: "Maak een tabel: 1 uur is 60 km. Een half uur is 30 km.", model: "tabel", st: { rijen: [["uur", 1, 0.5, 1.5], ["km", 60, 30, 90]], pijlen: [{ van: 2, naar: 3, label: "+ 60" }] },
          jouw: { vraag: "Hoeveel km in 1,5 uur?", opties: ["90", "120", "61,5"], goed: 0 } },
        { say: "Keer en check: 60 + 30 = 90 km. Minder dan 2 × 60.", model: "tekst", st: { html: "60 + 30 = <b>90 km</b> ✓" } }
      ],
      samen: [
        { stap: "Zet de tijd in uren", q: N("30 minuten is hoeveel uur? Typ met komma.", 0.5, "Zet de tijd in uren: een half uur.", "30 : 60 = 0,5 uur.", U("uur")) },
        { stap: "Maak een tabel", q: N("20 km per uur. Hoeveel km in een half uur?", 10, "Maak een tabel: de helft van 20.", "20 : 2 = 10 km.", U("km")) },
        { stap: "Keer en check", q: N("20 km per uur. Hoeveel km in 2,5 uur?", 50, "Keer en check: 2 uur is 40, een half uur is 10.", "40 + 10 = 50 km.", U("km", { "40": "Bijna! Je vergat het halve uur: 10 km erbij." })) }
      ],
      check: [N("Een auto rijdt 60 km per uur. Hoeveel km in 1,5 uur?", 90, "Maak een tabel: 60 + 30.", "60 + 30 = 90 km.", U("km")), N("Een fietser rijdt 12 km per uur. Hoeveel km in 2,5 uur?", 30, "2 uur is 24, een half uur is 6.", "24 + 6 = 30 km.", U("km")), N("Een bus rijdt 30 km per uur. Hoeveel km in 30 minuten?", 15, "Zet de tijd in uren: 0,5 uur.", "30 : 2 = 15 km.", U("km"))],
      extra: { film: [{ say: "Een half uur is de helft van een uur.", model: "tabel", st: { rijen: [["uur", 1, 0.5], ["km", 20, 10]], pijlen: [{ van: 1, naar: 2, label: ": 2" }] } }, { say: "Bij 20 km per uur is dat 10 km.", model: "tekst", st: { html: "20 : 2 = <b>10 km</b>" } }],
        q: [N("40 km per uur. Hoeveel km in een half uur?", 20, "40 : 2.", "40 : 2 = 20.", U("km")), N("10 km per uur. Hoeveel km in 1,5 uur?", 15, "10 + 5.", "10 + 5 = 15.", U("km")), N("30 km per uur. Hoeveel km in 2,5 uur?", 75, "60 + 15.", "60 + 15 = 75.", U("km"))] },
      zelf: Z("snelheid", "hard", 6),
      pip: { vraag: "Hoeveel uur is 30 minuten?", opties: ["0,5", "30", "3"], goed: 0 },
      trucs: ["M06", "M12"], verbinding: "snelheid-tabel" },

    { id: "snelheid-3", titel: "Hoe lang duurt de reis?", doel: "Ik reken uit hoe lang een reis duurt.",
      warm: [N("Wat is 45 : 15?", 3, "Hoe vaak past 15 in 45?", "45 : 15 = 3."), N("Wat is 100 : 50?", 2, "Hoe vaak past 50 in 100?", "100 : 50 = 2.")],
      film: [
        { say: "Een fietstocht is 45 km. Je fietst 15 km per uur.", model: "tabel", st: { rijen: [["uur", 1, 2, 3], ["km", 15, 30, 45]], pijlen: [{ van: 1, naar: 3, label: "× 3" }] } },
        { say: "Lees snelheid en tijd: hoeveel uur is er nodig voor 45 km?", model: "tabel", st: { rijen: [["uur", 1, 2, 3], ["km", 15, 30, 45]], pijlen: [{ van: 1, naar: 3, label: "× 3" }] } },
        { say: "Maak een tabel: 15, 30, 45. Na 3 uur ben je er.", model: "tabel", st: { rijen: [["uur", 1, 2, 3], ["km", 15, 30, 45]], pijlen: [{ van: 2, naar: 3, label: "+ 15" }] },
          jouw: { vraag: "Hoeveel uur duurt het?", opties: ["3", "30", "45"], goed: 0 } },
        { say: "Keer en check: 3 × 15 = 45 km. Klopt.", model: "tekst", st: { html: "3 × 15 = 45 ✓<br>45 : 15 = <b>3 uur</b>" } }
      ],
      samen: [
        { stap: "Lees snelheid en tijd", q: C("60 km met 20 km per uur. Wat zoek je?", ["Hoeveel uur", "Hoeveel km", "Hoeveel euro"], "Lees snelheid en tijd: de afstand is al bekend.", "De afstand is bekend. Je zoekt het aantal uren.") },
        { stap: "Maak een tabel", q: N("60 km met 20 km per uur. Hoeveel uur?", 3, "Maak een tabel: 20, 40, 60.", "60 : 20 = 3 uur.", U("uur")) },
        { stap: "Keer en check", q: N("60 km met 40 km per uur. Hoeveel uur? Typ met komma.", 1.5, "Keer en check: 40 + 20 = 60.", "1 uur 40 km, een half uur 20 km. Samen 1,5 uur.", U("uur")) }
      ],
      check: [N("100 km met 50 km per uur. Hoeveel uur?", 2, "Maak een tabel.", "100 : 50 = 2 uur.", U("uur")), N("30 km met 15 km per uur. Hoeveel uur?", 2, "15, 30.", "30 : 15 = 2 uur.", U("uur")), N("10 km wandelen met 5 km per uur. Hoeveel uur?", 2, "5, 10.", "10 : 5 = 2 uur.", U("uur"))],
      extra: { film: [{ say: "20 km per uur. Hoe lang voor 40 km?", model: "tabel", st: { rijen: [["uur", 1, 2], ["km", 20, 40]], pijlen: [{ van: 1, naar: 2, label: "× 2" }] } }, { say: "Na 2 uur is het 40 km.", model: "tekst", st: { html: "40 : 20 = <b>2 uur</b>" } }],
        q: [N("40 km met 20 km per uur. Hoeveel uur?", 2, "20, 40.", "40 : 20 = 2.", U("uur")), N("90 km met 30 km per uur. Hoeveel uur?", 3, "30, 60, 90.", "90 : 30 = 3.", U("uur")), N("15 km met 5 km per uur. Hoeveel uur?", 3, "5, 10, 15.", "15 : 5 = 3.", U("uur"))] },
      zelf: Z("snelheid", "medium", 6),
      pip: { vraag: "Hoe vind je het aantal uren?", opties: ["Afstand gedeeld door snelheid", "Afstand keer snelheid", "Snelheid min afstand"], goed: 0 },
      trucs: ["M06"] }
  ],
  proef: { n: 10, gen: ["rekenen/snelheid"], mix: ["rekenen/klok", "rekenen/schaal"], items: [
    N("Een fietser rijdt 15 km per uur. Hoeveel km in 2 uur?", 30, "Keer en check.", "2 × 15 = 30 km.", U("km")),
    N("Een auto rijdt 60 km per uur. Hoeveel km in 1,5 uur?", 90, "Maak een tabel: 60 + 30.", "60 + 30 = 90 km.", U("km")),
    N("Een boot vaart 20 km per uur. Hoeveel uur voor 60 km?", 3, "20, 40, 60.", "60 : 20 = 3 uur.", U("uur")),
    N("Een bus rijdt 45 km per uur. Hoeveel km in 2 uur?", 90, "2 × 45.", "2 × 45 = 90 km.", U("km")),
    N("Nina loopt 4 km per uur. Hoeveel km loopt zij in 2,5 uur?", 10, "8 en nog 2.", "2 × 4 = 8 en een half uur is 2. Samen 10 km.", U("km")),
    N("Een tocht van 36 km fiets je met 12 km per uur. Hoeveel uur?", 3, "12, 24, 36.", "36 : 12 = 3 uur.", U("uur"))
  ] }
});

/* ============================== KASSA ============================== */
R("rekenen/kassa", {
  aanpak: {
    naam: "De Kassa-aanpak",
    ezel: "Prijs, betaald, optellen", // eigen ezelsbrug
    stappen: ["Lees prijs en betaald", "Tel op vanaf de prijs", "Pak de stukken", "Check met aftrekken"],
    voorbeeld: { som: "Prijs € 4,35, betaald € 10", regels: ["Lees prijs en betaald: 4,35 en 10", "Tel op vanaf de prijs: 4,35 → 4,50 (15 ct) → 5 (50 ct) → 10 (€ 5)", "Pak de stukken: € 5, 50 ct, 10 ct, 5 ct", "Check met aftrekken: 10 − 4,35 = € 5,65 ✓"] }
  },
  lessen: [
    { id: "kassa-1", titel: "Precies betalen", doel: "Ik betaal een bedrag precies met stukken.",
      warm: [E("Wat is € 1 + € 0,50?", 1.5, "Euro en cent apart.", "1 + 0,50 = € 1,50."), N("Hoeveel cent is € 2?", 200, "1 euro is 100 cent.", "2 × 100 = 200 cent.", U("cent"))],
      film: [
        { say: "Een koekje kost € 3,75. Je betaalt precies.", model: "geld", st: { centen: [] } },
        { say: "Lees prijs en betaald: € 3,75 precies. Groot eerst: € 2.", model: "geld", st: { centen: [200] } },
        { say: "Dan € 1, dan 50 cent, 20 cent en 5 cent.", model: "geld", st: { centen: [200, 100, 50, 20, 5] },
          jouw: { vraag: "Hoeveel stukken zijn dat?", opties: ["5", "6", "4"], goed: 0 } },
        { say: "Check met aftrekken: 2 + 1 + 0,75 = 3,75.", model: "tekst", st: { html: "2 + 1 + 0,50 + 0,20 + 0,05 = <b>€ 3,75</b> ✓" } }
      ],
      samen: [
        { stap: "Lees prijs en betaald", q: C("Je betaalt precies € 2,60. Welk stuk pak je eerst?", ["€ 2", "€ 5", "50 cent"], "Lees prijs en betaald: pak het grootste stuk dat past.", "€ 5 is te veel. € 2 past.") },
        { stap: "Pak de stukken", q: N("Hoeveel stukken minstens voor € 2,60?", 3, "Pak de stukken: 2 + 50 ct + 10 ct.", "€ 2 + 50 ct + 10 ct = 2,60. Dat zijn 3 stukken.", U("stukken")) },
        { stap: "Check met aftrekken", q: E("Je hebt € 5 + € 2 + 20 cent. Hoeveel geld is dat?", 7.2, "Check met aftrekken: tel de stukken op.", "5 + 2 + 0,20 = € 7,20.") }
      ],
      check: [N("Hoeveel stukken minstens voor € 3,75?", 5, "2, 1, 50 ct, 20 ct, 5 ct.", "Samen 5 stukken.", U("stukken")), N("Hoeveel stukken minstens voor € 8,30?", 5, "5, 2, 1, 20 ct, 10 ct.", "5 + 2 + 1 + 0,20 + 0,10 = 8,30. Dat zijn 5 stukken.", U("stukken")), E("Je hebt 10 euro, 5 euro en 50 cent. Hoeveel geld?", 15.5, "Tel op.", "10 + 5 + 0,50 = € 15,50.")],
      extra: { film: [{ say: "Eerst het grootste stuk dat past.", model: "geld", st: { centen: [500] } }, { say: "Dan steeds kleiner. € 6,20 is € 5, € 1 en 20 cent.", model: "geld", st: { centen: [500, 100, 20] } }],
        q: [N("Hoeveel stukken minstens voor € 6,20?", 3, "5 + 1 + 20 ct.", "Dat zijn 3 stukken.", U("stukken")), N("Hoeveel stukken minstens voor 70 cent?", 2, "50 + 20.", "50 + 20 = 70. Dat zijn 2 stukken.", U("stukken")), E("Je hebt 2 + 2 + 1 euro. Hoeveel geld?", 5, "Tel op.", "2 + 2 + 1 = € 5.")] },
      zelf: Z("kassa", "easy", 6),
      pip: { vraag: "Welk stuk pak je eerst?", opties: ["Het grootste dat past", "Het kleinste", "Het eerste dat je ziet"], goed: 0 },
      trucs: ["M19"] },

    { id: "kassa-2", titel: "Wisselgeld teruggeven", doel: "Ik geef wisselgeld terug door op te tellen.",
      warm: [N("Hoeveel cent is het van 35 naar 50?", 15, "Tel op.", "35 + 15 = 50.", U("cent")), E("Wat is € 5 − € 4,50?", 0.5, "Van 4,50 naar 5.", "4,50 + 0,50 = 5.")],
      film: [
        { say: "Prijs € 4,35, betaald € 10. Lees prijs en betaald.", model: "brug", st: { lo: 4, hi: 10, step: 1, labels: [4, 5, 10], dots: [{ v: 4.35, label: "prijs", c: "a" }, { v: 10, label: "betaald", c: "b" }] } },
        { say: "Tel op vanaf de prijs: 15 cent, dan 50 cent, dan 5 euro.", model: "brug", st: { lo: 4, hi: 10, step: 1, labels: [4, 5, 10], dots: [{ v: 4.35, label: "prijs", c: "a" }, { v: 10, label: "betaald", c: "b" }], hops: [{ from: 4.35, to: 4.5, label: "+ 15 ct" }, { from: 4.5, to: 5, label: "+ 50 ct" }, { from: 5, to: 10, label: "+ € 5" }] } },
        { say: "Pak de stukken: € 5, 50 cent, 10 cent en 5 cent.", model: "geld", st: { centen: [500, 50, 10, 5] },
          jouw: { vraag: "Hoeveel wisselgeld is dat?", opties: ["€ 5,65", "€ 6,65", "€ 5,15"], goed: 0 } },
        { say: "Check met aftrekken: 10 min 4,35 is 5,65.", model: "tekst", st: { html: "10 − 4,35 = <b>€ 5,65</b> ✓" } }
      ],
      samen: [
        { stap: "Lees prijs en betaald", q: E("Prijs € 2,35, betaald € 5. Hoeveel wisselgeld?", 2.65, "Tel op: 2,35 → 2,40 → 3 → 5.", "5 ct + 60 ct + 2 euro = € 2,65.") },
        { stap: "Pak de stukken", q: N("Je geeft € 2,65 terug. Hoeveel stukken minstens?", 4, "2 + 50 ct + 10 ct + 5 ct.", "2 + 0,50 + 0,10 + 0,05 = 2,65. Dat zijn 4 stukken.", U("stukken")) },
        { stap: "Check met aftrekken", q: C("Prijs € 7,85, betaald € 10. Klopt € 2,15?", ["Ja, 7,85 + 2,15 = 10", "Nee, het is € 3,15", "Nee, het is € 2,85"], "Check met aftrekken: tel prijs plus wisselgeld.", "7,85 + 2,15 = 10. Het klopt.") }
      ],
      check: [E("Prijs € 6,40, betaald € 10. Hoeveel wisselgeld?", 3.6, "Tel op vanaf de prijs: 6,40 → 7 → 10.", "60 ct + 3 euro = € 3,60."), E("Prijs € 0,75, betaald € 5. Hoeveel wisselgeld?", 4.25, "0,75 → 1 → 5.", "25 ct + 4 euro = € 4,25."), E("Prijs € 11,20, betaald € 20. Hoeveel wisselgeld?", 8.8, "11,20 → 12 → 20.", "80 ct + 8 euro = € 8,80.")],
      extra: { film: [{ say: "Prijs € 1,50, betaald € 2. Tel op: 50 cent.", model: "brug", st: { lo: 1, hi: 2, step: 0.5, labels: [1, 1.5, 2], dots: [{ v: 1.5, label: "prijs", c: "a" }], hops: [{ from: 1.5, to: 2, label: "+ 50 ct" }] } }, { say: "Pak de stukken: één munt van 50 cent.", model: "geld", st: { centen: [50] } }],
        q: [E("Prijs € 1,50, betaald € 2. Wisselgeld?", 0.5, "Tel op.", "€ 0,50."), E("Prijs € 3,80, betaald € 5. Wisselgeld?", 1.2, "3,80 → 4 → 5.", "20 ct + 1 euro = € 1,20."), E("Prijs € 9,50, betaald € 10. Wisselgeld?", 0.5, "Tel op.", "€ 0,50.")] },
      zelf: Z("kassa", "medium", 6),
      pip: { vraag: "Hoe vind je het wisselgeld snel?", opties: ["Tel op vanaf de prijs", "Tel de prijs en het betaalde bij elkaar", "Alleen schatten"], goed: 0 },
      trucs: ["M18"] },

    { id: "kassa-3", titel: "Meer dingen kopen", doel: "Ik reken een hele kassabon met wisselgeld.",
      warm: [E("Wat is 2 × € 1,75?", 3.5, "2 × 1 en 2 × 75 cent.", "2 + 1,50 = € 3,50."), E("Wat is € 3,50 + € 0,90?", 4.4, "Euro's en centen apart.", "3,50 + 0,90 = € 4,40.")],
      film: [
        { say: "Twee broodjes van € 1,75 en een drankje van € 0,90.", model: "tekst", st: { html: "2 × € 1,75<br>1 × € 0,90<br><b>samen ?</b>" } },
        { say: "Lees prijs en betaald: eerst het totaal. 2 × 1,75 = 3,50.", model: "tekst", st: { html: "2 × 1,75 = <b>3,50</b><br>+ 0,90" } },
        { say: "Totaal € 4,40. Je betaalt € 5. Tel op vanaf de prijs: 60 cent.", model: "brug", st: { lo: 4, hi: 5, step: 0.5, labels: [4, 4.5, 5], dots: [{ v: 4.4, label: "totaal 4,40", c: "a" }], hops: [{ from: 4.4, to: 4.5, label: "+ 10 ct" }, { from: 4.5, to: 5, label: "+ 50 ct" }] },
          jouw: { vraag: "Hoeveel wisselgeld?", opties: ["60 cent", "50 cent", "6 euro"], goed: 0 } },
        { say: "Check met aftrekken: 5 min 4,40 is 0,60.", model: "tekst", st: { html: "5 − 4,40 = <b>€ 0,60</b> ✓" } }
      ],
      samen: [
        { stap: "Lees prijs en betaald", q: E("3 pennen van € 1,20. Wat kost dat samen?", 3.6, "Lees prijs en betaald: eerst het totaal.", "3 × 1,20 = € 3,60.") },
        { stap: "Tel op vanaf de prijs", q: E("Totaal € 3,60, betaald € 5. Wisselgeld?", 1.4, "Tel op: 3,60 → 4 → 5.", "40 ct + 1 euro = € 1,40.") },
        { stap: "Check met aftrekken", q: C("Totaal € 3,60, wisselgeld € 1,40. Wat betaalde je?", ["€ 5", "€ 4", "€ 10"], "Check met aftrekken: totaal plus wisselgeld.", "3,60 + 1,40 = 5.") }
      ],
      check: [E("2 broodjes van € 2,10 en een melk van € 0,95. Totaal?", 5.15, "Eerst 2 × 2,10 = 4,20.", "4,20 + 0,95 = € 5,15."), E("Totaal € 5,15, betaald € 10. Wisselgeld?", 4.85, "5,15 → 5,20 → 6 → 10.", "5 ct + 80 ct + 4 euro = € 4,85."), E("4 kaartjes van € 1,25. Totaal?", 5, "4 × 1 en 4 × 25 cent.", "4 + 1 = € 5,00.")],
      extra: { film: [{ say: "Eerst het totaal van alle dingen.", model: "tekst", st: { html: "2 × 1,00 + 0,50 = <b>€ 2,50</b>" } }, { say: "Dan wisselgeld: betaald € 5 min € 2,50.", model: "tekst", st: { html: "5 − 2,50 = <b>€ 2,50</b>" } }],
        q: [E("2 appels van € 1 en een peer van € 0,50. Totaal?", 2.5, "Tel op.", "2 + 0,50 = € 2,50."), E("Totaal € 2,50, betaald € 5. Wisselgeld?", 2.5, "Tel op.", "€ 2,50."), E("3 pennen van € 2. Totaal?", 6, "3 × 2.", "3 × 2 = € 6.")] },
      zelf: Z("kassa", "hard", 6),
      pip: { vraag: "Wat reken je eerst bij meer dingen?", opties: ["Het totaal", "Het wisselgeld", "De kleinste prijs"], goed: 0 },
      trucs: ["M18"] }
  ],
  proef: { n: 10, gen: ["rekenen/kassa"], mix: ["rekenen/geld", "rekenen/klok"], items: [
    N("Hoeveel stukken minstens voor € 3,75?", 5, "Pak het grootste stuk dat past.", "2 + 1 + 50 ct + 20 ct + 5 ct = 5 stukken.", U("stukken")),
    E("Prijs € 4,35, betaald € 10. Hoeveel wisselgeld?", 5.65, "Tel op vanaf de prijs.", "15 ct + 50 ct + 5 euro = € 5,65."),
    E("Prijs € 0,85, betaald € 2. Hoeveel wisselgeld?", 1.15, "0,85 → 1 → 2.", "15 ct + 1 euro = € 1,15."),
    E("Totaal € 6,40, betaald € 10. Wisselgeld?", 3.6, "6,40 → 7 → 10.", "60 ct + 3 euro = € 3,60."),
    E("Mila koopt 2 broodjes van € 2,10 en een melk van € 0,95. Wat is het totaal?", 5.15, "Eerst 2 × 2,10.", "4,20 + 0,95 = € 5,15."),
    E("Een kaartje kost € 3,50. Ze betaalt met € 20 voor 4 kaartjes. Hoeveel wisselgeld?", 6, "4 × 3,50 = 14.", "20 − 14 = € 6.")
  ] }
});

/* ============================== KLOK ZETTEN ============================== */
const KZ = (h, m, tot) => ({ model: "klok", st: tot === undefined ? { h, m } : { h, m, sector: { van: 0, tot } } });
R("rekenen/klokzet", {
  aanpak: {
    naam: "De Wijzers-aanpak",
    ezel: "Kort is het uur, lang zijn de minuten", // eigen ezelsbrug
    stappen: ["Lees de tijd in woorden", "Zet de lange wijzer", "Zet de korte wijzer", "Check met cijfers"],
    voorbeeld: { som: "half vier", regels: ["Lees de tijd in woorden: half vier is 3:30", "Zet de lange wijzer: op de 6 (30 minuten)", "Zet de korte wijzer: tussen de 3 en de 4", "Check met cijfers: 3:30, het is nog geen 4 uur ✓"] }
  },
  lessen: [
    { id: "klokzet-1", titel: "Hele en halve uren", doel: "Ik zet de klok op hele en halve uren.",
      warm: [N("Hoeveel minuten is een half uur?", 30, "De helft van 60.", "60 : 2 = 30.", U("minuten")), N("Wat is 6 × 5?", 30, "6 vijftallen.", "6 × 5 = 30.")],
      film: [
        Object.assign({ say: "Lees de tijd in woorden: vijf uur. Lange wijzer op de 12." }, KZ(5, 0)),
        Object.assign({ say: "Zet de korte wijzer op de 5. Klaar: 5:00." }, KZ(5, 0)),
        Object.assign({ say: "Half zes is 5:30. Zet de lange wijzer op de 6.", jouw: { vraag: "Waar staat de lange wijzer bij half zes?", opties: ["Op de 6", "Op de 12", "Op de 3"], goed: 0 } }, KZ(5, 30, 30)),
        Object.assign({ say: "Check met cijfers: de korte wijzer staat tussen 5 en 6." }, KZ(5, 30))
      ],
      samen: [
        { stap: "Lees de tijd in woorden", q: C("Hoe laat is het?", ["half acht", "half zeven", "kwart over zeven"], "Lees de tijd in woorden: de lange wijzer op de 6 is half.", "7:30 is half acht.", KL(7, 30)) },
        { stap: "Zet de lange wijzer", q: N("Bij half acht staat de lange wijzer op welk cijfer?", 6, "Zet de lange wijzer: half is 30 minuten.", "30 : 5 = 6. Dus op de 6.") },
        { stap: "Zet de korte wijzer", q: C("Bij half drie staat de korte wijzer tussen…", ["2 en 3", "3 en 4", "1 en 2"], "Half drie is 2:30: het is nog geen drie uur.", "2:30. De korte wijzer is op weg naar de 3.") }
      ],
      check: [N("Bij half tien staat de lange wijzer op welk cijfer?", 6, "Half is 30 minuten.", "30 : 5 = 6.") , C("Hoe laat is het?", ["half twaalf", "half elf", "half één"], "Lees de tijd in woorden.", "11:30 is half twaalf.", KL(11, 30)), C("Bij 4 uur staat de lange wijzer op…", ["12", "4", "6"], "Zet de lange wijzer: 0 minuten.", "Bij een heel uur wijst de lange wijzer naar de 12.")],
      extra: { film: [Object.assign({ say: "Heel uur: lange wijzer op de 12." }, KZ(2, 0)), Object.assign({ say: "Half uur: lange wijzer op de 6." }, KZ(2, 30, 30))],
        q: [N("Bij 3 uur staat de lange wijzer op welk cijfer?", 12, "0 minuten.", "Op de 12.") , N("Bij half twee staat de lange wijzer op welk cijfer?", 6, "30 minuten.", "Op de 6."), C("Welke wijzer is kort?", ["De uurwijzer", "De minuutwijzer"], "Kort is het uur.", "De korte wijzer is het uur.")] },
      zelf: Z("klokzet", "easy", 6),
      pip: { vraag: "Waar staat de lange wijzer bij half?", opties: ["Op de 6", "Op de 12", "Op de 3"], goed: 0 },
      trucs: ["M13"] },

    { id: "klokzet-2", titel: "Kwart over en kwart voor", doel: "Ik zet de klok op kwart over en kwart voor.",
      warm: [N("Hoeveel minuten is een kwartier?", 15, "60 : 4.", "60 : 4 = 15.", U("minuten")), N("Wat is 9 × 5?", 45, "9 vijftallen.", "9 × 5 = 45.")],
      film: [
        Object.assign({ say: "Kwart over drie is 3:15. Lange wijzer op de 3.", jouw: { vraag: "Waar staat de lange wijzer bij kwart over?", opties: ["Op de 3", "Op de 9", "Op de 6"], goed: 0 } }, KZ(3, 15, 15)),
        Object.assign({ say: "Zet de korte wijzer net na de 3." }, KZ(3, 15)),
        Object.assign({ say: "Kwart voor vier is 3:45. Lange wijzer op de 9." }, KZ(3, 45, 45)),
        Object.assign({ say: "Check met cijfers: de korte wijzer bijna bij de 4." }, KZ(3, 45))
      ],
      samen: [
        { stap: "Lees de tijd in woorden", q: C("Hoe laat is het?", ["kwart over zes", "kwart voor zeven", "half zeven"], "Lees de tijd in woorden: lange wijzer op de 3.", "6:15 is kwart over zes.", KL(6, 15)) },
        { stap: "Zet de lange wijzer", q: N("Bij kwart voor zes staat de lange wijzer op welk cijfer?", 9, "Kwart voor is 45 minuten.", "45 : 5 = 9.") },
        { stap: "Zet de korte wijzer", q: C("Bij kwart voor vier staat de korte wijzer…", ["bijna bij de 4", "net na de 4", "bij de 3"], "Kwart voor vier is 3:45.", "Bijna 4 uur: de korte wijzer is bijna bij de 4.") }
      ],
      check: [N("Bij kwart over twee staat de lange wijzer op welk cijfer?", 3, "15 minuten.", "15 : 5 = 3."), C("Hoe laat is het?", ["kwart voor vijf", "kwart over vier", "half vijf"], "Lees de tijd in woorden.", "4:45 is kwart voor vijf.", KL(4, 45)), C("Hoe laat is het?", ["kwart over acht", "kwart voor negen", "half negen"], "Lange wijzer op de 3.", "8:15 is kwart over acht.", KL(8, 15))],
      extra: { film: [Object.assign({ say: "Kwart over: lange wijzer op de 3." }, KZ(1, 15, 15)), Object.assign({ say: "Kwart voor: lange wijzer op de 9." }, KZ(1, 45, 45))],
        q: [N("Kwart over: lange wijzer op welk cijfer?", 3, "15 minuten.", "Op de 3."), N("Kwart voor: lange wijzer op welk cijfer?", 9, "45 minuten.", "Op de 9."), C("Kwart over één is…", ["1:15", "12:45", "1:45"], "Een kwartier na één uur.", "1:15.")] },
      zelf: Z("klokzet", "medium", 6),
      pip: { vraag: "Waar staat de lange wijzer bij kwart voor?", opties: ["Op de 9", "Op de 3", "Op de 6"], goed: 0 },
      trucs: ["M11", "M13"] },

    { id: "klokzet-3", titel: "Alle minuten", doel: "Ik zet de klok op elke vijf minuten.",
      warm: [N("Wat is 7 × 5?", 35, "7 vijftallen.", "7 × 5 = 35."), N("Wat is 10 × 5?", 50, "10 vijftallen.", "10 × 5 = 50.")],
      film: [
        Object.assign({ say: "Lees de tijd in woorden: tien over drie. Dat is 3:10." }, KZ(3, 10, 10)),
        Object.assign({ say: "Zet de lange wijzer op de 2: twee keer vijf is 10.", jouw: { vraag: "Op welk cijfer wijst de lange wijzer bij 3:35?", opties: ["De 7", "De 3", "De 5"], goed: 0 } }, KZ(3, 10, 10)),
        Object.assign({ say: "3:35: zeven keer vijf is 35. Lange wijzer op de 7." }, KZ(3, 35, 35)),
        Object.assign({ say: "Check met cijfers: lange wijzer niet verwisselen met de korte." }, KZ(3, 35))
      ],
      samen: [
        { stap: "Zet de lange wijzer", q: N("Bij 6:20 staat de lange wijzer op welk cijfer?", 4, "20 : 5.", "20 : 5 = 4.") },
        { stap: "Zet de korte wijzer", q: C("Het is 6:20. Waar staat de korte wijzer?", ["net voorbij de 6", "bij de 4", "bij de 7"], "Het uur is 6, de minuten zijn al begonnen.", "Net voorbij de 6.") },
        { stap: "Check met cijfers", q: C("Hoe laat is het?", ["1:55", "11:05", "1:11"], "Check met cijfers: korte wijzer bijna bij de 2, lange op de 11.", "11 × 5 = 55 minuten. Het is 1:55.", Object.assign({ fouten: { "11:05": "Bijna! Je verwisselde de wijzers. De korte wijzer is het uur, de lange de minuten.", "1:11": "Kijk nog eens: de lange wijzer op de 11 is 55 minuten, niet 11." } }, KL(1, 55))) }
      ],
      check: [N("Bij 9:40 staat de lange wijzer op welk cijfer?", 8, "40 : 5.", "40 : 5 = 8."), C("Hoe laat is het?", ["2:50", "10:02", "2:10"], "Lees de tijd: lange wijzer op de 10.", "10 × 5 = 50 minuten. Het is 2:50.", KL(2, 50)), C("Het is 5:25. Waar staat de lange wijzer?", ["Op de 5", "Op de 25", "Op de 2"], "25 : 5 = 5.", "25 : 5 = 5. De lange wijzer staat op de 5.")],
      extra: { film: [Object.assign({ say: "Elk cijfer is vijf minuten verder." }, KZ(4, 20, 20)), Object.assign({ say: "Bij 4:20 staat de lange wijzer op de 4." }, KZ(4, 20, 20))],
        q: [N("Bij 4:05 staat de lange wijzer op welk cijfer?", 1, "5 : 5.", "Op de 1."), N("Bij 4:50 staat de lange wijzer op welk cijfer?", 10, "50 : 5.", "Op de 10."), N("Bij 4:30 staat de lange wijzer op welk cijfer?", 6, "30 : 5.", "Op de 6.")] },
      zelf: Z("klokzet", "hard", 6),
      pip: { vraag: "Welke wijzer wijst naar de minuten?", opties: ["De lange", "De korte", "Allebei"], goed: 0 },
      trucs: ["M13"] }
  ],
  proef: { n: 10, gen: ["rekenen/klokzet"], mix: ["rekenen/klok", "rekenen/meter"], items: [
    N("Bij half zeven staat de lange wijzer op welk cijfer?", 6, "Half is 30 minuten.", "30 : 5 = 6."),
    N("Bij kwart voor drie staat de lange wijzer op welk cijfer?", 9, "45 minuten.", "45 : 5 = 9."),
    C("Hoe laat is het?", ["7:30", "6:30", "7:06"], "Lees de tijd in woorden.", "Lange wijzer op de 6, korte voorbij de 7: 7:30.", KL(7, 30)),
    N("Bij 5:35 staat de lange wijzer op welk cijfer?", 7, "35 : 5.", "35 : 5 = 7."),
    C("Hoe laat is het?", ["9:15", "3:45", "9:03"], "Lange wijzer op de 3 is 15 minuten.", "9:15 is kwart over negen.", KL(9, 15)),
    N("De les begint om kwart over negen. Op welk cijfer staat de lange wijzer?", 3, "15 minuten.", "15 : 5 = 3.")
  ] }
});

/* ============================== MEETGEREEDSCHAP ============================== */
R("rekenen/meter", {
  aanpak: {
    naam: "De Streepjes-aanpak",
    ezel: "Eerst: hoeveel is één streepje?", // eigen ezelsbrug
    stappen: ["Zoek twee getallen", "Tel de stukjes ertussen", "Reken één streepje uit", "Lees af, zet eenheid erbij"],
    voorbeeld: { som: "Thermometer: vloeistof op het 3e streepje na 20", regels: ["Zoek twee getallen: 20 en 30", "Tel de stukjes ertussen: 5 stukjes", "Reken één streepje uit: 10 : 5 = 2 graden", "Lees af: 20 + 3 × 2 = 26 graden"] }
  },
  lessen: [
    { id: "meter-1", titel: "De thermometer", doel: "Ik lees een thermometer af met streepjes.",
      warm: [N("Wat is 10 : 5?", 2, "Hoe vaak past 5 in 10?", "10 : 5 = 2."), N("Wat is 20 + 6?", 26, "Tel op.", "20 + 6 = 26.")],
      film: [
        { say: "Zoek twee getallen: 20 en 30. Daartussen zitten streepjes.", model: "thermo", st: { lo: 20, hi: 30, val: 20, labels: [20, 30] } },
        { say: "Tel de stukjes ertussen: vijf stukjes. Reken één streepje uit.", model: "thermo", st: { lo: 20, hi: 30, val: 22, labels: [20, 30] } },
        { say: "Tien graden in vijf stukjes: één streepje is 2 graden.", model: "thermo", st: { lo: 20, hi: 30, val: 26, labels: [20, 22, 24, 26, 28, 30] },
          jouw: { vraag: "Hoeveel is één streepje?", opties: ["2 graden", "5 graden", "1 graad"], goed: 0 } },
        { say: "Lees af: drie streepjes boven 20 is 26 graden.", model: "thermo", st: { lo: 20, hi: 30, val: 26, labels: [20, 22, 24, 26, 28, 30] } }
      ],
      samen: [
        { stap: "Zoek twee getallen", q: C("Je leest een thermometer af. Wat zoek je eerst?", ["Twee getallen naast elkaar", "Het hoogste getal", "Altijd de nul"], "Zoek twee getallen: de dichtstbijzijnde cijfers.", "Eerst twee getallen naast elkaar.") },
        { stap: "Reken één streepje uit", q: C("Tussen 10 en 20 zitten 10 stukjes. Eén streepje is…", ["1 graad", "10 graden", "2 graden"], "Reken één streepje uit: 10 : 10.", "10 : 10 = 1 graad.") },
        { stap: "Lees af, zet eenheid erbij", q: N("Je ziet 20 en 3 streepjes van 2 graden. Hoeveel graden?", 26, "Lees af: 20 + 3 × 2.", "20 + 6 = 26 graden.", U("graden")) }
      ],
      check: [N("Tussen 40 en 50 zitten 5 stukjes. Hoeveel graden is één streepje?", 2, "10 : 5.", "10 : 5 = 2.", U("graden")), N("Je ziet 30 en 2 streepjes van 2 graden. Hoeveel graden?", 34, "30 + 2 × 2.", "30 + 4 = 34 graden.", U("graden")), N("Tussen 20 en 30 zitten 10 stukjes. Het 7e streepje is hoeveel graden?", 27, "Eén streepje is 1 graad.", "20 + 7 = 27 graden.", U("graden"))],
      extra: { film: [{ say: "Tussen 0 en 10 zitten 10 stukjes. Eén streepje is 1.", model: "thermo", st: { lo: 0, hi: 10, val: 4, labels: [0, 5, 10] } }, { say: "Vier streepjes is 4 graden.", model: "thermo", st: { lo: 0, hi: 10, val: 4, labels: [0, 5, 10] } }],
        q: [N("Tussen 0 en 10 zitten 10 stukjes. Eén streepje is?", 1, "10 : 10.", "1 graad.", U("graden")), N("Eén streepje is 2 graden. 4 streepjes is?", 8, "4 × 2.", "8 graden.", U("graden")), N("Tussen 0 en 20 zitten 4 stukjes. Eén streepje is?", 5, "20 : 4.", "5 graden.", U("graden"))] },
      zelf: Z("meter", "easy", 6),
      pip: { vraag: "Wat reken je eerst uit?", opties: ["Hoeveel één streepje is", "De hoogste temperatuur", "Het aantal cijfers"], goed: 0 },
      trucs: ["M22"] },

    { id: "meter-2", titel: "De maatbeker", doel: "Ik lees een maatbeker af in ml.",
      warm: [N("Wat is 100 : 4?", 25, "Een kwart van 100.", "100 : 4 = 25."), N("Wat is 7 × 25?", 175, "7 × 25 = 7 × 100 : 4.", "7 × 25 = 175.")],
      film: [
        { say: "Zoek twee getallen: 100 en 200 ml op de beker.", model: "thermo", st: { lo: 0, hi: 500, val: 100, labels: [0, 100, 200, 300, 400, 500] } },
        { say: "Tel de stukjes ertussen: vier stukjes van gelijke grootte.", model: "thermo", st: { lo: 0, hi: 500, val: 150, labels: [0, 100, 200, 300, 400, 500] } },
        { say: "Reken één streepje uit: 100 gedeeld door 4 is 25 ml.", model: "thermo", st: { lo: 0, hi: 500, val: 175, labels: [0, 100, 200, 300, 400, 500] },
          jouw: { vraag: "Hoeveel ml is één streepje?", opties: ["25 ml", "4 ml", "50 ml"], goed: 0 } },
        { say: "Lees af: 100 plus 3 streepjes is 175 ml.", model: "thermo", st: { lo: 0, hi: 500, val: 175, labels: [0, 100, 200, 300, 400, 500] } }
      ],
      samen: [
        { stap: "Tel de stukjes ertussen", q: C("Tussen 0 en 100 ml zitten 4 stukjes. Eén streepje is…", ["25 ml", "4 ml", "100 ml"], "Tel de stukjes ertussen en deel 100 erdoor.", "100 : 4 = 25 ml.") },
        { stap: "Reken één streepje uit", q: N("Eén streepje is 25 ml. Hoeveel ml zijn 6 streepjes?", 150, "6 × 25.", "6 × 25 = 150 ml.", U("ml")) },
        { stap: "Lees af, zet eenheid erbij", q: N("De beker staat op 200 ml en 2 streepjes van 25 ml. Hoeveel ml?", 250, "200 + 2 × 25.", "200 + 50 = 250 ml.", U("ml")) }
      ],
      check: [N("Eén streepje is 25 ml. Hoeveel ml zijn 7 streepjes?", 175, "7 × 25.", "7 × 25 = 175 ml.", U("ml")), N("De beker staat op 300 ml en 3 streepjes van 25 ml. Hoeveel ml?", 375, "300 + 75.", "300 + 75 = 375 ml.", U("ml")), N("Hoeveel streepjes van 25 ml is 250 ml?", 10, "250 : 25.", "250 : 25 = 10.", U("streepjes"))],
      extra: { film: [{ say: "Eén streepje is 25 ml. Twee streepjes is 50 ml.", model: "thermo", st: { lo: 0, hi: 500, val: 50, labels: [0, 100, 200] } }, { say: "Vier streepjes is 100 ml.", model: "thermo", st: { lo: 0, hi: 500, val: 100, labels: [0, 100, 200] } }],
        q: [N("2 streepjes van 25 ml. Hoeveel ml?", 50, "2 × 25.", "50 ml.", U("ml")), N("4 streepjes van 25 ml. Hoeveel ml?", 100, "4 × 25.", "100 ml.", U("ml")), N("8 streepjes van 25 ml. Hoeveel ml?", 200, "8 × 25.", "200 ml.", U("ml"))] },
      zelf: Z("meter", "medium", 6),
      pip: { vraag: "Hoeveel ml is één streepje bij 4 stukjes tussen 0 en 100?", opties: ["25 ml", "4 ml", "40 ml"], goed: 0 },
      trucs: ["M04"] },

    { id: "meter-3", titel: "De liniaal", doel: "Ik meet in cm en mm met een liniaal.",
      warm: [N("Hoeveel mm is 1 cm?", 10, "Eén stap omlaag.", "1 cm = 10 mm.", U("mm")), N("Wat is 4 + 0,7?", 4.7, "0,7 is zeven tienden.", "4 + 0,7 = 4,7.")],
      film: [
        { say: "Zoek twee getallen: 4 en 5 cm op de liniaal.", model: "brug", st: { lo: 0, hi: 8, step: 1, labels: [0, 4, 5, 8], dots: [{ v: 4, label: "4 cm", c: "a" }] } },
        { say: "Tel de stukjes ertussen: tien streepjes, dat zijn millimeters.", model: "brug", st: { lo: 4, hi: 5, step: 0.1, labels: [4, 4.5, 5], dots: [{ v: 4, label: "4 cm", c: "a" }] } },
        { say: "Reken één streepje uit: 1 mm is 0,1 cm.", model: "brug", st: { lo: 4, hi: 5, step: 0.1, labels: [4, 4.5, 5], dots: [{ v: 4.7, label: "4,7 cm", c: "ok" }] },
          jouw: { vraag: "Hoeveel mm is 4,7 cm?", opties: ["47 mm", "4,7 mm", "407 mm"], goed: 0 } },
        { say: "Lees af: zeven streepjes na 4 is 4,7 cm, dus 47 mm.", model: "brug", st: { lo: 4, hi: 5, step: 0.1, labels: [4, 4.5, 5], dots: [{ v: 4.7, label: "4,7 cm = 47 mm", c: "ok" }] } }
      ],
      samen: [
        { stap: "Tel de stukjes ertussen", q: C("Tussen 4 en 5 cm zitten 10 streepjes. Eén streepje is…", ["1 mm", "1 cm", "10 mm"], "Tel de stukjes ertussen.", "1 cm = 10 mm, dus één streepje is 1 mm.") },
        { stap: "Reken één streepje uit", q: N("Eén streepje is 0,1 cm. Hoeveel cm zijn 7 streepjes?", 0.7, "7 × 0,1.", "7 × 0,1 = 0,7 cm.", U("cm")) },
        { stap: "Lees af, zet eenheid erbij", q: N("Je ziet 4 cm en 7 streepjes. Hoeveel mm?", 47, "4 cm is 40 mm. Dan 7 mm.", "40 + 7 = 47 mm.", U("mm", { "407": "Bijna! 4 cm is 40 mm, niet 400 mm.", "4,7": "Kijk nog eens: je moet in mm. 4,7 cm = 47 mm." })) }
      ],
      check: [N("Een potlood is 12 cm en 3 streepjes. Hoeveel cm? Typ met komma.", 12.3, "Elk streepje is 0,1 cm.", "12 + 0,3 = 12,3 cm.", U("cm")), N("Hoeveel mm is 6,5 cm?", 65, "6 cm = 60 mm, 0,5 cm = 5 mm.", "60 + 5 = 65 mm.", U("mm")), N("Hoeveel cm is 85 mm? Typ met komma.", 8.5, "85 : 10.", "85 mm = 8,5 cm.", U("cm"))],
      extra: { film: [{ say: "Eén cm is 10 mm. Een halve cm is 5 mm.", model: "brug", st: { lo: 0, hi: 2, step: 0.5, labels: [0, 1, 2], dots: [{ v: 0.5, label: "5 mm", c: "a" }] } }, { say: "Twee en een halve cm is 25 mm.", model: "brug", st: { lo: 0, hi: 3, step: 0.5, labels: [0, 1, 2, 3], dots: [{ v: 2.5, label: "2,5 cm = 25 mm", c: "a" }] } }],
        q: [N("Hoeveel mm is 3 cm?", 30, "3 × 10.", "30 mm.", U("mm")), N("Hoeveel mm is 2,5 cm?", 25, "20 + 5.", "25 mm.", U("mm")), N("Hoeveel cm is 70 mm?", 7, "70 : 10.", "7 cm.", U("cm"))] },
      zelf: Z("meter", "hard", 6),
      pip: { vraag: "Hoeveel mm is 1 cm?", opties: ["10", "100", "1"], goed: 0 },
      trucs: ["M01", "M02"] }
  ],
  proef: { n: 10, gen: ["rekenen/meter"], mix: ["rekenen/meten", "rekenen/klokzet"], items: [
    N("Tussen 20 en 30 zitten 5 stukjes. Eén streepje is hoeveel graden?", 2, "10 : 5.", "10 : 5 = 2 graden.", U("graden")),
    N("Je ziet 30 en 4 streepjes van 2 graden. Hoeveel graden?", 38, "30 + 8.", "30 + 8 = 38 graden.", U("graden")),
    N("Een maatbeker heeft streepjes van 25 ml. Hij staat op 6 streepjes. Hoeveel ml?", 150, "6 × 25.", "150 ml.", U("ml")),
    N("De beker staat op 300 ml en 2 streepjes van 25 ml. Hoeveel ml?", 350, "300 + 50.", "350 ml.", U("ml")),
    N("Een liniaal: 8 cm en 4 streepjes van 1 mm. Hoeveel mm?", 84, "80 + 4.", "84 mm.", U("mm")),
    N("Hoeveel cm is 125 mm? Typ met komma.", 12.5, "125 : 10.", "12,5 cm.", U("cm"))
  ] }
});

/* ============================== SPIEGEL ============================== */
const KRT = items => ({ model: "kaart", st: { w: 6, h: 3, items } });
R("rekenen/spiegel", {
  aanpak: {
    naam: "De Spiegel-aanpak",
    ezel: "Even ver van de lijn, aan de overkant", // eigen ezelsbrug
    stappen: ["Vind de spiegellijn", "Tel de afstand tot de lijn", "Zet even ver aan de overkant", "Check: vouw dicht"],
    voorbeeld: { som: "Een stip 2 hokjes links van de lijn", regels: ["Vind de spiegellijn: de streep in het midden", "Tel de afstand tot de lijn: 2 hokjes", "Zet even ver aan de overkant: 2 hokjes rechts", "Check: vouw dicht, de stippen vallen op elkaar ✓"] }
  },
  lessen: [
    { id: "spiegel-1", titel: "Punten spiegelen", doel: "Ik spiegel een punt over een lijn.",
      warm: [N("Wat is 3 + 3?", 6, "Dubbel van 3.", "3 + 3 = 6."), N("Wat is 7 − 3?", 4, "Min 3.", "7 − 3 = 4.")],
      film: [
        Object.assign({ say: "Een spiegel zet alles om. Dit is de spiegellijn." }, KRT([{ x: 2, y: 0, ico: "│", label: "lijn" }, { x: 2, y: 1, ico: "│", label: "lijn" }, { x: 2, y: 2, ico: "│", label: "lijn" }])),
        Object.assign({ say: "Tel de afstand tot de lijn: de ster staat 2 hokjes ervandaan." }, KRT([{ x: 2, y: 1, ico: "│", label: "lijn" }, { x: 0, y: 1, ico: "⭐", label: "ster" }])),
        Object.assign({ say: "Zet even ver aan de overkant: ook 2 hokjes.", jouw: { vraag: "Waar komt het spiegelbeeld?", opties: ["2 hokjes rechts van de lijn", "3 hokjes rechts", "2 hokjes links"], goed: 0 } }, KRT([{ x: 2, y: 1, ico: "│", label: "lijn" }, { x: 0, y: 1, ico: "⭐", label: "ster" }, { x: 4, y: 1, ico: "⭐", label: "spiegelbeeld" }])),
        Object.assign({ say: "Check: vouw dicht. De sterren vallen op elkaar." }, KRT([{ x: 2, y: 1, ico: "│", label: "lijn" }, { x: 0, y: 1, ico: "⭐", label: "ster" }, { x: 4, y: 1, ico: "⭐", label: "spiegelbeeld" }]))
      ],
      samen: [
        { stap: "Vind de spiegellijn", q: C("Wat is de spiegellijn?", ["De streep waar je overheen spiegelt", "Het getal onderaan", "Het kleinste vakje"], "Vind de spiegellijn: de streep in het midden.", "De spiegellijn is de lijn waar je overheen spiegelt.") },
        { stap: "Tel de afstand tot de lijn", q: N("Een stip staat 3 hokjes links van de lijn. Hoeveel hokjes rechts komt het spiegelbeeld?", 3, "Tel de afstand tot de lijn.", "Even ver: 3 hokjes.", U("hokjes")) },
        { stap: "Zet even ver aan de overkant", q: N("De lijn ligt tussen kolom 3 en 4. Een stip staat in kolom 1. In welke kolom komt het spiegelbeeld?", 6, "Kolom 1 is 2 hokjes van de lijn. Zet 2 hokjes aan de andere kant.", "Kolom 3 is dichtbij, 2 en 1 verder. Kolom 1 wordt kolom 6.", { fouten: { "4": "Bijna! Kolom 4 is vlak naast de lijn. Kolom 1 is 3 hokjes weg, dus kolom 6." } }) }
      ],
      check: [N("De lijn ligt tussen kolom 3 en 4. Een stip staat in kolom 2. In welke kolom komt het spiegelbeeld?", 5, "Tel de afstand tot de lijn.", "Kolom 2 is 2 hokjes van de lijn, dus kolom 5.", U("kolom")), N("De lijn ligt tussen kolom 3 en 4. Een stip staat in kolom 3. In welke kolom komt het spiegelbeeld?", 4, "Naast de lijn.", "Kolom 3 grenst aan de lijn, dus kolom 4.", U("kolom")), N("De lijn ligt tussen kolom 3 en 4. Een stip staat in kolom 6. In welke kolom komt het spiegelbeeld?", 1, "Rechts van de lijn: ga terug naar links.", "Kolom 6 is 3 hokjes van de lijn, dus kolom 1.", U("kolom"))],
      extra: { film: [Object.assign({ say: "Een stip vlak naast de lijn." }, KRT([{ x: 2, y: 1, ico: "│", label: "lijn" }, { x: 1, y: 1, ico: "🔵", label: "stip" }])), Object.assign({ say: "Het spiegelbeeld staat ook vlak naast de lijn." }, KRT([{ x: 2, y: 1, ico: "│", label: "lijn" }, { x: 1, y: 1, ico: "🔵", label: "stip" }, { x: 3, y: 1, ico: "🔵", label: "beeld" }]))],
        q: [C("Een stip staat 1 hokje links van de lijn. Waar komt het spiegelbeeld?", ["1 hokje rechts", "2 hokjes rechts", "op de lijn"], "Even ver.", "Even ver: 1 hokje."), C("Een stip staat op de lijn. Waar komt het spiegelbeeld?", ["op dezelfde plek", "1 hokje ernaast", "weg"], "Afstand is 0.", "Afstand 0: dezelfde plek."), N("Een stip is 4 hokjes van de lijn. Hoeveel hokjes aan de overkant?", 4, "Even ver.", "4 hokjes.", U("hokjes"))] },
      zelf: Z("spiegel", "easy", 6),
      pip: { vraag: "Hoe ver staat het spiegelbeeld van de lijn?", opties: ["Even ver", "Dubbel zo ver", "Half zo ver"], goed: 0 },
      trucs: ["M24"] },

    { id: "spiegel-2", titel: "Symmetrie", doel: "Ik herken figuren die aan beide kanten gelijk zijn.",
      warm: [N("Wat is 4 + 4?", 8, "Dubbel van 4.", "4 + 4 = 8."), N("Wat is de helft van 10?", 5, "10 : 2.", "10 : 2 = 5.")],
      film: [
        { say: "Een vlinder is symmetrisch: links en rechts zijn gelijk.", model: "tekst", st: { html: "🦋<br>links = rechts" } },
        { say: "Vind de spiegellijn: loodrecht door het midden.", model: "tekst", st: { html: "🦋 &nbsp;│ spiegellijn" } },
        { say: "Check: vouw dicht. Valt alles op elkaar? Dan is het symmetrisch.", model: "tekst", st: { html: "A &nbsp; M &nbsp; T &nbsp; symmetrisch<br>F &nbsp; R &nbsp; G &nbsp; niet", },
          jouw: { vraag: "Welke letter is symmetrisch?", opties: ["M", "F", "R"], goed: 0 } },
        { say: "Cijfers kunnen ook: de 8 is symmetrisch, de 2 niet.", model: "tekst", st: { html: "8 ✓ &nbsp; 0 ✓<br>2 ✗ &nbsp; 7 ✗" } }
      ],
      samen: [
        { stap: "Vind de spiegellijn", q: C("Welke letter is symmetrisch over een lijn door het midden?", ["A", "F", "G"], "Vind de spiegellijn en vouw dicht.", "De A is links en rechts gelijk.") },
        { stap: "Zet even ver aan de overkant", q: C("Een figuur heeft links 3 vakjes. Hoeveel rechts als hij symmetrisch is?", ["3", "6", "0"], "Even ver aan de overkant.", "Rechts ook 3.") },
        { stap: "Check: vouw dicht", q: C("Welk cijfer is symmetrisch?", ["8", "2", "7"], "Check: vouw dicht.", "De 8 is links en rechts gelijk.") }
      ],
      check: [C("Welke letter is symmetrisch?", ["T", "R", "F"], "Vouw dicht door het midden.", "De T is links en rechts gelijk."), C("Welk dier is symmetrisch getekend?", ["Een vlinder met open vleugels", "Een vlinder met één grote vlek links", "Een krab die scheef loopt"], "Check: vouw dicht.", "Een vlinder met gelijke vleugels is symmetrisch."), N("Een symmetrische figuur heeft links 5 vakjes gekleurd. Hoeveel in totaal?", 10, "Rechts ook 5.", "5 + 5 = 10.", U("vakjes"))],
      extra: { film: [{ say: "De M is links en rechts gelijk.", model: "tekst", st: { html: "M<br>│" } }, { say: "De F niet: vouw dicht en het past niet.", model: "tekst", st: { html: "F ✗" } }],
        q: [C("Is de O symmetrisch?", ["Ja", "Nee"], "Vouw dicht.", "Ja, de O is links en rechts gelijk."), C("Is de F symmetrisch?", ["Nee", "Ja"], "Vouw dicht.", "Nee, de F past niet op zichzelf."), C("Is de H symmetrisch?", ["Ja", "Nee"], "Vouw dicht.", "Ja, de H is links en rechts gelijk.")] },
      zelf: Z("spiegel", "medium", 6),
      pip: { vraag: "Wat is symmetrisch?", opties: ["Beide kanten zijn gelijk", "Alles is rond", "Alles is groot"], goed: 0 },
      trucs: ["M24"] },

    { id: "spiegel-3", titel: "Spiegel in het echt", doel: "Ik zie wat een spiegel met links en rechts doet.",
      warm: [N("Wat is 12 − 3?", 9, "12 min 3.", "12 − 3 = 9."), N("Wat is 12 − 4?", 8, "12 min 4.", "12 − 4 = 8.")],
      film: [
        { say: "In een spiegel wisselen links en rechts om.", model: "tekst", st: { html: "links ↔ rechts" } },
        { say: "Een b wordt in de spiegel een d.", model: "tekst", st: { html: "b &nbsp;│&nbsp; d" } },
        { say: "Een klok in de spiegel: 3 uur wordt 9 uur.", model: "klok", st: { h: 3, m: 0 },
          jouw: { vraag: "Wat zie je als 4 uur wordt gespiegeld?", opties: ["8 uur", "4 uur", "2 uur"], goed: 0 } },
        { say: "Even ver aan de overkant: 12 min het uur geeft het spiegelbeeld.", model: "klok", st: { h: 9, m: 0 } }
      ],
      samen: [
        { stap: "Vind de spiegellijn", q: C("In een spiegel naast een woord wisselen links en rechts. Een p wordt een…", ["q", "p", "b"], "Vind de spiegellijn: de lijn naast de letter.", "Links en rechts wisselen: p wordt q.") },
        { stap: "Zet even ver aan de overkant", q: C("Een klok staat op 3 uur. Wat zie je in de spiegel?", ["9 uur", "3 uur", "6 uur"], "Even ver aan de overkant: links wordt rechts.", "3 uur wordt 9 uur.") },
        { stap: "Check: vouw dicht", q: N("Een klok staat op 2 uur. Spiegel: hoeveel uur?", 10, "12 min 2.", "12 − 2 = 10 uur.", U("uur")) }
      ],
      check: [N("Een klok staat op 1 uur. In de spiegel is het…", 11, "12 min 1.", "12 − 1 = 11.", U("uur")), C("Een d in de spiegel wordt een…", ["b", "d", "p"], "Links en rechts wisselen.", "d wordt b."), N("Een klok staat op 5 uur. In de spiegel is het…", 7, "12 min 5.", "12 − 5 = 7.", U("uur"))],
      extra: { film: [Object.assign({ say: "4 uur gespiegeld is 8 uur." }, KZ(4, 0)), Object.assign({ say: "Op de klok: 12 min 4 is 8." }, KZ(8, 0))],
        q: [N("6 uur gespiegeld is…", 6, "12 − 6.", "12 − 6 = 6.", U("uur")), N("3 uur gespiegeld is…", 9, "12 − 3.", "9.", U("uur")), N("9 uur gespiegeld is…", 3, "12 − 9.", "3.", U("uur"))] },
      zelf: Z("spiegel", "hard", 6),
      pip: { vraag: "Wat wisselt in een spiegel om?", opties: ["Links en rechts", "Boven en onder", "Niets"], goed: 0 },
      trucs: ["M24"] }
  ],
  proef: { n: 10, gen: ["rekenen/spiegel"], mix: ["rekenen/klokzet", "rekenen/schatkaart"], items: [
    N("De lijn ligt tussen kolom 3 en 4. Een stip staat in kolom 2. Welke kolom is het spiegelbeeld?", 5, "Even ver van de lijn.", "Kolom 2 is 2 hokjes van de lijn, dus kolom 5.", U("kolom")),
    C("Welke letter is symmetrisch?", ["A", "F", "G"], "Vouw dicht.", "De A is links en rechts gelijk."),
    N("Een klok staat op 4 uur. In de spiegel is het…", 8, "12 min 4.", "12 − 4 = 8.", U("uur")),
    C("Een b in de spiegel wordt een…", ["d", "b", "p"], "Links en rechts wisselen.", "b wordt d."),
    N("Een symmetrische figuur heeft links 6 vakjes. Hoeveel in totaal?", 12, "Rechts ook 6.", "6 + 6 = 12.", U("vakjes")),
    N("Een stip staat 3 hokjes van de lijn. Hoeveel hokjes aan de overkant?", 3, "Even ver.", "3 hokjes.", U("hokjes"))
  ] }
});

/* ============================== SCHATKAART ============================== */
const KM = [{ x: 1, y: 1, ico: "🌴", label: "palm" }, { x: 4, y: 3, ico: "💎", label: "schat" }, { x: 0, y: 5, ico: "⛵", label: "boot" }, { x: 2, y: 4, ico: "🦀", label: "krab" }, { x: 5, y: 0, ico: "🗼", label: "vuurtoren" }, { x: 3, y: 2, ico: "🏠", label: "huis" }];
const KK = (route, kompas) => ({ model: "kaart", st: { w: 6, h: 6, items: KM, route: route || [], kompas: !!kompas } });
R("rekenen/schatkaart", {
  aanpak: {
    naam: "De Kaart-aanpak",
    ezel: "Eerst de letter, dan het cijfer", // eigen ezelsbrug
    stappen: ["Zoek de letter naar rechts", "Zoek het cijfer naar beneden", "Kijk naar het kompas", "Check op de kaart"],
    voorbeeld: { som: "Waar ligt C5?", regels: ["Zoek de letter naar rechts: C is de derde kolom", "Zoek het cijfer naar beneden: 5 is de vijfde rij", "Kijk naar het kompas: boven is noord", "Check op de kaart: daar zit de krab ✓"] }
  },
  lessen: [
    { id: "kaart-1", titel: "Letters en cijfers", doel: "Ik vind een vakje met letter en cijfer.",
      warm: [N("A is 1, B is 2. Welk getal hoort bij C?", 3, "A is 1, B is 2.", "C is de derde letter."), N("Tel: hoeveel is 5 − 1?", 4, "Min 1.", "5 − 1 = 4.")],
      film: [
        Object.assign({ say: "Een kaart met vakjes. Elk vakje heeft een naam." }, KK()),
        Object.assign({ say: "Zoek de letter naar rechts: C is de derde kolom." }, KK()),
        Object.assign({ say: "Zoek het cijfer naar beneden: 5 is de vijfde rij.", jouw: { vraag: "Wat staat op C5?", opties: ["De krab", "De palm", "De boot"], goed: 0 } }, KK()),
        Object.assign({ say: "Check op de kaart: de schat zit op E4." }, KK())
      ],
      samen: [
        { stap: "Zoek de letter naar rechts", q: C("Wat staat op B2?", ["de palm", "de schat", "de boot"], "Zoek de letter naar rechts: B is de tweede kolom.", "B2 is de palm.") },
        { stap: "Zoek het cijfer naar beneden", q: C("Wat is de naam van het vakje van de schat?", ["E4", "4E", "D5"], "Eerst de letter, dan het cijfer. Schat: vijfde kolom, vierde rij.", "E4.", { fouten: { "4E": "Bijna! Eerst de letter, dan het cijfer: E4." } }) },
        { stap: "Check op de kaart", q: C("Waar staat het huis?", ["D3", "C4", "D2"], "Check op de kaart: vierde kolom, derde rij.", "D3.") }
      ],
      check: [C("Wat staat op F1?", ["de vuurtoren", "de boot", "de krab"], "Zoek de letter naar rechts, dan het cijfer naar beneden.", "F1 is de vuurtoren."), C("Waar staat de boot?", ["A6", "F1", "A1"], "Eerst de letter.", "A6."), C("Waar staat de krab?", ["C5", "E3", "B2"], "Derde kolom, vijfde rij.", "C5.")],
      extra: { film: [Object.assign({ say: "De letter staat bovenaan, het cijfer opzij." }, KK()), Object.assign({ say: "Palm: B2. Eerst B, dan 2." }, KK())],
        q: [C("Wat staat op C5?", ["de krab", "de palm", "het huis"], "Derde kolom, vijfde rij.", "De krab."), C("Wat staat op D3?", ["het huis", "de schat", "de boot"], "Vierde kolom, derde rij.", "Het huis."), C("Waar staat de palm?", ["B2", "D3", "C5"], "Tweede kolom, tweede rij.", "B2.")] },
      zelf: Z("schatkaart", "easy", 6),
      pip: { vraag: "Wat komt eerst in de naam van een vakje?", opties: ["De letter", "Het cijfer"], goed: 0 },
      trucs: ["M20"] },

    { id: "kaart-2", titel: "Het kompas en de route", doel: "Ik volg een route met windrichtingen.",
      warm: [N("Hoeveel hokjes is C naar E? Typ het getal.", 2, "C, D, E.", "Van C naar E zijn 2 stappen.", U("hokjes")), N("Wat is 4 + 2?", 6, "Tel op.", "4 + 2 = 6.")],
      film: [
        { say: "Het kompas: Noord, Oost, Zuid, West, met de klok mee.", model: "tekst", st: { html: "<b>N</b>ooit <b>O</b>ntbijt <b>Z</b>onder <b>W</b>afels<br>Noord · Oost · Zuid · West" } },
        Object.assign({ say: "Boven is noord, rechts is oost, onder is zuid, links is west." }, KK([], true)),
        Object.assign({ say: "Van de palm B2 drie hokjes naar het oosten: E2." }, KK([[1, 1], [4, 1]], true)),
        Object.assign({ say: "Dan twee hokjes naar het zuiden: E4, de schat!", jouw: { vraag: "Waar kom je uit?", opties: ["E4", "B5", "H2"], goed: 0 } }, KK([[1, 1], [4, 1], [4, 3]], true))
      ],
      samen: [
        { stap: "Kijk naar het kompas", q: C("Welke windrichting is rechts op de kaart?", ["Oost", "West", "Zuid"], "Kijk naar het kompas: Nooit Ontbijt Zonder Wafels.", "Rechts is oost.") },
        { stap: "Kijk naar het kompas", q: C("Na oost komt, met de klok mee…", ["zuid", "west", "noord"], "Nooit Ontbijt Zonder Wafels: N, O, Z, W.", "Na Oost komt Zuid.") },
        { stap: "Check op de kaart", q: C("Van B2 drie hokjes naar het oosten. Waar kom je?", ["E2", "B5", "A2"], "Zoek de letter naar rechts: B naar E.", "B, C, D, E: E2.") }
      ],
      check: [C("Van E2 twee hokjes naar het zuiden. Waar kom je?", ["E4", "C2", "E1"], "Naar beneden: het cijfer wordt groter.", "E2, E3, E4.") , C("Welke richting is links?", ["West", "Oost", "Noord"], "Nooit Ontbijt Zonder Wafels.", "Links is west."), C("Van E4 vier hokjes naar het westen. Waar kom je?", ["A4", "D4", "E8"], "Naar links: de letter gaat terug.", "E, D, C, B, A: A4.")],
      extra: { film: [Object.assign({ say: "Noord is boven op de kaart." }, KK([], true)), Object.assign({ say: "Oost is rechts. Daar komt de zon op." }, KK([], true))],
        q: [C("Boven op de kaart is…", ["noord", "zuid", "oost"], "Kijk naar het kompas.", "Boven is noord."), C("De zon komt op in het…", ["oosten", "westen", "zuiden"], "Nooit Ontbijt Zonder Wafels.", "De zon komt op in het oosten."), C("Zuid is tegenover…", ["noord", "oost", "west"], "Boven en onder.", "Zuid is tegenover noord.")] },
      zelf: Z("schatkaart", "medium", 6),
      pip: { vraag: "Wat is de volgorde met de klok mee?", opties: ["Noord, Oost, Zuid, West", "Noord, West, Zuid, Oost", "Oost, Noord, West, Zuid"], goed: 0 },
      trucs: ["M20"] },

    { id: "kaart-3", titel: "Een plattegrond lezen", doel: "Ik meet afstanden op een plattegrond.",
      warm: [N("Wat is 6 × 2?", 12, "6 groepjes van 2.", "6 × 2 = 12."), N("Wat is 3 + 2?", 5, "Tel op.", "3 + 2 = 5.")],
      film: [
        { say: "Een plattegrond van een klas. Eén hokje is 2 meter echt.", model: "kaart", st: { w: 6, h: 6, items: [{ x: 0, y: 0, ico: "🚪", label: "deur" }, { x: 2, y: 1, ico: "🪑", label: "tafel" }, { x: 4, y: 3, ico: "📚", label: "kast" }, { x: 1, y: 4, ico: "🪴", label: "plant" }], kompas: true } },
        { say: "Zoek de letter en het cijfer: de deur is A1, de tafel is C2.", model: "kaart", st: { w: 6, h: 6, items: [{ x: 0, y: 0, ico: "🚪", label: "deur" }, { x: 2, y: 1, ico: "🪑", label: "tafel" }], route: [[0, 0], [2, 0], [2, 1]] } },
        { say: "Van de deur naar de tafel: 2 hokjes oost en 1 hokje zuid.", model: "kaart", st: { w: 6, h: 6, items: [{ x: 0, y: 0, ico: "🚪", label: "deur" }, { x: 2, y: 1, ico: "🪑", label: "tafel" }], route: [[0, 0], [2, 0], [2, 1]], kompas: true },
          jouw: { vraag: "Hoeveel meter is dat in het echt?", opties: ["6 meter", "3 meter", "2 meter"], goed: 0 } },
        { say: "Check op de kaart: 3 hokjes keer 2 meter is 6 meter.", model: "tekst", st: { html: "3 hokjes × 2 m = <b>6 m</b> ✓" } }
      ],
      samen: [
        { stap: "Zoek de letter naar rechts", q: C("Waar staat de kast?", ["E4", "D3", "F5"], "Zoek de letter naar rechts: de vijfde kolom.", "E4.") },
        { stap: "Kijk naar het kompas", q: N("Van de tafel C2 naar de kast E4: 2 hokjes oost en 2 hokjes zuid. Hoeveel hokjes?", 4, "Tel de stappen op.", "2 + 2 = 4 hokjes.", U("hokjes")) },
        { stap: "Check op de kaart", q: N("Eén hokje is 2 meter. Hoeveel meter zijn 4 hokjes?", 8, "4 × 2.", "4 × 2 = 8 meter.", U("m")) }
      ],
      check: [N("Van de deur A1 naar de plant B5: 1 hokje oost en 4 hokjes zuid. Hoeveel hokjes?", 5, "1 + 4.", "5 hokjes.", U("hokjes")), N("Eén hokje is 2 meter. Hoeveel meter is 5 hokjes?", 10, "5 × 2.", "10 meter.", U("m")), C("Welke richting is van de deur naar de tafel eerst?", ["oost", "west", "noord"], "De tafel staat rechts van de deur.", "Rechts is oost.")],
      extra: { film: [{ say: "Tel de hokjes tussen twee plekken.", model: "kaart", st: { w: 6, h: 3, items: [{ x: 0, y: 1, ico: "🚪", label: "deur" }, { x: 3, y: 1, ico: "🪑", label: "tafel" }], route: [[0, 1], [3, 1]] } }, { say: "Drie hokjes van 2 meter is 6 meter.", model: "tekst", st: { html: "3 × 2 = <b>6 m</b>" } }],
        q: [N("Eén hokje is 2 meter. Hoeveel meter zijn 3 hokjes?", 6, "3 × 2.", "6.", U("m")), N("Eén hokje is 5 meter. Hoeveel meter zijn 4 hokjes?", 20, "4 × 5.", "20.", U("m")), N("Eén hokje is 10 meter. Hoeveel meter zijn 6 hokjes?", 60, "6 × 10.", "60.", U("m"))] },
      zelf: Z("schatkaart", "hard", 6),
      pip: { vraag: "Eén hokje is 2 meter. Wat zijn 5 hokjes?", opties: ["10 meter", "7 meter", "5 meter"], goed: 0 },
      trucs: ["M20", "M21"] },

    { id: "kaart-4", titel: "Blokken en plattegrond", doel: "Ik lees een plattegrond met hoogtegetallen.",
      warm: [N("Wat is 2 + 3 + 1 + 2?", 8, "Tel op.", "2 + 3 + 1 + 2 = 8."), N("Wat is 3 + 1 + 2 + 2?", 8, "Tel op.", "3 + 1 + 2 + 2 = 8.")],
      film: [
        { say: "Je bouwt met blokken. Elk getal zegt hoe hoog de toren is.", model: "blokken", st: { stapels: [2, 3, 1, 2], gelijk: false } },
        { say: "Zoek de letter en het cijfer: elk vakje is een toren.", model: "tekst", st: { html: "plattegrond:<br><b>2 &nbsp; 3</b> &nbsp; (achter)<br><b>1 &nbsp; 2</b> &nbsp; (voor)" } },
        { say: "Tel alle blokken: 2 + 3 + 1 + 2 is 8.", model: "tekst", st: { html: "2 + 3 + 1 + 2 = <b>8 blokken</b>" },
          jouw: { vraag: "Hoeveel blokken zijn het?", opties: ["8", "4", "3"], goed: 0 } },
        { say: "Kijk naar het kompas: van voren zie je per kolom de hoogste toren.", model: "tekst", st: { html: "links: 2 en 1 → <b>2</b><br>rechts: 3 en 2 → <b>3</b>" } }
      ],
      samen: [
        { stap: "Zoek de letter naar rechts", q: C("Op een plattegrond met getallen betekent het getal in een vakje…", ["hoeveel blokken op elkaar", "welke rij", "de letter"], "Elk vakje is een toren.", "Het getal zegt hoe hoog de toren is.") },
        { stap: "Zoek het cijfer naar beneden", q: N("Plattegrond: achter 2 3, voor 1 2. Hoeveel blokken in totaal?", 8, "Tel alle getallen op.", "2 + 3 + 1 + 2 = 8.", U("blokken")) },
        { stap: "Check op de kaart", q: C("Van voren zie je per kolom de hoogste toren. Achter 2 3, voor 1 2. Wat zie je?", ["2 en 3", "1 en 2", "3 en 2"], "Kijk per kolom naar het grootste getal.", "Linker kolom: 2 en 1, hoogste 2. Rechter kolom: 3 en 2, hoogste 3.") }
      ],
      check: [N("Plattegrond: achter 3 1, voor 2 2. Hoeveel blokken?", 8, "Tel alles op.", "3 + 1 + 2 + 2 = 8.", U("blokken")), N("Plattegrond: achter 1 4, voor 0 2. Hoeveel blokken?", 7, "Tel alles op.", "1 + 4 + 0 + 2 = 7.", U("blokken")), C("Plattegrond: achter 2 3, voor 1 2. Wat is de hoogste toren?", ["3", "2", "8"], "Zoek het grootste getal.", "De hoogste toren is 3.")],
      extra: { film: [{ say: "Een toren van 3 blokken heeft 3 verdiepingen.", model: "blokken", st: { stapels: [3], gelijk: false } }, { say: "Twee torens naast elkaar: 3 en 1.", model: "blokken", st: { stapels: [3, 1], gelijk: false } }],
        q: [N("Torens van 3 en 1 blokken. Hoeveel blokken samen?", 4, "3 + 1.", "4.", U("blokken")), N("Torens van 2, 2 en 2 blokken. Hoeveel samen?", 6, "3 × 2.", "6.", U("blokken")), N("Torens van 4 en 0 blokken. Hoeveel samen?", 4, "4 + 0.", "4.", U("blokken"))] },
      zelf: Z("schatkaart", "medium", 6),
      pip: { vraag: "Wat zegt een getal op de plattegrond?", opties: ["Hoe hoog de toren is", "Welke letter het is", "Hoe ver het weg is"], goed: 0 },
      trucs: ["M20"] }
  ],
  proef: { n: 10, gen: ["rekenen/schatkaart"], mix: ["rekenen/schaal", "rekenen/spiegel"], items: [
    C("Wat staat op C5?", ["de krab", "de palm", "het huis"], "Eerst de letter, dan het cijfer.", "C5 is de krab."),
    C("Waar staat de schat?", ["E4", "4E", "D5"], "Vijfde kolom, vierde rij.", "E4."),
    C("Van B2 drie hokjes naar het oosten. Waar kom je?", ["E2", "B5", "A2"], "Oost is rechts.", "B, C, D, E: E2."),
    C("Welke richting komt na Zuid, met de klok mee?", ["West", "Noord", "Oost"], "Nooit Ontbijt Zonder Wafels.", "Na Zuid komt West."),
    N("Op de plattegrond is een gang 4 hokjes. Eén hokje is 3 meter. Hoeveel meter is de gang?", 12, "4 × 3.", "12 meter.", U("m")),
    N("Plattegrond met torens: achter 2 4, voor 1 3. Hoeveel blokken?", 10, "Tel alles op.", "2 + 4 + 1 + 3 = 10.", U("blokken"))
  ] }
});
}
