/* =====================================================================
   POŚCIG ZA KONWOJEM — etap zręcznościowy.
   Widok z góry, niska rozdzielczość (384×216) powiększona bez wygładzania,
   jak w starych grach. Strzałki ←/→ (lub A/D) — skręt, ↑ gaz, ↓ hamulec,
   P lub Esc — pauza. Na ekranach dotykowych: lewa/prawa połowa sceny.
   Cel: staranować i zatrzymać obie ciężarówki Strassa, zanim dojadą do portu
   w Aleksandrii. Potem: odzyskana szkatuła i przejazd do Doliny Królów.
   ===================================================================== */
const RACE = (() => {
  const VW = 384, VH = 216, CAR_Y = 172, L = 21000;
  const TRUCK_HP = 3, TRUCK_SPEED = 218, TRUCK_LEAD = 1450;
  /* Odcinki trasy: z — początek, t — typ terenu, w — połowa szerokości drogi,
     a — amplituda zakrętów, v — zmienność szerokości, d — gęstość przeszkód */
  const SEC = [
    { z: 0, n: 'Trakt karawan', t: 'desert', w: 72, a: 60, v: 14, d: .6,
      say: 'Widzę ich kurz! Dogoń ciężarówki i spychaj je z drogi — muszą stanąć przed portem!' },
    { z: 4200, n: 'Wąwóz Szakali', t: 'canyon', w: 50, a: 50, v: 10, d: .7,
      say: 'Wąwóz! Wąsko — nie zahacz o skały. Ale tu też nie mają dokąd uciec!' },
    { z: 8400, n: 'Kamieniste pustkowie', t: 'desert', w: 90, a: 80, v: 20, d: .9,
      say: 'Szeroko i kamieniście. Omijaj głazy, celuj w ich tylne zderzaki!' },
    { z: 11600, n: 'Most nad Nilem', t: 'bridge', w: 36, a: 0, v: 0, d: 0,
      say: 'Most! Środkiem, Adamie, środkiem — nie chcę pływać z krokodylami!' },
    { z: 13000, n: 'Delta Nilu', t: 'fields', w: 66, a: 70, v: 12, d: .8,
      say: 'Delta. Do portu już niedaleko — jeśli dojadą do statku, szkatuła przepadnie!' },
    { z: 18400, n: 'Przedmieścia Aleksandrii', t: 'city', w: 72, a: 36, v: 6, d: .6,
      say: 'Aleksandria! Ostatnia szansa — zatrzymaj ich, zanim wjadą do portu!' }
  ];
  const secIdx = z => { let i = 0; while (i < SEC.length - 1 && SEC[i + 1].z <= z) i++; return i; };
  const sm = k => k * k * (3 - 2 * k);
  // wartość parametru z płynnym przejściem (400 jednostek) między odcinkami
  const P = (z, key) => {
    const i = secIdx(z), s = SEC[i];
    if (i === 0) return s[key];
    const k = sm(Math.max(0, Math.min(1, (z - s.z) / 400)));
    return SEC[i - 1][key] * (1 - k) + s[key] * k;
  };
  const halfW = z => Math.max(28, P(z, 'w') + P(z, 'v') * Math.sin(z / 610 + 2));
  const center = z => {
    const c = VW / 2 + P(z, 'a') * (.62 * Math.sin(z / 820) + .38 * Math.sin(z / 360 + 1));
    const h = halfW(z); return Math.max(h + 8, Math.min(VW - h - 8, c));
  };
  const type = z => z > L - 120 ? 'port' : SEC[secIdx(z)].t;
  const hash = n => { const s = Math.sin(n * 127.1 + 311.7) * 43758.5453; return s - Math.floor(s); };
  const clamp = (v, a, b) => Math.max(a, Math.min(b, v));

  /* ---------- przeszkody (deterministyczne, rzadkie) ---------- */
  function makeObstacles(easy) {
    let seed = 7; const r = () => (seed = (seed * 16807) % 2147483647) / 2147483647;
    const out = [];
    for (let z = 900; z < L - 900;) {
      const i = secIdx(z), s = SEC[i];
      const step = (easy ? 320 : 230) / Math.max(.4, s.d) + r() * 140;
      if (s.d > 0 && z - s.z > 300 && (i === SEC.length - 1 || SEC[i + 1].z - z > 250)) {
        const h = halfW(z), c = center(z);
        const kind = s.t === 'city' ? (r() < .5 ? 'crate' : 'hole') : (r() < .6 ? 'rock' : 'hole');
        out.push({ z, x: c + (r() * 2 - 1) * (h - 14), k: kind });
      }
      z += step;
    }
    return out;
  }
  const OB = { rock: [12, 9], hole: [14, 8], crate: [10, 10] };
  const newTrucks = z0 => [0, 1].map(i => ({ gun: 1.5 + i * .9, shove: 0, shoveCd: 1 + i, burst: 0, id: i, z: z0 + TRUCK_LEAD + i * 70, x: center(z0 + TRUCK_LEAD + i * 70) + (i ? 14 : -14), hp: TRUCK_HP, slow: 0, cd: 0, flash: 0, stopped: 0, lane: i ? .35 : -.35, side: 1 }));

  /* ---------- stan ---------- */
  let S = null, cv, g, raf = 0, keys = {}, onWin = null, fails = 0, easy = false, god = false;
  const $r = id => document.getElementById(id);

  function build() {
    if ($r('race')) return;
    $('scene').insertAdjacentHTML('beforeend', `<div id="race" hidden>
      <canvas id="rc" width="1280" height="720"></canvas>
      <div class="rhud">
        <div><div class="rlab">Nasze auto</div><div class="rhp" id="rHp" aria-label="Stan samochodu"></div>
          <div class="rlab">Konwój Strassa</div><div class="rtr" id="rTr" aria-label="Stan ciężarówek"></div></div>
        <div class="rprog"><div class="rbar"><i id="rT0" title="Ciężarówka 1"></i><i id="rT1" title="Ciężarówka 2"></i><b id="rMe" title="Wy"></b></div>
          <div class="rtowns"><span>Obóz</span><span>Wąwóz</span><span>Nil</span><span>Delta</span><span>Port</span></div></div>
        <div class="rspd"><span id="rSpd">0</span> km/h<br><small id="rSec"></small></div>
      </div>
      <div class="rlena" id="rLena" hidden><svg viewBox="0 0 100 100" id="rPort"></svg><span id="rSay"></span></div>
      <div class="rtouch"><button id="rL" aria-label="W lewo">◀</button><button id="rR" aria-label="W prawo">▶</button></div>
      <div class="overlay" id="rMenu" hidden><div class="card" id="rCard"></div></div>
    </div>`);
    cv = $r('rc'); g = cv.getContext('2d');
    const hold = (id, k) => { const b = $r(id); b.onpointerdown = e => { e.preventDefault(); keys[k] = 1; }; b.onpointerup = b.onpointerleave = b.onpointercancel = () => { keys[k] = 0; }; };
    hold('rL', 'l'); hold('rR', 'r');
  }
  const KMAP = { ArrowLeft: 'l', KeyA: 'l', ArrowRight: 'r', KeyD: 'r', ArrowUp: 'u', KeyW: 'u', ArrowDown: 'd', KeyS: 'd' };
  addEventListener('keydown', e => {
    if (!S) return;
    if (KMAP[e.code]) { keys[KMAP[e.code]] = 1; e.preventDefault(); }
    if ((e.code === 'KeyP' || e.code === 'Escape') && S.mode === 'run') pause();
  });
  addEventListener('keyup', e => { if (KMAP[e.code]) keys[KMAP[e.code]] = 0; });
  document.addEventListener('visibilitychange', () => { if (document.hidden && S && S.mode === 'run') pause(); });

  /* ---------- dźwięk silnika ---------- */
  let eng = null;
  function engineOn() {
    if (!A.ctx || eng) return;
    const c = A.ctx, o = c.createOscillator(), o2 = c.createOscillator(), f = c.createBiquadFilter(), gg = c.createGain();
    o.type = 'sawtooth'; o2.type = 'square'; o.frequency.value = 40; o2.frequency.value = 20.5;
    f.type = 'lowpass'; f.frequency.value = 420; gg.gain.value = 0;
    o.connect(f); o2.connect(f); f.connect(gg); gg.connect(A.fx); o.start(); o2.start();
    gg.gain.setTargetAtTime(.09, c.currentTime, .3);
    eng = { o, o2, gg };
  }
  function engineOff() { if (!eng) return; const c = A.ctx; eng.gg.gain.setTargetAtTime(0, c.currentTime, .15); const e = eng; eng = null; setTimeout(() => { e.o.stop(); e.o2.stop(); }, 600); }
  function engineTune(sp, off) { if (!eng) return; const t = A.ctx.currentTime; eng.o.frequency.setTargetAtTime(34 + sp * .2 + (off ? Math.random() * 8 : 0), t, .08); eng.o2.frequency.setTargetAtTime(17 + sp * .1, t, .08); }
  function crash() { if (!A.ctx) return; const t = A.ctx.currentTime; A.boom(t, 60, .6, .5); A.noise({ t, d: .5, vol: .5, f: 1800, f2: 300, q: 1.5 }); A.noise({ t: t + .05, d: .25, vol: .25, f: 4500, q: 3 }); }

  /* ---------- start / menu ---------- */
  function start(cb) {
    build(); onWin = cb; fails = 0; easy = false;
    $r('race').hidden = false; $('panel').classList.add('racing');
    $('sentence').textContent = 'Pościg';
    $('dtext').textContent = '← → lub A / D — skręt · ↑ gaz · ↓ hamulec · P — pauza. Taranuj ciężarówki Strassa (od tyłu lub z boku), omijaj kamienie i dziury.';
    A.setMood('chase'); A.setAmb(null);
    S = null; reset(0, true);
    intro();
    loopStart();
  }
  function intro() {
    menu(`<h2>Pościg za konwojem</h2>
      <p>Dwie ciężarówki Strassa wiozą szkatułę Neferkaresa do portu w Aleksandrii. <b>Dogoń je i taranuj</b> — od tyłu albo z boku. Każda wytrzyma ${TRUCK_HP} uderzenia, potem zjedzie z drogi. Zatrzymaj obie, zanim dotrą do portu!</p>
      <p><b>Sterowanie:</b> strzałki ← → (albo A / D) — skręt, ↑ — gaz, ↓ — hamulec, P — pauza. Na ekranie dotykowym przytrzymaj lewą lub prawą stronę.</p>
      <p>Konwój ma sporą przewagę — wciśnij gaz. Uważaj: <b>żołnierze strzelają z paki</b> (kręć kierownicą, żeby nie trafili), a ciężarówki <b>próbują zepchnąć nas z drogi</b>, gdy jedziemy obok nich.</p><p>Kamienie, dziury, kule i zjechanie z drogi uszkadzają nasze auto. Taranowanie ciężarówek go nie psuje.</p>
      <div class="row"><button class="main" id="rGo">Ruszamy!</button></div>`);
    $r('rGo').onclick = go;
  }
  function reset(fromZ, fresh) {
    const z = fromZ, old = S;
    let trucks = fresh || !old ? newTrucks(z) : old.trucks;
    if (!fresh && old) trucks.forEach((t, i) => { if (!t.stopped) { t.z = z + TRUCK_LEAD * .8 + i * 70; t.x = center(t.z); t.slow = 0; t.cd = 0; t.shove = 0; t.shoveCd = 1.5; t.gun = 2 + i; t.burst = 0; } });
    S = { mode: 'menu', z, x: center(z), vx: 0, sp: 0, hp: easy ? 9 : 6, max: easy ? 9 : 6, inv: 0, shake: 0, jump: 0, t: old && !fresh ? old.t : 0,
      hits: old && !fresh ? old.hits : 0, rams: old && !fresh ? old.rams : 0, sec: secIdx(z), cp: z, obs: makeObstacles(easy), parts: [], trucks,
      said: old && !fresh ? old.said : {}, fin: 0, valley: 0, caughtT: 0, near: 0, bullets: [] };
    S.said[SEC[S.sec].n] = 0; drawHp(); drawTr();
  }
  function menu(html) { $r('rCard').innerHTML = html; $r('rMenu').hidden = false; const b = $r('rCard').querySelector('button.main'); if (b) b.focus(); }
  function go() {
    $r('rMenu').hidden = true; A.init(); engineOn();
    S.mode = 'count'; S.count = 3; fx('click');
    lena(SEC[S.sec].say); S.said[SEC[S.sec].n] = 1;
  }
  function pause() {
    S.mode = 'pause'; engineOff();
    menu(`<h2>Pauza</h2><div class="row"><button class="main" id="rRes">Jedź dalej</button><button id="rRe">Od ostatniego odcinka</button><button id="rEasy">${easy ? 'Normalna jazda' : 'Spokojniejsza jazda (łatwiej)'}</button></div>`);
    $r('rRes').onclick = () => { $r('rMenu').hidden = true; engineOn(); S.mode = 'count'; S.count = 1.5; };
    $r('rRe').onclick = () => { reset(S.cp); go(); };
    $r('rEasy').onclick = () => { easy = !easy; reset(S.cp); go(); };
  }
  function fail() {
    S.mode = 'fail'; fails++; engineOff(); fx('slam'); mistakes++; stats();
    const lines = ['Chłodnica gotuje się jak czajnik. Daj mi pięć minut i klucz francuski.', 'Złapaliśmy gumę. Znowu. Zmieniam koło — ty pilnuj mapy.', 'Silnik zgasł. Dobrze, że znam ten model lepiej niż hieroglify.'];
    menu(`<h2>Awaria!</h2><p><b>Dominika:</b> ${lines[(fails - 1) % lines.length]}</p>
      <p>Ruszacie od początku odcinka „${SEC[secIdx(S.cp)].n}”. Ciężarówki zdążyły trochę odjechać.</p>
      <div class="row"><button class="main" id="rRe">Jedziemy dalej</button>${fails >= 2 && !easy ? '<button id="rEasy">Spokojniejsza jazda (łatwiej)</button>' : ''}</div>`);
    $r('rRe').onclick = () => { reset(S.cp); go(); };
    if ($r('rEasy')) $r('rEasy').onclick = () => { easy = true; reset(S.cp); go(); };
  }
  // ciężarówka dotarła do portu — koniec pościgu
  function escaped() {
    S.mode = 'over'; engineOff(); mistakes++; stats(); A.sfx('bad');
    menu(`<h2>Uciekli!</h2>
      <div class="rline"><svg viewBox="0 0 100 100">${PORTRAIT.lena('f')}</svg><p><b>Dominika:</b> Wjechali do portu… Słyszysz syrenę? Statek odbija od nabrzeża. Szkatuła Neferkaresa przepadła, Adamie.</p></div>
      <p>Koniec pościgu. Ciężarówki trzeba zatrzymać, zanim dojadą do portu.</p>
      <div class="row"><button class="main" id="rAgain">Spróbuj jeszcze raz (pościg od początku)</button>${!easy ? '<button id="rEasy">Od początku, spokojniej (łatwiej)</button>' : ''}</div>`);
    $r('rAgain').onclick = () => { reset(0, true); go(); };
    if ($r('rEasy')) $r('rEasy').onclick = () => { easy = true; reset(0, true); go(); };
  }
  function lena(text, who = 'lena', ex = 'n') {
    $r('rPort').innerHTML = PORTRAIT[who](ex); $r('rSay').innerHTML = `<b>${WHO[who].n}:</b> ${text}`;
    const b = $r('rLena'); b.hidden = false; b.onclick = () => { clearTimeout(b._t); b.hidden = true; }; clearTimeout(b._t); b._t = setTimeout(() => b.hidden = true, Math.max(3000, text.length * 60));
  }
  function drawHp() { if (!S) return; $r('rHp').innerHTML = Array.from({ length: S.max }, (_, i) => `<i class="${i < S.hp ? 'on' : ''}"></i>`).join(''); }
  function drawTr() { if (!S) return; $r('rTr').innerHTML = S.trucks.map(t => `<span class="${t.stopped ? 'done' : ''}">${Array.from({ length: TRUCK_HP }, (_, i) => `<i class="${i < t.hp ? 'on' : ''}"></i>`).join('')}</span>`).join(''); }

  /* ---------- pętla ---------- */
  let lastT = 0;
  function loopStart() { cancelAnimationFrame(raf); lastT = performance.now(); raf = requestAnimationFrame(loop); }
  function loop(now) {
    const dt = Math.max(0, Math.min(.05, (now - lastT) / 1000)); lastT = Math.max(lastT, now);
    if (S) update(dt);
    if (S) draw();
    if (S) raf = requestAnimationFrame(loop);
  }
  function burst(x, y, cols, n = 14) { for (let i = 0; i < n; i++) S.parts.push({ x, y, vx: (Math.random() - .5) * 120, vy: -Math.random() * 110, l: .7, c: cols[i & 1] }); }
  function hit(kind, o) {
    if (S.inv > 0) return;
    if (god) { if (o) o.hit = 1; if (kind === 'water') S.x = center(S.z); return; }
    S.hp--; S.hits++; S.inv = 1.3; S.shake = .45; drawHp();
    if (o) o.hit = 1;
    burst(S.x, CAR_Y - 6, kind === 'water' ? ['#9ad0f0', '#e8f8ff'] : kind === 'hole' ? ['#5a3a1a', '#a07a4a'] : ['#8a7a66', '#c8b898']);
    if (kind === 'hole') { S.jump = .45; S.sp *= .6; fx('stone'); }
    else if (kind === 'water') { S.sp = 80; S.x = center(S.z); S.vx = 0; fx('rope'); }
    else if (kind === 'wall') { S.sp *= .6; fx('stone'); }
    else if (kind === 'shot') { S.sp *= .92; fx('metal'); }
    else { S.sp *= .45; fx('stone'); }
    const r = ['Ostrożnie!', 'Au! Mój kręgosłup…', 'Patrz na drogę, nie na ciężarówki!', 'Jeszcze kilka takich i pójdziemy pieszo!'];
    const rs = ['Trafili w maskę! Zygzakiem, Adamie!', 'Kula w błotnik! Nie jedź prosto za nimi!', 'Strzelają! Schowaj głowę… i nie puszczaj kierownicy!'];
    if (S.hp > 0) lena(kind === 'water' ? 'Prawie wylądowaliśmy w Nilu! Środkiem!' : kind === 'shot' ? rs[S.hits % rs.length] : r[S.hits % r.length], 'lena', 'f');
    if (S.hp <= 0) fail();
  }
  // taranowanie ciężarówki
  function ram(t, behind) {
    t.hp--; t.cd = .7; t.slow = 1.4; t.flash = .4; S.rams++; S.shake = .3; crash();
    t.x = clamp(t.x + (t.x >= S.x ? 1 : -1) * (behind ? 5 : 12), center(t.z) - halfW(t.z) + 9, center(t.z) + halfW(t.z) - 9);
    burst((t.x + S.x) / 2, CAR_Y - (t.z - S.z) + 12, ['#c8c0b0', '#ffd070'], 10);
    if (t.hp <= 0) {
      t.stopped = 1; t.side = t.x >= center(t.z) ? 1 : -1; fx('slam');
      burst(t.x, CAR_Y - (t.z - S.z), ['#555', '#888'], 20);
      const left = S.trucks.filter(x => !x.stopped).length;
      if (left) lena('Jedna stoi! Teraz druga — szybko, zanim dojedzie do portu!', 'lena', 'h');
    } else {
      const r = ['Trafiłeś! Jeszcze raz!', 'Zepchnij ich z drogi!', 'Kierowca stracił kapelusz. Jeszcze!', 'Tak trzymaj!'];
      lena(r[S.rams % r.length], 'lena', 'h');
    }
    drawTr();
    if (S.trucks.every(x => x.stopped)) caught();
  }
  function updateTrucks(dt) {
    for (const t of S.trucks) {
      t.flash = Math.max(0, t.flash - dt); t.cd = Math.max(0, t.cd - dt);
      if (t.stopped) {
        const c = center(t.z), h = halfW(t.z);
        t.x += (c + t.side * (h - 2) - t.x) * Math.min(1, dt * 3);
        if (Math.random() < dt * 8) S.parts.push({ x: t.x + (Math.random() - .5) * 8, y: CAR_Y - (t.z - S.z) - 12, vx: (Math.random() - .5) * 10, vy: -25, l: 1.1, c: Math.random() < .5 ? '#555' : '#777' });
        continue;
      }
      t.slow = Math.max(0, t.slow - dt);
      const base = easy ? TRUCK_SPEED * .85 : TRUCK_SPEED;
      const dz0 = t.z - S.z, gas = dz0 > 0 && dz0 < 180 && t.slow <= 0 ? 1.12 : 1; // gdy jesteśmy blisko — dodają gazu
      const tsp = base * gas * (t.slow > 0 ? .5 : 1) * (1 - (TRUCK_HP - t.hp) * .05);
      t.sp = tsp; t.z += tsp * dt;
      const c = center(t.z), h = halfW(t.z), dz = t.z - S.z;
      let tx = c + t.lane * h, lat = 55;
      if (dz > 0 && dz < 110 && Math.abs(S.x - t.x) < 70) tx = t.x + (S.x - t.x) * .7; // próbuje zablokować
      // jedziemy obok — ciężarówka skręca na nas, żeby zepchnąć nas z drogi
      t.shoveCd = Math.max(0, t.shoveCd - dt); t.shove = Math.max(0, t.shove - dt);
      if (!t.shove && !t.shoveCd && Math.abs(dz) < 22 && Math.abs(S.x - t.x) < 30) { t.shove = .55; t.shoveDir = Math.sign(S.x - t.x) || 1; if (!S.said.shove) { S.said.shove = 1; lena('Uwaga, spycha nas! Hamuj albo odbij!', 'lena', 'f'); } }
      if (t.shove) { tx = t.x + t.shoveDir * 40; lat = 120; }
      t.x += clamp(tx - t.x, -lat * dt, lat * dt);
      t.x = clamp(t.x, c - h + 9, c + h - 9);
      // żołnierze strzelają z paki, gdy jedziemy za ciężarówką
      t.gun -= dt * (easy ? .6 : 1);
      if (t.gun <= 0 && dz > 40 && dz < 230 && Math.abs(S.x - t.x) < 90) {
        t.burst = easy ? 2 : 3; t.gun = 2.4 + Math.random() * 1.4;
        if (!S.said.shoot) { S.said.shoot = 1; lena('Strzelają do nas z paki! Kręć kierownicą — nie jedź prosto za nimi!', 'lena', 'f'); }
      }
      if (t.burst > 0 && (t.bt = (t.bt || 0) - dt) <= 0) { t.burst--; t.bt = .17; shoot(t); }
      for (const o of S.obs) if (!o.hit && Math.abs(o.z - t.z) < 18 && Math.abs(o.x - t.x) < 12) o.hit = 1; // ciężarówka miażdży kamienie
      if (t.z >= L - 80) { escaped(); return; }
    }
    // ciężarówki nie wjeżdżają na siebie
    const [a, b] = S.trucks;
    if (!a.stopped && !b.stopped && Math.abs(a.z - b.z) < 34 && Math.abs(a.x - b.x) < 16) { if (a.z < b.z) a.z = b.z - 34; else b.z = a.z - 34; }
  }
  function shoot(t) {
    const vz = t.sp - 430, rel = S.sp - vz, T = Math.max(.15, (t.z - 16 - S.z) / rel);
    const aimX = S.x + S.vx * T * .5 + (Math.random() - .5) * (easy ? 26 : 16);
    S.bullets.push({ x: t.x + (Math.random() - .5) * 8, z: t.z - 16, vx: (aimX - t.x) / T, vz });
    t.mf = .08; gunSnd();
  }
  function gunSnd() { if (!A.ctx) return; const tt = A.ctx.currentTime; A.noise({ t: tt, d: .09, vol: .28, f: 1400, f2: 400, q: .8, a: .002 }); A.boom(tt, 90, .12, .12); }
  function updateBullets(dt) {
    S.bullets = S.bullets.filter(b => {
      b.x += b.vx * dt; b.z += b.vz * dt;
      if (b.z <= S.z + 8 && b.z >= S.z - 12) {
        if (Math.abs(b.x - S.x) < 6 && S.inv <= 0 && S.jump <= 0) { hit('shot'); return false; }
      }
      if (b.z < S.z - 20) { if (Math.random() < .5) S.parts.push({ x: b.x, y: CAR_Y - (b.z - S.z), vx: 0, vy: -30, l: .3, c: '#e8c890' }); return false; }
      return true;
    });
  }
  function collideTrucks() {
    for (const t of S.trucks) {
      if (t.stopped) continue;
      const dz = t.z - S.z, dx = t.x - S.x;
      if (Math.abs(dz) >= 25 || Math.abs(dx) >= 13) continue;
      const behind = dz > 14;
      if (behind) { S.z = t.z - 25; S.sp = Math.min(S.sp, t.sp * .7); }
      else if (dz < -14) { t.z = S.z - 25; t.slow = Math.max(t.slow, .6); }
      else if (t.shove) { // ciężarówka spycha nas na bok
        const d = t.shoveDir; S.x = t.x + d * 14; S.vx = d * 190; S.shake = .35; S.sp *= .85; t.shove = 0; t.shoveCd = 2.6; crash();
        burst((t.x + S.x) / 2, CAR_Y - dz, ['#c8c0b0', '#ffd070'], 8);
        lena(['Zepchnął nas! Trzymaj się drogi!', 'Ten kierowca jeździ jak wielbłąd!', 'Odbij od niego — z tyłu jest bezpieczniej!'][S.rams % 3], 'lena', 'f');
        continue;
      }
      else { S.x = t.x - Math.sign(dx || 1) * 13; S.vx *= -.3; }
      if (t.cd <= 0 && (behind || Math.abs(dz) <= 14)) ram(t, behind);
      if (S.mode !== 'run') return;
    }
  }
  function update(dt) {
    S.t += dt; S.inv = Math.max(0, S.inv - dt); S.shake = Math.max(0, S.shake - dt); S.jump = Math.max(0, S.jump - dt);
    S.parts = S.parts.filter(p => { p.x += p.vx * dt; p.y += p.vy * dt; p.vy += 260 * dt; p.l -= dt; return p.l > 0; });
    if (S.mode === 'count') { S.count -= dt; if (S.count <= 0) { S.mode = 'run'; fx('click'); } return; }
    if (S.mode === 'caught') { S.sp = Math.max(0, S.sp - 180 * dt); S.z += S.sp * dt; S.caughtT += dt; S.trucks.forEach(t => { if (Math.random() < dt * 6) S.parts.push({ x: t.x, y: CAR_Y - (t.z - S.z) - 12, vx: 0, vy: -20, l: 1, c: '#666' }); }); engineTune(S.sp); return; }
    if (S.mode === 'valley') {
      S.sp += (190 - S.sp) * Math.min(1, dt * 2); S.z += S.sp * dt; S.valley += dt;
      S.x += (center(S.z) - S.x) * Math.min(1, dt * 3); engineTune(S.sp);
      if (S.valley > 8 && !S.done) { S.done = 1; const r = { hits: S.hits, rams: S.rams }; stop(); onWin && onWin(r); }
      return;
    }
    if (S.mode !== 'run') return;
    const c = center(S.z), h = halfW(S.z), ty = type(S.z), off = Math.abs(S.x - c) > h - 5;
    // prędkość
    let top = (easy ? 215 : 255) + (keys.u ? 60 : 0);
    if (keys.d) top = 90;
    if (off && (ty === 'desert' || ty === 'fields' || ty === 'city')) top = Math.min(top, 130);
    S.sp += Math.sign(top - S.sp) * Math.min(Math.abs(top - S.sp), (S.sp < top ? 110 : 230) * dt);
    S.z = Math.min(L - 60, S.z + S.sp * dt);
    // skręt
    const want = ((keys.r ? 1 : 0) - (keys.l ? 1 : 0)) * (80 + S.sp * .42);
    S.vx += (want - S.vx) * Math.min(1, dt * 10);
    S.x = clamp(S.x + S.vx * dt, 8, VW - 8);
    // teren poza drogą
    if (off) {
      if (ty === 'canyon') { hit('wall'); S.x = c + Math.sign(S.x - c) * (h - 9); S.vx *= -.3; }
      else if (ty === 'bridge') hit('water');
      else if (Math.random() < dt * 30) S.parts.push({ x: S.x + (Math.random() - .5) * 10, y: CAR_Y + 10, vx: (Math.random() - .5) * 30, vy: -10, l: .5, c: '#e8c890' });
    }
    if (S.mode !== 'run') return;
    // przeszkody
    for (const o of S.obs) {
      if (o.hit || Math.abs(o.z - S.z) > 14) continue;
      const [w, hh] = OB[o.k];
      if (Math.abs(o.z - S.z) < 9 + hh / 2 && Math.abs(o.x - S.x) < 5 + w / 2 && S.jump <= 0) hit(o.k, o);
      if (S.mode !== 'run') return;
    }
    // ciężarówki
    updateTrucks(dt); if (S.mode !== 'run') return;
    updateBullets(dt); if (S.mode !== 'run') return;
    collideTrucks(); if (S.mode !== 'run') return;
    const lead = Math.min(...S.trucks.filter(t => !t.stopped).map(t => t.z - S.z));
    if (!S.near && lead < 140) { S.near = 1; lena('Są tuż przed nami! Wjedź im w tył — albo spychaj z boku!', 'lena', 'f'); }
    // nowy odcinek = punkt kontrolny
    const si = secIdx(S.z);
    if (si !== S.sec) { S.sec = si; S.cp = SEC[si].z; $r('rSec').textContent = SEC[si].n; if (!S.said[SEC[si].n]) { S.said[SEC[si].n] = 1; lena(SEC[si].say); } fx('pick'); }
    engineTune(S.sp, off);
    $r('rSpd').textContent = Math.round(S.sp * .36);
    $r('rMe').style.left = (100 * Math.min(1, S.z / L)) + '%';
    S.trucks.forEach((t, i) => { const m = $r('rT' + i); m.style.left = (100 * Math.min(1, t.z / L)) + '%'; m.className = t.stopped ? 'done' : ''; });
  }

  /* ---------- konwój zatrzymany: odzyskanie szkatuły ---------- */
  function caught() {
    S.mode = 'caught'; A.setMood('adventure'); fx('solve'); S.bullets = [];
    lena('Obie stoją! Mamy ich, Adamie!', 'lena', 'h');
    // po chwili: scena przy rozbitym konwoju (przygodówka) — onWin w data.js
    setTimeout(() => { if (!S || S.mode !== 'caught') return; const r = { hits: S.hits, rams: S.rams }; stop(); onWin && onWin(r); }, 2600);
  }
  function valley() {
    S.mode = 'valley'; S.valley = 0; S.trucks = []; S.obs = []; S.z = 0; S.x = center(0); S.sp = 120;
    engineOn(); $r('rSec').textContent = 'Dolina Królów';
    lena('Słońce zachodzi nad Doliną Królów… Nie ma piękniejszego widoku, prawda?', 'lena', 'h');
  }

  /* ---------- rysowanie (płótno 1280×720, logika w jednostkach 384×216) ---------- */
  // płótno w rozdzielczości ekranu (Retina / pełny ekran) — inaczej przeglądarka rozciąga 1280×720 i obraz się rozmywa
  let K = 1280 / VW;
  function fitCanvas() {
    const cv = g.canvas, cw = cv.clientWidth || 1280, dpr = window.devicePixelRatio || 1;
    const w = Math.max(640, Math.min(3840, Math.round(cw * dpr))), h = Math.round(w * VH / VW);
    if (cv.width !== w || cv.height !== h) { cv.width = w; cv.height = h; g.imageSmoothingEnabled = true; }
    K = w / VW;
  }
  const PAL = {
    desert: { off: ['#dcab69', '#d3a05e'], dot: '#b98448', hi: '#f0c888', road: '#b0906a', edge: '#7a5a3a', rut: '#987a56' },
    canyon: { off: ['#8e4c2c', '#844628'], dot: '#5a2a18', hi: '#c27a48', road: '#b8916a', edge: '#5a3018', rut: '#9e7a56' },
    bridge: { off: ['#2c6e8e', '#2a6886'], dot: '#7ab8d8', hi: '#a8d8ec', road: '#8e6c44', edge: '#3a2a1a', rut: '#6e5230' },
    fields: { off: ['#5e8c3a', '#68963f'], dot: '#3e6a26', hi: '#8ab85a', road: '#bfa070', edge: '#8a7048', rut: '#a68a5c' },
    city: { off: ['#e6d8b8', '#ded0ae'], dot: '#b8a888', hi: '#fff4dc', road: '#8f877c', edge: '#5a544c', rut: '#7c746a' },
    port: { off: ['#2a6a9a', '#286392'], dot: '#7ab8e0', hi: '#a8d8f0', road: '#7a5a3a', edge: '#4a3420', rut: '#6a4c30' },
    valley: { off: ['#cc7c3c', '#c27236'], dot: '#8a4420', hi: '#f0a868', road: '#dcac6c', edge: '#8a5a30', rut: '#c4945c' }
  };
  const R = (x, y, w, h, c) => { g.fillStyle = c; g.fillRect(x, y, w, h); };
  const EL = (x, y, rx, ry, c, rot = 0) => { g.fillStyle = c; g.beginPath(); g.ellipse(x, y, Math.max(.01, rx), Math.max(.01, ry), rot, 0, 7); g.fill(); };
  const RR = (x, y, w, h, r, c) => { g.fillStyle = c; g.beginPath(); g.roundRect ? g.roundRect(x, y, w, h, r) : g.rect(x, y, w, h); g.fill(); };
  const quad = (a, b, c) => { g.fillStyle = c; g.beginPath(); g.moveTo(a[0], a[1]); g.lineTo(a[2], a[1]); g.lineTo(b[2], b[1]); g.lineTo(b[0], b[1]); g.closePath(); g.fill(); };
  function draw() {
    fitCanvas();
    const sx = S.shake > 0 ? (Math.random() - .5) * 5 : 0, sy = S.shake > 0 ? (Math.random() - .5) * 4 : 0;
    g.setTransform(K, 0, 0, K, sx * K, sy * K);
    const V = S.mode === 'valley', rows = [];
    for (let y = -6; y <= VH + 6; y += 2) { const z = S.z + (CAR_Y - y); rows.push({ y, z, c: center(z), h: halfW(z), ty: V ? 'valley' : type(z) }); }
    // teren
    for (const r of rows) {
      const { y, z, c, h, ty } = r, p = PAL[ty];
      if (!V && z > L + 60) { R(0, y, VW, 2.1, '#2a6a9a'); if (hash(Math.floor(z / 3)) < .3) R(hash(z | 0) * VW, y, 6 + hash(z + 1) * 8, .6, '#8ac4e8'); continue; }
      const band = sm(.5 + .5 * Math.sin(z / 40));
      R(0, y, VW, 2.1, band > .5 ? p.off[0] : p.off[1]);
      const hz = Math.floor(z / 2);
      for (let k = 0; k < 3; k++) if (hash(hz + k * .17) < .4) { const x = hash(hz + k * .31 + .5) * VW; if (Math.abs(x - c) > h + 2) EL(x, y + 1, .7 + hash(hz + k) * 1.2, .5, hash(hz + k * .7) < .5 ? p.dot : p.hi); }
      if (ty === 'desert' && Math.floor(z) % 90 < 2) { g.strokeStyle = p.hi; g.globalAlpha = .35; g.lineWidth = .6; g.beginPath(); g.moveTo(0, y); g.quadraticCurveTo(VW / 2, y - 3, VW, y); g.stroke(); g.globalAlpha = 1; } // zmarszczki wydm
      if (ty === 'fields') for (let x = (Math.floor(z / 90) & 1) * 6; x < VW; x += 12) if (Math.abs(x - c) > h + 4) R(x, y, 1.4, 2.1, '#4e7a30');
      if ((ty === 'canyon' || ty === 'valley') && hash(hz + .3) < .5) { EL(c - h - 8 - hash(hz + .7) * 34, y + 1, 4 + hash(hz) * 4, 1.2, ty === 'valley' ? '#e8a060' : '#b0663a'); EL(c + h + 8 + hash(hz + .9) * 34, y + 1, 4 + hash(hz + 2) * 4, 1.2, ty === 'valley' ? '#7a3a1a' : '#5a2a18'); }
      if (ty === 'valley' && Math.floor(z) % 300 < 24) { RR(c - h - 64, y, 18, 2.2, .6, '#2a120a'); RR(c + h + 46, y, 14, 2.2, .6, '#2a120a'); }
      if (ty === 'city') { const blk = Math.floor(z / 70), m = Math.floor(z) % 70; if (m > 8) { R(c - h - 72, y, 58, 2.1, hash(blk) < .5 ? '#f2e8d4' : '#ebcca4'); R(c + h + 14, y, 58, 2.1, hash(blk + 3) < .5 ? '#f2e8d4' : '#dcbc94'); if (m < 12) { R(c - h - 72, y, 58, 1, '#00000022'); R(c + h + 14, y, 58, 1, '#00000022'); } } }
    }
    // droga — gładkie wielokąty między kolejnymi wierszami
    for (let i = 0; i < rows.length - 1; i++) {
      const a = rows[i], b = rows[i + 1]; if (!V && a.z > L + 60) continue;
      const p = PAL[a.ty];
      quad([a.c - a.h, a.y, a.c + a.h], [b.c - b.h, b.y, b.c + b.h], p.road);
      if (a.ty === 'bridge' || a.ty === 'port') {
        if (Math.floor(a.z / 5) % 2 === 0) quad([a.c - a.h, a.y, a.c + a.h], [a.c - a.h, a.y + .5, a.c + a.h], p.rut); // deski
        if (Math.floor(a.z) % 40 < 3) { EL(a.c - a.h - 1.5, a.y, 2, 1.4, '#2a1a0a'); EL(a.c + a.h + 1.5, a.y, 2, 1.4, '#2a1a0a'); } // pale
      } else if (Math.floor(a.z / 14) % 3 !== 0) {
        for (const s of [-.45, .45]) quad([a.c + a.h * s - 1.2, a.y, a.c + a.h * s + 1.2], [b.c + b.h * s - 1.2, b.y, b.c + b.h * s + 1.2], p.rut); // koleiny
      }
      if (a.ty === 'city' && Math.floor(a.z / 18) & 1) quad([a.c - .6, a.y, a.c + .6], [b.c - .6, b.y, b.c + .6], '#d0c8b0');
    }
    // krawędzie drogi
    g.lineWidth = 2; g.lineJoin = 'round';
    for (const side of [-1, 1]) {
      g.beginPath(); let started = false, lastTy = null;
      for (const r of rows) {
        if (!V && r.z > L + 60) continue;
        if (r.ty !== lastTy && started) { g.stroke(); g.beginPath(); started = false; }
        g.strokeStyle = PAL[r.ty].edge; lastTy = r.ty;
        const x = r.c + side * r.h; started ? g.lineTo(x, r.y) : (g.moveTo(x, r.y), started = true);
      }
      g.stroke();
    }
    if (!V) {
      // palmy
      for (let zz = Math.floor((S.z - 60) / 130) * 130; zz < S.z + CAR_Y + 40; zz += 130) {
        const ty = type(zz); if (!(ty === 'fields' || ty === 'city' || (ty === 'desert' && hash(zz) < .25))) continue;
        const y = CAR_Y - (zz - S.z), side = hash(zz + 1) < .5 ? -1 : 1, x = center(zz) + side * (halfW(zz) + 16 + hash(zz + 2) * 26);
        palm(x, y, hash(zz + 5) * 6);
      }
      // port: nabrzeże i statek
      const py = CAR_Y - (L + 60 - S.z);
      if (py > -120) { R(0, py, VW, 8, '#6a4a2a'); for (let x = 0; x < VW; x += 12) R(x, py, .6, 8, '#4a3018'); R(0, py + 8, VW, 1.5, '#2a1808'); ship(VW / 2 + 70, py - 46); }
      // przeszkody
      for (const o of S.obs) {
        const y = CAR_Y - (o.z - S.z); if (y < -16 || y > VH + 16) continue;
        if (o.k === 'rock') {
          if (o.hit) { EL(o.x - 6, y, 2, 1.5, '#7a6a58'); EL(o.x + 4, y + 2, 1.6, 1.2, '#8a7a66'); continue; }
          EL(o.x + 1.5, y + 3.5, 7, 2.5, '#00000040'); EL(o.x, y, 6.5, 4.6, '#6e5e4c'); EL(o.x - .8, y - 1, 5, 3.4, '#8a7a66'); EL(o.x - 2, y - 2, 2, 1.2, '#b8a890');
        } else if (o.k === 'hole') {
          EL(o.x, y, 7.5, 4, '#7a5a36'); EL(o.x, y + .4, 6.2, 3.1, '#3a2410'); EL(o.x + .6, y + 1, 4.4, 2, '#1e1208');
        } else if (!o.hit) {
          EL(o.x + 1, y + 5.5, 6, 1.8, '#00000040'); RR(o.x - 5, y - 5, 10, 10, 1, '#8a5a2a'); R(o.x - 5, y - 5, 10, 1.6, '#b07a40'); R(o.x - .5, y - 5, 1, 10, '#5a3a18'); R(o.x - 5, y - .5, 10, 1, '#5a3a18');
        }
      }
      // ciężarówki Strassa
      for (const t of S.trucks) {
        const y = CAR_Y - (t.z - S.z);
        if (y > -30 && y < VH + 30) truck(t.x, y, t);
        else if (y <= -30 && !t.stopped) { g.fillStyle = '#ffe08a'; g.beginPath(); g.moveTo(t.x, 3); g.lineTo(t.x - 5, 10); g.lineTo(t.x + 5, 10); g.closePath(); g.fill(); }
      }
    }
    if (!V) for (const b of S.bullets) { const y = CAR_Y - (b.z - S.z); g.strokeStyle = '#ffe9a0'; g.lineWidth = 1.1; g.beginPath(); g.moveTo(b.x, y); g.lineTo(b.x - b.vx * .012, y - 5); g.stroke(); EL(b.x, y, 1, 1, '#fff6d0'); }
    for (const p of S.parts) { g.globalAlpha = Math.min(1, p.l * 2); EL(p.x, p.y, 1.2, 1.2, p.c); } g.globalAlpha = 1;
    if (!(S.inv > 0 && Math.floor(S.inv * 12) % 2)) car(S.x, CAR_Y, S.vx, S.jump > 0 ? 1 + Math.sin((.45 - S.jump) / .45 * Math.PI) * .25 : 1);
    // winieta i ciepłe światło
    g.setTransform(K, 0, 0, K, 0, 0);
    const vg = g.createRadialGradient(VW / 2, VH * .6, VH * .3, VW / 2, VH * .6, VW * .7); vg.addColorStop(0, 'rgba(0,0,0,0)'); vg.addColorStop(1, 'rgba(30,10,0,.35)'); g.fillStyle = vg; g.fillRect(0, 0, VW, VH);
    if (V) {
      g.fillStyle = `rgba(255,110,50,${.14 + .04 * Math.sin(S.valley)})`; g.fillRect(0, 0, VW, VH);
      g.globalAlpha = Math.min(1, S.valley / 1.5); RR(VW / 2 - 112, 80, 224, 50, 4, 'rgba(20,8,0,.7)');
      g.fillStyle = '#ffe08a'; g.textAlign = 'center'; g.font = '700 20px Cinzel, Georgia, serif'; g.fillText('DOLINA KRÓLÓW', VW / 2, 106);
      g.font = '600 9px "Alegreya Sans", sans-serif'; g.fillText('Śladem szkatuły Neferkaresa', VW / 2, 121); g.globalAlpha = 1;
    }
    if (S.mode === 'count') { RR(VW / 2 - 28, 70, 56, 40, 4, 'rgba(20,8,0,.7)'); g.fillStyle = '#ffe08a'; g.font = '700 28px Cinzel, Georgia, serif'; g.textAlign = 'center'; g.fillText(S.count > 0.05 ? Math.ceil(S.count) : 'START', VW / 2, 100); }
  }
  function wheel(x, y, w, h) { RR(x, y, w, h, 1, '#141010'); R(x + .4, y + h * .2, w - .8, .5, '#3a3430'); R(x + .4, y + h * .6, w - .8, .5, '#3a3430'); }
  function car(x, y, vx, sc) {
    g.save(); g.translate(x, y); g.rotate(clamp(vx / 500, -.25, .25)); g.scale(sc, sc);
    EL(1.5, 3, 9, 15, 'rgba(0,0,0,.28)');
    wheel(-8.5, -11, 3.6, 6.5); wheel(4.9, -11, 3.6, 6.5); wheel(-8.5, 5, 3.6, 7); wheel(4.9, 5, 3.6, 7);
    const bd = g.createLinearGradient(-6, 0, 6, 0); bd.addColorStop(0, '#46582c'); bd.addColorStop(.5, '#6e8448'); bd.addColorStop(1, '#3e4e26');
    RR(-6.5, -13.5, 13, 27, 3, bd);
    RR(-5.5, -13, 11, 6, 2, '#5e7440'); R(-.3, -13, .6, 6, '#3e4e26'); // maska
    EL(-4, -13.6, 1.4, .9, '#fff2b8'); EL(4, -13.6, 1.4, .9, '#fff2b8'); // reflektory
    RR(-5.5, -7, 11, 1.8, .8, '#a8d0e0'); R(-5.5, -6.9, 11, .4, '#e0f4ff'); // szyba
    RR(-5.2, -4.5, 4.4, 7.5, 1.2, '#7a4422'); RR(.8, -4.5, 4.4, 7.5, 1.2, '#7a4422'); // siedzenia
    EL(-3, -1.5, 2.6, 2.6, '#6e4c2a'); EL(-3, -1.5, 1.7, 1.7, '#8a6438'); R(-4.6, -1.7, 3.2, .4, '#3a2414'); // kapelusz Adama
    EL(3, -1.5, 2.2, 2.2, '#a8421e'); EL(3, .4, 1.1, 1.1, '#c45a2a'); EL(2.4, -2.2, .7, .5, '#e07a48'); // Dominika (kok)
    RR(-4.8, 5, 9.6, 6, 1, '#4a5a30'); R(-4.8, 7.6, 9.6, .5, '#2e3a1c'); // bagażnik
    EL(0, 14, 3.4, 1.6, '#1a1612'); EL(0, 14, 1.6, .7, '#6a5a44'); // koło zapasowe
    g.restore();
  }
  function truck(x, y, t) {
    g.save(); g.translate(x, y); if (t.stopped) g.rotate(t.side * .5);
    EL(2, 3, 10, 18, 'rgba(0,0,0,.3)');
    wheel(-8.6, -11, 2.8, 6); wheel(5.8, -11, 2.8, 6); wheel(-8.6, 6, 2.8, 6); wheel(5.8, 6, 2.8, 6); wheel(-8.6, 12, 2.8, 5); wheel(5.8, 12, 2.8, 5);
    const fl = t.flash > 0 && Math.floor(t.flash * 20) % 2;
    RR(-7, -15, 14, 10, 2.5, fl ? '#e0d8c8' : '#3c3632'); // kabina
    RR(-6, -14.5, 12, 3, 1, '#2a2624'); RR(-5.2, -10.5, 10.4, 2.4, .8, '#86a0aa'); // maska, szyba
    const cv = g.createLinearGradient(-7, 0, 7, 0); cv.addColorStop(0, '#5e5e44'); cv.addColorStop(.5, '#7e7e5c'); cv.addColorStop(1, '#56563e');
    RR(-7.5, -4.5, 15, 21, 2, fl ? '#e8e0d0' : cv); // plandeka
    for (let k = -2; k < 16; k += 4) R(-7.5, k, 15, .5, '#4a4a34');
    EL(-5.5, 16.6, 1, .6, '#e04030'); EL(5.5, 16.6, 1, .6, '#e04030'); // światła
    if (t.mf > 0) { t.mf -= .016; EL(-2, 18.5, 3, 2.4, '#ffd060'); EL(-2, 18.5, 1.6, 1.3, '#fff8e0'); }
    if (!t.stopped) { EL(-3, 15.6, 1.4, 1.4, '#5a5f50'); EL(3, 15.6, 1.4, 1.4, '#5a5f50'); } // żołnierze na pace
    if (t.hp < TRUCK_HP) { EL(-3, 4, 2, 1.2, '#3a3428'); if (t.hp < TRUCK_HP - 1) EL(3, 10, 2.4, 1.4, '#3a3428'); }
    g.restore();
  }
  function palm(x, y, rot) {
    EL(x + 4, y + 5, 8, 3, 'rgba(0,0,0,.22)');
    g.save(); g.translate(x, y); g.rotate(rot);
    for (let i = 0; i < 7; i++) { const a = i / 7 * Math.PI * 2; g.save(); g.rotate(a); EL(5, 0, 5.5, 1.6, i & 1 ? '#3e7a2a' : '#4e8c34'); R(1, -.2, 8, .4, '#2e5a1e'); g.restore(); }
    EL(0, 0, 2, 2, '#6a4a2a'); EL(-.5, -.5, .9, .9, '#8a6a3a');
    g.restore();
  }
  function ship(x, y) {
    EL(x + 3, y + 6, 26, 44, 'rgba(0,0,0,.25)');
    g.fillStyle = '#2a2420'; g.beginPath(); g.moveTo(x, y - 42); g.quadraticCurveTo(x + 24, y - 20, x + 22, y + 40); g.lineTo(x - 22, y + 40); g.quadraticCurveTo(x - 24, y - 20, x, y - 42); g.fill();
    g.fillStyle = '#e0d8c8'; g.beginPath(); g.moveTo(x, y - 34); g.quadraticCurveTo(x + 18, y - 16, x + 17, y + 34); g.lineTo(x - 17, y + 34); g.quadraticCurveTo(x - 18, y - 16, x, y - 34); g.fill();
    RR(x - 10, y - 12, 20, 18, 2, '#c8bca8'); RR(x - 5, y - 8, 10, 10, 5, '#b84a2a'); EL(x, y - 3, 3, 3, '#2a2420'); RR(x - 6, y + 16, 12, 10, 1, '#8a6a4a');
  }

  function stop() {
    cancelAnimationFrame(raf); engineOff(); S = null; keys = {};
    if ($r('race')) { $r('race').hidden = true; $r('rMenu').hidden = true; $r('rLena').hidden = true; }
    $('panel').classList.remove('racing');
  }
  return { start, stop, get active() { return !!S; }, _state: () => S, _tick: dt => { if (S) update(dt); if (S) draw(); },
    // narzędzia deweloperskie
    sections: SEC.map(s => s.n),
    // sam przejazd do Doliny Królów (po scenie przy rozbitym konwoju)
    drive(cb) { build(); onWin = cb; $r('race').hidden = false; $('panel').classList.add('racing'); $r('rMenu').hidden = true; S = null; reset(0, true); A.init(); A.setMood('adventure'); valley(); loopStart(); },
    jump(i) {
      if (!S) return; const z = i < 0 ? L - 700 : SEC[i].z + (i ? 450 : 20);
      S.z = z; S.cp = i < 0 ? SEC[SEC.length - 1].z : SEC[i].z; S.x = center(z); S.vx = 0;
      S.trucks.forEach((t, k) => { if (!t.stopped) { t.z = Math.max(t.z, z + 500 + k * 70); t.x = center(t.z); } });
      if (S.mode === 'menu') go();
    },
    catchUp() { if (S) S.trucks.forEach((t, k) => { if (!t.stopped) { t.z = S.z + 90 + k * 70; t.x = center(t.z); } }); },
    stopTrucks() { if (S && S.mode === 'run') S.trucks.forEach(t => { if (!t.stopped) { t.hp = 1; t.cd = 0; ram(t, true); } }); },
    heal() { if (S) { S.hp = S.max; drawHp(); } },
    get god() { return god; }, set god(v) { god = !!v; } };
})();
