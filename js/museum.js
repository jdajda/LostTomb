/* =====================================================================
   UCIECZKA PRZEZ MUZEUM — etap zręcznościowy części 0 (skradanie).
   Widok z góry, płótno 1280×720, siatka 72×17 przewijana w prawo. Ciemno: widać tyle,
   ile oświetla latarka Adama. Czterech ludzi Strassa z latarkami chodzi
   po stałych trasach; kto wejdzie w snop światła, usłyszy „Halt!”,
   a po chwili padną strzały. Za gablotami i w niszach z posągami
   (ciemne pola) nikt cię nie widzi. Cel: rampa dostaw na tyłach.
   Strzałki / WASD — ruch · spacja — latarka · P — pauza.
   ===================================================================== */
const MUSEUM = (() => {
  // plansza 72×17 pól, przewijana w prawo; trasa wije się góra–dół, są ślepe zaułki (hol ze Strassem, magazyn, Archiwum)
  const CW = 1280, CH = 720, T = 40, GW = 72, GH = 17, OX = 20, OY = 20, WW = OX * 2 + GW * T;
  const AREAS = [
    ['Galeria Egipska', [1, 9, 12, 15], '#b8a888'], ['korytarz', [13, 13, 15, 14], '#8a8070'],
    ['Galeria Asyryjska', [16, 9, 28, 15], '#a8a090'], ['magazyn', [29, 12, 31, 13], '#6a6a66'], ['magazyn', [30, 11, 31, 14], '#6a6a66'],
    ['korytarz', [26, 5, 27, 8], '#8a8070'], ['Sala Odczytów', [14, 1, 27, 4], '#8a6a4a'], ['korytarz', [11, 2, 13, 3], '#8a8070'], ['Hol schodów', [2, 1, 10, 4], '#c8b898'],
    ['korytarz', [28, 2, 30, 3], '#8a8070'], ['Galeria Grecka', [31, 1, 41, 5], '#c0b8a8'], ['korytarz', [39, 6, 40, 8], '#8a8070'],
    ['Sala Rzymska', [33, 9, 45, 15], '#b0a898'], ['korytarz', [44, 6, 45, 8], '#8a8070'], ['Sala Monet', [44, 1, 56, 5], '#a89878'],
    ['korytarz', [57, 2, 58, 3], '#8a8070'], ['Archiwum', [59, 1, 64, 4], '#7a6a58'],
    ['korytarz', [54, 6, 55, 8], '#8a8070'], ['Sala Map', [50, 9, 62, 15], '#a8a088'], ['korytarz', [63, 13, 65, 14], '#6a6a66'], ['rampa dostaw', [66, 13, 70, 15], '#5a5a58']
  ];
  const WALLS = [[7, 12, 7, 15], [22, 11, 22, 15], [41, 9, 41, 12], [43, 12, 43, 15], [37, 9, 37, 11], [56, 9, 56, 12], [59, 12, 59, 15], [36, 3, 36, 5], [50, 1, 50, 3]];
  const CASES = [[3, 12], [5, 12], [9, 12], [11, 14], [4, 10], [10, 10], [18, 11], [18, 12], [20, 13], [25, 11], [25, 12], [24, 14], [17, 3], [20, 3], [23, 3], [16, 2], [22, 2],
    [33, 2], [34, 4], [39, 2], [35, 11], [35, 12], [40, 14], [44, 13], [47, 3], [53, 3], [48, 4], [61, 2], [52, 11], [52, 13], [58, 10], [61, 13], [4, 2], [8, 2]];
  const HIDE = [[1, 9], [6, 13], [12, 15], [17, 15], [21, 9], [23, 15], [28, 15], [31, 14], [15, 4], [24, 4], [31, 5], [37, 1], [41, 5], [33, 15], [37, 14], [43, 9], [44, 5], [51, 1], [56, 5], [64, 4], [50, 15], [55, 9], [57, 15], [62, 9]];
  const START = [2.5, 14.3];
  const CPS = [
    { at: (x, y) => x >= 16 && y > 8, cp: [17, 13.5], tip: 'Galeria Asyryjska.' },
    { at: (x, y) => x >= 31 && y < 6, cp: [31.5, 2.5], tip: 'Galeria Grecka.' },
    { at: (x, y) => x >= 44 && y < 6, cp: [46, 2.5], tip: 'Sala Monet.' },
    { at: (x, y) => x >= 50 && y > 8, cp: [54.5, 9.5], tip: 'Sala Map. Rampa jest już blisko!' }
  ];
  const HINTS = [
    [(x, y) => x >= 17 && y > 8, 'asyr', 'Na wprost jest tylko ściana. Musimy w górę — korytarzem na końcu sali, za tym strażnikiem.'],
    [(x, y) => x >= 24 && y < 5, 'odcz', 'Sala Odczytów. W lewo jest hol — tam stoi Strass. My w prawo, do Galerii Greckiej.'],
    [(x, y) => x >= 31 && y < 6, 'grec', 'Zejście w dół jest w drugim końcu Galerii Greckiej.'],
    [(x, y) => x >= 38 && y > 8, 'rzym', 'Sala Rzymska. Trzeba lawirować między ścianami — najpierw dołem, potem górą.'],
    [(x, y) => x >= 44 && y < 6, 'monet', 'Nie idź do Archiwum, to ślepy zaułek. Korytarz w dół jest pod koniec Sali Monet.'],
    [(x, y) => x >= 50 && y > 8, 'map', 'Sala Map! Rampa jest za nią, na prawo, na samym dole.']
  ];
  const PATROL = [
    { a: [2, 10.5], b: [11.5, 10.5], sp: 1.5 }, { a: [16.5, 9.5], b: [27.5, 9.5], sp: 1.6 }, { a: [17, 14.5], b: [21, 14.5], sp: 1.2 },
    { a: [14.5, 1.5], b: [27, 1.5], sp: 1.7 }, { a: [31.5, 1.5], b: [40.8, 1.5], sp: 1.6 }, { a: [38.5, 14.5], b: [42.5, 14.5], sp: 1.3 },
    { a: [44.5, 4.5], b: [56.5, 4.5], sp: 1.4 }, { a: [57, 9.5], b: [62.5, 9.5], sp: 1.5 }, { a: [66.5, 13.4], b: [70.5, 13.4], sp: 1.1 }
  ];
  const STRASS = { x: 6.5, y: 2.6, dir: 0 };
  const SIGNS = [[13, 12, '→'], [25, 8, '↑'], [28, 1, '→'], [41, 6, '↓'], [43, 8, '↑'], [53, 6, '↓'], [63, 12, '→']];
  const grid = Array.from({ length: GH }, () => Array(GW).fill(1));
  AREAS.forEach(([, [x1, y1, x2, y2]]) => { for (let y = y1; y <= y2; y++) for (let x = x1; x <= x2; x++) grid[y][x] = 0; });
  WALLS.forEach(([x1, y1, x2, y2]) => { for (let y = y1; y <= y2; y++) for (let x = x1; x <= x2; x++) grid[y][x] = 1; });
  CASES.forEach(([x, y]) => grid[y][x] = 2);
  const hide = new Set(HIDE.map(([x, y]) => x + ',' + y));
  const hash = n => { const s = Math.sin(n * 127.1 + 311.7) * 43758.5453; return s - Math.floor(s); };

  let S = null, camX = 0, cv, g, dk, dg, raf = 0, keys = {}, onWin = null, last = 0, easy = false, ptr = null;
  const $m = id => document.getElementById(id);
  const solid = (x, y) => x < 0 || y < 0 || x >= GW || y >= GH || grid[y][x] !== 0;

  function build() {
    if ($m('mus')) return;
    $('scene').insertAdjacentHTML('beforeend', `<div id="mus" class="mgame" hidden>
      <canvas id="mc" width="${CW}" height="${CH}"></canvas>
      <div class="rhud"><div><div class="rlab">Siły</div><div class="rhp" id="mHp"></div></div><div class="stip" id="mTip">Znajdź rampę dostaw na tyłach muzeum. Unikaj snopów światła.</div><div class="rspd"><small id="mLight"></small></div></div>
      <div class="rlena" id="mLena" hidden><svg viewBox="0 0 100 100" id="mPort"></svg><span id="mSay"></span></div>
      <div class="overlay" id="mMenu" hidden><div class="card" id="mCard"></div></div>
    </div>`);
    cv = $m('mc'); g = cv.getContext('2d');
    dk = document.createElement('canvas'); dk.width = CW; dk.height = CH; dg = dk.getContext('2d');
    const toTile = e => { const r = cv.getBoundingClientRect(); return [((e.clientX - r.left) / r.width * CW + camX - OX) / T, ((e.clientY - r.top) / r.height * CH - OY) / T]; };
    cv.onpointerdown = e => { ptr = toTile(e); cv.setPointerCapture(e.pointerId); };
    cv.onpointermove = e => { if (ptr) ptr = toTile(e); };
    cv.onpointerup = cv.onpointercancel = () => { ptr = null; };
  }
  const KM = { ArrowLeft: 'l', KeyA: 'l', ArrowRight: 'r', KeyD: 'r', ArrowUp: 'u', KeyW: 'u', ArrowDown: 'd', KeyS: 'd' };
  addEventListener('keydown', e => {
    if (!S) return;
    if (KM[e.code]) { keys[KM[e.code]] = 1; e.preventDefault(); }
    if ((e.code === 'Space' || e.code === 'KeyL') && S.mode === 'run') { e.preventDefault(); toggleLight(); }
    if ((e.code === 'KeyP' || e.code === 'Escape') && S.mode === 'run') pause();
  });
  addEventListener('keyup', e => { if (KM[e.code]) keys[KM[e.code]] = 0; });
  document.addEventListener('visibilitychange', () => { if (document.hidden && S && S.mode === 'run') pause(); });

  function start(cb) {
    build(); onWin = cb; easy = false;
    $m('mus').hidden = false; $('panel').classList.add('racing');
    $('sentence').textContent = 'Ucieczka przez muzeum';
    $('dtext').textContent = 'Strzałki / WASD — ruch (albo przytrzymaj kursor) · spacja — latarka · P — pauza. Droga wije się przez kilka sal — szukaj zielonych strzałek EXIT, omijaj snopy światła, chowaj się w ciemnych niszach.';
    A.setMood('action'); A.setAmb(null);
    reset(true);
    menu(`<h2>W nogi!</h2>
      <p>W muzeum jest ciemno. Ludzie Strassa przeszukują galerie z latarkami. Trzeba dotrzeć do <b>rampy dostaw</b> na drugim końcu budynku — droga prowadzi przez kilka sal, raz górą, raz dołem, i nie wszystkie przejścia dokądś prowadzą.</p>
      <p><b>Sterowanie:</b> strzałki lub W A S D (albo przytrzymaj kursor na scenie), <b>spacja</b> — latarka, P — pauza.</p>
      <p>Gdy wejdziesz w <b>snop światła</b>, żołnierz krzyknie „Halt!” i po chwili zacznie strzelać. <b>Ciemne nisze z posągami</b> ukrywają cię całkowicie, a gabloty zasłaniają widok — ale potrącona gablota brzęczy szkłem. Zgaszona latarka: widzisz mniej, ale trudniej cię zauważyć. Zielone strzałki <b>EXIT</b> pokazują drogę.</p>
      <div class="row"><button class="main" id="mGo">Uciekamy</button></div>`);
    $m('mGo').onclick = go;
    cancelAnimationFrame(raf); last = performance.now(); raf = requestAnimationFrame(loop);
  }
  function reset(fresh) {
    const old = S, cp = START.slice(); // po złapaniu zawsze od początku planszy
    S = { mode: 'menu', x: cp[0], y: cp[1], cpI: 0, dir: -Math.PI / 2, cp, hp: easy ? 7 : 5, max: easy ? 7 : 5, inv: 0, t: 0, walk: 0, light: 1, shake: 0,
      hits: old && !fresh ? old.hits : 0, seen: old && !fresh ? old.seen : 0, said: old && !fresh ? old.said : {}, noiseCd: 0,
      lena: { x: cp[0] - .5, y: cp[1] + .3, walk: 0, dir: 0 }, trail: [[cp[0], cp[1]]], bullets: [], flashes: [],
      so: PATROL.map((p, i) => ({ ...p, p: hash(i + 3), x: p.a[0], y: p.a[1], dir: 0, alert: 0, fire: 0, burst: 0, cool: 0, look: 0, lookT: 0, seen: 0, mode: 'patrol', path: null, pathT: 0, stun: 0 })) };
    drawHp(); lightUi();
  }
  function menu(html) { $m('mCard').innerHTML = html; $m('mMenu').hidden = false; const b = $m('mCard').querySelector('button.main'); if (b) b.focus(); }
  function go() { $m('mMenu').hidden = true; A.init(); S.mode = 'run'; if (!S.said.start) { S.said.start = 1; lena('Cicho… Ich latarki są w galerii. Trzymaj się cienia!', 'f'); } }
  function pause() {
    S.mode = 'pause';
    menu(`<h2>Pauza</h2><div class="row"><button class="main" id="mRes">Dalej</button><button id="mEasy">${easy ? 'Normalny tryb' : 'Łatwiej (krótsze snopy, więcej sił)'}</button></div>`);
    $m('mRes').onclick = () => { $m('mMenu').hidden = true; S.mode = 'run'; };
    $m('mEasy').onclick = () => { easy = !easy; reset(); go(); };
  }
  function fail() {
    S.mode = 'fail'; mistakes++; stats(); A.sfx('bad');
    menu(`<h2>Złapani!</h2><div class="rline"><svg viewBox="0 0 100 100">${PORTRAIT.lena('f')}</svg><p><b>Dominika:</b> Adamie, wstań! Tędy — jeszcze raz, ciszej!</p></div>
      <p>Zaczynacie od nowa — od schodów z tajnego gabinetu.</p>
      <div class="row"><button class="main" id="mRe">Jeszcze raz</button>${!easy ? '<button id="mEasy">Łatwiej</button>' : ''}</div>`);
    $m('mRe').onclick = () => { reset(); go(); };
    if ($m('mEasy')) $m('mEasy').onclick = () => { easy = true; reset(); go(); };
  }
  function win() {
    S.mode = 'win'; fx('solve');
    menu(`<div class="rline"><svg viewBox="0 0 100 100">${PORTRAIT.lena('h')}</svg><p><b>Dominika:</b> Rampa! Drzwi są otwarte… Na zewnątrz pada. Szybko, zanim nas zauważą!</p></div><div class="row"><button class="main" id="mEnd">Na ulicę</button></div>`);
    $m('mEnd').onclick = () => { const r = { hits: S.hits, seen: S.seen }; stop(); onWin && onWin(r); };
  }
  function lena(text, ex = 'n') {
    $m('mPort').innerHTML = PORTRAIT.lena(ex); $m('mSay').innerHTML = `<b>Dominika:</b> ${text}`;
    const b = $m('mLena'); b.hidden = false; placeLena(true); b.onclick = () => { clearTimeout(b._t); b.hidden = true; }; clearTimeout(b._t); b._t = setTimeout(() => b.hidden = true, Math.max(3000, text.length * 60));
  }
  // dymek Dominiki zawsze w rogu po przeciwnej stronie ekranu niż bohaterowie (z uwzględnieniem przewijania)
  function placeLena(force) {
    const b = $m('mLena'); if (!S || !b || (b.hidden && !force)) return;
    const px = (OX + S.x * T - camX) / CW, py = (OY + S.y * T) / CH, o = force || !b._k ? '' : b._k;
    // próg: dymek zmienia stronę dopiero, gdy bohater wyraźnie minie środek ekranu
    const h = o[0] === 'R' ? (px < .6 ? 'R' : 'L') : o[0] === 'L' ? (px > .4 ? 'L' : 'R') : px < .5 ? 'R' : 'L';
    const v = o[1] === 'B' ? (py < .6 ? 'B' : 'T') : o[1] === 'T' ? (py > .4 ? 'T' : 'B') : py < .5 ? 'B' : 'T', k = h + v;
    if (b._k === k) return; b._k = k;
    Object.assign(b.style, { left: h === 'L' ? '2%' : 'auto', right: h === 'R' ? '2%' : 'auto', top: v === 'T' ? '14%' : 'auto', bottom: v === 'B' ? '4%' : 'auto', maxWidth: '46%' });
  }
  function drawHp() { if (S) $m('mHp').innerHTML = Array.from({ length: S.max }, (_, i) => `<i class="${i < S.hp ? 'on' : ''}"></i>`).join(''); }
  function toggleLight() { S.light = !S.light; fx('click'); lightUi(); if (!S.light && !S.said.dark) { S.said.dark = 1; lena('Teraz nic nie widać… Ani ja, ani oni. Idziemy po omacku — ostrożnie z gablotami.'); } }
  function lightUi() { if (S) $m('mLight').textContent = S.light ? 'latarka: włączona' : 'latarka: ZGASZONA'; }

  /* ---------- logika ---------- */
  function loop(now) { const dt = Math.max(0, Math.min(.05, (now - last) / 1000)); last = Math.max(last, now); if (S) update(dt); if (S) draw(); if (S) raf = requestAnimationFrame(loop); }
  const R = .28;
  const free = (x, y) => !solid(Math.floor(x - R), Math.floor(y - R)) && !solid(Math.floor(x + R), Math.floor(y - R)) && !solid(Math.floor(x - R), Math.floor(y + R)) && !solid(Math.floor(x + R), Math.floor(y + R));
  const hidden = () => hide.has(Math.floor(S.x) + ',' + Math.floor(S.y));
  function los(x1, y1, x2, y2) { const d = Math.hypot(x2 - x1, y2 - y1), n = Math.ceil(d / .2); for (let i = 1; i < n; i++) { const k = i / n; if (solid(Math.floor(x1 + (x2 - x1) * k), Math.floor(y1 + (y2 - y1) * k))) return false; } return true; }
  const angDiff = (a, b) => { let d = a - b; while (d > Math.PI) d -= 2 * Math.PI; while (d < -Math.PI) d += 2 * Math.PI; return Math.abs(d); };
  function sees(o, range, half) {
    if (hidden()) return false;
    const dx = S.x - o.x, dy = S.y - o.y, d = Math.hypot(dx, dy);
    const r = range * (S.light ? 1 : .62) * (easy ? .78 : 1);
    if (d > r) return d < .9;                                  // tuż obok — zauważy zawsze
    if (angDiff(Math.atan2(dy, dx), o.dir) > half) return false;
    return los(o.x, o.y, S.x, S.y);
  }
  function hurt() {
    if (S.inv > 0) return; S.hp--; S.hits++; S.inv = 1.2; S.shake = .35; drawHp(); A.sfx('bad');
    if (S.hp <= 0) return fail();
    lena(['Trafili cię?! Biegnij!', 'Schowaj się w niszy!', 'Adamie, tylko nie stój w świetle!'][S.hits % 3], 'f');
  }
  function shoot(o) {
    const a = Math.atan2(S.y - o.y, S.x - o.x) + (Math.random() - .5) * (easy ? .3 : .16);
    S.bullets.push({ x: o.x + Math.cos(a) * .5, y: o.y + Math.sin(a) * .5, vx: Math.cos(a) * 13, vy: Math.sin(a) * 13, l: 1.2 });
    S.flashes.push({ x: o.x + Math.cos(a) * .5, y: o.y + Math.sin(a) * .5, l: .08 });
    if (A.ctx) { const t = A.ctx.currentTime; A.noise({ t, d: .09, vol: .3, f: 1400, f2: 400, q: .8, a: .002 }); A.boom(t, 90, .12, .12); }
  }
  function noise(x, y) {
    if (S.noiseCd > 0) return; S.noiseCd = 2; fx('metal');
    let best = null, bd = 9; S.so.forEach(o => { const d = Math.hypot(o.x - x, o.y - y); if (d < bd) { bd = d; best = o; } });
    if (best) { best.look = Math.atan2(y - best.y, x - best.x); best.lookT = 2.6; }
    if (!S.said.noise) { S.said.noise = 1; lena('Ciszej! Szkło brzęczy — usłyszeli!', 'f'); }
  }
  /* ---------- pościg: strażnik biegnie korytarzami (BFS po siatce) do ostatniego miejsca, gdzie cię widział ---------- */
  function bfs(sx, sy, tx, ty) {
    if (solid(tx, ty)) return null;
    const prev = new Map(), k = (x, y) => y * GW + x, q = [[sx, sy]]; prev.set(k(sx, sy), -1);
    while (q.length) { const [x, y] = q.shift(); if (x === tx && y === ty) break;
      for (const [dx, dy] of [[1, 0], [-1, 0], [0, 1], [0, -1]]) { const nx = x + dx, ny = y + dy; if (solid(nx, ny) || prev.has(k(nx, ny))) continue; prev.set(k(nx, ny), k(x, y)); q.push([nx, ny]); } }
    if (!prev.has(k(tx, ty))) return null;
    const out = []; for (let c = k(tx, ty); c !== -1; c = prev.get(c)) out.push([c % GW, Math.floor(c / GW)]); return out.reverse();
  }
  function stepTo(o, tx, ty, sp, dt) {
    o.pathT -= dt;
    if (!o.path || o.pathT <= 0) { o.path = bfs(Math.floor(o.x), Math.floor(o.y), Math.floor(tx), Math.floor(ty)); o.pathT = .35; }
    if (!o.path) return -1;
    let nx = tx, ny = ty;
    while (o.path.length > 1) { const [cx, cy] = o.path[1]; if (Math.hypot(cx + .5 - o.x, cy + .5 - o.y) < .12) o.path.shift(); else { nx = cx + .5; ny = cy + .5; break; } }
    const dx = nx - o.x, dy = ny - o.y, d = Math.hypot(dx, dy);
    if (d > .01) { const m = Math.min(d, sp * dt); o.x += dx / d * m; o.y += dy / d * m; if (o.alert <= 0) o.dir = Math.atan2(dy, dx); }
    return Math.hypot(tx - o.x, ty - o.y);
  }
  const home = o => { const k = o.p < .5 ? o.p * 2 : 2 - o.p * 2; return [o.a[0] + (o.b[0] - o.a[0]) * k, o.a[1] + (o.b[1] - o.a[1]) * k]; };
  function chaseMove(o, dt) {
    if (o.stun > 0) { o.stun -= dt; return; }
    if (S.mode !== 'run') return;
    const run = easy ? 2.1 : 2.55;
    if (o.mode === 'chase') {
      o.gone = (o.gone || 0) + (o.alert > 0 && o.lost < .05 ? 0 : dt);
      const left = stepTo(o, o.lx, o.ly, run, dt);
      // złapał — cios i chwila zamieszania, żeby dało się uciec
      if (Math.hypot(S.x - o.x, S.y - o.y) < .6 && S.inv <= 0 && !hidden()) { hurt(); o.stun = 1.1; if (S.mode === 'run') lena('Wyrwij się! Biegnij!', 'f'); }
      if (left < .3 || left === -1 || o.gone > 6) { o.mode = 'search'; o.t = 2.2; o.path = null; }
    } else if (o.mode === 'search') { o.t -= dt; o.dir += dt * 2.6; if (o.t <= 0) { o.mode = 'return'; o.path = null; } }
    else if (o.mode === 'return') { const [hx, hy] = home(o); const left = stepTo(o, hx, hy, 1.8, dt); if (left < .15 || left === -1) { o.mode = 'patrol'; o.alert = 0; o.seen = 0; o.burst = 0; } }
  }
  function update(dt) {
    placeLena();
    S.t += dt; S.inv = Math.max(0, S.inv - dt); S.shake = Math.max(0, S.shake - dt); S.noiseCd = Math.max(0, S.noiseCd - dt);
    S.flashes = S.flashes.filter(f => (f.l -= dt) > 0);
    // patrole (albo pościg)
    S.so.forEach(o => {
      if (o.mode !== 'patrol') return chaseMove(o, dt);
      if (o.alert > 0 || o.lookT > 0) { o.lookT = Math.max(0, o.lookT - dt); if (o.alert <= 0 && o.lookT > 0) o.dir += Math.max(-dt * 4, Math.min(dt * 4, (((o.look - o.dir + Math.PI) % (2 * Math.PI)) + 2 * Math.PI) % (2 * Math.PI) - Math.PI)); return; }
      const len = Math.hypot(o.b[0] - o.a[0], o.b[1] - o.a[1]), per = len / o.sp * 2; o.p = (o.p + dt / per) % 1;
      const ph = o.p, k = ph < .5 ? ph * 2 : 2 - ph * 2;
      o.x = o.a[0] + (o.b[0] - o.a[0]) * k; o.y = o.a[1] + (o.b[1] - o.a[1]) * k;
      const want = Math.atan2(o.b[1] - o.a[1], o.b[0] - o.a[0]) + (ph < .5 ? 0 : Math.PI) + Math.sin(S.t * 1.3 + o.p * 9) * .35;
      o.dir = want;
    });
    if (S.mode !== 'run') return;
    // ruch
    let mx = (keys.r ? 1 : 0) - (keys.l ? 1 : 0), my = (keys.d ? 1 : 0) - (keys.u ? 1 : 0);
    if (!mx && !my && ptr) { const dx = ptr[0] - S.x, dy = ptr[1] - S.y, d = Math.hypot(dx, dy); if (d > .2) { mx = dx / d; my = dy / d; } }
    const m = Math.hypot(mx, my);
    if (m) {
      mx /= m; my /= m; const sp = 3.1 * dt;
      const nx = S.x + mx * sp, ny = S.y + my * sp;
      if (free(nx, S.y)) S.x = nx; else if (grid[Math.floor(S.y)]?.[Math.floor(nx + Math.sign(mx) * R)] === 2) noise(nx, S.y);
      if (free(S.x, ny)) S.y = ny; else if (grid[Math.floor(ny + Math.sign(my) * R)]?.[Math.floor(S.x)] === 2) noise(S.x, ny);
      S.dir = Math.atan2(my, mx); S.walk += dt * 10;
      if (Math.floor(S.walk / Math.PI) !== Math.floor((S.walk - dt * 10) / Math.PI)) fx('stepStone');
      const lt = S.trail[S.trail.length - 1]; if (Math.hypot(lt[0] - S.x, lt[1] - S.y) > .3) { S.trail.push([S.x, S.y]); if (S.trail.length > 60) S.trail.shift(); }
    }
    // Dominika idzie śladem
    const tgt = S.trail[Math.max(0, S.trail.length - 5)], L = S.lena, ld = Math.hypot(tgt[0] - L.x, tgt[1] - L.y);
    if (ld > .15) { const sp = Math.min(ld, 3.4 * dt); L.x += (tgt[0] - L.x) / ld * sp; L.y += (tgt[1] - L.y) / ld * sp; L.dir = Math.atan2(tgt[1] - L.y, tgt[0] - L.x); L.walk += dt * 10; }
    // wykrywanie i strzały
    const watchers = [...S.so.map(o => ({ o, range: 4.6, half: .5 })), { o: STRASS, range: 6.2, half: .7, strass: 1 }];
    for (const { o, range, half, strass } of watchers) {
      const see = sees(o, range, half);
      if (strass) { if (see) { if (!S.said.strass) { S.said.strass = 1; lena('Strass przy schodach! Nie tędy!', 'f'); } o.alert = (o.alert || 0) + dt; if (o.alert > (easy ? 1.2 : .8) && (o.cool = (o.cool || 0) - dt) <= 0) { shoot(o); o.cool = .5; } } else o.alert = 0; continue; }
      if (see) {
        if (o.alert <= 0 && !o.seen) { o.seen = 1; S.seen++; A.sfx('bad'); }
        if (o.mode !== 'chase') { o.mode = 'chase'; o.path = null; o.pathT = 0; if (!S.said.chase) { S.said.chase = 1; lena('Goni nas! Uciekaj i schowaj się w niszy!', 'f'); } }
        o.lx = S.x; o.ly = S.y; o.gone = 0;
        o.alert = Math.min(3, o.alert + dt); o.dir = Math.atan2(S.y - o.y, S.x - o.x); o.lost = 0;
        if (o.alert > (easy ? 1.2 : .8) && o.cool <= 0 && !o.burst) { o.burst = easy ? 2 : 3; o.fire = 0; }
      } else if (o.alert > 0) { o.lost = (o.lost || 0) + dt; if (o.lost > 1.4) { o.alert = 0; o.seen = 0; o.burst = 0; } }
      o.cool = Math.max(0, o.cool - dt);
      if (o.burst) { o.fire -= dt; if (o.fire <= 0) { shoot(o); o.burst--; o.fire = .16; if (!o.burst) o.cool = 1.5; } }
    }
    S.bullets = S.bullets.filter(b => { b.x += b.vx * dt; b.y += b.vy * dt; b.l -= dt; if (solid(Math.floor(b.x), Math.floor(b.y))) return false; if (Math.hypot(b.x - S.x, b.y - S.y) < .33) { hurt(); return false; } return b.l > 0; });
    if (S.mode !== 'run') return;
    // punkty kontrolne i podpowiedzi
    while (S.cpI < CPS.length && CPS[S.cpI].at(S.x, S.y)) { const c = CPS[S.cpI++]; $m('mTip').textContent = c.tip; }
    for (const [at, k, t] of HINTS) if (!S.said[k] && at(S.x, S.y)) { S.said[k] = 1; lena(t, 'h'); break; }
    if (S.x >= 67 && S.y >= 14.3) win();
  }

  /* ---------- rysowanie ---------- */
  const EL = (x, y, rx, ry, c, rot = 0) => { g.fillStyle = c; g.beginPath(); g.ellipse(x, y, Math.max(.1, rx), Math.max(.1, ry), rot, 0, 7); g.fill(); };
  const P = (x, y) => [OX + x * T - camX, OY + y * T];
  function areaAt(x, y) { for (const a of AREAS) { const [x1, y1, x2, y2] = a[1]; if (x >= x1 && x <= x2 && y >= y1 && y <= y2) return a; } return null; }
  function drawMap() {
    g.fillStyle = '#0c0a08'; g.fillRect(0, 0, CW, CH);
    const x0 = Math.max(0, Math.floor((camX - OX) / T) - 1), x1 = Math.min(GW, x0 + Math.ceil(CW / T) + 3);
    for (let y = 0; y < GH; y++) for (let x = x0; x < x1; x++) {
      const [px, py] = P(x, y), h = hash(x * 31 + y * 7), a = areaAt(x, y);
      if (grid[y][x] === 1) { g.fillStyle = '#2a2622'; g.fillRect(px, py, T, T); if (y + 1 < GH && grid[y + 1][x] !== 1) { g.fillStyle = '#4a443c'; g.fillRect(px, py + T - 10, T, 10); } continue; }
      g.fillStyle = a ? a[2] : '#888'; g.fillRect(px, py, T, T);
      g.fillStyle = `rgba(0,0,0,${.04 + h * .06})`; g.fillRect(px, py, T, T); g.strokeStyle = 'rgba(0,0,0,.18)'; g.lineWidth = 1; g.strokeRect(px + .5, py + .5, T - 1, T - 1);
      if (hide.has(x + ',' + y)) { g.fillStyle = 'rgba(10,8,6,.55)'; g.fillRect(px, py, T, T); EL(px + T / 2, py + T / 2, 9, 12, '#6a6258'); EL(px + T / 2, py + T / 2 - 12, 6, 6, '#7a7266'); }
      if (grid[y][x] === 2) {
        const bull = (x === 18 || x === 21) && y > 10 && y < 13, desk = y === 3 && x > 16 && x < 24;
        if (bull) { g.fillStyle = '#9a9488'; g.fillRect(px + 4, py + 2, T - 8, T - 4); g.strokeStyle = '#6a645a'; g.lineWidth = 2; for (let k = 0; k < 4; k++) { g.beginPath(); g.moveTo(px + 6, py + 8 + k * 8); g.lineTo(px + T - 6, py + 4 + k * 8); g.stroke(); } }
        else if (desk) { g.fillStyle = '#5a3a1a'; g.fillRect(px + 2, py + 8, T - 4, T - 16); g.fillStyle = '#e0d0a0'; g.fillRect(px + 10, py + 14, 10, 8); }
        else { g.fillStyle = '#4a3a26'; g.fillRect(px + 4, py + 4, T - 8, T - 8); g.fillStyle = 'rgba(180,210,220,.45)'; g.fillRect(px + 7, py + 7, T - 14, T - 14); g.fillStyle = '#d4a83a'; g.fillRect(px + 16, py + 16, 8, 8); }
      }
    }
    // napisy sal
    g.font = '700 13px Cinzel, serif'; g.fillStyle = 'rgba(40,30,20,.6)'; g.textAlign = 'center';
    AREAS.forEach(([n, [x1, y1, x2, y2]]) => { if (n !== 'korytarz' && n !== 'magazyn') { const [px, py] = P((x1 + x2 + 1) / 2, y1 + .45); g.fillText(n.toUpperCase(), px, py); } });
    // schody tajnego gabinetu i rampa
    { const [px, py] = P(START[0] - .5, START[1] + .2); for (let i = 0; i < 3; i++) { g.fillStyle = `hsl(30,15%,${20 + i * 8}%)`; g.fillRect(px - 10, py + i * 6, 40, 6); } }
    { const [px, py] = P(66, 15); g.fillStyle = '#3a3a38'; g.fillRect(px, py, 5 * T, T); for (let i = 0; i < 10; i++) { g.fillStyle = i % 2 ? '#d8b020' : '#1a1a1a'; g.fillRect(px + i * 20, py + T - 8, 20, 8); } g.fillStyle = 'rgba(160,190,220,.35)'; g.fillRect(px, py + T - 4, 5 * T, 4); }
    // strzałki EXIT
    SIGNS.forEach(([x, y, a]) => { const [px, py] = P(x, y); g.fillStyle = '#103a1a'; g.fillRect(px + 2, py + 10, T - 4, 20); g.fillStyle = '#5af07a'; g.font = '700 11px sans-serif'; g.textAlign = 'center'; g.fillText('EXIT ' + a, px + T / 2, py + 24); });
  }
  function person(x, y, dir, walk, kind) {
    const [px, py] = P(x, y), b = Math.sin(walk) * 2;
    g.save(); g.translate(px, py); EL(2, 4, 13, 9, 'rgba(0,0,0,.35)'); g.rotate(dir - Math.PI / 2);
    if (kind === 'hero') { EL(-9, b, 3.6, 5, '#5a4a2e'); EL(9, -b, 3.6, 5, '#5a4a2e'); EL(0, -2, 11, 7, '#7a6a44'); EL(0, 0, 9, 9, '#6e4c2a'); EL(0, 0, 6, 6, '#8a6438'); }
    else if (kind === 'lena') { EL(-8, b, 3.2, 4.6, '#c9b48a'); EL(8, -b, 3.2, 4.6, '#c9b48a'); EL(0, -1, 10, 6.5, '#c9b48a'); EL(0, 0, 7.5, 7.5, '#8a3a1a'); EL(0, -6, 4, 4, '#8a3a1a'); }
    else if (kind === 'strass') { EL(-9, 0, 3.6, 5, '#e8e4d8'); EL(9, 0, 3.6, 5, '#e8e4d8'); EL(0, -1, 12, 8, '#f0ece0'); EL(0, 0, 9, 9, '#f4f0e4'); EL(0, 0, 4, 4, '#1a1a1a'); }
    else { EL(-9, b, 3.6, 5, '#3a3c42'); EL(9, -b, 3.6, 5, '#3a3c42'); EL(0, -1, 12, 8, '#3a3c42'); EL(0, 0, 9, 9, '#24242a'); EL(0, 0, 5, 5, '#18181c'); EL(10, 8, 3, 3, '#fff4c0'); }
    g.restore();
  }
  function cone(dc, o, range, half, a) {
    const [px, py] = P(o.x, o.y), r = range * T;
    const gr = dc.createRadialGradient(px, py, 4, px, py, r); gr.addColorStop(0, `rgba(0,0,0,${a})`); gr.addColorStop(1, 'rgba(0,0,0,0)');
    dc.fillStyle = gr; dc.beginPath(); dc.moveTo(px, py); dc.arc(px, py, r, o.dir - half, o.dir + half); dc.closePath(); dc.fill();
  }
  function draw() {
    const sx = S.shake > 0 ? (Math.random() - .5) * 8 : 0;
    // kamera przewija się w prawo za Adamem
    const want = Math.max(0, Math.min(WW - CW, OX + S.x * T - CW * .42)); camX += (want - camX) * (S.mode === 'run' ? .12 : 1);
    g.setTransform(1, 0, 0, 1, sx, 0);
    drawMap();
    S.bullets.forEach(b => { const [x1, y1] = P(b.x, b.y), [x2, y2] = P(b.x - b.vx * .03, b.y - b.vy * .03); g.strokeStyle = '#ffe890'; g.lineWidth = 3; g.beginPath(); g.moveTo(x1, y1); g.lineTo(x2, y2); g.stroke(); });
    S.flashes.forEach(f => { const [px, py] = P(f.x, f.y); EL(px, py, 12, 12, 'rgba(255,220,120,.9)'); });
    S.so.forEach(o => person(o.x, o.y, o.dir, S.t * 9, 'soldier'));
    person(STRASS.x, STRASS.y, STRASS.dir, 0, 'strass');
    person(S.lena.x, S.lena.y, S.lena.dir || 0, S.lena.walk, 'lena');
    if (!(S.inv > 0 && Math.floor(S.inv * 12) % 2)) person(S.x, S.y, S.dir, S.walk, 'hero');
    // ciemność
    dg.globalCompositeOperation = 'source-over'; dg.clearRect(0, 0, CW, CH); dg.fillStyle = S.light ? 'rgba(4,5,10,.965)' : '#000'; dg.fillRect(0, 0, CW, CH);
    dg.globalCompositeOperation = 'destination-out';
    const hole = (x, y, r, a = 1) => { const gr = dg.createRadialGradient(x, y, r * .15, x, y, r); gr.addColorStop(0, `rgba(0,0,0,${a})`); gr.addColorStop(.6, `rgba(0,0,0,${a * .7})`); gr.addColorStop(1, 'rgba(0,0,0,0)'); dg.fillStyle = gr; dg.beginPath(); dg.arc(x, y, r, 0, 7); dg.fill(); };
    const [hx, hy] = P(S.x, S.y);
    if (S.light) hole(hx + sx, hy, 4.2 * T); // zgaszona latarka: zupełna ciemność — widać tylko to, co oświetlą strażnicy
    if (S.light) { dg.save(); cone(dg, { x: S.x, y: S.y, dir: S.dir }, 6, .45, .8); dg.restore(); }
    S.so.forEach(o => { cone(dg, o, 4.6 * (easy ? .78 : 1), .5, .85); const [px, py] = P(o.x, o.y); hole(px, py, T * .9, .6); });
    cone(dg, STRASS, 6.2, .7, .7);
    S.flashes.forEach(f => { const [px, py] = P(f.x, f.y); hole(px, py, 2.5 * T, .9); });
    { const [px, py] = P(68.5, 15.5); hole(px, py, 2.2 * T, .5); }
    g.setTransform(1, 0, 0, 1, 0, 0); g.drawImage(dk, 0, 0);
    // po ciemku: tylko ledwo widoczny znacznik, gdzie jest Adam (nic wokół nie oświetla)
    if (!S.light) { g.strokeStyle = 'rgba(150,170,210,.35)'; g.lineWidth = 2; g.beginPath(); g.arc(hx + sx, hy, 7, 0, 7); g.stroke(); }
    // żółtawe snopy latarek i „Halt!”
    g.globalCompositeOperation = 'lighter';
    S.so.forEach(o => { const [px, py] = P(o.x, o.y), r = 4.6 * T * (easy ? .78 : 1); const gr = g.createRadialGradient(px, py, 4, px, py, r); gr.addColorStop(0, o.alert > 0 ? 'rgba(255,80,40,.28)' : 'rgba(255,230,150,.22)'); gr.addColorStop(1, 'rgba(255,230,150,0)'); g.fillStyle = gr; g.beginPath(); g.moveTo(px, py); g.arc(px, py, r, o.dir - .5, o.dir + .5); g.closePath(); g.fill(); });
    g.globalCompositeOperation = 'source-over';
    S.so.forEach(o => { if (o.alert > 0) { const [px, py] = P(o.x, o.y); g.fillStyle = '#ff5030'; g.font = '700 18px Cinzel, serif'; g.textAlign = 'center'; g.fillText('Halt!', px, py - 22); } else if (o.lookT > 0) { const [px, py] = P(o.x, o.y); g.fillStyle = '#ffe08a'; g.font = '700 18px sans-serif'; g.textAlign = 'center'; g.fillText('?', px, py - 22); } });
    if (hidden()) { g.fillStyle = 'rgba(160,200,255,.85)'; g.font = '700 14px sans-serif'; g.textAlign = 'center'; g.fillText('ukryty', hx, hy - 24); }
  }
  function stop() {
    cancelAnimationFrame(raf); S = null; keys = {}; ptr = null;
    if ($m('mus')) { $m('mus').hidden = true; $m('mMenu').hidden = true; $m('mLena').hidden = true; }
    $('panel').classList.remove('racing');
  }
  return { start, stop, get active() { return !!S; }, _state: () => S, _tick: dt => { if (S) update(dt); if (S) draw(); },
    // narzędzia deweloperskie
    nearExit() { if (S) { S.x = 64.5; S.y = 13.6; S.cp = [62, 14]; S.cpI = CPS.length; S.trail = [[S.x, S.y]]; S.lena.x = 63.5; S.lena.y = 13.6; } },
    heal() { if (S) { S.hp = S.max; drawHp(); } } };
})();
