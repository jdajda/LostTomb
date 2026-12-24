/* =====================================================================
   WALKA W GABINECIE — etap zręcznościowy części 0.
   Widok z boku, płótno 1280×720. Dwaj zamaskowani napastnicy.
   ← → — krok · A (lub Q) — cios · S — blok (przytrzymaj) · D — mocny cios · P — pauza.
   Napastnik zapowiada cios czerwonym błyskiem: wtedy blok albo krok w tył.
   Po chybionym ciosie jest odsłonięty (żółty) — trafienie jest mocniejsze. Na serie szybkich ciosów się zasłania.
   ===================================================================== */
const FIGHT = (() => {
  const CW = 1280, CH = 720, FLOOR = 650, SC = .62, MINX = 60, MAXX = 1220, LX = 520, PX = 967, K = 1.5; // logika w jednostkach płótna 1280×720; scena gabinetu 1920×1080 = ×1.5
  // postacie rysujemy tymi samymi rysunkami co w scenie dialogowej (Dominika 780, profesor 1450 — tam gdzie stali)
  const Y = k => FLOOR - k * SC;
  let S = null, cv, g, raf = 0, keys = {}, onWin = null, easy = false, fails = 0, last = 0;
  const $f = id => document.getElementById(id);

  function build() {
    if ($f('fight')) return;
    $('scene').insertAdjacentHTML('beforeend', `<div id="fight" class="mgame" hidden>
      <canvas id="fc" width="${CW}" height="${CH}"></canvas>
      <div class="rhud"><div><div class="rlab">Adam</div><div class="rhp fhats" id="fHp"></div></div><div class="stip" id="fTip">A / Q — cios · S — blok · D — mocny cios · ← → — krok</div><div><div class="rlab">Napastnicy</div><div class="rtr" id="fEn"></div></div></div>
      <div class="rlena" id="fLena" hidden><svg viewBox="0 0 100 100" id="fPort"></svg><span id="fSay"></span></div>
      <div class="ftouch"><button data-k="l" aria-label="Krok w lewo">◀</button><button data-k="r" aria-label="Krok w prawo">▶</button><button data-k="a" aria-label="Cios">Cios</button><button data-k="s" aria-label="Blok">Blok</button><button data-k="d" aria-label="Mocny cios">Mocny</button></div>
      <div class="overlay" id="fMenu" hidden><div class="card" id="fCard"></div></div>
    </div>`);
    cv = $f('fc'); g = cv.getContext('2d');
    $f('fight').querySelectorAll('.ftouch button').forEach(b => {
      const k = b.dataset.k;
      b.onpointerdown = e => { e.preventDefault(); press(k, true); };
      b.onpointerup = b.onpointerleave = b.onpointercancel = () => press(k, false);
    });
  }
  const KM = { ArrowLeft: 'l', ArrowRight: 'r', KeyA: 'a', KeyQ: 'a', KeyS: 's', KeyD: 'd', Space: 'a' };
  function press(k, down) {
    if (!S) return;
    if (down && !keys[k]) { if (k === 'a') punch(false); if (k === 'd') punch(true); }
    keys[k] = down ? 1 : 0;
  }
  addEventListener('keydown', e => { if (!S) return; if (KM[e.code]) { e.preventDefault(); if (!e.repeat) press(KM[e.code], true); } if ((e.code === 'KeyP' || e.code === 'Escape') && S.mode === 'run') pause(); });
  addEventListener('keyup', e => { if (KM[e.code]) press(KM[e.code], false); });
  document.addEventListener('visibilitychange', () => { if (document.hidden && S && S.mode === 'run') pause(); });

  function start(cb) {
    build(); onWin = cb; fails = 0;
    $f('fight').hidden = false; $('panel').classList.add('racing');
    // na scenie gabinetu zostaje tło; Adama i napis z nazwą sali chowamy — walczą postacie z płótna
    $('roomTitle').style.opacity = 0; heroPose = pose;
    $('sentence').textContent = 'Napaść w gabinecie';
    $('dtext').textContent = '← → — krok · A lub Q — cios · S — blok (przytrzymaj; w bloku ← → obraca) · D — mocny cios · P — pauza. Czerwony błysk = zaraz uderzy: blokuj albo cofnij się. Żółty = odsłonięty: bij!';
    A.setMood('chase'); A.setAmb(null);
    reset(); intro();
    cancelAnimationFrame(raf); last = performance.now(); raf = requestAnimationFrame(loop);
  }
  const INTR = ['wait', 'enter', 'sneak', 'bonk'];
  const active = e => !INTR.includes(e.st);
  function enemy(x, weapon, wait) { const hp = easy ? 4 : 5; return { x, hp, max: hp, st: wait ? 'wait' : 'idle', t: 0, weapon, dir: -1, hitT: 0, down: 0, cd: 1 + Math.random(), gone: 0, fleeY: 0 }; }
  function reset() {
    const EH = easy ? 4 : 7;
    S = { mode: 'menu', x: Math.max(200, Math.min(900, hero.x / K)), dir: -1, prof: { x: PX, hit: 0, t: 0 }, hp: easy ? 7 : 4, max: easy ? 7 : 4, taken: 0, act: null, actT: 0, inv: 0, block: 0, t: 0, walk: 0,
      en: [Object.assign(enemy(-70, 'knife', false), { hp: EH, max: EH }), enemy(1350, 'club', true)], poker: 0, pokerUsed: 0, vase: 0, said: {}, parts: [], shake: 0, flash: 0, vaseAnim: 0 };
    drawHp();
  }
  function menu(html) { $f('fCard').innerHTML = html; $f('fMenu').hidden = false; const b = $f('fCard').querySelector('button.main'); if (b) b.focus(); }
  function intro() {
    menu(`<h2>Napaść!</h2>
      <p>Światło gaśnie. Od strony kominka wpada zamaskowany człowiek z nożem — a chwilę później z prawej, zza sejfu, skrada się drugi, z pałką. Chcą odbitek papirusów.</p>
      <p><b>Sterowanie:</b> ← → — krok, <b>A</b> lub <b>Q</b> — cios, <b>S</b> — blok (przytrzymaj; w bloku strzałki obracają Adama — pilnuj pleców!), <b>D</b> — mocny cios z zamachu. Na ekranie dotykowym — przyciski na dole.</p>
      <p>Gdy nad napastnikiem zapali się <b style="color:#c02020">czerwony błysk</b>, zaraz uderzy — zablokuj albo cofnij się. Po chybionym ciosie napastnik świeci na <b style="color:#b08000">żółto</b> — wtedy twój cios liczy się podwójnie. Przy kominku stoi pogrzebacz.</p>
      <div class="row"><button class="main" id="fGo">Do walki!</button><button id="fEasy">${easy ? 'Normalna walka' : 'Łatwiej (sam cios, blok automatyczny)'}</button></div>`);
    $f('fGo').onclick = go;
    $f('fEasy').onclick = () => { easy = !easy; reset(); intro(); };
  }
  function go() { $f('fMenu').hidden = true; A.init(); S.mode = 'run'; fx('slam'); lena('Adamie, z lewej!', 'f'); }
  function pause() {
    S.mode = 'pause';
    menu(`<h2>Pauza</h2><div class="row"><button class="main" id="fRes">Dalej</button><button id="fRe">Od początku</button></div>`);
    $f('fRes').onclick = () => { $f('fMenu').hidden = true; S.mode = 'run'; };
    $f('fRe').onclick = () => { reset(); go(); };
  }
  function fail() {
    S.mode = 'fail'; fails++; mistakes++; stats(); A.sfx('bad');
    menu(`<h2>Adam pada…</h2><div class="rline"><svg viewBox="0 0 100 100">${PORTRAIT.lena('f')}</svg><p><b>Dominika:</b> Adamie! Wstawaj! Nie zostawiaj mnie z nimi samej!</p></div>
      <p>Spróbujesz jeszcze raz? Walka zaczyna się od nowa.</p>
      <div class="row"><button class="main" id="fRe">Jeszcze raz</button>${!easy && fails >= 2 ? '<button id="fEasy">Łatwiej</button>' : ''}</div>`);
    $f('fRe').onclick = () => { reset(); go(); };
    if ($f('fEasy')) $f('fEasy').onclick = () => { easy = true; reset(); go(); };
  }
  function win() {
    if (S.mode === 'win') return;
    S.mode = 'win'; fx('solve');
    setTimeout(() => { if (!S) return; menu(`<div class="rline"><svg viewBox="0 0 100 100">${PORTRAIT.lena('h')}</svg><p><b>Dominika:</b> Uciekli… Jeden zgubił coś przy drzwiach. Adamie — profesor!</p></div><div class="row"><button class="main" id="fEnd">Dalej</button></div>`);
      $f('fEnd').onclick = () => { const r = { taken: S.taken }; stop(); onWin && onWin(r); }; }, 2200);
  }
  function lena(text, ex = 'n') {
    $f('fPort').innerHTML = PORTRAIT.lena(ex); $f('fSay').innerHTML = `<b>Dominika:</b> ${text}`;
    const b = $f('fLena'); b.hidden = false; b.onclick = () => { clearTimeout(b._t); b.hidden = true; }; clearTimeout(b._t); b._t = setTimeout(() => b.hidden = true, Math.max(2600, text.length * 55));
  }
  function drawHp() {
    if (!S) return;
    $f('fHp').innerHTML = Array.from({ length: S.max }, (_, i) => `<i class="${i < S.hp ? 'on' : ''}"></i>`).join('');
    $f('fEn').innerHTML = S.en.map(e => `<span class="${e.hp <= 0 ? 'done' : ''}">${Array.from({ length: e.max }, (_, i) => `<i class="${i < e.hp ? 'on' : ''}"></i>`).join('')}</span>`).join('');
  }
  function spark(x, y, col, n = 12) { for (let i = 0; i < n; i++) S.parts.push({ x, y, vx: (Math.random() - .5) * 420, vy: -Math.random() * 300, l: .5, c: col }); }

  /* ---------- akcje Adama ---------- */
  function punch(heavy) {
    if (!S || S.mode !== 'run' || S.act) return;
    if (easy && heavy) heavy = false;
    // pogrzebacz przy kominku
    if (!heavy && !S.pokerUsed && S.x < 380 && !S.en.some(e => e.hp > 0 && Math.abs(e.x - S.x) < 130)) { S.poker = easy ? 10 : 6; S.pokerUsed = 1; fx('metal'); lena('Pogrzebacz! Teraz im pokaż!', 'h'); return; }
    S.act = heavy ? 'heavy' : 'jab'; S.actT = 0; S.hitDone = 0;
  }
  function target() {
    let best = null, bd = 1e9;
    for (const e of S.en) { if (e.hp <= 0 || !active(e) || e.down > 0) continue; const d = (e.x - S.x) * S.dir; if (d > -20 && d < bd) { bd = d; best = e; } }
    return best && bd < (S.act === 'heavy' ? 135 : 118) + (S.poker > 0 ? 22 : 0) ? best : null;
  }
  function hitEnemy(e, heavy) {
    let dmg = (heavy ? 2 : 1) + (S.poker > 0 && (heavy || easy) ? 1 : 0); const open = e.st === 'open';
    if (open) dmg += easy ? dmg : 1;
    // seria szybkich ciosów: napastnik się zasłania (w zasłonie ciosy nie wchodzą)
    const spam = S.t - (S.lastJab || -9) < .6; if (!heavy) S.lastJab = S.t;
    if (e.st === 'guard' && !heavy) { fx('click'); spark(e.x - 32 * SC * e.dir, Y(203), '#aaa', 5); return; }
    if (!heavy && !open && (e.st === 'idle' || (!easy && e.st === 'stagger' && spam)) && Math.random() < (easy ? .1 : spam ? .6 : .35)) { e.st = 'guard'; e.t = 0; fx('click'); spark(e.x - 32 * SC * e.dir, Y(203), '#aaa', 5); return; } // napastnik zasłania się
    const tough = !easy && !heavy && e.st === 'wind'; // w zamachu szybki cios go nie zatrzyma — tylko mocny
    e.hp = Math.max(0, e.hp - dmg); e.hitT = .25;
    if (!tough) { e.x += S.dir * (heavy ? 70 : 30); e.st = heavy ? 'down' : 'stagger'; e.t = 0; if (heavy) e.down = 1; }
    else if (!S.said.tough) { S.said.tough = 1; lena('Nie przerwiesz mu zamachu lekkim ciosem! Blokuj — albo mocno, z D!', 'f'); }
    S.shake = heavy ? .3 : .15; fx('punch'); if (heavy) fx('stepStone'); A.sfx('click'); spark(e.x, Y(236), open ? '#ffe060' : '#fff', open ? 18 : 10);
    if (open && !S.said.open) { S.said.open = 1; lena('Tak! Bij, kiedy się odsłoni!', 'h'); }
    if (e.hp <= 0) flee(e);
    drawHp();
    if (S.en.every(x => x.hp <= 0)) win();
  }
  // pokonany napastnik upuszcza broń i ucieka: pierwszy drzwiami (w lewo), drugi oknem (w prawo)
  function flee(e) {
    e.st = 'flee'; e.t = 0; e.fleeY = 0; e.fleeDir = S.en.indexOf(e) ? 1 : -1; e.dir = e.fleeDir; e.drop = e.x; fx('punch');
    const o = S.en.find(x => x.hp > 0); lena(!o ? 'Uciekają! Obaj!' : `Ucieka! Uważaj na drugiego — ma ${o.weapon === 'knife' ? 'nóż' : 'pałkę'}!`, 'h');
  }
  function hurt(e) {
    if (S.inv > 0) return;
    const blocking = easy ? !S.act : keys.s;
    if (blocking && (e.x - S.x) * S.dir > 0) { fx('metal'); spark(S.x + 46 * SC * S.dir, Y(223), '#cce', 8); S.x -= S.dir * 30; e.st = 'open'; e.t = 0; if (!S.said.block) { S.said.block = 1; lena('Dobry blok! Teraz on jest odsłonięty!', 'h'); } return; }
    S.hp--; S.taken++; S.inv = .9; S.shake = .35; S.flash = .25; S.x -= S.dir * 45; drawHp(); A.sfx('bad'); fx('punch');
    if (!S.said.hurt) { S.said.hurt = 1; lena('Blokuj, gdy zobaczysz czerwony błysk! Klawisz S!', 'f'); }
    if (S.hp <= 0) fail();
  }

  /* ---------- logika ---------- */
  function loop(now) { const dt = Math.max(0, Math.min(.05, (now - last) / 1000)); last = Math.max(last, now); if (S) update(dt); if (S) draw(); if (S) raf = requestAnimationFrame(loop); }
  function update(dt) {
    S.t += dt; S.inv = Math.max(0, S.inv - dt); S.shake = Math.max(0, S.shake - dt); S.flash = Math.max(0, S.flash - dt); S.poker = Math.max(0, S.poker - dt); S.vaseAnim = Math.max(0, S.vaseAnim - dt);
    S.parts = S.parts.filter(p => { p.x += p.vx * dt; p.y += p.vy * dt; p.vy += 900 * dt; p.l -= dt; return p.l > 0; });
    S.en.forEach(e => { if (e.st === 'flee') { if (e.t > .45) e.x += e.fleeDir * 330 * dt; if (e.x < -120 || e.x > CW + 120) e.fleeY = 1; } }); // najpierw się zatacza, potem ucieka
    if (S.mode !== 'run') return;
    // ruch Adama
    const mv = (keys.r ? 1 : 0) - (keys.l ? 1 : 0);
    const guardUp = keys.s && !easy; // w bloku Adam się nie obraca sam — ← → tylko odwraca go w miejscu
    if (mv && guardUp) S.dir = mv;
    else if (mv && !S.act) { S.x = Math.max(MINX, Math.min(MAXX, S.x + mv * 260 * dt)); S.walk += dt * 10; }
    const live = S.en.filter(e => e.hp > 0 && active(e));
    if (live.length && !guardUp) { const n = live.reduce((a, b) => Math.abs(a.x - S.x) < Math.abs(b.x - S.x) ? a : b); if (!S.act) S.dir = n.x > S.x ? 1 : -1; }
    // cios Adama
    if (S.act) {
      S.actT += dt; const heavy = S.act === 'heavy', hitAt = heavy ? .38 : .12, dur = heavy ? .7 : .32;
      if (!S.hitDone && S.actT >= hitAt) { S.hitDone = 1; const e = target(); if (e) hitEnemy(e, heavy); else fx('click'); }
      if (S.actT >= dur) S.act = null;
    }
    // drugi napastnik wchodzi do walki
    const [e1, e2] = S.en;
    const P = S.prof; if (P.hit) P.t += dt;
    if (e2.st === 'wait' && S.t > (easy ? 3.2 : 2.2)) { e2.st = 'sneak'; e2.t = 0; e2.x = 1350; fx('rope'); lena('Z prawej! Drugi skrada się do profesora!', 'f'); }
    // Dominika i wazon
    if (!S.vase && S.t > 8) { const near = S.en.find(e => e.hp > 1 && active(e) && Math.abs(e.x - LX) < 200); if (near || S.t > 20) { const e = near || S.en.find(x => x.hp > 1 && active(x)); if (e) { S.vase = 1; S.vaseAnim = .6; S.vaseTo = e; e.hp--; e.st = 'stagger'; e.t = 0; fx('metal'); spark(e.x, Y(304), '#4a7ab0', 20); lena('Masz! Wazon dynastii Ming… mam nadzieję, że to kopia.', 'h'); drawHp(); if (e.hp <= 0) { e.st = 'out'; if (S.en.every(x => x.hp <= 0)) win(); } } } }
    // napastnicy
    for (const e of S.en) {
      e.hitT = Math.max(0, e.hitT - dt); e.t += dt; e.cd -= dt;
      if (e.st === 'wait' || e.st === 'out' || e.st === 'flee') continue;
      // drugi napastnik: wskakuje oknem, skrada się do profesora i ogłusza go pałką
      if (e.st === 'enter') { e.x = 690; if (e.t > .9) { e.st = 'sneak'; e.t = 0; fx('stepStone'); } continue; }
      if (e.st === 'sneak') { const tx = P.x + 75; e.x += Math.sign(tx - e.x) * Math.min(Math.abs(tx - e.x), 190 * dt); e.dir = -1; if (Math.abs(tx - e.x) < 2) { e.st = 'bonk'; e.t = 0; fx('rope'); } continue; }
      if (e.st === 'bonk') { e.dir = -1; if (e.t > .45 && !P.hit) { P.hit = 1; P.t = 0; fx('punch'); S.shake = .3; spark(P.x + 10, Y(325), '#fff', 14); lena('Profesorze! Ty draniu…!', 'f'); }
        if (e.t > 1.3) { e.st = 'idle'; e.t = 0; e.cd = 1.2; e.hold = easy ? 1 : 0; if (!easy) lena('Ten od okna idzie na ciebie! Są dwaj — pilnuj pleców!', 'f'); } continue; }
      if (e.hold && e.st === 'idle') { if (e1.hp <= 3 || S.t > (easy ? 16 : 10) || Math.abs(S.x - e.x) < 230) { e.hold = 0; lena('Ten od okna idzie na ciebie!', 'f'); } else { e.dir = S.x > e.x ? 1 : -1; continue; } }
      e.dir = S.x > e.x ? 1 : -1;
      const d = Math.abs(S.x - e.x), want = 95;
      if (e.st === 'down') { if (e.t > (easy ? 1 : .8)) { e.st = 'idle'; e.down = 0; e.t = 0; e.cd = .6; } continue; }
      if (e.st === 'stagger') { if (e.t > .35) { e.st = 'idle'; e.t = 0; e.cd = Math.max(e.cd, .4); } continue; }
      if (e.st === 'guard') { if (e.t > .6) { e.st = 'idle'; e.t = 0; } continue; }
      if (e.st === 'open') { if (e.t > (easy ? 1 : .7)) { e.st = 'idle'; e.t = 0; e.cd = .5 + Math.random() * .6; } continue; }
      if (e.st === 'idle') {
        // dwaj aktywni napastnicy biorą Adama w kleszcze: jeden z lewej, drugi z prawej
        const mate = S.en.find(o => o !== e && o.hp > 0 && active(o) && !o.hold);
        const side = !easy && mate ? (S.en.indexOf(e) ? 1 : -1) : Math.sign(e.x - S.x) || 1;
        const tx = Math.max(MINX, Math.min(MAXX, S.x + side * want)), off = tx - e.x;
        if (Math.abs(off) > 12) { e.x += Math.sign(off) * Math.min(Math.abs(off), (Math.abs(off) > 150 ? 210 : 150) * dt); e.dir = Math.sign(off); if (Math.abs(S.x - e.x) < want + 10) e.dir = S.x > e.x ? 1 : -1; }
        else e.dir = S.x > e.x ? 1 : -1;
        // nie biją dokładnie w tej samej chwili
        if (mate && (mate.st === 'wind' || mate.st === 'strike') && e.cd < .35) e.cd = .35;
        if (e.cd <= 0 && Math.abs(S.x - e.x) < want + 40) { e.st = 'wind'; e.t = 0; e.struck = 0; }
      } else if (e.st === 'wind') {
        if (e.t >= (easy ? 1.0 : .52)) { e.st = 'strike'; e.t = 0; }
      } else if (e.st === 'strike') {
        if (!e.struck) { e.struck = 1; fx('rope'); if (!easy && Math.abs(S.x - e.x) < 175) e.x += Math.sign(S.x - e.x) * Math.min(35, Math.max(0, Math.abs(S.x - e.x) - 90)); if (Math.abs(S.x - e.x) < 125) hurt(e); else { e.st = 'open'; e.t = 0; } }
        else if (e.t > .25) { e.st = 'idle'; e.t = 0; e.cd = easy ? .9 + Math.random() * .9 : .55 + Math.random() * .6; }
        if (e.st !== 'strike') e.struck = 0;
      }
    }
    if (S.en.every(e => e.hp <= 0) && S.mode === 'run') win();
  }

  /* ---------- rysowanie ---------- */
  const R = (x, y, w, h, c) => { g.fillStyle = c; g.fillRect(x, y, w, h); };
  const EL = (x, y, rx, ry, c) => { g.fillStyle = c; g.beginPath(); g.ellipse(x, y, Math.max(.1, rx), Math.max(.1, ry), 0, 0, 7); g.fill(); };
  const LN = (x1, y1, x2, y2, w, c) => { g.strokeStyle = c; g.lineWidth = w; g.lineCap = 'round'; g.beginPath(); g.moveTo(x1, y1); g.lineTo(x2, y2); g.stroke(); };
  /* ---------- poza Adama (szkielet bohatera ze sceny) ---------- */
  function pose() {
    if (!S) return {};
    const k = S.act ? S.actT / (S.act === 'heavy' ? .7 : .32) : 0, blocking = keys.s && !easy;
    if (S.act === 'jab') { const w = k < .5 ? k * 2 : (1 - k) * 2; return { armFU: 30 + 62 * w, armFL: 70 - 70 * w, armBU: 20, armBL: 80, torso: 8 * w, legF: 12 * w, legB: -8 * w }; }
    if (S.act === 'heavy') { if (k < .5) { const w = k * 2; return { armFU: 30 + 120 * w, armFL: 70 + 30 * w, armBU: 10, armBL: 60, torso: -10 * w, legB: -14 * w }; }
      const w = Math.min(1, (1 - k) * 3); return { armFU: 95 * w + 30 * (1 - w), armFL: 0, armBU: -10, armBL: 40, torso: 16 * w, legF: 20 * w, legB: -10 * w }; }
    if (blocking) return { armFU: 115, armFL: 115, armBU: 105, armBL: 110, torso: -5, head: -4 };
    if (S.inv > .6) return { armFU: 10, armFL: 30, armBU: -20, armBL: 20, torso: -14, head: -10, brow: 3 };
    const wk = (keys.l || keys.r) && !S.act, sw = Math.sin(S.walk);
    return { armFU: 32 + (wk ? 6 * sw : 0), armFL: 75, armBU: 22, armBL: 80, legF: wk ? 22 * sw : 6, legB: wk ? -22 * sw : -6, torso: 3 };
  }
  /* ---------- postacie na scenie: te same rysunki co w dialogu ---------- */
  const thugArm = e => {
    const st = e.st, bonkUp = st === 'bonk' && e.t < .45;
    return st === 'wind' || bonkUp ? [60, -350] : st === 'strike' || st === 'bonk' ? [138, -228] : st === 'guard' ? [64, -300] : st === 'stagger' || st === 'down' ? [34, -168] : [54, -176];
  };
  function thugFig(e, i) {
    if (e.st === 'wait' || (e.st === 'flee' && e.fleeY >= 1)) return null;
    const X = e.x * K, Yb = 975 - i * 5, sc = .92, st = e.st;
    const lean = st === 'wind' || (st === 'bonk' && e.t < .45) ? -6 : st === 'strike' || st === 'bonk' ? 11 : st === 'stagger' ? -9 : st === 'guard' ? -3 : 0;
    const lie = st === 'flee' && e.t < .45 ? .25 * Math.sin(e.t / .45 * Math.PI) : st === 'down' ? Math.min(.55, e.t * 4) * (e.t < .7 ? 1 : Math.max(0, (1 - e.t) / .3)) : 0;
    const bob = st === 'sneak' || (st === 'flee' && e.t > .45) || (st === 'idle' && Math.abs(S.x - e.x) > 105) ? Math.abs(Math.sin(S.t * 9)) * -6 : 0;
    const op = st === 'flee' ? 1 : e.hitT > 0 && Math.floor(e.hitT * 30) % 2 ? .35 : 1;
    return { id: 'thug' + i, y: Yb, svg: `<g opacity="${op.toFixed(2)}"><g transform="translate(${X.toFixed(1)} ${(Yb + bob).toFixed(1)}) scale(${e.dir * sc} ${sc}) rotate(${(lean - 86 * lie).toFixed(1)})">${thugSvg(0, 0, 1, { arm: thugArm(e), weapon: st === 'out' || st === 'flee' ? null : e.weapon })}</g></g>` };
  }
  function drawScene(sx) {
    const box = $('npcs'), h = $('hero'); if (!box || !h) return;
    const figs = [];
    // Dominika: w miejscu ze sceny dialogowej; rzuca wazonem
    const vs = S.vaseAnim > 0, lx = LX * K;
    figs.push({ id: 'lena', y: 970, svg: lenaSvg(lx, 970, .94) + (!S.vase ? `<g transform="translate(${lx + 34} 836)"><ellipse cy="14" rx="11" ry="16" fill="#4a7ab0"/><rect x="-6" y="-6" width="12" height="7" fill="#4a7ab0"/></g>` : '') });
    if (vs && S.vaseTo) { const k = 1 - S.vaseAnim / .6, x0 = lx + 34, x1 = S.vaseTo.x * K, vx = x0 + (x1 - x0) * k, vy = 850 - Math.sin(k * Math.PI) * 140 + k * -40;
      figs.push({ id: 'vase', y: 971, svg: `<g transform="translate(${vx.toFixed(1)} ${vy.toFixed(1)}) rotate(${(k * 540).toFixed(0)})"><ellipse rx="11" ry="16" fill="#4a7ab0"/><rect x="-6" y="-20" width="12" height="7" fill="#4a7ab0"/></g>` }); }
    // profesor: tam gdzie stał; po ciosie pada do tyłu, z odbiciem
    { const P = S.prof, X = P.x * K, k = P.hit ? Math.min(1, Math.max(0, (P.t - .12) / .75)) : 0;
      const lie = k < .8 ? Math.pow(k / .8, 2) : 1 - Math.sin((k - .8) / .2 * Math.PI) * .07, bump = P.hit && P.t < .9 ? Math.sin(P.t * 18) * 6 * (1 - k) : 0;
      figs.push({ id: 'longhorn', y: 950, svg: `<g transform="translate(${bump.toFixed(1)} 0) rotate(${(-84 * lie).toFixed(1)} ${X} 950)">${longhornSvg(X, 950, .92)}</g>` +
        (P.hit && k >= 1 ? [0, 1, 2].map(i => { const a = S.t * 4 + i * 2.1; return `<text x="${(X - 300 + Math.cos(a) * 36).toFixed(0)}" y="${(925 + Math.sin(a) * 10).toFixed(0)}" font-size="30" fill="#ffe08a">✶</text>`; }).join('') : '') }); }
    S.en.forEach((e, i) => { const f = thugFig(e, i); if (f) figs.push(f);
      if (e.drop !== undefined) { const X = e.drop * K; figs.push({ id: 'drop' + i, y: 985, svg: e.weapon === 'club' ? `<path d="M${X - 50} 978 l100 -8" stroke="#5a3418" stroke-width="14" stroke-linecap="round"/>` : `<path d="M${X - 20} 980 l46 -4" stroke="#d8dce0" stroke-width="6" stroke-linecap="round"/><path d="M${X - 34} 981 l14 -1" stroke="#3a2a1a" stroke-width="9"/>` }); } });
    figs.sort((a, b) => a.y - b.y);
    curNpcs = figs.map(f => ({ id: f.id, x: 0, y: f.y }));
    box.innerHTML = figs.map(f => `<g id="npc_${f.id}">${f.svg}</g>`).join(''); box.appendChild(h);
    box.setAttribute('transform', `translate(${(sx * K).toFixed(1)} 0)`);
    // Adam: szkielet ze sceny
    hero.walking = false; hero.x = S.x * K; hero.y = 965; hero.dir = S.dir;
    h.style.opacity = S.inv > 0 && Math.floor(S.inv * 20) % 2 ? .35 : '';
  }
  function draw() {
    const sx = S.shake > 0 ? (Math.random() - .5) * 14 : 0;
    drawScene(sx);
    g.setTransform(1, 0, 0, 1, 0, 0); g.clearRect(0, 0, CW, CH);
    g.setTransform(1, 0, 0, 1, sx, 0);
    // znaczniki nad postaciami
    S.en.forEach(e => {
      if (e.st === 'wind') { const k = .5 + .5 * Math.sin(S.t * 30); g.fillStyle = `rgba(230,30,20,${.5 + .5 * k})`; g.beginPath(); g.arc(e.x, Y(440), 18 + k * 6, 0, 7); g.fill(); g.fillStyle = '#fff'; g.font = '700 26px Cinzel, serif'; g.textAlign = 'center'; g.fillText('!', e.x, Y(440) + 9); }
      if (e.st === 'open') { g.strokeStyle = 'rgba(255,220,60,.85)'; g.lineWidth = 4; g.beginPath(); g.ellipse(e.x, Y(190), 58 * SC, 215 * SC, 0, 0, 7); g.stroke(); }
      if (e.st === 'guard') { g.fillStyle = '#ccc'; g.font = '700 20px sans-serif'; g.textAlign = 'center'; g.fillText('zasłona', e.x, Y(430)); }
    });
    if (keys.s && !easy) { g.strokeStyle = 'rgba(180,200,255,.7)'; g.lineWidth = 5; g.beginPath(); g.arc(S.x + 40 * SC * S.dir, Y(230), 80 * SC, S.dir > 0 ? -1.2 : Math.PI - 1.2, S.dir > 0 ? 1.2 : Math.PI + 1.2); g.stroke(); }
    if (S.poker > 0) { g.fillStyle = '#ffe08a'; g.font = '700 22px Cinzel, serif'; g.textAlign = 'center'; g.fillText('Pogrzebacz: ' + Math.ceil(S.poker), S.x, Y(440)); }
    S.parts.forEach(p => { g.fillStyle = p.c; g.fillRect(p.x, p.y, 4, 4); });
    g.setTransform(1, 0, 0, 1, 0, 0);
    if (S.flash > 0) { g.fillStyle = `rgba(200,0,0,${S.flash})`; g.fillRect(0, 0, CW, CH); }
  }
  function stop() {
    cancelAnimationFrame(raf); S = null; keys = {}; heroPose = null; if ($('hero')) $('hero').style.opacity = ''; if ($('npcs')) $('npcs').removeAttribute('transform');
    if ($f('fight')) { $f('fight').hidden = true; $f('fMenu').hidden = true; $f('fLena').hidden = true; }
    $('panel').classList.remove('racing');
  }
  return { start, stop, get active() { return !!S; }, _state: () => S, _tick: dt => { if (S) update(dt); if (S) draw(); },
    _press: press,
    // narzędzia deweloperskie
    winNow() { if (S && S.mode === 'run') { S.en.forEach(e => { e.hp = 0; flee(e); }); drawHp(); win(); } },
    heal() { if (S) { S.hp = S.max; drawHp(); } } };
})();
