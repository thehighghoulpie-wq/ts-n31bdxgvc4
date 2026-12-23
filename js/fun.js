'use strict';
/* =====================================================================
   Humor: grapjes, spreuknamen en grappige reacties.
   Regel: we lachen om de spreuk of om Mek, nooit om de leerling.
   ===================================================================== */
const JOKES = [
  ['Wat zegt een 0 tegen een 8?', 'Hé, leuke riem!'],
  ['Waarom ging de 6 naar de dokter?', 'Hij voelde zich een beetje omgekeerd. Hij dacht dat hij een 9 was!'],
  ['Wat zegt de ene breuk tegen de andere?', 'Jij bent mijn betere helft!'],
  ['Wat is het lievelingseten van een tovenaar?', 'Spookhetti! 🍝'],
  ['Wat is het lievelingsdier van een tovenaar?', 'Een abra-kat-abra! 🐱'],
  ['Waarom kan een spook nooit liegen?', 'Je kijkt dwars door hem heen! 👻'],
  ['Wat zei de ene oceaan tegen de andere?', 'Niks. Ze golfden alleen maar. 🌊'],
  ['Waarom gaan vissen nooit naar school?', 'Ze zwemmen al de hele dag in een school! 🐟'],
  ['Wat is geel en kan niet zwemmen?', 'Een graafmachine. En wat is geel en kan óók niet zwemmen? Twee graafmachines! 🚜'],
  ['Wat zegt de ene muur tegen de andere muur?', 'Zullen we elkaar op de hoek ontmoeten? 🧱'],
  ['Waarom nam de leerling een ladder mee naar school?', 'Hij wilde naar de bovenbouw! 🪜'],
  ['Waarom liep de klok weg?', 'Hij had er geen tijd meer voor! ⏰'],
  ['Wat zegt een flamingo als hij moe is?', 'Ik sta even op één been uit te rusten. 🦩'],
  ['Wat doet een heks als haar bezem kapot is?', 'Ze neemt de veeg-bus! 🧹'],
  ['Wat zegt een potlood tegen het papier?', 'Ik heb een puntje voor je! ✏️'],
  ['Waarom eten leguanen nooit fastfood?', 'Ze nemen alle tijd om in de zon te liggen. Haast? Nooit gehoord! 🦎'],
  ['Wat zei de liniaal tegen de gum?', 'Jij maakt alles weer goed! 📏'],
  ['Waarom was het rekenboek verdrietig?', 'Het zat vol problemen! 📕'],
  ['Waarom eet Mek zo graag boeken?', 'Hij vindt lezen moeilijk, maar smullen makkelijk! 🐐📚'],
  ['Waarom zingt de toverketel zo hard?', 'Omdat hij aan de kook is! 🎶'],
  ['Wat is het lievelingsvak van een kikker?', 'Kwaak-rekenen! 🐸'],
  ['Hoe weet je dat een eenhoorn blij is?', 'Hij heeft een glimlach van hoorn tot staart! 🦄'],
  ['Waarom gaat een tovenaar nooit zonder hoed naar buiten?', 'Dan heeft hij geen puntje meer! 🎩'],
  ['Waarom maakt Tio Koko altijd te veel soep?', 'Hij telt iedereen mee. Ook de stoelen! 🍲'],
  ['Wat is groen en loopt door het bos?', 'Een rups met een rugzakje! 🐛'],
  ['Wat zegt Ridder Blik als hij een blikopener ziet?', 'Niks. Hij is al drie eilanden verder! 🥫'],
  ['Hoe laat gaat Juf Slijm naar huis?', 'Om drie uur. Dan is ze om half zes bij de deur! 🐌'],
  ['Hoeveel is één plus één volgens Sok?', 'Elf. Want je zet ze naast elkaar. Logisch toch? 🧦'],
  ['Waarom nam Zap een ei mee op haar rolstoel?', 'Voor snelle roerei! 🥚⚡'],
  ['Hoe knipt Knip een koekje eerlijk in tweeën?', 'Een stukje voor jou en een koekje voor Knip! 🍪'],
  ['Wat doet Harrie de snor als hij het koud heeft?', 'Hij kruipt lekker onder een neus! 👃'],
  ['Wat doet een spin op de computer?', 'Een website bouwen! 🕸️'],
  ['Wat zegt een ei tegen een koekenpan?', 'Jij maakt me altijd zo gebakken! 🍳']
];

const SPELLS = ['Sommius Klopticus!', 'Abracadabra-goed!', 'Hocus Pocus, totaal in focus!', 'Sterrius Stralius!', 'Knallus Juistus!', 'Glitterium Maximum!', 'Pastechi-Presto!',
  'Bingo-Bango-Bongo!', 'Flamingo Fantastico!', 'Dushi Dazzlus!', 'Breinus Brillius!', 'Toverus Topperus!', 'Zappa-Zoem!', 'Raketto Rakketus!', 'Supernova Sparkle!'];
const PRAISE = ['Goed zo!', 'Super!', 'Knap gedaan!', 'Top!', 'Yes!', 'Helemaal goed!', 'Lekker bezig!', 'Wauw!', 'Prima!', 'Klopt als een bus!', 'Toverachtig!', 'Wat ben jij slim!'];

// grappige mislukte spreuken: [emoji, tekst]
const FAILS = [
  ['🍍', 'Poef! De spreuk toverde Mek om in een ananas. "Ik voel me een beetje… tropisch," zegt Mek.'],
  ['🐸', 'Kwaak! Er verscheen een kikker in plaats van een ster. Hij heet Gerrit en hij vindt het hier gezellig.'],
  ['🌧️', 'Oeps! Er hangt nu een klein regenwolkje boven Mek. "Gratis douche!" roept hij.'],
  ['🎈', 'De toverstok blies een ballon op in plaats van een spreuk. Plop!'],
  ['🧦', 'Huh? Het regent ineens sokken. Sok roept: "OMA! OOM HENK! Wat gezellig!"'],
  ['🐔', 'Tok tok! Er rent een kip door het lokaal. Waar komt die nou weer vandaan?!'],
  ['🍝', 'Mek\'s staart veranderde in een sliert spaghetti. "Mmm, handig voor later," zegt hij.'],
  ['🌸', 'Er groeien bloemetjes in Harrie, de snor van Professor Knal. Hij vindt het eigenlijk best mooi.'],
  ['🥄', 'Je toverstok veranderde even in een lepel. Tio Koko staat al klaar met soep.'],
  ['🫧', 'Bubbels! Overal bubbels! Mek probeert ze allemaal op te eten.'],
  ['🦆', 'Kwek! Juf Slijm kwaakt nu als een eend. Heel… langzaam… kwaaaaak.'],
  ['🎩', 'Er sprong een konijn uit je hoed. Het zegt: "Verkeerd adres!" en springt er weer in.'],
  ['🍌', 'De spreuk maakte een banaan. Tio Koko heeft hem al opgegeten. "Dushi!"'],
  ['💨', 'Pffft! Er kwam alleen een wolkje uit je toverstok, in de vorm van een broodrooster.'],
  ['🪀', 'Boing-boing! De tafels stuiteren door het lokaal. Even wachten tot ze stil liggen…'],
  ['🥸', 'Iedereen heeft ineens een snor. Ook de plantjes! Harrie is dolblij: eindelijk vriendjes.'],
  ['🥫', 'KLENG! Ridder Blik zit in het blik van Ridder Blik. "Ik zit prima, hoor!" klinkt het van binnen.'],
  ['⚡', 'Zap ging zo snel dat haar haar nog bij de deur staat. Het komt zo.'],
  ['🍪', 'Er viel een koekje uit de lucht. Knip heeft het eerlijk verdeeld. Met zichzelf.']
];
const COMFORT = ['Fouten maken hoort bij toveren leren. Kijk maar:', 'Geeft niks! Zo zit het:', 'Bijna! Samen kijken we hoe het wel moet:', 'Niet erg, hier word je slimmer van:', 'Elke tovenaar oefent. Zo werkt het:'];

// Mek zegt af en toe iets tijdens het oefenen
// wat de leraar op het podium roept: bij de start, na een goed antwoord, na een fout, en zomaar tussendoor
const QROEP = {
  knal: {
    hoi: ['Veiligheidsbril op? Dan gaan we KNALLEN!', 'Harrie telt af: drie… twee… snor!', 'Dit is geen toets. Dit is een PROEFJE!'],
    goed: ['KNAL! Precies raak!', 'Harrie krult van plezier!', 'Hoera! En niks ontploft! Bijna jammer.', 'Dat gaat in mijn grote boek!', 'BAM! Zo doe je dat!', 'Mijn bril beslaat ervan!'],
    fout: ['Een mislukt proefje is óók een proefje.', 'Mijn eerste raket ging ook de verkeerde kant op.', 'Ha, nu weten we iets nieuws!', 'Rustig. We gooien hem gewoon nog eens in de ketel.'],
    weet: ['Tip: lees de som hardop. Harrie luistert mee.', 'Schat eerst. Wordt het groot of klein?', 'Teken het maar. Ik teken alles. Ook op muren.'] },
  slijm: {
    hoi: ['Daar gaan we… op ons… gemak.', 'Mmm. Ik ruik… verse… woorden.', 'Haast is voor treinen.'],
    goed: ['Mmm… dat woord… smaakt… goed.', 'Heer… lijk.', 'Zo mooi… dat ik er… even… bij stilsta.', 'Dat… plakt… voor altijd.', 'Hap. Slik. Knap.'],
    fout: ['Geeft niks. Woorden zijn glibberig.', 'Proef hem… nog eens. Langzaam.', 'Ik gleed hier vroeger ook uit.', 'Samen kijken we… waar hij plakt.'],
    weet: ['Zeg het woord eens… heel… langzaam.', 'Hoor je het? Of moet je het weten?', 'Ik heb er ook lang over gedaan. Drie weken.'] },
  koko: {
    hoi: ['Bon bini! Heb je al gegeten?', 'Kom, kom. Eerst zitten.', 'Mijn overhemd heeft er zin in.'],
    goed: ['Dushi! Nog een hapje kennis?', 'Zo! Dat was lekker gekruid!', 'Ze zwaaien op mijn overhemd!', 'Extra soep voor jou!', 'Bon hasí!'],
    fout: ['Rustig, dushi. Soep is ook niet in één keer klaar.', 'Geen zorgen. Nog even laten pruttelen.', 'Ik zei vroeger ook alles door elkaar.', 'We proeven hem samen nog een keer.'],
    weet: ['Zeg het hardop. Op Curaçao praten we graag.', 'Klinkt het als een liedje? Dan zit je goed.', 'Denken gaat beter met een snack.'] },
  zap: {
    hoi: ['Klaar? Af! O nee, eerst: klaar?', 'Riemen vast! Drankje mee!', 'Ik ben er al. En jij?'],
    goed: ['BAM! Recht in de brievenbus!', 'Zag je dat? Mijn haar werd ervan blauw!', 'Wieeee! Rondje om de school!', 'Pakketje bezorgd: één goed antwoord!', 'Snel ÉN goed? Gemeen goed!'],
    fout: ['Verkeerd adres! Kan gebeuren. Omdraaien!', 'Zelfs ik neem wel eens de verkeerde brug.', 'Geen stress. Er staat geen klok op jou.', 'Even remmen. Even kijken. En door!'],
    weet: ['Gek hè? Even wachten is soms sneller.', 'Mijn haar denkt mee. Zie je?', 'Dit drankje borrelt van de slimmigheid.'] },
  blik: {
    hoi: ['Hoera, een strijd! Wat ben ik… blij-d.', 'Ik sta hier recht, want ik ben echt.', 'Mijn lepel is klaar, wat een gevaar!'],
    goed: ['Knap bedacht, met al je kracht!', 'Raak, raak, wat een vaak! …Dat klopt niet.', 'Buigen maar, voor deze held daar!', 'KLENG! Zo klinkt een winnaar!'],
    fout: ['Een deuk is niet stuk, jij hebt straks geluk!', 'Ik val elke dag, en daarna… een lach!', 'Zelfs ridders vallen van hun paard. Ik had niet eens een paard.', 'Opstaan, stofje eraf, en weer op draf!'],
    weet: ['Is er hier een blikopener? Nee? Mooi.', 'Rustig, held, neem de tijd. Dit is een nette strijd.'] }
};
const MEK_HELLO = ['Hoi! Tik op mij voor een grapje!', 'Welkom terug, toverleerling!', 'Ik heb op je gewacht! Ik heb al drie pastechi\'s gegeten. En de doos.', 'Zin om te toveren? Ik wel!', 'Psst… in de Speelzaal kun je spelletjes doen!', 'Hoor je dat gerommel? Dat is Pit, de ster in mijn buik. Hij zegt hoi.', 'Heb jij toevallig een oude schoen over? Ik heb trek.', 'Ik heb jouw schrift NIET opgegeten. Alleen een hoekje.'];
const STREAK_MSG = { 3: 'Drie op een rij! 🔥', 5: 'Vijf op een rij! Je bent on fire! 🔥🔥', 10: 'TIEN op een rij! Ben jij een tovenaarsmeester?! 🌟', 15: 'Vijftien! Mek valt bijna flauw van bewondering! 😵‍💫', 20: 'TWINTIG! Dit is legendarisch! 🏆' };
