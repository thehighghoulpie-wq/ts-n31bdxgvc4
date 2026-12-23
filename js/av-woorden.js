'use strict';
/* =====================================================================
   WOORDENSCHAT-AVONTUUR: 6 thema's van 8 schoolwoorden (wo1-wo6).
   Elk woord heeft een betekenis, plaatje, gekke zin, familie of tegendeel
   en een situatie. Geleerde woorden komen later terug, ook in andere lessen.
   ===================================================================== */

/* ---------- 1. de woorden ----------
   w woord | d de/het | e plaatje | b betekenis | z zin (~ = het woord) | g tweede goede zin
   x twee zinnen waarin het woord fout staat | r [soort, woord, [lijkt erop maar fout]] | s situatie
   n woorden die er te veel op lijken om als fout antwoord te gebruiken */
const WOT = [
  [ // op school
    { w: 'vergelijken', e: '⚖️', b: 'goed kijken wat hetzelfde is en wat anders is', z: 'Mek wil twee pastechi\'s ~ en bijt daarom in allebei.', g: 'Je moet de prijzen ~ om te zien wat goedkoper is.', x: ['Ik moet mijn tanden nog ~ met tandpasta.', 'Kun jij het raam even ~? Het is koud.'], r: ['fam', 'gelijk', ['geluk', 'gevaarlijk']], s: 'Sok legt twee petten naast elkaar. Welke is groter? Welke is roder?', n: ['controleren', 'schatten'] },
    { w: 'oplossing', d: 'de', e: '🧩', b: 'het antwoord op een probleem of een raadsel', z: 'De ~ voor natte sokken is simpel: een droogrek.', g: 'Na lang puzzelen vond Zap de ~.', x: ['Ik heb ~ op mijn boterham gesmeerd.', 'De ~ blaft altijd naar de postbode.'], r: ['fam', 'oplossen', ['oppassen', 'ontploffen']], s: 'De bal ligt op het dak. Zap pakt een lange bezem en duwt hem eraf. Probleem weg!', n: ['uitleggen', 'overzicht', 'volgorde'] },
    { w: 'schatten', e: '🫙', b: 'zeggen hoeveel het ongeveer is, zonder te tellen', z: 'Kun jij ~ hoeveel erwten er in Blik zitten? Ongeveer honderd?', g: 'Ik kan zo niet precies zeggen hoe ver het is, maar ik kan het wel ~.', x: ['Ik ga mijn haar ~ met een borstel.', 'Wil jij de deur even ~? Er is gebeld.'], r: ['fam', 'de schatting', ['de schaduw', 'de schaats']], s: 'In de pot zitten heel veel knikkers. Je telt ze niet. Je zegt: het zijn er ongeveer honderd.', n: ['voorspellen', 'controleren', 'vergelijken', 'uitleggen'] },
    { w: 'controleren', e: '🔍', b: 'kijken of iets klopt', z: 'Wil jij ~ of er écht geen geit in mijn tas zit?', g: 'Ik ga mijn som nog één keer ~.', x: ['Ik ga vannacht lekker tien uur ~.', 'Zullen we een taart met slagroom ~?'], r: ['fam', 'de controle', ['het contact', 'de citroen']], s: 'Je som is af. Je rekent hem nog één keer na. Klopt hij?', n: ['schatten', 'voorspellen', 'vergelijken', 'uitleggen'] },
    { w: 'overzicht', d: 'het', e: '📋', b: 'een lijst of plaatje waarop je alles in één keer ziet', z: 'Op het ~ staat wie er vandaag de plant moet knuffelen.', g: 'Juf Slijm maakt een ~ van alle toetsen.', x: ['Er zit een ~ in mijn schoen. Au!', 'Ik drink elke ochtend een glas ~.'], r: ['fam', 'overzichtelijk', ['overheerlijk', 'overgrootvader']], s: 'Aan de muur hangt één blad met alle verjaardagen van de klas. Zo zie je ze allemaal tegelijk.', n: ['oplossing', 'volgorde'] },
    { w: 'uitleggen', e: '🗣️', b: 'zo vertellen dat een ander het snapt', z: 'Kun jij aan Sok ~ waarom een banaan geen telefoon is?', g: 'De juf gaat de som nog een keer ~.', x: ['De kip gaat vandaag een ei ~.', 'Het is koud, ik ga een trui ~.'], r: ['fam', 'de uitleg', ['het uitje', 'de uitgang']], s: 'Je buurman snapt de som niet. Jij vertelt hem rustig hoe het moet.', n: ['voorspellen', 'controleren', 'oplossing', 'schatten'] },
    { w: 'voorspellen', e: '🌩️', b: 'zeggen wat er straks gaat gebeuren', z: 'Zap kan ~ dat Mek zo trek krijgt. Het klopt altijd.', g: 'Niemand kan precies ~ hoe het weer over een maand is.', x: ['Wil jij de borden even ~? Ze zijn nog vies.', 'Ik ga een nieuwe band om mijn wiel ~.'], r: ['fam', 'de voorspelling', ['de voorstelling', 'het voorgerecht']], s: 'De lucht wordt zwart. Je zegt: over vijf minuten gaat het regenen.', n: ['uitleggen', 'controleren', 'schatten'] },
    { w: 'volgorde', d: 'de', e: '🔢', b: 'wat eerst komt, wat daarna en wat het laatst', z: 'Eerst sokken aan, dan schoenen. Sok vindt die ~ heel gemeen.', g: 'Zet de getallen in de goede ~, van klein naar groot.', x: ['Mijn ~ is ziek. Hij moet naar de dierenarts.', 'Trek een warme ~ aan, want het vriest.'], r: ['fam', 'volgen', ['vliegen', 'vouwen']], s: 'Eerst beslag maken, dan bakken, dan opeten. Doe je het andersom, dan gaat het mis.', n: ['oplossing', 'overzicht', 'uitleggen'] },
  ],
  [ // gevoelens
    { w: 'verlegen', e: '🙈', b: 'je durft niet zo goed, omdat anderen naar je kijken', z: 'Het spookje was zo ~ dat het achter de kapstok bleef staan.', g: 'Hij is ~ en durft bijna niks te zeggen tegen de nieuwe klas.', x: ['De soep is te ~. Doe er wat zout in.', 'Dit water kookt, het is heel ~.'], r: ['fam', 'de verlegenheid', ['de verlichting', 'de vergadering']], s: 'De nieuwe jongen kijkt naar zijn schoenen. Zijn wangen worden rood. Heel zacht zegt hij zijn naam.', n: ['zenuwachtig'] },
    { w: 'trots', e: '🏅', b: 'heel blij met iets dat goed gelukt is', z: 'Blik is zo ~ op zijn nieuwe deksel dat hij hem in bed ophoudt.', g: 'Oma is ~ op mij, want ik heb mijn zwemdiploma.', x: ['Mijn schoen is ~. Er zit een gat in.', 'Kun je de deur even ~ doen?'], r: ['fam', 'apetrots', ['de troost', 'de trein']], s: 'Je hebt zelf een hut gebouwd. Je laat hem aan iedereen zien en je glimt helemaal.', n: ['opgelucht', 'verbaasd', 'zenuwachtig', 'jaloers'] },
    { w: 'jaloers', e: '😒', b: 'je wilt graag hebben wat een ander heeft', z: 'Mek kreeg een medaille. Blik was ~, want hij wilde er ook een.', g: 'Ik was even ~ op haar. Zo\'n mooie fiets wil ik ook!', x: ['De lamp is ~. Draai er een nieuwe in.', 'Ik eet graag ~ brood met kaas.'], r: ['fam', 'de jaloezie', ['de jaszak', 'de jongen']], s: 'Je vriendin krijgt een hondje. Jij wilt er ook zo graag een. Het prikt een beetje in je buik.', n: ['teleurgesteld', 'woedend', 'zenuwachtig'] },
    { w: 'teleurgesteld', e: '😞', b: 'verdrietig omdat iets niet gaat zoals je hoopte', z: 'Mek was ~. In de koektrommel zaten alleen maar knopen.', g: 'Ze was ~ dat het feest niet doorging.', x: ['Ik heb mijn boterham ~ met jam.', 'De trein rijdt heel ~ over de brug.'], r: ['fam', 'de teleurstelling', ['de tentoonstelling', 'de telefoon']], s: 'Je hebt je de hele week verheugd op het zwembad. Je komt aan… en het is dicht.', n: ['woedend', 'verbaasd', 'jaloers'] },
    { w: 'opgelucht', e: '😌', b: 'blij dat iets engs of moeilijks voorbij is', z: 'Sok was ~. Het monster in de wasmand was gewoon zijn broer.', g: 'Pfff, ik ben zo ~ dat de toets voorbij is!', x: ['Mijn fietsband is ~. Nu kan ik weer rijden.', 'Ik heb mijn kamer ~ en gestofzuigd.'], r: ['fam', 'de opluchting', ['de oplossing', 'de lucifer']], s: 'Je was je sleutel kwijt. Na een uur zoeken zit hij gewoon in je jas. Pfff!', n: ['verbaasd', 'trots', 'teleurgesteld'] },
    { w: 'zenuwachtig', e: '😬', b: 'kriebels in je buik, omdat er iets spannends komt', z: 'Vlak voor de toets was Zap zo ~ dat haar haar drie keer van kleur wisselde.', g: 'Ik ben altijd ~ voor een spreekbeurt.', x: ['De ~ muur moet nog geverfd worden.', 'Deze peer smaakt lekker ~.'], r: ['fam', 'de zenuwen', ['de zeurpiet', 'de zeeman']], s: 'Morgen heb je een spreekbeurt. Je buik kriebelt en je kunt niet stilzitten.', n: ['verlegen', 'woedend', 'verbaasd'] },
    { w: 'verbaasd', e: '😲', b: 'je had dit helemaal niet verwacht', z: 'Tio Koko keek ~ in zijn pan. Er zat een kikker in, en die zei hallo.', g: 'Iedereen was ~ dat het in juli sneeuwde.', x: ['Mijn jas is ~. Hij moet in de was.', 'We eten vanavond ~ met appelmoes.'], r: ['fam', 'de verbazing', ['de verkoudheid', 'de baas']], s: 'Je doet de deur open. Er staat een olifant op de mat. Hè?!', n: ['zenuwachtig', 'teleurgesteld', 'woedend', 'opgelucht'] },
    { w: 'woedend', e: '😡', b: 'heel, heel erg boos', z: 'Professor Knal was ~. Iemand had een vlechtje in haar snor gemaakt!', g: 'De draak was ~. Hij brulde en trapte een deur kapot.', x: ['Ik poets mijn tanden met ~.', 'Een driehoek heeft drie ~ hoeken.'], r: ['fam', 'de woede', ['de woestijn', 'het woord']], s: 'Iemand gooit expres jouw blokkentoren om. Je stampt met je voeten en je schreeuwt.', n: ['teleurgesteld', 'jaloers', 'verbaasd'] },
  ],
  [ // natuur en weer
    { w: 'schaduw', d: 'de', e: '⛱️', b: 'de donkere plek waar de zon niet bij kan', z: 'Mek rent al een uur weg voor zijn eigen ~.', g: 'Het is warm. Kom lekker in de ~ zitten.', x: ['Ik smeer ~ op mijn boterham.', 'De ~ rinkelt. Neem eens op!'], r: ['fam', 'de schaduwplek', ['de schaafwond', 'de schuur']], s: 'Het is bloedheet. Je gaat onder een grote boom zitten, want daar komt de zon niet.', n: ['landschap'] },
    { w: 'landschap', d: 'het', e: '🏞️', b: 'alles wat je buiten om je heen ziet: bergen, bomen, velden', z: 'Vanaf de toren zie je het hele ~: heuvels, een meer en één boze koe.', g: 'Het ~ van Curaçao heeft veel cactussen.', x: ['Er zit ~ in mijn oor.', 'Doe het ~ even op slot.'], r: ['fam', 'het land', ['de lantaarn', 'de lamp']], s: 'Je kijkt uit het raam van de trein. Je ziet weilanden, molens en sloten.', n: ['schaduw', 'oogst'] },
    { w: 'oogst', d: 'de', e: '🌽', b: 'alles wat rijp is en van het land wordt gehaald', z: 'De ~ was zo groot dat de boer in een pompoen moest slapen.', g: 'Door de droogte was de ~ dit jaar klein.', x: ['Ik draag een ~ om mijn nek tegen de kou.', 'Mijn oom speelt ~ in een band.'], r: ['fam', 'oogsten', ['het oog', 'oefenen']], s: 'De appels zijn rijp. Iedereen plukt mee. Aan het eind staan er twintig volle kisten.', n: ['landschap'] },
    { w: 'prooi', d: 'de', e: '🐁', b: 'een dier dat gevangen en opgegeten wordt door een ander dier', z: 'De kat sloop naar zijn ~. Maar het was een pantoffel.', g: 'De leeuw rende achter zijn ~ aan.', x: ['Zet de ~ maar in de vaatwasser.', 'We zingen een ~ voor oma.'], r: ['fam', 'het prooidier', ['de prullenbak', 'het proefje']], s: 'De uil ziet een muis lopen. Hij heeft trek. Kijk uit, muis!', n: ['schaduw'] },
    { w: 'beschermen', e: '☂️', b: 'zorgen dat iemand of iets geen pijn of schade krijgt', z: 'Een helm moet je hoofd ~. Blik is eigenlijk één grote helm.', g: 'Zonnebrand kan je huid ~ tegen de zon.', x: ['Ik ga mijn melk ~ met een rietje.', 'Kun je de radio wat harder ~?'], r: ['fam', 'de bescherming', ['de beschuit', 'het scherm']], s: 'Er komt een hond aan. De moedereend gaat snel voor haar kuikens staan.', n: ['overleven'] },
    { w: 'vochtig', e: '💧', b: 'een klein beetje nat', z: 'Het gras is \'s ochtends ~. Slecht nieuws voor Sok.', g: 'Veeg de tafel af met een doekje dat een beetje ~ is.', x: ['De klok loopt tien minuten ~.', 'Mijn zus is heel ~ in rekenen. Ze heeft een tien.'], r: ['tegen', 'droog', ['warm', 'zacht']], s: 'De handdoek hangt al de hele nacht. Toch is hij nog niet helemaal droog.', n: ['zeldzaam'] },
    { w: 'zeldzaam', e: '🍀', b: 'er zijn er maar heel weinig van', z: 'Een klavertje met vier blaadjes is ~. Een klavertje met een hoed nog veel meer.', g: 'Deze postzegel is ~ en dus heel duur.', x: ['Loop eens wat ~. We komen te laat!', 'Het is ~ in deze kamer. Doe een raam open.'], r: ['tegen', 'heel gewoon', ['heel klein', 'heel langzaam']], s: 'Van deze vlinder zijn er nog maar tien. Op de hele wereld!', n: ['vochtig', 'overleven'] },
    { w: 'overleven', e: '🏜️', b: 'in leven blijven, ook als het moeilijk of gevaarlijk is', z: 'Een cactus kan maanden zonder water ~. Mek nog geen kwartier zonder koek.', g: 'In de woestijn is het moeilijk om te ~.', x: ['Ik ga mijn veters ~ voor de wedstrijd.', 'Wil jij deze brief in de bus ~?'], r: ['fam', 'het leven', ['het lijf', 'de leeuw']], s: 'In de winter is er bijna geen eten. De vos zoekt elke dag, net zo lang tot hij iets vindt. Zo haalt hij de lente.', n: ['beschermen', 'prooi', 'zeldzaam'] },
  ],
  [ // vroeger en later
    { w: 'verleden', d: 'het', e: '⏪', b: 'de tijd die al voorbij is', z: 'In het ~ reden mensen op paarden. Die hoefde je niet op te laden.', g: 'Opa vertelt graag over het ~.', x: ['Er zwemt een ~ in de soep.', 'Doe je ~ om, want het vriest.'], r: ['tegen', 'de toekomst', ['de middag', 'de minuut']], s: 'Ridders in kastelen. De oma van jouw oma. Het is allemaal al geweest.', n: ['eeuw', 'ouderwets', 'toekomst'] },
    { w: 'toekomst', d: 'de', e: '🚀', b: 'de tijd die nog moet komen', z: 'In de ~ wil Sok astronaut worden. Of handschoen.', g: 'Wat wil jij in de ~ worden?', x: ['De ~ zwemt rondjes in zijn kom.', 'Ik heb de ~ laten vallen. Hij is stuk.'], r: ['tegen', 'het verleden', ['de ochtend', 'het weekend']], s: 'Over tien jaar. Of over honderd jaar. Niemand weet nog hoe het dan is.', n: ['eeuw', 'verleden'] },
    { w: 'eeuw', d: 'de', e: '🏰', b: 'honderd jaar', z: 'Dit kasteel staat hier al een ~. Zo lang wacht Mek voor zijn gevoel op zijn toetje.', g: 'Mijn overgrootopa werd 100 jaar. Hij leefde precies een ~.', x: ['De ~ legt elke ochtend een ei.', 'De tandarts gaf mij een nieuwe ~.'], r: ['fam', 'eeuwenoud', ['de meeuw', 'de sneeuw']], s: 'De school bestaat precies honderd jaar. Taart voor iedereen!', n: ['verleden', 'toekomst', 'ouderwets'] },
    { w: 'uitvinding', d: 'de', e: '💡', b: 'iets nieuws dat iemand heeft bedacht en gemaakt', z: 'De nieuwste ~ van Professor Knal smeert je brood. Tegen het plafond.', g: 'Het wiel is een heel oude ~.', x: ['Er loopt een ~ over mijn arm. Dat kriebelt.', 'Er ligt een dikke laag ~ op het dak.'], r: ['fam', 'uitvinden', ['uitvegen', 'uitzwaaien']], s: 'Iemand maakt een paraplu voor schoenen. Die bestond nog nooit!', n: ['ontdekken', 'toekomst'] },
    { w: 'beroemd', e: '🌟', b: 'heel veel mensen kennen je', z: 'Harrie de snor wil ~ worden. Hij oefent al met foto\'s.', g: 'Deze zangeres is over de hele wereld ~.', x: ['Mijn thee is te ~. Ik brand mijn tong.', 'De vloer is ~. Pak even een dweil.'], r: ['tegen', 'onbekend', ['onhandig', 'onrustig']], s: 'Iedereen op straat kent haar. Ze willen allemaal met haar op de foto.', n: ['ouderwets'] },
    { w: 'ouderwets', e: '☎️', b: 'van vroeger, niet meer van deze tijd', z: 'Die telefoon is zo ~ dat je aan een schijf moet draaien.', g: 'Met een kaars naar bed gaan is een beetje ~.', x: ['Mijn zusje is ~. Ze is pas twee.', 'De bal is ~ in het doel geschoten.'], r: ['tegen', 'modern', ['mooi', 'moeilijk']], s: 'Oma wast haar kleren met de hand op een wasbord. En ze heeft een kachel met hout.', n: ['beroemd', 'verleden', 'eeuw'] },
    { w: 'ontdekken', e: '🧭', b: 'iets vinden dat je nog niet kende', z: 'Mek wilde een nieuw eiland ~. Het was een drijvende pannenkoek.', g: 'Wetenschappers ~ elk jaar nieuwe dieren.', x: ['Wil je de tv ~? Hij staat te hard.', 'Ik ga mijn fiets op slot ~.'], r: ['fam', 'de ontdekking', ['de deken', 'het ontbijt']], s: 'Achter de struiken zit een grot. Niemand wist dat die er was. En nu weet jij het!', n: ['uitvinding', 'bewaren'] },
    { w: 'bewaren', e: '📦', b: 'iets houden en niet weggooien', z: 'Oma wil al mijn tekeningen ~. Ook die van de ontplofte aardappel.', g: 'Je kunt melk het best in de koelkast ~.', x: ['Ik ga de bal in het doel ~.', 'Wil jij de trap op ~?'], r: ['tegen', 'weggooien', ['weglopen', 'wegwaaien']], s: 'Je eerste tandje zit nog steeds in een doosje in de la.', n: ['ontdekken', 'verleden'] },
  ],
  [ // op stap en in de winkel
    { w: 'korting', d: 'de', e: '🏷️', b: 'je hoeft minder te betalen', z: 'Met ~ kost de hoed geen tien euro, maar acht.', g: 'In de uitverkoop krijg je ~ op alle schoenen.', x: ['Ik heb ~ in mijn knie na het vallen.', 'Schenk mij eens een glas ~ in.'], r: ['fam', 'de kortingsbon', ['de korst', 'de koning']], s: 'De bal kostte eerst 8 euro. Nu hangt er een rood kaartje aan: 6 euro!', n: ['ruilen'] },
    { w: 'voorrang', d: 'de', e: '🚦', b: 'jij mag als eerste', z: 'Ook een slak met haast krijgt geen ~. Juf Slijm vindt dat flauw.', g: 'Een ziekenauto met sirene heeft altijd ~.', x: ['Ik lust geen ~ met mayonaise.', 'Hang de ~ maar aan de kapstok.'], r: ['fam', 'het voorrangsbord', ['het voorgerecht', 'de voorstelling']], s: 'Jij moet wachten op de hoek. De auto van rechts mag het eerst.', n: [] },
    { w: 'omweg', d: 'de', e: '🚧', b: 'een langere weg dan nodig is', z: 'Mek nam een ~ van drie kilometer, want die ging langs de bakker.', g: 'De brug was dicht, dus we maakten een ~.', x: ['Mijn ~ heeft vier poten en een staart.', 'Knip de ~ uit met een schaar.'], r: ['tegen', 'de kortste weg', ['de natte weg', 'de smalle weg']], s: 'De brug is dicht. Nu moet je helemaal om het meer heen lopen.', n: ['voorrang'] },
    { w: 'vertrekken', e: '🧳', b: 'weggaan van een plek', z: 'De bus wil ~, maar Mek staat nog met één been bij de snackbar.', g: 'Onze trein gaat om negen uur ~.', x: ['Ik ga een spijker in de muur ~.', 'Wil jij de soep even ~ met een lepel?'], r: ['tegen', 'aankomen', ['afkijken', 'uitrusten']], s: 'De koffers zijn ingepakt. De motor loopt. Iedereen zwaait. Daar gaan we!', n: ['bereiken'] },
    { w: 'bereiken', e: '🏔️', b: 'aankomen waar je naartoe wilde', z: 'Na drie uur klimmen kon Juf Slijm de tweede traptrede ~.', g: 'We willen de top ~ voordat het donker wordt.', x: ['Ik ga mijn haar ~ met shampoo.', 'Kun jij de tafel even ~? We gaan eten.'], r: ['fam', 'bereikbaar', ['breekbaar', 'de berk']], s: 'Je klimt urenlang omhoog. En dan sta je eindelijk op de top. Gelukt!', n: ['vertrekken'] },
    { w: 'inwoner', d: 'de', e: '🏘️', b: 'iemand die in een stad, dorp of land woont', z: 'Elke ~ van het dorp kreeg een pannenkoek. Mek verhuisde diezelfde dag nog.', g: 'Hij is een ~ van Willemstad.', x: ['Er zit een ~ in mijn band. Hij loopt leeg.', 'Schrijf het met een ~ op het bord.'], r: ['fam', 'wonen', ['winnen', 'wennen']], s: 'Mevrouw Maria woont al haar hele leven in Willemstad. Wat is zij van die stad?', n: [] },
    { w: 'voorzichtig', e: '🥚', b: 'goed opletten, zodat er niets misgaat', z: 'Loop ~ met die taart. Nee Mek, niet met je mond open.', g: 'Wees ~, de vloer is glad!', x: ['Mijn opa heeft ~ haar op zijn hoofd.', 'Het is vandaag ~, dus de winkel is dicht.'], r: ['tegen', 'wild', ['warm', 'vierkant']], s: 'Je draagt een dienblad vol glazen. Je zet heel kleine stapjes.', n: [] },
    { w: 'ruilen', e: '🔁', b: 'iets geven en er iets anders voor terugkrijgen', z: 'Blik wil zijn zwaard ~ voor een blikopener. Slecht plan, Blik.', g: 'Zullen we van plaats ~?', x: ['Ik ga de hond ~ in het park.', 'De bloemen in de tuin ~ zo lekker.'], r: ['fam', 'de ruil', ['de ruit', 'de rol']], s: 'Jij geeft mij je appel. Ik geef jou mijn mandarijn.', n: ['korting'] },
  ],
  [ // geheimen en verhalen
    { w: 'fluisteren', e: '🤫', b: 'heel zacht praten', z: 'In de bieb moet je ~. Ridder Blik kan dat niet. Blik galmt.', g: 'Ze ging iets in mijn oor ~.', x: ['Ik moet mijn neus ~ in een zakdoek.', 'De bakker gaat het brood ~ in de oven.'], r: ['tegen', 'schreeuwen', ['schrijven', 'schaatsen']], s: 'Iedereen slaapt. Je vertelt je vriend iets, met je mond vlak bij zijn oor.', n: ['sluipen'] },
    { w: 'geheim', d: 'het', e: '🔐', b: 'iets dat bijna niemand weet en dat je niet doorvertelt', z: 'Het ~ van Tio Koko\'s soep? Een snufje glitter. Sst!', g: 'Kun jij een ~ bewaren?', x: ['Er zit een ~ op mijn knie. Doe er een pleister op.', 'Het ~ vertrekt om negen uur van spoor twee.'], r: ['fam', 'geheimzinnig', ['gezellig', 'gehakt']], s: 'Jij weet al wat oma krijgt voor haar verjaardag. Je mag het aan niemand vertellen.', n: ['fluisteren', 'schurk'] },
    { w: 'onzichtbaar', e: '👻', b: 'je kunt het niet zien, maar het is er wel', z: 'De koekjesdief was ~, zei Mek. Met kruimels in zijn sik.', g: 'De wind is ~, maar je voelt hem wel.', x: ['Mijn soep is te ~. Ik blaas er even op.', 'Ze zingt zo ~ dat de ramen trillen.'], r: ['tegen', 'zichtbaar', ['breekbaar', 'dankbaar']], s: 'Je voelt de wind in je haar. Maar zie je hem? Nee!', n: ['verdwijnen', 'geheim'] },
    { w: 'verdwijnen', e: '🎩', b: 'opeens weg zijn', z: 'De tovenaar liet een konijn ~. Nu is hij het konijn kwijt. En zijn hoed.', g: 'De zon gaat zo achter de wolken ~.', x: ['Ik ga mijn kamer blauw ~.', 'Zullen we samen een puzzel ~?'], r: ['tegen', 'verschijnen', ['verkleden', 'verdienen']], s: 'Het koekje lag op tafel. Je knippert met je ogen. En het is er niet meer!', n: ['onzichtbaar', 'sluipen', 'fluisteren'] },
    { w: 'bewijzen', e: '🕵️', b: 'laten zien dat iets echt waar is', z: 'Zap kon ~ dat Mek de taart had gegeten. Er zat slagroom op zijn hoorns.', g: 'Met een foto kun je ~ dat je er was.', x: ['Ik ga de plantjes water ~.', 'Mijn jas is nat. Ik ga hem ~ aan de lijn.'], r: ['fam', 'het bewijs', ['het behang', 'de wijzer']], s: 'Je zegt dat je op je handen kunt lopen. Niemand gelooft het. Dus je doet het gewoon!', n: ['nieuwsgierig'] },
    { w: 'sluipen', e: '🐾', b: 'zo zachtjes lopen dat niemand je hoort', z: 'Ridder Blik probeerde te ~. Het klonk als een la vol lepels.', g: 'De kat kan heel stil door het gras ~.', x: ['Ik ga de appel in stukjes ~.', 'Kun jij de band van mijn fiets ~?'], r: ['tegen', 'stampen', ['stoppen', 'slapen']], s: 'Op je sokken ga je langs de slaapkamer. Stapje… voor stapje… niemand hoort je.', n: ['fluisteren', 'verdwijnen', 'onzichtbaar'] },
    { w: 'schurk', d: 'de', e: '🦹', b: 'de slechterik in een verhaal', z: 'Baron Gum is de ~ van dit verhaal. Al huilt hij soms bij zielige films.', g: 'Aan het eind van de film wordt de ~ gepakt.', x: ['Doe jij een lepel ~ in je thee?', 'Mijn linker ~ is te klein. Ik krijg blaren.'], r: ['tegen', 'de held', ['de helm', 'de haai']], s: 'Hij steelt de kroon, lacht heel gemeen en rent weg in zijn zwarte cape.', n: ['geheim'] },
    { w: 'nieuwsgierig', e: '👀', b: 'je wilt iets heel graag weten', z: 'Sok was zo ~ dat hij in de koker keek. Nu zit hij in de koker.', g: 'De buurvrouw is heel ~ en vraagt altijd alles.', x: ['Deze stoel is gemaakt van ~ hout.', 'Het licht is te ~. Doe het gordijn dicht.'], r: ['fam', 'het nieuws', ['de neus', 'de nietmachine']], s: 'Er staat een dichte doos op tafel met jouw naam erop. Wat zou erin zitten?', n: ['geheim'] },
  ],
];
const WOALLE = WOT.flatMap((l, i) => l.map(w => Object.assign(w, { th: i }))), WOW = Object.fromEntries(WOALLE.map(w => [w.w, w]));
const woN = w => (w.d ? w.d + ' ' : '') + w.w, woZ = (z, w) => String(z).replace('~', `<b>${w.w}</b>`);

/* ---------- 2. onthouden en terug laten komen ---------- */
/** Een antwoord bij een woord. Goed op de juiste dag = verder weg inplannen. Fout = morgen weer. */
function woTel(q, ok) {
  const k = q.wo && (q.wo.k || q.wo.w); if (!k) return; const M = D.av.woord, r = M[k];
  if (!r) M[k] = { b: 0, due: addDays(1) };
  else if (!ok) { r.b = 0; r.due = addDays(1); }
  else if (r.due <= today()) { r.b = Math.min(5, r.b + 1); r.due = addDays([1, 3, 7, 21, 60, 60][r.b]); }
}
const woNu = () => Object.entries(D.av.woord || {}).filter(([k, r]) => WOW[k] && r.due <= today()).map(([k]) => WOW[k]);
/** Woordje tussendoor in een andere les: één oud woord, Juf Slijm vraagt het. */
async function woTussen(a, h) {
  const pap = h.key.startsWith('papiamentu'); if (h.key === 'taal/woorden' || AVR.woTus === today() + h.id) return; const l = woNu().filter(w => !pap || !w.pp); if (!l.length) return; AVR.woTus = today() + h.id;
  const w = kies(l), b = (D.av.woord[w.k || w.w] || {}).b || 0;
  if (w.pp) return ppTussen(a, w, b);
  a.figuren(['slijm', 'zwaai']); await a.zeg('slijm', 'zwaai', kies(['Woordje… tussendoor! Ik kom er… even bij. Ik was er… vanochtend al vertrokken.', 'Stop! Woorden… controle! Ik heb een… oud woord gevonden. In mijn huisje.', 'Hallo. Even een… woordje. Daarna mag je… weer verder.']), { toon: '' });
  const r = await a.vraag(woQ(w, b < 1 ? 'plaat' : b < 2 ? 'gat' : b < 3 ? 'sit' : 'zin'));
  if (a.leeft()) await a.zeg('slijm', r.ok ? 'hart' : 'troost', r.ok ? 'Mooi. Dat woord… woont nu in je hoofd. Ga… maar gauw verder.' : 'Geeft niks. Dit woord… komt morgen nog eens zwaaien.', { toon: woKaart(w) });
}

/* ---------- 3. nieuw speelgoed ---------- */
const woKaart = w => `<div class="wo-kaart"><em>${w.e}</em><strong>${woN(w)}</strong><p>${w.b}</p></div>`;
const woOor = t => typeof canRead === 'function' && canRead() ? `<span class="wo-oor" role="button" tabindex="0" data-lees="${esc(t)}" aria-label="Lees voor">🔊</span>` : '';
document.addEventListener('click', e => { const k = e.target.closest && e.target.closest('[data-lees]'); if (k) { e.stopPropagation(); speakNL(k.dataset.lees, k); } }, true);

/** Kaartjes omdraaien: voorkant plaatje + woord, achterkant betekenis + gekke zin. */
AVD.kaarten = (vak, o, api) => {
  const open = new Set(), L = o.woorden;
  vak.innerHTML = `<div class="avd-krt">${L.map((w, i) => `<button class="krt" data-i="${i}"><span class="krt-v"><em>${w.e}</em><strong>${woN(w)}</strong><small>tik mij</small></span><span class="krt-a"><strong>${woN(w)} ${woOor(`${woN(w)}. Dat betekent: ${w.b}. ${w.z.replace('~', w.w)}`)}</strong><i>${w.b}</i><q>${woZ(w.z, w)}</q></span></button>`).join('')}</div>`;
  $$('.krt', vak).forEach(b => b.onclick = () => {
    const om = b.classList.toggle('om'); AVG[om ? 'draai' : 'tik'](); move(b, 'jelly'); if (!om) return; const w = L[+b.dataset.i];
    if (!open.has(w)) { open.add(w); avFx('vonk', b, 6); } if (D.av.stem) speakNL(`${woN(w)}. ${w.b}. ${w.z.replace('~', w.w)}`, b);
    if (open.size === L.length && !api.knoppen.firstChild) api.knop('Alle kaartjes gezien!', () => { stopSpeech(); api.klaar({ open: L.length }); });
  });
};
AVD.kaarten.robot = o => [{ open: o.woorden.length }];

/** Hang elk woord bij zijn betekenis (tik-tik of slepen). => { fout } */
AVD.koppel = (vak, o, api) => {
  const L = shuffle(o.woorden.slice()), R = shuffle(o.woorden.slice()), wie = o.pp || 'slijm'; let nu = null, fout = 0, klaar = 0;
  vak.innerHTML = `<div class="avd-kop ${o.pp ? 'pp' : ''}"><div class="kop-l">${L.map(w => `<button class="kop-w" data-w="${w.w}">${o.pp ? ppP(w) : `<em>${w.e}</em>${woN(w)}`}</button>`).join('')}</div><div class="kop-r">${R.map(w => `<button class="kop-b" data-w="${w.w}">${o.pp ? `<em>${w.e}</em> ` : ''}${w.b}</button>`).join('')}</div></div>`;
  const pak = b => { nu = b; $$('.kop-w', vak).forEach(x => x.classList.toggle('aan', x === b)); };
  const probeer = (b, d) => {
    if (!b || d.classList.contains('vast')) return;
    if (b.dataset.w === d.dataset.w) { klaar++; b.classList.add('vast'); b.disabled = true; d.classList.add('vast'); d.innerHTML = `<b>${b.innerHTML}</b> ${d.innerHTML}`; AVG.goed(klaar); avFx('vonk', d, 12); move(d, 'pop'); pak(null); if (klaar === L.length) setTimeout(() => api.leeft() && api.klaar({ fout }), 700); }
    else { fout++; AVG.boing(); shake(d); const w = L.find(x => x.w === b.dataset.w); if (o.pp) api.zeg(wie, 'denk', `Bijna, dushi. Denk aan ${ppP(w)}: ${w.h}`); else api.zeg('slijm', 'denk', `Bijna. Kijk nog eens naar het… plaatje ${w.e}. Denk aan: <i>${w.z.replace('~', w.w)}</i>`); pak(null); }
  };
  $$('.kop-w', vak).forEach(b => avSleep(b, { doelen: () => $$('.kop-b:not(.vast)', vak), los: d => probeer(b, d), tik: () => { if (b.disabled) return; AVG.tik(); pak(nu === b ? null : b); } }));
  $$('.kop-b', vak).forEach(d => d.onclick = () => { if (nu) probeer(nu, d); else { AVG.tik(); api.zeg(wie, 'wijs', o.pp ? 'Kies eerst een geel woord. Sleep het dan naar de betekenis.' : 'Kies eerst… een woord. Sleep het dan naar de betekenis.'); } });
};
AVD.koppel.robot = () => [{ fout: 0 }];

/** Maak je eigen gekke zin: tik op een vakje om te wisselen. Alles is goed. */
AVD.gekzin = (vak, o, api) => {
  const st = o.delen.map(d => Array.isArray(d) ? -1 : 0);
  const teken = () => {
    vak.innerHTML = `<div class="avd-gek">${o.delen.map((d, i) => Array.isArray(d) ? `<button data-i="${i}" class="${st[i] < 0 ? '' : 'vol'}">${st[i] < 0 ? '?' : d[st[i]]}</button>` : `<span>${d}</span>`).join(' ')}</div>`;
    $$('button', vak).forEach(b => b.onclick = () => { const i = +b.dataset.i; st[i] = (st[i] + 1) % o.delen[i].length; AVG.draai(); teken(); move($(`button[data-i="${i}"]`, vak), 'pop'); if (st.every(x => x >= 0) && !api.knoppen.firstChild) api.knop('Dit is mijn zin!', () => api.klaar({ txt: o.delen.map((d, k) => Array.isArray(d) ? d[st[k]] : strip(d)).join(' ').replace(/ ([.,!?])/g, '$1'), keus: [...st] })); });
  }; teken();
};
AVD.gekzin.robot = o => [{ txt: 'zin', keus: o.delen.map(() => 0) }];

/* ---------- 4. de vragen ---------- */
const woStap = w => [[`Kijk eerst naar het plaatje. <b>${woN(w)}</b> betekent: ${w.b}.`, woKaart(w)], ['En nu in een zin, dan plakt het beter.', tlK(woZ(w.z, w))]];
/** Andere woorden die je als fout antwoord mag laten zien: eerst van dezelfde soort, nooit te veel erop lijkend. */
const woAnder = (w, n) => { const l = shuffle(WOT[w.th].filter(x => x !== w && !w.n.includes(x.w))), z = x => !!x.d === !!w.d ? 0 : 1; return l.sort((a, b) => z(a) - z(b)).slice(0, n); };
function woQ(w, typ) {
  const b = { w: 'slijm', m: 'denk', wo: w, typ, antw: woN(w), waarom: `<b>${dtHoofd(woN(w))}</b>: ${w.b}.`, stappen: woStap(w), std: 'wo-betek', hint: `Denk aan deze zin: ${w.z.replace('~', '…')}` };
  if (typ === 'plaat') return avKT('Welk woord hoort hierbij?', woN(w), woAnder(w, 2).map(x => [woN(x), 'wo-betek']), { ...b, vis: avKol(`<div class="brem groot">${w.e}</div>`, w.b) });
  if (typ === 'betek') return avKT(`Wat betekent <b>${woN(w)}</b>?`, w.b, woAnder(w, 2).map(x => [x.b, 'wo-betek']), { ...b, vis: tlK(woZ(w.z, w)), hint: 'Lees de zin eromheen. Wat gebeurt er?', antw: w.b });
  if (typ === 'gat') { const z = Math.random() < .5 ? w.z : w.g; return avKT('Welk woord past in de zin?', w.w, woAnder(w, 2).map(x => [x.w, 'wo-zin']), { ...b, zin: z, antw: w.w, hint: `Het woord betekent: ${w.b}.`, vis: tlK(z.replace('~', '<span class="tl-gat"></span>')) }); }
  if (typ === 'sit') return avKT('Welk woord past bij dit verhaaltje?', woN(w), woAnder(w, 2).map(x => [woN(x), 'wo-betek']), { ...b, vis: tlK(w.s), hint: 'Vertel het verhaaltje na in één woord. Wat is hier aan de hand?' });
  if (typ === 'rel') { const [s, g, f] = w.r, t = s === 'tegen'; return avKT(t ? `Wat is het <b>tegenovergestelde</b> van ${woN(w)}?` : `Welk woord is <b>familie</b> van ${woN(w)}?`, g, f.map(x => [x, t ? 'wo-tegen' : 'wo-lijkt']), { ...b, std: undefined, antw: g, hint: t ? `${dtHoofd(w.w)} betekent: ${w.b}. Wat is precies andersom?` : 'Familie heeft hetzelfde stukje in zich én het gaat over hetzelfde.', waarom: t ? `<b>${dtHoofd(w.w)}</b> en <b>${g}</b> zijn precies andersom.` : `<b>${dtHoofd(w.w)}</b> en <b>${g}</b> horen bij elkaar. Je ziet hetzelfde stukje, en het gaat over hetzelfde.`, stappen: [[`Wat betekent ${woN(w)}? ${dtHoofd(w.b)}.`, woKaart(w)], [t ? `En precies andersom is: <b>${g}</b>.` : `Zoek het stukje dat je in allebei ziet: ${w.w} en <b>${g}</b>.`, tlRij(tlW(w.w), tlW(g))]] }); }
  if (typ === 'zin') return avKT(`In welke zin is <b>${w.w}</b> goed gebruikt?`, `<span>${woZ(Math.random() < .5 ? w.g : w.z, w)}</span>`, w.x.map(x => [`<span>${woZ(x, w)}</span>`, 'wo-gebruik']), { ...b, antw: woZ(w.g, w), hint: `${dtHoofd(w.w)} betekent: ${w.b}. Zet dat eens op de plek van het woord.` });
  return { ...b, t: 'Typ het goede woord.', vis: avKol(`<div class="brem groot">${w.e}</div>`, w.b), k: 'woord', a: w.w, voor: w.d || '', na: '', hint: `Het begint met <b>${w.w.slice(0, 2)}</b> en heeft ${w.w.length} letters.`, mis: () => 'wo-typ', std: undefined };
}
const WOZAK = {}, WOTYP = [0, ['plaat', 'betek'], ['gat', 'betek', 'gat'], ['sit', 'rel', 'gat'], ['zin', 'typ', 'sit']];
function woGen(i, n) {
  if (n > 1 && Math.random() < .2) { const oud = woNu().filter(w => !w.pp && w.th !== i); if (oud.length) return woQ(kies(oud), kies(WOTYP[n])); }
  if (!WOZAK[i] || !WOZAK[i].length) WOZAK[i] = shuffle(WOT[i].slice()); return woQ(WOZAK[i].pop(), kies(WOTYP[n]));
}

const woW = q => (q && q.wo) || WOW.vergelijken;
avMis({
  'wo-betek': { ouder: 'Weet nog niet precies wat een woord betekent.', tip: 'Gebruik het woord vandaag drie keer aan tafel. Gek mag. Juist gek.', uit: [
    q => ({ w: 'slijm', m: 'troost', t: `Dit is de… betekenis: <b>${woN(woW(q))}</b> is ${woW(q).b}. Zeg het maar eens… hardop.`, vis: woKaart(woW(q)) }),
    q => ({ w: 'mek', m: 'lach', t: 'Ik onthoud woorden met een rare zin. Lees deze eens. Zie je het voor je?', vis: tlK(woZ(woW(q).z, woW(q))) }),
    q => ({ w: 'zap', m: 'idee', t: `Denk aan dit moment. Precies dan gebruik je <b>${woW(q).w}</b>.`, vis: tlK(woW(q).s) })] },
  'wo-zin': { ouder: 'Kiest een woord dat niet in de zin past.', tip: 'Laat de zin hardop voorlezen met het gekozen woord erin. Klinkt het raar? Dan zoek je verder.', uit: [
    q => ({ w: 'zap', m: 'denk', t: `Lees de zin hardop met jouw woord erin. Klopt het verhaaltje dan nog? We zoeken een woord voor: <b>${woW(q).b}</b>.`, vis: woKaart(woW(q)) }),
    () => ({ w: 'slijm', m: 'wijs', t: 'Kijk naar de woorden… <b>naast</b> het gat. Die verklappen altijd… iets. Het zijn kletskousen.', vis: tlK('… <mark>hint</mark> <span class="tl-gat"></span> <mark>hint</mark> …') }),
    q => ({ w: 'mek', m: 'lach', t: 'Deze zin helpt. Hier staat hetzelfde woord in, op een andere plek.', vis: tlK(woZ(q && q.zin === woW(q).g ? woW(q).z : woW(q).g, woW(q))) })] },
  'wo-lijkt': { ouder: 'Kiest een woord dat er hetzelfde uitziet, maar iets anders betekent.', tip: 'Zoek samen woordfamilies: bak, bakker, bakkerij. Gaat het echt over hetzelfde?', uit: [
    q => ({ w: 'sok', m: 'zeker', t: `Ze lijken op elkaar! Maar ik lijk ook op een handschoen, en dat is géén familie. Vraag: gaat het over <b>${woW(q).b}</b>?`, vis: woKaart(woW(q)) }),
    () => ({ w: 'slijm', m: 'wijs', t: 'Echte familie heeft… twee dingen. Hetzelfde <b>stukje</b> woord, én hetzelfde <b>onderwerp</b>.', vis: tlRij(tlW('bak', 'ker'), tlW('bak', 'kerij')) }),
    q => ({ w: 'zap', m: 'idee', t: 'Maak een zin met alle twee. Past dat bij elkaar? Dan is het familie.', vis: tlRij(tlW(woW(q).w), tlW('?')) })] },
  'wo-tegen': { ouder: 'Vindt het tegenovergestelde van een woord nog lastig.', tip: 'Speel het tegendeel-spel: jij zegt "groot", je kind roept "klein". Steeds sneller.', uit: [
    q => ({ w: 'mek', m: 'lach', t: `Tegenovergesteld is precies andersom. Dus andersom dan: <b>${woW(q).b}</b>.`, vis: woKaart(woW(q)) }),
    () => ({ w: 'blik', m: 'zeker', t: 'Dapper en laf. Vol en leeg. Ik en een lafaard. Zo ver uit elkaar moet het zijn!', vis: tlRij(tlW('vol'), tlW('leeg')) }),
    q => ({ w: 'zap', m: 'idee', t: `Maak een zin met <b>niet</b>. Niet ${woW(q).w}, maar juist…`, vis: tlK(`niet ${woW(q).w}, maar juist <span class="tl-gat"></span>`) })] },
  'wo-gebruik': { ouder: 'Kent het woord, maar gebruikt het nog op een vreemde plek.', tip: 'Vraag: "Kun je het ook in andere woorden zeggen?" Zo hoor je of het klopt.', uit: [
    q => ({ w: 'slijm', m: 'idee', t: `Trucje. Haal het woord weg. Zet de… betekenis ervoor in de plaats: <b>${woW(q).b}</b>. Klopt de zin nu nog?`, vis: woKaart(woW(q)) }),
    q => ({ w: 'sok', m: 'zeker', t: `"${woW(q).x[0].replace('~', woW(q).w)}" Dat zeg ik elke dag! Niemand snapt mij. Nu weet ik waarom.`, vis: tlK(woZ(woW(q).x[0], woW(q))) }),
    q => ({ w: 'zap', m: 'denk', t: 'Maak er een filmpje van in je hoofd. Kan het echt gebeuren?', vis: tlK(woW(q).s) })] },
  'wo-typ': { ouder: 'Weet het woord, maar de spelling is nog lastig.', tip: 'Hak het woord in klankgroepen en schrijf het stukje voor stukje.', uit: [
    q => ({ w: 'slijm', m: 'troost', t: `Er is een letter… verdwaald. Dit woord heeft er <b>${woW(q).w.length}</b>. Hak het in stukjes.`, vis: tlK(woHak(woW(q).w)) }),
    q => ({ w: 'zap', m: 'idee', t: 'Kijk drie tellen naar het woord. Ogen dicht. Zie je het nog? Nu typen!', vis: tlW(woW(q).w) }),
    q => ({ w: 'mek', m: 'feral', t: `Ik heb een hapje uit het woord genomen. Sorry. Zo was het: <b>${woW(q).w}</b>.`, vis: tlRij(tlW(woW(q).w.slice(0, 3), '…'), tlW(woW(q).w)) })] },
});
const WOHAK = { vergelijken: 'ver-ge-lij-ken', oplossing: 'op-los-sing', schatten: 'schat-ten', controleren: 'con-tro-le-ren', overzicht: 'o-ver-zicht', uitleggen: 'uit-leg-gen', voorspellen: 'voor-spel-len', volgorde: 'volg-or-de', verlegen: 'ver-le-gen', jaloers: 'ja-loers', teleurgesteld: 'te-leur-ge-steld', opgelucht: 'op-ge-lucht', zenuwachtig: 'ze-nuw-ach-tig', verbaasd: 'ver-baasd', woedend: 'woe-dend', schaduw: 'scha-duw', landschap: 'land-schap', beschermen: 'be-scher-men', vochtig: 'voch-tig', zeldzaam: 'zeld-zaam', overleven: 'o-ver-le-ven', verleden: 'ver-le-den', toekomst: 'toe-komst', uitvinding: 'uit-vin-ding', beroemd: 'be-roemd', ouderwets: 'ou-der-wets', ontdekken: 'ont-dek-ken', bewaren: 'be-wa-ren', korting: 'kor-ting', voorrang: 'voor-rang', omweg: 'om-weg', vertrekken: 'ver-trek-ken', bereiken: 'be-rei-ken', inwoner: 'in-wo-ner', voorzichtig: 'voor-zich-tig', ruilen: 'rui-len', fluisteren: 'fluis-te-ren', geheim: 'ge-heim', onzichtbaar: 'on-zicht-baar', verdwijnen: 'ver-dwij-nen', bewijzen: 'be-wij-zen', sluipen: 'slui-pen', nieuwsgierig: 'nieuws-gie-rig' };
const woHak = w => (WOHAK[w] || w).split('-').join(' · ');

/* ---------- 5. de bouwer: alle zes thema's delen deze stappen, elk met een eigen verhaal ---------- */
const woH = (i, o) => ({
  id: 'wo' + (i + 1), ico: o.ico, titel: o.titel, kan: `acht woorden over ${o.over} begrijpen en zelf gebruiken`, decor: o.decor, prijs: o.prijs, prijsnaam: o.prijsnaam, verhaal: o.verhaal, kijk: o.kijk, leguit: o.leguit, slot: o.slot,
  async ontdek(a) {
    const l = WOT[i], [e, k1, t, k2] = o.speel;
    await a.doe('kaarten', { woorden: l.slice(0, 4), wie: e[0], vraag: e[1], goed: () => true, stil: 1 });
    await a.doe('koppel', { woorden: l.slice(0, 4), wie: k1[0], vraag: k1[1], goed: () => true });
    await a.zeg(...t, { toon: '' });
    await a.doe('kaarten', { woorden: l.slice(4), wie: e[0], vraag: 'Draai de laatste vier kaartjes om.', goed: () => true, stil: 1 });
    await a.doe('koppel', { woorden: l.slice(4), wie: k2[0], vraag: k2[1], goed: () => true });
  },
  async samen(a) {
    const [w1, w2, w3] = shuffle(WOT[i].slice()); a.figuren([o.maat || 'zap', 'blij']);
    await a.zeg(o.maat || 'zap', 'blij', o.start);
    await a.vraag({ ...woQ(w1, 'plaat'), w: o.maat || 'zap' }); await a.vraag({ ...woQ(w2, 'gat'), w: o.maat || 'zap' }); await a.vraag({ ...woQ(w3, 'sit'), w: o.maat || 'zap' });
    const u = await a.doe('gekzin', { delen: o.gek, wie: 'mek', vraag: 'Nu jij! Maak je <b>eigen</b> gekke zin. Tik op de vakjes. Fout bestaat hier niet.', goed: () => true, stil: 1 }); if (!a.leeft() || !u) return;
    await a.zeg('mek', 'lach', kies(o.gekna), { toon: tlK(`"${u.txt}"`), geluid: 'feest' });
  },
  gen: n => woGen(i, n),
});

const WOHS = [
  woH(0, { ico: '📖', titel: 'Het opgegeten woordenboek', over: 'leren op school', decor: 'werk', prijs: 'hapboek', prijsnaam: 'Het boek met een hap eruit', maat: 'zap',
    async verhaal(a) {
      a.figuren(['slijm', 'schrik'], ['mek', 'oeps']);
      await a.zeg('slijm', 'schrik', 'Mijn grote… woordenboek! Er zitten… <b>happen</b> in!', { toon: tlEm('📖', 'er mist een hap'), geluid: 'hap' });
      await a.zeg('zap', 'denk', 'Happen? Wie eet er nou een boek? Dat doet toch helemaal nie… MEK?');
      await a.zeg('mek', 'oeps', 'Het rook naar koekjes! En ik had maar een heel klein beetje… <b>BUUURP… VERGELIJKEN!</b>', { geluid: 'boer', schud: 1 });
      await a.zeg('blik', 'schrik', 'Hij boert moeilijke woorden! Is dat besmettelijk? Moet ik mijn deksel dicht?');
      await a.zeg('mek', 'hik', 'Hik… <b>CONTROLEREN!</b> Hik… <b>OVERZICHT!</b> Help! Ik weet niet eens wat ik zeg!', { geluid: 'hik', toon: tlRij(tlW('controleren', '?'), tlW('overzicht', '?')) });
      await a.zeg('slijm', 'wijs', 'Woorden die je niet kent, prikken… in je buik. Leer ze kennen, en ze worden… rustig.');
      await a.zeg('zap', 'feral', 'Dan gaan we ze temmen! Eén voor één. Kom op!');
    },
    speel: [['mek', 'Deze vier zitten het hoogst in mijn keel. Draai ze om. <b>Hik.</b>'], ['slijm', 'Hang elk woord… bij zijn betekenis. Dan wordt het stil in Mek zijn buik.'], ['mek', 'blij', 'Ooo, dat lucht op. Nog maar vier woorden. En een kaft.'], ['slijm', 'Nu deze vier. Ik help je… als je me nodig hebt. Rustig aan. Dat kan ik goed.']],
    async kijk(a) {
      await a.zeg('slijm', 'blij', 'Soms lees je een woord dat je… niet kent. Kijk. Ik doe voor… wat ik dan doe.', { toon: tlK('Kun je me <mark>helpen</mark>? Ik <mark>snap de som niet</mark>. Wil jij hem <b>uitleggen</b>?') });
      await a.zeg('slijm', 'denk', 'Ik blijf niet hangen bij <b>uitleggen</b>. Ik kijk eerst… naar de <b>buren</b>. De woorden ernaast.', { toon: tlK('Kun je me <mark>helpen</mark>? Ik <mark>snap de som niet</mark>. Wil jij hem <b>uitleggen</b>?') });
      await a.zeg('slijm', 'denk', 'Iemand… snapt iets niet. En vraagt om hulp. Dus uitleggen is vast… iets waardoor je het wél snapt.', { toon: tlEm('🤔 → 💡', 'eerst niet, dan wel') });
      await a.zeg('slijm', 'idee', 'Ik test het. "Wil jij hem <b>zo vertellen dat ik het snap</b>?" Ja! Dat… past. Gevonden, zonder woordenboek.', { toon: woKaart(WOW.uitleggen) });
      await a.kies('slijm', 'denk', '"Ik ga mijn som nog een keer <b>controleren</b>, want ik weet niet of hij klopt." Wat verklapt de betekenis?', [['"of hij klopt"', true, ['slijm', 'hart', 'Precies. De buren… hebben het verklapt. Ze kunnen echt niks geheimhouden.']], ['"mijn som"', false, ['slijm', 'denk', 'Dat zegt waar het over gaat. Maar wat <b>doe</b> je ermee? Kijk achter het… woordje want.']], ['"nog een keer"', false, ['slijm', 'denk', 'Bijna. Maar je kunt ook nog een keer… niezen. Kijk verder in de zin.']]]);
    },
    start: 'Meks buik rommelt nog. Help je even mee? Ik pak de woorden, jij temt ze.', gek: [['Mek', 'De juf', 'Een kip'], 'wil', ['alle broodjes', 'twee neuzen', 'de wolken'], '<b>vergelijken</b> met', ['een schoen', 'de maan', 'een natte dweil'], '.'], gekna: ['HAHA! Dat ga ik vanmiddag écht doen.', 'Dat is de beste zin die ik ooit niet heb opgegeten!'],
    leguit: () => [
      { f: '<b>Schatten</b>, dat zijn gouden munten in een kist. Dus als de juf zegt "ga maar schatten", dan ga ik graven!', vis: tlEm('🏴‍☠️⛏️', 'Sok in de schooltuin'), kies: [['In de klas betekent het: ongeveer zeggen hoeveel het is.', true, 'Ongeveer! Dus geen kist? En ik heb al een kuil van ongeveer… twee meter. Hé, ik schatte!'], ['Ja, neem een grote schep mee.', false, 'Ik heb al drie wortels en een boze mol gevonden. Volgens mij klopt dit niet.'], ['Schatten is heel precies tellen.', false, 'Precies tellen? Dan heet het toch gewoon… tellen? Hmm.']] },
      { f: 'Als ik iets ga <b>uitleggen</b>, leg ik het buiten neer. Uit. Leggen. Ik weet het zeker.', vis: tlEm('🧦🌧️', 'uitgelegd in de regen'), kies: [['Uitleggen is zo vertellen dat een ander het snapt.', true, 'Dus wat jij nu bij mij doet! Je legt mij uit! En ik lig nog droog ook.'], ['Klopt, en dan regent het erop.', false, 'Mijn huiswerk ligt al drie dagen buiten. Niemand snapt het beter.'], ['Uitleggen is iets uitdoen.', false, 'Dan leg ik nu mijn… wacht, ik héb niks aan. Ik bén wat je aandoet!']] },
      { f: 'Voor in de Sokkenkrant, rubriek Slim.', zin: 'Ken je een woord niet? Kijk naar de [] eromheen. Test dan of jouw [] in de zin past.', stukjes: ['woorden', 'betekenis'], extra: ['muren', 'schoen'], ja: 'De buren verklappen het! Ik hang meteen een briefje bij mijn buurvrouw, de pantoffel.' }],
    async slot(a) { a.figuren(['mek', 'blij'], ['slijm', 'hart']); await a.zeg('mek', 'blij', 'Mijn buik is stil! Alle woorden slapen. Ik voel me ineens zo… slim.'); await a.zeg('slijm', 'blij', 'Mooi. Dan mag je nu de… <b>kaft</b> teruggeven.'); await a.zeg('mek', 'oeps', 'Eh. Die was het lekkerst.', { geluid: 'boer' }); } }),

  woH(1, { ico: '💛', titel: 'Zaps haar in de war', over: 'gevoelens', decor: 'keuken', prijs: 'gevoelslamp', prijsnaam: 'De gevoelslamp', maat: 'zap',
    async verhaal(a) {
      a.figuren(['zap', 'zweet'], ['blik', 'war']);
      await a.zeg('zap', 'zweet', 'Mijn haar doet raar. Het verandert van kleur als ik iets voel. Nu is het… <b>streepjes</b>?');
      await a.zeg('blik', 'zeker', 'Geel is blij, rood is boos. Dat weet iedereen. Meer gevoelens bestaan er niet. Dat scheelt.');
      await a.zeg('zap', 'denk', 'Echt wel! Ik voel iets van "bijna blij, maar ook bang, en mijn buik kriebelt". Hoe heet dat?', { toon: tlEm('😵‍💫', 'blij-bang-kriebel') });
      await a.zeg('koko', 'lach', 'Weet je wat ik zie? Blik kijkt al de hele dag naar de medaille van Mek. En hij is <b>groen</b>.', { toon: tlEm('🏅👀', 'heel lang kijken') });
      await a.zeg('blik', 'boos', 'Ik ben NIET groen! Dat is verf! En die medaille is stom! En ik wil er ook een!', { geluid: 'trom', schud: 1 });
      await a.zeg('koko', 'wijs', 'Zie je? Als je het goede woord weet, snapt iedereen je. Ook jijzelf. Kom, we zoeken ze op.');
    },
    speel: [['zap', 'Vier gevoelens. Draai ze om. Heb jij ze ook weleens?'], ['koko', 'Welk gevoel hoort waar? Hang ze op, dan krijgt Zap haar haar terug.'], ['zap', 'wow', 'Kijk! Mijn haar is <b>trots</b>! Ik wist niet eens dat dat een kleur was!'], ['koko', 'Nog vier. Let op: sommige lijken op elkaar. Denk aan het plaatje.']],
    async kijk(a) {
      await a.zeg('slijm', 'blij', 'Een gevoel zit… in je hele lijf. Dat helpt. Kijk maar mee.', { toon: tlK('Na de toets was Zap <b>opgelucht</b>.') });
      await a.zeg('slijm', 'denk', 'Opgelucht. Ik hoor… <b>lucht</b>. Wat doe je met lucht, als iets spannends voorbij is? Pfffff.', { toon: tlW('op-ge', 'lucht'), geluid: 'pfff' });
      await a.zeg('slijm', 'idee', 'Je blaast uit! Alle spanning gaat… eruit. Dus opgelucht is blij dat het voorbij is.', { toon: woKaart(WOW.opgelucht) });
      await a.zeg('slijm', 'wijs', 'Nu twee die lijken. <b>Jaloers</b>: een ander heeft iets, en jij wilt het. <b>Teleurgesteld</b>: jij hoopte op iets, en het kwam niet.', { toon: avRij(tlEm('😒', 'jaloers'), tlEm('😞', 'teleurgesteld')) });
      await a.kies('slijm', 'denk', 'Je hoopte op sneeuw. Het regent. Wat ben je?', [['teleurgesteld', true, ['slijm', 'hart', 'Ja. Je hoopte… en het kwam niet. Ik voel het tot in mijn huisje.']], ['jaloers', false, ['slijm', 'denk', 'Heeft een ander jouw sneeuw? Nee… Niemand heeft sneeuw. Dan is het de andere.']], ['opgelucht', false, ['mek', 'lach', 'Alleen als je een sneeuwpop bent met hoogtevrees!']]]);
    },
    start: 'Ik doe een gevoel voor, jij zegt hoe het heet. Let op mijn haar!', gek: [['De koning', 'Mijn tandenborstel', 'Een zebra'], 'was', ['<b>jaloers</b> op', '<b>trots</b> op', '<b>woedend</b> op'], ['een aardappel', 'zijn eigen teen', 'het weer van gisteren'], '.'], gekna: ['Arme tandenborstel. Of zebra. Ik was even afgeleid. HAHA!', 'Ik ken precies zo iemand! Zijn naam is Blik.'],
    leguit: () => [
      { f: 'Mijn broer kreeg een nieuwe la. Ik wil die la ook. Dus ik ben <b>opgelucht</b>!', vis: tlEm('🧦🗄️', 'de mooiste la van het huis'), kies: [['Je wilt wat een ander heeft. Dan ben je jaloers.', true, 'Jaloers! Dus dat was dat geprik. Ik dacht dat er een speld in mij zat.'], ['Klopt, dat heet opgelucht.', false, 'Maar er gaat helemaal geen pfff uit mij. Er gaat grrr uit mij.'], ['Je bent verlegen.', false, 'Verlegen? Ik sta te schreeuwen bij de kast! Nee, dat is het niet.']] },
      { f: 'Ik ben <b>woedend</b>. Mijn soep is een heel klein beetje te koud.', vis: tlEm('🥣', 'bijna warm'), kies: [['Woedend is héél erg boos. Dit is maar een beetje jammer.', true, 'O. Dus ik hoef de tafel niet om te gooien. Dat had ik eerder moeten weten.'], ['Groot gelijk. Gooi maar.', false, 'De soep hangt nu aan de lamp. Nu ben ik écht woedend. Op mezelf.'], ['Woedend betekent een beetje moe.', false, 'Moe? Ik heb net veertig jaar in een la gelegen. Ik ben klaarwakker!']] },
      { f: 'Voor mijn dagboek. Het ligt onder het bed, bij mijn oom.', zin: 'Iets engs is voorbij: ik ben [] . Iets leuks gaat niet door: ik ben [] .', stukjes: ['opgelucht', 'teleurgesteld'], extra: ['trots', 'jaloers'], ja: 'Pfff en oooh. Twee geluiden, twee woorden. Wat ben ik toch gevoelig. Vooral bij mijn hiel.' }],
    async slot(a) { a.figuren(['zap', 'trots'], ['blik', 'sip']); await a.zeg('zap', 'trots', 'Mijn haar is weer normaal. Zo blauw als wat. Of oranje. Ik kies nog.'); await a.zeg('blik', 'sip', 'Goed dan. Ik was <b>jaloers</b>. Zo. Dat voelt… best <b>opgelucht</b>.'); await a.zeg('mek', 'hart', 'Hier Blik. Jij mag mijn medaille een dag lenen. Hij is van chocola. Hij wás van chocola.', { geluid: 'hap' }); } }),

  woH(2, { ico: '🌿', titel: 'De geit die Mek achtervolgt', over: 'natuur en weer', decor: 'bos', prijs: 'schaduwgeit', prijsnaam: 'Mek en zijn schaduw', maat: 'zap',
    async verhaal(a) {
      a.figuren(['mek', 'schrik'], ['zap', 'blij']);
      await a.zeg('mek', 'schrik', 'HELP! Er loopt een <b>zwarte geit</b> achter mij aan! Al de hele ochtend!', { schud: 1 });
      await a.zeg('zap', 'denk', 'Een zwarte geit? Waar dan? Ik zie alleen jou.');
      await a.zeg('mek', 'zweet', 'Achter mij! Ik ren, hij rent! Ik spring, hij springt! Ik stop voor een koekje, en hij stopt OOK voor een koekje!', { toon: tlEm('🐐🐐', 'precies even snel') });
      await a.zeg('blik', 'zeker', 'Ik zal hem verslaan. En garde, zwarte geit! …Hij zegt niks. En hij heeft een <b>zwarte ridder</b> bij zich!', { geluid: 'trom' });
      await a.zeg('zap', 'lach', 'Jongens. De zon staat achter jullie. Dat is jullie <b>schaduw</b>.');
      await a.zeg('mek', 'war', 'Mijn… scha-wat? Is dat gevaarlijk? Bijt het?');
      await a.zeg('zap', 'idee', 'Jullie moeten nodig wat buitenwoorden leren. Voordat je bang wordt van een boom.');
    },
    speel: [['zap', 'Vier woorden van buiten. Tik ze om. Voorzichtig, Mek kijkt mee.'], ['zap', 'Welk woord hoort bij welke betekenis? Sleep maar.'], ['mek', 'hart', 'Mijn schaduw is lief. Ik noem hem Kem. Hij houdt óók van koekjes.'], ['zap', 'Nog vier. Dan kun je praten als een boswachter.']],
    async kijk(a) {
      await a.zeg('slijm', 'blij', 'Een woord onthoud je het best… met een <b>plaatje in je hoofd</b>. Ik doe het voor.', { toon: tlK('De <b>oogst</b> was binnen.') });
      await a.zeg('slijm', 'denk', 'Oogst. Ik doe mijn ogen dicht. Alle zes de… nee, twee. Ik zie een veld. Maïs. Alles is… rijp.', { toon: tlEm('🌽🌽🌽', 'op het land') });
      await a.zeg('slijm', 'denk', 'Nu gebeurt er iets. De boer haalt alles van het land. Hup, in kisten. Díe volle kisten… dat is de oogst.', { toon: avRij(tlEm('🌽', 'rijp'), tlEm('🧺', 'geplukt')) });
      await a.zeg('slijm', 'idee', 'En nu iets geks erbij. Dan plakt het. De boer slaapt… in een pompoen. Zo vergeet je het nooit meer.', { toon: tlK(woZ(WOW.oogst.z, WOW.oogst)) });
      await a.kies('slijm', 'denk', 'Welk plaatje past bij <b>prooi</b>?', [['Een muis die wegrent voor een uil', true, ['slijm', 'hart', 'Ja. De uil heeft trek, en de muis is… de prooi. Ren, muis. Ik kan het je niet voordoen.']], ['Een uil die wegrent voor een muis', false, ['slijm', 'denk', 'Grappig. Maar wie wordt er opgegeten? Dát dier is de prooi.']], ['Een muis die een dutje doet', false, ['mek', 'lach', 'Dat is een muis met vakantie. Niemand jaagt op hem.']]]);
    },
    start: 'We lopen een rondje door het bos. Ik wijs, jij zegt het woord.', gek: [['Een kwal', 'Mijn oma', 'De boswachter'], 'kan', ['drie weken', 'een kwartier', 'honderd jaar'], '<b>overleven</b> op', ['appelmoes', 'oude sokken', 'regenwormen met mosterd'], '.'], gekna: ['Regenworm of appelmoes, ik doe mee!', 'Dat is knap. Ik haal het nooit zonder koek.'],
    leguit: () => [
      { f: '<b>Zeldzaam</b> is als iets heel vies is. Mijn broer is héél zeldzaam.', vis: tlEm('🧦💨', 'de zeldzame broer'), kies: [['Zeldzaam betekent: er zijn er maar heel weinig van.', true, 'Weinig? Er is er maar één van hem! Dus hij is tóch zeldzaam. En ook vies.'], ['Klopt, dat ruik je.', false, 'Ik zei tegen de juf: "Wat een zeldzaam bord." Ze keek heel blij. Dat was niet de bedoeling.'], ['Zeldzaam betekent: er zijn er heel veel van.', false, 'Zoals zand? Zand is toch niet bijzonder? Hmm, nee.']] },
      { f: 'De leeuw is de <b>prooi</b>, want hij is de baas. Prooi, dat klinkt naar "pracht" en "mooi"!', vis: avRij(tlEm('🦁', 'heeft trek'), tlEm('🦓', 'rent weg')), kies: [['Nee, de prooi wordt juist opgegeten. Dat is de zebra.', true, 'Oei. Ik zei gisteren tegen mijn opa: jij bent mijn prooi. Daarom at hij binnen!'], ['Ja, de baas is de prooi.', false, 'Dan wil ik ook prooi zijn! Waarom kijkt die leeuw nu zo naar mij?'], ['Ze zijn allebei de prooi.', false, 'Dan eten ze elkaar op en is er niemand over. Dat is wel héél netjes opgeruimd.']] },
      { f: 'Nog eentje, voor op een bordje in het bos.', zin: 'Het is heet, dus ik zit in de [] . Het gras is nog [] van de regen.', stukjes: ['schaduw', 'vochtig'], extra: ['oogst', 'zeldzaam'], ja: 'Schaduw boven, vochtig onder. Nu heb ik een natte hiel. Maar wel een slimme!' }],
    async slot(a) { a.figuren(['mek', 'blij'], ['zap', 'lach']); await a.zeg('mek', 'blij', 'Dag Kem! Tot morgen!'); await a.zeg('zap', 'lach', 'Eh, Mek? De zon gaat onder. Dan is je schaduw weg.'); await a.zeg('mek', 'sip', 'Hij gaat gewoon slapen. Welterusten, Kem. Ik heb een koekje voor je neergelegd. …En nu is dat op.', { geluid: 'hap' }); } }),

  woH(3, { ico: '⏳', titel: 'De tijdmachine van karton', over: 'vroeger en later', decor: 'toren', prijs: 'tijdmand', prijsnaam: 'De tijdmachine', maat: 'knal',
    async verhaal(a) {
      a.figuren(['knal', 'feral'], ['sok', 'zeker']);
      await a.zeg('knal', 'feral', 'Kijk! Een <b>TIJDMACHINE!</b> Van een wasmand, een wekker en plakband! KNAL!', { toon: tlEm('🧺⏰', 'gegarandeerd bijna veilig'), geluid: 'tover' });
      await a.zeg('sok', 'zeker', 'Ik stap in. Ik ga naar het <b>verleden</b>. Dat is de tijd die nog moet komen. Ik weet het zeker.');
      await a.zeg('knal', 'schrik', 'Nee! Dat is precies andersom! Niet op die knop dr…', { geluid: 'boing', schud: 1 });
      await a.zeg('sok', 'war', 'Waar ben ik? Er is geen lamp. Er is een kaars. En een ridder. Een échte. Hij vraagt of ik een <b>theemuts</b> ben!', { toon: tlEm('🏰🕯️', 'lang, lang geleden') });
      await a.zeg('knal', 'zweet', 'Hij zit honderden jaren terug! Harrie is van schrik helemaal <b>ouderwets</b> gaan krullen!');
      await a.zeg('zap', 'idee', 'We halen hem terug. Maar dan moeten we wel de goede tijdwoorden op de knoppen zetten. Help je mee?');
    },
    speel: [['knal', 'Vier woorden voor op de knoppen. Draai ze om. Niks aanraken dat piept!'], ['knal', 'Welk woord hoort bij welke knop? KNAL ze op hun plek!'], ['sok', 'blij', 'Hallo? Ik sta nu bij een dinosaurus. Hij is erg aardig. Hij likt mij.'], ['knal', 'Snel, nog vier. Voordat hij hem doorslikt!']],
    async kijk(a) {
      await a.zeg('slijm', 'blij', 'Woorden komen vaak… in tweeën. Ken je de een, dan heb je de ander… <b>gratis</b>.', { toon: tlK('In het <b>verleden</b> had niemand een telefoon.') });
      await a.zeg('slijm', 'denk', 'Het verleden. Dat is… voorbij. Alles achter mij. Ook mijn slijmspoor.', { toon: tlRij(tlW('verleden', '', '⏪')) });
      await a.zeg('slijm', 'denk', 'Wat is dan precies <b>andersom</b>? Wat nog moet komen. Vóór mij. De toe-<b>komst</b>. Het komt… naar je toe.', { toon: tlRij(tlW('verleden', '', '⏪'), tlW('toekomst', '', '⏩')) });
      await a.zeg('slijm', 'idee', 'Zo doe ik het ook met… ouderwets. Andersom is <b>modern</b>. Twee woorden, één keer leren. Lekker… snel klaar.', { toon: tlRij(tlW('ouderwets', '', '☎️'), tlW('modern', '', '📱')) });
      await a.kies('slijm', 'denk', 'Oma <b>bewaart</b> al haar knopen. Wat doet ze dus níét?', [['ze weggooien', true, ['slijm', 'hart', 'Precies andersom. Twee woorden… in één keer. Dat is nou snel, voor een slak.']], ['ze houden', false, ['slijm', 'denk', 'Houden is juist… hetzelfde als bewaren. We zoeken de andere kant op.']], ['ze tellen', false, ['slijm', 'denk', 'Dat mag ze gerust doen. Maar het is niet… het omgekeerde.']]]);
    },
    start: 'De knoppen branden! Zeg jij de woorden, dan draai ik aan de wekker!', gek: ['In de <b>toekomst</b> hebben alle', ['juffen', 'koeien', 'broodjes'], ['wieltjes', 'een snor', 'een eigen raket'], 'en eten we', ['paarse soep', 'alleen toetjes', 'gebakken wolken'], '.'], gekna: ['Mag ik daar NU al naartoe?!', 'Die toekomst bestel ik. Twee keer.'],
    leguit: () => [
      { f: 'Ik ga <b>in het verleden</b> op zwemles. Volgende week al!', vis: tlEm('🏊📅', 'volgende week'), kies: [['Volgende week moet nog komen. Dat is de toekomst.', true, 'De toekomst! Dus ik heb ook nog tijd om te oefenen. Ik word altijd zo zwaar in het water.'], ['Veel plezier in het verleden!', false, 'Ik stond bij het zwembad en er zat een Romein in. Ik denk dat er iets niet klopt.'], ['Volgende week is een eeuw.', false, 'Honderd jaar wachten op zwemles? Dan ben ik een schimmel.']] },
      { f: 'Ik heb al een <b>eeuw</b> niet gegeten. Sinds vanmorgen!', vis: tlEm('🕗', 'sinds vanmorgen'), kies: [['Een eeuw is honderd jaar. Vanmorgen is een paar uur geleden.', true, 'Honderd?! Dan had ik nu wel heel dunne knieën gehad. Als ik knieën had.'], ['Dan heb je vast trek.', false, 'Nou! Maar honderd jaar… de juf keek zo raar. Is het wel zo lang?'], ['Een eeuw is tien minuten.', false, 'Dan is de pauze anderhalve eeuw? Nee. Dat zou ik gemerkt hebben.']] },
      { f: 'Voor mijn boek "Sok reist door de tijd", deel één.', zin: 'De [] is al voorbij? Nee! Dat is het [] . Zo. Nu zit het goed.', stukjes: ['toekomst', 'verleden'], extra: ['eeuw', 'uitvinding'], ja: 'Toekomst komt nog, verleden is geweest. En ik ben er ook geweest. Bijna, bij die dinosaurus.' }],
    async slot(a) { a.figuren(['sok', 'trots'], ['knal', 'blij']); await a.zeg('sok', 'trots', 'Ik ben terug! En ik ben nu <b>beroemd</b>. In het jaar 1350 staat er een standbeeld van mij.'); await a.zeg('knal', 'wow', 'Een standbeeld? Van een sok?'); await a.zeg('sok', 'zeker', 'Ze dachten dat ik een koning was. Een heel zachte koning. Ik weet het zeker.'); } }),

  woH(4, { ico: '🛒', titel: 'Blik wordt korter gemaakt', over: 'winkels en op stap', decor: 'markt', prijs: 'kortingsblik', prijsnaam: 'Blik in de uitverkoop', maat: 'knip',
    async verhaal(a) {
      a.figuren(['blik', 'schrik'], ['knip', 'blij']);
      await a.zeg('blik', 'schrik', 'STOP! Ga die winkel niet in! Lees dat bord! <b>"VANDAAG KORTING!"</b> Ze maken je daar KORTER!', { schud: 1, toon: tlK('🏷️ VANDAAG <b>KORTING</b>!') });
      await a.zeg('knip', 'war', 'Welkom in mijn winkel, klik klik. Kom binnen. Jij krijgt vijftig procent.');
      await a.zeg('blik', 'schrik', 'VIJFTIG PROCENT! De HELFT! Dan ben ik nog maar een… een BLIKJE! Blijf weg met die scharen!', { geluid: 'trom' });
      await a.zeg('knip', 'denk', 'Maar meneer. Ik wil u helemaal niet knippen. Ik wil u een hoed verkopen.');
      await a.zeg('mek', 'blij', 'Ik was te laat, want ik nam een <b>omweg</b>. Langs de bakker. En langs de andere bakker.');
      await a.zeg('zap', 'lach', 'Blik, korting is iets heel <b>fijns</b>. Jij kent gewoon de winkelwoorden niet. Kom, dan leren we ze. Knip legt zijn scharen neer.');
      await a.zeg('knip', 'sip', 'Dat gaat niet. Het zijn mijn <b>handen</b>.');
    },
    speel: [['knip', 'Vier kaartjes uit mijn etalage. Omdraaien mag. Betalen hoeft niet, klik klik.'], ['knip', 'Hang de prijskaartjes… pardon, de woorden bij de goede betekenis.'], ['blik', 'blij', 'Dus met korting houd ik geld óver? En mijn benen? Dit is de mooiste dag van mijn leven!'], ['knip', 'Nog vier, dan is de winkel compleet.']],
    async kijk(a) {
      await a.zeg('slijm', 'blij', 'Lange woorden zijn vaak… twee korte, die hand in hand lopen. Kijk.', { toon: tlW('omweg') });
      await a.zeg('slijm', 'denk', 'Ik hak. <b>Om</b>… en <b>weg</b>. Een weg die ergens om… heen gaat. Dus: langer dan nodig.', { toon: tlHak('om', 'weg'), geluid: 'snij' });
      await a.zeg('slijm', 'denk', 'Nog een. <b>In</b>… en <b>woner</b>. Iemand die ergens in… woont. Een inwoner. Ik ben inwoner… van mijn eigen huisje.', { toon: tlHak('in', 'woner'), geluid: 'snij' });
      await a.zeg('slijm', 'wijs', 'Pas op. Soms houdt hakken je… voor de gek. <b>Korting</b> is niet "korter maken". Dus test het altijd… in de zin.', { toon: tlK('Met <b>korting</b> kost de hoed 8 euro in plaats van 10.') });
      await a.kies('slijm', 'denk', 'Hak zelf: wat betekent <b>voorrang</b>?', [['Jij mag vóór de ander gaan', true, ['slijm', 'hart', 'Ja. Voor-rang. Jij staat… vooraan. Ik heb het nog nooit gehad, maar het lijkt me heerlijk.']], ['Iets dat vooraan op een auto zit', false, ['slijm', 'denk', 'Dat is de voorruit. Klinkt… bijna hetzelfde. Denk aan de rij: wie mag er eerst?']], ['Een ring voor je voorhoofd', false, ['blik', 'wow', 'Die wil ik! Bestaan die? O. Nee. Jammer.']]]);
    },
    start: 'Klik klik! Klant is koning. Help jij even achter de toonbank?', gek: ['Vandaag kun je', ['een zeurende zus', 'een halve olifant', 'je linkeroor'], '<b>ruilen</b> voor', ['drie knikkers', 'een pratende kaas', 'een berg slagroom'], 'met extra', ['<b>korting</b>', 'saus', 'glitters'], '.'], gekna: ['Waar is die winkel? WAAR?!', 'Verkocht! Wacht, wat heb ik nou verkocht?'],
    leguit: () => [
      { f: 'Ik neem altijd een <b>omweg</b>. Dan ben ik er sneller!', vis: tlEm('🐌🚧', 'de weg van Sok'), kies: [['Een omweg is juist langer. Je bent er later.', true, 'DUS DAAROM! Ik ben al sinds dinsdag onderweg naar de brievenbus.'], ['Slim, een omweg is korter.', false, 'Ik ging een brood halen via België. Het brood was oud toen ik thuiskwam.'], ['Een omweg is een weg die nat is.', false, 'Nat? Dan vraag ik wel een droge. Maar waarom duurt het dan zo lang?']] },
      { f: 'Ik heb een taart van 10 euro gekocht met <b>korting</b>. Ik betaalde 15. Wat een geluk!', vis: tlEm('🎂', 'eerst 10, toen 15'), kies: [['Met korting betaal je juist minder dan 10 euro.', true, 'Minder?! Ik wil mijn vijf euro terug! En een beetje taart!'], ['Goed gedaan, je hebt geboft.', false, 'De bakker lachte ook al zo vriendelijk. Te vriendelijk.'], ['Met korting betaal je precies 10 euro.', false, 'Precies de gewone prijs? Waar is het feestje dan? Er hing een slinger bij het bord!']] },
      { f: 'Een briefje voor op de deur van de winkel.', zin: 'Loop [] met de glazen. En maak geen [] langs de bakker.', stukjes: ['voorzichtig', 'omweg'], extra: ['korting', 'inwoner'], ja: 'Voorzichtig en zonder omweg. Dit briefje is voor Mek, hè? Ik zeg niks.' }],
    async slot(a) { a.figuren(['blik', 'cool'], ['knip', 'trots']); await a.zeg('blik', 'cool', 'Ik heb de hoed gekocht. Met korting. En ik ben nog precies even lang!'); await a.zeg('knip', 'trots', 'Alstublieft. Uw nieuwe… eh. Meneer, waarom hangt er een rood kaartje aan ú?'); await a.zeg('mek', 'feral', 'BLIK IS IN DE AANBIEDING! IK NEEM ER TWEE!', { geluid: 'feest' }); } }),

  woH(5, { ico: '🗝️', titel: 'De stem in de bieb', over: 'geheimen en verhalen', decor: 'nacht', prijs: 'toverbieb', prijsnaam: 'De fluisterkast', maat: 'sok',
    async verhaal(a) {
      a.figuren(['sok', 'zeker'], ['zap', 'denk']);
      await a.zeg('sok', 'zeker', 'Sst. Ik ben nu <b>Speurder Sok</b>. Het is nacht. We zijn in de bieb. En er <b>fluistert</b> iemand.', { toon: tlEm('📚🌙', 'psst… psst…') });
      await a.zeg('zap', 'denk', 'Ik hoor het ook. "Pssst… psst…" Het komt uit de kast. Maar er is niemand!');
      await a.zeg('blik', 'zeker', 'Ik zal er ongemerkt naartoe <b>sluipen</b>.', { toon: '' });
      await a.zeg('mek', 'schrik', 'Dat was… de hardste stilte die ik ooit gehoord heb.', { geluid: 'donder', schud: 1, toon: tlEm('💥🥄🥄🥄', 'KLETTER BONK RINKEL') });
      await a.zeg('sok', 'denk', 'Is het een spook? Een <b>schurk</b>? Een heel klein mannetje met een heel groot <b>geheim</b>?');
      await a.zeg('zap', 'idee', 'Een speurder heeft goede woorden nodig. Anders kun je niks opschrijven. Zoek jij ze op?');
    },
    speel: [['sok', 'Vier woorden voor in mijn speurboekje. Draai ze om. Zachtjes.'], ['sok', 'Hang ze bij de goede betekenis. Ik houd de zaklamp vast. Met mijn teen.'], ['zap', 'schrik', 'Sst! Het fluistert weer! "Psst… ik wil… eruit…"'], ['sok', 'Snel, de laatste vier. We zijn er bijna. Ik weet het zeker.']],
    async kijk(a) {
      await a.zeg('slijm', 'blij', 'Ik was ook… in de bieb. Al sinds vorige week. Kijk, een moeilijk woord: <b>onzichtbaar</b>.', { toon: tlW('onzichtbaar') });
      await a.zeg('slijm', 'denk', 'Ik haal het uit elkaar. <b>Zicht</b>, dat is… zien. Achteraan staat <b>baar</b>: dat het kan. Zichtbaar: je kunt het zien.', { toon: tlRij(tlW('zicht', 'baar')) });
      await a.zeg('slijm', 'denk', 'En vooraan staat <b>on</b>. Dat betekent… niet. On-zicht-baar: je kunt het níét zien.', { toon: tlRij(tlW('on', 'zicht', '', 'baar')) });
      await a.zeg('slijm', 'idee', 'Met die drie stukjes kun je… honderd woorden kraken. <b>Onbreekbaar</b>. <b>Ondrinkbaar</b>. <b>Oneetbaar</b>.', { toon: tlRij(tlW('on', 'breek', '', 'baar'), tlW('on', 'eet', '', 'baar')) });
      await a.kies('slijm', 'denk', 'Wat is dan <b>onbetaalbaar</b>?', [['Je kunt het niet betalen, zo duur is het', true, ['mek', 'feral', 'Zoals een berg van honderd pastechi\'s! Ik heb het uitgerekend.']], ['Het is gratis', false, ['slijm', 'denk', 'On… is niet. Betaal… baar is te betalen. Dus: niet te betalen. Is dat goedkoop?']], ['Je hebt het al betaald', false, ['slijm', 'denk', 'Kijk naar de stukjes. On betekent… niet.']]]);
    },
    start: 'Speurder Sok stelt de vragen. Jij geeft de antwoorden. Zo hoort dat bij slimme speurders.', gek: ['Midden in de nacht hoorde ik', ['een taart', 'mijn schooltas', 'de koelkast'], ['zachtjes', 'heel boos', 'met een hoge stem'], '<b>fluisteren</b> over', ['mijn sokken', 'het grote <b>geheim</b>', 'zijn vakantie'], '.'], gekna: ['Brrr! Nu durf ik niet meer naar de koelkast! Ik ga toch even kijken.', 'Dat boek wil ik lezen! En daarna niet opeten. Beloofd. Half beloofd.'],
    leguit: () => [
      { f: 'Ik ben <b>onzichtbaar</b>. Kijk, ik heb mijn ogen dicht!', vis: tlEm('🧦🙈', 'zie je wel, ik zie niks'), kies: [['Ik zie je gewoon. Onzichtbaar is dat ánderen je niet kunnen zien.', true, 'Dus dáárom vond mijn moeder mij altijd bij verstoppertje! In het midden van de kamer!'], ['Waar ben je? Ik zie je niet!', false, 'Hihi. Ik sta hier! Wacht, waarom kijk je mij dan recht aan?'], ['Onzichtbaar betekent dat je slaapt.', false, 'Maar ik praat. Of praat ik in mijn slaap? Nu ben ik in de war.']] },
      { f: 'Mek heeft de taart opgegeten. Ik kan het <b>bewijzen</b>, want ik vind hem verdacht kijken!', vis: tlEm('🐐👀', 'verdacht'), kies: [['Dat is geen bewijs. Je moet iets laten zien, zoals slagroom op zijn sik.', true, 'Iets láten zien! Mek, kom eens hier met die sik. AHA. SLAGROOM. ZAAK GESLOTEN.'], ['Ja, verdacht kijken is genoeg.', false, 'Dan is de goudvis ook schuldig. Die kijkt ook zo. En de klok.'], ['Bewijzen is iemand aanwijzen.', false, 'Ik wees naar Mek. Ik wees ook naar de deur. Nu is de deur boos.']] },
      { f: 'De laatste bladzijde van mijn speurboekje.', zin: 'Een speurder is [] : hij wil alles weten. Daarna laat hij zien dat het waar is. Hij kan het [] .', stukjes: ['nieuwsgierig', 'bewijzen'], extra: ['onzichtbaar', 'verdwijnen'], ja: 'Nieuwsgierig ben ik al. Bewijzen kan ik nu ook. Ik weet het zeker. En deze keer klopt het!' }],
    async slot(a) { a.figuren(['sok', 'cool'], ['mek', 'oeps']); await a.zeg('sok', 'cool', 'Ik doe nu de kast open. Drie… twee… een…', { geluid: 'trom' }); await a.zeg('gum', 'sip', 'Eindelijk. Ik wilde een boek uitgummen en toen viel de deur dicht. Het was zo dónker.', { toon: tlEm('🚪', 'psst… ik wil eruit…') }); await a.zeg('zap', 'lach', 'De schurk zat vast! En hij heeft de hele nacht zitten… lezen?'); await a.zeg('gum', 'boos', 'NIET WAAR. …Mag ik deel twee lenen?'); } }),
];
avontuur('taal/woorden', { titel: 'Het levende woordenboek', ico: '📚', gids: 'slijm', intro: 'Mek heeft het woordenboek opgegeten. Nu boert hij moeilijke woorden. Help jij ze temmen?', h: WOHS });

/* ---------- 6. prijzen voor de wereld ---------- */
wding('hapboek', k => `<path d="M14 34q18-8 36 2 18-10 36-2v52q-18-8-36 2-18-10-36-2z" fill="${k('#6C4CF0')}"/><path d="M20 32q15-6 30 4v46q-15-9-30-4zM50 36q15-10 30-4v46q-15-5-30 4z" fill="${k('#FFFDF4')}"/><path d="M80 30v16q-6-1-7 5-7-2-9 4-6-4-5-10-5-4 0-9 8-7 21-6z" fill="${k('#BFE7F5')}"/><path d="M27 46h15M27 54h15M27 62h11M57 66h15" stroke="${k('#B9A9F5')}" stroke-width="3" stroke-linecap="round"/>`);
wding('gevoelslamp', k => `<path d="M50 94V66" stroke="${k('#7A4A2A')}" stroke-width="7" stroke-linecap="round"/><ellipse cx="50" cy="92" rx="18" ry="5" fill="${k('#7A4A2A')}"/><path d="M50 68Q14 44 26 24q12-12 24 4 12-16 24-4 12 20-24 44z" fill="${k('#FF6F91')}"/><path d="M50 60Q24 42 32 30q9-7 18 6z" fill="${k('#FFC93C')}"/><circle cx="42" cy="42" r="2.6" fill="${k('#2B2257')}"/><circle cx="58" cy="42" r="2.6" fill="${k('#2B2257')}"/><path d="M44 50q6 5 12 0" stroke="${k('#2B2257')}" stroke-width="2.6" fill="none" stroke-linecap="round"/>`);
wding('schaduwgeit', k => `<path d="M46 92L88 78l8 4-34 12z" fill="${k('#4A4470')}" opacity=".55"/><path d="M22 66q0-14 16-14h14q12 0 12 14v10H22z" fill="${k('#FFF3DC')}"/><path d="M27 74v18M37 74v18M50 74v18M60 74v18" stroke="${k('#B98A5A')}" stroke-width="6" stroke-linecap="round"/><circle cx="66" cy="44" r="14" fill="${k('#FFF3DC')}"/><path d="M58 34q-8-12 2-16 0 8 6 13M72 32q2-12 11-10-5 5-4 13" fill="${k('#F2A93B')}"/><circle cx="70" cy="42" r="2.6" fill="${k('#2B2257')}"/><path d="M68 56l3 8 4-8z" fill="${k('#C98A4A')}"/><path d="M22 60q-9-1-7-9" stroke="${k('#C98A4A')}" stroke-width="5" stroke-linecap="round" fill="none"/>`);
wding('tijdmand', k => `<path d="M18 54h64l-8 40H26z" fill="${k('#D9A56B')}"/><path d="M22 66h56M24 78h52M36 54l4 40M50 54v40M64 54l-4 40" stroke="${k('#A9713F')}" stroke-width="3"/><rect x="14" y="48" width="72" height="9" rx="4" fill="${k('#A9713F')}"/><circle cx="50" cy="30" r="17" fill="${k('#FF6F91')}"/><circle cx="50" cy="30" r="12" fill="${k('#FFFDF4')}"/><path d="M50 22v8l6 4" stroke="${k('#2B2257')}" stroke-width="3" fill="none" stroke-linecap="round"/><path d="M36 16l-6-6M64 16l6-6" stroke="${k('#FFC93C')}" stroke-width="7" stroke-linecap="round"/>`);
wding('kortingsblik', k => `<rect x="28" y="36" width="44" height="56" rx="8" fill="${k('#B9C6D6')}"/><rect x="28" y="50" width="44" height="26" fill="${k('#E2574C')}"/><ellipse cx="50" cy="36" rx="22" ry="7" fill="${k('#DDE6EF')}"/><path d="M50 32q-6-18 10-20 2 12-10 20z" fill="${k('#E2574C')}"/><circle cx="42" cy="58" r="3" fill="${k('#2B2257')}"/><circle cx="58" cy="58" r="3" fill="${k('#2B2257')}"/><path d="M45 67h10" stroke="${k('#fff')}" stroke-width="3" stroke-linecap="round"/><path d="M70 60l16 6v18l-14 6-6-14z" fill="${k('#FFC93C')}"/><circle cx="73" cy="70" r="2.5" fill="${k('#8A5A00')}"/><path d="M77 82l6-9" stroke="${k('#8A5A00')}" stroke-width="3" stroke-linecap="round"/>`);
wding('toverbieb', k => `<path d="M20 94V24q30-22 60 0v70z" fill="${k('#7A4A2A')}"/><path d="M27 88V32q23-15 46 0v56z" fill="${k('#3B2417')}"/><path d="M27 58h46M27 88h46" stroke="${k('#A9713F')}" stroke-width="5"/><path d="M33 56V36M41 56V34M66 56V38M34 85V66M58 85V64M67 85V68" stroke="${k('#6C4CF0')}" stroke-width="6"/><path d="M49 56V40M42 85V68M50 85V65" stroke="${k('#FF8FB8')}" stroke-width="6"/><circle cx="55" cy="47" r="2.6" fill="${k('#FFE58A')}"/><circle cx="62" cy="47" r="2.6" fill="${k('#FFE58A')}"/><path d="M78 20q8-8 14 0-6 8-14 0z" fill="${k('#BFE7F5')}"/>`);
