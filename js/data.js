/* =====================================================================
   Treść gry: przedmioty, lokacje, punkty interakcji, dialogi, zagadki.
   Bohater: dr Adam Rawicz. Towarzyszka: dr Dominika Sowińska.
   Antagonista: Erich von Strass. Egipt, 1937.
   ===================================================================== */
const HERO_NAME = 'Adam';
const WHO = { hero: { n: 'Adam', c: '#fff1c8' }, lena: { n: 'Dominika', c: '#b8f0c8' }, rival: { n: 'von Strass', c: '#ffb0a0' }, soldier: { n: 'Żołnierz', c: '#d0d0d0' } };

const ITEMS = {
  map: { n: 'stara mapa ekspedycji', d: 'Mapa doliny z 1898 roku. Ktoś zaznaczył na niej grobowiec czerwonym krzyżykiem.' },
  notebook: { n: 'notatnik archeologa', d: 'Mój notatnik. Zapisuję tu każdą wskazówkę.' },
  key: { n: 'mosiężny klucz', d: 'Klucz do kłódki skrzyni z narzędziami.' },
  lamp: { n: 'lampa naftowa', d: 'Lampa sztormowa. Świeci równo i nie gaśnie od przeciągu.' },
  trowel: { n: 'mała łopatka', d: 'Kielnia archeologiczna. Najlepszy przyjaciel cierpliwego człowieka.' },
  rope: { n: 'lina z hakiem', d: 'Dwadzieścia metrów konopnej liny i żelazny hak.' },
  note: { n: 'notatka z 1898 roku', d: '„Brama słońca otwiera się jego drogą: narodziny, szczyt, śmierć.” — podpisano: H. Marlow.' },
  shard: { n: 'skorupa z gwiazdami', d: 'Na skorupie namalowano trzy gwiazdy w rzędzie i napis: „Sah wiedzie króla zewnętrzną drogą nieba”.' },
  medal: { n: 'medalion ze słońcem', d: 'Złoty medalion z promienistym słońcem. Pasuje kształtem do gniazda na wrotach.' },
  scroll: { n: 'zwój z inskrypcją', d: '„Meschetiu, która nigdy nie zachodzi, czuwa przy osi nieba — najbliżej złotego serca.”' },
  crystal: { n: 'Szkatuła Neferkaresa', d: 'Hebanowa szkatuła okuta złotem, z turkusowym okiem na wieku. Nie ma zamka ani zawiasów, a w środku coś cicho grzechocze.' }
};

/* Wpisy notatnika (dodawane w trakcie gry) */
const NOTES = {
  start: '<b>Cel:</b> grobowiec faraona Neferkaresa. Wejście w zboczu prawie odkopane. Dominika tłumaczy inskrypcje.',
  prints: '<b>Ślady:</b> odciski butów z ćwiekami wokół obozu. Wojskowe. Ktoś nas obserwuje.',
  note: '<b>Notatka Marlowa (1898):</b> „Brama słońca otwiera się jego drogą: narodziny, szczyt, śmierć.”',
  tablet: '<b>Tabliczka:</b> skarabeusz = Chepri, słońce rodzące się o świcie.',
  symbols: '<b>Dominika o symbolach:</b> dysk słoneczny = Ra w zenicie; akhet (słońce między wzgórzami) = horyzont, zachód, śmierć słońca.',
  gate: '<b>Wejście:</b> nad bramą: „Otworzy się przed tym, kto zna drogę słońca”. Przy prawej kolumnie coś zasypał piasek.',
  relief: '<b>Płaskorzeźba w przedsionku:</b> „Sah kroczy najszerszym kręgiem nieba. Sopdet, która o świcie budzi słońce, idzie tuż za nim — o jeden krąg bliżej środka.”',
  shard: '<b>Skorupa:</b> „Sah wiedzie króla zewnętrzną drogą nieba.”',
  rings: '<b>Sala gwiazd:</b> mechanizm ma trzy pierścienie wokół złotej kuli — „serca nieba”: zewnętrzny (najszerszy), środkowy i wewnętrzny (tuż przy kuli). Każdy prowadzi jedną gwiazdę.',
  scroll: '<b>Zwój z urny:</b> „Meschetiu, która nigdy nie zachodzi, czuwa przy osi nieba — najbliżej złotego serca.”',
  curse: '<b>Sarkofag:</b> „Szkatuła, która opuści krainę zmarłych, nie zazna spokoju — ani ten, kto ją niesie.”',
  mural: '<b>Malowidło:</b> kapłan sięga do uchwytu pochodni na ścianie.',
  guards: '<b>Strażnicy:</b> skrajni patrzą do środka szeregu; drugi patrzy na pielgrzyma przed sobą; trzeci patrzy na drugiego; żaden nie odwraca się plecami.',
  chase: '<b>Pościg:</b> dwie ciężarówki Strassa wiozą szkatułę do portu w Aleksandrii. Trzeba je staranować i zatrzymać, zanim dojadą. Trakt: Wąwóz Szakali, most nad Nilem (środkiem!), Delta. Uważać na kamienie i dziury.'
};

const CONST6 = ['Sah (Orion)', 'Sopdet (Syriusz)', 'Meschetiu (Wielki Wóz)', 'Hipopotam', 'Lew', 'Krokodyl'];
const DIRN = ['przód', 'prawo', 'tył', 'lewo'];

/* Pomocnicze akcje używane w lokacjach */
const pick = (k, flag, text) => { act('pickup', () => { F[flag] = 1; give(k); render(); if (text) say('hero', text); }); return null; };
const dig = (fn) => { act('dig', fn); fx('dig'); return null; };

/* ---------- LOKACJE ---------- */
const ROOMS = {
  camp: {
    title: 'Obóz archeologiczny', floor: [800, 1040, 90, 1840], sc: [.78, 1], mood: 'explore', amb: 'wind', dark: 0, step: 'stepSand',
    start: [760, 950, 1], from: { ante: [1480, 830, -1] },
    npcs: () => [{ id: 'lena', x: 420, y: 905, s: .95, svg: lenaSvg }],
    hs: () => [
      { n: 'namiot ekspedycji', r: [70, 520, 300, 360], w: [520, 930], look: 'Nasz namiot. W środku łóżka polowe, książki Dominiki i wieczny zapach kawy.', open: 'Klapa jest otwarta. Dominika trzyma tam notatki i nie lubi, kiedy ktoś w nich grzebie.', take: 'Namiotu nie zmieszczę do torby. Próbowałem.' },
      { n: 'Dominika', r: [360, 560, 130, 350], w: [540, 920], npc: 'lena', talk: talkLena, look: 'Dominika Sowińska. Czyta hieroglify szybciej niż ja gazetę.', take: 'Dominika nie jest przedmiotem. Powiedziałaby mi to dość dobitnie.' },
      { n: 'stół z mapą', r: [560, 770, 280, 70], w: [700, 900], look: () => { if (!F.noteT) return 'Mapa doliny, kompas i… pod kompasem leży jakaś pożółkła notatka.'; return 'Mapa doliny. Wszystkie ścieżki prowadzą do tego zbocza.'; },
        take: () => !F.noteT ? pick('note', 'noteT', 'Notatka z 1898 roku. Przeczytam ją w notatniku.') : !F.compT ? pick('compass', 'compT', 'Kompas. Na pustyni bez niego ani rusz.') : 'Mapę mam swoją. Reszta niech zostanie.', open: 'To stół, nie szuflada.' },
      !F.lampT && { n: 'lampa naftowa', r: [620, 690, 80, 100], w: [660, 900], look: () => F.part0 ? 'Lampa sztormowa. Zgaszona — Dominika oszczędza naftę. W grobowcu będzie bezcenna.' : 'Lampa sztormowa. W grobowcu będzie bezcenna.', take: () => pick('lamp', 'lampT', F.part0 ? 'Lampa. Zgaszona… Czym ją zapalić?' : 'Lampa. Teraz mogę zejść pod ziemię.'), use: () => F.part0 ? 'Zgaszona. Najpierw ją wezmę, potem czymś zapalę.' : 'Już się pali. Dominika zawsze pamięta o nafcie.' },
      { n: 'skrzynia z narzędziami', r: [860, 730, 170, 140], w: [940, 905], look: () => F.crateOpen ? 'Otwarta skrzynia. ' + (!F.trowelT || !F.ropeT ? 'Zostały w niej narzędzia.' : 'Pusto, nie licząc trocin.') : 'Skrzynia z narzędziami. Zamknięta na kłódkę.',
        open: () => F.crateOpen ? 'Już otwarta.' : has('key') ? openCrate() : 'Kłódka. Klucz ma Dominika — sam jej go dałem, żebym go nie zgubił.',
        with: { key: () => F.crateOpen ? 'Już otwarta.' : openCrate() }, take: () => F.crateOpen ? takeFromCrate() : 'Najpierw muszę ją otworzyć.', push: 'Ciężka. Lepiej ją otworzyć niż przesuwać.' },
      { n: 'kamienna tabliczka', r: [1690, 845, 160, 125], w: [1640, 990], look: () => { if (!F.tabletDug) return has('trowel') ? 'Spod piasku wystaje róg kamiennej tabliczki. Coś na niej wyryto! Odkopię ją łopatką.' : 'Spod piasku wystaje róg kamiennej tabliczki. Coś na niej wyryto… Muszę ją odkopać — przydałaby się łopatka ze skrzyni z narzędziami.'; F.tabletRead = 1; addNote('tablet'); act('examine'); return 'Skarabeusz, a pod nim znak „cheper”. Chepri — słońce rodzące się o świcie!'; },
        take: 'Waży z pół cetnara. Przeczytam ją tutaj.', with: { trowel: () => F.tabletDug ? 'Już odkopana.' : dig(() => { F.tabletDug = 1; render(); say('hero', 'Ostrożnie… Jest! Tabliczka z symbolem skarabeusza.'); }) },
        use: () => F.tabletDug ? 'Wystarczy ją przeczytać.' : 'Gołymi rękami? Mam od tego narzędzia.' },
      F.part0 && F.musSeen >= 1 && { n: 'gazeta', r: [845, 660, 125, 44], w: [900, 905], take: 'Niech Dominika też ją przeczyta. Choć chyba już czytała.',
        look: () => { F.paperRead = 1; return F.musSeen >= 3 ? '„The Egyptian Gazette”, przedruk z Londynu: „Nocne włamanie do Muzeum Brytyjskiego. Policja szuka mężczyzny w kapeluszu i rudowłosej kobiety. Strażnicy widzieli ich kilka razy”. Rysopis jest… zbyt dokładny.' : '„The Egyptian Gazette”, przedruk z Londynu: „Nocne zamieszanie w Muzeum Brytyjskim. Policja nie potwierdza kradzieży”. Na szczęście bez rysopisów.'; } },
      { n: 'ślady na piasku', r: [980, 860, 460, 180], w: [1180, 960], look: () => { F.prints = 1; addNote('prints'); act('examine'); return 'Odciski butów z ćwiekami. Wojskowe. Ktoś kręcił się tu w nocy.'; }, take: 'Śladów nie zabiorę. Ale zapamiętam.' },
      { n: 'wykop', r: [1460, 830, 230, 120], w: [1560, 980], look: 'Nasz wykop sondażowy. Dwie skorupy i jeden skorpion.', use: 'Wykop jest gotowy. Teraz liczy się wejście.' },
      F.gateOpen ? { n: 'wejście do grobowca', r: [1390, 400, 190, 400], w: [1480, 830], exit: () => !F.ropeT ? say('hero', 'Lina z hakiem leży w skrzyni z narzędziami. W grobowcu bez niej ani rusz — wezmę ją.') : !has('lamp') ? say('hero', 'Bez światła nie zrobię tam ani kroku. Lampa stoi na stole.') : F.part0 && !F.lampLit ? say('hero', 'Lampa jest zgaszona. Potrzebuję ognia — może zapałki z Londynu jeszcze się do czegoś przydadzą?') : go('ante'), look: 'Ciemność pachnie kurzem sprzed trzech tysięcy lat.' }
        : { n: 'wejście do grobowca', r: [1290, 330, 290, 470], w: [1440, 840], look: () => { addNote('gate'); return 'Nad wejściem wyryto: „Otworzy się przed tym, kto zna drogę słońca”. Kamienne wrota ani drgną.'; }, push: 'Wrota ważą kilka ton. Musi być jakiś mechanizm.', open: 'Nie ma klamki. Jest za to inskrypcja i coś przy prawej kolumnie.', pull: 'Nie ma za co złapać.' },
      F.panelDug ? { n: 'kamienny panel', r: [1580, 460, 70, 210], w: [1560, 840], look: 'Panel z trzema obrotowymi gniazdami symboli.', use: () => F.gateOpen ? 'Mechanizm już zadziałał.' : puzzle('panel'), push: () => F.gateOpen ? 'Mechanizm już zadziałał.' : puzzle('panel') }
        : { n: 'zaspa przy kolumnie', r: [1570, 560, 110, 140], w: [1560, 850], look: 'Piasek usypał się przy prawej kolumnie. Coś pod nim jest — widać róg kamiennej ramy.', take: 'Piasku mamy tu pod dostatkiem.', with: { trowel: () => dig(() => { F.panelDug = 1; render(); act('surprised'); say('hero', 'Pod piaskiem jest panel z trzema gniazdami symboli!'); }) }, use: 'Gołymi rękami kopałbym do zimy.' },
      { n: 'ścieżka do wioski', r: [0, 700, 70, 260], w: [100, 900], exit: () => say('hero', 'Ścieżka do wioski. Nie teraz — grobowiec czeka.'), look: 'Ścieżka do wioski i dalej, przez wąwóz, do starego kamieniołomu.' }
    ].filter(Boolean)
  },
  ante: {
    title: 'Przedsionek grobowca', floor: [820, 1040, 200, 1760], sc: [.8, 1], mood: 'explore', amb: 'torch', dark: () => F.brazier ? .45 : .86, step: 'stepStone',
    from: { camp: [260, 960, 1], stars: [960, 850, 1] },
    npcs: () => [{ id: 'lena', x: 1090, y: 965, s: .95, svg: lenaSvg }],
    hs: () => [
      { n: 'Dominika', r: [1030, 625, 120, 340], w: [940, 965], npc: 'lena', talk: talkLenaTomb, look: 'Dominika z notesem w ręku. Przepisuje każdy znak ze ścian.' },
      { n: 'wyjście do obozu', r: [0, 260, 170, 530], w: [210, 950], exit: () => go('camp'), look: 'Tamtędy wraca się do obozu.' },
      { n: 'palenisko', r: [490, 800, 180, 150], w: [700, 960], look: () => F.brazier ? 'Płonie jasno. Kapłani wiedzieli, co robią.' : 'Zgaszone palenisko. W misie wciąż jest stary olej.', use: () => F.brazier ? 'Już płonie.' : 'Czym miałbym je zapalić? Krzesiwem z pyłu?',
        with: { lamp: () => F.brazier ? 'Już płonie.' : (act('use', () => { F.brazier = 1; fx('fire'); render(); say('hero', 'Olej zajął się od razu! Teraz widzę całą salę.'); }), null) } },
      { n: 'płaskorzeźby', r: [400, 300, 300, 310], w: [560, 930], look: () => { if (!F.brazier) return 'Za ciemno. Widzę tylko zarys postaci.'; addNote('relief'); act('examine'); return 'Trzy postacie pod gwiazdami. Napis: „Sah kroczy najszerszym kręgiem nieba. Sopdet, która o świcie budzi słońce, idzie tuż za nim — o jeden krąg bliżej środka”. Sopdet to Syriusz… a Sah — Orion. Na niebie Syriusz rzeczywiście wschodzi zaraz po Orionie.'; } },
      { n: 'nisze w ścianie', r: [1260, 330, 300, 190], w: [1400, 900], look: () => !F.brazier ? 'Trzy ciemne nisze. Nie widzę, co w nich jest.' : !F.medT ? 'We wszystkich trzech niszach coś błyszczy. W każdej stoi kamienny kartusz z imieniem króla.' : 'Stare dzbanki. Nic cennego.',
        take: () => !F.brazier ? 'Nie będę wkładał ręki w ciemność. Tam mogą być skorpiony.' : !F.medT ? (F.part0 ? puzzle('niches') : pick('medal', 'medT', 'Złoty medalion z promienistym słońcem!')) : 'Dzbanki niech zostaną.' },
      !F.shardT && { n: 'skorupy ceramiki', r: [1290, 900, 190, 80], w: [1380, 1000], look: 'Skorupy rozbitego naczynia. Na jednej widać gwiazdy.', take: () => { pick('shard', 'shardT', 'Skorupa z trzema gwiazdami i napisem. Zapiszę to.'); addNote('shard'); return null; } },
      F.doorOpen ? { n: 'przejście do sali gwiazd', r: [780, 270, 360, 530], w: [960, 850], exit: () => go('stars'), look: 'Za wrotami widać sklepienie pełne gwiazd.' }
        : { n: 'ciężkie wrota', r: [740, 230, 440, 570], w: [960, 860], look: 'Masywne wrota. Pośrodku okrągłe gniazdo z promieniami — jak słońce.', push: 'Ani drgną. Gniazdo pośrodku musi być kluczem.', pull: 'Nie ma uchwytów.', open: 'Bez klucza się nie da. A kluczem jest coś okrągłego.',
          with: { medal: () => { act('use', () => { F.medPlaced = 1; drop('medal'); render(); fx('metal'); setTimeout(() => { F.doorOpen = 1; fx('rumble'); shake(); render(); say('hero', 'Pasuje! Wrota się rozsuwają!'); }, 900); }); return null; } } }
    ].filter(Boolean)
  },
  stars: {
    title: 'Sala mapy gwiazd', floor: [830, 1040, 120, 1800], sc: [.8, 1], mood: 'explore', amb: 'torch', dark: .5, step: 'stepStone',
    from: { ante: [320, 960, 1], tomb: [960, 860, 1] },
    npcs: () => [{ id: 'lena', x: 1300, y: 965, s: .95, svg: lenaSvg }],
    hs: () => [
      { n: 'Dominika', r: [1240, 625, 120, 340], w: [1150, 965], npc: 'lena', talk: talkLenaTomb, look: 'Dominika zadziera głowę i liczy gwiazdy na sklepieniu.' },
      { n: 'powrót do przedsionka', r: [60, 330, 180, 470], w: [260, 950], exit: () => go('ante'), look: 'Tędy wraca się do przedsionka.' },
      { n: 'urny', r: [280, 640, 200, 170], w: [470, 950], look: () => F.urnOpen ? (F.scrollT ? 'Puste urny.' : 'W otwartej urnie leży zwój papirusu.') : 'Dwie urny. Jedna jest zamknięta pokrywą.',
        open: () => F.urnOpen ? 'Już otwarta.' : (act('use', () => { F.urnOpen = 1; fx('stone'); render(); say('hero', 'W środku jest zwój papirusu!'); }), null),
        take: () => !F.urnOpen ? 'Najpierw zdejmę pokrywę.' : F.scrollT ? 'Pusto.' : (pick('scroll', 'scrollT', 'Zwój! „Meschetiu, która nigdy nie zachodzi, czuwa przy osi nieba — najbliżej złotego serca.”'), addNote('scroll'), null) },
      { n: 'inskrypcja', r: [1460, 360, 300, 180], w: [1560, 930], look: () => { addNote('rings'); act('examine'); return '„Trzy kręgi nieba. Każdy prowadzi swoją gwiazdę. Kto je ustawi, zejdzie do króla.”'; } },
      { n: 'mechanizm z pierścieniami', r: [740, 250, 440, 560], w: [960, 900], look: () => F.starsOpen ? 'Pierścienie stoją w miejscu, a kula lśni.' : 'Trzy mosiężne pierścienie wokół złotej kuli. Każdy da się obracać.', use: () => F.starsOpen ? 'Już zadziałał.' : puzzle('rings'), push: () => F.starsOpen ? 'Już zadziałał.' : puzzle('rings'), pull: () => F.starsOpen ? 'Już zadziałał.' : puzzle('rings') },
      { n: 'sklepienie z gwiazdami', r: [300, 0, 1320, 230], look: 'Malowane niebo. Pas Oriona, Syriusz i Wielki Wóz — tutaj nazywano je Sah, Sopdet i Meschetiu.' },
      F.starsOpen && { n: 'schody w dół', r: [780, 860, 360, 120], w: [960, 870], exit: () => go('tomb'), look: 'Schody prowadzą w dół, w złotą poświatę.' }
    ].filter(Boolean)
  },
  tomb: {
    title: 'Komnata zaginionego grobowca', floor: [860, 1040, 320, 1730], sc: [.82, 1], mood: () => F.sealed ? 'tense' : 'explore', amb: 'torch', dark: .4, step: 'stepStone',
    from: { stars: [420, 960, 1], guards: [1680, 900, -1] },
    npcs: () => [{ id: 'lena', x: 1560, y: 985, s: .95, svg: lenaSvg }, ...(F.rivalHere ? [{ id: 'soldier', x: 130, y: 880, s: .85, svg: soldierSvg }, { id: 'soldier2', x: 300, y: 900, s: .88, svg: soldierSvg }, { id: 'rival', x: 500, y: 940, s: .95, svg: rivalSvg }] : [])],
    hs: () => [
      { n: 'Dominika', r: [1500, 645, 120, 340], w: [1410, 985], npc: 'lena', talk: talkLenaTomb, look: 'Dominika nie odrywa wzroku od złotego sarkofagu.' },
      { n: F.sealed ? 'zawalone schody' : 'schody do sali gwiazd', r: [60, 300, 240, 520], w: [420, 960], exit: () => F.sealed ? say('hero', 'Kamienne bloki zasypały schody aż po sufit. Tędy nie wyjdę.') : go('stars'), look: () => F.sealed ? 'Zawalone schody. Ludzie Strassa wysadzili strop — kamienne bloki zasypały przejście aż po sklepienie. Solidna robota, niestety.' : 'Schody do sali gwiazd.' },
      { n: 'złoty sarkofag', r: [720, 590, 480, 270], w: [960, 960], look: () => { F.curse = 1; addNote('curse'); act('examine'); return 'Na boku sarkofagu: „Szkatuła, która opuści krainę zmarłych, nie zazna spokoju — ani ten, kto ją niesie”.'; }, open: 'Nie zakłócę spoczynku faraona. Archeologia to nie rabunek.', push: 'Waży tyle co parowóz.', take: 'Muzeum by się ucieszyło, ale moje plecy nie.' },
      { n: F.crystalT ? 'pusty relikwiarz' : 'relikwiarz ze szkatułą', r: [1250, 560, 220, 300], w: [1300, 960], look: () => F.crystalT ? 'Pusty relikwiarz.' : 'Hebanowa szkatuła okuta złotem. Szkatuła Neferkaresa! Legenda okazała się prawdą.',
        take: () => F.crystalT ? 'Pusto.' : (busy = true, act('pickup', () => { F.crystalT = 1; give('crystal'); render(); act('examine'); say('hero', 'Szkatuła Neferkaresa… Bez zamka, bez zawiasów. Co kryjesz w środku?', rivalArrives); }), null) },
      { n: 'malowidło kapłana', r: [1450, 300, 170, 260], w: [1560, 950], look: () => { addNote('mural'); act('examine'); return 'Kapłan sięga do uchwytu pochodni zawieszonego wysoko pod sklepieniem — długim kijem z hakiem. Dziwna scena jak na malowidło grobowe.'; } },
      { n: 'uchwyt pochodni', r: [1650, 130, 110, 230], w: [1660, 930], look: () => F.leverPulled ? 'Uchwyt opadł w dół. Mechanizm kapłanów zadziałał.' : 'Brązowy uchwyt z płonącą pochodnią, wysoko pod sklepieniem. Trochę się chwieje… ale ręką nie sięgnę.', take: 'Pochodnię zostawię. Mam lampę. Zresztą i tak nie sięgnę.',
        pull: () => F.leverPulled ? 'Już pociągnięty.' : 'Za wysoko — nie dosięgnę. Gdybym tak mógł czymś o niego zahaczyć…', push: 'Nawet na palcach nie dosięgnę.',
        with: { rope: () => { if (F.leverPulled) return 'Już pociągnięty.'; act('use', () => { F.hookThrow = 1; fx('rope'); render(); setTimeout(() => { F.hookThrow = 0; F.leverPulled = 1; fx('rumble'); shake(); render(); act('surprised'); say('hero', 'Hak zaczepił o uchwyt… ciągnę! Ściana się odsuwa! Tajne przejście kapłanów!'); }, 900); }); return null; } } },
      F.leverPulled && { n: 'tajne przejście', r: [1760, 300, 160, 520], w: [1700, 900], exit: () => !F.sealed ? say('hero', 'Najpierw dokończę badanie komnaty.') : go('guards'), look: 'Wąskie przejście w ścianie. Czuć przeciąg.' },
      F.rivalHere && { n: 'Erich von Strass', r: [440, 560, 130, 380], look: 'Erich von Strass. Elegancki jak zawsze. I jak zawsze w złym towarzystwie.' }
    ].filter(Boolean)
  },
  guards: {
    title: 'Komnata strażników', floor: [920, 1040, 120, 1800], sc: [.85, 1], mood: 'tense', amb: 'torch', dark: .5, step: 'stepStone',
    from: { tomb: [330, 990, 1] },
    npcs: () => [{ id: 'lena', x: 175, y: 1005, s: .95, svg: lenaSvg }],
    hs: () => [
      { n: 'Dominika', r: [115, 665, 120, 340], w: [300, 1000], npc: 'lena', talk: talkLenaTomb, look: 'Dominika przygląda się posągom. Na wszelki wypadek nie stoi przed żadną włócznią.' },
      { n: 'powrót do komnaty', r: [0, 300, 100, 640], w: [180, 990], exit: () => go('tomb'), look: 'Tamtędy przyszedłem.' },
      { n: 'inskrypcja strażników', r: [60, 340, 200, 220], w: [300, 980], look: () => { addNote('guards'); act('examine'); return 'Skrajni patrzą do środka szeregu. Drugi patrzy na pielgrzyma przed sobą. Trzeci patrzy na drugiego. Żaden nie odwraca się plecami.'; } },
      { n: 'posągi strażników', r: [330, 420, 1230, 480], w: [960, 1000], look: 'Czterej kamienni strażnicy z włóczniami. Stoją na obrotowych cokołach.', push: () => F.guardsOpen ? 'Stoją tak, jak trzeba.' : puzzle('guards'), use: () => F.guardsOpen ? 'Stoją tak, jak trzeba.' : puzzle('guards'), take: 'Każdy waży tyle co słoń.' },
      F.guardsOpen ? { n: 'pionowy szyb', r: [1640, 250, 240, 570], w: [1720, 1000], look: () => F.ropeUsed ? 'Lina trzyma mocno. Na górze dzień!' : 'Szyb w górę. Wysoko widać niebo, ale ściany są gładkie.', with: { rope: () => { act('use', () => { F.ropeUsed = 1; drop('rope'); fx('rope'); render(); say('hero', 'Hak zaczepił się o krawędź. Trzyma!'); }); return null; } },
        exit: () => F.ropeUsed ? escape() : say('hero', 'Za wysoko. Bez liny się nie wespnę.') }
        : { n: 'kamienne drzwi', r: [1640, 250, 240, 570], w: [1700, 1000], look: 'Drzwi bez klamki. Mechanizm musi być połączony z posągami.', push: 'Ani drgną.', pull: 'Nie ma za co złapać.' }
    ]
  },
  camp2: {
    title: 'Obóz po odkryciu', floor: [800, 1040, 90, 1840], sc: [.78, 1], mood: 'adventure', amb: 'wind', dark: 0, step: 'stepSand', dawn: true,
    from: { guards: [1250, 920, -1] }, start: [1250, 920, -1],
    npcs: () => [{ id: 'lena', x: 860, y: 930, s: .97, svg: lenaSvg }],
    hs: () => [
      { n: 'Dominika', r: [800, 590, 130, 350], w: [1010, 940], npc: 'lena', talk: talkLenaEnd, look: 'Dominika. Wygląda, jakby nie spała całą noc.' },
      Date.now() - (F.trucksT || 0) < 15000
        ? { n: 'odjeżdżające ciężarówki', r: [560, 600, 280, 120], look: 'Ciężarówki Strassa! Odjeżdżają na północ — ze szkatułą.' }
        : { n: 'kurz na horyzoncie', r: [40, 580, 400, 120], look: 'Tuman kurzu na północy. Strass jedzie w stronę wybrzeża.' },
      { n: 'samochód ekspedycji', r: [0, 680, 640, 300], w: [720, 960], look: 'Nasz stary samochód terenowy. Silnik kaszle, ale jeszcze nigdy nas nie zawiódł.',
        use: carGo, open: carGo, push: 'Ma lepsze rzeczy do roboty niż jechać na pych.', take: 'Prędzej on weźmie mnie.' },
      { n: 'zasypane wejście', r: [1290, 330, 380, 470], look: 'Strass zawalił wejście. Nieważne — znam teraz drugie.' },
      { n: 'stół z mapą', r: [560, 770, 280, 70], w: [700, 900], look: 'Mapa doliny. W rogu Marlow narysował drugi krzyżyk. Wcześniej go nie zauważyłem…' }
    ]
  }
};

/* ---------- Skrzynia ---------- */
function openCrate() { act('use', () => { F.crateOpen = 1; drop('key'); fx('metal'); render(); say('hero', 'Kłódka puściła. Łopatka i lina z hakiem — jak znalazł.'); }); return null; }
function takeFromCrate() {
  if (!F.trowelT) return pick('trowel', 'trowelT', F.tabletDug ? 'Mała łopatka. Archeolog bez niej to turysta z kapeluszem.' : 'Mała łopatka. Archeolog bez niej to turysta z kapeluszem. A przy wykopie coś wystaje z piasku — warto to odkopać.');
  if (!F.ropeT) return pick('rope', 'ropeT', 'Lina z hakiem. Zawsze się przydaje.');
  return 'W skrzyni zostały tylko trociny.';
}

/* ---------- DIALOGI ---------- */
function blurQuiz() {
  const wrong = t => ({ t, end: true, lines: [['lena', 'Nie… To było gdzie indziej. Zajrzyj do notatnika i spróbuj jeszcze raz.', 'w']], then: () => { mistakes++; stats(); } });
  dialog('lena', () => [
    wrong('„…idź szkatułą życia…”'),
    { t: '„…idź drogą zachodu, wzdłuż wyschniętej wody, ku górze o dwóch rogach.”', end: true, lines: [['lena', 'Tak! Droga zachodu… wzdłuż wadi, aż pod górę o dwóch rogach. Prosto na krzyżyk Marlowa. Możemy jechać.', 'h'], ['hero', 'Pisałaś to wszystko z pamięci?', 'n'], ['lena', 'Z twojego notatnika. Zostawiłeś go otwartego na stole.', 'h']],
      then: () => { F.blurFix = 1; F.skyHeard = [...(F.skyHeard || [])]; A.sfx('solve'); addNote('reading'); save(); } },
    wrong('„…idź, aż słowo zbudzi Skarabeusza Ra…”'),
    { t: '(Sprawdzę w notatniku)', end: true, lines: [] }
  ]);
}
function talkLena() {
  dialog('lena', () => [
    { t: 'Musimy porozmawiać o Londynie.', if: () => F.lenaTruth && !F.askAngry, lines: [['lena', 'Wciąż jesteś na mnie zły, Adamie?', 'w'], ['hero', 'Trochę. Okłamałaś mnie w moim własnym gabinecie.', 'n'], ['lena', 'Nie okłamałam. Po prostu… nie powiedziałam wszystkiego. Papirus naprawdę zniknął z naszego muzeum. A ty naprawdę jesteś najlepszy.', 'h'], ['hero', 'To drugie mogłaś powiedzieć od razu.', 'h']], then: () => F.askAngry = 1 },
    { t: 'Komu meldujesz o postępach?', if: () => F.lenaTruth && !F.askHale, lines: [['lena', 'Kapitanowi Hale. Jego patrol stacjonuje w Luksorze. Radio w namiocie jest dla niego.', 'n'], ['hero', 'Czyli mamy kawalerię.', 'h'], ['lena', 'Mamy. Przyda nam się — Strass nie przypłynie sam.', 'f']], then: () => F.askHale = 1 },
    { t: 'Pamiętasz, co Strass mówił w dokach?', if: () => F.skyAll, once: 1, lines: [['lena', 'O trzeciej ciężarówce bez świateł? Pamiętam każde słowo.', 'n'], ['lena', 'Jeśli kiedyś coś pojedzie za nami po ciemku — to on. Uważaj na plecy, Adamie.', 'w']] },
    { t: 'Zdjęcie z doków…', if: () => F.photo === 'blur' && !F.blurFix, end: true, lines: [['lena', 'Poruszone. Mam początek: „Gdy Sopdet wschodzi przed słońcem, idź…” — i dalej rozmazana smuga aż do „Oka słońca”.', 'w'], ['lena', 'Longhorn czytał ci ten tekst w Edynburgu. Co tam było?', 'n']], then: () => setTimeout(blurQuiz, 250) },
    { t: 'Widziałaś gazetę?', if: () => F.paperRead, once: 1, lines: () => F.musSeen >= 3 ? [['lena', 'Widziałam. Rysopis pasuje do nas jak ulał. Hale pisze, że Scotland Yard pyta o „rudowłosą kobietę” w ambasadzie w Kairze.', 'w'], ['hero', 'Czyli jak skończymy, to do Anglii raczej nie wracamy.', 'n'], ['lena', 'Raczej nie przez główne wejście.', 'h']]
      : [['lena', 'Widziałam. „Nocne zamieszanie”. Muzeum woli nie przyznawać się, że ktoś chodził po nim całą noc.', 'h'], ['hero', 'Byliśmy ostrożni.', 'n'], ['lena', 'Prawie. Ktoś nas jednak widział — inaczej nie byłoby ani słowa.', 'n']] },
    { t: 'Jak idą tłumaczenia?', lines: [['lena', 'Powoli. Neferkares był dziwnym faraonem. Kazał się pochować ze swoją szkatułą. Podobno zamknął w niej coś, czego bali się nawet kapłani.', 'n'], ['hero', 'Każdy faraon ma jakieś hobby.', 'h'], ['lena', 'Bardzo zabawne, Adamie.', 'f']] },
    { t: 'Potrzebuję klucza do skrzyni z narzędziami.', if: () => !F.keyT, lines: [['lena', 'Dałeś mi go wczoraj, „żeby nie zginął”. Trzymaj.', 'h']], then: () => { F.keyT = 1; give('key'); } },
    { t: 'Co znaczą symbole słońca?', if: () => F.tabletRead && F.noteT && !F.symbols, lines: [['lena', 'Skarabeusz to Chepri — słońce o świcie, to już wiesz z tabliczki.', 'n'], ['lena', 'Dysk słoneczny to Ra w zenicie. A akhet, słońce między dwoma wzgórzami, to horyzont. Zachód. Śmierć słońca.', 'n'], ['hero', 'Narodziny, szczyt, śmierć. Marlow miał rację.', 'h']], then: () => { F.symbols = 1; addNote('symbols'); } },
    { t: 'Co to jest „droga słońca”?', if: () => !(F.tabletRead && F.noteT), lines: () => [
      ['lena', 'Egipcjanie widzieli w słońcu wędrowca: rodzi się rano, w południe stoi najwyżej, a wieczorem umiera za horyzontem. Każda pora miała swój znak.', 'n'],
      ...(!F.noteT ? [['lena', 'Marlow był tu w 1898 roku i coś o tym pisał. Gdzieś przy mapie powinna być jego notatka.', 'n']] : []),
      ...(!F.tabletRead ? [['lena', F.tabletDug ? 'A ta tabliczka, którą znalazłeś? Przyjrzyj się jej dobrze.' : 'Starożytni zostawiali takie znaki na kamieniu. Rozejrzyj się po obozie — piasek tu niejedno chowa.', 'n']] : []),
      ['lena', 'Przynieś mi coś konkretnego, to przeczytam ci resztę znaków.', 'h']] },
    { t: 'Widziałaś ślady butów przy wykopie?', if: () => F.prints && !F.askPrints, lines: [['lena', 'Widziałam. Buty z ćwiekami. W wiosce mówią, że przyjechał tu von Strass z „przyjaciółmi” w mundurach.', 'f'], ['hero', 'Strass. Oczywiście. Ten człowiek ma nos do cudzych odkryć.', 'w']], then: () => { F.askPrints = 1; } },
    { t: 'Wchodzę do środka.', if: () => F.gateOpen, lines: [['lena', 'Idę z tobą. Ktoś musi czytać hieroglify, zanim wpadniesz w pułapkę. Weź lampę.', 'n'], ['hero', 'Panie przodem. Choć w grobowcach raczej ja.', 'h']] },
    { t: 'Na razie to wszystko.', end: true, lines: [['lena', 'Idź już. Słońce nie będzie czekać.', 'h']] }
  ]);
}
function talkLenaEnd() {
  dialog('lena', () => [
    { t: 'Strass ucieka ze szkatułą!', if: () => !F.endA, lines: [['lena', 'Widzę! Pierwsza ciężarówka już rusza na północ, ze skrzynią na pace.', 'f'], ['lena', 'Radio w namiocie wciąż gra — złapałam ich rozmowę: w porcie w Aleksandrii czeka statek. Wypływa o zachodzie słońca.', 'n'], ['hero', 'Jeśli Strass wejdzie na pokład, szkatuła przepadnie na zawsze.', 'w']], then: () => { F.endA = 1; } },
    { t: 'Jak ich dogonimy?', if: () => F.endA && !F.endB, lines: [['lena', 'Samochodem. Stoi tam, przed namiotem — rano zalałam bak do pełna.', 'n'], ['lena', 'Nie jedź główną drogą, tam będą jego ludzie. Stary trakt karawan prowadzi prosto na północ: przez Wąwóz Szakali, mostem nad Nilem, przez Deltę aż do portu.', 'n'], ['lena', 'Musimy ich zatrzymać, zanim dojadą do portu. Nasz samochód jest mniejszy, ale twardy jak skała — taranuj ich, aż zjadą z drogi.', 'f'], ['lena', 'Tylko uważaj na kamienie i dziury, a na moście trzymaj się środka.', 'n'], ['hero', 'Ty czytasz mapę, ja prowadzę.', 'h'], ['lena', 'Umowa stoi. Wsiadaj!', 'h']], then: () => { F.endB = 1; render(); addNote('chase'); } },
    { t: 'Jedźmy! (wsiądź do samochodu)', if: () => F.endB, end: true, lines: [['lena', 'Trzymaj kapelusz!', 'h']], then: () => setTimeout(carGo, 300) },
    { t: 'Na razie to wszystko.', end: true, lines: [['lena', F.endB ? 'Na co czekasz? Samochód stoi przed namiotem!' : 'Adamie, nie ma czasu!', 'f']] }
  ]);
}

/* ---------- Pościg do Aleksandrii ---------- */
function carGo() {
  if (!F.endB) { say('hero', 'Najpierw muszę powiedzieć Dominice, co się stało.'); return null; }
  busy = true; checkpoint('race');
  say('lena', 'Ruszamy! Do Aleksandrii!', () => {
    fx('metal');
    const sc = $('scene'); sc.style.transition = 'opacity .6s'; sc.style.opacity = 0;
    setTimeout(() => {
      RACE.start(r => { F.raceDone = 1; F.raceHits = r.hits; F.raceRams = r.rams; busy = false; go('wreck'); arriveWreck(); });
      sc.style.opacity = 1;
    }, 650);
  });
  return null;
}
function arriveCamp2() {
  F.trucksT = Date.now(); render(); busy = true;
  setTimeout(() => talkSeq([['hero', 'Powietrze! Słońce!', 'h'], ['lena', 'Wyszliśmy… Żyjemy!', 'h'], ['hero', 'A to… ciężarówki Strassa! Odjeżdżają ze szkatułą!', 'w'],
    ...(F.part0 && !F.tel2 ? [['boy', 'Doktor Rawicz! Doktor Rawicz! Telegraf z Edynburga! Biegłem całą drogę!', 'h'], ['hero', 'Longhorn…? Dzięki, mały. Masz piastra.', 'n']] : [])],
    () => { if (F.part0 && !F.tel2) { F.tel2 = 1; give('telegram2'); addNote('longhornTel'); say('hero', '„Nie szkatułę ukryto w grobowcu, lecz klucz do niej… Strass nigdy nie jeździł jednym samochodem. Pilnujcie pleców.” Przeczytam resztę po drodze.'); } busy = false; save(); }), 800);
}

// Dominika w grobowcu: podpowiada jak przycisk „Podpowiedź” (bez liczenia podpowiedzi)
function talkLenaTomb() {
  const h = typeof hint === 'function' ? hint() : '';
  say('lena', F.rivalHere ? '(szeptem) Nie teraz, Adamie…' : h ? 'Myślę, że… ' + h.charAt(0).toLowerCase() + h.slice(1) : 'Idź pierwszy. Ja trzymam lampę.');
}
/* ---------- Przerywnik: rywal ---------- */
function rivalArrives() {
  busy = true;
  setTimeout(() => {
    F.rivalHere = 1; render(); fx('stepStone'); A.setMood('tense');
    act('surprised');
    talkSeq([['rival', 'Doktorze Rawicz. Jak zwykle o krok przede mną. I jak zwykle o krok za późno.'], ['lena', 'Strass… Skąd on się tu wziął?!', 'f'], ['rival', 'Pani doktor. Proszę się nie ruszać — moi ludzie są nerwowi.', 'n'], ['hero', 'Strass. Zgubił pan drogę do muzeum?', 'w']], () => {
      dialog('rival', () => [
        { t: 'Kto tym razem płaci za pańskie wycieczki?', end: true, lines: [['rival', 'Ludzie, którzy wierzą, że przeszłość może zapewnić przyszłość. Ja wierzę w ich pieniądze.', 'm']], then: rivalTakes },
        { t: 'Ta szkatuła należy do muzeum w Kairze.', end: true, lines: [['rival', 'Muzea to cmentarze, doktorze. Ja daję przedmiotom drugie życie.', 'm']], then: rivalTakes },
        { t: '(Schowaj szkatułę za plecami)', end: true, lines: [['hero', 'Jaka szkatuła?', 'h'], ['rival', 'Ta, której złote okucia błyszczą panu zza pleców.', 'm']], then: rivalTakes }
      ], true);
    });
  }, 900);
}
function rivalTakes() {
  busy = true;
  const end = () => {
    act('use', () => {
      drop('crystal');
      talkSeq([['rival', 'Dziękuję. Podziwiam pańską pracę, Rawicz. Szkoda, że nikt jej już nie przeczyta.', 'm'],
        ...(F.curse ? [['hero', 'Czytał pan inskrypcję na sarkofagu?', 'w'], ['rival', 'Przesądy, doktorze. Zostawiam je panu.', 'm']] : []),
        ['rival', 'Zawalić schody.']], () => {
        F.rivalHere = 0; F.sealed = 1; render(); fx('rumble'); shake();
        talkSeq([['lena', 'Zasypał nas! Adamie, jesteśmy tu zamknięci…', 'f'], ['hero', 'Świetnie. Po prostu świetnie.', 'w'], ['hero', 'Kapłani nie zamykali się tu na wieczność. Musieli mieć drugie wyjście.', 'n'], ['lena', 'Malowidło kapłana… On sięga do czegoś pod sklepieniem. Spójrz.', 'n']], () => { busy = false; save(); });
      });
    });
  };
  talkSeq([['rival', 'Proszę mi go oddać. Moi przyjaciele nie są tak cierpliwi jak ja.']], end);
}

/* ---------- Finał: ucieczka (dokumentacja, akt IV) ---------- */
function escape() {
  busy = true; A.setMood('tense');
  say('hero', 'W górę! Zanim wszystko się zawali!', () => {
    fx('rumble'); shake(); debris(true);
    climb(() => { debris(false); busy = false; go('camp2'); arriveCamp2(); });
  });
}

/* =====================================================================
   CZĘŚĆ III — Dolina Królów
   ===================================================================== */
Object.assign(ITEMS, {
  vmap: { n: 'mapa z szkatuły', d: 'Papirus ze szkatuły: mapa Doliny Królów z sześcioma znakami i trzema wskazówkami kapłanów.' },
  shovel: { n: 'szpadel', d: 'Porządny szpadel z bagażnika. Z nim kopanie to czysta przyjemność. Prawie.' },
  scarab: { n: 'Skarabeusz Ra', d: 'Skarabeusz z zielonego kamienia, wielki jak dłoń. Jest ciepły, jakby żył.' }
});
Object.assign(NOTES, {
  box: '<b>Szkatuła:</b> „Słońce umiera na horyzoncie, przez noc prowadzi je Oko, a o świcie rodzi się na nowo.” Trzy symbole: akhet, oko, skarabeusz?',
  vmap: '<b>Mapa ze szkatuły:</b> 1) „Kop tam, gdzie o zachodzie słońca kładzie się cień Rogu.” 2) „Nie w łożu wadi — woda deszczu zabierze wszystko.” 3) „Między dwoma królami, którzy patrzą sobie w oczy.”',
  scarab: '<b>Skarabeusz Ra:</b> kamień mocy, który według kapłanów zmienia bieg słońca i losy ludów. Szuka go Strass — i jego mocodawcy w Berlinie, na rozkaz samego Hitlera.'
});

ROOMS.valley = {
  title: 'Dolina Królów', floor: [800, 1040, 90, 1840], sc: [.78, 1], mood: () => F.boxOpen ? 'explore' : 'adventure', amb: 'wind', dark: 0, step: 'stepSand',
  from: { camp2: [720, 960, 1] }, start: [720, 960, 1],
  npcs: () => [{ id: 'lena', x: 860, y: 940, s: .97, svg: lenaSvg }],
  hs: () => [
    { n: 'Dominika', r: [800, 600, 130, 350], w: [1000, 950], npc: 'lena', talk: talkLenaValley, look: 'Dominika wpatruje się w szkatułę jak w list miłosny.' },
    { n: 'płaski głaz', r: [980, 840, 300, 100], w: [1130, 970], look: () => F.boxOpen ? 'Otwarta szkatuła i rozwinięty papirus.' : 'Płaski, gładki głaz. Idealny stół dla archeologa.',
      with: { crystal: () => puzzle('box'), vmap: () => puzzle('vmap') }, use: () => has('crystal') ? puzzle('box') : has('vmap') ? puzzle('vmap') : 'Wygodny głaz. I tyle.' },
    { n: 'samochód ekspedycji', r: [0, 680, 620, 300], w: [700, 960], look: 'Nasz dzielny samochód. W bagażniku wozimy sprzęt.',
      open: () => F.shovelT ? 'W bagażniku zostały tylko puste kanistry.' : pick('shovel', 'shovelT', 'Szpadel! Teraz możemy kopać naprawdę.'),
      take: () => F.shovelT ? 'W bagażniku zostały tylko puste kanistry.' : pick('shovel', 'shovelT', 'Szpadel! Teraz możemy kopać naprawdę.') },
    { n: 'szczyt Róg', r: [200, 160, 460, 480], look: 'Piramidalny szczyt nad doliną. Miejscowi nazywają go Rogiem. Faraonowie chcieli spoczywać w jego cieniu.' },
    { n: 'zachodzące słońce', r: [60, 540, 180, 160], look: 'Słońce zachodzi na zachodzie — tam, za Rogiem. Cienie wydłużają się na wschód.' },
    { n: 'wejścia do grobowców', r: [830, 480, 980, 240], look: 'Grobowce królów wykute w skale. Większość splądrowano tysiące lat temu.' },
    F.digSpot && !F.dug && { n: 'miejsce z mapy', r: [1440, 780, 220, 150], w: [1400, 960], look: 'Tu, pod skalną półką, między dwoma grobami. Tu trzeba kopać.',
      with: { shovel: digIt, trowel: () => 'Łopatką kopałbym do Bożego Narodzenia. W samochodzie mamy szpadel.' },
      use: () => has('shovel') ? digIt() : 'Gołymi rękami? W samochodzie mamy szpadel.' },
    F.dug && { n: 'odkopane schody', r: [1430, 780, 250, 150], w: [1420, 960], exit: enterScorp, look: 'Schody w dół, w ciemność. Z dołu ciągnie chłodem… i coś szeleści.' }
  ].filter(Boolean)
};

ROOMS.amen = {
  title: 'Komora grobowa Amenhotepa', floor: [860, 1040, 300, 1800], sc: [.82, 1], mood: () => F.ambush && !F.beam ? 'tense' : 'triumph', amb: 'torch', dark: .25, step: 'stepStone',
  from: { valley: [380, 950, 1] }, start: [380, 950, 1],
  // rozdział „Komora Amenhotepa” zapisuj tylko przed zasadzką (dalsze etapy mają własne rozdziały)
  noCp: () => !!F.ambush,
  npcs: () => !F.ambush ? [{ id: 'lena', x: 560, y: 960, s: .97, svg: lenaSvg }]
    : [{ id: 'soldier', x: 150, y: 900, s: .86, svg: soldierSvg }, { id: 'soldier2', x: 400, y: 930, s: .9, svg: soldierSvg },
      { id: 'lena', x: 470, y: 960, s: .97, svg: lenaSvg },
      F.burnt ? { id: 'ash', x: 1300, y: 960, s: .96, svg: ashSvg } : { id: 'rival', x: F.handed ? 1300 : 760, y: 950, s: .96, svg: F.burning ? rivalBurnSvg : F.beam ? rivalGlowSvg : F.handed ? (x, y, s) => rivalSvg(x, y, s, 1) : rivalSvg }],
  hs: () => [
    { n: 'Dominika', r: F.ambush ? [410, 620, 130, 350] : [500, 620, 130, 350], w: F.ambush ? [640, 960] : [720, 960], npc: 'lena', talk: F.ambush ? talkLenaHeld : talkLenaAmen,
      look: F.ambush ? 'Żołnierz trzyma Dominikę za ramię. Dominika patrzy na mnie, potem znacząco w górę, na ściany.' : 'Dominika nie może oderwać wzroku od malowideł.' },
    F.burnt && { n: 'popiół', r: [1150, 880, 200, 100], look: 'Kupka popiołu i nadpalony biały kapelusz. Tyle zostało z Ericha von Strassa.' },
    F.ambush && !F.burnt && { joke: { open: 'Zamknięty na cztery spusty. Od dzieciństwa.', push: 'Za nim stoi sześciu żołnierzy. Nie pchajmy losu.', take: 'Strassa? Do muzeum? Nikt by nie przyszedł go oglądać.' }, n: 'Erich von Strass', r: F.handed ? [1180, 600, 140, 360] : [690, 600, 140, 360], w: F.handed ? [1060, 960] : [900, 960], npc: 'rival', talk: talkStrassWait,
      look: F.handed ? 'Strass stoi przy piedestale ze skarabeuszem w dłoniach. Czeka na pierwszy promień.' : 'Erich von Strass. Pistolet w dłoni, uśmiech na twarzy.' },
    F.ambush && { n: 'żołnierze', r: [60, 600, 400, 330], look: 'Dwóch żołnierzy w drzwiach. Celują we mnie, ale ciągle zerkają na sufit. Boją się tego miejsca.', talk: 'Nie wyglądają na rozmownych.' },
    { n: 'sarkofag Amenhotepa', r: [540, 650, 560, 230], w: [820, 950], look: 'Sarkofag z czerwonego kamienia. W kartuszu: Amenhotep, strażnik skarabeusza.', open: 'Nie zakłócę spoczynku króla.', push: 'Waży więcej niż nasz samochód.', joke: { take: 'Waży pół tony i jest zajęty.', talk: 'Dzień dobry, Wasza Wysokość. …Jak zwykle małomówny.' } },
    { n: 'Oko Horusa nad wejściem', r: [100, 200, 150, 110], look: 'Złote Oko Horusa nad wejściem do komory. „Przez noc prowadzi je Oko…” — napis ze szkatuły.' },
    { n: 'brązowe lustra', r: [1720, 200, 120, 120], w: [1600, 960], look: lookMirrors, use: useMirrors, push: useMirrors, pull: useMirrors },
    { n: 'brązowe lustro', r: [1000, 190, 120, 100], w: [1060, 960], look: lookMirrors, use: useMirrors, push: useMirrors, pull: useMirrors },
    { n: 'brązowe lustro przy wejściu', r: [370, 190, 120, 100], w: [700, 960], look: lookMirrors, use: useMirrors, push: useMirrors, pull: useMirrors },
    { n: 'malowidła', r: [100, 300, 1720, 230], look: () => { act('examine'); if (F.ambush) { addNote('mirrors'); return 'Kapłani przesuwają wielkie brązowe tarcze po prowadnicach i kierują nimi promień słońca. A na końcu — człowiek, który sięga po skarabeusza, płonie jak pochodnia.'; } return 'Wędrówka słońca przez dwanaście godzin nocy. Na końcu skarabeusz wypycha nowe słońce na niebo.'; } },
    { n: F.scarabT ? 'pusty piedestał' : 'skarabeusz na piedestale', r: [1390, 560, 220, 320], w: [1360, 960], look: () => F.scarabT ? 'Pusty piedestał. Smuga światła pada już tylko na kurz.' : F.handed ? 'Skarabeusz znowu leży na piedestale. Strass stoi tuż obok.' : 'Skarabeusz z zielonego kamienia, wielki jak dłoń. Pulsuje światłem.',
      take: () => F.handed ? 'Strass trzyma rękę na pistolecie. Nie teraz.' : F.scarabT ? 'Już go mam.' : (takeScarab(), null) }
  ].filter(Boolean)
};

function fadeScene(cb) {
  const sc = $('scene'); sc.style.transition = 'opacity .6s'; sc.style.opacity = 0;
  setTimeout(() => { cb(); sc.style.opacity = 1; }, 650);
}
function chapterCard(top, title) {
  const d = document.createElement('div'); d.className = 'chap'; d.innerHTML = `<small>${top}</small><b>${title}</b>`;
  $('scene').appendChild(d); setTimeout(() => d.remove(), 4200);
}
function arriveValley() {
  if (!F.boxOpen && !INV.includes('crystal')) INV.push('crystal');
  go('valley'); chapterCard('Część III', 'Dolina Królów'); busy = true;
  setTimeout(() => talkSeq([['hero', 'Dolina Królów. Nigdy nie wygląda tak pięknie jak o zachodzie.', 'h'], ['lena', 'Adamie… szkatuła. Coś w niej grzechocze, a na wieku jest napis. Otwórzmy ją, zanim zrobi się ciemno.', 'n'], ['hero', 'Połóżmy ją na tym płaskim głazie.', 'n']], () => { busy = false; save(); }), 1500);
}
function talkLenaValley() {
  dialog('lena', () => [
    { t: 'Jak otworzyć szkatułę?', if: () => !F.boxOpen, lines: [['lena', 'Na wieku jest napis: „Słońce umiera na horyzoncie, przez noc prowadzi je Oko, a o świcie rodzi się na nowo.”', 'n'], ['lena', 'Trzy symbole, Adamie. Pamiętasz panel przy wejściu do grobowca? Tym razem to droga słońca przez noc.', 'n']], then: () => addNote('box') },
    { t: 'Longhorn przysłał telegram.', if: () => has('telegram2'), once: 1, lines: [['lena', '„Klucz, nie szkatuła”… Więc Strass wiózł pudełko, którego nie umiał otworzyć.', 'n'], ['lena', 'A „drogą słońca przez noc” — to jest dokładnie napis na wieku. Profesor wie więcej, niż mówi.', 'h'], ['hero', 'Profesor zawsze wie więcej. Dlatego leży w szpitalu.', 'w']] },
    { t: 'Pamiętasz „drogę zachodu” z papirusu?', if: () => F.part0 && F.boxOpen && !F.digSpot, once: 1, lines: [['lena', '„Idź drogą zachodu, wzdłuż wyschniętej wody, ku górze o dwóch rogach.” Góra o dwóch rogach — to Róg nad doliną!', 'h'], ['lena', 'A droga zachodu… o zachodzie słońca. Tam, gdzie wtedy pada cień.', 'n']] },
    { t: 'Strass wie o tobie więcej, niż ja. Kim jesteś naprawdę?', if: () => F.cairo && F.lenaTruth && F.trustLena === undefined, end: true, lines: [['lena', '…', 'w'], ['lena', 'Adamie. Wiem, że masz prawo pytać.', 'w']], then: () => setTimeout(askLenaPast, 250) },
    { t: 'Co to za miejsce?', lines: [['lena', 'Dolina Królów. Ponad sześćdziesiąt grobowców faraonów — i co najmniej jeden, którego nikt jeszcze nie znalazł.', 'n'], ['hero', 'Lubię takie statystyki.', 'h']] },
    { t: 'Obejrzyjmy jeszcze raz mapę.', if: () => F.boxOpen && !F.digSpot, end: true, lines: [['lena', 'Rozwijam papirus.', 'n']], then: () => setTimeout(() => puzzle('vmap'), 200) },
    { t: 'Gdzie mamy kopać?', if: () => F.digSpot && !F.dug, lines: [['lena', 'Pod skalną półką, przy chorągiewce. Szpadel jest w bagażniku samochodu.', 'n']] },
    { t: 'Na razie to wszystko.', end: true, lines: [['lena', 'Pospiesz się. Słońce nie będzie czekać — ani Strass.', 'f']] }
  ]);
}
function boxOpened() {
  F.boxOpen = 1; drop('crystal'); give('vmap'); addNote('scarab'); render(); act('surprised'); busy = true;
  talkSeq([['hero', 'Wieko się podnosi… W środku papirus!', 'h'],
    ['lena', 'To mapa. Mapa tej doliny! Posłuchaj: „Tu spoczywa Amenhotep, strażnik Skarabeusza Ra — kamienia, który zmienia bieg słońca i losy ludów.”', 'n'],
    ['hero', 'Kamień mocy. Teraz rozumiem, czemu Strass tak się uparł.', 'w'],
    ['lena', 'W Berlinie szukają takich przedmiotów. Mówi się, że sam Hitler kazał zbierać „artefakty mocy”. Strass pracuje dla jego ludzi.', 'f'],
    ['hero', 'Więc musimy znaleźć skarabeusza pierwsi. Obejrzyjmy mapę.', 'w']], () => { busy = false; save(); puzzle('vmap'); });
}
function digIt() {
  act('dig', () => { fx('dig'); act('dig', () => { F.dug = 1; fx('rumble'); shake(); render(); act('surprised'); say('hero', 'Stopnie! Schody w dół, wykute w skale!'); save(); }); });
  return null;
}
function enterScorp() {
  busy = true; checkpoint('scorp');
  talkSeq([['lena', 'Słyszysz ten szelest? Skorpiony. Idę zaraz za tobą — z apteczką.', 'f']], () => fadeScene(() => {
    SCORP.start(r => { F.scorpDone = 1; F.stings = r.stings; F.marlowFound = r.marlow ? 1 : 0; if (r.marlow) give('mnotes'); busy = false; if (!F.useO) { if (!NOTEBOOK.includes('reading')) NOTEBOOK.push('reading'); PZ.sundoor(() => { go('amen'); arriveAmen(); }); } else { go('amen'); arriveAmen(); } });
  }));
}
function arriveAmen() {
  busy = true;
  setTimeout(() => talkSeq([['hero', 'Komora grobowa Amenhotepa… Nikt tu nie wchodził od trzech tysięcy lat.', 'h'], ['lena', 'Adamie, spójrz — na piedestale, w smudze światła!', 'f']], () => { busy = false; save(); }), 900);
}
function talkLenaAmen() {
  dialog('lena', () => [
    { t: 'Co przedstawiają malowidła?', lines: [['lena', 'Nocną wędrówkę słońca. Kapłani wierzyli, że bez skarabeusza słońce nie wstałoby rano.', 'n'], ['lena', 'A ten, kto trzyma Skarabeusza Ra, decyduje, komu słońce wstanie, a komu zajdzie na zawsze.', 'f']] },
    { t: 'Na razie to wszystko.', end: true, lines: [['lena', 'Tylko ostrożnie z tym piedestałem.', 'n']] }
  ]);
}
function takeScarab() {
  busy = true;
  act('pickup', () => {
    F.scarabT = 1; give('scarab'); render(); fx('take'); act('examine');
    talkSeq([['hero', 'Ciepły… jakby żył.', 'h'],
      ['lena', 'Skarabeusz Ra. Kamień, który według kapłanów zmienia bieg słońca — i losy ludów.', 'n'],
      ['hero', 'I właśnie dlatego Hitler chce go mieć.', 'w']], ambush);
  });
}

/* =====================================================================
   CZĘŚĆ IV — Świt
   ===================================================================== */
Object.assign(ITEMS, { mnotes: { n: 'notes Marlowa', d: 'Notes w skórzanej oprawie, podpisany „H. Marlow, 1898”. Ostatnie strony pisane drżącą ręką.' } });
Object.assign(NOTES, {
  ray: '<b>Strass:</b> komora to zegar słoneczny. O świcie promień przez szczelinę we wschodniej ścianie trafia w piedestał — skarabeusz ma „przywitać pierwszy promień w rękach tego, kto będzie rządził światem”.',
  mirrors: '<b>Malowidła:</b> kapłani przesuwali brązowe lustra po prowadnicach. Legenda: „Pierwszy promień Ra, trzykroć odbity od świętego brązu, wstąpi do serca skarabeusza od strony południa.” Na ostatnim obrazie człowiek trzyma skarabeusza w promieniu — i znika w ogniu.',
  sunpower: '<b>Moc skarabeusza:</b> kryształ skarabeusza skupia światło słońca jak soczewka. Kapłani pokazywali nim ludowi swoją moc — „sąd Ra”. Skazany musiał o świcie trzymać kamień w promieniu… i spłonął. To nie czary, tylko skupione słońce.',
  eyeShut: '<b>Dominika (szeptem):</b> rób, co każe Strass — ustaw lustra według legendy. Na malowidłach kapłani nigdy sami nie trzymają kamienia w promieniu. Gdy promień zaświeci — zamknij oczy.',
  marlow: '<b>Notes Marlowa (1898), ostatni wpis:</b> „Doszedłem do strażnika. Skorpiony są wszędzie, surowica się skończyła. Nie wyniosę kamienia — i dobrze. Kto znajdzie ten notes: niech skarabeusz zostanie przy królu. Słońce nie potrzebuje nowego pana.”'
});
WHO.brit = { n: 'kpt. Hale', c: '#cfe4ff' };

function ambush() {
  busy = true; fx('stepStone'); setTimeout(() => fx('stepStone'), 300);
  F.ambush = 1; A.setMood('tense'); render(); shake(); act('surprised'); checkpoint('ambush');
  setTimeout(startAmbush, 700);
}
function startAmbush() {
  busy = true;
  talkSeq([['rival', 'Brawo, doktorze Rawicz. Brawo. Zaprowadził mnie pan dokładnie tam, gdzie chciałem.', 'm'],
    ['lena', 'Adamie… przepraszam. Wyszli z ciemności, zanim zdążyłam krzyknąć.', 'f'],
    ...(F.part0 && F.lenaTruth ? [['rival', 'Panna Sowińska już kiedyś mi coś ukradła. W Berlinie, w trzydziestym piątym. Kopie moich listów. Tym razem nie zdąży.', 'm']] : []),
    ['rival', 'Proszę mi oddać skarabeusza. Moi przyjaciele z Berlina nie są tak cierpliwi jak ja.', 'n']], () => dialog('rival', strassOpts, true));
}
function strassOpts() {
  return [
    { t: 'Skąd pan się tu wziął? Zatrzymaliśmy pański konwój.', if: () => !F.askFollow, lines: [['rival', 'Zatrzymał pan dwie ciężarówki. Trzecia jechała za panem z wyłączonymi światłami aż od Aleksandrii.', 'm'], ...(has('telegram2') && !F.skyAll ? [['hero', 'Longhorn mnie ostrzegał: „Strass nigdy nie jeździ jednym samochodem”. A ja myślałem o skarabeuszu.', 'w']] : []), ...(F.skyAll ? [['hero', '„Trzecia zawsze bez świateł, sto metrów za konwojem.” Słyszałem to na dachu w Londynie… i zapomniałem.', 'w'], ['rival', 'Podsłuchiwał pan? Na dachu, w deszczu? Doktorze, jestem pod wrażeniem.', 'm']] : []), ['rival', 'Oddałem panu szkatułę, bo i tak nie umiałem jej otworzyć. Pan umiał. Dziękuję.', 'm']], then: () => F.askFollow = 1 },
    { t: 'Dla kogo pan naprawdę pracuje?', if: () => !F.askBerlin, lines: [['rival', 'Dla ludzi, którzy myślą o następnym tysiącleciu. W Berlinie zbiera się „artefakty mocy”. Rozkaz przyszedł z samej góry.', 'n'], ['hero', 'Czyli od Hitlera. Zawsze miał pan kiepski gust, Strass.', 'w']], then: () => F.askBerlin = 1 },
    { t: 'Czego pan właściwie chce od tego kamienia?', if: () => !F.askRay, lines: [['rival', 'Ta komora to zegar słoneczny, doktorze. O świcie promień przez szczelinę w ścianie trafia prosto w piedestał.', 'n'], ['rival', 'Skarabeusz ma przywitać pierwszy promień słońca w rękach tego, kto będzie rządził światem. Do świtu zostało niewiele.', 'm']], then: () => { F.askRay = 1; addNote('ray'); } },
    { t: 'Getynga. Pamięta pan jeszcze profesora Kellermanna?', if: () => F.part0 && !F.askGott, lines: [['rival', 'Kellermann wybrał pana. Ja dostałem list z podziękowaniem i radę, żebym „poszukał sobie innego zajęcia”.', 'm'], ['rival', 'Poszukałem. Dziś to ja wybieram, kto kopie, a kto pakuje skrzynie.', 'n'], ['hero', 'Więc o to chodzi. O stypendium sprzed dziesięciu lat.', 'w'], ['rival', 'Chodzi o to, że miałem rację, doktorze. Tylko nikt nie chciał słuchać.', 'm']], then: () => F.askGott = 1 },
    { t: 'Co Berlin może mi zaoferować?', if: () => F.askBerlin && !F.askOffer, lines: [['rival', 'Własne wykopaliska. Dziesięć lat, bez rektorów, bez komisji, bez proszenia o każdego dolara.', 'n'], ['rival', 'Dolina Królów, Saqqara, Amarna — co pan zechce. Wystarczy, że skarabeusz poleci do Berlina.', 'm'], ['hero', 'Kusząca oferta. Szkoda, że płaci się za nią czyimś krajem.', 'w'], ['rival', 'Wszyscy płacą czymś, doktorze. Pan płaci tym, że nikt pana nie słucha.', 'n']], then: () => F.askOffer = 1 },
    { t: 'Puść Dominikę, to porozmawiamy.', if: () => !F.askLena, lines: [['rival', 'Pani doktor zostanie z nami. Do świtu. Potem wszyscy będziemy mogli porozmawiać — jak cywilizowani ludzie.', 'n'], ...(F.lenaTruth ? [['rival', 'Choć znając panią porucznik, ona i tak ma w zanadrzu plan B. Zawsze ma.', 'h']] : []), ['lena', 'Nie słuchaj go, Adamie!', 'f']], then: () => F.askLena = 1 },
    { t: 'Dobrze. Oto skarabeusz. Tylko nie róbcie krzywdy Dominice.', if: () => F.askRay, end: true, lines: [['rival', 'Rozsądny wybór. Proszę go położyć na piedestale… nie, wolę sam.', 'm']], then: handOver }
  ];
}
function handOver() {
  drop('scarab'); F.scarabT = 0; F.handed = 1; render(); fx('metal'); busy = true;
  talkSeq([['rival', 'Wraca na swoje miejsce. Za kilka minut słońce wzejdzie, a pierwszy promień trafi tutaj. Prosto w moje ręce.', 'm'],
    ['rival', 'Ale sam promień przez szczelinę to za mało. Malowidła mówią o trzech brązowych lustrach. Pan je ustawi, doktorze — dokładnie tak, jak mówi legenda.', 'n'],
    ['rival', 'Jeśli promień nie trafi w skarabeusza… pani doktor zostanie tu z królem. Na zawsze.', 'm'],
    ['lena', 'Adamie, nie słuchaj go!', 'f'],
    ['hero', 'Dobrze, Strass. Ustawię je. Ale niech pan spojrzy na ostatnie malowidło: ten, kto trzyma skarabeusza w promieniu…', 'w'],
    ['rival', 'Przesądy, doktorze. Lustra. Do roboty.', 'n']], () => { busy = false; addNote('mirrors'); checkpoint('mirror'); save(); });
}
function talkStrassWait() {
  dialog('rival', () => [
    { t: 'Co pan zrobi, kiedy słońce wzejdzie?', lines: [['rival', 'Przywitam pierwszy promień ze skarabeuszem w rękach — jak faraonowie. A potem zabiorę go do Berlina.', 'm']] },
    { t: 'Niech pan go odłoży, Strass. Malowidła ostrzegają.', lines: [['rival', 'Malowidła malowali kapłani, żeby straszyć chłopów. Ja się nie boję obrazków.', 'n'], ['hero', 'Ostrzegałem pana.', 'w']] },
    { t: '(Odejdź)', end: true, lines: [['rival', 'Proszę się nie oddalać. Moi ludzie są nerwowi.', 'n']] }
  ]);
}
function talkLenaHeld() {
  if (!F.handed) return 'Dominika kręci głową. Nie teraz.';
  dialog('lena', () => [
    { t: '(szeptem) Dominika, lustra…', lines: [['lena', '(szeptem) Zrób, co każe. Ustaw je według legendy — trzy odbicia, promień od południa.', 'f'], ['lena', '(szeptem) Spójrz na malowidła: kapłani nigdy sami nie trzymają kamienia w promieniu. Robią to tylko skazańcy. Strass tego nie widzi.', 'n'], ['lena', '(szeptem) Kiedy promień zaświeci — zamknij oczy. Żołnierze gapią się prosto w lustra.', 'f']], then: () => { addNote('eyeShut'); addNote('mirrors'); } },
    { t: '(szeptem) Trzymaj się.', end: true, lines: [['lena', '(szeptem) Ty też. I pospiesz się — niebo w szczelinie już jaśnieje.', 'f']] }
  ]);
}
function lookMirrors() {
  if (!F.ambush) return 'Brązowe tarcze w niszach ścian. Wypolerowane jak lustra. Ciekawe, do czego służyły.';
  if (!F.handed) return 'Trzy brązowe lustra w niszach. Teraz nie mogę się ruszyć — Strass patrzy.';
  addNote('mirrors'); return useMirrors();
}
function useMirrors() {
  if (F.beam) return 'Mechanizm luster już zadziałał.';
  if (!F.handed) return 'Strass nie spuszcza mnie z oka. Najpierw muszę coś zrobić ze skarabeuszem.';
  F.mirrorOpen = (F.mirrorOpen || 0) + 1; return puzzle('mirror');
}
function finale() {
  busy = true; A.setMood('triumph');
  talkSeq([['rival', 'Świta! Pierwszy promień… Skarabeuszu, jesteś mój!', 'm'], ['hero', 'Dominika — oczy!', 'w']], () => {
    F.beam = 1; render(); fx('fire'); shake();
    const fl = document.createElement('div'); fl.className = 'flash'; $('scene').appendChild(fl); setTimeout(() => fl.remove(), 2600);
    setTimeout(() => fx('fire'), 900); setTimeout(() => fx('rumble'), 1800);
    talkSeq([['soldier', 'Moje oczy! Nic nie widzę!', 'n'],
      ['soldier2', 'Wszystko białe! Jestem ślepy!', 'n'],
      ['rival', 'Czuję… czuję tę moc! Płynie przez moje ręce!', 'm'],
      ['rival', 'Jestem bogiem! JESTEM BOGIEM!', 'm']], () => {
      // kilka sekund w promieniu — kryształ rozgrzewa się do białości
      // dopiero teraz kryształ zamienia światło w ogień: krzyk i płomienie
      F.burning = 1; render(); fx('fire'); shake(); setTimeout(() => fx('fire'), 500); setTimeout(() => { fx('fire'); shake(); }, 1100);
      const t0b = Date.now();
      talkSeq([['rival', 'Gorący… Za gorący! Nie mogę go puścić! AAAAAA!', 'n'],
        ['lena', 'Strass, puść go! Puść!', 'f']], () => setTimeout(() => {
      F.burning = 0; F.burnt = 1; F.scarabT = 1; give('scarab'); render(); act('pickup'); addNote('sunpower');
      talkSeq([['hero', '(Blask gaśnie. Tam, gdzie stał Strass, zostały tylko popiół, smuga dymu… i skarabeusz na posadzce.)', 'w'],
        ['lena', 'On… spłonął. Trzymał go w samym promieniu. Jak na ostatnim malowidle.', 'f'],
        ['hero', 'Kryształ skarabeusza skupia słońce jak szkło powiększające. Trzy lustra zbierają pierwszy promień, a kamień robi z niego ogień.', 'n'],
        ['lena', 'Czyli żadne czary. Kapłani pokazywali ludowi moc Ra — a tak naprawdę moc słońca w krysztale.', 'n'],
        ['hero', 'I swoją własną. Kto im się sprzeciwił, musiał o świcie wziąć skarabeusza w ręce. „Sąd Ra”. Strass sam poprosił o wyrok.', 'w'],
        ['lena', 'Adamie, ściany się ruszają! Lustra uruchomiły mechanizm — komora się zamyka!', 'f'],
        ['hero', 'Owinę skarabeusza chustą — jeszcze parzy. Biegiem!', 'h']], () => { fx('rumble'); shake(); startEscape(); });
      }, Math.max(0, 5600 - (Date.now() - t0b)))); // płomienie muszą zdążyć się dopalić
    });
  });
}
function startEscape() {
  busy = true; checkpoint('escape');
  fadeScene(() => ESCAPE.start(r => { F.escDone = 1; F.escHits = r.hits; busy = false; go('epilog'); arriveEpilog(); }));
}

ROOMS.epilog = {
  title: 'Świt nad Doliną Królów', scene: 'valley', dawn: true, floor: [800, 1040, 90, 1840], sc: [.78, 1], mood: 'triumph', amb: 'wind', dark: 0, step: 'stepSand',
  from: {}, start: [1180, 960, -1],
  npcs: () => [{ id: 'lena', x: 1000, y: 950, s: .97, svg: lenaSvg }, { id: 'brit', x: 1400, y: 930, s: .92, svg: britSvg },
    { id: 'blind1', x: 1560, y: 945, s: .86, svg: (x, y, s) => blindSoldierSvg(x, y, s, 0) }, { id: 'tommy1', x: 1660, y: 925, s: .88, svg: (x, y, s) => britSvg(x, y, s, { rifle: 1 }) },
    { id: 'blind2', x: 1760, y: 955, s: .86, svg: (x, y, s) => blindSoldierSvg(x, y, s, 1) }, { id: 'tommy2', x: 1860, y: 930, s: .88, svg: (x, y, s) => britSvg(x, y, s, { rifle: 1 }) }],
  hs: () => [
    { n: 'Dominika', r: [940, 600, 130, 350], w: [1140, 960], npc: 'lena', talk: () => F.choice ? 'Dominika się uśmiecha. Wszystko już powiedziane.' : finalChoice(), look: 'Dominika, cała w pyle, z notesem Marlowa w dłoni. Nigdy nie wyglądała piękniej.' },
    { n: 'kapitan Hale', r: [1350, 560, 110, 380], look: 'Kapitan Hale. Korkowy hełm, wąsik i spokój człowieka, który widział już niejedną pustynię.', talk: 'Kapitan Hale salutuje. — Dobra robota, doktorze.' },
    { n: 'oślepieni żołnierze Strassa', r: [1500, 580, 110, 370], look: 'Dwaj żołnierze Strassa. Jeden trze oczy, drugi maca powietrze. Wciąż widzą tylko jasne plamy.', talk: 'Żołnierz tylko kręci głową. Nie widzi, kto do niego mówi.' },
    { n: 'oślepiony żołnierz', r: [1710, 580, 110, 370], look: 'Drugi żołnierz Strassa wyciąga rękę przed siebie, jakby szukał ściany na środku pustyni.', talk: '„Wer ist da?” — mruga bezradnie.' },
    { n: 'brytyjscy żołnierze', r: [1615, 560, 90, 380], look: 'Szeregowi z patrolu Hale. Karabiny na ramieniu, oczy na jeńcach.', talk: 'Żołnierz salutuje. — Sir!' },
    { n: 'zasypane wejście', r: [1430, 820, 250, 120], look: 'Piasek zasypał schody. Komora Amenhotepa znów śpi.' },
    { n: 'samochód ekspedycji', r: [0, 680, 620, 300], look: 'Nasz dzielny samochód. Przeżył więcej niż niejeden archeolog.' }
  ].filter(Boolean)
};
function arriveEpilog() {
  busy = true; chapterCard('Epilog', 'Świt nad doliną');
  if (!has('mnotes')) give('mnotes'); addNote('marlow');
  setTimeout(() => talkSeq([
    ['hero', 'Świt… Nigdy nie cieszyłem się tak bardzo na widok słońca.', 'h'],
    ['lena', 'Patrol! Mówiłam ci, że radio w obozie się przyda.', 'h'],
    ...(F.lenaTruth ? [['brit', 'Pani porucznik. Melduję patrol na miejscu.', 'n'], ['hero', 'Pani porucznik… Wiedziałem.', 'h'], ['lena', 'Nie wiedziałeś.', 'h']] : []),
    ['brit', 'Kapitan Hale, patrol Jego Królewskiej Mości. Tych dwóch wyczołgało się za wami z piasku — ślepi jak krety. Gdzie jest ich szef, von Strass?', 'n'],
    ['hero', 'Chciał, żeby skarabeusz przywitał pierwszy promień słońca w jego rękach. Przywitał.', 'w'],
    ['lena', 'Został w komorze. Z tego, co zostało, nie złoży już raportu w Berlinie.', 'f'],
    ['brit', 'Rozumiem. W raporcie napiszę: „wypadek w trakcie rabunku”.', 'n'],
    ['lena', `Adamie… ${F.marlowFound ? 'notes, który znaleźliśmy' : 'wzięłam notes'} przy szkielecie w korytarzu. To Marlow. Posłuchaj ostatniego wpisu:`, 'n'],
    ['lena', '„Nie wyniosę kamienia — i dobrze. Kto znajdzie ten notes: niech skarabeusz zostanie przy królu. Słońce nie potrzebuje nowego pana.”', 'n'],
    ['hero', 'Marlow doszedł tu przed nami. Pół wieku temu. I nikomu nie zdradził tajemnicy.', 'w'],
    ...(F.trustLena === 1 ? [['lena', 'Obiecałam ci coś w dolinie. Breslau, profesor Hartmann, jego zbiory… Strass pakował je osobiście, w trzydziestym czwartym.', 'n'], ['lena', 'Wstąpiłam do wywiadu, żeby je odzyskać. A potem poznałam archeologa, który nie zadaje pytań, kiedy nie trzeba.', 'h'], ['hero', 'Zadaję. Tylko nie od razu.', 'h']]
      : F.trustLena === 0 ? [['lena', 'Powiedziałam ci wszystko w dolinie. Nie musisz już na mnie tak patrzeć.', 'w'], ['hero', 'Patrzę, bo się martwię.', 'n'], ['lena', 'Wiem. To właśnie jest najgorsze.', 'w']] : [])
  ], () => { if (F.trustLena === 1) addNote('lenaPast'); save(); finalChoice(); }), 1500);
}
function finalChoice() {
  dialog('lena', () => [
    { t: 'Zabierzmy skarabeusza do Kairu. W muzeum, pod strażą, będzie bezpieczny.', end: true, lines: [['lena', 'Zawiadomię dyrektora muzeum. A kapitan Hale da nam eskortę — na wszelki wypadek.', 'n']], then: () => { F.choice = 'museum'; save(); setTimeout(ending, 700); } },
    { t: 'Oddajmy go kapitanowi Hale. Niech Londyn go strzeże.', if: () => F.lenaTruth && F.trustLena === 1 && F.marlowFound, end: true, lines: [['lena', '…Rozkaz to rozkaz. Ale wiesz, co o tym myślę.', 'w'], ['brit', 'Skrzynia, pieczęcie, eskorta do Aleksandrii. Londyn będzie wdzięczny, doktorze.', 'n']], then: () => { F.choice = 'hale'; drop('scarab'); save(); setTimeout(ending, 700); } },
    { t: 'Odnieśmy go królowi. Niech zostanie przy Amenhotepie, jak chciał Marlow.', end: true, lines: [['lena', 'Dobrze. A mapę ze szkatuły spalę. Notes Marlowa niech trafi do muzeum zamiast kamienia.', 'h']], then: () => { F.choice = 'hide'; drop('scarab'); drop('vmap'); save(); setTimeout(ending, 700); } }
  ], true);
}

/* =====================================================================
   ROZBITY KONWÓJ — scena po pościgu: Adam odbiera szkatułę Strassowi
   ===================================================================== */
ROOMS.wreck = {
  title: 'Rozbity konwój', floor: [820, 1040, 90, 1840], sc: [.8, 1], mood: 'adventure', amb: 'wind', dark: 0, step: 'stepSand',
  from: {}, start: [880, 960, 1],
  npcs: () => [{ id: 'lena', x: 720, y: 950, s: .97, svg: lenaSvg }, { id: 'rival', x: 1150, y: 965, s: .96, svg: rivalSvg },
    ...(F.boxBack ? [] : [{ id: 'box', x: 1150, y: 966, s: .96, svg: boxHeldSvg }]),
    { id: 'soldier', x: 1430, y: 930, s: .86, svg: soldierSvg }, { id: 'soldier2', x: 1700, y: 945, s: .88, svg: soldierSvg }],
  hs: () => [
    { n: 'Dominika', r: [660, 620, 130, 350], w: [880, 960], npc: 'lena', talk: talkLenaWreck, look: 'Dominika ma kurz na okularach i uśmiech od ucha do ucha.' },
    { n: 'Erich von Strass', r: [1080, 610, 140, 370], w: [960, 960], npc: 'rival', talk: () => F.boxBack ? talkStrassAfter() : strassWreck(), look: () => F.boxBack ? 'Strass otrzepuje biały garnitur z kurzu. Bez szkatuły wygląda na mniejszego.' : 'Strass ściska szkatułę Neferkaresa. Biały garnitur już nie jest taki biały.' },
    { n: 'rozbite ciężarówki', r: [880, 560, 1040, 300], look: () => { act('examine'); return 'Obie ciężarówki w rowie. Jedna ma urwane koło, druga wbiła się maską w palmę. Z silników bucha dym. Na skrzyniach napis: „Berlin — pilne”.'; },
      open: 'Plandeka podarta. W środku tylko puste skrzynie i mapy portu w Aleksandrii.', push: 'Nawet gdybym chciał, tego już nikt nie wypchnie z rowu.' },
    { n: 'żołnierze', r: [1360, 590, 420, 360], look: 'Żołnierze Strassa siedzą oszołomieni przy ciężarówkach. Chyba nie mają ochoty na dalszą walkę.', talk: 'Żołnierz tylko macha ręką i trzyma się za głowę.' },
    { n: 'Aleksandria', r: [1160, 380, 620, 220], look: 'Na horyzoncie Aleksandria i latarnia portu. Statek Strassa odpłynie dziś bez ładunku.' },
    { n: 'samochód ekspedycji', r: [0, 680, 620, 300], w: [700, 960], exit: driveValley, look: 'Nasz samochód. Pogięty zderzak, ale silnik mruczy jak kot.', use: driveValley, open: driveValley }
  ]
};
function arriveWreck() {
  busy = true;
  setTimeout(() => talkSeq([['lena', 'Obie w rowie! Adamie, uważaj — Strass wysiada.', 'f'],
    ['rival', 'Rawicz! Pan jest szalony! Mógł nas pan pozabijać!', 'n'],
    ['hero', 'Mogłem. Ale wolę pana żywego — żeby oddał mi pan coś, co do pana nie należy.', 'w']], () => strassWreck()), 900);
}
function strassWreck() {
  dialog('rival', () => [
    { t: 'Udało się panu otworzyć szkatułę?', if: () => !F.askOpen, lines: [['rival', 'Nie. Próbowaliśmy wszystkiego: łom, dłuto, nawet kwas z akumulatora. Ani rysy.', 'n'], ['rival', 'Nie ma zamka ani zawiasów. Jakby ktoś ją odlał z jednego kawałka hebanu i złota.', 'n'], ['hero', 'Może trzeba umieć ją przeczytać, a nie tylko łamać.', 'w'], ['rival', 'Proszę mi oszczędzić wykładu, doktorze.', 'm']], then: () => F.askOpen = 1 },
    { t: 'Dokąd pan ją wiózł?', if: () => !F.askWhere, lines: [['rival', 'Do portu. Statkiem do Hamburga, a stamtąd do Berlina. Czekają tam na nią… niecierpliwie.', 'm']], then: () => F.askWhere = 1 },
    { t: 'Szkatuła, Strass. Proszę mi ją oddać.', end: true, lines: [['rival', 'A jeśli odmówię?', 'm'], ['lena', 'To zaczekamy razem na policję z Aleksandrii. Tamten dym widać chyba aż z latarni.', 'f'], ['rival', 'Proszę. Niech się pan nią nacieszy, doktorze… póki może.', 'n']], then: takeBox }
  ], true);
}
function takeBox() {
  busy = true;
  act('pickup', () => {
    F.boxBack = 1; F.crystalBack = 1; give('crystal'); render(); act('examine');
    talkSeq([['hero', 'Szkatuła Neferkaresa. Cała i zamknięta.', 'h'],
      ['rival', 'Jeszcze się spotkamy, doktorze. Moi przyjaciele z Berlina mają długą pamięć.', 'n'],
      ['lena', 'Mamy ją! Szkatuła prowadzi do źródła mocy Neferkaresa — tak było w papirusie.', 'h'],
      ['hero', 'Więc znajdziemy to, do czego prowadzi, zanim zrobi to Strass. A potem wszystko trafi do muzeum, gdzie jego miejsce. Kurs na Dolinę Królów! Wsiadaj — samochód czeka.', 'h']], () => { busy = false; save(); });
  });
}
function talkStrassAfter() {
  dialog('rival', () => [
    { t: 'Coś jeszcze, Strass?', lines: [['rival', 'Niech pan się nie łudzi. To nie koniec.', 'n']] },
    { t: '(Odejdź)', end: true, lines: [['rival', 'Do zobaczenia, doktorze.', 'm']] }
  ]);
}
function talkLenaWreck() {
  dialog('lena', () => [
    { t: 'Co teraz?', lines: F.boxBack ? [['lena', 'Teraz Dolina Królów. Otworzymy szkatułę i znajdziemy to, do czego prowadzi. A potem wszystko oddamy do muzeum w Kairze — tam, gdzie jego miejsce.', 'h']] : [['lena', 'Najpierw szkatuła. Porozmawiaj ze Strassem — tylko nie daj mu się zagadać.', 'f']] },
    { t: 'Jedźmy do Doliny Królów.', if: () => F.boxBack, end: true, lines: [['lena', 'Wsiadaj!', 'h']], then: () => setTimeout(driveValley, 300) },
    { t: 'Na razie to wszystko.', end: true, lines: [['lena', 'Dobrze. Ale się pospiesz.', 'n']] }
  ]);
}
function driveValley() {
  if (!F.boxBack) { say('hero', 'Najpierw szkatuła. Bez niej nigdzie nie jadę.'); return null; }
  busy = true; fx('metal');
  fadeScene(() => RACE.drive(() => { busy = false; arriveValley(); }));
  return null;
}

/* =====================================================================
   PROLOG — Kolegium Hartwell, Nowa Anglia, jesień 1937
   ===================================================================== */
WHO.brooks = { n: 'prof. Brooks', c: '#e6dcff' };
/* 
   ===================================================================== */
Object.assign(NOTES, {
  papyrus: '<b>Skradziony papirus:</b> z Królewskiego Muzeum Starożytności w Londynie zniknął papirus z XVIII dynastii — opis drogi do grobowca faraona Neferkaresa. Złodziej zabrał tylko jego, złoto zostawił. Świadkowie: mężczyzna w białym garniturze, z niemieckim akcentem.'
});
ROOMS.college = {
  title: 'Kolegium Hartwell — sala wykładowa', floor: [850, 960, 520, 1680], sc: [.86, .95], mood: 'college', amb: null, dark: 0, step: 'stepStone',
  from: {}, start: [1000, 900, -1],
  npcs: () => F.brooksIn ? [{ id: 'brooks', x: 1560, y: 900, s: .9, svg: brooksSvg }] : [],
  hs: () => [
    { n: 'tablica', r: [600, 180, 760, 400], look: 'Hieroglify, piramida i moja ulubiona maksyma. Studenci przepisali tylko piramidę.' },
    { n: 'mapa Egiptu', r: [1420, 210, 230, 320], look: 'Stara mapa Egiptu. Czerwona kropka to Teby — i Dolina Królów. Kiedyś tam wrócę.' },
    { n: 'okna', r: [60, 120, 480, 440], look: 'Jesień w Nowej Anglii. Spokojnie jak w muzeum w poniedziałek.' },
    { n: 'katedra', r: [890, 700, 180, 200], look: 'Moje notatki do wykładu. Połowy i tak nie przeczytałem — studenci woleli opowieści.', take: 'Notatki zostaną. Na przyszły tydzień i tak napiszę nowe.' },
    F.brooksIn && { n: 'prof. Brooks', r: [1500, 560, 130, 350], w: [1420, 900], npc: 'brooks', talk: talkBrooks, look: 'Walter Brooks, dziekan i kustosz naszej kolekcji. Pół życia spędził w muzeach, drugie pół — na uspokajaniu mnie.' },
    { n: 'drzwi do gabinetu', r: [1700, 380, 170, 460], w: [1680, 900], exit: () => { if (!F.brooksIn) return say('hero', 'Najpierw skończę wykład.'); busy = true; say('brooks', 'Prowadź, prowadź. Gość nie lubi czekać — sam się przekonasz.', () => { busy = false; go('office'); arriveOffice(); }); }, look: 'Drzwi na korytarz. Mój gabinet jest dwa kroki dalej.' }
  ].filter(Boolean)
};
ROOMS.office = {
  title: 'Gabinet dr. Rawicza', floor: [880, 1040, 160, 1760], sc: [.88, 1], mood: 'college', amb: null, dark: 0, step: 'stepStone',
  from: {}, start: [420, 960, 1],
  npcs: () => [{ id: 'lena', x: 980, y: 950, s: .95, svg: lenaSvg }, { id: 'brooks', x: 1560, y: 960, s: .92, svg: brooksSvg }],
  hs: () => [
    { n: 'dr Dominika Sowińska', r: [915, 610, 130, 350], w: [820, 960], npc: 'lena', talk: () => talkLenaOffice(), look: 'Rude włosy, okulary, notes w dłoni. Patrzy na moje półki, jakby oceniała ich zawartość. I chyba nie jest zachwycona.' },
    { n: 'prof. Brooks', r: [1500, 620, 130, 350], w: [1400, 960], npc: 'brooks', talk: 'Brooks uśmiecha się i wskazuje głową Dominikę. — Nie mnie pytaj, Adamie.', look: 'Brooks udaje, że ogląda globus. Słucha każdego słowa.' },
    { n: 'regały z książkami', r: [40, 100, 560, 760], look: 'Moja biblioteka. Połowa książek pożyczona i nigdy nie oddana. Druga połowa — moja, ale z cudzymi notatkami.' },
    { n: 'maska pośmiertna', r: [430, 160, 80, 100], look: 'Kopia maski ze skarbca w Kairze. Oryginał jest w muzeum — tam, gdzie jego miejsce.' },
    { n: 'globus', r: [1060, 690, 160, 180], look: 'Egipt jest dokładnie po drugiej stronie, gdy kręcę globusem. Kręcę nim często.' },
    { n: 'biurko', r: [1250, 620, 520, 300], look: 'Biurko pod stosem prac studentów. Gdzieś pod spodem jest też lampa.' }
  ]
};
function startPrologue() {
  F = { prolog: 1 }; INV = ['notebook']; NOTEBOOK = [];
  room = '-'; go('college'); busy = true;
  setTimeout(() => talkSeq([
    ['hero', '…i dlatego, proszę państwa, archeologia to nie poszukiwanie skarbów. To poszukiwanie faktów.', 'n'],
    ['hero', 'Skarby zostawmy piratom i powieściom. Na przyszły tydzień: rozdział o XVIII dynastii. Dziękuję.', 'h']
  ], () => {
    F.lectureDone = 1; render(); fx('stepStone');
    setTimeout(() => {
      F.brooksIn = 1; render(); fx('stepStone');
      talkSeq([['brooks', 'Adamie! Świetny wykład. Prawie mnie przekonałeś, że archeologia jest nudna.', 'h'],
        ['brooks', 'Masz gościa. Przyjechała aż z Londynu i czeka w twoim gabinecie.', 'n'],
        ['hero', 'Gościa? Z Londynu? Nikomu nie jestem winien pieniędzy w Londynie.', 'w'],
        ['brooks', 'Chodź, zaprowadzę cię. I popraw krawat.', 'n']], () => { busy = false; save(); });
    }, 900);
  }), 900);
}
function talkBrooks() {
  dialog('brooks', () => [
    { t: 'Kim jest ten gość?', lines: [['brooks', 'Archeolożka z Londynu. Egiptolożka, jeśli dobrze zrozumiałem. Mówi, że to pilne — a Anglicy nigdy nie mówią, że coś jest pilne.', 'n']] },
    { t: 'Co słychać w Europie, Walterze?', lines: [['brooks', 'Nic dobrego. W gazetach coraz więcej Berlina, coraz mniej rozsądku.', 'n'], ['brooks', 'Ciesz się, że tu, w Hartwell, największym zmartwieniem jest twój krawat.', 'h']] },
    { t: 'Prowadź do gabinetu.', end: true, lines: [['brooks', 'Tędy, przez drzwi. Jak zwykle.', 'h']] }
  ]);
}
function arriveOffice() {
  busy = true;
  setTimeout(() => talkSeq([
    ['brooks', 'Adamie, poznaj dr Dominikę Sowińską z Królewskiego Muzeum Starożytności w Londynie.', 'n'],
    ['lena', 'Doktorze Rawicz. Urodziłam się w Krakowie, wychowałam w Londynie, a od dziesięciu lat zajmuję się starożytnym Egiptem. Przyjechałam z prośbą.', 'n'],
    ['hero', 'Proszę mówić mi Adam. Przy „doktorze” zawsze szukam wzrokiem kogoś starszego.', 'h']
  ], () => talkLenaOffice(true)), 800);
}
function talkLenaOffice(first) {
  dialog('lena', () => [
    { t: 'Co panią sprowadza aż z Londynu?', if: () => !F.askWhy, lines: [['lena', 'Z naszego muzeum skradziono papirus. Stary, z czasów XVIII dynastii — z opisem drogi do grobowca faraona Neferkaresa.', 'f'], ['lena', 'Szukam każdego, kto mógł o nim słyszeć. Słyszał pan… słyszałeś coś o nim?', 'n']], then: () => { F.askWhy = 1; addNote('papyrus'); } },
    { t: 'Kto mógłby go ukraść?', if: () => F.askWhy && !F.askThief, lines: [['lena', 'Ktoś, kto wiedział, czego szuka. Zabrał tylko ten jeden papirus, a złoto z gabloty obok zostawił.', 'n'], ['lena', 'Strażnik widział mężczyznę w białym garniturze. Z niemieckim akcentem.', 'f'], ['hero', 'Biały garnitur, niemiecki akcent… Brzmi niepokojąco znajomo.', 'w']], then: () => F.askThief = 1 },
    { t: 'Skąd pani wie o mnie?', if: () => !F.askMe, lines: [['lena', 'Twój artykuł o grobowcach Doliny Królów. Jedyny, który przeczytałam do końca bez ziewania.', 'h'], ['brooks', 'To najlepsza recenzja, jaką dostałeś, Adamie.', 'h']], then: () => F.askMe = 1 },
    { t: 'Nie słyszałem o tym papirusie… ale znam kogoś, kto może wiedzieć.', if: () => F.askWhy, end: true, lines: [
      ['hero', 'Mój stary przyjaciel, profesor Archibald Longhorn z Edynburga. Zna każdy papirus, który w ostatnich trzydziestu latach przeszedł przez Europę.', 'n'],
      ['lena', 'Edynburg? To po drodze do Londynu… prawie.', 'h'],
      ['brooks', 'Jedźcie. Załatwię ci urlop w dziekanacie. Znowu.', 'h'],
      ['hero', 'Pakuję kapelusz.', 'h']], then: () => setTimeout(travelToScotland, 400) }
  ], !!first);
}
function travelToScotland() {
  busy = true; F.prologDone = 1; save();
  cine([
    { html: `${travelMapSvg()}<p class="ccap" style="animation-delay:.3s">Boston → Londyn: dwa dni lotu nad Atlantykiem.</p><p class="ccap" style="animation-delay:6.4s">Londyn → Edynburg: wynajętym samochodem, w deszczu, jak przystało na Brytanię.</p>`, ms: 11500, map: true, slow: 1.69 },
    { html: '<h2>Edynburg</h2><p>Ta sama noc. Leje jak z cebra.</p>', ms: 4000 }
  ], () => { delete F.prolog; startPart0(); }, 'flight');
}

function flyToEgypt() {
  busy = true; save();
  cine([{ html: `${egyptFlightSvg()}<p class="ccap top" style="animation-delay:.3s">Samolotem z Londynu: Marsylia, Rzym, Ateny, Aleksandria…</p><p class="ccap top" style="animation-delay:6.6s">…i Kair. Najpierw pozwolenie Służby Starożytności.</p>`, ms: 11500, map: true, slow: 1.95 }], () => startEgypt(), 'flight');
}
