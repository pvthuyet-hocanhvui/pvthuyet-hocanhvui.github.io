/* Trò chơi luyện thêm: Bảng cửu chương, Tập viết, Nghe chính tả */
(function () {
const { h } = EN;

const back = () => h("a", { class: "back", href: "#/games" }, "← Trò chơi");
const starsLine = (pct) => {
  const n = EN.starsFor(pct);
  return h("div", { class: "stars big" + (n ? " on" : ""), "aria-label": `${n} trên 3 sao` }, "★".repeat(n) + "☆".repeat(3 - n));
};
const chip = (label, pressed, onclick, aria) =>
  h("button", { class: "pill", type: "button", "aria-pressed": String(!!pressed), "aria-label": aria, onclick }, label);

/* ================= Hàm thuần (có thể kiểm thử) ================= */

// Tạo một phép tính từ các bảng đã chọn; không lặp lại câu trước đó
function makeTimesQ(sel, mode, prevText, rnd = Math.random) {
  let q;
  for (let i = 0; i < 40; i++) {
    const a = sel[Math.floor(rnd() * sel.length)], b = 2 + Math.floor(rnd() * 9);
    const div = mode === "div" || (mode === "both" && rnd() < 0.5);
    if (div) q = { left: `${a * b} : ${a}`, ans: b };
    else q = rnd() < 0.5 ? { left: `${a} × ${b}`, ans: a * b } : { left: `${b} × ${a}`, ans: a * b };
    if (q.left !== prevText) break;
  }
  q.fact = `${q.left} = ${q.ans}`;
  return q;
}

// Tách câu: chỉ cắt ở dấu câu đứng trước khoảng trắng / hết dòng (không cắt số thập phân)
const trimEdges = (s) => s.replace(/^[^\p{L}\p{N}]+|[^\p{L}\p{N}]+$/gu, "");
function splitSentences(text) {
  return String(text).split(/[.!?…]+(?=\s|$)|\n+/).map((s) => trimEdges(s.trim())).filter(Boolean);
}

// Tách từ: mỗi từ có bản gốc (raw) và khoá so sánh (key: NFC, chữ thường, không dấu câu)
function tokens(text) {
  const t = String(text).normalize("NFC").replace(/[’‘]/g, "'");
  return (t.match(/[\p{L}\p{M}\p{N}]+(?:'[\p{L}\p{M}\p{N}]+)*/gu) || []).map((raw) => ({ raw, key: raw.toLowerCase() }));
}

// Căn hàng từng từ bằng khoảng cách sửa (edit distance): ok / sub (sai) / miss (thiếu) / extra (thừa)
function align(exp, typ) {
  const n = exp.length, m = typ.length;
  const d = Array.from({ length: n + 1 }, () => new Array(m + 1).fill(0));
  for (let i = 1; i <= n; i++) d[i][0] = i;
  for (let j = 1; j <= m; j++) d[0][j] = j;
  const cost = (i, j) => (exp[i] === typ[j] ? 0 : 1);
  for (let i = 1; i <= n; i++)
    for (let j = 1; j <= m; j++)
      d[i][j] = Math.min(d[i - 1][j - 1] + cost(i - 1, j - 1), d[i - 1][j] + 1, d[i][j - 1] + 1);
  const ops = [];
  let i = n, j = m;
  while (i > 0 || j > 0) {
    if (i > 0 && j > 0 && d[i][j] === d[i - 1][j - 1] + cost(i - 1, j - 1)) {
      ops.push({ t: cost(i - 1, j - 1) ? "sub" : "ok", i: i - 1, j: j - 1 }); i--; j--;
    } else if (i > 0 && d[i][j] === d[i - 1][j] + 1) { ops.push({ t: "miss", i: i - 1 }); i--; }
    else { ops.push({ t: "extra", j: j - 1 }); j--; }
  }
  return ops.reverse();
}
function checkDictation(expected, typed) {
  const e = tokens(expected), t = tokens(typed);
  const ops = align(e.map((x) => x.key), t.map((x) => x.key));
  const ok = ops.filter((o) => o.t === "ok").length;
  return { e, t, ops, ok, pct: e.length ? Math.round((ok * 100) / e.length) : 0 };
}

// Chấm nét tô: alpha của chữ mẫu, vùng cho phép, nét bé tô (đã làm dày để dễ phủ) và nét thật
function traceScore(glyph, tol, wide, ink) {
  let g = 0, gc = 0, i = 0, is = 0;
  for (let k = 0; k < glyph.length; k++) {
    if (glyph[k] > 100) { g++; if (wide[k] > 100) gc++; }
    if (ink[k] > 100) { i++; if (tol[k] <= 100) is++; }
  }
  return { ink: i, cover: g ? gc / g : 0, stray: i ? is / i : 0 };
}

EN.gamesLib = { makeTimesQ, splitSentences, tokens, align, checkDictation, traceScore };

/* ================= 1) Bảng cửu chương ================= */
const MODES = [["mul", "✖️ Nhân"], ["div", "➗ Chia"], ["both", "🔀 Cả hai"]];
const SECS = [30, 60, 90];
const ALL_TABLES = [2, 3, 4, 5, 6, 7, 8, 9];

function timesCfg() {
  const T = EN.S.times && typeof EN.S.times === "object" ? EN.S.times : (EN.S.times = {});
  if (!Array.isArray(T.sel) || !T.sel.length) T.sel = ALL_TABLES.slice();
  if (!MODES.some((m) => m[0] === T.mode)) T.mode = "mul";
  if (!SECS.includes(T.sec)) T.sec = 60;
  if (!T.best || typeof T.best !== "object") T.best = {};
  return T;
}
const timesKey = (T) => `${T.mode}|${[...T.sel].sort((a, b) => a - b).join("")}|${T.sec}`;

EN.routes.times = (root) => {
  const T = timesCfg();
  const best = h("p", { class: "muted", "aria-live": "polite" });
  const tableBtns = ALL_TABLES.map((n) => chip(String(n), T.sel.includes(n), () => {
    if (T.sel.includes(n)) {
      if (T.sel.length === 1) return EN.toast("Hãy giữ lại ít nhất một bảng nhé");
      T.sel = T.sel.filter((x) => x !== n);
    } else T.sel = [...T.sel, n].sort((a, b) => a - b);
    EN.save(); sync();
  }, `Bảng ${n}`));
  const modeBtns = MODES.map(([v, t]) => chip(t, T.mode === v, () => { T.mode = v; EN.save(); sync(); }));
  const secBtns = SECS.map((s) => chip(`${s} giây`, T.sec === s, () => { T.sec = s; EN.save(); sync(); }));
  function sync() {
    ALL_TABLES.forEach((n, i) => tableBtns[i].setAttribute("aria-pressed", String(T.sel.includes(n))));
    MODES.forEach(([v], i) => modeBtns[i].setAttribute("aria-pressed", String(T.mode === v)));
    SECS.forEach((s, i) => secBtns[i].setAttribute("aria-pressed", String(T.sec === s)));
    const b = T.best[timesKey(T)];
    best.textContent = b != null ? `🏆 Kỷ lục với cách chơi này: ${b} điểm` : "Chưa có kỷ lục cho cách chơi này. Thử ngay nhé!";
  }
  sync();

  root.append(back(), h("h2", {}, "✖️ Bảng cửu chương"),
    h("section", { class: "card" },
      h("h3", {}, "Chọn bảng"), h("div", { class: "chips" }, tableBtns,
        h("button", { class: "pill", type: "button", onclick: () => { T.sel = ALL_TABLES.slice(); EN.save(); sync(); } }, "Chọn tất cả")),
      h("h3", {}, "Kiểu chơi"), h("div", { class: "chips" }, modeBtns),
      h("h3", {}, "Thời gian"), h("div", { class: "chips" }, secBtns),
      best,
      h("div", { class: "row center" }, h("button", { class: "btn good tt-go", type: "button", onclick: () => runTimes(root, T) }, "▶ Bắt đầu"))));
};

function runTimes(root, T) {
  const alive = EN.alive(), g = EN.gradeNo(), tag = `math:${g}:times`;
  const sel = [...T.sel], mode = T.mode, sec = T.sec, setting = timesKey(T);
  const timers = new Set();
  let q = null, typed = "", locked = false, over = false, correct = 0, total = 0, t0 = Date.now(), iv = 0;
  const wrongs = new Map();

  const timeTxt = h("b", {}, `⏱ ${sec}`), scoreTxt = h("b", {}, "✅ 0");
  const barFill = h("i", { style: "width:100%" });
  const left = h("span", { class: "tt-left" }), ansEl = h("span", { class: "tt-ans" });
  const card = h("section", { class: "card tt-card", "aria-live": "off" },
    h("div", { class: "qtext tt-q" }, left, " = ", ansEl));
  const fb = h("div", { class: "fb tt-fb", "aria-live": "assertive" });
  const key = (label, onclick, cls, aria) => h("button", { class: "btn opt tt-key " + (cls || ""), type: "button", onclick, "aria-label": aria }, label);
  const keys = [..."123456789"].map((d) => key(d, () => press(d)));
  keys.push(key("⌫", back_, "", "Xoá số vừa nhập"), key("0", () => press("0")), key("✔", submit, "good", "Trả lời"));
  const pad = h("div", { class: "tt-pad" }, keys);

  const later = (fn, ms) => { const id = setTimeout(() => { timers.delete(id); fn(); }, ms); timers.add(id); };
  const cleanup = () => {
    clearInterval(iv);
    timers.forEach(clearTimeout); timers.clear();
    document.removeEventListener("keydown", onKey);
    window.removeEventListener("hashchange", cleanup);
  };
  const flash = (cls) => {
    card.classList.remove("flash-good", "flash-bad");
    void card.offsetWidth;
    card.classList.add(cls);
    later(() => card.classList.remove(cls), 600);
  };
  const showTyped = () => { ansEl.textContent = typed || "?"; ansEl.classList.toggle("empty", !typed); };
  function next() {
    if (over || !alive()) return;
    q = makeTimesQ(sel, mode, q && q.left);
    typed = ""; locked = false;
    left.textContent = q.left;
    card.classList.remove("bad");
    fb.className = "fb tt-fb"; fb.textContent = "";
    showTyped();
  }
  function press(d) { if (!locked && !over && typed.length < 3) { typed += d; showTyped(); } }
  function back_() { if (!locked && !over) { typed = typed.slice(0, -1); showTyped(); } }
  function submit() {
    if (locked || over || !typed) return;
    total++;
    if (+typed === q.ans) {
      correct++; scoreTxt.textContent = `✅ ${correct}`;
      flash("flash-good");
      if (correct % 5 === 0) EN.reward(true, tag);
      next();
    } else {
      wrongs.set(q.fact, q.fact);
      locked = true;
      flash("flash-bad");
      ansEl.textContent = q.ans; ansEl.classList.remove("empty");
      fb.className = "fb bad tt-fb"; fb.textContent = `Đáp án đúng: ${q.fact}`;
      later(next, 800);
    }
  }
  function onKey(e) {
    if (!alive()) return cleanup();
    if (over || e.ctrlKey || e.metaKey || e.altKey) return;
    if (/^\d$/.test(e.key)) { e.preventDefault(); press(e.key); }
    else if (e.key === "Backspace") { e.preventDefault(); back_(); }
    else if (e.key === "Enter") { e.preventDefault(); submit(); }
  }
  function tick() {
    if (!alive()) return cleanup();
    const left_s = sec - (Date.now() - t0) / 1000;
    barFill.style.width = `${Math.max(0, (left_s / sec) * 100)}%`;
    timeTxt.textContent = `⏱ ${Math.max(0, Math.ceil(left_s))}`;
    if (left_s <= 0) finish();
  }
  function finish() {
    if (over) return;
    over = true; cleanup();
    const target = sec / 2.5, pct = Math.min(100, Math.round((correct * 100) / target));
    const prev = T.best[setting], record = correct > 0 && (prev == null || correct > prev);
    if (record) T.best[setting] = correct;
    EN.save();
    EN.recordProg(`math:${g}:times`, pct);
    if (correct > 0) EN.reward(true, tag);
    const acc = total ? Math.round((correct * 100) / total) : 0;
    root.textContent = "";
    root.append(back(), h("section", { class: "card center" },
      h("div", { class: "emoji" }, pct >= 70 ? "🏆" : "💪"),
      h("h2", {}, `${correct} phép tính đúng!`),
      starsLine(pct),
      h("p", {}, `Chính xác ${acc}% (${correct}/${total})`),
      h("p", { class: "muted" }, record ? "🎉 Kỷ lục mới của cách chơi này!" : prev != null ? `Kỷ lục: ${prev} điểm` : ""),
      wrongs.size > 0 && h("div", { class: "tt-wrongs" }, h("h3", {}, "Cần ôn lại"),
        h("div", { class: "chips" }, [...wrongs.values()].map((f) => h("span", { class: "chip" }, f)))),
      h("div", { class: "row center" },
        h("button", { class: "btn good", type: "button", onclick: () => runTimes(root, T) }, "🔁 Chơi lại"),
        h("button", { class: "btn ghost", type: "button", onclick: () => { root.textContent = ""; EN.routes.times(root); } }, "⚙️ Đổi bảng"),
        h("a", { class: "btn ghost", href: "#/games" }, "← Trò chơi"))));
  }

  root.textContent = "";
  root.append(back(),
    h("div", { class: "row between tt-top" }, timeTxt, scoreTxt),
    h("div", { class: "bar tt-bar" }, barFill), card, fb, pad);
  next();
  document.addEventListener("keydown", onKey);
  window.addEventListener("hashchange", cleanup);
  t0 = Date.now();
  iv = setInterval(tick, 100);
}

/* ================= 2) Tập viết ================= */
const TRACE_TABS = [
  ["lower", "Chữ thường", "abcdefghijklmnopqrstuvwxyz".split("")],
  ["upper", "Chữ hoa", "ABCDEFGHIJKLMNOPQRSTUVWXYZ".split("")],
  ["digit", "Số", "0123456789".split("")],
  ["vn", "Chữ có dấu", [..."ăâêôơưđĂÂÊÔƠƯĐ".normalize("NFC")]]
];
const LETTER_NAME = { a: "a", b: "bê", c: "xê", d: "dê", đ: "đê", e: "e", g: "giê", h: "hát", i: "i", k: "ca", l: "e lờ", m: "em mờ", n: "en nờ", o: "o", p: "pê", q: "cu", r: "e rờ", s: "ét xì", t: "tê", u: "u", v: "vê", x: "ích xì", y: "i dài", f: "ép", j: "gi", w: "vê kép", z: "dét", ă: "á", â: "ớ", ê: "ê", ô: "ô", ơ: "ơ", ư: "ư" };
const DIGIT_NAME = ["không", "một", "hai", "ba", "bốn", "năm", "sáu", "bảy", "tám", "chín"];
const spokenName = (ch) => (/\d/.test(ch) ? DIGIT_NAME[+ch] : LETTER_NAME[ch.toLowerCase()] || ch);
const FONT = '800 {fs}px "Baloo 2","Nunito","Arial Rounded MT Bold","Segoe UI",system-ui,sans-serif';

// Vị trí chữ trên khung vuông (đơn vị: cạnh khung = 1)
function traceLayout(ch) {
  const big = ch !== ch.toLowerCase() || /\d/.test(ch);
  return big
    ? { fs: 0.7, base: 0.76, lines: [0.76 - 0.7 * 0.72, 0.76] }
    : { fs: 0.62, base: 0.68, lines: [0.68 - 0.62 * 0.74, 0.68 - 0.62 * 0.53, 0.68] };
}
function drawGlyph(ctx, ch, size, fill, strokeW, strokeColor) {
  const L = traceLayout(ch);
  ctx.font = FONT.replace("{fs}", String(L.fs * size));
  ctx.textAlign = "center"; ctx.textBaseline = "alphabetic";
  ctx.lineJoin = "round";
  if (strokeW) { ctx.lineWidth = strokeW; ctx.strokeStyle = strokeColor; ctx.strokeText(ch, size / 2, L.base * size); }
  ctx.fillStyle = fill;
  ctx.fillText(ch, size / 2, L.base * size);
}
function drawStrokes(ctx, strokes, size, width, color) {
  ctx.lineCap = "round"; ctx.lineJoin = "round"; ctx.lineWidth = width; ctx.strokeStyle = color; ctx.fillStyle = color;
  for (const s of strokes) {
    if (s.length === 1) { ctx.beginPath(); ctx.arc(s[0][0] * size, s[0][1] * size, width / 2, 0, Math.PI * 2); ctx.fill(); continue; }
    ctx.beginPath(); ctx.moveTo(s[0][0] * size, s[0][1] * size);
    for (let i = 1; i < s.length; i++) ctx.lineTo(s[i][0] * size, s[i][1] * size);
    ctx.stroke();
  }
}
const BRUSH = 0.075;

function analyzeTrace(ch, strokes) {
  const N = 160, mk = () => { const c = document.createElement("canvas"); c.width = c.height = N; return c.getContext("2d", { willReadFrequently: true }); };
  const alpha = (ctx) => { const d = ctx.getImageData(0, 0, N, N).data, a = new Uint8Array(N * N); for (let k = 0; k < a.length; k++) a[k] = d[k * 4 + 3]; return a; };
  const gc = mk(); drawGlyph(gc, ch, N, "#000");
  const tc = mk(); drawGlyph(tc, ch, N, "#000", N * (BRUSH + 0.06), "#000");
  const wc = mk(); drawStrokes(wc, strokes, N, N * BRUSH * 1.7, "#000");
  const ic = mk(); drawStrokes(ic, strokes, N, N * BRUSH, "#000");
  return traceScore(alpha(gc), alpha(tc), alpha(wc), alpha(ic));
}

function burst(host) {
  const box = h("div", { class: "burst", "aria-hidden": "true" });
  const em = ["⭐", "🎉", "✨", "🌟", "🎈", "💫"];
  for (let i = 0; i < 16; i++) {
    const a = (i / 16) * Math.PI * 2, r = 90 + Math.random() * 90;
    box.append(h("span", { style: `--dx:${Math.round(Math.cos(a) * r)}px;--dy:${Math.round(Math.sin(a) * r)}px;animation-delay:${Math.round(Math.random() * 120)}ms` }, em[i % em.length]));
  }
  host.append(box);
  return box;
}

EN.routes.trace = (root) => {
  const alive = EN.alive(), g = EN.gradeNo(), progKey = `vi:${g}:trace`;
  const size = Math.round(Math.min(360, window.innerWidth * 0.92));
  const dpr = Math.min(3, window.devicePixelRatio || 1);
  const css = getComputedStyle(document.documentElement);
  const inkColor = css.getPropertyValue("--pri").trim() || "#2f80ed";
  let tab = 0, ch = TRACE_TABS[0][2][0], strokes = [], cur = null, done = false, killer = 0;

  const cv = h("canvas", { class: "tr-canvas", width: Math.round(size * dpr), height: Math.round(size * dpr), role: "img", style: `width:${size}px` });
  const ctx = cv.getContext("2d");
  const fb = h("div", { class: "fb tr-fb", "aria-live": "polite" });
  const wrap = h("div", { class: "tr-wrap" }, cv);
  const counter = h("p", { class: "muted center" });
  const checkBtn = h("button", { class: "btn good", type: "button", onclick: check }, "✔ Kiểm tra");
  const nextBtn = h("button", { class: "btn good", type: "button", hidden: true, onclick: () => step(1) }, "Chữ tiếp theo ➜");
  const tabBtns = TRACE_TABS.map(([, name], i) => chip(name, i === 0, () => { tab = i; ch = pick(); load(); syncTabs(); }));
  const list = () => TRACE_TABS[tab][2];
  const pick = () => list()[0];
  const syncTabs = () => tabBtns.forEach((b, i) => b.setAttribute("aria-pressed", String(i === tab)));

  function redraw() {
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    ctx.clearRect(0, 0, size, size);
    const L = traceLayout(ch);
    ctx.save();
    ctx.setLineDash([6, 6]); ctx.lineWidth = 1.5; ctx.strokeStyle = "rgba(120,150,180,.55)";
    for (const y of L.lines) { ctx.beginPath(); ctx.moveTo(8, y * size); ctx.lineTo(size - 8, y * size); ctx.stroke(); }
    ctx.restore();
    drawGlyph(ctx, ch, size, "rgba(120,160,200,.32)");
    drawStrokes(ctx, strokes, size, Math.max(14, size * BRUSH), inkColor);
  }
  function load() {
    strokes = []; cur = null; done = false;
    cv.setAttribute("aria-label", `Khung tập viết chữ ${ch}`);
    fb.className = "fb tr-fb"; fb.textContent = "";
    checkBtn.hidden = false; nextBtn.hidden = true;
    const c = EN.S.prog[progKey];
    counter.textContent = c ? `Em đã tô đúng ${c.n} chữ. Cố lên!` : "Tô theo nét mờ bằng ngón tay (hoặc chuột) nhé!";
    redraw();
  }
  function step(d) {
    const l = list();
    ch = l[(l.indexOf(ch) + d + l.length) % l.length];
    load();
  }
  function other() {
    const l = list();
    if (l.length < 2) return;
    let n;
    do { n = l[Math.floor(Math.random() * l.length)]; } while (n === ch);
    ch = n; load();
  }
  function check() {
    if (done) return;
    fb.className = "fb bad tr-fb";
    if (!strokes.length) { fb.textContent = "Hãy tô lên chữ trước nhé!"; return; }
    const r = analyzeTrace(ch, strokes);
    if (r.cover >= 0.55 && r.stray <= 0.4) {
      done = true;
      fb.className = "fb good tr-fb"; fb.textContent = "🎉 Giỏi lắm! Em tô rất đẹp!";
      checkBtn.hidden = true; nextBtn.hidden = false; nextBtn.focus();
      const b = burst(wrap);
      clearTimeout(killer); killer = setTimeout(() => b.remove(), 1600);
      EN.reward(true, `vi:${g}:trace`);
      EN.recordProg(progKey, 100);
      counter.textContent = `Em đã tô đúng ${EN.S.prog[progKey].n} chữ. Cố lên!`;
    } else {
      fb.textContent = r.cover < 0.55 ? "Tô theo nét mờ nhé! Còn thiếu một vài nét, em tô thêm nào." : "Tô theo nét mờ nhé! Đừng tô ra ngoài chữ nhiều quá.";
    }
  }

  const pos = (e) => { const r = cv.getBoundingClientRect(); return [(e.clientX - r.left) / r.width, (e.clientY - r.top) / r.height]; };
  const seg = (a, b) => {
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    drawStrokes(ctx, [[a, b]], size, Math.max(14, size * BRUSH), inkColor);
  };
  cv.addEventListener("pointerdown", (e) => {
    if (done || (e.pointerType === "mouse" && e.button !== 0)) return;
    e.preventDefault();
    try { cv.setPointerCapture(e.pointerId); } catch (x) { /* bỏ qua */ }
    cur = [pos(e)]; strokes.push(cur);
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    drawStrokes(ctx, [cur], size, Math.max(14, size * BRUSH), inkColor);
  });
  cv.addEventListener("pointermove", (e) => {
    if (!cur) return;
    e.preventDefault();
    const evs = e.getCoalescedEvents ? e.getCoalescedEvents() : [];
    for (const ev of evs.length ? evs : [e]) {
      const p = pos(ev), last = cur[cur.length - 1];
      cur.push(p); seg(last, p);
    }
  });
  const end = () => { cur = null; };
  cv.addEventListener("pointerup", end);
  cv.addEventListener("pointercancel", end);
  cv.addEventListener("contextmenu", (e) => e.preventDefault());

  root.append(back(), h("h2", {}, "✍️ Tập viết"),
    h("div", { class: "chips tr-tabs", role: "group", "aria-label": "Loại chữ" }, tabBtns),
    h("section", { class: "card tr-card" }, wrap, fb,
      h("div", { class: "row center" },
        h("button", { class: "btn ghost", type: "button", "aria-label": "Chữ trước", onclick: () => step(-1) }, "◀"),
        h("button", { class: "btn ghost", type: "button", onclick: other }, "🎲 Chữ khác"),
        h("button", { class: "btn ghost", type: "button", "aria-label": "Chữ sau", onclick: () => step(1) }, "▶")),
      h("div", { class: "row center" },
        h("button", { class: "btn ghost", type: "button", onclick: () => { if (alive()) load(); } }, "🧽 Xoá"),
        h("button", { class: "btn ghost", type: "button", onclick: () => EN.say(spokenName(ch), { lang: "vi" }) }, "🔊 Nghe"),
        checkBtn, nextBtn),
      counter));
  load();
};

/* ================= 3) Nghe chính tả ================= */
const SESSION = 5;
let lastSrc = null;

function viSentences(grade) {
  const lo = grade === 1 ? 3 : 4, hi = grade === 1 ? 8 : 14, seen = new Set(), out = [];
  for (const t of EN.topicsOf("vi", grade || 3)) {
    if (t.kind !== "read") continue;
    for (const p of t.passages || [])
      for (const s of splitSentences(p.text)) {
        const n = tokens(s).length, k = s.toLowerCase();
        if (n >= lo && n <= hi && !seen.has(k)) { seen.add(k); out.push({ text: s }); }
      }
  }
  return out;
}
function enSentences() {
  const seen = new Set(), out = [];
  for (const w of EN.words(EN.S.level)) {
    if (!w.ex) continue;
    const n = tokens(w.ex).length, k = w.ex.toLowerCase();
    if (n >= 2 && n <= 16 && !seen.has(k)) { seen.add(k); out.push({ text: w.ex, vi: w.exVi || "" }); }
  }
  return out;
}

EN.routes.dictation = (root) => {
  const g = EN.gradeNo(), hasSpeech = "speechSynthesis" in window;
  if (!lastSrc) lastSrc = g ? "vi" : "en";
  const box = h("div");
  const chips = h("div", { class: "chips", role: "group", "aria-label": "Chọn ngôn ngữ" });
  let src = lastSrc, qs = [], idx = 0, res = [];

  const tag = () => (src === "vi" ? `vi:${g}:dictation` : `en:${EN.S.level}:dictation`);
  const speak = (s, slow) => EN.say(s.text, { slow, lang: src === "vi" ? "vi" : undefined });

  function drawChips() {
    chips.textContent = "";
    [["vi", "Tiếng Việt"], ["en", "Tiếng Anh"]].forEach(([v, t]) =>
      chips.append(chip(t, src === v, () => { if (src !== v) { src = lastSrc = v; EN.stopSpeech(); start(); } })));
  }
  function start() {
    drawChips();
    const pool = EN.shuffle(src === "vi" ? viSentences(g) : enSentences());
    qs = pool.slice(0, SESSION); idx = 0; res = [];
    if (!qs.length) {
      box.textContent = "";
      box.append(h("section", { class: "card center" }, h("div", { class: "emoji" }, "🙂"), h("p", {}, "Chưa có câu nào để luyện ở phần này. Hãy thử chọn ngôn ngữ khác nhé!")));
      return;
    }
    show();
  }

  function show() {
    const s = qs[idx];
    let checked = false;
    const hintBox = h("div", { class: "hint-box", hidden: true, "aria-live": "polite" });
    const out = h("div", { "aria-live": "polite" });
    const input = h("textarea", { class: "input area dict-in", rows: "3", autocapitalize: "none", autocomplete: "off", autocorrect: "off", spellcheck: "false",
      lang: src === "vi" ? "vi" : "en", placeholder: "Gõ câu em vừa nghe…", "aria-label": "Câu em nghe được", onkeydown: (e) => {
        if (e.key === "Enter" && !e.shiftKey) { e.preventDefault(); check(); }
      } });
    const checkBtn = h("button", { class: "btn good", type: "button", onclick: check }, "✔ Kiểm tra");

    function hint() {
      const words = tokens(s.text), first = words[0] ? words[0].raw : "";
      hintBox.hidden = false; hintBox.textContent = "";
      hintBox.append(h("div", {}, `Câu có ${words.length} từ, từ đầu tiên là “${first}”.`));
      if (s.vi) hintBox.append(h("div", { class: "muted" }, `Nghĩa: ${s.vi}`));
    }
    function check() {
      if (checked) return;
      if (!input.value.trim()) { EN.toast("Hãy gõ câu em nghe được nhé"); input.focus(); return; }
      checked = true; input.disabled = true; checkBtn.hidden = true;
      const r = checkDictation(s.text, input.value);
      const good = r.pct >= 85;
      res.push({ text: s.text, pct: r.pct });
      EN.reward(good, tag());
      const last = idx + 1 >= qs.length;
      out.textContent = "";
      out.append(h("div", { class: "dict-res" }, r.ops.map((o) => {
        if (o.t === "ok") return h("span", { class: "dw ok" }, h("b", {}, r.t[o.j].raw));
        if (o.t === "sub") return h("span", { class: "dw bad", title: "Sai" }, h("b", {}, r.t[o.j].raw), h("small", {}, r.e[o.i].raw));
        if (o.t === "miss") return h("span", { class: "dw bad", title: "Thiếu từ" }, h("b", {}, "…"), h("small", {}, r.e[o.i].raw));
        return h("span", { class: "dw extra", title: "Thừa từ" }, h("b", {}, r.t[o.j].raw));
      })),
        h("div", { class: "fb " + (good ? "good" : "bad") }, `${good ? "🎉 Giỏi lắm!" : "Cố lên nhé!"} Đúng ${r.ok}/${r.e.length} từ (${r.pct}%).`),
        h("p", { class: "muted" }, "Xanh: đúng · đỏ: sai (từ đúng viết bên dưới) · gạch ngang: thừa từ"),
        h("div", { class: "row center" },
          h("button", { class: "btn ghost", type: "button", onclick: () => speak(s, false) }, "🔊 Nghe lại"),
          h("button", { class: "btn good", type: "button", onclick: last ? finish : () => { idx++; show(); } }, last ? "Xem kết quả" : "Câu tiếp ➜")));
      out.querySelector(".btn.good").focus();
    }

    box.textContent = "";
    box.append(h("div", { class: "row between" }, h("b", {}, `Câu ${idx + 1}/${qs.length}`), h("span", { class: "muted" }, src === "vi" ? "Tiếng Việt" : "Tiếng Anh")),
      EN.progressBar(idx, qs.length),
      h("section", { class: "card" },
        hasSpeech
          ? h("div", { class: "row center" },
            h("button", { class: "btn dict-play", type: "button", onclick: () => speak(s, false) }, "🔊 Nghe"),
            h("button", { class: "btn ghost", type: "button", onclick: () => speak(s, true) }, "🐢 Chậm"),
            h("button", { class: "btn ghost", type: "button", onclick: hint }, "💡 Gợi ý"))
          : h("div", {},
            h("p", { class: "hint-box" }, "Thiết bị này chưa hỗ trợ đọc thành tiếng, nên em hãy chép lại câu dưới đây nhé."),
            h("p", { class: "qtext" }, s.text),
            s.vi && h("p", { class: "muted center" }, s.vi)),
        hintBox, input, h("div", { class: "row center" }, checkBtn), out));
    if (hasSpeech) speak(s, false);
    input.focus({ preventScroll: true });
  }

  function finish() {
    const avg = Math.round(res.reduce((a, r) => a + r.pct, 0) / res.length);
    EN.recordProg(tag(), avg);
    box.textContent = "";
    box.append(h("section", { class: "card center" },
      h("div", { class: "emoji" }, avg >= 85 ? "🏆" : "💪"),
      h("h2", {}, `Đúng trung bình ${avg}%`), starsLine(avg),
      h("div", { class: "list" }, res.map((r) => h("div", { class: "item" }, h("b", {}, `${r.pct}%`), r.text))),
      h("div", { class: "row center" },
        h("button", { class: "btn good", type: "button", onclick: start }, "🔁 Chơi lại"),
        h("a", { class: "btn ghost", href: "#/games" }, "← Trò chơi"))));
  }

  root.append(back(), h("h2", {}, "🎧 Luyện nghe chính tả"), chips, box);
  start();
};
})();
