/* =====================================================================
   KORYTARZ SKORPIONÓW — etap zręcznościowy części III.
   Widok z góry, płótno 1280×720, labirynt 3× szerszy od ekranu (przewijany).
   Strzałki / WASD — ruch (albo przytrzymaj kursor lub palec na scenie). P / Esc — pauza.
   Skorpiony siedzą w gniazdach. Gdy Adam podejdzie blisko i się rusza — ruszają za nim
   (całą chmarą, także poza swoją salę). Gdy Adam stanie nieruchomo — zamierają,
   a po chwili wracają do gniazda. Pochodnie = punkty kontrolne.
   ===================================================================== */
const SCORP = (() => {
  const CW = 1280, CH = 720, T = 40, GW = 93, GH = 17, OX = 0, OY = 20, MW = GW * T;
  // --- labirynt: deterministyczny (zawsze ten sam), komórki co 2 kafelki ---
  const rnd = (() => { let a = 0x5c0e7; return () => { a |= 0; a = a + 0x6D2B79F5 | 0; let t = Math.imul(a ^ a >>> 15, 1 | a); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; }; })();
  const grid = Array.from({ length: GH }, () => Array(GW).fill(1));
  const CWc = 46, CHc = 8, cell = (cx, cy) => [1 + cx * 2, 1 + cy * 2];
  {
    const vis = Array.from({ length: CHc }, () => Array(CWc).fill(0)), st = [[0, 3]]; vis[3][0] = 1;
    const open = (cx, cy) => { const [x, y] = cell(cx, cy); grid[y][x] = 0; };
    open(0, 3);
    while (st.length) {
      const [cx, cy] = st[st.length - 1];
      const nb = [[1, 0], [-1, 0], [0, 1], [0, -1]].map(([dx, dy]) => [cx + dx, cy + dy, dx, dy]).filter(([x, y]) => x >= 0 && y >= 0 && x < CWc && y < CHc && !vis[y][x]);
      if (!nb.length) { st.pop(); continue; }
      // lekka preferencja poziomych przejść — labirynt „ciągnie” w prawo
      const pick = nb[Math.floor(rnd() * nb.length)], [nx, ny, dx, dy] = (cx < 14 && rnd() < .3 && nb.find(n => n[3] === 0)) || pick;
      const [x, y] = cell(cx, cy); grid[y + dy][x + dx] = 0; vis[ny][nx] = 1; open(nx, ny); st.push([nx, ny]);
    }
    // „oplot”: część ślepych zaułków dostaje drugie wyjście — są pętle, którymi można uciec
    for (let cy = 0; cy < CHc; cy++) for (let cx = 0; cx < CWc; cx++) {
      const [x, y] = cell(cx, cy), dirs = [[1, 0], [-1, 0], [0, 1], [0, -1]];
      const exits = dirs.filter(([dx, dy]) => !grid[y + dy][x + dx]).length;
      if (exits === 1 && rnd() < (cx < 30 ? .55 : .25)) { const c = dirs.filter(([dx, dy]) => { const wx = x + dx, wy = y + dy, nx = x + dx * 2, ny = y + dy * 2; return grid[wy][wx] && nx > 0 && ny > 0 && nx < GW - 1 && ny < GH - 1; }); if (c.length) { const [dx, dy] = c[Math.floor(rnd() * c.length)]; grid[y + dy][x + dx] = 0; } }
    }
  }
  // ostatnia część: trzy pełne ściany z jednym przejściem (na zmianę dół / góra / dół) — trzeba kluczyć zygzakiem
  const BARRIERS = [[62, 15], [74, 1], [86, 15]];
  BARRIERS.forEach(([c, gap]) => { for (let y = 1; y < GH - 1; y++) grid[y][c] = y === gap ? 0 : 1; });
  const carve = ([x1, y1, x2, y2]) => { for (let y = y1; y <= y2; y++) for (let x = x1; x <= x2; x++) grid[y][x] = 0; };
  const inRect = (r, x, y) => x >= r[0] && x <= r[2] + 1 && y >= r[1] && y <= r[3] + 1;
  // gniazda skorpionów (sale) i liczebność chmary; im dalej, tym więcej
  const NESTS = [{ r: [12, 6, 16, 10], n: 3 }, { r: [25, 1, 30, 4], n: 4 }, { r: [36, 11, 41, 15], n: 4 }, { r: [53, 5, 58, 9], n: 5 }, { r: [65, 1, 70, 4], n: 5 }, { r: [77, 12, 82, 15], n: 6 }];
  const MARLOW_ROOM = [5, 6, 8, 10], START_ROOM = [1, 6, 3, 10], EXIT_ROOM = [88, 6, 91, 10];
  // obejście każdego gniazda: korytarz w odległości 2 kafelków od sali (da się przemknąć bokiem — jeśli skorpiony nie usłyszą)
  NESTS.forEach(({ r: [x1, y1, x2, y2] }) => {
    const X1 = Math.max(1, x1 - 2), X2 = Math.min(GW - 2, x2 + 2), Y1 = Math.max(1, y1 - 2), Y2 = Math.min(GH - 2, y2 + 2);
    if (y1 - 2 >= 1) carve([X1, Y1, X2, Y1]); if (y2 + 2 <= GH - 2) carve([X1, Y2, X2, Y2]);
    carve([X1, Y1, X1, Y2]); carve([X2, Y1, X2, Y2]);
  });
  [...NESTS.map(n => n.r), MARLOW_ROOM, START_ROOM, EXIT_ROOM].forEach(carve);
  // ściany mogły odciąć kawałki labiryntu — dołącz je z powrotem (nigdy przez kolumny ścian)
  {
    const isBar = x => BARRIERS.some(([c]) => c === x);
    for (let guard = 0; guard < 400; guard++) {
      const d = new Uint8Array(GW * GH), q = [2 + 8 * GW]; d[q[0]] = 1;
      for (let h = 0; h < q.length; h++) { const i = q[h], x = i % GW, y = (i - x) / GW; for (const [dx, dy] of [[1, 0], [-1, 0], [0, 1], [0, -1]]) { const nx = x + dx, ny = y + dy; if (nx >= 0 && ny >= 0 && nx < GW && ny < GH && !grid[ny][nx] && !d[nx + ny * GW]) { d[nx + ny * GW] = 1; q.push(nx + ny * GW); } } }
      const cand = [];
      for (let y = 1; y < GH - 1; y++) for (let x = 1; x < GW - 1; x++) if (grid[y][x] && !isBar(x)) {
        const pairs = [[[x - 1, y], [x + 1, y]], [[x, y - 1], [x, y + 1]]];
        for (const [[ax, ay], [bx, by]] of pairs) { if (grid[ay][ax] || grid[by][bx]) continue; if (d[ax + ay * GW] !== d[bx + by * GW]) cand.push([x, y]); }
      }
      if (!cand.length) break;
      const [x, y] = cand[Math.floor(rnd() * cand.length)]; grid[y][x] = 0;
    }
  }
  const START = [2.5, 8.5], EXIT = [91, 8];               // złote odrzwia w prawej ścianie
  const SKELETON = [6.4, 7.4], SERUM = [7.6, 9.6];   // szkielet Marlowa tuż przy wejściu do labiryntu
  const wall = (x, y) => x < 0 || y < 0 || x >= GW || y >= GH || grid[y][x] === 1;
  const hash = n => { const s = Math.sin(n * 127.1 + 311.7) * 43758.5453; return s - Math.floor(s); };
  // BFS po kafelkach (mapa odległości od punktu)
  function bfs(tx, ty) {
    const d = new Int16Array(GW * GH).fill(-1), q = [tx + ty * GW]; d[q[0]] = 0;
    for (let h = 0; h < q.length; h++) { const i = q[h], x = i % GW, y = (i - x) / GW;
      for (const [dx, dy] of [[1, 0], [-1, 0], [0, 1], [0, -1]]) { const nx = x + dx, ny = y + dy; if (!wall(nx, ny) && d[nx + ny * GW] < 0) { d[nx + ny * GW] = d[i] + 1; q.push(nx + ny * GW); } } }
    return d;
  }
  // pochodnie wzdłuż drogi do wyjścia (punkty kontrolne)
  const TORCHES = (() => {
    const d = bfs(Math.floor(START[0]), Math.floor(START[1])), path = []; let x = EXIT[0], y = EXIT[1];
    while (d[x + y * GW] > 0) { path.push([x, y]); const n = [[1, 0], [-1, 0], [0, 1], [0, -1]].map(([dx, dy]) => [x + dx, y + dy]).find(([nx, ny]) => !wall(nx, ny) && d[nx + ny * GW] === d[x + y * GW] - 1); [x, y] = n; }
    path.reverse();
    return [22, 44, 63, 80].map(c => { const p = path.find(([px, py]) => px >= c && !NESTS.some(n => inRect(n.r, px, py))) || path[path.length - 1]; return [p[0] + .5, p[1] + .5]; });
  })();
  const NEST_FIELD = NESTS.map(n => bfs(Math.floor((n.r[0] + n.r[2]) / 2), Math.floor((n.r[1] + n.r[3]) / 2)));

  let S = null, cv, g, dk, dg, raf = 0, keys = {}, onWin = null, ptr = null, last = 0, easy = false;
  const $s = id => document.getElementById(id);

  function build() {
    if ($s('scorp')) return;
    $('scene').insertAdjacentHTML('beforeend', `<div id="scorp" hidden>
      <canvas id="sc" width="${CW}" height="${CH}"></canvas>
      <div class="rhud"><div><div class="rlab">Surowica</div><div class="rhp" id="sHp"></div></div><div class="stip" id="sTip">Znajdź komorę grobową. Omijaj skorpiony.</div><div></div></div>
      <div class="rlena" id="sLena" hidden><svg viewBox="0 0 100 100" id="sPort"></svg><span id="sSay"></span></div>
      <div class="overlay" id="sMenu" hidden><div class="card" id="sCard"></div></div>
    </div>`);
    cv = $s('sc'); g = cv.getContext('2d');
    dk = document.createElement('canvas'); dk.width = CW; dk.height = CH; dg = dk.getContext('2d');
    const toTile = e => { const r = cv.getBoundingClientRect(); return [((e.clientX - r.left) / r.width * CW + (S ? S.cam : 0) - OX) / T, ((e.clientY - r.top) / r.height * CH - OY) / T]; };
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
    $s('scorp').hidden = false; $('panel').classList.add('racing');
    $('sentence').textContent = 'Korytarz skorpionów';
    $('dtext').textContent = 'Strzałki / WASD — ruch (albo przytrzymaj kursor na scenie) · P — pauza. Gdy skorpiony ruszą za tobą — stań i nie ruszaj się.';
    A.setMood('tense'); A.setAmb('torch');
    reset(true);
    menu(`<h2>Korytarz skorpionów</h2>
      <p>Pod piaskiem ciągnie się labirynt korytarzy. Lampa oświetla tylko kawałek drogi — a w salach po bokach coś szeleści. Złote odrzwia komory grobowej są gdzieś daleko na wschodzie.</p>
      <p><b>Sterowanie:</b> strzałki lub W A S D. Możesz też przytrzymać kursor albo palec na scenie — Adam pójdzie w tę stronę. P — pauza.</p>
      <p><b>Skorpiony reagują na ruch.</b> Gdy podejdziesz za blisko gniazda, ruszą za tobą — czasem całą chmarą. <b>Stań i nie ruszaj się</b>, a zamrą i po chwili wrócą do swojej sali. Ukąszenie kosztuje dawkę surowicy. Zapalone pochodnie to punkty kontrolne. Mapka w rogu pokazuje, gdzie już byłeś.</p>
      <div class="row"><button class="main" id="sGo">Schodzimy</button></div>`);
    $s('sGo').onclick = go;
    cancelAnimationFrame(raf); last = performance.now(); raf = requestAnimationFrame(loop);
  }
  function mkScorps() {
    const out = []; let k = 0;
    NESTS.forEach((n, ni) => { const cnt = Math.max(2, n.n - (easy ? 1 : 0)); for (let i = 0; i < cnt; i++, k++) {
      const x = n.r[0] + .5 + hash(k * 3 + 1) * (n.r[2] - n.r[0]), y = n.r[1] + .5 + hash(k * 5 + 2) * (n.r[3] - n.r[1]);
      out.push({ nest: ni, x, y, a: hash(k) * 6.28, st: 'idle', tx: x, ty: y, wait: hash(k + 9) * 2, frz: 0, stun: 0, p: hash(k + 4), moving: false }); } });
    return out;
  }
  function reset(fresh) {
    const cp = !fresh && S ? S.cp : START.slice(), lit = !fresh && S ? S.lit : [], seen = !fresh && S ? S.seen : new Uint8Array(GW * GH);
    S = { mode: 'menu', x: cp[0], y: cp[1], dir: 0, cp, lit, seen, hp: easy ? 5 : 3, max: easy ? 5 : 3, inv: 0, t: 0, walk: 0, still: 0, stings: !fresh && S ? S.stings : 0,
      serum: !fresh && S ? S.serum : 0, marlow: !fresh && S ? S.marlow : 0, sc: mkScorps(), shake: 0, said: !fresh && S ? S.said : {}, cam: 0, field: null, ft: -1, chasing: 0, trail: [[cp[0], cp[1]]], lx: cp[0] - .6, ly: cp[1], ldir: 0, lwalk: 0 };
    if (S.serum) { S.max++; S.hp = S.max; }
    S.cam = Math.max(0, Math.min(MW - CW, OX + S.x * T - CW / 2));
    drawHp();
  }
  function menu(html) { $s('sCard').innerHTML = html; $s('sMenu').hidden = false; const b = $s('sCard').querySelector('button.main'); if (b) b.focus(); }
  function go() { $s('sMenu').hidden = true; A.init(); S.mode = 'run'; if (!S.said.start) { S.said.start = 1; lena('Ostrożnie, Adamie. Słyszysz ten szelest? Skorpiony reagują na ruch. Jeśli ruszą za tobą — zamarznij.', 'f'); } }
  function pause() {
    S.mode = 'pause';
    menu(`<h2>Pauza</h2><div class="row"><button class="main" id="sRes">Dalej</button><button id="sEasy">${easy ? 'Normalny tryb' : 'Spokojniej (więcej surowicy, mniej i wolniejsze skorpiony)'}</button></div>`);
    $s('sRes').onclick = () => { $s('sMenu').hidden = true; S.mode = 'run'; };
    $s('sEasy').onclick = () => { easy = !easy; reset(); go(); };
  }
  function fail() {
    S.mode = 'fail'; fx('slam'); mistakes++; stats();
    menu(`<h2>Trucizna!</h2><div class="rline"><svg viewBox="0 0 100 100">${PORTRAIT.lena('f')}</svg><p><b>Dominika:</b> Siadaj. Mam w apteczce ostatnią dawkę surowicy… Dobrze, że jedną z nas uczono pierwszej pomocy, a nie tylko hieroglifów.</p></div>
      <p>Wracasz do ostatniej zapalonej pochodni. Pamiętaj: gdy skorpiony ruszą — stań w miejscu.</p>
      <div class="row"><button class="main" id="sRe">Idę dalej</button>${!easy ? '<button id="sEasy">Spokojniej (łatwiej)</button>' : ''}</div>`);
    $s('sRe').onclick = () => { reset(); go(); };
    if ($s('sEasy')) $s('sEasy').onclick = () => { easy = true; reset(); go(); };
  }
  // dymek Dominiki zawsze w rogu po przeciwnej stronie niż Adam (z małą histerezą, żeby nie skakał)
  function placeLena(force) {
    const b = $s('sLena'); if (!b || b.hidden || !S) return;
    const hx = (OX + S.x * T - S.cam) / CW, hy = (OY + S.y * T) / CH;
    let top = b._top, left = b._left;
    if (force || top === undefined) { top = hy > .5; left = hx > .5; }
    else { if (hy > .62) top = true; else if (hy < .38) top = false; if (hx > .62) left = true; else if (hx < .38) left = false; }
    if (top !== b._top || left !== b._left) { b._top = top; b._left = left; b.classList.toggle('pTop', top); b.classList.toggle('pRight', !left); }
  }
  function lena(text, ex = 'n') {
    $s('sPort').innerHTML = PORTRAIT.lena(ex); $s('sSay').innerHTML = `<b>Dominika:</b> ${text}`;
    const b = $s('sLena'); b.hidden = false; placeLena(true); b.onclick = () => { clearTimeout(b._t); b.hidden = true; }; clearTimeout(b._t); b._t = setTimeout(() => b.hidden = true, Math.max(3000, text.length * 60));
  }
  function drawHp() { if (S) $s('sHp').innerHTML = Array.from({ length: S.max }, (_, i) => `<i class="${i < S.hp ? 'on vial' : 'vial'}"></i>`).join(''); }

  /* ---------- logika ---------- */
  function loop(now) {
    const dt = Math.max(0, Math.min(.05, (now - last) / 1000)); last = Math.max(last, now);
    if (S) update(dt); if (S) draw();
    if (S) raf = requestAnimationFrame(loop);
  }
  function free(x, y, r = .28) { return !wall(Math.floor(x - r), Math.floor(y - r)) && !wall(Math.floor(x + r), Math.floor(y - r)) && !wall(Math.floor(x - r), Math.floor(y + r)) && !wall(Math.floor(x + r), Math.floor(y + r)); }
  const fieldAt = (f, x, y) => f[Math.floor(x) + Math.floor(y) * GW];
  // krok w stronę malejącej odległości na mapie BFS
  function stepField(s, f, sp, dt, gx, gy) {
    const cx = Math.floor(s.x), cy = Math.floor(s.y), here = f[cx + cy * GW];
    let tx, ty;
    if (here <= 0) { tx = gx; ty = gy; }
    else { let best = null; for (const [dx, dy] of [[1, 0], [-1, 0], [0, 1], [0, -1]]) { const v = f[cx + dx + (cy + dy) * GW]; if (v >= 0 && v < here && (!best || v < best[2])) best = [cx + dx, cy + dy, v]; }
      if (!best) { tx = cx + .5; ty = cy + .5; } else { tx = best[0] + .5; ty = best[1] + .5;
        // najpierw wyrównaj do środka korytarza, potem skręcaj (nie ścinaj rogów ścian)
        if (best[0] !== cx && Math.abs(s.y - (cy + .5)) > .12) tx = s.x, ty = cy + .5;
        if (best[1] !== cy && Math.abs(s.x - (cx + .5)) > .12) tx = cx + .5, ty = s.y; } }
    const dx = tx - s.x, dy = ty - s.y, d = Math.hypot(dx, dy); if (d < .001) return;
    const m = Math.min(d, sp * dt); s.x += dx / d * m; s.y += dy / d * m; s.a = Math.atan2(dy, dx); s.moving = true;
  }
  function update(dt) {
    S.t += dt; S.inv = Math.max(0, S.inv - dt); S.shake = Math.max(0, S.shake - dt);
    const run = S.mode === 'run';
    let moved = false;
    if (run) {
      let mx = (keys.r ? 1 : 0) - (keys.l ? 1 : 0), my = (keys.d ? 1 : 0) - (keys.u ? 1 : 0);
      if (!mx && !my && ptr) { const dx = ptr[0] - S.x, dy = ptr[1] - S.y, d = Math.hypot(dx, dy); if (d > .2) { mx = dx / d; my = dy / d; } }
      const m = Math.hypot(mx, my);
      if (m) {
        mx /= m; my /= m; const sp = 3.1 * dt, ox = S.x, oy = S.y;
        if (free(S.x + mx * sp, S.y)) S.x += mx * sp;
        if (free(S.x, S.y + my * sp)) S.y += my * sp;
        moved = Math.hypot(S.x - ox, S.y - oy) > .001;
        S.dir = Math.atan2(my, mx); S.walk += dt * 9;
        if (Math.floor(S.walk / Math.PI) !== Math.floor((S.walk - dt * 9) / Math.PI)) fx('stepStone');
      }
    }
    S.still = moved ? 0 : S.still + dt;
    // Dominika idzie tuż za Adamem — po jego śladach (nie przez ściany)
    { const tr = S.trail, lp = tr[tr.length - 1]; if (Math.hypot(S.x - lp[0], S.y - lp[1]) > .06) { tr.push([S.x, S.y]); if (tr.length > 80) tr.shift(); }
      let need = .95, k = tr.length - 1, tx = tr[k][0], ty = tr[k][1];
      for (; k > 0 && need > 0; k--) { const d = Math.hypot(tr[k][0] - tr[k - 1][0], tr[k][1] - tr[k - 1][1]); if (d >= need) { const f = need / d; tx = tr[k][0] + (tr[k - 1][0] - tr[k][0]) * f; ty = tr[k][1] + (tr[k - 1][1] - tr[k][1]) * f; need = 0; break; } need -= d; tx = tr[k - 1][0]; ty = tr[k - 1][1]; }
      const dx = tx - S.lx, dy = ty - S.ly, d = Math.hypot(dx, dy);
      if (d > 2.5) { S.lx = tx; S.ly = ty; } // po skoku (np. powrót do pochodni) — od razu przy Adamie
      else if (d > .01) { const m = Math.min(d, Math.max(3.1, d * 6) * dt); S.lx += dx / d * m; S.ly += dy / d * m; S.ldir = Math.atan2(dy, dx); S.lwalk += dt * 9; } }
    // kamera i odkryte kafelki (mapka)
    S.cam += (Math.max(0, Math.min(MW - CW, OX + S.x * T - CW / 2)) - S.cam) * Math.min(1, dt * 6);
    placeLena();
    const hx = Math.floor(S.x), hy = Math.floor(S.y);
    for (let y = hy - 3; y <= hy + 3; y++) for (let x = hx - 4; x <= hx + 4; x++) if (x >= 0 && y >= 0 && x < GW && y < GH) S.seen[x + y * GW] = 1;
    const ti = hx + hy * GW; if (S.ft !== ti) { S.ft = ti; S.field = bfs(hx, hy); }
    // --- skorpiony ---
    const spd = easy ? 1.7 : 2.25, wake = easy ? 3 : 4, keep = easy ? 6 : 8;
    let chasing = 0;
    for (const s of S.sc) {
      s.moving = false; s.stun = Math.max(0, s.stun - dt);
      const pd = fieldAt(S.field, s.x, s.y), near = pd >= 0 ? pd : 99;
      if (s.st === 'idle' || s.st === 'home') {
        // budzą się, gdy Adam jest blisko i się rusza
        if (run && moved && near <= wake) { s.st = 'chase'; if (!s.ex) { s.ex = 1; } fx('stepStone'); }
      }
      if (s.st === 'chase') {
        if (S.still > .35) { s.st = 'freeze'; s.frz = 0; }
        else if (near > keep + 4) s.st = 'home';
        else if (s.stun <= 0) stepField(s, S.field, spd * (1 + s.p * .15), dt, S.x, S.y);
        if (s.st === 'chase') chasing++;
      } else if (s.st === 'freeze') {
        s.frz += dt;
        if (run && moved && near <= keep - 2) { s.st = 'chase'; s.frz = 0; }
        else if (s.frz > 1.6) s.st = 'home';
      } else if (s.st === 'home') {
        const f = NEST_FIELD[s.nest], n = NESTS[s.nest].r;
        if (inRect(n, s.x, s.y) && fieldAt(f, s.x, s.y) <= 1) { s.st = 'idle'; s.wait = .5; }
        else stepField(s, f, .9, dt, (n[0] + n[2]) / 2 + .5, (n[1] + n[3]) / 2 + .5);
      } else { // idle: krążą po swojej sali
        s.wait -= dt;
        if (s.wait <= 0) { const n = NESTS[s.nest].r; const dx = s.tx - s.x, dy = s.ty - s.y, d = Math.hypot(dx, dy);
          if (d < .05) { s.tx = n[0] + .5 + Math.random() * (n[2] - n[0]); s.ty = n[1] + .5 + Math.random() * (n[3] - n[1]); s.wait = .4 + Math.random() * 1.6; }
          else { const m = Math.min(d, .7 * dt); s.x += dx / d * m; s.y += dy / d * m; s.a = Math.atan2(dy, dx); s.moving = true; } }
      }
    }
    // chmara się rozpycha (nie zlewa się w jedną kropkę)
    for (let i = 0; i < S.sc.length; i++) for (let j = i + 1; j < S.sc.length; j++) {
      const a = S.sc[i], b = S.sc[j], dx = b.x - a.x, dy = b.y - a.y, d = Math.hypot(dx, dy);
      if (d < .45 && d > .001) { const p = (.45 - d) / 2, ux = dx / d * p, uy = dy / d * p;
        if (free(a.x - ux, a.y - uy, .18)) { a.x -= ux; a.y -= uy; } if (free(b.x + ux, b.y + uy, .18)) { b.x += ux; b.y += uy; } }
    }
    S.chasing = chasing;
    if (!run) return;
    // komunikaty Dominiki
    if (chasing && !S.said.chase) { S.said.chase = 1; lena('Ruszyły na ciebie! Stój — nie ruszaj się, one reagują na ruch!', 'f'); }
    if (chasing >= 4 && !S.said.swarm) { S.said.swarm = 1; lena('Cała chmara wylazła z sali! Zamarznij albo uciekaj, Adamie!', 'f'); }
    if (S.sc.some(s => s.st === 'freeze') && !chasing && S.said.chase && !S.said.froze) { S.said.froze = 1; lena('Dobrze… stoją. Poczekaj, aż wrócą do swojej nory.', 'n'); }
    $s('sTip').textContent = chasing ? `Gonią cię skorpiony (${chasing})! Stań nieruchomo.` : S.sc.some(s => s.st === 'freeze') ? 'Nie ruszaj się… skorpiony nasłuchują.' : 'Znajdź złote odrzwia na wschodzie. Omijaj gniazda skorpionów.';
    // pochodnie = punkty kontrolne
    TORCHES.forEach((p, i) => { if (!S.lit.includes(i) && Math.hypot(p[0] - S.x, p[1] - S.y) < 1.3) { S.lit.push(i); S.cp = p.slice(); fx('fire'); $s('sTip').textContent = 'Pochodnia zapalona — tu wrócisz po ukąszeniu.'; if (S.lit.length === 1) lena('Dobrze! Pochodnie jeszcze działają — kapłani lubili mieć światło na drodze powrotnej.', 'h'); } });
    // surowica i notes Marlowa w bocznej komnacie
    if (!S.serum && Math.hypot(SERUM[0] - S.x, SERUM[1] - S.y) < .8) { S.serum = 1; S.max++; S.hp = S.max; drawHp(); fx('take'); lena('Apteczka poprzedniego badacza — i fiolka surowicy! Biedak nie zdążył jej użyć.', 'h'); }
    if (!S.marlow && Math.hypot(SKELETON[0] + .5 - S.x, SKELETON[1] - S.y) < 1) { S.marlow = 1; fx('paper'); lena('Przy szkielecie leży notes… „H. Marlow, 1898”! To on, Adamie. Skorpiony dopadły go zaraz na początku labiryntu. Zabieram notes — przeczytamy na górze.', 'n'); }
    // ukąszenia
    for (const s of S.sc) {
      const d = Math.hypot(s.x - S.x, s.y - S.y);
      if (d < .55 && S.inv <= 0) {
        S.hp--; S.stings++; S.inv = 1.8; S.shake = .4; drawHp(); A.sfx('bad'); fx('stone');
        const k = Math.max(.01, d), ox = S.x, oy = S.y; S.x += (S.x - s.x) / k * .5; S.y += (S.y - s.y) / k * .5;
        if (!free(S.x, S.y)) { S.x = ox; S.y = oy; }
        S.sc.forEach(o => { if (Math.hypot(o.x - S.x, o.y - S.y) < 2) o.stun = 1.2; }); // po ukąszeniu chmara na chwilę się cofa
        if (S.hp <= 0) return fail();
        lena(['Au! Ukąsił cię?! Szybko, surowica!', 'Adamie! Stań w miejscu, kiedy idą!', 'Jeszcze jedno ukąszenie i będę cię nieść.'][S.stings % 3], 'f');
        break;
      }
    }
    // komora grobowa
    if (S.x > EXIT[0] - .1 && Math.abs(S.y - (EXIT[1] + .5)) < .8) win();
  }
  function win() {
    S.mode = 'win'; fx('solve');
    menu(`<div class="rline"><svg viewBox="0 0 100 100">${PORTRAIT.lena('h')}</svg><p><b>Dominika:</b> Złote odrzwia z okiem Horusa… Adamie, to wejście do komory grobowej Amenhotepa!</p></div><div class="row"><button class="main" id="sEnd">Wejdź do komory</button></div>`);
    $s('sEnd').onclick = () => { const r = { stings: S.stings, marlow: S.marlow }; stop(); onWin && onWin(r); };
  }
  function stop() {
    cancelAnimationFrame(raf); S = null; keys = {}; ptr = null;
    if ($s('scorp')) { $s('scorp').hidden = true; $s('sMenu').hidden = true; $s('sLena').hidden = true; }
    $('panel').classList.remove('racing');
  }

  /* ---------- rysowanie ---------- */
  const EL = (x, y, rx, ry, c, rot = 0) => { g.fillStyle = c; g.beginPath(); g.ellipse(x, y, Math.max(.1, rx), Math.max(.1, ry), rot, 0, 7); g.fill(); };
  function drawMap() {
    const x0 = Math.max(0, Math.floor((S.cam - OX) / T) - 1), x1 = Math.min(GW - 1, Math.ceil((S.cam + CW - OX) / T) + 1);
    for (let y = 0; y < GH; y++) for (let x = x0; x <= x1; x++) {
      const px = OX + x * T, py = OY + y * T, h = hash(x * 31 + y * 7);
      if (!grid[y][x]) {
        const nest = NESTS.some(n => inRect(n.r, x, y) && x <= n.r[2] && y <= n.r[3]);
        g.fillStyle = nest ? `hsl(26, ${30 + h * 10}%, ${24 + h * 6}%)` : `hsl(32, ${28 + h * 10}%, ${30 + h * 7}%)`; g.fillRect(px, py, T, T);
        g.strokeStyle = 'rgba(30,18,8,.45)'; g.lineWidth = 1.5; g.strokeRect(px + .75, py + .75, T - 1.5, T - 1.5);
        if (h > .7) { g.strokeStyle = 'rgba(30,18,8,.35)'; g.beginPath(); g.moveTo(px + 6, py + 10 + h * 10); g.lineTo(px + 20, py + 18); g.lineTo(px + 30, py + 14 + h * 12); g.stroke(); }
        if (nest && h < .3) { EL(px + 8 + h * 60, py + 12 + h * 40, 3, 2, 'rgba(230,210,170,.35)'); EL(px + 26, py + 28, 2, 1.2, 'rgba(230,210,170,.3)'); } // kosteczki w gnieździe
        else if (h < .12) EL(px + 10 + h * 100, py + 26, 2.5, 1.6, 'rgba(240,210,160,.4)');
      } else {
        g.fillStyle = '#2e1e10'; g.fillRect(px, py, T, T);
        if (!wall(x, y + 1)) {
          const gr = g.createLinearGradient(0, py + T - 14, 0, py + T); gr.addColorStop(0, '#7a5a34'); gr.addColorStop(1, '#5a3e22');
          g.fillStyle = gr; g.fillRect(px, py + T - 14, T, 14);
          if (h > .55) { g.strokeStyle = '#3a2614'; g.lineWidth = 1.4; g.beginPath(); g.arc(px + 20, py + T - 7, 3.5, 0, 7); g.moveTo(px + 9, py + T - 11); g.lineTo(px + 9, py + T - 3); g.moveTo(px + 30, py + T - 11); g.lineTo(px + 33, py + T - 3); g.stroke(); }
        }
        if (!wall(x, y - 1)) { g.fillStyle = '#4a3220'; g.fillRect(px, py, T, 3); }
      }
    }
    // szkielet poprzedniego badacza
    { const px = OX + SKELETON[0] * T, py = OY + SKELETON[1] * T; g.strokeStyle = '#e8dcc0'; g.lineWidth = 3; g.lineCap = 'round'; g.beginPath(); g.moveTo(px, py - 8); g.lineTo(px, py + 10); g.moveTo(px - 9, py - 2); g.lineTo(px + 9, py - 2); g.moveTo(px - 3, py + 10); g.lineTo(px - 8, py + 20); g.moveTo(px + 3, py + 10); g.lineTo(px + 7, py + 20); g.stroke(); EL(px, py - 13, 5, 5.5, '#e8dcc0'); EL(px - 2, py - 14, 1.2, 1.4, '#2a1a0a'); EL(px + 2, py - 14, 1.2, 1.4, '#2a1a0a'); EL(px + 16, py - 10, 7, 4, '#6a4a2a');
      if (!S.marlow) { g.fillStyle = '#5a3418'; g.fillRect(px + 12, py + 6, 14, 10); g.fillStyle = '#e8d6a0'; g.fillRect(px + 14, py + 8, 10, 1.5); EL(px + 19, py + 11, 9 + Math.sin(S.t * 4) * 2, 7, 'rgba(255,220,140,.18)'); } }
    if (!S.serum) { const px = OX + SERUM[0] * T, py = OY + SERUM[1] * T; EL(px, py, 4, 7, '#8ad0c0'); g.fillStyle = '#4a3a2a'; g.fillRect(px - 2, py - 10, 4, 4); EL(px, py + 2, 2.5, 3.5, '#c0fff0'); }
    // złote odrzwia komory grobowej (w prawej ścianie)
    { const px = OX + (EXIT[0] + 1) * T, py = OY + EXIT[1] * T; const gr = g.createLinearGradient(px, py, px + T, py + T); gr.addColorStop(0, '#ffe08a'); gr.addColorStop(1, '#a87a20');
      g.fillStyle = gr; g.fillRect(px - 8, py - 10, 14, T + 20); g.fillStyle = '#1a0e04'; g.fillRect(px - 4, py - 2, 8, T + 4);
      g.strokeStyle = '#2a8a88'; g.lineWidth = 2; g.beginPath(); g.ellipse(px - 1, py + T / 2, 3.5, 7, 0, 0, 7); g.stroke(); EL(px - 1, py + T / 2, 1.8, 1.8, '#2a8a88'); }
    // pochodnie
    TORCHES.forEach((p, i) => { const px = OX + p[0] * T, py = OY + p[1] * T, on = S.lit.includes(i); g.fillStyle = '#3a2614'; g.fillRect(px - 3, py - 4, 6, 14); g.fillStyle = '#6a4a2a'; g.fillRect(px - 6, py - 6, 12, 4);
      if (on) { const f = Math.sin(S.t * 18 + i) * 2; EL(px, py - 12, 5 + f * .4, 9 + f, '#ff9a2a'); EL(px, py - 10, 3, 5, '#ffe08a'); } else EL(px, py - 9, 3, 2, '#1a1008'); });
  }
  function scorpion(s) {
    const px = OX + s.x * T, py = OY + s.y * T; if (px < S.cam - 40 || px > S.cam + CW + 40) return;
    const w = S.t * (s.moving ? 24 : 3);
    g.save(); g.translate(px, py); g.rotate(s.a);
    EL(2, 3, 16, 9, 'rgba(0,0,0,.35)');
    g.strokeStyle = '#2a1a08'; g.lineWidth = 2; g.lineCap = 'round';
    for (let i = 0; i < 4; i++) for (const sd of [-1, 1]) { const o = Math.sin(w + i * 1.3 + (sd > 0 ? Math.PI : 0)) * 3; g.beginPath(); g.moveTo(-3 + i * 4, sd * 3); g.lineTo(-4 + i * 4 + o, sd * 9); g.lineTo(-7 + i * 4 + o, sd * 13); g.stroke(); }
    const chase = s.st === 'chase', open = chase ? Math.sin(S.t * 14 + s.p * 7) * .5 + .5 : 0;
    for (const sd of [-1, 1]) { g.lineWidth = 3; g.strokeStyle = '#3a2410'; g.beginPath(); g.moveTo(9, sd * 3); g.lineTo(15, sd * (8 + open * 3)); g.lineTo(20, sd * (6 + open * 3)); g.stroke(); EL(22, sd * (6 + open * 3), 4.5, 3, '#4a2e12', sd * .4); EL(25, sd * (4.5 + open * 4), 2.6, 1.3, '#4a2e12', sd * (.6 + open)); }
    EL(4, 0, 9, 5.5, chase ? '#5a2a10' : '#4a2e12'); EL(5, -1.5, 6, 2, '#7a5226');
    const tw = Math.sin(S.t * (chase ? 9 : 3) + s.p * 9) * (chase ? .4 : .25);
    let tx = -5, ty = 0, ang = Math.PI + tw;
    for (let i = 0; i < 5; i++) { ang += .38; tx += Math.cos(ang) * 5; ty += Math.sin(ang) * 5; EL(tx, ty, 3.4 - i * .3, 3 - i * .3, i % 2 ? '#5a3816' : '#4a2e12'); }
    EL(tx + Math.cos(ang + .5) * 4, ty + Math.sin(ang + .5) * 4, 2.4, 1.4, '#c8a040', ang);
    g.restore();
    // znacznik stanu: ! — goni, ? — nasłuchuje
    if (s.st === 'chase' || s.st === 'freeze') { g.font = '700 18px Cinzel, Georgia, serif'; g.textAlign = 'center'; g.fillStyle = s.st === 'chase' ? '#ff5a3a' : '#ffe08a'; g.fillText(s.st === 'chase' ? '!' : '?', px, py - 18); }
  }
  function hero() {
    const px = OX + S.x * T, py = OY + S.y * T, b = Math.sin(S.walk) * 2;
    g.save(); g.translate(px, py);
    EL(2, 4, 13, 9, 'rgba(0,0,0,.35)');
    g.rotate(S.dir - Math.PI / 2);
    EL(-9, b, 3.6, 5, '#5a4a2e'); EL(9, -b, 3.6, 5, '#5a4a2e');
    EL(0, -2, 11, 7, '#7a6a44'); EL(0, -6, 7, 4, '#3e4a28');
    EL(10, 8 - b, 3.5, 3.5, '#ffd070'); EL(10, 8 - b, 6, 6, 'rgba(255,200,100,.3)');
    EL(0, 0, 9, 9, '#6e4c2a'); EL(0, 0, 6, 6, '#8a6438'); g.strokeStyle = '#3a2414'; g.lineWidth = 1.6; g.beginPath(); g.arc(0, 0, 6, 0, 7); g.stroke();
    g.restore();
  }
  function lenaTop() {
    const px = OX + S.lx * T, py = OY + S.ly * T, b = Math.sin(S.lwalk) * 2;
    g.save(); g.translate(px, py);
    EL(2, 4, 12, 8, 'rgba(0,0,0,.35)');
    g.rotate(S.ldir - Math.PI / 2);
    EL(-8, b, 3.2, 4.6, '#d8c4a0'); EL(8, -b, 3.2, 4.6, '#d8c4a0'); // ramiona
    EL(0, -2, 9.5, 6.5, '#d8c8a0'); EL(-4, -4, 3, 3.6, '#7a4a24'); // bluzka, torba
    EL(0, 0, 7.5, 7.5, '#b8501e'); EL(0, -5.5, 4, 3.4, '#a04418'); EL(-1.5, 1.5, 3, 2.4, '#d06a30'); // rude włosy i kok
    g.restore();
  }
  function minimap() {
    const s = 3, mx = CW - GW * s - 14, my = CH - GH * s - 14;
    g.fillStyle = 'rgba(10,6,2,.75)'; g.fillRect(mx - 4, my - 4, GW * s + 8, GH * s + 8); g.strokeStyle = '#8a6a3a'; g.lineWidth = 1; g.strokeRect(mx - 4.5, my - 4.5, GW * s + 9, GH * s + 9);
    for (let y = 0; y < GH; y++) for (let x = 0; x < GW; x++) if (S.seen[x + y * GW] && !grid[y][x]) { g.fillStyle = '#b8945a'; g.fillRect(mx + x * s, my + y * s, s, s); }
    S.lit.forEach(i => { g.fillStyle = '#ff9a2a'; g.fillRect(mx + Math.floor(TORCHES[i][0]) * s - 1, my + Math.floor(TORCHES[i][1]) * s - 1, 4, 4); });
    g.fillStyle = '#ffe08a'; g.fillRect(mx + (EXIT[0] + 1) * s - 1, my + EXIT[1] * s - 1, 3, 4); // odrzwia (Dominika wie, że są na wschodzie)
    S.sc.forEach(o => { if (o.st === 'chase' && S.seen[Math.floor(o.x) + Math.floor(o.y) * GW]) { g.fillStyle = '#ff5a3a'; g.fillRect(mx + o.x * s - 1, my + o.y * s - 1, 2, 2); } });
    g.fillStyle = '#fff'; g.fillRect(mx + S.x * s - 1.5, my + S.y * s - 1.5, 3, 3);
  }
  function draw() {
    const sx = S.shake > 0 ? (Math.random() - .5) * 8 : 0, sy = S.shake > 0 ? (Math.random() - .5) * 8 : 0, cam = Math.round(S.cam);
    g.setTransform(1, 0, 0, 1, 0, 0); g.fillStyle = '#120a05'; g.fillRect(0, 0, CW, CH);
    g.setTransform(1, 0, 0, 1, sx - cam, sy);
    drawMap();
    S.sc.forEach(scorpion);
    lenaTop();
    if (!(S.inv > 0 && Math.floor(S.inv * 12) % 2)) hero();
    // ciemność z dziurami światła (lampa, zapalone pochodnie, poświata odrzwi)
    dg.globalCompositeOperation = 'source-over'; dg.clearRect(0, 0, CW, CH); dg.fillStyle = 'rgba(6,3,1,.97)'; dg.fillRect(0, 0, CW, CH);
    dg.globalCompositeOperation = 'destination-out';
    const hole = (x, y, r, a = 1) => { x -= cam; if (x < -r || x > CW + r) return; const gr = dg.createRadialGradient(x, y, r * .15, x, y, r); gr.addColorStop(0, `rgba(0,0,0,${a})`); gr.addColorStop(.6, `rgba(0,0,0,${a * .75})`); gr.addColorStop(1, 'rgba(0,0,0,0)'); dg.fillStyle = gr; dg.beginPath(); dg.arc(x, y, r, 0, 7); dg.fill(); };
    const fl = 1 + Math.sin(S.t * 13) * .03 + Math.sin(S.t * 7.3) * .02;
    hole(OX + S.x * T + sx, OY + S.y * T + sy, 4.3 * T * fl);
    S.lit.forEach(i => hole(OX + TORCHES[i][0] * T, OY + TORCHES[i][1] * T, 3 * T * fl, .9));
    hole(OX + (EXIT[0] + 1) * T, OY + (EXIT[1] + .5) * T, 1.8 * T, .6);
    g.setTransform(1, 0, 0, 1, 0, 0); g.drawImage(dk, 0, 0);
    const hx = OX + S.x * T - cam, hy = OY + S.y * T;
    const gr = g.createRadialGradient(hx, hy, 10, hx, hy, 4.3 * T);
    gr.addColorStop(0, 'rgba(255,170,80,.16)'); gr.addColorStop(1, 'rgba(255,170,80,0)'); g.fillStyle = gr; g.fillRect(0, 0, CW, CH);
    // gonione skorpiony widać jako czerwone oczka także w ciemności
    S.sc.forEach(o => { if (o.st !== 'chase') return; const ox = OX + o.x * T - cam, oy = OY + o.y * T; if (Math.hypot(ox - hx, oy - hy) < 4 * T) return; EL(ox - 2, oy, 1.6, 1.6, 'rgba(255,80,40,.85)'); EL(ox + 2, oy, 1.6, 1.6, 'rgba(255,80,40,.85)'); });
    minimap();
  }
  return { start, stop, get active() { return !!S; }, _state: () => S, _tick: dt => { if (S) update(dt); if (S) draw(); },
    _map: { grid, NESTS, TORCHES, START, EXIT },
    nearExit() { if (S) { S.x = EXIT[0] - .5; S.y = EXIT[1] + .5; } },
    heal() { if (S) { S.hp = S.max; drawHp(); } } };
})();
