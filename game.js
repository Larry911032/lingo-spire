/* 語擊高塔 Lingo Spire — 遊戲邏輯 */
(() => {
"use strict";
const D = window.LS_DATA, ART = window.LS_ART, SK = window.LS_SKIN;
const FOEIMG = {boss: "boss-deadline-king.webp"};
const foeImg = E => FOEIMG[E.art] || `foe-${E.art}.webp`;
/* ---------- 目標分數（難度） ---------- */
const TARGETS = [
  {n:"500 分", lv:2, d:"基礎單字、常見文法、短對話", hp:.9, dmg:.9},
  {n:"600 分", lv:3, d:"多益中階：商務情境、常考文法", hp:1, dmg:1},
  {n:"750 分", lv:4, d:"較難的搭配詞、假設語氣、推論型聽力", hp:1.04, dmg:1.02},
  {n:"900 分", lv:5, d:"倒裝句、雙篇閱讀、間接回應", hp:1.08, dmg:1.04},
  {n:"990 分", lv:6, d:"細微用法、三篇整合閱讀、言外之意", hp:1.12, dmg:1.06},
  {n:"母語程度", lv:7, d:"道地慣用語、反諷語氣、學術新聞文章、快語速口語", hp:1.16, dmg:1.08}
];
const LVBAND = {1:"約 300–400 分", 2:"約 450–550 分", 3:"約 600–650 分", 4:"約 700–780 分", 5:"約 800–880 分", 6:"約 900–990 分", 7:"母語程度"};
const tIdx = () => { const r = S.run; const t = r && r.target != null ? r.target : S.set.target; return Math.max(0, Math.min(TARGETS.length - 1, t == null ? 1 : t)); };
const TG = () => TARGETS[tIdx()];
/* 三章高塔：每章 FL 層（最後一層是頭目） */
const ACTN = 3, FLN = () => S.run && S.run.short ? 6 : 10;
const actOf = () => (S.run && S.run.act) || 1;
const gFloor = () => { const r = S.run; return r ? (actOf() - 1) * FLN() + (r.floor || 0) : 0; };
const sFloor = () => 1 + Math.max(0, gFloor() - 1) * 12 / (ACTN * 10 - 1);
const floorTxt = r => r && r.floor ? `第${["一", "二", "三"][(r.act || 1) - 1]}章 ${r.floor}F` : "大廳";
/* 挑戰等級：通關後解鎖，效果會累加 */
const ASC = ["", "菁英敵人生命 +15%", "一般敵人傷害 +10%", "頭目生命 +15%", "休息室回復變少", "起始金幣變少、沒有起始藥劑"];
const ascN = () => (S.run && S.run.asc) || 0;
/* ---------- 3D 特效等級 ---------- */
const FXENV = (() => {
  const mm = q => { try { return !!(window.matchMedia && window.matchMedia(q).matches); } catch (e) { return false; } };
  const rm = mm("(prefers-reduced-motion: reduce)");
  const cores = navigator.hardwareConcurrency || 8, mem = navigator.deviceMemory || 8;
  const low = cores <= 2 || mem <= 2;
  let d3 = false; try { d3 = !!(window.CSS && CSS.supports && CSS.supports("transform-style", "preserve-3d")); } catch (e) {}
  return {rm, low, d3, slow:false};
})();
const fxOn = () => S.set.fx === "full" ? true : S.set.fx === "lite" ? false : !FXENV.rm && !FXENV.low && !FXENV.slow;
const fxCls = () => document.documentElement.classList.toggle("fx3d", fxOn());
const app = document.getElementById("app");
const KEY = "lingo-spire-v1";
const TL = {v:"單字", g:"文法", l:"聽力", r:"閱讀"};
const KL = {v:"單字題・Part 5 字彙", m:"單字題・字義", g:"文法題・Part 5", p1:"聽力・Part 1 照片描述", p2:"聽力・Part 2 應答問題", p3:"聽力・Part 3/4 對話與獨白", r:"閱讀・Part 7"};
const KCOL = {v:"v", m:"v", g:"g", p1:"l", p2:"l", p3:"l", r:"r"};
const FAST = {v:12, m:8, g:14, p1:10, p2:9, p3:18, r:40};
const KINDS = {v:[["v",.6],["m",.4]], g:[["g",1]], l:[["p2",.45],["p1",.3],["p3",.25]], r:[["r",1]]};
const LET = "ABCD";

/* ---------- 小工具 ---------- */
const esc = s => String(s).replace(/[&<>"']/g, c => ({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
const rand = n => Math.floor(Math.random() * n);
const pick = a => a[rand(a.length)];
const sleep = ms => new Promise(r => setTimeout(r, ms));
const shuffle = a => { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = rand(i + 1); [a[i], a[j]] = [a[j], a[i]]; } return a; };
const wpick = pairs => { let s = pairs.reduce((t, p) => t + p[1], 0), x = Math.random() * s; for (const p of pairs) { if ((x -= p[1]) <= 0) return p[0]; } return pairs[pairs.length - 1][0]; };
const wpickBy = (arr, fn) => wpick(arr.map(x => [x, fn(x)]));
let uidN = 1;

/* ---------- 存檔 ---------- */
function fill(s) {
  s = s && typeof s === "object" ? s : {};
  s.v = 1;
  s.stats = Object.assign({ans:0, ok:0, by:{}, runs:0, wins:0, best:0}, s.stats || {});
  s.mist = s.mist || {};
  s.set = Object.assign({rate:.95, exam:false, sfx:true, bgm:true, fx:"auto", target:1, quiz:"every", accent:"mix"}, s.set || {});
  s.tags = s.tags || {};
  s.ach = s.ach || {}; s.codex = s.codex || {}; s.daily = s.daily || {}; s.dailyDays = Array.isArray(s.dailyDays) ? s.dailyDays : [];
  s.stats.kills = s.stats.kills || 0; if (s.set.vib == null) s.set.vib = true; s.char = s.char || "rookie";
  s.lvs = s.lvs || {};
  s.recent = Array.isArray(s.recent) ? s.recent : [];
  s.roll = Array.isArray(s.roll) ? s.roll : [];
  s.days = Array.isArray(s.days) ? s.days : [];
  s.learned = s.learned || 0;
  s.set.hint = s.set.hint !== false;
  s.run = s.run || null;
  if (s.run && s.run.tut) { s.run = s.tutBackup || null; delete s.tutBackup; }
  return s;
}
function load() { try { const s = JSON.parse(localStorage.getItem(KEY)); if (s && s.v === 1) return fill(s); } catch (e) {} return fill({}); }
let S = load();
function save() { try { localStorage.setItem(KEY, JSON.stringify(S)); } catch (e) {} }
const run = () => S.run;
const has = r => !!(S.run && S.run.relics.includes(r));

/* ---------- 音效（Web Audio 合成） ---------- */
const AU = (() => {
  let ctx = null, master, music, timer = null, step = 0;
  function init() {
    if (ctx) { if (ctx.state === "suspended") ctx.resume(); return; }
    try {
      ctx = new (window.AudioContext || window.webkitAudioContext)();
      master = ctx.createGain(); master.gain.value = .55; master.connect(ctx.destination);
      music = ctx.createGain(); music.gain.value = .5; music.connect(master);
    } catch (e) { ctx = null; }
  }
  function tone(f, d, type = "sine", v = .2, t = 0, to) {
    const o = ctx.createOscillator(), g = ctx.createGain(), s = ctx.currentTime + t;
    o.type = type; o.frequency.setValueAtTime(f, s); if (to) o.frequency.exponentialRampToValueAtTime(to, s + d);
    g.gain.setValueAtTime(v, s); g.gain.exponentialRampToValueAtTime(.001, s + d);
    o.connect(g); g.connect(master); o.start(s); o.stop(s + d + .02);
  }
  function noise(d, v, fc) {
    const len = Math.floor(ctx.sampleRate * d), buf = ctx.createBuffer(1, len, ctx.sampleRate), ch = buf.getChannelData(0);
    for (let i = 0; i < len; i++) ch[i] = (Math.random() * 2 - 1) * (1 - i / len);
    const src = ctx.createBufferSource(), f = ctx.createBiquadFilter(), g = ctx.createGain();
    src.buffer = buf; f.type = "lowpass"; f.frequency.value = fc; g.gain.value = v;
    src.connect(f); f.connect(g); g.connect(master); src.start();
  }
  const fx = {
    click: () => tone(700, .05, "triangle", .1),
    ok: () => { tone(660, .12, "triangle", .2); tone(990, .2, "triangle", .2, .09); },
    fast: () => { tone(660, .1, "triangle", .2); tone(880, .1, "triangle", .2, .07); tone(1320, .25, "triangle", .2, .14); },
    bad: () => { tone(200, .25, "sawtooth", .09, 0, 120); tone(150, .3, "square", .06, .08, 90); },
    hit: () => { noise(.18, .5, 1200); tone(160, .18, "square", .12, 0, 50); },
    hurt: () => { noise(.25, .55, 600); tone(110, .25, "sawtooth", .12, 0, 40); },
    block: () => { tone(1500, .06, "square", .05); tone(900, .22, "triangle", .14, .02); },
    draw: () => noise(.07, .12, 4000),
    coin: () => { tone(1320, .06, "square", .05); tone(1760, .12, "square", .05, .06); },
    heal: () => [600, 800, 1000].forEach((f, i) => tone(f, .16, "sine", .14, i * .07)),
    buff: () => [400, 500, 650].forEach((f, i) => tone(f, .12, "triangle", .1, i * .05)),
    win: () => [523, 659, 784, 1046].forEach((f, i) => tone(f, .3, "triangle", .18, i * .1)),
    lose: () => [392, 330, 262, 196].forEach((f, i) => tone(f, .4, "triangle", .15, i * .18)),
    turn: () => { tone(440, .1, "triangle", .1); tone(554, .14, "triangle", .1, .08); },
    whoosh: () => sweep(.22, .22, 600, 3200),
    crit: () => { noise(.22, .6, 2400); tone(220, .2, "square", .12, 0, 60); tone(1760, .18, "triangle", .1, .03); },
    kill: () => { noise(.6, .55, 900); tone(140, .7, "sawtooth", .12, 0, 30); [880, 660, 440].forEach((f, i) => tone(f, .18, "triangle", .08, .1 + i * .06)); },
    shatter: () => { noise(.3, .4, 5000); [2400, 1800, 2900].forEach((f, i) => tone(f, .12, "triangle", .05, i * .03)); },
    combo: n => { const b = 520 * Math.pow(2, Math.min(12, n) / 12); tone(b, .09, "triangle", .14); tone(b * 1.5, .14, "triangle", .12, .06); if (n >= 6) tone(b * 2, .2, "sine", .1, .12); },
    achieve: () => [784, 988, 1175, 1568].forEach((f, i) => { tone(f, .35, "sine", .12, i * .08); tone(f * 2, .2, "triangle", .04, i * .08); }),
    step: () => { tone(320, .05, "triangle", .07); noise(.05, .1, 1800); },
    chest: () => { [660, 880, 1100, 1320, 1760].forEach((f, i) => tone(f, .25, "sine", .1, i * .05)); noise(.2, .15, 6000); },
    buy: () => { tone(1320, .06, "square", .05); tone(1760, .12, "square", .05, .06); tone(990, .2, "triangle", .12, .12); },
    bell: () => { const b = 98; [[1, .22, 4.5], [2, .14, 3.4], [2.4, .1, 2.8], [3, .08, 2.2], [4.2, .06, 1.6], [5.4, .04, 1.2]].forEach(([r, v, d]) => tone(b * r, d, "sine", v)); tone(b * .5, 4.8, "sine", .14); noise(.09, .35, 2500); }
  };
  function sweep(d, v, f0, f1) {
    const len = Math.floor(ctx.sampleRate * d), buf = ctx.createBuffer(1, len, ctx.sampleRate), ch = buf.getChannelData(0);
    for (let i = 0; i < len; i++) ch[i] = (Math.random() * 2 - 1) * Math.sin(Math.PI * i / len);
    const src = ctx.createBufferSource(), f = ctx.createBiquadFilter(), gn = ctx.createGain(), t = ctx.currentTime;
    src.buffer = buf; f.type = "bandpass"; f.Q.value = 1.4; f.frequency.setValueAtTime(f0, t); f.frequency.exponentialRampToValueAtTime(f1, t + d); gn.gain.value = v;
    src.connect(f); f.connect(gn); gn.connect(master); src.start();
  }
  function play(n, a) { if (!S.set.sfx) return; init(); if (ctx && fx[n]) try { fx[n](a); } catch (e) {} }
  /* ---- 背景音樂：即時合成的小型編曲器（每個場景一首，循環播放） ---- */
  const SC = {min:[0, 2, 3, 5, 7, 8, 10], dor:[0, 2, 3, 5, 7, 9, 10], maj:[0, 2, 4, 5, 7, 9, 11], hmin:[0, 2, 3, 5, 7, 8, 11]};
  const TR = {
    title:{bpm:66, key:57, sc:"min", prog:[0, 5, 2, 6], lead:"bell", dens:.35, pad:.05, bass:"1...............", drum:null, arp:0},
    map:{bpm:84, key:62, sc:"dor", prog:[0, 3, 0, 4], lead:"tri", dens:.42, pad:.035, bass:"1.......1...1...", drum:{k:"1.......1.......", s:"", h:"..1...1...1...1."}, arp:0},
    calm:{bpm:72, key:65, sc:"maj", prog:[0, 4, 5, 3], lead:"bell", dens:.3, pad:.04, bass:"1.......1.......", drum:null, arp:.018},
    act1:{bpm:112, key:57, sc:"min", prog:[0, 5, 6, 4], lead:"tri", dens:.5, pad:.03, bass:"1.1.1.1.1.1.1.1.", drum:{k:"1.......1.1.....", s:"....1.......1...", h:"1.1.1.1.1.1.1.1."}, arp:.022},
    act2:{bpm:120, key:52, sc:"dor", prog:[0, 3, 6, 4], lead:"sq", dens:.52, pad:.03, bass:"1..1..1.1..1..1.", drum:{k:"1..1......1.....", s:"....1.......1..1", h:"1.1.1.1.1.1.1.1."}, arp:.02},
    act3:{bpm:128, key:60, sc:"hmin", prog:[0, 5, 3, 4], lead:"saw", dens:.55, pad:.03, bass:"1.1.1.1.1.1.1.1.", drum:{k:"1...1...1...1...", s:"....1.......1...", h:".1.1.1.1.1.1.1.1"}, arp:.024},
    boss:{bpm:138, key:50, sc:"hmin", prog:[0, 0, 5, 4], lead:"saw", dens:.6, pad:.04, bass:"1.11.1.11.1.1.11", drum:{k:"1...1...1...1.1.", s:"....1..1....1...", h:"1111111111111111"}, arp:.028}
  };
  let cur = null, want = null, tg = null, nt = 0, st16 = 0, loop = null, sched = null, dly = null;
  function seeded(s) { let h = 2166136261; for (const c of s) h = Math.imul(h ^ c.charCodeAt(0), 16777619); return () => { h = Math.imul(h ^ h >>> 15, 2246822507); h = Math.imul(h ^ h >>> 13, 3266489909); return ((h ^= h >>> 16) >>> 0) / 4294967296; }; }
  const hz = m => 440 * Math.pow(2, (m - 69) / 12);
  function compose(name) {
    const T = TR[name], R = seeded(name), sc = SC[T.sc], deg = d => T.key + Math.floor(d / 7) * 12 + sc[((d % 7) + 7) % 7];
    const mel = [];
    for (let bar = 0; bar < 8; bar++) {
      const root = T.prog[bar % 4]; let last = root + 7;
      for (let s = 0; s < 16; s += 2) {
        const strong = s % 8 === 0, on = strong ? R() < .9 : R() < T.dens;
        if (!on) { mel.push(null); continue; }
        const tones = [0, 2, 4].map(x => root + 7 + x), d = strong || R() < .6 ? tones[Math.floor(R() * 3)] : last + (R() < .5 ? 1 : -1);
        last = d; mel.push({m:deg(d) + (bar >= 4 && R() < .3 ? 12 : 0), len:R() < .3 ? 4 : 2});
      }
    }
    return {T, mel, deg};
  }
  function inst(type, f, t, d, v, out) {
    const o = ctx.createOscillator(), gn = ctx.createGain(); let node = o;
    o.type = type === "bell" ? "sine" : type === "tri" ? "triangle" : type === "sq" ? "square" : type === "saw" ? "sawtooth" : type;
    o.frequency.setValueAtTime(f, t);
    if (type === "saw" || type === "sq") { const lp = ctx.createBiquadFilter(); lp.type = "lowpass"; lp.frequency.value = type === "saw" ? 1800 : 1400; o.connect(lp); node = lp; }
    gn.gain.setValueAtTime(0, t); gn.gain.linearRampToValueAtTime(v, t + .012); gn.gain.exponentialRampToValueAtTime(.0008, t + d);
    node.connect(gn); gn.connect(out); o.start(t); o.stop(t + d + .05);
    if (type === "bell") inst("sine", f * 2.01, t, d * .6, v * .35, out);
  }
  function drum(k, t, out) {
    if (k === "k") { const o = ctx.createOscillator(), gn = ctx.createGain(); o.frequency.setValueAtTime(130, t); o.frequency.exponentialRampToValueAtTime(42, t + .22); gn.gain.setValueAtTime(.32, t); gn.gain.exponentialRampToValueAtTime(.001, t + .28); o.connect(gn); gn.connect(out); o.start(t); o.stop(t + .3); return; }
    const len = Math.floor(ctx.sampleRate * (k === "s" ? .16 : .04)), buf = ctx.createBuffer(1, len, ctx.sampleRate), ch = buf.getChannelData(0);
    for (let i = 0; i < len; i++) ch[i] = (Math.random() * 2 - 1) * (1 - i / len);
    const src = ctx.createBufferSource(), f = ctx.createBiquadFilter(), gn = ctx.createGain();
    src.buffer = buf; f.type = k === "s" ? "bandpass" : "highpass"; f.frequency.value = k === "s" ? 1900 : 7000; gn.gain.value = k === "s" ? .16 : .05;
    src.connect(f); f.connect(gn); gn.connect(out); src.start(t);
    if (k === "s") { const o = ctx.createOscillator(), g2 = ctx.createGain(); o.frequency.value = 190; g2.gain.setValueAtTime(.08, t); g2.gain.exponentialRampToValueAtTime(.001, t + .1); o.connect(g2); g2.connect(out); o.start(t); o.stop(t + .12); }
  }
  function stepAt(t) {
    const {T, mel, deg} = loop, s = st16 % 16, bar = Math.floor(st16 / 16) % 8, root = T.prog[bar % 4], spb = 15 / T.bpm;
    if (s === 0) [0, 2, 4].forEach(x => inst("triangle", hz(deg(root + x) - 12), t, spb * 16, T.pad, tg));
    if (T.bass[s] === "1") inst(T.drum ? "sq" : "triangle", hz(deg(root) - 24), t, spb * (T.drum ? 1.8 : 7), T.drum ? .07 : .09, tg);
    if (s % 2 === 0) { const n = mel[bar * 8 + s / 2]; if (n) inst(T.lead, hz(n.m), t, spb * n.len * 1.6, T.lead === "bell" ? .07 : T.lead === "tri" ? .06 : .035, dly || tg); }
    if (T.arp && s % 1 === 0) inst("triangle", hz(deg(root + [0, 2, 4, 7][s % 4]) + 12), t, spb * .9, T.arp, tg);
    if (T.drum) ["k", "s", "h"].forEach(k => { if ((T.drum[k] || "")[s] === "1") drum(k, t, tg); });
  }
  function pump() {
    if (!ctx || !loop || ctx.state !== "running") return;
    while (nt < ctx.currentTime + .18) { stepAt(nt); nt += 15 / loop.T.bpm; st16++; }
  }
  function switchTo(name) {
    if (!ctx || !S.set.bgm) return;
    if (name === cur && sched) return;
    if (tg) { const old = tg; old.gain.setTargetAtTime(0, ctx.currentTime, .25); setTimeout(() => { try { old.disconnect(); } catch (e) {} }, 1500); }
    cur = name; loop = compose(name); st16 = 0; nt = ctx.currentTime + .08;
    tg = ctx.createGain(); tg.gain.setValueAtTime(0, ctx.currentTime); tg.gain.linearRampToValueAtTime(1, ctx.currentTime + .9); tg.connect(music);
    dly = ctx.createDelay(); dly.delayTime.value = 45 / loop.T.bpm; const fb = ctx.createGain(); fb.gain.value = .28; const wet = ctx.createGain(); wet.gain.value = .5;
    const dry = ctx.createGain(); dry.gain.value = 1; const inN = ctx.createGain(); inN.connect(dry); dry.connect(tg); inN.connect(dly); dly.connect(fb); fb.connect(dly); dly.connect(wet); wet.connect(tg); dly = inN;
    if (!sched) sched = setInterval(pump, 50);
  }
  function stop() { if (sched) { clearInterval(sched); sched = null; } if (tg && ctx) tg.gain.setTargetAtTime(0, ctx.currentTime, .2); cur = null; }
  function scene(name) { want = name; if (S.set.bgm && ctx) switchTo(name); }
  function bgm(on) { init(); if (!ctx) return; if (on) switchTo(want || "title"); else stop(); }
  document.addEventListener("visibilitychange", () => { if (!ctx) return; if (document.hidden) ctx.suspend(); else ctx.resume(); });
  function duck(d) { if (ctx && music) music.gain.setTargetAtTime(d ? .08 : .5, ctx.currentTime, .15); }
  return {play, bgm, duck, init, scene};
})();

/* ---------- 語音（speechSynthesis） ---------- */
const TTS = (() => {
  const ok = "speechSynthesis" in window && "SpeechSynthesisUtterance" in window;
  let voices = [], token = 0;
  const fem = /female|samantha|zira|aria|jenny|karen|moira|tessa|victoria|susan|allison|ava|serena|libby|sonia|natasha|emma|michelle|google us english/i;
  const mal = /\bmale|david|mark|guy|daniel|alex|fred|tom|aaron|ryan|christopher|eric|james|arthur|google uk english male|roger|steffan/i;
  function loadV() { if (!ok) return; try { voices = speechSynthesis.getVoices().filter(v => /^en[-_]/i.test(v.lang)); } catch (e) { voices = []; } }
  /* 語音品質：優先用裝置上的自然語音（Natural、Neural、Premium、Enhanced、Online、Google），避開機器味重的 */
  const qual = v => (/natural|neural|premium|enhanced|online/i.test(v.name) ? 6 : 0) + (/google/i.test(v.name) ? 3 : 0) + (v.localService === false ? 1 : 0) - (/compact|espeak|robot|novelty|bad news|bells|whisper|zarvox|trinoids|albert|bubbles|cellos|organ|hysterical/i.test(v.name) ? 10 : 0);
  const ACC = {us:/en[-_]us/i, gb:/en[-_]gb/i, au:/en[-_]au/i, ca:/en[-_]ca/i, ie:/en[-_]ie/i, nz:/en[-_]nz/i};
  const ACCN = {us:"美國", gb:"英國", au:"澳洲", ca:"加拿大", ie:"愛爾蘭", nz:"紐西蘭"};
  function accents() { if (!voices.length) loadV(); return Object.keys(ACC).filter(a => voices.some(v => ACC[a].test(v.lang) && qual(v) > -5)); }
  if (ok) { loadV(); try { speechSynthesis.addEventListener("voiceschanged", loadV); } catch (e) { speechSynthesis.onvoiceschanged = loadV; } }
  function voice(role, acc) {
    if (!voices.length) loadV();
    const want = ACC[acc] || ACC.us, inAcc = voices.filter(v => want.test(v.lang) && qual(v) > -5);
    const pool = (inAcc.length ? inAcc : voices.filter(v => ACC.us.test(v.lang))).slice().sort((a, b) => qual(b) - qual(a));
    const all = pool.length ? pool : voices;
    if (!all.length) return null;
    if (role === "M") return all.find(v => mal.test(v.name) && !/female/i.test(v.name)) || null;
    if (role === "W") return all.find(v => fem.test(v.name) && !/\bmale/i.test(v.name)) || all[0];
    return all[0];
  }
  function speak(lines, mult = 1) {
    return new Promise((res, rej) => {
      if (!ok) { rej("nosupport"); return; }
      const my = ++token; let started = false, i = 0;
      try { speechSynthesis.cancel(); } catch (e) {}
      const guard = setTimeout(() => { if (!started && my === token) { token++; try { speechSynthesis.cancel(); } catch (e) {} rej("timeout"); } }, 4500);
      const next = () => {
        if (my !== token) return;
        if (i >= lines.length) { clearTimeout(guard); res(); return; }
        const L = lines[i++], u = new SpeechSynthesisUtterance(L.text), v = voice(L.role, L.acc);
        u.lang = v ? v.lang : "en-US"; if (v) u.voice = v;
        u.rate = Math.min(1.6, S.set.rate * mult);
        u.pitch = L.role === "M" ? (v ? .95 : .7) : L.role === "W" ? 1.15 : 1;
        u.onstart = () => { started = true; };
        u.onend = () => setTimeout(next, L.gap != null ? L.gap : 380);
        u.onerror = e => { if (my !== token) return; if (e.error === "interrupted" || e.error === "canceled") return; clearTimeout(guard); rej(e.error || "error"); };
        try { speechSynthesis.speak(u); } catch (e) { clearTimeout(guard); rej("error"); }
      };
      setTimeout(next, 80);
    });
  }
  function stop() { token++; if (ok) try { speechSynthesis.cancel(); } catch (e) {} }
  function prime() { if (!ok) return; try { const u = new SpeechSynthesisUtterance(" "); u.volume = 0; u.lang = "en-US"; speechSynthesis.speak(u); } catch (e) {} }
  /* 每題替說話者分配口音：混合模式約 美 40%、英 30%、澳 20%、加 10%，只用裝置上有的 */
  function cast(roles) {
    const have = accents(), out = {};
    const pool = S.set.accent === "us" ? ["us"] : [["us", 4], ["gb", 3], ["au", 2], ["ca", 1]].filter(x => have.includes(x[0]));
    roles.forEach(r => { out[r] = S.set.accent === "us" || !pool.length ? "us" : wpick(pool); });
    return out;
  }
  const accName = a => ACCN[a] || "美國";
  return {ok, speak, stop, prime, cast, accName, accents};
})();

/* ---------- 共用介面 ---------- */
function toast(msg, ms = 2000) {
  const t = document.createElement("div"); t.className = "toast"; t.textContent = msg; app.appendChild(t);
  setTimeout(() => t.remove(), ms);
}
function modal(html, bind, cls = "") {
  const ov = document.createElement("div"); ov.className = "ov";
  ov.innerHTML = `<div class="panel ${cls}" role="dialog" aria-modal="true" style="width:min(100%,640px);max-height:100%;overflow:auto">${html}</div>`;
  app.appendChild(ov);
  const close = () => ov.remove();
  ov.addEventListener("click", e => { if (e.target === ov) close(); });
  ov.querySelectorAll("[data-close]").forEach(b => b.onclick = () => { AU.play("click"); close(); });
  if (bind) bind(ov, close);
  return close;
}
/* ---------- 意見回饋：不需要伺服器，送到 GitHub Issues 或複製文字 ---------- */
const VER = "v13";
const FB_REPO = "Larry911032/lingo-spire";
const FB_FORM = ""; /* 之後若有 Google 表單網址就填在這裡，會多一個「不用帳號」的送出方式 */
const FB_KINDS = ["好玩的地方", "建議", "題目有錯", "程式錯誤", "其他"];
function fbInfo() {
  const st = S.stats, acc = st.ans ? Math.round(st.ok / st.ans * 100) : 0;
  const ua = navigator.userAgent, dev = /iPhone|iPad/.test(ua) ? "iPhone/iPad" : /Android/.test(ua) ? "Android" : /Mac/.test(ua) ? "Mac" : /Windows/.test(ua) ? "Windows" : "其他";
  const web = location.protocol === "file:" ? "離線版" : /github\.io/.test(location.host) ? "網頁版" : "Claude 連結";
  return `版本 ${VER}・${web}・${dev}・累計答題 ${st.ans}・答對率 ${acc}%・最高 ${st.best || 0}F・完成 ${st.wins || 0} 次`;
}
function feedback(o = {}) {
  let star = o.star || 0, kind = o.kind || (o.q ? "題目有錯" : "建議");
  const qline = o.q ? `題目 ${o.q.id}：${(mistLabel(o.q) || {}).q || ""}`.replace(/\s+/g, " ").slice(0, 300) : "";
  modal(`<div style="display:flex;align-items:center"><p class="h2" style="font-size:26px;flex:1">${o.q ? "回報這題" : "給作者意見"}</p><button class="btn sm" data-close>關閉</button></div>
   ${o.q ? `<p class="note" style="margin:4px 0 8px">${esc(qline)}</p>` : `<p style="margin:4px 0 8px">好玩、無聊、太難、看不懂，都可以說。每一則作者都會看。</p>`}
   <div class="fbstars" role="radiogroup" aria-label="評分">${[1,2,3,4,5].map(n => `<button data-star="${n}" aria-label="${n} 顆星">★</button>`).join("")}<small class="note" data-stxt></small></div>
   <div class="seg fbk">${FB_KINDS.map(k => `<button data-kind="${esc(k)}">${esc(k)}</button>`).join("")}</div>
   <textarea class="fbt" rows="5" maxlength="1500" placeholder="${o.q ? "哪裡有問題？例如：答案應該是 B、解析寫錯、選項有兩個都對……" : "想說什麼都可以寫在這裡"}"></textarea>
   <label class="fbinfo"><input type="checkbox" data-info checked> 附上遊戲資訊（版本、裝置類型、答題數，不含個人資料）</label>
   <p class="note" style="margin:6px 0">按「用 GitHub 送出」會開新分頁，需要免費的 GitHub 帳號，內容會公開，請不要寫電話或 Email。沒有帳號的話，可以按「複製文字」再傳給作者。</p>
   <div style="display:flex;gap:8px;justify-content:flex-end;flex-wrap:wrap">${FB_FORM ? `<a class="btn sm" data-form target="_blank" rel="noopener" href="${esc(FB_FORM)}">用表單送出（不用帳號）</a>` : ""}<button class="btn sm" data-copy>複製文字</button><a class="btn sm pri" data-gh target="_blank" rel="noopener">用 GitHub 送出</a></div>`, (ov, close) => {
    const ta = ov.querySelector(".fbt"), gh = ov.querySelector("[data-gh]"), info = ov.querySelector("[data-info]");
    ta.value = S.fbDraft && !o.q ? S.fbDraft : "";
    const body = () => [star ? `評分：${"★".repeat(star)}${"☆".repeat(5 - star)}（${star}/5）` : "評分：未選", `類型：${kind}`, qline, "", ta.value.trim() || "（沒有寫內容）", "", info.checked ? `—— ${fbInfo()}` : ""].filter((x, i) => x || i === 3 || i === 5).join("\n");
    const title = () => `[${kind}]${star ? " " + star + "★" : ""} ${(o.q ? "題目 " + o.q.id + " " : "") + ta.value.trim().replace(/\s+/g, " ").slice(0, 40)}`.trim();
    const upd = () => {
      gh.href = `https://github.com/${FB_REPO}/issues/new?title=${encodeURIComponent(title())}&body=${encodeURIComponent(body())}`;
      ov.querySelectorAll("[data-star]").forEach(b => b.classList.toggle("on", +b.dataset.star <= star));
      ov.querySelector("[data-stxt]").textContent = star ? ["", "不好玩", "普通偏差", "還可以", "好玩", "超好玩"][star] : "點星星評分";
      ov.querySelectorAll("[data-kind]").forEach(b => b.classList.toggle("on", b.dataset.kind === kind));
      if (!o.q) { S.fbDraft = ta.value; }
    };
    ov.querySelectorAll("[data-star]").forEach(b => b.onclick = () => { AU.play("click"); star = +b.dataset.star; upd(); });
    ov.querySelectorAll("[data-kind]").forEach(b => b.onclick = () => { AU.play("click"); kind = b.dataset.kind; upd(); });
    ta.oninput = upd; info.onchange = upd;
    const sent = () => { S.fbSent = (S.fbSent || 0) + 1; if (!o.q) S.fbDraft = ""; save(); };
    gh.onclick = () => { upd(); sent(); setTimeout(() => { close(); toast("已開啟 GitHub，按 Submit new issue 就送出了", 3200); }, 300); };
    const fm = ov.querySelector("[data-form]");
    ov.querySelector("[data-copy]").onclick = async () => {
      upd(); const t = body();
      try { await navigator.clipboard.writeText(t); toast("已複製，可以貼到任何地方傳給作者"); sent(); }
      catch (e) { ta.value = t; ta.select(); toast("請手動複製文字框裡的內容"); }
    };
    if (fm) fm.onclick = async () => { upd(); try { await navigator.clipboard.writeText(body()); toast("內容已複製，到表單貼上就好", 3200); } catch (e) {} sent(); };
    upd(); setTimeout(() => ta.focus({preventScroll:true}), 50);
  }, "fbp");
}
function screen(id, html) {
  app.querySelectorAll(".screen,.ov").forEach(e => e.remove());
  const s = document.createElement("div"); s.className = "screen"; s.id = id; s.innerHTML = html; app.appendChild(s);
  AU.scene(id === "battle" ? (B && B.kind === "boss" ? "boss" : "act" + (run() ? actOf() : 1)) : id === "map" || id === "actin" ? "map" : ["title", "target", "won", "over", "chars", "dailyres"].includes(id) ? "title" : "calm");
  if (id !== "battle") app.classList.remove("lowhp");
  return s;
}
const ICONS = {
  trophy:`<svg viewBox="0 0 24 24"><path d="M7 4 H17 V9 A5 5 0 0 1 7 9 Z" fill="#e0bb6c"/><path d="M7 6 H4 V8 A3 3 0 0 0 7 11 M17 6 H20 V8 A3 3 0 0 1 17 11" stroke="#e0bb6c" stroke-width="1.6" fill="none"/><path d="M11 14 H13 V17 H16 V20 H8 V17 H11 Z" fill="#b58a3c"/></svg>`,
  gear:`<svg viewBox="0 0 24 24"><path fill="#fff" d="M12 8.5a3.5 3.5 0 1 0 0 7 3.5 3.5 0 0 0 0-7Zm8.6 4.8-.1-2.6 2-1.6-2-3.4-2.4.8a8 8 0 0 0-2.2-1.3L15.4 2h-3.9l-.5 2.5a8 8 0 0 0-2.2 1.3l-2.4-.8-2 3.4 2 1.6-.1 2.6-1.9 1.6 2 3.4 2.4-.8c.7.5 1.4 1 2.2 1.3l.5 2.5h3.9l.5-2.5c.8-.3 1.5-.8 2.2-1.3l2.4.8 2-3.4Z"/></svg>`,
  deck:`<svg viewBox="0 0 24 24"><rect x="6" y="3" width="13" height="17" rx="2" fill="#fff" opacity=".5"/><rect x="3" y="5" width="13" height="17" rx="2" fill="#fff"/></svg>`,
  sword:`<svg viewBox="0 0 24 24"><path d="M5 19 L17 5 L20 4 L19 7 L7 21 Z" fill="#e8dcc4"/><path d="M3 16 L8 21" stroke="#b3262f" stroke-width="2.5" stroke-linecap="round"/></svg>`,
  shield:`<svg viewBox="0 0 24 24"><path d="M12 2 L20 5 V11 Q20 18 12 22 Q4 18 4 11 V5 Z" fill="#8fb4d6"/></svg>`,
  buff:`<svg viewBox="0 0 24 24"><path d="M12 3 L19 12 H15 V21 H9 V12 H5 Z" fill="#ff8a3c"/></svg>`,
  debuff:`<svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="9" fill="#8fd14f"/><path d="M8 9 l3 3 -3 3 M16 9 l-3 3 3 3" stroke="#1b1630" stroke-width="2" fill="none"/></svg>`,
  play:`<svg viewBox="0 0 24 24"><path d="M4 9 H8 L13 5 V19 L8 15 H4 Z" fill="#fff"/><path d="M16 8 Q19 12 16 16 M18.5 6 Q23 12 18.5 18" stroke="#fff" stroke-width="2" fill="none" stroke-linecap="round"/></svg>`,
  photo:`<svg viewBox="0 0 24 24"><rect x="2" y="5" width="20" height="15" rx="2" fill="#e6d7b5"/><circle cx="12" cy="12.5" r="4" fill="#2a2320"/><rect x="7" y="2.5" width="6" height="3" rx="1" fill="#e6d7b5"/></svg>`,
  coin:`<svg viewBox="0 0 24 24" width="16" height="16"><circle cx="12" cy="12" r="10" fill="#c59a52"/><circle cx="12" cy="12" r="10" fill="none" stroke="#f0d590" stroke-width="1.5"/><path d="M12 7 V17 M9 9.5 H14 Q15.5 9.5 15.5 11 Q15.5 12.5 14 12.5 H10 Q8.5 12.5 8.5 14 Q8.5 15.5 10 15.5 H15" stroke="#3a2a17" stroke-width="1.5" fill="none"/></svg>`,
  heart:`<svg viewBox="0 0 24 24" width="16" height="16"><path d="M12 21 C5 15 2 12 2 8 A5 5 0 0 1 12 6 A5 5 0 0 1 22 8 C22 12 19 15 12 21 Z" fill="#b3262f" stroke="#f3b3b3" stroke-width="1"/></svg>`
};
const BI = (() => {
  const w = p => `<span class="bi" aria-hidden="true"><svg viewBox="0 0 24 24">${p}</svg></span>`;
  return {
    sword: w(`<path d="M5 19 L16.5 6.5 L20 4 L17.5 7.5 L6.5 20 Z" fill="#f3e2b8"/><path d="M4 16 L8 20 M3 21 L5 19" stroke="#e0bb6c" stroke-width="2" stroke-linecap="round"/>`),
    redo: w(`<path d="M18 9 A7 7 0 1 0 19 14" fill="none" stroke="#f3e2b8" stroke-width="2.2" stroke-linecap="round"/><path d="M19 4 V9.5 H13.5" fill="none" stroke="#e0bb6c" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/>`),
    book: w(`<path d="M4 5 Q8 3.5 12 6 Q16 3.5 20 5 V19 Q16 17.5 12 20 Q8 17.5 4 19 Z" fill="none" stroke="#f3e2b8" stroke-width="1.8" stroke-linejoin="round"/><path d="M12 6 V20" stroke="#e0bb6c" stroke-width="1.6"/>`),
    flag: w(`<path d="M6 21 V3" stroke="#e0bb6c" stroke-width="2" stroke-linecap="round"/><path d="M7 4 H18 L15.5 8 L18 12 H7 Z" fill="#f3e2b8"/>`),
    q: w(`<text x="12" y="17.5" text-anchor="middle" font-family="Georgia,serif" font-weight="700" font-size="17" fill="#f3e2b8">?</text>`),
    end: w(`<path d="M7 5 L18 12 L7 19 Z" fill="#f3e2b8"/>`),
    trophy: w(`<path d="M7 4 H17 V9 A5 5 0 0 1 7 9 Z" fill="#e0bb6c"/><path d="M7 6 H4 V8 A3 3 0 0 0 7 11 M17 6 H20 V8 A3 3 0 0 1 17 11" stroke="#e0bb6c" stroke-width="1.6" fill="none"/><path d="M11 14 H13 V17 H16 V20 H8 V17 H11 Z" fill="#b58a3c"/>`),
    play: w(`<path d="M4 9 H8 L13 5 V19 L8 15 H4 Z" fill="#f3e2b8"/><path d="M16 8 Q19 12 16 16" stroke="#f3e2b8" stroke-width="2" fill="none" stroke-linecap="round"/>`)
  };
})();
const relicHTML = k => `<button class="relic" data-relic="${k}" aria-label="${esc(D.RELICS[k].n)}">${ART.relicIcon(k)}</button>`;
const potHTML = (k, i) => k ? `<button class="pot" data-pot="${i}" aria-label="${esc(D.POTIONS[k].n)}">${ART.potionIcon(D.POTIONS[k].c)}</button>` : `<span class="pot empty" aria-hidden="true">${ART.potionIcon("#3a3236")}</span>`;
function bindRelics(root) {
  root.querySelectorAll("[data-relic]").forEach(b => b.onclick = e => { e.stopPropagation(); const R = D.RELICS[b.dataset.relic]; toast(`${R.n}：${R.d}`, 2600); });
  root.querySelectorAll("[data-pot]").forEach(b => b.onclick = e => { e.stopPropagation(); AU.play("click"); potionMenu(+b.dataset.pot); });
}
function topBar(extra = "") {
  const r = run();
  return `<div class="top"><span class="pill">${ICONS.heart}${r.hp}/${r.max}</span><span class="pill">${ICONS.coin}${r.coins}</span><span class="pill fl"><span class="lg">${floorTxt(r)}</span><span class="sm">${r.floor ? `${r.act || 1}-${r.floor}F` : "大廳"}</span></span>
  ${r.tut ? `<span class="pill" style="color:var(--gold)">練習戰</span>` : ""}<span class="relics">${r.relics.map(relicHTML).join("")}</span><span class="pots">${[0, 1].map(i => potHTML(r.pots[i], i)).join("")}</span><span class="sp"></span>${extra}
  <button class="icb" data-help aria-label="怎麼玩" style="font:700 20px var(--num)">?</button><button class="icb" data-deck aria-label="查看牌組">${ICONS.deck}</button><button class="icb" data-set aria-label="設定">${ICONS.gear}</button></div>`;
}
function bindTop(root) {
  bindRelics(root);
  const d = root.querySelector("[data-deck]"); if (d) d.onclick = () => { AU.play("click"); showDeck(run().deck, "你的牌組"); };
  const s = root.querySelector("[data-set]"); if (s) s.onclick = () => { AU.play("click"); showSettings(); };
  const hp = root.querySelector("[data-help]"); if (hp) hp.onclick = () => { AU.play("click"); showHelp(); };
}

/* ---------- 卡牌 ---------- */
const eff = c => D.CARDS[c.k][c.up ? "u" : "e"];
function desc(c) {
  const E = eff(c), p = [];
  if (E.dmg) p.push(`造成 ${E.dmg} 傷害${E.hits > 1 ? `，共 ${E.hits} 次` : ""}`);
  if (E.comboX) p.push("連擊 3 以上傷害加倍");
  if (E.comboDmg) p.push(`連擊每 1 層傷害 +${E.comboDmg}`);
  if (E.lcount) p.push(`本場每出過 1 張聽力卡傷害 +${E.lcount}`);
  if (E.exAll) p.push(`移除手上其他所有牌，每張造成 ${E.exAll} 傷害`);
  if (E.blk) p.push(`獲得 ${E.blk} 格擋`);
  if (E.comboBlk) p.push(`連擊每 1 層格擋 +${E.comboBlk}`);
  if (E.dblBlk) p.push("格擋加倍");
  if (E.blkDmg) p.push("造成等同目前格擋的傷害");
  if (E.guard) p.push("每回合第一次答錯不會中斷連擊");
  if (E.recycle) p.push(`每移除 1 張牌獲得 ${E.recycle} 格擋`);
  if (E.mblk) p.push(`每回合開始獲得 ${E.mblk} 格擋`);
  if (E.xdraw) p.push(`每回合多抽 ${E.xdraw} 張`);
  if (E.vboost) p.push(`單字卡傷害 +${E.vboost}`);
  if (E.lboost) p.push(`聽力卡傷害 +${E.lboost}`);
  if (E.nextEn) p.push(`下回合能量 +${E.nextEn}`);
  if (E.comboDraw) p.push(`連擊 3 以上再抽 ${E.comboDraw} 張`);
  if (E.vuln) p.push(`敵人易傷 ${E.vuln}`);
  if (E.weak) p.push(`敵人虛弱 ${E.weak}`);
  if (E.thorns) p.push(`反刺 ${E.thorns}`);
  if (E.focus) p.push(`專注 +${E.focus}`);
  if (E.heal) p.push(`回復 ${E.heal} 生命`);
  if (E.en) p.push(`能量 +${E.en}`);
  if (E.draw) p.push(`抽 ${E.draw} 張牌`);
  if (E.exhaust) p.push("用後本場移除");
  if (E.power) p.push("效果持續整場");
  return p.join("，") + "。";
}
const kindOf = c => { const E = eff(c); return E.power ? "能力" : E.dmg ? "攻擊" : "技能"; };
function cardHTML(c, i, cls = "") {
  const C = D.CARDS[c.k];
  return `<button class="card ${C.t} rare${C.r} ${cls}" data-i="${i}" aria-label="${esc(C.n)}，${C.c} 能量，${esc(desc(c))}"><span class="fr"></span><span class="cost">${C.c}</span><span class="nm ${c.up ? "up" : ""}">${esc(C.n)}${c.up ? "+" : ""}</span><span class="pic">${ART.cardArt(c.k, C.t)}<i></i></span><span class="ty">${kindOf(c)}・${TL[C.t]}</span><span class="ds">${esc(desc(c))}</span><span class="gl"></span><span class="bk"></span></button>`;
}
function peekCard(c) {
  if (!c) return; buzz(10);
  modal(`<div class="peek">${cardHTML(c, -1)}</div><p class="note" style="text-align:center">放開後點一下外面就能關閉。直接點手牌就是出牌。</p>`, null, "peekp");
}
function showDeck(cards, title, onPick, filter) {
  const list = cards.map((c, i) => ({c, i})).filter(x => !filter || filter(x.c));
  modal(`<div style="display:flex;align-items:center;gap:10px"><p class="h2" style="font-size:24px;flex:1">${esc(title)}</p><button class="btn sm" data-close>關閉</button></div>
   <p class="sub" style="color:var(--muted);margin:4px 0">${onPick ? "點一張卡來選擇。" : `共 ${cards.length} 張。`}</p>
   ${list.length ? `<div class="cardgrid">${list.map(x => cardHTML(x.c, x.i)).join("")}</div>` : `<p>沒有可以選的卡。</p>`}`, (ov, close) => {
    ov.querySelectorAll(".card").forEach(b => b.onclick = () => { if (onPick) { AU.play("click"); close(); onPick(+b.dataset.i); } });
  });
}
function rollCards(n, rareBoost, allRare) {
  const pool = Object.keys(D.CARDS).filter(k => D.CARDS[k].r > 0 && cardOk(k)), out = [];
  for (let guard = 0; out.length < n && guard < 200; guard++) {
    const r = allRare || Math.random() < (rareBoost ? .5 : .25) ? 2 : 1;
    let opts = pool.filter(k => D.CARDS[k].r === r && !out.includes(k));
    if (!opts.length) opts = pool.filter(k => !out.includes(k));
    if (opts.length) out.push(pick(opts)); else break;
  }
  return out;
}
function rollRelic() { const left = Object.keys(D.RELICS).filter(k => !run().relics.includes(k)); return left.length ? pick(left) : null; }
function gainRelic(k) { const r = run(); if (!k || r.relics.includes(k)) return; r.relics.push(k); if (k === "mug") { r.max += 10; r.hp += 10; } }

/* ---------- 題目 ---------- */
/* 學習模型：錯題用間隔複習（答錯後 10 分鐘、答對一次後 1 天、再對 3 天），題目難度依最近答對率自動調整 */
const MIN = 60e3, DAY = 864e5;
const today = () => { const d = new Date(); return `${d.getFullYear()}-${d.getMonth() + 1}-${d.getDate()}`; };
function streak() {
  let n = 0; const d = new Date();
  for (;;) { const k = `${d.getFullYear()}-${d.getMonth() + 1}-${d.getDate()}`; if (S.days.includes(k)) { n++; d.setDate(d.getDate() - 1); } else break; }
  return n;
}
const dueIds = () => Object.keys(S.mist).filter(id => (S.mist[id].due || 0) <= Date.now() && qById(id));
function rollAcc() { const r = S.roll.slice(-24); return r.length >= 10 ? r.reduce((a, b) => a + b, 0) / r.length : null; }
function levelName() { const a = rollAcc(); return `${TG().n}目標・` + (a == null ? "標準（答滿 10 題後自動微調）" : a >= .8 ? "偏難（你最近答對率很高）" : a < .5 ? "偏易（先把基礎打穩）" : "標準"); }
const GTAGS = [["倒裝句", /倒裝/], ["假設語氣", /假設|wish|would have|Were it|Had it|would rather|high time/], ["關係詞", /關係|whose|whom|whereby|of whom|先行詞/], ["主詞動詞一致", /單數|複數|一致/],
  ["分詞與不定詞", /分詞|V-ing|動名詞|不定詞|原形動詞\b|so as to|worth/], ["比較級", /比較級|最高級/], ["時態", /時態|完成式|過去式|現在式|未來式|By the time/],
  ["連接詞與介系詞", /連接詞|介系詞|Despite|Although|in case|whereas|子句/], ["代名詞", /受格|所有格|代名詞|反身/], ["詞性", /副詞|形容詞|名詞|詞性/]];
function qTag(q) {
  if (q.k === "g") { const s = (q.e || "") + " " + (q.q || ""); for (const [t, re] of GTAGS) if (re.test(s)) return t; return "其他文法"; }
  return {v:"字彙搭配", m:"單字字義", p1:"聽力 Part 1", p2:"聽力 Part 2", p3:"聽力 Part 3/4", r:"閱讀 Part 7"}[q.k] || "其他";
}
function weakTags(minN = 3) { return Object.entries(S.tags || {}).filter(([t, x]) => x[1] >= minN).map(([t, x]) => ({t, ok:x[0], n:x[1], acc:x[0] / x[1]})).sort((a, b) => a.acc - b.acc); }
function scoreEst() {
  let best = 0; const rows = [];
  for (let lv = 1; lv <= 7; lv++) { const x = S.lvs[lv]; if (!x || !x[1]) continue; rows.push([lv, x[0], x[1]]); if (x[1] >= 6 && x[0] / x[1] >= .7) best = lv; }
  const txt = !rows.length ? "還沒有足夠的答題資料" : !best ? "約 400 分以下，或資料還不夠（每一級至少答 6 題才會列入估算）" : best === 7 ? "約 990 分，而且能應付母語程度的題目" : LVBAND[best];
  return {txt, rows};
}
function lvW(lv) {
  if (B && B.tut) return lv === 1 ? 1 : .02;
  const c = TG().lv, f = run() ? Math.max(1, sFloor()) : 4;
  const a = rollAcc(), adj = a == null ? 0 : a >= .8 ? .55 : a < .5 ? -.7 : 0;
  const pos = c - 1 + (f - 1) / 12 * 1.5 + adj, d = lv - pos;
  return Math.exp(-d * d / .6) + (Math.abs(d) < 2.2 ? .015 : .0005);
}
function pickQ(t, onlyKind) {
  const kind = onlyKind || (B && B.tut ? ({v:"v", g:"g", l:"p2", r:"r"})[t] : wpick(KINDS[t]));
  const pool = D.Q.filter(q => q.k === kind), now = Date.now();
  const q = wpickBy(pool, q => lvW(q.lv) * (S.mist[q.id] ? ((S.mist[q.id].due || 0) <= now ? 5 : .6) : 1) * (S.recent.includes(q.id) ? .03 : 1));
  S.recent.push(q.id); if (S.recent.length > 140) S.recent.splice(0, S.recent.length - 140);
  return q;
}
const qById = id => D.Q.find(q => q.id === id);
const blank = s => esc(s).replace("___", '<span class="blank"></span>');
const role = r => r === "M" ? "男" : r === "W" ? "女" : "旁白";
function buildQ(q) {
  switch (q.k) {
    case "v": case "g":
      return {html:`<p class="qtext">${blank(q.q)}</p>`, opts:q.o.map((t, i) => ({t, ok:!i})), expl:q.e, say:q.q.replace("___", q.o[0])};
    case "m": {
      const en = Math.random() < .6, near = D.WORDS.filter(w => w[1] !== q.mean && w[0] !== q.w && Math.abs(w[2] - q.lv) <= 1), others = shuffle(near.length >= 3 ? near : D.WORDS.filter(w => w[1] !== q.mean && w[0] !== q.w)).slice(0, 3);
      return en
        ? {html:`<p class="note">選出這個單字的中文意思</p><p class="qtext" style="font:700 32px var(--disp)">${esc(q.w)}</p>`, opts:[{t:q.mean, ok:true}, ...others.map(w => ({t:w[1], ok:false}))], expl:`${q.w}＝${q.mean}。例句：${q.ex}`, auto:[{text:q.w, role:"N"}], say:q.ex}
        : {html:`<p class="note">哪一個英文單字是這個意思？</p><p class="qtext" style="font:700 28px var(--body)">${esc(q.mean)}</p>`, opts:[{t:q.w, ok:true}, ...others.map(w => ({t:w[0], ok:false}))], expl:`${q.w}＝${q.mean}。例句：${q.ex}`, say:q.ex};
    }
    case "p2": {
      const ro = Math.random() < .5 ? "M" : "W", ca = TTS.cast([ro, "N"]);
      return {html:`<p class="note">聽題目，選出最適合的回應。題目不會顯示文字，可以重播。</p>`, opts:q.o.map((t, i) => ({t, ok:!i})), lines:[{text:q.s, role:ro, gap:700, acc:ca[ro]}], optAcc:ca.N, expl:q.e, tr:`題目（${TTS.accName(ca[ro])}口音）：${q.s}`, hideQ:q.s};
    }
    case "p1":
      return {optAcc:TTS.cast(["N"]).N, html:`${window.LS_SCENE && LS_SCENE(q.id) ? `<figure class="photo">${LS_SCENE(q.id)}<figcaption>${esc(q.scene)}</figcaption></figure>` : `<div class="scene"><span class="ph">${ICONS.photo}</span><div><b>照片內容</b><div>${esc(q.scene)}</div></div></div>`}<p class="note">四個選項都只用聽的，選出最符合照片的描述。</p>`, opts:q.o.map((t, i) => ({t, ok:!i})), lines:[], expl:q.e};
    case "p3": {
      const ca = TTS.cast([...new Set(q.d.map(x => x[0]))]);
      return {html:`<p class="note">聽完${q.d.length > 1 ? "對話" : "這段話"}後回答：</p><p class="qtext">${esc(q.q)}</p>`, opts:q.o.map((t, i) => ({t, ok:!i})), lines:q.d.map(x => ({text:x[1], role:x[0], gap:450, acc:ca[x[0]]})), expl:q.e, tr:q.d.map(x => `${role(x[0])}（${TTS.accName(ca[x[0]])}口音）：${x[1]}`).join("\n")};
    }
    case "r":
      return {html:`<div class="passage">${esc(q.p)}</div><p class="qtext">${esc(q.q)}</p>`, opts:q.o.map((t, i) => ({t, ok:!i})), expl:q.e};
  }
}
function record(q, ok, my) {
  const st = S.stats; st.ans++; if (ok) st.ok++;
  st.by[q.k] = st.by[q.k] || [0, 0]; st.by[q.k][1]++; if (ok) st.by[q.k][0]++;
  const L = S.lvs[q.lv] = S.lvs[q.lv] || [0, 0]; L[1]++; if (ok) L[0]++;
  const tg = qTag(q), T = S.tags[tg] = S.tags[tg] || [0, 0]; T[1]++; if (ok) T[0]++;
  const now = Date.now();
  if (!ok) { const m = S.mist[q.id] || {n:0}; m.n = Math.min(3, m.n + 1); m.t = now; m.my = my; m.due = now + 10 * MIN; S.mist[q.id] = m; }
  else if (S.mist[q.id]) { const m = S.mist[q.id]; if (--m.n <= 0) { delete S.mist[q.id]; S.learned++; if (run()) run().fixed = (run().fixed || 0) + 1; } else m.due = now + (m.n >= 2 ? DAY : 3 * DAY); }
  S.roll.push(ok ? 1 : 0); if (S.roll.length > 40) S.roll.splice(0, S.roll.length - 40);
  const td = today(); if (S.days[S.days.length - 1] !== td) { S.days.push(td); if (S.days.length > 60) S.days.shift(); }
  if (B) { B.asked++; if (ok) B.right++; else { B.missed++; B.missIds.push(q.id); } }
  if (run()) { const r = run(); r.asked++; if (ok) r.right++; else { r.miss = r.miss || []; if (!r.miss.includes(q.id)) r.miss.push(q.id); } }
  codexHit(q, ok);
  save(); achCheck();
}

/* 題目視窗：回傳 Promise<{ok,fast}> 或 {cancel:true} */
function ask(q, o = {}) {
  return new Promise(resolve => {
    const b = buildQ(q), opts = shuffle(b.opts), col = o.color || KCOL[q.k]; b.rate = q.lv >= 7 ? 1.2 : q.lv >= 6 ? 1.08 : 1;
    const audioOpts = q.k === "p1" || (q.k === "p2" && S.set.exam);
    let lines = (b.lines || []).slice();
    if (audioOpts) lines = lines.concat(opts.map((x, i) => ({text:`${LET[i]}. ${x.t}`, role:"N", gap:650, acc:b.optAcc})));
    const listen = lines.length > 0;
    const limit = FAST[q.k] + (has("watch") ? 4 : 0);
    const ov = document.createElement("div"); ov.className = "ov";
    ov.innerHTML = `<div class="qp ${col}" role="dialog" aria-modal="true" aria-label="${esc(KL[q.k])}">
      <div class="qh"><b>${esc(o.title || "練習")}</b><small>${KL[q.k]}</small><span class="sp"></span>${o.cancel ? `<button class="link" data-x style="color:#fff">先不出這張</button>` : ""}</div>
      <div class="timer" title="在時間內答對有快答加成"><b></b></div>
      <div class="qb">
        ${listen ? `<div class="audio"><button class="play" data-play>${ICONS.play}<span>播放</span></button><span class="wave"><i></i><i></i><i></i><i></i><i></i></span><button class="link" data-text>聽不到？改看文字</button></div><div class="txt"></div>` : ""}
        ${b.html}
        <div class="opts">${opts.map((x, i) => `<button class="opt ${audioOpts ? "hid" : ""}" data-i="${i}"><span class="k">${LET[i]}</span><span class="t">${audioOpts ? "（請聽音檔）" : esc(x.t)}</span></button>`).join("")}</div>
        <div class="resbox"></div>
      </div><div class="qf"></div></div>`;
    app.appendChild(ov);
    const P = ov.querySelector(".qp"); P.tabIndex = -1; P.focus({preventScroll:true});
    const wave = ov.querySelector(".wave"), bar = ov.querySelector(".timer b");
    let t0 = 0, answered = false, textMode = false, autoT = null, played = false;
    function startTimer() { if (t0 || answered) return; t0 = performance.now(); bar.style.transition = `width ${limit}s linear`; requestAnimationFrame(() => requestAnimationFrame(() => bar.style.width = "0%")); }
    function showText(note) {
      if (textMode) return; textMode = true;
      const box = ov.querySelector(".txt");
      if (box) {
        const t = q.k === "p2" ? b.hideQ : q.k === "p3" ? b.tr : "";
        box.innerHTML = `<p class="note">${esc(note || "已改成文字模式。")}</p>${t ? `<div class="passage">${esc(t)}</div>` : ""}`;
      }
      if (audioOpts) ov.querySelectorAll(".opt").forEach((el, i) => { el.classList.remove("hid"); el.querySelector(".t").textContent = opts[i].t; });
      startTimer();
    }
    async function playAudio() {
      if (!lines.length) return;
      if (!TTS.ok) { showText("這個瀏覽器不支援英文語音，已改成文字顯示。"); return; }
      wave.classList.add("on"); AU.duck(true);
      try { await TTS.speak(answered ? (b.lines || []).concat(audioOpts ? opts.map((x, i) => ({text:`${LET[i]}. ${x.t}`, role:"N", gap:500, acc:b.optAcc})) : []) : lines, b.rate); played = true; }
      catch (e) { if (!answered) showText("語音沒有播放出來，已改成文字顯示。"); }
      wave.classList.remove("on"); AU.duck(false);
      startTimer();
    }
    const done = r => { clearTimeout(autoT); TTS.stop(); AU.duck(false); document.removeEventListener("keydown", key); ov.remove(); resolve(r); };
    function answer(i) {
      if (answered) return; answered = true; TTS.stop(); wave && wave.classList.remove("on");
      const ch = opts[i], ok = ch.ok, el = t0 ? (performance.now() - t0) / 1000 : (listen ? 99 : 0);
      const fast = ok && el <= limit && (!listen || played || textMode);
      bar.style.transition = "none"; bar.style.width = getComputedStyle(bar).width;
      ov.querySelectorAll(".opt").forEach((e2, j) => {
        e2.disabled = true; e2.querySelector(".t").textContent = opts[j].t; e2.classList.remove("hid");
        e2.classList.add(opts[j].ok ? "ok" : j === i ? "bad" : "dim");
      });
      record(q, ok, ch.t);
      AU.play(ok ? (fast ? "fast" : "ok") : "bad");
      const right = opts.find(x => x.ok).t;
      const tr = q.k === "p1" ? opts.map((x, j) => `${LET[j]}. ${x.t}`).join("\n") : b.tr;
      const canSay = b.say || (b.lines && b.lines.length) || q.k === "p1";
      ov.querySelector(".resbox").innerHTML = `<div class="res ${ok ? "ok" : "bad"}"><h4>${ok ? (fast ? "答對了！快答加成" : "答對了！") : "答錯了"}</h4>
        ${ok ? "" : `<p>正確答案：<b>${esc(right)}</b></p>`}<p>${esc(b.expl)}</p>${tr ? `<div class="tr">${esc(tr)}</div>` : ""}</div>`;
      const f = ov.querySelector(".qf");
      f.innerHTML = `${canSay && TTS.ok ? `<button class="link" data-say>再聽一次${b.say ? "整句" : ""}</button>` : ""}<button class="link" data-rep>題目有問題？</button><span class="sp"></span><button class="btn ${ok ? "pri" : ""}" data-go>${ok ? (o.okLabel || "發動卡牌") : (o.badLabel || "繼續")}</button>`;
      const sayB = f.querySelector("[data-say]");
      if (sayB) sayB.onclick = () => { clearTimeout(autoT); if (b.say) TTS.speak([{text:b.say, role:"N"}], b.rate).catch(() => {}); else playAudio(); };
      f.querySelector("[data-go]").onclick = () => { AU.play("click"); done({ok, fast}); };
      f.querySelector("[data-rep]").onclick = () => { clearTimeout(autoT); AU.play("click"); feedback({q}); };
      f.querySelector("[data-go]").focus({preventScroll:true});
      if (ok && o.auto !== false) { autoT = setTimeout(() => done({ok, fast}), 1900); P.addEventListener("pointerdown", () => clearTimeout(autoT), {once:true}); }
    }
    ov.querySelectorAll(".opt").forEach(e2 => e2.onclick = () => answer(+e2.dataset.i));
    const pb = ov.querySelector("[data-play]"); if (pb) pb.onclick = () => { AU.play("click"); playAudio(); };
    const tb = ov.querySelector("[data-text]"); if (tb) tb.onclick = () => { TTS.stop(); wave.classList.remove("on"); showText("已改成文字模式（這題不影響快答加成）。"); };
    const xb = ov.querySelector("[data-x]"); if (xb) xb.onclick = () => { AU.play("click"); done({cancel:true}); };
    function key(e) {
      if (!answered) { const n = "1234".indexOf(e.key) >= 0 ? "1234".indexOf(e.key) : "abcd".indexOf(e.key.toLowerCase()); if (n >= 0 && n < opts.length) { answer(n); e.preventDefault(); } else if (e.key.toLowerCase() === "r" && listen) playAudio(); }
      else if (e.key === "Enter" || e.key === " ") { const g = ov.querySelector("[data-go]"); if (g) { g.click(); e.preventDefault(); } }
    }
    document.addEventListener("keydown", key);
    if (listen) { if (!TTS.ok) showText("這個瀏覽器不支援英文語音，已改成文字顯示。"); else setTimeout(playAudio, 380); }
    else { startTimer(); if (b.auto && TTS.ok) TTS.speak(b.auto, b.rate).catch(() => {}); }
  });
}

/* ---------- 標題畫面 ---------- */
function showTitle() {
  B = null;
  const st = S.stats, acc = st.ans ? Math.round(st.ok / st.ans * 100) : 0, nm = Object.keys(S.mist).length;
  const s = screen("title", `<div class="art"><img src="img/title-clocktower.jpg" alt="" decoding="async"></div>${motes(22)}
   <div class="menu"><span class="en">LINGO SPIRE</span><h1 class="h1">語擊高塔</h1><div class="rule"></div>
   <p style="margin:0 0 8px;max-width:380px;color:#d9ccb2">一座被截止日詛咒的辦公高塔。每一張卡都是一道多益題，答對效果全開，答錯效果打折。爬過三章、每章十層，打倒最頂樓的截止日君王。</p>
   ${S.run ? `<button class="btn pri" data-cont>${BI.sword}${S.run.daily ? "繼續每日挑戰" : S.run.short ? "繼續快速一局" : "繼續冒險"}（${floorTxt(S.run)}）</button>` : ""}
   <button class="btn ${S.run ? "" : "pri"}" data-new>${S.run ? BI.redo + "重新開始" : BI.sword + "開始冒險"}</button>
   ${S.run && (S.run.daily || S.run.short) ? "" : `<button class="btn" data-quick>${BI.redo}<span class="tx">快速一局<small>約 15 分鐘・六層・打完頭目就結束${S.run ? "・目前的冒險會先保留" : ""}</small></span></button>`}
   ${S.run && (S.run.daily || S.run.short) ? "" : `<button class="btn daily" data-daily>${BI.flag}<span class="tx">每日挑戰<small>今天：${dailyMods(today()).map(k => DMODS[k][0]).join("、")}${S.daily[today()] ? `・最高 ${S.daily[today()]} 分` : ""}</small></span></button>`}
   <button class="btn" data-coll>${BI.trophy}<span class="tx">成就・單字圖鑑・角色<small>${Object.keys(S.ach).length}/${ACH.length} 個成就・${codexN()}/${D.WORDS.length} 個單字</small></span></button>
   <button class="btn" data-rec>${BI.book}學習紀錄與錯題本${dueIds().length ? `（${dueIds().length} 題該複習）` : nm ? `（${nm}）` : ""}</button>
   <div class="row2"><button class="btn ghost" data-tut>${BI.flag}新手教學</button><button class="btn ghost" data-help>${BI.q}怎麼玩</button></div>
   <p class="stat-line">${st.ans ? `連續練習 ${streak()} 天・累計答題 ${st.ans} 題・答對率 ${acc}%・已練熟 ${S.learned} 題錯題・最高 ${st.best || 0}F` : "第一次玩？按「開始冒險」會先帶你打一場練習戰，大約 3 分鐘。"}</p>
   <button class="link fbl" data-fb>給作者意見・回報問題</button></div>`);
  s.querySelector("[data-tut]").onclick = () => { AU.play("click"); startTutorial(showTitle); };
  s.querySelector("[data-new]").onclick = () => {
    AU.play("click");
    if (S.run) { if (!s.dataset.sure) { s.dataset.sure = 1; s.querySelector("[data-new]").innerHTML = BI.redo + "確定放棄目前進度？再按一次"; return; } S.stats.runs++; }
    newRun();
  };
  const c = s.querySelector("[data-cont]"); if (c) c.onclick = () => { AU.play("click"); resume(); };
  s.querySelector("[data-rec]").onclick = () => { AU.play("click"); showRecords(); };
  s.querySelector("[data-help]").onclick = () => { AU.play("click"); showHelp(); };
  s.querySelector("[data-coll]").onclick = () => { AU.play("click"); showColl(); };
  const qk = s.querySelector("[data-quick]"); if (qk) qk.onclick = () => { AU.play("click"); newQuick(); };
  s.querySelector("[data-fb]").onclick = () => { AU.play("click"); feedback(); };
  const dl = s.querySelector("[data-daily]"); if (dl) dl.onclick = () => { AU.play("click"); const m = dailyMods(today());
    modal(`<p class="h2" style="font-size:24px">每日挑戰・${esc(today())}</p><p>只有一章、十層。今天的地圖、開場道具選項和規則，每次挑戰都一樣，可以一直重打刷新最高分。${S.run ? "<br><b>你目前的冒險會先暫停保留，打完每日挑戰再繼續。</b>" : ""}</p>
     <div class="lvrows">${m.map(k => `<span><b>${esc(DMODS[k][0])}</b>：${esc(DMODS[k][1])}</span>`).join("")}</div>
     <p class="note">計分：樓層 × 100、答對題數 × 10、最高連擊 × 20、通關再加 1000。目標分數用你上次選的「${esc(TARGETS[S.set.target == null ? 1 : S.set.target].n)}」。</p>
     <div style="display:flex;gap:8px;justify-content:flex-end"><button class="btn sm ghost" data-close>取消</button><button class="btn sm pri" data-go>開始</button></div>`, (ov, close) => { ov.querySelector("[data-go]").onclick = () => { close(); startDaily(); }; }); };
}
const TIPS = {
  "格擋":"格擋：先抵掉受到的傷害。你的格擋在你的回合開始時歸零，所以要在敵人攻擊的那回合出防禦卡。",
  "力量":"力量：每次攻擊多打這麼多點。敵人的力量會一直累積，拖越久越危險。",
  "專注":"專注：你的每次攻擊多打這麼多點，效果持續整場戰鬥。",
  "反刺":"反刺：這回合敵人每打你一下，就反彈這麼多傷害給它。",
  "虛弱":"虛弱：造成的傷害少 25%。數字是剩下幾回合。",
  "易傷":"易傷：受到的傷害多 50%。數字是剩下幾回合。",
  "意圖":"意圖：敵人下一回合要做的事。劍＋數字是要打你幾點（×2 代表打兩下），盾是要防禦，箭頭是變強，綠圈是削弱你。",
  "能量":"能量：每回合有 3 點，出牌要花能量，卡牌左上角的數字就是費用。沒用完的能量不會留到下回合。",
  "牌庫":"牌庫：還沒抽到的牌。抽完後會把棄牌洗回來再抽。"
};
function showHelp() {
  modal(`<div style="display:flex;align-items:center"><p class="h2" style="font-size:26px;flex:1">怎麼玩</p><button class="btn sm" data-close>關閉</button></div>
  <p style="margin:10px 0 4px"><b>一句話：</b>出卡牌打怪，每張卡都要先答對一題多益題，答得越好打得越強。</p>
  <ol class="help" style="padding-left:20px;margin:6px 0">
   <li><b>看意圖：</b>敵人頭上的牌子會告訴你它下回合要打你幾點。</li>
   <li><b>出牌：</b>每回合 3 點能量、5 張手牌。點一張卡，答題，答對效果全開。</li>
   <li><b>該擋就擋：</b>敵人要打你時，出藍色文法卡拿「格擋」；敵人在防禦或變強時，就出紅色單字卡猛打。</li>
   <li><b>結束回合：</b>能量用完或不想出了，就按「結束回合」，換敵人行動。</li>
   <li><b>爬塔：</b>打贏可以挑一張新卡加入牌組，在地圖上選路線，高塔分三章，每章十層，第十層是頭目。打倒頭目進入下一章，三章都通關會解鎖更難的「挑戰等級」。倒下就從頭開始，但錯題本和紀錄會留著。</li>
  </ol>
  <p style="margin:12px 0 4px"><b>答題規則</b></p>
  <ul class="help" style="padding-left:20px;margin:4px 0">
   <li>答對：效果 100%；時間條走完前答對再 <b>+25%</b>；連續答對 3 題 +20%、6 題 +40%。</li>
   <li>答錯：傷害和格擋只剩 40%，附加效果失效，連擊歸零。題目會收進錯題本。</li>
   <li>錯題會在 10 分鐘後、1 天後、3 天後再出現，答對幾次才算練熟（間隔複習）。</li>
   <li>開局選目標分數（500 分到 990 分，再到母語程度）。目標越高，題目越難、敵人越強。</li>
   <li>題目難度也會照你最近的答對率自動微調，越往高樓也越難。學習紀錄會依答對的題目等級估算大概的多益分數。</li>
   <li>學習紀錄裡有 30 題的模擬考（估聽力、閱讀和總分）和弱點分析，可以針對最弱的文法點或題型練 10 題。</li>
   <li>設定裡可以改答題節奏（每張都答、基本牌免答、每回合一題）和聽力口音（混合美、英、澳、加口音，或只用美國口音）。</li>
  </ul>
  <div style="display:grid;gap:6px;font-size:15px">
   <div><span class="kbd" style="background:var(--v)"></span><b>單字卡</b>（攻擊）：Part 5 字彙題、單字字義</div>
   <div><span class="kbd" style="background:var(--g)"></span><b>文法卡</b>（防禦）：Part 5 文法題</div>
   <div><span class="kbd" style="background:var(--l)"></span><b>聽力卡</b>（強力）：Part 1 照片描述、Part 2 應答、Part 3/4 對話獨白，用瀏覽器的英文語音播放</div>
   <div><span class="kbd" style="background:var(--r)"></span><b>閱讀卡</b>（輔助）：Part 7 短文閱讀</div>
  </div>
  <p style="margin:12px 0 4px"><b>名詞解釋</b>（戰鬥中點一下這些字也會跳出說明）</p>
  <div style="display:grid;gap:4px;font-size:14.5px">${Object.values(TIPS).map(t => `<div>${esc(t)}</div>`).join("")}</div>
  <p style="margin:12px 0 4px"><b>美術與素材出處</b></p>
  <p class="note" style="margin:0">標題畫面的暴雨鐘塔、戰鬥大廳和頭目「截止日君王」是玩家用 AI 繪圖自己生成、提供給這個遊戲用的圖。其他敵人是為這個遊戲原創繪製的點陣圖。沒有使用任何第三方圖庫或其他遊戲的素材。卡牌外框、地圖圖示和卡面小圖仍是向量繪製。字型：Cinzel、Noto Serif TC、Noto Sans TC（Google Fonts，SIL Open Font License）。</p>
  <p class="note" style="margin-top:10px">電腦可以用鍵盤 1–4 作答、Enter 繼續、R 重播。題目都是為這個遊戲原創，仿多益題型，不是官方試題。</p>
  <div style="display:flex;gap:10px;justify-content:flex-end;margin-top:8px;flex-wrap:wrap">${B ? "" : `<button class="btn" data-tut2>打一場練習戰</button>`}<button class="btn pri" data-close>知道了</button></div>`, (ov, close) => {
    const t = ov.querySelector("[data-tut2]"); if (t) t.onclick = () => { close(); startTutorial(run() ? showMap : showTitle); };
  });
}

/* ---------- 冒險流程 ---------- */
function genMap() {
  const nodes = [];
  const FL = FLN();
  for (let f = 1; f < FL; f++) for (let l = 0; l < 3; l++) {
    let t;
    if (f === 1) t = "battle"; else if (f === Math.ceil(FLN() / 2)) t = "chest"; else if (f === FLN() - 1) t = "rest";
    else if (f <= 2) t = wpick([["battle", .6], ["event", .25], ["shop", .15]]);
    else t = wpick([["battle", .4], ["event", .21], ["elite", .13], ["rest", .13], ["shop", .13]]);
    const next = f < FLN() - 1 ? [l] : [1];
    if (f < FLN() - 1) { if (l > 0 && Math.random() < .5) next.push(l - 1); if (l < 2 && Math.random() < .5) next.push(l + 1); }
    nodes.push({f, l, t, next});
  }
  if (!nodes.some(n => n.t === "shop")) { const c = nodes.filter(n => n.f >= 3 && n.f <= FLN() - 2 && n.t !== "chest"); if (c.length) pick(c).t = "shop"; }
  nodes.push({f:FLN(), l:1, t:"boss", next:[]});
  return nodes;
}
let quickNext = false;
function newRun() { quickNext = false; showTarget(); }
function newQuick() { quickNext = true; showTarget(); }
function showTarget() {
  const cur = S.set.target == null ? 1 : S.set.target;
  const s = screen("target", `<div class="center scroll"><span class="tag">${quickNext ? "快速一局" : "選擇挑戰等級"}</span><p class="h2">你這次的目標分數是？</p>
   <p class="sub" style="color:#d9ccb2">目標越高，題目越難，敵人也越強。每次冒險開始都可以重新選。</p>
   <div class="choice">${TARGETS.map((t, i) => `<button class="btn tgt ${i === cur ? "on" : ""}" data-t="${i}"><b>${t.n}${i === cur ? "<small>上次選的</small>" : ""}</b><span>${esc(t.d)}</span></button>`).join("")}</div>
   <button class="btn ghost sm" data-back>← 回標題</button></div>`);
  s.querySelectorAll("[data-t]").forEach(b => b.onclick = () => {
    AU.play("click"); const t = +b.dataset.t; S.set.target = t; save();
    const mx = (S.asc || {})[t] || 0; if (!mx || quickNext) return pickChar(t, 0);
    modal(`<p class="h2" style="font-size:24px">${esc(TARGETS[t].n)}：選擇挑戰等級</p><p class="note">你已經通關過這個目標。挑戰等級越高，限制越多，效果會累加。</p>
     <div class="choice" style="width:100%">${Array.from({length:mx + 1}, (_, i) => `<button class="btn ${i === mx ? "pri" : ""}" data-asc="${i}">${i ? `挑戰 ${i}` : "一般難度"}<small>${i ? esc(ASC.slice(1, i + 1).join("、")) : "沒有額外限制"}</small></button>`).join("")}</div>
     <div style="text-align:right;margin-top:10px"><button class="btn sm ghost" data-close>取消</button></div>`, (ov, close) => {
      ov.querySelectorAll("[data-asc]").forEach(x => x.onclick = () => { close(); pickChar(t, +x.dataset.asc); });
    });
  });
  s.querySelector("[data-back]").onclick = () => { AU.play("click"); showTitle(); };
}
function startRun(target, asc = 0, o = {}) {
  const ch = CHARS.find(c => c.id === (o.char || "rookie")) || CHARS[0];
  if ((o.short || o.daily) && S.run && !S.run.daily && !S.run.short) S.runBak = S.run;
  S.run = {short:!!o.short};
  S.run = {short:!!o.short, target, asc, act:1, ch:ch.id, hp:ch.hp, max:ch.hp, coins:asc >= 5 ? Math.round(ch.coins * .4) : ch.coins, pots:asc >= 5 ? [] : ["tea"], deck:ch.deck.map(k => ({k, up:0})), relics:ch.relic ? [ch.relic] : [], floor:0, map:genMap(), path:[], cur:null, pending:null, asked:0, right:0, kills:0, evSeen:[]};
  if (o.short) S.run.coins += 40;
  if (o.daily) { const r = S.run; r.daily = o.daily;
    if (dmod("listen")) r.deck.push({k:"replay", up:0}, {k:"replay", up:0});
    if (dmod("fragile")) { r.max -= 10; r.hp = r.max; }
    if (dmod("relic")) gainRelic(rollRelic()); }
  const opts = shuffle(Object.keys(D.RELICS).filter(k => k !== "mug" && !S.run.relics.includes(k))).slice(0, 3);
  S.run.pending = {type:"bless", opts};
  save();
  if (!S.tutDone) { toast("第一次玩，先帶你打一場練習戰"); return startTutorial(resume); }
  resume();
}
function resume() {
  const r = run(); if (!r) return showTitle();
  if (!r.pots) r.pots = [];
  if (r.pending) { const p = r.pending; if (p.type === "bless") return showBless(p); if (p.type === "reward") return showReward(p); }
  if (r.cur) return enterNode(r.cur.f, r.cur.l);
  showMap();
}
const nodeAt = (f, l) => run().map.find(n => n.f === f && (n.l === l || f === FLN()));
function reachable() {
  const r = run();
  if (!r.path.length) return r.map.filter(n => n.f === 1);
  const last = r.path[r.path.length - 1], ln = nodeAt(last.f, last.l);
  return r.map.filter(n => n.f === last.f + 1 && (n.f === FLN() || ln.next.includes(n.l)));
}
const NT = {battle:"戰鬥", elite:"菁英", rest:"休息室", shop:"商店", event:"事件", chest:"寶箱", boss:"頭目"};
function showMap() {
  const r = run(); B = null;
  if (fxOn() && FXENV.d3 && !S.set.map2d) { try { return showMap3D(); } catch (e) { console.warn("3D map failed", e); } }
  const H = 88, pad = 56, h = pad * 2 + H * (FLN() - 1), X = [20, 50, 80];
  const y = f => h - pad - (f - 1) * H;
  const can = reachable(), canSet = new Set(can.map(n => n.f + "-" + n.l));
  const inPath = (f, l) => r.path.some(p => p.f === f && (p.l === l || f === FLN()));
  let lines = "";
  r.map.forEach(n => n.next.forEach(l2 => {
    const f2 = n.f + 1, x2 = f2 === FLN() ? 50 : X[l2];
    const on = inPath(n.f, n.l) && inPath(f2, l2);
    lines += `<line x1="${X[n.l]}" y1="${y(n.f)}" x2="${x2}" y2="${y(f2)}" stroke="${on ? "#d9b56a" : "#5f7a73"}" stroke-width="${on ? 3.5 : 2}" stroke-dasharray="${on ? "0" : "2 7"}" stroke-linecap="round" vector-effect="non-scaling-stroke"/>`;
  }));
  const last = r.path[r.path.length - 1];
  const nodesH = r.map.map(n => {
    const id = n.f + "-" + n.l, c = canSet.has(id), d = inPath(n.f, n.l), cur = last && last.f === n.f && (last.l === n.l || n.f === FLN());
    return `<button class="node ${n.t === "boss" ? "boss" : ""} ${c ? "can" : d ? "done" : "lock"} ${cur ? "cur" : ""}" style="left:${n.f === FLN() ? 50 : X[n.l]}%;top:${y(n.f)}px" data-f="${n.f}" data-l="${n.l}" ${c ? "" : "disabled"} aria-label="${n.f}F ${NT[n.t]}">${ART.ICON[n.t]}</button>`;
  }).join("");
  const fl = Array.from({length:FLN()}, (_, i) => `<span class="flabel" style="top:${y(i + 1) - 9}px">${i + 1}F</span>`).join("");
  const s = screen("map", `${topBar()}<div class="maphd"><p class="maphead">${r.path.length ? "選擇下一層要去的地方" : "高塔藍圖：選一條路線開始攀登"}<small class="tgtag">第${["一", "二", "三"][actOf() - 1]}章・${esc(D.ACTS[actOf() - 1].n)}</small><small class="tgtag">目標 ${TG().n}${ascN() ? `・挑戰 ${ascN()}` : ""}</small></p>${fxOn() && FXENV.d3 ? `<button class="btn sm" data-m3>3D 高塔</button>` : ""}</div>
   <div class="mapwrap"><div class="mapin" style="height:${h}px"><div class="shaft"></div><svg class="lines" viewBox="0 0 100 ${h}" preserveAspectRatio="none">${lines}</svg>${fl}${nodesH}</div></div>
   <div class="legend">${["battle", "elite", "rest", "shop", "event", "chest"].map(t => `<span>${ART.ICON[t]}${NT[t]}</span>`).join("")}</div>`);
  bindTop(s);
  s.querySelectorAll(".node.can").forEach(b => b.onclick = () => { AU.play("click"); const f = +b.dataset.f, l = +b.dataset.l; r.cur = {f, l}; r.floor = f; save(); enterNode(f, l); });
  const m3 = s.querySelector("[data-m3]"); if (m3) m3.onclick = () => { AU.play("click"); S.set.map2d = false; save(); showMap(); };
  const wrap = s.querySelector(".mapwrap"), target = can[0] ? y(can[0].f) : h;
  requestAnimationFrame(() => { wrap.scrollTop = Math.max(0, target - wrap.clientHeight * .6); });
}
/* ---------- 3D 高塔地圖（CSS 3D） ---------- */
function showMap3D() {
  const r = run(), can = reachable(), canSet = new Set(can.map(n => n.f + "-" + n.l));
  const inPath = (f, l) => r.path.some(p => p.f === f && (p.l === l || f === FLN()));
  const last = r.path[r.path.length - 1], reached = last ? last.f : 0;
  const s = screen("map", `${topBar()}<div class="maphd"><p class="maphead">${r.path.length ? "選擇下一層要去的地方" : "選一條路線開始攀登"}<small class="tgtag">第${["一", "二", "三"][actOf() - 1]}章・${esc(D.ACTS[actOf() - 1].n)}</small><small class="tgtag">目標 ${TG().n}${ascN() ? `・挑戰 ${ascN()}` : ""}</small></p><button class="btn sm" data-m2>平面地圖</button></div>
   <div class="t3wrap" id="t3wrap"><div class="t3bg"></div><div class="t3cam"><div class="t3world" id="t3w"></div></div><div class="t3fog"></div>
    <p class="t3tip">左右拖曳旋轉高塔，上下拖曳看其他樓層</p></div>
   <div class="legend">${["battle", "elite", "rest", "shop", "event", "chest"].map(t => `<span>${ART.ICON[t]}${NT[t]}</span>`).join("")}</div>`);
  bindTop(s);
  s.querySelector("[data-m2]").onclick = () => { AU.play("click"); S.set.map2d = true; save(); showMap(); };
  const wrap = s.querySelector("#t3wrap"), world = s.querySelector("#t3w");
  const W0 = wrap.clientWidth || 360, R = Math.round(Math.max(110, Math.min(170, W0 * .34))), HF = 118, TOP = 260, N = 20;
  const LA = [-36, 0, 36], ang = n => n.f === FLN() ? 0 : LA[n.l], yOf = f => TOP + (FLN() - f) * HF, total = TOP + FLN() * HF + 70;
  const faceW = 2 * R * Math.tan(Math.PI / N) + 1.5;
  let h = "";
  for (let i = 0; i < N; i++) {
    const a = i * 360 / N;
    h += `<div class="t3face" data-a="${a}" style="width:${faceW}px;height:${total - TOP + 60}px;top:${TOP - 60}px;margin-left:${-faceW / 2}px;transform:rotateY(${a}deg) translateZ(${R}px)"><i class="lit" style="height:${reached ? (reached * HF + 70 + HF / 2) : 0}px"></i><b class="sh"></b></div>`;
  }
  for (let f = 1; f <= FLN(); f++) {
    const lit = f <= reached;
    for (let i = 0; i < N; i += 1) h += `<div class="t3band ${lit ? "on" : ""}" style="width:${faceW}px;margin-left:${-faceW / 2}px;top:${yOf(f) + HF / 2 - 4}px;transform:rotateY(${i * 360 / N}deg) translateZ(${R + 2}px)"></div>`;
    [-72, 72, 180].forEach(a => { h += `<div class="t3lab ${lit ? "on" : ""}" style="top:${yOf(f) - 10}px;transform:rotateY(${a}deg) translateZ(${R + 3}px)">${f}F</div>`; });
  }
  const capR = R + 14, capW = 2 * capR * Math.tan(Math.PI / 8) + 1, apo = capR, hs = 210, tilt = Math.atan(apo / hs) * 180 / Math.PI, sl = Math.hypot(apo, hs);
  for (let i = 0; i < 8; i++) h += `<div class="t3spire" style="width:${capW}px;height:${sl}px;margin-left:${-capW / 2}px;top:${TOP - 60 - sl}px;transform:rotateY(${i * 45 + 22.5}deg) translateZ(${apo}px) rotateX(${tilt}deg)"></div>`;
  r.map.forEach(n => n.next.forEach(l2 => {
    const f2 = n.f + 1, n2 = nodeAt(f2, l2); if (!n2) return;
    const a1 = ang(n), a2 = ang(n2), am = (a1 + a2) / 2, dx = (a2 - a1) * Math.PI / 180 * (R + 4), dy = yOf(f2) - yOf(n.f);
    const len = Math.hypot(dx, dy), rot = Math.atan2(dy, dx) * 180 / Math.PI, on = inPath(n.f, n.l) && inPath(f2, l2), nx = canSet.has(f2 + "-" + l2) && last && last.f === n.f && last.l === n.l;
    h += `<div class="t3edge ${on ? "on" : nx ? "nx" : ""}" style="width:${len}px;top:${(yOf(n.f) + yOf(f2)) / 2}px;margin-left:${-len / 2}px;transform:rotateY(${am}deg) translateZ(${R + 5}px) rotateZ(${rot}deg)"></div>`;
  }));
  r.map.forEach(n => {
    const id = n.f + "-" + n.l, c = canSet.has(id), d = inPath(n.f, n.l), cur = last && last.f === n.f && (last.l === n.l || n.f === FLN());
    h += `<button class="node3 ${n.t === "boss" ? "boss" : ""} ${c ? "can" : d ? "done" : "lock"} ${cur ? "cur" : ""}" style="top:${yOf(n.f)}px;transform:rotateY(${ang(n)}deg) translateZ(${R + 8}px)" data-f="${n.f}" data-l="${n.l}" ${c ? "" : "disabled"} aria-label="${n.f}F ${NT[n.t]}">${ART.ICON[n.t]}</button>`;
  });
  world.innerHTML = h;
  const faces = [...world.querySelectorAll(".t3face")];
  let rot = 0, focusF = can[0] ? can[0].f : Math.max(1, reached), y = yOf(focusF), drag = null, moved = false;
  const minY = TOP - 120, maxY = yOf(1) + 40;
  function apply(anim) {
    world.style.transition = anim ? "transform .7s cubic-bezier(.2,.7,.2,1)" : "none";
    world.style.transform = `translateZ(-${R}px) rotateX(-7deg) translateY(${-y}px) rotateY(${rot}deg)`;
    faces.forEach(fc => { const a = (+fc.dataset.a + rot) * Math.PI / 180, lam = Math.cos(a + .55); fc.lastChild.style.opacity = (0.82 - Math.max(0, lam) * .62).toFixed(2); });
  }
  y = Math.max(minY, Math.min(maxY, y)); rot = 10; apply(false);
  requestAnimationFrame(() => { rot = 0; apply(true); });
  wrap.addEventListener("pointerdown", e => { drag = {x:e.clientX, y:e.clientY, r:rot, yy:y}; moved = false; });
  wrap.addEventListener("pointermove", e => { if (!drag) return; const dx = e.clientX - drag.x, dy = e.clientY - drag.y; if (Math.abs(dx) + Math.abs(dy) > 6) moved = true; if (!moved) return;
    rot = Math.max(-70, Math.min(70, drag.r + dx * .35)); y = Math.max(minY, Math.min(maxY, drag.yy - dy * 1.1)); apply(false); });
  const up = () => { if (drag && moved) { rot = Math.abs(rot) < 12 ? 0 : rot; apply(true); } drag = null; };
  wrap.addEventListener("pointerup", up); wrap.addEventListener("pointerleave", up); wrap.addEventListener("pointercancel", up);
  wrap.addEventListener("wheel", e => { e.preventDefault(); y = Math.max(minY, Math.min(maxY, y + e.deltaY * .8)); apply(false); }, {passive:false});
  s.querySelectorAll(".node3.can").forEach(b => b.onclick = e => { if (moved) { e.preventDefault(); return; } AU.play("click"); const f = +b.dataset.f, l = +b.dataset.l; r.cur = {f, l}; r.floor = f; save(); enterNode(f, l); });
}
function enterNode(f, l) {
  AU.play("step");
  const n = nodeAt(f, l), r = run(); r.floor = f;
  switch (n.t) {
    case "battle": return startBattle("normal");
    case "elite": return startBattle("elite");
    case "boss": return startBattle("boss");
    case "rest": return showRest();
    case "shop": return showShop();
    case "event": return showEvent();
    case "chest": return showChest();
  }
}
function finishNode() {
  const r = run();
  if (r.cur) { r.path.push(r.cur); r.cur = null; }
  S.stats.best = Math.max(S.stats.best, gFloor());
  save(); achCheck();
}

/* ---------- 戰鬥 ---------- */
let B = null;
function startBattle(kind) {
  const r = run();
  const tut = kind === "tut";
  const A = D.ACTS[actOf() - 1], key = tut ? "sticky" : kind === "boss" ? A.boss : kind === "elite" ? pick(A.elites) : pick(A.normals);
  const sf = sFloor(), an = ascN(), E = D.ENEMIES[key], hp = tut ? 20 : Math.round((E.boss ? E.hp : E.hp * (E.elite ? 1 + (sf - 1) * .04 : .85 + (sf - 1) * .06)) * TG().hp * (E.elite && an >= 1 ? 1.15 : 1) * (E.boss && an >= 3 ? 1.15 : 1) * (dmod("tough") ? 1.2 : 1) * (E.boss && r.short ? .6 : 1));
  const deck = r.deck.map(c => ({k:c.k, up:c.up, id:uidN++}));
  B = {kind, key, tut, step:0, e:{hp, max:hp, blk:0, str:0, weak:0, vuln:0, mi:0, last:-1, phase:0}, p:{blk:0, weak:0, vuln:0, focus:0, thorns:0, lboost:dmod("listen") ? 2 : 0},
       en:3, draw:tut ? deck.slice().reverse() : shuffle(deck), hand:[], disc:[], exh:[], turn:0, combo:0, best:0, asked:0, right:0, missed:0, missIds:[], busy:false, intent:null, lplayed:0, nextEn:0, guardUsed:false, firstOk:false, flashUsed:false, hlUsed:false};
  const s = screen("battle", `${topBar()}
   <div class="stage" id="stage"><div class="bgart"><img src="img/battle-hall.jpg" alt="" decoding="async"></div>${fxOn() ? `<div class="fog3" aria-hidden="true"><i></i><i></i></div>` : motes(16)}
    <div class="intent" id="intent" data-tip="意圖"></div>
    <div class="foe${FOEIMG[E.art] ? " big" : E.big ? " huge" : ""}" id="foe" style="--aura:${AURA[E.art] || "#ff7a3d"}"><div class="spr"><img src="img/${foeImg(E)}" alt="${esc(E.n)}"></div><div class="wash"></div></div>
    ${fxOn() ? `<div class="nearart" aria-hidden="true"><img src="img/battle-hall-near.webp" alt="" decoding="async"></div><canvas class="embers" aria-hidden="true"></canvas>` : ""}
    <div class="foeinfo"><span class="nm">${esc(E.n)}</span><div class="bar" id="ebar"><i></i><b></b><span></span></div><span class="st" id="est"></span></div>
   </div>
   <div class="me"><span class="ava"><img src="img/foe-hero.webp" alt="你"></span><div class="bar" id="pbar"><i></i><b style="background:#ff6b8a"></b><span></span></div><span class="st" id="pst"></span><span class="combo" id="combo"></span></div>
   <div class="hintline" id="hint"></div>
   <div class="handrow"><div class="energy" id="en" aria-label="能量" data-tip="能量"></div><div class="piles"><button id="pdraw">牌庫 0</button><button id="pdisc">棄牌 0</button></div><span class="sp"></span><button class="btn pri" id="endt">${BI.end}結束回合</button></div>
   <div class="hand" id="hand"></div>`);
  bindTop(s);
  s.querySelector("#endt").onclick = () => { if (!B.busy) { AU.play("click"); enemyTurn(); } };
  s.querySelector("#pdraw").onclick = () => showDeck(shuffle(B.draw), "牌庫（順序已打亂）");
  s.querySelector("#pdisc").onclick = () => showDeck(B.disc, "棄牌堆");
  pickIntent();
  if (fxOn()) depth3d(s.querySelector("#stage"));
  if (!E.boss || tut) banner(tut ? "練習戰" : E.elite ? "菁英敵人" : E.n);
  startTurn();
  if (E.boss && !tut) bossIntro(s.querySelector("#stage"), E);
  if (tut) setTimeout(() => coach(), 900);
}
/* ---------- 戰鬥景深：視差、火星、霧 ---------- */
function depth3d(st) {
  if (!st) return;
  const cv = st.querySelector(".embers"), ctx = cv && cv.getContext ? cv.getContext("2d") : null;
  let tx = 0, ty = 0, cx = 0, cy = 0, lastIn = 0, W = 0, H = 0, dpr = Math.min(1.5, window.devicePixelRatio || 1);
  const P = [];
  const spawn = init => {
    const side = Math.random() < .5, src = Math.random() < .75;
    return {x:src ? (side ? .13 + Math.random() * .1 : .83 + Math.random() * .1) : Math.random(), y:src ? .42 + Math.random() * .12 : .3 + Math.random() * .7,
      z:.35 + Math.random() * 1.1, vx:(Math.random() - .5) * .0006, vy:-(.0006 + Math.random() * .0014), life:init ? Math.random() : 0, ttl:.0025 + Math.random() * .004, ph:Math.random() * 6};
  };
  for (let i = 0; i < 70; i++) P.push(spawn(true));
  st.addEventListener("pointermove", e => { const r = st.getBoundingClientRect(); tx = ((e.clientX - r.left) / r.width - .5) * 2; ty = ((e.clientY - r.top) / r.height - .5) * 2; lastIn = performance.now(); });
  const ori = e => { if (e.gamma == null) return; tx = Math.max(-1, Math.min(1, e.gamma / 25)); ty = Math.max(-1, Math.min(1, (e.beta - 45) / 25)); lastIn = performance.now(); };
  window.addEventListener("deviceorientation", ori);
  let n0 = 0, t0 = 0;
  function frame(t) {
    if (!document.contains(st)) { window.removeEventListener("deviceorientation", ori); return; }
    if (S.set.fx === "auto" && !FXENV.slow) { if (!t0) t0 = t; if (++n0 === 90) { if ((t - t0) / 89 > 42) { FXENV.slow = true; fxCls(); P.length = 0; toast("這台裝置比較吃力，已自動改用精簡特效"); } } }
    if (t - lastIn > 2500) { tx = Math.sin(t / 2600) * .45; ty = Math.sin(t / 3700) * .25; }
    cx += (tx - cx) * .06; cy += (ty - cy) * .06;
    st.style.setProperty("--px", cx.toFixed(3)); st.style.setProperty("--py", cy.toFixed(3));
    if (ctx) {
      const w = st.clientWidth, h = st.clientHeight;
      if (w !== W || h !== H) { W = w; H = h; cv.width = w * dpr; cv.height = h * dpr; }
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0); ctx.clearRect(0, 0, W, H); ctx.globalCompositeOperation = "lighter";
      for (let i = 0; i < P.length; i++) {
        const p = P[i]; p.life += p.ttl; if (p.life >= 1 || p.y < -.05) { P[i] = spawn(false); continue; }
        p.x += p.vx + Math.sin(t / 700 + p.ph) * .0004; p.y += p.vy * (.6 + p.z * .5);
        const a = Math.sin(p.life * Math.PI) * (.5 + .5 * Math.sin(t / 90 + p.ph)), sx = p.x * W - cx * 22 * p.z, sy = p.y * H - cy * 10 * p.z, rr = .6 + p.z * 1.5;
        const gr = ctx.createRadialGradient(sx, sy, 0, sx, sy, rr * 3.2);
        gr.addColorStop(0, `rgba(255,${200 + Math.round(40 * p.z) % 55},120,${(.9 * a).toFixed(3)})`); gr.addColorStop(.35, `rgba(255,120,40,${(.45 * a).toFixed(3)})`); gr.addColorStop(1, "rgba(255,80,20,0)");
        ctx.fillStyle = gr; ctx.beginPath(); ctx.arc(sx, sy, rr * 3.2, 0, 6.283); ctx.fill();
      }
    }
    requestAnimationFrame(frame);
  }
  requestAnimationFrame(frame);
}
/* ---------- 頭目登場 ---------- */
async function bossIntro(st, E) {
  if (!st || !B) return;
  const full = fxOn(); B.busy = true; updB(); AU.duck(true);
  const ov = document.createElement("div"); ov.className = "bintro" + (full ? " full" : "");
  ov.innerHTML = `<div class="bt"><small>第${["一", "二", "三"][actOf() - 1]}章頭目${actOf() === ACTN ? "・最終樓層" : ""}</small><b>${esc(E.n)}</b><i>時間到了，交出你的答案。</i></div><span class="skip">點一下跳過</span>`;
  st.appendChild(ov); if (full) st.classList.add("bin");
  let done = false; const fin = () => { if (done) return; done = true; ov.classList.add("out"); st.classList.remove("bin"); setTimeout(() => ov.remove(), 450); AU.duck(false); if (B) { B.busy = false; updB(); } };
  ov.onclick = fin;
  const scr = st.closest(".screen") || st;
  for (let k = 0; k < 3 && !done; k++) {
    await sleep(k ? 1050 : 250); if (done || !B) break;
    AU.play("bell"); ov.classList.remove("toll"); void ov.offsetWidth; ov.classList.add("toll");
    if (full) { scr.classList.remove("shake2"); void scr.offsetWidth; scr.classList.add("shake2"); }
  }
  await sleep(900); fin();
}
function banner(t) { const st = document.querySelector(".stage"); if (!st) return; const b = document.createElement("div"); b.className = "banner"; b.textContent = t; st.appendChild(b); setTimeout(() => b.remove(), 1150); }
function sparks(el, n = 10, col = "#ffd9a0") {
  if (!el) return; const a = app.getBoundingClientRect(), r = el.getBoundingClientRect();
  for (let i = 0; i < n; i++) { const d = document.createElement("div"); d.className = "spark"; const ang = Math.random() * Math.PI * 2, dist = 40 + Math.random() * 70;
    d.style.left = (r.left - a.left + r.width / 2) + "px"; d.style.top = (r.top - a.top + r.height * .45) + "px"; d.style.background = col;
    d.style.setProperty("--dx", Math.cos(ang) * dist + "px"); d.style.setProperty("--dy", Math.sin(ang) * dist + "px");
    app.appendChild(d); setTimeout(() => d.remove(), 600); }
}
function shards(el, col) {
  if (!el) return; const a = app.getBoundingClientRect(), r = el.getBoundingClientRect();
  for (let i = 0; i < 18; i++) { const d = document.createElement("div"); d.className = "shard"; const ang = Math.random() * Math.PI * 2, dist = 70 + Math.random() * 130;
    d.style.left = (r.left - a.left + r.width * (.25 + Math.random() * .5)) + "px"; d.style.top = (r.top - a.top + r.height * (.25 + Math.random() * .5)) + "px";
    d.style.background = i % 3 ? (col || "#ff7a3d") : "#fff1d6"; d.style.setProperty("--dx", Math.cos(ang) * dist + "px"); d.style.setProperty("--dy", (Math.sin(ang) * dist - 40) + "px"); d.style.setProperty("--r", rand(720) - 360 + "deg");
    app.appendChild(d); setTimeout(() => d.remove(), 1100); }
}
function draw(n) {
  for (let i = 0; i < n; i++) {
    if (!B.draw.length) { if (!B.disc.length) break; B.draw = shuffle(B.disc); B.disc = []; }
    if (B.hand.length >= 10) break;
    const c = B.draw.pop(); c.fresh = 1; B.hand.push(c);
  }
  if (n) AU.play("draw");
}
function startTurn() {
  B.turn++; B.p.blk = 0; B.p.thorns = 0; B.guardUsed = false; B.firstOk = false; B.turnRes = null;
  if (B.turn === 1 && has("badge")) B.p.blk = 6;
  if (B.turn === 1 && has("cardcase")) B.p.focus += 1;
  if (B.p.mblk) B.p.blk += B.p.mblk;
  B.en = 3 + (B.turn === 1 && has("espresso") ? 1 : 0) + (B.turn === 1 && dmod("energy") ? 1 : 0) + B.nextEn; B.nextEn = 0;
  draw(5 + (B.p.xdraw || 0) + (B.turn === 1 && has("bookmark") ? 2 : 0)); B.busy = false; updB();
}
function chips(o, me) {
  const a = [];
  if (o.blk) a.push(`<span class="chip blk" data-tip="格擋">格擋 ${o.blk}</span>`);
  if (o.str) a.push(`<span class="chip str" data-tip="力量">力量 ${o.str}</span>`);
  if (o.focus) a.push(`<span class="chip focus" data-tip="專注">專注 ${o.focus}</span>`);
  if (o.thorns) a.push(`<span class="chip thorns" data-tip="反刺">反刺 ${o.thorns}</span>`);
  if (o.weak) a.push(`<span class="chip weak" data-tip="虛弱">虛弱 ${o.weak}</span>`);
  if (o.vuln) a.push(`<span class="chip vuln" data-tip="易傷">易傷 ${o.vuln}</span>`);
  return a.join("");
}
function intentDmg(a) { let d = a + B.e.str; if (B.e.weak) d = Math.floor(d * .75); if (B.p.vuln) d = Math.floor(d * 1.5); return Math.max(0, d); }
function updB() {
  if (!B) return; const r = run(), $ = id => document.getElementById(id);
  if (!$("ebar")) return;
  const e = B.e;
  $("ebar").querySelector("b").style.width = (e.hp / e.max * 100) + "%"; $("ebar").querySelector("i").style.width = (e.hp / e.max * 100) + "%"; $("ebar").querySelector("span").textContent = `${e.hp} / ${e.max}`;
  $("ebar").classList.toggle("blkon", e.blk > 0); $("est").innerHTML = chips(e);
  $("pbar").querySelector("b").style.width = (r.hp / r.max * 100) + "%"; $("pbar").querySelector("i").style.width = (r.hp / r.max * 100) + "%"; app.classList.toggle("lowhp", r.hp <= r.max * .3); $("pbar").querySelector("span").textContent = `${r.hp} / ${r.max}`;
  $("pbar").classList.toggle("blkon", B.p.blk > 0); $("pst").innerHTML = chips(B.p);
  const top = document.querySelector("#battle .top .pill"); if (top) top.innerHTML = `${ICONS.heart}${r.hp}/${r.max}`;
  $("combo").textContent = B.combo ? `連擊 ${B.combo}${B.combo >= 6 ? "・+40%" : B.combo >= 3 ? "・+20%" : ""}` : "";
  $("combo").classList.toggle("hot", B.combo >= 3);
  $("en").innerHTML = `${B.en}<small>/3</small>`; $("en").classList.toggle("zero", B.en === 0);
  $("pdraw").textContent = `牌庫 ${B.draw.length}`; $("pdisc").textContent = `棄牌 ${B.disc.length}`;
  const mv = B.intent; let it = "";
  if (mv) {
    if (mv.a) it += `${ICONS.sword}<span>${intentDmg(mv.a)}${mv.x > 1 ? `×${mv.x}` : ""}</span>`;
    if (mv.b) it += `${ICONS.shield}<span>${mv.b}</span>`;
    if (mv.s || mv.h) it += ICONS.buff;
    if (mv.w || mv.v) it += ICONS.debuff;
    if (mv.l) it += `<small>${esc(mv.l)}</small>`;
  }
  $("intent").innerHTML = it;
  const n = B.hand.length, inc = mv && mv.a ? intentDmg(mv.a) * mv.x : 0, need = Math.max(0, inc - B.p.blk);
  const canPlay = c => D.CARDS[c.k].c <= B.en, isDef = c => !!eff(c).blk, isAtk = c => !!eff(c).dmg;
  let sug = null, hint = "";
  if (S.set.hint && !B.busy) {
    if (!B.hand.some(canPlay)) hint = "能量用完或沒有能出的牌了，按「結束回合」。";
    else if (need > 0 && B.hand.some(c => canPlay(c) && isDef(c))) { sug = isDef; hint = `敵人下回合要打你 ${inc} 點，你的格擋只有 ${B.p.blk}，建議先出有格擋的牌。`; }
    else if (B.hand.some(c => canPlay(c) && isAtk(c))) { sug = isAtk; hint = need > 0 ? `擋不完也沒關係，先把敵人打倒也是辦法。` : `你已經擋得住了，出攻擊牌打敵人吧！`; }
  }
  $("hint").textContent = hint;
  $("hand").innerHTML = B.hand.map((c, i) => cardHTML(c, i, `${canPlay(c) ? "" : "no"} ${c.fresh ? "draw" : ""} ${sug && canPlay(c) && sug(c) ? "sug" : ""}`)).join("");
  const hw = $("hand").clientWidth, cw = ($("hand").querySelector(".card") || {}).offsetWidth || 110;
  const mg = n ? Math.min(-6, Math.max(-cw * .46, (Math.min(hw, innerWidth - 24) - 36 - n * cw) / (2 * n) - 1)) : 0;
  $("hand").querySelectorAll(".card").forEach((el, i) => {
    const off = i - (n - 1) / 2; el.style.transform = `rotate(${off * 3.5}deg) translateY(${Math.abs(off) * 4}px)`; el.style.zIndex = i + 1; if (hw) el.style.margin = `0 ${mg}px`;
    if (B.hand[i].fresh) el.style.animationDelay = (i * .06) + "s";
    let lp = null, held = false;
    el.addEventListener("pointerdown", e => { if (e.pointerType !== "touch") return; held = false; clearTimeout(lp); lp = setTimeout(() => { held = true; peekCard(B.hand[i]); }, 450); });
    ["pointerup", "pointercancel", "pointerleave"].forEach(t => el.addEventListener(t, () => clearTimeout(lp)));
    el.addEventListener("contextmenu", e => e.preventDefault());
    el.onclick = () => { if (held) { held = false; return; } playCard(i); };
    if (fxOn()) tilt(el);
  });
  B.hand.forEach(c => delete c.fresh);
  $("endt").disabled = B.busy;
}
function tilt(el) {
  const set = e => { const r = el.getBoundingClientRect(); if (!r.width) return; const x = (e.clientX - r.left) / r.width, y = (e.clientY - r.top) / r.height;
    el.style.setProperty("--rx", ((.5 - y) * 22).toFixed(1) + "deg"); el.style.setProperty("--ry", ((x - .5) * 26).toFixed(1) + "deg");
    el.style.setProperty("--px", (x * 100).toFixed(1) + "%"); el.style.setProperty("--py", (y * 100).toFixed(1) + "%"); el.classList.add("tl"); };
  const off = () => { el.classList.remove("tl"); el.style.setProperty("--rx", "0deg"); el.style.setProperty("--ry", "0deg"); };
  el.addEventListener("pointermove", set); el.addEventListener("pointerdown", set); el.addEventListener("pointerleave", off); el.addEventListener("pointercancel", off);
}
function fxAt(el, text, color, o = {}) {
  if (!el) return; const a = app.getBoundingClientRect(), r = el.getBoundingClientRect();
  const d = document.createElement("div"); d.className = "fx" + (o.size ? " s" + o.size : "") + (o.crit ? " crit" : ""); d.textContent = text; d.style.color = color;
  d.style.setProperty("--dx", (rand(90) - 45) + "px");
  d.style.left = (r.left - a.left + r.width / 2 - 40 + rand(30)) + "px"; d.style.top = (r.top - a.top + r.height * .3) + "px";
  app.appendChild(d); setTimeout(() => d.remove(), 1000);
}
function pickIntent() {
  const E = D.ENEMIES[B.key], f = sFloor(); let mv;
  if (B.tut) { mv = [{a:7}, {a:5, b:4}, {a:8}][B.e.mi % 3]; B.e.mi++; B.intent = Object.assign({x:1}, mv); return; }
  if (E.boss) {
    if (!B.e.phase && B.e.hp <= B.e.max / 2) { B.e.phase = 1; mv = {s:4, b:15, l:"最後通牒"}; }
    else { mv = E.moves[B.e.mi % E.moves.length]; B.e.mi++; }
  } else {
    let i = rand(E.moves.length); if (i === B.e.last) i = (i + 1 + rand(E.moves.length - 1)) % E.moves.length;
    B.e.last = i; mv = E.moves[i];
  }
  mv = Object.assign({}, mv); if (mv.a && !E.boss) mv.a = Math.round(mv.a * (1 + (f - 1) * .035)); if (mv.a) mv.a = Math.round(mv.a * TG().dmg * (!E.boss && !E.elite && ascN() >= 2 ? 1.1 : 1)); mv.x = mv.x || 1;
  B.intent = mv;
}
async function playCard(i) {
  if (!B || B.busy) return;
  const c = B.hand[i], C = D.CARDS[c.k];
  if (C.c > B.en) { toast("能量不夠，先出別的牌或結束回合"); AU.play("bad"); return; }
  if (B.tut) { const w = TUT[B.step] && TUT[B.step].wait; if (w === "play-v" && C.t !== "v") return toast("先出紅色的「字詞斬」"); if (w === "play-g" && C.t !== "g") return toast("先出藍色的「文法盾」"); if (w && !w.startsWith("play") && w !== "end") return; }
  B.busy = true; AU.play("click"); coachHide();
  const handEl = document.querySelectorAll("#hand .card")[i], rect0 = handEl ? handEl.getBoundingClientRect() : null;
  const qm = B.tut ? "every" : S.set.quiz || "every";
  let res;
  if (qm === "power" && C.r === 0) { res = {ok:true, free:true}; toast("基本牌直接出（設定：基本牌免答）", 1200); }
  else if (qm === "turn" && B.turnRes) { res = Object.assign({}, B.turnRes, {reuse:true}); }
  else {
    const q = pickQ(C.t);
    res = await ask(q, {title:`${C.n}${c.up ? "+" : ""}`, color:C.t, cancel:true});
    if (qm === "turn" && !res.cancel) { B.turnRes = {ok:res.ok, fast:res.fast}; toast(res.ok ? "這回合答對：接下來出的牌效果全開" : "這回合答錯：接下來出的牌效果打折", 1800); }
  }
  if (!B) return;
  if (res.cancel) { B.busy = false; updB(); if (B.tut) coach(); return; }
  B.en -= C.c; B.hand.splice(i, 1);
  if (rect0) {
    const a = app.getBoundingClientRect(), f = document.createElement("div"); f.className = "fly" + (fxOn() ? " f3" : ""); f.innerHTML = cardHTML(c, -1);
    f.style.left = (rect0.left - a.left) + "px"; f.style.top = (rect0.top - a.top) + "px"; if (fxOn()) f.style.transform = "perspective(900px) translate3d(0px,0px,0px) rotateY(0deg) rotateX(0deg) scale(1)"; app.appendChild(f);
    const tg = (D.CARDS[c.k].t === "g" || (!eff(c).dmg && !eff(c).weak && !eff(c).vuln)) ? document.querySelector(".me .ava") : document.getElementById("foe");
    const tr = tg ? tg.getBoundingClientRect() : rect0;
    requestAnimationFrame(() => requestAnimationFrame(() => { const dx = tr.left + tr.width / 2 - rect0.left - rect0.width / 2, dy = tr.top + tr.height / 2 - rect0.top - rect0.height / 2;
      f.style.transform = fxOn() ? `perspective(900px) translate3d(${dx}px,${dy}px,120px) rotateY(${dx < 0 ? -200 : 200}deg) rotateX(18deg) scale(.42)` : `translate(${dx}px,${dy}px) scale(.45) rotate(8deg)`; f.style.opacity = "0"; }));
    setTimeout(() => f.remove(), 560); AU.play("whoosh");
    updB(); await sleep(300);
  }
  const E = eff(c);
  (E.exhaust || E.power ? B.exh : B.disc).push(c);
  if (E.exhaust && B.p.recycle) B.p.blk += B.p.recycle;
  await resolve(c, res);
  if (!B) return;
  if (B.e.hp <= 0) return win();
  B.busy = false; updB();
  if (B.tut) { const w = TUT[B.step] && TUT[B.step].wait; if (w === "play-" + C.t) B.step++; coach(); }
}
async function resolve(c, res) {
  const C = D.CARDS[c.k], E = eff(c), t = C.t, foe = document.getElementById("foe"), me = document.querySelector(".me .ava");
  let m;
  if (res.free || res.reuse) {
    m = res.ok ? 1 + (res.fast ? (dmod("fast") ? .5 : .25) : 0) + (B.combo >= 6 ? .4 : B.combo >= 3 ? .2 : 0) : has("sticky") ? .7 : .4;
  } else if (res.ok) {
    B.combo++; B.best = Math.max(B.best, B.combo); m = 1 + (res.fast ? (dmod("fast") ? .5 : .25) : 0) + (B.combo >= 6 ? .4 : B.combo >= 3 ? .2 : 0);
    if (!B.firstOk) { B.firstOk = true; if (has("minutes")) { B.p.blk += 3; fxAt(me, "+3 格擋", "#7cc8ff"); } }
    if (B.combo >= 3 && has("highlighter") && !B.hlUsed) { B.hlUsed = true; B.en += 1; toast("螢光筆：能量 +1"); }
  } else {
    if (B.p.guard && !B.guardUsed && B.combo) { B.guardUsed = true; toast("心流狀態：連擊沒有中斷"); }
    else if (has("flashcard") && !B.flashUsed && B.combo) { B.flashUsed = true; toast("雙語字卡：連擊沒有中斷"); }
    else B.combo = 0;
    m = has("sticky") ? .7 : .4;
  }
  if (t === "l" && has("phones")) m += .25;
  const sc = x => Math.max(1, Math.round(x * m)), st = x => res.ok ? x : Math.floor(x * m);
  B.crit = res.ok && !res.reuse && !res.free && (res.fast || B.combo >= 3); B.htype = t;
  if (res.ok && !res.free && !res.reuse) { AU.play("combo", B.combo); const ce = document.getElementById("combo"); if (ce) { ce.classList.remove("pop"); void ce.offsetWidth; ce.classList.add("pop"); }
    if ([3, 6, 10, 15, 20].includes(B.combo)) banner(`連擊 ${B.combo}！`); }
  updB();
  if (E.blk || E.comboBlk) { const b = sc((E.blk || 0) + (E.comboBlk || 0) * B.combo) + (t === "g" && has("redpen") ? 2 : 0); B.p.blk += b; fxAt(me, `+${b} 格擋`, "#7cc8ff"); AU.play("block"); ringFx(me); }
  if (E.dblBlk && B.p.blk) { const add = res.ok ? B.p.blk : Math.floor(B.p.blk * .4); B.p.blk += add; fxAt(me, `格擋 +${add}`, "#7cc8ff"); AU.play("block"); }
  ["guard", "recycle", "mblk", "xdraw", "vboost", "lboost"].forEach(k => { if (E[k]) { const v = st(E[k]); if (v) { B.p[k] = (B.p[k] || 0) + v; fxAt(me, "能力發動", "#c9a8ff"); AU.play("buff"); } } });
  if (E.nextEn && res.ok) B.nextEn += E.nextEn;
  if (E.heal) { const hv = sc(E.heal), r = run(); r.hp = Math.min(r.max, r.hp + hv); fxAt(me, `+${hv}`, "#2fd18b"); AU.play("heal"); }
  if (E.focus) { const v = st(E.focus); if (v) { B.p.focus += v; fxAt(me, `專注 +${v}`, "#c9a8ff"); AU.play("buff"); } }
  if (E.thorns) { const v = st(E.thorns); if (v) B.p.thorns += v; }
  if (E.en && res.ok) { B.en += E.en; fxAt(document.getElementById("en"), `+${E.en}`, "#fff"); }
  if (E.vuln) { const v = st(E.vuln); if (v) { B.e.vuln += v; fxAt(foe, `易傷 ${v}`, "#ff9a3c"); } }
  if (E.weak) { const v = st(E.weak); if (v) { B.e.weak += v; fxAt(foe, `虛弱 ${v}`, "#8fd14f"); } }
  if (E.exAll) {
    const n = B.hand.length; B.exh.push(...B.hand); B.hand = []; if (B.p.recycle) B.p.blk += B.p.recycle * n;
    if (n) { await sleep(120); hitFoe(sc(E.exAll) * n + B.p.focus); }
  }
  if (E.blkDmg && B.p.blk) hitFoe(B.p.blk);
  if (E.dmg) {
    let per = sc(E.dmg + (E.comboDmg || 0) * B.combo + (E.lcount || 0) * B.lplayed) + (t === "v" && has("dict") ? 2 : 0) + B.p.focus + (t === "v" ? B.p.vboost || 0 : 0) + (t === "l" ? B.p.lboost || 0 : 0);
    if (E.comboX && res.ok && B.combo >= 3) per *= E.comboX;
    for (let h = 0; h < (E.hits || 1); h++) { if (h) await sleep(220); hitFoe(per); if (B.e.hp <= 0) break; }
  }
  if (E.draw) { let n = res.ok ? E.draw : Math.max(0, E.draw - 1); if (t === "r" && has("lamp")) n++; draw(n); }
  if (E.comboDraw && B.combo >= 3) draw(E.comboDraw);
  if (t === "l") B.lplayed++;
  if (res.ok && has("notebook") && B.combo > 0 && B.combo % 4 === 0) { draw(1); toast("單字筆記本：多抽 1 張"); }
  updB();
  await sleep(250);
}
function ringFx(el) { if (!el) return; const r = document.createElement("i"); r.className = "ring"; el.appendChild(r); setTimeout(() => r.remove(), 600); }
function shakeAt(el, cls) { if (!el) return; ["shake1", "shake", "shake2"].forEach(c => el.classList.remove(c)); void el.offsetWidth; el.classList.add(cls); }
function buzz(ms) { try { if (S.set.vib !== false && navigator.vibrate) navigator.vibrate(ms); } catch (e) {} }
function slashFx(el, type) {
  if (!el) return; const a = app.getBoundingClientRect(), r = el.getBoundingClientRect();
  const s = document.createElement("div"); s.className = "slash " + (type || "v");
  s.style.left = (r.left - a.left + r.width / 2) + "px"; s.style.top = (r.top - a.top + r.height * .45) + "px"; s.style.setProperty("--rot", (rand(70) - 35 - 20) + "deg");
  app.appendChild(s); setTimeout(() => s.remove(), 420);
}
function hitstop(ms) { const st = document.querySelector(".stage"); if (!st) return; st.classList.add("hs"); setTimeout(() => st.classList.remove("hs"), ms); }
function hitFoe(per) {
  let d = per; if (B.p.weak) d = Math.floor(d * .75); if (B.e.vuln) d = Math.floor(d * 1.5);
  const ab = Math.min(B.e.blk, d), hadBlk = B.e.blk > 0; B.e.blk -= ab; d -= ab;
  B.e.hp = Math.max(0, B.e.hp - d);
  const foe = document.getElementById("foe"), crit = !!B.crit && d > 0, st = document.querySelector(".stage");
  if (foe && d) { foe.classList.remove("hit", "hitbig"); void foe.offsetWidth; foe.classList.add(d >= 15 || crit ? "hitbig" : "hit"); }
  slashFx(foe, B.htype || "v");
  fxAt(foe, d ? (crit ? `爆擊 -${d}` : `-${d}`) : "擋下", d ? (crit ? "#ffd84a" : "#fff4e0") : "#8fb4d6", {size:d >= 25 ? 3 : d >= 12 ? 2 : 1, crit});
  if (hadBlk && !B.e.blk) AU.play("shatter");
  AU.play(d ? (crit || d >= 15 ? "crit" : "hit") : "block"); if (d) sparks(foe, Math.min(26, 6 + d / 2), crit ? "#ffe27a" : "#ffd9a0");
  if (d) hitstop(d >= 25 ? 150 : d >= 12 ? 100 : 60);
  if (d >= 25) { shakeAt(st, "shake2"); buzz(45); } else if (d >= 12) { shakeAt(st, "shake"); buzz(28); } else if (d >= 5) { shakeAt(st, "shake1"); buzz(12); }
  updB();
}
async function enemyTurn() {
  if (!B || B.busy) return;
  if (B.tut) { const w = TUT[B.step] && TUT[B.step].wait; if (w && w !== "end") return toast("先照提示操作，或按提示框裡的「跳過教學」"); if (w === "end") B.step++; coachHide(); }
  B.busy = true;
  B.disc.push(...B.hand); B.hand = []; updB();
  banner("敵方回合"); await sleep(650);
  const mv = B.intent, foe = document.getElementById("foe"), me = document.querySelector(".me .ava"), r = run();
  B.e.blk = 0;
  if (foe && mv.a) { foe.classList.add("atk"); AU.play("whoosh"); } await sleep(mv.a ? 220 : 120); if (foe) foe.classList.remove("atk");
  if (mv.b) { B.e.blk += mv.b; fxAt(foe, `+${mv.b} 格擋`, "#7cc8ff"); AU.play("block"); }
  if (mv.s) { B.e.str += mv.s; fxAt(foe, `力量 +${mv.s}`, "#ff8a3c"); AU.play("buff"); }
  if (mv.h) { B.e.hp = Math.min(B.e.max, B.e.hp + mv.h); fxAt(foe, `+${mv.h}`, "#2fd18b"); }
  if (mv.w) { B.p.weak += mv.w; fxAt(me, `虛弱 ${mv.w}`, "#8fd14f"); }
  if (mv.v) { B.p.vuln += mv.v; fxAt(me, `易傷 ${mv.v}`, "#ff9a3c"); }
  if (mv.a) {
    for (let h = 0; h < mv.x; h++) {
      if (h) await sleep(260);
      let d = intentDmg(mv.a); const ab = Math.min(B.p.blk, d); B.p.blk -= ab; d -= ab;
      r.hp = Math.max(0, r.hp - d);
      fxAt(me, d ? `-${d}` : "擋下", d ? "#ff4b5c" : "#7cc8ff", {size:d >= 15 ? 2 : 1}); AU.play(d ? "hurt" : "block"); if (!d) ringFx(me);
      if (d) { const fl = document.createElement("div"); fl.className = "flash"; app.appendChild(fl); setTimeout(() => fl.remove(), 400);
        if (me) { me.classList.remove("hurt"); void me.offsetWidth; me.classList.add("hurt"); }
        shakeAt(document.querySelector("#battle") || app, d >= 15 ? "shake" : "shake1"); buzz(d >= 15 ? 60 : 25); }
      if (B.p.thorns) { B.e.hp = Math.max(0, B.e.hp - B.p.thorns); fxAt(foe, `-${B.p.thorns}`, "#2fd18b"); }
      updB();
      if (r.hp <= 0 || B.e.hp <= 0) break;
    }
  }
  updB();
  if (r.hp <= 0) return lose();
  if (B.e.hp <= 0) return win();
  ["weak", "vuln"].forEach(k => { if (B.e[k]) B.e[k]--; if (B.p[k]) B.p[k]--; });
  await sleep(300);
  pickIntent(); AU.play("turn"); banner("你的回合"); startTurn();
  if (B.tut) setTimeout(coach, 700);
}
async function win() {
  B.busy = true; const r = run(), foe = document.getElementById("foe");
  if (foe) { foe.classList.remove("hit", "hitbig"); foe.classList.add("dead"); AU.play("kill"); hitstop(220); shakeAt(document.querySelector(".stage"), "shake2"); buzz([40, 30, 60]);
    shards(foe, D.ENEMIES[B.key] ? AURA[D.ENEMIES[B.key].art] : null); setTimeout(() => { sparks(foe, 30, "#fff"); banner(D.ENEMIES[B.key] && D.ENEMIES[B.key].boss ? "頭目擊破！" : "擊破！"); }, 260); }
  await sleep(500); AU.play("win");
  await sleep(700);
  r.kills++; S.stats.kills++; r.bestC = Math.max(r.bestC || 0, B.best);
  achCheck({perfect:B.asked >= 5 && !B.missed, boss:B.kind === "boss" && !B.tut ? actOf() : 0});
  const sum = {asked:B.asked, right:B.right, best:B.best, missed:B.missed, ids:B.missIds.slice(0, 6)};
  if (B.tut) return endTutorial(true);
  if (B.kind === "boss") {
    if (actOf() >= ACTN || r.daily || r.short) { r.bestC = Math.max(r.bestC || 0, B.best); B = null; return r.daily ? dailyEnd(true) : runWin(sum); }
    const coinsB = dcoin(60 + rand(20)); r.coins += coinsB;
    r.pending = {type:"reward", coins:coinsB, cards:rollCards(3 + (has("planner") ? 1 : 0) + (dmod("more") ? 1 : 0), true, true), relic:rollRelic(), pot:null, sum, elite:true, actClear:actOf()};
    if (r.pending.relic) gainRelic(r.pending.relic);
    B = null; finishNode(); save(); return showReward(r.pending);
  }
  const coins = dcoin((B.kind === "elite" ? 30 + rand(12) : 12 + rand(9)) + (has("pen") ? 15 : 0));
  r.coins += coins;
  const pot = r.pots.length < 2 && Math.random() < (B.kind === "elite" ? .6 : .35) ? pick(Object.keys(D.POTIONS)) : null;
  if (pot) r.pots.push(pot);
  r.pending = {type:"reward", coins, cards:rollCards(3 + (has("planner") ? 1 : 0) + (dmod("more") ? 1 : 0), B.kind === "elite"), relic:B.kind === "elite" ? rollRelic() : null, pot, sum, elite:B.kind === "elite"};
  if (r.pending.relic) gainRelic(r.pending.relic);
  B = null; finishNode(); save();
  showReward(r.pending);
}
function nextAct() {
  const r = run(); r.act = actOf() + 1; r.floor = 0; r.path = []; r.cur = null; r.map = genMap();
  const heal = Math.round((r.max - r.hp) * .6); r.hp += heal;
  if (has("piggy")) r.coins += 60;
  save();
  const s = screen("actin", `<div class="center scroll"><span class="tag">第${["一", "二", "三"][r.act - 1]}章</span><p class="h1" style="font-size:46px">${esc(D.ACTS[r.act - 1].n)}</p>
   <p class="sub" style="color:#d9ccb2;max-width:440px">你在樓梯間喘口氣，回復了 ${heal} 生命${has("piggy") ? "，存錢筒裡多了 60 金幣" : ""}。這一章的敵人更強，題目也會再難一點。</p>
   <button class="btn pri" data-go>${BI.sword}繼續往上爬</button></div>`);
  s.querySelector("[data-go]").onclick = () => { AU.play("click"); showMap(); };
}
function sumLine(s) { return s.asked ? `這場答了 ${s.asked} 題，答對 ${s.right} 題，最高連擊 ${s.best}。${s.missed ? `答錯的 ${s.missed} 題已收進錯題本。` : "全部答對，太強了。"}` : ""; }
function showReward(p) {
  const r = run();
  const s = screen("reward", `${topBar()}<div class="center scroll">${p.actClear ? `<span class="tag">第${["一", "二", "三"][p.actClear - 1]}章完成</span>` : ""}<p class="h2">${p.actClear ? "擊敗頭目！" : p.elite ? "擊敗菁英！" : "戰鬥勝利！"}</p>
    <p class="sub" style="color:#d9ccb2;max-width:460px">${esc(sumLine(p.sum))}</p>
    ${p.sum.ids && p.sum.ids.length ? `<div class="learn"><b>這場答錯的，記一下：</b>${p.sum.ids.map(id => qById(id)).filter(Boolean).map(q => `<div>${esc(shortQ(q))}</div>`).join("")}</div>` : ""}
    <p style="font:600 18px var(--disp)">${ICONS.coin.replace('width="16" height="16"', 'width="20" height="20" style="display:inline;vertical-align:-4px"')} 獲得 ${p.coins} 金幣</p>
    ${p.pot ? `<div class="relicbig"><span class="relic">${ART.potionIcon(D.POTIONS[p.pot].c)}</span><div><b>得到藥劑：${esc(D.POTIONS[p.pot].n)}</b><small>${esc(D.POTIONS[p.pot].d)}</small></div></div>` : ""}
    ${p.relic ? `<div class="relicbig">${relicHTML(p.relic)}<div><b>得到道具：${esc(D.RELICS[p.relic].n)}</b><small>${esc(D.RELICS[p.relic].d)}</small></div></div>` : ""}
    <p style="margin:6px 0 0;font:600 17px var(--disp)">選一張卡加入牌組</p>
    <div class="rw">${p.cards.map((k, i) => cardHTML({k, up:0}, i)).join("")}</div>
    <button class="btn ghost" data-skip>跳過，不拿卡</button></div>`);
  bindTop(s);
  const done = () => { const ac = p.actClear; r.pending = null; if (ac) return nextAct(); save(); showMap(); };
  s.querySelectorAll(".rw .card").forEach(b => b.onclick = () => { AU.play("coin"); r.deck.push({k:p.cards[+b.dataset.i], up:0}); toast(`加入「${D.CARDS[p.cards[+b.dataset.i]].n}」`); done(); });
  s.querySelector("[data-skip]").onclick = () => { AU.play("click"); done(); };
}
function learnBox(r) {
  const ids = (r.miss || []).slice(-10), fixed = r.fixed || 0;
  return `<div class="learn" style="max-width:520px;text-align:left"><b>這趟的學習成果</b>
    <div>答題 ${r.asked} 題，答對 ${r.right} 題${fixed ? `，把 ${fixed} 題舊錯題練熟了` : ""}。</div>
    ${ids.length ? `<div style="margin-top:6px">這趟答錯、之後會優先複習的題目：</div>${ids.map(qById).filter(Boolean).map(q => `<div>・${esc(shortQ(q))}</div>`).join("")}` : `<div>這趟沒有答錯的題目。</div>`}</div>`;
}
function lose() {
  AU.play("lose");
  if (B && B.tut) return endTutorial(false);
  if (run() && run().daily) { run().bestC = Math.max(run().bestC || 0, B ? B.best : 0); B = null; return setTimeout(() => dailyEnd(false), 700); }
  const r = run(), f = floorTxt(r), acc = r.asked ? Math.round(r.right / r.asked * 100) : 0;
  S.stats.runs++; S.stats.best = Math.max(S.stats.best, gFloor()); S.run = r.short ? S.runBak || null : null; if (r.short) delete S.runBak; save(); B = null;
  setTimeout(() => {
    const s = screen("over", `<div class="center scroll"><p class="h1" style="font-size:40px">你在${f}倒下了</p>
     <p style="max-width:440px;color:#d9ccb2">答對率 ${acc}%，打倒 ${r.kills} 個敵人。錯題本和紀錄都會保留，複習一下再出發會更強。</p>${learnBox(r)}
     <div class="choice"><button class="btn pri" data-again>再挑戰一次</button><button class="btn" data-rec>看錯題本</button><button class="btn ghost" data-home>回標題畫面</button></div>${fbAsk()}</div>`);
    bindFbAsk(s);
    s.querySelector("[data-again]").onclick = () => { AU.play("click"); r.short ? newQuick() : newRun(); };
    s.querySelector("[data-rec]").onclick = () => { AU.play("click"); showRecords(); };
    s.querySelector("[data-home]").onclick = () => { AU.play("click"); showTitle(); };
  }, 700);
}
function fbAsk() {
  return `<div class="fbask"><span>這局玩得如何？</span>${[1,2,3,4,5].map(n => `<button data-fbs="${n}" aria-label="${n} 顆星">★</button>`).join("")}<button class="link" data-fb>寫意見</button></div>`;
}
function bindFbAsk(s) {
  s.querySelectorAll("[data-fbs]").forEach(b => b.onclick = () => { AU.play("click"); feedback({star:+b.dataset.fbs}); });
  const f = s.querySelector(".fbask [data-fb]"); if (f) f.onclick = () => { AU.play("click"); feedback(); };
}
function runWin(sum) {
  const r = run(), acc = r.asked ? Math.round(r.right / r.asked * 100) : 0;
  const ti = r.target != null ? r.target : tIdx(), an = r.asc || 0; S.asc = S.asc || {};
  const sh = !!r.short, unlocked = !sh && an < ASC.length - 1 && (S.asc[ti] || 0) <= an; if (unlocked) S.asc[ti] = an + 1;
  S.stats.runs++; if (!sh) { S.stats.wins++; S.stats.best = ACTN * 10; } S.quickWins = (S.quickWins || 0) + (sh ? 1 : 0);
  S.run = sh ? S.runBak || null : null; if (sh) delete S.runBak; save(); achCheck(sh ? {boss:1} : {won:{t:ti, a:an}});
  const s = screen("won", sh ? `<div class="center scroll"><span class="tag">快速一局</span><p class="h1">頭目被打倒了！</p>
    <p style="max-width:460px;color:#d9ccb2">你完成了一場快速一局（${esc(TARGETS[ti].n)}目標），答對 ${r.right} 題，答對率 ${acc}%。想挑戰完整的三章高塔，就按「開始冒險」。</p>${learnBox(r)}
    <div class="choice"><button class="btn pri" data-again>再來一局快速的</button><button class="btn" data-rec>看學習紀錄</button><button class="btn ghost" data-home>回標題畫面</button></div>${fbAsk()}</div>` : `<div class="center scroll"><span class="tag">第三章・頂樓</span><p class="h1">截止日君王被打倒了！</p>
    <p style="max-width:460px;color:#d9ccb2">你爬完了整座語擊高塔（${esc(TARGETS[ti].n)}目標${an ? `・挑戰 ${an}` : ""}），答對率 ${acc}%。${unlocked ? `<br><b>解鎖挑戰 ${an + 1}：${esc(ASC[an + 1])}</b>` : ""}</p>${learnBox(r)}
    <div class="choice"><button class="btn pri" data-again>再爬一次（題目會換）</button><button class="btn" data-rec>看學習紀錄</button><button class="btn ghost" data-home>回標題畫面</button></div>${fbAsk()}</div>`);
  bindFbAsk(s);
  s.querySelector("[data-again]").onclick = () => { AU.play("click"); sh ? newQuick() : newRun(); };
  s.querySelector("[data-rec]").onclick = () => { AU.play("click"); showRecords(); };
  s.querySelector("[data-home]").onclick = () => { AU.play("click"); showTitle(); };
}

/* ---------- 藥劑 ---------- */
function refreshTop() {
  const t = document.querySelector(".screen .top"); if (!t || !run()) return;
  const w = document.createElement("div"); w.innerHTML = topBar(); const nt = w.firstElementChild; t.replaceWith(nt); bindTop(nt);
}
function potionMenu(i) {
  const r = run(), k = r.pots[i]; if (!k) return; const P = D.POTIONS[k];
  const can = (B && !B.busy) || k === "tea";
  modal(`<div style="display:flex;gap:14px;align-items:center"><span class="relic" style="width:56px;height:56px;flex:none">${ART.potionIcon(P.c)}</span><div><p class="h2" style="font-size:24px">${esc(P.n)}</p><p style="margin:4px 0">${esc(P.d)}</p></div></div>
   <p class="note">藥劑不用答題，直接生效。${can ? "" : "這瓶只能在戰鬥中、輪到你的時候使用。"}</p>
   <div style="display:flex;gap:10px;justify-content:flex-end;flex-wrap:wrap"><button class="btn sm" data-drop>丟掉</button><button class="btn sm" data-close>取消</button><button class="btn pri sm" data-use ${can ? "" : "disabled"}>使用</button></div>`, (ov, close) => {
    ov.querySelector("[data-drop]").onclick = () => { AU.play("click"); r.pots.splice(i, 1); save(); close(); refreshTop(); };
    ov.querySelector("[data-use]").onclick = () => { close(); usePotion(i); };
  });
}
function usePotion(i) {
  const r = run(), k = r.pots[i]; if (!k) return; r.pots.splice(i, 1); AU.play("buff");
  const me = document.querySelector(".me .ava");
  switch (k) {
    case "tea": r.hp = Math.min(r.max, r.hp + 12); AU.play("heal"); toast("回復 12 生命"); break;
    case "energy": B.en += 2; fxAt(document.getElementById("en"), "+2", "#ffd9a0"); break;
    case "mint": draw(3); break;
    case "ink": B.e.vuln += 2; B.e.weak += 2; fxAt(document.getElementById("foe"), "易傷 2・虛弱 2", "#f5c9a3"); break;
    case "iron": B.p.blk += 12; fxAt(me, "+12 格擋", "#8fb4d6"); AU.play("block"); break;
    case "spirit": hitFoe(18); break;
  }
  save(); refreshTop();
  if (B) { updB(); if (B.e.hp <= 0) win(); }
}

/* ---------- 非戰鬥節點 ---------- */
function showBless(p) {
  const r = run();
  const s = screen("bless", `${topBar()}<div class="center scroll"><span class="tag">報到第一天</span><p class="h2">選一份新人入職禮</p>
   <p class="sub" style="color:#d9ccb2">每次冒險開始都能挑一個道具，會一直跟著你。</p>
   <div class="choice">${p.opts.map(k => `<button class="relicbig" data-k="${k}">${relicHTML(k).replace("<button", "<span").replace("</button>", "</span>")}<div><b>${esc(D.RELICS[k].n)}</b><small>${esc(D.RELICS[k].d)}</small></div></button>`).join("")}</div></div>`);
  bindTop(s);
  s.querySelectorAll(".relicbig").forEach(b => b.onclick = () => { AU.play("coin"); gainRelic(b.dataset.k); r.pending = null; save(); showMap(); });
}
function showRest() {
  const r = run(), healV = Math.round(r.max * ((has("pillow") ? .45 : .3) - (ascN() >= 4 ? .1 : 0)) * (dmod("fragile") ? 2 : 1)), canUp = r.deck.some(c => !c.up), nm = Object.keys(S.mist).length;
  const s = screen("rest", `${topBar()}<div class="center scroll"><span class="vignette">${ART.ICON.rest}</span><p class="h2">員工休息室</p>
   <p class="sub" style="color:#d9ccb2">咖啡機在冒煙。選一件事做：</p>
   <div class="choice">
    <button class="btn" data-a="heal">小睡一下<small>回復 ${healV} 生命</small></button>
    <button class="btn" data-a="up" ${canUp ? "" : "disabled"}>進修課程<small>升級一張卡，數值變強</small></button>
    <button class="btn" data-a="rev">複習錯題<small>${nm ? `從錯題本出 3 題，每答對 1 題回復 6 生命` : "錯題本目前是空的，改出 3 題新題目"}</small></button>
   </div></div>`);
  bindTop(s);
  const leave = () => { finishNode(); showMap(); };
  s.querySelector('[data-a="heal"]').onclick = () => { AU.play("heal"); if (has("chair")) { r.max += 4; r.hp += 4; } r.hp = Math.min(r.max, r.hp + healV); toast(`回復 ${healV} 生命${has("chair") ? "，最大生命 +4" : ""}`); leave(); };
  s.querySelector('[data-a="up"]').onclick = () => { AU.play("click"); showDeck(r.deck, "選一張卡升級", i => { r.deck[i].up = 1; AU.play("buff"); toast(`「${D.CARDS[r.deck[i].k].n}」升級了`); leave(); }, c => !c.up); };
  s.querySelector('[data-a="rev"]').onclick = async () => {
    AU.play("click");
    const ids = shuffle(Object.keys(S.mist)).slice(0, 3), qs = ids.map(qById).filter(Boolean);
    while (qs.length < 3) qs.push(pickQ(pick(["v", "g", "l", "r"])));
    let got = 0;
    for (const q of qs) { const res = await ask(q, {title:"複習錯題", okLabel:"下一題", auto:false}); if (res.ok) got++; }
    r.hp = Math.min(r.max, r.hp + got * 6); if (got) AU.play("heal");
    toast(`答對 ${got} 題，回復 ${got * 6} 生命`); leave();
  };
}
function showShop() {
  const r = run();
  const cards = rollCards(4, true).map(k => ({k, p:(D.CARDS[k].r === 2 ? 75 : 48) + rand(12)}));
  const sale = rand(4); cards[sale].p = Math.round(cards[sale].p / 2); cards[sale].sale = 1;
  const relic = rollRelic(), rp = 140 + rand(25); let removeP = 70, bought = {};
  const pots = shuffle(Object.keys(D.POTIONS)).slice(0, 2).map(k => ({k, p:38 + rand(12)}));
  const render = () => {
    const s = screen("shop", `${topBar()}<div class="scroll"><div class="center" style="justify-content:flex-start;padding-top:6px"><span class="vignette">${ART.ICON.shop}</span><p class="h2">轉角便利商店</p>
     <p class="sub" style="color:#d9ccb2">店員說：Would you like a receipt?</p>
     <div class="rw">${cards.map((c, i) => `<div class="shopi">${cardHTML({k:c.k, up:0}, i, bought[i] ? "no" : "")}<span class="price">${bought[i] ? "已售出" : `${c.p} 金幣${c.sale ? "・半價" : ""}`}</span></div>`).join("")}</div>
     ${relic && !bought.relic ? `<button class="relicbig" data-relic-buy>${relicHTML(relic).replace("<button", "<span").replace("</button>", "</span>")}<div><b>${esc(D.RELICS[relic].n)}・${rp} 金幣</b><small>${esc(D.RELICS[relic].d)}</small></div></button>` : ""}
     <div class="rw">${pots.map((x, i) => `<button class="relicbig" style="width:auto" data-potbuy="${i}" ${bought["p" + i] ? "disabled" : ""}><span class="relic">${ART.potionIcon(D.POTIONS[x.k].c)}</span><div><b>${esc(D.POTIONS[x.k].n)}・${bought["p" + i] ? "已售出" : x.p + " 金幣"}</b><small>${esc(D.POTIONS[x.k].d)}</small></div></button>`).join("")}</div>
     <div class="choice"><button class="btn" data-rm ${bought.rm || r.deck.length <= 5 ? "disabled" : ""}>碎紙機服務<small>移除牌組裡一張卡・${removeP} 金幣</small></button>
     <button class="btn pri" data-leave>離開商店</button></div></div></div>`);
    bindTop(s);
    s.querySelectorAll(".shopi .card").forEach(b => b.onclick = () => {
      const i = +b.dataset.i, c = cards[i]; if (bought[i]) return;
      if (r.coins < c.p) { AU.play("bad"); return toast("金幣不夠"); }
      r.coins -= c.p; bought[i] = 1; r.deck.push({k:c.k, up:0}); AU.play("coin"); save(); render();
    });
    s.querySelectorAll("[data-potbuy]").forEach(b => b.onclick = () => {
      const i = +b.dataset.potbuy, x = pots[i]; if (bought["p" + i]) return;
      if (r.pots.length >= 2) { AU.play("bad"); return toast("藥劑欄滿了（最多 2 瓶）"); }
      if (r.coins < x.p) { AU.play("bad"); return toast("金幣不夠"); }
      r.coins -= x.p; bought["p" + i] = 1; r.pots.push(x.k); AU.play("coin"); save(); render();
    });
    const rb = s.querySelector("[data-relic-buy]"); if (rb) rb.onclick = () => { if (r.coins < rp) { AU.play("bad"); return toast("金幣不夠"); } r.coins -= rp; bought.relic = 1; gainRelic(relic); AU.play("coin"); save(); render(); };
    s.querySelector("[data-rm]").onclick = () => {
      if (r.coins < removeP) { AU.play("bad"); return toast("金幣不夠"); }
      showDeck(r.deck, "選一張卡送進碎紙機", i => { r.coins -= removeP; const k = r.deck[i].k; r.deck.splice(i, 1); bought.rm = 1; AU.play("hit"); toast(`移除了「${D.CARDS[k].n}」`); save(); render(); });
    };
    s.querySelector("[data-leave]").onclick = () => { AU.play("click"); finishNode(); showMap(); };
  };
  render();
}
function showChest() {
  AU.play("chest");
  const r = run(), k = rollRelic();
  const s = screen("chest", `${topBar()}<div class="center"><span class="vignette">${ART.ICON.chest}</span><p class="h2">失物招領箱</p>
   ${k ? `<div class="relicbig">${relicHTML(k).replace("<button", "<span").replace("</button>", "</span>")}<div><b>${esc(D.RELICS[k].n)}</b><small>${esc(D.RELICS[k].d)}</small></div></div>` : `<p>箱子裡有 60 金幣。</p>`}
   <button class="btn pri" data-ok>收下</button></div>`);
  bindTop(s);
  s.querySelector("[data-ok]").onclick = () => { AU.play("coin"); if (k) gainRelic(k); else r.coins += 60; finishNode(); showMap(); };
}
const EVENTS = [
  {t:"電梯快問快答", d:"電梯裡，業務部的經理突然轉頭問你問題。電梯到站前答對越多越好。", run:async r => {
    let got = 0; for (const t of ["v", "g", "v"]) { const res = await ask(pickQ(t), {title:"電梯快問快答", okLabel:"下一題", auto:false}); if (res.ok) got++; }
    r.coins += got * 15; let msg = `答對 ${got} 題，經理塞給你 ${got * 15} 金幣。`;
    if (got === 3) { r.hp = Math.min(r.max, r.hp + 8); msg += "全對！心情很好，回復 8 生命。"; } return msg; }},
  {t:"茶水間八卦", d:"茶水間有兩位同事在聊天，好像在講跟升遷有關的事。仔細聽！", run:async r => {
    const res = await ask(pickQ("l", Math.random() < .6 ? "p3" : "p2"), {title:"茶水間八卦", okLabel:"太好了", auto:false});
    if (res.ok) { const ups = r.deck.map((c, i) => i).filter(i => !r.deck[i].up); if (ups.length) { const i = pick(ups); r.deck[i].up = 1; return `你聽懂了重點，學到一招：「${D.CARDS[r.deck[i].k].n}」升級了。`; } r.coins += 40; return "你聽懂了重點，得到 40 金幣。"; }
    return "你沒聽清楚，只好假裝在泡咖啡。"; }},
  {t:"主管的突擊考", d:"主管把一份文件丟到你桌上：「五分鐘後告訴我重點。」", run:async r => {
    const res = await ask(pickQ("r"), {title:"主管的突擊考", okLabel:"交差", auto:false});
    if (res.ok) { r.coins += 45; return "主管點點頭，發給你 45 金幣的獎金。"; }
    r.hp = Math.max(1, r.hp - 5); return "主管皺眉，你壓力很大，失去 5 生命。"; }},
  {t:"遺失的公事包", d:"走廊上有一個沒人顧的公事包。", choices:[
    {l:"交給櫃台", s:"回復 10 生命，並得到一張隨機卡", f:r => { r.hp = Math.min(r.max, r.hp + 10); const k = rollCards(1)[0]; r.deck.push({k, up:0}); return `櫃台小姐很感謝你，回復 10 生命，還送你一張「${D.CARDS[k].n}」。`; }},
    {l:"打開看看", s:"得到 55 金幣，但會失去 6 生命", f:r => { r.coins += 55; r.hp = Math.max(1, r.hp - 6); return "裡面有 55 金幣……但警衛追著你跑了三層樓，失去 6 生命。"; }}]},
  {t:"影印機卡紙", d:"影印機發出慘叫，面板上跳出一長串英文錯誤訊息。", choices:[
    {l:"讀懂訊息、動手修", s:"答一題文法：答對可以移除一張卡，答錯失去 6 生命", f:async r => {
      const res = await ask(pickQ("g"), {title:"影印機卡紙", okLabel:"繼續", auto:false});
      if (!res.ok) { r.hp = Math.max(1, r.hp - 6); return "你按錯了鍵，卡紙越塞越深，手還被夾到，失去 6 生命。"; }
      const i = await pickCard("修好了！選一張卡丟進碎紙機"); if (i < 0) return "修好了，但你決定什麼都不丟。";
      const k = r.deck[i].k; r.deck.splice(i, 1); return `修好了！你順手把「${D.CARDS[k].n}」丟掉，牌組更精簡。`; }},
    {l:"假裝沒看到", s:"什麼都不會發生", f:() => "你快步走開，背後的影印機還在哀號。"}]},
  {t:"新人求救", d:"隔壁的新同事抓著一封英文信，問你其中一個字是什麼意思。", run:async r => {
    const res = await ask(pickQ("v"), {title:"新人求救", okLabel:"好的", auto:false});
    if (res.ok) { r.max += 4; r.hp += 4; r.coins += 20; return "你解釋得很清楚，新同事請你喝飲料。最大生命 +4，得到 20 金幣。"; }
    return "你們一起查了字典，才發現兩個人都猜錯了。至少學到了一個字。"; }},
  {t:"神秘的抽屜", d:"一張沒人用的辦公桌，抽屜微微開著，裡面好像有東西在發光。", choices:[
    {l:"拉開抽屜", s:"一半機會得到藥劑，一半機會失去 5 生命", f:r => {
      if (Math.random() < .5 && r.pots.length < 2) { const p = pick(Object.keys(D.POTIONS)); r.pots.push(p); return `抽屜裡有一瓶「${D.POTIONS[p].n}」，收下了。`; }
      r.hp = Math.max(1, r.hp - 5); return "是一台壞掉的釘書機，啪地一聲咬住你的手指，失去 5 生命。"; }},
    {l:"關上抽屜", s:"什麼都不會發生", f:() => "好奇心會害死貓，你決定當一隻活著的貓。"}]},
  {t:"國外客戶來電", d:"總機轉來一通國外客戶的電話，大家都看著你。", run:async r => {
    const res = await ask(pickQ("l", Math.random() < .5 ? "p3" : "p2"), {title:"國外客戶來電", okLabel:"掛上電話", auto:false});
    if (res.ok) { const k = rollRelic(); if (k && Math.random() < .5) { gainRelic(k); return `客戶非常滿意，寄來一份謝禮：「${D.RELICS[k].n}」。`; } r.coins += 60; return "客戶非常滿意，主管當場發給你 60 金幣。"; }
    r.coins = Math.max(0, r.coins - 10); return "你聽錯了客戶的要求，只好自掏腰包叫快遞補送，花了 10 金幣。"; }},
  {t:"尾牙抽獎", d:"大廳正在辦尾牙抽獎，一張摸彩券 35 金幣。", choices:[
    {l:"買一張", s:"花 35 金幣：可能抽到道具、稀有卡或安慰獎", ok:r => r.coins >= 35, f:r => {
      r.coins -= 35; const x = Math.random(), k = rollRelic();
      if (x < .4 && k) { gainRelic(k); return `頭獎！你抽到「${D.RELICS[k].n}」。`; }
      if (x < .8) { const c = rollCards(1, true, true)[0]; r.deck.push({k:c, up:0}); return `二獎！得到稀有卡「${D.CARDS[c].n}」。`; }
      r.coins += 10; return "安慰獎：一張 10 金幣的便利商店禮券。"; }},
    {l:"不抽", s:"什麼都不會發生", f:() => "你把錢留著，反正手氣一向不好。"}]},
  {t:"午休讀書會", d:"幾位同事利用午休讀英文，邀你一起參加，不過會少睡一點。", choices:[
    {l:"參加", s:"失去 8 生命，隨機升級兩張卡", ok:r => r.deck.some(c => !c.up) && r.hp > 8, f:r => {
      r.hp -= 8; const ups = shuffle(r.deck.filter(c => !c.up)).slice(0, 2); ups.forEach(c => c.up = 1);
      return `你很累，但學到不少。「${ups.map(c => D.CARDS[c.k].n).join("」和「")}」升級了。`; }},
    {l:"回去睡覺", s:"回復 6 生命", f:r => { r.hp = Math.min(r.max, r.hp + 6); return "你趴在桌上睡了二十分鐘，回復 6 生命。"; }}]},
  {t:"自動販賣機", d:"一台老舊的自動販賣機，玻璃後面擺著幾瓶奇怪的飲料。", choices:[
    {l:"投 20 金幣", s:"得到一瓶隨機藥劑", ok:r => r.coins >= 20 && r.pots.length < 2, f:r => { r.coins -= 20; const p = pick(Object.keys(D.POTIONS)); r.pots.push(p); AU.play("buy"); return `咚！掉出一瓶「${D.POTIONS[p].n}」。`; }},
    {l:"用力搖它", s:"一半機會免費得到藥劑，一半機會失去 4 生命", ok:r => r.pots.length < 2, f:r => {
      if (Math.random() < .5) { const p = pick(Object.keys(D.POTIONS)); r.pots.push(p); return `機器晃了兩下，免費掉出一瓶「${D.POTIONS[p].n}」。`; }
      r.hp = Math.max(1, r.hp - 4); return "機器倒向你，你閃得不夠快，失去 4 生命。"; }},
    {l:"走開", s:"什麼都不會發生", f:() => "你決定喝白開水。"}]},
  {t:"被退件的報告", d:"主管把你上週的英文報告退回來，上面畫滿紅圈。", run:async r => {
    const res = await ask(pickQ("r"), {title:"被退件的報告", okLabel:"重新交出", auto:false});
    if (res.ok) { r.coins += 25; const i = await pickCard("找到問題了！選一張卡升級", c => !c.up); if (i >= 0) { r.deck[i].up = 1; return `改得很好，得到 25 金幣，「${D.CARDS[r.deck[i].k].n}」升級了。`; } return "改得很好，得到 25 金幣。"; }
    r.hp = Math.max(1, r.hp - 4); return "你改錯了方向，又被退一次，失去 4 生命。"; }},
  {t:"公司健身房", d:"公司新開了健身房，月費 45 金幣。", choices:[
    {l:"辦會員", s:"花 45 金幣，最大生命 +6", ok:r => r.coins >= 45, f:r => { r.coins -= 45; r.max += 6; r.hp += 6; return "你練出了一點肌肉，最大生命 +6。"; }},
    {l:"不辦", s:"什麼都不會發生", f:() => "你決定爬樓梯就好。"}]},
  {t:"換座位", d:"人資說你可以換到新的座位，但抽屜裡的東西要重新整理。", choices:[
    {l:"換", s:"選一張卡，換成另一張隨機卡", ok:r => r.deck.length > 0, f:async r => {
      const i = await pickCard("選一張要換掉的卡"); if (i < 0) return "你最後還是決定不換了。";
      const old = r.deck[i].k, nk = rollCards(1, D.CARDS[old].r >= 2)[0]; r.deck[i] = {k:nk, up:0}; return `你把「${D.CARDS[old].n}」整理掉，新抽屜裡多了「${D.CARDS[nk].n}」。`; }},
    {l:"不換", s:"什麼都不會發生", f:() => "舊座位雖然吵，至少很熟悉。"}]}
];
function pickCard(title, filter) {
  return new Promise(res => {
    let done = false; showDeck(run().deck, title, i => { done = true; res(i); }, filter);
    const ov = app.querySelector(".ov:last-of-type"); if (!ov) return res(-1);
    const mo = new MutationObserver(() => { if (!ov.isConnected) { mo.disconnect(); if (!done) res(-1); } }); mo.observe(app, {childList:true});
  });
}
function showEvent() {
  const r = run(); r.evSeen = r.evSeen || []; let left = EVENTS.filter(e => !r.evSeen.includes(e.t)); if (!left.length) { r.evSeen = []; left = EVENTS; }
  const ev = pick(left); r.evSeen.push(ev.t); save();
  const s = screen("event", `${topBar()}<div class="center"><span class="vignette">${ART.ICON.event}</span><p class="h2">${esc(ev.t)}</p>
   <p style="max-width:440px;color:#d9ccb2">${esc(ev.d)}</p><div class="choice" id="evc">
   ${ev.choices ? ev.choices.map((c, i) => `<button class="btn" data-c="${i}" ${c.ok && !c.ok(r) ? "disabled" : ""}>${esc(c.l)}<small>${esc(c.s)}</small></button>`).join("") : `<button class="btn pri" data-go>接受挑戰</button>`}</div></div>`);
  bindTop(s);
  const end = msg => { finishNode(); const c = s.querySelector("#evc"); c.innerHTML = `<p style="color:#fff">${esc(msg)}</p><button class="btn pri" data-back>回到地圖</button>`; c.querySelector("[data-back]").onclick = () => { AU.play("click"); showMap(); }; };
  if (ev.choices) s.querySelectorAll("[data-c]").forEach(b => b.onclick = async () => { AU.play("click"); s.querySelectorAll("[data-c]").forEach(x => x.disabled = true); end(await ev.choices[+b.dataset.c].f(r)); refreshTop(); });
  else s.querySelector("[data-go]").onclick = async () => { AU.play("click"); end(await ev.run(r)); };
}

/* ---------- 角色、成就、單字圖鑑、每日挑戰 ---------- */
const CEMB = {
  rookie:`<svg viewBox="0 0 40 40"><path d="M12 30 L28 10 M24 10 H28 V14 M10 26 L14 30" stroke="currentColor" stroke-width="3" fill="none" stroke-linecap="round"/></svg>`,
  interp:`<svg viewBox="0 0 40 40"><path d="M9 24 V20 A11 11 0 0 1 31 20 V24" stroke="currentColor" stroke-width="3" fill="none"/><rect x="7" y="22" width="6" height="10" rx="2" fill="currentColor"/><rect x="27" y="22" width="6" height="10" rx="2" fill="currentColor"/></svg>`,
  legal:`<svg viewBox="0 0 40 40"><path d="M20 8 V32 M12 32 H28 M9 13 H31" stroke="currentColor" stroke-width="3" fill="none" stroke-linecap="round"/><path d="M9 13 L5 22 H13 Z M31 13 L27 22 H35 Z" fill="currentColor"/></svg>`,
  editor:`<svg viewBox="0 0 40 40"><path d="M10 30 L12 22 L26 8 L32 14 L18 28 Z" stroke="currentColor" stroke-width="3" fill="none" stroke-linejoin="round"/><path d="M10 30 L16 29" stroke="currentColor" stroke-width="3"/></svg>`,
  sales:`<svg viewBox="0 0 40 40"><path d="M7 30 L15 21 L21 25 L32 11" stroke="currentColor" stroke-width="3" fill="none" stroke-linecap="round" stroke-linejoin="round"/><path d="M25 11 H32 V18" stroke="currentColor" stroke-width="3" fill="none" stroke-linecap="round"/></svg>`
};
const CHARS = [
  {id:"rookie", n:"新進職員", d:"什麼都會一點，起始牌組最平均。", hp:60, coins:70, deck:D.STARTER, relic:null, need:null, col:"#e0bb6c"},
  {id:"interp", n:"口譯員", d:"擅長聽力：開場帶著抗噪耳機，牌組裡多兩張聽力卡。", hp:56, coins:70, deck:["slash", "slash", "shield", "shield", "shield", "sound", "sound", "sound", "echo", "replay"], relic:"phones", need:"boss1", col:"#4fd6b8"},
  {id:"legal", n:"法務專員", d:"擅長文法與防守：生命比較多，開場帶著紅筆，多一張反駁。", hp:70, coins:60, deck:["slash", "slash", "shield", "shield", "shield", "shield", "rebut", "sound", "echo", "skim"], relic:"redpen", need:"gram100", col:"#7cc8ff"},
  {id:"editor", n:"主編", d:"擅長閱讀與抽牌：開場帶著檯燈，多一張重點回顧。", hp:58, coins:80, deck:["slash", "slash", "slash", "shield", "shield", "shield", "sound", "skim", "skim", "recap"], relic:"lamp", need:"read50", col:"#c9a8ff"},
  {id:"sales", n:"業務經理", d:"靠連擊爆發：開場帶著螢光筆和語感爆發，金幣比較多。", hp:60, coins:120, deck:["slash", "slash", "slash", "shield", "shield", "shield", "sound", "echo", "skim", "momentum"], relic:"highlighter", need:"win", col:"#ff9a3c"}
];
const CLOCK = {chain:"combo10", recycle:"deck25", eartrain:"listen50", layers:"fix20", flow:"streak3", preview:"codex50", purge:"boss2"};
const cardOk = k => !CLOCK[k] || !!(S.ach || {})[CLOCK[k]];
const charOk = c => !c.need || !!(S.ach || {})[c.need];
const okOf = ks => ks.reduce((a, k) => a + ((S.stats.by[k] || [0])[0] || 0), 0);
const WSET = new Set(D.WORDS.map(w => w[0].toLowerCase()));
function codexHit(q, ok) {
  let w = q.k === "m" ? q.w : q.k === "v" ? q.o[0] : null; if (!w) return; w = String(w).toLowerCase(); if (!WSET.has(w)) return;
  const c = S.codex[w] = S.codex[w] || [0, 0]; c[0]++; if (ok) c[1]++;
}
const codexN = () => Object.values(S.codex || {}).filter(x => x[1] >= 1).length;
const ACH = [
  ["first", "第一步", "答對第 1 題", () => S.stats.ok >= 1],
  ["ans100", "百題斬", "累計答 100 題", () => S.stats.ans >= 100],
  ["ans500", "題海戰士", "累計答 500 題", () => S.stats.ans >= 500],
  ["ans2000", "千錘百鍊", "累計答 2000 題", () => S.stats.ans >= 2000],
  ["combo5", "小有手感", "一場戰鬥連擊達到 5", () => !!B && B.best >= 5],
  ["combo10", "連擊大師", "一場戰鬥連擊達到 10", () => !!B && B.best >= 10],
  ["combo20", "停不下來", "一場戰鬥連擊達到 20", () => !!B && B.best >= 20],
  ["perfect", "零失誤", "一場戰鬥答 5 題以上而且全部答對", c => !!c.perfect],
  ["boss1", "走出文件迷宮", "打倒第一章的頭目", c => c.boss >= 1],
  ["boss2", "散會！", "打倒第二章的頭目", c => c.boss >= 2],
  ["win", "登頂", "爬完整座語擊高塔", c => !!c.won],
  ["winHi", "高分登頂", "以 900 分以上的目標通關", c => !!c.won && c.won.t >= 3],
  ["asc1", "挑戰者", "在挑戰 1 以上通關", c => !!c.won && c.won.a >= 1],
  ["asc5", "傳說員工", "在挑戰 5 通關", c => !!c.won && c.won.a >= 5],
  ["kill50", "加班剋星", "累計打倒 50 個敵人", () => S.stats.kills >= 50],
  ["listen50", "好耳朵", "聽力題累計答對 50 題", () => okOf(["p1", "p2", "p3"]) >= 50],
  ["read50", "速讀高手", "閱讀題累計答對 50 題", () => okOf(["r"]) >= 50],
  ["gram100", "文法控", "文法題累計答對 100 題", () => okOf(["g"]) >= 100],
  ["fix20", "錯題清道夫", "練熟 20 題錯題", () => S.learned >= 20],
  ["streak3", "三日不輟", "連續練習 3 天", () => streak() >= 3],
  ["streak7", "一週習慣", "連續練習 7 天", () => streak() >= 7],
  ["codex50", "字彙收藏家", "單字圖鑑收錄 50 個字", () => codexN() >= 50],
  ["codexAll", "活字典", `單字圖鑑收錄全部 ${D.WORDS.length} 個字`, () => codexN() >= D.WORDS.length],
  ["mock1", "模擬考生", "完成一次模擬考", c => !!c.mock || (S.mocks || []).some(m => m.tot)],
  ["mock800", "八百分俱樂部", "模擬考粗估 800 分以上", c => c.mock >= 800 || (S.mocks || []).some(m => m.tot >= 800)],
  ["daily1", "每日報到", "完成一次每日挑戰", () => S.dailyDays.length >= 1],
  ["daily7", "打卡達人", "累計完成 7 天的每日挑戰", () => S.dailyDays.length >= 7],
  ["rich", "小金庫", "一次冒險中同時持有 300 金幣", () => !!run() && run().coins >= 300],
  ["deck25", "收藏癖", "牌組達到 25 張", () => !!run() && run().deck.length >= 25],
  ["relic8", "道具控", "一次冒險中擁有 8 個道具", () => !!run() && run().relics.length >= 8]
];
function achGives(id) {
  const out = []; CHARS.forEach(c => { if (c.need === id) out.push(`角色「${c.n}」`); });
  Object.keys(CLOCK).forEach(k => { if (CLOCK[k] === id && D.CARDS[k]) out.push(`卡牌「${D.CARDS[k].n}」`); }); return out;
}
let achQ = [], achBusy = false;
function achCheck(c = {}) {
  if (!S.ach || (run() && run().tut)) return; let got = 0;
  ACH.forEach(([id, n, d, f]) => { if (S.ach[id]) return; let ok = false; try { ok = f(c); } catch (e) {} if (ok) { S.ach[id] = Date.now(); got++; achQ.push(id); } });
  if (got) { save(); achShow(); }
}
async function achShow() {
  if (achBusy) return; achBusy = true;
  while (achQ.length) {
    const id = achQ.shift(), a = ACH.find(x => x[0] === id), gv = achGives(id);
    const el = document.createElement("div"); el.className = "achpop"; el.innerHTML = `<span class="am">${ICONS.trophy}</span><span><small>成就解鎖</small><b>${esc(a[1])}</b><i>${esc(a[2])}${gv.length ? `・解鎖${esc(gv.join("、"))}` : ""}</i></span>`;
    app.appendChild(el); AU.play("achieve"); await sleep(2600); el.classList.add("out"); await sleep(400); el.remove();
  }
  achBusy = false;
}
function pickChar(t, asc) {
  const ok = CHARS.filter(charOk); if (ok.length < 2) return startRun(t, asc, {char:"rookie", short:quickNext});
  const s = screen("chars", `<div class="center scroll"><span class="tag">選擇角色</span><p class="h2">這次由誰爬塔？</p>
   <p class="sub" style="color:#d9ccb2">每個角色的起始牌組、生命和道具不同。完成成就可以解鎖更多角色。</p>
   <div class="charlist">${CHARS.map(c => { const on = charOk(c), a = c.need && ACH.find(x => x[0] === c.need);
     return `<button class="btn charc ${S.char === c.id && on ? "on" : ""}" data-ch="${c.id}" ${on ? "" : "disabled"} style="--cc:${c.col}"><span class="emb">${CEMB[c.id]}</span><b>${esc(c.n)}</b>
      <span>${on ? `${esc(c.d)}<small>生命 ${c.hp}・金幣 ${c.coins}${c.relic ? `・${esc(D.RELICS[c.relic].n)}` : ""}</small>` : `尚未解鎖<small>完成成就「${esc(a[1])}」：${esc(a[2])}</small>`}</span></button>`; }).join("")}</div>
   <button class="btn ghost sm" data-back>← 重新選目標</button></div>`);
  s.querySelectorAll("[data-ch]").forEach(b => b.onclick = () => { AU.play("click"); S.char = b.dataset.ch; save(); startRun(t, asc, {char:b.dataset.ch, short:quickNext}); });
  s.querySelector("[data-back]").onclick = () => { AU.play("click"); showTarget(); };
}
/* 每日挑戰：同一天每次的地圖、開場道具選項和規則都一樣 */
const DMODS = {gold:["金幣日", "金幣獲得 +50%"], fast:["搶答日", "答得快的加成從 +25% 變成 +50%"], tough:["強敵日", "敵人生命 +20%，金幣 +30%"], more:["好運日", "卡牌獎勵多一張可以選"],
  listen:["聽力日", "開場多兩張「重播鍵」，聽力卡傷害 +2"], fragile:["疲勞日", "最大生命 -10，休息室回復加倍"], energy:["咖啡日", "每場戰鬥第一回合能量 +1"], relic:["獵寶日", "開場多送一個隨機道具"]};
const dmod = k => !!(S.run && S.run.daily && S.run.daily.mods.includes(k));
const dcoin = c => Math.round(c * (dmod("gold") ? 1.5 : 1) * (dmod("tough") ? 1.3 : 1));
function drng(s) { let h = 1779033703 ^ s.length; for (const c of s) { h = Math.imul(h ^ c.charCodeAt(0), 3432918353); h = h << 13 | h >>> 19; }
  return () => { h = Math.imul(h ^ h >>> 16, 2246822507); h = Math.imul(h ^ h >>> 13, 3266489909); let t = (h ^= h >>> 16) >>> 0; t = (t + 0x6D2B79F5) | 0; t = Math.imul(t ^ t >>> 15, t | 1); t ^= t + Math.imul(t ^ t >>> 7, t | 61); return ((t ^ t >>> 14) >>> 0) / 4294967296; }; }
function dailyMods(d) { const R = drng("mods" + d), ks = Object.keys(DMODS), out = []; while (out.length < 2) { const k = ks[Math.floor(R() * ks.length)]; if (!out.includes(k)) out.push(k); } return out; }
function dailyStreak() { let n = 0; const d = new Date(); for (;;) { const k = `${d.getFullYear()}-${d.getMonth() + 1}-${d.getDate()}`; if (!S.dailyDays.includes(k)) { if (n || k !== today()) break; } else n++; d.setDate(d.getDate() - 1); if (n > 400) break; } return n; }
function startDaily() {
  const d = today(), mods = dailyMods(d), rnd = Math.random;
  if (S.run && !S.run.daily) S.runBak = S.run;
  Math.random = drng("run" + d);
  try { startRun(S.set.target == null ? 1 : S.set.target, 0, {char:"rookie", daily:{d, mods}}); } finally { Math.random = rnd; }
}
function dailyEnd(won) {
  const r = run(); if (!r || !r.daily) return showTitle();
  const d = r.daily.d, fl = won ? FLN() : r.floor || 0, score = fl * 100 + r.right * 10 + (r.bestC || 0) * 20 + (won ? 1000 : 0), acc = r.asked ? Math.round(r.right / r.asked * 100) : 0;
  const prev = S.daily[d] || 0; S.daily[d] = Math.max(prev, score); if (!S.dailyDays.includes(d)) { S.dailyDays.push(d); if (S.dailyDays.length > 120) S.dailyDays.shift(); }
  S.stats.runs++; S.run = S.runBak || null; delete S.runBak; save(); achCheck();
  AU.play(won ? "win" : "lose");
  const s = screen("dailyres", `<div class="center scroll"><span class="tag">每日挑戰・${esc(d)}</span><p class="h1" style="font-size:40px">${won ? "今天的挑戰完成了！" : `在 ${fl}F 倒下了`}</p>
   <div class="dscore"><b>${score}</b><small>分${score > prev && prev ? "・刷新今天的紀錄" : ""}</small></div>
   <p style="max-width:460px;color:#d9ccb2">樓層 ${fl} × 100、答對 ${r.right} 題 × 10、最高連擊 ${r.bestC || 0} × 20${won ? "、通關 +1000" : ""}。答對率 ${acc}%。<br>今天最高 ${S.daily[d]} 分・每日挑戰連續 ${dailyStreak()} 天</p>
   ${learnBox(r)}
   <div class="choice"><button class="btn pri" data-again>再挑戰一次今天的關卡</button><button class="btn ghost" data-home>回標題畫面</button></div></div>`);
  s.querySelector("[data-again]").onclick = () => { AU.play("click"); startDaily(); };
  s.querySelector("[data-home]").onclick = () => { AU.play("click"); showTitle(); };
}
function showColl(tab = "ach") {
  const nA = Object.keys(S.ach).length, nW = codexN();
  const tabs = [["ach", `成就 ${nA}/${ACH.length}`], ["codex", `單字圖鑑 ${nW}/${D.WORDS.length}`], ["chars", "角色與卡牌"]];
  let body = "";
  if (tab === "ach") body = `<div class="achgrid">${ACH.map(([id, n, d]) => { const t = S.ach[id], gv = achGives(id);
    return `<div class="achc ${t ? "on" : ""}"><span class="am">${ICONS.trophy}</span><span><b>${esc(n)}</b><i>${esc(d)}</i>${gv.length ? `<small>${t ? "已解鎖" : "解鎖"}：${esc(gv.join("、"))}</small>` : ""}</span></div>`; }).join("")}</div>`;
  if (tab === "codex") {
    const lvs = [...new Set(D.WORDS.map(w => w[2]))].sort((a, b) => a - b);
    body = `<p class="note">在戰鬥或練習中答對單字題，就會收錄到圖鑑。答對 3 次以上會標成精通（三顆星）。點已收錄的字可以聽發音和例句。</p>
     ${lvs.map(lv => { const ws = D.WORDS.filter(w => w[2] === lv), got = ws.filter(w => (S.codex[w[0].toLowerCase()] || [0, 0])[1] >= 1).length;
       return `<p class="h2" style="font-size:18px;margin:14px 0 6px">第 ${lv} 級${LVBAND[lv] ? `・${esc(LVBAND[lv])}` : ""}<small class="note">　${got}/${ws.length}</small></p><div class="wgrid">${ws.map(w => { const c = S.codex[w[0].toLowerCase()] || [0, 0];
         return c[1] ? `<button class="wt on" data-w="${esc(w[0])}"><b>${esc(w[0])}</b><span>${esc(w[1])}</span><i>${"★".repeat(Math.min(3, c[1]))}${"☆".repeat(3 - Math.min(3, c[1]))}</i></button>`
           : c[0] ? `<div class="wt seen"><b>${esc(w[0])}</b><span>見過，答對後收錄</span></div>` : `<div class="wt"><b>？？？</b><span>還沒遇到</span></div>`; }).join("")}</div>`; }).join("")}`;
  }
  if (tab === "chars") body = `<div class="charlist">${CHARS.map(c => { const on = charOk(c), a = c.need && ACH.find(x => x[0] === c.need);
      return `<div class="btn charc ${on ? "" : "lock"}" style="--cc:${c.col}"><span class="emb">${CEMB[c.id]}</span><b>${esc(c.n)}</b><span>${on ? esc(c.d) : `完成成就「${esc(a[1])}」解鎖`}</span></div>`; }).join("")}</div>
     <p class="h2" style="font-size:18px;margin:16px 0 6px">可解鎖的卡牌</p><div class="cardgrid">${Object.keys(CLOCK).filter(k => D.CARDS[k]).map((k, i) => { const on = cardOk(k), a = ACH.find(x => x[0] === CLOCK[k]);
      return `<div class="lockwrap ${on ? "" : "lock"}">${cardHTML({k, up:0}, -1)}${on ? "" : `<span class="lk">完成「${esc(a[1])}」解鎖</span>`}</div>`; }).join("")}</div>`;
  const s = screen("coll", `<div class="top"><button class="btn sm ghost" data-home>← 回標題</button><span class="sp"></span></div>
   <div class="scroll"><div class="panel"><p class="h2" style="font-size:26px">成就與收藏</p>
   <div class="tabs">${tabs.map(([k, l]) => `<button class="${k === tab ? "on" : ""}" data-tab="${k}">${l}</button>`).join("")}</div>${body}</div></div>`);
  s.querySelector("[data-home]").onclick = () => { AU.play("click"); showTitle(); };
  s.querySelectorAll("[data-tab]").forEach(b => b.onclick = () => { AU.play("click"); showColl(b.dataset.tab); });
  s.querySelectorAll("[data-w]").forEach(b => b.onclick = () => {
    const w = D.WORDS.find(x => x[0] === b.dataset.w); if (!w) return; const c = S.codex[w[0].toLowerCase()] || [0, 0];
    modal(`<p class="h2" style="font-size:30px;margin:0">${esc(w[0])}</p><p style="font-size:18px;margin:4px 0 10px">${esc(w[1])}</p><p class="passage" style="margin:0">${esc(w[3] || "")}</p>
     <p class="note">答對 ${c[1]} 次・遇到 ${c[0]} 次</p><div style="display:flex;gap:8px;justify-content:flex-end"><button class="btn sm" data-say ${TTS.ok ? "" : "disabled"}>${BI.play || ""}聽發音和例句</button><button class="btn sm ghost" data-close>關閉</button></div>`, ov => {
      ov.querySelector("[data-say]").onclick = () => TTS.speak([{text:w[0], role:"N", gap:500}, {text:w[3] || w[0], role:"W"}]).catch(() => toast("語音無法播放"));
    });
  });
}
function installHelp() {
  modal(`<p class="h2" style="font-size:24px">裝到手機主畫面</p>
   <p>這個遊戲已經準備好「可安裝、可離線」的檔案，但要從一般網址打開才能安裝。在 Claude 裡面打開時，瀏覽器不允許網頁註冊離線功能，所以這裡沒辦法直接安裝。</p>
   <p class="note">放到一般網址之後：iPhone 用 Safari 打開，按分享鍵，選「加入主畫面」；Android 用 Chrome 打開，按右上角選單，選「安裝應用程式」或「加到主畫面」。裝好之後沒有網路也能玩，進度存在手機裡。</p>
   <div style="text-align:right"><button class="btn sm" data-close>知道了</button></div>`);
}

/* ---------- 學習紀錄與錯題本 ---------- */
const GROUP = {v:"單字", m:"單字", g:"文法", p1:"聽力", p2:"聽力", p3:"聽力", r:"閱讀"};
function mistLabel(q) {
  switch (q.k) {
    case "v": case "g": return {q:q.q, a:q.o[0], e:q.e};
    case "m": return {q:q.w, a:q.mean, e:`例句：${q.ex}`};
    case "p2": return {q:`（聽力）${q.s}`, a:q.o[0], e:q.e};
    case "p1": return {q:`（照片）${q.scene}`, a:q.o[0], e:q.e};
    case "p3": return {q:`${q.q}\n${q.d.map(x => `${role(x[0])}：${x[1]}`).join("\n")}`, a:q.o[0], e:q.e};
    case "r": return {q:`${q.p}\n\n${q.q}`, a:q.o[0], e:q.e};
  }
}
function showRecords(tab = "全部") {
  const st = S.stats, by = st.by, grp = {"單字":[0, 0], "文法":[0, 0], "聽力":[0, 0], "閱讀":[0, 0]};
  Object.keys(by).forEach(k => { const g = grp[GROUP[k]]; if (g) { g[0] += by[k][0]; g[1] += by[k][1]; } });
  const ids = Object.keys(S.mist).filter(id => qById(id)).sort((a, b) => S.mist[b].t - S.mist[a].t);
  const list = ids.filter(id => tab === "全部" || GROUP[qById(id).k] === tab);
  const colors = {"單字":"var(--v)", "文法":"var(--g)", "聽力":"var(--l)", "閱讀":"var(--r)"};
  const s = screen("rec", `<div class="top"><button class="btn sm ghost" data-home>← 回標題</button><span class="sp"></span></div>
   <div class="scroll"><div class="panel">
    <p class="h2" style="font-size:26px">學習紀錄</p>
    <p style="margin:4px 0">累計答題 <b>${st.ans}</b> 題，答對率 <b>${st.ans ? Math.round(st.ok / st.ans * 100) : 0}%</b>。冒險 ${st.runs} 次，通關 ${st.wins} 次，最高 ${st.best}F。</p>
    <div class="sbars">${Object.keys(grp).map(g => { const [o, t] = grp[g], p = t ? Math.round(o / t * 100) : 0; return `<div class="sbar"><b>${g}</b><div class="bar"><b style="width:${p}%;background:${colors[g]}"></b></div><span>${t ? `${p}%（${o}/${t}）` : "還沒練"}</span></div>`; }).join("")}</div>
    <p style="margin:4px 0">連續練習 <b>${streak()}</b> 天・已練熟 <b>${S.learned}</b> 題錯題・目前題目難度：<b>${levelName()}</b></p>
    ${(() => { const e = scoreEst(); return `<p style="margin:10px 0 4px">估計多益程度：<b>${esc(e.txt)}</b></p>${e.rows.length ? `<div class="lvrows">${e.rows.map(([lv, o, t]) => `<span class="${lv === 7 ? "nat" : ""}">${lv === 7 ? "母語級" : `第 ${lv} 級（${LVBAND[lv].replace("約 ", "")}）`}：${o}/${t}</span>`).join("")}</div>` : ""}<p class="note">依你在各難度答對的比例粗估：某一級答對 70% 以上（至少 6 題）就算達到那一級。只是練習參考，不等於正式成績。</p>`; })()}
    <p class="note">哪條最短就是最弱的一塊。研究顯示「隔一段時間再回想」比一直重看更記得住，所以每天回來打一場、清一下該複習的錯題最有效。</p>
    ${(() => { const wk = weakTags().slice(0, 4); return `<p style="margin:14px 0 6px;font:600 17px var(--disp)">弱點分析</p>${wk.length ? `<div class="weak">${wk.map(x => `<div class="sbar"><b>${esc(x.t)}</b><div class="bar"><b style="width:${Math.round(x.acc * 100)}%;background:${x.acc < .6 ? "#c2484f" : x.acc < .8 ? "#d9a54a" : "#4caf7a"}"></b></div><button class="btn sm" data-wk="${esc(x.t)}">練 10 題</button></div>`).join("")}</div><p class="note">依你所有答過的題目，按題型和文法點統計答對率，最弱的排最前面（每項至少答 3 題才列入）。</p>` : `<p class="note">每一類至少答 3 題後，這裡會列出你最弱的題型和文法點。</p>`}`; })()}
    <div style="display:flex;gap:10px;align-items:center;flex-wrap:wrap;margin:14px 0 6px"><span style="font:600 17px var(--disp);flex:1">模擬考（30 題，聽力加閱讀）</span><button class="btn pri sm" data-mock>開始模擬考</button></div>
    ${(S.mocks || []).length ? `<div class="lvrows">${S.mocks.slice(-5).reverse().map(m => `<span>${esc(m.d)}・${esc(m.tg)}・${m.tot ? `粗估 ${m.tot} 分` : "未完成"}・答對 ${m.acc}%</span>`).join("")}</div>` : `<p class="note">照多益的題型比例出題，做完估聽力、閱讀和總分，也會列出這次最弱的地方。</p>`}
    <p style="margin:14px 0 6px;font:600 17px var(--disp)">快速練習（10 題，不用打怪）</p>
    <div class="tabs">${[["v", "練單字"], ["g", "練文法"], ["l", "練聽力"], ["r", "練閱讀"]].map(x => `<button data-pr="${x[0]}">${x[1]}</button>`).join("")}</div>
   </div>
   <div class="panel" style="margin-top:14px">
    <div style="display:flex;align-items:center;gap:10px;flex-wrap:wrap"><p class="h2" style="font-size:26px;flex:1">錯題本（${ids.length}）</p>${ids.length ? `<button class="btn pri sm" data-drill>${dueIds().length ? `複習到期的 ${Math.min(10, dueIds().length)} 題` : "錯題特訓"}</button>` : ""}</div>
    <p class="note">答錯的題目會在 10 分鐘後、1 天後、3 天後再出現。同一題答錯幾次，就要再答對幾次才算練熟（最多 3 次）。現在到期該複習：${dueIds().length} 題。</p>
    <div class="tabs">${["全部", "單字", "文法", "聽力", "閱讀"].map(t => `<button class="${t === tab ? "on" : ""}" data-tab="${t}">${t}</button>`).join("")}</div>
    ${list.length ? list.map(id => { const q = qById(id), m = mistLabel(q), mm = S.mist[id], due = (mm.due || 0) <= Date.now(); return `<div class="mist"><div class="meta">${KL[q.k]}・還要答對 ${mm.n} 次・${due ? "<b>現在該複習</b>" : "還沒到複習時間"}${mm.my ? `・你選了「${esc(mm.my)}」` : ""}</div>
      <div class="q" style="white-space:pre-line">${esc(m.q)}</div><div class="a">正解：${esc(m.a)}</div><div class="e">${esc(m.e)}</div>
      <div style="display:flex;gap:8px;margin-top:6px">${TTS.ok && q.k !== "r" ? `<button class="btn sm" data-say="${id}">聽發音</button>` : ""}<button class="btn sm" data-del="${id}">我會了，移除</button></div></div>`; }).join("") : `<p style="padding:10px 0">${ids.length ? "這個分類沒有錯題。" : "目前沒有錯題。去冒險吧！"}</p>`}
   </div></div>`);
  s.querySelector("[data-home]").onclick = () => { AU.play("click"); TTS.stop(); showTitle(); };
  s.querySelectorAll("[data-tab]").forEach(b => b.onclick = () => { AU.play("click"); showRecords(b.dataset.tab); });
  s.querySelectorAll("[data-del]").forEach(b => b.onclick = () => { AU.play("click"); delete S.mist[b.dataset.del]; save(); showRecords(tab); });
  s.querySelectorAll("[data-say]").forEach(b => b.onclick = () => {
    const q = qById(b.dataset.say); let lines;
    if (q.k === "p3") lines = q.d.map(x => ({text:x[1], role:x[0]}));
    else if (q.k === "p2") lines = [{text:q.s, role:"W"}, {text:q.o[0], role:"M"}];
    else if (q.k === "p1") lines = [{text:q.o[0], role:"N"}];
    else if (q.k === "m") lines = [{text:q.w, role:"N"}, {text:q.ex, role:"N"}];
    else lines = [{text:q.q.replace("___", q.o[0]), role:"N"}];
    TTS.speak(lines).catch(() => toast("語音無法播放"));
  });
  const dr = s.querySelector("[data-drill]"); if (dr) dr.onclick = async () => {
    AU.play("click"); const dd = dueIds(), qs = (dd.length ? shuffle(dd) : shuffle(ids)).slice(0, 10).map(qById); let got = 0;
    for (const q of qs) { const res = await ask(q, {title:"錯題特訓", okLabel:"下一題", badLabel:"下一題", auto:false}); if (res.ok) got++; }
    toast(`特訓結束：${qs.length} 題答對 ${got} 題`, 2600); showRecords(tab);
  };
  const mk = s.querySelector("[data-mock]"); if (mk) mk.onclick = () => { AU.play("click"); mockExam(); };
  s.querySelectorAll("[data-wk]").forEach(b => b.onclick = () => { AU.play("click"); drillTag(b.dataset.wk); });
  s.querySelectorAll("[data-pr]").forEach(b => b.onclick = async () => {
    AU.play("click"); let got = 0;
    for (let i = 0; i < 10; i++) { const res = await ask(pickQ(b.dataset.pr), {title:`快速練習 ${i + 1}/10`, okLabel:"下一題", badLabel:"下一題", auto:false}); if (res.ok) got++; }
    toast(`練習結束：10 題答對 ${got} 題`, 2600); showRecords(tab);
  });
}

/* ---------- 模擬考 ---------- */
const MOCKSET = [["p1", 2, "聽力"], ["p2", 6, "聽力"], ["p3", 7, "聽力"], ["v", 4, "閱讀"], ["g", 5, "閱讀"], ["r", 6, "閱讀"]];
const LVV = {1:350, 2:500, 3:625, 4:740, 5:840, 6:945, 7:990};
function mockPick() {
  const c = TG().lv, out = [];
  MOCKSET.forEach(([k, n]) => {
    let pool = D.Q.filter(q => q.k === k && !out.includes(q));
    for (let i = 0; i < n && pool.length; i++) {
      const q = wpickBy(pool, q => Math.exp(-((q.lv - c) ** 2) / 1.3) * (S.recent.includes(q.id) ? .2 : 1));
      out.push(q); pool = pool.filter(x => x !== q);
    }
  });
  return out;
}
async function mockExam() {
  const qs = mockPick(), res = [], t0 = Date.now();
  for (let i = 0; i < qs.length; i++) {
    const r = await ask(qs[i], {title:`模擬考 ${i + 1}/${qs.length}`, okLabel:"下一題", badLabel:"下一題", auto:false, cancel:true});
    if (r.cancel) break;
    res.push({q:qs[i], ok:r.ok});
  }
  if (!res.length) return showRecords();
  const sec = {聽力:[0, 0], 閱讀:[0, 0]}, byK = {}, tags = {};
  res.forEach(({q, ok}) => { const s = ["p1", "p2", "p3"].includes(q.k) ? "聽力" : "閱讀"; sec[s][1]++; if (ok) sec[s][0]++;
    byK[q.k] = byK[q.k] || [0, 0]; byK[q.k][1]++; if (ok) byK[q.k][0]++; const tg = qTag(q); tags[tg] = tags[tg] || [0, 0]; tags[tg][1]++; if (ok) tags[tg][0]++; });
  const avgLv = res.reduce((a, x) => a + x.q.lv, 0) / res.length, lo = Math.floor(avgLv), hi = Math.min(7, lo + 1), base = LVV[lo] + (LVV[hi] - LVV[lo]) * (avgLv - lo);
  const nxt = LVV[Math.min(7, Math.round(avgLv) + 1)], top = Math.max(base, nxt);
  const part = s => { const [o, n] = sec[s]; if (!n) return null; const a = o / n;
    const v = a >= .7 ? base + (a - .7) / .3 * (top - base) : base * Math.pow(a / .7, 1.25);
    return Math.max(5, Math.min(495, Math.round(v / 2 / 5) * 5)); };
  const L = part("聽力"), R = part("閱讀"), tot = (L || 0) + (R || 0), full = L != null && R != null;
  const acc = Math.round(res.filter(x => x.ok).length / res.length * 100), mins = Math.max(1, Math.round((Date.now() - t0) / 60000));
  S.mocks = (S.mocks || []).concat([{d:today(), tot:full ? tot : null, acc, n:res.length, tg:TG().n}]).slice(-10); save(); achCheck({mock:full ? tot : 0});
  const miss = res.filter(x => !x.ok).map(x => x.q), wk = Object.entries(tags).map(([t, x]) => ({t, acc:x[0] / x[1], n:x[1]})).filter(x => x.acc < 1).sort((a, b) => a.acc - b.acc).slice(0, 3);
  modal(`<p class="h2" style="font-size:26px">模擬考成績</p>
   <p style="margin:8px 0">${res.length} 題答對 ${res.filter(x => x.ok).length} 題（${acc}%），花了約 ${mins} 分鐘。</p>
   ${full ? `<div class="mockscore"><div><small>聽力</small><b>${L}</b></div><div><small>閱讀</small><b>${R}</b></div><div class="tot"><small>粗估總分</small><b>${tot}</b></div></div>` : `<p class="note">要把聽力和閱讀都做完，才會估總分。</p>`}
   <p class="note">依題目難度和答對率粗估，只供練習參考，不等於正式成績。題目以你的目標（${esc(TG().n)}）為中心出題。</p>
   <p style="margin:12px 0 4px"><b>各題型</b></p>
   <div class="lvrows">${Object.entries(byK).map(([k, x]) => `<span>${esc(KL[k])}：${x[0]}/${x[1]}</span>`).join("")}</div>
   ${wk.length ? `<p style="margin:12px 0 4px"><b>這次最需要加強</b></p><div class="lvrows">${wk.map(x => `<span class="nat">${esc(x.t)}：答對 ${Math.round(x.acc * 100)}%</span>`).join("")}</div>` : ""}
   ${miss.length ? `<p style="margin:12px 0 4px"><b>答錯的題目（已收進錯題本）</b></p>${miss.slice(0, 8).map(q => `<div class="note">・${esc(shortQ(q))}</div>`).join("")}` : `<p>全部答對，可以把目標分數往上調了。</p>`}
   <div style="text-align:right;margin-top:12px"><button class="btn pri" data-close>回學習紀錄</button></div>`, (ov, close) => {
    ov.querySelector("[data-close]").onclick = () => { close(); showRecords(); };
  });
}
async function drillTag(tag) {
  const pool = D.Q.filter(q => qTag(q) === tag); let got = 0, n = 0;
  for (let i = 0; i < 10 && pool.length; i++) {
    const c = TG().lv, q = wpickBy(pool, q => Math.exp(-((q.lv - c) ** 2) / 1.5) * (S.recent.includes(q.id) ? .1 : 1)); S.recent.push(q.id);
    const res = await ask(q, {title:`弱點練習：${tag} ${i + 1}/10`, okLabel:"下一題", badLabel:"下一題", auto:false, cancel:true});
    if (res.cancel) break; n++; if (res.ok) got++;
  }
  toast(`弱點練習結束：${n} 題答對 ${got} 題`, 2600); showRecords();
}

/* ---------- 設定 ---------- */
function showSettings() {
  const seg = (k, opts) => `<div class="seg">${opts.map(([v, l]) => `<button data-k="${k}" data-v="${v}" class="${String(S.set[k]) === String(v) ? "on" : ""}">${l}</button>`).join("")}</div>`;
  modal(`<div style="display:flex;align-items:center"><p class="h2" style="font-size:26px;flex:1">設定</p><button class="btn sm" data-close>關閉</button></div>
   <div class="setrow"><span>英文語速</span>${seg("rate", [[.8, "慢"], [.95, "標準"], [1.1, "快"]])}</div>
   <div class="setrow"><span>Part 2 選項<br><small class="note">實戰模式和真的考試一樣只用聽的</small></span>${seg("exam", [[false, "顯示文字"], [true, "實戰"]])}</div>
   <div class="setrow"><span>新手提示<br><small class="note">建議要出哪種牌、把建議的牌框起來</small></span>${seg("hint", [[true, "開"], [false, "關"]])}</div>
   <div class="setrow"><span>答題節奏<br><small class="note">每張都答練最多；基本牌免答讓起始的字詞斬、文法盾等直接出；每回合一題用第一題的結果決定整回合</small></span>${seg("quiz", [["every", "每張都答"], ["power", "基本牌免答"], ["turn", "每回合一題"]])}</div>
   <div class="setrow"><span>聽力口音<br><small class="note">混合口音像真正的多益（美、英、澳、加），要看裝置有沒有這些語音</small></span>${seg("accent", [["mix", "混合口音"], ["us", "只用美國"]])}</div>
   <div class="setrow"><span>3D 特效<br><small class="note">自動會在較舊的手機或開了「減少動態效果」時改用精簡版</small></span>${seg("fx", [["auto", "自動"], ["full", "完整"], ["lite", "精簡"]])}</div>
   <div class="setrow"><span>音效</span>${seg("sfx", [[true, "開"], [false, "關"]])}</div>
   <div class="setrow"><span>背景音樂<br><small class="note">每章、頭目戰、商店和休息室各有不同的曲子</small></span>${seg("bgm", [[true, "開"], [false, "關"]])}</div>
   <div class="setrow"><span>受擊震動<br><small class="note">支援的 Android 手機會輕微震動，iPhone 不支援</small></span>${seg("vib", [[true, "開"], [false, "關"]])}</div>
   <div class="setrow"><span>裝到手機主畫面</span><button class="btn sm" data-inst>怎麼裝</button></div>
   <div class="setrow"><span>意見回饋<br><small class="note">評分、建議、回報題目錯誤</small></span><button class="btn sm" data-fbs>給作者意見</button></div>
   <div class="setrow"><span>測試英文語音${TTS.ok ? "" : "<br><small class='note'>這個瀏覽器不支援，聽力題會改成文字</small>"}</span><button class="btn sm" data-test ${TTS.ok ? "" : "disabled"}>播放</button></div>
   <div style="display:flex;gap:10px;flex-wrap:wrap;margin-top:14px">${run() ? `<button class="btn sm" data-home>回標題（進度會保留）</button><button class="btn sm" data-quit>放棄這次冒險</button>` : ""}<button class="btn sm" data-wipe>清除所有紀錄</button></div>`, (ov, close) => {
    ov.querySelectorAll(".seg button").forEach(b => b.onclick = () => {
      const k = b.dataset.k, v = b.dataset.v; S.set[k] = k === "rate" ? +v : ["fx", "quiz", "accent"].includes(k) ? v : v === "true"; save(); AU.play("click");
      b.parentNode.querySelectorAll("button").forEach(x => x.classList.toggle("on", x === b));
      if (k === "bgm") AU.bgm(S.set.bgm); if (k === "fx") fxCls();
    });
    ov.querySelector("[data-inst]").onclick = () => { close(); installHelp(); };
    ov.querySelector("[data-fbs]").onclick = () => { close(); feedback(); };
    ov.querySelector("[data-test]").onclick = () => TTS.speak([{text:"Welcome to Lingo Spire. Your meeting starts at nine.", role:"W"}, {text:"Thanks. I'll be there.", role:"M"}]).catch(() => toast("語音無法播放，聽力題會自動改成文字"));
    const h = ov.querySelector("[data-home]"); if (h) h.onclick = () => { close(); TTS.stop(); save(); showTitle(); };
    const q = ov.querySelector("[data-quit]"); if (q) q.onclick = () => { if (!q.dataset.sure) { q.dataset.sure = 1; q.textContent = "確定放棄？再按一次"; return; } S.stats.runs++; S.run = S.run && (S.run.daily || S.run.short) ? S.runBak || null : null; delete S.runBak; save(); close(); showTitle(); };
    const w = ov.querySelector("[data-wipe]"); w.onclick = () => { if (!w.dataset.sure) { w.dataset.sure = 1; w.textContent = "會刪掉錯題本和統計，再按一次"; return; } const set = S.set; S = fill({}); S.set = set; save(); close(); showTitle(); toast("紀錄已清除"); };
  });
}

/* ---------- 新手教學 ---------- */
const TUT = [
  {t:"歡迎來到語擊高塔！這是一場練習戰，我會一步一步帶你玩。目標很簡單：把敵人的血量打到 0。", btn:"開始"},
  {el:"#intent", t:"敵人頭上這塊叫「意圖」：劍和數字是它下一回合要打你幾點。每回合先看這裡，再決定要攻擊還是防禦。", btn:"下一步"},
  {el:"#en", t:"這是你的能量，每回合有 3 點。每張卡左上角的圓圈是它要花的能量。", btn:"下一步"},
  {el:"#hand", t:"這是你的手牌。紅色是單字卡（攻擊）、藍色是文法卡（防禦）、紫色是聽力卡、綠色是閱讀卡。點一張紅色的「字詞斬」出牌看看。", wait:"play-v"},
  {t:"出牌前要先答一題。答對效果全開，在時間條走完前答對還多 25%；答錯效果只剩 40%，題目會收進錯題本，之後再考你。", btn:"知道了"},
  {el:"#hand", t:"敵人這回合要打你 7 點。出一張藍色的「文法盾」，拿到格擋就能把傷害擋掉。", wait:"play-g"},
  {el:"#endt", t:"還有能量可以繼續出牌。不想出了就按「結束回合」，換敵人行動。", wait:"end"},
  {el:"#pbar", t:"剛才的格擋替你擋掉了傷害。格擋只維持一回合，你的回合開始時會歸零，所以每回合都要看意圖再決定。", btn:"繼續"},
  {t:"剩下的交給你！畫面下方會有提示建議出哪種牌，金框的牌就是建議出的。戰鬥中點「格擋」「易傷」這些字會跳出說明，右上角的 ? 隨時可以看玩法。", btn:"開打"}
];
let tutNext = null;
function startTutorial(next) {
  tutNext = next || showTitle;
  S.tutBackup = S.run;
  S.run = {tut:1, hp:60, max:60, coins:0, pots:[], deck:["slash", "slash", "shield", "shield", "sound", "slash", "shield", "echo", "skim", "sound"].map(k => ({k, up:0})), relics:[], floor:1, map:[], path:[], cur:null, pending:null, asked:0, right:0, kills:0};
  startBattle("tut");
}
function coachHide() { document.querySelectorAll(".coach").forEach(e => e.remove()); document.querySelectorAll(".hl").forEach(e => e.classList.remove("hl")); }
function coach() {
  coachHide(); if (!B || !B.tut || B.busy) return;
  const st = TUT[B.step]; if (!st) return;
  const el = st.el && document.querySelector(st.el); if (el) el.classList.add("hl");
  const c = document.createElement("div"); c.className = "coach";
  c.innerHTML = `<p>${esc(st.t)}</p><div class="row"><button class="link" data-skip>跳過教學</button><span class="sp"></span>${st.btn ? `<button class="btn pri sm" data-next>${esc(st.btn)}</button>` : `<span class="note" style="color:var(--gold)">照提示操作</span>`}</div>`;
  const handTop = st.el === "#hand" || st.el === "#endt" || st.el === "#en";
  c.style.top = handTop ? "18%" : st.el === "#pbar" ? "16%" : "46%";
  app.appendChild(c);
  const nb = c.querySelector("[data-next]"); if (nb) nb.onclick = () => { AU.play("click"); B.step++; coach(); };
  c.querySelector("[data-skip]").onclick = () => { AU.play("click"); B.step = TUT.length; coachHide(); };
}
function endTutorial(won) {
  coachHide(); B = null; S.tutDone = 1;
  S.run = S.tutBackup || null; delete S.tutBackup; save();
  const s = screen("bless", `<div class="center"><span class="en">TRAINING COMPLETE</span><p class="h2">${won ? "練習戰完成！" : "練習戰結束"}</p>
   <p style="max-width:460px;color:#d9ccb2">${won ? "你已經會基本打法了：看意圖、該擋就擋、答題出牌、結束回合。" : "沒關係，練習戰只是熟悉操作。"}真正的冒險裡，打贏可以挑新卡、拿道具，沿著地圖往上爬。</p>
   <button class="btn pri" data-go>${tutNext === showTitle ? "回標題畫面" : "開始真正的冒險"}</button></div>`);
  s.querySelector("[data-go]").onclick = () => { AU.play("click"); const n = tutNext; tutNext = null; n(); };
}
function shortQ(q) {
  switch (q.k) {
    case "v": case "g": return q.q.replace("___", q.o[0]);
    case "m": return `${q.w} ＝ ${q.mean}`;
    case "p1": return `（照片）${q.o[0]}`;
    case "p2": return `${q.s} → ${q.o[0]}`;
    default: return `${q.q} → ${q.o[0]}`;
  }
}
app.addEventListener("click", e => {
  const t = e.target.closest("[data-tip]"); if (!t || !TIPS[t.dataset.tip]) return;
  if (t.closest(".hand")) return;
  toast(TIPS[t.dataset.tip], 3800);
});

/* ---------- 啟動 ---------- */
let unlocked = false;
document.addEventListener("pointerdown", () => { if (unlocked) return; unlocked = true; AU.init(); TTS.prime(); if (S.set.bgm) AU.bgm(true); }, true);
try { if ("serviceWorker" in navigator && location.protocol === "https:" && window.top === window) navigator.serviceWorker.register("sw.js").catch(() => {}); } catch (e) {}
document.addEventListener("keydown", () => { if (unlocked) return; unlocked = true; AU.init(); if (S.set.bgm) AU.bgm(true); }, true);
function skinStyle() {
  if (document.getElementById("skin")) return;
  let css = `:root{--frame:${SK.frame(2)};--frame1:${SK.frame(1)};--orb:${SK.orb};--gem:${SK.gem};--gemoff:${SK.gemOff};--divider:${SK.divider};--grain:${SK.grain};--shade:${SK.artShade}}`;
  ["v", "g", "l", "r"].forEach(t => [0, 1, 2].forEach(r => { css += `.card.${t}.rare${r} .fr{background-image:${SK.cardFrame(t, r)}}`; }));
  const st = document.createElement("style"); st.id = "skin"; st.textContent = css; document.head.appendChild(st);
}
const motes = n => `<div class="motes" aria-hidden="true">${Array.from({length:n}, () => `<i style="left:${rand(100)}%;--dx:${rand(80) - 40}px;animation-duration:${6 + rand(7)}s;animation-delay:${-rand(10)}s"></i>`).join("")}</div>`;
const AURA = {shredder:"#ff3b3b", phone:"#c2262f", projector:"#ffd28a", stamp:"#c2262f", sticky:"#ff7a3d", jam:"#ff3b3b", inbox:"#c2262f", wraith:"#4fd6b8", clock:"#e0bb6c", golem:"#e0873c", boss:"#ff4a1f"};
function start(d) { if (d && d.v === 1) S = fill(d); if (!document.getElementById("mGold")) document.body.insertAdjacentHTML("afterbegin", ART.DEFS); skinStyle(); fxCls(); showTitle(); }
const hot = window.claude && window.claude.hot;
if (hot && hot.snapshot) hot.snapshot(() => S);
if (hot && hot.ready) hot.ready(start); else start(hot && hot.data);
window.__LS = {get S() { return S; }, get B() { return B; }, pickQ, ask, playCard, enemyTurn, TTS, showColl, startDaily, achCheck};
})();
