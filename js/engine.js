/* =====================================================================
   Silnik przygodówki point-and-click: ruch, animacje bohatera, czasowniki,
   ekwipunek, dialogi z portretami, notatnik, zbliżenia zagadek, zapis gry.
   ===================================================================== */
const $ = id => document.getElementById(id);
let F = {}, INV = [], NOTEBOOK = [], room = 'camp', verb = null, sel = null, busy = false, mistakes = 0, hints = 0, t0 = Date.now(), elapsed = 0;
const VERBS = [['look', 'Obejrzyj'], ['talk', 'Porozmawiaj'], ['use', 'Użyj'], ['take', 'Weź'], ['open', 'Otwórz'], ['push', 'Pchnij'], ['pull', 'Pociągnij']];
const VN = Object.fromEntries(VERBS);
const NOPE = {
  take: ['Nie mogę tego wziąć.', 'Muzeum by tego nie pochwaliło.', 'Gdybym brał wszystko, co mi się podoba, byłbym Strassem.', 'Za ciężkie. Albo za przykręcone. Albo jedno i drugie.', 'Kieszenie archeologa nie są z gumy.'],
  open: ['Tego nie da się otworzyć.', 'Nie ma tu nic do otwierania. Sprawdziłem dwa razy.', 'Otwieram… Nie, jednak nie.'],
  push: ['Nic się nie dzieje.', 'Pchnąłem. Wszechświat nie zareagował.', 'Archeologia to cierpliwość, nie przepychanki.', 'Stoi jak stało. Szacunek.'],
  pull: ['Nie ma za co pociągnąć.', 'Ciągnę… i nic. Jak dziekana za język.', 'Gdyby to było takie proste, nie potrzebowaliby archeologów.'],
  talk: ['Nie odpowiada. I bardzo dobrze.', 'Rozmawianie z przedmiotami to pierwszy objaw porażenia słonecznego.', 'Milczy. Wymowniej niż niejeden profesor.'],
  use: ['Nie wiem, co miałbym z tym zrobić.', 'Mam pomysł. Zły, ale mam.', 'Hmm. Nie.']
};
const nopeUsed = {};
function nope(v) { const a = NOPE[v], u = nopeUsed[v] || (nopeUsed[v] = []); if (u.length >= a.length) u.length = 0; let i; do i = Math.floor(Math.random() * a.length); while (u.includes(i)); u.push(i); return a[i]; }
const SAVE_KEY = 'tajemnica-grobowca-v1';

/* ---------- Bohater: sprite złożony z części (animowany kodem) ---------- */
const HERO_SVG = `<g id="hero"><ellipse cx="0" cy="0" rx="62" ry="12" fill="#000" opacity=".28"/><g id="hRoot">
  <g id="hArmB"><path class="hSl" d="M0 0 L-4 52" stroke="#57492f" stroke-width="19" stroke-linecap="round"/><g id="hArmBL"><path class="hSl" d="M0 0 L0 46" stroke="#57492f" stroke-width="17" stroke-linecap="round"/><circle cx="0" cy="52" r="9" fill="#c99670"/>
    <g id="hLamp" transform="translate(0 56)"><path d="M0 0 v8" stroke="#6a4a20" stroke-width="3"/><path d="M-12 8 h24 l-3 8 h-18z" fill="#c9a24a"/><path d="M-10 16 h20 v24 h-20z" fill="#ffe6a8" stroke="#8a6a20" stroke-width="2"/><path class="flame" d="M0 36 q-5 -8 0 -16 q5 8 0 16z" fill="#ff9a2a"/><path d="M-14 40 h28 l-3 8 h-22z" fill="#b8902e"/></g></g></g>
  <g id="hLegB"><path class="hTr b" d="M-14 -156 L-18 -26 L4 -26 L8 -156Z" fill="#7d6c4c"/><path d="M-22 -30 h28 l4 20 q0 10 -10 10 h-26z" fill="#2e1e12"/></g>
  <g id="hLegF"><path class="hTr" d="M-8 -156 L-4 -26 L18 -26 L20 -156Z" fill="#a08c66"/><path d="M-8 -30 h28 q16 4 18 20 q0 10 -10 10 h-38z" fill="#3e2a18"/></g>
  <g id="hTorso">
    <path class="hShirt" d="M-28 -264 Q0 -276 30 -264 L32 -150 H-30Z" fill="#d8c49a"/>
    <path class="hJk b" d="M-32 -266 L-10 -262 L-12 -142 H-36 Q-38 -210 -32 -266Z" fill="#665536"/><path class="hJk" d="M32 -266 L14 -262 L16 -142 H36 Q38 -210 32 -266Z" fill="#7a6844"/>
    <g class="hGear"><rect x="-32" y="-236" width="16" height="18" rx="2" fill="#57472c"/><rect x="18" y="-236" width="15" height="18" rx="2" fill="#6a5a3a"/></g>
    <path d="M-14 -264 L-4 -244 L4 -262 M16 -264 L8 -244" stroke="#4e402a" stroke-width="4" fill="none"/>
    <g class="hGear"><rect x="-34" y="-164" width="70" height="12" fill="#3a2616"/><rect x="-2" y="-166" width="12" height="16" fill="none" stroke="#c9a24a" stroke-width="3"/>
    <rect x="-40" y="-156" width="16" height="22" rx="3" fill="#5a3a20"/><path d="M-30 -160 v-16" stroke="#c9a24a" stroke-width="4"/><path d="M-22 -156 l-4 26" stroke="#8a8a90" stroke-width="5"/>
    <path d="M-26 -264 L30 -170" stroke="#4a3020" stroke-width="7"/>
    <path d="M16 -188 h40 q4 0 4 5 v32 q0 5 -5 5 h-38 q-5 0 -5 -5 v-32 q0 -5 4 -5z" fill="#7a5030"/><path d="M14 -188 h46 v14 q-23 8 -46 0z" fill="#8a5e38"/></g>
    <g class="hSuit"><path d="M-12 -264 L4 -226 L16 -264 Q2 -270 -12 -264z" fill="#f0ece2"/><path d="M0 -258 l6 0 l3 46 l-6 10 l-6 -10z" fill="#7a2a2a"/><path d="M-12 -264 L-2 -230 L-14 -214 Z M16 -264 L8 -230 L20 -214Z" fill="#2c2932"/><circle cx="3" cy="-196" r="2.6" fill="#1a1820"/><circle cx="3" cy="-176" r="2.6" fill="#1a1820"/><path d="M20 -236 h11" stroke="#f0ece2" stroke-width="3"/></g>
    <rect x="-2" y="-280" width="14" height="20" fill="#c99670"/>
    <g id="hHead">
      <path d="M-18 -290 Q-22 -318 2 -322 Q-14 -306 -12 -282z" fill="#3a2618"/>
      <ellipse cx="6" cy="-296" rx="23" ry="27" fill="#d6a57c"/><ellipse cx="-10" cy="-294" rx="5" ry="8" fill="#c99670"/>
      <path d="M-10 -290 Q-8 -266 10 -266 Q28 -268 30 -286 Q22 -276 10 -276 Q-2 -278 -10 -290z" fill="#4a3222"/>
      <path d="M27 -300 l8 11 -8 2z" fill="#c99670"/>
      <g id="hMouth"><path d="M18 -279 h9" stroke="#5a2a1a" stroke-width="3" stroke-linecap="round"/></g><path d="M15 -284 q7 -4 14 1" stroke="#4a3222" stroke-width="4" fill="none"/>
      <ellipse id="hEye" cx="20" cy="-302" rx="2.8" ry="3.4" fill="#2a1a10"/>
      <path id="hBrow" d="M13 -313 q8 -4 14 0" stroke="#3a2214" stroke-width="3" fill="none"/>
      <circle cx="21" cy="-301" r="8.5" fill="#ffffff22" stroke="#a88a4a" stroke-width="2"/><path d="M12.5 -302 L-8 -298" stroke="#a88a4a" stroke-width="2"/>
      <path class="hSuit" d="M-18 -294 Q-22 -330 6 -328 Q30 -328 30 -304 Q20 -318 2 -316 Q-10 -314 -18 -294z" fill="#3a2618"/><g class="hHat"><ellipse cx="4" cy="-320" rx="50" ry="9" fill="#7a5a38"/><path d="M-44 -319 Q4 -309 52 -319" stroke="#5a4028" stroke-width="4" fill="none"/>
      <path d="M-22 -320 Q-22 -352 4 -355 Q30 -352 30 -320Z" fill="#9a7248"/><path d="M-8 -350 Q4 -342 16 -350" stroke="#7a5a38" stroke-width="3" fill="none"/>
      <path d="M-22 -328 H30 V-320 H-22Z" fill="#4a3020"/></g><path d="M-14 -318 Q-6 -282 10 -268" stroke="#3a2a1a" stroke-width="1.5" fill="none"/>
    </g>
  </g>
  <g id="hArmF"><path class="hSl" d="M0 0 L4 52" stroke="#7a6844" stroke-width="19" stroke-linecap="round"/><g id="hArmFL"><path class="hSl" d="M0 0 L2 46" stroke="#7a6844" stroke-width="17" stroke-linecap="round"/><path d="M-7 40 h17" stroke="#d8c49a" stroke-width="6"/><circle cx="2" cy="52" r="9.5" fill="#d6a57c"/><g id="hHold" transform="translate(2 58)"></g></g></g>
  <text id="hExcl" x="10" y="-380" font-family="Cinzel,serif" font-size="70" font-weight="700" fill="#ffe08a" stroke="#2a1a0a" stroke-width="4" text-anchor="middle" opacity="0">!</text>
</g></g>`;

let heroPose = null; // funkcja zwracająca pozę bohatera, ustawiana przez minigry rozgrywane na scenie (walka u Longhorna)
const hero = { x: 760, y: 950, tx: 760, ty: 950, dir: 1, walking: false, cb: null, ph: 0, stepT: 0, act: null, speaking: false, blinkT: 3, climb: null };
const POSE0 = { legS: 1, legF: 0, legB: 0, armFU: 4, armFL: 10, armBU: -2, armBL: 8, torso: 0, head: 0, hop: 0, brow: 0, excl: 0, hold: null };
const ACTS = {
  pickup: { d: .9, p: k => { const w = k < .35 ? k / .35 : k < .65 ? 1 : (1 - k) / .35; return { legF: 32 * w, legB: -22 * w, torso: 34 * w, head: 10 * w, armFU: 62 * w, armFL: 14 * w, armBU: 24 * w }; } },
  dig: { d: 1.7, p: k => { const w = Math.min(1, k * 6, (1 - k) * 6), s = Math.sin(k * Math.PI * 6); return { legF: 24 * w, legB: -18 * w, torso: 26 * w, head: 8 * w, armFU: (58 + 26 * s) * w, armFL: (16 - 22 * s) * w, armBU: 30 * w, hold: 'trowel' }; } },
  use: { d: .85, p: k => { const w = Math.sin(k * Math.PI); return { armFU: 82 * w, armFL: 4 * w, torso: 9 * w, legF: 10 * w }; } },
  examine: { d: 1.3, p: k => { const w = k < .2 ? k / .2 : k > .8 ? (1 - k) / .2 : 1; return { armFU: 58 * w, armFL: 88 * w, head: 6 * w, brow: 2 * w }; } },
  surprised: { d: .8, p: k => { const w = Math.sin(k * Math.PI); return { hop: -28 * w, armFU: 55 * w, armBU: 45 * w, armFL: 40 * w, brow: -5 * w, excl: w }; } }
};
function act(name, cb, hold) { hero.act = { name, t: 0, cb, hold }; if (name === 'surprised') fx('pick'); }

/* ---------- Warstwy sceny ---------- */
let curNpcs = [], cam = 0;
const LAYERS = ['lBg', 'lAct', 'lFg', 'lDark', 'lHit'];
function setCam(x) { cam = x; const vb = `${x.toFixed(1)} 0 1920 1080`; LAYERS.forEach(id => $(id).setAttribute('viewBox', vb)); }
function camTarget() { const r = ROOMS[room]; return r && r.wide ? Math.max(0, Math.min(r.wide - 1920, hero.x - 960)) : 0; }
function sceneArt() { const r = ROOMS[room]; return SCENES[r.scene || (r.dawn ? 'camp' : room)](F, !!r.dawn); }
// chód NPC: nogi (spodnie + buty z rysunku postaci) zamieniane na dwie nogi wahadłowe; ph — faza kroku
function walkify(svg, ph) {
  const m = svg.match(/<path d="M-28 -150 L-(?:28|30) -12[^"]*" fill="(#[0-9a-fA-F]+)"\/>/), sh = svg.match(/<path d="M-30 -10 h26 v10 h-30z M6 -10 h26 l2 10 h-28z" fill="(#[0-9a-fA-F]+)"\/>/);
  // wariant 2: nogi rysowane kreską spod płaszcza (wartownicy, zbiry)
  const t = !m && svg.match(/<path d="M-26 -90 V-12 M20 -90 V-12" stroke="(#[0-9a-fA-F]+)" stroke-width="20"\/>/);
  if ((!m && !t) || !sh) return svg;
  const a = Math.sin(ph) * (t ? 32 : 24), bob = Math.abs(Math.cos(ph)) * 5, pc = (m || t)[1], sc = sh[1], top = t ? -96 : -150;
  const leg = (sx, ang) => `<g transform="rotate(${ang.toFixed(1)} ${sx} ${top + 4})"><path d="M${sx - 12} ${top} H${sx + 12} L${sx + 10} -12 H${sx - 10}z" fill="${pc}"/><path d="M${sx - 15} -12 h28 l3 12 h-31z" fill="${sc}"/></g>`;
  let out = svg.replace(sh[0], '');
  out = t ? out.replace(t[0], `${leg(18, -a)}${leg(-24, a)}`)
    : out.replace(m[0], `${leg(15, -a)}${leg(-15, a)}<path d="M-28 -162 h56 v26 q-28 10 -56 0z" fill="${pc}"/>`).replace(/<path d="M-22 -150 V-14 M22 -150 V-14"[^>]*\/>/, '');
  // lekkie podskakiwanie tułowia przy każdym kroku
  return out.replace(/^(<g transform="translate\([-\d.]+ )([-\d.]+)/, (q, p1, y) => p1 + (+y - bob).toFixed(1));
}
function render() {
  const r = ROOMS[room], art = sceneArt();
  $('lBg').innerHTML = art.bg; $('lFg').innerHTML = art.fg;
  curNpcs = (r.npcs ? r.npcs() : []).sort((a, b) => a.y - b.y);
  const hEl = $('hero'); hEl.classList.toggle('suit', room === 'college' || room === 'office');
  $('npcs').innerHTML = curNpcs.map(n => `<g id="npc_${n.id}">${n.walk != null ? walkify(n.svg(n.x, n.y, n.s), n.walk) : n.svg(n.x, n.y, n.s)}</g>`).join('');
  $('npcs').appendChild(hEl);
  const list = r.hs();
  // duże obszary (np. „kolumnada”, „ściana”) pod spodem, małe na wierzchu — żeby tło nie zasłaniało drzwi i postaci
  const order = list.map((h, i) => i).sort((a, b) => list[b].r[2] * list[b].r[3] - list[a].r[2] * list[a].r[3]);
  $('lHit').innerHTML = order.map(i => { const h = list[i]; return `<rect class="hs${h.exit ? ' exit' : ''}" data-i="${i}" x="${h.r[0]}" y="${h.r[1]}" width="${h.r[2]}" height="${h.r[3]}"/>`; }).join('');
  $('lHit')._list = list;
  const d = typeof r.dark === 'function' ? r.dark() : r.dark;
  $('dark').setAttribute('opacity', d); $('dark').style.display = d ? '' : 'none'; $('dark').setAttribute('width', r.wide || 1920);
  $('panL').hidden = $('panR').hidden = !r.wide;
  $('hLamp').style.display = has('lamp') && d ? '' : 'none';
  drawInv();
}
function go(to) {
  const from = room; room = to; const r = ROOMS[to];
  const p = r.from[from] || r.start || [960, 950, 1];
  Object.assign(hero, { x: p[0], y: p[1], tx: p[0], ty: p[1], dir: p[2], walking: false, cb: null, act: null, climb: null });
  F['seen_' + to] = 1;
  A.setMood(typeof r.mood === 'function' ? r.mood() : r.mood); A.setAmb(r.amb);
  closeCtx(); render(); dustMode(to); setCam(camTarget());
  const t = $('roomTitle'); t.textContent = typeof r.title === 'function' ? r.title() : r.title; t.style.opacity = 1; clearTimeout(t._t); t._t = setTimeout(() => t.style.opacity = 0, 2600);
  save(); if (ROOMS[to].title && to !== '-' && !(r.noCp && r.noCp())) checkpoint(to);
}

/* ---------- Ruch ---------- */
const scaleAt = y => { const r = ROOMS[room], f = r.floor, k = Math.max(0, Math.min(1, (y - f[0]) / (f[1] - f[0]))); return r.sc[0] + (r.sc[1] - r.sc[0]) * k; };
function walk(x, y, cb) {
  if (hero.act || hero.climb) return;
  if (hero.crouch) { hero.crouch = 0; heroPose = null; hero.onStand && hero.onStand(); hero.onStand = null; } // ruch = wstaje z przysiadu
  const f = ROOMS[room].floor;
  hero.tx = Math.max(f[2], Math.min(f[3], x)); hero.ty = Math.max(f[0], Math.min(f[1], y));
  hero.cb = cb || null; hero.walking = true;
  if (Math.hypot(hero.tx - hero.x, hero.ty - hero.y) < 4) { hero.walking = false; hero.cb = null; cb && cb(); }
}
const faceTo = x => { if (Math.abs(x - hero.x) > 20) hero.dir = x > hero.x ? 1 : -1; };

/* ---------- Pętla animacji ---------- */
let last = performance.now();
const lerp = (a, b, k) => a + (b - a) * k;
function frame(now) {
  requestAnimationFrame(frame);
  const dt = Math.max(0, Math.min(.05, (now - last) / 1000)); last = Math.max(last, now); const t = now / 1000;
  const P = Object.assign({}, POSE0);
  if (hero.walking) {
    const dx = hero.tx - hero.x, dy = hero.ty - hero.y, d = Math.hypot(dx, dy), sp = 300 * scaleAt(hero.y) * dt * (hero.run ? 2.3 : 1);
    if (Math.abs(dx) > 3) hero.dir = dx > 0 ? 1 : -1;
    if (d <= sp) { hero.x = hero.tx; hero.y = hero.ty; hero.walking = false; hero.run = false; const c = hero.cb; hero.cb = null; c && c(); }
    else { hero.x += dx / d * sp; hero.y += dy / d * sp; hero.ph += dt * (hero.run ? 14 : 8.5); hero.stepT += dt; if (hero.stepT > (hero.run ? .2 : .36)) { hero.stepT = 0; fx(ROOMS[room].step); } }
    const s = Math.sin(hero.ph);
    if (hero.run) Object.assign(P, { legF: 40 * s, legB: -40 * s, armFU: -45 * s + 10, armBU: 45 * s, armFL: 70, armBL: 60, torso: 12, head: -6 });
    else Object.assign(P, { legF: 26 * s, legB: -26 * s, armFU: -20 * s + 4, armBU: 20 * s, armFL: 18, armBL: 14, torso: 4 });
  } else {
    hero.ph = 0;
    P.torso = Math.sin(t * 1.8) * .7; P.armFU += Math.sin(t * 1.8) * 1.5; P.head = Math.sin(t * .4) * 2;
  }
  if (hero.speaking && !hero.act) { P.armFU = 22 + 14 * Math.sin(t * 5); P.armFL = 46; }
  if (hero.climb) {
    const c = hero.climb; c.t += dt; const k = Math.min(1, c.t / c.d), s = Math.sin(c.t * 7);
    hero.y = lerp(c.y0, c.y1, k); hero.x = c.x;
    Object.assign(P, { armFU: 165 + 15 * s, armBU: 165 - 15 * s, armFL: 10, armBL: 10, legF: 18 * s, legB: -18 * s });
    if (k >= 1) { const cb = c.cb; hero.climb = null; cb && cb(); }
  }
  if (hero.act) {
    const a = hero.act, def = ACTS[a.name]; a.t += dt; const k = Math.min(1, a.t / def.d);
    Object.assign(P, def.p(k)); if (a.hold) P.hold = a.hold;
    if (k >= 1) { hero.act = null; a.cb && a.cb(); }
  }
  if (heroPose) Object.assign(P, heroPose(t));
  // mruganie
  hero.blinkT -= dt; if (hero.blinkT < 0) hero.blinkT = 2.5 + Math.random() * 3;
  const s = hero.climb ? scaleAt(ROOMS[room].floor[0]) : scaleAt(hero.y), rad = Math.PI / 180;
  const bodyY = 150 * (1 - Math.cos(Math.max(Math.abs(P.legF), Math.abs(P.legB)) * rad)) + P.hop;
  const sh = (x, y) => { const a = P.torso * rad, dx = x, dy = y + 150; return [dx * Math.cos(a) - dy * Math.sin(a), dx * Math.sin(a) + dy * Math.cos(a) - 150]; };
  const [fx_, fy_] = sh(18, -254), [bx_, by_] = sh(-16, -254);
  $('hero').setAttribute('transform', `translate(${hero.x.toFixed(1)} ${hero.y.toFixed(1)}) scale(${(s * hero.dir).toFixed(3)} ${s.toFixed(3)})`);
  $('hRoot').setAttribute('transform', `translate(0 ${bodyY.toFixed(1)})`);
  // legS < 1 — nogi zgięte (skrócone od biodra), np. przysiad
  const lk = P.legS === 1 ? '' : ` translate(0 -150) scale(1 ${P.legS}) translate(0 150)`;
  $('hLegF').setAttribute('transform', `rotate(${-P.legF} 4 -150)${lk}`); $('hLegB').setAttribute('transform', `rotate(${-P.legB} -4 -150)${lk}`);
  $('hTorso').setAttribute('transform', `rotate(${P.torso} 0 -150)`); $('hHead').setAttribute('transform', `rotate(${P.head} 4 -268)`);
  $('hArmF').setAttribute('transform', `translate(${fx_} ${fy_}) rotate(${-P.armFU})`); $('hArmFL').setAttribute('transform', `translate(4 52) rotate(${-P.armFL})`);
  $('hArmB').setAttribute('transform', `translate(${bx_} ${by_}) rotate(${-P.armBU})`); $('hArmBL').setAttribute('transform', `translate(-4 52) rotate(${-P.armBL})`);
  $('hEye').setAttribute('ry', hero.blinkT < .12 ? .4 : 3.4);
  $('hBrow').setAttribute('transform', `translate(0 ${P.brow})`); $('hExcl').setAttribute('opacity', P.excl);
  $('hMouth').setAttribute('transform', hero.speaking && Math.sin(t * 22) > 0 ? 'translate(0 2) scale(1 1)' : '');
  const hold = P.hold || null; if ($('hHold')._k !== hold) { $('hHold')._k = hold; $('hHold').innerHTML = hold ? `<g transform="translate(-22 -26) scale(.7)">${ICON[hold]}</g>` : ''; }
  // sortowanie głębi: bohater przed/za postaciami
  const box = $('npcs'), heroEl = $('hero'); let before = null;
  for (const n of curNpcs) if (n.y > hero.y) { before = $('npc_' + n.id); break; }
  if (before) { if (heroEl.nextSibling !== before) box.insertBefore(heroEl, before); }
  else if (heroEl !== box.lastChild) box.appendChild(heroEl);
  // światło lampy
  const lg = $('lampG'), fl = Math.sin(t * 11) * 8 + Math.sin(t * 27) * 5;
  lg.setAttribute('cx', hero.x - 20 * s * hero.dir); lg.setAttribute('cy', hero.y - 170 * s); lg.setAttribute('r', 560 * s + fl);
  { const tc = camTarget(); if (Math.abs(tc - cam) > .5) setCam(cam + (tc - cam) * Math.min(1, dt * 4)); else if (tc !== cam) setCam(tc); }
  placeBubble(); dustTick(dt);
}

/* ---------- Mowa i napisy (dymki nad postaciami) ---------- */
let bubble = null;
function speakerPos(who) {
  if (who === 'hero' || !curNpcs.length) { const s = scaleAt(hero.y); return [hero.x, hero.y - 390 * s]; }
  const n = curNpcs.find(n => n.id === who) || curNpcs.find(n => n.id.startsWith(who)) || curNpcs[0];
  return [n.x, n.y - 400 * n.s];
}
function placeBubble() {
  if (!bubble) return;
  const [x, y] = speakerPos(bubble.who), el = bubble.el;
  el.style.left = Math.max(18, Math.min(82, (x - cam) / 19.2)) + '%'; el.style.top = Math.max(12, y / 10.8) + '%';
  // długi tekst nie może wyjść poza scenę: dopasuj do rzeczywistego rozmiaru dymka
  const box = $('bubbles').getBoundingClientRect(), W = box.width, H = box.height; if (!W || !H) return;
  const bw = el.offsetWidth, bh = el.offsetHeight, m = 8;
  const cx = Math.max(bw / 2 + m, Math.min(W - bw / 2 - m, el.offsetLeft)), cy = Math.max(bh + m, Math.min(H - m, el.offsetTop));
  el.style.left = cx + 'px'; el.style.top = cy + 'px';
}
// tryb dialogów: domyślnie „klik” — kwestia czeka na kliknięcie / spację; „auto” — znika po czasie czytania
let autoTalk = false; try { autoTalk = localStorage.getItem('tajemnica-dialogi') === 'auto'; } catch (e) {}
function talkUi() { const b = $('talkBtn'); if (b) { b.textContent = 'Dialogi: ' + (autoTalk ? 'auto' : 'klik'); b.setAttribute('aria-pressed', !autoTalk); } }
function say(who, text, cb) {
  // wtrącona kwestia nie urywa trwającej rozmowy: jej dalszy ciąg rusza po tej kwestii
  const prev = bubble && bubble.cb;
  endBubble(true);
  if (prev) { const own = cb; cb = () => { prev(); own && own(); }; }
  const w = WHO[who] || WHO.hero, el = document.createElement('div');
  el.className = 'bubble'; el.title = 'Kliknij, aby pominąć'; el.onclick = e => { e.stopPropagation(); if (bubble && bubble.el === el) endBubble(); }; el.style.color = w.c; el.textContent = text; $('bubbles').appendChild(el);
  const readMs = Math.max(2000, text.length * 58);
  // w trybie „klik” dymek zostaje, aż gracz kliknie; usta poruszają się tylko przez czas mówienia
  bubble = { who, el, cb: cb || null, t: autoTalk ? setTimeout(() => endBubble(), readMs) : setTimeout(() => { hero.speaking = false; document.querySelectorAll('.talking').forEach(e => e.classList.remove('talking')); el.classList.add('wait'); }, Math.min(readMs, 4000)) };
  if (!autoTalk) el.classList.add('manual');
  hero.speaking = who === 'hero';
  const npc = $('npc_' + who); if (npc) npc.classList.add('talking');
  $('dtext').textContent = `${w.n}: ${text}`;
  placeBubble();
}
function endBubble(silent) {
  if (!bubble) return;
  const b = bubble; bubble = null; clearTimeout(b.t); b.el.remove(); hero.speaking = false;
  document.querySelectorAll('.talking').forEach(e => e.classList.remove('talking'));
  if (!silent && b.cb) b.cb();
}
function talkSeq(lines, cb) {
  closeCtx();
  const next = i => {
    if (i >= lines.length) return cb && cb();
    const [who, text, ex] = lines[i];
    if (dlgState) setPortrait(who === 'hero' ? 'hero' : dlgState.who, ex);
    // Adam odwraca się do tego, kto mówi (i potem odpowiada, patrząc na niego)
    if (who !== 'hero' && !hero.walking && !hero.act && !hero.climb) { const n = curNpcs.find(n => n.id === who); if (n) faceTo(n.x); }
    say(who, text, () => next(i + 1));
  };
  next(0);
}

/* ---------- Dialog z wyborem kwestii (portret + opcje) ---------- */
let dlgState = null;
function setPortrait(who, ex) { $('dPort').innerHTML = PORTRAIT[who in PORTRAIT ? who : 'hero'](ex || 'n'); }
function dialog(who, optsFn, forced) {
  busy = true; dlgState = { who, optsFn, forced };
  $('dlg').hidden = false; $('dtext').hidden = true; setPortrait(who); showOpts();
  const n = curNpcs.find(n => n.id === who); if (n) faceTo(n.x);
}
function showOpts() {
  const w = dlgState.who, o = dlgState.optsFn().filter(o => (!o.if || o.if()) && !(o.once && F.usedOpt && F.usedOpt[w + '|' + o.t]));
  dlgState.cur = o;
  $('opts').innerHTML = o.map((x, i) => `<button data-i="${i}">${x.t}</button>`).join('');
}
$('opts').onclick = e => {
  const b = e.target.closest('button'); if (!b || !dlgState) return;
  const o = dlgState.cur[+b.dataset.i]; $('opts').innerHTML = '';
  if (o.once) (F.usedOpt || (F.usedOpt = {}))[dlgState.who + '|' + o.t] = 1;
  const ol = typeof o.lines === 'function' ? o.lines() : o.lines, lines = o.t.startsWith('(') ? ol : [['hero', o.t], ...ol];
  talkSeq(lines, () => {
    // przy zakończeniu najpierw zamykamy rozmowę, potem dalszy ciąg — inaczej scena uruchomiona w „then”
    // (busy = true) była od razu odblokowywana i kliknięcie gracza przerywało ją w połowie
    if (o.end) { const st = dlgState; dlgState = null; $('dlg').hidden = true; $('dtext').hidden = false; if (!st.forced) busy = false; o.then && o.then(); }
    else { o.then && o.then(); if (dlgState) showOpts(); }
  });
};

/* ---------- Ekwipunek ---------- */
const has = k => INV.includes(k);
function give(k) { if (!has(k)) INV.push(k); invPage = INV.length > 10 ? Math.floor(INV.indexOf(k) / 9) : 0; fx('take'); drawInv(); flashInv(k); save(); }
function drop(k) { INV = INV.filter(i => i !== k); if (sel === k) sel = null; drawInv(); }
function flashInv(k) { const b = document.querySelector(`#inv button[data-k="${k}"]`); if (b) b.animate([{ transform: 'scale(1.25)' }, { transform: 'scale(1)' }], { duration: 500 }); }
// ekwipunek: 10 slotów; przy więcej niż 10 przedmiotach — strony po 9 i przycisk przełączania w ostatnim slocie
let invPage = 0;
function drawInv() {
  const many = INV.length > 10, pages = many ? Math.ceil(INV.length / 9) : 1;
  invPage = Math.min(invPage, pages - 1);
  const items = many ? INV.slice(invPage * 9, invPage * 9 + 9) : INV;
  const slots = Array.from({ length: many ? 9 : 10 }, (_, i) => items[i]);
  $('inv').innerHTML = slots.map(k => k ? `<button data-k="${k}" class="${sel === k ? 'sel' : ''}" aria-label="${ITEMS[k].n}" title="${ITEMS[k].n}">${iconSvg(k)}</button>` : '<button disabled aria-label="pusty slot"></button>').join('')
    + (many ? `<button class="invMore" aria-label="Następna strona ekwipunku" title="Więcej przedmiotów (strona ${invPage + 1} z ${pages})"><b>${invPage + 1}/${pages}</b><span>▶</span></button>` : '');
}
function addNote(id) {
  if (NOTEBOOK.includes(id)) return; NOTEBOOK.push(id); fx('paper');
  const b = document.querySelector('#inv button[data-k="notebook"]'); if (b) b.animate([{ boxShadow: '0 0 0 4px #e07a2e' }, { boxShadow: '0 0 0 0 #e07a2e' }], { duration: 1200 });
  save();
}
$('inv').addEventListener('mouseover', e => {
  const b = e.target.closest('button[data-k]'); if (!b) return; const k = b.dataset.k;
  $('sentence').textContent = sel && sel !== k ? `Użyj: ${ITEMS[sel].n} z ${ITEMS[k].n}` : ITEMS[k].n;
});
$('inv').addEventListener('mouseleave', () => sentence());
$('inv').addEventListener('click', e => {
  if (e.target.closest('.invMore')) { invPage = (invPage + 1) % Math.ceil(INV.length / 9); drawInv(); return; }
  const b = e.target.closest('button[data-k]'); if (!b || busy || hero.act) return; const k = b.dataset.k;
  if (verb === 'look') { resetVerb(); return lookItem(k); }
  if (sel && sel !== k) { const a = sel; resetVerb(); return combine(a, k); }
  if (!sel && (k === 'notebook' || k === 'map') && !verb) return k === 'notebook' ? openNotebook() : openMap();
  sel = sel === k ? null : k; verb = null; drawVerbs(); drawInv(); sentence(); fx('click');
});
$('inv').addEventListener('contextmenu', e => { e.preventDefault(); const b = e.target.closest('button[data-k]'); if (b && !busy) lookItem(b.dataset.k); });
function lookItem(k) {
  F['lk_' + k] = 1;
  if (k === 'notebook') return openNotebook(); if (k === 'map') return openMap(); if (k === 'vmap' && room === 'valley' && !F.dug) return puzzle('vmap');
  if (k === 'crystal' && room === 'valley') { addNote('box'); return act('examine', () => say('hero', 'Na wieku napis: „Słońce umiera na horyzoncie, przez noc prowadzi je Oko, a o świcie rodzi się na nowo.” I trzy obrotowe tarcze.'), k); }
  act('examine', () => say('hero', ITEMS[k].d), k);
}
function combine(a, b) {
  const p = [a, b].sort().join('+');
  if (p === 'notebook+note' || p === 'notebook+shard' || p === 'notebook+scroll') { addNote({ note: 'note', shard: 'shard', scroll: 'scroll' }[a === 'notebook' ? b : a]); return say('hero', 'Przepisuję to do notatnika.'); }
  if (p === 'lamp+rope') return say('hero', 'Lampa na linie? Może na ryby. Nie w grobowcu.');
  // Część 0: fotografia Papirusu Drogi + wypis z katalogu = karta 38 (odkrycie Adama)
  if (p === 'litho+photos') {
    if (F.cmp38) return say('hero', 'Już porównałem. Karta 38 Papirusu Aniego — w magazynie Muzeum Brytyjskiego.');
    F.cmp38 = 1; addNote('ani'); addNote('three'); A.sfx('solve'); busy = true;
    return talkSeq([['hero', 'Fotografia Papirusu Drogi… i wypis z katalogu. Ta sama ręka, te same znaki „szkatuły” na marginesie.', 'n'],
      ['hero', 'Papirus Aniego, EA 10470: wszystkie karty są — oprócz 38. „Ex. mag.”, wycofana do magazynu.', 'w'],
      ['hero', 'To jest dalszy ciąg! Strass ma Drogę i Gwiazdy. Trzecia karta leży w Londynie.', 'h'],
      ...(has('pass') && room === 'hospital' ? [['lena', 'To jedźmy do Londynu. Powiedz tylko słowo — albo po prostu wyjdź na korytarz.', 'h']] : [])], () => { busy = false; save(); });
  }
  if (p === 'dockhook+dockrope') { drop('dockhook'); drop('dockrope'); give('grapple'); return say('hero', 'Węzeł ratowniczy, jak uczyli w harcerstwie… Kotwiczka gotowa. Teraz tylko coś, na czym zaczepić.'); }
  if (p === 'lamp+matches') {
    if (!F.part0 || F.lampLit) return say('hero', 'Lampa już się pali.');
    F.lampLit = 1; fx('fire'); drop('matches'); return say('hero', 'Ostatnia zapałka z „Hanseatic Star”… Pali się! Strass sam mi poświeci w drodze do grobowca.');
  }
  if (p === 'lamp+shard') { addNote('shardUV'); return say('hero', (!F.part0 || F.lampLit) ? 'Pod światło… Na odwrocie skorupy jest ledwo widoczny rysunek: trzy kręgi i strzałka od zewnątrz do środka. Pierścienie nieba ustawia się od zewnętrznego!' : 'Najpierw muszę zapalić lampę.'); }
  if (p === 'compass+vmap') {
    if (F.mapOriented) return say('hero', 'Mapa już ustawiona według kompasu.');
    F.mapOriented = 1; addNote('compass'); return say('hero', 'Północ na mapie… a tu Róg. O zachodzie słońce jest na zachodzie, więc cień Rogu pada na wschód — na mapie w prawo od szczytu.');
  }
  if (p === 'notebook+pass') {
    if (room !== 'cairo') return say('hero', 'Legitymacja Longhorna. Wpisałem jej numer do notatnika — na wszelki wypadek.');
    if (has('proxy') || F.permitT) return say('hero', 'Pełnomocnictwo już mam.');
    give('proxy'); drop('pass'); return say('hero', 'Kartka z notatnika, numer legitymacji, pieczątka… z odcisku kciuka. „Upoważniam dr. A. Rawicza — A. Longhorn”. Profesor by to podpisał. Gdyby tu był.');
  }
  const JOKE = { 'matches+pass': 'Spalenie dowodu tożsamości to ostateczność. Jeszcze nie teraz.', 'map+matches': 'Mapę spalimy później. Może.', 'litho+matches': 'Palić katalog Muzeum Brytyjskiego? Za to wieszają. W Anglii co najmniej.',
    'lamp+notebook': 'Czytanie przy lampie — jasne. Ale to nie jest teraz najpilniejsze.', 'notebook+photos': 'Odbitka jest w notatniku. W sensie: włożyłem ją między kartki.', 'grapple+notebook': 'Kotwiczką w notatnik? Notatnik by przegrał.' };
  if (JOKE[p]) return say('hero', JOKE[p]);
  say('hero', ['Te rzeczy do siebie nie pasują.', 'Połączyłem je w myślach. W rzeczywistości lepiej nie.', 'Nawet Dominika by tego nie skleiła.', 'Nie. Po prostu nie.'][Math.floor(Math.random() * 4)]);
}

/* ---------- Czasowniki i interakcje ---------- */
function drawVerbs() { $('verbs').innerHTML = VERBS.map(([k, n]) => `<button data-v="${k}" class="${verb === k ? 'on' : ''}">${n}</button>`).join(''); }
function resetVerb() { verb = null; sel = null; drawVerbs(); drawInv(); sentence(); }
const hsName = h => typeof h.n === 'function' ? h.n() : h.n;
function sentence(h) {
  const n = h ? hsName(h) : '';
  $('sentence').textContent = sel ? `Użyj: ${ITEMS[sel].n} z ${n || '…'}` : verb ? `${VN[verb]}${n ? ': ' + n : ''}` : (n || 'Idź');
}
$('verbs').onclick = e => { const b = e.target.closest('button'); if (!b || dlgState) return; verb = verb === b.dataset.v ? null : b.dataset.v; sel = null; drawVerbs(); drawInv(); sentence(); fx('click'); };
function run(h, fn) {
  const r = typeof fn === 'function' ? fn() : fn;
  if (typeof r === 'string') say('hero', r);
}
function doVerb(h, v) {
  closeCtx();
  const face = () => faceTo(h.r[0] + h.r[2] / 2);
  const there = cb => h.w ? walk(h.w[0], h.w[1], () => { face(); cb(); }) : (face(), cb());
  if (v === 'look') { face(); return run(h, h.look || 'Nic szczególnego.'); }
  if (v === 'walk') return there(() => h.exit ? (typeof h.exit === 'function' ? h.exit() : go(h.exit)) : null);
  if (h.joke && h.joke[v] && !h[v]) return there(() => run(h, h.joke[v]));
  if (v === 'take' && h.npc === 'lena' && !h.take) return there(() => say('lena', ['Spróbuj, Rawicz.', 'Nie jestem eksponatem.', 'Najpierw kolacja. Potem może pogadamy.'][Math.floor(Math.random() * 3)]));
  if (v === 'talk' && !h.talk) return there(() => say('hero', nope('talk')));
  if (v === 'use' && !h.use && h.exit) return doVerb(h, 'walk');
  there(() => h[v] ? run(h, h[v]) : say('hero', nope(v)));
}
function useItemOn(h, k) {
  closeCtx(); resetVerb();
  const go_ = () => { faceTo(h.r[0] + h.r[2] / 2); const w = h.with && h.with[k]; w ? run(h, w) : say('hero', ['To nic nie da.', 'Nie sądzę, żeby to zadziałało.', 'Hmm… nie.', 'Ciekawy pomysł. Zły, ale ciekawy.'][Math.random() * 4 | 0]); };
  h.w ? walk(h.w[0], h.w[1], go_) : go_();
}
/* Menu kontekstowe: pokazuje tylko czynności, które obiekt obsługuje */
function openCtx(h, ev) {
  const vs = ['look', ...['talk', 'use', 'take', 'open', 'push', 'pull'].filter(v => h[v])];
  if (h.exit) vs.push('walk');
  const m = $('ctx'), box = $('scene').getBoundingClientRect();
  m.innerHTML = `<b>${hsName(h)}</b>` + vs.map(v => `<button data-v="${v}">${v === 'walk' ? 'Przejdź' : VN[v]}</button>`).join('');
  m.hidden = false;
  const x = ev.clientX - box.left, y = ev.clientY - box.top;
  m.style.left = Math.min(x, box.width - m.offsetWidth - 8) + 'px'; m.style.top = Math.min(y, box.height - m.offsetHeight - 8) + 'px';
  // menu otwarte przed sceną nie może jej przerwać (np. opis obiektu w środku rozmowy)
  m.onclick = e => { const b = e.target.closest('button'); if (!b) return; if (busy || dlgState || hero.act || hero.climb) { closeCtx(); return; } doVerb(h, b.dataset.v); };
  m.querySelector('button').focus();
}
function closeCtx() { $('ctx').hidden = true; }
function svgPt(e) { const sv = $('lHit'), p = sv.createSVGPoint(); p.x = e.clientX; p.y = e.clientY; return p.matrixTransform(sv.getScreenCTM().inverse()); }
$('lHit').addEventListener('click', e => {
  if (bubble && (busy || dlgState)) return endBubble();
  if (busy || hero.act || hero.climb) return;
  // pominięcie kwestii może uruchomić scenę (np. wejście Strassa) — wtedy kliknięcie nie robi nic więcej
  if (bubble) { endBubble(); if (busy || dlgState || !autoTalk) { closeCtx(); return; } }
  const hs = e.target.closest('.hs');
  if (!$('ctx').hidden) { closeCtx(); if (!hs) return; }
  if (hs) {
    const h = $('lHit')._list[+hs.dataset.i];
    if (sel) return useItemOn(h, sel);
    if (verb) { const v = verb; resetVerb(); return doVerb(h, v); }
    if (h.npc && h.talk) return doVerb(h, 'talk');
    if (h.exit) return doVerb(h, 'walk');
    return openCtx(h, e);
  }
  const p = svgPt(e); resetVerb(); walk(p.x, p.y);
});
$('lHit').addEventListener('contextmenu', e => { e.preventDefault(); if (busy || hero.act) return; const hs = e.target.closest('.hs'); if (hs) doVerb($('lHit')._list[+hs.dataset.i], 'look'); });
$('lHit').addEventListener('mousemove', e => {
  const hs = e.target.closest('.hs'), tip = $('tip');
  if (!hs) { tip.hidden = true; sentence(); return; }
  const h = $('lHit')._list[+hs.dataset.i], box = $('scene').getBoundingClientRect();
  tip.hidden = false; tip.textContent = hsName(h); tip.style.left = (e.clientX - box.left) + 'px'; tip.style.top = (e.clientY - box.top) + 'px';
  sentence(h);
});
$('lHit').addEventListener('mouseleave', () => { $('tip').hidden = true; });
document.addEventListener('keydown', e => { if (e.key === 'Escape') { closeCtx(); if (!$('close').hidden && !$('close')._lock) closeEnd(); } });

/* ---------- Efekty: drżenie, kurz, gruz ---------- */
function shake() { const s = $('scene'); s.classList.remove('shake'); void s.offsetWidth; s.classList.add('shake'); }
const cv = $('lDust'), cx = cv.getContext('2d'); let parts = [], dmode = 'sand', fall = false;
function dustMode(r) { dmode = r.startsWith('camp') ? 'sand' : 'dust'; parts = Array.from({ length: 70 }, () => newPart(true)); }
function newPart(any) { return { x: Math.random() * W, y: any ? Math.random() * H : -20, r: 1 + Math.random() * 2.6, vx: dmode === 'sand' ? 20 + Math.random() * 40 : (Math.random() - .5) * 8, vy: (Math.random() - .3) * 8, a: .2 + Math.random() * .5, rock: false }; }
function debris(on) { fall = on; if (on) for (let i = 0; i < 40; i++) parts.push({ x: 1600 + Math.random() * 320, y: -Math.random() * 400, r: 4 + Math.random() * 9, vx: (Math.random() - .5) * 40, vy: 300 + Math.random() * 300, a: 1, rock: true }); }
function dustTick(dt) {
  const w = cv.clientWidth, h = cv.clientHeight; if (!w) return;
  if (cv.width !== w) { cv.width = w; cv.height = h; }
  cx.setTransform(w / W, 0, 0, h / H, 0, 0); cx.clearRect(0, 0, W, H);
  if (fall && Math.random() < .5) parts.push({ x: 1600 + Math.random() * 320, y: -20, r: 3 + Math.random() * 8, vx: (Math.random() - .5) * 40, vy: 400, a: 1, rock: true });
  parts = parts.filter(p => {
    p.x += p.vx * dt; p.y += p.vy * dt; if (p.rock) p.vy += 900 * dt;
    if (!p.rock && (p.x > W + 20 || p.y > H + 20 || p.y < -30 || p.x < -30)) Object.assign(p, newPart(true), { x: dmode === 'sand' ? -10 : Math.random() * W });
    cx.globalAlpha = p.a * (p.rock ? 1 : .6 + .4 * Math.sin(performance.now() / 700 + p.r * 9));
    cx.fillStyle = p.rock ? '#5a4a3a' : dmode === 'sand' ? '#fff1d0' : '#f0dcb0';
    cx.beginPath(); cx.arc(p.x, p.y, p.r, 0, 7); cx.fill();
    return !(p.rock && p.y > H + 40);
  });
  cx.globalAlpha = 1;
}
function climb(cb) {
  const f = ROOMS[room].floor;
  walk(1760, f[1] - 40, () => { hero.dir = 1; hero.climb = { t: 0, d: 3.2, x: 1760, y0: hero.y, y1: 360, cb: () => { $('scene').animate([{ opacity: 1 }, { opacity: 0 }], { duration: 700 }).onfinish = () => { cb(); $('scene').animate([{ opacity: 0 }, { opacity: 1 }], { duration: 900 }); }; } }; });
}

/* ---------- Zbliżenia (zagadki) ---------- */
function closeUp(title, html, lock) {
  busy = true; closeCtx();
  $('cBody').innerHTML = `<div class="head"><h2>${title}</h2>${lock ? '' : '<button id="cX">Odejdź</button>'}</div>${html}<div class="msg" id="cMsg" role="status"></div>`;
  $('close').hidden = false; $('close')._lock = !!lock;
  if (!lock) $('cX').onclick = closeEnd;
}
function closeEnd() { $('close').hidden = true; busy = false; }
function cmsg(t, c = '') { const m = $('cMsg'); m.textContent = t; m.className = 'msg ' + c; }
function mistake(t) { mistakes++; cmsg(t, 'bad'); A.sfx('bad'); stats(); }
function solved(t, after) { cmsg(t, 'good'); A.sfx('solve'); $('cBody').querySelectorAll('button').forEach(b => b.disabled = true); setTimeout(() => { closeEnd(); after(); save(); }, 1500); }
const noteBtn = '<button id="nb" type="button">Zajrzyj do notatnika</button><div id="nbx"></div>';
function bindNoteBtn() { const b = $('nb'); if (b) b.onclick = () => { $('nbx').innerHTML = notebookHtml(); nbBind($('nbx')); fx('page'); b.remove(); }; }
// notatnik: na wierzchu notatki z bieżącego etapu, starsze w rozwijanym archiwum (pogrupowane według etapów)
const NB_STAGES = [['college', 'Prolog i Edynburg'], ['bmfront', 'Londyn — Muzeum Brytyjskie'], ['dockgate', 'Doki St Katharine'], ['cairo', 'Kair i grobowiec Neferkaresa'], ['valley', 'Dolina Królów']];
// notatki potrzebne dopiero w kolejnym etapie zostają na wierzchu jeszcze w nim
const NB_STAGE_OF = { reading: 'valley', ani: 'bmfront', three: 'bmfront', hanseatic: 'dockgate', digSite: 'cairo', start: 'cairo', longhornTel: 'valley', chase: 'valley' };
const nbStage = key => { const j = DEV_ORDER.indexOf(key); if (j < 0) return -1; let st = 0; NB_STAGES.forEach(([k], i) => { if (DEV_ORDER.indexOf(k) <= j) st = i; }); return st; };
// notatnik jako książka: strony przewracane w lewo/prawo (nie rośnie w dół, więc nie zasłania zagadki)
const nbText = id => (NOTES[id] || '').replace(/<[^>]+>/g, '');
function nbPages(ids, budget = 420) { // dzielimy notatki na strony według długości tekstu
  const pages = []; let cur = [], len = 0;
  ids.forEach(id => { const l = nbText(id).length + 40; if (cur.length && len + l > budget) { pages.push(cur); cur = []; len = 0; } cur.push(id); len += l; });
  if (cur.length) pages.push(cur); return pages;
}
const notebookHtml = () => {
  const cur = nbStage(room), stOf = id => nbStage(NB_STAGE_OF[id] || NOTE_FROM[id]);
  // ręczne przeniesienia gracza: F.nbArch[id] = 1 (do archiwum) / 0 (z powrotem na wierzch)
  const man = F.nbArch || {}, auto = id => { const st = stOf(id); return cur >= 0 && st >= 0 && st < cur; };
  const old = NOTEBOOK.filter(id => man[id] === 1 || (man[id] !== 0 && auto(id)));
  const now = NOTEBOOK.filter(id => !old.includes(id));
  const li = (id, arch) => `<li>${NOTES[id]} <button type="button" class="nbMove" data-id="${id}" data-to="${arch ? 0 : 1}" title="${arch ? 'Przywróć do bieżących notatek' : 'Przenieś do archiwum'}">${arch ? '↩ przywróć' : '⤓ do archiwum'}</button></li>`;
  const page = (ids, head = '', arch = false) => `<div class="nbPage">${head}<ul>${ids.map(id => li(id, arch)).join('')}</ul></div>`;
  const nowP = now.length ? nbPages(now).map(p => page(p)) : ['<div class="nbPage"><p><i>Na tym etapie jeszcze nic nie zanotowałem.</i></p></div>'];
  const archP = [];
  const grp = id => { const st = stOf(id); return st >= 0 ? st : NB_STAGES.length - 1; };
  NB_STAGES.forEach(([, t], i) => { const g = old.filter(id => grp(id) === i); nbPages(g).forEach((p, k) => archP.push(page(p, `<h4>${t}${k ? ' (ciąg dalszy)' : ''}</h4>`, true))); });
  return `<div class="notebook nbook" data-arch="${archP.length}">
    <div class="nbSet" data-set="now">${nowP.join('')}</div><div class="nbSet" data-set="arch" hidden>${archP.join('')}</div>
    <div class="nbNav"><button type="button" class="nbPrev" aria-label="Poprzednia strona">◀</button><span class="nbNum"></span><button type="button" class="nbNext" aria-label="Następna strona">▶</button>
      ${archP.length ? `<button type="button" class="nbArchB">Archiwum (${old.length})</button>` : ''}</div></div>`;
};
function nbBind(root, st) {
  const nb = root && root.querySelector('.nbook'); if (!nb) return;
  let set = st && st.set === 'arch' && +nb.dataset.arch ? 'arch' : 'now', i = st ? st.i : 0;
  const pages = () => [...nb.querySelector(`.nbSet[data-set="${set}"]`).children];
  const show = (dir = 0) => {
    nb.querySelectorAll('.nbSet').forEach(s => s.hidden = s.dataset.set !== set);
    const ps = pages(); i = Math.max(0, Math.min(ps.length - 1, i));
    ps.forEach((p, k) => { p.hidden = k !== i; p.classList.remove('flipL', 'flipR'); });
    if (dir) { void ps[i].offsetWidth; ps[i].classList.add(dir > 0 ? 'flipR' : 'flipL'); }
    nb.querySelector('.nbNum').textContent = `${set === 'arch' ? 'Archiwum · ' : ''}strona ${i + 1} z ${ps.length}`;
    nb.querySelector('.nbPrev').disabled = i === 0; nb.querySelector('.nbNext').disabled = i === ps.length - 1;
    const ab = nb.querySelector('.nbArchB'); if (ab) ab.textContent = set === 'arch' ? 'Bieżące notatki' : `Archiwum (${nb.querySelectorAll('.nbSet[data-set="arch"] li').length})`;
  };
  nb.querySelector('.nbPrev').onclick = () => { if (i > 0) { i--; fx('page'); show(-1); } };
  nb.querySelector('.nbNext').onclick = () => { if (i < pages().length - 1) { i++; fx('page'); show(1); } };
  const ab = nb.querySelector('.nbArchB'); if (ab) ab.onclick = () => { set = set === 'arch' ? 'now' : 'arch'; i = 0; fx('page'); show(1); };
  // przeniesienie pojedynczej notatki do archiwum / z powrotem — notatnik rysuje się od nowa w tym samym miejscu
  nb.querySelectorAll('.nbMove').forEach(b => b.onclick = () => {
    F.nbArch = F.nbArch || {}; F.nbArch[b.dataset.id] = +b.dataset.to; save(); fx('paper');
    const keepSet = set, keepI = i; nb.outerHTML = notebookHtml(); nbBind(root, { set: keepSet, i: keepI });
  });
  nb.tabIndex = 0; nb.onkeydown = e => { if (e.key === 'ArrowLeft') { e.preventDefault(); nb.querySelector('.nbPrev').click(); } if (e.key === 'ArrowRight') { e.preventDefault(); nb.querySelector('.nbNext').click(); } };
  show();
}
const PZ = {
  panel() {
    const ORD = ['eye', 'ankh', 'scarab', 'disc', 'akhet'], v = F.panel || [0, 1, 0];
    closeUp('Kamienny panel', `<div class="cols"><div><p>Trzy obrotowe gniazda. Każde obraca się na pięć symboli. Pod nimi wyryto: „Droga słońca”.</p>
      <div class="slots">${v.map((x, i) => `<button data-i="${i}" aria-label="gniazdo ${i + 1}">${glyphSvg(ORD[x])}</button>`).join('')}</div>
      <div class="row" style="margin-top:14px"><button class="main" id="go">Pchnij panel</button></div></div><div>${noteBtn}</div></div>`);
    bindNoteBtn();
    $('cBody').querySelector('.slots').onclick = e => { const b = e.target.closest('button'); if (!b || b.disabled) return; const i = +b.dataset.i; v[i] = (v[i] + 1) % 5; F.panel = v; b.innerHTML = glyphSvg(ORD[v[i]]); fx('stepStone'); };
    $('go').onclick = () => v.join() === '2,3,4' ? solved('Panel zapada się z głuchym łoskotem…', () => { F.gateOpen = 1; fx('rumble'); shake(); render(); act('surprised'); say('hero', 'Narodziny, szczyt, śmierć. Wrota się otwierają!'); })
      : mistake('Spod panelu sypie się piasek. Nic się nie dzieje.');
  },
  rings() {
    const v = F.rings || (F.rings = [3, 4, 5]), names = ['zewnętrzny (najszerszy)', 'środkowy', 'wewnętrzny (przy kuli)'];
    closeUp('Pierścienie nieba', `<div class="cols"><div><p>Każdy pierścień można pchnąć (obrót w prawo) albo pociągnąć (w lewo). Pod znacznikiem widać nazwę gwiazdozbioru.</p>
      <div class="ringbox">${names.map((n, i) => `<button data-i="${i}" data-d="-1">Pociągnij</button><span id="rg${i}">${n}: ${CONST6[v[i]]}</span><button data-i="${i}" data-d="1">Pchnij</button>`).join('')}</div>
      <div class="row" style="margin-top:14px"><button class="main" id="go">Pchnij złotą kulę</button></div></div><div>${noteBtn}</div></div>`);
    bindNoteBtn();
    $('cBody').querySelector('.ringbox').onclick = e => { const b = e.target.closest('button'); if (!b || b.disabled) return; const i = +b.dataset.i; v[i] = (v[i] + +b.dataset.d + 6) % 6; $('rg' + i).textContent = `${names[i]}: ${CONST6[v[i]]}`; fx('metal'); render(); };
    $('go').onclick = () => v.join() === '0,1,2' ? solved('Pierścienie zaskakują. W podłodze otwiera się przejście!', () => { F.starsOpen = 1; F.useS = 1; fx('rumble'); shake(); render(); say('hero', 'Schody w dół… do komnaty faraona!'); })
      : mistake('Kula ani drgnie. Gwiazdy nie są na swoich miejscach.');
  },
  box() {
    const ORD = ['eye', 'ankh', 'scarab', 'disc', 'akhet'], v = F.boxv || (F.boxv = [2, 3, 4]);
    closeUp('Szkatuła Neferkaresa', `<div class="cols"><div><p>Na wieku trzy obrotowe tarcze z symbolami. Wokół napis: „Słońce umiera na horyzoncie, przez noc prowadzi je Oko, a o świcie rodzi się na nowo.”</p>${F.part0 ? '<p><i>Papirus z Edynburga nazywał ją „szkatułą życia”. Życie to narodziny — świt. Ostatni symbol musi oznaczać narodziny słońca.</i></p>' : ''}
      <div class="slots">${v.map((x, i) => `<button data-i="${i}" aria-label="tarcza ${i + 1}">${glyphSvg(ORD[x])}</button>`).join('')}</div>
      <div class="row" style="margin-top:14px"><button class="main" id="go">Naciśnij oko na wieku</button></div></div><div>${noteBtn}</div></div>`);
    bindNoteBtn(); addNote('box');
    $('cBody').querySelector('.slots').onclick = e => { const b = e.target.closest('button'); if (!b || b.disabled) return; const i = +b.dataset.i; v[i] = (v[i] + 1) % 5; b.innerHTML = glyphSvg(ORD[v[i]]); fx('metal'); };
    $('go').onclick = () => v.join() === '4,0,2' ? solved('Klik! Coś przeskakuje w środku i wieko się unosi…', () => { F.useZ = 1; boxOpened(); })
      : mistake(v.join() === '2,3,4' ? 'To droga słońca za dnia. Napis mówi o jego drodze przez noc.' : 'Szkatuła ani drgnie.');
  },
  vmap() {
    const SP = { A: [45, 240], B: [330, 400], C: [250, 235], D: [420, 235], E: [640, 235], F: [480, 80] };
    const WHY = { A: 'Słońce zachodzi na zachodzie, więc cień Rogu pada na wschód — nie tutaj.', B: 'O zachodzie cień Rogu kładzie się prosto na wschód. Tak daleko na południe nie sięga.',
      F: 'Za daleko na północ. Cień Rogu tu nie pada.', C: 'To łoże wadi. Pierwsza ulewa zabrałaby stąd wszystko.', E: 'Groby przy tym miejscu odwracają się do siebie plecami.' };
    const tomb = (x, y, d) => `<g transform="translate(${x} ${y})"><rect x="-16" y="-11" width="32" height="22" rx="3" fill="#a8743a" stroke="#5a3a18" stroke-width="2"/><rect x="${d > 0 ? 12 : -18}" y="-6" width="6" height="12" fill="#2a1a0a"/><path d="M${d * 24} 0 l${-d * 6} -5 v10z" fill="#5a3a18"/></g>`;
    closeUp('Mapa ze szkatuły', `<div class="cols"><div style="flex:2 1 420px"><svg id="vm" viewBox="0 0 800 460" style="width:100%;background:#ead6a4;border-radius:6px;box-shadow:inset 0 0 40px #a87a40">
      <text x="20" y="30" font-family="Cinzel,serif" font-size="20" fill="#5a3a18">Zachód</text><text x="780" y="30" text-anchor="end" font-family="Cinzel,serif" font-size="20" fill="#5a3a18">Wschód</text>
      <path d="M110 24 H680" stroke="#5a3a18" stroke-width="2"/><path d="M690 24 l-12 -6 v12z" fill="#5a3a18"/><circle cx="30" cy="70" r="16" fill="#e8a030" stroke="#8a5a18" stroke-width="2"/><path d="M14 86 h32" stroke="#8a5a18" stroke-width="2"/>
      <path d="M300 40 Q215 140 250 235 T290 460" stroke="#9ab0b0" stroke-width="34" fill="none" opacity=".55"/><text x="300" y="70" font-family="Alegreya Sans" font-style="italic" font-size="18" fill="#3a5a6a">wadi</text>
      <path d="M130 195 L92 268 H168Z" fill="#b8743a" stroke="#5a3a18" stroke-width="2"/><text x="130" y="292" text-anchor="middle" font-family="Cinzel,serif" font-size="18" fill="#3a2410">Róg</text>
      ${tomb(360, 235, 1)}${tomb(480, 235, -1)}${tomb(580, 235, -1)}${tomb(700, 235, 1)}${tomb(250, 360, 1)}${tomb(560, 120, -1)}
      ${Object.entries(SP).map(([k, [x, y]]) => `<g class="spot" data-s="${k}" tabindex="0" role="button" aria-label="Miejsce ${k}"><circle cx="${x}" cy="${y}" r="17" fill="#f4e4bc" stroke="#b03020" stroke-width="3"/><text x="${x}" y="${y + 6}" text-anchor="middle" font-family="Cinzel,serif" font-weight="700" font-size="18" fill="#b03020">${k}</text></g>`).join('')}
      </svg></div><div><p><b>Dominika tłumaczy znaki kapłanów:</b></p><ol>
      <li>„Kop tam, gdzie o zachodzie słońca kładzie się cień Rogu.”</li><li>„Nie w łożu wadi — woda deszczu zabierze wszystko.”</li><li>„Między dwoma królami, którzy patrzą sobie w oczy.”</li></ol>
      <p style="font-size:.9em">Prostokąty to grobowce królów, ciemny znak — strona, w którą zwrócone jest wejście. Kliknij literę, by wybrać miejsce kopania.</p>${noteBtn}</div></div>`);
    bindNoteBtn(); addNote('vmap');
    const pickSpot = k => { if (!k || $('vm').dataset.done) return; if (k === 'D') { $('vm').dataset.done = 1; F.useW = 1; solved('Dominika: Tak! Na wschód od Rogu, poza wadi, między grobowcami zwróconymi do siebie. To tam!', () => { F.digSpot = 1; render(); say('lena', 'Pod skalną półką, między dwoma grobami. Postawię tam chorągiewkę!'); }); } else mistake(WHY[k]); };
    $('vm').onclick = e => pickSpot(e.target.closest('.spot')?.dataset.s);
    $('vm').onkeydown = e => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); pickSpot(e.target.closest('.spot')?.dataset.s); } };
  },
  mirror() {
    // widok komory z góry: 10×7 pól; promień wpada szczeliną we wschodniej ścianie (pole 9,3) i biegnie na zachód.
    // Trzy lustra jeżdżą po prowadnicach (można je przesuwać) i obracają się: schowane / ╱ / ╲.
    const C = 56, M = 44, PED = [2, 2], STR = [1, 2], LENA = [3, 4], PIL = [[6, 4], [7, 5]], SOLD = [[3, 0], [5, 0]], DOOR = 4, SARC = [[4, 5], [5, 5]];
    const MIRS = [{ n: 'lustro przy szczelinie', rail: [3, 4, 5, 6, 7, 8].map(x => [x, 3]), arrows: ['◀', '▶'] },
      { n: 'lustro przy posadzce', rail: [3, 4, 5, 6, 7, 8].map(x => [x, 6]), arrows: ['◀', '▶'] },
      { n: 'lustro pod piedestałem', rail: [4, 5, 6].map(y => [2, y]), arrows: ['▲', '▼'] }];
    const LBL = ['schowane', '╱', '╲'];
    const st = F.mir2 || (F.mir2 = { p: [4, 0, 0], s: [0, 0, 0] }); st.p = st.p.map((p, i) => Math.min(p, MIRS[i].rail.length - 1));
    const pos = i => MIRS[i].rail[st.p[i]];
    const cx = x => M + x * C + C / 2, cy = y => M + y * C + C / 2;
    const at = (x, y, list) => list.some(q => q[0] === x && q[1] === y);
    const mirSvg = (i) => { const [x, y] = pos(i), s = st.s[i];
      return `<g class="mir" data-m="${i}" style="cursor:grab">${s === 0 ? `<circle cx="${cx(x)}" cy="${cy(y)}" r="16" fill="#8a5a2a" stroke="#4a2e14" stroke-width="3"/><path d="M${cx(x) - 9} ${cy(y)} h18" stroke="#c98a3a" stroke-width="4"/>`
        : `<line x1="${cx(x) - 22}" y1="${cy(y) + (s === 1 ? 22 : -22)}" x2="${cx(x) + 22}" y2="${cy(y) + (s === 1 ? -22 : 22)}" stroke="#c98a3a" stroke-width="10" stroke-linecap="round"/><line x1="${cx(x) - 18}" y1="${cy(y) + (s === 1 ? 18 : -18)}" x2="${cx(x) + 18}" y2="${cy(y) + (s === 1 ? -18 : 18)}" stroke="#ffe0a0" stroke-width="2.5"/>`}
        <circle cx="${cx(x)}" cy="${cy(y)}" r="27" fill="transparent"/><text x="${cx(x) + 18}" y="${cy(y) + 24}" font-size="13" font-weight="700" fill="#4a2e14">${i + 1}</text></g>`; };
    function trace() {
      let x = 9, y = 3, dx = -1, dy = 0, n = 0; const pts = [[M + 10 * C + 18, cy(3)]];
      const end = (r, extra) => ({ r, pts, n, ...extra });
      for (let i = 0; i < 80; i++) {
        if (x < 0 || y < 0 || x > 9 || y > 6) {
          pts.push([cx(x - dx) + dx * C / 2, cy(y - dy) + dy * C / 2]);
          if (y < 0 && x === DOOR) return end('door');
          return end('wall', { side: dy < 0 ? 'północną' : dy > 0 ? 'południową' : dx > 0 ? 'wschodnią' : 'zachodnią' });
        }
        pts.push([cx(x), cy(y)]);
        if (x === STR[0] && y === STR[1]) return end('strass');
        if (x === PED[0] && y === PED[1]) return end('ped', { south: dy === -1 });
        if (x === LENA[0] && y === LENA[1]) return end('lena');
        if (at(x, y, SOLD)) return end('soldier');
        if (at(x, y, SARC)) return end('sarc');
        if (at(x, y, PIL)) return end('pillar');
        const mi = [0, 1, 2].find(i => pos(i)[0] === x && pos(i)[1] === y), s = mi !== undefined ? st.s[mi] : 0;
        if (s === 1) [dx, dy] = [-dy, -dx]; else if (s === 2) [dx, dy] = [dy, dx]; if (s) n++;
        x += dx; y += dy;
      }
      return end('wall', { side: 'kamienną' });
    }
    const draw = beam => `
      <rect x="${M}" y="${M}" width="${10 * C}" height="${7 * C}" fill="#c8a468"/>
      ${Array.from({ length: 70 }, (_, i) => `<rect x="${M + (i % 10) * C + 1}" y="${M + Math.floor(i / 10) * C + 1}" width="${C - 2}" height="${C - 2}" fill="none" stroke="#a8844a" stroke-width="1"/>`).join('')}
      <path d="M${M} ${M} H${M + DOOR * C} M${M + (DOOR + 1) * C} ${M} H${M + 10 * C} V${M + 3 * C} M${M + 10 * C} ${M + 4 * C} V${M + 7 * C} H${M} V${M}" stroke="#4a2e14" stroke-width="12" fill="none"/>
      <!-- prowadnice luster -->
      ${MIRS.map((m, i) => `<g>${m.rail.map(([x, y], k) => `<rect class="rail" data-m="${i}" data-k="${k}" x="${cx(x) - 24}" y="${cy(y) - 24}" width="48" height="48" rx="8" fill="#7a5a30" opacity=".22"/>`).join('')}
        <path d="M${cx(m.rail[0][0])} ${cy(m.rail[0][1])} L${cx(m.rail[m.rail.length - 1][0])} ${cy(m.rail[m.rail.length - 1][1])}" stroke="#5a3a18" stroke-width="6" stroke-dasharray="2 8" stroke-linecap="round" pointer-events="none"/></g>`).join('')}
      <!-- szczelina i wschodzące słońce -->
      <circle cx="${M + 10 * C + 34}" cy="${cy(3)}" r="${beam ? 26 : 14}" fill="#ffd060" opacity="${beam ? 1 : .55}"/><text x="${M + 10 * C + 34}" y="${cy(3) + 50}" text-anchor="middle" font-size="13" font-family="Cinzel,serif" fill="#f0d8a0">szczelina</text><text x="${M + 10 * C + 34}" y="${cy(3) - 36}" text-anchor="middle" font-size="13" font-family="Cinzel,serif" fill="#f0d8a0">wschód</text>
      <text x="${cx(DOOR)}" y="${M - 16}" text-anchor="middle" font-size="13" font-family="Cinzel,serif" fill="#f0d8a0">wejście</text>
      ${SOLD.map(([x, y]) => `<circle cx="${cx(x)}" cy="${cy(y)}" r="14" fill="#5a5f50" stroke="#2a2a24" stroke-width="2"/>`).join('')}<circle cx="${cx(LENA[0])}" cy="${cy(LENA[1])}" r="12" fill="#8a3a1a"/><text x="${cx(LENA[0]) + 18}" y="${cy(LENA[1]) + 5}" font-size="12" fill="#3a2410">Dominika</text>
      <rect x="${M + 4 * C + 6}" y="${M + 5 * C + 6}" width="${2 * C - 12}" height="${C - 12}" rx="6" fill="#8a2a20"/><text x="${M + 5 * C}" y="${M + 5 * C + 34}" text-anchor="middle" font-size="11" fill="#f0d070">sarkofag</text>
      <rect x="${cx(PED[0]) - 20}" y="${cy(PED[1]) - 20}" width="40" height="40" fill="#8a6a3a" stroke="#d4a83a" stroke-width="3"/><ellipse cx="${cx(PED[0])}" cy="${cy(PED[1])}" rx="9" ry="12" fill="#1f8a78"/>
      <circle cx="${cx(STR[0])}" cy="${cy(STR[1])}" r="15" fill="#ece4cc" stroke="#7a2a20" stroke-width="3"/><text x="${cx(STR[0])}" y="${cy(STR[1]) - 22}" text-anchor="middle" font-size="12" font-weight="700" fill="#7a2a20">Strass</text>
      ${PIL.map(([x, y]) => `<g pointer-events="none"><circle cx="${cx(x)}" cy="${cy(y)}" r="22" fill="#7a6a58" stroke="#3a2e22" stroke-width="3"/><circle cx="${cx(x)}" cy="${cy(y)}" r="14" fill="none" stroke="#a8967e" stroke-width="2"/><circle cx="${cx(x) - 6}" cy="${cy(y) - 6}" r="4" fill="#b8a68e" opacity=".7"/></g>`).join('')}
      ${[0, 1, 2].map(mirSvg).join('')}
      ${beam ? `<polyline points="${beam.pts.map(p => p.join(',')).join(' ')}" fill="none" stroke="#fff6c0" stroke-width="12" opacity=".55" stroke-linejoin="round" pointer-events="none"/><polyline class="beam" points="${beam.pts.map(p => p.join(',')).join(' ')}" fill="none" stroke="#ffd040" stroke-width="4" stroke-linejoin="round" pointer-events="none"/>` : `<path d="M${M + 10 * C + 18} ${cy(3)} h-30" stroke="#ffd040" stroke-width="4" stroke-dasharray="6 5"/><path d="M${M + 10 * C - 14} ${cy(3)} l10 -7 v14z" fill="#ffd040"/>`}`;
    closeUp('Brązowe lustra', `<div class="cols"><div style="flex:2 1 420px"><svg id="mirSvg" viewBox="0 0 ${10 * C + 2 * M + 40} ${7 * C + 2 * M}" style="width:100%;border-radius:6px;background:#3a2410;touch-action:none">${draw()}</svg>
      <div class="sunbar" aria-label="Do świtu"><i id="mirBar"></i><span>do świtu</span></div></div>
      <div><p>Widok komory z góry. Strass trzyma skarabeusza na piedestale i każe ustawić lustra <b>tak, jak mówi legenda</b> z malowideł:</p>
      <p style="font-style:italic">„Pierwszy promień Ra, trzykroć odbity od świętego brązu, wstąpi do serca skarabeusza od strony południa.”</p>
      <p><b>Przeciągnij</b> lustro po jego prowadnicy (albo kliknij pole prowadnicy), a <b>kliknij</b> lustro, żeby je obrócić: schowane → ╱ → ╲. Lustro odbija promień pod kątem prostym. Kamienne <b>filary</b> zatrzymują promień, a <b>Dominiki</b> i żołnierzy nie wolno nim razić.</p>
      <div class="row" style="margin-top:12px"><button class="main" id="go">Gotowe — czekam na świt</button></div>${noteBtn}</div></div>`);
    bindNoteBtn();
    const sv = $('mirSvg'), bar = $('mirBar'), DUR = 40; let t = 0, busyDawn = false, drag = null;
    const refresh = () => { sv.innerHTML = draw(); };
    // przeciąganie luster po prowadnicy (mysz / dotyk); kliknięcie lustra bez przesunięcia — obrót
    const toCell = e => { const p = sv.createSVGPoint(); p.x = e.clientX; p.y = e.clientY; const q = p.matrixTransform(sv.getScreenCTM().inverse()); return [Math.floor((q.x - M) / C), Math.floor((q.y - M) / C)]; };
    sv.onpointerdown = e => { if (busyDawn) return; const g = e.target.closest('.mir'), r = e.target.closest('.rail');
      if (g) { drag = { i: +g.dataset.m, moved: false }; sv.setPointerCapture(e.pointerId); }
      else if (r) { st.p[+r.dataset.m] = +r.dataset.k; fx('stepStone'); refresh(); } };
    sv.onpointermove = e => { if (!drag) return; const [x, y] = toCell(e), rail = MIRS[drag.i].rail;
      let best = st.p[drag.i], bd = 1e9; rail.forEach(([rx, ry], k) => { const d = Math.abs(rx - x) + Math.abs(ry - y); if (d < bd) { bd = d; best = k; } });
      if (best !== st.p[drag.i]) { st.p[drag.i] = best; drag.moved = true; fx('stepStone'); refresh(); } };
    sv.onpointerup = sv.onpointercancel = () => { if (drag && !drag.moved && !busyDawn) { st.s[drag.i] = (st.s[drag.i] + 1) % 3; fx('metal'); refresh(); } drag = null; };
    const MSG = { ped: 'Poświata pada wprost na skarabeusza, ale kamień tylko lekko błyska. Strass: „Za prosto, doktorze! Legenda mówi o trzech lustrach — i o południu. Jeszcze raz!”',
      strass: 'Poświata pada na Strassa. „Ja mam stać w świetle? Nie, doktorze. Skarabeusz! Jeszcze raz.”',
      lena: 'Poświata pada prosto na Dominikę! Zmrużyła oczy. Strass: „Ostrożnie, doktorze. Ona jest tu moim zabezpieczeniem.”', soldier: 'Poświata razi w oczy jednego z żołnierzy w drzwiach. Strass: „W skarabeusza, nie w moich ludzi!”',
      door: 'Poświata ucieka przez drzwi na korytarz.', pillar: 'Poświata rozbija się o kamienny filar i gaśnie. Strass: „Filary stały tu przed lustrami, doktorze. Proszę je obejść.”', sarc: 'Poświata zatrzymuje się na sarkofagu i gaśnie.' };
    const dawn = () => {
      if (busyDawn) return; busyDawn = true; F.mirrorTries = (F.mirrorTries || 0) + 1;
      const res = trace(); sv.innerHTML = draw(res); fx('fire');
      if (res.r === 'ped' && res.n >= 3 && res.south) { clearInterval(tm); return solved('Pierwszy promień odbija się od trzech brązowych luster… i od południa wpada prosto w serce skarabeusza. Dokładnie tak, jak mówi legenda.', finale); }
      mistake(MSG[res.r] || `Poświata uderza w ${res.side} ścianę i gaśnie w kurzu. Słońce jeszcze nie wzeszło w pełni — spróbuj inaczej.`);
      $('cBody').querySelectorAll('#go').forEach(b => b.disabled = true);
      setTimeout(() => { if (!$('mirSvg')) return; busyDawn = false; t = 0; refresh(); $('cBody').querySelectorAll('#go').forEach(b => b.disabled = false); }, 2600);
    };
    $('go').onclick = dawn;
    const tm = setInterval(() => {
      if (!$('mirBar') || $('close').hidden) return clearInterval(tm);
      if (busyDawn) return;
      t += .25; bar.style.width = Math.min(100, t / DUR * 100) + '%';
      if (t >= DUR) dawn();
    }, 250);
  },
  guards() {
    const v = F.dirs || (F.dirs = [2, 2, 0, 1]);
    const mini = d => `<svg viewBox="0 0 100 130"><rect x="30" y="40" width="40" height="80" rx="8" fill="#8a8272"/><circle cx="50" cy="30" r="20" fill="#8a8272"/>
      <path d="${['M50 60 v40 M38 88 l12 14 12 -14', 'M40 70 h44 M72 58 l14 12 -14 12', 'M50 100 v-44 M38 68 l12 -14 12 14', 'M60 70 h-44 M28 58 l-14 12 14 12'][d]}" stroke="#ffe08a" stroke-width="7" fill="none" stroke-linecap="round"/></svg>`;
    const draw = () => $('gd').innerHTML = v.map((d, i) => `<button data-i="${i}" aria-label="strażnik ${i + 1}: ${DIRN[d]}">${mini(d)}<span>${['I', 'II', 'III', 'IV'][i]} · ${DIRN[d]}</span></button>`).join('');
    closeUp('Czterej strażnicy', `<div class="cols"><div><p>Każdy posąg stoi na obrotowym cokole. Pchnij posąg, by obrócić go o ćwierć obrotu. Strzałka pokazuje, dokąd patrzy (przód = w stronę sali).</p>
      <div class="guards" id="gd"></div><div class="row" style="margin-top:14px"><button class="main" id="go">Pociągnij łańcuch</button></div></div><div>${noteBtn}</div></div>`);
    draw(); bindNoteBtn();
    $('gd').onclick = e => { const b = e.target.closest('button'); if (!b || b.disabled) return; const i = +b.dataset.i; v[i] = (v[i] + 1) % 4; draw(); fx('stepStone'); render(); };
    $('go').onclick = () => v.join() === '1,0,3,3' ? solved('Zgrzyt łańcuchów… drzwi do szybu się rozsuwają!', () => { F.guardsOpen = 1; fx('rumble'); shake(); render(); act('surprised'); say('hero', 'Światło dzienne! Wysoko, ale jest!'); })
      : mistake('Łańcuch napina się i opada. Strażnicy patrzą nie tam, gdzie trzeba.');
  }
};
function puzzle(k) { PZ[k](); return null; }
function openNotebook() { fx('page'); closeUp('Notatnik archeologa', NOTEBOOK.length ? notebookHtml() : '<p>Pusto.</p>'); nbBind($('cBody')); }
function openMap() {
  fx('paper');
  const P = [['camp', 'Obóz', 170, 300], ['ante', 'Przedsionek', 360, 250], ['stars', 'Sala gwiazd', 520, 200], ['tomb', 'Komnata grobowca', 640, 300], ['guards', 'Komnata strażników', 800, 220]];
  closeUp('Stara mapa ekspedycji', `<svg viewBox="0 0 960 420" style="width:100%;background:#e8d4a2;border-radius:6px">
    <path d="M40 360 Q300 300 480 340 T920 320" stroke="#b89a64" stroke-width="4" fill="none"/><path d="M60 120 q80 -60 160 0 t160 0" stroke="#b89a64" stroke-width="3" fill="none"/>
    ${P.map((p, i) => `${i ? `<path d="M${P[i - 1][2]} ${P[i - 1][3]} L${p[2]} ${p[3]}" stroke="#b03020" stroke-width="3" stroke-dasharray="8 6"/>` : ''}<circle cx="${p[2]}" cy="${p[3]}" r="12" fill="${F['seen_' + p[0]] ? '#b03020' : '#c9b48a'}" stroke="#5a3a1a" stroke-width="3"/><text x="${p[2]}" y="${p[3] + 36}" text-anchor="middle" font-family="Cinzel,serif" font-size="20" fill="#3a2410">${F['seen_' + p[0]] ? p[1] : '?'}</text>`).join('')}
    <path d="M860 90 l24 24 M884 90 l-24 24" stroke="#b03020" stroke-width="5"/><text x="872" y="150" text-anchor="middle" font-family="Cinzel,serif" font-size="18" fill="#3a2410">${F.endB ? 'Drugi grobowiec?' : ''}</text>
    <text x="40" y="50" font-family="Cinzel,serif" font-size="26" fill="#3a2410">Dolina Neferkaresa · H. Marlow 1898</text></svg>`);
}

/* ---------- Podpowiedzi ---------- */
function hint() {
  const h0 = typeof hint0 === 'function' && hint0(); if (h0) return h0;
  const c = [
    [room === 'college', 'Przejdź przez drzwi do swojego gabinetu — prof. Brooks cię zaprowadzi.'],
    [room === 'office', 'Porozmawiaj z Dominiką: zapytaj, co ją sprowadza, a potem opowiedz o przyjacielu z Edynburga.'],
    [room === 'camp' && !F.keyT && !F.crateOpen, 'Porozmawiaj z Dominiką. Ma klucz do skrzyni z narzędziami.'],
    [room === 'camp' && !F.crateOpen, 'Otwórz skrzynię z narzędziami albo użyj na niej klucza.'],
    [room === 'camp' && !F.trowelT, 'Weź małą łopatkę z otwartej skrzyni.'],
    [room === 'camp' && !F.noteT, 'Obejrzyj stół z mapą — pod kompasem leży notatka.'],
    [room === 'camp' && !F.tabletDug, 'Przy wykopie wystaje kamienna tabliczka. Użyj na niej łopatki.'],
    [room === 'camp' && !F.tabletRead, 'Obejrzyj odkopaną tabliczkę.'],
    [room === 'camp' && !F.symbols, 'Zapytaj Dominikę, co znaczą symbole słońca.'],
    [room === 'camp' && !F.panelDug, 'Przy prawej kolumnie wejścia piasek coś zasypał. Użyj łopatki.'],
    [room === 'camp' && !F.gateOpen, 'Panel: narodziny, szczyt, śmierć słońca — skarabeusz, dysk, akhet.'],
    [room === 'camp' && !F.lampT, 'Weź lampę ze stołu, zanim wejdziesz do środka.'],
    [room === 'camp' && !F.seen_ante, 'Wejdź do grobowca.'],
    [room === 'ante' && !F.brazier, 'Użyj lampy na palenisku.'],
    [room === 'ante' && !F.medT, F.part0 ? 'Weź medalion z niszy — tylko z tej, w której kartusz ma znaki słońca, pióra i skarabeusza (odczyt Longhorna).' : 'W niszach coś błyszczy. Weź to.'],
    [room === 'ante' && !F.shardT, 'Weź skorupę z gwiazdami z podłogi.'],
    [room === 'ante' && !NOTEBOOK.includes('relief'), 'Obejrzyj płaskorzeźby przy palenisku.'],
    [room === 'ante' && !F.doorOpen, 'Użyj medalionu na ciężkich wrotach.'],
    [room === 'stars' && !F.scrollT, 'Otwórz zamkniętą urnę i weź zwój.'],
    [room === 'stars' && !F.starsOpen, 'Zewnętrzny pierścień: Sah. Środkowy: Sopdet. Wewnętrzny: Meschetiu.'],
    [room === 'tomb' && !F.curse, 'Obejrzyj sarkofag.'],
    [room === 'tomb' && !F.crystalT, 'Weź szkatułę z relikwiarza.'],
    [room === 'tomb' && !F.leverPulled, 'Uchwyt pochodni wisi za wysoko. Użyj na nim liny z hakiem.'],
    [room === 'tomb', 'Wejdź do tajnego przejścia po prawej.'],
    [room === 'guards' && !F.guardsOpen, 'Obróć posągi: I w prawo, II przód, III w lewo, IV w lewo.'],
    [room === 'guards' && !F.ropeUsed, 'Użyj liny z hakiem na szybie.'],
    [room === 'guards', 'Wespnij się po linie (kliknij szyb).'],
    [room === 'camp2' && !F.endB, 'Porozmawiaj z Dominiką — wie, dokąd jedzie Strass.'],
    [room === 'camp2', 'Wsiądź do samochodu przed namiotem (Użyj), dogoń ciężarówki i taranuj je, aż staną.'],
    [room === 'valley' && !F.boxOpen && !NOTEBOOK.includes('box'), 'Zapytaj Dominikę, jak otworzyć szkatułę, albo obejrzyj szkatułę w ekwipunku.'],
    [room === 'valley' && !F.boxOpen, 'Użyj szkatuły na płaskim głazie. Droga słońca przez noc: akhet (zachód), oko, skarabeusz (świt).'],
    [room === 'valley' && !F.digSpot, 'Obejrzyj mapę ze szkatuły. Cień Rogu o zachodzie pada na wschód; nie w wadi; między grobami zwróconymi do siebie — punkt D.'],
    [room === 'valley' && !F.shovelT, 'Weź szpadel z bagażnika samochodu.'],
    [room === 'valley' && !F.dug, 'Użyj szpadla na miejscu z chorągiewką pod skalną półką.'],
    [room === 'valley', 'Zejdź odkopanymi schodami.'],
    [room === 'amen' && !F.scarabT && !F.ambush, 'Weź skarabeusza z piedestału.'],
    [room === 'amen' && F.handed && !NOTEBOOK.includes('eyeShut'), 'Porozmawiaj szeptem z Dominiką albo obejrzyj malowidła.'],
    [room === 'amen' && F.handed && !F.mirrorOpen, 'Obejrzyj albo użyj brązowych luster w niszach ścian.'],
    [room === 'amen' && F.handed && !F.beam, 'Legenda: promień odbity od trzech luster ma wpaść w skarabeusza od południa (od dołu planu). Dominika i dwa filary zasłaniają bliższe drogi — trzeba je obejść skrajem komory. Lustro 1 przesuń na sam koniec prowadnicy przy szczelinie i obróć na „╱”, lustro 2 przesuń dokładnie pod nie (też na prawy koniec) i obróć na „╱”, lustro 3 przesuń na sam dół i obróć na „╲”.'],
    [room === 'wreck' && !F.boxBack, 'Porozmawiaj ze Strassem i odbierz mu szkatułę.'],
    [room === 'wreck', 'Wsiądź do samochodu albo powiedz Dominice, że jedziecie do Doliny Królów.'],
    [room === 'epilog', 'Porozmawiaj z Dominiką i zdecyduj o losie skarabeusza.'],
    [true, 'Rozejrzyj się — obejrzyj wszystko, co wygląda ciekawie.']
  ];
  return c.find(x => x[0])[1];
}
function stats() { $('st').innerHTML = `<span class="stL">Błędy: </span><span title="Błędy">✗ ${mistakes}</span> · <span class="stL">Podpowiedzi: </span><span title="Podpowiedzi">💡 ${hints}</span>`; }

/* ---------- Zapis gry (localStorage) ---------- */
function save() { try { localStorage.setItem(SAVE_KEY, JSON.stringify({ F, INV, NOTEBOOK, room, mistakes, hints, el: elapsed + (Date.now() - t0) })); } catch (e) {} }
function load() { try { return JSON.parse(localStorage.getItem(SAVE_KEY)); } catch (e) { return null; } }
function clearSave() { try { localStorage.removeItem(SAVE_KEY); } catch (e) {} }
/* Rozdziały: stan gry zapisany przy wejściu do każdej lokacji — zostają na stałe, także po końcu gry */
const CH_KEY = 'tajemnica-grobowca-rozdzialy-v2';   // v2: wyczyszczona lista (stara wersja odblokowywała rozdziały za wcześnie)
let devMode = false;   // skoki z panelu deweloperskiego nie odblokowują rozdziałów
const CHAPTERS = [['college', 'Prolog — Kolegium Hartwell'], ['camp', 'I. Obóz archeologiczny'], ['ante', 'II. Przedsionek grobowca'], ['stars', 'III. Sala mapy gwiazd'], ['tomb', 'IV. Komnata grobowa'], ['guards', 'V. Komnata strażników'], ['camp2', 'VI. Ucieczka z grobowca'], ['race', 'VII. Pościg za konwojem'], ['wreck', 'VIII. Rozbity konwój'], ['valley', 'IX. Dolina Królów'], ['scorp', 'X. Korytarz skorpionów'], ['amen', 'XI. Komora Amenhotepa'], ['ambush', 'XII. Zasadzka'], ['mirror', 'XIII. Pierwszy promień'], ['escape', 'XIV. Ucieczka z komory'], ['epilog', 'Epilog — Świt nad doliną']];
const CH_ROOM = { race: 'camp2', scorp: 'valley', ambush: 'amen', mirror: 'amen', escape: 'amen' };
function chapters() { try { return JSON.parse(localStorage.getItem(CH_KEY)) || {}; } catch (e) { return {}; } }
function checkpoint(k) {
  if (devMode) return;
  try { const c = chapters(); c[k] = { F, INV, NOTEBOOK, room: CH_ROOM[k] || k, mistakes, hints, el: elapsed + (Date.now() - t0) }; localStorage.setItem(CH_KEY, JSON.stringify(c)); } catch (e) {}
}
// ekran rozdziałów: części gry jako sekcje, w każdej karty etapów (odblokowane / zamknięte), ostatnio odwiedzony wyróżniony
const CH_PARTS = [['college', 'Prolog', 'Kolegium Hartwell'], ['edin', 'Część I — Szkocja', 'dom prof. Longhorna · szpital'], ['bmfront', 'Część II — Londyn', 'Muzeum Brytyjskie nocą · śladem Strassa'], ['dockgate', 'Część III — Doki', 'magazyn nr 7 · dachy'],
  ['cairo', 'Część IV — Egipt: grobowiec Neferkaresa', 'Kair · obóz · komnaty · pościg'], ['valley', 'Część V — Dolina Królów', 'skorpiony · komora Amenhotepa'], ['epilog', 'Epilog', 'świt nad doliną']];
const chName = n => n.replace(/^(Część [0IV]+ · )?([0IVX]+ · )?([IVX]+\. )?/, '');
function chView(on) { // przełącznik: menu startowe ↔ lista etapów
  const card = $('start').querySelector('.card');
  [...card.children].forEach(el => { if (el.id !== 'chView' && el.tagName !== 'H2') el.style.display = on ? 'none' : ''; }); $('chView').style.display = on ? '' : 'none'; card.classList.toggle('chMode', on);
  if (on) $('chList').scrollTop = 0;
}
function startScreen(showCh) {
  const s = load(), c = chapters();
  $('contBtn').hidden = !s;
  if (s && ROOMS[s.room]) { const t = ROOMS[s.room].title; $('contBtn').innerHTML = `Kontynuuj <small>· ${typeof t === 'function' ? t() : t}</small>`; }
  const ord = k => { const i = DEV_ORDER.indexOf(k); return i < 0 ? 999 : i; };
  const list = CHAPTERS.slice().sort((a, b) => ord(a[0]) - ord(b[0]));
  const partOf = k => { let p = 0; CH_PARTS.forEach(([pk], i) => { if (ord(pk) <= ord(k)) p = i; }); return p; };
  const lastK = Object.keys(c).filter(k => list.some(l => l[0] === k)).sort((a, b) => ord(b) - ord(a))[0];
  const total = list.length, open = list.filter(([k]) => c[k]).length;
  $('chList').innerHTML = `<div class="chProg">Odkryte etapy: <b>${open}</b> z ${total}</div>` + CH_PARTS.map(([, title, sub], pi) => {
    const items = list.filter(([k]) => partOf(k) === pi); if (!items.length) return '';
    const got = items.filter(([k]) => c[k]).length;
    return `<section class="chPart${got ? '' : ' locked'}"><header><b>${title}</b><span>${got ? sub : '???'}</span><i>${got}/${items.length}</i></header><div class="chGrid">${items.map(([k, n], i) => c[k]
      ? `<button data-ch="${k}" class="${k === lastK ? 'last' : ''}"><em>${i + 1}</em>${chName(n)}${k === lastK ? '<small>ostatnio tutaj</small>' : ''}</button>`
      : `<button disabled aria-label="etap zamknięty"><em>${i + 1}</em>🔒 ???</button>`).join('')}</div></section>`;
  }).join('');
  $('chBtn').hidden = !Object.keys(c).length;
  chView(!!showCh && Object.keys(c).length > 0);
  $('start').hidden = false; A.setMood('serious');
}
$('chBtn').onclick = () => chView(true); $('chBack').onclick = () => chView(false);
$('chList').onclick = e => {
  const b = e.target.closest('button'); if (!b) return;
  const k = b.dataset.ch, st = chapters()[k]; if (!st) return;
  devMode = false; A.init(); $('start').hidden = true;
  continueGame(JSON.parse(JSON.stringify(st)));
  if (k === 'race') { F.endA = F.endB = 1; render(); carGo(); }
  if (k === 'scorp') { F.dug = 1; render(); enterScorp(); }
};

/* ---------- Start i koniec ---------- */
// tło pod ekranem startowym i pod planszami nowej gry: kolegium (bez zapisu, bez wiatru)
function backdrop() {
  room = 'college'; F = { prolog: 1 }; INV = ['notebook'];
  const p = ROOMS.college.start || [960, 950, 1];
  Object.assign(hero, { x: p[0], y: p[1], tx: p[0], ty: p[1], dir: p[2], walking: false, cb: null, act: null, climb: null });
  A.setAmb(null); render(); setCam(0);
}
function newGame() {
  devMode = false; cancelPending(); resetUi(); backdrop(); NOTEBOOK = []; mistakes = 0; hints = 0; elapsed = 0; t0 = Date.now(); stats();
  // wstęp: powoli, zdanie po zdaniu, pod muzykę serious.mp3; potem plansza kolegium i college.mp3
  const sl = (h, ps, d0 = 2.2, step = 3.2) => `<div class="slow"><h2>${h}</h2>${ps.map((p, i) => `<p style="animation-delay:${d0 + i * step}s">${p}</p>`).join('')}</div>`;
  cine([
    { html: sl('Jest rok 1937', ['W Europie robi się niespokojnie.', 'Mocarstwa patrzą na siebie nieufnie, a gazety pełne są niepokojących wieści.', 'W muzeach całego kontynentu ktoś po cichu skupuje stare papirusy.']), ms: 15000 },
    { html: sl('Berlin', ['Niemcy zbroją się w zawrotnym tempie. Rosną fabryki, lotniska i koszary.', 'Na wiecach mówi się o germańskiej sile, o dawnej potędze i o przeznaczeniu narodu.', 'Niektórzy szukają tej siły nawet w starożytnych legendach.', 'W stolicach Europy coraz częściej pada pytanie, którego wszyscy się boją: czy będzie wojna?'], 2.2, 3.2), ms: 17000 },
    { html: sl('Londyn', ['Z Królewskiego Muzeum Starożytności znika papirus ze wskazówkami do grobowca faraona Neferkaresa.', 'Dr Dominika Sowińska wsiada na statek do Ameryki. Szuka jedynego człowieka, który może jej pomóc.']), ms: 12500 },
    { mood: 'college', html: `<div class="slow college"><svg viewBox="0 0 120 140" class="crest" aria-hidden="true"><path d="M10 10 H110 V70 Q110 120 60 134 Q10 120 10 70Z" fill="#6a1a1a" stroke="#d4a83a" stroke-width="5"/><path d="M60 30 l26 12 v4 h-52 v-4z M38 50 v34 M50 50 v34 M70 50 v34 M82 50 v34 M32 88 h56" stroke="#f0d890" stroke-width="5" fill="none"/><path d="M34 100 q26 12 52 0" stroke="#f0d890" stroke-width="4" fill="none"/></svg>
      <h2>Kolegium Hartwell</h2><p class="csub" style="animation-delay:1.4s">Nowa Anglia · październik 1937</p>
      <p style="animation-delay:3.2s">Za oceanem czas płynie wolniej. Kolorowe liście, herbata w pokoju profesorskim i wykład z archeologii, który prowadzi dr Adam Rawicz.</p></div>`, ms: 11000 }
  ], startPrologue, 'serious');
}
/* filmowe plansze nad sceną (prolog, podróż); każdą można przewinąć kliknięciem */
function cine(cards, cb, mood) {
  busy = true; if (mood) A.setMood(mood);
  // bez mignięć: tło planszy od razu zakrywa scenę (płynnie wchodzi tylko treść karty)
  document.querySelector('.cine')?.remove();
  const d = document.createElement('div'); d.className = 'cine'; $('scene').appendChild(d);
  let i = -1, t, ended = false;
  const next = () => {
    if (ended) return;
    clearTimeout(t); i++;
    // koniec: najpierw pod zasłoną ustawia się nowa scena, dopiero potem plansza znika — poprzednia scena nie prześwituje
    if (i >= cards.length) { ended = true; busy = false; cb && cb(); if (d.isConnected) { d.classList.add('out'); setTimeout(() => d.remove(), 650); } return; }
    const c = cards[i]; if (c.mood) A.setMood(c.mood);
    // c.slow — spowolnienie animacji karty (sceny podróży): czasy SVG, opóźnienia podpisów i długość karty
    const k = c.slow || 1, sc = v => +(parseFloat(v) * k).toFixed(2);
    const html = k === 1 ? c.html : c.html.replace(/\b(dur|begin)="([\d.]+)s"/g, (m, a, v) => `${a}="${sc(v)}s"`).replace(/animation-delay:\s*([\d.]+)s/g, (m, v) => `animation-delay:${sc(v)}s;--capd:${sc(5.6)}s`);
    d.innerHTML = `<div class="cin${c.map ? ' map' : ''}">${html}</div><button class="cskip${c.manual ? ' manual' : ''}">${c.btn || 'Dalej ▸'}</button>`;
    d.querySelector('.cskip').onclick = e => { e.stopPropagation(); next(); };
    // c.manual — karta czeka na gracza (np. analiza zdjęcia): bez automatycznego przejścia
    if (!c.manual) t = setTimeout(next, (c.ms || 6000) * k);
  };
  next();
}
function startEgypt() {
  // statystyki i wątki z części 0 (Szkocja, Londyn) przechodzą do Egiptu
  const keep = {}; ['part0', 'fightDone', 'fightHits', 'musDone', 'musHits', 'musSeen', 'tailDone', 'tailBumps', 'tailSus', 'lenaTruth', 'docksAlert', 'skyAll', 'skyHeard', 'skyAlarm', 'photo', 'roofFails', 'pap', 'cmp38', 'gateFail'].forEach(k => { if (F[k] !== undefined) keep[k] = F[k]; });
  const nb = NOTEBOOK.filter(n => NOTES[n]);
  const carry = keep.part0 ? ['pass', 'matches'].filter(k => INV.includes(k)) : [];
  resetUi(); F = keep; INV = ['map', 'notebook', ...carry]; NOTEBOOK = [...new Set(['start', 'papyrus', ...nb])];
  room = '-';
  // po Części 0 najpierw Kair: hotel, pozwolenie na wykopaliska i spotkanie ze Strassem
  if (F.part0 && typeof arriveCairo === 'function') { go('cairo'); arriveCairo(); return; }
  campIntro();
}
function campIntro() {
  go('camp');
  talkSeq([['hero', 'Jest: wejście do grobowca Neferkaresa.'], ['hero', 'Tylko jak je otworzyć?', 'w']]);
}
function resetUi() {
  document.querySelector('.cine')?.remove();
  TAIL.stop(); RACE.stop(); if (typeof SKY !== 'undefined') { SKY.stop(); ROOF.stop(); } if (typeof FIGHT !== 'undefined') FIGHT.stop(); if (typeof MUSEUM !== 'undefined') MUSEUM.stop(); SCORP.stop(); ESCAPE.stop(); endBubble(true); dlgState = null; $('dlg').hidden = true; $('dtext').hidden = false;
  $('close').hidden = true; busy = false; closeCtx();
  Object.assign(hero, { act: null, climb: null, walking: false, cb: null, run: false, crouch: 0, onStand: null }); heroPose = null; debris(false);
}
function continueGame(s) {
  cancelPending(); resetUi(); F = s.F; INV = s.INV; NOTEBOOK = s.NOTEBOOK; mistakes = s.mistakes; hints = s.hints; elapsed = s.el || 0; t0 = Date.now(); stats();
  // naprawa starych zapisów: po pościgu szkatuła musi wrócić do ekwipunku
  if (F.raceDone && F.boxBack && !F.boxOpen && !INV.includes('crystal')) INV.push('crystal');
  const r = s.room; room = '-'; go(r); resume();
}
// wznowienie scen, które w zapisie były w toku (rozmowa wymuszona, etap zręcznościowy, epilog)
function resume() {
  if (typeof resume0 === 'function' && resume0()) return;
  if (room === 'college' && !F.brooksIn) { startPrologue(); return; }
  if (room === 'office') { F.prologDone ? travelToScotland() : arriveOffice(); return; }
  if (room === 'amen' && F.ambush && !F.handed) startAmbush();
  else if (room === 'amen' && F.beam && !F.escDone) startEscape();
  else if (room === 'epilog' && !F.choice) arriveEpilog();
  else if (room === 'wreck' && !F.boxBack) arriveWreck();
}
/* ---------- Scena końcowa: pełny ekran, opowieść → napisy na tle zachodu nad piramidami → podsumowanie ---------- */
function ending() {
  busy = true; save(); resetUiSoft();
  const m = Math.max(1, Math.round((elapsed + Date.now() - t0) / 60000)), ch = F.choice || 'museum';
  const ITEM_KEYS = Object.keys(ITEMS).filter(k => k !== 'mnotes');
  const BADGES = [
    ['Bez podpowiedzi', 'Cała przygoda bez ani jednej podpowiedzi.', hints === 0],
    ['Nieomylny', 'Żadnego błędu przy zagadkach.', mistakes === 0],
    ['Ani jednego ukąszenia', 'Korytarz skorpionów bez ukąszenia.', F.scorpDone && !F.stings],
    ['Mistrz kierownicy', 'Pościg bez jednego uszkodzenia auta.', F.raceDone && !F.raceHits],
    ['Nietknięty', 'Ucieczka z komory bez trafienia kamieniem.', F.escDone && !F.escHits],
    ['Pierwszy promień', 'Lustra ustawione według legendy za pierwszym razem.', F.mirrorTries === 1],
    ['Archeolog', 'Obejrzane wszystkie znalezione przedmioty.', ITEM_KEYS.every(k => F['lk_' + k])],
    ['Śladami Marlowa', 'Notes Marlowa znaleziony przy szkielecie.', !!F.marlowFound],
    ...(F.part0 ? [['Pięść archeologa', 'Walka w gabinecie Longhorna bez jednego ciosu.', F.fightDone && F.fightHits === 0],
      ['Cień w muzeum', 'Ucieczka przez Muzeum Brytyjskie — nikt cię nie zauważył.', F.musDone && F.musSeen === 0],
      ['Cień we mgle', 'Śledzenie Strassa bez jednego stuknięcia.', F.tailDone && F.tailBumps === 0],
      ['Ucho przy szybie', 'Podsłuchane wszystkie cztery ważne rozmowy na dachu w dokach.', !!F.skyAll],
      ['Ostre zdjęcie', 'Zdjęcie papirusów w ultrafiolecie bez poruszenia.', F.photo === 'sharp'],
      ['Słowa z papirusu', 'Wszystkie pięć haseł z odczytu Longhorna wykorzystane w Egipcie.', ['useS', 'useW', 'useO', 'useK', 'useZ'].every(k => F[k])]] : [])
  ];
  // epilog składany z przebiegu gry
  const extra = [
    F.part0 && F.fightHits <= 1 && '<p>Marynarz z „Hanseatic Star”, którego policja złapała w Edynburgu po bójce z Adamem, zeznał wszystko. Policja w Hamburgu zainteresowała się firmą Strassa.</p>',
    F.part0 && F.musSeen >= 3 && '<p>Scotland Yard wciąż szuka „mężczyzny w kapeluszu i rudowłosej kobiety”. Adam postanowił wracać do Ameryki przez Lizbonę, nie przez Southampton.</p>',
    F.part0 && F.musSeen === 0 && '<p>Muzeum Brytyjskie nigdy nie przyznało, że ktoś spędził w nim noc. Karta 38 wróciła do katalogu — z adnotacją „konserwacja”.</p>',
    F.trustLena === 1 && '<p>W pociągu do Kairu Dominika opowiedziała Adamowi wszystko — o Breslau, o profesorze Hartmannie i o tym, dlaczego wstąpiła do wywiadu. Adam słuchał do świtu.</p>',
    F.trustLena === 0 && '<p>W pociągu do Kairu Dominika długo patrzyła w okno. Adam wiedział już wszystko — i właśnie dlatego nie wiedział, co powiedzieć.</p>',
    F.part0 && `<p>Notes Marlowa trafił w końcu do Edynburga, do profesora Longhorna. W tej samej przesyłce: zdjęcie Neferkaresa „z autografem”${has('telegram2') ? ' — i telegram z dopiskiem Adama: „Pilnowaliśmy pleców”' : ''}.</p>`
  ].filter(Boolean).join('');
  // ranga ekspedycji
  const score = BADGES.filter(b => b[2]).length * 2 - mistakes - hints * 2;
  const rank = score >= 12 ? 'Legenda Kolegium' : score >= 5 ? 'Badacz terenowy' : 'Asystent z obiecującą przyszłością';
  const story = ch === 'hale'
    ? `<p>Skarabeusz Ra odpłynął z Aleksandrii w skrzyni z pieczęciami Jego Królewskiej Mości. Kapitan Hale dostał awans, a Dominika — rozkaz eskortowania skrzyni do Londynu.</p>
       <p>Na nabrzeżu powiedziała Adamowi tylko jedno: „Słońce nie potrzebuje nowego pana. Ani w Berlinie, ani w Londynie”.</p>
       <p class="hook">Londyn, wrzesień 1940. Podczas nalotu na doki skrzynia nr 4471 nie dotarła do magazynu. Ale to już zupełnie inna historia…</p>`
    : ch === 'hide'
    ? `<p>Zanim piasek zasypał szyb na dobre, Adam zszedł jeszcze raz w ciemność i odłożył Skarabeusza Ra na piedestał, przy królu — tak, jak chciał Marlow.</p>
       <p>Wieczorem Adam i Dominika stali pod piramidami, a w ognisku płonęła mapa ze szkatuły. Do muzeum trafił tylko notes Marlowa. Mocodawcy Strassa z Berlina mogą szukać do końca świata.</p>`
    : `<p>Skarabeusz Ra trafił do skarbca Muzeum Kairskiego, pod straż. „Gazeta Kairska” pisała o odkryciu stulecia, a Dominika wydała notes Marlowa ze swoim komentarzem.</p>
       <p class="hook">Kair, wrzesień 1939. Eksponat nr 4471 „przeniesiono w nieznane miejsce”. Ale to już zupełnie inna historia…</p>`;
  const row = (n, v) => `<li><span>${n}</span><b>${v}</b></li>`;
  document.getElementById('finale')?.remove();
  document.body.insertAdjacentHTML('beforeend', `<div id="finale" role="dialog" aria-modal="true" aria-label="Zakończenie">
    ${finaleBg()}
    <div class="fstage fstory" id="fStory"><h2>Koniec przygody</h2>${endArt(ch === 'hale' ? 'museum' : ch)}
      <p>Adam Rawicz i Dominika Sowińska wyszli z Doliny Królów o świcie — ze Skarabeuszem Ra w rękach. Erich von Strass został w komorze Amenhotepa na zawsze.</p>${story}${extra}</div>
    <div class="fstage fcredits" id="fCred" hidden><div class="roll" id="fRoll">
      <h3>Tajemnica Zaginionego Grobowca</h3><p>przygoda w pięciu częściach z prologiem i epilogiem</p>
      <h4>Wystąpili</h4><p>dr Adam Rawicz — archeolog<br>dr Dominika Sowińska — filolożka, znawczyni hieroglifów${F.lenaTruth ? ' (i porucznik wywiadu)' : ''}<br>Erich von Strass — handlarz zabytkami<br>prof. Walter Brooks — Kolegium Hartwell<br>prof. Archibald Longhorn — Edynburg<br>kapitan Hale — patrol brytyjski<br>H. Marlow — badacz, 1898</p>
      <h4>Lokacje</h4><p>Kolegium Hartwell · Edynburg · Muzeum Brytyjskie · Doki St Katharine<br>Obóz archeologiczny · Grobowiec Neferkaresa<br>Trakt karawan do Aleksandrii · Rozbity konwój<br>Dolina Królów · Korytarz skorpionów · Komora grobowa Amenhotepa</p>
      <h4>Scenariusz</h4><p>JD</p>
      <h4>QA</h4><p>JD</p>
      <h4>Kod i grafika</h4><p>Claude</p>
      <h4>Muzyka</h4><p>John Williams</p>
      <p class="fict">Wszystkie postacie i wydarzenia są fikcyjne.<br>Skarabeusz Ra nie istnieje. Prawdopodobnie.</p>
      <h3 class="fend">Koniec</h3></div></div>
    <div class="fstage fsum" id="fSum" hidden><h2>Wyprawa w liczbach</h2><p class="rank">Ranga ekspedycji: ${rank}</p>
      <div class="fcols"><ul class="stats">${row('Czas gry', m + ' min')}${row('Błędy przy zagadkach', mistakes)}${row('Podpowiedzi', hints)}${F.fightDone ? row('Ciosy przyjęte w walce', F.fightHits || 0) : ''}${F.musDone ? row('Zauważony w muzeum', (F.musSeen || 0) + ' razy') : ''}${F.tailDone ? row('Stuknięcia we mgle', F.tailBumps || 0) : ''}${row('Taranowania konwoju', F.raceRams || 0)}${row('Uszkodzenia auta', F.raceHits || 0)}${row('Ukąszenia skorpionów', F.stings || 0)}${row('Próby przy lustrach', F.mirrorTries || 0)}${row('Trafienia kamieniem', F.escHits || 0)}</ul>
      <div><h3>Odznaki <small>${BADGES.filter(b => b[2]).length}/${BADGES.length}</small></h3><ul class="badges">${BADGES.map(([n, d, on]) => `<li class="${on ? 'on' : ''}" title="${d}"><i aria-hidden="true">${on ? '★' : '☆'}</i><span><b>${n}</b><small>${d}</small></span></li>`).join('')}</ul></div></div>
      <div class="row"><button class="main" id="again">Zagraj ponownie</button><button id="chap">Wybierz rozdział</button><button id="reCred">Napisy jeszcze raz</button></div></div>
    <button id="fSkip" class="fskip">Pomiń ▸</button>
  </div>`);
  A.setMood('endtitles');
  const $f = id => document.getElementById(id), timers = [];
  const show = k => { ['fStory', 'fCred', 'fSum'].forEach(id => $f(id).hidden = id !== k); $f('fSkip').hidden = k === 'fSum'; if (k === 'fSum') { $f('fSum').scrollTop = 0; $f('again').focus({ preventScroll: true }); requestAnimationFrame(() => { $f('fSum').scrollTop = 0; }); } };
  const credits = () => { timers.forEach(clearTimeout); show('fCred'); const r = $f('fRoll'); r.style.animation = 'none'; void r.offsetWidth; r.style.animation = ''; timers.push(setTimeout(() => show('fSum'), 42000)); };
  // pierwsza część: tytuł, obrazek i akapity pojawiają się po kolei
  const kids = [...$f('fStory').children], dl = i => i < 2 ? i * 1.4 : 3 + (i - 2) * 4.2;
  kids.forEach((el, i) => { el.classList.add('fline'); el.style.animationDelay = dl(i) + 's'; });
  // po przeczytaniu całość (tekst + obrazek) powoli gaśnie, potem z dołu wjeżdżają napisy
  const fadeOut = () => { timers.forEach(clearTimeout); $f('fStory').classList.add('fout'); timers.push(setTimeout(credits, 3200)); };
  show('fStory'); timers.push(setTimeout(fadeOut, Math.max(extra ? 29000 : 21000, (dl(kids.length - 1) + 12) * 1000)));
  $f('fSkip').onclick = () => { if (!$f('fStory').hidden) { if (!$f('fStory').classList.contains('fout')) fadeOut(); } else { timers.forEach(clearTimeout); show('fSum'); } };
  $f('reCred').onclick = credits;
  const close = () => { timers.forEach(clearTimeout); $f('finale').remove(); busy = false; };
  $f('again').onclick = () => { close(); clearSave(); newGame(); };
  $f('chap').onclick = () => { close(); startScreen(true); };
}
// porządki przed sceną końcową (bez resetowania stanu gry)
function resetUiSoft() { endBubble(true); dlgState = null; $('dlg').hidden = true; $('dtext').hidden = false; $('close').hidden = true; closeCtx(); }
$('hintBtn').onclick = () => { if (busy) return; hints++; stats(); save(); A.sfx('pick'); say('hero', hint()); };
/* ---------- pełny ekran ---------- */
const fsEl = () => document.fullscreenElement || document.webkitFullscreenElement;
function toggleFullscreen() {
  const d = document.documentElement;
  if (fsEl()) (document.exitFullscreen || document.webkitExitFullscreen).call(document);
  else { const r = (d.requestFullscreen || d.webkitRequestFullscreen); if (r) { const p = r.call(d, { navigationUI: 'hide' }); if (p && p.catch) p.catch(() => {}); } }
}
function fsUi() { const on = !!fsEl(); $('fsBtn').title = on ? 'Wyjdź z pełnego ekranu (F)' : 'Pełny ekran (F)'; $('fsBtn').setAttribute('aria-pressed', on); $('fsStart').textContent = on ? '⛶ Wyjdź z pełnego ekranu' : '⛶ Pełny ekran'; document.body.classList.toggle('fs', on); }
$('fsBtn').onclick = $('fsStart').onclick = e => { e.currentTarget.blur(); toggleFullscreen(); };
document.addEventListener('fullscreenchange', fsUi); document.addEventListener('webkitfullscreenchange', fsUi);
if (!(document.documentElement.requestFullscreen || document.documentElement.webkitRequestFullscreen)) { $('fsBtn').hidden = true; $('fsStart').hidden = true; }
addEventListener('keydown', e => { if (e.code === 'KeyF' && !e.ctrlKey && !e.metaKey && !e.altKey && !/INPUT|TEXTAREA/.test(document.activeElement.tagName)) { e.preventDefault(); toggleFullscreen(); } });
talkUi();
$('talkBtn').onclick = () => { autoTalk = !autoTalk; try { localStorage.setItem('tajemnica-dialogi', autoTalk ? 'auto' : 'klik'); } catch (e) {} talkUi(); fx('click');
  // przełączenie na „auto” w trakcie kwestii — niech dalej leci sama
  if (autoTalk && bubble) { clearTimeout(bubble.t); bubble.t = setTimeout(() => endBubble(), 1500); } };
// spacja / Enter przewija kwestię (gdy nie jest zaznaczony żaden przycisk ani pole)
document.addEventListener('keydown', e => {
  if (!bubble || (e.key !== ' ' && e.key !== 'Enter')) return;
  const a = document.activeElement; if (a && /BUTTON|INPUT|TEXTAREA|SELECT/.test(a.tagName) && a !== document.body) return;
  if (!$('close').hidden) return;
  e.preventDefault(); endBubble();
});
$('snd').onclick = e => { A.init(); const on = A.toggle(); e.currentTarget.textContent = 'Dźwięk: ' + (on ? 'wł.' : 'wył.'); e.currentTarget.setAttribute('aria-pressed', on); };
$('nbBtn').onclick = () => { if (!busy) openNotebook(); };
document.addEventListener('pointerdown', () => A.init());

/* ---------- NARZĘDZIA DEWELOPERSKIE ----------
   Włączanie: dopisz do adresu ?dev (np. index.html?dev) albo naciśnij Ctrl+Shift+D.
   Pozwalają skoczyć do dowolnej lokacji lub od razu do pościgu (także do wybranego odcinka). */
const DEV_STATES = (() => {
  const camp = { keyT: 1, crateOpen: 1, trowelT: 1, ropeT: 1, noteT: 1, prints: 1, tabletDug: 1, tabletRead: 1, symbols: 1, panelDug: 1, gateOpen: 1, lampT: 1, seen_camp: 1 };
  const ante = { ...camp, brazier: 1, medT: 1, shardT: 1, medPlaced: 1, doorOpen: 1, seen_ante: 1 };
  const stars = { ...ante, urnOpen: 1, scrollT: 1, starsOpen: 1, seen_stars: 1 };
  const tomb = { ...stars, curse: 1, crystalT: 1, sealed: 1, leverPulled: 1, seen_tomb: 1 };
  const guards = { ...tomb, guardsOpen: 1, ropeUsed: 1, seen_guards: 1 };
  const inv = ['map', 'notebook', 'trowel', 'rope', 'note', 'lamp'];
  return {
    camp: [{}, ['map', 'notebook']],
    ante: [camp, inv],
    stars: [ante, [...inv, 'shard']],
    tomb: [stars, [...inv, 'shard', 'scroll']],
    guards: [tomb, [...inv, 'shard', 'scroll']],
    camp2: [{ ...guards, trucksT: 1 }, ['map', 'notebook', 'trowel', 'note', 'lamp', 'shard', 'scroll']],
    race: [{ ...guards, trucksT: 1, endA: 1, endB: 1 }, ['map', 'notebook', 'trowel', 'note', 'lamp', 'shard', 'scroll']],
    wreck: [{ ...guards, trucksT: 1, endA: 1, endB: 1, raceDone: 1, raceRams: 6, seen_camp2: 1 }, ['map', 'notebook', 'trowel', 'note', 'lamp', 'shard', 'scroll']],
    valley: [{ ...guards, trucksT: 1, endA: 1, endB: 1, raceDone: 1, raceRams: 6, crystalBack: 1, boxBack: 1, seen_camp2: 1 }, ['map', 'notebook', 'trowel', 'note', 'lamp', 'shard', 'scroll', 'crystal']],
    scorp: [{ ...guards, trucksT: 1, endA: 1, endB: 1, raceDone: 1, raceRams: 6, crystalBack: 1, boxOpen: 1, digSpot: 1, dug: 1, shovelT: 1, seen_valley: 1 }, ['map', 'notebook', 'trowel', 'note', 'lamp', 'vmap', 'shovel']],
    amen: [{ ...guards, trucksT: 1, endA: 1, endB: 1, raceDone: 1, raceRams: 6, crystalBack: 1, boxOpen: 1, digSpot: 1, dug: 1, shovelT: 1, scorpDone: 1, seen_valley: 1 }, ['map', 'notebook', 'trowel', 'note', 'lamp', 'vmap', 'shovel']]
  };
})();
(() => {
  const amenF = DEV_STATES.amen[0], inv = ['map', 'notebook', 'trowel', 'note', 'lamp', 'vmap', 'shovel', 'mnotes'];
  Object.assign(DEV_STATES, {
    ambush: [{ ...amenF, marlowFound: 1, seen_amen: 1, scarabT: 1, ambush: 1 }, [...inv, 'scarab']],
    mirror: [{ ...amenF, marlowFound: 1, seen_amen: 1, ambush: 1, askRay: 1, handed: 1 }, inv],
    escape: [{ ...amenF, marlowFound: 1, seen_amen: 1, ambush: 1, askRay: 1, handed: 1, beam: 1, scarabT: 1, mirrorTries: 1 }, [...inv, 'scarab']],
    epilog: [{ ...amenF, marlowFound: 1, seen_amen: 1, ambush: 1, askRay: 1, handed: 1, beam: 1, scarabT: 1, mirrorTries: 1, escDone: 1, stings: 1, escHits: 1 }, [...inv, 'scarab']]
  });
})();
// notatki zdobywane po drodze — skok z panelu daje tylko te sprzed wybranej sceny
const DEV_ORDER = ['college', 'office', 'edin', 'study', 'fight', 'studyAfter', 'hospital', 'bmfront', 'galleryDay', 'gallery', 'curator', 'archive', 'museum', 'street', 'tail',
  'dockgate', 'docks', 'sky', 'roof', 'cairo', 'camp', 'ante', 'stars', 'tomb', 'guards', 'camp2', 'race', 'wreck', 'valley', 'scorp', 'amen', 'ambush', 'mirror', 'escape', 'epilog'];
const NOTE_FROM = { papyrus: 'college', marlow0: 'study', photos: 'study', turin: 'study', reading: 'study', hanseatic: 'studyAfter', ani: 'studyAfter', three: 'studyAfter',
  maat: 'gallery', magB: 'gallery', eye: 'gallery', card: 'curator', numbers: 'archive', lena: 'street', dockEar: 'sky', digSite: 'roof', start: 'roof',
  tablet: 'camp', prints: 'camp', gate: 'camp', symbols: 'camp', note: 'camp', relief: 'ante', shard: 'ante', shardUV: 'ante', scroll: 'stars', rings: 'stars', curse: 'tomb', mural: 'tomb',
  guards: 'guards', chase: 'camp2', longhornTel: 'camp2', box: 'valley', scarab: 'valley', vmap: 'valley', compass: 'valley', mirrors: 'amen', ray: 'ambush', eyeShut: 'ambush',
  sunpower: 'mirror', marlow: 'epilog', lenaPast: 'epilog' };
function notesBefore(k) {
  const at = DEV_ORDER.indexOf(k); if (at < 0) return [];
  // notatka zdobyta w scenie X jest w notatniku od sceny następnej po X
  return Object.keys(NOTES).filter(id => { const j = DEV_ORDER.indexOf(NOTE_FROM[id]); return j >= 0 && j < at; });
}
function devJump(k) {
  const [f, inv] = DEV_STATES[k];
  cancelPending(); resetUi(); $('start').hidden = true; A.init(); devMode = true;
  F = JSON.parse(JSON.stringify(f)); INV = [...inv]; NOTEBOOK = notesBefore(k); t0 = Date.now(); stats();
  if (DEV_ORDER.indexOf(k) >= DEV_ORDER.indexOf('cairo')) F.part0 = 1; // Egipt w pełnej grze zawsze idzie po Części 0
  room = '-'; go(CH_ROOM[k] || k); setTimeout(() => { devMode = false; }, 0); // dalsza gra od tego miejsca znów zapisuje rozdziały
  if (k === 'race') carGo();
  if (k === 'scorp') enterScorp();
  resume();
}
// wszystkie sceny w kolejności gry: [etykieta, klucz stanu (DEV_STATES) albo funkcja]
function devScenes() {
  const cineAfter = (k, fn) => () => { devJump(k); setTimeout(fn, 50); };
  return [
    ['Prolog', [
      ['Wstęp (plansze 1937)', () => { cancelPending(); resetUi(); $('start').hidden = true; A.init(); devMode = true; newGame(); }],
      ['Kolegium — sala wykładowa', 'college'], ['Gabinet dr. Rawicza', 'office'],
      ['✈ Lot Boston → Londyn → Edynburg', cineAfter('office', travelToScotland)]]],
    ['Część I — Szkocja', [
      ['Edynburg — dom Longhorna', 'edin'], ['Gabinet Longhorna', 'study'], ['▶ Walka w gabinecie', 'fight'],
      ['Gabinet po walce (zapałki)', 'studyAfter'], ['Szpital w Edynburgu', 'hospital'],
      ['🚗 Podróż Edynburg → Londyn', cineAfter('hospital', () => typeof leaveHospital === 'function' && leaveHospital())]]],
    ['Część II — Londyn', [
      ['Muzeum Brytyjskie — wejście', 'bmfront'], ['Galeria Egipska (dzień)', 'galleryDay'], ['Galeria Egipska nocą', 'gallery'],
      ['Pokój kustosza', 'curator'], ['Tajny gabinet kustosza', 'archive'], ['▶ Ucieczka przez muzeum', 'museum'],
      ['Ulica za muzeum', 'street'], ['▶ Śladem Strassa', 'tail']]],
    ['Część III — Doki', [
      ['Brama doków', 'dockgate'], ['Doki — przed halą (sam, wartownik wraca)', () => { devJump('dockgate'); F.guardAway = 1; go('docks'); startGateTimer(); arriveDocks(); }], ['Doki — z Dominiką', 'docks'],
      ['▶ Świetlik', 'sky'], ['▶ Po dachach', 'roof'], ['🌅 Świt: zdjęcie', cineAfter('docks', dawnCine)], ['✈ Lot do Egiptu', cineAfter('docks', flyToEgypt)]]],
    ['Część IV — Egipt: grobowiec Neferkaresa', [
      ['Kair, hotel „Nefertari”', 'cairo'], ['Obóz archeologiczny', 'camp'], ['Przedsionek grobowca', 'ante'], ['Sala mapy gwiazd', 'stars'],
      ['Komnata grobowa', 'tomb'], ['Komnata strażników', 'guards'], ['Obóz po odkryciu', 'camp2'], ['▶ Pościg za konwojem', 'race'],
      ['Rozbity konwój', 'wreck']]],
    ['Część V — Dolina Królów', [
      ['Dolina Królów', 'valley'], ['▶ Korytarz skorpionów', 'scorp'], ['Komora Amenhotepa', 'amen'],
      ['Zasadzka', 'ambush'], ['Pierwszy promień (lustra)', 'mirror'], ['▶ Ucieczka z komory', 'escape']]],
    ['Epilog', [['Świt nad doliną', 'epilog'],
      ['Ekran końcowy', () => { cancelPending(); resetUi(); $('start').hidden = true; if (!F.choice) F.choice = 'museum'; ending(); }]]]
  ];
}
function devToggle() { const p = $('dev'); if (!p) return devPanel(); p.style.display = p.style.display === 'none' ? '' : 'none'; }
function devPanel() {
  if ($('dev')) return devToggle();
  const SC = devScenes(), acts = [];
  const list = SC.map(([sec, items]) => `<details open><summary>${sec}</summary>${items.map(([n, a]) => { acts.push(a); return `<button data-a="${acts.length - 1}" data-n="${acts.length}"${typeof a === 'string' && /^(fight|museum|tail|sky|roof|race|scorp|escape)$/.test(a) ? ' class="hot"' : ''}>${n}</button>`; }).join('')}</details>`).join('');
  document.body.insertAdjacentHTML('beforeend', `<div id="dev" role="region" aria-label="Narzędzia deweloperskie">
    <b>DEV — sceny po kolei</b>
    ${list}
    <details><summary>Narzędzia minigier</summary>
      <label><input type="checkbox" id="devGod"> nieśmiertelność (pościgi)</label>
      <button id="devHeal">Wylecz / napraw</button>
      <button id="devFightWin">Walka: wygraj</button>
      <button id="devMusEnd">Muzeum: pod rampę</button>
      <button id="devTailEnd">Śladem Strassa: pod doki</button>
      <label>Pościg — odcinek: <select id="devSec">${RACE.sections.map((n, i) => `<option value="${i}">${n}</option>`).join('')}<option value="-1">Meta (port)</option></select></label>
      <button id="devSecGo">Skocz na odcinek</button><button id="devCatch">Dogoń konwój</button><button id="devStopT">Zatrzymaj ciężarówki</button>
      <button id="devExit">Skorpiony: pod komorę</button><button id="devEsc">Ucieczka: pod wyjście</button>
    </details>
    <small>Ctrl+Shift+D — pokaż / ukryj</small></div>`);
  const p = $('dev');
  p.onclick = e => { const b = e.target.closest('button[data-a]'); if (!b) return; const a = acts[+b.dataset.a]; typeof a === 'function' ? a() : devJump(a); };
  $('devSecGo').onclick = () => { const i = +$('devSec').value; if (!RACE.active) { devJump('race'); setTimeout(() => RACE.jump(i), 1400); } else RACE.jump(i); };
  $('devCatch').onclick = () => RACE.catchUp();
  $('devStopT').onclick = () => RACE.stopTrucks();
  $('devGod').onchange = e => { RACE.god = e.target.checked; TAIL.god = e.target.checked; };
  $('devHeal').onclick = () => { RACE.heal(); SCORP.heal(); ESCAPE.heal(); FIGHT.heal(); MUSEUM.heal(); };
  $('devEsc').onclick = () => ESCAPE.nearExit();
  $('devFightWin').onclick = () => FIGHT.winNow();
  $('devMusEnd').onclick = () => MUSEUM.nearExit();
  $('devTailEnd').onclick = () => TAIL.nearEnd();
  $('devExit').onclick = () => SCORP.nearExit();
}
// Przyciski panelu deweloperskiego i górnego paska nie przejmują fokusu po kliknięciu myszą —
// inaczej Spacja/Enter w grze (skok, zdjęcie, cios) klikały je ponownie (np. „Wstęp” → nowa gra od sali wykładowej)
document.addEventListener('mousedown', e => { if (e.target.closest('#dev button, #dev summary, #top button')) e.preventDefault(); }, true);
document.addEventListener('click', e => { const b = e.target.closest('#dev button, #top button'); if (b) b.blur(); }, true);
document.addEventListener('keydown', e => {
  const a = document.activeElement; if (!a || !(e.code === 'Space' || e.code === 'Enter')) return;
  if (a.closest && a.closest('#dev, #top') && $('start').hidden) { e.preventDefault(); a.blur(); } // gra ma pierwszeństwo przed przyciskiem z fokusem
}, true);
// ten sam skrót włącza i wyłącza panel (capture — zanim minigry przechwycą klawisz)
window.addEventListener('keydown', e => { if ((e.ctrlKey || e.metaKey) && e.shiftKey && e.code === 'KeyD') { e.preventDefault(); e.stopImmediatePropagation(); if (!e.repeat) devToggle(); } }, true);
if (/[?&#]dev\b/.test(location.search + location.hash)) setTimeout(devPanel, 0);

/* ---------- Inicjalizacja ---------- */
(function init() {
  // szum malarski (tekstura płótna) generowany raz
  const c = document.createElement('canvas'); c.width = c.height = 256; const g = c.getContext('2d');
  g.fillStyle = '#808080'; g.fillRect(0, 0, 256, 256);
  for (let i = 0; i < 2600; i++) { const v = 90 + Math.random() * 90 | 0; g.fillStyle = `rgba(${v},${v - 8},${v - 20},.35)`; g.beginPath(); g.ellipse(Math.random() * 256, Math.random() * 256, 2 + Math.random() * 9, 1 + Math.random() * 3, Math.random() * 3, 0, 7); g.fill(); }
  $('noiseImg').setAttribute('href', c.toDataURL());
  $('npcs').insertAdjacentHTML('beforeend', HERO_SVG);
  drawVerbs(); drawInv(); sentence(); stats();
  const s = load();
  startScreen();
  $('newBtn').onclick = () => { devMode = false; A.init(); $('start').hidden = true; clearSave(); newGame(); };
  $('contBtn').onclick = () => { const s = load(); if (!s) return; devMode = false; A.init(); $('start').hidden = true; continueGame(s); };
  $('menuBtn').onclick = () => { save(); cancelPending(); resetUi(); RACE.stop(); startScreen(); };
  backdrop();
  requestAnimationFrame(frame);
})();
