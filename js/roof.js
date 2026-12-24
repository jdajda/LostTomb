/* =====================================================================
   DACH MAGAZYNU NR 7 — dwa etapy Części 0 (plan: PLAN_SWIETLIK.md).
   SKY  — etap A (podsłuch przy świetliku, pasek hałasu) i etap B (zdjęcie
          w odpowiednim momencie, błysk trzeba zasłonić kapeluszem).
   ROOF — etap C: ucieczka po trzech dachach i skok na barkę z węglem.
   Oba moduły: start(cb[, opts]), stop(), _state(), _tick(dt).
   ===================================================================== */
const SKY = (() => {
  const CW = 1280, CH = 720, PX0 = 190, PY0 = 110, PW = 300, PH = 250;
  const LOOSE = [1, 4];
  const paneXY = i => [PX0 + (i % 3) * PW, PY0 + Math.floor(i / 3) * PH];
  const paneC = i => [PX0 + (i % 3) * PW + PW / 2, PY0 + Math.floor(i / 3) * PH + PH / 2];
  const near = (a, b) => Math.abs((a % 3) - (b % 3)) + Math.abs(Math.floor(a / 3) - Math.floor(b / 3)) === 1;
  // rozmowy pod świetlikiem: kto mówi i pod którą szybką stoi
  const TOPICS = [
    { id: 'ship', who: 'otto', pane: 0, key: 1, label: 'statek', lines: ['„Hanseatic Star” odpływa o wpół do szóstej, Herr von Strass.', 'Skrzynie płyną do Aleksandrii. Kapitan nie zadaje pytań.'] },
    { id: 'berlin', who: 'kurt', pane: 2, key: 0, lines: ['Berlin dzwonił dwa razy.', 'Przyjaciele w mundurach nie lubią czekać.'] },
    { id: 'text', who: 'strass', pane: 4, key: 1, label: 'tekst papirusów', lines: ['Droga prowadzi do domu Neferkaresa. Gwiazdy wskażą komnatę.', 'A słowo… słowo zbudzi Skarabeusza Ra.'] },
    { id: 'tea', who: 'otto', pane: 3, key: 0, lines: ['Kurt, ta kawa jest zimna.', 'To nie kawa. To angielska herbata. Wszystko tu jest zimne.'] },
    { id: 'time', who: 'strass', pane: 1, key: 1, label: 'plan podróży', lines: ['Za trzy tygodnie będziemy w Aleksandrii, potem pociągiem do Luksoru.', 'Rawicz nie ma ani jednej karty. Niech szuka w Kairze.'] },
    { id: 'truck', who: 'strass', pane: 5, key: 1, label: '???', lines: ['W Egipcie pojedziemy trzema ciężarówkami.', 'Trzecia zawsze bez świateł, sto metrów za konwojem.'] }
  ];
  const KEYS = TOPICS.filter(t => t.key).map(t => t.id);
  const TABLE = [440, 300, 400, 150], PAP = [470, 330, 340, 90];
  let S = null, cv, g, raf = 0, onWin = null, last = 0, easy = false;
  const $s = id => document.getElementById(id);

  function build() {
    if ($s('sky')) return;
    $('scene').insertAdjacentHTML('beforeend', `<div id="sky" class="mgame" hidden>
      <canvas id="skc" width="${CW}" height="${CH}"></canvas>
      <div class="rhud"><div><div class="rlab" id="skLab">Hałas</div><div class="skbar"><i id="skNoise"></i></div></div><div class="stip" id="skTip"></div><div class="rspd"><small id="skHeard"></small></div></div>
      <div class="skbtns" id="skBtns"></div>
      <div class="rlena" id="skLena" hidden><svg viewBox="0 0 100 100" id="skPort"></svg><span id="skSay"></span></div>
      <div class="skcap" id="skCap" hidden></div>
      <div class="overlay" id="skMenu" hidden><div class="card" id="skCard"></div></div>
    </div>`);
    cv = $s('skc'); g = cv.getContext('2d');
    cv.onpointerdown = e => {
      if (!S || S.mode !== 'run') return;
      const r = cv.getBoundingClientRect(), x = (e.clientX - r.left) / r.width * CW, y = (e.clientY - r.top) / r.height * CH;
      if (S.stage === 'ear') { const c = Math.floor((x - PX0) / PW), rw = Math.floor((y - PY0) / PH); if (c >= 0 && c < 3 && rw >= 0 && rw < 2) moveTo(rw * 3 + c); }
      else shoot();
    };
  }
  addEventListener('keydown', e => {
    if (!S || S.mode !== 'run') return;
    if (S.stage === 'ear') {
      const c = S.p % 3, r = Math.floor(S.p / 3), m = { ArrowLeft: [-1, 0], KeyA: [-1, 0], ArrowRight: [1, 0], KeyD: [1, 0], ArrowUp: [0, -1], KeyW: [0, -1], ArrowDown: [0, 1], KeyS: [0, 1] }[e.code];
      if (m) { e.preventDefault(); const nc = c + m[0], nr = r + m[1]; if (nc >= 0 && nc < 3 && nr >= 0 && nr < 2) moveTo(nr * 3 + nc); }
    } else {
      if (e.code === 'KeyH') { e.preventDefault(); toggleHat(); }
      if (e.code === 'Space' || e.code === 'Enter') { e.preventDefault(); shoot(); }
    }
  });

  function start(cb) {
    build(); onWin = cb; easy = false;
    $s('sky').hidden = false; $('panel').classList.add('racing'); $('hero').style.display = 'none'; $('roomTitle').style.opacity = 0;
    $('sentence').textContent = 'Świetlik magazynu nr 7';
    $('dtext').textContent = 'Klikaj szybki świetlika (albo strzałki), żeby przesunąć się nad mówiącego. Każdy ruch to hałas — pęknięte szybki hałasują podwójnie. Gdy ktoś podnosi głowę, NIE RUSZAJ SIĘ.';
    A.setMood('secrets'); A.setAmb('rain');
    reset();
    menu(`<h2>Na dachu</h2>
      <p>Pod brudnymi szybkami świetlika: stół, lampa, trzy papirusy i trzech ludzi. <b>Strass</b> w białym garniturze, dwóch jego ludzi chodzi po sali.</p>
      <p><b>Podsłuchaj ich.</b> Przesuń się nad szybkę, pod którą ktoś mówi (klik albo strzałki), i zostań tam, aż skończy. Liczą się <b>cztery ważne rozmowy</b> — trzy wystarczą, ale…</p>
      <p>Każdy ruch to <b>hałas</b>. Szybki z pęknięciem trzeszczą podwójnie. Gdy pasek się zapełni, ktoś na dole podniesie głowę — wtedy <b>nie ruszaj się</b>.</p>
      <div class="row"><button class="main" id="skGo">Kładę się na dachu</button></div>`);
    $s('skGo').onclick = go;
    cancelAnimationFrame(raf); last = performance.now(); raf = requestAnimationFrame(loop);
  }
  function reset() {
    S = { mode: 'menu', stage: 'ear', t: 0, p: 0, mv: null, noise: 0, look: 0, lookWho: null, heard: {}, listen: 0, ti: 0, ph: 'walk', pt: 0, said: {}, caught: 0,
      men: { strass: { x: 560, y: 380, tx: 560, ty: 380, c: '#e8e4da', hat: '#d8d2c2', band: '#1a1a1a' }, otto: { x: 820, y: 300, tx: 820, ty: 300, c: '#3a3c42', hat: '#24242a' }, kurt: { x: 760, y: 470, tx: 760, ty: 470, c: '#4a4438', hat: '#2a2620' } },
      // etap B
      uv: 0, uvT: 2, hat: 0, upT: 4, up: 0, warn: 0, tries: 0, flash: 0, result: null, idleT: 0 };
    ui();
  }
  function menu(html) { $s('skCard').innerHTML = html; $s('skMenu').hidden = false; const b = $s('skCard').querySelector('button.main'); if (b) b.focus(); }
  function go() { $s('skMenu').hidden = true; A.init(); S.mode = 'run'; if (!S.said.go) { S.said.go = 1; lena('(szeptem) Kładź się płasko. I nie depcz po pękniętych szybkach.', 'n'); } ui(); }
  function lena(text, ex = 'n') {
    $s('skPort').innerHTML = PORTRAIT.lena(ex); $s('skSay').innerHTML = `<b>Dominika:</b> ${text}`;
    const b = $s('skLena'); b.hidden = false; b.onclick = () => { clearTimeout(b._t); b.hidden = true; }; clearTimeout(b._t); b._t = setTimeout(() => b.hidden = true, Math.max(3000, text.length * 60));
  }
  const heardKeys = () => KEYS.filter(k => S.heard[k]).length;
  function ui() {
    if (!S) return;
    $s('skNoise').style.width = (S.stage === 'ear' ? S.noise : 0) + '%';
    $s('skLab').textContent = S.stage === 'ear' ? 'Hałas' : 'Aparat Dominiki';
    $s('skHeard').innerHTML = S.stage === 'ear' ? 'Usłyszane: ' + TOPICS.filter(t => t.key).map(t => S.heard[t.id] ? '✔ ' + (t.id === 'truck' ? 'ciężarówki' : t.label) : '✗').join(' · ') : (S.hat ? 'kapelusz: zasłania błysk' : 'kapelusz: NIE zasłania błysku');
    $s('skTip').textContent = S.stage === 'ear' ? (S.look > 0 ? 'NIE RUSZAJ SIĘ!' : 'Przesuń się nad mówiącego i słuchaj do końca.') : 'Zrób zdjęcie, gdy wszystkie trzy lampki są zielone.';
    const btn = $s('skBtns');
    if (S.mode !== 'run') { btn.innerHTML = ''; return; }
    if (S.stage === 'ear') btn.innerHTML = heardKeys() >= 3 ? '<button id="skNext">Dość — robimy zdjęcie</button>' : '';
    else btn.innerHTML = `<button id="skHat">${S.hat ? 'Zdejmij kapelusz z aparatu' : 'Zasłoń błysk kapeluszem (H)'}</button><button id="skShot" class="main">Zdjęcie! (spacja)</button>`;
    if ($s('skNext')) $s('skNext').onclick = toPhoto;
    if ($s('skHat')) $s('skHat').onclick = toggleHat;
    if ($s('skShot')) $s('skShot').onclick = shoot;
  }

  /* ---------- etap A: podsłuch ---------- */
  function moveTo(i) {
    if (i === S.p || S.mv) return;
    if (S.look > 0) return caught();
    const loud = LOOSE.includes(i) ? 30 : 13;
    S.mv = { from: S.p, to: i, t: 0 }; S.p = i; S.noise = Math.min(100, S.noise + loud * (easy ? .7 : 1));
    if (LOOSE.includes(i)) { fx('knock'); if (!S.said.loose) { S.said.loose = 1; lena('Ta szybka jest pęknięta! Trzeszczy pod tobą!', 'f'); } }
    else fx('stepStone');
    S.listen = 0; ui();
  }
  function caught() {
    S.mode = 'fail'; S.caught++; mistakes++; stats(); A.sfx('bad');
    menu(`<h2>„Da oben! Wer ist da?”</h2><div class="rline"><svg viewBox="0 0 100 100">${PORTRAIT.lena('f')}</svg><p><b>Dominika:</b> Zauważył cień! Odczołgaj się… Poczekajmy, aż się uspokoją, i spróbujmy jeszcze raz.</p></div>
      <p>Trzeba podsłuchać od początku.</p><div class="row"><button class="main" id="skRe">Jeszcze raz</button>${!easy ? '<button id="skEasy">Łatwiej (mniej hałasu)</button>' : ''}</div>`);
    $s('skRe').onclick = () => { reset(); go(); };
    if ($s('skEasy')) $s('skEasy').onclick = () => { easy = true; reset(); go(); };
  }
  function toPhoto() {
    S.stage = 'photo'; S.mode = 'menu'; cap(null); S.uv = 0; S.uvT = 2.5; S.upT = 5; S.up = 0; S.warn = 0;
    const all = heardKeys() === KEYS.length;
    menu(`<h2>Zdjęcie</h2>${all ? '<p><b>Wszystko słyszeliście</b> — nawet o trzeciej ciężarówce bez świateł. To się jeszcze przyda.</p>' : ''}
      <p>Strass co chwilę włącza <b>lampę ultrafioletową</b> — wtedy na papirusach zapalają się złote linie. Dominika ma jeden film i niewiele czasu.</p>
      <p>Zrób zdjęcie, gdy: <b>UV świeci</b>, <b>nikt nie zasłania stołu</b> i <b>Strass nie patrzy w górę</b> (gdy chce spojrzeć, nad jego głową zapala się „!”).</p>
      <p>Najpierw <b>zasłoń błysk kapeluszem</b> (przycisk albo H) — inaczej błysk zobaczą wszyscy.</p>
      <div class="row"><button class="main" id="skGo2">Dominika, aparat</button></div>`);
    $s('skGo2').onclick = () => { $s('skMenu').hidden = true; S.mode = 'run'; ui(); lena('(szeptem) Celuję. Powiedz kiedy.', 'n'); };
    ui();
  }
  function updEar(dt) {
    if (S.mv) { S.mv.t += dt / .7; if (S.mv.t >= 1) S.mv = null; }
    else S.noise = Math.max(0, S.noise - dt * (easy ? 8 : 5.5));
    if (S.look > 0) { S.look -= dt; if (S.look <= 0) { S.noise = 35; ui(); } }
    else if (S.noise >= 70 && !S.mv) { S.look = 3; S.lookWho = TOPICS[S.ti].who; A.sfx('bad'); say2(S.lookWho, 'Hast du das gehört?'); lena('Nie ruszaj się!', 'f'); ui(); }
    // rozmowy
    const T = TOPICS[S.ti], m = S.men[T.who];
    if (S.ph === 'walk') {
      S.pt += dt; const [cx, cy] = paneC(T.pane); m.tx = cx + (T.pane % 3 === 1 ? 0 : (T.pane % 3 === 0 ? 30 : -30)); m.ty = cy + (T.pane < 3 ? 20 : -20);
      if (S.pt > 1.8 && Math.hypot(m.x - m.tx, m.y - m.ty) < 8) { S.ph = 'talk'; S.pt = 0; S.listen = 0; }
    } else {
      S.pt += dt; const dur = T.lines.length * 2.9;
      if (S.look <= 0 && !S.mv && S.p === T.pane) S.listen += dt;
      const li = Math.min(T.lines.length - 1, Math.floor(S.pt / 2.9));
      cap(T, li);
      if (S.pt >= dur) {
        if (S.listen >= dur * .6 && !S.heard[T.id]) { S.heard[T.id] = 1; fx('paper'); if (T.key) lenaHeard(T); }
        S.ti = (S.ti + 1) % TOPICS.length; S.ph = 'walk'; S.pt = 0; cap(null); ui();
        if (heardKeys() === KEYS.length) setTimeout(() => S && S.stage === 'ear' && S.mode === 'run' && toPhoto(), 900);
      }
    }
    // pozostali kręcą się wokół stołu
    Object.entries(S.men).forEach(([k, o]) => {
      if (k !== T.who && Math.hypot(o.x - o.tx, o.y - o.ty) < 6 && Math.random() < dt * .5) { o.tx = TABLE[0] - 40 + Math.random() * (TABLE[2] + 80); o.ty = Math.random() < .5 ? TABLE[1] - 40 : TABLE[1] + TABLE[3] + 40; }
      const dx = o.tx - o.x, dy = o.ty - o.y, d = Math.hypot(dx, dy), sp = 95 * dt; if (d > 1) { o.x += dx / d * Math.min(d, sp); o.y += dy / d * Math.min(d, sp); }
    });
  }
  function lenaHeard(T) {
    const n = heardKeys();
    lena(T.id === 'truck' ? 'Trzecia ciężarówka bez świateł… Zapamiętaj to, Adamie.' : n >= 3 ? 'Mamy dość. Możemy robić zdjęcie — albo posłuchać jeszcze.' : ['Zapisuję w pamięci.', 'Dobrze. Słuchaj dalej.'][n % 2], 'n');
  }
  let capKey = '';
  function cap(T, li) {
    const el = $s('skCap');
    if (!T) { el.hidden = true; capKey = ''; return; }
    const full = S.p === T.pane && !S.mv, part = near(S.p, T.pane), k = T.id + li + (full ? 'f' : part ? 'p' : 'n');
    if (k === capKey) return; capKey = k;
    const nm = { strass: 'Strass', otto: 'Otto', kurt: 'Kurt' }[T.who];
    if (full) { el.innerHTML = `<b>${nm}:</b> ${T.lines[li]}`; el.hidden = false; }
    else if (part) { el.innerHTML = `<b>${nm}:</b> <i>…${T.lines[li].split(' ').filter((_, i) => i % 3 === 1).join(' … ')}… (niewyraźnie)</i>`; el.hidden = false; }
    else el.hidden = true;
  }
  function say2(who, text) { const el = $s('skCap'); el.innerHTML = `<b>${{ strass: 'Strass', otto: 'Otto', kurt: 'Kurt' }[who]}:</b> ${text}`; el.hidden = false; capKey = 'look'; }

  /* ---------- etap B: zdjęcie ---------- */
  function toggleHat() { if (S.stage !== 'photo' || S.mode !== 'run') return; S.hat = !S.hat; fx('click'); ui(); }
  const blocked = () => Object.entries(S.men).some(([k, o]) => k !== 'strass' && o.x > PAP[0] - 20 && o.x < PAP[0] + PAP[2] + 20 && o.y > PAP[1] - 20 && o.y < PAP[1] + PAP[3] + 20);
  function updPhoto(dt) {
    S.uvT -= dt; if (S.uvT <= 0) { S.uv = !S.uv; S.uvT = S.uv ? (easy ? 5.5 : 4) : 4 + Math.random() * 2; if (S.uv) fx('click'); }
    if (S.tries >= 2 && S.uv && !S.result) S.uv = 0;
    S.upT -= dt;
    if (!S.up && !S.warn && S.upT <= .9) S.warn = 1;
    if (S.upT <= 0) { if (S.up) { S.up = 0; S.warn = 0; S.upT = 4.5 + Math.random() * 2.5; } else { S.up = 1; S.warn = 0; S.upT = 1.6; } }
    S.flash = Math.max(0, S.flash - dt * 2);
    S.idleT += dt; if (S.idleT > 25 && !S.said.idle) { S.said.idle = 1; lena('Adamie, film nie będzie czekał wiecznie. Teraz albo nigdy!', 'f'); }
    // ludzie Strassa chodzą wokół stołu i co jakiś czas przecinają papirusy
    const s = S.men.strass; s.tx = 560; s.ty = 300; [s.x, s.y] = [s.x + (s.tx - s.x) * dt * 2, s.y + (s.ty - s.y) * dt * 2];
    ['otto', 'kurt'].forEach((k, i) => {
      const o = S.men[k];
      if (Math.hypot(o.x - o.tx, o.y - o.ty) < 6) { const cross = Math.random() < .45; o.tx = cross ? PAP[0] + Math.random() * PAP[2] : (Math.random() < .5 ? TABLE[0] - 60 : TABLE[0] + TABLE[2] + 60); o.ty = cross ? PAP[1] + Math.random() * PAP[3] : TABLE[1] + Math.random() * TABLE[3]; }
      const dx = o.tx - o.x, dy = o.ty - o.y, d = Math.hypot(dx, dy), sp = (70 + i * 20) * dt; if (d > 1) { o.x += dx / d * Math.min(d, sp); o.y += dy / d * Math.min(d, sp); }
    });
  }
  function shoot() {
    if (!S || S.stage !== 'photo' || S.mode !== 'run' || S.result) return;
    S.idleT = 0; S.flash = 1; fx('click');
    if (!S.hat) { A.sfx('bad'); return finish('blur', 1, 'Błysk! Na dole wszyscy podnoszą głowy. „Da oben!” — Dominika łapie Adama za rękaw: „Uciekamy!”'); }
    const ok = (S.uv ? 1 : 0) + (blocked() ? 0 : 1) + (S.up ? 0 : 1);
    if (S.up) { A.sfx('bad'); return finish('blur', 1, 'Strass patrzył prosto w świetlik. Zobaczył obiektyw. „Da oben!”'); }
    if (ok === 3) return finish('sharp', 0, 'Klik. Ostre jak brzytwa — złote linie, gwiazdy i droga. Dominika chowa aparat za pazuchę.');
    if (ok === 2) return finish('blur', 0, S.uv ? 'Klik. Ktoś przeszedł przez kadr… Zdjęcie będzie poruszone, ale coś na nim widać.' : 'Klik. Lampa UV zgasła w złym momencie — linie będą ledwo widoczne.');
    S.tries++; mistakes++; stats(); A.sfx('bad');
    if (S.tries >= 2) return finish('blur', 0, 'Strass gasi lampę UV na dobre. Dominika: „Coś się złapało… Musi wystarczyć.”');
    lena('Nic z tego. Jeszcze jedno ujęcie — ostatnie!', 'w');
  }
  function finish(photo, alarm, text) {
    S.result = { photo, alarm, heard: Object.keys(S.heard), all: heardKeys() === KEYS.length }; S.mode = 'win'; ui();
    setTimeout(() => {
      if (!S) return; fx('stone');
      menu(`<h2>${alarm ? 'Alarm!' : 'Dachówka!'}</h2><p>${text}</p><p>${alarm ? '' : 'Adam przesuwa się do tyłu — i spod jego buta wysuwa się dachówka. Leci w dół i roztrzaskuje się o bruk. „Wer ist da?!”'}</p>
        <div class="row"><button class="main" id="skEnd">Po dachach — w nogi!</button></div>`);
      $s('skEnd').onclick = () => { const r = S.result; stop(); onWin && onWin(r); };
    }, 900);
  }

  /* ---------- pętla i rysowanie ---------- */
  function loop(now) { const dt = Math.max(0, Math.min(.05, (now - last) / 1000)); last = Math.max(last, now); if (S) update(dt); if (S) draw(); if (S) raf = requestAnimationFrame(loop); }
  function update(dt) {
    S.t += dt;
    if (S.mode !== 'run') return;
    if (S.stage === 'ear') updEar(dt); else updPhoto(dt);
    $s('skNoise').style.width = (S.stage === 'ear' ? S.noise : 0) + '%';
  }
  function man(o, up, talk) {
    g.save(); g.translate(o.x, o.y);
    g.fillStyle = 'rgba(0,0,0,.35)'; g.beginPath(); g.ellipse(6, 8, 40, 24, 0, 0, 7); g.fill();
    g.fillStyle = o.c; g.beginPath(); g.ellipse(0, 0, 38, 22, 0, 0, 7); g.fill();
    g.fillStyle = '#d8b090'; g.beginPath(); g.arc(0, up ? -4 : 0, 14, 0, 7); g.fill();
    if (!up) { g.fillStyle = o.hat; g.beginPath(); g.arc(0, 0, 22, 0, 7); g.fill(); g.fillStyle = o.band || '#111'; g.beginPath(); g.arc(0, 0, 13, 0, 7); g.fill(); g.fillStyle = o.hat; g.beginPath(); g.arc(0, 0, 11, 0, 7); g.fill(); }
    else { g.fillStyle = '#1a1a1a'; g.beginPath(); g.arc(-5, -6, 2.5, 0, 7); g.arc(5, -6, 2.5, 0, 7); g.fill(); }
    if (talk) { g.fillStyle = '#ffe9b0'; g.font = '700 22px serif'; g.textAlign = 'center'; g.fillText('♪', 30, -26); }
    g.restore();
  }
  // Dominika leży płasko na dachu przy krawędzi świetlika (widok z góry): głowa w stronę szyb, aparat w dłoniach
  function lenaTop(x, y, rot, aim) {
    const br = Math.sin(S.t * 1.6) * 1.2, rr = (x0, y0, w, h, r, c) => { g.fillStyle = c; g.beginPath(); g.roundRect ? g.roundRect(x0, y0, w, h, r) : g.rect(x0, y0, w, h); g.fill(); };
    g.save(); g.translate(x, y); g.rotate(rot);
    g.fillStyle = 'rgba(0,0,0,.35)'; g.beginPath(); g.ellipse(4, 14, 40, 108, 0, 0, 7); g.fill();
    // nogi i buty
    rr(-21, 22, 17, 74, 7, '#4e5434'); rr(4, 22, 17, 74, 7, '#454b2e');
    rr(-22, 90, 19, 22, 6, '#3a2414'); rr(4, 90, 19, 22, 6, '#3a2414');
    // tułów: bluza, pas, pasek torby i torba na plecach
    rr(-27 - br * .3, -46, 54 + br * .6, 74, 16, '#c9b48a');
    g.strokeStyle = '#b09c72'; g.lineWidth = 2; g.beginPath(); g.moveTo(0, -42); g.lineTo(0, 22); g.stroke();
    rr(-27, 16, 54, 9, 3, '#4a3020');
    g.strokeStyle = '#5a3a20'; g.lineWidth = 6; g.beginPath(); g.moveTo(-24, -38); g.lineTo(22, 14); g.stroke();
    rr(6, -4, 22, 18, 4, '#8a5a32');
    // ręce wyciągnięte do przodu, łokcie na dachu
    g.strokeStyle = '#c9b48a'; g.lineWidth = 14; g.lineCap = 'round';
    const hy = aim ? -104 : -96;
    g.beginPath(); g.moveTo(-22, -38); g.lineTo(-30, -70); g.lineTo(-13, hy); g.moveTo(22, -38); g.lineTo(30, -70); g.lineTo(13, hy); g.stroke();
    g.fillStyle = '#e0b090'; g.beginPath(); g.arc(-13, hy - 2, 7, 0, 7); g.arc(13, hy - 2, 7, 0, 7); g.fill();
    // aparat
    rr(-19, hy - 22, 38, 20, 3, '#1c1c1e'); g.fillStyle = '#555'; g.beginPath(); g.arc(0, hy - 24, 8, 0, 7); g.fill(); g.fillStyle = '#9ab'; g.beginPath(); g.arc(0, hy - 25, 4, 0, 7); g.fill();
    rr(-15, hy - 20, 6, 4, 1, '#c0c0c0');
    // głowa z góry: rude włosy, kok z tyłu głowy, kawałek czoła i oprawek okularów
    g.fillStyle = '#8a3a1a'; g.beginPath(); g.ellipse(0, -62, 17, 19, 0, 0, 7); g.fill();
    g.fillStyle = '#e6b896'; g.beginPath(); g.ellipse(0, -76, 11, 6, 0, Math.PI, 2 * Math.PI); g.fill();
    g.strokeStyle = '#3a2a1a'; g.lineWidth = 2; g.beginPath(); g.moveTo(-12, -78); g.lineTo(12, -78); g.stroke();
    g.fillStyle = '#7a3216'; g.beginPath(); g.arc(0, -47, 9, 0, 7); g.fill();
    g.strokeStyle = '#a04a24'; g.lineWidth = 1.5; for (let k = -2; k <= 2; k++) { g.beginPath(); g.moveTo(k * 5, -78); g.quadraticCurveTo(k * 7, -62, k * 3, -50); g.stroke(); }
    g.restore();
  }
  function draw() {
    g.setTransform(1, 0, 0, 1, 0, 0);
    // dach wokół świetlika
    g.fillStyle = '#2a2420'; g.fillRect(0, 0, CW, CH);
    for (let y = 0; y < CH; y += 26) for (let x = (y / 26 % 2) * 30; x < CW; x += 60) { g.fillStyle = (x * 7 + y * 3) % 5 ? '#3a2e26' : '#33281f'; g.fillRect(x, y, 56, 22); }
    // sala pod szybami
    g.save(); g.beginPath(); g.rect(PX0, PY0, PW * 3, PH * 2); g.clip();
    const uv = S.stage === 'photo' && S.uv;
    g.fillStyle = uv ? '#20163a' : '#3a2a1a'; g.fillRect(PX0, PY0, PW * 3, PH * 2);
    for (let i = 0; i < 18; i++) { g.strokeStyle = uv ? '#2a2048' : '#33241a'; g.lineWidth = 3; g.beginPath(); g.moveTo(PX0 + i * 52, PY0); g.lineTo(PX0 + i * 52, PY0 + PH * 2); g.stroke(); }
    const lg = g.createRadialGradient(640, 370, 20, 640, 370, 420); lg.addColorStop(0, uv ? 'rgba(150,110,255,.5)' : 'rgba(255,210,130,.55)'); lg.addColorStop(1, 'rgba(0,0,0,0)'); g.fillStyle = lg; g.fillRect(PX0, PY0, PW * 3, PH * 2);
    g.fillStyle = '#4a2e18'; g.fillRect(...TABLE); g.strokeStyle = '#2a1a0c'; g.lineWidth = 5; g.strokeRect(...TABLE);
    [0, 1, 2].forEach(i => { const x = PAP[0] + i * 118; g.fillStyle = ['#e8d8a8', '#e0cc98', '#d8c48c'][i]; g.fillRect(x, PAP[1], 104, PAP[3]); g.strokeStyle = '#6a4a20'; g.lineWidth = 2; for (let r = 0; r < 5; r++) { g.beginPath(); g.moveTo(x + 8, PAP[1] + 12 + r * 16); g.lineTo(x + 96, PAP[1] + 12 + r * 16); g.stroke(); } });
    if (uv) { g.strokeStyle = '#ffe070'; g.lineWidth = 4; g.shadowColor = '#ffe070'; g.shadowBlur = 14; g.beginPath(); [[480, 350], [540, 400], [620, 360], [690, 395], [760, 355], [800, 400]].forEach(([x, y], i) => i ? g.lineTo(x, y) : g.moveTo(x, y)); g.stroke(); g.shadowBlur = 0; }
    g.fillStyle = uv ? '#b080ff' : '#ffe6a8'; g.beginPath(); g.arc(470, 318, 12, 0, 7); g.fill();
    const T = TOPICS[S.ti];
    Object.entries(S.men).forEach(([k, o]) => man(o, (S.stage === 'ear' && S.look > 0 && S.lookWho === k) || (S.stage === 'photo' && k === 'strass' && S.up), S.stage === 'ear' && S.ph === 'talk' && T.who === k));
    if (S.stage === 'photo' && S.warn && !S.up) { const s = S.men.strass; g.fillStyle = '#ff5a3a'; g.font = '700 40px Cinzel, serif'; g.textAlign = 'center'; g.fillText('!', s.x, s.y - 36); }
    if (S.stage === 'photo' && S.up) { const s = S.men.strass; g.fillStyle = '#ff5a3a'; g.font = '700 22px sans-serif'; g.textAlign = 'center'; g.fillText('patrzy w górę!', s.x, s.y - 40); }
    if (S.stage === 'ear' && S.look > 0) { const o = S.men[S.lookWho]; g.fillStyle = '#ff5a3a'; g.font = '700 40px Cinzel, serif'; g.textAlign = 'center'; g.fillText('?', o.x, o.y - 36); }
    g.restore();
    // brudne szybki, pęknięcia, rama
    for (let i = 0; i < 6; i++) {
      const [x, y] = paneXY(i);
      g.fillStyle = 'rgba(110,120,100,.22)'; g.fillRect(x, y, PW, PH);
      for (let k = 0; k < 6; k++) { g.fillStyle = 'rgba(60,60,40,.13)'; g.beginPath(); g.arc(x + (k * 97 + i * 31) % PW, y + (k * 61 + i * 47) % PH, 20 + (k * 13) % 30, 0, 7); g.fill(); }
      if (LOOSE.includes(i)) { g.strokeStyle = 'rgba(230,230,220,.7)'; g.lineWidth = 2; g.beginPath(); g.moveTo(x + 60, y + 30); g.lineTo(x + 130, y + 110); g.lineTo(x + 110, y + 170); g.moveTo(x + 130, y + 110); g.lineTo(x + 210, y + 120); g.stroke(); }
    }
    g.strokeStyle = '#1a1612'; g.lineWidth = 22; g.strokeRect(PX0, PY0, PW * 3, PH * 2);
    g.lineWidth = 14; for (let c = 1; c < 3; c++) { g.beginPath(); g.moveTo(PX0 + c * PW, PY0); g.lineTo(PX0 + c * PW, PY0 + PH * 2); g.stroke(); }
    g.beginPath(); g.moveTo(PX0, PY0 + PH); g.lineTo(PX0 + PW * 3, PY0 + PH); g.stroke();
    // Adam leży na ramie nad wybraną szybką (z góry: kapelusz, ramiona, ręce)
    let ax, ay; { const k = S.mv ? Math.min(1, S.mv.t) : 1, a = paneC(S.mv ? S.mv.from : S.p), b = paneC(S.p); ax = a[0] + (b[0] - a[0]) * k; ay = a[1] + (b[1] - a[1]) * k; }
    if (S.stage === 'ear') {
      const fy = Math.floor(S.p / 3) === 0 && !S.mv ? PY0 - 4 : ay - PH / 2 + (ay < PY0 + PH ? -4 : 0);
      g.fillStyle = 'rgba(0,0,0,.35)'; g.beginPath(); g.ellipse(ax, fy + 60, 70, 30, 0, 0, 7); g.fill();
      g.save();
      // nad górnym rzędem szyb Adam leży wzdłuż ramy (inaczej nogi wypadałyby poza kadr)
      // nogi zawsze w górę; nad górnym rzędem Adam wychyla się trochę dalej nad szybę, żeby całe nogi mieściły się w kadrze
      g.translate(ax, fy + (fy < 200 ? 48 : -30));
      // nogi: spodnie i buty, lekko rozstawione, wyciągnięte za tułowiem
      { const kick = Math.sin(S.t * 1.3) * 2; g.lineCap = 'round';
        g.strokeStyle = '#4a3e2a'; g.lineWidth = 20; g.lineJoin = 'round'; g.beginPath(); g.moveTo(-14, -66); g.lineTo(-42, -92 + kick); g.lineTo(-30, -114 + kick); g.moveTo(14, -66); g.lineTo(26, -98 - kick); g.lineTo(20, -120 - kick); g.stroke();
        g.fillStyle = '#2a1a10'; g.beginPath(); g.ellipse(-29, -122 + kick, 10, 13, .2, 0, 7); g.ellipse(19, -128 - kick, 10, 13, -.1, 0, 7); g.fill();
        g.fillStyle = '#4a3020'; g.fillRect(-30, -72, 60, 8); } // pas
      g.fillStyle = '#7a6844'; g.beginPath(); g.ellipse(0, -30, 46, 30, 0, 0, 7); g.fill(); g.fillRect(-30, -70, 60, 40);
      g.strokeStyle = '#7a6844'; g.lineWidth = 16; g.lineCap = 'round'; g.beginPath(); g.moveTo(-34, -20); g.lineTo(-44, 26); g.moveTo(34, -20); g.lineTo(44, 26); g.stroke();
      g.fillStyle = '#d6a57c'; g.beginPath(); g.arc(-44, 28, 9, 0, 7); g.arc(44, 28, 9, 0, 7); g.fill();
      g.fillStyle = '#6a4e2a'; g.beginPath(); g.ellipse(0, 4, 34, 24, 0, 0, 7); g.fill(); g.fillStyle = '#4a3418'; g.beginPath(); g.ellipse(0, 4, 20, 14, 0, 0, 7); g.fill();
      g.restore();
    }
    // Dominika z aparatem przy krawędzi
    lenaTop(118, 612, .78, S.stage === 'photo');
    // wizjer aparatu (etap B)
    if (S.stage === 'photo') {
      const [x, y, w, h] = [PAP[0] - 40, PAP[1] - 40, PAP[2] + 80, PAP[3] + 80];
      g.fillStyle = S.hat ? 'rgba(0,0,0,.6)' : 'rgba(0,0,0,.42)'; g.fillRect(0, 0, CW, y); g.fillRect(0, y + h, CW, CH - y - h); g.fillRect(0, y, x, h); g.fillRect(x + w, y, CW - x - w, h);
      g.strokeStyle = blocked() ? '#ff7a5a' : '#e8f0e0'; g.lineWidth = 4; const L = 30;
      [[x, y, 1, 1], [x + w, y, -1, 1], [x, y + h, 1, -1], [x + w, y + h, -1, -1]].forEach(([px, py, sx, sy]) => { g.beginPath(); g.moveTo(px + sx * L, py); g.lineTo(px, py); g.lineTo(px, py + sy * L); g.stroke(); });
      g.beginPath(); g.moveTo(x + w / 2 - 14, y + h / 2); g.lineTo(x + w / 2 + 14, y + h / 2); g.moveTo(x + w / 2, y + h / 2 - 14); g.lineTo(x + w / 2, y + h / 2 + 14); g.stroke();
      g.font = '700 20px "Courier New", monospace'; g.textAlign = 'left';
      [['UV', S.uv], ['KADR CZYSTY', !blocked()], ['STRASS NIE PATRZY', !S.up]].forEach(([t, ok], i) => { g.fillStyle = ok ? '#8fe07a' : '#ff7a5a'; g.fillText((ok ? '● ' : '○ ') + t, x, y + h + 30 + i * 24); });
      if (S.flash > 0) { g.fillStyle = `rgba(255,255,255,${S.flash * (S.hat ? .25 : .9)})`; g.fillRect(0, 0, CW, CH); }
    }
    // deszcz
    g.strokeStyle = 'rgba(200,210,230,.25)'; g.lineWidth = 1.5;
    for (let i = 0; i < 70; i++) { const x = (i * 173 + S.t * 90) % CW, y = (i * 97 + S.t * 700) % CH; g.beginPath(); g.moveTo(x, y); g.lineTo(x - 4, y + 16); g.stroke(); }
  }
  function stop() {
    cancelAnimationFrame(raf); S = null;
    if ($s('sky')) { $s('sky').hidden = true; $s('skMenu').hidden = true; $s('skLena').hidden = true; $s('skCap').hidden = true; }
    $('panel').classList.remove('racing'); $('hero').style.display = ''; $('roomTitle').style.opacity = '';
  }
  return { start, stop, get active() { return !!S; }, _state: () => S, _tick: dt => { if (S) update(dt); if (S) draw(); }, _go: go, _toPhoto: () => toPhoto(), _shoot: shoot, _hat: toggleHat, _move: moveTo };
})();

const ROOF = (() => {
  const CW = 1280, CH = 720, G = 1800;
  const ROOFS = [{ x0: -200, x1: 900, y: 430 }, { x0: 1030, x1: 1880, y: 470 }, { x0: 2030, x1: 2900, y: 410 }];
  const CHIM = [{ x: 470, w: 50, h: 54, r: 0 }, { x: 1200, w: 54, h: 60, r: 1 }, { x: 1310, w: 60, h: 125, h2: 92, r: 1 }, { x: 1680, w: 50, h: 56, r: 1 }, { x: 2330, w: 56, h: 60, r: 2 }];
  // komin przed wartownikiem: bez wartownika da się go przeskoczyć z dachu, z wartownikiem trzeba wejść po schodkach z kominów
  const chH = c => c.h2 && !O.guard ? c.h2 : c.h;
  const CPS = [80, 1060, 2060], WATER = 640, BARGE_Y = 592;
  let S = null, O = {}, cv, g, raf = 0, keys = {}, onWin = null, last = 0, easy = false;
  const $r = id => document.getElementById(id);

  function build() {
    if ($r('roof')) return;
    $('scene').insertAdjacentHTML('beforeend', `<div id="roof" class="mgame" hidden>
      <canvas id="rfc" width="${CW}" height="${CH}"></canvas>
      <div class="rhud"><div><div class="rlab">Rozbieg</div><div class="skbar"><i id="rfRun"></i></div></div><div class="stip" id="rfTip">Do barki z węglem!</div><div><div class="rlab">Widać nas</div><div class="skbar red"><i id="rfSeen"></i></div></div></div>
      <div class="skbtns rfpad"><button data-k="l">◀</button><button data-k="r">▶</button><button data-k="d">▼</button><button data-k="j" class="main">Skok</button></div>
      <div class="rlena" id="rfLena" hidden><svg viewBox="0 0 100 100" id="rfPort"></svg><span id="rfSay"></span></div>
      <div class="overlay" id="rfMenu" hidden><div class="card" id="rfCard"></div></div>
    </div>`);
    cv = $r('rfc'); g = cv.getContext('2d');
    document.querySelectorAll('#roof .rfpad button').forEach(b => {
      b.onpointerdown = e => { e.preventDefault(); keys[b.dataset.k] = 1; if (b.dataset.k === 'j') jump(); };
      b.onpointerup = b.onpointerleave = b.onpointercancel = () => { keys[b.dataset.k] = 0; };
    });
  }
  const KM = { ArrowLeft: 'l', KeyA: 'l', ArrowRight: 'r', KeyD: 'r', ArrowDown: 'd', KeyS: 'd' };
  addEventListener('keydown', e => {
    if (!S) return;
    if (KM[e.code]) { keys[KM[e.code]] = 1; e.preventDefault(); }
    if ((e.code === 'Space' || e.code === 'ArrowUp' || e.code === 'KeyW') && S.mode === 'run') { e.preventDefault(); jump(); }
    if ((e.code === 'KeyP' || e.code === 'Escape') && S.mode === 'run') pause();
  });
  addEventListener('keyup', e => { if (KM[e.code]) keys[KM[e.code]] = 0; });

  function start(cb, opts = {}) {
    build(); onWin = cb; O = opts; easy = false;
    $r('roof').hidden = false; $('panel').classList.add('racing'); $('hero').style.display = 'none'; $('roomTitle').style.opacity = 0;
    $('sentence').textContent = 'Po dachach';
    $('dtext').textContent = '← → / A D — bieg · spacja / ↑ — skok · ↓ / S — padnij · P — pauza. Im dłuższy rozbieg, tym dalszy skok. Omijaj snopy latarek, uciekaj przed pościgiem.';
    A.setMood('action'); A.setAmb('rain');
    reset(0);
    menu(`<h2>Po dachach!</h2>
      <p>${O.alarm ? 'Na dole alarm — latarki przeczesują dachy. ' : 'Na dole krzyki i latarki. '}Do Tamizy są trzy dachy, a pod nabrzeżem co chwilę przepływa <b>barka z węglem</b>.</p>
      <p><b>Bieg:</b> ← → (A D) · <b>skok:</b> spacja albo ↑. Im dłuższy <b>rozbieg</b>, tym dalej skoczysz. Nie stój w <b>snopach latarek</b> — pasek „Widać nas” nie może się zapełnić.</p>
      ${O.guard ? '<p>Na drugim dachu stoi wartownik z latarką. <b>Obejdź go górą — po kominach.</b></p>' : ''}
      <p><b>Za wami dwóch ludzi Strassa.</b> Jeden biegnie szybko — nie daj się dogonić. Drugi ma pistolet: kiedy <b>celuje</b> (czerwona linia), <b>padnij</b> — ↓ / S — albo biegnij dalej. Kominy zatrzymują kule.</p>
      <p>Na końcu: skok na barkę. Poczekaj, aż podpłynie pod nabrzeże.</p>
      <div class="row"><button class="main" id="rfGo">Biegniemy</button></div>`);
    $r('rfGo').onclick = go;
    cancelAnimationFrame(raf); last = performance.now(); raf = requestAnimationFrame(loop);
  }
  function reset(cp) {
    const old = S;
    S = { mode: 'menu', cp, x: CPS[cp], y: ROOFS[cp].y, vx: 0, vy: 0, ground: 1, face: 1, t: old ? old.t : 0, seen: 0, run: 0, fails: old ? old.fails : 0, said: old ? old.said : {}, lena: { x: CPS[cp] + 110, y: ROOFS[cp].y }, splash: 0, caught: 0, done: 0, pulled: 0, camX: Math.max(0, CPS[cp] - CW * .35), ph: 0, crouch: 0, rt: 0, foes: [], shots: [], sparks: [], bt: cp === 2 ? -2.3 : 0 };
    if (S.fails >= 3) easy = true;
  }
  function menu(html) { $r('rfCard').innerHTML = html; $r('rfMenu').hidden = false; const b = $r('rfCard').querySelector('button.main'); if (b) b.focus(); }
  function go() { $r('rfMenu').hidden = true; A.init(); S.mode = 'run'; keys = {}; if (!S.said.go) { S.said.go = 1; lena('Za mną! Rozpędź się przed krawędzią!', 'f'); } }
  function pause() { S.mode = 'pause'; menu(`<h2>Pauza</h2><div class="row"><button class="main" id="rfRes">Dalej</button></div>`); $r('rfRes').onclick = () => { $r('rfMenu').hidden = true; S.mode = 'run'; }; }
  function lena(text, ex = 'n') {
    $r('rfPort').innerHTML = PORTRAIT.lena(ex); $r('rfSay').innerHTML = `<b>Dominika:</b> ${text}`;
    const b = $r('rfLena'); b.hidden = false; b.onclick = () => { clearTimeout(b._t); b.hidden = true; }; clearTimeout(b._t); b._t = setTimeout(() => b.hidden = true, Math.max(2600, text.length * 55));
    // dymek po przeciwnej stronie niż bohaterowie
    const left = (S.x - S.camX) / CW > .5; Object.assign(b.style, { left: left ? '2%' : 'auto', right: left ? 'auto' : '2%', top: 'auto', bottom: '14%', maxWidth: '44%' });
  }
  function fail(kind) {
    if (S.mode !== 'run') return;
    S.mode = 'fail'; S.fails++; mistakes++; stats();
    const txt = { seen: ['„Da oben!” Latarka złapała was na dachu.', 'Złaźmy niżej i jeszcze raz — szybciej przez światło!'], fall: ['Adam łapie się rynny… i ześlizguje na niższy daszek.', 'Wdrapuj się! Jeszcze raz — dłuższy rozbieg!'],
      caught: ['Ciężka dłoń na ramieniu — „Hab’ dich!”', 'Wyrwałam cię, ale musieliśmy się cofnąć. Nie zatrzymuj się — on jest szybki!'],
      shot: ['Huk! Kula odłupała dachówkę tuż przy głowie Adama.', 'Rzuciłeś się płasko i straciliśmy przewagę. Kiedy celuje — padnij (↓) albo biegnij, nie stój!'], water: ['Plusk! Tamiza w marcu. Lodowata.', 'Wyłaź, zanim zamarzniesz. Barka zawróci — spróbuj jeszcze raz, tylko poczekaj, aż będzie pod nami!'] }[kind];
    if (kind === 'water') { S.splash = 1; fx('splash'); } else if (kind === 'shot') fx('shot'); else A.sfx('bad');
    const ezy = S.fails >= 3 && !easy;
    setTimeout(() => {
      if (!S) return;
      menu(`<h2>${txt[0]}</h2><div class="rline"><svg viewBox="0 0 100 100">${PORTRAIT.lena(kind === 'water' ? 'h' : 'f')}</svg><p><b>Dominika:</b> ${ezy ? 'Dobra. Skaczemy razem — na trzy! Złapię cię za rękę.' : txt[1]}</p></div>
        <div class="row"><button class="main" id="rfRe">Od początku</button></div>`);
      $r('rfRe').onclick = () => { reset(0); go(); }; // każdy błąd — cała ucieczka od pierwszego dachu
    }, kind === 'water' ? 700 : 300);
  }
  function win() {
    S.mode = 'win'; fx('solve');
    setTimeout(() => {
      if (!S) return;
      menu(`<div class="rline"><svg viewBox="0 0 100 100">${PORTRAIT.lena('h')}</svg><p><b>Dominika:</b> Węgiel! Miękki jak pierzyna. No… prawie. Leżymy płasko, aż miniemy most.</p></div>
        <p>Barka odpływa w mgłę. Na nabrzeżu migają latarki, ale nikt nie skacze za wami.</p><div class="row"><button class="main" id="rfEnd">Dalej</button></div>`);
      $r('rfEnd').onclick = () => { const r = { fails: S.fails }; stop(); onWin && onWin(r); };
    }, 1200);
  }

  /* ---------- fizyka ---------- */
  const rib = () => !!O.rib;
  function jump() { if (!S || S.mode !== 'run' || !S.ground) return; S.vy = -650 * (rib() ? .93 : 1) * (easy ? 1.06 : 1); S.vx *= easy ? 1.12 : 1; S.ground = 0; fx('stepStone'); }
  const roofAt = x => ROOFS.find(r => x >= r.x0 && x <= r.x1);
  const bargeX = () => 2560 + (((S.bt * 150) % 1150) + 1150) % 1150;
  const BARGE_W = () => easy ? 380 : 300;
  function solidTop(x, yPrev, y) {
    // platformy: dachy i kominy (stajemy na górnej krawędzi)
    let best = null;
    ROOFS.forEach(r => { if (x >= r.x0 && x <= r.x1 && yPrev <= r.y + 1 && y >= r.y) best = best === null ? r.y : Math.min(best, r.y); });
    CHIM.forEach(c => { const top = ROOFS[c.r].y - chH(c); if (x >= c.x - 4 && x <= c.x + c.w + 4 && yPrev <= top + 1 && y >= top) best = best === null ? top : Math.min(best, top); });
    return best;
  }
  function blockX(xPrev, x, y) {
    for (const c of CHIM) { const top = ROOFS[c.r].y - chH(c); if (y > top + 2 && y - 70 < ROOFS[c.r].y) { if (xPrev <= c.x - 10 && x > c.x - 10) return c.x - 10; if (xPrev >= c.x + c.w + 10 && x < c.x + c.w + 10) return c.x + c.w + 10; } }
    return x;
  }
  // latarki z dołu: źródła na ulicy, kąt kołysze się
  const BEAMS = () => {
    const b = [{ x: 960, a: -.15, amp: .45, sp: .6 }, { x: 1950, a: .1, amp: .5, sp: .7 }, { x: 2520, a: -.1, amp: .4, sp: .8 }];
    if (O.alarm) b.push({ x: 520, a: .2, amp: .5, sp: .9 }, { x: 1480, a: -.2, amp: .5, sp: .85 }, { x: 2200, a: 0, amp: .45, sp: 1 });
    return b;
  };
  const beamDir = (b, t) => -Math.PI / 2 + b.a + Math.sin(t * b.sp * (easy ? .8 : 1) + b.x) * b.amp;
  const ang = (a, b) => { let d = a - b; while (d > Math.PI) d -= 2 * Math.PI; while (d < -Math.PI) d += 2 * Math.PI; return Math.abs(d); };
  const GUARD = { x: 1500, dir: Math.PI - .15 };
  function inLight(px, py) {
    for (const b of BEAMS()) { const dx = px - b.x, dy = py - 760, d = Math.hypot(dx, dy); if (d < 760 && ang(Math.atan2(dy, dx), beamDir(b, S.t)) < .09) return true; }
    if (O.guard) { const ox = GUARD.x, oy = ROOFS[1].y - 60, dx = px - ox, dy = py - oy, d = Math.hypot(dx, dy); if (d < 300 && dx < 0 && ang(Math.atan2(dy, dx), GUARD.dir) < .2) return true; }
    return false;
  }
  function update(dt) {
    S.t += dt; S.bt += dt;
    if (S.mode !== 'run') { if (S.mode === 'win') { S.x = Math.max(S.x, bargeX() + 60); S.x += 150 * dt; } return; }
    S.rt += dt; S.crouch = keys.d && S.ground ? 1 : 0;
    const MAX = S.crouch ? 120 : 330, acc = 1100;
    const want = (keys.r ? 1 : 0) - (keys.l ? 1 : 0);
    if (want) { S.vx += want * acc * dt * (S.ground ? 1 : .35); S.face = want; } else if (S.ground) S.vx *= Math.pow(.002, dt);
    S.vx = Math.max(-MAX, Math.min(MAX, S.vx));
    const xp = S.x, yp = S.y;
    S.x = blockX(xp, S.x + S.vx * dt, S.y); if (S.x !== xp + S.vx * dt) S.vx = 0;
    S.vy += G * dt; S.y += S.vy * dt;
    const top = S.vy >= 0 ? solidTop(S.x, yp, S.y) : null;
    if (top !== null) { S.y = top; S.vy = 0; if (!S.ground) fx('stepStone'); S.ground = 1; }
    else if (S.ground) { const on = solidTop(S.x, S.y - 2, S.y + 2); if (on === null) S.ground = 0; }
    // pęknięte żebro: Dominika łapie za rękę, gdy brakuje kawałka
    if (rib() && !S.ground && S.vy > 0) { const nr = ROOFS.find(r => r.x0 > S.x && r.x0 - S.x < 46 && S.y > r.y && S.y < r.y + 70); if (nr) { S.x = nr.x0 + 12; S.y = nr.y; S.vy = 0; S.ground = 1; S.pulled++; lena('Daj rękę! …Mam cię.', 'f'); } }
    // checkpoint
    const ri = ROOFS.findIndex(r => S.ground && S.x >= r.x0 && S.x <= r.x1);
    if (ri > S.cp) { S.cp = ri; fx('pick'); if (ri === 2) S.bt = -2.3; if (ri === 1 && O.guard && !S.said.g) { S.said.g = 1; lena('Wartownik! Górą — po kominach, za jego plecy!', 'f'); } if (ri === 2 && !S.said.b) { S.said.b = 1; lena('Ostatni dach! Na końcu poczekaj na barkę — skacz, gdy będzie pod nami!', 'n'); } }
    // światło
    if (inLight(S.x, S.y - (S.crouch ? 20 : 40))) { S.seen += dt * (easy ? .9 : 1.3) * (S.crouch ? .5 : 1); if (!S.said.l) { S.said.l = 1; lena('Latarka! Przebiegnij szybko!', 'f'); } } else S.seen = Math.max(0, S.seen - dt * .5);
    if (S.seen >= 1) return fail('seen');
    // barka / woda / spadek
    if (S.x > ROOFS[2].x1) { const bx = bargeX(); if (S.vy > 0 && S.y >= BARGE_Y && S.y - S.vy * dt <= BARGE_Y + 4 && S.x >= bx && S.x <= bx + BARGE_W()) { S.y = BARGE_Y; S.vy = 0; S.ground = 1; return win(); } if (S.y > WATER) return fail('water'); }
    else if (S.y > 760) return fail('fall');
    S.run = Math.abs(S.vx) / 330; S.ph += dt * Math.abs(S.vx) / 24;
    if (foes(dt)) return;
    // Dominika biega przed Adamem (na tym samym albo następnym dachu)
    const lt = S.x + 110 * Math.max(1, S.face), lr = roofAt(lt) || ROOFS[Math.min(2, ROOFS.findIndex(r => r.x0 > S.x))] || ROOFS[2];
    const lx = Math.max(lr.x0 + 20, Math.min(lr.x1 - 20, lt)); S.lena.x += (lx - S.lena.x) * Math.min(1, dt * 4); S.lena.y += (lr.y - S.lena.y) * Math.min(1, dt * 6);
    S.camX += (Math.max(0, S.x - CW * .38) - S.camX) * Math.min(1, dt * 5);
    $r('rfRun').style.width = (S.run * 100) + '%'; $r('rfSeen').style.width = Math.min(100, S.seen * 100) + '%';
  }
  function loop(now) { const dt = Math.max(0, Math.min(.05, (now - last) / 1000)); last = Math.max(last, now); if (S) update(dt); if (S) draw(); if (S) raf = requestAnimationFrame(loop); }

  /* ---------- pościg: biegacz i strzelec ---------- */
  // skąd wychodzą: na pierwszym dachu z włazu, potem zza poprzedniego dachu
  const SPAWN = [-120, 620, 1700];
  function spawnFoe(kind) {
    const x0 = S.cp ? Math.min(SPAWN[S.cp], S.x - 420) : SPAWN[0], x = x0 - (kind === 'gun' ? 70 : 0), r = roofAt(x) || roofAt(x0) || ROOFS[0];
    S.foes.push({ kind, x, y: r.y, vx: 0, vy: 0, ground: 1, face: 1, ph: 0, st: 'run', aimT: 0, cd: 1.2, hes: 0, edge: -1, down: 0, ax: 0, ay: 0 });
    if (kind === 'runner' && !S.said.f) { S.said.f = 1; lena('Wyszli za nami na dach! Biegiem!', 'f'); }
  }
  function foes(dt) {
    // pościg pojawia się dopiero po kilku sekundach — chwila na rozbieg
    if (S.rt > (easy ? 4.6 : 3.9) && !S.foes.some(f => f.kind === 'runner')) spawnFoe('runner');
    if (S.rt > (easy ? 5.2 : 4.4) && !S.foes.some(f => f.kind === 'gun')) spawnFoe('gun');
    for (const f of S.foes) {
      if (f.down > 0) { // spadł z dachu — wdrapuje się z powrotem za plecami bohaterów
        f.down -= dt; if (f.down <= 0) { const nx = S.x - 560, r = roofAt(nx); if (r) Object.assign(f, { x: nx, y: r.y, vx: 0, vy: 0, ground: 1, st: 'run' }); else f.down = .5; }
        continue;
      }
      const dx = S.x - f.x, want = Math.abs(dx) > 6 ? Math.sign(dx) : 0, sp = (f.kind === 'runner' ? 336 : 312) * (easy ? .88 : 1) * (dx > 320 ? 1.12 : 1);
      f.face = want || f.face;
      if (f.kind === 'gun') { // strzelec: zatrzymuje się, celuje, strzela
        f.cd -= dt;
        if (f.st === 'run' && f.cd <= 0 && f.ground && dx > 140 && dx < 560) { f.st = 'aim'; f.aimT = easy ? 1.25 : 1; f.vx = 0; if (!S.said.gun) { S.said.gun = 1; lena('Ma broń! Kiedy celuje — padnij! (↓)', 'f'); } }
        if (f.st === 'aim') {
          f.aimT -= dt; f.vx = 0;
          if (f.aimT > .28) { f.ax = S.x; f.ay = S.y - (S.crouch ? 30 : 68); }
          if (f.aimT <= 0) {
            const ox = f.x + 34 * f.face, oy = f.y - 78, a = Math.atan2(f.ay - oy, f.ax - ox);
            S.shots.push({ x: ox, y: oy, vx: Math.cos(a) * 1500, vy: Math.sin(a) * 1500, life: 1 }); S.flash = { x: ox, y: oy, t: .08 };
            fx('shot'); f.st = 'run'; f.cd = (O.alarm ? 2.5 : 3.1) * (easy ? 1.3 : 1);
          }
        }
      }
      if (f.st === 'run') {
        const r = roofAt(f.x);
        // na krawędzi dachu: chwila wahania, potem skok
        if (f.ground && r && want > 0 && r.x1 - f.x < 26 && r !== ROOFS[2]) {
          if (f.edge !== r.x1) { f.edge = r.x1; f.hes = f.kind === 'runner' ? .3 : .5; }
          f.hes -= dt; f.vx = 0;
          if (f.hes <= 0) { f.vx = sp * 1.05; f.vy = -690; f.ground = 0; }
        } else if (!(f.ground && r === ROOFS[2] && want > 0 && r.x1 - f.x < 30)) {
          f.vx += (want * sp - f.vx) * Math.min(1, dt * (f.ground ? 8 : 1));
          // niski komin przed nim: przeskakuje w biegu
          if (f.ground && want > 0 && CHIM.some(c => chH(c) < 100 && c.x - f.x > 20 && c.x - f.x < 60 && Math.abs(ROOFS[c.r].y - f.y) < 5)) { f.vy = -700; f.ground = 0; }
        } else f.vx = 0;
      }
      const xp = f.x, yp = f.y;
      f.x = blockX(xp, f.x + f.vx * dt, f.y);
      if (f.x !== xp + f.vx * dt && f.ground) { f.climb = (f.climb || 0) + dt; f.vx = 0; if (f.climb > .7) { f.vy = -740; f.ground = 0; f.climb = 0; } } // komin: chwila wspinaczki, potem wskakuje
      f.vy += G * dt; f.y += f.vy * dt;
      const top = f.vy >= 0 ? solidTop(f.x, yp, f.y) : null;
      if (top !== null) { f.y = top; f.vy = 0; f.ground = 1; } else if (f.ground && solidTop(f.x, f.y - 2, f.y + 2) === null) f.ground = 0;
      if (f.y > 760) { f.down = 2.4; f.st = 'run'; continue; }
      f.ph += dt * Math.abs(f.vx) / 24;
      if (Math.abs(f.x - S.x) < 34 && Math.abs(f.y - S.y) < 44) { fail('caught'); return true; }
    }
    // kule: lecą szybko, zatrzymują się na kominach i dachach
    for (const b of S.shots) {
      for (let k = 0; k < 4 && b.life > 0; k++) {
        b.x += b.vx * dt / 4; b.y += b.vy * dt / 4;
        if (Math.abs(b.x - S.x) < 15 && b.y < S.y - 8 && b.y > S.y - (S.crouch ? 46 : 112)) { b.life = 0; fail('shot'); return true; }
        const hit = CHIM.some(c => { const t = ROOFS[c.r].y - chH(c); return b.x > c.x && b.x < c.x + c.w && b.y > t; }) || ROOFS.some(r => b.x > r.x0 && b.x < r.x1 && b.y > r.y);
        if (hit) { b.life = 0; S.sparks.push({ x: b.x, y: b.y, t: .35 }); fx('knock'); }
      }
      b.life -= dt;
    }
    S.shots = S.shots.filter(b => b.life > 0); S.sparks.forEach(p => p.t -= dt); S.sparks = S.sparks.filter(p => p.t > 0);
    if (S.flash) { S.flash.t -= dt; if (S.flash.t <= 0) S.flash = null; }
    return false;
  }

  /* ---------- rysowanie ---------- */
  // Postacie rysowane tymi samymi kształtami co w scenach (ścieżki SVG z art.js / engine.js), w skali ~1/3.
  const P2 = {}, pp = d => P2[d] || (P2[d] = new Path2D(d));
  const fp = (d, c) => { g.fillStyle = c; g.fill(pp(d)); };
  const LOOK = {
    adam: { tr: '#a08c66', trB: '#7d6c4c', boot: '#3e2a18', sl: '#7a6844', slB: '#57492f', skin: '#d6a57c' },
    lena: { tr: '#4e5434', trB: '#3e4428', boot: '#3a2414', sl: '#c9b48a', slB: '#a8946a', skin: '#e0b090' },
    thug: { tr: '#22222a', trB: '#18181e', boot: '#0a0a0a', sl: '#3a3c42', slB: '#2c2e32', skin: '#d8b090' }
  };
  function leg(L, back, hx, thigh, knee) {
    g.save(); g.translate(hx, -150); g.rotate(thigh);
    g.strokeStyle = back ? L.trB : L.tr; g.lineCap = 'round'; g.lineWidth = 24;
    g.beginPath(); g.moveTo(0, 0); g.lineTo(0, 66); g.stroke();
    g.translate(0, 66); g.rotate(knee); g.lineWidth = 21; g.beginPath(); g.moveTo(0, 0); g.lineTo(0, 60); g.stroke();
    g.translate(0, 62); g.rotate(-thigh - knee); fp('M-13 -12 h24 q18 4 20 16 q0 9 -10 9 h-34z', L.boot);
    g.restore();
  }
  function arm(L, back, sx, up, el, hold) {
    g.save(); g.translate(sx, -252); g.rotate(up);
    g.strokeStyle = back ? L.slB : L.sl; g.lineCap = 'round'; g.lineWidth = 19;
    g.beginPath(); g.moveTo(0, 0); g.lineTo(0, 50); g.stroke();
    g.translate(0, 50); g.rotate(el); g.lineWidth = 17; g.beginPath(); g.moveTo(0, 0); g.lineTo(0, 44); g.stroke();
    g.fillStyle = L.skin; g.beginPath(); g.arc(0, 50, 9.5, 0, 7); g.fill();
    if (hold === 'gun') { g.translate(0, 52); g.rotate(-up - el); fp('M-4 -10 h34 v9 h-24 v12 h-10z', '#141414'); }
    g.restore();
  }
  function figure(kind, x, y, face, o = {}) {
    const L = LOOK[kind], s = o.s || .33, ph = o.ph || 0, run = Math.min(1, o.run || 0), sw = Math.sin(ph);
    let tA = sw * .62 * run, tB = -sw * .62 * run, kA = (.15 + Math.max(0, -Math.cos(ph)) * .9) * run, kB = (.15 + Math.max(0, Math.cos(ph)) * .9) * run;
    let aA = -sw * .75 * run, aB = sw * .75 * run, eA = -.25 - .7 * run, eB = -.25 - .7 * run, lean = .1 * run, drop = Math.abs(Math.cos(ph)) * 6 * run;
    if (o.air) { tA = -.75; kA = .95; tB = .35; kB = .55; aA = -1.9; eA = -.3; aB = .7; eB = -.5; lean = .15; drop = 0; }
    if (o.crouch) { tA = -1.35; kA = 2.25; tB = -1.05; kB = 2.15; aA = -.9; eA = -.6; aB = -.5; eB = -.9; lean = .6; drop = 62; }
    if (o.aim) { aA = -1.57; eA = 0; lean = -.05; }
    g.save(); g.translate(x, y); g.scale(face * s, s);
    g.fillStyle = 'rgba(0,0,0,.3)'; g.beginPath(); g.ellipse(0, 0, 50, 9, 0, 0, 7); g.fill();
    g.translate(0, drop);
    arm(L, 1, -4, aB, eB);
    leg(L, 1, -6, tB, kB);
    // tułów pochylony wokół bioder
    g.save(); g.translate(0, -150); g.rotate(lean); g.translate(0, 150);
    if (kind === 'adam') {
      fp('M-28 -264 Q0 -276 30 -264 L32 -150 H-30Z', '#d8c49a');
      fp('M-32 -266 L-10 -262 L-12 -142 H-36 Q-38 -210 -32 -266Z', '#665536'); fp('M32 -266 L14 -262 L16 -142 H36 Q38 -210 32 -266Z', '#7a6844');
      fp('M-34 -164 h70 v12 h-70z', '#3a2616'); g.strokeStyle = '#c9a24a'; g.lineWidth = 3; g.strokeRect(-2, -166, 12, 16);
      g.strokeStyle = '#4a3020'; g.lineWidth = 7; g.beginPath(); g.moveTo(-26, -264); g.lineTo(30, -170); g.stroke();
      fp('M16 -188 h40 q4 0 4 5 v32 q0 5 -5 5 h-38 q-5 0 -5 -5 v-32 q0 -5 4 -5z', '#7a5030'); fp('M14 -188 h46 v14 q-23 8 -46 0z', '#8a5e38');
      // zwinięty bicz u pasa
      g.strokeStyle = '#5a3a20'; g.lineWidth = 5; g.beginPath(); g.ellipse(-30, -138, 13, 9, 0, 0, 7); g.stroke();
      fp('M-2 -280 h14 v20 h-14z', '#c99670');
      fp('M-18 -290 Q-22 -318 2 -322 Q-14 -306 -12 -282z', '#3a2618');
      g.fillStyle = '#d6a57c'; g.beginPath(); g.ellipse(6, -296, 23, 27, 0, 0, 7); g.fill();
      fp('M-10 -290 Q-8 -266 10 -266 Q28 -268 30 -286 Q22 -276 10 -276 Q-2 -278 -10 -290z', '#4a3222'); fp('M27 -300 l8 11 -8 2z', '#c99670');
      g.fillStyle = '#2a1a10'; g.beginPath(); g.ellipse(20, -302, 2.8, 3.4, 0, 0, 7); g.fill();
      g.strokeStyle = '#3a2214'; g.lineWidth = 3; g.stroke(pp('M13 -313 q8 -4 14 0'));
      fp('M-18 -294 Q-22 -330 6 -328 Q30 -328 30 -304 Q20 -318 2 -316 Q-10 -314 -18 -294z', '#3a2618');
      g.fillStyle = '#7a5a38'; g.beginPath(); g.ellipse(4, -320, 50, 9, 0, 0, 7); g.fill();
      fp('M-22 -320 Q-22 -352 4 -355 Q30 -352 30 -320Z', '#9a7248'); fp('M-22 -328 H30 V-320 H-22Z', '#4a3020');
    } else if (kind === 'lena') {
      fp('M-34 -262 Q0 -276 34 -262 L32 -150 H-32z', '#c9b48a'); fp('M-6 -262 L0 -230 L6 -262', '#a8946a'); fp('M-32 -162 h64 v10 h-64z', '#4a3020');
      g.strokeStyle = '#5a3a20'; g.lineWidth = 7; g.beginPath(); g.moveTo(-30, -258); g.lineTo(26, -168); g.stroke();
      fp('M14 -190 h40 q4 0 4 4 v34 q0 4 -4 4 h-40 q-4 0 -4 -4 v-34 q0 -4 4 -4z', '#8a5a32'); fp('M18 -194 h30 v8 h-30z', '#f1e2bd');
      fp('M-8 -282 h16 v22 h-16z', '#e0b090');
      g.fillStyle = '#e6b896'; g.beginPath(); g.ellipse(4, -306, 24, 28, 0, 0, 7); g.fill();
      fp('M-22 -300 Q-26 -338 4 -340 Q34 -338 30 -300 Q26 -322 4 -324 Q-14 -324 -22 -300z', '#8a3a1a'); g.fillStyle = '#8a3a1a'; g.beginPath(); g.arc(-18, -336, 13, 0, 7); g.fill();
      g.fillStyle = '#2a1a10'; g.beginPath(); g.ellipse(18, -308, 3, 3.6, 0, 0, 7); g.fill();
      g.strokeStyle = '#3a2a1a'; g.lineWidth = 2; g.beginPath(); g.arc(18, -308, 8, 0, 7); g.stroke();
      fp('M14 -292 q7 4 12 0 q-6 3 -12 0z', '#8a3a2a');
    } else {
      fp('M-40 -266 Q0 -280 40 -266 L46 -96 H-46z', '#3a3c42'); g.strokeStyle = '#2a2c30'; g.lineWidth = 3; g.beginPath(); g.moveTo(0, -264); g.lineTo(0, -100); g.stroke();
      fp('M-14 -266 L0 -236 L14 -266', '#1a1a1e');
      fp('M-8 -284 h16 v20 h-16z', '#d8b090');
      g.fillStyle = '#e0b898'; g.beginPath(); g.ellipse(4, -304, 23, 26, 0, 0, 7); g.fill();
      g.fillStyle = '#1a0a0a'; g.beginPath(); g.arc(16, -304, 2.6, 0, 7); g.fill(); g.strokeStyle = '#3a2a1a'; g.lineWidth = 3; g.stroke(pp('M8 -313 l12 3'));
      fp('M-40 -320 Q4 -312 48 -320 Q4 -330 -40 -320z', '#18181c'); fp('M-20 -322 Q-20 -352 4 -354 Q28 -352 28 -322z', '#24242a');
    }
    g.restore();
    leg(L, 0, 8, tA, kA);
    arm(L, 0, 6, aA, eA, o.aim ? 'gun' : kind === 'thug' && o.gun ? 'gun' : null);
    g.restore();
  }
  function draw() {
    g.setTransform(1, 0, 0, 1, 0, 0);
    const sky = g.createLinearGradient(0, 0, 0, CH); sky.addColorStop(0, '#0a0e1a'); sky.addColorStop(1, '#2a3448'); g.fillStyle = sky; g.fillRect(0, 0, CW, CH);
    const cx = S.camX;
    // daleka zabudowa (paralaksa)
    g.fillStyle = '#141a26'; for (let i = 0; i < 30; i++) { const x = i * 190 - (cx * .3) % 190 - 190, h = 140 + ((i * 53) % 120); g.fillRect(x, 470 - h, 150, h + 300); }
    g.save(); g.translate(-cx, 0);
    // latarki z dołu
    BEAMS().forEach(b => { const a = beamDir(b, S.t); const gr = g.createRadialGradient(b.x, 760, 10, b.x, 760, 760); gr.addColorStop(0, 'rgba(255,240,180,.35)'); gr.addColorStop(1, 'rgba(255,240,180,0)'); g.fillStyle = gr; g.beginPath(); g.moveTo(b.x, 760); g.arc(b.x, 760, 760, a - .09, a + .09); g.closePath(); g.fill(); });
    // dachy
    ROOFS.forEach((r, i) => {
      g.fillStyle = '#2a201a'; g.fillRect(r.x0, r.y, r.x1 - r.x0, CH - r.y + 40);
      g.fillStyle = '#4a3428'; g.fillRect(r.x0, r.y, r.x1 - r.x0, 14);
      for (let x = r.x0 + 10; x < r.x1; x += 34) { g.fillStyle = '#3a2a20'; g.fillRect(x, r.y + 16, 28, 10); }
      for (let y = r.y + 70; y < CH; y += 90) for (let x = r.x0 + 40; x < r.x1 - 40; x += 120) { g.fillStyle = (x + y + i) % 3 ? '#3a3a30' : '#c8a050'; g.globalAlpha = .6; g.fillRect(x, y, 40, 50); g.globalAlpha = 1; }
    });
    CHIM.forEach(c => { const h = chH(c), y = ROOFS[c.r].y - h; g.fillStyle = '#5a3426'; g.fillRect(c.x, y, c.w, h); g.fillStyle = '#3a2018'; g.fillRect(c.x - 4, y, c.w + 8, 10); g.fillStyle = 'rgba(180,180,190,.15)'; g.beginPath(); g.arc(c.x + c.w / 2, y - 20 - (S.t * 20 % 30), 14, 0, 7); g.fill(); });
    // wartownik na drugim dachu
    if (O.guard) { const oy = ROOFS[1].y - 60; const gr = g.createRadialGradient(GUARD.x, oy, 5, GUARD.x, oy, 300); gr.addColorStop(0, 'rgba(255,240,180,.4)'); gr.addColorStop(1, 'rgba(255,240,180,0)'); g.fillStyle = gr; g.beginPath(); g.moveTo(GUARD.x, oy); g.arc(GUARD.x, oy, 300, GUARD.dir - .2, GUARD.dir + .2); g.closePath(); g.fill();
      g.save(); g.translate(GUARD.x, ROOFS[1].y); g.scale(-1, 1); g.fillStyle = '#3a3c42'; g.fillRect(-12, -88, 26, 50); g.fillStyle = '#22222a'; g.fillRect(-10, -40, 9, 40); g.fillRect(3, -40, 9, 40); g.fillStyle = '#e0b898'; g.beginPath(); g.arc(1, -98, 11, 0, 7); g.fill(); g.fillStyle = '#18181c'; g.fillRect(-14, -110, 30, 6); g.fillStyle = '#fff4c0'; g.beginPath(); g.arc(20, -62, 6, 0, 7); g.fill(); g.restore(); }
    // nabrzeże, woda, barka
    const ex = ROOFS[2].x1; g.fillStyle = '#1e2430'; g.fillRect(ex, 560, 2000, 30);
    g.fillStyle = '#0e1a24'; g.fillRect(ex, WATER - 30, 2400, CH); g.strokeStyle = 'rgba(90,130,160,.4)'; g.lineWidth = 2; for (let i = 0; i < 12; i++) { g.beginPath(); g.moveTo(ex + i * 120 + (S.t * 30) % 120, WATER - 10 + (i % 3) * 18); g.lineTo(ex + i * 120 + 60 + (S.t * 30) % 120, WATER - 10 + (i % 3) * 18); g.stroke(); }
    { const bx = bargeX(), w = BARGE_W(); g.fillStyle = '#2a2018'; g.beginPath(); g.moveTo(bx - 20, BARGE_Y); g.lineTo(bx + w + 20, BARGE_Y); g.lineTo(bx + w, WATER + 8); g.lineTo(bx, WATER + 8); g.fill(); g.fillStyle = '#111'; g.beginPath(); g.moveTo(bx + 10, BARGE_Y); g.quadraticCurveTo(bx + w / 2, BARGE_Y - 40, bx + w - 10, BARGE_Y); g.fill(); g.fillStyle = '#ffe6a8'; g.beginPath(); g.arc(bx + w, BARGE_Y - 20, 5, 0, 7); g.fill(); }
    if (S.splash) { g.fillStyle = 'rgba(200,220,240,.6)'; for (let i = 0; i < 8; i++) { g.beginPath(); g.arc(S.x + (i - 4) * 10, WATER - 10 - (i % 3) * 14, 6, 0, 7); g.fill(); } }
    // właz na pierwszym dachu
    g.fillStyle = '#1a120e'; g.fillRect(-150, ROOFS[0].y - 16, 60, 16); g.fillStyle = '#3a2a20'; g.fillRect(-156, ROOFS[0].y - 22, 72, 7);
    // pościg
    for (const f of S.foes) {
      if (f.down > 0) continue;
      if (f.st === 'aim') {
        const ox = f.x + 34 * f.face, oy = f.y - 78, lock = f.aimT <= .28;
        g.strokeStyle = lock ? 'rgba(255,60,40,.9)' : `rgba(255,90,60,${.25 + .25 * Math.sin(S.t * 30)})`; g.lineWidth = lock ? 3 : 2; g.setLineDash([10, 8]);
        g.beginPath(); g.moveTo(ox, oy); g.lineTo(ox + (f.ax - ox) * 1.6, oy + (f.ay - oy) * 1.6); g.stroke(); g.setLineDash([]);
        g.fillStyle = '#ffdf80'; g.font = '700 26px Cinzel, serif'; g.textAlign = 'center'; g.fillText('!', f.x, f.y - 135);
      }
      figure('thug', f.x, f.y, f.face, { ph: f.ph, run: f.ground ? Math.abs(f.vx) / 300 : 0, air: !f.ground, aim: f.st === 'aim', gun: f.kind === 'gun' });
    }
    // bohaterowie
    if (!S.splash) figure('lena', S.lena.x, S.lena.y, 1, { ph: S.t * 12, run: S.mode === 'run' ? .8 : 0 });
    if (!S.splash) figure('adam', S.x, S.y, S.face, { ph: S.ph, run: S.ground ? S.run : 0, air: !S.ground, crouch: S.crouch });
    // kule i iskry
    g.strokeStyle = '#ffe08a'; g.lineWidth = 3; for (const b of S.shots) { g.beginPath(); g.moveTo(b.x, b.y); g.lineTo(b.x - b.vx * .02, b.y - b.vy * .02); g.stroke(); }
    if (S.flash) { g.fillStyle = 'rgba(255,220,120,.9)'; g.beginPath(); g.arc(S.flash.x, S.flash.y, 16, 0, 7); g.fill(); }
    g.fillStyle = '#ffd070'; for (const p of S.sparks) for (let k = 0; k < 5; k++) { g.beginPath(); g.arc(p.x + Math.cos(k * 1.3) * (1 - p.t / .35) * 22, p.y - Math.abs(Math.sin(k * 1.3)) * (1 - p.t / .35) * 18, 2.5, 0, 7); g.fill(); }
    // wskaźnik skoku przy krawędzi
    const r = roofAt(S.x); if (r && S.ground && r.x1 - S.x < 160 && r.x1 - S.x > 0) { g.fillStyle = 'rgba(255,233,176,.8)'; g.font = '700 20px Cinzel, serif'; g.textAlign = 'center'; g.fillText(S.run > .85 ? 'SKACZ!' : 'rozpędź się…', S.x, S.y - 140); }
    g.restore();
    // deszcz i mgła
    g.strokeStyle = 'rgba(200,210,230,.28)'; g.lineWidth = 1.5;
    for (let i = 0; i < 90; i++) { const x = (i * 173 + S.t * 90) % CW, y = (i * 97 + S.t * 760) % CH; g.beginPath(); g.moveTo(x, y); g.lineTo(x - 4, y + 16); g.stroke(); }
    g.fillStyle = 'rgba(140,150,165,.12)'; g.fillRect(0, 520, CW, 200);
  }
  function stop() {
    cancelAnimationFrame(raf); S = null; keys = {};
    if ($r('roof')) { $r('roof').hidden = true; $r('rfMenu').hidden = true; $r('rfLena').hidden = true; }
    $('panel').classList.remove('racing'); $('hero').style.display = ''; $('roomTitle').style.opacity = '';
  }
  return { start, stop, get active() { return !!S; }, _state: () => S, _tick: dt => { if (S) update(dt); if (S) draw(); }, _keys: () => keys, _jump: jump, _go: go };
})();
