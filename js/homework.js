/* Bài của cô: tải đề (PDF, Word, ảnh, văn bản), chuyển thành câu hỏi, sửa lại rồi làm như một bài luyện tập.
   Mọi thứ chạy ngay trên máy; thư viện đọc PDF/Word/ảnh nằm trong thư mục vendor và chỉ được tải khi dùng. */
(function () {
const { h, shuffle } = EN;
const hw = EN.hw;

const KEY = "hoc-vui-homework-v1";
const SUBJECTS = [["math", "🔢", "Toán"], ["vi", "📚", "Tiếng Việt"], ["en", "🗣️", "Tiếng Anh"], ["tnxh", "🌳", "Tự nhiên và Xã hội"],
  ["kh", "🔬", "Khoa học"], ["lsdl", "🗺️", "Lịch sử và Địa lí"], ["tin", "💻", "Tin học"], ["other", "📝", "Môn khác"]];
const subjOf = (k) => SUBJECTS.find((s) => s[0] === k) || SUBJECTS[SUBJECTS.length - 1];

/* ---------- Lưu trữ (chung cho cả thiết bị, mỗi bài có thể giao cho một số bé) ---------- */
const load = () => { try { const d = JSON.parse(localStorage.getItem(KEY) || "{}"); return Array.isArray(d.sets) ? d.sets : []; } catch (e) { return []; } };
const store = (sets) => {
  try { localStorage.setItem(KEY, JSON.stringify({ v: 1, sets })); return true; }
  catch (e) { EN.toast("Không lưu được, bộ nhớ trình duyệt đã đầy"); return false; }
};
const uid = () => "hw" + Date.now().toString(36) + Math.random().toString(36).slice(2, 5);
const visible = (s) => !s.who || !s.who.length || s.who.includes(EN.profiles.active);
const copy = (o) => JSON.parse(JSON.stringify(o));
const back = (href, text) => h("a", { class: "back", href }, text);

const download = (name, text) => {
  const a = h("a", { href: URL.createObjectURL(new Blob([text], { type: "application/json" })), download: name });
  document.body.append(a); a.click(); a.remove();
  setTimeout(() => URL.revokeObjectURL(a.href), 4000);
};

/* ---------- Nội dung gợi ý ---------- */
const AI_PROMPT = `Hãy chuyển bài tập trong ảnh (hoặc tệp) mình gửi thành các câu hỏi theo ĐÚNG định dạng dưới đây để mình dán vào ứng dụng học. Chỉ trả về phần câu hỏi, không giải thích thêm, không dùng bảng hay Markdown.

1. Nội dung câu hỏi
A. Lựa chọn A
B. Lựa chọn B
C. Lựa chọn C
Đáp án: B
Giải thích: một câu ngắn (không bắt buộc)

Câu không có lựa chọn (điền số hoặc từ) viết như sau:
2. Tính: 12 + 5 = ?
Đáp án: 17

Quy tắc:
- Giữ nguyên chữ tiếng Việt có dấu, mỗi câu một khối, đánh số 1, 2, 3...
- Phân số viết dạng {1/2}.
- Nếu đề chưa có đáp án thì hãy tự giải và điền Đáp án (mình sẽ kiểm tra lại).
- Không bỏ sót câu nào; câu nào không đọc rõ thì ghi "(không rõ)".`;

const SAMPLE = `1. Thủ đô của Việt Nam là thành phố nào?
A. Huế
B. Hà Nội
C. Đà Nẵng
Đáp án: B
Giải thích: Hà Nội là thủ đô của nước ta.

2. Tính: 12 + 5 = ?
Đáp án: 17

3. Con mèo tiếng Anh là gì?
Đáp án: cat

4. Trái Đất quay quanh Mặt Trời. Đúng hay sai?
Đáp án: Đúng

Bài 2: Tính
24 : 4 = ?
3 x 4 = ?`;

/* ---------- Đọc tệp: PDF, Word, ảnh, văn bản ---------- */
const loaded = {};
const abs = (p) => new URL(p, location.href).href;
const loadScript = (src) => loaded[src] || (loaded[src] = new Promise((res, rej) => {
  const s = h("script", { src });
  s.onload = res;
  s.onerror = () => { delete loaded[src]; rej(new Error("Chưa tải được thư viện đọc tệp. Hãy kiểm tra mạng (chỉ cần ở lần dùng đầu tiên) rồi thử lại.")); };
  document.head.append(s);
}));

let worker = null, workerLang = "", onProgress = () => {};
async function ocrWorker(lang) {
  await loadScript("vendor/tesseract.min.js");
  if (worker && workerLang === lang) return worker;
  if (worker) { await worker.terminate().catch(() => {}); worker = null; }
  worker = await Tesseract.createWorker(lang.split("+"), 1, {
    workerPath: abs("vendor/tesseract-worker.min.js"), corePath: abs("vendor/core"), langPath: abs("vendor/lang"),
    workerBlobURL: false, logger: (m) => onProgress(m)
  });
  workerLang = lang;
  return worker;
}
const endOcr = async () => { if (worker) { const w = worker; worker = null; await w.terminate().catch(() => {}); } };

const ocr = async (source, lang) => {
  const w = await ocrWorker(lang);
  const { data } = await w.recognize(source);
  return data.text || "";
};

// Thu nhỏ ảnh quá lớn và chuyển xám để nhận dạng nhanh hơn
async function imageToCanvas(file) {
  const bmp = await createImageBitmap(file);
  const k = Math.min(1, 2200 / Math.max(bmp.width, bmp.height));
  const c = document.createElement("canvas");
  c.width = Math.round(bmp.width * k); c.height = Math.round(bmp.height * k);
  const ctx = c.getContext("2d");
  ctx.filter = "grayscale(1) contrast(1.15)";
  ctx.drawImage(bmp, 0, 0, c.width, c.height);
  return c;
}

function pageText(tc) {
  const lines = [];
  let buf = "", y = null, end = 0;
  for (const it of tc.items) {
    const ty = Math.round(it.transform[5]), x = it.transform[4], size = Math.abs(it.transform[0]) || 10;
    if (y !== null && Math.abs(ty - y) > Math.max(3, size * 0.5)) { lines.push(buf.trim()); buf = ""; end = 0; }
    if (buf && x - end > size * 0.15 && !buf.endsWith(" ") && !it.str.startsWith(" ")) buf += " ";
    buf += it.str;
    end = x + it.width; y = ty;
    if (it.hasEOL) { lines.push(buf.trim()); buf = ""; y = null; end = 0; }
  }
  if (buf.trim()) lines.push(buf.trim());
  return lines.join("\n");
}

async function readPdf(file, lang, say) {
  await loadScript("vendor/pdf.min.js");
  pdfjsLib.GlobalWorkerOptions.workerSrc = abs("vendor/pdf.worker.min.js");
  const doc = await pdfjsLib.getDocument({ data: await file.arrayBuffer(), isEvalSupported: false }).promise;
  const pages = [], max = Math.min(doc.numPages, 30);
  for (let p = 1; p <= max; p++) {
    say(`Đọc PDF: trang ${p}/${max}…`);
    pages.push(pageText(await (await doc.getPage(p)).getTextContent()));
  }
  const text = pages.join("\n\n");
  if (text.replace(/\s/g, "").length >= 30) return text;
  // PDF dạng ảnh quét: vẽ từng trang rồi nhận dạng chữ
  const out = [], n = Math.min(doc.numPages, 8);
  for (let p = 1; p <= n; p++) {
    say(`PDF là ảnh quét, đang nhận dạng chữ: trang ${p}/${n}…`);
    const page = await doc.getPage(p), vp = page.getViewport({ scale: 2 });
    const c = document.createElement("canvas");
    c.width = vp.width; c.height = vp.height;
    await page.render({ canvasContext: c.getContext("2d"), viewport: vp }).promise;
    out.push(await ocr(c, lang));
  }
  return out.join("\n\n");
}

async function readFile(file, lang, say) {
  const name = file.name.toLowerCase();
  if (/\.(txt|md|csv|json)$/.test(name) || file.type.startsWith("text/")) return file.text();
  if (/\.docx$/.test(name)) {
    await loadScript("vendor/mammoth.browser.min.js");
    const r = await mammoth.extractRawText({ arrayBuffer: await file.arrayBuffer() });
    return r.value.replace(/\n{3,}/g, "\n\n");
  }
  if (/\.doc$/.test(name)) throw new Error("Tệp .doc (Word cũ) chưa đọc được. Hãy lưu lại thành .docx hoặc PDF rồi chọn lại.");
  if (/\.pdf$/.test(name) || file.type === "application/pdf") return readPdf(file, lang, say);
  if (file.type.startsWith("image/") || /\.(png|jpe?g|webp|bmp|gif)$/.test(name)) {
    say("Đang nhận dạng chữ trong ảnh…");
    return ocr(await imageToCanvas(file), lang);
  }
  throw new Error("Loại tệp này chưa hỗ trợ. Hãy chọn PDF, Word (.docx), ảnh hoặc tệp .txt.");
}

/* ================= Danh sách bài ================= */
EN.routes.homework = (root) => {
  const all = load(), mine = all.filter(visible);
  const file = h("input", { type: "file", accept: ".json,application/json", hidden: true, onchange: async () => {
    const f = file.files[0];
    file.value = "";
    if (!f) return;
    try {
      const d = JSON.parse(await f.text());
      const incoming = Array.isArray(d.sets) ? d.sets : Array.isArray(d) ? [{ title: f.name.replace(/\.json$/i, ""), items: d }] : null;
      if (!incoming) throw new Error("bad");
      const add = [];
      for (const s of incoming) {
        const items = (s.items || []).filter((it) => it && !hw.problem(it)).map(hw.tidy);
        if (items.length) add.push({ id: uid(), title: String(s.title || "Bài nhập vào").slice(0, 80), subj: s.subj || "other", created: EN.dateStr(), who: [], items });
      }
      if (!add.length) throw new Error("empty");
      if (store([...add, ...load()])) { EN.toast(`✅ Đã nhập ${add.length} bài`); root.textContent = ""; EN.routes.homework(root); }
    } catch (e) { EN.toast("Tệp này không phải bài của cô hợp lệ"); }
  } });

  root.append(back("#/more", "← Thêm"), h("h2", {}, "📥 Bài của cô"),
    h("p", { class: "muted" }, "Đưa đề cô giáo giao vào ứng dụng (ảnh chụp, PDF, Word hoặc chữ gõ/dán), kiểm tra lại rồi làm như bài trắc nghiệm. Bài chỉ lưu trên máy này."),
    h("div", { class: "row" },
      h("a", { class: "btn", href: "#/hwedit" }, "➕ Thêm bài mới"),
      h("button", { class: "btn ghost", type: "button", onclick: () => file.click() }, "📂 Nhập bài (.json)"),
      all.length > 0 && h("button", { class: "btn ghost", type: "button", onclick: () => download(`bai-cua-co-${EN.dateStr()}.json`, JSON.stringify({ type: "hocvui-homework", v: 1, sets: all })) }, "💾 Sao lưu tất cả"),
      file));

  if (!mine.length) {
    root.append(h("section", { class: "card center" }, h("div", { class: "emoji big" }, "📥"),
      h("h3", {}, "Chưa có bài nào"), h("p", { class: "muted" }, "Bấm “Thêm bài mới” rồi chọn ảnh chụp hoặc tệp đề bài của cô.")));
  }
  for (const s of mine) {
    const [, icon, subjName] = subjOf(s.subj), best = EN.S.prog["homework:" + s.id];
    root.append(h("section", { class: "card hw-set" },
      h("div", { class: "row between" }, h("b", {}, `${icon} ${s.title}`), best && h("span", { class: "chip" }, `Tốt nhất ${best.best}%`)),
      h("small", {}, `${s.items.length} câu · ${subjName} · ${s.created || ""}`),
      h("div", { class: "row" },
        h("a", { class: "btn small", href: "#/hwdo/" + s.id }, "▶ Làm bài"),
        h("a", { class: "btn ghost small", href: "#/hwedit/" + s.id }, "✏️ Sửa"),
        h("button", { class: "btn ghost small", type: "button", onclick: () => download(`${s.title.replace(/[^\p{L}\p{N}]+/gu, "-")}.json`, JSON.stringify({ type: "hocvui-homework", v: 1, sets: [s] })) }, "📤 Chia sẻ"),
        h("button", { class: "btn ghost small", type: "button", onclick: () => {
          if (!confirm(`Xoá bài “${s.title}”?`)) return;
          if (store(load().filter((x) => x.id !== s.id))) { root.textContent = ""; EN.routes.homework(root); }
        } }, "🗑️ Xoá"))));
  }
  if (all.length > mine.length) root.append(h("p", { class: "muted" }, `Còn ${all.length - mine.length} bài dành cho bé khác trên máy này.`));
};

/* ================= Làm bài ================= */
const sticky = (c) => /\b(cả|tất cả)\b.*(\b[A-D]\b|trên|đúng|đều)|không có đáp án/i.test(c);
const toQuestion = (it, tag) => it.choices && it.choices.length
  ? { text: it.q, choices: it.choices.some(sticky) ? it.choices.slice() : shuffle(it.choices), answer: it.choices[it.a], explain: it.explain, tag }
  : { text: it.q, answer: it.answer, alts: it.alts, explain: it.explain, tag };

EN.routes.hwdo = (root, id) => {
  const s = load().find((x) => x.id === id);
  if (!s) return root.append(back("#/homework", "← Bài của cô"), h("p", { class: "notice" }, "Không tìm thấy bài này."));
  const tag = "homework:" + s.id, n = s.items.length;
  const start = (mode) => {
    let items = s.items.slice();
    if (mode !== "order") items = shuffle(items);
    if (mode === "ten") items = items.slice(0, 10);
    root.textContent = "";
    EN.runQuestions(root, { title: `📥 ${s.title}`, qs: items.map((it) => toQuestion(it, tag)), listHref: "#/homework", listText: "← Bài của cô", again: () => start(mode), progKey: tag });
  };
  const best = EN.S.prog[tag];
  root.append(back("#/homework", "← Bài của cô"), h("section", { class: "card center" },
    h("div", { class: "emoji big" }, subjOf(s.subj)[1]), h("h2", {}, s.title),
    h("p", { class: "muted" }, `${n} câu${best ? ` · tốt nhất ${best.best}%` : ""}`),
    h("div", { class: "row center" },
      h("button", { class: "btn", type: "button", onclick: () => start("order") }, "▶ Làm theo thứ tự"),
      h("button", { class: "btn ghost", type: "button", onclick: () => start("shuffle") }, "🔀 Xáo trộn"),
      n > 10 && h("button", { class: "btn ghost", type: "button", onclick: () => start("ten") }, "🎲 10 câu ngẫu nhiên"))));
};

/* ================= Thêm / sửa bài ================= */
const blank = () => ({ q: "", choices: ["", "", "", ""], a: -1, answer: "", alts: [], explain: "" });

EN.routes.hwedit = (root, id) => {
  const found = id ? load().find((x) => x.id === id) : null;
  if (id && !found) return root.append(back("#/homework", "← Bài của cô"), h("p", { class: "notice" }, "Không tìm thấy bài này."));
  const st = found ? copy(found) : { id: "", title: "", subj: "other", who: [], items: [], created: EN.dateStr() };
  st.items = (st.items || []).map((it) => ({ alts: [], explain: "", answer: "", choices: [], a: -1, ...it }));
  let step = found ? "edit" : "input", text = "";
  const learners = EN.profiles.list;
  let who = st.who && st.who.length ? new Set(st.who) : new Set(learners.map((p) => p.id));

  const title = h("input", { class: "input", type: "text", maxlength: "80", value: st.title, placeholder: "Tên bài (ví dụ: Toán tuần 12)", "aria-label": "Tên bài", oninput: () => { st.title = title.value; } });
  const subj = h("select", { class: "input", "aria-label": "Môn học", onchange: () => { st.subj = subj.value; } },
    SUBJECTS.map(([k, icon, name]) => h("option", { value: k, selected: k === st.subj }, `${icon} ${name}`)));
  const head = () => h("section", { class: "card" }, h("label", {}, "Tên bài"), title, h("label", {}, "Môn học"), subj);

  const render = () => {
    root.textContent = "";
    root.append(back("#/homework", "← Bài của cô"), h("h2", {}, found ? "✏️ Sửa bài" : "➕ Thêm bài mới"), head());
    (step === "input" ? inputStep : editStep)();
  };

  /* --- Bước 1: đưa nội dung vào --- */
  function inputStep() {
    const status = h("p", { class: "muted", role: "status", "aria-live": "polite" });
    const bar = h("progress", { max: "1", value: "0", hidden: true, class: "hw-bar" });
    const area = h("textarea", { class: "input area", rows: "12", "aria-label": "Nội dung đề bài", placeholder: "Dán hoặc gõ đề bài vào đây, hoặc chọn tệp ở trên.\nVí dụ:\n1. Thủ đô của Việt Nam là gì?\nA. Huế\nB. Hà Nội\nC. Đà Nẵng\nĐáp án: B", oninput: () => { text = area.value; } });
    area.value = text;
    const file = h("input", { type: "file", multiple: true, hidden: true, accept: ".pdf,.docx,.doc,.txt,.json,image/*", onchange: async () => {
      const files = [...file.files];
      file.value = "";
      if (!files.length) return;
      const lang = st.subj === "en" ? "eng+vie" : "vie";
      onProgress = (m) => {
        if (m.status === "recognizing text") { bar.hidden = false; bar.value = m.progress; }
        else if (/loading|initializ/.test(m.status || "")) { status.textContent = "Đang chuẩn bị bộ nhận dạng chữ (lần đầu có thể mất vài chục giây)…"; bar.hidden = true; }
      };
      btn.disabled = true; go.disabled = true;
      try {
        for (const f of files) {
          status.textContent = `Đang đọc “${f.name}”…`;
          const t = await readFile(f, lang, (msg) => { status.textContent = msg; });
          text = (text ? text.replace(/\s+$/, "") + "\n\n" : "") + t.trim();
          area.value = text;
        }
        status.textContent = area.value.trim() ? "✅ Đã đọc xong. Hãy đọc lại, sửa chữ bị nhận sai (nếu có) rồi bấm “Tạo câu hỏi”." : "Không đọc được chữ nào. Hãy thử ảnh rõ nét, chụp thẳng, đủ sáng.";
      } catch (e) { status.textContent = "❌ " + (e && e.message ? e.message : "Không đọc được tệp này"); }
      bar.hidden = true;
      await endOcr();
      btn.disabled = false; go.disabled = false;
    } });
    const btn = h("button", { class: "btn", type: "button", onclick: () => file.click() }, "📎 Chọn tệp hoặc chụp ảnh");
    const go = h("button", { class: "btn good", type: "button", onclick: () => {
      text = area.value;
      const items = hw.parseText(text);
      if (!items.length) { EN.toast("Chưa nhận ra câu hỏi nào. Hãy xem mẫu định dạng bên dưới hoặc tự nhập từng câu."); return; }
      st.items = items; step = "edit"; render(); window.scrollTo(0, 0);
    } }, "➡️ Tạo câu hỏi");

    root.append(h("section", { class: "card" },
      h("h3", {}, "1️⃣ Đưa đề bài vào"),
      h("p", { class: "muted" }, "Chọn ảnh chụp, PDF, Word (.docx) hoặc tệp chữ. Việc đọc diễn ra ngay trên máy, không gửi đề đi đâu. Có thể chọn nhiều ảnh một lúc."),
      h("div", { class: "row" }, btn, file), status, bar, area,
      h("div", { class: "row" }, go,
        h("button", { class: "btn ghost", type: "button", onclick: () => { st.items = [blank()]; step = "edit"; render(); } }, "✍️ Tự nhập từng câu"))),
      h("details", { class: "hint-box" }, h("summary", {}, "🤖 Nhờ AI chuyển đề thành câu hỏi (tốt cho ảnh mờ, chữ viết tay)"),
        h("ol", {},
          h("li", {}, "Bấm “Sao chép câu lệnh” bên dưới."),
          h("li", {}, "Mở ChatGPT, Copilot hoặc Gemini, gửi ảnh/tệp đề bài kèm câu lệnh vừa sao chép."),
          h("li", {}, "Sao chép kết quả AI trả về, dán vào ô trên rồi bấm “Tạo câu hỏi”. Nhớ đối chiếu đáp án với đề của cô.")),
        h("p", { class: "guide-warn" }, "⚠️ Ảnh gửi cho AI sẽ đến dịch vụ AI đó. Nên che tên và thông tin cá nhân của bé trước khi gửi."),
        h("button", { class: "btn ghost small", type: "button", onclick: async () => {
          try { await navigator.clipboard.writeText(AI_PROMPT); EN.toast("📋 Đã sao chép câu lệnh"); }
          catch (err) { const t = h("textarea", { class: "input area", rows: "10", readonly: true }); t.value = AI_PROMPT; root.append(t); t.select(); EN.toast("Hãy chọn và sao chép câu lệnh ở khung bên dưới"); }
        } }, "📋 Sao chép câu lệnh")),
      h("details", { class: "hint-box" }, h("summary", {}, "📝 Mẫu định dạng (gõ hoặc dán theo mẫu này)"),
        h("pre", { class: "hw-sample" }, SAMPLE),
        h("p", { class: "muted" }, "Mỗi câu đánh số 1, 2, 3… Lựa chọn A, B, C, D mỗi dòng một lựa chọn; “Đáp án:” có thể nằm ở cuối từng câu hoặc gom thành bảng đáp án ở cuối đề. Phép tính dạng “12 + 5 = ?” được tự tính đáp án. Phân số viết {1/2}."),
        h("button", { class: "btn ghost small", type: "button", onclick: () => { text = SAMPLE; area.value = SAMPLE; } }, "Dùng mẫu này")));
  }

  /* --- Bước 2: kiểm tra và sửa --- */
  function editStep() {
    const summary = h("p", { class: "hw-sum", role: "status", "aria-live": "polite" });
    const qbox = h("div");
    const saveBtn = h("button", { class: "btn good", type: "button", onclick: save }, "💾 Lưu bài");
    const upd = () => {
      const bad = st.items.filter((it) => hw.problem(it)).length;
      summary.textContent = `${st.items.length} câu${bad ? ` · ${bad} câu cần sửa (viền đỏ)` : " · sẵn sàng để lưu"}`;
    };
    const draw = () => {
      qbox.textContent = "";
      st.items.forEach((it, i) => qbox.append(card(it, i)));
      upd();
    };
    const move = (i, d) => { const j = i + d; if (j < 0 || j >= st.items.length) return; [st.items[i], st.items[j]] = [st.items[j], st.items[i]]; draw(); };

    function card(it, i) {
      const box = h("section", { class: "card hw-q", id: "hwq" + i });
      const flag = h("small", {});
      const refresh = () => { const p = hw.problem(it); flag.textContent = p ? "⚠️ " + p : "✅ Ổn"; box.classList.toggle("bad", !!p); upd(); };
      const qIn = h("textarea", { class: "input area", rows: "2", "aria-label": `Nội dung câu ${i + 1}`, oninput: () => { it.q = qIn.value; refresh(); } });
      qIn.value = it.q;
      const typed = !(it.choices && it.choices.length);
      const kind = h("select", { class: "input", "aria-label": "Dạng câu", onchange: () => {
        if (kind.value === "typed" && !typed) { it.answer = it.choices[it.a] || ""; it.choices = []; it.a = -1; }
        else if (kind.value === "choice" && typed) { it.choices = [it.answer || "", "", "", ""]; it.a = it.answer ? 0 : -1; it.answer = ""; it.alts = []; }
        draw();
      } }, h("option", { value: "choice", selected: !typed }, "Trắc nghiệm (chọn đáp án)"), h("option", { value: "typed", selected: typed }, "Điền đáp án (gõ)"));

      let body;
      if (!typed) {
        const rows = h("div");
        const drawRows = () => {
          rows.textContent = "";
          it.choices.forEach((c, k) => {
            const inp = h("input", { class: "input", type: "text", "aria-label": `Lựa chọn ${"ABCDEF"[k]}`, placeholder: `Lựa chọn ${"ABCDEF"[k]}`, oninput: () => { it.choices[k] = inp.value; refresh(); } });
            inp.value = c;
            rows.append(h("div", { class: "hw-ch" },
              h("input", { type: "radio", name: "ans" + i, checked: it.a === k, "aria-label": `Đáp án đúng là ${"ABCDEF"[k]}`, onchange: () => { it.a = k; refresh(); } }),
              h("b", {}, "ABCDEF"[k] + "."), inp,
              it.choices.length > 2 && h("button", { class: "rb-del", type: "button", "aria-label": "Xoá lựa chọn", onclick: () => {
                it.choices.splice(k, 1);
                it.a = it.a === k ? -1 : it.a > k ? it.a - 1 : it.a;
                drawRows(); refresh();
              } }, "✕")));
          });
        };
        drawRows();
        body = h("div", {}, h("p", { class: "muted" }, "Chọn nút tròn ở lựa chọn đúng."), rows,
          it.choices.length < 6 && h("button", { class: "btn ghost small", type: "button", onclick: () => { it.choices.push(""); draw(); } }, "➕ Thêm lựa chọn"));
      } else {
        const ans = h("input", { class: "input", type: "text", "aria-label": "Đáp án", placeholder: "Đáp án đúng (số hoặc từ)", oninput: () => { it.answer = ans.value; refresh(); } });
        ans.value = it.answer;
        const alts = h("input", { class: "input", type: "text", "aria-label": "Đáp án khác", placeholder: "Đáp án khác cũng đúng (ngăn cách bằng dấu |), không bắt buộc", oninput: () => { it.alts = alts.value.split("|").map((x) => x.trim()).filter(Boolean); } });
        alts.value = (it.alts || []).join(" | ");
        body = h("div", {}, ans, alts);
      }
      const exp = h("input", { class: "input", type: "text", "aria-label": "Giải thích", placeholder: "Giải thích sau khi trả lời (không bắt buộc)", oninput: () => { it.explain = exp.value; } });
      exp.value = it.explain || "";
      box.append(h("div", { class: "row between" }, h("b", {}, `Câu ${i + 1}`), flag,
        h("span", {}, h("button", { class: "rb-del", type: "button", "aria-label": "Chuyển lên", onclick: () => move(i, -1) }, "↑"),
          h("button", { class: "rb-del", type: "button", "aria-label": "Chuyển xuống", onclick: () => move(i, 1) }, "↓"),
          h("button", { class: "rb-del", type: "button", "aria-label": "Xoá câu", onclick: () => { st.items.splice(i, 1); draw(); } }, "🗑️"))),
        qIn, kind, body, exp);
      refresh();
      return box;
    }

    function save() {
      const t = title.value.trim();
      if (!t) { EN.toast("Hãy đặt tên cho bài"); title.focus(); return; }
      if (!st.items.length) { EN.toast("Bài chưa có câu nào"); return; }
      const bad = st.items.findIndex((it) => hw.problem(it));
      if (bad >= 0) { EN.toast(`Câu ${bad + 1} cần sửa: ${hw.problem(st.items[bad])}`); const el = document.getElementById("hwq" + bad); if (el) el.scrollIntoView({ block: "center" }); return; }
      const everyone = who.size === 0 || learners.every((p) => who.has(p.id));
      const set = { id: st.id || uid(), title: t, subj: st.subj, created: st.created || EN.dateStr(), who: everyone ? [] : [...who], items: st.items.map(hw.tidy) };
      const all = load(), at = all.findIndex((x) => x.id === set.id);
      if (at >= 0) all[at] = set; else all.unshift(set);
      if (store(all)) { EN.toast("✅ Đã lưu bài"); location.hash = "#/homework"; }
    }

    root.append(h("h3", {}, "2️⃣ Kiểm tra và sửa câu hỏi"), summary,
      h("p", { class: "muted" }, "Đọc lại từng câu, nhất là câu chữ bị nhận sai hoặc câu thiếu đáp án."), qbox,
      h("div", { class: "row" },
        h("button", { class: "btn ghost small", type: "button", onclick: () => { st.items.push(blank()); draw(); const last = qbox.lastElementChild; if (last) last.scrollIntoView({ block: "center" }); } }, "➕ Thêm câu"),
        !found && h("button", { class: "btn ghost small", type: "button", onclick: () => { step = "input"; render(); } }, "↩ Quay lại ô văn bản")));
    if (learners.length > 1) {
      root.append(h("section", { class: "card" }, h("b", {}, "Giao cho bé nào?"),
        h("div", { class: "chips" }, learners.map((p) => {
          const cb = h("input", { type: "checkbox", checked: who.has(p.id), onchange: () => { if (cb.checked) who.add(p.id); else who.delete(p.id); } });
          return h("label", { class: "pill" }, cb, ` ${p.avatar} ${p.name}`);
        }))));
    }
    root.append(h("div", { class: "row center" }, saveBtn, h("a", { class: "btn ghost", href: "#/homework" }, "Huỷ")));
    draw();
  }

  render();
};
})();
