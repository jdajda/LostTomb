/* =====================================================================
   Grafika części 0 — „Trzy papirusy”: Edynburg, gabinet Longhorna,
   szpital, Muzeum Brytyjskie (fasada, nocna galeria-panorama, pokój
   kustosza, tajny gabinet), ulica za muzeum, doki nad Tamizą.
   ===================================================================== */

/* ---------- pędzle ---------- */
const rainSvg = (w = 1920, op = .5) => `<g class="rain" opacity="${op}"><g class="rainIn">${Array.from({ length: Math.round(w / 14) }, (_, i) => { const x = (i * 97) % (w + 200) - 100, y = (i * 173) % 1080; return `<path d="M${x} ${y} l-14 42" stroke="#c8d4e0" stroke-width="2"/><path d="M${x} ${y - 1080} l-14 42" stroke="#c8d4e0" stroke-width="2"/>`; }).join('')}</g></g>`;
const lightning = w => `<rect class="lightning" width="${w}" height="1080" fill="#e8f0ff"/>`;
const vignette = (w = 1920, op = .55) => `<rect width="${w}" height="1080" fill="url(#vig0)" opacity="${op}"/>`;
const defs0 = `<defs><radialGradient id="vig0" cx="50%" cy="50%" r="75%"><stop offset=".55" stop-color="#000" stop-opacity="0"/><stop offset="1" stop-color="#000" stop-opacity=".9"/></radialGradient>
  <linearGradient id="nightSky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#0a0e1a"/><stop offset="1" stop-color="#26324a"/></linearGradient>
  <linearGradient id="duskSky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#3a3a6a"/><stop offset=".6" stop-color="#c07a6a"/><stop offset="1" stop-color="#f0b080"/></linearGradient>
  <linearGradient id="wetStone" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#2a2e36"/><stop offset="1" stop-color="#14161c"/></linearGradient>
  <radialGradient id="gLampY"><stop offset="0" stop-color="#ffe0a0" stop-opacity=".85"/><stop offset="1" stop-color="#ffd080" stop-opacity="0"/></radialGradient>
  <radialGradient id="gFire"><stop offset="0" stop-color="#ffb060" stop-opacity=".8"/><stop offset="1" stop-color="#ff7020" stop-opacity="0"/></radialGradient>
  <radialGradient id="gMoon"><stop offset="0" stop-color="#c8d8ff" stop-opacity=".55"/><stop offset="1" stop-color="#a0b8e8" stop-opacity="0"/></radialGradient></defs>`;
const gasLamp = (x, y) => `<g><circle cx="${x}" cy="${y - 300}" r="190" fill="url(#gLampY)" class="glowpulse"/><path d="M${x - 6} ${y} V${y - 290}" stroke="#14161a" stroke-width="12"/><path d="M${x - 26} ${y - 290} h52 l-10 -46 h-32z" fill="#ffe6a8" stroke="#14161a" stroke-width="6"/><path d="M${x - 32} ${y - 338} h64 l-32 -22z" fill="#14161a"/><path d="M${x - 16} ${y} h32" stroke="#14161a" stroke-width="10"/></g>`;
const puddle = (x, y, w, refl = '#ffe0a0') => `<ellipse cx="${x}" cy="${y}" rx="${w}" ry="${w * .16}" fill="#3a4658" opacity=".8"/><ellipse cx="${x}" cy="${y}" rx="${w * .3}" ry="${w * .05}" fill="${refl}" opacity=".35"/>`;
const books0 = (x, y, w, h) => { let o = '', cx = x, i = 0; while (cx < x + w - 14) { const bw = 12 + (i * 7) % 14, bh = h - (i * 13) % 26; o += `<rect x="${cx}" y="${y - bh}" width="${bw}" height="${bh}" fill="${['#6a2a20', '#2a3a5a', '#3a4a2a', '#5a4020', '#4a2a3a', '#7a5a2a'][i % 6]}"/>`; cx += bw + 2; i++; } return o; };

/* ---------- postacie ---------- */
function longhornSvg(x, y, s, f = {}) {
  return `<g transform="translate(${x} ${y}) scale(${s})">
    <ellipse cx="0" cy="0" rx="60" ry="12" fill="#000" opacity=".28"/>
    <path d="M-30 -10 h26 v10 h-30z M6 -10 h26 l2 10 h-28z" fill="#2a1a10"/>
    <path d="M-28 -150 L-28 -12 H-5 L0 -124 L5 -12 H28 L28 -150z" fill="#3e4a3a"/>
    <path d="M-42 -264 Q0 -280 42 -264 L48 -120 Q0 -110 -48 -120z" fill="#7a2a2a"/><path d="M-6 -262 L-10 -122 M6 -262 L10 -122" stroke="#5a1a1a" stroke-width="3"/>
    <path d="M-14 -264 L0 -232 L14 -264" fill="#efe8d8"/><path d="M-36 -176 h72" stroke="#d4a83a" stroke-width="5"/>
    <path d="M-42 -258 L-50 -168 M42 -258 L52 -176" stroke="#7a2a2a" stroke-width="24" stroke-linecap="round"/>
    <circle cx="-50" cy="-162" r="10" fill="#e8c0a0"/><circle cx="52" cy="-170" r="10" fill="#e8c0a0"/>
    <path d="M54 -172 l26 -10" stroke="#5a3418" stroke-width="6" stroke-linecap="round"/><path d="M78 -190 h14 v14 h-14z" fill="#5a3418"/>
    <rect x="-8" y="-284" width="16" height="22" fill="#e8c0a0"/><ellipse cx="0" cy="-310" rx="25" ry="29" fill="#eec8a8"/>
    <path d="M-22 -300 Q-24 -262 0 -250 Q24 -262 22 -300 Q12 -284 0 -286 Q-12 -284 -22 -300z" fill="#e0e0dc"/>
    <path d="M-26 -316 Q-26 -346 0 -346 Q26 -346 26 -316 Q14 -330 0 -330 Q-14 -330 -26 -316z" fill="#e8e8e4"/>
    ${f.bandage ? '<path d="M-27 -330 Q0 -350 27 -330 v12 Q0 -338 -27 -318z" fill="#f8f8f4" stroke="#c8c8c0" stroke-width="2"/>' : '<g><circle cx="-10" cy="-338" r="7" fill="none" stroke="#3a2a1a" stroke-width="2"/><circle cx="10" cy="-338" r="7" fill="none" stroke="#3a2a1a" stroke-width="2"/></g>'}
    <g class="eyes"><circle cx="-9" cy="-312" r="2.6" fill="#2a1a10"/><circle cx="9" cy="-312" r="2.6" fill="#2a1a10"/></g>
    <path d="M-16 -320 q7 -5 14 0 M2 -320 q7 -5 14 0" stroke="#d8d8d0" stroke-width="4" fill="none"/>
    <g class="mouth" style="transform-box:fill-box;transform-origin:50% 50%"><path d="M-6 -292 h12" stroke="#8a4a3a" stroke-width="2.5"/></g>
  </g>`;
}
function longhornBedSvg(x, y, s) {
  return `<g transform="translate(${x} ${y}) scale(${s})">
    <rect x="-200" y="-110" width="400" height="90" rx="10" fill="#e8ecf0" stroke="#9aa4ae" stroke-width="4"/><path d="M-200 -20 V60 M200 -20 V60 M-210 -150 V60 M210 -100 V60" stroke="#8a949e" stroke-width="10"/>
    <path d="M-210 -150 h40" stroke="#8a949e" stroke-width="10"/>
    <rect x="-180" y="-150" width="110" height="48" rx="20" fill="#f8f8f8"/>
    <path d="M-80 -118 Q60 -150 196 -120 V-96 H-80z" fill="#c8d0dc"/>
    <ellipse cx="-122" cy="-150" rx="26" ry="28" fill="#eec8a8"/><path d="M-148 -166 Q-122 -190 -96 -166 v12 Q-122 -178 -148 -154z" fill="#f8f8f4" stroke="#c8c8c0" stroke-width="2"/>
    <path d="M-142 -142 Q-140 -112 -122 -110 Q-104 -112 -102 -142 Q-112 -128 -122 -130 Q-132 -128 -142 -142z" fill="#e0e0dc"/>
    <g class="eyes"><circle cx="-130" cy="-152" r="2.5" fill="#2a1a10"/><circle cx="-114" cy="-152" r="2.5" fill="#2a1a10"/></g>
    <g class="mouth" style="transform-box:fill-box;transform-origin:50% 50%"><path d="M-128 -136 h12" stroke="#8a4a3a" stroke-width="2.5"/></g>
    <path d="M-60 -126 q30 -8 60 0" stroke="#7a2a2a" stroke-width="14" stroke-linecap="round"/><circle cx="6" cy="-126" r="9" fill="#e8c0a0"/>
  </g>`;
}
function nurseSvg(x, y, s) {
  return `<g transform="translate(${x} ${y}) scale(${s})">
    <ellipse cx="0" cy="0" rx="50" ry="10" fill="#000" opacity=".25"/>
    <path d="M-16 -100 V-6 M16 -100 V-6" stroke="#e8e0d4" stroke-width="16"/><path d="M-24 -8 h18 v8 h-20z M6 -8 h18 l2 8 h-20z" fill="#2a2a2a"/>
    <path d="M-34 -262 Q0 -274 34 -262 L46 -100 H-46z" fill="#4a6a9a"/><path d="M-26 -240 H26 L34 -100 H-34z" fill="#f8f8f4"/>
    <path d="M-34 -256 L-42 -170 M34 -256 L42 -170" stroke="#4a6a9a" stroke-width="18" stroke-linecap="round"/><circle cx="-42" cy="-164" r="8" fill="#eec8a8"/><circle cx="42" cy="-164" r="8" fill="#eec8a8"/>
    <rect x="-7" y="-282" width="14" height="20" fill="#eec8a8"/><ellipse cx="0" cy="-304" rx="22" ry="25" fill="#f2d0b0"/>
    <path d="M-23 -306 Q-24 -332 0 -332 Q24 -332 23 -306 Q12 -318 0 -316 Q-12 -318 -23 -306z" fill="#6a4020"/>
    <path d="M-28 -326 Q0 -350 28 -326 L22 -316 H-22z" fill="#fff"/><path d="M-5 -336 h10 M0 -341 v10" stroke="#c02020" stroke-width="3"/>
    <g class="eyes"><circle cx="-8" cy="-304" r="2.3" fill="#2a1a10"/><circle cx="8" cy="-304" r="2.3" fill="#2a1a10"/></g>
    <g class="mouth" style="transform-box:fill-box;transform-origin:50% 50%"><path d="M-5 -290 q5 3 10 0" stroke="#a84a4a" stroke-width="2.5" fill="none"/></g>
  </g>`;
}
function guardSvg(x, y, s) {
  return `<g transform="translate(${x} ${y}) scale(${s})">
    <ellipse cx="0" cy="0" rx="58" ry="11" fill="#000" opacity=".28"/>
    <path d="M-30 -10 h26 v10 h-30z M6 -10 h26 l2 10 h-28z" fill="#101010"/>
    <path d="M-28 -150 L-28 -12 H-5 L0 -124 L5 -12 H28 L28 -150z" fill="#1e2436"/><path d="M-22 -150 V-14 M22 -150 V-14" stroke="#c0a040" stroke-width="2"/>
    <path d="M-38 -264 Q0 -278 38 -264 L36 -140 H-36z" fill="#242c44"/>${[-196, -176, -156].map(v => `<circle cx="0" cy="${v}" r="3.5" fill="#d4b04a"/>`).join('')}
    <path d="M-38 -258 L-44 -170 M38 -258 L44 -170" stroke="#242c44" stroke-width="20" stroke-linecap="round"/><circle cx="-44" cy="-164" r="9" fill="#e0b494"/><circle cx="44" cy="-164" r="9" fill="#e0b494"/>
    <rect x="-8" y="-282" width="16" height="20" fill="#e0b494"/><ellipse cx="0" cy="-304" rx="23" ry="26" fill="#e8c0a0"/>
    <path d="M-14 -290 q14 6 28 0" stroke="#7a5a3a" stroke-width="5" fill="none"/>
    <path d="M-30 -318 Q0 -346 30 -318 L28 -310 H-28z" fill="#1a2034"/><rect x="-34" y="-314" width="68" height="8" rx="3" fill="#0e121e"/><circle cx="0" cy="-326" r="5" fill="#d4b04a"/>
    <g class="eyes"><circle cx="-8" cy="-302" r="2.4" fill="#2a1a10"/><circle cx="8" cy="-302" r="2.4" fill="#2a1a10"/></g>
    <g class="mouth" style="transform-box:fill-box;transform-origin:50% 50%"><path d="M-5 -282 h10" stroke="#7a3a2a" stroke-width="2.5"/></g>
  </g>`;
}
function thugSvg(x, y, s, f = {}) {
  // f.arm = [x, y] — koniec przedniego ramienia (barki w punkcie 40,-258), f.weapon = 'club' | 'knife'
  const ae = f.gun ? [86, -214] : f.arm || [46, -166], ang = Math.atan2(ae[1] + 258, ae[0] - 40);
  const wpn = !f.weapon ? '' : f.weapon === 'club'
    ? `<path d="M${ae[0]} ${ae[1]} l${Math.cos(ang - .9) * 78} ${Math.sin(ang - .9) * 78}" stroke="#5a3418" stroke-width="13" stroke-linecap="round"/>`
    : `<path d="M${ae[0]} ${ae[1]} l${Math.cos(ang - .3) * 40} ${Math.sin(ang - .3) * 40}" stroke="#d8dce0" stroke-width="6" stroke-linecap="round"/><path d="M${ae[0]} ${ae[1]} l${Math.cos(ang - .3) * -10} ${Math.sin(ang - .3) * -10}" stroke="#3a2a1a" stroke-width="8"/>`;
  return `<g transform="translate(${x} ${y}) scale(${s})">
    <ellipse cx="0" cy="0" rx="58" ry="11" fill="#000" opacity=".3"/>
    <path d="M-30 -10 h26 v10 h-30z M6 -10 h26 l2 10 h-28z" fill="#0a0a0a"/><path d="M-26 -90 V-12 M20 -90 V-12" stroke="#22222a" stroke-width="20"/>
    <path d="M-40 -266 Q0 -280 40 -266 L50 -80 H-50z" fill="#3a3c42"/><path d="M0 -264 V-84" stroke="#2a2c30" stroke-width="3"/><path d="M-14 -266 L0 -236 L14 -266" fill="#1a1a1e"/>
    <path d="M-40 -258 L-46 -166 M40 -258 L${ae[0]} ${ae[1]}" stroke="#3a3c42" stroke-width="22" stroke-linecap="round"/><circle cx="-46" cy="-160" r="9" fill="#d8b090"/>
    ${f.gun ? '<circle cx="90" cy="-216" r="9" fill="#d8b090"/><path d="M90 -224 h30 v8 h-22 v10 h-8z" fill="#1a1a1a"/>' : `${wpn}<circle cx="${ae[0]}" cy="${ae[1] + 6}" r="9" fill="#d8b090"/>`}
    ${f.lamp ? '<g transform="translate(-46 -150)"><rect x="-8" y="0" width="16" height="26" fill="#2a2a2a"/><circle cx="0" cy="28" r="8" fill="#fff4c0"/></g>' : ''}
    <rect x="-8" y="-284" width="16" height="20" fill="#d8b090"/><ellipse cx="0" cy="-304" rx="23" ry="26" fill="#e0b898"/>
    <path d="M-44 -320 Q0 -312 44 -320 Q0 -330 -44 -320z" fill="#18181c"/><path d="M-24 -322 Q-24 -352 0 -354 Q24 -352 24 -322z" fill="#24242a"/><path d="M-24 -330 h48" stroke="#0e0e10" stroke-width="5"/>
    <g class="eyes"><circle cx="-8" cy="-304" r="2.4" fill="#1a0a0a"/><circle cx="8" cy="-304" r="2.4" fill="#1a0a0a"/></g><path d="M-14 -312 l10 3 M14 -312 l-10 3" stroke="#3a2a1a" stroke-width="3"/>
    <g class="mouth" style="transform-box:fill-box;transform-origin:50% 50%"><path d="M-6 -284 h12" stroke="#6a3a2a" stroke-width="2.5"/></g>
  </g>`;
}
// zamaskowany napastnik leżący na podłodze (po walce)
const thugDownSvg = (x, y, s) => `<g transform="translate(${x} ${y}) scale(${s})"><ellipse cx="0" cy="6" rx="150" ry="16" fill="#000" opacity=".3"/><path d="M-120 -30 h200 q20 0 20 20 v20 h-220z" fill="#1a1a1e"/><path d="M80 -24 h60 v28 h-60z" fill="#1a1a1e"/><circle cx="-140" cy="-10" r="26" fill="#0c0c0e"/><path d="M-158 -14 h22" stroke="#e0b898" stroke-width="5"/><text x="-150" y="-50" font-size="34" fill="#ffe08a">✶</text></g>`;

Object.assign(PORTRAIT, {
  longhorn: (e = 'n') => `<rect width="100" height="100" fill="#7a8a6a"/><path d="M8 100 Q12 72 50 70 Q88 72 92 100z" fill="#7a2a2a"/><path d="M42 72 L50 88 L58 72z" fill="#efe8d8"/>
    <ellipse cx="50" cy="44" rx="21" ry="25" fill="#eec8a8"/><path d="M30 52 Q32 80 50 82 Q68 80 70 52 Q60 64 50 62 Q40 64 30 52z" fill="#e0e0dc"/><path d="M28 40 Q28 14 50 14 Q72 14 72 40 Q62 26 50 26 Q38 26 28 40z" fill="#e8e8e4"/>
    <circle cx="42" cy="42" r="2.4" fill="#2a1a10"/><circle cx="58" cy="42" r="2.4" fill="#2a1a10"/><path d="M34 36 q6 -4 12 0 M54 36 q6 -4 12 0" stroke="#d8d8d0" stroke-width="3" fill="none"/>
    ${e === 'h' ? '<path d="M43 58 q7 5 14 0" stroke="#8a4a3a" stroke-width="2.5" fill="none"/>' : e === 'f' ? '<ellipse cx="50" cy="59" rx="5" ry="4" fill="#5a2a1a"/>' : '<path d="M44 58 h12" stroke="#8a4a3a" stroke-width="2.5"/>'}
    ${e === 'w' ? '<path d="M30 20 Q50 6 70 20 v8 Q50 14 30 28z" fill="#f8f8f4" stroke="#c8c8c0"/>' : '<circle cx="41" cy="20" r="6" fill="none" stroke="#3a2a1a" stroke-width="2"/><circle cx="59" cy="20" r="6" fill="none" stroke="#3a2a1a" stroke-width="2"/>'}`,
  guard: (e = 'n') => `<rect width="100" height="100" fill="#6a7a9a"/><path d="M8 100 Q12 74 50 72 Q88 74 92 100z" fill="#242c44"/><circle cx="50" cy="86" r="3" fill="#d4b04a"/>
    <ellipse cx="50" cy="50" rx="21" ry="24" fill="#e8c0a0"/><path d="M38 62 q12 5 24 0" stroke="#7a5a3a" stroke-width="4" fill="none"/><circle cx="42" cy="48" r="2.4" fill="#2a1a10"/><circle cx="58" cy="48" r="2.4" fill="#2a1a10"/>
    <path d="M26 36 Q50 8 74 36 L72 42 H28z" fill="#1a2034"/><rect x="22" y="38" width="56" height="7" rx="3" fill="#0e121e"/><circle cx="50" cy="26" r="4" fill="#d4b04a"/>${e === 'f' ? '<ellipse cx="50" cy="68" rx="4" ry="3" fill="#5a2a1a"/>' : '<path d="M45 69 h10" stroke="#7a3a2a" stroke-width="2.5"/>'}`,
  nurse: (e = 'n') => `<rect width="100" height="100" fill="#a8b8d0"/><path d="M10 100 Q14 74 50 72 Q86 74 90 100z" fill="#4a6a9a"/><path d="M34 76 H66 L70 100 H30z" fill="#f8f8f4"/>
    <ellipse cx="50" cy="50" rx="20" ry="23" fill="#f2d0b0"/><path d="M29 48 Q28 24 50 24 Q72 24 71 48 Q62 34 50 36 Q38 34 29 48z" fill="#6a4020"/><path d="M26 30 Q50 6 74 30 L68 38 H32z" fill="#fff"/><path d="M45 20 h10 M50 15 v10" stroke="#c02020" stroke-width="3"/>
    <circle cx="42" cy="50" r="2.2" fill="#2a1a10"/><circle cx="58" cy="50" r="2.2" fill="#2a1a10"/><path d="M44 63 q6 4 12 0" stroke="#a84a4a" stroke-width="2.5" fill="none"/>`,
  thug: (e = 'n') => `<rect width="100" height="100" fill="#5a5a62"/><path d="M8 100 Q12 72 50 70 Q88 72 92 100z" fill="#3a3c42"/><ellipse cx="50" cy="50" rx="20" ry="23" fill="#e0b898"/>
    <path d="M14 34 Q50 40 86 34 Q50 24 14 34z" fill="#18181c"/><path d="M30 34 Q30 6 50 6 Q70 6 70 34z" fill="#24242a"/><circle cx="42" cy="48" r="2.3" fill="#1a0a0a"/><circle cx="58" cy="48" r="2.3" fill="#1a0a0a"/>
    <path d="M36 42 l8 3 M64 42 l-8 3" stroke="#3a2a1a" stroke-width="3"/>${e === 'f' ? '<ellipse cx="50" cy="66" rx="4" ry="3" fill="#5a2a1a"/>' : '<path d="M44 66 h12" stroke="#6a3a2a" stroke-width="2.5"/>'}`
});

/* ---------- ikony ekwipunku ---------- */
Object.assign(ICON, {
  dockrope: '<ellipse cx="32" cy="38" rx="20" ry="13" fill="none" stroke="#9a8a6a" stroke-width="7"/><ellipse cx="32" cy="35" rx="12" ry="7" fill="none" stroke="#7a6a4a" stroke-width="5"/><path d="M50 40 q8 6 4 14" stroke="#9a8a6a" stroke-width="6" fill="none"/>',
  dockhook: '<path d="M32 8 v24 q0 16 -12 16 q-10 0 -10 -10" stroke="#7a7a80" stroke-width="7" fill="none" stroke-linecap="round"/><circle cx="32" cy="8" r="5" fill="none" stroke="#7a7a80" stroke-width="4"/><path d="M10 38 l-4 -6" stroke="#5a4a3a" stroke-width="5"/>',
  grapple: '<ellipse cx="22" cy="44" rx="14" ry="9" fill="none" stroke="#9a8a6a" stroke-width="6"/><path d="M36 42 Q46 30 44 16" stroke="#9a8a6a" stroke-width="5" fill="none"/><path d="M44 18 v-8 M44 12 q0 10 -9 10 M44 12 q0 10 9 10" stroke="#8a8a90" stroke-width="5" fill="none" stroke-linecap="round"/>',
  proxy: '<rect x="12" y="8" width="40" height="48" fill="#f4ecd4" stroke="#8a6a40" stroke-width="2"/><path d="M18 18 h28 M18 25 h28 M18 32 h20" stroke="#5a4a3a" stroke-width="2"/><path d="M20 46 q6 -8 10 0 t10 -2" stroke="#2a3a8a" stroke-width="2.5" fill="none"/><circle cx="42" cy="44" r="6" fill="#b03020" opacity=".7"/>',
  permit: '<rect x="8" y="12" width="48" height="40" fill="#e8dcb8" stroke="#6a5030" stroke-width="2"/><path d="M14 22 h36 M14 29 h36 M14 36 h24" stroke="#4a3a2a" stroke-width="2"/><circle cx="44" cy="42" r="8" fill="#2a6a3a"/><path d="M40 42 l3 3 l5 -6" stroke="#fff" stroke-width="2" fill="none"/>',
  compass: '<circle cx="32" cy="32" r="22" fill="#c9a24a" stroke="#6a4a20" stroke-width="3"/><circle cx="32" cy="32" r="17" fill="#f4ecd4"/><path d="M32 17 l5 15 h-10z" fill="#b03020"/><path d="M32 47 l5 -15 h-10z" fill="#3a3a3a"/><circle cx="32" cy="32" r="2.5" fill="#2a1a0a"/>',
  telegram2: '<rect x="8" y="14" width="48" height="36" fill="#f0e6c8" stroke="#8a6a40" stroke-width="2"/><path d="M14 22 h36 M14 29 h36 M14 36 h30 M14 43 h22" stroke="#3a3a3a" stroke-width="2"/><rect x="40" y="8" width="16" height="10" fill="#2a5a8a"/>',
  matches: '<rect x="12" y="18" width="40" height="28" rx="3" fill="#b8302a" stroke="#5a1410" stroke-width="2"/><rect x="12" y="40" width="40" height="6" fill="#5a3a20"/><path d="M18 26 h28" stroke="#f0e0b0" stroke-width="2"/><text x="32" y="36" text-anchor="middle" font-size="7" font-family="serif" fill="#f0e0b0">HANSEATIC</text><path d="M44 12 l-6 12" stroke="#e8d0a0" stroke-width="3"/><circle cx="45" cy="11" r="3" fill="#c03020"/>',
  photos: '<rect x="14" y="10" width="34" height="42" fill="#f0ece0" stroke="#6a5a40" stroke-width="2" transform="rotate(-8 31 31)"/><rect x="18" y="14" width="34" height="42" fill="#f4f0e4" stroke="#6a5a40" stroke-width="2"/><rect x="22" y="18" width="26" height="28" fill="#b8a888"/><path d="M25 24 h20 M25 30 h16 M25 36 h20 M25 42 h12" stroke="#5a4a30" stroke-width="2"/>',
  telegram: '<rect x="10" y="14" width="44" height="36" fill="#f0e6c8" stroke="#8a6a40" stroke-width="2"/><rect x="10" y="14" width="44" height="8" fill="#c8a860"/><path d="M15 28 h34 M15 34 h30 M15 40 h26" stroke="#3a2a1a" stroke-width="2.5" stroke-dasharray="4 2"/>',
  litho: '<path d="M8 16 q12 -4 24 2 q12 -6 24 -2 v34 q-12 -4 -24 2 q-12 -6 -24 -2z" fill="#e8dcc0" stroke="#5a3a20" stroke-width="2"/><path d="M32 18 v34" stroke="#5a3a20" stroke-width="2"/><path d="M13 26 h14 M13 32 h14 M13 38 h10 M37 26 h14 M37 32 h14" stroke="#6a5a40" stroke-width="2"/><path d="M38 40 h12" stroke="#8a2a20" stroke-width="2.5"/>',
  pass: '<rect x="10" y="16" width="44" height="32" rx="4" fill="#3a4a6a" stroke="#1a2234" stroke-width="2"/><rect x="14" y="22" width="12" height="16" fill="#d8c8a8"/><path d="M30 24 h20 M30 30 h18 M30 36 h14" stroke="#e8d8a8" stroke-width="2"/><circle cx="46" cy="42" r="3" fill="#d4a83a"/>',
  sign: '<rect x="8" y="16" width="48" height="28" rx="2" fill="#f0e8d0" stroke="#3a2a1a" stroke-width="2"/><path d="M12 24 h40" stroke="#b02020" stroke-width="4"/><path d="M14 32 h36 M14 38 h28" stroke="#3a2a1a" stroke-width="2"/><path d="M20 16 L32 6 L44 16" stroke="#6a5a40" stroke-width="2" fill="none"/>',
  keyMaat: '<circle cx="20" cy="32" r="9" fill="none" stroke="#c9a24a" stroke-width="4"/><path d="M28 32 h24 M44 32 v6 M50 32 v8" stroke="#c9a24a" stroke-width="4"/><path d="M14 22 q6 -8 12 0" stroke="#3a6a9a" stroke-width="2" fill="none"/>',
  keyB: '<circle cx="20" cy="32" r="9" fill="none" stroke="#8a8a90" stroke-width="4"/><path d="M28 32 h24 M44 32 v6 M50 32 v8" stroke="#8a8a90" stroke-width="4"/><rect x="10" y="44" width="16" height="10" fill="#e8d8a8" stroke="#6a5a40"/><text x="18" y="52" text-anchor="middle" font-size="8" fill="#3a2a1a">B</text>',
  feather: '<path d="M18 54 Q22 30 46 8 Q50 30 26 50z" fill="#f4f0e4" stroke="#8a8070" stroke-width="2"/><path d="M18 56 L42 14" stroke="#8a8070" stroke-width="2"/>',
  eyeA: '<path d="M10 34 Q32 14 54 34" stroke="#2a5a8a" stroke-width="7" fill="none" stroke-linecap="round"/><rect x="6" y="22" width="52" height="30" rx="6" fill="#9a8a70" opacity=".35"/>',
  eyeB: '<path d="M30 20 v20 q0 12 10 14 q8 -2 6 -10" stroke="#2a5a8a" stroke-width="7" fill="none" stroke-linecap="round"/><rect x="18" y="12" width="36" height="46" rx="6" fill="#9a8a70" opacity=".35"/>',
  card38: '<rect x="12" y="8" width="40" height="48" fill="#e4cc94" stroke="#8a6a30" stroke-width="2"/><path d="M18 18 h28 M18 24 h28 M18 30 h20 M18 36 h28 M18 42 h22" stroke="#5a3a18" stroke-width="2"/><text x="32" y="52" text-anchor="middle" font-size="9" font-family="Cinzel,serif" fill="#8a2a20">38</text>'
});

/* ---------- SCENY ---------- */
// Edynburg nocą, ulewa: kamienica Longhorna, furtka, latarnia, czarny samochód w krzakach
SCENES.edin = function (F) {
  const bg = `${defs0}<rect width="1920" height="1080" fill="url(#nightSky)"/>
    <path d="M0 360 L120 330 L140 260 L170 250 L190 300 L320 320 L360 220 L380 140 L400 220 L460 300 L600 330 L620 380 H0Z" fill="#141824"/>
    <path d="M1500 380 L1540 300 L1600 290 L1640 210 L1660 290 L1760 310 L1800 260 L1920 300 V380Z" fill="#141824"/>
    <!-- kamienica -->
    <path d="M620 140 H1500 V860 H620Z" fill="#3a3c44"/>${Array.from({ length: 18 }, (_, i) => `<path d="M620 ${180 + i * 38} H1500" stroke="#2e3038" stroke-width="3"/>`).join('')}
    <path d="M600 140 L1060 20 L1520 140Z" fill="#22242c"/><rect x="760" y="40" width="40" height="100" fill="#2a2c34"/><rect x="1300" y="50" width="40" height="90" fill="#2a2c34"/>
    ${[[700, 220], [1340, 220], [700, 500]].map(([x, y]) => `<rect x="${x}" y="${y}" width="110" height="170" fill="#0e1018" stroke="#5a5c64" stroke-width="10"/><path d="M${x + 55} ${y} V${y + 170} M${x} ${y + 85} H${x + 110}" stroke="#5a5c64" stroke-width="6"/>`).join('')}
    <g><rect x="1340" y="500" width="110" height="170" fill="#e8b860"/><path d="M1395 500 V670 M1340 585 H1450" stroke="#5a5c64" stroke-width="6"/><rect x="1340" y="500" width="110" height="170" fill="none" stroke="#5a5c64" stroke-width="10"/></g>
    ${glow(1395, 585, 260, 'gLampY', .35)}
    <!-- drzwi z kołatką -->
    <path d="M990 860 V560 Q1060 500 1130 560 V860Z" fill="#2a1a14"/><path d="M1004 860 V570 Q1060 520 1116 570 V860Z" fill="#4a2a1c"/><circle cx="1060" cy="680" r="16" fill="none" stroke="#c9a24a" stroke-width="6"/><circle cx="1060" cy="660" r="10" fill="#c9a24a"/>
    <rect x="1150" y="640" width="16" height="24" rx="3" fill="#8a8a8a"/><circle cx="1158" cy="652" r="4" fill="#d0d0d0"/>
    <path d="M960 860 h200 v20 h-200z M940 880 h240 v20 h-240z" fill="#4a4c54"/>
    <!-- mokry bruk -->
    <rect y="860" width="1920" height="220" fill="url(#wetStone)"/>${Array.from({ length: 40 }, (_, i) => `<path d="M${(i * 53) % 1920} ${880 + (i * 37) % 190} h${30 + i % 20}" stroke="#3a4250" stroke-width="3" opacity=".6"/>`).join('')}
    ${puddle(520, 990, 140)}${puddle(1260, 1030, 180)}${puddle(1700, 960, 90)}
    <!-- krzaki i czarny samochód -->
    <g transform="translate(150 900)"><path d="M0 0 q20 -150 120 -140 q60 -90 160 -20 q90 -50 140 40 q40 40 0 120z" fill="#0e1a12"/>
      <g transform="translate(90 -20)"><path d="M0 0 v-60 q10 -50 70 -56 h120 q50 4 70 56 v60z" fill="#0a0a0c"/><rect x="40" y="-98" width="70" height="40" fill="#1a2028"/><rect x="120" y="-98" width="70" height="40" fill="#1a2028"/><circle cx="50" cy="4" r="26" fill="#050506"/><circle cx="210" cy="4" r="26" fill="#050506"/></g>
      <path d="M-20 20 q60 -80 140 -40 q40 -60 120 0z" fill="#12201a"/></g>
    ${gasLamp(560, 900)}
    <!-- za domem: ciemny zaułek, dwaj ludzie w cieniu palą papierosy -->
    <path d="M1500 560 H1920 V870 H1500Z" fill="#15171e"/><path d="M1500 560 H1640 V870 H1500Z" fill="#0b0c11"/><path d="M1640 560 H1920" stroke="#2a2c34" stroke-width="8"/>
    ${[[1540, 0], [1598, 1]].map(([x, i]) => `<g transform="translate(${x} 868)">
      <path d="M-16 0 L-14 -70 Q-22 -120 -18 -150 Q0 -162 18 -150 Q22 -120 14 -70 L16 0Z" fill="#06070a"/>
      <circle cy="-166" r="13" fill="#06070a"/><path d="M-24 -172 h48 l-6 -6 h-36z M-14 -178 q14 -16 28 0z" fill="#06070a"/>
      <path d="M${i ? -6 : 6} -128 l${i ? -12 : 12} -24" stroke="#06070a" stroke-width="9" stroke-linecap="round"/>
      <circle cx="${i ? -18 : 18}" cy="-154" r="3.4" fill="#ff7a30"><animate attributeName="opacity" values=".35;1;.35" dur="${i ? 3.7 : 2.9}s" repeatCount="indefinite"/><animate attributeName="r" values="2.6;4;2.6" dur="${i ? 3.7 : 2.9}s" repeatCount="indefinite"/></circle>
      <circle cx="${i ? -18 : 18}" cy="-154" r="14" fill="#ff7a30" opacity=".18"><animate attributeName="opacity" values=".05;.3;.05" dur="${i ? 3.7 : 2.9}s" repeatCount="indefinite"/></circle>
      <path d="M${i ? -18 : 18} -158 q-6 -20 4 -36 q8 -14 0 -30" stroke="#8a8e98" stroke-width="3" fill="none" opacity=".35"><animate attributeName="opacity" values=".1;.45;.1" dur="4.5s" repeatCount="indefinite"/></path></g>`).join('')}`;
  // ogrodzenie i furtka (na wprost drzwi) — w tle, więc postacie stojące na chodniku są przed nimi
  const gate = F.gateOpen
    ? `<path d="M990 900 L930 840 V712 L990 734z" fill="none" stroke="#14161a" stroke-width="8"/>${Array.from({ length: 3 }, (_, i) => `<path d="M${974 - i * 18} ${884 - i * 18} V${728 - i * 7}" stroke="#14161a" stroke-width="5"/>`).join('')}`
    : `<g><path d="M990 900 V722 H1130 V900" fill="none" stroke="#14161a" stroke-width="8"/>${Array.from({ length: 7 }, (_, i) => `<path d="M${1000 + i * 20} 900 V732" stroke="#14161a" stroke-width="6"/><path d="M${1000 + i * 20} 732 l-6 -14 h12z" fill="#14161a"/>`).join('')}<rect x="1104" y="800" width="26" height="16" fill="#6a3a1a"/></g>`;
  const posts = xs => xs.map(x => `<path d="M${x} 900 V740" stroke="#14161a" stroke-width="6"/><path d="M${x} 740 l-6 -14 h12z" fill="#14161a"/>`).join('');
  const fence = `${posts(Array.from({ length: 17 }, (_, i) => 622 + i * 22))}${posts(Array.from({ length: 16 }, (_, i) => 1152 + i * 22))}<path d="M616 780 H990 M1130 780 H1500 M616 880 H990 M1130 880 H1500" stroke="#14161a" stroke-width="6"/>`;
  return { bg: bg + fence + gate, fg: `${rainSvg(1920, .55)}${lightning(1920)}${vignette(1920, .5)}` };
};

// gabinet prof. Longhorna
SCENES.study = function (F) {
  const dark = F.lightsOut;
  const bg = `${defs0}<rect width="1920" height="1080" fill="#4a3424"/>
    <rect x="40" y="90" width="520" height="760" fill="#2a1a10"/>${[260, 420, 580, 740].map(y => `${books0(60, y, 480, 120)}<rect x="40" y="${y}" width="520" height="16" fill="#5a3a20"/>`).join('')}
    <!-- okno z deszczem -->
    <rect x="640" y="150" width="320" height="420" fill="#121a28"/><clipPath id="winClip"><rect x="640" y="150" width="320" height="420"/></clipPath><g clip-path="url(#winClip)">${rainSvg(1920, .4).replace('<g class="rain"', '<g class="rain" transform="translate(640 150) scale(.17 .39)"')}</g><path d="M800 150 V570 M640 360 H960" stroke="#2a1a10" stroke-width="12"/><rect x="640" y="150" width="320" height="420" fill="none" stroke="#2a1a10" stroke-width="20"/>
    ${F.window ? '<path d="M700 200 l60 80 l-40 30 l80 60" stroke="#e8f0ff" stroke-width="4" fill="none" opacity=".7"/>' : ''}
    <!-- zdjęcia z wykopalisk -->
    ${[[1010, 180, -3], [1150, 200, 4], [1010, 340, 2]].map(([x, y, r], i) => `<g transform="rotate(${r} ${x + 60} ${y + 50})"><rect x="${x}" y="${y}" width="120" height="96" fill="#e8dcc0" stroke="#3a2a1a" stroke-width="4"/><rect x="${x + 8}" y="${y + 8}" width="104" height="66" fill="${['#8a7a5a', '#9a8a68', '#7a6a4a'][i]}"/><path d="M${x + 20} ${y + 70} l20 -30 l20 30 M${x + 60} ${y + 70} v-40 h10 v40" stroke="#4a3a2a" stroke-width="4" fill="none"/></g>`).join('')}
    <text x="1070" y="470" text-anchor="middle" font-family="Caveat, cursive" font-size="26" fill="#e8dcc0" opacity=".8">H. Marlow, 1898</text>
    <!-- mapa -->
    <rect x="1300" y="160" width="260" height="190" fill="#e0cc98" stroke="#5a3a20" stroke-width="8"/><path d="M1330 300 q40 -60 90 -20 t100 -50" stroke="#8a2a20" stroke-width="4" stroke-dasharray="10 8" fill="none"/>
    <!-- szafa pancerna -->
    <g transform="translate(1600 330)"><rect width="250" height="520" rx="10" fill="#3a4a44" stroke="#1a2420" stroke-width="8"/><rect x="20" y="20" width="210" height="480" rx="6" fill="#465a52"/><circle cx="125" cy="240" r="56" fill="#c9a24a" stroke="#6a4a20" stroke-width="8"/>${[0, 60, 120].map(a => `<path d="M125 240 l${Math.cos(a * Math.PI / 180) * 70} ${Math.sin(a * Math.PI / 180) * 70} M125 240 l${-Math.cos(a * Math.PI / 180) * 70} ${-Math.sin(a * Math.PI / 180) * 70}" stroke="#8a6a20" stroke-width="10" stroke-linecap="round"/>`).join('')}<circle cx="125" cy="240" r="16" fill="#6a4a20"/></g>
    <!-- kominek -->
    <g transform="translate(60 640)"><rect x="-20" y="-40" width="500" height="40" fill="#6a5a4a"/><rect width="460" height="220" fill="#5a4a3a"/><path d="M80 220 V60 Q230 0 380 60 V220z" fill="#120804"/>
      ${dark ? '' : `${glow(230, 160, 320, 'gFire', .9, 'glowpulse')}${flame(190, 200, 1.4)}${flame(250, 206, 1.1)}${flame(300, 200, .9)}`}<path d="M100 214 h260" stroke="#3a2a1a" stroke-width="14"/>
      <path d="M430 220 V80" stroke="#2a2a2a" stroke-width="8"/><path d="M420 80 l10 -26 l10 26" fill="#2a2a2a"/></g>
    <path d="M0 860 H1920 V1080 H0Z" fill="#3a2414"/><rect x="560" y="900" width="900" height="150" rx="20" fill="#6a2a22" opacity=".6"/>
    <!-- stół z lampą -->
    <g transform="translate(860 760)"><rect width="460" height="34" fill="#5a3418"/><rect x="20" y="34" width="24" height="160" fill="#3a2410"/><rect x="416" y="34" width="24" height="160" fill="#3a2410"/>
      ${F.edgesDone ? '<g transform="translate(140 -22)"><path d="M0 2 l6 -2 l64 0 l-3 7 l4 8 l-3 7 h-68z" fill="#e8d8a8"/><path d="M70 0 l3 7 l-4 8 l3 7 h66 l4 -22z" fill="#e0cc98"/></g>' : F.gotAll ? '<g transform="translate(110 -16)"><rect width="60" height="16" fill="#e8d8a8" transform="rotate(-8)"/><rect x="90" width="60" height="16" fill="#e0cc98" transform="rotate(6)"/><rect x="170" width="60" height="16" fill="#d8c48c"/></g>' : ''}
      <path d="M380 -90 v90 M360 -90 h40 l-10 -30 h-20z" stroke="#2a3a2a" stroke-width="6" fill="#2a6a3a"/>${dark ? '' : glow(380, -70, 160, 'gWarm', .7)}<circle cx="300" cy="-10" r="12" fill="none" stroke="#c9a24a" stroke-width="4"/><path d="M308 -2 l20 20" stroke="#5a3418" stroke-width="5"/></g>
    ${dark ? '<rect width="1920" height="1080" fill="#05070c" opacity=".55"/>' : ''}`;
  return { bg, fg: `${vignette(1920, .45)}` };
};

// szpital w Edynburgu
SCENES.hospital = function () {
  const bg = `${defs0}<rect width="1920" height="1080" fill="#c8d0c8"/><rect y="0" width="1920" height="520" fill="#d8e0d8"/><path d="M0 520 H1920" stroke="#a8b0a8" stroke-width="8"/>
    ${[200, 760, 1320].map(x => `<rect x="${x}" y="120" width="320" height="360" fill="#9ab4c8"/><path d="M${x + 160} 120 V480 M${x} 300 H${x + 320}" stroke="#7a8a80" stroke-width="10"/><rect x="${x}" y="120" width="320" height="360" fill="none" stroke="#7a8a80" stroke-width="14"/>`).join('')}
    ${glow(1480, 300, 400, 'gSun', .5)}
    <path d="M0 860 H1920 V1080 H0Z" fill="#a8b0a0"/>${Array.from({ length: 16 }, (_, i) => `<path d="M${i * 130} 860 L${i * 130 - 40} 1080" stroke="#98a090" stroke-width="3"/>`).join('')}
    <g transform="translate(300 820)"><rect x="-160" y="-60" width="320" height="70" rx="8" fill="#e8ecf0" stroke="#9aa4ae" stroke-width="4"/><path d="M-160 10 V60 M160 10 V60" stroke="#8a949e" stroke-width="10"/><rect x="-150" y="-90" width="90" height="36" rx="14" fill="#f8f8f8"/></g>
    <g transform="translate(1560 800)"><rect x="-40" y="-120" width="80" height="120" fill="#8a7a60"/><rect x="-30" y="-110" width="60" height="40" fill="#a89a80"/><path d="M0 -150 v30 M-14 -150 h28" stroke="#4a4a4a" stroke-width="6"/>${glow(0, -160, 120, 'gWarm', .6)}<rect x="-20" y="-150" width="40" height="10" fill="#e8c060"/></g>
    <g transform="translate(1840 860)"><rect x="-74" y="-392" width="148" height="392" fill="#7a8a80"/><rect x="-62" y="-380" width="124" height="380" fill="#9a8466"/>
      <rect x="-48" y="-360" width="96" height="120" fill="#c8d8e0" stroke="#6a5a44" stroke-width="6"/><rect x="-48" y="-210" width="96" height="180" fill="none" stroke="#7a6448" stroke-width="5"/>
      <circle cx="44" cy="-190" r="8" fill="#c9a24a"/><rect x="-58" y="-440" width="116" height="34" rx="4" fill="#f0f0e8" stroke="#6a7a70" stroke-width="3"/>
      <text x="0" y="-416" text-anchor="middle" font-family="Cinzel,serif" font-size="20" font-weight="700" fill="#4a5a50">WARD 7</text></g>`;
  return { bg, fg: vignette(1920, .3) };
};

// fasada muzeum o zmierzchu
SCENES.bmfront = function (F) {
  const bg = `${defs0}<rect width="1920" height="1080" fill="url(#duskSky)"/>${glow(1500, 560, 500, 'gSun', .5)}
    <path d="M200 300 L960 120 L1720 300Z" fill="#c8b8a0" stroke="#7a6a5a" stroke-width="6"/><path d="M360 280 L960 150 L1560 280Z" fill="#b8a890"/>
    <rect x="180" y="300" width="1560" height="40" fill="#d0c0a8"/><rect x="180" y="340" width="1560" height="20" fill="#a89880"/>
    ${Array.from({ length: 8 }, (_, i) => { const x = 260 + i * 200; return `<rect x="${x - 38}" y="360" width="76" height="400" fill="#d8c8b0"/>${[-24, -8, 8, 24].map(d => `<path d="M${x + d} 370 V750" stroke="#b8a890" stroke-width="4"/>`).join('')}<rect x="${x - 50}" y="350" width="100" height="22" fill="#c0b098"/><rect x="${x - 50}" y="748" width="100" height="20" fill="#c0b098"/>`; }).join('')}
    <rect x="180" y="360" width="1560" height="400" fill="#4a4038" opacity=".55" style="mix-blend-mode:multiply"/>
    <!-- główne wejście: podwójne drzwi z brązu między kolumnami -->
    <rect x="890" y="430" width="140" height="330" fill="#1e1610"/><rect x="884" y="424" width="152" height="18" fill="#c0b098"/>
    <rect x="902" y="452" width="116" height="44" fill="${F.bmIn ? '#ffe2a0' : '#e8c070'}" opacity=".85"/><path d="M921 452 V496 M940 452 V496 M960 452 V496 M979 452 V496 M998 452 V496" stroke="#3a2a1a" stroke-width="3"/>
    ${F.bmIn ? `<rect x="902" y="504" width="116" height="256" fill="#f0c878"/>${glow(960, 640, 220, 'gLampY', .5)}<path d="M902 504 L870 520 V770 L902 760Z M1018 504 L1050 520 V770 L1018 760Z" fill="#5a3a1c"/>`
      : `<rect x="902" y="504" width="116" height="256" fill="#5a3a1c"/><path d="M960 504 V760" stroke="#2a1a0c" stroke-width="4"/>${[0, 1].map(j => [0, 1, 2].map(k => `<rect x="${910 + j * 58}" y="${514 + k * 82}" width="42" height="70" fill="none" stroke="#8a6230" stroke-width="3"/>`).join('')).join('')}<circle cx="950" cy="640" r="5" fill="#d4a83a"/><circle cx="970" cy="640" r="5" fill="#d4a83a"/>`}
    <rect x="912" y="404" width="96" height="18" rx="3" fill="#3a2a1a"/><text x="960" y="418" text-anchor="middle" font-family="Cinzel,serif" font-size="13" fill="#e8c070">WEJŚCIE</text>
    ${Array.from({ length: 6 }, (_, i) => `<rect x="${120 - i * 20}" y="${768 + i * 18}" width="${1680 + i * 40}" height="18" fill="${i % 2 ? '#a89880' : '#b8a890'}"/>`).join('')}
    <rect y="876" width="1920" height="204" fill="#6a6058"/>${Array.from({ length: 30 }, (_, i) => `<path d="M${(i * 71) % 1920} ${900 + (i * 41) % 170} h${30 + i % 30}" stroke="#5a5048" stroke-width="3"/>`).join('')}
    ${[[400, 880], [460, 900], [1500, 890], [1560, 910], [700, 940]].map(([x, y]) => `<g class="pigeon"><ellipse cx="${x}" cy="${y}" rx="18" ry="11" fill="#6a6a78"/><circle cx="${x + 14}" cy="${y - 8}" r="7" fill="#5a5a68"/><path d="M${x + 20} ${y - 8} l6 2 -6 2z" fill="#c8a040"/></g>`).join('')}
    ${gasLamp(140, 1000)}${gasLamp(1780, 1000)}
    <text x="960" y="250" text-anchor="middle" font-family="Cinzel,serif" font-size="46" fill="#5a4a3a" letter-spacing="10">MVSEVM BRITANNICVM</text>`;
  return { bg, fg: vignette(1920, .35) };
};

/* nocna Galeria Egipska — panorama 5760 px */
SCENES.gallery = function (F) {
  const W3 = 5760, night = F.bmNight;
  const case_ = (x, y, w, h, inner) => `<g><rect x="${x}" y="${y}" width="${w}" height="${h}" fill="#5a4630"/><rect x="${x + 10}" y="${y - 220}" width="${w - 20}" height="220" fill="#b8d0d8" opacity=".25" stroke="#d8e8ec" stroke-width="4"/>${inner}<path d="M${x + 20} ${y - 210} l40 60" stroke="#fff" stroke-width="5" opacity=".35"/></g>`;
  const label = (x, y, t) => `<g><rect x="${x - 70}" y="${y}" width="140" height="34" fill="#e8dcc0" stroke="#5a4a30" stroke-width="2"/><text x="${x}" y="${y + 23}" text-anchor="middle" font-family="Cinzel,serif" font-size="16" fill="#3a2a1a">${t}</text></g>`;
  const sarc = (x, open, col) => `<g transform="translate(${x} 860)"><path d="M-60 0 V-330 Q0 -380 60 -330 V0z" fill="${col}" stroke="#3a2410" stroke-width="5"/><ellipse cx="0" cy="-300" rx="38" ry="44" fill="#d4a83a"/><circle cx="-12" cy="-306" r="5" fill="#1a1008"/><circle cx="12" cy="-306" r="5" fill="#1a1008"/>${Array.from({ length: 6 }, (_, i) => `<path d="M-50 ${-230 + i * 36} H50" stroke="#d4a83a" stroke-width="5" opacity=".7"/>`).join('')}${open ? '<path d="M60 0 V-330 L140 -300 V20z" fill="#5a2a18" stroke="#3a2410" stroke-width="5"/><path d="M-50 -10 V-320 H50 V-10z" fill="#1a0e08"/>' : ''}</g>`;
  const bg = `${defs0}<rect width="${W3}" height="1080" fill="#a89878"/>
    <rect width="${W3}" height="120" fill="#8a7a5e"/>${Array.from({ length: 12 }, (_, i) => `<rect x="${200 + i * 480}" y="0" width="300" height="110" fill="${night ? '#1a2440' : '#d8e4f0'}"/>${night ? glow(350 + i * 480, 60, 200, 'gMoon', .6) : ''}`).join('')}
    ${Array.from({ length: 25 }, (_, i) => `<rect x="${i * 240}" y="120" width="30" height="740" fill="#988868"/>`).join('')}
    <path d="M0 860 H${W3} V1080 H0Z" fill="#7a6a50"/>${Array.from({ length: 48 }, (_, i) => `<path d="M${i * 120} 860 V1080" stroke="#6a5a42" stroke-width="3"/>`).join('')}
    <!-- wejście i korytarz remontowy -->
    <path d="M60 860 V440 Q160 380 260 440 V860Z" fill="#3a2e22"/><text x="160" y="420" text-anchor="middle" font-family="Cinzel,serif" font-size="22" fill="#3a2a1a">HALL</text>
    <g transform="translate(330 0)"><rect y="380" width="260" height="480" fill="#5a4a38"/><path d="M10 860 V400 M250 860 V400 M10 500 H250 M10 640 H250 M10 400 L250 640 M250 400 L10 640" stroke="#8a6a3a" stroke-width="10"/>${F.signT ? '' : '<rect x="70" y="690" width="120" height="70" fill="#f0e8d0" stroke="#3a2a1a" stroke-width="3"/><path d="M80 708 h100" stroke="#b02020" stroke-width="7"/><path d="M84 726 h90 M84 742 h70" stroke="#3a2a1a" stroke-width="3"/>'}<text x="130" y="370" text-anchor="middle" font-family="Cinzel,serif" font-size="18" fill="#3a2a1a">REMONT</text></g>
    <!-- boczna sala -->
    <g transform="translate(680 0)"><path d="M0 860 V470 H200 V860Z" fill="#2a2018"/><rect x="10" y="480" width="180" height="380" fill="${F.signHung ? '#3a2e22' : '#4a3a28'}"/>${F.signHung ? '<rect x="40" y="560" width="120" height="70" fill="#f0e8d0" stroke="#3a2a1a" stroke-width="3"/><path d="M50 578 h100" stroke="#b02020" stroke-width="7"/><path d="M54 596 h90 M54 612 h70" stroke="#3a2a1a" stroke-width="3"/>' : ''}<text x="100" y="456" text-anchor="middle" font-family="Cinzel,serif" font-size="18" fill="#3a2a1a">SALA 61</text></g>
    <!-- kamień z trzema pismami -->
    <g transform="translate(1100 860)"><rect x="-130" y="-40" width="260" height="40" fill="#5a4630"/><path d="M-110 -40 L-120 -420 Q-40 -470 60 -450 L110 -400 L110 -40z" fill="#3a3a40"/>${Array.from({ length: 18 }, (_, i) => `<path d="M-100 ${-400 + i * 19} h${190 - (i % 3) * 14}" stroke="#6a6a72" stroke-width="3" stroke-dasharray="${i < 6 ? '6 4' : i < 12 ? '3 3' : '10 3'}"/>`).join('')}${label(0, 10, 'Trzy pisma')}</g>
    <!-- posąg faraona -->
    <g transform="translate(1600 860)"><rect x="-150" y="-60" width="300" height="60" fill="#5a4630"/><path d="M-130 -60 Q-140 -300 -60 -380 H60 Q140 -300 130 -60z" fill="#6a5a50"/><path d="M-80 -380 Q-90 -560 0 -600 Q90 -560 80 -380z" fill="#7a6a5e"/><path d="M-100 -470 L-80 -560 L0 -610 L80 -560 L100 -470 L60 -420 H-60z" fill="#8a7a66" opacity=".8"/><path d="M-40 -330 L20 -280 L-10 -230" stroke="#3a2a22" stroke-width="5" fill="none"/>${label(0, 10, 'Faraon z granitu')}</g>
    <!-- sarkofagi -->
    ${sarc(2050, false, '#7a3a20')}${sarc(2280, true, '#2a4a6a')}${sarc(2560, false, '#6a2a2a')}
    ${F.passage ? '<path d="M2380 860 V470 H2460 V860Z" fill="#0a0604"/><path d="M2460 860 V470 L2520 500 V840z" fill="#5a4a38"/>' : ''}
    ${F.eyeAT ? '' : '<circle cx="2290" cy="760" r="10" fill="#d8c8a0" class="glint"/>'}
    <!-- Anubis z wagą -->
    <g transform="translate(2900 860)"><rect x="-180" y="-60" width="360" height="60" fill="#5a4630"/>
      <path d="M-40 -60 V-300 H40 V-60z" fill="#1a1a1e"/><path d="M-50 -300 L-30 -380 L-46 -460 L-20 -430 L0 -470 L10 -430 L40 -380 L50 -300z" fill="#1a1a1e"/><circle cx="8" cy="-400" r="4" fill="#d4a83a"/>
      <path d="M60 -320 V-180 M-10 -320 H130" stroke="#c9a24a" stroke-width="6"/>
      <g transform="rotate(${F.scaleOk ? 0 : -9} 60 -320)"><path d="M-10 -320 v40 M130 -320 v40" stroke="#c9a24a" stroke-width="3"/><path d="M-36 -280 h52 q-26 26 -52 0z M104 -280 h52 q-26 26 -52 0z" fill="#c9a24a"/>
        <path d="M-10 -298 c-10 -14 10 -20 0 -4 c-10 -16 -20 2 0 4z" fill="#a8302a"/>${F.scaleOk ? '<path d="M128 -300 q4 -20 10 -26 q-2 14 -8 26z" fill="#f4f0e4"/>' : ''}</g>
      ${F.scaleOk ? `<rect x="-150" y="-50" width="160" height="40" fill="#3a2e22"/><g transform="translate(-70 -30)"><path d="M-50 0 Q0 -26 50 0 Q0 22 -50 0z" fill="none" stroke="${F.eyeDone ? '#d4a83a' : '#8a7a5a'}" stroke-width="4"/>${F.eyeDone ? '<circle r="8" fill="#d4a83a"/>' : ''}</g>` : ''}
      <rect x="-170" y="-300" width="340" height="250" fill="#b8d0d8" opacity=".18" stroke="#d8e8ec" stroke-width="4"/>${label(0, 10, 'Ważenie serca')}</g>
    <!-- Maat -->
    ${case_(3300, 860, 240, 60, `<g transform="translate(3420 860)"><path d="M-20 0 V-120 Q0 -140 20 -120 V0z" fill="#d4a83a"/><circle cx="0" cy="-146" r="16" fill="#d4a83a"/>${F.featherT ? '' : '<path d="M8 -160 q10 -40 4 -60 q-12 26 -10 60z" fill="#f4f0e4" stroke="#8a8070" stroke-width="2"/>'}<rect x="-30" y="-14" width="60" height="14" fill="#6a4a2a"/></g>`)}
    ${label(3420, 870, 'Bogini Maat')}<rect x="3505" y="740" width="16" height="22" rx="3" fill="#c9a24a"/>
    <!-- Thot -->
    <g transform="translate(3900 860)"><rect x="-110" y="-60" width="220" height="60" fill="#5a4630"/><path d="M-50 -60 V-320 H50 V-60z" fill="#3a4a4a"/><path d="M-24 -320 Q-30 -380 0 -400 Q24 -390 20 -360 L80 -300 L70 -296 L14 -340 L24 -320z" fill="#3a4a4a"/><circle cx="2" cy="-374" r="4" fill="#d4a83a"/><rect x="40" y="-240" width="60" height="22" fill="#c9a24a" stroke="#6a4a20" stroke-width="3"/>${label(0, 10, 'Thot, skryba bogów')}</g>
    <!-- mumie kotów i urny -->
    ${case_(4400, 860, 360, 60, `${[4460, 4540, 4620].map((x, i) => `<g transform="translate(${x} 860)"><path d="M-22 0 Q-30 -90 -10 -120 L-20 -150 L-6 -136 H6 L20 -150 L10 -120 Q30 -90 22 0z" fill="#a8885a" stroke="#5a4020" stroke-width="3"/>${[0, 1, 2, 3].map(k => `<path d="M-22 ${-20 - k * 22} h44" stroke="#6a5030" stroke-width="3"/>`).join('')}</g>`).join('')}<g transform="translate(4700 860)"><rect x="-18" y="-70" width="36" height="70" rx="12" fill="#d8c8a0"/><circle cy="-80" r="16" fill="#8a7a5a"/></g>${''}`)}
    ${label(4580, 870, 'Zwierzęta święte')}${F.catOpen ? '' : ''}
    <!-- drzwi kustosza i magazyn B -->
    <g transform="translate(5050 0)"><path d="M0 860 V470 H180 V860Z" fill="#2a1e16"/><rect x="12" y="482" width="156" height="378" fill="${F.curOpen ? '#1a120c' : '#5a3e28'}"/><rect x="30" y="510" width="120" height="40" fill="#e8dcc0"/><text x="90" y="537" text-anchor="middle" font-family="Cinzel,serif" font-size="16" fill="#3a2a1a">KUSTOSZ</text><circle cx="150" cy="680" r="8" fill="#c9a24a"/></g>
    <g transform="translate(5400 0)"><path d="M0 860 V470 H200 V860Z" fill="#2a1e16"/><rect x="12" y="482" width="176" height="378" fill="${F.magOpen ? '#1a120c' : '#4a4a50'}"/><text x="100" y="537" text-anchor="middle" font-family="Cinzel,serif" font-size="22" fill="#e8dcc0">MAGAZYN B</text><circle cx="170" cy="680" r="8" fill="#8a8a90"/></g>
    ${night ? `<rect width="${W3}" height="1080" fill="#0a1020" opacity=".25"/>` : ''}`;
  const fg = night ? '' : `${vignette(W3, .25)}`;
  return { bg, fg };
};

// pokój kustosza
SCENES.curator = function (F) {
  const bg = `${defs0}<rect width="1920" height="1080" fill="#4a3a2a"/>
    <!-- kartoteka -->
    <g transform="translate(160 300)"><rect width="520" height="560" fill="#6a4a2a" stroke="#3a2410" stroke-width="8"/>${Array.from({ length: 4 }, (_, r) => Array.from({ length: 4 }, (_, c) => `<rect x="${20 + c * 125}" y="${20 + r * 132}" width="110" height="116" fill="#7a5a36" stroke="#3a2410" stroke-width="4"/><rect x="${45 + c * 125}" y="${40 + r * 132}" width="60" height="22" fill="#e8dcc0"/><circle cx="${75 + c * 125}" cy="${95 + r * 132}" r="8" fill="#c9a24a"/>`).join('')).join('')}${F.cardRead ? '<rect x="270" y="152" width="110" height="116" fill="#2a1a10"/>' : ''}</g>
    <!-- biurko i lampa -->
    <g transform="translate(980 700)"><rect width="640" height="40" fill="#5a3418"/><rect x="20" y="40" width="180" height="180" fill="#3e2410"/><rect x="440" y="40" width="180" height="180" fill="#3e2410"/><rect x="240" y="-24" width="140" height="24" fill="#e8dcc0"/><path d="M520 -110 v110 M500 -110 h40 l-10 -30 h-20z" stroke="#2a3a2a" stroke-width="6" fill="#2a6a3a"/>${glow(520, -90, 200, 'gWarm', .55)}</g>
    <!-- tablica z kluczami -->
    <g transform="translate(1100 250)"><rect width="300" height="200" fill="#7a5a36" stroke="#3a2410" stroke-width="8"/>${[0, 1, 2, 3, 4].map(i => `<circle cx="${40 + i * 55}" cy="50" r="6" fill="#2a1a10"/>${(i === 1 && !F.keyMaatT) || (i === 3 && !F.keyBT) || [0, 2, 4].includes(i) ? `<path d="M${40 + i * 55} 56 v50" stroke="${i === 1 ? '#c9a24a' : '#8a8a90'}" stroke-width="6"/><circle cx="${40 + i * 55}" cy="118" r="10" fill="none" stroke="${i === 1 ? '#c9a24a' : '#8a8a90'}" stroke-width="5"/>` : ''}`).join('')}<text x="150" y="180" text-anchor="middle" font-family="Cinzel,serif" font-size="18" fill="#e8dcc0">KLUCZE</text></g>
    <!-- zegar -->
    <g transform="translate(1720 330)"><rect x="-70" y="-120" width="140" height="520" fill="#5a3418" stroke="#2a1608" stroke-width="6"/><circle cy="-30" r="54" fill="#efe4c8" stroke="#2a1608" stroke-width="5"/><path d="M0 -30 v-38 M0 -30 l26 10" stroke="#1a1008" stroke-width="5"/><g class="pend"><path d="M0 60 v200" stroke="#c9a24a" stroke-width="4"/><circle cy="270" r="22" fill="#c9a24a"/></g></g>
    <rect x="760" y="120" width="260" height="360" fill="#1a2440"/>${glow(890, 240, 260, 'gMoon', .7)}<path d="M890 120 V480 M760 300 H1020" stroke="#2a1a10" stroke-width="10"/><rect x="760" y="120" width="260" height="360" fill="none" stroke="#2a1a10" stroke-width="16"/>
    <path d="M0 860 H1920 V1080 H0Z" fill="#3a2a1a"/>
    <path d="M1880 860 V440 H1920 V860z" fill="#1a120c"/>`;
  return { bg, fg: vignette(1920, .55) };
};

// tajny gabinet dawnego kustosza
SCENES.archive = function (F) {
  const folders = Array.from({ length: 12 }, (_, i) => { const x = 560 + (i % 6) * 120, y = i < 6 ? 470 : 650; return `<g><rect x="${x}" y="${y - 120}" width="90" height="120" fill="${F.card38T && i === 7 ? '#3a2a1a' : '#a88a5a'}" stroke="#5a3a1a" stroke-width="4"/><rect x="${x + 15}" y="${y - 100}" width="60" height="26" fill="#e8dcc0"/></g>`; }).join('');
  const bg = `${defs0}<rect width="1920" height="1080" fill="#2a2018"/>${Array.from({ length: 10 }, (_, i) => `<path d="M0 ${110 + i * 80} H1920" stroke="#221a12" stroke-width="5"/>`).join('')}
    <!-- schody w górę -->
    <g transform="translate(80 860)">${Array.from({ length: 8 }, (_, i) => `<rect x="${i * 36}" y="${-i * 50 - 50}" width="${300 - i * 36}" height="50" fill="${i % 2 ? '#4a3a2a' : '#5a4a36'}"/>`).join('')}</g>
    <!-- regały z teczkami -->
    <rect x="530" y="300" width="760" height="420" fill="#3a2814" stroke="#1a1008" stroke-width="8"/><rect x="530" y="470" width="760" height="14" fill="#5a3a1a"/><rect x="530" y="650" width="760" height="14" fill="#5a3a1a"/>${folders}
    <!-- biurko z 1890 -->
    <g transform="translate(1380 720)"><rect width="440" height="34" fill="#5a3418"/><rect x="20" y="34" width="40" height="140" fill="#3e2410"/><rect x="380" y="34" width="40" height="140" fill="#3e2410"/><rect x="60" y="-18" width="120" height="18" fill="#d8c8a0"/><path d="M300 -60 v60 M282 -60 h36 l-8 -24 h-20z" stroke="#3a3a3a" stroke-width="5" fill="#7a7a6a"/>${glow(300, -50, 220, 'gWarm', .8, 'glowpulse')}<text x="120" y="80" font-size="20" fill="#8a7a5a" font-family="Cinzel,serif">1890</text></g>
    <!-- pajęczyny -->
    <path d="M0 0 L180 0 M0 0 L0 180 M0 0 L150 150 M40 0 Q50 50 0 40 M90 0 Q100 100 0 90 M140 0 Q150 150 0 140" stroke="#d8d8d0" stroke-width="2" fill="none" opacity=".5"/>
    <path d="M1920 0 L1740 0 M1920 0 L1920 180 M1920 0 L1770 150 M1880 0 Q1870 50 1920 40 M1830 0 Q1820 100 1920 90" stroke="#d8d8d0" stroke-width="2" fill="none" opacity=".5"/>
    <path d="M0 860 H1920 V1080 H0Z" fill="#20180f"/>`;
  return { bg, fg: vignette(1920, .7) };
};

// ulica za muzeum, deszcz
SCENES.street = function (F) {
  const bg = `${defs0}<rect width="1920" height="1080" fill="url(#nightSky)"/>
    <rect x="0" y="120" width="1120" height="760" fill="#3a3630"/>${Array.from({ length: 16 }, (_, i) => `<path d="M0 ${160 + i * 44} H1120" stroke="#2e2a24" stroke-width="3"/>`).join('')}
    <rect x="300" y="560" width="300" height="320" fill="#1a1612"/><path d="M300 560 h300 l-40 -40 h-220z" fill="#4a4238"/><text x="450" y="620" text-anchor="middle" font-family="Cinzel,serif" font-size="22" fill="#8a8070">DOSTAWY</text>
    ${[[160, 220], [700, 220], [900, 220], [700, 420]].map(([x, y]) => `<rect x="${x}" y="${y}" width="110" height="150" fill="#0e1018" stroke="#5a5650" stroke-width="8"/>`).join('')}
    <rect x="1200" y="260" width="720" height="620" fill="#2a2c34"/>${[[1260, 320], [1460, 320], [1660, 320], [1260, 560], [1660, 560]].map(([x, y]) => `<rect x="${x}" y="${y}" width="120" height="170" fill="${(x + y) % 3 ? '#0e1018' : '#c8a050'}" stroke="#4a4c54" stroke-width="8"/>`).join('')}
    <rect y="880" width="1920" height="200" fill="url(#wetStone)"/>${puddle(800, 990, 200)}${puddle(1500, 1030, 160)}
    ${gasLamp(1120, 920)}
    <!-- nasz samochód -->
    <ellipse cx="1530" cy="1018" rx="340" ry="24" fill="#000" opacity=".35"/>
    <g transform="translate(1530 964) scale(2)"><path d="M-170 0 v-50 q10 -50 60 -60 h170 q50 10 60 60 v50z" fill="#2e3a2a"/>
      <path d="M-178 -40 q-6 0 -6 12 v26 h40 q4 -30 34 -30 q30 0 34 30 h152 q4 -30 34 -30 q30 0 34 30 h24 v-28 q0 -10 -10 -10z" fill="#24301f"/>
      <rect x="-100" y="-100" width="80" height="44" fill="#4a5a6a"/><rect x="0" y="-100" width="80" height="44" fill="#4a5a6a"/><path d="M-96 -96 l30 36 M4 -96 l30 36" stroke="#8a9aaa" stroke-width="3" opacity=".5"/>
      <path d="M-10 -100 v96 M-8 -40 h14" stroke="#1a2216" stroke-width="3"/><rect x="-190" y="-8" width="30" height="8" rx="3" fill="#8a8a80"/><rect x="160" y="-8" width="40" height="8" rx="3" fill="#8a8a80"/>
      <circle cx="-110" cy="4" r="28" fill="#101010"/><circle cx="110" cy="4" r="28" fill="#101010"/><circle cx="-110" cy="4" r="11" fill="#6a6a60"/><circle cx="110" cy="4" r="11" fill="#6a6a60"/>
      <circle cx="-180" cy="-30" r="12" fill="#fff2c0"/><rect x="172" y="-34" width="8" height="10" fill="#a02018"/></g>
    ${glow(1170, 904, 170, 'gLampY', .35)}`;
  return { bg, fg: `${rainSvg(1920, .45)}${vignette(1920, .55)}` };
};

// doki św. Katarzyny nocą, mgła
SCENES.dockgate = function (F) {
  const brick = (x, y, w, h, c = '#4a2a20') => `<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="${c}"/>${Array.from({ length: Math.floor(h / 22) }, (_, r) => `<path d="M${x} ${y + r * 22 + 22} h${w}" stroke="#2e1a12" stroke-width="3"/>${Array.from({ length: Math.ceil(w / 56) }, (_, k) => `<path d="M${x + k * 56 + (r % 2 ? 28 : 0)} ${y + r * 22} v22" stroke="#2e1a12" stroke-width="3"/>`).join('')}`).join('')}`;
  const bars = (x0, x1, top, bot, step = 26) => Array.from({ length: Math.floor((x1 - x0) / step) + 1 }, (_, i) => { const x = x0 + i * step; return `<path d="M${x} ${bot} V${top}" stroke="#14161a" stroke-width="7"/><path d="M${x - 7} ${top + 4} L${x} ${top - 16} L${x + 7} ${top + 4}z" fill="#14161a"/>`; }).join('');
  const open = F.guardAway;
  const bg = `${defs0}<rect width="1920" height="1080" fill="url(#nightSky)"/>
    <!-- za ogrodzeniem: doki we mgle -->
    <g opacity=".75"><path d="M820 520 V250 M880 520 V250 M820 250 L1180 210 M850 250 L1180 210" stroke="#1c2230" stroke-width="12"/><path d="M1150 212 V380" stroke="#1c2230" stroke-width="4"/><rect x="1136" y="380" width="28" height="22" fill="#1c2230"/>
      <path d="M1320 560 V300 L1500 330 V560z" fill="#1a2030"/><path d="M1300 300 L1410 250 L1520 300" stroke="#1a2030" stroke-width="14" fill="none"/>
      <path d="M1640 560 V160 M1760 560 V200" stroke="#161c28" stroke-width="10"/><path d="M1640 200 H1760 M1640 280 H1760" stroke="#161c28" stroke-width="5"/><rect x="1644" y="160" width="70" height="40" fill="#5a1410" opacity=".8"/>
      <path d="M940 560 V380 H1120 V560z" fill="#202634"/><rect x="980" y="420" width="40" height="30" fill="#c8a050" opacity=".5"/></g>
    ${glow(1060, 420, 320, 'gWarm', .18)}
    <rect y="560" width="1920" height="320" fill="#141a24" opacity=".5"/>
    <!-- mur z cegły z tablicą -->
    ${brick(0, 470, 760, 410)}<rect x="0" y="456" width="760" height="20" fill="#2a1a14"/>
    <g transform="translate(150 560)"><rect width="440" height="140" fill="#1e2a1e" stroke="#c8b070" stroke-width="5"/><text x="220" y="48" text-anchor="middle" font-family="Cinzel,serif" font-size="34" font-weight="700" fill="#e8d8a0">ST KATHARINE DOCK</text>
      <text x="220" y="86" text-anchor="middle" font-family="Cinzel,serif" font-size="20" fill="#d0c090">PORT OF LONDON AUTHORITY</text><text x="220" y="120" text-anchor="middle" font-family="Cinzel,serif" font-size="17" fill="#c0a070">NO ADMITTANCE WITHOUT PASS</text></g>
    <g transform="translate(560 760)"><rect width="150" height="96" fill="#d8ccb0" opacity=".85"/><text x="75" y="26" text-anchor="middle" font-family="Cinzel,serif" font-size="15" fill="#5a1a10">HANSEATIC LINE</text><text x="75" y="52" text-anchor="middle" font-family="serif" font-size="14" fill="#2a2a2a">→ Hamburg</text><text x="75" y="76" text-anchor="middle" font-family="serif" font-size="13" fill="#2a2a2a">„Hanseatic Star” 5:30</text></g>
    <!-- słupy bramy -->
    ${brick(760, 400, 80, 480, '#54302a')}<rect x="750" y="384" width="100" height="22" fill="#2a1a14"/>${brick(1240, 400, 80, 480, '#54302a')}<rect x="1230" y="384" width="100" height="22" fill="#2a1a14"/>
    ${gasLamp(800, 384)}${gasLamp(1280, 384)}
    <!-- brama: dwa skrzydła z prętów, w lewym furtka -->
    <path d="M840 540 H1240 M840 700 H1240 M840 860 H1240" stroke="#14161a" stroke-width="10"/>${bars(852, 1230, 540, 870, 24)}
    <path d="M1040 520 V870" stroke="#0c0e10" stroke-width="12"/><path d="M846 520 Q1040 460 1234 520" stroke="#14161a" stroke-width="10" fill="none"/>
    <g transform="translate(940 690)"><rect x="-20" y="-14" width="40" height="34" rx="4" fill="#3a3020" stroke="#8a7a40" stroke-width="3"/><path d="M-8 -14 v-14 a8 8 0 0 1 16 0 v14" stroke="#8a7a40" stroke-width="5" fill="none"/></g>
    ${open ? '<path d="M872 600 h120 v268 h-120z" fill="#0a0c10" opacity=".9"/><path d="M872 600 L812 590 V872 L872 868" fill="none" stroke="#14161a" stroke-width="8"/>' : '<path d="M872 600 h120 v268 h-120z" fill="none" stroke="#14161a" stroke-width="6"/>'}
    <!-- wartownia -->
    <g transform="translate(1340 880)">${brick(0, -330, 260, 330, '#5a3426')}<path d="M-20 -330 L130 -400 L280 -330z" fill="#2a1e1a"/><rect x="-20" y="-336" width="300" height="12" fill="#1a1210"/>
      <rect x="30" y="-260" width="110" height="90" fill="${open ? '#f0c878' : '#d8a858'}" stroke="#1a1210" stroke-width="8"/><path d="M85 -260 V-170 M30 -215 H140" stroke="#1a1210" stroke-width="5"/>
      ${open ? '<g fill="#2a2018"><circle cx="100" cy="-222" r="13"/><path d="M84 -170 Q86 -206 100 -208 Q116 -206 118 -170z"/><path d="M88 -232 h24 v-8 h-24z"/><rect x="56" y="-196" width="16" height="22"/></g>' : '<rect x="56" y="-196" width="16" height="22" fill="#2a2018"/><path d="M64 -196 q10 -16 20 -6" stroke="#2a2018" stroke-width="3" fill="none"/>'}
      <rect x="170" y="-230" width="64" height="230" fill="#2e1e14" stroke="#1a1210" stroke-width="6"/><circle cx="222" cy="-116" r="5" fill="#c9a24a"/>
      <text x="85" y="-290" text-anchor="middle" font-family="Cinzel,serif" font-size="22" font-weight="700" fill="#e8d8a0">GATE  ·  PASSES</text></g>
    ${glow(1425, 670, 220, 'gWarm', open ? .5 : .35)}
    <!-- sztachety z drutem kolczastym -->
    <rect x="1600" y="590" width="320" height="16" fill="#14161a"/><rect x="1600" y="820" width="320" height="16" fill="#14161a"/>${bars(1612, 1920, 560, 880, 22)}
    <path d="M1600 548 ${Array.from({ length: 16 }, (_, i) => `q10 -14 20 0`).join(' ')}" stroke="#3a3a40" stroke-width="3" fill="none"/>
    <!-- ulica -->
    <rect y="860" width="1920" height="220" fill="#24221e"/>
    ${Array.from({ length: 6 }, (_, r) => `<path d="M0 ${880 + r * 34} H1920" stroke="#1c1a16" stroke-width="3"/>`).join('')}
    <rect x="0" y="860" width="1920" height="14" fill="#3a3630"/>
    ${Array.from({ length: 9 }, (_, i) => `<ellipse cx="${120 + i * 210}" cy="${960 + (i % 3) * 30}" rx="${60 + i % 3 * 20}" ry="8" fill="#5a6a7a" opacity=".22"/>`).join('')}`;
  const fog = `<g class="fogDrift" opacity=".5">${[0, 1, 2, 3, 4].map(i => `<ellipse cx="${200 + i * 420}" cy="${700 + (i % 2) * 140}" rx="520" ry="80" fill="#8a96a4" opacity=".32"/>`).join('')}</g>`;
  return { bg, fg: `${fog}${vignette(1920, .55)}` };
};
// żelazna rynna pod okapem magazynu (współrzędne w układzie magazynu: x 0–560, okap na y −460)
function dockGutter(F) {
  const br = Array.from({ length: 9 }, (_, i) => `<path d="M${-12 + i * 73} -468 v26" stroke="#2a2c30" stroke-width="5"/>`).join('');
  const g = `<path d="M-22 -462 H582 V-446 Q580 -436 570 -436 H-12 Q-22 -436 -22 -446Z" fill="#6a7076" stroke="#2a2c30" stroke-width="3"/>
    <path d="M-20 -459 H580" stroke="#b8c0c6" stroke-width="3" opacity=".8"/>${br}
    <path d="M-10 -436 v30 q0 10 10 16 V-10 q0 10 -14 10" stroke="#5a6066" stroke-width="16" fill="none"/><path d="M-6 -430 V-12" stroke="#a0a8ae" stroke-width="3" opacity=".6"/>
    ${[-380, -260, -140].map(y => `<rect x="-14" y="${y}" width="28" height="8" fill="#2a2c30"/>`).join('')}`;
  // kotwiczka zaczepiona o rynnę na x=300 (scena: 1000), lina do ziemi
  const k = F.grappleHung ? `<g><path d="M300 -452 q-14 -20 -4 -30 M300 -452 q14 -20 4 -30 M300 -452 v-30" stroke="#c0c4c8" stroke-width="6" fill="none" stroke-linecap="round"/>
    <path d="M300 -446 Q306 -230 298 -10 q-4 10 18 10 q20 0 26 -8" stroke="#c8b488" stroke-width="6" fill="none"/><path d="M302 -440 Q308 -230 300 -12" stroke="#f0e0b0" stroke-width="1.5" fill="none" opacity=".6"/></g>` : '';
  return g + k;
}
SCENES.docks = function (F) {
  const bg = `${defs0}<rect width="1920" height="1080" fill="url(#nightSky)"/>
    <!-- statek -->
    <g transform="translate(1180 560)"><path d="M0 0 H740 L700 120 H40z" fill="#1a1c22"/><rect x="120" y="-120" width="360" height="120" fill="#2a2c34"/><rect x="200" y="-200" width="70" height="80" fill="#3a1a14"/><rect x="200" y="-200" width="70" height="20" fill="#0a0a0a"/>${[150, 230, 310, 390].map(x => `<circle cx="${x}" cy="-60" r="12" fill="#e8c070" opacity=".7"/>`).join('')}<text x="380" y="80" text-anchor="middle" font-family="Cinzel,serif" font-size="34" fill="#c8c8c8">HANSEATIC STAR</text>
      <path d="M680 -40 V-260" stroke="#3a3a3a" stroke-width="8"/><rect x="684" y="-260" width="90" height="56" fill="#9a1a14"/><circle cx="729" cy="-232" r="20" fill="#e8e8e8"/></g>
    <rect y="680" width="1920" height="60" fill="#0e1a24"/><path d="M0 700 Q480 690 960 704 T1920 700" stroke="#3a5a7a" stroke-width="3" fill="none" opacity=".5"/>
    <!-- dźwig -->
    <g transform="translate(300 860)"><path d="M0 0 V-560 M60 0 V-560" stroke="#3a3428" stroke-width="16"/>${Array.from({ length: 10 }, (_, i) => `<path d="M0 ${-i * 56} L60 ${-i * 56 - 56} M60 ${-i * 56} L0 ${-i * 56 - 56}" stroke="#3a3428" stroke-width="6"/>`).join('')}<path d="M-60 -560 H520" stroke="#3a3428" stroke-width="20"/><rect x="-20" y="-200" width="100" height="80" fill="#2a2a22"/></g>
    <!-- dźwignia dźwigu przy podstawie: skrzynka sterownicza z czerwoną rączką -->
    <g transform="translate(214 860)"><rect x="0" y="-70" width="56" height="70" rx="4" fill="#4a4438" stroke="#1e1a14" stroke-width="4"/><rect x="8" y="-60" width="40" height="10" fill="#2a2620"/>
      <g transform="rotate(${F.hookDown ? 50 : -40} 28 -62)"><path d="M28 -62 V-122" stroke="#9a9488" stroke-width="7" stroke-linecap="round"/><circle cx="28" cy="-126" r="9" fill="#c8301e" stroke="#5a1408" stroke-width="3"/></g>
      <circle cx="28" cy="-62" r="7" fill="#2a2620"/></g>
    <!-- magazyn z świetlikiem -->
    <g transform="translate(700 860)"><rect x="0" y="-460" width="560" height="460" fill="#3a2a22"/>${Array.from({ length: 10 }, (_, i) => `<path d="M0 ${-440 + i * 44} H560" stroke="#2e2018" stroke-width="3"/>`).join('')}<path d="M-20 -460 L280 -560 L580 -460Z" fill="#2a1e18"/><path d="M220 -520 L340 -520 L360 -480 L200 -480z" fill="#f0d090" opacity=".9"/>${glow(280, -500, 160, 'gLampY', .6)}
      <rect x="200" y="-200" width="160" height="200" fill="#1a120c"/><text x="280" y="-230" text-anchor="middle" font-family="Cinzel,serif" font-size="22" fill="#a89a80">WAREHOUSE 7</text>
      ${dockGutter(F)}
      <g transform="translate(520 0)"><path d="M0 0 V-460 M40 0 V-460" stroke="#5a5048" stroke-width="6"/>${Array.from({ length: 12 }, (_, i) => i > 3 ? `<path d="M0 ${-i * 38} H40" stroke="#5a5048" stroke-width="5"/>` : '').join('')}</g></g>
    <!-- lina i hak dźwigu: przed ścianą magazynu (opuszczony — wisi przy rynnie aż do ziemi) -->
    <g transform="translate(300 860)">${(() => {
      // F.hookDrop — właśnie pociągnięto dźwignię: lina rozwija się, hak zjeżdża z kołysaniem (SMIL, 1.8 s)
      const y = F.hookDown ? -40 : -380, an = F.hookDown && F.hookDrop, D = '1.8s', K = 'keyTimes="0;.75;.88;1" values';
      const ln = c => `<line x1="470" y1="-560" x2="470" y2="${y}" stroke="${c}"${an ? '' : ''}>${an ? `<animate attributeName="y2" ${K}="-380;-30;-48;-40" dur="${D}" fill="freeze"/>` : ''}</line>`;
      return `<g stroke-width="5">${ln('#8a8478')}</g><g stroke-width="1.5" opacity=".5">${ln('#c8c0b0')}</g>
      <g>${an ? `<animateTransform attributeName="transform" type="translate" ${K}="0 -340;0 10;0 -8;0 0" dur="${D}" fill="freeze"/>` : ''}
        <g>${an ? `<animateTransform attributeName="transform" type="rotate" values="0 470 ${y};0 470 ${y};9 470 ${y};-6 470 ${y};3 470 ${y};0 470 ${y}" keyTimes="0;.7;.8;.88;.95;1" dur="2.4s" fill="freeze"/>` : ''}
        <path d="M462 ${y} v14 q0 18 14 18 q14 0 14 -14" stroke="#9a9a9a" stroke-width="7" fill="none" stroke-linecap="round"/></g></g>`;
    })()}</g>
    <rect y="860" width="1920" height="220" fill="#2a2620"/>${Array.from({ length: 40 }, (_, i) => `<path d="M${i * 50} 860 V1080" stroke="#221e18" stroke-width="3"/>`).join('')}
    <!-- skrzynie -->
    ${[[480, 860], [560, 860], [520, 790]].map(([x, y]) => `<g><rect x="${x - 40}" y="${y - 70}" width="80" height="70" fill="#7a5a30" stroke="#3a2410" stroke-width="4"/><path d="M${x - 40} ${y - 70} l80 70 M${x + 40} ${y - 70} l-80 70" stroke="#3a2410" stroke-width="3"/></g>`).join('')}
    ${F.hookD ? '' : '<g transform="translate(650 870)"><path d="M-34 0 v-74 q34 -10 68 0 v74z" fill="#3a2a1a" stroke="#1a120a" stroke-width="4"/><path d="M-34 -50 h68 M-34 -22 h68" stroke="#1a120a" stroke-width="5"/><path d="M20 -78 v18 q0 12 -10 12" stroke="#8a8a90" stroke-width="6" fill="none" stroke-linecap="round"/></g>'}
    <g transform="translate(1005 870)"><path d="M-22 0 v-40 q22 -12 44 0 v40z" fill="#2a2a2e"/><ellipse cx="0" cy="-42" rx="26" ry="9" fill="#3a3a40"/>${F.ropeD ? '' : '<ellipse cx="0" cy="-30" rx="26" ry="8" fill="none" stroke="#9a8a6a" stroke-width="6"/><ellipse cx="0" cy="-20" rx="25" ry="7" fill="none" stroke="#8a7a5a" stroke-width="6"/><path d="M24 -18 q30 10 26 18 h-20" stroke="#9a8a6a" stroke-width="6" fill="none"/>'}</g>
    <g transform="translate(${F.crateMoved ? 1180 : 1500} 860)"><rect x="-60" y="-100" width="120" height="100" fill="#8a6a3a" stroke="#3a2410" stroke-width="5"/><text x="0" y="-44" text-anchor="middle" font-family="Cinzel,serif" font-size="16" fill="#2a1a0a">ALEXANDRIA</text></g>
    <!-- brama -->
    <rect x="1560" y="600" width="360" height="12" fill="#14161a"/><rect x="1560" y="820" width="360" height="12" fill="#14161a"/>${Array.from({ length: 17 }, (_, i) => `<path d="M${1566 + i * 22} 870 V580" stroke="#14161a" stroke-width="6"/><path d="M${1560 + i * 22} 584 l6 -16 l6 16z" fill="#14161a"/>`).join('')}
    <rect x="1600" y="520" width="34" height="350" fill="#3a2420"/><rect x="1800" y="520" width="34" height="350" fill="#3a2420"/><path d="M1634 560 Q1717 520 1800 560" stroke="#14161a" stroke-width="8" fill="none"/>
    <rect x="1700" y="700" width="200" height="12" fill="#c8a050" opacity=".25"/>
    ${gasLamp(1680, 870)}`;
  const fog = `<g class="fogDrift" opacity=".55">${[0, 1, 2, 3, 4].map(i => `<ellipse cx="${200 + i * 420}" cy="${760 + (i % 2) * 120}" rx="520" ry="80" fill="#8a96a4" opacity=".35"/>`).join('')}</g>`;
  return { bg, fg: `${fog}${vignette(1920, .55)}` };
};

/* ---------- Kair: hol hotelu „Nefertari” o zmierzchu ---------- */
SCENES.cairo = function (F) {
  const arch = (x, w) => `<g transform="translate(${x} 200)"><path d="M0 360 V110 Q${w / 2} -40 ${w} 110 V360z" fill="url(#cairoSky)"/>
    <path d="M${w * .15} 360 V250 h${w * .12} V360 M${w * .55} 360 V200 l${w * .06} -40 l${w * .06} 40 V360" fill="#2a1a2a" opacity=".85"/><circle cx="${w * .61}" cy="150" r="9" fill="#2a1a2a"/>
    <path d="M0 360 V110 Q${w / 2} -40 ${w} 110 V360" fill="none" stroke="#5a3a22" stroke-width="16"/><path d="M${w / 2} 0 V360 M0 200 H${w}" stroke="#5a3a22" stroke-width="6" opacity=".7"/></g>`;
  const bg = `<defs><linearGradient id="cairoSky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#4a3a6a"/><stop offset=".6" stop-color="#d07a4a"/><stop offset="1" stop-color="#f0b060"/></linearGradient>
      <radialGradient id="cairoLamp"><stop offset="0" stop-color="#ffe0a0" stop-opacity=".55"/><stop offset="1" stop-color="#ffe0a0" stop-opacity="0"/></radialGradient></defs>
    <rect width="1920" height="1080" fill="#c89a62"/>
    <rect width="1920" height="70" fill="#8a5a32"/>${Array.from({ length: 20 }, (_, i) => `<path d="M${i * 100} 70 l50 30 l50 -30" fill="#a8703a"/>`).join('')}
    ${Array.from({ length: 10 }, (_, i) => `<rect x="${i * 200}" y="120" width="190" height="760" fill="#d0a46c" opacity="${i % 2 ? .35 : 0}"/>`).join('')}
    ${arch(700, 360)}
    <rect x="0" y="860" width="1920" height="220" fill="#6a3a22"/>${Array.from({ length: 24 }, (_, i) => Array.from({ length: 4 }, (_, r) => `<rect x="${i * 80 + (r % 2) * 40}" y="${870 + r * 52}" width="76" height="48" fill="${(i + r) % 2 ? '#8a4a2a' : '#e8d8b8'}" opacity=".55"/>`).join('')).join('')}
    <!-- przegródki na listy za recepcją -->
    <g transform="translate(200 380)"><rect width="420" height="160" fill="#5a3418" stroke="#3a2010" stroke-width="6"/>${Array.from({ length: 6 }, (_, c) => Array.from({ length: 3 }, (_, r) => `<rect x="${10 + c * 68}" y="${10 + r * 48}" width="60" height="40" fill="#3a2010"/>${(c * 3 + r) % 4 === 1 ? `<rect x="${18 + c * 68}" y="${22 + r * 48}" width="40" height="22" fill="#f0e6cc"/>` : ''}`).join('')).join('')}
      ${F.permitT ? '' : '<rect x="290" y="64" width="44" height="26" fill="#f4ecd4"/><circle cx="312" cy="77" r="7" fill="#2a6a3a"/>'}<text x="210" y="-12" text-anchor="middle" font-family="Cinzel,serif" font-size="24" fill="#5a2a10">RECEPTION · ESTAQBAL</text></g>
    <!-- bar -->
    <g transform="translate(1180 620)"><rect width="520" height="40" fill="#4a2a14"/><rect x="20" y="-180" width="480" height="20" fill="#5a3418"/>${Array.from({ length: 9 }, (_, i) => `<rect x="${40 + i * 52}" y="${-160 - (i % 3) * 6}" width="16" height="${50 + (i % 3) * 6}" rx="4" fill="${['#2a6a3a', '#8a2a1a', '#c9a24a'][i % 3]}" opacity=".85"/>`).join('')}</g>
    <g transform="translate(1260 900)"><ellipse cx="0" cy="-130" rx="90" ry="18" fill="#3a2010"/><path d="M0 -130 V0 M-40 0 h80" stroke="#3a2010" stroke-width="10"/><rect x="-14" y="-172" width="22" height="40" rx="4" fill="#f0e6a0" opacity=".8"/></g>
    <!-- wentylator i lampy -->
    <g transform="translate(980 110)"><path d="M0 -40 V0" stroke="#3a2010" stroke-width="6"/><ellipse rx="110" ry="10" fill="#5a3418" class="fanSpin"/><circle r="14" fill="#3a2010"/></g>
    <circle cx="460" cy="250" r="260" fill="url(#cairoLamp)"/><circle cx="1440" cy="300" r="300" fill="url(#cairoLamp)"/>
    <g transform="translate(1650 900)"><path d="M-50 0 l10 -80 h80 l10 80z" fill="#8a4a2a"/>${[-60, -20, 20, 60, 0].map((a, i) => `<path d="M0 -80 Q${a} -260 ${a * 2.2} ${-220 - i * 20}" stroke="#3a6a2a" stroke-width="14" fill="none"/>`).join('')}</g>
    <!-- drzwi na ulicę -->
    <g transform="translate(1760 420)"><path d="M0 480 V80 Q80 -10 160 80 V480z" fill="#3a2010"/><path d="M10 480 V86 Q80 6 150 86 V480" fill="#f0a050" opacity=".55"/><path d="M80 20 V480" stroke="#3a2010" stroke-width="8"/></g>`;
  const fg = `<g transform="translate(200 760)"><rect width="440" height="140" fill="#6a3a1a" stroke="#3a2010" stroke-width="6"/><rect x="-10" y="-14" width="460" height="22" fill="#4a2a14"/>${Array.from({ length: 4 }, (_, i) => `<rect x="${30 + i * 104}" y="30" width="80" height="80" fill="none" stroke="#4a2a14" stroke-width="5"/>`).join('')}<path d="M380 -14 v-30 l14 -10 l14 10 v30" fill="#c9a24a"/></g>${vignette(1920, .35)}`;
  return { bg, fg };
};

/* ---------- mapy podróży ---------- */
function ukDriveSvg() {
  const P = ([lo, la]) => [Math.round((lo + 8) * 150), Math.round((58.8 - la) * 150)];
  const poly = pts => 'M' + pts.map(P).map(p => p.join(' ')).join(' L') + 'Z';
  const GB = [[-5.7, 50.05], [-3, 50.7], [1.4, 51.2], [1.75, 52.6], [0.3, 53.5], [-0.1, 54.4], [-1.6, 55.6], [-2.1, 56], [-3, 56.2], [-1.8, 57.6], [-3.3, 58.6], [-5, 58.6], [-6.2, 57.5], [-5.6, 56.5], [-5.4, 55.4], [-4.9, 54.8], [-3.2, 54.9], [-3.3, 54], [-3, 53.4], [-4.6, 53.3], [-4.2, 52.8], [-5.3, 51.8], [-3, 51.5], [-4.2, 51.2]];
  const IE = [[-6, 52.2], [-6, 54], [-5.6, 54.6], [-6.5, 55.3], [-8.2, 55.2], [-10, 54.2], [-9.8, 53.4], [-10.3, 51.9], [-9.5, 51.5], [-8, 51.8]];
  const [ex, ey] = P([-3.19, 55.95]), [lx, ly] = P([-0.12, 51.5]);
  const road = `M${ex} ${ey} C ${ex + 60} ${ey + 200}, ${lx - 120} ${ly - 300}, ${lx} ${ly}`;
  const car = '<g><rect x="-22" y="-12" width="44" height="20" rx="6" fill="#2e3a2a" stroke="#1a1008" stroke-width="3"/><circle cx="-12" cy="10" r="6" fill="#1a1008"/><circle cx="12" cy="10" r="6" fill="#1a1008"/></g>';
  return `<svg viewBox="0 0 1920 1080" class="tmap" preserveAspectRatio="xMidYMid slice" role="img" aria-label="Mapa: jazda samochodem z Edynburga do Londynu">
    <rect width="1920" height="1080" fill="#a9bec6"/><g fill="#dcc690" stroke="#7a5a30" stroke-width="5" stroke-linejoin="round"><path d="${poly(GB)}"/><path d="${poly(IE)}"/></g>
    <circle cx="${ex}" cy="${ey}" r="12" fill="#b03020"/><text x="${ex + 24}" y="${ey + 10}" font-family="Cinzel,serif" font-size="32" font-weight="700" fill="#2a1a0a">Edynburg</text>
    <circle cx="${lx}" cy="${ly}" r="12" fill="#b03020"/><text x="${lx + 24}" y="${ly + 10}" font-family="Cinzel,serif" font-size="32" font-weight="700" fill="#2a1a0a">Londyn</text>
    <path d="${road}" stroke="#2a5a2a" stroke-width="8" fill="none" stroke-dasharray="20 12"/>
    <g>${car}<animateMotion dur="6s" fill="freeze" rotate="auto" path="${road}"/></g>
    <text x="1500" y="300" font-family="Cinzel,serif" font-size="40" fill="#4a6a7a" opacity=".6" letter-spacing="10">MORZE PÓŁNOCNE</text></svg>`;
}
// widok przez świetlik: trzy papirusy pod lampą UV
function skylightSvg(uv) {
  const sheet = (x, col, rows) => `<g transform="translate(${x} 0)"><rect x="0" y="340" width="300" height="400" fill="${col}" stroke="#6a4a20" stroke-width="4"/>${rows.map((y, i) => `<path d="M20 ${380 + i * 50} h260" stroke="#5a3a18" stroke-width="5" stroke-dasharray="${8 + i % 3 * 4} 6"/>`).join('')}</g>`;
  return `<svg viewBox="0 0 1920 1080" class="tmap" preserveAspectRatio="xMidYMid slice" role="img" aria-label="Widok przez świetlik: Strass łączy trzy papirusy">
    <rect width="1920" height="1080" fill="#1a120c"/>${glow(960, 540, 760, uv ? 'gCyan' : 'gWarm', uv ? .5 : .7)}
    <rect x="420" y="280" width="1080" height="520" rx="12" fill="#4a2e18"/>
    ${sheet(500, '#e8d8a8', [0, 1, 2, 3, 4, 5])}${sheet(810, '#e0cc98', [0, 1, 2, 3, 4, 5])}${sheet(1120, '#d8c48c', [0, 1, 2, 3, 4, 5])}
    ${uv ? `<g class="uvGlow"><path d="M560 420 L700 520 L880 460 L1000 600 L1180 520 L1360 640" stroke="#ffe070" stroke-width="7" fill="none"/>${[[560, 420], [880, 460], [1000, 600], [1180, 520]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="12" fill="#fff4a0"/>`).join('')}<path d="M1340 620 l40 40 M1380 620 l-40 40" stroke="#ff8040" stroke-width="8"/><text x="960" y="770" text-anchor="middle" font-family="Cinzel,serif" font-size="30" fill="#ffe070">NEFERKARES</text></g>` : ''}
    ${[[380, 300], [1560, 320], [960, 900]].map(([x, y], i) => `<g><circle cx="${x}" cy="${y}" r="70" fill="${i === 2 ? '#e8e0d0' : '#24242a'}"/><circle cx="${x}" cy="${y}" r="48" fill="${i === 2 ? '#d8d0c0' : '#18181c'}"/></g>`).join('')}
    <path d="M300 0 V1080 M960 0 V1080 M1620 0 V1080 M0 540 H1920" stroke="#3a3a3a" stroke-width="30" opacity=".85"/><rect width="1920" height="1080" fill="#6a7a6a" opacity=".18"/>
    ${Array.from({ length: 30 }, (_, i) => `<circle cx="${(i * 197) % 1920}" cy="${(i * 331) % 1080}" r="${10 + i % 20}" fill="#3a3a2a" opacity=".12"/>`).join('')}</svg>`;
}
// odbitka złotych linii położona na mapie Marlowa (1898): Nil pod Tebami, droga na zachód, wadi, Róg i krzyżyk
function digMapSvg(blur) {
  const gold = 'M1500 640 C1380 640 1300 600 1220 610 C1120 622 1060 560 980 540 C900 520 860 470 800 430 C760 400 720 392 690 380';
  const wadi = 'M1460 760 C1300 740 1200 700 1100 690 C1000 680 930 600 860 560 C800 520 760 470 700 430';
  const hill = (x, y, k) => `<g transform="translate(${x} ${y}) scale(${k})">${[0, 1, 2, 3].map(i => `<path d="M${-150 + i * 26} 60 L-60 ${-90 + i * 30} L-10 ${-20 + i * 18} L50 ${-110 + i * 34} L${150 - i * 26} 60" fill="none" stroke="#8a6a3a" stroke-width="${3 - i * .5}" opacity="${.9 - i * .15}"/>`).join('')}</g>`;
  return `<svg viewBox="0 0 1920 1080" class="tmap" preserveAspectRatio="xMidYMid slice" role="img" aria-label="Zdjęcie złotych linii położone na mapie Marlowa: droga prowadzi do krzyżyka pod górą o dwóch rogach">
    ${blur ? '<defs><filter id="dmBlur"><feGaussianBlur stdDeviation="9 3"/></filter></defs>' : ''}
    <rect width="1920" height="1080" fill="#2a1a10"/>
    <g transform="rotate(1.5 960 540)"><rect x="160" y="90" width="1600" height="900" fill="#e8d8b0" stroke="#7a5a30" stroke-width="6"/>
      ${Array.from({ length: 14 }, (_, i) => `<path d="M160 ${150 + i * 62} H1760" stroke="#b8a070" stroke-width="1.5" opacity=".35"/>`).join('')}
      <!-- Nil i pola zachodniego brzegu -->
      <path d="M1540 90 C1520 300 1580 500 1540 700 C1510 850 1560 950 1550 990" stroke="#9ab878" stroke-width="120" fill="none" opacity=".5"/>
      <path d="M1580 90 C1560 300 1620 500 1580 700 C1550 850 1600 950 1590 990" stroke="#5a86b0" stroke-width="34" fill="none"/>
      <text x="1650" y="420" font-family="Cinzel,serif" font-size="34" fill="#3a5a88" transform="rotate(84 1650 420)" letter-spacing="10">NIL</text>
      <g fill="#7a5a30">${[[1660, 560], [1690, 600], [1640, 620], [1700, 650]].map(([x, y]) => `<rect x="${x}" y="${y}" width="22" height="16"/>`).join('')}</g>
      <text x="1680" y="700" font-family="Cinzel,serif" font-size="30" fill="#3a2410" text-anchor="middle">Teby / Luksor</text>
      <!-- wadi i góry -->
      <path d="${wadi}" stroke="#a88a58" stroke-width="10" stroke-dasharray="4 12" fill="none" stroke-linecap="round"/>
      <text x="1150" y="745" font-family="Georgia,serif" font-style="italic" font-size="26" fill="#6a4a20">wyschnięte wadi</text>
      ${hill(640, 320, 1.4)}${hill(420, 500, .9)}${hill(980, 300, .8)}
      <text x="640" y="210" font-family="Cinzel,serif" font-size="32" fill="#3a2410" text-anchor="middle">Róg</text>
      <text x="520" y="640" font-family="Cinzel,serif" font-size="30" fill="#3a2410" text-anchor="middle" letter-spacing="6">DOLINA KRÓLÓW</text>
      <!-- krzyżyk Marlowa i podpis -->
      <path d="M660 360 l40 40 M700 360 l-40 40" stroke="#b02a1a" stroke-width="9" stroke-linecap="round"/>
      <text x="300" y="940" font-family="Georgia,serif" font-style="italic" font-size="34" fill="#4a3018">H. Marlow, 1898</text>
      <!-- odbitka: przezroczysta warstwa ze złotymi liniami i gwiazdą Sopdet -->
      <g opacity="0"><animate attributeName="opacity" from="0" to="1" begin=".6s" dur="1.2s" fill="freeze"/>
        <rect x="560" y="200" width="1020" height="620" fill="#1a1010" opacity=".18" stroke="#3a2a20" stroke-width="3" stroke-dasharray="10 8"/>
        <g ${blur ? 'filter="url(#dmBlur)"' : ''}>
          <path d="${gold}" pathLength="1" stroke="#ffd860" stroke-width="10" fill="none" stroke-linecap="round" stroke-dasharray="1 1" stroke-dashoffset="1" style="filter:drop-shadow(0 0 8px #ffd860)"><animate attributeName="stroke-dashoffset" from="1" to="${blur ? .55 : 0}" begin="1.6s" dur="${blur ? 2.6 : 4.5}s" fill="freeze"/></path>
        </g>
        ${blur ? `<g opacity="0"><animate attributeName="opacity" from="0" to="1" begin="4.2s" dur="1s" fill="freeze"/><ellipse cx="930" cy="520" rx="190" ry="70" fill="#8a8070" opacity=".55" filter="url(#dmBlur)" transform="rotate(-20 930 520)"/><text x="930" y="540" text-anchor="middle" font-family="Georgia,serif" font-style="italic" font-size="30" fill="#3a2a1a">rozmazane</text></g>` : ''}
        <g transform="translate(760 250)"><path d="M0 -26 L7 -7 L27 -7 L11 5 L17 25 L0 13 L-17 25 L-11 5 L-27 -7 L-7 -7Z" fill="#ffd860"/><text x="40" y="10" font-family="Cinzel,serif" font-size="26" fill="#6a4a10">Sopdet</text></g>
        <path d="M760 250 L680 380" stroke="#ffd860" stroke-width="3" stroke-dasharray="6 8" opacity=".8"/>
      </g>
      ${blur ? '<text x="760" y="420" font-family="Cinzel,serif" font-size="90" font-weight="700" fill="#b02a1a" opacity="0">?<animate attributeName="opacity" from="0" to="1" begin="6.2s" dur=".6s" fill="freeze"/></text>' : ''}
      <circle cx="680" cy="380" r="70" fill="none" stroke="#b02a1a" stroke-width="5" opacity="0"${blur ? ' visibility="hidden"' : ''}><animate attributeName="opacity" from="0" to="1" begin="6.2s" dur=".6s" fill="freeze"/><animate attributeName="r" values="90;66;74" begin="6.2s" dur="1.2s" fill="freeze"/></circle>
    </g>
  </svg>`;
}
function photoSvg(blur) {
  return `<svg viewBox="0 0 1920 1080" class="tmap" preserveAspectRatio="xMidYMid slice" role="img" aria-label="Fotografia połączonych papirusów${blur ? ' (poruszona)' : ''}">${blur ? '<defs><filter id="phBlur"><feGaussianBlur stdDeviation="7 2"/></filter></defs>' : ''}
    <rect width="1920" height="1080" fill="#1a0e08"/><rect x="0" y="0" width="1920" height="1080" fill="#5a0a06" opacity=".4"/>
    <g transform="rotate(-3 960 540)"><rect x="420" y="170" width="1080" height="740" fill="#f4f0e4"/>${blur ? '<g filter="url(#phBlur)">' : '<g>'}<rect x="460" y="210" width="1000" height="620" fill="#b8a888"/>
      ${[0, 1, 2].map(i => `<rect x="${500 + i * 320}" y="260" width="300" height="520" fill="#cdbd9a" stroke="#8a7a5a" stroke-width="3"/>`).join('')}
      <path d="M560 360 L700 460 L880 400 L1000 540 L1180 460 L1360 580" stroke="#5a4a30" stroke-width="6" fill="none"/><path d="M1340 560 l40 40 M1380 560 l-40 40" stroke="#5a3a20" stroke-width="8"/></g>
      <text x="960" y="880" text-anchor="middle" font-family="Caveat, cursive" font-size="44" fill="#3a2a1a">St Katharine, 3:14 — L.S.</text></g></svg>`;
}
