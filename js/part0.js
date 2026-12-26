/* =====================================================================
   CZĘŚĆ 0 — „Trzy papirusy”: Edynburg i Londyn, jesień 1937.
   Dom i gabinet prof. Longhorna → walka → szpital → Muzeum Brytyjskie
   (zostać po zamknięciu, nocna galeria, karta 38) → Strass → ucieczka
   przez muzeum → ulica → „Ogon” we mgle → doki → świetlik → lot do Egiptu.
   Ładowane po engine.js (korzysta z PZ, CHAPTERS, DEV_STATES).
   ===================================================================== */
Object.assign(WHO, {
  longhorn: { n: 'prof. Longhorn', c: '#ffd8a8' }, guard: { n: 'Strażnik', c: '#c8d8ff' }, guard2: { n: 'Strażnik', c: '#c8d8ff' },
  nurse: { n: 'Siostra', c: '#f0e0ff' }, thug: { n: 'Wartownik', c: '#d0d0d0' }, men: { n: 'Człowiek Strassa', c: '#d0d0d0' }
});
PORTRAIT.guard2 = PORTRAIT.guard;
Object.assign(ITEMS, {
  matches: { n: 'zapałki „Hanseatic Star”', d: 'Pudełko zapałek zgubione przez napastnika w gabinecie Longhorna: „Hanseatic Star — St Katharine Docks, London”. Statek z Hamburga.' },
  photos: { n: 'fotografia Papirusu Drogi', d: 'Odbitka sprzed piętnastu lat. Arkusz gęsto zapisany hieroglifami, postrzępiony — prawa krawędź urwana, jakby ciąg dalszy był na innym arkuszu.' },
  telegram: { n: 'telegram i fotografia z Turynu', d: '„SKRADZIONO PAPIRUS GWIAZD STOP ZŁODZIEJ W BIAŁYM GARNITURZE STOP — CAPPELLI”. Do tego fotografia papirusu sprzed kradzieży: hieroglify, postrzępiona lewa krawędź.' },
  dockrope: { n: 'lina cumownicza', d: 'Kawał mokrej, ale mocnej liny. Pachnie Tamizą.' },
  dockhook: { n: 'hak portowy', d: 'Zardzewiały hak do worków. Ostry na końcu.' },
  grapple: { n: 'kotwiczka', d: 'Hak portowy na linie cumowniczej. Węzeł ratowniczy — trzyma.' },
  litho: { n: 'wypis z katalogu muzeum', d: 'Katalog Muzeum Brytyjskiego z 1890 roku: Papirus Aniego, sygnatura EA 10470. Karta 38 — brak, adnotacja „ex. mag.”: wycofana do magazynu. Ta sama ręka pisarza co na Drodze i Gwiazdach.' },
  pass: { n: 'legitymacja Longhorna', d: 'Stara legitymacja współpracownika Muzeum Brytyjskiego. „Prof. A. Longhorn — czytelnia i zbiory”.' },
  sign: { n: 'tabliczka „ZAMKNIĘTE”', d: '„ZAMKNIĘTE — PRACE KONSERWATORSKIE”. Strażnicy omijają takie sale szerokim łukiem.' },
  keyMaat: { n: 'kluczyk z niebieską zawieszką', d: 'Mały mosiężny kluczyk. Na zawieszce: „gablota 4 — Maat”.' },
  keyB: { n: 'klucz do magazynu B', d: 'Ciężki klucz z blaszką „B”.' },
  feather: { n: 'pióro Maat', d: 'Pióro prawdy. Na sądzie Ozyrysa waży się z nim serce zmarłego.' },
  eyeA: { n: 'kamienna brew', d: 'Łukowaty kawałek kamienia pomalowany na niebiesko. Brew Oka Horusa.' },
  eyeB: { n: 'kamienna spirala', d: 'Kawałek kamienia zakręcony w spiralę. Ogon Oka Horusa.' },
  card38: { n: 'karta 38 Księgi Umarłych', d: 'Karta z Papirusu Aniego. Na marginesie dopisek kapłana: „Słowo, które otwiera”.' }
});
Object.assign(NOTES, {
  photos: '<b>Papirus Drogi (Londyn):</b> gęsto zapisany hieroglifami arkusz. Prawa krawędź urwana — ciąg dalszy na innym arkuszu.',
  reading: '<b>Odczyt Longhorna (Droga + Gwiazdy):</b> „Gdy Sopdet (Syriusz) wschodzi przed słońcem, idź drogą zachodu, wzdłuż wyschniętej wody, ku górze o dwóch rogach. Tam, gdzie Oko zachodzącego słońca dotyka skały, Neferkares, umiłowany przez Maat, złożył szkatułę życia, która prowadzi do źródła jego mocy. Szkatułę ukryto w…” — tu tekst się urywa.<br>Na marginesie Longhorn dopisał: <i>imię Neferkaresa w kartuszu to trzy znaki — słońce Ra, pióro Maat i skarabeusz odrodzenia. Strzeż się fałszywych imion. A „Oko słońca” kapłani pisali trzema znakami, zawsze w tej kolejności: oko, usta, chleb.</i>',
  turin: '<b>Telegram z Turynu:</b> skradziono Papirus Gwiazd. Złodziej w białym garniturze. Kolega Longhorna przysłał wcześniej jego fotografię — lewa krawędź urwana.',
  ani: '<b>Papirus Aniego (Muzeum Brytyjskie, EA 10470):</b> karty 38 brak w katalogu, „ex. mag.” — wycofana do magazynu.',
  three: '<b>Trzy arkusze:</b> Droga i Gwiazdy to dwa kawałki jednego zwoju. Dalszy ciąg — miejsce ukrycia szkatuły — jest na karcie 38 Papirusu Aniego w Muzeum Brytyjskim. Strass ma oba oryginały — przyjdzie po trzeci.',
  hanseatic: '<b>Hanseatic Star:</b> zapałki zgubione przez napastnika w gabinecie Longhorna — statek z Hamburga w dokach St Katharine.',
  card: '<b>Karta katalogowa:</b> „Ani, karta 38 — wycofana. Magazyn B. Klucz: waga Maat, słowo Thota.”',
  maat: '<b>Waga serca:</b> na sądzie Ozyrysa serce zmarłego waży się z piórem bogini Maat.',
  eye: '<b>Oko Horusa</b> (rysunek Dominiki): brew u góry, źrenica w środku, kącik przy nosie i kącik przy skroni po bokach, pod spodem łza (pionowa kreska) i spiralny ogon.',
  numbers: '<b>Egipskie liczby:</b> kreska = 1, pałąk (∩) = 10, zwój = 100. Najpierw pisze się większe znaki.',
  lena: '<b>Prawda o Dominice:</b> Dominika jest egiptolożką — i porucznikiem brytyjskiego wywiadu. Szuka papirusów, bo Berlin skupuje egipskie „artefakty mocy”.'
});

/* ---------- pomocnicze ---------- */
const take0 = k => { INV = INV.filter(x => x !== k); if (sel === k) sel = null; drawInv(); };
const lenaNear = x => F.lenaX = x;
const allMat = () => has('photos') && has('telegram');
// deszcz = szum wiatru; w dokach (nad Tamizą) nieco ciszej
A.setAmb = (orig => function (a) { this.ambLv = room === 'docks' ? .05 : room === 'dockgate' ? .06 : null; orig.call(this, a === 'rain' ? 'wind' : a); this.amb = a; })(A.setAmb);

function startPart0() {
  F.part0 = 1; INV = ['notebook']; if (!NOTEBOOK.includes('papyrus')) NOTEBOOK.push('papyrus');
  room = '-'; go('edin'); busy = true;
  setTimeout(() => talkSeq([
    ['lena', 'Tu mieszka twój profesor? Wygląda jak z powieści o duchach.', 'n'],
    ['hero', 'Longhorn twierdzi, że duchy płacą czynsz punktualniej niż studenci.', 'h'],
    ['lena', 'Pośpiesz się. Przemokłam aż do kości.', 'f']
  ], () => { busy = false; save(); }), 700);
}

/* =====================================================================
   0.1 Edynburg — przed domem
   ===================================================================== */
ROOMS.edin = {
  title: 'Edynburg — dom prof. Longhorna', floor: [910, 1040, 120, 1800], sc: [.84, .96], mood: 'secrets', amb: 'rain', dark: 0, step: 'stepStone',
  from: {}, start: [1460, 980, -1],
  npcs: () => [...(F.doorOpen ? [{ id: 'longhorn', x: 1060, y: 880, s: .8, svg: longhornSvg }] : []), { id: 'lena', x: 1680, y: 990, s: .92, svg: lenaSvg }],
  hs: () => [
    { n: 'furtka', r: [975, 760, 170, 150], w: [1060, 960], look: () => F.gateOpen ? 'Furtka otwarta. Zawias jęczy jak potępieniec.' : 'Kuta furtka. Skobel zardzewiał na amen.',
      use: () => F.gateOpen ? 'Już otwarta.' : 'Skobel się zaciął. Trzeba by mocniej… pchnąć.', open: () => F.gateOpen ? 'Już otwarta.' : 'Ani drgnie. Skobel zardzewiał. Może pchnięcie z całej siły?',
      push: () => F.gateOpen ? 'Już otwarta.' : (act('use', () => { F.gateOpen = 1; fx('metal'); render(); say('hero', 'Puściło! Skobel trzymał się już tylko z przyzwyczajenia.'); }), null), pull: 'Furtka otwiera się do środka. Raczej pchać.' },
    { n: 'drzwi z kołatką', r: [990, 520, 140, 238], w: [1060, 940], look: 'Ciężkie dębowe drzwi. Kołatka w kształcie lwiej głowy.', use: knock, open: () => F.gateOpen ? 'Zamknięte. Trzeba zapukać.' : 'Najpierw muszę przejść przez furtkę.', push: 'Zamknięte na głucho.' },
    { n: 'dzwonek', r: [1140, 630, 40, 44], w: [1120, 940], use: () => F.gateOpen ? (fx('click'), 'Nic. Kabel przemókł — w Edynburgu przemaka wszystko.') : 'Najpierw furtka.', look: 'Elektryczny dzwonek. Nowoczesność w kamienicy z czasów królowej Wiktorii.' },
    { n: 'okno na piętrze', r: [1340, 500, 110, 170], look: 'W gabinecie pali się światło. Profesor nie śpi.' },
    { n: 'dwie postacie w cieniu', r: [1505, 680, 120, 200], look: () => { F.saw2 = 1; return 'Za domem, w ciemnym zaułku, stoją dwaj mężczyźni. Nie ruszają się. Tylko żar papierosów rozbłyska i gaśnie.'; },
      talk: 'Lepiej nie. Nikt nie stoi w deszczu o północy, żeby pogawędzić.', use: 'Lepiej ich nie zaczepiać.' },
    { n: 'czarny samochód', r: [240, 760, 270, 150], w: [430, 960], look: 'Czarny samochód bez świateł, wciśnięty w krzaki. Ktoś tu czeka. Na tylnym siedzeniu leży zwinięty płaszcz.',
      open: 'Drzwi nie są zamknięte… Kierowca chyba wyszedł na chwilę.', take: 'Nie będę grzebał w cudzym samochodzie. Jeszcze ktoś wróci.' },
    { n: 'latarnia gazowa', r: [520, 540, 80, 360], look: 'Gazowa latarnia. Płomień drży, jakby się bał.' },
    { n: 'Dominika', r: [1620, 640, 120, 350], w: [1560, 990], npc: 'lena', talk: talkLenaEdin, look: 'Dominika przemokła do suchej nitki. I udaje, że jej to nie przeszkadza.' }
  ]
};
function talkLenaEdin() {
  dialog('lena', () => [
    { t: 'Co sądzisz o tym samochodzie w krzakach?', lines: [['lena', 'Że nikt uczciwy nie parkuje w krzakach o północy. Ani w deszczu.', 'f']] },
    { t: 'Furtka się zacięła.', if: () => !F.gateOpen, lines: [['lena', 'Jesteś archeologiem. Odkopujesz grobowce. Pokonaj furtkę.', 'h']] },
    { t: 'Chodźmy.', end: true, lines: [['lena', 'Nareszcie jakaś dobra decyzja.', 'h']] }
  ]);
}
function knock() {
  if (!F.gateOpen) return 'Najpierw muszę przejść przez furtkę.';
  busy = true; act('use', () => { fx('knock'); setTimeout(() => fx('knock'), 300); setTimeout(() => fx('knock'), 600);
    setTimeout(() => { F.doorOpen = 1; render(); fx('rope'); talkSeq([
      ['longhorn', 'Rawicz! Przemokłeś jak wydra. I przywiozłeś towarzystwo…', 'h'],
      ['hero', 'Profesorze, to dr Dominika Sowińska z Londynu. Potrzebujemy pańskiej pamięci.', 'n'],
      ['longhorn', 'Mojej pamięci? Pożyczę, ale oddajcie przed świętami. Proszę, proszę, do środka, zanim mi zalejecie hall!', 'h'],
      ...(F.saw2 ? [['hero', 'Profesorze, za domem stoją dwaj ludzie i palą papierosy.', 'w'], ['longhorn', 'O tej porze? Pewnie stróże od sąsiadów. Żony nie pozwalają im palić w domu.', 'n'], ['lena', 'Stróże nie noszą kapeluszy za dziesięć gwinei.', 'f']] : [])
    ], () => { fadeScene(() => { busy = false; go('study'); arriveStudy(); }); }); }, 1100); });
  return null;
}

/* =====================================================================
   0.2 Gabinet profesora
   ===================================================================== */
ROOMS.study = {
  title: 'Gabinet prof. Longhorna', floor: [890, 1040, 620, 1560], sc: [.86, .98], mood: 'tense', amb: 'rain', dark: 0, step: 'stepStone',
  from: {}, start: [700, 960, 1],
  npcs: () => F.inFight ? [] : F.fightDone
    ? [{ id: 'longhorn', x: 1450, y: 950, s: .92, svg: (x, y, s) => `<g transform="rotate(-84 ${x} ${y})">${longhornSvg(x, y, s)}</g>` }, { id: 'lena', x: 1060, y: 985, s: .94, svg: lenaSvg },
      ...(F.floorMatchT ? [] : [{ id: 'matchbox', x: 700, y: 1000, s: 1, svg: (x, y) => `<g transform="translate(${x} ${y}) rotate(-12) scale(1.6)"><ellipse cx="2" cy="6" rx="30" ry="6" fill="#000" opacity=".35"/><rect x="-24" y="-14" width="48" height="18" rx="2" fill="#b02818" stroke="#5a1008" stroke-width="2"/><rect x="-16" y="-10" width="32" height="10" fill="#f0d890"/><path d="M-12 -5 h24" stroke="#1a3a6a" stroke-width="3"/><path d="M28 -2 h14 M30 2 h10" stroke="#e8d8b0" stroke-width="3"/><circle cx="43" cy="-2" r="3" fill="#b02818"/></g>` }])]
    : [{ id: 'longhorn', x: 1450, y: 950, s: .92, svg: longhornSvg }, { id: 'lena', x: 780, y: 970, s: .94, svg: lenaSvg }],
  hs: () => [
    { n: 'prof. Longhorn', r: F.fightDone ? [1120, 870, 360, 110] : [1390, 590, 130, 360], w: F.fightDone ? [940, 985] : [1330, 960], npc: 'longhorn', talk: talkLonghorn, look: 'Archibald Longhorn. Siwa broda, bonżurka, fajka i okulary na czole. Najmądrzejszy człowiek w Szkocji — zdaniem samego Longhorna.' },
    F.fightDone && !F.floorMatchT && { n: 'pudełko zapałek na podłodze', r: [640, 950, 140, 85], w: [820, 990], look: 'Czerwone pudełko zapałek. Wypadło uciekającemu napastnikowi, kiedy zahaczył o framugę.', take: takeFloorMatches, use: takeFloorMatches },
    { n: 'Dominika', r: F.fightDone ? [1000, 640, 120, 350] : [720, 620, 120, 350], w: F.fightDone ? [940, 985] : [880, 970], npc: 'lena', talk: () => F.fightDone && !F.floorMatchT ? say('lena', 'Najpierw to, co zgubił przy drzwiach — tam, na podłodze. Nie zostawiaj tego!') : talkLenaStudy(), look: 'Dominika suszy włosy przy kominku i dyskretnie rozgląda się po półkach.' },
    { n: 'stół z lampą', r: [860, 640, 460, 160], w: [1060, 940], look: () => F.edgesDone ? 'Dwie odbitki złożone w jeden zwój. Urwany w najciekawszym miejscu.' : allMat() ? 'Mam obie odbitki. Mogę je rozłożyć pod lampą.' : 'Stół z lampą o zielonym kloszu i lupą. Idealny do pracy z dokumentami.',
      use: () => F.edgesDone ? 'Już złożone.' : allMat() ? puzzle('edges') : 'Najpierw potrzebuję materiałów profesora.',
      with: { photos: () => allMat() ? puzzle('edges') : 'Potrzebuję obu odbitek.', telegram: () => allMat() ? puzzle('edges') : 'Potrzebuję obu odbitek.' } },
    { n: 'kominek', r: [60, 600, 470, 260], look: 'Ogień trzaska. Obok stoi pogrzebacz. Profesor pali chyba starymi recenzjami.', use: 'Ciepło. Dominika pierwsza zajęła miejsce.' },
    { n: 'szafa pancerna', r: [1600, 330, 250, 520], look: 'Szafa pancerna z mosiężnym kołem. Longhorn trzyma tu „rzeczy, których nie pokazuje się gościom”.', open: 'Szyfr zna tylko profesor. I chyba tak powinno zostać.' },
    { n: 'fotografie z wykopalisk', r: [1000, 170, 280, 310], look: () => { addNote('marlow0'); return 'Stare zdjęcia. Na jednym podpis: „H. Marlow, 1898”. Ten sam Marlow, który szukał grobowca Neferkaresa.'; } },
    { n: 'mapa', r: [1300, 160, 260, 190], look: 'Mapa Egiptu z czerwoną linią wzdłuż Nilu. Ręka profesora albo Marlowa.' },
    { n: 'regały', r: [40, 90, 520, 500], look: 'Połowa egiptologii świata. Druga połowa jest pewnie u Dominiki w Londynie.' },
    { n: 'okno', r: [640, 150, 320, 420], look: 'Deszcz bije o szyby. Na ulicy — ten czarny samochód. Wciąż stoi.' }
  ].filter(Boolean)
};
Object.defineProperty(NOTES, 'digSite', { enumerable: true, get: () => '<b>Zdjęcie na mapie Marlowa:</b> złote linie z papirusów pokrywają się z mapą Marlowa z 1898 roku — Nil pod Tebami, droga na zachód wzdłuż wyschniętego wadi, góra o dwóch rogach (Róg) nad Doliną Królów. ' + (F.photo === 'blur' && !F.blurFix ? '<i>Zdjęcie jest poruszone: linia urywa się w połowie wadi. Trzeba odtworzyć brakujący fragment tekstu (czytał go Longhorn w Edynburgu).</i>' : 'Linia kończy się na krzyżyku Marlowa: tam kopiemy.') });
NOTES.marlow0 = '<b>Zdjęcie u Longhorna:</b> „H. Marlow, 1898” — badacz, który szukał grobowca Neferkaresa przed nami.';
function arriveStudy() {
  busy = true;
  setTimeout(() => talkSeq([
    ['longhorn', 'Siadajcie. Herbaty? Whisky? Herbaty z whisky?', 'h'],
    ['lena', 'Profesorze, z Królewskiego Muzeum Starożytności skradziono papirus. XVIII dynastia, opis drogi do grobowca Neferkaresa.', 'n'],
    ['longhorn', 'Neferkares… Wiedziałem, że kiedyś ktoś o niego zapyta.', 'w']
  ], () => { busy = false; save(); }), 600);
}
function talkLonghorn() {
  if (F.fightDone) return dialog('longhorn', () => [{ t: 'Jak się pan czuje?', end: true, lines: [['longhorn', 'Jakby ktoś mi przyłożył pałką. Bo przyłożył. Nie, nie wstanę. Dywan jest bardzo wygodny.', 'w']] }]);
  dialog('longhorn', () => [
    { t: 'Co pan wie o papirusie z Londynu?', if: () => !F.askPap, lines: [
      ['longhorn', 'Piętnaście lat temu sfotografowałem go dla swojej książki. Książki nikt nie wydał, ale odbitki zostały.', 'n'],
      ['longhorn', 'Proszę. Spójrz na prawą krawędź — urwana. Ten tekst ma ciąg dalszy na innym arkuszu.', 'n']], then: () => { F.askPap = 1; give('photos'); addNote('photos'); } },
    { t: 'Ktoś jeszcze się nim interesował?', if: () => F.askPap && !F.askLetter, lines: [
      ['longhorn', 'Dwa tygodnie temu przyszedł list z Getyngi. Uprzejmy, po niemiecku. Prośba o te same odbitki.', 'n'],
      ['longhorn', 'Podpis: „E. v. S.”', 'w'], ['hero', 'Strass…', 'f'], ['lena', 'Znasz go?', 'n'], ['hero', 'Kiedyś. Za dobrze.', 'f']], then: () => F.askLetter = 1 },
    { t: 'Jaki to ma związek z Egiptem? Z innymi muzeami?', if: () => F.askPap && !F.askTurin, lines: [
      ['longhorn', 'Miesiąc temu kolega z Turynu, Cappelli, przysłał mi fotografię ich Papirusu Gwiazd. Prosił o opinię — tekst urywa się w pół zdania.', 'n'],
      ['longhorn', 'A wczoraj przyszedł telegram: papirus skradziony. Złodziej w białym garniturze.', 'w'],
      ['lena', 'Dwa urwane papirusy i dwie kradzieże… Pan sądzi, że to się łączy?', 'w'], ['longhorn', 'Połóżcie obie odbitki obok siebie pod lampą. Zobaczycie.', 'h']], then: () => { F.askTurin = 1; give('telegram'); addNote('turin'); } },
    { t: 'Kim był Marlow?', if: () => !F.askMarlow, lines: [['longhorn', 'Henry Marlow. Szukał Neferkaresa w 1898 roku. Zaginął w Dolinie Królów. Mówiono, że znalazł coś, czego nie chciał nikomu oddać.', 'n']], then: () => F.askMarlow = 1 },
    { t: 'Połóżmy odbitki obok siebie.', if: () => allMat() && !F.edgesDone, end: true, lines: [['longhorn', 'Tylko ostrożnie z moimi odbitkami!', 'h']], then: () => walk(1060, 940, () => puzzle('edges')) },
    { t: 'Na razie wystarczy.', end: true, lines: [['longhorn', 'Mam czas. W moim wieku ma się głównie czas.', 'h']] }
  ]);
}
function talkLenaStudy() {
  dialog('lena', () => [
    { t: 'Co myślisz o profesorze?', lines: [['lena', 'Że wie więcej, niż mówi. Jak wszyscy w tym zawodzie.', 'n'], ['hero', 'Jak wszyscy w jakim zawodzie?', 'w'], ['lena', 'W archeologii, oczywiście.', 'h']] },
    { t: 'Co robimy?', lines: [['lena', allMat() ? 'Masz obie odbitki. Rozłóż je pod lampą — może pasują do siebie.' : 'Zapytaj profesora o papirus. I o to, kto jeszcze się nim interesował.', 'n']] },
    { t: 'Nic.', end: true, lines: [] }
  ]);
}

/* ---------- zagadka „Dwa papirusy”: złożyć postrzępione arkusze, potem odczytać hieroglify ---------- */
Object.assign(GLYPH, {
  water: '<path d="M2 13l2.5-3 2.5 3 2.5-3 2.5 3 2.5-3 2.5 3 2.5-3 2.5 3"/>',
  mouth: '<path d="M3 12q9-7 18 0q-9 7-18 0z"/>',
  reed: '<path d="M12 22V4q-6 5-3 11M12 9q4 1 4 6"/>',
  loaf: '<path d="M4 17q8-13 16 0z"/>',
  house: '<path d="M10 20H5V5h14v15h-5"/>',
  star: '<path d="M12 3l2 7h7l-5.6 4 2.2 7L12 16.8 6.4 21l2.2-7L3 10h7z"/>',
  feather: '<path d="M12 22V3q6 3 4.5 10q-1 5-4.5 7"/>',
  viper: '<path d="M3 19h12q4 0 4-4t-3-4q-2 0-2-3l2-3M9 6l2-2"/>',
  bird: '<path d="M8 21l2-5M14 21l-1-5M5 15q2-8 8-9l3-2 3 2-3 1q2 6-4 9z"/>',
  djed: '<path d="M12 22V5M7 6h10M7 10h10M7 14h10M8 22h8"/>',
  arm: '<path d="M2 15h12l6-5M2 15q1 3 4 3h7"/>',
  basket: '<path d="M3 12h18q-1 8-9 8t-9-8zM17 12q3-3 0-6"/>'
});
const PAP = (() => {
  // sekwencje z notatek Longhorna (w kolejności tekstu) i miejsca, w których stoją na złożonym arkuszu
  const SEQ = [
    { g: ['star', 'loaf', 'bird'], m: 'Sopdet — gwiazda Syriusz', at: [0, 1] },
    { g: ['akhet', 'reed', 'water'], m: 'droga zachodu', at: [1, 6] },
    { g: ['eye', 'mouth', 'loaf'], m: 'Oko słońca', at: [2, 11] },
    { g: ['disc', 'feather', 'scarab'], m: 'Neferkares (imię w kartuszu)', at: [4, 7] },
    { g: ['basket', 'house', 'ankh'], m: 'szkatuła życia', at: [5, 9] }
  ];
  const DECOY = [[0, 10, ['akhet', 'reed', 'viper']], [2, 3, ['star', 'loaf', 'water']], [3, 2, ['basket', 'house', 'djed']], [4, 12, ['eye', 'mouth', 'reed']]];
  const ROWS = 6, COLS = 16, CW = 36, X0 = 12, Y0 = 22, RH = 44, END = [5, 12]; // od tego miejsca tekst się urywa
  const FILL = ['water', 'mouth', 'reed', 'loaf', 'house', 'star', 'feather', 'viper', 'bird', 'djed', 'arm', 'basket', 'ankh', 'eye', 'scarab', 'disc', 'akhet'];
  let s = 11; const rnd = () => (s = (s * 16807) % 2147483647) / 2147483647;
  const T = [];
  const fixed = {}; SEQ.forEach(q => q.g.forEach((k, j) => fixed[q.at[0] + ',' + (q.at[1] + j)] = k)); DECOY.forEach(([r, c, g]) => g.forEach((k, j) => fixed[r + ',' + (c + j)] = k));
  const bad = row => { for (let c = 0; c + 2 < COLS; c++) for (const q of SEQ) if (q.g.every((k, j) => row[c + j] === k) && !(q.at[1] === c && T.length === q.at[0])) return true; return false; };
  for (let r = 0; r < ROWS; r++) { let row; do { row = Array.from({ length: COLS }, (_, c) => r === END[0] && c >= END[1] ? null : fixed[r + ',' + c] || FILL[Math.floor(rnd() * FILL.length)]); } while (bad(row)); T.push(row); }
  // postrzępione krawędzie: wspólny szew (x ≈ 300) i brzegi zewnętrzne
  const jag = (a, b, n, amp, axis) => Array.from({ length: n - 1 }, (_, i) => { const k = (i + 1) / n, j = (rnd() - .5) * 2 * amp; return axis === 'x' ? [a[0] + (b[0] - a[0]) * k + j, a[1] + (b[1] - a[1]) * k] : [a[0] + (b[0] - a[0]) * k, a[1] + (b[1] - a[1]) * k + j]; });
  const seam = [[300, -2], ...Array.from({ length: 13 }, (_, i) => [300 + (rnd() - .5) * 34, 12 + i * 23]), [300, 302]];
  const A = [[6, 6], ...jag([6, 6], seam[0], 9, 5, 'y'), ...seam, ...jag(seam[seam.length - 1], [4, 296], 9, 5, 'y'), [4, 296], ...jag([4, 296], [6, 6], 10, 6, 'x')];
  const B = [...seam.slice().reverse(), ...jag(seam[seam.length - 1], [500, 298], 7, 5, 'y'), [500, 298], ...jag([500, 298], [596, 238], 5, 9, 'y'), [596, 238], ...jag([596, 238], [594, 6], 9, 6, 'x'), [594, 6], ...jag([594, 6], seam[0], 9, 5, 'y')];
  const pts = p => p.map(([x, y]) => `${x.toFixed(1)},${y.toFixed(1)}`).join(' ');
  const BOX = { road: { poly: A, x0: 0, x1: 318 }, stars: { poly: B, x0: 282, x1: 600 } };
  return { SEQ, T, ROWS, COLS, CW, X0, Y0, RH, BOX, pts };
})();
PZ.edges = function () {
  const P = PAP, st = F.pap || (F.pap = { o: ['stars', 'road'], r: [1, 2], joined: 0, found: [] });
  let selI = -1, selQ = -1, anim = 0;
  const cell = (r, c) => [P.X0 + c * P.CW, P.Y0 + r * P.RH];
  // treść złożonego arkusza: włókna papirusu, linie pisma, hieroglify, kartusz, zaznaczenia znalezionych sekwencji
  const content = interactive => {
    let o = `<rect width="600" height="300" fill="#e2cc96"/>`;
    for (let y = 4; y < 300; y += 7) o += `<path d="M0 ${y} H600" stroke="#c8ad72" stroke-width="${1 + (y % 3)}" opacity=".35"/>`;
    for (let x = 3; x < 600; x += 11) o += `<path d="M${x} 0 V300" stroke="#d6bc82" stroke-width="1.5" opacity=".3"/>`;
    o += `<path d="M30 200 q60 30 120 10 t140 40" stroke="#b08a50" stroke-width="10" fill="none" opacity=".25"/><circle cx="460" cy="60" r="40" fill="#b08a50" opacity=".12"/>`;
    st.found.forEach(i => { const q = P.SEQ[i], [x, y] = cell(...q.at); o += `<rect x="${x - 2}" y="${y - 4}" width="${P.CW * 3 + 2}" height="38" rx="6" fill="#d4a83a" opacity=".45"/>`; });
    const [cx, cy] = cell(...P.SEQ[3].at); o += `<rect x="${cx - 5}" y="${cy - 7}" width="${P.CW * 3 + 8}" height="44" rx="20" fill="none" stroke="#5a3214" stroke-width="2.5"/><path d="M${cx + P.CW * 3 + 3} ${cy - 5} v40" stroke="#5a3214" stroke-width="3"/>`;
    P.T.forEach((row, r) => row.forEach((k, c) => { if (!k) return; const [x, y] = cell(r, c), red = c < 2 && r === 0;
      o += `<g class="gc" data-r="${r}" data-c="${c}">${interactive ? `<rect x="${x}" y="${y - 3}" width="${P.CW}" height="36" fill="transparent"/>` : ''}${glyphAt(k, x + 4, y, 1.2, red ? '#9a2a18' : '#3a2410', 2)}</g>`; }));
    return o;
  };
  const piece = (k, i, tx) => {
    const b = P.BOX[k], cxp = (b.x0 + b.x1) / 2, rot = st.r[i] * 90, sel = selI === i && !st.joined;
    return `<g class="frag" data-i="${i}" tabindex="0" role="button" aria-label="${k === 'road' ? 'Papirus Drogi' : 'Papirus Gwiazd'}, obrót ${rot}°" transform="translate(${tx} 40) rotate(${rot} ${cxp} 150)">
      <clipPath id="clp${k}"><polygon points="${P.pts(b.poly)}"/></clipPath>
      <polygon points="${P.pts(b.poly)}" fill="#6a4a20" transform="translate(4 6)" opacity=".5"/>
      <g clip-path="url(#clp${k})">${content(false)}</g>
      <polygon points="${P.pts(b.poly)}" fill="none" stroke="${sel ? '#ffd860' : '#8a6a38'}" stroke-width="${sel ? 5 : 2}"/></g>`;
  };
  const draw = (gap = 34) => {
    if (st.joined) return drawRead();
    $('edSvg').setAttribute('viewBox', '0 0 760 380');
    // lewe gniazdo kończy się przy x=380-gap, prawe zaczyna przy 380+gap
    $('edSvg').innerHTML = st.o.map((k, i) => { const b = P.BOX[k]; return piece(k, i, i ? 380 + gap - b.x0 : 380 - gap - b.x1); }).join('');
  };
  const drawRead = () => {
    $('edSvg').setAttribute('viewBox', '0 0 760 380');
    const a = P.BOX.road, b = P.BOX.stars;
    $('edSvg').innerHTML = `<g transform="translate(80 40)"><clipPath id="clpR"><polygon points="${P.pts(a.poly)}"/></clipPath><clipPath id="clpS"><polygon points="${P.pts(b.poly)}"/></clipPath>
      <polygon points="${P.pts(a.poly)}" fill="#6a4a20" transform="translate(4 6)" opacity=".5"/><polygon points="${P.pts(b.poly)}" fill="#6a4a20" transform="translate(4 6)" opacity=".5"/>
      <g clip-path="url(#clpR)">${content(true)}</g><g clip-path="url(#clpS)">${content(true)}</g>
      <polygon points="${P.pts(a.poly)}" fill="none" stroke="#a8884e" stroke-width="1.2"/><polygon points="${P.pts(b.poly)}" fill="none" stroke="#a8884e" stroke-width="1.2"/></g>`;
    $('edSide').innerHTML = `<p>Arkusze pasują! Teraz odczyt. Profesor zna kilka zwrotów — <b>wybierz zwrot z jego notatek, a potem kliknij w tekście pierwszy znak</b> miejsca, gdzie go widzisz. Czyta się od lewej do prawej.</p>
      <div class="pseq">${P.SEQ.map((q, i) => `<button data-q="${i}" class="${st.found.includes(i) ? 'done' : selQ === i ? 'on' : ''}" ${st.found.includes(i) ? 'disabled' : ''}><span class="gl">${q.g.map(k => glyphSvg(k)).join('')}</span><span>${st.found.includes(i) ? '✓ ' : ''}${q.m}</span></button>`).join('')}</div>${noteBtn}`;
    bindNoteBtn();
    $('edSide').querySelector('.pseq').onclick = e => { const b = e.target.closest('button'); if (!b || b.disabled) return; selQ = +b.dataset.q; fx('paper'); drawRead(); };
  };
  const ui = () => st.joined ? '' : `<p>Dwie odbitki: <b>Papirus Drogi</b> z Londynu i <b>Papirus Gwiazd</b> z Turynu. Oba postrzępione — wyglądają jak dwa kawałki jednego zwoju.</p>
    <p>Kliknij arkusz, by go zaznaczyć; kliknij drugi, by zamienić je miejscami. Obracaj zaznaczony, aż <b>postrzępione krawędzie się zazębią</b>, a przecięte hieroglify złożą się w całość.</p>
    <div class="row"><button id="edL">⟲ Obróć</button><button id="edR">Obróć ⟳</button><button class="main" id="edGo">Złóż</button></div>${noteBtn}`;
  closeUp('Dwa papirusy', `<div class="cols"><div style="flex:2 1 520px"><svg id="edSvg" viewBox="0 0 760 380" style="width:100%;background:#4a2e18;border-radius:6px"></svg></div>
    <div id="edSide" style="flex:1 1 260px">${ui()}</div></div>`);
  bindNoteBtn();
  const rotate = d => { if (selI < 0) return cmsg('Najpierw zaznacz arkusz.'); st.r[selI] = (st.r[selI] + d + 4) % 4; fx('paper'); draw(); };
  if (!st.joined) {
    $('edL').onclick = () => rotate(-1); $('edR').onclick = () => rotate(1);
    $('edGo').onclick = () => {
      if (st.o.join() === 'road,stars' && st.r.every(r => !r)) {
        fx('paper'); cmsg('Pasują! Krawędzie zazębiają się co do włókna.', 'good'); A.sfx('solve');
        $('edGo').disabled = true; let g = 34; const step = () => { g = Math.max(0, g - 3); draw(g); if (g > 0) anim = setTimeout(step, 30); else setTimeout(() => { st.joined = 1; save(); draw(); cmsg(''); }, 500); }; step(); return;
      }
      if (st.o.join() === 'stars,road' && st.r.every(r => r === 2)) return mistake('Krawędzie pasują… ale cały zwój leży do góry nogami. Hieroglify stoją na głowie.');
      if (st.r.some(r => r % 2)) return mistake('Któryś arkusz leży bokiem — linie pisma biegną z góry na dół.');
      if (st.r.some(r => r)) return mistake('Któryś arkusz jest odwrócony — hieroglify stoją na głowie.');
      mistake('Postrzępione krawędzie nie pasują do siebie. Spróbuj zamienić arkusze miejscami.');
    };
  }
  $('edSvg').onclick = e => {
    if (st.joined) {
      const gc = e.target.closest('.gc'); if (!gc) return; if (selQ < 0) return cmsg('Najpierw wybierz zwrot z notatek profesora.');
      const r = +gc.dataset.r, c = +gc.dataset.c, q = P.SEQ[selQ], row = P.T[r], hits = q.g.filter((k, j) => row[c + j] === k).length;
      if (hits === 3) { st.found.push(selQ); selQ = -1; fx('paper'); A.sfx('click'); cmsg(`Jest! „${q.m}”.`, 'good'); drawRead();
        if (st.found.length === P.SEQ.length) setTimeout(() => solved('Wszystkie zwroty odnalezione. Profesor sięga po lupę i zaczyna czytać na głos…', edgesSolved), 600); return; }
      return hits === 2 ? mistake('Prawie — dwa znaki się zgadzają, ale jeden jest inny. Szukaj dalej.') : mistake('To nie ten zwrot. Porównaj znaki jeden po drugim.');
    }
    const g = e.target.closest('.frag'); if (!g) return; const i = +g.dataset.i; fx('paper');
    if (selI < 0) selI = i; else if (selI === i) selI = -1; else { [st.o[0], st.o[1]] = [st.o[1], st.o[0]]; [st.r[0], st.r[1]] = [st.r[1], st.r[0]]; selI = -1; } draw();
  };
  draw();
};
function edgesSolved() {
  F.edgesDone = 1; take0('telegram'); render(); addNote('reading'); busy = true;
  talkSeq([
    ['longhorn', '„Gdy Sopdet wschodzi przed słońcem, idź drogą zachodu, wzdłuż wyschniętej wody, ku górze o dwóch rogach.', 'w'],
    ['longhorn', 'Tam, gdzie Oko zachodzącego słońca dotyka skały, Neferkares, umiłowany przez Maat, złożył szkatułę życia. Ona prowadzi do źródła jego mocy.', 'w'],
    ['longhorn', 'Szkatułę ukryto w…” I koniec. Tu zwój się urywa.', 'n'],
    ['lena', 'Akurat tam, gdzie zaczyna się najciekawsze.', 'f'],
    ['longhorn', 'Pisarze w Tebach często rozpisywali jeden tekst na kilka arkuszy. Dalszy ciąg może leżeć w każdym muzeum Europy.', 'n'],
    ['longhorn', 'Weź wypis z katalogu Muzeum Brytyjskiego — papirusy z tej samej epoki. Porównaj z fotografią, ja nie mam już oczu do takich drobiazgów.', 'n'],
    ['lena', 'Jeśli Strass ma już oba oryginały…', 'f'], ['longhorn', '…to przyjdzie po trzeci arkusz. Może już…', 'f']
  ], () => { give('litho'); ambushStudy(); });
}
function ambushStudy() {
  fx('rumble'); shake(); F.lightsOut = 1; render(); fx('slam');
  talkSeq([['longhorn', 'Światło! Co, u licha…', 'f'], ['hero', 'Kroki! Ktoś jest w domu!', 'f'], ['longhorn', 'Odbitki! Chcą odbitek!', 'f'], ['lena', 'Mam je! Adamie — za tobą!', 'f']], startFight);
}
function startFight() {
  F.inFight = 1; F.lightsOut = 1; checkpoint('fight'); busy = true; if (room !== 'study') go('study'); else render();
  FIGHT.start(r => {
    F.fightDone = 1; F.inFight = 0; F.fightHits = r.taken; F.lightsOut = 0; busy = false;
    go('study'); busy = true;
    talkSeq([
      ['lena', 'Profesorze! Profesorze, słyszy pan?', 'f'], ['longhorn', 'Słyszę… tylko pokój wiruje. Ktoś mi przyłożył pałką, zanim zdążyłem przyłożyć mu laską.', 'w'],
      ['lena', 'Proszę nie wstawać. Proszę leżeć.', 'f'], ['longhorn', 'Nie zamierzam. Podłoga jest najstabilniejszą rzeczą w tym pokoju.', 'w'],
      ['hero', 'Uciekli. Jeden drzwiami, drugi przez okno. Zostawili tylko broń.', 'w'],
      ['lena', 'Nie tylko. Ten od drzwi coś upuścił — leży tam, na podłodze. Weź to, Adamie. Każdy ślad się liczy.', 'n']
    ], () => { busy = false; save(); remindMatches(); });
  });
}
// pudełko zapałek zgubione przez napastnika: trzeba je samemu podnieść, Dominika przypomina
function remindMatches() {
  let n = 0;
  const tick = () => {
    if (room !== 'study' || !F.fightDone || F.floorMatchT) return;
    if (!busy && !dlgState) say('lena', ['Adamie — przy drzwiach, na podłodze. Czerwone pudełko. Weź je!', 'Nie pomijaj tego pudełka. Może nam powiedzieć, kim byli.', 'Pudełko przy drzwiach! Potem od razu do szpitala.'][n++ % 3]);
    setTimeout(tick, 14000);
  };
  setTimeout(tick, 12000);
}
function takeFloorMatches() {
  if (F.floorMatchT) return 'Już je mam.';
  busy = true; F.floorMatchT = 1; act('pickup', () => {
    if (!has('matches')) give('matches'); F.matchT = 1; addNote('hanseatic'); fx('pick'); render();
    talkSeq([
      ['hero', 'Zapałki. „Hanseatic Star — St Katharine Docks”. Statek z Hamburga…', 'n'],
      ['lena', 'Dobrze, że je wziąłeś. Zatrzymaj je. A teraz — szpital, natychmiast.', 'f']
    ], () => toHospital());
  });
  return null;
}
function toHospital() {
  cine([{ html: '<h2>Royal Infirmary</h2><p>Noc, deszcz, czerwony krzyż nad bramą. Lekarz dyżurny mówi, że profesor ma twardą głowę. Profesor mówi, że to rodzinne.</p>', ms: 6000 }], () => { go('hospital'); arriveHospital(); }, 'college');
}

/* =====================================================================
   0.4 Szpital
   ===================================================================== */
ROOMS.hospital = {
  title: 'Szpital w Edynburgu', floor: [900, 1040, 500, 1800], sc: [.86, .96], mood: 'college', amb: null, dark: 0, step: 'stepStone',
  from: {}, start: [1300, 980, -1],
  npcs: () => [{ id: 'longhorn', x: 760, y: 900, s: .95, svg: longhornBedSvg }, { id: 'lena', x: 1080, y: 975, s: .94, svg: lenaSvg }, { id: 'nurse', x: 1700, y: 960, s: .9, svg: nurseSvg }],
  hs: () => [
    { n: 'prof. Longhorn', r: [560, 690, 400, 220], w: [990, 970], npc: 'longhorn', talk: talkLonghornBed, joke: { push: () => say('nurse', 'Proszę natychmiast odsunąć się od pacjenta!'), pull: () => say('longhorn', 'Rawicz, ciągnąć mnie za kołdrę to pan mógł na studiach. Na wykładach.'), take: () => say('longhorn', 'Mnie? Do Londynu? Z tą głową?') }, look: 'Profesor w bandażu jak turban. Wygląda jak sułtan po ciężkiej nocy.' },
    { n: 'siostra', r: [1640, 620, 120, 340], w: [1560, 970], npc: 'nurse', talk: () => dialog('nurse', () => [{ t: 'Jak on się czuje?', once: 1, lines: [['nurse', 'Lepiej niż pan wygląda, doktorze. Rano wypuścimy go do domu. Ale bez fajki.', 'h']] }, { t: 'Dziękuję.', end: true, lines: [] }]), look: 'Siostra w nakrochmalonym czepku. Rządzi tu twardszą ręką niż admirał.' },
    { n: 'Dominika', r: [1020, 620, 120, 350], w: [1180, 975], npc: 'lena', talk: () => dialog('lena', () => [{ t: 'Wszystko w porządku?', once: 1, lines: [['lena', 'Nic mi nie jest. Gorzej z profesorem. I z moją cierpliwością do Strassa.', 'f']] },
        { t: 'Jedźmy do Londynu.', if: () => !has('pass'), lines: [['lena', 'Najpierw zapytaj profesora, co dalej. On coś przed nami ukrywa — i chyba chce nam to dać.', 'n']] },
        { t: 'Jedźmy do Londynu.', if: () => has('pass') && !F.cmp38, lines: [['lena', 'Tylko po co? Połóż fotografię obok wypisu z katalogu — w ekwipunku: jedno, potem drugie.', 'n']] },
        { t: 'Jedźmy do Londynu.', if: () => has('pass') && F.cmp38, end: true, lines: [['lena', 'Samochód czeka przed szpitalem. Prowadzę ja — ty masz pęknięte żebro.', 'h']], then: () => setTimeout(leaveHospital, 300) },
        { t: 'Nic.', end: true, lines: [] }]), look: 'Dominika siedzi przy łóżku i trzyma odbitki tak, jakby ktoś miał je znowu wyrwać.' },
    { n: 'lampka nocna', r: [1500, 620, 120, 180], look: 'Nocna lampka. Świeci tak, żeby chorzy mogli spać, a siostry — czytać.' },
    { n: 'okna', r: [200, 120, 1440, 360], look: 'Za oknami świta. Deszcz ustaje — pierwszy raz od przyjazdu.' },
    { n: () => has('pass') && F.cmp38 ? 'wyjście — jedź do Londynu' : 'drzwi na korytarz', r: [1770, 470, 140, 400], w: [1740, 980], exit: () => !has('pass') ? say('hero', 'Najpierw porozmawiam z profesorem.') : !F.cmp38 ? say('hero', 'Zaraz… Po co właściwie jedziemy do Londynu? Muszę jeszcze raz porównać fotografię z wypisem z katalogu.') : leaveHospital(),
      joke: { push: () => say('nurse', 'Proszę natychmiast odsunąć się od drzwi! To nie wyjście ewakuacyjne.') } }
  ]
};
function arriveHospital() {
  busy = true;
  setTimeout(() => talkSeq([['nurse', 'Tylko krótko, proszę. Pacjent potrzebuje spokoju.', 'n'], ['longhorn', 'Pacjent potrzebuje whisky. Ale spokój też przyjmie.', 'h']], () => { busy = false; save(); }), 500);
}
function talkLonghornBed() {
  dialog('longhorn', () => [
    { t: 'Jak się pan czuje?', once: 1, lines: [['longhorn', 'Jak egipska mumia. Bandaże się zgadzają.', 'h']] },
    { t: 'Co teraz?', if: () => !has('pass'), lines: [
      ['longhorn', 'Strass nie cofnie się przed niczym. Jedźcie do Londynu, zanim on tam dotrze.', 'w'],
      ['longhorn', 'Weź to. Moja stara legitymacja współpracownika Muzeum Brytyjskiego. Wpuszczą cię do czytelni. Dalej musisz radzić sobie sam.', 'n'],
      ['longhorn', 'I jeszcze mapa Marlowa — ta z mojego gabinetu. Postawił na niej krzyżyk w dziewięćdziesiątym ósmym. Nikt nigdy nie wiedział, na jakiej podstawie.', 'n'],
      ['lena', 'Już ją mam. Zdjęłam ją ze ściany, kiedy czekaliśmy na karetkę.', 'h']], then: () => { give('pass'); give('map'); } },
    { t: 'Co z napastnikami?', once: 1, lines: () => F.fightHits <= 1 ? [
      ['longhorn', 'Jednego policja złapała na rogu ulicy — biegł z rozbitym nosem. Pańska robota, Rawicz. Marynarz. Na ramieniu tatuaż: „Hanseatic Star”.', 'n'],
      ['hero', 'Statek z Hamburga. Te same zapałki, które jeden z nich zgubił w pana gabinecie.', 'n'], ['longhorn', 'Więc wiecie, dokąd Strass wraca na noc. To już coś.', 'h']] : [
      ['longhorn', 'Uciekli obaj. Policja znalazła tylko nóż, pałkę i ślady butów pod oknem.', 'w'],
      ['longhorn', 'A pan, Rawicz, wygląda niewiele lepiej ode mnie. Siostra mówi, że ma pan pęknięte żebro.', 'n'], ['hero', 'Dam radę. Tylko nie każcie mi niczego dźwigać.', 'w']] },
    { t: 'Kim była Dominika, zanim ją poznałem?', if: () => !F.askLenaPast, lines: [
      ['longhorn', 'Nie wiem, kim była. Wiem, że mówi po polsku, angielsku, niemiecku i arabsku.', 'n'],
      ['longhorn', 'Egiptolożki rzadko znają cztery języki, Rawicz. I rzadko tak dobrze celują wazonem.', 'w']], then: () => F.askLenaPast = 1 },
    { t: 'Wracamy do Londynu.', if: () => has('pass') && !F.cmp38, lines: [['longhorn', 'Do Londynu — a czego tam szukać, Rawicz? Ma pan fotografię i wypis z katalogu. Niech pan je położy obok siebie.', 'w'], ['lena', 'Połącz je w ekwipunku, Adamie. Wybierz jedno, potem drugie.', 'n']] },
    { t: 'Wracamy do Londynu.', if: () => has('pass') && F.cmp38, end: true, lines: [['longhorn', 'Idźcie. I przynieście mi kiedyś zdjęcie Neferkaresa. Z autografem.', 'h']], then: () => setTimeout(leaveHospital, 300) },
    { t: 'Proszę odpoczywać.', end: true, lines: [] }
  ]);
}
function leaveHospital() {
  busy = true;
  cine([{ html: `${ukDriveSvg()}<p class="ccap" style="animation-delay:.3s">Edynburg → Londyn: dziewięć godzin jazdy na południe.</p>`, ms: 7000, map: true, slow: 1.3 },
    { html: '<h2>Londyn, Bloomsbury</h2><p>Kwadrans przed zamknięciem muzeum.</p>', ms: 3500 }], () => { go('bmfront'); arriveBM(); }, 'flight');
}

/* =====================================================================
   0.5 Muzeum Brytyjskie — przed zamknięciem
   ===================================================================== */
ROOMS.bmfront = {
  title: 'Muzeum Brytyjskie', floor: [880, 1040, 120, 1800], sc: [.8, .94], mood: 'adventure', amb: null, dark: 0, step: 'stepStone',
  from: {}, start: [400, 980, 1],
  npcs: () => [{ id: 'guard', x: 1110, y: 880, s: .8, svg: guardSvg }, { id: 'lena', x: 300, y: 990, s: .92, svg: lenaSvg }],
  hs: () => [
    { n: 'strażnik', r: [1060, 560, 110, 320], w: [1060, 940], npc: 'guard', talk: talkGuardFront, look: 'Strażnik z dzwonkiem. Wygląda, jakby pilnował muzeum od czasów faraonów.',
      with: { pass: () => passGuard() } },
    { n: 'drzwi muzeum', r: [870, 380, 180, 400], w: [960, 920], exit: () => F.bmIn ? (fadeScene(() => { go('gallery'); arriveGallery(); }), null) : has('pass') ? passGuard() : say('guard', 'Zamykamy za piętnaście minut, sir! Wstęp już tylko dla czytelników — z legitymacją.'), look: 'Wielkie drzwi. Ludzie wychodzą — my chcemy wejść.' },
    { n: 'kolumnada', r: [180, 300, 680, 460], look: 'Kolumny jak w greckiej świątyni. Tylko zamiast bogów — kustosze.' },
    { n: 'kolumnada', r: [1180, 300, 560, 250], look: 'Kolumny jak w greckiej świątyni. Tylko zamiast bogów — kustosze.' },
    { n: 'gołębie', r: [360, 850, 1240, 100], look: 'Gołębie z Bloomsbury. Jedyni stali bywalcy, którzy nie płacą za wstęp.' },
    { n: 'Dominika', r: [240, 640, 120, 350], w: [420, 990], npc: 'lena', talk: () => dialog('lena', () => [{ t: 'Jak wejdziemy?', lines: [['lena', has('pass') ? 'Masz legitymację Longhorna. Pokaż ją strażnikowi — i zrób minę profesora.' : 'Nie wiem. Wymyśl coś.', 'n']] }, { t: 'Nic.', end: true, lines: [] }]), look: 'Dominika patrzy na zegar nad wejściem i liczy minuty.' }
  ]
};
function arriveBM() { busy = true; setTimeout(() => talkSeq([['guard', 'Zamykamy za piętnaście minut! Proszę kierować się do wyjścia!', 'n'], ['lena', 'Musimy wejść do środka… i zostać po zamknięciu.', 'f']], () => { busy = false; save(); }), 500); }
function talkGuardFront() {
  dialog('guard', () => [
    { t: 'Chciałbym wejść.', if: () => !F.bmIn, lines: [['guard', 'O tej porze? Zamykamy za piętnaście minut, sir. Chyba że jest pan z czytelni.', 'n']] },
    { t: 'Jestem z czytelni. (Pokaż legitymację Longhorna)', if: () => has('pass') && !F.bmIn, end: true, lines: [], then: passGuard },
    { t: 'Do widzenia.', end: true, lines: [] }
  ]);
}
function passGuard() {
  if (F.bmIn) return 'Już nas wpuścił.';
  busy = true; act('use', () => talkSeq([['guard', 'Prof. Longhorn? Do czytelni, panie profesorze? Proszę, tylko szybko. I pani też.', 'n'], ['hero', '(Szeptem) Podobno wyglądam na profesora.', 'h'], ['lena', '(Szeptem) Na zmęczonego profesora.', 'h']], () => { F.bmIn = 1; render(); busy = false; save(); }));
  return null;
}

/* =====================================================================
   0.6 Galeria Egipska — panorama 5760 px (dzień: zostać po zamknięciu; noc: karta 38)
   ===================================================================== */
ROOMS.gallery = {
  title: () => F.bmNight ? 'Galeria Egipska nocą' : 'Galeria Egipska', wide: 5760, floor: [880, 1040, 80, 5680], sc: [.84, .96], mood: 'museum', amb: null, dark: () => F.bmNight ? .8 : 0, step: 'stepStone',
  from: { curator: [5140, 960, -1], archive: [2420, 960, 1], bmfront: [200, 960, 1] }, start: [200, 960, 1],
  npcs: () => [...(F.bmNight || F.guardX < 120 ? [] : [{ id: 'guard2', x: F.guardX || 1000, y: 900, s: .84, svg: guardSvg, walk: F.npcWalk ? F.guardX / 20 : null }]), { id: 'lena', x: F.lenaX || (F.bmNight ? 2700 : 560), y: 975, s: .93, svg: lenaSvg, walk: F.npcWalk ? F.lenaX / 20 + 1.6 : null }],
  hs: () => {
    const N = F.bmNight, L = [
      { n: 'Dominika', r: [(F.lenaX || (N ? 2700 : 560)) - 60, 640, 120, 340], w: [(F.lenaX || (N ? 2700 : 560)) + 130, 975], npc: 'lena', talk: talkLenaGallery, look: N ? 'Dominika trzyma latarkę jak pistolet. Bardzo pewnie.' : 'Dominika udaje zwiedzającą. Za dobrze jej to wychodzi.' },
      { n: 'wejście do holu', r: [60, 420, 200, 440], w: [160, 960], look: 'Hol główny. Tędy weszliśmy.', exit: () => say('hero', N ? 'Drzwi do holu zamknięte na noc. I dobrze.' : 'Nie wychodzimy. Mamy tu coś do zrobienia.') },
      { n: 'korytarz remontowy', r: [330, 370, 260, 490], w: [460, 960], look: () => F.signT ? 'Rusztowania i wiadra z farbą.' : 'Rusztowania, wiadra z farbą… i tabliczka „ZAMKNIĘTE — PRACE KONSERWATORSKIE”.', take: () => F.signT ? 'Nic więcej się nie przyda.' : pick('sign', 'signT', 'Tabliczka. Strażnicy szanują takie napisy bardziej niż królewskie dekrety.') },
      { n: 'drzwi Sali 61', r: [680, 460, 200, 400], w: [780, 960], look: () => F.signHung ? 'Na drzwiach wisi nasza tabliczka. Strażnik ominie tę salę.' : 'Boczna sala. Ciemna, pusta, z mnóstwem kątów do schowania się.',
        use: () => N ? 'Tu się schowaliśmy. Teraz mamy całą galerię dla siebie.' : F.signHung ? 'Wejdę, kiedy strażnik nie będzie patrzył. Dominika mogłaby go zająć.' : 'Strażnik zajrzy tu na obchodzie. Trzeba go jakoś zniechęcić.',
        with: { sign: () => { if (F.signHung) return 'Już wisi.'; act('use', () => { take0('sign'); F.signHung = 1; render(); say('hero', 'Gotowe. „Prace konserwatorskie”. Nikt nie zajrzy.'); }); return null; } } },
      { n: 'kamień z trzema pismami', r: [970, 400, 260, 480], look: () => { if (N) return 'Trzy pisma na jednym kamieniu. Bez niego nie czytalibyśmy hieroglifów.'; return 'Hieroglify, pismo demotyczne i greka. Dominika mówi, że bez tego kamienia nie czytałaby hieroglifów.'; } },
      { n: 'posąg faraona', r: [1450, 250, 300, 630], look: 'Granitowy faraon z rozbitym torsem. Patrzy ponad głowami zwiedzających od trzech tysięcy lat.' },
      { n: 'sarkofagi', r: [1980, 480, 680, 400], w: [2280, 960], look: () => F.passage ? 'Ściana za sarkofagami obróciła się na osi. Za nią — schody w dół.' : F.eyeAT ? 'Trzy malowane sarkofagi. Jeden otwarty — pusty.' : 'Trzy malowane sarkofagi. Jeden otwarty… na dnie coś leży.',
        take: () => !N ? 'Nie przy strażniku.' : F.eyeAT ? 'Pusto.' : pick('eyeA', 'eyeAT', 'Kawałek kamienia w kształcie łuku, pomalowany na niebiesko. Jak… brew?'), open: 'Jeden jest już otwarty.' },
      { n: 'Anubis z wagą', r: [2720, 400, 360, 470], w: [2900, 960], look: () => { addNote('maat'); return F.scaleOk ? 'Waga w równowadze: serce i pióro Maat. Pod cokołem odsunęła się płyta z Okiem Horusa.' : 'Anubis waży serce zmarłego. Na jednej szali serce, druga pusta. Waga przechylona.'; },
        use: () => F.scaleOk ? 'Waga jest w równowadze.' : 'Na pustej szali powinno coś leżeć. Na sądzie Ozyrysa serce waży się z… piórem.',
        with: { feather: () => { if (!N) return 'Nie przy strażniku.'; act('use', () => { take0('feather'); F.scaleOk = 1; fx('metal'); render(); talkSeq([['hero', 'Pióro na szali… Waga się wyrównuje.', 'n'], ['lena', 'Słyszałeś? Coś kliknęło w cokole!', 'f'], ['hero', 'Płyta! Z Okiem Horusa — i pustymi wgłębieniami.', 'w']]); }); return null; } } },
      F.scaleOk && !F.eyeDone && { n: 'płyta z Okiem Horusa', r: [2730, 790, 200, 80], w: [2840, 960], look: 'Kontur Oka Horusa z sześcioma pustymi wgłębieniami. Napis: „Złóż oko, by spojrzało na Thota”.', use: () => puzzle('eye'), with: { eyeA: () => puzzle('eye'), eyeB: () => puzzle('eye') } },
      { n: 'gablota bogini Maat', r: [3310, 620, 220, 300], w: [3420, 960], look: () => F.featherT ? 'Złota Maat bez pióra. Odłożę je potem. Obiecuję.' : 'Złota figurka bogini Maat z piórem prawdy we włosach. Gablota zamknięta na kluczyk.',
        open: () => F.featherT ? 'Już otwarta.' : 'Zamknięta na kluczyk.', take: () => F.featherT ? 'Pióro już mam.' : 'Gablota jest zamknięta.',
        with: { keyMaat: () => { if (!N) return 'Nie przy strażniku.'; if (F.featherT) return 'Już otwarta.'; take0('keyMaat'); return pick('feather', 'featherT', 'Klik. Pióro Maat — lekkie jak oddech.'); } } },
      { n: 'posąg Thota', r: [3790, 460, 240, 420], look: 'Thot z głową ibisa, skryba bogów. W dłoniach paleta. Oko Horusa „spogląda na Thota” — patrzy w tę stronę.' },
      { n: 'gablota ze zwierzętami', r: [4400, 620, 360, 300], w: [4580, 960], look: 'Mumie kotów i urny kanopskie. Koty patrzą na mnie z wyrzutem.', take: 'Kotom niczego nie zabieram.', open: 'Szyba jest przyklejona na stałe.' },
      { n: 'drzwi kustosza', r: [5050, 470, 180, 390], w: [5140, 960], look: 'Pokój kustosza. Zamknięty.', open: openCurator, use: openCurator, exit: () => F.curOpen ? go('curator') : openCurator() },
      { n: 'magazyn B', r: [5400, 470, 200, 390], w: [5500, 960], look: () => F.magOpen ? 'Regał 38 pusty — został na nim tylko ślad po teczce i kartka: „Pod okiem Anubisa. — W.”' : 'Magazyn B. Żelazne drzwi. Tu według katalogu trafiła karta 38.',
        open: () => F.magOpen ? 'Już otwarty.' : 'Zamknięty na solidny zamek. Klucz musi mieć kustosz.', with: { keyB: () => { if (!N) return 'Nie przy strażniku.'; F.magOpen = 1; take0('keyB'); fx('metal'); render(); addNote('magB');
          give('eyeB'); F.eyeBT = 1; return 'Regał 38 — pusty. Ktoś zabrał kartę dawno temu. Na półce leży kartka „Pod okiem Anubisa. — W.”, a przy niej kamienna spirala: ogon Oka Horusa. W. zostawił ją dla tego, kto przyjdzie po kartę.'; } } },
      F.passage && { n: 'tajne przejście', r: [2380, 470, 140, 390], w: [2420, 960], look: 'Wąskie schody w dół, do ciemności.', exit: () => fadeScene(() => { go('archive'); arriveArchive(); }) }
    ];
    if (!N) L.push({ n: 'strażnik', r: [940, 570, 120, 330], w: [1140, 960], npc: 'guard2', talk: () => dialog('guard2', () => [{ t: 'Gdzie jest toaleta?', lines: [['guard2', 'W holu, sir. I proszę się pośpieszyć — robię ostatni obchód. Zaglądam za każdy sarkofag.', 'n']] }, { t: 'Nic, dziękuję.', end: true, lines: [] }]), look: 'Strażnik robi obchód i zagląda za każdy sarkofag.' });
    return L.filter(Boolean);
  }
};
NOTES.magB = '<b>Magazyn B:</b> regał 38 pusty. Kartka: „Pod okiem Anubisa. — W.” i kamienna spirala — ogon Oka Horusa. Karta 38 jest gdzieś pod wagą Anubisa.';
function arriveGallery() {
  if (F.bmNight) return;
  busy = true; setTimeout(() => talkSeq([['guard2', 'Ostatni obchód! Galeria zamyka się za dziesięć minut!', 'n'], ['lena', '(Szeptem) Trzeba się gdzieś schować. On zagląda wszędzie.', 'f']], () => { busy = false; save(); }), 500);
}
function talkLenaGallery() {
  dialog('lena', () => F.bmNight ? [
    { t: 'Od czego zaczynamy?', lines: [['lena', !F.curOpen ? 'Od pokoju kustosza na końcu galerii. Kartoteka powie, gdzie jest karta 38.' : !F.scaleOk ? 'Karta katalogowa mówi: „waga Maat”. Anubis waży serce z piórem Maat.' : !F.eyeDone ? 'Złóż Oko Horusa na płycie. Brakujące kawałki? Jeden w otwartym sarkofagu. A klucz od kustosza — magazyn B, regał 38. Może coś tam zostało.' : 'Schody za sarkofagami. Chodźmy.', 'n']] },
    { t: 'Narysuj mi Oko Horusa.', if: () => F.scaleOk && !NOTEBOOK.includes('eye'), lines: [['lena', 'Proszę. Brew u góry, źrenica w środku, kąciki po bokach, a pod spodem łza i spiralny ogon. Zapisałam ci w notatniku.', 'h']], then: () => addNote('eye') },
    { t: 'Nic.', end: true, lines: [] }
  ] : [
    { t: 'Zajmij strażnika. Wchodzę do Sali 61.', if: () => F.signHung, end: true, lines: [], then: hideInSala },
    { t: 'Jak tu zostać po zamknięciu?', lines: [['lena', F.signHung ? 'Tabliczka wisi. Zajmę strażnika rozmową, a ty wślizgniesz się do sali.' : F.signT ? 'Powieś tabliczkę na drzwiach bocznej sali. Strażnicy omijają remonty.' : 'W korytarzu remontowym widziałam tabliczkę „Zamknięte”. Strażnicy omijają takie sale.', 'n']] },
    { t: 'Nic.', end: true, lines: [] }
  ]);
}
function hideInSala() {
  busy = true; F.lenaX = 1000;
  render();
  talkSeq([['lena', 'Przepraszam pana, gdzie tu jest toaleta? Zgubiłam się — te wszystkie mumie wyglądają tak samo…', 'h'], ['guard2', 'Ależ proszę, madame, zaprowadzę panią do holu…', 'n']], () => {
    // strażnik i Dominika odchodzą w stronę holu; Adam w tym czasie wślizguje się do Sali 61
    F.guardX = 1000; const away = setInterval(() => {
      if (room !== 'gallery' || F.bmNight) return clearInterval(away);
      F.npcWalk = 1; F.guardX -= 14; F.lenaX = F.guardX - 90; render();
      if (F.guardX < 120) { clearInterval(away); F.npcWalk = 0; F.lenaX = 60; render(); }
    }, 40);
    setTimeout(() => walk(780, 960, () => { hero.dir = -1; fadeScene(() => {
      clearInterval(away); F.npcWalk = 0; F.bmNight = 1; F.lenaX = 2700; F.guardX = 0; give('lamp');
      cine([{ html: '<h2>Godzina 21:40</h2><p>Muzeum Brytyjskie śpi. Dominika wraca bocznymi schodami — z latarką z kantorka strażnika.</p>', ms: 5500 }], () => {
        go('gallery'); busy = true;
        talkSeq([['lena', 'Jestem. Strażnik pije herbatę w holu i nie ruszy się do rana.', 'h'], ['hero', 'Karta 38. Gdzie zaczynamy?', 'n'], ['lena', 'Pokój kustosza. Na samym końcu galerii.', 'n']], () => { busy = false; save(); });
      }, 'museum');
    }); }), 900);
  });
}
function openCurator() {
  if (!F.bmNight) return 'Nie przy strażniku.';
  if (F.curOpen) { go('curator'); return null; }
  busy = true; F.lenaX = 4920; render();
  talkSeq([['hero', 'Zamknięte. Gdybym miał wytrych…', 'w'], ['lena', 'Odsuń się.', 'n'], ['lena', '(Wyjmuje spinkę z włosów. Klik.) Proszę.', 'h'], ['hero', 'Gdzie się tego nauczyłaś?', 'w'], ['lena', 'Mam talenty, o których nie piszą w doktoratach.', 'h']], () => { fx('metal'); F.curOpen = 1; render(); busy = false; save(); });
  return null;
}

/* ---------- pokój kustosza ---------- */
ROOMS.curator = {
  title: 'Pokój kustosza', floor: [880, 1040, 200, 1840], sc: [.86, .98], mood: 'museum', amb: null, dark: .55, step: 'stepStone',
  from: {}, start: [1760, 970, -1],
  npcs: () => [],
  hs: () => [
    { n: 'kartoteka', r: [160, 300, 520, 560], w: [520, 960], look: 'Szuflady opisane sygnaturami. Gdzieś tu jest karta Papirusu Aniego.', open: () => puzzle('catalog'), use: () => puzzle('catalog') },
    { n: 'tablica z kluczami', r: [1100, 250, 300, 200], w: [1250, 960], look: () => F.keyMaatT ? 'Klucze do gablot. Jednego brakuje — mam go.' : 'Klucze do gablot. Jeden ma niebieską zawieszkę: „gablota 4 — Maat”.', take: () => F.keyMaatT ? 'Reszta się nie przyda.' : pick('keyMaat', 'keyMaatT', 'Kluczyk do gabloty Maat.') },
    { n: 'biurko', r: [980, 620, 640, 260], w: [1300, 960], look: 'Biurko kustosza. Stos korespondencji i przycisk do papieru w kształcie skarabeusza.' },
    { n: 'zegar', r: [1650, 210, 140, 520], look: 'Zegar tyka głośno. W nocnym muzeum brzmi jak kroki.' },
    { n: 'okno', r: [760, 120, 260, 360], look: 'Księżyc nad Bloomsbury.' },
    { n: 'drzwi do galerii', r: [1860, 440, 60, 420], w: [1800, 970], exit: () => go('gallery') }
  ]
};
PZ.catalog = function () {
  const SIG = ['EA 10002', 'EA 10183', 'EA 10470', 'EA 10471', 'EA 9901', 'EA 10057', 'EA 10740', 'EA 10477', 'EA 10010', 'EA 10204', 'EA 10407', 'EA 10370', 'EA 10541', 'EA 10088', 'EA 10476', 'EA 10300'];
  closeUp('Kartoteka kustosza', `<div class="cols"><div style="flex:2 1 420px"><div class="drawers">${SIG.map((s, i) => `<button data-i="${i}">${s}</button>`).join('')}</div></div>
    <div><p>Szesnaście szuflad opisanych sygnaturami. Która należy do Papirusu Aniego?</p><p style="font-size:.9em">Podpowiedź: litografia profesora Longhorna podaje sygnaturę.</p>${noteBtn}<div id="cardOut"></div></div></div>`);
  bindNoteBtn();
  $('cBody').querySelector('.drawers').onclick = e => { const b = e.target.closest('button'); if (!b) return; fx('paper'); const i = +b.dataset.i;
    if (SIG[i] === 'EA 10470') {
      F.cardRead = 1; addNote('card'); if (!F.keyBT) { F.keyBT = 1; give('keyB'); }
      $('cardOut').innerHTML = '<div class="notebook"><p><b>Karta katalogowa:</b> „Ani, karta 38 — wycofana. Magazyn B. Klucz: waga Maat, słowo Thota.”</p><p>Pod kartą leży ciężki klucz z blaszką „B”.</p></div>';
      cmsg('Jest! Karta Papirusu Aniego — i klucz do magazynu B.', 'good'); A.sfx('solve'); render();
    } else cmsg(`${SIG[i]}: ${['same pocztówki z Kairu', 'skorupy z Abydos', 'rachunki za gips', 'papirus z przepisem na piwo', 'listy kustosza do ciotki'][i % 5]}.`);
  };
};

/* ---------- zagadka: Oko Horusa ---------- */
PZ.eye = function () {
  const P = {
    brow: { n: 'brew', d: 'M70 74 Q200 14 330 64 L330 82 Q200 36 70 92Z', item: 'eyeA' },
    nose: { n: 'kącik przy nosie', d: 'M88 134 Q120 108 168 104 L168 164 Q120 162 88 134Z' },
    pupil: { n: 'źrenica', d: 'M172 134 a28 28 0 1 0 56 0 a28 28 0 1 0 -56 0Z' },
    temple: { n: 'kącik przy skroni', d: 'M232 104 Q292 110 332 132 Q292 160 232 164Z' },
    tear: { n: 'łza', d: 'M186 170 h18 l-4 70 h-10z' },
    spiral: { n: 'spiralny ogon', d: 'M232 172 Q254 236 296 236 Q332 232 328 204 Q322 186 300 194 L296 182 Q336 170 342 206 Q344 250 296 252 Q246 250 220 176Z', item: 'eyeB' }
  };
  const placed = F.eyeP || (F.eyeP = {});
  let pickK = null;
  const avail = k => !P[k].item || has(P[k].item) || placed[k];
  const draw = () => {
    $('eyeSvg').innerHTML = `<rect width="400" height="270" fill="#5a4a38"/><text x="200" y="262" text-anchor="middle" font-size="14" font-family="Cinzel,serif" fill="#d8c8a0">„Złóż oko, by spojrzało na Thota”</text>
      ${Object.entries(P).map(([k, p]) => placed[k] ? `<path d="${p.d}" fill="#2a5a8a" stroke="#d4a83a" stroke-width="3"/>` : `<path class="slot" data-s="${k}" d="${p.d}" fill="#3a2e22" stroke="#c8b890" stroke-width="2.5" stroke-dasharray="7 5"/>`).join('')}`;
    $('eyeTray').innerHTML = Object.entries(P).filter(([k]) => !placed[k]).map(([k, p]) => avail(k)
      ? `<button data-k="${k}" class="${pickK === k ? 'sel' : ''}" aria-label="${p.n}"><svg viewBox="60 0 300 260"><path d="${p.d}" fill="#2a5a8a" stroke="#1a2a3a" stroke-width="3"/></svg><span>${p.n}</span></button>`
      : `<button disabled aria-label="brakujący kawałek: ${p.n}"><span>? ${p.n}<br><small>brak — szukaj w galerii</small></span></button>`).join('');
  };
  closeUp('Płyta z Okiem Horusa', `<div class="cols"><div style="flex:2 1 420px"><svg id="eyeSvg" viewBox="0 0 400 270" style="width:100%;border-radius:6px"></svg></div>
    <div><p>Wybierz kamienny kawałek, a potem kliknij pasujące wgłębienie. Każdy kawałek pasuje tylko do jednego miejsca.</p><div class="eyetray" id="eyeTray"></div>${noteBtn}</div></div>`);
  bindNoteBtn(); draw();
  $('eyeTray').onclick = e => { const b = e.target.closest('button'); if (!b || b.disabled) return; pickK = pickK === b.dataset.k ? null : b.dataset.k; fx('click'); draw(); };
  $('eyeSvg').onclick = e => {
    const s = e.target.closest('.slot'); if (!s) return;
    if (!pickK) return cmsg('Najpierw wybierz kawałek z prawej.');
    if (s.dataset.s !== pickK) { fx('stone'); return cmsg(`${P[pickK].n[0].toUpperCase() + P[pickK].n.slice(1)} tu nie wchodzi — kształt się nie zgadza.`); }
    placed[pickK] = 1; if (P[pickK].item) take0(P[pickK].item); pickK = null; fx('metal'); draw();
    const left = Object.keys(P).filter(k => !placed[k]);
    if (!left.length) solved('Oko jest całe! Kamień zgrzyta — ściana za sarkofagami obraca się na osi…', () => { F.eyeDone = 1; F.passage = 1; F.lenaX = 2600; render(); shake(); fx('rumble'); say('lena', 'Schody! Prowadzą w dół — pod galerię!'); });
    else cmsg(left.every(k => !avail(k)) ? `Brakuje jeszcze ${left.length === 1 ? 'jednego kawałka' : left.length + ' kawałków'}. Trzeba ich poszukać w galerii.` : 'Pasuje!', 'good');
  };
};

/* =====================================================================
   Tajny gabinet i karta 38
   ===================================================================== */
ROOMS.archive = {
  title: 'Tajny gabinet dawnego kustosza', floor: [890, 1040, 300, 1800], sc: [.86, .98], mood: 'museum', amb: null, dark: () => F.strassIn ? .3 : .55, step: 'stepStone',
  from: {}, start: [420, 960, 1],
  npcs: () => F.strassIn ? [{ id: 'lena', x: 700, y: 975, s: .93, svg: lenaSvg }, { id: 'men', x: 1450, y: 930, s: .86, svg: (x, y, s) => thugSvg(x, y, s, { lamp: 1 }) }, { id: 'rival', x: 1250, y: 960, s: .94, svg: rivalSvg }, { id: 'men2', x: 1620, y: 950, s: .88, svg: (x, y, s) => thugSvg(x, y, s, { gun: 1 }) }, { id: 'men3', x: 1780, y: 935, s: .84, svg: (x, y, s) => thugSvg(x, y, s, { lamp: 1 }) }]
    : [{ id: 'lena', x: 700, y: 975, s: .93, svg: lenaSvg }],
  hs: () => [
    { n: 'regał z teczkami', r: [530, 300, 760, 420], w: [900, 960], look: 'Dwanaście identycznych teczek. Sygnatury zapisane egipskimi liczbami.', open: () => F.card38T ? 'Kartę już mam.' : puzzle('folders'), use: () => F.card38T ? 'Kartę już mam.' : puzzle('folders') },
    { n: 'biurko z 1890 roku', r: [1380, 640, 440, 260], w: [1500, 960], look: 'Biurko z 1890 roku. Pod warstwą kurzu — inicjał „W.” wycięty w blacie.' },
    { n: 'pajęczyny', r: [0, 0, 300, 200], look: 'Nikt tu nie sprzątał od czasów królowej Wiktorii.' },
    { n: 'Dominika', r: [640, 620, 120, 350], w: [820, 975], npc: 'lena', talk: () => dialog('lena', () => [{ t: 'Jak czytać te liczby?', lines: [['lena', 'Kreska to jeden, pałąk — taki łuk — to dziesięć, zwój to sto. Najpierw pisze się większe znaki. Szukamy trzech pałąków i ośmiu kresek.', 'n']], then: () => addNote('numbers') }, { t: 'Nic.', end: true, lines: [] }]), look: 'Dominika świeci latarką na teczki.' },
    { n: 'schody w górę', r: [80, 460, 300, 400], w: [300, 960], exit: () => say('hero', 'Nie wyjdę bez karty 38.') }
  ]
};
function arriveArchive() { if (F.card38T) return; busy = true; setTimeout(() => talkSeq([['lena', 'Gabinet dawnego kustosza… Nikt tu nie zaglądał od pół wieku.', 'w'], ['hero', 'Teczki. Sygnatury zapisane hieroglifami.', 'n']], () => { busy = false; addNote('numbers'); save(); }), 500); }
PZ.folders = function () {
  const NUM = [12, 83, 25, 47, 103, 64, 56, 38, 29, 91, 70, 130];
  const glyphs = n => { let o = '', x = 6; const h = Math.floor(n / 100), t = Math.floor(n % 100 / 10), u = n % 10;
    for (let i = 0; i < h; i++) { o += `<path d="M${x + 7} 34 q-8 -10 0 -18 q8 -6 10 4 q0 8 -6 6" stroke="#3a2410" stroke-width="2.5" fill="none"/>`; x += 18; }
    for (let i = 0; i < t; i++) { o += `<path d="M${x} 36 V24 Q${x + 6} 14 ${x + 12} 24 V36" stroke="#3a2410" stroke-width="2.5" fill="none"/>`; x += 14; }
    for (let i = 0; i < u; i++) { o += `<path d="M${x + 2} 16 V36" stroke="#3a2410" stroke-width="2.5"/>`; x += 6; }
    return `<svg viewBox="0 0 ${Math.max(60, x + 6)} 44">${o}</svg>`; };
  closeUp('Teczki dawnego kustosza', `<div class="cols"><div style="flex:2 1 460px"><div class="folders">${NUM.map((n, i) => `<button data-i="${i}" aria-label="teczka ${i + 1}">${glyphs(n)}</button>`).join('')}</div></div>
    <div><p>Na każdej teczce sygnatura zapisana egipskimi liczbami. Szukamy <b>karty 38</b>.</p><p style="font-size:.9em">Kreska = 1, pałąk (∩) = 10, zwój = 100. Większe znaki pisze się najpierw.</p>${noteBtn}</div></div>`);
  bindNoteBtn();
  $('cBody').querySelector('.folders').onclick = e => { const b = e.target.closest('button'); if (!b || b.disabled) return; const n = NUM[+b.dataset.i];
    if (n === 38) return solved('Teczka 38. W środku, między dwiema kartkami bibuły — złocista karta Księgi Umarłych.', () => { F.card38T = 1; give('card38'); render(); setTimeout(confrontation, 600); });
    mistake(n === 83 ? 'Osiem pałąków i trzy kreski — to 83, nie 38.' : `To teczka ${n}. Policz jeszcze raz pałąki (dziesiątki) i kreski (jedności).`); };
};

/* ---------- 0.7 Konfrontacja ze Strassem ---------- */
function confrontation() {
  busy = true; fx('metal');
  talkSeq([['lena', 'Mamy ją, Adamie! Karta 38!', 'h'], ['hero', 'Ciii… Słyszałaś? Zamek.', 'f']], () => {
    F.strassIn = 1; render(); fx('slam');
    talkSeq([
      ['rival', 'Adam Rawicz. Getynga, rok dwudziesty trzeci. Wciąż nosisz ten kapelusz.', 'h'],
      ['hero', 'Erich. A ty wciąż sprzedajesz cudze odkrycia.', 'f'],
      ['rival', 'Panno Sowińska… a może mam mówić: pani porucznik? Wywiad Jego Królewskiej Mości przysyła coraz ładniejszych agentów.', 'h'],
      ['hero', 'Dominiko…?', 'w'],
      ['lena', '…To nie tak, jak myślisz. To znaczy: tak. Ale nie tylko.', 'f'],
      ['rival', 'Dałeś się nabrać, Adamie. Jak zawsze. Pracuj ze mną: Berlin płaci dobrze, a historia zapamięta zwycięzców.', 'n']
    ], () => dialog('rival', confOpts, true));
  });
}
function confOpts() {
  return [
    { t: 'Dlaczego Berlin?', if: () => !F.cfBerlin, lines: [['rival', 'Bo Berlin myśli o następnym tysiącleciu. Zbieramy artefakty mocy, Adamie. Nowy porządek potrzebuje starych bogów.', 'n'], ['hero', 'Stare bogi mają paskudny zwyczaj karania złodziei.', 'f']], then: () => F.cfBerlin = 1 },
    { t: 'Co mówią trzy papirusy?', if: () => !F.cfWhat, lines: [['rival', 'Zobaczysz… w gazetach. Pod moim nazwiskiem.', 'h']], then: () => F.cfWhat = 1 },
    { t: 'Zastanowię się.', if: () => !F.cfThink, lines: [['hero', 'Daj mi chwilę. To poważna propozycja.', 'n'], ['rival', 'Masz minutę. Tyle, ile wypala się zapałka.', 'n'], ['hero', '(Kątem oka widzi, jak Dominika powoli sięga po latarkę.)', 'w']], then: () => F.cfThink = 1 },
    { t: 'Nie.', end: true, lines: [['hero', 'Nie, Erich. Ani za pieniądze Berlina, ani za miejsce w historii.', 'f'], ['rival', 'Szkoda. Zawsze byłeś sentymentalny.', 'n']], then: confEnd }
  ];
}
function confEnd() {
  busy = true;
  talkSeq([['rival', 'Kartę, proszę. Powoli.', 'n']], () => {
    take0('card38'); fx('paper');
    talkSeq([['rival', 'Dziękuję. Panowie — zabierzcie ich na dół i…', 'n'], ['lena', 'Teraz!', 'f']], () => {
      F.strassIn = 0; render(); $('scene').insertAdjacentHTML('beforeend', '<div class="flash"></div>'); setTimeout(() => document.querySelector('.flash')?.remove(), 900);
      fx('slam'); shake();
      talkSeq([['men', 'Licht! Schießt!', 'f'], ['hero', 'W nogi!', 'f']], startMuseum);
    });
  });
}

/* ---------- 0.8 Ucieczka przez muzeum ---------- */
function startMuseum() {
  F.inMuseum = 1; checkpoint('museum'); busy = true;
  MUSEUM.start(r => {
    F.musDone = 1; F.inMuseum = 0; F.musHits = r.hits; F.musSeen = r.seen; busy = false;
    go('street'); arriveStreet();
  });
}

/* =====================================================================
   0.9 Ulica za muzeum → Ogon → doki
   ===================================================================== */
ROOMS.street = {
  title: 'Ulica za muzeum', floor: [900, 1040, 120, 1800], sc: [.84, .96], mood: 'tense', amb: 'rain', dark: 0, step: 'stepStone',
  from: {}, start: [480, 980, 1],
  npcs: () => [{ id: 'lena', x: 820, y: 985, s: .93, svg: lenaSvg }],
  hs: () => [
    { n: 'Dominika', r: [760, 640, 120, 350], w: [960, 985], npc: 'lena', talk: talkLenaStreet, look: 'Dominika stoi w deszczu. Pierwszy raz widzę, że nie wie, co powiedzieć.' },
    { n: 'nasz samochód', r: [1160, 740, 680, 290], w: [1110, 995], look: 'Nasz wynajęty samochód. Gotowy do drogi.', use: () => F.streetTalk ? startTail() : 'Najpierw muszę porozmawiać z Dominiką.', exit: () => F.streetTalk ? startTail() : say('hero', 'Najpierw muszę porozmawiać z Dominiką.') },
    { n: 'rampa dostaw', r: [300, 520, 300, 360], look: 'Rampa dostaw. Tędy uciekliśmy.' },
    { n: 'latarnia', r: [1080, 560, 80, 360], look: 'W deszczu latarnia wygląda jak latarnia morska.' }
  ]
};
function arriveStreet() {
  busy = true; fx('rumble');
  setTimeout(() => talkSeq([
    ['hero', 'Słyszysz? Czarny samochód. Odjeżdża… z kartą 38.', 'f'],
    ['hero', 'Wywiad. Od początku?', 'f'],
    ['lena', 'Od Londynu. Papirus zniknął z naszego muzeum, a Berlin od roku skupuje egipskie zabytki. Potrzebowałam kogoś, kto zna Strassa.', 'n'],
    ['lena', 'Nie wiedziałam, że cię polubię.', 'w'],
    ['hero', '…Pogadamy o tym później. Gdzie on jedzie?', 'n']
  ], () => { F.lenaTruth = 1; addNote('lena'); busy = false; save(); }), 600);
}
function talkLenaStreet() {
  dialog('lena', () => [
    { t: 'Gdzie on jedzie? (Pokaż zapałki)', if: () => !F.streetTalk && has('matches'), end: true, lines: [['hero', '„Hanseatic Star — St Katharine Docks”. Ci ludzie nosili to w kieszeniach.', 'n'], ['lena', 'Statek z Hamburga. Doki św. Katarzyny, przy Tower. Jedźmy za nim!', 'f']], then: () => { F.streetTalk = 1; save(); } },
    { t: 'Gdzie on jedzie?', if: () => !F.streetTalk && !has('matches'), end: true, lines: [['lena', 'Masz… zapałki z kieszeni tego napastnika w Edynburgu. „Hanseatic Star — St Katharine Docks”. Statek z Hamburga. Jedziemy!', 'f']], then: () => { give('matches'); F.streetTalk = 1; save(); } },
    { t: 'Czy ktokolwiek ci płaci za lubienie mnie?', if: () => !F.askPaid, lines: [['lena', 'Nie. To robię za darmo. I bez rozkazu.', 'h']], then: () => F.askPaid = 1 },
    { t: 'Do samochodu.', if: () => F.streetTalk, end: true, lines: [['lena', 'Prowadzę mapę. Ty prowadź auto. I nie za blisko.', 'n']], then: () => setTimeout(startTail, 300) },
    { t: 'Nic.', end: true, lines: [] }
  ]);
}
function startTail() {
  F.inTail = 1; checkpoint('tail'); busy = true;
  fadeScene(() => TAIL.start(r => { F.tailDone = 1; F.inTail = 0; F.tailBumps = r.bumps; F.tailSus = r.maxSus || 0; F.docksAlert = r.bumps >= 4 || F.tailSus >= 45 ? 1 : 0; busy = false; go('dockgate'); arriveDockgate(); }));
  return null;
}

/* ---------- doki ---------- */
/* ---------- brama doków: najpierw trzeba minąć wartownika ---------- */
ROOMS.dockgate = {
  title: 'Brama doków St Katharine', floor: [920, 1040, 120, 1800], sc: [.84, .96], mood: 'museum', amb: 'rain', dark: 0, step: 'stepStone',
  from: { docks: [940, 980, 1] }, start: [260, 985, 1],
  npcs: () => [{ id: 'lena', x: F.guardAway ? 1560 : 480, y: F.guardAway ? 975 : 990, s: .93, svg: lenaSvg }, ...(F.guardAway ? [] : [{ id: 'thug', x: 1150, y: 965, s: .9, svg: (x, y, s) => thugSvg(x, y, s, { lamp: 1 }) }])],
  hs: () => [
    { n: 'Dominika', r: F.guardAway ? [1500, 650, 120, 340] : [420, 650, 120, 350], w: F.guardAway ? [1440, 985] : [620, 990], npc: 'lena', talk: talkLenaGate,
      look: F.guardAway ? 'Dominika stoi w drzwiach wartowni i coś tłumaczy. Wartownik kręci korbką telefonu.' : 'Dominika poprawia kapelusz i przygląda się wartownikowi. Widzę, że coś knuje.' },
    !F.guardAway && { n: 'wartownik', r: [1090, 620, 130, 360], w: [980, 985], npc: 'thug', joke: { pull: 'Mógłbym. Raz. Potem on pociągnąłby mnie — na posterunek.', push: 'Ma dwa metry i latarkę. Ja mam kapelusz. Nie.', take: 'Wartownika? Do kieszeni się nie zmieści.' }, look: 'Wartownik z latarką. Stoi dokładnie przed furtką i nikogo nie wpuszcza.',
      talk: () => dialog('thug', () => [
        { t: 'Dobry wieczór. Muszę wejść do doków.', lines: [['thug', 'Pass? Kein Pass — kein Eintritt. No pass, no entry!', 'f'], ['hero', 'Po angielsku pewnie też odmawia równie uprzejmie.', 'n']] },
        { t: 'Do kogo należy magazyn nr 7?', lines: [['thug', 'Hanseatic Line. Privat. Gehen Sie!', 'f']] },
        { t: '(Odejdź)', end: true, lines: [] }]) },
    { n: 'brama', r: [840, 520, 400, 360], w: [940, 980],
      look: () => F.guardAway ? 'Furtka w lewym skrzydle bramy jest uchylona. Za nią nabrzeże i magazyn nr 7.' : 'Żelazna brama doków, zamknięta na kłódkę. W lewym skrzydle jest furtka, ale przed nią stoi wartownik.',
      open: () => F.guardAway ? (go('docks'), arriveDocks(), null) : 'Wartownik stoi tuż obok. Najpierw trzeba go czymś zająć.',
      exit: () => F.guardAway ? (go('docks'), arriveDocks()) : say('hero', 'Nie przy wartowniku.'), use: () => F.guardAway ? (go('docks'), arriveDocks(), null) : 'Nie przy wartowniku.', push: () => F.guardAway ? (go('docks'), arriveDocks(), null) : 'Zamknięta na kłódkę. I pilnowana.' },
    { n: 'kłódka', r: [910, 660, 60, 60], look: 'Ciężka kłódka na łańcuchu. Spinką Dominiki bym tego nie otworzył.' },
    { n: 'wartownia', r: [1340, 500, 260, 380], look: () => F.guardAway ? 'W okienku wartowni: wartownik przy telefonie. Plecami do bramy.' : 'Wartownia z telefonem. W oknie świeci się lampa.', open: () => F.guardAway ? 'Dominika ma tam wszystko pod kontrolą.' : 'Wartownik by mnie zobaczył.' },
    { n: 'tablica', r: [150, 560, 440, 140], look: 'ST KATHARINE DOCK — Port of London Authority. Wstęp tylko z przepustką.' },
    { n: 'rozkład rejsów', r: [560, 760, 150, 96], look: 'Hanseatic Line, „Hanseatic Star” do Hamburga — wypływa o 5:30. Strass ma czas do świtu.' },
    { n: 'ogrodzenie', r: [1600, 540, 320, 340], look: 'Sztachety z drutem kolczastym. Tędy nie przejdę bez podartej marynarki. I skóry.' },
    { n: 'mur', r: [0, 460, 150, 420], look: 'Wysoki ceglany mur. Port strzeże się lepiej niż muzeum.' }
  ].filter(Boolean)
};
function arriveDockgate() {
  busy = true;
  setTimeout(() => talkSeq([['lena', 'Samochód Strassa wjechał przez tę bramę. Wartownik go przepuścił bez słowa.', 'n'], ['hero', 'My przepustki nie mamy. A mur jest za wysoki.', 'n'], ['lena', 'Wartownik jest Niemcem. Zostaw go mnie.', 'h']], () => { busy = false; save(); }), 500);
}
function talkLenaGate() {
  dialog('lena', () => [
    { t: 'Zajmij wartownika.', if: () => !F.guardAway, end: true, lines: [['lena', 'Stań w cieniu przy murze. Jak odwróci się plecami — furtka.', 'n']], then: () => {
      busy = true;
      walk(300, 990, () => { hero.dir = 1;
        talkSeq([['lena', 'Entschuldigung! Ich habe mich verlaufen… Mein Schiff nach Hamburg — die „Hanseatic Star”, ja? Mein Mann wartet an Bord!', 'h'], ['thug', 'Die „Star”? Gnädige Frau, um diese Zeit…', 'n'], ['lena', 'Bitte! Rufen Sie das Schiff an? Ich habe meine Fahrkarte verloren…', 'f'], ['thug', 'Na gut, na gut… Kommen Sie, ich telefoniere vom Häuschen.', 'n']],
          () => { F.guardAway = 1; fx('door'); render(); busy = false; say('hero', 'Poszedł z nią do wartowni. Furtka uchylona… Ale długo jej tam nie potrzyma. Szybko — i muszę się gdzieś schować, zanim wróci!', () => startGateTimer()); }); }); } },
    { t: 'Jak się dostaniemy do środka?', if: () => !F.guardAway, lines: [['lena', 'Przez furtkę w bramie. Trzeba tylko, żeby wartownik patrzył w drugą stronę.', 'n']] },
    { t: 'Idziesz?', if: () => F.guardAway, lines: [['lena', '(szeptem) Idź! Dołączę, jak wróci na posterunek. Tylko schowaj się po tamtej stronie — jak cię zobaczy, koniec.', 'f']] },
    { t: 'Nic.', end: true, lines: [] }
  ]);
}
/* ---------- nabrzeże za bramą ---------- */
// wartownik wraca po 30 s: trzeba w tym czasie przejść furtką i znaleźć kryjówkę po drugiej stronie
let gateClock = null;
function gateUi() { let el = $('gateTimer'); if (!el) { el = document.createElement('div'); el.id = 'gateTimer'; $('roomTitle').after(el); } return el; }
function startGateTimer() {
  F.gateT = easyGate() ? 40 : 30; F.dockHid = 0; clearInterval(gateClock); const el = gateUi(); el.hidden = false;
  gateClock = setInterval(() => {
    if (room !== 'dockgate' && room !== 'docks') return stopGate();
    if (busy || dlgState) return;
    F.gateT -= .1; el.innerHTML = 'Wartownik wróci za ' + Math.max(0, Math.ceil(F.gateT)) + ' s' + (room === 'docks' && !F.dockHid ? '<small>schowaj się za skrzyniami przy dźwigu</small>' : ''); el.classList.toggle('low', F.gateT < 10);
    // druga podpowiedź: Adam stoi na widoku, a czas się kończy
    if (room === 'docks' && !F.dockHid && !F.hideHint && F.gateT < 12 && !hero.act) { F.hideHint = 1; say('hero', '(szeptem) Kroki przy bramie… Szybko — za skrzynie przy dźwigu!'); }
    if (F.gateT <= 0) { stopGate(); guardBack(); }
  }, 100);
}
const easyGate = () => (F.gateFail || 0) >= 2; // po dwóch porażkach — więcej czasu
function stopGate() { clearInterval(gateClock); gateClock = null; const el = $('gateTimer'); if (el) el.hidden = true; }
// sekwencja z wartownikiem: dokończy się nawet wtedy, gdy rozmowę przerwie inna wypowiedź (zabezpieczenie czasowe)
function guardSeq(lines, done, ms) { let ok = 0; const fin = () => { if (ok) return; ok = 1; done(); }; talkSeq(lines, fin); if (autoTalk) setTimeout(fin, ms); }
function guardBack() {
  busy = true;
  // Adam przerywa marsz i czynność — inaczej jego kwestia po dojściu przerwałaby rozmowę z wartownikiem
  Object.assign(hero, { walking: false, cb: null, act: null, tx: hero.x, ty: hero.y }); closeCtx && closeCtx();
  if (room === 'docks' && F.dockHid) {
    hiddenGuardScene();
    return;
  }
  if (room === 'docks') {
    standHero(); dockGX = 1720; dockGF = -1; F.guardGate = 1; render(); A.sfx('bad');
    guardSeq([['thug', 'Halt! Wer da?! Raus hier — sofort!', 'f'], ['hero', 'Przepraszam… szukałem toalety.', 'w']], () => {
      // wyrzucony za bramę: próbuje się od nowa — Dominika znów musi odciągnąć wartownika
      F.guardGate = 0; F.guardAway = 0; F.dockHid = 0; $('hero').style.opacity = ''; F.gateFail = (F.gateFail || 0) + 1; mistakes++; stats();
      fadeScene(() => { go('dockgate'); hero.x = 700; hero.y = 990; busy = false; save();
        say('lena', easyGate() ? 'Wyrzucił cię za bramę? Spróbuję jeszcze raz — tym razem przytrzymam go dłużej. Schowaj się od razu za skrzyniami przy dźwigu!' : 'Wyrzucił cię za bramę? Spróbuję jeszcze raz. Porozmawiaj ze mną, kiedy będziesz gotów — i schowaj się, zanim wróci!'); });
    }, 9000);
    return;
  }
  guardSeq([['thug', 'So, gnädige Frau, die Leitung ist tot. Kommen Sie morgen wieder.', 'n'], ['lena', '(szeptem) Za wolno, Adamie! Spróbuję jeszcze raz.', 'w']], () => { F.guardAway = 0; F.gateFail = (F.gateFail || 0) + 1; render(); busy = false; save(); }, 9000);
}
// postacie w dokach chodzą: pozycje poza F (nie trafiają do zapisu)
let dockGX = 1720, dockGF = -1, dockLX = null; const npcWalking = {};
function npcMove(get, set, to, speed, done, id) {
  if (id) npcWalking[id] = 1;
  const iv = setInterval(() => {
    if (room !== 'docks') { if (id) npcWalking[id] = 0; return clearInterval(iv); }
    const x = get(), d = to - x, st = Math.sign(d) * Math.min(Math.abs(d), speed);
    set(x + st); render(); if (Math.abs(to - get()) < 1) { clearInterval(iv); if (id) npcWalking[id] = 0; render(); done && done(); }
  }, 50);
}
const moveG = (to, sp, done) => { dockGF = to < dockGX ? -1 : 1; npcMove(() => dockGX, v => dockGX = v, to, sp, done, 'guard'); };
const moveL = (to, sp, done) => npcMove(() => dockLX, v => dockLX = v, to, sp, done, 'lena');
function hiddenGuardScene() {
  dockGX = 1760; dockGF = -1; F.guardGate = 1; fx('door'); render();
  // 1. wartownik wchodzi przez furtkę i świeci latarką po nabrzeżu
  moveG(1300, 9, () => guardSeq([['thug', '(świeci latarką po nabrzeżu) Hallo? Ist da jemand?', 'n'], ['hero', '(szeptem) Nie oddychaj, Rawicz…', 'w']], () => {
    dockGF = 1; render();
    setTimeout(() => { dockGF = -1; render();
      setTimeout(() => {
        // 2. Dominika wbiega przez furtkę i go woła
        dockLX = 1800; fx('stepStone'); render();
        moveL(1640, 10, () => guardSeq([['lena', 'Herr Wachmann! Das Telefon! Das Schiff ruft zurück — bitte, schnell!', 'h'], ['thug', 'Ach so? Na gut… Hier ist sowieso niemand.', 'n']], () => {
          // 3. wartownik idzie z nią do wartowni
          moveG(1880, 9, () => { F.guardGate = 0; render(); });
          setTimeout(() => moveL(1880, 9, () => { dockLX = null; render();
            // 4. po chwili Dominika wraca sama
            setTimeout(() => { dockLX = 1880; fx('stepStone'); render(); moveL(1520, 10, () => { dockLX = null; lenaJoins(); }); }, 2600);
          }), 1700); // rusza, gdy wartownik ją mija — idzie za nim
        }, 9000));
      }, 600);
    }, 1100);
  }, 9000));
}
function lenaJoins() {
  standHero(); $('hero').style.opacity = ''; F.dockHid = 0; F.lenaDocks = 1; fx('stepStone'); render();
  talkSeq([['lena', '(szeptem) Jestem. Siedzi przy telefonie i czeka, aż statek oddzwoni. Długo poczeka.', 'h'],
    ...(F.docksAlert ? [['lena', 'Uważaj: przy drabinie stoi drugi wartownik. Strass podwoił straże. Chyba jednak zauważył nas w drodze.', 'w']] : [['lena', 'Pusto. Strass nie spodziewa się gości. Do świetlika!', 'h']])], () => { busy = false; save(); });
}
const watchHere = () => F.docksAlert && !F.watchMoved;
ROOMS.docks = {
  title: 'Doki St Katharine', floor: [900, 1040, 120, 1800], sc: [.27, .32], /* postacie małe — hala i statek są duże */ mood: 'museum', amb: 'rain', dark: 0, step: 'stepStone',
  from: { dockgate: [1700, 985, -1] }, start: [1700, 985, -1],
  npcs: () => [
    ...(F.lenaDocks || dockLX != null ? [{ id: 'lena', x: dockLX != null ? dockLX : 1520, y: 985, s: .31, svg: lenaSvg, walk: npcWalking.lena ? dockLX / 6 : null }] : []),
    ...(F.guardGate ? [{ id: 'thug', x: dockGX, y: 950, s: .29, svg: (x, y, s) => { const g = thugSvg(x, y, s, { lamp: 1 }); return dockGF < 0 ? `<g transform="translate(${2 * x} 0) scale(-1 1)">${g}</g>` : g; }, walk: npcWalking.guard ? dockGX / 6 : null }] : []),
    ...(F.lenaDocks && F.docksAlert ? [{ id: 'thug', x: F.watchMoved ? 470 : 1330, y: 945, s: .29, svg: (x, y, s) => thugSvg(x, y, s, { lamp: 1 }) }] : [])],
  hs: () => [
    F.lenaDocks && { n: 'Dominika', r: [1490, 865, 60, 125], w: [1400, 985], npc: 'lena', talk: talkLenaDocks, look: 'Dominika wyciąga aparat. Na dachu będzie potrzebny.' },
    F.lenaDocks && F.docksAlert && { n: 'wartownik', r: [(F.watchMoved ? 470 : 1330) - 30, 830, 60, 120], npc: 'thug', look: () => F.watchMoved ? 'Wartownik grzebie przy dźwigu i klnie po niemiecku.' : 'Drugi wartownik. Stoi pod samą drabiną i pali. Musiałby się stąd ruszyć.',
      talk: () => say('hero', 'Lepiej, żeby mnie w ogóle nie zauważył.') },
    !F.lenaDocks && { n: 'stos skrzyń', r: [430, 700, 180, 170], w: [600, 960], look: 'Skrzynie przy dźwigu. Za nimi jest wnęka — w sam raz dla jednego archeologa.',
      use: hideCrates, open: hideCrates, push: hideCrates, take: 'Za ciężkie. Ale można się za nimi schować.' },
    { n: '„Hanseatic Star”', r: [1180, 300, 740, 380], look: 'Statek z Hamburga. Na rufie powiewa czerwona bandera. Odpływa o świcie.' },
    { n: 'magazyn', r: [700, 400, 560, 460], look: 'Magazyn nr 7. Na dachu świeci się świetlik. Wzdłuż krawędzi dachu biegnie żelazna rynna.', open: 'Drzwi zamknięte od środka.', with: { grapple: grappleUp, dockrope: 'Sama lina nic nie da. Potrzebny hak.' } },
    { n: 'rynna', r: [700, 360, 560, 60], w: [980, 960], look: 'Żelazna rynna wzdłuż dachu. Solidna — gdyby coś na niej zaczepić…', with: { grapple: grappleUp, dockrope: 'Sama lina nic nie da. Potrzebny hak.', dockhook: 'Hak bez liny? Musiałbym rzucić nim i polecieć za nim.' }, pull: 'Za wysoko, nie sięgnę.' },
    !F.ropeD && { n: 'pachołek z liną', r: [960, 810, 90, 70], w: [1000, 960], look: 'Żeliwny pachołek. Owinięta wokół niego lina cumownicza — luźny koniec leży w kałuży.', take: () => (F.ropeD = 1, give('dockrope'), render(), 'Odwijam linę… Kilka metrów wystarczy.'), pull: () => (F.ropeD = 1, give('dockrope'), render(), 'Ciągnę — i cały luźny koniec mam w rękach.') },
    !F.hookD && { n: 'beczka', r: [612, 786, 76, 84], w: [700, 960], look: 'Beczka po smole. Na krawędzi wisi zardzewiały hak portowy.', take: () => (F.hookD = 1, give('dockhook'), render(), 'Hak do worków. Jeszcze ostry.'), open: 'Smoła. Nie, dziękuję.' },
    { n: 'skrzynia ALEXANDRIA', r: [F.crateMoved ? 1120 : 1440, 760, 120, 100], w: [F.crateMoved ? 1080 : 1380, 970], look: () => F.crateMoved ? 'Skrzynia stoi pod drabiną. Można na nią wejść.' : 'Skrzynia z napisem „ALEXANDRIA”. Ciężka, ale da się ją przesunąć.',
      push: () => F.crateMoved ? 'Już stoi pod drabiną.' : F.fightHits >= 3 && !F.lenaDocks ? 'Aaa… żebro. Sam tego nie przesunę. Dominika by pomogła — jak tylko tu dotrze.' : watchHere() ? 'Wartownik stoi tuż przy drabinie. Usłyszałby każdy zgrzyt.' : F.fightHits >= 3 && !F.crateHelp ? (F.crateHelp = 1, say('hero', 'Aaa… żebro. Sam tego nie przesunę. Dominiko, pomożesz?', () => say('lena', 'Na trzy. Raz, dwa…', () => { F.crateMoved = 1; fx('stone'); render(); say('hero', 'Pod drabinę. Dzięki.'); })), null) : (act('use', () => { F.crateMoved = 1; fx('stone'); render(); say('hero', 'Pod drabinę… Gotowe.'); }), null), pull: 'Łatwiej pchać.' },
    { n: 'drabina pożarowa', r: [1210, 400, 60, 460], w: [1200, 960], look: () => F.crateMoved ? 'Drabina na dach. Ze skrzyni dosięgnę pierwszego szczebla.' : 'Drabina pożarowa. Brakuje dolnych szczebli — za wysoko.',
      use: () => watchHere() ? 'Pod drabiną stoi wartownik.' : F.crateMoved ? climbRoof() : 'Dolne szczeble urwane. Za wysoko. Potrzebuję czegoś do stanięcia.', pull: 'Nie rusza się.' },
    { n: 'dźwignia dźwigu', r: [205, 720, 75, 150], w: [300, 970], look: () => F.hookDown ? 'Dźwignia opuszczona. Hak wisi teraz przy ścianie magazynu.' : 'Dźwignia z czerwoną rączką. Opuszcza hak dźwigu. Zardzewiała — zgrzytnie na pół portu.',
      pull: () => craneLever(), push: () => craneLever(), use: () => craneLever() },
    F.hookDown && { n: 'lina z hakiem dźwigu', r: [745, 300, 50, 570], w: [770, 965], look: () => F.docksAlert && F.watchMoved ? 'Lina dźwigu zwisa aż do ziemi, przy ścianie magazynu. Ale wartownik grzebie przy dźwigu — zobaczyłby mnie na linie.' : 'Lina dźwigu zwisa aż do ziemi, tuż przy rynnie magazynu. Mocna. Po niej wejdę na dach.',
      use: () => F.docksAlert && F.watchMoved ? 'Wartownik stoi przy dźwigu — zobaczyłby mnie na linie. Zostaje drabina.' : climbRoof(770), pull: 'Trzyma mocno. Wytrzyma mój ciężar.', take: 'Hak jest przypięty do liny dźwigu. Ale mogę się po niej wspiąć.' },
    { n: 'dźwig', r: [240, 280, 160, 580], w: [380, 970], look: () => F.hookDown ? 'Hak dźwigu wisi nisko, przy ścianie magazynu. Po linie da się wejść na dach.' : 'Stary dźwig portowy. Przy podstawie jest dźwignia z czerwoną rączką.',
      pull: () => F.hookDown ? 'Hak już opuszczony.' : (act('use', () => { F.hookDown = 1; F.hookDrop = 1; fx('rope'); render(); busy = true;
        setTimeout(() => { fx('metal'); shake(); }, 1350); // hak uderza o bruk
        setTimeout(() => { F.hookDrop = 0; busy = false;
        if (watchHere()) { F.watchMoved = 1; render(); talkSeq([['thug', 'Was war das?! Verdammter Kran…', 'f'], ['hero', '(szeptem) Hak zjechał z hukiem. Idzie sprawdzić dźwig — drabina wolna!', 'n']]); }
        else say('hero', 'Hak zjechał na sam dół… Lina wisi teraz przy rynnie magazynu. Po niej wejdę na dach!'); }, 2000); }), null),
      use: () => F.docksAlert && F.watchMoved ? 'Przy dźwigu stoi teraz wartownik. Zostaje drabina.' : F.hookDown ? climbRoof(770) : 'Najpierw trzeba opuścić hak — dźwignią.' },
    { n: 'brama', r: [1600, 520, 230, 350], look: 'Brama od środka. Za nią wartownia.', exit: () => say('hero', F.lenaDocks ? 'Nie wracamy. Strass jest w magazynie.' : 'Wartownik zaraz wróci. Nie tędy!') }
  ].filter(Boolean)
};
const craneLever = () => ROOMS.docks.hs().find(h => h && h.n === 'dźwig').pull();
function grappleUp() {
  if (watchHere()) return 'Wartownik stoi pod drabiną — zobaczyłby, jak rzucam.';
  busy = true;
  walk(960, 960, () => { hero.dir = 1; fx('rope'); throwGrapple(() => {
    fx('metal'); F.grappleHung = 1; drop('grapple'); render();
    say('hero', 'Brzęk… zaczepiła o rynnę! (szarpię) Trzyma.', () => { busy = false; climbRoof(1000); });
  }); });
  return null;
}
// lot kotwiczki: łuk od ręki Adama do rynny, lina rozwija się za hakiem
function throwGrapple(done) {
  const svg = $('lBg'), NS = 'http://www.w3.org/2000/svg', g = document.createElementNS(NS, 'g');
  g.innerHTML = '<path id="grRope" stroke="#c8b488" stroke-width="5" fill="none"/><g id="grHook"><path d="M0 0 q-14 -20 -4 -30 M0 0 q14 -20 4 -30 M0 0 v-30" stroke="#c0c4c8" stroke-width="6" fill="none" stroke-linecap="round"/></g>';
  svg.appendChild(g);
  const x0 = 975, y0 = 905, x1 = 1000, y1 = 408, N = 54; let n = 0;
  const step = () => {
    const k = Math.min(1, ++n / N), e = 1 - (1 - k) * (1 - k);
    const x = x0 + (x1 - x0) * e + Math.sin(k * Math.PI) * 120, y = y0 + (y1 - y0) * e - Math.sin(k * Math.PI) * 140;
    g.querySelector('#grHook').setAttribute('transform', `translate(${x} ${y}) rotate(${k < 1 ? k * 540 : 0})`);
    g.querySelector('#grRope').setAttribute('d', `M${x0} ${y0} Q${(x0 + x) / 2 + 60} ${(y0 + y) / 2 + 40} ${x} ${y}`);
    if (k < 1) setTimeout(step, 16); else setTimeout(() => { g.remove(); done(); }, 120);
  };
  act('use'); step();
}
// przysiad przy skrzyniach: Adam kuca nisko, łokcie na kolanach, głowa schylona
function crouchHero() {
  hero.crouch = 1; hero.onStand = () => { F.dockHid = 0; };
  heroPose = () => ({ legS: .45, legF: 24, legB: -14, hop: 76, torso: 22, head: 8, armFU: 46, armFL: 64, armBU: 30, armBL: 56 });
}
function standHero() { if (hero.crouch) { hero.crouch = 0; hero.onStand = null; heroPose = null; } }
function hideCrates() {
  if (F.dockHid) return 'Siedzę cicho.';
  busy = true;
  hero.run = true;
  walk(404, 900, () => { hero.dir = 1; F.dockHid = 1; crouchHero(); busy = false; say('hero', '(szeptem) Kucnąłem przy skrzyniach. Teraz czekać…'); F.gateT = Math.min(F.gateT, 3); });
  return null;
}
function arriveDocks() {
  if (F.lenaDocks) return;
  F.hideHint = 0;
  setTimeout(() => say('hero', 'Jestem w środku. Wartownik zaraz wróci i zajrzy przez furtkę… Te skrzynie przy dźwigu! Za nimi się schowam.'), 300);
}
function talkLenaDocks() {
  dialog('lena', () => [
    { t: 'Jak wejść na dach?', lines: () => [['lena', F.docksAlert && !F.watchMoved ? 'Najpierw trzeba odciągnąć tego przy drabinie. Coś głośnego… Dźwig skrzypi tak, że słychać go w Hamburgu.' : 'Drabina bez dolnych szczebli… Podsuń skrzynię. Albo opuść hak dźwigu i wejdź po linie.', 'n']] },
    { t: 'Jak ci poszło z wartownikiem?', once: 1, lines: [['lena', 'Jest przekonany, że płynę do męża do Hamburga. Prawie się wzruszył.', 'h'], ['hero', 'Mówisz po niemiecku jak rodowita berlinianka. Co jeszcze potrafisz?', 'n'], ['lena', 'Wejść na dach szybciej od ciebie.', 'h']] },
    { t: 'Nic.', end: true, lines: [] }
  ]);
}
function climbRoof(cx = 1240) {
  if (!F.lenaDocks) { // Dominika jeszcze przy wartowni — wartownik nie zdąży wrócić, bo Adam już jest w górze; Dominika dobiega
    stopGate(); busy = true; Object.assign(hero, { walking: false, cb: null }); $('hero').style.opacity = ''; F.dockHid = 0; F.lenaDocks = 1; fx('stepStone'); render();
    talkSeq([['lena', '(zdyszana) Jestem! Wymknęłam się, kiedy dzwonił do statku. Ty już na górę? Idę za tobą!', 'h']], () => climbRoof(cx));
    return null;
  }
  busy = true; standHero();
  walk(cx, 960, () => { hero.dir = 1; hero.climb = { t: 0, d: 2.6, x: cx, y0: hero.y, y1: 420, cb: () => fadeScene(startSky) }; });
  return null;
}
/* ---------- dach magazynu: podsłuch, zdjęcie (SKY), ucieczka po dachach (ROOF) — js/roof.js ---------- */
function startSky() {
  F.inSky = 1; checkpoint('sky'); busy = true;
  SKY.start(r => {
    F.inSky = 0; F.skyDone = 1; F.photo = r.photo; F.skyAlarm = r.alarm; F.skyAll = r.all ? 1 : 0; F.skyHeard = r.heard;
    addNote('dockEar'); busy = false; save(); startRoof();
  });
}
function startRoof() {
  F.inRoof = 1; checkpoint('roof'); busy = true;
  ROOF.start(r => { F.inRoof = 0; F.roofDone = 1; F.roofFails = r.fails; busy = false; dawnCine(); }, { alarm: F.skyAlarm, guard: F.docksAlert, rib: F.fightHits >= 3 });
}
function dawnCine() {
  const sharp = F.photo === 'sharp';
  addNote('digSite');
  cine([
    { html: `${photoSvg(!sharp)}<p class="ccap top stay" style="animation-delay:.2s">Rano znajomy fotograf Dominiki wywołuje zdjęcie. ${sharp ? 'Ostre: trzy papirusy, złote linie, gwiazdy i droga do grobowca Neferkaresa.' : 'Poruszone. Gwiazdy są, ale środek — tam, gdzie biegła droga — rozmazał się w szarą smugę.'}</p><p class="ccap stay" style="animation-delay:3s">Dominika: „Te złote linie to nie ozdoba, Adamie. To mapa.”</p>`, manual: true, btn: 'Analiza ▸', map: true },
    { html: `${digMapSvg(!sharp)}<p class="ccap top stay" style="animation-delay:.3s">Adam kładzie odbitkę na mapie Marlowa z 1898 roku. Złote linie pasują: Nil pod Tebami, droga na zachód, wyschnięte wadi… i góra o dwóch rogach nad Doliną Królów.</p><p class="ccap stay" style="animation-delay:10s">${sharp ? 'Dominika: „Linia kończy się dokładnie na krzyżyku Marlowa. On wiedział.” Adam: „Strass płynie statkiem trzy tygodnie. My polecimy — najpierw do Kairu, po pozwolenie.”' : 'Dominika: „Linia urywa się w połowie wadi. Nie wiemy, czy krzyżyk Marlowa jest dobry.” Adam: „Longhorn czytał mi cały tekst w Edynburgu. Muszę go sobie przypomnieć, zanim wyruszymy z Kairu.”'}</p>`, manual: true, btn: 'Lecimy do Kairu ▸', map: true, slow: 1.5 }
  ], () => { F.part0Done = 1; flyToEgypt(); }, 'secrets');
}
Object.defineProperty(NOTES, 'dockEar', { enumerable: true, get: () => {
  const h = F.skyHeard || [], L = { ship: '„Hanseatic Star” odpływa o 5:30, skrzynie płyną do Aleksandrii.', time: 'Za trzy tygodnie Aleksandria, potem pociągiem do Luksoru.', text: '„Droga prowadzi do domu Neferkaresa. Gwiazdy wskażą komnatę. Słowo zbudzi Skarabeusza Ra.”', truck: 'W Egipcie trzy ciężarówki — <b>trzecia zawsze bez świateł, sto metrów za konwojem</b>.', berlin: 'Berlin dzwonił dwa razy. „Przyjaciele w mundurach” się niecierpliwią.' };
  return '<b>Podsłuch w dokach (Strass i jego ludzie):</b> ' + Object.keys(L).filter(k => h.includes(k)).map(k => L[k]).join(' · ') + (F.photo === 'blur' ? ' <i>Zdjęcie Dominiki jest poruszone — brakuje środka tekstu.</i>' : '');
} });

/* =====================================================================
   Silnik: rozdziały, wznawianie, podpowiedzi, panorama, narzędzia
   ===================================================================== */
CHAPTERS.push(['office', 'Gabinet dr. Rawicza'], ['curator', 'Pokój kustosza'], ['street', 'Ulica za muzeum']);
CHAPTERS.splice(1, 0, ['edin', 'Część 0 · I. Dom prof. Longhorna'], ['study', '0 · II. Dwa papirusy'], ['fight', '0 · III. Napaść w gabinecie'], ['hospital', '0 · IV. Szpital w Edynburgu'],
  ['bmfront', '0 · V. Muzeum przed zamknięciem'], ['gallery', '0 · VI. Nocne muzeum'], ['archive', '0 · VII. Tajny gabinet'], ['museum', '0 · VIII. Ucieczka przez muzeum'], ['tail', '0 · IX. Śladem Strassa'], ['dockgate', '0 · X. Brama doków'], ['docks', '0 · XI. Magazyn nr 7'], ['sky', '0 · XII. Świetlik'], ['roof', '0 · XIII. Po dachach']);
Object.assign(CH_ROOM, { studyAfter: 'study', galleryDay: 'gallery', fight: 'study', museum: 'archive', tail: 'street', sky: 'docks', roof: 'docks' });
function resume0() {
  if (room === 'study' && F.inFight && !F.fightDone) { startFight(); return true; }
  if (room === 'study' && F.fightDone && !F.floorMatchT) remindMatches();
  if (room === 'archive' && F.inMuseum && !F.musDone) { startMuseum(); return true; }
  if (room === 'street' && F.inTail && !F.tailDone) { startTail(); return true; }
  if ((room === 'docks' || room === 'dockgate') && F.guardAway && !F.lenaDocks) { F.guardAway = 0; F.dockHid = 0; go('dockgate'); return true; }
  if (room === 'docks' && F.inSky && !F.skyDone) { startSky(); return true; }
  if (room === 'docks' && F.inRoof && !F.roofDone) { startRoof(); return true; }
  if ((room === 'docks' || room === 'dockgate') && F.part0Done) { flyToEgypt(); return true; }
  return false;
}
function hint0() {
  const N = F.bmNight, c = [
    [room === 'edin' && !F.gateOpen, 'Skobel furtki zardzewiał — spróbuj ją pchnąć.'],
    [room === 'edin', 'Zapukaj kołatką w drzwi (dzwonek nie działa).'],
    [room === 'study' && F.fightDone && !F.floorMatchT, 'Weź pudełko zapałek, które leży na podłodze przy drzwiach (po lewej). Potem Dominika zabierze profesora do szpitala.'],
    [room === 'study' && !F.askPap, 'Zapytaj profesora o papirus z Londynu.'],
    [room === 'study' && !allMat(), 'Zapytaj profesora, jaki to ma związek z Egiptem i z innymi muzeami.'],
    [room === 'study' && !F.edgesDone, !F.pap || !F.pap.joined ? 'Użyj stołu z lampą. Papirus Drogi idzie z lewej (urwana prawa krawędź), Gwiazdy z prawej. Obracaj oba, aż hieroglify staną prosto (czerwone znaki są na początku pierwszej linii).' : 'Wybierz zwrot z notatek profesora i kliknij jego pierwszy znak w tekście. Imię Neferkaresa jest w kartuszu (owalnej ramce); szkatuła — w ostatniej linii przed urwaniem.'],
    [room === 'hospital' && !has('pass'), 'Porozmawiaj z profesorem: zapytaj „Co teraz?”.'],
    [room === 'hospital' && !F.cmp38, 'Połącz fotografię Papirusu Drogi z wypisem z katalogu (kliknij jedną, potem drugą w ekwipunku).'],
    [room === 'hospital', 'Wyjdź drzwiami na korytarz — jedziecie do Londynu.'],
    [room === 'bmfront', 'Pokaż strażnikowi legitymację Longhorna (albo wybierz ją w rozmowie), potem wejdź drzwiami.'],
    [room === 'gallery' && !N && !F.signT, 'Weź tabliczkę „ZAMKNIĘTE” z korytarza remontowego (na lewo od wejścia).'],
    [room === 'gallery' && !N && !F.signHung, 'Użyj tabliczki na drzwiach Sali 61.'],
    [room === 'gallery' && !N, 'Porozmawiaj z Dominiką: niech zajmie strażnika, a ty wejdziesz do Sali 61.'],
    [room === 'gallery' && !F.curOpen, 'Idź na koniec galerii (w prawo) i otwórz drzwi kustosza — Dominika ma spinkę.'],
    [(room === 'gallery' || room === 'curator') && !F.cardRead, 'W pokoju kustosza otwórz kartotekę. Sygnatura Papirusu Aniego to EA 10470 (z litografii).'],
    [(room === 'gallery' || room === 'curator') && !F.featherT && !F.keyMaatT, 'Weź kluczyk z tablicy z kluczami w pokoju kustosza.'],
    [room === 'gallery' && !F.featherT, 'Otwórz kluczykiem gablotę bogini Maat i weź pióro.'],
    [room === 'curator', 'Wróć do galerii.'],
    [room === 'gallery' && !F.scaleOk, 'Połóż pióro Maat na pustej szali wagi Anubisa.'],
    [room === 'gallery' && !F.eyeAT, 'Brakujący kawałek oka leży w otwartym sarkofagu.'],
    [room === 'gallery' && !F.eyeBT, 'Otwórz magazyn B kluczem z pokoju kustosza — na regale 38 leży drugi kawałek oka.'],
    [room === 'gallery' && !F.eyeDone, 'Użyj płyty z Okiem Horusa pod gablotą Anubisa i ułóż wszystkie kawałki.'],
    [room === 'gallery', 'Wejdź w tajne przejście za sarkofagami.'],
    [room === 'archive', 'Teczka 38 to trzy pałąki (∩) i osiem kresek. Uważaj na 83 — osiem pałąków i trzy kreski.'],
    [room === 'street' && !F.streetTalk, 'Porozmawiaj z Dominiką i pokaż jej zapałki z „Hanseatic Star”.'],
    [room === 'street', 'Wsiądź do samochodu.'],
    [room === 'dockgate' && !F.guardAway, 'Porozmawiaj z Dominiką: niech zajmie wartownika.'],
    [room === 'dockgate', 'Wejdź przez furtkę w bramie (kliknij bramę) — szybko, wartownik wróci za pół minuty.'],
    [room === 'docks' && !F.lenaDocks, 'Schowaj się, zanim wartownik wróci: kliknij stos skrzyń przy dźwigu (po lewej) i wybierz Użyj. Możesz też od razu wejść na dach — Dominika dobiegnie.'],
    [room === 'docks' && F.docksAlert && !F.watchMoved, 'Drugi wartownik stoi pod drabiną. Pociągnij dźwignię dźwigu — hałas go odciągnie.'],
    [room === 'docks' && !F.crateMoved && !F.hookDown, 'Trzy drogi na dach: skrzynia pod drabinę, hak dźwigu albo kotwiczka (lina z pachołka + hak z beczki, połącz je i rzuć na rynnę).'],
    [room === 'docks', 'Pchnij skrzynię „ALEXANDRIA” pod drabinę i wejdź na dach (albo pociągnij dźwignię dźwigu i wejdź po linie).']
  ];
  const h = c.find(x => x[0]); return h ? h[1] : null;
}
// panorama: przyciski i klawisze ← →
$('panL').onclick = () => { if (!busy && !hero.act && !dlgState) walk(hero.x - 900, hero.y); };
$('panR').onclick = () => { if (!busy && !hero.act && !dlgState) walk(hero.x + 900, hero.y); };
addEventListener('keydown', e => {
  const r = ROOMS[room]; if (!r || !r.wide || busy || hero.act || dlgState || !$('start').hidden) return;
  if (FIGHT.active || MUSEUM.active || TAIL.active || RACE.active) return;
  if (e.code === 'ArrowLeft') { e.preventDefault(); walk(hero.x - 600, hero.y); } else if (e.code === 'ArrowRight') { e.preventDefault(); walk(hero.x + 600, hero.y); }
});

/* ---------- stany deweloperskie ---------- */
(() => {
  const P0 = { prolog: 0, prologDone: 1, part0: 1, lectureDone: 1, brooksIn: 1 };
  const ed = { ...P0, gateOpen: 1, doorOpen: 1 }, st = { ...ed, askPap: 1, askLetter: 1, askTurin: 1, edgesDone: 1 };
  const hs = { ...st, fightDone: 1, fightHits: 0, matchT: 1, floorMatchT: 1 }, bm = { ...hs, bmIn: 1, cmp38: 1 }, gal = { ...bm, signT: 1, signHung: 1, bmNight: 1, lenaX: 2700 };
  const arc = { ...gal, curOpen: 1, cardRead: 1, keyMaatT: 1, keyBT: 1, featherT: 1, scaleOk: 1, eyeAT: 1, eyeBT: 1, eyeDone: 1, passage: 1, eyeP: { brow: 1, nose: 1, pupil: 1, temple: 1, tear: 1, spiral: 1 } };
  const str = { ...arc, card38T: 1, musDone: 1, musHits: 0, musSeen: 0, lenaTruth: 1, streetTalk: 1 };
  Object.assign(DEV_STATES, {
    college: [{}, ['notebook']], office: [{ lectureDone: 1, brooksIn: 1 }, ['notebook']],
    edin: [P0, ['notebook']], study: [ed, ['notebook']], fight: [{ ...st, inFight: 1 }, ['notebook', 'litho']],
    hospital: [hs, ['notebook', 'matches', 'photos', 'litho']], bmfront: [{ ...hs }, ['notebook', 'matches', 'litho', 'pass']],
    gallery: [gal, ['notebook', 'matches', 'litho', 'pass', 'lamp']], archive: [arc, ['notebook', 'matches', 'litho', 'pass', 'lamp', 'keyB']],
    museum: [{ ...arc, card38T: 1, inMuseum: 1 }, ['notebook', 'matches', 'pass', 'lamp']], tail: [{ ...str, inTail: 1 }, ['notebook', 'matches', 'pass']],
    dockgate: [{ ...str, tailDone: 1, tailBumps: 0 }, ['notebook', 'matches', 'pass']],
    docks: [{ ...str, tailDone: 1, tailBumps: 0, guardAway: 1, lenaDocks: 1 }, ['notebook', 'matches', 'pass']],
    sky: [{ ...str, tailDone: 1, tailBumps: 0, guardAway: 1, lenaDocks: 1, crateMoved: 1, inSky: 1 }, ['notebook', 'matches', 'pass']],
    studyAfter: [{ ...st, fightDone: 1, fightHits: 0 }, ['notebook', 'litho']],
    galleryDay: [bm, ['notebook', 'matches', 'litho', 'pass']], curator: [gal, ['notebook', 'matches', 'litho', 'pass', 'lamp']],
    street: [str, ['notebook', 'matches', 'pass']],
    roof: [{ ...str, tailDone: 1, tailBumps: 0, guardAway: 1, lenaDocks: 1, crateMoved: 1, skyDone: 1, photo: 'sharp', skyHeard: ['ship', 'text', 'time'], inRoof: 1 }, ['notebook', 'matches', 'pass']]
  });
})();
