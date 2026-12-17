/* Lõi: DOM helper, lưu trữ, lặp lại ngắt quãng, giọng nói, chấm điểm */
const EN = window.EN = { routes: {} };

/* ---------- DOM ---------- */
EN.h = (tag, attrs, ...kids) => {
  const e = document.createElement(tag);
  for (const [k, v] of Object.entries(attrs || {})) {
    if (v == null || v === false) continue;
    if (k === "class") e.className = v;
    else if (k.startsWith("on")) e.addEventListener(k.slice(2), v);
    else if (k === "value") e.value = v;
    else e.setAttribute(k, v === true ? "" : v);
  }
  for (const c of kids.flat(Infinity)) if (c != null && c !== false) e.append(c);
  return e;
};
const h = EN.h;
// append(null/false) mặc định in ra chữ "null"/"false": bỏ qua các giá trị rỗng cho toàn ứng dụng
for (const m of ["append", "prepend"]) {
  const orig = Element.prototype[m];
  Element.prototype[m] = function (...kids) { return orig.apply(this, kids.filter((c) => c != null && c !== false)); };
}
EN.$ = (s, r = document) => r.querySelector(s);

EN.toast = (msg) => {
  const t = h("div", { class: "toast", role: "status" }, msg);
  document.body.append(t);
  setTimeout(() => t.remove(), 2600);
};

EN.shuffle = (a) => {
  a = [...a];
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
};

/* ---------- Dữ liệu ---------- */
EN.levels = DATA.levels;
EN.levelById = (id) => EN.levels.find((l) => l.id === id) || EN.levels[0];
EN.words = (levelId, topicId = "all") => {
  const lv = EN.levelById(levelId), out = [];
  for (const t of lv.topics) {
    if (topicId !== "all" && t.id !== topicId) continue;
    for (const w of t.words)
      out.push({ id: lv.id + ":" + w[0], en: w[0], vi: w[1], ex: w[2], exVi: w[3], emoji: w[4] || "", topic: t.id, level: lv.id, kids: lv.kids });
  }
  return out;
};

/* ---------- Lưu trữ (mỗi người học có dữ liệu riêng trên thiết bị) ---------- */
const LEGACY = "hoc-tieng-anh-v1";
const PKEY = "hoc-tieng-anh-profiles";
const dataKey = (id) => `${LEGACY}:${id}`;
const defaults = () => ({
  level: "kid1", topic: "all", stars: 0, xp: 0, streak: 0, best: 0, last: "",
  history: {}, srs: {}, badges: [], prog: {}, tab: {},
  log: {}, weak: {}, mistakes: [], spent: 0, owned: [], frame: "", daily: { date: "", done: 0 }, exams: [], times: {},
  set: { theme: "auto", rate: 0.9, vi: true, goal: 10, voice: "" }
});
const read = (key) => { try { return JSON.parse(localStorage.getItem(key)); } catch (e) { return null; } };
const write = (key, v) => { try { localStorage.setItem(key, JSON.stringify(v)); } catch (e) { /* bỏ qua */ } };
const merge = (s) => {
  const d = defaults();
  return s && typeof s === "object" ? { ...d, ...s, set: { ...d.set, ...(s.set || {}) } } : d;
};

EN.AVATARS = ["🐶", "🐱", "🐰", "🐼", "🦊", "🐯", "🐸", "🐵", "🦁", "🐧", "🦄", "🚀", "🌟", "🎈"];
const loadProfiles = () => {
  const p = read(PKEY);
  if (p && Array.isArray(p.list)) return { list: p.list, active: p.active || "" };
  const out = { list: [], active: "" };
  const legacy = read(LEGACY);
  if (legacy) { // chuyển dữ liệu cũ (chưa có người dùng) thành một người học
    out.list.push({ id: "p1", name: "Người học 1", avatar: "🐶" });
    write(dataKey("p1"), legacy);
    try { localStorage.removeItem(LEGACY); } catch (e) { /* bỏ qua */ }
    write(PKEY, out);
  }
  return out;
};
EN.profiles = loadProfiles();
if (!EN.profiles.list.some((p) => p.id === EN.profiles.active)) EN.profiles.active = "";
const savePro = () => write(PKEY, EN.profiles);
EN.profile = () => EN.profiles.list.find((p) => p.id === EN.profiles.active) || null;
EN.S = EN.profile() ? merge(read(dataKey(EN.profiles.active))) : defaults();
EN.save = () => { if (EN.profiles.active) write(dataKey(EN.profiles.active), EN.S); };

EN.switchProfile = (id) => {
  EN.save();
  EN.profiles.active = id;
  EN.S = id ? merge(read(dataKey(id))) : defaults();
  savePro();
  EN.applyTheme();
  EN.updateHeader();
};
EN.addProfile = (name, avatar) => {
  const id = "p" + Date.now().toString(36);
  EN.profiles.list.push({ id, name: name.trim().slice(0, 20), avatar });
  write(dataKey(id), defaults());
  savePro();
  return id;
};
EN.renameProfile = (id, name, avatar) => {
  const p = EN.profiles.list.find((x) => x.id === id);
  if (p) { p.name = name.trim().slice(0, 20) || p.name; if (avatar) p.avatar = avatar; savePro(); EN.updateHeader(); }
};
EN.deleteProfile = (id) => {
  EN.profiles.list = EN.profiles.list.filter((p) => p.id !== id);
  try { localStorage.removeItem(dataKey(id)); } catch (e) { /* bỏ qua */ }
  if (EN.profiles.active === id) { EN.profiles.active = ""; EN.S = defaults(); }
  savePro();
};
EN.resetProfileData = () => { EN.S = defaults(); EN.save(); };
EN.importProfileData = (o) => { EN.S = merge(o); EN.save(); };
// Dữ liệu của một người học bất kỳ trên thiết bị (dùng cho bảng xếp hạng, chuyển dữ liệu)
EN.peek = (id) => (id === EN.profiles.active ? EN.S : merge(read(dataKey(id))));
EN.writeProfileData = (id, o) => { write(dataKey(id), merge(o)); if (id === EN.profiles.active) EN.S = merge(o); };
EN.addProfileWithData = (name, avatar, data) => {
  const id = EN.addProfile(name, avatar);
  write(dataKey(id), merge(data));
  return id;
};
EN.persistProfiles = () => savePro();

const pad = (n) => String(n).padStart(2, "0");
EN.dateStr = (d = new Date()) => `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`;
EN.dayNum = () => Math.floor((Date.now() - new Date().getTimezoneOffset() * 60000) / 864e5);
EN.todayCount = () => EN.S.history[EN.dateStr()] || 0;

/* ---------- Huy hiệu ---------- */
EN.learnedCount = () => Object.values(EN.S.srs).filter((c) => c.box >= 3).length;
EN.BADGES = [
  { id: "s1", icon: "⭐", name: "Ngôi sao đầu tiên", test: (s) => s.stars >= 1 },
  { id: "s50", icon: "🥈", name: "50 sao", test: (s) => s.stars >= 50 },
  { id: "s200", icon: "🥇", name: "200 sao", test: (s) => s.stars >= 200 },
  { id: "s500", icon: "🏆", name: "500 sao", test: (s) => s.stars >= 500 },
  { id: "k3", icon: "🔥", name: "Chuỗi 3 ngày", test: (s) => s.best >= 3 },
  { id: "k7", icon: "🚀", name: "Chuỗi 7 ngày", test: (s) => s.best >= 7 },
  { id: "k30", icon: "👑", name: "Chuỗi 30 ngày", test: (s) => s.best >= 30 },
  { id: "w20", icon: "📘", name: "Thuộc 20 từ", test: () => EN.learnedCount() >= 20 },
  { id: "w60", icon: "📚", name: "Thuộc 60 từ", test: () => EN.learnedCount() >= 60 },
  { id: "d1", icon: "🎯", name: "Thử thách đầu tiên", test: (s) => s.daily.done >= 1 },
  { id: "d7", icon: "🏅", name: "7 thử thách hằng ngày", test: (s) => s.daily.done >= 7 },
  { id: "d30", icon: "💎", name: "30 thử thách hằng ngày", test: (s) => s.daily.done >= 30 },
  { id: "x9", icon: "📝", name: "Bài kiểm tra từ 9 điểm", test: (s) => s.exams.some((e) => e.score >= 9) }
];

/* ---------- Thưởng & chuỗi ngày ---------- */
// tag (tuỳ chọn): "môn:lớp:chủ đề", dùng cho báo cáo phụ huynh. Mặc định lấy theo màn hình hiện tại (EN.ctx).
EN.ctx = "en";
EN.reward = (correct = true, tag) => {
  const S = EN.S, today = EN.dateStr();
  if (S.last !== today) {
    const y = new Date(); y.setDate(y.getDate() - 1);
    S.streak = S.last === EN.dateStr(y) ? S.streak + 1 : 1;
    S.last = today;
    S.best = Math.max(S.best, S.streak);
  }
  const before = EN.todayCount();
  S.history[today] = before + 1;
  S.xp += correct ? 10 : 2;
  if (correct) S.stars++;

  if (!S.log[today]) { // giữ nhật ký ~4 tháng để báo cáo
    S.log[today] = { n: 0, ok: 0, xp: 0, ms: 0, by: {} };
    const cut = EN.dateStr(new Date(Date.now() - 120 * 864e5));
    for (const d of Object.keys(S.log)) if (d < cut) delete S.log[d];
  }
  const lg = S.log[today], now = Date.now();
  lg.ms += EN.lastAct ? Math.min(now - EN.lastAct, 90000) : 5000; // thời gian học ước tính, tối đa 90 giây mỗi lượt
  EN.lastAct = now;
  lg.n++; if (correct) lg.ok++;
  lg.xp += correct ? 10 : 2;
  const subj = (tag || EN.ctx || "en").split(":")[0];
  lg.by[subj] = (lg.by[subj] || 0) + 1;
  if (tag) { const w = S.weak[tag] || (S.weak[tag] = { n: 0, ok: 0 }); w.n++; if (correct) w.ok++; }

  for (const b of EN.BADGES)
    if (!S.badges.includes(b.id) && b.test(S)) { S.badges.push(b.id); EN.toast(`${b.icon} Huy hiệu mới: ${b.name}`); }
  if (before + 1 === S.set.goal) EN.toast("🎉 Bạn đã đạt mục tiêu hôm nay!");
  EN.save();
  EN.updateHeader();
};
EN.checkBadges = () => {
  const S = EN.S;
  for (const b of EN.BADGES)
    if (!S.badges.includes(b.id) && b.test(S)) { S.badges.push(b.id); EN.toast(`${b.icon} Huy hiệu mới: ${b.name}`); }
  EN.save();
};
// Số sao có thể tiêu ở cửa hàng (tổng sao đã kiếm trừ sao đã tiêu)
EN.balance = () => Math.max(0, EN.S.stars - (EN.S.spent || 0));
EN.addStars = (n) => { EN.S.stars += n; EN.save(); EN.updateHeader(); };

/* ---------- Lặp lại ngắt quãng (Leitner) ---------- */
const GAP = [0, 1, 2, 4, 8, 16, 32];
EN.grade = (id, ok) => {
  const c = EN.S.srs[id] || { box: 0, due: 0 };
  c.box = ok ? Math.min(c.box + 1, 6) : 0;
  c.due = EN.dayNum() + (ok ? GAP[c.box] : 0);
  EN.S.srs[id] = c;
  EN.save();
};
EN.session = (pool, n = 10) => {
  const day = EN.dayNum();
  const due = pool.filter((w) => EN.S.srs[w.id] && EN.S.srs[w.id].due <= day);
  const fresh = pool.filter((w) => !EN.S.srs[w.id]);
  return [...EN.shuffle(due), ...fresh].slice(0, n);
};
EN.dueCount = (pool) => {
  const day = EN.dayNum();
  return pool.filter((w) => !EN.S.srs[w.id] || EN.S.srs[w.id].due <= day).length;
};

/* ---------- Giọng nói ---------- */
const synth = window.speechSynthesis;
EN.voices = () => (synth ? synth.getVoices().filter((v) => /^en/i.test(v.lang)) : []);
EN.tts = { error: "" };

// Ưu tiên giọng tự nhiên/neural (Edge, Chrome, iOS, macOS), tránh giọng máy eSpeak/compact
const NOVELTY = /^(albert|bad news|bahh|bells|boing|bubbles|cellos|deranged|fred|good news|hysterical|jester|junior|kathy|organ|princess|ralph|superstar|trinoids|whisper|wobble|zarvox|grandma|grandpa|eddy|flo|reed|rocko|sandy|shelley)\b/i;
const voiceScore = (v) => {
  let s = 0;
  if (NOVELTY.test(v.name)) s -= 500;
  if (/siri/i.test(v.name)) s += 70;
  if (/\b(nicky|aaron|evan|noelle)\b/i.test(v.name)) s += 50;
  if (/en[-_]US/i.test(v.lang)) s += 30; else if (/en[-_](GB|AU|CA)/i.test(v.lang)) s += 10;
  if (/natural|neural|online/i.test(v.name)) s += 100;
  if (/premium|enhanced/i.test(v.name)) s += 80;
  if (/google/i.test(v.name)) s += 60;
  if (/\b(aria|jenny|guy|samantha|ava|allison|zira|siri)\b/i.test(v.name)) s += 40;
  if (/espeak|compact/i.test(v.name)) s -= 100;
  if (!v.localService) s += 5;
  return s;
};
EN.bestVoice = () => EN.voices().slice().sort((a, b) => voiceScore(b) - voiceScore(a))[0];
EN.voices = (() => {
  const all = EN.voices;
  return () => all().filter((v) => !NOVELTY.test(v.name));
})();

// Đoạn âm thanh im lặng phát lặp khi đang đọc: trên iOS giúp phiên âm thanh chuyển sang chế độ phát
// nên giọng đọc vẫn nghe được dù công tắc chuông đang ở chế độ im lặng.
const silent = (() => {
  try {
    const n = 8000, buf = new Uint8Array(44 + n), dv = new DataView(buf.buffer);
    const w = (o, s) => [...s].forEach((c, i) => dv.setUint8(o + i, c.charCodeAt(0)));
    w(0, "RIFF"); dv.setUint32(4, 36 + n, true); w(8, "WAVEfmt "); dv.setUint32(16, 16, true);
    dv.setUint16(20, 1, true); dv.setUint16(22, 1, true); dv.setUint32(24, 8000, true); dv.setUint32(28, 8000, true);
    dv.setUint16(32, 1, true); dv.setUint16(34, 8, true); w(36, "data"); dv.setUint32(40, n, true);
    buf.fill(128, 44);
    const a = new Audio(URL.createObjectURL(new Blob([buf], { type: "audio/wav" })));
    a.loop = true;
    return a;
  } catch (e) { return null; }
})();
const silentOn = () => { try { if (silent) silent.play().catch(() => {}); } catch (e) { /* bỏ qua */ } };
const silentOff = () => { try { if (silent) silent.pause(); } catch (e) { /* bỏ qua */ } };

let sayId = 0;
EN.say = (text, opt = {}) => new Promise((resolve) => {
  if (!synth) { EN.tts.error = "unsupported"; return resolve(); }
  const id = ++sayId;
  silentOn();
  const speak = () => {
    if (synth.paused) synth.resume();
    const u = new SpeechSynthesisUtterance(text);
    const vi = opt.lang === "vi";
    u.lang = vi ? "vi-VN" : "en-US";
    const kids = EN.levelById(EN.S.level).kids;
    u.rate = Math.max(0.4, EN.S.set.rate * (kids ? 0.92 : 1) * (opt.slow ? 0.7 : 1));
    u.volume = 1;
    const v = vi ? synth.getVoices().find((x) => /^vi/i.test(x.lang))
      : EN.voices().find((x) => x.name === EN.S.set.voice) || EN.bestVoice();
    if (v) { u.voice = v; u.lang = v.lang; }
    let done = false;
    const end = () => { if (!done) { done = true; if (id === sayId) silentOff(); resolve(); } };
    u.onstart = () => { EN.tts.error = ""; };
    u.onend = end;
    u.onerror = (e) => { if (e.error !== "interrupted" && e.error !== "canceled") EN.tts.error = e.error || "error"; end(); };
    setTimeout(end, Math.max(15000, text.length * 150));
    synth.speak(u);
  };
  // iOS bỏ qua lệnh đọc nếu đứng ngay sau cancel(), nên chờ một nhịp ngắn
  if (synth.speaking || synth.pending) { synth.cancel(); setTimeout(speak, 150); } else speak();
});
EN.stopSpeech = () => { sayId++; silentOff(); if (synth && (synth.speaking || synth.pending)) synth.cancel(); };

// iOS Safari chỉ cho phép đọc giọng nói sau khi người dùng chạm vào màn hình
(function unlockSpeech() {
  const unlock = () => {
    try { if (synth) synth.speak(new SpeechSynthesisUtterance("")); } catch (e) { /* bỏ qua */ }
    ["touchend", "pointerdown", "click"].forEach((t) => document.removeEventListener(t, unlock, true));
  };
  ["touchend", "pointerdown", "click"].forEach((t) => document.addEventListener(t, unlock, true));
})();

const SR = window.SpeechRecognition || window.webkitSpeechRecognition;
EN.canListen = !!SR;
EN.listen = () => new Promise((resolve, reject) => {
  if (!SR) return reject("unsupported");
  try {
    const r = new SR();
    r.lang = "en-US"; r.maxAlternatives = 3; r.interimResults = false;
    r.onresult = (e) => resolve([...e.results[0]].map((a) => a.transcript));
    r.onerror = (e) => reject(e.error || "error");
    r.onend = () => reject("no-speech");
    r.start();
  } catch (e) { reject("error"); }
});

/* ---------- Chấm điểm phát âm ---------- */
const norm = (s) => s.toLowerCase().replace(/[^a-z0-9' ]/g, " ").replace(/\s+/g, " ").trim();
function lev(a, b) {
  const dp = Array.from({ length: b.length + 1 }, (_, i) => i);
  for (let i = 1; i <= a.length; i++) {
    let prev = dp[0]; dp[0] = i;
    for (let j = 1; j <= b.length; j++) {
      const tmp = dp[j];
      dp[j] = Math.min(dp[j] + 1, dp[j - 1] + 1, prev + (a[i - 1] === b[j - 1] ? 0 : 1));
      prev = tmp;
    }
  }
  return dp[b.length];
}
EN.score = (target, heard) => {
  const t = norm(target);
  let best = 0;
  for (const x of heard.map(norm)) {
    const pct = Math.round(100 * (1 - lev(t, x) / Math.max(t.length, x.length, 1)));
    best = Math.max(best, pct);
  }
  return best;
};

/* ---------- Điều hướng: huy tác vụ bất đồng bộ khi đổi màn hình ---------- */
EN.token = 0;
EN.alive = () => { const t = EN.token; return () => t === EN.token; };

/* ---------- Giao diện chung ---------- */
EN.applyTheme = () => {
  const t = EN.S.set.theme;
  if (t === "auto") document.documentElement.removeAttribute("data-theme");
  else document.documentElement.setAttribute("data-theme", t);
};
EN.updateHeader = () => {
  const s = EN.$("#hdr-stats");
  if (!s) return;
  s.textContent = "";
  const p = EN.profile();
  if (!p) return;
  s.append(
    h("span", { class: "chip", title: "Chuỗi ngày học" }, `🔥 ${EN.S.streak}`),
    h("span", { class: "chip", title: "Sao hiện có (dùng để đổi quà ở cửa hàng)" }, `⭐ ${EN.balance()}`),
    h("a", { class: "chip who", href: "#/profiles", title: "Đổi người học" }, `${p.avatar} ${p.name}`));
};
EN.progressBar = (value, max) =>
  h("div", { class: "bar", role: "progressbar", "aria-valuenow": value, "aria-valuemax": max },
    h("i", { style: `width:${Math.min(100, max ? (value / max) * 100 : 0)}%` }));
EN.speakBtn = (text, label = "🔊", slow = false, lang) =>
  h("button", { class: "btn ghost", type: "button", "aria-label": slow ? "Nghe chậm" : "Nghe", onclick: () => EN.say(text, { slow, lang }) }, label);

/* ---------- Lớp học (Bé lớp 1–5 dùng chung cho Tiếng Anh, Toán, Tiếng Việt) ---------- */
EN.gradeNo = () => { const m = /^kid(\d)$/.exec(EN.S.level); return m ? +m[1] : 0; };
EN.starsFor = (best) => (best >= 90 ? 3 : best >= 70 ? 2 : best >= 50 ? 1 : 0);
EN.recordProg = (key, pct) => {
  const c = EN.S.prog[key] || { best: 0, n: 0 };
  c.best = Math.max(c.best, pct); c.n++;
  EN.S.prog[key] = c;
  EN.save();
};
