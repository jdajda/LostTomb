/* =====================================================================
   UCIECZKA Z KOMORY — etap zręcznościowy części IV.
   Widok z góry, płótno 1280×720 (jak w korytarzu skorpionów).
   Komora się zawala: z sufitu spadają kamienie (cień na ziemi ostrzega,
   gdzie uderzą), przejścia co chwilę zasypuje strumień piasku, a spanikowani
   żołnierze Strassa biegają po salach i blokują drogę. Dominika biegnie przodem.
   Strzałki / WASD — ruch (albo przytrzymaj kursor), P / Esc — pauza.
   ===================================================================== */
const ESCAPE = (() => {
  const CW = 1280, CH = 720, T = 40, GW = 31, GH = 17, OX = 20, OY = 20;
  // dolne pasmo: komora → korytarz → sala → korytarz → szyb w górę → górne pasmo na zachód → wyjście
  const ROOMS_ = [[1, 10, 6, 15], [7, 13, 12, 14], [13, 10, 20, 15], [21, 13, 26, 14], [27, 10, 29, 15],
    [28, 5, 29, 9], [14, 1, 29, 4], [10, 2, 13, 3], [5, 1, 9, 5], [6, 6, 7, 8]];
  const START = [3.5, 12.5], CP = [28.5, 4.4];
  const EXIT = { x1: 6, x2: 7, y: 8 };                       // schody na powierzchnię
  // ścieżka Dominiki (punkty pośrednie)
  const PATH = [[3.5, 12.5], [6.5, 13.5], [12.5, 13.5], [16.5, 12.5], [20.5, 13.5], [26.5, 13.5], [28.5, 12.5], [28.5, 7], [28.5, 3], [24, 2.5], [18, 2.5], [14, 2.5], [10.5, 2.5], [7, 3], [6.5, 5.5], [6.5, 8.5]];
  // strumienie piasku: prostokąty w kafelkach, okres i faza (sypie się przez `on` sekund)
  const CURTAINS = [{ r: [10, 13, 10, 14], per: 3.2, on: 1.5, ph: 0 }, { r: [28, 7, 29, 7], per: 3.6, on: 1.8, ph: 1.2 },
    { r: [21, 1, 21, 4], per: 3.0, on: 1.5, ph: .4 }, { r: [12, 2, 12, 3], per: 2.8, on: 1.3, ph: 2 }];
  // spanikowani żołnierze: ścieżki tam i z powrotem
  const SOLD = [{ a: [14, 11], b: [19.5, 14.5], sp: 3.2 }, { a: [19.5, 10.5], b: [14, 14.5], sp: 2.7 },
    { a: [15, 1.5], b: [20, 3.5], sp: 3 }, { a: [24.5, 1.5], b: [24.5, 4], sp: 2.2 }];
  const grid = Array.from({ length: GH }, () => Array(GW).fill(1));
  ROOMS_.forEach(([x1, y1, x2, y2]) => { for (let y = y1; y <= y2; y++) for (let x = x1; x <= x2; x++) grid[y][x] = 0; });
  const hash = n => { const s = Math.sin(n * 127.1 + 311.7) * 43758.5453; return s - Math.floor(s); };

  let S = null, cv, g, dk, dg, raf = 0, keys = {}, onWin = null, ptr = null, last = 0, easy = false;
  const $e = id => document.getElementById(id);

  function curtainOn(c, t) { return ((t + c.ph) % c.per) < c.on; }
  function inRect(x, y, r) { return x >= r[0] && x <= r[2] && y >= r[1] && y <= r[3]; }
  function wall(x, y) {
    if (x < 0 || y < 0 || x >= GW || y >= GH || grid[y][x] === 1) return true;
    return !!S && CURTAINS.some(c => curtainOn(c, S.t) && inRect(x, y, c.r));
  }

  function build() {
    if ($e('esc')) return;
    $('scene').insertAdjacentHTML('beforeend', `<div id="esc" hidden>
      <canvas id="ec" width="${CW}" height="${CH}"></canvas>
      <div class="rhud"><div><div class="rlab">Siły</div><div class="rhp" id="eHp"></div></div><div class="stip" id="eTip">Uciekaj! Patrz na cienie — tam spadną kamienie.</div><div></div></div>
      <div class="rlena" id="eLena" hidden><svg viewBox="0 0 100 100" id="ePort"></svg><span id="eSay"></span></div>
      <div class="overlay" id="eMenu" hidden><div class="card" id="eCard"></div></div>
    </div>`);
    cv = $e('ec'); g = cv.getContext('2d');
    dk = document.createElement('canvas'); dk.width = CW; dk.height = CH; dg = dk.getContext('2d');
    const toTile = e => { const r = cv.getBoundingClientRect(); return [((e.clientX - r.left) / r.width * CW - OX) / T, ((e.clientY - r.top) / r.height * CH - OY) / T]; };
    cv.onpointerdown = e => { ptr = toTile(e); cv.setPointerCapture(e.pointerId); };
    cv.onpointermove = e => { if (ptr) ptr = toTile(e); };
    cv.onpointerup = cv.onpointercancel = () => { ptr = null; };
  }
  const KM = { ArrowLeft: 'l', KeyA: 'l', ArrowRight: 'r', KeyD: 'r', ArrowUp: 'u', KeyW: 'u', ArrowDown: 'd', KeyS: 'd' };
  addEventListener('keydown', e => { if (!S) return; if (KM[e.code]) { keys[KM[e.code]] = 1; e.preventDefault(); } if ((e.code === 'KeyP' || e.code === 'Escape') && S.mode === 'run') pause(); });
  addEventListener('keyup', e => { if (KM[e.code]) keys[KM[e.code]] = 0; });
  document.addEventListener('visibilitychange', () => { if (document.hidden && S && S.mode === 'run') pause(); });

  function start(cb) {
    build(); onWin = cb; easy = false;
    $e('esc').hidden = false; $('panel').classList.add('racing');
    $('sentence').textContent = 'Ucieczka z komory';
    $('dtext').textContent = 'Strzałki / WASD — ruch (albo przytrzymaj kursor na scenie) · P — pauza. Omijaj cienie spadających kamieni, przeczekaj strumienie piasku, nie wpadnij na żołnierzy.';
    A.setMood('action'); A.setAmb('torch');
    reset(true);
    menu(`<h2>Komora się zawala!</h2>
      <p>Mechanizm luster ruszył i grobowiec Amenhotepa sam się zamyka. Z sufitu lecą kamienie, przejścia zasypuje piasek, a żołnierze Strassa biegają w panice.</p>
      <p><b>Sterowanie:</b> strzałki lub W A S D, albo przytrzymaj kursor czy palec na scenie. P — pauza.</p>
      <p><b>Ciemny, rosnący cień</b> na ziemi pokazuje, gdzie za chwilę uderzy kamień. <b>Strumień piasku</b> sypie się falami — przejdź, kiedy ustanie. Dominika biegnie przodem i pokazuje drogę.</p>
      <div class="row"><button class="main" id="eGo">Biegiem!</button></div>`);
    $e('eGo').onclick = go;
    cancelAnimationFrame(raf); last = performance.now(); raf = requestAnimationFrame(loop);
  }
  function reset(fresh) {
    const cp = !fresh && S ? S.cp : START.slice();
    S = { mode: 'menu', x: cp[0], y: cp[1], dir: 0, cp, hp: easy ? 6 : 4, max: easy ? 6 : 4, inv: 0, t: 0, walk: 0, hits: !fresh && S ? S.hits : 0,
      rocks: [], rubble: !fresh && S ? S.rubble : [], dust: [], nextRock: 1.2, shake: 0, stun: 0, said: !fresh && S ? S.said : {},
      lena: { x: cp[0] + .6, y: cp[1], i: 0, walk: 0 }, so: SOLD.map((d, i) => ({ ...d, p: hash(i + 9), x: 0, y: 0 })) };
    S.lena.i = nearestIdx(cp[0], cp[1]);
    drawHp();
  }
  function menu(html) { $e('eCard').innerHTML = html; $e('eMenu').hidden = false; const b = $e('eCard').querySelector('button.main'); if (b) b.focus(); }
  function go() { $e('eMenu').hidden = true; A.init(); S.mode = 'run'; fx('rumble'); if (!S.said.start) { S.said.start = 1; lena('Za mną, Adamie! Trzymaj skarabeusza i nie patrz w górę — patrz na cienie!', 'f'); } }
  function pause() {
    S.mode = 'pause';
    menu(`<h2>Pauza</h2><div class="row"><button class="main" id="eRes">Dalej</button><button id="eEasy">${easy ? 'Normalny tryb' : 'Spokojniej (więcej sił, mniej kamieni)'}</button></div>`);
    $e('eRes').onclick = () => { $e('eMenu').hidden = true; S.mode = 'run'; };
    $e('eEasy').onclick = () => { easy = !easy; reset(); go(); };
  }
  function fail() {
    S.mode = 'fail'; fx('slam'); mistakes++; stats();
    menu(`<h2>Przysypany!</h2><div class="rline"><svg viewBox="0 0 100 100">${PORTRAIT.lena('f')}</svg><p><b>Dominika:</b> Adamie! Daj rękę… Wyciągam cię. Jeszcze raz — i tym razem patrz pod nogi!</p></div>
      <p>${S.cp === START ? 'Wracasz do komory.' : 'Wracasz do szybu w połowie drogi.'}</p>
      <div class="row"><button class="main" id="eRe">Biegnę dalej</button>${!easy ? '<button id="eEasy">Spokojniej (łatwiej)</button>' : ''}</div>`);
    $e('eRe').onclick = () => { reset(); go(); };
    if ($e('eEasy')) $e('eEasy').onclick = () => { easy = true; reset(); go(); };
  }
  function lena(text, ex = 'n') {
    $e('ePort').innerHTML = PORTRAIT.lena(ex); $e('eSay').innerHTML = `<b>Dominika:</b> ${text}`;
    const b = $e('eLena'); b.hidden = false; placeLena(true); b.onclick = () => { clearTimeout(b._t); b.hidden = true; }; clearTimeout(b._t); b._t = setTimeout(() => b.hidden = true, Math.max(3000, text.length * 60));
  }
  // dymek Dominiki zawsze w rogu po przeciwnej stronie ekranu niż bohaterowie
  function placeLena(force) {
    const b = $e('eLena'); if (!S || !b || (b.hidden && !force)) return;
    const px = (OX + S.x * T) / CW, py = (OY + S.y * T) / CH, o = force || !b._k ? '' : b._k;
    // próg: dymek zmienia stronę dopiero, gdy bohater wyraźnie minie środek ekranu
    const h = o[0] === 'R' ? (px < .6 ? 'R' : 'L') : o[0] === 'L' ? (px > .4 ? 'L' : 'R') : px < .5 ? 'R' : 'L';
    const v = o[1] === 'B' ? (py < .6 ? 'B' : 'T') : o[1] === 'T' ? (py > .4 ? 'T' : 'B') : py < .5 ? 'B' : 'T', k = h + v;
    if (b._k === k) return; b._k = k;
    Object.assign(b.style, { left: k[0] === 'L' ? '2%' : 'auto', right: k[0] === 'R' ? '2%' : 'auto', top: k[1] === 'T' ? '14%' : 'auto', bottom: k[1] === 'B' ? '4%' : 'auto', maxWidth: '46%' });
  }
  function drawHp() { if (S) $e('eHp').innerHTML = Array.from({ length: S.max }, (_, i) => `<i class="${i < S.hp ? 'on' : ''}"></i>`).join(''); }
  function nearestIdx(x, y) { let b = 0, bd = 1e9; PATH.forEach((p, i) => { const d = Math.hypot(p[0] - x, p[1] - y); if (d < bd) { bd = d; b = i; } }); return b; }

  /* ---------- logika ---------- */
  function loop(now) {
    const dt = Math.max(0, Math.min(.05, (now - last) / 1000)); last = Math.max(last, now);
    if (S) update(dt); if (S) draw();
    if (S) raf = requestAnimationFrame(loop);
  }
  const R = .28;
  function free(x, y) { return !wall(Math.floor(x - R), Math.floor(y - R)) && !wall(Math.floor(x + R), Math.floor(y - R)) && !wall(Math.floor(x - R), Math.floor(y + R)) && !wall(Math.floor(x + R), Math.floor(y + R)); }
  function hurt(text) {
    S.hp--; S.hits++; S.inv = 1.4; S.shake = .45; drawHp(); A.sfx('bad');
    if (S.hp <= 0) return fail(), true;
    lena(text, 'f'); return false;
  }
  function spawnRock() {
    // część kamieni celuje tam, dokąd biegnie gracz; reszta spada przypadkiem w pobliżu
    const aim = Math.random() < (easy ? .35 : .45);
    for (let k = 0; k < 12; k++) {
      const vx = (keys.r ? 1 : 0) - (keys.l ? 1 : 0), vy = (keys.d ? 1 : 0) - (keys.u ? 1 : 0);
      const x = aim ? S.x + vx * 1.2 + (Math.random() - .5) * .8 : S.x + (Math.random() - .5) * 7;
      const y = aim ? S.y + vy * 1.2 + (Math.random() - .5) * .8 : S.y + (Math.random() - .5) * 5;
      const tx = Math.floor(x), ty = Math.floor(y);
      if (tx < 0 || ty < 0 || tx >= GW || ty >= GH || grid[ty][tx]) continue;
      if (Math.hypot(x - S.cp[0], y - S.cp[1]) < 1 && S.t < 2) continue;
      S.rocks.push({ x, y, t: 0, warn: easy ? 1.3 : 1.2, r: .42 + Math.random() * .18 }); return;
    }
  }
  function update(dt) {
    placeLena();
    S.t += dt; S.inv = Math.max(0, S.inv - dt); S.shake = Math.max(0, S.shake - dt); S.stun = Math.max(0, S.stun - dt);
    S.dust = S.dust.filter(d => (d.t += dt) < d.life);
    // żołnierze biegają w panice
    S.so.forEach(s => { const len = Math.hypot(s.b[0] - s.a[0], s.b[1] - s.a[1]), per = len / s.sp * 2, ph = ((S.t / per + s.p) % 1 + 1) % 1, k = ph < .5 ? ph * 2 : 2 - ph * 2;
      s.x = s.a[0] + (s.b[0] - s.a[0]) * k; s.y = s.a[1] + (s.b[1] - s.a[1]) * k; s.dir = Math.atan2(s.b[1] - s.a[1], s.b[0] - s.a[0]) + (ph < .5 ? 0 : Math.PI); });
    if (S.mode !== 'run') return;
    // ruch
    let mx = (keys.r ? 1 : 0) - (keys.l ? 1 : 0), my = (keys.d ? 1 : 0) - (keys.u ? 1 : 0);
    if (!mx && !my && ptr) { const dx = ptr[0] - S.x, dy = ptr[1] - S.y, d = Math.hypot(dx, dy); if (d > .2) { mx = dx / d; my = dy / d; } }
    const m = Math.hypot(mx, my);
    if (m && S.stun <= 0) {
      mx /= m; my /= m; const sp = 3.3 * dt;
      if (free(S.x + mx * sp, S.y)) S.x += mx * sp;
      if (free(S.x, S.y + my * sp)) S.y += my * sp;
      S.dir = Math.atan2(my, mx); S.walk += dt * 10;
      if (Math.floor(S.walk / Math.PI) !== Math.floor((S.walk - dt * 10) / Math.PI)) fx('stepStone');
    }
    // strumień piasku zaczyna się sypać na gracza — zepchnij go z kafelka
    if (!free(S.x, S.y)) {
      for (const [dx, dy] of [[-1, 0], [1, 0], [0, -1], [0, 1]]) if (free(S.x + dx * .7, S.y + dy * .7)) { S.x += dx * .7; S.y += dy * .7; break; }
      if (!S.said.sand) { S.said.sand = 1; lena('Piasek! Odczekaj, aż przestanie się sypać, i dopiero wtedy przebiegnij!', 'f'); }
    }
    // spadające kamienie
    S.nextRock -= dt;
    const rate = (easy ? 1.15 : .92) - Math.min(.2, S.t / 200);
    if (S.nextRock <= 0) { spawnRock(); if (!easy && Math.random() < .22) spawnRock(); S.nextRock = rate * (.7 + Math.random() * .6); }
    for (const r of S.rocks) {
      r.t += dt;
      if (!r.hit && r.t >= r.warn) {
        r.hit = 1; fx('stepStone'); A.sfx('click'); S.shake = Math.max(S.shake, .15);
        S.rubble.push({ x: r.x, y: r.y, r: r.r, s: Math.random() * 9 });
        for (let i = 0; i < 8; i++) S.dust.push({ x: r.x, y: r.y, vx: (Math.random() - .5) * 2.4, vy: (Math.random() - .5) * 2.4, t: 0, life: .6 + Math.random() * .4 });
        if (Math.hypot(r.x - S.x, r.y - S.y) < r.r + .18 && S.inv <= 0) { if (hurt(['Uważaj! Kamień!', 'Adamie! Patrz na cienie!', 'Jeszcze trochę! Trzymaj się!'][S.hits % 3])) return; }
      }
    }
    S.rocks = S.rocks.filter(r => r.t < r.warn + .25);
    if (S.rubble.length > 70) S.rubble.shift();
    // zderzenie z żołnierzem — odepchnięcie i chwilowe ogłuszenie
    for (const s of S.so) {
      const d = Math.hypot(s.x - S.x, s.y - S.y);
      if (d < .62 && S.stun <= 0) {
        const k = Math.max(.01, d), nx = (S.x - s.x) / k, ny = (S.y - s.y) / k;
        for (let st = 1.1; st > 0; st -= .1) if (free(S.x + nx * st, S.y + ny * st)) { S.x += nx * st; S.y += ny * st; break; }
        S.stun = .45; S.shake = .2; A.sfx('click');
        if (!S.said.sold) { S.said.sold = 1; lena('Żołnierze uciekają na oślep! Nie wchodź im w drogę!', 'f'); }
      }
    }
    // Dominika biegnie dwa punkty przed graczem
    const tgtI = Math.min(PATH.length - 1, nearestIdx(S.x, S.y) + 2);
    if (tgtI > S.lena.i) S.lena.i = tgtI;
    const tp = PATH[S.lena.i], L = S.lena, ld = Math.hypot(tp[0] - L.x, tp[1] - L.y);
    if (ld > .1) { const sp = Math.min(ld, 3.6 * dt); L.x += (tp[0] - L.x) / ld * sp; L.y += (tp[1] - L.y) / ld * sp; L.dir = Math.atan2(tp[1] - L.y, tp[0] - L.x); L.walk += dt * 10; }
    // punkt kontrolny w szybie
    if (S.cp === START && S.y < 5.5 && S.x > 27) { S.cp = CP; fx('fire'); $e('eTip').textContent = 'Połowa drogi! Tu wrócisz, jeśli coś cię przysypie.'; lena('Dobrze! Teraz na zachód, górnym korytarzem — tam są schody na powierzchnię!', 'h'); }
    if (!S.said.top && S.y < 4 && S.x < 22) { S.said.top = 1; lena('Czujesz ten powiew? Świeże powietrze! Już blisko!', 'h'); }
    // wyjście
    if (S.x >= EXIT.x1 && S.x <= EXIT.x2 + 1 && S.y > EXIT.y + .2 && S.y < EXIT.y + 1) win();
  }
  function win() {
    S.mode = 'win'; fx('solve');
    menu(`<div class="rline"><svg viewBox="0 0 100 100">${PORTRAIT.lena('h')}</svg><p><b>Dominika:</b> Schody! Widać niebo… Adamie, wychodzimy — świta!</p></div><div class="row"><button class="main" id="eEnd">Na powierzchnię</button></div>`);
    $e('eEnd').onclick = () => { const r = { hits: S.hits }; stop(); fx('rumble'); onWin && onWin(r); };
  }
  function stop() {
    cancelAnimationFrame(raf); S = null; keys = {}; ptr = null;
    if ($e('esc')) { $e('esc').hidden = true; $e('eMenu').hidden = true; $e('eLena').hidden = true; }
    $('panel').classList.remove('racing');
  }

  /* ---------- rysowanie ---------- */
  const EL = (x, y, rx, ry, c, rot = 0) => { g.fillStyle = c; g.beginPath(); g.ellipse(x, y, Math.max(.1, rx), Math.max(.1, ry), rot, 0, 7); g.fill(); };
  const P = (x, y) => [OX + x * T, OY + y * T];
  function drawMap() {
    g.fillStyle = '#140c06'; g.fillRect(0, 0, CW, CH);
    for (let y = 0; y < GH; y++) for (let x = 0; x < GW; x++) {
      const [px, py] = P(x, y), h = hash(x * 31 + y * 7);
      if (!grid[y][x]) {
        g.fillStyle = `hsl(36, ${30 + h * 10}%, ${34 + h * 7}%)`; g.fillRect(px, py, T, T);
        g.strokeStyle = 'rgba(30,18,8,.4)'; g.lineWidth = 1.5; g.strokeRect(px + .75, py + .75, T - 1.5, T - 1.5);
        if (h > .75) { g.strokeStyle = 'rgba(30,18,8,.4)'; g.beginPath(); g.moveTo(px + 4, py + 8 + h * 12); g.lineTo(px + 18, py + 20); g.lineTo(px + 34, py + 12 + h * 14); g.stroke(); }
      } else {
        g.fillStyle = '#33220f'; g.fillRect(px, py, T, T);
        if (y + 1 < GH && !grid[y + 1][x]) { const gr = g.createLinearGradient(0, py + T - 14, 0, py + T); gr.addColorStop(0, '#8a6a3a'); gr.addColorStop(1, '#5e4224'); g.fillStyle = gr; g.fillRect(px, py + T - 14, T, 14);
          if (h > .5) { g.fillStyle = ['#c84a2a', '#2a6a8a', '#e0c070'][Math.floor(h * 30) % 3]; g.fillRect(px + 8, py + T - 11, 5, 8); g.fillRect(px + 24, py + T - 11, 5, 8); } }
      }
    }
    // komora Amenhotepa: sarkofag i pusty piedestał
    { const [px, py] = P(2, 10.6); g.fillStyle = '#7a2a20'; g.fillRect(px, py, 2.6 * T, 1.2 * T); g.strokeStyle = '#e0b050'; g.lineWidth = 2; g.strokeRect(px + 6, py + 6, 2.6 * T - 12, 1.2 * T - 12);
      const [qx, qy] = P(5.2, 14.2); g.fillStyle = '#8a6a3a'; g.fillRect(qx - 14, qy - 14, 28, 28); g.fillStyle = '#d4a83a'; g.fillRect(qx - 16, qy - 16, 32, 5); }
    // gruz po kamieniach
    S.rubble.forEach(r => { const [px, py] = P(r.x, r.y); for (let i = 0; i < 4; i++) EL(px + Math.cos(r.s + i * 1.7) * r.r * 18, py + Math.sin(r.s + i * 2.1) * r.r * 12, r.r * 12 - i * 2, r.r * 9 - i * 2, i % 2 ? '#6a5236' : '#8a6e4a', r.s); });
    // schody na powierzchnię
    { const [px, py] = P(EXIT.x1, EXIT.y); for (let i = 0; i < 4; i++) { g.fillStyle = `hsl(40, 35%, ${44 + i * 9}%)`; g.fillRect(px, py + i * 10, 2 * T, 10); }
      const gr = g.createLinearGradient(0, py, 0, py + T); gr.addColorStop(0, 'rgba(255,230,170,0)'); gr.addColorStop(1, 'rgba(255,230,170,.75)'); g.fillStyle = gr; g.fillRect(px, py, 2 * T, T); }
    // strumienie piasku
    CURTAINS.forEach((c, i) => {
      const on = curtainOn(c, S.t), soon = !on && ((S.t + c.ph) % c.per) > c.per - .6;
      const [x1, y1] = P(c.r[0], c.r[1]), w = (c.r[2] - c.r[0] + 1) * T, h = (c.r[3] - c.r[1] + 1) * T;
      if (on) { g.fillStyle = 'rgba(214,170,100,.92)'; g.fillRect(x1, y1, w, h); g.fillStyle = 'rgba(250,220,160,.8)';
        for (let k = 0; k < 18; k++) { const sx = x1 + hash(k + i * 50) * w, sy = y1 + ((S.t * 260 + k * 37) % h); g.fillRect(sx, sy, 2, 9); } }
      else { g.fillStyle = soon ? 'rgba(214,170,100,.45)' : 'rgba(214,170,100,.18)'; g.fillRect(x1, y1, w, h); }
      // kopczyk piasku u podnóża
      EL(x1 + w / 2, y1 + h / 2, w / 2.2, h / 2.2, 'rgba(200,150,80,.35)');
    });
    // cienie spadających kamieni (rosną do momentu uderzenia)
    S.rocks.forEach(r => { const [px, py] = P(r.x, r.y), k = Math.min(1, r.t / r.warn);
      if (!r.hit) { EL(px, py, r.r * T * (.3 + .7 * k), r.r * T * .7 * (.3 + .7 * k), `rgba(0,0,0,${.25 + .45 * k})`);
        if (k > .55) { const fy = py - (1 - k) * 260; EL(px, fy, r.r * T * .8, r.r * T * .65, '#7a5e3c'); EL(px - 4, fy - 4, r.r * T * .4, r.r * T * .3, '#a88a5e'); } }
      else EL(px, py, r.r * T * 1.4, r.r * T * 1.1, 'rgba(230,200,150,.35)'); });
  }
  function person(x, y, dir, walk, kind) {
    const [px, py] = P(x, y), b = Math.sin(walk) * 2;
    g.save(); g.translate(px, py); EL(2, 4, 13, 9, 'rgba(0,0,0,.35)'); g.rotate(dir - Math.PI / 2);
    if (kind === 'hero') {
      EL(-9, b, 3.6, 5, '#5a4a2e'); EL(9, -b, 3.6, 5, '#5a4a2e'); EL(0, -2, 11, 7, '#7a6a44'); EL(0, -6, 7, 4, '#3e4a28');
      EL(9, 8 - b, 4, 4, '#1f8a78'); EL(9, 8 - b, 7, 7, 'rgba(120,255,220,.3)'); // skarabeusz w dłoni
      EL(0, 0, 9, 9, '#6e4c2a'); EL(0, 0, 6, 6, '#8a6438'); g.strokeStyle = '#3a2414'; g.lineWidth = 1.6; g.beginPath(); g.arc(0, 0, 6, 0, 7); g.stroke();
    } else if (kind === 'lena') {
      EL(-8, b, 3.2, 4.6, '#c9b48a'); EL(8, -b, 3.2, 4.6, '#c9b48a'); EL(0, -1, 10, 6.5, '#c9b48a');
      EL(9, 7 - b, 3.5, 3.5, '#ffb050'); EL(0, 0, 7.5, 7.5, '#8a3a1a'); EL(0, -6, 4, 4, '#8a3a1a');
    } else {
      EL(-9, b, 3.6, 5, '#4e5346'); EL(9, -b, 3.6, 5, '#4e5346'); EL(0, -1, 11, 7, '#4e5346'); EL(0, 0, 8.5, 8.5, '#5a5f50'); EL(0, 0, 4, 4, '#6a705e');
    }
    g.restore();
  }
  function draw() {
    const sx = S.shake > 0 ? (Math.random() - .5) * 10 : 0, sy = S.shake > 0 ? (Math.random() - .5) * 10 : 0;
    g.setTransform(1, 0, 0, 1, sx, sy);
    drawMap();
    S.so.forEach(s => person(s.x, s.y, s.dir, S.t * 14, 'soldier'));
    person(S.lena.x, S.lena.y, S.lena.dir || 0, S.lena.walk, 'lena');
    if (!(S.inv > 0 && Math.floor(S.inv * 12) % 2)) person(S.x, S.y, S.dir, S.walk, 'hero');
    S.dust.forEach(d => { const k = d.t / d.life, [px, py] = P(d.x + d.vx * d.t, d.y + d.vy * d.t); EL(px, py, 8 + k * 14, 6 + k * 10, `rgba(220,190,140,${.5 * (1 - k)})`); });
    // mrok z pyłem: lampa Adama, pochodnia Dominiki i dzienne światło przy schodach
    dg.globalCompositeOperation = 'source-over'; dg.clearRect(0, 0, CW, CH); dg.fillStyle = 'rgba(12,7,3,.9)'; dg.fillRect(0, 0, CW, CH);
    dg.globalCompositeOperation = 'destination-out';
    const hole = (x, y, r, a = 1) => { const gr = dg.createRadialGradient(x, y, r * .15, x, y, r); gr.addColorStop(0, `rgba(0,0,0,${a})`); gr.addColorStop(.6, `rgba(0,0,0,${a * .75})`); gr.addColorStop(1, 'rgba(0,0,0,0)'); dg.fillStyle = gr; dg.beginPath(); dg.arc(x, y, r, 0, 7); dg.fill(); };
    const fl = 1 + Math.sin(S.t * 13) * .03;
    hole(OX + S.x * T + sx, OY + S.y * T + sy, 5 * T * fl);
    hole(OX + S.lena.x * T, OY + S.lena.y * T, 3.4 * T * fl, .85);
    hole(OX + (EXIT.x1 + 1) * T, OY + (EXIT.y + .6) * T, 3 * T, .9);
    S.rocks.forEach(r => { if (!r.hit) hole(OX + r.x * T, OY + r.y * T, 1.1 * T, .5); });
    g.setTransform(1, 0, 0, 1, 0, 0); g.drawImage(dk, 0, 0);
    // pył w powietrzu
    g.fillStyle = 'rgba(230,200,150,.05)'; g.fillRect(0, 0, CW, CH);
  }
  return { start, stop, get active() { return !!S; }, _state: () => S, _tick: dt => { if (S) update(dt); if (S) draw(); },
    // narzędzia deweloperskie
    nearExit() { if (S) { S.x = 6.6; S.y = 6.4; S.cp = CP; S.lena.i = PATH.length - 1; } },
    heal() { if (S) { S.hp = S.max; drawHp(); } } };
})();
