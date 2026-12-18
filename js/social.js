/* Phụ huynh, cửa hàng, bảng xếp hạng, chuyển dữ liệu giữa các thiết bị (không máy chủ) */
(function () {
const { h } = EN;

/* ================= Hàm thuần (dễ kiểm thử) ================= */
const WEEKDAY = ["CN", "T2", "T3", "T4", "T5", "T6", "T7"];
const parseDay = (s) => new Date(s + "T00:00:00");
const lastDays = (n = 7, now = new Date()) => {
  const out = [];
  for (let k = n - 1; k >= 0; k--) { const d = new Date(now); d.setDate(d.getDate() - k); out.push(EN.dateStr(d)); }
  return out;
};
const num = (v) => (Number.isFinite(+v) && +v > 0 ? +v : 0);

// Chuỗi ngày hiệu lực: chuỗi đã lưu chỉ còn giá trị nếu học hôm nay hoặc hôm qua
const liveStreak = (S, now = new Date()) => {
  const y = new Date(now); y.setDate(y.getDate() - 1);
  return S.last === EN.dateStr(now) || S.last === EN.dateStr(y) ? num(S.streak) : 0;
};

const summarize = (S, days) => {
  const r = { ms: 0, n: 0, ok: 0, studied: 0, per: [], by: {} };
  for (const d of days) {
    const lg = (S.log && S.log[d]) || {};
    const n = num(lg.n), ms = num(lg.ms);
    r.per.push({ d, n, ms });
    r.ms += ms; r.n += n; r.ok += Math.min(num(lg.ok), n);
    if (n > 0) r.studied++;
    for (const [k, v] of Object.entries(lg.by || {})) r.by[k] = (r.by[k] || 0) + num(v);
  }
  r.acc = r.n ? Math.round((100 * r.ok) / r.n) : null;
  return r;
};

// Chủ đề đã làm từ 5 câu trở lên, kèm tỉ lệ đúng
const topicStats = (weak, accept = () => true) => {
  const out = [];
  for (const [tag, w] of Object.entries(weak || {})) {
    const n = num(w && w.n), ok = Math.min(num(w && w.ok), n);
    if (n >= 5 && accept(tag)) out.push({ tag, n, ok, acc: Math.round((100 * ok) / n) });
  }
  return out;
};
const weakest = (weak, k = 5, accept) =>
  topicStats(weak, accept).filter((t) => t.acc < 90).sort((a, b) => a.acc - b.acc || b.n - a.n).slice(0, k);
const strongest = (weak, k = 3, accept) => {
  const skip = new Set(weakest(weak, 5, accept).map((t) => t.tag));
  return topicStats(weak, accept).filter((t) => !skip.has(t.tag)).sort((a, b) => b.acc - a.acc || b.n - a.n).slice(0, k);
};

// learners: [{id, name, avatar, data}]; mode "week" | "all"
const rank = (learners, mode, days) =>
  learners.map((l) => {
    const S = l.data || {};
    const points = mode === "week" ? days.reduce((s, d) => s + num(S.log && S.log[d] && S.log[d].xp), 0) : num(S.xp);
    return { id: l.id, name: l.name, avatar: l.avatar, frame: S.frame || "", points, streak: liveStreak(S), stars: num(S.stars) };
  }).sort((a, b) => b.points - a.points || b.stars - a.stars || a.name.localeCompare(b.name, "vi"));

/* ================= Tên chủ đề & môn ================= */
const ENGLISH_CTX = ["en", "english", "flash", "quiz", "listen", "speak", "dialogues", "dialogue", "words"];
const OTHER_NAMES = { daily: "Thử thách", exam: "Kiểm tra", mistakes: "Ôn câu sai", times: "Bảng cửu chương", trace: "Tập viết", dictation: "Chính tả", homework: "Bài của cô" };
const SG_COLOR = { en: "#2f80ed", math: "#f08a00", vi: "#0fa968", tnxh: "#7cb342", kh: "#9c5cf5", lsdl: "#d9534f", tin: "#14b8c4", homework: "#e0589a", other: "#8a9bab" };
const subjGroup = (k) => (ENGLISH_CTX.includes(k) ? "en" : k === "homework" ? "homework" : EN.SUBJ && EN.SUBJ[k] ? k : "other");
const subjLabel = (k) => (k === "en" ? ["🗣️", "Tiếng Anh"] : k === "homework" ? ["📥", "Bài của cô"] : k === "other" ? ["🧩", "Khác"] : [EN.SUBJ[k].icon, EN.SUBJ[k].name]);
const subjName = (k) => {
  if (ENGLISH_CTX.includes(k)) return "Tiếng Anh";
  if (EN.SUBJ && EN.SUBJ[k]) return EN.SUBJ[k].name;
  return OTHER_NAMES[k] || String(k || "Môn khác");
};

// Trả về null nếu chủ đề không còn tồn tại
const topicInfo = (tag) => {
  try {
    const p = String(tag).split(":"), id = p.slice(2).join(":");
    if (p[0] === "en") {
      const lv = EN.levels.find((l) => l.id === p[1]), t = lv && lv.topics.find((x) => x.id === id);
      return t ? { icon: "🗣️", subj: "Tiếng Anh", name: t.name } : null;
    }
    const meta = EN.SUBJ && EN.SUBJ[p[0]];
    if (!meta) return null;
    const t = EN.topicsOf(p[0], +p[1]).find((x) => x.id === id);
    return t ? { icon: meta.icon, subj: `${meta.name} · Lớp ${p[1]}`, name: t.name } : null;
  } catch (e) { return null; }
};

const fmtMin = (ms) => (ms > 0 ? Math.max(1, Math.round(ms / 60000)) : 0);

/* ================= Mã chuyển dữ liệu ================= */
const MAX_IN = 5 * 1024 * 1024, MAX_OUT = 20 * 1024 * 1024;
const fail = (msg) => Object.assign(new Error(msg), { vi: msg });

const toB64u = (bytes) => {
  let s = "";
  for (let i = 0; i < bytes.length; i += 0x8000) s += String.fromCharCode.apply(null, bytes.subarray(i, i + 0x8000));
  return btoa(s).replace(/\+/g, "-").replace(/\//g, "_").replace(/=+$/, "");
};
const fromB64u = (str) => {
  let s = str.replace(/\s+/g, "");
  if (!/^[A-Za-z0-9_\-=]*$/.test(s)) throw fail("Mã chuyển có ký tự lạ, hãy sao chép lại đầy đủ");
  s = s.replace(/-/g, "+").replace(/_/g, "/");
  while (s.length % 4) s += "=";
  const bin = atob(s), out = new Uint8Array(bin.length);
  for (let i = 0; i < bin.length; i++) out[i] = bin.charCodeAt(i);
  return out;
};
const readAll = async (stream, cap) => {
  const rd = stream.getReader(), parts = [];
  let total = 0;
  for (;;) {
    const { done, value } = await rd.read();
    if (done) break;
    total += value.length;
    if (total > cap) { rd.cancel().catch(() => {}); throw fail("Dữ liệu quá lớn"); }
    parts.push(value);
  }
  const out = new Uint8Array(total);
  let o = 0;
  for (const p of parts) { out.set(p, o); o += p.length; }
  return out;
};
const pipeBytes = (bytes, tf, cap) => readAll(new Blob([bytes]).stream().pipeThrough(tf), cap);

const encodeBundle = async (bundle) => {
  const bytes = new TextEncoder().encode(JSON.stringify(bundle));
  if (typeof CompressionStream !== "undefined") {
    try { return "HV2:" + toB64u(await pipeBytes(bytes, new CompressionStream("gzip"), MAX_OUT)); } catch (e) { /* dùng bản không nén */ }
  }
  return "HV2P:" + toB64u(bytes);
};

const clean = (o, i, hint) => {
  if (!o || typeof o !== "object" || Array.isArray(o)) throw fail("Dữ liệu không đúng định dạng");
  const data = o.data;
  if (!data || typeof data !== "object" || Array.isArray(data)) throw fail("Dữ liệu của một bạn bị hỏng");
  let name = typeof o.name === "string" ? o.name.trim().slice(0, 20) : "";
  if (!name) name = (hint || "").slice(0, 20) || `Người học ${i + 1}`;
  const avatar = typeof o.avatar === "string" && o.avatar.trim() ? [...o.avatar.trim()].slice(0, 4).join("") : "🐶";
  return { name, avatar, data };
};

// Chấp nhận: mã HV2:, mã HV2P:, JSON gói v2, hoặc tệp sao lưu cũ của một người học (có "srs")
const decodeInput = async (text, fileName = "") => {
  const t = String(text || "").trim();
  if (!t) throw fail("Chưa có dữ liệu để nhập");
  if (t.length > MAX_IN) throw fail("Dữ liệu quá lớn (tối đa 5 MB)");
  let json;
  if (/^HV2P:/i.test(t)) json = new TextDecoder().decode(fromB64u(t.slice(5)));
  else if (/^HV2:/i.test(t)) {
    if (typeof DecompressionStream === "undefined") throw fail("Trình duyệt này chưa mở được mã nén, hãy dùng tệp .json");
    let raw;
    try { raw = await pipeBytes(fromB64u(t.slice(4)), new DecompressionStream("gzip"), MAX_OUT); }
    catch (e) { throw e.vi ? e : fail("Mã chuyển không hợp lệ hoặc bị cắt thiếu"); }
    json = new TextDecoder().decode(raw);
  } else if (t[0] === "{") json = t;
  else throw fail("Mã chuyển không hợp lệ (phải bắt đầu bằng HV2:)");
  let o;
  try { o = JSON.parse(json); } catch (e) { throw fail("Dữ liệu bị hỏng, không đọc được"); }
  if (o && o.v === 2 && Array.isArray(o.profiles)) {
    if (!o.profiles.length) throw fail("Không có người học nào trong dữ liệu");
    return o.profiles.slice(0, 50).map((p, i) => clean(p, i));
  }
  if (o && typeof o === "object" && o.srs && typeof o.srs === "object") {
    const m = /^hoc-tieng-anh-(.+?)-\d{4}-\d{2}-\d{2}/.exec(fileName);
    return [clean({ name: m ? m[1] : "", avatar: "🐶", data: o }, 0)];
  }
  throw fail("Không nhận ra dữ liệu này");
};

EN.social = { lastDays, summarize, topicStats, weakest, strongest, rank, liveStreak, encodeBundle, decodeInput, topicInfo };

/* ================= Phụ huynh ================= */
const PIN_KEY = "hoc-vui-parent-pin";
const getPin = () => { try { return localStorage.getItem(PIN_KEY) || ""; } catch (e) { return ""; } };
const weakHash = (s) => {
  let a = 5381, b = 52711;
  for (let i = 0; i < s.length; i++) { a = (a * 33) ^ s.charCodeAt(i); b = (b * 31 + s.charCodeAt(i)) >>> 0; }
  return (a >>> 0).toString(16).padStart(8, "0") + b.toString(16).padStart(8, "0");
};
const hashPin = async (pin) => {
  const s = "hoc-vui:" + pin;
  try {
    if (window.crypto && crypto.subtle) {
      const d = await crypto.subtle.digest("SHA-256", new TextEncoder().encode(s));
      return [...new Uint8Array(d)].map((x) => x.toString(16).padStart(2, "0")).join("");
    }
  } catch (e) { /* dùng bản băm đơn giản */ }
  return "f:" + weakHash(s);
};
const checkPin = async (pin) => {
  const stored = getPin();
  if (!stored) return false;
  if (stored.startsWith("f:")) return stored === "f:" + weakHash("hoc-vui:" + pin);
  return stored === (await hashPin(pin));
};
const savePin = async (pin) => {
  try { localStorage.setItem(PIN_KEY, await hashPin(pin)); return true; } catch (e) { return false; }
};

// Bàn phím số; onDone(pin, api) được gọi khi đủ 4 số
const keypad = ({ title, sub, onDone, extra, guard }) => {
  let val = "";
  const dots = [0, 1, 2, 3].map(() => h("span", { class: "pin-dot" }));
  const err = h("p", { class: "pin-err", role: "alert" });
  const info = h("span", { class: "sr-only", "aria-live": "polite" });
  const draw = () => { dots.forEach((d, i) => d.classList.toggle("on", i < val.length)); info.textContent = `Đã nhập ${val.length} trên 4 số`; };
  const api = { error: (m) => { err.textContent = m; err.classList.remove("shake"); void err.offsetWidth; err.classList.add("shake"); }, reset: () => { val = ""; draw(); } };
  const press = (k) => {
    const g = guard && guard();
    if (g) { api.error(g); return; }
    err.textContent = "";
    if (k === "back") val = val.slice(0, -1);
    else if (k === "clear") val = "";
    else if (val.length < 4) val += k;
    draw();
    if (val.length === 4) { const v = val; setTimeout(() => onDone(v, api), 120); }
  };
  const key = (label, k, aria) => h("button", { class: "pin-key", type: "button", "aria-label": aria, onclick: () => press(k) }, label);
  const el = h("section", { class: "card pin-wrap" },
    h("h2", {}, title), sub && h("p", { class: "muted" }, sub),
    h("div", { class: "pin-dots", "aria-hidden": "true" }, dots), info, err,
    h("div", { class: "pin-pad" },
      ["1", "2", "3", "4", "5", "6", "7", "8", "9"].map((n) => key(n, n, `Số ${n}`)),
      key("C", "clear", "Xoá hết"), key("0", "0", "Số 0"), key("⌫", "back", "Xoá số cuối")),
    extra);
  const alive = EN.alive();
  const onKey = (e) => {
    if (!el.isConnected || !alive()) { document.removeEventListener("keydown", onKey); return; }
    if (/^(INPUT|TEXTAREA|SELECT)$/.test((e.target || {}).tagName || "")) return;
    if (/^\d$/.test(e.key)) press(e.key);
    else if (e.key === "Backspace") press("back");
  };
  document.addEventListener("keydown", onKey);
  draw();
  return el;
};

const barRow = (label, pct, cls) => h("div", { class: "rp-bar", role: "img", "aria-label": `${label}: ${pct}%` }, h("i", { class: cls, style: `width:${pct}%` }));

EN.routes.parent = (root) => {
  const alive = EN.alive();
  const box = h("div");
  root.append(h("a", { class: "back", href: "#/more" }, "← Thêm"), box);
  let viewId = EN.profiles.active, fails = 0, lockUntil = 0;

  // Tạo mã PIN mới (nhập hai lần)
  const setup = (title, done) => {
    const step1 = () => {
      box.textContent = "";
      box.append(keypad({ title, sub: "Chọn mã gồm 4 chữ số. Chỉ người lớn biết mã này.", onDone: (p1) => { if (alive()) step2(p1); } }));
    };
    const step2 = (p1) => {
      box.textContent = "";
      box.append(keypad({ title: "Nhập lại mã PIN", sub: "Gõ lại mã vừa chọn để xác nhận.", onDone: async (p2, api) => {
        if (!alive()) return;
        if (p1 !== p2) { EN.toast("Hai mã chưa giống nhau, thử lại nhé"); step1(); return; }
        if (await savePin(p1)) { EN.toast("✅ Đã lưu mã PIN"); done(); }
        else { api.error("Không lưu được mã PIN trên thiết bị này"); api.reset(); }
      } }));
    };
    step1();
  };

  const lock = () => {
    box.textContent = "";
    box.append(keypad({
      title: "👪 Khu vực phụ huynh", sub: "Nhập mã PIN 4 số để xem báo cáo học tập.",
      guard: () => (Date.now() < lockUntil ? `Nhập sai nhiều lần. Thử lại sau ${Math.ceil((lockUntil - Date.now()) / 1000)} giây` : ""),
      onDone: async (pin, api) => {
        const ok = await checkPin(pin);
        if (!alive()) return;
        if (ok) { fails = 0; report(); return; }
        api.reset();
        if (++fails >= 5) { fails = 0; lockUntil = Date.now() + 30000; api.error("Nhập sai nhiều lần. Hãy chờ 30 giây"); }
        else api.error("Sai mã PIN, thử lại nhé");
      },
      extra: h("button", { class: "btn ghost", type: "button", onclick: forgot }, "Quên mã PIN?")
    }));
  };

  const forgot = () => {
    const a = 12 + Math.floor(Math.random() * 87), b = 12 + Math.floor(Math.random() * 87);
    const ans = h("input", { class: "input", type: "text", inputmode: "numeric", autocomplete: "off", "aria-label": "Kết quả phép nhân" });
    const msg = h("p", { class: "pin-err", role: "alert" });
    const check = () => {
      if (ans.value.trim() === String(a * b)) setup("Tạo mã PIN mới", report);
      else { msg.textContent = "Chưa đúng, hãy thử lại"; ans.select(); }
    };
    box.textContent = "";
    box.append(h("section", { class: "card pin-wrap" },
      h("h2", {}, "Quên mã PIN?"),
      h("p", { class: "muted" }, "Trả lời phép tính dành cho người lớn để đặt lại mã PIN:"),
      h("p", { class: "qtext" }, `${a} × ${b} = ?`),
      h("div", { class: "row center" }, ans), msg,
      h("div", { class: "row center" },
        h("button", { class: "btn", type: "button", onclick: check }, "Xác nhận"),
        h("button", { class: "btn ghost", type: "button", onclick: lock }, "Quay lại"))));
    ans.addEventListener("keydown", (e) => { if (e.key === "Enter") check(); });
    ans.focus();
  };

  function report() {
    box.textContent = "";
    const list = EN.profiles.list;
    if (!list.some((p) => p.id === viewId)) viewId = EN.profiles.active;
    const prof = list.find((p) => p.id === viewId) || EN.profile();
    const S = EN.peek(prof.id), mine = prof.id === EN.profiles.active;
    const days = lastDays(7), sum = summarize(S, days), today = days[days.length - 1];

    box.append(h("h2", {}, "👪 Báo cáo học tập"));
    if (list.length > 1) box.append(h("label", { class: "field" }, h("span", {}, "Người học"),
      h("select", { class: "input", "aria-label": "Chọn người học", onchange: (e) => { viewId = e.target.value; report(); } },
        list.map((p) => h("option", { value: p.id, selected: p.id === prof.id }, `${p.avatar} ${p.name}`)))));
    else box.append(h("p", { class: "muted" }, `${prof.avatar} ${prof.name} · 7 ngày gần nhất`));

    const stat = (icon, val, label) => h("div", { class: "stat" }, h("div", { class: "emoji" }, icon), h("b", {}, String(val)), h("small", {}, label));
    box.append(h("div", { class: "grid sum" },
      stat("⏱️", `${fmtMin(sum.ms)} phút`, "Thời gian học"), stat("❓", sum.n, "Câu đã làm"),
      stat("🎯", sum.acc == null ? "–" : `${sum.acc}%`, "Tỉ lệ đúng"), stat("📅", `${sum.studied}/7`, "Ngày có học"),
      stat("🔥", liveStreak(S), "Chuỗi ngày")));

    const max = Math.max(1, ...sum.per.map((x) => x.n));
    box.append(h("h3", {}, "7 ngày gần đây"),
      h("div", { class: "card chart rp", role: "img", "aria-label": "Số câu đã làm mỗi ngày: " + sum.per.map((x) => `${x.d.slice(5)}: ${x.n}`).join(", ") },
        sum.per.map((x) => h("div", { class: "col", title: `${x.d}: ${x.n} câu, ${fmtMin(x.ms)} phút` },
          h("small", { class: "v" }, x.n ? String(x.n) : ""),
          h("div", { class: "track" }, h("i", { class: (x.d === today ? "today " : "") + (x.n ? "on" : ""), style: `height:${x.n ? Math.max(6, (x.n / max) * 100) : 3}%` })),
          h("small", { class: x.d === today ? "d now" : "d" }, WEEKDAY[parseDay(x.d).getDay()]),
          h("small", { class: "m" }, x.ms ? `${fmtMin(x.ms)}p` : "–")))),
      h("p", { class: "muted" }, "Số trên cột là số câu; dòng dưới cùng là số phút học mỗi ngày."));

    // Theo môn học
    const groups = {};
    for (const [k, v] of Object.entries(sum.by)) groups[subjGroup(k)] = (groups[subjGroup(k)] || 0) + v;
    const gl = Object.entries(groups).filter(([, v]) => v > 0).sort((a, b) => b[1] - a[1]);
    const tot = gl.reduce((s, x) => s + x[1], 0);
    box.append(h("h3", {}, "Theo môn học"), h("section", { class: "card" }, gl.length ? [
      h("div", { class: "stack", role: "img", "aria-label": gl.map(([k, v]) => `${subjLabel(k)[1]} ${v} câu`).join(", ") },
        gl.map(([k, v]) => h("i", { style: `width:${(100 * v) / tot}%;background:${SG_COLOR[k]}` }))),
      h("ul", { class: "legend" }, gl.map(([k, v]) => h("li", {},
        h("span", { class: "sw", style: `background:${SG_COLOR[k]}` }), h("span", { class: "grow" }, `${subjLabel(k)[0]} ${subjLabel(k)[1]}`),
        h("b", {}, `${v} câu`), h("small", {}, `${Math.round((100 * v) / tot)}%`))))
    ] : h("p", { class: "muted" }, "Tuần này chưa có câu nào được làm.")));

    // Chủ đề yếu / mạnh
    const known = (tag) => !!topicInfo(tag);
    const weak = weakest(S.weak, 5, known), strong = strongest(S.weak, 3, known);
    const row = (t) => {
      const i = topicInfo(t.tag);
      return h("div", { class: "rp-row" }, h("span", { class: "ticon" }, i.icon),
        h("div", { class: "tbody grow" }, h("b", {}, i.name), h("small", {}, `${i.subj} · ${t.ok}/${t.n} câu đúng`), barRow(i.name, t.acc, t.acc >= 70 ? "good" : "bad")),
        h("b", { class: "rp-pct " + (t.acc >= 70 ? "good" : "bad") }, `${t.acc}%`));
    };
    box.append(h("h3", {}, "Cần luyện thêm"), h("section", { class: "card" },
      weak.length ? weak.map(row) : h("p", { class: "muted" }, "Chưa có chủ đề nào cần luyện thêm (cần làm từ 5 câu mỗi chủ đề để thống kê). 🎉")),
      h("h3", {}, "Điểm mạnh"), h("section", { class: "card" },
      strong.length ? strong.map(row) : h("p", { class: "muted" }, "Chưa đủ dữ liệu. Hãy luyện thêm nhé!")));

    // Kiểm tra & thử thách
    const exams = (Array.isArray(S.exams) ? S.exams : []).slice(-5).reverse();
    box.append(h("h3", {}, "Kết quả kiểm tra"), h("section", { class: "card" },
      exams.length ? exams.map((e) => h("div", { class: "rp-row" },
        h("div", { class: "tbody grow" }, h("b", {}, `${subjName(e.subj)}${e.part ? " · " + ({ hk1: "Học kì 1", hk2: "Học kì 2", all: "Cả năm" }[e.part] || e.part) : ""}`), h("small", {}, `${e.date || ""}${e.n ? ` · ${e.n} câu` : ""}`)),
        h("b", { class: "rp-pct " + (num(e.score) >= 5 ? "good" : "bad") }, `${num(e.score)}/10`)))
        : h("p", { class: "muted" }, "Chưa có bài kiểm tra nào."),
      h("p", {}, `🎯 Thử thách hằng ngày đã hoàn thành: `, h("b", {}, String(num(S.daily && S.daily.done))))));

    // Điều khiển
    const goal = h("input", { class: "input", type: "number", min: "1", max: "200", inputmode: "numeric", value: String(num(EN.S.set.goal) || 10), "aria-label": "Mục tiêu mỗi ngày" });
    box.append(h("h3", {}, "Điều khiển của phụ huynh"), h("section", { class: "card" },
      mine ? [
        h("label", { class: "field" }, h("span", {}, "Mục tiêu mỗi ngày (số lượt luyện, 1–200)"), goal),
        h("div", { class: "row" }, h("button", { class: "btn", type: "button", onclick: () => {
          const v = Math.round(+goal.value);
          if (!(v >= 1 && v <= 200)) { EN.toast("Hãy nhập số từ 1 đến 200"); goal.focus(); return; }
          EN.S.set.goal = v; EN.save(); EN.toast("✅ Đã lưu mục tiêu"); } }, "Lưu mục tiêu"))
      ] : h("p", { class: "muted" }, `Muốn chỉnh mục tiêu hoặc xoá nhật ký của ${prof.name}, hãy chuyển sang người học này trước.`),
      h("div", { class: "row" },
        h("button", { class: "btn ghost", type: "button", onclick: () => setup("Đổi mã PIN", () => alive() && report()) }, "🔑 Đổi mã PIN"),
        mine && h("button", { class: "btn bad", type: "button", onclick: () => {
          if (!confirm(`Xoá nhật ký học tập và thống kê chủ đề của ${prof.name}? Sao, XP và huy hiệu vẫn được giữ.`)) return;
          EN.S.log = {}; EN.S.weak = {}; EN.save(); EN.toast("Đã xoá nhật ký"); report();
        } }, "🗑️ Xoá nhật ký"))));
  }

  if (getPin()) lock();
  else setup("Tạo mã PIN cho phụ huynh", report);
};

/* ================= Cửa hàng ================= */
const SHOP_AVATARS = [
  ["av-trex", "🦖", "Khủng long", 30], ["av-butterfly", "🦋", "Bướm xinh", 40], ["av-dolphin", "🐬", "Cá heo", 50],
  ["av-owl", "🦉", "Cú thông thái", 60], ["av-robot", "🤖", "Rô-bốt", 70], ["av-alien", "👽", "Người ngoài hành tinh", 80],
  ["av-wizard", "🧙", "Phù thuỷ", 90], ["av-hero", "🦸", "Siêu anh hùng", 100], ["av-ninja", "🥷", "Ninja", 110],
  ["av-mermaid", "🧜", "Nàng tiên cá", 120], ["av-dragon", "🐉", "Rồng thiêng", 140], ["av-dragon2", "🐲", "Rồng con", 150]
].map(([id, emoji, name, price]) => ({ id, emoji, name, price }));
const SHOP_FRAMES = [
  ["frame-leaf", "Khung lá xanh", 40], ["frame-ice", "Khung băng giá", 70], ["frame-gold", "Khung vàng", 100],
  ["frame-neon", "Khung neon", 140], ["frame-fire", "Khung lửa", 170], ["frame-rainbow", "Khung cầu vồng", 200]
].map(([id, name, price]) => ({ id, name, price }));

EN.routes.shop = (root) => {
  let tab = "av";
  const draw = () => {
    root.textContent = "";
    const S = EN.S, p = EN.profile(), bal = EN.balance();
    if (!Array.isArray(S.owned)) S.owned = [];
    const buy = (it) => {
      if (EN.balance() < it.price) { EN.toast("Chưa đủ sao rồi, học thêm nhé!"); return; }
      S.spent = (S.spent || 0) + it.price;
      if (!S.owned.includes(it.id)) S.owned.push(it.id);
      EN.save(); EN.updateHeader();
      EN.toast(`🎉 Đã mua ${it.name}!`);
      draw();
    };
    const action = (it, owned, on, use, off) => {
      if (!owned) {
        const miss = it.price - bal;
        return [h("button", { class: "btn good", type: "button", disabled: miss > 0, onclick: () => buy(it) }, `Mua · ${it.price} ⭐`),
          miss > 0 && h("small", { class: "need" }, `Còn thiếu ${miss} ⭐`)];
      }
      return on
        ? [h("button", { class: "btn ghost", type: "button", disabled: true }, "✓ Đang dùng"), off && h("button", { class: "btn ghost", type: "button", onclick: off }, "Bỏ khung")]
        : h("button", { class: "btn", type: "button", onclick: use }, "Dùng");
    };

    root.append(h("a", { class: "back", href: "#/more" }, "← Thêm"), h("h2", {}, "🛍️ Cửa hàng"),
      h("section", { class: "card shop-bal" }, h("span", {}, "Sao hiện có"), h("b", {}, `⭐ ${bal}`)),
      h("p", { class: "muted" }, "Kiếm sao khi trả lời đúng, rồi đổi lấy nhân vật và khung ảnh mới!"),
      h("div", { class: "seg", role: "tablist" }, [["av", "Nhân vật"], ["fr", "Khung ảnh"]].map(([k, t]) =>
        h("button", { type: "button", role: "tab", "aria-selected": String(tab === k), onclick: () => { tab = k; draw(); } }, t))));

    const items = tab === "av"
      ? SHOP_AVATARS.map((it) => {
        const owned = S.owned.includes(it.id), on = p.avatar === it.emoji;
        return h("div", { class: "tile shop-item" + (on ? " on" : "") },
          h("div", { class: "shop-prev" }, h("div", { class: "avatar " + (S.frame || "") }, it.emoji)), h("b", {}, it.name),
          action(it, owned, on, () => { EN.renameProfile(p.id, p.name, it.emoji); EN.toast(`Đã đổi sang ${it.emoji}`); draw(); }));
      })
      : SHOP_FRAMES.map((it) => {
        const owned = S.owned.includes(it.id), on = S.frame === it.id;
        return h("div", { class: "tile shop-item" + (on ? " on" : "") },
          h("div", { class: "shop-prev" }, h("div", { class: "avatar " + it.id }, p.avatar)), h("b", {}, it.name),
          action(it, owned, on, () => { S.frame = it.id; EN.save(); EN.toast("Đã đổi khung ảnh"); draw(); }, () => { S.frame = ""; EN.save(); draw(); }));
      });
    root.append(h("div", { class: "grid shop-grid", role: "tabpanel" }, items));
  };
  draw();
};

/* ================= Bảng xếp hạng ================= */
EN.routes.leaderboard = (root) => {
  let tab = "week";
  const draw = () => {
    root.textContent = "";
    const learners = EN.profiles.list.map((p) => ({ id: p.id, name: p.name, avatar: p.avatar, data: EN.peek(p.id) }));
    const rows = rank(learners, tab, lastDays(7)), active = EN.profiles.active;
    const unit = tab === "week" ? "điểm tuần này" : "điểm";

    root.append(h("a", { class: "back", href: "#/more" }, "← Thêm"), h("h2", {}, "🏆 Bảng xếp hạng"),
      h("div", { class: "seg", role: "tablist" }, [["week", "Tuần này"], ["all", "Tổng"]].map(([k, t]) =>
        h("button", { type: "button", role: "tab", "aria-selected": String(tab === k), onclick: () => { tab = k; draw(); } }, t))));

    if (rows.length < 2) root.append(h("section", { class: "card center" },
      h("div", { class: "emoji" }, "👫"), h("p", {}, h("b", {}, "Thêm người học để thi đua cùng nhau!")),
      h("a", { class: "btn", href: "#/profiles" }, "➕ Thêm người học")));
    else {
      const medal = ["🥇", "🥈", "🥉"], order = [1, 0, 2].filter((i) => rows[i]);
      root.append(h("div", { class: "podium", role: "list" }, order.map((i) => {
        const r = rows[i];
        return h("div", { class: `pod r${i + 1}` + (r.id === active ? " me" : ""), role: "listitem" },
          h("span", { class: "crown", "aria-hidden": "true" }, i === 0 ? "👑" : ""),
          h("div", { class: "avatar " + r.frame }, r.avatar), h("b", { class: "pname" }, r.name), h("small", {}, `${r.points} ${unit}`),
          h("div", { class: "step" }, h("span", { "aria-label": `Hạng ${i + 1}` }, medal[i])));
      })));
    }

    root.append(h("ol", { class: "rank-list" }, rows.map((r, i) =>
      h("li", { class: "rank-row" + (r.id === active ? " me" : "") },
        h("span", { class: "rk" }, String(i + 1)), h("div", { class: "avatar sm " + r.frame }, r.avatar),
        h("div", { class: "grow" }, h("b", {}, r.name + (r.id === active ? " (bạn)" : "")), h("small", {}, `🔥 ${r.streak} ngày · ⭐ ${r.stars}`)),
        h("b", { class: "pts" }, `${r.points}`, h("small", {}, " XP"))))));
    if (rows.length && rows.every((r) => r.points === 0)) root.append(h("p", { class: "muted center" }, "Chưa ai có điểm. Hãy làm vài câu để lên bảng nhé!"));
    root.append(h("p", { class: "muted" }, "Bảng xếp hạng chỉ gồm các bạn dùng chung thiết bị này. Dữ liệu không được gửi đi đâu cả."));
  };
  draw();
};

/* ================= Cài đặt: phụ huynh & chuyển dữ liệu ================= */
const copyText = async (text, ta) => {
  try { if (navigator.clipboard && window.isSecureContext) { await navigator.clipboard.writeText(text); return true; } } catch (e) { /* thử cách khác */ }
  try { ta.focus(); ta.select(); ta.setSelectionRange(0, text.length); return document.execCommand("copy"); } catch (e) { return false; }
};
const download = (name, text) => {
  const a = h("a", { href: URL.createObjectURL(new Blob([text], { type: "application/json" })), download: name });
  document.body.append(a); a.click(); a.remove();
  setTimeout(() => URL.revokeObjectURL(a.href), 5000);
};
const makeBundle = () => {
  EN.save();
  return { v: 2, profiles: EN.profiles.list.map((p) => ({ name: p.name, avatar: p.avatar, data: EN.peek(p.id) })) };
};

const importItems = (items) => {
  const byName = new Map(EN.profiles.list.map((p) => [p.name.toLowerCase(), p.id]));
  const dups = items.filter((it) => byName.has(it.name.toLowerCase()));
  const overwrite = dups.length > 0 && confirm(`Ghi đè tiến độ của các bạn trùng tên?\n(${dups.map((d) => d.name).join(", ")})`);
  let added = 0, over = 0, firstNew = "";
  const seen = new Set();
  for (const it of items) {
    const k = it.name.toLowerCase();
    if (seen.has(k)) continue;
    seen.add(k);
    if (byName.has(k)) {
      if (!overwrite) continue;
      const id = byName.get(k);
      EN.writeProfileData(id, it.data);
      EN.renameProfile(id, it.name, it.avatar);
      over++;
    } else {
      const id = EN.addProfileWithData(it.name, it.avatar, it.data);
      byName.set(k, id); firstNew = firstNew || id; added++;
    }
  }
  if (!EN.profiles.active && firstNew) EN.switchProfile(firstNew);
  EN.persistProfiles();
  return { added, over };
};

EN.extraSettings = (root) => {
  root.append(h("h3", {}, "Phụ huynh"), h("section", { class: "card" },
    h("p", { class: "muted" }, "Xem báo cáo học tập, đặt mục tiêu và quản lý nhật ký (cần mã PIN)."),
    h("div", { class: "row" }, h("a", { class: "btn", href: "#/parent" }, "👪 Dành cho phụ huynh"), h("a", { class: "btn ghost", href: "#/guide" }, "📘 Hướng dẫn sử dụng"))));

  const out = h("textarea", { class: "input area xfer-code", readonly: true, rows: "4", hidden: true, "aria-label": "Mã chuyển dữ liệu", onfocus: (e) => e.target.select() });
  const actions = h("div", { class: "row", hidden: true });
  let code = "";
  const gen = h("button", { class: "btn", type: "button", onclick: async () => {
    gen.disabled = true;
    try {
      const bundle = makeBundle();
      code = await encodeBundle(bundle);
      out.value = code; out.hidden = false; actions.hidden = false;
      actions.textContent = "";
      actions.append(
        h("button", { class: "btn ghost", type: "button", onclick: async () => EN.toast((await copyText(code, out)) ? "📋 Đã sao chép mã" : "Không sao chép được, hãy chọn và chép thủ công") }, "📋 Sao chép"),
        navigator.share && h("button", { class: "btn ghost", type: "button", onclick: () => navigator.share({ title: "Dữ liệu Học Vui", text: code }).catch(() => {}) }, "📤 Chia sẻ"),
        h("button", { class: "btn ghost", type: "button", onclick: () => download(`hoc-vui-chuyen-du-lieu-${EN.dateStr()}.json`, JSON.stringify(bundle)) }, "💾 Tải tệp"));
      EN.toast(`Đã tạo mã cho ${bundle.profiles.length} người học`);
    } catch (e) { EN.toast("❌ Không tạo được mã chuyển"); }
    gen.disabled = false;
  } }, "Tạo mã chuyển");

  const paste = h("textarea", { class: "input area xfer-code", rows: "3", placeholder: "Dán mã HV2:… vào đây", "aria-label": "Dán mã chuyển dữ liệu", spellcheck: "false", autocomplete: "off" });
  const fname = h("small", { class: "muted" });
  const file = h("input", { type: "file", accept: ".json,application/json,text/plain", hidden: true, onchange: () => { fname.textContent = file.files[0] ? file.files[0].name : ""; } });
  const go = h("button", { class: "btn good", type: "button", onclick: async () => {
    go.disabled = true;
    try {
      const f = file.files[0];
      let src = paste.value.trim(), hint = "";
      if (!src && f) {
        if (f.size > MAX_IN) throw fail("Tệp quá lớn (tối đa 5 MB)");
        src = await f.text(); hint = f.name;
      }
      if (!src) throw fail("Hãy dán mã hoặc chọn tệp .json trước");
      const items = await decodeInput(src, hint);
      const { added, over } = importItems(items);
      if (!added && !over) { EN.toast("Không có gì được nhập"); go.disabled = false; return; }
      EN.toast(`✅ Đã nhập: thêm ${added}, ghi đè ${over} người học`);
      setTimeout(() => location.reload(), 700);
      return;
    } catch (e) { EN.toast("❌ " + (e && e.vi ? e.vi : "Không nhập được dữ liệu")); }
    go.disabled = false;
  } }, "Nhập");

  root.append(h("h3", {}, "📲 Chuyển dữ liệu sang thiết bị khác"), h("section", { class: "card" },
    h("p", { class: "muted" }, "Dữ liệu chỉ nằm trên thiết bị của bạn. Việc chuyển là thủ công: không có đám mây, không cần tài khoản."),
    h("h4", { class: "sub" }, "Gửi đi"),
    h("p", { class: "muted" }, "Tạo mã gồm tất cả người học trên thiết bị này, rồi gửi sang máy mới."),
    h("div", { class: "row" }, gen), out, actions,
    h("h4", { class: "sub" }, "Nhận dữ liệu"),
    paste,
    h("div", { class: "row" }, h("button", { class: "btn ghost", type: "button", onclick: () => file.click() }, "📁 Chọn tệp .json"), fname, file),
    h("div", { class: "row" }, go)));
};
})();
