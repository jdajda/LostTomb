/* Pokolenie sceny: skok z panelu deweloperskiego, wczytanie rozdziału, nowa gra czy wyjście do menu
   unieważniają wszystkie zaplanowane wcześniej zdarzenia (setTimeout) — inaczej zaległa plansza podróży
   albo kwestia z poprzedniej sceny przenosiła gracza w zupełnie inne miejsce (np. do kolegium). */
let sceneGen = 0;
(() => { const st = window.setTimeout.bind(window);
  window.setTimeout = (fn, ms, ...a) => { if (typeof fn !== 'function') return st(fn, ms, ...a); const g = sceneGen; return st(() => { if (g === sceneGen) fn(...a); }, ms); }; })();
function cancelPending() { sceneGen++; }
/* Dźwięk: muzyka i efekty syntezowane w Web Audio (bez plików audio). */
const mf = m => 440 * 2 ** ((m - 69) / 12);
const STEP = 60 / 84 / 2;
const SONG = {
  explore: { bars: 8, lead: 'horn', vol: .055, drum: 'D..TT.D.',
    chords: [[50,57,62,65],[51,58,63,67],[50,57,62,66],[48,55,60,63],[46,53,58,62],[51,55,58,63],[45,52,57,61],[50,57,62,66]],
    mel: [[0,62,3],[3,63,1],[4,66,4],[8,67,2],[10,66,2],[12,63,4],[16,62,3],[19,63,1],[20,66,2],[22,69,2],[24,70,4],[28,67,4],[32,70,3],[35,69,1],[36,67,2],[38,66,2],[40,67,6],[46,63,2],[48,64,2],[50,61,2],[52,64,2],[54,67,2],[56,66,8]] },
  tense: { bars: 4, lead: 'brass', vol: .06, drum: 'D..D..D.', ost: true,
    chords: [[50,57,62,65],[51,58,63,67],[50,57,62,65],[49,55,58,64]],
    mel: [[0,50,6],[8,51,6],[16,50,4],[20,53,4],[24,52,8]] },
  triumph: { bars: 8, lead: 'brass', vol: .075, drum: 'D...D.TT',
    chords: [[50,57,62,66],[43,55,59,62],[45,52,57,61],[50,57,62,66],[47,54,59,62],[43,55,59,62],[45,52,57,61],[50,57,62,66]],
    mel: [[0,57,1],[1,62,1],[2,66,4],[6,64,1],[7,66,1],[8,67,4],[12,66,2],[14,64,2],[16,69,6],[22,66,2],[24,74,8],[32,71,3],[35,69,1],[36,67,4],[40,69,3],[43,67,1],[44,66,4],[48,64,4],[52,66,2],[54,67,2],[56,62,8]] }
};
/* ---------- MOTYW PRZYGODY: oryginalny marsz heroiczny ----------
   Kompozycja własna (16 taktów, C-dur): fanfara trąbek z kropkowanym rytmem i skokiem o kwintę,
   druga trąbka tercję niżej, bas „um-pa”, werbel marszowy, kotły na końcach fraz.
   Zapis: [ćwierćnuta startu, nuta MIDI, długość w ćwierćnutach]. */
const beats = a => a.map(([b, n, d]) => [Math.round(b * 4), n, Math.round(d * 4)]);
const CH = { C: [48, 55, 60, 64], G: [43, 55, 59, 62], F: [41, 53, 57, 60], Dm: [50, 57, 62, 65], Am: [45, 52, 57, 60], E: [40, 52, 56, 59], Em: [40, 52, 55, 59] };
SONG.adventure = {
  step: 60 / 116 / 4, bars: 32, lead: 'fanfare', vol: .05, drum: 'D.TTD.T.', bass: 'R...F...', harm: true, timp: false, roll: true,
  chords: 'C C C G F Dm G C C Am G G F G C G Am F C Am Dm G G G Am F G E C G C C'.split(' ').map(k => CH[k]),
  mel: beats([
    // A — fanfara
    [0, 72, .75], [.75, 72, .25], [1, 79, 1.5], [2.5, 77, .5], [3, 76, .5], [3.5, 77, .5],
    [4, 79, 1], [5, 76, .75], [5.75, 72, .25], [6, 74, 2],
    [8, 69, .75], [8.75, 69, .25], [9, 77, 1.5], [10.5, 76, .5], [11, 74, .5], [11.5, 76, .5],
    [12, 77, 1], [13, 74, .75], [13.75, 71, .25], [14, 72, 1.5], [15, 67, .5], [15.5, 71, .5],
    // A' — wznosząca odpowiedź
    [16, 72, .75], [16.75, 72, .25], [17, 79, 1.5], [18.5, 81, .5], [19, 83, .5], [19.5, 84, .5],
    [20, 86, 1.5], [21.5, 84, .5], [22, 83, .5], [22.5, 81, .5], [23, 79, 1],
    [24, 81, .75], [24.75, 77, .25], [25, 76, 1], [26, 74, .75], [26.75, 79, .25], [27, 79, 1],
    [28, 84, 3], [31, 67, .5], [31.5, 71, .5],
    // B — liryczna część (a-moll → G)
    [32, 76, 2], [34, 81, 1], [35, 79, .5], [35.5, 77, .5],
    [36, 76, 1.5], [37.5, 74, .5], [38, 72, 1], [39, 76, 1],
    [40, 74, 2], [42, 79, 1], [43, 77, .5], [43.5, 76, .5],
    [44, 74, 3], [47, 67, 1],
    [48, 76, 2], [50, 81, 1], [51, 83, .5], [51.5, 84, .5],
    [52, 86, 1.5], [53.5, 84, .5], [54, 83, 1], [55, 81, 1],
    [56, 79, .75], [56.75, 79, .25], [57, 84, 1], [58, 83, .75], [58.75, 86, .25], [59, 86, 1],
    [60, 84, 3]
  ])
};
// druga trąbka: tercja diatoniczna niżej (skala C-dur)
const harm3 = n => { const sc = [0, 2, 4, 5, 7, 9, 11], o = Math.floor(n / 12), i = sc.indexOf(n % 12); if (i < 0) return n - 3; const j = i - 2; return (o + (j < 0 ? -1 : 0)) * 12 + sc[(j + 7) % 7]; };

/* ---------- Muzyka z plików (folder music/) ----------
   Gdy pliki są dostępne, grają zamiast muzyki syntezowanej (efekty dźwiękowe zostają).
   Jeśli pliku brak lub nie da się go odtworzyć, gra wraca do muzyki syntezowanej.
   Uwaga: nagrania filmowe są chronione prawem autorskim — tylko do prywatnej gry. */
const MUSIC_FILES = {
  explore: 'music/key-discovery.mp3',
  tense: 'music/key-discovery.mp3',
  adventure: 'music/adventure.mp3',
  triumph: 'music/adventure.mp3',
  chase: 'music/chase.mp3',
  endtitles: 'music/endtitles.mp3',
  college: 'music/college.mp3',
  secrets: 'music/secrets.mp3',
  flight: 'music/flight.mp3',
  action: 'music/action.mp3',
  serious: 'music/serious.mp3',
  museum: 'music/intro.mp3'
};
const MUSIC_VOL = .5;
const FM = {
  ok: true, els: {}, cur: null,
  el(url) {
    if (this.els[url]) return this.els[url];
    const a = new Audio(encodeURI(url)); a.loop = true; a.preload = 'auto'; a.volume = 0; a.muted = !A.on;
    a.addEventListener('error', () => { this.ok = false; this.stopAll(); }); // brak pliku → muzyka syntezowana
    return this.els[url] = a;
  },
  fade(a, to, ms, done) {
    clearInterval(a._f); const from = a.volume, t0 = performance.now();
    a._f = setInterval(() => { if (to > 0 && !A.on) { clearInterval(a._f); a.volume = 0; a.pause(); return; } const k = Math.min(1, (performance.now() - t0) / ms); a.volume = from + (to - from) * k; if (k >= 1) { clearInterval(a._f); done && done(); } }, 40);
  },
  play(mood) {
    if (!this.ok) return; const url = MUSIC_FILES[mood]; if (!url) return;
    const next = this.el(url);
    if (this.cur && this.cur !== next) { const old = this.cur; this.fade(old, 0, 1200, () => old.pause()); }
    this.cur = next;
    if (!A.on) { this.stopAll(); return; }
    const p = next.play(); if (p && p.catch) p.catch(() => {});
    this.fade(next, MUSIC_VOL, 1500);
  },
  stopAll() { Object.values(this.els).forEach(a => { clearInterval(a._f); a.pause(); }); },
  // twarde wyciszenie: wszystkie pliki naraz (muted + pauza), żeby nic nie grało po wyłączeniu dźwięku
  mute(on) {
    Object.values(this.els).forEach(a => { a.muted = !on; if (!on) { clearInterval(a._f); a.volume = 0; a.pause(); } });
    if (on && this.cur && this.ok) { const p = this.cur.play(); if (p && p.catch) p.catch(() => {}); this.fade(this.cur, MUSIC_VOL, 600); }
  }
};

const A = {
  ctx: null, on: true, mood: 'explore', want: 'explore', step: 0, next: 0, amb: null,
  init() {
    if (this.ctx) { this.ctx.resume && this.ctx.resume(); return; }
    const AC = window.AudioContext || window.webkitAudioContext; if (!AC) return;
    const c = this.ctx = new AC();
    this.master = c.createGain(); this.master.gain.value = this.on ? .85 : 0;
    const comp = c.createDynamicsCompressor(); this.master.connect(comp); comp.connect(c.destination);
    const len = c.sampleRate * 3, ir = c.createBuffer(2, len, c.sampleRate);
    for (let ch = 0; ch < 2; ch++) { const d = ir.getChannelData(ch); for (let i = 0; i < len; i++) d[i] = (Math.random() * 2 - 1) * (1 - i / len) ** 3; }
    this.rev = c.createConvolver(); this.rev.buffer = ir;
    const rg = c.createGain(); rg.gain.value = .4; this.rev.connect(rg); rg.connect(this.master);
    this.mus = c.createGain(); this.mus.gain.value = .55; this.mus.connect(this.master); this.mus.connect(this.rev);
    this.fx = c.createGain(); this.fx.gain.value = .9; this.fx.connect(this.master); this.fx.connect(this.rev);
    const nb = c.createBuffer(1, c.sampleRate * 2, c.sampleRate), nd = nb.getChannelData(0);
    for (let i = 0; i < nd.length; i++) nd[i] = Math.random() * 2 - 1;
    this.nbuf = nb;
    // wiatr
    const ws = c.createBufferSource(); ws.buffer = nb; ws.loop = true;
    const wf = c.createBiquadFilter(); wf.type = 'bandpass'; wf.frequency.value = 450; wf.Q.value = .8;
    const lfo = c.createOscillator(), lg = c.createGain(); lfo.frequency.value = .13; lg.gain.value = 250; lfo.connect(lg); lg.connect(wf.frequency); lfo.start();
    this.windG = c.createGain(); this.windG.gain.value = 0;
    ws.connect(wf); wf.connect(this.windG); this.windG.connect(this.fx); ws.start();
    this.next = c.currentTime + .1;
    setInterval(() => this.sched(), 40);
    this.setAmb(this.amb);
    FM.play(this.want);
  },
  toggle() { this.on = !this.on; if (this.ctx) this.master.gain.setTargetAtTime(this.on ? .85 : 0, this.ctx.currentTime, .05); FM.mute(this.on); return this.on; },
  setMood(m) { if (!SONG[m]) return; this.want = m; if (this.ctx) FM.play(m); }, // scena bez nastroju — gra dalej to, co grało
  setAmb(a) { this.amb = a; if (this.ctx) this.windG.gain.setTargetAtTime(a === 'wind' ? (this.ambLv || .09) : 0 /* wiatr cichy — tło, nie ściana szumu nad muzyką */, this.ctx.currentTime, .8); },
  tone({ f, t, d, type = 'sawtooth', vol = .1, a = .02, r = .3, cut = 2000, cut2, peak, det = [0], bus }) {
    const c = this.ctx, g = c.createGain(), fl = c.createBiquadFilter();
    fl.type = 'lowpass'; fl.frequency.setValueAtTime(cut, t);
    if (peak) { fl.frequency.linearRampToValueAtTime(peak, t + .08); fl.frequency.linearRampToValueAtTime(cut2 || cut, t + Math.min(d, .5)); }
    else if (cut2) fl.frequency.exponentialRampToValueAtTime(cut2, t + d);
    g.gain.setValueAtTime(0, t); g.gain.linearRampToValueAtTime(vol, t + a);
    g.gain.setValueAtTime(vol, Math.max(t + a, t + d - r)); g.gain.linearRampToValueAtTime(0, t + d);
    fl.connect(g); g.connect(bus || this.fx);
    det.forEach(dt => { const o = c.createOscillator(); o.type = type; o.frequency.value = f; o.detune.value = dt; o.connect(fl); o.start(t); o.stop(t + d + .05); });
  },
  noise({ t, d, vol = .3, f = 1000, f2, q = 1, type = 'bandpass', a = .01, bus }) {
    const c = this.ctx, s = c.createBufferSource(), fl = c.createBiquadFilter(), g = c.createGain();
    s.buffer = this.nbuf; s.loop = true; fl.type = type; fl.Q.value = q;
    fl.frequency.setValueAtTime(f, t); if (f2) fl.frequency.exponentialRampToValueAtTime(f2, t + d);
    g.gain.setValueAtTime(0, t); g.gain.linearRampToValueAtTime(vol, t + a); g.gain.exponentialRampToValueAtTime(.001, t + d);
    s.connect(fl); fl.connect(g); g.connect(bus || this.fx); s.start(t, Math.random()); s.stop(t + d + .05);
  },
  boom(t, f, vol, d = 1.4, bus) {
    const c = this.ctx, o = c.createOscillator(), g = c.createGain();
    o.type = 'sine'; o.frequency.setValueAtTime(f * 1.6, t); o.frequency.exponentialRampToValueAtTime(f, t + .06); o.frequency.exponentialRampToValueAtTime(f * .8, t + d);
    g.gain.setValueAtTime(vol, t); g.gain.exponentialRampToValueAtTime(.001, t + d);
    o.connect(g); g.connect(bus || this.fx); o.start(t); o.stop(t + d + .05);
  },
  sched() {
    const c = this.ctx;
    while (this.next < c.currentTime + .25) { this.play(this.step, this.next); this.next += SONG[this.mood].step || STEP; this.step++; }
  },
  play(st, t) {
    if (st % 8 === 0 && this.want !== this.mood) { this.mood = this.want; this.step = st = 0; }
    if (FM.ok && MUSIC_FILES[this.mood]) { // muzyka z pliku gra zamiast syntezy; zostaje tylko trzask pochodni
      if (this.amb === 'torch' && Math.random() < .35) this.noise({ t: t + Math.random() * STEP, d: .04, vol: .05 + Math.random() * .06, f: 1800 + Math.random() * 2500, q: 3 });
      return;
    }
    const s = SONG[this.mood], bar = (st / 8 | 0) % s.bars, i = st % 8, ls = st % (s.bars * 8), ch = s.chords[bar], M = this.mus, SP = s.step || STEP;
    if (i === 0) ch.forEach(n => this.tone({ f: mf(n), t, d: SP * 8 + .3, vol: .022, a: s.bass ? .15 : .7, r: s.bass ? .5 : .9, cut: 900, det: [-9, 9], bus: M }));
    if (s.bass) {
      const b = s.bass[i], root = 36 + ((ch[0] - 36) % 12 + 12) % 12;
      if (b !== '.') this.tone({ f: mf(b === 'R' ? root : root + 7 - (root + 7 > 47 ? 12 : 0)), t, d: SP * 3, type: 'triangle', vol: .17, a: .004, r: .2, cut: 900, bus: M });
      if (i === 2 || i === 6) ch.slice(1).forEach(n => this.tone({ f: mf(n), t, d: SP * 1.2, vol: .018, a: .004, r: .1, cut: 1400, bus: M })); // „pa” — akordowe uderzenia
    } else if (s.ost) this.tone({ f: mf(ch[0] - 12), t, d: STEP * .9, vol: i % 4 === 0 ? .11 : .06, a: .005, r: .2, cut: 700, cut2: 200, bus: M });
    else if (i === 0 || i === 3 || i === 6) this.tone({ f: mf(ch[0] - 12), t, d: STEP * 2, type: 'triangle', vol: .14, a: .005, r: .5, cut: 1200, bus: M });
    const dr = s.drum[i];
    if (dr === 'D') { this.boom(t, 85, .32, .35, M); this.noise({ t, d: .12, vol: .1, f: 300, type: 'lowpass', bus: M }); }
    if (dr === 'T') this.noise({ t, d: .07, vol: .12, f: 2500, q: 2, bus: M });
    if (s.roll) {
      const u = ls / 8 | 0;
      if (u % 16 === 0 && i === 0) this.noise({ t, d: 1.8, vol: .1, f: 5000, type: 'highpass', a: .003, bus: M }); // talerze
      if (u % 8 === 7 && i >= 4) this.boom(t, mf(31), .12 + (i - 4) * .05, .3, M); // tremolo kotłów
      if (u % 8 === 7 && i >= 4) this.noise({ t: t + SP / 2, d: .05, vol: .08, f: 2500, q: 2, bus: M }); // werbel-werbel
    }
    if (this.mood !== 'explore' && s.timp !== false && i === 0) this.boom(t, mf(ch[0] - 24), .45, 1.6, M);
    if (this.mood === 'triumph' && bar === 7 && i >= 4) this.boom(t, mf(38), .25, .5, M);
    s.mel.forEach(m => {
      if (m[0] !== ls) return;
      const d = m[2] * SP, f = mf(m[1]);
      if (s.lead === 'fanfare') {
        this.tone({ f, t, d, vol: s.vol, a: .025, r: Math.min(.12, d * .3), cut: 700, peak: 3400, cut2: 1700, det: [-7, 0, 7], bus: M });
        if (s.harm) this.tone({ f: mf(harm3(m[1])), t, d, vol: s.vol * .55, a: .03, r: Math.min(.12, d * .3), cut: 600, peak: 2200, cut2: 1100, det: [-5, 5], bus: M });
        return;
      }
      if (s.lead === 'horn') { this.tone({ f, t, d, vol: s.vol, a: .08, r: .25, cut: 1300, det: [-4, 4], bus: M }); this.tone({ f: f * 2, t, d, type: 'triangle', vol: s.vol * .4, a: .1, r: .25, bus: M }); }
      else this.tone({ f, t, d, vol: s.vol, a: .05, r: .2, cut: 500, peak: 2600, cut2: 1300, det: [-6, 0, 6], bus: M });
    });
    if (this.amb === 'torch' && Math.random() < .35) this.noise({ t: t + Math.random() * STEP, d: .04, vol: .05 + Math.random() * .06, f: 1800 + Math.random() * 2500, q: 3 });
  },
  sfx(k) {
    if (!this.ctx) return; const t = this.ctx.currentTime;
    if (k === 'click') { this.noise({ t, d: .08, vol: .35, f: 900, q: 2 }); this.boom(t, 180, .2, .1); }
    if (k === 'step') { this.noise({ t, d: .2, vol: .45, f: 350, type: 'lowpass' }); this.boom(t, 70, .4, .25); }
    if (k === 'stone') { this.noise({ t, d: 2.4, vol: .55, f: 280, f2: 110, type: 'lowpass', a: .2 }); this.tone({ f: 42, t, d: 2.4, vol: .08, a: .3, r: .7, cut: 160 }); }
    if (k === 'slam') { this.boom(t, 38, 1, 2.2); this.noise({ t, d: 2, vol: .9, f: 700, f2: 60, type: 'lowpass', a: .005 }); }
    if (k === 'darts') for (let i = 0; i < 5; i++) { const tt = t + i * .07; this.noise({ t: tt, d: .2, vol: .45, f: 4000, f2: 700, q: 4 }); this.noise({ t: tt + .2, d: .05, vol: .3, f: 600, q: 3 }); }
    if (k === 'bad') [51, 52].forEach(m => this.tone({ f: mf(m), t, d: .6, vol: .06, cut: 700, det: [0, 14] }));
    if (k === 'solve') [74, 78, 81, 86].forEach((m, i) => this.tone({ f: mf(m), t: t + i * .09, d: 1, type: 'triangle', vol: .12, a: .005, r: .9 }));
    if (k === 'pick') this.tone({ f: 520, t, d: .15, type: 'triangle', vol: .12, a: .003, r: .12 });
  }
};

/* Dodatkowe efekty przygodówki: kopanie, ogień, metal, lina, kroki. */
function fx(k) {
  if (!A.ctx) return;
  const t = A.ctx.currentTime;
  if (k === 'dig') for (let i = 0; i < 3; i++) { A.noise({ t: t + i * .32, d: .28, vol: .5, f: 900, f2: 300, type: 'lowpass' }); A.boom(t + i * .32, 120, .18, .15); }
  else if (k === 'fire') { A.noise({ t, d: 1, vol: .45, f: 1500, f2: 400, q: .7, a: .05 }); for (let i = 0; i < 10; i++) A.noise({ t: t + Math.random(), d: .03, vol: .15, f: 3000, q: 3 }); }
  else if (k === 'take') { A.tone({ f: 660, t, d: .25, type: 'triangle', vol: .12, a: .005, r: .2 }); A.tone({ f: 990, t: t + .08, d: .25, type: 'triangle', vol: .1, a: .005, r: .2 }); }
  else if (k === 'metal') { [1, 2.76, 5.4].forEach(m => A.tone({ f: 310 * m, t, d: .7, type: 'sine', vol: .07 / m, a: .002, r: .65 })); A.noise({ t, d: .05, vol: .2, f: 4000, q: 2 }); }
  else if (k === 'rope') { A.noise({ t, d: .5, vol: .3, f: 2500, f2: 900, q: 1.5 }); A.boom(t + .5, 160, .25, .2); }
  else if (k === 'paper') A.noise({ t, d: .25, vol: .18, f: 5000, q: .8, a: .02 });
  else if (k === 'page') { // przewracana kartka: szelest z narastającą częstotliwością i dwa suche trzaski papieru
    A.noise({ t, d: .32, vol: .2, f: 900, f2: 5200, q: .6, a: .09 });
    A.noise({ t: t + .05, d: .22, vol: .1, f: 7000, q: 1.2, a: .06 });
    [.2, .27].forEach((o, i) => A.noise({ t: t + o, d: .035, vol: .14 - i * .04, f: 3200, q: 2.5, a: .003 }));
  }
  else if (k === 'rumble') { A.boom(t, 32, .9, 3); A.noise({ t, d: 3, vol: .7, f: 300, f2: 60, type: 'lowpass', a: .3 }); }
  else if (k === 'stepSand') A.noise({ t, d: .1, vol: .1, f: 2200, type: 'lowpass' });
  else if (k === 'stepStone') { A.noise({ t, d: .07, vol: .09, f: 600, type: 'lowpass' }); A.boom(t, 140, .05, .06); }
  else if (k === 'bell') [0, .22].forEach(d => [1, 2.4].forEach(m => A.tone({ f: 1180 * m, t: t + d, d: .5, type: 'sine', vol: .08 / m, a: .002 })));
  else if (k === 'punch') { A.noise({ t, d: .09, vol: .5, f: 500, f2: 120, type: 'lowpass', a: .002 }); A.boom(t, 90, .35, .12); }
  else if (k === 'splash') { A.noise({ t, d: .7, vol: .55, f: 1800, f2: 300, q: .6, a: .005 }); A.boom(t, 70, .4, .3); }
  else if (k === 'shot') { A.noise({ t, d: .25, vol: .6, f: 2400, f2: 500, q: .5, a: .002 }); A.boom(t, 90, .5, .18); }
  else if (k === 'knock') { A.noise({ t, d: .06, vol: .4, f: 400, type: 'lowpass', a: .002 }); A.boom(t, 110, .4, .1); }
  else A.sfx(k);
}

// pościg: plik music/chase.mp3; gdy go brak — syntezowany marsz przygody
SONG.chase = SONG.adventure; SONG.college = SONG.explore; SONG.secrets = SONG.tense || SONG.explore; SONG.flight = SONG.adventure; SONG.action = SONG.adventure; SONG.serious = SONG.tense || SONG.explore;
SONG.endtitles = SONG.triumph; SONG.museum = SONG.tense || SONG.explore;
