/* =====================================================================
   OGON — mini-etap: jazda za samochodem Strassa przez zamglony Londyn nocą
   (z Bloomsbury do doków St Katharine). Widok z góry, płótno 1280×720,
   logika w jednostkach 384×216 (jak w pościgu).
   Cel: trzymać dystans. Za blisko — Strass nas zauważy (pasek „Podejrzenia”).
   Za daleko — zgubimy go we mgle (pasek „Zgubienie”).
   ← → / A D — skręt · ↑ W — gaz · ↓ S — hamulec · L lub spacja — światła · P — pauza.
   ===================================================================== */
const TAIL = (() => {
  const VW = 384, VH = 216, CAR_Y = 168, L = 11500, K = 1280 / VW;
  const BLOCK = 1150, CROSS = 64, CROSS_T = 120;          // co ile jest skrzyżowanie; skrzyżowanie ze skrętem jest szersze
  const PLACES = [[0, 'Bloomsbury'], [2300, 'Holborn'], [4600, 'Fleet Street'], [6900, 'City'], [9200, 'Tower Hill']];
  const SAY = {
    start: 'Czarny samochód, rejestracja z Hamburga. Trzymaj dystans, Adamie — jeśli nas zauważy, wszystko przepadnie.',
    close: ['Za blisko! Zobaczy nas w lusterku!', 'Zwolnij! Siedzimy mu na zderzaku!', 'Adamie, to ma być śledzenie, nie taranowanie!'],
    far: ['Tracę go we mgle! Przyspiesz!', 'Gdzie on jest? Widzę tylko mgłę!', 'Jego światła znikają — gaz!'],
    lights: 'Zgasiłeś światła? Mniej nas widać… ale my też mniej widzimy.',
    tram: 'Tramwaj! Uważaj!',
    tramStop: ['Znowu stoi! Motorniczy chyba zasnął.', 'Tramwaj stanął na przejeździe! Przeczekaj albo objedź go — ale uważaj na auta z naprzeciwka!', 'Tramwaj zablokował jezdnię. Spokojnie — Strass też nas teraz nie widzi.'],
    onc: ['Z naprzeciwka! Na swój pas!', 'Uwaga, auto z przeciwka!', 'Adamie, w Anglii jeździ się po lewej!'],
    wall: ['Skręcił! Skręcaj za nim!', 'Nie tędy — on skręcił w boczną uliczkę!'],
    stuck: 'Wyprzedź go! Strass nam ucieka!',
    bump: ['Au! Zaparkowany samochód. Ktoś to usłyszał…', 'Ostrożnie! Hałasujemy!'],
    places: { Holborn: 'Holborn. Skręca na wschód — w stronę rzeki.', 'Fleet Street': 'Fleet Street. Redakcje gazet… Gdyby wiedzieli, kogo śledzimy.', City: 'City. Jedzie w stronę Tower.', 'Tower Hill': 'Tower Hill! Doki są tuż za twierdzą.' },
    win: 'Skręca do doków St Katharine… Zgaś silnik. Dalej pójdziemy pieszo.'
  };
  const hash = n => { const s = Math.sin(n * 127.1 + 311.7) * 43758.5453; return s - Math.floor(s); };
  const clamp = (v, a, b) => Math.max(a, Math.min(b, v));
  const HALF = 50, WALK = 14, LANE = 24;                   // połowa jezdni, chodnik, środek pasa
  // skręty w boczne uliczki: na tych skrzyżowaniach ulica przesuwa się w bok (lewo/prawo na przemian)
  const NB = Math.ceil(L / BLOCK) + 3, TURN = [], OFF = [];
  (() => { let off = 0; const at = new Set([1, 3, 5, 6, 8]); for (let i = 0; i < NB; i++) { TURN[i] = 0; if (at.has(i)) { const nw = off === 0 ? (hash(i * 9.7) < .5 ? -62 : 62) : -off; TURN[i] = nw - off; off = nw; } OFF[i] = off; } })();
  const crossIdx = z => Math.floor(z / BLOCK);
  const modB = z => ((z % BLOCK) + BLOCK) % BLOCK;
  const crossLen = i => TURN[i] ? CROSS_T : CROSS;
  const isCross = z => modB(z) < crossLen(crossIdx(z));
  const smooth = k => k * k * (3 - 2 * k);
  const offAt = z => { const i = crossIdx(z); if (i < 0) return 0; const m = modB(z), len = crossLen(i), prev = i > 0 ? OFF[i - 1] : 0, cur = OFF[Math.min(i, NB - 1)]; return m < len ? prev + (cur - prev) * smooth(m / len) : cur; };
  const center = z => VW / 2 + 26 * Math.sin(z / 980) + 9 * Math.sin(z / 410 + 1.3) + offAt(z);
  // ruch uliczny
  const TYPES = {
    car: { hw: 6, hl: 13, cols: ['#3a3a44', '#4a2a22', '#22344a', '#2a3a2a', '#5a4a30'] }, taxi: { hw: 6, hl: 13, cols: ['#141414'] },
    van: { hw: 7, hl: 16, cols: ['#5a4630', '#2c4030', '#6a6a60'] }, bus: { hw: 7.5, hl: 24, cols: ['#a82a1e'] },
    cart: { hw: 6, hl: 16, cols: ['#6a4a2a'] }, bike: { hw: 2.5, hl: 6, cols: ['#2a2a2a'] }
  };
  const veh = (type, z, lane, v) => { const T = TYPES[type]; return { type, z, lane, v, on: v < 0, hw: T.hw, hl: T.hl, c: T.cols[Math.floor(Math.random() * T.cols.length)], x: center(z) + lane * LANE, hitT: -9, edge: 0, wob: Math.random() * 6, honk: 0 }; };

  let S = null, cv, g, raf = 0, keys = {}, onWin = null, easy = false, fails = 0, god = false;
  const $t = id => document.getElementById(id);

  function build() {
    if ($t('tail')) return;
    $('scene').insertAdjacentHTML('beforeend', `<div id="tail" class="mgame" hidden>
      <canvas id="tc" width="1280" height="720"></canvas>
      <div class="rhud thud">
        <div><div class="rlab">Podejrzenia</div><div class="tmeter"><i id="tSus"></i><b class="tmark" title="tu Strass zaczyna coś podejrzewać"></b></div>
          <div class="rlab">Zgubienie</div><div class="tmeter lost"><i id="tLost"></i></div></div>
        <div class="rprog"><div class="rbar"><i id="tHim" title="Strass"></i><b id="tMe" title="Wy"></b></div>
          <div class="rtowns">${PLACES.map(p => `<span>${p[1]}</span>`).join('')}<span>Doki</span></div></div>
        <div class="rspd"><span id="tSpd">0</span> km/h<br><small id="tPlace"></small><br><small id="tLights"></small></div>
      </div>
      <div class="rlena" id="tLena" hidden><svg viewBox="0 0 100 100" id="tPort"></svg><span id="tSay"></span></div>
      <div class="rtouch"><button id="tL" aria-label="W lewo">◀</button><button id="tR" aria-label="W prawo">▶</button></div>
      <div class="overlay" id="tMenu" hidden><div class="card" id="tCard"></div></div>
    </div>`);
    cv = $t('tc'); g = cv.getContext('2d');
    const hold = (id, k) => { const b = $t(id); b.onpointerdown = e => { e.preventDefault(); keys[k] = 1; }; b.onpointerup = b.onpointerleave = b.onpointercancel = () => { keys[k] = 0; }; };
    hold('tL', 'l'); hold('tR', 'r');
  }
  const KMAP = { ArrowLeft: 'l', KeyA: 'l', ArrowRight: 'r', KeyD: 'r', ArrowUp: 'u', KeyW: 'u', ArrowDown: 'd', KeyS: 'd' };
  addEventListener('keydown', e => {
    if (!S) return;
    if (KMAP[e.code]) { keys[KMAP[e.code]] = 1; e.preventDefault(); }
    if ((e.code === 'KeyL' || e.code === 'Space') && S.mode === 'run') { e.preventDefault(); toggleLights(); }
    if ((e.code === 'KeyP' || e.code === 'Escape') && S.mode === 'run') pause();
  });
  addEventListener('keyup', e => { if (KMAP[e.code]) keys[KMAP[e.code]] = 0; });
  document.addEventListener('visibilitychange', () => { if (document.hidden && S && S.mode === 'run') pause(); });

  /* ---------- dźwięk silnika (cichy, miejski) ---------- */
  let eng = null;
  function engineOn() {
    if (!A.ctx || eng) return;
    const c = A.ctx, o = c.createOscillator(), f = c.createBiquadFilter(), gg = c.createGain();
    o.type = 'sawtooth'; o.frequency.value = 32; f.type = 'lowpass'; f.frequency.value = 300; gg.gain.value = 0;
    o.connect(f); f.connect(gg); gg.connect(A.fx); o.start(); gg.gain.setTargetAtTime(.06, c.currentTime, .3); eng = { o, gg };
  }
  function engineOff() { if (!eng) return; const c = A.ctx, e = eng; eng = null; e.gg.gain.setTargetAtTime(0, c.currentTime, .15); setTimeout(() => e.o.stop(), 600); }
  function engineTune(sp) { if (eng) eng.o.frequency.setTargetAtTime(28 + sp * .16, A.ctx.currentTime, .08); }

  /* ---------- przeszkody: zaparkowane auta i tramwaje na skrzyżowaniach ---------- */
  function makeParked() {
    const o = [];
    for (let z = 500; z < L - 300; z += 90) {
      if (isCross(z) || isCross(z + 30) || isCross(z - 30) || hash(z) > (easy ? .18 : .36)) continue;
      const side = hash(z + 7) < .5 ? -1 : 1;
      o.push({ z, side, c: ['#2a2a30', '#3a2a22', '#22303a', '#4a3a2a'][Math.floor(hash(z + 3) * 4)] });
    }
    return o;
  }
  function makeTrams() {
    const t = [];
    // na każdym skrzyżowaniu tor tramwajowy, na większości dwa (w obie strony)
    for (let i = 1; i * BLOCK < L - 400; i++) {
      const len = crossLen(i), two = hash(i * 5.1) < (easy ? .3 : .7), d0 = hash(i * 1.7) < .5 ? 1 : -1;
      const mk = (z, dir, k) => ({ i, z, dir, cars: hash(i * 2.9 + k) < .3 ? 2 : 1, v: 130 + hash(i * 4.3 + k) * 45, gap: 4 + hash(i * 6.1 + k) * 40, stop: hash(i * 9.3 + k * 2.2) < (easy ? .3 : .45), wait: 0, stopped: 0, delay: k ? .25 + hash(i * 7.7) * .5 : hash(i * 8.3) * .3, go: 0, x: null, done: 0, warned: 0 });
      if (two) t.push(mk(i * BLOCK + len / 2 - 10, d0, 0), mk(i * BLOCK + len / 2 + 10, -d0, 1));
      else t.push(mk(i * BLOCK + len / 2, d0, 0));
    }
    return t;
  }

  function makeSlow() {
    const o = [];
    for (let z = 520; z < L - 500; z += (easy ? 380 : 170) + hash(z * .37) * (easy ? 300 : 170)) {
      const r = hash(z * .71), type = r < .28 ? 'bus' : r < .5 ? 'cart' : r < .7 ? 'bike' : 'van';
      o.push(veh(type, z, type === 'bike' ? -1.5 : -1, { bus: 72, cart: 44, bike: 34, van: 84 }[type] * (.9 + hash(z) * .2)));
    }
    return o;
  }

  /* ---------- przebieg ---------- */
  function start(cb) {
    build(); onWin = cb; fails = 0;
    $t('tail').hidden = false; $('panel').classList.add('racing');
    $('sentence').textContent = 'Śladem Strassa';
    $('dtext').textContent = '← → — skręt · ↑ gaz · ↓ hamulec · L lub spacja — światła · P — pauza. Trzymaj dystans, jedź lewym pasem, wyprzedzaj slalomem, skręcaj za Strassem w boczne uliczki.';
    A.setMood('chase'); A.setAmb(null);
    reset(); intro(); loopStart();
  }
  function reset() {
    S = { mode: 'menu', z: 0, x: center(0) - LANE, vx: 0, sp: 0, tz: 48, tx: center(48) - LANE, tl: -1, tsp: 0, launch: 0, grace: 0, t: 0, sus: 0, lost: 0, lights: 1,
      parked: makeParked(), trams: makeTrams(), traffic: makeSlow(), onT: 1.2, bumps: 0, inv: 0, shake: 0, place: 0, said: {}, sayCd: 0, parts: [], winT: 0, stuckT: 0 };
    S.traffic.push(veh('car', 260, 1, -95), veh('taxi', 380, 1, -110));
    $t('tPlace').textContent = PLACES[0][1]; meters(); lightsUi();
  }
  function menu(html) { $t('tCard').innerHTML = html; $t('tMenu').hidden = false; const b = $t('tCard').querySelector('button.main'); if (b) b.focus(); }
  function intro() {
    menu(`<h2>Śladem Strassa</h2>
      <p>Czarny samochód Strassa wyjeżdża spod muzeum w londyńską mgłę. <b>Jedź za nim</b> aż do celu — ale tak, żeby cię nie zauważył.</p>
      <p><b>Za blisko</b> — rośnie pasek <b>Podejrzenia</b>. Kreska na pasku pokazuje, od kiedy Strass zaczyna coś podejrzewać — nie przekraczaj jej, a w dokach nie będzie na was czekał. <b>Za daleko</b> — jego tylne światła znikną we mgle i rośnie pasek <b>Zgubienie</b>. Gdy któryś się zapełni, trzeba zacząć od nowa.</p>
      <p><b>Sterowanie:</b> ← → (A / D) — skręt, ↑ — gaz, ↓ — hamulec, <b>L</b> lub <b>spacja</b> — światła (zgaszone: Strass trudniej cię zauważy, ale mgła gęstnieje), P — pauza.</p>
      <p>W Londynie jeździ się <b>lewym pasem</b>. Na twoim pasie wloką się autobusy, dorożki i rowery — wyprzedzaj je slalomem, ale uważaj na auta <b>z naprzeciwka</b>. Strass skręca w <b>boczne uliczki</b> — gdy mrugnie kierunkowskazem, zwolnij i skręć za nim, inaczej wjedziesz w ścianę kamienicy. Zaparkowane auta i tramwaje na skrzyżowaniach — każde stuknięcie to hałas. <b>Nie dotknij auta Strassa i nie wyprzedzaj go</b> — od razu cię rozpozna i trzeba będzie zaczynać od nowa.</p>
      <div class="row"><button class="main" id="tGo">Ruszamy</button>${easy ? '' : '<button id="tEasy">Spokojniej (łatwiej)</button>'}</div>`);
    $t('tGo').onclick = go;
    if ($t('tEasy')) $t('tEasy').onclick = () => { easy = true; reset(); go(); };
  }
  // konsekwencje wcześniejszych etapów: czysta walka = wiemy, dokąd jedzie; widziani w muzeum = Strass jest czujny
  const MOD = () => { const f = typeof F === 'object' ? F : {}; return { lost: 1, sus: f.musSeen >= 2 ? 1.25 : f.musSeen === 0 ? .8 : 1, sus0: f.musSeen >= 2 ? 30 : 0, seen: f.musSeen, clean: f.fightHits !== undefined && f.fightHits <= 1 }; };
  function go() { $t('tMenu').hidden = true; A.init(); engineOn(); const M = MOD(); S.sus = S.maxSus = M.sus0; S.mode = 'count'; S.count = 3; S.launch = 1; fx('click');
    lena(M.sus0 ? 'Jego ludzie widzieli nas w muzeum — Strass będzie się oglądał. Trzymaj się dalej niż zwykle!' : M.seen === 0 ? 'Myśli, że wciąż szukają nas w muzeum. Nie będzie się oglądał tak często.' : SAY.start); }
  function pause() {
    S.mode = 'pause'; engineOff();
    menu(`<h2>Pauza</h2><div class="row"><button class="main" id="tRes">Jedź dalej</button><button id="tRe">Od początku</button><button id="tEasy">${easy ? 'Normalnie' : 'Spokojniej (łatwiej)'}</button></div>`);
    $t('tRes').onclick = () => { $t('tMenu').hidden = true; engineOn(); S.mode = 'count'; S.count = 1.2; };
    $t('tRe').onclick = () => { reset(); go(); };
    $t('tEasy').onclick = () => { easy = !easy; reset(); go(); };
  }
  function fail(kind) {
    S.mode = 'fail'; fails++; engineOff(); mistakes++; stats(); A.sfx('bad');
    const txt = {
      sus: 'Strass dodaje gazu i znika w bocznej uliczce. Zauważył nas.',
      touch: 'Wjechałeś mu w zderzak! Teraz już wie, że ktoś za nim jedzie… Odjechał z piskiem opon.',
      pass: 'Wyprzedziłeś go! Patrzył prosto na nas przez szybę. Już po śledzeniu.',
      lost: 'Mgła połknęła jego światła. Nie ma go… Zgubiliśmy go.'
    }[kind];
    menu(`<h2>${{ sus: 'Zauważył nas!', touch: 'Stłuczka ze Strassem!', pass: 'Zauważył nas!', lost: 'Zgubiliśmy go!' }[kind]}</h2>
      <div class="rline"><svg viewBox="0 0 100 100">${PORTRAIT.lena('f')}</svg><p><b>Dominika:</b> ${txt}</p></div>
      <p>Wracacie pod muzeum i próbujecie jeszcze raz — Strass dopiero wyjeżdża zza rogu.</p>
      <div class="row"><button class="main" id="tRe">Jeszcze raz</button>${fails >= 2 && !easy ? '<button id="tEasy">Spokojniej (łatwiej)</button>' : ''}</div>`);
    $t('tRe').onclick = () => { reset(); go(); };
    if ($t('tEasy')) $t('tEasy').onclick = () => { easy = true; reset(); go(); };
  }
  function lena(text, ex = 'n') {
    $t('tPort').innerHTML = PORTRAIT.lena(ex); $t('tSay').innerHTML = `<b>Dominika:</b> ${text}`;
    const b = $t('tLena'); b.hidden = false; b.onclick = () => { clearTimeout(b._t); b.hidden = true; };
    clearTimeout(b._t); b._t = setTimeout(() => b.hidden = true, Math.max(2800, text.length * 60));
  }
  function nag(key) { if (S.sayCd > 0) return; S.sayCd = 5; const a = SAY[key]; lena(Array.isArray(a) ? a[(S.said[key] = (S.said[key] || 0) + 1) % a.length] : a, 'f'); }
  function toggleLights() { S.lights = !S.lights; fx('click'); lightsUi(); if (!S.lights && !S.said.lights) { S.said.lights = 1; lena(SAY.lights); } }
  function lightsUi() { if (S) $t('tLights').textContent = S.lights ? 'światła: włączone' : 'światła: ZGASZONE'; }
  // próg 45%: Strass nabiera podejrzeń — w dokach będą podwojone straże (F.docksAlert)
  function warnSus() {
    if (S.said.sus45 || S.sus < 45) return; S.said.sus45 = 1; S.sayCd = 6;
    lena('Ostrożnie, Adamie… Chyba coś zauważył — dwa razy spojrzał w lusterko. Jeśli się domyśli, w dokach będzie na nas czekał!', 'w');
  }
  function meters() { if (!S) return; warnSus(); $t('tSus').style.width = S.sus + '%'; $t('tSus').classList.toggle('over', S.sus >= 45); $t('tLost').style.width = S.lost + '%'; }

  /* ---------- pętla ---------- */
  let lastT = 0;
  function loopStart() { cancelAnimationFrame(raf); lastT = performance.now(); raf = requestAnimationFrame(loop); }
  function loop(now) {
    const dt = Math.max(0, Math.min(.05, (now - lastT) / 1000)); lastT = Math.max(lastT, now);
    if (S) update(dt); if (S) draw(); if (S) raf = requestAnimationFrame(loop);
  }
  // prędkość Strassa: zmienna, zwalnia przed skrzyżowaniami
  function targetSpeed() {
    let v = 190 + 30 * Math.sin(S.t / 4.2) + 12 * Math.sin(S.t / 1.7 + 1);
    const i = crossIdx(S.tz), m = modB(S.tz), toCross = BLOCK - m;
    if (TURN[i + 1] && toCross < 280) v = Math.min(v, 60 + toCross * .32);
    else if (toCross < 160) v = Math.min(v, 85 + toCross * .4);
    if (TURN[i] && m < crossLen(i)) v = Math.min(v, 68);
    // Strass nie wie, że jest śledzony: gdy zostajemy daleko w tyle, jedzie spokojniej (lekkie wyrównanie)
    const gap = S.tz - S.z; if (gap > 125) v *= Math.max(.5, 1 - (gap - 125) / 250);
    return Math.max(55, v) * (easy ? .9 : 1);
  }
  function bump(a = 14, hard = false) {
    if (S.inv > 0 || god) return;
    S.inv = 1.2; S.shake = hard ? .6 : .4; S.sp *= hard ? .35 : .55; S.bumps++; if (S.bumps === 3 && !S.said.bump3) { S.said.bump3 = 1; setTimeout(() => S && lena('Trzecia stłuczka! Jeszcze jedna i Strass na pewno usłyszy, że ktoś za nim jedzie.', 'w'), 900); } S.sus = Math.min(100, S.sus + (easy ? a * .6 : a)); S.maxSus = Math.max(S.maxSus || 0, S.sus); fx('metal'); if (hard) fx('punch'); nag('bump');
    for (let i = 0; i < 10; i++) S.parts.push({ x: S.x, y: CAR_Y - 8, vx: (Math.random() - .5) * 90, vy: -Math.random() * 70, l: .5, c: i & 1 ? '#c8c8c0' : '#8a8a80' });
  }
  function honk() { if (!A.ctx) return; const t = A.ctx.currentTime; [0, .18].forEach(d => A.tone({ f: 330, t: t + d, d: .14, type: 'square', vol: .035, a: .005, r: .05, cut: 1200 })); }
  function update(dt) {
    S.t += dt; S.inv = Math.max(0, S.inv - dt); S.shake = Math.max(0, S.shake - dt); S.sayCd = Math.max(0, S.sayCd - dt);
    S.parts = S.parts.filter(p => { p.x += p.vx * dt; p.y += p.vy * dt; p.vy += 200 * dt; p.l -= dt; return p.l > 0; });
    if (S.mode === 'count') {
      // start: Strass rusza pierwszy i się oddala, my stoimy przez całe odliczanie
      if (S.launch) { S.tsp = Math.min(120, S.tsp + 42 * dt); S.tz += S.tsp * dt; S.tx += (center(S.tz) + S.tl * LANE - S.tx) * Math.min(1, dt * 3.5); S.sp = 0; }
      S.count -= dt; if (S.count <= 0) { S.mode = 'run'; if (S.launch) { S.launch = 0; S.grace = 3; } fx('click'); } return; }
    if (S.mode === 'win') {
      S.winT += dt; S.sp = Math.max(0, S.sp - 120 * dt); S.z += S.sp * dt; S.tz += 90 * dt; S.tx += 60 * dt; engineTune(S.sp);
      if (S.winT > 3.2 && !S.done) { S.done = 1; const r = { bumps: S.bumps, sus: Math.round(S.sus), maxSus: Math.round(S.maxSus || 0) }; stop(); onWin && onWin(r); }
      return;
    }
    if (S.mode !== 'run') return;
    // Strass
    // Strass: wyprzedza powolnych, ale tylko gdy z naprzeciwka nic nie jedzie
    let cap = 999;
    const ahead = S.traffic.find(v => !v.on && v.z - S.tz > -10 && v.z - S.tz < v.hl + 60);
    if (ahead) {
      const clear = !S.traffic.some(o => o.on && o.z - S.tz > -30 && o.z - S.tz < 200);
      if (S.tl < 0 && clear) S.tl = 1;
      if (S.tl < 0) { cap = ahead.v; S.tz = Math.min(S.tz, ahead.z - ahead.hl - 16); }
    } else if (S.tl > 0 && !S.traffic.some(v => !v.on && Math.abs(v.z - S.tz) < v.hl + 24)) S.tl = -1;
    S.tsp += (Math.min(targetSpeed(), cap) - S.tsp) * Math.min(1, dt * 1.5); S.tz += S.tsp * dt; S.tx += (center(S.tz) + S.tl * LANE - S.tx) * Math.min(1, dt * 3.5);
    // zapowiedź skrętu
    const ni = crossIdx(S.tz) + 1;
    if (TURN[ni] && ni * BLOCK - S.tz < 300 && !S.said['t' + ni]) { S.said['t' + ni] = 1; S.sayCd = 0; lena(TURN[ni] < 0 ? 'Kierunkowskaz! Skręca w lewo, w boczną uliczkę!' : 'Kierunkowskaz! Skręca w prawo, w boczną uliczkę!'); S.sayCd = 3; }
    // ruch uliczny
    S.onT -= dt;
    if (S.onT <= 0) {
      // auta z naprzeciwka jadą grupkami po 1–3, z lukami na wyprzedzanie
      S.onN = (S.onN || 0) - 1;
      if (S.onN > 0) S.onT = .38 + Math.random() * .3;
      else { S.onN = 2 + Math.floor(Math.random() * 3); S.onT = easy ? 3 + Math.random() * 1.5 : 1.5 + Math.random() * 1.1; }
      const r = Math.random(), type = r < .16 ? 'bus' : r < .36 ? 'taxi' : r < .52 ? 'van' : 'car', nz = S.z + 330 + Math.random() * 80;
      if (nz < L + 200 && !S.traffic.some(o => o.on && Math.abs(o.z - nz) < 50)) S.traffic.push(veh(type, nz, 1, -(80 + Math.random() * 55)));
    }
    // powolne pojazdy jadą w kolejce — nie wjeżdżają jeden w drugi
    const slow = S.traffic.filter(v => !v.on).sort((a, b) => b.z - a.z);
    for (let k = 1; k < slow.length; k++) { const a = slow[k], b = slow[k - 1], gapV = b.z - a.z - a.hl - b.hl; if (gapV < 14) { if (a.z - S.z > 230) { a.gone = 1; continue; } a.v = Math.min(a.v, b.v); if (gapV < 6) a.z = b.z - a.hl - b.hl - 6; } }
    S.traffic = S.traffic.filter(v => !v.gone);   // dogonił innego we mgle — skręcił w boczną ulicę
    for (const v of S.traffic) {
      v.z += v.v * dt;
      if (v.on && v.v < 0 && S.tl > 0 && Math.abs(v.z - S.tz) < 140) v.edge = Math.min(1, v.edge + dt * 3); else v.edge = Math.max(0, v.edge - dt * 2);
      v.x = center(v.z) + v.lane * LANE + (v.on ? v.edge * (HALF - LANE - 7) : 0) + (v.type === 'bike' ? Math.sin(S.t * 2 + v.wob) * 2.5 : 0);
    }
    S.traffic = S.traffic.filter(v => v.z > S.z - 90);
    // my
    let top = keys.u ? 240 : 150; if (keys.d) top = 0;
    S.sp += Math.sign(top - S.sp) * Math.min(Math.abs(top - S.sp), (S.sp < top ? 125 : 260) * dt);
    S.z += S.sp * dt;
    const want = ((keys.r ? 1 : 0) - (keys.l ? 1 : 0)) * (70 + S.sp * .4);
    S.vx += (want - S.vx) * Math.min(1, dt * 10); S.x = clamp(S.x + S.vx * dt, 6, VW - 6);
    const c = center(S.z), dx = S.x - c;
    const ci = crossIdx(S.z), past = modB(S.z) - crossLen(ci);
    if (!isCross(S.z) && TURN[ci] && past < 40 && Math.abs(dx) > HALF + WALK + 4) {
      // przegapiony skręt: ściana kamienicy — stoimy na skrzyżowaniu, trzeba skręcić
      S.z = ci * BLOCK + crossLen(ci) - 1; S.sp = Math.min(S.sp, 15); S.vx *= -.3; if (S.inv <= 0 && !god) { bump(10, true); S.sayCd = 0; nag('wall'); }
    }
    else if (!isCross(S.z) && Math.abs(dx) > HALF + WALK - 4) { S.x = c + Math.sign(dx) * (HALF + WALK - 5); S.vx *= -.3; bump(); }
    else if (Math.abs(dx) > HALF - 4 && Math.random() < dt * 4) S.sp *= .97; // chodnik, krawężnik
    // zaparkowane auta
    for (const p of S.parked) { if (Math.abs(p.z - S.z) < 15) { const px = center(p.z) + p.side * (HALF - 8); if (Math.abs(px - S.x) < 9) bump(); } }
    // inne pojazdy
    for (const v of S.traffic) {
      const dz = v.z - S.z, dxv = v.x - S.x;
      if (v.on && !v.honk && dz > 20 && dz < 170 && Math.abs(dxv) < 14) { v.honk = 1; honk(); nag('onc'); }
      if (Math.abs(dz) < v.hl + 12 && Math.abs(dxv) < v.hw + 5.5) {
        if (S.t - v.hitT > 2) { v.hitT = S.t; if (v.on) { v.v = 0; bump(16, true); } else bump(9); }
        if (dz > v.hl * .3) { S.z = v.z - v.hl - 12; S.sp = Math.min(S.sp, Math.max(0, v.v)); }
        else S.x = v.x - Math.sign(dxv || 1) * (v.hw + 5.6);
      }
    }
    // utknąłeś za powolnym pojazdem
    if (S.traffic.some(v => !v.on && v.z - S.z > 0 && v.z - S.z < v.hl + 30 && Math.abs(v.x - S.x) < 12) && S.tz - S.z > 150) { S.stuckT += dt; if (S.stuckT > 1.5) { S.stuckT = 0; nag('stuck'); } } else S.stuckT = 0;
    // tramwaje: ruszają, gdy Strass minie skrzyżowanie
    S.tramWait = 0;
    for (const tr of S.trams) {
      if (tr.done) continue;
      const hl = tr.cars * 34, dz = tr.z - S.z;
      // czeka przy krawężniku w poprzecznej ulicy, aż Strass przejedzie
      if (tr.x === null || !tr.go) tr.x = center(tr.z) - tr.dir * (HALF + WALK + hl + tr.gap);
      if (!tr.go && S.tz > tr.z + 24) { tr.delay -= dt; if (tr.delay <= 0) { tr.go = 1; if (dz > 0 && dz < 420) { fx('bell'); if (!tr.warned) { tr.warned = 1; nag('tram'); } } } }
      if (tr.go) {
        // niektóre tramwaje stają na przejeździe: krótki zasłania jeden pas (trzeba objechać), długi — całą jezdnię (trzeba przeczekać)
        const c0 = center(tr.z), stopX = tr.cars > 1 ? c0 : c0 + tr.dir * (14 - hl);
        if (tr.stop && !tr.stopped && (tr.x - stopX) * tr.dir >= 0) { tr.stopped = 1; tr.x = stopX; tr.wait = 2.6 + hash(tr.z) * 1.8; if (dz > -20 && dz < 420) { fx('bell'); S.sayCd = 0; nag('tramStop'); } }
        if (tr.wait > 0) tr.wait -= dt; else tr.x += tr.dir * tr.v * dt;
        if (tr.x < -hl - 40 || tr.x > VW + hl + 40) tr.done = 1;
        if (dz > 0 && dz < 160 && Math.abs(tr.x - center(tr.z)) < HALF + hl) S.tramWait = 1; // tramwaj zasłania drogę — Strass też nas nie widzi
        if (Math.abs(dz) < 21 && Math.abs(tr.x - S.x) < hl + 6) {
          bump(12, true); S.sp = 0;
          if (dz > 0) S.z = tr.z - 21; else S.z = tr.z + 21;
        }
      }
    }
    // dystans
    const d = S.tz - S.z, vis = (S.lights ? 195 : 155) * (easy ? 1.15 : 1), tooClose = (S.lights ? 70 : 52) * (easy ? .8 : 1);
    // dotknięcie auta Strassa albo wyprzedzenie go — od razu nas zauważy
    if (!god && d < 27 && d > -27 && Math.abs(S.x - S.tx) < 12.5) { fx('metal'); fx('punch'); S.shake = .6; return fail('touch'); }
    if (!god && d < -30) return fail('pass');
    if (god && d < 16) { S.sp = Math.min(S.sp, S.tsp * .6); S.z = S.tz - 16; }
    if (!god) {
      if (d < tooClose) { S.sus = Math.min(100, S.sus + dt * (tooClose - d) * (easy ? .35 : .55) * MOD().sus); S.maxSus = Math.max(S.maxSus || 0, S.sus); nag('close'); }
      else S.sus = Math.max(0, S.sus - dt * 3);
      S.grace = Math.max(0, S.grace - dt);
      if (d > vis && !S.tramWait && S.grace <= 0) { S.lost = Math.min(100, S.lost + dt * (easy ? 7 : 10) * MOD().lost * Math.min(2, 1 + (d - vis) / 160)); nag('far'); }
      else S.lost = Math.max(0, S.lost - dt * 16);
    }
    meters();
    if (S.sus >= 100) return fail('sus');
    if (S.lost >= 100) return fail('lost');
    // dzielnice
    const pi = PLACES.reduce((a, p, i) => S.z >= p[0] ? i : a, 0);
    if (pi !== S.place) { S.place = pi; const n = PLACES[pi][1]; $t('tPlace').textContent = n; if (SAY.places[n]) { S.sayCd = 0; lena(SAY.places[n]); S.sayCd = 4; } }
    if (S.tz >= L) { S.mode = 'win'; lena(SAY.win, 'h'); fx('pick'); }
    engineTune(S.sp);
    $t('tSpd').textContent = Math.round(S.sp * .26);
    $t('tMe').style.left = (100 * Math.min(1, S.z / L)) + '%'; $t('tHim').style.left = (100 * Math.min(1, S.tz / L)) + '%';
  }

  /* ---------- rysowanie ---------- */
  const R = (x, y, w, h, c) => { g.fillStyle = c; g.fillRect(x, y, w, h); };
  const RR = (x, y, w, h, r, c) => { g.fillStyle = c; g.beginPath(); g.roundRect(x, y, w, h, r); g.fill(); };
  const EL = (x, y, rx, ry, c) => { g.fillStyle = c; g.beginPath(); g.ellipse(x, y, rx, ry, 0, 0, Math.PI * 2); g.fill(); };
  const zy = z => CAR_Y - (z - S.z);
  function draw() {
    const sx = S.shake > 0 ? (Math.random() - .5) * 4 : 0, sy = S.shake > 0 ? (Math.random() - .5) * 3 : 0;
    g.setTransform(K, 0, 0, K, sx * K, sy * K);
    R(-4, -4, VW + 8, VH + 8, '#1a1c22');
    for (let y = -4; y <= VH + 4; y += 2) {
      const z = S.z + (CAR_Y - y), c = center(z), cr = isCross(z), blk = crossIdx(z), m = ((z % BLOCK) + BLOCK) % BLOCK;
      if (cr) { R(0, y, VW, 2.1, '#2a2c30'); if (m < 6 || m > crossLen(blk) - 6) { const zc = m < 6 ? center(blk * BLOCK - 1) : center(blk * BLOCK + crossLen(blk) + 1); for (let x = zc - HALF + 2; x < zc + HALF; x += 8) R(x, y, 4, 2.1, '#5a5c60'); } continue; }
      // kamienice
      const lb = hash(blk * 2.1 + Math.floor(m / 180)), rb = hash(blk * 3.7 + Math.floor(m / 200));
      R(0, y, c - HALF - WALK, 2.1, lb < .5 ? '#2e2a2c' : '#35302c'); R(c + HALF + WALK, y, VW, 2.1, rb < .5 ? '#2c2e34' : '#332e2a');
      if (m % 180 < 4) { R(0, y, c - HALF - WALK, 2.1, '#1a1618'); }
      if (m % 200 < 4) { R(c + HALF + WALK, y, VW, 2.1, '#1a1618'); }
      // okna (czasem świecą)
      if (m % 36 < 6) for (let k = 0; k < 3; k++) {
        const wl = hash(z * .01 + k + blk), wr = hash(z * .013 + k * 2 + blk);
        R(c - HALF - WALK - 14 - k * 22, y, 8, 2.1, wl < .25 ? '#e8c070' : '#121418');
        R(c + HALF + WALK + 6 + k * 22, y, 8, 2.1, wr < .25 ? '#e8c070' : '#121418');
      }
      // chodniki i jezdnia (bruk)
      R(c - HALF - WALK, y, WALK, 2.1, '#4a4844'); R(c + HALF, y, WALK, 2.1, '#4a4844');
      R(c - HALF, y, HALF * 2, 2.1, '#34363a'); R(c - HALF, y, 1.2, 2.1, '#6a6660'); R(c + HALF - 1.2, y, 1.2, 2.1, '#6a6660');
      if (Math.floor(z / 14) % 2 === 0) R(c - .7, y, 1.4, 2.1, '#8a8a80');
      if (hash(Math.floor(z / 2)) < .05) R(c - HALF + hash(z) * HALF * 2, y, 2, 1, '#2a2c30'); // kocie łby
    }
    // latarnie gazowe
    for (let z = Math.floor((S.z - 80) / 160) * 160; z < S.z + 260; z += 160) {
      if (isCross(z)) continue; const y = zy(z), c = center(z), side = (z / 160) % 2 ? -1 : 1, x = c + side * (HALF + 6);
      const gl = g.createRadialGradient(x, y, 0, x, y, 38); gl.addColorStop(0, 'rgba(255,214,140,.32)'); gl.addColorStop(1, 'rgba(255,214,140,0)');
      g.fillStyle = gl; g.fillRect(x - 40, y - 40, 80, 80); EL(x, y, 2.2, 2.2, '#ffe0a0');
    }
    // zaparkowane auta
    for (const p of S.parked) { const y = zy(p.z); if (y < -20 || y > VH + 20) continue; sedan(center(p.z) + p.side * (HALF - 8), y, p.c, false, false); }
    // tramwaje
    for (const tr of S.trams) {
      const y = zy(tr.z); if (y < -30 || y > VH + 30) continue;
      for (let x = 0; x < VW; x += 6) R(x, y - 4.5, 3, .7, '#5a5a5a'), R(x, y + 3.8, 3, .7, '#5a5a5a'); // szyny
      if (tr.x !== null && !tr.done) {
        const hl = tr.cars * 34;
        for (let k = 0; k < tr.cars; k++) { const cx = tr.x - hl + 34 + k * 68; RR(cx - 33, y - 8, 66, 16, 3, '#8a2a20'); R(cx - 31, y - 6, 62, 3, '#e8c080'); R(cx - 31, y + 3, 62, 2, '#3a1410'); R(cx - 12, y - 1, 24, 2, '#c8a060'); }
        if (tr.cars > 1) R(tr.x - 2, y - 4, 4, 8, '#2a1410');
        R(tr.x - 1, y - 11, 2, 6, '#1a1a1a'); // pantograf
        EL(tr.x + tr.dir * hl, y, 2.2, 2.2, '#fff2c0');
      }
    }
    // ruch uliczny
    for (const v of S.traffic) { const y = zy(v.z); if (y < -40 || y > VH + 40) continue; vehicle(v, y); }
    // Strass (z kierunkowskazem przed skrętem)
    const ty = zy(S.tz), ni = crossIdx(S.tz) + 1, ci0 = crossIdx(S.tz);
    const blink = TURN[ni] && ni * BLOCK - S.tz < 300 ? Math.sign(TURN[ni]) : TURN[ci0] && modB(S.tz) < crossLen(ci0) ? Math.sign(TURN[ci0]) : 0;
    sedan(S.tx, ty, '#0e0e12', true, false, 0, blink && Math.floor(S.t * 3) % 2 ? blink : 0);
    // my
    sedan(S.x, CAR_Y, '#2e3a2a', false, S.lights, S.vx);
    for (const p of S.parts) R(p.x, p.y, 1.5, 1.5, p.c);
    // mgła
    const vis = (S.lights ? 195 : 155) * (easy ? 1.15 : 1);
    g.setTransform(1, 0, 0, 1, 0, 0);
    const fog = g.createRadialGradient(S.x * K, (CAR_Y - 40) * K, 40 * K, S.x * K, (CAR_Y - 40) * K, (vis * .9) * K);
    fog.addColorStop(0, 'rgba(150,158,168,0)'); fog.addColorStop(.55, 'rgba(150,158,168,.55)'); fog.addColorStop(1, 'rgba(150,158,168,.97)');
    g.fillStyle = fog; g.fillRect(0, 0, cv.width, cv.height);
    // smugi mgły
    for (let i = 0; i < 6; i++) { const yy = ((S.t * 14 + i * 130 + S.z * .6) % 900) - 90, xx = (Math.sin(S.t * .2 + i) * .5 + .5) * cv.width; g.fillStyle = 'rgba(190,196,204,.12)'; g.beginPath(); g.ellipse(xx, yy, 300, 40, 0, 0, Math.PI * 2); g.fill(); }
    // reflektory z naprzeciwka przebijają mgłę
    for (const v of S.traffic) {
      if (!v.on || v.v === 0 || v.type === 'bike') continue; const y = zy(v.z) + v.hl, dd = v.z - S.z; if (dd > vis * 1.5 || y < -30) continue;
      const a = clamp(1.3 - dd / (vis * 1.5), .1, .8);
      for (const s of [-3.6, 3.6]) { const x = (v.x + s) * K, yy = y * K, gl = g.createRadialGradient(x, yy, 0, x, yy, 34); gl.addColorStop(0, `rgba(255,240,190,${a})`); gl.addColorStop(1, 'rgba(255,240,190,0)'); g.fillStyle = gl; g.fillRect(x - 34, yy - 34, 68, 68); }
    }
    // reflektor i iskry tramwaju przebijają mgłę
    for (const tr of S.trams) {
      if (tr.done || tr.x === null) continue; const dd = tr.z - S.z; if (dd > vis * 1.8 || dd < -60) continue;
      const a = clamp(1.4 - dd / (vis * 1.8), .2, .9), x = (tr.x + tr.dir * tr.cars * 34) * K, yy = zy(tr.z) * K, gl = g.createRadialGradient(x, yy, 0, x, yy, 46);
      gl.addColorStop(0, `rgba(255,236,170,${a})`); gl.addColorStop(1, 'rgba(255,236,170,0)'); g.fillStyle = gl; g.fillRect(x - 46, yy - 46, 92, 92);
      if (tr.go && tr.wait <= 0 && Math.random() < .3) { const sx = tr.x * K, sy = (zy(tr.z) - 11) * K, sg = g.createRadialGradient(sx, sy, 0, sx, sy, 20); sg.addColorStop(0, `rgba(170,210,255,${a})`); sg.addColorStop(1, 'rgba(170,210,255,0)'); g.fillStyle = sg; g.fillRect(sx - 20, sy - 20, 40, 40); }
    }
    // tylne światła Strassa przebijają mgłę
    const d = S.tz - S.z;
    if (d < vis * 1.35) {
      const a = clamp(1.4 - d / vis, .15, 1);
      for (const s of [-4, 4]) { const x = (S.tx + s) * K, y = (ty + 9) * K, gl = g.createRadialGradient(x, y, 0, x, y, 30); gl.addColorStop(0, `rgba(255,60,40,${a})`); gl.addColorStop(1, 'rgba(255,60,40,0)'); g.fillStyle = gl; g.fillRect(x - 30, y - 30, 60, 60); }
    }
    // ostrzeżenie o dystansie
    g.setTransform(K, 0, 0, K, 0, 0);
    if (S.mode === 'count') { g.fillStyle = '#ffe9b0'; g.font = '700 26px Cinzel, serif'; g.textAlign = 'center'; g.fillText(Math.ceil(S.count), VW / 2, VH / 2); }
  }
  function vehicle(v, y) {
    if (v.type === 'car' || v.type === 'taxi' || v.type === 'van') { g.save(); g.translate(v.x, y); if (v.type === 'van') g.scale(1.12, 1.22); sedan(0, 0, v.c, false, v.on && v.v < 0, 0, 0, v.on); g.restore(); return; }
    g.save(); g.translate(v.x, y); if (v.on) g.rotate(Math.PI);
    EL(1.5, 2, v.hw + 1.5, v.hl, 'rgba(0,0,0,.3)');
    if (v.type === 'bus') {
      RR(-7.5, -24, 15, 48, 2, v.c); R(-6.5, -23, 13, 3, '#e8d090'); for (let k = -18; k < 20; k += 6) { R(-7.3, k, 1.2, 4, '#e8d090'); R(6.1, k, 1.2, 4, '#e8d090'); }
      R(-5.5, -16, 11, 34, '#c03a2a'); R(-5, 22.5, 10, 1, '#ff4a30');
    } else if (v.type === 'cart') {
      EL(0, -11, 2.6, 6, '#5a3a20'); EL(0, -17.5, 1.5, 2.4, '#5a3a20'); R(-.4, -6, .8, 4, '#2a1a0a');
      R(-6, -4, 12, 18, '#7a5a32'); R(-5, -3, 10, 16, '#8a6a3a'); R(-7.2, 1, 1.4, 7, '#1a1008'); R(5.8, 1, 1.4, 7, '#1a1008');
      EL(5, 14, 1.4, 1.4, '#ffd070'); const gl = g.createRadialGradient(5, 14, 0, 5, 14, 9); gl.addColorStop(0, 'rgba(255,200,100,.5)'); gl.addColorStop(1, 'rgba(255,200,100,0)'); g.fillStyle = gl; g.fillRect(-4, 5, 18, 18);
    } else { R(-.6, -6, 1.2, 12, '#1a1a1a'); EL(0, 0, 2.6, 2.4, '#4a3a2a'); EL(0, -1.5, 1.4, 1.4, '#c8a07a'); EL(0, 6, .9, .9, '#ff3a20'); }
    g.restore();
  }
  function sedan(x, y, col, isTarget, lights, vx = 0, blink = 0, flip = false) {
    g.save(); g.translate(x, y); if (flip) g.rotate(Math.PI); g.rotate(clamp(vx / 500, -.2, .2));
    if (lights) { const gl = g.createLinearGradient(0, -14, 0, -70); gl.addColorStop(0, 'rgba(255,240,190,.45)'); gl.addColorStop(1, 'rgba(255,240,190,0)'); g.fillStyle = gl; g.beginPath(); g.moveTo(-6, -14); g.lineTo(-22, -72); g.lineTo(22, -72); g.lineTo(6, -14); g.fill(); }
    EL(1.5, 2, 8, 13, 'rgba(0,0,0,.35)');
    R(-7.5, -10, 2, 5, '#0a0a0a'); R(5.5, -10, 2, 5, '#0a0a0a'); R(-7.5, 5, 2, 5, '#0a0a0a'); R(5.5, 5, 2, 5, '#0a0a0a');
    RR(-6, -13, 12, 26, 3, col); RR(-5, -12.5, 10, 5, 1.5, isTarget ? '#1a1a20' : '#3e4c38');
    RR(-4.6, -6.5, 9.2, 11, 2, isTarget ? '#26262c' : '#46543e'); R(-4.2, -6, 8.4, 1.6, '#7a8a9a'); R(-4.2, 3, 8.4, 1.2, '#5a6a7a');
    EL(-3.6, -13, 1.2, .8, lights || isTarget ? '#fff2b8' : '#6a6a60'); EL(3.6, -13, 1.2, .8, lights || isTarget ? '#fff2b8' : '#6a6a60');
    R(-5, 12, 2.4, 1, '#c02a1a'); R(2.6, 12, 2.4, 1, '#c02a1a');
    if (blink) { const bx = blink * 6; EL(bx, -12, 2, 2, '#ffb020'); EL(bx, 12, 2, 2, '#ffb020'); const gl = g.createRadialGradient(bx, 12, 0, bx, 12, 10); gl.addColorStop(0, 'rgba(255,170,30,.7)'); gl.addColorStop(1, 'rgba(255,170,30,0)'); g.fillStyle = gl; g.fillRect(bx - 10, 2, 20, 20); }
    g.restore();
  }

  function stop() {
    cancelAnimationFrame(raf); engineOff(); S = null; keys = {};
    if ($t('tail')) { $t('tail').hidden = true; $t('tMenu').hidden = true; $t('tLena').hidden = true; }
    $('panel').classList.remove('racing');
  }
  return { start, stop, get active() { return !!S; }, _state: () => S, _tick: dt => { if (S) update(dt); if (S) draw(); },
    // narzędzia deweloperskie
    nearEnd() { if (S) { S.tz = L - 300; S.z = S.tz - 110; S.x = center(S.z) - LANE; S.tx = center(S.tz) - LANE; S.traffic = S.traffic.filter(v => v.z > L); if (S.mode === 'menu') go(); } },
    _geo: { center, TURN, BLOCK, crossLen, LANE, HALF, isCross },
    get god() { return god; }, set god(v) { god = !!v; } };
})();
