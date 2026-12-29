# Tekoppsligan · Smillas skärgårdscup

## Premium Labs LXVII–LXXIV · Det stora äventyret

Öppna boken längst upp till höger i skåpet för att bläddra mellan vänner, väder, bakverk, gemensamma prestationer och målfoton. Upptäckter sparas på enheten efter målgång. De nya banprofilerna har egna tidsrekord. Gamla medaljer, foton och lagrade tider lämnas kvar.

Varje bana har egna höjdpunkter och elva lekplatser med marshmallows, kex, gelé, kanel och grädde. Följ den turkosa strömmen genom förgreningarna i äventyrsläget. I Valens afton går vissa vägar nedåt. Kompisar som byggt en gemensam turbo och surfar ihop efter halva loppet kan öppna ytterligare en passage. Dimma, regn, sol, eldflugor och stjärnte växlar mellan starter.

Surf ger guldskum vid två sekunder, glitter vid fyra, musik vid sex, regnbåge vid åtta och superturbo vid tio. Korta avbrott på högst 0,32 s fryser räknaren. Därefter minskar den med två sekunder per sekund utanför strömmen.

Tre extra val visas på kartan när ni är två. De ger inga tidsrekord.

- Bärjakten. Ta flest jordgubbar. Bär räknas för varje kopp för sig.
- Ballongbus. Börja med tre ballonger. Håll blixten med tre sockerbitar för att skjuta. Tryck på sladd strax före träffen för att skydda dig. Flest hela ballonger vid mål vinner.
- Äggspressen. Håll ihop utan att skrapa mot botten eller taket. Röd varning visar risk för sprickor. Tre skador spräcker ägget. Ni får köra klart även om det går sönder.

### Försök och verifiering

Starta en server för game. Kör `python tests/routes.py http://localhost:8123/` med Chromium och `python tests/minute.py http://localhost:8123/` med WebKit. Det första försöket flyttar målet i testsidan för att mäta sträcka på 3 600 simuleringssteg. Varje rad innehåller bästa sträcka med sladd och turbo, bästa sträcka med bara höjdstyrning, längsta surf samt flest alternativa vägar. Banordningen är Molnsundet, Skedviken, Valens afton, först med äventyrshinder och sedan utan.

| Bästa sträcka med enbart höjdstyrning, äventyr | Molnsundet | Skedviken | Valens afton |
| --- | ---: | ---: | ---: |
| Föregående version | 22 300 | 25 851 | 25 253 |
| Ny profil, direkt avbrott | 24 720 | 26 116 | 25 697 |
| Ny profil, kort frist | 24 708 | 27 454 | 26 326 |
| Brant profil, kort frist | 24 642 | 27 301 | 26 364 |

Den valda profilen blandar 58 procent handritad höjdkurva med grundvågen. Kort frist gjorde superturbon nåbar i alla sex kombinationerna med testade strategier. Den brantare profilen gav ingen konsekvent förbättring. Målen placerades efter snabbaste uppmätta körning vid 60 sekunder. Ett separat test med riktiga mållinjer kontrollerar 90 körningar. Det är ingen garanterad undre tidsgräns. Simuleringarna mäter inte hur barn upplever spelet.
## Premium Labs LIX–LXVI · En levande sagovärld

Himlen speglas i teet. Mjölkstrimmor, krusningar, blommor och strandens åskådare reagerar på färden. Spana efter tekannan i Molnsundet, den stora sockerskeden i Skedviken och valens stjärnfontän i Valens afton. Scenerna följer befintliga backar och hopp. De ändrar inte kollisioner, styrning eller banlängder. Små överraskningar växlar mellan loppen.

Musikreglaget styr också korta syntetiserade instrumentfraser. Gemensam surf ger ett extra stämspel. På tekalaset kan ni trycka på fikabrödet, figurerna och hjärtat för att skåla. Resultat och revansch finns direkt.

### Jämförelse

Kör `python tests/story.py http://localhost:8123` med Playwright mot en server för game. Samma styrpolicy per bana, 1024 × 768 och 110 mätbilder runt de tre scenerna. Detaljnivå 2 ger dubbelt så många strimmor och partiklar i sockermolnet och stjärnfontänen samt kraftigare kamerarörelse. Tid för att rita och läsa tillbaka en pixel i Chromium, median i ms.

| Version | Första prov | Efter optimering, två prov |
| --- | ---: | ---: |
| Före ändringen | 12,70 | – |
| Nivå 1 (vald) | 15,15 | 14,05 och 14,10 |
| Nivå 2 | 15,80 | 15,10 och 14,30 |

En mindre speglingstextur och bredare segment sänkte medianen. Nivå 1 gav lugnare kamerarörelser och lägst median. De långsammaste bilderna varierade mer, så detta ger ingen garanti om bildfrekvens på en surfplatta. Styrpolicyn gav samma tider i alla prov (88,945 / 75,933 / 77,109 s). Den söker inte optimala varvtider.

## Premium Labs LIII–LVIII · Syskonkampen

Tryck på plus i skåpet. Välj ett av tre lägen längst ned till vänster på kartan. Vid start och revansch trycker båda på varsin hand (W och uppåtpil med tangentbord). Håll på din halva för att stiga även när kameran visar ett gemensamt landskap. Varje finger hör till den kontroll där det först landade.

- **Kamp**. Tryck kort på blixten för turbo. Håll i 0,42 s med minst tre sockerbitar för att skicka en marshmallow, isbit eller tepåse. De får koppen att studsa, glida eller bromsa. Tryck på sladd under förvarningen för att parera. Turas om att ligga i varandras svall. Vid närkontakt kan ni knuffas.
- **Kompis**. Surfa samtidigt i sammanlagt 2,5 s för gemensam turbo. Tryck för att stiga inom 0,24 s från varandra för en våg. Samla varsin kakhalva. Gemensam turbo ger silver och båda halvorna tillsammans med turbon ger guld. Kompisrekord sparas som medaljer per bana.
- **Klassisk**. Tävla utan knuffar, bus, medvind och draghjälp. Tidigare rekord gäller här. Kamp har en separat rekordlista.

I pausmenyn kan ni välja fast delad vy, flytta knapparna högre per spelare eller aktivera automatisk sladd och turbo. Frivillig medvind ger den som ligger efter bredare surfzon, större räckvidd för socker och upp till 28 extra längdenheter per sekund. Auto och medvind ger inga tidsrekord.

### Jämförelser

Kör `python tests/together.py http://localhost:8123` med Playwright och en server för game. Första tabellen visar styrfel, bana, kameraval (0 delad, 2 enkel gräns, 1 två gränser), maximal medvind, antal byten, sekunder i gemensam vy och måltider. På Valens afton med styrfel 34 minskade bytena från 14 till 2. Vid styrfel 87 minskade tidsskillnaden på de tre banorna med 10,48–10,79 s vid maximal medvind. Måltiderna för ledaren var oförändrade i dessa försök.

Andra tabellen jämför tidigare, valda och extra stora knappar. 99 punkter per knapp, fyra knappar och fem skärmstorlekar. Antal missar, antal försök och mellanrum i CSS-pixlar. Extra stora knappar möttes på minsta skärmen. Den valda storleken gav 181 missar mot tidigare 619. Detta är geometriska tester och simulerade lopp. Spelglädje och faktisk räckvidd behöver bedömas vid spel med barn.

## Premium Labs L · Levande skärgård

Tryck på plus för att spela två och minus för att spela själv. Byt förare med de gröna pilarna vid huvudet eller tryck på figuren. De ljusa pilarna vid fatet byter kopp. Varje spelare får kombinera Smilla, Kotte, Vippa och Tagg med Jordgubb, Segelbris, Ekollon och Månskära. Alla 16 kombinationer finns från början och sparas per plats. Valet påverkar inte körfysiken.

På kartan rör sig förgrund, öar och himmel olika långt när du väljer resmål. Med minskad rörelse i systemet stannar parallaxen och knapparna ger färgsvar utan studs.

Den gula pilen öppnar kartan. Tryck på en ö och sedan på den gröna pilen för att starta. Kugghjulet öppnar de mer avancerade valen. De nya banorna har egna rekord. Tidigare medaljer finns kvar.

Med en lokal server igång ger `python tests/minute.py http://localhost:8123` 90 simulerade försök i WebKit. För varje bana och läge ligger den snabbaste uppmätta körningen på 60 sekunder, exklusive nedräkning. Tiden följer fysiken och är inte låst. Andra strategier kan slå referensen. Guldgränserna är 96, 92 och 88 sekunder.
## Premium Labs XLVIII · Först till två

Två spelare kör en match tills någon har två vinster. Oavgjort ger ingen poäng. Välj samma bana eller gå vidare till nästa för att behålla poängen. Att välja kopp från banmenyn börjar en ny match.

Pausa och välj Auto för en spelare som bara vill styra höjden. Auto sköter sladd och turbo. Valet gäller tills ni ändrar det eller laddar om. Ett lopp där Auto använts kan ge medalj men sparar inget tidsrekord.

### Räckvidd på surfplatta

Kör `python tests/reach.py http://localhost:8123` med WebKit. Största avstånd från nedre ytterhörnet till en knappmitt på samma sida, i CSS-pixlar. Lägre är bättre för grepp nära hörnen. Testet kräver minst 44 × 44 och att varje knapp ligger på rätt sida.

| Placering | 844×390 | 1024×768 | 1280×800 | 1366×768 | 1440×900 |
|---|---:|---:|---:|---:|---:|
| Ursprunglig | 263 | 332 | 404 | 425 | 444 |
| Ytterkant, rad | 180 | 219 | 233 | 234 | 238 |
| Ytterkant, kolumn | 114 | 138 | 147 | 145 | 160 |
| Anpassad | 158 | 130 | 141 | 138 | 154 |

På skärmar med kortsida upp till 500 px används en rad för att hålla mer av banan fri i höjdled. Måtten är en geometrisk uppskattning. Komfort, upplevd rättvisa och spelglädje behöver bedömas av två personer på en riktig surfplatta.

Välj **1 spelare** eller **2 spelare** på startskärmen. Två personer delar en surfplatta eller en dator. Välj samma koppmodell för båda och kör på varsin skärmhalva. Varje spelare har egen kamera, eget socker och egna hinderträffar.

| Åtgärd | Vänster | Höger |
|---|---|---|
| Stig | W eller mellanslag | ↑ |
| Sladda | D | ← |
| Turbo | X | → |

Håll på din halva för att stiga och släpp för att dyka. Håll Sladda i teet tills ringen sluts och släpp för en piruett. Tre sockerbitar ger turbo. P eller Escape pausar båda spelarna. Använd en skärm med stöd för flerfingertryck eller ett tangentbord som klarar samtidiga tangenter.

I Äventyr ger den turkosa vägen medvind och röda ringar varnar för hinder. Tryck inom 180 ms efter start för en fartbonus. Klassisk har direktstart och saknar fartvägar och rörliga hinder.

Solo ger guld inom 96, 92 respektive 88 sekunder. För två spelare räknas banan när båda är i mål. Kortast tid vinner, samma millisekund ger oavgjort. Inom 350 ms sparas ett delat målfoto på enheten. Rekord gäller snabbaste tid per bana, kopp, antal spelare och läge. Tidigare solorekord och samlarföremål följer med. Gamla spår läses inte och nya spelas inte in.

## Var går gränsen mot PlayKit?

PlayKit 1.4.0 sköter grundfunktionerna. Den inbäddade createInput från runtime/input.mjs hanterar fingrar, tangentkoder och samtidiga styrsignaler. Samma fasta tidssteg och liggande vy används för båda spelarna. Ett separat anrop till sample per spelare skulle ha förbrukat knapptryckningar. Därför delas en avläsning per steg mellan båda banvyerna.

Tekoppsligan bestämmer tangentval, layout, kamera, koppval, sladd, turbo, nedräkning, medaljer och resultat. Varje makeLane har egen fysik och egna animationer. Gemensamma resurser som bilder och musik laddas en gång. Vid framtida behov i flera spel kan PlayKit få generell tilldelning av handkontroller. Nuvarande inmatning väljer en handkontroll, och den här versionen har inga handkontrollbindningar.

## Experiment och kontroller

Kör `python tests/layout.py` för en geometrisk uppskattning. Fem skärmstorlekar gånger tre avstånd mellan spelarna. Målet var minst 44 CSS-pixlar för en 100 enheter hög figur och minst 0,75 s framförhållning vid 477 enheter/s. Detta är ett jämförelsemått, inte en garanti vid samtidig turbo och medvind.

| Vy | Minsta figur | Minsta framförhållning | Godkända fall |
|---|---:|---:|---:|
| Gemensam med utzoomning | 29,5 px | 1,15 s | 13/15 |
| Övre och nedre | 26,7 px | 3,64 s | 12/15 |
| Vänster och höger | 53,4 px | 1,15 s | 15/15 |

Kör `python -m http.server 8123 --directory game` och sedan `python tests/play.py http://localhost:8123` med Playwright. Välj WebKit med ENGINE=webkit. Sviten jämför 72 simulerade lopp över tre banor, tre koppar och två lägen. Samma styrning ska ge identisk tid solo och på båda sidor. Chromium testar dessutom två samtidiga touchkontakter. Verifiera grepp, läsbarhet, bildfrekvens och tangentbordets begränsningar på fysisk utrustning.

<details>
<summary>Tidigare labbar och historiska spelregler</summary>

[Spela på GitHub Pages](https://simlindahl.github.io/tekoppsligan/)

Håll inne på banan eller mellanslag för att stiga, släpp för att dyka. Välj bana med knappen under titeln. Varje bana har egna tider för lätt, studsig och tung kopp.

- II. Håll Sladda (D) i teströmmen tills ringen sluts. Släpp för en piruett. Landa i teet för extra fart och socker. Tre bitar ger en laddning med Turbo (X).
- III. Skedarna i Skedviken och Valens afton kastar upp koppen om den ligger i strömmen.
- IV. Tre rivaler med olika fartkurvor och måltider på 21, 19 och 17 sekunder.
- V. Ritade porslinskoppar, tekannor och en sovande val med en by på ryggen.
- VI. Korta syntetiserade ljudeffekter, färgspår och rotation. Minskad rörelse stänger av piruettens rotation.
- VII. Vinn på alla tre banorna för att ta hem cupen. Rekord och spöken sparas lokalt per bana och kopp om lagring tillåts.
- VIII. Jämför konstant sladd och tajmade släpp i tests/play.py med samma styrregel. Testerna anger simulerade resultat, inga spelaromdömen.
- IX. Smilla och rivalerna tävlar i tre gouachelandskap med målade koppar, teström och skedkatapulter. Bildfilerna ligger bredvid index.html.

Öppna game/index.html eller använd en statisk webbserver. PlayKit.Web 1.4.0 med viewport från PlayKit 5d11462. Kör python tests/play.py URL med Playwright och Chromium installerade.

## Smillas skärgårdscup · X–XVII

X delar upp maskoten i huvud, kropp, svans, halsduk och porslin. XI ger teet ånga, bubblor, svall och stänk. XII flyttar ballonger, val och förgrund oberoende av landskapet. XIII kopplar zoom och kamerarörelse till sladd, fart och landning. XIV ger varje bana ett eget rörligt ljus. XV inför direktval av bana på tre porslinsfat och en segerpanel. XVI låter en mås, en roddare och en fallskärm dyka upp under loppen. XVII begränsar partikelmängden och testar även minskad rörelse.

Spelregler och rekordformat är oförändrade. Det fjädrande kameraföljet och testet av simuleringsspår är kandidater för återanvändning i PlayKit. Figurdelar och teets rörelser är spelspecifika.

## XVIII–XXV · Ett lopp till

- XVIII. Sladdmätaren fylls på 0,55 s och en ton markerar när det går att släppa.
- XIX. En streckad ring visar ungefär var Smilla kan fånga teströmmen efter en piruett.
- XX. Tre platser visar socker till nästa laddning. En stapel visar pågående fartbonus.
- XXI. Flaggorna vid 25, 50 och 75 procent jämför med personbästaspåret. Utan spår används jämn målfart för rivalens sluttid. Minus betyder före. Spöket samplas vid 20 Hz och passagetiden interpoleras.
- XXII. Tryck P eller Paus för att vila, köra om eller välja bana. Loppet pausas även när fönstret förlorar fokus.
- XXIII. Ljud och spöke kan stängas av i pausmenyn. Inställningar sparas lokalt.
- XXIV. Resultatet visar tid i teströmmen, turboanvändning och längsta tricksvit med ett tips för nästa försök.
- XXV. Kör direkt igen eller gå till nästa bana med samma kopp.

## XXVI · Vind i halsduken

Smillas huvud, svans, kropp och kopp har varsin fjädrande rörelse. Halsdukens två ändar följer 13 respektive 11 leder. Landningar sätter fart på droppar som fortsätter i banans koordinater. Det visuella systemet läser spelstegen och påverkar inte loppet.

Tre målade motiv per bana används till två molnskikt, öar och växter. Skikten passerar med 5,4 %, 16,4 %, 39 % och 124 % av banans hastighet. Minskad rörelse håller de nya skikten stilla och stänger av fjädring och stänk. Paus fryser även miljöns animationstid.

## Premium Labs XXVII–XXX

Duell är förvalt. Håll inne för att nå den turkosa luftströmmen vid vägvalen eller följ teet och samla socker till turbon. Röda ringar varnar för rörliga hinder som även rivalerna kan träffa. Kaninen, musen och katten väljer väg och använder sin turbo vid olika tillfällen.

Välj Klassisk på startskärmen för den tidigare körningen. Lägena sparar rekord och spöken separat.

## Premium Labs XXXI–XXXIV

Vindbruset följer dyk, sladd och turbo. I Duell hörs en varning från höger 290 banenheter före hindret. Kaka, vind och vatten har egna träffljud. En klang markerar tredje sockerbiten.

Välj bana på bildkorten och starta via koppens rekordknapp. Så spelar du visar kontrollerna. Ljudvalet sparas och delas mellan startmenyn och tepausen.

## Premium Labs XXXV–XXXVIII

Smillas tema och tre banvariationer delar en inspelning på 64 sekunder. Musiken börjar vid första tryckningen. Vid 78 % ökar uppspelningshastigheten gradvis med 12 % och musiken lyfts i mixen. Paus bromsar uppspelningen till stillastående. Musikvalet sparas separat och Ljud av tystar hela spelet.

## Premium Labs XXXIX–XLIV

Duell inleds med en 2,4 sekunder lång presentation. Hoppa över med knappen eller Enter. Tryck på banan eller mellanslag inom 180 ms efter start för en kort fartbonus. Kör igen och Kör om startar direkt. Klassisk behåller sin tidigare start.

Vid täta dueller går de sista metrarna i slowmotion med oförändrade fysiksteg. Upp till 0,35 sekunders marginal ger ett målfoto vid Smillas målgång. Prispallen visas tillsammans med resultatet. Minskad rörelse stänger av panorering, slowmotion och segerdans.

## Premium Labs XLV–XLVI

Karta markerar nästa ovunna bana i valt läge. Alla banor går fortfarande att välja fritt. Porslinsskåpet samlar en medalj och ett matchande set per vunnen bana. Molnsundet ger Himmelsblå, Skedviken Havsglas och Valens afton Stjärnplommon. Tidigare segrar i båda lägena räknas. Färgvalen påverkar inte koppens fysik.

Det senaste målfotot per bana sparas lokalt i webbläsaren tillsammans med valt set. Rensar du webbplatsdata försvinner samlingen.
</details>

## Premium Labs LXXV–LXXXIV · Levande gouache

Två transparenta bildark med 16 motiv vardera används i både HTML och canvas. Knapparna behåller sin träffyta när motivet trycks ihop, lyfter i en båge och studsar tillbaka. Spellägena visar en kort bildsekvens. Dekorativa övergångar tar aldrig emot pekhändelser. Reducerad rörelse stänger av de nya gesterna och övergångarna.

Förarna får separata rörelser för överkropp och tassar samt korta individuella skämt. Koppen darrar vid nedslag, vätskan lutar och en reflex vandrar över glasyren. Ljus kant, spegling och ringar visar kontakten med teet. Vind, mås, porslin och figurläten går via spelets effektmixer. Bakgrund, moln, fjärröar, näröar, växter, spelplan och förgrund rör sig i olika takt. Två dekorlager och en del reflexer tonas ned genom att utelämnas efter återkommande långsamma bildrutor. Efter 120 snabba intervall återkommer de.

### Mätning

Kör tests/gouache.py med lokal speladress som argument. 1024 × 768, 108 prov per variant, fast styrning, tre banor, Chromium. Delad vy ritar båda spelarnas canvas. Median och 90:e percentil i ms inklusive synkron pixelavläsning. JS-heap är ett stickprov i MB och omfattar inte grafikminne.

| Version | Ensam | Delad | Heap ensam / delad |
|---|---|---|---|
| b08d4ec | 18,8 / 35,5 | 24,0 / 42,8 | 5,4 / 5,2 |
| Lätt (1, 3) | 20,2 / 30,5 | 21,7 / 39,2 | 6,7 / 7,5 |
| Full (2, 4) | 19,8 / 37,8 | 21,6 / 40,0 | 7,0 / 6,7 |

Samma sluttider i samtliga varianter. Spridningen motiverar ingen slutsats om högre bildfrekvens. Behåll full dekor vid start och minska den vid behov. Verifiera bildfrekvens och temperatur på fysisk platta separat. tests/minute.py provar dessutom 90 körningar med sladd och turbo.

En generell mätare för bildintervall och återanvändbar knapprespons kan flyttas till PlayKit när fler spel behöver dem. Motiv, lätessignaler, vätskans rörelse och figurernas tajmning hör till Tekoppsligan.

## Premium Labs LXXXV–XCIV · Sagolika upptåg

Tekannan skapar en andra ström med sockerregn. I Kompis kan båda surfa på den och fånga bitar. Tolv små scener är fördelade på tre banor. Tre av fyra visas i ett vanligt lopp, med roterande start efter målgång. Rörelser och ljud svarar på hopp, landningar, turbo och närhet. Den delade studsen, virveldansen och räddningsvågen gäller bara i Kompis. Individuell Auto i pausmenyn ger mjukare inflygning och större landningsmarginal. Vanlig solo och tävling utan Auto behåller ordinarie fysik.

Fotografen väljer en bild bland renderade spelögonblick och sparar den lokalt per bana. Skåla för att skicka en kaka, tryck på fikabrödet fyra gånger för ett kakras eller kittla första föraren i övre delen av vänster fikaplats. Befintliga pekytor och knappar används.

### Försök

Kör tests/upptag.py med adressen till en lokal spelserver i en ny webbläsarkontext. Sex kompispar per variant, samma startordning, tre banor och två styrprofiler. Prioritera alla tre gemensamma händelser och undvik att enbart maximera antalet studsar. Bevaka andel tid i teet och medeltid. tests/minute.py provar separat bästa solotid med sladd och turbo.

| Profil | Skål / dans / räddning | Scener inkl. kanna | Kontakt | Medeltid |
|---|---|---|---|---|
| A Äventyr | 42 / 4 / 1 | 30 | 85,1 % | 62,72 s |
| B Kompisar | 76 / 11 / 5 | 24 | 84,4 % | 62,47 s |
| C Fart | 30 / 7 / 0 | 18 | 85,2 % | 62,64 s |
| Blandning före finjustering | 45 / 5 / 1 | 24 | 84,8 % | 62,80 s |
| Vald blandning | 44 / 7 / 13 | 24 | 84,8 % | 62,50 s |

En separat spärr på fem sekunder för räddningen låter den bryta den längre pausen mellan studsar. En sekund efter ett trick är alltid fredad. Mätningarna är simuleringar. Upplevd spelglädje, begriplighet och kamerakomfort behöver bedömas i spel med barn.

## Premium Labs XCV–CIV · Spelkänsla 2.0

Kantkontakten per kopp från PR 12 kompletteras med mjuk inbromsning. Korta effekter delar nu en budget på fem samtidiga ljudhändelser med fyra reserverade platser för viktiga signaler. Ett ljud kan bestå av flera oscillatorer. Identiska effekter tätt efter varandra slås samman även i delad vy. Ljudmattan för te och vind har egna kanaler. Volym och tonhöjd varierar lätt för små plask. Turbon och hinderförvarningen har varsin redundant effekt borttagen.

Kameran kräver 180 ms närhet för att slå ihop vyerna. Vid 300 enheters avstånd delar den direkt. Mindre zoom och skakning, hela sekunder under färd och färre textskyltar ger mer utrymme för banan. Sluttider och rekord har full precision. Pausmenyn visar hand och sköld för manuellt läge och Auto. Hjälpen är individuell och föraren kan styra uppåt direkt. Effektivare sökning efter synliga sockerbitar och färre uppdateringar av knapparna minskar arbetet per bildruta.

### Den gyllene minuten

Första fem sekunderna ger plats åt styrningen. Kannan syns 5–9,3 s och nästa scen vid 10 s. Därefter tar vägval och banans egna hinder vid. Upptåg vid 26 och 42 s följs av snabbare musik vid 75 procent av sträckan och målflaggor längs kanterna sista 8,5 procenten. Slutspurten följer avståndet även i långsamma lopp.

### Kontroll mot PR 12

Kör tests/feel.py med speladressen som argument. Nio kombinationer av koppmodell och bana per läge, 720 steg vid 60 Hz. Manuellt test med sex sekunder nedåt och sedan sex uppåt. Separat Auto-test utan knapptryck. Sök minsta studs utan längre tid tillbaka 24 enheter från kanten, kontrollera även vattenkontakt och bästa tid.

| Variant | Största återstuds | Kontakt med Auto | Steg för återgång totalt |
|---|---:|---:|---:|
| PR 12 | 49,19 | 35,9 % | 105 |
| A · 32 enheter, studs 0,32, hjälp 10 | 8,00 | 42,7 % | 105 |
| B · 14 enheter, ingen studs, hjälp 16 | 0 | 43,8 % | 105 |

B valdes. tests/edges.py kontrollerar ljudanrop för båda spelarna. tests/minute.py provar 90 kombinationer, bästa simulerade tid per bana och läge var 60 s inom 0,01 s. tests/feel.py kontrollerar även att kort närhet inte slår ihop vyer och att en segersignal går igenom vid full bakgrundsbudget. Gränsvärdena är spelval. Eventuell återanvändning i PlayKit bör avse själva prioriteringsmekanismen.

Två körningar i omvänd ordning av tests/gouache.py gav följande medianer vid full dekor. 108 prov per körning i Chromium 1024 × 768 med pixelavläsning. Ensam före 19,3 och 15,3 ms, efter 15,4 och 17,7 ms. Delad vy före 32,2 och 18,3 ms, efter 25,6 och 17,5 ms. JS-heap varierade cirka 4–9 MB. Skillnaderna mellan körningarna är stora. Det här styrker varken en generell prestandavinst eller 60 fps på fysisk surfplatta.
