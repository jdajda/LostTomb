/* =====================================================================
   EGIPT — rozszerzenia z PROPOZYCJE.md:
   Kair (hotel, pozwolenie, przejazd do doliny), hasła z papirusu
   w zagadkach (kartusz, Oko słońca), tajemnica Dominiki, telegram Longhorna,
   nowe przedmioty i notatki. Ładowany po part0.js.
   ===================================================================== */
Object.assign(ITEMS, {
  compass: { n: 'kompas', d: 'Mosiężny kompas ekspedycji. Igła drży, ale wskazuje północ.' },
  telegram2: { n: 'telegram od Longhorna', d: '„WYSZEDŁEM ZE SZPITALA STOP GŁOWA CAŁA BANDAŻE ZOSTAŁY STOP ODCZYTAŁEM PRZERWANĄ LINIĘ PAPIRUSU STOP NIE SZKATUŁĘ UKRYTO W GROBOWCU LECZ KLUCZ DO NIEJ STOP SZKATUŁA OTWIERA SIĘ DROGĄ SŁOŃCA PRZEZ NOC STOP PS STRASS W GETYNDZE NIGDY NIE JEŹDZIŁ JEDNYM SAMOCHODEM STOP PILNUJCIE PLECÓW STOP LONGHORN”' },
  proxy: { n: 'pełnomocnictwo', d: '„Upoważniam dr. A. Rawicza do odbioru korespondencji — prof. A. Longhorn”. Numer legitymacji się zgadza. Podpis… prawie.' },
  permit: { n: 'zgoda na otwarcie grobowca', d: 'Pismo Służby Starożytności w Kairze z pieczęcią: zgoda na otwarcie grobowca w zachodniej części Teb. Bez tego kapitan Hale zamknąłby nam wykop.' }
});
Object.assign(NOTES, {
  shardUV: '<b>Skorupa pod światło:</b> na odwrocie ledwo widoczne trzy kręgi i strzałka od zewnątrz do środka — pierścienie nieba ustawia się od zewnętrznego.',
  compass: '<b>Mapa + kompas:</b> o zachodzie słońce jest na zachodzie, więc cień Rogu pada na wschód — na mapie w prawo od szczytu.',
  longhornTel: '<b>Telegram od Longhorna:</b> „Nie szkatułę ukryto w grobowcu, lecz klucz do niej. Szkatuła otwiera się drogą słońca przez noc. PS Strass nigdy nie jeździł jednym samochodem — pilnujcie pleców.”',
  lenaPast: '<b>Dominika:</b> urodziła się w Breslau (Wrocławiu). Jej nauczyciel, profesor Hartmann, stracił w 1934 roku katedrę i zbiory — Strass pakował je osobiście. Dominika wstąpiła do wywiadu, żeby je odzyskać.'
});
WHO.clerk = { n: 'Recepcjonista', c: '#f0e0b0' }; WHO.boy = { n: 'Chłopiec z wioski', c: '#f0e0b0' };
PORTRAIT.clerk = PORTRAIT.guard; PORTRAIT.boy = PORTRAIT.guard;

/* ---------- hasła z papirusu: odnotowane w odczycie Longhorna ---------- */
{
  const base = NOTES.reading, USE = [['useS', 'Sopdet', 'sala gwiazd'], ['useW', 'droga zachodu', 'Dolina Królów'], ['useO', 'Oko słońca', 'złote odrzwia'], ['useK', 'kartusz Neferkaresa', 'nisze w przedsionku'], ['useZ', 'szkatuła życia', 'szkatuła']];
  Object.defineProperty(NOTES, 'reading', { enumerable: true, get: () => base + (USE.some(u => F[u[0]]) ? '<br><small>' + USE.filter(u => F[u[0]]).map(u => `✔ ${u[1]} — ${u[2]}`).join(' · ') + '</small>' : '') });
}

/* ---------- Kair ---------- */
function clerkSvg(x, y, s) {
  return `<g transform="translate(${x} ${y}) scale(${s})"><ellipse rx="50" ry="10" fill="#000" opacity=".25"/>
    <path d="M-34 -262 Q0 -276 34 -262 L42 -60 H-42z" fill="#f0ece0"/><path d="M0 -262 V-70" stroke="#c8c0b0" stroke-width="3"/><circle cx="0" cy="-220" r="3" fill="#c9a24a"/><circle cx="0" cy="-190" r="3" fill="#c9a24a"/>
    <path d="M-34 -250 L-40 -160 M34 -250 L40 -160" stroke="#f0ece0" stroke-width="20" stroke-linecap="round"/><circle cx="-40" cy="-156" r="9" fill="#a87a54"/><circle cx="40" cy="-156" r="9" fill="#a87a54"/>
    <rect x="-8" y="-282" width="16" height="20" fill="#a87a54"/><ellipse cx="0" cy="-302" rx="22" ry="25" fill="#b8865e"/>
    <path d="M-17 -318 L-14 -344 H14 L17 -318z" fill="#a8201a"/><path d="M8 -344 q10 4 6 18" stroke="#1a1a1a" stroke-width="2.5" fill="none"/>
    <g class="eyes"><circle cx="-8" cy="-302" r="2.4" fill="#1a0a0a"/><circle cx="8" cy="-302" r="2.4" fill="#1a0a0a"/></g><path d="M-10 -288 q10 5 20 0" stroke="#2a1a1a" stroke-width="4" fill="none"/>
    <g class="mouth" style="transform-box:fill-box;transform-origin:50% 50%"><path d="M-5 -282 h10" stroke="#5a2a1a" stroke-width="2.5"/></g></g>`;
}
ROOMS.cairo = {
  title: 'Kair, hotel „Nefertari”', floor: [900, 1040, 120, 1800], sc: [.86, .97], mood: 'college', amb: null, dark: 0, step: 'stepStone',
  from: {}, start: [1620, 985, -1],
  npcs: () => [{ id: 'clerk', x: 420, y: 905, s: .9, svg: clerkSvg }, { id: 'lena', x: 1080, y: 985, s: .93, svg: lenaSvg }],
  hs: () => [
    { n: 'recepcjonista', r: [360, 560, 130, 330], w: [700, 985], npc: 'clerk', talk: talkClerk, look: 'Recepcjonista w czerwonym fezie. Za jego plecami — przegródki na listy. W jednej leży koperta z pieczęcią.',
      with: { pass: () => F.permitT ? 'Już mam pismo.' : (say('clerk', 'Profesor Longhorn? Sir, profesor ma siedemdziesiąt lat. Pan… bardzo dobrze się trzyma. Bez pełnomocnictwa nie mogę.'), null), proxy: giveProxy, notebook: 'Pokazać mu moje notatki? Pomyśli, że jestem szpiegiem. Albo poetą.' },
      joke: { pull: 'Za fez? To byłby incydent dyplomatyczny.', take: 'Recepcjonista nie jest na wynos.' } },
    { n: 'przegródki na listy', r: [200, 380, 420, 160], look: () => F.permitT ? 'Przegródka „British Museum” jest pusta.' : 'Przegródka z napisem „British Museum — Prof. A. Longhorn”. Koperta z zieloną pieczęcią Służby Starożytności.', take: 'Ręce przy sobie, Rawicz. To nie muzeum nocą.' },
    { n: 'Dominika', r: [1020, 650, 120, 340], w: [960, 985], npc: 'lena', talk: talkLenaCairo, look: () => F.permitT ? 'Dominika już stoi przy drzwiach z walizką. Jak zawsze — gotowa pierwsza.' : 'Dominika wachluje się kapeluszem. Pierwszy raz od Londynu wygląda na odprężoną.' },
    { n: 'okno', r: [700, 200, 360, 360], look: 'Kair o zmierzchu. Minarety, kurz i zapach kardamonu. Gdzieś tam, trzysta mil na południe, czeka grobowiec.' },
    { n: 'wentylator', r: [860, 60, 240, 80], look: 'Wentylator pod sufitem mieli upał na mniejsze kawałki.', pull: 'Wolałbym nie stracić palców przed wykopaliskami.' },
    { n: 'palma w donicy', r: [1560, 520, 180, 380], look: 'Palma w donicy. Jedyna w Kairze, która nigdy nie widziała słońca.', take: 'Nie zmieści się do bagażu.' },
    { n: 'drzwi na ulicę', r: [1760, 420, 160, 480], w: [1720, 985], look: 'Wyjście na ulicę. Przed hotelem czeka samochód ekspedycji.',
      exit: () => !F.permitT ? say('hero', 'Bez zgody na otwarcie grobowca nie ma po co jechać.') : F.photo === 'blur' && !F.blurFix ? photoGate() : leaveCairo() }
  ].filter(Boolean)
};
function arriveCairo() {
  busy = true; F.cairo = 1;
  setTimeout(() => talkSeq([['lena', 'Hotel „Nefertari”. Muzeum Kairskie zostawiło tu zgodę na wykopaliska w Dolinie Królów — dla współpracownika Muzeum Brytyjskiego.', 'n'], ['hero', 'Czyli dla Longhorna. Którego tu nie ma.', 'w'], ['lena', 'Za to ty masz jego legitymację. Bez tej zgody nie wbijemy łopaty obok krzyżyka Marlowa.', 'h']], () => { busy = false; save(); }), 600);
}
function talkClerk() {
  dialog('clerk', () => [
    { t: 'Jest list dla Muzeum Brytyjskiego?', if: () => !F.permitT, lines: [['clerk', 'Jest, sir. Dla profesora Longhorna albo osoby z jego pełnomocnictwem. Takie są przepisy Służby Starożytności.', 'n']] },
    { t: 'Jestem profesor Longhorn.', if: () => !F.permitT && !F.clerkLie, lines: [['clerk', 'Oczywiście, sir. A ja jestem król Faruk.', 'h'], ['hero', '(Nie poszło.)', 'w']], then: () => F.clerkLie = 1 },
    { t: '(Odejdź)', end: true, lines: [] }
  ]);
}
function giveProxy() {
  if (F.permitT) return 'Pismo już mam.';
  busy = true; drop('proxy');
  talkSeq([['clerk', 'Pełnomocnictwo… numer legitymacji się zgadza. Podpis… hm, profesor pisze jak lekarz. Proszę, sir.', 'n'], ['hero', 'Dziękuję. Profesor pozdrawia.', 'h']], () => {
    give('permit'); F.permitT = 1; F.cairoDone = 1; render();
    talkSeq([['lena', 'Mamy ją! Zgoda Służby Starożytności. Samochód czeka przed hotelem.', 'h'], ['hero', 'To w drogę. Do Luksoru i dalej — do doliny.', 'h']], () => { busy = false; save(); });
  });
  return null;
}
function talkLenaCairo() {
  dialog('lena', () => [
    { t: 'Jak zdobyć to pismo?', if: () => !F.permitT, lines: [['lena', 'Potrzebne jest pełnomocnictwo Longhorna. Masz jego legitymację i notatnik… Jesteś archeologiem, umiesz odtwarzać dokumenty.', 'h']] },
    { t: 'Zdjęcie z doków…', if: () => F.photo === 'blur' && !F.blurFix, end: true, lines: [['lena', 'Poruszone. Mam początek: „Gdy Sopdet wschodzi przed słońcem, idź…” — i dalej szara smuga. Linia urywa się w połowie wadi.', 'w'], ['lena', 'Longhorn czytał ci ten tekst w Edynburgu. Co tam było?', 'n']], then: () => setTimeout(blurQuiz, 250) },
    { t: 'Jedziemy?', if: () => F.permitT, lines: [['lena', 'Samochód czeka. Wyjdź drzwiami na ulicę — dwa dni drogi wzdłuż Nilu.', 'n']] },
    { t: 'Nic.', end: true, lines: [] }
  ]);
}
// poruszone zdjęcie: bez brakującego fragmentu tekstu nie wiadomo, czy krzyżyk Marlowa jest dobry
function photoGate() {
  busy = true;
  talkSeq([['lena', 'Zaczekaj. Zanim wydamy pieniądze na robotników — zdjęcie jest poruszone. Linia urywa się w połowie wadi.', 'w'], ['lena', 'Jeśli krzyżyk Marlowa jest zły, przekopiemy pół doliny. Longhorn czytał ci ten tekst w Edynburgu. Co tam było?', 'n']], () => { busy = false; blurQuiz(); });
}
// animowany przejazd: mapa Egiptu, auto jedzie wzdłuż Nilu z Kairu do Doliny Królów
function leaveCairo() {
  busy = true; save();
  cine([{ html: `${egyptDriveSvg()}<p class="ccap top" style="animation-delay:.3s">Samochodem z Kairu na południe, wzdłuż Nilu: Bani Suwajf, Al-Minja, Asjut…</p><p class="ccap top" style="animation-delay:6.4s">…Luksor i przeprawa na zachodni brzeg. Dolina Królów.</p>`, ms: 11500, map: true, slow: 1.3 }], () => { busy = false; campIntro(); }, 'flight');
}

/* ---------- Dominika: Breslau (wybór: zaufanie albo naciskanie) ---------- */
function askLenaPast() {
  dialog('lena', () => [
    { t: 'Nie musisz mówić. Ufam ci.', end: true, lines: [['lena', '…Dziękuję. Powiem ci. Kiedy będzie po wszystkim — obiecuję.', 'h']], then: () => { F.trustLena = 1; save(); } },
    { t: 'Chcę wiedzieć wszystko. Teraz.', end: true, lines: [['lena', 'Dobrze. Urodziłam się w Breslau. Mój nauczyciel, profesor Hartmann, stracił w trzydziestym czwartym katedrę i zbiory.', 'w'], ['lena', 'Strass pakował je osobiście. Wstąpiłam do wywiadu, żeby je odzyskać. Zadowolony?', 'f'], ['hero', 'Nie. Ale przynajmniej wiem.', 'w']], then: () => { F.trustLena = 0; addNote('lenaPast'); save(); } }
  ], true);
}

/* ---------- zagadki z hasłami z papirusu ---------- */
// przedsionek: trzy nisze z kartuszami — medalion jest w niszy Neferkaresa (disc, feather, scarab)
PZ.niches = function () {
  const N = [{ g: ['ankh', 'feather', 'scarab'], n: 'lewa' }, { g: ['disc', 'reed', 'scarab'], n: 'środkowa' }, { g: ['disc', 'feather', 'scarab'], n: 'prawa', ok: 1 }];
  const cart = g => `<svg viewBox="0 0 60 170" width="60" height="170"><rect x="6" y="4" width="48" height="160" rx="24" fill="#e8d8a8" stroke="#7a5a30" stroke-width="4"/><path d="M10 168 h40" stroke="#7a5a30" stroke-width="5"/>${g.map((k, i) => glyphAt(k, 16, 22 + i * 46, 1.2, '#3a2410', 2.2)).join('')}</svg>`;
  closeUp('Trzy nisze', `<div class="cols"><div><p>W każdej niszy kamienny kartusz z imieniem króla — i coś błyszczy w głębi. Kapłani zrobili pułapkę: tylko jedna nisza należy do Neferkaresa.</p>
    <div class="row" style="gap:18px;justify-content:center">${N.map((x, i) => `<button class="nicheB" data-i="${i}" aria-label="${x.n} nisza">${cart(x.g)}<br>${x.n}</button>`).join('')}</div></div><div>${noteBtn}</div></div>`);
  bindNoteBtn();
  $('cBody').querySelectorAll('.nicheB').forEach(b => b.onclick = () => {
    const x = N[+b.dataset.i];
    if (!x.ok) { fx('dig'); return mistake('Z niszy sypie się piasek… To nie jego imię. Lepiej sprawdzić w notatniku (odczyt Longhorna).'); }
    F.useK = 1; solved('Kartusz Neferkaresa: słońce, pióro Maat, skarabeusz. W głębi niszy — medalion!', () => pick('medal', 'medT', 'Złoty medalion z promienistym słońcem!'));
  });
};
// złote odrzwia po korytarzu skorpionów: wcisnąć znaki „Oko słońca” w kolejności z papirusu
PZ.sundoor = function (after) {
  const K = ['disc', 'mouth', 'scarab', 'eye', 'reed', 'loaf'], SEQ = ['eye', 'mouth', 'loaf'];
  let got = [], bad = 0;
  closeUp('Złote odrzwia', `<div class="cols"><div><p>Złote odrzwia z Okiem Horusa. Nad nimi wyryto: „<b>Oko słońca</b> otworzy drogę temu, kto zna słowa”. Sześć znaków da się wcisnąć.</p>
    <div class="slots" id="sdK">${K.map(k => `<button data-k="${k}" aria-label="znak ${k}">${glyphSvg(k)}</button>`).join('')}</div>
    <p id="sdP" style="font-size:1.6em;letter-spacing:.3em">· · ·</p></div><div>${noteBtn}</div></div>`, true);
  bindNoteBtn();
  $('sdK').onclick = e => {
    const b = e.target.closest('button'); if (!b) return;
    const k = b.dataset.k; fx('stepStone');
    if (k !== SEQ[got.length]) {
      got = []; bad++; $('sdP').textContent = '· · ·';
      return mistake(bad >= 2 ? 'Dominika: „Oko słońca” w papirusie — trzy znaki. Pierwszy był okiem, potem usta, potem chleb.' : 'Znaki chowają się z powrotem. Zła kolejność.');
    }
    got.push(k); $('sdP').textContent = got.map(() => '●').join(' ') + ' ·'.repeat(3 - got.length);
    if (got.length === 3) { F.useO = 1; solved('Oko, usta, chleb — „Oko słońca”. Odrzwia rozsuwają się bezszelestnie!', after); }
  };
};

/* ---------- podpowiedzi ---------- */
{
  const h0 = hint0;
  hint0 = function () {
    const c = [
      [room === 'cairo' && !F.permitT && !has('proxy'), 'Połącz legitymację Longhorna z notatnikiem — wyjdzie z tego pełnomocnictwo.'],
      [room === 'cairo' && !F.permitT, 'Daj pełnomocnictwo recepcjoniście (użyj go na nim).'],
      [room === 'cairo' && F.photo === 'blur' && !F.blurFix, 'Zdjęcie jest poruszone. Porozmawiaj z Dominiką („Zdjęcie z doków…”) i wybierz fragment z odczytu Longhorna w notatniku: „…idź drogą zachodu, wzdłuż wyschniętej wody, ku górze o dwóch rogach”.'],
      [room === 'cairo', 'Wyjdź drzwiami na ulicę — samochód zawiezie was do doliny.'],
      [room === 'camp' && F.part0 && F.gateOpen && has('lamp') && !F.lampLit, 'Lampa jest zgaszona. Połącz ją z zapałkami z Londynu.'],
      [room === 'ante' && F.part0 && F.brazier && !F.medT, 'Weź medalion z niszy — ale tylko z tej, w której jest kartusz Neferkaresa (słońce, pióro, skarabeusz — zajrzyj do odczytu Longhorna).']
    ];
    const f = c.find(x => x[0]); return f ? f[1] : h0();
  };
}

/* ---------- rozdziały i stany deweloperskie ---------- */
CHAPTERS.splice(CHAPTERS.findIndex(c => c[0] === 'camp'), 0, ['cairo', 'Część I · Kair, hotel „Nefertari”']);
Object.assign(DEV_STATES, { cairo: [{ part0: 1, lenaTruth: 1, fightHits: 0, musSeen: 1, skyAll: 1, photo: 'sharp', tailDone: 1, cmp38: 1 }, ['map', 'notebook', 'pass', 'matches']] });

/* ---------- za mały ekran: plansza z minimalną rozdzielczością (1280×720) ---------- */
(() => {
  const MIN_W = 1280, MIN_H = 720, TOL = 0.9; // tolerancja na paski przeglądarki
  const check = () => {
    const el = document.getElementById('small'); if (!el) return;
    const w = window.innerWidth, h = window.innerHeight;
    // telefon w poziomie ma mało pikseli w pionie — liczy się krótszy i dłuższy bok okna
    const tooSmall = Math.max(w, h) < MIN_W * TOL || Math.min(w, h) < MIN_H * .78 || w < h && w < 900;
    document.getElementById('smallNow').textContent = `${w} × ${h}`;
    el.hidden = !tooSmall;
  };
  window.addEventListener('resize', check); window.addEventListener('orientationchange', check); check();
})();
