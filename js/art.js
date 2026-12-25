/* =====================================================================
   Grafika: ręcznie „malowane” tła SVG 1920×1080, postacie, portrety,
   ikony ekwipunku. Wszystkie projekty oryginalne (dokumentacja cz. III).
   ===================================================================== */
const W = 1920, H = 1080;

/* ---------- Symbole (panel wejścia, zagadki) ---------- */
const GLYPH = {
  scarab: '<ellipse cx="12" cy="14" rx="5" ry="6.5"/><circle cx="12" cy="5" r="2.5"/><path d="M12 8v12M7 11L3 8M7 15H2.5M7.5 19L4 22M17 11l4-3M17 15h4.5M16.5 19l3.5 3"/>',
  disc: '<circle cx="12" cy="10" r="5.5" fill="currentColor"/><path d="M2 14q5-1 7-4M22 14q-5-1-7-4M8 20q4-3 8 0"/>',
  akhet: '<path d="M2 20h20"/><path d="M3 20q0-9 5-9t3 9M21 20q0-9-5-9t-3 9"/><circle cx="12" cy="12" r="3.2" fill="currentColor"/>',
  eye: '<path d="M2 11q10-9 20 0q-10 8-20 0z"/><circle cx="12" cy="11" r="3" fill="currentColor"/><path d="M10 15.5l-2 6M14 15l4 4q1.5 1 2-1"/>',
  ankh: '<ellipse cx="12" cy="6.5" rx="3.8" ry="4.5"/><path d="M4.5 12.5h15M12 11v11"/>'
};
const glyphSvg = (k, extra = '') => `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" ${extra}>${GLYPH[k]}</svg>`;
const glyphAt = (k, x, y, s, col, sw = 2) => `<g transform="translate(${x} ${y}) scale(${s})" fill="none" stroke="${col}" color="${col}" stroke-width="${sw}" stroke-linecap="round">${GLYPH[k]}</g>`;

/* ---------- Pomocnicze pędzle ---------- */
const rnd = (() => { let s = 7; return () => (s = (s * 16807) % 2147483647) / 2147483647; })();
const strata = (x1, x2, y0, n, gap, col, op) => Array.from({ length: n }, (_, i) => {
  const y = y0 + i * gap; let d = `M${x1} ${y}`;
  for (let x = x1; x < x2; x += 120) d += ` Q${x + 60} ${y + (rnd() * 18 - 9)} ${x + 120} ${y + (rnd() * 10 - 5)}`;
  return `<path d="${d}" stroke="${col}" stroke-width="${2 + rnd() * 3}" fill="none" opacity="${op}"/>`;
}).join('');
const dabs = (x, y, w, h, n, cols, r = 14, op = .25) => Array.from({ length: n }, () =>
  `<ellipse cx="${(x + rnd() * w).toFixed(0)}" cy="${(y + rnd() * h).toFixed(0)}" rx="${(r * (.5 + rnd())).toFixed(0)}" ry="${(r * .4 * (.5 + rnd())).toFixed(0)}" fill="${cols[(rnd() * cols.length) | 0]}" opacity="${op}"/>`).join('');
const glow = (x, y, r, id = 'gWarm', op = 1, cls = '') => `<circle cx="${x}" cy="${y}" r="${r}" fill="url(#${id})" opacity="${op}" class="${cls}"/>`;
const flame = (x, y, s = 1) => `<g transform="translate(${x} ${y}) scale(${s})"><g class="flame"><path d="M0 0 q-16 -26 0 -56 q16 26 0 56z" fill="#ff8a25"/><path d="M0 -4 q-7 -14 0 -30 q7 14 0 30z" fill="#ffe7a0"/></g></g>`;
const torchWall = (x, y) => `${glow(x, y - 40, 260, 'gWarm', .9, 'glowpulse')}<path d="M${x - 6} ${y} h12 l-3 70 h-6z" fill="#3a2a1a"/><path d="M${x - 20} ${y} h40 l-8 -14 h-24z" fill="#5a4026"/>${flame(x, y - 10, 1)}`;

/* ---------- Postacie (sprite'y NPC) ---------- */
function lenaSvg(x, y, s) {
  return `<g transform="translate(${x} ${y}) scale(${s})">
    <ellipse cx="0" cy="0" rx="60" ry="12" fill="#000" opacity=".25"/>
    <path d="M-30 -10 h26 v10 h-30z M6 -10 h26 l2 10 h-28z" fill="#3a2414"/>
    <path d="M-28 -150 L-30 -12 H-6 L0 -130 L6 -12 H30 L28 -150z" fill="#4e5434"/>
    <path d="M-34 -262 Q0 -276 34 -262 L32 -150 H-32z" fill="#c9b48a"/>
    <path d="M-6 -262 L0 -230 L6 -262" fill="#a8946a"/><path d="M-32 -162 h64 v10 h-64z" fill="#4a3020"/>
    <path d="M-30 -258 L26 -168" stroke="#5a3a20" stroke-width="7"/><path d="M14 -190 h40 q4 0 4 4 v34 q0 4 -4 4 h-40 q-4 0 -4 -4 v-34 q0 -4 4 -4z" fill="#8a5a32"/><path d="M18 -194 h30 v8 h-30z" fill="#f1e2bd"/>
    <path d="M-34 -256 L-48 -196 L-38 -170" stroke="#c9b48a" stroke-width="20" stroke-linecap="round" stroke-linejoin="round" fill="none"/>
    <path d="M34 -256 L44 -204 L22 -186" stroke="#c9b48a" stroke-width="20" stroke-linecap="round" stroke-linejoin="round" fill="none"/>
    <circle cx="-38" cy="-166" r="9" fill="#e0b090"/><circle cx="18" cy="-186" r="9" fill="#e0b090"/>
    <path d="M-8 -200 h32 v26 h-32z" fill="#6a4020" transform="rotate(-14 8 -187)"/>
    <rect x="-8" y="-282" width="16" height="22" fill="#e0b090"/>
    <ellipse cx="0" cy="-306" rx="24" ry="28" fill="#e6b896"/>
    <path d="M-26 -300 Q-30 -338 0 -340 Q30 -338 26 -300 Q22 -322 0 -324 Q-18 -324 -26 -300z" fill="#8a3a1a"/><circle cx="0" cy="-344" r="13" fill="#8a3a1a"/>
    <g class="eyes"><ellipse cx="-9" cy="-308" rx="3" ry="3.6" fill="#2a1a10"/><ellipse cx="9" cy="-308" rx="3" ry="3.6" fill="#2a1a10"/></g>
    <circle cx="-9" cy="-308" r="8" fill="none" stroke="#3a2a1a" stroke-width="2"/><circle cx="9" cy="-308" r="8" fill="none" stroke="#3a2a1a" stroke-width="2"/><path d="M-1 -308 h2" stroke="#3a2a1a" stroke-width="2"/>
    <path d="M-14 -318 q5 -3 10 0 M4 -318 q5 -3 10 0" stroke="#5a2a10" stroke-width="2.5" fill="none"/>
    <g class="mouth" style="transform-box:fill-box;transform-origin:50% 50%"><path d="M-7 -290 q7 5 14 0 q-7 3 -14 0z" fill="#8a3a2a" stroke="#8a3a2a" stroke-width="2"/></g>
  </g>`;
}
function rivalSvg(x, y, s, hold) {
  return `<g transform="translate(${x} ${y}) scale(${s})">
    <ellipse cx="0" cy="0" rx="62" ry="12" fill="#000" opacity=".3"/>
    <path d="M-30 -10 h28 v10 h-32z M4 -10 h30 l2 10 h-30z" fill="#1a1410"/>
    <path d="M-28 -150 L-28 -12 H-4 L0 -124 L4 -12 H28 L28 -150z" fill="#e4dcc4"/>
    <path d="M-36 -266 Q0 -280 36 -266 L34 -140 H-34z" fill="#ece4cc"/><path d="M-6 -266 L0 -200 L6 -266z" fill="#7a2a20"/><path d="M-14 -266 L0 -236 L14 -266" fill="#fff"/>
    ${hold ? `<path d="M-36 -262 L-20 -196 L40 -214" stroke="#ece4cc" stroke-width="22" stroke-linecap="round" stroke-linejoin="round" fill="none"/><path d="M36 -262 L58 -200 L72 -222" stroke="#ece4cc" stroke-width="22" stroke-linecap="round" stroke-linejoin="round" fill="none"/>
    <circle cx="62" cy="-224" r="34" fill="#5af0d8" opacity=".25"/><g transform="translate(26 -270) scale(1.15)">${ICON.scarab}</g><circle cx="46" cy="-214" r="10" fill="#9a9a90"/><circle cx="74" cy="-224" r="10" fill="#9a9a90"/>` : `<path d="M-36 -262 L-46 -180" stroke="#ece4cc" stroke-width="22" stroke-linecap="round"/><path d="M36 -262 L50 -186" stroke="#ece4cc" stroke-width="22" stroke-linecap="round"/>
    <circle cx="-46" cy="-176" r="10" fill="#9a9a90"/><circle cx="50" cy="-182" r="10" fill="#9a9a90"/>
    <path d="M52 -180 L64 0" stroke="#2a1a10" stroke-width="6"/><circle cx="51" cy="-182" r="9" fill="#c0c0c8"/>`}
    <rect x="-8" y="-286" width="16" height="22" fill="#e8c4a4"/><ellipse cx="0" cy="-308" rx="23" ry="28" fill="#ecc8a8"/>
    <g class="eyes"><ellipse cx="-9" cy="-310" rx="3" ry="3" fill="#2a2a3a"/><ellipse cx="9" cy="-310" rx="3" ry="3" fill="#2a2a3a"/></g>
    <path d="M-15 -319 l11 2 M4 -317 l11 -2" stroke="#5a4a3a" stroke-width="3"/><path d="M-10 -296 q10 -5 20 0" stroke="#4a3a2a" stroke-width="3" fill="none"/>
    <g class="mouth" style="transform-box:fill-box;transform-origin:50% 50%"><path d="M-6 -288 h12" stroke="#7a3a2a" stroke-width="3"/></g>
    <ellipse cx="0" cy="-330" rx="44" ry="8" fill="#f4eedc"/><path d="M-22 -330 Q-22 -356 0 -358 Q22 -356 22 -330z" fill="#f4eedc"/><path d="M-22 -338 h44 v8 h-44z" fill="#1a1a1a"/>
  </g>`;
}
// oślepiony żołnierz Strassa: k=0 trze oczy obiema dłońmi, k=1 maca powietrze wyciągniętą ręką
function blindSoldierSvg(x, y, s, k = 0) {
  const arms = k ? '<path d="M-34 -258 L-30 -290 M34 -258 L86 -236" stroke="#4e5346" stroke-width="20" stroke-linecap="round"/><circle cx="-28" cy="-298" r="9" fill="#d8b498"/><circle cx="92" cy="-234" r="9" fill="#d8b498"/>'
    : '<path d="M-34 -258 L-16 -300 M34 -258 L16 -300" stroke="#4e5346" stroke-width="20" stroke-linecap="round"/><circle cx="-12" cy="-302" r="10" fill="#d8b498"/><circle cx="12" cy="-302" r="10" fill="#d8b498"/>';
  return `<g transform="translate(${x} ${y}) scale(${s}) rotate(${k ? 5 : -4} 0 0)">
    <ellipse cx="0" cy="0" rx="58" ry="11" fill="#000" opacity=".3"/>
    <path d="M-26 -60 V-4 H-4 V-60z M4 -60 V-4 H26 V-60z" fill="#1c1c18"/>
    <path d="M-34 -262 Q0 -274 34 -262 L40 -60 H-40z" fill="#4e5346"/><path d="M-36 -170 h72 v12 h-72z" fill="#2a2a24"/>
    <ellipse cx="0" cy="-298" rx="21" ry="25" fill="#d8b498"/><path d="M-28 -300 Q-28 -336 0 -338 Q28 -336 28 -300 L32 -296 H-32z" fill="#5a5f50"/>
    ${k ? '<path d="M-12 -302 l8 4 M4 -298 l8 -4" stroke="#3a2a1a" stroke-width="3"/>' : ''}<path d="M-6 -280 q6 -4 12 0" stroke="#6a4a3a" stroke-width="3" fill="none"/>
    ${arms}
    <g opacity=".8" class="glowpulse"><path d="M-40 -352 l6 -14 l6 14 l-14 -8 h16z" fill="#fff4b0"/><path d="M34 -360 l5 -11 l5 11 l-11 -6 h12z" fill="#fff4b0"/></g>
  </g>`;
}
function soldierSvg(x, y, s) {
  return `<g transform="translate(${x} ${y}) scale(${s})">
    <ellipse cx="0" cy="0" rx="58" ry="11" fill="#000" opacity=".3"/>
    <path d="M-26 -60 V-4 H-4 V-60z M4 -60 V-4 H26 V-60z" fill="#1c1c18"/>
    <path d="M-34 -262 Q0 -274 34 -262 L40 -60 H-40z" fill="#4e5346"/><path d="M-36 -170 h72 v12 h-72z" fill="#2a2a24"/>
    <path d="M-34 -258 L-44 -170 M34 -258 L44 -170" stroke="#4e5346" stroke-width="20" stroke-linecap="round"/>
    <path d="M30 -270 L50 -110" stroke="#3a2a1a" stroke-width="7"/>
    <ellipse cx="0" cy="-298" rx="21" ry="25" fill="#d8b498"/><path d="M-28 -300 Q-28 -336 0 -338 Q28 -336 28 -300 L32 -296 H-32z" fill="#5a5f50"/>
    <path d="M-8 -282 h16" stroke="#6a4a3a" stroke-width="3"/>
  </g>`;
}

/* ---------- Portrety do okna dialogu (mimika) ---------- */
const PORTRAIT = {
  hero: (e = 'n') => `<rect width="100" height="100" fill="#c9a96a"/><path d="M8 100 Q12 74 50 72 Q88 74 92 100z" fill="#5e5034"/><path d="M38 74 L50 92 L62 74z" fill="#d8c49a"/>
    <ellipse cx="50" cy="50" rx="21" ry="25" fill="#d6a57c"/><path d="M30 54 Q32 76 50 77 Q68 76 70 54 Q62 66 50 65 Q38 66 30 54z" fill="#4a3222"/><path d="M40 63 q10 -5 20 0" stroke="#4a3222" stroke-width="4" fill="none"/>
    <circle cx="41" cy="47" r="7" fill="none" stroke="#a88a4a" stroke-width="2"/><circle cx="59" cy="47" r="7" fill="none" stroke="#a88a4a" stroke-width="2"/><path d="M48 47 h4" stroke="#a88a4a" stroke-width="2"/>
    <circle cx="41" cy="47" r="2.4" fill="#2a1a10"/><circle cx="59" cy="47" r="2.4" fill="#2a1a10"/>
    ${e === 's' ? '<path d="M33 34 q8 -6 14 -1 M53 33 q6 -5 14 1" stroke="#3a2214" stroke-width="3" fill="none"/><ellipse cx="50" cy="69" rx="4" ry="5" fill="#5a2a1a"/>'
      : e === 'w' ? '<path d="M34 39 q7 -4 13 2 M53 41 q6 -6 13 -2" stroke="#3a2214" stroke-width="3" fill="none"/><path d="M44 70 q6 -3 12 0" stroke="#5a2a1a" stroke-width="2.5" fill="none"/>'
      : e === 'h' ? '<path d="M34 38 q7 -4 13 0 M53 38 q6 -4 13 0" stroke="#3a2214" stroke-width="3" fill="none"/><path d="M42 68 q8 6 16 0" stroke="#5a2a1a" stroke-width="2.5" fill="none"/>'
      : '<path d="M34 38 l13 0 M53 38 l13 0" stroke="#3a2214" stroke-width="3"/><path d="M44 69 h12" stroke="#5a2a1a" stroke-width="2.5"/>'}
    <ellipse cx="50" cy="27" rx="40" ry="7" fill="#7a5a38"/><path d="M28 27 Q28 4 50 3 Q72 4 72 27z" fill="#9a7248"/><path d="M28 21 h44 v6 h-44z" fill="#4a3020"/>`,
  lena: (e = 'n') => `<rect width="100" height="100" fill="#a8b48a"/><path d="M10 100 Q14 76 50 74 Q86 76 90 100z" fill="#c9b48a"/>
    <path d="M26 50 Q24 14 50 12 Q76 14 74 50 Q70 26 50 26 Q30 26 26 50z" fill="#8a3a1a"/><circle cx="50" cy="10" r="10" fill="#8a3a1a"/>
    <ellipse cx="50" cy="52" rx="21" ry="25" fill="#e6b896"/><path d="M30 46 Q32 28 50 28 Q68 28 70 46 Q62 34 50 34 Q38 34 30 46z" fill="#8a3a1a"/>
    <circle cx="41" cy="50" r="7.5" fill="none" stroke="#3a2a1a" stroke-width="2"/><circle cx="59" cy="50" r="7.5" fill="none" stroke="#3a2a1a" stroke-width="2"/><path d="M48.5 50 h3" stroke="#3a2a1a" stroke-width="2"/>
    <circle cx="41" cy="50" r="2.3" fill="#2a1a10"/><circle cx="59" cy="50" r="2.3" fill="#2a1a10"/>
    ${e === 'h' ? '<path d="M34 41 q7 -4 13 0 M53 41 q6 -4 13 0" stroke="#5a2a10" stroke-width="2.5" fill="none"/><path d="M42 66 q8 7 16 0" stroke="#8a3a2a" stroke-width="2.5" fill="#fff"/>'
      : e === 'f' ? '<path d="M34 39 l13 4 M53 43 l13 -4" stroke="#5a2a10" stroke-width="2.5"/><path d="M43 68 q7 -3 14 0" stroke="#8a3a2a" stroke-width="2.5" fill="none"/>'
      : '<path d="M34 41 q7 -3 13 0 M53 41 q6 -3 13 0" stroke="#5a2a10" stroke-width="2.5" fill="none"/><path d="M44 67 q6 3 12 0" stroke="#8a3a2a" stroke-width="2.5" fill="none"/>'}`,
  rival: (e = 'n') => `<rect width="100" height="100" fill="#8a8aa0"/><path d="M8 100 Q12 74 50 72 Q88 74 92 100z" fill="#ece4cc"/><path d="M44 74 L50 100 L56 74z" fill="#7a2a20"/>
    <ellipse cx="50" cy="52" rx="20" ry="25" fill="#ecc8a8"/><circle cx="42" cy="50" r="2.4" fill="#2a2a3a"/><circle cx="58" cy="50" r="2.4" fill="#2a2a3a"/>
    <path d="M34 42 l12 2 M54 44 l12 -2" stroke="#5a4a3a" stroke-width="3"/><path d="M40 62 q10 -5 20 0" stroke="#4a3a2a" stroke-width="3" fill="none"/>
    ${e === 'm' ? '<path d="M42 68 q8 4 16 -2" stroke="#7a3a2a" stroke-width="2.5" fill="none"/>' : '<path d="M43 69 h14" stroke="#7a3a2a" stroke-width="2.5"/>'}
    <ellipse cx="50" cy="28" rx="40" ry="7" fill="#f4eedc"/><path d="M30 28 Q30 6 50 5 Q70 6 70 28z" fill="#f4eedc"/><path d="M30 20 h40 v7 h-40z" fill="#1a1a1a"/>`
};

/* ---------- Ikony ekwipunku (64×64) ---------- */
const ICON = {
  map: '<path d="M8 14 l16 -5 16 5 16 -5 v40 l-16 5 -16 -5 -16 5z" fill="#e8d4a2" stroke="#6a4a24" stroke-width="2"/><path d="M24 9v40M40 14v40" stroke="#b89a64" stroke-width="2"/><path d="M14 40 q8 -10 14 -4 t14 -10 l6 -6" stroke="#b03020" stroke-width="2.5" stroke-dasharray="4 3" fill="none"/><path d="M45 17 l6 6 M51 17 l-6 6" stroke="#b03020" stroke-width="3"/>',
  notebook: '<rect x="12" y="8" width="38" height="48" rx="4" fill="#6a3e1e" stroke="#3a200c" stroke-width="2"/><rect x="16" y="12" width="32" height="40" rx="2" fill="#7a4a24"/><path d="M12 30 h40" stroke="#3a200c" stroke-width="5"/><rect x="46" y="27" width="8" height="8" rx="2" fill="#c9a24a"/><path d="M20 18 h20 M20 23 h14" stroke="#a87a48" stroke-width="2"/>',
  key: '<circle cx="18" cy="32" r="10" fill="none" stroke="#c9a24a" stroke-width="6"/><path d="M28 32 h28 M46 32 v8 M53 32 v10" stroke="#c9a24a" stroke-width="6" stroke-linecap="round"/><circle cx="18" cy="32" r="10" fill="none" stroke="#8a6a20" stroke-width="1.5"/>',
  lamp: '<path d="M22 12 h20 M32 6 v6" stroke="#8a6a20" stroke-width="3"/><path d="M20 14 h24 l-3 8 h-18z" fill="#c9a24a"/><path d="M22 22 h20 v22 h-20z" fill="#ffe6a8" opacity=".85" stroke="#8a6a20" stroke-width="2"/><path class="flame" d="M32 40 q-5 -8 0 -15 q5 7 0 15z" fill="#ff9a2a"/><path d="M18 44 h28 l-4 12 h-20z" fill="#b8902e"/><path d="M14 22 q-6 12 6 22 M50 22 q6 12 -6 22" stroke="#8a6a20" stroke-width="2.5" fill="none"/>',
  rope: '<ellipse cx="28" cy="38" rx="18" ry="12" fill="none" stroke="#b8945a" stroke-width="6"/><ellipse cx="28" cy="36" rx="12" ry="7" fill="none" stroke="#9a7a44" stroke-width="5"/><path d="M44 32 L52 14" stroke="#b8945a" stroke-width="4"/><path d="M52 14 q-8 -4 -10 4 M52 14 q8 -4 10 4 M52 14 v-6" stroke="#5a5a60" stroke-width="4" fill="none" stroke-linecap="round"/>',
  trowel: '<path d="M14 50 L30 34" stroke="#7a4a24" stroke-width="7" stroke-linecap="round"/><path d="M30 34 l4 -4" stroke="#6a6a70" stroke-width="3"/><path d="M33 31 L44 8 L58 22 L36 34z" fill="#a8a8b0" stroke="#5a5a60" stroke-width="2"/>',
  note: '<path d="M14 8 h30 l8 8 v40 h-38z" fill="#efe0b8" stroke="#8a6a40" stroke-width="2"/><path d="M44 8 v8 h8" fill="#d8c08c" stroke="#8a6a40" stroke-width="2"/><path d="M20 22 h24 M20 29 h26 M20 36 h18 M20 43 h22" stroke="#5a4020" stroke-width="2"/><circle cx="42" cy="50" r="5" fill="#a02a1a"/>',
  shard: '<path d="M10 22 L30 10 L52 18 L46 46 L22 54 L14 40z" fill="#b8643a" stroke="#6a3418" stroke-width="2"/><path d="M14 40 L22 54" stroke="#8a4424" stroke-width="3"/><circle cx="26" cy="28" r="2.5" fill="#1a1010"/><circle cx="32" cy="30" r="2.5" fill="#1a1010"/><circle cx="38" cy="32" r="2.5" fill="#1a1010"/><circle cx="24" cy="40" r="1.8" fill="#1a1010"/><circle cx="42" cy="22" r="1.8" fill="#1a1010"/>',
  medal: '<path d="M32 4 v10" stroke="#8a6a20" stroke-width="2"/><circle cx="32" cy="36" r="20" fill="#d4a83a" stroke="#8a6420" stroke-width="3"/><circle cx="32" cy="36" r="8" fill="#ffd76a"/><path d="M32 20v6M32 46v6M16 36h6M42 36h6M21 25l4 4M39 43l4 4M21 47l4-4M39 29l4-4" stroke="#8a6420" stroke-width="3" stroke-linecap="round"/>',
  scroll: '<rect x="14" y="12" width="36" height="40" fill="#e8d6a0"/><rect x="10" y="8" width="44" height="8" rx="4" fill="#c9a86a" stroke="#7a5a30" stroke-width="2"/><rect x="10" y="48" width="44" height="8" rx="4" fill="#c9a86a" stroke="#7a5a30" stroke-width="2"/><path d="M20 22 h22 M20 28 h18 M20 34 h22 M20 40 h14" stroke="#6a4a24" stroke-width="2"/>',
  crystal: '<path d="M8 26 L32 18 L56 26 V50 L32 58 L8 50z" fill="#3a2418" stroke="#d4a83a" stroke-width="2.5"/><path d="M8 26 L32 34 L56 26 M32 34 V58" stroke="#d4a83a" stroke-width="2" fill="none"/><path d="M8 26 L32 18 L56 26 L32 34z" fill="#5a3624"/><path d="M8 26 L32 18 L56 26 L32 34z" fill="none" stroke="#ffe08a" stroke-width="1.5"/><path d="M24 26 q8 -6 16 0 q-8 6 -16 0z" fill="none" stroke="#5fd0c8" stroke-width="1.6"/><circle cx="32" cy="26" r="2" fill="#5fd0c8"/><path d="M14 34 v12 M50 34 v12 M20 38 h6 M38 44 h6" stroke="#8a6a20" stroke-width="1.5"/>'
};
const iconSvg = k => `<svg viewBox="0 0 64 64">${ICON[k]}</svg>`;

/* ---------- Sceny ---------- */
const SCENES = {
  /* 1. Obóz archeologiczny – plansza demonstracyjna (cz. V) */
  camp(F, dawn) {
    const sky = dawn ? ['#3c4a78', '#c98aa0', '#f4c290'] : ['#e9a35a', '#f6d39a', '#f3c789'];
    const sunX = dawn ? 1700 : 280, sunY = dawn ? 330 : 250;
    const bg = `
    <defs><linearGradient id="cSky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${sky[0]}"/><stop offset=".55" stop-color="${sky[1]}"/><stop offset="1" stop-color="${sky[2]}"/></linearGradient>
      <linearGradient id="cCliff" x1="0" y1="0" x2="1" y2=".4"><stop offset="0" stop-color="${dawn ? '#c98a6a' : '#e6ad6a'}"/><stop offset=".5" stop-color="${dawn ? '#9a5a4a' : '#bd773c'}"/><stop offset="1" stop-color="${dawn ? '#5a3040' : '#7a4222'}"/></linearGradient>
      <linearGradient id="cSand" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${dawn ? '#d2a07a' : '#ebc283'}"/><stop offset="1" stop-color="${dawn ? '#a86a50' : '#cf9150'}"/></linearGradient>
      <clipPath id="cClip"><path d="M760 720 L830 480 L950 440 L1040 300 L1170 240 L1310 150 L1500 120 L1700 160 L1920 110 V800 H760Z"/></clipPath><linearGradient id="cTent" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#f1e6cc"/><stop offset=".6" stop-color="#d8c8a4"/><stop offset="1" stop-color="#a89470"/></linearGradient></defs>
    <rect width="${W}" height="${H}" fill="url(#cSky)"/>
    ${glow(sunX, sunY, 520, 'gSun', dawn ? .7 : 1)}<circle cx="${sunX}" cy="${sunY}" r="${dawn ? 60 : 70}" fill="#fff2d0"/>
    ${dawn ? Array.from({ length: 40 }, () => `<circle cx="${(rnd() * 1400) | 0}" cy="${(rnd() * 260) | 0}" r="${(1 + rnd() * 2).toFixed(1)}" fill="#fff" opacity="${(.3 + rnd() * .5).toFixed(2)}"/>`).join('') : ''}
    <path d="M0 640 L110 575 L250 590 L330 530 L520 545 L610 590 L780 600 V720 H0Z" fill="${dawn ? '#8a6a8a' : '#cf9e7c'}" opacity=".55"/>
    <path d="M0 690 L180 640 L360 660 L520 630 L700 668 L800 680 V740 H0Z" fill="${dawn ? '#7a5468' : '#c48a60'}" opacity=".7"/>
    <path d="M760 720 L830 480 L950 440 L1040 300 L1170 240 L1310 150 L1500 120 L1700 160 L1920 110 V800 H760Z" fill="url(#cCliff)"/>
    <path d="M1040 300 L1170 240 L1240 420 L1100 520z M1500 120 L1700 160 L1650 330 L1520 300z M830 480 L950 440 L980 620 L860 680z" fill="#fff" opacity=".12"/>
    <path d="M1240 420 L1310 150 L1380 300 L1300 520z M1700 160 L1920 110 V420 L1780 360z" fill="#000" opacity=".12"/>
    <g clip-path="url(#cClip)">${strata(760, 1920, 160, 15, 42, dawn ? '#4a2430' : '#7a4222', .35)}
    ${dabs(760, 120, 1160, 680, 120, dawn ? ['#3a2030', '#e0a080'] : ['#6a3a1a', '#f4c890'], 26, .18)}</g>
    <!-- portal grobowca -->
    <path d="M1286 790 L1300 336 L1664 336 L1680 790Z" fill="#6a3a1e"/>
    <path d="M1296 330 H1668 V386 H1296Z" fill="${dawn ? '#b07a5a' : '#d39a58'}"/><path d="M1296 386 H1668" stroke="#5a2e14" stroke-width="4"/>
    ${Array.from({ length: 12 }, (_, i) => glyphAt(['eye', 'ankh', 'scarab', 'disc', 'akhet'][i % 5], 1312 + i * 29, 344, 1.05, '#6a3a1a', 2.2)).join('')}
    <path d="M1318 392 H1386 V790 H1318Z M1578 392 H1646 V790 H1578Z" fill="${dawn ? '#a8705a' : '#c98a4c'}"/><path d="M1312 392 H1392 V412 H1312Z M1572 392 H1652 V412 H1572Z" fill="#e0a868" opacity=".8"/>
    <path d="M1386 392 V790 M1578 392 V790" stroke="#5a2e14" stroke-width="5"/>
    ${F.gateOpen ? `<path d="M1396 410 H1568 V790 H1396Z" fill="#120904"/>${glow(1482, 640, 140, 'gWarm', .25)}<path d="M1396 410 H1568 V430 H1396Z" fill="#000" opacity=".5"/>`
      : `<path d="M1396 410 H1568 V790 H1396Z" fill="${dawn ? '#8a5a4a' : '#a86a3a'}"/><circle cx="1482" cy="560" r="54" fill="none" stroke="#6a3a1a" stroke-width="7"/>${glyphAt('disc', 1446, 524, 3, '#6a3a1a', 1.6)}<path d="M1420 470 l30 40 -10 40 M1540 690 l-20 30" stroke="#5a2e14" stroke-width="3" fill="none"/>`}
    ${F.panelDug ? `<rect x="1590" y="470" width="44" height="190" rx="6" fill="#5a3216"/>${[0, 1, 2].map(i => `<circle cx="1612" cy="${508 + i * 58}" r="18" fill="#2a160a" stroke="#d4a83a" stroke-width="3"/>${F.gateOpen ? glyphAt(['scarab', 'disc', 'akhet'][i], 1600, 496 + i * 58, 1, '#e8c56a') : ''}`).join('')}` : ''}
    <!-- piaskowa wydma przed wejściem -->
    <path d="${F.gateOpen ? 'M1240 820 Q1290 760 1360 790 L1380 830Z M1600 830 Q1690 760 1760 820Z' : 'M1230 830 Q1330 650 1470 700 Q1600 620 1700 690 Q1740 740 1760 830Z'}" fill="url(#cSand)"/>
    ${F.panelDug || F.gateOpen ? '' : '<path d="M1580 640 Q1640 560 1660 680 Q1640 700 1580 690z" fill="url(#cSand)"/>'}
    <!-- ziemia -->
    <path d="M0 720 Q380 700 780 712 Q1200 790 1920 800 V1080 H0Z" fill="url(#cSand)"/>
    ${dabs(0, 760, 1920, 300, 160, dawn ? ['#8a5040', '#f0c0a0'] : ['#b27434', '#fff0c8'], 30, .16)}
    <path d="M0 800 Q500 770 1000 830" stroke="#fff" stroke-width="3" opacity=".15" fill="none"/>
    <!-- wykop -->
    <path d="M1460 880 Q1620 840 1820 870 Q1840 930 1640 950 Q1470 940 1460 880z" fill="#7a4a24"/><path d="M1480 892 Q1630 860 1800 880 Q1810 916 1640 930 Q1490 925 1480 892z" fill="#4a2a14"/>
    ${[1470, 1560, 1650, 1740, 1820].map(x => `<path d="M${x} ${870 - (x - 1460) * .02} v-40" stroke="#6a4a2a" stroke-width="5"/>`).join('')}<path d="M1470 834 L1820 828 M1470 846 L1820 842" stroke="#efe0c0" stroke-width="1.5" opacity=".8"/>
    <path d="M1380 760 L1450 900" stroke="#6a4424" stroke-width="7"/><path d="M1360 760 q30 -20 60 6" stroke="#7a7a80" stroke-width="10" fill="none"/>
    <ellipse cx="1330" cy="905" rx="46" ry="14" fill="#8a6a40"/><ellipse cx="1330" cy="900" rx="40" ry="10" fill="none" stroke="#5a3a1a" stroke-width="4"/>
    <!-- tabliczka -->
    ${F.tabletDug ? '<path d="M1700 900 L1810 880 L1830 950 L1716 968z" fill="#b8a184" stroke="#6a5038" stroke-width="3"/>' + glyphAt('scarab', 1740, 902, 1.6, '#5a4030') + '<path d="M1772 918 l24 -4 M1774 930 l26 -4" stroke="#5a4030" stroke-width="3"/>'
      : `<!-- róg tabliczki wystający z piasku: jaśniejszy kamień, cień, fragment rytu i błysk -->
        <ellipse cx="1768" cy="930" rx="80" ry="14" fill="#000" opacity=".18"/>
        <path d="M1716 918 L1748 862 L1806 872 L1798 924z" fill="#d8c4a0" stroke="#5a4028" stroke-width="4" stroke-linejoin="round"/>
        <path d="M1748 862 L1806 872 L1800 884 L1744 874z" fill="#efe0c0"/>
        <path d="M1760 884 q8 -6 16 0 q-8 7 -16 0z M1768 892 v12 M1784 888 l10 2" stroke="#6a4a2a" stroke-width="3" fill="none" stroke-linecap="round"/>
        <path d="M1690 928 Q1760 896 1840 922 Q1780 948 1690 928z" fill="url(#cSand)"/><path d="M1704 924 Q1760 906 1826 922" stroke="#f0d8a8" stroke-width="3" fill="none" opacity=".7"/>
        <g class="glowpulse"><path d="M1804 866 l4 -12 l4 12 l12 4 l-12 4 l-4 12 l-4 -12 l-12 -4z" fill="#fff6d8"/></g>`}
    <!-- ślady butów -->
    ${Array.from({ length: 9 }, (_, i) => { const x = 1000 + i * 48, y = 1020 - i * 18 + (i % 2) * 14; return `<ellipse cx="${x}" cy="${y}" rx="13" ry="6" fill="#8a5426" opacity=".35" transform="rotate(-20 ${x} ${y})"/><g opacity=".5">${[0, 1, 2].map(k => `<circle cx="${x - 8 + k * 8}" cy="${y}" r="1.4" fill="#4a2a10"/>`).join('')}</g>`; }).join('')}
    ${dawn ? `<g class="trucksGo" style="animation-delay:${-Math.min(60, (Date.now() - (F.trucksT || 0)) / 1000).toFixed(2)}s">${glow(760, 706, 150, 'gDust', .9)}${glow(860, 712, 120, 'gDust', .8)}${[[640, 711, 1], [735, 714, .85]].map(([x, y, s]) => `<g transform="translate(${x} ${y}) scale(${s})"><g class="truckBob"><path d="M22 0 h56 v-26 h-56z M0 -18 h22 v18 h-22z" fill="#3a3430"/><path d="M24 -26 h52 v-6 h-52z" fill="#6a6a4a"/><path d="M3 -15 h14 v7 h-14z" fill="#8a9aa0"/><circle cx="12" cy="2" r="7" fill="#111"/><circle cx="64" cy="2" r="7" fill="#111"/></g></g>`).join('')}</g>`
      : '<path d="M560 760 L640 620 L760 760z" fill="#c9b894" opacity=".85"/><path d="M640 620 L760 760 H700z" fill="#8a7a5a" opacity=".6"/>'}
    <!-- namiot główny -->
    <path d="M70 880 L280 520 L560 880z" fill="url(#cTent)"/><path d="M280 520 L560 880 H460z" fill="#8a7a5a" opacity=".55"/>
    <path d="M200 880 L280 650 L372 880z" fill="#3a2a1a"/><path d="M200 880 L280 650 L250 880z" fill="#e8dcc0"/>
    <path d="M280 520 V490" stroke="#5a3a1c" stroke-width="6"/><path d="M282 492 l40 12 -40 10z" fill="${dawn ? '#6a2a3a' : '#a03a24'}"/>
    <path d="M90 860 L20 930 M540 860 L620 920 M280 520 L-20 900" stroke="#6a5a3a" stroke-width="2.5"/>
    <path d="M100 760 Q280 740 460 770" stroke="#b8a884" stroke-width="3" fill="none" opacity=".6"/>
    <!-- stół polowy -->
    <path d="M560 790 L800 790 L830 820 L590 820z" fill="#8a5e34"/><path d="M590 820 h240 v10 h-240z" fill="#5a3a1c"/>
    <path d="M600 830 l-6 90 M820 830 l6 90 M640 820 l10 70 M780 820 l-10 70" stroke="#4a2e16" stroke-width="7"/>
    <path d="M600 788 L700 780 L720 806 L612 814z" fill="#e8d4a2" stroke="#8a6a40" stroke-width="1.5"/><path d="M620 796 q30 -10 50 4 t40 -2" stroke="#b03020" stroke-width="2" stroke-dasharray="5 3" fill="none"/>
    ${F.noteT ? '' : '<path d="M730 796 L770 790 L776 808 L734 812z" fill="#f3e6c4" stroke="#8a6a40" stroke-width="1.5"/>'}
    <path d="M790 778 h14 v18 h-14z" fill="#e8e0d0"/><path d="M804 782 q8 4 0 10" stroke="#e8e0d0" stroke-width="3" fill="none"/>
    ${F.lampT ? '' : `${glow(658, 740, 160, 'gWarm', .7, 'glowpulse')}<g transform="translate(658 784)"><path d="M-16 0 h32 l-4 -12 h-24z" fill="#b8902e"/><path d="M-12 -12 h24 v-30 h-24z" fill="#ffe6a8" opacity=".9" stroke="#8a6a20" stroke-width="2"/>${flame(0, -16, .45)}<path d="M-14 -44 h28 l-4 -8 h-20z" fill="#c9a24a"/><path d="M0 -52 v-8" stroke="#8a6a20" stroke-width="2"/></g>`}
    <!-- skrzynie -->
    <path d="M840 700 h130 v90 h-130z" fill="#7a5030"/>${F.part0 && F.musSeen >= 1 ? '<g transform="translate(852 676) rotate(-4)"><path d="M0 0 h96 l4 24 h-96z" fill="#e8e2d0" stroke="#6a6050" stroke-width="2"/><path d="M8 6 h60 M8 12 h80 M8 17 h70" stroke="#3a3a3a" stroke-width="2.5"/><rect x="72" y="4" width="20" height="10" fill="#7a7a7a"/></g>' : ''}<path d="M840 700 h130 v12 h-130z" fill="#9a6a3a"/><path d="M840 740 h130" stroke="#4a2e16" stroke-width="3"/>
    ${F.crateOpen ? '<path d="M860 790 h170 v80 h-170z" fill="#8a5a32"/><path d="M860 790 L880 730 h170 l-20 60z" fill="#a8743e"/><path d="M880 806 h130 v20 h-130z" fill="#3a2414"/>' + (F.trowelT ? '' : '<path d="M900 812 l40 -14" stroke="#7a4a24" stroke-width="6"/><path d="M940 798 l20 -10 4 12z" fill="#a8a8b0"/>') + (F.ropeT ? '' : '<ellipse cx="985" cy="812" rx="20" ry="9" fill="none" stroke="#b8945a" stroke-width="6"/>')
      : '<path d="M860 790 h170 v80 h-170z" fill="#8a5a32"/><path d="M860 790 h170 v14 h-170z" fill="#a8743e"/><path d="M860 830 h170" stroke="#4a2e16" stroke-width="3"/><rect x="934" y="808" width="22" height="26" rx="3" fill="#c9a24a" stroke="#6a4a10" stroke-width="2"/><path d="M938 808 v-8 q7 -10 14 0 v8" stroke="#8a8a90" stroke-width="3" fill="none"/>'}
    ${dawn ? '<path d="M1380 800 L1400 560 L1440 600 L1470 520 L1520 590 L1560 540 L1580 800Z" fill="#7a5048"/><path d="M1390 800 l30 -90 40 30 40 -70 40 60 30 -40 10 110z" fill="#5a3a38"/>' + dabs(1380, 640, 210, 160, 18, ['#3a2428', '#a87a68'], 22, .8) : ''}
    <rect width="${W}" height="${H}" fill="url(#pNoise)" opacity=".22" style="mix-blend-mode:multiply"/>
    ${dawn ? `<g transform="translate(-50 985) scale(1.75)">
      <ellipse cx="190" cy="6" rx="200" ry="16" fill="#000" opacity=".25"/>
      <circle cx="-4" cy="-78" r="34" fill="#1e1a16"/><circle cx="-4" cy="-78" r="16" fill="#6a5a44"/>
      <path d="M10 -40 V-112 H110 L130 -128 H150 L160 -112 H250 L262 -168 L272 -168 L266 -112 H360 Q378 -110 380 -86 V-40Z" fill="#56683a"/>
      <path d="M10 -112 H360 V-104 H10Z" fill="#6e8248"/><path d="M262 -168 L272 -168 L268 -120 L258 -120Z" fill="#9ac0d0" opacity=".8"/>
      <path d="M40 -112 Q70 -150 120 -116 M140 -112 Q170 -150 220 -116" fill="#6a3a1a" stroke="#4a2810" stroke-width="4"/>
      <path d="M270 -100 H366 M300 -96 V-50 M330 -96 V-50" stroke="#3e4a28" stroke-width="5"/>
      <circle cx="384" cy="-92" r="12" fill="#ffe9a0" stroke="#3a3020" stroke-width="4"/>
      <path d="M20 -40 Q70 -110 130 -40Z M240 -40 Q300 -110 360 -40Z" fill="#1e1a16"/>
      <circle cx="75" cy="-30" r="38" fill="#1a1612"/><circle cx="75" cy="-30" r="17" fill="#8a7a5a"/>
      <circle cx="300" cy="-30" r="38" fill="#1a1612"/><circle cx="300" cy="-30" r="17" fill="#8a7a5a"/>
      ${F.endB ? `<g class="glowpulse"><path d="M190 -250 v60 M160 -220 l30 32 30 -32" stroke="#ffe08a" stroke-width="12" fill="none" stroke-linecap="round" stroke-linejoin="round"/></g>` : ''}
    </g>` : ''}
    <path d="M0 0 L${sunX + 300} 0 L${W} ${H} L${W - 600} ${H}Z" fill="url(#gShaft)" opacity="${dawn ? .25 : .35}"/>`;
    const fg = `<path d="M0 1080 V1010 Q220 975 430 1030 L500 1080Z" fill="${dawn ? '#5a3434' : '#8a5426'}"/><path d="M1760 1080 Q1800 1010 1920 1000 V1080Z" fill="${dawn ? '#4a2c30' : '#7a4a24'}"/>
      <ellipse cx="1500" cy="1060" rx="90" ry="34" fill="${dawn ? '#5a3a3a' : '#8a5a32'}"/><ellipse cx="1480" cy="1046" rx="50" ry="16" fill="#fff" opacity=".1"/>
      ${[[120, 1000], [340, 1012], [1700, 1010]].map(([x, y]) => `<path d="M${x} ${y} q-6 -40 -18 -60 M${x} ${y} q4 -46 14 -66 M${x} ${y} q10 -30 30 -44" stroke="${dawn ? '#6a5040' : '#9a7a3a'}" stroke-width="3" fill="none"/>`).join('')}`;
    return { bg, fg };
  },

  /* 5. Przedsionek grobowca */
  ante(F) {
    const lit = F.brazier;
    const bg = `<defs><linearGradient id="aWall" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#5a4a3e"/><stop offset="1" stop-color="#3a3028"/></linearGradient>
      <linearGradient id="aFloor" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#4a3c30"/><stop offset="1" stop-color="#6a5644"/></linearGradient></defs>
    <rect width="${W}" height="${H}" fill="url(#aWall)"/>
    ${Array.from({ length: 14 }, (_, r) => `<path d="M0 ${r * 56} H${W}" stroke="#2a221c" stroke-width="3" opacity=".6"/>` + Array.from({ length: 13 }, (_, c) => `<path d="M${c * 160 + (r % 2) * 80} ${r * 56} v56" stroke="#2a221c" stroke-width="3" opacity=".5"/>`).join('')).join('')}
    ${dabs(0, 0, W, 780, 140, ['#7a6a5a', '#2a201a'], 40, .2)}
    <path d="M0 780 H${W} V${H} H0Z" fill="url(#aFloor)"/>${[860, 960, 1080].map(y => `<path d="M0 ${y} H${W}" stroke="#2a2018" stroke-width="3" opacity=".6"/>`).join('')}${[-600, -200, 200, 600, 1000, 1400, 1800, 2200].map(x => `<path d="M${960 + (x - 960) * .45} 780 L${x} ${H}" stroke="#2a2018" stroke-width="3" opacity=".5"/>`).join('')}
    <!-- wejście z dziennym światłem -->
    <path d="M0 260 H170 V790 H0Z" fill="#f4d8a0"/><path d="M0 260 H170 V790 H0Z" fill="url(#gSun)" opacity=".9"/><path d="M170 260 V790" stroke="#2a2018" stroke-width="10"/>
    <path d="M0 260 L170 260 L700 1080 L0 1080Z" fill="url(#gShaft)" opacity=".45"/>
    <!-- kolumny -->
    ${[300, 1660].map(x => `<path d="M${x - 70} 120 h140 v40 h-140z M${x - 56} 160 h112 v620 h-112z M${x - 74} 780 h148 v28 h-148z" fill="#6a5a48"/><path d="M${x + 20} 160 h36 v620 h-36z" fill="#000" opacity=".25"/>${[0, 1, 2, 3].map(i => `<path d="M${x - 40} ${230 + i * 150} h80" stroke="#3a2e24" stroke-width="3"/>`).join('')}`).join('')}
    <!-- płaskorzeźby -->
    <path d="M400 300 H700 V610 H400Z" fill="#6a5a48" stroke="#2a201a" stroke-width="5"/>
    <g opacity="${lit ? 1 : .35}">${[0, 1, 2].map(i => `<g transform="translate(${450 + i * 90} 420)"><circle cx="0" cy="-50" r="14" fill="#3a2e24"/><path d="M-14 -36 L-18 40 H18 L14 -36z" fill="#3a2e24"/><path d="M14 -20 L40 -40" stroke="#3a2e24" stroke-width="8"/></g>`).join('')}
      ${[[440, 340], [470, 330], [500, 340], [610, 330], [640, 346], [670, 336]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="5" fill="#e8c56a"/>`).join('')}<path d="M440 340 L470 330 L500 340" stroke="#e8c56a" stroke-width="2"/>
      <path d="M420 560 h260 M420 586 h200" stroke="#2a201a" stroke-width="4" stroke-dasharray="14 8"/></g>
    <!-- wrota -->
    <path d="M740 230 H1180 V800 H740Z" fill="#3a2e24"/><path d="M760 250 H1160 V800 H760Z" fill="#20180f"/>
    ${F.doorOpen ? `<path d="M780 270 H1140 V800 H780Z" fill="#0c1428"/>${glow(960, 520, 260, 'gCool', .6)}${Array.from({ length: 26 }, () => `<circle cx="${(800 + rnd() * 320) | 0}" cy="${(290 + rnd() * 200) | 0}" r="${(1 + rnd() * 2).toFixed(1)}" fill="#e8f0ff"/>`).join('')}`
      : `<path d="M780 270 H958 V800 H780Z M962 270 H1140 V800 H962Z" fill="#7a6248"/><path d="M780 270 H958 V800 H780Z" fill="#fff" opacity=".05"/>
         ${[0, 1].map(s => `<path d="M${800 + s * 182} 300 h140 v460 h-140z" fill="none" stroke="#4a3a2a" stroke-width="6"/>`).join('')}
         <circle cx="960" cy="520" r="62" fill="#4a3a2a"/><circle cx="960" cy="520" r="46" fill="${F.medPlaced ? 'url(#gGold)' : '#1a120c'}"/>${F.medPlaced ? '<circle cx="960" cy="520" r="16" fill="#ffd76a"/>' : ''}
         ${Array.from({ length: 12 }, (_, i) => { const a = i * Math.PI / 6; return `<path d="M${960 + Math.cos(a) * 66} ${520 + Math.sin(a) * 66} L${960 + Math.cos(a) * 90} ${520 + Math.sin(a) * 90}" stroke="#4a3a2a" stroke-width="8"/>`; }).join('')}`}
    <!-- nisze -->
    ${[1260, 1400, 1540].map((x, i) => `<path d="M${x} 520 V380 Q${x + 50} 330 ${x + 100} 380 V520Z" fill="#1e1712"/><path d="M${x + 22} 520 q-4 -40 28 -52 q32 12 28 52z" fill="#8a5a3a" opacity=".8"/>`).join('')}
    ${lit && !F.medT ? `${glow(1450, 470, 60, 'gWarm', .9, 'glowpulse')}<circle cx="1450" cy="476" r="13" fill="url(#gGold)"/>` : ''}
    <!-- skorupy -->
    ${F.shardT ? '' : '<path d="M1360 930 l30 -14 26 8 -10 20 -34 4z" fill="#a85a34"/>'}<path d="M1430 950 l24 -6 10 14 -22 6z M1300 960 l18 -10 16 10 -18 8z" fill="#8a4a2a"/>
    <!-- palenisko -->
    <path d="M520 940 L560 860 M640 940 L600 860 M580 940 V870" stroke="#4a3a2a" stroke-width="9"/><path d="M500 850 Q580 900 660 850 L650 830 H510z" fill="#8a6a3a"/><path d="M510 830 H650" stroke="#c9a24a" stroke-width="5"/>
    ${lit ? `${glow(580, 800, 420, 'gWarm', 1, 'glowpulse')}${flame(560, 840, 1.2)}${flame(600, 838, 1.4)}${flame(580, 842, 1.7)}` : '<path d="M530 832 q50 -18 100 0" fill="#3a3430"/>'}
    <rect width="${W}" height="${H}" fill="url(#pNoise)" opacity=".25" style="mix-blend-mode:multiply"/>`;
    const fg = `<path d="M0 1080 V1020 L160 1000 L220 1080Z M1920 1080 V990 L1760 1010 L1700 1080Z" fill="#241c16"/>`;
    return { bg, fg };
  },

  /* 6. Sala mapy gwiazd */
  stars(F) {
    const R = F.rings || [0, 0, 0];
    const bg = `<defs><linearGradient id="sDome" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#0a1430"/><stop offset="1" stop-color="#1e3a64"/></linearGradient>
      <linearGradient id="sWall" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#6a5440"/><stop offset="1" stop-color="#3e3024"/></linearGradient></defs>
    <rect width="${W}" height="${H}" fill="url(#sWall)"/>
    <path d="M0 470 Q960 -160 1920 470 V0 H0Z" fill="url(#sDome)"/><path d="M0 470 Q960 -160 1920 470" stroke="#c9a24a" stroke-width="14" fill="none"/><path d="M0 500 Q960 -120 1920 500" stroke="#2a8a88" stroke-width="8" fill="none" opacity=".8"/>
    ${Array.from({ length: 140 }, () => { const x = rnd() * W, y = rnd() * 380; return y < 470 - 630 * (1 - ((x - 960) / 960) ** 2) ? '' : `<circle cx="${x | 0}" cy="${y | 0}" r="${(1 + rnd() * 2.4).toFixed(1)}" fill="#f4ecd0" opacity="${(.5 + rnd() * .5).toFixed(2)}"/>`; }).join('')}
    <g stroke="#e8c56a" stroke-width="2" opacity=".7" fill="#ffe8a0"><path d="M560 230 L610 200 L660 230 L630 280" fill="none"/><circle cx="560" cy="230" r="5"/><circle cx="610" cy="200" r="5"/><circle cx="660" cy="230" r="5"/><circle cx="630" cy="280" r="5"/>
      <path d="M1200 150 L1240 170 L1280 160 L1320 190 L1300 230 L1250 220" fill="none"/><circle cx="1200" cy="150" r="5"/><circle cx="1240" cy="170" r="5"/><circle cx="1280" cy="160" r="5"/><circle cx="1320" cy="190" r="5"/></g>
    ${glow(960, 80, 300, 'gCool', .8)}<path d="M900 0 H1020 L1180 1080 H740Z" fill="url(#gShaftCool)" opacity=".5"/>
    <path d="M0 790 H${W} V${H} H0Z" fill="#4a3a2c"/>${dabs(0, 790, W, 290, 60, ['#2a2018', '#7a6a50'], 40, .2)}
    ${[0, 1, 2, 3, 4, 5].map(i => `<path d="M${i * 380 - 100} 790 L${i * 380 - 300} ${H}" stroke="#2a2018" stroke-width="3" opacity=".5"/>`).join('')}
    <path d="M0 560 H${W}" stroke="#c9a24a" stroke-width="6"/>${Array.from({ length: 24 }, (_, i) => glyphAt(['ankh', 'eye', 'disc', 'scarab'][i % 4], 20 + i * 80, 574, 1.4, '#2a8a88', 2.2)).join('')}<path d="M0 610 H${W}" stroke="#c9a24a" stroke-width="6"/>
    <!-- drzwi powrotne -->
    <path d="M60 330 H240 V800 H60Z" fill="#0c0806"/><path d="M50 320 H250 V340 H50Z" fill="#7a6248"/>
    <!-- urny -->
    ${[[330, 0], [430, 1]].map(([x, i]) => `<path d="M${x - 40} 800 q-14 -70 10 -110 v-24 h60 v24 q24 40 10 110z" fill="${i ? '#9a5a34' : '#7a4a2c'}" stroke="#3a2010" stroke-width="3"/>${i && !F.urnOpen ? `<path d="M${x - 36} 670 h72 v-14 q-36 -24 -72 0z" fill="#6a3a1c"/>` : ''}<path d="M${x - 44} 740 h88" stroke="#e8c56a" stroke-width="3" opacity=".5"/>`).join('')}
    <!-- inskrypcja -->
    <path d="M1460 360 H1760 V540 H1460Z" fill="#5a4636" stroke="#2a201a" stroke-width="5"/>${[0, 1, 2, 3].map(i => `<path d="M1490 ${396 + i * 36} h${200 + (i % 2) * 40}" stroke="#2a201a" stroke-width="5" stroke-dasharray="16 8"/>`).join('')}
    <!-- mechanizm z pierścieniami -->
    <path d="M900 800 h120 l-14 -150 h-92z" fill="#6a5440"/><path d="M880 800 h160 v22 h-160z" fill="#4a3a2c"/>
    ${F.starsOpen ? glow(960, 470, 260, 'gCool', 1, 'glowpulse') : ''}
    ${[[200, 60, 0], [160, 48, 1], [120, 36, 2]].map(([rx, ry, i]) => `<g transform="rotate(${-20 + i * 25 + R[i] * 60} 960 470)"><ellipse cx="960" cy="470" rx="${rx}" ry="${ry}" fill="none" stroke="#c9a24a" stroke-width="${14 - i * 2}"/><ellipse cx="960" cy="470" rx="${rx}" ry="${ry}" fill="none" stroke="#ffe08a" stroke-width="2" opacity=".6"/><circle cx="${960 + rx}" cy="470" r="${12 - i * 2}" fill="#2a8a88" stroke="#ffe08a" stroke-width="2"/></g>`).join('')}
    <circle cx="960" cy="470" r="34" fill="url(#gGold)"/><path d="M960 504 V650" stroke="#8a6a20" stroke-width="12"/>
    ${F.starsOpen ? '<path d="M780 860 H1140 L1100 980 H820Z" fill="#0a0604"/>' + [0, 1, 2, 3].map(i => `<path d="M${800 + i * 10} ${880 + i * 24} H${1120 - i * 10}" stroke="#5a4a38" stroke-width="10"/>`).join('') + glow(960, 960, 200, 'gWarm', .5) : ''}
    <rect width="${W}" height="${H}" fill="url(#pNoise)" opacity=".22" style="mix-blend-mode:multiply"/>`;
    return { bg, fg: '<path d="M0 1080 V1030 Q300 1010 520 1080Z" fill="#2a2018"/>' };
  },

  /* 12. Komnata grobowca */
  tomb(F) {
    const bg = `<defs><linearGradient id="tWall" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#7a5a2e"/><stop offset="1" stop-color="#4a3418"/></linearGradient></defs>
    <rect width="${W}" height="${H}" fill="url(#tWall)"/>
    <path d="M0 120 H${W}" stroke="#2a8a88" stroke-width="18"/><path d="M0 150 H${W}" stroke="#c9a24a" stroke-width="8"/>
    ${[[420, '#b8643a'], [700, '#2a8a88'], [1000, '#c9a24a']].map(([x, c], i) => `<g opacity=".8" transform="translate(${x} 460)"><circle cx="0" cy="-160" r="22" fill="#3a2414"/><path d="M-22 -138 L-30 40 H30 L22 -138z" fill="${c}"/><path d="M22 -110 L70 -150 M-22 -110 L-60 -70" stroke="#3a2414" stroke-width="12"/><path d="M-30 40 h60 v16 h-60z" fill="#3a2414"/></g>`).join('')}
    ${[[1150, 260], [1250, 300], [1350, 260]].map(([x, y]) => glyphAt('eye', x, y, 2.4, '#2a8a88', 1.8)).join('')}
    ${dabs(0, 160, W, 640, 120, ['#a8823e', '#2a1a0a'], 40, .18)}
    <path d="M0 800 H${W} V${H} H0Z" fill="#5a4220"/>${dabs(0, 800, W, 280, 60, ['#2a1a0a', '#c9a24a'], 40, .15)}
    <!-- schody wejściowe -->
    <path d="M60 300 H300 V820 H60Z" fill="#120a04"/>${F.sealed ? `<!-- zawalone schody: sterta kamiennych bloków --><path d="M60 300 H300 V820 H60Z" fill="#0c0603"/><path d="M160 350 H300 M210 318 H300" stroke="#4a3a2a" stroke-width="13"/><path d="M70 300 L130 300 L110 330 L150 350 L90 380 Z" fill="#0c0603"/><path transform="rotate(-2 67 807)" d="M45 775 L97 778 L94 831 L40 831z" fill="#82684a" stroke="#2a1e14" stroke-width="3" stroke-linejoin="round"/><path transform="rotate(-2 67 807)" d="M50 781 L92 784" stroke="#c0a47c" stroke-width="3" opacity=".55"/><path transform="rotate(5 127 809)" d="M106 785 L156 779 L148 835 L95 831z" fill="#6c5840" stroke="#2a1e14" stroke-width="3" stroke-linejoin="round"/><path transform="rotate(5 127 809)" d="M111 791 L151 785" stroke="#c0a47c" stroke-width="3" opacity=".55"/><path transform="rotate(-3 165 811)" d="M141 788 L189 789 L189 832 L147 841z" fill="#7a6244" stroke="#2a1e14" stroke-width="3" stroke-linejoin="round"/><path transform="rotate(-3 165 811)" d="M146 794 L184 795" stroke="#c0a47c" stroke-width="3" opacity=".55"/><path transform="rotate(-15 236 812)" d="M201 790 L261 785 L263 830 L200 837z" fill="#957a58" stroke="#2a1e14" stroke-width="3" stroke-linejoin="round"/><path transform="rotate(-15 236 812)" d="M206 796 L256 791" stroke="#c0a47c" stroke-width="3" opacity=".55"/><path transform="rotate(-7 288 815)" d="M263 789 L313 797 L309 830 L262 841z" fill="#a08460" stroke="#2a1e14" stroke-width="3" stroke-linejoin="round"/><path transform="rotate(-7 288 815)" d="M268 795 L308 803" stroke="#c0a47c" stroke-width="3" opacity=".55"/><path transform="rotate(-22 334 813)" d="M305 790 L365 787 L363 841 L309 834z" fill="#8a7050" stroke="#2a1e14" stroke-width="3" stroke-linejoin="round"/><path transform="rotate(-22 334 813)" d="M310 796 L360 793" stroke="#c0a47c" stroke-width="3" opacity=".55"/><path transform="rotate(-28 389 806)" d="M362 782 L411 776 L419 837 L359 841z" fill="#82684a" stroke="#2a1e14" stroke-width="3" stroke-linejoin="round"/><path transform="rotate(-28 389 806)" d="M367 788 L406 782" stroke="#c0a47c" stroke-width="3" opacity=".55"/><path transform="rotate(-10 71 762)" d="M50 729 L87 735 L85 788 L53 786z" fill="#957a58" stroke="#2a1e14" stroke-width="3" stroke-linejoin="round"/><path transform="rotate(-10 71 762)" d="M55 735 L82 741" stroke="#c0a47c" stroke-width="3" opacity=".55"/><path transform="rotate(-6 128 767)" d="M101 749 L154 741 L147 793 L111 786z" fill="#a08460" stroke="#2a1e14" stroke-width="3" stroke-linejoin="round"/><path transform="rotate(-6 128 767)" d="M106 755 L149 747" stroke="#c0a47c" stroke-width="3" opacity=".55"/><path transform="rotate(-4 177 763)" d="M146 736 L199 739 L201 789 L156 790z" fill="#8a7050" stroke="#2a1e14" stroke-width="3" stroke-linejoin="round"/><path transform="rotate(-4 177 763)" d="M151 742 L194 745" stroke="#c0a47c" stroke-width="3" opacity=".55"/><path transform="rotate(-21 219 760)" d="M198 735 L242 728 L246 786 L191 787z" fill="#6c5840" stroke="#2a1e14" stroke-width="3" stroke-linejoin="round"/><path transform="rotate(-21 219 760)" d="M203 741 L237 734" stroke="#c0a47c" stroke-width="3" opacity=".55"/><path transform="rotate(-7 249 767)" d="M234 738 L267 743 L269 793 L228 795z" fill="#82684a" stroke="#2a1e14" stroke-width="3" stroke-linejoin="round"/><path transform="rotate(-7 249 767)" d="M239 744 L262 749" stroke="#c0a47c" stroke-width="3" opacity=".55"/><path transform="rotate(-8 309 764)" d="M292 733 L334 738 L335 788 L293 785z" fill="#957a58" stroke="#2a1e14" stroke-width="3" stroke-linejoin="round"/><path transform="rotate(-8 309 764)" d="M297 739 L329 744" stroke="#c0a47c" stroke-width="3" opacity=".55"/><path transform="rotate(13 351 761)" d="M324 737 L371 727 L373 785 L333 795z" fill="#a08460" stroke="#2a1e14" stroke-width="3" stroke-linejoin="round"/><path transform="rotate(13 351 761)" d="M329 743 L366 733" stroke="#c0a47c" stroke-width="3" opacity=".55"/><path transform="rotate(9 87 711)" d="M71 688 L99 688 L110 740 L73 734z" fill="#6c5840" stroke="#2a1e14" stroke-width="3" stroke-linejoin="round"/><path transform="rotate(9 87 711)" d="M76 694 L94 694" stroke="#c0a47c" stroke-width="3" opacity=".55"/><path transform="rotate(19 135 707)" d="M113 679 L155 674 L151 740 L108 738z" fill="#8a7050" stroke="#2a1e14" stroke-width="3" stroke-linejoin="round"/><path transform="rotate(19 135 707)" d="M118 685 L150 680" stroke="#c0a47c" stroke-width="3" opacity=".55"/><path transform="rotate(-7 175 703)" d="M155 667 L192 676 L198 734 L158 733z" fill="#7a6244" stroke="#2a1e14" stroke-width="3" stroke-linejoin="round"/><path transform="rotate(-7 175 703)" d="M160 673 L187 682" stroke="#c0a47c" stroke-width="3" opacity=".55"/><path transform="rotate(17 212 707)" d="M195 678 L234 677 L229 735 L194 739z" fill="#7a6244" stroke="#2a1e14" stroke-width="3" stroke-linejoin="round"/><path transform="rotate(17 212 707)" d="M200 684 L229 683" stroke="#c0a47c" stroke-width="3" opacity=".55"/><path transform="rotate(-19 266 709)" d="M244 687 L292 681 L288 737 L246 739z" fill="#6c5840" stroke="#2a1e14" stroke-width="3" stroke-linejoin="round"/><path transform="rotate(-19 266 709)" d="M249 693 L287 687" stroke="#c0a47c" stroke-width="3" opacity=".55"/><path transform="rotate(-12 297 704)" d="M270 675 L319 670 L321 729 L271 734z" fill="#82684a" stroke="#2a1e14" stroke-width="3" stroke-linejoin="round"/><path transform="rotate(-12 297 704)" d="M275 681 L314 676" stroke="#c0a47c" stroke-width="3" opacity=".55"/><path transform="rotate(-20 103 643)" d="M91 611 L116 616 L123 668 L80 666z" fill="#8a7050" stroke="#2a1e14" stroke-width="3" stroke-linejoin="round"/><path transform="rotate(-20 103 643)" d="M96 617 L111 622" stroke="#c0a47c" stroke-width="3" opacity=".55"/><path transform="rotate(14 144 638)" d="M123 602 L165 604 L170 670 L121 673z" fill="#82684a" stroke="#2a1e14" stroke-width="3" stroke-linejoin="round"/><path transform="rotate(14 144 638)" d="M128 608 L160 610" stroke="#c0a47c" stroke-width="3" opacity=".55"/><path transform="rotate(-23 193 636)" d="M171 601 L210 607 L208 671 L175 670z" fill="#a08460" stroke="#2a1e14" stroke-width="3" stroke-linejoin="round"/><path transform="rotate(-23 193 636)" d="M176 607 L205 613" stroke="#c0a47c" stroke-width="3" opacity=".55"/><path transform="rotate(27 233 642)" d="M212 617 L259 616 L254 675 L215 676z" fill="#8a7050" stroke="#2a1e14" stroke-width="3" stroke-linejoin="round"/><path transform="rotate(27 233 642)" d="M217 623 L254 622" stroke="#c0a47c" stroke-width="3" opacity=".55"/><path transform="rotate(23 282 642)" d="M259 609 L303 614 L307 670 L255 674z" fill="#8a7050" stroke="#2a1e14" stroke-width="3" stroke-linejoin="round"/><path transform="rotate(23 282 642)" d="M264 615 L298 620" stroke="#c0a47c" stroke-width="3" opacity=".55"/><path transform="rotate(-9 120 572)" d="M99 551 L145 545 L142 599 L104 601z" fill="#7a6244" stroke="#2a1e14" stroke-width="3" stroke-linejoin="round"/><path transform="rotate(-9 120 572)" d="M104 557 L140 551" stroke="#c0a47c" stroke-width="3" opacity=".55"/><path transform="rotate(3 173 570)" d="M149 535 L199 544 L196 602 L153 604z" fill="#a08460" stroke="#2a1e14" stroke-width="3" stroke-linejoin="round"/><path transform="rotate(3 173 570)" d="M154 541 L194 550" stroke="#c0a47c" stroke-width="3" opacity=".55"/><path transform="rotate(3 214 573)" d="M190 542 L239 545 L240 594 L195 600z" fill="#957a58" stroke="#2a1e14" stroke-width="3" stroke-linejoin="round"/><path transform="rotate(3 214 573)" d="M195 548 L234 551" stroke="#c0a47c" stroke-width="3" opacity=".55"/><path transform="rotate(-1 269 568)" d="M242 542 L291 542 L296 599 L243 600z" fill="#a08460" stroke="#2a1e14" stroke-width="3" stroke-linejoin="round"/><path transform="rotate(-1 269 568)" d="M247 548 L286 548" stroke="#c0a47c" stroke-width="3" opacity=".55"/><path transform="rotate(24 152 498)" d="M124 461 L178 470 L173 533 L121 526z" fill="#82684a" stroke="#2a1e14" stroke-width="3" stroke-linejoin="round"/><path transform="rotate(24 152 498)" d="M129 467 L173 476" stroke="#c0a47c" stroke-width="3" opacity=".55"/><path transform="rotate(-8 202 502)" d="M178 475 L227 479 L228 533 L180 535z" fill="#82684a" stroke="#2a1e14" stroke-width="3" stroke-linejoin="round"/><path transform="rotate(-8 202 502)" d="M183 481 L222 485" stroke="#c0a47c" stroke-width="3" opacity=".55"/><path transform="rotate(6 254 498)" d="M229 468 L278 467 L281 531 L236 527z" fill="#82684a" stroke="#2a1e14" stroke-width="3" stroke-linejoin="round"/><path transform="rotate(6 254 498)" d="M234 474 L273 473" stroke="#c0a47c" stroke-width="3" opacity=".55"/><path transform="rotate(-10 207 445)" d="M180 416 L242 416 L234 475 L171 465z" fill="#957a58" stroke="#2a1e14" stroke-width="3" stroke-linejoin="round"/><path transform="rotate(-10 207 445)" d="M185 422 L237 422" stroke="#c0a47c" stroke-width="3" opacity=".55"/><path transform="rotate(2 257 444)" d="M224 418 L287 413 L282 472 L234 476z" fill="#a08460" stroke="#2a1e14" stroke-width="3" stroke-linejoin="round"/><path transform="rotate(2 257 444)" d="M229 424 L282 419" stroke="#c0a47c" stroke-width="3" opacity=".55"/><ellipse cx="81" cy="845" rx="12" ry="5" fill="#6a5438" stroke="#2a1e14" stroke-width="1.5"/><ellipse cx="332" cy="836" rx="6" ry="3" fill="#6a5438" stroke="#2a1e14" stroke-width="1.5"/><ellipse cx="46" cy="847" rx="10" ry="5" fill="#6a5438" stroke="#2a1e14" stroke-width="1.5"/><ellipse cx="94" cy="836" rx="7" ry="6" fill="#6a5438" stroke="#2a1e14" stroke-width="1.5"/><ellipse cx="466" cy="858" rx="6" ry="3" fill="#6a5438" stroke="#2a1e14" stroke-width="1.5"/><ellipse cx="449" cy="844" rx="12" ry="4" fill="#6a5438" stroke="#2a1e14" stroke-width="1.5"/><ellipse cx="235" cy="845" rx="9" ry="5" fill="#6a5438" stroke="#2a1e14" stroke-width="1.5"/><ellipse cx="36" cy="851" rx="13" ry="4" fill="#6a5438" stroke="#2a1e14" stroke-width="1.5"/><ellipse cx="230" cy="852" rx="9" ry="4" fill="#6a5438" stroke="#2a1e14" stroke-width="1.5"/><ellipse cx="103" cy="845" rx="5" ry="6" fill="#6a5438" stroke="#2a1e14" stroke-width="1.5"/><ellipse cx="383" cy="851" rx="13" ry="5" fill="#6a5438" stroke="#2a1e14" stroke-width="1.5"/><ellipse cx="208" cy="848" rx="10" ry="6" fill="#6a5438" stroke="#2a1e14" stroke-width="1.5"/><ellipse cx="384" cy="838" rx="13" ry="5" fill="#6a5438" stroke="#2a1e14" stroke-width="1.5"/><ellipse cx="372" cy="854" rx="9" ry="6" fill="#6a5438" stroke="#2a1e14" stroke-width="1.5"/><ellipse cx="417" cy="851" rx="12" ry="5" fill="#6a5438" stroke="#2a1e14" stroke-width="1.5"/><ellipse cx="209" cy="852" rx="6" ry="4" fill="#6a5438" stroke="#2a1e14" stroke-width="1.5"/><ellipse cx="236" cy="830" rx="8" ry="5" fill="#6a5438" stroke="#2a1e14" stroke-width="1.5"/><ellipse cx="305" cy="837" rx="14" ry="5" fill="#6a5438" stroke="#2a1e14" stroke-width="1.5"/><path d="M36 846 Q240 820 470 850" stroke="#c8a878" stroke-width="10" opacity=".18" fill="none"/>` : [0, 1, 2, 3, 4].map(i => `<path d="M${80 + i * 20} ${780 - i * 70} H300" stroke="#5a4a38" stroke-width="14"/>`).join('')}
    <path d="M50 290 H310 V320 H50Z" fill="#c9a24a"/>
    ${F.rivalHere ? '' : ''}
    <!-- malowidło kapłana przy uchwycie -->
    <path d="M1450 300 H1620 V560 H1450Z" fill="#c9a46a" stroke="#6a4a20" stroke-width="5"/><g transform="translate(1520 520)"><circle cx="0" cy="-170" r="16" fill="#3a2414"/><path d="M-16 -154 L-20 -10 H20 L16 -154z" fill="#2a8a88"/><path d="M14 -140 L74 -180" stroke="#3a2414" stroke-width="9"/></g><path d="M1596 326 h12 v20 h-12z" fill="#3a2414"/>
    <!-- uchwyt pochodni -->
    ${torchWall(1700, F.leverPulled ? 300 : 250)}
    ${F.hookThrow ? '<path d="M1650 650 Q1630 420 1700 262" stroke="#c8a870" stroke-width="5" fill="none" stroke-dasharray="10 4"/><path d="M1690 262 q12 -14 22 0 q-4 10 -12 8" stroke="#8a8a8a" stroke-width="5" fill="none"/>' : ''}
    <!-- przejście ukryte -->
    ${F.leverPulled ? `<path d="M1760 300 H1920 V820 H1760Z" fill="#0c0804"/>${glow(1880, 560, 200, 'gWarm', .3)}` : '<path d="M1760 300 V820" stroke="#3a2a14" stroke-width="3" opacity=".4"/>'}
    <!-- sarkofag -->
    ${glow(960, 700, 500, 'gWarm', .4)}
    <path d="M720 860 L760 660 H1160 L1200 860Z" fill="url(#gGold)" stroke="#5a3a10" stroke-width="5"/><path d="M740 660 Q960 590 1180 660Z" fill="#e8c050" stroke="#5a3a10" stroke-width="4"/>
    <ellipse cx="960" cy="628" rx="50" ry="22" fill="#d4a83a" stroke="#5a3a10" stroke-width="3"/><path d="M924 620 l14 -4 M982 616 l14 4" stroke="#2a1a0a" stroke-width="4"/><path d="M940 630 q20 10 40 0" stroke="#2a8a88" stroke-width="5" fill="none"/>
    ${[0, 1, 2, 3, 4].map(i => `<path d="M${790 + i * 80} 700 v130" stroke="#8a6420" stroke-width="3"/>`).join('')}${glyphAt('akhet', 800, 730, 2, '#5a3a10')}${glyphAt('scarab', 1070, 730, 2, '#5a3a10')}
    <path d="M880 760 h160 v60 h-160z" fill="#2a8a88" opacity=".8"/><path d="M892 776 h136 M892 792 h110 M892 806 h126" stroke="#e8f0e0" stroke-width="3"/>
    <!-- relikwiarz -->
    <path d="M1260 860 h200 v-150 h-200z" fill="#6a4a20"/><path d="M1250 710 h220 v-20 h-220z" fill="#c9a24a"/>
    ${F.crystalT ? '' : `${glow(1360, 640, 180, 'gCyan', 1, 'glowpulse')}<g transform="translate(1328 600) scale(1)">${ICON.crystal}</g>`}
    <rect width="${W}" height="${H}" fill="url(#pNoise)" opacity=".2" style="mix-blend-mode:multiply"/>`;
    return { bg, fg: '<path d="M1920 1080 V1000 Q1700 1010 1600 1080Z" fill="#2a1a0a"/>' };
  },

  /* 8. Komnata strażników */
  guards(F) {
    const D = F.dirs || [2, 2, 0, 1];
    const bg = `<rect width="${W}" height="${H}" fill="#3a342e"/>
    ${Array.from({ length: 14 }, (_, r) => `<path d="M0 ${r * 60} H${W}" stroke="#221e1a" stroke-width="3" opacity=".7"/>` + Array.from({ length: 11 }, (_, c) => `<path d="M${c * 180 + (r % 2) * 90} ${r * 60} v60" stroke="#221e1a" stroke-width="3" opacity=".6"/>`).join('')).join('')}
    ${dabs(0, 0, W, 800, 120, ['#5a5248', '#1a1612'], 40, .22)}
    <path d="M0 800 H${W} V${H} H0Z" fill="#4a423a"/>
    ${[0, 1, 2, 3].map(i => { const x = 420 + i * 300; return `<path d="M${x - 70} 880 h140 l20 40 h-180z" fill="#5a5248"/>` + glyphAt(['ankh', 'eye', 'scarab', 'akhet'][i], x - 22, 884, 1.8, '#c9a24a'); }).join('')}
    <path d="M60 340 H260 V560 H60Z" fill="#4a423a" stroke="#1a1612" stroke-width="5"/>${[0, 1, 2, 3].map(i => `<path d="M80 ${380 + i * 44} h${140 - (i % 2) * 30}" stroke="#1a1612" stroke-width="5" stroke-dasharray="12 7"/>`).join('')}
    <!-- drzwi do szybu -->
    <path d="M1640 250 H1880 V820 H1640Z" fill="#221e1a"/>
    ${F.guardsOpen ? `<path d="M1660 270 H1860 V820 H1660Z" fill="#e8d6a8"/>${glow(1760, 300, 300, 'gSun', 1)}<path d="M1700 270 H1820 L1880 820 H1640Z" fill="url(#gShaft)" opacity=".8"/>${dabs(1660, 700, 200, 120, 14, ['#6a5a4a', '#8a7a6a'], 30, .9)}`
      : '<path d="M1660 270 H1860 V820 H1660Z" fill="#5a524a"/><path d="M1760 270 V820" stroke="#221e1a" stroke-width="5"/>'}
    ${F.ropeUsed ? '<path d="M1760 270 V800" stroke="#b8945a" stroke-width="8"/><path d="M1748 276 q12 -20 24 0" stroke="#5a5a60" stroke-width="6" fill="none"/>' : ''}
    <!-- posągi strażników -->
    ${D.map((d, i) => statue(420 + i * 300, 870, d)).join('')}
    ${torchWall(270, 260)}${torchWall(1540, 260)}
    <rect width="${W}" height="${H}" fill="url(#pNoise)" opacity=".25" style="mix-blend-mode:multiply"/>`;
    return { bg, fg: '' };
  }
};
/* Posąg strażnika: d = 0 przód, 1 prawo, 2 tył, 3 lewo */
function statue(x, y, d) {
  const body = '#8a8272', dark = '#5a5448';
  const face = d === 0 ? '<circle cx="-8" cy="-372" r="4" fill="#2a2620"/><circle cx="8" cy="-372" r="4" fill="#2a2620"/><path d="M-6 -354 h12" stroke="#2a2620" stroke-width="3"/>'
    : d === 2 ? '<path d="M-24 -380 h48" stroke="#5a5448" stroke-width="6"/>'
    : `<path d="M${d === 1 ? 18 : -18} -370 l${d === 1 ? 16 : -16} 6 l${d === 1 ? -16 : 16} 4z" fill="${body}"/><circle cx="${d === 1 ? 10 : -10}" cy="-374" r="4" fill="#2a2620"/>`;
  const spear = d === 1 ? 'M40 -300 L140 -420' : d === 3 ? 'M-40 -300 L-140 -420' : 'M44 -40 V-470';
  return `<g transform="translate(${x} ${y})"><path d="M-60 0 h120 v-30 h-120z" fill="${dark}"/>
    <path d="M-40 -30 L-46 -300 Q0 -320 46 -300 L40 -30z" fill="${body}"/><path d="M-46 -300 L-56 -150 M46 -300 L56 -150" stroke="${body}" stroke-width="22" stroke-linecap="round"/>
    <path d="M-40 -160 h80" stroke="${dark}" stroke-width="8"/><path d="${spear}" stroke="#4a3a2a" stroke-width="9"/>
    <ellipse cx="0" cy="-366" rx="${d % 2 ? 28 : 30}" ry="36" fill="${body}"/><path d="M-34 -380 Q0 -430 34 -380 L40 -340 H-40z" fill="${dark}" opacity=".85"/>${face}
    <text x="0" y="-60" text-anchor="middle" font-family="Cinzel,serif" font-size="30" fill="#2a2620">${['I', 'II', 'III', 'IV'][(x - 420) / 300]}</text></g>`;
}

/* =====================================================================
   CZĘŚĆ III — Dolina Królów i komora grobowa Amenhotepa
   ===================================================================== */
ICON.vmap = '<path d="M10 14 h44 v36 h-44z" fill="#e8d6a0" stroke="#8a6a40" stroke-width="2"/><rect x="6" y="10" width="8" height="44" rx="4" fill="#c9a86a" stroke="#6a4a20" stroke-width="2"/><rect x="50" y="10" width="8" height="44" rx="4" fill="#c9a86a" stroke="#6a4a20" stroke-width="2"/><path d="M18 40 q8 -14 16 -6 t14 -12" stroke="#8a6a40" stroke-width="2" fill="none" stroke-dasharray="3 3"/><path d="M40 20 l8 8 M48 20 l-8 8" stroke="#b03020" stroke-width="3"/><path d="M18 22 l6 -6 6 6z" fill="#a8743a"/>';
ICON.shovel = '<path d="M46 8 L22 40" stroke="#7a5228" stroke-width="5" stroke-linecap="round"/><path d="M42 6 h10 v6 h-10z" fill="#5a3a18"/><path d="M14 36 L26 44 L18 58 Q8 56 8 48z" fill="#8a9298" stroke="#4a5258" stroke-width="2"/>';
ICON.scarab = '<ellipse cx="32" cy="36" rx="16" ry="20" fill="#1f8a78" stroke="#d4a83a" stroke-width="2.5"/><path d="M32 16 V56 M18 30 Q32 38 46 30" stroke="#d4a83a" stroke-width="2" fill="none"/><ellipse cx="32" cy="14" rx="8" ry="5" fill="#156a5c" stroke="#d4a83a" stroke-width="2"/><path d="M18 26 l-8 -6 M46 26 l8 -6 M17 40 l-9 2 M47 40 l9 2 M20 50 l-7 6 M44 50 l7 6" stroke="#d4a83a" stroke-width="2.5" stroke-linecap="round"/><ellipse cx="26" cy="30" rx="3" ry="5" fill="#7ff0e0" opacity=".7"/>';

// samochód ekspedycji z boku (ten sam co w obozie)
function carSideSvg(x, y, s = 1) {
  return `<g transform="translate(${x} ${y}) scale(${s})">
    <ellipse cx="190" cy="6" rx="200" ry="16" fill="#000" opacity=".25"/>
    <circle cx="-4" cy="-78" r="34" fill="#1e1a16"/><circle cx="-4" cy="-78" r="16" fill="#6a5a44"/>
    <path d="M10 -40 V-112 H110 L130 -128 H150 L160 -112 H250 L262 -168 L272 -168 L266 -112 H360 Q378 -110 380 -86 V-40Z" fill="#56683a"/>
    <path d="M10 -112 H360 V-104 H10Z" fill="#6e8248"/><path d="M262 -168 L272 -168 L268 -120 L258 -120Z" fill="#9ac0d0" opacity=".8"/>
    <path d="M40 -112 Q70 -150 120 -116 M140 -112 Q170 -150 220 -116" fill="#6a3a1a" stroke="#4a2810" stroke-width="4"/>
    <path d="M270 -100 H366 M300 -96 V-50 M330 -96 V-50" stroke="#3e4a28" stroke-width="5"/>
    <circle cx="384" cy="-92" r="12" fill="#ffe9a0" stroke="#3a3020" stroke-width="4"/>
    <path d="M20 -40 Q70 -110 130 -40Z M240 -40 Q300 -110 360 -40Z" fill="#1e1a16"/>
    <circle cx="75" cy="-30" r="38" fill="#1a1612"/><circle cx="75" cy="-30" r="17" fill="#8a7a5a"/>
    <circle cx="300" cy="-30" r="38" fill="#1a1612"/><circle cx="300" cy="-30" r="17" fill="#8a7a5a"/></g>`;
}
// wejście do grobowca w skale
const tombDoor = (x, y, s = 1) => `<g transform="translate(${x} ${y}) scale(${s})"><path d="M-46 0 V-110 H46 V0Z" fill="#a8683c"/><path d="M-34 0 V-96 H34 V0Z" fill="#140a06"/><path d="M-52 -110 H52 V-124 H-52Z" fill="#c88a50"/><path d="M-34 -96 H34" stroke="#6a3a1a" stroke-width="4"/></g>`;

SCENES.valley = function (F, dawn) {
  const bg = `<defs>
      <linearGradient id="vSky" x1="0" y1="0" x2="0" y2="1">${dawn ? '<stop offset="0" stop-color="#5a7ab8"/><stop offset=".5" stop-color="#e8b0a0"/><stop offset="1" stop-color="#ffe2a8"/>' : '<stop offset="0" stop-color="#2c2454"/><stop offset=".45" stop-color="#b85a4a"/><stop offset=".8" stop-color="#f0a058"/><stop offset="1" stop-color="#f8c878"/>'}</linearGradient>
      <linearGradient id="vPeak" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#e8a060"/><stop offset=".5" stop-color="#b8643a"/><stop offset="1" stop-color="#6a3422"/></linearGradient>
      <linearGradient id="vCliff" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#d08a50"/><stop offset="1" stop-color="#7a3e24"/></linearGradient>
      <linearGradient id="vSand" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#e0a062"/><stop offset="1" stop-color="#a86232"/></linearGradient>
    </defs>
    <rect width="${W}" height="${H}" fill="url(#vSky)"/>
    ${dawn ? '' : Array.from({ length: 30 }, () => `<circle cx="${(rnd() * 1900) | 0}" cy="${(rnd() * 240) | 0}" r="${(1 + rnd() * 1.6).toFixed(1)}" fill="#fff" opacity="${(.2 + rnd() * .5).toFixed(2)}"/>`).join('')}
    ${dawn ? `${glow(1620, 230, 600, 'gSun', 1)}<circle cx="1620" cy="230" r="70" fill="#fff6d8"/>` : `${glow(150, 610, 520, 'gSun', .95)}<circle cx="150" cy="620" r="64" fill="#fff0c8"/>`}
    <!-- Róg: piramidalny szczyt nad doliną -->
    <path d="M40 700 L430 160 L820 700Z" fill="url(#vPeak)"/><path d="M430 160 L820 700 H600 Z" fill="#5a2a1c" opacity=".45"/>
    ${strata(40, 820, 260, 9, 48, '#7a3a22', .25)}
    <!-- skalne ściany doliny z wejściami do grobowców -->
    <path d="M700 720 L760 420 L900 380 L1040 300 L1220 330 L1380 260 L1560 300 L1720 240 L1920 280 V740 H700Z" fill="url(#vCliff)"/>
    ${dabs(720, 280, 1200, 440, 90, ['#6a3020', '#f0b070'], 26, .2)}
    ${tombDoor(900, 640, .8)}${tombDoor(1160, 610, .75)}${tombDoor(1340, 700, .9)}${tombDoor(1760, 690, .9)}
    <!-- skalna półka nad miejscem z mapy -->
    <path d="M1420 700 Q1550 640 1680 690 L1690 720 Q1550 690 1410 730Z" fill="#8a4a2a"/><path d="M1420 700 Q1550 640 1680 690" stroke="#f0b070" stroke-width="5" fill="none" opacity=".6"/>
    <path d="M0 720 Q400 690 800 720 T1920 730 V${H} H0Z" fill="url(#vSand)"/>
    ${dabs(0, 740, W, 340, 140, ['#8a4a28', '#f8d098'], 28, .17)}
    <!-- wyschnięte koryto wadi -->
    <path d="M880 740 Q960 820 900 900 T980 1080" stroke="#b87a48" stroke-width="70" fill="none" opacity=".45"/>
    ${carSideSvg(-70, 990, 1.75)}
    <!-- płaski głaz -->
    <path d="M980 930 Q990 860 1080 856 H1220 Q1280 870 1270 930Z" fill="#9a6a44"/><path d="M990 880 Q1100 860 1260 878" stroke="#d8a878" stroke-width="6" fill="none"/>
    ${F.boxOpen ? `<g transform="translate(1040 820)"><path d="M0 40 h70 v-30 h-70z" fill="#3a2418" stroke="#d4a83a" stroke-width="3"/><path d="M0 10 l10 -34 h70 l-10 34z" fill="#5a3624" stroke="#d4a83a" stroke-width="3"/><path d="M110 40 l60 -10 l40 14 l-60 10z" fill="#ead8a8" stroke="#8a6a40" stroke-width="2"/></g>` : ''}
    <!-- miejsce kopania -->
    ${F.digSpot && !F.dug ? `<g transform="translate(1550 900)"><path d="M0 0 V-90" stroke="#6a4a2a" stroke-width="8"/><path d="M0 -90 l50 12 -50 14z" fill="#c03020" class="flame"/><ellipse cx="0" cy="4" rx="60" ry="12" fill="#8a5030" opacity=".5"/></g>` : ''}
    ${F.dug && dawn ? `<g transform="translate(1550 900)"><ellipse cx="0" cy="0" rx="150" ry="40" fill="#c88a50"/><path d="M-140 0 Q0 -60 140 0" fill="#d89a5e"/>${[0, 1, 2, 3].map(i => `<circle cx="${-90 + i * 60}" cy="${-20 - (i % 2) * 14}" r="${18 + i * 4}" fill="#e8c090" opacity=".35"/>`).join('')}</g>` : ''}
    ${F.dug && !dawn ? `<g transform="translate(1550 900)"><ellipse cx="0" cy="0" rx="120" ry="34" fill="#6a3a1e"/><path d="M-90 -6 L-60 26 H60 L90 -6Z" fill="#140a04"/>${[0, 1, 2].map(i => `<path d="M${-70 + i * 12} ${2 + i * 9} H${70 - i * 12}" stroke="#5a3a22" stroke-width="5"/>`).join('')}${glow(0, 10, 120, 'gWarm', .5)}<path d="M-150 -10 q30 -40 70 -20 M150 -14 q-40 -36 -80 -16" stroke="#b87a48" stroke-width="18" fill="none" stroke-linecap="round"/></g>` : ''}
    <path d="M0 0 L700 0 L${W} ${H} L${W - 900} ${H}Z" fill="url(#gShaft)" opacity=".18"/>
    <rect width="${W}" height="${H}" fill="url(#pNoise)" opacity=".18" style="mix-blend-mode:multiply"/>`;
  const fg = `<path d="M0 1080 V1020 Q240 990 470 1040 L520 1080Z" fill="#5a2c1c"/><path d="M1720 1080 Q1780 1000 1920 990 V1080Z" fill="#4a2418"/>`;
  return { bg, fg };
};

SCENES.amen = function (F) {
  const fig = (x, y, c) => `<g transform="translate(${x} ${y})"><circle cx="0" cy="-58" r="10" fill="#2a1a0a"/><path d="M-10 -48 L-14 0 H14 L10 -48z" fill="${c}"/><path d="M10 -40 L30 -52 M-10 -40 L-24 -24" stroke="#2a1a0a" stroke-width="4"/></g>`;
  const bg = `<defs><linearGradient id="aWall" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#d8b060"/><stop offset="1" stop-color="#8a6428"/></linearGradient>
      <linearGradient id="aStone" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#b04a3a"/><stop offset="1" stop-color="#5a1e18"/></linearGradient></defs>
    <rect width="${W}" height="${H}" fill="url(#aWall)"/>
    <path d="M0 0 H${W} V170 H0Z" fill="#1a2a5a"/>${Array.from({ length: 60 }, (_, i) => { const x = (i * 97) % 1900 + 10, y = 20 + (i * 53) % 130; return `<path d="M${x} ${y - 7} l2 5 6 0 -5 4 2 6 -5 -4 -5 4 2 -6 -5 -4 6 0z" fill="#f0d060"/>`; }).join('')}
    <path d="M0 170 H${W}" stroke="#c9a24a" stroke-width="10"/><path d="M0 184 H${W}" stroke="#2a6a8a" stroke-width="8"/>
    <!-- malowidła: wędrówka słońca przez noc -->
    ${[0, 1, 2].map(r => `<path d="M0 ${330 + r * 150} H${W}" stroke="#6a4a1a" stroke-width="3"/>`).join('')}
    ${Array.from({ length: 14 }, (_, i) => fig(220 + i * 110, 320, ['#c84a2a', '#2a6a8a', '#f0e0b0'][i % 3])).join('')}
    ${Array.from({ length: 12 }, (_, i) => fig(300 + i * 120, 470, ['#2a6a8a', '#f0e0b0', '#c84a2a'][i % 3])).join('')}
    <g transform="translate(960 240)">${glyphSvg ? '' : ''}<circle cx="0" cy="0" r="40" fill="#e0a030" stroke="#6a3a10" stroke-width="5"/><ellipse cx="0" cy="8" rx="26" ry="30" fill="#1f8a78" stroke="#6a3a10" stroke-width="4"/></g>
    ${dabs(0, 190, W, 610, 90, ['#6a4a1a', '#f8e0a0'], 30, .15)}
    <!-- wejście, którym przyszli -->
    <path d="M60 320 H280 V840 H60Z" fill="#120a04"/><path d="M48 300 H292 V330 H48Z M48 300 H76 V840 H48Z M264 300 H292 V840 H264Z" fill="url(#gGold)"/>
    <path d="M0 820 H${W} V${H} H0Z" fill="#6a4a24"/>${dabs(0, 820, W, 260, 50, ['#3a2410', '#c9a24a'], 34, .15)}
    <!-- sarkofag Amenhotepa -->
    ${glow(820, 760, 460, 'gWarm', .35)}
    <path d="M560 880 V700 H1080 V880Z" fill="url(#aStone)" stroke="#3a1008" stroke-width="5"/><path d="M540 700 L560 660 H1080 L1100 700Z" fill="#c05a48" stroke="#3a1008" stroke-width="5"/>
    <rect x="700" y="730" width="240" height="110" rx="50" fill="none" stroke="#f0d070" stroke-width="5"/>${glyphAt('ankh', 728, 762, 2.2, '#f0d070')}${glyphAt('scarab', 790, 762, 2.2, '#f0d070')}${glyphAt('disc', 852, 762, 2.2, '#f0d070')}
    <!-- Oko Horusa nad wejściem -->
    <g transform="translate(170 258)">${glow(0, 0, 90, 'gWarm', .5)}<path d="M-46 0 Q0 -30 46 0 Q0 30 -46 0Z" fill="#f4e4b0" stroke="#c9a24a" stroke-width="5"/><circle cx="0" cy="0" r="13" fill="#1f6a8a" stroke="#c9a24a" stroke-width="4"/><path d="M-10 14 L-18 40 M8 16 q16 14 28 8" stroke="#c9a24a" stroke-width="6" fill="none" stroke-linecap="round"/></g>
    <!-- trzy brązowe lustra w niszach -->
    ${[[1780, 262], [1060, 236], [430, 240]].map(([x, y]) => `<g transform="translate(${x} ${y})"><rect x="-52" y="-46" width="104" height="92" rx="10" fill="#3a2410"/><ellipse cx="0" cy="0" rx="38" ry="36" fill="#b07a3a" stroke="#6a4010" stroke-width="6"/><ellipse cx="-10" cy="-10" rx="16" ry="10" fill="#f0c880" opacity=".6"/></g>`).join('')}
    <!-- piedestał ze skarabeuszem w smudze światła -->
    <path d="M1420 0 L1560 0 L1640 840 L1340 840Z" fill="url(#gShaftCool)" opacity=".45"/>
    <path d="M1400 880 V720 H1580 V880Z" fill="#8a6a3a" stroke="#3a2410" stroke-width="4"/><path d="M1380 720 H1600 V696 H1380Z" fill="url(#gGold)"/>
    ${F.scarabT || F.handed ? '' : `${glow(1490, 650, 220, 'gCyan', 1, 'glowpulse')}<g transform="translate(1450 600) scale(1.25)">${ICON.scarab}</g>`}
    ${F.beam ? `<g style="mix-blend-mode:screen">${F.burnt ? '' : `<path d="M1920 30 L1780 262 L1060 236 L1250 700" stroke="#fff4c0" stroke-width="34" fill="none" opacity=".35" stroke-linejoin="round"/><path d="M1920 30 L1780 262 L1060 236 L1250 700" stroke="#fffbe8" stroke-width="10" fill="none" stroke-linejoin="round"/>${Array.from({ length: 12 }, (_, i) => { const a = i / 12 * 6.28; return `<path d="M1250 700 L${(1250 + Math.cos(a) * 900) | 0} ${(700 + Math.sin(a) * 900) | 0}" stroke="#fff4c0" stroke-width="${8 + (i % 3) * 6}" opacity=".3"/>`; }).join('')}`}</g>` : ''}
    <rect width="${W}" height="${H}" fill="url(#pNoise)" opacity=".18" style="mix-blend-mode:multiply"/>`;
  return { bg, fg: '<path d="M1920 1080 V1010 Q1720 1020 1640 1080Z" fill="#2a1a0a"/><path d="M0 1080 V1020 Q180 1010 300 1080Z" fill="#2a1a0a"/>' };
};

/* =====================================================================
   CZĘŚĆ IV — Świt: brytyjski patrol, notes Marlowa, ilustracje zakończeń
   ===================================================================== */
// o.rifle — szeregowy: hełm talerzowy i karabin na ramieniu (kapitan Hale — korkowy hełm, bez karabinu)
function britSvg(x, y, s, o = {}) {
  if (o.rifle) return `<g transform="translate(${x} ${y}) scale(${s})">
    <ellipse cx="0" cy="0" rx="58" ry="11" fill="#000" opacity=".28"/>
    <path d="M-26 -10 h24 v10 h-28z M4 -10 h26 l2 10 h-28z" fill="#3a2a18"/>
    <path d="M-24 -84 V-12 H-6 V-84z M6 -84 V-12 H24 V-84z" fill="#a8945e"/><path d="M-26 -60 h20 v40 h-20z M6 -60 h20 v40 h-20z" fill="#c8b488"/>
    <path d="M-28 -150 L-30 -84 H30 L28 -150z" fill="#a8945e"/>
    <path d="M-34 -262 Q0 -274 34 -262 L32 -150 H-32z" fill="#b8a46a"/><path d="M-32 -170 h64 v10 h-64z" fill="#5a4020"/>
    <path d="M44 -330 L36 -120" stroke="#4a2e18" stroke-width="9" stroke-linecap="round"/><path d="M44 -330 L46 -360" stroke="#2a2a2a" stroke-width="4"/>
    <path d="M-34 -256 L-44 -172 M34 -256 L40 -186" stroke="#b8a46a" stroke-width="20" stroke-linecap="round"/>
    <circle cx="-44" cy="-168" r="9" fill="#e0b090"/><circle cx="40" cy="-184" r="9" fill="#e0b090"/>
    <rect x="-8" y="-282" width="16" height="22" fill="#e0b090"/><ellipse cx="0" cy="-304" rx="22" ry="26" fill="#ecbc98"/>
    <path d="M-8 -292 h16" stroke="#7a4a2a" stroke-width="3"/><circle cx="-8" cy="-306" r="3" fill="#2a1a10"/><circle cx="8" cy="-306" r="3" fill="#2a1a10"/>
    <ellipse cx="0" cy="-322" rx="38" ry="8" fill="#6a6a48"/><path d="M-22 -322 Q-20 -346 0 -347 Q20 -346 22 -322z" fill="#6a6a48"/>
  </g>`;
  return `<g transform="translate(${x} ${y}) scale(${s})">
    <ellipse cx="0" cy="0" rx="58" ry="11" fill="#000" opacity=".28"/>
    <path d="M-26 -10 h24 v10 h-28z M4 -10 h26 l2 10 h-28z" fill="#3a2a18"/>
    <path d="M-24 -80 V-12 H-6 V-80z M6 -80 V-12 H24 V-80z" fill="#d8b890"/><path d="M-26 -84 h52 v-14 h-52z" fill="#7a6a40"/>
    <path d="M-28 -150 L-30 -90 H30 L28 -150z" fill="#a8945e"/>
    <path d="M-34 -262 Q0 -274 34 -262 L32 -150 H-32z" fill="#b8a46a"/><path d="M-32 -170 h64 v10 h-64z" fill="#5a4020"/>
    <path d="M-30 -258 L22 -168" stroke="#5a4020" stroke-width="6"/>
    <path d="M-34 -256 L-44 -172 M34 -256 L44 -172" stroke="#b8a46a" stroke-width="20" stroke-linecap="round"/>
    <circle cx="-44" cy="-168" r="9" fill="#e0b090"/><circle cx="44" cy="-168" r="9" fill="#e0b090"/>
    <rect x="-8" y="-282" width="16" height="22" fill="#e0b090"/><ellipse cx="0" cy="-304" rx="22" ry="26" fill="#ecbc98"/>
    <path d="M-10 -292 q10 4 20 0" stroke="#7a4a2a" stroke-width="3" fill="none"/><circle cx="-8" cy="-306" r="3" fill="#2a1a10"/><circle cx="8" cy="-306" r="3" fill="#2a1a10"/>
    <ellipse cx="0" cy="-322" rx="40" ry="9" fill="#f0e8d0"/><path d="M-26 -322 Q-26 -356 0 -358 Q26 -356 26 -322z" fill="#f0e8d0"/><path d="M-26 -330 h52 v6 h-52z" fill="#8a7a50"/>
  </g>`;
}
// Strass w kajdankach, z obandażowaną dłonią
function rivalCuffedSvg(x, y, s) {
  return `<g>${rivalSvg(x, y, s)}<g transform="translate(${x} ${y}) scale(${s})"><rect x="-24" y="-196" width="48" height="14" rx="4" fill="#5a5a60"/><circle cx="-14" cy="-189" r="10" fill="#f4f0e8"/><circle cx="14" cy="-189" r="9" fill="#e8c4a4"/></g></g>`;
}
ICON.mnotes = '<rect x="12" y="8" width="38" height="48" rx="3" fill="#5a3418" stroke="#2a1608" stroke-width="2"/><rect x="16" y="12" width="30" height="40" fill="#e8d6a0"/><path d="M20 20 h20 M20 26 h22 M20 32 h16 M20 38 h20" stroke="#6a4a20" stroke-width="2"/><text x="31" y="49" text-anchor="middle" font-size="8" font-family="serif" fill="#6a4a20">1898</text>';

// ilustracje na ekranie końcowym
function endArt(choice) {
  if (choice === 'museum') return `<svg viewBox="0 0 800 300" class="endart" role="img" aria-label="Skarabeusz w gablocie muzeum i gazeta z nagłówkiem o odkryciu">
    <defs><radialGradient id="eM" cx=".5" cy=".4" r=".7"><stop offset="0" stop-color="#5a4a3a"/><stop offset="1" stop-color="#1a120c"/></radialGradient></defs>
    <rect width="800" height="300" fill="url(#eM)"/>${[90, 250, 550, 710].map(x => `<rect x="${x - 18}" y="0" width="36" height="300" fill="#2a1e14"/><rect x="${x - 24}" y="0" width="48" height="16" fill="#3a2a1c"/>`).join('')}
    <path d="M330 0 L470 0 L520 300 L280 300Z" fill="#fff4d0" opacity=".08"/>
    <rect x="330" y="210" width="140" height="90" fill="#3a2a1c"/><rect x="320" y="200" width="160" height="14" fill="#5a4430"/>
    <rect x="335" y="90" width="130" height="110" fill="#bfe8f0" opacity=".18" stroke="#d8f0f8" stroke-width="3"/><path d="M345 100 L380 100 L350 150z" fill="#fff" opacity=".25"/>
    <circle cx="400" cy="172" r="40" fill="#7ff0e0" opacity=".2"/><g transform="translate(372 140) scale(.9)">${ICON.scarab}</g>
    <text x="400" y="232" text-anchor="middle" font-family="Cinzel,serif" font-size="11" fill="#e8d4a0">SKARABEUSZ RA · NR KAT. 4471</text>
    <g transform="translate(560 170) rotate(-8)"><rect width="200" height="130" fill="#ece4d0" stroke="#8a7a60"/><text x="100" y="20" text-anchor="middle" font-family="Cinzel,serif" font-weight="700" font-size="15" fill="#1a1a1a">GAZETA KAIRSKA</text>
      <path d="M8 26 H192" stroke="#1a1a1a" stroke-width="1.5"/><text x="100" y="48" text-anchor="middle" font-family="Cinzel,serif" font-weight="700" font-size="14" fill="#1a1a1a">ODKRYCIE STULECIA</text><text x="100" y="64" text-anchor="middle" font-family="serif" font-size="10" fill="#1a1a1a">w Dolinie Królów</text>
      <rect x="10" y="72" width="70" height="48" fill="#8a8070"/>${[78, 88, 98, 108].map(y => `<path d="M88 ${y} H190" stroke="#6a6a6a" stroke-width="3"/>`).join('')}</g></svg>`;
  // skarabeusz zostaje przy królu: krypta, piedestał w smudze światła, sarkofag, sypiący się piasek
  const glyphs = [...Array(26)].map((_, k) => { const x = 30 + (k % 13) * 58 + (k > 12 ? 20 : 0), y = k > 12 ? 92 : 48;
    return [`<circle cx="${x}" cy="${y}" r="7" fill="none" stroke="#7a5a34" stroke-width="2.5"/>`, `<path d="M${x - 8} ${y + 8} L${x} ${y - 9} L${x + 8} ${y + 8}z" fill="none" stroke="#7a5a34" stroke-width="2.5"/>`,
      `<path d="M${x} ${y - 10} V${y + 10} M${x - 7} ${y - 4} H${x + 7}" stroke="#7a5a34" stroke-width="2.5"/>`, `<path d="M${x - 9} ${y + 4} q9 -16 18 0" fill="none" stroke="#7a5a34" stroke-width="2.5"/>`][k % 4]; }).join('');
  return `<svg viewBox="0 0 800 300" class="endart" role="img" aria-label="Skarabeusz Ra na piedestale w krypcie Amenhotepa, w smudze światła wpadającej z góry">
    <defs><radialGradient id="eC" cx=".5" cy=".55" r=".7"><stop offset="0" stop-color="#4a3420"/><stop offset="1" stop-color="#120a06"/></radialGradient>
      <linearGradient id="eS" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#fff0b8" stop-opacity=".55"/><stop offset="1" stop-color="#ffd880" stop-opacity=".08"/></linearGradient>
      <radialGradient id="eG" cx=".5" cy=".5" r=".5"><stop offset="0" stop-color="#9ff8e8" stop-opacity=".75"/><stop offset="1" stop-color="#5ff0d8" stop-opacity="0"/></radialGradient></defs>
    <rect width="800" height="300" fill="url(#eC)"/>
    <g opacity=".55">${glyphs}</g><path d="M0 116 H800" stroke="#5a3e24" stroke-width="4"/>
    ${[60, 740].map(x => `<rect x="${x - 26}" y="0" width="52" height="300" fill="#2e1e12"/><rect x="${x - 32}" y="0" width="64" height="18" fill="#3e2a18"/><rect x="${x - 32}" y="240" width="64" height="18" fill="#3e2a18"/>`).join('')}
    <path d="M0 262 H800 V300 H0Z" fill="#2a1a0e"/><path d="M0 262 Q400 252 800 262" stroke="#5a4028" stroke-width="3" fill="none"/>
    <!-- sarkofag -->
    <g transform="translate(110 262)"><path d="M0 0 V-74 Q0 -88 16 -88 H190 Q206 -88 206 -74 V0Z" fill="#6a2e22"/><path d="M8 -80 H198" stroke="#c8a050" stroke-width="4"/>
      <rect x="70" y="-70" width="66" height="46" rx="20" fill="none" stroke="#c8a050" stroke-width="3"/><path d="M86 -56 h34 M86 -46 h34 M86 -36 h22" stroke="#c8a050" stroke-width="3"/></g>
    <!-- smuga światła z szybu i sypiący się piasek -->
    <path d="M470 0 H530 L600 262 H420Z" fill="url(#eS)"/>
    ${[0, 1, 2, 3, 4, 5].map(k => `<circle cx="${490 + k * 5}" cy="${20 + k * 40}" r="1.6" fill="#f8e0a0" opacity=".8"><animate attributeName="cy" from="${10 + k * 40}" to="${50 + k * 40}" dur="2.4s" repeatCount="indefinite"/></circle>`).join('')}
    <path d="M500 262 Q508 248 520 262Z" fill="#c89a5a"/>
    <!-- piedestał ze skarabeuszem -->
    <g transform="translate(510 262)"><rect x="-44" y="-16" width="88" height="16" fill="#5a4028"/><rect x="-32" y="-96" width="64" height="80" fill="#6e5030"/><rect x="-42" y="-108" width="84" height="14" fill="#7e6038"/>
      <path d="M-22 -74 h44 M-22 -60 h44 M-22 -46 h44" stroke="#4a321c" stroke-width="3"/></g>
    <circle cx="510" cy="126" r="54" fill="url(#eG)" class="glowpulse"/><g transform="translate(478 96)">${ICON.scarab}</g>
        <path d="M800 262 H690 V244 H710 V226 H730 V208 H750 V190 H770 V172 H800Z" fill="#3a2614"/>
    <text x="510" y="290" text-anchor="middle" font-family="Cinzel,serif" font-size="11" fill="#c8a868" opacity=".8">„NIECH SKARABEUSZ ZOSTANIE PRZY KRÓLU”</text></svg>`;
}


/* ---------- Strass w ogniu (scena „Pierwszy promień”) i popiół ---------- */
// Strass w promieniu: skarabeusz w jego dłoniach świeci coraz jaśniej (jeszcze bez ognia)
function rivalGlowSvg(x, y, s) {
  return `<g transform="translate(${x} ${y}) scale(${s})">${rivalSvg(0, 0, 1, 1)}
    <g style="mix-blend-mode:screen"><circle cx="40" cy="-212" r="70" fill="#fff4c0" opacity=".35" class="glowpulse"/><circle cx="40" cy="-212" r="30" fill="#fffbe8" opacity=".85"/></g></g>`;
}
function rivalBurnSvg(x, y, s) {
  const fl = (dx, dy, k, d) => `<g transform="translate(${dx} ${dy})"><g class="burnGrow" style="animation-delay:${d}s"><g transform="scale(${k})">${flame(0, 0, 1)}</g></g></g>`;
  return `<g transform="translate(${x} ${y}) scale(${s})">
    <g class="burnBody">${rivalSvg(0, 0, 1, 1)}</g>
    <g class="burnChar"><path d="M-30 -10 V-270 Q0 -290 30 -270 V-10Z M-24 -280 a24 30 0 1 0 48 0 a24 30 0 1 0 -48 0Z" fill="#1a0e06"/></g>
    ${fl(-20, -20, 1.2, 0)}${fl(22, -40, 1.1, .3)}${fl(-30, -120, 1.5, .5)}${fl(28, -150, 1.4, .7)}${fl(0, -220, 1.9, .9)}${fl(-16, -300, 1.6, 1.1)}${fl(18, -330, 1.5, 1.2)}
    <g class="burnAsh"><ellipse cx="0" cy="-6" rx="70" ry="18" fill="#3a2e26"/><ellipse cx="-10" cy="-14" rx="40" ry="12" fill="#5a4c40"/><ellipse cx="20" cy="-10" rx="22" ry="8" fill="#7a6a5a"/><ellipse cx="34" cy="-4" rx="30" ry="5" fill="#f4eedc"/></g>
    <g class="burnSmoke">${[0, 1, 2, 3].map(i => `<circle cx="${-30 + i * 20}" cy="${-60 - i * 40}" r="${30 + i * 12}" fill="#4a4038" opacity=".35"/>`).join('')}</g>
  </g>`;
}
// po spaleniu: popiół, nadpalony kapelusz i osmalona podłoga
function ashSvg(x, y, s) {
  return `<g transform="translate(${x} ${y}) scale(${s})"><ellipse cx="0" cy="0" rx="120" ry="24" fill="#1a1008" opacity=".55"/><ellipse cx="0" cy="-6" rx="70" ry="18" fill="#3a2e26"/><ellipse cx="-10" cy="-14" rx="40" ry="12" fill="#5a4c40"/><ellipse cx="40" cy="-6" rx="34" ry="7" fill="#d8d0bc"/><path d="M22 -10 Q40 -26 58 -10z" fill="#c8c0aa"/>
    <path d="M-10 -30 q-14 -40 6 -80 q18 -36 -4 -76" stroke="#6a5e52" stroke-width="10" fill="none" opacity=".35" class="smokeRise"/></g>`;
}

/* ---------- Rozbity konwój (po pościgu) ---------- */
function truckSideSvg(x, y, s, rot, flip) {
  return `<g transform="translate(${x} ${y}) rotate(${rot}) scale(${flip ? -s : s} ${s})">
    <ellipse cx="0" cy="8" rx="260" ry="22" fill="#000" opacity=".25"/>
    <path d="M-230 -30 V-210 H60 V-30Z" fill="#6e6e50"/>${[-200, -140, -80, -20, 40].map(v => `<path d="M${v} -210 V-30" stroke="#55553e" stroke-width="6"/>`).join('')}
    <path d="M-230 -210 Q-80 -250 60 -210" fill="#7e7e5c"/><path d="M-150 -200 l40 60 -30 20z" fill="#3a3a2a"/>
    <path d="M60 -30 V-170 H150 L200 -110 H230 V-30Z" fill="#3c3632"/><path d="M80 -160 H140 L180 -112 H80Z" fill="#86a0aa"/><path d="M95 -150 l30 30 M120 -158 l-26 36" stroke="#e8f4f8" stroke-width="3"/>
    <path d="M-240 -30 H240 V-6 H-240Z" fill="#2a2420"/><path d="M200 -70 l40 -6 v40 h-40z" fill="#2a2624"/>
    <circle cx="-150" cy="0" r="38" fill="#141010"/><circle cx="-150" cy="0" r="16" fill="#5a5048"/><circle cx="150" cy="4" r="38" fill="#141010"/><path d="M118 20 q32 16 64 0 v14 h-64z" fill="#141010"/><circle cx="150" cy="4" r="14" fill="#5a5048"/>
    <text x="-90" y="-110" text-anchor="middle" font-family="Cinzel,serif" font-size="30" fill="#3a3a2a" opacity=".7">${flip ? '' : 'III'}</text>
  </g>`;
}
SCENES.wreck = function (F) {
  const smoke = (x, y) => `<g class="smokeRise">${[0, 1, 2, 3, 4].map(i => `<circle cx="${x + Math.sin(i * 1.7) * 30}" cy="${y - i * 70}" r="${26 + i * 16}" fill="${i < 2 ? '#3a3632' : '#6a6460'}" opacity="${.5 - i * .07}"/>`).join('')}</g>`;
  const bg = `<defs><linearGradient id="wSky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#7aa8d0"/><stop offset=".6" stop-color="#f0d0a0"/><stop offset="1" stop-color="#f4dcb0"/></linearGradient>
      <linearGradient id="wField" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#7a9a4a"/><stop offset="1" stop-color="#4e7a30"/></linearGradient></defs>
    <rect width="${W}" height="${H}" fill="url(#wSky)"/>${glow(400, 260, 420, 'gSun', .8)}<circle cx="400" cy="260" r="56" fill="#fff4d8"/>
    <!-- Aleksandria na horyzoncie -->
    <g fill="#b8a890" opacity=".75">${[[1180, 60], [1260, 90], [1340, 70], [1420, 110], [1530, 80], [1620, 60]].map(([x, h]) => `<rect x="${x}" y="${600 - h}" width="70" height="${h}"/>`).join('')}<path d="M1300 600 a40 40 0 0 1 80 0z"/><path d="M1480 600 V440 h14 V600z"/><path d="M1475 440 h24 l-12 -30z"/><path d="M1720 600 V400 h30 V600z M1712 400 h46 l-23 -50z"/></g>
    <path d="M0 600 H${W} V700 H0Z" fill="url(#wField)"/>${Array.from({ length: 22 }, (_, i) => `<path d="M${i * 90} 610 l40 90" stroke="#5e8a36" stroke-width="10" opacity=".6"/>`).join('')}
    ${[[140, 600, 1], [760, 610, .8], [1880, 620, .9]].map(([x, y, k]) => `<g transform="translate(${x} ${y}) scale(${k})"><path d="M0 0 Q-10 -120 10 -240" stroke="#6a4a2a" stroke-width="16" fill="none"/>${[0, 1, 2, 3, 4].map(i => `<path d="M10 -240 q${-90 + i * 45} ${-30 + Math.abs(i - 2) * 20} ${-150 + i * 75} ${40 + Math.abs(i - 2) * 30}" stroke="#3e7a2a" stroke-width="22" fill="none" stroke-linecap="round"/>`).join('')}</g>`).join('')}
    <!-- droga -->
    <path d="M0 700 H${W} V${H} H0Z" fill="#c8a06a"/>${dabs(0, 720, W, 360, 120, ['#a8804e', '#e0c08a'], 26, .2)}
    <path d="M0 800 Q960 780 ${W} 810" stroke="#a8804e" stroke-width="16" fill="none" opacity=".5"/><path d="M0 900 Q960 880 ${W} 910" stroke="#a8804e" stroke-width="16" fill="none" opacity=".5"/>
    <!-- rów -->
    <path d="M900 730 Q1400 700 ${W} 735 V770 Q1400 750 900 770Z" fill="#6a5a3a" opacity=".6"/>
    ${truckSideSvg(1120, 800, .9, 9, false)}${smoke(1250, 640)}
    ${truckSideSvg(1640, 790, .85, -7, true)}${smoke(1520, 650)}
    ${carSideSvg(-70, 990, 1.75)}
    <rect width="${W}" height="${H}" fill="url(#pNoise)" opacity=".15" style="mix-blend-mode:multiply"/>`;
  return { bg, fg: '<path d="M0 1080 V1030 Q300 1010 480 1080Z" fill="#8a6a3a"/>' };
};
// szkatuła w rękach Strassa (rysowana jako „postać”, żeby była przed nim)
const boxHeldSvg = (x, y, s) => `<g transform="translate(${x - 40} ${y - 250 * s}) scale(1.3)">${ICON.crystal}</g>`;

/* ---------- Tło końcowej sceny: słońce zachodzące nad piramidami ---------- */
function finaleBg() {
  return `<svg viewBox="0 0 1920 1080" preserveAspectRatio="xMidYMid slice" class="fbg" aria-hidden="true">
    <defs><linearGradient id="fSky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#1e1640"/><stop offset=".4" stop-color="#7a3a5a"/><stop offset=".7" stop-color="#e0703a"/><stop offset="1" stop-color="#ffc870"/></linearGradient>
      <radialGradient id="fSun"><stop offset="0" stop-color="#fff4c0"/><stop offset=".25" stop-color="#ffd070" stop-opacity=".9"/><stop offset="1" stop-color="#ff8040" stop-opacity="0"/></radialGradient></defs>
    <rect width="1920" height="1080" fill="url(#fSky)"/>
    ${Array.from({ length: 70 }, (_, i) => `<circle cx="${(i * 277) % 1920}" cy="${(i * 131) % 330}" r="${1 + (i % 3) * .6}" fill="#fff" opacity="${.15 + (i % 5) * .1}"/>`).join('')}
    <g class="fsun"><circle cx="1180" cy="560" r="460" fill="url(#fSun)"/><circle cx="1180" cy="560" r="115" fill="#fff0c0"/></g>
    <path d="M0 640 Q480 600 960 630 T1920 620 V1080 H0Z" fill="#a0503a" opacity=".5"/>
    <path d="M620 860 L1000 420 L1380 860Z" fill="#7a3a28"/><path d="M1000 420 L1380 860 H1180Z" fill="#4a1e18"/>
    <path d="M1260 860 L1500 560 L1740 860Z" fill="#6a3020"/><path d="M1500 560 L1740 860 H1620Z" fill="#3e1812"/>
    <path d="M340 860 L500 660 L660 860Z" fill="#8a4430"/><path d="M500 660 L660 860 H590Z" fill="#521f16"/>
    <path d="M0 850 Q960 820 1920 855 V1080 H0Z" fill="#2a140c"/>
    <!-- Adam i Dominika odchodzą w stronę piramid -->
    <g transform="translate(250 900)" fill="#140a06"><g class="fwalk">
      <g class="fbob"><!-- Adam -->
        <g transform="translate(-8 -76)"><g class="fleg a"><path d="M0 0 L0 70" stroke="#140a06" stroke-linecap="round" fill="none" stroke-width="11"/><path d="M-2 72 h14" stroke="#140a06" stroke-linecap="round" fill="none" stroke-width="7"/></g></g>
        <g transform="translate(6 -76)"><g class="fleg b"><path d="M0 0 L0 70" stroke="#140a06" stroke-linecap="round" fill="none" stroke-width="14"/><path d="M-2 72 h14" stroke="#140a06" stroke-linecap="round" fill="none" stroke-width="7"/></g></g>
        <g transform="translate(-16 -128)"><g class="farm a"><path d="M0 0 L-3 48" stroke="#140a06" stroke-linecap="round" fill="none" stroke-width="10"/><circle cx="-3" cy="52" r="5.5"/></g></g>
        <path d="M-20 -130 Q0 -138 20 -130 L18 -72 H-18z"/><path d="M-18 -92 H18" stroke="#3a2010" stroke-width="3"/>
        <g transform="translate(16 -128)"><g class="farm b"><path d="M0 0 L3 48" stroke="#140a06" stroke-linecap="round" fill="none" stroke-width="10"/><circle cx="3" cy="52" r="5.5"/></g></g>
        <rect x="-5" y="-142" width="10" height="12"/><circle cx="1" cy="-152" r="13"/><path d="M13 -152 l5 3 -5 3z"/>
        <ellipse cx="1" cy="-162" rx="25" ry="4.5"/><path d="M-11 -162 Q-10 -180 1 -181 Q12 -180 13 -162z"/>
      </g>
      <g transform="translate(66 0) scale(.94)"><g class="fbob d"><!-- Dominika -->
        <g transform="translate(-6 -72)"><g class="fleg b"><path d="M0 0 L0 66" stroke="#140a06" stroke-linecap="round" fill="none" stroke-width="12"/><path d="M-2 68 h12" stroke="#140a06" stroke-linecap="round" fill="none" stroke-width="6"/></g></g>
        <g transform="translate(6 -72)"><g class="fleg a"><path d="M0 0 L0 66" stroke="#140a06" stroke-linecap="round" fill="none" stroke-width="12"/><path d="M-2 68 h12" stroke="#140a06" stroke-linecap="round" fill="none" stroke-width="6"/></g></g>
        <g transform="translate(15 -122)"><g class="farm b"><path d="M0 0 L3 44" stroke="#140a06" stroke-linecap="round" fill="none" stroke-width="8.5"/><circle cx="3" cy="48" r="5"/></g></g>
        <path d="M-16 -124 Q0 -131 16 -124 L17 -68 H-17z"/>
        <g transform="translate(-15 -122)"><g class="farm a"><path d="M0 0 L-3 44" stroke="#140a06" stroke-linecap="round" fill="none" stroke-width="8.5"/><circle cx="-3" cy="48" r="5"/></g></g>
        <rect x="-4.5" y="-135" width="9" height="12"/><circle cx="1" cy="-145" r="12"/><path d="M12 -145 l4 3 -4 3z"/>
        <circle cx="-8" cy="-152" r="7.5"/><path d="M-10 -150 Q0 -162 12 -152" stroke="#140a06" stroke-width="6" fill="none"/>
      </g></g>
    </g></g>
    ${Array.from({ length: 6 }, (_, i) => { // ptaki przelatują przez niebo, machając skrzydłami
      const y = 150 + (i % 3) * 55 + (i > 2 ? 30 : 0), dur = 34 + i * 5, beg = -i * 7, fl = (.5 + (i % 3) * .12).toFixed(2), sc = (.75 + (i % 2) * .35).toFixed(2);
      return `<g opacity=".65"><animateTransform attributeName="transform" type="translate" values="-160 0;1000 -30;2120 10" dur="${dur}s" begin="${beg}s" repeatCount="indefinite"/>
        <g transform="translate(0 ${y}) scale(${sc})"><path stroke="#1a0a10" stroke-width="4" fill="none" stroke-linecap="round" d="M-40 0 q20 -14 40 0 q20 -14 40 0">
          <animate attributeName="d" values="M-40 0 q20 -14 40 0 q20 -14 40 0;M-38 6 q18 4 38 -6 q20 10 38 6;M-40 0 q20 -14 40 0 q20 -14 40 0" dur="${fl}s" repeatCount="indefinite"/></path>
          <animateTransform attributeName="transform" type="translate" additive="sum" values="0 0;0 -8;0 0" dur="${(3 + i * .4).toFixed(1)}s" repeatCount="indefinite"/></g></g>`; }).join('')}
  </svg>`;
}


/* =====================================================================
   PROLOG — Kolegium Hartwell (Nowa Anglia, 1937)
   ===================================================================== */
function brooksSvg(x, y, s) {
  return `<g transform="translate(${x} ${y}) scale(${s})">
    <ellipse cx="0" cy="0" rx="60" ry="12" fill="#000" opacity=".25"/>
    <path d="M-30 -10 h26 v10 h-30z M6 -10 h26 l2 10 h-28z" fill="#2a1a10"/>
    <path d="M-28 -150 L-28 -12 H-5 L0 -124 L5 -12 H28 L28 -150z" fill="#6a5440"/>
    <path d="M-38 -262 Q0 -278 38 -262 L36 -140 H-36z" fill="#7a6248"/>${[-28, -14, 0, 14, 28].map(v => `<path d="M${v} -262 V-142" stroke="#6a5238" stroke-width="2" opacity=".6"/>`).join('')}
    <path d="M-14 -264 L0 -226 L14 -264" fill="#f0ece0"/><path d="M-10 -258 l10 6 10 -6 v10 l-10 -6 -10 6z" fill="#8a2a3a"/>
    <path d="M-38 -258 L-46 -170 M38 -258 L46 -176" stroke="#7a6248" stroke-width="22" stroke-linecap="round"/>
    <circle cx="-46" cy="-166" r="9" fill="#e8c0a0"/><circle cx="46" cy="-172" r="9" fill="#e8c0a0"/><rect x="38" y="-200" width="26" height="34" rx="2" fill="#3a5a8a" transform="rotate(10 50 -184)"/>
    <rect x="-8" y="-284" width="16" height="22" fill="#e8c0a0"/><ellipse cx="0" cy="-308" rx="24" ry="28" fill="#eec8a8"/>
    <path d="M-25 -312 Q-28 -340 -8 -342 M25 -312 Q28 -340 8 -342" stroke="#d8d8d0" stroke-width="9" fill="none" stroke-linecap="round"/><path d="M-10 -340 Q0 -346 10 -340" stroke="#e8e8e0" stroke-width="4" fill="none"/>
    <circle cx="-9" cy="-310" r="7.5" fill="none" stroke="#3a2a1a" stroke-width="2"/><circle cx="9" cy="-310" r="7.5" fill="none" stroke="#3a2a1a" stroke-width="2"/><path d="M-1.5 -310 h3" stroke="#3a2a1a" stroke-width="2"/>
    <g class="eyes"><circle cx="-9" cy="-310" r="2.4" fill="#2a1a10"/><circle cx="9" cy="-310" r="2.4" fill="#2a1a10"/></g>
    <path d="M-12 -294 q12 -6 24 0 q-12 5 -24 0z" fill="#d8d8d0"/>
    <g class="mouth" style="transform-box:fill-box;transform-origin:50% 50%"><path d="M-5 -287 h10" stroke="#8a4a3a" stroke-width="2.5"/></g>
  </g>`;
}
PORTRAIT.brooks = (e = 'n') => `<rect width="100" height="100" fill="#9a8ab0"/><path d="M8 100 Q12 74 50 72 Q88 74 92 100z" fill="#7a6248"/><path d="M42 74 L50 92 L58 74z" fill="#f0ece0"/><path d="M44 78 l6 4 6 -4 v6 l-6 -4 -6 4z" fill="#8a2a3a"/>
    <ellipse cx="50" cy="50" rx="21" ry="25" fill="#eec8a8"/><path d="M28 46 Q26 22 42 20 M72 46 Q74 22 58 20" stroke="#d8d8d0" stroke-width="8" fill="none" stroke-linecap="round"/>
    <circle cx="41" cy="48" r="7" fill="none" stroke="#3a2a1a" stroke-width="2"/><circle cx="59" cy="48" r="7" fill="none" stroke="#3a2a1a" stroke-width="2"/><circle cx="41" cy="48" r="2.3" fill="#2a1a10"/><circle cx="59" cy="48" r="2.3" fill="#2a1a10"/>
    <path d="M38 62 q12 -6 24 0 q-12 5 -24 0z" fill="#d8d8d0"/>${e === 'h' ? '<path d="M43 69 q7 5 14 0" stroke="#8a4a3a" stroke-width="2.5" fill="none"/>' : '<path d="M44 69 h12" stroke="#8a4a3a" stroke-width="2.5"/>'}`;

const studentRow = (y, n, x0, step, k) => Array.from({ length: n }, (_, i) => { const x = x0 + i * step + (i % 2) * 14, c = ['#3a2a20', '#2a2a3a', '#4a3020', '#2a3a2a'][i % 4];
  return `<g transform="translate(${x} ${y}) scale(${k})"><path d="M-40 0 Q-40 -60 0 -64 Q40 -60 40 0z" fill="${c}"/><circle cx="0" cy="-86" r="26" fill="${['#3a2414', '#c89a5a', '#1a1008', '#8a4a20'][i % 4]}"/></g>`; }).join('');

SCENES.college = function (F) {
  const bg = `<defs><linearGradient id="cWall" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#7a5434"/><stop offset="1" stop-color="#4e321c"/></linearGradient>
      <linearGradient id="cWin" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#a8c8e8"/><stop offset="1" stop-color="#f0d8b0"/></linearGradient></defs>
    <rect width="${W}" height="${H}" fill="url(#cWall)"/>
    ${[0, 1, 2, 3, 4, 5, 6, 7].map(i => `<rect x="${i * 240}" y="640" width="236" height="200" fill="#5a3a20" stroke="#3a2210" stroke-width="6"/>`).join('')}
    <!-- okna z jesiennym kampusem -->
    ${[60, 330].map(x => `<g><rect x="${x}" y="120" width="210" height="440" fill="url(#cWin)"/>${[0, 1, 2, 3].map(i => `<circle cx="${x + 30 + i * 55}" cy="${420 - (i % 2) * 40}" r="${60 + (i % 2) * 20}" fill="${['#d86a2a', '#e8a030', '#c8401a', '#e0902a'][i]}" opacity=".85"/>`).join('')}<path d="M${x} 340 H${x + 210} M${x + 105} 120 V560" stroke="#3a2210" stroke-width="10"/><rect x="${x}" y="120" width="210" height="440" fill="none" stroke="#3a2210" stroke-width="16"/></g>`).join('')}
    ${glow(270, 360, 520, 'gWarm', .35)}
    <!-- tablica -->
    <rect x="600" y="180" width="760" height="400" rx="6" fill="#2a3a30" stroke="#6a4a2a" stroke-width="18"/>
    <g stroke="#e8e8dc" stroke-width="4" fill="none" opacity=".85" stroke-linecap="round">
      <path d="M660 300 Q700 270 740 300 Q700 330 660 300Z"/><circle cx="700" cy="300" r="10"/><path d="M690 312 l-8 26 M708 312 q16 16 30 8"/>
      <path d="M800 260 v70 M780 280 h40 M800 260 a14 16 0 1 1 0.1 0"/>
      <path d="M880 330 l50 -70 50 70z M905 330 l25 -35 25 35"/>
      <path d="M1040 290 h120 M1060 270 l-20 20 20 20"/>
    </g>
    <text x="980" y="420" text-anchor="middle" font-family="Caveat, 'Alegreya Sans', cursive" font-size="44" fill="#e8e8dc" opacity=".85">Egipt — Nowe Państwo · XVIII dynastia</text>
    <text x="980" y="480" text-anchor="middle" font-family="Caveat, 'Alegreya Sans', cursive" font-size="34" fill="#e8e8dc" opacity=".7">„Archeologia to fakty, nie skarby”</text>
    <rect x="620" y="570" width="720" height="14" fill="#5a3a20"/>
    <!-- mapa Egiptu -->
    <g transform="translate(1420 210)"><rect width="230" height="320" fill="#e8d4a2" stroke="#6a4a2a" stroke-width="8"/><path d="M120 20 Q100 90 130 160 T120 300" stroke="#4a7aa8" stroke-width="8" fill="none"/><path d="M90 30 q30 -20 70 0" stroke="#4a7aa8" stroke-width="10" fill="none"/><circle cx="125" cy="230" r="8" fill="#b03020"/><text x="115" y="300" font-size="22" font-family="Cinzel,serif" fill="#3a2410" text-anchor="middle">AEGYPTUS</text></g>
    <!-- drzwi -->
    <g transform="translate(1700 380)"><rect width="170" height="460" fill="#3a2210"/><rect x="14" y="14" width="142" height="432" fill="#6a4426"/><rect x="30" y="40" width="110" height="160" fill="#5a3a20"/><rect x="30" y="240" width="110" height="180" fill="#5a3a20"/><circle cx="140" cy="250" r="9" fill="#d4a83a"/></g>
    <path d="M0 840 H${W} V${H} H0Z" fill="#6a4a2a"/>${Array.from({ length: 16 }, (_, i) => `<path d="M${i * 130} 840 L${i * 130 - 60} 1080" stroke="#5a3a20" stroke-width="4"/>`).join('')}
    <!-- katedra -->
    <g transform="translate(980 900)"><path d="M-80 0 L-60 -170 H60 L80 0Z" fill="#5a3418"/><path d="M-90 -170 H90 L80 -190 H-80Z" fill="#7a4c26"/><rect x="-40" y="-190" width="70" height="10" fill="#e8d6a0" transform="rotate(-6)"/></g>
    <rect width="${W}" height="${H}" fill="url(#pNoise)" opacity=".12" style="mix-blend-mode:multiply"/>`;
  const benches = `<path d="M0 1010 H${W} V1080 H0Z" fill="#4a2c16"/><path d="M0 1000 H${W} V1016 H0Z" fill="#6a4426"/>`;
  const fg = F.lectureDone ? benches : studentRow(1030, 9, 80, 220, 1.1) + benches;
  return { bg, fg };
};
SCENES.office = function (F) {
  const books = (x, y, w) => { let o = '', cx = x; let i = 0; while (cx < x + w - 20) { const bw = 16 + (i * 7) % 18, bh = 90 + (i * 13) % 40; o += `<rect x="${cx}" y="${y - bh}" width="${bw}" height="${bh}" fill="${['#8a2a20', '#2a4a6a', '#3a5a2a', '#6a4a20', '#5a2a4a', '#a8742a'][i % 6]}"/>`; cx += bw + 2; i++; } return o; };
  const bg = `<rect width="${W}" height="${H}" fill="#5e4028"/>
    <!-- regały -->
    <rect x="40" y="100" width="560" height="760" fill="#3a2410"/>${[260, 420, 580, 740].map(y => `${books(60, y, 520)}<rect x="40" y="${y}" width="560" height="16" fill="#6a4426"/>`).join('')}
    <g transform="translate(470 210)"><ellipse cx="0" cy="0" rx="34" ry="44" fill="#d4a83a"/><path d="M-34 -10 h68 v-30 q-34 -30 -68 0z" fill="#2a5a8a"/><circle cx="-12" cy="4" r="5" fill="#1a1008"/><circle cx="12" cy="4" r="5" fill="#1a1008"/></g>
    <!-- okno -->
    <rect x="760" y="170" width="360" height="420" fill="#a8c4d8"/><path d="M760 470 Q900 420 1120 460 V590 H760Z" fill="#7a8a5a"/><path d="M820 470 v-90 h40 v90 M980 460 v-120 h60 v120" fill="#9a7a5a"/>${[0, 1, 2].map(i => `<circle cx="${800 + i * 130}" cy="${430}" r="50" fill="#d8802a" opacity=".8"/>`).join('')}
    <path d="M760 380 H1120 M940 170 V590" stroke="#3a2210" stroke-width="12"/><rect x="760" y="170" width="360" height="420" fill="none" stroke="#3a2210" stroke-width="20"/>${glow(940, 380, 420, 'gWarm', .4)}
    <!-- dyplomy i mapa -->
    <rect x="1240" y="220" width="160" height="120" fill="#efe0b8" stroke="#8a6a3a" stroke-width="8"/><rect x="1430" y="200" width="300" height="200" fill="#e8d4a2" stroke="#6a4a2a" stroke-width="8"/><path d="M1460 300 q60 -60 120 -10 t110 -20" stroke="#b03020" stroke-width="4" stroke-dasharray="10 8" fill="none"/>
    <path d="M0 860 H${W} V${H} H0Z" fill="#4a2e18"/><rect x="200" y="900" width="900" height="150" rx="20" fill="#7a2a20" opacity=".55"/>
    <!-- biurko -->
    <g transform="translate(1250 700)"><rect x="0" y="0" width="520" height="40" fill="#6a3e1e"/><rect x="20" y="40" width="160" height="180" fill="#4e2c14"/><rect x="340" y="40" width="160" height="180" fill="#4e2c14"/>
      <rect x="60" y="-30" width="120" height="30" fill="#efe0b8" transform="rotate(-6 120 -15)"/><path d="M300 -80 v80 M280 -80 h40 l-10 -30 h-20z" stroke="#2a3a2a" stroke-width="6" fill="#2a5a3a"/>${glow(300, -60, 120, 'gWarm', .6)}<circle cx="420" cy="-34" r="34" fill="#d8d0c0"/><circle cx="410" cy="-40" r="7" fill="#2a1a10"/><circle cx="430" cy="-40" r="7" fill="#2a1a10"/></g>
    <!-- globus -->
    <g transform="translate(1140 860)"><path d="M-30 0 h60 l-10 -20 h-40z" fill="#5a3418"/><path d="M0 -20 v-30" stroke="#5a3418" stroke-width="8"/><circle cx="0" cy="-110" r="64" fill="#4a7aa8"/><path d="M-40 -150 q30 20 10 60 q30 10 40 40 M20 -170 q20 30 0 50" stroke="#8aa85a" stroke-width="16" fill="none"/><circle cx="0" cy="-110" r="70" fill="none" stroke="#c9a24a" stroke-width="6"/></g>
    <rect width="${W}" height="${H}" fill="url(#pNoise)" opacity=".12" style="mix-blend-mode:multiply"/>`;
  return { bg, fg: '<path d="M0 1080 V1040 Q200 1030 260 1080Z" fill="#2a1808"/>' };
};

/* ---------- Mapa podróży: samolot przez Atlantyk, samochód do Szkocji ---------- */
function travelMapSvg() {
  const plane = '<g><path d="M-26 0 L26 0 M-4 -22 L6 0 L-4 22 M-24 -8 L-20 0 L-24 8" stroke="#2a1a10" stroke-width="5" fill="none" stroke-linecap="round" stroke-linejoin="round"/><ellipse cx="2" cy="0" rx="26" ry="6" fill="#d8d0c0" stroke="#2a1a10" stroke-width="3"/></g>';
  const car = '<g><rect x="-20" y="-11" width="40" height="18" rx="5" fill="#56683a" stroke="#1a1008" stroke-width="3"/><circle cx="-11" cy="9" r="6" fill="#1a1008"/><circle cx="11" cy="9" r="6" fill="#1a1008"/></g>';
  const air = 'M330 480 C 640 220, 1000 200, 1352 470', road = 'M1352 470 C 1340 400, 1300 340, 1312 262';
  return `<svg viewBox="0 0 1920 1080" class="tmap" preserveAspectRatio="xMidYMid meet" role="img" aria-label="Mapa: lot samolotem z Ameryki do Londynu, potem jazda samochodem do Szkocji">
    <rect width="1920" height="1080" fill="#d8c08a"/><rect x="40" y="40" width="1840" height="1000" fill="#e8d4a2" stroke="#8a6a3a" stroke-width="6"/>
    ${Array.from({ length: 9 }, (_, i) => `<path d="M40 ${140 + i * 110} H1880" stroke="#b89a64" stroke-width="2" opacity=".5"/>`).join('')}${Array.from({ length: 15 }, (_, i) => `<path d="M${140 + i * 120} 40 V1040" stroke="#b89a64" stroke-width="2" opacity=".5"/>`).join('')}
    <path d="M40 40 H520 Q460 200 380 330 Q300 460 330 560 Q300 700 240 840 Q200 960 260 1040 H40Z" fill="#c8a870" stroke="#7a5a30" stroke-width="5"/>
    <path d="M1310 250 q-30 -60 0 -110 q40 -30 60 10 q-10 40 10 70 q30 60 20 130 q40 40 30 90 q-40 40 -110 30 q-20 -30 10 -60 q-40 -60 -20 -160z" fill="#c8a870" stroke="#7a5a30" stroke-width="5"/>
    <path d="M1200 300 q-40 -40 -10 -80 q40 0 50 40 q-10 40 -40 40z" fill="#c8a870" stroke="#7a5a30" stroke-width="5"/>
    <path d="M1880 260 Q1560 330 1500 520 Q1470 700 1560 820 Q1700 900 1880 880Z" fill="#c8a870" stroke="#7a5a30" stroke-width="5"/>
    <text x="760" y="620" font-family="Cinzel,serif" font-size="56" fill="#8a6a3a" opacity=".6" letter-spacing="14">OCEAN ATLANTYCKI</text>
    <circle cx="330" cy="480" r="12" fill="#b03020"/><text x="300" y="530" font-family="Cinzel,serif" font-size="30" fill="#3a2410" text-anchor="end">Boston</text>
    <circle cx="1352" cy="470" r="12" fill="#b03020"/><text x="1380" y="500" font-family="Cinzel,serif" font-size="30" fill="#3a2410">Londyn</text>
    <circle cx="1312" cy="262" r="12" fill="#b03020"/><text x="1340" y="250" font-family="Cinzel,serif" font-size="30" fill="#3a2410">Edynburg</text>
    <path d="${air}" stroke="#b03020" stroke-width="8" fill="none" stroke-dasharray="1400" stroke-dashoffset="1400"><animate attributeName="stroke-dashoffset" from="1400" to="0" dur="6s" fill="freeze"/></path>
    <g>${plane}<animateMotion dur="6s" fill="freeze" rotate="auto" path="${air}"/></g>
    <path d="${road}" stroke="#2a5a2a" stroke-width="8" fill="none" stroke-dasharray="20 12" opacity="0"><animate attributeName="opacity" from="0" to="1" begin="6.2s" dur=".4s" fill="freeze"/></path>
    <g opacity="0">${car}<animate attributeName="opacity" from="0" to="1" begin="6.2s" dur=".3s" fill="freeze"/><animateMotion begin="6.2s" dur="4s" fill="freeze" rotate="auto" path="${road}"/></g>
    <g transform="translate(1660 960)"><circle r="70" fill="none" stroke="#7a5a30" stroke-width="4"/><path d="M0 -60 L12 0 L0 60 L-12 0Z" fill="#7a5a30"/><text y="-78" text-anchor="middle" font-family="Cinzel,serif" font-size="26" fill="#3a2410">N</text></g>
  </svg>`;
}


/* ---------- Lot do Egiptu: Londyn → Marsylia → Rzym → Ateny → Aleksandria → Kair → Luksor ---------- */
function egyptDriveSvg() {
  // mapa Egiptu: dł. 26.5…39°, szer. 31.6…24.6°
  const P = ([lo, la]) => [Math.round((lo - 26.5) * 154), Math.round((31.6 - la) * 154)];
  const pl = pts => 'M' + pts.map(P).map(p => p.join(' ')).join(' L');
  const NILE = [[32.9, 24.0], [32.9, 24.6], [32.75, 25.3], [32.64, 25.69], [32.72, 26.16], [32.3, 26.25], [31.7, 26.55], [31.18, 27.18], [30.85, 27.7], [30.75, 28.1], [30.95, 28.7], [31.1, 29.07], [31.25, 30.05]];
  const DELTA = [[[31.25, 30.05], [31.0, 30.6], [30.4, 31.5]], [[31.25, 30.05], [31.4, 30.7], [31.8, 31.5]]];
  const RED = [[32.55, 29.95], [32.6, 29.4], [33.0, 28.6], [33.6, 27.6], [34.3, 26.1], [35.0, 24.6], [38.2, 24.6], [37.3, 25.4], [36.6, 26.0], [35.6, 27.4], [35.0, 28.2], [34.95, 29.5], [34.6, 28.6], [34.25, 27.75], [33.6, 28.3], [32.9, 29.4], [32.6, 29.9]];
  const SEA = [[26.5, 31.6], [26.5, 31.35], [29.0, 30.85], [30.0, 31.35], [31.0, 31.55], [32.3, 31.3], [33.5, 31.15], [34.3, 31.35], [34.9, 31.6]];
  const ROAD = [[31.25, 30.05], [31.1, 29.07], [30.75, 28.1], [31.18, 27.18], [31.7, 26.55], [32.3, 26.25], [32.72, 26.16], [32.64, 25.69], [32.6, 25.74]];
  const stops = [[[31.25, 30.05], 'Kair', 1, 0], [[31.1, 29.07], 'Bani Suwajf', -1, 1.4], [[30.75, 28.1], 'Al-Minja', -1, 2.8], [[31.18, 27.18], 'Asjut', -1, 4.2], [[32.72, 26.16], 'Kena', 1, 6.4], [[32.64, 25.69], 'Luksor', 1, 7.6], [[32.6, 25.74], 'Dolina Królów', -1, 8.6]];
  const road = (() => { const p = ROAD.map(P); let d = `M${p[0][0]} ${p[0][1]}`; for (let i = 1; i < p.length; i++) { const [x0, y0] = p[i - 1], [x1, y1] = p[i]; d += ` Q${Math.round((x0 + x1) / 2 + (y1 - y0) * .08)} ${Math.round((y0 + y1) / 2 - (x1 - x0) * .08)} ${x1} ${y1}`; } return d; })();
  // auto ekspedycji z góry: pudło, maska, koła, bagaż na dachu
  const car = '<g><rect x="-34" y="-20" width="12" height="9" rx="3" fill="#1a1410"/><rect x="-34" y="11" width="12" height="9" rx="3" fill="#1a1410"/><rect x="16" y="-20" width="12" height="9" rx="3" fill="#1a1410"/><rect x="16" y="11" width="12" height="9" rx="3" fill="#1a1410"/><rect x="-40" y="-15" width="76" height="30" rx="8" fill="#5a6a3a" stroke="#2a1a10" stroke-width="3"/><rect x="14" y="-13" width="22" height="26" rx="6" fill="#4a5a2e"/><rect x="-28" y="-11" width="30" height="22" rx="3" fill="#c8a868" stroke="#6a4a20" stroke-width="2"/><path d="M-22 -11 v22 M-10 -11 v22" stroke="#6a4a20" stroke-width="2"/><circle cx="38" cy="-9" r="3" fill="#ffe8a0"/><circle cx="38" cy="9" r="3" fill="#ffe8a0"/></g>';
  const tx = (x, y, t, size, op, ls, c = '#7a5a30') => `<text x="${x}" y="${y}" text-anchor="middle" font-family="Cinzel,serif" font-size="${size}" fill="${c}" opacity="${op}" letter-spacing="${ls}">${t}</text>`;
  const dust = Array.from({ length: 14 }, (_, i) => `<circle r="${6 + (i % 4) * 3}" fill="#e8d4a2" opacity=".0"><animateMotion dur="9s" begin="${(i * .07).toFixed(2)}s" fill="freeze" path="${road}"/><animate attributeName="opacity" values="0;.55;0" dur="1.1s" begin="${(i * .55).toFixed(2)}s" repeatCount="indefinite"/></circle>`).join('');
  return `<svg viewBox="0 0 1920 1080" class="tmap" preserveAspectRatio="xMidYMid slice" role="img" aria-label="Mapa: przejazd samochodem z Kairu wzdłuż Nilu do Luksoru i Doliny Królów">
    <rect width="1920" height="1080" fill="#e4cf98"/>
    ${Array.from({ length: 11 }, (_, i) => `<path d="M0 ${i * 108} H1920" stroke="#9a8050" stroke-width="2" opacity=".25"/>`).join('')}${Array.from({ length: 17 }, (_, i) => `<path d="M${i * 120} 0 V1080" stroke="#9a8050" stroke-width="2" opacity=".25"/>`).join('')}
    ${Array.from({ length: 26 }, (_, i) => `<path d="M${(i * 271) % 1800 + 60} ${(i * 397) % 900 + 120} q14 -10 28 0 q14 -10 28 0" stroke="#c0a060" stroke-width="3" fill="none" opacity=".6"/>`).join('')}
    <path d="${pl(SEA)}Z" fill="#a9bec6" stroke="#7a5a30" stroke-width="4" stroke-linejoin="round"/>
    <path d="${pl(RED)}Z" fill="#a9bec6" stroke="#7a5a30" stroke-width="4" stroke-linejoin="round"/>
    <path d="${pl(NILE)}" stroke="#8ab070" stroke-width="44" fill="none" stroke-linejoin="round" stroke-linecap="round" opacity=".55"/>
    ${DELTA.map(d => `<path d="${pl(d)}" stroke="#8ab070" stroke-width="30" fill="none" stroke-linecap="round" opacity=".5"/>`).join('')}
    <path d="${pl(NILE)}" stroke="#4a7aa8" stroke-width="9" fill="none" stroke-linejoin="round"/>${DELTA.map(d => `<path d="${pl(d)}" stroke="#4a7aa8" stroke-width="6" fill="none"/>`).join('')}
    ${tx(900, 120, 'MORZE ŚRÓDZIEMNE', 36, .7, 10, '#4a6a7a')}${tx(1400, 850, 'MORZE', 30, .7, 8, '#4a6a7a')}${tx(1400, 886, 'CZERWONE', 30, .7, 8, '#4a6a7a')}${tx(1130, 300, 'SYNAJ', 30, .5, 10)}${tx(1660, 420, 'ARABIA', 34, .5, 12)}
    ${tx(420, 640, 'PUSTYNIA ZACHODNIA', 40, .55, 12)}${tx(960, 600, 'PUSTYNIA', 30, .5, 10)}${tx(960, 636, 'WSCHODNIA', 30, .5, 10)}${tx(790, 330, 'NIL', 30, .7, 8, '#3a5a88')}
    <path d="${road}" stroke="#8a2a1a" stroke-width="7" fill="none" stroke-linecap="round" stroke-dasharray="14 10" opacity=".35"/>
    <path d="${road}" pathLength="1" stroke="#b03020" stroke-width="8" fill="none" stroke-dasharray="1 1" stroke-dashoffset="1"><animate attributeName="stroke-dashoffset" from="1" to="0" dur="9s" fill="freeze"/></path>
    ${stops.map(([c, n, side, t]) => { const [x, y] = P(c); return `<g opacity="0"><animate attributeName="opacity" from="0" to="1" begin="${t}s" dur=".4s" fill="freeze"/><circle cx="${x}" cy="${y}" r="11" fill="#b03020" stroke="#fff4d8" stroke-width="3"/><text x="${x + side * 22}" y="${y + 10}" text-anchor="${side > 0 ? 'start' : 'end'}" font-family="Cinzel,serif" font-size="30" font-weight="700" fill="#2a1a0a" stroke="#f0e0b8" stroke-width="6" paint-order="stroke">${n}</text></g>`; }).join('')}
    ${dust}
    <g>${car}<animateMotion dur="9s" fill="freeze" rotate="auto" path="${road}"/></g>
    <g transform="translate(1800 140)"><circle r="64" fill="#e8d4a2" stroke="#7a5a30" stroke-width="4"/><path d="M0 -54 L11 0 L0 54 L-11 0Z" fill="#7a5a30"/><text y="-72" text-anchor="middle" font-family="Cinzel,serif" font-size="26" fill="#3a2410">N</text></g>
  </svg>`;
}
function egyptFlightSvg() {
  // odwzorowanie walcowe: dł. −12…38°, szer. 56…23°
  const P = ([lo, la]) => [Math.round((lo + 12) * 38.4), Math.round((56 - la) * 32.7)];
  const poly = pts => 'M' + pts.map(P).map(p => p.join(' ')).join(' L') + 'Z';
  const LAND = [
    [[-5.6, 36], [-4.4, 36.7], [-2.2, 36.7], [-0.3, 39.4], [2.2, 41.4], [3.1, 42.7], [5.4, 43.3], [8.9, 44.4], [10.3, 43.5], [12.3, 41.7], [14.3, 40.8], [15.6, 40], [15.6, 38], [16.6, 38.4], [17.1, 39], [16.5, 39.7], [17.2, 40.5], [18.5, 40.1], [18.4, 40.6], [16, 41.5], [13.6, 43.6], [12.3, 44.9], [13.7, 45.7], [15.2, 44.3], [19.4, 41.8], [19.4, 40.3], [21, 38.4], [21.6, 36.8], [22.9, 36.4], [23.2, 38.1], [24, 38.2], [22.9, 40.5], [26, 40.8], [26.6, 40.4], [29, 41], [26.3, 40], [27.3, 37.5], [28.3, 36.7], [30.6, 36.8], [34.6, 36.8], [36.2, 36.6], [38, 36.6], [38, 56], [8.6, 56], [8.6, 53.9], [4, 51.4], [1.6, 50.1], [-1.5, 48.7], [-4.7, 48.4], [-1.2, 46.2], [-1.8, 43.4], [-9.3, 43.2], [-8.9, 42.5], [-9.5, 38.7], [-8.9, 37]],
    [[35.9, 35.6], [35.6, 34.3], [35, 33], [34.6, 32], [34.2, 31.3], [32.3, 31.3], [30, 31.4], [29, 30.9], [25.2, 31.6], [23, 32.6], [20.1, 32.2], [20, 30.9], [19, 30.3], [15.6, 31.5], [14, 32.8], [11.5, 33.2], [10.1, 34], [11.1, 35.2], [10.2, 37.2], [9.5, 37.3], [3, 36.8], [-1, 35.6], [-5.9, 35.8], [-6.9, 34], [-9.6, 30.4], [-12, 28], [-12, 23], [38, 23], [38, 35.6]],
    [[-5.7, 50.1], [-3, 50.7], [1.4, 51.2], [1.7, 52.7], [0.3, 53.5], [-0.1, 54.5], [-1.6, 55.6], [-2, 56.5], [-5, 56.5], [-5, 55], [-3.2, 54.8], [-3.3, 54], [-3, 53.4], [-4.6, 53.3], [-4.2, 52.8], [-5.3, 51.8], [-3, 51.5], [-4.2, 51.2]],
    [[-6, 52.2], [-6, 54], [-5.6, 54.6], [-6.5, 55.3], [-8.2, 55.2], [-10, 54.2], [-9.8, 53.4], [-10.3, 51.9], [-9.5, 51.5], [-8, 51.8]],
    [[9.4, 43], [9.6, 42.2], [9.2, 41.4], [8.6, 41.7], [8.6, 42.6]], [[9.2, 41.2], [9.8, 40.5], [9.6, 39.1], [8.4, 38.9], [8.4, 40.6]],
    [[12.4, 38.1], [15.6, 38.3], [15.1, 36.7], [12.4, 37.6]], [[23.5, 35.5], [26.3, 35.3], [26, 35], [23.6, 35.2]], [[32.3, 35], [34.6, 35.7], [33.9, 34.9], [32.9, 34.6]]
  ];
  const SEA = [[[28, 41.6], [28.6, 43.5], [30, 45.5], [33.5, 46], [36.5, 45.3], [38, 44.5], [38, 41], [35, 42], [31, 41.2], [29.1, 41.2]],
    [[32.55, 29.95], [32.8, 29.3], [33.6, 27.7], [34.6, 26], [35.6, 23], [38, 23], [38, 24.5], [36.6, 26.1], [35.2, 28.2], [34.9, 29.5], [34.4, 28], [33.9, 27.6], [33.2, 28.6]]];
  const NILE = [[32.9, 23], [32.9, 24], [32.6, 25.7], [31.5, 26.5], [30.8, 28], [31.3, 29], [31.2, 30], [30.6, 31.4]];
  const stops = [[[-0.1, 51.5], 'Londyn', 1], [[5.4, 43.3], 'Marsylia', -1], [[12.5, 41.9], 'Rzym', 1], [[23.7, 38], 'Ateny', -1], [[29.9, 31.2], 'Aleksandria', -1], [[31.2, 30], 'Kair', 1]].map(([c, n, side]) => [...P(c), n, side]);
  let route = `M${stops[0][0]} ${stops[0][1]}`;
  for (let i = 1; i < stops.length; i++) { const [x0, y0] = stops[i - 1], [x1, y1] = stops[i]; route += ` Q${Math.round((x0 + x1) / 2 + (y1 - y0) * .18)} ${Math.round((y0 + y1) / 2 - (x1 - x0) * .18)} ${x1} ${y1}`; }
  const plane = '<g><path d="M-30 0 L30 0" stroke="#2a1a10" stroke-width="6" stroke-linecap="round"/><path d="M-4 -30 L8 0 L-4 30" stroke="#2a1a10" stroke-width="7" fill="none" stroke-linejoin="round"/><path d="M-26 -10 L-22 0 L-26 10" stroke="#2a1a10" stroke-width="5" fill="none"/><ellipse cx="2" cy="0" rx="30" ry="7" fill="#d8d0c0" stroke="#2a1a10" stroke-width="3"/></g>';
  const tx = (x, y, t, size, op, ls) => `<text x="${x}" y="${y}" text-anchor="middle" font-family="Cinzel,serif" font-size="${size}" fill="#4a6a7a" opacity="${op}" letter-spacing="${ls}">${t}</text>`;
  return `<svg viewBox="0 0 1920 1080" class="tmap" preserveAspectRatio="xMidYMid slice" role="img" aria-label="Mapa: lot z Londynu przez Marsylię, Rzym, Ateny i Aleksandrię do Kairu">
    <rect width="1920" height="1080" fill="#a9bec6"/>
    ${Array.from({ length: 11 }, (_, i) => `<path d="M0 ${i * 108} H1920" stroke="#6a7a80" stroke-width="2" opacity=".3"/>`).join('')}${Array.from({ length: 17 }, (_, i) => `<path d="M${i * 120} 0 V1080" stroke="#6a7a80" stroke-width="2" opacity=".3"/>`).join('')}
    <g fill="#dcc690" stroke="#7a5a30" stroke-width="4" stroke-linejoin="round">${LAND.map(l => `<path d="${poly(l)}"/>`).join('')}</g>
    <g fill="#a9bec6" stroke="#7a5a30" stroke-width="4" stroke-linejoin="round">${SEA.map(l => `<path d="${poly(l)}"/>`).join('')}</g>
    <path d="M${NILE.map(P).map(p => p.join(' ')).join(' L')}" stroke="#4a7aa8" stroke-width="7" fill="none" stroke-linejoin="round"/>
    ${tx(1060, 700, 'MORZE ŚRÓDZIEMNE', 42, .7, 12)}${tx(160, 600, 'ATLANTYK', 36, .6, 10)}
    <text x="1500" y="980" text-anchor="middle" font-family="Cinzel,serif" font-size="44" fill="#7a5a30" opacity=".6" letter-spacing="14">EGIPT</text>
    <path d="${route}" stroke="#b03020" stroke-width="8" fill="none" stroke-linecap="round" stroke-dasharray="2600" stroke-dashoffset="2600"><animate attributeName="stroke-dashoffset" from="2600" to="0" dur="9s" fill="freeze"/></path>
    ${stops.map(([x, y, n, side], i) => `<g opacity="0"><animate attributeName="opacity" from="0" to="1" begin="${(i * 1.4).toFixed(2)}s" dur=".4s" fill="freeze"/><circle cx="${x}" cy="${y}" r="12" fill="#b03020" stroke="#fff4d8" stroke-width="3"/><text x="${x + side * 24}" y="${y + 10}" text-anchor="${side > 0 ? 'start' : 'end'}" font-family="Cinzel,serif" font-size="32" font-weight="700" fill="#2a1a0a" stroke="#f0e0b8" stroke-width="6" paint-order="stroke">${n}</text></g>`).join('')}
    <g>${plane}<animateMotion dur="9s" fill="freeze" rotate="auto" path="${route}"/></g>
    <g transform="translate(1800 140)"><circle r="64" fill="#e8d4a2" stroke="#7a5a30" stroke-width="4"/><path d="M0 -54 L11 0 L0 54 L-11 0Z" fill="#7a5a30"/><text y="-72" text-anchor="middle" font-family="Cinzel,serif" font-size="26" fill="#3a2410">N</text></g>
  </svg>`;
}
